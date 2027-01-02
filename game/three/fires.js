/* The owner's flames and lamp posts (2026-12-22, packed by tools/fires.mjs). Every flame in the 3D views is one of his eight (FLAMES), playing one of
   his five movements (MOVES) frame by frame from one picture. A flame is a flat square that stands up and turns to the camera; all the flames
   that stand in the world are drawn in one go, whatever their colour. Three users:
     createFires(scene)   the stage's lamp posts (3D models, one kind a stage), what holds its open fires (HOLDERS, one kind a stage), their flames,
                          and the loose flames a frame asks for (f.flames: spells, burning ground, burning enemies)
                          and the low ring of fire round a hero's feet (rings)
     flameMesh(parent...) one flame fixed to a part of a body or a building (a hand, a staff, a wall torch, a candle)
     FLU                  what they share. Until the picture has loaded (FLU.ready), and in the tests, the old block flames are drawn instead.
   Which stage has which post, holder and flame: FIRE_LOOK in src/game.js. */
import {Box3,Vector2,LatheGeometry,OneMinusSrcColorFactor,BufferGeometry,InstancedBufferGeometry,InstancedBufferAttribute,BufferAttribute,BoxGeometry,Mesh,InstancedMesh,Group,Object3D,Matrix4,Vector3,Euler,Quaternion,
  ShaderMaterial,MeshLambertMaterial,MeshBasicMaterial,Texture,NearestFilter,NoColorSpace,DoubleSide,DynamicDrawUsage,
  CustomBlending,AddEquation,SrcAlphaFactor,OneMinusSrcAlphaFactor,ZeroFactor,OneFactor,Color} from '../vendor/three.module.js';
import {GROUND} from './weather.js';
import {benchGeo} from './bench.js';
import {loadFlame} from './flame3d.js';

export const FLAMES=['inferno','frost','venom','arcane','blossom','spirit','shadow','tide'];
/* name: first frame, how many, frames a second (the owner's flames.json) */
export const MOVES={idle:[0,8,8],sway:[8,12,10],flare:[20,12,14],dance:[32,10,12],relight:[42,18,12]};
const MV=Object.keys(MOVES),FRAMES=60;
export const moveNo=m=>Math.max(0,MV.indexOf(m)),flameNo=k=>Math.max(0,FLAMES.indexOf(k));
/* a flame's body is 50 pixels tall in a frame of 64 x 80 and stands on row 76 */
const BODY=50,FW=64/BODY,FH=80/BODY,FD=4/BODY;
/* units a metre: a post of 3 to 3.6 metres stands 110 to 130 high, a hero is about 75 */
export const LAMP_M=36;

const srgb=v=>v<=.0031308?v*12.92:1.055*Math.pow(v,1/2.4)-.055;
export const FLU={ready:false,map:{value:null},time:{value:0},R:{value:new Vector3(1,0,0)},U:{value:new Vector3(0,0,1)}};
/* The real fire (realfires.js) this frame: on, its film can be drawn and the switch is on; then whoever holds a flame of a place hands it over here and draws none:
   L: fires standing in the world, B: bunches on parts of a building (flameBunch), whose parts may move or be hidden. world.js empties it before every frame.
   small: the small film is there too, for lamps and candles near the player (at); farther ones keep today's flame. near: is that lamp near enough (a little farther out than in, so it does not
   change to and fro); glow: how high it burns, for what people switch on and off: it comes up and dies down in a moment */
export const RF={on:false,small:false,L:[],B:[],at:[0,0],reach:0,dt:0,t:null,in:new Set(),up:new Map(),
  begin(on,small=false,at=null,reach=0,t=0){this.on=on;this.small=on&&small;this.L.length=this.B.length=0;this.dt=this.t===null?0:Math.min(.1,Math.max(0,t-this.t));this.t=t;this.reach=reach;if(at)this.at=at;if(!this.small){this.in.clear();this.up.clear()}},
  near(id,x,y,more=0){if(!this.small)return false;const d=Math.hypot(x-this.at[0],y-this.at[1]),on=d<this.reach+more+(this.in.has(id)?60:0);if(on)this.in.add(id);else this.in.delete(id);return on},
  glow(id,burns){let k=this.up.get(id);k=k===undefined?+burns:burns?Math.min(1,k+this.dt*2.5):Math.max(0,k-this.dt*3.5);this.up.set(id,k);return k}};
const VERT=`uniform float uT;uniform vec3 uR,uU,uMv[5];attribute vec4 aA;attribute vec3 aB;varying vec2 vUv;
void main(){vec3 m=uMv[int(aB.y+.5)];float fr=m.x+mod(floor(max(0.,uT-aB.z)*m.z+.001),m.y);
  vUv=vec2((fr+.004+position.x*.992)/${FRAMES}.,(aB.x+.004+position.y*.992)/${FLAMES.length}.);
  float h=aA.w*length(modelMatrix[0].xyz);vec3 c=(modelMatrix*vec4(aA.xyz,1.)).xyz;
  c+=uR*(position.x-.5)*${FW.toFixed(4)}*h+uU*((1.-position.y)*${FH.toFixed(4)}-${FD.toFixed(4)})*h;
  gl_Position=projectionMatrix*viewMatrix*vec4(c,1.);}`;
