/* The ten weapon levels on the block weapons (Z-222, 2026-12-22). The colours are WEAPON_LV's in src/rig.js (test-three.mjs compares them). A
   hero's own weapon is part of its look, so here the level recolours that weapon's blocks and builds its ornament round it, measured from the
   weapon itself: an edge, runes, embers, jade spurs, gold rails and a crown, ice, lightning, thorns, void shards, and wings with a halo.
   Fists get gauntlets. Any other weapon in hand is the chibi drawing given thickness, which already has the level painted on (levelArt). */
import {Group,Mesh,Matrix4,Vector3,BufferGeometry,BufferAttribute} from '../vendor/three.module.js';
import {joinGeo,joinMat,PVW} from './joined.js';
export const LEVELS=[null,
 {r:[0x5c6876,0xa9b8c6,0xf2f8ff],a:0xffffff},{r:[0x243a66,0x4a78b8,0xa8d8ff],a:0x58e0ff},{r:[0x3a1c16,0x8a3a20,0xe88848],a:0xff8a1e},{r:[0x0e4636,0x2a9a70,0xa4f0c8],a:0x4cf0a0},
 {r:[0x7a4c0c,0xdca02c,0xffeea0],a:0xffd040},{r:[0x2c6a94,0x7cc8ec,0xf0fcff],a:0xa8f0ff},{r:[0x2a2264,0x6456c4,0xcfc8ff],a:0xfff060},{r:[0x3c060e,0xa01426,0xf0586a],a:0xff2440},
 {r:[0x0c0616,0x34184e,0x8a58c0],a:0xc060ff},{r:[0xc08a34,0xfff0c0,0xffffff],a:0xfff4a8}];
const SL=16,V=new Vector3(),A=new Vector3(),B=new Vector3(),C=new Vector3(),CACHE=new Map(),rgb=c=>[c>>16&255,c>>8&255,c&255].map(v=>Math.pow(v/255,2.2)),mix=(a,b,k)=>a.map((v,i)=>v+(b[i]-v)*k);
const blocks=G=>{const out=[];G.traverse(o=>{if(o.isMesh&&!o.isInstancedMesh&&!o.userData.lv&&(o.userData.g0||o.geometry).attributes.color)out.push(o)});return out};
/* from a part to the weapon's own frame, however the part is nested */
const inG=(o,G)=>{const m=new Matrix4();for(let q=o;q&&q!==G;q=q.parent){q.updateMatrix();m.premultiply(q.matrix)}return m};
/* the weapon's length, the way it points and how wide it is along the way. z runs from the hand to its head */
function measure(G,list){const tri=[];let lo=new Vector3(1e9,1e9,1e9),hi=new Vector3(-1e9,-1e9,-1e9);
  for(const o of list){const g=o.userData.g0||o.geometry,P=g.attributes.position,I=g.index,M=inG(o,G);for(let i=0;i<I.count;i++){V.fromBufferAttribute(P,I.getX(i)).applyMatrix4(M);tri.push(V.x,V.y,V.z);lo.min(V);hi.max(V)}}
  if(!tri.length){lo.set(-3,-3,-3);hi.set(3,3,3)}
  const S=[hi.x-lo.x,hi.y-lo.y,hi.z-lo.z],ax=S.indexOf(Math.max(...S)),rest=[0,1,2].filter(i=>i!==ax),long=S[ax]>1.7*Math.max(S[rest[0]],S[rest[1]]),L=lo.toArray(),H=hi.toArray(),zi=long?ax:2,sg=long&&Math.abs(L[ax])>Math.abs(H[ax])?-1:1;
  const [p,q]=[0,1,2].filter(i=>i!==zi),yi=S[p]>S[q]?p:q,z=new Vector3().setComponent(zi,sg),y=new Vector3().setComponent(yi,1),x=new Vector3().crossVectors(y,z),basis=new Matrix4().makeBasis(x,y,z),inv=basis.clone().invert();
  const u0=sg>0?L[zi]:-H[zi],u1=sg>0?H[zi]:-L[zi],st=Math.max(1e-3,(u1-u0)/SL),W=Array.from({length:SL},()=>[9e9,-9e9,9e9,-9e9]);
  for(let i=0;i<tri.length;i+=9){const T=[A,B,C].map((v,k)=>v.set(tri[i+k*3],tri[i+k*3+1],tri[i+k*3+2]).applyMatrix4(inv)),a=Math.min(...T.map(v=>v.z)),b=Math.max(...T.map(v=>v.z));
    for(let s=Math.max(0,Math.floor((a-u0)/st+.02)),e=Math.min(SL-1,Math.floor((b-u0)/st-.02));s<=e;s++)for(const v of T){const w=W[s];w[0]=Math.min(w[0],v.y);w[1]=Math.max(w[1],v.y);w[2]=Math.min(w[2],v.x);w[3]=Math.max(w[3],v.x)}}
  if(!tri.length)W.forEach(w=>w.splice(0,4,-3,3,-3,3));
  for(let s=0;s<SL;s++)if(W[s][1]<W[s][0]){let n=null;for(let k=1;k<SL&&!n;k++)n=[W[s-k],W[s+k]].find(w=>w&&w[1]>w[0]);W[s]=(n||[-1,1,-1,1]).slice()}
  return{u0,u1,W,long,basis,inv,head:long?u0+(u1-u0)*.4:u0,at:u=>W[Math.max(0,Math.min(SL-1,Math.floor((u-u0)/st)))]}}
