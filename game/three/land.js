/* The voxel view's landscape (owner request 2026-12-02: less boxy, on every stage). Characters stay voxel; the land is
   rounded: one ground picture painted with curved paths and shores, the solid tiles as one rolling surface (leafy banks or
   weathered rock, per stage), and instanced plants, rocks, cobbles, bridges and water borders.
   Drawing only: the map and its collisions are the game's own, so walls still stand exactly where they block. */
import {scatterExtras,createScatter,waterBorders,setKitDetail} from './vegetation.js';
import {landMaterial,GROUND} from './weather.js';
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
  const avg=(k,f)=>{const q=sum[k];return q&&q[3]?[q[0]/q[3],q[1]/q[3],q[2]/q[3]]:f},G0=avg(0,C(th.gnd)),D0=avg(1,mix(C(th.gnd),C('#8a6a46'),.5)),S0=avg(2,C('#a89a7c')),G1=G0.map(v=>Math.min(1,v*1.08)),G2=mix(G0,D0,.28),G3=G0.map(v=>v*.84),// the ground keeps its own colour: grass tufts are lighter, trees darker (2026-12-08)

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
  g.putImageData(img,0,0);cv.mean=G0;return cv;
}

/* The solid land as one surface, in pieces of CHUNK units so what is off screen is skipped */
const CHUNK=640;
/* Gentle hills and hollows on the open ground, and basins for the water (owner, 2026-12-08: "hills 20%, depressed lands
   20% ... 20% means elevated or depressed, so it does not make significant changes for the current landscape layout"; "for
   pool or current waters in game, make it 20% depressed by default, for all the stages"). About a fifth of the open ground
   rises and a fifth sinks, by about a fifth of a cliff's height, with small rolls everywhere between; the water lies a
   fifth of a cliff below the ground, in basins with banks. Paving, houses, bridges' ends and the foot of cliffs stay level.
   Drawing only: the map, paths and water are the game's own, so nothing moves and the rules never see it.
   Returns {z(x,y) the ground, stand(x,y) where feet go, wet(x,y), water (the surface's height), H, nx, ny, sx, sy}. */
