#!/usr/bin/env node
/* Makes the owner's sculpted 3D flame (models/flames/3d/inferno.glb) light enough for a castle full of torches (Z-318). His file stays as it is.

     node game/tools/flame3d.mjs      writes game/models/fires/inferno.f3d

   The skin (7,000 triangles) is thinned out twice, FULL for torches and hearths and LITE for phones, by taking away the edges whose loss shows least. Its sparks
   become small eight-sided drops. Its bones are written out FPS times a second for the two movements the buildings use, idle and dance.
   The file, read by three/flame3d.js: 'F3D1', the length of a JSON head, the head {rows,bones,clips:{name:[first row, how many]},fps,lods:[{v,i}]}, then for every
   row its bones (3 rows of 4 numbers each, Float32), then each level: places (Int16, 1/16000), colours (Uint8 x3), bones (Uint8 x3), weights (Uint8 x3), triangles (Uint16).
   Places and bones are turned to this world: z up, y and z changed over. */
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {Matrix4,Quaternion,Vector3} from '../vendor/three.module.js';
const game=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..'),FPS=12,FULL=1500,LITE=520;
const b=fs.readFileSync(path.join(game,'models/flames/3d/inferno.glb')),jl=b.readUInt32LE(12),J=JSON.parse(b.toString('utf8',20,20+jl)),bin=b.subarray(28+jl);
const ARR={5121:Uint8Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},NUM={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT4:16};
const acc=i=>{const a=J.accessors[i],v=J.bufferViews[a.bufferView],A=ARR[a.componentType],n=a.count*NUM[a.type],at=(v.byteOffset||0)+(a.byteOffset||0);return new A(bin.buffer.slice(bin.byteOffset+at,bin.byteOffset+at+n*A.BYTES_PER_ELEMENT))};
const srgb=v=>v<=.0031308?v*12.92:1.055*Math.pow(v,1/2.4)-.055;
const M0=J.meshes[0].primitives[0],P=acc(M0.attributes.POSITION),C=acc(M0.attributes.COLOR_0),JO=acc(M0.attributes.JOINTS_0),W=acc(M0.attributes.WEIGHTS_0),I=acc(M0.indices),nV=P.length/3;

/* take edges away one after the other, each time the one that changes the shape least (quadrics), its colour counting too; a point only ever moves onto its neighbour */
function thin(target){const Q=new Float64Array(nV*10),tri=[];for(let i=0;i<I.length;i+=3)tri.push([I[i],I[i+1],I[i+2]]);const at=Array.from({length:nV},()=>new Set()),p=i=>[P[i*3],P[i*3+1],P[i*3+2]],alive=tri.map(()=>true);let left=tri.length;
  const plane=(a,c,d)=>{const u=c.map((v,k)=>v-a[k]),w=d.map((v,k)=>v-a[k]),n=[u[1]*w[2]-u[2]*w[1],u[2]*w[0]-u[0]*w[2],u[0]*w[1]-u[1]*w[0]],l=Math.hypot(...n)||1;return[n[0]/l,n[1]/l,n[2]/l,-(n[0]*a[0]+n[1]*a[1]+n[2]*a[2])/l,l/2]};
  tri.forEach((t,k)=>{const [a,c,d,e,A]=plane(...t.map(p)),q=[a*a,a*c,a*d,a*e,c*c,c*d,c*e,d*d,d*e,e*e];for(const v of t){at[v].add(k);for(let i=0;i<10;i++)Q[v*10+i]+=q[i]*A}});
  const err=(i,j)=>{const x=P[j*3],y=P[j*3+1],z=P[j*3+2];let e=0;for(const v of [i,j]){const q=k=>Q[v*10+k];e+=q(0)*x*x+2*q(1)*x*y+2*q(2)*x*z+2*q(3)*x+q(4)*y*y+2*q(5)*y*z+2*q(6)*y+q(7)*z*z+2*q(8)*z+q(9)}
    const dc=Math.hypot(...[0,1,2].map(k=>(C[i*4+k]-C[j*4+k])/65535)),L=Math.hypot(P[i*3]-x,P[i*3+1]-y,P[i*3+2]-z);return Math.max(0,e)+dc*dc*L*L*.02+L*L*L*1e-4};
  const near=v=>{const s=new Set();for(const k of at[v])for(const w of tri[k])if(w!==v)s.add(w);return s};
  while(left>target){// plain and slow is enough here: a few thousand points, once
    let list=[];for(let v=0;v<nV;v++)if(at[v].size)for(const w of near(v))list.push([err(v,w),v,w]);list.sort((a,c)=>a[0]-c[0]);const done=new Set();let any=false;
    for(const [,v,w] of list){if(left<=target||done.size>nV*.12)break;if(done.has(v)||done.has(w))continue;const nv=near(v),nw=near(w);let both=0;for(const x of nv)if(nw.has(x))both++;if(both!==2)continue;
      let bad=false;for(const k of at[v]){if(tri[k].includes(w))continue;const o=plane(...tri[k].map(p)),n=plane(...tri[k].map(x=>p(x===v?w:x)));if(o[0]*n[0]+o[1]*n[1]+o[2]*n[2]<.35){bad=true;break}}if(bad)continue;
      for(const k of [...at[v]]){if(tri[k].includes(w)){alive[k]=false;left--;for(const x of tri[k])at[x].delete(k)}else{tri[k]=tri[k].map(x=>x===v?w:x);at[w].add(k)}}at[v].clear();for(let i=0;i<10;i++)Q[w*10+i]+=Q[v*10+i];for(const x of nv)done.add(x);done.add(v);done.add(w);any=true}
    if(!any)break}
  return tri.filter((_,k)=>alive[k])}