/* the weapon's own blocks in the level's colours: its head nearly all, its handle a little */
function tinted(o,G,F,lv,k0){const g=o.userData.g0,key=g.uuid+'|'+lv;let t=CACHE.get(key);if(t)return t;const L=LEVELS[lv],R=L.r.map(rgb),P=g.attributes.position,K=g.attributes.color,N=new Uint8Array(K.count*3),M=inG(o,G).premultiply(F.inv);
  for(let i=0;i<K.count;i++){V.fromBufferAttribute(P,i).applyMatrix4(M);const c=[K.getX(i),K.getY(i),K.getZ(i)],l=Math.pow(c[0]*.3+c[1]*.59+c[2]*.11,.45),q=l<.4?mix(R[0],R[1],l/.4):mix(R[1],R[2],(l-.4)/.6),e=mix(c,q,V.z>=F.head-.01?k0:.3);for(let j=0;j<3;j++)N[i*3+j]=Math.round(Math.min(1,e[j])*255)}
  t=new BufferGeometry();for(const n in g.attributes)if(n!=='color')t.setAttribute(n,g.attributes[n]);t.setAttribute('color',new BufferAttribute(N,3,true));t.setIndex(g.index);CACHE.set(key,t);return t}
/* the ornament, in the frame measure() gives: z along the weapon, y its wider side, x its thinner one. still: fixed to it; turn: circles it */
export function ornament(F,lv){const L=LEVELS[lv],[D,M,H]=L.r,G=L.a,W=0xffffff,still=[],turn=[],{u0,u1,head}=F,len=u1-u0,q=Math.max(.7,Math.min(1.35,len/22)),n=Math.max(3,Math.round((u1-head)/(3.2*q))),stp=(u1-head)/n;
  const b=(l,w,d,h,c,x,y,z,g,rx,ry,rz)=>l.push({w:w*q,d:d*q,h:h*q,c,x,y,z,g:g?1:0,rx:rx||0,ry:ry||0,rz:rz||0}),mid=u=>{const w=F.at(u);return[(w[2]+w[3])/2,(w[0]+w[1])/2]},side=(u,s,o=0)=>{const w=F.at(u);return s>0?w[1]+o*q:w[0]-o*q},face=(u,s,o=0)=>{const w=F.at(u);return s>0?w[3]+o*q:w[2]-o*q};
  const ring=(u,c,h,g,o=.5)=>{const w=F.at(u);still.push({w:w[3]-w[2]+o*q,d:w[1]-w[0]+o*q,h:h*q,c,x:(w[2]+w[3])/2,y:(w[0]+w[1])/2,z:u,g:g?1:0,rx:0,ry:0,rz:0})},rail=(c,w,g,o=.2)=>{for(let i=0;i<n;i++)for(const s of [1,-1]){const u=head+(i+.5)*stp;still.push({w:w*q,d:w*q,h:stp+.05,c,x:mid(u)[0],y:side(u,s,o),z:u,g:g?1:0,rx:0,ry:0,rz:0})}},[tx,ty]=mid(u1-.1);
  if(lv===1){for(let i=0;i<n;i++){const u=head+(i+.5)*stp;still.push({w:.8*q,d:.8*q,h:stp+.05,c:W,x:mid(u)[0],y:side(u,1,.1),z:u,g:1,rx:0,ry:0,rz:0})}ring(head,H,1.1)}
  else if(lv===2){ring(head,G,.7,1);for(let i=0;i<n;i++){const u=head+(i+.5)*stp;for(const s of [1,-1]){b(still,.4,1.5,.6,G,face(u,s,.1),mid(u)[1],u,1,s*.75);b(still,.4,.6,1.5,i%2?W:G,face(u,s,.12),mid(u)[1],u+.5*q,1,s*.75)}}b(still,1.1,1.1,1.1,G,tx,ty,u1+1.2*q,1,.78,.6)}
  else if(lv===3){for(let i=0;i<n;i++){const u=head+(i+.5)*stp;for(const s of [1,-1]){b(still,.4,.8,2.2,i%2?G:0xffd050,face(u,s,.1),mid(u)[1]+(i%2?.5:-.5)*q,u,1);b(still,1,1.6,2,i%2?0xe04818:G,mid(u)[0],side(u,s,.5),u,1,-s*.5)}}for(const [y,h,c] of [[0,5,0xffd050],[1.2,3.4,G],[-1.2,2.8,0xe04818]])b(still,1.4,1.3,h,c,tx,ty+y*q,u1+h*q*.4,1);for(let i=0;i<5;i++){const a=i*2.51;b(turn,.8,.8,.8,i%2?0xffd050:G,Math.cos(a)*3.6*q,Math.sin(a)*3.6*q,head+(u1-head)*(i+.5)/5,1)}}
  else if(lv===4){ring(head,H,1.6);for(const s of [1,-1]){b(still,1.6,4.4,1.8,M,mid(head)[0],side(head,s,1.6),head+1*q,0,s*.5);b(still,1.1,2.4,1.2,G,mid(head)[0],side(head,s,4),head+2.4*q,1,s*.6);for(let i=1;i<n;i+=2){const u=head+(i+.5)*stp;b(still,1.5,1.5,1.5,i%4>1?G:H,mid(u)[0],side(u,s,.3),u,i%4>1,.785)}}for(const s of [1,-1])b(still,.6,1.8,1.8,G,face(head+stp,s,.1),mid(head+stp)[1],head+stp,1,.785)}
  else if(lv===5){rail(M,1);ring(head,H,1.4);ring(head+1.6*q,D,.8);ring(head+2.6*q,H,.8);for(const y of [-1.8,0,1.8]){b(still,1.2,1,y?2.8:4.4,y?M:G,tx,ty+y*q,u1+(y?1.2:2)*q,!y);b(still,1.4,1.2,1,W,tx,ty+y*q,u1+(y?2.8:4.6)*q,1)}b(still,1.6,4.8,1.2,H,tx,ty,u1+.2*q);for(const s of [1,-1])b(still,.6,1.6,1.6,0xe82840,face(head+1.6*q,s,.2),mid(head)[1],head+1.6*q,1,.785)}
  else if(lv===6){for(let i=0;i<n;i++){const u=head+(i+.3)*stp,s=i%2?1:-1,h=3+(i*7%3);b(still,1.3,1.3,h,i%3?G:W,mid(u)[0],side(u,s,.8),u+q,i%3!==0,-s*.8);b(still,1,1,h*.7,M,face(u,-s,.4),mid(u)[1],u+q,0,0,-s*.8)}b(still,1.6,1.6,5.4,G,tx,ty,u1+1.8*q,1);b(still,1,1,3.4,W,tx,ty+1.1*q,u1+1*q,1,-.4);b(still,1,1,3,M,tx,ty-1.1*q,u1+.9*q,0,.4);ring(head,H,1)}
  else if(lv===7){const m=n+2;for(let i=0;i<m;i++){const u=head-stp+(i+.5)*stp,s=i%2?1:-1,w=F.at(u),r=(w[1]-w[0])/2+1.2*q,a=Math.atan2(2*r,stp);for(const f of [1,-1])still.push({w:.6*q,d:.7*q,h:Math.hypot(2*r,stp),c:i%3?G:W,x:face(u,f,.4),y:mid(u)[1],z:u,g:1,rx:-s*a*f,ry:0,rz:0})}ring(head,H,1.2);for(let i=0;i<6;i++){const a=i*Math.PI/3;b(turn,.7,2.2,.7,i%2?G:0xb090ff,Math.cos(a)*4.4*q,Math.sin(a)*4.4*q,head+(u1-head)*(i%3+.5)/3,1,i,0,a)}}
  else if(lv===8){for(let i=0;i<n;i++){const u=head+(i+.5)*stp;for(const s of [1,-1]){if((i+(s>0?0:1))%2)continue;b(still,1.4,1.5,3.6,M,mid(u)[0],side(u,s,.7),u-.6*q,0,s*2.3);b(still,.9,.9,2.2,G,mid(u)[0],side(u,s,2.4),u-1.9*q,1,s*2.3)}for(const s of [1,-1])b(still,.4,.7,stp/q+.1,G,face(u,s,.1),mid(u)[1],u,1)}b(still,1.4,1.4,3.6,M,tx,ty+.6*q,u1+.8*q,0,-.7);b(still,1,1,2.4,G,tx,ty+2.4*q,u1+1.6*q,1,-1.7);ring(head,D,1.6)}
  else if(lv===9){rail(G,.6,1,.1);ring(head,D,1.8);ring(head+1.3*q,G,.5,1);for(let i=0;i<7;i++){const a=i*2.4,r=(4.2+i%3*.7)*q,z=head+(u1+3*q-head)*(i+.5)/7;b(turn,1.5,1.5,2.6,i%2?D:M,Math.cos(a)*r,Math.sin(a)*r,z,0,a,.5);b(turn,.7,.7,1.6,G,Math.cos(a)*r*1.18,Math.sin(a)*r*1.18,z,1,a,.5)}b(still,1.6,1.6,1.6,0x050208,tx,ty,u1+2.6*q,0,.785,.6);b(still,.8,2.8,.5,G,tx,ty,u1+2.6*q,1);b(still,.8,.5,2.8,G,tx,ty,u1+2.6*q,1)}
  else if(lv===10){rail(H,.9,1);ring(head,M,1.6);ring(head+1.4*q,W,.6,1);for(const s of [1,-1])for(let i=0;i<4;i++){const l=8-i*1.7,t=.5-i*.28;b(still,.9,l,1.3,i%2?M:W,mid(head)[0],side(head,s,.3)+s*Math.cos(t)*l*.5*q,head-i*1.3*q+Math.sin(t)*l*.5*q,i%2===0,s*t);b(still,1,1.4,.9,D,mid(head)[0],side(head,s,.3)+s*Math.cos(t)*l*q,head-i*1.3*q+Math.sin(t)*l*q,0,s*t)}
    for(let i=0;i<14;i++){const a=i/14*Math.PI*2;b(turn,.9,1.9,.7,i%2?G:W,Math.cos(a)*4.6*q,Math.sin(a)*4.6*q,u1+1.4*q,1,0,0,a)}b(still,1.4,1.4,4,W,tx,ty,u1+1.6*q,1);b(still,.8,4.4,.8,G,tx,ty,u1+1.6*q,1);for(let i=0;i<4;i++){const a=i*1.57;b(turn,.7,.7,.7,W,Math.cos(a)*3*q,Math.sin(a)*3*q,head+(u1-head)*(i+.5)/4,1)}}
  return{still,turn}}
