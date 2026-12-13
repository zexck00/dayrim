/* Vegetation and scenery, one kit per stage, shared by Pixel 3D and the voxel view and drawn with instancing (one draw per
   kind and variant, only what is near the view). Shapes are rounded and uneven on purpose (owner request 2026-12-02: less
   boxy): lumpy leaf balls with ragged tufts, bent trunks with roots, curved blades of grass, weathered rocks.
   Shapes are built y-up like any Three.js primitive, then turned into the game's axes (x east, y south, z up).
   Canopies sway in the wind in the vertex shader; glowing parts (mushroom caps, crystals, lava) are unlit. */
import {BufferGeometry,Float32BufferAttribute,InstancedMesh,Matrix4,Quaternion,Vector3,Euler,Color,Group,MeshBasicMaterial,
  CylinderGeometry,ConeGeometry,IcosahedronGeometry,DodecahedronGeometry,SphereGeometry,BoxGeometry,OctahedronGeometry,TorusGeometry} from '../vendor/three.module.js';

import {landMaterial} from './weather.js';

/* y-up → game axes: swap y and z (a mirror, which also matches the camera's mirrored screen) */
const TO_GAME=new Matrix4().set(1,0,0,0, 0,0,1,0, 0,1,0,0, 0,0,0,1);
const tmpC=new Color(),mc1=new Color(),mc2=new Color();
/* a colour between two (a kit's own shade made from the stage's colours) */
const mixc=(a,b,k)=>'#'+mc1.set(a).lerp(mc2.set(b),k).getHexString();
/* one part: a primitive, a colour, a place, optional rotation/scale; glow parts skip lighting */
const P=(geo,col,x=0,y=0,z=0,o={})=>{
  if(o.sx||o.sy||o.sz)geo.scale(o.sx||1,o.sy||1,o.sz||1);
  if(o.rx||o.ry||o.rz)geo.applyMatrix4(new Matrix4().makeRotationFromEuler(new Euler(o.rx||0,o.ry||0,o.rz||0)));
  geo.translate(x,y,z);return{geo,col,glow:!!o.glow,sway:(o.sway!==undefined?o.sway:1)+(o.short?4:0),soft:!!geo.userData.soft,lit:o.lit||0,round:o.round?1:0};
};
const cyl=(r1,r2,h,s=5)=>new CylinderGeometry(r1,r2,h,s,1),cone=(r,h,s=6)=>new ConeGeometry(r,h,s,1),ico=(r,d=0)=>new IcosahedronGeometry(r,d),box=(x,y,z)=>new BoxGeometry(x,y,z);

/* Merge parts into one flat-shaded geometry with vertex colours and a sway weight */
function merge(parts){
  if(!parts.length)return null;
  const pos=[],nor=[],col=[],sw=[];
  for(const p of parts){// flat normals first (soft parts keep their smooth ones), then the mirror (which also turns the normals the right way)
    const g=(p.geo.index?p.geo.toNonIndexed():p.geo);if(!p.soft)g.computeVertexNormals();g.applyMatrix4(TO_GAME);
    const a=g.attributes.position.array,n=g.attributes.normal.array;tmpC.set(p.col);
    for(let i=0;i<a.length;i+=3){pos.push(a[i],a[i+1],a[i+2]);nor.push(n[i],n[i+1],n[i+2]);
      // lit: a lighter or darker part; round: leaves are lighter on top and darker underneath, a little uneven
      const k=1+p.lit+(p.round?.17*n[i+2]-.04+.09*(hs(Math.round(a[i]),Math.round(a[i+1]*3+a[i+2]))-.5):0);
      col.push(Math.min(1,tmpC.r*k),Math.min(1,tmpC.g*k),Math.min(1,tmpC.b*k));sw.push(p.sway)}
    p.geo.dispose()}
  const g=new BufferGeometry();g.setAttribute('position',new Float32BufferAttribute(pos,3));g.setAttribute('normal',new Float32BufferAttribute(nor,3));
  g.setAttribute('color',new Float32BufferAttribute(col,3));g.setAttribute('sway',new Float32BufferAttribute(sw,1));return g;
}

/* ---- shape helpers: rounded, uneven, natural ----
   soft parts keep smooth normals (leaves, trunks, caps); rocks stay faceted. QL lowers the detail for phones. */
let QL=0;
const hs=(a,b=0)=>{const s=Math.sin(a*127.1+b*311.7+7.3)*43758.5453;return s-Math.floor(s)};
/* a lumpy ball: an icosphere pushed in and out by a few waves, so no two look alike; wob 0 is a perfect ball */
function blob(r,seed=0,wob=.14,d=2){const g=new IcosahedronGeometry(1,Math.max(0,d-QL)),p=g.attributes.position,n=g.attributes.normal,a=hs(seed)*6.28,b=hs(seed,2)*6.28;
  for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i),z=p.getZ(i),k=1+wob*(Math.sin(x*3.1+a)+Math.sin(y*3.7+b)+Math.sin(z*3.3+a+b))*.55+wob*.45*Math.sin(x*7+z*6+b)*Math.cos(y*6+a);
    n.setXYZ(i,x,y,z);p.setXYZ(i,x*k*r,y*k*r,z*k*r)}
  g.userData.soft=true;return g}
/* a rock: the same ball, coarser and faceted, with a flat foot */
function rockGeo(r,seed=0,wob=.3,d=1){const g=blob(r,seed,wob,d+QL),p=g.attributes.position;for(let i=0;i<p.count;i++)if(p.getY(i)<-r*.35)p.setY(i,-r*.35);g.userData.soft=false;return g}
/* a trunk or branch: tapered, bent, with a root flare when it stands on the ground */
function trunkGeo(r0,r1,h,{bend=0,seed=0,flare=.7,seg=8}={}){const g=new CylinderGeometry(r1,r0,h,Math.max(5,seg-QL*2),4),p=g.attributes.position,a=hs(seed,5)*6.28;
  for(let i=0;i<p.count;i++){let x=p.getX(i),z=p.getZ(i);const y=p.getY(i)+h/2,u=y/h,th=Math.atan2(z,x),f=1+flare*Math.exp(-u*9)*(1+.35*Math.cos(th*3+a))+.05*Math.sin(th*5+u*7+a);x=x*f+Math.cos(a)*bend*u*u;z=z*f+Math.sin(a)*bend*u*u;p.setXYZ(i,x,y,z)}
  g.computeVertexNormals();g.userData.soft=true;return g}
/* a blade of grass or a leaf frond: a thin curved strip, seen from both sides, lit from above like the ground */
function bladeGeo(w,h,lean,turn,up=.75){const pos=[],nor=[],N=QL?2:3,c=Math.cos(turn),s=Math.sin(turn),at=(u,k)=>{const ww=w*(1-u*u)*.5*k,out=lean*u*u,y=h*u*(1-.18*u*Math.min(1,Math.abs(lean)/h));return[out*c-ww*s,y,out*s+ww*c]};
  const tri=(a,b,d)=>{for(const q of [a,b,d,a,d,b]){pos.push(...q);nor.push(c*(1-up),up,s*(1-up))}};
  for(let i=0;i<N;i++){const u0=i/N,u1=(i+1)/N,a=at(u0,-1),b=at(u0,1),d=at(u1,1),e=at(u1,-1);tri(a,b,d);if(i<N-1)tri(a,d,e)}
  const g=new BufferGeometry();g.setAttribute('position',new Float32BufferAttribute(pos,3));g.setAttribute('normal',new Float32BufferAttribute(nor,3));g.userData.soft=true;return g}
/* a skirt of pine needles: a cone with a scalloped, drooping edge */
function skirtGeo(r,h,seed){const n=Math.max(7,13-QL*4),pos=[],ring=[];for(let i=0;i<n*2;i++){const a=i/(n*2)*6.283+hs(seed)*6,k=(i%2?.74:1)*(1+.12*(hs(seed,i)-.5));ring.push([Math.cos(a)*r*k,(i%2?.16:0)*h+hs(i,seed)*h*.06,Math.sin(a)*r*k])}
  for(let i=0;i<n*2;i++){const a=ring[i],b=ring[(i+1)%(n*2)];pos.push(0,h,0,...b,...a,0,h*.22,0,...a,...b)}
  const g=new BufferGeometry();g.setAttribute('position',new Float32BufferAttribute(pos,3));g.computeVertexNormals();return g}
