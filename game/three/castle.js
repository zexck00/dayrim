/* The haven's castle and the watchtower in blocks (rebuilt 2026-12-22, owner request: "fewer poles, especially in the middle; a higher,
   well-designed sloped roof that can be seen from below; a whole new interior; intact walls with large windows; different, unique castles
   for heroes and villains"). Until then the castle was a low hall under a second castle of towers, in voxel.js.
   One hall, the same size for both sides (HAVEN in game.js, whose walls are solid): tall walls with large glazed windows, one steep roof
   from wall to wall and not a single post on the floor. Everything stands along the walls, so the middle is free.
   - Heroes, Haven Castle: warm stone, an oak hammer-beam roof with a blue, starred ceiling and iron wheels of candles, a rose window over
     the great hearth, blue slates outside, a round tower with a blue cone on each corner.
   - Villains, Dread Keep: built inside the ribs of a giant beast. Bone ribs climb a pointed black vault to a spine that breaks through the
     ridge, a horned skull hangs over the throne, the windows are tall red slits, the corner towers end in claws, and the gate is a jaw.
   Seen from the third-person view everything stays up, inside and out. The views from above lift the roof and take the two walls on the
   camera's side away down to a low stub (nothing is squeezed any more). The watchtowers are models of their own (towerModel): one against the hall's east wall, one alone in a corner of the map.
   Since the owner's request of 2026-12-22 (b5, b6) the hall has an inside of its own, apart from the stone outside: panelled walls and a
   boarded ceiling under the slates, a back door in the north wall, and in its north-east corner the way into the tower.
   Drawing only: the stations open the haven's own menus (effects3d.js vxSafe). */
import {BufferGeometry,BufferAttribute,Group,Mesh,MeshLambertMaterial,Object3D} from '../vendor/three.module.js';
import {joinMat,veilMat,PVW,LITE} from './joined.js';
import {rigBase,CHAR_GLOW} from './voxel.js';
import {weld} from './animals.js';
import {GROUND,thinMaterial} from './weather.js';
import {FLU,RF} from './fires.js';
import {F3,solidBunch} from './flame3d.js';
import {potGeo} from './potions.js';
import {LITF,fireU,flamesOf,setFires,fireLit} from './flamelight.js';
/* A fire on something that holds it (a wall iron, a bowl, a candle): the owner's inferno flame in both castles (his request, 2026-12-22), since
   2026-12-25 the sculpted 3D one of his package (flame3d.js); the old blocks until his pictures have loaded. A candle and a phone get the thinner one. s: the size of the old block, whose foot is where the flame stands. */
const inferno=(M,g,x,y,z,s)=>{const B=M.bunch||(M.bunch=new Map());const thin=LITE.now||s<4.5;let q=B.get(g);if(!q)B.set(g,q=[]);let f=q[thin?1:0];if(!f){f=q[thin?1:0]=solidBunch(g,48,thin);f.userData.real=s>=4.5;M.flames.push(f);const d=M.dispose;M.dispose=()=>{d();f.dispose()}}f.userData.add(x,y,z-s*.6,s*(s>12?2.5:s>4.5?2.9:2.3),'inferno',s>12?'dance':'idle',M.flames.length*.37%3)};

/* a building is lit by its own flames (flamelight.js): lit(M,shape) before its materials are made, mats(U,n) for them, burns(M) once it is built, shine(M,h) at every pose */
const lit=(M,shape)=>M.U=fireU(M.fac,shape),mats=(U,n=3)=>Array.from({length:n},()=>fireLit(joinMat(),U)),burns=M=>{flamesOf(M,M.U);M.farMat=()=>fireLit(joinMat(),M.U)},shine=(M,h)=>{M.U.uFat.value.set(h.x,h.y,0);LITF.now.push(M.U)};
const TAU=Math.PI*2,clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const hash=(a,b)=>{const q=Math.sin(a*12.9898+b*78.233)*43758.5453;return q-Math.floor(q)};
/* The layout for a castle of w by d: stage maps have the large one, the hand-laid story maps the small one (HAVEN_SIZE in game.js; test-three
   checks both). Station spots, from the castle's middle: along the walls, clear of the row where players start and respawn (+60,+30 and
   west of it, 30 apart). wall: the walls' height; ridge: the roof's; t: how thick the walls are; cor: the corner towers' radius */
function layout(w,d,cor,back,ty){const hx=w/2,hy=d/2;return{w,d,cor,back,bdoor:64,ty,wall:170,ridge:Math.round(170+hx*.62),t:12,course:10,doorW:96,doorH:84,
  stations:[{k:'shop',x:Math.round(hx-70),y:Math.round(-hy*.3),label:'Shop',col:0xe0503a},{k:'weapons',x:Math.round(70-hx),y:Math.round(hy*.32),label:'Weapons',col:0xffa02a},{k:'gym',x:Math.round(hx-78),y:Math.round(hy*.5),label:'Gym',col:0x6fd06f},{k:'save',x:Math.round(hx*.42),y:Math.round(66-hy),label:'Save',col:0x4a8ae0}],
  spawn:{x:60,y:30},bed:{x:Math.round(48-hx),y:Math.round(66-hy)},chim:{x:Math.round(hx*.3),z:Math.round(170+hx*.62)+26}}}
export const HOUSE=Object.assign(layout(620,500,34,-177,-156),{small:layout(420,340,24,-126,-85),
  // the two looks; the names float over the gate
  looks:{
    hero:{name:'Haven Castle',stone:[0xd3c19c,0xc6b48e,0xddcda8,0xb9a680],mortar:0x8a7a5a,roof:[0x3a5488,0x34497a,0x44619a],base:0x9a8864,lit:0xeee0bc,trim:0xd9a22a,banner:0x2a4a9a,emblem:0xf0c84a,glass:0xffe0a0,panes:[0x4a8ae0,0xf0c84a,0xe05a4a,0x5ac08a],carpet:0x2c4a9a,carpet2:0xd9a22a,floor:[0xe2d9c2,0xc9bfa6],fire:0xff8a2a,fire2:0xffd05a,wood:0x8a6038,dark:0x5a3a22,metal:0xb8c0c8},
    villain:{name:'Dread Keep',stone:[0x3c3f48,0x33363e,0x484b55,0x2b2d34],mortar:0x121318,roof:[0x1e1d24,0x26242c,0x17161c],base:0x222228,lit:0x5e616c,trim:0x8a1a1a,banner:0x7a1010,emblem:0xe8e0d0,glass:0xff5a2a,panes:[0xc01a1a,0xff5a2a,0x7a0e2a,0xe03a1a],carpet:0x6a0e0e,carpet2:0x2a0606,floor:[0x2a2630,0x1e1a24],fire:0x3cae54,fire2:0xa0f08a,wood:0x2e221e,dark:0x17120f,metal:0x4a4650,bone:[0xd8ccb0,0xc4b698,0xe6dcc4]}}});
export const houseAt=w=>w<HOUSE.w?HOUSE.small:HOUSE;
/* the watchtower, from its own middle (WATCH in game.js; test-three checks the two against each other): the shaft, the platform's edge, its
   height, where the ladder hangs and where a climber stands under it, all on the side across from the door; in: the shaft's radius; door: half the doorway's width */
export const TOWER={r:64,in:52,crown:66,h:400,ladder:47,foot:34,door:26,doorH:84};
/* floating icons, block by block: [w,d,h,colour,x,y,z(centre),glow]; the shop's is a potion (potions.js): [which, x, y, z(foot), size] */
const HOUSE_ICONS={
  shop:[['flask',0,0,-9,1.1]],
  weapons:[[2.4,1.4,16,0xc8d0d8,0,0,3,1],[1,1.6,13,0xffffff,0,0,4,1],[9,2.4,1.8,0xd9a22a,0,0,-5.6],[2,2,5,0x6a4a2a,0,0,-9],[2.8,2.8,2,0xd9a22a,0,0,-12.4]],
  gym:[[14,1.8,1.8,0xa8b0b8,0,0,0],[3,6,6,0x3a3a44,-6,0,0],[3,6,6,0x3a3a44,6,0,0],[1.6,7,7,0x55555e,-8.4,0,0],[1.6,7,7,0x55555e,8.4,0,0]],
  tower:[[3.4,3,9,0xf0c84a,0,0,-4,1],[13,3,3,0xd9a22a,0,0,1.8,1],[8.4,3,3,0xf0c84a,0,0,4.6,1],[3.8,3,3,0xffe9a0,0,0,7.4,1]],
  save:[[12,2,12,0x2a5aa0,0,0,0],[6,2.2,4,0xc8d0d8,0,0,3.6],[2,2.4,3,0x2a5aa0,1.4,0,3.6],[8,2.2,4.4,0xf0ece0,0,0,-3.2],[6,2.4,.8,0x6a8ab0,0,0,-2.6],[1.6,2.2,1.6,0x1a3a70,-5,0,5]]
};
/* Static blocks of one group joined into at most three meshes: floor stones, everything else, and what glows. Each corner keeps its own colour
   (joinMat in joined.js), so a castle of three thousand blocks costs a few dozen draw calls (until 2026-12-13 one mesh per colour, 240 of them).
   mats: [floor, rest, glow]. keep: meshes left alone (animated ones). A turned thing (pot) brings its own colours. Returns the new geometries, for dispose. */
function mergeParts(group,mats,floor=[],keep){const by=new Map(),made=[];
  for(const m of group.children.slice()){if(!m.isMesh||m.children.length||(keep&&keep.has(m))||!m.geometry.index)continue;m.updateMatrix();const k=m.material.isMeshBasicMaterial?2:floor.includes(m.material.color.getHex())?0:1;if(!by.has(k))by.set(k,[]);by.get(k).push(m)}
  for(const [kind,ms] of by){let nv=0,ni=0;for(const m of ms){nv+=m.geometry.attributes.position.count;ni+=m.geometry.index.count}
    const P=new Float32Array(nv*3),N=new Float32Array(nv*3),K=new Uint8Array(nv*3),L=new Uint8Array(nv*2),I=new Uint32Array(ni);let v=0,k=0;
    for(const m of ms){const g=m.geometry.clone().applyMatrix4(m.matrix),p=g.attributes.position.array,n=g.attributes.normal.array,ix=g.index.array,c=m.material.color,e=v+g.attributes.position.count;P.set(p,v*3);N.set(n,v*3);for(let q=0;q<ix.length;q++)I[k+q]=ix[q]+v;
      for(let q=v;q<e;q++){K[q*3]=c.r*255+.5;K[q*3+1]=c.g*255+.5;K[q*3+2]=c.b*255+.5;L[q*2]=CHAR_GLOW*255+.5;L[q*2+1]=kind===2?255:0}if(g.attributes.lit){K.set(g.attributes.color.array,v*3);L.set(g.attributes.lit.array,v*2);for(let q=v*3;q<e*3;q++)N[q]/=127}v=e;k+=ix.length;g.dispose();group.remove(m)}
    const geo=new BufferGeometry();geo.setAttribute('position',new BufferAttribute(P,3));geo.setAttribute('normal',new BufferAttribute(N,3));geo.setAttribute('color',new BufferAttribute(K,3,true));geo.setAttribute('lit',new BufferAttribute(L,2,true));geo.setIndex(new BufferAttribute(I,1));
    const one=new Mesh(geo,mats[kind]);one.castShadow=kind<2;group.add(one);made.push(geo)}
  return made}
/* a bottle, a jar, a mug (potions.js) on its foot at x, y, z, in a group that mergeParts joins. s: its size, a: the way its label looks, n: its sides */
const POT=new MeshLambertMaterial(),pot=(g,kind,x,y,z,s=1,a=0,n=9,col)=>{const m=new Mesh(potGeo(kind,n,col),POT);m.position.set(x,y,z);m.rotation.z=a;m.scale.setScalar(s);g.add(m);return m};
/* the size at which each fits a shelf 13 units high */
const POT_FIT={flask:.58,tonic:.55,jarFast:.58,jarMagic:.58};
/* The Dread Keep's flag (owner request 2026-12-18, laid out in Sculta first): ten strips of dark red cloth with a black hem and a swallowtail,
   and the villains' mark on both faces, a horned skull with burning eyes (H horn, S bone, E eye). Each block keeps its strip as userData.k
   (0 to 4, the old five-strip scale) so poseHouse ripples the cloth and the mark together. Until then five loose slabs and a white square. */
const DREAD_MARK=['H......H','HH....HH','.HSSSSH.','SSSSSSSS','SEESSEES','SEESSEES','SSS..SSS','.SSSSSS.','.S.SS.S.','..SSSS..'];
// the blocks go in one group per strip, and houseModel joins each strip (about a dozen meshes, not 87)
function dreadFlag(part,f){const sw=3.7,c=1.85,hem=0x1a0808,S=[];for(let i=0;i<10;i++){const g=new Group();g.userData.k=i*4/9;f.add(g);S.push(g)}
  for(let i=0;i<10;i++){const x=2+sw*i+sw/2,g=S[i];for(const [t,b] of i<9?[[11,-11]]:[[11,3.2],[-3.2,-11]]){part(g,sw+.05,1.2,t-b,i%2?0x5a0c0c:0x7a1010,x,0,(t+b)/2);
    if(t===11)part(g,sw+.05,1.5,1.4,hem,x,0,10.3);if(b===-11)part(g,sw+.05,1.5,1.4,hem,x,0,-10.3)}}
  DREAD_MARK.forEach((row,r)=>[...row].forEach((ch,k)=>{if(ch==='.')return;const x=2+sw*3+k*c+c/2;part(S[Math.floor((x-2)/sw)],c+.02,1.7,c+.02,{H:0xc8b48a,S:0xe8e0d0,E:0xff2a1a}[ch],x,0,8.925-r*c,ch==='E'?1:0)}))}
