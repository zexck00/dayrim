/* The owner's 3D pieces (2026-12-23, game/models/props, nature and lit): furniture, beds, books, wall pieces, trees, plants, rocks, cut wood, branches, a
   hill, insects, and the lit copies of his lamps and candles. They move by nodes and by morph targets, so three.js's own GLTFLoader reads them (the reader in
   riders.js takes one skinned body and nothing else).
     toPiece(gltf)        one file turned to this world (z up, mirrored, 36 units a metre), its many small parts joined: every part that moves is a bone, so a piece
                          is one mesh however many parts its file has (one more for glass and wings, one more for a flame)
     stillGeo(P,clip)     the same piece as one still shape, at rest or as it stands when a clip has ended
     createPieces(scene)  a stage's pieces (st.pieces). Those that stand still are drawn together (BatchedMesh: one draw for the land's, one for the plants that
                          sway, one for a room's); a piece that plays a clip is a copy of its own while the clip lasts, then goes back among the others.
   Which pieces stand where, what E does with them and what state they are in: src/pieces.js and the frame (f.pc). Nothing here touches the rules. */
import {RF} from './fires.js';
import {LITF,fireU,fireLit} from './flamelight.js';
import {Group,Object3D,SkinnedMesh,Skeleton,BatchedMesh,BufferGeometry,BufferAttribute,Matrix3,Matrix4,Vector3,Quaternion,Euler,AnimationMixer,AnimationClip,LoopOnce,LoopRepeat,
  NumberKeyframeTrack,MeshLambertMaterial,MeshBasicMaterial,DoubleSide,CustomBlending,AddEquation,SrcAlphaFactor,OneMinusSrcAlphaFactor,ZeroFactor,OneFactor} from '../vendor/three.module.js';
import {GLTFLoader} from '../vendor/GLTFLoader.js';
import {clone as cloneRig} from '../vendor/SkeletonUtils.js';
import {landMaterial,VX_FADE,ROOM_THIN} from './weather.js';
import {PVW} from './joined.js';
import {HOUSE_PV} from './castle.js';

export const PIECE_M=36;// units a metre, as the lamp posts (LAMP_M in fires.js)
const K=PIECE_M,srgb=v=>v<=.0031308?v*12.92:1.055*Math.pow(v,1/2.4)-.055,u8=v=>Math.max(0,Math.min(255,Math.round(v*255)));
/* dark iron and dark wood would be black holes in this light: a little is added to every colour, as the lamp posts have it */
const lift=v=>.05+.95*v;
const KINDS=['solid','clear','flame'],kindOf=m=>m.isMeshBasicMaterial?'flame':m.transparent?'clear':'solid';
/* a file's matrix here: (x,y,z) metres is (x,z,y)*36 units. The order of the corners stays as it is, like all that is drawn in this mirrored world */
const turnM=m=>{const e=m.elements;return new Matrix4().set(e[0],e[8],e[4],e[12]*K,e[2],e[10],e[6],e[14]*K,e[1],e[9],e[5],e[13]*K,0,0,0,1)};
const same=M=>{const e=M.elements;for(let i=0;i<16;i++)if(Math.abs(e[i]-(i%5?0:1))>1e-6)return false;return true};
/* number k of a track of n numbers a key, at time t */
export function keyAt(T,n,t,k){const q=T.times,v=T.values;let i=0;while(i<q.length-1&&q[i+1]<=t)i++;const j=Math.min(i+1,q.length-1),a=j>i?Math.max(0,Math.min(1,(t-q[i])/(q[j]-q[i]))):0;return v[i*n+k]*(1-a)+v[j*n+k]*a}

