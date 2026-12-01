/* Voxel preview (proof of concept, Stage 1 with the Detective): an isometric camera, block ground and walls,
   block trees and a block-built Detective. Drawing only: the map, collisions and rules are the game's own.
   World axes as everywhere: x east, y south, z up, one unit = one 2D pixel. */
import {kitGeometry,scatterExtras} from './vegetation.js';
import {Group,InstancedMesh,BoxGeometry,IcosahedronGeometry,MeshLambertMaterial,MeshBasicMaterial,Object3D,Color,Mesh,PlaneGeometry,CanvasTexture,NearestFilter,NoColorSpace,Vector2,
  WebGLRenderer,Scene,Camera,DirectionalLight,HemisphereLight,PointLight,ColorManagement,LinearSRGBColorSpace,BasicShadowMap} from '../vendor/three.module.js';

export const ISO_ELEV=40*Math.PI/180;
const SE=Math.sin(ISO_ELEV),CE=Math.cos(ISO_ELEV),H2=Math.SQRT1_2;
/* Screen right and screen up as ground directions: the map is turned 45° clockwise, so roads run diagonally */
export const ISO_R=[H2,-H2],ISO_U=[-H2,-H2],ISO_TURN=-Math.PI/4;
/* Pixels per world unit. The visible ground area matches the classic view's area, so nobody sees more. */
export const isoScale=zoom=>zoom/Math.sqrt(SE);
/* World (x,y,z) → clip space for an orthographic isometric view centred on (cx,cy) */
export function isoMatrix(cx,cy,W,H,s,R=4000){
  const k1=2*s/W,k2=2*s/H,c0=ISO_R[0]*cx+ISO_R[1]*cy,c1=ISO_U[0]*cx+ISO_U[1]*cy;
  return[k1*ISO_R[0],k1*ISO_R[1],0,-k1*c0, k2*ISO_U[0]*SE,k2*ISO_U[1]*SE,k2*CE,-k2*SE*c1, ISO_U[0]*CE/R,ISO_U[1]*CE/R,-SE/R,-CE*c1/R, 0,0,0,1];
}
/* Where a world point lands on screen (CSS pixels) */
export function isoProject(x,y,z,cx,cy,W,H,s){const dx=x-cx,dy=y-cy;return{x:W/2+s*(dx*ISO_R[0]+dy*ISO_R[1]),y:H/2-s*((dx*ISO_U[0]+dy*ISO_U[1])*SE+z*CE)}}
/* The ground point (at height h) under a screen point */
export function isoUnproject(sx,sy,cx,cy,W,H,s,h=0){const a=(sx-W/2)/s,b=(H/2-sy)/s,u=(b-h*CE)/SE;return{x:cx+a*ISO_R[0]+u*ISO_U[0],y:cy+a*ISO_R[1]+u*ISO_U[1]}}
/* Distance from the camera along its view (larger is farther) */
export function isoDepth(x,y,cx,cy){return((x-cx)*ISO_U[0]+(y-cy)*ISO_U[1])*CE}
/* Half-size of a ground square that covers the whole view */
export function isoSpan(W,H,s){return(W/(2*s)+H/(2*s)/SE)*H2}
export function isoInView(x,y,cx,cy,W,H,s,m=60){const dx=x-cx,dy=y-cy,a=dx*ISO_R[0]+dy*ISO_R[1],b=(dx*ISO_U[0]+dy*ISO_U[1])*SE;return Math.abs(a)<W/(2*s)+m&&b>-H/(2*s)-m-120&&b<H/(2*s)+m}
/* Sprite cards lean back to face the camera: this is "up" on a card */
export const BILL_V=[ISO_U[0]*SE,ISO_U[1]*SE,CE];

/* This view turns the picture like a mirror does, so solid shapes are flipped once (positions, normals and
   winding together) to keep their outside faces towards the camera. A flipped box is the same box. */
const flipBox=(w,d,h)=>new BoxGeometry(w,d,h).scale(1,-1,1);
const hash=(x,y)=>{let h=Math.imul(x|0,374761393)+Math.imul(y|0,668265263)|0;h=Math.imul(h^h>>>13,1274126177);return((h^h>>>16)>>>0)/4294967296};
const C255=v=>v<0?0:v>255?255:v;
export const CELL=10;

/* Ground: every 10×10 cell takes the average colour of the stage's own 2D ground art there, with a small
   colour jitter and a light and dark rim, so paths, water edges and details stay where they are */
function groundCanvas(st){
  const {MW,MH,T}=st,K=T/CELL,P=4,cw=MW*K*P,ch=MH*K*P,cv=document.createElement('canvas');cv.width=cw;cv.height=ch;
  const g=cv.getContext('2d'),img=g.createImageData(cw,ch),d=img.data,grass=[];
  for(const c of st.chunks){const w=c.canvas.width,h=c.canvas.height,src=c.canvas.getContext('2d').getImageData(0,0,w,h).data,sc=w/((c.tx1-c.tx0)*T);
    for(let cy=c.ty0*K;cy<c.ty1*K;cy++)for(let cx=c.tx0*K;cx<c.tx1*K;cx++){
      let r=0,gg=0,b=0;
      for(const o of [[2,2],[7,3],[3,7],[7,7],[5,5]]){const px=Math.min(w-1,Math.max(0,Math.floor((cx*CELL+o[0]-c.tx0*T)*sc))),py=Math.min(h-1,Math.max(0,Math.floor((cy*CELL+o[1]-c.ty0*T)*sc))),i=(py*w+px)*4;r+=src[i];gg+=src[i+1];b+=src[i+2]}
      r/=5;gg/=5;b/=5;
      const ti=((cy/K)|0)*MW+((cx/K)|0),gt=st.map[ti]?-1:(st.ground?st.ground[ti]:0)||0;if(gt===0&&!st.map[ti]&&gg>r*1.05&&gg>b)grass.push(cx,cy);
      // grass keeps a faint tile edge; dirt paths are speckled earth (no edges, so they never read as planks);
      // pavement is a flat stone tone (the cobbles are blocks on top); water and walls stay flat
      const j=1+(hash(cx,cy)-.5)*(gt===1?.22:.12);
      for(let py=0;py<P;py++)for(let px=0;px<P;px++){let k=1;if(gt===0)k=(px===0||py===0)?1.035:(px===P-1||py===P-1)?.94:1;else if(gt===1)k=1+(hash(cx*P+px,cy*P+py)-.5)*.18;
        const o=((cy*P+py)*cw+cx*P+px)*4;d[o]=C255(r*j*k);d[o+1]=C255(gg*j*k);d[o+2]=C255(b*j*k);d[o+3]=255}}}
  g.putImageData(img,0,0);return{canvas:cv,grass};
}

/* Blocks grouped by map area (CHUNK world units square), one instanced mesh per area and per glow, so areas off
   screen are skipped. list: [x,y,z(centre),w,d,h,colour] per block; glow lists draw unlit (crystals, embers, caps). */
const CHUNK=640;
function chunkedBlocks(list,glow){const g=new Group(),parts=[];
  const split=(L,isGlow)=>{const by=new Map();for(let i=0;i<L.length;i+=7){const k=Math.floor(L[i]/CHUNK)+'|'+Math.floor(L[i+1]/CHUNK);let a=by.get(k);if(!a)by.set(k,a=[]);for(let j=0;j<7;j++)a.push(L[i+j])}
    by.forEach(a=>{const m=blocks(a,isGlow);m.frustumCulled=true;m.computeBoundingSphere();if(m.boundingSphere)m.boundingSphere.radius+=60;g.add(m);parts.push(m)})};
  split(list,false);split(glow,true);g.userData.dispose=()=>parts.forEach(m=>m.userData.dispose());g.userData.count=(list.length+glow.length)/7;return g}
/* One instanced cube mesh for a list of blocks. Positions are block centres. */
/* Wall fade: tall blocks standing between the camera and the hero thin out to a quarter of their pixels (an ordered
   pattern, so no sorting is needed), so the hero is never hidden behind a wall or a tree. hero: the local player's
   feet; on: 0 turns it off (DAYRIM_GFX.wallFade=false). */
export const VX_FADE={hero:{value:new Vector2(-1e6,-1e6)},on:{value:1}};
const FADE_VERT=`#ifdef USE_INSTANCING
{vec4 vxC=modelMatrix*instanceMatrix*vec4(0.,0.,0.,1.);float vxH=length(instanceMatrix[2].xyz)*.5,vxW=length(instanceMatrix[0].xyz)*.5;
vec2 vxD=vxC.xy-uHero;float vxA=dot(vxD,vec2(${H2},${-H2})),vxU=dot(vxD,vec2(${-H2},${-H2}));
float vxTop=vxU*${SE.toFixed(5)}+(vxC.z+vxH)*${CE.toFixed(5)},vxBot=vxU*${SE.toFixed(5)}+(vxC.z-vxH)*${CE.toFixed(5)};
vFade=uFadeOn*step(vxU,-6.)*step(9.,vxC.z+vxH)*step(0.,vxTop)*step(vxBot,50.)*(1.-smoothstep(26.,42.,abs(vxA)-vxW));}
#endif`;
// a 4×4 ordered (Bayer) pattern: a pixel goes when its threshold is under the fade
const FADE_FRAG=`if(vFade>.01){vec2 q=floor(gl_FragCoord.xy),r=floor(q/2.);float b=(mod(mod(q.x,2.)*2.+mod(q.y,2.)*3.,4.)*4.+mod(mod(r.x,2.)*2.+mod(r.y,2.)*3.,4.)+.5)/16.;if(b<vFade*.75)discard;}`;
function fadeMat(m){m.onBeforeCompile=sh=>{sh.uniforms.uHero=VX_FADE.hero;sh.uniforms.uFadeOn=VX_FADE.on;
  sh.vertexShader='uniform vec2 uHero;uniform float uFadeOn;varying float vFade;\n'+sh.vertexShader.replace('#include <project_vertex>','#include <project_vertex>\nvFade=0.;\n'+FADE_VERT);
  sh.fragmentShader='varying float vFade;\n'+sh.fragmentShader.replace('void main() {','void main() {\n'+FADE_FRAG)};return m}
function blocks(list,glow){
  const geo=flipBox(1,1,1),mat=fadeMat(glow?new MeshBasicMaterial({color:0xffffff}):new MeshLambertMaterial({color:0xffffff})),n=list.length/7,m=new InstancedMesh(geo,mat,Math.max(1,n));
  const o=new Object3D(),c=new Color();
  for(let i=0;i<n;i++){const k=i*7;o.position.set(list[k],list[k+1],list[k+2]);o.scale.set(list[k+3],list[k+4],list[k+5]);o.updateMatrix();m.setMatrixAt(i,o.matrix);c.setHex(list[k+6]);m.setColorAt(i,c)}
  m.count=n;m.castShadow=!glow;m.receiveShadow=!glow;m.instanceMatrix.needsUpdate=true;if(m.instanceColor)m.instanceColor.needsUpdate=true;
  m.userData.dispose=()=>{geo.dispose();mat.dispose();m.dispose()};return m;
}
/* Sizes of a block when a 3D kit is turned into voxels: trees and big scenery chunky, small plants finer */
const VOX_SIZE={tree:6,ruin:3,shrub:4,thicket:4.5,grass:2,fern:2.5,flower:2,mush:2,lily:2.5,reed:2,rock:4,extra:3};
/* A mesh with vertex colours turned into blocks: triangles are sampled finely and each sample marks the block it
   falls in, with that triangle's colour. Returns [x,y,z,colour,...] block centres (z from the mesh's bottom). */
export function voxelizeGeometry(geo,size){const P=geo.attributes.position.array,C=geo.attributes.color&&geo.attributes.color.array,cells=new Map(),step=size*.45;
  for(let t=0;t<P.length;t+=9){const ax=P[t],ay=P[t+1],az=P[t+2],bx=P[t+3]-ax,by=P[t+4]-ay,bz=P[t+5]-az,cx=P[t+6]-ax,cy=P[t+7]-ay,cz=P[t+8]-az;
    const n=Math.max(1,Math.ceil(Math.max(Math.hypot(bx,by,bz),Math.hypot(cx,cy,cz))/step)),col=C?((Math.round(C[t]*255)<<16)|(Math.round(C[t+1]*255)<<8)|Math.round(C[t+2]*255)):0x888888;
    for(let i=0;i<=n;i++)for(let j=0;i+j<=n;j++){const u=i/n,v=j/n,x=ax+bx*u+cx*v,y=ay+by*u+cy*v,z=az+bz*u+cz*v,k=Math.floor(x/size)+','+Math.floor(y/size)+','+Math.floor(z/size);if(!cells.has(k))cells.set(k,col)}}
  // keep only blocks that touch the outside: flood the empty space from the edges of a padded box, so the hidden
  // shells where parts overlap (canopy inside canopy) are dropped
  let x0=1e9,y0=1e9,z0=1e9,x1=-1e9,y1=-1e9,z1=-1e9;const keys=[];cells.forEach((c,k)=>{const a=k.split(',').map(Number);keys.push(a);x0=Math.min(x0,a[0]);y0=Math.min(y0,a[1]);z0=Math.min(z0,a[2]);x1=Math.max(x1,a[0]);y1=Math.max(y1,a[1]);z1=Math.max(z1,a[2])});
  if(!keys.length)return[];const nx=x1-x0+3,ny=y1-y0+3,nz=z1-z0+3,id=(i,j,l)=>((l-z0+1)*ny+(j-y0+1))*nx+(i-x0+1),solid=new Uint8Array(nx*ny*nz),outside=new Uint8Array(nx*ny*nz);
  for(const a of keys)solid[id(a[0],a[1],a[2])]=1;
  const st=[0];outside[0]=1;while(st.length){const q=st.pop(),i=q%nx,j=((q/nx)|0)%ny,l=(q/(nx*ny))|0;for(const [di,dj,dl] of [[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]]){const a=i+di,b=j+dj,c=l+dl;if(a<0||b<0||c<0||a>=nx||b>=ny||c>=nz)continue;const r=(c*ny+b)*nx+a;if(outside[r]||solid[r])continue;outside[r]=1;st.push(r)}}
  const out=[],seen=(i,j,l)=>{const a=i-x0+1,b=j-y0+1,c=l-z0+1;return a<0||b<0||c<0||a>=nx||b>=ny||c>=nz||outside[(c*ny+b)*nx+a]};
  for(const a of keys){const [i,j,l]=a;if(!(seen(i+1,j,l)||seen(i-1,j,l)||seen(i,j+1,l)||seen(i,j-1,l)||seen(i,j,l+1)||seen(i,j,l-1)))continue;out.push((i+.5)*size,(j+.5)*size,(l+.5)*size+size/2,cells.get(i+','+j+','+l))}
  return out}
const hex=s=>parseInt(String(s).replace('#','').slice(0,6),16)||0x888888;
function jit(h,k){const c=new Color(h),f=1+(k-.5)*.18;c.r=Math.min(1,c.r*f);c.g=Math.min(1,c.g*f);c.b=Math.min(1,c.b*f);return c.getHex()}

/* Walls by stage, one 20×20 column at a time: c {th,B,box,glow,jit,hex}, column centre x,y, two hashes, inner (a tile
   walled on all four sides, whose sides never show). Each returns the column's top height. */
