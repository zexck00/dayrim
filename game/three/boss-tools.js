/* What the bosses' bodies are made and moved with (Z-313): the joints and the shared shapes (onBones), a few shapes every boss needs (horns, eyeballs, lids, ropes that
   bend), and how a limb reaches a point or a leg steps. Same axes as bosses.js: x forward, y to the picture's left when it faces you, z up. */
import {Bone,Matrix4,Quaternion,Vector3,Euler} from '../vendor/three.module.js';
import {sculpt,space,skinned} from './beasts.js';
import {LITE} from './joined.js';

export const TAU=Math.PI*2,clamp=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),lerp=(a,b,k)=>a+(b-a)*k,fr=v=>v-Math.floor(v),rnd=i=>fr(Math.sin(i*127.1+311.7)*43758.5453);
const sin=Math.sin,cos=Math.cos,ab=Math.abs,MT=new Matrix4(),MR=new Matrix4(),VE=new Vector3(),QA=new Quaternion(),QB=new Quaternion(),QC=new Quaternion(),VA=new Vector3(),VB=new Vector3(),VC=new Vector3(),VD=new Vector3(),XA=new Vector3(1,0,0),EZ=new Euler(0,0,0,'ZYX');
/* the world's up in a body's own frame, left by aboveGround */
export const VU=new Vector3();
/* the drawing is the body itself: one unit is one unit */
export const S=space([0,0,0],[0,0,0],1);

const READY=new Map();
/* parts: {name: build(B)}, every one a mesh of its own on the same joints (joints(B) makes them). Built once and shared; each body gets its own bones and materials */
export function onBones(M,key,joints,parts,r){const k0=key+(LITE.now?'~lite':'');let T=READY.get(k0);if(!T){T={geo:{}};for(const n in parts){const B=sculpt(LITE.now?M.lite||.5:1);joints(B);parts[n](B);T.geo[n]=B.geo();T.list=T.list||B.bones.map(b=>({name:b.name,up:b.parent&&b.parent.isBone?B.id[b.parent.name]:-1,at:b.userData.at}))}READY.set(k0,T)}
  const j={},bones=T.list.map(q=>{const b=new Bone();b.name=q.name;b.position.set(...q.at);j[q.name]=b;return b});T.list.forEach((q,i)=>(q.up<0?M.inner:bones[q.up]).add(bones[i]));
  M.mat={};M.tris=0;const skin=[];for(const n in parts){const S=skinned(M.root,T.geo[n],bones,r);S.m.frustumCulled=false;S.m.renderOrder=10;M.vmats.push(S.mat);M.mat[n]=S.mat;skin.push(S);M.tris+=T.geo[n].index.count/3}
  M.skins=skin;return j}


/* ---- shapes ---- (B: the sculptor, b: a joint or a list of joints) */
const norm=v=>{const l=Math.hypot(...v)||1;return v.map(q=>q/l)},dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2];
/* a horn, claw, tooth or thorn along points [x, y, z], w half its width at the foot, narrowing to a point. o.fat: how long it stays wide (1.5), o.flat: how much
   wider it is one way (o.side), o.w: its own half widths */
export const horn=(B,b,pts,w,col,o={})=>{const n=pts.length-1,L=Array.isArray(b)?b:[b];B.tube(o.sp||S,pts.map((p,i)=>{const r=o.w?o.w[i]:w*(i===n?.05:1-Math.pow(i/n,o.fat||1.5)*.62);return[p[0],p[1],p[2],r*(o.flat||1),r,L.length>1?i/n*(L.length-1):0]}),{chain:L,seg:o.seg||7,k:o.k||n*3+1,n:o.n||2.2,side:o.side||[0,1,0],col})};
/* an eyeball at c that looks along d. o: iris, rim, pupil, white, vein (colours), slit (a cat's), big (how wide the iris is), hot (its iris glows) */
export const eyeball=(B,b,c,r,d,o={})=>{const D=norm(d),X=norm(ab(D[2])>.9?[0,1,0]:[-D[1],D[0],0]),Y=[D[1]*X[2]-D[2]*X[1],D[2]*X[0]-D[0]*X[2],D[0]*X[1]-D[1]*X[0]],big=o.big||.8,W=o.white===undefined?0xf2dccb:o.white,V=o.vein||0xc23a48;
  B.light(o.lit||.5);B.ball(S,b,c[0],c[1],c[2],r,r,r,(p,n)=>{const q=[p[0]-c[0],p[1]-c[1],p[2]-c[2]],l=Math.hypot(...q)||1,k=dot(q,D)/l,x=dot(q,X)/l,y=dot(q,Y)/l,a=Math.atan2(y,x);
    if(o.slit?ab(x)<.13*(1-ab(y)*1.5)*big&&k>0:k>.965)return o.pupil===undefined?0x0b0512:o.pupil;if(k>big+.075)return fr(a*2.6)<.5?o.iris:o.iris2||o.iris;if(k>big)return o.rim;
    // burst veins: they fork as they run forward from the back
    if(!o.plain&&k>-.5){const u=fr(a/TAU*9+sin(k*7+1)*.09),w=.075+(big-k)*.12;if(u<w||k<.55&&ab(u-.32-k*.3)<w*.5)return V}return W},o.seg||20,2,D);B.light()};
