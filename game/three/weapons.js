/* The owner's weapons (2026-12-25, game/models/weapons: 61 models, 555 moves) in the hands of the block bodies. three/pieces.js reads a file into one mesh on a few
   bones, one for each part that moves, so a weapon costs one draw however many parts it has (one more for glass and light).
     setArsenal(a)      {files:{id:url}, hold:{character:[ids]}}: which weapon is whose. A file is fetched the first time somebody who holds it is drawn
     arm(M,h,t,xray)    called for every body in every frame (poseHero): once its weapon has been read it takes the place of the drawn one in the same grip, then it
                        moves with the body: away and out (h.hol, h.holK), a blow (h.q), a charge (h.chg), the shield (h.guard), and what the game calls for (h.cue)
     tipOf(M,name)      where a point of the weapon is in the world (muzzle, trail_tip, orb_centre)
   Until a file has been read, and when it can't be, the body keeps the weapon that is drawn with it (heroes.js, villains.js, arms.js). Drawing only: how far and how
   hard a weapon hits is in src/game.js.
   The world here is mirrored (a body's armR is the hand on its left), and so is the weapon: it is turned into the grip without mirroring its numbers, which shows it as
   its own reflection, like the body. So the side that faces the holder in the pack faces the holder here. */
import {Group,Matrix3,Matrix4,Vector3,Quaternion,Sphere,BufferGeometry,BufferAttribute,Mesh,SkinnedMesh,AnimationMixer,AnimationClip,MeshBasicMaterial,LoopRepeat,LoopOnce,
  CustomBlending,AddEquation,SrcAlphaFactor,OneMinusSrcAlphaFactor,ZeroFactor,OneFactor} from '../vendor/three.module.js';
import {GLTFLoader} from '../vendor/GLTFLoader.js';
import {clone as cloneRig} from '../vendor/SkeletonUtils.js';
import {toPiece,PIECE_M} from './pieces.js';
import {joinMat,LITE} from './joined.js';
import {flameOf} from './fires.js';
import {unsize} from './holster.js';

/* how each lies in a grip (AXES), how long a metre of it is in a body's units (k: as long as the weapon it takes over from, so a blow looks as far as it reaches), and
   where its grip goes from the grip's own middle (at). tilt: in first person a blade held out points away from the eye, so it is
   raised by that much (radians) while it rests. fp: how large it is there, for what is worn and would fill the view. arm L: it belongs in the other hand (the shield).
   bow: it is bent and drawn by hand (strung).
   own: the body gets a grip of this kind for it (grip in joined.js), and what it held before goes. pair: one for each hand; swap: its second blow is the left hand's */
const orb=(o={})=>({as:'palm',k:34,at:[-3.2,0,-1.6],own:{x:2,z:-16.4,strike:'keep'},...o}),worn=(k,o={})=>({as:'gun',k,pair:1,swap:1,own:{x:0,z:-13.4,strike:'keep'},...o});
export const FIT={
  SnubRevolver:{as:'gun',k:48},Crowbar:{as:'blade',k:28},HolySword:{as:'blade',k:23,tilt:1},HolyShield:{as:'up',k:25,at:[3,-2.4,-1],arm:'L'},CoilBlaster:{as:'gun',k:31},Longbow:{as:'up',k:26,bow:1},FireAxe:{as:'blade',k:30,tilt:.8},SawedOffShotgun:{as:'gun',k:45,pair:1},
  BaseballBat:{as:'up',k:26,tilt:.7},SpellBook:{as:'over',k:32},GaleGauntlets:worn(42,{fp:.8}),GhostOrb:orb(),EmberOrb:orb({fire:2.4}),ClockOrb:orb(),FangSpear:{as:'up',k:22,at:[0,0,4],tilt:.7},RiftOrb:orb(),HolyCenser:{as:'up',k:30,own:{hang:1,strike:'blade',x:1.2,z:-14,flail:1}},GravityOrb:orb(),
  LivingHerb:{as:'up',k:44,own:{up:1,x:1.6,z:-14.2,carry:[.2,.2,0]}},ServoFists:worn(44,{fp:.8}),TrickCards:{as:'up',k:46},
  BoneStaff:{as:'up',fire:2.2,k:19.5,at:[0,0,5],tilt:.8},BloodScythe:{as:'reap',k:23},VenomFlask:{as:'up',k:44},CursedCandle:{as:'up',fire:1.8,k:34},ShadowBlade:{as:'blade',k:29},TeslaBlaster:{as:'gun',k:40},HellBlade:{as:'blade',fire:1.5,k:24.3},WeaveOrb:orb(),RocketFists:worn(46,{fp:.66}),
  ClockworkPistol:{as:'gun',k:42,own:{strike:'blade',x:2,z:-14.6,carry:[0,.15,0]}},HiveOrb:orb(),FrostStaff:{as:'up',k:23.6,at:[0,0,6],tilt:.8},TideTrident:{as:'up',k:24.9,at:[0,0,3]},SoulHammer:{as:'up',k:34},MirrorKnife:{as:'up',k:43,tilt:.8},
  RustyBlade:{as:'blade',k:25},BoneHammer:{as:'edge',k:25},ShardKnife:{as:'blade',k:52},StoneFists:worn(46),SludgeFlask:{as:'up',k:40},ToxicCleaver:{as:'edge',k:50},
  Knife:{as:'blade',k:36},Cane:{as:'up',k:24},Baton:{as:'blade',k:30},RollingPin:{as:'blade',k:26},Wrench:{as:'blade',k:42},Flashlight:{as:'blade',k:42},MoneyBag:{as:'up',k:36},Gavel:{as:'blade',k:46},Shovel:{as:'blade',k:26},Cleaver:{as:'blade',k:44},TommyGun:{as:'gun',k:36},FlashCamera:{as:'gun',k:36},HellfireGun:{as:'gun',k:32},
  PlagueMedkit:{as:'up',k:36},CyberMedkit:{as:'up',k:36}};
