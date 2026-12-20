/* Voxel preview (proof of concept, Stage 1 with the Detective): an isometric camera, block ground and walls,
   block trees and a block-built Detective. Drawing only: the map, collisions and rules are the game's own.
   World axes as everywhere: x east, y south, z up, one unit = one 2D pixel. */
import {BoxGeometry,Group,Box3,InstancedMesh,BufferGeometry,BufferAttribute,IcosahedronGeometry,MeshLambertMaterial,MeshBasicMaterial,Object3D,Color,Mesh,PlaneGeometry,CanvasTexture,NearestFilter,NoColorSpace,Vector2,
  WebGLRenderer,Scene,Camera,DirectionalLight,HemisphereLight,PointLight,ColorManagement,LinearSRGBColorSpace,BasicShadowMap,
  GreaterDepth,CustomBlending,AddEquation,SrcAlphaFactor,OneMinusSrcAlphaFactor,ZeroFactor,OneFactor} from '../vendor/three.module.js';
import {flipBox,markChar,joinRig,joinMat,setFoe,LITE,PVW,gripOn} from './joined.js';
import {createFar,farPose} from './far.js';
import {GROUND} from './weather.js';
import {VILLAINS} from './villains.js';
import {HEROES,FORMS} from './heroes.js';
import {bossModel,poseBoss} from './bosses.js';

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
/* ---- The voxel camera as one object (VOXEL_CAMERA_PLAN.md A1). It covers both the isometric view and the follow camera.
   c: {cx,cy,s,th,roll,persp,fov,W,H}. cx,cy is the ground point the view centres on; s is pixels per world unit there;
   th is the pitch (ISO_ELEV is the classic view); persp picks the follow camera (perspective, field of view fov).
   The yaw never changes, so W, A, S, D and aim stay screen-relative. The basis keeps the classic view's handedness, so the
   block geometry (wound with flipBox) needs no change. camFit fills in the distance and the basis. ---- */
export const CAM_FOV=30*Math.PI/180,CAM_NEAR=10;
/* the x-ray: a see-through gold drawn only where something already stands in front (scenery is drawn first, bodies last) */
/* (not marked transparent, so it stays in the solid list and renderOrder puts it between the two; it still blends) */
export const XRAY_MAT=new MeshBasicMaterial({color:0xffd25a,transparent:false,opacity:.34,depthWrite:false,depthFunc:GreaterDepth,
  blending:CustomBlending,blendEquation:AddEquation,blendSrc:SrcAlphaFactor,blendDst:OneMinusSrcAlphaFactor,blendSrcAlpha:ZeroFactor,blendDstAlpha:OneFactor});
/* c.yaw (third person, 2026-12-11): the way the camera looks along the ground, in radians (x east, y south); left out, the
   fixed isometric direction (ISO_U, the view's up the screen). c.maxW: nothing farther than this level distance is drawn. */
export const ISO_YAW=Math.atan2(ISO_U[1],ISO_U[0]);
export function camFit(c){const se=Math.sin(c.th),ce=Math.cos(c.th),r=c.roll||0,cr=Math.cos(r),sr=Math.sin(r);
  const FU=c.yaw===undefined?ISO_U:[Math.cos(c.yaw),Math.sin(c.yaw)],FR=c.yaw===undefined?ISO_R:[-FU[1],FU[0]];
  const R0=[FR[0],FR[1],0],U0=[FU[0]*se,FU[1]*se,ce];
  c.R=[R0[0]*cr+U0[0]*sr,R0[1]*cr+U0[1]*sr,U0[2]*sr];c.U=[U0[0]*cr-R0[0]*sr,U0[1]*cr-R0[1]*sr,U0[2]*cr];c.F=[FU[0]*ce,FU[1]*ce,-se];
  c.V=U0;c.R0=R0;c.FU=FU;c.D=c.persp?c.H/(2*c.s*Math.tan((c.fov||CAM_FOV)/2)):0;c.far=c.D+6000;
  /* The follow camera keeps upright lines upright (owner, 2026-12-08: "the trees appear stretch, all the trees is oblique"):
     a camera looking down at an angle makes every tree lean out toward the screen edges and stretch there. So the picture
     is taken as by a level camera at the same eye point, shifted down to the same centre (a shift lens): depth is the
     level distance w, heights go straight up the screen, and the up scale is cos(th) of the across scale, so at the centre
     heights, depth and width are exactly as in the old tilted view. cr, sr: the shake's roll. */
  if(c.persp){c.Fh=[FU[0],FU[1],0];c.E=[c.cx-c.D*c.F[0],c.cy-c.D*c.F[1],-c.D*c.F[2]];c.Dw=c.D*ce;c.fx=c.s*c.Dw;c.fy=c.fx*ce;c.tn=se/ce;c.cr=cr;c.sr=sr}
  return c}
const cdot=(a,x,y,z)=>a[0]*x+a[1]*y+a[2]*z;
/* World (x,y,z) → clip space; depthR is the isometric depth range */
export function camMatrix(c,depthR=4000){const{R,U,F,cx,cy}=c,rt=R[0]*cx+R[1]*cy,ut=U[0]*cx+U[1]*cy,ft=F[0]*cx+F[1]*cy;
  if(!c.persp){const k1=2*c.s/c.W,k2=2*c.s/c.H;return[k1*R[0],k1*R[1],k1*R[2],-k1*rt, k2*U[0],k2*U[1],k2*U[2],-k2*ut, F[0]/depthR,F[1]/depthR,F[2]/depthR,-ft/depthR, 0,0,0,1]}
  const{R0,Fh,E,fx,fy,tn,cr,sr}=c,n=CAM_NEAR,f=c.far,A=(f+n)/(f-n),B=-2*f*n/(f-n),fe=Fh[0]*E[0]+Fh[1]*E[1];
  // across (fx·a), up (fy·(z + tn·w)) and the level distance w, each a row in world units; then the roll, in pixels
  const a=[fx*R0[0],fx*R0[1],0,-fx*(R0[0]*E[0]+R0[1]*E[1])],b=[fy*tn*Fh[0],fy*tn*Fh[1],fy,-fy*(E[2]+tn*fe)],w=[Fh[0],Fh[1],0,-fe],X=2/c.W,Y=2/c.H;
  return[...[0,1,2,3].map(i=>X*(cr*a[i]+sr*b[i])),...[0,1,2,3].map(i=>Y*(cr*b[i]-sr*a[i])),A*w[0],A*w[1],0,A*w[3]+B,...w]}
/* Depth along the view from the centre point (larger is farther); add c.D (follow camera: c.Dw, a level distance) for the
   distance from the eye */
export function camDepth(c,x,y,z=0){return c.persp?c.Fh[0]*(x-c.cx)+c.Fh[1]*(y-c.cy):cdot(c.F,x-c.cx,y-c.cy,z)}
/* Where a world point lands on screen (CSS pixels); k is pixels per world unit at that depth */
export function camProject(c,x,y,z=0){
  if(c.persp){const{R0,Fh,E}=c,dx=x-E[0],dy=y-E[1],w=Fh[0]*dx+Fh[1]*dy,q=Math.max(w,CAM_NEAR),X=c.fx*(R0[0]*dx+R0[1]*dy)/q,Y=c.fy*((z-E[2])/q+c.tn);
    return{x:c.W/2+c.cr*X+c.sr*Y,y:c.H/2-(c.cr*Y-c.sr*X),k:c.fx/q,w}}
  const dx=x-c.cx,dy=y-c.cy,a=cdot(c.R,dx,dy,z),b=cdot(c.U,dx,dy,z);return{x:c.W/2+c.s*a,y:c.H/2-c.s*b,k:c.s,w:1}}
/* The point at height h under a screen point: a ray from the camera through the pixel meets the plane z=h */
export function camUnproject(c,sx,sy,h=0){const a=(sx-c.W/2)/c.s,b=(c.H/2-sy)/c.s,{R,U,F}=c;
  if(!c.persp){const p=[c.cx+a*R[0]+b*U[0],c.cy+a*R[1]+b*U[1],a*R[2]+b*U[2]],l=(h-p[2])/F[2];return{x:p[0]+l*F[0],y:p[1]+l*F[1]}}
  const{R0,Fh,E,cr,sr}=c,X1=sx-c.W/2,Y1=c.H/2-sy,u=(cr*X1-sr*Y1)/c.fx,v=(sr*X1+cr*Y1)/c.fy-c.tn;
  // the ray E + w·(Fh + u·R0 + v·up); at or above the horizon it never meets the ground: take a far point along it
  const l=v<-1e-4?(h-E[2])/v:c.far;return{x:E[0]+l*(Fh[0]+u*R0[0]),y:E[1]+l*(Fh[1]+u*R0[1])}}
/* Is a ground point (with its scenery) near enough to the view to draw? m is a margin in world units */
export function camInView(c,x,y,m=60){const P=camProject(c,x,y,0);if(c.persp&&(P.w<CAM_NEAR||(c.maxW&&P.w>c.maxW+m)))return false;const k=P.k*m;return P.x>-k&&P.x<c.W+k&&P.y>-k&&P.y<c.H+k+120*P.k}
/* The corners of the screen on the ground, top-left first */
export function camCorners(c,h=0){return[[0,0],[c.W,0],[c.W,c.H],[0,c.H]].map(([x,y])=>camUnproject(c,x,y,h))}
/* Ground area the view shows, and the half-size of a ground square (lined up with the map) that covers it */
export function camArea(c){const q=camCorners(c);let a=0;for(let i=0;i<4;i++){const p=q[i],n=q[(i+1)%4];a+=p.x*n.y-n.x*p.y}return Math.abs(a)/2}
export function camSpan(c,max=2600){let m=0;for(const p of camCorners(c))m=Math.max(m,Math.abs(p.x-c.cx),Math.abs(p.y-c.cy));return Math.min(max,m)}

/* This view turns the picture like a mirror does, so solid shapes are flipped once (positions, normals and
   winding together) to keep their outside faces towards the camera (flipBox, joined.js). A flipped box is the same box. */
const hash=(x,y)=>{let h=Math.imul(x|0,374761393)+Math.imul(y|0,668265263)|0;h=Math.imul(h^h>>>13,1274126177);return((h^h>>>16)>>>0)/4294967296};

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
  const out=[],seen=[],size=step*k;// seen: which sides of each block are outside (bits +x -x +y -y +z -z), for joined bodies
  for(let y=0;y<ny;y++)for(let sz=0;sz<nx;sz++)for(let fx=0;fx<nx;fx++){if(!at(fx,sz,y))continue;
    const fr=sz+1>=nx||!at(fx,sz+1,y),bk=sz===0||!at(fx,sz-1,y),sd=fx===0||fx+1>=nx||!at(fx-1,sz,y)||!at(fx+1,sz,y),tp=y===0||!at(fx,sz,y-1),bt=y+1>=ny||!at(fx,sz,y+1);
    if(!fr&&!bk&&!sd&&!tp&&!bt)continue;
    const px=c(fx),py=c(y),pz=c(sz),bx=Math.round(2*cx-px-1);let colour;
    if(fr)colour=col(F,px,py);else if(bk)colour=op(B,bx,py)?col(B,bx,py):col(F,px,py);
    // a face belongs on the front only: the front half of each side takes the front view's edge colour (skin, hair,
    // hat) instead of the profile drawing, whose eye and mouth would otherwise show on both cheeks
    else if(sd&&!tp&&pz>=sx-(a.face||0))colour=col(F,px,py);else colour=col(S,pz,py);
    out.push((pz-sx)*k,(px-cx)*k,(top-py)*k,colour);seen.push((fr?1:0)|(bk?2:0)|(fx+1>=nx||!at(fx+1,sz,y)?4:0)|(fx===0||!at(fx-1,sz,y)?8:0)|(tp?16:0)|(bt?32:0))}
  return{list:out,size,seen};
}
/* A flat chibi drawing (a weapon) given a little thickness: every solid pixel is a block, 3 blocks deep */
export function extrudeVoxels(a){const {w,h,front:F,ax,ay,k,z0}=a,out=[];
  for(let y=0;y<h;y++)for(let x=0;x<w;x++){const i=(y*w+x)*4;if(F[i+3]<=100)continue;const colour=(F[i]<<16)|(F[i+1]<<8)|F[i+2];for(let d=-1;d<=1;d++)out.push((x-ax)*k,d*k,z0-(y-ay)*k,colour)}
  return{list:out,size:k}}
/* Voxel material: lit, with more of its own light than the block body (the chibi art already has its shading drawn
   in, and faces turned to the camera are on the sun's far side), and a flash uniform for hits */
const VOX_GLOW=.55,HEAD_TILT=-.3;
/* Characters write a mark into the picture's spare alpha channel; the post pass finds them by it and outlines them (markChar, joined.js) */
const glowChar=c=>{const m=new MeshBasicMaterial({color:c});m.onBeforeCompile=sh=>markChar(m,sh);return m};
function voxMat(){const m=new MeshLambertMaterial({color:0xffffff}),u={value:0};m.userData.flash=u;
  m.onBeforeCompile=sh=>{markChar(m,sh);sh.uniforms.uFlash=u;sh.fragmentShader='uniform float uFlash;\n'+sh.fragmentShader.replace('#include <emissivemap_fragment>','#include <emissivemap_fragment>\n\ttotalEmissiveRadiance+=diffuseColor.rgb*'+VOX_GLOW.toFixed(2)+'+vec3(uFlash);')};return m}
const VOXGEO=flipBox(1,1,1);
function voxMesh(M,v){const n=v.list.length/4,mat=voxMat(),m=new InstancedMesh(VOXGEO,mat,Math.max(1,n)),o=new Object3D(),c=new Color();
  for(let i=0;i<n;i++){const j=i*4;o.position.set(v.list[j],v.list[j+1],v.list[j+2]);o.scale.setScalar(v.size);o.updateMatrix();m.setMatrixAt(i,o.matrix);c.setHex(v.list[j+3]);m.setColorAt(i,c)}
  m.count=n;m.castShadow=true;m.instanceMatrix.needsUpdate=true;if(m.instanceColor)m.instanceColor.needsUpdate=true;
  m.userData.vox=v;m.userData.n=n;if(M){(M.vmats||(M.vmats=[])).push(mat);(M.vmeshes||(M.vmeshes=[])).push(m);(M.vox||(M.vox=[])).push(m)}return m}
/* The same blocks at half the detail (each 2 x 2 x 2 of them one block), for a head far away in the third-person view: a drawn head is
   about 5,000 blocks, 60,000 triangles, however small it is on the screen */
const LOWV=new WeakMap();
function lowVox(v){let l=LOWV.get(v);if(!l){const s=v.size*2,g=new Map(),L=v.list;for(let i=0;i<L.length;i+=4){const x=Math.floor(L[i]/s),y=Math.floor(L[i+1]/s),z=Math.floor(L[i+2]/s),k=(x+512)*1048576+(y+512)*1024+z+512;if(!g.has(k))g.set(k,[(x+.5)*s,(y+.5)*s,(z+.5)*s,L[i+3]])}l={list:[...g.values()].flat(),size:s};LOWV.set(v,l)}return l}
function lodHead(M,far,can){let made=0;for(const m of M.vox){let lo=m.userData.lo;if(far&&!lo){if(!can||made)continue;const v=lowVox(m.userData.vox),n=v.list.length/4,o=new Object3D(),c=new Color();lo=new InstancedMesh(VOXGEO,m.material,Math.max(1,n));for(let i=0;i<n;i++){const j=i*4;o.position.set(v.list[j],v.list[j+1],v.list[j+2]);o.scale.setScalar(v.size);o.updateMatrix();lo.setMatrixAt(i,o.matrix);c.setHex(v.list[j+3]);lo.setColorAt(i,c)}
    lo.count=n;lo.castShadow=true;lo.renderOrder=m.renderOrder;m.add(lo);m.userData.lo=lo;M.vmeshes.push(lo);made=1}
    if(lo){lo.visible=far;m.count=far?0:m.userData.n}}return made}