/* A round tower's parts, shared by the castle's corners and the watchtower */
function roundKit(part,L,evil){const st=L.stone;
  const ring=(g,x,y,R,h,z,col,n=12,t=5,glow)=>{const wd=2*R*Math.tan(Math.PI/n)+.8;for(let k=0;k<n;k++){const a=k/n*TAU;part(g,t,wd,h,typeof col==='function'?col(k):col,x+Math.cos(a)*(R-t/2),y+Math.sin(a)*(R-t/2),z,glow).rotation.z=a}};
  const disc=(g,x,y,r,h,c,z,glow)=>{const q=r*1.64;part(g,q,q,h,c,x,y,z,glow);part(g,q,q,h,c,x,y,z,glow).rotation.z=Math.PI/4};
  const pick=(x,y,z)=>st[Math.floor(hash(x+z*.37,y-z)*st.length)];
  let wn=0;const gl=()=>{const on=!evil||wn++%3===0;return[on?L.glass:0x101218,on]};// villain windows are mostly dark, one in three burns
  const winR=(g,x,y,R,a,z,ht)=>{const c=Math.cos(a),sn=Math.sin(a),[gc,go]=gl();part(g,1.6,evil?3:5,ht,gc,x+c*(R+.2),y+sn*(R+.2),z,go).rotation.z=a;part(g,2.4,evil?5:7,2,evil?L.lit:L.trim,x+c*(R+.6),y+sn*(R+.6),z+ht/2+1.2).rotation.z=a};
  const cone=(g,x,y,r,ht,z)=>{const n=10;for(let k=0;k<n;k++){const u=k/n;disc(g,x,y,Math.max(1.2,r*(Math.pow(1-u,1.15)*.96+.04)),ht/n+.4,L.roof[k%L.roof.length],z+(k+.5)*ht/n)}part(g,1.4,1.4,16,0x3a3a40,x,y,z+ht+7);part(g,3.4,3.4,3.4,L.trim,x,y,z+ht+3,1);part(g,1,12,8,L.banner,x,y+6.5,z+ht+11)};
  return{ring,disc,pick,gl,winR,cone}}
/* a straight beam from point a to point b: tw thick across, th deep */
const beamKit=part=>(g,a,b,tw,th,c,glow)=>{const dx=b[0]-a[0],dy=b[1]-a[1],dz=b[2]-a[2],q=Math.hypot(dx,dy),m=part(g,Math.hypot(q,dz),tw,th,c,(a[0]+b[0])/2,(a[1]+b[1])/2,(a[2]+b[2])/2,glow);m.rotation.set(0,-Math.atan2(dz,q),Math.atan2(dy,dx),'ZYX');return m};

