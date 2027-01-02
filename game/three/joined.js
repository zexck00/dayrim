/* Bodies whose boxes are joined per body part (VOXEL_VILLAINS_PLAN Phase 1). A villain has far more small boxes than a hero;
   joined, each moving part (an arm, a wing, one fold of a cape) is one mesh, so it costs about as much to draw as a hero.
   joinRig gives a rig the tools the villains are built with: boxes, pixel pictures, cloth, robes, flames and sparks, strings,
   and weapons that are carried one way and struck with another. Drawing only. Same axes as voxel.js: x forward, y to the left
   of the picture when they face you, z up. */
import {Group,Mesh,InstancedMesh,BoxGeometry,BufferGeometry,BufferAttribute,MeshLambertMaterial,MeshBasicMaterial,Object3D,Color,Vector3,Quaternion,Euler,Matrix4,
  CustomBlending,AddEquation,SrcAlphaFactor,OneMinusSrcAlphaFactor,ZeroFactor,OneFactor} from '../vendor/three.module.js';
import {MOVES,HERO_MOVES,FORM_MOVES,WATCH_BOW,GAITS,HIT,MOVE_ROW,movePose,pointTo,comboOf,POV_FIRST} from './moves.js';
import {idlePose,idleProps} from './idle.js';
import {FLU,flameMesh,flameOf} from './fires.js';
import {grace,graceLimbs} from './women.js';

export const flipBox=(w,d,h)=>new BoxGeometry(w,d,h).scale(1,-1,1);
/* Characters write a number into the picture's spare alpha channel; the post pass finds them by it and outlines them. Enemies
   with a joined body write FOE instead of CHAR and get a red rim as well. LOOSE is for sparks, flames and strings: no outline is
   drawn round them or over them. */
export const CHAR=.75,FOE=.88,LOOSE=.965;
export const loose=m=>{m.userData.nomark=1;m.userData.mark={value:LOOSE};m.onBeforeCompile=sh=>markChar(m,sh);return m};
export function markChar(m,sh){sh.uniforms.uMark=m.userData.mark||(m.userData.mark={value:CHAR});
  sh.fragmentShader='uniform float uMark;\n'+sh.fragmentShader.replace('#include <opaque_fragment>','#include <opaque_fragment>\n#ifdef OPAQUE\n\tgl_FragColor.a=uMark;\n#endif')}
export function setFoe(M,on){const v=on?FOE:CHAR;M.root.traverse(o=>{if(!o.isMesh)return;const u=o.material.userData;if(u.nomark)return;if(u.mark)u.mark.value=v;else u.mark={value:v}})}
const BODY_LIT=.28,HEAD_LIT=.55,FIG_LIT=.4;// FIG_LIT: the head of a woman drawn anew (Z-250); with more, her skin is paler than on her card
const UNIT=flipBox(1,1,1),UP=UNIT.attributes.position.array,UN=UNIT.attributes.normal.array,UI=UNIT.index.array;
/* which of the unit box's six sides faces which way: +x, -x, +y, -y, +z, -z */
const SIDE=[0,1,2,3,4,5].map(f=>{const n=[UN[f*12],UN[f*12+1],UN[f*12+2]],a=n.findIndex(v=>Math.abs(v)>.5);return a*2+(n[a]<0?1:0)});
const GEO=new Map();/* one geometry per villain and body part, shared by every copy of that villain */
/* Phase 10, phones (VOXEL_VILLAINS_PLAN): in the light voxel view (LITE.on, set by world.js) createHeroes builds each body with
   LITE.now set: boxes under LITE.min across that do not glow are left out, and a boss's round body has fewer slabs (bosses.js).
   A light body has its own geometry and cache key (~lite), so switching views builds the other one once */
export const LITE={on:false,now:false,min:1.3};
/* PVW.on: the third-person view is up (set by createHeroes.update). A weapon with pv:1 is drawn only there, one with pv:-1 everywhere else */
export const PVW={on:false},gripOn=q=>!q.o.pv||(q.o.pv>0)===PVW.on;
const E=new Euler(),Q=new Quaternion(),V=new Vector3(),C=new Color();
/* tone: how bright the body's and the head's own colours are drawn (glowing boxes keep theirs) */
/* Smooth bodies (GRAPHIC_UP_PLAN Phase 18, 2026-12-20): the owner's trial of 5 heroes and 5 villains. Their boxes have rounded edges
   and corners (radius SMOOTH.k of the box's thinnest side, at most SMOOTH.max) and normals that turn round them, so the light rolls
   over a shoulder instead of breaking on an edge. The designs and colours are the same. Thin parts (under SMOOTH.min), glowing parts,
   boxes with hidden sides (f) and the light phone bodies stay sharp. Once the owner approves, every body goes in SMOOTH.who. */
export const SMOOTH={who:new Set(['Ranger','Gunslinger','Guardian','Pyromancer','Cyborg','Necromancer','Demon Knight','Plague Doctor','Deep Siren','Mecha Tyrant','Druid','Prodigy','Sage','Exorcist','Gravity Mage','Illusionist','Phantom','Soul Stealer','Gravity Weaver','Toxin Alchemist','Chrono Thief','Mirror Jester','Void Empress','Swarm Queen',
  // and the rest of the men, drawn anew (Z-264): all 40 are rounded now
  'Detective','Vigilante','Inventor','Firefighter','Patriot','Chronomancer','Beastmaster','Voidwalker','Blood Reaper','Shadow Monarch','Puppeteer','Mad Scientist','Ice Archmage','Ash Shaman','Soul Forger','Cyber Priest']),k:.38,max:3.2,min:1.4};
