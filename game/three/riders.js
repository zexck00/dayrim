/* Relax mode's riders (owner request 2026-12-20): C1 the boy, C2 the girl and C3 the bike, the owner's own models
   (game/models/relax/*.glb, with their clips). A small glTF reader for these files (one skinned mesh each, colours and no textures,
   linear or step keys), the riders placed in the 3D world (voxel and third person), and a painter that draws them for the flat views
   (Classic 2D and Pixel 3D) through the same oblique camera as Pixel 3D.
   The models stand on y-up metres facing +z. In the world (x east, y south, z up, units as the 2D game) a rider is turned so that
   +z points along its heading, then scaled by item.s units a metre. The game sends a list each frame:
     {k:'bike'|'boy'|'girl', id, x,y,z, yaw (heading, radians), pitch (nose up), bank (lean), s, act:[[clip, u 0..1 of the loop, weight]]}
   Clips are split by bone, so one body can do several things at once. The bike: 'Wheels' (2 turns a loop), 'Cranks' (1 turn a loop),
   'Bell' (the lever), 'Stand' (0 folded, 1 down), its body (root, frame and handlebar) as clip:b, and its wings as clip:w. The boy and the girl: every clip as
   clip:lo (hips and legs, with the lean) and clip:up (back, head and arms), so he rings, waves or looks up while his legs pedal on. */
import {PerspectiveCamera,Group,Bone,Skeleton,SkinnedMesh,Mesh,BufferGeometry,BufferAttribute,MeshLambertMaterial,Matrix4,AnimationMixer,AnimationClip,
  VectorKeyframeTrack,QuaternionKeyframeTrack,InterpolateDiscrete,InterpolateLinear,DoubleSide,FrontSide,Scene,Camera,WebGLRenderer,HemisphereLight,
  DirectionalLight,ColorManagement,LinearSRGBColorSpace,Quaternion,Vector3,Texture,RepeatWrapping,LinearFilter,LinearMipmapLinearFilter} from '../vendor/three.module.js';
import {BAKE_LIGHT} from './cards.js';
import {glbParts,unpack,turnOver} from './clay-model.js';
import {GROUND} from './weather.js';
import {makeMoves} from './ridermoves.js';
import {makeStand,PARK} from './bikestand.js';
export {PARK};

const NUM={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT4:16};
// three's PropertyBinding drops these characters from names ('hand.L' becomes 'handL'), so nodes and tracks use the same cleaned name
const clean=s=>String(s||'').replace(/\s/g,'_').replace(/[\[\]\.:\/]/g,'');
// glTF colours are linear; the game draws with colour management off, so they go in as the sRGB values its own colours use
const srgb=c=>c<=.0031308?c*12.92:1.055*Math.pow(c,1/2.4)-.055;
/* the clips a model gets on top of its own, each made from some bones of one clip */
const LO=['root','hips','thigh.L','thigh.R','shin.L','shin.R','foot.L','foot.R'],UP=['spine','neck','head','upper_arm.L','upper_arm.R','forearm.L','forearm.R','hand.L','hand.R'],
  WING=['wing_root.L','wing_mid.L','wing_tip.L','wing_root.R','wing_mid.R','wing_tip.R'],halves=l=>Object.fromEntries(l.flatMap(n=>[[n+':lo',[n,LO]],[n+':up',[n,UP]]]));
export const SPLIT={bike:Object.assign({Wheels:['WheelsSlow',['wheel_F','wheel_R']],Cranks:['PedalSlow',['crank','pedal_L','pedal_R']],Bell:['BellRing',['bell_lever']]},
    Object.fromEntries(['Idle','RideFastSway','TurnLeft','TurnRight','Reverse'].map(n=>[n+':b',[n,['root','frame','steer']]])),
    Object.fromEntries(['WingsFolded','WingsOpen','WingsClose','FlySlow','FlyFast','Landing'].map(n=>[n+':w',[n,WING]]))),
  boy:halves(['Jump','Sit','Swim','Tread','Idle','Walk','Wave','LookUp','ClimbOn','ClimbOff','Ride','RideFast','RideFastSway','RideBell','RideLookUp','RideWave','LegsOut','TurnLeft','TurnRight','Reverse']),
  girl:halves(['Sit','Swim','Tread','ClimbOnL','ClimbOnR','ClimbOffL','ClimbOffR','Idle','WalkSlow','Walk','WalkFast','WaveBack','LookUp','Ride','RideHandUp','RideHold','RideHoldSway','RideLookUp','TurnLeft','TurnRight','Reverse'])};