const pick=(a,h)=>a[((h*a.length*7)|0)%a.length];
const capOnly=(c,x,y,z,h,col)=>{c.box(x,y,z-h,20,20,h,col);return z};
export const WALL_STYLE={
  // Sunrise Hollow: a stone course under a leafy hedge, a few columns a block taller
  oak:(c,x,y,hh,h2,inner)=>{const leaf=c.jit(pick(c.B.leaf,hh),h2);if(inner)return capOnly(c,x,y,26,20,leaf);c.box(x,y,0,20,20,14,c.jit(c.B.w[(hh*3|0)%2],h2));c.box(x,y,14,20,20,12,leaf);if(hh>.86){c.box(x,y,26,20,20,10,c.jit(leaf,hh));return 36}return 26},
  // Noonshade Thicket: mossy rock under dark pine rows with pointed tops
  pine:(c,x,y,hh,h2,inner)=>{const leaf=c.jit(pick(c.th.canopy,hh),h2);if(inner)return capOnly(c,x,y,26,20,leaf);c.box(x,y,0,20,20,12,c.jit(hh>.5?0x5a5a52:0x4a5244,h2));c.box(x,y,12,20,20,14,leaf);
    if(hh>.55){c.box(x,y,26,14,14,7,c.jit(leaf,hh));c.box(x,y,33,8,8,6,c.jit(leaf,h2));c.box(x,y,39,3,3,4,0x1f3e2a);return 43}return 26},
  // Duskwater Fen: a muddy bank topped with willow leaves, moss hanging down the sides
  willow:(c,x,y,hh,h2,inner)=>{const leaf=c.jit(pick(c.th.canopy,hh),h2);if(inner)return capOnly(c,x,y,24,18,leaf);c.box(x,y,0,20,20,15,c.jit(hh>.5?0x4a3a2a:0x3e3224,h2));c.box(x,y,15,20,20,9,leaf);
    if(hh>.45){const s=h2>.5?1:-1;c.box(x+s*9.4,y+(hh-.5)*12,6,2,2,10,c.jit(0x20504c,hh));c.box(x+(h2-.5)*12,y+s*9.4,9,2,2,7,c.jit(0x2f6a60,h2))}return 24},
  // Webbed Barrow: uneven grey barrow stones, webs strung across, a bone now and then
  dead:(c,x,y,hh,h2,inner)=>{const hgt=18+Math.round(hh*8),st=c.jit(pick([0x6a6574,0x55505e,0x4e4a5a],h2),hh);if(inner)return capOnly(c,x,y,hgt,12,st);c.box(x,y,0,20,20,hgt,st);
    if(hh>.78)c.box(x,y,hgt-6,21,1,8,0xd8d4c8);if(h2<.1)c.box(x+(hh-.5)*8,y,hgt,7,2,2,0xe8e4d0);return hgt+(h2<.1?2:0)},
  // Sporefall Marsh: earth banks with mushroom caps that glow at the spots
  shroom:(c,x,y,hh,h2,inner)=>{const earth=c.jit(hh>.5?0x5c4c3c:0x4e3f30,h2);if(inner)return capOnly(c,x,y,20,12,earth);c.box(x,y,0,20,20,16,earth);c.box(x,y,16,20,20,4,c.jit(0x7a7038,hh));
    if(hh>.6){const cap=c.jit(pick(c.th.canopy,h2),hh);c.box(x,y,20,6,6,7,0xe8e4d0);c.box(x,y,27,22,22,5,cap);c.box(x-4,y+3,32,4,4,1,c.th.glow?c.hex(c.th.glow):0x90e040);c.glow(x+5,y-4,32,3,3,1,c.hex(c.th.glow||'#90e040'));return 33}return 20},
  // Ruined Vale: cut masonry, broken to different heights, with ivy
  cypress:(c,x,y,hh,h2,inner)=>{const hgt=10+Math.round(hh*16),st=c.jit(pick([0xa09a88,0x8a8678,0x7a7668],h2),hh);if(inner)return capOnly(c,x,y,hgt,10,st);
    c.box(x,y,0,20,20,Math.min(hgt,12),st);if(hgt>12)c.box(x+(h2-.5)*2,y,12,18,19,hgt-12,c.jit(st,h2));if(h2>.7)c.box(x,y+9.6,2,14,1.2,Math.min(hgt-2,14),c.jit(0x3e6a48,hh));return hgt},
  // Rustleaf Woods: riveted iron plates gone to rust, autumn leaves on top
  maple:(c,x,y,hh,h2,inner)=>{const iron=c.jit(pick([0x7a4a2a,0x8a5a32,0x5c3a24],hh),h2),leaf=c.jit(pick(c.th.canopy,h2),hh);if(inner)return capOnly(c,x,y,26,10,leaf);c.box(x,y,0,20,20,18,iron);
    for(const [a,b] of [[-7,-7],[7,-7],[-7,7],[7,7]])c.box(x+a,y+b,16,2,2,2.4,0xc8a070);c.box(x,y,18,20,20,8,leaf);if(hh>.85){c.box(x,y,26,12,12,5,c.jit(leaf,h2));return 31}return 26},
  // Midnight Warrens: dark rock threaded with roots, glowing crystals breaking through
  root:(c,x,y,hh,h2,inner)=>{const hgt=20+Math.round(hh*6),st=c.jit(pick([0x2a2438,0x3b3350],h2),hh);if(inner)return capOnly(c,x,y,hgt,12,st);c.box(x,y,0,20,20,hgt,st);
    if(h2>.6)c.box(x+(hh-.5)*10,y,hgt-10,3,21,3,c.jit(0x4a3524,hh));if(hh>.84){const g=c.hex(c.th.glow||'#70c0a8');c.glow(x,y,hgt,5,5,12,g);c.glow(x+5,y+3,hgt,3,3,7,g);return hgt+12}return hgt},
  // Blightmoor: thorned obsidian with violet cracks that glow
  thorn:(c,x,y,hh,h2,inner)=>{const st=c.jit(pick([0x2a2438,0x3a2f5a],h2),hh);if(inner)return capOnly(c,x,y,20,12,st);c.box(x,y,0,20,20,20,st);
    if(h2<.14)c.glow(x,y-10.2,4+hh*10,12,1,2,0xc080ff);if(hh>.6){c.box(x+(h2-.5)*8,y,20,3,3,10,0x4c3a70);c.box(x-4,y+4,20,2,2,6,0x6a4c9a);return 30}return 20},
  // The Last Night: black basalt split by lava cracks, iron spikes along the top
  spire:(c,x,y,hh,h2,inner)=>{const st=c.jit(pick([0x1a1626,0x2a2438],h2),hh);if(inner)return capOnly(c,x,y,22,12,st);c.box(x,y,0,20,20,22,st);
    if(h2<.22){c.glow(x,y+10.2,2+hh*14,14,1,2.4,0xe8463f);c.glow(x+10.2,y,4+h2*30,1,10,2,0xf0a040)}if(hh>.7){c.box(x,y,22,4,4,14,0x0d0b14);c.box(x,y,36,2,2,4,0x3a1418);return 40}return 22}
};
/* st: the same stage record Pixel 3D gets ({map,ground,MW,MH,T,chunks,props,biome}); th: the stage theme.
   light (phones, Phase 9): plants in blocks VOX_LIGHT times larger, no grass tufts, pebbles, puddles or flowers, one slab
   per pavement tile and fewer shore stones. Walls, bridges, water edges and stage shapes stay, so the play area reads the same. */
export const VOX_LIGHT=1.8;
export function buildVoxel(st,th,light=false){
  const {map,MW,MH,T}=st,root=new Group(),L=[];
  const box=(x,y,z,w,d,h,col)=>L.push(x,y,z+h/2,w,d,h,col);
  const gc=groundCanvas(st),tex=new CanvasTexture(gc.canvas);tex.minFilter=tex.magFilter=NearestFilter;tex.colorSpace=NoColorSpace;tex.generateMipmaps=false;
  const gm=new MeshLambertMaterial({map:tex}),gg=new PlaneGeometry(MW*T,MH*T).scale(1,-1,1),ground=new Mesh(gg,gm);ground.position.set(MW*T/2,MH*T/2,0);ground.receiveShadow=true;root.add(ground);
  // walls: 2×2 columns per wall tile in the stage's own style (WALL_STYLE: hedges, pine rows, willow banks, barrow
  // stones, mushroom banks, broken masonry, rusted iron, crystal rock, thorned obsidian, lava-cracked basalt), about the
  // 26-unit wall of Pixel 3D; inner tiles keep only the top. top[] holds each wall tile's height for trees on walls.
  const GL=[],glowBox=(x,y,z,w,d,h,col)=>GL.push(x,y,z+h/2,w,d,h,col),kits=new Map();
  const B=st.biome||{w:['#6a6a6a','#5a5a5a','#3a3a3a'],leaf:['#3f9048','#2f7a3f']},isWall=(x,y)=>x<0||y<0||x>=MW||y>=MH||!!map[y*MW+x];
  const style=WALL_STYLE[th.tree]||WALL_STYLE.oak,top=new Float32Array(MW*MH),wc={th,B,box,glow:glowBox,jit,hex};
  for(let ty=0;ty<MH;ty++)for(let tx=0;tx<MW;tx++){if(!map[ty*MW+tx])continue;
    const inner=isWall(tx-1,ty)&&isWall(tx+1,ty)&&isWall(tx,ty-1)&&isWall(tx,ty+1);let hi=0;
    for(let j=0;j<2;j++)for(let i=0;i<2;i++){const x=tx*T+10+i*20,y=ty*T+10+j*20;hi=Math.max(hi,style(wc,x,y,hash(tx*2+i,ty*2+j),hash(x,y),inner))}
    top[ty*MW+tx]=hi}
  // water edges: a low bank of earth and stones along every land side that meets water, so the water sits lower
  {const gnd=st.ground||[],bank=new Color(hex(th.gnd)).lerp(new Color(th.tree==='spire'?0x0d0b14:0x4a3a2a),.55).getHex(),stone=th.tree==='spire'?0x2a2438:0x7a7a80,isWater=(x,y)=>x>=0&&y>=0&&x<MW&&y<MH&&!map[y*MW+x]&&gnd[y*MW+x]===3;
    for(let ty=0;ty<MH;ty++)for(let tx=0;tx<MW;tx++){const i=ty*MW+tx;if(map[i]||gnd[i]===3||gnd[i]===4)continue;
      for(const [dx,dy] of [[1,0],[-1,0],[0,1],[0,-1]]){if(!isWater(tx+dx,ty+dy))continue;
        for(let k=0;k<4;k+=light?2:1){const h=hash(tx*5+k,ty*3+dx*7+dy*11),along=-15+k*10,cx=tx*T+20+dx*18+(dy?along:0),cy=ty*T+20+dy*18+(dx?along:0),w=dx?4:10,d=dx?10:4;
          box(cx,cy,0,w+(dx?h*2:0),d+(dy?h*2:0),1.6+h*2.4,jit(h>.8?stone:bank,h))}}}}
  // ---- vegetation: the stage theme's own 3D kit (Pixel 3D), turned into blocks ----
  // Each kind and variant is voxelised once (VOX_SIZE units a block), then placed on every spot the 2D map uses,
  // turned by a quarter step so the block grid stays square to the camera. Trees on wall tiles stand on the wall.
  const kitVox=(kind,v)=>{const k=kind+'|'+v;if(kits.has(k))return kits.get(k);const g=kitGeometry(kind,th,v),size=(VOX_SIZE[kind]||VOX_SIZE.extra)*(light?VOX_LIGHT:1);
    const out=g?{size,solid:g.solid?voxelizeGeometry(g.solid,size):[],glow:g.glow?voxelizeGeometry(g.glow,size):[]}:null;if(g){g.solid&&g.solid.dispose();g.glow&&g.glow.dispose()}kits.set(k,out);return out};
  const baseZ=(x,y)=>{const tx=Math.floor(x/T),ty=Math.floor(y/T);return tx>=0&&ty>=0&&tx<MW&&ty<MH&&map[ty*MW+tx]?top[ty*MW+tx]||26:0};
  const place=(kind,v,x,y)=>{const kv=kitVox(kind,((v|0)%3+3)%3);if(!kv)return false;const q=(hash(x|0,y|0)*4)|0,z0=baseZ(x,y),sz=kv.size;
    const put=(arr,list)=>{for(let i=0;i<arr.length;i+=4){let a=arr[i],b=arr[i+1];if(q===1){const t=a;a=-b;b=t}else if(q===2){a=-a;b=-b}else if(q===3){const t=a;a=b;b=-t}
      list(x+a,y+b,z0+arr[i+2]-sz/2,sz,sz,sz,arr[i+3])}};put(kv.solid,box);put(kv.glow,glowBox);return true};
  for(const p of st.props){if(p.t==='lamp')continue;if(!place(p.t,p.v,p.x,p.y)&&p.t==='reed')place('reed',p.v,p.x,p.y)}
  // the stage's scattered scenery (stones, stumps, webs, bones, columns, crystals, lava…), placed as in Pixel 3D
  for(const e of scatterExtras(th,st,st.avoid||[]))place(e.t,e.v,e.x,e.y);
  // ---- ground details: grass tufts, pebbles, mud and puddles, plank bridges, stones on the shore, fallen logs ----
  const F=th.flower.map(hex),G=th.grass.map(hex),gnd=st.ground||[],water=i=>gnd[i]===3,open=i=>!map[i];
  // pavement stone per stage: the theme's ground tone mixed toward grey
  const pave=[.25,.4,.55].map(k=>new Color(hex(th.gnd)).lerp(new Color(0x8a8a88),.5+k*.3).multiplyScalar(.85+k*.3).getHex());
  for(let ty=1;ty<MH-1;ty++)for(let tx=1;tx<MW-1;tx++){const i=ty*MW+tx;if(!open(i))continue;const gt=gnd[i],x0=tx*T,y0=ty*T,h=hash(tx*7,ty*13);
    if(light&&gt!==2&&gt!==4)continue;// light: grass, paths and shore keep only the ground picture
    if(!gt){// grass: tufts of three blades, a few flowers, now and then a fallen log
      for(let k=0;k<2;k++){const hk=hash(tx*31+k,ty*17-k);if(hk>.55)continue;const x=x0+4+hash(tx,ty+k*9)*32,y=y0+4+hash(ty+k*5,tx)*32,c=G[(hk*G.length*1.9|0)%G.length];
        for(let b=0;b<3;b++)box(x+(b-1)*2.4,y+(b%2)*1.6,0,2,2,3+hash(x+b,y)*5,jit(c,hash(y+b,x)))}
      if(h<.012){const len=26+hash(tx,ty)*14,yy=y0+20;box(x0+20,yy,0,len,6,6,jit(hex(th.trunk),h));box(x0+20+len/2+.6,yy,.5,1.2,5,5,0xc8a070);box(x0+20-len/2-.6,yy,.5,1.2,5,5,0xc8a070)}}
    else if(gt===1){// dirt path: pebbles, and puddles after rain
      if(h<.3)box(x0+6+hash(ty,tx)*28,y0+6+hash(tx+3,ty)*28,0,2.5,2,1.6,jit(0x8a8070,h));
      if(h>.96){const w=10+hash(tx,ty+1)*10;box(x0+20,y0+20,0,w,w*.7,.6,0x7f9cb0);box(x0+18,y0+18,.6,w*.4,w*.25,.2,0xb8d4e4)}}
    else if(gt===2){// stone pavement: a staggered course of cobbles in the stage's stone colour, worn and mossy here and
      // there, with a kerb where it meets grass
      const S=pave,row=k=>((k%2)?5:0);if(light){box(x0+20,y0+20,0,39,39,.9,jit(S[(h*S.length*3|0)%S.length],h));continue}
      for(let j=0;j<4;j++)for(let i=0;i<5;i++){const cx=x0+row(j)+i*10-2.5,cy=y0+5+j*10;if(cx<x0||cx>x0+40)continue;const hc=hash(tx*13+i*7,ty*17+j*5),w=Math.min(9.2,x0+40-cx+4.6);
        box(cx+.0,cy,0,Math.max(3,w),9.2,.7+hc*.6,jit(hc>.93?0x5a7a48:S[(hc*S.length*3|0)%S.length],hc))}
      for(const [dx,dy] of [[1,0],[-1,0],[0,1],[0,-1]]){const j2=(ty+dy)*MW+tx+dx;if(!open(j2)||gnd[j2]!==0)continue;if(dx)box(x0+20+dx*19.5,y0+20,0,1.6,40,1.8,jit(S[0],h));else box(x0+20,y0+20+dy*19.5,0,40,1.6,1.8,jit(S[0],h))}}
    else if(gt===4){// bridge: planks across the way it runs, rails and posts along the water on both sides
      const ns=water((ty-1)*MW+tx)||water((ty+1)*MW+tx);
      for(let k=0;k<4;k++){if(ns)box(x0+5+k*10,y0+20,0,9,40,2.2,k%2?0x8a6a40:0x7a5a34);else box(x0+20,y0+5+k*10,0,40,9,2.2,k%2?0x8a6a40:0x7a5a34)}
      if(ns){for(const s of [-1,1]){const xx=x0+20+s*19;box(xx,y0+20,7,2.4,40,2.4,0x5a3e24);box(xx,y0+3,0,3,3,10,0x4a3020);box(xx,y0+37,0,3,3,10,0x4a3020)}}
      else{for(const s of [-1,1]){const yy=y0+20+s*19;box(x0+20,yy,7,40,2.4,2.4,0x5a3e24);box(x0+3,yy,0,3,3,10,0x4a3020);box(x0+37,yy,0,3,3,10,0x4a3020)}}}
    else if(gt===3){// water edge: a few stones where the shore meets land
      const shore=[i-1,i+1,i-MW,i+MW].some(j=>open(j)&&!water(j)&&gnd[j]!==4);if(shore&&h<.18)box(x0+20+(hash(tx,ty)-.5)*28,y0+20+(hash(ty,tx)-.5)*28,-1,6,5,3,jit(0x7a7a80,h))}}
  // scattered flower blocks on open grass, as decoration only
  if(!light)for(let i=0;i<gc.grass.length;i+=2){const cx=gc.grass[i],cy=gc.grass[i+1],h=hash(cx*3,cy*7);if(h>.03)continue;
    box(cx*CELL+5,cy*CELL+5,0,3,3,4+h*30,0x3f7a3a);box(cx*CELL+5,cy*CELL+5,4+h*30,4,4,3,F[(hash(cy,cx)*F.length)|0]||F[0])}
  const bm=chunkedBlocks(L,GL);root.add(bm);root.userData.blocks=bm.userData.count;root.userData.light=!!light;
  root.userData.dispose=()=>{bm.userData.dispose();gg.dispose();gm.dispose();tex.dispose()};
  return root;
}