export function houseModel(fac,w0){
  const M=rigBase(),{part,inner}=M,A=houseAt(w0||HOUSE.w),L=HOUSE.looks[fac==='villain'?'villain':'hero'],evil=fac==='villain',st=L.stone,beam=beamKit(part);
  M.house=1;M.fac=evil?'villain':'hero';M.at=A;M.inner.position.z=0;M.body.position.z=0;M.doorA=0;M.roofK=0;M.lastT=null;M.flames=[];
  const {w,d,wall,ridge,course,t:T,doorW,doorH}=A,hx=w/2,hy=d/2,big=w>500;
  const sub=g=>{const q=new Group();g.add(q);return q},out=sub(inner),roof=sub(inner),grounds=sub(inner),gN=sub(inner),gW=sub(inner),gS=sub(inner),gE=sub(inner),doorL=sub(gS),doorR=sub(gS),glass=[gN,gW,gS,gE].map(sub);
  // the two walls on the camera's side (south and east), with the towers at their ends: taken away in the views from above while you are inside
  const cN=sub(inner),cS=sub(inner);M.roof=roof;M.front=[gS,gE,cS];M.doors=[doorL,doorR];M.glass=glass;
  const {ring,disc,pick,winR,cone}=roundKit(part,L,evil);
  const flame=(g,x,y,z,s,c)=>{inferno(M,g,x,y,z,s);const k=s>6?.72:1,one=(q,h,dx,dy,dz,col)=>{const m=part(g,q,q,h,col,x+dx,y+dy,z+dz,1);M.flames.push(m);return m};c=c||L.fire;if(s>6){one(s*.42,s*.9,s*.2,s*.16,s*.62,L.fire2)}return one(s*k,s*1.2*k,0,0,0,c)};
  /* ---- the roof's line: heroes a straight steep pitch, villains a pointed vault that bends as it climbs. prof: points from the eaves (1,0)
     to the ridge (0,1) as shares of the half width and of the rise ---- */
  const prof=evil?[[1,0],[.95,.26],[.82,.5],[.62,.7],[.34,.87],[0,1]]:[[1,0],[0,1]],top=evil?ridge+Math.round(hx*.16):ridge,rise=top-wall,rp=(k,s=1)=>[s*prof[k][0]*hx,wall+prof[k][1]*rise];
  const halfAt=z=>{const u=(z-wall)/rise;for(let k=1;k<prof.length;k++)if(u<=prof[k][1]){const [a,b]=prof[k-1],[c,e]=prof[k];return hx*(a+(c-a)*(u-b)/(e-b))}return 0};
  M.top=top;
  // ---- floor: big stone tiles, a long carpet from the gate to the far wall, and a great emblem in the middle ----
  {const n=big?16:12,m=big?13:10,tw=(w-T*2)/n,td=(d-T*2)/m;for(let j=0;j<m;j++)for(let i=0;i<n;i++)part(inner,tw-.4,td-.4,1,L.floor[(i+j)%2],-hx+T+(i+.5)*tw,-hy+T+(j+.5)*td,.5)}
  {const cl=d-T*2-70,cy=22;part(inner,64,cl,.6,L.carpet,0,cy,1.3);part(inner,56,cl-6,.7,L.carpet2,0,cy,1.5);part(inner,50,cl-10,.8,L.carpet,0,cy,1.7)}
  const RR=big?74:52;
  if(evil){const n=28;for(let k=0;k<n;k++){const a=k/n*TAU;part(inner,RR*.2,3,.6,0xb02aff,Math.cos(a)*RR,Math.sin(a)*RR,2.5,1).rotation.z=a+Math.PI/2}for(let k=0;k<5;k++){const a=k/5*TAU-Math.PI/2,b=a+TAU*2/5;beam(inner,[Math.cos(a)*RR,Math.sin(a)*RR,2.5],[Math.cos(b)*RR,Math.sin(b)*RR,2.5],2.4,.5,0xff3a24,1)}}
  else{for(let k=0;k<24;k++){const a=k/24*TAU;part(inner,RR*.27,4,.6,L.trim,Math.cos(a)*RR,Math.sin(a)*RR,2.4).rotation.z=a+Math.PI/2}for(let k=0;k<8;k++){const a=k/8*TAU,r=k%2?RR*.55:RR*.92;for(let q=0;q<5;q++)part(inner,r/5+.5,(k%2?9:13)*(1-q/5)+1,.7,k%2?0x4a72c0:L.emblem,Math.cos(a)*r*(q+.5)/5,Math.sin(a)*r*(q+.5)/5,2.6+k%2*.1).rotation.z=a}disc(inner,0,0,9,.8,0xffffff,3)}
  /* ---- the walls: courses of stone over a dark core, one block thick, with real openings. holes: {c: middle, w, z0, z1, arch: how much of the
     height is the pointed (or round) top}. Along x (horiz) at y=at, or along y at x=at ---- */
  const open=(h,z)=>{if(z<h.z0||z>h.z1)return 0;const zs=h.z1-h.arch;if(z<=zs)return h.w/2;const u=(z-zs)/h.arch;return h.w/2*(evil?Math.pow(1-u,.62):Math.sqrt(Math.max(0,1-u*u)))};
  const lens=[46,34,54,40,30,50];
  const wallRow=(g,u0,u1,at,z,hh,horiz,holes,c)=>{let spans=[[u0,u1]];for(const h of holes){const q=open(h,z);if(q<1)continue;spans=spans.flatMap(([a,b])=>h.c+q<=a||h.c-q>=b?[[a,b]]:[[a,h.c-q],[h.c+q,b]].filter(([x,y])=>y-x>1))}
    for(const [a0,b0] of spans){const put=(a,b,t,col,z1,h1)=>horiz?part(g,b-a,t,h1,col,(a+b)/2,at,z1):part(g,t,b-a,h1,col,at,(a+b)/2,z1);put(a0,b0,T-2,L.mortar,z,hh);
      let a=a0,k=(c*3+Math.round(Math.abs(a0)))%lens.length;while(a<b0-.5){let len=Math.min(lens[k%lens.length],b0-a);if(b0-a-len<10)len=b0-a;put(a+.4,a+len-.4,T,st[Math.floor(hash(a+len/2+at,z)*st.length)],z,hh-.7);a+=len;k++}}};
  const face=(g,u0,u1,at,horiz,holes)=>{for(let c=0;c<wall/course;c++)wallRow(g,u0,u1,at,(c+.5)*course,course,horiz,holes,c)};
  /* a window: a stone sill and frame, bars, coloured panes in its top that glow, clear panes below (veil: see-through, they shut the weather out) */
  const winIn=(g,G,h,at,horiz,side)=>{const box=(ww,tt,hh,col,u,z,glow,off=0)=>horiz?part(g,ww,tt,hh,col,u,at+off,z,glow):part(g,tt,ww,hh,col,at+off,u,z,glow),zs=h.z1-h.arch,n=h.w>46?3:2;
    box(h.w+10,T+7,4,L.lit,h.c,h.z0-2);for(const s of [-1,1])box(4,T+3,zs-h.z0,L.lit,h.c+s*(h.w/2+1),(zs+h.z0)/2);
    for(let k=0;k<6;k++){const z=zs+(k+.5)*h.arch/6,q=open(h,z);for(const s of [-1,1])box(5,T+3,h.arch/6+1,L.lit,h.c+s*(q+1.4),z)}
    for(let k=1;k<n;k++){const u=h.c-h.w/2+k*h.w/n;box(2.6,4,zs-h.z0+h.arch*.45,evil?0x15151a:L.lit,u,h.z0+(zs-h.z0+h.arch*.45)/2)}for(let z=h.z0+26;z<=zs+1;z+=evil?30:26)box(h.w,3.4,2,evil?0x15151a:L.lit,h.c,z);
    for(let k=0;k<7;k++){const z=zs+(k+.5)*h.arch/7,q=open(h,z)-1;if(q<2)continue;const m=Math.max(1,Math.round(q/6));for(let i=0;i<m;i++)box(2*q/m-.8,1.6,h.arch/7-.8,L.panes[(k*2+i+Math.round(h.c))%4&3],h.c-q+(i+.5)*2*q/m,z,1)}
    const v=horiz?part(G,h.w,1,zs-h.z0,L.glass,h.c,at,(zs+h.z0)/2):part(G,1,h.w,zs-h.z0,L.glass,at,h.c,(zs+h.z0)/2);v.castShadow=false};
  const nS=big?4:3,sideW=big?64:52,win=(c,ww,z0=54,z1=evil?160:152)=>({c,w:evil?ww*.62:ww,z0,z1,arch:evil?46:ww*.5});
  const sideH=Array.from({length:evil?nS+2:nS},(_,i,n=evil?nS+2:nS)=>win(-hy+42+(i+.5)*(d-84)/n,sideW)),endX=big?[-222,-132,132,222]:[-138,138],endH=endX.map(x=>win(x,big?56:44)),gate={c:0,w:doorW,z0:-1,z1:doorH+34,arch:34};
  const tw=TOWER,bk=A.back,ty=A.ty,sideE=sideH.filter(h=>Math.abs(h.c-ty)>h.w/2+tw.door+8),endN=endH.filter(h=>Math.abs(h.c-bk)>h.w/2+A.bdoor/2+8),arch={c:ty,w:tw.door*2,z0:-1,z1:tw.doorH+4,arch:18},rear={c:bk,w:A.bdoor,z0:-1,z1:104,arch:30};
  face(gW,-hy,hy,-hx+T/2,false,sideH);face(gE,-hy,hy,hx-T/2,false,[...sideE,arch]);face(gN,-hx+T,hx-T,-hy+T/2,true,[...endN,rear]);face(gS,-hx+T,hx-T,hy-T/2,true,[...endH,gate]);
  sideH.forEach(h=>winIn(gW,glass[1],h,-hx+T/2,false));sideE.forEach(h=>winIn(gE,glass[3],h,hx-T/2,false));endN.forEach(h=>winIn(gN,glass[0],h,-hy+T/2,true));endH.forEach(h=>winIn(gS,glass[2],h,hy-T/2,true));
  /* the hall's own walls (b5): in front of the stone, a wainscot of panels with a rail over it, and painted plaster above, so the inside is a
     building of its own and not the back of the outside. in: which way the hall is */
  const pan=evil?[0x2c2028,0x241a22]:[0x7a5230,0x6c4728],pls=evil?[0x40343e,0x3a2f39,0x463a45]:[0xefe4c8,0xe8dcbe,0xf2e9d0],rowIn=(g,u0,u1,at,horiz,inw,holes,z,hh,cols,step)=>{const zm=z+hh/2;let spans=[[u0,u1]];for(const h of holes){const q=Math.max(open(h,z+1),open(h,z+hh-1));if(q>=1)spans=spans.flatMap(([a,b])=>h.c+q<=a||h.c-q>=b?[[a,b]]:[[a,h.c-q],[h.c+q,b]].filter(([x,y])=>y-x>1))}
    for(const [a,b] of spans){const m=Math.max(1,Math.round((b-a)/step));for(let i=0;i<m;i++){const w1=(b-a)/m,u=a+(i+.5)*w1,c=cols[Math.floor(hash(u,zm)*cols.length)%cols.length];horiz?part(g,w1-.3,2.6,hh,c,u,at+inw*(T/2+1),zm):part(g,2.6,w1-.3,hh,c,at+inw*(T/2+1),u,zm)}}};
  const lining=(g,u0,u1,at,horiz,inw,holes)=>{for(let k=0;k<3;k++)rowIn(g,u0,u1,at,horiz,inw,holes,3+k*14,13.6,pan,18);rowIn(g,u0,u1,at,horiz,inw*1.25,holes,45,4,[L.trim],60);for(let z=49;z<wall-12;z+=11)rowIn(g,u0,u1,at,horiz,inw,holes,z,11,pls,58)};
  lining(gW,-hy+T,hy-T,-hx+T/2,false,1,sideH);lining(gE,-hy+T,hy-T,hx-T/2,false,-1,[...sideE,arch]);lining(gN,-hx+T,hx-T,-hy+T/2,true,1,[...endN,rear]);lining(gS,-hx+T,hx-T,hy-T/2,true,-1,[...endH,gate]);
  // ---- the gables at both ends climb to the ridge, each with a great round window ----
  const roseR=big?46:30,roseZ=wall+(evil?rise*.36:rise*.34),gh=16;
  for(const [g,G,y] of [[gN,glass[0],-hy+T/2],[gS,glass[2],hy-T/2]]){
    for(let z=wall,c=0;z<top-6;z+=gh,c++){const zm=z+gh/2,q=halfAt(zm)-3;if(q<4)break;const v=Math.abs(zm-roseZ)<roseR?Math.sqrt(roseR*roseR-(zm-roseZ)**2):0,hole=v?[{c:0,w:v*2,z0:0,z1:1e4,arch:1}]:[];wallRow(g,-q,q,y,zm,gh,true,hole,c);rowIn(g,-q+4,q-4,y,true,y<0?1:-1,v?[{c:0,w:v*2+4,z0:0,z1:1e4,arch:1}]:[],z,gh,pls,70)}
    for(let k=0;k<20;k++){const a=k/20*TAU,m=part(g,6,T+5,roseR*TAU/20+1.5,L.lit,Math.cos(a)*(roseR+1),y,roseZ+Math.sin(a)*(roseR+1));m.rotation.y=-a}
    if(evil){// an eye: a slit of a pupil in rings of red
      for(const [r,c] of [[.9,L.panes[2]],[.66,L.panes[0]],[.42,L.panes[1]]])for(let k=0;k<14;k++){const a=k/14*TAU,m=part(g,roseR*.2,1.6,r*roseR*TAU/14,c,Math.cos(a)*r*roseR*.93,y,roseZ+Math.sin(a)*r*roseR*.93,1);m.rotation.y=-a}part(g,roseR*.28,3,roseR*1.3,0x0a0608,0,y,roseZ);part(g,roseR*.12,3.4,roseR*.9,0xffe04a,0,y,roseZ,1)}
    else{for(let k=0;k<8;k++){const a=k/8*TAU;for(const [r,s,i] of [[.76,.3,k],[.45,.24,k+1]]){const m=part(g,roseR*s,1.6,roseR*r*.62,L.panes[i&3],Math.cos(a)*r*roseR,y,roseZ+Math.sin(a)*r*roseR,1);m.rotation.y=-a}const b=a+Math.PI/8,m=part(g,roseR*.95,4,2.2,L.lit,Math.cos(b)*roseR*.5,y,roseZ+Math.sin(b)*roseR*.5);m.rotation.y=-b}part(g,roseR*.3,3,roseR*.3,L.emblem,0,y,roseZ,1)}
    for(let k=1;k<prof.length;k++)for(const s of [-1,1]){const a=rp(k-1,s),b=rp(k,s);beam(g,[a[0],y,a[1]+6],[b[0],y,b[1]+6],T+8,7,L.lit)}}
  // the walls' top: a moulded band inside and out, buttresses outside between the windows
  for(const [g,s] of [[gW,-1],[gE,1]]){part(g,T+8,d,5,L.lit,s*(hx-T/2),0,wall-1);part(g,T+4,d-T,3,evil?L.trim:L.banner,s*(hx-T/2),0,wall-8);for(let i=0;i<=sideH.length;i++){const y=-hy+42+i*(d-84)/sideH.length;if(s>0&&Math.abs(y-ty)<tw.r+12)continue;part(g,12,16,wall-40,L.base,s*(hx+5),y,(wall-40)/2);part(g,8,12,20,st[1],s*(hx+3),y,wall-32);if(evil)part(g,3,3,26,0x14101a,s*(hx+5),y,wall-26)}}
  for(const [g,y,s] of [[gN,-hy+T/2,-1],[gS,hy-T/2,1]]){part(g,w,T+6,4,L.lit,0,y,wall);for(const u of big?[-268,-177,-90,90,177,268]:[-95,95])if(s>0||Math.abs(u-bk)>A.bdoor/2+12)part(g,16,12,wall-40,L.base,u,s*(hy+5),(wall-40)/2)}
  // a plinth all round; it stays as the low stub when the front walls are taken away
  const foot=(g,a,b,at,horiz)=>horiz?part(g,b-a,T+3,16,L.base,(a+b)/2,at,8):part(g,T+3,b-a,16,L.base,at,(a+b)/2,8);foot(inner,-hy,hy,-hx+T/2,false);foot(inner,-hy,ty-tw.door,hx-T/2,false);foot(inner,ty+tw.door,hy,hx-T/2,false);foot(inner,-hx,bk-A.bdoor/2,-hy+T/2,true);foot(inner,bk+A.bdoor/2,hx,-hy+T/2,true);
  for(const s of [-1,1]){if(s>0) for(const q of [-1,1])part(inner,(w-doorW)/2,T+3,16,L.base,q*(w+doorW)/4,hy-T/2,8)}
  /* ---- the roof: slates outside, boards inside, on trusses that spring from the walls ---- */
  const over=14,len=d+20;
  for(const s of [-1,1])for(let k=1;k<prof.length;k++){const a=rp(k-1,s),b=rp(k,s),dx=b[0]-a[0],dz=b[1]-a[1],l=Math.hypot(dx,dz),rows=Math.max(1,Math.round(l/(evil?30:32))),A0=k===1?-over/l:0,cols=big?7:5;
    const n=[s*Math.abs(dz)/l,Math.abs(dx)/l];/* outwards */
    for(let r=0;r<rows;r++){const u0=r===0?A0:r/rows,u1=(r+1)/rows,p=u=>[a[0]+dx*u,a[1]+dz*u],q0=p(u0),q1=p(u1);
      for(let c=0;c<cols;c++){const y=-len/2+(c+.5)*len/cols;if(s>0&&k===1&&r===0&&Math.abs(y-ty)<tw.r+len/cols/2){/* the slates stop at the tower's wall */const z=Math.min(1,18/Math.abs(dx)+.02),qa=p(z);if(z<u1)beam(roof,[qa[0]+n[0]*11,y,qa[1]+n[1]*11],[q1[0]+n[0]*8,y,q1[1]+n[1]*8],len/cols-.5,5,L.roof[c%3]);continue}const lift=8+(r%2?.6:0)+hash(r*7+k,c)*1.2;beam(roof,[q0[0]+n[0]*(lift+3),y,q0[1]+n[1]*(lift+3)],[q1[0]+n[0]*lift,y,q1[1]+n[1]*lift],len/cols-.5,5,L.roof[Math.floor(hash(c+k*3,r+s)*3)])}
      // the ceiling's boards
      const i0=p(Math.max(0,u0)),cc=evil?[0x1a171e,0x231f28][r%2]:[0x2e4a86,0x35549a][r%2];beam(roof,[i0[0]+n[0]*3,0,i0[1]+n[1]*3],[q1[0]+n[0]*3,0,q1[1]+n[1]*3],d-T*2-1,3,cc);
      if(!evil){beam(roof,[q1[0]-s*3,0,q1[1]-1],[q1[0]+s*3,0,q1[1]-1],d-T*2,6,L.wood);
        // gold stars between the timbers
        for(let i=0;i<(big?9:6);i++){const u=u0+(u1-u0)*(.2+hash(i,r+s*9)*.6),y=(-.47+.94*(i+hash(r,i)*.7)/(big?9:6))*d,z=1.4+hash(i*3,r)*2,m=beam(roof,[a[0]+dx*u-dx/l*z,y,a[1]+dz*u-dz/l*z],[a[0]+dx*u+dx/l*z,y,a[1]+dz*u+dz/l*z],z*2,1.4,L.emblem,1);m.position.x+=n[0]*.6;m.position.z+=n[1]*.6}}}}
  const bays=big?6:4,by=i=>-hy+T+10+i*(d-T*2-20)/(bays-1);
  if(!evil){
    // oak hammer-beam trusses: a wall post on a corbel, a short hammer beam, a curved brace, a rafter to the ridge and a collar high up. Nothing comes lower than the walls' top third
    for(let i=0;i<bays;i++){const y=by(i);for(const s of [-1,1]){const X=q=>s*(hx-T)*q;part(roof,9,9,46,L.wood,X(1)-s*5,y,wall-24);part(roof,12,12,8,L.lit,X(1)-s*6,y,wall-50);part(roof,hx*.3,9,9,L.wood,X(.85),y,wall+2);part(roof,8,10,8,L.trim,X(.7),y,wall+2);
        beam(roof,[X(1)-s*6,y,wall-42],[X(.8),y,wall-2],7,7,L.dark);beam(roof,[X(.71),y,wall+4],[X(.71),y,wall+rise*.29-4],8,8,L.wood);
        beam(roof,[X(1),y,wall+2],[0,y,top-6],9,10,L.wood);const arc=[[.71,.1],[.62,.3],[.46,.48],[.24,.6],[0,.64]];for(let k=1;k<arc.length;k++)beam(roof,[X(arc[k-1][0]),y,wall+rise*arc[k-1][1]],[X(arc[k][0]),y,wall+rise*arc[k][1]],7,8,L.dark)}
      part(roof,hx*.62,8,8,L.wood,0,y,wall+rise*.69);part(roof,8,8,rise*.28,L.wood,0,y,wall+rise*.83);part(roof,12,12,7,L.trim,0,y,wall+rise*.63)}
    part(roof,12,d-T*2,12,L.wood,0,0,top-9);
    // two iron wheels of candles, high over the hall, and long banners between the trusses
    for(const y of big?[-hy*.42,hy*.42]:[0]){const R=big?44:30,z=wall+18;for(let k=0;k<16;k++){const a=k/16*TAU;part(roof,4,R*.41,4,0x3a3a42,Math.cos(a)*R,y+Math.sin(a)*R,z).rotation.z=a;if(k%2===0){part(roof,3,3,6,0xf0ece0,Math.cos(a)*R,y+Math.sin(a)*R,z+5);flame(roof,Math.cos(a)*R,y+Math.sin(a)*R,z+10,3.4)}}for(const a of [0,Math.PI/2])part(roof,R*2,3,3,0x3a3a42,0,y,z).rotation.z=a;for(const s of [-1,1])beam(roof,[s*R*.9,y,z+2],[0,y,wall+rise*.6],1.4,1.4,0x3a3a42)}
    for(let i=0;i<bays-1;i++)for(const s of [-1,1]){const y=(by(i)+by(i+1))/2,x=s*(hx-T-22);part(roof,1.6,24,54,i%2?L.banner:0x8a2a30,x,y,wall+2);part(roof,2.2,10,10,L.emblem,x,y,wall+10);part(roof,2.2,28,3,L.trim,x,y,wall+30);part(roof,2,24,3,L.trim,x,y,wall-24)}
  }else{
    // the beast's ribs: bone arches from the foot of the walls to the spine, thinner as they climb, and the spine itself with its spikes through the ridge
    for(let i=0;i<bays+1;i++){const y=-hy+T+14+i*(d-T*2-28)/bays;for(const s of [-1,1]){const P=[[s*(hx-T-3),8],[s*(hx-T-5),wall*.55],...prof.map(([a,b])=>[s*Math.max(0,a*hx-T-4),wall+b*rise-9])];for(let k=1;k<P.length;k++){const q=15-k*1.1;beam(roof,[P[k-1][0],y,P[k-1][1]],[P[k][0],y,P[k][1]],q,q,L.bone[(k+i)%3])}for(let k=2;k<P.length-1;k++)part(roof,17-k,17-k,17-k,L.bone[2],P[k][0],y,P[k][1])}}
    for(let i=0;i<(big?17:12);i++){const n=big?17:12,y=-hy+20+i*(d-40)/(n-1);part(roof,26,(d-40)/n-5,18,L.bone[i%3],0,y,top-14);part(roof,44,6,7,L.bone[1],0,y,top-14);const h=26+Math.sin(i/(n-1)*Math.PI)*26;for(let k=0;k<3;k++)part(roof,8-k*2.4,12-k*3.4,h/3+.5,L.bone[(i+k)%3],0,y+k*3,top+8+(k+.5)*h/3)}
    for(const [x,y] of big?[[-150,-90],[150,-90],[-150,90],[150,90]]:[[-100,0],[100,0]]){const z=wall+12;beam(roof,[x,y,z+12],[x,y,wall+rise*.62],1.8,1.8,0x4a4650);part(roof,24,24,3,0x2a2830,x,y,z-6);for(let k=0;k<8;k++){const a=k/8*TAU;part(roof,2,2,20,0x3a3640,x+Math.cos(a)*12,y+Math.sin(a)*12,z+3)}part(roof,26,26,3,0x2a2830,x,y,z+13);flame(roof,x,y,z+1,9)}
  }
  part(roof,evil?14:9,len+2,evil?8:7,evil?0x101014:L.trim,0,0,top+11);
  if(!evil){// dormers on the slates, gilded points along the ridge
    const u=.4,x0=hx*(1-u),z0=wall+rise*u;for(const s of [-1,1])for(let i=0;i<3;i++){const y=(i-1)*d*.3;part(roof,30,26,22,st[2],s*(x0+12),y,z0+20);part(roof,9,26,22,st[2],s*(x0+22.5),y,z0);part(roof,1.4,12,14,L.glass,s*(x0+27.6),y,z0+19,1);for(let k=0;k<5;k++)part(roof,34,30*(1-k/5),4.2,L.roof[k%3],s*(x0+11),y,z0+33+k*4)}for(let i=0;i<7;i++)part(roof,2.4,2.4,14,L.trim,0,(i-3)*d/7,top+20)}
  // ---- a round tower on every corner: heroes a blue cone, villains a claw of four bent horns ----
  [[-1,-1],[1,-1],[-1,1],[1,1]].forEach(([a,b],i)=>{const g=i===0?cN:cS,R=A.cor,x=a*hx,y=b*hy,H=wall+(evil?96:58),n=14;ring(g,x,y,R+2.5,12,6,L.base,n,8);for(let z=12;z<H;z+=16){const zz=z,hh=Math.min(16,H-z);ring(g,x,y,R,hh,z+hh/2,k=>pick(x+k,y,zz),n,7)}for(const z of [62,wall+4])ring(g,x,y,R+1.6,3,z,L.lit,n,3);
    for(let z=44,q=0;z<H-18;z+=40,q++)for(const c of [0,1.3,-1.3])winR(g,x,y,R,Math.atan2(b,a)+c+(q%2?.3:0),z,18);disc(g,x,y,R-3,3,st[3],H-1);ring(g,x,y,R+3.5,7,H+3,st[2],n,7);
    if(!evil){for(let k=0;k<n;k+=2){const q=k/n*TAU;part(g,6,7,8,st[2],x+Math.cos(q)*(R+1),y+Math.sin(q)*(R+1),H+10)}cone(g,x,y,R+5,big?112:80,H+6)}
    else{for(let k=0;k<4;k++){const q=k/4*TAU+Math.PI/4,P=[[R-2,H+4],[R+13,H+32],[R+10,H+62],[R-8,H+88]];for(let j=1;j<4;j++)beam(g,[x+Math.cos(q)*P[j-1][0],y+Math.sin(q)*P[j-1][0],P[j-1][1]],[x+Math.cos(q)*P[j][0],y+Math.sin(q)*P[j][0],P[j][1]],15-j*3.6,15-j*3.6,L.bone[j%3])}part(g,16,16,10,0x2a2830,x,y,H+9);flame(g,x,y,H+22,16)}});
  // ---- the gate: two leaves that swing (hinged on the sides), an arch; heroes with lamps and banners, villains with teeth ----
  [[doorL,-1],[doorR,1]].forEach(([g,s])=>{const W=doorW/2;g.position.set(s*W,hy-T/2,0);for(let k=0;k<5;k++){const c=(k+.5)*W/5,q=c/W,z=doorH-1+34*(evil?1-Math.pow(q,1/.62):Math.sqrt(1-q*q));part(g,W/5-.5,4,z,k%2?L.wood:L.dark,-s*(W-c),0,z/2)}
    for(const z of [16,48,80])part(g,W-3,5.4,4,L.metal,-s*W/2,0,z);if(evil)for(let k=0;k<4;k++)for(const z of [16,48,80])part(g,3,7,3,0xc02020,-s*(6+k*11),0,z,1);else part(g,5,7,9,L.trim,-s*(W-8),0,44)});
  for(let k=0;k<13;k++){const a=(k/12)*Math.PI,z=doorH+Math.sin(a)*37,x=-Math.cos(a)*(doorW/2+4),m=part(gS,11,T+9,15,k%2?L.lit:st[2],x,hy-T/2,z);m.rotation.y=a-Math.PI/2;if(evil&&k>0&&k<12){part(gS,6,6,20-Math.abs(k-6),L.bone[k%3],x*.86,hy+4,z-14);part(gS,3.4,3.4,9,L.bone[2],x*.86,hy+4,z-28+Math.abs(k-6))}}
  for(const s of [-1,1]){part(gS,11,T+9,doorH,L.lit,s*(doorW/2+4),hy-T/2,doorH/2);const x=s*(doorW/2+22);if(evil){part(gS,20,5,86,L.banner,x,hy+4,96);part(gS,12,6,12,L.emblem,x,hy+5,112);part(gS,3,6.4,3,0xff2a1a,x-3,hy+5.4,113,1);part(gS,3,6.4,3,0xff2a1a,x+3,hy+5.4,113,1)}else{part(gS,20,3,86,L.banner,x,hy+2,96);part(gS,13,4,13,L.emblem,x,hy+2.4,112);part(gS,22,5,4,L.trim,x,hy+2,140);part(gS,20,3.4,4,L.trim,x,hy+2,55)}
    part(gS,5,9,5,L.metal,s*(doorW/2+22),hy+5,42);part(gS,9,9,4,L.metal,s*(doorW/2+22),hy+9,42);flame(gS,s*(doorW/2+22),hy+9,49,7)}
  /* ================= inside ================= everything stands along the walls; the middle is free */
  const nY=-hy+T,sY=hy-T,wX=-hx+T,eX=hx-T,k0=big?1:.7;
  // the far wall: heroes the great hearth under the rose window, villains the throne under the beast's skull
  if(!evil){const W=110*k0;part(inner,W+44,46,4,st[3],0,nY+22,3);for(const s of [-1,1]){part(inner,18,26,62,st[1],s*W/2,nY+13,31);part(inner,24,30,6,L.lit,s*W/2,nY+14,64);part(inner,22,28,6,L.base,s*W/2,nY+14,8)}part(inner,W+40,34,10,L.lit,0,nY+16,72);part(inner,W+30,26,6,L.trim,0,nY+14,80);part(inner,W-16,4,60,0x1c1410,0,nY+2,32);
    for(let k=0;k<5;k++)part(inner,40-k*3,9,9,k%2?L.wood:L.dark,(k%3-1)*9,nY+12+k%2*7,9+Math.floor(k/2)*8);for(let k=0;k<6;k++)flame(inner,(k-2.5)*11*k0,nY+13+k%2*6,24+(k%3)*7,9+k%3*3);
    for(let z=84,k=0;z<150;z+=11,k++)part(inner,W+16-k*9,22-k,11.4,st[k%4],0,nY+10,z+5);part(inner,34,4,40,L.banner,0,nY+24,110);part(inner,20,5,20,L.emblem,0,nY+24.5,114);
    for(const s of [-1,1]){const x=s*(W/2+34);part(inner,26,26,24,0x8a3a34,x,nY+48,14);part(inner,8,26,46,0x8a3a34,x+s*12,nY+48,25);for(const q of [-1,1])part(inner,26,6,32,0x74302c,x,nY+48+q*13,18)}}
  else{const G=(ww,dd,hh,c,x,y,z,gw)=>part(inner,ww*k0,dd*k0,hh*k0,c,x*k0,nY+y*k0,z*k0,gw);G(170,72,7,st[3],0,34,3.5);G(140,56,7,st[1],0,27,10.5);G(110,42,6,0x5a0a0a,0,22,16);
    G(46,30,18,0x1a161e,0,22,28);G(46,8,84,0x1a161e,0,8,60);for(const s of [-1,1]){G(10,34,30,L.bone[1],s*26,22,38);G(13,13,13,L.bone[2],s*26,38,56);G(4,2,4,0xff2a1a,s*26-3,45,57,1);G(4,2,4,0xff2a1a,s*26+3,45,57,1);for(let k=0;k<4;k++)G(7-k,7-k,18,L.bone[k%3],s*(26+k*7),8,96+k*15)}
    // the skull: brow, eyes, a long snout with teeth, two horns that sweep out along the wall
    const z0=150,X=(ww,dd,hh,c,x,y,z,gw)=>part(gN,ww*k0,dd*k0,hh*k0,c,x*k0,nY+y*k0,z0+(z-150)*k0,gw);X(84,34,34,L.bone[0],0,16,162);X(70,46,16,L.bone[2],0,24,180);X(46,56,26,L.bone[1],0,38,142);X(38,44,14,L.bone[2],0,34,120);for(const s of [-1,1]){X(20,4,17,0x0a0608,s*22,35,160);X(9,5,8,0xff3a1a,s*21,36,160,1);X(6,4,10,0x0a0608,s*8,67,146);
      for(let k=0;k<5;k++)X(5,5,12,L.bone[2],s*(6+k*4.4),64-k*9,127);const H=[[40,176],[78,194],[112,222],[124,262]];for(let k=1;k<4;k++)beam(gN,[s*H[k-1][0]*k0,nY+16*k0,z0+(H[k-1][1]-150)*k0],[s*H[k][0]*k0,nY+(16+k*5)*k0,z0+(H[k][1]-150)*k0],(26-k*6)*k0,(26-k*6)*k0,[0x3a3230,0x2a2422,0x4a403c][k-1])}
    for(const s of [-1,1]){part(inner,18,18,22,0x2a2830,s*100*k0,nY+44,11);part(inner,30,30,8,0x3a3640,s*100*k0,nY+44,26);flame(inner,s*100*k0,nY+44,38,16)}}
  // the chimney on the outside of the far wall
  {const c=A.chim;part(gN,26,18,c.z,st[1],c.x,-hy-6,c.z/2);part(gN,32,24,6,L.lit,c.x,-hy-6,c.z);for(const s of [-1,1])part(gN,9,12,12,evil?L.bone[1]:L.base,c.x+s*8,-hy-6,c.z+8)}
  // the bed, in the north-west corner: a canopy bed (villains: black wood, blood-red sheets)
  {const B=A.bed,bw=46,bl=66,sh=evil?0x5a0e18:0x3a5ab0,s2=evil?0x3a0a10:0xe8e4d8;part(inner,bw+4,bl+4,10,L.wood,B.x,B.y,5);part(inner,bw,bl,8,s2,B.x,B.y,13);part(inner,bw+1,bl*.62,3,sh,B.x,B.y+bl*.19,18);part(inner,bw-12,14,6,0xf4f0e6,B.x,B.y-bl/2+10,19);part(inner,bw+4,5,40,L.dark,B.x,B.y-bl/2-1,20);
    for(const [a,b] of [[-1,-1],[1,-1],[-1,1],[1,1]])part(inner,4,4,62,L.wood,B.x+a*bw/2,B.y+b*bl/2,31);part(inner,bw+8,bl+8,4,sh,B.x,B.y,64);for(const s of [-1,1])part(inner,bw+8,2,12,sh,B.x,B.y+s*(bl/2+4),57);part(inner,14,3,14,L.emblem,B.x,B.y-bl/2+3,42);part(inner,18,18,18,L.wood,B.x+bw/2+16,B.y-bl/2+10,9);flame(inner,B.x+bw/2+16,B.y-bl/2+10,22,4.4)}
  // ---- stations: shop counter, weapon wall and anvil, training ground, a lectern to save at; each has a glowing floor tile ----
  const S={};for(const s of A.stations)S[s.k]=s;
  {const s=S.shop,x=s.x+30;part(inner,16,78,22,L.wood,x,s.y,11);part(inner,20,82,3,L.trim,x,s.y,23.5);for(let k=0;k<8;k++){const q=['flask','tonic','jarFast','coins','flask','jarMagic','tonic','flask'][k];pot(inner,q,x-(k%2?2:-1),s.y-35+k*10,25,q==='coins'?1:POT_FIT[q]*1.2,Math.PI+(hash(k,3)-.5)*.5,12)}for(let j=0;j<3;j++){part(inner,12,84,3,L.dark,eX-7,s.y,14+j*13);for(let k=0;k<9;k++){const q=['jarFast','flask','tonic','jarMagic'][(k+j*2)%4];pot(inner,q,eX-8,s.y-36+k*9,15.5+j*13,POT_FIT[q]*.88,Math.PI+(hash(k,j)-.5)*.6,8)}}for(const q of [-1,1])part(inner,14,4,48,L.wood,eX-7,s.y+q*43,24)}
  {const s=S.weapons,x=wX+5;part(inner,6,96,44,L.wood,x,s.y,24);for(let k=0;k<8;k++){const y=s.y-38+k*11,c=[0xd0d8e0,0xb02020,0xa8b0b8,L.trim][k%4];part(inner,3,2.6,30,c,x+5,y,28);part(inner,3.4,8,2.6,L.trim,x+5,y,k%2?38:16)}part(inner,20,12,8,0x3a3a44,s.x-20,s.y-26,17);part(inner,11,8,13,0x2c2c34,s.x-20,s.y-26,6.5);part(inner,26,14,4,0x4a4a55,s.x-20,s.y-26,22);part(inner,26,26,18,st[3],s.x-22,s.y+38,9);flame(inner,s.x-22,s.y+38,24,11,0xff8a2a)}
  {const s=S.gym,c=evil?0x8a7a6a:0xc8a070;for(const [a,b] of [[34,-26],[40,22]]){part(inner,5,5,44,L.wood,s.x+a,s.y+b,22);part(inner,15,18,24,c,s.x+a,s.y+b,30);part(inner,11,11,11,c,s.x+a,s.y+b,49);part(inner,4,40,4,L.wood,s.x+a,s.y+b,36);part(inner,2,8,8,0xc83a30,s.x+a-8,s.y+b,30)}for(let k=0;k<4;k++){part(inner,8,22,4,0x55555e,s.x-14+k*13,s.y+38,8);part(inner,7,9,9,0x2c2c34,s.x-14+k*13,s.y+30,6);part(inner,7,9,9,0x2c2c34,s.x-14+k*13,s.y+46,6)}part(inner,70,96,.6,evil?0x3a2018:0xb89858,s.x+10,s.y+4,1.6)}
  {const s=S.save,y=s.y-26;part(inner,26,26,5,st[3],s.x,y,3);part(inner,12,12,28,st[0],s.x,y,18);part(inner,30,22,4,L.trim,s.x,y,34).rotation.x=.3;part(inner,13,17,3,0xf4ecd8,s.x-6.6,y,38).rotation.x=.3;part(inner,13,17,3,0xe8dcc0,s.x+6.6,y,38).rotation.x=.3;for(const q of [-1,1]){part(inner,4,4,34,L.trim,s.x+q*22,y,17);flame(inner,s.x+q*22,y,38,4.6,evil?0xb02aff:0x6ab0ff)}}
  for(const s of A.stations){part(inner,30,30,.5,L.trim,s.x,s.y,2.2);part(inner,24,24,.6,s.col,s.x,s.y,2.5,1)}
  M.icons=[];for(const s of A.stations){const g=new Group();g.position.set(s.x,s.y,48);inner.add(g);for(const b of HOUSE_ICONS[s.k])b.length===5?pot(g,b[0],b[1],b[2],b[3],b[4],0,16):part(g,b[0],b[1],b[2],b[3],b[4],b[5],b[6],b[7]);M.icons.push({g,s})}
  // ---- along the walls: shelves under the windows, armour by the gate, benches, plants (villains: jars, cages, bones) ----
  const shelf=(g,s,y)=>{const x=s*(hx-T-7);part(g,14,60,42,evil?0x1c1614:L.dark,x,y,21);for(let j=0;j<3;j++)for(let b=0;b<8;b++){const i=(j*3+b+Math.round(y))&3,c=evil?[0xe8e0d0,0x3a8a3a,0x6a2a8a,0x8a1a1a][i]:[0x9a3030,0x2a4a8a,0x2a6a3a,0xc8a050][i];part(g,4,evil&&!i?5:6,9+((b*5+j)%3),c,x-s*7,y-24.5+b*7,8+j*13.4,evil&&(i===1||i===2)?1:0)}};
  shelf(gW,-1,-hy*.18);shelf(gE,1,hy*.12);if(big){shelf(gW,-1,hy*.72);shelf(gW,-1,-hy*.44)}
  for(const s of [-1,1]){const x=s*(doorW/2+34),y=sY-22;/* two suits of armour by the gate */part(inner,26,26,8,st[3],x,y,4);part(inner,20,14,26,evil?0x2a2830:0x9aa4b0,x,y,36);for(const q of [-1,1]){part(inner,8,9,18,evil?0x3a3640:0x8a94a0,x+q*5,y,15);part(inner,8,9,24,evil?0x3a3640:0xb8c0c8,x+q*14,y,36)}part(inner,13,13,14,evil?0x3a3640:0xc8d0d8,x,y,56);part(inner,10,2,3,evil?0xff2a1a:0x1a1c22,x,y-7,57,evil?1:0);part(inner,evil?4:3,4,14,evil?0x8a1010:L.banner,x,y,69);part(inner,3,3,86,L.wood,x+s*19,y-4,43);part(inner,3,8,14,0xd0d8e0,x+s*19,y-4,90)}
  if(!evil){const pot=(x,y)=>{part(inner,20,20,16,0xa86a40,x,y,8);for(let k=0;k<7;k++)part(inner,12,12,12,[0x3a8a3a,0x4aa04a,0x2f7a34][k%3],x+((k*7)%5-2)*4,y+((k*3)%5-2)*4,20+k*4);for(let k=0;k<3;k++)part(inner,4,4,4,0xf06a8a,x+(k-1)*8,y+(k%2)*7,44+k)};pot(wX+20,sY-22);pot(eX-20,sY-22);if(big)pot(eX-20,nY+24);
    for(const s of [-1,1]){const x=s*(big?210:120),y=sY-34;if(big){part(inner,84,26,5,L.wood,x,y,24);for(const q of [-34,34])part(inner,6,20,22,L.dark,x+q,y,11);for(const q of [-1,1])part(inner,84,10,10,L.dark,x,y+q*24,6);for(let k=0;k<5;k++){part(inner,10,10,2,0xe8e4d8,x-32+k*16,y+(k%2?6:-6),27.6);part(inner,6,6,5,[0xc84030,0xd8a040,0x6a9a3a][k%3],x-32+k*16,y+(k%2?6:-6),31)}for(const q of [-12,12]){part(inner,4,4,8,0xf0ece0,x+q,y,31);flame(inner,x+q,y,38,3)}}}
    for(const y of [-hy*.62,hy*.02,hy*.6]){for(const [g,s] of [[gW,-1],[gE,1]]){if(s>0&&Math.abs(y-ty)<40)continue;part(g,10,6,6,L.metal,s*(hx-T-5),y,112);part(g,7,7,10,L.dark,s*(hx-T-11),y,116);flame(g,s*(hx-T-11),y,125,6)}}}
  else{const cage=(x,y)=>{for(let k=0;k<4;k++)for(const q of [-1,1]){part(inner,2.4,2.4,50,0x3a3640,x-15+k*10,y+q*15,26);part(inner,2.4,2.4,50,0x3a3640,x+q*15,y-15+k*10,26)}part(inner,36,36,4,0x2a2830,x,y,2);part(inner,36,36,4,0x2a2830,x,y,52);part(inner,12,9,9,L.bone[0],x-3,y,8);part(inner,20,4,4,L.bone[1],x+2,y+7,6)};if(big)cage(eX-26,nY+28);cage(wX+26,sY-28);
    for(const s of [-1,1])if(big){const x=s*200,y=sY-30;part(inner,90,30,22,st[3],x,y,11);part(inner,94,34,4,0x5a0a0a,x,y,24);for(let k=0;k<5;k++){part(inner,5,5,6+k%3*3,0xd8d0c0,x-34+k*17,y,30);flame(inner,x-34+k*17,y,39+k%3*3,3.4)}part(inner,13,11,10,L.bone[2],x+8,y-8,31)}
    for(let k=0;k<(big?14:8);k++){const a=hash(k,3)<.5?-1:1,x=a*(hx-T-24-hash(k,1)*26),y=(hash(k,2)-.5)*(d-90);part(inner,12,4,4,L.bone[k%3],x,y,2.4).rotation.z=hash(k,5)*6}
    for(const y of [-hy*.62,hy*.02,hy*.6])for(const [g,s] of [[gW,-1],[gE,1]]){if(s>0&&Math.abs(y-ty)<40)continue;part(g,12,12,12,L.bone[2],s*(hx-T-8),y,112);part(g,8,10,5,L.bone[1],s*(hx-T-9),y,104);flame(g,s*(hx-T-9),y,124,8)}}
  // ---- the grounds outside: a paved path to the gate, and on each side what fits the side. The corner towers' feet stay clear ----
  const px=doorW/2+14,wd=hx-px-A.cor-16;
  for(let k=0;k<(big?6:4);k++)part(grounds,doorW-6-k%2*8,17,evil?1.8:2.6,evil?[0x2e3036,0x3a3d44][k%2]:st[k%4],0,hy+11+k*18,1.2);
  if(!evil){for(const s of [-1,1]){const cx=s*(px+wd/2+10);part(grounds,wd,14,5,L.dark,cx,hy+20,2.5);for(let k=0;k<wd/11;k++){part(grounds,8,9,7,0x3a7a38,cx-wd/2+6+k*11,hy+20,7);part(grounds,5,5,5,[0xf06a8a,0xf0d04a,0xe8e8f0,0x9a6af0][k%4],cx-wd/2+6+k*11,hy+20+(k%2?2:-2),12)}
      part(grounds,4,4,52,0x2a2a30,s*(doorW/2+14),hy+58,26);/* an iron bowl with a fire in it (owner 2027-01-02: only flames light the castle); until then a white lamp */part(grounds,12,12,3,0x2a2a30,s*(doorW/2+14),hy+58,52);part(grounds,9,9,4,0x3a3a42,s*(doorW/2+14),hy+58,54.5);flame(grounds,s*(doorW/2+14),hy+58,60,7);for(let k=0;k<(big?7:4);k++){const y=(k-(big?3:1.5))*d*.125;if(s>0&&Math.abs(y-ty)<tw.r+d*.05+6)continue;part(grounds,16,d*.1,13,0x3a7a38,s*(hx+24),y,6.5);part(grounds,10,d*.06,6,0x4a9a44,s*(hx+24),y,15)}}}
  else{// a moat of embers, broken where the path meets the gate, and bones of the beast that lie outside: its claws, on both sides of the path
    const m=26,c=0xff3a14,c2=0x3a0806;for(const s of [-1,1]){const y0=s>0?ty+tw.r+10:-hy+A.cor,y1=hy-A.cor;part(grounds,12,y1-y0,1,c2,s*(hx+m),(y0+y1)/2,.5);part(grounds,5,y1-y0-6,.8,c,s*(hx+m),(y0+y1)/2,1.1,1);part(grounds,wd,12,1,c2,s*(px+wd/2+10),hy+m,.5);part(grounds,wd-6,5,.8,c,s*(px+wd/2+10),hy+m,1.1,1);
      for(let k=0;k<4;k++){const x=s*(doorW/2+26+k*20),y=hy+62-k*3;beam(grounds,[x+s*14,y-10,0],[x+s*4,y,30-k*4],10-k,10-k,L.bone[k%3]);beam(grounds,[x+s*4,y,30-k*4],[x-s*10,y+14,14],6,6,L.bone[2])}part(grounds,14,14,12,0x2a2830,s*(doorW/2+14),hy+40,6);flame(grounds,s*(doorW/2+14),hy+40,19,11)}
    for(const [a,b] of [[-hx+A.cor,bk-48],[bk+48,hx-A.cor]])if(b-a>20){part(grounds,b-a,12,1,c2,(a+b)/2,-hy-m,.5);part(grounds,b-a-6,5,.8,c,(a+b)/2,-hy-m,1.1,1)}}
  /* ---- the back door (b5): two smaller leaves under an arch, lamps beside it outside, a few flagstones; and the way into the tower: a runner
     along the hall's corner to an arch with two lamps and hangings ---- */
  M.back=[];for(const s of [-1,1]){const g=sub(gN),W=A.bdoor/2;g.position.set(bk+s*W,-hy+T/2,0);M.back.push(g);for(let k=0;k<4;k++){const c=(k+.5)*W/4,q=c/W,z=74+28*(evil?1-Math.pow(q,1/.62):Math.sqrt(1-q*q));part(g,W/4-.4,4,z,k%2?L.dark:L.wood,-s*(W-c),0,z/2)}for(const z of [16,60])part(g,W-3,5.4,4,L.metal,-s*W/2,0,z);part(g,4,7,7,evil?0xc02020:L.trim,-s*(W-6),0,40,evil?1:0);
    part(gN,9,T+9,76,L.lit,bk+s*(W+4),-hy+T/2,38);part(gN,8,8,3,L.metal,bk+s*(W+16),-hy-7,56);flame(gN,bk+s*(W+16),-hy-7,62,6)}
  for(let k=0;k<11;k++){const a=k/10*Math.PI,W=A.bdoor/2,m=part(gN,9,T+8,11,k%2?L.lit:st[2],bk-Math.cos(a)*(W+3),-hy+T/2,76+Math.sin(a)*32);m.rotation.y=a-Math.PI/2}for(let k=0;k<3;k++)part(grounds,A.bdoor-4-k%2*6,17,evil?1.8:2.6,evil?[0x2e3036,0x3a3d44][k%2]:st[k%4],bk,-hy-11-k*18,1.2);part(inner,44,30,.6,L.carpet2,bk,nY+20,1.3);part(inner,38,24,.8,L.carpet,bk,nY+20,1.6);
  {const x0=big?96:60,x1=eX+T;part(inner,x1-x0,34,.6,L.carpet2,(x0+x1)/2,ty,1.8);part(inner,x1-x0,27,.8,L.carpet,(x0+x1)/2,ty,2);for(let x=x0+14;x<x1-10;x+=34)part(inner,7,7,.5,L.trim,x,ty,2.6).rotation.z=Math.PI/4;
    for(const s of [-1,1]){part(gE,T+7,8,tw.doorH-10,L.lit,hx-T/2,ty+s*(tw.door+4),(tw.doorH-10)/2);part(gE,1.6,16,52,evil?L.banner:L.banner,eX-4,ty+s*(tw.door+17),112);part(gE,2.2,9,9,L.emblem,eX-5,ty+s*(tw.door+17),120);part(gE,8,5,4,L.metal,eX-6,ty+s*(tw.door+7),74);flame(gE,eX-10,ty+s*(tw.door+7),81,5.6)}part(gE,T+8,tw.door*2+18,8,L.lit,hx-T/2,ty,tw.doorH+4);part(gE,T+10,12,12,evil?L.bone[1]:L.trim,hx-T/2,ty,tw.doorH+5)}
  // join everything that never moves; the flames stay apart. The clear panes have a see-through material of their own
  const keep=new Set(M.flames),U=lit(M,{hx:hx-T/2,hy:hy-T/2,top:wall,rise:A.ridge-wall,along:evil?'':'y'}),own=mats(U),G0=veilMat(.2);M.tint=own;M.veil=G0;
  const made=[].concat(...[gN,gW,gS,gE,cN,cS,roof,inner,grounds,out,doorL,doorR,...M.back,...M.icons.map(q=>q.g)].map(g=>mergeParts(g,own,L.floor,keep)),...glass.map(g=>mergeParts(g,[G0,G0,G0]))),d0=M.dispose;
  glass.forEach(g=>g.children.forEach(m=>{m.castShadow=false}));M.dispose=()=>{d0();made.forEach(g=>g.dispose());own.concat(G0).forEach(m=>m.dispose())};burns(M);
  return M}
