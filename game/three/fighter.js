/* The smooth bodies in a match (owner 2026-12-31): three/smooth/smooth-fighter.js is the owner's script as it came and moves the body; this file stands it in the voxel world
   among the block bodies (createHeroes in voxel.js) and, for Classic 2D and Pixel 3D, draws it with a small renderer of its own, beside the riders' (riders.js).
   A record has sm: {id, now} only when src/smooth.js wants the new body (smNow there turns the game's fields into now). Here: how fast it goes and which way, where it stands,
   what it holds, its level's colour, the flash, the shadow double and the outline.
   Until its files are read, and if anything goes wrong, needSmooth says no and the body of before is drawn. */
import {AddEquation,Camera,ColorManagement,CustomBlending,DirectionalLight,DoubleSide,Group,HemisphereLight,LinearSRGBColorSpace,Matrix4,Mesh,MeshLambertMaterial,OneFactor,Plane,Scene,ShaderMaterial,SkinnedMesh,SphereGeometry,SrcAlphaFactor,Vector3,WebGLRenderer,ZeroFactor} from '../vendor/three.module.js';
import {SMOOTH_THREE} from './smooth.js';
import {SmoothFighters} from './smooth/smooth-fighter.js';
import {markChar,setFoe,LITE} from './joined.js';
import {LEVELS,dress} from './levels.js';
import {arm} from './weapons.js';
import {BAKE_LIGHT} from './cards.js';
import {burnsOf} from './smoothfires.js';
import {setWeapon,setOff,setAlpha,darken,footZ,jumpZ,poseDomeFlash,XRAY_MAT} from './voxel.js';

/* U: units a metre at full size. FULL: the size of a hero. LIT: its own light. HIP: how high a block body's seat is over its feet, for which the game's seats are made */
export const U1=40/1.55;// units a metre at size 1
const U=40,FULL=1.55,LIT=.34,HIP=20,AGAIN=60;
let SET=null,GET=null;const AT=new Map();
/* {match: smooth-match.json, bytes(file): a promise of its bytes} */
export function smoothBodies(o){SET=new SmoothFighters(SMOOTH_THREE,{match:o.match,material:skin});GET=o.bytes;AT.clear()}
/* true: this body can be drawn now. The first time it is asked for, its two files are fetched; after a failure again a minute later */
export function needSmooth(id){if(!SET||!SET.match[id])return false;const s=AT.get(id);if(s==='ready')return true;if(s==='loading'||s==='bad'||s&&performance.now()-s<AGAIN*1000)return false;AT.set(id,'loading');const mine=SET;
  mine.load(id,GET).then(M=>{if(SET!==mine)return;for(const k of ['big','small'])ready(M[k].geometry);AT.set(id,'ready')}).catch(e=>{if(SET===mine){AT.set(id,performance.now());console.warn('Smooth body not loaded: '+id,e)}});return false}
/* what comes with the big ultimate of berserk, the golden falcon or the broken sky: fetched once, when that hero first goes berserk. Until it is there the move plays without it */
export function besideSmooth(id){const k='+'+id,s=AT.get(k);if(!SET||!SET.has(id)||!SET.match[id].berserk?.beside||typeof s==='string'||s&&performance.now()-s<AGAIN*1000)return;AT.set(k,'loading');const mine=SET;
  mine.beside(id,GET).then(m=>{if(SET!==mine)return;ready(m.geometry);AT.set(k,'ready')}).catch(e=>{if(SET===mine){AT.set(k,performance.now());console.warn('Not loaded: what comes with '+id,e)}})}
