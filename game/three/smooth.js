/* The smooth Falcon EX, Pixie and June on the choosing screen (owner 2026-12-31). three/smooth/ holds the owner's scripts as they came: smooth-show.js plays the round on a stage
   of its own, in metres. This file hands them Three.js and a small renderer, and src/smooth.js puts the picture on the page. Their colours are made for Three's own colour
   handling, which the rest of Dayrim has switched off (ColorManagement), so it is switched on for as long as one of their steps takes, and off again. */
import {AdditiveBlending,AnimationClip,AnimationMixer,BackSide,Bone,Box3,BoxGeometry,BufferAttribute,BufferGeometry,CircleGeometry,Color,ConeGeometry,CylinderGeometry,DataTexture,DirectionalLight,DoubleSide,
  Float32BufferAttribute,Fog,Group,HemisphereLight,IcosahedronGeometry,InstancedMesh,InterpolateDiscrete,InterpolateLinear,LinearFilter,LinearMipmapLinearFilter,LoopOnce,LoopRepeat,MathUtils,Matrix4,Mesh,
  MeshBasicMaterial,MeshLambertMaterial,MeshStandardMaterial,MeshToonMaterial,NearestFilter,NoToneMapping,Object3D,PCFShadowMap,PerspectiveCamera,PlaneGeometry,PointLight,Points,PointsMaterial,Quaternion,
  QuaternionKeyframeTrack,RedFormat,RepeatWrapping,RingGeometry,SRGBColorSpace,Scene,Shape,ShapeGeometry,Skeleton,SkinnedMesh,Sphere,SphereGeometry,Sprite,SpriteMaterial,TetrahedronGeometry,Vector3,
  VectorKeyframeTrack,LatheGeometry,CatmullRomCurve3,ColorManagement,WebGLRenderer,Euler,Vector2,Texture,FrontSide,NeutralToneMapping,LinearSRGBColorSpace,TorusGeometry,TubeGeometry,Path,OctahedronGeometry,ShaderMaterial,NoColorSpace,Data3DTexture,UnsignedByteType,RGBAFormat,FloatType,InstancedBufferGeometry,InstancedBufferAttribute,DynamicDrawUsage,GLSL3,CustomBlending,OneFactor,OneMinusSrcAlphaFactor,AddEquation,Vector4} from '../vendor/three.module.js';
import {SmoothShow,RAGE} from './smooth/smooth-show.js';
import {smoothModel} from './smooth/smooth-model.js';
import {createRealFires,readFilm} from './realfires.js';
export {SmoothSounds} from './smooth/smooth-sounds.js';
export {smoothModel};
/* everything three/smooth/ asks for by name (the tests look whether something is missing) */
export const SMOOTH_THREE={AdditiveBlending,AnimationClip,AnimationMixer,BackSide,Bone,Box3,BoxGeometry,BufferAttribute,BufferGeometry,CircleGeometry,Color,ConeGeometry,CylinderGeometry,DataTexture,DirectionalLight,DoubleSide,
  Float32BufferAttribute,Fog,Group,HemisphereLight,IcosahedronGeometry,InstancedMesh,InterpolateDiscrete,InterpolateLinear,LinearFilter,LinearMipmapLinearFilter,LoopOnce,LoopRepeat,MathUtils,Matrix4,Mesh,
  MeshBasicMaterial,MeshLambertMaterial,MeshStandardMaterial,MeshToonMaterial,NearestFilter,NoToneMapping,Object3D,PCFShadowMap,PerspectiveCamera,PlaneGeometry,PointLight,Points,PointsMaterial,Quaternion,
  QuaternionKeyframeTrack,RedFormat,RepeatWrapping,RingGeometry,SRGBColorSpace,Scene,Shape,ShapeGeometry,Skeleton,SkinnedMesh,Sphere,SphereGeometry,Sprite,SpriteMaterial,TetrahedronGeometry,Vector3,VectorKeyframeTrack,LatheGeometry,CatmullRomCurve3,Vector2,TorusGeometry,TubeGeometry,Path,OctahedronGeometry,ShaderMaterial,NoColorSpace,Data3DTexture,UnsignedByteType,RGBAFormat,FloatType,InstancedBufferGeometry,InstancedBufferAttribute,DynamicDrawUsage,GLSL3,CustomBlending,OneFactor,OneMinusSrcAlphaFactor,AddEquation,Vector4};
