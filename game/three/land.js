/* The voxel view's landscape (owner request 2026-12-02: less boxy, on every stage). Characters stay voxel; the land is
   rounded: one ground picture painted with curved paths and shores, the solid tiles as one rolling surface (leafy banks or
   weathered rock, per stage), and instanced plants, rocks, cobbles, bridges and water borders.
   Drawing only: the map and its collisions are the game's own, so walls still stand exactly where they block. */
import {scatterExtras,createScatter,waterBorders,setKitDetail,hash as vhash} from './vegetation.js';
import {landMaterial,GROUND,WXU,PLANT_THIN} from './weather.js';
import {riverLook,DEPTH,shoreDistance} from './river.js';
import {buildFish} from './fish.js';
import {buildFall,caveZone,channelAt,channelBed} from './waterfall.js';
import {fallLook} from './falls.js';
import {greenBank} from './banks.js';
import {landLook,plates} from './shapes.js';
import {buildBridges,bridgeKind,BRIDGE_DRESS} from './bridges.js';
import {buildGrass} from './grass.js';
import {buildEdge,edgeItems,edgeLand,EDGE} from './edge.js';
import {vlyOf,vlyTheme,vlyLedge,vlyMask,vlyPlants,vlyUniforms} from './rich.js';
import {Group,Mesh,PlaneGeometry,BufferGeometry,Float32BufferAttribute,Uint32BufferAttribute,MeshLambertMaterial,MeshBasicMaterial,CanvasTexture,LinearFilter,LinearMipmapLinearFilter,NoColorSpace,Color} from '../vendor/three.module.js';

const hash=(x,y)=>{let h=Math.imul(x|0,374761393)+Math.imul(y|0,668265263)|0;h=Math.imul(h^h>>>13,1274126177);return((h^h>>>16)>>>0)/4294967296};
/* smooth noise from a table, 0 to 1; repeats every 256 cells */
const NT=new Float32Array(65536);for(let i=0;i<65536;i++)NT[i]=hash(i&255,(i>>8)+911);
export function noise(x,y){const xi=Math.floor(x),yi=Math.floor(y);let fx=x-xi,fy=y-yi;fx=fx*fx*(3-2*fx);fy=fy*fy*(3-2*fy);const a=xi&255,b=(xi+1)&255,c=(yi&255)<<8,d=((yi+1)&255)<<8,p=NT[c+a],q=NT[d+a];return(p+(NT[c+b]-p)*fx)*(1-fy)+(q+(NT[d+b]-q)*fx)*fy}
/* rounded lumps, like the tops of bushes or worn boulders: 0 at the seams, 1 at the crowns */
export function lumps(x,y,s){const X=x/s,Y=y/s,xi=Math.floor(X),yi=Math.floor(Y);let m=9;for(let j=-1;j<=1;j++)for(let i=-1;i<=1;i++){const cx=xi+i,cy=yi+j,dx=cx+.15+.7*hash(cx,cy)-X,dy=cy+.15+.7*hash(cx+77,cy-31)-Y,d=dx*dx+dy*dy;if(d<m)m=d}return Math.sqrt(Math.max(0,1-m*.95))}
/* A tile mask read between tile centres, plain (bilinear) or smooth (a cubic B-spline: no creases, so a slanting edge is a curve, not
   steps; GRAPHIC_UP_PLAN Phase 5). at(i,j): the mask on a tile; X, Y: in tiles, 0 at the first tile's centre. */
const B3=t=>{const u=1-t,t2=t*t,t3=t2*t;return[u*u*u/6,(3*t3-6*t2+4)/6,(-3*t3+3*t2+3*t+1)/6,t3/6]};
export function maskSmooth(at,X,Y){const xi=Math.floor(X),yi=Math.floor(Y),wx=B3(X-xi),wy=B3(Y-yi);let s=0;for(let j=0;j<4;j++){const w=wy[j];if(!w)continue;s+=w*(wx[0]*at(xi-1,yi-1+j)+wx[1]*at(xi,yi-1+j)+wx[2]*at(xi+1,yi-1+j)+wx[3]*at(xi+2,yi-1+j))}return s}
const maskPlain=(at,X,Y)=>{const xi=Math.floor(X),yi=Math.floor(Y),fx=X-xi,fy=Y-yi;return(at(xi,yi)*(1-fx)+at(xi+1,yi)*fx)*(1-fy)+(at(xi,yi+1)*(1-fx)+at(xi+1,yi+1)*fx)*fy};
const smooth=(a,b,x)=>{const t=Math.max(0,Math.min(1,(x-a)/(b-a)));return t*t*(3-2*t)};
/* The meadow in patches (owner, 2026-12-18: "condense it in an area, and let other grass free, and then repeat it", "include dirt as
   well, earth, no green, no grass"): grass 0..1, thick in drifts about 100 across; dirt 0..1, bare earth in some of the open ground
   between them. One copy, for the ground picture, the grass of the third-person view (grass.js) and the tufts of the other views. */
export const meadowPatch=(x,y)=>{const pn=noise(x/90+3,y/90+8)*.75+noise(x/31+11,y/31+2)*.25;return{grass:smooth(.45,.58,pn),dirt:(1-smooth(.36,.44,pn))*smooth(.5,.6,noise(x/55+21,y/55+5)*.8+noise(x/19+4,y/19+13)*.2)}};
const C=h=>{const c=new Color(h);return[c.r,c.g,c.b]},mix=(a,b,k)=>[a[0]+(b[0]-a[0])*k,a[1]+(b[1]-a[1])*k,a[2]+(b[2]-a[2])*k];

/* How each stage's solid ground looks: h height, lump size and how much it rises, rough (how broken the rock is), side
   colours from the foot up, leaf: the top is covered in the stage's leaves (else rock with a little moss), dot: what grows
   or breaks out along the rim, [kit, chance per tile] */
export const WALL_LOOK={
  oak:{h:25,lump:24,up:11,rough:2,side:['#6b5238','#8a6a46'],leaf:1,dot:[['shrub',.2],['flower',.1],['fern',.08],['bigleaf',.05]]},
  pine:{h:26,lump:20,up:12,rough:3,side:['#4c4a3e','#6a6854'],leaf:1,dot:[['shrub',.2],['fern',.2]]},
  willow:{h:23,lump:26,up:8,rough:2,side:['#3e3022','#5a4630'],leaf:1,dot:[['reed',.2],['shrub',.14],['bigleaf',.08]]},
  dead:{h:23,lump:30,up:7,rough:7,side:['#4a4654','#6e6a78'],top:['#7a7686','#5c5868'],moss:.25,dot:[['bones',.04],['rock',.14]]},
  shroom:{h:20,lump:28,up:8,rough:3,side:['#4a3a2a','#6a563c'],top:['#7a7038','#5f6a34'],moss:.5,dot:[['glowshroom',.2],['mush',.16]]},
  cypress:{h:21,lump:34,up:5,rough:8,side:['#7a7466','#a49c88'],top:['#aaa290','#8a8474'],moss:.45,dot:[['rubble',.16],['ivy',.2]]},
  maple:{h:25,lump:23,up:11,rough:3,side:['#5c3c26','#8a5a34'],leaf:1,dot:[['leafpile',.16],['shrub',.16],['fern',.07]]},
  root:{h:24,lump:26,up:8,rough:6,side:['#221d30','#3b3350'],top:['#37304a','#274648'],moss:.3,dot:[['crystal',.1],['fern',.12]]},
  thorn:{h:22,lump:24,up:8,rough:8,side:['#241e34','#3a2f5a'],top:['#45386a','#2e264a'],moss:.2,dot:[['thornbush',.2]]},
  spire:{h:24,lump:22,up:9,rough:10,side:['#15111e','#2a2438'],top:['#2e273e','#1a1626'],moss:0,dot:[['spike',.16],['lava',.07]]}
};
/* How each stage's paths look (Phase 6): walk, the share of low, wet path laid
   with planks (paths in the hollows always are, where walk is above 0); needles: fallen pine needles; pave: tiles round the castle where
   the paths are paved */
export const PATH_LOOK={oak:{walk:.15},pine:{walk:.1,needles:1},willow:{walk:.6},dead:{walk:.1},shroom:{walk:.45},
  cypress:{walk:.1},maple:{walk:.15},root:{walk:.2},thorn:{walk:.15},spire:{walk:0},pave:5};
/* a path tile near the castle is paved (drawing only): within PATH_LOOK.pave tiles of its walls (st.avoid entries with w, h; soft: no building, one of the owner's pieces) */
function paved(st,tx,ty){const T=st.T,x=(tx+.5)*T,y=(ty+.5)*T,P=PATH_LOOK.pave*T;return(st.avoid||[]).some(a=>a.w&&!a.soft&&Math.abs(x-a.x)<a.w+P&&Math.abs(y-a.y)<a.h+P)}
/* Shape of the solid land: how much of it there is at a point (0 open ground, 1 deep inside), and its height.
   Phase 5 (2026-12-17): the outline is the smooth mask, so walls that run on the slant are curved slopes, not steps; a tile on its own keeps
   most of its height from the plain one (.85 of it), so nothing that blocks is drawn flat. The waterfall's cliff (st.fall, from the map,
   Phase 4) stands CLIFF.h tall with a sheer face; cliff(x,y): how much of it is there (1 in the cliff, 0 away from it), for its colours. */