/* it is drawn like the body it belongs to */
function beside(M){const o=M.f.other&&M.f.other.mesh;if(!o||o.userData.done)return;o.userData.done=1;const m=o.material;m.onBeforeCompile=sh=>markChar(m,sh);m.userData.solid=false;m.userData.smoked=1;m.userData.mark={value:1};m.needsUpdate=true;o.renderOrder=10;o.castShadow=!!m.emissive}
export const smoothFail=(id,e)=>{if(AT.get(id)!=='bad')console.warn('Smooth body off: '+id,e);AT.set(id,'bad')};
/* the colours in the points are linear, as in every .glb; the game's shaders take them as they are seen. And the game's cameras see everything mirrored (flipBox in joined.js), so the
   corners of each triangle go round the other way: otherwise only the inside of the body shows */
function ready(g){const ix=g.index;if(!g.attributes.color||g.userData.seen)return;g.userData.seen=1;for(let i=0,I=ix.array;i<I.length;i+=3){const q=I[i+1];I[i+1]=I[i+2];I[i+2]=q}ix.needsUpdate=true;/* color_1: the second form, berserk; its fourth number is no colour */for(const a of [g.attributes.color,g.attributes.color_1]){if(!a)continue;const A=a.array,top=A instanceof Uint16Array?65535:A instanceof Uint8Array?255:1;for(let i=0;i<A.length;i++){if(i%4===3)continue;const v=A[i]/top,s=v<=.0031308?v*12.92:1.055*Math.pow(v,1/2.4)-.055;A[i]=top===1?s:Math.round(s*top)}a.needsUpdate=true}}
function skin(){const m=new MeshLambertMaterial({vertexColors:true});m.userData.solid=false;m.userData.smoked=1;/* setAlpha and darken leave it to look() */
  m.onBeforeCompile=sh=>{markChar(m,sh);sh.fragmentShader=sh.fragmentShader.replace('#include <emissivemap_fragment>','#include <emissivemap_fragment>\n\ttotalEmissiveRadiance+=diffuseColor.rgb*'+LIT+';')};return m}

/* where a block weapon goes: its own axes (x ahead, y to the side, z up the arm) in the axes of the hand. blade: along f.hand; gun: along f.barrel, also for a bow; left: the shield
   on the other arm. The third one is turned round, because the body is mirrored and the weapon must not be */
const V=(x,y,z)=>new Vector3(x,y,z),K1=FULL/U,FIST=V(1,0,-13.8),MOUNT={blade:[V(0,0,1),V(1,0,0),V(0,-1,0)],gun:[V(0,1,0),V(-1,0,0),V(0,0,-1)],left:[V(0,0,1),V(-1,0,0),V(0,1,0)]};
const mount=k=>{const g=new Group(),m=new Matrix4().makeBasis(...MOUNT[k].map(v=>v.clone().multiplyScalar(K1)));m.setPosition(FIST.clone().applyMatrix4(m).negate());g.matrixAutoUpdate=false;g.matrix.copy(m);return g};
const GUNS=new Set(['shoot','bow']);

/* one body. flat: for the pictures of Classic 2D and Pixel 3D */
export function smoothBody(id,flat){const f=SET.make(id,{small:true,mirror:true,hide:flat?/^shard/:undefined}),root=new Group(),tip=new Group(),turn=new Group(),up=new Group();turn.rotation.z=Math.PI/2;up.rotation.x=Math.PI/2;f.root.scale.setScalar(1/K1);
  up.add(f.root);turn.add(up);tip.add(turn);root.add(tip);const M={root,tip,f,smooth:id,flat:!!flat,chr:!flat,xrs:[],mats:new Map(),vmats:[],now:{},hn:0,hitWas:0,armR:mount('blade'),gun:mount('gun'),armL:mount('left')};
  M.blade=M.armR;f.hand.add(M.blade);f.barrel.add(M.gun);if(f.arms[0])f.arms[0].add(M.armL);M.dispose=()=>{if(M.burning){M.burning.burn.dispose();M.burning=null}setWeapon(M,'none',undefined,null);setOff(M,null);if(M.gleam)M.gleam.material.dispose();f.free()};sized(M);return M}
