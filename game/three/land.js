/* The voxel view's landscape (owner request 2026-12-02: less boxy, on every stage). Characters stay voxel; the land is
   rounded: one ground picture painted with curved paths and shores, the solid tiles as one rolling surface (leafy banks or
   weathered rock, per stage), and instanced plants, rocks, cobbles, bridges and water borders.
   Drawing only: the map and its collisions are the game's own, so walls still stand exactly where they block. */
import {scatterExtras,createScatter,waterBorders,setKitDetail} from './vegetation.js';
import {landMaterial} from './weather.js';
import {Group,Mesh,PlaneGeometry,BufferGeometry,Float32BufferAttribute,Uint32BufferAttribute,MeshLambertMaterial,MeshBasicMaterial,CanvasTexture,LinearFilter,LinearMipmapLinearFilter,NoColorSpace,Color} from '../vendor/three.module.js';

const hash=(x,y)=>{let h=Math.imul(x|0,374761393)+Math.imul(y|0,668265263)|0;h=Math.imul(h^h>>>13,1274126177);return((h^h>>>16)>>>0)/4294967296};
/* smooth noise from a table, 0 to 1; repeats every 256 cells */
const NT=new Float32Array(65536);for(let i=0;i<65536;i++)NT[i]=hash(i&255,(i>>8)+911);
export function noise(x,y){const xi=Math.floor(x),yi=Math.floor(y);let fx=x-xi,fy=y-yi;fx=fx*fx*(3-2*fx);fy=fy*fy*(3-2*fy);const a=xi&255,b=(xi+1)&255,c=(yi&255)<<8,d=((yi+1)&255)<<8,p=NT[c+a],q=NT[d+a];return(p+(NT[c+b]-p)*fx)*(1-fy)+(q+(NT[d+b]-q)*fx)*fy}
/* rounded lumps, like the tops of bushes or worn boulders: 0 at the seams, 1 at the crowns */
export function lumps(x,y,s){const X=x/s,Y=y/s,xi=Math.floor(X),yi=Math.floor(Y);let m=9;for(let j=-1;j<=1;j++)for(let i=-1;i<=1;i++){const cx=xi+i,cy=yi+j,dx=cx+.15+.7*hash(cx,cy)-X,dy=cy+.15+.7*hash(cx+77,cy-31)-Y,d=dx*dx+dy*dy;if(d<m)m=d}return Math.sqrt(Math.max(0,1-m*.95))}
const smooth=(a,b,x)=>{const t=Math.max(0,Math.min(1,(x-a)/(b-a)));return t*t*(3-2*t)};
const C=h=>{const c=new Color(h);return[c.r,c.g,c.b]},mix=(a,b,k)=>[a[0]+(b[0]-a[0])*k,a[1]+(b[1]-a[1])*k,a[2]+(b[2]-a[2])*k];

/* How each stage's solid ground looks: h height, lump size and how much it rises, rough (how broken the rock is), side
   colours from the foot up, leaf: the top is covered in the stage's leaves (else rock with a little moss), dot: what grows
   or breaks out along the rim, [kit, chance per tile] */