/* half a hollow ball (a lid) round c, r wide, its middle along ax. to: how far round it reaches (1.57 is half a ball) */
export const lid=(B,b,c,r,ax,col,to=1.5,seg=16)=>{const A=norm(ax),R=[],m=Math.max(5,Math.round(seg*.45));for(let i=0;i<=m;i++){const u=to*(1-i/m)+.03;R.push([c[0]+A[0]*cos(u)*r,c[1]+A[1]*cos(u)*r,c[2]+A[2]*cos(u)*r,sin(u)*r,sin(u)*r])}B.tube(S,R,{chain:[b],seg,k:R.length,n:2,ax:A,side:ab(A[1])>.8?[1,0,0]:[0,1,0],col})};
/* a rope of n joints from the point p, drawn straight along +x, L long each; bend() gives it its shape. Its joints are called name0, name1 … */
export const rope=(B,name,parent,p,n,L)=>{const N=[];for(let i=0;i<n;i++){B.bone(name+i,i?name+(i-1):parent,[p[0]+i*L,p[1],p[2]]);N.push(name+i)}return N};
/* the rope's skin: w(u) half its width and h(u) half its height, u 0 at the root to 1 at its tip */
export const ropeSkin=(B,N,p,L,w,col,o={})=>{const n=N.length,R=[],m=o.rows||n*2;for(let i=0;i<=m;i++){const u=i/m;R.push([p[0]+u*n*L,p[1],p[2],w(u),(o.h||w)(u),Math.max(0,u*n-.5)])}B.tube(S,R,{chain:N,seg:o.seg||8,k:o.k||m+1,n:o.n||2.1,col})};
/* turns a rope's joints: f(k, r) sets the pitch r.p (down from level), the turn r.y and the roll r.r of link k, all in the frame of what it hangs on */
const RR={p:0,y:0,r:0};
export function bend(J,f){QA.identity();for(let k=0;k<J.length;k++){RR.r=0;f(k,RR);QB.setFromEuler(EZ.set(RR.r,RR.p,RR.y,'ZYX'));J[k].quaternion.copy(QA.invert()).multiply(QB);QA.copy(QB)}}
/* where a body's joint starts, for joints that are moved and put back */
export const homes=(j,names)=>names.map(n=>{const o=j[n];o.userData.home=o.position.clone();return o});
/* gone or there: a joint made so small that what hangs on it cannot be seen */
export const show=(o,on)=>{o.userData.on=!!on;o.scale.setScalar(on?1:1e-3)};

/* ---- reaching and stepping ---- */
/* two bones reaching a point d out and h down from the joint: how far the first bone rises and how far the second bends back down */
export const ik=(l1,l2,d,h)=>{const L=clamp(Math.hypot(d,h),Math.abs(l1-l2)+.5,l1+l2-.2),b=Math.atan2(h,d),a=Math.acos(clamp((l1*l1+L*L-l2*l2)/(2*l1*L),-1,1)),c=Math.acos(clamp((l1*l1+l2*l2-L*L)/(2*l1*l2),-1,1));return[a-b,Math.PI-c]};

/* the legs step in waves; f(o) may add up (lift, up to the hip's height), out (reach) and yaw for a leg */
export function stepLegs(M,S,f){const I=M.inner,py=I.rotation.y;for(const o of M.legs){const w=S.ph+o.ph,sw=Math.sin(w)*S.wk,lf=Math.max(0,Math.cos(w))*o.lift*S.wk,x=f&&f(o)||{};
  const H=o.z+I.position.z-o.x*Math.sin(py),out=(x.out||0)+(o.fwd?sw*o.swing:0),[a,k]=ik(o.l1,o.l2,o.D+out,H-lf-(x.up||0));
  o.hip.rotation.z=o.yaw+(o.fwd?0:sw*o.swing)+(x.yaw||0);o.th.rotation.y=-a;o.kn.rotation.y=k}}