/* ---- C1, C2 and C3 in clay (owner 2027-01-01: "the characters are all in clay mode"). The files hold more joints (a chest, elbows, knees, fingers, faces that change), so what is legs
   and what is body is told by the joints' names, and every clip is there in halves. They are filmed in pictures, 12 to 24 a second; here a picture flows into the next one ("so it does not
   appear choppy"), and a loop's last into its first. Jump and Sit are the game's own (ridermoves.js), made for its jump and its benches: the clay ones are called JumpClay and SitGround */
const CLAY_LO=/^(root|hips|lump|seat|thigh|knee|shin|foot|toe)/,CLAY_WING=/^wing_/,CLAY_WHEEL=/^wheel_/,CLAY_CRANK=/^(crank|pedal)/,CLAY_LOOP=/^(Idle|Walk|Run|MoonWalk|Ride(?!Bump)|Turn|Reverse|LegsOut|Dance|Twirl|Sit|Wheels|Pedal|Fly|WingsFolded)/,CLAY_NAME={Jump:'JumpClay',Sit:'SitGround'};
function flow(track,step,loop){const T=track.times,V=track.values,k=V.length/T.length;if(T.length<2)return track;const end=T[T.length-1],n=Math.max(1,Math.round(end/step)),times=new Float32Array(n+1),vals=new Float32Array((n+1)*k);let j=0;
  for(let i=0;i<=n;i++){const t=i*step;while(j+1<T.length&&T[j+1]<=t+1e-4)j++;const q=i===n?loop?0:Math.max(0,j-(T[j]>=end-1e-4?1:0)):j;times[i]=i===n?end:t;for(let c=0;c<k;c++)vals[i*k+c]=V[q*k+c]}
  const o=track.clone();o.times=times;o.values=vals;o.setInterpolation(InterpolateLinear);return o}
function claySplit(kind,clips){const out=[],by=(n,to,ok)=>{const c=clips.get(n);if(c)out.push([to,new AnimationClip(to,c.duration,c.tracks.filter(t=>ok(t.name.slice(0,t.name.lastIndexOf('.')))))])};
  if(kind==='bike'){by('WheelsSlow','Wheels',n=>CLAY_WHEEL.test(n));by('PedalSlow','Cranks',n=>CLAY_CRANK.test(n));by('BellRing','Bell',n=>n==='bell_lever');for(const n of [...clips.keys()]){by(n,n+':b',q=>!CLAY_WING.test(q)&&!CLAY_WHEEL.test(q)&&!CLAY_CRANK.test(q)&&q!=='bell_lever');by(n,n+':w',q=>CLAY_WING.test(q))}}
  else for(const n of [...clips.keys()]){by(n,n+':lo',q=>CLAY_LO.test(q));by(n,n+':up',q=>!CLAY_LO.test(q))}return out}
/* the fingerprints: a picture in the file, put on the clay when it has been read */
function clayPrint(J,bytes,mats){if(typeof createImageBitmap!=='function'||typeof document==='undefined')return;(J.materials||[]).forEach((m,i)=>{const t=m.normalTexture&&J.textures[m.normalTexture.index],g=t&&J.images[t.source];if(!g||m.alphaMode==='BLEND')return;
  createImageBitmap(new Blob([bytes(g.bufferView)],{type:g.mimeType}),{colorSpaceConversion:'none',premultiplyAlpha:'none'}).then(b=>{const x=new Texture(b);x.flipY=false;x.wrapS=x.wrapT=RepeatWrapping;x.magFilter=LinearFilter;x.minFilter=LinearMipmapLinearFilter;x.needsUpdate=true;mats[i].normalMap=x;mats[i].normalScale.set(1.2,-1.2);mats[i].needsUpdate=true}).catch(()=>{})})}