export const WALL_LOOK={
  oak:{h:25,lump:24,up:11,rough:2,side:['#6b5238','#8a6a46'],leaf:1,dot:[['shrub',.22],['flower',.12]]},
  pine:{h:26,lump:20,up:12,rough:3,side:['#4c4a3e','#6a6854'],leaf:1,dot:[['shrub',.2],['fern',.2]]},
  willow:{h:23,lump:26,up:8,rough:2,side:['#3e3022','#5a4630'],leaf:1,dot:[['reed',.2],['shrub',.14]]},
  dead:{h:23,lump:30,up:7,rough:7,side:['#4a4654','#6e6a78'],top:['#7a7686','#5c5868'],moss:.25,dot:[['bones',.04],['rock',.14]]},
  shroom:{h:20,lump:28,up:8,rough:3,side:['#4a3a2a','#6a563c'],top:['#7a7038','#5f6a34'],moss:.5,dot:[['glowshroom',.2],['mush',.16]]},
  cypress:{h:21,lump:34,up:5,rough:8,side:['#7a7466','#a49c88'],top:['#aaa290','#8a8474'],moss:.45,dot:[['rubble',.16],['ivy',.2]]},
  maple:{h:25,lump:23,up:11,rough:3,side:['#5c3c26','#8a5a34'],leaf:1,dot:[['leafpile',.16],['shrub',.16]]},
  root:{h:24,lump:26,up:8,rough:6,side:['#221d30','#3b3350'],top:['#37304a','#274648'],moss:.3,dot:[['crystal',.1],['fern',.12]]},
  thorn:{h:22,lump:24,up:8,rough:8,side:['#241e34','#3a2f5a'],top:['#45386a','#2e264a'],moss:.2,dot:[['thornbush',.2]]},
  spire:{h:24,lump:22,up:9,rough:10,side:['#15111e','#2a2438'],top:['#2e273e','#1a1626'],moss:0,dot:[['spike',.16],['lava',.07]]}
};
/* Shape of the solid land: how much of it there is at a point (0 open ground, 1 deep inside), and its height */
export function landShape(st,th,k3=1){
  const {map,MW,MH,T}=st,L=WALL_LOOK[th.tree]||WALL_LOOK.oak,at=(x,y)=>x<0||y<0||x>=MW||y>=MH||map[y*MW+x]?1:0;
  const mass=(x,y)=>{const X=x/T-.5,Y=y/T-.5,xi=Math.floor(X),yi=Math.floor(Y),fx=X-xi,fy=Y-yi;return(at(xi,yi)*(1-fx)+at(xi+1,yi)*fx)*(1-fy)+(at(xi,yi+1)*(1-fx)+at(xi+1,yi+1)*fx)*fy};
  const height=(x,y,m=mass(x,y))=>{if(m<.3)return-3;const n=noise(x*.06,y*.06),e=m+(n-.5)*.1,k=smooth(.36,.56,e),top=smooth(.44,.72,e);
    return-3+k3*((L.h+3)*k+top*L.up*lumps(x,y,L.lump)+(noise(x*.11+40,y*.11)-.5)*L.rough*k+(m>.9?noise(x*.02,y*.02)*5:0))};
  return{mass,height,L,k3}}

