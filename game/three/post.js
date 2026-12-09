/* Pixel-art post pass: the 3D scene is drawn small, then this pass adds ink outlines, the 2D effects layer,
   the day/night tint, a 4×4 ordered dither and the DAYRIM-64 palette, and scales up with hard pixels. */
import {WebGLRenderTarget,DepthTexture,NearestFilter,UnsignedIntType,DataTexture,RGBAFormat,UnsignedByteType,
  ShaderMaterial,Mesh,PlaneGeometry,Scene,OrthographicCamera,CanvasTexture,Vector2,Vector3,Vector4,SRGBColorSpace,NoColorSpace} from '../vendor/three.module.js';
import {buildLut,LUT_N} from './palette.js';

const VERT=`varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}`;
const FRAG=`precision highp float;
uniform sampler2D tScene,tDepth,tOver,tLut;uniform vec2 res;uniform vec3 ink,grade,lift;uniform vec4 tint;uniform float spread,edge,usePal,useInk,useDither,sat;
// voxel view: the hero outline, the darker night and the flashlight (lamp: hero on screen and aim, lampS: ground units across the screen)
uniform float charInk,dark,lampOn;uniform vec4 lamp;uniform vec2 lampS;
// voxel light and air (VOXEL_CAMERA_PLAN.md A4): the camera's depth (cam: perspective on, near, far, distance; depthR the
// isometric range), fog (fogCol, fog: amount, start, end beyond the hero), depth of field (dof: amount, sharp half-width, ramp,
// radius in pixels), light shafts (shaft: amount, screen direction, time), a grade for weather and hour, and a small glow
uniform vec4 cam,fog,dof,shaft;uniform vec3 fogCol,grade2,lift2,shaftCol,raySun;uniform float depthR,bloom,ray;
varying vec2 vUv;
// 4x4 Bayer threshold built from the 2x2 one: b2(0,0)=0, (1,0)=2, (0,1)=3, (1,1)=1
float b2(vec2 p){return mod(2.*p.x+3.*p.y,4.);}
float bayer(vec2 p){p=floor(p);return (4.*b2(mod(p,2.))+b2(mod(floor(p/2.),2.))+.5)/16.;}
vec3 lut(vec3 c){c=clamp(c,0.,1.);float n=${LUT_N}.;vec3 i=floor(c*(n-1.)+.5);
  vec2 uv=vec2((i.b*n+i.r+.5)/(n*n),(i.g+.5)/n);return texture2D(tLut,uv).rgb;}
float depthAt(vec2 uv){return texture2D(tDepth,uv).x;}
// depth beyond the point the view centres on, in world units (negative is nearer the camera)
float relDepth(vec2 uv){float z=texture2D(tDepth,uv).x*2.-1.;if(cam.x>.5){float n=cam.y,f=cam.z;return 2.*f*n/((f+n)-z*(f-n))-cam.w;}return z*depthR;}
float h1(float x){return fract(sin(x*127.1)*43758.5453);}
float n1(float x){float i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(h1(i),h1(i+1.),f);}
// the ray loops read at an explicit level (these targets have no mipmaps, so it is the same texel) so drivers can keep their branches real
float rayZ(vec2 uv){float z=textureLod(tDepth,uv,0.).x*2.-1.;if(cam.x>.5){float n=cam.y,f=cam.z;return 2.*f*n/((f+n)-z*(f-n))-cam.w;}return z*depthR;}
float rayAo(vec2 uv,float z){
  vec2 px=1./res;float hit=0.;
  for(int i=0;i<8;i++){float a=float(i)*.7854,step=i<4?2.5:5.;vec2 d=vec2(cos(a),sin(a))*px*step;float dd=z-rayZ(uv+d);
    hit+=smoothstep(3.,14.,dd)*(1.-smoothstep(70.,170.,dd));}
  return hit/8.;
}
float rayShadow(vec2 uv,float z){
  vec2 dir=normalize(raySun.xy),px=1./res;float hit=0.;
  for(int i=0;i<8;i++){float k=float(i+1),step=k*k*.55;float dd=z-rayZ(uv+dir*px*step);
    hit+=smoothstep(5.,18.,dd)*(1.-smoothstep(120.,360.,dd))*(1.-hit);}
  return hit;
}
// the first sample nearer than the water and not water itself is the reflection; the colour is read only for samples that pass the depth test
vec3 rayReflect(vec2 uv,float z,vec3 base){
  vec2 px=1./res;
  for(int i=0;i<18;i++){float k=float(i+1),side=sin(uv.y*70.+k*.7)*.45*k;vec2 q=uv+vec2(side*px.x,k*2.5*px.y);
    if(rayZ(q)<z-8.){vec4 s=textureLod(tScene,q,0.);if(abs(s.a-.34)>.03)return mix(base,s.rgb,.2);}}
  return base;
}
void main(){
  vec4 s=texture2D(tScene,vUv);vec4 o=texture2D(tOver,vUv);
  bool water=abs(s.a-.34)<.03,card=abs(s.a-.5)<.2&&!water;
  vec3 col=s.rgb;
  float rd=(fog.x>0.||dof.x>0.||ray>0.)?relDepth(vUv):0.;
  // depth of field: sharp round the hero's depth, softer far up the view and near the bottom
  if(dof.x>0.){float b=dof.x*smoothstep(dof.y,dof.y+dof.z,abs(rd));if(b>.03){vec2 px=b*dof.w/res;vec3 acc=col;
    for(int k=0;k<8;k++){float a=float(k)*.7854+.39;acc+=texture2D(tScene,vUv+vec2(cos(a),sin(a))*px*(k<4?1.:.55)).rgb;}col=acc/9.;}}
  // a small glow round bright effects and lamps only
  if(bloom>0.){vec2 px=3./res;vec3 g=vec3(0.);for(int k=0;k<4;k++){float a=float(k)*1.5708+.785;vec3 c=texture2D(tScene,vUv+vec2(cos(a),sin(a))*px).rgb;g+=c*max(0.,dot(c,vec3(.299,.587,.114))-.8);}col+=g*bloom;}
  // the stage's colour grade (sprites keep their own colours)
  if(!card)col=(mix(vec3(dot(col,vec3(.299,.587,.114))),col,sat)*grade+lift)*grade2+lift2;
  // fog beyond the hero: thicker in rain and mist, its colour set by the stage, the weather and the hour
  if(fog.x>0.)col=mix(col,fogCol,fog.x*smoothstep(fog.y,fog.z,rd));
  // light shafts: soft slanting beams by day on forest and ruin stages, drifting slowly
  if(shaft.x>0.){vec2 p=vUv*vec2(res.x/res.y,1.);float a=dot(p,vec2(-shaft.z,shaft.y)),beam=smoothstep(.55,1.,n1(a*7.+shaft.w*.06))*smoothstep(.35,1.,n1(a*2.3-shaft.w*.03+5.));
    col+=shaftCol*beam*shaft.x*(.35+.65*vUv.y)*(1.-smoothstep(200.,900.,rd));}
  // Hybrid ray pass: depth-buffer rays darken the contact pockets and surfaces turned away from the sun. Water
  // gets short screen-space reflection rays; the rest of the scene keeps the same camera and geometry.
  // (the uniform test stands alone so Voxel without rays skips the whole block)
  if(ray>0.){if(!card){if(water)col=rayReflect(vUv,rd,col);else{float ao=rayAo(vUv,rd),sh=rayShadow(vUv,rd)*raySun.z;col*=1.-ao*.18-sh*.22;}}}
  // Ink: this pixel sits just outside something nearer (and not a sprite, which brings its own outline)
  if(useInk>.5&&!card){
    vec2 px=1./res;float d=depthAt(vUv),hit=0.;
    for(int k=0;k<4;k++){vec2 off=k==0?vec2(px.x,0.):k==1?vec2(-px.x,0.):k==2?vec2(0.,px.y):vec2(0.,-px.y);
      float dn=depthAt(vUv+off);vec4 sn=texture2D(tScene,vUv+off);if(d-dn>edge&&abs(sn.a-.5)>.2)hit=1.;}
    col=mix(col,ink,hit*.9);
  }
  col=mix(col,o.rgb,o.a);
  // voxel characters (marked .75 in alpha, enemies .88): a dark outline round them, a light rim on top and a little more contrast, so they read on any ground.
  // An enemy's outline is deep crimson and its rim red, so it is never taken for a hero, also at the widest camera
  #define WHO(a) (abs(a-.815)<.135)
  #define FOE(a) (a>.82)
  bool me=charInk>0.&&WHO(s.a);
  if(charInk>0.){vec2 px=charInk/res;
    if(me){float l=dot(col,vec3(.299,.587,.114));col=mix(vec3(l),col,1.16);col=(col-.5)*1.08+.515;float up=texture2D(tScene,vUv+vec2(0.,px.y)).a;if(!WHO(up))col=FOE(s.a)?mix(col*1.15,vec3(1.,.3,.22),.5):col*1.2+.05;}
    else if(s.a<.95||s.a>.982){float n=0.,f=0.;// not over sparks and strings (.965)
      for(int k=0;k<8;k++){vec2 d=k<4?(k==0?vec2(px.x,0.):k==1?vec2(-px.x,0.):k==2?vec2(0.,px.y):vec2(0.,-px.y)):.7*(k==4?px:k==5?-px:k==6?vec2(px.x,-px.y):vec2(-px.x,px.y));
      float a=texture2D(tScene,vUv+d).a;if(WHO(a)){n=1.;if(FOE(a))f=1.;}}
      col=mix(col,f>.5?vec3(.36,.02,.05):ink*.45,.86*n);}}
  vec3 base=col;
  col=mix(col,tint.rgb,tint.a);
  // night is darker; the flashlight gives the real colours back inside its cone, and everything outside it goes a little darker still
  if(dark>0.){bool who=me;col*=1.-(who?.08:.27)*dark;if(who)col=mix(col,base,.22*dark);
    if(lampOn>0.){vec2 d=(vUv-lamp.xy)*lampS;float L=length(d),ca=dot(d/max(L,1.),lamp.zw),
      cone=smoothstep(.8,.93,ca)*(1.-smoothstep(300.,560.,L)),pool=.6*(1.-smoothstep(30.,120.,L)),lit=max(cone,pool)*lampOn;
      col*=1.-.3*dark*lampOn*(1.-lit);col=mix(col,base*vec3(1.1,1.02,.84)+vec3(.035,.028,.01),lit*min(1.,dark*1.2));}}
  // Sprites keep their hand-picked colours; the world and the effects go through dither and palette
  if(usePal>.5&&!(card&&o.a<.5)){
    if(useDither>.5)col+=(bayer(vUv*res)-.5)*spread;
    col=lut(col);
  }
  gl_FragColor=vec4(col,1.);
}`;