/* cached per drawing and step; a head in a light body (LITE in joined.js) samples every second pixel */
const HULL=new WeakMap(),hullOf=(a,step=1)=>{let m=HULL.get(a);if(!m)HULL.set(a,m=new Map());let v=m.get(step);if(!v){v=hullVoxels(a,step);m.set(step,v)}return v},headStep=()=>LITE.now?2:1;
function charMat(c){const m=new MeshLambertMaterial({color:c});m.emissive.setHex(c).multiplyScalar(CHAR_GLOW);m.userData.base=m.emissive.clone();m.onBeforeCompile=sh=>markChar(m,sh);return m}
function rigBase(){
  // a little of their own light (CHAR_GLOW) keeps faces turned towards the camera from going dark in the sun's shade
  const mats=new Map(),geos=[],glows=new Map(),mat=c=>{if(!mats.has(c))mats.set(c,charMat(c));return mats.get(c)},
    glowMat=c=>{if(!glows.has(c))glows.set(c,glowChar(c));return glows.get(c)};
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
  // beside a shield the second weapon is a sword, so it goes in the right hand
  if(!art||!M.armL)return;const g=new Group();(M.wpn==='shield'?M.armR:M.armL).add(g);M.offG=g;let v=HULL.get(art);if(!v){v=extrudeVoxels(art);HULL.set(art,v)}g.add(voxMesh(null,v))}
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
  for(const b of list){const geo=flipBox(b[0],b[1],b[2]),c=b[3]==='wc'?col:b[3],m=new Mesh(geo,b[7]?glowChar(c):charMat(c));m.position.set(b[4],b[5],b[6]);m.castShadow=!b[7];if(!b[7])M.mats.set('w'+M.mats.size,m.material);g.add(m)}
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
  if(art&&art.head){head.position.z=29.5;M.headTilt=HEAD_TILT;head.add(voxMesh(M,hullOf(art.head,headStep())));setWeapon(M,'pistol');return M}
  part(head,14,14,13,DET.skin,0,0,6.5);part(head,6,14.4,6,DET.hair,-4.4,0,8);part(head,14.4,14.4,2,DET.hair,-.2,0,12.4);
  part(head,1,2.4,2.8,DET.eye,7.1,3.2,6.8);part(head,1,2.4,2.8,DET.eye,7.1,-3.2,6.8);part(head,1,3.2,.8,DET.hair,7.1,3.2,8.9);part(head,1,3.2,.8,DET.hair,7.1,-3.2,8.9);part(head,1,7,2.2,0xc89878,7.1,0,2.2);part(head,1,3,1,0x8a4a3a,7.2,0,3.4);
  const hat=new Group();hat.position.set(-1.5,0,14);hat.rotation.y=-.18;head.add(hat);// tipped back so the face shows
  part(hat,17,17,1.6,DET.hat,0,0,0);part(hat,11.6,11.6,6,DET.hat,0,0,3.6);part(hat,12,12,1.6,DET.band,0,0,1.4);part(hat,11.6,4,1.4,0x5a4632,0,0,6.6);
  setWeapon(M,'pistol');return M;
}
/* Forms drawn in 2D by code (Wolf Form, Fire Truck) become voxels whole: each pose is one frame of a flipbook */
function formModel(){const root=new Group(),M={root,form:1,frames:new Map(),vmats:[],vmeshes:[],dispose(){M.vmeshes.forEach(m=>{m.material.dispose();m.dispose()})}};return M}
function formFrame(M,art){let m=M.frames.get(art);if(!m){m=voxMesh(M,hullOf(art,art.step||2));M.root.add(m);M.frames.set(art,m)}return m}
/* Wolf Form: the Detective as an upright werewolf in his police cap and navy coat, built like the heroes (FORMS in heroes.js),
   with his own claw moves (FORM_MOVES in moves.js) */
function wolfModel(){return rigModel({w:'claws'},'Wolf Form',{})}
/* Heroes, minions and anyone else with a rig record: s skin, h/hs hair, hat/hc, m/mc mask, o outfit, t/t2 colours,
   b legs, f feet, cp cape, w/wc weapon. Each record becomes the same kind of block body, so a new character needs no
   extra work; HERO_EXTRA adds the details a rig record cannot say (wings, metal limbs, quivers). */
