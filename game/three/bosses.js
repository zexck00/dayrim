/* Bosses in blocks (VOXEL_VILLAINS_PLAN Phase 7). A small skeleton builder (round bodies of stacked slabs, legs that step in
   waves, chains of blocks for tentacles, hair, rags and sleeves, crystals, plates and mushrooms that come off) and the first
   five stage bosses: Crystal Scurrier, Gloom Eye, Banshee Phantasm, Chitin Horror and Spore Brute. Four faces come from the
   repaired pictures (boss-faces.js, written by tools/boss_faces.py) and are shaped onto the front of the head; the Scurrier's
   face is built here, because its picture is all tiny spikes that turn to noise at this block size. Drawing only: every pose
   is read from the boss as the rules leave it (act, actT, tel, phase, staggerT, buried, eyeT, finPh). Same axes as voxel.js:
   x forward, y to the picture's left when it faces you, z up. One unit is one world pixel: a boss stands about as tall as its
   picture (ah), and its blocks are about the size of a hero's. */
import {Group,Mesh,InstancedMesh,MeshLambertMaterial,MeshBasicMaterial,Object3D,Color,Matrix4,Quaternion,Vector3,Euler} from '../vendor/three.module.js';
import {flipBox,joinGeo,joinMat,loose,markChar,setFoe} from './joined.js';
import {BOSS_FACES} from './boss-faces.js';