/* .976 is a flame's mark: like loose things (.965, joined.js) it has no outline, and the night's tint leaves it bright (post.js) */
const FRAG=`uniform sampler2D map;varying vec2 vUv;void main(){vec4 t=texture2D(map,vUv);if(t.a<.5)discard;gl_FragColor=vec4(t.rgb,.976);}`;
const MAT=new ShaderMaterial({vertexShader:VERT,fragmentShader:FRAG,side:DoubleSide,uniforms:{map:FLU.map,uT:FLU.time,uR:FLU.R,uU:FLU.U,uMv:{value:MV.map(k=>new Vector3(...MOVES[k]))}}});
MAT.userData={nomark:1,solid:false,smoked:1};
const QP=new BufferAttribute(new Float32Array([0,0,0,1,0,0,1,1,0,0,1,0]),3),QI=new BufferAttribute(new Uint16Array([0,1,2,0,2,3]),1);
function quads(n){const g=new InstancedBufferGeometry();g.setAttribute('position',QP);g.setIndex(QI);
  g.setAttribute('aA',new InstancedBufferAttribute(new Float32Array(n*4),4));g.setAttribute('aB',new InstancedBufferAttribute(new Float32Array(n*3),3));g.instanceCount=n;/* no size of its own: a building or a body is measured without its fires */g.boundingBox=new Box3();return g}

/* One flame of height h standing on (x,y,z) of a part. set(kind,move,start) changes it; dispose with the body it is on */
export function flameMesh(pa,x,y,z,h,kind,move='idle',ph=0){const g=quads(1),m=new Mesh(g,MAT),B=g.attributes.aB;g.attributes.aA.setXYZW(0,x,y,z,h);B.setXYZ(0,flameNo(kind),moveNo(move),-ph);
  m.frustumCulled=false;m.userData.flame=1;m.userData.motes=1;m.visible=FLU.ready;m.userData.move=move;
  m.userData.set=(mv,t)=>{if(m.userData.move===mv)return;m.userData.move=mv;B.setY(0,moveNo(mv));B.setZ(0,t);B.needsUpdate=true};
  m.dispose=()=>g.dispose();pa.add(m);return m}
/* many flames on one part (a castle's wall with its torches), drawn in one go: add(x,y,z,h,kind,move,phase) */
export function flameBunch(pa,max=48){const m=flameMesh(pa,0,0,0,1,'inferno'),g=quads(max);m.dispose();m.geometry=g;g.instanceCount=0;const L=m.userData.list=[];m.dispose=()=>g.dispose();
  m.userData.add=(x,y,z,h,kind,move='idle',ph=0)=>{const i=g.instanceCount;if(i>=max)return false;g.attributes.aA.setXYZW(i,x,y,z,h);g.attributes.aB.setXYZ(i,flameNo(kind),moveNo(move),-ph);g.instanceCount=i+1;L.push([x,y,z,h,kind,ph]);return true};return m}
/* the nearest of the eight to a colour, for flames that were drawn in blocks of it */
export function flameOf(hex){const r=hex>>16&255,g=hex>>8&255,b=hex&255,mx=Math.max(r,g,b),mn=Math.min(r,g,b),d=mx-mn;if(d<28)return mx>110?'spirit':'shadow';
  const H=(mx===r?((g-b)/d+6)%6:mx===g?(b-r)/d+2:(r-g)/d+4)*60;return H<65||H>=345?'inferno':H<158?'venom':H<196?'tide':H<243?'frost':H<300?'arcane':'blossom'}

/* ---- the lamp posts: one of the owner's .glb files, turned to this world (z up, mirrored like everything here) and joined into two pieces:
   what is solid, and the glass ---- */
const ARR={5121:Uint8Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},NUM={SCALAR:1,VEC2:2,VEC3:3,VEC4:4};
export function parseLamp(buf){const dv=new DataView(buf);if(dv.getUint32(0,true)!==0x46546C67)throw new Error('not a .glb file');
  let o=12,J=null,bin=null;while(o+8<=dv.byteLength){const n=dv.getUint32(o,true),t=dv.getUint32(o+4,true);if(t===0x4E4F534A)J=JSON.parse(new TextDecoder().decode(new Uint8Array(buf,o+8,n)));else if(t===0x004E4942)bin=buf.slice(o+8,o+8+n);o+=8+n}
  if(!J||!bin)throw new Error('a .glb file without its parts');
  const acc=i=>{const a=J.accessors[i],v=J.bufferViews[a.bufferView],A=ARR[a.componentType],k=NUM[a.type],at=(v.byteOffset||0)+(a.byteOffset||0);if(v.byteStride&&v.byteStride!==A.BYTES_PER_ELEMENT*k)throw new Error('interleaved data is not read here');return new A(bin.slice(at,at+a.count*k*A.BYTES_PER_ELEMENT))};
  const S=LAMP_M,join=list=>{let n=0,m=0;for(const p of list){n+=p.P.length/3;m+=p.I.length}if(!n)return null;const P=new Float32Array(n*3),N=new Float32Array(n*3),C=new Float32Array(n*3),I=new Uint32Array(m);let a=0,b=0;
    for(const p of list){for(let i=0;i<p.P.length;i+=3){const k=a*3+i;P[k]=p.P[i]*S;P[k+1]=p.P[i+2]*S;P[k+2]=p.P[i+1]*S;N[k]=p.N[i];N[k+1]=p.N[i+2];N[k+2]=p.N[i+1];C[k]=p.c[0];C[k+1]=p.c[1];C[k+2]=p.c[2]}for(let i=0;i<p.I.length;i++)I[b+i]=p.I[i]+a;a+=p.P.length/3;b+=p.I.length}
    const g=new BufferGeometry();g.setAttribute('position',new BufferAttribute(P,3));g.setAttribute('normal',new BufferAttribute(N,3));g.setAttribute('color',new BufferAttribute(C,3));g.setIndex(new BufferAttribute(I,1));return g};
  const solid=[],glass=[],fire=[];
  for(const n of J.nodes){const M=n.matrix||[1,0,0,0,0,1,0,0,0,0,1,0,...(n.translation||[0,0,0]),1];
    if(/^flame_socket/.test(n.name||''))fire.push({x:M[12]*S,y:M[14]*S,z:M[13]*S,h:((n.extras&&n.extras.flameHeight)||.3)*S});
    if(n.mesh!==undefined)for(const p of J.meshes[n.mesh].primitives){const m=J.materials[p.material]||{},c=(m.pbrMetallicRoughness&&m.pbrMetallicRoughness.baseColorFactor)||[1,1,1,1];
      /* dark iron would be a black hole in this light: a little is added to every colour */(m.alphaMode==='BLEND'?glass:solid).push({P:acc(p.attributes.POSITION),N:acc(p.attributes.NORMAL),I:acc(p.indices),c:c.slice(0,3).map(v=>.05+.95*srgb(v))})}}
  return{solid:join(solid),glass:join(glass),fire,closed:glass.length>0,tris:[...solid,...glass].reduce((s,p)=>s+p.I.length/3,0)}}