/* the bones: the skin's, then one for each spark */
const skin=J.skins[0],inv=acc(skin.inverseBindMatrices),sparks=J.nodes.map((n,i)=>[n,i]).filter(([n])=>n.mesh===1).map(([,i])=>i),bones=skin.joints.length+sparks.length,parent=new Map();J.nodes.forEach((n,i)=>(n.children||[]).forEach(c=>parent.set(c,i)));
const S=new Matrix4().set(1,0,0,0, 0,0,1,0, 0,1,0,0, 0,0,0,1);
function pose(clip,t){const T=J.nodes.map(n=>({p:new Vector3(...(n.translation||[0,0,0])),q:new Quaternion(...(n.rotation||[0,0,0,1])),s:new Vector3(...(n.scale||[1,1,1]))}));
  for(const c of clip.channels){const s=clip.samplers[c.sampler],X=acc(s.input),V=acc(s.output);let k=0;while(k<X.length-2&&X[k+1]<=t)k++;const f=s.interpolation==='STEP'?0:Math.min(1,Math.max(0,(t-X[k])/(X[k+1]-X[k]||1))),o=T[c.target.node];
    if(c.target.path==='rotation')o.q=new Quaternion().fromArray(V,k*4).slerp(new Quaternion().fromArray(V,k*4+4),f);else o[c.target.path==='scale'?'s':'p']=new Vector3().fromArray(V,k*3).lerp(new Vector3().fromArray(V,k*3+3),f)}
  const W=new Map(),world=i=>{if(!W.has(i)){const m=new Matrix4().compose(T[i].p,T[i].q,T[i].s);W.set(i,parent.has(i)?new Matrix4().multiplyMatrices(world(parent.get(i)),m):m)}return W.get(i)},out=[];
  const put=m=>{const e=new Matrix4().multiplyMatrices(S,m).multiply(S).elements;for(let r=0;r<3;r++)out.push(e[r],e[r+4],e[r+8],e[r+12])};
  skin.joints.forEach((n,k)=>put(world(n).clone().multiply(new Matrix4().fromArray(inv,k*16))));for(const n of sparks)put(world(n));return out}
const rows=[],clips={};for(const name of ['idle','dance']){const c=J.animations.find(a=>a.name===name),len=Math.max(...c.samplers.map(s=>J.accessors[s.input].max[0])),n=Math.round(len*FPS);clips[name]=[rows.length,n];for(let i=0;i<=n;i++)rows.push(pose(c,i===n?0:i/n*len))}

const out=[],lods=[];
for(const target of [FULL,LITE]){const T=thin(target),id=new Map(),pos=[],col=[],bn=[],wt=[],ix=[];
  for(const t of T)for(const v of [t[0],t[2],t[1]])ix.push(id.has(v)?id.get(v):(()=>{const n=id.size;id.set(v,n);pos.push(P[v*3],P[v*3+2],P[v*3+1]);for(let k=0;k<3;k++)col.push(Math.round(255*srgb(C[v*4+k]/65535)));
    const w=[0,1,2,3].map(k=>[W[v*4+k],JO[v*4+k]]).sort((a,c)=>c[0]-a[0]).slice(0,3),s=w.reduce((a,x)=>a+x[0],0),q=w.map(x=>Math.round(x[0]/s*255));q[0]+=255-q[0]-q[1]-q[2];wt.push(...q);bn.push(...w.map(x=>x[1]));return n})());
  // the sparks: a drop of eight sides, in the colour of the flame's heart
  const ec=acc(J.meshes[1].primitives[0].attributes.COLOR_0),e=[0,1,2].map(k=>Math.round(255*srgb(ec[k]/65535)));
  sparks.forEach((_,k)=>{const a=pos.length/3,r=.019;for(const v of [[r,0,0],[0,r,0],[-r,0,0],[0,-r,0],[0,0,.036],[0,0,-.02]]){pos.push(...v);col.push(...e);bn.push(skin.joints.length+k,0,0);wt.push(255,0,0)}for(let i=0;i<4;i++){const j=(i+1)%4;ix.push(a+i,a+j,a+4,a+j,a+i,a+5)}});
  const n=pos.length/3;if(n>65535)throw new Error('too many points');lods.push({v:n,i:ix.length});const pad=u=>{const x=Buffer.from(u.buffer,u.byteOffset,u.byteLength),r=x.length%4;return r?Buffer.concat([x,Buffer.alloc(4-r)]):x};
  out.push(pad(Int16Array.from(pos,v=>Math.round(v*16000))),pad(Uint8Array.from(col)),pad(Uint8Array.from(bn)),pad(Uint8Array.from(wt)),pad(Uint16Array.from(ix)))}
let head=JSON.stringify({rows:rows.length,bones,clips,fps:FPS,lods});while(head.length%4)head+=' ';const h=Buffer.alloc(8);h.write('F3D1',0,'latin1');h.writeUInt32LE(head.length,4);
const file=Buffer.concat([h,Buffer.from(head),Buffer.from(Float32Array.from(rows.flat()).buffer),...out]);fs.mkdirSync(path.join(game,'models/fires'),{recursive:true});fs.writeFileSync(path.join(game,'models/fires/inferno.f3d'),file);
console.log(head.trim(),Math.round(file.length/1024)+' KB');