/* after a change of size: shadow, drawing order and the gold copy that shows through scenery */
function sized(M){for(const k in M.f.bodies){const m=M.f.bodies[k].mesh;if(m.userData.done)continue;m.userData.done=1;m.castShadow=true;m.renderOrder=10;m.frustumCulled=!M.flat;M.foe=undefined;if(M.flat)m.material.userData.mark={value:1};
    else{const x=new SkinnedMesh(m.geometry,XRAY_MAT);x.bind(m.skeleton,new Matrix4());x.boundingSphere=m.boundingSphere;x.renderOrder=5;x.userData.xr=1;x.visible=false;m.add(x);M.xrs.push(x);M.xron=undefined}}}
const small=(M,on)=>{if(M.f.small!==on){M.f.small=on;sized(M)}};

/* the game's record into one step of the body */
export function driveSmooth(M,h,t){const s=h.sm,N=M.now,dt=M.lt===undefined?0:Math.max(0,Math.min(.1,t-M.lt)),K=U*(h.size||FULL)/FULL;if(M.lt===undefined){M.vx=M.vy=0;M.px=h.x;M.py=h.y;M.hitWas=h.hit||0}M.lt=t;
  if(dt>0){let dx=h.x-M.px,dy=h.y-M.py;if(dx*dx+dy*dy>200*200)dx=dy=0;const k=1-Math.exp(-dt*14);M.vx+=(dx/dt-M.vx)*k;M.vy+=(dy/dt-M.vy)*k;M.px=h.x;M.py=h.y}
  if((h.hit||0)>M.hitWas+.01)M.hn++;M.hitWas=h.hit||0;for(const k in N)delete N[k];Object.assign(N,s.now);N.hurt=M.hn;const v=Math.hypot(M.vx,M.vy);N.speed=N.moving?v/K:0;N.way=v>6?Math.atan2(M.vy,M.vx)-(h.face||0):0;
  if(N.bare!==undefined||M.bared){M.loose=M.loose||M.f.names.map((n,i)=>/^shard/.test(n)?i:-1).filter(i=>i>=0);M.keep=M.keep||M.f.never;M.bared=!!N.bare;M.f.never=N.bare?M.loose:M.keep}
  M.f.step(dt,N);beside(M)}
function held(M,h){const N=M.now,other=N.hold==='other'&&!!(h.wart||h.weapon==='bow'),gun=GUNS.has(h.mk);if(other){M.armR=gun?M.gun:M.blade;if(M.wpnG&&M.wasGun!==gun)setWeapon(M,'none',undefined,null);M.wasGun=gun}
  setWeapon(M,other?h.weapon:'none',other?h.wc:undefined,other?h.wart:null);setOff(M,other&&h.offArt||null);return other}
function looks(M,h,fade){const l=M.now.hold==='own'&&h.wl>0&&LEVELS[h.wl],f=h.hit>0?Math.min(.9,h.hit*4):0;M.f.look({flash:f,dark:h.shade?.8:0,fade,tint:l?l.r[1]:null,shine:l?.04+.03*h.wl:0});return f}
/* lying: the game's own tipping over (0 to 1), on the back, its middle where it stood */
const lay=(M,h)=>{const k=h.sm.now.lies||0;M.tip.rotation.y=-k*Math.PI/2;M.tip.position.set(k*24,0,k*7)};