/* a glove of plates for a hand that fights bare */
const GLOVE={u0:9.6,u1:16.4,head:9.6,long:false,at:u=>u<12?[-2.9,2.9,-2.9,2.9]:[-3.1,3.1,-3.1,3.1]};
const glove=lv=>{const [D,M,H]=LEVELS[lv].r;return[{w:5.6,d:5.6,h:2.6,c:M,x:0,y:0,z:10.8},{w:6,d:6,h:.8,c:H,x:0,y:0,z:9.6},{w:5.2,d:5.2,h:3.6,c:D,x:0,y:0,z:13.8},...[-1.8,0,1.8].map(y=>({w:1.4,d:1.4,h:1.6,c:H,x:2.2,y,z:15.4}))].map(r=>({g:0,rx:0,ry:0,rz:0,...r}))};
function wear(M,G,F,lv,key,extra){const mat=M.lvMat||(M.lvMat=joinMat());let g=CACHE.get(key);if(!g){const o=ornament(F,lv);g={still:joinGeo((extra||[]).concat(o.still)),turn:o.turn.length?joinGeo(o.turn):null};CACHE.set(key,g)}
  const box=new Group();box.matrixAutoUpdate=true;box.quaternion.setFromRotationMatrix(F.basis);G.add(box);const a=new Mesh(g.still,mat);a.userData.lv=1;a.castShadow=true;box.add(a);let t=null;if(g.turn){t=new Mesh(g.turn,mat);t.userData.lv=1;box.add(t)}M.lvG.push(box);if(t)M.lvT.push(t)}