/* a rounded cap (mushrooms, mounds): the top of a ball with a soft rolled rim */
function capGeo(r,h,seed=0,wob=.05){const g=new SphereGeometry(1,Math.max(8,16-QL*6),Math.max(4,7-QL*2),0,Math.PI*2,0,Math.PI*.56),p=g.attributes.position;
  for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i),z=p.getZ(i),k=1+wob*Math.sin(Math.atan2(z,x)*5+seed);p.setXYZ(i,x*r*k,Math.max(-.12,y)*h,z*r*k)}g.computeVertexNormals();g.userData.soft=true;return g}
/* leaves: small flat tufts over a ball of leaves, so its outline is ragged instead of smooth */
const tufts=(n,R,cx,cy,cz,cols,seed,{flat=1,size=3.6,sway=1}={})=>QL?[]:Array.from({length:n},(_,i)=>{const u=hs(seed,i),a=i*2.39996,y=1-1.65*u,q=Math.sqrt(Math.max(0,1-y*y)),s=size*(.7+.7*hs(i,seed));
  return P(new OctahedronGeometry(s,0),cols[i%cols.length],cx+Math.cos(a)*q*R,cy+y*R*flat,cz+Math.sin(a)*q*R,{sy:.55,rz:Math.cos(a)*.7*q,rx:-Math.sin(a)*.7*q,sway,lit:.12*y})});
/* a canopy: lumps of leaves in the stage's colours; list of [radius, x, y, z] */
const crown=(t,v,list,o={})=>list.flatMap(([r,x,y,z],i)=>[P(blob(r,v*7+i,o.wob||.13),t.canopy[(v+i)%3],x,y,z,{sy:o.sy||.88,sway:o.sway,round:1}),...tufts(o.n||Math.round(r*1.1),r*1.02,x,y,z,t.canopy,v*3+i,{flat:o.sy||.88,size:r*.21,sway:o.sway})]);
const limb=(r0,r1,h,col,x,y,z,rz,rx=0,o={})=>P(trunkGeo(r0,r1,h,{flare:0,bend:o.bend||2,seed:o.seed||h,seg:6}),col,x,y,z,{rz,rx,sway:o.sway===undefined?.3:o.sway});