/* how high a leap inside a move goes, in metres: a cartwheel, a flip, the shot in the air. The jump of the game itself is lifted by the game. Ember hangs over the ground while Inferno burns: only the picture does */
export function leap(f){const H=f.act&&!f.act.over&&f.info.berserk?.beats?.[f.act.clip];if(H&&H.hover){const s=x=>{x=Math.max(0,Math.min(1,x));return x*x*(3-2*x)},t=f.act.t;return H.hover*s((t-H.burns[0]+.16)/.24)*(1-s((t-H.burns[1]+.1)/.24))}const a=f.act&&!f.act.over?f.act:f.rising?{clip:f.info.getUp,t:f.rising.t}:null,m=a&&f.info.moves[a.clip];if(!m||!m.rise||!m.air||m.air[1]<=a.t||a.t<=m.air[0])return 0;const k=(a.t-m.air[0])/(m.air[1]-m.air[0]);return 4*m.rise*k*(1-k)}
/* the soft light round Selene's ghost in berserk, in Voxel only (owner 2027-01-02): a ball that adds its colour, full where the eye looks through its middle and nothing at its rim, and only its far half, so it stands behind the ghost and never over its face. The eye is
   worked out from the camera's own matrices, so it is right from above and in third person. It comes and goes with the ghost's size */
const GLEAM={col:[.48,.17,1],k:.62,r:1.3,beat:.05};let ball=null;
function gleamMat(){return new ShaderMaterial({uniforms:{uK:{value:0},uS:{value:1}},vertexShader:'varying vec3 vN,vP;varying vec4 vE;void main(){vec4 w=modelMatrix*vec4(position,1.);vP=w.xyz;vN=w.xyz-(modelMatrix*vec4(0.,0.,0.,1.)).xyz;vE=inverse(projectionMatrix*viewMatrix)*vec4(0.,0.,1.,0.);gl_Position=projectionMatrix*viewMatrix*w;}',
  fragmentShader:'uniform float uK,uS;varying vec3 vN,vP;varying vec4 vE;void main(){vec3 d=abs(vE.w)<1e-6?vE.xyz*uS:vE.xyz/vE.w-vP;float a=-dot(normalize(vN),normalize(d));if(a<=0.)discard;gl_FragColor=vec4('+GLEAM.col.join(',')+',a*a*a*uK);}',
  transparent:true,depthWrite:false,side:DoubleSide,blending:CustomBlending,blendEquation:AddEquation,blendSrc:SrcAlphaFactor,blendDst:OneFactor,blendSrcAlpha:ZeroFactor,blendDstAlpha:OneFactor})}
function gleam(M,t,fade){const g=M.f.info.berserk?.ghost,b=g&&M.f.body.bones,on=!!g&&M.f.form>0&&fade===1&&!!b[g.size];if(!on){if(M.gleam)M.gleam.visible=false;return}
  M.root.updateMatrixWorld(true);const w=new Vector3().setFromMatrixColumn(b[g.size].matrixWorld,0).length(),k=Math.min(1,w/(U*M.root.scale.x/FULL));if(!M.gleam){const m=M.gleam=new Mesh(ball=ball||new SphereGeometry(1,20,14),gleamMat());m.renderOrder=11;m.castShadow=false;m.userData.nomark=1;M.root.add(m)}
  const m=M.gleam;m.visible=k>.06;m.position.setFromMatrixPosition(b[g.size].matrixWorld);M.root.worldToLocal(m.position);m.scale.setScalar(GLEAM.r*k*U/FULL*(1+GLEAM.beat*Math.sin(t*4)));m.material.uniforms.uK.value=GLEAM.k*k*M.f.form}