/* A mesh's opaque parts as one, their colours painted on the corners: the v3 models have 13 to 17 parts each, and this draws them in 1 to 3 */
function joinParts(list){const out=[],by=new Map();for(const p of list){const m=p.mat,k=m.transparent||m.emissive.getHex()?null:m.side+(p.g.attributes.skinIndex?'s':'');if(k===null){out.push(p);continue}if(!by.has(k))by.set(k,[]);by.get(k).push(p)}
  for(const l of by.values()){if(l.length<2){out.push(...l);continue}
    const g=new BufferGeometry(),cat=(n,k)=>{const A=l.map(p=>p.g.attributes[n].array),a=new (A.reduce((T,x)=>x.BYTES_PER_ELEMENT>T.BYTES_PER_ELEMENT?x.constructor:T,A[0].constructor))(A.reduce((s,x)=>s+x.length,0));let o=0;for(const x of A){a.set(x,o);o+=x.length}g.setAttribute(n,new BufferAttribute(a,k))};
    cat('position',3);cat('normal',3);if(l[0].g.attributes.skinIndex){cat('skinIndex',4);cat('skinWeight',4)}
    const col=new Float32Array(g.attributes.position.count*3),ix=[];let v=0;for(const p of l){const n=p.g.attributes.position.count,c=p.mat.color;for(let i=0;i<n;i++)col.set([c.r,c.g,c.b],(v+i)*3);if(p.g.index)for(const i of p.g.index.array)ix.push(v+i);else for(let i=0;i<n;i++)ix.push(v+i);v+=n;p.g.dispose()}
    g.setAttribute('color',new BufferAttribute(col,3));g.setIndex(new BufferAttribute(new Uint32Array(ix),1));g.computeBoundingSphere();const mat=new MeshLambertMaterial({side:l[0].mat.side,vertexColors:true});mat.name='joined';out.push({g,mat,own:true})}
  return out}