/* ---- kits: (theme, variant) → parts ---- */
const TREES={
  oak:(t,v)=>[P(trunkGeo(5,3.2,32,{bend:3,seed:v}),t.trunk,0,0,0,{sway:0}),limb(2,1,17,t.trunk,0,20,0,.8),limb(1.8,.9,15,t.trunk,0,22,0,-.85,.3),
    ...crown(t,v,[[18,0,44,0],[13,-14,38,5],[12.5,13,39,-4],[11,3,36,12],[10.5,-3,37,-12],[11,1,57,1]])],
  pine:(t,v)=>{const p=[P(trunkGeo(3.8,1.4,56,{bend:1.5,seed:v}),t.trunk,0,0,0,{sway:0})];for(let i=0;i<6;i++){const u=i/5;p.push(P(skirtGeo(20-u*14.5,17-u*4,v*9+i),t.canopy[(v+i)%3],Math.sin(i*2+v)*.8,10+i*9.6,Math.cos(i*2+v)*.8,{sway:.35+u*.65,ry:i*.7,lit:-.05+u*.14}))}return p},
  willow:(t,v)=>{const p=[P(trunkGeo(6.4,4,30,{bend:6,seed:v+2}),t.trunk,0,0,0,{sway:0}),limb(2.4,1.2,18,t.trunk,0,22,0,.9),limb(2.2,1.1,18,t.trunk,0,22,0,-.9,.4),...crown(t,v,[[19,0,44,0],[13,-12,40,7],[13,12,41,-6]],{sy:.62})];
    for(let i=0;i<26;i++){const a=i*2.39996,R=13+9*hs(i,v),h=20+14*hs(v,i);p.push(P(bladeGeo(4.2,h,4,a,.4),t.canopy[(v+i)%3],Math.cos(a)*R,43-R*.18,Math.sin(a)*R,{rx:Math.PI,sway:1.2,lit:-.04}))}return p},
  dead:(t,v)=>{const p=[P(trunkGeo(5,2,42,{bend:7,seed:v+1}),t.trunk,0,0,0,{sway:0})],a0=hs(v,3)*6;for(let i=0;i<6;i++){const a=a0+i*1.9,y=18+i*4.4,L=20-i*1.6,c=Math.cos(a),s=Math.sin(a);p.push(limb(1.9-i*.2,.6,L,t.canopy[(v+i)%3],0,y,0,-c*.95,s*.95,{bend:4,seed:i+v}));
      p.push(limb(.9,.3,L*.55,t.trunk,c*L*.5,y+L*.42,s*L*.5,-c*.2+.5,s*.3,{bend:2,seed:i}))}return p},
  shroom:(t,v)=>{const p=[P(trunkGeo(7.5,5,36,{bend:4,seed:v,flare:.5,seg:10}),t.trunk,0,0,0,{sway:0}),P(capGeo(26,19,v),t.canopy[v],2,32,1,{sway:.2,round:1}),P(cyl(22,15,2.5,14),'#e8dcc4',2,31,1,{sway:.2}),P(capGeo(9,7,v+3),t.canopy[(v+1)%3],-13,13,8,{sway:.1}),P(trunkGeo(2.4,1.8,14,{bend:2,flare:.3}),t.trunk,-13,0,8,{sway:0})];
    for(let i=0;i<9;i++){const a=i*2.4+v,R=6+i*1.9,y=33+19*Math.sqrt(Math.max(0,1-(R/26)**2));p.push(P(blob(2.1+hs(i,v)*1.6,i,0,1),t.glow,2+Math.cos(a)*R,y,1+Math.sin(a)*R,{sy:.4,glow:true,sway:.2}))}return p},
  cypress:(t,v)=>[P(trunkGeo(3.4,2.4,14,{bend:0,seed:v}),t.trunk,0,0,0,{sway:0}),...[[10.5,0,20,0,1.25],[10,1,36,1,1.4],[8,-.5,52,0,1.5],[5,0,67,0,1.8]].flatMap(([r,x,y,z,s],i)=>[P(blob(r,v*5+i,.12),t.canopy[(v+i)%3],x,y,z,{sy:s,sway:.3+i*.15,round:1}),...tufts(9,r,x,y,z,t.canopy,i+v,{flat:s,size:2.2,sway:.3+i*.15})])],
  maple:(t,v)=>[P(trunkGeo(4.4,2.6,32,{bend:4,seed:v+4}),t.trunk,0,0,0,{sway:0}),...[0,1,2,3].map(i=>P(blob(1.5,i,.2,1),'#2a211a',Math.cos(i*2.2)*3.5,6+i*6,Math.sin(i*2.2)*3.5,{sy:.55,sway:0})),limb(1.8,.8,16,t.trunk,0,20,0,.8),limb(1.6,.8,15,t.trunk,0,21,0,-.8,-.4),
    ...crown(t,v,[[17,0,45,0],[13,-14,37,3],[12.5,13,39,-5],[11,4,37,11],[10,-2,58,2]],{wob:.17})],
  root:(t,v)=>{const p=[P(trunkGeo(9,5.5,24,{bend:4,seed:v,flare:.9,seg:10}),t.trunk,0,0,0,{sway:0}),...crown(t,v,[[18,0,33,0],[12,-13,29,6],[12,12,30,-6]],{sy:.6,sway:.3})];
    for(let i=0;i<6;i++){const a=i/6*6.283+hs(v)*2;p.push(P(new TorusGeometry(9+i%2*3,1.9,5,Math.max(5,9-QL*3),Math.PI),t.trunk,Math.cos(a)*12,-1,Math.sin(a)*12,{ry:-a,sway:0}))}
    for(let i=0;i<4;i++)p.push(P(blob(2,i,0,1),t.glow,Math.cos(i*1.7+v)*11,41-i*1.2,Math.sin(i*1.7+v)*11,{glow:true,sway:.3}));return p},
  thorn:(t,v)=>{const p=[P(trunkGeo(4.6,2.6,28,{bend:9,seed:v}),t.trunk,0,0,0,{sway:0})],a=hs(v,5)*6.28,X=Math.cos(a)*9,Z=Math.sin(a)*9;p.push(P(trunkGeo(2.6,1,30,{bend:-12,seed:v,flare:0}),t.trunk,X,27,Z,{sway:.3}),limb(1.9,.6,22,t.trunk,X*.6,20,Z*.6,.9),limb(1.7,.5,20,t.trunk,X*.5,18,Z*.5,-.8,.6));
    for(let i=0;i<16;i++){const b=i*2.4,y=8+i*3,k=Math.min(1,y/28)**2;p.push(P(cone(1.3,8+4*hs(i,v),5),t.canopy[(v+i)%3],X*k*(y>28?1-(y-28)/40:1)+Math.cos(b)*4,y,Z*k*(y>28?1-(y-28)/40:1)+Math.sin(b)*4,{rz:-Math.cos(b)*1.25,rx:Math.sin(b)*1.25,sway:.2}))}return p},
  /* More kinds (owner, 2026-12-08: "variate and re-draw the trees, it looks common now"): every stage mixes 5 or 6 of these
     (STAGE_THEMES trees), each with three variants, so a wood is never one tree repeated. */
  // birch: a slim white trunk with dark bark marks and small airy clusters of light leaves
  birch:(t,v)=>{const W='#e8e4d0',L=[mixc(t.canopy[2],t.grass[0],.45),mixc(t.canopy[1],t.grass[0],.3),t.canopy[2]],p=[P(trunkGeo(2.6,1.3,50,{bend:2.5,seed:v+7,flare:.4}),W,0,0,0,{sway:0})];
    for(let i=0;i<8;i++){const y=4+i*5.6,r=2.6-1.3*y/50+.15,a=i*2.1+v;p.push(P(box(1.9,.6,.5),'#2a2438',Math.cos(a)*r,y,Math.sin(a)*r,{ry:-a+Math.PI/2,sway:0}))}
    p.push(limb(1,.5,14,W,0,30,0,.7,.2,{seed:v}),limb(.9,.4,12,W,0,34,0,-.8,-.3,{seed:v+1}));
    return p.concat(crown(Object.assign({},t,{canopy:L}),v,[[9,1,52,0],[7,-8,44,4],[7,8,46,-3],[6,2,40,-8],[6.5,-3,59,2]],{sy:.95,n:10,wob:.2,sway:1.1}))},
  // bloom: a round crown of blossom on a short dark trunk, a few petals fallen round its foot
  bloom:(t,v)=>{const F=[t.flower[1],'#f8f4e4',t.flower[0]],L=[F[v%3],mixc(F[v%3],'#f8f4e4',.45),F[(v+1)%3]],B='#4a3524';
    return[P(trunkGeo(4,2.4,26,{bend:5,seed:v+3}),B,0,0,0,{sway:0}),limb(1.8,.8,15,B,0,17,0,.9),limb(1.6,.7,14,B,0,19,0,-.9,.5),
      ...crown(Object.assign({},t,{canopy:L}),v,[[14,0,36,0],[10,-11,31,4],[10,10,32,-4],[9,2,29,10],[8.5,0,46,0]],{wob:.18,n:18}),
      ...Array.from({length:6},(_,i)=>P(blob(1.3,i,0,1),L[i%3],Math.cos(i*2.3+v)*(11+i),.6,Math.sin(i*2.3+v)*(9+i),{sy:.22,sway:0}))]},
  // poplar: a tall narrow column of leaves
  poplar:(t,v)=>{const p=[P(trunkGeo(3,1.6,22,{bend:1,seed:v+5}),t.trunk,0,0,0,{sway:0})];
    for(let i=0;i<5;i++){const y=20+i*10.5,r=7.6-Math.abs(i-1.6)*1.25,sw=.25+i*.18;p.push(P(blob(r,v*4+i,.16),t.canopy[(v+i)%3],Math.sin(i+v)*.8,y,Math.cos(i*1.3+v)*.8,{sy:1.5,sway:sw,round:1}),...tufts(8,r,0,y,0,t.canopy,v+i*3,{flat:1.5,size:2,sway:sw}))}return p},
  // sapling: a young tree, thin and short, that bends further in the wind
  sapling:(t,v)=>{const L=[mixc(t.canopy[1],t.grass[0],.5),t.canopy[2],mixc(t.canopy[0],t.grass[1],.4)];
    return[P(trunkGeo(1.6,.8,22,{bend:3,seed:v+9,flare:.3}),t.trunk,0,0,0,{sway:.15}),limb(.6,.3,8,t.trunk,0,14,0,.8,0,{sway:.4}),
      ...crown(Object.assign({},t,{canopy:L}),v,[[7,0,26,0],[5,-5,22,3],[5,5,23,-2]],{sway:1.2,n:8})]},
  // fir: tall and narrow, stiff tiers of needles and a spike at the top
  fir:(t,v)=>{const p=[P(trunkGeo(3,1,66,{bend:.8,seed:v+2}),t.trunk,0,0,0,{sway:0})];
    for(let i=0;i<8;i++){const u=i/7;p.push(P(skirtGeo(13-u*10,12-u*3,v*7+i),t.canopy[(v+i)%3],0,8+i*7.6,0,{sway:.3+u*.6,ry:i*1.1,lit:-.1+u*.16}))}
    p.push(P(cone(1.6,9,5),t.canopy[v],0,71,0,{sway:1}));return p},
  // twist: windswept, its trunk bent hard to one side, flat pads of leaves
  twist:(t,v)=>{const a=hs(v+11,5)*6.28,c=Math.cos(a),s=Math.sin(a);
    return[P(trunkGeo(4.4,2,30,{bend:14,seed:v+11}),t.trunk,0,0,0,{sway:0}),limb(2,.9,20,t.trunk,c*8,22,s*8,-c*1.1,s*1.1,{bend:5,seed:v}),limb(1.6,.7,14,t.trunk,c*4,18,s*4,c*1.2,-s*1.2,{bend:3,seed:v+2}),
      ...crown(t,v,[[12,c*20,33,s*20],[9,c*6,40,s*6],[8,-c*10,29,-s*10],[7,c*30,29,s*30]],{sy:.42,wob:.2,n:12})]},
  // mangrove: a crown held up on arched stilt roots
  mangrove:(t,v)=>{const p=[P(trunkGeo(3.4,2.2,26,{bend:2,seed:v,flare:0}),t.trunk,0,8,0,{sway:0})];
    for(let i=0;i<7;i++){const a=i/7*6.283+hs(v)*2,R=8+3*hs(i,v);p.push(P(new TorusGeometry(R,1.1,4,Math.max(4,7-QL*3),Math.PI/2),t.trunk,0,0,0,{rz:Math.PI/2,ry:a,sway:0}))}
    return p.concat(crown(t,v,[[15,0,40,0],[10,-11,35,5],[10,11,36,-5],[9,2,46,-6]],{sy:.7,wob:.16}))},
  // stalk: a tall thin fungus with stacked caps and glowing gills
  stalk:(t,v)=>{const a=hs(v+4,5)*6.28,p=[P(trunkGeo(2.6,1.8,48,{bend:6,seed:v+4,flare:.6}),t.trunk,0,0,0,{sway:.1})];
    for(let i=0;i<3;i++){const y=22+i*12,b=6*(y/48)**2,r=12-i*3.2,sw=.2+i*.15;p.push(P(capGeo(r,r*.55,v+i),t.canopy[(v+i)%3],Math.cos(a)*b,y,Math.sin(a)*b,{sway:sw,round:1}),P(cyl(r*.85,r*.6,1.2,10),t.glow,Math.cos(a)*b,y-.4,Math.sin(a)*b,{glow:true,sway:sw}))}return p},
  // crystal: a bare dark trunk that grows glowing shards instead of leaves
  crystal:(t,v)=>{const p=[P(trunkGeo(4,1.8,34,{bend:5,seed:v+6}),t.trunk,0,0,0,{sway:0}),limb(1.6,.6,16,t.trunk,0,22,0,.9,.3,{seed:v}),limb(1.5,.6,15,t.trunk,0,25,0,-.85,-.4,{seed:v+1})];
    for(let i=0;i<9;i++){const a=i*2.4+v,R=4+7*hs(i,v),y=26+12*hs(v,i),k=2+2.5*hs(i+3,v);p.push(P(cyl(0,k*.6,k*2.6,5),i%3?t.glow:'#a8dce4',Math.cos(a)*R,y,Math.sin(a)*R,{rz:-Math.cos(a)*.5,rx:Math.sin(a)*.5,glow:true,sway:.15}))}return p},
  // ashen: a burnt trunk, black and split, embers glowing in its cracks and at its foot
  ashen:(t,v)=>{const p=[P(trunkGeo(5,2.2,36,{bend:4,seed:v+8}),'#1a1626',0,0,0,{sway:0}),limb(1.8,.5,18,'#2a2438',0,20,0,.9,0,{seed:v}),limb(1.6,.5,15,'#2a2438',0,26,0,-1,.5,{seed:v+3}),limb(1.2,.4,10,'#1a1626',0,31,0,.3,-.9,{seed:v+5})];
    for(let i=0;i<6;i++){const a=i*2.1+v,y=4+i*5,r=4.6-i*.4;p.push(P(box(.9,2.6,.6),i%2?'#ff6a5f':'#f0a040',Math.cos(a)*r,y,Math.sin(a)*r,{ry:-a,glow:true,sway:0}))}
    for(let i=0;i<3;i++)p.push(P(blob(1.2,i,.3,1),'#ff6a5f',Math.cos(i*2+v)*12,1,Math.sin(i*2+v)*10,{sy:.4,glow:true,sway:0}));return p},
  spire:(t,v)=>{const sp=(r,h,x,z,tilt,c,s)=>{const g=new ConeGeometry(r,h,7,4),p=g.attributes.position;for(let i=0;i<p.count;i++){const y=p.getY(i),u=y/h+.5,k=1+.22*(hs(Math.round(y),Math.round(Math.atan2(p.getZ(i),p.getX(i))*3)+s)-.5)*(1-u);p.setX(i,p.getX(i)*k+Math.sin(u*3+s)*r*.2);p.setZ(i,p.getZ(i)*k)}return P(g,c,x,h/2,z,{rz:tilt,sway:0})};
    return[sp(11,76,0,0,.03,t.canopy[v],v),sp(7.5,44,11,4,-.16,t.canopy[(v+1)%3],v+3),sp(6,30,-10,6,.2,t.canopy[(v+2)%3],v+5),P(blob(2,1,.3,1),t.glow,-3,24,8.4,{sy:5.5,sx:.5,sz:.5,glow:true,sway:0,rz:.08}),P(blob(1.6,2,.3,1),t.glow,5,15,9,{sy:4,sx:.5,sz:.5,glow:true,sway:0,rz:-.2})]}
};
const petals=(n,r,col,x,y,z,w=2.6,short=0)=>Array.from({length:n},(_,i)=>{const a=i/n*6.283;return P(blob(w*.62,i,0,1),col,x+Math.cos(a)*r,y,z+Math.sin(a)*r,{sy:.4,sx:1.25,ry:-a,short})});
const bladesAt=(t,v,n,R,h,w,x=0,z=0)=>Array.from({length:n},(_,i)=>{const a=i*2.39996+v,q=R*Math.sqrt((i+.4)/n),k=.65+.6*hs(i,v+n);return P(bladeGeo(w,h*k,h*.45*hs(v+3,i),a),t.grass[(v+i)%3],x+Math.cos(a)*q,0,z+Math.sin(a)*q,{lit:.05*(i%3),short:1})});
const SMALL={
  shrub:(t,v)=>[...[[8.5,0,7,0],[7,-7,5.5,3],[6.6,7,6,-2],[5.6,1,5,7]].flatMap(([r,x,y,z],i)=>[P(blob(r,v*5+i,.15),t.shrub[(v+i)%3],x,y,z,{sy:.86,sway:.4,round:1}),...tufts(8,r,x,y,z,t.shrub,v+i,{flat:.86,size:1.9,sway:.4})]),...(v===1?[0,1,2,3,4].map(i=>P(blob(1.1,i,0,1),t.flower[i%3],Math.cos(i*2.4)*7,9+i%3*2,Math.sin(i*2.4)*6,{sway:.4})):[])],
  thicket:(t,v)=>{const p=[];for(let i=0;i<13;i++){const a=i*2.4+v,R=14*Math.sqrt((i+.5)/13),h=28+hs(i,v)*16;p.push(P(bladeGeo(4.4,h,5+7*hs(v,i),a,.55),t.canopy[(i+v)%3],Math.cos(a)*R,0,Math.sin(a)*R*.7,{sway:1.1}))}return p.concat(bladesAt(t,v,7,13,14,2.4))},
  grass:(t,v)=>bladesAt(t,v,9,5,11,1.9),
  fern:(t,v)=>Array.from({length:8},(_,i)=>{const a=i/8*6.283+v*.4,h=9+3*hs(i,v);return P(bladeGeo(4.2,h,10+2*hs(v,i),a),t.grass[(v+i)%2],0,0,0,{lit:.04*(i%3),short:1})}),
  flower:(t,v)=>[0,1,2].flatMap(k=>{const a=k*2.1+v,x=Math.cos(a)*3.6,z=Math.sin(a)*3.6,y=7+k*1.6;return[P(cyl(.4,.5,y,4),t.grass[0],x,y/2,z,{short:1}),P(bladeGeo(1.8,5,3.4,a),t.grass[1],x,0,z,{short:1}),...petals(5,1.9,t.flower[(v+k)%3],x,y,z,2.3,1),P(blob(1.05,k,0,1),t.flower[(v+k+1)%3],x,y+.4,z,{sy:.7,short:1})]}),
  mush:(t,v)=>{const c=['#a8302a','#c88a30','#6a4c9a'][v];return[P(trunkGeo(1.7,1.1,5.5,{bend:.6,flare:.3}),'#e8e4d0',0,0,0,{sway:0}),P(capGeo(5.2,4.2,v),c,0,5,0,{sway:0}),P(trunkGeo(1.1,.8,3.4,{bend:.4,flare:.3}),'#e8e4d0',5,0,2.5,{sway:0}),P(capGeo(3.1,2.6,v+1),c,5,3,2.5,{sway:0}),...[0,1,2,3].map(i=>P(blob(.75,i,0,1),'#f8f4e4',Math.cos(i*1.7)*2.6,8.1-i*.3,Math.sin(i*1.7)*2.6,{sy:.5,sway:0}))]},
  rock:(t,v)=>{const c=['#7c7886','#928e80','#625e6e'][v];return[P(rockGeo(9,v+1,.2),c,0,2.6,0,{sy:.68,sz:.86,sway:0}),P(rockGeo(4.6,v+4,.2),c,8.5,1.2,4,{sy:.7,sway:0,lit:.06}),P(rockGeo(3,v+7,.2),c,-8,.8,5,{sy:.7,sway:0,lit:-.05}),P(blob(5,v,.2,1),t.grass[0],-2,7.6,-1,{sy:.22,sway:0})]},
  reed:(t,v)=>[...Array.from({length:6},(_,i)=>{const a=i*2.4+v;return P(bladeGeo(2,20+8*hs(i,v),5*hs(v,i)+1,a,.5),t.grass[(v+i)%3],Math.cos(a)*3.4,0,Math.sin(a)*3.4,{short:1})}),...[0,1].flatMap(i=>[P(cyl(.45,.55,23+i*4,4),t.grass[(v+1)%3],i*4-2,11.5+i*2,i*2-1),P(blob(1.5,i,0,1),'#6a4c34',i*4-2,24+i*4,i*2-1,{sy:2})])],
  lily:(t,v)=>[...[[6,0,0],[4.2,7.5,3],[3.4,-5,6]].map(([r,x,z],i)=>P(new CylinderGeometry(r,r*.9,.7,12,1,false,.35+i,5.8),t.grass[(v+i)%3],x,.6,z,{sway:0,lit:.05})),...petals(6,1.9,t.flower[v],1,1.9,.5,2.4),...petals(4,.9,t.flower[v],1,2.8,.5,1.9),P(blob(.9,1,0,1),'#f0e070',1,3.2,.5)],
  house:null
};
const WOOD='#a67c4e',WOOD_L='#c69c66',WOOD_D='#7c5836';
const EXTRAS={
  stone:(t,v)=>[P(rockGeo(7.5,v+2,.16,2),['#7c7886','#8f8b7e','#625e6e'][v],0,11,0,{sy:2.1+v*.3,sz:.62,rz:(v-1)*.09,sway:0}),P(blob(4.6,v,.2,1),t.grass[0],2,1,4,{sy:.4,sway:0}),P(rockGeo(3.2,v+5,.2),'#6e6a78',8,1,2,{sy:.7,sway:0})],
  flowerbed:(t,v)=>[0,1,2,3,4,5,6].flatMap(i=>{const a=i*2.4,R=2.6*Math.sqrt(i)+1,x=Math.cos(a)*R*1.5,z=Math.sin(a)*R*1.3,y=5+3*hs(i,v);return[P(cyl(.35,.45,y,3),t.grass[0],x,y/2,z,{short:1}),...petals(5,1.6,t.flower[(v+i)%3],x,y,z,2,1),P(blob(.9,i,0,1),'#f0e070',x,y+.3,z,{sy:.7,short:1})]}).concat(bladesAt(t,v,8,10,7,1.6)),
  stump:(t,v)=>[P(trunkGeo(7.6,6.2,9,{seed:v,flare:.45,seg:12}),t.trunk,0,0,0,{sway:0}),P(cyl(6.1,6.1,.5,14),'#d09a50',0,9.1,0,{sway:0}),P(cyl(3.9,3.9,.5,12),'#b8803c',0,9.3,0,{sway:0}),P(cyl(1.6,1.6,.5,9),'#d8a860',0,9.5,0,{sway:0}),...(v?[P(capGeo(3,1.6,v),'#e0a050',7,4,2,{sway:0})]:[])],
  log:(t,v)=>[P(cyl(4.6,5,34,12),t.trunk,0,4.2,0,{rz:Math.PI/2,sway:0}),P(cyl(4,4,.6,12),'#d09a50',17.2,4.2,0,{rz:Math.PI/2,sway:0}),P(cyl(4.3,4.3,.6,12),'#d09a50',-17.2,4.2,0,{rz:Math.PI/2,sway:0}),limb(1.6,.9,7,t.trunk,4,7,0,-.5,.4,{sway:0}),P(blob(5,v,.2,1),t.grass[0],-6,8,0,{sy:.25,sx:1.4,sway:0})],
  fernbed:(t,v)=>[-8,0,8].flatMap((x,j)=>Array.from({length:6},(_,i)=>{const a=i/6*6.283+j;return P(bladeGeo(3.6,8,9,a),t.grass[(v+i)%3],x,0,j*5-5,{short:1})})),
  mound:(t,v)=>[P(capGeo(27,10,v,.08),t.gnd,0,0,0,{sway:0,round:1}),P(rockGeo(4.4,v,.2),'#7c7886',4,13,0,{sy:1.7,sway:0}),...bladesAt(t,v,8,20,9,1.8)],
  web:(t,v)=>[P(trunkGeo(1.5,.9,25,{bend:3,seed:v}),'#4a3524',-13,0,0,{sway:0}),P(trunkGeo(1.5,.9,25,{bend:3,seed:v+2}),'#4a3524',13,0,0,{sway:0}),...[0,1,2,3].map(i=>P(cyl(.3,.3,27,4),'#e8e4d0',0,15,0,{rz:Math.PI/2+i*Math.PI/4,sway:.2})),...[4,7.5,11].map(r=>P(new TorusGeometry(r,.28,4,10),'#e8e4d0',0,15,0,{sway:.2}))],
  bones:(t,v)=>[P(blob(3.6,v,.08,2),'#ece6d4',0,3,0,{sway:0}),P(blob(.9,1,0,1),'#2a2430',1.3,3.2,3,{sway:0}),P(blob(.9,1,0,1),'#2a2430',-1.3,3.2,3,{sway:0}),...[[6,2,.5+v,9],[-5,-2,-.4,7]].flatMap(([x,z,r,L])=>[P(cyl(.7,.7,L,6),'#d4cebc',x,1,z,{rz:Math.PI/2,ry:r,sway:0}),P(blob(1.2,1,0,1),'#d4cebc',x+Math.cos(r)*L/2,1,z-Math.sin(r)*L/2,{sway:0}),P(blob(1.2,1,0,1),'#d4cebc',x-Math.cos(r)*L/2,1,z+Math.sin(r)*L/2,{sway:0})])],
  glowshroom:(t,v)=>[[0,0,7.5,6],[6,3,4,3.6],[-5,4,5.5,4]].flatMap(([x,z,h,r],i)=>[P(trunkGeo(1.7*r/6+.4,1.1*r/6+.3,h,{bend:.8,seed:i+v,flare:.3}),'#e8e4d0',x,0,z,{sway:0}),P(capGeo(r,r*.75,i+v),i===1?t.flower[v]:t.glow,x,h,z,{glow:true,sway:0})]),
  column:(t,v)=>{const h=v===2?40:v===1?28:18,p=[P(cyl(8,8.6,4,14),'#b8b09c',0,2,0,{sway:0})];for(let i=0;i<Math.round(h/9);i++)p.push(P(cyl(5.9,6.1,8.4,12),i%2?'#b0a48a':'#a69a80',Math.sin(i*5+v)*.5,8+i*8.8,Math.cos(i*3+v)*.5,{ry:i*.4,sway:0}));
    p.push(v===2?P(cyl(8.4,6.4,4,14),'#c8c0ac',0,h+6,0,{sway:0}):P(rockGeo(5.8,v,.22),'#b0a48a',0,h+3,0,{sy:.5,sway:0}),P(cyl(5,5.4,8,12),'#a69a80',13,4,7,{rz:Math.PI/2,ry:.7,sway:0}),P(blob(4.6,v,.2,1),t.shrub[v],-5,2,5,{sy:.6,sway:.1}));return p},
  rubble:(t,v)=>[0,1,2,3,4].map(i=>P(rockGeo(5-i*.7,i+v*5,.24),['#928e80','#b0a48a','#7a7684'][(v+i)%3],Math.cos(i*2.4)*i*3.2,1,Math.sin(i*2.4)*i*2.6,{sy:.75,ry:i+v,sway:0})),
  ivy:(t,v)=>[[8,0,0],[6,7,3],[5,-6,4]].flatMap(([r,x,z],i)=>[P(blob(r,v+i,.18),t.shrub[(v+i)%3],x,2,z,{sy:.42,sway:.2,round:1}),...tufts(7,r,x,2,z,t.shrub,i+v,{flat:.45,size:1.8,sway:.2})]),
  leafpile:(t,v)=>[P(blob(10,v,.14),t.canopy[v],0,.6,0,{sy:.32,sway:0,round:1}),P(blob(6,v+2,.14),t.canopy[(v+1)%3],8,.5,3,{sy:.34,sway:0}),...tufts(16,10,0,.6,0,t.canopy,v,{flat:.34,size:1.8,sway:0})],
  gear:(t,v)=>[P(new TorusGeometry(7,1.9,6,16),'#b0743a',0,8.6,0,{sway:0}),...Array.from({length:8},(_,i)=>{const a=i/8*6.283;return P(cyl(1.3,1.6,3.4,5),'#a8682a',Math.cos(a)*9.4,8.6+Math.sin(a)*9.4,0,{rz:a-Math.PI/2,sway:0})}),P(cyl(2.6,2.6,3.6,10),'#7a5a38',0,8.6,0,{rx:Math.PI/2,sway:0}),...[0,1].map(i=>P(cyl(.8,.8,13,6),'#9a6632',0,8.6,0,{rz:i*Math.PI/2,sway:0})),P(rockGeo(5,v,.2),'#6a5848',4,1,5,{sy:.5,sway:0})],
  crystal:(t,v)=>[0,1,2,3,4].map(i=>{const a=i*2.5+v,s=[5,3.8,3.2,2.6,2][i];return P(cyl(0,s*.62,s*1.5,6),[t.glow,'#a8dce4',t.flower[v]][i%3],Math.cos(a)*i*2,s*3.1,Math.sin(a)*i*2,{rz:-Math.cos(a)*.09*i,rx:Math.sin(a)*.09*i,glow:true,sway:0})}).concat([0,1,2,3,4].map(i=>{const a=i*2.5+v,s=[5,3.8,3.2,2.6,2][i];return P(cyl(s*.62,s*.5,s*2.4,6),[t.glow,'#a8dce4',t.flower[v]][i%3],Math.cos(a)*i*2,s*1.2,Math.sin(a)*i*2,{rz:-Math.cos(a)*.09*i,rx:Math.sin(a)*.09*i,glow:true,sway:0,lit:-.14})}),[P(rockGeo(6.4,v,.22),'#3b3350',0,.6,0,{sy:.4,sway:0})]),
  burrow:(t,v)=>[P(capGeo(21,11,v,.1),t.gnd,0,0,0,{sway:0,round:1}),P(blob(8,v,.06),'#0d0b14',0,3,15.5,{sz:.5,sy:.85,sway:0}),...[0,1,2,3,4].map(i=>P(rockGeo(3,i+v,.2),'#55505e',Math.cos(i*.8-.1)*11,1+Math.sin(i*.8-.1)*7,17,{sway:0})),...bladesAt(t,v,6,14,8,1.8)],
  voidpool:(t,v)=>[P(cyl(16,17,.8,20),'#2a2438',0,.5,0,{sway:0}),P(cyl(13.5,13.5,.9,20),t.glow,0,.8,0,{glow:true,sway:0}),P(cyl(8,8,.9,16),'#e0b8ff',1,1,1,{glow:true,sway:0}),...Array.from({length:9},(_,i)=>{const a=i/9*6.283;return P(rockGeo(2.6+1.5*hs(i,v),i,.25),'#3a2f5a',Math.cos(a)*16.4,1,Math.sin(a)*16.4,{sway:0})})],
  thornbush:(t,v)=>[P(blob(8,v,.18),t.shrub[v],0,6,0,{sway:.3,round:1}),P(blob(5.6,v+2,.18),t.shrub[(v+1)%3],7,4,3,{sway:.3}),...Array.from({length:12},(_,i)=>{const a=i*2.4;return P(cone(.95,8+3*hs(i,v),5),t.canopy[(v+i)%3],Math.cos(a)*7,5+i%4*2.2,Math.sin(a)*7,{rz:-Math.cos(a)*1.15,rx:Math.sin(a)*1.15,sway:.3})})],
  lava:(t,v)=>[P(blob(11,v,.16),'#2a1c20',0,0,0,{sy:.1,sz:.8,sway:0}),...[0,1,2,3,4].map(i=>P(blob(5.2-i*.7,i+v,.22,1),i%2?'#f0a040':t.glow,Math.cos(i*2.1+v)*i*3,1,Math.sin(i*2.1+v)*i*2.2,{sy:.12,sx:1.7,ry:i*.9+v,glow:true,sway:0}))],
  spike:(t,v)=>[[4,21,0,0],[2.7,13,6,2],[2.2,10,-5,3]].map(([r,h,x,z],i)=>{const g=new ConeGeometry(r,h,7,3);return P(g,t.canopy[(v+i)%3],x,h/2,z,{sway:0,rz:(v-1)*.12-x*.02})}).concat([P(rockGeo(5.5,v,.25),t.canopy[(v+1)%3],0,.4,1,{sy:.4,sway:0})]),
  /* ---- water borders: one tile edge long (40), running along x; the water is on the +z side ---- */
  rail:(t,v)=>[...[-20,20].flatMap(x=>[P(cyl(2.3,2.7,16,9),WOOD,x,8,0,{sway:0}),P(blob(2.9,1,0,1),WOOD_L,x,16.4,0,{sy:.75,sway:0})]),P(cyl(1.5,1.5,40,7),WOOD_L,0,13,0,{rz:Math.PI/2,sway:0}),P(cyl(1.2,1.2,40,7),WOOD,0,7.4,0,{rz:Math.PI/2,sway:0}),P(cyl(.9,.9,12,6),WOOD_D,v*8-8,10,0,{rz:.5,sway:0})],
  shore:(t,v)=>{const lava=t.tree==='spire',C=lava?['#3b3350','#4a3a48','#2a2438']:['#8d8a84','#a29d90','#77747c'],n=6;return Array.from({length:n},(_,i)=>{const r=3.9+1.7*hs(i,v+2);return P(rockGeo(r,i+v*6,.15,1),C[(i+v)%3],-17+i*6.9+hs(v,i),2.2,hs(i+3,v)*2.4-1.2,{sy:.95,sx:1.05,ry:i,sway:0,lit:.08*(hs(i,v)-.5)})}).concat(lava?[P(blob(2,v,.2,1),t.glow,4,1.2,4.4,{sy:.5,sx:3,glow:true,sway:0})]:[P(blob(3.4,v,.2,1),t.grass[v],-6+v*7,1.6,-4,{sy:.6,sway:.2}),...bladesAt(t,v,4,4,8,1.7,10-v*9,-5)])}
};
/* a spread of leaves that covers the hills on leafy stages, in the trees' own colours */
EXTRAS.bush=(t,v)=>[[13,0,4,0],[9,-11,2,5],[9.5,10,2,-6],[7.5,6,2,11]].flatMap(([r,x,y,z],i)=>[P(blob(r,v*7+i,.17),t.canopy[(v+i)%3],x,y,z,{sy:.6,sway:.14,round:1}),...tufts(i?7:12,r,x,y,z,t.canopy,v*3+i,{flat:.62,size:2.6,sway:.2})]);
/* broken rock for the hills of rocky stages, in that hill's own stone (t.crag: [light, dark]) */
EXTRAS.crag=(t,v)=>{const c=t.crag||['#8a8678','#5c584e'];return[[12,0,5,0,1.15],[8.5,-11,3,6,.9],[9,10,2,-7,1],[5.5,6,2,12,.8],[4.5,-6,2,-12,.9]].slice(v===1?1:0).map(([r,x,y,z,sy],i)=>P(rockGeo(r*(.86+.24*hs(i,v)),v*9+i,.26),new Color(c[0]).lerp(new Color(c[1]),(i*.37+v*.2)%1),x,y,z,{sy,ry:hs(v,i)*3,rz:(hs(i+4,v)-.5)*.5,sway:0}))};
/* a tile (40 × 40) of worn paving: rounded flagstones in the stage's stone, with grass in the joints */
EXTRAS.cobble=(t,v)=>{const p=[],g=new Color(t.gnd).lerp(new Color('#9a958a'),.62);for(let j=0;j<4;j++)for(let i=0;i<4;i++){const a=hs(i+v*5,j),b=hs(j+3,i+v),x=-15+i*10+(j%2?1.6:-1.6)+(a-.5)*1.4,z=-15+j*10+(b-.5)*1.4;p.push(P(blob(5.1+a*.7,i*4+j+v*16,.07,1),g,x,.1,z,{sy:.24,sx:.96+.1*b,sway:0,lit:(a-.5)*.2}))}
  return p.concat(v===1?[]:bladesAt(t,v,4,1.5,3.4,1.2,v?5:-5,v?-5:5))};
