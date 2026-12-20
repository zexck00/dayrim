/* Relax mode's riders (owner request 2026-12-20): C1 the boy, C2 the girl and C3 the bike, the owner's own models
   (game/models/relax/*.glb, with their clips). A small glTF reader for these files (one skinned mesh each, colours and no textures,
   linear or step keys), the riders placed in the 3D world (voxel and third person), and a painter that draws them for the flat views
   (Classic 2D and Pixel 3D) through the same oblique camera as Pixel 3D.
   The models stand on y-up metres facing +z. In the world (x east, y south, z up, units as the 2D game) a rider is turned so that
   +z points along its heading, then scaled by item.s units a metre. The game sends a list each frame:
     {k:'bike'|'boy'|'girl', id, x,y,z, yaw (heading, radians), pitch (nose up), bank (lean), s, act:[[clip, u 0..1 of the loop, weight]]}
   The bike's own clips are split by bone so the game can turn the wheels and the cranks at their own speeds: 'Base' (frame and
   root from Idle), 'Wheels' (from WheelsSlow, 2 turns a loop) and 'Cranks' (from PedalSlow, 1 turn a loop). */
import {Group,Bone,Skeleton,SkinnedMesh,Mesh,BufferGeometry,BufferAttribute,MeshLambertMaterial,Matrix4,AnimationMixer,AnimationClip,
  VectorKeyframeTrack,QuaternionKeyframeTrack,InterpolateDiscrete,DoubleSide,FrontSide,Scene,Camera,WebGLRenderer,HemisphereLight,
  DirectionalLight,ColorManagement,LinearSRGBColorSpace} from '../vendor/three.module.js';
import {BAKE_LIGHT} from './cards.js';
import {GROUND} from './weather.js';

const ARR={5126:Float32Array,5125:Uint32Array,5123:Uint16Array,5122:Int16Array,5121:Uint8Array,5120:Int8Array},NUM={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT4:16};
// three's PropertyBinding drops these characters from names ('hand.L' becomes 'handL'), so nodes and tracks use the same cleaned name
const clean=s=>String(s||'').replace(/\s/g,'_').replace(/[\[\]\.:\/]/g,'');
// glTF colours are linear; the game draws with colour management off, so they go in as the sRGB values its own colours use
const srgb=c=>c<=.0031308?c*12.92:1.055*Math.pow(c,1/2.4)-.055;
/* the clips a model gets on top of its own, each made from some bones of one clip */
export const SPLIT={bike:{Base:['Idle',['root','frame']],Wheels:['WheelsSlow',['wheel_F','wheel_R']],Cranks:['PedalSlow',['crank','pedal_L','pedal_R']]}};