/* the pack's x (to the holder's side), z (forward) and y (past the thumb) in a grip's own axes: there z runs along the arm, up from the hand, and x is up when the arm points
   ahead. gun: forward along the arm; blade: its point along the arm, its edge down; up: carried upright, its front forward; palm: over the hand when the arm points
   ahead, and what it throws goes ahead; over: the same for a grip that stays upright; reap: a scythe, its blade to the side it comes from; edge: as blade, its
   edge the other way, for a minion that aims its weapon by itself (figure.js) */
const AXES={over:[[0,1,0],[1,0,0],[0,0,1]],reap:[[1,0,0],[0,-1,0],[0,0,1]],edge:[[0,-1,0],[1,0,0],[0,0,-1]],gun:[[0,1,0],[0,0,-1],[1,0,0]],blade:[[0,1,0],[-1,0,0],[0,0,-1]],up:[[0,1,0],[1,0,0],[0,0,1]],palm:[[0,1,0],[0,0,-1],[1,0,0]]};
/* how much two corners may be apart to become one, in units of the pack (36 a metre): all of it, a body in the fight, and phones, minions far off */
export const GRID=[0,.42,.95];
export const FAR_AT=[230,430];// the nearest bodies have all of it, those farther than the second number the lightest
const LIT=.28;// a body's own light (BODY_LIT in joined.js)
const A={files:{},hold:{},pick:{}},READY=new Map(),WANT=[],FAIL=new Set();let busy=0,reading=false;const FRESH=[],LOADER=new GLTFLoader();
export function setArsenal(a){A.files=a&&a.files||{};A.hold=a&&a.hold||{};A.pick=a&&a.pick||{};FAIL.clear()}
export const weaponsOf=name=>A.hold[name]||NONE;const NONE=[];
/* a weapon already read (the tests) */
export const giveWeapon=(id,W)=>READY.set(id,W);
export const arsenal=()=>({ready:[...READY.keys()],waiting:WANT.slice(),failed:[...FAIL]});
/* how many of a body's weapons are there: a body drawn in one piece from afar (far.js) is made anew when its weapon arrives */
export const armedAs=(name,w)=>{let n=0;for(const id of weaponsOf(name))if(READY.has(id))n++;return READY.has(A.pick[w])?n+'p':n};
function need(id){if(READY.has(id)||FAIL.has(id)||WANT.includes(id)||!A.files[id])return;WANT.push(id);next()}
function next(){while(busy<2&&WANT.length){const id=WANT.shift();busy++;fetch(A.files[id]).then(r=>{if(!r.ok)throw new Error(id+': '+r.status);return r.arrayBuffer()}).then(b=>FRESH.push([id,b])).catch(e=>{FAIL.add(id);console.warn('Weapon unavailable',e)}).finally(()=>{busy--;next()})}}
/* is what h holds as it will be? false: a file of it is still on its way (one that can't load counts as there: the drawn weapon is what they hold then) */
export const armedNow=h=>{const own=weaponsOf(h.name),id=A.pick[h.weapon],L=h.own===false?id?[id]:NONE:own;let ok=true;for(const id of L)if(!READY.has(id)&&!FAIL.has(id)&&A.files[id]){need(id);ok=false}return ok};
/* files are made ready one at a time, between two pictures (createHeroes.update) */
export function readNext(){if(reading||!FRESH.length)return;reading=true;const [id,b]=FRESH.shift();readWeapon(id,b).then(W=>READY.set(id,W)).catch(e=>{FAIL.add(id);console.warn('Weapon unreadable',id,e)}).finally(()=>{reading=false})}
export const readWeapon=(id,buf)=>new Promise((ok,no)=>LOADER.parse(buf,'',g=>{try{ok(weaponOf(id,g))}catch(e){no(e)}},no));