/* a bridge tile (40 × 40): five rounded planks across the way it runs (along x), on two beams */
EXTRAS.deck=(t,v)=>[-13,13].map(z=>P(cyl(2,2,40,7),WOOD_D,0,.4,z,{rz:Math.PI/2,sway:0})).concat([0,1,2,3,4].map(i=>{const g=new CylinderGeometry(3.7,3.7,40.6+hs(i,v)*1.6,8,1);g.scale(1,1,.36);return P(g,[WOOD,WOOD_L,'#b48a58','#9a7044'][(i+v*2)%4],-16+i*8,2.5+hs(v,i)*.5,0,{rx:Math.PI/2,ry:0,sway:0})}));
/* The same model as merged geometry (game axes, vertex colours), for tests and tools.
   kind: a 2D prop kind (tree uses the stage's tree, or k when given), an extra, or 'ruin' (a broken column). */
export function kitGeometry(kind,th,v,k){const b=builderOf(th,kind,v,k);
  if(!b)return null;const parts=b();return{solid:merge(parts.filter(p=>!p.glow)),glow:merge(parts.filter(p=>p.glow))}}
/* Which 2D prop kinds become 3D (everything else stays a card) */
export const VEG_KINDS=['tree','shrub','thicket','grass','fern','flower','mush','rock','reed','lily'];
export const EXTRA_KINDS=[...Object.keys(EXTRAS),'reed','lily'];
export const TREE_KINDS=Object.keys(TREES);
const GLOW_TREES=new Set(['shroom','root','spire','stalk','crystal','ashen']);
/* Only these hide the player enough to show the see-through outline (voxel.js XRAY_MAT, render order 5); low things (grass,
   stones, shore stones, bridges, reeds) draw after it, so walking through grass or into water does not flash the outline. */