export const CLIFF={h:150,side:[.7,2],foot:[2.2,3.5]};
export function landShape(st,th,k3=1){
  const {map,MW,MH,T}=st,L=WALL_LOOK[th.tree]||WALL_LOOK.oak,at=(x,y)=>x<0||y<0||x>=MW||y>=MH||map[y*MW+x]?1:0;
  const mass=(x,y)=>{const X=x/T-.5,Y=y/T-.5;return Math.max(maskSmooth(at,X,Y),.85*maskPlain(at,X,Y))};
  // Z-231: inside its rim the solid land takes its stage's own form (shapes.js); ind: how many tiles in from the edge, smoothly
  const LS=landLook(th),IN=shoreDistance(map.map?map.map(v=>v?1:0):map,MW,MH),ia=(x,y)=>IN[(y<0?0:y>=MH?MH-1:y)*MW+(x<0?0:x>=MW?MW-1:x)],HN={noise,lumps},ind=(x,y)=>Math.max(0,maskSmooth(ia,x/T-.5,y/T-.5)-1.15);
  // a Warzone arena (st.low: its middle and radius, 2026-12-25): what is solid in it stays as tall as its rim, so no ridge stands in the fight
  const A=st.low,low=A?(x,y)=>smooth(A.r+30,A.r+280,Math.hypot(x-A.x,y-A.y)):()=>1;
  const V=vlyOf(st,th,k3!==1);
  const F=st.fall,cliff=F?(x,y)=>smooth((F.cliff+CLIFF.side[1])*T,(F.cliff+CLIFF.side[0])*T,Math.abs(x-(F.x+.5)*T))*smooth((F.face+CLIFF.foot[1])*T,(F.face+CLIFF.foot[0])*T,y):null;
  // Phase 8: the stream that feeds the waterfall runs to its lip in a channel cut into the cliff's top (waterfall.js channelAt), its bed a
  // little under the water there
  const K=fallLook(th),CH=CLIFF.h*K.tall,bedZ=F?channelBed(k3,L.h,CH,K)-1.5*k3:0;
  // Z-354: the new land's walls come forward and stand back, in buttresses and corners, mostly back
  const height=(x,y,m=mass(x,y))=>{if(m<.3)return-3;if(V&&m<.97){const q=noise(x*.021+3,y*.021+8)*.6+noise(x*.06+30,y*.06)*.4;m-=Math.max(-.05,(q-.38)*.42)*(1-smooth(.75,.97,m))*low(x,y);if(m<.3)return-3}const n=noise(x*.06,y*.06),e=m+(n-.5)*.1,k=smooth(.36,.56,e),top=smooth(.44,.72,e),cf=cliff?cliff(x,y):0;
    let h=-3+k3*((L.h+3)*k+top*L.up*lumps(x,y,L.lump)+(noise(x*.11+40,y*.11)-.5)*L.rough*k+(m>.9?noise(x*.02,y*.02)*5:0)+(m>.6&&cf<1?LS.rise(x,y,ind(x,y),HN)*smooth(.6,.95,m)*(1-cf)*low(x,y)*(V?V.rise:1):0)+(cf?cf*k*CH*(.88+.24*noise(x*.03+5,y*.03)):0));if(V&&h>4){const q=low(x,y);if(q>0)h+=(vlyLedge(V,h,noise(x*.012+9,y*.012)*.8+noise(x*.05,y*.05+3)*.2)-h)*q*(cf?1-.5*cf:1)}
    if(!cf)return h;const ch=channelAt(st,x,y,K)*cf;return ch>0?Math.min(h,h+(bedZ-h)*ch):h};
  return{mass,height,L,k3,cliff,cliffH:CH,land:LS,V,low}}

