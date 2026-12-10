/* Bosses in blocks (VOXEL_VILLAINS_PLAN Phases 7 and 8). A small skeleton builder (round bodies of stacked slabs, legs that
   step in waves, chains of blocks for tentacles, hair, rags, cables and sleeves, crystals, plates and mushrooms that come off)
   and all ten stage bosses: Crystal Scurrier, Gloom Eye, Banshee Phantasm, Chitin Horror and Spore Brute (Phase 7), Flesh
   Amalgam, Rusted Ghoul, Cyber Dread, Void Weaver and Nameless King (Phase 8). The faces come from the repaired pictures
   (boss-faces.js, written by tools/boss_faces.py) and are shaped onto the front of the head; the Scurrier's is built here,
   because its picture is all tiny spikes that turn to noise at this block size, and the Nameless King has none. Drawing only:
   every pose is read from the boss as the rules leave it (act, actT, tel, phase, staggerT, buried, eyeT, finPh, and the
   Phase 8 states side, down, reach, over, open and tailCut from vxBossOf). Same axes as voxel.js:
   x forward, y to the picture's left when it faces you, z up. One unit is one world pixel: a boss stands about as tall as its
   picture (ah), and its blocks are about the size of a hero's. */
import {Group,Mesh,InstancedMesh,MeshLambertMaterial,MeshBasicMaterial,Object3D,Color,Matrix4,Quaternion,Vector3,Euler} from '../vendor/three.module.js';
import {flipBox,joinGeo,joinMat,loose,markChar,setFoe,LITE} from './joined.js';
import {BOSS_FACES} from './boss-faces.js';

const UNIT=flipBox(1,1,1),GEO=new Map(),FACE_LIT=.55,TAU=Math.PI*2;
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),lerp=(a,b,k)=>a+(b-a)*k,fr=v=>v-Math.floor(v),rnd=i=>fr(Math.sin(i*127.1+311.7)*43758.5453);
const O=new Object3D(),MT=new Matrix4(),MR=new Matrix4(),C=new Color(),CC=new Color(),VE=new Vector3(),QA=new Quaternion(),QB=new Quaternion(),VA=new Vector3(),VB=new Vector3(),VC=new Vector3(),VD=new Vector3(),VG=new Vector3(),VU=new Vector3(),XA=new Vector3(1,0,0),EU=new Euler();
O.rotation.order='ZYX';
/* the pieces posed every frame (tentacles, hair, rags, eyelids) are lit like the joined body: a little of their own light, the
   hit flash and the outline mark */
function pieceMat(){const m=new MeshLambertMaterial({color:0xffffff}),u={value:0};m.userData.flash=u;
  m.onBeforeCompile=sh=>{markChar(m,sh);sh.uniforms.uFlash=u;sh.fragmentShader='uniform float uFlash;\n'+sh.fragmentShader.replace('#include <emissivemap_fragment>','#include <emissivemap_fragment>\n\ttotalEmissiveRadiance+=diffuseColor.rgb*.28+vec3(uFlash*.5);')};return m}
/* two bones reaching a point d out and h down from the joint: how far the first bone rises and how far the second bends back down */
const ik=(l1,l2,d,h)=>{const L=clamp(Math.hypot(d,h),Math.abs(l1-l2)+.5,l1+l2-.2),b=Math.atan2(h,d),a=Math.acos(clamp((l1*l1+L*L-l2*l2)/(2*l1*L),-1,1)),c=Math.acos(clamp((l1*l1+l2*l2-L*L)/(2*l1*l2),-1,1));return[a-b,Math.PI-c]};

/* ---------- The builder ---------- */
function kit(key){
  const lists=new Map(),own=new Map(),mats=[],R=new Group(),I=new Group();R.add(I);
  const M={root:R,inner:I,key,boss:1,vmats:[],vmeshes:[],live:[],pieces:[],legs:[],alpha:1,ev:{}};
  const mat=()=>{const m=joinMat();mats.push(m);M.vmats.push(m);return m},base=mat();
  const p=(pa,w,d,h,c,x,y,z,g,rx,ry,rz,lit,f)=>{let l=lists.get(pa);if(!l)lists.set(pa,l=[]);l.push({w,d,h,c,x,y,z,g:g?1:0,rx:rx||0,ry:ry||0,rz:rz||0,lit,f})};
  const g=(pa,x,y,z,rx,ry,rz)=>{const o=new Group();o.position.set(x||0,y||0,z||0);o.rotation.set(rx||0,ry||0,rz||0);pa.add(o);return o};
  /* a round body from slabs: half sizes a (x), b (y), c (z); col(u) picks each slab's colour from its height u, -1 to 1 */
  const blob=(pa,x,y,z,a,b,c,col,n)=>{n=n||Math.max(4,Math.round(c/2.6));if(LITE.now)n=Math.max(3,Math.round(n*.6));const hh=2*c/n;
    for(let j=0;j<n;j++){const u=-1+(j+.5)*2/n,r=Math.sqrt(Math.max(.05,1-u*u)),A=a*r,B=b*r,cl=typeof col==='function'?col(u,j):col,zz=z+u*c;
      p(pa,2*A,2*B*.62,hh+.12,cl,x,y,zz);if(!LITE.now)p(pa,2*A*.86,2*B*.86,hh+.12,cl,x,y,zz);p(pa,2*A*.62,2*B,hh+.12,cl,x,y,zz)}};
  /* a crystal or horn: blocks tapering along a tilted axis (rx, ry) from a base point; cols from the base to the tip, the tip may glow */
  const prism=(pa,x,y,z,L,W,cols,rx,ry,glow,n=4)=>{VA.set(0,0,1).applyEuler(EU.set(rx||0,ry||0,0));
    for(let i=0;i<n;i++){const w=W*(1-i/n*.72),k=(i+.5)*L/n;p(pa,w,w,L/n+.5,cols[Math.min(cols.length-1,i)],x+VA.x*k,y+VA.y*k,z+VA.z*k,glow&&i===n-1,rx,ry,0)}};
  /* A face from its repaired picture (boss-faces.js) shaped onto the front of an egg-shaped head. Each block reaches from the head's
     middle (x) out to the egg's surface, so the face has depth and no holes from any side; only the sides that can be seen are
     kept, never the back. Rows from F.jaw down hang from a hinge (the jaw returned) so the mouth can open on a dark inside.
     egg [a,b,c,z]: a round body the face sits on, which it is kept just in front of; sq: a square front (a helm) */
  const relief=(pa,F,o)=>{const k=F.k*(o.s||1),Rw=F.rows,h=Rw.length,w=Math.max(...Rw.map(r=>r.length)),B=w*k/2*1.06,Cz=h*k/2*1.06,A=o.A,x0=o.x||0,z0=o.z||0;
    const at=(i,j)=>{const r=Rw[j];return r&&i>=0&&i<r.length&&r[i]!==' '?r[i]:null},E2=o.egg,pw=o.sq?4:2,dep=(i,j)=>{const y=(w/2-i-.5)*k,v=(h/2-j-.5)*k;return Math.max(.8,A*Math.sqrt(Math.max(0,1-Math.abs(y/B)**pw-Math.abs(v/Cz)**pw)),E2?E2[0]*Math.sqrt(Math.max(0,1-(y/E2[1])**2-((z0+v-E2[3])/E2[2])**2))+.8-x0:0)};
    const jaw=F.jaw>=0&&o.jaw!==false?g(pa,x0,0,z0+(h/2-F.jaw)*k):null,jz=jaw?jaw.position.z:0;
    /* light bodies (Phase 10): one block for each two by two pixels, a glowing pixel (an eye) winning its square; squares start on
       the jaw's line so none is split by it */
    if(LITE.now){const j0=jaw&&F.jaw%2?-1:0,K=2*k,c4=(i,j)=>{const a=[at(i,j),at(i+1,j),at(i,j+1),at(i+1,j+1)].filter(Boolean);return a.find(c=>F.glow.includes(c))||a[0]||null},d4=(i,j)=>Math.max(dep(i,j),dep(i+1,j),dep(i,j+1),dep(i+1,j+1));
      for(let j=j0;j<h;j+=2)for(let i=0;i<w;i+=2){const ch=c4(i,j);if(!ch)continue;const d=d4(i,j),lo=(a,b)=>!c4(a,b)||d4(a,b)<d-.05;
        let f=1;if(lo(i-2,j))f|=4;if(lo(i+2,j))f|=8;if(lo(i,j-2)||jaw&&j===F.jaw)f|=16;if(lo(i,j+2)||jaw&&j+2===F.jaw)f|=32;
        const J=jaw&&j>=F.jaw,y=(w/2-i-1)*k,z=z0+(h/2-j-1)*k,c=o.col?o.col(ch,i,j):F.pal[ch.charCodeAt(0)-97];
        p(J?jaw:pa,d,K,K,c,J?d/2:x0+d/2,y,J?z-jz:z,F.glow.includes(ch),0,0,0,FACE_LIT,f)}}
    else for(let j=0;j<h;j++)for(let i=0;i<w;i++){const ch=at(i,j);if(!ch)continue;const d=dep(i,j),lo=(a,b)=>!at(a,b)||dep(a,b)<d-.05;
      let f=1;if(lo(i-1,j))f|=4;if(lo(i+1,j))f|=8;if(lo(i,j-1)||jaw&&j===F.jaw)f|=16;if(lo(i,j+1)||jaw&&j===F.jaw-1)f|=32;
      const J=jaw&&j>=F.jaw,y=(w/2-i-.5)*k,z=z0+(h/2-j-.5)*k,c=o.col?o.col(ch,i,j):F.pal[ch.charCodeAt(0)-97];
      p(J?jaw:pa,d,k,k,c,J?d/2:x0+d/2,y,J?z-jz:z,F.glow.includes(ch),0,0,0,FACE_LIT,f)}
    if(jaw){const d=dep(w/2,F.jaw)*.72;p(pa,d,w*k*.42,k*3.4,o.mouth||0x16070c,x0+d/2,0,jz-k*1.7)}
    return{jaw,k,at:(i,j)=>({x:x0+dep(i,j),y:(w/2-i-.5)*k,z:z0+(h/2-j-.5)*k})}};
  /* a leg: hip turned yaw from the front, thigh l1 and shin l2 along their own +x; stepLegs poses it each frame so the foot
     lands D out from the hip, lifted while it swings forward. ph: its place in the wave of steps; fwd: it swings by reaching */
  const leg=(pa,o)=>{o.hip=g(pa,o.x,o.y,o.z,0,0,o.yaw);o.th=g(o.hip);o.kn=g(o.th,o.l1,0,0);if(o.build)o.build(o.th,o.kn,o);M.legs.push(o);return o};
  /* pieces placed fresh every frame: f(i,t,O,h) sets the i-th one's place, turn and size in its part's frame */
  const piece=(pa,n,col,f)=>{const q={pa,n,col,f};M.pieces.push(q);return q};
  /* a chain of blocks (tentacle, lock of hair, rag): each link's pitch (down from level), yaw, length, width and thickness come
     from link(k,t,r,h) */
  const chain=(pa,o)=>{let x=0,y=0,z=0;const r={p:0,yw:0,l:4,w:2,th:2};return piece(pa,o.n,o.col,(k,t,Q,h)=>{if(!k){x=o.x;y=o.y;z=o.z}o.link(k,t,r,h);
    const cp=Math.cos(r.p),dx=cp*Math.cos(r.yw),dy=cp*Math.sin(r.yw),dz=-Math.sin(r.p);Q.position.set(x+dx*r.l/2,y+dy*r.l/2,z+dz*r.l/2);Q.rotation.set(0,r.p,r.yw);Q.scale.set(r.l*1.12,r.w,r.th);x+=dx*r.l;y+=dy*r.l;z+=dz*r.l})};
  /* loose glowing blocks drawn fresh every frame (the aura): fn(i,t,r,h) fills r {x,y,z,s,c}; s 0 hides one */
  const motes=(pa,n,fn)=>{const mt=loose(new MeshBasicMaterial({color:0xffffff})),m=new InstancedMesh(UNIT,mt,n),r={x:0,y:0,z:0,s:0,c:0};mats.push(mt);m.frustumCulled=false;m.userData.motes=1;pa.add(m);M.vmeshes.push(m);
    for(let i=0;i<n;i++)m.setColorAt(i,C.setHex(0xffffff));
    M.live.push((h,t)=>{for(let i=0;i<n;i++){r.s=0;r.c=0xffffff;fn(i,t,r,h);O.position.set(r.x,r.y,r.z);O.rotation.set(0,0,0);O.scale.setScalar(r.s>0?r.s:1e-4);O.updateMatrix();m.setMatrixAt(i,O.matrix);m.setColorAt(i,C.setHex(r.c))}m.instanceMatrix.needsUpdate=true;m.instanceColor.needsUpdate=true});return m};
  /* parts drawn with a material of their own, so they can glow on their own (crystals, mushrooms, an eye) */
  const glow=(...pas)=>{const m=mat();for(const pa of pas)own.set(pa,m);return m};
  M.join=()=>{let i=0;lists.forEach((l,pa)=>{const k=key+(LITE.now?'~lite':'')+'|'+(i++);let geo=GEO.get(k);if(!geo){geo=joinGeo(l);GEO.set(k,geo)}const ms=new Mesh(geo,own.get(pa)||base);ms.castShadow=true;pa.add(ms)});
    M.boxes=0;lists.forEach(l=>{M.boxes+=l.length});lists.clear();
    const n=M.pieces.reduce((s,q)=>s+q.n,0);if(n){const pm=pieceMat();mats.push(pm);M.vmats.push(pm);const m=new InstancedMesh(UNIT,pm,n);m.frustumCulled=false;m.castShadow=true;I.add(m);M.pm=m;M.vmeshes.push(m);M.boxes+=n;
      let j=0;for(const q of M.pieces)for(let k=0;k<q.n;k++)m.setColorAt(j++,C.setHex(typeof q.col==='function'?q.col(k):q.col))}
    setFoe(M,true);M.dispose=()=>{mats.forEach(m=>m.dispose());M.vmeshes.forEach(m=>m.dispose())}};
  M.J={p,g,blob,prism,relief,leg,piece,chain,motes,glow};return M}

/* the legs step in waves; f(o) may add up (lift, up to the hip's height), out (reach) and yaw for a leg */
function stepLegs(M,S,f){const I=M.inner,py=I.rotation.y;for(const o of M.legs){const w=S.ph+o.ph,sw=Math.sin(w)*S.wk,lf=Math.max(0,Math.cos(w))*o.lift*S.wk,x=f&&f(o)||{};
  const H=o.z+I.position.z-o.x*Math.sin(py),out=(x.out||0)+(o.fwd?sw*o.swing:0),[a,k]=ik(o.l1,o.l2,o.D+out,H-lf-(x.up||0));
  o.hip.rotation.z=o.yaw+(o.fwd?0:sw*o.swing)+(x.yaw||0);o.th.rotation.y=-a;o.kn.rotation.y=k}}
/* two bones from a shoulder (sh, its elbow el) reaching a point given in the inner frame; the elbow bends toward the pole */
function reach(M,sh,el,l1,l2,tx,ty,tz,px,py,pz){const I=M.inner;MR.identity();for(let o=sh.parent;o&&o!==I;o=o.parent){o.updateMatrix();MR.premultiply(o.matrix)}
  VA.copy(sh.position).applyMatrix4(MR);VB.set(tx-VA.x,ty-VA.y,tz-VA.z);let L=VB.length()||1e-3;VB.divideScalar(L);L=clamp(L,Math.abs(l1-l2)+.5,l1+l2-.2);
  const a=Math.acos(clamp((l1*l1+L*L-l2*l2)/(2*l1*L),-1,1));VC.set(px,py,pz);VC.addScaledVector(VB,-VC.dot(VB));if(VC.lengthSq()<1e-6)VC.set(0,0,1);VC.normalize();
  VD.copy(VB).multiplyScalar(Math.cos(a)).addScaledVector(VC,Math.sin(a));/* shoulder to elbow */
  QA.setFromUnitVectors(XA,VD);QB.setFromRotationMatrix(MR).invert();sh.quaternion.copy(QB).multiply(QA);
  VC.copy(VB).multiplyScalar(L).addScaledVector(VD,-l1).normalize();/* elbow to hand */
  QB.setFromUnitVectors(XA,VC);el.quaternion.copy(QA.invert()).multiply(QB)}
/* the turn from a part's parent to the inner frame, in MR */
function chainTo(M,o){const I=M.inner;MR.identity();for(let q=o.parent;q&&q!==I;q=q.parent){q.updateMatrix();MR.premultiply(q.matrix)}return MR}
/* turn a part so its +x points along f and its +y leans toward u, both given in the inner frame (a sword's blade, its flat) */
function orient(M,o,fx,fy,fz,ux,uy,uz){chainTo(M,o);VA.set(fx,fy,fz).normalize();VB.set(ux,uy,uz).addScaledVector(VA,-VB.dot(VA));if(VB.lengthSq()<1e-6)VB.set(0,1,0).addScaledVector(VA,-VA.y);VB.normalize();
  VC.crossVectors(VA,VB);MT.makeBasis(VA,VB,VC);QA.setFromRotationMatrix(MT);QB.setFromRotationMatrix(MR).invert();o.quaternion.copy(QB).multiply(QA)}
/* move a part so it sits at a point of the inner frame */
function place(M,o,x,y,z){chainTo(M,o);MT.copy(MR).invert();o.position.set(x,y,z).applyMatrix4(MT)}
/* where a point of a part is in the inner frame (VE, reused) */
function where(M,o,x,y,z){chainTo(M,o);o.updateMatrix();MT.multiplyMatrices(MR,o.matrix);return VE.set(x,y,z).applyMatrix4(MT)}
/* a point under the inner frame (where the ground is z 0) as a point of the inner frame (VE, reused) */
function inner(M,x,y,z){const I=M.inner;I.updateMatrix();MT.copy(I.matrix).invert();return VE.set(x,y,z).applyMatrix4(MT)}
/* keeps a long thing held in a hand (the Ghoul's sword) out of the ground. v is the way it points in the inner frame; it is tipped
   up just enough that its end, len along it, stays at or above zmin (the ground is z 0 under the inner frame). end, if given,
   gets where that end is, under the inner frame. VU is left holding the world's up in the inner frame, to keep its flat level */