const V=new Vector3(),N=new Vector3(),Q=new Quaternion(),M4=new Matrix4(),M3=new Matrix3();
/* a pair is one file with a piece for each hand: each on its own, at the middle of its grip */
const halfOf=(id,gltf,s)=>{const o=gltf.scene.getObjectByName(id+'_'+s),top=new Group();o.position.set(0,0,0);top.add(o);const mine=new Set();o.traverse(q=>mine.add(q.name));
  return{scene:top,animations:gltf.animations.map(c=>new AnimationClip(c.name,c.duration,c.tracks.filter(t=>mine.has(t.name.slice(0,t.name.lastIndexOf('.'))))))}};
export function weaponOf(id,gltf){if(!(FIT[id]||{}).pair)return oneOf(id,gltf);const L=halfOf(id,gltf,'L'),W=oneOf(id,halfOf(id,gltf,'R'),'_R');W.L=oneOf(id,L,'_L');return W}
/* one file: its shape in three weights, where its points are, and its clips with and without the swing (the arms here swing by themselves) */
function oneOf(id,gltf,side=''){const P=toPiece(gltf),top=gltf.scene,F=FIT[id]||{as:'blade',k:25};top.updateMatrixWorld(true);
  const at={};for(const n of ['muzzle','trail_base','trail_tip','eject','orb_centre','grip2']){const o=top.getObjectByName(n+side);if(o)at[n]=new Vector3().setFromMatrixPosition(o.matrixWorld)}
  // from the pack's turned frame (x, z, y in 36ths of a metre) to a grip: the grip node undone, then the axes
  const g=top.getObjectByName('grip'+side),B=new Matrix4().makeBasis(...AXES[F.as].map(v=>new Vector3(...v)));const own=g?g.getWorldQuaternion(new Quaternion()).invert():new Quaternion();if(F.as!=='palm'&&F.as!=='over')B.multiply(M4.makeRotationFromQuaternion(own));
  B.scale(V.setScalar(F.k/PIECE_M));if(F.at)B.setPosition(...F.at);
  // a bow's string, arrow and glow are no wood: they stay as fine as they are however far off it is, and a level neither tints them nor is built round them (levels.js)
  const cord=new Set();if(F.bow)P.proto.traverse(o=>{if(o.isSkinnedMesh)o.skeleton.bones.forEach((b,i)=>{if(CORD.test(b.name))cord.add(i)})});
  if(F.bow)for(const k in P.parts)thicken(P.parts[k],P.proto,id);
  // the corners stand as at rest, so whatever measures the weapon (levels.js, holster.js, far.js) reads them like any other
  P.proto.updateMatrixWorld(true);let sk=null;P.proto.traverse(o=>{if(o.isSkinnedMesh)sk=o.skeleton});const rest=sk.bones.map(b=>b.matrixWorld.clone()),nm=rest.map(m=>new Matrix3().getNormalMatrix(m)),inv=rest.map(m=>m.clone().invert());
  /* the fire some have (Ember Orb, Bone Staff, Cursed Candle, Hell Blade) is drawn by the real fire only (bodyFires in realfires.js): where it stands on its bone, and how high. A long one, along a blade, is three */
  const fires=[];{const m=P.proto.getObjectByName('p_flame');if(m){const c=m.geometry.attributes.color,J=m.geometry.attributes.skinIndex,pts=[],n=c.count,C=[0,0,0];for(let i=0;i<n;i++){m.getVertexPosition(i,V).applyMatrix4(m.matrixWorld);pts.push([V.x,V.y,V.z]);C[0]+=c.getX(i)/n;C[1]+=c.getY(i)/n;C[2]+=c.getZ(i)/n}
    const lo=[0,1,2].map(d=>Math.min(...pts.map(q=>q[d]))),hi=[0,1,2].map(d=>Math.max(...pts.map(q=>q[d]))),H=hi[2]-lo[2],parts=F.as==='blade'?3:1,b=J.getX(0),hex=C.reduce((s,v)=>s<<8|Math.round(v*255),0);
    for(let k=0;k<parts;k++){const z=lo[2]+H*k/parts,near=pts.filter(q=>q[2]>=z&&q[2]<=z+H/parts),mid=d=>near.reduce((s,q)=>s+q[d],0)/Math.max(1,near.length);fires.push({bone:b,p:new Vector3(mid(0),mid(1),z).applyMatrix4(inv[b]).toArray(),h:H/parts*(F.fire||1),colour:flameOf(hex)})}}}
  const W={id,fires,F,P,at,frame:B,grip:own,inv,geo:{solid:[],clear:[]},clips:{},still:{},tris:P.tris,bones:sk.bones.length,shape(kind,q){const L=W.geo[kind];return L[q]||(L[q]=shape(P.parts[kind],GRID[q],rest,nm,kind==='clear',cord))}};
  // the shot a weapon throws in its own clips stays out: the game draws its own, and it flies where the rules say
  for(const n in P.clips){const c=P.clips[n];c.tracks=c.tracks.filter(t=>!t.name.startsWith(id+'_bolt'));W.clips[n]=c;W.still[n]=new AnimationClip(n,c.duration,c.tracks.filter(t=>!t.name.startsWith(id+'_move')))}
  W.side=side;W.shape('solid',0).computeBoundingBox();{const b=W.shape('solid',0).boundingBox;W.lo=b.min.z/PIECE_M;W.tall=b.max.z/PIECE_M}W.flash=flashAt(W.clips.Attack);W.sphere=W.shape('solid',0).boundingSphere;return W}