const RTPL=[];
/* the unit box cut seg times a side, flipped as flipBox is */
const roundTpl=seg=>{let t=RTPL[seg];if(!t){const g=new BoxGeometry(1,1,1,seg,seg,seg).scale(1,-1,1);t=RTPL[seg]={P:g.attributes.position.array,N:g.attributes.normal.array,I:g.index.array,n:g.attributes.position.count};g.dispose()}return t};
const smoothOf=r=>!r.g&&r.f===undefined&&!LITE.now&&Math.min(r.w,r.d,r.h)>=SMOOTH.min;
function joinRound(list,tone){let nv=0,ni=0;const flat=[],round=[];for(const r of list)(smoothOf(r)?round:flat).push(r);
  const g0=flat.length?joinGeo(flat,tone):null,n0=g0?g0.attributes.position.count:0;
  for(const r of round){const T=roundTpl(Math.min(r.w,r.d,r.h)>=3?3:2);nv+=T.n;ni+=T.I.length}
  const P=new Float32Array((n0+nv)*3),N=new Int8Array((n0+nv)*3),K=new Uint8Array((n0+nv)*3),L=new Uint8Array((n0+nv)*2),I=new Uint32Array((g0?g0.index.count:0)+ni);
  if(g0){P.set(g0.attributes.position.array);N.set(g0.attributes.normal.array);K.set(g0.attributes.color.array);L.set(g0.attributes.lit.array);I.set(g0.index.array);g0.dispose()}
  let a=n0,q=g0?I.length-ni:0;
  for(const r of round){const T=roundTpl(Math.min(r.w,r.d,r.h)>=3?3:2),turn=r.rx||r.ry||r.rz,hx=r.w/2,hy=r.d/2,hz=r.h/2,R=Math.min(SMOOTH.max,Math.min(r.w,r.d,r.h)*SMOOTH.k);if(turn)Q.setFromEuler(E.set(r.rx,r.ry,r.rz));
    C.setHex(r.c);const tn=tone?tone[r.lit===undefined?0:1]:1,cr=C.r*255*tn,cg=C.g*255*tn,cb=C.b*255*tn,lit=(r.lit===undefined?BODY_LIT:r.lit)*255;
    for(let v=0;v<T.n;v++){const x=T.P[v*3]*r.w,y=T.P[v*3+1]*r.d,z=T.P[v*3+2]*r.h,ix=clamp(x,-hx+R,hx-R),iy=clamp(y,-hy+R,hy-R),iz=clamp(z,-hz+R,hz-R),dx=x-ix,dy=y-iy,dz=z-iz,l=Math.hypot(dx,dy,dz),d=(a+v)*3;
      if(l>1e-6){V.set(ix+dx/l*R,iy+dy/l*R,iz+dz/l*R)}else V.set(x,y,z);if(turn)V.applyQuaternion(Q);P[d]=V.x+r.x;P[d+1]=V.y+r.y;P[d+2]=V.z+r.z;
      if(l>1e-6)V.set(dx/l,dy/l,dz/l);else V.set(T.N[v*3],T.N[v*3+1],T.N[v*3+2]);if(turn)V.applyQuaternion(Q);N[d]=V.x*127;N[d+1]=V.y*127;N[d+2]=V.z*127;K[d]=cr;K[d+1]=cg;K[d+2]=cb;L[(a+v)*2]=lit;L[(a+v)*2+1]=0}
    for(let i=0;i<T.I.length;i++)I[q++]=T.I[i]+a;a+=T.n}
  const g=new BufferGeometry();g.setAttribute('position',new BufferAttribute(P,3));g.setAttribute('normal',new BufferAttribute(N,3,true));g.setAttribute('color',new BufferAttribute(K,3,true));g.setAttribute('lit',new BufferAttribute(L,2,true));g.setIndex(new BufferAttribute(I,1));return g}
/* A bar swept along a curve, smooth and tapering, with a point or a band where wanted (a bow, an arrowhead): it is joined into its part's mesh like the boxes.
   R: rings [x, y, z, how thick across the bend, how wide to the side (y), colour]; two rings in one place make a step. n: its sides, k: how much lighter its front is */
export function rodOf(R,n,k,e=.75){const P=[],N=[],K=[],I=[],m=R.length,far=(i,d)=>{let j=i+d;while(R[j]&&Math.hypot(R[j][0]-R[i][0],R[j][1]-R[i][1],R[j][2]-R[i][2])<1e-3)j+=d;return R[j]||R[i]},T=new Vector3(),X=new Vector3(),Y=new Vector3(0,1,0);
  const put=(x,y,z,a,b,c,col)=>{P.push(x,y,z);N.push(a*127,b*127,c*127);C.setHex(col);const l=(1+k*a)*255;K.push(...[C.r,C.g,C.b].map(v=>Math.max(0,Math.min(255,v*l))))};
  R.forEach((r,i)=>{const u=far(i,1),v=far(i,-1);T.set(u[0]-v[0],u[1]-v[1],u[2]-v[2]).normalize();X.crossVectors(Y,T).normalize();
    for(let j=0;j<n;j++){const a=(j+.5)/n*Math.PI*2,c=Math.cos(a),s=Math.sin(a),p=Math.sign(c)*Math.abs(c)**e*r[3]/2,q=Math.sign(s)*Math.abs(s)**e*r[4]/2,l=Math.hypot(c*r[4],s*r[3])||1,nx=c*r[4]/l,ny=s*r[3]/l;put(r[0]+X.x*p,r[1]+X.y*p+q,r[2]+X.z*p,X.x*nx,X.y*nx+ny,X.z*nx,r[5])}
    if(i)for(let j=0;j<n;j++){const a=(i-1)*n+j,b=(i-1)*n+(j+1)%n;I.push(a,a+n,b,b,a+n,b+n)}
    if(!i||i===m-1){T.multiplyScalar(i?1:-1);const o=i*n;R[i].cap=[r,T.x,T.y,T.z,o]}});
  for(const i of [0,m-1]){const [r,x,y,z,o]=R[i].cap,e=P.length/3;put(r[0],r[1],r[2],x,y,z,r[5]);for(let j=0;j<n;j++){const a=o+j,b=o+(j+1)%n;i?I.push(e,b,a):I.push(e,a,b)}}return{P,N,K,I}}
const MT=new Matrix4();
function turnRod(m,M){for(let i=0;i<m.P.length;i+=3){V.set(m.P[i],m.P[i+1],m.P[i+2]).applyMatrix4(M);m.P[i]=V.x;m.P[i+1]=V.y;m.P[i+2]=V.z;V.set(m.N[i],m.N[i+1],m.N[i+2]).transformDirection(M).multiplyScalar(127);m.N[i]=V.x;m.N[i+1]=V.y;m.N[i+2]=V.z}return m}
function withRods(g,rods,tone){const old=g.attributes,n0=old.position.count,nv=rods.reduce((a,r)=>a+r.m.P.length/3,0),P=new Float32Array((n0+nv)*3),N=new Int8Array((n0+nv)*3),K=new Uint8Array((n0+nv)*3),L=new Uint8Array((n0+nv)*2),I=new Uint32Array(g.index.count+rods.reduce((a,r)=>a+r.m.I.length,0));
  P.set(old.position.array);N.set(old.normal.array);K.set(old.color.array);L.set(old.lit.array);I.set(g.index.array);let a=n0,q=g.index.count;const tn=tone?tone[0]:1;
  for(const {m,g:gl} of rods){P.set(m.P,a*3);N.set(m.N,a*3);K.set(m.K.map(v=>Math.min(255,v*(gl?1:tn))),a*3);for(let i=0;i<m.P.length/3;i++){L[(a+i)*2]=BODY_LIT*255;if(gl)L[(a+i)*2+1]=255}for(const i of m.I)I[q++]=i+a;a+=m.P.length/3}
  g.dispose();const o=new BufferGeometry();o.setAttribute('position',new BufferAttribute(P,3));o.setAttribute('normal',new BufferAttribute(N,3,true));o.setAttribute('color',new BufferAttribute(K,3,true));o.setAttribute('lit',new BufferAttribute(L,2,true));o.setIndex(new BufferAttribute(I,1));return o}