function aboveGround(M,o,len,zmin,v,end){const I=M.inner;I.updateMatrix();const h=where(M,o,0,0,0).applyMatrix4(I.matrix);
  QA.setFromRotationMatrix(MT.extractRotation(I.matrix));v.normalize().applyQuaternion(QA);
  if(h.z+v.z*len<zmin){const nz=clamp((zmin-h.z)/len,-1,1),k=Math.hypot(v.x,v.y),f=Math.sqrt(1-nz*nz);if(k>1e-6)v.set(v.x/k*f,v.y/k*f,nz);else v.set(f,0,nz)}
  if(end)end.copy(h).addScaledVector(v,len);v.applyQuaternion(QA.invert());VU.set(0,0,1).applyQuaternion(QA);return v}
/* a place on an egg (half sizes a, b, c) at a turn round it and a height on it */
/* joined boxes turn round x, then y, then z; this gives those turns for a turn round z after a tilt round y (a place on a ball) */
const EZ=new Euler(0,0,0,'ZYX'),xyz=(x,y,z)=>{EU.setFromQuaternion(QA.setFromEuler(EZ.set(x,y,z,'ZYX')),'XYZ');return[EU.x,EU.y,EU.z]};
const onEgg=(a,b,c,az,el,out=0)=>({x:(a+out)*Math.cos(el)*Math.cos(az),y:(b+out)*Math.cos(el)*Math.sin(az),z:(c+out)*Math.sin(el)});

/* A robe or cloak with no steps: a stack of rings (groups, each nested hg below the last, so it can sway and spread) covered in
   panels that each run from one ring's edge down to the next one's, tilted to match. RD(i) gives ring i's depth d, width w and how
   far back it trails x (the last ring's hem flares a little); N panels round each ring; col(i,j) picks a panel's colour. Returns
   on(i,a,f,out): a point on ring i's surface at angle a round it, f of the way down, out in front of the panels, with their turn r */
function cone(p,rings,RD,hg,N,col){const n=rings.length,S=i=>i<n?RD(i):(q=>({d:q.d*1.1,w:q.w*1.1,x:q.x-1}))(RD(n-1));
  const on=(i,a,f,out=0)=>{const A=S(i),B=S(i+1),d2=lerp(A.d,B.d,f)/2,w2=lerp(A.w,B.w,f)/2,xc=lerp(A.x,B.x,f),ca=Math.cos(a),sa=Math.sin(a),na=Math.atan2(sa/w2,ca/d2),
    dr=((B.x-A.x)+(B.d-A.d)/2*ca)*Math.cos(na)+(B.w-A.w)/2*sa*Math.sin(na),ph=Math.atan2(dr,hg),k=Math.cos(ph);
    return{x:xc+d2*ca+k*Math.cos(na)*out,y:w2*sa+k*Math.sin(na)*out,z:-f*hg+Math.sin(ph)*out,r:xyz(0,-ph,na),ph,na,d2,w2,sx:Math.abs(B.x-A.x)}};
  for(let i=0;i<n;i++)for(let j=0;j<N;j++){const a=-Math.PI+(j+.5)*TAU/N,q=on(i,a,.5,1.2),ar=Math.hypot(q.d2*Math.sin(a),q.w2*Math.cos(a))*TAU/N;
    p(rings[i],2.4,ar*1.2+q.sx*Math.abs(Math.sin(a)),hg/Math.cos(q.ph)*1.06,col(i,j),q.x,q.y,q.z,0,...q.r)}
  return on}
/* a colour moved toward grey by k */
const mute=(c,k)=>{const r=c>>16&255,g=c>>8&255,b=c&255,l=r*.3+g*.59+b*.11;return Math.round(lerp(r,l,k))<<16|Math.round(lerp(g,l,k))<<8|Math.round(lerp(b,l,k))};

/* ---------- 1. Crystal Scurrier: a crystal spider. The crystals on its back fly up in Shard Storm and grow back ---------- */
const SC={dk:0x24123c,body:0x48247a,mid:0x6834ac,light:0x9050dc,pale:0xb882f4,tip:0xdcbcff,pink:0xff5ec0,pink2:0xff9ad8};
const SC_CRY=[SC.mid,SC.light,SC.pale,SC.tip];
const SC_BACK=[[-10,0,40,46,10,0,-.1],[-1,6,40,34,7.5,-.38,.16],[-1,-6,40,34,7.5,.38,.16],[-17,8,40,38,8,-.48,-.26],[-17,-8,40,38,8,.48,-.26],[-5,14,36,26,6.5,-.86,.06],[-5,-14,36,26,6.5,.86,.06],[-27,0,38,30,7.5,0,-.66],[-22,15,34,22,6,-.95,-.4],[-22,-15,34,22,6,.95,-.4],[6,0,38,22,6,0,.4]];
function scurrier(M){const {p,g,blob,prism,leg,motes,glow}=M.J,I=M.inner;M.H=88;M.stride=34;
  const b=g(I);M.body=b;
  blob(b,-10,0,34,22,21,14,u=>u>.45?SC.light:u>-.15?SC.mid:SC.body);blob(b,9,0,30,13,15,11,u=>u>.35?SC.mid:SC.body);
  for(let i=0;i<10;i++){const s=i%2?1:-1,x=-24+(i>>1)*7;prism(b,x,s*19,32,8+rnd(i)*5,3.4,SC_CRY,-s*1.2,-.2)}/* spines along the sides */
  const head=g(b,21,0,28);M.head=head;blob(head,0,0,0,8,12,9,u=>u>.25?SC.mid:SC.dk);
  p(head,2.4,17,11,SC.dk,7,0,-.5);
  for(const s of[1,-1]){p(head,1.6,2.8,2.8,SC.pink,8.6,s*3.3,1.6,1,0,0,0,FACE_LIT);p(head,1.4,1.9,1.9,SC.pink2,8.2,s*7,3.2,1,0,0,0,FACE_LIT);
    prism(head,7,s*4.5,5,7,2.6,SC_CRY,-s*.5,.5);prism(head,4,s*7.5,7,9,2.8,SC_CRY,-s*.7,-.3);prism(head,-1,s*3,8,11,3.2,SC_CRY,-s*.25,-.55);
    p(head,1.2,5,1.4,SC.light,8.4,s*5,-2.6)}
  M.fang=[1,-1].map(s=>{const f=g(head,7,s*3.6,-5.5);p(f,3,2.6,6,SC.mid,1,0,-2);p(f,2.6,2.2,4.5,SC.pale,2,-s*.9,-5.6,0,0,0,s*.35);p(f,2,1.6,2.4,SC.tip,2.6,-s*1.9,-8,1);return f});
  /* the crystals on its back, each its own part so it can fly */
  M.cry=SC_BACK.map(([x,y,z,L,W,rx,ry])=>{const c=g(b,x,y,z,rx,ry,0);prism(c,0,0,-4,L+4,W,SC_CRY,0,0,true,5);return c});M.cmat=glow(...M.cry);
  const legB=(th,kn,o)=>{p(th,o.l1,4.6,4.6,SC.body,o.l1/2,0,0);p(th,o.l1*.55,3.2,1.6,SC.light,o.l1*.5,0,2.6);prism(th,o.l1-2,0,2,10,3.2,SC_CRY,0,-.45,true);
    p(kn,o.l2,3.6,3.6,SC.body,o.l2/2,0,0);p(kn,o.l2*.6,2.4,1.4,SC.light,o.l2*.42,0,2.2);p(kn,5,2.4,2.4,SC.pale,o.l2-2,0,0,1)};
  for(const s of[1,-1])for(let j=0;j<4;j++)leg(b,{x:15-j*9.5,y:s*14,z:28,yaw:s*(.62+j*.58),l1:26,l2:34,D:34,ph:((j+(s>0?0:1))%2)*Math.PI+j*.4,lift:7,swing:.22,j,s,build:legB});
  motes(M.root,14,(i,t,r,h)=>{if(h.still||h.act==='die'||h.buried)return;const k=i>>1,a=t*1.6+k/7*TAU;r.x=Math.cos(a)*46;r.y=Math.sin(a)*46;r.z=36+Math.sin(a*2+k)*4+(i&1?2.6:0);r.s=i&1?1.8:2.8;r.c=k%2?0xc080ff:0xff70a0});
  M.pose=(h,S)=>{const {t,tel,act,die}=S,ev=M.ev,fw=S.fin===0?S.fq:0,ft=S.fin===1?S.fq:0;
    const spr=act==='spray'?tel:0,kick=clamp(1-(t-ev.spray)/.3,0,1),sl=act==='slam'?tel:0,crash=clamp(1-(t-ev.slam)/.4,0,1),aim=act==='aim'?tel:0,ch=act==='charge'?1:0;
    I.position.z+=Math.abs(Math.sin(S.ph*2))*1.1*S.wk-5*aim-4*ch+5*sl-3*crash;
    I.rotation.y+=-.16*spr+.08*kick-.44*sl+.16*crash+.1*aim+.14*ch-.12*fw;
    // the fangs open to spray and roar
    const open=Math.max(spr,kick,sl,fw,ft,S.sg*.5,die>0?.7:0);M.fang.forEach((f,i)=>{f.rotation.z=(i?-1:1)*open*.55;f.rotation.y=-open*.3});
    // crystals: gather light to spray and before Shard Storm, then fly up in it and grow back after
    M.cmat.userData.flash.value=Math.max(S.hf,spr*.55,fw>0?fw*.7+Math.sin(t*30)*.15:0,ft*.4);
    const gone=S.fin===1?t-ev.finTel:-1,back=clamp((t-ev.finEnd)/1.6,0,1);
    M.cry.forEach((c,i)=>{const [x,y,z,,,rx,ry]=SC_BACK[i];c.position.set(x,y,z);c.rotation.set(rx+(fw>0?Math.sin(t*40+i)*.05*fw:0),ry+kick*.1*Math.sin(i),0);
      let sc=back<1?1-Math.pow(1-back,3):1;
      if(gone>=0){const k=Math.max(0,gone-i*.03);c.position.z+=k*k*520;c.position.x+=k*40*Math.cos(i*2.4);c.position.y+=k*40*Math.sin(i*2.4);c.rotation.z=k*9;sc=k>.55?0:1}
      if(die>0){const k=clamp((die-.25)/.75,0,1);c.position.x+=Math.cos(i*2.4)*k*60;c.position.y+=Math.sin(i*2.4)*k*60;c.position.z+=k*40-k*k*90;c.rotation.x+=k*6*(i%2?1:-1)}
      c.scale.setScalar(Math.max(1e-3,sc));c.visible=sc>.002});
    stepLegs(M,S,o=>{const front=o.j<2;if(die>0){const k=clamp(die/.4,0,1);return{out:-o.D*.62*k,up:(o.z+12)*k}}
      return{up:front?sl*(18+6*o.j)-crash*2:0,out:aim*5+S.sg*7+(front?sl*-6:0),yaw:ch*(o.j<2?-.08:.08)*o.s}})}}

/* ---------- 2. Gloom Eye: a floating eye with a mouth, little eyes that blink, a back eye that opens and tentacles ---------- */
const GE={body:0x2a2040,mid:0x3a2c54,top:0x4b3a6a,fleck:0x6a5590,cream:0xf2d0bf,iris:0x7c66cc,iris2:0x56489c,pupil:0x0b0512,red:0xd24e5e,lid:0x3c2e56,tent:0x3a2c52,tent2:0x2e2344,tip:0x5c4a7c};
const GE_EYES=[[1.25,.62],[1.8,.22],[2.35,.72],[2.75,.12],[-1.3,.5],[-1.95,.18],[-2.45,.66],[3.14,-.3]];
function gloom(M){const {p,g,blob,relief,piece,chain,motes,glow}=M.J,I=M.inner;M.H=96;M.stride=60;
  const b=g(I,0,0,54);M.body=b;const A=27,B=30,Cc=30;
  blob(b,0,0,0,A,B,Cc,u=>u>.55?GE.top:u>-.3?GE.mid:GE.body,14);
  for(let i=0;i<30;i++){const az=1+rnd(i)*4.28,el=(rnd(i+40)-.5)*2.2,q=onEgg(A,B,Cc,az,el,.4);p(b,1.6,1.6+rnd(i+9)*1.6,1.6,i%3?GE.fleck:GE.top,q.x,q.y,q.z)}
  const F=BOSS_FACES['Gloom Eye'],ex=18,ey=15.5,er=4.7;/* the big eye's middle in the picture's cells, and how far the iris reaches */
  const fc=relief(b,F,{x:3,z:3,A:25,egg:[A,B,Cc,0],col:(ch,i,j)=>(i-ex)**2+(j-ey)**2<er*er&&!'bophnjl'.includes(ch)?GE.cream:F.pal[ch.charCodeAt(0)-97]});M.jaw=fc.jaw;
  /* the pupil moves on its own: an iris ring with a dark middle and a glint */
  const at=fc.at(ex,ey),eye=g(b,at.x+.4,at.y,at.z),k=F.k;M.eye=eye;M.eye0=at;
  for(let j=-3;j<=3;j++)for(let i=-3;i<=3;i++){const r=i*i+j*j;if(r>11)continue;p(eye,1,k,k,r<=2?GE.pupil:r<=5?GE.iris2:GE.iris,r<=2?.5:0,i*k,j*k,0,0,0,0,FACE_LIT)}
  p(eye,1,k,k,0xffffff,.9,-k,k,1);M.emat=glow(eye);
  /* little eyes round the ball; their lids are pieces that blink */
  for(const [az,el] of GE_EYES){const q=onEgg(A,B,Cc,az,el,.6),n=onEgg(1,1,1,az,el),[rx,ry,rz]=xyz(0,-el,az);p(b,2.6,4.6,4.6,GE.cream,q.x,q.y,q.z,0,rx,ry,rz,FACE_LIT);p(b,1.2,2,2,GE.red,q.x+n.x*1.3,q.y+n.y*1.3,q.z+n.z*1.3,1,rx,ry,rz)}
  piece(b,GE_EYES.length,GE.lid,(i,t,Q)=>{const [az,el]=GE_EYES[i],q=onEgg(A,B,Cc,az,el,1.3),shut=M.dead?1:M.wide>.5?0:(fr(t*.21+i*.37)<.035||fr(t*.13+i*.61)<.02)?1:.12,L=.3+4.6*shut;
    Q.rotation.set(0,-el,az);VA.set(0,0,2.4-L/2).applyEuler(Q.rotation);Q.position.set(q.x+VA.x,q.y+VA.y,q.z+VA.z);Q.scale.set(2.2,5,L)});
  /* the back eye: opens where the rules put it (eyeA) while eyeT lasts */
  const be=g(b,0,0,4);M.back=be;{const x=-A+1;p(be,4,9,9,GE.cream,x,0,0,0,0,0,0,FACE_LIT);p(be,1.4,5,5,0xf0a020,x-2.2,0,0,1);p(be,1,2,3.4,GE.pupil,x-2.9,0,0,0,0,0,0,FACE_LIT)}M.bmat=glow(be);
  piece(be,2,GE.lid,(i,t,Q)=>{const s=i?1:-1,L=4.8*(1-(M.open||0))+.4;Q.position.set(-A-1.4,0,s*(4.8-L/2));Q.scale.set(2.6,10,L)});
  /* tentacles: all round the ball but its face, spreading out and curling up at the tips like the picture; two hang under the mouth */
  const TN=[];for(let i=0;i<12;i++){const az=.7+(i/11)*(TAU-1.4),el=[.42,-.18,-.62][i%3]+(rnd(i+3)-.5)*.2,q=onEgg(A,B,Cc,az,el,-2);TN.push({az,el,q,cs:rnd(i+7)<.5?-1:1,ph:rnd(i+11)*TAU})}
  for(const s of[1,-1]){const az=s*.42,el=-.82,q=onEgg(A,B,Cc,az,el,-2);TN.push({az,el,q,cs:s,ph:rnd(s+30)*TAU})}
  M.tw={up:0,whip:0,spread:0,limp:0};
  for(const T of TN)chain(b,{n:7,x:T.q.x,y:T.q.y,z:T.q.z,col:k=>k===6?GE.tip:k%2?GE.tent2:GE.tent,link:(k,t,r)=>{const w=M.tw,wave=Math.sin(t*2.1-k*.7+T.ph)*(.22+.1*w.spread)*(1-w.limp);
    r.p=lerp(.18-T.el*.55-k*.13,Math.PI/2*.92,w.limp)-w.up*(.9+k*.1)+w.whip*(.5+k*.05)-w.spread*.3+wave;r.yw=T.az+(k*.09*T.cs+Math.sin(t*1.3-k*.5+T.ph)*.18)*(1-w.limp);r.l=5.6;r.w=r.th=6.2-k*.62}});
  /* aura: floating eyes in front, dark rings going out behind */
  motes(M.root,8+36,(i,t,r,h)=>{if(h.still||h.act==='die')return;if(i<8){const k=i>>1,a=t*.7+k*1.6,bl=Math.sin(t*3+k)>.85;r.x=Math.cos(a)*58;r.y=Math.sin(a)*58;r.z=54+Math.sin(a*1.3)*16;if(i&1){if(bl)return;r.x+=Math.cos(a)*1.6;r.y+=Math.sin(a)*1.6;r.s=1.4;r.c=0xc25a66}else{r.s=bl?.6:3;r.c=0xf8f4e4}return}
    const j=i-8,ring=(j/12)|0,q=fr(t*.4+ring/3),a=(j%12)/12*TAU,R=36+q*44;r.x=Math.cos(a)*R;r.y=Math.sin(a)*R;r.z=50;r.s=3.2*(1-q)+.4;r.c=0x3a2f5a});
  M.pose=(h,S)=>{const {t,tel,act,die}=S,ev=M.ev,fw=S.fin===0?S.fq:0,ft=S.fin===1?S.fq:0;
    const ba=act==='beamAim'?tel:0,bm=act==='beam'?1:0,s3=act==='slam3'?tel:0,whip=clamp(1-(t-ev.slam3)/.35,0,1),pu=act==='pulse'?tel:0,gz=act==='gaze'?tel:0,call=act==='call'?1:0,sl=act==='slam'?tel:0,crash=clamp(1-(t-ev.slam)/.35,0,1);
    // it floats: a slow bob, higher in its final attack, down on the ground when it dies
    I.position.z+=(die<0?Math.sin(t*1.25)*3:0)+fw*8+ft*8-sl*6-crash*4;I.rotation.y+=-.12*ba+.08*bm-.1*pu+.12*sl-.18*crash;
    if(die>0){const k=clamp(die/.45,0,1),bo=Math.abs(Math.sin(clamp((die-.45)/.3,0,1)*Math.PI))*6;I.position.z-=k*k*24-bo;I.rotation.x+=k*.5}
    const w=M.tw,e=S.ez;w.up+=(s3+pu*.6+fw*.5-w.up)*e(10);w.whip+=(whip+crash-w.whip)*e(25);w.spread+=(pu+fw+ft+bm*.5-w.spread)*e(8);w.limp+=((die>0?1:S.sg*.5)-w.limp)*e(6);
    M.wide=Math.max(pu,fw,ft,gz,bm);M.dead=die>0;
    // the jaw: roars, slams and the final attack open it
    if(M.jaw)M.jaw.rotation.y=Math.max(call*.5,pu*.45,s3*.3,whip*.35,fw*.55,ft*.6,sl*.35,S.ht*.2,S.sg*.25,die>0?.5:0);
    // the pupil looks ahead and wanders; it narrows to aim the beam, circles when dazed and rolls up when it dies
    const ly=die>0?0:S.sg>.1?Math.cos(t*9)*2.2:gz||bm||ba||S.fin>=0?0:Math.sin(t*.9)*1.6,lz=die>0?3.2:S.sg>.1?Math.sin(t*9)*2.2:gz||bm||ba||S.fin>=0?0:Math.sin(t*.6);
    M.eye.position.set(M.eye0.x+.4,M.eye0.y+ly,M.eye0.z+lz);const nar=1-.35*Math.max(ba,gz,bm,ft);M.eye.scale.set(1,nar,nar);
    M.emat.userData.flash.value=Math.max(S.hf,ba*.6,bm*.9,gz*.5,fw*.8,ft);
    // the back eye turns to where the rules opened it, and its lids part
    const op=h.eyeT>0?1:0;M.open=(M.open||0)+(op-(M.open||0))*e(op?10:6);M.back.rotation.z=op||M.open>.05?(h.eyeA||0)-(h.face||0):0;M.bmat.userData.flash.value=Math.max(S.hf,M.open*.6)}}