/* ---- block-built characters ----
   Every model has the same jointed parts (legs, arms, head, a body that can tilt), so one set of poses moves them all:
   the Detective, his Wolf Form, and minions built from their rig record (the same colours and parts as their sprites). */
const DET={skin:0xf0c8a0,hair:0x3a2a20,hat:0x6b5540,band:0x3a2c20,coat:0xd2b486,coatD:0xb89a6c,shirt:0x39404e,tie:0x8a2a2a,legs:0x4a4238,shoe:0x20232c,eye:0x1c2430,gun:0x2a2c34};
const CHAR_GLOW=.28;
/* ---- Chibi art to voxels ----
   art: {w,h,front,side,back (RGBA pixels from the game's own chibi drawings), cx,sx (centre columns of the front and
   side views), top (the row that sits at z 0), k (model units per pixel)}. A block exists where both the front and the
   side view are solid (a visual hull); each outside block takes its colour from the view that faces it, so eyes,
   faces, masks, hats, hair and armour come out exactly as drawn. step>1 samples every step pixels (big forms). */
export function hullVoxels(a,step=1){
  const {w,h,front:F,side:S,back:B,cx,sx,top,k}=a,op=(I,x,y)=>x>=0&&y>=0&&x<w&&y<h&&I[(y*w+x)*4+3]>100,col=(I,x,y)=>{const i=(y*w+x)*4;return(I[i]<<16)|(I[i+1]<<8)|I[i+2]};
  const nx=Math.ceil(w/step),ny=Math.ceil(h/step),grid=new Uint8Array(nx*nx*ny),at=(fx,sz,y)=>grid[(y*nx+sz)*nx+fx],c=q=>q*step+(step>>1);
  for(let y=0;y<ny;y++)for(let fx=0;fx<nx;fx++){if(!op(F,c(fx),c(y)))continue;for(let sz=0;sz<nx;sz++)if(op(S,c(sz),c(y)))grid[(y*nx+sz)*nx+fx]=1}
  const out=[],size=step*k;
  for(let y=0;y<ny;y++)for(let sz=0;sz<nx;sz++)for(let fx=0;fx<nx;fx++){if(!at(fx,sz,y))continue;
    const fr=sz+1>=nx||!at(fx,sz+1,y),bk=sz===0||!at(fx,sz-1,y),sd=fx===0||fx+1>=nx||!at(fx-1,sz,y)||!at(fx+1,sz,y),tp=y===0||!at(fx,sz,y-1),bt=y+1>=ny||!at(fx,sz,y+1);
    if(!fr&&!bk&&!sd&&!tp&&!bt)continue;
    const px=c(fx),py=c(y),pz=c(sz),bx=Math.round(2*cx-px-1);let colour;
    if(fr)colour=col(F,px,py);else if(bk)colour=op(B,bx,py)?col(B,bx,py):col(F,px,py);
    // a face belongs on the front only: the front half of each side takes the front view's edge colour (skin, hair,
    // hat) instead of the profile drawing, whose eye and mouth would otherwise show on both cheeks
    else if(sd&&!tp&&pz>=sx-(a.face||0))colour=col(F,px,py);else colour=col(S,pz,py);
    out.push((pz-sx)*k,(px-cx)*k,(top-py)*k,colour)}
  return{list:out,size};
}
/* A flat chibi drawing (a weapon) given a little thickness: every solid pixel is a block, 3 blocks deep */
export function extrudeVoxels(a){const {w,h,front:F,ax,ay,k,z0}=a,out=[];
  for(let y=0;y<h;y++)for(let x=0;x<w;x++){const i=(y*w+x)*4;if(F[i+3]<=100)continue;const colour=(F[i]<<16)|(F[i+1]<<8)|F[i+2];for(let d=-1;d<=1;d++)out.push((x-ax)*k,d*k,z0-(y-ay)*k,colour)}
  return{list:out,size:k}}
/* Voxel material: lit, with more of its own light than the block body (the chibi art already has its shading drawn
   in, and faces turned to the camera are on the sun's far side), and a flash uniform for hits */
const VOX_GLOW=.55,HEAD_TILT=-.3;
function voxMat(){const m=new MeshLambertMaterial({color:0xffffff}),u={value:0};m.userData.flash=u;
  m.onBeforeCompile=sh=>{sh.uniforms.uFlash=u;sh.fragmentShader='uniform float uFlash;\n'+sh.fragmentShader.replace('#include <emissivemap_fragment>','#include <emissivemap_fragment>\n\ttotalEmissiveRadiance+=diffuseColor.rgb*'+VOX_GLOW.toFixed(2)+'+vec3(uFlash);')};return m}
const VOXGEO=flipBox(1,1,1);
function voxMesh(M,v){const n=v.list.length/4,mat=voxMat(),m=new InstancedMesh(VOXGEO,mat,Math.max(1,n)),o=new Object3D(),c=new Color();
  for(let i=0;i<n;i++){const j=i*4;o.position.set(v.list[j],v.list[j+1],v.list[j+2]);o.scale.setScalar(v.size);o.updateMatrix();m.setMatrixAt(i,o.matrix);c.setHex(v.list[j+3]);m.setColorAt(i,c)}
  m.count=n;m.castShadow=true;m.instanceMatrix.needsUpdate=true;if(m.instanceColor)m.instanceColor.needsUpdate=true;
  if(M){(M.vmats||(M.vmats=[])).push(mat);(M.vmeshes||(M.vmeshes=[])).push(m)}return m}
const HULL=new WeakMap(),hullOf=(a,step)=>{let v=HULL.get(a);if(!v){v=hullVoxels(a,step);HULL.set(a,v)}return v};
function charMat(c){const m=new MeshLambertMaterial({color:c});m.emissive.setHex(c).multiplyScalar(CHAR_GLOW);m.userData.base=m.emissive.clone();return m}
function rigBase(){
  // a little of their own light (CHAR_GLOW) keeps faces turned towards the camera from going dark in the sun's shade
  const mats=new Map(),geos=[],glows=new Map(),mat=c=>{if(!mats.has(c))mats.set(c,charMat(c));return mats.get(c)},
    glowMat=c=>{if(!glows.has(c))glows.set(c,new MeshBasicMaterial({color:c}));return glows.get(c)};
  // glow parts (eyes, orbs, visors) stay bright and are left out of the hit flash
  const part=(parent,w,d,h,c,x,y,z,glow)=>{const g=flipBox(w,d,h);geos.push(g);const m=new Mesh(g,glow?glowMat(c):mat(c));m.position.set(x,y,z);m.castShadow=!glow;parent.add(m);return m};
  const root=new Group(),body=new Group(),inner=new Group();root.add(body);body.position.z=24;body.add(inner);inner.position.z=-24;
  const limb=(x,y,z)=>{const g=new Group();g.position.set(x,y,z);inner.add(g);return g};
  const M={root,body,inner,part,limb,mats,lean:0,wpn:null,wpnG:null,dispose(){geos.forEach(g=>g.dispose());mats.forEach(m=>m.dispose());glows.forEach(m=>m.dispose());(M.vmeshes||[]).forEach(m=>{m.material.dispose();m.dispose()})}};return M;
}
/* Weapons: every weapon a hero can hold (all 30 pickups plus the heroes' own), as boxes in the right hand's frame:
   the hand is at z -14, the weapon runs down the arm (forward when the arm is raised). The shield goes on the left arm. */
const WD=0x6a4a2a,WD2=0x4a3020,STEEL=0xa8b0b8,GUN=0x2a2c34,GOLD=0xd9a22a;
const WEAPON_BOXES={
  knife:[[1.4,1,8,STEEL,1,0,-19.5],[2,2,3,WD2,1,0,-15.5]],
  cane:[[1.6,1.6,16,0x20222c,1,0,-22],[3,3,2,GOLD,1,0,-14.5]],
  baton:[[2,2,12,0x20222c,1,0,-20]],
  pin:[[3,3,11,0xc8a070,1,0,-20.5],[1.4,1.4,3,WD,1,0,-14],[1.4,1.4,3,WD,1,0,-27.5]],
  wrench:[[2,1.4,12,STEEL,1,0,-20],[2,5,3,STEEL,1,0,-27]],
  hook:[[1.6,1.6,14,0x555a60,1,0,-21],[1.6,4,1.6,0x555a60,1,1.6,-28]],
  torch:[[3,3,8,GUN,1,0,-18],[3.4,3.4,1.2,0xfff6c0,1,0,-22.6,1]],
  money:[[6,6,6,0x8a7a40,1,0,-19],[2,2,2,0x5a4a28,1,0,-15.4]],
  gavel:[[1.6,1.6,10,WD,1,0,-19],[3,7,3,WD2,1,0,-25]],
  bat:[[2.4,2.4,12,0xc89a60,1,0,-20],[3.4,3.4,7,0xc89a60,1,0,-28.5]],
  shovel:[[1.6,1.6,16,WD,1,0,-22],[1,6,7,STEEL,1,0,-32.5]],
  cleaver:[[1.8,1.8,5,WD2,1,0,-16],[1.2,8,10,STEEL,1,2.5,-23]],
  axe:[[2,2,16,0xb02020,1,0,-22],[1.2,8,6,STEEL,1,3,-28]],
  pistol:[[3,2.4,9,GUN,1.2,0,-19],[4,2.4,2.6,GUN,3.4,0,-15.2]],
  wind:[[5.4,5.4,4.4,'wc',0,0,-14.4,1]],
  camera:[[5,4,4,GUN,1.5,0,-17],[1.5,2.5,2.5,0x6fd6ff,4.2,0,-17,1]],
  tommy:[[3,2.4,13,GUN,1.2,0,-21],[4,4,4,GUN,1.2,0,-19],[2,2,3,WD,1.2,0,-14.5]],
  blaster:[[3.4,3,10,0x6a7078,1.2,0,-19.5],[3,3,2,'wc',1.2,0,-25.5,1]],
  candle:[[2.4,2.4,6,0xe8e0d0,1,0,-17],[1.6,1.6,2.4,'wc',1,0,-21.4,1]],
  book:[[6,2,8,'wc',2,0,-16],[6.2,1,7.4,0xe8e0d0,2,1.2,-16]],
  flask:[[4,4,5,'wc',1.5,0,-17.5,1],[1.6,1.6,2.4,0xd8d4c8,1.5,0,-14.6]],
  orb:[[5,5,5,'wc',1.5,0,-17.5,1]],
  sword:[[2.4,1.2,18,'wc',1,0,-23],[2,6,1.4,WD2,1,0,-14.6]],
  scythe:[[1.6,1.6,20,WD2,1,0,-24],[1,10,2,STEEL,1,4,-34]],
  hammer:[[1.8,1.8,14,WD,1,0,-20],[6,9,6,0x7a7a80,1,0,-27]],
  trident:[[1.6,1.6,20,0x4a8aa0,1,0,-24],[1,1,5,STEEL,1,0,-36],[1,1,4,STEEL,1,2.5,-35],[1,1,4,STEEL,1,-2.5,-35]],
  staff:[[2,2,22,WD,1,0,-25],[3.4,3.4,3.4,'wc',1,0,-37.5,1]],
  bow:[[1.2,1.6,22,WD,2.5,0,-15],[1,1,22,0xe8e0d0,1,0,-15]],
  spear:[[1.6,1.6,24,WD,1,0,-26],[2,2,4,STEEL,1,0,-40]],
  censer:[[1,1,6,0x8a8a8a,1,0,-17],[4,4,4,GOLD,1,0,-22]],
  herb:[[2,2,8,0x3f7a3a,1,0,-18],[4,4,3,0x6fbf4a,1,0,-23]],
  cards:[[3,1,4,0xeeeae0,2,0,-16],[3,1,4,0xa01818,2.4,1,-16.4]],
  medkit:[[6,3,5,0xeeeae0,1,0,-17],[1,1.2,3,0xc82828,2.6,0,-17]],
  shield:[[2,12,14,'wc',2.6,0,-10]]
};
const WEAPON_WC={wind:0x6fe8ff,blaster:0x3ac85a,candle:0xa050d8,book:0x5a3a7a,flask:0x3ac85a,orb:0xa050d8,sword:0x5a3a8a,staff:0x6fe0a0,shield:0x6a7488};
/* a second weapon in the left hand (the Gunslinger's Dual Guns): the chibi weapon drawing given thickness, or nothing */
function setOff(M,art){if(M.offA===art)return;M.offA=art;M.alpha=undefined;
  if(M.offG){M.offG.parent.remove(M.offG);M.offG.traverse(o=>{if(o.isInstancedMesh){o.material.dispose();o.dispose()}});M.offG=null}
  if(!art||!M.armL)return;const g=new Group();M.armL.add(g);M.offG=g;let v=HULL.get(art);if(!v){v=extrudeVoxels(art);HULL.set(art,v)}g.add(voxMesh(null,v))}