/* ---- what holds an open fire, one kind a stage, in boxes [w,d,h,colour,x,y,z of the bottom, turn round z, lean]. top: where the flame stands, h: its height ---- */
const RING=(n,r,f)=>Array.from({length:n},(_,i)=>f(i/n*Math.PI*2,i,Math.cos(i/n*Math.PI*2)*r,Math.sin(i/n*Math.PI*2)*r));
const IRON=0x3c3a3e,IRON2=0x55525a,COAL=0x2a1c18,HOT=0xc84a1c;
const coals=(z,r=5,a=COAL,b=HOT)=>[[r*2,r*2,3,a,0,0,z],...RING(5,r*.55,(q,i,x,y)=>[3.4,3.4,2.6,i%2?a:b,x,y,z+2,q])];
export const HOLDERS={
  // an iron basket on a wooden post, for the farm land
  basket:{top:42,h:30,parts:[[11,11,4,0x6a6258,0,0,0],[6,6,30,0x6e4c2e,0,0,3],[7.4,7.4,2.4,IRON,0,0,26],...coals(36,5),[13,13,2,IRON,0,0,34],...RING(8,7.6,(a,i,x,y)=>[1.8,1.8,12,i%2?IRON:IRON2,x,y,34,a,.14]),...RING(8,8.6,(a,i,x,y)=>[7.4,1.4,1.8,IRON2,x,y,43,a+Math.PI/2])]},
  // a stump whose roots hold a stone bowl
  root:{top:38,h:32,parts:[[14,14,26,0x5a4028,0,0,0],[11,11,6,0x6e5234,0,0,24],...RING(6,9,(a,i,x,y)=>[5,4,14+i%3*5,0x4a3420,x,y,0,a,-.3]),...RING(8,9,(a,i,x,y)=>[7.8,4,7,i%2?0x7c7a70:0x6a685e,x,y,29,a+Math.PI/2]),...coals(31,6),[5,3,3,0x5c8a3a,8,5,27],[4,4,2,0x6fa04a,-9,3,34]]},
  // a shell on a pile in the fen
  shell:{top:39,h:28,parts:[[7,7,30,0x4e4638,0,0,0],[8,8,3,0x7a6a4c,0,0,9],[8,8,3,0x7a6a4c,0,0,22],...RING(9,8.6,(a,i,x,y)=>[6.4,2.6,8+Math.sin(a+Math.PI/2)*4,i%2?0xe8d8c4:0xd4b8a4,x,y,31,a+Math.PI/2]),[14,14,4,0xc8a894,0,0,29],[10,10,3,0x2c5a60,0,0,34]]},
  // a horned skull on three long bones
  skull:{top:43,h:28,parts:[...RING(3,8,(a,i,x,y)=>[3,3,34,0xd8ccb0,x*.75,y*.75,0,a,-.24]),...RING(3,13,(a,i,x,y)=>[5,5,3.6,0xc4b698,x,y,0,a]),[14,13,9,0xe0d6bc,0,0,31],[4,9,5,0xd0c4a6,8,0,29],[1.2,3.6,3.6,0x1c1410,7.2,3.4,34],[1.2,3.6,3.6,0x1c1410,7.2,-3.4,34],[3,3,9,0xb8a888,0,8,36,0,.3],[3,3,9,0xb8a888,0,-8,36,0,-.3],[10,10,2.4,COAL,0,0,39.4]]},
  // a great mushroom with its cap turned up
  cap:{top:38,h:32,parts:[[9,9,28,0xe4dac4,0,0,0],[11,11,4,0xd0c2a6,0,0,0],[13,13,3,0xf0e8d4,0,0,20],[18,18,4,0x8a4a6a,0,0,28],...RING(10,11,(a,i,x,y)=>[7.6,4.4,6.6,i%2?0xa85a80:0x964c72,x,y,30,a+Math.PI/2]),...RING(5,12.6,(a,i,x,y)=>[2.4,2.4,2.4,0xf4e4d0,x,y,33,a]),[15,15,3,0x4a5a2a,0,0,33.6]]},
  // a broken column with a bronze dish
  column:{top:47,h:32,parts:[[20,20,5,0xa89c84,0,0,0],[16,16,4,0xbcb096,0,0,5],[12,12,26,0xc8bca2,0,0,9],...RING(8,6.6,(a,i,x,y)=>[2,2,24,0xb0a48a,x,y,9,a]),[15,15,4,0xb0a488,0,0,35,.2],...RING(8,9.4,(a,i,x,y)=>[8,3.4,5,i%2?0x9a6a34:0xb07c40,x,y,40,a+Math.PI/2]),[16,16,3,0x7e5428,0,0,38.4],...coals(41,6)]},
  // three logs leaning together over a kettle of embers
  logs:{top:36,h:32,parts:[...RING(3,10,(a,i,x,y)=>[4.6,4.6,46,i%2?0x7a4a2a:0x5e3820,x*.55,y*.55,0,a,-.34]),[9,9,4,0x8a6a3c,0,0,33],...RING(8,7.4,(a,i,x,y)=>[6.6,3,8,i%2?IRON:IRON2,x,y,25,a+Math.PI/2]),[13,13,3,IRON,0,0,24],...coals(30,5),...RING(4,13,(a,i,x,y)=>[5,4,1.6,[0xc8642a,0xd88a34][i%2],x,y,0,a])]},
  // crystals round a stone cup
  crystal:{top:36,h:30,parts:[[16,16,8,0x44465a,0,0,0],[11,11,22,0x565a72,0,0,6],[15,15,4,0x44465a,0,0,27],...RING(6,8.6,(a,i,x,y)=>[4,4,11+i%3*5,i%2?0x7ac0f0:0x9a8af0,x,y,25,a,.3]),...RING(4,9,(a,i,x,y)=>[3.4,3.4,8+i%2*6,0x6ab0e8,x,y,0,a,.4]),[11,11,3,0x28304a,0,0,32]]},
  // a rusted cage on a crooked iron pole
  cage:{top:36,h:27,parts:[[12,12,3,0x4a3a34,0,0,0],[4,4,18,0x5c3c30,0,0,2,0,.08],[4,4,17,0x6a4434,1,0,18,0,-.08],[13,13,2.4,0x5c3c30,0,0,33],...coals(34,4),...RING(6,7,(a,i,x,y)=>[1.7,1.7,31,i%2?0x7a4a36:0x5c3c30,x,y,34,a]),[15,15,2.4,0x6a4434,0,0,64],[8,8,3,0x5c3c30,0,0,66],[1.6,6,6,0x4a3a34,0,0,68]]},
  // black stone with four horns, lava in its cracks
  horns:{top:43,h:36,parts:[[22,22,6,0x1c1a22,0,0,0],[17,17,7,0x26232e,0,0,6],[12,12,22,0x1c1a22,0,0,12],[12.6,2,18,0xe85a1c,0,0,14],[2,12.6,18,0xc84010,0,0,14],[19,19,5,0x2c2834,0,0,34],...RING(4,10,(a,i,x,y)=>[4.6,4.6,15,0x34303e,x,y,37,a,.3]),...RING(4,13.4,(a,i,x,y)=>[3,3,9,0x4a4456,x,y,50,a,-.1]),...coals(38,6)]}};