/* One model from a .glb file: the parts every copy shares (geometry, materials, clips) and make() for a new posable copy */
export function parseRig(buf,kind='',clay=false){
  const {J,read:acc,bytes}=glbParts(buf);
  const mats=(J.materials||[]).map(m=>{const p=m.pbrMetallicRoughness||{},c=p.baseColorFactor||[1,1,1,1],blend=m.alphaMode==='BLEND',mat=new MeshLambertMaterial({side:m.doubleSided?DoubleSide:FrontSide,transparent:blend,opacity:blend?c[3]:1,depthWrite:!blend});
    mat.color.setRGB(srgb(c[0]),srgb(c[1]),srgb(c[2]));mat.name=m.name||'';const e=m.emissiveFactor;if(e&&(e[0]||e[1]||e[2]))mat.emissive.setRGB(srgb(e[0]),srgb(e[1]),srgb(e[2]));return mat});
  const plain=new MeshLambertMaterial({color:0xcccccc}),at=(i,k)=>new BufferAttribute(acc(i),k,!!J.accessors[i].normalized);if(clay)clayPrint(J,bytes,mats);
  const geos=(J.meshes||[]).map(me=>(clay?l=>l:joinParts)(me.primitives.map(p=>{const g=new BufferGeometry(),A=p.attributes;g.setAttribute('position',at(A.POSITION,3));
    if(clay&&A.TEXCOORD_0!==undefined)g.setAttribute('uv',at(A.TEXCOORD_0,2));if(clay&&A.COLOR_0!==undefined){/* the colours of the points, as the game's own are */const v=acc(A.COLOR_0),k=NUM[J.accessors[A.COLOR_0].type],most=v instanceof Uint16Array?65535:v instanceof Uint8Array?255:1,n=v.length/k,c=new Uint8Array(n*3);for(let i=0;i<n;i++)for(let q=0;q<3;q++)c[i*3+q]=Math.round(255*srgb(v[i*k+q]/most));g.setAttribute('color',new BufferAttribute(c,3,true));if(p.material!==undefined)mats[p.material].vertexColors=true}
    if(A.NORMAL!==undefined)g.setAttribute('normal',at(A.NORMAL,3));else g.computeVertexNormals();
    if(A.JOINTS_0!==undefined){g.setAttribute('skinIndex',at(A.JOINTS_0,4));g.setAttribute('skinWeight',at(A.WEIGHTS_0,4))}
    if(p.indices!==undefined)g.setIndex(new BufferAttribute(clay?turnOver(acc(p.indices).slice()):acc(p.indices),1));g.computeBoundingSphere();return{g,mat:mats[p.material]||plain}})));
  const inv=(J.skins||[]).map(s=>{const a=acc(s.inverseBindMatrices);return s.joints.map((_,i)=>new Matrix4().fromArray(a,i*16))}),joint=new Set();(J.skins||[]).forEach(s=>s.joints.forEach(i=>joint.add(i)));
  const clips=new Map();for(const an of J.animations||[]){const tracks=an.channels.map(ch=>{const s=an.samplers[ch.sampler],P=ch.target.path,name=clean(J.nodes[ch.target.node].name)+'.'+(P==='translation'?'position':P==='rotation'?'quaternion':'scale');
      const tr=new (P==='rotation'?QuaternionKeyframeTrack:VectorKeyframeTrack)(name,acc(s.input),unpack(acc(s.output)));if(s.interpolation==='STEP')tr.setInterpolation(InterpolateDiscrete);return tr});
    const name=clay&&CLAY_NAME[an.name]||an.name;if(clay){let step=1;for(const t of tracks)for(let i=1;i<t.times.length;i++)step=Math.min(step,t.times[i]-t.times[i-1]);const loop=CLAY_LOOP.test(an.name);tracks.forEach((t,i)=>{tracks[i]=flow(t,step,loop)})}
    clips.set(name,new AnimationClip(name,-1,tracks))}
  // the moves the file does not have (ridermoves.js)
  for(const [name,c] of makeMoves(kind,J.nodes,clips,clean))if(!clips.has(name))clips.set(name,c);
  if(clay)for(const [n,c] of claySplit(kind,clips))clips.set(n,c);else for(const [name,[from,bones]] of Object.entries(SPLIT[kind]||{})){const c=clips.get(from);if(!c)continue;const keep=new Set(bones.map(clean));
    clips.set(name,new AnimationClip(name,c.duration,c.tracks.filter(t=>keep.has(t.name.slice(0,t.name.lastIndexOf('.'))))))}
  // the bike's stand (bikestand.js), with its clips
  const stand=kind==='bike'?makeStand(clips):null;if(stand)for(const c of stand.clips)clips.set(c.name,c);
  const parts=geos.flat(),tris=(stand?stand.tris:0)+parts.reduce((s,p)=>s+(p.g.index?p.g.index.count:p.g.attributes.position.count)/3,0);
  /* a new copy: its own bones, posed by its own mixer; the geometry and the materials are shared */
  function make(){const N=J.nodes.map((n,i)=>{const q=joint.has(i)?new Bone():new Group();q.name=clean(n.name);if(n.translation)q.position.fromArray(n.translation);if(n.rotation)q.quaternion.fromArray(n.rotation);if(n.scale)q.scale.fromArray(n.scale);return q});
    J.nodes.forEach((n,i)=>(n.children||[]).forEach(c=>N[i].add(N[c])));
    const root=new Group();for(const i of J.scenes[J.scene||0].nodes)root.add(N[i]);root.updateMatrixWorld(true);const meshes=[];
    J.nodes.forEach((n,i)=>{if(n.mesh===undefined)return;const sk=n.skin!==undefined?new Skeleton(J.skins[n.skin].joints.map(j=>N[j]),inv[n.skin].map(m=>m.clone())):null;
      for(const p of geos[n.mesh]){const m=sk?new SkinnedMesh(p.g,p.mat):new Mesh(p.g,p.mat);m.castShadow=true;m.frustumCulled=false;N[i].add(m);if(sk)m.bind(sk,N[i].matrixWorld);meshes.push(m)}});
    if(stand)stand.hang(root);
    const mixer=new AnimationMixer(root),acts=new Map();
    for(const [name,c] of clips){const a=mixer.clipAction(c);a.play();a.paused=true;a.enabled=false;a.setEffectiveWeight(0);acts.set(name,a)}
    const bones=new Map();root.traverse(q=>{if(q.isBone)bones.set(q.name,q)});
    return{root,meshes,mixer,acts,bones}}
  return{kind,clay,clips,tris,calls:parts.length,names:[...clips.keys()],make,dispose(){if(stand)stand.dispose();parts.forEach(p=>{p.g.dispose();if(p.own)p.mat.dispose()});mats.forEach(m=>m.dispose());plain.dispose()}}
}

/* Pose one copy: each [clip, u, weight] sets that clip to u of its loop (the weights of one body add up to 1); the others are let go */
export function pose(I,act){const on=new Set();for(const [name,u,w] of act||[]){const a=I.acts.get(name);if(!a||!(w>.001))continue;on.add(name);a.enabled=true;a.setEffectiveWeight(w);a.time=((u%1)+1)%1*a.getClip().duration}
  for(const [name,a] of I.acts)if(!on.has(name)&&a.enabled){a.enabled=false;a.setEffectiveWeight(0)}I.mixer.update(0)}
/* (the world is left-handed, y pointing south, so the model's x is flipped: without it left and right were swapped until 2026-12-22, and
   the light fell on the wrong side of every face) */