/* in the third-person view the light stone fills the picture, and in full sun it burned out to white: darker there (floor, the rest). From above the castle's floor
   did the same around noon (Z-270) */
export const HOUSE_PV={hero:[.62,.86],villain:[1,1.1]},HOUSE_TOP={hero:[.7,.94],villain:[1,1]};
export function poseHouse(M,h,t){M.root.position.set(h.x,h.y,0);M.root.rotation.z=0;M.root.scale.setScalar(1);M.root.visible=true;
  if(M.pvT!==PVW.on){M.pvT=PVW.on;const [f,o]=(PVW.on?HOUSE_PV:HOUSE_TOP)[M.fac];M.tint[0].color.setScalar(f);M.tint[1].color.setScalar(o)}
  const dt=M.lastT===null?1:Math.min(.1,Math.max(0,t-M.lastT));M.lastT=t;const ease=k=>Math.min(1,dt*k);
  // both leaves swing in for someone coming in and out for someone leaving, then shut behind them
  M.doorA+=((h.door||0)-M.doorA)*ease(5);M.doors[0].rotation.z=-M.doorA*1.6;M.doors[1].rotation.z=M.doorA*1.6;M.backA=(M.backA||0)+((h.back||0)-(M.backA||0))*ease(5);M.back[0].rotation.z=M.backA*1.6;M.back[1].rotation.z=-M.backA*1.6;
  // the views from above (not shut): the roof and the two walls on the camera's side are taken away while the hero is inside. In third person
  // the hall is a real room: everything stays
  const cut=!!h.inside&&!h.shut;M.roof.visible=!cut;for(const g of M.front)g.visible=!cut;
  // the clear panes: nearly nothing from inside, a warm shine from outside, more of it in the dark
  M.veil.opacity+=((h.inside?.1:.34+.4*(h.dark||0))-M.veil.opacity)*ease(4);
  poseFlames(M,t);shine(M,h);
  for(const {g,s} of M.icons){const on=h.station===s.k,sc=on?1.9:1.4;g.visible=!!h.inside;g.position.z=(h.shut?62:48)+Math.sin(t*2.2+s.x)*2.5;g.rotation.z=t*(on?2.4:1.1);g.scale.setScalar(g.scale.x+(sc-g.scale.x)*ease(8))}}