/* The picture's alpha marks paths and paving (196), where snow lies thinner; the ground itself is always solid. */
/* Ground picture: for every dot the four nearest tiles vote (with a little noise), which turns tile corners into curves */
export const GROUND_DOTS=16;
function groundPicture(st,th,light,shape){
  const {map,ground,MW,MH,T}=st,P=light?10:GROUND_DOTS,cw=MW*P,ch=MH*P,cv=document.createElement('canvas');cv.width=cw;cv.height=ch;
  const g=cv.getContext('2d'),img=g.createImageData(cw,ch),d=img.data,cls=new Uint8Array(MW*MH);for(let i=0;i<cls.length;i++)cls[i]=st.bld&&st.bld[i]?7:map[i]?0:ground?(ground[i]===4?3:ground[i]):0;
  // the stage's own 2D ground art gives the colours: the average of each kind of ground, and the art itself for streets and floors
  const src=st.chunks.map(c=>({c,w:c.canvas.width,h:c.canvas.height,d:c.canvas.getContext('2d').getImageData(0,0,c.canvas.width,c.canvas.height).data,s:c.canvas.width/((c.tx1-c.tx0)*T)}));
  const art=(x,y)=>{const tx=x/T,ty=y/T;for(const o of src)if(tx>=o.c.tx0&&tx<o.c.tx1&&ty>=o.c.ty0&&ty<o.c.ty1){const i=(Math.min(o.h-1,Math.floor((y-o.c.ty0*T)*o.s))*o.w+Math.min(o.w-1,Math.floor((x-o.c.tx0*T)*o.s)))*4;return[o.d[i]/255,o.d[i+1]/255,o.d[i+2]/255]}return[.4,.45,.35]};
  const sum={};for(let i=0,s=0;i<cls.length;i+=7){if(map[i])continue;const k=cls[i],q=sum[k]||(sum[k]=[0,0,0,0]);if(q[3]>900)continue;for(let a=0;a<3;a++){const c=art((i%MW+.2+.6*hash(i,a))*T,((i/MW|0)+.2+.6*hash(a,i))*T);q[0]+=c[0];q[1]+=c[1];q[2]+=c[2];q[3]++}}
  const avg=(k,f)=>{const q=sum[k];return q&&q[3]?[q[0]/q[3],q[1]/q[3],q[2]/q[3]]:f},G0=avg(0,C(th.gnd)),D0=avg(1,mix(C(th.gnd),C('#8a6a46'),.5)),S0=avg(2,C('#a89a7c')),G1=mix(G0,C(th.grass[1]),.34),G2=mix(G0,C(th.grass[2]),.24),G3=mix(G0,C(th.grass[0]),.4).map(v=>v*.84),
    lava=th.tree==='spire',BANK=lava?C('#241a22'):mix(C(th.gnd),C('#4e3c28'),.6),SAND=lava?C('#3a2a30'):mix(D0,C('#c8b48a'),.45),D1=D0.map(v=>v*.8),D2=mix(D0,C('#d8c8a0'),.28),BED=C(th.water.deep).map(v=>v*.7),SJ=S0.map(v=>v*.66);
  const w=new Float32Array(8);
  for(let py=0;py<ch;py++){const Y=(py+.5)/P-.5,yi=Math.floor(Y),fy=Y-yi,y0=Math.max(0,yi),y1=Math.min(MH-1,yi+1),wy=(py+.5)/P*T;
    for(let px=0;px<cw;px++){const X=(px+.5)/P-.5,xi=Math.floor(X),fx=X-xi,x0=Math.max(0,xi),x1=Math.min(MW-1,xi+1),wx=(px+.5)/P*T;
      const i00=y0*MW+x0,i10=y0*MW+x1,i01=y1*MW+x0,i11=y1*MW+x1,a=cls[i00],b=cls[i10],c=cls[i01],e=cls[i11];let k=a,edge=1,wet=a===3?1:0;
      const n1=noise(wx*.045,wy*.045),n2=noise(wx*.13+31,wy*.13+9);
      if(a!==b||a!==c||a!==e){w.fill(0);w[a]+=(1-fx)*(1-fy);w[b]+=fx*(1-fy);w[c]+=(1-fx)*fy;w[e]+=fx*fy;wet=w[3];let m=-9,s=-9;for(let q=0;q<8;q++){if(!w[q])continue;const z=w[q]+(q===3?0:(noise(wx*.07+q*37,wy*.07)-.5)*.3);if(z>m){s=m;m=z;k=q}else if(z>s)s=z}edge=m-s}
      let r;
      if(k===0){const big=noise(wx*.011+5,wy*.011);r=mix(G0,G1,smooth(.35,.8,n1));r=mix(r,G3,smooth(.52,.85,big)*.6);r=mix(r,G2,smooth(.62,.9,n2)*.7);const f=.95+.1*n2;r=[r[0]*f,r[1]*f,r[2]*f]}
      else if(k===1){r=mix(D0,D1,smooth(.4,.85,n1)*.7);r=mix(r,D2,smooth(.55,.9,n2)*.7);if(edge<.3)r=mix(r,D1,(1-edge/.3)*.45)}
      else if(k===3)r=wet<.62?mix(BANK,BED,smooth(.5,.62,wet)):BED;
      else if(k===2)r=mix(SJ,G0,smooth(.6,.85,n1)*.35);
      else{r=art(wx,wy)}
      // damp sand, then mud, towards the water
      if(k!==3&&wet>.1){const q=smooth(.14,.46,wet+(n2-.5)*.12);r=mix(r,wet>.34?BANK:SAND,q*.85)}
      // the foot of a wall is in its own soft shade
      const m=map[i00]*(1-fx)*(1-fy)+map[i10]*fx*(1-fy)+map[i01]*(1-fx)*fy+map[i11]*fx*fy,s=1-.36*smooth(.04,.45,m),o=(py*cw+px)*4;
      d[o]=r[0]*s*255;d[o+1]=r[1]*s*255;d[o+2]=r[2]*s*255;d[o+3]=k===0?255:196}}
  g.putImageData(img,0,0);return cv;
}