const hx=v=>v?parseInt(String(v).replace('#','').slice(0,6),16):0;
function rigModel(sp,name,art){
  const M=rigBase(),look=VILLAINS[name]||HEROES[name]||FORMS[name],J=look&&joinRig(M,name+(art&&art.head?'':'-')),{part,limb,inner}=M,S=hx(sp.s)||0xf0c8a0,Hr=hx(sp.h)||0x3a2a20,T1=hx(sp.t)||0x555566,T2=hx(sp.t2)||0xdddddd,Bl=hx(sp.b)||0x39404e,F=hx(sp.f)||0x20232c,HC=hx(sp.hc)||0x333333,MC=hx(sp.mc),WC=hx(sp.wc);
  const o=sp.o||'shirt',robe=o==='robe'||o==='dress',coat=o==='coat';
  M.legL=limb(0,3.6,13);M.legR=limb(0,-3.6,13);
  for(const l of [M.legL,M.legR]){part(l,5.5,5,11,robe?T1:Bl,0,0,-5.5);part(l,7.5,6,2.6,F,1,0,-11.7)}
  if(!look){// a villain's look (villains.js) builds its own clothes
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
  if(sp.cp)part(inner,1.6,13,17,hx(sp.cp),-5.8,0,20)}
  M.armL=limb(0,8.8,28);M.armR=limb(0,-8.8,28);
  const fist=sp.w==='fist'&&WC;
  for(const a of [M.armL,M.armR]){part(a,4.4,4.4,12,T1,0,0,-6);part(a,4,4,3,fist?WC:S,0,0,-13.4)}
  const head=M.head=limb(0,0,29.5);
  // the full chibi head (big eyes, face, mask, hat) from the game's own drawing; boxes only without it
  if(art&&art.head){M.chibi=1;M.headTilt=HEAD_TILT;if(!look)head.add(voxMesh(M,hullOf(art.head,headStep())))}else{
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
  // the villains and (since Phase 5.1) the heroes: their look, then every box joined per body part; their own weapon is part of it.
  // A look with a full helmet builds the whole head itself (M.ownHead)
  if(look){J.own(sp.w,sp.wv||sp.w,sp.w==='fist'?'fists':sp.w);look(M,J);if(art&&art.head&&!M.ownHead)J.hull(head,hullOf(art.head,headStep()),M.eyeCols);M.join();return M}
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
const BELL_BEAM=62,BELL_SHAPE=g=>[[18,9,4,0x3a2a1c,0,-23,0],[18,9,4,0x3a2a1c,0,23,0],[6,6,60,0x5a4028,0,-23,2],[6,6,60,0x5a4028,0,23,2],[6.4,2,60,0x7a5a3a,0,-25.2,2],[6.4,2,60,0x7a5a3a,0,20.8,2],[7,7,4,0x4a6a4a,0,-23,7],[7,7,4,0x4a6a4a,0,23,10],[3,3,14,0x5a4028,6,-23,4],[3,3,14,0x5a4028,6,23,4],[3,3,14,0x5a4028,-6,-23,4],[3,3,14,0x5a4028,-6,23,4],
  [8,60,6,0x6a4a2e,0,0,61],[20,62,3,0x8a6440,0,0,67],[12,62,3,0x4a3420,0,0,70],
  [3,3,9,0x2a211a,0,0,54,'swing'],[9,9,4,'bellDk',0,0,51,'swing',g],[13,13,5,'bell',0,0,46,'swing',g],[16,12,12,'bell',0,0,34,'swing',g],[12,16,12,'bell',0,0,34,'swing',g],[20,14,7,'bell',0,0,27,'swing',g],[14,20,7,'bell',0,0,27,'swing',g],[26,18,4,'bellDk',0,0,23,'swing',g],[18,26,4,'bellDk',0,0,23,'swing',g],[16.6,3,18,'bellLt',0,-3,29,'swing',g],[3,16.6,18,'bellLt',3,0,29,'swing',g],[5,5,7,0x2a211a,0,0,17,'swing']];
/* Treasure chests (owner request 2026-12-07), as in the owner's videos: a planked body with corner bands and a lock plate,
   an arched lid that swings back on its rear edge ('lid' parts turn by h.lid), and light inside that shows once it opens.
   Colours are filled per tier: cb body, cd dark, ct trim, ch highlight, cg gem. The secret stash (chestS) is dark purple
   trimmed in gold, with gold studs, bone horns on the lid and a skull lock with red eyes. */
const CHEST_HINGE=[-8,12];
const CHEST_BODY=(cb,cd,ct,ch,cg,gem)=>[[17,27,2,cd,0,0,0],[16,26,10,cb,0,0,2],[.6,26,.8,cd,8.1,0,6],[.6,26,.8,cd,8.1,0,9],[17,3,12.4,ct,0,-11.6,0],[17,3,12.4,ct,0,11.6,0],[16.6,26.6,1.2,ct,0,0,11],[14,24,.6,0xffe8a0,0,0,11.8,0,1],
  [16,26,4,cb,0,0,12,'lid'],[12,26,2.4,cb,0,0,16,'lid'],[7,26,1.6,cb,0,0,18.4,'lid'],[16.4,3,4.2,ct,0,-11.6,12,'lid'],[12.4,3,2.6,ct,0,-11.6,16,'lid'],[7.4,3,1.8,ct,0,-11.6,18.4,'lid'],[16.4,3,4.2,ct,0,11.6,12,'lid'],[12.4,3,2.6,ct,0,11.6,16,'lid'],[7.4,3,1.8,ct,0,11.6,18.4,'lid'],[1,26.4,1.2,ch,8.2,0,12,'lid']];
const CHEST_SHAPE=[...CHEST_BODY('cb','cd','ct','ch'),[1.2,6,6,'ct',8.4,0,5],[1,3.4,3.4,'cg',9,0,6.3,0,1]];
const CHEST_SECRET=[...CHEST_BODY(0x3a1a4a,0x1e0c28,0xf0c040,0xfff4b0),[1.6,7,7,0xe8e0d0,8.4,0,4],[1,1.6,1.6,0xff2030,9.3,-1.6,7.4,0,1],[1,1.6,1.6,0xff2030,9.3,1.6,7.4,0,1],[1,3,1,0x3a3030,9.3,0,5],
  ...[-8,-4,4,8].map(y=>[1,1.4,1.4,0xf0c040,8.3,y,8]),...[-8,-4,4,8].map(y=>[1,1.4,1.4,0xf0c040,8.3,y,3.6]),
  [3,3,6,0xe8dcc0,-2,-15,14,'lid'],[3,3,6,0xe8dcc0,-2,15,14,'lid'],[2.2,2.2,4,0xd8ccb0,-3,-16.4,19,'lid'],[2.2,2.2,4,0xd8ccb0,-3,16.4,19,'lid'],[3,6,2,0xf0c040,0,0,20,'lid',1]];
export const PROP_SHAPES={
  chest:CHEST_SHAPE,chestS:CHEST_SECRET,
  sheep:[[4,3,6,PL,-7,4,0,'walk'],[4,3,6,PL,-7,-4,0,'walk2'],[4,3,6,PL,7,4,0,'walk2'],[4,3,6,PL,7,-4,0,'walk'],[22,13,11,0xf0ece0,0,0,6],[16,11,3,0xe2dccc,-2,0,17],[9,9,8,0xf0ece0,12,0,11],[1,2,2,0x1a1626,16.6,2.4,15],[1,2,2,0x1a1626,16.6,-2.4,15],[3,2,4,0xd8d0c0,10,5.5,15],[3,2,4,0xd8d0c0,10,-5.5,15]],
  hound:[[3,3,7,0x5a3a20,-7,3,0,'walk'],[3,3,7,0x5a3a20,-7,-3,0,'walk2'],[3,3,7,0x5a3a20,7,3,0,'walk2'],[3,3,7,0x5a3a20,7,-3,0,'walk'],[22,9,9,0x8a6840,0,0,6],[9,8,8,0x8a6840,12,0,11],[5,5,4,0x6a4a28,17.5,0,11],[1.6,2,2,0x1a1626,20.2,0,13],[1,1.6,1.6,0x1a1626,15.6,2.4,16],[1,1.6,1.6,0x1a1626,15.6,-2.4,16],[3,2,5,0x5a3a20,10,4,17],[3,2,5,0x5a3a20,10,-4,17],[9,2.5,2.5,0x8a6840,-15,0,13]],
  parcel:[[18,14,14,0x8a6840,0,0,0],[18.4,2,14.4,0xc88a30,0,0,-.2],[2,14.4,14.4,0xc88a30,0,0,-.2],[18.6,14.6,1,0x4a3524,0,0,14]],
  flag:[[3,3,40,0x4a3524,0,0,0],[16,1.6,10,0xa8302a,9.5,0,30,'glow']],
  item:[[10,10,10,0xf0c23c,0,0,6,'bob'],[3.4,10.4,3.4,0xfff6c0,0,0,9,'bob',1]],
  totem:[[18,18,5,0x3a3644,0,0,0],[14,14,34,0x4e4a5a,0,0,0],[5,14.4,34,0x6a6574,-4.6,0,0],[1,6,6,'rune',7.3,0,24,'bob',1],[1,6,6,'rune',-7.3,0,24,'bob',1]],
  shrine:[[32,22,14,0x6a6574,0,0,0],[24,16,16,0x8a8678,0,0,14],[12,12,3,0x3a3030,0,0,30],[7,7,10,0xff8a30,0,0,33,'flame',1],[3,3,7,0xffe080,0,0,35,'flame',1]],
  brazier:[[6,6,24,0x3a3630,0,0,0],[16,16,5,0x55504a,0,0,24],[12,12,2,0x2a2420,0,0,29],[9,9,8,0xff8a30,0,0,30,'flame',1],[4,4,8,0xffe080,0,0,31,'flame',1]],
  lantern:[[12,12,2,0x4a3826,0,0,0],[1.8,1.8,20,0x4a3826,-6,0,2],[1.8,1.8,20,0x4a3826,6,0,2],[1.8,12,1.8,0x4a3826,0,0,22],[8,8,14,0xffe7a0,0,0,3,'glow',1],[3,3,9,0xd08030,0,0,5,'flame',1],[14,14,2,0x5a4028,0,0,20]],
  terminal:[[24,20,6,'term',0,0,0],[20,16,18,'term',0,0,6],[2,12,12,'termLight',10.5,0,12,'glow',1],[8,2,3,0x2a2632,0,-9,12],[1,1,20,0x5c5364,0,-11,-4]],
  terminalOn:[[24,20,6,0x8fe6ff,0,0,0],[20,16,18,0x8fe6ff,0,0,6],[2,12,12,0xc8f8ff,10.5,0,12,'glow',1],[8,2,3,0x2a4c54,0,-9,12],[1,1,20,0x78b8cc,0,-11,-4]],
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
  // Duskwater Fen's drowned bells: a bronze bell in a weathered wooden frame with weed on its feet. 'swing' parts hang from the beam
  bell:BELL_SHAPE(0),
  bellRung:BELL_SHAPE(1),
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
  M.root.position.set(h.x,h.y,(h.z||0)+footZ(h,M,t));M.root.rotation.z=M.face;M.root.scale.setScalar(h.size||1);
  M.ph+=dt*(moving?Math.min(16,4+sp*.12):0);const ph=M.ph,sw=moving?Math.sin(ph):0;
  for(const L of M.legs)L.g.rotation.y=moving?Math.sin(ph+L.ph)*.75:0;
  M.wool.position.z=moving?Math.abs(Math.sin(ph))*1.4:Math.sin(t*2.2)*.25;M.wool.rotation.x=moving?Math.sin(ph)*.04:0;
  // head: nods while walking; grazes now and then while standing (head down, chewing)
  const graze=!moving&&Math.sin(t*.55+h.x*.01)>.35,chew=graze?Math.sin(t*9)*.06:0;
  const pitch=moving?Math.sin(ph*2)*.08:graze?.75+chew:Math.sin(t*1.3)*.05;M.head.rotation.y+=(pitch-M.head.rotation.y)*Math.min(1,dt*6);M.head.position.z=15+(graze?-2:0);
  M.head.rotation.z=moving?0:Math.sin(t*.8+h.y*.01)*.25;
  M.tail.rotation.z=Math.sin(t*(moving?14:5))*(moving?.6:.3);
  for(const {e,sy} of M.ears)e.rotation.x=sy*(.25+Math.max(0,Math.sin(t*3.1+sy))*.25)}
/* The Beastmaster's spirit wolf (owner request 2026-12-07), after the blue ghost wolf on his card: a pale blue wolf, see-through,
   with a white glowing ruff, tail tip and eyes, and blue wisps drifting off its back. It trots, gallops when it runs or charges
   (nose down, ears back), opens its jaws to bite, wags its tail and rises out of the ground when it is called (h.rise 0 to 1). */
const GW={b:0x3f86ee,b2:0x2c64d0,lt:0x6fe2ff,wh:0xc8f8ff,dp:0x1e48b4,nose:0x0e2470,alpha:.8};// as on the card: a deep blue body edged in glowing cyan
function ghostWolfModel(){const M=rigBase(),{part,inner}=M;M.gwolf=1;M.inner.position.z=0;M.body.position.z=0;M.ph=0;
  M.legs=[];for(const [x,y,front,ph] of [[7,3.2,1,0],[7,-3.2,1,.35],[-8,3.2,0,Math.PI],[-8,-3.2,0,Math.PI+.35]]){const g=new Group();g.position.set(x,y,10);inner.add(g);
    part(g,2.8,2.6,6,GW.b,0,0,-3);part(g,2.2,2.2,4.4,GW.b2,front?.3:-.3,0,-7.6);part(g,3.2,2.6,1.4,GW.lt,.5,0,-9.3);M.legs.push({g,front,ph})}
  const t=new Group();inner.add(t);M.torso=t;
  part(t,18,8.4,7.4,GW.b,0,0,14);part(t,7,9.2,9,GW.lt,7,0,14.6,1);part(t,13,6.4,2,GW.dp,-1,0,10.2);part(t,15,5,1.6,GW.lt,-1,0,18.2,1);part(t,6.4,8.8,8,GW.b,-7,0,14.4);
  part(t,4,9,4.4,GW.wh,9.4,0,18.6,1);part(t,2.4,9.4,2.4,GW.wh,4.4,0,18.4,1);
  M.head=new Group();M.head.position.set(11.5,0,19.5);t.add(M.head);const H=M.head;
  part(H,7,7,6.4,GW.b,1.5,0,0);part(H,3.2,7.4,1.6,GW.lt,3,0,3.2);part(H,6,4.2,3,GW.lt,7,0,-1);part(H,1.4,2.2,1.4,GW.nose,10.2,0,-.2);
  for(const s of [1,-1])part(H,1,1.6,1.2,0xffffff,5.1,s*2.2,1.3,1);
  M.ears=[];for(const s of [1,-1]){const e=new Group();e.position.set(.4,s*2.4,3.2);H.add(e);part(e,2.2,2.4,2.6,GW.b,0,0,1.3);part(e,1.4,1.6,2.4,GW.lt,0,0,3.6,1);M.ears.push(e)}
  M.jaw=new Group();M.jaw.position.set(4.6,0,-2.6);H.add(M.jaw);part(M.jaw,5.6,3.6,1.4,GW.lt,2.8,0,-.4);for(const s of [1,-1])part(M.jaw,1,.8,1.4,0xffffff,4.8,s*1.2,.8,1);
  M.tail=new Group();M.tail.position.set(-10.5,0,16.5);t.add(M.tail);part(M.tail,4.4,3.6,3.4,GW.b,-2,0,.4);part(M.tail,4.6,4.4,4,GW.lt,-5.6,0,1.4,1);part(M.tail,3.4,3.4,3.2,GW.wh,-8.8,0,2.2,1);
  M.wisps=[];for(let i=0;i<6;i++)M.wisps.push(part(t,1.6,1.6,1.6,i%2?GW.wh:GW.lt,0,0,0,1));
  return M}
function poseGhostWolf(M,h,t){const dt=M.lastT===undefined?0:Math.min(.1,Math.max(0,t-M.lastT));M.lastT=t;const rise=h.rise===undefined?1:h.rise,mv=!!h.moving,run=!!h.run,k=h.hit>0?Math.min(1,h.hit*5):0;
  M.root.visible=true;M.root.position.set(h.x,h.y,(h.z||0)+footZ(h,M,t)+jumpZ(h)-(1-rise)*12);M.root.rotation.z=h.face||0;M.root.scale.setScalar((h.size||1.7)*(.55+.45*rise));
  const ph=(h.walk||0)*(run?1.6:1.15);
  // trot: diagonal legs together; gallop: the front pair, then the hind pair, a little apart
  for(const L of M.legs){const p=run?L.ph:(L.front?0:Math.PI)+(L.g.position.y>0?0:Math.PI);L.g.rotation.y=mv?Math.sin(ph+p)*(run?.95:.6):0}
  M.torso.position.z=mv?Math.abs(Math.cos(ph))*(run?2.2:1):Math.sin(t*2.4)*.3;M.torso.rotation.y=(run?Math.sin(ph)*.06:0)+(h.charge?.12:0)-.2*k;
  // the bite: head down and forward while the jaw drops and snaps shut
  const b=h.bite>=0?Math.sin(Math.min(1,h.bite)*Math.PI):0;M.head.rotation.y=.28*b+(h.charge?.18:0);M.head.position.x=11.5+2*b;M.jaw.rotation.y=.75*b;
  M.head.rotation.z=mv||b?0:Math.sin(t*.7+h.x*.01)*.25;
  for(const e of M.ears)e.rotation.y=run||h.charge?-.55:Math.max(0,Math.sin(t*2.7))*-.15;
  M.tail.rotation.z=Math.sin(t*(mv?12:5))*(mv?.3:.5);M.tail.rotation.y=run?-.15:.12+Math.sin(t*1.6)*.05;
  // blue wisps drift up and back off its back and fade
  M.wisps.forEach((w,i)=>{const v=((h.still?0:t)*.8+i/M.wisps.length)%1;w.position.set(-4-v*12+i%3*3,(i%2?1:-1)*(1.5+v*2),18+v*10+Math.sin(t*3+i)*1.2);w.scale.setScalar(Math.max(.05,1-v))});
  setAlpha(M,(h.ghost||GW.alpha*(.25+.75*rise))*(h.blink?.55:1))}
/* a weapon lying in the world: the chibi weapon drawing given thickness, floating and turning (h.wart) */
function weaponModel(art){const root=new Group(),M={root,lootWpn:1,vmeshes:[],vmats:[],dispose(){M.vmeshes.forEach(m=>{m.material.dispose();m.dispose()})}};
  if(art){let v=HULL.get(art);if(!v){v=extrudeVoxels(art);HULL.set(art,v)}const g=new Group();g.rotation.x=Math.PI/2;g.position.z=12;const m=voxMesh(M,v);g.add(m);root.add(g);M.spin=g}return M}
/* Phase 13 (2026-12-20): the stage props (chests, bells, eggs, shrines, braziers, lanterns, signs, loot) are no longer sharp blocks: each block
   has its edges and corners rounded (radius a fifth of its thinnest side, at most 1.8), so they read as made things, smooth and solid. The
   rounded box is built once per size and shared. Mirrored like flipBox (this view's picture is mirrored). */
const RBOX=new Map();
function roundBox(w,d,h){const key=w+','+d+','+h;let g=RBOX.get(key);if(g)return g;const r=Math.min(1.8,Math.min(w,d,h)*.2),hx=w/2,hy=d/2,hz=h/2;
  g=new BoxGeometry(w,d,h,3,3,3);const P=g.attributes.position,N=g.attributes.normal;for(let i=0;i<P.count;i++){const x=P.getX(i),y=P.getY(i),z=P.getZ(i),
      ix=Math.max(-hx+r,Math.min(hx-r,x)),iy=Math.max(-hy+r,Math.min(hy-r,y)),iz=Math.max(-hz+r,Math.min(hz-r,z)),nx=x-ix,ny=y-iy,nz=z-iz,l=Math.hypot(nx,ny,nz);
    if(l>1e-6){P.setXYZ(i,ix+nx/l*r,iy+ny/l*r,iz+nz/l*r);N.setXYZ(i,nx/l,ny/l,nz/l)}}
  g.scale(1,-1,1);g.userData.shared=1;RBOX.set(key,g);return g}
function propModel(name,cols){if(name==='sheep')return sheepModel();const M=rigBase(),anims=[];M.prop=1;M.inner.position.z=0;M.body.position.z=0;
  {const part=M.part;M.part=(parent,w,d,h,c,x,y,z,glow)=>{const m=part(parent,w,d,h,c,x,y,z,glow),old=m.geometry;m.geometry=roundBox(w,d,h);old.dispose();return m}}
  for(const b of PROP_SHAPES[name]||[]){const c=typeof b[3]==='string'?(cols&&cols[b[3]])||0x888888:b[3];
    if(b[7]==='lid'){if(!M.lid){M.lid=new Group();M.lid.position.set(CHEST_HINGE[0],0,CHEST_HINGE[1]);M.inner.add(M.lid)}M.part(M.lid,b[0],b[1],b[2],c,b[4]-CHEST_HINGE[0],b[5],b[6]+b[2]/2-CHEST_HINGE[1],b[8]);continue}
    if(b[7]==='swing'){if(!M.swing){M.swing=new Group();M.swing.position.z=BELL_BEAM;M.inner.add(M.swing)}M.part(M.swing,b[0],b[1],b[2],c,b[4],b[5],b[6]+b[2]/2-BELL_BEAM,b[8]);continue}
    const m=M.part(M.inner,b[0],b[1],b[2],c,b[4],b[5],b[6]+b[2]/2,b[8]);if(b[7])anims.push([m,b[7],m.position.z,m.rotation.z])}
  M.anims=anims;return M}
function poseProp(M,h,t){if(M.sheep){poseSheep(M,h,t);return}M.root.position.set(h.x,h.y,(h.z||0)+footZ(h,M,t));M.root.rotation.z=h.face||0;M.root.scale.setScalar(h.size||1);
  if(M.swing)M.swing.rotation.y=h.swing||0;if(M.lid)M.lid.rotation.y=h.lid||0;
  for(const [m,a,z0] of M.anims){if(a==='bob'){m.position.z=z0+Math.sin(t*3+h.x)*2.5;m.rotation.z=t*1.6}else if(a==='flame'){m.scale.set(1,1,.8+.35*Math.abs(Math.sin(t*14+h.x)))}else if(a==='glow'){const k=.85+.15*Math.sin(t*4);m.scale.set(k,k,k)}
    else if(a==='walk'||a==='walk2'){m.rotation.y=h.moving?Math.sin(t*12)*(a==='walk'?.6:-.6):0}}}
/* ---- The haven: a castle standing on the haven spot (a log house until 2026-12-10) ----
   Owner request 2026-12-10: heroes get a bright castle where good people gather, villains a dark and frightening keep;
   the same rooms inside, with their own furniture, colours and grounds, and twice the old house's size so four players
   fit inside. Back walls (north and west) always stand; the front walls (east and south, the camera's side) and three of
   the corner towers sink low and the roofs lift away while the local hero is inside, so the hall shows from above. The
   gate on the south wall swings in as someone comes to it from outside and out as they leave. Inside are the haven's
   stations, each under a floating icon: the shop (potion), weapon upgrades (sword), training (dumbbell) and saving
   (diskette), plus a bed to rest in. Drawing only: the stations open the haven's own menus (effects3d.js vxSafe), and its
   rules are unchanged. h: {x,y,fac ('hero' or 'villain'), door (-1 out, 0 shut, 1 in), inside (0 or 1), station} */
export const HOUSE={w:420,d:340,wall:72,course:6,doorW:84,doorH:54,
  // the size and gate match HAVEN in game.js, whose walls are solid (test-three checks). Station spots from the castle
  // centre, spread along the walls with room between them: anyone inside the castle is at the haven, so all menus work
  stations:[{k:'shop',x:124,y:-44,label:'Shop',col:0xe0503a},{k:'weapons',x:-124,y:52,label:'Weapons',col:0xc8d0d8},{k:'gym',x:140,y:112,label:'Training',col:0x6fd06f},{k:'save',x:44,y:-112,label:'Save progress',col:0x4a8ae0}],
  // players start and respawn at +60,+30 and in a row west of it, 30 apart (game.js), so no station tile may sit within reach of that row
  spawn:{x:60,y:30},bed:{x:157,y:-122},hearth:-68,
  // the watchtower in the north-west corner (WATCH in game.js; test-three checks the two against each other): its middle, the shaft, the
  // platform's edge (the castle's own border), its height, where the ladder hangs and where a climber stands under it
  tower:{x:-168,y:-128,r:34,crown:42,h:400,ladder:-83,foot:-74},
  // the two looks: stone, roof, trim, banner, glass, carpet, floor, fire; the names float over the gate
  looks:{
    hero:{name:'Haven Castle',stone:[0xcdb994,0xbda985,0xdac9a4,0xae9a76],mortar:0x7a6a50,roof:[0x565c6c,0x484e5e,0x62687a],base:0x8e7c5c,lit:0xe8d8b4,moss:0x6a7a3a,trim:0xd9a22a,banner:0x2a4a9a,emblem:0xf0c84a,glass:0xffe0a0,carpet:0x2c4a9a,carpet2:0xd9a22a,floor:[0xe8e0cc,0xc8c0ac],fire:0xff9a3a,wood:0x8a6038,metal:0xb8c0c8},
    villain:{name:'Dread Keep',stone:[0x4a4e58,0x40444d,0x565a64,0x363940],mortar:0x16181d,roof:[0x262930,0x30333b,0x1e2026],base:0x2a2c32,lit:0x70747e,moss:0x4a4a38,trim:0x8a1a1a,banner:0x7a1010,emblem:0x101010,glass:0xff7a2a,carpet:0x6a0e0e,carpet2:0x2a0606,floor:[0x2a2630,0x1e1a24],fire:0x6aff4a,wood:0x3a2a22,metal:0x4a4650}}};
/* floating icons, block by block: [w,d,h,colour,x,y,z(centre),glow] */
const HOUSE_ICONS={
  shop:[[7,7,8,0xd83a3a,0,0,0,1],[8,8,2,0xa82a2a,0,0,-4],[3,3,4,0xe8e0d0,0,0,6],[3.6,3.6,1.6,0x8a6a40,0,0,8.6],[2,7.4,2,0xff9a8a,0,0,1,1]],
  weapons:[[2.4,1.4,16,0xc8d0d8,0,0,3,1],[1,1.6,13,0xffffff,0,0,4,1],[9,2.4,1.8,0xd9a22a,0,0,-5.6],[2,2,5,0x6a4a2a,0,0,-9],[2.8,2.8,2,0xd9a22a,0,0,-12.4]],
  gym:[[14,1.8,1.8,0xa8b0b8,0,0,0],[3,6,6,0x3a3a44,-6,0,0],[3,6,6,0x3a3a44,6,0,0],[1.6,7,7,0x55555e,-8.4,0,0],[1.6,7,7,0x55555e,8.4,0,0]],
  tower:[[3.4,3,9,0xf0c84a,0,0,-4,1],[13,3,3,0xd9a22a,0,0,1.8,1],[8.4,3,3,0xf0c84a,0,0,4.6,1],[3.8,3,3,0xffe9a0,0,0,7.4,1]],
  save:[[12,2,12,0x2a5aa0,0,0,0],[6,2.2,4,0xc8d0d8,0,0,3.6],[2,2.4,3,0x2a5aa0,1.4,0,3.6],[8,2.2,4.4,0xf0ece0,0,0,-3.2],[6,2.4,.8,0x6a8ab0,0,0,-2.6],[1.6,2.2,1.6,0x1a3a70,-5,0,5]]
};
/* Static blocks of one group joined into at most three meshes: floor stones, everything else, and what glows. Each corner keeps its own colour
   (joinMat in joined.js), so a castle of three thousand blocks costs a few dozen draw calls (until 2026-12-13 one mesh per colour, 240 of them).
   mats: [floor, rest, glow]. keep: meshes left alone (animated ones). Returns the new geometries, for dispose. */
function mergeParts(group,mats,floor=[],keep){const by=new Map(),made=[];
  for(const m of group.children.slice()){if(!m.isMesh||m.children.length||(keep&&keep.has(m))||!m.geometry.index)continue;m.updateMatrix();const k=m.material.isMeshBasicMaterial?2:floor.includes(m.material.color.getHex())?0:1;if(!by.has(k))by.set(k,[]);by.get(k).push(m)}
  for(const [kind,ms] of by){let nv=0,ni=0;for(const m of ms){nv+=m.geometry.attributes.position.count;ni+=m.geometry.index.count}
    const P=new Float32Array(nv*3),N=new Float32Array(nv*3),K=new Uint8Array(nv*3),L=new Uint8Array(nv*2),I=new Uint32Array(ni);let v=0,k=0;
    for(const m of ms){const g=m.geometry.clone().applyMatrix4(m.matrix),p=g.attributes.position.array,n=g.attributes.normal.array,ix=g.index.array,c=m.material.color,e=v+g.attributes.position.count;P.set(p,v*3);N.set(n,v*3);for(let q=0;q<ix.length;q++)I[k+q]=ix[q]+v;
      for(let q=v;q<e;q++){K[q*3]=c.r*255+.5;K[q*3+1]=c.g*255+.5;K[q*3+2]=c.b*255+.5;L[q*2]=CHAR_GLOW*255+.5;L[q*2+1]=kind===2?255:0}v=e;k+=ix.length;g.dispose();group.remove(m)}
    const geo=new BufferGeometry();geo.setAttribute('position',new BufferAttribute(P,3));geo.setAttribute('normal',new BufferAttribute(N,3));geo.setAttribute('color',new BufferAttribute(K,3,true));geo.setAttribute('lit',new BufferAttribute(L,2,true));geo.setIndex(new BufferAttribute(I,1));
    const one=new Mesh(geo,mats[kind]);one.castShadow=kind<2;group.add(one);made.push(geo)}
  return made}
/* The Dread Keep's flag (owner request 2026-12-18, laid out in Sculta first): ten strips of dark red cloth with a black hem and a swallowtail,
   and the villains' mark on both faces, a horned skull with burning eyes (H horn, S bone, E eye). Each block keeps its strip as userData.k
   (0 to 4, the old five-strip scale) so poseHouse ripples the cloth and the mark together. Until then five loose slabs and a white square. */
const DREAD_MARK=['H......H','HH....HH','.HSSSSH.','SSSSSSSS','SEESSEES','SEESSEES','SSS..SSS','.SSSSSS.','.S.SS.S.','..SSSS..'];
// the blocks go in one group per strip, and houseModel joins each strip (about a dozen meshes, not 87)
function dreadFlag(part,f){const sw=3.7,c=1.85,hem=0x1a0808,S=[];for(let i=0;i<10;i++){const g=new Group();g.userData.k=i*4/9;f.add(g);S.push(g)}
  for(let i=0;i<10;i++){const x=2+sw*i+sw/2,g=S[i];for(const [t,b] of i<9?[[11,-11]]:[[11,3.2],[-3.2,-11]]){part(g,sw+.05,1.2,t-b,i%2?0x5a0c0c:0x7a1010,x,0,(t+b)/2);
    if(t===11)part(g,sw+.05,1.5,1.4,hem,x,0,10.3);if(b===-11)part(g,sw+.05,1.5,1.4,hem,x,0,-10.3)}}
  DREAD_MARK.forEach((row,r)=>[...row].forEach((ch,k)=>{if(ch==='.')return;const x=2+sw*3+k*c+c/2;part(S[Math.floor((x-2)/sw)],c+.02,1.7,c+.02,{H:0xc8b48a,S:0xe8e0d0,E:0xff2a1a}[ch],x,0,8.925-r*c,ch==='E'?1:0)}))}
function houseModel(fac){
  const M=rigBase(),{part,inner}=M,L=HOUSE.looks[fac==='villain'?'villain':'hero'],evil=L===HOUSE.looks.villain;M.house=1;M.fac=evil?'villain':'hero';M.inner.position.z=0;M.body.position.z=0;M.doorA=0;M.roofK=0;M.lastT=null;M.flames=[];
  const {w,d,wall,course,doorW,doorH}=HOUSE,hx=w/2,hy=d/2,T=8,st=L.stone;
  const back=new Group(),front=new Group(),roof=new Group(),door=new Group(),grounds=new Group();inner.add(back,front,roof,grounds);M.front=front;M.roof=roof;M.door=door;
  // each wall and each corner tower is a group of its own, so in third person only what stands between the camera and the hero sinks (h.low)
  const sub=g=>{const q=new Group();g.add(q);return q},gN=sub(back),gW=sub(back),gS=sub(front),gE=sub(front),gC=[back,front,front,front].map(sub),mW=sub(grounds),mE=sub(grounds);M.sides=[[gN],[gW,mW],[gS],[gE,mE],...gC.map(g=>[g])].map((g,i)=>({g,k:0,s:i===4?.94:.78}));/* s: how much of its height a side loses when it sinks; the watchtower nearly all, or what is left of 400 would still stand in the way */
  const flame=(g,x,y,z,s,c)=>{const m=part(g,s,s,s*1.4,c,x,y,z,1);M.flames.push(m);return m};
  const hash=(a,b)=>{const q=Math.sin(a*12.9898+b*78.233)*43758.5453;return q-Math.floor(q)};
  // ---- floor: big stone tiles, a long carpet from the gate to the far wall ----
  {const n=12,m=10,tw=(w-T*2)/n,td=(d-T*2)/m;for(let j=0;j<m;j++)for(let i=0;i<n;i++)part(inner,tw-.4,td-.4,1,L.floor[(i+j)%2],-hx+T+(i+.5)*tw,-hy+T+(j+.5)*td,.5)}
  part(inner,44,d-T*2-30,.6,L.carpet,0,15,1.3);part(inner,36,d-T*2-36,.7,L.carpet2,0,15,1.5);part(inner,30,d-T*2-40,.8,L.carpet,0,15,1.7);
  // ---- walls: courses of stone blocks of mixed length and shade over a dark mortar core, so the joints show ----
  const blocks=(g,x0,x1,y,z,horiz,c)=>{const lens=[48,36,56,42,30,52];let a=x0,k=(c*3)%lens.length;while(a<x1-.5){const len=Math.min(lens[k%lens.length],x1-a),mid=a+len/2,col=st[Math.floor(hash(mid,z)*st.length)];
      if(horiz)part(g,len-1,T,course-.6,col,mid,y,z);else part(g,T,len-1,course-.6,col,y,mid,z);a+=len;k++}};
  part(gN,w-2,T-2,wall,L.mortar,0,-hy+T/2,wall/2);part(gW,T-2,d-2,wall,L.mortar,-hx+T/2,0,wall/2);part(gE,T-2,d-2,wall,L.mortar,hx-T/2,0,wall/2);
  part(gS,(w-doorW)/2-1,T-2,wall,L.mortar,-hx+(w-doorW)/4,hy-T/2,wall/2);part(gS,(w-doorW)/2-1,T-2,wall,L.mortar,hx-(w-doorW)/4,hy-T/2,wall/2);part(gS,doorW+2,T-2,wall-doorH,L.mortar,0,hy-T/2,doorH+(wall-doorH)/2);
  for(let c=0;c<wall/course;c++){const z=c*course+course/2;
    blocks(gN,-hx,hx,-hy+T/2,z,true,c);blocks(gW,-hy,hy,-hx+T/2,z,false,c);blocks(gE,-hy,hy,hx-T/2,z,false,c);
    if(z>doorH)blocks(gS,-hx,hx,hy-T/2,z,true,c);else{blocks(gS,-hx,-doorW/2,hy-T/2,z,true,c);blocks(gS,doorW/2,hx,hy-T/2,z,true,c)}}
  // battlements along every wall top (villains: tall spikes)
  let mk=0;const merl=(g,x,y)=>{if(evil){part(g,7,7,9,st[1],x,y,wall+4.5);if(mk++%4===2){part(g,1.6,1.6,6,0x14101a,x,y,wall+12);part(g,5,5,5,0xe8e0d0,x,y,wall+17);part(g,1.4,.6,1.4,0x14101a,x,y+2.6,wall+17.5)}else part(g,3,3,8,0x14101a,x,y,wall+13)}else{part(g,10,T+1,9,st[2],x,y,wall+4.5)}};
  for(let x=-hx+24;x<=hx-24;x+=18){merl(gN,x,-hy+T/2);merl(gS,x,hy-T/2)}for(let y=-hy+24;y<=hy-24;y+=18){merl(gW,-hx+T/2,y);merl(gE,hx-T/2,y)}
  part(gN,w,T+3,3,L.lit,0,-hy+T/2,wall-1);part(gW,T+3,d,3,L.lit,-hx+T/2,0,wall-1);part(gE,T+3,d,3,L.lit,hx-T/2,0,wall-1);part(gS,w,T+3,3,L.lit,0,hy-T/2,wall-1);
  // ---- round towers and cone spires, after the owner's reference pictures (2026-12-11): heroes a warm sandstone castle with
  // slate cones, villains a cold grey gothic keep with needle spires, pinnacles and balconies. A round body is a ring of
  // stone blocks (n sides) in courses of mixed shade; a cone is stacked eight-point layers. Shafts stand in their wall's
  // group (the north-west ones stay up while inside); caps go with the roof, which lifts away inside. ----
  const TAU=Math.PI*2,pick=(x,y,z)=>st[Math.floor(hash(x+z*.37,y-z)*st.length)];
  const ring=(g,x,y,R,h,z,col,n=12,t=5,glow)=>{const wd=2*R*Math.tan(Math.PI/n)+.8;for(let k=0;k<n;k++){const a=k/n*TAU;part(g,t,wd,h,typeof col==='function'?col(k):col,x+Math.cos(a)*(R-t/2),y+Math.sin(a)*(R-t/2),z,glow).rotation.z=a}};
  const disc=(g,x,y,r,h,c,z,glow)=>{const q=r*1.64;part(g,q,q,h,c,x,y,z,glow);part(g,q,q,h,c,x,y,z,glow).rotation.z=Math.PI/4};
  // villain windows are mostly dark slits; one in three burns (the reference's few lit windows)
  let wn=0;const lit=()=>!evil||wn++%3===0,gl=()=>{const on=lit();return [on?L.glass:0x101218,on]};
  const winR=(g,x,y,R,a,z,ht)=>{const c=Math.cos(a),sn=Math.sin(a),[gc,go]=gl();part(g,1.6,evil?2.6:4.4,ht,gc,x+c*(R+.2),y+sn*(R+.2),z,go).rotation.z=a;part(g,2.4,evil?4.4:6.4,2,evil?L.lit:L.trim,x+c*(R+.6),y+sn*(R+.6),z+ht/2+1.2).rotation.z=a;
    if(evil){part(g,2.2,2.4,3,L.lit,x+c*(R+.6),y+sn*(R+.6),z+ht/2+3.4).rotation.z=a}};
  const cone=(g,x,y,r,ht,z)=>{ht*=evil?1:1.3;const n=r<8?4:evil?11:10;for(let k=0;k<n;k++){const u=k/n,rr=r*(evil?Math.pow(1-u,1.5):Math.pow(1-u,1.15)*.96+.04);disc(g,x,y,Math.max(1.2,rr),ht/n+.4,L.roof[k%L.roof.length],z+(k+.5)*ht/n)}
    part(g,1.4,1.4,evil?16:14,evil?0x1a1c20:0x3a3a40,x,y,z+ht+(evil?8:7));if(evil)part(g,3,1,3,L.glass,x,y,z+ht+10,1);else{part(g,3.4,3.4,3.4,L.trim,x,y,z+ht+4,1);part(g,1,9,6,L.banner,x,y+5,z+ht+11)}};
  const spike=(g,x,y,r,ht,z)=>{for(let k=0;k<3;k++)part(g,r*(1.6-k*.5),r*(1.6-k*.5),ht/3+.3,L.roof[k%2],x,y,z+(k+.5)*ht/3);part(g,.9,.9,ht*.35,0x1a1c20,x,y,z+ht*1.15)};
  // a round tower: plinth, courses, string courses, windows on the camera's side, a corbelled gallery, then its cone
  const rtower=(g,cap,x,y,R,H,sp,o={})=>{const n=R>22?14:R>12?10:8;ring(g,x,y,R+2,8,4,L.base,n,6);
    for(let z=8;z<H;z+=16){const zz=z,hh=Math.min(16,H-z);ring(g,x,y,R,hh,z+hh/2,k=>pick(x+k,y,zz),n,6)}
    disc(g,x,y,R-4,2,st[3],H-1);for(const zz of o.bands||[H*.5])ring(g,x,y,R+1.2,2.4,zz,L.lit,n,2.2);
    for(let zz=o.w0||26;zz<H-14;zz+=o.ws||26)for(const a of o.wa||[Math.PI*.25,Math.PI*.6,Math.PI*.95,-.1])winR(g,x,y,R,a,zz,evil?11:9);
    ring(g,x,y,R+3,5,H+2.5,st[2],n,4);if(evil){ring(g,x,y,R+3.6,1.4,H+5.5,0x1a1c20,n,1.2);for(let k=0;k<8;k++){const a=k/8*TAU;part(g,1.2,1.2,5,0x1a1c20,x+Math.cos(a)*(R+3),y+Math.sin(a)*(R+3),H+8)}}
    else for(let k=0;k<n;k+=2){const a=k/n*TAU;part(g,5,5,6,st[2],x+Math.cos(a)*(R+1.5),y+Math.sin(a)*(R+1.5),H+8)}
    if(o.balc){const z=o.balc;ring(g,x,y,R+4,2,z,st[3],n,5);for(let k=0;k<n;k++){const a=k/n*TAU;part(g,1,1,5,0x1a1c20,x+Math.cos(a)*(R+6),y+Math.sin(a)*(R+6),z+3.5)}}
    if(evil&&!o.flat)for(let k=0;k<6;k++){const a=k/6*TAU+.3;spike(cap,x+Math.cos(a)*(R+1),y+Math.sin(a)*(R+1),2.6,14+R*.4,H+5)}
    if(!o.flat)cone(cap,x,y,R+(evil?3:4),sp,H+(evil?6:4))};
  const cnr=[[-1,-1],[1,-1],[-1,1],[1,1]],cR=evil?24:28,cH=wall+(evil?44:34),cS=evil?96:78;
  cnr.forEach(([a,b],i)=>i&&rtower(gC[i],roof,a*(hx-14),b*(hy-14),cR,cH,cS,{bands:[wall-1,cH*.55],balc:evil?cH-24:0}));
  // ---- the watchtower in the north-west corner (owner request 2026-12-13): the castle's own stone carried up past every spire to a
  // platform in the open air, with a parapet round it and a ladder up its outside, from the hall through the roof to the gap on its
  // south side. It is part of the walls, so it stays when the roof lifts ----
  {const W=HOUSE.tower,g=gC[0],x=W.x,y=W.y,R=W.r,H=W.h,C=W.crown,n=16,cut=H-34,dark=0x1c1e24,Q=Math.PI/2,
      put=(a,r,ww,dd,hh,c,z,glow)=>{const m=part(g,ww,dd,hh,c,x+Math.cos(a)*r,y+Math.sin(a)*r,z,glow);m.rotation.z=a;return m};
    part(g,25,25,wall+7,st[3],-hx+12.5,-hy+12.5,(wall+7)/2);part(g,28,28,3,L.lit,-hx+12.5,-hy+12.5,wall+8);
    ring(g,x,y,R+3,12,6,L.base,n,8);for(let z=12;z<cut;z+=16){const zz=z,hh=Math.min(16,cut-z);ring(g,x,y,R,hh,z+hh/2,k=>pick(x+k*7,y,zz),n,7)}
    for(const z of [wall+3,152,230,308])ring(g,x,y,R+1.7,3,z,L.lit,n,3.4);if(evil){ring(g,x,y,R+4,2,290,st[3],n,6);for(let k=0;k<n;k++)if(k!==4)put(k/n*TAU,R+5.4,1,1,6,0x1a1c20,294)}
    for(let z=104,i=0;z<cut-18;z+=34,i++)for(let k=0;k<3;k++)winR(g,x,y,R,[[-.02,2.5,4.2],[.75,3.15,5.1]][i%2][k],z,evil?14:12);
    // it widens under the platform, on corbels
    for(let k=0;k<4;k++)ring(g,x,y,R+2+k*2,5.8,cut+2.9+k*5.6,[st[3],L.base,st[1],L.lit][k],n,7+k*2);for(let k=0;k<n;k++)if(k!==4)put((k+.5)/n*TAU,C-3,6,5,11,k%2?st[3]:st[1],H-17);
    ring(g,x,y,C,12,H-6,k=>pick(x-k*5,y,H),n,9);for(let j=-5;j<=5;j++)for(let i=-5;i<=5;i++)if(Math.hypot(i,j)*8<36)part(g,7.7,7.7,3,(i+j)%2?st[1]:st[0],x+i*8,y+j*8,H-1.35);
    // the parapet, low enough to look over, open to the south where the ladder comes up
    for(let k=0;k<32;k++){const a=k/32*TAU,w2=2*C*Math.tan(Math.PI/32)+.6;if(Math.abs(k-8)<2)continue;put(a,C-2.6,5,w2,9,st[(k>>1)%4],H+4.5);put(a,C-2.6,6.4,w2,1.5,L.lit,H+9.6);
      if(k%4<2&&Math.abs(k-8.5)>2)put(a,C-2.6,5,w2,6.5,st[2],H+13.5);if(evil&&k%4===0&&k!==8){put(a,C-2.6,2,2,11,0x14101a,H+22)}}
    for(const s of [-1,1]){const a=Q+s*.3;put(a,C-3,4,4,17,evil?dark:L.wood,H+8.5);put(a,C-3,5,5,evil?5:3,evil?0xe8e0d0:L.trim,H+18.5,evil?0:1)}
    // the ladder: rails, rungs, and irons that hold it to the wall
    for(const s of [-8,8]){part(g,2.4,2.4,H+15,evil?dark:L.wood,x+s,W.ladder,(H+15)/2);for(let z=44;z<H-30;z+=58)part(g,2,W.ladder-y-R+2,2.6,L.metal,x+s,(W.ladder+y+R)/2,z)}
    for(let z=7;z<H+3;z+=8)part(g,16,2,1.8,evil?0x8a8e98:0xc89a60,x,W.ladder,z);
    // fire baskets to the east and west, the flag on the far corner, and somebody's lookout: a spyglass (villains: a raven)
    for(const a of [.1,Math.PI+.1]){put(a,C-2.6,7,7,3,L.metal,H+18.5);flame(g,x+Math.cos(a)*(C-2.6),y+Math.sin(a)*(C-2.6),H+22,4.6,L.fire)}
    // (it leans out over the parapet: standing up straight it was between the camera and whoever looked the other way)
    {const a=Q*-1.5,n0=46,s0=.62,ux=Math.cos(a)*Math.cos(s0),uy=Math.sin(a)*Math.cos(s0),uz=Math.sin(s0),ox=x+Math.cos(a)*(C-1),oy=y+Math.sin(a)*(C-1),st0=part(g,n0,2.4,2.4,evil?dark:L.metal,ox+ux*n0/2,oy+uy*n0/2,H-7+uz*n0/2);st0.rotation.set(0,-s0,a,'ZYX');put(a,C+1,4,7,8,evil?dark:L.metal,H-7);
      const tx=ox+ux*n0,ty=oy+uy*n0,tz=H-7+uz*n0;part(g,4.4,4.4,4.4,evil?0xe8e0d0:L.trim,tx,ty,tz,evil?0:1);
      const f=new Group();f.position.set(ox+ux*n0*.86,oy+uy*n0*.86,tz-18);f.rotation.z=a;g.add(f);if(evil)dreadFlag(part,f);else{for(let k=0;k<5;k++)part(f,7.4,1.2,24-k*1.2,k%2?L.banner:0x35589e,5+k*7,0,0);part(f,8,1.8,8,L.emblem,12,0,0)}M.flag=f}
    {const a=-.62;if(evil){put(a,C-2.6,4,7,4.6,0x14141c,H+13);put(a,C-3.6,3.4,3.4,3.4,0x14141c,H+17);put(a,C-6.2,2,1.2,1.2,0xc8a040,H+16.8);put(a,C-5.3,.6,2.2,.8,0xff2a1a,H+17.8,1)}
      else{put(a,C-5.2,1.8,1.8,12,L.wood,H+6);put(a,C-3.6,13,2.8,2.8,L.trim,H+13.4).rotation.y=.12;put(a,C+2.6,2.6,3.6,3.6,0x3a3a40,H+12.6)}}}
  // smaller towers in the middle of the north, west and east walls
  for(const [x,y,g] of [[-112,-hy+2,gN],[112,-hy+2,gN],[-hx+2,10,gW],[hx-2,10,gE]])rtower(g,roof,x,y,evil?13:16,wall+(evil?30:20),evil?70:50,{bands:[wall-1],w0:40});
  // ---- the gatehouse: two small towers by the gate, banners, an arch and lamps ----
  for(const sx of [-1,1]){const gx=sx*(doorW/2+15),gy=hy-2,gr=15;rtower(gS,roof,gx,gy,gr,wall+22,evil?64:46,{bands:[doorH+6],w0:doorH+14,wa:[Math.PI*.5]});
    part(gS,12,1.6,30,L.banner,gx,gy+gr+.8,wall-26);part(gS,9,1.8,9,L.emblem,gx,gy+gr+1.2,wall-20);if(evil)part(gS,4,2,4,0xe8e0d0,gx,gy+gr+1.8,wall-21);
    part(gS,4,4,6,L.metal,gx-sx*6,gy+gr+2,doorH-4);flame(gS,gx-sx*6,gy+gr+2,doorH+1,3.6,L.fire)}
  part(gS,doorW+12,T+4,6,L.trim,0,hy-T/2,doorH+3);
  {const n=evil?6:4;for(let k=0;k<n;k++){const ww=(doorW-4)*(evil?1-(k+1)/(n+1):Math.cos((k+1)/(n+1)*Math.PI/2));part(gS,ww,T+5,3,k%2?st[2]:L.lit,0,hy-T/2,doorH+7.5+k*3)}
   for(const sx of [-1,1])for(let k=0;k<5;k++)part(gS,6,T+5,doorH/5-.4,k%2?st[2]:L.lit,sx*(doorW/2+2),hy-T/2,(k+.5)*doorH/5)}
  // ---- the gate, hinged on its west side (heroes: oak with iron bands and a gold ring; villains: black iron, red studs) ----
  door.position.set(-doorW/2,hy-T/2,0);gS.add(door);part(door,doorW,3,doorH,L.wood,doorW/2,0,doorH/2);
  for(let k=1;k<Math.floor(doorW/10);k++)part(door,1,3.4,doorH-2,evil?0x16141c:0x5a3a20,k*10,0,doorH/2);
  for(const zz of [.22,.55,.85])part(door,doorW-2,3.6,2.4,L.metal,doorW/2,0,doorH*zz);
  if(evil){for(let k=0;k<6;k++)part(door,2,4.4,2,0xc02020,8+k*13,0,doorH*.55+3,1);for(let k=0;k<5;k++)part(door,2.4,2.4,6,0x2a2830,10+k*16,0,doorH+3)}else part(door,4,4.4,4,L.trim,doorW-8,0,doorH*.45);
  // windows: tall and warm (villains: red slits)
  const win=(g,x,y,ww,dd)=>{const ht=evil?18:16,wd=evil?Math.max(ww,dd)*.45:Math.max(ww,dd);part(g,ww>dd?wd:1.4,ww>dd?1.4:wd,ht,L.glass,x,y,wall*.52,1);part(g,ww>dd?wd+4:T+2,ww>dd?T+2:wd+4,2.4,L.trim,x,y,wall*.52-ht/2-1.2)};
  for(const x of [-150,-30,40,150])win(gN,x,-hy+.5,14,1);for(const y of [-90,50,100])win(gW,-hx+.5,y,1,14);for(const y of [-100,50,110])win(gE,hx-.5,y,1,14);for(const x of [-150,-90,90,150])win(gS,x,hy-.5,14,1);
  // ---- hearth and chimney on the north wall; the chimney stays when the roof lifts ----
  {const hc=HOUSE.hearth;part(inner,40,14,28,st[3],hc,-hy+T+7,14);part(inner,24,6,10,0x14100c,hc,-hy+T+12,6);flame(inner,hc-5,-hy+T+13,4,5,L.fire);flame(inner,hc+5,-hy+T+13,4,4.4,L.fire);part(inner,46,16,4,L.trim,hc,-hy+T+7,30);
    part(gN,18,12,wall+30,st[0],hc,-hy+4,(wall+30)/2);part(gN,22,15,4,st[3],hc,-hy+4,wall+32)}
  // ---- the bed: a canopy bed (villains: black wood, blood-red sheets, a skull at the head) ----
  {const B=HOUSE.bed,bw=26,bl=42;part(inner,bw,bl,8,L.wood,B.x,B.y,4);part(inner,bw-2,bl-12,4,evil?0x7a0a0a:0x2c4a9a,B.x,B.y+5,10);part(inner,bw-6,9,5,evil?0x3a3440:0xeeeae0,B.x,B.y-15,10.5);part(inner,bw+2,3,22,L.wood,B.x,B.y-bl/2,11);
    for(const [a,b] of [[-1,-1],[1,-1],[-1,1],[1,1]])part(inner,2.4,2.4,34,L.wood,B.x+a*(bw/2),B.y+b*(bl/2),17);part(inner,bw+3,bl+3,2,evil?0x4a0a14:0x3a5ab0,B.x,B.y,34);
    if(evil)part(inner,6,5,6,0xe8e0d0,B.x,B.y-bl/2,25);else part(inner,6,2,6,L.trim,B.x,B.y-bl/2-1,24,1);
    part(inner,9,9,9,L.wood,B.x-20,B.y-16,4.5);flame(inner,B.x-20,B.y-16,11,3.2,L.fire)}
  // ---- stations: shop counter with potions, weapon rack and anvil, training dummy, save pedestal; each has a glowing floor tile ----
  const S={};for(const s of HOUSE.stations)S[s.k]=s;
  {const s=S.shop;part(inner,14,40,16,L.wood,s.x+14,s.y,8);part(inner,15,41,2,L.trim,s.x+14,s.y,17);for(let k=0;k<4;k++)part(inner,4,4,6,[0xd83a3a,0x3ac85a,0x4a8ae0,0xe8c95c][k],s.x+14,s.y-13+k*8.6,21,1);part(inner,10,10,14,L.wood,s.x+18,s.y+28,7);part(inner,10,10,14,L.wood,s.x+18,s.y-28,7)}
  {const s=S.weapons;part(inner,5,36,26,L.wood,s.x-18,s.y,13);for(let k=0;k<4;k++)part(inner,1.8,1.8,24,[0xc8d0d8,0xb02020,0xa8b0b8,L.trim][k],s.x-15,s.y-12+k*8,15);part(inner,12,7,5,0x3a3a44,s.x-2,s.y-16,11);part(inner,7,5,9,0x3a3a44,s.x-2,s.y-16,4.5)}
  {const s=S.gym;part(inner,3,3,24,L.wood,s.x+16,s.y+2,12);part(inner,10,10,13,evil?0x8a7a6a:0xc8a070,s.x+16,s.y+2,19);part(inner,7,7,7,evil?0x8a7a6a:0xc8a070,s.x+16,s.y+2,29);part(inner,16,2,2,L.wood,s.x+16,s.y+2,21);for(const [a,b] of [[0,-16],[-7,-16]])part(inner,6,6,5,0x3a3a44,s.x+a,s.y+b,2.5)}
  {const s=S.save;part(inner,14,14,4,st[3],s.x,s.y,2);part(inner,9,9,16,st[0],s.x,s.y,12);part(inner,14,14,3,L.trim,s.x,s.y,21.5);part(inner,4,4,4,evil?0xb02aff:0x4a8ae0,s.x,s.y,25,1)}
  for(const s of HOUSE.stations)part(inner,22,22,.5,s.col,s.x,s.y,2.3,1);part(inner,24,18,.5,L.trim,HOUSE.tower.x,HOUSE.tower.foot,2.3,1);
  // floating icons over the stations; they bob, turn and swell while the hero stands on their tile
  M.icons=[];for(const s of [...HOUSE.stations,{k:'tower',x:HOUSE.tower.x,y:HOUSE.tower.foot+16}]){const g=new Group();g.position.set(s.x,s.y,48);inner.add(g);for(const b of HOUSE_ICONS[s.k])part(g,b[0],b[1],b[2],b[3],b[4],b[5],b[6],b[7]);M.icons.push({g,s})}
  // ---- the hall's own furniture ----
  if(!evil){
    // banquet table with benches and candles, bookshelves on the west wall, tapestries, armour by the gate, plants and candle stands
    part(inner,92,24,3,L.wood,-50,-60,13);for(const a of [-40,40])for(const b of [-8,8])part(inner,3,3,12,0x5a3a20,-50+a,-60+b,6);
    for(const b of [-1,1])part(inner,86,7,7,0x6a4428,-50,-60+b*20,3.5);
    for(const a of [-36,-12,12,36]){part(inner,2.4,2.4,5,0xf0ece0,-50+a,-60,17);flame(inner,-50+a,-60,20.5,1.8,L.fire)}part(inner,10,6,4,0xc84030,-50,-60,16);
    for(const y of [-70,-20,30,80]){part(gW,10,40,40,0x5a3a22,-hx+T+5,y,20);for(let k=0;k<4;k++)for(let b=0;b<5;b++)part(gW,4,6,7,[0x8a2a2a,0x2a4a8a,0x2a6a3a,0xc8a050,0x6a3a7a][(k+b+y+500)%5],-hx+T+8,y-16+b*8,6+k*9.5)}
    for(const x of [150]){part(gN,26,1.4,40,L.banner,x,-hy+T+.8,wall-28);part(gN,14,1.6,14,L.emblem,x,-hy+T+1.2,wall-24);part(gN,30,2,2,L.trim,x,-hy+T+1,wall-7)}
    for(const x of [-64,64]){part(inner,9,7,20,0x9aa4b0,x,hy-24,10);part(inner,7,6,7,0xb8c0c8,x,hy-24,23.5);part(inner,2,8,18,0xd0d8e0,x+6,hy-24,14);part(inner,3,3,3,0x2a4a9a,x,hy-21,23)}
    for(const [x,y] of [[-188,124],[hx-30,20],[hx-22,-88],[30,hy-26]]){part(inner,12,12,10,0xa86a40,x,y,5);for(let k=0;k<5;k++)part(inner,6,6,6,[0x3a8a3a,0x4aa04a,0x2f7a34][k%3],x+((k*7)%5-2)*2.4,y+((k*3)%5-2)*2.4,13+k*2.4);part(inner,3,3,3,0xf06a8a,x,y,25)}
    for(const [x,y] of [[-90,110],[90,-10]]){part(inner,8,8,2,L.trim,x,y,1);part(inner,2.4,2.4,30,L.trim,x,y,16);part(inner,10,2,2,L.trim,x,y,31);for(const a of [-4,0,4])flame(inner,x+a,y,34,2,L.fire)}
    part(inner,120,84,.6,0x2a4a9a,0,40,1.9);part(inner,112,76,.7,L.trim,0,40,2.05);part(inner,104,68,.8,0x24408a,0,40,2.2);part(inner,22,22,.9,L.trim,0,40,2.35);
  }else{
    // a throne of skulls on a dais, a stone altar with green candles, shelves of jars, cages, chains, torn banners, a rune circle
    part(inner,40,28,5,st[3],100,-140,2.5);part(inner,22,16,10,0x1a161e,100,-142,10);part(inner,22,4,34,0x1a161e,100,-150,22);part(inner,4,14,12,0x1a161e,89,-142,16);part(inner,4,14,12,0x1a161e,111,-142,16);
    for(const a of [-8,0,8])part(inner,5,4,5,0xe8e0d0,100+a,-151,41);part(inner,3,3,3,0xff2a1a,100,-149,36,1);
    part(inner,92,22,14,st[3],-50,-60,7);part(inner,94,24,2,0x5a0a0a,-50,-60,15);for(const a of [-36,-12,12,36]){part(inner,2.4,2.4,6,0x2a2a2a,-50+a,-60,19);flame(inner,-50+a,-60,23,2,L.fire)}part(inner,8,6,6,0xe8e0d0,-50,-60,19);
    for(const y of [-70,-20,30,80]){part(gW,10,40,40,0x241c20,-hx+T+5,y,20);for(let k=0;k<4;k++)for(let b=0;b<5;b++){const c=(k+b+y+400)%4;part(gW,4,5,c===0?5:7,[0xe8e0d0,0x3a8a3a,0x6a2a8a,0x8a1a1a][c],-hx+T+8,y-16+b*8,6+k*9.5,c===1||c===2)}}
    for(const x of [150]){part(gN,24,1.4,38,L.banner,x,-hy+T+.8,wall-29);part(gN,12,1.6,4,0x1a0606,x,-hy+T+1.2,wall-46);part(gN,8,1.8,8,0xe8e0d0,x,-hy+T+1.4,wall-22)}
    for(const x of [-64,64]){part(inner,10,8,22,0x2a2830,x,hy-24,11);part(inner,8,7,8,0x3a3640,x,hy-24,26);for(const a of [-1,1])part(inner,2,2,8,0x8a1010,x+a*4,hy-24,33);part(inner,2,8,22,0x5a5660,x+7,hy-24,15);part(inner,2.4,2,2,0xff2a1a,x,hy-20,27,1)}
    for(const [x,y] of [[hx-24,-82],[hx-30,30],[-150,130]]){for(let k=0;k<9;k++)part(inner,1.6,1.6,30,0x3a3640,x+((k%3)-1)*8,y+(Math.floor(k/3)-1)*8,15);part(inner,20,20,2,0x2a2830,x,y,31);part(inner,20,20,2,0x2a2830,x,y,1);part(inner,6,6,4,0xe8e0d0,x,y,4)}
    for(const x of [-100,-20,60])for(let k=0;k<4;k++)part(gN,2,2,3,0x5a5660,x,-hy+T+1,wall-10-k*4);
    for(const [x,y] of [[-90,110],[90,-10]]){part(inner,12,12,10,0x2a2830,x,y,5);part(inner,14,14,3,0x3a3640,x,y,11);flame(inner,x,y,16,7,L.fire)}
    {const R=46,n=20;for(let k=0;k<n;k++){const a=k/n*Math.PI*2;part(inner,15,3,.6,0xb02aff,Math.cos(a)*R,40+Math.sin(a)*R*.8,2.2,1).rotation.z=a+Math.PI/2}
     for(let k=0;k<6;k++){const a=k/6*Math.PI*2;part(inner,6,6,.7,0xff3a24,Math.cos(a)*R*.62,40+Math.sin(a)*R*.5,2.3,1)}}
    for(const [x,y] of [[-140,140],[30,120],[150,30]])part(inner,8,5,4,0xe8e0d0,x,y,2);
  }
  // ---- the grounds outside: a paved path to the gate, and on each side what fits the side ----
  if(evil){for(let k=0;k<10;k++){part(grounds,doorW-12,7,1.8,k%2?0x2e3036:0x3a3d44,0,hy+10+k*8,.9);part(grounds,doorW-16,1.6,2,0xc8ccd4,0,hy+12.5+k*8,1.9)}
    for(const sx of [-1,1])for(let k=0;k<6;k++){const x=sx*(doorW/2+20+hash(k,sx)*24),y=hy+30+k*14,h=14+hash(sx,k)*26;part(grounds,14,12,h,[0x4a4e58,0x3a3d45,0x5a5e68][k%3],x,y,h/2);part(grounds,8,7,h*.5,0x2a2c32,x+sx*4,y+3,h+h*.25);part(grounds,9,8,1.6,0xc8ccd4,x,y,h+.8)}}
  else{for(let k=0;k<4;k++)part(grounds,doorW-8,16,2.6,k%2?st[1]:st[3],0,hy+12+k*18,1.3);
    for(const [x,y] of [[-hx-14,-120],[-hx-18,60],[hx+16,-60],[hx+20,110],[-hx+30,-hy-16],[hx-50,-hy-18]]){const h=8+hash(x,y)*10;part(grounds,18,16,h,0x9a968c,x,y,h/2);part(grounds,10,10,h*.6,0x8a867c,x+5,y-4,h+h*.3);
      for(let k=0;k<4;k++)part(grounds,6,6,6,[0xe86a2a,0xd8902a,0xc84a24,L.moss][k],x+(k-1.5)*6,y+10,4+k%2*2)}
    for(const y of [-120,-40,40,120])for(const sx of [-1,1])part(sx<0?mW:mE,1.6,18,28,L.moss,sx*(hx+.9),y,wall*.35);}
  if(!evil){
    for(const sx of [-1,1]){part(grounds,124,10,3,0x5a3a22,sx*(doorW/2+90),hy+8,1.5);for(let k=0;k<12;k++)part(grounds,4,4,4,[0xf06a8a,0xf0d04a,0xe8e8f0,0x9a6af0][k%4],sx*(doorW/2+38)+sx*k*10,hy+8+((k%2)?2:-2),5);
      part(grounds,3,3,40,0x2a2a30,sx*(doorW/2+22),hy+38,20);part(grounds,8,8,8,0x2a2a30,sx*(doorW/2+22),hy+38,43);part(grounds,6,6,6,L.glass,sx*(doorW/2+22),hy+38,43,1);
      part(grounds,10,d-110,9,0x3a7a38,sx*(hx+11),0,4.5);for(let k=0;k<6;k++)part(grounds,6,6,6,0x4a9a44,sx*(hx+11),-110+k*44,10.5)}
  }else{
    for(const sx of [-1,1]){for(let k=0;k<7;k++){const x=sx*(doorW/2+30+k*20);part(grounds,2.4,2.4,20,0x1a181e,x,hy+14,10);part(grounds,1.6,1.6,5,0x8a1010,x,hy+14,22.5)}part(grounds,140,1.6,1.6,0x1a181e,sx*(doorW/2+90),hy+14,16);
      part(grounds,12,12,9,0x2a2830,sx*(doorW/2+22),hy+40,4.5);flame(grounds,sx*(doorW/2+22),hy+40,13,8,L.fire);
      for(const y of [-hy+40,hy-20]){const x=sx*(hx+26);part(grounds,6,6,46,0x2a221e,x,y,23);part(grounds,24,3,3,0x2a221e,x-sx*8,y,38).rotation.y=-sx*.5;part(grounds,3,20,3,0x2a221e,x,y-6,32).rotation.x=.5;part(grounds,16,3,3,0x2a221e,x+sx*6,y+4,44).rotation.y=sx*.6}
      for(let k=0;k<5;k++)part(grounds,14+k*3,2,.6,0xff4a1a,sx*(hx+14+(k%2)*10),-hy+60+k*58,.5,1);
      for(let k=0;k<3;k++){part(grounds,12,4,16,0x5a5660,sx*(hx+30),-40+k*50,8);part(grounds,6,4.2,2,0x3a3640,sx*(hx+30),-40+k*50,12)}
      for(let k=0;k<4;k++)part(grounds,5,4,4,0xe8e0d0,sx*(doorW/2+40+k*34),hy+30+(k%2)*12,2)}
    // a glowing moat of embers round the keep, broken where the path meets the gate
    {const m=16,c=0xff3a14,c2=0x5a0a06;part(grounds,w+2*m,8,.8,c2,0,-hy-m,.5);part(grounds,w+2*m-4,3,.4,c,0,-hy-m,1.1,1);for(const sx of [-1,1]){part(grounds,8,d+2*m,.8,c2,sx*(hx+m),0,.5);part(grounds,3,d+2*m-4,.4,c,sx*(hx+m),0,1.1,1);const sw=(w-doorW)/2-8;part(grounds,sw+m,8,.8,c2,sx*(doorW/2+8+(sw+m)/2),hy+m,.5);part(grounds,sw+m-4,3,.4,c,sx*(doorW/2+8+(sw+m)/2),hy+m,1.1,1)}}
  }
  // ---- roof: a stone deck behind the battlements and a stepped slate hall roof on it ----
  // ---- the upper castle over the hall (it lifts away inside): roofed ranges of rooms round a tall round keep (heroes) or a
  // stepped gothic tower (villains), with tower clusters of mixed height between them, so the outline climbs to the middle ----
  part(roof,w-2*T-6,d-2*T-6,3,L.base,0,0,wall+1.5);const Z=wall+3;
  // Phase 13 (Z-210): the hall's ceiling, seen from inside in third person: heavy beams across the hall on two long girders, under the deck
  {const iw=w-2*T-6,id=d-2*T-6,bm=evil?0x1c1612:0x5a3e24,gd=evil?0x14100e:0x4a321c;for(const y of [-id*.22,id*.22])part(roof,iw,7,6,gd,0,y,wall-3);
    for(let x=-iw/2+18;x<iw/2-10;x+=34)if(Math.abs(x-HOUSE.tower.x)>22)part(roof,5,id,4.5,bm,x,0,wall-1.5)}// none across the ladder's way up
  // the ladder's way through: a dark opening in the deck with a wooden frame
  {const W=HOUSE.tower,fy=W.foot+3;part(roof,30,26,.6,0x0a0806,W.x,fy,Z+.4);for(const s of [-1,1]){part(roof,3,32,5,L.wood,W.x+s*16.5,fy,Z+2.5);part(roof,36,3,5,L.wood,W.x,fy+s*14.5,Z+2.5)}}
  // a range of rooms: stone courses, a band, windows on every face, a stepped pitched roof along its long side, dormers, a chimney
  const range=(x0,x1,y0,y1,h,o={})=>{const cx=(x0+x1)/2,cy=(y0+y1)/2,W=x1-x0,D=y1-y0,alongX=W>=D;
    for(let z=0;z<h;z+=9){const hh=Math.min(9,h-z);part(roof,W,D,hh,pick(cx,cy,z),cx,cy,Z+z+hh/2)}part(roof,W+3,D+3,2.4,L.lit,cx,cy,Z+h-1);
    const wz=Z+h*.55,ws=evil?16:18;for(let q=x0+10;q<x1-6;q+=ws){const [gc,go]=gl();part(roof,evil?3:5,1,evil?12:8,gc,q,y1+.3,wz,go)}for(let q=y0+10;q<y1-6;q+=ws){const [gc,go]=gl();part(roof,1,evil?3:5,evil?12:8,gc,x1+.3,q,wz,go)}
    const L2=alongX?D:W,n=evil?10:7,rh=L2*(evil?.9:.55);for(let k=0;k<n;k++){const sw=(L2+6)*(1-k/n),c=L.roof[k%L.roof.length];if(alongX)part(roof,W+6,sw,rh/n+.3,c,cx,cy,Z+h+(k+.5)*rh/n);else part(roof,sw,D+6,rh/n+.3,c,cx,cy,Z+h+(k+.5)*rh/n)}
    if(alongX)part(roof,W+7,2,2,evil?0x1a1c20:L.trim,cx,cy,Z+h+rh+1);else part(roof,2,D+7,2,evil?0x1a1c20:L.trim,cx,cy,Z+h+rh+1);
    if(!evil)for(let q=(alongX?x0:y0)+16;q<(alongX?x1:y1)-10;q+=30){const dx=alongX?q:cx+W/2-W*.22,dy=alongX?cy+D/2-D*.22:q;part(roof,9,9,9,st[2],dx,dy,Z+h+6);part(roof,4,1,5,L.glass,dx+(alongX?0:4.6),dy+(alongX?4.6:0),Z+h+6,1);for(let k=0;k<3;k++)part(roof,11-k*3.6,11-k*3.6,2.4,L.roof[k%2],dx,dy,Z+h+11.5+k*2.4)}
    else for(let q=(alongX?x0:y0);q<=(alongX?x1:y1);q+=(alongX?W:D)/4){const px=alongX?q:x0,py=alongX?y0:q;for(const [a,b] of alongX?[[px,y0],[px,y1]]:[[x0,py],[x1,py]]){part(roof,3,3,10,st[2],a,b,Z+h+5);part(roof,1.4,1.4,8,0x1a1c20,a,b,Z+h+14)}}
    if(o.chim){part(roof,8,8,rh+14,st[0],x0+W*.8,y0+D*.3,Z+h+(rh+14)/2);part(roof,10,10,2,st[3],x0+W*.8,y0+D*.3,Z+h+rh+15)}};
  if(!evil){
    range(-150,-60,-150,-104,34,{chim:1});range(60,186,-150,-104,40,{chim:1});range(-180,-130,-52,96,26);range(132,184,-90,70,32,{chim:1});range(-104,104,22,96,22);range(-150,-86,112,150,16);range(86,150,112,150,16);range(-112,-46,-96,14,52,{chim:1});range(46,112,-96,14,60);range(-60,60,-150,-104,46);range(-120,-96,-90,20,30);range(96,126,-90,20,36);range(-40,40,100,150,14);
    // the keep: a tall round tower with windows all round, a corbelled gallery with four corner turrets, a narrower drum and a high slate spire
    const kx=0,ky=-34,KR=38,KH=118;ring(roof,kx,ky,KR+2,8,Z+4,L.base,16,6);for(let z=8;z<KH;z+=14){const zz=z,hh=Math.min(14,KH-z);ring(roof,kx,ky,KR,hh,Z+z+hh/2,k=>pick(kx+k,ky,zz),16,7)}
    for(let zz=22;zz<KH-10;zz+=22)for(let k=0;k<8;k++)winR(roof,kx,ky,KR,k/8*TAU+.2,Z+zz,10);for(const zz of [KH*.36,KH*.7])ring(roof,kx,ky,KR+1.2,2.4,Z+zz,L.lit,16,2.4);
    ring(roof,kx,ky,KR+5,6,Z+KH+3,st[2],16,6);for(let k=0;k<16;k+=2){const a=k/16*TAU;part(roof,6,6,7,st[2],kx+Math.cos(a)*(KR+3),ky+Math.sin(a)*(KR+3),Z+KH+9.5)}
    for(let k=0;k<4;k++){const a=k/4*TAU+Math.PI/4,tx=kx+Math.cos(a)*(KR+2),ty=ky+Math.sin(a)*(KR+2);for(let z=0;z<26;z+=13)disc(roof,tx,ty,7,13,pick(tx,ty,z),Z+KH-8+z+6.5);cone(roof,tx,ty,9,30,Z+KH+18)}
    const DR=27,DH=34;for(let z=0;z<DH;z+=10){const zz=z;ring(roof,kx,ky,DR,10,Z+KH+6+z+5,k=>pick(kx-k,ky,zz+200),16,6)}for(let k=0;k<8;k++)winR(roof,kx,ky,DR,k/8*TAU,Z+KH+24,12);
    cone(roof,kx,ky,DR+6,92,Z+KH+6+DH);
    // a slim stair turret on the keep's east side, and tower clusters between the ranges
    rtower(roof,roof,kx+KR+4,ky+18,9,KH+24,40,{w0:20,ws:20,wa:[Math.PI*.3,-.2]});
    for(const [x,y,R,H,S] of [[-118,-124,15,66,52],[122,-124,17,82,58],[-156,104,12,48,40],[158,82,13,58,44],[-72,36,11,92,46],[78,30,13,76,50],[-30,104,10,40,34]])rtower(roof,roof,x,y,R,H,S,{bands:[H*.5],w0:20,ws:22});
  }else{
    range(-150,-64,-152,-102,44);range(64,190,-152,-102,44);range(-182,-128,-50,100,34);range(128,182,-92,76,38);range(-100,100,28,100,30);range(-156,-84,112,152,22);range(84,156,112,152,22);range(-120,-46,-100,14,60);range(46,120,-100,14,66);range(-60,60,-152,-102,52);range(-126,-102,-92,20,40);range(102,128,-92,20,44);
    // the gothic tower: stepped square tiers with pinnacles at every corner, buttress fins and tall lit windows, an eight-sided
    // lantern, then a needle spire ringed by smaller ones
    const kx=0,ky=-40;let z0=Z;for(const [S,H] of [[78,74],[60,50],[44,40]]){for(let z=0;z<H;z+=10){const hh=Math.min(10,H-z);part(roof,S,S,hh,pick(kx+S,ky,z0+z),kx,ky,z0+z+hh/2)}part(roof,S+4,S+4,3,L.lit,kx,ky,z0+H);
      for(const [a,b] of cnr){part(roof,6,6,H*.9,st[2],kx+a*S/2,ky+b*S/2,z0+H*.45);spike(roof,kx+a*(S/2+2),ky+b*(S/2+2),4.5,22,z0+H+1)}
      for(const sx of [-1,1])for(let q=-S/2+10;q<S/2-6;q+=13){const [a1,b1]=gl(),[a2,b2]=gl();part(roof,3.4,1.2,H*.5,a1,kx+q,ky+S/2+.3,z0+H*.5,b1);part(roof,3.4,1.2,H*.5,a2,kx+sx*(S/2+.3),ky+q,z0+H*.5,b2).rotation.z=Math.PI/2;part(roof,5,2.2,5,L.lit,kx+q,ky+S/2+.6,z0+H*.78)}
      for(const sx of [-1,1]){part(roof,4,10,H*.7,st[3],kx+sx*S*.25,ky+S/2+3,z0+H*.35);part(roof,10,4,H*.7,st[3],kx+S/2+3,ky+sx*S*.25,z0+H*.35)}z0+=H+1.5}
    for(let z=0;z<26;z+=10){const zz=z;ring(roof,kx,ky,17,10,z0+z+5,k=>pick(kx+k,ky,zz+300),8,5)}for(let k=0;k<8;k++)winR(roof,kx,ky,17,k/8*TAU,z0+14,12);
    for(let k=0;k<8;k++){const a=k/8*TAU+Math.PI/8;spike(roof,kx+Math.cos(a)*19,ky+Math.sin(a)*19,3,26,z0+24)}cone(roof,kx,ky,20,96,z0+26);
    // a red light in the high windows, and tower clusters between the ranges
    part(roof,8,1,10,0xff3a1a,kx,ky+30.6,Z+120,1);
    for(const [x,y,R,H,S] of [[-122,-124,13,80,74],[124,-126,14,96,84],[-156,104,10,56,54],[156,84,11,66,60],[-70,42,10,104,70],[74,36,12,86,72],[-30,108,8,46,44],[34,110,8,52,48]])rtower(roof,roof,x,y,R,H,S,{bands:[H*.5],w0:22,ws:22,balc:H*.66});
  }
  // join everything that never moves: the walls, the hall, the grounds, the gate (which turns as one) and each icon; the flames and the flag stay
  // apart. The roof has materials of its own, so it can fade without touching the walls
  const keep=new Set(M.flames),own=[joinMat(),joinMat(),joinMat()],top=[joinMat(),joinMat(),joinMat()];top.forEach(m=>{m.transparent=true});M.tint=own;
  const made=[].concat(...[...M.sides.flatMap(q=>q.g),inner,grounds,door,...M.icons.map(q=>q.g),...(evil?M.flag.children:[])].map(g=>mergeParts(g,own,L.floor,keep)),mergeParts(roof,top)),d0=M.dispose;M.dispose=()=>{d0();made.forEach(g=>g.dispose());own.concat(top).forEach(m=>m.dispose())};
  return M}
/* in the third-person view the light stone fills the picture, and in full sun it burned out to white: darker there (floor, the rest) */
const HOUSE_PV={hero:[.56,.86],villain:[1,1]};
function poseHouse(M,h,t){M.root.position.set(h.x,h.y,0);M.root.rotation.z=0;M.root.scale.setScalar(1);M.root.visible=true;
  if(M.pvT!==PVW.on){M.pvT=PVW.on;const [f,o]=PVW.on?HOUSE_PV[M.fac]:[1,1],fl=HOUSE.looks[M.fac].floor;M.tint[0].color.setScalar(f);M.tint[1].color.setScalar(o);/* what is not joined, the flag; the roof is left as it is */for(const [c,m] of M.mats){m.color.set(c).multiplyScalar(fl.includes(c)?f:o);m.userData.base.copy(m.color).multiplyScalar(CHAR_GLOW);m.emissive.copy(m.userData.base)}}
  const dt=M.lastT===null?1:Math.min(.1,Math.max(0,t-M.lastT));M.lastT=t;const ease=k=>Math.min(1,dt*k);
  // the gate swings in for someone coming in and out for someone leaving, then swings shut behind them
  M.doorA+=((h.door||0)-M.doorA)*ease(5);M.door.rotation.z=-M.doorA*1.7;
  // h.low (third person only): the sides between the camera and the hero, one bit each, in the order of M.sides
  const tp=h.low!==undefined;M.roofK+=((h.inside&&!h.shut?1:0)-M.roofK)*ease(tp?11:7);/* shut (Phase 13): in third person inside the hall the roof stays on */const k=M.roofK;M.frontK=(M.frontK||0)+((h.inside&&!tp?1:0)-(M.frontK||0))*ease(7);
  M.sides.forEach((q,i)=>{q.k+=((tp?h.low>>i&1:0)-q.k)*ease(11);for(const g of q.g)g.scale.z=1-q.s*q.k});
  M.roof.position.z=k*24;M.roof.visible=k<.98;M.roof.traverse(o=>{if(o.isMesh){o.material.opacity=1-k;o.material.depthWrite=k<.05;o.castShadow=k<.5}});
  M.front.scale.z=1-.78*M.frontK;// the gate sinks with the front walls it hangs in
  if(M.flag)M.flag.children.forEach((c,i)=>{const k=c.userData.k??Math.min(4,i===5?1:i);c.position.y=Math.sin(t*4.2-k*.9)*(.4+k*.9)});
  for(let i=0;i<M.flames.length;i++){const f=M.flames[i];f.scale.set(1,1,.75+.4*Math.abs(Math.sin(t*(9+i%3)+i*1.7)))}
  for(const {g,s} of M.icons){const on=h.station===s.k,sc=on?1.9:1.4;g.visible=k>.3;g.position.z=48+Math.sin(t*2.2+s.x)*2.5;g.rotation.z=t*(on?2.4:1.1);g.scale.setScalar(g.scale.x+(sc-g.scale.x)*ease(8))}}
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
  bash:{f:[2.07,2.07,2.07,2.07,2.07],b:[1.2,1.4,-.1,0,.8],lean:1.2},
  // the Guardian: the sword in the right hand sweeps from overhead while the shield stays up in front
  guardsword:{f:[-2.75,-2.5,-.55,.8,1.15],b:[.2,.1,.35,.3,.7],lean:1.25}
};
const LEAN_K=[-3,-2,4,4,1],STRIDE_K=[3,5,6,5,3];
const keyAt=(arr,q)=>{const u=Math.max(0,Math.min(4,q*5-.5)),i=Math.min(3,Math.floor(u)),k=u-i,e=k*k*(3-2*k);return arr[i]+(arr[i+1]-arr[i])*e};
/* Opacity for a whole model (stealth, lunge ghosts): materials go transparent only while needed */
/* The Shade: the same body in smoke-dark violet with burning eyes. Done once per body, and again for a weapon that is put in its hand */
/* How far the Shade's colours go toward smoke. Until 2026-12-10 it was .82, which left a near-black lump with none of the
   card's detail; at .5 the face, clothes, trims and weapon still read, darker and violet (owner request 2026-12-10:
   doubles on par with the bodies you play). Glowing parts turn violet instead of going dark. */
const SMOKE=new Color(0x1c0d2c),SHADE_GLOW=new Color(0x8a4ad8),SHADE_TINT={body:.5,glow:.45},EYE_X=11.6;
function darken(M){if(M.smoked&&M.smokeW===M.wpnG)return;
  if(!M.smoked&&M.head)for(const s of [1,-1]){const e=new Mesh(flipBox(1.4,3.4,2.4),glowChar(0xd09aff));e.position.set(EYE_X,s*4.3,6.6);e.material.userData.smoked=1;e.dispose=()=>e.geometry.dispose();M.head.add(e);(M.vmeshes||(M.vmeshes=[])).push(e)}
  M.smoked=1;M.smokeW=M.wpnG;M.flash=undefined;M.root.traverse(o=>{const m=o.isMesh&&o.material;if(!m||m.userData.smoked||!m.color)return;m.userData.smoked=1;m.color.lerp(SMOKE,SHADE_TINT.body);if(m.userData.base)m.userData.base.lerp(SHADE_GLOW,SHADE_TINT.glow)})}
function setAlpha(M,a){if(M.alpha===a)return;M.alpha=a;const on=a<.99;M.root.traverse(o=>{if(!o.isMesh)return;const m=o.material;if(m.userData.solid===undefined)m.userData.solid=!m.transparent;if(!m.userData.solid)return;m.transparent=on;m.opacity=a;m.depthWrite=!on;m.needsUpdate=true})}
/* the dodge roll: one full front flip over the dodge (u 0..1), eased so it tucks in and lands, lifted up to 6 at the top */
/* The roll starts at full speed and eases out (the dash does the same); tuck: 0 to 1, how far arms, legs and head are pulled in */
const vxRoll=u=>{const q=Math.max(0,Math.min(1,u)),e=1-Math.pow(1-q,2.1);return{tilt:Math.PI*2*e,lift:Math.sin(Math.min(1,q*1.15)*Math.PI)*9,tuck:Math.min(1,Math.sin(q*Math.PI)*1.5)}};
/* height over a water border while jumping it (h.jump 0 to 1), the same for every body: heroes, minions, people, forms */
const JUMP_H=24,jumpZ=h=>h.jump>=0?Math.sin(Math.min(1,h.jump)*Math.PI)*JUMP_H:0;
/* Where a body's feet go (GROUND, set by land.js): on the ground as it rises and dips, on a bridge's deck, and in water
   down at the surface (which lies a fifth of a cliff below the ground, owner 2026-12-08) and sunk to wading depth (sink,
   only while h.sink says the rules make it wade). Across a shore jump, and for a moment after, it eases from one height to
   the other under the jump's arc, so a body hops down into a pool and up out of it. h.z still adds on top. */
export function footZ(h,M,t,sink=6){if(M.fzT===t&&M.fz!==undefined)return M.fz;const wet=GROUND.wet(h.x,h.y),air=h.jump>=0||h.air>=0,goal=wet?GROUND.water-(h.sink?sink:0):GROUND.stand(h.x,h.y);
  const dt=M.fzT===undefined?0:Math.min(.1,Math.max(0,t-M.fzT));M.fzT=t;
  // a third-person jump (h.air) keeps the height it left from and only drifts to the new one, so a leap off a bridge falls to the water
  if(air||wet||M.fzE>0){M.fz=M.fz===undefined?goal:M.fz+(goal-M.fz)*(1-Math.exp(-dt*(h.air>=0?4.5:14)));M.fzE=air||wet?.3:M.fzE-dt}else M.fz=goal;
  M.wading=wet&&!air&&!!h.sink;return M.fz}
function poseAnim(M,h,t){
  const an=h.anim,sz=h.size||HERO_SIZE,ph=h.ph!==undefined?h.ph:(h.walk||0)/4*Math.PI*2,run=an==='run';
  let tilt=0,z=-24,aR=0,aL=0,lL=0,lR=0,headY=M.headTilt||0,bodyZ=24,reach=0,shake=0,tw=0,sway=0,upL=0,upR=0,out=0,sq=1;
  // the stride: legs swing and lift, the shoulders turn against the hips, the body dips as each foot lands; running leans in, reaches
  // further and pumps the arms, more so the faster the run (h.tier 1 to 3)
  if(an==='walk'||run){const sw=Math.cos(ph),sn=Math.sin(ph),air=Math.abs(sn),g=run?1+.07*((h.tier||1)-1):1,stride=(run?1.08:.72)*g,arm=(run?1.15:.6)*g;
    lL=sw*stride;lR=-sw*stride;upL=Math.max(0,sn)*(run?4.4:2.2);upR=Math.max(0,-sn)*(run?4.4:2.2);aL=-sw*arm;aR=sw*arm;out=run?.16:.06;
    tw=sw*(run?.2:.1);sway=sn*(run?.045:.035);z+=air*(run?3:1.3)-(run?1:0);tilt=run?.2+.05*((h.tier||1)-1)+.03*air:.045;headY-=run?.1:0;sq=1-(1-air)*(run?.05:.025)}
  // standing (Phase 17): the breath lifts the shoulders, and every few seconds the weight moves from one foot to the other, the hip
  // dropping on the free side with that knee loose; the arms hang and swing a little with it
  else if(an==='idle'){const ph0=(M.phase||0)*5,b=Math.sin(t*2.4+ph0),w=Math.sin(t*.42+ph0),ws=w*w*w;z+=b*.5-Math.abs(ws)*.8;aL=b*.04+ws*.05;aR=-b*.04+ws*.05;out=.03+.02*b;
    sway=.035*ws;lL=ws>0?.12*ws:0;lR=ws<0?.12*ws:0;upL=ws>0?ws*.9:0;upR=ws<0?-ws*.9:0;tw=.04*ws}
  else if(an==='attack'){const K=VX_ATTACK[h.mk]||VX_ATTACK.swing,q=Math.max(0,Math.min(1,h.q||0));aR=AF(keyAt(K.f,q));aL=AF(keyAt(K.b,q));tilt=keyAt(LEAN_K,q)*.035*K.lean;const st=keyAt(STRIDE_K,q)*.05;lL=-st;lR=st;
    if(K.reach)reach=K.reach*Math.sin(Math.min(1,q*1.6)*Math.PI)}
  // jumping a water border: push off, knees up and arms out at the top, legs reaching down to land
  else if(an==='jump'){const k=Math.max(0,Math.min(1,h.air>=0?h.air:h.jump||0)),u=Math.sin(k*Math.PI),lead=k<.5?1:1-(k-.5)*1.6;lL=-1.25*u*lead;lR=.55*u-.9*Math.max(0,k-.5);upL=3.4*u;upR=2.2*u;aL=-1.7*u;aR=-1.35*u;out=.55*u;tilt=.22*(1-k*1.5);sq=1-.07*Math.cos(k*Math.PI*2)*-1;headY-=.08*u}
  // on the watchtower's ladder: hand over hand with the rungs, a foot up with each hand, looking where it goes
  else if(an==='climb'){const s=Math.sin((h.up||0)/(16+24*sz)*Math.PI*2);aL=-2.1-.55*s;aR=-2.1+.55*s;lL=-.35+.35*s;lR=-.35-.35*s;upL=2.5-2.5*s;upR=2.5+2.5*s;sway=.05*s;tw=.06*s;tilt=.07;headY+=h.clD<0?.2:-.22}
  else if(an==='charge'){aR=AF(2.3);aL=AF(2.45);tilt=-.07;z-=1;lL=-.15;lR=.15;shake=(h.chg||0)*.04}
  else if(an==='beam'){aR=AF(-.05);aL=AF(.08);tilt=.07;lL=-.2;lR=.2;shake=.02}
  else if(an==='cast'){aR=AF(-1.25);aL=AF(-1.9);z+=h.f?1:0;tilt=-.05}
  // Vampire Form: off the ground, leaning into the flight with the legs trailing
  else if(an==='fly'){const f=h.moving?1:0;tilt=.1+.3*f;lL=.22+.3*f+Math.sin(t*2.3)*.07;lR=.36+.3*f-Math.sin(t*2.1)*.07;aL=-.5-.2*f;aR=-.25;out=.3;headY-=.2*f}
  else if(an==='guard'){aR=AF(-.15);aL=AF(-.25);z-=1;lL=-.2;lR=.2}
  // hit (Phase 17): knocked back at the shoulders, a foot steps back to catch it, the body dips, and the head snaps back
  else if(an==='hit'){const k=Math.min(1,(h.hit||.2)*5),j=Math.sin(Math.min(1,k)*Math.PI*.5);tilt=-.45*k;aR=AF(-.6)*k;aL=AF(-2.5)*k;headY-=.3*k+.12*j;lL=-.1-.15*k;lR=.1+.38*k;upR=1.2*j;z-=1.6*k;sway=.06*j;tw=-.08*j}
  else if(an==='pickup'){if((h.f||0)<2){z-=6;tilt=.35;aR=AF(1.2);aL=AF(1.9);lL=-.5;lR=.4}else{aR=AF(-1.45);aL=AF(HP)}}
  // attacking, charging, guarding or casting on the move: the legs keep walking under it
  if(h.air>=0&&an!=='jump'&&!h.dead){const u=Math.sin(Math.min(1,h.air)*Math.PI);lL=-1.05*u;lR=.6*u;upL=2.8*u;upR=1.8*u}// busy in the air: the legs tuck under it
  else if(h.moving&&(an==='attack'||an==='charge'||an==='guard'||an==='cast')){const sw=Math.cos(ph),sn=Math.sin(ph);lL=sw*.6;lR=-sw*.6;upL=Math.max(0,sn)*2;upR=Math.max(0,-sn)*2;z+=Math.abs(sn)}
  if(shake){const s=Math.sin(t*47)*shake;tilt+=s;aR+=s;aL-=s}
  // dodge: a front flip in the dodge direction (the body already faces the dodge), eased in and out, with a small lift
  // at the top so the head clears the ground
  if(h.dash>=0){const k=vxRoll(h.dash);tilt=k.tilt;bodyZ+=k.lift;lL=lR=-1.5*k.tuck;upL=upR=3*k.tuck;aL=aR=-1.9*k.tuck;headY+=.5*k.tuck;sq=1-.1*k.tuck}
  // the jump's crouch and its landing (Phase 16): knees bent, body lower, arms back
  if(h.crouch>0&&!h.dead&&!(h.dash>=0)){const c=h.crouch;bodyZ-=5*c;lL=lR=-.55*c;upL=upR=1.8*c;tilt+=.12*c;if(an!=='attack'&&an!=='cast'&&an!=='charge'&&an!=='beam'){aL+=.5*c;aR+=.5*c}}
  if(h.dead){tilt=-HP;bodyZ=7;aR=AF(.4);aL=AF(2.7);lL=-.2;lR=.2;
    // falling (Phase 16): the knees buckle first, then the body tips over faster and faster and gives a small bounce as it lands
    // dying (Phases 16 and 17): a stagger back (a foot behind, arms thrown up), the knees buckle, it tips over faster and faster, bounces
    // once as it lands, then lies still
    if(h.fall>=0&&h.fall<1){const k=h.fall,st=Math.sin(Math.min(1,k/.3)*Math.PI),dn=k<.3?0:Math.pow((k-.3)/.7,2),bn=k>.86?Math.sin((k-.86)/.14*Math.PI)*.08:0;
      tilt=k<.3?-.28*st:-HP*(dn-bn);bodyZ=k<.3?24-6*k/.3:18-11*dn;lL=k<.3?-.25*st:-.6*(1-dn);lR=k<.3?.55*st:-.6*(1-dn);upL=upR=k<.3?st:2*(1-dn);headY=k<.3?-.35*st:headY;
      aR=AF(.4)*dn+AF(-.6-.3*st)*(1-dn);aL=AF(2.7)*dn+AF(.6-.5*st)*(1-dn);sway=k<.3?.06*st:0}}
  // getting up after a revive, or rising out of the ground on respawn
  if(h.getup>0&&h.getup<1){const k=h.getup;tilt=-HP*(1-k)*(1-k);bodyZ=7+17*k}
  if(h.offArt&&h.weapon!=='shield'&&!h.dead&&h.atk)aL=aR;// two guns: both arms aim
  // wading (owner, 2026-12-08: "character changes ... whenever they are in the pool"): short steps under the water, the
  // arms held up and out of it unless they are busy, leaning into the push when moving, and a slow bob with the swell
  if(footZ(h,M,t,12)!==undefined&&M.wading&&!h.dead&&!(h.dash>=0)){const b=Math.sin(t*2.1+(M.phase||0)*3),busy=an==='attack'||an==='charge'||an==='beam'||an==='cast'||an==='guard';
    lL*=.55;lR*=.55;upL*=.4;upR*=.4;z+=b*.9-(h.moving?.6:0);sway+=b*.02;if(h.moving)tilt+=.09;if(!busy){out=Math.max(out,.42);aL=aL*.5-.5;aR=aR*.5-.42}}
  M.inner.position.z=z;M.inner.rotation.set(sway,0,tw);M.body.position.z=bodyZ;M.body.rotation.y=tilt;M.body.scale.set(1+(1-sq)*.6,1+(1-sq)*.6,sq);
  if(M.legZ===undefined)M.legZ=M.legL.position.z;M.legL.position.z=M.legZ+upL;M.legR.position.z=M.legZ+upR;
  M.legL.rotation.y=lL;M.legR.rotation.y=lR;M.armL.rotation.set(out,aL,0);M.armR.rotation.set(-out,aR,0);M.armR.position.x=reach;M.head.rotation.set(0,headY,-tw);
  if(h.seated){M.legL.rotation.y=-1.4;M.legR.rotation.y=-1.4}
  M.root.position.z=(h.z||0)+footZ(h,M,t,12)+jumpZ(h)-(h.rise!==undefined&&h.rise<1?(1-h.rise)*60:0);
  // invulnerable flashing: half see-through on alternate frames, as the 2D sprite does (never hidden outright)
  M.root.visible=true;setAlpha(M,h.ghost||((h.blink?.5:1)*(h.stealth?.3:1)));
}
/* Weight and life (VOXEL_CAMERA_PLAN.md A6), on top of the keyframed pose for every block body. It follows the body's own
   ground speed: leans into turns, tilts forward when speeding up and back when stopping, squashes on landing from a jump or
   a dodge, breathes (harder after a run) and looks round after standing still a while. M.swF and M.swS (forward and
   sideways swing) are read by the cloth in joined.js and heroes.js. Springs: w rate, z damping (under 1 overshoots, so
   things settle with a little swing). Turning speed itself is limited in effects3d (vxFacing). LIFE.off ("Camera motion:
   Reduced" or the system asking for less motion, set each frame by world.js) or h.still turns it all off. */
export const LIFE={w:9,z:.55,ka:1/2600,lean:.24,tilt:.12,land:2.4,qw:16,qz:.35,breath:.012,look:.42,lookAfter:1.6,lookW:5,aimW:42};
const lifeHash=i=>{const v=Math.sin(i*127.1+311.7)*43758.5453;return v-Math.floor(v)};
/* A slow frame is taken in smaller steps: one step of more than about 1/w seconds makes a stiff spring blow up (under 18 frames a second the
   third-person head spun round, 2026-12-12). At 60 frames a second it is one step, as before. */
const spring=(o,k,v,g,w,z,dt)=>{const n=Math.max(1,Math.ceil(dt*w*2)),d=dt/n;for(let i=0;i<n;i++){o[v]+=(w*w*(g-o[k])-2*z*w*o[v])*d;o[k]+=o[v]*d}};
export function poseLife(M,h,t){let L=M.life;
  if(!L)L=M.life={x:h.x,y:h.y,t,vx:0,vy:0,ax:0,ay:0,f:0,fv:0,s:0,sv:0,q:0,qv:0,idle:0,look:0,lv:0,lg:0,lt:0,n:0,air:false,puff:0};
  const dt=Math.min(.1,Math.max(0,t-L.t));L.t=t;
  let dx=h.x-L.x,dy=h.y-L.y;L.x=h.x;L.y=h.y;
  // a jump in place (a respawn, a new stage, a teleport) is not a run; a still body (Reduced motion, pictures) gets none of it
  if(dx*dx+dy*dy>200*200||h.still||LIFE.off){L.vx=L.vy=L.ax=L.ay=L.f=L.fv=L.s=L.sv=L.q=L.qv=L.look=L.lv=0;M.swF=M.swS=0;if(h.still||LIFE.off){M.body.rotation.x=0;if(h.hy!==undefined&&M.head&&!h.dead){M.head.rotation.z+=h.hy;M.head.rotation.y+=h.hp||0}return}dx=dy=0}
  if(dt>0){const kv=1-Math.exp(-dt*12),vx=L.vx+(dx/dt-L.vx)*kv,vy=L.vy+(dy/dt-L.vy)*kv,ka=1-Math.exp(-dt*10);
    L.ax+=((vx-L.vx)/dt-L.ax)*ka;L.ay+=((vy-L.vy)/dt-L.ay)*ka;L.vx=vx;L.vy=vy;
    const c=Math.cos(h.face||0),sn=Math.sin(h.face||0),af=L.ax*c+L.ay*sn,al=-L.ax*sn+L.ay*c,cl=(v,a,b)=>v<a?a:v>b?b:v;
    spring(L,'f','fv',cl(af*LIFE.ka,-.7,1),LIFE.w,LIFE.z,dt);spring(L,'s','sv',cl(al*LIFE.ka,-1,1),LIFE.w,LIFE.z,dt);
    // landing: from a water-border jump or the end of a dodge roll
    const air=h.jump>=0||h.dash>=0||h.air>=0;if(L.air&&!air&&!h.dead)L.qv-=LIFE.land;L.air=air;spring(L,'q','qv',0,LIFE.qw,LIFE.qz,dt);
    L.puff=Math.max(0,Math.min(1,L.puff+(h.moving&&(h.sprint||h.anim==='run')?dt/3:-dt/5)));
    // looking round: after standing still a while, a new spot every 2 to 4 s, sometimes straight ahead
    const idle=(h.anim==='idle'||!h.anim&&!h.moving)&&!h.act&&!h.atk&&!h.hit;L.idle=idle?L.idle+dt:0;
    if(L.idle>LIFE.lookAfter){L.lt-=dt;if(L.lt<=0){L.n++;const r=lifeHash(L.n+(M.phase||0)*7);L.lg=r<.3?0:(lifeHash(L.n*3.1+1)-.5)*2*LIFE.look;L.lt=2+r*2}}else{L.lg=0;L.lt=0}
    // third person: the head follows the crosshair (h.hy turn, h.hp nod; pov.js povHead) instead of looking round on its own
    const aim=h.hy!==undefined;spring(L,'look','lv',aim?h.hy:L.lg,aim?LIFE.aimW:LIFE.lookW,aim?1:.85,dt);if(L.nod===undefined)L.nod=L.nv=0;spring(L,'nod','nv',aim?h.hp||0:0,LIFE.aimW,1,dt)}
  M.swF=L.f;M.swS=L.s;const B=M.body;B.rotation.x=0;// nothing else turns the body this way, so it is set, not added to
  if(h.dead||h.dash>=0||h.seated||h.getup>0&&h.getup<1)return;
  B.rotation.y+=LIFE.tilt*L.f;B.rotation.x=-LIFE.lean*L.s;
  const q=Math.max(-.2,Math.min(.12,L.q)),br=LIFE.breath*(1+1.5*L.puff)*Math.sin(t*(1.9+1.6*L.puff)+(M.phase||0));
  B.scale.set(B.scale.x*(1-q*.5+br),B.scale.y*(1-q*.5+br),B.scale.z*(1+q+br*.5));if(M.head){M.head.rotation.z+=L.look;M.head.rotation.y+=L.nod||0}}
/* h: {key,kind,spec,size,x,y,face,moving,sprint,atk,guard,hit,dash,dead,blink,sink,
       anim,q,mk (attack kind),f,walk,chg,stealth,ghost,getup,rise} */
/* Block characters stand about as tall as the cast's sprite cards */
const HERO_SIZE=1.55,WHITE=new Color(1,1,1),DOME_GEO=new IcosahedronGeometry(1,1);
function poseHero(M,h,t){
  if(M.house){poseHouse(M,h,t);return}
  if(M.gwolf){poseGhostWolf(M,h,t);return}
  // bosses 1 to 5 in blocks (bosses.js): their own skeleton and poses, see-through while a Banshee drifts
  if(M.boss){setAlpha(M,poseBoss(M,h,t,footZ(h,M,t)));return}
  // weapon loot only (M.lootWpn); M.wpn is the held weapon's name set by setWeapon, never test it here
  if(M.lootWpn){M.root.visible=true;M.root.position.set(h.x,h.y,(h.z||0)+Math.sin(t*3+h.x)*2);M.root.rotation.z=t*1.6;M.root.scale.setScalar(h.size||1.6);return}
  if(M.prop){poseProp(M,h,t);return}
  if(M.form){M.root.visible=!h.blink;M.root.position.set(h.x,h.y,(h.z||0)+footZ(h,M,t)+jumpZ(h));M.root.rotation.z=h.face;M.root.scale.setScalar(h.size||1);
    const show=h.art&&formFrame(M,h.art);M.frames.forEach(m=>{m.visible=m===show});
    const f=h.hit>0?Math.min(.9,h.hit*4):0;M.vmats.forEach(m=>{m.userData.flash.value=f});return}
  M.root.visible=true;M.root.position.set(h.x,h.y,(h.z||0)+footZ(h,M,t,h.anim&&M.armR?12:6)+jumpZ(h)-(h.rise!==undefined&&h.rise<1?(1-h.rise)*60:0));if(h.weapon!==undefined&&M.armR){// a villain's own weapon is built into its look; any other weapon is the chibi one, as for heroes
    const mine=M.own&&h.anim!=='climb'&&(!h.weapon||M.own.includes(h.weapon));M.mine=mine;if(M.own)M.grips.forEach(q=>{q.G.visible=mine&&gripOn(q)&&!(q.G===M.offOwn&&!h.offArt)});setWeapon(M,mine?null:h.weapon,mine?undefined:h.wc,mine?undefined:h.wart)}
  // a look that carries its own second weapon (the Guardian's sword, the Gunslinger's second gun) shows it instead of the chibi one
  if(M.armL)setOff(M,M.mine&&M.ownOff?null:h.offArt||null);if(h.shade)darken(M);
  // heroes as enemies get the crimson enemy outline too (the villains' own is set in joined.js)
  if(!M.grips&&(h.foe||M.foe)&&(M.foe!==!!h.foe||M.foeW!==M.wpnG)){M.foe=!!h.foe;M.foeW=M.wpnG;setFoe(M,M.foe)}
  M.root.rotation.z=h.face;M.root.scale.setScalar(h.size||HERO_SIZE);
  // see-through for stealth, lunge ghosts and the invulnerable flash (half, never hidden)
  setAlpha(M,h.ghost||((h.blink?.5:1)*(h.stealth?.3:1)));
  // the keyframed rig poses (poseAnim): stride timed by distance walked, five-key attacks per weapon kind, charge, beam,
  // cast, guard, pickup, getting up. The owner's reference since 2026-11-30 (the dev build). Facing arrives already
  // smoothed per actor from effects3d (vxFacing), so it is used as is here.
  if(h.anim&&M.armR){poseAnim(M,h,t);poseLife(M,h,t);if(M.tick)M.tick(h,t);poseDomeFlash(M,h,t);return}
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
  if(M.armR){M.body.scale.set(1,1,1);poseLife(M,h,t)}if(M.tick)M.tick(h,t);poseDomeFlash(M,h,t)}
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
/* Boxes drawn in one go: [x,y,z,w,d,h,colour,...] (the hall never moves, so one instanced mesh holds it) */
function blocks(list,glow){const geo=flipBox(1,1,1),mat=glow?new MeshBasicMaterial({color:0xffffff}):new MeshLambertMaterial({color:0xffffff}),n=list.length/7,m=new InstancedMesh(geo,mat,Math.max(1,n)),o=new Object3D(),c=new Color();
  for(let i=0;i<n;i++){const k=i*7;o.position.set(list[k],list[k+1],list[k+2]);o.scale.set(list[k+3],list[k+4],list[k+5]);o.updateMatrix();m.setMatrixAt(i,o.matrix);c.setHex(list[k+6]);m.setColorAt(i,c)}
  m.count=n;m.castShadow=!glow;m.receiveShadow=!glow;m.instanceMatrix.needsUpdate=true;if(m.instanceColor)m.instanceColor.needsUpdate=true;
  m.userData.dispose=()=>{geo.dispose();mat.dispose();m.dispose()};return m}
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
  const box=(w,d,h,m,x,y,z)=>{const g=flipBox(w,d,h);geos.push(g);const o=new Mesh(g,m);o.position.set(x,y,z);o.castShadow=true;o.receiveShadow=true;scene.add(o);deco.push(o);return o},deco=[];
  const BY=PV_WALL+2,BZ=72;for(const bx of [-50,50]){box(42,3,3,rod,bx,BY,BZ+48);box(4,4,4,gold,bx-22,BY,BZ+48);box(4,4,4,gold,bx+22,BY,BZ+48);
    box(32,2,76,edge,bx,BY-1,BZ+8);box(27,2.4,70,cloth,bx,BY-1.4,BZ+10);box(11,2.4,10,cloth,bx-8,BY-1.4,BZ-30);box(11,2.4,10,cloth,bx+8,BY-1.4,BZ-30);
    box(9,2,9,gold,bx,BY-3,BZ+20);box(3.6,2,18,gold,bx,BY-3.2,BZ+20);box(18,2,3.6,gold,bx,BY-3.2,BZ+20)}
  const heroRoot=new Group();scene.add(heroRoot);const heroes=createHeroes(heroRoot),dyn=createDynBlocks(scene),tc=new Color();let banner=-1;
  return{canvas,
    /* h: a hero record as in the game, or a list of them (x,y from the dais centre; z is lifted onto the dais);
       o: {W,H,t,banner:hex,fx:{col,k,burst,core:{col,k}},plain} (core: a charge glowing at the hand; plain: no hall, a pale backdrop or the colour back, for checking poses and for the face in the third-person display) */
    render(h,o){const W=Math.max(16,o.W|0),H=Math.max(16,o.H|0),t=o.t||0;if(canvas.width!==W||canvas.height!==H)renderer.setSize(W,H,false);
      const s=Math.min(H/(W>H*1.1?150:132),W/(W>420?170:150));cam.projectionMatrix.fromArray(pvMatrix(62,W,H,s)).transpose();cam.projectionMatrixInverse.copy(cam.projectionMatrix).invert();
      if(o.banner!==undefined&&o.banner!==banner){banner=o.banner;cloth.color.setHex(banner);edge.color.copy(tc.setHex(banner).multiplyScalar(.45))}
      const pl=!!o.plain;if(hall.lit.visible===pl){hall.lit.visible=!pl;if(hall.glow)hall.glow.visible=!pl;deco.forEach(q=>{q.visible=!pl})}
      const list=Array.isArray(h)?h:h?[h]:[];heroes.update(list.map(r=>Object.assign({},r,{x:r.x||0,y:r.y||0,z:PV_DAIS+(r.z||0)})),t,null,list.some(r=>r.pv3));
      // torch flames, embers drifting up, and the ability glow around the dais
      const L=[];torches.forEach((p,i)=>{if(pl){p.intensity=0;return}const fl=.8+.2*Math.sin(t*11+i*2.1)*Math.sin(t*7.3+i);p.intensity=Math.PI*2.2*fl;const x=p.position.x;
        for(let j=0;j<7;j++){const u=(t*1.6+j/7+i*.37)%1;L.push(x+Math.sin(j*2.3+t*5)*2.5*(1-u),PV_WALL+22,PV_TZ+4+u*16,4.5*(1-u)+1,u<.35?0xfff0a0:u<.7?0xffa040:0xd04020,1)}});
      if(!pl)for(let j=0;j<14;j++){const u=(t*.12+j/14)%1,x=Math.sin(j*12.9898)*110,y=-30+Math.cos(j*4.1)*40;L.push(x+Math.sin(t+j)*6,y,10+u*170,1.6*(1-u)+.4,j%3?0xffb060:0xffe0a0,1)}
      const fx=o.fx;if(fx&&fx.k>0){const c=fx.col||0xffd070,k=Math.min(1,fx.k);for(let j=0;j<32;j++){const a=j*Math.PI*2/32+t*(1.5+2*k),r=44+(fx.burst||0)*40;L.push(Math.cos(a)*r,Math.sin(a)*r,PV_DAIS+2+Math.max(0,Math.sin(a*3+t*7))*10*k,(2+2*k)*(1-.6*(fx.burst||0)),j%3?c:0xffffff,1)}
        for(let j=0;j<16;j++){const u=(t*1.4+j/16)%1,a=j*2.4+t*2;L.push(Math.cos(a)*(20+u*14),Math.sin(a)*(20+u*14),PV_DAIS+u*110*k,3*(1-u)+.6,j%2?c:0xffffff,1)}
        // a charge gathering at the hand held out in front (the same 38 units up as in the game), with sparks drawn in
        if(fx.core&&list[0]){const f=list[0].face||0,hx=Math.cos(f)*22,hy=Math.sin(f)*22,hz=PV_DAIS+38,R=3+9*fx.core.k+Math.sin(t*18)*1.2,cc=fx.core.col;
          L.push(hx,hy,hz-R*.3,R*.6,0xffffff,1);L.push(hx,hy,hz-R*.5,R,cc,1);
          for(let j=0;j<8;j++){const v=(t*3+j/8)%1,a=j*2.1+t,d=34*(1-v)+5;L.push(hx+Math.cos(a)*d,hy+Math.sin(a)*d,hz+(1-v)*8*Math.sin(j),1.4+v,cc,1)}}}
      dyn.update(L);
      renderer.setRenderTarget(null);renderer.setClearColor(pl?o.back===undefined?0xb8c4d0:o.back:0x120c08,1);renderer.clear();renderer.render(scene,cam);return canvas},
    dispose(){heroes.dispose();dyn.dispose();hall.lit.userData.dispose();if(hall.glow)hall.glow.userData.dispose();geos.forEach(g=>g.dispose());[cloth,edge,gold,rod].forEach(m=>m.dispose());renderer.dispose()}};
}
/* for test-three.mjs: build a model and pose it without a scene */
export const VX_POSE_TEST={poseHero,detectiveModel,rigModel,weaponModel,wolfModel,ghostWolfModel,pvHall};
/* Models are kept per kind (detective, wolf, or a rig name) and reused from frame to frame */
export function createHeroes(root){
  const pool=new Map(),owner=new Map(),tops=new Map();let n=0,fr=0;
  /* bodies (not weapons, houses or props) are built light in the light voxel view (LITE in joined.js), under a key of their own */
  const isBody=h=>h.kind!=='wpn'&&h.kind!=='house'&&h.kind!=='prop',keyOf=h=>(h.key||h.kind||'det')+(LITE.on&&isBody(h)?'~lite':'');
  const build=h=>{LITE.now=LITE.on&&isBody(h);try{return make(h)}finally{LITE.now=false}};
  const make=h=>{const M=h.kind==='wpn'?weaponModel(h.wart):h.kind==='house'?houseModel(h.fac):h.kind==='prop'?propModel(h.prop,h.cols):h.kind==='form'?formModel():h.kind==='wolf'?wolfModel():h.kind==='gwolf'?ghostWolfModel():h.kind==='boss'?bossModel(h.art):h.kind==='rig'||h.kind==='det'&&HEROES.Detective&&h.spec?rigModel(h.spec||{},h.name||'Detective',h.art):detectiveModel(h.art);M.phase=(n++)*1.7;root.add(M.root);
    // bodies (not weapons, houses or props) are drawn after the scenery, with a gold copy of each part drawn just before
    // them where scenery stands in front (the x-ray); only players show it, and only scenery can set it off
    if(h.kind!=='wpn'&&h.kind!=='house'&&h.kind!=='prop'){M.chr=true;M.xrs=[];const parts=[];M.root.traverse(o=>{if(o.isMesh&&!o.isInstancedMesh&&!o.userData.nomark&&!o.userData.xr)parts.push(o)});
      for(const o of parts){o.renderOrder=10;const x=new Mesh(o.geometry,XRAY_MAT);x.renderOrder=5;x.userData.xr=1;x.visible=false;x.frustumCulled=o.frustumCulled;o.add(x);M.xrs.push(x)}}return M};
  const spare=(h,key)=>(pool.get(key)||[]).find(m=>m.used!==fr),make1=(h,key,arr)=>{const M=build(h);M.key=key;arr.push(M);if(M.head&&h.kind==='rig'&&!tops.has(key)){M.root.updateMatrixWorld(true);tops.set(key,new Box3().setFromObject(M.head).max.z)}if(M.boss&&!tops.has(key))tops.set(key,M.top);return M};
  /* far bodies (far.js): a near body nobody is using stands in the pose that is wanted, at the origin and on flat dry ground */
  let built=0;const far=createFar(root,(h,key,an,ph)=>{let M=spare(h,key);if(!M){if(built>=3)return null;built++;M=make1(h,key,pool.get(key)||(pool.set(key,[]),pool.get(key)))}
    owner.delete(M.uid);M.uid=undefined;M.lt=undefined;M.fzT=-7;M.fz=0;M.fzE=0;M.wading=false;poseHero(M,Object.assign({},h,{x:0,y:0,z:0,face:0,anim:an,moving:an!=='idle',ph,still:true,hit:0,jump:-1,air:-1,act:undefined,atk:false,blink:false}),-7);M.lt=undefined;return M.root},{body:CHAR_GLOW,head:VOX_GLOW});
  const feet=h=>(h.z||0)+(GROUND.wet(h.x,h.y)?GROUND.water-(h.sink?12:0):GROUND.stand(h.x,h.y))+jumpZ(h);
  return{
    /* A record with an id keeps its own body from frame to frame (two of one villain would swap bodies, and the pose each is in the middle of).
       lod (third person only): {x,y: the camera's spot; r: heads farther than this have half the blocks; far: bodies farther than this are one piece} */
    update(list,t,lod,pv){fr++;PVW.on=!!(lod||pv);let made=0;const keep=new Map();built=0;far.begin();
      if(lod&&lod.far){const rest=[];for(const h of list){const an=farPose(h);if(!an||Math.hypot(h.x-lod.x,h.y-lod.y)<lod.far||!(far.draw(h,keyOf(h),an,feet(h),h.size||HERO_SIZE)||built>=3&&!owner.has(h.uid)))rest.push(h)}list=rest}
      for(const h of list)if(h.uid){const M=owner.get(h.uid);if(M&&M.key===keyOf(h)&&M.used!==fr){M.used=fr;keep.set(h,M)}}
      for(const h of list){const key=keyOf(h),arr=pool.get(key)||(pool.set(key,[]),pool.get(key));let M=keep.get(h);
        if(!M){M=arr.find(m=>m.used!==fr);if(!M){
            // someone coming near needs a full body: two new ones a frame at most, the others stay in one piece a moment longer
            const an=lod&&lod.far&&built>=2&&farPose(h);if(an&&far.has(h,key)&&far.draw(h,key,an,feet(h),h.size||HERO_SIZE,false))continue;built++;M=make1(h,key,arr)}
          M.used=fr;if(M.uid!==h.uid){owner.delete(M.uid);M.uid=h.uid;M.lt=undefined;if(h.uid)owner.set(h.uid,M)}}
        M.root.visible=true;poseHero(M,h,t);if(M.vox&&(lod||M.lo)){const far=!!lod&&Math.hypot(h.x-lod.x,h.y-lod.y)>lod.r;M.lo=far;made+=lodHead(M,far,made<2)}}
      far.end();pool.forEach(arr=>{for(const M of arr)if(M.used!==fr)M.root.visible=false})},
    farInfo:()=>far.stats(),
    /* the x-ray (gold through scenery) for players' bodies; on: false turns it off everywhere */
    xray(on){let n=0;pool.forEach(arr=>{for(const M of arr){if(!M.chr)continue;const w=on&&M.used===fr&&!!M.uid&&String(M.uid)[0]==='p';if(w)n++;if(M.xron!==w){M.xron=w;for(const x of M.xrs)x.visible=w}}});return n},
    /* how high a body's head reaches, hats and horns included (at size 1), once it has been built */
    top:key=>tops.get(key),
    dispose(){far.dispose();pool.forEach(arr=>arr.forEach(M=>{root.remove(M.root);M.dispose()}))}
  };
}