function setWeapon(M,w,wc,art){
  if(M.wpn===w&&M.wpnC===wc&&M.wpnA===art)return;M.wpn=w;M.wpnC=wc;M.wpnA=art;M.alpha=undefined;
  if(M.wpnG){M.wpnG.parent.remove(M.wpnG);M.wpnG.traverse(o=>{if(o.isMesh&&o.geometry!==VOXGEO)o.geometry.dispose();if(o.isInstancedMesh){o.material.dispose();o.dispose()}})}
  M.wpnG=null;
  // the chibi weapon drawing, given thickness, held in the right hand (the shield on the left arm)
  if(art){const g=new Group();(w==='shield'?M.armL:M.armR).add(g);M.wpnG=g;if(w==='shield'){g.rotation.z=Math.PI/2;g.position.set(3,2,4)}// the shield faces forward on the left arm
    let v=HULL.get(art);if(!v){v=extrudeVoxels(art);HULL.set(art,v)}const m=voxMesh(null,v);g.add(m);M.wpnMat=m.material;return}
  const list=WEAPON_BOXES[w];if(!list)return;
  const g=new Group();(w==='shield'?M.armL:M.armR).add(g);M.wpnG=g;
  const col=wc||WEAPON_WC[w]||0xa8b0b8;
  for(const b of list){const geo=flipBox(b[0],b[1],b[2]),c=b[3]==='wc'?col:b[3],m=new Mesh(geo,b[7]?new MeshBasicMaterial({color:c}):charMat(c));m.position.set(b[4],b[5],b[6]);m.castShadow=!b[7];if(!b[7])M.mats.set('w'+M.mats.size,m.material);g.add(m)}
}
function detectiveModel(art){
  const M=rigBase(),{part,limb,inner}=M;
  M.legL=limb(0,3.6,14);M.legR=limb(0,-3.6,14);
  for(const l of [M.legL,M.legR]){part(l,5.5,5,12,DET.legs,0,0,-6);part(l,8,6,3,DET.shoe,1.2,0,-12.5)}
  part(inner,10,14,7,DET.coatD,0,0,11.5);part(inner,10,14,15,DET.coat,0,0,22.5);// coat skirt and body
  part(inner,1,5,11,DET.shirt,5.2,0,23);part(inner,1.2,1.8,8,DET.tie,5.6,0,22.5);part(inner,10.6,14.6,1.6,DET.band,0,0,16);
  M.armL=limb(0,9,29);M.armR=limb(0,-9,29);
  for(const a of [M.armL,M.armR]){part(a,4.6,4.6,13,DET.coat,0,0,-6.5);part(a,4,4,3,DET.skin,0,0,-14.3)}
  const head=M.head=limb(0,0,30.5);
  if(art&&art.head){head.position.z=29.5;M.headTilt=HEAD_TILT;head.add(voxMesh(M,hullOf(art.head)));setWeapon(M,'pistol');return M}
  part(head,14,14,13,DET.skin,0,0,6.5);part(head,6,14.4,6,DET.hair,-4.4,0,8);part(head,14.4,14.4,2,DET.hair,-.2,0,12.4);
  part(head,1,2.4,2.8,DET.eye,7.1,3.2,6.8);part(head,1,2.4,2.8,DET.eye,7.1,-3.2,6.8);part(head,1,3.2,.8,DET.hair,7.1,3.2,8.9);part(head,1,3.2,.8,DET.hair,7.1,-3.2,8.9);part(head,1,7,2.2,0xc89878,7.1,0,2.2);part(head,1,3,1,0x8a4a3a,7.2,0,3.4);
  const hat=new Group();hat.position.set(-1.5,0,14);hat.rotation.y=-.18;head.add(hat);// tipped back so the face shows
  part(hat,17,17,1.6,DET.hat,0,0,0);part(hat,11.6,11.6,6,DET.hat,0,0,3.6);part(hat,12,12,1.6,DET.band,0,0,1.4);part(hat,11.6,4,1.4,0x5a4632,0,0,6.6);
  setWeapon(M,'pistol');return M;
}
/* Forms drawn in 2D by code (Wolf Form, Fire Truck) become voxels whole: each pose is one frame of a flipbook */
function formModel(){const root=new Group(),M={root,form:1,frames:new Map(),vmats:[],vmeshes:[],dispose(){M.vmeshes.forEach(m=>{m.material.dispose();m.dispose()})}};return M}
function formFrame(M,art){let m=M.frames.get(art);if(!m){m=voxMesh(M,hullOf(art,art.step||2));M.root.add(m);M.frames.set(art,m)}return m}
/* Wolf Form: the Detective as an upright werewolf in his police cap and navy coat, leaning into a fast stride */
const WOLF={navy:0x26304a,navyD:0x18203a,navyL:0x34405e,fur:0x4a3020,furL:0x8a6a4a,furD:0x2a1a10,boot:0x3a2414,claw:0xf0ead8,eye:0xffd040,gold:0xe8c95c,nose:0x101010};
function wolfModel(){
  const M=rigBase(),{part,limb,inner}=M;M.lean=.22;
  M.legL=limb(0,4.2,15);M.legR=limb(0,-4.2,15);
  for(const l of [M.legL,M.legR]){part(l,6.5,6,8,WOLF.navyD,0,0,-4);part(l,5.5,5.5,6,WOLF.navy,-1.5,0,-10);part(l,9,6.5,3,WOLF.boot,1.8,0,-13.6)}
  part(inner,12,16,8,WOLF.navy,0,0,13);part(inner,12,17,16,WOLF.navy,0,0,25);// coat skirt and body
  part(inner,1,7,13,WOLF.furL,6.3,0,25);part(inner,1.3,2,9,0x8a2a2a,6.9,0,25);part(inner,12.6,17.4,1.8,WOLF.navyD,0,0,18.5);// furry chest, tie, belt
  part(inner,4,12,5,WOLF.fur,-6,0,33);// shoulder fur
  const tail=new Group();tail.position.set(-6.5,0,15);tail.rotation.y=.9;inner.add(tail);part(tail,5,5,14,WOLF.fur,0,0,-6);part(tail,4,4,5,WOLF.furL,0,0,-14);
  M.armL=limb(0,11,32);M.armR=limb(0,-11,32);
  for(const a of [M.armL,M.armR]){part(a,5.5,5.5,14,WOLF.navy,0,0,-7);part(a,5.5,5.5,4,WOLF.fur,0,0,-15.5);for(let k=-1;k<=1;k++)part(a,1,1.2,3.5,WOLF.claw,2.6,k*1.8,-19)}
  const head=M.head=limb(1,0,33.5);
  part(head,13,13,12,WOLF.fur,0,0,6);part(head,8,8,6,WOLF.furL,9,0,3.5);part(head,2,3,2,WOLF.nose,13.2,0,5.6);part(head,6,7,1.6,WOLF.claw,9.5,0,1.2);// head, snout, nose, teeth
  part(head,1,2.2,2.2,WOLF.eye,6.6,3.2,8);part(head,1,2.2,2.2,WOLF.eye,6.6,-3.2,8);
  part(head,3,3,6,WOLF.fur,-2,4.6,14);part(head,3,3,6,WOLF.fur,-2,-4.6,14);// ears
  const cap=new Group();cap.position.set(0,0,12.4);cap.rotation.y=-.12;head.add(cap);
  part(cap,13.6,13.6,4,WOLF.navy,-1,0,1.6);part(cap,6,12,1.2,0x101018,6,0,0);part(cap,1,3,3,WOLF.gold,5.9,0,2.4);
  return M;
}
/* Heroes, minions and anyone else with a rig record: s skin, h/hs hair, hat/hc, m/mc mask, o outfit, t/t2 colours,
   b legs, f feet, cp cape, w/wc weapon. Each record becomes the same kind of block body, so a new character needs no
   extra work; HERO_EXTRA adds the details a rig record cannot say (wings, metal limbs, quivers). */
const hx=v=>v?parseInt(String(v).replace('#','').slice(0,6),16):0;
function rigModel(sp,name,art){
  const M=rigBase(),{part,limb,inner}=M,S=hx(sp.s)||0xf0c8a0,Hr=hx(sp.h)||0x3a2a20,T1=hx(sp.t)||0x555566,T2=hx(sp.t2)||0xdddddd,Bl=hx(sp.b)||0x39404e,F=hx(sp.f)||0x20232c,HC=hx(sp.hc)||0x333333,MC=hx(sp.mc),WC=hx(sp.wc);
  const o=sp.o||'shirt',robe=o==='robe'||o==='dress',coat=o==='coat';
  M.legL=limb(0,3.6,13);M.legR=limb(0,-3.6,13);
  for(const l of [M.legL,M.legR]){part(l,5.5,5,11,robe?T1:Bl,0,0,-5.5);part(l,7.5,6,2.6,F,1,0,-11.7)}
  if(robe)part(inner,10,14,9,T1,0,0,8.5);else if(coat)part(inner,10,14,6,T1,0,0,11)// robe or coat skirt
  part(inner,10,13.5,16,T1,0,0,21);// body
  // what the outfit shows on the front
  if(o==='ribs')for(let k=0;k<4;k++)part(inner,1,10,1.4,T2,5.3,0,16+k*3.2);
  else if(o==='hivis'){part(inner,10.4,13.9,2,T2,0,0,19);part(inner,10.4,13.9,2,T2,0,0,24);part(inner,10.4,2,10,T2,0,4,22);part(inner,10.4,2,10,T2,0,-4,22)}
  else if(o==='falcon'){part(inner,1,9,7,T2,5.3,0,23);part(inner,1,3,3,0xf0e8d8,5.6,0,25)}
  else if(o==='suit'){part(inner,1,4,12,0xeeeae0,5.3,0,22);part(inner,1.2,1.6,8,T2,5.7,0,22.5)}
  else if(o==='hoodie'){part(inner,1,8,4,T2,5.3,0,17);part(inner,6,15,4,T1,-3,0,29.5)}
  else if(o==='stripe2'){part(inner,10.4,13.9,2,T2,0,0,20);part(inner,10.4,13.9,2,T2,0,0,24)}
  else if(o==='vest'||o==='open'||coat||robe||o==='belt'||o==='sash')part(inner,1,4.5,13,T2,5.3,0,21.5);
  else part(inner,1,8,4,T2,5.3,0,25);
  part(inner,10.6,14.1,1.6,o==='belt'||o==='sash'?T2:0x2a2420,0,0,14.5);
  if(sp.cp)part(inner,1.6,13,17,hx(sp.cp),-5.8,0,20);
  M.armL=limb(0,8.8,28);M.armR=limb(0,-8.8,28);
  const fist=sp.w==='fist'&&WC;
  for(const a of [M.armL,M.armR]){part(a,4.4,4.4,12,T1,0,0,-6);part(a,4,4,3,fist?WC:S,0,0,-13.4)}
  const head=M.head=limb(0,0,29.5);
  // the full chibi head (big eyes, face, mask, hat) from the game's own drawing; boxes only without it
  if(art&&art.head){M.chibi=1;M.headTilt=HEAD_TILT;head.add(voxMesh(M,hullOf(art.head)))}else{
  const bald=sp.hs==='bald',glowFace=sp.m==='void';
  part(head,13.5,13.5,12.5,glowFace?(S||0x15161e):S,0,0,6.2);
  const covered=sp.hat==='hood'||sp.hat==='helm'||sp.hat==='riot'||sp.hat==='falcon'||sp.hat==='fire';
  if(!bald&&!covered){part(head,13.9,13.9,2.2,Hr,-.2,0,12);part(head,5,13.9,7,Hr,-4.4,0,7.5);if(sp.hs==='long'||sp.hs==='pony'||sp.hs==='bun'||sp.hs==='bob')part(head,4,sp.hs==='bob'?14:9,sp.hs==='long'?11:8,Hr,-7.6,0,sp.hs==='long'?2:3.5)}
  // face: skull sockets, void glow, goggles, glasses, visor or plain eyes
  const eyes=c=>{part(head,1,2.2,2.6,c,6.85,3,7);part(head,1,2.2,2.6,c,6.85,-3,7)};
  if(sp.m==='skull'){part(head,1,3.2,3.2,0x15161e,6.85,3,6.8);part(head,1,3.2,3.2,0x15161e,6.85,-3,6.8);part(head,1,1.6,1.6,0x15161e,6.85,0,3.6);for(let k=-1;k<=1;k++)part(head,1,1.4,1.6,0x2a2a32,6.85,k*2.6,1.2)}
  else if(sp.m==='void'){const g=MC||T2||0xa050d8;part(head,1,2.6,1.8,g,6.85,3,7,1);part(head,1,2.6,1.8,g,6.85,-3,7,1)}
  else if(sp.m==='goggles'){part(head,1.6,13.8,3.2,0x2a2a32,6.4,0,7.4);part(head,1.2,3.4,2.4,MC||0x6fd6ff,7.2,3,7.4,1);part(head,1.2,3.4,2.4,MC||0x6fd6ff,7.2,-3,7.4,1)}
  else if(sp.m==='glasses'){eyes(0x1c2430);part(head,1.2,11,1,0x2a2a32,7.1,0,8.4);part(head,1.2,3.2,3,0x9ad0e8,7.2,3,7,1);part(head,1.2,3.2,3,0x9ad0e8,7.2,-3,7,1)}
  else if(sp.m==='shade'){part(head,1.4,12,2.6,0x101014,7,0,7.2)}
  else if(sp.m==='falcon'){part(head,1.4,12,3,0x15161e,7,0,7.4);part(head,1.2,2.2,2.6,MC||0x6fe8ff,7.6,2.6,7.4,1);part(head,1.2,2.2,2.6,MC||0x6fe8ff,7.6,-2.6,7.4,1);part(head,1.2,2,2,MC||0x6fe8ff,7.6,0,6,1)}
  else if(sp.m==='domino'){part(head,1.2,11,2.6,MC||0x20222c,7,0,7.2);eyes(0xeeeae0)}
  else eyes(0x1c2430);
  if(sp.m==='bandana')part(head,1.2,13.8,4,MC||0x20222c,6.6,0,2.6);
  // headwear
  const hat=sp.hat;
  if(hat==='hood'){part(head,15,15.5,4,HC,-1,0,13.6);part(head,6,15.5,13,HC,-5.4,0,6.4);part(head,9,2,11,HC,1.8,7.3,6.2);part(head,9,2,11,HC,1.8,-7.3,6.2)}
  else if(hat==='helm'||hat==='riot'){part(head,14.8,14.8,8,HC,-.4,0,10.4);part(head,2,14.8,2,HC,7,0,7);if(hat==='riot')part(head,1,12,5,0x6a7488,7.6,0,5.4)}
  else if(hat==='fire'){part(head,15,15,5,HC,-.4,0,14.6);part(head,4,16.4,1.6,HC,-8,0,12.4);part(head,17,17,1.4,HC,-.4,0,12.2);part(head,1,5,4,0xe8b82a,7.6,0,15)}
  else if(hat==='falcon'){part(head,14.8,14.8,9,HC,-.4,0,10.6);part(head,6,2,9,0xeeeae0,-3,7.8,15);part(head,6,2,9,0xeeeae0,-3,-7.8,15);part(head,4,2,5,0xeeeae0,-6.5,8.4,20);part(head,4,2,5,0xeeeae0,-6.5,-8.4,20)}
  else if(hat==='horn'){part(head,3,3,6,HC,0,5.6,15);part(head,3,3,6,HC,0,-5.6,15);part(head,2.2,2.2,4,HC,1.5,6.5,19.5);part(head,2.2,2.2,4,HC,1.5,-6.5,19.5)}
  else if(hat==='antler')for(const sy of [1,-1]){part(head,2,2,7,HC,-1,sy*5,16);part(head,2,4,2,HC,-1,sy*7,19);part(head,2,2,5,HC,-1,sy*8.5,21.5);part(head,2,2,4,HC,1.6,sy*4.8,20)}
  else if(hat==='band')part(head,14.2,14.2,2,HC,0,0,10.6);
  else if(hat==='fedora'||hat==='bowler'||hat==='top'){part(head,17,17,1.6,HC,-1,0,13.2);part(head,11.6,11.6,hat==='top'?10:6,HC,-1,0,hat==='top'?18.8:16.8);if(sp.hb)part(head,12,12,1.6,hx(sp.hb),-1,0,14.8)}
  else if(hat){part(head,14.6,14.6,4,HC,-.5,0,14);if(hat==='cap'||hat==='police'||hat==='flat')part(head,6,12,1.2,HC,6,0,12.4)}
  }
  // extras on the head are left out when the chibi head (which already has them) is used
  if(HERO_EXTRA[name])HERO_EXTRA[name](M,(pa,...a)=>pa===M.head&&M.chibi?null:part(pa,...a),{S,T1,T2,HC,MC,WC});
  setWeapon(M,sp.w,WC);
  return M;
}
/* Details a rig record cannot say, per hero */
const HERO_EXTRA={
  Patriot:(M,part,c)=>{part(M.inner,4,15,3,0xb81e2a,1,0,29.6);part(M.inner,1.4,6,3,0xd82a2a,5.4,0,27)},// scarf, falcon chest
  Cyborg:(M,part)=>{part(M.armR,5,5,6,0x9aa4ae,0,0,-3);part(M.armL,5,5,6,0x9aa4ae,0,0,-3);part(M.inner,1,4,4,0x6fd6ff,5.4,0,24,1);part(M.head,1,2.6,2.6,0xff4040,7.1,-3,7.4,1)},// metal shoulders, core, red eye
  Guardian:(M,part,c)=>{part(M.head,2,2,5,c.T2,-1,0,18.5);part(M.inner,4,16,3,c.T2,0,0,29.6)},// crest, gold pauldrons
  Ranger:(M,part)=>{part(M.inner,3,4,13,0x6a4a2a,-6.4,-3,24);for(let k=0;k<3;k++)part(M.inner,1,1,3,0xe8e0d0,-6.4,-4.4+k*1.4,32)},// quiver and fletching
  Inventor:(M,part)=>{part(M.inner,4,10,10,0x6a4a2a,-7,0,23);part(M.inner,2,2,6,0x9aa4ae,-8,3,31)},// backpack and antenna
  Firefighter:(M,part)=>{part(M.inner,3,8,11,0xb8b0a0,-6.6,0,23)},// air tank
  Exorcist:(M,part)=>{part(M.inner,1,1.6,8,0xe8c95c,5.5,0,23);part(M.inner,1,5,1.6,0xe8c95c,5.5,0,25)},// cross
  Beastmaster:(M,part)=>{part(M.inner,6,15.5,3,0x8a6a4a,0,0,29.5)},// fur mantle
  Sage:(M,part)=>{part(M.head,1.6,9,5,0xb8b8b0,7,0,2)},// beard
  Chronomancer:(M,part)=>{part(M.inner,1,4.4,4.4,0xe8c95c,5.5,0,25);part(M.inner,1.2,.6,1.8,0x20222c,5.8,0,25.6)},// clock
  'Gravity Mage':(M,part)=>{part(M.inner,3,3,3,0xa050d8,0,10,36,1);part(M.inner,3,3,3,0xa050d8,0,-10,34,1)},// floating orbs
  Pyromancer:(M,part)=>{part(M.armL,3,3,3,0xff8a2a,0,0,-16.4,1);part(M.armR,3,3,3,0xff8a2a,0,0,-16.4,1)},// flame hands
  Phantom:(M,part)=>{part(M.inner,1,6,6,0x6fe0a0,5.4,0,23,1)},// spirit glow
  Voidwalker:(M,part)=>{part(M.inner,1,6,6,0x6a4ad8,5.4,0,23,1)},
  Illusionist:(M,part)=>{part(M.inner,1,1.6,3,0xa01818,5.7,0,27)},// red bow tie
  // two crossed ammo belts with brass rounds over the duster, and a purple bandana tail at the back of the head
  Gunslinger:(M,part)=>{for(const k of [-1,1])for(let i=0;i<5;i++){part(M.inner,1.2,2.2,2.2,0x3a2618,5.2,k*(3.6-i*1.8),25.5-i*2.4);part(M.inner,1.3,1,1,0xc8962a,5.8,k*(3.6-i*1.8),25.5-i*2.4)}part(M.head,1.4,3,6,0x7a3ab0,-6.4,1.5,8)}
};
/* ---- Quest objects and animals: blocks matching their 2D drawings (same colours and proportions) ----
   [w,d,h,colour,x,y,z0,anim,glow]: x faces forward, z0 is the bottom. A colour can be a name filled in per object
   (rune, gen, genlight) so the same model shows done and not done. anim: bob (floats and turns), flame (flickers),
   glow (pulses), walk (legs step). */
