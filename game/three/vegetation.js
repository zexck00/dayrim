/* Vegetation and scenery, one kit per stage, shared by Pixel 3D and the voxel view and drawn with instancing (one draw per
   kind and variant, only what is near the view). Shapes are rounded and uneven on purpose (owner request 2026-12-02: less
   boxy): lumpy leaf balls with ragged tufts, bent trunks with roots, curved blades of grass, weathered rocks.
   Shapes are built y-up like any Three.js primitive, then turned into the game's axes (x east, y south, z up).
   Canopies sway in the wind in the vertex shader; glowing parts (mushroom caps, crystals, lava) are unlit. */
import {BANK_LOOK} from './banks.js';
import {BufferGeometry,Float32BufferAttribute,InstancedMesh,Matrix4,Quaternion,Vector3,Euler,Color,Group,MeshBasicMaterial,
  CylinderGeometry,ConeGeometry,IcosahedronGeometry,DodecahedronGeometry,SphereGeometry,BoxGeometry,OctahedronGeometry,TorusGeometry,TubeGeometry,CatmullRomCurve3} from '../vendor/three.module.js';

import {landMaterial} from './weather.js';

/* y-up → game axes: swap y and z (a mirror, which also matches the camera's mirrored screen) */
const TO_GAME=new Matrix4().set(1,0,0,0, 0,0,1,0, 0,1,0,0, 0,0,0,1);
const tmpC=new Color(),mc1=new Color(),mc2=new Color(),mossC=new Color();
/* a colour between two (a kit's own shade made from the stage's colours) */
const mixc=(a,b,k)=>'#'+mc1.set(a).lerp(mc2.set(b),k).getHexString();
/* one part: a primitive, a colour, a place, optional rotation/scale; glow parts skip lighting */
const P=(geo,col,x=0,y=0,z=0,o={})=>{
  if(o.sx||o.sy||o.sz)geo.scale(o.sx||1,o.sy||1,o.sz||1);
  if(o.rx||o.ry||o.rz)geo.applyMatrix4(new Matrix4().makeRotationFromEuler(new Euler(o.rx||0,o.ry||0,o.rz||0)));
  geo.translate(x,y,z);return{geo,col,glow:!!o.glow,sway:(o.sway!==undefined?o.sway:1)+(o.short?4:0),soft:!!geo.userData.soft,lit:o.lit||0,round:o.round?1:0,moss:o.moss&&o.moss[1]>0?o.moss:null};
};
const cyl=(r1,r2,h,s=5)=>new CylinderGeometry(r1,r2,h,s,1),cone=(r,h,s=6)=>new ConeGeometry(r,h,s,1),ico=(r,d=0)=>new IcosahedronGeometry(r,d),box=(x,y,z)=>new BoxGeometry(x,y,z);