/* the voxel world. from: the body whose afterimage this is; far: draw the small one */
export function poseSmooth(M,h,t,from,far){M.echo=!!from||!!h.of;const fade=h.ghost||((h.blink?.5:1)*(h.stealth?.3:1));small(M,!!(far||from||LITE.on||h.sm.small));
  if(from){M.f.form=from.f.form;M.f.pose.set(from.f.pose);M.f.write();M.now.hold=from.now.hold}else driveSmooth(M,h,t);
  const N=h.sm.now,sz=h.size||FULL,k=sz/FULL,I=M.f.info,seat=N.ride?I.seats.Ride:N.sit?I.seats.Sit:null,water=N.water?(N.moving?I.moves.Swim:I.moves.Tread).water*U*k:12;M.wet=M.wet===undefined||!N.water?water:M.wet+(water-M.wet)*.12;
  M.up=from?from.up||0:leap(M.f)*U*k;M.root.visible=true;M.root.position.set(h.x,h.y,(h.z||0)+M.up+footZ(h,M,t,N.water?M.wet:12)+jumpZ(h)-(h.rise!==undefined&&h.rise<1?(1-h.rise)*60:0)+(seat===null?0:(HIP-seat*U)*k*(N.sit?h.sit>0?h.sit:1:1)));
  M.root.rotation.z=h.face;M.root.scale.setScalar(sz);lay(M,h);M.abed=h.sleep?1:0;
  looks(M,h,fade);if(held(M,h)){arm(M,h,t,XRAY_MAT);if(h.wl>0||M.lvK)dress(M,h,t)}else if(M.lvK)dress(M,{...h,wl:0},t);
  if(h.shade)darken(M);if(M.foe!==!!h.foe||M.foeW!==M.wpnG){M.foe=!!h.foe;M.foeW=M.wpnG;setFoe(M,M.foe)}
  setAlpha(M,fade);poseDomeFlash(M,h,t);gleam(M,t,from?0:fade)}
/* where a shot starts: the point of what is in the hand */
export function smoothTip(M){if(M.now.hold!=='own')return null;return M.f.tip(new Vector3())}