/* two bones from a shoulder (sh, its elbow el) reaching a point given in the inner frame; the elbow bends toward the pole */
export function reach(M,sh,el,l1,l2,tx,ty,tz,px,py,pz){const I=M.inner;MR.identity();for(let o=sh.parent;o&&o!==I;o=o.parent){o.updateMatrix();MR.premultiply(o.matrix)}
  VA.copy(sh.position).applyMatrix4(MR);VB.set(tx-VA.x,ty-VA.y,tz-VA.z);let L=VB.length()||1e-3;VB.divideScalar(L);L=clamp(L,Math.abs(l1-l2)+.5,l1+l2-.2);
  const a=Math.acos(clamp((l1*l1+L*L-l2*l2)/(2*l1*L),-1,1));VC.set(px,py,pz);VC.addScaledVector(VB,-VC.dot(VB));if(VC.lengthSq()<1e-6)VC.set(0,0,1);VC.normalize();
  VD.copy(VB).multiplyScalar(Math.cos(a)).addScaledVector(VC,Math.sin(a));/* shoulder to elbow */
  QA.setFromUnitVectors(XA,VD);QB.setFromRotationMatrix(MR).invert();sh.quaternion.copy(QB).multiply(QA);
  VC.copy(VB).multiplyScalar(L).addScaledVector(VD,-l1).normalize();/* elbow to hand */
  QB.setFromUnitVectors(XA,VC);el.quaternion.copy(QA.invert()).multiply(QB)}
/* the turn from a part's parent to the inner frame, in MR */
export function chainTo(M,o){const I=M.inner;MR.identity();for(let q=o.parent;q&&q!==I;q=q.parent){q.updateMatrix();MR.premultiply(q.matrix)}return MR}
/* turn a part so its +x points along f and its +y leans toward u, both given in the inner frame (a sword's blade, its flat) */
export function orient(M,o,fx,fy,fz,ux,uy,uz){chainTo(M,o);VA.set(fx,fy,fz).normalize();VB.set(ux,uy,uz).addScaledVector(VA,-VB.dot(VA));if(VB.lengthSq()<1e-6)VB.set(0,1,0).addScaledVector(VA,-VA.y);VB.normalize();
  VC.crossVectors(VA,VB);MT.makeBasis(VA,VB,VC);QA.setFromRotationMatrix(MT);QB.setFromRotationMatrix(MR).invert();o.quaternion.copy(QB).multiply(QA)}
/* move a part so it sits at a point of the inner frame */
export function place(M,o,x,y,z){chainTo(M,o);MT.copy(MR).invert();o.position.set(x,y,z).applyMatrix4(MT)}
/* where a point of a part is in the inner frame (VE, reused) */
export function where(M,o,x,y,z){chainTo(M,o);o.updateMatrix();MT.multiplyMatrices(MR,o.matrix);return VE.set(x,y,z).applyMatrix4(MT)}
/* a point under the inner frame (where the ground is z 0) as a point of the inner frame (VE, reused) */
export function inner(M,x,y,z){const I=M.inner;I.updateMatrix();MT.copy(I.matrix).invert();return VE.set(x,y,z).applyMatrix4(MT)}
/* keeps a long thing held in a hand (the Ghoul's sword) out of the ground. v is the way it points in the inner frame; it is tipped
   up just enough that its end, len along it, stays at or above zmin (the ground is z 0 under the inner frame). end, if given,
   gets where that end is, under the inner frame. VU is left holding the world's up in the inner frame, to keep its flat level */
export function aboveGround(M,o,len,zmin,v,end){const I=M.inner;I.updateMatrix();const h=where(M,o,0,0,0).applyMatrix4(I.matrix);
  QA.setFromRotationMatrix(MT.extractRotation(I.matrix));v.normalize().applyQuaternion(QA);
  if(h.z+v.z*len<zmin){const nz=clamp((zmin-h.z)/len,-1,1),k=Math.hypot(v.x,v.y),f=Math.sqrt(1-nz*nz);if(k>1e-6)v.set(v.x/k*f,v.y/k*f,nz);else v.set(f,0,nz)}
  if(end)end.copy(h).addScaledVector(v,len);v.applyQuaternion(QA.invert());VU.set(0,0,1).applyQuaternion(QA);return v}