const poseFlames=(M,t)=>{for(let i=0;i<M.flames.length;i++){const f=M.flames[i];f.visible=!!f.userData.flame===(FLU.ready||F3.ready);if(f.userData.turn)f.userData.turn();/* the real fire burns there instead; the candles only while the player is near */if(f.userData.real?RF.on:f.userData.list&&RF.near('b'+M.root.id,M.root.position.x,M.root.position.y,250)){f.visible=false;RF.B.push(f);continue}if(f.userData.real)continue;if(!f.userData.flame&&f.visible)f.scale.set(1,1,.75+.4*Math.abs(Math.sin(t*(9+i%3)+i*1.7)))}};
/* ---- The watchtowers (owner requests 2026-12-13 and 2026-12-22): a round, hollow stone shaft with a doorway at its foot. Inside, a ladder on the
   wall across from the door climbs past slit windows and torches, through a hatch, to a platform in the open air with a parapet, fire
   baskets, a flag and a lookout's glass (villains: a raven). There is no ladder outside any more. lone: it stands by itself in a corner of
   the map, on a paved ring with lamps and its own door; else it is the castle's, against the hall's east wall, entered from the hall.
   Where the door looks (a) is fixed for each: south, and west. The views from above take away the half on the camera's side (front) and the
   platform (top) while you are in it ---- */