/* ---------- 3. Banshee Phantasm: a floating ghost in rags, long hair, clawed arms and a jaw that drops to wail ---------- */
const BN={robe:0x56698a,robe2:0x6c80a0,fold:0x93a7c4,dk:0x3a4862,skin:0xb2c2d4,claw:0xe2eaf2,hair:0x8a9cb8,hair2:0x687a98,hair3:0xb4c4da,bone:0xc8d4e2};
function banshee(M){const {p,g,blob,relief,chain,motes}=M.J,I=M.inner;M.H=122;M.stride=70;
  /* she leans forward like the picture: the head thrust ahead, the robe trailing back */
  const tor=g(I,4,0,78,0,.3,0);M.body=tor;blob(tor,0,0,0,8,12,12,u=>u>.3?BN.robe2:BN.robe);p(tor,9,26,5,BN.robe2,0,0,9);
  const head=g(tor,5,0,19);M.head=head;blob(head,-4,0,0,8,9,12,u=>u>.25?BN.hair2:BN.skin);
  const F=BOSS_FACES['Banshee Phantasm'],fc=relief(head,F,{x:0,z:0,A:8.5});M.jaw=fc.jaw;
  p(head,15,21,4,BN.hair2,-3,0,15);p(head,10,16,3,BN.hair,-3,0,17.4);for(const s of[1,-1]){p(head,13,3,26,BN.hair,-2.5,s*10.6,0);p(head,6,2,20,BN.hair2,1.5,s*10.8,-5)}p(head,4,18,28,BN.hair2,-10.5,0,0);
  /* long hair flowing back and down */
  M.flow=0;for(let i=0;i<11;i++){const y=(i-5)*1.8,z=8-Math.abs(i-5)*1.4+rnd(i)*3,ph=rnd(i+5)*TAU,L=6.4+rnd(i+9)*1.8;
    chain(head,{n:8,x:-11,y,z,col:k=>k%3===2?BN.hair3:i%2?BN.hair2:BN.hair,link:(k,t,r)=>{const f=M.flow;r.p=lerp(.62+k*.1,.12+k*.03,clamp(f,0,1.5)/1.5)+Math.sin(t*1.6-k*.8+ph)*(.08+.06*f);r.yw=Math.PI+y*.05*(1+k*.2)+Math.sin(t*1.1-k*.6+ph)*.12*(1+f);r.l=L;r.w=3.6-k*.24;r.th=1.5}})}
  /* side locks falling over the shoulders, framing the face */
  for(const s of[1,-1])for(let j=0;j<2;j++){const ph=rnd(j+s*3+40)*TAU;chain(head,{n:5,x:-1-j*3,y:s*(9+j*1.5),z:2,col:k=>(k+j)%2?BN.hair2:BN.hair,link:(k,t,r)=>{r.p=1.25+k*.05+Math.sin(t*1.5-k*.7+ph)*.08;r.yw=s*(Math.PI/2+.5+j*.5);r.l=6;r.w=3.4-k*.3;r.th=1.6}})}
  /* the robe: slabs that flare out and trail back to a torn hem, each swinging a little after the one above, with light folds down the front */
  const rings=[],n=9,hg=6.7;let q=g(tor,-1,0,-7);for(let i=0;i<n;i++){const u=i/(n-1),d=lerp(16,40,u),w=lerp(22,50,u*u*.4+u*.6),x=-u*10,c=(d+w)*.36;
    p(q,d,w,hg+.6,BN.robe,x,0,-hg/2);p(q,c,c,hg+.4,BN.robe2,x,0,-hg/2,0,0,0,Math.PI/4);for(let j=0;j<3;j++)p(q,.8,w/3*.3,hg+.6,BN.fold,x+d/2+.2,-w/2+(j+.5)*w/3,-hg/2);
    rings.push(q);if(i<n-1)q=g(q,0,0,-hg)}M.rings=rings;
  /* the hem tears into long rags that stream back */
  for(let i=0;i<18;i++){const a=i/18*TAU,ph=rnd(i)*TAU,bk=Math.max(0,-Math.cos(a)),L=5+bk*3;
    chain(rings[n-1],{n:5,x:Math.cos(a)*18-10,y:Math.sin(a)*23,z:-hg+.5,col:k=>(i+k)%2?BN.robe:BN.dk,link:(k,t,r)=>{const f=M.flow;r.p=Math.PI/2-.12-bk*.35-k*.05-f*.22+Math.sin(t*3-k+ph)*.16;r.yw=a;r.l=L;r.w=5.4-k*.8;r.th=1.4}})}
  /* arms reaching forward with the hands hanging, torn sleeves and long claws */
  M.arm=[1,-1].map(s=>{const sh=g(tor,2,s*13,5),el=g(sh,17,0,0),hd=g(el,16,0,0);p(sh,17,4.4,4.4,BN.skin,8.5,0,0);p(sh,12,6.6,5.4,BN.robe2,5,0,0);p(el,16,3.8,3.8,BN.skin,8,0,0);p(el,8,5.4,4.8,BN.robe,3.5,0,0);
    p(hd,5,5.6,2.2,BN.skin,2.4,0,0);for(const k of[-2,0,2])p(hd,7.5,1.1,1.1,BN.claw,8,k,-.8,0,0,.3,0);
    for(let j=0;j<4;j++){const ph=rnd(j+s*7)*TAU;chain(j<2?sh:el,{n:4,x:3+(j%2)*6,y:0,z:-2.6,col:k=>k%2?BN.robe:BN.robe2,link:(k,t,r)=>{r.p=Math.PI/2-.35+Math.sin(t*2.6-k+ph)*.2-M.flow*.4;r.yw=Math.PI;r.l=5.4;r.w=5-k*.8;r.th=1.2}})}return{sh,el,hd,s}});
  motes(M.root,8,(i,t,r,h)=>{if(h.still||h.act==='die')return;const q=fr(t*.5+i/8);r.x=Math.sin(i*2.1+t)*40;r.y=Math.cos(i*1.7+t*.8)*40;r.z=20+q*110;r.s=2.8*(1-q)+.3;r.c=0xc8f0ff});
  M.pose=(h,S)=>{const {t,tel,act,die}=S,ev=M.ev,fw=S.fin===0?S.fq:0,ft=S.fin===1?S.fq:0;
    const wl=act==='wail'?tel:0,wg=act==='wailGo'?1:0,te=act==='tether'?tel:0,aim=act==='aim'?tel:0,ch=act==='charge'?1:0,sl=act==='slam'?tel:0,crash=clamp(1-(t-ev.slam)/.4,0,1),dr=act==='drift'?1:0;
    I.position.z+=4+Math.sin(t*1.4)*3+fw*16+ft*18-S.sg*6;I.rotation.y+=.14*S.wk+.3*ch-.12*aim+.15*crash-.1*fw+.08*te;
    if(die>0){I.position.z+=die*34;I.rotation.z+=die*die*2.4}
    M.flow+=((S.wk*.7+dr+ch*1.2+wg*1.4+ft*1.4+fw*.6+(die>0?1:0))-M.flow)*S.ez(5);
    M.head.rotation.set(S.sg>.1?Math.sin(t*5)*.3*S.sg:0,-.22-.4*wl+.15*wg-.35*fw+.1*ft+.25*S.sg-(die>0?.2:0),0);
    if(M.jaw)M.jaw.rotation.y=Math.max(wl*.5,wg*.6,fw*.6,ft*.7,sl*.3,crash*.35,te*.25,S.ht*.2,die>0?.7:0);
    M.rings.forEach((c,i)=>{c.rotation.y=M.flow*.04+Math.sin(t*(1.6+3*M.flow)-i*.55)*(.01+.02*M.flow);c.rotation.x=Math.sin(t*1.2-i*.4)*.014});
    // arms: reaching like the picture at rest, thrown wide to wail, one claw out to possess, raised to slam
    for(const a of M.arm){const s=a.s,lf=s>0;let tx=lf?27:22,ty=s*33,tz=lf?-5:-11;const set=(x,y,z,k)=>{tx=lerp(tx,x,k);ty=lerp(ty,y,k);tz=lerp(tz,z,k)};
      set(-4,s*30,8,Math.max(wl,fw));set(-12,s*24,6,wg+ft);if(lf)set(30,6,4,te);set(4,s*16,28,sl);set(24,s*12,-12,crash);set(22,s*10,-2,ch);set(-6,s*18,-6,aim);set(8,s*16,-26,S.sg);set(0,s*22,24,die>0?1:0);
      tx+=Math.sin(t*1.3+s)*2;tz+=Math.sin(t*1.7+s*2)*2;reach(M,a.sh,a.el,17,16,tx,ty,tz+83,0,s*.4,-1);a.hd.rotation.y=.55+.3*Math.sin(t*2+s)}}}

/* ---------- 4. Chitin Horror: an armoured spider; its plates come off in the molt (phase 2); scythes in front ---------- */
const CH={dk:0x18141e,body:0x262232,plate:0x3e4860,plate2:0x4e5a74,hi:0x6c7c98,edge:0x2c3446,spike:0x2a2634,red:0xc02c36,red2:0xff5a5a,flesh:0x5e2434,flesh2:0x803444};
const CH_PLATES=[[19,0,58,16,26,.3],[5,0,64,16,34,.12],[-8,0,70,17,40,0],[-22,0,74,18,44,-.08],[-36,0,70,17,40,-.28],[-48,0,61,14,32,-.55]];
function chitin(M){const {p,g,blob,prism,relief,leg,motes,glow}=M.J,I=M.inner;M.H=100;M.stride=44;
  const b=g(I);M.body=b;blob(b,-24,0,56,26,23,19,u=>u>.2?CH.body:CH.dk);blob(b,0,0,50,15,18,14,CH.body);
  const fl=g(b);M.flesh=fl;blob(fl,-24,0,57,27,24,20,u=>u>.3?CH.flesh2:CH.flesh);blob(fl,0,0,51,16,19,15,CH.flesh);for(let i=0;i<14;i++)p(fl,1.4,6+rnd(i)*5,1.4,CH.red2,-40+i*4,(rnd(i+3)-.5)*30,74-Math.abs(i-6)*1.6,1);
  const head=g(b,19,0,48);M.head=head;blob(head,0,0,0,10,14,12,CH.dk);
  relief(head,BOSS_FACES['Chitin Horror'],{x:1.5,z:0,A:9.5,s:.8});
  M.fang=[1,-1].map(s=>{const f=g(head,9,s*4.5,-9);p(f,3.4,3,7,CH.dk,1,0,-3);p(f,3,2.6,5,CH.red,2.4,-s*1,-7,0,0,0,s*.4);p(f,2,1.8,2.6,CH.red2,3,-s*2.2,-9.4,1);return f});
  /* plates: arched shells with red-tipped spikes, each its own part so it can come off */
  M.plates=CH_PLATES.map(([x,y,z,L,W,ry],i)=>{const q=g(b,x,y,z,0,ry,0);p(q,L,W*.7,3.2,CH.plate2,0,0,3);p(q,L*.92,W,3.2,CH.plate,0,0,0);for(const s of[1,-1]){p(q,L*.85,3,6,CH.edge,0,s*W/2,-3);p(q,L*.5,2,2,CH.hi,L*.1,s*W*.3,4.8)}
    for(const s of i===0?[0]:[1,-1])prism(q,-L*.3,s*W*.22,4,15+i*1.4,4,[CH.spike,CH.spike,CH.red,CH.red2],-s*.4,-.8,true);q.userData.home=[x,y,z,ry];return q});M.pmat=glow(...M.plates);
  const legB=(th,kn,o)=>{p(th,o.l1,7,7,CH.body,o.l1/2,0,0);p(th,o.l1*.8,6,2.6,CH.plate,o.l1*.5,0,4.4);p(th,o.l1*.7,2,1.6,CH.red,o.l1*.5,0,-3.8,1);prism(th,o.l1-2,0,4.4,10,3.2,[CH.spike,CH.spike,CH.red,CH.red2],0,-.3,true,4);
    p(kn,o.l2,5.4,5.4,CH.body,o.l2/2,0,0);p(kn,o.l2*.7,4.4,2.2,CH.plate2,o.l2*.4,0,3.4);p(kn,o.l2*.6,1.8,1.4,CH.red,o.l2*.45,0,-3.2,1);p(kn,10,3.4,3.4,CH.red,o.l2-4,0,0);p(kn,3,2.2,2.2,CH.red2,o.l2-.5,0,0,1)};
  for(const s of[1,-1])for(let j=0;j<3;j++)leg(b,{x:6-j*12,y:s*15,z:48,yaw:s*(1+j*.62),l1:40,l2:58,D:46,ph:((j+(s>0?0:1))%2)*Math.PI+j*.3,lift:9,swing:.2,j,s,build:legB});
  /* the scythes: raised forelegs that strike in a slam and lead a charge */
  M.scy=[1,-1].map(s=>{const sh=g(b,13,s*13,52),el=g(sh,24,0,0);sh.rotation.order='ZYX';p(sh,24,5,5,CH.body,12,0,0);p(sh,20,4,2.4,CH.plate,12,0,3.4);
    p(el,32,3.6,7,CH.plate,16,0,0);p(el,28,1.8,2,CH.red,15,0,-4.4,1);p(el,6,3,3,CH.plate2,33,0,1.6,0,0,.6,0);p(el,4,2,2,CH.red2,35,0,-1,1);return{sh,el,s}});
  motes(M.root,6,(i,t,r,h)=>{if(h.still||h.act==='die')return;const q=fr(t*.7+i/6);r.x=Math.sin(i*2.3+t*2)*50;r.y=Math.cos(i*1.9+t)*44;r.z=20+q*90;r.s=1.8*(1-q)+.3;r.c=0xff6a5f});
  M.pose=(h,S)=>{const {t,tel,act,die}=S,ev=M.ev,fw=S.fin===0?S.fq:0,ft=S.fin===1?S.fq:0;
    const am=act==='chitinAim'?tel:0,cg=act==='chitinCharge'?1:0,ws=act==='webSpit'?tel:0,spit=clamp(1-(t-ev.webSpit)/.3,0,1),sl=act==='slam'?tel:0,crash=clamp(1-(t-ev.slam)/.4,0,1);
    const rear=Math.max(sl,fw*.9);I.position.z+=Math.abs(Math.sin(S.ph*2))*1.2*S.wk-6*am-5*cg+4*rear-4*crash+ft*2;I.rotation.y+=.1*am+.16*cg-.38*rear+.16*crash-.08*ws+.06*spit;
    if(ft>0){I.position.x+=Math.sin(t*34)*.8;I.position.y+=Math.cos(t*29)*.8}
    // the molt: plates fly off when phase 2 starts and stay gone; the soft body shows under them
    const mk=ev.molt===null?-1:clamp((t-ev.molt)/1.3,0,1);M.flesh.visible=mk>=0;
    M.plates.forEach((q,i)=>{const [x,y,z,ry]=q.userData.home,a=i*2.1+.6;q.position.set(x,y,z);q.rotation.set(0,ry,0);q.scale.setScalar(1);q.visible=true;
      if(mk>=0){q.position.x+=Math.cos(a)*mk*70;q.position.y+=Math.sin(a)*mk*70;q.position.z+=mk*60-mk*mk*110;q.rotation.x=mk*7*(i%2?1:-1);q.rotation.z=mk*4;q.visible=mk<1;q.scale.setScalar(1-mk*.3)}
      else if(die>0){const k=clamp((die-.2)/.8,0,1);q.position.x+=Math.cos(a)*k*50;q.position.y+=Math.sin(a)*k*50;q.position.z+=k*40-k*k*80;q.rotation.x=k*5*(i%2?1:-1)}
      else{q.rotation.x=fw*Math.sin(t*36+i)*.06;q.position.z+=fw*2*Math.sin(t*30+i*1.7)}});
    M.pmat.userData.flash.value=Math.max(S.hf,fw*.25);if(mk>=0&&!(die>0))M.vmats[0].userData.flash.value=Math.max(S.hf,(fw+ft)*.25);
    const open=Math.max(ws,spit,sl*.6,cg*.7,am*.5,fw,ft,die>0?.8:0);M.fang.forEach((f,i)=>{f.rotation.z=(i?-1:1)*open*.5;f.rotation.y=-open*.25});
    // scythes: held up in front, raised back to aim, high to slam, swung down in the crash, forward in a charge
    for(const c of M.scy){let yaw=c.s*.35,pit=-.75,bend=2.25;const mix=(y,pp,bb,k)=>{yaw=lerp(yaw,y,k);pit=lerp(pit,pp,k);bend=lerp(bend,bb,k)};
      mix(c.s*.6,-1.25,2.7,am);mix(c.s*.15,-.25,1.2,cg);mix(c.s*.5,-1.6,1.4,rear);mix(c.s*.3,.35,1.9,crash);mix(c.s*.3,-.5,2.6,ws);mix(c.s*.8,-.2,2.9,S.sg);mix(c.s*1.2,.1,3,die>0?clamp(die/.4,0,1):0);
      c.sh.rotation.set(0,pit+Math.sin(t*1.8+c.s)*.04,yaw);c.el.rotation.y=bend}
    stepLegs(M,S,o=>{if(die>0){const k=clamp(die/.4,0,1);return{out:-o.D*.55*k,up:(o.z+16)*k}}return{up:o.j===0?rear*16:0,out:am*6+S.sg*8-(o.j===2?rear*6:0),yaw:cg*.06*o.s}})}}

