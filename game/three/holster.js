/* Putting a weapon away and drawing it again (R; the rules are HOLSTER in game.js, the clock is holOf in render.js). Owner 2026-12-24: "make draw and holster weapon
   animations". The hand goes up over the shoulder, or down to the hip, lets go there, and comes back; drawing is the same way round. A long weapon lies across the back,
   a small one hangs at the hip, one made of light goes out. In first person the hands go down out of the picture with it and come up again. Drawing only.
   h.hol: it is away (or on its way there), h.holK: how much of the motion is done, 0 to 1. Called after every pose (poseHero in voxel.js). */
import {Vector3,Quaternion,Matrix4} from '../vendor/three.module.js';
import {FIG,reachTo} from './women.js';
const clamp=(v,a,b)=>v<a?a:v>b?b:v,soft=u=>{u=clamp(u,0,1);return u*u*(3-2*u)},lerp=(a,b,k)=>a+(b-a)*k;
const LIGHT=new Set(['orb','wind','fire','blackhole','holo']),V=new Vector3(),W=new Vector3(),MX=new Matrix4(),QH=new Quaternion(),QI=new Quaternion(),PH=new Vector3(),DOWN=new Vector3(0,0,-1);
/* every solid corner under o, in o's own frame: f(x, y, z). skip: a part to leave out */
function corners(o,f,skip,step=1){const go=(q,m)=>{for(const c of q.children){if(skip&&skip(c))continue;c.updateMatrix();const n=new Matrix4().multiplyMatrices(m,c.matrix);
  if(c.isMesh&&c.geometry&&!c.userData.motes&&!c.userData.lv&&!c.material.transparent&&c.material.isMeshLambertMaterial){if(c.isInstancedMesh){const v=c.userData.vox;if(v)for(let i=0;i<v.list.length;i+=4*step)f(V.set(v.list[i],v.list[i+1],v.list[i+2]).applyMatrix4(n))}
    else{const p=c.geometry.attributes.position;for(let i=0;i<p.count;i+=step)f(V.fromBufferAttribute(p,i).applyMatrix4(n))}}go(c,n)}};go(o,new Matrix4())}
/* how long, wide and thick a weapon is, from the hand (measured once) */
const SIZE=new WeakMap();
/* another weapon hangs in that grip now (weapons.js) */
export const unsize=G=>SIZE.delete(G);
function sizeOf(G){let s=SIZE.get(G);if(!s){const a=[99,99,99],b=[-99,-99,-99];let n=0;corners(G,v=>{n++;for(let i=0;i<3;i++){const x=v.getComponent(i);if(x<a[i])a[i]=x;if(x>b[i])b[i]=x}},null,2);s={n,a,b,len:b[2]-a[2],sg:b[2]>-a[2]?1:-1};s.far=Math.max(b[2],-a[2]);s.near=s.len-s.far;SIZE.set(G,s)}return s}
/* where this body's back and hips are: a cloak, a pack or a wide belt pushes the weapon out */
function fitOf(M,things){if(M.holFit)return M.holFit;const no=new Set([M.armL,M.armR,M.legL,M.legR,M.head,...things.map(q=>q.G)]),X=[],Y=[],at=(l,k,d)=>l.length>12?(l.sort((a,b)=>a-b),l[Math.floor((l.length-1)*k)]):d;
  corners(M.inner,v=>{if(v.z>13&&v.z<27&&Math.abs(v.y)<6)X.push(v.x);if(v.z>10&&v.z<18&&Math.abs(v.x)<4)Y.push(Math.abs(v.y))},c=>no.has(c),3);return M.holFit={x:clamp(at(X,.03,-6),-13,-5),y:clamp(at(Y,.95,6.5),5.5,10)}}
/* the place of one weapon, in the upper body's frame: p where the point it is held by goes, q how it is turned, t where the hand takes it. s: -1 the right side, 1 the left */
function sheath(M,h,it,F){const z=sizeOf(it.G),s=it.a===M.armR?-1:1,P={p:new Vector3(),q:new Quaternion(),t:new Vector3(),hip:false},wide=z.b[0]-z.a[0]>=z.b[1]-z.a[1],thick=wide?1:0,mid=(z.a[thick]+z.b[thick])/2,half=(z.b[thick]-z.a[thick])/2;
  // turned so that d is the way its long end points and lat the way its wide side goes
  const sg=it.up?1:z.sg,turn=(d,lat)=>{const Z=W.copy(d).multiplyScalar(sg).normalize().clone(),A=lat.clone().addScaledVector(Z,-lat.dot(Z)).normalize(),B=new Vector3();if(wide){B.crossVectors(Z,A);MX.makeBasis(A,B,Z)}else{B.crossVectors(A,Z);MX.makeBasis(B,A,Z)}P.q.setFromRotationMatrix(MX);return wide?B:B};
  if(h.weapon==='shield'&&it.a===M.armL){P.q.setFromAxisAngle(V.set(0,0,1),it.own?Math.PI:-Math.PI/2);P.p.set(F.x-2.6,0,20);P.t.set(F.x-2,s*5,26);return P}
  if(z.len<21||it.up&&z.len<23||h.weapon==='shield'){P.hip=true;
    if(it.up&&z.len<23){const w=z.b[1]-z.a[1],flat=z.len<.6*Math.min(w,z.b[0]-z.a[0]);/* an open book: its cover against the hip */if(flat)P.q.setFromAxisAngle(V.set(1,0,0),-s*Math.PI/2);P.p.set(-1,s*(F.y+(flat?z.b[2]+.4:Math.max(1.6,w*.4))),flat?14.5:clamp(8.5-z.a[2],10,17));P.t.copy(P.p);return P}
    const c=Math.min(.96,14.5/Math.max(1,z.far)),n=turn(V.set(-Math.sqrt(1-c*c),s*.06,-c).clone(),new Vector3(1,0,0));P.p.set(-.5,s*(F.y+half+.7),17).addScaledVector(n,-mid);P.t.copy(P.p);return P}
  if(z.near<z.len*.27&&!it.up){/* a blade: its grip over the shoulder, its point at the other hip */const c=Math.min(.84,24/z.far),d=new Vector3(0,-s*Math.sqrt(1-c*c),-c),n=turn(d,new Vector3(0,s*c,-Math.sqrt(1-c*c)));P.p.set(F.x-half-.5,s*8.4,27.6).addScaledVector(n,-mid);P.p.x=F.x-half-.5-mid*n.x;P.t.copy(P.p);return P}
  // a pole or a bow: its middle on the middle of the back, its head up over the shoulder of the hand that takes it
  const c=Math.min(.84,33/z.len),k=Math.sqrt(1-c*c),d=new Vector3(0,s*k,c),n=turn(d,new Vector3(0,s*c,-k)),C=V.set(F.x-half-.5,0,19).clone();P.p.copy(C).addScaledVector(d,-(z.a[2]+z.b[2])/2*sg);P.p.x=F.x-half-.5-mid*n.x;P.t.copy(C).addScaledVector(d,Math.min(9,10/c));return P}