/* when the shot leaves in a gun's Attack, as a share of the clip: the middle of its muzzle flash */
function flashAt(c){const t=c&&c.tracks.find(t=>/_flash(_[RL])?\.scale$/.test(t.name));if(!t)return 0;let b=0,k=0;for(let i=0;i<t.times.length;i++)if(t.values[i*3]>b){b=t.values[i*3];k=i}return t.times[k]/c.duration}
/* corners less than s apart that move together become one; what shrinks to nothing is left out */
function shape(P,s,rest,nm,clear,cord=NOCORD){const n=P.p.length/3,nc=clear?4:3,to=new Uint32Array(n),at=new Uint32Array(n),cells=new Map(),keys=new Map(),sum=[],of=[],from=[],nor=[];
  if(!s){for(let i=0;i<n;i++){at[i]=to[i]=i;of.push(i);from.push(i)}for(let i=0;i<n*3;i++)nor.push(P.n[i]);for(let i=0;i<n;i++)sum.push(P.p[i*3],P.p[i*3+1],P.p[i*3+2],1)}
  else for(let i=0;i<n;i++){const a=i*3,j=P.j[i*4],k=cord.has(j)?'='+i:j+','+Math.round(P.p[a]/s)+','+Math.round(P.p[a+1]/s)+','+Math.round(P.p[a+2]/s);let c=cells.get(k);if(c===undefined){cells.set(k,c=cells.size);sum.push(0,0,0,0)}at[i]=c;for(let q=0;q<3;q++)sum[c*4+q]+=P.p[a+q];sum[c*4+3]++;
    let v='';for(let q=0;q<nc;q++)v+=P.c[i*nc+q]+',';const w=c+'|'+Math.round(P.n[a]/60)+Math.round(P.n[a+1]/60)+Math.round(P.n[a+2]/60)+'|'+v+P.g[i];let u=keys.get(w);if(u===undefined){keys.set(w,u=keys.size);of.push(c);from.push(i);nor.push(0,0,0)}to[i]=u;for(let q=0;q<3;q++)nor[u*3+q]+=P.n[a+q]}
  const m=of.length,p=new Float32Array(m*3),nn=new Int8Array(m*3),c=new Uint8Array(m*nc),l=new Uint8Array(m*2),j=new Uint8Array(m*4),w=new Uint8Array(m*4),I=[];
  for(let v=0;v<m;v++){const o=of[v]*4,i=from[v],b=P.j[i*4];V.set(sum[o],sum[o+1],sum[o+2]).divideScalar(sum[o+3]).applyMatrix4(rest[b]).toArray(p,v*3);N.set(nor[v*3],nor[v*3+1],nor[v*3+2]).applyMatrix3(nm[b]).normalize();nn[v*3]=Math.round(N.x*127);nn[v*3+1]=Math.round(N.y*127);nn[v*3+2]=Math.round(N.z*127);
    for(let q=0;q<nc;q++)c[v*nc+q]=P.c[i*nc+q];l[v*2]=LIT*255;l[v*2+1]=P.g[i];j[v*4]=b;w[v*4]=255}
  for(let i=0;i<P.i.length;i+=3){const a=P.i[i],b=P.i[i+1],d=P.i[i+2];if(at[a]!==at[b]&&at[b]!==at[d]&&at[a]!==at[d])I.push(to[a],to[b],to[d])}
  const g=new BufferGeometry(),set=(k,a,n,z)=>g.setAttribute(k,new BufferAttribute(a,n,z));set('position',p,3);set('normal',nn,3,true);
  set('color',c,nc,true);set('lit',l,2,true);set('skinIndex',j,4);set('skinWeight',w,4,true);g.userData.keep=1;if(cord.size)g.userData.cord=cord;g.setIndex(new BufferAttribute(m>65535?new Uint32Array(I):new Uint16Array(I),1));g.computeBoundingSphere();return g}

/* The Longbow. Its own clips would draw the string by themselves; here it goes with the fingers, as everybody's bow does (women.js, bow.js). The wood bends with the scale of the
   grip it hangs in (sx along the arrow). pull(p, sx): the string to p in the grip's frame, with the arrow on it over the fist; none: as it hangs */