/* ---------- 5. Spore Brute: a mossy ape that walks on its knuckles; mushrooms on its back swell and burst ---------- */
const SB={dk:0x241e30,fur:0x3c3452,fur2:0x4a4064,chest:0x625880,skin:0x564c6c,moss:0x3a8a3a,moss2:0x4cac48,moss3:0x2a6a30,glow:0xa8f060,cap:0xe07a28,cap2:0xf29a3a,spot:0xffd070,stalk:0xd8eab0,gill:0xf4cc90};
const SB_SHROOM=[[-5,-14,54,12,15,.3,-.45],[-9,10,54,9,12,-.25,-.4],[4,25,50,8,11,-.65,-.25],[2,-27,50,10,13,.65,-.25],[-16,-2,50,7,9,0,-.7],[-17,18,46,6,8,-.45,-.6],[10,15,52,6,7,-.3,-.15]];
function brute(M){const {p,g,blob,relief,leg,motes,glow}=M.J,I=M.inner;M.H=126;M.stride=48;
  const hips=g(I,-12,0,42);blob(hips,0,0,0,13,19,12,u=>u>0?SB.fur2:SB.fur);
  const tor=g(I,-6,0,46,0,.25,0);M.body=tor;blob(tor,6,0,26,16,24,24,u=>u>.4?SB.fur2:SB.fur);blob(tor,-3,0,44,15,27,12,SB.fur2);
  for(const s of[1,-1])p(tor,6,15,16,SB.chest,21,s*8,32);p(tor,5,13,12,SB.chest,20,0,16);
  /* moss over the hump and shoulders, with glowing spots */
  for(let i=0;i<46;i++){const az=Math.PI*(.35+rnd(i)*1.3)*(rnd(i+1)<.5?1:-1),el=.15+rnd(i+2)*1.2,q=onEgg(15,27,12,az,el,.5),gl=rnd(i+5)<.18;p(tor,3+rnd(i+3)*3,3+rnd(i+4)*4,2.6,gl?SB.glow:i%3?SB.moss:i%2?SB.moss2:SB.moss3,q.x-3,q.y,q.z+44,gl)}
  const head=g(tor,20,0,46,0,-.25,0);M.head=head;blob(head,-4,0,0,11,13,13,SB.fur);p(head,5,24,4,SB.dk,5,0,9);
  const fc=relief(head,BOSS_FACES['Spore Brute'],{x:1.5,z:-2,A:9});M.jaw=fc.jaw;
  /* arms to the knuckles and short legs, both posed by reaching */
  M.arm=[1,-1].map(s=>{const sh=g(tor,8,s*26,40),el=g(sh,35,0,0);p(sh,35,14,14,SB.fur,17.5,0,0);for(let i=0;i<5;i++)p(sh,5,4,3,i%2?SB.moss:SB.moss2,7+i*6,s*(rnd(i)*4-2),7.4);
    p(el,38,12,12,SB.fur2,19,0,0);p(el,13,14,13,SB.skin,40,0,-1);p(el,3,14,4,SB.dk,45,0,-4);for(let i=0;i<4;i++)p(el,5,4,3,i%2?SB.moss2:SB.moss3,6+i*7,s*(rnd(i+9)*4-2),6.4,i===2);return{sh,el,s}});
  const legB=(th,kn,o)=>{p(th,o.l1,13,13,SB.fur,o.l1/2,0,0);p(kn,o.l2,11,11,SB.fur2,o.l2/2,0,0);p(kn,8,12,14,SB.skin,o.l2,0,-4)};
  for(const s of[1,-1])leg(I,{x:-12,y:s*13,z:42,yaw:0,l1:24,l2:24,D:4,ph:s>0?0:Math.PI,lift:6,swing:9,fwd:true,s,build:legB});
  /* the mushrooms, each its own part so it can swell and burst */
  M.shr=SB_SHROOM.map(([x,y,z,L,W,rx,ry],i)=>{const q=g(tor,x,y,z,rx,ry,0);p(q,3.2,3.2,L,SB.stalk,0,0,L/2,i%2);p(q,W*.86,W*.86,.8,SB.gill,0,0,L-.1,1);p(q,W,W,2.6,SB.cap,0,0,L+1.3);p(q,W*.74,W*.74,2.2,SB.cap2,0,0,L+3.6);p(q,W*.4,W*.4,1.6,SB.cap2,0,0,L+5.2);
    for(let k=0;k<4;k++){const a=k*1.7+i;p(q,1.6,1.6,.8,SB.spot,Math.cos(a)*W*.3,Math.sin(a)*W*.3,L+4.9,1)}q.userData.home=[x,y,z,rx,ry];return q});M.mmat=glow(...M.shr);
  /* spores: bubbles rising round it, and a cloud when the mushrooms burst */
  motes(M.root,10+24,(i,t,r,h)=>{if(i<10){if(h.still||h.act==='die')return;const q=fr(t*.35+i/10);r.x=Math.sin(i*1.7+t*.6)*(40+q*20);r.y=Math.cos(i*1.3+t*.5)*(40+q*20);r.z=30+q*100;r.s=2+q*3.4;r.c=0x90e040;return}
    const k=(t-M.ev.burst)/1.1;if(k<0||k>=1)return;const j=i-10,a=j*2.4,d=12+k*40;r.x=Math.cos(a)*d-10;r.y=Math.sin(a)*d;r.z=90+k*30*Math.sin(j)+k*20;r.s=(5+j%3*2)*(1-k);r.c=j%3?0x9ae050:0xd8f890});
  M.pose=(h,S)=>{const {t,tel,act,die}=S,ev=M.ev,fw=S.fin===0?S.fq:0,ft=S.fin===1?S.fq:0;
    const ss=act==='sporeSlam'||act==='slam'?tel:0,crash=clamp(1-(t-Math.max(ev.sporeSlam,ev.slam))/.45,0,1),sc=act==='sporeCast'?tel:0,st=act==='toxicStorm'?tel:0,call=act==='call'?1:0;
    I.position.z+=Math.abs(Math.sin(S.ph))*1.8*S.wk-crash*5-S.sg*4;I.rotation.y+=-.2*ss+.22*crash-.18*st-.14*fw+.18*ft+.1*S.sg;
    const fall=die>0?clamp(die/.55,0,1)**2*1.05:0;if(die>0){I.rotation.y+=fall;I.position.z-=fall*8;I.position.x+=fall*12}
    if(M.jaw)M.jaw.rotation.y=Math.max(st*.55,fw*.6,ft*.5,call*.5,ss*.3,crash*.4,sc*.2,S.ht*.2,die>0?.5:0);
    M.head.rotation.y=-.25-.25*st-.3*fw+.2*S.sg;
    // mushrooms swell before spores, burst when they fly, and grow back
    const sw=Math.max(sc*.6,st*.6,fw,ft),bk=clamp((t-ev.burst)/1.4,0,1),pop=bk<.06?0:(bk-.06)/.94;
    M.shr.forEach((q,i)=>{const [x,y,z,rx,ry]=q.userData.home;q.position.set(x,y,z);q.rotation.set(rx+Math.sin(t*1.3+i)*.04,ry,0);let s=(1+sw*(.6+.2*Math.sin(t*20+i)))*(1-Math.pow(1-pop,3));
      if(die>0){const k=clamp((die-.15)/.85,0,1);q.position.x+=Math.cos(i*2.2)*k*50;q.position.y+=Math.sin(i*2.2)*k*50;q.position.z+=k*50-k*k*90;q.rotation.x+=k*6;s*=1-k*.4}
      q.scale.setScalar(Math.max(1e-3,s));q.visible=s>.003});M.mmat.userData.flash.value=Math.max(S.hf,sw*.6);
    // arms: knuckle walking, raised to slam and crashed down, beating its chest, spread to roar
    for(const a of M.arm){const s=a.s,w=S.ph+(s>0?Math.PI:0);let tx=30+Math.sin(w)*12*S.wk,ty=s*30,tz=13+Math.max(0,Math.cos(w))*8*S.wk;const set=(x,y,z,k)=>{tx=lerp(tx,x,k);ty=lerp(ty,y,k);tz=lerp(tz,z,k)};
      set(4,s*20,124,Math.max(ss,ft));set(38,s*16,12,crash);set(26,s*9,64+s*Math.sin(t*16)*6,sc);set(10,s*58,72,Math.max(st,fw));set(28,s*40,12,S.sg);if(die>0){/* the fists land on the ground ahead as it falls on its face */const X=60,Z=8-I.position.z;set(X*Math.cos(fall)-Z*Math.sin(fall),s*44,X*Math.sin(fall)+Z*Math.cos(fall),clamp(die/.5,0,1))}
      reach(M,a.sh,a.el,35,38,tx,ty,tz,-.8,s*.45,.1)}
    stepLegs(M,S,o=>die>0?{out:6*clamp(die/.5,0,1)}:{out:-crash*2})}}

/* ---------- 6. Flesh Amalgam: three screaming heads, a mouth in its chest, long arms that stretch to grab. It splits into two
   bodies (the left two heads and the right one) and rejoins with a seam ---------- */
const FA={dk:0x2c1826,skin:0x48283a,mid:0x60404c,light:0x7a5a5a,pale:0x986e70,red:0x5d0919,red2:0x8a1c2a,blood:0xb02a34,slime:0x96d040,slime2:0x5e8e2c,vein:0x6a3a4e,claw:0xc8b0a8,hi:0xc79895};
const FA_SK=u=>u>.55?FA.light:u>-.15?FA.mid:FA.skin;
/* where the slime drips from: the three mouths and the chest mouth (x, y, height), in the body's turn */
const FA_DRIP=[[26,28,104],[30,-16,92],[36,12,76],[32,-3,58],[20,40,70],[18,-44,66]];
function flesh(M){const {p,g,blob,relief,leg,chain,motes}=M.J,I=M.inner;M.H=128;M.stride=58;
  const hips=g(I,-2,0,46);blob(hips,0,0,0,15,24,11,u=>u>0?FA.mid:FA.skin);
  /* a hunched mass leaning over its heads */
  const tor=g(I,-2,0,50,0,.22,0);M.body=tor;
  blob(tor,4,0,14,19,28,17,FA_SK);blob(tor,0,0,36,24,38,20,FA_SK);blob(tor,-9,4,54,18,32,14,u=>u>.2?FA.mid:FA.skin);
  for(const s of[1,-1])blob(tor,-2,s*35,44,12,12,11,FA_SK);
  for(let i=0;i<5;i++)p(tor,1.6,30-i*3,1.6,FA.dk,21.6-i*.4,0,26+i*4.4);
  for(let i=0;i<12;i++){const q=onEgg(24,38,20,(rnd(i+20)-.5)*3.4,(rnd(i+30)-.4)*1.3,.2);p(tor,1.4,1.4,5+rnd(i)*7,i%3?FA.vein:FA.red2,q.x,q.y,q.z+36,0,rnd(i+40)-.5,0,0)}
  // the mouth in its chest
  const cm=g(tor,0,-3,22),cf=relief(cm,BOSS_FACES['Flesh Amalgam/chest'],{x:11,z:0,A:10,egg:[24,38,20,14]});M.cjaw=cf.jaw;
  for(let i=0;i<8;i++){const l=4+rnd(i+90)*9;p(tor,1.8,2.2,l,i%3?FA.blood:FA.red,22.4-i%2,-3+(i-3.5)*2.6,7-l/2)}
  // three heads on short necks, each screaming its own way
  const head=(F,x,y,z,a,b,c,rx,ry,rz,o)=>{blob(tor,x-9,y,z-9,a*.7,b*.75,c*.6,FA.skin);const hd=g(tor,x,y,z,rx,ry,rz);blob(hd,-a*.45,0,0,a,b,c,FA_SK);const f=relief(hd,BOSS_FACES[F],o);return{hd,jaw:f.jaw,rx,ry,rz}};
  M.heads=[head('Flesh Amalgam/left',8,27,68,10,11,14,.2,-.35,.35,{x:-1,z:0,A:10}),head('Flesh Amalgam/right',10,-17,60,11,13,17,-.1,.05,-.25,{x:-1,z:-1,A:11}),
    head('Flesh Amalgam/middle',19,12,40,9,10,13,0,.18,.1,{x:-1,z:0,A:9})];
  // slime hanging from two of the mouths
  for(const [hi,y] of [[1,-4],[1,4.5],[0,2.5]]){const J=M.heads[hi].jaw;if(J)chain(J,{n:3,x:6,y,z:-7,col:k=>k?FA.slime2:FA.slime,link:(k,t,r)=>{r.p=Math.PI/2-.1+Math.sin(t*2.2+k+y)*.16;r.yw=0;r.l=3.4+k*1.2;r.w=r.th=1.8-k*.35}})}
  // tendrils writhing on its back
  for(let i=0;i<5;i++){const y=(i-2)*12,ph=rnd(i+50)*TAU;chain(tor,{n:5,x:-18,y,z:60+rnd(i)*4,col:k=>k%2?FA.red2:FA.vein,link:(k,t,r)=>{r.p=-1.05+k*.34+Math.sin(t*2.3-k*.9+ph)*.3;r.yw=Math.PI+y*.04+Math.sin(t*1.7-k+ph)*.4;r.l=4.6;r.w=r.th=3.2-k*.45}})}
  // torn flesh where it splits, and the seam where it rejoins
  M.tear=[1,-1].map(s=>{const q=g(tor,0,s*33,30);for(let i=0;i<12;i++)p(q,4+rnd(i)*5,3.4,4+rnd(i+1)*6,i%3?FA.red2:FA.blood,(rnd(i+2)-.5)*26,s*rnd(i+3)*3,(rnd(i+4)-.5)*38,i%4===0);q.visible=false;return q});
  const sm=g(tor);M.seam=sm;for(let i=0;i<11;i++){const z=6+i*4.6,y=16-i*2.2,x=onEgg(24,38,20,y/38,(z-36)/20).x;p(sm,1.6,3.4,3.6,FA.red,x+.4,y,z);p(sm,1.8,6.4,1,FA.hi,x+.8,y,z+.6)}sm.visible=false;
  /* long arms; the forearm stretches (its own scale) and the hand keeps its size */
  M.arm=[1,-1].map(s=>{const sh=g(tor,-2,s*38,44),el=g(sh,34,0,0),hd=g(el,38,0,0);
    p(sh,34,13,13,FA.mid,17,0,0);p(sh,14,15,12,FA.light,9,0,2);p(sh,20,4,4,FA.vein,19,s*4,6.4);
    p(el,38,11,11,FA.skin,19,0,0);p(el,18,12,9,FA.mid,27,0,1.2);for(let i=0;i<3;i++)p(el,1.8,1.8,5+rnd(i+s)*5,FA.slime,8+i*9,s*(rnd(i+s)*5-2.5),-7-rnd(i)*2,1);
    p(hd,10,14,6,FA.mid,3,0,0);for(const k of[-5.4,-1.8,1.8,5.4])p(hd,14,2.4,2.4,FA.claw,13,k,-2,0,0,.4,0);p(hd,9,2.4,2.4,FA.claw,7,s*7.4,-2.4,0,0,.55,s*.6);
    return{sh,el,hd,s}});M.ga=0;
  const legB=(th,kn,o)=>{p(th,o.l1,15,15,FA.mid,o.l1/2,0,0);p(th,o.l1*.6,16,12,FA.light,o.l1*.4,0,3);p(kn,o.l2,12,12,FA.skin,o.l2/2,0,0);p(kn,7,15,20,FA.dk,o.l2,0,5);for(const k of[-4.5,0,4.5])p(kn,3,2.4,4,FA.claw,o.l2+1.6,k,15.4)};
  for(const s of[1,-1])leg(I,{x:-2,y:s*20,z:46,yaw:s*.75,l1:26,l2:27,D:16,ph:s>0?0:Math.PI,lift:s>0?9:4,swing:s>0?11:7,fwd:true,s,build:legB});
  /* slime and blood dripping, and bile sprayed from the heads */
  motes(M.root,18+12,(i,t,r,h)=>{if(h.still||h.act==='die'||h.down)return;
    if(i<18){const src=FA_DRIP[i%FA_DRIP.length],q=fr(t*.5+i*.37);if((h.side===1&&src[1]<-10&&src[2]>80)||(h.side===2&&src[1]>10))return;r.x=src[0]+q*4;r.y=src[1]+(rnd(i)-.5)*6;r.z=Math.max(.6,src[2]*(1-q*q));r.s=q>.96?3.4:1.4+rnd(i+3);r.c=i%4===3?0xc4303a:i%2?0x96d040:0x6cae30;return}
    const k=(t-M.ev.fleshBile)/.6;if(k<0||k>=1)return;const j=i-18,a=(j-5.5)*.09;r.x=30+k*120;r.y=(j%3-1)*10+Math.sin(a)*k*90;r.z=96-k*60-k*k*30+(j%4)*3;r.s=(3.4+j%3)*(1-k*.6);r.c=j%3?0x96d040:0xc8f070});
  M.pose=(h,S)=>{const {t,tel,act,die}=S,ev=M.ev,fw=S.fin===0?S.fq:0,ft=S.fin===1?S.fq:0,side=h.side||0;M.dn=(M.dn||0)+((h.down?1:0)-(M.dn||0))*S.ez(5);
    if(act==='fleshGrasp'&&M.la!=='fleshGrasp')M.ga^=1;M.la=act;if(act==='fleshGrasp'&&h.reach>0)M.rd=h.reach;
    const gr=act==='fleshGrasp'?tel:0,gk=t-ev.fleshGrasp,shot=gk>=0&&gk<.75?(gk<.12?gk/.12:gk<.3?1:1-(gk-.3)/.45):0,bi=act==='fleshBile'?tel:0,spit=clamp(1-(t-ev.fleshBile)/.35,0,1),
      sl=act==='slam'?tel:0,crash=clamp(1-(t-ev.slam)/.4,0,1),bite=clamp(1-(t-ev.finEnd)/.35,0,1);
    // split: the left two heads go one way and the right one the other, each body torn on that side; rejoined, a seam
    M.heads[0].hd.visible=M.heads[2].hd.visible=side!==2;M.heads[1].hd.visible=side!==1;M.tear[0].visible=side===2;M.tear[1].visible=side===1;M.seam.visible=(h.phase||0)>=2&&!side;
    // a heavy, uneven lurch: one leg drags, the body rolls toward it
    const lu=Math.sin(S.ph);I.rotation.x+=lu*.07*S.wk;I.position.z-=Math.abs(Math.cos(S.ph))*2.4*S.wk;I.position.y+=lu*2*S.wk;I.rotation.z+=(M.ga?-1:1)*.18*gr;
    const fall=Math.max(die>0?clamp(die/.6,0,1):0,M.dn*.85);if(fall>0){I.position.z-=fall*fall*26;I.rotation.y+=fall*.7;I.position.x+=fall*10}
    M.body.rotation.y=.22-.16*bi+.22*spit-.24*sl+.26*crash-.1*fw+.3*bite+.12*S.sg+Math.sin(t*1.6)*.02;
    M.heads.forEach((H,i)=>{const w=Math.sin(t*(1.7+i*.4)+i*2);H.hd.rotation.set(H.rx+w*.06,H.ry-.35*bi+.3*spit+.1*w*S.wk+.25*S.sg+.45*fall,H.rz+Math.sin(t*1.1+i)*.08);
      if(H.jaw)H.jaw.rotation.y=Math.max(.14+.1*Math.sin(t*3+i*2),bi*.6,spit*.7,fw*.7,ft*.55,sl*.4,crash*.3,S.ht*.3,S.sg*.3,fall*.6)});
    if(M.cjaw)M.cjaw.rotation.y=Math.max(.08+.05*Math.sin(t*2),fw*.75,ft*.9*(1-bite),gr*.2,shot*.3,fall*.5);
    // arms: one draws back and shoots out to grab, both stretch out to every side in its final attack
    for(const a of M.arm){const s=a.s,mine=(s>0?0:1)===M.ga,w=S.ph+(s>0?Math.PI:0);let tx=14+Math.sin(w)*6*S.wk,ty=s*58,tz=22+Math.sin(t*1.3+s)*2,k=1;
      const set=(x,y,z,q)=>{tx=lerp(tx,x,q);ty=lerp(ty,y,q);tz=lerp(tz,z,q)};
      if(mine){set(-20,s*46,72,gr);if(shot>0){const D=clamp(M.rd||200,60,300);set(D,s*8,44,shot);k=lerp(1,Math.max(1,(D-30)/38),shot)}}
      set(10,s*30,140,sl);set(40,s*24,10,crash);
      if(fw>0){const D=40+fw*150;set(D*.7,s*D*.75,48,Math.min(1,fw*2));k=Math.max(k,lerp(1,Math.max(1,(D-26)/38),fw))}
      if(ft>0){set(46,s*18,40,ft);k=Math.max(k,lerp(160/38,1,ft))}
      set(26,s*40,6,S.sg*.7);set(50,s*56,-18-I.position.z*.5,fall);
      a.el.scale.x=k;a.hd.scale.x=1/k;reach(M,a.sh,a.el,34,38*k,tx,ty,tz,-.6,s*.5,-.2)}
    stepLegs(M,S,()=>fall>0?{out:fall*10}:{out:-crash*2})}}