const PL=0x2a211a;
export const PROP_SHAPES={
  sheep:[[4,3,6,PL,-7,4,0,'walk'],[4,3,6,PL,-7,-4,0,'walk2'],[4,3,6,PL,7,4,0,'walk2'],[4,3,6,PL,7,-4,0,'walk'],[22,13,11,0xf0ece0,0,0,6],[16,11,3,0xe2dccc,-2,0,17],[9,9,8,0xf0ece0,12,0,11],[1,2,2,0x1a1626,16.6,2.4,15],[1,2,2,0x1a1626,16.6,-2.4,15],[3,2,4,0xd8d0c0,10,5.5,15],[3,2,4,0xd8d0c0,10,-5.5,15]],
  hound:[[3,3,7,0x5a3a20,-7,3,0,'walk'],[3,3,7,0x5a3a20,-7,-3,0,'walk2'],[3,3,7,0x5a3a20,7,3,0,'walk2'],[3,3,7,0x5a3a20,7,-3,0,'walk'],[22,9,9,0x8a6840,0,0,6],[9,8,8,0x8a6840,12,0,11],[5,5,4,0x6a4a28,17.5,0,11],[1.6,2,2,0x1a1626,20.2,0,13],[1,1.6,1.6,0x1a1626,15.6,2.4,16],[1,1.6,1.6,0x1a1626,15.6,-2.4,16],[3,2,5,0x5a3a20,10,4,17],[3,2,5,0x5a3a20,10,-4,17],[9,2.5,2.5,0x8a6840,-15,0,13]],
  parcel:[[18,14,14,0x8a6840,0,0,0],[18.4,2,14.4,0xc88a30,0,0,-.2],[2,14.4,14.4,0xc88a30,0,0,-.2],[18.6,14.6,1,0x4a3524,0,0,14]],
  flag:[[3,3,40,0x4a3524,0,0,0],[16,1.6,10,0xa8302a,9.5,0,30,'glow']],
  item:[[10,10,10,0xf0c23c,0,0,6,'bob'],[3.4,10.4,3.4,0xfff6c0,0,0,9,'bob',1]],
  totem:[[18,18,5,0x3a3644,0,0,0],[14,14,34,0x4e4a5a,0,0,0],[5,14.4,34,0x6a6574,-4.6,0,0],[1,6,6,'rune',7.3,0,24,'bob',1],[1,6,6,'rune',-7.3,0,24,'bob',1]],
  shrine:[[32,22,14,0x6a6574,0,0,0],[24,16,16,0x8a8678,0,0,14],[12,12,3,0x3a3030,0,0,30],[7,7,10,0xff8a30,0,0,33,'flame',1],[3,3,7,0xffe080,0,0,35,'flame',1]],
  boat:[[44,18,9,0xb8863f,0,0,1],[48,22,3,0x7a5430,0,0,9],[3,3,16,0x4a3524,0,0,11],[6,6,6,'lamp',0,0,25,'glow',1]],
  brazier:[[6,6,24,0x3a3630,0,0,0],[16,16,5,0x55504a,0,0,24],[12,12,2,0x2a2420,0,0,29],[9,9,8,0xff8a30,0,0,30,'flame',1],[4,4,8,0xffe080,0,0,31,'flame',1]],
  canister:[[12,12,16,0x8fd6ff,0,0,0],[12.4,12.4,3,0x2b4a63,0,0,5],[4,4,3,0xd8f2ff,0,0,16]],
  purifier:[[14,14,19,0xb8ec72,0,0,0],[14.4,14.4,3,0x304b2c,0,0,6],[4,4,3,0xe9ffd8,0,0,19,0,1]],
  generator:[[44,30,30,'gen',0,0,0],[1,14,8,'genlight',22.2,0,12,'glow',1],[46,32,2,0x343c38,0,0,30]],
  // ---- stage objectives (VOXEL_PLAN Phase 2): the same pieces and colours as their 2D drawings ----
  // Webbed Barrow egg sacs: three pale eggs on a web of crossed strands
  egg:[[2,2,22,0xa6b0a3,-19,0,0],[2,2,22,0xa6b0a3,19,0,0],[40,1.4,1.4,0xa6b0a3,0,0,20],[40,1.4,1.4,0xa6b0a3,0,1,6],[9,9,14,0xe6e6c8,-9,0,0,'glow'],[10,10,18,0xeeeed4,0,-1,2,'glow'],[9,9,14,0xe6e6c8,9,0,0,'glow'],[4,4,4,0xd0d4b8,0,0,20]],
  // Sunrise Hollow crystal pillars: a blue crystal tapering to a white tip; cracked shows a gold seam
  pillar:[[18,18,4,0x2f6f8c,0,0,0],[15,15,22,0x5aa8c8,0,0,4],[12,12,20,0x8fd6ff,0,0,26],[7,7,14,0xc8ecff,0,0,46],[3,3,6,0xe8f8ff,0,0,60,0,1]],
  pillarCracked:[[18,18,4,0x2f6f8c,0,0,0],[15,15,22,0x5aa8c8,0,0,4],[12,12,20,0x8fd6ff,0,0,26],[7,7,14,0xc8ecff,0,0,46],[3,3,6,0xe8f8ff,0,0,60,0,1],[1,2,20,0xffe27a,7.6,0,18,0,1]],
  pillarDone:[[18,18,4,0x2f4a5a,0,0,0],[10,12,5,0x5a7a8c,-2,1,4],[4,5,3,0x8fd6ff,5,-4,0]],
  // Duskwater Fen banshee lanterns: a post with an iron cap and foot; the glass is lit or dark
  lantern:[[4,4,6,0x3a3020,0,0,0],[12,12,3,0x3a3020,0,0,6],[10,10,14,0x6a6050,0,0,9],[12,12,4,0x3a3020,0,0,23],[4,4,3,0x3a3020,0,0,27]],
  lanternLit:[[4,4,6,0x3a3020,0,0,0],[12,12,3,0x3a3020,0,0,6],[10,10,14,0xffe0a0,0,0,9,'flame',1],[12,12,4,0x3a3020,0,0,23],[4,4,3,0x3a3020,0,0,27]],
  // Sporefall Marsh: the boss's spore vent and the cleansing vents (the colour turns green once cleansed)
  sporeVent:[[24,16,10,0x5b9271,0,0,0],[3,12,2,0x173c27,-8,0,10],[3,12,2,0x173c27,0,0,10],[3,12,2,0x173c27,8,0,10]],
  vent:[[28,18,13,'vent',0,0,0],[3,14,2,0x263b28,-9,0,13],[3,14,2,0x263b28,-3,0,13],[3,14,2,0x263b28,3,0,13],[3,14,2,0x263b28,9,0,13]],
  // Rustleaf Woods: the Rusted Ghoul's generator and coil, and the scrap parts
  coil:[[28,20,14,'coil',0,0,0],[8,8,14,'coil',0,0,14],[12,12,2,0x5a4a38,0,0,28]],
  coilReady:[[28,20,14,0xd4f8ff,0,0,0],[8,8,14,0xd4f8ff,0,0,14],[12,12,4,0xa4eaff,0,0,28,'glow',1]],
  scrap:[[20,14,14,0x9b8264,0,0,0],[21,1,1.6,0xffcf80,0,-7.2,4],[21,1,1.6,0xffcf80,0,-7.2,10],[3,3,3,0x6a5a48,-6,0,14],[4,2,2,0xffcf80,4,2,14]],
  // the clean spring in the toxin marsh: a stone basin with clear water
  spring:[[36,20,3,0x3a6a7a,0,0,0],[30,15,1,0x8fe8ff,0,0,3,'glow',1],[6,6,4,0x5a7a80,-17,-8,0],[5,5,3,0x5a7a80,16,7,0]],
  // ---- loot (Phase 8): what drops on the ground, floating and turning ----
  lootGold:[[8,8,2,0xc89a2a,0,0,0,'bob'],[8,8,2,0xe8c95c,1,1,2,'bob'],[8,8,2,0xf6dc78,-1,0,4,'bob',1],[3,3,1,0xfff6c0,0,0,6,'bob',1]],
  lootPotion:[[7,7,8,0xd83a3a,0,0,2,'bob',1],[8,8,2,0xa82a2a,0,0,1,'bob'],[3,3,4,0xe8e0d0,0,0,10,'bob'],[3.6,3.6,1.6,0x8a6a40,0,0,14,'bob']],
  lootFast:[[9,4,4,0x4a8ae0,0,0,4,'bob',1],[4.6,4.4,4.4,0xe8f0ff,2.4,0,3.8,'bob']],
  lootMagic:[[9,4,4,0x9a5ad8,0,0,4,'bob',1],[4.6,4.4,4.4,0xf0e8ff,2.4,0,3.8,'bob']],
  lootStamina:[[7,7,8,0x7bc24a,0,0,2,'bob',1],[3,3,4,0xe8e0d0,0,0,10,'bob'],[3.6,3.6,1.6,0x8a6a40,0,0,14,'bob']],
  lootGem:[[6,6,6,'gem',0,0,6,'bob',1],[8,8,3,'gem',0,0,7.5,'bob',1],[4,4,3,'gem',0,0,12,'bob',1],[3,3,3,'gem',0,0,3,'bob',1]],
  // pressure plates (hold zones): a stone slab, green once held
  plate:[[48,24,2,'plate',0,0,0],[50,1.4,2.4,0xded2aa,0,-12,0],[50,1.4,2.4,0xded2aa,0,12,0],[1.4,24,2.4,0xded2aa,-24.5,0,0],[1.4,24,2.4,0xded2aa,24.5,0,0]]
};
/* The lost sheep: its own jointed model (legs that step, a nodding head, a wagging tail, wool tufts), turning smoothly
   to face the way it walks in any direction; standing still it grazes, dipping its head to chew */