/* the same and a few more for clay mode, whose own file (three/clay.js) carries no Three.js */
export const CLAY_THREE={...SMOOTH_THREE,ColorManagement,WebGLRenderer,Euler,Vector2,Texture,FrontSide,NeutralToneMapping,LinearSRGBColorSpace,TorusGeometry};
/* the ultra run belongs to Relax mode only (owner 2027-01-01), so the round of berserk leaves it out */
RAGE['mirror-jester']=RAGE['mirror-jester'].filter(s=>s.press!=='Ultra');
/* counted, because two models can come at the same moment */
let deep=0,base=false;const coloursOn=()=>{if(!deep++)base=ColorManagement.enabled;ColorManagement.enabled=true},coloursOff=()=>{if(!--deep)ColorManagement.enabled=base},colours=fn=>{coloursOn();try{return fn()}finally{coloursOff()}};
/* bytes(file): a promise of the model's bytes. renderer: only the tests hand one in */
export function createSmoothShow({bytes,lists,buttons,light=false,still=false,renderer=null,real=null/* {urls, on()}: the films of the real fire */}){
  const canvas=renderer?null:document.createElement('canvas'),r=renderer||new WebGLRenderer({canvas,antialias:!light,alpha:false,powerPreference:'low-power',stencil:false});if(!renderer)r.setPixelRatio(1);
  // the stage builds itself right after its model has come: load gives a "promise" of its own that keeps the colours on for just that moment
  const load=file=>({then(ok,no){bytes(file).then(b=>{let g;coloursOn();try{g=smoothModel(SMOOTH_THREE,b).gltf()}catch(e){coloursOff();no(e);return}
    ok(g);queueMicrotask(coloursOff)},no)}});
  /* The Berserk aura of the real fire, on a stage in metres with y up. One for the show; it goes along to the hero who stands there. The knee-high glow grows round the whole body in the burst of the change */
  let fire=null;const hold=new Group();hold.rotation.x=-Math.PI/2;/* the fires' world has z up */const realAura=!real||renderer?null:(scene,colour)=>{if(!fire){fire=createRealFires(hold,{renderer:r,camera:()=>show.stage.camera,target:()=>null});fire.load(real.urls)}scene.add(hold);
    return{on:false,update(t,p,lean,feet,cam){if(hold.parent!==scene)scene.add(hold);this.on=real.on()&&fire.ok('aura',light);const top=.3+1.2*Math.min(1,Math.max(0,p-1)),c=cam.position;
      fire.update(this.on&&p>.01?[{id:'a',kind:'aura',x:feet.x,y:-feet.z,up:0,high:1.75,half:1,near:.1,top:top>1.3?undefined:top,power:Math.min(1.3,p)*1.7,wide:2.1,leanY:lean,colour}]:null,t,[c.x,-c.z,c.y],{lite:light,night:.6})}}};
  /* Ember's fires: the films as readFilm unpacks them (the script's own way never ends on one that is cut short). size tells smooth-burn.js that it is unpacked. Without them she is there and nothing burns */
  const films=!real?null:async name=>{const u=real.on()&&real.urls[name+(light?'-light':'')];if(!u)throw new Error('no film');const q=await fetch(u);if(!q.ok)throw new Error(String(q.status));return Object.assign(await readFilm(await q.arrayBuffer()),{size:1})};
  const show=colours(()=>new SmoothShow(realAura?{...SMOOTH_THREE,realAura}:SMOOTH_THREE,{load,lists,buttons,light,still,films}));let at='',want=null;
  return{canvas,show,get ready(){return show.stage.ready},get failed(){return show.failed},get picture(){return show.picture},get playing(){return show.playing},
    open(hero){want=null;return show.open(hero)},
    /* a button: at once, or as soon as the hero is there */
    press(id){want=id},
    /* berserk on or off; false: not now, the change is playing or nobody is there. anim: whether the change is shown */
    berserk(on,o){want=null;return colours(()=>show.berserk(on,o))},
    get form(){return show.form},set anim(on){show.stage.animations=on&&!still},
    /* a drag, in radians */
    turn(dx){show.stage.turn(dx)},
    /* one picture, w by h points on the screen; free: how much of each side is covered. true: there is something to see */
    frame(dt,w,h,free){return colours(()=>{const k=[w,h,...Object.values(free||{})].join();if(k!==at){at=k;const [a,b]=show.size(w,h,free);r.setSize(a,b,false)}
      if(want&&show.stage.ready){const id=want;want=null;show.press(id)}show.update(dt);return show.draw(r)})},
    close(){want=null;show.close()},
    dispose(){want=null;show.close();if(fire)fire.dispose();r.dispose();if(!renderer)r.forceContextLoss()}};
}