/* the boxes of one holder as one shape */
export function holderGeo(name){const H=HOLDERS[name]||HOLDERS.basket,P=[],N=[],C=[],I=[],M=new Matrix4(),Q=new Quaternion(),E=new Euler(),V=new Vector3(),W=new Vector3(),c=new Color(),one=new Vector3(1,1,1);
  H.parts.forEach(([w,d,h,col,x,y,z,a=0,lean=0])=>{const b=new BoxGeometry(w,d,h).scale(1,-1,1).translate(0,0,h/2);E.set(0,lean,a,'ZYX');M.compose(V.set(x,y,z),Q.setFromEuler(E),one);const p=b.attributes.position,n=b.attributes.normal,o=P.length/3;c.setHex(col);
    for(let i=0;i<p.count;i++){W.fromBufferAttribute(p,i).applyMatrix4(M);P.push(W.x,W.y,W.z);W.fromBufferAttribute(n,i).applyQuaternion(Q);N.push(W.x,W.y,W.z);C.push(c.r,c.g,c.b)}for(const i of b.index.array)I.push(i+o);b.dispose()});
  const g=new BufferGeometry();g.setAttribute('position',new BufferAttribute(new Float32Array(P),3));g.setAttribute('normal',new BufferAttribute(new Float32Array(N),3));g.setAttribute('color',new BufferAttribute(new Float32Array(C),3));g.setIndex(I);return{g,top:H.top,h:H.h}}

/* How a standing flame moves: a window of six seconds at a time, each with one of the movements. In a lamp behind glass it only flickers, and now and then
   dies down and comes back; in the open it follows the stage's own habit (mv), leans when the wind is up, struggles in the rain and dances when a hero is near. */
const rnd=(a,b)=>{const v=Math.sin(a*127.1+b*311.7)*43758.5453;return v-Math.floor(v)},WIN=6;
export function standMove(i,t,{open,mv='idle',wind=0,rain=0,near=false,still=false}){const ph=rnd(i,3)*WIN,w=Math.floor((t+ph)/WIN),r=rnd(i,w+17),start=w*WIN-ph;let m='idle';
  if(still)m='idle';else if(!open)m=r<.05?'relight':'idle';
  else if(near)m='dance';else if(rain>.35&&r<.55)m='relight';else if(wind>.6&&r<.65)m='sway';else if(r<.6)m=mv;else if(r<.72)m='flare';else if(r<.82)m='sway';
  return[m,start]}

/* The owner's smooth flame (his "Dayrim flames 3D" page, 2026-12-23), for a look with smooth:1 (relax mode's lamps): a teardrop, round from every side,
   in three layers (a halo, the body, a bright heart), pushed about by noise. Its shape, colours and movements are the page's own. */