const CORD=/_(string[UL]|nock|arrow|power)$/,NOCORD=new Set(),OVERFIST=new Vector3(0,1.3,1.8),VP=new Vector3(),VT=new Vector3(),VD=new Vector3(),MI=new Matrix4();
/* a string as thin as a real one can't be seen from behind the hero */
function thicken(P,proto,id){let L=[];proto.traverse(o=>{if(o.isSkinnedMesh)L=o.skeleton.bones});L.forEach((b,j)=>{if(!/_string[UL]$/.test(b.name))return;const at=[],lo=[9e9,9e9,9e9],hi=[-9e9,-9e9,-9e9];for(let i=0;i<P.p.length/3;i++)if(P.j[i*4]===j){at.push(i);for(let q=0;q<3;q++){lo[q]=Math.min(lo[q],P.p[i*3+q]);hi[q]=Math.max(hi[q],P.p[i*3+q])}}
  const s=hi.map((v,q)=>v-lo[q]),ax=s.indexOf(Math.max(...s));for(const i of at)for(let q=0;q<3;q++)if(q!==ax)P.p[i*3+q]*=1.9})}
function strung(u,G){const b={};for(const o of u.sk.bones){const n=CORD.exec(o.name);if(n)b[n[1]]=o}const rest=Object.values(b).map(o=>[o,o.position.clone(),o.quaternion.clone(),o.scale.clone()]);
  // from the grip's frame to that of the part a bone hangs on
  const into=(o,v)=>{MI.identity();for(let q=o.parent;q&&q!==G;q=q.parent){q.updateMatrix();MI.premultiply(q.matrix)}return v.applyMatrix4(MI.invert())},up=(o,v)=>{for(let q=o;q&&q!==G;q=q.parent){q.updateMatrix();v.applyMatrix4(q.matrix)}return v};
  const nock=up(b.nock,new Vector3()),cords=[b.stringU,b.stringL].map(o=>{const d=into(o,nock.clone()).sub(o.position),l=d.length(),e=d.divideScalar(l).toArray().map(Math.abs);return{o,l,d:d.clone(),ax:e.indexOf(Math.max(...e))}}),fw=b.power.position.clone().normalize(),fa=(e=>e.indexOf(Math.max(...e)))(fw.toArray().map(Math.abs)),far=b.power.position.clone();
  const loose=()=>{for(const [o,p,q,s] of rest){o.position.copy(p);o.quaternion.copy(q);o.scale.copy(s)}u.pulled=false};u.loose=()=>{if(u.pulled)loose()};
  G.userData.long={tip:Math.max(W0(u),1),pull(p,sx=1){if(!p){u.loose();return}loose();u.pulled=true;b.nock.position.copy(into(b.nock,VP.copy(p)));b.nock.quaternion.setFromUnitVectors(fw,VD.copy(into(b.nock,VT.copy(OVERFIST))).sub(b.nock.position).normalize());
    b.arrow.scale.setScalar(1).setComponent(fa,1/sx);b.power.position.copy(far).divideScalar(sx);b.power.scale.setScalar(Math.max(.001,u.glow||0));
    for(const c of cords){VD.copy(into(c.o,VP.copy(p))).sub(c.o.position);const l=VD.length();c.o.quaternion.setFromUnitVectors(c.d,VD.divideScalar(l));c.o.scale.setComponent(c.ax,l/c.l)}}}}
const W0=u=>Math.max(u.W.tall,-u.W.lo)*u.F.k;
const veil=()=>{const m=new MeshBasicMaterial({vertexColors:true,transparent:true,depthWrite:false,blending:CustomBlending,blendEquation:AddEquation,blendSrc:SrcAlphaFactor,blendDst:OneMinusSrcAlphaFactor,blendSrcAlpha:ZeroFactor,blendDstAlpha:OneFactor});m.userData.solid=false;m.userData.nomark=1;return m};
/* the grip a weapon goes in: a person's (people.js) hangs on the bone its own was made on, a hero's in the grip of that arm which is in use */
const without=(o,all)=>{if(o.parent)o.parent.remove(o);if(all)o.clear()};
function newGrip(M,F){const a=F.arm==='L'?M.armL:M.armR,L=M.grips;for(let i=L.length-1;i>=0;i--)if(L[i].a===a){without(L[i].G,1);if(M.holS)M.holS.delete(L[i].G);L.splice(i,1)}
  // a flame or a light that belongs to what they held before (heroes.js)
  (M.loose||[]).forEach(o=>without(o,1));M.loose=null;return M.grip(a,F.own)}