/* The picture's alpha marks paths and paving (196), where snow lies thinner; the ground itself is always solid. */
/* Ground picture: for every dot the four nearest tiles vote (with a little noise), which turns tile corners into curves */
export const GROUND_DOTS=16;
function groundPicture(st,th,light,shape){
  const {map,ground,MW,MH,T}=st,P=light?10:GROUND_DOTS,cw=MW*P,ch=MH*P,cv=document.createElement('canvas');cv.width=cw;cv.height=ch;
  const g=cv.getContext('2d'),img=g.createImageData(cw,ch),d=img.data,cls=new Uint8Array(MW*MH);for(let i=0;i<cls.length;i++)cls[i]=st.bld&&st.bld[i]?7:map[i]?0:ground?(ground[i]===4?3:ground[i]===1&&paved(st,i%MW,i/MW|0)?2:ground[i]):0;
  // Phase 6: the paths as a smooth field (1 in the middle of a wide path, about .5 at its edge), for worn soft edges and two ruts along wide paths
  const PR=4,pw=MW*PR+1,ph=MH*PR+1,pf=new Float32Array(light?0:pw*ph),pat=(i,j)=>i<0||j<0||i>=MW||j>=MH?0:cls[j*MW+i]===1?1:0;
  if(!light)for(let j=0;j<ph;j++)for(let i=0;i<pw;i++)pf[j*pw+i]=maskSmooth(pat,i/PR-.5,j/PR-.5);
  const pathAt=(x,y)=>{if(light)return 0;const X=Math.max(0,Math.min(pw-1.001,x/T*PR)),Y=Math.max(0,Math.min(ph-1.001,y/T*PR)),i=X|0,j=Y|0,fx=X-i,fy=Y-j,k=j*pw+i;return(pf[k]*(1-fx)+pf[k+1]*fx)*(1-fy)+(pf[k+pw]*(1-fx)+pf[k+pw+1]*fx)*fy},
    PL=PATH_LOOK[th.tree]||PATH_LOOK.oak,NEEDLE=C('#8a5a30');
  // the stage's own 2D ground art gives the colours: the average of each kind of ground, and the art itself for streets and floors
  const src=st.chunks.map(c=>({c,w:c.canvas.width,h:c.canvas.height,d:c.canvas.getContext('2d').getImageData(0,0,c.canvas.width,c.canvas.height).data,s:c.canvas.width/((c.tx1-c.tx0)*T)}));
  const art=(x,y)=>{const tx=x/T,ty=y/T;for(const o of src)if(tx>=o.c.tx0&&tx<o.c.tx1&&ty>=o.c.ty0&&ty<o.c.ty1){const i=(Math.min(o.h-1,Math.floor((y-o.c.ty0*T)*o.s))*o.w+Math.min(o.w-1,Math.floor((x-o.c.tx0*T)*o.s)))*4;return[o.d[i]/255,o.d[i+1]/255,o.d[i+2]/255]}return[.4,.45,.35]};
  const sum={};for(let i=0,s=0;i<cls.length;i+=7){if(map[i])continue;const k=cls[i],q=sum[k]||(sum[k]=[0,0,0,0]);if(q[3]>900)continue;for(let a=0;a<3;a++){const c=art((i%MW+.2+.6*hash(i,a))*T,((i/MW|0)+.2+.6*hash(a,i))*T);q[0]+=c[0];q[1]+=c[1];q[2]+=c[2];q[3]++}}
  const avg=(k,f)=>{const q=sum[k];return q&&q[3]?[q[0]/q[3],q[1]/q[3],q[2]/q[3]]:f},G0=avg(0,C(th.gnd)),D0=avg(1,mix(C(th.gnd),C('#8a6a46'),.5)),S0=avg(2,C('#a89a7c')),G1=G0.map(v=>Math.min(1,v*1.08)),G2=mix(G0,D0,.28),G3=G0.map(v=>v*.84),// the ground keeps its own colour: grass tufts are lighter, trees darker (2026-12-08)

    ROCK=C((shape.L.top||shape.L.side)[0]).map(v=>v*.92),BARE=mix(G0,D0,.55).map(v=>Math.min(1,v*1.06)),MUD=mix(D0,C('#3a3024'),.45),gf=shape.field,HZ=RELIEF.hill*shape.L.h*shape.k3,LZ=RELIEF.hollow*shape.L.h*shape.k3,
    lava=th.tree==='spire',BANK=lava?C('#241a22'):mix(C(th.gnd),C('#4e3c28'),.6),SAND=lava?C('#3a2a30'):mix(D0,C('#c8b48a'),.45),D1=D0.map(v=>v*.8),D2=mix(D0,C('#d8c8a0'),.28),BED=C(th.water.deep).map(v=>v*.7),SJ=S0.map(v=>v*.66),
    RL=riverLook(th),EARTH=mix(D0,C('#6b4a30'),.45),BS=C(RL.sand),BS2=mix(BS,C(RL.peb[1]),.35),PEB=RL.peb.map(C),WEED=C(RL.weed);
  // Phase 8: the cave behind the waterfall (waterfall.js) has a floor of wet dark stone, and spray keeps the ledge in front of it wet
  const CZ=caveZone(st),CF=mix(ROCK,C('#2a2c2c'),.55),CF2=CF.map(v=>v*.72),LEDGE=CZ&&st.fall?{y0:CZ.yl,y1:(st.fall.face+2.2)*T,w:(st.fall.pool.a+3)*T}:null;
  // Z-230: the green banks of the dark stages' river (banks.js)
  const GB=greenBank(st,th,noise),GC=GB?GB.look.col.map(C):null;
  // Z-231: what lies on the ground in each stage (shapes.js surf): old paving in the grass, fallen leaves, heather, cracks with lava in them
  const SF=shape.land&&shape.land.surf,LEAVES=th.canopy.map(C),HEATH=mix(G0,C('#7a4a9c'),.55),HOT=C('#ff7a1e'),HOT2=C('#ffd060'),CRACK=G0.map(v=>v*.22);let hot=0;
  const lies=(r,x,y,n1,n2)=>{
    if(SF==='slabs'){const c=smooth(.52,.62,noise(x*.011+33,y*.011)+(n2-.5)*.1);if(c<=0)return r;const s=27,row=Math.floor(y/s),X=x/s+(row&1)*.5,col=Math.floor(X),fx=Math.abs(X-col-.5),fy=Math.abs(y/s-row-.5),h=hash(col+9,row);if(h<.22)return r;
      return mix(r,S0.map(v=>v*(.72+.34*hash(row,col+4)+.12*(n2-.5))),smooth(.47,.4,Math.max(fx,fy)+(n2-.5)*.05)*c*.75)}
    if(SF==='litter'){const c=smooth(.38,.62,noise(x*.009+12,y*.009)+(n1-.5)*.25);if(c<=0)return r;const a=lumps(x,y,6),h=hash(Math.floor(x/6),Math.floor(y/6));return mix(mix(r,LEAVES[1]||LEAVES[0],c*.22),(LEAVES[(h*LEAVES.length)|0]).map(v=>v*(.75+.4*n2)),smooth(.6,.8,a)*c*(h>.3?.75:0)*(shape.V&&!light?.12:1)/* the new land has single leaves of its own (rich.js) */)}
    if(SF==='heather')return mix(r,HEATH.map(v=>v*(.8+.4*n2)),smooth(.5,.7,noise(x*.014+8,y*.03)+(n2-.5)*.2)*.6);
    if(SF==='cracks'){const [,e0]=plates(x+(n1-.5)*16,y+(n2-.5)*9,118),e=e0+(n2-.5)*2,m=noise(x*.0045+60,y*.0045);if(e>14)return r;const L=smooth(.5,.62,m),W=light?3.4:2.4;
      r=mix(r,CRACK,smooth(6,2.6,e)*.9);if(L>0){r=mix(r,HOT,smooth(14,3,e)*L*.22);if(e<W&&L>.4){hot=1;r=mix(HOT,HOT2,smooth(W,.4,e))}}return r}
    return r};
  const VL=shape.V||shape.paint,VM=shape.vm,VK=shape.paint?.45:1,VC=VL?[C(shape.paint?'#a8946a':VL.scree),C(VL.needle),C(shape.paint?'#9a8256':VL.gravel),C(VL.moss)]:null;// Pixel 3D's 64 colours turn grey stones into flat blue-grey patches, so there they are warm and thin
  // Z-354: the new river on phones and in Pixel 3D, where its depth is not worked out per point: turquoise at the edge and blue in the middle are painted on the bed, by how much water lies round a tile
  const VD=VL&&(light||shape.paint)?new Float32Array(MW*MH):null,VS=VD&&C(VL.river.shoal),VB=VD&&C(VL.river.deep);if(VD)for(let y=0;y<MH;y++)for(let x=0;x<MW;x++){if(cls[y*MW+x]!==3)continue;let n=0;for(let j=-2;j<=2;j++)for(let i=-2;i<=2;i++){const X=x+i,Y=y+j;n+=X<0||Y<0||X>=MW||Y>=MH||cls[Y*MW+X]===3?1:0}VD[y*MW+x]=n/25}
  const w=new Float32Array(8),TF=VL&&VL.turf?C(VL.turf[0]):null;
  for(let py=0;py<ch;py++){const Y=(py+.5)/P-.5,yi=Math.floor(Y),fy=Y-yi,y0=Math.max(0,yi),y1=Math.min(MH-1,yi+1),wy=(py+.5)/P*T;
    for(let px=0;px<cw;px++){const X=(px+.5)/P-.5,xi=Math.floor(X),fx=X-xi,x0=Math.max(0,xi),x1=Math.min(MW-1,xi+1),wx=(px+.5)/P*T;
      const i00=y0*MW+x0,i10=y0*MW+x1,i01=y1*MW+x0,i11=y1*MW+x1,a=cls[i00],b=cls[i10],c=cls[i01],e=cls[i11];let k=a,edge=1,wet=a===3?1:0;
      hot=0;const n1=noise(wx*.045,wy*.045),n2=noise(wx*.13+31,wy*.13+9);
      if(a!==b||a!==c||a!==e){w.fill(0);w[a]+=(1-fx)*(1-fy);w[b]+=fx*(1-fy);w[c]+=(1-fx)*fy;w[e]+=fx*fy;wet=w[3];let m=-9,s=-9;for(let q=0;q<8;q++){if(!w[q])continue;const z=w[q]+(q===3?0:(noise(wx*.07+q*37,wy*.07)-.5)*.3);if(z>m){s=m;m=z;k=q}else if(z>s)s=z}edge=m-s}
      let r;
      if(k===0){const big=noise(wx*.011+5,wy*.011);r=mix(G0,G1,smooth(.35,.8,n1));r=mix(r,G3,smooth(.52,.85,big)*.6);r=mix(r,G2,smooth(.62,.9,n2)*.7);const f=.95+.1*n2;r=[r[0]*f,r[1]*f,r[2]*f];if(TF)r=mix(r,TF.map(v=>v*(.78+.4*n2)),VL.turf[1]);
        // Phase 5: the grass thins to bare earth on the tops of the hills, the hollows are damp and muddy, and here and there rock shows through
        if(gf){const up=gf.lift?gf.lift(wx,wy):0,zf=gf.z(wx,wy)-up;
          // a hill: earth and rock show through where it is steep
          if(up>3){const s=Math.hypot(gf.lift(wx+9,wy)-up,gf.lift(wx,wy+9)-up)/9,q=smooth(.34,.66,s+(n2-.5)*.3);r=mix(r,G1,.35);r=mix(r,EARTH,smooth(.4,.68,s+(n1-.5)*.25)*.55);r=mix(r,ROCK.map(v=>v*(.8+.4*n2)),q*.8)}
          r=mix(r,BARE,smooth(HZ*.35,HZ*.95,zf)*(.3+.35*n2));r=mix(r,MUD,smooth(-LZ*.35,-LZ*.95,zf)*(.25+.25*n1))}
        const ro=smooth(.7,.8,noise(wx*.017+71,wy*.017+3)+(n2-.5)*.16);if(ro>0)r=mix(r,ROCK.map(v=>v*(.82+.36*n2)),ro*.6);
        // bare earth between the grass patches, darker in spots
        if(!lava&&!light){const dt=meadowPatch(wx,wy).dirt;if(dt>0){const e=.88+.24*n2-.12*smooth(.6,.8,n1);r=mix(r,[EARTH[0]*e,EARTH[1]*e,EARTH[2]*e],dt*.9)}}
        // Z-354: needles under the trees, stones under the rock, gravel in the gullies, moss low down (rich.js)
        if(VM){const q=VM.at(wx,wy);r=mix(r,VC[3].map(v=>v*(.7+.3*n1)),q[3]*.6*smooth(.35,.6,n1));r=mix(r,VC[1].map(v=>v*(.75+.5*n2)),smooth(.2,.75,q[1]+(n2-.5)*.5)*.72);r=mix(r,VC[2].map(v=>v*(.8+.35*n2)),smooth(.25,.7,q[2]+(n2-.5)*.4)*.7*VK);r=mix(r,VC[0].map(v=>v*(.66+.45*n2)),smooth(.25,.7,q[0]+(n2-.5)*(shape.paint?1.1:.4))*.78*(shape.paint?.75:1))}
        if(SF)r=lies(r,wx,wy,n1,n2);
        // Phase 6: the path's dirt wears out into the grass beside it
        const gb=GB?GB(wx,wy):0;if(gb>0){if(gb>.15)hot=0;const q=mix(mix(GC[0],GC[1],smooth(.35,.85,n1)*.7),GC[2],smooth(.45,.75,n2)*.6),e=.82+.24*n2;r=mix(r,q.map(v=>v*e),smooth(.02,.5,gb+(n2-.5)*.35)*.94)}
        const pv=pathAt(wx,wy);if(pv>.1){if(pv>.2)hot=0;r=mix(r,D0,smooth(.14,.48,pv+(n2-.5)*.2)*.55)}}
      else if(k===1){r=mix(D0,D1,smooth(.4,.85,n1)*.7);r=mix(r,D2,smooth(.55,.9,n2)*.7);if(edge<.3)r=mix(r,D1,(1-edge/.3)*.45);
        // Phase 6: worn pale down the middle, two ruts along it where it is wide, grass creeping in at its edges, fallen needles under the pines
        if(!light){const pv=pathAt(wx,wy);r=mix(r,D2,smooth(.9,1,pv)*.3);r=mix(r,D1.map(v=>v*.78),smooth(.05,.014,Math.abs(pv-.8+(n2-.5)*.03))*.5);
          // pebbles and small stones pressed into the dirt (the owner's footbridge picture, 2026-12-17)
          const pb=lumps(wx,wy,3.6),pm=smooth(.3,.62,noise(wx*.08+17,wy*.08));if(pm>0)r=mix(r,mix(D2,ROCK,.45).map(v=>v*(.8+.4*hash((wx/3.6)|0,(wy/3.6)|0))),smooth(.8,.93,pb)*pm*.65);
          r=mix(r,G0.map(v=>v*(.9+.2*n1)),smooth(.62,.42,pv+(n1-.5)*.18)*.6);if(PL.needles)r=mix(r,NEEDLE,smooth(.5,.72,noise(wx*.35+3,wy*.35))*.35)}}
      else if(k===3){
        // Phase 7: the bed under the clear water: sand, pebbles everywhere and more in drifts, stones, dark patches of weed; mud where it meets the bank
        r=mix(BS,BS2,smooth(.3,.8,n1));
        if(!light){const pb=lumps(wx,wy,4.6),sn=lumps(wx+40,wy+17,9),pm=.35+.65*smooth(.35,.7,noise(wx*.02+3,wy*.02+8)),hc=hash(Math.floor(wx/4.6),Math.floor(wy/4.6)),hs2=hash(Math.floor(wx/9)+7,Math.floor(wy/9));
          r=mix(r,PEB[(hc*3)|0].map(v=>v*(.85+.3*n2)),smooth(.74,.9,pb)*pm*.85);
          r=mix(r,PEB[(hs2*3)|0].map(v=>v*(.8+.3*n1)),smooth(.84,.95,sn)*smooth(.45,.72,noise(wx*.03,wy*.03+40))*.9);
          r=mix(r,WEED.map(v=>v*(.75+.5*n2)),smooth(.66,.82,noise(wx*.04+90,wy*.04+20))*smooth(.45,.8,lumps(wx,wy,3.2))*.55)}
        if(VD){const q=(VD[i00]*(1-fx)+VD[i10]*fx)*(1-fy)+(VD[i01]*(1-fx)+VD[i11]*fx)*fy;r=mix(r,mix(VS,VB,smooth(.45,.95,q)),.3+.4*smooth(.35,.9,q))}
        if(wet<.62)r=mix(BANK,r,smooth(.5,.62,wet))}
      else if(k===2)r=mix(SJ,G0,smooth(.6,.85,n1)*.35);
      else{r=art(wx,wy)}
      if(CZ&&k!==3){if(CZ.in(wx,wy))r=mix(mix(CF,CF2,smooth(.35,.8,n1)),r,.12);else if(wy>LEDGE.y0&&wy<LEDGE.y1&&Math.abs(wx-CZ.cx)<LEDGE.w)r=mix(r,r.map((v,i)=>v*[.62,.68,.74][i]),.75*smooth(LEDGE.y1,LEDGE.y0+T*.4,wy))}
      // damp sand, then mud, towards the water
      if(k!==3&&wet>.1){const q=smooth(.14,.46,wet+(n2-.5)*.12),b=wet>.34?BANK:SAND;r=mix(r,GB?mix(b,GC[2],.6*GB(wx,wy)):b,q*.85)}
      // the foot of a wall is in its own soft shade; on the rocky stages stones fall from it (Phase 5); on the leafy ones the grass goes on up it
      const m=map[i00]*(1-fx)*(1-fy)+map[i10]*fx*(1-fy)+map[i01]*(1-fx)*fy+map[i11]*fx*fy,s=1-.3*smooth(.04,.45,m),o=(py*cw+px)*4;
      if(k===0&&!shape.L.leaf&&m>.08)r=mix(r,ROCK.map(v=>v*(.8+.4*n2)),smooth(.08,.4,m)*(.35+.3*n1));
      d[o]=r[0]*s*255;d[o+1]=r[1]*s*255;d[o+2]=r[2]*s*255;d[o+3]=k!==0?196:hot&&wet<=.1&&m<.08?100:255}}
  g.putImageData(img,0,0);cv.mean=G0;return cv;
}