const BASE=new WeakMap();
/* the hand (or the forearm's frame) as the upper body has it */
function handAt(o,top){QH.identity();PH.set(0,0,0);for(;o&&o!==top;o=o.parent){PH.applyQuaternion(o.quaternion).add(o.position);QH.premultiply(o.quaternion)}}
function back(it){const b=BASE.get(it.G);if(!b)return;if(it.G.parent!==b.o)b.o.add(it.G);it.G.position.copy(b.p);if(!it.own)it.G.quaternion.copy(b.q);it.G.scale.setScalar(1)}
export const holOn=(M,h)=>!!(h.hol||h.holK<1);
/* the weapon isn't in the hand now */
export const holAway=h=>h.hol?h.holK>=.5:h.holK<.45;
export function holster(M,h){const on=holOn(M,h);if(!on&&!M.holS)return;
  const held=a=>a===M.armR?M.hdR||a:M.hdL||a,L=M.holS||(M.holS=new Map()),now=[];
  if(M.mine&&M.grips){for(const q of M.grips)if(q.G.visible)now.push({G:q.G,a:q.a,own:1,up:q.o.up||q.o.hang})}else if(M.wpnG)now.push({G:M.wpnG,a:h.weapon==='shield'?M.armL:M.armR,own:M.wpnG.userData.spare?1:0});/* own: its turn is set anew in every pose */
  if(M.offG)now.push({G:M.offG,a:M.wpn==='shield'?M.armR:M.armL});
  for(const a of [M.armR,M.armL])a.visible=true;
  // what was put away and isn't what is in use any more goes back to its hand
  for(const [G,it] of L)if(!on||h.fp||!now.some(q=>q.G===G)){back(it);if(!on||!now.some(q=>q.G===G))L.delete(G)}
  if(!on){M.holS=null;return}
  const k=clamp(h.holK,0,1),gone=holAway(h);
  if(h.fp){const d=h.hol?soft(k/.6):1-soft((k-.15)/.7);for(const a of [M.armR,M.armL]){a.position.z-=24*d;a.position.x-=5*d;a.visible=d<.97}return}
  const r=h.dead||h.dash>=0?0:soft(k/(h.hol?.45:.4))*(1-soft((k-(h.hol?.55:.5))/.45)),F=fitOf(M,now),done=new Set();
  for(const it of now){const G=it.G;let b=BASE.get(G);if(!b){b={o:held(it.a),p:G.position.clone(),q:G.quaternion.clone()};BASE.set(G,b)}L.set(G,it);it.o=b;
    const light=LIGHT.has(it.own&&h.spec&&h.spec.wv||h.weapon)||sizeOf(G).n<8,S=light?null:it.s||(it.s=sheath(M,h,it,F));
    if(r>0&&!done.has(it.a)){done.add(it.a);const s=it.a===M.armR?-1:1,hip=!S||S.hip,T=S?S.t:V.set(4,s*8,20).clone(),el=it.a===M.armR?M.elR:M.elL;
      if(M.fig&&el){const B=hip?reachTo(it.a,T,-1,s*.5,.1,r):reachTo(it.a,T,.35,s*.55,1,r);el.rotation.y=lerp(el.rotation.y,-B,r)}
      else{W.copy(T).sub(it.a.position).normalize();it.a.quaternion.slerp(QI.setFromUnitVectors(DOWN,W),r)}
      if(!hip)M.inner.rotation.z+=s*.13*r;M.head.rotation.z-=(hip?0:s*.1)*r}
    if(light){back(it);if(gone)G.visible=false;else G.scale.setScalar(Math.max(.05,1-r));continue}
    if(gone){if(G.parent!==M.inner)M.inner.add(G);G.position.copy(S.p);G.quaternion.copy(S.q);G.scale.setScalar(1);continue}
    back(it);if(r<=0)continue;
    // still in the hand: it turns towards its place as the hand gets there
    handAt(b.o,M.inner);const w=soft(r);QI.copy(QH).invert();G.quaternion.slerp(MQ.copy(QI).multiply(S.q),w);G.position.lerp(V.copy(S.p).sub(PH).applyQuaternion(QI),w)}}
const MQ=new Quaternion();