/* Merge parts into one flat-shaded geometry with vertex colours and a sway weight */
function merge(parts){
  if(!parts.length)return null;
  const pos=[],nor=[],col=[],sw=[];
  for(const p of parts){// flat normals first (soft parts keep their smooth ones), then the mirror (which also turns the normals the right way)
    const g=(p.geo.index?p.geo.toNonIndexed():p.geo);if(!p.soft)g.computeVertexNormals();g.applyMatrix4(TO_GAME);
    const a=g.attributes.position.array,n=g.attributes.normal.array,sh=g.attributes.shade&&g.attributes.shade.array;tmpC.set(p.col);if(p.moss)mossC.set(p.moss[0]);
    for(let i=0;i<a.length;i+=3){pos.push(a[i],a[i+1],a[i+2]);nor.push(n[i],n[i+1],n[i+2]);
      // lit: a lighter or darker part; round: leaves are lighter on top and darker underneath, a little uneven; sh: the furrows in bark
      const k=(sh?sh[i/3]:1)*(1+p.lit)+(p.round?.17*n[i+2]-.04+.09*(hs(Math.round(a[i]),Math.round(a[i+1]*3+a[i+2]))-.5):0);
      // moss (Phase 10): [colour, amount] grows on what faces up, in uneven patches
      let r=tmpC.r,gg=tmpC.g,b=tmpC.b;if(p.moss){const w=Math.min(1,Math.max(0,(n[i+2]-.3+(hs(Math.round(a[i]*.6),Math.round(a[i+1]*.6+a[i+2]*.4))-.5)*.55)/.32))*p.moss[1];r+=(mossC.r-r)*w;gg+=(mossC.g-gg)*w;b+=(mossC.b-b)*w}
      col.push(Math.min(1,r*k),Math.min(1,gg*k),Math.min(1,b*k));sw.push(p.sway)}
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
/* Phase 11 (2026-12-20): bark. Furrows run up the trunk and wander a little; each is cut into the shape and darker in its colour
   (the shade attribute, read by merge), with a few rings across it. Near trunks get 12 sides and 6 rings so the furrows show. */
function trunkGeo(r0,r1,h,{bend=0,seed=0,flare=.7,seg=8,bark=1}={}){const sides=Math.max(5,Math.max(seg,bark&&r0>2.8?12:seg)-QL*3),g=new CylinderGeometry(r1,r0,h,sides,QL?4:6),p=g.attributes.position,a=hs(seed,5)*6.28,nf=Math.max(3,Math.round(sides/2)),sh=new Float32Array(p.count);
  for(let i=0;i<p.count;i++){let x=p.getX(i),z=p.getZ(i);const y=p.getY(i)+h/2,u=y/h,th=Math.atan2(z,x),gr=bark?Math.pow(1-Math.abs(Math.sin(th*nf*.5+.5*Math.sin(u*6+a)+a)),3):0,
      f=1+flare*Math.exp(-u*9)*(1+.35*Math.cos(th*3+a))+.05*Math.sin(th*5+u*7+a)-.09*gr;x=x*f+Math.cos(a)*bend*u*u;z=z*f+Math.sin(a)*bend*u*u;p.setXYZ(i,x,y,z);
    sh[i]=1-bark*(.3*gr+.08*Math.max(0,Math.sin(u*h*.9+th*2+a)-.6)*2.5)}
  g.setAttribute('shade',new Float32BufferAttribute(sh,1));g.computeVertexNormals();g.userData.soft=true;return g}
/* a blade of grass or a leaf frond: a thin curved strip, seen from both sides, lit from above like the ground */
function bladeGeo(w,h,lean,turn,up=.75){const pos=[],nor=[],N=QL?2:3,c=Math.cos(turn),s=Math.sin(turn),at=(u,k)=>{const ww=w*(1-u*u)*.5*k,out=lean*u*u,y=h*u*(1-.18*u*Math.min(1,Math.abs(lean)/h));return[out*c-ww*s,y,out*s+ww*c]};
  const tri=(a,b,d)=>{for(const q of [a,b,d,a,d,b]){pos.push(...q);nor.push(c*(1-up),up,s*(1-up))}};
  for(let i=0;i<N;i++){const u0=i/N,u1=(i+1)/N,a=at(u0,-1),b=at(u0,1),d=at(u1,1),e=at(u1,-1);tri(a,b,d);if(i<N-1)tri(a,d,e)}
  const g=new BufferGeometry();g.setAttribute('position',new Float32BufferAttribute(pos,3));g.setAttribute('normal',new Float32BufferAttribute(nor,3));g.userData.soft=true;return g}
/* one tier of a fir (Z-354): n boughs of uneven length round the trunk, each a hanging kite with a ridge; some are short, so there are gaps. shade: dark at the trunk, light at the tips */
function boughGeo(r,h,n,seed){n=Math.max(4,n);const pos=[],sh=[],tri=(...q)=>{for(const [c,k] of q){pos.push(...c);sh.push(k)}},hw=3.1416/n*1.3;
  for(let i=0;i<n;i++){const a=(i+.35*hs(i,seed))/n*6.2832+hs(seed)*6,L=r*(hs(seed+7,i)<.14?.5:.78+.34*hs(i,seed+1)),d=h*(.34+.3*hs(seed+2,i)),q=(k,e,y)=>[Math.cos(a+e)*L*k,y,Math.sin(a+e)*L*k],
      B=[q(.02,0,h*.5),.5],M=[q(.55,0,h*.16),.92],l=[q(.62,hw,-h*.16),.74],o=[q(.62,-hw,-h*.16),.74],T=[q(1,0,-d),1.28];
    tri(B,l,M);tri(B,M,o);tri(M,l,T);tri(M,T,o);if(!QL){const k=c=>[c[0],c[1]*.55];tri(k(B),k(o),k(T));tri(k(B),k(T),k(l))}}
  const g=new BufferGeometry();g.setAttribute('position',new Float32BufferAttribute(pos,3));g.setAttribute('shade',new Float32BufferAttribute(sh,1));g.computeVertexNormals();return g}
/* a broken stone: a ball with flat faces struck off it, standing on a flat foot */
function chipGeo(r,seed,d=2){const g=new IcosahedronGeometry(1,Math.max(0,d-QL)),p=g.attributes.position,c=Array.from({length:9},(_,i)=>{const y=-.25+1.25*hs(i,seed),a=i*2.4+hs(seed)*6,q=Math.sqrt(Math.max(0,1-y*y));return[Math.cos(a)*q,y,Math.sin(a)*q,.62+.26*hs(seed+3,i)]});
  for(let i=0;i<p.count;i++){let x=p.getX(i),y=p.getY(i),z=p.getZ(i);for(const [a,b,e,w] of c){const k=x*a+y*b+z*e-w;if(k>0){x-=a*k;y-=b*k;z-=e*k}}p.setXYZ(i,x*r,Math.max(y,-.3)*r,z*r)}
  return g}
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
/* Phase 11 (2026-12-20): a crown in layers, like the trees in the owner's river picture: a darker mass inside, then two shells of
   leaves over it, the inner one in the lump's own shade and the outer one larger, lighter and sparser, so light falls between them.
   Simpler copies (QL: phones, middle distance) keep the old ragged tufts, and the farthest a ball (then a card). */
const crown=(t,v,list,o={})=>list.flatMap(([r,x,y,z],i)=>{const sy=o.sy||.88,sw=o.sway,ball=P(blob(r*(QL?1:.9),v*7+i,o.wob||.13),t.canopy[(v+i)%3],x,y,z,{sy,sway:sw,round:1,lit:QL?0:-.1});
  if(QL)return[ball,...tufts(o.n||Math.round(r*1.1),r*1.02,x,y,z,t.canopy,v*3+i,{flat:sy,size:r*.21,sway:sw})];
  const n=Math.round((o.n||r*1.1)*1.6+r*.9),c=[t.canopy[(v+i)%3],t.canopy[(v+i+1)%3],t.canopy[(v+i+2)%3]],s=sw===undefined?1:sw;
  return[ball,...leaves(n,r*.97,x,y,z,c,v*5+i,{flat:sy,size:r*.36,sway:s,low:-.45}),...leaves(Math.round(n*.55),r*1.1,x,y+r*.06,z,[c[2],c[0]],v*5+i+31,{flat:sy,size:r*.44,sway:s,low:-.1,lit:.06})]});
const limb=(r0,r1,h,col,x,y,z,rz,rx=0,o={})=>P(trunkGeo(r0,r1,h,{flare:0,bend:o.bend||2,seed:o.seed||h,seg:6}),col,x,y,z,{rz,rx,sway:o.sway===undefined?.3:o.sway});

/* ---- leaves, fronds, big leaves and roots (GRAPHIC_UP_PLAN Phase 10, 2026-12-17) ---- */
const V3=(x,y,z)=>new Vector3(x,y,z),UP=new Vector3(0,1,0);
/* triangles seen from both sides, each with its own normal: list of [a,b,c,n] (Vector3s) */
function sheet(list){const pos=[],nor=[];for(const [a,b,c,m] of list)for(const q of [a,b,c,a,c,b]){pos.push(q.x,q.y,q.z);nor.push(m.x,m.y,m.z)}
  const g=new BufferGeometry();g.setAttribute('position',new Float32BufferAttribute(pos,3));g.setAttribute('normal',new Float32BufferAttribute(nor,3));g.userData.soft=true;return g}
const faceUp=(a,b,c,k=.5)=>{const n=b.clone().sub(a).cross(c.clone().sub(a)).normalize();if(n.y<0)n.negate();return n.addScaledVector(UP,k).normalize()};
/* leaves over a lump of foliage (centre, radius R, flattened by flat): small pointed leaves, each lit as the lump's surface is there, so a
   bush reads as one rounded mass with a ragged, leafy edge. One part per colour. Phones and far copies leave them out (QL). */
const leaves=(n,R,cx,cy,cz,cols,seed,{flat=1,size=R*.42,sway=1,low=-.3,lit=0}={})=>{if(QL||!n)return[];const by=cols.flatMap(()=>[[],[]]);
  for(let i=0;i<n;i++){const y=1-(1-low)*(i+.5)/n,q=Math.sqrt(Math.max(0,1-y*y)),a=i*2.39996+seed*1.7,d=V3(Math.cos(a)*q,y,Math.sin(a)*q),
      p=V3(cx+d.x*R,cy+d.y*R*flat,cz+d.z*R).addScaledVector(d,R*.05*hs(i,seed)),e1=UP.clone().cross(d);if(e1.lengthSq()<1e-4)e1.set(1,0,0);e1.normalize();
    const e2=d.clone().cross(e1),b=hs(seed+3,i)*6.283,ax=e1.clone().multiplyScalar(Math.cos(b)).addScaledVector(e2,Math.sin(b)).addScaledVector(d,.85).normalize(),
      nr=d.clone().addScaledVector(ax,-d.dot(ax)).normalize(),w=ax.clone().cross(nr),L=size*(.8+.45*hs(i,seed+5)),W=L*.55,base=p.clone().addScaledVector(ax,-L*.3),
      tip=base.clone().addScaledVector(ax,L),mid=base.clone().addScaledVector(ax,L*.45).addScaledVector(nr,W*.18),l=mid.clone().addScaledVector(w,-W/2),rr=mid.clone().addScaledVector(w,W/2),
      sn=nr.clone().multiplyScalar(.55).addScaledVector(d,.45).addScaledVector(UP,.3).normalize();
    by[(i%cols.length)*2+(hs(i,seed+9)<.5?0:1)].push([base,l,tip,sn],[base,tip,rr,sn])}
  // two shades of each colour, so single leaves show against each other and against the darker mass under them
  return by.flatMap((L,k)=>L.length?[P(sheet(L),cols[k>>1],0,0,0,{sway,round:1,lit:lit+(k&1?-.04:.13)})]:[])};
/* a fern frond along +x: a stem that rises and arches over, with pairs of leaflets along it, longest low down and small at the tip */
function frondGeo(len,wid,rise,n){n=Math.max(4,n-QL*4);const a=rise*1.4,b=a-.2,at=u=>V3(len*u*.85,len*(a*u-b*u*u),0),L=[];
  for(let k=0;k<n;k++){const u0=(k+.4)/(n+.4),u1=Math.min(1,(k+1.2)/(n+.4)),a=at(u0),b=at(u1),lw=wid*Math.pow(Math.sin(Math.PI*Math.min(1,u0*1.05+.08)),.7)*(1-u0*.3);
    for(const s of [-1,1]){const tip=a.clone().add(V3(lw*.45,-lw*.22,s*lw));L.push([a,tip,b,faceUp(a,tip,b,.8)])}}
  return sheet(L)}
/* a big broad leaf on its stalk along +x (like the plants beside the path in the owner's picture): a wide oval, cupped, arching out and down */
function bigLeafGeo(len,wid,stalk,lift){const nu=QL?3:5,nv=QL?2:4,at=(u,s)=>V3(stalk+len*u,lift+len*(.55*u-.45*u*u)+Math.abs(s)*wid*.17*(1-u*.4),wid*Math.pow(Math.sin(Math.PI*(.06+.94*u)),.75)*.5*s),L=[];
  for(let i=0;i<nu;i++)for(let j=0;j<nv;j++){const s0=-1+2*j/nv,s1=-1+2*(j+1)/nv,u0=i/nu,u1=(i+1)/nu,a=at(u0,s0),b=at(u1,s0),c=at(u1,s1),d=at(u0,s1);L.push([a,b,c,faceUp(a,b,c,.35)],[a,c,d,faceUp(a,c,d,.35)])}
  const s0=V3(0,0,-.45),s1=V3(0,0,.45),e0=V3(stalk,lift,-.3),e1=V3(stalk,lift,.3);L.push([s0,e0,e1,UP],[s0,e1,s1,UP]);
  return sheet(L)}
/* a root: a tube through pts that tapers to its tip */
function rootGeo(pts,r){const tub=QL?4:8,rad=QL?4:5,cv=new CatmullRomCurve3(pts),g=new TubeGeometry(cv,tub,r,rad,false),p=g.attributes.position,c=new Vector3();
  for(let k=0;k<p.count;k++){const i=Math.floor(k/(rad+1)),u=i/tub;cv.getPointAt(u,c);p.setXYZ(k,c.x+(p.getX(k)-c.x)*(1-.72*u),c.y+(p.getY(k)-c.y)*(1-.72*u),c.z+(p.getZ(k)-c.z)*(1-.72*u))}
  g.computeVertexNormals();g.userData.soft=true;return g}
/* how much moss each stage's stone carries (lichen on the grey ones, none on the burnt one), in a colour from its grass and bushes */
const MOSS={oak:.55,pine:.7,willow:.6,dead:.4,shroom:.6,cypress:.5,maple:.45,root:.5,thorn:.2,spire:0};
const mossOf=(t,k=1)=>[mixc(t.grass[0],t.shrub[0],.45),(MOSS[t.tree]===undefined?.4:MOSS[t.tree])*k];
/* foliage colours that stand out a little more than the bush colours alone (owner: the green must stand out) */
const bushCols=t=>t.bushes||[mixc(mixc(t.shrub[0],t.canopy[2],.6),t.grass[0],.25),mixc(t.canopy[2],t.grass[0],.4),mixc(mixc(t.shrub[1],t.canopy[1],.55),t.grass[0],.2)];

/* ---- kits: (theme, variant) → parts ---- */
const TREES={
  oak:(t,v)=>[P(trunkGeo(5,3.2,32,{bend:3,seed:v}),t.trunk,0,0,0,{sway:0}),limb(2,1,17,t.trunk,0,20,0,.8),limb(1.8,.9,15,t.trunk,0,22,0,-.85,.3),
    ...crown(t,v,[[18,0,44,0],[13,-14,38,5],[12.5,13,39,-4],[11,3,36,12],[10.5,-3,37,-12],[11,1,57,1]])],
  // Phase 11: tall and straight with a bare lower trunk and a few dead stubs on it, like the owner's misty-forest pictures
  pine:(t,v)=>{const p=[P(trunkGeo(4,1.3,64,{bend:1.5,seed:v}),t.trunk,0,0,0,{sway:0})],b=20+v*3;for(let i=0;i<4;i++){const a=i*2.3+v,y=9+i*(b-12)/4;p.push(limb(.8,.25,6+2*hs(i,v),t.trunk,Math.cos(a)*1.6,y,Math.sin(a)*1.6,-Math.cos(a)*1.15,Math.sin(a)*1.15,{sway:0,seed:i}))}
    for(let i=0;i<6;i++){const u=i/5;p.push(P(skirtGeo(18-u*13.5,16-u*4,v*9+i),t.canopy[(v+i)%3],Math.sin(i*2+v)*.8,b+i*(62-b)/6,Math.cos(i*2+v)*.8,{sway:.35+u*.65,ry:i*.7,lit:-.05+u*.14}))}return p},
  willow:(t,v)=>{const p=[P(trunkGeo(6.4,4,30,{bend:6,seed:v+2}),t.trunk,0,0,0,{sway:0}),limb(2.4,1.2,18,t.trunk,0,22,0,.9),limb(2.2,1.1,18,t.trunk,0,22,0,-.9,.4),...crown(t,v,[[19,0,44,0],[13,-12,40,7],[13,12,41,-6]],{sy:.62})];
    for(let i=0;i<26;i++){const a=i*2.39996,R=13+9*hs(i,v),h=20+14*hs(v,i);p.push(P(bladeGeo(4.2,h,4,a,.4),t.canopy[(v+i)%3],Math.cos(a)*R,43-R*.18,Math.sin(a)*R,{rx:Math.PI,sway:1.2,lit:-.04}))}return p},
  dead:(t,v)=>{const p=[P(trunkGeo(5,2,42,{bend:7,seed:v+1}),t.trunk,0,0,0,{sway:0})],a0=hs(v,3)*6;for(let i=0;i<6;i++){const a=a0+i*1.9,y=18+i*4.4,L=20-i*1.6,c=Math.cos(a),s=Math.sin(a);p.push(limb(1.9-i*.2,.6,L,t.canopy[(v+i)%3],0,y,0,-c*.95,s*.95,{bend:4,seed:i+v}));
      p.push(limb(.9,.3,L*.55,t.trunk,c*L*.5,y+L*.42,s*L*.5,-c*.2+.5,s*.3,{bend:2,seed:i}))}return p},
  shroom:(t,v)=>{const p=[P(trunkGeo(7.5,5,36,{bark:0,bend:4,seed:v,flare:.5,seg:10}),t.trunk,0,0,0,{sway:0}),P(capGeo(26,19,v),t.canopy[v],2,32,1,{sway:.2,round:1}),P(cyl(22,15,2.5,14),'#e8dcc4',2,31,1,{sway:.2}),P(capGeo(9,7,v+3),t.canopy[(v+1)%3],-13,13,8,{sway:.1}),P(trunkGeo(2.4,1.8,14,{bark:0,bend:2,flare:.3}),t.trunk,-13,0,8,{sway:0})];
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
  /* Z-354: the firs of the new land, three ages: old and tall with gaps between its boughs and a bare foot, grown, and young. Every tier is made of single boughs of uneven length that hang at
     their tips, darker toward the trunk */
  vfir:(t,v)=>{const H=[158,104,46][v],R=[33,24,14.5][v],b=[30,17,3][v],N=QL>1?[6,5,4][v]:QL?[9,7,5][v]:[14,11,7][v],s=v*13+5,p=[P(trunkGeo([5.6,3.7,1.6][v],.7,H*.82,{bend:.8,seed:s,seg:QL?6:10}),t.trunk,0,0,0,{sway:0})];
    if(!QL&&v<2)for(let i=0;i<5-v;i++){const a=i*2.3+v,y=7+i*(b-8)/(4-v);p.push(limb(.8,.2,5+4*hs(i,s),t.trunk,Math.cos(a)*2.4,y,Math.sin(a)*2.4,-Math.cos(a)*1.25,Math.sin(a)*1.25,{sway:0,seed:i}))}
    for(let i=0;i<N;i++){const u=i/(N-1),r=R*Math.pow(1-u*.93,.82)*(.84+.32*hs(i,s)),h=(H-b)/N*(QL>1?1.9:1.65);p.push(P(boughGeo(r,h*(1-.35*u),Math.round((v===2?6:8)-u*2.4)-(QL?2:0),s+i*3),i%4===3?t.canopy[(v+1)%3]:mixc(t.canopy[0],t.canopy[2],.25+.3*hs(i,s+2)+(v===2?.3:0)),Math.sin(i*2.1+v)*.7,b+u*(H-b)*.94,Math.cos(i*2.1+v)*.7,{sway:.12+u*.8,lit:-.1+u*.22+(v===2?.14:0)}))}
    return p},
  /* Z-354 step 5: the broad trees of the new land (oaks on Stage 1, maples on Stage 7), three ages: old and wide on forked limbs, grown, and young. The crown is lumps of leaves of uneven
     size round a dome, with a gap on one side; each maple is mostly of one colour */
  vleaf:(t,v)=>{const s=v*17+3,h=[40,28,12][v],R=[33,21,10][v],r0=[7.4,4.6,1.7][v],M=t.tree==='maple',A=t.canopy[v],c=M?[mixc(A,'#2a1a10',.18),A,mixc(A,t.canopy[2],.35)]:[mixc(t.canopy[0],t.canopy[1],.5),mixc(t.canopy[1],t.canopy[2],.5),mixc(t.canopy[2],t.grass[0],.28)],
      tr=t.trunk,p=[P(trunkGeo(r0,r0*.62,h,{bend:[5,3,1.5][v],seed:s,flare:.8}),tr,0,0,0,{sway:0})],n=[7,5,3][v],L=[[R*.56,0,h+R*.62,0]],a0=hs(s)*6;
    for(let i=0;i<n;i++){const a=a0+i/n*5.4,q=R*(.56+.16*hs(i,s)),r=R*(.38+.15*hs(i,s+1)),y=h+R*(.08+.34*hs(i,s+2));L.push([r,Math.cos(a)*q,y,Math.sin(a)*q]);if(v<2&&i%2===0)p.push(limb(r0*.42,r0*.16,q*1.15,tr,0,h*.72,0,-Math.cos(a)*.95,Math.sin(a)*.95,{seed:s+i,sway:.1}))}
    if(v===0)for(let i=0;i<2;i++){const a=a0+1.2+i*3;L.push([R*.4,Math.cos(a)*R*.34,h+R*.86,Math.sin(a)*R*.34])}
    return p.concat(crown(Object.assign({},t,{canopy:c}),s,L,{sy:.82,wob:.3,sway:[.7,.9,1.2][v]}))},
  /* the cypresses of Stage 6: dark flames, three ages, their edge ragged with upright sprays */
  vcyp:(t,v)=>{const H=[132,92,44][v],R=[11.5,9.5,6.2][v],N=QL>1?4:[8,6,4][v],s=v*11+4,p=[P(trunkGeo([3.8,3,1.5][v],[2.6,2,1][v],H*.2,{bend:0,seed:s}),t.trunk,0,0,0,{sway:0})];
    for(let i=0;i<N;i++){const u=i/(N-1),r=R*(1.02-.18*Math.pow(1-u,3)-.82*Math.pow(u,1.7))*(.9+.2*hs(i,s)),y=H*(.13+.78*u),x=(hs(i,s+1)-.5)*R*.3,z=(hs(i,s+2)-.5)*R*.3,c=mixc(mixc(t.canopy[(i+v)%3],'#3a5a2a',.4),'#12241c',.14-.1*u),sy=H/N/r*1.3;
      p.push(P(blob(r*(QL?1:.9),s+i,.16,2),c,x,y,z,{sy,sway:.15+u*.55,round:1,lit:-.08+.14*u}),...leaves(Math.round(r*2.6),r,x,y,z,[t.canopy[(i+1)%3],c],s+i*3,{flat:sy,size:r*.62,sway:.15+u*.55,low:-.9,lit:.02+.1*u}))}
    return p},
  /* Z-354 step 6: the willows of Stage 3, three ages: a leaning trunk, a low dome of leaves and curtains of thin hanging boughs of uneven length, some down to the grass */
  vwil:(t,v)=>{const s=v*19+6,h=[44,30,13][v],R=[31,21,9.5][v],r0=[8,5,1.8][v],c=t.foliage||[mixc(t.canopy[0],'#33502a',.45),mixc(t.canopy[1],t.canopy[0],.4),mixc(t.canopy[0],t.grass[0],.3)],p=[P(trunkGeo(r0,r0*.6,h,{bend:[8,5,2][v],seed:s,flare:.9}),t.trunk,0,0,0,{sway:0})],a0=hs(s)*6,L=[[R*.55,0,h+R*.34,0]];
    for(let i=0;i<[6,5,3][v];i++){const a=a0+i*6.283/[6,5,3][v],q=R*(.55+.2*hs(i,s));L.push([R*(.34+.14*hs(i,s+1)),Math.cos(a)*q,h+R*(.02+.2*hs(i,s+2)),Math.sin(a)*q]);if(v<2&&i%2===0)p.push(limb(r0*.44,r0*.16,q*1.1,t.trunk,0,h*.66,0,-Math.cos(a)*.85,Math.sin(a)*.85,{seed:s+i,sway:.1}))}
    p.push(...crown(Object.assign({},t,{canopy:c}),s,L,{sy:.82,wob:.25,sway:.7}));
    const n=QL>1?[14,11,7][v]:QL?[26,20,10][v]:[46,32,14][v];for(let i=0;i<n;i++){const a=i*2.39996+a0,q=R*(.62+.42*hs(i,s+5)),d=h*(.5+.5*hs(s,i+7));p.push(P(bladeGeo([5,4.2,2.4][v]*(QL?1.5:1),d,-R*.1,-a,.35),c[(i+v)%3],Math.cos(a)*q,h+R*.16-q*.1,Math.sin(a)*q,{rx:Math.PI,sway:1.3,lit:-.1+.16*hs(i,s+9)}))}
    return p},
  /* the dead trees of Stage 4, three ages: a split, leaning trunk, a broken top and bare boughs that fork into twigs */
  vsnag:(t,v)=>{const H=[88,58,24][v],r0=[6.6,4.4,1.6][v],s=v*23+9,A=mixc(t.trunk,'#8a8680',.3),B=mixc(t.trunk,'#2c2824',.25),p=[P(trunkGeo(r0,r0*.24,H,{bend:[11,8,3][v],seed:s,flare:1}),A,0,0,0,{sway:0})],n=QL>1?3:[8,6,3][v],b=hs(s,5)*6.28/* as trunkGeo leans */;
    if(v<2)p.push(P(cone(r0*.42,H*.16,4),B,r0*.5,H*.1,r0*.5,{rz:-.5,sway:0}));
    for(let i=0;i<n;i++){const u=.34+.58*i/n,a=i*2.4+s,y=H*u,L=H*(.42-.26*u)*(.8+.5*hs(i,s)),c=Math.cos(a),z=Math.sin(a),T1=.75+.45*hs(s,i),q=[11,8,3][v]*u*u,x0=Math.cos(b)*q,z0=Math.sin(b)*q;
      p.push(limb(r0*(.42-.24*u),r0*.08,L,i%3?A:B,x0,y,z0,-c*T1,z*T1,{bend:L*.14,seed:s+i,sway:.1}));
      if(!QL&&v<2)for(let k=0;k<2;k++){const f=.45+.3*k,l=L*.5,m=T1+(k?-.5:.45);p.push(limb(r0*.12,r0*.03,l,A,x0+c*Math.sin(T1)*L*f,y+Math.cos(T1)*L*f,z0+z*Math.sin(T1)*L*f,-c*m,z*m,{bend:l*.12,seed:s+i*3+k,sway:.2}))}}
    return p},
  /* the trees of Stage 8, three ages: a trunk held up by giant roots that arch out and dive into the ground, under a low dark crown. Nothing on them shines */
  vroot:(t,v)=>{const s=v*29+4,h=[46,30,12][v],R=[30,20,9][v],r0=[9,6,2][v],up=h*.34,A=t.trunk,B=mixc(t.trunk,mossOf(t)[0],.35),c=[mixc(t.canopy[2],'#12202c',.25),mixc(t.canopy[0],t.canopy[2],.55),mixc(t.canopy[1],t.canopy[2],.35)],p=[P(trunkGeo(r0,r0*.6,h-up,{bend:[5,3,1][v],seed:s,flare:.35}),A,0,up,0,{sway:0,moss:mossOf(t,.9)})],n=QL>1?4:[8,6,4][v],a0=hs(s)*6;
    for(let i=0;i<n;i++){const a=a0+i/n*6.283+hs(i,s)*.5,D=R*(.62+.34*hs(s,i)),pts=[[r0*.3,up*1.25],[D*.36,up*(1.05+.3*hs(i,s+1))],[D*.74,up*.62],[D,-3]].map(([d,y],k)=>{const b=a+.2*Math.sin(k*1.6+i);return V3(Math.cos(b)*d,y,Math.sin(b)*d)});p.push(P(rootGeo(pts,r0*(.42+.2*hs(i,s+2))),i%2?A:B,0,0,0,{sway:0,moss:mossOf(t,.9)}))}
    const L=[[R*.52,0,h+R*.34,0]],m=[6,5,3][v];for(let i=0;i<m;i++){const a=a0+i/m*6.283,q=R*(.52+.2*hs(i,s+4));L.push([R*(.36+.14*hs(i,s+5)),Math.cos(a)*q,h+R*(.02+.24*hs(i,s+6)),Math.sin(a)*q])}
    return p.concat(crown(Object.assign({},t,{canopy:c}),s,L,{sy:.58,wob:.28,sway:.35}))},
  /* the giant mushrooms of Stage 5, three ages: a bent stem with a torn ring, a wide cap with pale gills under it and flat pale warts on it, and a small one at the foot of the old ones */
  vcap:(t,v)=>{const s=v*31+5,H=[64,42,17][v],R=[33,22,9][v],r0=[8,5.4,2.2][v],b=[8,5,1.5][v],a=hs(s,5)*6.28,A=t.trunk,cap=(x,y,z,R,c,k,n)=>{const h=R*[.56,.64,.95][v],o={sway:.15,rz:-Math.cos(a)*.1,rx:Math.sin(a)*.1};const q=[P(capGeo(R,h,k,.06),c,x,y,z,Object.assign({round:1},o)),P(cyl(R*.94,R*.3,R*.17,QL?10:18),mixc(A,'#b89a70',.35),x,y-R*.06,z,o)];
      if(!QL)for(let i=0;i<n;i++){const e=i*2.39996+k,u=.18+.72*Math.sqrt((i+.5)/n),f=Math.sqrt(Math.max(0,1-u*u));q.push(P(blob(R*(.05+.055*hs(i,k)),i,.12,1),'#efe4c8',x+Math.cos(e)*R*u-Math.cos(a)*h*f*-.1,y+h*f*.97,z+Math.sin(e)*R*u,{sy:.42,sway:.15}))}return q},
      X=Math.cos(a)*b,Z=Math.sin(a)*b,C=[mixc(t.canopy[0],'#7a5a60',.35),mixc(t.canopy[1],'#8a4a34',.3),mixc(t.canopy[2],'#c8983c',.3)],p=[P(trunkGeo(r0,r0*.62,H,{bark:0,bend:b,seed:s,flare:.7,seg:10}),A,0,0,0,{sway:0,moss:mossOf(t,.9)}),...cap(X,H-R*.06,Z,R,C[v],s,11)];
    if(v<2){p.push(P(skirtGeo(r0*1.35,r0*.8,s),mixc(A,'#fff4dc',.3),X*.55,H*.68,Z*.55,{sway:.05}));const e=a+2.3,d=r0*2.1;p.push(P(trunkGeo(r0*.3,r0*.2,H*.26,{bark:0,bend:1.5,seed:s+2,flare:.5}),A,Math.cos(e)*d,0,Math.sin(e)*d,{sway:0}),...cap(Math.cos(e)*d+1,H*.25,Math.sin(e)*d,R*.26,C[(v+1)%3],s+4,4))}
    return p},
  /* the thorn trees of Stage 9, three ages: a trunk that winds, boughs that arch out and down, thorns along them and a few flat ragged pads of violet leaves */
  vthorn:(t,v)=>{const s=v*37+3,H=[50,33,14][v],r0=[6.4,4.2,1.7][v],B=mixc(t.trunk,'#0d0b14',.35),T=mixc(t.trunk,'#a79ab0',.3),c=[mixc(t.canopy[0],'#3c3048',.4),mixc(t.canopy[1],'#5a4a6c',.55),mixc(t.canopy[2],'#3a3044',.35)],n=QL>1?3:[7,5,3][v],a0=hs(s)*6,L=[],p=[P(trunkGeo(r0,r0*.42,H*.72,{bend:[9,6,2][v],seed:s,flare:1}),t.trunk,0,0,0,{sway:0})],b=hs(s,5)*6.28,X=Math.cos(b)*[9,6,2][v],Z=Math.sin(b)*[9,6,2][v];
    for(let i=0;i<n;i++){const a=a0+i*2.4,u=.45+.55*i/n,y=H*.72*u,D=H*(.56-.2*u)*(.8+.4*hs(i,s)),x0=X*u*u,z0=Z*u*u,ca=Math.cos(a),sa=Math.sin(a),up=H*(.24+.14*hs(s,i));
      p.push(P(rootGeo([V3(x0,y,z0),V3(x0+ca*D*.35,y+up*.8,z0+sa*D*.35),V3(x0+ca*D*.75,y+up,z0+sa*D*.75),V3(x0+ca*D*1.12,y+up*.62,z0+sa*D*1.12)],r0*(.46-.2*u)),i%2?B:t.trunk,0,0,0,{sway:.1}));
      if(i%3!==2)L.push([H*(.15+.06*hs(i,s+2)),x0+ca*D*.72,y+up*1.05,z0+sa*D*.72]);
      if(!QL)for(let k=0;k<3;k++){const f=.3+.3*k,w=k%2?1:-1;p.push(P(cone(r0*.14,r0*1.1,4),T,x0+ca*D*f-sa*w*r0*.3,y+up*Math.sin(Math.min(1,f*1.25)*1.57)+r0*.3,z0+sa*D*f+ca*w*r0*.3,{rx:ca*w*.8,rz:sa*w*.8,sway:.1}))}}
    if(!QL&&v<2)for(let i=0;i<7;i++){const a=i*2.4+1,y=H*(.1+.08*i);p.push(P(cone(r0*.16,r0*1.2,4),T,Math.cos(a)*r0*.85+X*(y/H)**2,y,Math.sin(a)*r0*.85+Z*(y/H)**2,{rz:-Math.cos(a)*1.25,rx:Math.sin(a)*1.25,sway:0}))}
    return p.concat(crown(Object.assign({},t,{canopy:c}),s,L,{sy:.34,wob:.3,sway:.35}))},
  /* the spires of Stage 10, three ages: shards of black rock with flat faces that lean on each other, each broken off at the top. Nothing on them shines */
  vspire:(t,v)=>{const s=v*41+7,H=[98,60,23][v],r0=[12.5,9,4.6][v],C=['#37303a','#2a242c','#443c46'],sh=(r,h,x,z,rz,rx,k)=>{const N=QL?5:6,pos=[],ring=u=>Array.from({length:N},(_,i)=>{const a=(i+.5*hs(k,i))/N*6.283,q=r*(1-u*.86)*(.72+.5*hs(i,k))*(u>.3&&u<.5?.94+.16*hs(i,k+1):1);return[Math.cos(a)*q+Math.sin(u*2.4+k)*r*.3*u,h*u*(u>.9?.86+.22*hs(i,k+2):1),Math.sin(a)*q]}),R=(QL?[0,.5,1]:[0,.22,.5,.78,1]).map(ring);
      for(let j=0;j<R.length-1;j++)for(let i=0;i<N;i++){const a=R[j][i],b=R[j][(i+1)%N],c=R[j+1][(i+1)%N],d=R[j+1][i];if((i+j)%2)pos.push(...a,...c,...b,...a,...d,...c);else pos.push(...a,...d,...b,...b,...d,...c)}
      const m=R[R.length-1],q=[0,1,2].map(e=>m.reduce((z,w)=>z+w[e],0)/N);q[1]+=h*.04;for(let i=0;i<N;i++)pos.push(...m[i],...q,...m[(i+1)%N]);const g=new BufferGeometry();g.setAttribute('position',new Float32BufferAttribute(pos,3));g.computeVertexNormals();return P(g,C[k%3],x,-2,z,{rz,rx,sway:0,lit:.1*(hs(k,3)-.5)})},p=[sh(r0,H,0,0,.05,-.04,s)],n=QL>1?2:[5,4,2][v];
    for(let i=0;i<n;i++){const a=i*2.1+s,d=r0*(.85+.35*hs(i,s)),f=.3+.34*hs(s,i);p.push(sh(r0*(.42+.24*hs(i,s+1)),H*f,Math.cos(a)*d,Math.sin(a)*d,-Math.cos(a)*(.16+.2*hs(i,s+3)),Math.sin(a)*(.16+.2*hs(i,s+3)),s+i+1))}
    if(!QL)for(let i=0;i<4;i++){const a=i*1.7+s;p.push(P(chipGeo(r0*(.2+.12*hs(i,s)),i+s,1),C[i%3],Math.cos(a)*r0*1.5,0,Math.sin(a)*r0*1.5,{sway:0}))}return p},
  fir:(t,v)=>{const p=[P(trunkGeo(3.2,1,74,{bend:.8,seed:v+2}),t.trunk,0,0,0,{sway:0})],b=16+v*4;for(let i=0;i<3;i++){const a=i*2.1+v*1.3;p.push(limb(.6,.2,5,t.trunk,Math.cos(a)*1.3,8+i*(b-10)/3,Math.sin(a)*1.3,-Math.cos(a)*1.2,Math.sin(a)*1.2,{sway:0,seed:i+3}))}
    for(let i=0;i<8;i++){const u=i/7;p.push(P(skirtGeo(13-u*10,12-u*3,v*7+i),t.canopy[(v+i)%3],0,b+i*(71-b)/8,0,{sway:.3+u*.6,ry:i*1.1,lit:-.1+u*.16}))}
    p.push(P(cone(1.6,9,5),t.canopy[v],0,78,0,{sway:1}));return p},
  // twist: windswept, its trunk bent hard to one side, flat pads of leaves
  twist:(t,v)=>{const a=hs(v+11,5)*6.28,c=Math.cos(a),s=Math.sin(a);
    return[P(trunkGeo(4.4,2,30,{bend:14,seed:v+11}),t.trunk,0,0,0,{sway:0}),limb(2,.9,20,t.trunk,c*8,22,s*8,-c*1.1,s*1.1,{bend:5,seed:v}),limb(1.6,.7,14,t.trunk,c*4,18,s*4,c*1.2,-s*1.2,{bend:3,seed:v+2}),
      ...crown(t,v,[[12,c*20,33,s*20],[9,c*6,40,s*6],[8,-c*10,29,-s*10],[7,c*30,29,s*30]],{sy:.42,wob:.2,n:12})]},
  // mangrove: a crown held up on arched stilt roots
  mangrove:(t,v)=>{const p=[P(trunkGeo(3.4,2.2,26,{bend:2,seed:v,flare:0}),t.trunk,0,8,0,{sway:0})];
    for(let i=0;i<7;i++){const a=i/7*6.283+hs(v)*2,R=8+3*hs(i,v);p.push(P(new TorusGeometry(R,1.1,4,Math.max(4,7-QL*3),Math.PI/2),t.trunk,0,0,0,{rz:Math.PI/2,ry:a,sway:0}))}
    return p.concat(crown(t.foliage?Object.assign({},t,{canopy:t.foliage}):t,v,[[15,0,40,0],[10,-11,35,5],[10,11,36,-5],[9,2,46,-6]],{sy:.7,wob:.16}))},
  // stalk: a tall thin fungus with stacked caps and glowing gills
  stalk:(t,v)=>{const a=hs(v+4,5)*6.28,p=[P(trunkGeo(2.6,1.8,48,{bark:0,bend:6,seed:v+4,flare:.6}),t.trunk,0,0,0,{sway:.1})];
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
  // Phase 10: three shapes of bush: a low round one, one in flower, and a tall one on woody stems
  shrub:(t,v)=>{const c=bushCols(t);
    if(v===2){const p=[0,1,2].map(i=>limb(.9,.5,10,t.trunk,Math.cos(i*2.1)*1.5,0,Math.sin(i*2.1)*1.5,(i-1)*.25,(i%2-.5)*.3,{sway:.2,bend:1,seed:i}));
      [[6.5,0,11,0],[5.5,-3.5,7,2],[5.5,3.5,7.5,-2],[4.6,.5,15.5,.5]].forEach(([r,x,y,z],i)=>p.push(P(blob(r,9+i,.16,1),c[i%3],x,y,z,{sy:1.05,sway:.45,round:1,lit:-.14}),...leaves(16,r,x,y,z,c,20+i,{flat:1.05,size:r*.36,sway:.45})));return p}
    const L=v===1?[[7.5,0,6,0],[6,-6,5,3],[6,6,5,-2.5],[5,1,4.5,6.5]]:[[8.5,0,7,0],[6.5,-7,5.5,3],[6.2,7,5.5,-2.5],[5.4,1,5,7]];
    const p=L.flatMap(([r,x,y,z],i)=>[P(blob(r,v*5+i,.15,1),c[(v+i)%3],x,y,z,{sy:.86,sway:.4,round:1,lit:-.14}),...leaves(i?14:22,r,x,y,z,c,v*9+i,{flat:.86,size:r*.34,sway:.4})]);
    if(v===1)for(let i=0;i<(QL?4:10);i++){const a=i*2.4,y=.15+.75*hs(i,7),q=Math.sqrt(1-y*y),[r,x,yy,z]=L[i%L.length];p.push(P(blob(1.15,i,0,0),t.flower[i%3],x+Math.cos(a)*q*r,yy+y*r*.86,z+Math.sin(a)*q*r,{sway:.4}))}
    return p},
  thicket:(t,v)=>{const p=[];for(let i=0;i<13;i++){const a=i*2.4+v,R=14*Math.sqrt((i+.5)/13),h=28+hs(i,v)*16;p.push(P(bladeGeo(4.4,h,5+7*hs(v,i),a,.55),t.canopy[(i+v)%3],Math.cos(a)*R,0,Math.sin(a)*R*.7,{sway:1.1}))}return p.concat(bladesAt(t,v,7,13,14,2.4))},
  grass:(t,v)=>bladesAt(t,v,9,5,11,1.9),
  // Phase 10: a fern of arching fronds, each with its leaflets
  fern:(t,v)=>{const c=[mixc(t.grass[0],t.canopy[2],.2),mixc(t.grass[1]||t.grass[0],t.canopy[1],.25),mixc(t.grass[0],t.shrub[0],.18)],n=7+v;
    return Array.from({length:n},(_,i)=>{const a=i/n*6.283+v*.7+hs(i,v)*.4;return P(frondGeo(13+5*hs(v,i),3.1+.8*hs(i,v+1),1.05+.3*hs(i,v+2),11),c[(v+i)%3],0,.3,0,{ry:-a,short:1,lit:.05*(i%3)-.04})})},
  flower:(t,v)=>[0,1,2].flatMap(k=>{const a=k*2.1+v,x=Math.cos(a)*3.6,z=Math.sin(a)*3.6,y=7+k*1.6;return[P(cyl(.4,.5,y,4),t.grass[0],x,y/2,z,{short:1}),P(bladeGeo(1.8,5,3.4,a),t.grass[1],x,0,z,{short:1}),...petals(5,1.9,t.flower[(v+k)%3],x,y,z,2.3,1),P(blob(1.05,k,0,1),t.flower[(v+k+1)%3],x,y+.4,z,{sy:.7,short:1})]}),
  mush:(t,v)=>{const c=['#a8302a','#c88a30','#6a4c9a'][v];return[P(trunkGeo(1.7,1.1,5.5,{bark:0,bend:.6,flare:.3}),'#e8e4d0',0,0,0,{sway:0}),P(capGeo(5.2,4.2,v),c,0,5,0,{sway:0}),P(trunkGeo(1.1,.8,3.4,{bark:0,bend:.4,flare:.3}),'#e8e4d0',5,0,2.5,{sway:0}),P(capGeo(3.1,2.6,v+1),c,5,3,2.5,{sway:0}),...[0,1,2,3].map(i=>P(blob(.75,i,0,1),'#f8f4e4',Math.cos(i*1.7)*2.6,8.1-i*.3,Math.sin(i*1.7)*2.6,{sy:.5,sway:0}))]},
  // Phase 10: mossy rocks: a boulder with two small ones, a split slab, and a tall stone leaning on its fellows
  rock:(t,v)=>{const c=['#7c7886','#928e80','#625e6e'][v],m=mossOf(t),o={sway:0,moss:m};
    if(v===1)return[P(rockGeo(8,4,.22),c,-4.4,1.8,0,Object.assign({sy:.42,sz:1.1,ry:.3,lit:.04},o)),P(rockGeo(7.4,5,.22),c,5,1.6,1,Object.assign({sy:.4,sz:1.05,ry:-.2},o)),P(rockGeo(2.4,9,.2),c,1,.6,9,Object.assign({sy:.7},o)),P(rockGeo(1.8,11,.2),c,-9,.4,7,Object.assign({sy:.7,lit:-.06},o))];
    if(v===2)return[P(rockGeo(6.5,7,.18),c,0,8,0,Object.assign({sy:1.7,sx:.8,rz:.18,rx:-.1},o)),P(rockGeo(5.4,8,.22),c,6.5,2.4,3,Object.assign({sy:.75,lit:.05},o)),P(rockGeo(4.2,3,.22),c,-6,1.6,4,Object.assign({sy:.7,lit:-.05},o)),P(rockGeo(2.2,12,.2),c,2,.5,-7,Object.assign({sy:.7},o))];
    return[P(rockGeo(9,v+1,.2),c,0,2.6,0,Object.assign({sy:.68,sz:.86},o)),P(rockGeo(4.6,v+4,.2),c,8.5,1.2,4,Object.assign({sy:.7,lit:.06},o)),P(rockGeo(3,v+7,.2),c,-8,.8,5,Object.assign({sy:.7,lit:-.05},o)),P(rockGeo(1.6,13,.2),c,4,.4,-7,Object.assign({sy:.7},o))]},
  reed:(t,v)=>[...Array.from({length:6},(_,i)=>{const a=i*2.4+v;return P(bladeGeo(2,20+8*hs(i,v),5*hs(v,i)+1,a,.5),t.grass[(v+i)%3],Math.cos(a)*3.4,0,Math.sin(a)*3.4,{short:1})}),...[0,1].flatMap(i=>[P(cyl(.45,.55,23+i*4,4),t.grass[(v+1)%3],i*4-2,11.5+i*2,i*2-1),P(blob(1.5,i,0,1),'#6a4c34',i*4-2,24+i*4,i*2-1,{sy:2})])],
  lily:(t,v)=>[...[[6,0,0],[4.2,7.5,3],[3.4,-5,6]].map(([r,x,z],i)=>P(new CylinderGeometry(r,r*.9,.7,12,1,false,.35+i,5.8),t.grass[(v+i)%3],x,.6,z,{sway:0,lit:.05})),...petals(6,1.9,t.flower[v],1,1.9,.5,2.4),...petals(4,.9,t.flower[v],1,2.8,.5,1.9),P(blob(.9,1,0,1),'#f0e070',1,3.2,.5)],
  house:null
};
/* loose stones take the colour of the stage's rock where its new land names one */
const stoneOf=(t,c)=>t.stone?mixc(c,t.stone,.8):c;
const WOOD='#a67c4e',WOOD_L='#c69c66',WOOD_D='#7c5836';
const EXTRAS={
  // Z-354 step 6: a low tuft of sedge with two brown heads for the belts along the water, and a giant root that arches out of the hill (Stage 8)
  vsedge:(t,v)=>[...Array.from({length:QL?5:9},(_,i)=>{const a=i*2.4+v,q=1+4.4*Math.sqrt(i/9);return P(bladeGeo(1.5,7+3*hs(i,v),3.4*hs(v,i)+.8,a,.5),mixc(t.grass[i%2],t.canopy[(v+i)%3],.55),Math.cos(a)*q,0,Math.sin(a)*q,{short:1,lit:.08*(hs(i,v+3)-.5)})}),...(v?[0,1].flatMap(i=>[P(cyl(.22,.3,8.4,3),t.grass[0],i*4-2,4.2,i*3-1,{short:1}),P(blob(.85,i,0,0),'#6a4c34',i*4-2,8.6,i*3-1,{sy:1.8,short:1})]):[])],
  // heather: a low cushion of thin stems with small violet bells, no higher than a knee
  vheath:(t,v)=>{const c=[mixc(t.canopy[1],'#a070b0',.4),mixc(t.canopy[0],'#c088c0',.4),mixc(t.canopy[1],'#e0b0d8',.35)],g=mixc(t.shrub[0],'#5a6448',.5);return Array.from({length:QL?5:13},(_,i)=>{const a=i*2.4+v,q=1.9*Math.sqrt(i),h=4.6+2.6*hs(i,v)-q*.3,X=Math.cos(a)*q,Z=Math.sin(a)*q,o={short:1,sway:.5};return QL?[P(bladeGeo(2.6,h+1.5,1.4,a,.5),c[(i+v)%3],X,0,Z,{short:1})]:[P(bladeGeo(1,h,.9,a,.5),g,X,0,Z,{short:1}),P(blob(1.15,i,.2,1),c[(i+v)%3],X+Math.cos(a)*.8,h*.86,Z+Math.sin(a)*.8,Object.assign({sy:1.5},o))]}).flat()},
  varch:(t,v)=>{const A=t.trunk,B=mixc(A,mossOf(t)[0],.4),o={sway:0,moss:mossOf(t,1.1)},n=[3,2,4][v];return Array.from({length:n},(_,i)=>{const a=i*1.9+v,D=26+16*hs(i,v+1),h=(i?15:26)+12*hs(v,i+2),c=Math.cos(a),s=Math.sin(a),x=-c*D*.5+(hs(i,v)-.5)*12,z=-s*D*.5+(hs(v,i)-.5)*12,k=8*(hs(i,v+5)-.5);return P(rootGeo([V3(x,-5,z),V3(x+c*D*.16-s*k,h*.8,z+s*D*.16+c*k),V3(x+c*D*.55,h,z+s*D*.55),V3(x+c*D+s*k,h*.35,z+s*D-c*k),V3(x+c*D*1.25,-6,z+s*D*1.25)],i?3.4:5),i%2?B:A,0,0,0,o)})},
  // Z-354: what broke off the rock: big blocks at its foot with smaller ones against them, and a spread of small stones
  vboulder:(t,v)=>{const c=stoneOf(t,['#98958c','#86847e','#a39e90'][v]),m=mossOf(t,1.1),o={sway:0,moss:m};return[P(chipGeo(20,v*7+1),c,0,6,0,Object.assign({sy:.8+.18*v,sz:.82,ry:v},o)),P(chipGeo(9.5,v*7+2,1),c,17,2.4,8,Object.assign({sy:.8,lit:.05},o)),P(chipGeo(6,v*7+3,1),c,-16,1.4,9,Object.assign({sy:.75,lit:-.07},o)),P(chipGeo(4,v*7+4,1),c,5,1,18,Object.assign({sy:.8},o))]},
  vscree:(t,v)=>Array.from({length:QL?5:11},(_,i)=>{const a=i*2.4+v*2,q=5.6*Math.sqrt(i)+1,r=(i<3?4.4:2.6)*(.6+.7*hs(i,v+4));return P(chipGeo(r,i+v*11,1),stoneOf(t,['#9b978c','#85827b','#aaa392'][(i+v)%3]),Math.cos(a)*q,r*.18,Math.sin(a)*q*.85,{sy:.72,sway:0,lit:.16*(hs(v,i)-.5),moss:i%3?null:mossOf(t,.7)})}),
  vlog:(t,v)=>{const L=[62,48,74][v],r=[5.4,4.4,6][v],o={sway:0,moss:mossOf(t,1.25)};return[P(trunkGeo(r,r*.55,L,{bend:3,seed:v+21,flare:.5}),mixc(t.trunk,'#6a5a48',.35),-L/2,r*.7,0,Object.assign({rz:-Math.PI/2},o)),P(cyl(r*.5,r*.5,.6,9),'#b08a58',L/2+.2,r*.7,0,{rz:Math.PI/2,sway:0}),limb(1.5,.4,13,t.trunk,-4,r,0,-.5,.7,{sway:0}),limb(1.2,.3,10,t.trunk,9,r,0,-.3,-.9,{sway:0}),P(chipGeo(4.4,v+40,1),'#8a8780',-L/2+8,1,8,{sway:0,moss:mossOf(t)})]},
  stone:(t,v)=>[P(rockGeo(7.5,v+2,.16,2),['#7c7886','#8f8b7e','#625e6e'][v],0,11,0,{sy:2.1+v*.3,sz:.62,rz:(v-1)*.09,sway:0,moss:mossOf(t,.8)}),P(blob(4.6,v,.2,1),t.grass[0],2,1,4,{sy:.4,sway:0}),P(rockGeo(3.2,v+5,.2),'#6e6a78',8,1,2,{sy:.7,sway:0,moss:mossOf(t)})],
  flowerbed:(t,v)=>[0,1,2,3,4,5,6].flatMap(i=>{const a=i*2.4,R=2.6*Math.sqrt(i)+1,x=Math.cos(a)*R*1.5,z=Math.sin(a)*R*1.3,y=5+3*hs(i,v);return[P(cyl(.35,.45,y,3),t.grass[0],x,y/2,z,{short:1}),...petals(5,1.6,t.flower[(v+i)%3],x,y,z,2,1),P(blob(.9,i,0,1),'#f0e070',x,y+.3,z,{sy:.7,short:1})]}).concat(bladesAt(t,v,8,10,7,1.6)),
  stump:(t,v)=>[P(trunkGeo(7.6,6.2,9,{seed:v,flare:.45,seg:12}),t.trunk,0,0,0,{sway:0,moss:mossOf(t,.6)}),P(cyl(6.1,6.1,.5,14),'#d09a50',0,9.1,0,{sway:0}),P(cyl(3.9,3.9,.5,12),'#b8803c',0,9.3,0,{sway:0}),P(cyl(1.6,1.6,.5,9),'#d8a860',0,9.5,0,{sway:0}),...(v?[P(capGeo(3,1.6,v),'#e0a050',7,4,2,{sway:0})]:[])],
  log:(t,v)=>[P(cyl(4.6,5,34,12),t.trunk,0,4.2,0,{rz:Math.PI/2,sway:0,moss:mossOf(t,.9)}),P(cyl(4,4,.6,12),'#d09a50',17.2,4.2,0,{rz:Math.PI/2,sway:0}),P(cyl(4.3,4.3,.6,12),'#d09a50',-17.2,4.2,0,{rz:Math.PI/2,sway:0}),limb(1.6,.9,7,t.trunk,4,7,0,-.5,.4,{sway:0}),P(blob(5,v,.2,1),t.grass[0],-6,8,0,{sy:.25,sx:1.4,sway:0})],
  // Phase 10: three ferns together, of different sizes
  fernbed:(t,v)=>[-7,0,7].flatMap((x,j)=>{const s=[.75,.95,.65][(j+v)%3];return SMALL.fern(t,(v+j)%3).map(p=>{p.geo.scale(s,s,s);p.geo.translate(x,0,j*4-4);return p})}),
  // Phase 10: big-leaf plants (like those beside the path in the owner's picture): a low spread of broad cupped leaves, a tall one on long
  // stalks, and one with a spike of flowers
  bigleaf:(t,v)=>{const g=[mixc(t.grass[0],t.canopy[2],.5),mixc(t.canopy[2],t.grass[0],.25),mixc(t.canopy[1],t.grass[0],.35)],n=[8,5,7][v],L=[12,16,11][v],W=[10,13,9][v],S=[3,7,3][v],lift=[6,12,7][v];
    const p=Array.from({length:n},(_,i)=>{const a=i/n*6.283+hs(v,i)*.5,k=.8+.35*hs(i,v);return P(bigLeafGeo(L*k,W*k,S*k,lift*k),g[(i+v)%3],0,0,0,{ry:-a,short:1,sway:.5,lit:.06*(hs(i,v+2)-.5)})});
    if(v===2)p.push(P(cyl(.35,.45,16,4),g[0],0,8,0,{short:1}),...[0,1,2,3,4].map(i=>P(blob(1.1,i,0,0),t.flower[(v+i)%3],Math.cos(i*2.4)*.9,10+i*1.4,Math.sin(i*2.4)*.9,{sy:1.3,short:1})));
    return p},
  // Phase 10: roots crawling out from the foot of a big tree, each a tapering tube that rises from under the trunk, arches over and dives
  // into the ground (land.js puts them at the trees that have them, at the tree's own size)
  roots:(t,v)=>{const n=5+v,c=[t.trunk,mixc(t.trunk,'#000000',.2),mixc(t.trunk,mossOf(t)[0],.3)];return Array.from({length:n},(_,i)=>{const a=i/n*6.283+hs(v,i)*.7,R=15+8*hs(i,v+1),h=4.5+3*hs(i,v+2),r=2.6+1.2*hs(i,v+3);
    const pts=[[1.5,h*1.3],[R*.32,h],[R*.66,h*.6],[R,-1.6]].map(([d,y],k)=>{const b=a+(k?.14*Math.sin(k*1.7+i):0);return V3(Math.cos(b)*d,y,Math.sin(b)*d)});
    return P(rootGeo(pts,r),c[i%3],0,0,0,{sway:0,moss:mossOf(t,.5)})})},
  mound:(t,v)=>[P(capGeo(27,10,v,.08),t.gnd,0,0,0,{sway:0,round:1}),P(rockGeo(4.4,v,.2),'#7c7886',4,13,0,{sy:1.7,sway:0}),...bladesAt(t,v,8,20,9,1.8)],
  web:(t,v)=>[P(trunkGeo(1.5,.9,25,{bend:3,seed:v}),'#4a3524',-13,0,0,{sway:0}),P(trunkGeo(1.5,.9,25,{bend:3,seed:v+2}),'#4a3524',13,0,0,{sway:0}),...[0,1,2,3].map(i=>P(cyl(.3,.3,27,4),'#e8e4d0',0,15,0,{rz:Math.PI/2+i*Math.PI/4,sway:.2})),...[4,7.5,11].map(r=>P(new TorusGeometry(r,.28,4,10),'#e8e4d0',0,15,0,{sway:.2}))],
  bones:(t,v)=>[P(blob(3.6,v,.08,2),'#ece6d4',0,3,0,{sway:0}),P(blob(.9,1,0,1),'#2a2430',1.3,3.2,3,{sway:0}),P(blob(.9,1,0,1),'#2a2430',-1.3,3.2,3,{sway:0}),...[[6,2,.5+v,9],[-5,-2,-.4,7]].flatMap(([x,z,r,L])=>[P(cyl(.7,.7,L,6),'#d4cebc',x,1,z,{rz:Math.PI/2,ry:r,sway:0}),P(blob(1.2,1,0,1),'#d4cebc',x+Math.cos(r)*L/2,1,z-Math.sin(r)*L/2,{sway:0}),P(blob(1.2,1,0,1),'#d4cebc',x-Math.cos(r)*L/2,1,z+Math.sin(r)*L/2,{sway:0})])],
  glowshroom:(t,v)=>[[0,0,7.5,6],[6,3,4,3.6],[-5,4,5.5,4]].flatMap(([x,z,h,r],i)=>[P(trunkGeo(1.7*r/6+.4,1.1*r/6+.3,h,{bark:0,bend:.8,seed:i+v,flare:.3}),'#e8e4d0',x,0,z,{sway:0}),P(capGeo(r,r*.75,i+v),i===1?t.flower[v]:t.glow,x,h,z,{glow:true,sway:0})]),
  column:(t,v)=>{const h=v===2?40:v===1?28:18,p=[P(cyl(8,8.6,4,14),'#b8b09c',0,2,0,{sway:0})];for(let i=0;i<Math.round(h/9);i++)p.push(P(cyl(5.9,6.1,8.4,12),i%2?'#b0a48a':'#a69a80',Math.sin(i*5+v)*.5,8+i*8.8,Math.cos(i*3+v)*.5,{ry:i*.4,sway:0}));
    p.push(v===2?P(cyl(8.4,6.4,4,14),'#c8c0ac',0,h+6,0,{sway:0}):P(rockGeo(5.8,v,.22),'#b0a48a',0,h+3,0,{sy:.5,sway:0}),P(cyl(5,5.4,8,12),'#a69a80',13,4,7,{rz:Math.PI/2,ry:.7,sway:0}),P(blob(4.6,v,.2,1),t.shrub[v],-5,2,5,{sy:.6,sway:.1}));return p},
  rubble:(t,v)=>[0,1,2,3,4].map(i=>P(rockGeo(5-i*.7,i+v*5,.24),['#928e80','#b0a48a','#7a7684'][(v+i)%3],Math.cos(i*2.4)*i*3.2,1,Math.sin(i*2.4)*i*2.6,{sy:.75,ry:i+v,sway:0,moss:mossOf(t)})),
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
  shore:(t,v)=>{const lava=t.tree==='spire',C=lava?['#3b3350','#4a3a48','#2a2438']:['#8d8a84','#a29d90','#77747c'],n=6;return Array.from({length:n},(_,i)=>{const r=3.9+1.7*hs(i,v+2);return P(rockGeo(r,i+v*6,.15,1),C[(i+v)%3],-17+i*6.9+hs(v,i),2.2,hs(i+3,v)*2.4-1.2,{sy:.95,sx:1.05,ry:i,sway:0,lit:.08*(hs(i,v)-.5),moss:lava?null:mossOf(t,.45)})}).concat(lava?[]:[P(blob(3.4,v,.2,1),t.grass[v],-6+v*7,1.6,-4,{sy:.6,sway:.2}),...bladesAt(t,v,4,4,8,1.7,10-v*9,-5)])}
};
/* a spread of leaves that covers the hills on leafy stages, in the trees' own colours */
// Phase 10: lumps of fewer facets under a coat of leaves (lighter to draw than the old ragged tufts, and leafier)
EXTRAS.bush=(t,v)=>[[13,0,4,0],[9,-11,2,5],[9.5,10,2,-6],[7.5,6,2,11]].flatMap(([r,x,y,z],i)=>[P(blob(r,v*7+i,.17,1),t.canopy[(v+i)%3],x,y,z,{sy:.6,sway:.14,round:1,lit:-.12}),...leaves(i?12:22,r,x,y,z,t.canopy,v*3+i,{flat:.62,size:r*.3,sway:.2,low:-.1})]);
/* broken rock for the hills of rocky stages, in that hill's own stone (t.crag: [light, dark]) */
EXTRAS.crag=(t,v)=>{const c=t.crag||['#8a8678','#5c584e'];return[[12,0,5,0,1.15],[8.5,-11,3,6,.9],[9,10,2,-7,1],[5.5,6,2,12,.8],[4.5,-6,2,-12,.9]].slice(v===1?1:0).map(([r,x,y,z,sy],i)=>P(rockGeo(r*(.86+.24*hs(i,v)),v*9+i,.26),new Color(c[0]).lerp(new Color(c[1]),(i*.37+v*.2)%1),x,y,z,{sy,ry:hs(v,i)*3,rz:(hs(i+4,v)-.5)*.5,sway:0,moss:mossOf(t,.7)}))};
/* a tile (40 × 40) of worn paving: rounded flagstones in the stage's stone, with grass in the joints */
EXTRAS.cobble=(t,v)=>{const p=[],g=new Color(t.gnd).lerp(new Color('#9a958a'),.62);for(let j=0;j<4;j++)for(let i=0;i<4;i++){const a=hs(i+v*5,j),b=hs(j+3,i+v),x=-15+i*10+(j%2?1.6:-1.6)+(a-.5)*1.4,z=-15+j*10+(b-.5)*1.4;p.push(P(blob(5.1+a*.7,i*4+j+v*16,.07,1),g,x,.1,z,{sy:.24,sx:.96+.1*b,sway:0,lit:(a-.5)*.2}))}
  return p.concat(v===1?[]:bladesAt(t,v,4,1.5,3.4,1.2,v?5:-5,v?-5:5))};
/* a bridge tile (40 × 40): five rounded planks across the way it runs (along x), on two beams */
EXTRAS.deck=(t,v)=>[-13,13].map(z=>P(cyl(2,2,40,7),WOOD_D,0,.4,z,{rz:Math.PI/2,sway:0})).concat([0,1,2,3,4].map(i=>{const g=new CylinderGeometry(3.7,3.7,40.6+hs(i,v)*1.6,8,1);g.scale(1,1,.36);return P(g,[WOOD,WOOD_L,'#b48a58','#9a7044'][(i+v*2)%4],-16+i*8,2.5+hs(v,i)*.5,0,{rx:Math.PI/2,ry:0,sway:0})}));
/* On the bed of the clear water (GRAPHIC_UP_PLAN Phase 7), in the stage's own bed colours (t.bed, from river.js): round stones half sunk
   in the sand, and a clump of water weed whose ribbons sway */
EXTRAS.bedstone=(t,v)=>{const c=(t.bed&&t.bed.peb)||['#a29d90','#8d8a84','#77747c'];return[0,1,2].slice(0,v===2?2:3).map(i=>{const a=i*2.3+v,r=[5,3.4,2.6][i]*(.8+.4*hs(i,v));
  return P(rockGeo(r,i+v*7,.18,1),c[(i+v)%3],Math.cos(a)*i*5,r*.15,Math.sin(a)*i*4,{sy:.55,ry:i+v,sway:0,lit:.06*(hs(v,i)-.5)})})};
EXTRAS.weed=(t,v)=>{const c=(t.bed&&t.bed.weed)||'#4c7a36',n=5+v;return Array.from({length:n},(_,i)=>{const a=i*2.39996+v,q=3.6*Math.sqrt((i+.5)/n),h=7+6*hs(i,v);
  return P(box(1.5,h,.35),i%2?c:mixc(c,'#b8d070',.3),Math.cos(a)*q,h/2,Math.sin(a)*q,{ry:a,rz:(hs(v,i)-.5)*.5,short:true,sway:.7})})};
/* Z-230: the green plants of the dark stages' river banks, in the bank's own colours whatever the stage's are (banks.js) */
const bankTh=t=>{const K=BANK_LOOK[t.tree]||BANK_LOOK.thorn;return Object.assign({},t,{grass:[K.col[0],K.col[1],K.col[2]],canopy:[K.col[0],K.col[1],K.col[2]],shrub:[K.col[2],K.col[0],K.col[2]],flower:K.flower})};
/* Z-231: roots that arch out of the ground in the Midnight Warrens */
EXTRAS.rootarch=(t,v)=>[[17,3.1,0,0],[10,2.1,5,9],[8,1.7,-7,-8]].slice(0,v===1?2:3).flatMap(([r,w,x,z],i)=>[P(new TorusGeometry(r,w,7,16,Math.PI),t.trunk,x,-1,z,{sy:.85+.2*hs(v,i),ry:i*1.9+v,sway:0,moss:mossOf(t,.9)})]);
EXTRAS.bankgrass=(t,v)=>SMALL.grass(bankTh(t),v);EXTRAS.bankfern=(t,v)=>SMALL.fern(bankTh(t),v);EXTRAS.bankflower=(t,v)=>SMALL.flower(bankTh(t),v);
EXTRAS.bankmoss=(t,v)=>{const b=bankTh(t);return[[5.5,0,0],[4,6,2.5],[3.4,-4.5,4]].map(([r,x,z],i)=>P(blob(r,v*5+i,.2,1),b.grass[(i+v)%2?2:0],x,.3,z,{sy:.42,sway:0,round:1}))};
/* The kit helpers, for the whole bridges of bridges.js (Phase 6) */
export {P as kitPart,merge as kitMerge,cyl as kitCyl,box as kitBox,blob as kitBlob};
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
const THIN=new Set(['bankgrass','bankfern','bankflower','bankmoss','grass','flower','fern','mush','lily','rock','cobble','reed','shore','leafpile','bones','bedstone','weed','bigleaf','roots','vscree','vsedge','vheath']);
/* Far cards (GRAPHIC_UP_PLAN Phase 2, 2026-12-17): past lod.card a tree is a flat picture of itself that turns to face the camera.
   CARD.make(b) is set by the world (world.js), which has the renderer to draw the pictures: it gets a kind's full shape (b.ims) and
   returns an instanced card mesh, or null. Without it (the node checks, and before the world is up) trees stay shapes. */
export const CARD={make:null,kinds:new Set(['tree'])};
const CELL=320,EDGE=205;// EDGE: how far outside the view a piece is still kept (its crown and its shadow reach in)
export function createScatter(th,items,mats,{small=new Set(['grass','flower','lily']),tint=.1,crowns=false}={}){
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
    // where the crown is, as wide as it is high up: a camera inside it does not draw it
    if(crowns&&(b.kind==='tree'||b.kind==='bush'||b.kind==='shrub')){const a=geos[0][0].attributes.position.array;let z1=0;for(let i=2;i<a.length;i+=3)z1=Math.max(z1,a[i]);b.cr=new Float32Array(20);for(let i=0;i<a.length;i+=3){const k=Math.max(0,Math.min(19,a[i+2]/z1*20|0));b.cr[k]=Math.max(b.cr[k],Math.hypot(a[i],a[i+1]))}b.top=z1}
    b.list=null;b.ims=geos.map(([geo,mat])=>{const im=new InstancedMesh(geo,mat,n);im.castShadow=mat===mats.solid&&!small.has(b.kind);im.receiveShadow=mat===mats.solid;if(!XR_BIG.has(b.kind))im.renderOrder=6;im.frustumCulled=false;im.count=0;im.name=b.kind+':'+b.v;im.setColorAt(0,tmpC.set('#fff'));tris+=b.inn*geo.attributes.position.count/3;g.add(im);return im})}
  let seen=0;
  // the simple shapes of one kind, its own instanced copies; a shadow pass draws only the first userData.cast of them
  const simple=(b,q,solid)=>{const was=QL,n=b.xy.length/2;QL=q;try{const parts=b.build();return[[merge(parts.filter(p=>!p.glow)),solid],[merge(parts.filter(p=>p.glow)),mats.glow]].filter(x=>x[0]).map(([geo,mat])=>{const im=new InstancedMesh(geo,mat,n),o=b.ims[0];im.name=o.name+':'+q;im.castShadow=q<2&&mat===mats.solid&&!small.has(b.kind);im.receiveShadow=mat===solid&&q<2;im.renderOrder=o.renderOrder;im.frustumCulled=false;im.count=0;im.visible=false;im.setColorAt(0,tmpC.set('#fff'));
      if(q<2){im.onBeforeShadow=()=>{im.count=im.userData.cast||0};im.onAfterShadow=()=>{im.count=im.userData.all||0}}g.add(im);return im})}finally{QL=was}};
  const fill=(ims,k)=>{const [a]=ims,M=a.instanceMatrix.array,C=a.instanceColor.array;for(const im of ims){if(im!==a){im.instanceMatrix.array.set(M.subarray(0,k*16));im.instanceColor.array.set(C.subarray(0,k*3))}im.count=k;im.visible=k>0;if(!k)continue;
      for(const [t,w] of [[im.instanceMatrix,16],[im.instanceColor,3]]){t.clearUpdateRanges();t.addUpdateRange(0,k*w);t.needsUpdate=true}}};
  const late=[],hid=[],inCrown=(b,i,x,y,z)=>{const M=b.mat,o=i*16,d=Math.hypot(M[o+12]-x,M[o+13]-y),s=Math.hypot(M[o],M[o+1]);if(d>60*s+8)return false;const h=(z-M[o+14])/s/b.top*20;return h>-1&&h<21&&d<b.cr[Math.max(0,Math.min(19,h|0))]*s+5};
  // which crowns the eye is in, as a number that changes when that changes (world.js refreshes the list then)
  g.userData.crowns=crowns?(x,y,z)=>{let n=0;for(const b of buckets.values())if(b.cr){const c0=Math.floor((x-70)/CELL),c1=Math.floor((x+70)/CELL),e0=Math.floor((y-70)/CELL),e1=Math.floor((y+70)/CELL);for(let c=0;c<b.from.length-1;c++){const X=Math.floor(b.at[c*2]/CELL),Y=Math.floor(b.at[c*2+1]/CELL);if(X<c0||X>c1||Y<e0||Y>e1)continue;for(let j=b.from[c];j<b.from[c+1];j++)if(inCrown(b,b.ord[j],x,y,z))n=(n*31+b.ord[j]+7)%1e9}}return n}:null;
  g.userData.update=(inView,lod)=>{seen=0;let made=0,todo=false;const past=!!lod;if(ql)lod=null;for(const b of buckets.values()){const n=b.xy.length/2,[a]=b.ims,M=a.instanceMatrix.array,C=a.instanceColor.array;let k=0,f=0,z=0,cd=0;
      // lod.skip: kinds another piece draws in this view (third person's grass field, grass.js)
      if(lod&&lod.skip&&lod.skip.has(b.kind)){for(const l of [b.ims,b.far,b.dim,b.card&&[b.card]])if(l)fill(l,0);continue}
      if(lod&&(!b.far||!b.dim&&!b.r)){if(made<5){if(!b.far)b.far=simple(b,1,mats.solid);else b.dim=simple(b,2,mats.still||mats.solid);made++;if(!b.dim&&!b.r)todo=true}else todo=true}
      else if(lod&&lod.card&&b.card===undefined&&CARD.make&&CARD.kinds.has(b.kind)){if(made<5){made++;const cm=CARD.make(b,n);b.card=cm||null;if(cm){cm.count=0;cm.visible=false;cm.frustumCulled=false;cm.renderOrder=b.ims[0].renderOrder;cm.setColorAt(0,tmpC.set('#fff'));g.add(cm)}}else todo=true}
      const D=lod&&lod.card&&b.card?b.card:null,DM=D&&D.instanceMatrix.array,DC=D&&D.instanceColor.array,F=lod&&b.far?b.far[0]:null,FM=F&&F.instanceMatrix.array,FC=F&&F.instanceColor.array,Z=lod&&lod.dim&&b.dim?b.dim[0]:null,ZM=Z&&Z.instanceMatrix.array,ZC=Z&&Z.instanceColor.array,X=b.mat,K=b.col,put=(A,B,i,j)=>{i*=16;j*=16;for(let q=0;q<16;q++)A[j+q]=X[i+q];i=i/16*3;j=j/16*3;B[j]=K[i];B[j+1]=K[i+1];B[j+2]=K[i+2]};late.length=hid.length=0;
      const one=(i,x,y)=>{if(lod){const d=Math.sqrt((x-lod.x)*(x-lod.x)+(y-lod.y)*(y-lod.y));if(b.r&&d>lod.thin[0]&&b.r[i]<(d-lod.thin[0])/(lod.thin[1]-lod.thin[0]))return;
          if(D&&d>lod.card){put(DM,DC,i,cd++);return}
          if(Z&&d>lod.dim){put(ZM,ZC,i,z++);return}
          if(F&&d>lod.near){if((x-lod.sx)*(x-lod.sx)+(y-lod.sy)*(y-lod.sy)<lod.sr*lod.sr)put(FM,FC,i,f++);else late.push(i);return}}
        if(b.cr&&lod&&lod.ez!==undefined&&inCrown(b,i,lod.x,lod.y,lod.ez)){hid.push(i);return}
        put(M,C,i,k++)};
      if(lod&&lod.tx){const {x:ex,y:ey,fx,fy,rx,ry,tx,max}=lod,R=CELL*.7072+EDGE,S=R*Math.sqrt(1+tx*tx);
        for(let c=0;c<b.from.length-1;c++){const dx=b.at[c*2]-ex,dy=b.at[c*2+1]-ey,w=dx*fx+dy*fy;if(w<-R||w>max+R||Math.abs(dx*rx+dy*ry)-w*tx>S)continue;
          for(let j=b.from[c];j<b.from[c+1];j++){const i=b.ord[j],x=b.xy[i*2],y=b.xy[i*2+1],ux=x-ex,uy=y-ey,v=ux*fx+uy*fy;if(v<4||v>max+EDGE||Math.abs(ux*rx+uy*ry)>v*tx+EDGE)continue;one(i,x,y)}}}
      else for(let i=0,e=past?n:b.inn;i<e;i++){const x=b.xy[i*2],y=b.xy[i*2+1];if(inView(x,y))one(i,x,y)}
      // a crown the eye is in keeps its shadow
      if(b.cr){const all=k;for(const i of hid)put(M,C,i,k++);fill(b.ims,k);for(const im of b.ims){im.userData.cast=k;im.userData.all=all;im.count=all;if(!im.userData.cr){im.userData.cr=1;im.onBeforeShadow=()=>{im.count=im.userData.cast};im.onAfterShadow=()=>{im.count=im.userData.all}}im.visible=k>0}k=all}
      else fill(b.ims,k);seen+=k;if(b.dim){fill(b.dim,z);seen+=z}if(b.card){fill([b.card],cd);seen+=cd}
      if(b.far){const cast=f;if(F)for(const i of late)put(FM,FC,i,f++);fill(b.far,f);for(const im of b.far){im.userData.cast=cast;im.userData.all=f}seen+=f}}
    return todo};
  g.userData.glows=glows;g.userData.count=count;
  // for checks: where every piece of one kind stands, [x,y,variant]
  g.userData.where=k=>{const out=[];for(const b of buckets.values())if(b.kind===k)for(let i=0;i<b.xy.length;i+=2)if(!(b.list&&b.list[i/2]&&b.list[i/2].out))out.push([b.xy[i],b.xy[i+1],b.v]);return out};g.userData.tris=tris;g.userData.info=()=>({items:count,drawn:seen});
  g.userData.dispose=()=>{for(const b of buckets.values()){for(const im of b.ims.concat(b.far||[],b.dim||[])){im.geometry.dispose();im.dispose()}if(b.card){b.card.geometry.dispose();if(b.card.userData.dispose)b.card.userData.dispose();b.card.dispose()}}};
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
/* Phase 10 (2026-12-17): besides its own extras, every stage has ferns, big-leaf plants and mossy rocks, by its tree kind. Big-leaf plants
   grow only beside water or at the foot of a hill; ferns mostly there. */
export const MORE_EXTRAS={oak:[['bigleaf',60],['fern',30],['rock',16]],pine:[['fern',60],['rock',30],['bigleaf',10]],willow:[['bigleaf',50],['fern',24]],dead:[['rock',22],['fern',8]],
  shroom:[['bigleaf',30],['fern',20]],cypress:[['bigleaf',16],['fern',16],['rock',10]],maple:[['fern',30],['bigleaf',16],['rock',16]],root:[['rootarch',26],['fern',40],['bigleaf',20]],thorn:[['rock',16]],spire:[['rock',10]]};
export function scatterExtras(th,st,avoid=[]){
  const out=[],{map,ground,MW,MH,T}=st,N=MW*MH;
  const water=i=>ground&&(ground[i]===3);
  const clear=(x,y)=>avoid.every(a=>Math.hypot(a.x-x,a.y-y)>a.r);
  const edge=i=>[i-1,i+1,i-MW,i+MW].some(j=>j>=0&&j<N&&(map[j]||water(j)));
  th.extras.concat(MORE_EXTRAS[th.tree]||[]).forEach(([kind,count],k)=>{
    const wet=kind==='reed'||kind==='lily';let placed=0;
    for(let tries=0;tries<count*30&&placed<count;tries++){
      const i=Math.floor(hash(tries,k,MW)*N),tx=i%MW,ty=(i/MW)|0;
      if(map[i])continue;
      if(wet){if(kind==='lily'?!water(i):!(water(i)||[i-1,i+1,i-MW,i+MW].some(j=>j>=0&&j<N&&water(j))))continue}
      else if(water(i)||(ground&&(ground[i]===2||ground[i]===4||ground[i]>=5)))continue;
      if(kind==='bigleaf'&&!edge(i)||kind==='fern'&&!edge(i)&&hash(tx,ty,k+17)<.6)continue;
      const x=(tx+.2+hash(tx,ty,k+11)*.6)*T,y=(ty+.2+hash(tx,ty,k+13)*.6)*T;if(!clear(x,y))continue;
      out.push({t:kind,x,y,v:Math.floor(hash(tx,ty,k)*3)});placed++}
  });
  return out;
}

/* Shape helpers, reusable for other low-poly models */
export {P,merge,cyl,cone,ico,box,hash,hs};
