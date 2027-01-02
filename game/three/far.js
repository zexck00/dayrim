/* Bodies far away in the third-person view, each drawn in one piece (2026-12-13).
   A body is 17 to 31 meshes: every limb, the head, the weapon. From the watchtower more than forty are in view at once, which was 900 draw
   calls and 10 ms a frame for people a finger high. Here the parts are joined as they stand in one pose, each corner with the colour and the
   light of its own material, and a few poses are kept per kind of body: one for standing, six for a walk, six for a run. The poses come from
   the near body itself (poseHero in voxel.js), so a far body is the near one, frozen between steps. Drawing only. */
import {Mesh,InstancedMesh,BufferGeometry,BufferAttribute,Matrix4,Matrix3,Vector3} from '../vendor/three.module.js';
import {joinGeo,joinMat,CHAR,FOE} from './joined.js';
import {armedAs} from './weapons.js';
export const FAR_STEPS=6,FAR_KEEP=1.5e6;// poses in a stride; how many corners (20 bytes each) are kept in all before the kinds not seen lately go
const M4=new Matrix4(),IN=new Matrix4(),N3=new Matrix3(),V=new Vector3(),SIX=[[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]];
/* a drawn head or weapon in blocks twice the size, their colours mixed, with only the sides that show: v from hullVoxels or extrudeVoxels */
const BIG=new WeakMap();
export function bigBlocks(v,lit){let g=BIG.get(v);if(g)return g;const s=v.size*2,at=new Map(),L=v.list,key=(x,y,z)=>(x+512)*1048576+(y+512)*1024+z+512;
  for(let i=0,j=0;i<L.length;i+=4,j++){const x=Math.floor(L[i]/s),y=Math.floor(L[i+1]/s),z=Math.floor(L[i+2]/s),k=key(x,y,z),c=L[i+3];let q=at.get(k);if(!q)at.set(k,q={x,y,z,r:0,g:0,b:0,n:0,s:0});
    q.r+=c>>16&255;q.g+=c>>8&255;q.b+=c&255;q.n++;q.s|=v.seen?v.seen[j]:63}
  const rows=[];for(const q of at.values()){let f=0;SIX.forEach((d,i)=>{if(q.s>>i&1&&!at.has(key(q.x+d[0],q.y+d[1],q.z+d[2])))f|=1<<i});
    if(f)rows.push({w:s,d:s,h:s,c:Math.round(q.r/q.n)<<16|Math.round(q.g/q.n)<<8|Math.round(q.b/q.n),x:(q.x+.5)*s,y:(q.y+.5)*s,z:(q.z+.5)*s,f,lit})}
  g=joinGeo(rows);BIG.set(v,g);return g}
/* the body as it stands now, in one geometry (position, normal, color, lit: what joinMat draws). own: how much of its own light the block
   body and the drawn head have (CHAR_GLOW and VOX_GLOW in voxel.js). Sparks, flames and strings are left out, they are a pixel at that size
   (a flame is a picture and has no normals: taking one for a part of the body stopped the whole 3D view) */