/* One model from a .glb file: the parts every copy shares (geometry, materials, clips) and make() for a new posable copy */
export function parseRig(buf,kind=''){
  const dv=new DataView(buf);if(dv.getUint32(0,true)!==0x46546C67)throw new Error('not a .glb file');
  let o=12,J=null,bin=null;while(o+8<=dv.byteLength){const n=dv.getUint32(o,true),t=dv.getUint32(o+4,true);
    if(t===0x4E4F534A)J=JSON.parse(new TextDecoder().decode(new Uint8Array(buf,o+8,n)));else if(t===0x004E4942)bin=buf.slice(o+8,o+8+n);o+=8+n}
  if(!J||!bin)throw new Error('a .glb file without its parts');
  const acc=i=>{const a=J.accessors[i],v=J.bufferViews[a.bufferView],T=ARR[a.componentType],k=NUM[a.type],at=(v.byteOffset||0)+(a.byteOffset||0);
    if(v.byteStride&&v.byteStride!==T.BYTES_PER_ELEMENT*k)throw new Error('interleaved data is not read here');return new T(bin.slice(at,at+a.count*k*T.BYTES_PER_ELEMENT))};
  const mats=(J.materials||[]).map(m=>{const p=m.pbrMetallicRoughness||{},c=p.baseColorFactor||[1,1,1,1],blend=m.alphaMode==='BLEND',mat=new MeshLambertMaterial({side:m.doubleSided?DoubleSide:FrontSide,transparent:blend,opacity:blend?c[3]:1,depthWrite:!blend});
    mat.color.setRGB(srgb(c[0]),srgb(c[1]),srgb(c[2]));mat.name=m.name||'';return mat});
  const plain=new MeshLambertMaterial({color:0xcccccc});
  const geos=(J.meshes||[]).map(me=>me.primitives.map(p=>{const g=new BufferGeometry(),A=p.attributes;g.setAttribute('position',new BufferAttribute(acc(A.POSITION),3));
    if(A.NORMAL!==undefined)g.setAttribute('normal',new BufferAttribute(acc(A.NORMAL),3));else g.computeVertexNormals();
    if(A.JOINTS_0!==undefined){g.setAttribute('skinIndex',new BufferAttribute(acc(A.JOINTS_0),4));g.setAttribute('skinWeight',new BufferAttribute(acc(A.WEIGHTS_0),4))}
    if(p.indices!==undefined)g.setIndex(new BufferAttribute(acc(p.indices),1));g.computeBoundingSphere();return{g,mat:mats[p.material]||plain}}));
  const inv=(J.skins||[]).map(s=>{const a=acc(s.inverseBindMatrices);return s.joints.map((_,i)=>new Matrix4().fromArray(a,i*16))}),joint=new Set();(J.skins||[]).forEach(s=>s.joints.forEach(i=>joint.add(i)));
  const clips=new Map();for(const an of J.animations||[]){const tracks=an.channels.map(ch=>{const s=an.samplers[ch.sampler],P=ch.target.path,name=clean(J.nodes[ch.target.node].name)+'.'+(P==='translation'?'position':P==='rotation'?'quaternion':'scale');
      const tr=new (P==='rotation'?QuaternionKeyframeTrack:VectorKeyframeTrack)(name,acc(s.input),acc(s.output));if(s.interpolation==='STEP')tr.setInterpolation(InterpolateDiscrete);return tr});
    clips.set(an.name,new AnimationClip(an.name,-1,tracks))}
  for(const [name,[from,bones]] of Object.entries(SPLIT[kind]||{})){const c=clips.get(from);if(!c)continue;const keep=new Set(bones.map(clean));
    clips.set(name,new AnimationClip(name,c.duration,c.tracks.filter(t=>keep.has(t.name.slice(0,t.name.lastIndexOf('.'))))))}
  const parts=geos.flat(),tris=parts.reduce((s,p)=>s+(p.g.index?p.g.index.count:p.g.attributes.position.count)/3,0);
  /* a new copy: its own bones, posed by its own mixer; the geometry and the materials are shared */
  function make(){const N=J.nodes.map((n,i)=>{const q=joint.has(i)?new Bone():new Group();q.name=clean(n.name);if(n.translation)q.position.fromArray(n.translation);if(n.rotation)q.quaternion.fromArray(n.rotation);if(n.scale)q.scale.fromArray(n.scale);return q});
    J.nodes.forEach((n,i)=>(n.children||[]).forEach(c=>N[i].add(N[c])));
    const root=new Group();for(const i of J.scenes[J.scene||0].nodes)root.add(N[i]);root.updateMatrixWorld(true);const meshes=[];
    J.nodes.forEach((n,i)=>{if(n.mesh===undefined)return;const sk=n.skin!==undefined?new Skeleton(J.skins[n.skin].joints.map(j=>N[j]),inv[n.skin].map(m=>m.clone())):null;
      for(const p of geos[n.mesh]){const m=sk?new SkinnedMesh(p.g,p.mat):new Mesh(p.g,p.mat);m.castShadow=true;m.frustumCulled=false;N[i].add(m);if(sk)m.bind(sk,N[i].matrixWorld);meshes.push(m)}});
    const mixer=new AnimationMixer(root),acts=new Map();
    for(const [name,c] of clips){const a=mixer.clipAction(c);a.play();a.paused=true;a.enabled=false;a.setEffectiveWeight(0);acts.set(name,a)}
    const bones=new Map();root.traverse(q=>{if(q.isBone)bones.set(q.name,q)});
    return{root,meshes,mixer,acts,bones}}
  return{kind,clips,tris,calls:parts.length,names:[...clips.keys()],make,dispose(){parts.forEach(p=>p.g.dispose());mats.forEach(m=>m.dispose());plain.dispose()}}
}

