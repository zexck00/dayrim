/* Dayrim's Pixel 3D world: the entry the game loads (bundled into vendor/three-world.js).
   The camera is an oblique 3/4 projection: the ground maps to the screen exactly as in the 2D game
   (so aiming, hit areas and 2D effects line up), and height rises straight up the screen. */
import {WebGLRenderer,Scene,Camera,Matrix4,Mesh,PlaneGeometry,MeshBasicMaterial,CanvasTexture,NearestFilter,NoColorSpace,
  LinearSRGBColorSpace,ColorManagement,BasicShadowMap,PCFShadowMap,LinearFilter,CustomBlending,AddEquation,SrcAlphaFactor,OneMinusSrcAlphaFactor,ZeroFactor,OneFactor,Color,BoxGeometry,GreaterDepth,Vector3} from '../vendor/three.module.js';
import {createPost} from './post.js';
import {createLighting,MAX_POINT_LIGHTS} from './lighting.js';
import {createBake} from './bake.js';
import {createCards} from './characters.js';
import {VEG_KINDS,CARD} from './vegetation.js';
import {createCardMaker,CARD_U,BAKE_LIGHT} from './cards.js';
import {PLANT_THIN,WXU,VX_FADE,ROOM_THIN,NO_CUT,GROUND,landMaterial,gustStep,gustAt} from './weather.js';
import {buildLand} from './land.js';
import {buildWater} from './water.js';
import {FALLU} from './waterfall.js';
import {vlyOf,vlyMistAt,vlyNear,VLY_CUT} from './rich.js';
import {createSky,skyState,SKY_MYST} from './sky.js';
export {skyState,SKY_MYST,SKY_KEYS} from './sky.js';
/* Phase 12: the colour of a stage's far hills: its darkest leaves with some of its ground, or its ground where nothing grows (sky.js ridges) */
const FAR_LAND=new Map();export const farLand=th=>{let h=FAR_LAND.get(th);if(!h){const f=th.far||{};h={col:'#'+new Color((th.canopy||['#2a5f38'])[0]).lerp(new Color(th.gnd||'#6a6a5a'),.35).getHexString(),back:f.back||null,far:f};FAR_LAND.set(th,h)}return h};
import {createVfx} from './vfx.js';
import {createCombat} from './combat.js';
import {themeFor,STAGE_THEMES} from './stages.js';
import {DAYRIM64,hexToRgb,nearest} from './palette.js';
import {createHeroes,createDynBlocks,isoMatrix,isoDepth,isoInView,BILL_V,ISO_R,ISO_U,camMatrix,camDepth,camInView,CAM_NEAR,LIFE} from './voxel.js';
export {ISO_R,ISO_U,isoProject,isoUnproject,isoScale,isoSpan,isoInView,isoDepth,ISO_TURN,ISO_ELEV,ISO_YAW,HOUSE,TOWER,BARRACKS,LEVELS,houseAt,createPreview,CAM_FOV,CAM_NEAR,camFit,camTilt,camRay,camMatrix,camDepth,camProject,camUnproject,camInView,camCorners,camArea,camSpan} from './voxel.js';
export {CAM_ZONES,CAM_FLY,CAM_SOFT,camZone,camSpring,camShake,camCap,camForeground} from './camera.js';
export {GROUND} from './weather.js';
export {caveZone,FALLS} from './waterfall.js';
export {BOSS_BLOCKS} from './bosses.js';
export {setLooks as setBeastLooks} from './animals.js';
import {camForeground} from './camera.js';
import {LITE} from './joined.js';
import {createRiders} from './riders.js';
import {createFires,FLU,RF,standMove} from './fires.js';
import {LITF,litAt} from './flamelight.js';
import {createRealFires,bodyFires,looseFires,REAL,farEye} from './realfires.js';
import {smoothFires} from './smoothfires.js';
import {createFlight} from './flight.js';
import {createPieces} from './pieces.js';
import {createPerks} from './perks.js';
import {setArsenal,arsenal} from './weapons.js';
export {FLU,standMove};
export {createSmoothShow,SmoothSounds,SMOOTH_THREE,CLAY_THREE,smoothModel} from './smooth.js';
export {huntPath} from './smooth/smooth-fighter.js';
export {smoothBodies,needSmooth,besideSmooth,createSmoothPainter,BOX as SMOOTH_BOX} from './fighter.js';
export {parseRig,createRiderPainter,RIDER_EYE,FP_ARM,SPLIT as RIDER_SPLIT} from './riders.js';
import {Group,MeshLambertMaterial} from '../vendor/three.module.js';
export {DAYRIM64,buildLut,nearest,lutLookup} from './palette.js';
export {STAGE_THEMES,themeFor,THEME_KEYS} from './stages.js';
export {VEG_KINDS,EXTRA_KINDS,TREE_KINDS,scatterExtras} from './vegetation.js';
export {WEATHER} from './vfx.js';
export {idleActs,idleInfo,idleWay,idleFlat,idleProps,LINES as IDLE_LINES} from './idle.js';
/* Palette weights that favour a theme's own colours, so each stage keeps its character after reduction */
export function themeWeights(th){const w=new Array(DAYRIM64.length).fill(1),add=h=>{w[nearest(hexToRgb(h))]=1.15};
  [...th.canopy,...th.shrub,...th.grass,...th.flower,th.trunk,th.gnd,th.glow,th.water.deep,th.water.shallow].forEach(add);return w}

export const DEPTH_R=4000,SHEAR=1;
/* Oblique projection: world (x,y,z) → clip. Exported so the tests can check the 2D mapping. */
export function obliqueMatrix(cx,cy,vw,vh,S=SHEAR,R=DEPTH_R){
  return[2/vw,0,0,-2*cx/vw, 0,-2/vh,2*S/vh,2*cy/vh, 0,-1/R,-.01/R,cy/R, 0,0,0,1];
}
/* Where a world point lands on screen (CSS pixels), given the same view as the 2D game */
export function project(x,y,z,cx,cy,W,H,zoom){return{x:W/2+(x-cx)*zoom,y:H/2+(y-z*SHEAR-cy)*zoom}}

/* Third person sees to the horizon, so what is far is drawn simpler (vegetation.js, voxel.js lowVox): scenery farther than LOD_NEAR from
   the camera and once more past LOD_DIM, small plants thinning out over LOD_THIN, heads farther than LOD_HEAD, whole bodies in one piece past LOD_BODY (far.js), all of it
   farther off as the view zooms in, and sun shadows only within LOD_SHADE of the middle */