export function joinGeo(list,tone,smooth){const rods=list.filter(r=>r.m);if(rods.length)return withRods(joinGeo(list.filter(r=>!r.m),tone,smooth),rods,tone);if(smooth&&!LITE.now)return joinRound(list,tone);if(LITE.now)list=list.filter(r=>r.g||Math.max(r.w,r.d,r.h)>=LITE.min);
  let n=0;for(const r of list)for(let f=0;f<6;f++)if(r.f===undefined||r.f>>SIDE[f]&1)n++;
  const P=new Float32Array(n*12),N=new Int8Array(n*12),K=new Uint8Array(n*12),L=new Uint8Array(n*8),I=new Uint32Array(n*6);let a=0,q=0;
  for(const r of list){const turn=r.rx||r.ry||r.rz;if(turn)Q.setFromEuler(E.set(r.rx,r.ry,r.rz));C.setHex(r.c);const tn=tone&&!r.g?tone[r.lit===undefined?0:1]:1,cr=C.r*255*tn,cg=C.g*255*tn,cb=C.b*255*tn,lit=(r.lit===undefined?BODY_LIT:r.lit)*255,gl=r.g?255:0;
    for(let f=0;f<6;f++){if(r.f!==undefined&&!(r.f>>SIDE[f]&1))continue;
      for(let v=0;v<4;v++){const s=(f*4+v)*3,d=(a+v)*3;V.set(UP[s]*r.w,UP[s+1]*r.d,UP[s+2]*r.h);if(turn)V.applyQuaternion(Q);P[d]=V.x+r.x;P[d+1]=V.y+r.y;P[d+2]=V.z+r.z;
        V.set(UN[s],UN[s+1],UN[s+2]);if(turn)V.applyQuaternion(Q);N[d]=V.x*127;N[d+1]=V.y*127;N[d+2]=V.z*127;K[d]=cr;K[d+1]=cg;K[d+2]=cb;L[(a+v)*2]=lit;L[(a+v)*2+1]=gl}
      for(let i=0;i<6;i++)I[q++]=UI[f*6+i]-f*4+a;a+=4}}
  const g=new BufferGeometry();g.setAttribute('position',new BufferAttribute(P,3));g.setAttribute('normal',new BufferAttribute(N,3,true));g.setAttribute('color',new BufferAttribute(K,3,true));g.setAttribute('lit',new BufferAttribute(L,2,true));g.setIndex(new BufferAttribute(I,1));return g}
/* One material for a whole body: each corner carries how much of its own light it has and whether it glows. uGlow (userData.glow)
   brightens the glowing boxes: a boss's glow grows with each phase (VOXEL_VILLAINS_PLAN Phase 9B); 0 for everyone else */
export const OWNLIT={now:1};// the most light of its own a body or a weapon made now may have (createPreview in voxel.js)
export function joinMat(){const m=new MeshLambertMaterial({color:0xffffff,vertexColors:true}),u={value:0},gw={value:0},ow={value:OWNLIT.now};m.userData.flash=u;m.userData.glow=gw;
  m.onBeforeCompile=sh=>{markChar(m,sh);sh.uniforms.uFlash=u;sh.uniforms.uGlow=gw;sh.uniforms.uOwn=ow;sh.vertexShader='attribute vec2 lit;varying vec2 vLit;\n'+sh.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n\tvLit=lit;');
    sh.fragmentShader='uniform float uFlash,uGlow,uOwn;varying vec2 vLit;\n'+sh.fragmentShader.replace('#include <emissivemap_fragment>','#include <emissivemap_fragment>\n\ttotalEmissiveRadiance+=diffuseColor.rgb*min(vLit.x,uOwn)+vec3(uFlash*.5);').replace('#include <opaque_fragment>','outgoingLight=mix(outgoingLight,diffuseColor.rgb*(1.+uGlow),vLit.y);\n#include <opaque_fragment>')};return m}
/* See-through parts (wings, ghosts, ice): drawn over the scene without touching the outline marks */
export function veilMat(o){const m=new MeshBasicMaterial({color:0xffffff,vertexColors:true,transparent:true,opacity:o,depthWrite:false,blending:CustomBlending,blendEquation:AddEquation,blendSrc:SrcAlphaFactor,blendDst:OneMinusSrcAlphaFactor,blendSrcAlpha:ZeroFactor,blendDstAlpha:OneFactor});m.userData.solid=false;m.userData.nomark=1;return m}
const lerp=(a,b,k)=>a+(b-a)*k,clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),fr=v=>v-Math.floor(v),rnd=i=>fr(Math.sin(i*127.1+311.7)*43758.5453);
/* How much of the stance (how the villain holds its arms on the card) shows in each motion */
const STANCE={idle:1,walk:.8,run:.5,jump:.25};
/* M: a rig from rigBase. key names its shared geometry. After the look has been built, M.join() makes the meshes;
   M.tick(h,t) moves the cloth, the weapon and the floating pieces after every pose. */