/* the ground picture's own colour at a point, 0 to 255 each: what the owner's hill takes at its foot (pieces.js). Read in blocks, only where it is asked for */
const toneOf=(cv,W)=>{const P=cv.width/W,B=128,M=new Map();return(x,y)=>{const i=Math.max(0,Math.min(cv.width-1,Math.floor(x*P))),j=Math.max(0,Math.min(cv.height-1,Math.floor(y*P))),bi=i/B|0,bj=j/B|0,k=bj*4096+bi;let d=M.get(k);if(!d)M.set(k,d=cv.getContext('2d').getImageData(bi*B,bj*B,B,B).data);const o=((j-bj*B)*B+i-bi*B)*4;return[d[o],d[o+1],d[o+2]]}};

/* The solid land as one surface, in pieces of CHUNK units so what is off screen is skipped. Phase 20 (2026-12-20): 640 made about 70
   pieces and the third-person view drew 69 of them at once, a draw call each for no saving; 1920 makes 12 */
const CHUNK=1920;
/* Gentle hills and hollows on the open ground, and basins for the water (owner, 2026-12-08: "hills 20%, depressed lands
   20% ... 20% means elevated or depressed, so it does not make significant changes for the current landscape layout"; "for
   pool or current waters in game, make it 20% depressed by default, for all the stages"). About a fifth of the open ground
   rises and a fifth sinks, by about a fifth of a cliff's height, with small rolls everywhere between; the water lies a
   fifth of a cliff below the ground, in basins with banks. Paving, houses and bridges' ends stay level. Phase 5 (2026-12-17): a finer grid
   (RELIEF.grid points a tile, light: 1.5), the water and paving read smooth (no steps along a slanting shore), and the ground rises to meet the
   hills (RELIEF.foot of a cliff's height at their foot) so they grow out of it rather than stand on it.
   Drawing only: the map, paths and water are the game's own, so nothing moves and the rules never see it.
   Returns {z(x,y) the ground, stand(x,y) where feet go, wet(x,y), water (the surface's height), H, nx, ny, sx, sy}. */
export const RELIEF={hill:.2,hollow:.2,water:.2,share:.2,scale:420,foot:.24,grid:4};
export function groundField(st,th,shape,light){
  const {map,ground,MW,MH,T}=st,bld=st.bld,k3=shape.k3,Lh=shape.L.h,nx=Math.ceil(MW*(light?1.5:RELIEF.grid)),ny=Math.ceil(MH*(light?1.5:RELIEF.grid)),sx=MW*T/nx,sy=MH*T/ny;
  const WZ=-RELIEF.water*Lh*k3,GL=shape.land?shape.land.g:{},HILL=(GL.hill||RELIEF.hill)*Lh*k3,HOL=(GL.hollow||RELIEF.hollow)*Lh*k3,FOOT=RELIEF.foot*Lh*k3,BED=WZ-4*k3,N=MW*MH;
  const Wm=new Uint8Array(N),Bm=new Uint8Array(N),Fm=new Uint8Array(N);
  for(let i=0;i<N;i++){if(map[i])continue;const g=ground?ground[i]:0;Wm[i]=g===3||g===4?1:0;Bm[i]=g===4?1:0;Fm[i]=g===2||(bld&&bld[i])?1:0}
  // Phase 7: the clear water is shallow at its banks and deepens toward the middle (river.js DEPTH), so its bed shows as a slope
  const SD=shoreDistance(Wm,MW,MH),DR=DEPTH.reach,bedZ=(x,y,d)=>WZ-k3*(DEPTH.shelf+(DEPTH.mid-DEPTH.shelf)*smooth(DR[0],DR[1],d)+(DEPTH.deep-DEPTH.mid)*smooth(DR[2],DR[3],d)+(noise(x/70+3,y/70+9)-.5)*DEPTH.lump);
  const bil=(A,x,y)=>{const X=x/T-.5,Y=y/T-.5,xi=Math.floor(X),yi=Math.floor(Y),fx=X-xi,fy=Y-yi,g=(i,j)=>i<0||j<0||i>=MW||j>=MH?0:A[j*MW+i];return(g(xi,yi)*(1-fx)+g(xi+1,yi)*fx)*(1-fy)+(g(xi,yi+1)*(1-fx)+g(xi+1,yi+1)*fx)*fy};
  // the bridges' decks (Phase 6): flat, or rising to an arch in the middle (bridges.js); feet go there
  const BR=(st.bridges||[]).map((b,k)=>({X0:b.x0*T,X1:(b.x1+1)*T,Y0:b.y0*T,Y1:(b.y1+1)*T,A:bridgeKind(st,k).arch*k3})),
    deck=(x,y)=>{for(const b of BR)if(x>=b.X0&&x<b.X1&&y>=b.Y0&&y<b.Y1)return b.A*Math.sin(Math.PI*(x-b.X0)/(b.X1-b.X0));return 0};
  const spl=(A,x,y)=>maskSmooth((i,j)=>i<0||j<0||i>=MW||j>=MH?0:A[j*MW+i],x/T-.5,y/T-.5);
  const tile=(A,x,y)=>{const i=x/T|0,j=y/T|0;return i>=0&&j>=0&&i<MW&&j<MH&&A[j*MW+i]===1};
  // where the rises and dips go: big soft noise, cut so about a fifth of the open ground is above hi and a fifth below lo
  // Z-231: each stage rolls its own way (shapes.js): how wide, how steep, drawn out along a line, in ledges
  const S=GL.scale||RELIEF.scale,tc=Math.cos(GL.turn||0),ts=Math.sin(GL.turn||0),sk=S*(GL.stretch||1),SHR=GL.share||RELIEF.share,EG=GL.edge||.045,E0=Math.min(.012,EG*.3),
    big=(X,Y)=>{const x=(X*tc+Y*ts)/sk,y=(Y*tc-X*ts)/S;return noise(x+13.7,y+5.1)*.62+noise(x/.45+3.3,y/.45+71.9)*.38},ledge=v=>{if(!GL.step)return v;const t=v*GL.step,k=Math.floor(t);return(k+smooth(.55,1,t-k))/GL.step},vals=[];
  for(let k=0;k<4000;k++){const i=Math.floor(hash(k,77)*N);if(!map[i]&&!Wm[i])vals.push(big((i%MW+.5)*T,((i/MW|0)+.5)*T))}vals.sort((a,b)=>a-b);
  const lo=vals.length?vals[Math.floor(vals.length*SHR)]:.4,hi=vals.length?vals[Math.floor(vals.length*(1-SHR))]:.6;
  const V=shape.V;
  const at=(x,y)=>{const m=shape.mass(x,y),wf=spl(Wm,x,y),ff=spl(Fm,x,y),n=big(x,y);
    let r=HILL*ledge(smooth(hi-E0,hi+EG,n))-HOL*smooth(lo+E0,lo-EG,n)+(noise(x/95+8,y/95+2)-.5)*1.8*k3;if(V)r+=(noise(x/V.roll[0]+51,y/V.roll[0]+27)*.7+noise(x/23+5,y/23+88)*.3-.5)*V.roll[1]*shape.low(x,y);
    r=r*(1-smooth(.04,.3,m))+FOOT*smooth(.06,.42,m);
    r*=(1-smooth(0,.3,wf))*(1-smooth(.1,.45,ff));
    let b=0;if(wf>.12){b=wf<.42?(WZ+.4)*smooth(.12,.42,wf):wf<.58?WZ+.4-.8*(wf-.42)/.16:WZ-.4+(bedZ(x,y,bil(SD,x,y))-WZ+.4)*smooth(.58,.85,wf);
      // the land at a bridge's end stays level with the deck
      if(!tile(Wm,x,y)){const bf=bil(Bm,x,y);if(bf>.04)b*=1-smooth(.04,.3,bf)}}
    return r+b+(st.hills?st.hills(x,y):0)};
  const H=new Float32Array((nx+1)*(ny+1));for(let j=0;j<=ny;j++)for(let i=0;i<=nx;i++)H[j*(nx+1)+i]=at(i*sx,j*sy);
  const z=(x,y)=>{const X=Math.max(0,Math.min(nx-1e-6,x/sx)),Y=Math.max(0,Math.min(ny-1e-6,y/sy)),i=Math.floor(X),j=Math.floor(Y),fx=X-i,fy=Y-j,k=j*(nx+1)+i;
    return(H[k]*(1-fx)+H[k+1]*fx)*(1-fy)+(H[k+nx+1]*(1-fx)+H[k+nx+2]*fx)*fy};
  const wet=(x,y)=>tile(Wm,x,y)&&!tile(Bm,x,y);let bedMin=WZ;for(let i=0;i<H.length;i++)if(H[i]<bedMin)bedMin=H[i];
  return{z,wet,lift:st.hills||null,stand:(x,y)=>tile(Bm,x,y)?deck(x,y):wet(x,y)?WZ:z(x,y),deck,water:WZ,bedMin,shore:(x,y)=>bil(SD,x,y),k3,H,nx,ny,sx,sy,lo,hi}}
/* The ground as a mesh that follows the field: the ground picture stretched over it, normals from its slope. Quads deep
   inside the solid land (always covered by it) are left out. */