export const RELIEF={hill:.2,hollow:.2,water:.2,share:.2,scale:420};
export function groundField(st,th,shape,light){
  const {map,ground,MW,MH,T}=st,bld=st.bld,k3=shape.k3,Lh=shape.L.h,nx=Math.ceil(MW*(light?1.5:3)),ny=Math.ceil(MH*(light?1.5:3)),sx=MW*T/nx,sy=MH*T/ny;
  const WZ=-RELIEF.water*Lh*k3,HILL=RELIEF.hill*Lh*k3,HOL=RELIEF.hollow*Lh*k3,BED=WZ-4*k3,N=MW*MH;
  const Wm=new Uint8Array(N),Bm=new Uint8Array(N),Fm=new Uint8Array(N);
  for(let i=0;i<N;i++){if(map[i])continue;const g=ground?ground[i]:0;Wm[i]=g===3||g===4?1:0;Bm[i]=g===4?1:0;Fm[i]=g===2||(bld&&bld[i])?1:0}
  const bil=(A,x,y)=>{const X=x/T-.5,Y=y/T-.5,xi=Math.floor(X),yi=Math.floor(Y),fx=X-xi,fy=Y-yi,g=(i,j)=>i<0||j<0||i>=MW||j>=MH?0:A[j*MW+i];return(g(xi,yi)*(1-fx)+g(xi+1,yi)*fx)*(1-fy)+(g(xi,yi+1)*(1-fx)+g(xi+1,yi+1)*fx)*fy};
  const tile=(A,x,y)=>{const i=x/T|0,j=y/T|0;return i>=0&&j>=0&&i<MW&&j<MH&&A[j*MW+i]===1};
  // where the rises and dips go: big soft noise, cut so about a fifth of the open ground is above hi and a fifth below lo
  const S=RELIEF.scale,big=(x,y)=>noise(x/S+13.7,y/S+5.1)*.62+noise(x/(S*.45)+3.3,y/(S*.45)+71.9)*.38,vals=[];
  for(let k=0;k<4000;k++){const i=Math.floor(hash(k,77)*N);if(!map[i]&&!Wm[i])vals.push(big((i%MW+.5)*T,((i/MW|0)+.5)*T))}vals.sort((a,b)=>a-b);
  const lo=vals.length?vals[Math.floor(vals.length*RELIEF.share)]:.4,hi=vals.length?vals[Math.floor(vals.length*(1-RELIEF.share))]:.6;
  const at=(x,y)=>{const m=shape.mass(x,y),wf=bil(Wm,x,y),ff=bil(Fm,x,y),n=big(x,y);
    let r=HILL*smooth(hi-.012,hi+.045,n)-HOL*smooth(lo+.012,lo-.045,n)+(noise(x/95+8,y/95+2)-.5)*1.8*k3;
    r*=(1-smooth(.04,.3,m))*(1-smooth(0,.3,wf))*(1-smooth(.1,.45,ff));
    let b=0;if(wf>.12){b=wf<.42?(WZ+.4)*smooth(.12,.42,wf):wf<.58?WZ+.4-.8*(wf-.42)/.16:WZ-.4+(BED-WZ+.4)*smooth(.58,.85,wf);
      // the land at a bridge's end stays level with the deck
      if(!tile(Wm,x,y)){const bf=bil(Bm,x,y);if(bf>.04)b*=1-smooth(.04,.3,bf)}}
    return r+b};
  const H=new Float32Array((nx+1)*(ny+1));for(let j=0;j<=ny;j++)for(let i=0;i<=nx;i++)H[j*(nx+1)+i]=at(i*sx,j*sy);
  const z=(x,y)=>{const X=Math.max(0,Math.min(nx-1e-6,x/sx)),Y=Math.max(0,Math.min(ny-1e-6,y/sy)),i=Math.floor(X),j=Math.floor(Y),fx=X-i,fy=Y-j,k=j*(nx+1)+i;
    return(H[k]*(1-fx)+H[k+1]*fx)*(1-fy)+(H[k+nx+1]*(1-fx)+H[k+nx+2]*fx)*fy};
  const wet=(x,y)=>tile(Wm,x,y)&&!tile(Bm,x,y);
  return{z,wet,stand:(x,y)=>tile(Bm,x,y)?0:wet(x,y)?WZ:z(x,y),water:WZ,H,nx,ny,sx,sy,lo,hi}}
/* The ground as a mesh that follows the field: the ground picture stretched over it, normals from its slope. Quads deep
   inside the solid land (always covered by it) are left out. */