export function towerModel(fac,lone=true){const M=rigBase(),{part}=M,evil=fac==='villain',L=HOUSE.looks[evil?'villain':'hero'],st=L.stone;M.tower=1;M.fac=evil?'villain':'hero';M.inner.position.z=0;M.body.position.z=0;M.lastT=null;M.flames=[];
  const {disc,pick,winR}=roundKit(part,L,evil),W=TOWER,sub=(g,a)=>{const q=new Group();if(a)q.rotation.z=a;g.add(q);return q},A=lone?Math.PI/2:Math.PI,
      B=sub(M.inner),F=sub(M.inner),top=sub(M.inner),D=sub(M.inner,A),hatch=sub(top),R=W.r,I=W.in,H=W.h,C=W.crown,n=20,cut=H-30,dark=0x1c1e24,wood=evil?0x4a3a30:L.wood,rail=evil?0x5a4a3e:L.wood,Q=Math.PI/2,
      flame=(g,x,y,z,s,c=L.fire)=>{inferno(M,g,x,y,z,s);const m=part(g,s,s,s*1.4,c,x,y,z,1);M.flames.push(m);return m},side=a=>Math.cos(a-Math.PI/4)>-.05?F:B,off=a=>Math.abs(Math.atan2(Math.sin(a-A),Math.cos(a-A))),
      put=(g,a,r,ww,dd,hh,c,z,glow)=>{const m=part(g,ww,dd,hh,c,Math.cos(a)*r,Math.sin(a)*r,z,glow);m.rotation.z=a;return m},
      ring=(rr,t,h,z,col,o={})=>{const nn=o.n||n,wd=2*rr*Math.tan(Math.PI/nn)+.8;for(let k=0;k<nn;k++){const a=k/nn*TAU;if(o.skip&&o.skip(a))continue;put(o.g||side(a),a,rr-t/2,t,wd,h,typeof col==='function'?col(k):col,z,o.glow)}},
      gate=a=>off(a)<.47,hall=a=>!lone&&off(a)<.8;// the doorway's three stones; the side the castle's own wall is on
  M.front=F;M.top=top;M.hatch=hatch;const doorH=W.doorH;
  // the outer wall in courses of stone, and the shaft's own lining inside it: smaller, smoother, darker stones
  ring(R+3,8,12,6,L.base,{skip:a=>gate(a)||hall(a)});
  for(let z=12;z<cut;z+=16){const zz=z,hh=Math.min(16,cut-z);ring(R,7,hh,z+hh/2,k=>pick(k*7,3,zz),{skip:a=>z<doorH-4&&gate(a)||hall(a)&&z<186})}
  {const li=evil?[0x2c2e36,0x25272e,0x33353e]:[0xb8a47c,0xac9870,0xc2ae86];for(let z=0,c=0;z<H-6;z+=20,c++){const zz=z,hh=Math.min(20,H-6-z);ring(I+5,5,hh-.5,z+hh/2,k=>li[Math.floor(hash(k*3+c,zz)*3)],{skip:a=>z<doorH-4&&gate(a)})}
    for(let z=100;z<H-20;z+=100){ring(I+5,6.5,3,z,L.lit);ring(I+5,6,2,z-5,evil?L.trim:L.banner)}}
  for(const z of [96,200,300])ring(R+1.7,3.4,3,z,L.lit,{skip:a=>hall(a)&&z<186});if(evil)for(let k=0;k<n;k++)put(side(k/n*TAU),k/n*TAU,R+2,1.4,1.4,7,0x1a1c20,304);
  // slit windows, seen from both sides; torches between them inside
  for(let z=126,q=0;z<cut-26;z+=62,q++)for(let k=0;k<3;k++){const a=A+Math.PI/3+k*TAU/3+(q%2?.6:0);if(off(a)>2.6||hall(a)&&z<200)continue;const g=side(a);winR(g,0,0,R,a,z,20);put(g,a,I+.2,2,5,19,L.glass,z,1);put(g,a,I-.4,3,9,2,L.lit,z-11);put(g,a,I-.4,3,9,2,L.lit,z+11)}
  for(let z=58,q=0;z<H-60;z+=84,q++)for(const s of [-1,1]){const a=A+s*(1.75+(q%2?.25:0)),g=side(a);put(g,a,I-3,7,3,3,L.metal,z);put(g,a,I-6,4.4,4.4,8,wood,z+4);flame(g,Math.cos(a)*(I-6),Math.sin(a)*(I-6),z+11,5)}
  // the floor inside, and a round rug on it
  disc(B,0,0,I+3,1.6,st[3],.8);for(let j=-6;j<=6;j++)for(let i=-6;i<=6;i++)if(Math.hypot(i,j)*8<50)part(B,7.6,7.6,1,L.floor[(i+j)&1],i*8,j*8,1.8);for(const [r,c] of [[26,L.carpet2],[23,L.carpet],[8,L.trim]])disc(B,0,0,r,.5,c,2.4+(30-r)*.012);
  // D: turned so that x runs out through the doorway. Its jambs, an arch, and the threshold; the lone one has its own door, open against the wall
  for(const s of [-1,1]){part(D,R-I+9,7,doorH-14,L.lit,(R+I)/2,s*(W.door+4.5),(doorH-14)/2);part(D,R-I+9,9,16,st[2],(R+I)/2,s*(W.door-1),doorH-8)}part(D,R-I+10,W.door*2+16,9,L.lit,(R+I)/2,0,doorH+2);part(D,R-I+11,11,13,evil?L.bone[1]:L.trim,(R+I)/2,0,doorH+3);part(D,R-I+16,W.door*2,1.6,L.base,(R+I)/2,0,1.6);
  if(lone){for(let k=0;k<4;k++)part(D,3.4,11.6,68,k%2?L.wood:L.dark,R+4,W.door+16+k*12,36).rotation.z=.3;for(const s of [-1,1]){part(D,9,4,4,L.metal,R+4,s*(W.door+10),62);flame(D,R+9,s*(W.door+10),68,6)}part(D,20,W.door*2-4,1.4,st[1],R+12,0,1)}
  // the ladder on the far wall: rails, rungs, and irons that hold it
  for(const s of [-8,8]){part(D,2.6,2.6,H+16,rail,-W.ladder,s,(H+16)/2);for(let z=40;z<H-20;z+=60)part(D,I-W.ladder+3,2.4,2.8,L.metal,-(I+W.ladder)/2-1,s,z)}for(let z=7;z<H+3;z+=8)part(D,2,16,1.9,evil?0x9a8a78:0xc89a60,-W.ladder,0,z);part(D,26,30,.7,L.trim,-W.foot,0,2.7,1);
  // what the watch keeps at the foot of it
  for(const [a,r,s,h] of [[2.2,40,15,15],[2.55,41,11,20],[-2.15,40,14,12]]){put(D,a,r,s,s,h,wood,h/2+2);put(D,a,r,s+1,s+1,2,L.metal,h)}for(let k=0;k<4;k++)part(D,2,2,40,k%2?0xd0d8e0:wood,-10+k*5,48,23);part(D,24,5,3,L.dark,-3,48,30);
  // the platform, on corbels: tiles round a hatch over the ladder, which opens for whoever climbs
  for(let k=0;k<3;k++)ring(R+1.5+k*1.5,8+k*2,6,cut+3+k*6,[st[3],st[1],L.lit][k],{g:top});ring(C,9,12,H-6,k=>pick(k*5,1,H),{g:top});
  const hx=Math.cos(A)*-W.foot,hy=Math.sin(A)*-W.foot;for(let j=-8;j<=8;j++)for(let i=-8;i<=8;i++){const x=i*8,y=j*8;if(Math.hypot(x,y)<62&&!(Math.abs(x-hx)<15&&Math.abs(y-hy)<15))part(top,7.7,7.7,4,(i+j)%2?st[1]:st[0],x,y,H-2)}
  {const cs=Math.cos(A),sn=Math.sin(A);hatch.position.set(hx+cs*15,hy+sn*15,H-1);hatch.rotation.z=A;const lid=sub(hatch);M.lid=lid;for(let k=0;k<4;k++)part(lid,30,7.3,2,k%2?wood:L.dark,-15,-11+k*7.4,0);for(const x of [-6,-24])part(lid,3,30,2.6,L.metal,x,0,.2)}
  for(let k=0;k<40;k++){const a=k/40*TAU,w2=2*C*Math.tan(Math.PI/40)+.6;put(top,a,C-2.6,5,w2,9,st[(k>>1)%4],H+4.5);put(top,a,C-2.6,6.4,w2,1.5,L.lit,H+9.6);if(k%4<2)put(top,a,C-2.6,5,w2,6.5,st[2],H+13.5);if(evil&&k%4===0)put(top,a,C-2.6,2,2,11,0x14101a,H+22)}
  for(const a of [.1,Math.PI+.1]){put(top,a,C-2.6,7,7,3,L.metal,H+18.5);flame(top,Math.cos(a)*(C-2.6),Math.sin(a)*(C-2.6),H+22,4.6)}
  // the flag leans out over the parapet, so it is never between the camera and whoever looks the other way
  {const a=lone?Q*-1.5:-.5,n0=46,s0=.62,ux=Math.cos(a)*Math.cos(s0),uy=Math.sin(a)*Math.cos(s0),uz=Math.sin(s0),ox=Math.cos(a)*(C-1),oy=Math.sin(a)*(C-1),p0=part(top,n0,2.4,2.4,evil?dark:L.metal,ox+ux*n0/2,oy+uy*n0/2,H-7+uz*n0/2);p0.rotation.set(0,-s0,a,'ZYX');put(top,a,C+1,4,7,8,evil?dark:L.metal,H-7);
    const tx=ox+ux*n0,ty=oy+uy*n0,tz=H-7+uz*n0;part(top,4.4,4.4,4.4,evil?0xe8e0d0:L.trim,tx,ty,tz,evil?0:1);const f=new Group();f.position.set(ox+ux*n0*.86,oy+uy*n0*.86,tz-18);f.rotation.z=a;top.add(f);if(evil)dreadFlag(part,f);else{for(let k=0;k<5;k++)part(f,7.4,1.2,24-k*1.2,k%2?L.banner:0x35589e,5+k*7,0,0);part(f,8,1.8,8,L.emblem,12,0,0)}M.flag=f}
  {const a=lone?-.62:.9;if(evil){put(top,a,C-2.6,4,7,4.6,0x14141c,H+13);put(top,a,C-3.6,3.4,3.4,3.4,0x14141c,H+17);put(top,a,C-6.2,2,1.2,1.2,0xc8a040,H+16.8);put(top,a,C-5.3,.6,2.2,.8,0xff2a1a,H+17.8,1)}
    else{put(top,a,C-5.2,1.8,1.8,12,L.wood,H+6);put(top,a,C-3.6,13,2.8,2.8,L.trim,H+13.4).rotation.y=.12;put(top,a,C+2.6,2.6,3.6,3.6,0x3a3a40,H+12.6)}}
  // round the lone one: a stone step, a paved ring, four lamps, a sack and a crate by the wall. Steps to the castle's stay inside the hall
  if(lone){ring(R+9,8,5,2.5,st[3],{n:24,skip:gate,g:B});ring(R+44,18,1.6,.8,k=>st[k%4],{n:30,g:B});ring(R+27,18,1.2,.6,k=>st[(k+1)%4],{n:26,g:B});
    for(const a of [.6,2.55,3.75,5.7]){const px=Math.cos(a)*(R+44),py=Math.sin(a)*(R+44);part(B,9,9,8,L.base,px,py,4);part(B,4,4,44,evil?dark:L.wood,px,py,26);part(B,11,11,3,L.metal,px,py,48);flame(B,px,py,54,6)}
    for(const [a,s,h] of [[3.05,14,14],[3.4,11,11],[2.72,10,9]]){put(B,a,R+18,s,s,h,L.wood,h/2+2);put(B,a,R+18,s+1,s+1,2,L.metal,h+1)}}
  const ic=new Group();ic.position.set(hx,hy,58);M.inner.add(ic);for(const b of HOUSE_ICONS.tower)part(ic,b[0],b[1],b[2],b[3],b[4],b[5],b[6],b[7]);M.icon=ic;
  const keep=new Set(M.flames),own=mats(lit(M,{r:(R+I)/2,top:H-2}));M.tint=own;const made=[].concat(...[B,F,top,D,M.lid,ic,...(evil?M.flag.children:[])].map(q=>mergeParts(q,own,[],keep))),d0=M.dispose;M.dispose=()=>{d0();made.forEach(q=>q.dispose());own.forEach(m=>m.dispose())};burns(M);
  return M}