function groundMesh(st,f,shape,mat){const {MW,MH,T}=st,{H,nx,ny,sx,sy}=f,pos=new Float32Array((nx+1)*(ny+1)*3),nor=new Float32Array(pos.length),uv=new Float32Array((nx+1)*(ny+1)*2),idx=[];
  for(let j=0;j<=ny;j++)for(let i=0;i<=nx;i++){const k=j*(nx+1)+i,h=H[k],hx=(H[j*(nx+1)+Math.min(nx,i+1)]-H[j*(nx+1)+Math.max(0,i-1)])/(2*sx),hy=(H[Math.min(ny,j+1)*(nx+1)+i]-H[Math.max(0,j-1)*(nx+1)+i])/(2*sy),SH=3.2-1.9*smooth(.1,.32,Math.hypot(hx,hy)),l=Math.hypot(hx*SH,hy*SH,1);
    // shaded as if three times as steep (a map's hill shading), so a gentle rise still reads from the camera
    pos.set([i*sx,j*sy,h],k*3);nor.set([-hx*SH/l,-hy*SH/l,1/l],k*3);uv.set([i/nx,1-j/ny],k*2)}
  const deep=(i,j)=>shape.mass(i*sx,j*sy)>.92;
  for(let j=0;j<ny;j++)for(let i=0;i<nx;i++){if(deep(i,j)&&deep(i+1,j)&&deep(i,j+1)&&deep(i+1,j+1))continue;const a=j*(nx+1)+i,b=a+nx+1,c=b+1,d=a+1;idx.push(a,b,d,b,c,d)}
  // Z-354: under the hills the ground goes on in large quads: where a hill thins out before the lens there is ground under it, not a flat green hole with a saw's edge
  if(shape.V){const K=4,w=nx+1,D=(i,j)=>deep(Math.min(nx,i),Math.min(ny,j))&&deep(Math.min(nx,i+1),j)&&deep(i,Math.min(ny,j+1))&&deep(Math.min(nx,i+1),Math.min(ny,j+1));
    for(let j=0;j<ny;j+=K)for(let i=0;i<nx;i+=K){const i1=Math.min(nx,i+K),j1=Math.min(ny,j+K);let all=1;for(let b=j;b<j1&&all;b++)for(let a=i;a<i1;a++)if(!D(a,b)){all=0;break}
      if(all){const a=j*w+i,b=j1*w+i,c=j1*w+i1,d=j*w+i1;idx.push(a,b,d,b,c,d)}else for(let b=j;b<j1;b++)for(let a=i;a<i1;a++)if(D(a,b)){const k=b*w+a;idx.push(k,k+w,k+1,k+w,k+w+1,k+1)}}}
  const g=new BufferGeometry();g.setAttribute('position',new Float32BufferAttribute(pos,3));g.setAttribute('normal',new Float32BufferAttribute(nor,3));g.setAttribute('uv',new Float32BufferAttribute(uv,2));g.setIndex(new Uint32BufferAttribute(idx,1));g.computeBoundingSphere();
  // drawn after the player's see-through outline (voxel.js XRAY_MAT, render order 5), so standing down a bank or in water
  // does not count as being hidden; trees and cliffs still do
  const m=new Mesh(g,mat);m.receiveShadow=true;m.renderOrder=6;
  // the same corners, every third one, for the land past the map's edge: a ninth of the triangles (made when it is first wanted)
  m.userData.coarse=()=>{const ix=[],K=3;for(let j=0;j<ny;j+=K)for(let i=0;i<nx;i+=K){const i1=Math.min(nx,i+K),j1=Math.min(ny,j+K);if(deep(i,j)&&deep(i1,j)&&deep(i,j1)&&deep(i1,j1)&&deep((i+i1)/2,(j+j1)/2))continue;const w=nx+1,a=j*w+i,b=j1*w+i,c=j1*w+i1,d=j*w+i1;ix.push(a,b,d,b,c,d)}
    const q=new BufferGeometry();for(const k of ['position','normal','uv'])q.setAttribute(k,g.attributes[k]);q.setIndex(new Uint32BufferAttribute(ix,1));q.boundingSphere=g.boundingSphere;return q};return m}
function landMass(st,th,light,shape,mat){
  const {MW,MH,T}=st,{mass,height,L}=shape,S=light?T/3:T/5,nx=Math.round(MW*T/S),ny=Math.round(MH*T/S),H=new Float32Array((nx+1)*(ny+1)),M=new Float32Array((nx+1)*(ny+1)),g=new Group();let quads=0;
  // Phase 8: over the cave behind the waterfall the cliff's top goes on whole (its roof; the cave under it is waterfall.js's). R: those points
  const Z=caveZone(st),R=Z?new Uint8Array((nx+1)*(ny+1)):null,GK=new Float32Array((nx+1)*(ny+1)),CK=new Float32Array((nx+1)*(ny+1)*3);
  for(let j=0;j<=ny;j++)for(let i=0;i<=nx;i++){const x=i*S,y=j*S,m=mass(x,y),k=j*(nx+1)+i;if(Z&&Z.in(x,y)){M[k]=1;H[k]=height(x,y,1);R[k]=1}else{M[k]=m;H[k]=height(x,y,m)}}
  // a piece between the roof and open ground in front of the mouth would close it: waterfall.js draws that front instead
  const mouth=k=>{if(!R)return false;const ks=[k,k+1,k+nx+1,k+nx+2],r=ks.filter(q=>R[q]).length;return r>0&&r<4&&Z.skip((k%(nx+1)+.5)*S)&&ks.some(q=>!R[q]&&M[q]<.5)};
  const V=shape.V,VC=V?[C(V.rock),C(V.needle),C(V.moss),C(V.rock2)]:null,TF=V&&V.turf?C(V.turf[0]):null;
  const side=L.side.map(C),leaf=th.canopy.map(C),rock=(L.top||L.side).map(C),moss=mix(C(th.grass[0]),C(th.shrub[0]),.5),n=CHUNK/S|0,grass=shape.grass||null,GB=greenBank(st,th,noise),GC=GB?GB.look.col.map(C):null,
    OUT=shape.land&&shape.land.out||0,OR=L.leaf?mix(side[1],C('#8a887e'),.6):rock[0],FACE=[mix(side[0],C('#5a5850'),.6),mix(rock[1]||side[1],C('#8a877c'),.5)];
  for(let cj=0;cj<ny;cj+=n)for(let ci=0;ci<nx;ci+=n){const pos=[],nor=[],col=[],idx=[],id=new Map();
    const vert=(i,j)=>{const k=j*(nx+1)+i;let v=id.get(k);if(v!==undefined)return v;v=pos.length/3;id.set(k,v);const x=i*S,y=j*S,h=H[k],hx=(H[Math.min(nx,i+1)+j*(nx+1)]-H[Math.max(0,i-1)+j*(nx+1)])/(2*S),hy=(H[i+Math.min(ny,j+1)*(nx+1)]-H[i+Math.max(0,j-1)*(nx+1)])/(2*S),l=Math.hypot(hx,hy,1);
      pos.push(x,y,h);nor.push(-hx/l,-hy/l,1/l);
      const u=Math.max(0,Math.min(1,h/shape.k3/(L.h+L.up*.5))),steep=1-1/l,q=noise(x*.05+9,y*.05),q2=noise(x*.17,y*.17+60),cr=lumps(x,y,L.lump);let c;
      const strata=.5+.5*Math.sin(h/shape.k3*.75+q*5),sd=mix(side[0],side[1],Math.min(1,u*.75+strata*.3));
      if(L.leaf){const lf=mix(leaf[(hash(Math.floor(x/L.lump),Math.floor(y/L.lump))*3)|0],leaf[0],.45);c=mix(sd,lf.map(v=>v*(.66+.42*cr+.16*(q2-.5))),smooth(.34,.62,u+(q2-.5)*.3));
        // Phase 5: the meadow's grass goes on up the foot of the slope, so a hill grows out of the ground
        if(grass)c=mix(c,grass.map(v=>v*(.9+.2*q2)),(1-smooth(.16,.5,u+(q-.5)*.24))*.8)}
      else{const rk=mix(rock[0],rock[1],smooth(.3,.7,q)).map(v=>v*(.76+.3*cr+.2*(q2-.5)));c=mix(sd,rk,smooth(.5,.85,u-steep*.25+.12));if(L.moss)c=mix(c,moss,L.moss*smooth(.45,.8,q2*.5+q*.5+.1-steep*.3)*(u>.3?1:.4))}
      if(OUT&&u>.55&&steep>.08)c=mix(c,OR.map(v=>v*(.72+.36*cr+.2*(q2-.5))),smooth(.1,.3,steep+(q2-.5)*.1)*OUT*smooth(.55,.8,u));
      const gb=GB?GB(x,y)*(1-smooth(.35,.62,steep)):0;if(gb>0)c=mix(c,mix(GC[2],GC[0],q2).map(v=>v*(.75+.3*cr)),gb*.8);
      // the waterfall's cliff: a sheer face of bare rock in bands, with moss in the cracks and on the ledges; its top keeps the stage's look
      let cfx=0;if(shape.cliff){const cf=cfx=shape.cliff(x,y)*smooth(.2,.5,steep);if(cf>0){const bd=.5+.5*Math.sin(h/shape.k3*.21+q*4),fc=mix(FACE[0],FACE[1],bd*.7+q2*.3).map(v=>v*(.78+.34*cr));
        c=mix(c,mix(fc,moss,smooth(.55,.8,q2*.6+q*.4+(1-steep)*.3)*.7),cf)}}
      // Z-354: in the new land the colour is the turf only (needles and moss under the trees, grass where it is open); rock comes in the shader by the slope. Phones get it here, once a corner
      if(V){const wd=smooth(.38,.56,noise(x/210+17,y/210+43)*.75+noise(x/80+5,y/80+9)*.25),gg=TF?mix(grass||leaf[0],TF,V.turf[1]):grass||leaf[0];c=mix(gg.map(v=>v*(.78+.3*q2)),mix(VC[1],VC[2],smooth(.35,.7,q2)),(.25+.55*wd)*smooth(.25,.6,q+(q2-.5)*.4));
        if(light){const rk=smooth(.1,.3,steep+(q2-.5)*.1)*(V.bare<1?Math.max(smooth(0,.2,V.bare-q*.7-q2*.3),shape.cliff?shape.cliff(x,y):0):1);c=mix(c,mix(VC[3],VC[0],.5+.5*Math.sin(h*.42+q*6)).map(v=>v*(.78+.34*q2)),rk);c=mix(c,VC[2],rk*smooth(.55,.8,q2)*.6)}}
      // corner shading, baked: creases between lumps and the foot of banks are darker, crests a touch lighter (A4)
      const H2=(a,b)=>H[Math.max(0,Math.min(ny,j+b))*(nx+1)+Math.max(0,Math.min(nx,i+a))],av=(H2(-2,0)+H2(2,0)+H2(0,-2)+H2(0,2)+H2(-2,-2)+H2(2,2)+H2(-2,2)+H2(2,-2))/8,cv=Math.max(-1,Math.min(1,(av-h)/(5*shape.k3)));
      const ao=(.7+.3*smooth(0,.35,u))*(cv>0?1-.32*cv:1-.08*cv);col.push(c[0]*ao,c[1]*ao,c[2]*ao);
      // Phase 9: how thick grass grows here (grass.js): up the leafy hills where they are not steep, in the moss on the rocky ones, never on a cliff face
      GK[k]=(L.leaf?(1-smooth(.3,.62,steep))*(.72+.28*q2):(L.moss||0)*smooth(.45,.8,q2*.5+q*.5+.1-steep*.3)*(1-smooth(.25,.5,steep))*.8+gb*.7)*(1-cfx);CK[k*3]=c[0]*ao;CK[k*3+1]=c[1]*ao;CK[k*3+2]=c[2]*ao;return v};
    for(let j=cj;j<Math.min(ny,cj+n);j++)for(let i=ci;i<Math.min(nx,ci+n);i++){const k=j*(nx+1)+i;if(M[k]<.3&&M[k+1]<.3&&M[k+nx+1]<.3&&M[k+nx+2]<.3||mouth(k))continue;const a=vert(i,j),b=vert(i+1,j),c=vert(i+1,j+1),e=vert(i,j+1);idx.push(a,c,b,a,e,c);quads++}
    if(!idx.length)continue;const geo=new BufferGeometry();geo.setAttribute('position',new Float32BufferAttribute(pos,3));geo.setAttribute('normal',new Float32BufferAttribute(nor,3));geo.setAttribute('color',new Float32BufferAttribute(col,3));geo.setIndex(new Uint32BufferAttribute(idx,1));
    geo.computeBoundingSphere();geo.boundingSphere.radius+=60;const m=new Mesh(geo,mat);m.castShadow=true;m.receiveShadow=true;g.add(m)}
  g.userData.quads=quads;g.userData.grid={S,nx,ny,H,M,GK,CK};g.userData.dispose=()=>g.children.forEach(m=>m.geometry.dispose());return g}