/* The solid land as one surface, in pieces of CHUNK units so what is off screen is skipped */
const CHUNK=640;
function landMass(st,th,light,shape,mat){
  const {MW,MH,T}=st,{mass,height,L}=shape,S=light?T/3:T/5,nx=Math.round(MW*T/S),ny=Math.round(MH*T/S),H=new Float32Array((nx+1)*(ny+1)),M=new Float32Array((nx+1)*(ny+1)),g=new Group();let quads=0;
  for(let j=0;j<=ny;j++)for(let i=0;i<=nx;i++){const x=i*S,y=j*S,m=mass(x,y),k=j*(nx+1)+i;M[k]=m;H[k]=height(x,y,m)}
  const side=L.side.map(C),leaf=th.canopy.map(C),rock=(L.top||L.side).map(C),moss=mix(C(th.grass[0]),C(th.shrub[0]),.5),n=CHUNK/S|0;
  for(let cj=0;cj<ny;cj+=n)for(let ci=0;ci<nx;ci+=n){const pos=[],nor=[],col=[],idx=[],id=new Map();
    const vert=(i,j)=>{const k=j*(nx+1)+i;let v=id.get(k);if(v!==undefined)return v;v=pos.length/3;id.set(k,v);const x=i*S,y=j*S,h=H[k],hx=(H[Math.min(nx,i+1)+j*(nx+1)]-H[Math.max(0,i-1)+j*(nx+1)])/(2*S),hy=(H[i+Math.min(ny,j+1)*(nx+1)]-H[i+Math.max(0,j-1)*(nx+1)])/(2*S),l=Math.hypot(hx,hy,1);
      pos.push(x,y,h);nor.push(-hx/l,-hy/l,1/l);
      const u=Math.max(0,Math.min(1,h/shape.k3/(L.h+L.up*.5))),steep=1-1/l,q=noise(x*.05+9,y*.05),q2=noise(x*.17,y*.17+60),cr=lumps(x,y,L.lump);let c;
      const strata=.5+.5*Math.sin(h/shape.k3*.75+q*5),sd=mix(side[0],side[1],Math.min(1,u*.75+strata*.3));
      if(L.leaf){const lf=mix(leaf[(hash(Math.floor(x/L.lump),Math.floor(y/L.lump))*3)|0],leaf[0],.45);c=mix(sd,lf.map(v=>v*(.66+.42*cr+.16*(q2-.5))),smooth(.34,.62,u+(q2-.5)*.3))}
      else{const rk=mix(rock[0],rock[1],smooth(.3,.7,q)).map(v=>v*(.76+.3*cr+.2*(q2-.5)));c=mix(sd,rk,smooth(.5,.85,u-steep*.25+.12));if(L.moss)c=mix(c,moss,L.moss*smooth(.45,.8,q2*.5+q*.5+.1-steep*.3)*(u>.3?1:.4))}
      // corner shading, baked: creases between lumps and the foot of banks are darker, crests a touch lighter (A4)
      const H2=(a,b)=>H[Math.max(0,Math.min(ny,j+b))*(nx+1)+Math.max(0,Math.min(nx,i+a))],av=(H2(-2,0)+H2(2,0)+H2(0,-2)+H2(0,2)+H2(-2,-2)+H2(2,2)+H2(-2,2)+H2(2,-2))/8,cv=Math.max(-1,Math.min(1,(av-h)/(5*shape.k3)));
      const ao=(.7+.3*smooth(0,.35,u))*(cv>0?1-.32*cv:1-.08*cv);col.push(c[0]*ao,c[1]*ao,c[2]*ao);return v};
    for(let j=cj;j<Math.min(ny,cj+n);j++)for(let i=ci;i<Math.min(nx,ci+n);i++){const k=j*(nx+1)+i;if(M[k]<.3&&M[k+1]<.3&&M[k+nx+1]<.3&&M[k+nx+2]<.3)continue;const a=vert(i,j),b=vert(i+1,j),c=vert(i+1,j+1),e=vert(i,j+1);idx.push(a,c,b,a,e,c);quads++}
    if(!idx.length)continue;const geo=new BufferGeometry();geo.setAttribute('position',new Float32BufferAttribute(pos,3));geo.setAttribute('normal',new Float32BufferAttribute(nor,3));geo.setAttribute('color',new Float32BufferAttribute(col,3));geo.setIndex(new Uint32BufferAttribute(idx,1));
    geo.computeBoundingSphere();geo.boundingSphere.radius+=60;const m=new Mesh(geo,mat);m.castShadow=true;m.receiveShadow=true;g.add(m)}
  g.userData.quads=quads;g.userData.dispose=()=>g.children.forEach(m=>m.geometry.dispose());return g}