export function createPost(renderer){
  const rt=new WebGLRenderTarget(4,4,{minFilter:NearestFilter,magFilter:NearestFilter,depthBuffer:true});
  rt.depthTexture=new DepthTexture(4,4);rt.depthTexture.type=UnsignedIntType;rt.depthTexture.minFilter=NearestFilter;rt.depthTexture.magFilter=NearestFilter;
  const lutTex=new DataTexture(buildLut(),LUT_N*LUT_N,LUT_N,RGBAFormat,UnsignedByteType);lutTex.minFilter=lutTex.magFilter=NearestFilter;lutTex.needsUpdate=true;
  const overCanvas=document.createElement('canvas');overCanvas.width=overCanvas.height=4;
  const overTex=new CanvasTexture(overCanvas);overTex.minFilter=overTex.magFilter=NearestFilter;overTex.colorSpace=NoColorSpace;overTex.flipY=true;
  const mat=new ShaderMaterial({vertexShader:VERT,fragmentShader:FRAG,depthTest:false,depthWrite:false,uniforms:{
    tScene:{value:rt.texture},tDepth:{value:rt.depthTexture},tOver:{value:overTex},tLut:{value:lutTex},
    res:{value:new Vector2(4,4)},ink:{value:new Vector3(.1,.08,.14)},tint:{value:new Vector4(0,0,0,0)},
    spread:{value:.045},edge:{value:.002},usePal:{value:1},useInk:{value:1},useDither:{value:1},
    grade:{value:new Vector3(1,1,1)},lift:{value:new Vector3(0,0,0)},sat:{value:1},
    charInk:{value:0},dark:{value:0},lampOn:{value:0},lamp:{value:new Vector4(0,0,1,0)},lampS:{value:new Vector2(1,1)},
    cam:{value:new Vector4(0,10,4000,0)},fog:{value:new Vector4(0,300,1200,0)},dof:{value:new Vector4(0,160,260,3)},shaft:{value:new Vector4(0,.6,.8,0)},
    fogCol:{value:new Vector3(.7,.75,.8)},grade2:{value:new Vector3(1,1,1)},lift2:{value:new Vector3(0,0,0)},shaftCol:{value:new Vector3(1,.92,.7)},depthR:{value:4000},bloom:{value:0},ray:{value:0},raySun:{value:new Vector3(0,1,0)}}});
  const quad=new Mesh(new PlaneGeometry(2,2),mat);quad.frustumCulled=false;
  const scene=new Scene();scene.add(quad);const cam=new OrthographicCamera(-1,1,1,-1,0,1);
  let w=0,h=0;
  return{
    rt,overCanvas,overCtx:overCanvas.getContext('2d'),uniforms:mat.uniforms,
    /* Internal pixel size of the low-resolution frame */
    size(iw,ih){if(iw===w&&ih===h)return;w=iw;h=ih;rt.setSize(iw,ih);overCanvas.width=iw;overCanvas.height=ih;mat.uniforms.res.value.set(iw,ih);overTex.dispose()},
    setLut(weights){lutTex.image.data.set(buildLut(weights));lutTex.needsUpdate=true},
    render(){overTex.needsUpdate=true;renderer.setRenderTarget(null);renderer.render(scene,cam)},
    dispose(){rt.dispose();rt.depthTexture.dispose();lutTex.dispose();overTex.dispose();mat.dispose();quad.geometry.dispose()}
  };
}