/* ---------- 7. Rusted Ghoul: broken armour over a burning core, a red cloth, a long chipped sword and a hook on a chain.
   Plates break off at half life and in its last stand ---------- */
const RG={blk:0x140a12,dk:0x2a1a26,steel:0x4a3a46,steel2:0x5e4a56,light:0x806c74,hi:0xb8a6a3,rust:0x8a5244,rust2:0xa86a50,cloth:0x6e1c2a,cloth2:0x4a1220,gold:0xa47a4c,core:0xff5a20,core2:0xffb040,fire:0xff3a1a};
function ghoul(M){const {p,g,blob,prism,relief,leg,chain,piece,motes,glow}=M.J,I=M.inner;M.H=136;M.stride=40;
  const hips=g(I,0,0,54);p(hips,18,32,10,RG.dk,0,0,2);p(hips,20,36,4,RG.steel,0,0,6);p(hips,4,8,6,RG.gold,10.5,0,6);
  const legB=(th,kn,o)=>{p(th,o.l1,13,14,RG.steel,o.l1/2,0,0);p(th,o.l1*.6,14,10,RG.steel2,o.l1*.45,0,3);p(kn,7,15,15,RG.light,0,0,1);p(kn,o.l2,11,12,RG.steel,o.l2/2,0,0);
    p(kn,o.l2*.7,12,8,RG.steel2,o.l2*.45,0,3);p(kn,8,14,20,RG.dk,o.l2,0,5);p(kn,4,13,6,RG.steel2,o.l2-1.5,0,13)};
  for(const s of[1,-1])leg(I,{x:0,y:s*12,z:54,yaw:0,l1:27,l2:27,D:5,ph:s>0?0:Math.PI,lift:5,swing:10,fwd:true,s,build:legB});
  // the red cloth hanging from the belt, front and back
  M.cl=0;for(const [x,y,w,yw] of [[11,4.6,8.6,0],[11,-4.6,8.6,0],[-10,0,18,Math.PI]]){const ph=rnd(x+y+3)*TAU;chain(hips,{n:6,x,y,z:-1,col:k=>k%2?RG.cloth2:RG.cloth,link:(k,t,r)=>{r.p=Math.PI/2-.08-k*.02-Math.sin(t*3-k*.6+ph)*(.04+.2*M.cl);r.yw=yw;r.l=5.4;r.w=w-k*.3;r.th=1.4}})}
  const tor=g(I,0,0,60,0,.06,0);M.body=tor;
  p(tor,16,30,12,RG.dk,0,0,4);p(tor,16,36,26,RG.steel,-2,0,24);p(tor,10,30,22,RG.dk,-10,0,26);p(tor,12,18,6,RG.dk,-1,0,34);
  // the burning core showing through a crack at the waist, as in its picture
  const core=g(tor,8.6,0,4);M.core=core;M.kmat=glow(core);
  for(let i=0;i<9;i++)p(core,2.6,3.2,3+rnd(i+70)*5,i%3?RG.core:RG.core2,0,(i-4)*3,(rnd(i+71)-.5)*3,1);p(core,2,8,2.6,RG.fire,.5,-4,3.6,1);p(core,2,6,2.4,RG.core2,.6,5,-2.4,1);
  for(let i=0;i<5;i++)p(tor,2.4,4,2,RG.blk,9.8,(i-2)*6+2,4+(rnd(i+75)-.5)*6);
  // plates that break off: those marked 1 at half life, 2 in its last stand
  const PL=[];const plate=(pa,x,y,z,ph,f)=>{const q=g(pa,x,y,z);f(q);q.userData.home=[x,y,z];q.userData.ph=ph;PL.push(q);return q};
  for(const s of[1,-1])plate(tor,7,s*12,18,2,q=>{p(q,6,10,22,RG.steel2,0,0,0);p(q,2,8,18,RG.light,3,0,1);p(q,2.2,4,4,RG.rust,3.2,s*2,-6);p(q,6,3,20,RG.steel,0,s*5,0)});
  plate(tor,-1,25,32,1,q=>{blob(q,0,0,0,12,11,9,u=>u>.4?RG.light:u>-.2?RG.steel2:RG.steel);p(q,20,6,3,RG.hi,1,3,7);p(q,6,4,4,RG.rust,6,6,2);p(q,24,14,2.4,RG.dk,0,0,-8);p(q,8,3,3,RG.rust2,-4,8,4)});
  plate(tor,-1,-24,34,2,q=>{blob(q,0,0,0,10,9,8,u=>u>.4?RG.light:RG.steel2);p(q,18,4,2,RG.hi,0,-2,6);p(q,22,12,2.4,RG.dk,0,0,-7);p(q,5,3,3,RG.rust,5,-5,3)});
  for(const s of[1,-1])plate(hips,5,s*11,-6,s>0?1:2,q=>{p(q,6,14,14,RG.steel2,0,0,0);p(q,2,12,3,RG.light,3,0,5);p(q,3,5,4,RG.rust,3,s*3,-3)});M.plates=PL;
  // the helm from its picture: square, a burning slit, dark flames for a crest
  const head=g(tor,3,0,28);M.head=head;p(head,16,20,30,RG.steel,-7,0,16);const HF=BOSS_FACES['Rusted Ghoul'];relief(head,HF,{x:-3,z:17,A:9,sq:true,col:ch=>{const c=HF.pal[ch.charCodeAt(0)-97];return HF.glow.includes(ch)?c:mute(c,.45)}});
  for(let i=0;i<6;i++)prism(head,-4-i*1.6,(i-2.5)*3.6,34,10+rnd(i)*9,4.2,[RG.blk,RG.blk,RG.cloth2,RG.fire],(i-2.5)*.1,-.35-i*.06,true);
  M.arm=[1,-1].map(s=>{const sh=g(tor,-1,s*23,30),el=g(sh,24,0,0),hd=g(el,22,0,0);p(sh,24,10,10,RG.steel2,12,0,0);p(sh,10,12,11,RG.steel,6,0,0);p(sh,6,11,11,RG.light,23,0,0);
    p(el,22,9,9,RG.steel,11,0,0);p(el,12,10,10,RG.steel2,15,0,0);p(hd,9,10,9,RG.dk,3,0,0);p(hd,4,11,4,RG.steel2,4,0,4);return{sh,el,hd,s}});
  /* the sword in its right hand: a long blade chipped along both edges, a dark fuller and a gold guard */
  const sw=g(M.arm[0].hd,4,0,0),L=84;M.sword=sw;M.blade=L+10;
  p(sw,12,3.4,3.4,RG.dk,-4,0,0);p(sw,4.4,5,5,RG.gold,-11,0,0);p(sw,3.4,24,4,RG.gold,3,0,0);p(sw,3,6,6,RG.rust2,3,0,0);
  p(sw,L,7,2.6,RG.light,7+L/2,0,0);p(sw,L-12,1.8,.8,RG.dk,7+(L-12)/2,0,1.5);p(sw,6,5,2.2,RG.light,7+L+2,0,0);
  for(let i=0;i<14;i++)for(const s of[1,-1]){if(rnd(i*2+(s>0?0:1)+80)<.24)continue;const w=2.8-i*.08;p(sw,6.2,w,2.2,i%4===0?RG.rust:RG.hi,10+i*6,s*(3.5+w/2),0)}
  /* the hook on its chain, in the left hand: hangs, whirls, flies out and back */
  const hk=g(M.arm[1].hd,6,0,-12);M.hook=hk;p(hk,2.4,2.4,10,RG.rust,0,0,-3);p(hk,7,2.4,2.4,RG.rust2,3,0,-8);p(hk,2.4,2.4,5,RG.light,6,0,-5.5);p(hk,2,2,3,RG.hi,6,0,-2.5);
  const HL=16,H0=new Vector3(),H1=new Vector3();M.hk={H0,H1};
  piece(I,HL,k=>k%2?RG.dk:RG.steel,(k,t,Q)=>{const d=H1.distanceTo(H0),n=Math.max(2,Math.min(HL,Math.ceil(d/5)));if(k>=n){Q.scale.setScalar(1e-4);return}
    Q.position.lerpVectors(H0,H1,(k+.5)/n);VA.subVectors(H1,H0);Q.rotation.set(0,Math.atan2(-VA.z,Math.hypot(VA.x,VA.y)),Math.atan2(VA.y,VA.x));Q.scale.set(Math.max(1,d/n)*1.1,1.6,1.6)});
  // dark flames and embers, and sparks where the sword drags
  const S0={wk:0};
  motes(M.root,22,(i,t,r,h)=>{if(h.still||h.act==='die')return;const q=fr(t*.6+i*.29),a=i*2.4,R=14+rnd(i)*12;r.x=Math.cos(a)*R*.6-4;r.y=Math.sin(a)*R;r.z=72+rnd(i+3)*52+q*34;r.s=(i%4?4.4:2.2)*(1-q)+.4;r.c=i%4?0x1c0c16:0xff5a20});
  motes(M.root,8,(i,t,r,h)=>{if(h.still||!M.tip||S0.wk<.3||h.act==='die')return;const q=fr(t*3+i*.13);r.x=M.tip.x-q*6;r.y=M.tip.y+(rnd(i)-.5)*6*q;r.z=1+q*6-q*q*6;r.s=1.6*(1-q)+.3;r.c=i%2?0xffd070:0xff8030});
  M.pose=(h,S)=>{const {t,tel,act,die}=S,ev=M.ev,fw=S.fin===0?S.fq:0,ft=S.fin===1?S.fq:0,ph=h.phase||0;S0.wk=S.wk;
    if(M.ce===undefined)M.ce=ev.ghoulCleave;if(ev.ghoulCleave!==M.ce){M.ce=ev.ghoulCleave;M.cn=(M.cn||0)+1}if(act==='ghoulHook'&&h.reach>0)M.rd=h.reach;
    // cleaves swing from alternate sides: a wind-up is on the side its swing starts from (dW), a swing keeps its wind-up's side (dS)
    const dW=((M.cn||0)+1)%2?1:-1,dS=(M.cn||0)%2?1:-1,cl=act==='ghoulCleave'?tel:0,ck=t-ev.ghoulCleave,sw=ck>=0&&ck<.55?clamp(ck/.2,0,1):-1,hk=act==='ghoulHook'?tel:0,hg=t-ev.ghoulHook,
      thr=hg>=0&&hg<.75?(hg<.15?hg/.15:hg<.3?1:1-(hg-.3)/.45):0,stk=ev.finEnd>0?clamp(1-(t-ev.finEnd)/1.1,0,1):0,fall=die>0?clamp(die/.7,0,1):0;
    M.cl+=((S.wk>.3||sw>=0?1:0)-M.cl)*S.ez(4);
    // stiff steps: a small bob, it barely sways; the body turns into a cleave
    I.position.z+=Math.abs(Math.sin(S.ph))*1.2*S.wk-3*S.sg;I.rotation.x+=Math.sin(S.ph)*.03*S.wk;
    I.rotation.z+=(sw>=0?lerp(.35,-.45,sw)*(1-clamp((ck-.2)/.35,0,1))*dS:.35*cl*dW)*.8;I.rotation.y+=.08*cl+.12*fw-.1*ft+.3*Math.min(1,stk*3);
    if(fall>0){I.position.z-=fall*fall*30;I.rotation.y+=fall*fall*.9;I.position.x+=fall*14}
    // plates break off when the phases start and stay gone; the core burns brighter
    const b1=ev.p1===null?-1:clamp((t-ev.p1)/1.2,0,1),b2=ev.molt===null?-1:clamp((t-ev.molt)/1.2,0,1);
    M.plates.forEach((q,i)=>{const [x,y,z]=q.userData.home,k=q.userData.ph===1?b1:b2,a=i*2.3+.5;q.position.set(x,y,z);q.rotation.set(0,0,0);q.scale.setScalar(1);q.visible=true;
      const fly=k>=0?k:die>0?clamp((die-.15)/.85,0,1)*.9:-1;if(fly>=0){q.position.x+=Math.cos(a)*fly*40+12*fly;q.position.y+=Math.sign(y||1)*fly*40;q.position.z+=fly*40-fly*fly*130;q.rotation.x=fly*6;q.rotation.y=fly*4;q.visible=k<1}});
    M.kmat.userData.flash.value=Math.max(S.hf,.08+ph*.18+.08*Math.sin(t*7)+fw*.5+ft*.6-fall*.3);M.core.scale.setScalar(1+.08*Math.sin(t*5)+ph*.12+fw*.2);
    // right arm and sword: held low across the body at rest as in its picture, dragged behind when it walks, raised and swung in
    // a cleave, overhead in its final attack
    const R=M.arm[0],Lf=M.arm[1];let hx=14,hy=22,hz=44,tx=28,ty=-56,tz=6;const set=(a,b,c,d,e,f,k)=>{if(k<=0)return;hx=lerp(hx,a,k);hy=lerp(hy,b,k);hz=lerp(hz,c,k);tx=lerp(tx,d,k);ty=lerp(ty,e,k);tz=lerp(tz,f,k)};
    set(2,26,44,-62,52,2,S.wk);
    const tw=dW*1.9;set(30*Math.cos(tw)-6,30*Math.sin(tw),100,Math.cos(tw)*42,Math.sin(tw)*70,165,cl);
    if(sw>=0){const th=lerp(dS*1.9,-dS*1.55,sw),back=clamp((ck-.25)/.3,0,1);set(30*Math.cos(th),30*Math.sin(th),66,118*Math.cos(th),118*Math.sin(th),56,1-back)}
    set(4,6,118,-10,10,210,fw);set(0,6,112,-64,8,184,ft);if(stk>0){const k=clamp((1-stk)/.15,0,1);set(lerp(0,36,k),6,lerp(112,42,k),lerp(-64,128,k),6,lerp(184,3,k),Math.min(1,stk*4))}
    // when it falls, the sword hand lands on the ground beside it and the blade lies flat on it
    set(14,26,30,60,44,0,S.sg);if(fall>0){const a=inner(M,56,30,6),ax=a.x,ay=a.y,az=a.z,b=inner(M,150,64,0);set(ax,ay,az,b.x,b.y,b.z,fall)}
    // the blade never goes into the ground except when it is driven in at the end of its final attack; M.tip is its real end
    reach(M,R.sh,R.el,24,22,hx,hy,hz,-.4,.6,-.5);if(!M.tip)M.tip=new Vector3();VG.set(tx-hx,ty-hy,tz-hz);aboveGround(M,M.sword,M.blade+2,stk>0?-8:-1,VG,M.tip);
    if(fall>0){VC.crossVectors(VG,VU).normalize();VU.lerp(VC,fall).normalize()}orient(M,M.sword,VG.x,VG.y,VG.z,VU.x,VU.y,VU.z);
    // left arm and hook: hanging, whirled to throw, flying out to the one it hooks; on the grip in its final attack
    const two=Math.max(fw,ft,Math.min(1,stk*4));let lx=10,ly=-28,lz=48;const lset=(a,b,c,k)=>{if(k<=0)return;lx=lerp(lx,a,k);ly=lerp(ly,b,k);lz=lerp(lz,c,k)};
    lset(6,-34,88,hk);lset(40,-12,72,thr);lset(hx,hy-7,hz-8,two);lset(20,-36,24,S.sg);if(fall>0){const a=inner(M,50,-34,6);lset(a.x,a.y,a.z,fall)}reach(M,Lf.sh,Lf.el,24,22,lx,ly,lz,-.4,-.6,-.5);
    const hand=where(M,Lf.hd,6,0,0);H0.copy(hand);let px=hand.x,py=hand.y,pz=hand.z-14;
    if(hk>0){const a=t*(8+10*hk);px=hand.x+Math.cos(a)*16*hk;py=hand.y-4*hk;pz=hand.z+Math.sin(a)*16*hk-14*(1-hk)}
    if(thr>0){const D=clamp(M.rd||300,60,600);px=lerp(px,D,thr);py=lerp(py,0,thr);pz=lerp(pz,34,thr)}
    if(two>0){px=lerp(px,hand.x,two);py=lerp(py,hand.y,two);pz=lerp(pz,hand.z-6,two)}
    H1.set(px,py,pz);place(M,M.hook,px,py,pz+3);M.hook.rotation.set(0,0,thr>0?-Math.PI/2:0);
    stepLegs(M,S,()=>fall>0?{out:fall*14,up:fall*12}:{out:S.sg*3})}}