/* High tide (stages with islands): clear shallow water over everything but the islands, paving and bridges */
function tidePlane(st){const {map,ground,isle,MW,MH,T}=st;if(!isle)return null;const cv=document.createElement('canvas');cv.width=MW;cv.height=MH;const g=cv.getContext('2d'),d=g.createImageData(MW,MH);for(let i=0;i<MW*MH;i++){const on=!isle[i]&&ground[i]!==2&&ground[i]!==4&&ground[i]!==3;d.data[i*4]=78;d.data[i*4+1]=142;d.data[i*4+2]=172;d.data[i*4+3]=on||map[i]?255:0}g.putImageData(d,0,0);
  const tex=new CanvasTexture(cv);tex.magFilter=tex.minFilter=LinearFilter;tex.generateMipmaps=false;tex.colorSpace=NoColorSpace;const mat=new MeshLambertMaterial({map:tex,transparent:true,opacity:0,depthWrite:false}),geo=new PlaneGeometry(MW*T,MH*T).scale(1,-1,1),m=new Mesh(geo,mat);m.position.set(MW*T/2,MH*T/2,1.4);m.visible=false;m.receiveShadow=true;
  m.userData.set=k=>{m.visible=k>.02;mat.opacity=.62*k;m.position.z=.8+1.2*k};m.userData.dispose=()=>{tex.dispose();mat.dispose();geo.dispose()};return m}

/* Everything that stands on the land: the map's own plants, the stage's scattered scenery, water borders, bridges,
   cobbles, tufts of grass, pebbles and fallen logs */
function landItems(st,th,light,shape){
  const {map,MW,MH,T}=st,gnd=st.ground||[],out=[],open=(x,y)=>x>=0&&y>=0&&x<MW&&y<MH&&!map[y*MW+x],kind=(x,y)=>open(x,y)?gnd[y*MW+x]||0:-1,G=(st.avoid||[]),clear=(x,y)=>G.every(a=>Math.hypot(a.x-x,a.y-y)>a.r*.8);
  const z=(x,y)=>{const h=shape.height(x,y);return h>1?h-1.5:0},put=(t,x,y,v,o)=>out.push(Object.assign({t,x,y,v,z:z(x,y)},o));
  for(const p of st.props)if(p.t!=='lamp')put(p.t,p.x,p.y,p.v);
  for(const e of scatterExtras(th,st,G))put(e.t,e.x,e.y,e.v);
  for(const b of waterBorders(st))out.push(b);
  for(let ty=0;ty<MH;ty++)for(let tx=0;tx<MW;tx++){const h=hash(tx*7,ty*13),h2=hash(ty*5+3,tx*11),x0=tx*T,y0=ty*T,v=(h2*3)|0;
    if(map[ty*MW+tx]){// along the rim of the solid land: bushes, rocks, crystals
      if(shape.L.leaf&&h<(light?.12:.86))put('bush',x0+T*(.3+.4*h2),y0+T*(.3+.4*hash(tx,ty+9)),v,{sc:.8+.45*h2});
      if(!shape.L.leaf&&h<(light?.1:.5))put('crag',x0+T*(.3+.4*h2),y0+T*(.3+.4*hash(tx,ty+9)),v,{sc:.7+.6*hash(tx+5,ty)});
      if(light&&h>.5)continue;if(!(open(tx+1,ty)||open(tx-1,ty)||open(tx,ty+1)||open(tx,ty-1)))continue;let c=h;for(const [t,q] of shape.L.dot){if(c<q){put(t,x0+T*(.3+.4*h2),y0+T*(.3+.4*hash(tx,ty)),v,{sc:.7+.4*h2});break}c-=q}continue}
    const gt=gnd[ty*MW+tx]||0;
    if(gt===0){if(light)continue;const n=1+(h*3|0);for(let k=0;k<n;k++){const a=hash(tx*31+k,ty*17-k),b=hash(ty*29+k,tx*19+k);if(noise((x0+a*T)*.011+5,(y0+b*T)*.011)<.34&&k)continue;put('grass',x0+a*T,y0+b*T,(a*97|0)%3,{sc:.5+.45*b,z:0})}
      if(h2>.965)put('flower',x0+T*.5,y0+T*.4,v,{sc:.8,z:0});if(h<.008&&clear(x0,y0))put('log',x0+T/2,y0+T/2,v,{z:0})}
    else if(gt===1){if(light)continue;if(h<.3)put('rock',x0+T*(.15+.7*h2),y0+T*(.15+.7*hash(tx+3,ty)),v,{sc:.14+.16*h2,z:0});
      // grass leans over the edge of the path
      for(const [dx,dy] of [[1,0],[-1,0],[0,1],[0,-1]])if(kind(tx+dx,ty+dy)===0&&hash(tx*3+dx,ty*3+dy)<.7)put('grass',x0+T*(.5+dx*.47+(dy?hash(tx,ty+dx)-.5:0)),y0+T*(.5+dy*.47+(dx?hash(ty,tx+dy)-.5:0)),v,{sc:.55+.3*h2,z:0})}
    else if(gt===2){put('cobble',x0+T/2,y0+T/2,v,{z:0,sc:T/40,rot:((h*4)|0)*Math.PI/2})}}
  return out}