const gripFor=(M,F)=>M.person?F.own?F.arm==='L'?M.j.hdL:M.j.hdR:M.armAt&&M.j[M.armAt]:F.own&&M.grip?newGrip(M,F):(q=>q&&q.G)((M.grips||[]).find(q=>q.a===(F.arm==='L'?M.armL:M.armR)&&!(q.o.pv<0)&&!q.gone));
/* once: the weapon in place of the drawn one */
function hang(M,W,G,xray,F=W.F,B=W.frame){const S=M.arms||(M.arms={u:[],mat:null,veil:null});
  if(!S.mat){S.mat=joinMat();S.veil=veil();(M.vmats||(M.vmats=[])).push(S.mat);const kill=M.dispose;M.dispose=()=>{kill();S.mat.dispose();S.veil.dispose();for(const u of S.u)u.sk.dispose();if(S.pk)for(const u of S.pk.u)u.sk.dispose()}}
  const root=cloneRig(W.P.proto),parts=[];root.traverse(o=>{if(o.isSkinnedMesh)parts.push(o)});const sk=parts[0].skeleton;sk.boneInverses=W.inv;B.decompose(root.position,root.quaternion,root.scale);if(M.person&&F.own)root.position.z+=F.own.z;
  const u={id:W.id,W,F,G,root,sk,parts:[],xr:null,q:-1,mx:new AnimationMixer(root),acts:new Map(),on:null,idle:null,cue:0,k:0,t:0,name:'',own:G};
  for(const m of parts){const kind=m.name.slice(2);if(kind==='flame'){m.visible=false;continue}m.skeleton=sk;m.material=kind==='solid'?S.mat:S.veil;m.castShadow=kind==='solid';m.renderOrder=kind==='solid'?10:11;m.boundingSphere=new Sphere(W.sphere.center.clone(),W.sphere.radius*1.6);m.frustumCulled=!M.fpS;if(kind!=='solid')m.userData.lv=1;u.parts.push([m,kind]);
    if(kind==='solid'&&M.xrs&&xray){const x=u.xr=new SkinnedMesh(W.shape('solid',1),xray);x.bind(sk,new Matrix4());x.renderOrder=5;x.userData.xr=x.userData.lv=1;x.visible=false;x.boundingSphere=m.boundingSphere;root.add(x);M.xrs.push(x);M.xron=undefined}}
  if(W.fires.length){M.burns=(M.burns||[]).filter(b=>!F.pick||!b.pick);for(const q of W.fires)M.burns.push({at:sk.bones[q.bone],p:q.p,h:q.h,colour:q.colour,k:1,on:true,flare:false,held:true,pick:!!F.pick})}
  // the drawn weapon goes: its boxes, and what floats round them. A person's is part of the body's one shape
  u.turn=root.quaternion.clone();u.size=root.scale.clone();if(M.person)M.bare(true);else for(const c of G.children.slice()){G.remove(c);if(F.pick)c.traverse(o=>{if(o.isInstancedMesh){o.material.dispose();o.dispose()}})}
  G.add(root);if(F.bow){strung(u,G);if(M.fig&&M.fig.bow===G&&M.fig.arrow)M.fig.arrow.clear()}if(!F.pick)S.u.push(u);weigh(u,0);M.foe=M.alpha=undefined;M.flash=undefined;M.lvK=M.lvK?'new':M.lvK;M.smokeW=u;unsize(G);if(M.holS)for(const it of M.holS.values())it.s=null;return u}
/* how fine it is drawn: 0, 1 or 2 (GRID) */
function weigh(u,q){if(u.q===q)return false;u.q=q;for(const [m,kind] of u.parts){const g=u.W.shape(kind,q);if(m.userData.g0)m.userData.g0=g;m.geometry=g}return true}

/* the clips ---------------------------------------------------------------------------------------------------------------- */
const act=(u,name,fp)=>{const key=name+(fp?'~':'');let a=u.acts.get(key);if(!a){const c=(fp?u.W.clips:u.W.still)[name];if(!c)return null;a=u.mx.clipAction(c);u.acts.set(key,a)}return a};
/* shows a clip at a moment of its own (s seconds in), over what always moves (idle). null: only that */
function show(u,name,s,fp,t,dt){const a=name?act(u,name,fp):null;if(u.on!==a){if(u.on)u.on.stop();u.on=a;if(a){a.reset();a.setLoop(LoopOnce,1);a.clampWhenFinished=true;a.play();a.paused=true}}
  const I=u.W.idle===undefined?u.W.idle=['Hum','GlowHum','Sway','Hover','Drift','Idle','Bubble','Burn','Glow','Flow','Smoulder','RuneGlow','WhooshLoop','FlameFlicker','Shade','Smoke','Tick','Drip','Holo'].find(n=>u.W.still[n])||null:u.W.idle;if(I&&!u.idle){u.idle=act(u,I);u.idle.setLoop(LoopRepeat,Infinity);u.idle.play();u.idle.paused=true}
  // the idle movement steps back in a twelfth of a second while another one plays, and comes back as slowly
  u.k+=Math.sign((a?1:0)-u.k)*Math.min(Math.abs((a?1:0)-u.k),dt*12);if(a){a.time=Math.min(a.getClip().duration-1e-4,Math.max(0,s));a.setEffectiveWeight(u.idle?Math.max(.05,u.k):1)}
  if(u.idle){const d=u.idle.getClip().duration;u.idle.time=((t%d)+d)%d;u.idle.setEffectiveWeight(Math.max(1e-3,1-u.k))}u.mx.update(0)}
