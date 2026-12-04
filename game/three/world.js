/* Dayrim's Pixel 3D world: the entry the game loads (bundled into vendor/three-world.js).
   The camera is an oblique 3/4 projection: the ground maps to the screen exactly as in the 2D game
   (so aiming, hit areas and 2D effects line up), and height rises straight up the screen. */
import {WebGLRenderer,Scene,Camera,Matrix4,Mesh,PlaneGeometry,MeshBasicMaterial,CanvasTexture,NearestFilter,NoColorSpace,
  LinearSRGBColorSpace,ColorManagement,BasicShadowMap,CustomBlending,AddEquation,SrcAlphaFactor,OneMinusSrcAlphaFactor,ZeroFactor,OneFactor,Color} from '../vendor/three.module.js';
import {createPost} from './post.js';
import {createLighting} from './lighting.js';
import {createCards} from './characters.js';
import {VEG_KINDS} from './vegetation.js';
import {WXU,VX_FADE} from './weather.js';
import {buildLand} from './land.js';
import {buildWater} from './water.js';
import {createVfx} from './vfx.js';
import {createCombat} from './combat.js';
import {themeFor,STAGE_THEMES} from './stages.js';
import {DAYRIM64,hexToRgb,nearest} from './palette.js';
import {createHeroes,createDynBlocks,isoMatrix,isoDepth,isoInView,BILL_V,ISO_R} from './voxel.js';
export {ISO_R,ISO_U,isoProject,isoUnproject,isoScale,isoSpan,isoInView,isoDepth,ISO_TURN,ISO_ELEV,HOUSE,createPreview} from './voxel.js';
import {Group} from '../vendor/three.module.js';
export {DAYRIM64,buildLut,nearest,lutLookup} from './palette.js';
export {STAGE_THEMES,themeFor,THEME_KEYS} from './stages.js';
export {VEG_KINDS,EXTRA_KINDS,TREE_KINDS,scatterExtras} from './vegetation.js';
export {WEATHER} from './vfx.js';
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