const XR_BIG=new Set(['tree','bush','thicket','crag','shrub','column','mound','stone','thornbush','web']);

const hash=(x,y,k)=>{let h=(x*374761393+y*668265263+k*2246822519)|0;h=Math.imul(h^(h>>>13),1274126177);return((h^(h>>>16))>>>0)/4294967296};

/* Phones use simpler shapes (1) than computers (0); the next build takes the new level */
export const setKitDetail=q=>{QL=q?1:0};
const builderOf=(th,t,v,k)=>t==='tree'?()=>TREES[TREES[k]?k:th.tree](th,v):t==='ruin'?()=>EXTRAS.column(th,v):SMALL[t]?()=>SMALL[t](th,v):EXTRAS[t]?()=>EXTRAS[t](th,v):null;
/* Many copies of the kits, of which only those near the view are drawn. items: [{t,x,y,v,z,rot,sc}] (rot and sc are picked
   from the spot when left out). mats: {solid,glow}. update(inView,lod) refills the visible copies; call it when the view moves.
   lod (the third-person view, which sees to the horizon: 25,000 pieces, 6 million triangles a frame before this, 2026-12-12):
   {x,y: the camera's spot; near, dim; thin: [from,to]; sx,sy,sr: the sun's shadow area}. Farther than near, a piece takes the simple
   shape phones get, and farther than dim one simpler still that stands without swaying; small plants thin out from thin[0] and are gone by thin[1]; and what stands outside the shadow area is left
   out of the shadow pass. The simple shapes are built a few at a time; update returns true while some are still missing.
   That view turns with every move of the mouse, so there the list is made from map squares of CELL units (lod.fx, fy, rx, ry: ahead and to the
   right; tx: how wide the view opens; max: how far): a square out of view is passed over whole, and nothing is created on the way
   (2026-12-13: one refresh took 3 to 8 ms, at every tenth of a turn). Items with out:1 lie past the map's edge and show only there; they come last. */
