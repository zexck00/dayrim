/* The land past the map's edge (GRAPHIC_UP_PLAN Phase 12, owner 2026-12-20: "Replace it", the mirrored land). Until then the map was drawn
   eight more times round itself, mirrored, so the world did not stop at a line; from the watchtower you could see the same hills come back
   the other way round, and the waterfall's cliff again past the top edge. Now a ring of land made for it runs EDGE.D units out on every side:
   at the map's edge it starts at the map's own height and colour, then rises into rolling wooded hills that climb away from the map, so they
   close the view in front of the far ranges painted in the sky (sky.js). Past the south edge the river runs on in its own valley, straight
   out to the haze, its water the river's own (the water's map clamps at the edge, so the last row's current goes on). Third person only,
   drawing only: the rules never read it. Pure numbers in edgeLand (the tests read them), meshes in buildEdge. */
import {vlyErode} from './rich.js';
import {BufferGeometry,Float32BufferAttribute,Uint32BufferAttribute,Mesh,Group,Color} from '../vendor/three.module.js';

/* D: how far the ring reaches; S: its grid; rise: how high the hills climb by the far edge, in the stage's hill heights; blend: how far out
   the map's own edge fades into them; wood: trees' spacing; valley: the river valley's half-width past the water, near and far */
export const EDGE={D:2800,S:40,rise:[1.1,3.6],blend:420,wood:78,valley:[110,520],chunk:72};// chunk: 24 made 120 pieces, all drawn at once in third person (Phase 20); 72 makes about 20
const hash=(x,y,k=0)=>{let h=Math.imul(x|0,374761393)+Math.imul(y|0,668265263)+Math.imul(k|0,2246822519)|0;h=Math.imul(h^h>>>13,1274126177);return((h^h>>>16)>>>0)/4294967296};

/* the ring's heights and where its river runs. noise, smooth: land.js's own. surf(x,y): the map's own land at a point on its edge */
export function edgeLand(st,shape,{noise,smooth}){if(shape.ring)return shape.ring;
  const V=shape.V,{MW,MH,T,ground,map}=st,W=MW*T,H=MH*T,{D}=EDGE,k3=shape.k3||1,Lh=shape.L.h,gf=shape.field,WZ=gf?gf.water:0;
  const surf=(x,y)=>{const h=shape.height(x,y);return h>1?h:gf?gf.z(x,y):h};
  // the river where it leaves the map: runs of water along the bottom row (the locked end, open in the view's map)
  const rivers=[];if(ground){let a=-1;for(let x=0;x<=MW;x++){const w=x<MW&&!map[(MH-1)*MW+x]&&ground[(MH-1)*MW+x]===3;if(w&&a<0)a=x;if(!w&&a>=0){rivers.push({x0:a*T,x1:x*T});a=-1}}}
  const out=(x,y)=>Math.hypot(Math.max(-x,0,x-W),Math.max(-y,0,y-H));
  // rolling hills: two sizes of soft noise, lifted toward the far edge so the land climbs away from the map
  const hills=(x,y,d)=>{const n=noise(x/520+41,y/520+17)*.62+noise(x/210+7,y/210+93)*.38,r=EDGE.rise[0]+(EDGE.rise[1]-EDGE.rise[0])*smooth(0,D,d);return k3*(Lh+3)*r*(.35+.9*n)};
  const valley=(x,y,d)=>{if(y<H)return 0;let v=0;for(const r of rivers){const dx=Math.max(0,Math.abs(x-(r.x0+r.x1)/2)-(r.x1-r.x0)/2),w=EDGE.valley[0]+(EDGE.valley[1]-EDGE.valley[0])*smooth(0,D,d);v=Math.max(v,V?1-smooth(w*.42,w*.92,dx):1-smooth(0,w,dx))}return v};// Z-354: a wide floor and steep sides, as ice leaves a valley
  const inRiver=(x,y)=>y>=H&&rivers.some(r=>x>r.x0-6&&x<r.x1+6);
  const h0=(x,y)=>{const d=out(x,y),px=Math.max(1,Math.min(W-1,x)),py=Math.max(1,Math.min(H-1,y)),e=surf(px,py),k=smooth(0,EDGE.blend,d);
    let h=e+(Math.max(e,0)+hills(x,y,d)-e)*k;const v=valley(x,y,d);if(v>0){const bed=inRiver(x,y)?surf(px,H-1):Math.min(e,WZ+2*k3);h=h+(bed-h)*v}return h};
  if(!V)return{W,H,D,height:h0,out,rivers,inRiver,valley,surf,water:WZ};
  // Z-354: the new land's ring is steeper, in ledges, and rain has cut gullies into it. Not at the seam, nor in the river. Worked out once, for the mesh and for its trees
  const S=EDGE.S,nx=Math.round((W+2*D)/S)+1,ny=Math.round((H+2*D)/S)+1,A=new Float32Array(nx*ny),B=new Float32Array(nx*ny),fr=new Float32Array(nx*ny);
  for(let j=0;j<ny;j++)for(let i=0;i<nx;i++){const x=i*S-D,y=j*S-D,k=j*nx+i,d=out(x,y);if(!d)continue;const v=valley(x,y,d),free=inRiver(x,y)?0:smooth(0,260,d)*(1-.8*v),q=noise(x/300+3,y/300+71);let h=h0(x,y);B[k]=h;h*=1+.35*free*smooth(200,1400,d)*(q-.2);const t=h/46+q*2,f=Math.floor(t);h+=((f+smooth(.25,.8,t-f)-q*2)*46-h)*.55*free;A[k]=h/40;fr[k]=free}
  const W0=vlyErode(A,nx,ny,{seed:(st.stage||1)*104729+1,step:S/40,drops:nx*ny*(shape.light?.3:.8),deep:V.erode/40,free:i=>fr[i]});for(let i=0;i<A.length;i++)A[i]=A[i]*40-B[i];
  const at=(M,x,y)=>{const X=Math.max(0,Math.min(nx-1.001,(x+D)/S)),Y=Math.max(0,Math.min(ny-1.001,(y+D)/S)),i=X|0,j=Y|0,a=X-i,b=Y-j,k=j*nx+i;return(M[k]*(1-a)+M[k+1]*a)*(1-b)+(M[k+nx]*(1-a)+M[k+nx+1]*a)*b};
  return shape.ring={W,H,D,height:(x,y)=>out(x,y)?h0(x,y)+at(A,x,y):h0(x,y),out,rivers,inRiver,valley,surf,water:WZ,worn:(x,y)=>at(W0.worn,x,y)}}