const SMOOTH={inferno:[[.98,.001,0],[1,.093,0],[1,.392,0],[.99,.973,.127]]},SM_H=1.3,SM_MAX=64;
const SM_VERT=`uniform float uT,uIn,uTall;uniform vec3 uE;attribute vec4 aP;attribute vec4 aS;attribute vec3 aG;varying float vH,vNo,vGl;varying vec3 vN;
vec4 pm(vec4 x){return mod(((x*34.)+1.)*x,289.);}
float sn(vec3 v){const vec2 C=vec2(1./6.,1./3.);vec3 i=floor(v+dot(v,C.yyy)),x0=v-i+dot(i,C.xxx),g=step(x0.yzx,x0.xyz),l=1.-g,i1=min(g.xyz,l.zxy),i2=max(g.xyz,l.zxy),x1=x0-i1+C.xxx,x2=x0-i2+C.yyy,x3=x0-.5;i=mod(i,289.);
  vec4 p=pm(pm(pm(i.z+vec4(0.,i1.z,i2.z,1.))+i.y+vec4(0.,i1.y,i2.y,1.))+i.x+vec4(0.,i1.x,i2.x,1.));vec3 ns=.142857142857*vec3(2.,.5,1.)-vec3(0.,1.,0.);
  vec4 j=p-49.*floor(p*ns.z*ns.z),x_=floor(j*ns.z),y_=floor(j-7.*x_),x=x_*ns.x+ns.yyyy,y=y_*ns.x+ns.yyyy,h=1.-abs(x)-abs(y),b0=vec4(x.xy,y.xy),b1=vec4(x.zw,y.zw),s0=floor(b0)*2.+1.,s1=floor(b1)*2.+1.,sh=-step(h,vec4(0.)),a0=b0.xzyw+s0.xzyw*sh.xxyy,a1=b1.xzyw+s1.xzyw*sh.zzww;
  vec3 p0=vec3(a0.xy,h.x),p1=vec3(a0.zw,h.y),p2=vec3(a1.xy,h.z),p3=vec3(a1.zw,h.w);vec4 nm=1.79284291400159-.85373472095314*vec4(dot(p0,p0),dot(p1,p1),dot(p2,p2),dot(p3,p3));
  vec4 m=max(.6-vec4(dot(x0,x0),dot(x1,x1),dot(x2,x2),dot(x3,x3)),0.);m*=m;return 42.*dot(m*m,vec4(dot(p0*nm.x,x0),dot(p1*nm.y,x1),dot(p2*nm.z,x2),dot(p3*nm.w,x3)));}
void main(){vec3 p=position;float h=p.y/${SM_H.toFixed(2)},sd=aG.y,n=sn(vec3(p.x*2.2,p.y*1.6-uT*1.6,p.z*2.2+sd)),n2=sn(vec3(p.x*4.,p.y*3.-uT*2.72,p.z*4.+sd*2.));
  p.xz+=normalize(p.xz+1e-5)*(n*.7+n2*.3)*.08*(.3+h*1.4);p.y+=n2*.032*h;p.xz*=aS.y;p.y*=aS.x;p.x+=aS.z*h*h*1.3;p.z+=aS.w*h*h*1.3;p*=vec3(uIn,uTall,uIn)*aP.w;
  vH=h;vNo=n;vGl=aG.x;vN=vec3(normal.x,normal.z,normal.y);gl_Position=projectionMatrix*viewMatrix*vec4(aP.xyz+vec3(p.x,p.z,p.y),1.);}`;
/* it is laid over the picture like light (screen). The body and the heart leave a flame's mark (.976), so the night's tint does not reach them */
const SM_FRAG=`uniform vec3 uE,uC0,uC1,uC2;uniform float uA,uCut;varying float vH,vNo,vGl;varying vec3 vN;
void main(){float f=abs(dot(normalize(vN),uE));vec3 c=mix(uC0,uC1,smoothstep(0.,.55,vH));c=mix(c,uC2,smoothstep(.5,1.,vH));c*=(1.+.22*vNo)*vGl;
  float a=clamp(uA*pow(f,1.3)*(1.-smoothstep(.72,1.,vH))*(.55+.45*smoothstep(0.,.12,vH)),0.,1.);if(a<uCut)discard;gl_FragColor=vec4(min(c,vec3(1.))*a,.976);}`;
const ease=(a,b,x)=>{x=Math.min(1,Math.max(0,(x-a)/(b-a)));return x*x*(3-2*x)};
/* [height, width, lean x, lean y, size, glow] of a flame behind glass at time t: it flickers, and now and then dies down and lights again */
export function smoothMove(m,t,start,ph){const q=t+ph,o=[1+.04*Math.sin(q*9)+.03*Math.sin(q*13.7),1+.02*Math.sin(q*7.3),.05*Math.sin(q*1.3),.04*Math.cos(q*1.1),1,1+.06*Math.sin(q*11)];
  if(m==='relight'){const p=(t-start)/3;if(p>=0&&p<1){o[4]=p<.35?1-.92*ease(0,.35,p):p<.55?.08+.02*Math.sin(t*25):p<.68?.08+1.17*ease(.55,.68,p):1.25-.25*ease(.68,.85,p);o[5]*=.75+.25*o[4]}}return o}
function smoothFlames(root,kind){const [c0,c1,c2,c3]=SMOOTH[kind]||SMOOTH.inferno,pr=[];for(let i=0;i<=20;i++){const t=i/20;pr.push(new Vector2(.4*Math.pow(Math.sin(Math.PI*Math.pow(t,.55)),.9)*(1-t*.2)+1e-4,t*SM_H))}
  const L=new LatheGeometry(pr,20),g=new InstancedBufferGeometry();for(const k of ['position','normal'])g.setAttribute(k,L.attributes[k]);g.setIndex(L.index);const at=['aP','aS','aG'].map((k,i)=>{const a=new InstancedBufferAttribute(new Float32Array(SM_MAX*(i<2?4:3)),i<2?4:3);a.setUsage(DynamicDrawUsage);g.setAttribute(k,a);return a}),E={value:new Vector3(0,1,0)};g.instanceCount=0;
  const list=[[c1,c1,c0,.28,0,1.3,1.12],[c2,c1,c0,.85,.3,1,1],[c3,c3,c2,.95,.3,.55,.72]].map(([a,b,c,al,cut,w,h],i)=>{const m=new ShaderMaterial({vertexShader:SM_VERT,fragmentShader:SM_FRAG,transparent:true,depthWrite:false,
      blending:CustomBlending,blendEquation:AddEquation,blendSrc:OneFactor,blendDst:OneMinusSrcColorFactor,blendSrcAlpha:i?OneFactor:ZeroFactor,blendDstAlpha:i?ZeroFactor:OneFactor,
      uniforms:{uT:FLU.time,uE:E,uC0:{value:new Vector3(...a)},uC1:{value:new Vector3(...b)},uC2:{value:new Vector3(...c)},uA:{value:al},uCut:{value:cut||.02},uIn:{value:w},uTall:{value:h}}});
    m.userData={nomark:1,solid:false,smoked:1};const o=new Mesh(g,m);o.frustumCulled=false;o.renderOrder=1+i;root.add(o);return o});let n=0;
  return{start(R,U){n=0;E.value.crossVectors(R,U).normalize()},
    add(x,y,z,h,o,ph){if(n>=SM_MAX)return;at[0].setXYZW(n,x,y,z,h/SM_H*o[4]);at[1].setXYZW(n,o[0],o[1],o[2],o[3]);at[2].setXYZ(n,o[5],ph*7.31,0);n++},
    end(){g.instanceCount=n;for(const a of at)a.needsUpdate=true;for(const o of list)o.visible=n>0},count:()=>n,
    dispose(){for(const o of list){root.remove(o);o.material.dispose()}g.dispose();L.dispose()}}}