/* High tide (stages with islands): clear shallow water over everything but the islands, paving and bridges */
function tidePlane(st,V){const {map,ground,isle,MW,MH,T}=st;if(!isle)return null;const TC=V?[88,140,120]/* the new land: the colour of the fen's own water */:[78,142,172];const cv=document.createElement('canvas');cv.width=MW;cv.height=MH;const g=cv.getContext('2d'),d=g.createImageData(MW,MH);for(let i=0;i<MW*MH;i++){const on=!isle[i]&&ground[i]!==2&&ground[i]!==4&&ground[i]!==3;d.data[i*4]=TC[0];d.data[i*4+1]=TC[1];d.data[i*4+2]=TC[2];d.data[i*4+3]=on||map[i]?255:0}g.putImageData(d,0,0);
  const tex=new CanvasTexture(cv);tex.magFilter=tex.minFilter=LinearFilter;tex.generateMipmaps=false;tex.colorSpace=NoColorSpace;const mat=new MeshLambertMaterial({map:tex,transparent:true,opacity:0,depthWrite:false}),geo=new PlaneGeometry(MW*T,MH*T).scale(1,-1,1),m=new Mesh(geo,mat);m.position.set(MW*T/2,MH*T/2,1.4);m.visible=false;m.receiveShadow=true;
  m.userData.set=k=>{m.visible=k>.02;mat.opacity=.62*k;m.position.z=.8+1.2*k};m.userData.dispose=()=>{tex.dispose();mat.dispose();geo.dispose()};return m}

/* Everything that stands on the land: the map's own plants, the stage's scattered scenery, water borders, bridges,
   cobbles, tufts of grass, pebbles and fallen logs */
export function landItems(st,th,light,shape){const CZ=caveZone(st);
  const {map,MW,MH,T}=st,gnd=st.ground||[],out=[],open=(x,y)=>x>=0&&y>=0&&x<MW&&y<MH&&!map[y*MW+x],kind=(x,y)=>open(x,y)?gnd[y*MW+x]||0:-1,G=(st.avoid||[]),clear=(x,y)=>G.every(a=>Math.hypot(a.x-x,a.y-y)>a.r*.8),inBox=(x,y)=>G.some(a=>a.w&&Math.abs(x-a.x)<a.w&&Math.abs(y-a.y)<a.h);
  const gf=shape.field,WZ=gf?gf.water:0,gz=gf?gf.z:()=>0,z=(x,y)=>{const h=shape.height(x,y);return h>1?h-1.5:gz(x,y)},put=(t,x,y,v,o)=>out.push(Object.assign({t,x,y,v,z:t==='lily'?WZ+.3:t==='reed'?Math.max(gz(x,y),WZ-9*(gf?gf.k3:1)):z(x,y)},o));
  // trees: 5 or 6 kinds a stage (th.trees, weighted), in stands of one kind with others mixed in, the way woods grow
  const TK=th.trees||[[th.tree,1]],TW=TK.reduce((a,b)=>a+b[1],0),kindAt=(x,y)=>{let u=(noise(x/260+31,y/260+7)*.7+hash(x|0,y|0)*.3)*TW*.999;for(const [k,w] of TK){if((u-=w)<0)return k}return TK[0][0]};
  for(const p of st.props)if(p.t!=='lamp'){const k=p.t==='tree'?kindAt(p.x,p.y):null;put(p.t,p.x,p.y,VLY_OLD.has(k)&&!((p.v|0)%3)?1:p.v,k?st.own?{k,own:1}:{k}:undefined);if(k&&!light&&hash(p.x|0,(p.y|0)+71)<(ROOTY[k]||0))put('roots',p.x,p.y,(p.v|0)%3)}
  for(const e of scatterExtras(th,st,G))put(e.t,e.x,e.y,e.v);
  // shore stones sit at the water's edge, down the bank; bridges and their rails stay at the deck. The river's own bridges are built whole
  // (bridges.js, Phase 6), so their tiles get no planks or rails here; what hangs on them (webs, thorns) sits on their walls.
  const BR=st.bridges||[],onBridge=(x,y)=>BR.some(b=>x>=b.x0*T-2&&x<(b.x1+1)*T+2&&y>=b.y0*T-2&&y<(b.y1+1)*T+2);
  for(const b of waterBorders(st)){if((b.t==='deck'||b.t==='rail')&&onBridge(b.x,b.y))continue;if(b.t==='shore')b.z=Math.max(WZ-.4,gz(b.x,b.y));out.push(b)}
  const dress=BRIDGE_DRESS[st.stage],dz=gf&&gf.deck?gf.deck:()=>0;
  if(dress&&!light)BR.forEach((b,k)=>{for(const [ty,yy] of [[b.y0-1,b.y0*T+4],[b.y1+1,(b.y1+1)*T-4]])for(let i=b.x0+(k&1);i<=b.x1;i+=2)if(open(i,ty)&&gnd[ty*MW+i]===3){const x=(i+.5)*T;put(dress,x,yy,i%3,{z:dz(x,((b.y0+b.y1+1)/2)*T)+10})}});
  const PL=PATH_LOOK[th.tree]||PATH_LOOK.oak,HZ=RELIEF.hollow*shape.L.h*shape.k3,GB=greenBank(st,th,noise);
  // Phase 7: on the bed of the clear water, round stones, clumps of weed where it is not too deep for them, and the stage's own things
  if(gf&&!light){const RL=riverLook(th),k3=gf.k3||1;for(let ty=0;ty<MH;ty++)for(let tx=0;tx<MW;tx++){const i=ty*MW+tx;if(map[i]||gnd[i]!==3)continue;
    const h1=hash(tx*7+1,ty*13+5),x=(tx+.2+.6*hash(tx+43,ty)),y=(ty+.2+.6*hash(tx,ty+47)),X=x*T,Y=y*T,b=gz(X,Y),d=WZ-b,v=(hash(tx+3,ty+9)*3)|0;if(d<3*k3)continue;
    if(h1<.4)put('bedstone',X,Y,0,{z:b-.4,sc:(.75+.5*hash(tx+5,ty+2))*k3});
    else if(h1<.62&&noise(X/170+4,Y/170+9)>.42)put('weed',X,Y,0,{z:b-.3,sc:Math.min(1,(d-2*k3)/(13*k3))*k3});
    else if(RL.bed&&h1>.94)put(RL.bed[v%RL.bed.length],X,Y,v,{z:b-.8,sc:.8*k3})}}
  /* Phase 21.7: a boardwalk is at least three tiles of planks in a row and stops short of the water: a tile or two on its own by a river's bank
     read as a broken bridge */
  const plank=(x,y)=>{if(!PL.walk||light||kind(x,y)!==1||paved(st,x,y))return false;for(let j=-1;j<=1;j++)for(let i=-1;i<=1;i++)if(kind(x+i,y+j)>=3)return false;
      const hol=gz((x+.5)*T,(y+.5)*T)<-HZ*.3;return hol&&PL.walk>=.3||noise(x*T/220+5,y*T/220+77)>1-PL.walk*(hol?1:.5)},
    plankRun=(x,y)=>{if(!plank(x,y))return false;const run=(a,b)=>{let n=1;for(const s of [1,-1])for(let k=1;k<3&&plank(x+a*k*s,y+b*k*s);k++)n++;return n};return run(1,0)>=3||run(0,1)>=3};
  const V=shape.V;if(V)vlyPlants(st,V,shape,put,{noise,light,free:(x,y)=>clear(x,y)&&!inBox(x,y)&&!(CZ&&CZ.in(x,y))});
  for(let ty=0;ty<MH;ty++)for(let tx=0;tx<MW;tx++){const h=hash(tx*7,ty*13),h2=hash(ty*5+3,tx*11),x0=tx*T,y0=ty*T,v=(h2*3)|0;
    if(V&&map[ty*MW+tx]&&!(st.low&&Math.hypot(x0-st.low.x,y0-st.low.y)<st.low.r+320))continue;// the new land's own plants come from rich.js
    if(map[ty*MW+tx]){// along the rim of the solid land: bushes, rocks, crystals
      if(shape.L.leaf&&h<(light?.12:.86))put('bush',x0+T*(.3+.4*h2),y0+T*(.3+.4*hash(tx,ty+9)),v,{sc:.8+.45*h2});
      // Phase 11: trees grow out of the hills and the cliffs, set down to the lowest ground under the trunk, with their roots showing
      // (fewer on rocky stages, none in the light build)
      if(!light&&hash(tx*5+1,ty*9+2)<(shape.L.leaf?.06:.03)){const x=x0+T*(.25+.5*hash(tx+7,ty)),y=y0+T*(.25+.5*hash(tx,ty+7)),k=kindAt(x,y);let lo=1e9;for(const [a,b] of [[0,0],[7,0],[-7,0],[0,7],[0,-7]])lo=Math.min(lo,shape.height(x+a,y+b));
        if(lo>1){put('tree',x,y,v,{k,hill:1,z:lo-2.5});put('roots',x,y,v,{z:lo-2,sc:1.15})}}
      if(shape.land.crag&&h>1-shape.land.crag*(light?.4:1))put('crag',x0+T*.5,y0+T*.5,v,{sc:.7+.6*h2});
      if(!shape.L.leaf&&h<(light?.1:.5))put('crag',x0+T*(.3+.4*h2),y0+T*(.3+.4*hash(tx,ty+9)),v,{sc:.7+.6*hash(tx+5,ty)});
      if(light&&h>.5)continue;if(!(open(tx+1,ty)||open(tx-1,ty)||open(tx,ty+1)||open(tx,ty-1)))continue;let c=h;for(const [t,q] of shape.L.dot){if(c<q){put(t,x0+T*(.3+.4*h2),y0+T*(.3+.4*hash(tx,ty)),v,{sc:.7+.4*h2});break}c-=q}continue}
    // nothing grows or lies on the haven castle's floor (its outline comes in avoid as w,h)
    if(inBox(x0+T/2,y0+T/2))continue;
    let gt=gnd[ty*MW+tx]||0;if(gt===1&&paved(st,tx,ty))gt=2;
    if(gt===1&&!light){const cx=x0+T/2,cy=y0+T/2;
      // Phase 6: plank walks over the low, wet stretches of a path, the planks across the way it runs
      /* Phase 19 (2026-12-20): only the wet stages (walk .3 and over: the fen and the marsh) lay every path in a hollow with planks; on the
         others the river's banks are hollows too, and that made nearly every path by the water a boardwalk where the look sheet asks for dirt */
      if(plankRun(tx,ty)){const ew=(kind(tx+1,ty)===1)+(kind(tx-1,ty)===1)>=(kind(tx,ty+1)===1)+(kind(tx,ty-1)===1);put('deck',cx,cy,v,{sc:T/40,rot:ew?0:Math.PI/2,z:gz(cx,cy)+.6});continue}
      }
    // Z-230: moss, ferns and flowers on the green banks; the light build, which has no other small plants, gets fewer, with a few tufts
    if(GB&&gt===0)GB.look.plants.forEach(([t,q],k)=>{const x=x0+T*(.15+.7*hash(tx*3+k,ty+61)),y=y0+T*(.15+.7*hash(tx+67,ty*3+k)),b=GB(x,y);if(b>.3&&hash(tx*13+k*7,ty*11+k*5)<q*(.4+.8*b)*(light?.6:1))put(t,x,y,(v+k)%3,{sc:.7+.5*hash(tx+k,ty+71)})})
    if(GB&&light&&gt===0&&h<.4){const x=x0+T*(.2+.6*h2),y=y0+T*(.2+.6*hash(tx+5,ty));if(GB(x,y)>.35)put('bankgrass',x,y,v,{sc:.6+.35*h2})}
    if(gt===0){if(light)continue;const n=1+(h*3|0);for(let k=0;k<n;k++){const a=hash(tx*31+k,ty*17-k),b=hash(ty*29+k,tx*19+k);if(noise((x0+a*T)*.011+5,(y0+b*T)*.011)<.34&&k||meadowPatch(x0+a*T,y0+b*T).dirt>.3)continue;put(GB&&GB(x0+a*T,y0+b*T)>.35?'bankgrass':'grass',x0+a*T,y0+b*T,(a*97|0)%3,{sc:.5+.45*b})}
      if(h2>.965)put('flower',x0+T*.5,y0+T*.4,v,{sc:.8});if(h<.008&&clear(x0,y0))put('log',x0+T/2,y0+T/2,v)}
    else if(gt===1){if(light)continue;if(h<.3)put('rock',x0+T*(.15+.7*h2),y0+T*(.15+.7*hash(tx+3,ty)),v,{sc:.14+.16*h2});
      // grass leans over the edge of the path
      for(const [dx,dy] of [[1,0],[-1,0],[0,1],[0,-1]])if(kind(tx+dx,ty+dy)===0&&hash(tx*3+dx,ty*3+dy)<.7)put('grass',x0+T*(.5+dx*.47+(dy?hash(tx,ty+dx)-.5:0)),y0+T*(.5+dy*.47+(dx?hash(ty,tx+dy)-.5:0)),v,{sc:.55+.3*h2})}
    else if(gt===2){// Phase 8: the cave's floor is bare wet stone with a few loose rocks, not laid cobbles
      if(CZ&&CZ.in(x0+T/2,y0+T/2)){if(h<.4&&!light)put('rock',x0+T*(.2+.6*h2),y0+T*(.2+.6*hash(tx+5,ty)),v,{sc:.1+.12*h2});continue}
      put('cobble',x0+T/2,y0+T/2,v,{sc:T/40,rot:((h*4)|0)*Math.PI/2})}}
  return lone(declutter(out,th),light)}