function groundMesh(st,f,shape,mat){const {MW,MH,T}=st,{H,nx,ny,sx,sy}=f,pos=new Float32Array((nx+1)*(ny+1)*3),nor=new Float32Array(pos.length),uv=new Float32Array((nx+1)*(ny+1)*2),idx=[];
  for(let j=0;j<=ny;j++)for(let i=0;i<=nx;i++){const k=j*(nx+1)+i,h=H[k],hx=(H[j*(nx+1)+Math.min(nx,i+1)]-H[j*(nx+1)+Math.max(0,i-1)])/(2*sx),hy=(H[Math.min(ny,j+1)*(nx+1)+i]-H[Math.max(0,j-1)*(nx+1)+i])/(2*sy),SH=3.2,l=Math.hypot(hx*SH,hy*SH,1);
    // shaded as if three times as steep (a map's hill shading), so a gentle rise still reads from the camera
    pos.set([i*sx,j*sy,h],k*3);nor.set([-hx*SH/l,-hy*SH/l,1/l],k*3);uv.set([i/nx,1-j/ny],k*2)}
  const deep=(i,j)=>shape.mass(i*sx,j*sy)>.92;
  for(let j=0;j<ny;j++)for(let i=0;i<nx;i++){if(deep(i,j)&&deep(i+1,j)&&deep(i,j+1)&&deep(i+1,j+1))continue;const a=j*(nx+1)+i,b=a+nx+1,c=b+1,d=a+1;idx.push(a,b,d,b,c,d)}
  const g=new BufferGeometry();g.setAttribute('position',new Float32BufferAttribute(pos,3));g.setAttribute('normal',new Float32BufferAttribute(nor,3));g.setAttribute('uv',new Float32BufferAttribute(uv,2));g.setIndex(new Uint32BufferAttribute(idx,1));g.computeBoundingSphere();
  // drawn after the player's see-through outline (voxel.js XRAY_MAT, render order 5), so standing down a bank or in water
  // does not count as being hidden; trees and cliffs still do
  const m=new Mesh(g,mat);m.receiveShadow=true;m.renderOrder=6;
  // the same corners, every third one, for the land past the map's edge: a ninth of the triangles (made when it is first wanted)
  m.userData.coarse=()=>{const ix=[],K=3;for(let j=0;j<ny;j+=K)for(let i=0;i<nx;i+=K){const i1=Math.min(nx,i+K),j1=Math.min(ny,j+K);if(deep(i,j)&&deep(i1,j)&&deep(i,j1)&&deep(i1,j1)&&deep((i+i1)/2,(j+j1)/2))continue;const w=nx+1,a=j*w+i,b=j1*w+i,c=j1*w+i1,d=j*w+i1;ix.push(a,b,d,b,c,d)}
    const q=new BufferGeometry();for(const k of ['position','normal','uv'])q.setAttribute(k,g.attributes[k]);q.setIndex(new Uint32BufferAttribute(ix,1));q.boundingSphere=g.boundingSphere;return q};return m}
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
  const {map,MW,MH,T}=st,gnd=st.ground||[],out=[],open=(x,y)=>x>=0&&y>=0&&x<MW&&y<MH&&!map[y*MW+x],kind=(x,y)=>open(x,y)?gnd[y*MW+x]||0:-1,G=(st.avoid||[]),clear=(x,y)=>G.every(a=>Math.hypot(a.x-x,a.y-y)>a.r*.8),inBox=(x,y)=>G.some(a=>a.w&&Math.abs(x-a.x)<a.w&&Math.abs(y-a.y)<a.h);
  const gf=shape.field,WZ=gf?gf.water:0,gz=gf?gf.z:()=>0,z=(x,y)=>{const h=shape.height(x,y);return h>1?h-1.5:gz(x,y)},put=(t,x,y,v,o)=>out.push(Object.assign({t,x,y,v,z:t==='lily'?WZ+.3:t==='reed'?Math.max(gz(x,y),WZ-2.5):z(x,y)},o));
  // trees: 5 or 6 kinds a stage (th.trees, weighted), in stands of one kind with others mixed in, the way woods grow
  const TK=th.trees||[[th.tree,1]],TW=TK.reduce((a,b)=>a+b[1],0),kindAt=(x,y)=>{let u=(noise(x/260+31,y/260+7)*.7+hash(x|0,y|0)*.3)*TW*.999;for(const [k,w] of TK){if((u-=w)<0)return k}return TK[0][0]};
  for(const p of st.props)if(p.t!=='lamp')put(p.t,p.x,p.y,p.v,p.t==='tree'?{k:kindAt(p.x,p.y)}:undefined);
  for(const e of scatterExtras(th,st,G))put(e.t,e.x,e.y,e.v);
  // shore stones sit at the water's edge, down the bank; bridges and their rails stay at the deck
  for(const b of waterBorders(st)){if(b.t==='shore')b.z=Math.max(WZ-.4,gz(b.x,b.y));out.push(b)}
  for(let ty=0;ty<MH;ty++)for(let tx=0;tx<MW;tx++){const h=hash(tx*7,ty*13),h2=hash(ty*5+3,tx*11),x0=tx*T,y0=ty*T,v=(h2*3)|0;
    if(map[ty*MW+tx]){// along the rim of the solid land: bushes, rocks, crystals
      if(shape.L.leaf&&h<(light?.12:.86))put('bush',x0+T*(.3+.4*h2),y0+T*(.3+.4*hash(tx,ty+9)),v,{sc:.8+.45*h2});
      if(!shape.L.leaf&&h<(light?.1:.5))put('crag',x0+T*(.3+.4*h2),y0+T*(.3+.4*hash(tx,ty+9)),v,{sc:.7+.6*hash(tx+5,ty)});
      if(light&&h>.5)continue;if(!(open(tx+1,ty)||open(tx-1,ty)||open(tx,ty+1)||open(tx,ty-1)))continue;let c=h;for(const [t,q] of shape.L.dot){if(c<q){put(t,x0+T*(.3+.4*h2),y0+T*(.3+.4*hash(tx,ty)),v,{sc:.7+.4*h2});break}c-=q}continue}
    // nothing grows or lies on the haven castle's floor (its outline comes in avoid as w,h)
    if(inBox(x0+T/2,y0+T/2))continue;
    const gt=gnd[ty*MW+tx]||0;
    if(gt===0){if(light)continue;const n=1+(h*3|0);for(let k=0;k<n;k++){const a=hash(tx*31+k,ty*17-k),b=hash(ty*29+k,tx*19+k);if(noise((x0+a*T)*.011+5,(y0+b*T)*.011)<.34&&k)continue;put('grass',x0+a*T,y0+b*T,(a*97|0)%3,{sc:.5+.45*b})}
      if(h2>.965)put('flower',x0+T*.5,y0+T*.4,v,{sc:.8});if(h<.008&&clear(x0,y0))put('log',x0+T/2,y0+T/2,v)}
    else if(gt===1){if(light)continue;if(h<.3)put('rock',x0+T*(.15+.7*h2),y0+T*(.15+.7*hash(tx+3,ty)),v,{sc:.14+.16*h2});
      // grass leans over the edge of the path
      for(const [dx,dy] of [[1,0],[-1,0],[0,1],[0,-1]])if(kind(tx+dx,ty+dy)===0&&hash(tx*3+dx,ty*3+dy)<.7)put('grass',x0+T*(.5+dx*.47+(dy?hash(tx,ty+dx)-.5:0)),y0+T*(.5+dy*.47+(dx?hash(ty,tx+dy)-.5:0)),v,{sc:.55+.3*h2})}
    else if(gt===2){put('cobble',x0+T/2,y0+T/2,v,{sc:T/40,rot:((h*4)|0)*Math.PI/2})}}
  return declutter(out,th)}