/* The ring of fire round a hero's feet: everybody's aura (vxAuraRing in src/effects3d.js), the berserk Ranger's fire and an ultimate's. Owner, 2026-12-24:
   "minimal, non-blocking the character and at ground level only"; until then flames stood behind the whole body, and a fire burned along the Ranger's outline, and in
   third person both hid what you aimed at. One low ring a hero stands on the ground: small tongues that grow, curl and die, each in its own time, joined by a
   creeping rim, and drawn like the owner's flames (in pixels of their size, in four flat shades, twelve pictures a second). rings(L), RING_N numbers each: x, y, the
   floor (its height, or 0 for the ground), radius, how tall a flame is, how strongly it burns (0 to RING_TOP), colour (0xrrggbb), a number of its own. On the
   ground it follows the slope and lies on the water. Drawn twice: its colour over the picture, then a flame's mark (.976), which leaves the colours alone. */
export const RING_MAX=24,RING_N=8,RING_TOP=1.4;
const RING_SEG=40,RING_H=1.5,RING_VERT=`attribute vec4 aA,aB,aC;varying vec2 vP,vS;varying vec4 vC;
void main(){float a=position.x*6.2831853;vec2 d=vec2(cos(a),sin(a))*aA.w*(1.+.1*position.y);
  // vS: how many flames' heights it is round, and its number; vP: where on it, in heights of a flame
  vS=vec2(aA.w*6.2831853/aC.x,aC.w);vP=vec2(position.x*vS.x,position.y*${RING_H.toFixed(1)});vC=aB;
  vec4 v=viewMatrix*vec4(aA.xy+d,aA.z+dot(d,aC.yz)+aC.x*vP.y,1.),o=projectionMatrix*v;
  // it counts as a little nearer than it is, so that short grass does not hide it
  v.z+=aA.w*.2;vec4 b=projectionMatrix*v;o.z=b.z/b.w*o.w;gl_Position=o;}`,
RING_FRAG=`uniform float uT;varying vec2 vP,vS;varying vec4 vC;
float h1(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1.,0.)),f.x),mix(h1(i+vec2(0.,1.)),h1(i+vec2(1.,1.)),f.x),f.y);}
float smax(float a,float b,float k){float h=max(k-abs(a-b),0.)/k;return max(a,b)+h*h*k*.25;}
void main(){float N=max(5.,floor(vS.x/.6+.5)),s=vS.y*3.7,t=floor(uT*12.)/12.,on=vC.a,top=0.;
  vec2 p=(floor(vP*11.)+.5)/11.;float i0=floor(p.x/vS.x*N),an=p.x/vS.x*6.2831853,
  // the rim that joins them: a low fire creeping round
  e=(.08+.2*vn(vec2(cos(an),sin(an))*vS.x*.5+vec2(s,-t*2.6)))*min(1.,on*1.4)-p.y;
  for(int j=-1;j<=1;j++){float f=mod(i0+float(j),N),c=t/(.55+.45*h1(vec2(f,s)))+h1(vec2(f,s+3.)),k=floor(c),u=c-k,// k: which of its lives, u: how far through it
      big=(.6+.52*h1(vec2(k,f+s)))*(.35+.65*on),L=big*smoothstep(0.,.32,u)*(1.-.4*smoothstep(.6,1.,u)),w=.2*(.5+.5*big)*smoothstep(0.,.2,u)*(1.-smoothstep(.62,1.,u)),y=p.y/max(L,.001),
      x=p.x-(i0+float(j)+.5+.6*(h1(vec2(f+k*7.,s+1.))-.5))/N*vS.x-sin(y*3.4-t*7.+f*2.4)*.09*y*big;
    if(y<1.){float z=w*(y<.25?sqrt(max(0.,1.-pow((.25-y)/.6,2.))):pow((1.-y)/.75,1.15))-abs(x);if(z>e)top=y;e=smax(e,z,.06);}}
  if(e<=.004)discard;
#ifdef MARK
  gl_FragColor=vec4(0.,0.,0.,.976);
#else
  float hot=e*(1.-.5*top);vec3 c=vC.rgb;vec4 o=hot>.13?vec4(mix(c,vec3(1.),.72),.86):hot>.075?vec4(mix(c,vec3(1.),.3),.8):hot>.03?vec4(c,.74):vec4(c*.5,.62);o.a*=min(1.,on*2.);gl_FragColor=o;
#endif
}`;
function ringMesh(root){const P=[],I=[];for(let i=0;i<=RING_SEG;i++){P.push(i/RING_SEG,0,0,i/RING_SEG,1,0);if(i<RING_SEG)I.push(i*2,i*2+2,i*2+3,i*2,i*2+3,i*2+1)}
  const g=new InstancedBufferGeometry();g.setAttribute('position',new BufferAttribute(new Float32Array(P),3));g.setIndex(new BufferAttribute(new Uint16Array(I),1));g.instanceCount=0;
  const [A,B,C]=['aA','aB','aC'].map(k=>{const a=new InstancedBufferAttribute(new Float32Array(RING_MAX*4),4);a.setUsage(DynamicDrawUsage);g.setAttribute(k,a);return a}),time={value:0};
  const list=[0,1].map(mark=>{const m=new ShaderMaterial({vertexShader:RING_VERT,fragmentShader:RING_FRAG,defines:mark?{MARK:1}:{},side:DoubleSide,transparent:true,depthWrite:false,uniforms:{uT:time},
      blending:CustomBlending,blendEquation:AddEquation,blendSrc:mark?ZeroFactor:SrcAlphaFactor,blendDst:mark?OneFactor:OneMinusSrcAlphaFactor,blendSrcAlpha:mark?OneFactor:ZeroFactor,blendDstAlpha:mark?ZeroFactor:OneFactor});
    m.userData={nomark:1,solid:false,smoked:1};const o=new Mesh(g,m);o.frustumCulled=false;o.renderOrder=7+mark;o.visible=false;root.add(o);return o}),
    // how steep the ground is there; a wall or a cliff beside it is no slope
    lean=(a,b,R)=>Math.abs(a-b)>R*1.8?0:(a-b)/(2*R);
  return{set(L,t,calm){let n=0;time.value=calm?t*.35:t;for(let i=0;i+RING_N<=L.length&&n<RING_MAX;i+=RING_N,n++){const [x,y,up,R,h,on,c,k]=L.slice(i,i+RING_N),S=GROUND.stand,wet=!(up>0)&&GROUND.wet(x,y),flat=up>0||wet;
      A.setXYZW(n,x,y,up>0?up:wet?GROUND.water:S(x,y),R);B.setXYZW(n,(c>>16&255)/255,(c>>8&255)/255,(c&255)/255,Math.min(RING_TOP,on));C.setXYZW(n,h,flat?0:lean(S(x+R,y),S(x-R,y),R),flat?0:lean(S(x,y+R),S(x,y-R),R),k)}
      g.instanceCount=n;A.needsUpdate=B.needsUpdate=C.needsUpdate=true;for(const o of list)o.visible=n>0},
    count:()=>g.instanceCount,dispose(){for(const o of list){root.remove(o);o.material.dispose()}g.dispose()}}}