function sheepModel(){const M=rigBase(),{part,inner}=M;M.prop=1;M.sheep=1;M.inner.position.z=0;M.body.position.z=0;M.face=null;M.ph=0;M.last=null;M.lastT=null;
  const W=0xf0ece0,W2=0xf8f4ea,W3=0xe0d8c6,DK=0x3a2e28,HOOF=0x141010;
  M.legs=[];for(const [x,y,ph] of [[6,4,0],[6,-4,Math.PI],[-6,4,Math.PI],[-6,-4,0]]){const g=new Group();g.position.set(x,y,8);inner.add(g);part(g,3,3,7,DK,0,0,-3.5);part(g,3.4,3.4,1.6,HOOF,0,0,-7.2);M.legs.push({g,ph})}
  const body=new Group();inner.add(body);M.wool=body;
  part(body,22,14,10,W,0,0,13);part(body,18,15,3,W2,0,0,19);part(body,20,12,2,W3,0,0,8.4);
  for(const [x,y,z,s] of [[-7,-5,18,5],[0,5,19,5],[7,-4,18.5,5],[-3,0,20.5,6],[5,3,20,4],[-9,4,15,5],[9,5,15,4],[-9,-6,13,4],[8,-7,13,4],[0,-7.5,14,5],[0,7.5,13,5]])part(body,s,s,s*.8,(x+y)%2?W2:W,x,y,z);
  M.tail=new Group();M.tail.position.set(-11.5,0,15);body.add(M.tail);part(M.tail,4,4,4,W2,-1.5,0,0);
  M.head=new Group();M.head.position.set(11,0,15);inner.add(M.head);
  part(M.head,8,8,8,DK,4,0,1);part(M.head,8,9,3.4,W,2.6,0,5.6);part(M.head,4,6,2,W2,1,0,7.6);
  M.ears=[];for(const sy of [1,-1]){const e=new Group();e.position.set(2,sy*4.6,3.5);M.head.add(e);part(e,2,4,1.6,DK,0,sy*1.8,0);part(e,1.2,2.4,.6,0xb88a7a,.4,sy*1.8,.6);M.ears.push({e,sy})}
  for(const sy of [1,-1]){part(M.head,1,1.8,1.8,0x101010,8.2,sy*2.2,2.6);part(M.head,.6,.8,.8,0xffffff,8.6,sy*2.6,3.2,1)}
  part(M.head,1,3.4,1.6,0x6a4a40,8.3,0,-1.4);return M}
function poseSheep(M,h,t){const dt=M.lastT===null?0:Math.min(.1,Math.max(0,t-M.lastT));M.lastT=t;
  const sp=M.last?Math.hypot(h.x-M.last.x,h.y-M.last.y)/Math.max(dt,1e-3):0;M.last={x:h.x,y:h.y};const moving=h.moving&&sp>2;
  // turn smoothly toward the way it walks
  const want=h.face||0;if(M.face===null)M.face=want;let d=want-M.face;d=Math.atan2(Math.sin(d),Math.cos(d));M.face+=d*Math.min(1,dt*8);
  M.root.position.set(h.x,h.y,h.z||0);M.root.rotation.z=M.face;M.root.scale.setScalar(h.size||1);
  M.ph+=dt*(moving?Math.min(16,4+sp*.12):0);const ph=M.ph,sw=moving?Math.sin(ph):0;
  for(const L of M.legs)L.g.rotation.y=moving?Math.sin(ph+L.ph)*.75:0;
  M.wool.position.z=moving?Math.abs(Math.sin(ph))*1.4:Math.sin(t*2.2)*.25;M.wool.rotation.x=moving?Math.sin(ph)*.04:0;
  // head: nods while walking; grazes now and then while standing (head down, chewing)
  const graze=!moving&&Math.sin(t*.55+h.x*.01)>.35,chew=graze?Math.sin(t*9)*.06:0;
  const pitch=moving?Math.sin(ph*2)*.08:graze?.75+chew:Math.sin(t*1.3)*.05;M.head.rotation.y+=(pitch-M.head.rotation.y)*Math.min(1,dt*6);M.head.position.z=15+(graze?-2:0);
  M.head.rotation.z=moving?0:Math.sin(t*.8+h.y*.01)*.25;
  M.tail.rotation.z=Math.sin(t*(moving?14:5))*(moving?.6:.3);
  for(const {e,sy} of M.ears)e.rotation.x=sy*(.25+Math.max(0,Math.sin(t*3.1+sy))*.25)}
/* a weapon lying in the world: the chibi weapon drawing given thickness, floating and turning (h.wart) */
function weaponModel(art){const root=new Group(),M={root,lootWpn:1,vmeshes:[],vmats:[],dispose(){M.vmeshes.forEach(m=>{m.material.dispose();m.dispose()})}};
  if(art){let v=HULL.get(art);if(!v){v=extrudeVoxels(art);HULL.set(art,v)}const g=new Group();g.rotation.x=Math.PI/2;g.position.z=12;const m=voxMesh(M,v);g.add(m);root.add(g);M.spin=g}return M}
function propModel(name,cols){if(name==='sheep')return sheepModel();const M=rigBase(),anims=[];M.prop=1;M.inner.position.z=0;M.body.position.z=0;
  for(const b of PROP_SHAPES[name]||[]){const c=typeof b[3]==='string'?(cols&&cols[b[3]])||0x888888:b[3],m=M.part(M.inner,b[0],b[1],b[2],c,b[4],b[5],b[6]+b[2]/2,b[8]);if(b[7])anims.push([m,b[7],m.position.z,m.rotation.z])}
  M.anims=anims;return M}
function poseProp(M,h,t){if(M.sheep){poseSheep(M,h,t);return}M.root.position.set(h.x,h.y,h.z||0);M.root.rotation.z=h.face||0;M.root.scale.setScalar(h.size||1);
  for(const [m,a,z0] of M.anims){if(a==='bob'){m.position.z=z0+Math.sin(t*3+h.x)*2.5;m.rotation.z=t*1.6}else if(a==='flame'){m.scale.set(1,1,.8+.35*Math.abs(Math.sin(t*14+h.x)))}else if(a==='glow'){const k=.85+.15*Math.sin(t*4);m.scale.set(k,k,k)}
    else if(a==='walk'||a==='walk2'){m.rotation.y=h.moving?Math.sin(t*12)*(a==='walk'?.6:-.6):0}}}
/* ---- The haven: a log house standing on the haven spot ----
   Back walls (north and west) always stand; the front walls (east and south, the camera's side) sink low and the roof
   lifts away while the local hero is inside, so the room shows from above. The door on the south wall swings in as
   someone comes to it from outside and out as they leave. Inside are the haven's stations, each under a floating icon:
   the shop (potion), weapon upgrades (sword), training (dumbbell) and saving (diskette), plus a bed to rest in.
   Drawing only: the stations open the haven's own menus (effects3d.js vxSafe), and its rules are unchanged.
   h: {x,y,door (-1 out, 0 shut, 1 in), inside (0 or 1), station (the station the local hero stands on)} */
export const HOUSE={w:210,d:170,wall:54,course:6,doorW:56,doorH:42,
  // the size and door match HAVEN in game.js, whose walls are solid (test-three checks). Station spots from the house
  // centre, spread along the walls with room between them: anyone inside the house is at the haven, so all menus work
  stations:[{k:'shop',x:62,y:-22,label:'Shop',col:0xe0503a},{k:'weapons',x:-62,y:26,label:'Weapons',col:0xc8d0d8},{k:'gym',x:70,y:56,label:'Training',col:0x6fd06f},{k:'save',x:22,y:-56,label:'Save progress',col:0x4a8ae0}],
  // players start and respawn at +60,+30 (game.js), so no station tile may sit within reach of that spot
  spawn:{x:60,y:30},bed:{x:-78,y:-50},hearth:-34};
/* floating icons, block by block: [w,d,h,colour,x,y,z(centre),glow] */
const HOUSE_ICONS={
  shop:[[7,7,8,0xd83a3a,0,0,0,1],[8,8,2,0xa82a2a,0,0,-4],[3,3,4,0xe8e0d0,0,0,6],[3.6,3.6,1.6,0x8a6a40,0,0,8.6],[2,7.4,2,0xff9a8a,0,0,1,1]],
  weapons:[[2.4,1.4,16,0xc8d0d8,0,0,3,1],[1,1.6,13,0xffffff,0,0,4,1],[9,2.4,1.8,0xd9a22a,0,0,-5.6],[2,2,5,0x6a4a2a,0,0,-9],[2.8,2.8,2,0xd9a22a,0,0,-12.4]],
  gym:[[14,1.8,1.8,0xa8b0b8,0,0,0],[3,6,6,0x3a3a44,-6,0,0],[3,6,6,0x3a3a44,6,0,0],[1.6,7,7,0x55555e,-8.4,0,0],[1.6,7,7,0x55555e,8.4,0,0]],
  save:[[12,2,12,0x2a5aa0,0,0,0],[6,2.2,4,0xc8d0d8,0,0,3.6],[2,2.4,3,0x2a5aa0,1.4,0,3.6],[8,2.2,4.4,0xf0ece0,0,0,-3.2],[6,2.4,.8,0x6a8ab0,0,0,-2.6],[1.6,2.2,1.6,0x1a3a70,-5,0,5]]
};
function houseModel(){
  const M=rigBase(),{part,inner}=M;M.house=1;M.inner.position.z=0;M.body.position.z=0;M.doorA=0;M.roofK=0;M.lastT=null;
  const {w,d,wall,course,doorW,doorH}=HOUSE,hx=w/2,hy=d/2,logs=[0x7a5430,0x6a4a2a,0x825c36],post=0x4a3020;
  const back=new Group(),front=new Group(),roof=new Group(),door=new Group();inner.add(back,front,roof);M.front=front;M.roof=roof;M.door=door;
  // floor of planks, a rug in the middle
  for(let k=0;k<8;k++)part(inner,w-4,(d-4)/8,1,k%2?0x9a7448:0x8a6a40,0,-hy+2+(k+.5)*(d-4)/8,.5);
  part(inner,64,44,.6,0x8a3030,0,8,1.3);part(inner,54,34,.7,0xc8a050,0,8,1.6);part(inner,44,24,.8,0x8a3030,0,8,1.9);
  // log courses
  for(let c=0;c<wall/course;c++){const z=c*course+course/2,col=logs[c%3];
    part(back,w,4,course-.4,col,0,-hy+2,z);part(back,4,d,course-.4,col,-hx+2,0,z);part(front,4,d,course-.4,col,hx-2,0,z);
    if(z>doorH)part(front,w,4,course-.4,col,0,hy-2,z);else{const sw=(w-doorW)/2;part(front,sw,4,course-.4,col,-hx+sw/2,hy-2,z);part(front,sw,4,course-.4,col,hx-sw/2,hy-2,z)}}
  for(const [x,y,g] of [[-hx,-hy,back],[hx,-hy,back],[-hx,hy,back],[hx,hy,front]])part(g,7,7,wall+2,post,x+(x<0?3.5:-3.5),y+(y<0?3.5:-3.5),(wall+2)/2);
  // door frame posts and lintel
  part(front,4,6,doorH+2,post,-doorW/2-2,hy-2,(doorH+2)/2);part(front,4,6,doorH+2,post,doorW/2+2,hy-2,(doorH+2)/2);part(front,doorW+8,6,3,post,0,hy-2,doorH+1.5);
  // windows: warm light in the back and side walls
  for(const [x,y,ww,dd,g] of [[-56,-hy,18,1.2,back],[64,-hy,18,1.2,back],[-hx,-6,1.2,16,back],[hx,-50,1.2,16,front],[hx,14,1.2,16,front]]){if(!g)continue;part(g,ww,dd,12,0xffe0a0,x+(dd>ww?(x<0?.2:-.2):0),y+(ww>dd?.2:0),26,1);part(g,ww?ww+4:2,dd?dd+4:2,2,0x4a3020,x,y,19)}
  // the door, hinged on its west side, with planks and a ring handle; a sign board and a lantern above it
  door.position.set(-doorW/2,hy-2,0);front.add(door);part(door,doorW,2.4,doorH,0x5a3a1e,doorW/2,0,doorH/2);for(let k=0;k<Math.floor(doorW/7)-1;k++)part(door,1,2.8,doorH-2,0x4a2e16,6+k*7,0,doorH/2);part(door,doorW-2,2.8,1.6,0x3a2412,doorW/2,0,doorH*.3);part(door,doorW-2,2.8,1.6,0x3a2412,doorW/2,0,doorH*.75);part(door,2,3.6,2.4,0xd9a22a,doorW-4,0,doorH/2);
  part(front,doorW+16,1.6,9,0x5c3e22,0,hy+.4,doorH+8);part(front,doorW+18,1.8,1.4,0x7a5434,0,hy+.5,doorH+13);part(front,4,4,5,0xffd080,doorW/2+8,hy+2,doorH-2,1);part(front,4,4,5,0xffd080,-doorW/2-8,hy+2,doorH-2,1);
  // hearth with embers and its chimney on the back wall (the chimney stays when the roof lifts away)
  const hc=HOUSE.hearth;part(inner,26,10,20,0x6a6a70,hc,-hy+9,10);part(inner,14,4,6,0xff8a30,hc,-hy+12,3.5,1);part(inner,30,12,3,0x55555c,hc,-hy+9,21.5);
  part(back,12,9,wall+18,0x6a6a70,hc,-hy+4.5,20+(wall+18)/2-20);part(back,14,11,3,0x55555c,hc,-hy+4.5,wall+19.5);
  // bed to rest in, with a lantern on a stool
  const B=HOUSE.bed;part(inner,22,36,7,0x6a4a2a,B.x,B.y,3.5);part(inner,22,26,3.5,0xa83a3a,B.x,B.y+4,8.5);part(inner,18,8,4.5,0xeeeae0,B.x,B.y-12,9);part(inner,24,2,12,0x5a3e24,B.x,B.y-18,6);
  part(inner,7,7,8,0x7a5430,B.x+16,B.y-14,4);part(inner,3,3,4,0xffd080,B.x+16,B.y-14,10,1);
  // stations: shop counter with potions, weapon rack and anvil, training dummy, save pedestal; each has a glowing floor tile
  const S={};for(const s of HOUSE.stations)S[s.k]=s;
  {const s=S.shop;part(inner,12,34,14,0x7a5430,s.x+12,s.y,7);part(inner,13,35,2,0x9a7448,s.x+12,s.y,15);part(inner,4,4,5,0xd83a3a,s.x+12,s.y-9,18.5,1);part(inner,4,4,5,0x3ac85a,s.x+12,s.y,18.5,1);part(inner,4,4,5,0x4a8ae0,s.x+12,s.y+9,18.5,1);part(inner,9,9,12,0x6a4a2a,s.x+14,s.y+24,6)}
  {const s=S.weapons;part(inner,4,30,22,0x5a3e24,s.x-16,s.y,11);for(let k=0;k<3;k++)part(inner,1.6,1.6,20,[0xc8d0d8,0xb02020,0xa8b0b8][k],s.x-13,s.y-9+k*9,13);part(inner,10,6,4,0x3a3a44,s.x-2,s.y-14,10);part(inner,6,4,8,0x3a3a44,s.x-2,s.y-14,4)}
  {const s=S.gym;part(inner,3,3,22,0x6a4a2a,s.x+14,s.y+4,11);part(inner,9,9,12,0xc8a070,s.x+14,s.y+4,17);part(inner,6,6,6,0xc8a070,s.x+14,s.y+4,26);part(inner,14,2,2,0x6a4a2a,s.x+14,s.y+4,19);for(const [a,b] of [[0,-14],[-6,-14]])part(inner,5,5,4,0x3a3a44,s.x+a,s.y+b,2)}
  {const s=S.save;part(inner,12,12,4,0x8a8678,s.x,s.y,2);part(inner,8,8,14,0x9a968a,s.x,s.y,11);part(inner,12,12,3,0x8a8678,s.x,s.y,19.5)}
  for(const s of HOUSE.stations)part(inner,18,18,.5,s.col,s.x,s.y,2.3,1);
  // floating icons over the stations; they bob, turn and swell while the hero stands on their tile
  M.icons=[];for(const s of HOUSE.stations){const g=new Group();g.position.set(s.x,s.y,40);inner.add(g);for(const b of HOUSE_ICONS[s.k])part(g,b[0],b[1],b[2],b[3],b[4],b[5],b[6],b[7]);M.icons.push({g,s})}
  // a wall shelf and barrels by the door
  part(back,40,6,2,0x7a5434,66,-hy+5,32);for(let k=0;k<4;k++)part(back,5,4,6,[0xd83a3a,0xe8c95c,0x3ac85a,0x9a7ad8][k],52+k*9,-hy+5,36);
  part(inner,10,10,14,0x6a4a2a,hx-12,hy-12,7);part(inner,10.4,10.4,1.4,0x3a2a1a,hx-12,hy-12,11);part(inner,10,10,14,0x6a4a2a,-hx+12,hy-12,7);
  // roof: stepped red shingles with the ridge running east to west, eaves past the walls
  const roofCol=[0x8a3a2a,0x7a3024],steps=Math.ceil((d+16)/16);for(let k=0;k<steps;k++)part(roof,w+16,d+16-k*16,5,roofCol[k%2],0,0,wall+2.5+k*5);
  part(roof,w+16.4,4,3,0x5a2a1e,0,0,wall+2.5+steps*5);
  // the roof's own materials, so it can fade without touching the walls
  roof.traverse(o=>{if(o.isMesh){o.material=o.material.clone();o.material.transparent=true;M.mats.set('roof'+M.mats.size,o.material)}});
  return M}