/* Each plant gets its own room (owner, 2026-12-08: "make a clear distinction between trees, lands, grass, mix it up but
   don't overlap"). The map puts trees, bushes and grass tile by tile, so crowns ran into each other and grass grew through
   trunks and rocks. Big things are placed first and anything that would run into one already placed is left out: trees keep
   most of a crown's width apart, bushes and rocks stay off trunks and each other, and grass, ferns and flowers keep out from
   under the thick of a crown and off bushes and rocks. Drawing only: the rules never read these. r: the footprint radius. */
const TREE_R={oak:22,pine:18,willow:24,dead:17,shroom:24,cypress:12,maple:22,root:22,thorn:16,spire:15,birch:14,bloom:20,poplar:11,sapling:10,fir:14,twist:20,mangrove:21,stalk:13,crystal:15,ashen:15};
const FOOT={shrub:11,bush:12,thicket:15,crag:12,rock:7,thornbush:10,stone:8,stump:8,mound:12,flowerbed:9,fernbed:12,leafpile:10,column:9,rubble:9,ivy:8,
  glowshroom:6,crystal:7,burrow:10,voidpool:13,lava:13,spike:7,bones:7,web:9,gear:7,mush:5,fern:6,flower:5,grass:4,ruin:12};
const KEEP=new Set(['deck','rail','shore','cobble','log','reed','lily']),SMALLP=new Set(['grass','fern','flower','mush']);
export const LAND_ROOM={tree:.8,bush:.85,small:.9,under:.6};
export function declutter(items,th){const CELL=48,grid=new Map(),out=[],rad=p=>p.t==='tree'?(TREE_R[p.k]||TREE_R[th.tree]||20)*(p.sc||1):(FOOT[p.t]||7)*(p.sc&&p.t!=='grass'?Math.max(.6,p.sc):1);
  const rank=p=>p.t==='tree'?0:SMALLP.has(p.t)?2:1,list=items.filter(p=>!KEEP.has(p.t)).map(p=>({p,r:rad(p),k:rank(p)})).sort((a,b)=>a.k-b.k||b.r-a.r);
  const near=(x,y,f)=>{const i0=Math.floor((x-90)/CELL),i1=Math.floor((x+90)/CELL),j0=Math.floor((y-90)/CELL),j1=Math.floor((y+90)/CELL);for(let i=i0;i<=i1;i++)for(let j=j0;j<=j1;j++){const l=grid.get(i+','+j);if(l)for(const o of l)if(f(o))return true}return false};
  for(const q of list){const {p,r,k}=q,x=p.x,y=p.y;
    const hit=near(x,y,o=>{const d=Math.hypot(o.p.x-x,o.p.y-y);
      if(k===0)return o.k===0&&d<(r+o.r)*LAND_ROOM.tree;// trees keep most of a crown apart
      if(k===1)return d<(o.k===0?o.r*LAND_ROOM.under+r*.5:(r+o.r)*LAND_ROOM.bush);// bushes and rocks: off trunks and each other
      return d<(o.k===0?o.r*LAND_ROOM.under:o.k===1?(r+o.r)*LAND_ROOM.small:(r+o.r)*.5)});// grass, ferns, flowers: out from under crowns, off bushes
    if(hit)continue;q.x=x;const key=Math.floor(x/CELL)+','+Math.floor(y/CELL);let l=grid.get(key);if(!l)grid.set(key,l=[]);l.push(q);out.push(p)}
  for(const p of items)if(KEEP.has(p.t))out.push(p);return out}