export function joinRig(M,key){
  const lists=new Map(),veils=new Map(),mats=[],live=[],grips=[],own=[],I=M.inner,opaque=joinMat();mats.push(opaque);
  const push=(map,pa,r)=>{let l=map.get(pa);if(!l){l=[];map.set(pa,l)}l.push(r);return r};
  const p=(pa,w,d,h,c,x,y,z,g,rx,ry,rz)=>push(lists,pa,{w,d,h,c,x,y,z,g:g?1:0,rx:rx||0,ry:ry||0,rz:rz||0});
  const veil=(pa,w,d,h,c,x,y,z,rx,ry,rz)=>push(veils,pa,{w,d,h,c,x,y,z,g:1,rx:rx||0,ry:ry||0,rz:rz||0});
  const A=(pa,rows)=>{for(const r of rows)p(pa,...r)};
  /* a round bar (rodOf). at: [x,y,z,rx,ry,rz] turns and moves it, g: it glows */
  const rod=(pa,rings,o={})=>{const m=rodOf(rings,LITE.now?o.far||5:o.n||8,o.k===undefined?.16:o.k,o.e);if(o.at)turnRod(m,MT.makeRotationFromEuler(E.set(o.at[3],o.at[4],o.at[5])).setPosition(o.at[0],o.at[1],o.at[2]));return push(lists,pa,{m,g:o.g?1:0})};
  const g=(pa,x,y,z,rx,ry,rz)=>{const o=new Group();o.position.set(x||0,y||0,z||0);o.rotation.set(rx||0,ry||0,rz||0);pa.add(o);return o};
  /* a group that never moves (a crown, a bun, the links of a feeler): its boxes are drawn with the part it hangs on, so it costs no piece of its own */
  const still=[],fix=q=>{still.push(q);return q},deep=q=>{let n=0;for(;q;q=q.parent)n++;return n};
  const bake=()=>{const m=new Matrix4(),P=new Vector3(),K=new Vector3(),T=new Quaternion(),e=new Euler(),one=new Vector3(1,1,1);still.sort((a,b)=>deep(b)-deep(a));
    for(const q of still){q.updateMatrix();for(const map of [lists,veils]){const l=map.get(q);if(!l)continue;map.delete(q);for(const r of l){if(r.m){turnRod(r.m,q.matrix);push(map,q.parent,r);continue}m.compose(P.set(r.x,r.y,r.z),T.setFromEuler(e.set(r.rx,r.ry,r.rz)),one).premultiply(q.matrix).decompose(P,T,K);e.setFromQuaternion(T);
      push(map,q.parent,Object.assign({},r,{w:r.w*K.x,d:r.d*K.y,h:r.h*K.z,x:P.x,y:P.y,z:P.z,rx:e.x,ry:e.y,rz:e.z}))}}}still.length=0};
  M.part=p;M.clear=(...pas)=>pas.forEach(pa=>lists.delete(pa));M.live=live;M.grips=grips;M.own=own;M.flow=0;M.foe=undefined;
  const aura=g(M.root,0,0,0);M.aura=aura;/* pieces that float round the body and do not turn with a flip or a fall */
  /* a small picture of blocks facing forward: rows of letters, a palette of letter to colour ([colour,1] glows), k the block size */
  const pix=(pa,rows,pal,o)=>{const k=o.k||1,d=o.d||1,h=rows.length,w=Math.max(...rows.map(r=>r.length)),sg=o.back?-1:1;
    rows.forEach((r,j)=>{for(let i=0;i<r.length;){const ch=r[i];let n=1;while(r[i+n]===ch)n++;const c=pal[ch];if(c!==undefined&&ch!==' '){const a=Array.isArray(c)?c:[c,0];
      (o.veil?veil:p)(pa,d,n*k,k,a[0],o.x||0,(o.y||0)+sg*((w/2-i-n/2)*k),(o.z||0)+(h/2-j-.5)*k,o.veil?0:a[1])}i+=n}})};
  /* the head from the game's own drawing: only the block sides that can be seen; colours close to one of the eye colours glow */
  const hull=(pa,v,eyes)=>{const near=(c,e)=>Math.abs((c>>16)-(e>>16))+Math.abs((c>>8&255)-(e>>8&255))+Math.abs((c&255)-(e&255))<70,n=v.seen.length;
    for(let i=0;i<n;i++){const j=i*4,c=M.headCol?M.headCol(v.list[j+3]):v.list[j+3],gl=(eyes||[]).some(e=>near(c,e))&&v.list[j]>2;push(lists,pa,{w:v.size,d:v.size,h:v.size,c,x:v.list[j],y:v.list[j+1],z:v.list[j+2],g:gl?1:0,lit:M.fig?FIG_LIT:HEAD_LIT,f:v.seen[i],rx:0,ry:0,rz:0})}};
  /* cloth hanging from a point at the back: a chain of strips that lifts when walking and ripples. lin: the lining, droop: how much its end falls back down when it lifts,
     gore: slanted pieces at the sides, so a cape that widens has a straight edge and no steps */
  const cape=(pa,o)=>{const n=o.n||5,h=o.len/n,chain=[],st=o.gore?((o.w2||o.w)-o.w)/Math.max(1,n-1)/2:0,an=Math.atan(st/h);let q=g(pa,o.x,o.y||0,o.z,o.rx||0,0,0);
    for(let i=0;i<n;i++){const w=lerp(o.w,o.w2||o.w,n>1?i/(n-1):0),th=o.th||1.4;p(q,th,w,h+.5,i%2&&o.c2?o.c2:o.c,0,0,-h/2);if(o.lin!==undefined)p(q,.7,w-1,h+.5,o.lin,th/2+.3,0,-h/2);
      if(st)for(const s of [1,-1]){p(q,th,st+1.6,h+.7,i%2&&o.c2?o.c2:o.c,0,s*w/2,-h/2,0,s*an);if(o.lin!==undefined)p(q,.7,st+1.2,h+.7,o.lin,th/2+.3,s*(w/2-.4),-h/2,0,s*an)}
      if(o.wrap)for(const s of [1,-1]){const y=st?st*.5+.4:0;p(q,o.wrap,1.2,h+.5+st*.2,o.c,o.wrap/2,s*(w/2+y),-h/2,0,s*an);if(o.lin!==undefined)p(q,o.wrap-.4,.6,h+.5,o.lin,o.wrap/2,s*(w/2+y-.8),-h/2,0,s*an)}
      if(o.folds)for(let k=-1;k<=1;k++)p(q,.5,1.1,h+.5,o.folds,-th/2-.15,k*w*.3,-h/2);
      if(i===n-1&&o.rag)for(let k=0,m=Math.max(3,Math.round(w/3));k<m;k++){const l=1.4+rnd(k*3+w)*3.2;p(q,th,w/m-.5,l,o.c,0,-w/2+(k+.5)*w/m,-h-l/2+.2)}
      chain.push(q);if(i<n-1)q=g(q,0,0,-h)}
    live.push((h2,t)=>{const f=M.flow,s=o.sway===undefined?1:o.sway;chain.forEach((c,i)=>{c.rotation.y=i?f*(.1-(o.droop||0))*s+Math.sin(t*(2+5*f)-i*.95)*(.035+.07*f)*s+(o.curl||0):(o.rest||.06)+f*.5*s+Math.sin(t*1.7)*.02;c.rotation.x=Math.sin(t*1.3-i*.7)*.02*s+(i?0:o.rx||0)-(M.swS||0)*(i?.1:.38)*s})});return chain};
  /* a robe or gown: rings that widen to the hem, each swinging a little after the one above, and a torn hem if wanted.
     a and b: depth and width at the top and the hem; e: fold colour; f: a strip down the front */
  const robe=o=>{const n=o.n||3,h=o.len/n,chain=[];let q=g(o.pa||I,0,0,o.z);
    for(let i=0;i<n;i++){const k=(i+.5)/n,d=lerp(o.a[0],o.b[0],k),w=lerp(o.a[1],o.b[1],k);p(q,d,w,h+.4,o.c,0,0,-h/2);
      const m=Math.max(2,Math.round(w/4.6)),md=Math.max(2,Math.round(d/5));
      for(const s of [1,-1]){for(let j=0;j<m;j++)if(!(o.f!==undefined&&s>0&&Math.abs(-w/2+(j+.5)*w/m)<o.fw/2))p(q,.6,w/m*.42,h+.4,j%2?o.e:o.d,s*(d/2+.1),-w/2+(j+.5)*w/m,-h/2);for(let j=0;j<md;j++)p(q,d/md*.42,.6,h+.4,j%2?o.d:o.e,-d/2+(j+.5)*d/md,s*(w/2+.1),-h/2)}
      if(o.f!==undefined){p(q,.8,o.fw,h+.4,o.f,d/2+.2,0,-h/2);if(o.fe!==undefined)for(const s of [1,-1])p(q,1,.9,h+.4,o.fe,d/2+.25,s*(o.fw/2+.3),-h/2,o.feg)}
      if(i===n-1){if(o.hem!==undefined)p(q,d+.8,w+.8,1.3,o.hem,0,0,-h+.5,o.hemg);
        if(o.rag)for(const s of [1,-1]){const r=Math.round(w/2.6),r2=Math.round(d/2.8);for(let j=0;j<r;j++){const l=.8+rnd(j*5+s*3+w)*o.rag;p(q,1.4,w/r-.5,l,j%2?o.c:o.d,s*(d/2-.6),-w/2+(j+.5)*w/r,-h-l/2+.2)}for(let j=0;j<r2;j++){const l=.8+rnd(j*7+s*5+d)*o.rag;p(q,d/r2-.5,1.4,l,j%2?o.d:o.c,-d/2+(j+.5)*d/r2,s*(w/2-.6),-h-l/2+.2)}}}
      chain.push(q);if(i<n-1)q=g(q,0,0,-h)}
    live.push((h2,t)=>{const f=M.flow,st=Math.abs(M.legL.rotation.y);chain.forEach((c,i)=>{c.rotation.y=f*.07+Math.sin(t*(1.6+4*f)-i*.8)*(.012+.03*f);c.rotation.x=Math.sin(t*1.2-i*.6)*.012+M.legL.rotation.y*.04-(M.swS||0)*.06*(i+1);c.scale.x=1+(i+1)*st*.05})});return chain};
  /* the wide end of a sleeve */
  const sleeve=(a,c,o={})=>{const w=o.w||7.4;p(a,w*.82,w*.82,5,c,0,0,-7.6);p(a,w,w,3.6,c,0,0,-10.8);p(a,w+.3,w+.3,.9,o.e===undefined?c:o.e,0,0,-12.4,o.g);p(a,w-1.6,w-1.6,.6,o.in===undefined?0x0c0a10:o.in,0,0,-12.7)};
  const arm=(a,c,hand,o={})=>{M.clear(a);p(a,o.w||4.4,o.w||4.4,o.l||12,c,0,0,-(o.l||12)/2);p(a,4,4,3.2,hand,0,0,-13.5);p(a,1.5,1.5,2.2,hand,2.2,0,-12.8)};
  /* a hood round a drawn head: closed sides, a rim round the face and a tip that droops behind */
  const hood=(c,rim,o={})=>{const H=M.head;for(const s of [1,-1]){p(H,13.5,1.3,16,c,1.6,s*10.9,7.4);p(H,2.2,2,15,rim,8.8,s*10,6.2,o.g)}p(H,2.2,18,2.2,rim,9.8,0,14.4,o.g);p(H,17,19,3,c,-1.6,0,20.2);p(H,10,12,2.6,c,-4,0,22.6);
    if(!o.flat){p(H,6,7,3,c,-7.6,0,24);p(H,5,5,3.4,o.d===undefined?c:o.d,-11.4,0,22.6);p(H,3.6,3.6,3.4,o.d===undefined?c:o.d,-14,0,19.6)}};
  const skull=(pa,x,y,z,s=1,eye=0x15161e,gl=0)=>{p(pa,4.4*s,4.6*s,3.6*s,0xe4dfc8,x,y,z);p(pa,3.6*s,3.4*s,1.5*s,0xccc6aa,x+.3*s,y,z-2.4*s);for(const k of [-1,1])p(pa,.6*s,1.3*s,1.4*s,eye,x+2.1*s,y+k*1.1*s,z-.1*s,gl);p(pa,.5*s,.7*s,.7*s,0x2a2824,x+2.1*s,y,z-1.3*s);for(const k of [-1,0,1])p(pa,.4*s,.35*s,1.1*s,0x4a463a,x+2.05*s,y+k*.9*s,z-2.6*s)};
  /* loose blocks redrawn every frame (flames, sparks, smoke, bubbles): fn(i,t,o) fills o {x,y,z,s,c} (s 0 hides one) */
  const motes=(pa,n,fn,o={})=>{const mat=loose(new MeshBasicMaterial({color:0xffffff}));mats.push(mat);const m=new InstancedMesh(UNIT,mat,n),O=new Object3D(),r={x:0,y:0,z:0,s:1,c:0xffffff};C.setHex(0xffffff);for(let i=0;i<n;i++)m.setColorAt(i,C);m.frustumCulled=false;pa.add(m);(M.vmeshes||(M.vmeshes=[])).push(m);m.userData.motes=1;
    live.push((h,t)=>{if(o.off){m.visible=!FLU.ready;if(FLU.ready)return}for(let i=0;i<n;i++){r.sx=r.sy=r.sz=0;fn(i,t,r,h);O.position.set(r.x,r.y,r.z);O.scale.set(r.sx||r.s||1e-4,r.sy||r.s||1e-4,r.sz||r.s||1e-4);O.updateMatrix();m.setMatrixAt(i,O.matrix);m.setColorAt(i,C.setHex(r.c))}m.instanceMatrix.needsUpdate=true;m.instanceColor.needsUpdate=true});return m};
  /* a flame standing on a point: cols from its heart to its tip. The owner's own flame nearest that colour (fires.js), flaring up in an attack and
     swaying on the move; the blocks are what is drawn until his picture has loaded. A small one inside another (n under 10) is only blocks. */
  const flame=(pa,x,y,z,o={})=>{const n=o.n||12,r=o.r||2,H=o.h||9,s=o.s||2.6,cols=o.cols||[0xffc858,0xff9a30,0xff641c,0xc03018],sp=o.sp||1.7;if(n>=10){const f=flameMesh(pa,x,y,z-H*.12,H*1.3,flameOf(cols[cols.length>>1]),'idle',rnd(n+x+z)*3);(M.vmeshes||(M.vmeshes=[])).push({material:{dispose(){}},dispose:f.dispose});/* the real fire there (bodyFires in realfires.js) */const burn={at:pa,p:[x,y,z-H*.12],h:H*1.3,colour:flameOf(cols[cols.length>>1]),k:1,mesh:f,on:true,flare:false};(M.burns||(M.burns=[])).push(burn);
      // the flame in the hand that pulls the string of the watcher's bow (bow.js) dies down while it pulls
      const pull=pa===M.armL||pa===M.hdL||pa.parent===M.hdL,A=f.geometry.attributes.aA;let k=1;
      live.push((h,t)=>{const b=pull&&M.wpnG&&M.wpnG.userData,q=b&&b.spare?1-b.k:1;if(q!==k){k=q;A.setW(0,H*1.3*k);A.needsUpdate=true}burn.k=k;burn.on=!(h.fp&&(pa===M.armL||pa===M.armR));burn.flare=!h.still&&!!(h.atk||h.anim==='attack'||h.anim==='cast'||h.anim==='charge'||h.anim==='beam');f.visible=FLU.ready&&k>.05&&burn.on;/* a fire on the shoulder is not in front of its own eyes */if(FLU.ready)f.userData.set(h.still?'idle':h.atk||h.anim==='attack'||h.anim==='cast'||h.anim==='charge'||h.anim==='beam'?'flare':h.moving?'sway':'idle',t)})}
    return motes(pa,n,(i,t,q)=>{const u=fr(t*sp+i/n+rnd(i)*.2),a=i*2.4+t*2,w=r*(1-u)*(.5+rnd(i+9)*.7);q.x=x+Math.cos(a)*w+(o.dx||0)*u*H;q.y=y+Math.sin(a)*w+(o.dy||0)*u*H;q.z=z+u*H;q.s=s*(1-u*.85)*(.6+rnd(i+4)*.6);q.c=cols[Math.min(cols.length-1,Math.floor(u*cols.length))]},{off:1})};
  /* strings, wires and lightning between two points given in the body's own frame: set(i,a,b,width) */
  const ropes=(n,c,glow)=>{const mat=loose(glow?new MeshBasicMaterial({color:c}):new MeshLambertMaterial({color:c}));mats.push(mat);const m=new InstancedMesh(UNIT,mat,n),O=new Object3D(),d=new Vector3(),z=new Vector3(0,0,1);m.frustumCulled=false;M.root.add(m);(M.vmeshes||(M.vmeshes=[])).push(m);for(let i=0;i<n;i++){O.scale.setScalar(1e-4);O.updateMatrix();m.setMatrixAt(i,O.matrix)}
    return{m,set(i,a,b,w){d.subVectors(b,a);const l=d.length()||1e-4;O.position.addVectors(a,b).multiplyScalar(.5);O.quaternion.setFromUnitVectors(z,d.divideScalar(l));O.scale.set(w,w,l);O.updateMatrix();m.setMatrixAt(i,O.matrix);m.instanceMatrix.needsUpdate=true}}};
  /* where a point of a part is in the body's own frame */
  const at=(o,x,y,z,out=new Vector3())=>{out.set(x,y,z);while(o&&o!==M.root){o.updateMatrix();out.applyMatrix4(o.matrix);o=o.parent}return out};
  /* A weapon in a hand. carry: how it is held between fights, up: the carry angle is the body's, so a tall weapon stays upright
     however the arm hangs. strike: how it lies along the arm in an attack ('along' its head leads, 'blade' it already runs down the arm, 'scythe'
     its long point leads). hang: it dangles and swings (a lantern). late: the part of an attack (0 to 1) before which it stays as it is
     carried. reach: how far its head is from the hand; in a swing the head is kept above the ground. */
  const STRIKE={along:new Quaternion().setFromEuler(new Euler(0,Math.PI,0)),blade:new Quaternion(),scythe:new Quaternion(Math.SQRT1_2,Math.SQRT1_2,0,0),keep:null};
  /* the arm as the hand has it: with an elbow (women.js) the forearm's turn is in it */
  const held=a=>a===M.armR&&M.hdR||a===M.armL&&M.hdL||a,carried=(a,out)=>{out.copy(a.quaternion);const e=a===M.armR?M.elR:a===M.armL?M.elL:0;return e?out.multiply(e.quaternion):out};
  const grip=(a,o={})=>{const G=g(held(a),o.x===undefined?1:o.x,o.y||0,o.z===undefined?-13.6:o.z),c=new Quaternion().setFromEuler(new Euler(...(o.carry||[0,0,0])));grips.push({G,a,c,o,k:0,s:STRIKE[o.strike||'along']});if(o.pv>0)G.visible=false;return G};
  M.grip=grip;const free=pa=>{const o=g(pa,0,0,0);(M.loose||(M.loose=[])).push(o);return o};const stance=(L,R)=>{M.stance={L,R}};
  const QA=new Quaternion(),QB=new Quaternion(),QC=new Quaternion(),QD=new Quaternion(),VA=new Vector3(),VB=new Vector3(),VC=new Vector3();
  const clear=q=>{VA.set(q.o.x===undefined?1:q.o.x,q.o.y||0,q.o.z===undefined?-13.6:q.o.z);at(held(q.a),VA.x,VA.y,VA.z,VB);carried(q.a,QC);for(let o=q.a.parent;o&&o!==M.root;o=o.parent)QC.premultiply(o.quaternion);
    VA.set(0,0,q.o.strike==='blade'?-1:1).applyQuaternion(QA).applyQuaternion(QC);const z=(2.4-VB.z)/q.o.reach;if(VA.z>=z||z>=.98)return;
    const f=Math.hypot(VA.x,VA.y),k=Math.sqrt(1-z*z);if(f<.05)VC.set(k,0,z);else VC.set(VA.x/f*k,VA.y/f*k,z);QD.setFromUnitVectors(VA,VC);QA.premultiply(QC);QA.premultiply(QD);QA.premultiply(QC.invert())};
  /* the villain's own fighting and walking (moves.js). V0 is the pose shown now, chasing the pose asked for; mv is how much of it shows */
  const who=key.replace(/-$/,''),mo0=MOVES[who]||HERO_MOVES[who]||FORM_MOVES[who],V0=new Array(MOVE_ROW).fill(0),V1=new Array(MOVE_ROW).fill(0),QW=new Quaternion(),QL=new Quaternion(),QX=new Quaternion();let mo=mo0;/* with the watcher's bow in hand everybody draws a bow (bow.js) */M.mv=0;M.wk=0;M.gather=0;M.burst=0;
  const hand=(a,S)=>{a.quaternion.slerp(S,M.mv)};
  /* A combo move's legs: an angle each from straight down in the world, so the standing leg stays under a body that leans back. A leg
     the move does not use keeps walking */
  const legs=(h,w,cm,rest)=>{const lift=Math.abs(V0[17])+Math.abs(V0[18])+Math.abs(V0[19])+Math.abs(V0[20]);if(!cm&&!rest&&lift<.02)return;const k=w*(rest?h.moving?clamp(lift*2,0,1):1:cm?clamp(lift*2,h.moving?0:.6,1):clamp(lift*3,0,1)),t=M.body.rotation.y,sp=V0[16];
    M.legL.rotation.y=lerp(M.legL.rotation.y,-(V0[17]+sp)-t,k);M.legR.rotation.y=lerp(M.legR.rotation.y,-(V0[18]-sp)-t,k);M.legL.rotation.x=V0[19]*w;M.legR.rotation.x=-V0[20]*w;M.body.rotation.x+=V0[21]*w};
  /* its hop, turn, flip and cartwheel: done (k is 1) when the blow lands. In a real jump the hop is small, and Reduced motion keeps only a little of it */
  const tumble=(h,w,cm,k0=h.k)=>{const k=clamp(k0===undefined?1:k0,0,1),s=k*k*(3-2*k),calm=h.still?.35:1;if(cm.hop)M.body.position.z+=Math.sin(Math.min(1,k)*Math.PI)*cm.hop*(h.air>=0?.3:1)*calm;if(h.still||k>=1)return;
    if(cm.spin){M.inner.rotation.z+=s*Math.PI*2*cm.spin;M.head.rotation.z*=1-Math.sin(k*Math.PI)}if(cm.flip)M.body.rotation.y+=s*Math.PI*2*cm.flip;if(cm.roll)M.body.rotation.x+=s*Math.PI*2*cm.roll};
  const fight=(h,t,e,first,down)=>{
    // the character screen has no fight behind it, only the attack's progress
    let act=h.act,u=h.u||0;if(act===undefined){if(h.anim==='attack'){act=(h.q||0)<.2?'wind':'hit';u=act==='wind'?1:((h.q||0)-.2)/.8}else if(h.anim==='cast')act='cast';else if(h.anim==='charge'){act='hold';u=h.chg||0}}
    if(down||!mo)act=null;
    // two minutes without a key: an act of its own (idle.js). A key ends it: the pose fades, and a spin or a flip is finished quickly
    const rest=act==='idle';let show=0;if(rest){show=h.idle?idlePose(who,h.idle.id,h.idle.t,V1,IS):0;M.tum=show&&(IS.cm.hop||IS.cm.spin||IS.cm.flip||IS.cm.roll)?{cm:IS.cm,k:IS.k}:null}else if(M.tum&&(act||(M.tum.k+=M.dt*6)>=1))M.tum=null;if(act){M.aimW=!rest||IS.aim;M.rest=rest}
    // third person: the second and third click have moves of their own, with legs, hops, turns and flips (COMBO_MOVES in moves.js)
    const go=act==='wind'||act==='hit',cm=h.cs>0&&go&&mo===mo0?comboOf(who,h):null,mv=cm||go&&PVW.on&&!h.act0&&M.mine!==false&&!M.worn&&POV_FIRST[who]||mo;if(act&&cm)M.cmLast=cm;
    const fast=act==='hit'||!!cm,want=rest?show:act?movePose(mv,act,u,t,V1):0,flip=mv&&mv.swap&&(h.n||0)%2===1&&(act==='wind'||act==='hit');
    if(flip){for(let i=0;i<3;i++){const r=V1[i],l=V1[3+i];V1[i]=i===1?l:-l;V1[3+i]=i===1?r:-r}V1[9]*=-1;const x=V1[13];V1[13]=V1[14];V1[14]=x;V1[16]*=-1}
    if(want){if(first||rest||M.mv<.03)for(let i=0;i<MOVE_ROW;i++)V0[i]=V1[i];else{const k=e(fast?48:15);for(let i=0;i<MOVE_ROW;i++)V0[i]+=(V1[i]-V0[i])*k}}
    M.mv=first||rest?want:M.mv+(want-M.mv)*e(want?fast?40:15:8);if(M.mv<.004)M.mv=0;
    // for the floating pieces in villains.js: gather while winding up, burst when it lets go
    const gw=act==='wind'||act==='hold';M.gather=first?(gw?u:0):M.gather+((gw?Math.min(1,u*1.4):0)-M.gather)*e(gw?12:30);M.burst=act==='hit'&&!down?Math.sin(Math.min(1,u/HIT.rest)*Math.PI):0;
    const w=M.mv;M.inner.position.x=V0[12]*w;M.armL.position.x=V0[14]*w;M.legL.rotation.z=M.legR.rotation.z=0;M.legL.rotation.x=M.legR.rotation.x=0;if(!w)return null;
    M.inner.rotation.z=lerp(M.inner.rotation.z,V0[9],w);M.body.rotation.y+=V0[10]*w;M.inner.position.z+=V0[11]*w;M.armR.position.x+=V0[13]*w;M.head.rotation.y+=V0[15]*w;M.head.rotation.z=lerp(M.head.rotation.z,-V0[9]*.8,w)+V0[22]*w;M.head.rotation.x+=V0[23]*w;M.body.position.z+=V0[24]*w;
    const tz=-V0[9]*.7*w,sp=V0[16]*w*(h.moving?.3:1);M.legL.rotation.z=M.legR.rotation.z=tz;M.legL.rotation.y-=sp;M.legR.rotation.y+=sp;
    legs(h,w,cm,M.rest);if(cm)tumble(h,w,cm);else if(M.tum)tumble(h,w,M.tum.cm,M.tum.k);
    if(!cm&&mo.spin&&act==='hit'&&!h.still){const k=clamp(u/.5,0,1),s=(1-(1-k)*(1-k))*Math.PI*2;M.inner.rotation.z+=s;M.head.rotation.z*=1-Math.sin(k*Math.PI)}
    pointTo(QX,V0[0],V0[1],V0[2]);hand(M.armR,QX);pointTo(QW,V0[6],V0[7],V0[8]);
    const tw=rest?(IS.two===undefined&&M.twk>.02?M.lastTwo:IS.two):act==='hold'?mo.twoHold:act==='wind'?mv.two[0]:act==='hit'?mv.two[u<HIT.land?0:1]:act==='cast'?mo.twoCast:M.lastTwo;M.lastTwo=tw;M.now=mv;M.twk=rest?(M.twk||0)+((IS.two===undefined?0:1)-(M.twk||0))*e(12):tw===undefined?0:1;pointTo(QL,V0[3],V0[4],V0[5]);
    // the left hand goes to the shaft of a weapon held in both
    if(tw!==undefined&&act!=='stun'&&act!=='scared'){const q=grips.find(x=>x.a===M.armR&&x.G.visible)||grips.find(x=>x.a===M.armR);VA.set(q&&q.o.x!==undefined?q.o.x:1,0,q&&q.o.z!==undefined?q.o.z:-13.6).applyQuaternion(M.armR.quaternion).add(M.armR.position);VB.set(0,0,-tw).applyQuaternion(QW).add(VA).sub(M.armL.position);
      const d=Math.hypot(VB.x,VB.y);M.armL.position.x+=clamp(VB.length()-13.6,-3,5)*w*VB.x/(VB.length()||1);pointTo(QX,Math.atan2(VB.y,VB.x),Math.atan2(VB.z,d),0);if(M.twk<.99)QX.slerp(QL,1-M.twk)}else QX.copy(QL);
    hand(M.armL,QX);return act};
  /* the small things that go with an idle act (a butterfly, a marshmallow): two lots of cubes in the body's own frame, lit and glowing, made the first
     time one is wanted */
  const IS={cm:{},k:1,two:undefined,aim:false},VH=new Vector3(),THINGS=190;let bits=null;
  const D={n:[0,0],put(x,y,z,s,c,g){const k=g?1:0,i=D.n[k],O=bits.o;if(i>=THINGS)return;D.n[k]++;O.position.set(x,y,z);if(s.length)O.scale.set(Math.max(s[0],.01),Math.max(s[1],.01),Math.max(s[2],.01));else O.scale.setScalar(Math.max(s,.01));O.updateMatrix();bits.m[k].setMatrixAt(i,O.matrix);bits.m[k].setColorAt(i,C.setHex(c))},
    hand(s,l,up,left){at(held(s==='R'?M.armR:M.armL),up||0,left||0,-l,VH);return[VH.x,VH.y,VH.z]},foot(s){at(s==='R'?M.legR:M.legL,1,0,-11.7,VH);return[VH.x,VH.y,VH.z]}};
  const things=h=>{const id=h.act==='idle'&&!h.dead&&h.idle;if(!id&&!(bits&&bits.on))return;
    if(!bits){bits={o:new Object3D(),m:[new MeshLambertMaterial({color:0xffffff}),new MeshBasicMaterial({color:0xffffff})].map(q=>{const mat=loose(q),m=new InstancedMesh(UNIT,mat,THINGS);mats.push(mat);C.setHex(0xffffff);for(let i=0;i<THINGS;i++)m.setColorAt(i,C);m.frustumCulled=false;m.userData.motes=1;M.root.add(m);(M.vmeshes||(M.vmeshes=[])).push(m);return m})}}
    D.n[0]=D.n[1]=0;bits.on=!!id;if(id)idleProps(who,id.id,id.t,D,M.root.scale.x,id.m,id.g);bits.m.forEach((m,k)=>{m.count=D.n[k];m.visible=D.n[k]>0;m.instanceMatrix.needsUpdate=true;m.instanceColor.needsUpdate=true})};
  M.tick=(h,t0)=>{mo=mo0&&M.wpnG&&M.wpnG.userData.spare?M.fig?HERO_MOVES.Ranger:WATCH_BOW:mo0;const first=M.lt===undefined,dt=first?1:clamp(t0-M.lt,0,.1);M.lt=t0;M.dt=dt;const t=h.still?0:t0,e=k=>1-Math.exp(-dt*k),down=!!(h.dead||h.dash>=0),/* a body set in one pose after another with no time between (pictures, tests): nothing eases in */posed=first||!!h.still&&!(dt>0);
    if(!!h.foe!==M.foe||M.foeW!==M.wpnG){M.foe=!!h.foe;M.foeW=M.wpnG;setFoe(M,M.foe)}
    // how far the cloth lifts back: a spring (rate 7, damping .5), so capes and tails swing a little past and settle when a run
    // starts or stops, plus the forward swing from the body's own speed changes (M.swF, poseLife in voxel.js)
    {const ft=(h.moving&&!h.dead?(h.anim==='run'||h.sprint?1:.55):h.dash>=0?.8:0)+(M.swF||0)*.35;if(first){M.flow=ft;M.flowV=0}else{M.flowV=(M.flowV||0)+(49*(ft-M.flow)-7*(M.flowV||0))*dt;M.flow=clamp(M.flow+M.flowV*dt,-.35,1.4)}}
    const wk=h.moving&&!down&&!(h.jump>=0)&&!(h.air>=0)&&h.anim!=='hit'?1:0;M.wk=posed?wk:M.wk+(wk-M.wk)*e(9);
    const w=down||h.hol?0:STANCE[h.anim]||0;/* a weapon put away (holster.js): the arms hang */M.sw=posed?w:(M.sw||0)+(w-(M.sw||0))*e(11);
    if(M.stance)for(const [a,s] of [[M.armL,M.stance.L],[M.armR,M.stance.R]]){const r=a.rotation,k=a===M.armR&&M.fig&&M.fig.bow?Math.min(1,M.sw*1.9):M.sw;/* the arm with a bow stays out at the side on the move too, so the bow is in sight from behind */r.set(lerp(r.x,s[0],k),lerp(r.y,s[1]+r.y*.3,k),lerp(0,s[2]||0,k))}
    if(mo0&&!down)GAITS[mo0.gait](M,M.wk,h.ph!==undefined?h.ph:(h.walk||0)/4*Math.PI*2,t);
    if(M.fig)grace(M,h,t,t0,dt,posed,down);
    // a blow knocks the head and shoulders back
    if(h.foe&&h.hit>0&&!down)M.body.rotation.y-=Math.min(.2,h.hit)*1.1;
    fight(h,t,e,first,down);if(M.fig)graceLimbs(M,h,t,down);
    const hit=!mo&&!down&&(h.anim==='attack'||h.anim==='charge'||h.anim==='beam'||h.atk&&!h.anim),busy=(h.anim==='charge'||h.anim==='beam')&&!h.act;
    for(const q of grips){if(q.o.pv){q.G.visible=M.mine!==false&&gripOn(q);if(!q.G.visible)continue}const own=mo&&!down&&!busy,on=!!(down||(mo?busy:hit)&&!(q.o.calm&&(h.mk==='cast'||!h.mk))&&!(q.o.late&&(h.q||0)<q.o.late)||h.fp);q.k=first?+on:q.k+((on?1:0)-q.k)*e(16);QA.copy(q.c);
      if(q.o.hang){const s=Math.sin(t*2.1)*.1+M.flow*Math.sin(t*9)*.14-M.burst*.5;QA.multiply(QB.setFromEuler(E.set(Math.sin(t*1.6)*.12,s,0)))}
      if(q.o.up||q.o.hang){carried(q.a,QB).invert();QA.premultiply(QB)}if(q.s)QA.slerp(q.s,q.k);
      // a flail (hang and pv) flies out along the swing while the blow lasts, and drops back
      const sw=q.o.hang?q.o.pv>0||q.o.flail?M.mv*Math.min(1,M.burst*1.8):0:M.mv;if(own&&sw&&q.s&&!(h.act==='stun'||h.act==='scared')&&M.aimW!==false){carried(q.a,QB).invert().multiply(q.a===M.armR?QW:QL);QB.multiply(q.s);QA.slerp(QB,sw)}
      if(q.o.reach&&(q.k>.01||M.mv>.01)&&!down)clear(q);q.G.quaternion.copy(QA);
      // fp: how first person holds it: k smaller, x y z moved, rz turned to its holder; halfway back while guarding
      const f1=q.o.fp;if(f1&&(h.fp||q.f1)){q.f1=!!h.fp;const u=h.fp?h.anim==='guard'?.5:1:0;q.G.scale.setScalar(1+((f1.k||1)-1)*u);q.G.position.set((q.o.x===undefined?1:q.o.x)+(f1.x||0)*u,(q.o.y||0)+(f1.y||0)*u,(q.o.z===undefined?-13.6:q.o.z)+(f1.z||0)*u);if(u&&f1.rz)q.G.rotateZ(f1.rz)}
      // a thrown flask is out of the hand for a moment
      if(own&&(M.now||mo).throws&&q.a===M.armR&&h.act==='hit'&&q.G.visible)q.G.visible=(h.u||0)<HIT.land||(h.u||0)>.85}
    aura.visible=!h.dead;for(const f of live)f(h,t);things(h)};
  M.join=()=>{bake();let i=0;const mesh=(map,kind,mat)=>map.forEach((l,pa)=>{const k=key+(LITE.now?'~lite':'')+'|'+kind+(i++);let geo=GEO.get(k);if(!geo){geo=joinGeo(l,M.tone,SMOOTH.who.has(String(key).replace(/-$/,'')));GEO.set(k,geo)}const m=new Mesh(geo,mat);m.castShadow=kind==='s';pa.add(m)});
    mesh(lists,'s',opaque);if(veils.size){const v=veilMat(M.veilO||.62);mats.push(v);mesh(veils,'v',v)}(M.vmats||(M.vmats=[])).push(opaque);M.boxes=0;lists.forEach(l=>{M.boxes+=l.length});lists.clear();veils.clear();
    const kill=M.dispose;M.dispose=()=>{kill();mats.forEach(m=>m.dispose())}};
  return{M,p,A,g,I,get H(){return M.head},get L(){return M.armL},get R(){return M.armR},aura,live,veil,pix,hull,cape,robe,sleeve,arm,hood,fix,light:!!LITE.now,skull,motes,flame,ropes,rod,at,grip,loose:free,stance,own:(...n)=>own.push(...n),eyes:(...c)=>{M.eyeCols=c},lerp,fr,rnd,v3:(x,y,z)=>new Vector3(x,y,z)}}