/* light: fewer pieces, for phones; pixel: the Pixel 3D view, whose camera lets a hill hide what is behind it, so hills are lower */
export function buildLand(st,th,light=false,pixel=false){
  // story houses block like walls but stand on flat ground: their tiles are no hill (the house itself is a picture)
  if(st.bld&&st.bld.some(v=>v))st=Object.assign({},st,{map:st.map.map((v,i)=>v&&!st.bld[i]?1:0)});
  const {MW,MH,T}=st,root=new Group(),shape=landShape(st,th,pixel?.66:1);setKitDetail(light);
  const tex=new CanvasTexture(groundPicture(st,th,light,shape));tex.magFilter=LinearFilter;tex.minFilter=LinearMipmapLinearFilter;tex.anisotropy=4;tex.colorSpace=NoColorSpace;
  const gm=landMaterial(new MeshLambertMaterial({map:tex}),{ground:true}),gg=new PlaneGeometry(MW*T,MH*T).scale(1,-1,1),ground=new Mesh(gg,gm);ground.position.set(MW*T/2,MH*T/2,0);ground.receiveShadow=true;root.add(ground);
  // beyond the map: the same solid land colour, so the edge of the world is not a hard line
  const em=new MeshBasicMaterial({color:new Color((WALL_LOOK[th.tree]||WALL_LOOK.oak).side[0]).multiplyScalar(.34)}),eg=new PlaneGeometry(MW*T*3,MH*T*3).scale(1,-1,1),edge=new Mesh(eg,em);edge.position.set(MW*T/2,MH*T/2,-4);root.add(edge);
  const wm=landMaterial(new MeshLambertMaterial({vertexColors:true}),{fade:true,grain:true}),land=landMass(st,th,light,shape,wm);root.add(land);
  const solid=landMaterial(new MeshLambertMaterial({vertexColors:true}),{sway:true,fade:true}),glow=landMaterial(new MeshBasicMaterial({vertexColors:true}),{sway:true,fade:true,lit:false});
  const items=createScatter(Object.assign({},th,{crag:shape.L.top||shape.L.side}),landItems(st,th,light,shape),{solid,glow},{small:new Set(['grass','flower','lily','cobble','deck'])});root.add(items);setKitDetail(false);
  const tide=tidePlane(st);if(tide)root.add(tide);root.userData.tide=k=>{if(tide)tide.userData.set(k)};root.userData.pixel=!!pixel;root.userData.light=!!light;root.userData.blocks=items.userData.count+land.userData.quads;root.userData.glows=items.userData.glows;root.userData.info=items.userData.info;root.userData.update=items.userData.update;
  root.userData.dispose=()=>{land.userData.dispose();items.userData.dispose();if(tide)tide.userData.dispose();for(const o of [gg,gm,tex,eg,em,wm,solid,glow])o.dispose()};
  return root}