/* ---------- 8. Cyber Dread: a hovering machine, as in its picture: a skull head with one red lens, a second lens on its shoulder,
   cables looping over it and hanging under it, a ribbed body ending in a tail and two arms with pincer claws. Pods on its back
   open for missiles; overheated, its vents glow. It plugs its tail into the ground in its final attack; the tail comes off when
   the rules cut it (tailCut) ---------- */
const CD={blk:0x140c18,dk:0x22182a,metal:0x3a3046,metal2:0x564e62,light:0x7a7486,hi:0xb2a6ae,cable:0x7a2a38,cable2:0xb24e50,red:0xff3a3a,red2:0xff8a6a,claw:0xa44c4c,claw2:0xc87068,clawdk:0x6a2c34};
function dread(M){const {p,g,blob,relief,chain,piece,motes,glow}=M.J,I=M.inner;M.H=118;M.stride=46;
  const b=g(I,0,0,74);M.body=b;
  // cables first (their colours change when its lights go out): loops rising over its back, cords hanging under it
  M.lit=0;for(let i=0;i<12;i++){const top=i<6,c={x:top?-8+rnd(i)*10:-4+rnd(i)*8,y:(rnd(i+5)-.5)*(top?40:26),z:top?12:-24,ph:rnd(i+9)*TAU,red:i%2===0};
    chain(b,{n:top?8:6,x:c.x,y:c.y,z:c.z,col:k=>c.red?(k%3?CD.cable:CD.cable2):(k%2?CD.blk:CD.dk),link:(k,t,r)=>{const j=Math.sin(Math.floor(t*6)/6*3+c.ph)*.05;
      if(top){r.p=-1.35+k*.38+j;r.yw=Math.PI+c.y*.02;r.l=6.4}else{r.p=Math.PI/2-.15+Math.sin(t*2+c.ph-k)*.12;r.yw=c.y>0?Math.PI/2+.7:-Math.PI/2-.7;r.l=5.6}r.w=r.th=2.3-k*.12}})}
  M.cables=M.pieces.reduce((s,q)=>s+q.n,0);
  // shoulders and chest, then the ribs
  blob(b,-4,4,6,14,24,12,u=>u>.4?CD.metal2:u>-.3?CD.metal:CD.dk);p(b,26,6,4,CD.light,-6,2,17.5);
  blob(b,0,0,-17,10,14,15,u=>u>.5?CD.metal:CD.dk);
  for(let i=0;i<5;i++){const z=-7-i*5.6,w=13-i*1.6,x=8.6-i*.9;p(b,2.2,w,2,CD.cable2,x,0,z);for(const s of[1,-1])p(b,2,6,2,CD.cable,x-2.6,s*(w/2+2),z+.6,0,0,0,s*.7)}
  // the skull head from its picture, left of the chest; its lens and the shoulder pod's lens can blaze
  const head=g(b,8,-11,18);M.head=head;blob(head,-5,0,0,10,12,14,u=>u>.3?CD.metal2:CD.metal);const fc=relief(head,BOSS_FACES['Cyber Dread'],{x:-2,z:0,A:11});
  const la=fc.at(13,17),ln=g(head,la.x+.4,la.y,la.z);p(ln,1.4,4.6,4.6,CD.red,0,0,0,1);p(ln,1,2,2,0xffd8c8,.5,.6,.6,1);M.lens=ln;
  const sp=g(b,2,22,20);blob(sp,0,0,0,11,11,11,u=>u>.3?CD.light:CD.metal2);p(sp,2,9,9,CD.blk,10.2,0,0);p(sp,8,3,3,CD.light,3,4,10);p(sp,3,12,2,CD.metal,9,0,-6.4);
  const l2=g(sp,11.4,0,0);p(l2,1.6,6,6,CD.red,0,0,0,1);p(l2,1,2.4,2.4,0xffd8c8,.4,.8,.8,1);M.lmat=glow(ln,l2);
  // arms with pincer claws
  M.arm=[1,-1].map(s=>{const sh=g(b,0,s*22,4),el=g(sh,26,0,0),cw=g(el,30,0,0);
    p(sh,13,13,13,CD.metal2,0,0,0);p(sh,26,10,10,CD.metal,13,0,0);p(sh,18,3,3,CD.light,13,0,5.6);p(sh,8,11,11,CD.metal2,25,0,0);
    p(el,30,8.6,8.6,CD.metal,15,0,0);p(el,18,3,3,CD.hi,12,0,5);p(el,24,2.4,2.4,CD.cable2,16,s*5,1);p(el,9,10,10,CD.metal2,2,0,0);
    p(cw,12,16,13,CD.claw,5,0,0);p(cw,7,17,4,CD.clawdk,6,0,7);
    const f=[1,-1].map(u=>{const q=g(cw,10,0,u*4.6);p(q,16,8,7,CD.claw,8,0,0);p(q,13,7,6,CD.claw2,19,0,-u*3.6,0,0,u*.55,0);p(q,9,5,4.4,CD.clawdk,27,0,-u*9,0,0,u*1.15,0);q.userData.u=u;return q});return{sh,el,cw,f,s}});
  // missile pods with lids, and vents that glow when it overheats
  M.pods=[1,-1].map(s=>{const q=g(b,-13,s*10,15);p(q,14,9,7,CD.metal2,0,0,0);for(let i=0;i<3;i++)p(q,2,2.4,2.4,CD.red,-5+i*5,0,3.8,1);const lid=g(q,7,0,3.6);p(lid,14,9.4,1.6,CD.light,-7,0,.8);return{q,lid,s}});
  const vt=g(b,-17,0,0);for(let i=0;i<3;i++)p(vt,2,16,2,CD.red2,-1,0,-4+i*4,1);M.vent=vt;M.tmat=glow(vt);
  /* the tail: segments from under its ribs, posed here; a plug at the tip */
  const TL=12,TS=[];for(let k=0;k<TL;k++)TS.push({x:0,y:0,z:0,p:0,yw:0,l:6.6,w:4});M.ts=TS;
  piece(b,TL,k=>k===TL-1?CD.red:k%2?CD.metal2:CD.metal,(k,t,Q)=>{const s=TS[k];Q.position.set(s.x,s.y,s.z);Q.rotation.set(0,s.p,s.yw);Q.scale.set(Math.max(1e-3,s.l*1.1),Math.max(1e-3,s.w),Math.max(1e-3,s.w))});
  motes(M.root,24,(i,t,r,h)=>{if(h.still)return;
    if(i<8){if(!(h.over||M.lit>.1)||h.act==='die')return;const q=fr(t*1.4+i/8);r.x=-24-q*10;r.y=(i-3.5)*3;r.z=74+q*30;r.s=(i%2?2.6:1.6)*(1-q)+.3;r.c=M.lit>.1?0xff3a3a:i%2?0xff8a40:0x8a8494;return}
    if(i<14){const k=(t-M.ev.missileLock)/.7;if(k<0||k>=1)return;const j=i-8,s=j%2?1:-1;r.x=-12+k*60;r.y=s*(10+k*20*(j>>1));r.z=94+k*80-k*k*40;r.s=3*(1-k*.5);r.c=j%3?0xff6a40:0xffe0a0;return}
    if(M.cutT===undefined||h.act==='die')return;const q=fr(t*2+i*.3),e=M.ts[2];r.x=e.x-q*4;r.y=e.y+(rnd(i)-.5)*8;r.z=74+e.z+q*8-q*q*16;r.s=1.8*(1-q)+.3;r.c=i%2?0xffd070:0x9fe8ff});
  M.pose=(h,S)=>{const {t,tel,act,die}=S,ev=M.ev,fw=S.fin===0?S.fq:0,ft=S.fin===1?S.fq:0,hot=h.over?1:0,fall=die>0?clamp(die/.6,0,1):0;
    const gd=act==='cyberGrid'?tel:0,gk=clamp(1-(t-ev.cyberGrid)/.35,0,1),ml=act==='missileLock'?tel:0,fire=clamp(1-(t-ev.missileLock)/.4,0,1),sl=act==='slam'?tel:0,crash=clamp(1-(t-ev.slam)/.4,0,1);
    M.lit+=((S.fin>=0?Math.min(1,S.fin===1?1:S.fq*1.6):0)-M.lit)*S.ez(4);
    // it hovers in jerks: the bob holds and snaps, it lurches forward step by step, the head twitches to new places
    const st=TAU/6,u=fr(S.ph/st);S.ph=(Math.floor(S.ph/st)+Math.min(1,u*(hot?3.4:2.5)))*st;
    I.position.z+=Math.sin(Math.floor(t*6)/6*2.3)*2.6+6*gd-4*ml-12*M.lit+6*sl-8*crash-8*S.sg-fall*fall*58;I.rotation.y+=-.08*gd+.1*ml-.25*sl+.22*crash+.12*M.lit+.15*S.sg+fall*.5;
    const jt=Math.floor(t*(hot?2.6:1.5)),tw=fall>0?0:1-Math.max(gd,ml,M.lit);M.head.rotation.set((rnd(jt+3)-.5)*.25*tw+Math.sin(t*40)*.03*S.sg,(rnd(jt+7)-.5)*.3*tw+.3*S.sg+.3*fall,(rnd(jt)-.5)*.6*tw+Math.sin(t*6)*.5*gd);
    M.lmat.userData.flash.value=Math.max(S.hf,.2+.6*gd+.5*gk+.4*ml+M.lit*.6+ft*.4+.2*Math.sin(t*9)-fall);M.lens.scale.setScalar(1+.3*gd+.4*M.lit+.3*ft);
    M.tmat.userData.flash.value=Math.max(S.hf,hot*(.35+.3*Math.sin(t*12)));
    M.pods.forEach(o=>{o.lid.rotation.y=Math.max(ml*1.25,fire*1.25)*(1-fall)});
    // its cables glow red when its lights go out
    if(M.pm&&Math.abs(M.lit-(M.lc||0))>.04){M.lc=M.lit;let j=0;for(const q of M.pieces){if(j>=M.cables)break;for(let k=0;k<q.n;k++,j++){const base=q.col(k);C.setHex(base);if(base===CD.cable||base===CD.cable2)C.lerp(CC.setHex(CD.red),M.lit*.85);M.pm.setColorAt(j,C)}}M.pm.instanceColor.needsUpdate=true}
    // claws held out at its sides, one lower as in its picture, pulling it along in turns, planted for the grid, raised to slam
    for(const a of M.arm){const s=a.s,w=S.ph+(s>0?Math.PI:0);let tx=s>0?20:26,ty=s>0?46:-48,tz=s>0?46:60;const set=(x,y,z,k)=>{if(k<=0)return;tx=lerp(tx,x,k);ty=lerp(ty,y,k);tz=lerp(tz,z,k)};
      set(30+Math.sin(w)*12,s*44,42+Math.max(0,Math.cos(w))*14,S.wk);set(46,s*42,0,gd);set(24,s*34,72,ml);set(24,s*26,104,sl);set(58,s*16,0,crash);set(40,s*52,-4,M.lit);set(26,s*40,22,S.sg);set(40,s*50,-10,fall);
      reach(M,a.sh,a.el,26,30,tx,ty,tz,.2,s*.9,.6);const dn=Math.max(gd,crash,M.lit,fall)*.9;orient(M,a.cw,1-dn*.6,s*.18,-.3-dn,0,0,1);const open=Math.max(.2+.15*Math.sin(t*3+s),sl*.9,M.lit*.6,S.sg*.7,fall*.8,ml*.5)*(1-crash*.8);a.f.forEach(q=>{q.rotation.y=-q.userData.u*open*.6})}
    // the tail: hanging and trailing on the ground, plugged into it in its final attack, cut off when the rules say so
    if(!h.tailCut)M.cutT=undefined;else if(M.cutT===undefined){M.cutT=t;M.cutAt=M.ts.map(s=>({x:s.x,y:s.y,z:s.z,yw:s.yw}))}
    const gz=-(74+I.position.z),cut=M.cutT===undefined?-1:t-M.cutT;let x=-2,y=0,z=-32;
    for(let k=0;k<M.ts.length;k++){const s=M.ts[k],sway=Math.sin(Math.floor(t*5)/5*1.6-k*.5)*.18*(1-M.lit),L=6.6-k*.12;let pp=lerp(1.25-k*.1+Math.sin(t*1.7-k*.4)*.05,-.45+k*.22,M.lit),yw=Math.PI+sway;
      if(fall>0)yw+=fall*.4*Math.sin(k);const lim=k<M.ts.length-2||M.lit<.5?gz+1.6:-1e9;if(z-Math.sin(pp)*L<lim)pp=Math.asin(clamp((z-lim)/L,-1,1));
      const cp=Math.cos(pp);s.p=pp;s.yw=yw;s.l=L;s.w=4.6-k*.2;s.x=x+cp*Math.cos(yw)*L/2;s.y=y+cp*Math.sin(yw)*L/2;s.z=z-Math.sin(pp)*L/2;x+=cp*Math.cos(yw)*L;y+=cp*Math.sin(yw)*L;z-=Math.sin(pp)*L;
      if(cut>=0&&k>=3){const o=M.cutAt[k],f=clamp(cut/.5,0,1),sh=1-clamp((cut-3)/.6,0,1);s.x=o.x-f*8;s.y=o.y+f*(k-3)*1.2;s.z=lerp(o.z,gz+2,f*f);s.p=lerp(s.p,0,f);s.yw=o.yw;s.w*=sh;s.l*=sh}}}}

/* ---------- 9. Void Weaver: a tall alien in a starry robe with a high collar, four arms with long fingers and a floating star.
   The arms string its threads and shape its orbs; the star grows and collapses in its final attack ---------- */