/* the ring as meshes, chunked so what is out of view is not drawn, coloured like the map's edge where it meets it and like wooded hills
   farther out. grid: the land mesh's own (land.js landMass), for its colours at the edge; mean: the ground picture's average colour */
export function buildEdge(st,th,shape,{noise,smooth,grid,mean},mat){
  const E=edgeLand(st,shape,{noise,smooth}),{W,H,D,height}=E,S=EDGE.S,nx=Math.round((W+2*D)/S),ny=Math.round((H+2*D)/S),x0=-D,y0=-D,g=new Group();
  const col=new Color(),c2=new Color(),leaf=shape.L.leaf,dark=new Color((th.canopy||['#1f3e2a'])[0]),wood=new Color((th.canopy||['#2a5f38'])[1]||'#2a5f38'),
    rock=new Color(shape.V?shape.V.rock:(shape.L.top||shape.L.side||['#8a8678'])[0]),soil=new Color().setRGB(...(mean||[.3,.36,.24])),c3=new Color(shape.V?shape.V.moss:'#000'),bed=new Color(th.water&&th.water.deep||'#3d7486').multiplyScalar(.7);
  // the land mesh's own colour at a point of the map's edge, so the ring starts in the colour the map ends in
  const own=(x,y)=>{if(!grid)return null;const i=Math.max(0,Math.min(grid.nx,Math.round(x/grid.S))),j=Math.max(0,Math.min(grid.ny,Math.round(y/grid.S))),k=(j*(grid.nx+1)+i)*3,C=grid.CK;return C[k]+C[k+1]+C[k+2]>.01?c2.setRGB(C[k],C[k+1],C[k+2]):null};
  const Hs=new Float32Array((nx+1)*(ny+1));for(let j=0;j<=ny;j++)for(let i=0;i<=nx;i++)Hs[j*(nx+1)+i]=height(x0+i*S,y0+j*S);
  const inside=(i,j)=>{const x=x0+i*S,y=y0+j*S;return x>0&&x<W&&y>0&&y<H},C=EDGE.chunk;
  for(let cj=0;cj<ny;cj+=C)for(let ci=0;ci<nx;ci+=C){const pos=[],nor=[],cl=[],idx=[],id=new Map();
    const vert=(i,j)=>{const k=j*(nx+1)+i;let v=id.get(k);if(v!==undefined)return v;v=pos.length/3;id.set(k,v);const x=x0+i*S,y=y0+j*S,h=Hs[k],
        hx=(Hs[j*(nx+1)+Math.min(nx,i+1)]-Hs[j*(nx+1)+Math.max(0,i-1)])/(2*S),hy=(Hs[Math.min(ny,j+1)*(nx+1)+i]-Hs[Math.max(0,j-1)*(nx+1)+i])/(2*S),l=Math.hypot(hx,hy,1),d=E.out(x,y),steep=1-1/l;
      pos.push(x,y,h);nor.push(-hx/l,-hy/l,1/l);
      // wooded hills: the forest floor dark under the trees, lighter in the clearings, bare rock on the steep parts of the rocky stages
      const q=noise(x/160+3,y/160+11),f=smooth(.32,.6,noise(x/380+60,y/380+5));
      if(leaf)col.copy(soil).lerp(wood,.45).lerp(dark,.55*f).multiplyScalar(.86+.22*q);else col.copy(soil).lerp(rock,.35+.4*smooth(.15,.5,steep)).lerp(dark,.25*f).multiplyScalar(.84+.24*q);
      if(shape.V){const w=E.worn(x,y),l=Math.max(.02,1-steep*1.6);if(leaf)col.lerp(c3,.3*l).lerp(rock,Math.min(1,w*.55+smooth(.12,.4,steep)*.6)*Math.min(1,(shape.V.bare||1)+.15))}
      if(y>H&&E.valley(x,y,d)>.5)col.lerp(E.inRiver(x,y)?bed:soil,.6);
      const m=own(Math.max(0,Math.min(W,x)),Math.max(0,Math.min(H,y)));if(m)col.lerp(m,1-smooth(0,EDGE.blend*.7,d));
      cl.push(col.r,col.g,col.b);return v};
    for(let j=cj;j<Math.min(ny,cj+C);j++)for(let i=ci;i<Math.min(nx,ci+C);i++){if(inside(i+.5,j+.5))continue;
      const a=vert(i,j),b=vert(i+1,j),c=vert(i+1,j+1),e=vert(i,j+1);idx.push(a,c,b,a,e,c)}
    if(!idx.length)continue;const geo=new BufferGeometry();geo.setAttribute('position',new Float32BufferAttribute(pos,3));geo.setAttribute('normal',new Float32BufferAttribute(nor,3));geo.setAttribute('color',new Float32BufferAttribute(cl,3));geo.setIndex(new Uint32BufferAttribute(idx,1));geo.computeBoundingSphere();
    const m=new Mesh(geo,mat);m.receiveShadow=true;m.renderOrder=6;g.add(m)}
  g.userData.dispose=()=>g.children.forEach(m=>m.geometry.dispose());g.userData.land=E;return g}

