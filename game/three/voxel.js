/* Voxel preview (proof of concept, Stage 1 with the Detective): an isometric camera, block ground and walls,
   block trees and a block-built Detective. Drawing only: the map, collisions and rules are the game's own.
   World axes as everywhere: x east, y south, z up, one unit = one 2D pixel. */
import {FLU,RF,flameMesh,flameBunch} from './fires.js';
import {createRealFires,bodyFires,farEye} from './realfires.js';
import {smoothFires} from './smoothfires.js';
import {Euler,Quaternion,BoxGeometry,Group,Box3,InstancedMesh,BufferGeometry,BufferAttribute,IcosahedronGeometry,MeshLambertMaterial,MeshBasicMaterial,Object3D,Color,Mesh,PlaneGeometry,CanvasTexture,NearestFilter,NoColorSpace,Vector2,Vector3,Matrix4,
  WebGLRenderer,Scene,Camera,DirectionalLight,HemisphereLight,PointLight,ColorManagement,LinearSRGBColorSpace,BasicShadowMap,
  GreaterDepth,CustomBlending,AddEquation,SrcAlphaFactor,OneMinusSrcAlphaFactor,ZeroFactor,OneFactor} from '../vendor/three.module.js';
import {dress,undress,inHand,frameOf,SHOP} from './levels.js';
import {arm,onGround,readNext,armedAs,armedNow,tipOf,FAR_AT} from './weapons.js';
export {LEVELS,ornament} from './levels.js';
import {needSmooth,smoothBody,poseSmooth,smoothTip,smoothFail,U1} from './fighter.js';
import {flipBox,markChar,joinRig,joinMat,setFoe,LITE,OWNLIT,PVW,gripOn} from './joined.js';
import {whole,WHOLE,createFences,createFar,farPose} from './far.js';
import {animalModel,poseAnimal,lookOf,beastKey} from './animals.js';
import {PEOPLE,personModel} from './people.js';
import {fpHold,fpBow} from './women.js';
import {spareBow,holdBow,restArm,bowLoot} from './bow.js';
import {holster,holAway} from './holster.js';
import {potGeo,POT_LOOT} from './potions.js';
export {potGeo,POT_LOOT,POT_KINDS,potTall} from './potions.js';
import {GROUND} from './weather.js';
import {VILLAINS} from './villains.js';
import {HEROES,FORMS} from './heroes.js';
import {bossModel,poseBoss} from './bosses.js';
import {houseModel,poseHouse,towerModel,poseTower,barracksModel,poseBarracks,fenceModel,poseFence,fenceAt} from './castle.js';
export {FENCES,fenceModel,fenceTip} from './castle.js';
export {LOOKS as BEASTS,animalModel} from './animals.js';
export {HOUSE,TOWER,BARRACKS,houseAt,houseModel,towerModel,barracksModel} from './castle.js';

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
/* every body shares it, so whatever changes one body's materials (setAlpha, darken, setFoe) leaves it alone: a body turning half see-through used to
   move it to the see-through list, and then everybody on the screen was painted over in gold (until 2026-12-24) */
XRAY_MAT.userData={nomark:1,solid:false,smoked:1};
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
/* A camera that really looks up and down (owner 2026-12-22, b1 and b2: the picture squashed when the view tilted). The follow camera above keeps
   a level lens; third person and first person turn the whole camera instead: angle down from the horizon, k 0 (level lens) to 1 (turned), between
   them the lens takes the rest. c.pt is the turn: F and U below are its forward and its up. Zoom no longer changes with the pitch */
export function camTilt(c,angle,k=1){const f=c.H/(2*Math.tan((c.fov||CAM_FOV)/2)),fy=c.fy;c.fx+=(f-c.fx)*k;c.fy=fy+(f-fy)*k;c.pt=angle*k;c.tn=k>=1?0:Math.tan(angle*(1-k));
  const v=c.th+(c.pt-c.th)*k;c.V=[c.FU[0]*Math.sin(v),c.FU[1]*Math.sin(v),Math.cos(v)];return c}
/* the camera's forward and up in the world, and the way from the eye through a point of the picture (px right of and above the middle) */
export function camAxes(c){const p=c.pt||0,cp=Math.cos(p),sp=Math.sin(p),H=c.Fh;return{F:[H[0]*cp,H[1]*cp,-sp],U:[H[0]*sp,H[1]*sp,cp]}}
export function camRay(c,X,Y){const{F,U}=camAxes(c),u=X/c.fx,v=Y/c.fy-c.tn;return[F[0]+u*c.R0[0]+v*U[0],F[1]+u*c.R0[1]+v*U[1],F[2]+v*U[2]]}
const cdot=(a,x,y,z)=>a[0]*x+a[1]*y+a[2]*z;
/* World (x,y,z) → clip space; depthR is the isometric depth range */
export function camMatrix(c,depthR=4000){const{R,U,F,cx,cy}=c,rt=R[0]*cx+R[1]*cy,ut=U[0]*cx+U[1]*cy,ft=F[0]*cx+F[1]*cy;
  if(!c.persp){const k1=2*c.s/c.W,k2=2*c.s/c.H;return[k1*R[0],k1*R[1],k1*R[2],-k1*rt, k2*U[0],k2*U[1],k2*U[2],-k2*ut, F[0]/depthR,F[1]/depthR,F[2]/depthR,-ft/depthR, 0,0,0,1]}
  const{R0,E,fx,fy,tn,cr,sr}=c,n=c.near||CAM_NEAR,f=c.far,A=(f+n)/(f-n),B=-2*f*n/(f-n),{F:G,U:T}=camAxes(c),fe=cdot(G,...E),ue=cdot(T,...E);
  // across (fx·a), up (fy·(z + tn·w)) and the level distance w, each a row in world units; then the roll, in pixels
  const a=[fx*R0[0],fx*R0[1],0,-fx*(R0[0]*E[0]+R0[1]*E[1])],b=[fy*(T[0]+tn*G[0]),fy*(T[1]+tn*G[1]),fy*(T[2]+tn*G[2]),-fy*(ue+tn*fe)],w=[G[0],G[1],G[2],-fe],X=2/c.W,Y=2/c.H;
  return[...[0,1,2,3].map(i=>X*(cr*a[i]+sr*b[i])),...[0,1,2,3].map(i=>Y*(cr*b[i]-sr*a[i])),A*w[0],A*w[1],A*w[2],A*w[3]+B,...w]}
/* Depth along the view from the centre point (larger is farther); add c.D (follow camera: c.Dw, a level distance) for the
   distance from the eye */
export function camDepth(c,x,y,z=0){return c.persp?c.pt?cdot(camAxes(c).F,x-c.E[0],y-c.E[1],z-c.E[2])-c.Dw:c.Fh[0]*(x-c.cx)+c.Fh[1]*(y-c.cy):cdot(c.F,x-c.cx,y-c.cy,z)}
/* Where a world point lands on screen (CSS pixels); k is pixels per world unit at that depth */
export function camProject(c,x,y,z=0){
  if(c.persp){const{R0,E,Fh}=c,p=c.pt||0,cp=p?Math.cos(p):1,sp=p?Math.sin(p):0,dx=x-E[0],dy=y-E[1],dz=z-E[2],l=Fh[0]*dx+Fh[1]*dy,w=l*cp-dz*sp,q=Math.max(w,c.near||CAM_NEAR),X=c.fx*(R0[0]*dx+R0[1]*dy)/q,Y=c.fy*((l*sp+dz*cp)/q+c.tn);
    return{x:c.W/2+c.cr*X+c.sr*Y,y:c.H/2-(c.cr*Y-c.sr*X),k:c.fx/q,w}}
  const dx=x-c.cx,dy=y-c.cy,a=cdot(c.R,dx,dy,z),b=cdot(c.U,dx,dy,z);return{x:c.W/2+c.s*a,y:c.H/2-c.s*b,k:c.s,w:1}}
/* The point at height h under a screen point: a ray from the camera through the pixel meets the plane z=h */
export function camUnproject(c,sx,sy,h=0){const a=(sx-c.W/2)/c.s,b=(c.H/2-sy)/c.s,{R,U,F}=c;
  if(!c.persp){const p=[c.cx+a*R[0]+b*U[0],c.cy+a*R[1]+b*U[1],a*R[2]+b*U[2]],l=(h-p[2])/F[2];return{x:p[0]+l*F[0],y:p[1]+l*F[1]}}
  const{E,cr,sr}=c,X1=sx-c.W/2,Y1=c.H/2-sy,r=camRay(c,cr*X1-sr*Y1,sr*X1+cr*Y1);
  // the ray through the pixel (camRay); at or above the horizon it never meets the ground: take a far point along it
  const l=r[2]<-1e-4?(h-E[2])/r[2]:c.far;return{x:E[0]+l*r[0],y:E[1]+l*r[1]}}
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
export const CHAR_GLOW=.28;
/* ---- Chibi art to voxels ----
   art: {w,h,front,side,back (RGBA pixels from the game's own chibi drawings), cx,sx (centre columns of the front and
   side views), top (the row that sits at z 0), k (model units per pixel)}. A block exists where both the front and the
   side view are solid (a visual hull); each outside block takes its colour from the view that faces it, so eyes,
   faces, masks, hats, hair and armour come out exactly as drawn. side2: her other side, if its colour differs. step>1 samples every step pixels (big forms). */