const bones=o=>{o.skeleton.update();const out=[],q=new Matrix4(),bm=o.bindMatrix,bi=o.bindMatrixInverse;o.skeleton.bones.forEach((b,i)=>{q.fromArray(o.skeleton.boneMatrices,i*16).multiply(bm).premultiply(bi);out.push(new Matrix3().setFromMatrix4(q))});return out};
export function oneBody(root,own){root.updateMatrixWorld(true);IN.copy(root.matrixWorld).invert();const got=[];let nv=0,ni=0;
  const walk=o=>{if(!o.visible||o.userData.xr)return;
    if(o.isMesh){const m=o.material,u=m.userData,v=o.userData.vox,loose=u.mark&&u.nomark;let g=null,lit=-1,glow=0;
      if(v){g=bigBlocks(v,own.head)}else if(!o.isInstancedMesh&&!loose&&o.geometry.attributes.normal){g=o.geometry;if(!g.attributes.lit){lit=own.body;glow=m.isMeshBasicMaterial?1:0}}
      if(g&&m.color){if(own.took)own.took.push(o);M4.multiplyMatrices(IN,o.matrixWorld);got.push({g,m:M4.clone(),c:m.color,lit,glow,bent:o.isSkinnedMesh?o:null});nv+=g.attributes.position.count;ni+=g.index.count}}
    for(const c of o.children)walk(c)};
  walk(root);
  const P=new Float32Array(nv*3),N=new Int8Array(nv*3),K=new Uint8Array(nv*3),L=new Uint8Array(nv*2),I=nv>65535?new Uint32Array(ni):new Uint16Array(ni);let a=0,q=0;
  for(const {g,m,c,lit,glow,bent} of got){const at=g.attributes,n=at.position.count,p=bent?new Float32Array(n*3):at.position.array,r=at.normal.array,w=at.color&&at.color.array,l=at.lit&&at.lit.array,ix=g.index.array,e=m.elements;N3.getNormalMatrix(m);
    // a body on bones (people.js) is taken as its bones hold it now: the corners, and the way each faces from the bone that moves it most
    let B=null;if(bent){B=bones(bent);for(let i=0;i<n;i++){bent.getVertexPosition(i,V);p[i*3]=V.x;p[i*3+1]=V.y;p[i*3+2]=V.z}}
    // a part that is mirrored in its group would show its inside
    const flip=m.determinant()<0;
    for(let i=0;i<n;i++){const j=i*3,d=(a+i)*3,x=p[j],y=p[j+1],z=p[j+2];P[d]=e[0]*x+e[4]*y+e[8]*z+e[12];P[d+1]=e[1]*x+e[5]*y+e[9]*z+e[13];P[d+2]=e[2]*x+e[6]*y+e[10]*z+e[14];
      V.set(r[j],r[j+1],r[j+2]);if(B)V.applyMatrix3(B[at.skinIndex.array[i*4+(at.skinWeight.array[i*4+1]>at.skinWeight.array[i*4]?1:0)]]);V.applyMatrix3(N3).normalize();N[d]=V.x*127;N[d+1]=V.y*127;N[d+2]=V.z*127;
      K[d]=c.r*(w?w[j]:255);K[d+1]=c.g*(w?w[j+1]:255);K[d+2]=c.b*(w?w[j+2]:255);L[(a+i)*2]=l?l[i*2]:lit*255;L[(a+i)*2+1]=l?l[i*2+1]:glow*255}
    for(let i=0;i<ix.length;i+=3){I[q++]=ix[i]+a;I[q++]=ix[i+(flip?2:1)]+a;I[q++]=ix[i+(flip?1:2)]+a}a+=n}
  const g=new BufferGeometry();g.setAttribute('position',new BufferAttribute(P,3));g.setAttribute('normal',new BufferAttribute(N,3,true));g.setAttribute('color',new BufferAttribute(K,3,true));g.setAttribute('lit',new BufferAttribute(L,2,true));g.setIndex(new BufferAttribute(I,1));return g}
/* what a body far away may be shown as: standing, walking or running (a hop is a stride, a knock a moment's standing). Anything else (an attack, a
   fall, see-through, a player, whose shape shows through walls) is drawn in full */
export const farPose=h=>{if(h.kind!=='rig'&&h.kind!=='det'||h.uid&&String(h.uid)[0]==='p'||h.dead||h.dash>=0||h.ghost||h.stealth||h.blink||h.dome||h.shade||h.seated||h.act&&h.act!=='hit'||h.atk||h.getup>0&&h.getup<1||h.rise<1)return null;
  const a=h.anim;return a==='walk'||a==='run'?a:a==='jump'?'run':a==='idle'||a==='hit'?'idle':null};