/* trees, bushes and rocks on the ring: stands of the stage's own trees (th.trees, weighted), thick in the woods and thin in the clearings,
   none in the river valley; out:1 */
export function edgeItems(st,th,shape,{noise,smooth}){const E=edgeLand(st,shape,{noise,smooth}),{W,H,D}=E,s=shape.V?EDGE.wood*.86:EDGE.wood,out=[],TK=th.trees||[[th.tree,1]],TW=TK.reduce((a,b)=>a+b[1],0),leaf=shape.L.leaf;
  const kindAt=(x,y)=>{let u=(noise(x/260+31,y/260+7)*.7+hash(x,y,5)*.3)*TW*.999;for(const [k,w] of TK){if((u-=w)<0)return k}return TK[0][0]};
  for(let y=-D;y<H+D;y+=s)for(let x=-D;x<W+D;x+=s){const px=x+s*(.15+.7*hash(x,y,1)),py=y+s*(.15+.7*hash(x,y,2)),d=E.out(px,py);if(d<30||d>D-40)continue;
    const f=smooth(.28,.62,noise(px/380+60,py/380+5)),r=hash(x,y,3);if(E.valley(px,py,d)>.25)continue;
    const z=E.height(px,py)-1.5,v=(hash(x,y,4)*3)|0;
    if(r<(leaf?.18+.72*f:.08+.4*f))out.push({t:'tree',k:kindAt(px,py),x:px,y:py,z,v,out:1,sc:.9+.45*hash(x,y,6)});
    else if(r>.93)out.push({t:leaf?'bush':'crag',x:px,y:py,z,v,out:1,sc:.8+.5*hash(x,y,7)})}
  return out}
