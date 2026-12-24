/* Potions, pills and what stands on tables, turned on a lathe (owner request 2026-12-24: "re-draw all potions and its display on menu shops").
   The same four as the drawings of the display and the shop (potDraw in src/povhud.js): the round flask of life with its heart, the fast capsule with
   its bolt, the magic tablet with its star, the tall green tonic with a leaf on its label; jars of both pills and coins for the shelves, a mug and a candle
   for the tables. Until then they were three or four boxes each. Every one is a single smooth shape whose corners carry their colour, how much light of
   their own they have and whether they glow, as joinMat wants them (joined.js). They stand on z 0 and turn round z; built once per kind and detail and
   shared by every copy. Drawing only. */
import {BufferGeometry,BufferAttribute,Color,Matrix4,Matrix3,Vector3} from '../vendor/three.module.js';
import {rodOf} from './joined.js';

const TAU=Math.PI*2,C=new Color(),V=new Vector3(),D=new Color();
/* the outlines of the marks, about their middle, 1 high and wide at most; each can be filled from its middle */
const HEART=[...Array(22)].map((_,i)=>{const a=i/22*TAU,s=Math.sin(a);return[s*s*s*.98,(13*Math.cos(a)-5*Math.cos(2*a)-2*Math.cos(3*a)-Math.cos(4*a))/16+.08]}),
  STAR=[...Array(8)].map((_,i)=>{const a=i/8*TAU,r=i%2?.36:1;return[Math.sin(a)*r,Math.cos(a)*r]}),BOLT=[[.46,1],[-.74,-.2],[-.14,-.2],[-.46,-1],[.76,.28],[.2,.28]],
  LEAF=[[-.8,-.85],[-1,-.2],[-.72,.42],[-.1,.82],[.95,.95],[.98,.2],[.6,-.45],[0,-.85]],VEIN=[[-.3,-1.2],[.3,-1.2],[.12,.75],[-.12,.75]],SHINE=[...Array(12)].map((_,i)=>{const a=i/12*TAU;return[Math.cos(a)*.24,Math.sin(a)]});