const THIN=new Set(['grass','flower','fern','mush','lily','rock','cobble','reed','shore','leafpile','bones']);
const CELL=320,EDGE=205;// EDGE: how far outside the view a piece is still kept (its crown and its shadow reach in)
export function createScatter(th,items,mats,{small=new Set(['grass','flower','lily']),tint=.1}={}){
  const ql=QL,g=new Group(),buckets=new Map(),glows=[],m=new Matrix4(),q=new Quaternion(),s=new Vector3(),pos=new Vector3(),zAxis=new Vector3(0,0,1);let tris=0,count=0;
  for(const p of items){const v=((p.v|0)%3+3)%3,tk=p.t==='tree'?(TREES[p.k]?p.k:th.tree):'',k=p.t+'|'+v+'|'+tk;let b=buckets.get(k);if(!b){const build=builderOf(th,p.t,v,tk);if(!build)continue;b={kind:p.t,tk,v,build,list:[],inn:0};buckets.set(k,b)}b.list.push(p);if(!p.out)b.inn++}
  for(const b of buckets.values()){const n=b.list.length,parts=b.build(),geos=[[merge(parts.filter(p=>!p.glow)),mats.solid],[merge(parts.filter(p=>p.glow)),mats.glow]].filter(x=>x[0]);
    b.mat=new Float32Array(n*16);b.xy=new Float32Array(n*2);b.col=new Float32Array(n*3);b.r=THIN.has(b.kind)?new Float32Array(n):null;count+=b.inn;
    b.list.forEach((p,i)=>{const h=hash(p.x|0,p.y|0,7),sc=p.sc||(.85+hash(p.x|0,p.y|0,3)*.3),c=p.rot===undefined?1+(hash(p.x|0,p.y|0,5)-.5)*2*tint:1+(hash(p.x|0,p.y|0,5)-.5)*tint;
      q.setFromAxisAngle(zAxis,p.rot===undefined?h*Math.PI*2:p.rot);s.set(sc,sc,sc);pos.set(p.x,p.y,p.z||0);m.compose(pos,q,s);b.mat.set(m.elements,i*16);b.xy[i*2]=p.x;b.xy[i*2+1]=p.y;if(b.r)b.r[i]=hash(p.x|0,p.y|0,9);b.col[i*3]=c*(1+(h-.5)*tint*.6);b.col[i*3+1]=c;b.col[i*3+2]=c*(1-(h-.5)*tint*.6);
      if(p.out)return;if(b.kind==='tree'&&GLOW_TREES.has(b.tk))glows.push({x:p.x,y:p.y,z:30+(p.z||0),col:b.tk==='ashen'?'#ff6a5f':th.glow});
      else if((b.kind==='glowshroom'||b.kind==='crystal'||b.kind==='voidpool'||b.kind==='lava')&&i%2===0)glows.push({x:p.x,y:p.y,z:12,col:th.glow})});
    {const sq=new Map();for(let i=0;i<n;i++){const c=Math.floor(b.xy[i*2]/CELL)+','+Math.floor(b.xy[i*2+1]/CELL);let l=sq.get(c);if(!l)sq.set(c,l=[]);l.push(i)}
      b.at=new Int32Array(sq.size*2);b.from=new Uint32Array(sq.size+1);b.ord=new Uint32Array(n);let c=0,o=0;for(const [k,l] of sq){const [x,y]=k.split(',').map(Number);b.at[c*2]=(x+.5)*CELL;b.at[c*2+1]=(y+.5)*CELL;b.from[c++]=o;for(const i of l)b.ord[o++]=i}b.from[c]=o}
    b.list=null;b.ims=geos.map(([geo,mat])=>{const im=new InstancedMesh(geo,mat,n);im.castShadow=mat===mats.solid&&!small.has(b.kind);im.receiveShadow=mat===mats.solid;if(!XR_BIG.has(b.kind))im.renderOrder=6;im.frustumCulled=false;im.count=0;im.setColorAt(0,tmpC.set('#fff'));tris+=b.inn*geo.attributes.position.count/3;g.add(im);return im})}
  let seen=0;
  // the simple shapes of one kind, its own instanced copies; a shadow pass draws only the first userData.cast of them
  const simple=(b,q,solid)=>{const was=QL,n=b.xy.length/2;QL=q;try{const parts=b.build();return[[merge(parts.filter(p=>!p.glow)),solid],[merge(parts.filter(p=>p.glow)),mats.glow]].filter(x=>x[0]).map(([geo,mat])=>{const im=new InstancedMesh(geo,mat,n),o=b.ims[0];im.castShadow=q<2&&mat===mats.solid&&!small.has(b.kind);im.receiveShadow=mat===solid&&q<2;im.renderOrder=o.renderOrder;im.frustumCulled=false;im.count=0;im.visible=false;im.setColorAt(0,tmpC.set('#fff'));
      if(q<2){im.onBeforeShadow=()=>{im.count=im.userData.cast||0};im.onAfterShadow=()=>{im.count=im.userData.all||0}}g.add(im);return im})}finally{QL=was}};
  const fill=(ims,k)=>{const [a]=ims,M=a.instanceMatrix.array,C=a.instanceColor.array;for(const im of ims){if(im!==a){im.instanceMatrix.array.set(M.subarray(0,k*16));im.instanceColor.array.set(C.subarray(0,k*3))}im.count=k;im.visible=k>0;if(!k)continue;
      for(const [t,w] of [[im.instanceMatrix,16],[im.instanceColor,3]]){t.clearUpdateRanges();t.addUpdateRange(0,k*w);t.needsUpdate=true}}};
  const late=[];
  g.userData.update=(inView,lod)=>{seen=0;let made=0,todo=false;const past=!!lod;if(ql)lod=null;for(const b of buckets.values()){const n=b.xy.length/2,[a]=b.ims,M=a.instanceMatrix.array,C=a.instanceColor.array;let k=0,f=0,z=0;
      if(lod&&(!b.far||!b.dim&&!b.r)){if(made<5){if(!b.far)b.far=simple(b,1,mats.solid);else b.dim=simple(b,2,mats.still||mats.solid);made++;if(!b.dim&&!b.r)todo=true}else todo=true}
      const F=lod&&b.far?b.far[0]:null,FM=F&&F.instanceMatrix.array,FC=F&&F.instanceColor.array,Z=lod&&lod.dim&&b.dim?b.dim[0]:null,ZM=Z&&Z.instanceMatrix.array,ZC=Z&&Z.instanceColor.array,X=b.mat,K=b.col,put=(A,B,i,j)=>{i*=16;j*=16;for(let q=0;q<16;q++)A[j+q]=X[i+q];i=i/16*3;j=j/16*3;B[j]=K[i];B[j+1]=K[i+1];B[j+2]=K[i+2]};late.length=0;
      const one=(i,x,y)=>{if(lod){const d=Math.sqrt((x-lod.x)*(x-lod.x)+(y-lod.y)*(y-lod.y));if(b.r&&d>lod.thin[0]&&b.r[i]<(d-lod.thin[0])/(lod.thin[1]-lod.thin[0]))return;
          if(Z&&d>lod.dim){put(ZM,ZC,i,z++);return}
          if(F&&d>lod.near){if((x-lod.sx)*(x-lod.sx)+(y-lod.sy)*(y-lod.sy)<lod.sr*lod.sr)put(FM,FC,i,f++);else late.push(i);return}}
        put(M,C,i,k++)};
      if(lod&&lod.tx){const {x:ex,y:ey,fx,fy,rx,ry,tx,max}=lod,R=CELL*.7072+EDGE,S=R*Math.sqrt(1+tx*tx);
        for(let c=0;c<b.from.length-1;c++){const dx=b.at[c*2]-ex,dy=b.at[c*2+1]-ey,w=dx*fx+dy*fy;if(w<-R||w>max+R||Math.abs(dx*rx+dy*ry)-w*tx>S)continue;
          for(let j=b.from[c];j<b.from[c+1];j++){const i=b.ord[j],x=b.xy[i*2],y=b.xy[i*2+1],ux=x-ex,uy=y-ey,v=ux*fx+uy*fy;if(v<4||v>max+EDGE||Math.abs(ux*rx+uy*ry)>v*tx+EDGE)continue;one(i,x,y)}}}
      else for(let i=0,e=past?n:b.inn;i<e;i++){const x=b.xy[i*2],y=b.xy[i*2+1];if(inView(x,y))one(i,x,y)}
      fill(b.ims,k);seen+=k;if(b.dim){fill(b.dim,z);seen+=z}
      if(b.far){const cast=f;if(F)for(const i of late)put(FM,FC,i,f++);fill(b.far,f);for(const im of b.far){im.userData.cast=cast;im.userData.all=f}seen+=f}}
    return todo};
  g.userData.glows=glows;g.userData.count=count;g.userData.tris=tris;g.userData.info=()=>({items:count,drawn:seen});
  g.userData.dispose=()=>{for(const b of buckets.values())for(const im of b.ims.concat(b.far||[],b.dim||[])){im.geometry.dispose();im.dispose()}};
  return g}