/* the copy's place: heading, then pitch about its side, then the lean about its length, all about the point between its feet */
function place(I,h){I.outer.position.set(h.x,h.y,h.z||0);I.outer.rotation.set(-(h.pitch||0),h.bank||0,(h.yaw||0)+Math.PI/2,'ZXY');const k=h.s||1;I.inner.scale.set(-k,k,k);/* in the water: this much of it, in metres, is under */I.inner.position.z=-(h.sink||0)*k;I.outer.updateMatrixWorld(true)}
export function shell(I){I.outer=new Group();I.inner=new Group();I.inner.rotation.x=Math.PI/2;I.inner.add(I.root);I.outer.add(I.inner);return I}
export const placeCopy=place;

/* First person (owner 2026-12-22): an item with fp is seen from its own eyes. Its neck and head are folded away, everything else is drawn as posed, and the
   place of the head goes out through RIDER_EYE: f, r, u units ahead, to the right and up from where the body stands.
   fp.walk (0 to 1) holds the arms up in front as he walks, so the hands swing into the picture; fp.up brings a raised hand (a wave) forward */
export const RIDER_EYE={on:false,f:0,r:0,u:0},FP_ARM={upper:.62,fore:1.15,up:.75};
const fpX=new Vector3(1,0,0),fpV=new Vector3(),fpA=new Quaternion(),fpB=new Quaternion();
function firstPerson(I,h){const head=I.bones.get('head'),neck=I.bones.get('neck');if(!head||!neck)return;if(!h.fp){if(I.fp){neck.scale.setScalar(1);I.fp=false}return}I.fp=true;neck.scale.setScalar(1);
  for(const s of ['L','R']){const u=I.bones.get('upper_arm'+s),f=I.bones.get('forearm'+s);if(!u||!f)continue;fpV.set(0,1,0).applyQuaternion(u.quaternion);const hi=fpV.y>.1,t=hi?FP_ARM.up*(h.fp.up||0):-FP_ARM.upper*(h.fp.walk||0);
    if(t)u.quaternion.premultiply(fpA.setFromAxisAngle(fpX,t));if(!hi&&h.fp.walk){fpB.copy(u.quaternion).invert();f.quaternion.premultiply(fpA.setFromAxisAngle(fpX,-FP_ARM.fore*h.fp.walk).multiply(u.quaternion).premultiply(fpB))}}
  I.outer.updateMatrixWorld(true);head.getWorldPosition(fpV).sub(I.outer.position);const c=Math.cos(h.yaw||0),n=Math.sin(h.yaw||0);RIDER_EYE.on=true;RIDER_EYE.f=fpV.x*c+fpV.y*n;RIDER_EYE.r=-fpV.x*n+fpV.y*c;RIDER_EYE.u=fpV.z;neck.scale.setScalar(.001)}

/* The riders in the 3D world: copies are made the first time an id is asked for, and kept, hidden when not in the list */
export function createRiders(parent){
  const g=new Group();g.name='relax-riders';parent.add(g);let rigs=null;const copies=new Map();
  const api={
    /* bufs: {bike,boy,girl} ArrayBuffers of the .glb files, or rigs already made by parseRig */
    set(bufs){api.clear();rigs={};for(const k of ['bike','boy','girl'])if(bufs&&bufs[k])rigs[k]=bufs[k].make?bufs[k]:parseRig(bufs[k],k)},
    ready:()=>!!rigs,
    update(list){g.visible=!!(rigs&&list&&list.length);if(!g.visible)return;const used=new Set();
      for(const h of list){const key=h.id||h.k;let I=copies.get(key);if(!I){const r=rigs[h.k];if(!r)continue;I=shell(r.make());copies.set(key,I);g.add(I.outer)}
        // they stand on the ground as the heroes do (voxel.js footZ): on the land's own height, or the water's top, eased between
        // (whoever is on the bike shares the height the game eased for it: h.gz)
        const gz=h.gz!==undefined?h.gz:GROUND.wet(h.x,h.y)?GROUND.water:GROUND.stand(h.x,h.y);I.gz=h.gz!==undefined?gz:I.gz===undefined?gz:I.gz+(gz-I.gz)*.25;
        used.add(key);I.outer.visible=true;place(I,Object.assign({},h,{z:(h.z||0)+I.gz}));pose(I,h.act);if(h.k==='boy')firstPerson(I,h)}
      for(const [k,I] of copies)if(!used.has(k))I.outer.visible=false},
    clear(){for(const I of copies.values())g.remove(I.outer);copies.clear()},
    dispose(){api.clear();rigs=null;parent.remove(g)}
  };return api;
}