/* Phase 11 (2026-12-20): a tree with no other within LONE units stands alone in the open, so it grows a quarter bigger, as a lone tree in a
   meadow does, and shows its roots. sc is the scatter's own pick (vegetation.js) times 1.25, and its roots grow with it. Trees on hills are left as they are. */
export const LONE=130;
export function lone(items,light){const T=items.filter(p=>p.t==='tree'&&!p.out),C=new Map(),key=(x,y)=>Math.floor(x/LONE)+','+Math.floor(y/LONE),rooted=new Map();
  for(const p of T){const k=key(p.x,p.y);let l=C.get(k);if(!l)C.set(k,l=[]);l.push(p)}
  for(const p of items)if(p.t==='roots')rooted.set(p.x+','+p.y,p);
  for(const p of T){if(p.hill)continue;let near=false;const i0=Math.floor(p.x/LONE),j0=Math.floor(p.y/LONE);
    for(let i=i0-1;i<=i0+1&&!near;i++)for(let j=j0-1;j<=j0+1&&!near;j++){const l=C.get(i+','+j);if(l)near=l.some(o=>o!==p&&Math.hypot(o.x-p.x,o.y-p.y)<LONE)}
    if(near)continue;p.sc=(p.sc||(.85+vhash(p.x|0,p.y|0,3)*.3))*1.25;p.lone=1;const r=rooted.get(p.x+','+p.y);if(r)r.sc=p.sc;else if(!light)items.push({t:'roots',x:p.x,y:p.y,v:(p.v|0)%3,z:p.z,sc:p.sc})}
  return items}
/* Each plant gets its own room (owner, 2026-12-08: "make a clear distinction between trees, lands, grass, mix it up but
   don't overlap"). The map puts trees, bushes and grass tile by tile, so crowns ran into each other and grass grew through
   trunks and rocks. Big things are placed first and anything that would run into one already placed is left out: trees keep
   most of a crown's width apart, bushes and rocks stay off trunks and each other, and grass, ferns and flowers keep out from
   under the thick of a crown and off bushes and rocks. Drawing only: the rules never read these, but nobody walks through the map's own
   trees (own; src/pieces.js treesApart has already set them apart), so those are always here. r: the footprint radius. */
/* Phase 10: the share of each kind of tree that shows its roots */
const VLY_OLD=new Set(['vfir','vleaf','vcyp','vwil','vsnag','vroot','vcap','vthorn','vspire']);// their oldest ones stand only where nobody walks
const ROOTY={vthorn:.5,vwil:.6,vsnag:.5,vfir:.3,vleaf:.75,oak:.75,maple:.7,willow:.7,dead:.6,twist:.8,bloom:.5,pine:.35,fir:.3,ashen:.45,thorn:.5};
const TREE_R={vfir:15,vleaf:22,vcyp:11,vwil:22,vsnag:14,vroot:22,vcap:24,vthorn:18,vspire:14,oak:22,pine:18,willow:24,dead:17,shroom:24,cypress:12,maple:22,root:22,thorn:16,spire:15,birch:14,bloom:20,poplar:11,sapling:10,fir:14,twist:20,mangrove:21,stalk:13,crystal:15,ashen:15};
const FOOT={varch:15,vboulder:15,vlog:13,bigleaf:9,shrub:11,bush:12,thicket:15,crag:12,rock:7,thornbush:10,stone:8,stump:8,mound:12,flowerbed:9,fernbed:12,leafpile:10,column:9,rubble:9,ivy:8,
  glowshroom:6,crystal:7,burrow:10,voidpool:13,lava:13,spike:7,bones:7,web:9,gear:7,mush:5,fern:6,flower:5,grass:4,bankgrass:4,bankfern:6,bankflower:5,bankmoss:7,rootarch:15,ruin:12};