function poseHouse(M,h,t){M.root.position.set(h.x,h.y,0);M.root.rotation.z=0;M.root.scale.setScalar(1);M.root.visible=true;
  const dt=M.lastT===null?1:Math.min(.1,Math.max(0,t-M.lastT));M.lastT=t;const ease=k=>Math.min(1,dt*k);
  // the door swings in for someone coming in and out for someone leaving, then swings shut behind them
  M.doorA+=((h.door||0)-M.doorA)*ease(5);M.door.rotation.z=-M.doorA*1.7;
  M.roofK+=((h.inside?1:0)-M.roofK)*ease(7);const k=M.roofK;
  M.roof.position.z=k*20;M.roof.visible=k<.98;M.roof.traverse(o=>{if(o.isMesh){o.material.opacity=1-k;o.material.depthWrite=k<.05;o.castShadow=k<.5}});
  M.front.scale.z=1-.75*k;// the door sinks with the front walls it hangs in
  for(const {g,s} of M.icons){const on=h.station===s.k,sc=on?1.9:1.4;g.visible=k>.3;g.position.z=40+Math.sin(t*2.2+s.x)*2.5;g.rotation.z=t*(on?2.4:1.1);g.scale.setScalar(g.scale.x+(sc-g.scale.x)*ease(8))}}
/* ---- Phase 3: the rig's poses on the block body ----
   Angles come straight from the 2D rig (rig.js buildFrame): a 2D arm angle aF (π/2 hangs down, 0 points forward, −π/2
   points up) is a block arm turned by aF−π/2. Attacks use the rig's five keyframes (wind-up, swing, impact, follow-through,
   recover), eased between keys and timed by the same attack progress q as the 2D frames. Each weapon kind gets its own
   swing: punch, shoot, swing, heavy, thrust, throw, cast, bow and shield bash. */
const HP=Math.PI/2,AF=a=>a-HP;
export const VX_ATTACK={
  punch:{f:[2.8,2.6,-.05,.25,.9],b:[1.2,1.4,2.4,2.2,1.9],lean:1},
  shoot:{f:[.7,.5,-.05,.08,.4],b:[2.07,2.07,2.07,2.07,2.07],lean:.4},
  swing:{f:[-2.6,-2.3,-.5,.75,1.1],b:[2.07,2.07,2.3,2.2,2.07],lean:1},
  heavy:{f:[-3,-2.95,-.6,.95,1.25],b:[-2.8,-2.75,-.4,.9,1.6],lean:1.5},
  thrust:{f:[2.3,2.5,-.02,.02,.8],b:[1.9,2,2.4,2.3,2.07],lean:1.3,reach:5},
  throw:{f:[-2.2,-2.6,-.4,.6,1],b:[.4,.3,2.2,2.1,2.07],lean:1.1},
  cast:{f:[.6,-.4,-1.1,-1,.2],b:[.9,-.2,-1,-.9,.6],lean:.3},
  bow:{f:[-.05,-.05,-.05,0,.3],b:[-.05,.5,1,.6,.9],lean:.2},
  bash:{f:[2.07,2.07,2.07,2.07,2.07],b:[1.2,1.4,-.1,0,.8],lean:1.2}
};
const LEAN_K=[-3,-2,4,4,1],STRIDE_K=[3,5,6,5,3];
const keyAt=(arr,q)=>{const u=Math.max(0,Math.min(4,q*5-.5)),i=Math.min(3,Math.floor(u)),k=u-i,e=k*k*(3-2*k);return arr[i]+(arr[i+1]-arr[i])*e};
/* Opacity for a whole model (stealth, lunge ghosts): materials go transparent only while needed */
function setAlpha(M,a){if(M.alpha===a)return;M.alpha=a;const on=a<.99;M.root.traverse(o=>{if(!o.isMesh)return;const m=o.material;if(m.userData.solid===undefined)m.userData.solid=!m.transparent;if(!m.userData.solid)return;m.transparent=on;m.opacity=a;m.depthWrite=!on;m.needsUpdate=true})}
/* the dodge roll: one full front flip over the dodge (u 0..1), eased so it tucks in and lands, lifted up to 6 at the top */
const vxRoll=u=>{const q=Math.max(0,Math.min(1,u)),e=q*q*(3-2*q);return{tilt:Math.PI*2*e,lift:Math.sin(q*Math.PI)*6}};
function poseAnim(M,h,t){
  const an=h.anim,sz=h.size||HERO_SIZE,ph=(h.walk||0)/4*Math.PI*2,run=an==='run';
  let tilt=0,z=-24,aR=0,aL=0,lL=0,lR=0,headY=M.headTilt||0,bodyZ=24,reach=0,shake=0;
  if(an==='walk'||run){const sw=Math.cos(ph),up=Math.abs(Math.sin(ph)),stride=run?.95:.7,arm=run?.95:.55;lL=sw*stride;lR=-sw*stride;aL=-sw*arm;aR=sw*arm;z+=up*(run?1.8:1);tilt=run?.16:.03}
  else if(an==='idle'){const b=Math.sin(t*2.4+(M.phase||0));z+=b*.5;aL=b*.04;aR=-b*.04}
  else if(an==='attack'){const K=VX_ATTACK[h.mk]||VX_ATTACK.swing,q=Math.max(0,Math.min(1,h.q||0));aR=AF(keyAt(K.f,q));aL=AF(keyAt(K.b,q));tilt=keyAt(LEAN_K,q)*.035*K.lean;const st=keyAt(STRIDE_K,q)*.05;lL=-st;lR=st;
    if(K.reach)reach=K.reach*Math.sin(Math.min(1,q*1.6)*Math.PI)}
  else if(an==='charge'){aR=AF(2.3);aL=AF(2.45);tilt=-.07;z-=1;lL=-.15;lR=.15;shake=(h.chg||0)*.04}
  else if(an==='beam'){aR=AF(-.05);aL=AF(.08);tilt=.07;lL=-.2;lR=.2;shake=.02}
  else if(an==='cast'){aR=AF(-1.25);aL=AF(-1.9);z+=h.f?1:0;tilt=-.05}
  else if(an==='guard'){aR=AF(-.15);aL=AF(-.25);z-=1;lL=-.2;lR=.2}
  else if(an==='hit'){const k=Math.min(1,(h.hit||.2)*5);tilt=-.45*k;aR=AF(-.6)*k;aL=AF(-2.5)*k;headY-=.3*k;lL=-.1;lR=.1}
  else if(an==='pickup'){if((h.f||0)<2){z-=6;tilt=.35;aR=AF(1.2);aL=AF(1.9);lL=-.5;lR=.4}else{aR=AF(-1.45);aL=AF(HP)}}
  if(shake){const s=Math.sin(t*47)*shake;tilt+=s;aR+=s;aL-=s}
  // dodge: a front flip in the dodge direction (the body already faces the dodge), eased in and out, with a small lift
  // at the top so the head clears the ground
  if(h.dash>=0){const k=vxRoll(h.dash);tilt=k.tilt;bodyZ+=k.lift}
  if(h.dead){tilt=-HP;bodyZ=7;aR=AF(.4);aL=AF(2.7);lL=-.2;lR=.2}
  // getting up after a revive, or rising out of the ground on respawn
  if(h.getup>0&&h.getup<1){const k=h.getup;tilt=-HP*(1-k)*(1-k);bodyZ=7+17*k}
  if(h.offArt&&!h.dead&&h.atk)aL=aR;// two guns: both arms aim
  M.inner.position.z=z;M.body.position.z=bodyZ;M.body.rotation.y=tilt;
  M.legL.rotation.y=lL;M.legR.rotation.y=lR;M.armL.rotation.set(0,aL,0);M.armR.rotation.set(0,aR,0);M.armR.position.x=reach;M.head.rotation.set(0,headY,0);
  if(h.seated){M.legL.rotation.y=-1.4;M.legR.rotation.y=-1.4}
  M.root.position.z=(h.z||0)+(h.sink?-12:0)-(h.rise!==undefined&&h.rise<1?(1-h.rise)*60:0);
  // invulnerable flashing: half see-through on alternate frames, as the 2D sprite does (never hidden outright)
  M.root.visible=true;setAlpha(M,h.ghost||((h.blink?.5:1)*(h.stealth?.3:1)));
}
/* h: {key,kind,spec,size,x,y,face,moving,sprint,atk,guard,hit,dash,dead,blink,sink,
       anim,q,mk (attack kind),f,walk,chg,stealth,ghost,getup,rise} */
/* Block characters stand about as tall as the cast's sprite cards */
const HERO_SIZE=1.55,WHITE=new Color(1,1,1),DOME_GEO=new IcosahedronGeometry(1,1);
function poseHero(M,h,t){
  if(M.house){poseHouse(M,h,t);return}
  // weapon loot only (M.lootWpn); M.wpn is the held weapon's name set by setWeapon, never test it here
  if(M.lootWpn){M.root.visible=true;M.root.position.set(h.x,h.y,(h.z||0)+Math.sin(t*3+h.x)*2);M.root.rotation.z=t*1.6;M.root.scale.setScalar(h.size||1.6);return}
  if(M.prop){poseProp(M,h,t);return}
  if(M.form){M.root.visible=!h.blink;M.root.position.set(h.x,h.y,(h.z||0)+(h.sink?-6:0));M.root.rotation.z=h.face;M.root.scale.setScalar(h.size||1);
    const show=h.art&&formFrame(M,h.art);M.frames.forEach(m=>{m.visible=m===show});
    const f=h.hit>0?Math.min(.9,h.hit*4):0;M.vmats.forEach(m=>{m.userData.flash.value=f});return}
  M.root.visible=true;M.root.position.set(h.x,h.y,(h.z||0)+(h.sink?-6:0)-(h.rise!==undefined&&h.rise<1?(1-h.rise)*60:0));if(h.weapon!==undefined&&M.armR)setWeapon(M,h.weapon,h.wc,h.wart);if(M.armL)setOff(M,h.offArt||null);M.root.rotation.z=h.face;M.root.scale.setScalar(h.size||HERO_SIZE);
  // see-through for stealth, lunge ghosts and the invulnerable flash (half, never hidden)
  setAlpha(M,h.ghost||((h.blink?.5:1)*(h.stealth?.3:1)));
  // the keyframed rig poses (poseAnim): stride timed by distance walked, five-key attacks per weapon kind, charge, beam,
  // cast, guard, pickup, getting up. The owner's reference since 2026-11-30 (the dev build). Facing arrives already
  // smoothed per actor from effects3d (vxFacing), so it is used as is here.
  if(h.anim&&M.armR){poseAnim(M,h,t);poseDomeFlash(M,h,t);return}
  // fallback for records without an anim: a simple time-based walk and attack
  const ph=t*(h.sprint||M.lean?16:11)+(M.phase||0),sw=h.moving?Math.sin(ph):0;
  M.inner.position.z=-24+(h.moving?Math.abs(Math.sin(ph))*1.6:Math.sin(t*2.4*Math.PI+(M.phase||0))*.5);
  M.legL.rotation.y=sw*.7;M.legR.rotation.y=-sw*.7;
  M.armL.rotation.set(0,-sw*.6,0);M.armR.rotation.set(0,sw*.6,0);M.head.rotation.set(0,M.headTilt||0,0);
  let tilt=(h.sprint&&h.moving?.16:0)+(M.lean||0);
  M.armR.position.x=0;M.armL.position.x=0;
  // the attacking arm moves with the attack (attack progress q, weapon motion kind mk): swings sweep from overhead to the
  // follow-through, thrusts and punches jab, guns kick, spells push with both hands, shields shove
  if(h.atk){if(M.lean){const q=Math.sin(t*18);M.armR.rotation.set(0,-1.2-q*.6,0);M.armL.rotation.set(0,-1.2+q*.6,0);tilt+=.1}
    else{const q=Math.max(0,Math.min(1,h.q===undefined?.5:h.q)),e=1-(1-q)*(1-q),l=Math.sin(q*Math.PI),mk=h.mk||'swing';
      if(mk==='shoot'||mk==='bow'){M.armR.rotation.set(0,-Math.PI/2-.55*Math.max(0,1-q*3),0);M.armL.rotation.set(0,mk==='bow'?-1.45:-.6,0);tilt-=.06*Math.max(0,1-q*3)}
      else if(mk==='thrust'||mk==='punch'){M.armR.rotation.set(0,-Math.PI/2,0);M.armR.position.x=l*7;M.armL.rotation.set(0,mk==='punch'?.5-l*.6:-.4,0);tilt+=.14*l}
      else if(mk==='cast'){M.armR.rotation.set(0,-Math.PI/2-.45*l,0);M.armL.rotation.set(0,-Math.PI/2-.45*l,0);M.armR.position.x=M.armL.position.x=l*3}
      else if(mk==='bash'){M.armL.rotation.set(0,-Math.PI/2,0);M.armL.position.x=l*7;M.armR.rotation.set(0,.4,0);tilt+=.12*l}
      else{const a=-2.8+3.7*e;M.armR.rotation.set(0,a,0);M.armL.rotation.set(0,mk==='heavy'?a:-.5,0);tilt+=(mk==='heavy'?.24:.16)*l}}}
  if(h.guard){M.armL.rotation.set(0,-1.3,0);M.armR.rotation.set(0,-1.3,0)}
  if(h.hit>0){const k=Math.min(1,h.hit*5);tilt=-.45*k;M.armL.rotation.set(.9*k,-.6*k,0);M.armR.rotation.set(-.9*k,-.6*k,0);M.head.rotation.y=(M.headTilt||0)-.3*k}
  M.body.position.z=24;
  // dodge: the same front flip as poseAnim
  if(h.dash>=0){const k=vxRoll(h.dash);tilt=k.tilt;M.body.position.z+=k.lift}
  if(h.dead){tilt=-Math.PI/2;M.body.position.z=7}
  M.body.rotation.y=tilt;
  if(h.seated){M.legL.rotation.y=-1.4;M.legR.rotation.y=-1.4}
  poseDomeFlash(M,h,t)}