/* h.wl: the level of the weapon in hand. Called after every setWeapon; does nothing until the weapon, its level or the view changes */
export function dress(M,h,t){const lv=LEVELS[h.wl]?h.wl:0,key=lv?lv+'|'+(M.mine?1:0)+'|'+h.weapon+'|'+PVW.on+'|'+!!h.offArt:'';
  if(M.lvK!==key&&(M.lvK||key)){M.lvK=key;M.alpha=undefined;(M.lvG||[]).forEach(g=>g.parent&&g.parent.remove(g));M.lvG=[];M.lvT=[];(M.lvO||[]).forEach(o=>{o.geometry=o.userData.g0});M.lvO=[];M.foe=undefined;
    if(lv){let n=0;if(M.mine&&M.grips)M.grips.forEach((q,i)=>{if(!q.G.visible)return;const list=blocks(q.G);list.forEach(o=>{if(!o.userData.g0)o.userData.g0=o.geometry});const F=measure(q.G,list);n++;list.forEach(o=>{o.geometry=tinted(o,q.G,F,lv,F.long?.82:.62);M.lvO.push(o)});wear(M,q.G,F,lv,(list[0]?list.map(o=>o.userData.g0.uuid).join():'air')+'|'+i+'|'+lv)});
      if(!n&&h.weapon==='fists'&&M.armL)for(const a of [M.hdR||M.armR,M.hdL||M.armL])wear(M,a,{...GLOVE,basis:new Matrix4().makeBasis(new Vector3(1,0,0),new Vector3(0,-1,0),new Vector3(0,0,-1))},lv,'glove|'+lv,glove(lv))}}
  if(lv&&M.lvT.length){M.lvT.forEach((o,i)=>{o.rotation.z=h.still?0:t*(lv===10?1.4:lv===7?5:lv===3?2.4:1.1)*(i%2?-1:1);o.position.z=h.still?0:Math.sin(t*2.2+i)*.5})}
  if(M.lvMat)M.lvMat.userData.flash.value=h.hit>0?Math.min(.9,h.hit*4):0}
export const undress=M=>{if(M.lvMat)M.lvMat.dispose()};