/* moves that take the hand along: in first person they are shown whole. In a blow the arm swings by itself in every view */
const OWN=new Set(['Attack','AttackLeft','Charge','ChargedRelease','Hit','Draw','Holster']);
const len=(u,n)=>u.W.still[n]?u.W.still[n].duration:0;
/* a bow: the string trembles after a shot, and in a quiet moment an arrow comes from the quiver and goes back */
function strum(M,h,t,u){const dt=u.at===undefined?0:Math.max(0,Math.min(.1,t-u.at)),down=h.dead||h.dash>=0,busy=h.act==='wind'||h.act==='hold'||h.act==='hit'||h.anim==='attack'||h.chg>0,cue=h.cue;u.at=t;u.t+=dt;u.glow=down?0:Math.max(0,Math.min(1,((h.chg||0)-.3)/.6));u.loose();
  if(cue&&cue.n!==u.cue){u.cue=cue.n;const k=String(cue.k).split('|').find(k=>k==='QuiverDraw');if(k&&cue.age<.6&&!busy){u.name=k;u.t=cue.age}}
  if(busy||down||h.hol||h.holK<1)u.name='';let n='',s=0;
  if(h.act==='hit'&&h.u>.06&&!down){n='StringPluck';s=Math.min(1,(h.u-.06)/.55)*len(u,n)}
  else if(u.name){n=u.name;s=u.t;if(s>=len(u,n)){u.t=0;s=0;u.name=n=n==='QuiverDraw'?'PutArrowBack':''}}
  if(!n&&!u.on)return;show(u,n,s,0,t,h.still?1:dt)}
function drive(M,h,t,u){if(u.F.bow){strum(M,h,t,u);return}const dt=u.t===undefined||u.at===undefined?0:Math.max(0,Math.min(.1,t-u.at));u.at=t;u.t+=dt;const calm=h.still||u.q===2;let n='',s=0;
  const cue=h.cue,fresh=cue&&cue.n!==u.cue;if(fresh){u.cue=cue.n;const k=String(cue.k).split('|').find(k=>len(u,k));if(k&&cue.age<.6){u.name=k;u.t=cue.age}}
  const down=h.dead||h.dash>=0,atk=!down&&(h.act==='wind'||h.act==='hit'||h.act===undefined&&(h.anim==='attack')),chg=h.chg>0||h.act==='hold';
  if(h.holK<1){n=h.hol?'Holster':'Draw';s=h.holK*len(u,n);u.name=''}
  else if(h.hol){n='Holster';s=len(u,n)}
  else if(chg&&len(u,'Charge')&&!down){n='Charge';s=(h.chg||h.u||0)*len(u,n);u.name=''}
  else if(u.name==='ChargedRelease'||u.name&&!atk){n=u.name;s=u.t;if(u.t>=len(u,n)){u.name='';n=''}}
  else if(atk){/* the flash comes as the shot leaves: at h.land of the attack */const q=h.q===undefined?.5:h.q,F=u.W.flash,L=h.land||0,k=F&&L?q<L?q/L*F:F+(q-L)/(1-L)*(1-F):q;n=(h.n||0)%2&&u.W.still.AttackLeft&&u.F.swap?'AttackLeft':'Attack';s=k*len(u,n);u.name=''}
  if(!n&&len(u,'ShieldRaise')){/* a shield: its rays open while it is up */const up=h.guard&&!down;u.g=Math.max(0,Math.min(1,(u.g||0)+(up?dt:-dt)/.35));if(u.g>0){n='ShieldRaise';s=u.g*len(u,n)}}
  if(u.F.fp){if(u.fp!==!!h.fp){u.fp=!!h.fp;u.root.scale.copy(u.size).multiplyScalar(h.fp?u.F.fp:1);u.root.quaternion.copy(u.turn)}
    // in first person the wrist turns for a weapon that is held; what is worn stays in line with the arm
    if(h.fp){const hd=u.F.arm==='L'?M.hdL:M.hdR;if(hd)u.root.quaternion.copy(hd.quaternion).invert().multiply(u.turn)}}
  if(u.F.tilt&&!u.F.pick){const k=h.fp&&(!n||n==='GlowHum')&&!h.hol&&!down&&!h.guard?1:0;u.lift=(u.lift||0)+(k-(u.lift||0))*(1-Math.exp(-dt*9));u.root.quaternion.copy(u.turn);if(u.lift>.002)u.root.quaternion.premultiply(Q.setFromAxisAngle(V.set(0,1,0),-u.lift*u.F.tilt))}
  if(!n&&calm&&!u.on&&u.k===0&&u.idle&&h.still)return;
  show(u,n,s,h.fp&&n&&!OWN.has(n),calm?0:t+(M.phase||0),h.still?1:dt)}