export function createWorld(canvas){
  ColorManagement.enabled=false;
  const renderer=new WebGLRenderer({canvas,antialias:false,alpha:false,powerPreference:'high-performance',stencil:false});
  renderer.outputColorSpace=LinearSRGBColorSpace;renderer.setPixelRatio(1);
  renderer.shadowMap.enabled=true;renderer.shadowMap.type=BasicShadowMap;
  const scene=new Scene(),cam=new Camera();cam.matrixAutoUpdate=false;cam.matrixWorldAutoUpdate=false;
  const post=createPost(renderer),light=createLighting(scene),cards=createCards(scene),vfx=createVfx(scene),combat=createCombat(scene,vfx);let lastT=null;
  // ground decals (the 2D layer drawn under actors): a plane over the view, just above the ground
  const underCanvas=document.createElement('canvas');underCanvas.width=underCanvas.height=4;
  const underTex=new CanvasTexture(underCanvas);underTex.minFilter=underTex.magFilter=NearestFilter;underTex.colorSpace=NoColorSpace;underTex.flipY=false;underTex.generateMipmaps=false;
  const underGeo=new PlaneGeometry(1,1);{const ix=underGeo.index.array;for(let i=0;i<ix.length;i+=3){const t=ix[i+1];ix[i+1]=ix[i+2];ix[i+2]=t}}
  const underMat=new MeshBasicMaterial({map:underTex,transparent:true,depthWrite:false,blending:CustomBlending,blendEquation:AddEquation,
    blendSrc:SrcAlphaFactor,blendDst:OneMinusSrcAlphaFactor,blendSrcAlpha:ZeroFactor,blendDstAlpha:OneFactor});
  const underSize=[0,0],under=new Mesh(underGeo,underMat);under.frustumCulled=false;under.renderOrder=1;scene.add(under);
  let vegAt=null,water=null,theme=STAGE_THEMES[0],lastSt=null,vox=null,voxOn=false,voxLight=false;
  // voxel preview: block stage built on demand, block heroes
  const heroRoot=new Group();scene.add(heroRoot);const heroes=createHeroes(heroRoot),dyn=createDynBlocks(heroRoot);
  // the rounded landscape (land.js), built for the view that shows it: voxel, or Pixel 3D with lower hills
  const showVox=()=>{if(vox&&(!!vox.userData.light!==voxLight||vox.userData.pixel===voxOn)){scene.remove(vox);vox.userData.dispose();vox=null}if(!vox&&lastSt){vox=buildLand(lastSt,theme,voxLight,!voxOn);vegAt=null;scene.add(vox)}heroRoot.visible=voxOn};const M=new Matrix4(),clear=new Color(),tc=new Color(),tc2=new Color();
  const mixHex=(a,b,k)=>'#'+tc.set(a).lerp(tc2.set(b),k).getHexString();
  return{
    underCanvas,underCtx:underCanvas.getContext('2d'),overCanvas:post.overCanvas,overCtx:post.overCtx,post,vegKinds:VEG_KINDS,
    /* stage: {map,ground,isle,bld,deckEW,MW,MH,T,chunks (the 2D ground art),edge,stage,story,ci,props,avoid} */
    setStage(st){
      for(const o of [water,vox])if(o){scene.remove(o);o.userData.dispose()}vox=null;lastSt=st;
      theme=st.story?STAGE_THEMES[[0,2,5][st.ci||0]||0]:themeFor(st.stage);
      clear.set(st.edge);
      water=buildWater(st,theme,1.2);if(water)scene.add(water);else water=null;
      vfx.setWeather(theme.weather);
      const u=post.uniforms;u.grade.value.set(...theme.grade);u.lift.value.set(...theme.lift);u.sat.value=theme.sat;u.ink.value.set(...tc.set(theme.ink).toArray());
      post.setLut(themeWeights(theme));showVox();
      return theme;
    },
    theme:()=>theme,
    /* light: the phone landscape (fewer, simpler pieces); changing it rebuilds the stage */
    setVoxel(on,light){voxOn=!!on;if(light!==undefined)voxLight=!!light;showVox();return voxOn},
    voxInfo:()=>({on:voxOn,light:voxLight,blocks:vox?vox.userData.blocks:0,...(vox?vox.userData.info():{})}),
    voxTop:key=>heroes.top(key),
    debug:()=>({scene,vox,light,heroRoot,renderer}),
    /* f: {W,H,iw,ih,cx,cy,vw,vh,sun,amb,lights,tint,cardLight,cards:[{canvas,q,footY,dynamic}]} */
    frame(f){
      const sw=Math.round(f.W*f.dpr),sh=Math.round(f.H*f.dpr);
      if(canvas.width!==sw||canvas.height!==sh)renderer.setSize(sw,sh,false);
      const iso=!!(f.iso&&voxOn&&vox);post.size(iso?f.rw:f.iw,iso?f.rh:f.ih);
      // the game may resize the ground layer itself (the voxel view does, in w3Begin), so the texture is rebuilt whenever
      // its size differs from the one last uploaded; otherwise the old picture (the haven, rings) stays stuck to the camera
      if(underCanvas.width!==f.iw||underCanvas.height!==f.ih){underCanvas.width=f.iw;underCanvas.height=f.ih}
      if(underCanvas.width!==underSize[0]||underCanvas.height!==underSize[1]){underSize[0]=underCanvas.width;underSize[1]=underCanvas.height;underTex.dispose()}
      M.set(...(iso?isoMatrix(f.cx,f.cy,f.W,f.H,f.s,DEPTH_R):obliqueMatrix(f.cx,f.cy,f.vw,f.vh)));cam.projectionMatrix.copy(M);cam.projectionMatrixInverse.copy(M).invert();
      // combat glows and weather move first; their flashes join the point lights below
      const dt=lastT===null?0:Math.min(.1,Math.max(0,(f.time||0)-lastT));lastT=f.time||0;
      const fight=combat.update(dt,f);vfx.update(dt,f);
      // the stage colours the sun and sky; glowing scenery near the view joins the point lights
      const glows=(vox&&vox.userData.glows||[]).filter(g=>Math.abs(g.x-f.cx)<f.vw*.7&&Math.abs(g.y-f.cy)<f.vh*.7).map(g=>({x:g.x,y:g.y,z:g.z,col:g.col,r:120,i:.25+.5*(f.night||0)}));
      light.update({cx:f.cx,cy:f.cy,vw:f.vw,vh:f.vh,sun:{dir:f.sun.dir,col:mixHex(f.sun.col,theme.sun,.35),i:f.sun.i},amb:{sky:mixHex(f.amb.sky,theme.sky,.25),ground:mixHex(f.amb.ground,theme.gnd,.5),i:f.amb.i},lights:f.lights.concat(glows,fight)});
      const wx=f.wx||{};WXU.time.value=f.time||0;WXU.snow.value=wx.snow||0;WXU.wet.value=wx.wet||0;WXU.rain.value=wx.rain||0;WXU.wind.value=f.reduced?.1:wx.wind===undefined?.3:wx.wind;
      if(water)water.userData.update(f.time||0,(f.dayLight===undefined?1:f.dayLight)*(1-.22*(wx.gloom||0)),iso);
      // plants and scenery: only what is near the view is drawn; the list is refreshed when the view has moved a little
      {const S=vox,key=(iso?'v':'p')+Math.round(f.vw/40);if(S&&S.userData.update&&(!vegAt||vegAt.S!==S||vegAt.key!==key||Math.hypot(vegAt.x-f.cx,vegAt.y-f.cy)>90)){vegAt={S,key,x:f.cx,y:f.cy};
        S.userData.update(iso?(x,y)=>isoInView(x,y,f.cx,f.cy,f.W,f.H,f.s,(90+70)*f.s):(x,y)=>Math.abs(x-f.cx)<f.vw/2+170&&y>f.cy-f.vh/2-130&&y<f.cy+f.vh/2+210)}}
      under.position.set(f.cx,f.cy,2);under.scale.set(f.vw,f.vh,1);under.updateMatrix();underTex.needsUpdate=true;
      if(vox)vox.userData.tide(f.tide||0);if(!iso)VX_FADE.on.value=0;
      if(iso){heroes.update(f.heroes||[],f.time||0);dyn.update(f.blocks||[]);VX_FADE.on.value=f.fade===false?0:1;if(f.hero)VX_FADE.hero.value.set(f.hero.x,f.hero.y);else VX_FADE.hero.value.set(-1e6,-1e6)}
      cards.begin(f.cy,DEPTH_R,f.cardLight,iso?{cx:f.cx,cy:f.cy,R:ISO_R,V:BILL_V,depth:isoDepth}:null);for(const c of f.cards)cards.add(c.canvas,c.q,c.footY,c.dynamic,c.sink);cards.end();
      const u=post.uniforms;u.tint.value.set(f.tint[0],f.tint[1],f.tint[2],f.tint[3]);
      // ink edge: a jump of about 14 world rows in depth
      u.edge.value=14*.5/DEPTH_R;
      if(f.opts){u.usePal.value=f.opts.pal?1:0;u.useInk.value=f.opts.ink?1:0;u.useDither.value=f.opts.dither?1:0}
      u.charInk.value=iso&&f.outline!==false?Math.max(1,Math.round(f.rw/f.W*1.2)):0;u.dark.value=iso?(f.dark||0):0;
      {const l=iso&&f.lamp;u.lampOn.value=l?l.on:0;if(l){u.lamp.value.set(l.u,l.v,l.ax,l.ay);u.lampS.value.set(l.sx,l.sy)}}
      renderer.setRenderTarget(post.rt);renderer.setClearColor(clear,1);renderer.clear();renderer.render(scene,cam);
      post.render();
    },
    stats:()=>vfx.counts(),
    dispose(){for(const o of [water,vox])if(o)o.userData.dispose();heroes.dispose();dyn.dispose();vfx.dispose();combat.dispose();post.dispose();light.dispose();cards.dispose();underGeo.dispose();underMat.dispose();underTex.dispose();renderer.dispose()}
  };
}