const VW={dk:0x1e1238,skin:0x6a4ca0,skin2:0x8a66c2,skin3:0xaa88dc,robe:0x2e1a56,robe2:0x40266e,robe3:0x56308a,blue:0x50568e,blue2:0x767eba,pink:0xd060d8,pink2:0xf2a6f2,star:0xfcecff,gem:0xff6ee0};
function weaver(M){const {p,g,blob,relief,chain,piece,motes,glow}=M.J,I=M.inner;M.H=146;M.stride=80;
  const tor=g(I,0,0,92);M.body=tor;blob(tor,0,0,8,9,15,14,u=>u>.2?VW.robe2:VW.robe);
  // the robe: tall and straight, widening to a torn blue hem, in panels that run down without steps, with stars that glow
  const rings=[],n=10,hg=8.6;let q=g(tor,0,0,-4);for(let i=0;i<n;i++){rings.push(q);if(i<n-1)q=g(q,0,0,-hg)}M.rings=rings;
  const RD=i=>{const u=i/(n-1);return{d:lerp(18,34,u),w:lerp(28,58,u*.8+u*u*.2),x:-u*6}};
  const on=cone(p,rings,RD,hg,18,(i,j)=>i/(n-1)>.62?(j%2?VW.blue:VW.blue2):j%4===1?VW.robe3:j%2?VW.robe2:VW.robe);p(rings[0],16,26,6,VW.robe,0,0,-3);
  for(let i=0;i<n;i++){for(let j=0;j<4;j++){const s=rnd(i*5+j+3)<.6,e=on(i,(rnd(i*7+j)-.5)*2.6,rnd(i*3+j+9),3.4);p(rings[i],1.2,s?1.6:2.4,s?1.6:2.4,s?VW.star:VW.pink2,e.x,e.y,e.z,1,...e.r)}
    if(i%3===1){const e=on(i,(rnd(i)-.5)*.8,.6,3.4);p(rings[i],.8,RD(i).w*.3,1.4,VW.pink,e.x,e.y,e.z,1,...e.r)}}
  for(let i=0;i<14;i++){const a=i/14*TAU,ph=rnd(i+60)*TAU,e=on(n-1,a,1,1.2);chain(rings[n-1],{n:3,x:e.x,y:e.y,z:e.z,col:k=>(i+k)%2?VW.blue:VW.blue2,link:(k,t,r)=>{r.p=Math.PI/2-.2-(M.flow||0)*.25+Math.sin(t*2.2-k+ph)*.14;r.yw=a;r.l=4.4;r.w=5-k*.9;r.th=1.3}})}
  const gm=g(tor,9.6,0,12);p(gm,1.6,6,6,VW.gem,0,0,0,1,Math.PI/4,0,0);p(gm,1,3,3,0xffffff,.5,0,0,1,Math.PI/4,0,0);M.gem=gm;M.gmat=glow(gm);
  // the high collar rising behind its head, blue along its edges
  p(tor,5,34,40,VW.robe2,-9,0,40);p(tor,2.4,38,4,VW.blue2,-6.6,0,60);
  for(const s of[1,-1]){p(tor,18,5,34,VW.robe3,-2,s*17,38,0,0,0,s*.25);p(tor,18,2.4,3,VW.blue2,-2,s*19.4,56,0,0,0,s*.25);p(tor,3,6,30,VW.blue2,7,s*15,34,0,0,0,s*.25)}
  p(tor,6,6,10,VW.skin,0,0,30);
  const head=g(tor,1,0,42);M.head=head;blob(head,-4,0,0,10,11,14,u=>u>.3?VW.skin2:VW.skin);blob(head,-6,0,9,9,10,8,VW.skin2);relief(head,BOSS_FACES['Void Weaver'],{x:-2,z:1,A:10});
  /* four arms; the long fingers are pieces so they can spread, pluck and curl */
  const arm=(s,up)=>{const l1=up?22:20,l2=up?22:20,sh=g(tor,0,s*(up?15:12),up?26:10),el=g(sh,l1,0,0),hd=g(el,l2,0,0);
    p(sh,l1,5,5,VW.skin,l1/2,0,0);p(sh,l1*.8,8,8,VW.robe2,l1*.4,0,0);p(sh,4,10,10,VW.blue,l1*.85,0,0);p(el,l2,4.2,4.2,VW.skin2,l2/2,0,0);p(hd,5,6,2.4,VW.skin2,2,0,0);
    const a={sh,el,hd,s,up,l1,l2,spread:.4,curl:.2,pluck:0};
    piece(hd,8,VW.skin3,(i,t,Q)=>{const f=i>>1,sg=i&1,sp=(f-1.5)*.3*(1+a.spread)+Math.sin(t*3+f+s)*.05,c1=a.curl*.6+Math.sin(t*4+f*1.3)*a.pluck,c2=a.curl*1.1,L0=5.4,L1=4.6,by=(f-1.5)*1.5;
      const dx=Math.cos(c1)*Math.cos(sp),dy=Math.cos(c1)*Math.sin(sp),dz=-Math.sin(c1);
      if(!sg){Q.position.set(4+dx*L0/2,by+dy*L0/2,dz*L0/2);Q.rotation.set(0,c1,sp);Q.scale.set(L0,1.2,1.2)}
      else{const p2=c1+c2,ex=Math.cos(p2)*Math.cos(sp),ey=Math.cos(p2)*Math.sin(sp),ez=-Math.sin(p2);Q.position.set(4+dx*L0+ex*L1/2,by+dy*L0+ey*L1/2,dz*L0+ez*L1/2);Q.rotation.set(0,p2,sp);Q.scale.set(L1,1.1,1.1)}});
    return a};
  M.arm=[arm(1,1),arm(-1,1),arm(1,0),arm(-1,0)];
  // the floating star: two crossed four-pointed stars
  const st=g(I,10,44,138);M.star=st;p(st,4.4,4.4,4.4,VW.star,0,0,0,1);for(const [x,y,z] of [[0,1,0],[0,-1,0],[0,0,1],[0,0,-1],[1,0,0],[-1,0,0]])p(st,x?12:1.8,y?12:1.8,z?12:1.8,VW.pink2,x*6,y*6,z*6,1);
  for(const [y,z] of [[1,1],[1,-1],[-1,1],[-1,-1]])p(st,1.3,1.4,1.4,VW.star,0,y*3.6,z*3.6,1);M.smat=glow(st);
  M.orbAt=new Vector3();
  motes(M.root,26,(i,t,r,h)=>{if(h.still||h.act==='die')return;
    if(i<10){const a=t*2.2+i/10*TAU,o=M.star.position,s=M.star.scale.x,R=(9+3*Math.sin(t*3+i))*s;r.x=o.x+Math.cos(a)*R*.5;r.y=o.y+Math.sin(a)*R;r.z=o.z+Math.sin(a*2)*4*s;r.s=(i%3?1.2:2)*Math.min(2,s);r.c=i%2?0xfce8ff:0xf090f0;return}
    if(i<18){const q=fr(t*.4+i*.21);r.x=(rnd(i)-.3)*30;r.y=(rnd(i+5)-.5)*60;r.z=10+q*120;r.s=1.6*(1-q)+.3;r.c=i%2?0xf2a6f2:0xb8a0ff;return}
    const k=M.orbK||0;if(k<=0)return;const j=i-18,a=t*5+j/8*TAU,o=M.orbAt;r.x=o.x+Math.cos(a)*4*k;r.y=o.y+Math.sin(a)*4*k;r.z=o.z+Math.sin(a*1.5)*3*k;r.s=(j%2?5:3)*k;r.c=j%2?0x2a0a48:0xd060ff});
  M.pose=(h,S)=>{const {t,tel,act,die}=S,ev=M.ev,fw=S.fin===0?S.fq:0,ft=S.fin===1?S.fq:0,ph=h.phase||0,fall=die>0?clamp(die/.8,0,1):0;M.op=(M.op||0)+(((h.open||0)>0?1:0)-(M.op||0))*S.ez(6);const op=M.op;
    const th=act==='threadCut'?tel:0,snap=clamp(1-(t-ev.threadCut)/.3,0,1),orb=act==='voidOrb'?tel:0,go=clamp(1-(t-ev.voidOrb)/.3,0,1),sl=act==='slam'?tel:0,crash=clamp(1-(t-ev.slam)/.4,0,1),
      col=S.fin===1?ft:0,burst=ev.finEnd>0?clamp(1-(t-ev.finEnd)/.5,0,1):0;
    // it glides: a slow bob, the robe trailing, crumpling when it dies
    I.position.z+=4+Math.sin(t*1.1)*2.5+fw*6-fall*fall*40;M.flow=(M.flow||0)+((S.wk*.8+fw*.5+ft+op*.4)-(M.flow||0))*S.ez(4);
    M.rings.forEach((c,i)=>{c.rotation.y=M.flow*.025+Math.sin(t*1.3-i*.5)*(.008+.012*M.flow)+fall*.06;c.rotation.x=Math.sin(t*.9-i*.4)*.012;c.scale.z=i?1:1-fall*.55});
    M.head.rotation.set(Math.sin(t*.7)*.06,-.06-.4*op+.12*S.sg+.35*fall-.15*fw,Math.sin(t*.5)*.1);
    M.gmat.userData.flash.value=Math.max(S.hf,.2+.2*Math.sin(t*3)+ph*.15+fw*.5);
    // arms: out to the sides with the upper hands raised, spread to string threads, the lower pair shaping an orb, all raised to the star
    const T={1:[[12,44,108],[16,34,58]],'-1':[[12,-50,104],[18,-44,72]]};
    for(const a of M.arm){const s=a.s,b0=T[s][a.up?0:1];let tx=b0[0],ty=b0[1],tz=b0[2]+Math.sin(t*1.2+s+(a.up?0:2))*3;const set=(x,y,z,k)=>{if(k<=0)return;tx=lerp(tx,x,k);ty=lerp(ty,y,k);tz=lerp(tz,z,k)};
      a.spread=.4;a.curl=.2;a.pluck=0;
      if(a.up){set(6,s*64,122,th);set(30,s*8,96,snap);set(6,s*44,124,orb);set(0,s*20,172,sl);set(40,s*16,40,crash);set(-2,s*40,176,fw);set(8,s*14,172,col);set(0,s*46,80,op);set(10,s*40,64,S.sg);set(10,s*34,30,fall)}
      else{set(10,s*62,72,th);set(30,s*9,84,snap);set(26,s*7,84,orb);set(42,s*6,86,go);set(6,s*30,150,sl);set(30,s*22,30,crash);set(4,s*52,142,fw);set(10,s*18,150,col);set(6,s*30,40,op);set(14,s*30,36,S.sg);set(12,s*30,18,fall)}
      if(th>0){a.spread=1.2;a.pluck=.25*th}if(orb>0)a.curl=lerp(a.curl,.9,orb);if(fw>0||col>0){a.spread=1.4;a.curl=.1}if(op>0||fall>0)a.curl=lerp(a.curl,1.1,Math.max(op,fall));
      reach(M,a.sh,a.el,a.l1,a.l2,tx,ty,tz,-.5,s*.4,a.up?.6:-.6);a.hd.rotation.y=a.up?-1.1+.6*Math.max(th,snap,crash,op,fall):-.2+.2*Math.sin(t*1.4+s)}
    // the orb forms between the lower hands
    M.orbK=orb>0?orb:go*.6;if(M.orbK>0){VB.copy(where(M,M.arm[2].hd,4,0,0));M.orbAt.copy(where(M,M.arm[3].hd,4,0,0)).add(VB).multiplyScalar(.5);I.updateMatrix();M.orbAt.applyMatrix4(I.matrix);M.orbAt.x+=go*40}
    // the star: by its upper hand, larger in its last phase; rises and grows in its final attack, then collapses
    const up=Math.max(fw,col),sc=(1+ph*.35)*(1+fw*1.6)*(col>0?lerp(2.6,.35,col):1)*(1+burst*2.2)*(1-fall*.7)*(1-op*.3);
    M.star.position.set(lerp(10,0,up),lerp(44,0,up),lerp(138+Math.sin(t*1.6)*4,208,up)-fall*fall*130-op*16);
    M.star.rotation.set(t*.7,0,t*(.9+ph*.6));M.star.scale.setScalar(Math.max(.05,sc));M.smat.userData.flash.value=Math.max(S.hf,.3+.3*Math.sin(t*4)+ph*.2+fw*.4+burst*.6-op*.3)}}

/* ---------- 10. Nameless King: a faceless shadow in a pale crown, two giant raised arms with long claws, horned shoulders and a
   starry cloak of eyes that open; the cloak spreads over the ground in his final attack ---------- */