const UNIT=flipBox(1,1,1),GEO=new Map(),FACE_LIT=.55,TAU=Math.PI*2;
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),lerp=(a,b,k)=>a+(b-a)*k,fr=v=>v-Math.floor(v),rnd=i=>fr(Math.sin(i*127.1+311.7)*43758.5453);
const O=new Object3D(),MT=new Matrix4(),MR=new Matrix4(),C=new Color(),QA=new Quaternion(),QB=new Quaternion(),VA=new Vector3(),VB=new Vector3(),VC=new Vector3(),VD=new Vector3(),XA=new Vector3(1,0,0),EU=new Euler();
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
  const blob=(pa,x,y,z,a,b,c,col,n)=>{n=n||Math.max(4,Math.round(c/2.6));const hh=2*c/n;
    for(let j=0;j<n;j++){const u=-1+(j+.5)*2/n,r=Math.sqrt(Math.max(.05,1-u*u)),A=a*r,B=b*r,cl=typeof col==='function'?col(u,j):col,zz=z+u*c;
      p(pa,2*A,2*B*.62,hh+.12,cl,x,y,zz);p(pa,2*A*.86,2*B*.86,hh+.12,cl,x,y,zz);p(pa,2*A*.62,2*B,hh+.12,cl,x,y,zz)}};
  /* a crystal or horn: blocks tapering along a tilted axis (rx, ry) from a base point; cols from the base to the tip, the tip may glow */
  const prism=(pa,x,y,z,L,W,cols,rx,ry,glow,n=4)=>{VA.set(0,0,1).applyEuler(EU.set(rx||0,ry||0,0));
    for(let i=0;i<n;i++){const w=W*(1-i/n*.72),k=(i+.5)*L/n;p(pa,w,w,L/n+.5,cols[Math.min(cols.length-1,i)],x+VA.x*k,y+VA.y*k,z+VA.z*k,glow&&i===n-1,rx,ry,0)}};
  /* A face from its repaired picture (boss-faces.js) shaped onto the front of an egg-shaped head. Each block reaches from the head's
     middle (x) out to the egg's surface, so the face has depth and no holes from any side; only the sides that can be seen are
     kept, never the back. Rows from F.jaw down hang from a hinge (the jaw returned) so the mouth can open on a dark inside.
     egg [a,b,c,z]: a round body the face sits on, which it is kept just in front of */
  const relief=(pa,F,o)=>{const k=F.k*(o.s||1),Rw=F.rows,h=Rw.length,w=Math.max(...Rw.map(r=>r.length)),B=w*k/2*1.06,Cz=h*k/2*1.06,A=o.A,x0=o.x||0,z0=o.z||0;
    const at=(i,j)=>{const r=Rw[j];return r&&i>=0&&i<r.length&&r[i]!==' '?r[i]:null},E2=o.egg,dep=(i,j)=>{const y=(w/2-i-.5)*k,v=(h/2-j-.5)*k;return Math.max(.8,A*Math.sqrt(Math.max(0,1-(y/B)**2-(v/Cz)**2)),E2?E2[0]*Math.sqrt(Math.max(0,1-(y/E2[1])**2-((z0+v-E2[3])/E2[2])**2))+.8-x0:0)};
    const jaw=F.jaw>=0&&o.jaw!==false?g(pa,x0,0,z0+(h/2-F.jaw)*k):null,jz=jaw?jaw.position.z:0;
    for(let j=0;j<h;j++)for(let i=0;i<w;i++){const ch=at(i,j);if(!ch)continue;const d=dep(i,j),lo=(a,b)=>!at(a,b)||dep(a,b)<d-.05;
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
  M.join=()=>{let i=0;lists.forEach((l,pa)=>{const k=key+'|'+(i++);let geo=GEO.get(k);if(!geo){geo=joinGeo(l);GEO.set(k,geo)}const ms=new Mesh(geo,own.get(pa)||base);ms.castShadow=true;pa.add(ms)});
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
/* a place on an egg (half sizes a, b, c) at a turn round it and a height on it */
/* joined boxes turn round x, then y, then z; this gives those turns for a turn round z after a tilt round y (a place on a ball) */
const EZ=new Euler(0,0,0,'ZYX'),xyz=(x,y,z)=>{EU.setFromQuaternion(QA.setFromEuler(EZ.set(x,y,z,'ZYX')),'XYZ');return[EU.x,EU.y,EU.z]};
const onEgg=(a,b,c,az,el,out=0)=>({x:(a+out)*Math.cos(el)*Math.cos(az),y:(b+out)*Math.cos(el)*Math.sin(az),z:(c+out)*Math.sin(el)});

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

const BUILD={'Crystal Scurrier':scurrier,'Gloom Eye':gloom,'Banshee Phantasm':banshee,'Chitin Horror':chitin,'Spore Brute':brute};
/* the bosses with a block body; the rest keep their pictures until VOXEL_VILLAINS_PLAN Phase 8 */
export const BOSS_BLOCKS=new Set(Object.keys(BUILD));
export function bossModel(name){const M=kit('boss:'+name);M.name=name;(BUILD[name]||scurrier)(M);M.join();M.top=M.H;M.seed=rnd(name.length)*TAU;return M}
/* acts whose end a pose looks back to (the crash after a slam, the kick after a spray) */
const ENDS=['spray','slam','sporeSlam','webSpit','slam3'];
/* h: the boss as the rules leave it (vxBossOf in effects3d), or its death (act 'die', die 0 to 1). gz: the ground under it.
   Returns how solid it is drawn (1 solid; a drifting Banshee and the end of a death are see-through) */
export function poseBoss(M,h,t,gz=0){
  const first=M.lt===undefined,dt=first?0:clamp(t-M.lt,0,.1);M.lt=t;const ez=k=>first?1:1-Math.exp(-dt*k),ev=M.ev,s=M.s||(M.s={});
  if(first){for(const k in s)delete s[k];M.dist=0;M.px=h.x;M.py=h.y;M.open=0;M.wide=0;M.flow=0;for(const k of[...ENDS,'burst','finEnd','finTel','pop'])ev[k]=-9;ev.molt=(h.phase||0)>=2?-99:null;M.prev={act:h.act,fin:h.fin,phase:h.phase||0,buried:!!h.buried}}
  const d=Math.hypot(h.x-M.px,h.y-M.py);if(d<60)M.dist+=d;M.px=h.x;M.py=h.y;
  // what just ended or began
  const pv=M.prev;if(h.act!==pv.act){if(ENDS.includes(pv.act))ev[pv.act]=t;if(pv.act==='sporeCast'||pv.act==='toxicStorm')ev.burst=t;if(pv.act==='final'){ev.finEnd=t;ev.slam=t;if(M.name==='Spore Brute')ev.burst=t}}
  if(h.fin===1&&pv.fin!==1)ev.finTel=t;if((h.phase||0)<2){if(h.act!=='die')ev.molt=null/* a new fight with the same body */}else if(pv.phase<2&&ev.molt===null)ev.molt=t;if(pv.buried&&!h.buried)ev.pop=t;
  pv.act=h.act;pv.fin=h.fin;pv.phase=h.phase||0;pv.buried=!!h.buried;
  const R=M.root,I=M.inner,die=h.act==='die'?clamp(h.die||0,0,1):-1,tt=h.still?0:t;
  R.position.set(h.x,h.y,(h.z||0)+gz);R.rotation.z=h.face||0;R.scale.setScalar(h.size||1);
  const ease=(k,v,r)=>{s[k]=s[k]===undefined||first?v:s[k]+(v-s[k])*ez(r);return s[k]},tel=h.tel&&h.actT>0&&die<0?clamp(1-h.actT/h.tel.dur,0,1):0;
  const fin=die<0&&h.act==='final'?h.fin||0:-1,S={t,dt,first,ez,tel,act:die<0?h.act:'die',die,fin,fq:fin===0?clamp(1-h.actT/2.2,0,1):fin===1?clamp(1-h.actT/.9,0,1):0,
    wk:ease('wk',die<0&&(h.moving||dt>0&&d/dt>25)?1:0,8),ph:M.dist/M.stride*TAU,ht:ease('ht',die<0&&(h.flash>0||h.recoil>0)?1:0,30),sg:ease('sg',die<0&&h.stag>0?1:0,8),
    hf:die>=0?(die<.28?.5+.3*Math.sin(t*40):0):h.flash>0?Math.min(.9,h.flash*4):0};
  for(const m of M.vmats)m.userData.flash.value=S.hf;
  // breathing, the hit, a guard break (stagger), rising from the ground, burrowing, the pop back up and the final attack's shake
  const br=Math.sin(tt*2.1+(M.seed||0));I.position.set(0,0,0);I.rotation.set(0,0,0);I.scale.set(1-.01*br,1-.01*br,1+.02*br);
  I.rotation.y-=.1*S.ht;I.position.x-=2.5*S.ht;
  I.rotation.x+=Math.sin(t*16)*.08*S.sg;I.position.z-=3*S.sg;
  if(h.act==='rise'&&die<0){const k=clamp(1-h.actT/.95,0,1);I.position.z-=(1-k)*M.H*1.05;I.position.x+=Math.sin(t*40)*1.4*(1-k)}
  if(h.buried&&h.act==='burrow'){const k=clamp(1-h.actT/1.1,0,1);I.position.z-=k*k*M.H*1.1;I.position.y+=Math.sin(t*35)*1.2}
  const pop=(t-ev.pop)/.4;if(pop>=0&&pop<1)I.position.z-=Math.pow(1-pop,2)*M.H*.75-Math.sin(pop*Math.PI)*6;
  if(fin>=0){const j=S.fq*(fin?1:.6);I.position.x+=Math.sin(t*31)*.7*j;I.position.y+=Math.cos(t*27)*.7*j;I.scale.multiplyScalar(1+.05*S.fq*(fin?1:.7))}
  if(die>=0&&die<.28){I.position.x+=Math.sin(t*47)*1.5;I.position.y+=Math.cos(t*41)*1.5}
  M.pose(h,S);
  // hidden only while it is under the ground waiting to erupt
  const vis=!(h.buried&&h.act!=='burrow');R.visible=vis;
  if(vis&&M.pm){let i=0;const m=M.pm;for(const q of M.pieces){MR.identity();for(let o=q.pa;o&&o!==I;o=o.parent){o.updateMatrix();MR.premultiply(o.matrix)}
    for(let k=0;k<q.n;k++){O.position.set(0,0,0);O.rotation.set(0,0,0);O.scale.set(1,1,1);q.f(k,tt,O,h);O.updateMatrix();MT.multiplyMatrices(MR,O.matrix);m.setMatrixAt(i++,MT)}}m.instanceMatrix.needsUpdate=true}
  if(vis)for(const f of M.live)f(h,tt);
  return h.ghost?.35:die>.7?Math.max(.05,1-(die-.7)/.3):1}