export function arm(M,h,t,xray){const L=weaponsOf(M.person||h.name);if(h.anim==='climb'||h.kind==='wolf')return;const S=M.arms;if(!M.person&&!M.mine){picked(M,h,t);if(!L.length)return}else if(!L.length)return;
  if(!S||S.u.length<L.length)for(const id of L){if(S&&S.u.some(u=>u.id===id))continue;const W=READY.get(id);if(!W){need(id);continue}if(!M.person&&!M.mine)continue;for(const [w,F] of W.L?[[W,W.F],[W.L,{...W.F,arm:'L'}]]:[[W,W.F]]){const G=gripFor(M,F);if(G)hang(M,w,G,xray,F)}M.worn=!!(W.F.own&&W.F.pair)}
  if(!M.arms||!M.mine&&!M.person)return;move(M,h,t,M.arms.u)}
function move(M,h,t,U){if(M.burns)for(const b of M.burns)if(b.held)b.flare=!h.still&&!!(h.atk||h.chg>0);const q=h.fp?0:h.wq===undefined?LITE.on?2:1:h.wq;
  for(const u of U){if(weigh(u,q)&&M.lvK)M.lvK='new';if(h.fp&&u.parts[0][0].frustumCulled)for(const [m] of u.parts)m.frustumCulled=false;drive(M,h,t,u)}}
/* a weapon that isn't their own: picked up, or a villager's. It lies along the arm, as the drawn ones do */
const LIE={over:'palm',reap:'blade',edge:'blade',palm:'palm',gun:'gun',blade:'blade'},frames=new Map();
const lying=(W,as,z,k=1)=>{const key=W.id+as+z+k;let B=frames.get(key);if(!B){const g=new Quaternion();B=new Matrix4().makeBasis(...AXES[as].map(v=>new Vector3(...v)));if(as!=='palm')B.multiply(new Matrix4().makeRotationFromQuaternion(W.grip||g));B.scale(new Vector3().setScalar(W.F.k*k/PIECE_M));const a=as==='palm'?W.F.at:null;B.setPosition(1+(a?a[0]:0),a?a[1]:0,z+(a?a[2]:0));frames.set(key,B)}return B};
const put=S=>{for(const u of S.pk.u)u.sk.dispose();S.pk=null};
function picked(M,h,t){const S=M.arms,id=A.pick[h.weapon],G=M.wpnG;if(!id||!G||G.userData.spare&&!FIT[id].bow){if(S&&S.pk)put(S);return}
  let P=S&&S.pk;if(!P||P.G!==G){const W=READY.get(id);if(S&&S.pk)put(S);if(!W){need(id);return}
    // the watchtower's bow stands in the fist as June's does
    if(W.F.bow){const u=hang(M,W,G,null,{...W.F,pick:1});M.arms.pk={G,u:[u]};move(M,h,t,[u]);return}
    // hanging from the fist (a bag, a case, a flask) it hangs on along the arm; the rest points away from it
    const hangs=W.F.as==='up'&&W.tall<.135&&W.lo<-.18,as=hangs?'up':W.F.as==='up'?'blade':LIE[W.F.as],u=hang(M,W,G,null,{...W.F,pick:1},lying(W,as,-13.8));P=M.arms.pk={G,u:[u]}}
  move(M,h,t,P.u)}
/* the same on the ground, for whoever comes by: upright and leaning, turning with its place */
export function onGround(M,h){const id=A.pick[String(h.key).slice(4)];if(!id||M.lootWpn===id)return;const W=READY.get(id);if(!W){need(id);return}
  M.lootWpn=id;for(const c of M.root.children.slice())M.root.remove(c);const s=joinMat(),v=veil(),g=new Group(),B=new Matrix4().makeBasis(...AXES.up.map(v=>new Vector3(...v))).scale(V.setScalar(W.F.k*.8/PIECE_M));B.decompose(g.position,g.quaternion,g.scale);
  for(const [kind,mat] of [['solid',s],['clear',v]])if(W.P.parts[kind]){const m=new Mesh(W.shape(kind,1),mat);m.castShadow=kind==='solid';g.add(m)}
  const c=W.sphere.center.clone().applyMatrix4(B),q=new Group(),top=new Group();g.position.sub(c);q.add(g);q.rotation.y=.5;top.position.z=Math.max(15,(W.tall-W.lo)/2*W.F.k*.8*Math.cos(.5)+1);top.add(q);M.root.add(top);M.vmats.push(s);const kill=M.dispose;M.dispose=()=>{kill();s.dispose();v.dispose()}}
/* a point of the weapon in the world, as it was drawn last (null: this body has none of the pack's weapons, or not in its hand) */
export function tipOf(M,name='muzzle',out=new Vector3()){for(const u of !M||!M.arms?NONE:M.arms.pk&&!M.mine&&!M.person?M.arms.pk.u:M.arms.u){const p=u.W.at[name]||name==='muzzle'&&u.W.at.trail_tip;if(p&&u.F.arm!=='L'&&u.G.visible&&u.G.parent)return out.copy(name==='muzzle'&&u.W.at.orb_centre||p).applyMatrix4(u.root.matrixWorld)}return null}