/* The flat views: copies drawn into a small canvas of their own through the oblique camera of Pixel 3D (screen y = y - z), at the
   2D game's pixel size and lit like the baked character cards; the game then draws that canvas where the riders stand. */
const LIFT={hemi:1.4,sun:1.25};
export function createRiderPainter(rigs){
  ColorManagement.enabled=false;
  const canvas=document.createElement('canvas');canvas.width=canvas.height=8;
  const r=new WebGLRenderer({canvas,alpha:true,antialias:false,premultipliedAlpha:true,preserveDrawingBuffer:true});r.outputColorSpace=LinearSRGBColorSpace;r.setPixelRatio(1);r.setClearColor(0,0);
  // lit like the baked cards, a little brighter: the owner's colours are deep (navy, brown), and the bodies stand in the night
  const scene=new Scene(),cam=new Camera(),hemi=new HemisphereLight(BAKE_LIGHT.sky,BAKE_LIGHT.ground,1);cam.matrixAutoUpdate=false;cam.matrixWorldAutoUpdate=false;scene.add(hemi);
  const sun=new DirectionalLight(0xffffff,BAKE_LIGHT.sun*LIFT.sun);sun.position.set(-.5,.9,1.3);scene.add(sun);
  const pool=new Map();let w0=0,h0=0;
  const api={canvas,
    /* draw the items into a box vw by vh world units centred on (cx,cy) at px pixels a unit; returns the canvas */
    draw(list,cx,cy,vw,vh,px,lift=1){hemi.intensity=BAKE_LIGHT.hemi*LIFT.hemi*lift;sun.intensity=BAKE_LIGHT.sun*LIFT.sun*lift;const w=Math.max(8,Math.round(vw*px)),h=Math.max(8,Math.round(vh*px));if(w!==w0||h!==h0){r.setSize(w,h,false);w0=w;h0=h}
      const R=4000;cam.projectionMatrix.set(2/vw,0,0,-2*cx/vw, 0,-2/vh,2/vh,2*cy/vh, 0,-1/R,-.01/R,cy/R, 0,0,0,1);cam.projectionMatrixInverse.copy(cam.projectionMatrix).invert();
      const used=new Set();for(const it of list){const key=it.id||it.k;let I=pool.get(key);if(!I){const rg=rigs[it.k];if(!rg)continue;I=shell(rg.make());pool.set(key,I);scene.add(I.outer)}
        used.add(key);I.outer.visible=true;place(I,it);pose(I,it.act)}
      for(const [k,I] of pool)if(!used.has(k))I.outer.visible=false;
      r.render(scene,cam);return canvas},
    /* anything else that stands in the land: the clay cast of explore mode (three/clay-cast.js). only: what of it to draw */
    paint(obj,cx,cy,vw,vh,px,lift=1){for(const I of pool.values())I.outer.visible=false;const was=obj.parent;scene.add(obj);try{return api.draw([],cx,cy,vw,vh,px,lift)}finally{scene.remove(obj);if(was)was.add(obj)}},
    /* a close picture from any side, for the film of a first berserk (src/explore.js). obj stands in metres, y up, its faces turned for the mirrored land: so this picture is mirrored too */
    film(obj,eye,look,fov,w,h){for(const I of pool.values())I.outer.visible=false;if(w!==w0||h!==h0){r.setSize(w,h,false);w0=w;h0=h}const c=api.lens||=new PerspectiveCamera(),was=sun.position.clone(),a=hemi.intensity,b=sun.intensity;c.fov=fov;c.aspect=w/h;c.near=.05;c.far=80;c.position.copy(eye);c.up.set(0,1,0);c.lookAt(look);c.updateProjectionMatrix();c.projectionMatrix.elements[0]*=-1;c.projectionMatrixInverse.copy(c.projectionMatrix).invert();
      sun.position.copy(eye).sub(look).add(fpV.set(1.2,2.2,0));hemi.position.set(0,1,0);hemi.intensity=BAKE_LIGHT.hemi*LIFT.hemi*1.05;sun.intensity=BAKE_LIGHT.sun*LIFT.sun*1.5;scene.add(obj);try{r.render(scene,c)}finally{scene.remove(obj);sun.position.copy(was);hemi.intensity=a;sun.intensity=b}return canvas},
    dispose(){for(const I of pool.values())scene.remove(I.outer);pool.clear();r.dispose()}};return api;
}