function poseDomeFlash(M,h,t){
  // Aegis: a golden dome around the Guardian while it soaks damage (Soul Anvil uses ember orange)
  if(h.dome){if(!M.dome){M.dome=new Mesh(DOME_GEO,new MeshBasicMaterial({color:h.dome.col,transparent:true,opacity:.2,depthWrite:false,side:2}));M.dome.add(new Mesh(DOME_GEO,new MeshBasicMaterial({color:h.dome.col,wireframe:true,transparent:true,opacity:.55,depthWrite:false})));M.root.add(M.dome)}
    M.dome.visible=true;M.dome.material.color.setHex(h.dome.col);M.dome.children[0].material.color.setHex(h.dome.col);const r=h.dome.r/(h.size||1);M.dome.scale.set(r,r,r*.75);M.dome.material.opacity=.1+.05*Math.sin(t*4);M.dome.children[0].material.opacity=.45+.2*Math.sin(t*4)}else if(M.dome)M.dome.visible=false;
  const f=h.hit>0?Math.min(.9,h.hit*4):0;if(f!==M.flash){M.flash=f;M.mats.forEach(m=>{const b=m.userData.base;if(b)m.emissive.copy(b).lerp(WHITE,f);else m.emissive.setRGB(f,f,f)});(M.vmats||[]).forEach(m=>{m.userData.flash.value=f});if(M.wpnMat)M.wpnMat.userData.flash.value=f}
}
/* Moving blocks (stage hazards: toxin and spore clouds, burning ground, rust sparks, spring bubbles): a flat list
   [x,y,z(bottom),size,colour,glow,...] each frame, drawn by two instanced meshes (lit and glowing) */
const DYN_MAX=3000;
export function createDynBlocks(root){
  const make=glow=>{const mat=glow?new MeshBasicMaterial({color:0xffffff}):new MeshLambertMaterial({color:0xffffff}),m=new InstancedMesh(VOXGEO,mat,DYN_MAX),w=new Color(1,1,1);for(let i=0;i<DYN_MAX;i++)m.setColorAt(i,w);m.count=0;m.frustumCulled=false;m.castShadow=false;root.add(m);return m};
  const lit=make(false),glow=make(true),o=new Object3D(),c=new Color();
  return{update(list){let a=0,b=0;
      for(let i=0;i+5<list.length;i+=6){const g=list[i+5],m=g?glow:lit,k=g?b:a;if(k>=DYN_MAX)continue;const s=list[i+3];o.position.set(list[i],list[i+1],list[i+2]+s/2);o.scale.setScalar(s);o.updateMatrix();m.setMatrixAt(k,o.matrix);c.setHex(list[i+4]);m.setColorAt(k,c);if(g)b++;else a++}
      lit.count=a;glow.count=b;for(const m of [lit,glow]){m.instanceMatrix.needsUpdate=true;if(m.instanceColor)m.instanceColor.needsUpdate=true}},
    dispose(){for(const m of [lit,glow]){root.remove(m);m.material.dispose();m.dispose()}}};
}
/* ---- Character select preview (owner request 2026-11-30) ----
   The chosen character's voxel body on a round stone dais in a small medieval hall (stone wall and pillars, two
   banners in the character's colour, torches with flickering light, flagstones, drifting embers), turning like a figure
   on a turntable. It has its own renderer on an offscreen canvas; the page copies each frame into the preview box.
   The camera has the same handedness as the game's isometric view (the block geometry is wound for it) but looks
   north from low down (PV_ELEV), so the figure is seen almost face on. */
const PV_ELEV=17*Math.PI/180,PV_SE=Math.sin(PV_ELEV),PV_CE=Math.cos(PV_ELEV),PV_DAIS=15,PV_WALL=-78,PV_PIL=92,PV_TZ=96;
export function pvMatrix(cz,W,H,s,R=2000){const k1=2*s/W,k2=2*s/H;return[k1,0,0,0, 0,-k2*PV_SE,k2*PV_CE,-k2*PV_CE*cz, 0,-PV_CE/R,-PV_SE/R,0, 0,0,0,1]}
const pvRnd=i=>{const s=Math.sin(i*127.1+311.7)*43758.5453;return s-Math.floor(s)};
function pvHall(){const L=[],G=[],b=(x,y,z,sx,sy,sz,c,g)=>(g?G:L).push(x,y,z,sx,sy,sz,c),pick=(a,i)=>a[Math.floor(pvRnd(i)*a.length)],WY=PV_WALL;
  // floor: warm flagstones over a dark bed (the joints read as mortar) and a red runner leading to the dais
  b(0,10,-5,420,300,2,0x1c1510);const flag=[0x6e5a46,0x655241,0x77624c,0x5e4c3c,0x6a5644];
  for(let y=WY;y<150;y+=22)for(let x=-210;x<210;x+=22){const o=((y-WY)/22&1)*11;b(x+o+11,y+11,-2,20.6,20.6,4,pick(flag,x*7+y*13))}
  for(let y=34;y<160;y+=8){b(0,y,.6,30,8,1.2,0x7a1e22);b(-16,y,.7,3,8,1.4,0xc89a3a);b(16,y,.7,3,8,1.4,0xc89a3a)}
  // back wall: staggered stone courses, a dark plinth and a cornice
  const wall=[0x7a7064,0x70675b,0x857a6c,0x686054,0x766b5c,0x7e7262];
  for(let r=0;r<20;r++){const z=r*10+5,o=(r&1)*13;for(let x=-208;x<=208;x+=26)b(x+o,WY-7,z,25,14,9.4,pick(wall,r*31+x))}
  for(let x=-208;x<=208;x+=26)b(x,WY+3,4,26,6,8,0x3e3832);
  // pillars framing the dais, with a base and a capital
  for(const px of [-PV_PIL,PV_PIL]){b(px,WY+8,4,28,22,8,0x4a433b);for(let r=0;r<17;r++)b(px,WY+8,13+r*10,20,16,9.4,pick([0x938878,0x897e6e,0x9c9080],px+r*17));b(px,WY+8,184,28,22,8,0x4a433b)}
  // torch brackets and handles on the pillars (the flames are drawn each frame)
  for(const px of [-PV_PIL,PV_PIL]){b(px,WY+19,PV_TZ-12,4,6,4,0x2a2018);b(px,WY+22,PV_TZ-6,5,5,14,0x6a4a2a);b(px,WY+22,PV_TZ+2,7,7,3,0x3a2a1a)}
  // a barrel and a crate at the edges
  b(-150,WY+30,12,22,22,24,0x7a5434);b(-150,WY+30,6,23,23,2,0x3a3a40);b(-150,WY+30,19,23,23,2,0x3a3a40);
  b(150,WY+30,11,24,22,22,0x8a6a40);b(150,WY+30,22.5,25,23,2,0x5a4024);
  // the dais: two round tiers of stone blocks, a gold rim and an inlaid top
  const ring=(r1,z0,h,cols,cell)=>{for(let y=-r1;y<=r1;y+=cell)for(let x=-r1;x<=r1;x+=cell){if(Math.hypot(x,y)<=r1)b(x,y,z0+h/2,cell,cell,h,pick(cols,x*3+y*5))}};
  ring(48,0,7,[0x4e463e,0x564d44,0x463f38],6);ring(40,7,6,[0x8a8072,0x948a7c,0x7e7466],6);
  for(let i=0;i<40;i++){const a=i*Math.PI*2/40;b(Math.cos(a)*38,Math.sin(a)*38,PV_DAIS-.6,5,5,1.4,i%2?0xe8c060:0xc89a3a)}
  ring(26,PV_DAIS-1.4,1.6,[0x6c6256,0x74695c],6);
  return{lit:blocks(L,false),glow:G.length?blocks(G,true):null}}
export function createPreview(){
  ColorManagement.enabled=false;
  const canvas=document.createElement('canvas');canvas.width=canvas.height=8;
  const renderer=new WebGLRenderer({canvas,antialias:false,alpha:false,preserveDrawingBuffer:true,stencil:false,powerPreference:'low-power'});
  renderer.outputColorSpace=LinearSRGBColorSpace;renderer.setPixelRatio(1);renderer.shadowMap.enabled=true;renderer.shadowMap.type=BasicShadowMap;
  const scene=new Scene(),cam=new Camera();cam.matrixAutoUpdate=false;cam.matrixWorldAutoUpdate=false;
  const hemi=new HemisphereLight(0xffe8cc,0x4a3828,Math.PI*.6);hemi.position.set(0,0,1);scene.add(hemi);
  const sun=new DirectionalLight(0xfff0d8,Math.PI*.62),tgt=new Object3D();scene.add(tgt);sun.target=tgt;sun.position.set(-90,220,300);sun.castShadow=true;
  sun.shadow.mapSize.set(1024,1024);sun.shadow.bias=-.002;sun.shadow.normalBias=.6;Object.assign(sun.shadow.camera,{left:-170,right:170,top:170,bottom:-170,near:1,far:900});scene.add(sun);
  const torches=[-PV_PIL,PV_PIL].map(x=>{const p=new PointLight(0xff9a48,0,260,1.2);p.position.set(x,PV_WALL+40,PV_TZ+10);scene.add(p);return p});
  const hall=pvHall();scene.add(hall.lit);if(hall.glow)scene.add(hall.glow);
  // banners: cloth in the character's colour with a darker border, a gold crest and a swallowtail, hung from rods
  const cloth=new MeshLambertMaterial({color:0x7a2a2a}),edge=new MeshLambertMaterial({color:0x3a1414}),gold=new MeshLambertMaterial({color:0xe0b850}),rod=new MeshLambertMaterial({color:0x5a3a22}),geos=[];
  const box=(w,d,h,m,x,y,z)=>{const g=flipBox(w,d,h);geos.push(g);const o=new Mesh(g,m);o.position.set(x,y,z);o.castShadow=true;o.receiveShadow=true;scene.add(o);return o};
  const BY=PV_WALL+2,BZ=72;for(const bx of [-50,50]){box(42,3,3,rod,bx,BY,BZ+48);box(4,4,4,gold,bx-22,BY,BZ+48);box(4,4,4,gold,bx+22,BY,BZ+48);
    box(32,2,76,edge,bx,BY-1,BZ+8);box(27,2.4,70,cloth,bx,BY-1.4,BZ+10);box(11,2.4,10,cloth,bx-8,BY-1.4,BZ-30);box(11,2.4,10,cloth,bx+8,BY-1.4,BZ-30);
    box(9,2,9,gold,bx,BY-3,BZ+20);box(3.6,2,18,gold,bx,BY-3.2,BZ+20);box(18,2,3.6,gold,bx,BY-3.2,BZ+20)}
  const heroRoot=new Group();scene.add(heroRoot);const heroes=createHeroes(heroRoot),dyn=createDynBlocks(scene),tc=new Color();let banner=-1;
  return{canvas,
    /* h: a hero record as in the game, or a list of them (x,y from the dais centre; z is lifted onto the dais);
       o: {W,H,t,banner:hex,fx:{col,k,burst,core:{col,k}}} (core: a charge glowing at the hand) */
    render(h,o){const W=Math.max(16,o.W|0),H=Math.max(16,o.H|0),t=o.t||0;if(canvas.width!==W||canvas.height!==H)renderer.setSize(W,H,false);
      const s=Math.min(H/150,W/200);cam.projectionMatrix.fromArray(pvMatrix(62,W,H,s)).transpose();cam.projectionMatrixInverse.copy(cam.projectionMatrix).invert();
      if(o.banner!==undefined&&o.banner!==banner){banner=o.banner;cloth.color.setHex(banner);edge.color.copy(tc.setHex(banner).multiplyScalar(.45))}
      const list=Array.isArray(h)?h:h?[h]:[];heroes.update(list.map(r=>Object.assign({},r,{x:r.x||0,y:r.y||0,z:PV_DAIS+(r.z||0)})),t);
      // torch flames, embers drifting up, and the ability glow around the dais
      const L=[];torches.forEach((p,i)=>{const fl=.8+.2*Math.sin(t*11+i*2.1)*Math.sin(t*7.3+i);p.intensity=Math.PI*2.2*fl;const x=p.position.x;
        for(let j=0;j<7;j++){const u=(t*1.6+j/7+i*.37)%1;L.push(x+Math.sin(j*2.3+t*5)*2.5*(1-u),PV_WALL+22,PV_TZ+4+u*16,4.5*(1-u)+1,u<.35?0xfff0a0:u<.7?0xffa040:0xd04020,1)}});
      for(let j=0;j<14;j++){const u=(t*.12+j/14)%1,x=Math.sin(j*12.9898)*110,y=-30+Math.cos(j*4.1)*40;L.push(x+Math.sin(t+j)*6,y,10+u*170,1.6*(1-u)+.4,j%3?0xffb060:0xffe0a0,1)}
      const fx=o.fx;if(fx&&fx.k>0){const c=fx.col||0xffd070,k=Math.min(1,fx.k);for(let j=0;j<32;j++){const a=j*Math.PI*2/32+t*(1.5+2*k),r=44+(fx.burst||0)*40;L.push(Math.cos(a)*r,Math.sin(a)*r,PV_DAIS+2+Math.max(0,Math.sin(a*3+t*7))*10*k,(2+2*k)*(1-.6*(fx.burst||0)),j%3?c:0xffffff,1)}
        for(let j=0;j<16;j++){const u=(t*1.4+j/16)%1,a=j*2.4+t*2;L.push(Math.cos(a)*(20+u*14),Math.sin(a)*(20+u*14),PV_DAIS+u*110*k,3*(1-u)+.6,j%2?c:0xffffff,1)}
        // a charge gathering at the hand held out in front (the same 38 units up as in the game), with sparks drawn in
        if(fx.core&&list[0]){const f=list[0].face||0,hx=Math.cos(f)*22,hy=Math.sin(f)*22,hz=PV_DAIS+38,R=3+9*fx.core.k+Math.sin(t*18)*1.2,cc=fx.core.col;
          L.push(hx,hy,hz-R*.3,R*.6,0xffffff,1);L.push(hx,hy,hz-R*.5,R,cc,1);
          for(let j=0;j<8;j++){const v=(t*3+j/8)%1,a=j*2.1+t,d=34*(1-v)+5;L.push(hx+Math.cos(a)*d,hy+Math.sin(a)*d,hz+(1-v)*8*Math.sin(j),1.4+v,cc,1)}}}
      dyn.update(L);
      renderer.setRenderTarget(null);renderer.setClearColor(0x120c08,1);renderer.clear();renderer.render(scene,cam);return canvas},
    dispose(){heroes.dispose();dyn.dispose();hall.lit.userData.dispose();if(hall.glow)hall.glow.userData.dispose();geos.forEach(g=>g.dispose());[cloth,edge,gold,rod].forEach(m=>m.dispose());renderer.dispose()}};
}
/* for test-three.mjs: build a model and pose it without a scene */
export const VX_POSE_TEST={poseHero,detectiveModel,rigModel,weaponModel};
/* Models are kept per kind (detective, wolf, or a rig name) and reused from frame to frame */
export function createHeroes(root){
  const pool=new Map();let n=0;
  const build=h=>{const M=h.kind==='wpn'?weaponModel(h.wart):h.kind==='house'?houseModel():h.kind==='prop'?propModel(h.prop,h.cols):h.kind==='form'?formModel():h.kind==='wolf'?wolfModel():h.kind==='rig'?rigModel(h.spec||{},h.name,h.art):detectiveModel(h.art);M.phase=(n++)*1.7;root.add(M.root);return M};
  return{
    update(list,t){const used=new Map();
      for(const h of list){const key=h.key||h.kind||'det',arr=pool.get(key)||(pool.set(key,[]),pool.get(key)),i=used.get(key)||0;used.set(key,i+1);
        const M=arr[i]||(arr[i]=build(h));M.root.visible=true;poseHero(M,h,t)}
      pool.forEach((arr,key)=>{for(let i=used.get(key)||0;i<arr.length;i++)arr[i].root.visible=false})},
    dispose(){pool.forEach(arr=>arr.forEach(M=>{root.remove(M.root);M.dispose()}))}
  };
}