/* The flat styles. draw(key,h,t,{cut}) poses the body of that key and draws it on the canvas, BOX units wide and high with its feet at (BOX.x, BOX.y); cut: nothing under this height; seatAt: how high the seat is */
export const BOX={w:176,h:176,x:88,y:132},WIDE={w:320,h:504,x:160,y:374};// WIDE: with the falcon or the sky, more than five metres across (reach)
export function createSmoothPainter(px=2){ColorManagement.enabled=false;let wide=false,B=BOX;const canvas=document.createElement('canvas');canvas.width=BOX.w*px;canvas.height=BOX.h*px;
  const r=new WebGLRenderer({canvas,alpha:true,antialias:false,premultipliedAlpha:true,preserveDrawingBuffer:true,powerPreference:'low-power',stencil:false});r.outputColorSpace=LinearSRGBColorSpace;r.setPixelRatio(1);r.setSize(BOX.w*px,BOX.h*px,false);r.setClearColor(0,0);
  const scene=new Scene(),cam=new Camera(),plane=new Plane(new Vector3(0,0,1),1e4),hemi=new HemisphereLight(BAKE_LIGHT.sky,BAKE_LIGHT.ground,BAKE_LIGHT.hemi*1.25),sun=new DirectionalLight(0xffffff,BAKE_LIGHT.sun);r.clippingPlanes=[plane];cam.matrixAutoUpdate=false;cam.matrixWorldAutoUpdate=false;sun.position.set(-.5,.9,1.3);scene.add(hemi,sun);
  const R=1000,lens=b=>{const cx=b.w/2-b.x,cy=b.h/2-b.y;cam.projectionMatrix.set(2/b.w,0,0,-2*cx/b.w, 0,-2/b.h,2/b.h,2*cy/b.h, 0,-1/R,-.01/R,0, 0,0,0,1);cam.projectionMatrixInverse.copy(cam.projectionMatrix).invert()};lens(BOX);
  /* the picture is always the top left corner of the canvas, which grows once, when the first wide one is asked for */
  const frame=b=>{if(b===WIDE&&!wide){wide=true;r.setSize(WIDE.w*px,WIDE.h*px,false)}if(B!==b){B=b;lens(b)}if(wide)r.setViewport(0,(WIDE.h-b.h)*px,b.w*px,b.h*px)};
  const pool=new Map();let swept=0,F=null;const at=new Vector3(),was=new Vector3();
  return{canvas,box:()=>B,
    draw(key,h,t,cut=0,seatAt=cut){let M=pool.get(key);if(M&&M.smooth!==h.sm.id){free(M);M=null}if(!M){M=smoothBody(h.sm.id,true);pool.set(key,M)}
      driveSmooth(M,h,t);const N=h.sm.now,I=M.f.info,k=(h.size||FULL)/FULL,seat=N.ride?I.seats.Ride:N.sit?I.seats.Sit:null,water=N.water?(N.moving?I.moves.Swim:I.moves.Tread).water:0;
      M.root.position.set(0,0,N.water?cut-water*U*k:seat===null?leap(M.f)*U*k:seatAt+3-seat*U*k);M.root.rotation.z=h.face||0;M.root.scale.setScalar(h.size||FULL);lay(M,h);looks(M,h,1);held(M,h);if(h.shade)darken(M);
      if(M.wpnG&&M.foeW!==M.wpnG){M.foeW=M.wpnG;M.root.traverse(o=>{if(o.isMesh)(o.material.userData.mark||(o.material.userData.mark={})).value=1})}
      plane.constant=cut>0?-cut:1e4;for(const q of pool.values())q.root.visible=q===M;if(!M.root.parent)scene.add(M.root);M.seen=t;frame(M.f.reach[0]>4?WIDE:BOX);r.render(scene,cam);
      if(t<swept||t-swept>5){swept=t;for(const [n,q] of pool)if(!(t-q.seen<5)){free(q);pool.delete(n)}}return canvas},
    /* what burns on the body of that key (Ember), in the last picture of it: {x,y: the foot in the picture, h, power, back: behind the body, rage}. few: that many wisps in the hair */
    fires(key,t,few=26){const M=pool.get(key);return M&&M.f.fires?burnsOf(M,t,few).map(q=>({x:B.x+q.x,y:B.y+q.y-q.up,h:q.high,power:q.power,back:q.y<-2,rage:M.f.form>.22,n:q.n})):[]},
    /* the head from the front, for the round picture (src/smooth.js): v.up how high over its bone the middle is and v.tall how much is seen, in metres, v.tilt from how far above.
       The picture follows the head slowly, so breathing and flinching show. It uses the whole canvas and a body of its own */
    face(h,t,v){if(F&&F.smooth!==h.sm.id){free(F);F=null}if(!F){F=smoothBody(h.sm.id,true);small(F,false)}const dt=Math.max(0,Math.min(.1,t-(F.lt??t))),first=F.lt===undefined;driveSmooth(F,h,t);frame(BOX);
      F.root.position.set(0,0,0);F.root.rotation.z=h.face;F.root.scale.setScalar(FULL);lay(F,h);looks(F,{...h,hit:0},1);held(F,h);if(!F.root.parent)scene.add(F.root);F.root.updateMatrixWorld(true);at.setFromMatrixPosition(F.f.body.bones.head.matrixWorld);if(first)was.copy(at);else{was.lerp(at,1-Math.exp(-dt*1.6));const far=was.distanceTo(at),most=v.tall*U*.1;if(far>most)was.lerp(at,1-most/far)}/* a hard blow moves it no further than a tenth of the picture */
      const k=2/(v.tall*U),c=Math.cos(v.tilt),s=Math.sin(v.tilt),z=was.z+v.up*U;cam.projectionMatrix.set(k,0,0,-was.x*k, 0,-s*k,c*k,(was.y*s-z*c)*k, 0,-c/R,-s/R,0, 0,0,0,1);cam.projectionMatrixInverse.copy(cam.projectionMatrix).invert();
      for(const q of pool.values())q.root.visible=false;F.root.visible=true;plane.constant=1e4;try{r.render(scene,cam)}finally{F.root.visible=false;lens(B)}return canvas},
    size:()=>pool.size,
    dispose(){for(const M of pool.values())free(M);pool.clear();if(F){free(F);F=null}r.dispose();r.forceContextLoss()}};
  function free(M){scene.remove(M.root);M.dispose()}}