/* Pose one copy: each [clip, u, weight] sets that clip to u of its loop (the weights of one body add up to 1); the others are let go */
export function pose(I,act){const on=new Set();for(const [name,u,w] of act||[]){const a=I.acts.get(name);if(!a||!(w>.001))continue;on.add(name);a.enabled=true;a.setEffectiveWeight(w);a.time=((u%1)+1)%1*a.getClip().duration}
  for(const [name,a] of I.acts)if(!on.has(name)&&a.enabled){a.enabled=false;a.setEffectiveWeight(0)}I.mixer.update(0)}
/* the copy's place: heading, then pitch about its side, then the lean about its length, all about the point between its feet */
function place(I,h){I.outer.position.set(h.x,h.y,h.z||0);I.outer.rotation.set(-(h.pitch||0),h.bank||0,(h.yaw||0)+Math.PI/2,'ZXY');I.inner.scale.setScalar(h.s||1);I.outer.updateMatrixWorld(true)}
export function shell(I){I.outer=new Group();I.inner=new Group();I.inner.rotation.x=Math.PI/2;I.inner.add(I.root);I.outer.add(I.inner);return I}
export const placeCopy=place;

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
        const gz=GROUND.wet(h.x,h.y)?GROUND.water:GROUND.stand(h.x,h.y);I.gz=I.gz===undefined?gz:I.gz+(gz-I.gz)*.25;
        used.add(key);I.outer.visible=true;place(I,Object.assign({},h,{z:(h.z||0)+I.gz}));pose(I,h.act)}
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
  const scene=new Scene(),cam=new Camera();cam.matrixAutoUpdate=false;cam.matrixWorldAutoUpdate=false;scene.add(new HemisphereLight(BAKE_LIGHT.sky,BAKE_LIGHT.ground,BAKE_LIGHT.hemi*LIFT.hemi));
  const sun=new DirectionalLight(0xffffff,BAKE_LIGHT.sun*LIFT.sun);sun.position.set(-.5,.9,1.3);scene.add(sun);
  const pool=new Map();let w0=0,h0=0;
  return{canvas,
    /* draw the items into a box vw by vh world units centred on (cx,cy) at px pixels a unit; returns the canvas */
    draw(list,cx,cy,vw,vh,px){const w=Math.max(8,Math.round(vw*px)),h=Math.max(8,Math.round(vh*px));if(w!==w0||h!==h0){r.setSize(w,h,false);w0=w;h0=h}
      const R=4000;cam.projectionMatrix.set(2/vw,0,0,-2*cx/vw, 0,-2/vh,2/vh,2*cy/vh, 0,-1/R,-.01/R,cy/R, 0,0,0,1);cam.projectionMatrixInverse.copy(cam.projectionMatrix).invert();
      const used=new Set();for(const it of list){const key=it.id||it.k;let I=pool.get(key);if(!I){const rg=rigs[it.k];if(!rg)continue;I=shell(rg.make());pool.set(key,I);scene.add(I.outer)}
        used.add(key);I.outer.visible=true;place(I,it);pose(I,it.act)}
      for(const [k,I] of pool)if(!used.has(k))I.outer.visible=false;
      r.render(scene,cam);return canvas},
    dispose(){for(const I of pool.values())scene.remove(I.outer);pool.clear();r.dispose()}};
}