export function hullVoxels(a,step=1){
  const {w,h,front:F,side:S,back:B,cx,sx,top,k}=a,op=(I,x,y)=>x>=0&&y>=0&&x<w&&y<h&&I[(y*w+x)*4+3]>100,col=(I,x,y)=>{const i=(y*w+x)*4;return(I[i]<<16)|(I[i+1]<<8)|I[i+2]};
  const nx=Math.ceil(w/step),ny=Math.ceil(h/step),grid=new Uint8Array(nx*nx*ny),at=(fx,sz,y)=>grid[(y*nx+sz)*nx+fx],c=q=>q*step+(step>>1);
  /* a woman's head (a.fig, ladyHead in rig.js): as round as on her card. Its corners are cut off, the face is one plane from brow to chin, and only the hair
     lies a block above it and the nose and lips stand out, in the middle, so no step runs across the whole face. plane: the face in the side picture; y0, y1: nose to lips */
  const g=a.fig,rim=(I,y)=>{let l=-1,r=-1;for(let q=0;q<w;q++)if(op(I,q,y)){if(l<0)l=q;r=q}return[l,r]};
  const H=g&&g.helm,ex=H?H.e:3.2,plane=H?w:g&&g.plane;
  for(let y=0;y<ny;y++){const py=c(y);let R=null,sk=0,jt=0;if(g){const f=rim(F,py),s=rim(S,py),b=Math.min(s[1],plane);R=[(f[0]+f[1])/2,(f[1]-f[0])/2+.6,(s[0]+b)/2,(b-s[0])/2+.6];
      // the jaw: under the cheekbones the face draws in towards the chin, more in front than at the ears
      if(g.jaw&&!H&&py>g.jaw[0]){jt=(py-g.jaw[0])/(g.jaw[1]-g.jaw[0]);for(let q=0;q<w;q++)if(op(F,q,py)&&!g.hair.has(col(F,q,py)))sk=Math.max(sk,Math.abs(q-cx+.5)+.6)}}
    for(let fx=0;fx<nx;fx++){const px=c(fx);if(!op(F,px,py))continue;const hair=g&&g.hair.has(col(F,px,py)),two=g&&g.two&&g.two.has(col(F,px,py)),mid=g&&Math.abs(px-cx+.5),u=g&&Math.pow(Math.abs(px-R[0])/R[1],ex);
      for(let sz=0;sz<nx;sz++){const pz=c(sz);if(!op(S,pz,py)&&!((hair||two)&&pz>plane&&pz<=plane+(two?2:1)&&op(S,plane,py)))continue;
        if(g){const o=pz-plane;if(o>0){if(!(hair&&o===1&&u<.72||two&&o<3&&u<.8||!g.bare&&py>=g.y0&&(g.man?py<=g.y1-3&&(o===1&&mid<(py>g.y0+1?3:2)||o===2&&mid<(py>g.y0+1?2:1))||py>g.y1-1&&py<g.y1+3&&o===1&&mid<4&&g.man:py<=g.y1&&(o===1&&mid<(py>g.y0+3?2:1)||o===2&&mid<1&&py<g.y0+3))))continue}
          else if(u+Math.pow(Math.abs(pz-R[2])/R[3],ex)>1||jt&&!hair&&mid>sk*(1-jt*(g.man?.2:.3)*Math.max(0,1+o/8)))continue}
        grid[(y*nx+sz)*nx+fx]=1}}}
  // a helmet's holes lie two blocks deep and its trim stands one block out
  if(H)for(let y=0;y<ny;y++)for(let fx=0;fx<nx;fx++){const q=col(F,c(fx),c(y)),k=H.hole.has(q)?-2:H.trim.has(q)?1:0;if(!k)continue;let z=nx-1;while(z>0&&!at(fx,z,y))z--;if(z<=nx/2)continue;if(k<0){grid[(y*nx+z)*nx+fx]=0;grid[(y*nx+z-1)*nx+fx]=0}else if(z+1<nx)grid[(y*nx+z+1)*nx+fx]=1}
  const out=[],seen=[],size=step*k;// seen: which sides of each block are outside (bits +x -x +y -y +z -z), for joined bodies
  for(let y=0;y<ny;y++)for(let sz=0;sz<nx;sz++)for(let fx=0;fx<nx;fx++){if(!at(fx,sz,y))continue;
    const fr=sz+1>=nx||!at(fx,sz+1,y),bk=sz===0||!at(fx,sz-1,y),sd=fx===0||fx+1>=nx||!at(fx-1,sz,y)||!at(fx+1,sz,y),tp=y===0||!at(fx,sz,y-1),bt=y+1>=ny||!at(fx,sz,y+1);
    if(!fr&&!bk&&!sd&&!tp&&!bt)continue;
    const px=c(fx),py=c(y),pz=c(sz),bx=Math.round(2*cx-px-1);let colour;
    if(fr)colour=col(F,px,py);else if(bk)colour=op(B,bx,py)?col(B,bx,py):col(F,px,py);
    // a face belongs on the front only: the front half of each side takes the front view's edge colour (skin, hair,
    // hat) instead of the profile drawing, whose eye and mouth would otherwise show on both cheeks
    else if(sd&&!tp&&pz>=sx-(a.face||0))colour=col(F,px,py);else colour=col(a.side2&&px<cx?a.side2:S,pz,py);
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
function voxMat(){const m=new MeshLambertMaterial({color:0xffffff}),u={value:0},ow={value:Math.min(VOX_GLOW,OWNLIT.now)};m.userData.flash=u;
  m.onBeforeCompile=sh=>{markChar(m,sh);sh.uniforms.uFlash=u;sh.uniforms.uOwn=ow;sh.fragmentShader='uniform float uFlash,uOwn;\n'+sh.fragmentShader.replace('#include <emissivemap_fragment>','#include <emissivemap_fragment>\n\ttotalEmissiveRadiance+=diffuseColor.rgb*uOwn+vec3(uFlash);')};return m}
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
export function rigBase(){
  // a little of their own light (CHAR_GLOW) keeps faces turned towards the camera from going dark in the sun's shade
  const mats=new Map(),geos=[],glows=new Map(),mat=c=>{if(!mats.has(c))mats.set(c,charMat(c));return mats.get(c)},
    glowMat=c=>{if(!glows.has(c))glows.set(c,glowChar(c));return glows.get(c)};
  // glow parts (eyes, orbs, visors) stay bright and are left out of the hit flash
  const part=(parent,w,d,h,c,x,y,z,glow)=>{const g=flipBox(w,d,h);geos.push(g);const m=new Mesh(g,glow?glowMat(c):mat(c));m.position.set(x,y,z);m.castShadow=!glow;parent.add(m);return m};
  const root=new Group(),body=new Group(),inner=new Group();root.add(body);body.position.z=24;body.add(inner);inner.position.z=-24;
  const limb=(x,y,z)=>{const g=new Group();g.position.set(x,y,z);inner.add(g);return g};
  const M={root,body,inner,part,limb,mats,lean:0,wpn:null,wpnG:null,dispose(){undress(M);geos.forEach(g=>g.dispose());mats.forEach(m=>m.dispose());glows.forEach(m=>m.dispose());(M.vmeshes||[]).forEach(m=>{m.material.dispose();m.dispose()})}};return M;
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
  bow:[[1.2,1.6,22,WD,1,0,-15],[.6,.6,22,0xe8e0d0,-3,0,-15]],
  spear:[[1.6,1.6,24,WD,1,0,-26],[2,2,4,STEEL,1,0,-40]],
  censer:[[1,1,6,0x8a8a8a,1,0,-17],[4,4,4,GOLD,1,0,-22]],
  herb:[[2,2,8,0x3f7a3a,1,0,-18],[4,4,3,0x6fbf4a,1,0,-23]],
  cards:[[3,1,4,0xeeeae0,2,0,-16],[3,1,4,0xa01818,2.4,1,-16.4]],
  medkit:[[6,3,5,0xeeeae0,1,0,-17],[1,1.2,3,0xc82828,2.6,0,-17]],
  shield:[[2,12,14,'wc',2.6,0,-10]]
};
const WEAPON_WC={wind:0x6fe8ff,blaster:0x3ac85a,candle:0xa050d8,book:0x5a3a7a,flask:0x3ac85a,orb:0xa050d8,sword:0x5a3a8a,staff:0x6fe0a0,shield:0x6a7488};
/* a second weapon in the left hand (the Gunslinger's Dual Guns): the chibi weapon drawing given thickness, or nothing */
export function setOff(M,art){if(M.offA===art)return;M.offA=art;M.alpha=undefined;
  if(M.offG){M.offG.parent.remove(M.offG);M.offG.traverse(o=>{if(o.isInstancedMesh){o.material.dispose();o.dispose()}});M.offG=null}
  // beside a shield the second weapon is a sword, so it goes in the right hand
  if(!art||!M.armL)return;const g=new Group();(M.wpn==='shield'?M.hdR||M.armR:M.hdL||M.armL).add(g);M.offG=g;let v=HULL.get(art);if(!v){v=extrudeVoxels(art);HULL.set(art,v)}g.add(voxMesh(null,v))}
export function setWeapon(M,w,wc,art){
  if(M.wpn===w&&M.wpnC===wc&&M.wpnA===art)return;M.wpn=w;M.wpnC=wc;M.wpnA=art;M.alpha=undefined;
  if(M.wpnG){M.wpnG.parent.remove(M.wpnG);M.wpnG.traverse(o=>{if(o.isMesh&&o.geometry!==VOXGEO&&!o.geometry.userData.keep)o.geometry.dispose();if(o.isInstancedMesh){o.material.dispose();o.dispose()}})}
  if(M.wpnG&&M.wpnG.userData.spare)M.wpnG.userData.mat.dispose();M.wpnG=null;
  // the watcher's bow is June's bow, not a drawing given thickness (owner 2026-12-23: "looks like sausage")
  if(w==='bow'&&M.armR){const g=M.wpnG=spareBow();g.position.set(M.hdR?.1:.4,0,M.hdR?-12.9:-13.7);(M.hdR||M.armR).add(g);M.wpnMat=g.userData.mat;return}
  // the chibi weapon drawing, given thickness, held in the right hand (the shield on the left arm)
  if(art){const g=new Group();(w==='shield'?M.hdL||M.armL:M.hdR||M.armR).add(g);M.wpnG=g;if(w==='shield'){g.rotation.z=Math.PI/2;g.position.set(3,2,4)}// the shield faces forward on the left arm
    let v=HULL.get(art);if(!v){v=extrudeVoxels(art);HULL.set(art,v)}const m=voxMesh(null,v);g.add(m);M.wpnMat=m.material;return}
  const list=WEAPON_BOXES[w];if(!list)return;
  const g=new Group();(w==='shield'?M.hdL||M.armL:M.hdR||M.armR).add(g);M.wpnG=g;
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
function rigModel(sp,name,art){if(PEOPLE[name])return personModel(name);/* villagers and minions drawn anew (people.js) */
  const M=rigBase(),look=VILLAINS[name]||HEROES[name]||FORMS[name],J=look&&joinRig(M,name+(art&&art.head?art.head.mood||'':'-')),{part,limb,inner}=M,S=hx(sp.s)||0xf0c8a0,Hr=hx(sp.h)||0x3a2a20,T1=hx(sp.t)||0x555566,T2=hx(sp.t2)||0xdddddd,Bl=hx(sp.b)||0x39404e,F=hx(sp.f)||0x20232c,HC=hx(sp.hc)||0x333333,MC=hx(sp.mc),WC=hx(sp.wc);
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
  /* Stage 1's falconer (vxScout): the camp (a log to sit on, the sun banner, a signal fire, the perch, a saddle and a round shield) and the falcon */
  dawncamp:[[11,34,9,0x6a4426,-3,0,0],[11.4,2,9.4,0xc89a68,-3,17,-.2],[11.4,2,9.4,0xc89a68,-3,-17,-.2],[9,20,1.4,0x1f7a78,-3,0,9],
    [3.4,3.4,96,0x5a3a22,-14,28,0],[3,34,3,0x5a3a22,-14,14,90],[1.6,28,46,0x1f7a78,-14,13,44],[2,28,3,0xe0a92e,-14,13,44],[2,28,2.4,0xe0a92e,-14,13,87],[2.6,12,12,0xf2c63c,-14,13,61],[2.4,20,2.6,0xf2c63c,-14,13,65.7],[2.4,2.6,20,0xf2c63c,-14,13,57],[1.6,8,6,0x1f7a78,-14,3,38],[1.6,8,6,0x1f7a78,-14,23,38],[5,5,5,0xf2c63c,-14,28,96],
    [5,20,4,0x4a3020,26,-26,0],[20,5,4,0x5a3a26,26,-26,0],[8,3,3,0x7a7468,36,-26,0],[8,3,3,0x6a6458,16,-26,0],[3,8,3,0x7a7468,26,-16,0],[3,8,3,0x6a6458,26,-36,0],[9,9,13,0xff8a2a,26,-26,3,'flame',1],[5,5,17,0xffd05a,26,-26,4,'flame',1],
    [3,3,30,0x5a3a22,-6,-34,0],[3,16,3,0x7a5230,-6,-34,30],[12,12,2,0x4a3020,-6,-34,0],
    [16,10,7,0x8a4a26,20,30,0],[12,11,2,0xe0a92e,20,30,3],[5,8,4,0x6a3418,13,30,7],[2.4,17,17,0x1f7a78,4,36,0],[3,7,7,0xf2c63c,4.4,36,5],[2.8,17,2,0xe0a92e,4,36,7.5]],
  falcon:[[11,7,8,0x7a5230,0,0,2],[7,6,7,0xefe2c0,3,0,3],[7,6,6,0x6a4426,4,0,9],[3,2.4,2.4,0xe0a92e,8.4,0,10],[1,1,1.4,0x15161e,7,3.1,12],[1,1,1.4,0x15161e,7,-3.1,12],[9,2,6,0x5a3a20,-2,4,3],[9,2,6,0x5a3a20,-2,-4,3],[8,5,2,0x5a3a20,-9,0,1],[2,1.6,3,0xe0a92e,1,2,-1],[2,1.6,3,0xe0a92e,1,-2,-1]],
  falconFly:[[15,6,6,0x7a5230,0,0,0],[8,5,4,0xefe2c0,3,0,-1.4],[6,5.4,5.4,0x6a4426,10,0,2],[3,2.2,2.2,0xe0a92e,14,0,2.6],[9,9,1.6,0x5a3a20,-11,0,2],[10,20,1.6,0x6a4426,1,12,4,'flapL'],[7,8,1.4,0x3a2616,-1,25,4,'flapL'],[10,20,1.6,0x6a4426,1,-12,4,'flapR'],[7,8,1.4,0x3a2616,-1,-25,4,'flapR']],
  parcel:[[18,14,14,0x8a6840,0,0,0],[18.4,2,14.4,0xc88a30,0,0,-.2],[2,14.4,14.4,0xc88a30,0,0,-.2],[18.6,14.6,1,0x4a3524,0,0,14]],
  flag:[[3,3,40,0x4a3524,0,0,0],[16,1.6,10,0xa8302a,9.5,0,30,'glow']],
  /* a side's flag in Capture the Flag: the cloth in their colour, a gold ball on top and a stone foot */
  warflag:[[9,9,3,0x4b4e56,0,0,0],[5,5,2,0x6a6e78,0,0,3],[2.6,2.6,50,0x5a3a22,0,0,3],[4.4,4.4,4.4,0xf2c63c,0,0,52],[13,1.8,20,'cloth',7.8,0,31],[8,1.8,17,'cloth',18,0,32.5],[4,1.8,6,'cloth',23.6,0,43],[4,1.8,6,'cloth',23.6,0,33],[13,2.2,3,'cloth2',7.8,0,46],[8,2.2,2.6,'cloth2',18,0,45],[5,2.4,5,0xf6efdc,9.5,0,38]],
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
  // ---- loot (Phase 8): what drops on the ground, floating and turning. The potions and pills are turned on a lathe (potions.js, POT_LOOT) ----
  lootGold:[[8,8,2,0xc89a2a,0,0,0,'bob'],[8,8,2,0xe8c95c,1,1,2,'bob'],[8,8,2,0xf6dc78,-1,0,4,'bob',1],[3,3,1,0xfff6c0,0,0,6,'bob',1]],
  lootFood:[[7,6,6,0xa8582c,2,0,3,'bob'],[5,4.6,4.6,0xc87038,3,0,4,'bob'],[6,1.8,1.8,0xf0e6d0,-4,0,5,'bob'],[1.8,3.4,2.4,0xf8f0dc,-7,0,4.8,'bob']],
  lootApple:[[7,7,5.4,0xd83a34,0,0,1.6,'bob'],[5.4,5.4,7.4,0xe04840,0,0,.6,'bob'],[1.2,1.2,2.2,0x6a4426,0,0,8,'bob'],[3.4,1.8,1,0x58b048,2,0,9,'bob']],
  lootBerry:[[4,4,4,0x6a3ad0,-2.4,1.6,1,'bob'],[4,4,4,0x7a4ae0,2.4,1.4,1.2,'bob'],[4,4,4,0x5a30b8,0,-2.2,1.4,'bob'],[3.6,3.6,3.6,0x8a5cf0,0,.2,4.4,'bob'],[4.6,2,1,0x58b048,1,0,8,'bob']],
  lootMush:[[3.2,3.2,5,0xf0e6d0,0,0,0,'bob'],[8.4,8.4,2.4,0xc8402e,0,0,4.6,'bob'],[6,6,2,0xe0563e,0,0,7,'bob'],[1.8,1.8,.8,0xfff4e0,1.4,1,8.8,'bob'],[1.6,1.6,.8,0xfff4e0,-1.8,-1,8.8,'bob']],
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
  // a potion or a pill: one turned shape; a thrown flask tumbles about its middle
  if(POT_LOOT[name]){const own=joinMat(),m=new Mesh(potGeo(POT_LOOT[name],LITE.on?9:16,cols&&cols.drink),own),d=M.dispose;m.castShadow=true;M.inner.add(m);anims.push([m,name==='thrown'?'tumble':'bob',2.6,0]);M.dispose=()=>{d();own.dispose()}}
  // the fire of a shrine is one of the owner's flames (fires.js)
  if(name==='shrine'){const f=M.fire=flameBunch(M.inner,1),d=M.dispose;f.userData.add(0,0,32,24,'inferno');M.dispose=()=>{d();f.dispose()}}
  M.anims=anims;return M}
function poseProp(M,h,t){if(M.sheep){poseSheep(M,h,t);return}M.root.position.set(h.x,h.y,(h.z||0)+footZ(h,M,t));M.root.rotation.z=h.face||0;M.root.scale.setScalar(h.size||1);
  if(M.swing)M.swing.rotation.y=h.swing||0;if(M.lid)M.lid.rotation.y=h.lid||0;
  for(const [m,a,z0] of M.anims){if(a==='bob'){m.position.z=z0+Math.sin(t*3+h.x)*2.5;m.rotation.z=t*1.6}else if(a==='tumble'){const q=h.turn||0;m.rotation.y=q;m.position.set(-Math.sin(q)*7,0,-Math.cos(q)*7)}else if(a==='flame'){if(M.fire){M.fire.visible=FLU.ready&&!RF.on;m.visible=!FLU.ready&&!RF.on;if(RF.on)RF.B.push(M.fire)}m.scale.set(1,1,.8+.35*Math.abs(Math.sin(t*14+h.x)))}else if(a==='glow'){const k=.85+.15*Math.sin(t*4);m.scale.set(k,k,k)}
    // a bird's wings turn at the shoulder: a few beats, then a glide
    else if(a==='flapL'||a==='flapR'){const s=a==='flapL'?1:-1,k=.12+.5*Math.sin(t*11)*Math.max(0,Math.sin(t*.8)+.25),y=m.userData.y0===undefined?(m.userData.y0=m.position.y):m.userData.y0;m.rotation.x=s*k;m.position.y=y*Math.cos(k);m.position.z=z0+Math.abs(y)*Math.sin(k)}
    else if(a==='walk'||a==='walk2'){m.rotation.y=h.moving?Math.sin(t*12)*(a==='walk'?.6:-.6):0}}}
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
export function darken(M){if(M.smoked&&M.smokeW===M.wpnG)return;
  if(!M.smoked&&M.head)for(const s of [1,-1]){const e=new Mesh(flipBox(1.4,3.4,2.4),glowChar(0xd09aff));e.position.set(EYE_X,s*4.3,6.6);e.material.userData.smoked=1;e.dispose=()=>e.geometry.dispose();M.head.add(e);(M.vmeshes||(M.vmeshes=[])).push(e)}
  M.smoked=1;M.smokeW=M.wpnG;M.flash=undefined;M.root.traverse(o=>{const m=o.isMesh&&o.material;if(!m||m.userData.smoked||!m.color)return;m.userData.smoked=1;m.color.lerp(SMOKE,SHADE_TINT.body);if(m.userData.base)m.userData.base.lerp(SHADE_GLOW,SHADE_TINT.glow)})}
export function setAlpha(M,a){if(M.alpha===a)return;M.alpha=a;const on=a<.99;M.root.traverse(o=>{if(!o.isMesh)return;const m=o.material;if(m.userData.solid===undefined)m.userData.solid=!m.transparent;if(!m.userData.solid)return;m.transparent=on;m.opacity=a;m.depthWrite=!on;m.needsUpdate=true})}
/* the dodge roll: one full front flip over the dodge (u 0..1), eased so it tucks in and lands, lifted up to 6 at the top */
/* The roll starts at full speed and eases out (the dash does the same); tuck: 0 to 1, how far arms, legs and head are pulled in */
const vxRoll=u=>{const q=Math.max(0,Math.min(1,u)),e=1-Math.pow(1-q,2.1);return{tilt:Math.PI*2*e,lift:Math.sin(Math.min(1,q*1.15)*Math.PI)*9,tuck:Math.min(1,Math.sin(q*Math.PI)*1.5)}};
/* height over a water border while jumping it (h.jump 0 to 1), the same for every body: heroes, minions, people, forms */
export const JUMP_H=24,jumpZ=h=>h.jump>=0?Math.sin(Math.min(1,h.jump)*Math.PI)*JUMP_H:0;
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
  else if(an==='attack'){const K=VX_ATTACK[M.mk||h.mk]||VX_ATTACK.swing,q=Math.max(0,Math.min(1,h.q||0));aR=AF(keyAt(K.f,q));aL=AF(keyAt(K.b,q));tilt=keyAt(LEAN_K,q)*.035*K.lean;const st=keyAt(STRIDE_K,q)*.05;lL=-st;lR=st;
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
  M.abed=h.sleep?1:0;/* no seeing them through their own cover (xray) */
  if(h.dead){tilt=-HP;bodyZ=7;aR=AF(h.sleep?HP:.4);aL=AF(h.sleep?HP:2.7);lL=h.sleep?0:-.2;lR=-lL;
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
  /* swimming (owner, 2026-12-22), where the water is over the head (SWIM in game.js measures the same). Moving: flat on the water, one arm after the
     other over the back and down through it, the legs kicking, the body rolling with each stroke and the head up. Staying: upright and low in the
     water, the arms sculling out to the sides and the legs treading. Busy arms (an attack, a guard) keep their pose and the legs tread. */
  {const D=14,W=GROUND.wet,in_=M.wading&&!h.dead&&!(h.dash>=0)&&W(h.x-D,h.y)&&W(h.x+D,h.y)&&W(h.x,h.y-D)&&W(h.x,h.y+D),d=M.swimT===undefined?0:Math.max(0,Math.min(.1,t-M.swimT));M.swimT=t;
    M.swimK=(M.swimK||0)+((in_?1:0)-(M.swimK||0))*(1-Math.exp(-d*6));if(M.swimK>.01){const K=M.swimK,busy=an==='attack'||an==='charge'||an==='beam'||an==='cast'||an==='guard'||an==='hit',go=M.swimM=(M.swimM||0)+((h.moving&&!busy?1:0)-(M.swimM||0))*(1-Math.exp(-d*5));
      const p=M.swimP=((M.swimP||(M.phase||0)*2)+d*(2.4+3.6*go))%(Math.PI*40),mix=(a,b)=>a+(b-a)*K,at=(tread,crawl)=>tread+(crawl-tread)*go,cyc=q=>((q%(Math.PI*2))+Math.PI*2)%(Math.PI*2)-Math.PI,sc=Math.sin(p);
      tilt=mix(tilt,at(.12,1.3));bodyZ=mix(bodyZ,at(13+sc*.8,8.6+Math.abs(Math.sin(p))*.5));headY=mix(headY,at(headY*.5-.05,-1.02));sway=mix(sway,at(sc*.03,0));tw=mix(tw,at(sc*.08,Math.sin(p)*.3));sq=1;
      lL=mix(lL,at(.45*Math.sin(p*1.6),.12+.34*Math.sin(p*3)));lR=mix(lR,at(-.45*Math.sin(p*1.6),.12-.34*Math.sin(p*3)));upL*=1-K;upR*=1-K;
      if(!busy){const cL=cyc(p),cR=cyc(p+Math.PI);if(go>.5){aL=mix(aL,cL);aR=mix(aR,cR);out=mix(out,.16)}else{aL=mix(aL,-.55-.3*sc);aR=mix(aR,-.55+.3*sc);out=mix(out,.75+.25*Math.sin(p*2))}}}}
  M.inner.position.z=z;M.inner.rotation.set(sway,0,tw);M.body.position.z=bodyZ;M.body.rotation.y=tilt;M.body.scale.set(1+(1-sq)*.6,1+(1-sq)*.6,sq);
  if(M.legZ===undefined)M.legZ=M.legL.position.z;M.legL.position.z=M.legZ+upL;M.legR.position.z=M.legZ+upR;
  M.legL.rotation.y=lL;M.legR.rotation.y=lR;M.armL.rotation.set(out,aL,0);M.armR.rotation.set(-out,aR,0);M.armR.position.x=reach;M.head.rotation.set(0,headY,-tw);
  if(h.seated){M.legL.rotation.y=-1.4;M.legR.rotation.y=-1.4}
  if(h.sit>0)poseSit(M,h,t);
  // hurt and calling for help: one leg stretched out, a hand on the side, the other waving; helped: a fist on the heart, a small bow now and then
  if(h.wave){const u=Math.max(0,Math.sin(t*.7)),k=u>0?Math.min(1,u*2.4):0;M.legR.rotation.y=-1.15;M.armL.rotation.set(-.35,-.75,0);M.armR.rotation.set(-.25-.35*Math.sin(t*7)*k,-.4-2.35*k,0);M.body.rotation.y=-.1+.05*Math.sin(t*1.6);M.head.rotation.set(.1*(1-k),.22*(1-k),0)}
  if(h.salute){const b=Math.pow(Math.max(0,Math.sin(t*.8)),6);M.armR.rotation.set(.75,-1.05,0);M.body.rotation.y=.26*b;M.head.rotation.y+=.2*b}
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
  if(h.dead||h.dash>=0||h.seated||h.sit>0||h.getup>0&&h.getup<1)return;
  B.rotation.y+=LIFE.tilt*L.f;B.rotation.x=-LIFE.lean*L.s;
  const q=Math.max(-.2,Math.min(.12,L.q)),br=LIFE.breath*(1+1.5*L.puff)*Math.sin(t*(1.9+1.6*L.puff)+(M.phase||0));
  B.scale.set(B.scale.x*(1-q*.5+br),B.scale.y*(1-q*.5+br),B.scale.z*(1+q+br*.5));if(M.head){M.head.rotation.z+=L.look;M.head.rotation.y+=L.nod||0}}
/* h: {key,kind,spec,size,x,y,face,moving,sprint,atk,guard,hit,dash,dead,blink,sink,
       anim,q,mk (attack kind),f,walk,chg,stealth,ghost,getup,rise} */
/* Block characters stand about as tall as the cast's sprite cards */
const HERO_SIZE=1.55,WHITE=new Color(1,1,1),DOME_GEO=new IcosahedronGeometry(1,1);
/* First person (Z-223): your own hero from its own eyes. The head is gone and the body stays behind the lens; the arms come up into the picture,
   held ready while nothing else moves them, and every attack plays as posed (June's bow is drawn for this view, fpHold in women.js). In model units: FPA.f forward, u up, o in towards the middle */
const FPA={f:17,u:5.5,o:2.5,busy:new Set(['attack','charge','beam','cast','guard','pickup','hit']),R:[-.12,-1.32,0],L:[.16,-1.12,0],w:.82},fpQ=new Quaternion(),fpL=new Quaternion(),fpE=new Euler();
function fpRest(M,h){if(!h.fp&&!M.fpS)return;if(!M.fpS)M.fpS=[M.armR,M.armL].map(a=>a.position.clone());M.armR.position.copy(M.fpS[0]);M.armL.position.copy(M.fpS[1]);M.head.visible=!h.fp;if(!h.fp){M.fpS=null;if(M.fig&&M.fig.man)fpThin(M,1)}}
/* a man's arm in first person: sleeve and shoulder plate thin enough to see past (F.fat, half their width, men.js), and thinner while a blow turns it end on; the hand and what it holds keep their size */
function fpThin(M,w){for(const a of [M.armR,M.elR,M.armL,M.elL])for(const m of a.children)if(m.isMesh&&!m.userData.motes)m.scale.set(w,w,1)}
function fpArms(M,h){if(h.dash>=0||h.dead){M.root.visible=false;return}const still=!FPA.busy.has(h.anim)&&!h.atk;if(M.fig&&(still||fpBow(M,h)))fpHold(M,FPA.w,fpQ.setFromEuler(fpE.set(...FPA.R)),fpL.setFromEuler(fpE.set(...FPA.L)),h);
  else for(const [a,r,s] of [[M.armR,FPA.R,1],[M.armL,FPA.L,-1]]){a.position.x+=FPA.f;a.position.z+=FPA.u;a.position.y+=s*FPA.o;if(still){fpQ.setFromEuler(fpE.set(...r));a.quaternion.slerp(fpQ,FPA.w)}}
  if(M.fig&&M.fig.man)fpThin(M,still||fpBow(M,h)?Math.min(1,3.3/(M.fig.fat||1)):Math.min(.7,2.1/(M.fig.fat||1)));
  M.body.rotation.y*=.25;M.inner.rotation.x*=.4}
function poseHero(M,h,t){
  if(M.house){poseHouse(M,h,t);return}if(M.tower){poseTower(M,h,t);return}if(M.bunk){poseBarracks(M,h,t);return}
  if(M.fence){poseFence(M,h,t);return}
  if(M.beast){poseAnimal(M,h,t);return}
  if(M.gwolf){poseGhostWolf(M,h,t);return}
  // bosses 1 to 5 in blocks (bosses.js): their own skeleton and poses, see-through while a Banshee drifts
  if(M.boss){setAlpha(M,poseBoss(M,h,t,footZ(h,M,t)));return}
  // weapon loot only (M.lootWpn); M.wpn is the held weapon's name set by setWeapon, never test it here
  if(M.lootWpn){onGround(M,h);M.root.visible=true;M.root.position.set(h.x,h.y,(h.z||0)+Math.sin(t*3+h.x)*2);M.root.rotation.z=t*1.6;M.root.scale.setScalar(h.size||1.6);return}
  if(M.prop){poseProp(M,h,t);return}
  if(M.form){M.root.visible=!h.blink;M.root.position.set(h.x,h.y,(h.z||0)+footZ(h,M,t)+jumpZ(h));M.root.rotation.z=h.face;M.root.scale.setScalar(h.size||1);
    const show=h.art&&formFrame(M,h.art);M.frames.forEach(m=>{m.visible=m===show});
    const f=h.hit>0?Math.min(.9,h.hit*4):0;M.vmats.forEach(m=>{m.userData.flash.value=f});return}
  M.root.visible=true;M.root.position.set(h.x,h.y,(h.z||0)+footZ(h,M,t,h.anim&&M.armR?12:6)+jumpZ(h)-(h.rise!==undefined&&h.rise<1?(1-h.rise)*60:0));if(h.weapon!==undefined&&M.armR){// a villain's own weapon is built into its look; any other weapon is the chibi one, as for heroes
    const mine=M.own&&h.anim!=='climb'&&(!h.weapon||M.own.includes(h.weapon));M.mine=mine;if(M.own)M.grips.forEach(q=>{q.G.visible=mine&&gripOn(q)&&!(q.G===M.offOwn&&!h.offArt)});const glove=!mine&&h.weapon==='fists'&&h.wl>0;setWeapon(M,mine||glove?null:h.weapon,mine||glove?undefined:h.wc,mine||glove?undefined:h.wart);arm(M,h,t,XRAY_MAT);if(h.wl>0||M.lvK)dress(M,h,t)}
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
  /* in the ice (the owner's Frost Globe): the pose stays as it was when it closed */if(h.ice&&M.iced)return;M.iced=!!h.ice;
  if(h.anim&&M.armR){restArm(M);fpRest(M,h);poseAnim(M,h,t);poseLife(M,h,t);if(M.tick)M.tick(h,t);if(h.fp)fpArms(M,h);if(M.wpnG&&M.wpnG.userData.spare&&!(M.holS&&!h.fp&&holAway(h)))holdBow(M,h);if(M.holS||h.hol||h.holK<1)holster(M,h);poseDomeFlash(M,h,t);return}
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
  if(h.sit>0)poseSit(M,h,t);
  if(M.armR){M.body.scale.set(1,1,1);poseLife(M,h,t)}if(M.tick)M.tick(h,t);poseDomeFlash(M,h,t)}
/* on a bench (owner 2026-12-23), sit: 0 standing to 1 sat down. The feet reach for the ground, swing one after the other for a while, then hang still or tap;
   the hands rest on the thighs, and the body leans back and breathes. All from the clock and the body's own phase, so two on a bench never move as one */
function poseSit(M,h,t){const k=h.sit*h.sit*(3-2*h.sit),q=(h.still?0:t)+(M.phase||0)*7,mix=(a,b)=>a+(b-a)*k,w=((q/13)%1+1)%1,up=(a,b)=>{const e=v=>{v=Math.max(0,Math.min(1,v));return v*v*(3-2*v)};return e((w-a)/.05)*(1-e((w-b)/.05))},sw=h.still?0:up(.03,.42)+.7*up(.72,.92),tap=h.still?0:up(.5,.64),s=Math.sin(q*3.1);
  M.legL.rotation.y=mix(M.legL.rotation.y,-1.12-.3*sw*s);M.legR.rotation.y=mix(M.legR.rotation.y,-1.12+.3*sw*Math.sin(q*3.1+.25)-.2*tap*Math.max(0,Math.sin(q*7)));if(M.legZ!==undefined){M.legL.position.z=mix(M.legL.position.z,M.legZ);M.legR.position.z=mix(M.legR.position.z,M.legZ)}
  M.body.rotation.y=mix(M.body.rotation.y,-.09+.012*Math.sin(q*1.7));if(M.armL){M.armL.rotation.set(mix(M.armL.rotation.x,.06),mix(M.armL.rotation.y,-.62+.02*Math.sin(q*1.7)),mix(M.armL.rotation.z,0));M.armR.rotation.set(mix(M.armR.rotation.x,-.06),mix(M.armR.rotation.y,-.62+.02*Math.sin(q*1.7)),mix(M.armR.rotation.z,0))}
  if(M.head&&h.hy===undefined)M.head.rotation.z+=k*.28*(up(.2,.34)-up(.56,.7))}
export function poseDomeFlash(M,h,t){
  // Aegis: a golden dome around the Guardian while it soaks damage (Soul Anvil uses ember orange)
  if(h.dome){if(!M.dome){M.dome=new Mesh(DOME_GEO,new MeshBasicMaterial({color:h.dome.col,transparent:true,opacity:.2,depthWrite:false,side:2}));M.dome.add(new Mesh(DOME_GEO,new MeshBasicMaterial({color:h.dome.col,wireframe:true,transparent:true,opacity:.55,depthWrite:false})));M.root.add(M.dome)}
    M.dome.visible=true;M.dome.material.color.setHex(h.dome.col);M.dome.children[0].material.color.setHex(h.dome.col);const r=h.dome.r/(h.size||1);M.dome.scale.set(r,r,r*.75);M.dome.material.opacity=.1+.05*Math.sin(t*4);M.dome.children[0].material.opacity=.45+.2*Math.sin(t*4)}else if(M.dome)M.dome.visible=false;
  const f=h.hit>0?Math.min(.9,h.hit*4):0;if(f!==M.flash){M.flash=f;M.mats.forEach(m=>{const b=m.userData.base;if(b)m.emissive.copy(b).lerp(WHITE,f);else m.emissive.setRGB(f,f,f)});(M.vmats||[]).forEach(m=>{m.userData.flash.value=f});if(M.wpnMat)M.wpnMat.userData.flash.value=f}
}
/* Moving blocks (stage hazards: toxin and spore clouds, burning ground, rust sparks, spring bubbles): a flat list
   [x,y,z(bottom),size,colour,glow,...] each frame, drawn by two instanced meshes (lit and glowing) */
const DYN_MAX=3000;
export function createDynBlocks(root){
  const make=glow=>{const mat=glow?new MeshBasicMaterial({color:0xffffff}):new MeshLambertMaterial({color:0xffffff}),m=new InstancedMesh(VOXGEO,mat,DYN_MAX),w=new Color(1,1,1);for(let i=0;i<DYN_MAX;i++)m.setColorAt(i,w);m.count=0;m.frustumCulled=false;m.castShadow=false;/* after the x-ray (order 5): a shot or a spark in front of somebody does not count as a wall that hides them, or their body shines gold through it */m.renderOrder=6;root.add(m);return m};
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
  // floor: black flagstones over a dark bed (black and chrome since 2026-12-23) (the joints read as mortar) and a black runner edged in silver leading to the dais
  b(0,10,-5,420,300,2,0x08090a);const flag=[0x2c2e33,0x27292d,0x303338,0x232529,0x2a2c31];
  for(let y=WY;y<150;y+=22)for(let x=-210;x<210;x+=22){const o=((y-WY)/22&1)*11;b(x+o+11,y+11,-2,20.6,20.6,4,pick(flag,x*7+y*13))}
  for(let y=34;y<160;y+=8){b(0,y,.6,30,8,1.2,0x101114);b(-16,y,.7,3,8,1.4,0xaab0bb);b(16,y,.7,3,8,1.4,0xaab0bb)}
  // back wall: staggered stone courses, a dark plinth and a cornice
  const wall=[0x34363c,0x2e3035,0x3a3d43,0x292b30,0x313339,0x373a40];
  for(let r=0;r<20;r++){const z=r*10+5,o=(r&1)*13;for(let x=-208;x<=208;x+=26)b(x+o,WY-7,z,25,14,9.4,pick(wall,r*31+x))}
  for(let x=-208;x<=208;x+=26)b(x,WY+3,4,26,6,8,0x18191c);
  // pillars framing the dais, with a base and a capital
  for(const px of [-PV_PIL,PV_PIL]){b(px,WY+8,4,28,22,8,0x1c1d21);for(let r=0;r<17;r++)b(px,WY+8,13+r*10,20,16,9.4,pick([0x4a4d55,0x43464d,0x51555d],px+r*17));b(px,WY+8,184,28,22,8,0x1c1d21)}
  // torch brackets and handles on the pillars (the flames are drawn each frame)
  for(const px of [-PV_PIL,PV_PIL]){b(px,WY+19,PV_TZ-12,4,6,4,0x101113);b(px,WY+22,PV_TZ-6,5,5,14,0x5a5e67);b(px,WY+22,PV_TZ+2,7,7,3,0x1a1b1e)}
  // a barrel and a crate at the edges
  b(-150,WY+30,12,22,22,24,0x2a2c31);b(-150,WY+30,6,23,23,2,0x3a3a40);b(-150,WY+30,19,23,23,2,0x3a3a40);
  b(150,WY+30,11,24,22,22,0x303238);b(150,WY+30,22.5,25,23,2,0x74797f);
  // the dais: two round tiers of stone blocks, a silver rim and an inlaid top
  const ring=(r1,z0,h,cols,cell)=>{for(let y=-r1;y<=r1;y+=cell)for(let x=-r1;x<=r1;x+=cell){if(Math.hypot(x,y)<=r1)b(x,y,z0+h/2,cell,cell,h,pick(cols,x*3+y*5))}};
  ring(48,0,7,[0x1e2024,0x24262a,0x1a1b1f],6);ring(40,7,6,[0x43464d,0x4b4e56,0x3b3e44],6);
  for(let i=0;i<40;i++){const a=i*Math.PI*2/40;b(Math.cos(a)*38,Math.sin(a)*38,PV_DAIS-.6,5,5,1.4,i%2?0xf0f3f8:0xaab0bb)}
  ring(26,PV_DAIS-1.4,1.6,[0x2a2c30,0x303237],6);
  return{lit:blocks(L,false),glow:G.length?blocks(G,true):null}}
export function createPreview(){
  ColorManagement.enabled=false;
  const canvas=document.createElement('canvas');canvas.width=canvas.height=8;
  const renderer=new WebGLRenderer({canvas,antialias:false,alpha:true,preserveDrawingBuffer:true,stencil:false,powerPreference:'low-power'});
  renderer.outputColorSpace=LinearSRGBColorSpace;renderer.setPixelRatio(1);renderer.shadowMap.enabled=true;renderer.shadowMap.type=BasicShadowMap;
  const scene=new Scene(),cam=new Camera();cam.matrixAutoUpdate=false;cam.matrixWorldAutoUpdate=false;
  const hemi=new HemisphereLight(0xf2f4fa,0x34363c,Math.PI*.6);hemi.position.set(0,0,1);scene.add(hemi);
  const sun=new DirectionalLight(0xfff8ee,Math.PI*.62),tgt=new Object3D();scene.add(tgt);sun.target=tgt;sun.position.set(-90,220,300);sun.castShadow=true;
  sun.shadow.mapSize.set(1024,1024);sun.shadow.bias=-.002;sun.shadow.normalBias=.6;Object.assign(sun.shadow.camera,{left:-170,right:170,top:170,bottom:-170,near:1,far:900});scene.add(sun);
  const torches=[-PV_PIL,PV_PIL].map(x=>{const p=new PointLight(0xff9a48,0,260,1.2);p.position.set(x,PV_WALL+40,PV_TZ+10);scene.add(p);return p});
  const fires=[-PV_PIL,PV_PIL].map((x,i)=>flameMesh(scene,x,PV_WALL+23,PV_TZ+3,24,'inferno','idle',i*.6));
  /* the real fire in the hall, from the light film; only in the whole picture of it, not for faces, weapons and the line-up */const real=createRealFires(scene,{renderer,camera:()=>cam,target:()=>null}),PV_EYE=farEye(0,0,[1,0,0],[0,-PV_SE,PV_CE]);let realUrls=false;
  const hall=pvHall();scene.add(hall.lit);if(hall.glow)scene.add(hall.glow);
  // banners: cloth in the character's colour with a darker border, a gold crest and a swallowtail, hung from rods
  const cloth=new MeshLambertMaterial({color:0x7a2a2a}),edge=new MeshLambertMaterial({color:0x3a1414}),gold=new MeshLambertMaterial({color:0xd6dbe4}),rod=new MeshLambertMaterial({color:0x6a6e78}),geos=[];
  const box=(w,d,h,m,x,y,z)=>{const g=flipBox(w,d,h);geos.push(g);const o=new Mesh(g,m);o.position.set(x,y,z);o.castShadow=true;o.receiveShadow=true;scene.add(o);deco.push(o);return o},deco=[];
  const BY=PV_WALL+2,BZ=72;for(const bx of [-50,50]){box(42,3,3,rod,bx,BY,BZ+48);box(4,4,4,gold,bx-22,BY,BZ+48);box(4,4,4,gold,bx+22,BY,BZ+48);
    box(32,2,76,edge,bx,BY-1,BZ+8);box(27,2.4,70,cloth,bx,BY-1.4,BZ+10);box(11,2.4,10,cloth,bx-8,BY-1.4,BZ-30);box(11,2.4,10,cloth,bx+8,BY-1.4,BZ-30);
    box(9,2,9,gold,bx,BY-3,BZ+20);box(3.6,2,18,gold,bx,BY-3.2,BZ+20);box(18,2,3.6,gold,bx,BY-3.2,BZ+20)}
  const heroRoot=new Group();scene.add(heroRoot);const heroes=createHeroes(heroRoot),dyn=createDynBlocks(scene),tc=new Color();let banner=-1;
  /* one weapon by itself (weapon below): it is taken out of the hand for the picture and put back. Across the picture x, up z, y towards you */
  const stand=new Group(),SV=new Vector3(),SM=new Matrix4(),TILT=new Matrix4();stand.matrixAutoUpdate=false;scene.add(stand);
  const bare=pl=>{if(hall.lit.visible===pl){hall.lit.visible=!pl;if(hall.glow)hall.glow.visible=!pl;deco.forEach(q=>{q.visible=!pl})}},solid=()=>{const gl=renderer.getContext(),cc=gl.getParameter(gl.COLOR_CLEAR_VALUE);gl.colorMask(false,false,false,true);gl.clearColor(0,0,0,1);gl.clear(gl.COLOR_BUFFER_BIT);gl.colorMask(true,true,true,true);gl.clearColor(cc[0],cc[1],cc[2],cc[3])};
  return{canvas,dropSmooth:()=>heroes.dropSmooth(),/* the films of the real fire (effects3d.js) */fires(u){if(u&&!realUrls){realUrls=true;real.load(u)}},
    /* what h holds, alone and as large as fits, on the colour back, S pixels square (the Weapons tab, ui.js). h.wl: its level; h.own false: not their own weapon.
       undefined: its file is on the way, ask again; null: there is nothing to draw */
    weapon(h,S,back){readNext();if(!armedNow(h))return undefined;if(canvas.width!==S||canvas.height!==S)renderer.setSize(S,S,false);real.update(null,0,PV_EYE);bare(true);torches.forEach((p,i)=>{p.intensity=0;fires[i].visible=false});dyn.update([]);
      let M,L;OWNLIT.now=.2;SHOP.on=true;try{heroes.update([{...h,x:0,y:0,z:PV_DAIS,face:0,still:true}],1,null,true);M=heroes.shown()[0];L=M?inHand(M):[]}finally{OWNLIT.now=1;SHOP.on=false}
      const seen=new Set(),of=G=>M.arms&&(M.arms.pk&&M.arms.pk.G===G?M.arms.pk.u[0]:M.arms.u.find(u=>u.G===G)),sh=L.filter(q=>{let n=0;q.G.traverseVisible(o=>{if(o.isMesh)n++});q.u=of(q.G);if(!n||q.u&&seen.has(q.u.id))return false;if(q.u)seen.add(q.u.id);return true});
      // bare fists have only the glove of their level (GLOVE in levels.js), which is drawn along the hand already
      if(!sh.length&&M&&h.weapon==='fists'&&M.lvG&&M.lvG.length)sh.push({G:M.lvG[0],F:{inv:new Matrix4(),long:false}});if(!sh.length)return null;
      renderer.setRenderTarget(null);renderer.setClearColor(back,1);renderer.clear();heroRoot.visible=false;let drawn=0;const up=q=>q.u&&q.u.F.arm==='L'?1:0;
      for(const q of sh.sort((a,b)=>up(b)-up(a))){const G=q.G,F=q.F||frameOf(q),pa=G.parent,at=pa.children.indexOf(G),as=q.u?q.u.W.F.as:'';
        // a long one slants from below left to above right, a gun points to the right, the rest stands. al: which way its head points; the other two follow, y (its wider side) at a right angle to it
        const a=as==='gun'?.3:F.long||F.bow?Math.PI/4:Math.PI/2,c=Math.cos(a),n=Math.sin(a);let y=F.bow?F.bow:1,x0,x1,z0,z1;const gun=as==='gun'&&F.long!==undefined;if(gun)y=SV.set(0,0,1).applyQuaternion(q.u.turn).transformDirection(F.inv).y<0?-1:1;
        let flat=0,tall=1;const put=()=>{stand.matrix.makeBasis(new Vector3(0,y,0),new Vector3(-n*y,0,c*y),new Vector3(c,0,n)).multiply(F.inv).multiply(SM);if(flat)stand.matrix.premultiply(TILT.makeRotationX(-flat));stand.updateMatrixWorld(true);x0=z0=9e9;x1=z1=-9e9;let bx0=9e9,bx1=-9e9,bz0=9e9,bz1=-9e9,lo=0,hi=0,nl=0,nh=0;const mid=F.u0===undefined?0:(F.u0+F.u1)/2;
          G.traverseVisible(o=>{if(!o.isMesh||o.isInstancedMesh||o.userData.flame)return;const P=o.geometry.attributes.position;for(let i=0;i<P.count;i++){o.getVertexPosition(i,SV).applyMatrix4(o.matrixWorld);if(SV.x<x0)x0=SV.x;if(SV.x>x1)x1=SV.x;if(SV.z<z0)z0=SV.z;if(SV.z>z1)z1=SV.z;
            if(!o.userData.lv){bx0=Math.min(bx0,SV.x);bx1=Math.max(bx1,SV.x);bz0=Math.min(bz0,SV.z);bz1=Math.max(bz1,SV.z);const w=(c*SV.z-n*SV.x);if(c*SV.x+n*SV.z<mid){lo+=w;nl++}else{hi+=w;nh++}}}});tall=bx1>bx0?(bz1-bz0)/(bx1-bx0):1;return nl&&nh?lo/nl-hi/nh:0};
        G.updateMatrix();SM.copy(G.matrix).invert();stand.add(G);
        // what hangs at the near end (a grip, a trigger guard) hangs down
        if(put()>.05&&!F.bow&&!gun&&a<1.5){y=-y;put()}
        // what lies flat on the hand is seen from above: the open book, and the puppet cross while it has no level (a level's rims would cover it)
        if(a>1.5&&(as==='over'&&M.mine||tall<.45&&!h.wl)){flat=.95;put()}
        if(x1>x0){const k=1.84/Math.max(x1-x0,z1-z0,1),R=2000;cam.projectionMatrix.fromArray([k,0,0,-k*(x0+x1)/2, 0,0,k,-k*(z0+z1)/2, 0,-1/R,0,0, 0,0,0,1]).transpose();cam.projectionMatrixInverse.copy(cam.projectionMatrix).invert();renderer.autoClear=false;renderer.clearDepth();renderer.render(scene,cam);renderer.autoClear=true;drawn++}
        pa.add(G);if(at>=0){pa.children.pop();pa.children.splice(at,0,G)}}
      heroRoot.visible=true;solid();return drawn?canvas:null},
    /* h: a hero record as in the game, or a list of them (x,y from the dais centre; z is lifted onto the dais);
       o: {W,H,t,banner:hex,fx:{col,k,burst,core:{col,k}},plain} (core: a charge glowing at the hand; s, cz: pixels a unit and the height in the middle, for a row of people; clear: nothing behind them; plain: no hall, a pale backdrop or the colour back, for checking poses and for the face in the third-person display; face: that face, so no fire in the hands, which would burn in front of it) */
    render(h,o){const W=Math.max(16,o.W|0),H=Math.max(16,o.H|0),t=o.t||0;if(canvas.width!==W||canvas.height!==H)renderer.setSize(W,H,false);
      const s=o.s||Math.min(H/(W>H*1.1?150:132),W/(W>420?170:150));cam.projectionMatrix.fromArray(pvMatrix(o.cz===undefined?62:o.cz,W,H,s)).transpose();cam.projectionMatrixInverse.copy(cam.projectionMatrix).invert();
      if(o.banner!==undefined&&o.banner!==banner){banner=o.banner;cloth.color.setHex(banner);edge.color.copy(tc.setHex(banner).multiplyScalar(.45))}
      const pl=!!o.plain;bare(pl);
      const list=Array.isArray(h)?h:h?[h]:[];
      // here the sun is in front of the face, not behind it as in the game: with all of its own light (HEAD_LIT, VOX_GLOW) skin came out white, not as on the cards
      OWNLIT.now=.2;try{heroes.update(list.map(r=>Object.assign({},r,{x:r.x||0,y:r.y||0,z:PV_DAIS+(r.z||0)})),t,null,list.some(r=>r.pv3))}finally{OWNLIT.now=1}
      // torch flames, embers drifting up, and the ability glow around the dais
      FLU.time.value=t;FLU.R.value.set(1,0,0);FLU.U.value.set(0,-PV_SE,PV_CE);const L=[];torches.forEach((p,i)=>{fires[i].visible=!pl&&FLU.ready;if(pl){p.intensity=0;return}const fl=.8+.2*Math.sin(t*11+i*2.1)*Math.sin(t*7.3+i);p.intensity=Math.PI*2.2*fl;const x=p.position.x;
        if(!FLU.ready)for(let j=0;j<7;j++){const u=(t*1.6+j/7+i*.37)%1;L.push(x+Math.sin(j*2.3+t*5)*2.5*(1-u),PV_WALL+22,PV_TZ+4+u*16,4.5*(1-u)+1,u<.35?0xfff0a0:u<.7?0xffa040:0xd04020,1)}});
      if(!pl)for(let j=0;j<14;j++){const u=(t*.12+j/14)%1,x=Math.sin(j*12.9898)*110,y=-30+Math.cos(j*4.1)*40;L.push(x+Math.sin(t+j)*6,y,10+u*170,1.6*(1-u)+.4,j%3?0xffb060:0xffe0a0,1)}
      const fx=o.fx;if(fx&&fx.k>0){const c=fx.col||0xffd070,k=Math.min(1,fx.k);for(let j=0;j<32;j++){const a=j*Math.PI*2/32+t*(1.5+2*k),r=44+(fx.burst||0)*40;L.push(Math.cos(a)*r,Math.sin(a)*r,PV_DAIS+2+Math.max(0,Math.sin(a*3+t*7))*10*k,(2+2*k)*(1-.6*(fx.burst||0)),j%3?c:0xffffff,1)}
        for(let j=0;j<16;j++){const u=(t*1.4+j/16)%1,a=j*2.4+t*2;L.push(Math.cos(a)*(20+u*14),Math.sin(a)*(20+u*14),PV_DAIS+u*110*k,3*(1-u)+.6,j%2?c:0xffffff,1)}
        // a charge gathering at the hand held out in front (the same 38 units up as in the game), with sparks drawn in
        if(fx.core&&list[0]){const f=list[0].face||0,hx=Math.cos(f)*22,hy=Math.sin(f)*22,hz=PV_DAIS+38,R=3+9*fx.core.k+Math.sin(t*18)*1.2,cc=fx.core.col;
          L.push(hx,hy,hz-R*.3,R*.6,0xffffff,1);L.push(hx,hy,hz-R*.5,R,cc,1);
          for(let j=0;j<8;j++){const v=(t*3+j/8)%1,a=j*2.1+t,d=34*(1-v)+5;L.push(hx+Math.cos(a)*d,hy+Math.sin(a)*d,hz+(1-v)*8*Math.sin(j),1.4+v,cc,1)}}}
      dyn.update(L);{const em=o.real&&realUrls?smoothFires(heroes.shown(),t,null,true):[],on=!!o.real&&(!pl||em.length>0)&&realUrls&&real.ok('medium',true);/* in the line-up only what burns on Ember, who has no other flames */real.update(on&&pl?em:on?torches.map((p,i)=>({id:'t'+i,kind:'medium',x:p.position.x,y:PV_WALL+23,up:PV_TZ+3,high:24,near:.2})).concat(bodyFires(heroes.shown(),t,null,!!o.still)):null,t,PV_EYE,{lite:true});if(on)fires.forEach(f=>{f.visible=false})}
      renderer.setRenderTarget(null);renderer.setClearColor(pl?o.back===undefined?0xb8c4d0:o.back:0x120c08,o.clear?0:1);renderer.clear();
      const off=[];if(o.face)for(const M of heroes.shown())for(const a of [M.armL,M.armR])if(a)a.traverse(q=>{if(q.userData.flame&&q.visible){q.visible=false;off.push(q)}});
      renderer.render(scene,cam);for(const q of off)q.visible=true;
      // a face is copied into other pictures: fully solid, or the outline's mark in the alpha (CHAR, .75) cuts off the reds of its skin
      if(o.face){solid();
        const M=heroes.shown()[0],e=M&&M.head&&M.head.matrixWorld.elements;canvas.head=e?[W/2+s*e[12],H/2+s*(PV_SE*e[13]-PV_CE*(e[14]-(o.cz===undefined?62:o.cz)))]:null}/* where its neck is in the picture, for cutting out the face */
      return canvas},
    dispose(){real.dispose();fires.forEach(f=>f.dispose());heroes.dispose();dyn.dispose();hall.lit.userData.dispose();if(hall.glow)hall.glow.userData.dispose();geos.forEach(g=>g.dispose());[cloth,edge,gold,rod].forEach(m=>m.dispose());renderer.dispose()}};
}
/* for test-three.mjs: build a model and pose it without a scene */
export const VX_POSE_TEST={poseHero,detectiveModel,rigModel,weaponModel,wolfModel,ghostWolfModel,pvHall};
/* Models are kept per kind (detective, wolf, or a rig name) and reused from frame to frame */
/* own: the bodies of the world itself, where the smooth ones (fighter.js) take the place of those heroes; every other picture keeps the block bodies, except for a record that says sm.show (the Warzone lobby) */
export function createHeroes(root,own=false){
  const pool=new Map(),smTop=new Map(),smooth=h=>!!h.sm&&(own||!!h.sm.show)&&!h.fp&&needSmooth(h.sm.id),owner=new Map(),tops=new Map();let n=0,fr=0;
  /* bodies (not weapons, houses or props) are built light in the light voxel view (LITE in joined.js), under a key of their own */
  const isBody=h=>h.kind!=='beast'&&h.kind!=='fence'&&h.kind!=='wpn'&&h.kind!=='house'&&h.kind!=='tower'&&h.kind!=='bunk'&&h.kind!=='prop',keyOf=h=>smooth(h)?'smooth:'+h.sm.id+(h.of?'~g':''):h.kind==='beast'?beastKey(h):(h.key||h.kind||'det')+(LITE.on&&isBody(h)?'~lite':'');
  const build=h=>{LITE.now=LITE.on&&isBody(h);try{return make(h)}finally{LITE.now=false}};
  const make=h=>{if(smooth(h)){const M=smoothBody(h.sm.id);root.add(M.root);return M}const M=h.kind==='fence'?fenceModel(h.stage,h.end):h.kind==='beast'?animalModel(h.beast,lookOf(h.beast,h.v,h.seed)):h.kind==='wpn'?h.key==='wpn:bow'?bowLoot():weaponModel(h.wart):h.kind==='house'?houseModel(h.fac,h.w):h.kind==='tower'?towerModel(h.fac,h.lone!==false):h.kind==='bunk'?barracksModel(h.fac,!!h.fur):h.kind==='prop'?propModel(h.prop,h.cols):h.kind==='form'?formModel():h.kind==='wolf'?wolfModel():h.kind==='gwolf'?ghostWolfModel():h.kind==='boss'?bossModel(h.art):h.kind==='rig'||h.kind==='det'&&HEROES.Detective&&h.spec?rigModel(h.spec||{},h.name||'Detective',h.art):detectiveModel(h.art);M.phase=(n++)*1.7;root.add(M.root);
    // bodies (not weapons, houses or props) are drawn after the scenery, with a gold copy of each part drawn just before
    // them where scenery stands in front (the x-ray); only players show it, and only scenery can set it off
    if(h.kind!=='beast'&&h.kind!=='fence'&&h.kind!=='wpn'&&h.kind!=='house'&&h.kind!=='tower'&&h.kind!=='bunk'&&h.kind!=='prop'){M.chr=true;M.xrs=[];const parts=[];M.root.traverse(o=>{if(o.isMesh&&!o.isInstancedMesh&&!o.userData.nomark&&!o.userData.xr)parts.push(o)});
      for(const o of parts){o.renderOrder=10;if(o.userData.flame)continue;const x=new Mesh(o.geometry,XRAY_MAT);x.renderOrder=5;x.userData.xr=1;x.visible=false;x.frustumCulled=o.frustumCulled;o.add(x);M.xrs.push(x)}}return M};
  const spare=(h,key)=>(pool.get(key)||[]).find(m=>m.used!==fr),make1=(h,key,arr)=>{const M=build(h);M.key=key;arr.push(M);if(M.person)tops.set(key,M.top);else if(M.head&&h.kind==='rig'&&!tops.has(key)){M.root.updateMatrixWorld(true);tops.set(key,new Box3().setFromObject(M.head).max.z)}if(M.boss&&!tops.has(key))tops.set(key,M.top);return M};
  /* far bodies (far.js): a near body nobody is using stands in the pose that is wanted, at the origin and on flat dry ground */
  let built=0;const far=createFar(root,(h,key,an,ph)=>{let M=spare(h,key);if(!M){if(built>=3)return null;built++;M=make1(h,key,pool.get(key)||(pool.set(key,[]),pool.get(key)))}
    owner.delete(M.uid);M.uid=undefined;M.lt=undefined;M.fzT=-7;M.fz=0;M.fzE=0;M.wading=false;poseHero(M,Object.assign({},h,{x:0,y:0,z:0,face:0,anim:an,moving:an!=='idle',ph,still:true,wq:2,hit:0,jump:-1,air:-1,act:undefined,atk:false,blink:false}),-7);M.lt=undefined;return M.root},{body:CHAR_GLOW,head:VOX_GLOW});
  const OWN={body:CHAR_GLOW,head:VOX_GLOW},rail=createFences(root,h=>fenceModel(h.stage,h.end),OWN);
  const feet=h=>(h.z||0)+(GROUND.wet(h.x,h.y)?GROUND.water-(h.sink?12:0):GROUND.stand(h.x,h.y))+jumpZ(h);
  return{
    /* A record with an id keeps its own body from frame to frame (two of one villain would swap bodies, and the pose each is in the middle of).
       lod (third person only): {x,y: the camera's spot; r: heads farther than this have half the blocks; far: bodies farther than this are one piece} */
    update(list,t,lod,pv){fr++;PVW.on=!!(lod||pv);let made=0;const keep=new Map();built=0;far.begin();readNext();rail.begin();list=list.filter(h=>!(h.kind==='fence'&&!h.dn&&!(h.bump<.5)&&rail.draw(h,keyOf(h),fenceAt(h))));rail.end();
      for(const h of list){/* how fine its weapon is (GRID in weapons.js) */const d=lod?Math.hypot(h.x-lod.x,h.y-lod.y):0;h.wq=pv||h.fp?0:LITE.on?2:!lod?1:d<FAR_AT[0]?0:d<FAR_AT[1]?1:2}
      if(lod&&lod.far){const rest=[];for(const h of list){const an=smooth(h)?null:farPose(h);if(!an||Math.hypot(h.x-lod.x,h.y-lod.y)<lod.far||!(far.draw(h,keyOf(h),an,feet(h),h.size||HERO_SIZE)||built>=3&&!owner.has(h.uid)))rest.push(h)}list=rest}
      for(const h of list)if(h.uid){const M=owner.get(h.uid);if(M&&M.key===keyOf(h)&&M.used!==fr){M.used=fr;keep.set(h,M)}}
      for(const h of list){const key=keyOf(h),arr=pool.get(key)||(pool.set(key,[]),pool.get(key));let M=keep.get(h);
        if(!M){M=arr.find(m=>m.used!==fr);if(!M){
            // someone coming near needs a full body: two new ones a frame at most, the others stay in one piece a moment longer
            const an=lod&&lod.far&&built>=2&&!smooth(h)&&farPose(h);if(an&&far.has(h,key)&&far.draw(h,key,an,feet(h),h.size||HERO_SIZE,false))continue;built++;M=make1(h,key,arr)}
          M.used=fr;M.rival=!!(h.foe||h.riv);/* an opponent behind cover stays hidden */if(M.uid!==h.uid||h.uid&&owner.get(h.uid)!==M/* another body of the same hero had the name in between (first person, the smooth bodies) */){if(owner.get(M.uid)===M)owner.delete(M.uid);M.uid=h.uid;M.lt=undefined;if(h.uid)owner.set(h.uid,M)}}
        M.root.visible=true;if(M.smooth){try{const src=h.of&&owner.get(h.of);poseSmooth(M,h,t,src&&src.smooth===M.smooth&&src.used===fr?src:null,!!lod&&Math.hypot(h.x-lod.x,h.y-lod.y)>lod.r);smTop.set(h.key,M.f.top*U1)}catch(e){smoothFail(M.smooth,e);M.root.visible=false}continue}poseHero(M,h,t);if(M.whole||lod&&WHOLE[h.kind]&&(h.kind!=='prop'||String(h.prop).startsWith('chest')))whole(M,!!lod&&!h.inside&&Math.hypot(h.x-lod.x,h.y-lod.y)>WHOLE[h.kind]*(M.whole&&M.whole.on?.94:1),OWN);if(M.vox&&(lod||M.lo)){const far=!!lod&&Math.hypot(h.x-lod.x,h.y-lod.y)>lod.r;M.lo=far;made+=lodHead(M,far,made<2)}}
      far.end();pool.forEach(arr=>{for(const M of arr)if(M.used!==fr)M.root.visible=false})},
    farInfo:()=>far.stats(),
    /* where a point of somebody's weapon was in the last picture (weapons.js) */
    tip:(uid,name)=>{const M=owner.get(uid);return M&&M.used>=fr-1&&M.root.visible?tipOf(M,name)||(M.smooth?smoothTip(M):null):null},
    body:uid=>owner.get(uid),
    /* the near bodies drawn in the last picture */
    shown(){const l=[];pool.forEach(arr=>{for(const M of arr)if(M.used===fr)l.push(M)});return l},
    /* the x-ray (gold through scenery) for players' bodies; on: false turns it off everywhere */
    xray(on){let n=0;pool.forEach(arr=>{for(const M of arr){if(!M.chr)continue;const w=on&&M.used===fr&&!M.abed&&!M.rival&&!!M.uid&&String(M.uid)[0]==='p';if(w)n++;if(M.xron!==w){M.xron=w;for(const x of M.xrs)x.visible=w}}});return n},
    /* how high a body's head reaches, hats and horns included (at size 1), once it has been built */
    top:key=>smTop.get(key)||tops.get(key),
    /* the smooth bodies are switched off: their memory goes back */
    dropSmooth(){for(const [k,arr] of pool)if(k.startsWith('smooth:')){for(const M of arr){if(owner.get(M.uid)===M)owner.delete(M.uid);root.remove(M.root);M.dispose()}pool.delete(k)}smTop.clear()},
    dispose(){far.dispose();rail.dispose();pool.forEach(arr=>arr.forEach(M=>{root.remove(M.root);M.dispose()}))}
  };
}