export function poseTower(M,h,t){M.root.position.set(h.x,h.y,0);M.root.rotation.z=0;M.root.scale.setScalar(1);M.root.visible=true;
  if(M.pvT!==PVW.on){M.pvT=PVW.on;M.tint[1].color.setScalar(PVW.on?HOUSE_PV[M.fac][1]:1)}poseFlames(M,t);shine(M,h);const dt=M.lastT===null?1:Math.min(.1,Math.max(0,t-M.lastT));M.lastT=t;
  M.front.visible=M.top.visible=!h.inside;M.lidA=(M.lidA||0)+((h.up?1:0)-(M.lidA||0))*Math.min(1,dt*7);M.lid.rotation.y=M.lidA*1.75;
  if(M.flag)M.flag.children.forEach((c,i)=>{const k=c.userData.k??Math.min(4,i===5?1:i);c.position.y=Math.sin(t*4.2-k*.9)*(.4+k*.9)});
  M.icon.visible=!!h.near;M.icon.position.z=62+Math.sin(t*2.2)*2.5;M.icon.rotation.z=t*1.3}
/* ---- The barracks (owner request 2026-12-22: "a small, simple classic home at or near the map centre"): plaster and dark timber under a
   shingle roof with its ridge from west to east, a chimney, one door in the south wall that opens and closes (h.door). Inside: two beds, a hearth, a potion shelf, a
   counter, a board and a table with benches. Sizes and places from BUNK in game.js (test-three checks the two against each other). fur: the house the owner's
   furniture stands in (src/pieces.js PC_ROOM, three/pieces.js): no beds, table or barrels of its own, and the north window makes room for the bookshelf ---- */
export const BARRACKS={w:240,d:180,t:10,door:64,h:78,spots:[['bed',-88,-40],['bed',-88,40],['shelf',16,-54],['shop',80,-30],['board',82,46]]};
export function barracksModel(fac,fur=false){const M=rigBase(),{part}=M,evil=fac==='villain',B=BARRACKS;M.bunk=1;M.fac=evil?'villain':'hero';M.inner.position.z=0;M.body.position.z=0;M.lastT=null;M.flames=[];
  const C=evil?{wall:[0x4a444c,0x423c46],beam:0x1e1814,stone:[0x3c3f48,0x33363e],roof:[0x2a2028,0x33262e,0x221a22],floor:[0x3a2c26,0x32251f],wood:0x3a2a22,dark:0x1c1512,cloth:0x7a1010,sheet:0xb8a890,glass:0xff6a2a,trim:0x8a1a1a,fire:0x3cae54}
      :{wall:[0xe6d8b8,0xdccca8],beam:0x6a4426,stone:[0xa89c88,0x968a78],roof:[0x9a4a30,0x8a4029,0xa85638],floor:[0xa87a4a,0x9a6e42],wood:0x8a6038,dark:0x5a3a22,cloth:0x3a5ab0,sheet:0xf0e8d6,glass:0xffdf9a,trim:0xd9a22a,fire:0xff8a2a};
  const inner=M.inner,sub=()=>{const q=new Group();inner.add(q);return q},front=sub(),roof=sub(),gear=sub()/* what thins out before the lens */,beam=beamKit(part),hx=B.w/2,hy=B.d/2,H=B.h,t=B.t,rise=58;M.front=front;M.roof=roof;
  const flame=(g,x,y,z,s,c)=>{inferno(M,g,x,y,z,s);const m=part(g,s,s,s*1.3,c||C.fire,x,y,z,1);M.flames.push(m);return m};
  // floor boards, a doorstep and a rug
  for(let i=0;i<10;i++)for(let j=0;j<3;j++)part(inner,(B.w-t*2)/3-.5,(B.d-t*2)/10-.5,1,C.floor[(i+j)%2],-hx+t+(j+.5)*(B.w-t*2)/3,-hy+t+(i+.5)*(B.d-t*2)/10,.5);
  part(inner,B.door,t+16,2,C.stone[0],0,hy+3,1);part(inner,104,62,.6,C.cloth,0,14,1.4);part(inner,96,54,.7,C.trim,0,14,1.6);part(inner,90,48,.8,C.cloth,0,14,1.8);
  // walls: a stone foot, plaster, posts and a rail of timber. horiz: along x at y=at, else along y at x=at
  const wall=(g,u0,u1,at,horiz)=>{const w=u1-u0,c=(u0+u1)/2,box=(ww,tt,hh,col,u,z,gw,off=0)=>horiz?part(g,ww,tt,hh,col,u,at+off,z,gw):part(g,tt,ww,hh,col,at+off,u,z,gw);box(w,t,14,C.stone[0],c,7);const n=Math.max(1,Math.round(w/40));for(let i=0;i<n;i++){box(w/n,t-2,H-14,C.wall[i%2],u0+(i+.5)*w/n,14+(H-14)/2)}
    for(let i=0;i<=n;i++)box(6,t+1.6,H,C.beam,Math.min(u1-3,Math.max(u0+3,u0+i*w/n)),H/2);box(w,t+1.2,5,C.beam,c,42);box(w,t+2.4,6,C.beam,c,H-3);return box};
  const win=(box,u)=>{box(26,t+3,26,C.beam,u,56);box(21,t+4,21,C.glass,u,56,1);box(2.4,t+5,21,C.beam,u,56);box(21,t+5,2.4,C.beam,u,56);box(30,t+8,3,C.stone[1],u,42)};
  {const n=wall(inner,-hx,hx,-hy+t/2,true);win(n,fur?54:72);const w=wall(inner,-hy,hy,-hx+t/2,false);win(w,0);const e=wall(front,-hy,hy,hx-t/2,false);win(e,10);
    for(const s of [-1,1])win(wall(front,Math.min(s*B.door/2,s*hx),Math.max(s*B.door/2,s*hx),hy-t/2,true),s*78)}
  // the door hangs on its west post and swings outward (poseBarracks); lamp and sign beside it
  part(front,B.door+8,t+3,8,C.beam,0,hy-t/2,H-8);for(const s of [-1,1])part(front,5,t+3,H-10,C.dark,s*(B.door/2+1),hy-t/2,(H-10)/2);
  const leaf=sub(),LW=B.door-3;leaf.position.set(-B.door/2+1,hy-1,0);M.leaf=leaf;for(let k=0;k<5;k++)part(leaf,LW/5-.5,3.6,B.h-13,k%2?C.wood:C.dark,(k+.5)*LW/5,0,(B.h-13)/2+2.4);for(const z of [15,54]){part(leaf,LW-6,5,3.4,C.stone[1],LW/2-2,0,z)}part(leaf,3,9,5,C.trim,LW-7,0,33);part(leaf,LW-4,4.4,4,C.beam,LW/2,0,35);
  part(front,4,12,4,C.beam,46,hy+6,60);part(front,9,9,3,C.dark,46,hy+12,48);part(front,12,12,3.4,C.stone[1],46,hy+12,51);part(front,2,2,10,C.beam,46,hy+10,56);flame(front,46,hy+13,56,6,evil?0xff7a3a:0xffd070);part(front,30,2.4,16,C.wood,78,hy+3,H-12);part(front,12,3,5,C.sheet,80,hy+3.4,H-12);part(front,4,3,8,C.trim,70,hy+3.4,H-11);
  // gables of plaster over the west and east walls, the ridge from one to the other
  for(const [g,s] of [[roof,-1],[roof,1]])for(let k=0;k<7;k++){const q=hy*(1-(k+.5)/7);part(g,t-2,q*2,rise/7+.3,C.wall[k%2],s*(hx-t/2),0,H+(k+.5)*rise/7)}
  for(const s of [-1,1]){for(const x of [-hx+t/2,0,hx-t/2]){beam(roof,[x,s*(hy+2),H-1],[x,0,H+rise-1],t+1,5,C.beam)}
    for(let r=0;r<6;r++)for(let c=0;c<9;c++){const u=q=>[s*(hy+14)*(1-q),H-7+(rise+7)*q+4],a=u(r/6),b=u((r+1.12)/6);beam(roof,[-hx-8+(c+.5)*(B.w+16)/9,a[0],a[1]+2.2],[-hx-8+(c+.5)*(B.w+16)/9,b[0],b[1]],(B.w+16)/9-.5,3.6,C.roof[Math.floor(hash(c+r*3,r+s)*3)])}}
  part(roof,B.w+18,9,6,C.beam,0,0,H+rise+6);part(roof,B.w-t*2,6,6,C.beam,0,-hy*.5,H+rise*.5-6);part(roof,B.w-t*2,6,6,C.beam,0,hy*.5,H+rise*.5-6);
  // the hearth in the north wall and its chimney outside
  {const x=-40,y=-hy+t;part(inner,44,16,5,C.stone[1],x,y+8,3);for(const s of [-1,1])part(inner,8,12,34,C.stone[0],x+s*17,y+6,20);part(inner,46,15,6,C.stone[1],x,y+7,40);part(inner,28,10,H-44,C.stone[0],x,y+4,43+(H-44)/2);part(inner,26,2,30,0x17120f,x,y+1,20);for(let k=0;k<3;k++)part(inner,20-k*3,5,5,C.dark,x+(k-1)*3,y+6+k%2*4,7+k*3.4);for(let k=0;k<3;k++)flame(inner,x+(k-1)*7,y+8,15+k%2*4,8);
    part(inner,26,14,H+50,C.stone[1],x,-hy-6,(H+50)/2);part(inner,32,20,6,C.stone[0],x,-hy-6,H+50);for(let k=0;k<3;k++)part(inner,5,5,6,[C.trim,C.sheet,C.cloth][k],x-12+k*12,y+8,46)}
  // two beds along the west wall, their heads to the north; a cover lies flat on each and rises over whoever sleeps there (h.beds)
  M.covers=[];if(!fur)for(const y of [-40,40]){const x=-88,w=42,d=78;part(inner,w,d,7,C.wood,x,y,7);part(inner,w-4,d-5,7,C.sheet,x,y,13);part(inner,w-10,14,5,0xffffff,x,y-d/2+11,18);
    part(inner,w+2,4,34,C.dark,x,y-d/2+1,17);part(inner,w-8,4.6,8,C.wood,x,y-d/2+1.4,26);part(inner,w+2,4,20,C.dark,x,y+d/2-1,10);for(const a of [-1,1])for(const b of [-1,1])part(inner,4,4,b<0?37:23,C.dark,x+a*w/2,y+b*(d/2-1),b<0?18.5:11.5);
    const flat=sub(),up=sub();part(flat,w-1,d*.66,2.4,C.cloth,x,y+d*.15,17.4);part(flat,w-.4,6,2.8,C.trim,x,y-d*.16,17.6);
    part(up,w+1,d*.56,20,C.cloth,x,y+d*.2,25);part(up,w-7,d*.52,4,C.cloth,x,y+d*.2,36.4);part(up,w+1.6,5,20.6,C.trim,x,y-d*.075,25);up.visible=false;M.covers.push([flat,up])}
  // the potion shelf, between the hearth and the window
  {const x=17,y=-hy+t+6;part(gear,46,3,50,C.dark,x,y-4,30);for(const s of [-1,1])part(gear,3,12,54,C.wood,x+s*23,y,28);for(let j=0;j<3;j++){part(gear,46,12,2.6,C.wood,x,y,12+j*16);/* jars of pills below, tonics in the middle, the flasks of life on top */for(let k=0;k<5;k++){const q=j===2?'flask':j===1?'tonic':k%2?'jarMagic':'jarFast';pot(gear,q,x-17.4+k*8.7,y+1,13.3+j*16,POT_FIT[q]*(j===1?1.06:1),Math.PI/2+(hash(k,j+7)-.5)*.6)}}}
  // the counter by the east wall, with goods behind it, and the board with your progress
  part(gear,14,62,24,C.wood,99,-32,12);part(gear,18,66,3,C.dark,98,-32,25);for(let k=0;k<(fur?5:6)/* the owner's books lie at its south end */;k++){const q=['flask','coins','tonic','jarFast','jarMagic','flask'][k];pot(gear,q,97+(k%2)*3,-57+k*10,26.5,q==='coins'?1:POT_FIT[q]*1.15,Math.PI+(hash(k,5)-.5)*.6,11)}
  part(inner,3,38,30,C.dark,hx-t-2,46,52);part(inner,3.6,33,25,0xd8b888,hx-t-2.4,46,52);for(let k=0;k<4;k++)part(inner,4.2,10,8,[C.sheet,0xffe9a0,C.sheet,0x9ad0a0][k],hx-t-3,46+(k%2?8:-8),k<2?58:46);
  // the table with its benches, mugs and a candle; sacks and a barrel in the corners
  if(!fur)part(inner,62,24,4,C.wood,0,14,25);if(!fur)for(const s of [-1,1]){part(inner,5,20,23,C.dark,s*25,14,12);part(inner,56,9,3,C.wood,0,14+s*22,14);for(const q of [-1,1])part(inner,4,8,13,C.dark,q*22,14+s*22,7)}
  const top=fur?28.1:27;for(let k=0;k<4;k++)pot(gear,'mug',-21+k*14,14+(k%2?6:-6),top,1.05,k*2.3+.6,10,k%2?C.wood:undefined);pot(gear,'candle',2,14,top,1,0,10);flame(inner,2,14,top+9.4,3.2);
  if(!fur)for(const [x,y,s] of [[92,-70,18],[70,-72,13],[-52,72,14]]){part(inner,s,s,s*1.3,C.wood,x,y,s*.65);part(inner,s+1.2,s+1.2,2,C.stone[1],x,y,s*.35);part(inner,s+1.2,s+1.2,2,C.stone[1],x,y,s)}
  const keep=new Set(M.flames),U=lit(M,{hx:hx-t/2,hy:hy-t/2,top:H-2,rise:rise+6,along:'x'}),own=[0,1,2].map(()=>fireLit(thinMaterial(joinMat(),false),U)),thin=fireLit(thinMaterial(joinMat()),U),made=[].concat(...[inner,front,roof,leaf,...M.covers.flat()].map(q=>mergeParts(q,own,C.floor,keep)),mergeParts(gear,[thin,thin,thin],[],keep)),d0=M.dispose;M.tint=[own[0],own[1],thin];M.dispose=()=>{d0();made.forEach(q=>q.dispose());[...own,thin].forEach(m=>m.dispose())};burns(M);
  return M}
