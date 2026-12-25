/* The owner's sculpted 3D flame on what is built: both castles, the keeps, the watchtowers and the barracks (owner 2026-12-25: "check all the flames inside
   castle and towers ... it should be 3D, with 30 degree ... or check the imported flame package"). Until then they were the flat pixel flames, which turn to the
   camera. This is the package's own model (models/flames/3d), round, with nine tongues; tools/flame3d.mjs makes it light: models/fires/inferno.f3d.
   All flames on one part of a building are one draw. Every flame bends by its bones in the shader, in its own time and turned its own way. It lights itself
   and leaves a flame's mark (.976, fires.js). Until the file has loaded, and if it never does, the flat flames burn there as before.
   The flat views show pictures of it from 30 degrees above: tools/flame-pictures.html. */
import {InstancedBufferGeometry,InstancedBufferAttribute,BufferAttribute,Box3,Vector4,ShaderMaterial,DataTexture,DataUtils,HalfFloatType,RGBAFormat,LinearFilter,ClampToEdgeWrapping,DoubleSide} from '../vendor/three.module.js';
import {FLU,flameBunch} from './fires.js';
export const F3={ready:false,on:false,mat:null,lods:null,clips:null,fps:12};
const VERT=`uniform float uT;uniform sampler2D uBones;uniform vec4 uClip[2];attribute vec3 color,aJ,aW;attribute vec4 aA;attribute vec3 aB;varying vec3 vC;
vec4 row(float b,float r,float y){return texture2D(uBones,vec2((b*3.+r+.5)/BONES,y));}
void main(){vec4 k=uClip[int(aB.y+.5)],p=vec4(position*2.0479375,1.);float y=(k.x+.5+mod((uT+aB.x)*k.z,k.y))/ROWS;vec3 v=vec3(0.);
  for(int i=0;i<3;i++){float b=i==0?aJ.x:i==1?aJ.y:aJ.z,w=i==0?aW.x:i==1?aW.y:aW.z;if(w>.004)v+=w*vec3(dot(row(b,0.,y),p),dot(row(b,1.,y),p),dot(row(b,2.,y),p));}
  float c=cos(aB.z),s=sin(aB.z);v=vec3(c*v.x-s*v.y,s*v.x+c*v.y,v.z)*aA.w;vC=color;gl_Position=projectionMatrix*viewMatrix*modelMatrix*vec4(aA.xyz+v,1.);}`,
FRAG=`varying vec3 vC;void main(){gl_FragColor=vec4(vC,.976);}`;
/* the file made by tools/flame3d.mjs */
export function readFlame(buf){const dv=new DataView(buf);if(dv.getUint32(0,true)!==0x31443346)throw new Error('not a flame');const n=dv.getUint32(4,true),H=JSON.parse(new TextDecoder().decode(new Uint8Array(buf,8,n)));let o=8+n;
  const take=(A,k)=>{const a=new A(buf.slice(o,o+k*A.BYTES_PER_ELEMENT));o+=Math.ceil(k*A.BYTES_PER_ELEMENT/4)*4;return a},M=take(Float32Array,H.rows*H.bones*12),half=new Uint16Array(M.length);for(let i=0;i<M.length;i++)half[i]=DataUtils.toHalfFloat(M[i]);
  const lods=H.lods.map(l=>({position:new BufferAttribute(take(Int16Array,l.v*3),3,true),color:new BufferAttribute(take(Uint8Array,l.v*3),3,true),aJ:new BufferAttribute(take(Uint8Array,l.v*3),3),aW:new BufferAttribute(take(Uint8Array,l.v*3),3,true),index:new BufferAttribute(take(Uint16Array,l.i),1)}));
  return{H,M,half,lods}}
export function setFlame(F){const {H}=F,tx=new DataTexture(F.half,H.bones*3,H.rows,RGBAFormat,HalfFloatType);tx.minFilter=tx.magFilter=LinearFilter;tx.wrapS=tx.wrapT=ClampToEdgeWrapping;tx.needsUpdate=true;const c=n=>new Vector4(H.clips[n][0],H.clips[n][1],H.fps,0);
  F3.mat=new ShaderMaterial({vertexShader:VERT,fragmentShader:FRAG,side:DoubleSide,defines:{BONES:(H.bones*3).toFixed(1),ROWS:H.rows.toFixed(1)},uniforms:{uT:FLU.time,uBones:{value:tx},uClip:{value:['idle','dance'].map(c)}}});
  F3.mat.userData={nomark:1,solid:false,smoked:1};F3.lods=F.lods;F3.clips=H.clips;F3.fps=H.fps;F3.ready=true}
export function loadFlame(url){if(F3.on||!url)return;F3.on=true;fetch(url).then(r=>{if(!r.ok)throw new Error('flame: '+r.status);return r.arrayBuffer()}).then(b=>setFlame(readFlame(b))).catch(e=>console.warn('The 3D flame is unavailable',e))}
/* many flames on one part, as flameBunch, which it is until the model is there: turn(), called every frame, changes it over. lite: the thinner one */
export function solidBunch(pa,max=48,lite=false){const m=flameBunch(pa,max),L=[],add0=m.userData.add,flat=m.dispose;let g=null;
  m.userData.add=(x,y,z,h,kind,move='idle',ph=0)=>{if(!add0(x,y,z,h,kind,move,ph))return false;L.push([x,y,z,h,move==='dance'?1:0,ph]);return true};
  m.userData.turn=()=>{if(g||!F3.ready)return;const S=F3.lods[lite?1:0];g=new InstancedBufferGeometry();for(const k of ['position','color','aJ','aW'])g.setAttribute(k,S[k]);g.setIndex(S.index);const A=new Float32Array(L.length*4),B=new Float32Array(L.length*3);
    L.forEach(([x,y,z,h,mv,ph],i)=>{A.set([x,y,z,h],i*4);B.set([ph,mv,(i*2.4+ph*1.7)%6.283],i*3)});g.setAttribute('aA',new InstancedBufferAttribute(A,4));g.setAttribute('aB',new InstancedBufferAttribute(B,3));g.instanceCount=L.length;g.boundingBox=new Box3();flat();m.geometry=g;m.material=F3.mat};
  m.dispose=()=>{if(g)g.dispose();else flat()};return m}