const MODELS=new Map();
const FAR=1900,FAR_LIGHT=1000,POOL=520;
export function createFires(scene){
  const root=new Group();scene.add(root);const fl=quads(POOL);fl.attributes.aA.setUsage(DynamicDrawUsage);fl.attributes.aB.setUsage(DynamicDrawUsage);fl.instanceCount=0;
  const flames=new Mesh(fl,MAT);flames.frustumCulled=false;flames.visible=false;root.add(flames);const ring=ringMesh(root);
  const solidM=new MeshLambertMaterial({vertexColors:true}),holdM=new MeshLambertMaterial({vertexColors:true}),
    // the glass keeps the picture's mark (alpha) as it is, and takes the light of the flame in it
    glassM=new MeshBasicMaterial({vertexColors:true,transparent:true,opacity:.3,depthWrite:false,blending:CustomBlending,blendEquation:AddEquation,blendSrc:SrcAlphaFactor,blendDst:OneMinusSrcAlphaFactor,blendSrcAlpha:ZeroFactor,blendDstAlpha:OneFactor});
  let urls=null,look=null,posts=[],fires=[],lamp=null,solid=null,glass=null,hold=null,holder=null,want='',soft=null,bench=null,benchG=null,seats=[];const O=new Object3D();
  const drop=m=>{if(m){root.remove(m);m.dispose()}},inst=(g,mat,n)=>{const m=new InstancedMesh(g,mat,Math.max(1,n));m.count=0;m.frustumCulled=false;root.add(m);return m};
  function lamps(){drop(solid);drop(glass);solid=glass=lamp=null;const id=look&&look.lamp;want=id||'';if(!id||!posts.length)return;const put=L=>{if(want!==id)return;lamp=L;if(L.solid){solid=inst(L.solid,solidM,posts.length);solid.castShadow=solid.receiveShadow=true}if(L.glass){glass=inst(L.glass,glassM,posts.length);glass.renderOrder=5}};
    if(MODELS.has(id)){put(MODELS.get(id));return}if(!urls||!urls.lamps[id])return;
    fetch(urls.lamps[id]).then(r=>{if(!r.ok)throw new Error(id+': '+r.status);return r.arrayBuffer()}).then(b=>{const L=parseLamp(b);MODELS.set(id,L);put(L)}).catch(e=>console.warn('Lamp post unavailable',e))}
  return{
    /* a: {sheet, lamps:{id:url}, solid: the 3D flame of the buildings} */
    load(a){urls=a;loadFlame(a.solid);if(!FLU.map.value){const im=new Image(),tx=new Texture(im);tx.magFilter=tx.minFilter=NearestFilter;tx.generateMipmaps=false;tx.flipY=false;tx.colorSpace=NoColorSpace;FLU.map.value=tx;im.onload=()=>{tx.needsUpdate=true;FLU.ready=true};im.onerror=()=>console.warn('The flames did not load');im.src=a.sheet}if(!lamp)lamps()},
    ready:()=>FLU.ready,
    /* a lamp post model already read (the tests) */
    model(id,L){MODELS.set(id,L)},
    /* st.fire: the stage's look (FIRE_LOOK), st.posts: lamp posts, st.props: open fires are the ones called 'lamp' */
    set(st){look=st.fire||null;if(!!soft!==!!(look&&look.smooth)){if(soft)soft.dispose();soft=look&&look.smooth?smoothFlames(root,look.fl):null}posts=look&&st.posts||[];fires=look?(st.props||[]).filter(o=>o.t==='lamp'):[];
      /* the benches by the posts (three/bench.js); st.benches: BENCH in src/game.js */drop(bench);bench=null;seats=look&&st.benches||[];if(seats.length){bench=inst(benchG=benchG||benchGeo(),holdM,seats.length);bench.castShadow=bench.receiveShadow=true}
      drop(hold);if(hold)holder.g.dispose();hold=holder=null;if(fires.length){holder=holderGeo(look.hold);hold=inst(holder.g,holdM,fires.length);hold.castShadow=hold.receiveShadow=true}lamps()},
    /* f: the frame; see: is this ground point in the picture; view {R,U}; eye [x,y] or null; own: the posts whose flame is drawn elsewhere (three/pieces.js). f.lamps: which posts burn (all, if it is not there) */
    update(f,{on,light,see,R,U,eye,own}){root.visible=!!on;if(!on)return;const t=f.time||0,A=fl.attributes.aA.array,B=fl.attributes.aB.array,wx=f.wx||{};let n=0;
      FLU.time.value=t;FLU.R.value.set(R[0],R[1],R[2]||0).normalize();FLU.U.value.set(U[0],U[1],U[2]).normalize();
      const far=light?FAR_LIGHT:FAR,ok=o=>see(o.x,o.y)&&!(eye&&Math.hypot(o.x-eye[0],o.y-eye[1])>far),hero=f.hero,near=o=>!!hero&&Math.hypot(o.x-hero.x,o.y-hero.y)<95;
      const add=(x,y,z,h,k,m,s)=>{if(n>=POOL)return;A[n*4]=x;A[n*4+1]=y;A[n*4+2]=z;A[n*4+3]=h;B[n*3]=k;B[n*3+1]=m;B[n*3+2]=s;n++},kind=look?flameNo(look.fl):0,kop=look?flameNo(look.op):0;
      const env=open=>({open,mv:look.mv,wind:wx.wind||0,rain:wx.rain||0,still:!!f.reduced});
      if(soft)soft.start(FLU.R.value,FLU.U.value);if(glass)glass.renderOrder=RF.small?13/* after the fire in it (realfires.js) */:5;if(solid||glass){let k=0;const e=env(!lamp.closed);for(let i=0;i<posts.length;i++){const p=posts[i];if(!ok(p))continue;const z=GROUND.stand(p.x,p.y);O.position.set(p.x,p.y,z);O.rotation.set(0,0,p.a||0);O.updateMatrix();if(solid)solid.setMatrixAt(k,O.matrix);if(glass)glass.setMatrixAt(k,O.matrix);k++;
          if(RF.near('p'+i,p.x,p.y)){const g=RF.glow('p'+i,!f.lamps||!!f.lamps[i]),c=Math.cos(p.a||0),s=Math.sin(p.a||0);if(g>.02)lamp.fire.forEach((q,j)=>RF.L.push({id:'p'+i+'.'+j,/* an open bowl is a brazier */kind:q.h<18?'lamp':'medium',x:p.x+q.x*c-q.y*s,y:p.y+q.x*s+q.y*c,z:z+q.z,high:q.h*(look.size||1),colour:look.fl,wind:lamp.closed?0:1,power:g}));continue}
          if(f.lamps&&!f.lamps[i]||own&&own.has(i))continue;
          const c=Math.cos(p.a||0),s=Math.sin(p.a||0);lamp.fire.forEach((q,j)=>{const [m,st]=standMove(p.i*3+j,t,e),fx=p.x+q.x*c-q.y*s,fy=p.y+q.x*s+q.y*c;if(soft)soft.add(fx,fy,z+q.z,q.h*(look.size||1),smoothMove(m,f.reduced?0:t,st,p.i*.37),p.i+1);else add(fx,fy,z+q.z,q.h,kind,moveNo(m),st)})}
        for(const m of [solid,glass])if(m){m.count=k;m.instanceMatrix.needsUpdate=true}}
      /* a bench is as small as the bodies are (third person), and stands that much nearer its post: f.benchAt */
      if(bench){let k=0;const q=f.bodyK||1;for(const o of seats){if(!ok(o))continue;const m=f.benchAt?f.benchAt(o,q):o;O.position.set(m.x,m.y,GROUND.stand(m.x,m.y));O.rotation.set(0,0,o.a);O.scale.setScalar(q);O.updateMatrix();bench.setMatrixAt(k++,O.matrix)}O.scale.setScalar(1);bench.count=k;bench.instanceMatrix.needsUpdate=true}
      if(hold){let k=0;const e=env(true);fires.forEach((p,i)=>{if(!ok(p))return;const z=GROUND.stand(p.x,p.y);O.position.set(p.x,p.y,z);O.rotation.set(0,0,i*1.3);O.updateMatrix();hold.setMatrixAt(k++,O.matrix);e.near=near(p);if(RF.on){RF.L.push({id:'o'+i,x:p.x,y:p.y,z:z+holder.top,high:holder.h,colour:look.op,wind:1});return}const [m,st]=standMove(i+200,t,e);add(p.x,p.y,z+holder.top,holder.h,kop,moveNo(m),st)});hold.count=k;hold.instanceMatrix.needsUpdate=true}
      const L=f.flames||[];for(let i=0;i+6<L.length;i+=7)add(L[i],L[i+1],L[i+2],L[i+3],L[i+4],L[i+5],L[i+6]);
      if(soft)soft.end();fl.instanceCount=n;flames.visible=FLU.ready&&n>0;fl.attributes.aA.needsUpdate=fl.attributes.aB.needsUpdate=true},
    /* L: RING_N numbers a hero (RING_N above); calm: reduced motion */
    rings(L,t,calm){ring.set(L,t,calm)},
    info:()=>({look,posts:posts.length,fires:fires.length,flames:fl.instanceCount+(soft?soft.count():0),rings:ring.count(),shown:solid?solid.count:0,held:hold?hold.count:0,benches:seats.length,seen:bench?bench.count:0,tris:lamp?lamp.tris:0}),
    dispose(){if(soft)soft.dispose();ring.dispose();drop(solid);drop(glass);drop(hold);drop(bench);if(benchG)benchG.dispose();if(holder)holder.g.dispose();scene.remove(root);fl.dispose();solidM.dispose();glassM.dispose();holdM.dispose()}};
}