const KEEP=new Set(['vsedge','vheath','vscree','deck','rail','shore','cobble','log','reed','lily','bedstone','weed','roots']),SMALLP=new Set(['bankgrass','bankfern','bankflower','bankmoss','grass','fern','flower','mush']);
export const LAND_ROOM={tree:.8,bush:.85,small:.9,under:.6};
export function declutter(items,th){const CELL=48,grid=new Map(),out=[],rad=p=>p.rr?p.rr*(p.sc||1):p.t==='tree'?(TREE_R[p.k]||TREE_R[th.tree]||20)*(p.sc||1):(FOOT[p.t]||7)*(p.sc&&p.t!=='grass'?Math.max(.6,p.sc):1);
  const rank=p=>p.t==='tree'?0:SMALLP.has(p.t)?2:1,list=items.filter(p=>!KEEP.has(p.t)).map(p=>({p,r:rad(p),k:rank(p)})).sort((a,b)=>a.k-b.k||(b.p.own||0)-(a.p.own||0)||b.r-a.r);
  const near=(x,y,f)=>{const i0=Math.floor((x-90)/CELL),i1=Math.floor((x+90)/CELL),j0=Math.floor((y-90)/CELL),j1=Math.floor((y+90)/CELL);for(let i=i0;i<=i1;i++)for(let j=j0;j<=j1;j++){const l=grid.get(i+','+j);if(l)for(const o of l)if(f(o))return true}return false};
  for(const q of list){const {p,r,k}=q,x=p.x,y=p.y;
    const hit=near(x,y,o=>{const d=Math.hypot(o.p.x-x,o.p.y-y);
      if(k===0)return!p.own&&o.k===0&&d<(r+o.r)*LAND_ROOM.tree;// trees keep most of a crown apart
      if(k===1)return d<(o.k===0?o.r*LAND_ROOM.under+r*.5:(r+o.r)*LAND_ROOM.bush);// bushes and rocks: off trunks and each other
      return d<(o.k===0?o.r*LAND_ROOM.under:o.k===1?(r+o.r)*LAND_ROOM.small:(r+o.r)*.5)});// grass, ferns, flowers: out from under crowns, off bushes
    if(hit)continue;q.x=x;const key=Math.floor(x/CELL)+','+Math.floor(y/CELL);let l=grid.get(key);if(!l)grid.set(key,l=[]);l.push(q);out.push(p)}
  for(const p of items)if(KEEP.has(p.t))out.push(p);return out}

/* light: fewer pieces, for phones; pixel: the Pixel 3D view, whose camera lets a hill hide what is behind it, so hills are lower */
export function buildLand(st,th,light=false,pixel=false){
  // story houses block like walls but stand on flat ground: their tiles are no hill (the house itself is a picture)
  if(st.bld&&st.bld.some(v=>v))st=Object.assign({},st,{map:st.map.map((v,i)=>v&&!st.bld[i]?1:0)});
  // Z-296: the hills people walk up lie flat in the Pixel 3D view. Its camera moves what is z high z up the picture, so a hill stood off its own place and hid whoever was on it;
  // src/render.js drawHills2D shades them there instead, right where the rules have them
  if(pixel&&st.hills)st=Object.assign({},st,{hills:null});
  const {MW,MH,T}=st,root=new Group(),shape=landShape(st,th,pixel?.66:1);setKitDetail(light);shape.field=groundField(st,th,shape,light);
  /* st.tops: the ground of the owner's hills (src/pieces.js), models that stand on the land; feet, rain and pieces go by whichever is higher. Not in the Pixel 3D view, which does not draw them */
  const tops=!pixel&&st.tops,over=f=>tops?(x,y)=>{const t=tops(x,y),v=f(x,y);return t>0&&t>v?t:v}:f,mine={z:over(shape.field.z),stand:over(shape.field.stand),water:shape.field.water,wet:shape.field.wet,/* how high the solid land is drawn there, for whoever slides over it */top:(x,y)=>shape.height(x,y)};Object.assign(GROUND,mine);
  {const RL=riverLook(th),a=new Color(RL.abs);WXU.wz.value=shape.field.water;WXU.wabs.value.set(a.r,a.g,a.b);WXU.caus.value=RL.caus}
  const V=shape.V;shape.light=light;if(pixel){/* Pixel 3D takes the new land's ground colours only */const q=vlyOf(st,th);if(q){shape.paint=q;shape.vm=vlyMask(st,shape,noise,q,light)}}else if(V){shape.vm=vlyMask(st,shape,noise,V,light);th=vlyTheme(th,V)}const VU=V&&!light?vlyUniforms(V,st,shape.vm):null,rich=k=>VU?{k,u:VU}:null;
  const pic=groundPicture(st,th,light,shape),tex=new CanvasTexture(pic);shape.grass=pic.mean||null;GROUND.tone=toneOf(pic,st.MW*st.T);tex.magFilter=LinearFilter;tex.minFilter=LinearMipmapLinearFilter;tex.anisotropy=4;tex.colorSpace=NoColorSpace;
  const gm=landMaterial(new MeshLambertMaterial({map:tex}),{ground:true,rich:rich('ground')}),ground=groundMesh(st,shape.field,shape,gm),gg=ground.geometry;root.add(ground);
  // Beyond the map and under the hills the plain goes on in the stage's own ground colour, lit like the ground, so the horizon is land and a
  // hill the camera looks through has ground in it. (A line swallowed by its own comment had kept the old dark plane out since 2026-12-08.)
  // In third person only for now (2026-12-13): the other views keep their look.
  const em=new MeshLambertMaterial({color:new Color(...(pic.mean||[.3,.36,.24]).map(v=>v*.82))}),eg=new PlaneGeometry(MW*T*3,MH*T*3).scale(1,-1,1),edge=new Mesh(eg,em);edge.position.set(MW*T/2,MH*T/2,Math.min(shape.field.water*2,shape.field.bedMin)-8);// under the water's beds
  root.add(edge);edge.visible=false;
  const wm=landMaterial(new MeshLambertMaterial({vertexColors:true}),{fade:true,grain:true,rich:rich('land'),beds:!!V&&light&&!(V.bare<1)/* phones: lying beds in the rock instead of slanted streaks */}),land=landMass(st,th,light,shape,wm);root.add(land);
  const solid=landMaterial(new MeshLambertMaterial({vertexColors:true}),{sway:true,fade:true,rich:rich('plant'),thin:V?PLANT_THIN:undefined}),glow=landMaterial(new MeshBasicMaterial({vertexColors:true}),{sway:true,fade:true,lit:false}),still=landMaterial(new MeshLambertMaterial({vertexColors:true}),{fade:true,rich:rich('plant'),thin:V?PLANT_THIN:undefined});// still: plants so far off that their swaying does not show
  // Phase 6: the river's bridges, each built whole in its stage's kind (bridges.js)
  const L=shape.L,bridges=buildBridges(st,th,shape.field,{still,glow},[...(L.top||['#a29d90','#8a867a']),L.side[1]]);root.add(bridges);
  const its=landItems(st,th,light,shape),items=createScatter(Object.assign({},th,{crag:shape.L.top||shape.L.side,bed:riverLook(th)}),light||pixel?its:its.concat(edgeItems(st,th,shape,{noise,smooth})),{solid,glow,still},{small:new Set(['bankgrass','bankflower','bankfern','bankmoss','grass','flower','lily','cobble','deck','bedstone','weed','roots','vscree','vsedge','vheath']),crowns:!!V});root.add(items);root.userData.crowns=items.userData.crowns;root.userData.vm=shape.vm;setKitDetail(false);
  // Phase 9: the grass and flowers that go with the third-person camera (grass.js); world.js moves it every frame
  const grass=light||pixel?null:buildGrass(st,th,shape,land.userData.grid,pic,{noise,maskSmooth,smooth,meadowPatch});if(grass)root.add(grass);root.userData.grass=grass?grass.userData.update:null;root.userData.grassInfo=grass?grass.userData.info:null;
  // Phase 7: the fish in the clear water (fish.js); world.js moves them every frame
  const fish=st.empty?null:buildFish(st,th,shape.field,light);if(fish)root.add(fish);root.userData.swim=fish?fish.userData.update:null;root.userData.fish=fish?fish.userData.count:0;
  // Phase 8: the waterfall, the cave behind it and the water and light there (waterfall.js)
  const fall=buildFall(st,th,shape.field,shape,light,{still,glow});if(fall)root.add(fall);GROUND.ceil=fall?fall.userData.ceil:null;root.userData.fall=fall?fall.userData.update:null;root.userData.fallInfo=fall?fall.userData.info:null;{const Z=caveZone(st);root.userData.caveRect=Z?[Z.cx-Z.hw,Z.y0,Z.cx+Z.hw,Z.yl]:null}
  // Past the map's edge (Phase 12, 2026-12-20): a ring of wooded hills made for it, and the river running on in its valley past the south edge
  // (edge.js); until then the map was drawn again round itself, mirrored. Third person only, made the first time that view is up. C: its
  // camera; water: the stage's water (world.js), whose material the river's last stretch shares
  let past=null;root.userData.under=(C,water)=>{edge.visible=!!C;if(!C){if(past)past.visible=false;return}
    if(!past){past=buildEdge(st,th,shape,{noise,smooth,grid:land.userData.grid,mean:pic.mean},wm);root.add(past);const E=past.userData.land;
      if(water)for(const r of E.rivers){const w=r.x1-r.x0+6*T,geo=new PlaneGeometry(w,EDGE.D).scale(1,-1,1).translate((r.x0+r.x1)/2,MH*T+EDGE.D/2,0),c=new Mesh(geo,water.material);
        c.frustumCulled=false;c.renderOrder=water.renderOrder;c.userData.river=1;past.add(c)}}
    past.visible=true;for(const c of past.children)if(c.userData.river)c.position.z=water.position.z};
  const tide=tidePlane(st,V);if(tide)root.add(tide);root.userData.tide=k=>{if(tide)tide.userData.set(k)};root.userData.pixel=!!pixel;root.userData.light=!!light;root.userData.blocks=items.userData.count+land.userData.quads;root.userData.glows=items.userData.glows;root.userData.info=items.userData.info;root.userData.update=items.userData.update;
  root.userData.ground=shape.field;root.userData.dispose=()=>{if(GROUND.z===mine.z)Object.assign(GROUND,{z:()=>0,stand:()=>0,top:()=>0,water:0,wet:()=>false,ceil:null});land.userData.dispose();if(shape.vm)shape.vm.dispose();if(VU)VU.uVNear.value.dispose();items.userData.dispose();bridges.userData.dispose();if(fish)fish.userData.dispose();if(fall)fall.userData.dispose();if(grass)grass.userData.dispose();if(tide)tide.userData.dispose();for(const o of [gg,gm,tex,eg,em,wm,solid,glow,still])o.dispose();if(past){past.userData.dispose();for(const c of past.children)if(c.userData.river)c.geometry.dispose()}};
  return root}