/* The far bodies of one world. pose(h,key,an,ph) gives a near body standing in that pose, at the origin, or null when making one has to wait */
export function createFar(root,pose,own){const kinds=new Map(),slots=[];let n=0,fr=0,kept=0,made=0;
  const slot=()=>{let m=slots[n];if(!m){const mat=joinMat();mat.userData.mark={value:CHAR};m=slots[n]=new Mesh(new BufferGeometry(),mat);m.castShadow=true;m.renderOrder=10;m.matrixAutoUpdate=true;root.add(m)}n++;return m};
  const drop=k=>{const e=kinds.get(k);for(const g of e.g)if(g){kept-=g.attributes.position.count;g.dispose()}kinds.delete(k)};
  return{
    begin(){fr++;n=0;made=0},
    /* draws h in one piece, its feet at z; false when it has to be drawn in full. may: whether a new pose may be made now */
    draw(h,key,an,z,size,may=true){const k=key+'|'+(h.weapon||'')+'|'+(h.wc||'')+'|'+(h.offArt?1:0)+'|'+armedAs(h.name,h.weapon);let e=kinds.get(k);if(!e)kinds.set(k,e={g:[],t:0});e.t=fr;
      const st=an==='idle'?0:Math.floor((((h.ph!==undefined?h.ph/Math.PI/2:(h.walk||0)/4)%1)+1)%1*FAR_STEPS)%FAR_STEPS,i=an==='idle'?0:(an==='walk'?1:1+FAR_STEPS)+st;
      let g=e.g[i];if(!g){if(may&&made<6){const b=pose(h,key,an,(st+.5)/FAR_STEPS*Math.PI*2);if(b){g=e.g[i]=oneBody(b,own);made++;kept+=g.attributes.position.count}}if(!g)g=e.g.find(Boolean);if(!g)return false}
      const m=slot(),u=m.material.userData;m.geometry=g;m.position.set(h.x,h.y,z);m.rotation.z=h.face||0;m.scale.setScalar(size);m.visible=true;u.mark.value=h.foe?FOE:CHAR;u.flash.value=h.hit>0?Math.min(.9,h.hit*4):0;return true},
    has:(h,key)=>{const e=kinds.get(key+'|'+(h.weapon||'')+'|'+(h.wc||'')+'|'+(h.offArt?1:0)+'|'+armedAs(h.name,h.weapon));return !!(e&&e.g.some(Boolean))},
    end(){for(let i=n;i<slots.length;i++)slots[i].visible=false;if(kept>FAR_KEEP&&fr%60===0)for(const [k,e] of [...kinds].sort((a,b)=>a[1].t-b[1].t)){if(kept<=FAR_KEEP*.8||fr-e.t<300)break;drop(k)}},
    stats:()=>({drawn:n,kinds:kinds.size,kept}),
    dispose(){for(const k of [...kinds.keys()])drop(k);for(const m of slots){root.remove(m);m.material.dispose()}slots.length=0}}}

/* A building or a chest far away in one piece (Z-354): the castle is 34 meshes, a chest 20, and all of them were drawn at any distance. Its parts are joined once, as they
   stand, and put aside (no layer) while it is far; what has no normals, like a flame, goes on by itself */
export const WHOLE={house:1500,tower:1300,bunk:900,prop:520};
export function whole(M,far,own){let W=M.whole;if(!W){if(!far)return;const took=[];M.root.updateMatrixWorld(true);const g=oneBody(M.root,Object.assign({took},own)),mat=M.farMat?M.farMat():joinMat(),m=new Mesh(g,mat);mat.userData.mark={value:0};m.castShadow=true;m.userData.xr=0;
    W=M.whole={m,took,on:false};M.root.add(m);const d=M.dispose;M.dispose=()=>{g.dispose();mat.dispose();if(d)d.call(M)}}
  if(W.on===far)return;W.on=far;W.m.visible=far;for(const o of W.took)o.layers.mask=far?0:1}
/* The panels of fence that stand, all drawn at once (Z-354): one that is hit, falls or lies is a body of its own (castle.js poseFence). make(h): a fence's own model, at rest */
export function createFences(root,make,own){const sets=new Map(),MAX=96;
  return{begin(){for(const s of sets.values())s.n=0},
    draw(h,key,m){let s=sets.get(key);if(!s){const M=make(h);M.stumps.visible=false;const g=oneBody(M.root,own),mat=joinMat();mat.userData.mark={value:0};M.dispose();s={n:0,im:new InstancedMesh(g,mat,MAX)};s.im.castShadow=true;s.im.frustumCulled=false;root.add(s.im);sets.set(key,s)}
      if(s.n>=MAX)return false;s.im.setMatrixAt(s.n++,m);return true},
    end(){for(const s of sets.values()){s.im.visible=s.n>0;s.im.count=s.n;s.im.instanceMatrix.needsUpdate=true}},
    dispose(){for(const s of sets.values()){root.remove(s.im);s.im.geometry.dispose();s.im.material.dispose();s.im.dispose()}sets.clear()}}}