function maker(){const P=[],N=[],K=[],L=[],I=[];let m4=null,m3=null;
  const put=(x,y,z,a,b,c,col,own,glow)=>{V.set(x,y,z);if(m4)V.applyMatrix4(m4);P.push(V.x,V.y,V.z);V.set(a,b,c);if(m3)V.applyMatrix3(m3);V.normalize();N.push(V.x*127,V.y*127,V.z*127);C.setHex(col);K.push(C.r*255,C.g*255,C.b*255);L.push(own*255,glow*255);return P.length/3-1};
  const api={
    /* everything after it is turned and moved by m */
    frame(m){m4=m;m3=m?new Matrix3().getNormalMatrix(m):null;return api},
    /* rings from the foot up: [radius, height, colour, light of its own, glow]. Two rings in one place make a step from one colour to the next */
    turn(R,n){const far=(i,d)=>{let j=i+d;while(R[j]&&Math.hypot(R[j][0]-R[i][0],R[j][1]-R[i][1])<1e-3)j+=d;return R[j]||R[i]},o=P.length/3;
      R.forEach(([r,z,c,own=.34,glow=0],i)=>{const u=far(i,1),v=far(i,-1),dr=u[0]-v[0],dz=u[1]-v[1];for(let j=0;j<n;j++){const a=j/n*TAU,x=Math.cos(a),y=Math.sin(a);put(x*r,y*r,z,r<.01?0:x*dz,r<.01?0:y*dz,r<.01?(i?1:-1):-dr,c,own,glow)}
        if(i)for(let j=0;j<n;j++){const a=o+(i-1)*n+j,b=o+(i-1)*n+(j+1)%n;if(R[i-1][0]>.01)I.push(a,a+n,b);if(r>.01)I.push(b,a+n,b+n)}});return api},
    /* a mark on the side: outline O, k high and wide, q turned in its own plane, on a round body whose radius at height z is rad(z); at: the way it faces, z0: its middle */
    mark(O,{k,kx=k,at=0,z0,rad,up=.14,q=0,col,own=.6,glow=.45}){const c=Math.cos(q),s=Math.sin(q),pt=(u,v)=>{const x=(u*c-v*s),z=z0+(u*s+v*c),r=rad(z)+up,a=at+x/Math.max(1,rad(z0)),e=.05,sl=(rad(z+e)-rad(z-e))/(2*e);return put(Math.cos(a)*r,Math.sin(a)*r,z,Math.cos(a),Math.sin(a),-sl,col,own,glow)};return fan(O,k,kx,pt)},
    /* the same on a flat face that looks along s times y */
    plate(O,{k,kx=k,s=1,y,z0=0,col,own=.6,glow=.45}){return fan(O,k,kx,(u,v)=>put(u*s,y*s,z0+v,0,s,0,col,own,glow))},
    add(m,own=.34){const o=P.length/3;for(let i=0;i<m.P.length;i+=3){D.setRGB(m.K[i]/255,m.K[i+1]/255,m.K[i+2]/255);put(m.P[i],m.P[i+1],m.P[i+2],m.N[i],m.N[i+1],m.N[i+2],D.getHex(),own,0)}for(const i of m.I)I.push(i+o);return api},
    done(){const g=new BufferGeometry();g.setAttribute('position',new BufferAttribute(new Float32Array(P),3));g.setAttribute('normal',new BufferAttribute(new Int8Array(N),3,true));g.setAttribute('color',new BufferAttribute(new Uint8Array(K.map(v=>Math.round(v))),3,true));g.setAttribute('lit',new BufferAttribute(new Uint8Array(L.map(v=>Math.round(v))),2,true));g.setIndex(new BufferAttribute(new Uint16Array(I),1));g.userData.shared=1;g.userData.keep=1;return g}};
  // from the middle out in two steps, so it bends with the body
  const fan=(O,k,kx,pt)=>{const n=O.length,mid=pt(0,0),a=O.map(([u,v])=>pt(u*kx*.5,v*k*.5)),b=O.map(([u,v])=>pt(u*kx,v*k)),V3=i=>[P[i*3],P[i*3+1],P[i*3+2]],tri=(i,j,l)=>{const [x,y,z]=V3(i),[u,v,w]=V3(j),[p,q,r]=V3(l),nx=(v-y)*(r-z)-(w-z)*(q-y),ny=(w-z)*(p-x)-(u-x)*(r-z),nz=(u-x)*(q-y)-(v-y)*(p-x);
      // the game's shapes are wound the other way round, as its picture is mirrored (flipBox)
      nx*N[i*3]+ny*N[i*3+1]+nz*N[i*3+2]>0?I.push(i,l,j):I.push(i,j,l)};
    for(let i=0;i<n;i++){const j=(i+1)%n;tri(mid,a[i],a[j]);tri(a[i],b[i],b[j]);tri(a[i],b[j],a[j])}return api};
  return api}