const NK={blk:0x0e0a1c,dk:0x120e26,navy:0x181232,navy2:0x221a48,blue:0x2e306c,blue2:0x4a56a8,purple:0x4c2670,violet:0x6c4ca4,crown:0xbaa2ba,crown2:0xdecad6,crown3:0x8a7090,gem:0xa040e0,gem2:0xe070ff,eye:0xe83a52,eye2:0xff9040,eyeP:0xb850f0,pupil:0x120408,lid:0x2a2252,star:0xeae2ff,claw:0x2a2250};
/* the eyes on his cloak, from the picture: across (y) and height (z) */
const NK_EYES=[[19,120],[-9.5,118],[5,107],[14,102],[-9.5,104],[-18,98],[12,91],[-5,93],[-11.5,85],[9,82],[-22,125],[29,74],[-32,68],[39,95],[0,70],[-40,78]];
function king(M){const {p,g,blob,prism,piece,motes,glow}=M.J,I=M.inner;M.H=170;M.stride=96;
  const tor=g(I,0,0,124);M.body=tor;blob(tor,-2,0,0,12,22,12,NK.dk);
  // the cloak: rings to the ground, trailing back, in folds that run down without steps; stars, a ragged hem
  const rings=[],n=11,hg=11.6;let q=g(tor,0,0,4);for(let i=0;i<n;i++){rings.push(q);if(i<n-1)q=g(q,0,0,-hg)}M.rings=rings;
  const RD=i=>{const u=i/(n-1);return{d:lerp(30,76,Math.pow(u,1.3)),w:lerp(52,150,Math.pow(u,1.15)),x:-u*18}};
  const on=cone(p,rings,RD,hg,22,(i,j)=>j%5===2?NK.purple:j%2?NK.navy2:NK.navy);p(rings[0],26,46,6,NK.navy,0,0,-3);
  for(let i=0;i<n;i++)for(let j=0;j<6;j++){const e=on(i,(rnd(i*9+j)-.5)*TAU,rnd(i*4+j+2),3.8);p(rings[i],1,1.3,1.3,j%3?NK.star:NK.blue2,e.x,e.y,e.z,1,...e.r)}
  for(let j=0;j<14;j++){const e=on(n-1,j/14*TAU,1,1);p(rings[n-1],7,9,4,j%2?NK.blue:NK.navy2,e.x,e.y,e.z-1.4,0,...e.r)}
  // eyes on the cloak: an iris with a slit and a purple rim, on the folds; their lids are pieces that open
  const E=NK_EYES.map(([y,z],i)=>{let ri=0;while(ri<n-1&&128-ri*hg-hg>z)ri++;const f=clamp((128-ri*hg-z)/hg,0,1),A=RD(ri),B=RD(Math.min(n-1,ri+1)),a=Math.asin(clamp(y/(lerp(A.w,B.w,f)/2),-.95,.95)),
    c=i%5===3?NK.eyeP:i%3===1?NK.eye2:NK.eye,R=on(ri,a,f,2.8),Ir=on(ri,a,f,3.3),Pu=on(ri,a,f,3.7),L=on(ri,a,f,4.4);
    p(rings[ri],.8,12,7.6,NK.purple,R.x,R.y,R.z,0,...R.r);p(rings[ri],1.2,10,5.4,c,Ir.x,Ir.y,Ir.z,1,...Ir.r);p(rings[ri],.6,5,3.6,c===NK.eyeP?0xe8a0ff:NK.eye2,Ir.x+.3,Ir.y,Ir.z,1,...Ir.r);p(rings[ri],1.4,1,4.6,NK.pupil,Pu.x,Pu.y,Pu.z,0,...Pu.r);
    return{pa:rings[ri],x:L.x,y:L.y,z:L.z,r:L.r,ux:-Math.sin(L.ph)*Math.cos(L.na),uy:-Math.sin(L.ph)*Math.sin(L.na),uz:Math.cos(L.ph),o:0,i}});M.eyes=E;
  const byRing=new Map();for(const e of E){if(!byRing.has(e.pa))byRing.set(e.pa,[]);byRing.get(e.pa).push(e)}
  byRing.forEach((L,pa)=>piece(pa,L.length,NK.lid,(i,t,Q)=>{const e=L[i],sh=1-e.o,k=3.6-3.6*sh;Q.position.set(e.x+e.ux*k,e.y+e.uy*k,e.z+e.uz*k);Q.rotation.set(e.r[0],e.r[1],e.r[2]);Q.scale.set(1.6,11.6,.6+7.4*sh)}));
  // the hood: a faceless dark with one glint, under a pale crown of spikes and purple gems
  const hood=g(tor,2,0,16);M.head=hood;blob(hood,-3,0,0,11,12,14,u=>u>.5?NK.navy2:NK.navy);prism(hood,-6,0,10,12,9,[NK.navy,NK.navy2,NK.navy2],0,-.5);p(hood,4,14,18,NK.blk,6,0,-1);
  p(hood,1.2,2,2,NK.star,8.3,0,4,1);p(hood,.8,4.4,.8,NK.star,8.3,0,4,1);p(hood,.8,.8,4.4,NK.star,8.3,0,4,1);
  const cr=g(hood,-1,0,12);M.crown=cr;p(cr,17,19,3.4,NK.crown3,0,0,0);p(cr,16,18,1.4,NK.crown,0,0,2.2);
  for(let k=0;k<9;k++){const a=k/9*TAU,L=a<.2||a>TAU-.2?22:Math.abs(Math.sin(a/2))>.8?10:15;prism(cr,Math.cos(a)*7.4,Math.sin(a)*8.4,1.5,L,3,[NK.crown3,NK.crown,NK.crown2,NK.crown2],-Math.sin(a)*.22,Math.cos(a)*.18,false)}
  for(const [y,z,c] of [[0,5,NK.gem2],[4.6,3.4,NK.gem],[-4.6,3.4,NK.gem]])p(cr,2,2.8,2.8,c,8.4,y,z,1,Math.PI/4,0,0);M.cmat=glow(cr);
  for(const s of[1,-1]){const q=g(tor,-2,s*20,8);blob(q,0,0,0,10,10,8,NK.navy2);for(let i=0;i<4;i++)prism(q,-2+i*1.5,s*(4+i*3),4,14+i*4-(i===3?6:0),4.4,[NK.navy2,NK.blue,NK.blue2,NK.violet],-s*(.5+i*.25),-.25,false)}
  /* giant arms; the long claws are pieces that curl */
  M.arm=[1,-1].map(s=>{const sh=g(tor,-2,s*24,6),el=g(sh,38,0,0),hd=g(el,40,0,0);p(sh,38,11,11,NK.dk,19,0,0);p(sh,30,6,4,NK.navy2,17,0,5.4);p(el,40,9,9,NK.blk,20,0,0);p(el,24,5,3,NK.navy,22,0,4.6);p(hd,10,16,6,NK.dk,4,0,0);
    const a={sh,el,hd,s,curl:.3};piece(hd,10,k=>k%2?NK.claw:NK.blk,(i,t,Q)=>{const f=i>>1,sg=i&1,sp=(f-2)*.3+Math.sin(t*.8+f)*.04,c1=a.curl*.7+(f===0||f===4?.2:0),c2=a.curl*1.2,L0=16,L1=14,by=(f-2)*3;
      const dx=Math.cos(c1)*Math.cos(sp),dy=Math.cos(c1)*Math.sin(sp),dz=-Math.sin(c1);
      if(!sg){Q.position.set(6+dx*L0/2,by+dy*L0/2,dz*L0/2);Q.rotation.set(0,c1,sp);Q.scale.set(L0,3,3)}
      else{const p2=c1+c2,ex=Math.cos(p2)*Math.cos(sp),ey=Math.cos(p2)*Math.sin(sp),ez=-Math.sin(p2);Q.position.set(6+dx*L0+ex*L1/2,by+dy*L0+ey*L1/2,dz*L0+ez*L1/2);Q.rotation.set(0,p2,sp);Q.scale.set(L1,2.2,2.2)}});return a});
  motes(M.root,22,(i,t,r,h)=>{if(h.still||h.act==='die')return;if(i<14){const q=fr(t*.3+i*.31),a=i*2.4;r.x=Math.cos(a)*50*(1+q*.4)-14;r.y=Math.sin(a)*70*(1+q*.4);r.z=4+q*60;r.s=(5+i%3*2)*(1-q)+.4;r.c=i%3?0x2a1a4a:0x4a2a7a;return}
    const j=i-14,a=j*.8+t*.2;r.x=Math.cos(a)*30-10;r.y=Math.sin(a)*50;r.z=30+j*10+Math.sin(t*2+j)*3;r.s=Math.sin(t*3+j*2)>.6?1.6:.4;r.c=0xeae2ff});
  M.pose=(h,S)=>{const {t,tel,act,die}=S,ev=M.ev,fw=S.fin===0?S.fq:0,ft=S.fin===1?S.fq:0,fall=die>0?clamp(die/.85,0,1):0;
    const am=act==='aim'?tel:0,ch=act==='charge'?1:0,nv=act==='nova'?tel:0,nk=clamp(1-(t-ev.nova)/.4,0,1),call=act==='call'?1:0,sl=act==='slam'?tel:0,crash=clamp(1-(t-ev.slam)/.45,0,1);
    I.position.z+=Math.sin(t*.8)*2;I.rotation.y+=.12*am+.2*ch-.06*nv+.1*crash;M.body.position.z=124-fall*fall*70;
    M.spr=(M.spr||0)+((Math.max(fw,ft*.9,nv*.4,nk*.5,crash*.3))-(M.spr||0))*S.ez(3);M.flow=(M.flow||0)+((S.wk*.6+ch)-(M.flow||0))*S.ez(4);
    // the rings are nested, so each spreads by its share and only the top one squashes
    const kk=i=>1+M.spr*(i/(M.rings.length-1))**2*1.6;M.rings.forEach((c,i)=>{const k=kk(i)/(i?kk(i-1):1);c.rotation.y=Math.sin(t*.9-i*.5)*.008+M.flow*.03;c.rotation.x=Math.sin(t*.7-i*.4)*.008;c.scale.set(k,k,i?1:1-fall*.5)});
    // eyes: a few watch and blink; more open in his attacks, every one in his final attack; they shut one by one as he dies
    M.awake=(M.awake||0)+((Math.max(nv,nk,call*.8,am*.6,ch*.5,crash*.5,S.fin===1?1:fw*1.1,S.sg*.15))-(M.awake||0))*S.ez(4);
    for(const e of M.eyes){const own=(e.i%2===0||fr(t*.07+e.i*.37)<.2)?1:0,bl=fr(t*.23+e.i*.61)<.04,want=die>0?(fall<e.i/16?own:0):Math.max(own,M.awake*16>e.i+.5?1:0)*(bl&&M.awake<.5?0:1);e.o+=(want-e.o)*S.ez(want>e.o?8:12)}
    M.cmat.userData.flash.value=Math.max(S.hf,.1+fw*.6+ft*.8+.05*Math.sin(t*2));
    M.head.rotation.set(Math.sin(t*.6)*.04,.1*am-.1*nv-.08*fw+.25*S.sg+.3*fall,Math.sin(t*.4)*.06);
    // the crown tilts when his guard breaks and falls to the ground when he dies
    const cf=die>0?clamp((die-.2)/.6,0,1):0;M.crown.position.set(-1+cf*22,0,12-cf*cf*(140-fall*fall*70));M.crown.rotation.set(cf*1.4+.3*S.sg,cf*.6,0);
    for(const a of M.arm){const s=a.s;let tx=12,ty=s*66,tz=176+Math.sin(t*.9+s)*4;const set=(x,y,z,k)=>{if(k<=0)return;tx=lerp(tx,x,k);ty=lerp(ty,y,k);tz=lerp(tz,z,k)};a.curl=.3+.1*Math.sin(t*.7+s);
      set(-20,s*50,150,am);set(60,s*30,110,ch);set(0,s*80,192,nv);set(10,s*92,162,nk);set(20,s*84,140,call);set(6,s*16,200,sl);set(72,s*22,8,crash);set(0,s*70,200,fw);set(10,s*12,206,ft);
      set(20,s*50,90,S.sg);set(30,s*60,20,fall);if(ch>0||nv>0||nk>0||call>0)a.curl=.05;if(am>0||sl>0||ft>0)a.curl=lerp(a.curl,.9,Math.max(am,sl,ft));
      reach(M,a.sh,a.el,38,40,tx,ty,tz,-.5,s*.5,-.3)}}}

const BUILD={'Crystal Scurrier':scurrier,'Gloom Eye':gloom,'Banshee Phantasm':banshee,'Chitin Horror':chitin,'Spore Brute':brute,'Flesh Amalgam':flesh,'Rusted Ghoul':ghoul,'Cyber Dread':dread,'Void Weaver':weaver,'Nameless King':king};
/* the bosses with a block body: all ten since VOXEL_VILLAINS_PLAN Phase 8 */
export const BOSS_BLOCKS=new Set(Object.keys(BUILD));
export function bossModel(name){const M=kit('boss:'+name);M.name=name;(BUILD[name]||scurrier)(M);M.join();M.top=M.H;M.seed=rnd(name.length)*TAU;return M}
/* acts whose end a pose looks back to (the crash after a slam, the kick after a spray). An act that starts again at once (the
   Ghoul's chained cleaves, a second slam) also counts as ending */
const ENDS=['spray','slam','sporeSlam','webSpit','slam3','fleshGrasp','fleshBile','ghoulHook','ghoulCleave','missileLock','cyberGrid','threadCut','voidOrb','nova'];
/* Phase 9B: the whole body takes each move. The rules' acts and the final attack's beats (FIN in game.js) map to eight motions;
   the boss's own pose adds its limbs on top. wind: crouch and lean back while the warning fills; blow: the half second after it
   lands; hold: an active beat (a charge, a spray) */
const ACT_MOVE={charge:'charge',chitinCharge:'charge',slam:'slam',sporeSlam:'slam',slam3:'slam',ghoulCleave:'slam',nova:'nova',pulse:'nova',cyberGrid:'nova',toxicStorm:'nova',
  spray:'spray',webSpit:'spray',fleshBile:'spray',sporeCast:'spray',voidOrb:'spray',call:'call',wail:'call',wailGo:'call',tether:'call',threadCut:'call',
  aim:'aim',chitinAim:'aim',beamAim:'aim',missileLock:'aim',gaze:'aim',beam:'aim',fleshGrasp:'lunge',ghoulHook:'lunge'};
export const BEAT_MOVE={drop:'slam',storm:'nova',burst:'nova',lines:'aim',gaze:'call',sweep:'aim',wail:'call',plates:'nova',charge:'charge',shell:'curl',band:'slam',
  poison:'spray',seed:'slam',arms:'lunge',bite:'lunge',crack:'slam',swing:'spin',impale:'slam',dark:'call',wave:'nova',overload:'nova',threads:'call',star:'nova',toll:'call',scene:'roar'};
function bodyMove(M,I,k,w,bl,hd,t){if(!k)return;const sh=Math.sin(t*31),L=I.rotation,P=I.position,Z=I.scale;
  if(k==='slam'){L.y+=-.2*w+.25*bl;P.z+=7*w-5*bl;Z.z*=1+.05*w-.12*bl;Z.x*=1+.06*bl;Z.y*=1+.06*bl}
  else if(k==='nova'){const s=1+.06*w+.1*bl;Z.multiplyScalar(s);P.x+=sh*.8*w;P.z+=4*bl}
  else if(k==='charge'){L.y+=-.15*w+.2*hd;P.z+=-3*w+Math.abs(Math.sin(t*14))*2*hd}
  else if(k==='spray'){L.y+=-.12*w+.1*Math.max(bl,hd);P.x-=1.5*Math.sin(t*28)*hd}
  else if(k==='call'||k==='roar'){L.y-=.16*w;P.z+=8*w+4*bl;P.x+=(k==='roar'?sh*1.2*w:0)}
  else if(k==='aim'){L.y+=.06*w;P.z-=2*w}
  else if(k==='curl'){Z.z*=1-.18*w;Z.x*=1+.06*w;Z.y*=1+.06*w}
  else if(k==='lunge'){L.y+=-.14*w+.2*bl;P.x+=-5*w+14*bl}
  else if(k==='spin'){L.y-=.1*w;L.z+=TAU*(1-bl*bl)*(bl>0?1:0)}}
/* h: the boss as the rules leave it (vxBossOf in effects3d), or its death (act 'die', die 0 to 1). gz: the ground under it.
   Returns how solid it is drawn (1 solid; a drifting Banshee, a downed Amalgam body and the end of a death are see-through) */
export function poseBoss(M,h,t,gz=0){
  const first=M.lt===undefined,dt=first?0:clamp(t-M.lt,0,.1);M.lt=t;const ez=k=>first?1:1-Math.exp(-dt*k),ev=M.ev,s=M.s||(M.s={});
  if(first){for(const k in s)delete s[k];M.dist=0;M.px=h.x;M.py=h.y;M.open=0;M.wide=0;M.flow=0;for(const k of[...ENDS,'burst','finEnd','finTel','pop','blow'])ev[k]=-9;M.mk='';M.mw=0;M.bk='';ev.molt=(h.phase||0)>=2?-99:null;ev.p1=(h.phase||0)>=1?-99:null;M.prev={act:h.act,fin:h.fin,phase:h.phase||0,buried:!!h.buried,actT:h.actT||0}}
  const d=Math.hypot(h.x-M.px,h.y-M.py);if(d<60)M.dist+=d;M.px=h.x;M.py=h.y;
  // what just ended or began
  const pv=M.prev;if(h.act===pv.act&&ENDS.includes(h.act)&&(h.actT||0)>pv.actT+.05)ev[h.act]=t;if(h.act!==pv.act){if(ENDS.includes(pv.act))ev[pv.act]=t;if(pv.act==='sporeCast'||pv.act==='toxicStorm')ev.burst=t;if(pv.act==='final'){ev.finEnd=t;ev.slam=t;if(M.name==='Spore Brute')ev.burst=t}}
  if(h.fin===1&&pv.fin!==1)ev.finTel=t;if((h.phase||0)<2){if(h.act!=='die')ev.molt=null/* a new fight with the same body */}else if(pv.phase<2&&ev.molt===null)ev.molt=t;
  if((h.phase||0)<1){if(h.act!=='die')ev.p1=null}else if(pv.phase<1&&ev.p1===null)ev.p1=t;if(pv.buried&&!h.buried)ev.pop=t;
  pv.act=h.act;pv.fin=h.fin;pv.phase=h.phase||0;pv.buried=!!h.buried;pv.actT=h.actT||0;
  const R=M.root,I=M.inner,die=h.act==='die'?clamp(h.die||0,0,1):-1,tt=h.still?0:t;
  R.position.set(h.x,h.y,(h.z||0)+gz);R.rotation.z=h.face||0;R.scale.setScalar(h.size||1);
  const ease=(k,v,r)=>{s[k]=s[k]===undefined||first?v:s[k]+(v-s[k])*ez(r);return s[k]},tel=h.tel&&h.actT>0&&die<0?clamp(1-h.actT/h.tel.dur,0,1):0;
  const fin=die<0&&h.act==='final'?h.fin||0:-1,S={t,dt,first,ez,tel,act:die<0?h.act:'die',die,fin,fq:fin<0?0:h.fq!==undefined?h.fq:fin===0?clamp(1-h.actT/2.2,0,1):clamp(1-h.actT/.9,0,1),fk:fin>=0?h.fk||'':'',
    wk:ease('wk',die<0&&(h.moving||dt>0&&d/dt>25)?1:0,8),ph:M.dist/M.stride*TAU,ht:ease('ht',die<0&&(h.flash>0||h.recoil>0)?1:0,30),sg:ease('sg',die<0&&h.stag>0?1:0,8),
    hf:die>=0?(die<.28?.5+.3*Math.sin(t*40):0):h.flash>0?Math.min(.9,h.flash*4):0};
  // the glow grows with each phase and during the final attack
  const gl=ease('gl',die<0?.22*(h.phase||0)+(fin>=0?.3+(fin===0?.25*S.fq:0):0):0,4);
  for(const m of M.vmats){m.userData.flash.value=S.hf;if(m.userData.glow)m.userData.glow.value=gl}
  // breathing, the hit, a guard break (stagger), rising from the ground, burrowing, the pop back up and the final attack's shake
  const br=Math.sin(tt*2.1+(M.seed||0));I.position.set(0,0,0);I.rotation.set(0,0,0);I.scale.set(1-.01*br,1-.01*br,1+.02*br);
  I.rotation.y-=.1*S.ht;I.position.x-=2.5*S.ht;
  I.rotation.x+=Math.sin(t*16)*.08*S.sg;I.position.z-=3*S.sg;
  if(h.act==='rise'&&die<0){const k=clamp(1-h.actT/.95,0,1);I.position.z-=(1-k)*M.H*1.05;I.position.x+=Math.sin(t*40)*1.4*(1-k)}
  if(h.buried&&h.act==='burrow'){const k=clamp(1-h.actT/1.1,0,1);I.position.z-=k*k*M.H*1.1;I.position.y+=Math.sin(t*35)*1.2}
  const pop=(t-ev.pop)/.4;if(pop>=0&&pop<1)I.position.z-=Math.pow(1-pop,2)*M.H*.75-Math.sin(pop*Math.PI)*6;
  if(fin>=0){const j=S.fq*(fin?1:.6);I.position.x+=Math.sin(t*31)*.7*j;I.position.y+=Math.cos(t*27)*.7*j;I.scale.multiplyScalar(1+.05*S.fq*(fin?1:.7))}
  if(die>=0&&die<.28){I.position.x+=Math.sin(t*47)*1.5;I.position.y+=Math.cos(t*41)*1.5}
  {const mk=die>=0?'':fin>=0?BEAT_MOVE[S.fk]||'':ACT_MOVE[h.act]||'',w=mk?fin>=0?fin===0?S.fq:0:tel:0;
    if(M.mk&&M.mw>.3&&(w===0||mk!==M.mk)||fin===1&&ev.finTel===t){ev.blow=t;M.bk=fin===1?mk:M.mk}M.mk=mk;M.mw=w;
    const bl=1-clamp((t-ev.blow)/.5,0,1),hd=ease('hd',fin===1&&!h.rel||fin<0&&mk&&!h.tel&&h.act!=='walk'?1:0,8);
    bodyMove(M,I,mk,w,0,mk===M.bk?hd:0,t);if(bl>0)bodyMove(M,I,M.bk,0,bl,0,t)}
  M.pose(h,S);
  // hidden only while it is under the ground waiting to erupt
  const vis=!(h.buried&&h.act!=='burrow');R.visible=vis;
  if(vis&&M.pm){let i=0;const m=M.pm;for(const q of M.pieces){MR.identity();for(let o=q.pa;o&&o!==I;o=o.parent){o.updateMatrix();MR.premultiply(o.matrix)}
    for(let k=0;k<q.n;k++){O.position.set(0,0,0);O.rotation.set(0,0,0);O.scale.set(1,1,1);q.f(k,tt,O,h);O.updateMatrix();MT.multiplyMatrices(MR,O.matrix);m.setMatrixAt(i++,MT)}}m.instanceMatrix.needsUpdate=true}
  if(vis)for(const f of M.live)f(h,tt);
  return h.ghost?.35:h.down?.4:die>.7?Math.max(.05,1-(die-.7)/.3):1}