export function toPiece(gltf){
  const top=gltf.scene,by=new Map(),moves=new Set(),meshes=[];
  top.traverse(o=>{if(o!==top){by.set(o.name,o);const p=o.position,q=o.quaternion,s=o.scale;p.set(p.x*K,p.z*K,p.y*K);q.set(-q.x,-q.z,-q.y,q.w);s.set(s.x,s.z,s.y)}if(o.isMesh)meshes.push(o)});
  // where its flames stand, for the real fire: [x,y,z,height]
  const sockets=[];top.updateMatrixWorld(true);top.traverse(o=>{if(/^flame_socket/.test(o.name||'')){const e=o.matrixWorld.elements;sockets.push([e[12],e[13],e[14],((o.userData||{}).flameHeight||.12)*K])}});
  // the clips: nodes turn, slide and grow (T); morph targets are told apart by mesh (W)
  const clips=gltf.animations.map(c=>{const T=[],W=new Map();for(const t of c.tracks){const i=t.name.lastIndexOf('.'),n=t.name.slice(0,i),k=t.name.slice(i+1),v=t.values;if(k==='morphTargetInfluences'){W.set(n,t);continue}
      const o=by.get(n);if(!o)continue;moves.add(o);const w=new Float32Array(v.length);if(k==='quaternion')for(let j=0;j<v.length;j+=4){w[j]=-v[j];w[j+1]=-v[j+2];w[j+2]=-v[j+1];w[j+3]=v[j+3]}
      else{const m=k==='position'?K:1;for(let j=0;j<v.length;j+=3){w[j]=v[j]*m;w[j+1]=v[j+2]*m;w[j+2]=v[j+1]*m}}T.push(new t.constructor(t.name,t.times,w,t.getInterpolation()))}
    return{name:c.name,dur:c.duration,T,W}});
  for(const m of meshes)if(m.isSkinnedMesh)for(const b of m.skeleton.bones)moves.add(b);
  // what moves a part: the nearest node above it that a clip moves (null: nothing, the piece itself), and where the part stands in it
  const owner=o=>{const M=new Matrix4();while(o&&o!==top&&!moves.has(o)){o.updateMatrix();M.premultiply(o.matrix);o=o.parent}return[!o||o===top?null:o,M]};
  const proto=new Group(),made=new Map(),node=o=>{if(!o)return proto;let n=made.get(o);if(n)return n;const [p,M]=owner(o.parent);let pa=node(p);
    if(!same(M)){const h=new Object3D();M.decompose(h.position,h.quaternion,h.scale);pa.add(h);pa=h}n=new Object3D();n.name=o.name;n.position.copy(o.position);n.quaternion.copy(o.quaternion);n.scale.copy(o.scale);pa.add(n);made.set(o,n);return n};
  const bones=[],inv=[],at=new Map(),bone=(o,I)=>{const k=(o?o.uuid:'')+(I?'s':'');let i=at.get(k);if(i===undefined){i=bones.length;bones.push(node(o));inv.push(I||new Matrix4());at.set(k,i)}return i};bone(null);
  const P={clips:{},parts:{},proto,tris:0,sockets},V=new Vector3(),N=new Vector3(),nm=new Matrix3(),weights=new Map();
  for(const kind of KINDS){const L=meshes.filter(m=>kindOf(m.material)===kind&&m.geometry.index);if(!L.length)continue;let nv=0,ni=0;
    // parts whose morph targets always move alike share them
    const slots=new Map();let ns=0;const slot=m=>{const D=m.geometry.morphAttributes.position;if(!D)return null;const s=D.length+':'+clips.map(c=>{const t=c.W.get(m.name);return t?Array.from(t.times,v=>v.toFixed(3))+'/'+Array.from(t.values,v=>v.toFixed(4)):''}).join('|');
      if(!/\//.test(s))return null;let q=slots.get(s);if(!q){q={at:ns,n:D.length,m:m.name};ns+=D.length;slots.set(s,q)}return q};
    for(const m of L){m.q=slot(m);const two=m.material.side===DoubleSide?2:1;nv+=m.geometry.attributes.position.count*two;ni+=m.geometry.index.count*two}
    const nc=kind==='clear'?4:3,A={p:new Float32Array(nv*3),n:new Int8Array(nv*3),c:new Uint8Array(nv*nc),g:new Uint8Array(nv),j:new Uint8Array(nv*4),w:new Uint8Array(nv*4),d:Array.from({length:ns},()=>new Float32Array(nv*3)),i:new Uint32Array(ni)},most=c=>Math.max(c.r,c.g,c.b);let v0=0,i0=0;
    for(const m of L){const g=m.geometry,a=g.attributes,mt=m.material,skin=m.isSkinnedMesh&&a.skinIndex,[o,M]=skin?[null,new Matrix4()]:owner(m),b=skin?m.skeleton.bones.map((x,i)=>bone(x,turnM(m.skeleton.boneInverses[i]))):bone(o),flip=M.determinant()<0,n=a.position.count,D=m.q&&g.morphAttributes.position;nm.getNormalMatrix(M);
      // what glows of itself (coals, crystals, a firefly) does so by a share of its own colour
      const em=mt.emissive?most(mt.emissive)*(mt.emissiveIntensity===undefined?1:mt.emissiveIntensity):0,glow=em>0?Math.min(1,srgb(Math.min(1,em))/Math.max(.05,srgb(most(mt.color)))):0;
      // a leaf or a petal is seen from both sides: its second side is a shape of its own, so one material does for all
      for(let side=0;side<(mt.side===DoubleSide?2:1);side++){const s=side?-1:1;
        for(let i=0;i<n;i++){const q=v0+i,q3=q*3;V.fromBufferAttribute(a.position,i);V.set(V.x*K,V.z*K,V.y*K).applyMatrix4(M).toArray(A.p,q3);if(a.normal)N.fromBufferAttribute(a.normal,i);else N.set(0,1,0);N.set(N.x,N.z,N.y).applyMatrix3(nm).normalize();A.n[q3]=Math.round(N.x*127*s);A.n[q3+1]=Math.round(N.y*127*s);A.n[q3+2]=Math.round(N.z*127*s);
          const C=a.color,f=kind==='solid'?lift:x=>x,r=mt.color.r*(C?C.getX(i):1),e=mt.color.g*(C?C.getY(i):1),h=mt.color.b*(C?C.getZ(i):1);A.c[q*nc]=u8(f(srgb(r)));A.c[q*nc+1]=u8(f(srgb(e)));A.c[q*nc+2]=u8(f(srgb(h)));if(nc>3)A.c[q*nc+3]=u8(mt.opacity);A.g[q]=u8(glow);
          if(skin){let k=-1,best=0,sum=0;for(let z=0;z<4;z++){const w=Math.round(a.skinWeight.getComponent(i,z)*255);A.j[q*4+z]=b[a.skinIndex.getComponent(i,z)]||0;A.w[q*4+z]=w;sum+=w;if(w>k){k=w;best=z}}A.w[q*4+best]+=255-sum}else{A.j[q*4]=b;A.w[q*4]=255}
          if(D)D.forEach((d,k)=>{V.fromBufferAttribute(d,i);const x=V.x*K,y=V.z*K,z=V.y*K,E=M.elements,O=A.d[m.q.at+k];O[q3]=E[0]*x+E[4]*y+E[8]*z;O[q3+1]=E[1]*x+E[5]*y+E[9]*z;O[q3+2]=E[2]*x+E[6]*y+E[10]*z})}
        const X=g.index,turn=flip!==(side>0);for(let i=0;i<X.count;i+=3){A.i[i0]=v0+X.getX(i);A.i[i0+1]=v0+X.getX(i+(turn?2:1));A.i[i0+2]=v0+X.getX(i+(turn?1:2));i0+=3}
        v0+=n}}
    P.parts[kind]=A;P.tris+=ni/3;weights.set(kind,{all:[...slots.values()],ns})}
  // one mesh for each kind of part, all on the same bones
  const sk=new Skeleton(bones,inv);for(const kind in P.parts){const A=P.parts[kind],g=new BufferGeometry(),set=(k,a,n,z)=>g.setAttribute(k,new BufferAttribute(a,n,z));set('position',A.p,3);set('normal',A.n,3,true);set('color',A.c,kind==='clear'?4:3,true);set('glow',A.g,1,true);set('skinIndex',A.j,4);set('skinWeight',A.w,4,true);g.setIndex(new BufferAttribute(A.i,1));
    if(A.d.length){g.morphAttributes.position=A.d.map(d=>new BufferAttribute(d,3));g.morphTargetsRelative=true}const m=new SkinnedMesh(g);m.name='p_'+kind;m.frustumCulled=false;m.bind(sk,new Matrix4());proto.add(m)}
  for(const c of clips){const T=c.T.slice();for(const [kind,{all,ns}] of weights){const G=all.filter(q=>c.W.has(q.m));if(!G.length)continue;const times=[...new Set(G.flatMap(q=>Array.from(c.W.get(q.m).times)))].sort((a,b)=>a-b),v=new Float32Array(times.length*ns);
      for(const q of G){const t=c.W.get(q.m);times.forEach((x,i)=>{for(let k=0;k<q.n;k++)v[i*ns+q.at+k]=keyAt(t,q.n,x,k)})}T.push(new NumberKeyframeTrack('p_'+kind+'.morphTargetInfluences',times,v))}
    P.clips[c.name]=new AnimationClip(c.name,c.dur,T)}
  /* how the wind moves a tree, a plant or a hill's grass. All of the owner's Sway and Breeze clips are the same sum of three shapes: the first leans with a sine
     (a+b sin), the other two go round twice as fast (c cos, c sin). So the graphics card can work it out for every plant at once (SWAY_GLSL) */
  const sw=P.clips.Sway||P.clips.Breeze,sT=sw&&P.parts.solid&&P.parts.solid.d.length===3&&sw.tracks.find(t=>/^p_solid\.morph/.test(t.name));
  if(sT)P.sway={dur:sw.duration,name:sw.name,a:keyAt(sT,3,0,0),b:keyAt(sT,3,sw.duration/4,0)-keyAt(sT,3,0,0),c:keyAt(sT,3,0,1)};
  P.bones=bones.length;top.traverse(o=>{if(!P.connectors&&o.userData&&o.userData.connectors)P.connectors=o.userData.connectors});
  {const b=[1e9,1e9,1e9,-1e9,-1e9,-1e9],p=stillArr(P).p;for(let i=0;i<p.length;i++){const k=i%3;b[k]=Math.min(b[k],p[i]);b[k+3]=Math.max(b[k+3],p[i])}P.box=b}
  return P}

/* the pose at the end of a clip, set on a copy: every track's last key */
function poseEnd(root,clip){for(const t of clip.tracks){const i=t.name.lastIndexOf('.'),o=root.getObjectByName(t.name.slice(0,i)),k=t.name.slice(i+1),n=t.getValueSize(),v=t.values;if(!o)continue;if(k==='morphTargetInfluences')for(let j=0;j<n;j++)o.morphTargetInfluences[j]=v[v.length-n+j];else o[k].fromArray(v,v.length-n)}}
/* the corners and normals of the solid part (or what there is) as it stands at rest, or at a clip's end. What only sways is left to the shader */
function stillArr(P,name){const kind=P.parts.solid?'solid':P.parts.clear?'clear':'flame',A=P.parts[kind],r=cloneRig(P.proto),m=r.getObjectByName('p_'+kind);if(name&&P.clips[name])poseEnd(r,P.clips[name]);r.updateMatrixWorld(true);
  const B=m.skeleton.bones.map((b,i)=>new Matrix4().multiplyMatrices(b.matrixWorld,m.skeleton.boneInverses[i])),Nm=B.map(M=>new Matrix3().getNormalMatrix(M)),W=!P.sway&&m.morphTargetInfluences||[],n=A.p.length/3,p=new Float32Array(n*3),q=new Int8Array(n*3),V=new Vector3(),U=new Vector3(),S=new Vector3(),N=new Vector3();
  for(let i=0;i<n;i++){V.fromArray(A.p,i*3);for(let k=0;k<W.length;k++)if(W[k]){V.x+=A.d[k][i*3]*W[k];V.y+=A.d[k][i*3+1]*W[k];V.z+=A.d[k][i*3+2]*W[k]}
    if(A.w[i*4]===255)V.applyMatrix4(B[A.j[i*4]]).toArray(p,i*3);else{S.set(0,0,0);for(let z=0;z<4;z++){const w=A.w[i*4+z]/255;if(w)S.addScaledVector(U.copy(V).applyMatrix4(B[A.j[i*4+z]]),w)}S.toArray(p,i*3)}
    N.set(A.n[i*3],A.n[i*3+1],A.n[i*3+2]).applyMatrix3(Nm[A.j[i*4]]).normalize();q[i*3]=Math.round(N.x*127);q[i*3+1]=Math.round(N.y*127);q[i*3+2]=Math.round(N.z*127)}
  return{p,n:q,B}}
/* sways: the three shapes of the sway go along as numbers of their own (64 steps a unit), with the sizes of its movement in the fourth place (thousandths) */
export function stillGeo(P,name,sways){const A=P.parts.solid;if(!A)return null;const s=stillArr(P,name),g=new BufferGeometry(),n=A.p.length/3;g.setAttribute('position',new BufferAttribute(s.p,3));g.setAttribute('normal',new BufferAttribute(s.n,3,true));g.setAttribute('color',new BufferAttribute(A.c,3,true));g.setAttribute('glow',new BufferAttribute(A.g,1,true));
  if(sways){const w=P.sway?[P.sway.a,P.sway.b,P.sway.c]:[0,0,0];for(let k=0;k<3;k++){const d=new Int16Array(n*4),D=P.sway&&A.d[k];if(D)for(let i=0;i<n;i++){const E=s.B[A.j[i*4]].elements,x=D[i*3],y=D[i*3+1],z=D[i*3+2];d[i*4]=Math.round((E[0]*x+E[4]*y+E[8]*z)*64);d[i*4+1]=Math.round((E[1]*x+E[5]*y+E[9]*z)*64);d[i*4+2]=Math.round((E[2]*x+E[6]*y+E[10]*z)*64);d[i*4+3]=Math.round(w[k]*1000)}g.setAttribute('d'+k,new BufferAttribute(d,4))}}
  // corners that have shrunk to nothing (picked berries) are left out
  const I=A.i,out=[],eq=(a,b)=>s.p[a*3]===s.p[b*3]&&s.p[a*3+1]===s.p[b*3+1]&&s.p[a*3+2]===s.p[b*3+2];for(let i=0;i<I.length;i+=3)if(!eq(I[i],I[i+1])&&!eq(I[i+1],I[i+2]))out.push(I[i],I[i+1],I[i+2]);g.setIndex(new BufferAttribute(new Uint32Array(out),1));return g}

/* a still shape for afar: corners less than s units apart become one, and what shrinks to nothing is left out. The furniture's rounded edges are two thirds of its triangles */
export function lighter(g,s){const P=g.attributes.position,N=g.attributes.normal.array,C=g.attributes.color.array,L=g.attributes.glow.array,I=g.index.array,n=P.count,cells=new Map(),at=new Uint32Array(n),sum=[],keys=new Map(),to=new Uint32Array(n),nor=[],col=[],glow=[],of=[];
  for(let i=0;i<n;i++){const x=P.getX(i),y=P.getY(i),z=P.getZ(i),k=Math.round(x/s)+','+Math.round(y/s)+','+Math.round(z/s);let c=cells.get(k);if(c===undefined){cells.set(k,c=cells.size);sum.push(0,0,0,0)}at[i]=c;sum[c*4]+=x;sum[c*4+1]+=y;sum[c*4+2]+=z;sum[c*4+3]++;
    const a=i*3,q=c+'|'+Math.round(N[a]/50)+Math.round(N[a+1]/50)+Math.round(N[a+2]/50)+'|'+C[a]+','+C[a+1]+','+C[a+2]+','+L[i];let v=keys.get(q);if(v===undefined){keys.set(q,v=keys.size);of.push(c);nor.push(0,0,0);col.push(C[a],C[a+1],C[a+2]);glow.push(L[i])}to[i]=v;for(let j=0;j<3;j++)nor[v*3+j]+=N[a+j]}
  const pos=new Float32Array(of.length*3),nn=new Int8Array(of.length*3),ix=[];of.forEach((c,v)=>{const l=Math.hypot(nor[v*3],nor[v*3+1],nor[v*3+2])||1;for(let j=0;j<3;j++){pos[v*3+j]=sum[c*4+j]/sum[c*4+3];nn[v*3+j]=Math.round(nor[v*3+j]/l*127)}});
  for(let i=0;i<I.length;i+=3){const a=at[I[i]],b=at[I[i+1]],c=at[I[i+2]];if(a!==b&&b!==c&&a!==c)ix.push(to[I[i]],to[I[i+1]],to[I[i+2]])}
  const o=new BufferGeometry();o.setAttribute('position',new BufferAttribute(pos,3));o.setAttribute('normal',new BufferAttribute(nn,3,true));o.setAttribute('color',new BufferAttribute(new Uint8Array(col),3,true));o.setAttribute('glow',new BufferAttribute(new Uint8Array(glow),1,true));o.setIndex(new BufferAttribute(new Uint32Array(ix),1));g.dispose();return o}

/* the moment of a plant's sway at a place, 0 to 1: neighbours are never quite together (the same sum as in the shader) */
export const swayPhase=(x,y)=>{const v=x*.013+y*.0171;return v-Math.floor(v)};
const SWAY_GLSL=`#ifdef USE_BATCHING
{vec2 wp=batchingMatrix[3].xy;float h=(fract(uT/4.)+fract(wp.x*.013+wp.y*.0171))*6.2831853;transformed+=(d0.xyz*(d0.w+d1.w*sin(h))+(d1.xyz*cos(h*2.)+d2.xyz*sin(h*2.))*d2.w)*(uSway/64000.);}
#endif`;
/* what stands between the camera and the hero thins out, like the game's own plants (hill: it is ground, so it never does; in a room only in third person, ROOM_THIN); land: takes snow and rain; sway: plants; own: the light a room's walls have of their own */
function pieceMat({land=false,hill=false,sway=false,own={value:0},still={value:1}}={}){const m=new MeshLambertMaterial({vertexColors:true});landMaterial(m,{fade:!hill,lit:land,thin:land?VX_FADE:ROOM_THIN});const was=m.onBeforeCompile;
  m.onBeforeCompile=(sh,r)=>{was(sh,r);sh.uniforms.uOwn=own;sh.uniforms.uSway=still;
    sh.vertexShader='attribute float glow;varying float vGlow;'+(sway?'attribute vec4 d0,d1,d2;uniform float uSway;':'')+'\n'+sh.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvGlow=glow;\n'+(sway?SWAY_GLSL:''));
    sh.fragmentShader='uniform float uOwn;varying float vGlow;\n'+sh.fragmentShader.replace('#include <emissivemap_fragment>','#include <emissivemap_fragment>\ntotalEmissiveRadiance+=diffuseColor.rgb*(vGlow+uOwn);')};
  m.customProgramCacheKey=()=>'piece'+(land?1:0)+(sway?1:0)+(hill?1:0);return m}
/* glass and wings leave the picture's marks (its alpha) alone; a flame writes a flame's own (.976: no outline, and the night does not darken it) */
function clearMat(){const m=new MeshLambertMaterial({vertexColors:true,transparent:true,depthWrite:false,blending:CustomBlending,blendEquation:AddEquation,blendSrc:SrcAlphaFactor,blendDst:OneMinusSrcAlphaFactor,blendSrcAlpha:ZeroFactor,blendDstAlpha:OneFactor});m.userData={nomark:1};return m}
function flameMat(){const m=new MeshBasicMaterial({vertexColors:true});m.userData={nomark:1};m.onBeforeCompile=sh=>{sh.fragmentShader=sh.fragmentShader.replace('#include <opaque_fragment>','#include <opaque_fragment>\ngl_FragColor.a=.976;')};m.customProgramCacheKey=()=>'pieceflame';return m}

/* Many still pieces in one draw. It grows as pieces arrive */
function bunch(root,mat,n,shadow){let V=20000,I=30000,v=0,i=0;const m=new BatchedMesh(Math.max(1,n),V,I,mat);m.sortObjects=false;m.frustumCulled=false;m.castShadow=m.receiveShadow=shadow;m.visible=false;m.name='pieces';root.add(m);const ids=new Map();
  return{m,geo(key,make){let g=ids.get(key);if(g!==undefined)return g;const s=make(),a=s.attributes.position.count,b=s.index.count;if(v+a>V||i+b>I){V=Math.max(Math.round(V*1.5),v+a);I=Math.max(Math.round(I*1.5),i+b);m.setGeometrySize(V,I)}g=m.addGeometry(s);v+=a;i+=b;ids.set(key,g);s.dispose();return g},
    dispose(){root.remove(m);m.dispose()},size:()=>[v,i]}}

/* Pieces already read, kept from stage to stage: id → piece */
const PIECE=new Map(),LOADER=new GLTFLoader();
export const readPiece=buf=>new Promise((ok,no)=>LOADER.parse(buf,'',g=>{try{ok(toPiece(g))}catch(e){no(e)}},no));
/* how far off a piece is drawn, how near it plays the clips that never end, and how near a lamp or a candle has the owner's own flame; live: at most so many
   copies at once. Phones: ph times as far, fewer copies, and the pieces marked pc are left out */
export const PIECE_FAR={room:460,fine:150/* nearer than this in third person the furniture has all its corners (lighter) */,grid:.6,door:120/* from above, with the roof on: as far off as the furniture still shows through the door */,small:1250,big:3000,loop:620,lit:760,bug:430,ph:.6,live:14,liveLight:6,lamps:4,lampsLight:2};
export const SOIL=.62;// how much of its own colour a hill has at its top
export const ROOM_GLOW=.28,ROOM_DIM=.82;// the walls' own light (CHAR_GLOW in voxel.js), so the furniture is as bright as they are; and how much darker it is in the villains' dark house
export function createPieces(scene){
  const root=new Group();scene.add(root);const own={value:ROOM_GLOW},still={value:1},mats={land:pieceMat({land:true}),sway:pieceMat({land:true,sway:true,still}),hill:pieceMat({land:true,hill:true,sway:true,still}),room:fireLit(pieceMat({own}),LITF.room||(LITF.room=fireU('hero',{hx:0,hy:0,top:0})),{windows:false,glow:'clamp(vGlow*3.,0.,1.)'}),clear:clearMat(),flame:flameMat()};
  let urls=null,list=[],bugs=[],posts=[],forms=new Map(),litId='',bunches=null,want=[],busy=0,lastT=null,making=false,roomy=false,box=null,landIs=null,G0=()=>0,tone=null;const fresh=[],pool=new Map(),failed=new Set(),lamps=new Map(),M=new Matrix4(),Q=new Quaternion(),E=new Euler(),V3=new Vector3(),X=new Vector3(),Y=new Vector3(),Q2=new Quaternion(),UP=new Vector3(0,0,1);
  // a copy that can play: from the pool, or a new one (SkeletonUtils.clone), with one skeleton for all its parts
  function copy(id,land){const l=pool.get(id);let c=l&&l.pop();if(!c){const P=PIECE.get(id);if(!P)return null;const o=cloneRig(P.proto),parts=o.children.filter(m=>m.isSkinnedMesh);for(const m of parts){m.skeleton=parts[0].skeleton;m.frustumCulled=false}c={id,o,P,parts,mx:new AnimationMixer(o),left:0}}
    for(const m of c.parts){const k=m.name.slice(2);m.material=k==='solid'?mats[land?'land':'room']:mats[k];if(k==='clear')m.renderOrder=5;m.castShadow=m.receiveShadow=k==='solid'&&!!land}root.add(c.o);return c}
  const back=c=>{c.mx.stopAllAction();root.remove(c.o);c.left=0;c.last=null;let l=pool.get(c.id);if(!l)pool.set(c.id,l=[]);l.push(c)};
  /* plays one of a copy's clips: once, and it stays as it ends, or for ever from a moment of its own. Returns how long it lasts */
  const act=(c,name,loop,at=0)=>{const k=c.P.clips[name];if(!k)return 0;const a=c.mx.clipAction(k);a.reset();a.setLoop(loop?LoopRepeat:LoopOnce,loop?Infinity:1);a.clampWhenFinished=true;a.play();if(at)a.time=at%k.duration;return k.duration};
  const once=(c,name)=>{if(c.last&&c.P.clips[c.last])c.mx.clipAction(c.P.clips[c.last]).stop();c.last=name;const s=act(c,name,false);c.left=s?s+.03:0;c.mx.update(0);return s};
  /* where a piece stands: what grows is upright, its foot a little in the ground; everything else lies on the slope, tilted with it. In the house: on its floor */
  function stand(p){const s=p.s||1;Q.setFromEuler(E.set(0,0,p.a||0));Y.setScalar(s);if(p.room){X.set(p.x,p.y,p.z||0);return}
    const c=Math.cos(p.a||0),n=Math.sin(p.a||0),w=Math.max(6,(p.hx||10)*.8),d=Math.max(6,(p.hy||10)*.8),g=(u,v)=>G0(p.x+u*c-v*n,p.y+u*n+v*c),z=g(0,0);
    if(p.up){const q=Math.min(p.big?14:w*.6,40);X.set(p.x,p.y,p.flat?0:Math.min(z,g(q,0),g(-q,0),g(0,q),g(0,-q))-.4);return}
    const a=g(w,0),b=g(-w,0),e=g(0,d),f=g(0,-d),tx=(a-b)/2/w,ty=(e-f)/2/d,l=Math.hypot(tx,ty,1);/* the slope in the piece's own axes, turned to the world's */
    Q2.setFromUnitVectors(UP,V3.set((-tx*c+ty*n)/l,(-tx*n-ty*c)/l,1/l));Q.premultiply(Q2);X.set(p.x,p.y,(z*2+(a+b+e+f)/4)/3-.3+(p.z||0)/* on top of another one */)}
  const put=(o,p)=>{stand(p);o.position.copy(X);o.quaternion.copy(Q);o.scale.copy(Y)},place=(o,p,z)=>{o.position.set(p.x,p.y,z||0);o.rotation.set(0,0,p.a||0);o.scale.setScalar(p.s||1)};
  /* a hill lies in this stage's land: at its foot it has the colours of the ground round it, higher up more and more of its own (what stands on it, grass and rocks, keeps its own) */
  const soil=(g,p)=>{const P=g.attributes.position,C=new Uint8Array(g.attributes.color.array),c=Math.cos(p.a||0),n=Math.sin(p.a||0),s=p.s||1;for(let i=0;i<P.count;i++){const u=P.getX(i)*s,v=P.getY(i)*s,z=P.getZ(i)*s,x=p.x+u*c-v*n,y=p.y+u*n+v*c;if(z>4&&Math.abs(z-G0(x,y))>3.5)continue;
      const t=[0,0,0];for(const [a,b] of [[0,0],[14,0],[-14,0],[0,14],[0,-14]])tone(x+a,y+b).forEach((q,k)=>{t[k]+=q/5});const e=Math.max(0,Math.min(1,(z-8)/52)),k=1-SOIL*e*e*(3-2*e);for(let j=0;j<3;j++)C[i*3+j]=Math.round(C[i*3+j]*(1-k)+t[j]*k)}g.setAttribute('color',new BufferAttribute(C,3,true));return g};
  // a piece's still shape among the others of its bunch: at rest, or as its clip left it
  const shapeOf=(r,odd)=>r.b.geo(r.p.id+(odd?'/'+r.p.on:'')+(r.p.flat?'@'+r.i:'')+(r.lite?'~':''),()=>{const g=stillGeo(r.P,odd?r.p.on:null,r.b!==bunches.land&&r.b!==bunches.room);return r.p.flat&&tone?soil(g,r.p):r.lite?lighter(g,PIECE_FAR.grid):g});
  const rest=r=>{if(r.b)r.b.m.setGeometryIdAt(r.at,shapeOf(r,r.p.k==='two'&&r.n&1))};
  const free=r=>{if(r.c){back(r.c);r.c=null}rest(r)};
  function born(r){const P=r.P=PIECE.get(r.p.id),p=r.p;if(!P.parts.solid)return;const b=r.b=bunches[p.room?'room':p.flat?'hill':P.sway?'sway':'land'];r.lite=!!p.room;r.at=b.m.addInstance(shapeOf(r));seat(r);b.m.setVisibleAt(r.at,false);r.vis=false}
  const seat=r=>{stand(r.p);r.b.m.setMatrixAt(r.at,M.compose(X,Q,Y))};
  const see=(r,v)=>{if(r.b&&r.vis!==v){r.vis=v;r.b.m.setVisibleAt(r.at,v)}};
  const drop=()=>{for(const r of list)if(r.c){back(r.c);r.c=null}for(const b of bugs)if(b.c){back(b.c);b.c=null}for(const c of lamps.values())back(c);lamps.clear();for(const c of forms.values())back(c);forms.clear();if(bunches)for(const k in bunches)bunches[k].dispose();bunches=null};
  // the files, nearest first, three at a time; they are made ready one after the other
  const fetchOne=id=>{busy++;fetch(urls[id]).then(r=>{if(!r.ok)throw new Error(id+': '+r.status);return r.arrayBuffer()}).then(b=>fresh.push([id,b])).catch(e=>{failed.add(id);console.warn('Piece unavailable',e)}).finally(()=>{busy--})};
  const need=(id,d)=>{if(PIECE.has(id)||failed.has(id)||!urls||!urls[id])return;const w=want.find(q=>q.id===id);if(w)w.d=Math.min(w.d,d);else want.push({id,d,on:false})};
  const make=()=>{if(making||!fresh.length)return;making=true;const [id,b]=fresh.shift();readPiece(b).then(P=>{PIECE.set(id,P)}).catch(e=>{failed.add(id);console.warn('Piece unreadable',id,e)}).finally(()=>{making=false;want=want.filter(w=>w.id!==id)})};
  return{
    /* a: {id:url} of every piece's file */
    load(a){urls=a||null},
    /* a piece already read (the tests) */
    model(id,P){PIECE.set(id,P)},
    /* st.pieces: {id, x,y,z, a (0: it faces south), s, k (two: E and E again; once: back by itself; light: a candle), on,off (its clips), loop (a clip that never ends), room (in a house), big (seen from
       far), pc (not on phones), up (it grows: it stands upright on a slope), flat (a hill: it stands on level 0), hx,hy (half its footprint)}; st.bugs: {id, x,y,z, r (how far it roams), fly, night}; st.fire.lit: the lit copy whose flame the nearest of st.posts have */
    set(st){drop();want=[];roomy=false;list=(st.pieces||[]).map((p,i)=>({p,i,n:null}));box=null;for(const {p} of list)if(p.room)box=box?[Math.min(box[0],p.x),Math.min(box[1],p.y),Math.max(box[2],p.x),Math.max(box[3],p.y)]:[p.x,p.y,p.x,p.y];bugs=(st.bugs||[]).map((b,i)=>({b,i}));litId=st.fire&&st.fire.lit||'';posts=litId&&st.posts||[];
      if(list.length)bunches={land:bunch(root,mats.land,list.length,true),sway:bunch(root,mats.sway,list.length,true),hill:bunch(root,mats.hill,4,true),room:bunch(root,mats.room,list.length,false)};if(bunches)bunches.hill.m.renderOrder=6/* as the ground (land.js groundMesh) */},
    /* f.pc: a number for each piece (odd: open, taken, lit, sat on; one that comes back by itself counts up); f.lamps: which posts burn; f.fac: whose house it is. ground:
       how high it is somewhere, top: seen from above, see: whether a place is in the picture or near it (what is not casts no shadow either), land: what it belongs to (built anew, the pieces are set down again). The house's furniture comes all at once, when the last of it has been
       read (room()); until then the house has its own (castle.js). Returns the posts that have the owner's flame now, so that fires.js draws none there */
    update(f,{on,light,ground,land,tone:tn,top,see:inView}){const near=new Set();root.visible=!!on;if(!on||!urls&&!PIECE.size)return near;if(ground)G0=ground;tone=tn;if(land!==landIs){landIs=land;for(const r of list)if(r.b){seat(r);if(r.c)put(r.c.o,r.p)}}const t=f.time||0,dt=lastT===null?0:Math.min(.1,Math.max(0,t-lastT));lastT=t;make();
      const h=f.hero,cx=h?h.x:f.cx,cy=h?h.y:f.cy,F=PIECE_FAR,q=light?F.ph:1,pc=f.pc||[],cap=light?F.liveLight:F.live;let live=0;still.value=f.reduced?.25:1;{const bad=f.fac==='villain';mats.room.color.setScalar((PVW.on?HOUSE_PV[bad?'villain':'hero'][1]:1)*(bad?ROOM_DIM:1))}
      LITF.candles.length=0;let all=true;for(const r of list){if(r.c)live++;if(r.p.room&&!r.P)all=false}roomy=all&&list.length>0;const roof=!!top&&!!box&&Math.hypot(Math.max(box[0]-cx,0,cx-box[2]),Math.max(box[1]-cy,0,cy-box[3]))>F.door;
      for(const r of list){const p=r.p,id=p.id,d=Math.hypot(p.x-cx,p.y-cy),skip=light&&p.pc,seen=!skip&&(!p.room||roomy&&!roof)&&d<(p.room?F.room:(p.big?F.big:F.small)*q)&&(!inView||inView(p.x,p.y)),n=pc[r.i]||0;
        if(!r.P){if(skip||d>(p.room?900:p.big?F.big:F.small+400))continue;if(!PIECE.has(id)){need(id,d);continue}born(r)}
        const lit=p.k==='light',burns=lit&&n&1;if(burns&&p.room)LITF.candles.push([p.x,p.y,(p.z||0)+14,.75]);const flame=lit&&PIECE.has(id+'_lit');if(lit&&d<F.lit)need(id+'_lit',d+40);
        if(r.n===null||!seen){const was=r.n;r.n=n;if(r.c&&!seen)free(r);else if(was!==n)rest(r)}
        if(!seen){see(r,false);continue}
        if(p.room){const lite=!!top||light||d>F.fine+(r.lite?0:20);if(lite!==!!r.lite){r.lite=lite;if(!r.c)rest(r)}}
        const c=r.c;if(c){c.mx.update(dt);if(c.left>0&&(c.left-=dt)<=0){c.left=0;if(r.n===n&&!(p.loop&&d<F.loop*q)&&!burns)free(r)}}
        // a clip to play: one at a time; a new wish waits until the one that plays has ended
        if(r.n!==n&&!(r.c&&r.c.left>0)){const flip=p.k==='once'||(n&1)!==(r.n&1),clip=p.k==='once'||n&1?p.on:p.off;r.n=n;
          if(flip){const kid=flame?id+'_lit':id;if(r.c&&r.c.id!==kid){back(r.c);r.c=null}
            if(!r.c&&live<cap+4&&(r.c=copy(kid,!p.room))){live++;put(r.c.o,p);if(r.P.sway)act(r.c,r.P.sway.name,true,t+swayPhase(p.x,p.y)*r.P.sway.dur);if(flame)act(r.c,'idle',true,r.i*.7);if(p.loop&&!f.reduced)act(r.c,p.loop,true,t+r.i*.37)}
            if(!r.c)rest(r);else if(!once(r.c,clip))free(r)}}
        // clips that never end play near the hero, and a burning candle has its flame there
        else if(!r.c&&live<cap&&(p.loop&&!f.reduced&&d<F.loop*q||burns&&flame&&d<F.lit*q)){if((r.c=copy(burns?id+'_lit':id,!p.room))){live++;put(r.c.o,p);if(p.loop)act(r.c,p.loop,true,t+r.i*.37);if(burns)act(r.c,'idle',true,r.i*.7);r.c.mx.update(0)}}
        else if(r.c&&!(r.c.left>0)&&(p.loop&&(d>F.loop*q*1.15||f.reduced)||lit&&!burns))free(r);
        see(r,!r.c);
        /* near the player the real fire burns on it (realfires.js), and the lit copy's own flame is hidden */
        if(lit&&flame){const real=RF.near('c'+r.i,p.x,p.y);if(r.c)for(const m of r.c.parts)if(m.name==='p_flame')m.visible=!real;if(real){const g=RF.glow('c'+r.i,!!burns);if(g>.02){stand(p);PIECE.get(id+'_lit').sockets.forEach(([x,y,z,h],j)=>{V3.set(x,y,z).multiply(Y).applyQuaternion(Q).add(X);RF.L.push({id:'c'+r.i+'.'+j,kind:'small',x:V3.x,y:V3.y,z:V3.z,high:h*(p.s||1),colour:litId.split('_')[1]||'inferno',wind:0,power:g})})}}}}
      // insects: a few near the hero, flying or walking round a spot of their own
      for(const b of bugs){const B=b.b,d=Math.hypot(B.x-cx,B.y-cy),dark=(f.night||0)>.45;if(d>F.bug*q||light&&b.i%2||B.night!==undefined&&dark!==!!B.night){if(b.c){back(b.c);b.c=null}continue}if(!PIECE.has(B.id)){need(B.id,d);continue}
        if(!b.c){if(live>=cap+4||!(b.c=copy(B.id,true)))continue;live++;act(b.c,B.fly?'Fly':b.c.P.clips.Crawl?'Crawl':'Walk',true,b.i*.17);if(b.c.P.clips.Blink)act(b.c,'Blink',true,b.i)}
        const o=b.c.o,k=(f.reduced?0:t*(B.fly?.55:.1))+b.i*2.1,way=v=>[B.x+B.r*(Math.sin(v)+.42*Math.sin(v*2.3+b.i))*.7,B.y+B.r*(.8*Math.cos(v*.83+b.i)+.36*Math.sin(v*1.9))*.8],[x,y]=way(k),[x1,y1]=way(k+.02);
        o.position.set(x,y,(ground?ground(x,y):0)+(B.fly?B.z+7*Math.sin(k*2.7+b.i)+3*Math.sin(k*7.1):0));o.rotation.set(0,0,Math.atan2(y1-y,x1-x)-Math.PI/2);o.scale.setScalar(B.s||1);b.c.mx.update(dt)}
      // the lamp posts nearest the hero burn with the owner's own flame (the lit copy's; the post itself is drawn with the others in fires.js), and light and die down with its clips
      if(posts.length&&RF.small){/* they burn with the real fire (fires.js) */for(const [i,c] of lamps){for(const m of c.parts)m.visible=true;back(c);lamps.delete(i)}}else if(posts.length){const L=posts.map((p,i)=>({p,i,d:Math.hypot(p.x-cx,p.y-cy)})).filter(o=>o.d<F.lit*q).sort((a,b)=>a.d-b.d).slice(0,light?F.lampsLight:F.lamps);if(L.length)need(litId,L[0].d);
        if(PIECE.has(litId)){for(const [i,c] of lamps)if(!L.some(o=>o.i===i)){back(c);lamps.delete(i)}
          for(const {p,i} of L){const burns=!f.lamps||!!f.lamps[i];let c=lamps.get(i);if(!c){if(!burns||!(c=copy(litId,true)))continue;for(const m of c.parts)m.visible=m.name==='p_flame';act(c,'idle',true,i*.61);c.lit=true;lamps.set(i,c)}
            if(c.lit!==burns){c.lit=burns;once(c,burns?'TurnOn':'TurnOff')}place(c.o,p,ground?ground(p.x,p.y):0);c.mx.update(f.reduced?0:dt);if(c.left>0)c.left-=dt;if(!burns&&!(c.left>0)){back(c);lamps.delete(i);continue}near.add(i)}}}
      /* what an ability turns somebody into (f.forms, src/kitshow.js: the Druid's tree, the Swarm Queen's bees): {key (whose, so it keeps its own copy), id, x,y,z (above the ground), a, s, clip (one that never ends), at (its moment)} */
      {const now=new Set();for(const o of f.forms||[]){if(!PIECE.has(o.id)){need(o.id,0);continue}let c=forms.get(o.key);if(c&&c.id!==o.id){back(c);forms.delete(o.key);c=null}if(!c){if(!(c=copy(o.id,true)))continue;forms.set(o.key,c);const k=o.clip||c.P.sway&&c.P.sway.name;if(k)act(c,k,true,o.at||0);if(o.clip&&c.P.clips.Blink)act(c,'Blink',true,o.at||0)}
        now.add(o.key);c.o.position.set(o.x,o.y,(o.z||0)+(ground?ground(o.x,o.y):0));c.o.rotation.set(0,0,o.a||0);c.o.scale.setScalar(Math.max(.01,o.s||1));c.mx.update(f.reduced?0:dt)}for(const [k,c] of forms)if(!now.has(k)){back(c);forms.delete(k)}}
      for(const k in bunches)bunches[k].m.visible=list.some(r=>r.vis&&r.b===bunches[k]);
      if(urls){want.sort((a,b)=>a.d-b.d);for(const w of want){if(busy>=3)break;if(!w.on){w.on=true;fetchOne(w.id)}}}
      return near},
    has:id=>PIECE.has(id),
    /* the house's furniture is all there */
    room:()=>roomy,
    info:()=>({pieces:list.length,ready:list.filter(r=>r.P).length,shown:list.filter(r=>r.vis).length,live:list.filter(r=>r.c).map(r=>r.c.id),bugs:bugs.filter(b=>b.c).length,lamps:lamps.size,forms:forms.size,waiting:want.length,failed:[...failed],size:bunches?Object.fromEntries(Object.entries(bunches).map(([k,b])=>[k,b.size()])):null}),
    debug:()=>({root,list,lamps,bugs,mats,copy,act,once,place}),
    dispose(){drop();scene.remove(root);for(const k in mats)mats[k].dispose()}};
}