/* the radius of a turned body at height z */
const radOf=R=>z=>{for(let i=1;i<R.length;i++){const a=R[i-1],b=R[i];if(z<=b[1]&&b[1]>a[1]+1e-6)return a[0]+(b[0]-a[0])*Math.max(0,Math.min(1,(z-a[1])/(b[1]-a[1])))}return R[R.length-1][0]};
const GL=0xa8ccd8,GD=0x7aa4b4,WH=0xc2dbe4,CK=0x8f5a2e,CK2=0xb67a45,GOLD=0xdc9f2a,GOLD2=0x9c6616,PAPER=0xe6d6ac;
/* cork, lip and neck, the same on every bottle: from height z, the neck r wide */
const neck=(z,r)=>[[r,z,GD],[r,z+1.5,GL],[r,z+1.5,WH],[r+.9,z+1.7,WH],[r+1,z+2.6,WH],[r+.4,z+3,WH],[r-.2,z+3,CK],[r-.05,z+4.9,CK2],[0,z+5.1,CK2]];
const mix=(a,b,k)=>C.setHex(a).lerp(D.setHex(b),k).getHex();
/* the drink's colours: light, plain, deep, dark */
const drink=c=>c===undefined?[0xff9a94,0xf0404c,0xc01e34,0x7c0a1d]:[mix(c,0xffffff,.42),c,mix(c,0x101018,.24),mix(c,0x101018,.5)];
const KINDS={
  flask(n,col){const [a,b,d,e]=drink(col),R=[[0,0,e,.4,.3],[3.4,0,e,.4,.3],[5,.7,e,.4,.3],[6.3,2.4,d,.45,.4],[7,4.9,b,.5,.45],[6.9,6.7,b,.5,.45],[6.2,8.6,b,.5,.45],[5.5,9.5,a,.5,.45],[5.5,9.5,GL],[4.4,10.5,GL],[3.4,11.1,GD],[2.4,11.8,GD],[2.4,11.8,GOLD2],[3.2,11.9,GOLD],[3.2,13.1,GOLD],[2.2,13.3,GOLD2],...neck(13.3,2.1)],rad=radOf(R),M=maker().turn(R,n);
    for(const at of [0,Math.PI]){if(col===undefined)M.mark(HEART,{k:2.7,at,z0:5,rad,col:0xfff2ee,glow:.6});M.mark(SHINE,{k:2.8,at:at+1,z0:6.4,rad,col:0xffffff,own:.8,glow:.85})}return M.done()},
  tonic(n){const [a,b,d,e]=drink(0x55b83e),CR=PAPER,R=[[0,0,e,.4,.3],[3.8,0,e,.4,.3],[4.7,.8,d,.45,.4],[4.8,3,d,.45,.4],[5,3,0xc98f36],[5,3.6,0xc98f36],[5,3.6,CR],[5,8.4,CR],[5,8.4,0xc98f36],[5,9,0xc98f36],[4.8,9,b,.5,.45],[4.8,11.6,b,.5,.45],[4.4,12.6,a,.5,.45],[4.4,12.6,GL],[3.6,13.3,GL],[2.2,14.2,GD],[2.8,14.2,CK2],[2.8,15.3,CK],...neck(15.3,1.9)],rad=radOf(R),M=maker().turn(R,n);
    for(const at of [0,Math.PI]){M.mark(LEAF,{k:2.1,at,z0:6,rad,col:0x3f9a3a,glow:.2});M.mark(VEIN,{k:2,kx:.5,at,z0:6,rad,up:.2,q:-.75,col:0xdaf5b8});M.mark(SHINE,{k:1.5,kx:1.3,at:at+.95,z0:11,rad,col:0xffffff,own:.8,glow:.85})}return M.done()},
  /* a capsule, half cream and half blue, leaning; the bolt stands upright on both its sides */
  fast(n){const c=0xf4f8fc,g=0xc4d2de,b=0x2f83ea,l=0x8ecbff,d=0x174aa8,T=.8,R=[[0,-8.6,g,.45,.3],[2.7,-8,c,.45,.3],[4.1,-6.7,c,.45,.3],[4.6,-4.8,c,.45,.3],[4.6,-.4,c,.45,.3],[4.6,-.4,d],[4.9,-.3,d],[4.9,.4,d],[4.9,.4,b,.5,.45],[4.9,4.7,b,.5,.45],[4.3,6.8,l,.5,.45],[2.8,8.2,l,.5,.45],[0,8.8,l,.5,.45]],rad=radOf(R),M=maker().frame(new Matrix4().makeRotationY(T).setPosition(0,0,9.4)).turn(R,n);
    for(const s of [1,-1])M.mark(BOLT,{k:5.8,kx:5.8,at:s*Math.PI/2,z0:0,rad,up:.3,q:-s*T,col:0xffd61f,own:.7,glow:.7});return M.done()},
  /* a thick round tablet on its edge, a bright star on both faces */
  magic(n){const l=0xd9aaff,b=0xa95cf2,d=0x5a1ea4,e=0x7a36c8,H=[[0,-2.5,b,.5,.45],[4.7,-2.5,b,.5,.45],[4.7,-2.5,d],[5.3,-2.5,d],[5.3,-2.5,l,.5,.45],[6.4,-2,l,.5,.45],[7.1,-.9,e,.45,.35]],R=[...H,...H.slice().reverse().map(([r,z,...o])=>[r,-z,...o])],M=maker().frame(new Matrix4().makeRotationX(-Math.PI/2).setPosition(0,0,8.4)).turn(R,n);
    M.frame(new Matrix4().setPosition(0,0,8.4));for(const s of [1,-1])M.plate(STAR,{k:4.5,s,y:2.75,col:0xfff0b4,own:.8,glow:.9});return M.done()},
  /* a jar with a cork lid, full of pills; mark: what is on its label */
  jar(n,col,O){const [a,b,d]=drink(col),CR=PAPER,R=[[0,0,d,.4,.3],[4.8,0,d,.4,.3],[5.7,.8,d,.45,.4],[5.8,3,b,.5,.4],[6,3,CR],[6,9,CR],[5.8,9,b,.5,.4],[5.7,11.8,a,.5,.45],[5.7,11.8,GL],[5.2,13,GL],[4.2,13.6,WH],[4.8,13.8,WH],[4.8,14.8,WH],[4.1,14.8,CK],[4.3,17,CK2],[0,17.2,CK2]],rad=radOf(R),M=maker().turn(R,n);
    for(const at of [0,Math.PI])M.mark(O,{k:2.5,kx:O===BOLT?2.3:2.5,at,z0:6,rad,col:d,own:.4,glow:.1});return M.done()},
  jarFast:n=>KINDS.jar(n,0x3f92f0,BOLT),jarMagic:n=>KINDS.jar(n,0xa95cf2,STAR),
  /* pewter, or wood with iron hoops; ale up to under the rim */
  mug(n,col){const w=col===undefined?0xa9b0ba:col,l=mix(w,0xffffff,.3),d=mix(w,0x101018,.35),R=[[0,0,d],[2.1,0,d],[2.4,.4,d],[2.4,1,d],[2.4,1,w],[2.3,4.2,l],[2.3,4.2,d],[2.5,4.3,d],[2.5,5,l],[2.1,5.1,l],[2,4.4,d],[0,4.4,0xf0d9a0,.5]];
    return maker().turn(R,n).add(rodOf([[2.2,0,4,.7,.8,w],[3.6,0,4,.7,.8,w],[4.2,0,2.9,.7,.8,w],[3.7,0,1.7,.7,.8,w],[2.3,0,1.3,.7,.8,w]],5,.1)).done()},
  /* a few gold coins, one on the other */
  coins(n){const R=[[0,0,GOLD2]];for(let i=0;i<4;i++){const q=2.7-(i%2)*.16,z=i*.8;R.push([q,z,GOLD2],[q,z+.14,GOLD,.4,.15],[q,z+.66,GOLD,.4,.15],[q,z+.8,GOLD2])}R.push([2.1,3.2,0xffe08a,.45,.2],[0,3.2,0xffe08a,.45,.2]);return maker().turn(R,n).done()},
  /* a thick candle with a run of wax on a small dish; its flame stands at z 7.6 */
  candle(n){const W=0xe4d6b4,w=0xc4b088;return maker().turn([[0,0,GOLD2],[3,0,GOLD2],[3.6,.7,GOLD],[3.3,.9,GOLD],[2.7,.5,GOLD2],[1.8,.5,w,.5],[1.75,2.6,W,.5],[1.95,3,W,.55],[1.75,3.6,W,.55],[1.7,6.6,W,.6,.15],[1.3,7,W,.6,.3],[.9,6.7,0xffe9b0,.7,.5],[.25,6.7,0x2a1a10],[.25,7.7,0x2a1a10],[0,7.8,0x2a1a10]],n).done()}};
const GEO=new Map();
/* kind: a name above; n: sides (fewer where many stand together or far away); col: another drink (flask) or make (mug) */
export function potGeo(kind,n=16,col){const key=kind+'|'+n+'|'+(col===undefined?'':col);let g=GEO.get(key);if(!g)GEO.set(key,g=KINDS[kind](n,col));return g}
/* what lies on the ground as loot (PROP_SHAPES' names): which of them it is */
export const POT_LOOT={lootPotion:'flask',lootFast:'fast',lootMagic:'magic',lootStamina:'tonic',thrown:'flask'},POT_KINDS=Object.keys(KINDS).filter(k=>k!=='jar');
/* how high each stands */
export const potTall=kind=>{const g=potGeo(kind,8);if(!g.boundingBox)g.computeBoundingBox();return g.boundingBox.max.z};