export function poseBarracks(M,h,t){M.root.position.set(h.x,h.y,0);M.root.rotation.z=0;M.root.scale.setScalar(1);M.root.visible=true;
  if(M.pvT!==PVW.on){M.pvT=PVW.on;const [f,o]=PVW.on?HOUSE_PV[M.fac]:[1,1];M.tint[0].color.setScalar(f);M.tint[1].color.setScalar(o);M.tint[2].color.setScalar(o)}
  const cut=!!h.inside&&!h.shut;M.roof.visible=M.front.visible=!cut;poseFlames(M,t);setFires(M.U,LITF.candles);shine(M,h);{const R=LITF.room;if(R)for(const k in R)if(k[0]==='u')R[k].value=M.U[k].value}
  // the door: 1 shut, 0 open (about 110 degrees, outward); it swings in a third of a second and shuts with a knock
  const to=h.door?1:0,dt=M.doorT===undefined?9:Math.max(0,Math.min(.1,t-M.doorT));M.doorT=t;M.doorK=M.doorK===undefined||h.still?to:M.doorK+Math.max(-dt*3.2,Math.min(dt*3.2,to-M.doorK));{const k=M.doorK,e=k*k*(3-2*k);M.leaf.rotation.z=1.92*(1-e)}
  M.covers.forEach(([a,b],i)=>{b.visible=!!(h.beds&&h.beds[i]);a.visible=!b.visible})}

/* ---- Fences (owner request 2026-12-22): one 40-unit panel of a straight run, in each stage's own make ----
   A post and what hangs on it. Hit, the panel snaps off its posts, goes over faster and faster, slaps the ground, bounces once and lies there; the
   posts break off short. The panel stands along x and falls towards +y (h.dn 1) or -y (-1); h.age: seconds since it fell, h.bump: since someone
   walked into it (it rattles). k: 0 rails with a brace, 1 pickets, 2 woven twigs, 3 iron spikes. */
export const FENCES=[{k:0,a:0x8a6238,b:0x6e4c2a,c:0xa87c4a},{k:0,a:0x5e4630,b:0x463424,c:0x7c6044},{k:2,a:0x9a8458,b:0x7a6640,c:0xb29c6c},{k:3,a:0x4c4644,b:0x363232,c:0x7a4a34},{k:2,a:0x6a5a62,b:0x4e424c,c:0x8a7a58},
  {k:1,a:0x7c7a68,b:0x5e5c4e,c:0x98967e},{k:1,a:0x9a5438,b:0x743c28,c:0xc0764c},{k:0,a:0x54402e,b:0x3c2e22,c:0x6e8a4a},{k:3,a:0x2e2a34,b:0x201c26,c:0x8a2c34},{k:3,a:0x8c8a96,b:0x6a6876,c:0xd0b868}];
export function fenceModel(st,end){const F=FENCES[((st||1)-1)%FENCES.length],{k,a,b,c}=F,root=new Group(),mat=joinMat(),geos=[],add=(boxes,g)=>{const q=weld(boxes);geos.push(q);const m=new Mesh(q,mat);m.castShadow=true;g.add(m)},posts=new Group(),tops=new Group(),panel=new Group(),stumps=new Group();
  const P=[],S=[],R=[],xs=end?[-20,20]:[-20],w=k===3?3:4;for(const x of xs){P.push([w,w,22,b,x,0,17]);P.push(k===3?[5,5,2,a,x,0,28.6]:[w+1.2,w+1.2,1.8,c,x,0,28.4]);if(k===3)P.push([2.2,2.2,4,c,x,0,31]);S.push([w,w,7.5,b,x,0,3],[w*.5,w*.6,3,a,x-.7,.4,7.6],[w*.35,w*.4,2,a,x+1.1,-.6,7])}
  if(k===0){R.push([38,1.8,3.4,a,0,0,21],[38,1.8,3.4,a,0,0,11]);for(let i=0;i<9;i++)R.push([4.6,1.4,2.6,c,-16+i*4,1.2,9.4+i*1.6]);for(const x of [-12,0,12])R.push([1,.6,1,b,x,-1.2,21],[1,.6,1,b,x,-1.2,11])}
  else if(k===1){R.push([38,1.6,2.4,b,0,-1,20],[38,1.6,2.4,b,0,-1,9]);for(let i=0;i<6;i++){const x=-15.5+i*6.2,h=22+(i%2)*1.6;R.push([4.2,1.6,h,i%2?a:c,x,.6,3+h/2],[2.4,1.6,2,i%2?a:c,x,.6,4+h])}}
  else if(k===2){for(const x of [-12,-4,4,12])R.push([2,2,24,b,x,0,14]);for(let i=0;i<7;i++)for(let j=0;j<5;j++)R.push([8.4,1.5,2.6,(i+j)%3?a:c,-16+j*8,(i+j)%2?1.3:-1.3,5+i*2.9])}
  else{R.push([38,1.6,1.8,a,0,0,22],[38,1.6,1.8,a,0,0,7]);for(let i=0;i<6;i++){const x=-15+i*6;R.push([1.5,1.5,22,b,x,0,14],[2.6,2.6,2.2,a,x,0,26],[1.2,1.2,3,c,x,0,28.4])}for(let i=0;i<5;i++)R.push([3,1,1,c,-12+i*6,0,14.5],[1,1,3,c,-12+i*6,0,14.5])}
  add(P,tops);add(S,stumps);add(R,panel);posts.add(stumps);tops.position.z=6;panel.position.z=3;for(const g of [tops,panel])g.children[0].position.z=-g.position.z;root.add(posts,tops,panel);
  return{root,fence:1,tops,panel,stumps,vmats:[mat],mats:new Map(),dispose(){geos.forEach(g=>g.dispose());mat.dispose()}}}
/* how far over it is (0 to 1) this long after the hit */
export const fenceTip=t=>{if(!(t>0))return 0;const D=.42;if(t<D)return Math.pow(t/D,2.2);const u=t-D;return u<.24?1-Math.sin(u/.24*Math.PI)*.13:u<.38?1-Math.sin((u-.24)/.14*Math.PI)*.035:1};
/* where a panel that stands is drawn, as poseFence puts it */
const FA=new Object3D();
export const fenceAt=h=>{const v=h.v?1:0,dx=v?0:20,dy=v?20:0,z=GROUND.stand(h.x,h.y),za=GROUND.stand(h.x-dx,h.y-dy),zb=GROUND.stand(h.x+dx,h.y+dy);FA.position.set(h.x,h.y,Math.min(z,(za+zb)/2)-.5);FA.rotation.set(0,-Math.atan2(zb-za,40),v?Math.PI/2:0,'ZYX');FA.updateMatrix();return FA.matrix};
export function poseFence(M,h,t){const v=h.v?1:0,dx=v?0:20,dy=v?20:0,z=GROUND.stand(h.x,h.y),za=GROUND.stand(h.x-dx,h.y-dy),zb=GROUND.stand(h.x+dx,h.y+dy);M.root.visible=true;M.root.position.set(h.x,h.y,Math.min(z,(za+zb)/2)-.5);M.root.rotation.set(0,-Math.atan2(zb-za,40),v?Math.PI/2:0,'ZYX');
  // turned to run north to south, the panel's +y points west: the way it falls turns with it
  const s=(v?-1:1)*(h.dn||0),k=h.dn?fenceTip(h.still?9:h.age):0,b=!h.dn&&h.bump<.5?Math.sin(h.bump*38)*(.5-h.bump)*.16:0;
  M.panel.rotation.x=-s*k*(Math.PI/2-.06)+b;M.panel.position.set(0,s*k*3,3-k*1.2);M.tops.rotation.x=-s*Math.min(1,k*1.15)*(Math.PI/2-.12)+b*.5;M.tops.position.set(0,s*k*5,6-k*4);M.tops.rotation.z=s*k*.12;M.stumps.visible=k>.02}