/* Every edge where open ground or a bridge meets water, as kits: rails on bridges, stones on the shore, and the bridge
   planks themselves. The rules block and jump at exactly these edges (rimAt in game.js). */
export function waterBorders(st,{deck=true}={}){
  const {map,ground,MW,MH,T}=st,out=[];if(!ground)return out;
  const open=(x,y)=>x>=0&&y>=0&&x<MW&&y<MH&&!map[y*MW+x],wet=(x,y)=>open(x,y)&&ground[y*MW+x]===3,E=st.deckEW;
  for(let y=0;y<MH;y++)for(let x=0;x<MW;x++){if(!open(x,y)||ground[y*MW+x]===3)continue;const br=ground[y*MW+x]===4,cx=(x+.5)*T,cy=(y+.5)*T,v=Math.floor(hash(x,y,31)*3);
    // planks lie across the way the whole bridge runs (deckEW, worked out in render.js)
    if(br&&deck)out.push({t:'deck',x:cx,y:cy,v,sc:T/40,rot:!E||E[y*MW+x]?0:Math.PI/2});
    for(const [dx,dy,r] of [[0,1,0],[-1,0,Math.PI/2],[0,-1,Math.PI],[1,0,-Math.PI/2]])if(wet(x+dx,y+dy)){const k=br?T/2-1.5:T/2-2.5;out.push({t:br?'rail':'shore',x:cx+dx*k,y:cy+dy*k,v:(v+dx+2*dy+3)%3,sc:T/40,rot:r,dx,dy})}}
  return out}