const LOD_NEAR=560,LOD_DIM=1400,LOD_THIN=[560,1700],LOD_HEAD=340,LOD_BODY=600,LOD_SHADE=1000,VEG_TURN=.09;
/* GRAPHIC_UP_PLAN Phase 2 (2026-12-17): trees farther than LOD_CARD are flat cards (cards.js). The levels together, for the checks:
   full shapes to near, simple to dim, simpler to card, cards to the edge of the view. BUDGET: what one third-person frame of scenery may
   cost at most (test-three.mjs checks a stage packed with plants against it; the FPS meter shows the whole frame's own count) */
const LOD_CARD=1900;
// Phase 9: kinds the third-person grass field (grass.js) draws instead, so the scatter leaves them out there
const GRASS_SKIP=new Set(['bankgrass','grass']);
export const LOD={near:LOD_NEAR,dim:LOD_DIM,card:LOD_CARD,thin:LOD_THIN,shade:LOD_SHADE,turn:VEG_TURN};
// calls, tris: the whole frame (shadows, bodies, water and sky too), a first figure, not yet measured in a browser; scenery: the plants and land alone,
// set 2026-12-17 from a packed test stage (at most 156 draws and 1.1 million triangles on any theme) with room for the later phases
export const BUDGET={calls:420,tris:3.2e6,scenery:{calls:220,tris:1.6e6}};
export function createWorld(canvas){
  let crownIn=-1;
  ColorManagement.enabled=false;
  const renderer=new WebGLRenderer({canvas,antialias:false,alpha:false,powerPreference:'high-performance',stencil:false});
  renderer.outputColorSpace=LinearSRGBColorSpace;renderer.setPixelRatio(1);
  renderer.shadowMap.enabled=true;renderer.shadowMap.type=BasicShadowMap;
  const scene=new Scene(),cam=new Camera();cam.matrixAutoUpdate=false;cam.matrixWorldAutoUpdate=false;
  const cardMk=createCardMaker(renderer);CARD.make=(b,n)=>cardMk.make(b,n);const drawn={calls:0,tris:0};
  const fires=createFires(scene),real=createRealFires(scene,{renderer,camera:()=>cam,target:()=>post.rt}),flight=createFlight(scene),pieces=createPieces(scene),perks=createPerks(scene),post=createPost(renderer),bake=createBake(renderer),light=createLighting(scene),cards=createCards(scene),vfx=createVfx(scene),combat=createCombat(scene,vfx),sky=createSky(scene);let lastT=null,lowN=0;
  // ground decals (the 2D layer drawn under actors): a plane over the view, just above the ground
  const underCanvas=document.createElement('canvas');underCanvas.width=underCanvas.height=4;
  const underTex=new CanvasTexture(underCanvas);underTex.minFilter=underTex.magFilter=NearestFilter;underTex.colorSpace=NoColorSpace;underTex.flipY=false;underTex.generateMipmaps=false;
  const UN=56,underGeo=new PlaneGeometry(1,1,UN,UN);let underUp=false;{const ix=underGeo.index.array;for(let i=0;i<ix.length;i+=3){const t=ix[i+1];ix[i+1]=ix[i+2];ix[i+2]=t}}
  const underMat=new MeshBasicMaterial({map:underTex,transparent:true,depthWrite:false,blending:CustomBlending,blendEquation:AddEquation,
    blendSrc:SrcAlphaFactor,blendDst:OneMinusSrcAlphaFactor,blendSrcAlpha:ZeroFactor,blendDstAlpha:OneFactor});
  const underSize=[0,0],under=new Mesh(underGeo,underMat);under.frustumCulled=false;under.renderOrder=1;scene.add(under);
  let vegAt=null,water=null,theme=STAGE_THEMES[0],lastSt=null,vox=null,voxOn=false,voxLight=false;
  // voxel preview: block stage built on demand, block heroes
  const heroRoot=new Group();scene.add(heroRoot);const heroes=createHeroes(heroRoot,true),dyn=createDynBlocks(heroRoot),riders=createRiders(heroRoot);
  // foreground clumps (follow camera only, A3): branches in forests, tall grass elsewhere, standing just below the bottom edge
  const wetSeen=new Map(),splashAt=new Map(),wSky=new Color(),wSun=new Color(),skyHor=new Color(),wSkyL=new Color();let skyUp=false;
  const fg=new Group();scene.add(fg);const fgBox=new BoxGeometry(1,1,1),fgLeaf=new MeshLambertMaterial({color:0x1a2a18,side:2}),fgLeaf2=new MeshLambertMaterial({color:0x22341e,side:2}),fgLeaf3=new MeshLambertMaterial({color:0x2a4024,side:2}),fgGrass=new MeshLambertMaterial({color:0x3a5a2a,side:2}),fgGrass2=new MeshLambertMaterial({color:0x4a6a32,side:2}),fgStem=new MeshLambertMaterial({color:0x1c1610,side:2}),fgSlots=[];
  for(let i=0;i<6;i++){const g=new Group(),br=new Group(),gr=new Group(),bx=(m,x,y,z,w,d,h,p)=>{const o=new Mesh(fgBox,m);o.position.set(x,y,z);o.scale.set(w,d,h);o.frustumCulled=false;p.add(o)};
    // a branch: a trunk that stretches to the height, and a crown of leaf blocks that keeps its size
    const trunk=new Mesh(fgBox,fgStem),crown=new Group();trunk.frustumCulled=false;trunk.scale.set(.1,.1,1);br.add(trunk,crown);
    // lit like the land, so it darkens at night; many small leaf blocks in a dome rather than a few big slabs (2026-12-08)
    for(let k=0;k<26;k++){const a=k*2.39+i,r=.44*Math.sqrt((k+.5)/26),j=((k*7+i*3)%5)/5;bx([fgLeaf,fgLeaf2,fgLeaf3][(k+i)%3],Math.cos(a)*r,Math.sin(a)*r,.12*(1-r/.44)-.06+.08*j,.1+.07*j,.1+.07*((k*3+i)%4)/4,.07+.04*((k+i)%3)/2,crown)}
    for(let k=0;k<14;k++){const a=k*2.4+i,r=.1+.4*((k*37+i*11)%10)/10,ht=.45+.55*((k*13+i)%7)/7,o=new Mesh(fgBox,k%3?fgGrass:fgGrass2);o.position.set(Math.cos(a)*r,Math.sin(a)*r,ht/2);o.scale.set(.035,.035,ht);o.rotation.set(Math.sin(a)*.3,Math.cos(a)*.3,0);o.frustumCulled=false;gr.add(o)}
    g.add(br,gr);g.visible=false;fg.add(g);fgSlots.push({g,br,gr,trunk,crown})}
  // lit like the trees behind them: darker when wet, and snow on any face that looks up (2026-12-08)
  for(const m of [fgLeaf,fgLeaf2,fgLeaf3,fgGrass,fgGrass2])landMaterial(m);
  const fgTint=th=>{const d=(h,k)=>tc.set(h).multiplyScalar(k).getHex();const L=th.canopy||['#2a4a2a'];fgLeaf.color.setHex(d(L[0],.62));fgLeaf2.color.setHex(d(L[1]||L[0],.72));fgLeaf3.color.setHex(d(L[2]||L[0],.8));fgStem.color.setHex(d(th.trunk||'#3a2a1a',.7));fgGrass.color.setHex(d((th.grass&&th.grass[0])||'#4a7a3a',.7));fgGrass2.color.setHex(d((th.grass&&th.grass[1])||'#5a8a42',.8))};
  // the rounded landscape (land.js), built for the view that shows it: voxel, or Pixel 3D with lower hills
  const showVox=()=>{if(vox&&(!!vox.userData.light!==voxLight||vox.userData.pixel===voxOn)){scene.remove(vox);vox.userData.dispose();vox=null}if(!vox&&lastSt){vox=buildLand(lastSt,theme,voxLight,!voxOn);vegAt=null;bake.forget();scene.add(vox)}heroRoot.visible=voxOn};const M=new Matrix4(),clear=new Color(),tc=new Color(),tc2=new Color();
  const mixHex=(a,b,k)=>'#'+tc.set(a).lerp(tc2.set(b),k).getHexString();
  /* Light and air for the voxel view (A4): fog, depth of field, light shafts, a grade for the weather and the hour, and a
     small glow. f.cut lists what the speed check has turned off; light voxel (phones) keeps fog and the grade only. */
  let NV=null,sky0=null,near=null;const MID_SKIP=new Set([...GRASS_SKIP,'shrub','fernbed','fern','vlog','stump']);
  const sayS=f=>sky0||(sky0=skyState(f.hour===undefined?12:f.hour,f.night||0,f.wx||{},SKY_MYST.has(theme.n)?1:0,theme.glow||'#c080ff',farLand(theme),NV&&!voxLight?NV.air:null));
  const DEG=Math.PI/180,AIR_FOREST=new Set(['oak','pine','maple','willow','cypress','dead']);
  function air(C,f,u,S){const on=!!C,cut=f.cut||{},wx=f.wx||{},night=f.night||0,hr=f.hour===undefined?12:f.hour,rain=wx.rain||0,snow=wx.snow||0,gloom=wx.gloom||0,lt=!!voxLight,tp=on&&S?(C.tp||0):0;
    if(C)u.cam.value.set(C.persp?1:0,C.near||CAM_NEAR,C.far||4000,C.focus||C.Dw||0);u.depthR.value=DEPTH_R;
    // fog: thicker in rain, snow and gloom, a little at night, and mist on Stage 8
    let amt=on&&!cut.fog?Math.min(.72,.16+.28*rain+.2*snow+.14*gloom+.03*night+(f.stage===8?.24:0)):0,fy=260,fz=1400;
    if(amt||tp){tc.set(theme.sky).lerp(tc2.set('#8e99a8'),Math.min(1,rain+gloom*.6)).lerp(tc2.set('#e8eef6'),snow*.5).lerp(tc2.set('#33405a'),night*.6);
      // third person sees the horizon: the far land fades into the sky's own horizon colour, sooner in rain, snow and mist
      if(tp){const wf=Math.min(1,rain+snow*.7+gloom*.6+(f.stage===8?.5:0));tc.lerp(S.horN||S.hor,tp);amt+=(1-amt)*tp;fy+=(380-250*wf-fy)*tp;const far=C.maxW||2600;fz+=(Math.max(300,far-(C.focus||0)-150-1100*wf*Math.min(1,far/2600))/* a phone's nearer horizon leaves less room for the fog */-fz)*tp}
      u.fogCol.value.set(tc.r,tc.g,tc.b)}
    if(tp){u.invM.value.copy(cam.projectionMatrixInverse);const fl=(S.flash||0)*.35;u.skHor.value.set(S.hor.r+.6*fl,S.hor.g+.65*fl,S.hor.b+.8*fl);/* lightning, as the sky has it */{const r=S.ridge||S.hor,g=(a,b)=>Array.isArray(r)?r[a]:r[b];u.skRdg.value.set(g(0,'r'),g(1,'g'),g(2,'b'))}u.skSun.value.copy(S.sun);u.skCol.value.set(S.sunCol.r,S.sunCol.g,S.sunCol.b);u.skK.value.set(S.warm,S.sunK*(1-S.night),tp,S.night)}else u.skK.value.z=0;
    // the new land's air: the sky's own colours in the far land, blue haze, mist on the river
    {const own=NV&&!voxLight&&NV.air.own?1:0,A=tp&&(S.air||own)?S:null;u.skA.value.z=0;u.vlHaze.value=0;u.mist.value.x=0;if(A){const a=NV.air,k=tp>.5?1:0,m=cut.vmist?0:vlyMistAt(hr,wx,a.mist[3],a.mist[4])*tp;if(A.air)u.skA.value.set(...A.air);u.vlHaze.value=a.land*k*(1+.8*night);u.vT.value=f.time||0;
      if(m>.01&&near){u.mist.value.set(a.mist[0]*m,a.mist[1],a.mist[2],GROUND.water);const h=A.horN||A.hor,w=.55*A.warm,l=(1-.25*night);u.vCol.value.set((h.r*.8+.14+.10*w)*l,(h.g*.8+.14+.01*w)*l,(h.b*.8+.14)*l);if(a.veil){const c=u.vCol.value,q=(c.x+c.y+c.z)/3;tc.set(a.veil[0]);const s=q*3/Math.max(.05,tc.r+tc.g+tc.b),e=a.veil[1];c.set(c.x+(tc.r*s-c.x)*e,c.y+(tc.g*s-c.y)*e,c.z+(tc.b*s-c.z)*e)}}}}
    u.fog.value.set(amt,fy,fz,0);
    // depth of field: a tilt-shift blur, sharp round the hero (off on light voxel); third person keeps more of the land sharp
    u.dof.value.set(on&&!lt&&!cut.dof?1:0,180+240*tp,320+880*tp,3*(f.rw||f.W)/f.W);
    // light shafts: by day on forest and ruin stages, less under cloud
    const day=S&&S.air?S.sunK>.05&&night<.6:hr>=7&&hr<17.5&&night<.2,sh=on&&!lt&&!cut.shafts&&day&&AIR_FOREST.has(theme.tree)?.075*(1-Math.min(1,gloom+rain*.8)):0;
    if(sh>0&&f.sun&&C){const d=f.sun.dir,L=Math.hypot(d[0],d[1])||1,a=-d[0]/L,b=-d[1]/L,x=a*C.R[0]+b*C.R[1],y=a*C.U[0]+b*C.U[1],l=Math.hypot(x,y)||1;u.shaft.value.set(sh,x/l,y/l,f.time||0)}else u.shaft.value.x=0;
    tc.set(theme.sun);u.shaftCol.value.set(tc.r,tc.g*.96,tc.b*.84);
    // grade: rain cooler, sunset and dawn warmer, night bluer
    const dusk=Math.max(0,1-Math.abs(hr-18.2)/1.3),dawn=Math.max(0,1-Math.abs(hr-6)/1.1),g=[1,1,1];
    const mul=(r,gg,b,k)=>{g[0]*=1+(r-1)*k;g[1]*=1+(gg-1)*k;g[2]*=1+(b-1)*k};
    if(on){mul(.95,.99,1.06,Math.min(1,rain+gloom*.5));mul(.99,1.01,1.05,snow*.6);mul(1.07,.98,.89,dusk);mul(1.04,.98,.95,dawn);mul(.96,.99,1.05,night)}
    u.grade2.value.set(g[0],g[1],g[2]);u.lift2.value.set(0,0,on?.006*night:0);
    u.bloom.value=on&&!lt&&!cut.dof?.6:0;const fx=!lt&&f.fx||null;u.ray.value=fx?1:0;
    if(fx){const b=v=>v?1:0,hm=bake.ready&&bake.of===vox;u.fxA.value.set(b(fx.ao),b(fx.detail),b(fx.sky),b(fx.lampShadow));u.fxB.value.set(b(fx.reflect),b(fx.wet),b(fx.rim),b(fx.glint));u.fxC.value.set(b(fx.lights),b(fx.bounce),b(fx.beams),b(fx.full));
      u.invM.value.copy(cam.projectionMatrixInverse);u.hmOn.value=hm?1:0;if(hm){u.hmT.value=bake.hm;u.sunT.value=bake.sun;u.hmBox.value.copy(bake.box);u.hmZ.value.copy(bake.zr)}
      tc.set(theme.sun);u.sunCol.value.set(tc.r,tc.g,tc.b);u.wetAmt.value=Math.min(1,wx.wet===undefined?rain:wx.wet);u.fxTime.value=f.time||0;u.fxDbg.value=f.fxDbg||0;
      if(f.hero)u.heroW.value.set(f.hero.x,f.hero.y,GROUND.z(f.hero.x,f.hero.y)+34+(f.hero.z||0));else u.heroW.value.set(-1e6,-1e6,0)}
    if(fx&&f.sun){const R=C?C.R:ISO_R,U=C?C.U:ISO_U,d=f.sun.dir,x=d[0]*R[0]+d[1]*R[1]+d[2]*(R[2]||0),y=d[0]*U[0]+d[1]*U[1]+d[2]*(U[2]||0),l=Math.hypot(x,y)||1;u.raySun.value.set(x/l,y/l,Math.max(0,1-night));}}
  /* the owner's real fires (realfires.js): f.real (null: the switch is off) and the fires of the places (RF in fires.js), once the buildings stand as they do in this picture.
     The eye from above: far away on the side the picture looks from */
  /* the light films of the real fire: on every phone, also with High graphics, and where the picture is made lighter for speed */const lite=f=>!!f.low||voxLight||!!f.touch;
  let hall=0,loose=[];const RV=new Vector3(),burn=(f,C)=>{/* in a lit room with pale walls a flame is drawn as by day */const inn=(f.heroes||[]).some(h=>h.inside&&(h.kind==='house'||h.kind==='tower'||h.kind==='bunk'));hall+=((inn?1:0)-hall)*.12;const tp=C&&C.tp>.5,R=C?C.R0:ISO_R,U=C?C.V:BILL_V,L=(f.real||[]).slice(),lean=f.reduced?0:Math.min(.22,((f.wx||{}).wind||0)*.22),W=WXU.wdir.value;
    for(const o of RF.L){const lamp=o.kind==='lamp',kind=lamp?'small':o.kind||'medium';L.push({id:o.id,kind,x:o.x,y:o.y,up:o.z,high:o.high*(lamp?REAL.low:1),colour:lamp&&o.colour==='shadow'?REAL.grey:o.colour,power:o.power,wide:kind==='small'?REAL.stout[lamp?(lite(f)?'phone':'lamp'):'candle']:1,near:.2,leanX:o.wind?W.x*lean:0,leanY:o.wind?W.y*lean:0})}
    for(const m of RF.B){let on=true;for(let o=m.parent;o;o=o.parent)if(!o.visible){on=false;break}if(!on)continue;m.updateWorldMatrix(true,false);m.userData.list.forEach(([x,y,z,h,c],i)=>{RV.set(x,y,z).applyMatrix4(m.matrixWorld);L.push({id:m.id+':'+i,kind:m.userData.real===false?'small':h>REAL.bowl.over&&real.ok(REAL.bowl.kind,lite(f))?REAL.bowl.kind:'medium',x:RV.x,y:RV.y,up:RV.z,high:h,colour:c,wide:m.userData.real===false?REAL.stout.candle:1,near:.2})})}
    if(RF.on)L.unshift(...bodyFires(heroes.shown(),f.time||0,f.hero?[f.hero.x,f.hero.y]:null,!!f.reduced));if(f.real)L.unshift(...smoothFires(heroes.shown(),f.time||0,f.hero?[f.hero.x,f.hero.y]:null,lite(f)));{const c=heroRoot.children.find(c=>c.name==='clay-cast');if(c&&c.userData.fires)L.unshift(...c.userData.fires(f.time||0,!!f.real&&real.ok('aura',lite(f))))}L.unshift(...loose);RF.on=RF.small=false;real.update(f.real?L:null,f.time||0,C&&C.E?C.E:farEye(f.cx,f.cy,R,U),{lite:lite(f),night:(f.night||0)*(1-.8*hall),near:tp?C.E:null})};
  return{
    underCanvas,underCtx:underCanvas.getContext('2d'),overCanvas:post.overCanvas,overCtx:post.overCtx,post,vegKinds:VEG_KINDS,
    /* stage: {map,ground,isle,bld,deckEW,MW,MH,T,chunks (the 2D ground art),edge,stage,story,ci,props,avoid} */
    setStage(st){
      for(const o of [water,vox])if(o){scene.remove(o);o.userData.dispose()}vox=null;lastSt=st;
      theme=st.story?STAGE_THEMES[[0,2,5][st.ci||0]||0]:themeFor(st.stage);
      clear.set(st.edge);
      water=buildWater(st,theme,1.2);if(water)scene.add(water);else water=null;
      NV=vlyOf(st,theme);if(near){near.dispose();near=null}if(NV){near=vlyNear(st,NV.air.wide);post.uniforms.mistT.value=near;post.uniforms.mistS.value.set(near.userData.w,near.userData.h);const g=new Color(theme.gnd).lerp(new Color(NV.moss),.55);NV.greenL=[g.r,g.g,g.b]}else post.uniforms.mistT.value=null;
      vfx.setWeather(theme.weather);flight.clear();fires.set(st);pieces.set(st);
      const u=post.uniforms;u.grade.value.set(...theme.grade);u.lift.value.set(...theme.lift);u.sat.value=theme.sat;u.ink.value.set(...tc.set(theme.ink).toArray());
      post.setLut(themeWeights(theme));fgTint(theme);showVox();
      return theme;
    },
    theme:()=>theme,
    /* light: the phone landscape (fewer, simpler pieces); changing it rebuilds the stage */
    setVoxel(on,light){voxOn=!!on;if(light!==undefined)voxLight=!!light;LITE.on=voxOn&&voxLight;showVox();return voxOn},
    /* HD (GRAPHIC_UP_PLAN Phase 1): the HD setting picks the shadow type for every view, smoothed (PCF) when on, so moving between
       views never recompiles the materials (Three drops a compiled shader once nothing uses it); a change of setting recompiles once */
    setHD(on){const t=on?PCFShadowMap:BasicShadowMap;if(renderer.shadowMap.type!==t){renderer.shadowMap.type=t;renderer.shadowMap.needsUpdate=true}return !!on},
    voxInfo:()=>({on:voxOn,light:voxLight,blocks:vox?vox.userData.blocks:0,...(vox?vox.userData.info():{})}),
    voxTop:key=>heroes.top(key),
    /* relax mode's riders (riders.js): the three .glb files once, then f.riders each voxel frame */
    riders:bufs=>{riders.set(bufs);return riders.ready()},
    /* the clay cast of explore mode (three/clay-cast.js) stands among the bodies; null takes it away */
    cast:o=>{if(o)heroRoot.add(o);else for(const c of heroRoot.children.filter(c=>c.name==='clay-cast'))heroRoot.remove(c)},
    /* the owner's flames and lamp posts (fires.js): where their files are; told once per layer */
    fires:a=>{fires.load(a);real.load(a.real)},realWant:(k,l)=>real.want(k,l),realOk:k=>real.ok(k),realInfo:()=>real.info(),realLook:()=>REAL,fireInfo:()=>fires.info(),flightInfo:()=>flight.info(),
    /* the owner's furniture, plants, rocks and insects (pieces.js): where their files are, told once per layer; roomReady: those of the house are all there */
    /* the owner's weapons (weapons.js): where their files are and whose they are; tip: where a point of somebody's weapon was in the last picture */
    arsenal:a=>setArsenal(a),arsenalInfo:()=>arsenal(),tip:(uid,name)=>heroes.tip(uid,name),body:uid=>heroes.body(uid),dropSmooth:()=>heroes.dropSmooth(),
    perks:a=>perks.load(a),perkInfo:()=>perks.info(),
    pieces:a=>pieces.load(a),pieceInfo:()=>pieces.info(),roomReady:()=>pieces.room(),/* one of them is there to be used as a form (f.forms: a tree, bees) */pieceReady:id=>pieces.has(id),
    debug:()=>({scene,vox,light,heroRoot,renderer,pieces}),
    /* f: {W,H,iw,ih,cx,cy,vw,vh,sun,amb,lights,tint,cardLight,cards:[{canvas,q,footY,dynamic}]} */
    frame(f){
      const iso=!!(f.iso&&voxOn&&vox);
      /* a phone's light picture (f.low): the last pass, the dearest one, runs once for each dot of the picture and not of the screen; the browser enlarges it
         (page.html .fx3, in hard squares as the pass did), so it looks the same (2026-12-31). HD smooths the edges in that pass, so it keeps the screen's dots */
      const fit=f.low&&!(f.hd&&iso&&f.cam&&f.cam.tp>.5),full=[Math.round(f.W*f.dpr),Math.round(f.H*f.dpr)],dots=iso?[f.rw,f.rh]:[f.iw,f.ih],[sw,sh]=fit&&dots[0]*dots[1]<full[0]*full[1]?dots:full;
      if(canvas.width!==sw||canvas.height!==sh)renderer.setSize(sw,sh,false);post.size(iso?f.rw:f.iw,iso?f.rh:f.ih);
      // HD in third person: smooth reads and edges (post.js), soft sun shadows, smooth ground marks, a thin faint outline
      const hd=!!(f.hd&&iso&&f.cam&&f.cam.tp>.5);post.hd(hd);light.sun.shadow.radius=hd&&renderer.shadowMap.type===PCFShadowMap?2.5:1;
      {const uf=hd?LinearFilter:NearestFilter;if(underTex.magFilter!==uf)underTex.minFilter=underTex.magFilter=uf}
      // the game may resize the ground layer itself (the voxel view does, in w3Begin), so the texture is rebuilt whenever
      // its size differs from the one last uploaded; otherwise the old picture (the haven, rings) stays stuck to the camera
      if(underCanvas.width!==f.iw||underCanvas.height!==f.ih){underCanvas.width=f.iw;underCanvas.height=f.ih}
      if(underCanvas.width!==underSize[0]||underCanvas.height!==underSize[1]){underSize[0]=underCanvas.width;underSize[1]=underCanvas.height;underTex.dispose()}
      const C=iso?f.cam:null;M.set(...(C?camMatrix(C,DEPTH_R):iso?isoMatrix(f.cx,f.cy,f.W,f.H,f.s,DEPTH_R):obliqueMatrix(f.cx,f.cy,f.vw,f.vh)));cam.projectionMatrix.copy(M);cam.projectionMatrixInverse.copy(M).invert();
      // combat glows and weather move first; their flashes join the point lights below
      const dt=lastT===null?0:Math.min(.1,Math.max(0,(f.time||0)-lastT));lastT=f.time||0;
      const fight=combat.update(dt,f);vfx.update(dt,f);
      // the stage colours the sun and sky; glowing scenery near the view joins the point lights
      const glows=(vox&&vox.userData.glows||[]).filter(g=>Math.abs(g.x-f.cx)<f.vw*.7&&Math.abs(g.y-f.cy)<f.vh*.7).map(g=>({x:g.x,y:g.y,z:g.z,col:g.col,r:120,i:.25+.5*(f.night||0)}));
      /* the new land (Z-354): what it draws now. The phones' light picture takes only the light from the sky */
      const cut=f.cut||{},NL=iso&&NV?NV:null,rich=NL&&!voxLight&&C&&C.persp&&C.tp>0?NL:null;sky0=null;VLY_CUT.value.set(cut.vnets?0:Math.max(0,1-(f.night||0))*(1-((f.wx||{}).gloom||0)*.8),cut.vgrain?0:1);post.bright(!!(rich&&rich.air.glow&&!cut.vmist));
      /* whoever is in a castle, a tower or the barracks is lit by its flames too (flamelight.js): one lamp that stands for them, in place of the even ones (hall) */
      LITF.still.value=f.reduced?0:1;LITF.dark.value=f.night||0;let hallL=f.lights;if(iso&&f.hero){let L=null;for(const u of LITF.now)if(!L)L=litAt(u,f.hero.x,f.hero.y,f.hero.z+30);if(L)hallL=f.lights.filter(l=>!l.hall).concat({x:L.x,y:L.y,z:L.z,col:L.col,r:300,soft:1,i:Math.min(.6,L.s*.3)})}LITF.now.length=0;
      const lsAll=light.update({round:NL?{S:sayS(f),green:NL.greenL,grey:NL.air.grey,sun:NL.air.sun}:null,cx:f.cx,cy:f.cy,vw:f.vw,vh:f.vh,half:C&&C.tp>.5?LOD_SHADE:0,sun:{dir:f.sun.dir,col:mixHex(f.sun.col,theme.sun,.35),i:f.sun.i},amb:{sky:mixHex(f.amb.sky,theme.sky,.25),ground:mixHex(f.amb.ground,theme.gnd,.5),i:f.amb.i},lights:hallL.concat(glows,fight)});
      // far cards: where the camera stands, and the light now against the light their pictures were made in
      {if(C&&C.tp>.5)CARD_U.eye.value.set(C.E[0],C.E[1],C.E[2]);const H={color:light.amb,intensity:1},Sn=light.sun,k=1/(BAKE_LIGHT.hemi*.8+BAKE_LIGHT.sun*.45),q=(a,b)=>(a*H.intensity*.8+b*Sn.intensity*.45)*k;
        CARD_U.light.value.set(q(H.color.r,Sn.color.r),q(H.color.g,Sn.color.g),q(H.color.b,Sn.color.b))}
      /* Voxel: Enhanced (D-69): sharper sun shadows, the stage bake (sky shade, light shadows, beams) and the effects pass.
         Standard keeps the 1024 hard shadow map and never bakes. */
      // sharper shadows come from a larger map only: changing the filter would recompile every material at once, a long stall on Direct3D
      {const fx=iso&&!voxLight&&f.fx||null,big=fx&&(fx.shadowHi||fx.shadowMax);light.shadowRes(f.low?512:fx&&fx.shadowMax?4096:big||hd?2048:1024);{const sm=renderer.shadowMap,odd=lowN=f.low?lowN+1&1:0;sm.autoUpdate=!f.low;/* phones: every second frame */if(f.low&&odd)sm.needsUpdate=true}
        if(fx&&vox&&lastSt&&(fx.sky||fx.lampShadow||fx.beams)){if(bake.of!==vox){bake.build(vox,lastSt.MW*lastSt.T,lastSt.MH*lastSt.T);vegAt=null}if(fx.beams||f.fxDbg===4)bake.sunTo(f.sun.dir)}
        const pass=!!fx&&(fx.ao||fx.detail||fx.sky||fx.lampShadow||fx.lights||fx.bounce);
        post.fx(pass,!!(fx&&fx.full),fx&&fx.lights?lsAll.slice(MAX_POINT_LIGHTS,MAX_POINT_LIGHTS+24):null,fx&&fx.lampShadow?lsAll.slice(0,4):null,bake.ready&&bake.of===vox?bake.sky:null)}
      {const P=iso&&f.push||[],U=WXU.push.value;for(let i=0;i<16;i++){const q=P[i];if(q)U[i].set(q[0],q[1],q[2],q[3]);else U[i].w=0}}
      const wx=f.wx||{};WXU.time.value=f.time||0;WXU.snow.value=wx.snow||0;WXU.wet.value=wx.wet||0;WXU.rain.value=wx.rain||0;WXU.wind.value=f.reduced?.1:wx.wind===undefined?.3:wx.wind;
      // the wind blows toward the left of the screen when dir is 1 (src/weather.js), so plants bend the way the rain falls
      {const d=wx.dir===undefined?1:wx.dir,h=Math.SQRT1_2;if(iso)WXU.wdir.value.set(-h*d,h*d);else WXU.wdir.value.set(-d,0);gustStep(WXU.time.value)}
      // the clear water reflects the sky (the horizon's colour where the sky is drawn, last frame's) and glints in the sun (water.js)
      if(water){const dl=f.dayLight===undefined?1:f.dayLight,Cw=iso?f.cam:null;if(!skyUp)wSky.set(theme.sky).multiplyScalar(.35+.65*dl);else wSky.copy(skyHor);
        wSun.set(f.sun&&f.sun.col||'#fff6e4').multiplyScalar(f.sun?Math.min(1.3,(f.sun.i||1)*.7):1);
        water.userData.update(f.time||0,dl*(1-.22*(wx.gloom||0)),iso,{eye:Cw&&Cw.E?[Cw.E[0],Cw.E[1],Cw.E[2],1]:[0,.55,.83,0],sun:f.sun&&f.sun.dir,sunCol:wSun,sky:wSky,rich:!!(NL&&!voxLight),S:NL&&sayS(f),enh:!!(f.fx&&!voxLight)});
        // the waterfall and its cave (waterfall.js) are lit by the sun and the sky together, dim at night
        if(vox&&vox.userData.fall){FALLU.day.value=dl;FALLU.sky.value.copy(wSky);FALLU.light.value.copy(wSun).multiplyScalar(.6*dl*(1-.3*(wx.gloom||0))).add(wSkyL.copy(wSky).multiplyScalar(.55)).addScalar(.04+.06*(1-dl));vox.userData.fall({H:iso?f.rh:f.ih})}}
      // the fish in it swim (fish.js, built with the land)
      if(vox&&vox.userData.swim)vox.userData.swim(dt,f.sun);
      // plants and scenery: only what is near the view is drawn; the list is refreshed when the view has moved a little
      // third person turns with the mouse: refreshed every VEG_TURN radians, with a margin as wide, so nothing is missing at the sides meanwhile
      const zk=(C&&C.tp>.5&&C.fx?Math.max(1,.532*C.fx*2/C.H):1)*(f.low||1);
      {const S=vox,pv=C&&C.tp>.5?C:null,tx=pv?C.W/2/C.fx:0,key=pv?'L':(iso?'v':'p')+Math.round(f.vw/40)+(C&&C.persp?'f'+Math.round(C.th*20)+(C.tp>0?'y'+Math.round(C.yaw*6):''):''),x=pv?C.E[0]:f.cx,y=pv?C.E[1]:f.cy,
        turn=pv&&vegAt?Math.abs(Math.atan2(Math.sin(C.yaw-vegAt.yaw),Math.cos(C.yaw-vegAt.yaw)))>VEG_TURN||tx>vegAt.tx*1.03||tx<vegAt.tx*.7:false;
        if(S&&S.userData.crowns&&pv&&vegAt){const n=S.userData.crowns(C.E[0],C.E[1],C.E[2]);if(n!==vegAt.cn){vegAt.cn=n;crownIn=vegAt.cn}else crownIn=-1}else crownIn=-1;
        if(S&&S.userData.update&&(!vegAt||crownIn>=0||vegAt.S!==S||vegAt.key!==key||turn||Math.hypot(vegAt.x-x,vegAt.y-y)>(pv?60:90))){vegAt={S,key,x,y,yaw:C?C.yaw:0,tx,cn:S.userData.crowns&&pv?S.userData.crowns(C.E[0],C.E[1],C.E[2]):0};
        const more=S.userData.update(C?(x,y)=>camInView(C,x,y,(90+70)*f.s):iso?(x,y)=>isoInView(x,y,f.cx,f.cy,f.W,f.H,f.s,(90+70)*f.s):(x,y)=>Math.abs(x-f.cx)<f.vw/2+170&&y>f.cy-f.vh/2-130&&y<f.cy+f.vh/2+210,pv?{x,y,ez:C.E[2],near:LOD_NEAR*zk,dim:LOD_DIM*zk,card:LOD_CARD*zk,thin:LOD_THIN,sx:f.cx,sy:f.cy,sr:LOD_SHADE*1.15,fx:C.FU[0],fy:C.FU[1],rx:C.R0[0],ry:C.R0[1],tx:tx+(1+tx*tx)*VEG_TURN*1.1,max:C.maxW||2600,skip:cut.vmid&&NL?MID_SKIP:S.userData.grass?GRASS_SKIP:null}:null);if(more)vegAt=null}
        if(S&&S.userData.grass)S.userData.grass(pv)}
      under.position.set(f.cx,f.cy,2);under.scale.set(f.vw,f.vh,1);under.updateMatrix();underTex.needsUpdate=true;
      // the ground marks (rings, warnings, shadows, paths) lie on the land as it rises, on hills and on bridges: the picture's plane bends with it (it was flat until Z-259, and every
      // rise of more than 2 units, a fifth of the open ground, hid them). Over dips and water it stays level
      if(iso||underUp){const P=underGeo.attributes.position;for(let i=0;i<P.count;i++){const z=iso?GROUND.stand(f.cx+P.getX(i)*f.vw,f.cy+P.getY(i)*f.vh):0;P.setZ(i,z>0?z+Math.min(1.2,z*.3):0)}P.needsUpdate=true;underUp=iso}
      if(vox){vox.userData.tide(f.tide||0);if(vox.userData.under)vox.userData.under(C&&C.tp>.5?C:null,water)}if(!iso)VX_FADE.on.value=0;
      // bodies in water stir it (water.js); a splash as one hops in or out (GROUND, land.js)
      {const U=WXU.wade.value,L=(f.heroes||[]).concat((iso&&f.riders||[]).filter(r=>r.grp===r.k)),tm=f.time||0;let n=0;for(const h of L){const w=GROUND.wet(h.x,h.y)&&!(h.z>1.5),k=h.uid||h.key||h.id||h,was=wetSeen.get(k);wetSeen.set(k,w);
        if(was!==undefined&&was!==w&&vfx&&!f.reduced)vfx.burst(h.x,h.y,GROUND.water+1,['#e8f4f8',theme.water.hi,theme.water.foam],{n:16,power:1,up:70,life:.5,size:2,glow:false});
        if(w&&n<8){if(was===false)splashAt.set(k,tm);const s=splashAt.get(k),q=s===undefined?0:Math.max(0,1-(tm-s)/.8);U[n++].set(h.x,h.y,h.moving?1:.55,q)}}for(;n<8;n++)U[n].z=0}
      {const l=lite(f),h=f.hero;RF.begin(iso&&!!f.real&&real.ok('medium',l),iso&&!!f.real&&real.ok('small',l),h?[h.x,h.y]:[f.cx,f.cy],REAL.small[l?1:0],f.time||0)}
      riders.update(iso?f.riders:null);const own=pieces.update(f,{on:iso,light:voxLight,land:vox,ground:(x,y)=>GROUND.stand(x,y),tone:GROUND.tone,top:!(C&&C.tp>.5),see:C&&C.tp>.5?null:C?(x,y)=>camInView(C,x,y,240*f.s):(x,y)=>isoInView(x,y,f.cx,f.cy,f.W,f.H,f.s,240)});
      perks.update(f,{on:iso,stand:(x,y)=>GROUND.stand(x,y),R:C?C.R0:ISO_R});
      const lo=iso&&f.real&&f.more&&real.ok('medium',lite(f))?looseFires(f.flames||[],f.more,f.hero?[f.hero.x,f.hero.y]:[f.cx,f.cy],lite(f)):null;loose=lo?lo.L:[];
      fires.update(lo?{...f,flames:lo.left}:f,{on:iso,light:voxLight,own,see:C?(x,y)=>camInView(C,x,y,150*f.s):(x,y)=>isoInView(x,y,f.cx,f.cy,f.W,f.H,f.s,150),R:C?C.R0:ISO_R,U:C?C.V:BILL_V,eye:C&&C.tp>.5?C.E:null});
      /* threads of air and jets (flight.js). From above, where the picture has no eye, the side it looks from is enough */
      {const R=C?C.R0:ISO_R,U=C?C.V:BILL_V;flight.update(f.air,f.time||0,C&&C.E?C.E:[f.cx+(R[1]*U[2])*-1e5,f.cy+R[0]*U[2]*1e5,(R[0]*U[1]-R[1]*U[0])*1e5],{on:iso,threads:!voxLight&&!(f.cut||{}).vmid,night:f.night||0,still:!!f.reduced})}
      if(!iso)real.update(null,0,[0,0,0]);if(iso){LIFE.off=!!f.still;heroes.update(f.heroes||[],f.time||0,C&&C.tp>.5?{x:C.E[0],y:C.E[1],r:LOD_HEAD*zk,far:LOD_BODY*zk}:null);burn(f,C);heroes.xray(f.xray!==false);fires.rings(f.rings||[],f.time||0,!!f.reduced);dyn.update(f.blocks||[]);VX_FADE.on.value=f.fade===false?0:1;PLANT_THIN.on.value=f.pfade?1:0;if(C){VX_FADE.se.value=Math.sin(C.th);VX_FADE.ce.value=Math.cos(C.th);VX_FADE.fr.value.set(C.R0[0],C.R0[1]);VX_FADE.fu.value.set(C.FU[0],C.FU[1]);VX_FADE.back.value=C.back||1e5;ROOM_THIN.on.value=f.rfade?1:0;ROOM_THIN.back.value=VX_FADE.back.value+ROOM_THIN.near;ROOM_THIN.hz.value=ROOM_THIN.low;ROOM_THIN.cut.value.set(...(C.cut||NO_CUT));VX_FADE.tp.value=C.tp>.5?1:0;VX_FADE.cone.value=C.fx?C.W/2/C.fx*.36:.3;if(C.persp&&C.E)VX_FADE.eye.value.set(C.E[0],C.E[1],C.E[2],1);else VX_FADE.eye.value.set(0,.55,.83,0)}else VX_FADE.eye.value.set(0,.55,.83,0);if(f.hero){VX_FADE.hero.value.set(f.hero.x,f.hero.y);VX_FADE.hz.value=Math.max(0,GROUND.stand(f.hero.x,f.hero.y))}else VX_FADE.hero.value.set(-1e6,-1e6);
        // the cave behind the waterfall (waterfall.js): in the views from above its roof opens while the hero is inside (weather.js FADE)
        {const R=vox&&vox.userData.caveRect,h=f.hero,O=VX_FADE.caveOn;if(R){VX_FADE.cave.value.set(R[0],R[1],R[2],R[3]);const want=h&&!(C&&C.tp>.5)&&h.x>R[0]&&h.x<R[2]&&h.y>R[1]&&h.y<R[3]+12?1:0;O.value+=(want-O.value)*Math.min(1,dt*5);if(Math.abs(want-O.value)<.01)O.value=want}else{VX_FADE.cave.value.set(0,0,-1,-1);O.value=0}}}
      // the follow camera: cards face it and take a perspective depth from their feet (pz: on, A, B, distance)
      cards.begin(f.cy,DEPTH_R,f.cardLight,C?{cx:C.cx,cy:C.cy,R:C.R0,V:C.V,depth:(x,y)=>camDepth(C,x,y,0),pz:C.persp?[1,(C.far+(C.near||CAM_NEAR))/(C.far-(C.near||CAM_NEAR)),-2*C.far*(C.near||CAM_NEAR)/(C.far-(C.near||CAM_NEAR)),C.Dw]:null}:iso?{cx:f.cx,cy:f.cy,R:ISO_R,V:BILL_V,depth:isoDepth}:null);for(const c of f.cards)cards.add(c.canvas,c.q,c.footY,c.dynamic,c.sink,c.z);cards.end();
      const u=post.uniforms;u.tint.value.set(f.tint[0],f.tint[1],f.tint[2],f.tint[3]);
      // ink edge: a jump of about 14 world rows in depth
      u.edge.value=14*.5/DEPTH_R;
      if(f.opts){u.usePal.value=f.opts.pal?1:0;u.useInk.value=f.opts.ink?1:0;u.useDither.value=f.opts.dither?1:0}
      u.charInk.value=iso&&f.outline!==false?(hd?1:Math.max(1,Math.round(f.rw/f.W*1.2))):0;u.dark.value=iso?(f.dark||0):0;
      {const m=iso&&f.murk;u.murk.value=m?m.k:0;if(m){for(let i=0;i<6;i++){const l=m.l[i];u.lan.value[i].set(l?l[0]:0,l?l[1]:0,l?l[2]:0,0)}u.dark.value=Math.max(u.dark.value,m.k);u.invM.value.copy(cam.projectionMatrixInverse)}}
      {const l=f.lamp;u.lampOn.value=l?l.on:0;const O=f.oth;u.othN.value=O?Math.min(6,O.l.length):0;if(O){for(let i=0;i<u.othN.value;i++)u.oth.value[i].set(...O.l[i]);u.othS.value.set(...O.s);if(iso)u.invM.value.copy(cam.projectionMatrixInverse)}u.lampN.value=(l||O)&&!iso?f.stage===8?1:f.night||0:0;/* Stage 8 is dark by day as well */u.pix.value=iso?0:1;u.pixN.value=iso?0:Math.min(1,(f.night||0)+.4*((f.wx&&f.wx.rain)||0));if(l){u.lamp.value.set(l.u,l.v,l.ax,l.ay);u.lampS.value.set(l.sx,l.sy)}}
      // the sky (sky.js): only while the view can see the horizon (third person and its blend); its numbers also colour the fog
      {const tp=C&&C.persp?(C.tp||0):0,S=tp>0?sayS(f):null;
        sky.update(C,tp,S,f.time||0,(f.stage||1)*1.37);skyUp=!!S;if(S)skyHor.copy(S.horN||S.hor);u.skyOn.value=S?1:0;const z=iso&&f.zb;u.zb.value.set(z?z[0]:0,z?z[1]:.5,z?z[2]:.5);{const q=f.train;if(q){u.train.value.set(q[0],q[1],q[2],q[3]);u.trainC.value.set(q[4],q[5])}else u.train.value.z=0}air(C,f,u,S)}
      {const sp=C&&C.persp&&f.fg?camForeground(C,f.fgSeed||1):[];for(let i=0;i<fgSlots.length;i++){const o=fgSlots[i],q=sp[i];o.g.visible=!!q;if(!q)continue;const br=f.fg==='branch',w=br?85+45*q.r:90+50*q.r;
        // it leans with the wind like the plants behind it (three/weather.js)
        const wd=WXU.wdir.value,wn=WXU.wind.value,tm=f.time||0,ga=gustAt(q.x,q.y),ta=wn*(.008+.045*ga[0]+.018*(.3+ga[0])*Math.sin(tm*1.2+WXU.gust.value.z+ga[1]))+.006*Math.sin(tm*1.9+i);
        o.br.visible=br;o.gr.visible=!br;o.g.position.set(q.x,q.y,0);o.g.rotation.set(-wd.y*ta,wd.x*ta,q.r*6.283);
        if(br){o.g.scale.set(w,w,w);o.trunk.scale.z=q.h/w;o.trunk.position.z=q.h/w/2;o.crown.position.z=q.h/w}else o.g.scale.set(w,w,q.h)}}
      renderer.setRenderTarget(post.rt);renderer.setClearColor(clear,1);renderer.clear();renderer.render(scene,cam);{const ri=renderer.info.render;drawn.calls=ri.calls;drawn.tris=ri.triangles}
      post.render();
    },
    air:()=>vfx.air(),
    stats:()=>Object.assign(vfx.counts(),{far:heroes.farInfo(),draw:{calls:drawn.calls,tris:drawn.tris,budget:BUDGET}}),
    dispose(){fires.dispose();real.dispose();flight.dispose();pieces.dispose();perks.dispose();CARD.make=null;cardMk.dispose();bake.dispose();sky.dispose();fgBox.dispose();fgLeaf.dispose();fgLeaf2.dispose();fgLeaf3.dispose();fgGrass.dispose();fgGrass2.dispose();fgStem.dispose();for(const o of [water,vox])if(o)o.userData.dispose();heroes.dispose();dyn.dispose();riders.dispose();vfx.dispose();combat.dispose();post.dispose();light.dispose();cards.dispose();underGeo.dispose();underMat.dispose();underTex.dispose();renderer.dispose()}
  };
}