/* The land past the map's edge, for the third-person view: which of its eight neighbours lie where, and the big plants and rocks on them, mirrored
   from the map's own out to BEYOND units past the edge (out: 1, so the other views, which never look there, pass them over: vegetation.js) */
const PAST=[[-1,-1],[0,-1],[1,-1],[-1,0],[1,0],[-1,1],[0,1],[1,1]];
export const BEYOND=2800;
export function beyond(items,W,H){const out=[];for(const p of items){if(p.t!=='tree'&&p.t!=='log'&&(KEEP.has(p.t)||SMALLP.has(p.t)||(FOOT[p.t]||0)<10))continue;
    for(const [i,j] of PAST){const x=i<0?-p.x:i>0?W*2-p.x:p.x,y=j<0?-p.y:j>0?H*2-p.y:p.y;if(Math.hypot(Math.max(-x,0,x-W),Math.max(-y,0,y-H))<BEYOND)out.push(Object.assign({},p,{x,y,out:1}))}}
  return out}
/* light: fewer pieces, for phones; pixel: the Pixel 3D view, whose camera lets a hill hide what is behind it, so hills are lower */
export function buildLand(st,th,light=false,pixel=false){
  // story houses block like walls but stand on flat ground: their tiles are no hill (the house itself is a picture)
  if(st.bld&&st.bld.some(v=>v))st=Object.assign({},st,{map:st.map.map((v,i)=>v&&!st.bld[i]?1:0)});
  const {MW,MH,T}=st,root=new Group(),shape=landShape(st,th,pixel?.66:1);setKitDetail(light);shape.field=groundField(st,th,shape,light);
  Object.assign(GROUND,{z:shape.field.z,stand:shape.field.stand,water:shape.field.water,wet:shape.field.wet});
  const pic=groundPicture(st,th,light,shape),tex=new CanvasTexture(pic);tex.magFilter=LinearFilter;tex.minFilter=LinearMipmapLinearFilter;tex.anisotropy=4;tex.colorSpace=NoColorSpace;
  const gm=landMaterial(new MeshLambertMaterial({map:tex}),{ground:true}),ground=groundMesh(st,shape.field,shape,gm),gg=ground.geometry;root.add(ground);
  // Beyond the map and under the hills the plain goes on in the stage's own ground colour, lit like the ground, so the horizon is land and a
  // hill the camera looks through has ground in it. (A line swallowed by its own comment had kept the old dark plane out since 2026-12-08.)
  // In third person only for now (2026-12-13): the other views keep their look.
  const em=new MeshLambertMaterial({color:new Color(...(pic.mean||[.3,.36,.24]).map(v=>v*.82))}),eg=new PlaneGeometry(MW*T*3,MH*T*3).scale(1,-1,1),edge=new Mesh(eg,em);edge.position.set(MW*T/2,MH*T/2,shape.field.water*2-8);// under the water's beds
  root.add(edge);edge.visible=false;
  const wm=landMaterial(new MeshLambertMaterial({vertexColors:true}),{fade:true,grain:true}),land=landMass(st,th,light,shape,wm);root.add(land);
  const solid=landMaterial(new MeshLambertMaterial({vertexColors:true}),{sway:true,fade:true}),glow=landMaterial(new MeshBasicMaterial({vertexColors:true}),{sway:true,fade:true,lit:false}),still=landMaterial(new MeshLambertMaterial({vertexColors:true}),{fade:true});// still: plants so far off that their swaying does not show
  const its=landItems(st,th,light,shape),items=createScatter(Object.assign({},th,{crag:shape.L.top||shape.L.side}),light||pixel?its:its.concat(beyond(its,MW*T,MH*T)),{solid,glow,still},{small:new Set(['grass','flower','lily','cobble','deck'])});root.add(items);setKitDetail(false);
  // Past the map's edge the land goes on as its own mirror image, so from the watchtower the world does not stop at a line (2026-12-13): the same
  // ground, hills and water drawn again the other way round (nothing new to keep in memory), and the trees and bushes of beyond() in the scatter.
  // Third person only, made the first time that view is up. C: its camera; water: the stage's water (world.js)
  let past=null;root.userData.under=(C,water)=>{edge.visible=!!C;if(!C){if(past)past.visible=false;return}
    if(!past){past=new Group();root.add(past);const low=past.userData.low=ground.userData.coarse();for(const [i,j] of PAST){const g=new Group(),X=MW*T,Y=MH*T;g.position.set(i>0?X*2:0,j>0?Y*2:0,0);g.scale.set(i?-1:1,j?-1:1,1);
      for(const m of [ground,...land.children]){const c=new Mesh(m===ground?low:m.geometry,m.material);c.receiveShadow=true;c.matrixAutoUpdate=false;g.add(c)}
      if(water){const c=new Mesh(water.geometry,water.material);c.frustumCulled=false;c.renderOrder=water.renderOrder;g.add(c);g.userData.water=c}
      g.updateMatrix();g.matrixAutoUpdate=false;g.userData.box=[i*X,j*Y,(i+1)*X,(j+1)*Y];past.add(g)}}
    past.visible=true;const ex=C.E[0],ey=C.E[1],tx=C.W/2/C.fx*1.3+.05,max=(C.maxW||2600)+60;
    for(const g of past.children){const [x0,y0,x1,y1]=g.userData.box;let on=Math.hypot(Math.max(x0-ex,0,ex-x1),Math.max(y0-ey,0,ey-y1))<max;
      if(on){let b=0,l=0,r=0;for(const [x,y] of [[x0,y0],[x1,y0],[x0,y1],[x1,y1]]){const u=(x-ex)*C.FU[0]+(y-ey)*C.FU[1],v=(x-ex)*C.R0[0]+(y-ey)*C.R0[1];if(u<0)b++;if(v<-u*tx-40)l++;if(v>u*tx+40)r++}on=b<4&&l<4&&r<4}
      g.visible=on;if(on&&g.userData.water)g.userData.water.position.z=water.position.z}};
  const tide=tidePlane(st);if(tide)root.add(tide);root.userData.tide=k=>{if(tide)tide.userData.set(k)};root.userData.pixel=!!pixel;root.userData.light=!!light;root.userData.blocks=items.userData.count+land.userData.quads;root.userData.glows=items.userData.glows;root.userData.info=items.userData.info;root.userData.update=items.userData.update;
  root.userData.ground=shape.field;root.userData.dispose=()=>{if(GROUND.z===shape.field.z)Object.assign(GROUND,{z:()=>0,stand:()=>0,water:0,wet:()=>false});land.userData.dispose();items.userData.dispose();if(tide)tide.userData.dispose();for(const o of [gg,gm,tex,eg,em,wm,solid,glow,still])o.dispose();if(past)past.userData.low.dispose()};
  return root}