/* Deterministic scatter of a theme's extras over open ground (and water edges for reeds and lilies).
   map/ground/MW/MH/T from the stage; avoid: [{x,y,r}] keeps the safehouse and gate clear. */
export function scatterExtras(th,st,avoid=[]){
  const out=[],{map,ground,MW,MH,T}=st,N=MW*MH;
  const water=i=>ground&&(ground[i]===3);
  const clear=(x,y)=>avoid.every(a=>Math.hypot(a.x-x,a.y-y)>a.r);
  th.extras.forEach(([kind,count],k)=>{
    const wet=kind==='reed'||kind==='lily';let placed=0;
    for(let tries=0;tries<count*30&&placed<count;tries++){
      const i=Math.floor(hash(tries,k,MW)*N),tx=i%MW,ty=(i/MW)|0;
      if(map[i])continue;
      if(wet){if(kind==='lily'?!water(i):!(water(i)||[i-1,i+1,i-MW,i+MW].some(j=>j>=0&&j<N&&water(j))))continue}
      else if(water(i)||(ground&&(ground[i]===2||ground[i]===4||ground[i]>=5)))continue;
      const x=(tx+.2+hash(tx,ty,k+11)*.6)*T,y=(ty+.2+hash(tx,ty,k+13)*.6)*T;if(!clear(x,y))continue;
      out.push({t:kind,x,y,v:Math.floor(hash(tx,ty,k)*3)});placed++}
  });
  return out;
}

/* Shape helpers, reusable for other low-poly models */
export {P,merge,cyl,cone,ico,box,hash,hs};
