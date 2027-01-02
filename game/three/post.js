/* Pixel-art post pass: the 3D scene is drawn small, then this pass adds ink outlines, the 2D effects layer,
   the day/night tint, a 4×4 ordered dither and the DAYRIM-64 palette, and scales up with hard pixels.
   HD (GRAPHIC_UP_PLAN Phase 1, 2026-12-17): in third person the scene is read with smooth filtering, its edges are smoothed
   (FXAA), the outline round characters is thin and faint, and a gentle curve gives livelier colour and richer greens. */
import {WebGLRenderTarget,DepthTexture,NearestFilter,UnsignedIntType,DataTexture,RGBAFormat,UnsignedByteType,
  ShaderMaterial,Mesh,PlaneGeometry,Scene,OrthographicCamera,CanvasTexture,Vector2,Vector3,Vector4,SRGBColorSpace,NoColorSpace,LinearFilter,HalfFloatType,Matrix4,Color} from '../vendor/three.module.js';
import {buildLut,LUT_N} from './palette.js';
import {LOW_SKY} from './sky.js';
import {VLY_AIR} from './rich.js';

const VERT=`varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}`;
const RAY_LIB=`// the ray loops read at an explicit level (these targets have no mipmaps, so it is the same texel) so drivers can keep their branches real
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
// world position of a screen point (z is up), and which way its surface faces, from its neighbours, turned to the camera
vec3 wpos(vec2 uv){float d=textureLod(tDepth,uv,0.).x;vec4 p=invM*vec4(uv*2.-1.,d*2.-1.,1.);return p.xyz/p.w;}
vec3 wview(vec2 uv){vec4 a=invM*vec4(uv*2.-1.,-1.,1.),b=invM*vec4(uv*2.-1.,1.,1.);return normalize(a.xyz/a.w-b.xyz/b.w);}
vec3 wnrm(vec2 uv,vec3 P){vec2 px=1./res;vec3 n=normalize(cross(wpos(uv+vec2(px.x,0.))-P,wpos(uv+vec2(0.,px.y))-P));return dot(n,wview(uv))<0.?-n:n;}
// the baked height map (bake.js): the top of the ground and every block, seen from above
vec2 hmUv(vec2 xy){return (xy-hmBox.xy)/hmBox.zw;}
float hAt(vec2 xy){vec2 uv=hmUv(xy);if(uv.x<0.||uv.y<0.||uv.x>1.||uv.y>1.)return hmZ.x;return hmZ.x+(1.-textureLod(hmT,uv,0.).x)*(hmZ.y-hmZ.x);}
// a ray from P to a light through the height map: 1 in the open, 0 behind a wall, a house or a tree
float lampVis(vec3 P,vec3 L){float v=1.;for(int k=1;k<12;k++){vec3 q=mix(P,L,float(k)/12.);v=min(v,1.-smoothstep(1.,9.,hAt(q.xy)-q.z));}return v;}
`;
const FRAG=`precision highp float;
uniform sampler2D tScene,tDepth,tOver,tLut;uniform vec2 res;uniform vec3 ink,grade,lift;uniform vec4 tint;uniform float spread,edge,usePal,useInk,useDither,sat;
// voxel view: the hero outline, the darker night and the flashlight (lamp: hero on screen and aim, lampS: ground units across the screen)
uniform float charInk,dark,lampOn,lampN,hd,pix,pixN;uniform vec4 lamp;uniform vec2 lampS;
// the other players' flashlights: how many, each one's place on the map, height and direction; othS: Pixel 3D's piece of the map (middle, size)
uniform float othN;uniform vec4 oth[6],othS;
// third person: the dark of the Midnight Warrens and of a boss's lights out (murk: how much; lan: the lights on the ground, x, y, radius)
uniform float murk;uniform vec4 lan[6];
// skies (sky.js, 2026-12-11): skyOn while the sky dome shows; its pixels (nothing nearer drawn, depth 1) keep their own colours.
// zb: the zoom blur of a view change (amount, centre on screen)
uniform float skyOn;uniform vec3 zb;
// train: everything rushes by as from the window of a fast train (explore mode's ultra boost and ultra run): the smear, the sharp spot round the hero (radius, width of the picture to its height) and its middle
uniform vec4 train;uniform vec2 trainC;
// third person: the sky along the horizon (lowSky in sky.js), where the far land ends: its colour, the sun, the sun's colour; skK: dawn or dusk, sunlight, how much
uniform vec3 skHor,skSun,skCol,skRdg;uniform vec4 skK;
// voxel light and air (VOXEL_CAMERA_PLAN.md A4): the camera's depth (cam: perspective on, near, far, distance; depthR the
// isometric range), fog (fogCol, fog: amount, start, end beyond the hero), depth of field (dof: amount, sharp half-width, ramp,
// radius in pixels), light shafts (shaft: amount, screen direction, time), a grade for weather and hour, and a small glow
uniform vec4 cam,fog,dof,shaft;uniform vec3 fogCol,grade2,lift2,shaftCol,raySun;uniform float depthR,bloom,ray;
// Voxel: Enhanced (D-69): the effects pass (tFx: light in rgb, shade in a), the switches (fxA: contact shade, detail shadows,
// sky shade, light shadows; fxB: water reflections, wet streets, sun rim, water glint; fxC: more lights, bounce, beams),
// the bake (hmT heights, sunT the sun's shadow heights, over hmBox, heights hmZ), clip to world (invM)
uniform sampler2D tFx,hmT,sunT;uniform mat4 invM;uniform vec4 fxA,fxB,fxC,hmBox;uniform vec3 sunCol,heroW;uniform vec2 hmZ;uniform float fxOn,hmOn,wetAmt,fxTime,fxDbg;
/* the new land's air (Z-354, rich.js VLY.air). skA: dust, bright, how much of it, how high the sun counts; vlHaze: metres until the air before the land is thick (0: none);
   mist: how thick, how high (metres), the most it may cover, the water's height; mistT: where the river is, over mistS; vT: time; vCol: the mist's light; hdr: the picture holds light brighter than white */
uniform sampler2D mistT;uniform vec4 skA,mist;uniform vec3 vCol;uniform vec2 mistS;uniform float vlHaze,vT,hdr;
varying vec2 vUv;
// 4x4 Bayer threshold built from the 2x2 one: b2(0,0)=0, (1,0)=2, (0,1)=3, (1,1)=1
float b2(vec2 p){return mod(2.*p.x+3.*p.y,4.);}
float bayer(vec2 p){p=floor(p);return (4.*b2(mod(p,2.))+b2(mod(floor(p/2.),2.))+.5)/16.;}
vec3 lut(vec3 c){c=clamp(c,0.,1.);float n=${LUT_N}.;vec3 i=floor(c*(n-1.)+.5);
  vec2 uv=vec2((i.b*n+i.r+.5)/(n*n),(i.g+.5)/n);return texture2D(tLut,uv).rgb;}
float depthAt(vec2 uv){return texture2D(tDepth,uv).x;}
// HD: smoothed edges (FXAA, after Lottes): where the light changes sharply, blend along the edge with smooth reads of the scene
vec3 fxaa(vec2 uv){vec2 px=1./res;vec3 L=vec3(.299,.587,.114),m=texture2D(tScene,uv).rgb;
  float nw=dot(texture2D(tScene,uv+vec2(-px.x,-px.y)).rgb,L),ne=dot(texture2D(tScene,uv+vec2(px.x,-px.y)).rgb,L),sw=dot(texture2D(tScene,uv+vec2(-px.x,px.y)).rgb,L),se=dot(texture2D(tScene,uv+px).rgb,L),lm=dot(m,L);
  float lo=min(lm,min(min(nw,ne),min(sw,se))),hi=max(lm,max(max(nw,ne),max(sw,se)));if(hi-lo<max(.03,hi*.125))return m;
  vec2 d=vec2(-((nw+ne)-(sw+se)),(nw+sw)-(ne+se));float red=max((nw+ne+sw+se)*.03125,1./128.);d=clamp(d/(min(abs(d.x),abs(d.y))+red),-8.,8.)*px;
  vec3 a=.5*(texture2D(tScene,uv-d/6.).rgb+texture2D(tScene,uv+d/6.).rgb),b=a*.5+.25*(texture2D(tScene,uv-d*.5).rgb+texture2D(tScene,uv+d*.5).rgb);
  float lb=dot(b,L);return lb<lo||lb>hi?a:b;}
// depth beyond the point the view centres on, in world units (negative is nearer the camera)
// how much of this spot the fog has taken; outlines go with it in third person only (skyOn)
float relDepth(vec2 uv);
// the flashlight's beam at this spot, 0 to 1: the cone (x) and the pool of light round the feet (y). The same numbers are in TORCH (src/render.js)
vec2 beam(vec2 uv){vec2 d=(uv-lamp.xy)*lampS;float L=length(d),ca=dot(d/max(L,1.),lamp.zw);return vec2(smoothstep(.8,.93,ca)*(1.-smoothstep(300.,560.,L)),.6*(1.-smoothstep(30.,120.,L)));}
float haze(vec2 uv){return skyOn>0.&&fog.x>0.?fog.x*smoothstep(fog.y,fog.z,relDepth(uv)):0.;}
float relDepth(vec2 uv){float z=texture2D(tDepth,uv).x*2.-1.;if(cam.x>.5){float n=cam.y,f=cam.z;return 2.*f*n/((f+n)-z*(f-n))-cam.w;}return z*depthR;}
/* Where a flame (.976) meets the sky, a smooth read mixes the two into the mark of a character, and the flame got a thin dark line round it (2027-01-02):
   asks the four points that were mixed. A flame and nobody among them: no character */
bool notFire(vec2 uv){vec2 q=uv*vec2(textureSize(tScene,0))-.5;ivec2 i=ivec2(floor(q));bool f=false;for(int k=0;k<4;k++){float a=texelFetch(tScene,i+ivec2(k&1,k>>1),0).a;if(abs(a-.815)<.135)return true;if(abs(a-.9765)<.0055)f=true;}return !f;}
float h1(float x){return fract(sin(x*127.1)*43758.5453);}
float n1(float x){float i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(h1(i),h1(i+1.),f);}
${RAY_LIB}${LOW_SKY}${VLY_AIR}
vec3 lowAir(vec2 h){vec3 o=lowSky(h,skHor,skSun,skCol,skK.x,skK.y);return skA.z>0.?vlySky(normalize(vec3(h,.03)),o,skA,skSun,skK.w):o;}
float mh(vec2 p){p=fract(p*vec2(.1031,.1030));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.y);}
float mn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(mh(i),mh(i+vec2(1.,0.)),f.x),mix(mh(i+vec2(0.,1.)),mh(i+vec2(1.,1.)),f.x),f.y);}
/* mist between the eye and what it sees: the way is walked in a few steps, only where it is low enough for mist, and each asks the little picture whether the river is there.
   Everything in the land's own places, so it stays where it is when the camera moves */
float mistAt(vec3 e,vec3 p){float top=mist.w+mist.y*130.,zd=p.z-e.z,t0=0.,t1=1.;
  if(abs(zd)>.01){float tt=(top-e.z)/zd;if(zd>0.)t1=min(t1,tt);else t0=max(t0,tt);}else if(e.z>top)return 0.;
  float len=length(p-e);t1=min(t1,t0+2800./max(len,1.));if(t1<=t0)return 0.;float sum=0.,j=bayer(vUv*res);
  for(int i=0;i<7;i++){vec3 q=mix(e,p,t0+(t1-t0)*(float(i)+j)/7.);vec2 uv=q.xy/mistS;float near=textureLod(mistT,uv,0.).r;if(near<.01)continue;
    vec2 m=q.xy/40.;float dr=smoothstep(.34,.74,mn(m*.16+vec2(vT*.05,0.))*.62+mn(m*.55-vec2(vT*.08,vT*.03))*.38);sum+=near*dr*dr*smoothstep(90.,320.,length(q-e))*exp(-max(q.z-mist.w,0.)/(40.*mist.y));}
  return 1.-exp(-mist.x*len*(t1-t0)/40.*sum/7.*2.);}// the others' beams at this spot: beam() from their places, worked out on the map, so it is right in every view
float others(vec2 uv){vec3 P=pix>.5?vec3(othS.xy+(uv-.5)*othS.zw,0.):wpos(uv);float m=0.;
  for(int i=0;i<6;i++){if(float(i)>=othN)break;vec4 o=oth[i];vec2 d=P.xy-o.xy;float L=length(d),ca=dot(d/max(L,1.),vec2(cos(o.w),sin(o.w))),v=max(smoothstep(.8,.93,ca)*(1.-smoothstep(300.,560.,L)),.6*(1.-smoothstep(30.,120.,L)));
    if(pix<.5)v*=1.-smoothstep(150.,260.,abs(P.z-o.z));m=max(m,v);}
  return m;}
// the first sample nearer than the water and not water itself is the reflection; the colour is read only for samples that pass the depth test
vec3 rayReflect(vec2 uv,float z,vec3 base){
  vec2 px=1./res;
  for(int i=0;i<18;i++){float k=float(i+1),side=sin(uv.y*70.+k*.7)*.45*k;vec2 q=uv+vec2(side*px.x,k*2.5*px.y);
    if(rayZ(q)<z-8.){vec4 s=textureLod(tScene,q,0.);if(abs(s.a-.34)>.03)return mix(base,s.rgb,.2);}}
  return base;
}
vec3 wetReflect(vec2 uv,float z,vec3 base){
  vec2 px=1./res;
  for(int i=0;i<8;i++){float k=float(i+1);vec2 q=uv+vec2(sin(uv.y*90.+k)*.6*k*px.x,k*4.5*px.y);
    if(rayZ(q)<z-8.){vec4 s=textureLod(tScene,q,0.);if(abs(s.a-.34)>.03&&abs(s.a-.5)>.2)return mix(base,s.rgb,.3);}}
  return base;
}
// the sun's shadow height at a spot (bake.js): a point above it is in sunlight
float sunH(vec2 xy){vec2 uv=hmUv(xy);if(uv.x<0.||uv.y<0.||uv.x>1.||uv.y>1.)return hmZ.x;vec2 e=textureLod(sunT,uv,0.).rg;return hmZ.x+(e.x+e.y/255.)*(hmZ.y-hmZ.x);}
void main(){
  vec4 s=texture2D(tScene,vUv);vec4 o=texture2D(tOver,vUv);
  bool water=abs(s.a-.34)<.03,card=abs(s.a-.5)<.2&&!water,sky=skyOn>0.&&depthAt(vUv)>=1.;
  vec3 col=hd>0.?fxaa(vUv):s.rgb;if(hdr>0.)col=min(max(col,0.),6.);
  float rd=(fog.x>0.||dof.x>0.||ray>0.)?relDepth(vUv):0.;
  // depth of field: sharp round the hero's depth, softer far up the view and near the bottom (the sky stays sharp, for its stars)
  if(dof.x>0.&&!sky){float b=dof.x*smoothstep(dof.y,dof.y+dof.z,abs(rd));if(b>.03){vec2 px=b*dof.w/res;vec3 acc=col;
    for(int k=0;k<8;k++){float a=float(k)*.7854+.39;acc+=texture2D(tScene,vUv+vec2(cos(a),sin(a))*px*(k<4?1.:.55)).rgb;}col=acc/9.;}}
  // a view change: the picture streaks toward the hero for a moment
  if(zb.x>0.){vec2 dd=(vUv-zb.yz)*zb.x;vec3 acc=col;for(int k=1;k<8;k++)acc+=texture2D(tScene,vUv-dd*float(k)/7.).rgb;col=acc/8.;}
  if(train.z>0.){float m=smoothstep(train.z*.7,train.z*1.9,length((vUv-trainC)*vec2(train.w,1.)));if(m>.01){vec3 acc=vec3(0.);for(int k=0;k<13;k++)acc+=texture2D(tScene,clamp(vUv+train.xy*m*(float(k)/6.-1.),.002,.998)).rgb;col=mix(col,acc/13.,min(1.,m*1.6));}}
  // a small glow round bright effects and lamps only
  if(bloom>0.){vec2 px=3./res;vec3 g=vec3(0.);for(int k=0;k<4;k++){float a=float(k)*1.5708+.785;vec3 c=texture2D(tScene,vUv+vec2(cos(a),sin(a))*px).rgb;if(hdr>0.)c=min(c,1.7);g+=c*max(0.,dot(c,vec3(.299,.587,.114))-.8);}col+=g*bloom;}
  // Voxel: Enhanced: shade and light from the effects pass, read at its own resolution
  if(ray>0.){if(!card&&fxOn>0.){vec4 F=textureLod(tFx,vUv,0.);col=col*F.a+col*F.rgb*2.;}}
  // the stage's colour grade (sprites keep their own colours)
  if(!card&&!sky)col=(mix(vec3(dot(col,vec3(.299,.587,.114))),col,sat)*grade+lift)*grade2+lift2;
  // Pixel 3D (owner 2026-12-24: "brighten up the game generally, and make it clarity for the contents ... landscape, trees, bushes, lamp post"): every leaf and
  // stone stands out a little more from what is round it, the shadows are opened up and the colours are fuller
  if(pix>0.&&!card){vec2 px=1.5/res;vec3 near=(texture2D(tScene,vUv+vec2(px.x,px.y)).rgb+texture2D(tScene,vUv+vec2(-px.x,px.y)).rgb+texture2D(tScene,vUv+vec2(px.x,-px.y)).rgb+texture2D(tScene,vUv-px).rgb)*.25;
    col=max(col+(s.rgb-near)*.55,0.);col=pow(col,vec3(.8))*1.07;float l=dot(col,vec3(.299,.587,.114));col=max(mix(vec3(l),col,1.2),0.);col=mix(col,1.-(1.-min(col,1.))*.92,smoothstep(.75,1.,l));
    if(pixN>0.){vec2 w=9./res;vec3 f=(texture2D(tScene,vUv+vec2(w.x,0.)).rgb+texture2D(tScene,vUv-vec2(w.x,0.)).rgb+texture2D(tScene,vUv+vec2(0.,w.y)).rgb+texture2D(tScene,vUv-vec2(0.,w.y)).rgb+near*2.)/6.;
      col*=1.+.85*pixN*(1.-smoothstep(.12,.5,pow(dot(f,vec3(.299,.587,.114)),.8)));}}// pixN, night and rain: only where it is dark round a point does it get lighter, so dark stages can be read, bright ones stay night and small shadows keep their depth
  // HD: dull colours gain the most saturation, greens get a little richer, and a soft S-curve adds depth
  if(hd>0.&&!card&&!sky){float l=dot(col,vec3(.299,.587,.114)),mx=max(col.r,max(col.g,col.b)),mn=min(col.r,min(col.g,col.b));
    col=mix(vec3(l),col,1.+.22*(1.-clamp((mx-mn)*2.5,0.,1.)));float gd=clamp((col.g-max(col.r,col.b))*5.,0.,1.);col*=mix(vec3(1.),vec3(.97,1.07,.95),gd*.7);
    vec3 more=hdr>0.?max(col-1.,0.):vec3(0.);col=clamp(col,0.,1.);col=mix(col,col*col*(3.-2.*col),.18)+more;}
  // fog beyond the hero: thicker in rain and mist, its colour set by the stage, the weather and the hour
  // (in third person it ends in the sky's own colour that way; off: how much, for what must not darken or tint it again further down)
  float off=0.,ms=0.;
  // the new land: blue goes first in far things, and mist lies low over the river. What stands in it, friend or enemy, shows through it more than the land does
  if(vlHaze>0.&&!card){float who=step(abs(s.a-.815),.135)*(1.-murk)/* but not in the dark of Stage 8 */;vec3 V=-wview(vUv);
    if(!sky){float m=max(rd,0.)/40.;col=mix(col,vlyFar(col,m,lowAir(normalize(V.xy+vec2(1e-5)))*.92,vlHaze),1.-.5*who);}
    if(mist.x>0.){vec4 e=invM*vec4(vUv*2.-1.,-1.,1.);vec3 E=e.xyz/e.w,P=sky?E+V*2600.:wpos(vUv);ms=min(mistAt(E,P),mist.z)*(1.-.6*who);
      float to=pow(max(dot(V,skSun),0.),8.)*skK.y;col=mix(col,vCol+skCol*to*.35,ms);off=.75*ms*(1.-murk);/* in the dark of Stage 8 mist is no light: nobody shows against it */}}
  if(fog.x>0.&&!sky){float f=fog.x*smoothstep(fog.y,fog.z,rd);vec3 fc=fogCol;
    if(skK.z>0.){off=max(off,f*skK.z);vec3 lo=min(lowAir(normalize(vec2(1e-5)-wview(vUv).xy)),1.);lo*=1.+4.*bloom*max(0.,dot(lo,vec3(.299,.587,.114))-.8);/* what stands over the horizon keeps some of the hills' colour, or far trees are pale cut-outs before them */lo=mix(lo,skRdg,.42*smoothstep(-.005,.03,-normalize(wview(vUv)).z));fc=mix(fc,lo,off);}col=mix(col,fc,f);}// lo: with the glow a bright sky gets above
  // light shafts: soft slanting beams by day on forest and ruin stages, drifting slowly
  if(shaft.x>0.){vec2 p=vUv*vec2(res.x/res.y,1.);float a=dot(p,vec2(-shaft.z,shaft.y)),beam=smoothstep(.55,1.,n1(a*7.+shaft.w*.06))*smoothstep(.35,1.,n1(a*2.3-shaft.w*.03+5.));
    beam*=shaft.x*(.35+.65*vUv.y)*(1.-smoothstep(200.,900.,rd));if(vlHaze>0.)beam*=1.+2.5*ms;col+=shaftCol*beam;/* pollen and spray light up where they cross one */if(vlHaze>0.)col*=1.+1.4*beam;}
  // Voxel: Enhanced at full resolution: water reflections and glint, wet streets in rain, and light beams through the bake.
  // (the uniform test stands alone so Standard skips the whole block)
  if(ray>0.){if(!card&&!sky){vec3 P=wpos(vUv);
    if(water){if(fxB.x>0.)col=rayReflect(vUv,rd,col);
      if(fxB.w>0.){vec2 g=floor(P.xy/3.);float tw=fract(sin(dot(g,vec2(12.9898,78.233)))*43758.5453),sp=smoothstep(.94,1.,tw)*smoothstep(.5,1.,n1(tw*40.+fxTime*(1.5+tw*2.)));col+=sunCol*sp*.6*raySun.z;}}
    else if(fxB.y>0.&&wetAmt>0.){vec3 N=wnrm(vUv,P);if(N.z>.75){col*=1.-.16*wetAmt;col=mix(col,wetReflect(vUv,rd,col),min(1.,wetAmt*1.5));}}
    if(fxC.z>0.&&hmOn>0.&&raySun.z>0.){vec3 V=wview(vUv);float t=(P.z<260.&&V.z>.05)?(260.-P.z)/V.z:0.,lit=0.,thin=.5;
      // third person: only the air up to the camera, thinner, and none in the fog; taken on to 260 it turned all the land under the horizon pale
      if(skyOn>0.){vec4 e=invM*vec4(vUv*2.-1.,-1.,1.);t=P.z<260.?min((260.-P.z)/max(V.z,.001),length(e.xyz/e.w-P)):0.;thin=.2*(1.-haze(vUv));}
      for(int k=0;k<10;k++){vec3 q=P+V*t*(float(k)+.5)/10.;lit+=step(sunH(q.xy),q.z);}
      col+=sunCol*(lit/10.-.35)*min(1.,t/700.)*fog.x*thin*raySun.z;}
  }}
  // light brighter than white is bent back softly; what is not very bright stays exactly as it is
  if(hdr>0.)col=mix(col,1.-.2*exp(-(col-.8)/.2),step(.8,col));
  // Ink: this pixel sits just outside something nearer (and not a sprite, which brings its own outline). In third person it fades with the
  // fog over that thing: in heavy rain, trees the fog has taken kept a hard dark line in the sky
  if(useInk>.5&&!card){
    vec2 px=1./res;float d=depthAt(vUv),hit=0.;
    for(int k=0;k<4;k++){vec2 off=k==0?vec2(px.x,0.):k==1?vec2(-px.x,0.):k==2?vec2(0.,px.y):vec2(0.,-px.y);
      float dn=depthAt(vUv+off);vec4 sn=texture2D(tScene,vUv+off);if(d-dn>edge&&abs(sn.a-.5)>.2&&abs(sn.a-.9765)>.0055)hit=max(hit,1.-haze(vUv+off));}
    col=mix(col,ink,hit*.9);
  }
  col=mix(col,o.rgb,o.a);
  // voxel characters (marked .75 in alpha, enemies .88): a dark outline round them, a light rim on top and a little more contrast, so they read on any ground.
  // An enemy's outline is deep crimson and its rim red, so it is never taken for a hero, also at the widest camera
  #define WHO(a) (abs(a-.815)<.135)
  #define FOE(a) (a>.82)
  bool me=charInk>0.&&WHO(s.a)&&notFire(vUv);
  if(charInk>0.){vec2 px=charInk/res;
    if(me&&ray>0.&&fxB.z>0.){float sa=textureLod(tScene,vUv+raySun.xy*px*1.5,0.).a;if(!WHO(sa))col+=sunCol*.2*raySun.z;}
    if(me){vec3 was=col;float l=dot(col,vec3(.299,.587,.114));col=mix(vec3(l),col,1.16);col=(col-.5)*1.08+.515;float up=texture2D(tScene,vUv+vec2(0.,px.y)).a;if(!WHO(up))col=FOE(s.a)?mix(col*1.15,vec3(1.,.3,.22),.5):col*1.2+.05;col=mix(col,was,haze(vUv)*(FOE(s.a)?.75:1.));}
    else if(s.a<.95||s.a>.982){float n=0.,f=0.;// not over sparks and strings (.965)
      for(int k=0;k<8;k++){vec2 d=k<4?(k==0?vec2(px.x,0.):k==1?vec2(-px.x,0.):k==2?vec2(0.,px.y):vec2(0.,-px.y)):.7*(k==4?px:k==5?-px:k==6?vec2(px.x,-px.y):vec2(-px.x,px.y));
      float a=texture2D(tScene,vUv+d).a;if(WHO(a)&&notFire(vUv+d)){bool foe=FOE(a);if(foe)f=1.;n=max(n,1.-haze(vUv+d)*(foe?.75:1.));}}
      col=mix(col,f>.5?vec3(.36,.02,.05):ink*.45,.86*n*(hd>0.?.45:1.));}}
  vec3 base=col;
  if(s.a>.971&&s.a<.982)off=max(off,s.a<.9785?.9:/* an aura (realfires.js), softly */.9*smoothstep(.3,.85,max(base.r,max(base.g,base.b))));// a flame (fires.js) is its own light: the night does not dim it
  if(!sky)col=mix(col,tint.rgb,tint.a*(1.-off)*(1.-.5*pix));// Pixel 3D: a night you can see in
  // night is darker; the flashlight gives the real colours back inside its cone, and everything outside it goes a little darker still
  float torch=0.;
  // Pixel 3D has no dark of its own (lampN: how much night it is): the same beam opens its blue tint
  if(lampN>0.&&(lampOn>0.||othN>0.)){vec2 bm=beam(vUv);float lit=max(bm.x,bm.y)*lampOn;if(othN>0.)lit=max(lit,others(vUv));vec3 bc=base*vec3(1.42,1.33,1.08)+vec3(.05,.042,.017);bc=mix(bc,.62+(bc-.62)*.55,step(.62,bc));/* snow and wet stone don't burn out */col=mix(col,bc,lit*min(1.,lampN*1.2));}
  if(dark>0.&&!sky){bool who=me;col*=1.-(who?.08:.27)*dark*(1.-off);if(who)col=mix(col,base,.22*dark);
    if(lampOn>0.||othN>0.){vec2 bm=beam(vUv);float cone=bm.x,lit=max(bm.x,bm.y)*lampOn;
      if(ray>0.){if(fxA.w>0.&&hmOn>0.&&lit>.01&&!who)lit*=mix(.2,1.,lampVis(wpos(vUv)+vec3(0.,0.,2.),heroW));if(fxC.z>0.)col+=base*vec3(1.,.96,.82)*cone*lampOn*dark*(.05+fog.x*.3);}
      if(othN>0.)lit=max(lit,others(vUv));torch=lit;
      col*=1.-.3*dark*lampOn*(1.-lit)*(1.-off);col=mix(col,base*vec3(1.1,1.02,.84)+vec3(.035,.028,.01),lit*min(1.,dark*1.2));}}
  // black but for the land round each light, worked out from where every pixel stands, so the light lies on the ground and on what is in it.
  // The sky keeps half, your side stays readable, an enemy shows faintly, and the flashlight cuts through
  if(murk>0.){float L=0.;if(!sky){vec3 P=wpos(vUv);for(int i=0;i<6;i++){if(lan[i].z>0.)L=max(L,1.-smoothstep(lan[i].z*.6,lan[i].z*1.03,distance(P.xy,lan[i].xy)));}}
    vec3 dk=col*(sky?.5:me?(FOE(s.a)?.2:.55):mix(.17,.5,off)),li=base*vec3(1.12,1.02,.84)+vec3(.045,.03,.005);col=mix(col,mix(dk,li,max(L,torch*.8)),murk);}
  // Sprites keep their hand-picked colours; the world and the effects go through dither and palette
  if(usePal>.5&&!(card&&o.a<.5)){
    if(useDither>.5)col+=(bayer(vUv*res)-.5)*spread;
    col=mix(lut(col),col,.5*pix);// half of its own colour: the 64 have few dark greens, and dim grass came out in brown and purple patches
  }
  if(ray>0.){if(fxDbg>0.){vec4 F=textureLod(tFx,vUv,0.);vec3 P=wpos(vUv);col=fxDbg<1.5?vec3(F.a):fxDbg<2.5?F.rgb*2.:fxDbg<3.5?vec3(clamp((hAt(P.xy)+40.)/260.,0.,1.)):vec3(step(sunH(P.xy),P.z+1.));}}
  gl_FragColor=vec4(col,1.);
}`;

/* Voxel: Enhanced effects pass (D-69), at half the frame's size unless Full resolution is on: shade (contact shade, detail
   shadows, sky shade from the bake, shadows of the four brightest lights) in alpha, and extra light (up to 24 more lights,
   the first two traced through the bake when Light shadows is on, and bounce from bright neighbours) in rgb, at
   half strength so 8 bits hold up to twice the light. The main pass multiplies the scene by both. */
const FX_FRAG=`precision highp float;
uniform sampler2D tScene,tDepth,hmT,skyT;uniform vec2 res;uniform vec4 cam,fxA,fxB,fxC,hmBox;uniform vec3 raySun;uniform vec2 hmZ;uniform mat4 invM;
uniform float depthR,hmOn,nL,nM;uniform vec4 lp[24],lc[24],mp[4],mc[4];varying vec2 vUv;
${RAY_LIB}
void main(){
  float d=textureLod(tDepth,vUv,0.).x;vec4 s=textureLod(tScene,vUv,0.);bool water=abs(s.a-.34)<.03,card=abs(s.a-.5)<.2&&!water;
  if(d>=1.||card){gl_FragColor=vec4(0.,0.,0.,1.);return;}
  float z=rayZ(vUv),shade=1.;vec3 irr=vec3(0.),P=wpos(vUv),N=wnrm(vUv,P);
  if(fxA.x>0.)shade-=rayAo(vUv,z)*.2;
  if(fxA.y>0.)shade-=rayShadow(vUv,z)*raySun.z*.2;
  // sky shade: the bake's open sky just off the surface, more open the higher the point stands above what is round it
  if(fxA.z>0.&&hmOn>0.){vec3 Q=P+N*6.;float h=hAt(Q.xy),v=textureLod(skyT,hmUv(Q.xy),0.).r;v=mix(v,1.,clamp((P.z-h)/90.,0.,1.));if(P.z<h-6.)v*=.6;shade*=mix(.5,1.,v);}
  // the brightest lights (drawn by the scene itself) are taken back where the bake puts a wall between them and the point
  if(fxA.w>0.&&hmOn>0.){for(int i=0;i<4;i++){if(float(i)>=nM)break;vec4 l=mp[i];vec3 Ld=l.xyz-P;float dist=length(Ld);if(dist>=l.w)continue;
    float c=mc[i].a*pow(1.-dist/l.w,2.)*max(0.,dot(N,Ld/dist));if(c<.02)continue;shade*=1.-(1.-lampVis(P+N*3.,l.xyz))*min(.55,c*.9);}}
  if(fxC.x>0.){for(int i=0;i<24;i++){if(float(i)>=nL)break;vec4 l=lp[i];vec3 Ld=l.xyz-P;float dist=length(Ld);if(dist>=l.w)continue;
    float a=pow(1.-dist/l.w,2.),nd=.35+.65*max(0.,dot(N,Ld/dist)),v=1.;if(fxA.w>0.&&hmOn>0.&&i<2)v=lampVis(P+N*3.,l.xyz);irr+=lc[i].rgb*lc[i].a*a*nd*v*.6;}}
  // bounce: colour from bright neighbours that are brighter than this point (a fire by a wall), never from even ground
  if(fxC.y>0.){vec2 px=1./res;vec3 b=vec3(0.);for(int k=0;k<8;k++){float a=float(k)*.7854+.4;vec2 q=vUv+vec2(cos(a),sin(a))*px*(k<4?12.:26.);vec3 c=textureLod(tScene,q,0.).rgb;
    b+=max(vec3(0.),c-s.rgb-.08)*smoothstep(.55,.95,dot(c,vec3(.299,.587,.114)))*(1.-smoothstep(20.,90.,abs(rayZ(q)-z)));}irr+=min(b*.2,vec3(.25));}
  gl_FragColor=vec4(clamp(irr*.5,0.,1.),clamp(shade,0.,1.));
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
    charInk:{value:0},hd:{value:0},pix:{value:0},pixN:{value:0},dark:{value:0},murk:{value:0},lan:{value:Array.from({length:6},()=>new Vector4())},lampOn:{value:0},lampN:{value:0},skyOn:{value:0},zb:{value:new Vector3()},train:{value:new Vector4()},trainC:{value:new Vector2(.5,.5)},skHor:{value:new Vector3()},skRdg:{value:new Vector3()},skSun:{value:new Vector3(0,0,1)},skCol:{value:new Vector3()},skK:{value:new Vector4()},mistT:{value:null},skA:{value:new Vector4()},mist:{value:new Vector4()},mistS:{value:new Vector2(1,1)},vCol:{value:new Vector3()},vlHaze:{value:0},vT:{value:0},hdr:{value:0},lamp:{value:new Vector4(0,0,1,0)},lampS:{value:new Vector2(1,1)},othN:{value:0},oth:{value:Array.from({length:6},()=>new Vector4())},othS:{value:new Vector4(0,0,1,1)},
    cam:{value:new Vector4(0,10,4000,0)},fog:{value:new Vector4(0,300,1200,0)},dof:{value:new Vector4(0,160,260,3)},shaft:{value:new Vector4(0,.6,.8,0)},
    fogCol:{value:new Vector3(.7,.75,.8)},grade2:{value:new Vector3(1,1,1)},lift2:{value:new Vector3(0,0,0)},shaftCol:{value:new Vector3(1,.92,.7)},depthR:{value:4000},bloom:{value:0},ray:{value:0},raySun:{value:new Vector3(0,1,0)},
    tFx:{value:null},hmT:{value:null},sunT:{value:null},invM:{value:new Matrix4()},fxA:{value:new Vector4()},fxB:{value:new Vector4()},fxC:{value:new Vector4()},
    hmBox:{value:new Vector4(0,0,1,1)},hmZ:{value:new Vector2(0,1)},sunCol:{value:new Vector3(1,.95,.85)},heroW:{value:new Vector3(-1e6,-1e6,0)},fxOn:{value:0},hmOn:{value:0},wetAmt:{value:0},fxTime:{value:0},fxDbg:{value:0}}});
  // the effects pass shares the main pass's uniforms where it can, so one setting reaches both
  const fxRT=new WebGLRenderTarget(4,4,{minFilter:LinearFilter,magFilter:LinearFilter,depthBuffer:false});mat.uniforms.tFx.value=fxRT.texture;
  const U=mat.uniforms,v4=n=>Array.from({length:n},()=>new Vector4());
  const fxMat=new ShaderMaterial({vertexShader:VERT,fragmentShader:FX_FRAG,depthTest:false,depthWrite:false,uniforms:{
    tScene:U.tScene,tDepth:U.tDepth,res:U.res,cam:U.cam,depthR:U.depthR,raySun:U.raySun,invM:U.invM,fxA:U.fxA,fxB:U.fxB,fxC:U.fxC,hmT:U.hmT,hmBox:U.hmBox,hmZ:U.hmZ,hmOn:U.hmOn,
    skyT:{value:null},nL:{value:0},nM:{value:0},lp:{value:v4(24)},lc:{value:v4(24)},mp:{value:v4(4)},mc:{value:v4(4)}}});
  const fxQuad=new Mesh(new PlaneGeometry(2,2),fxMat);fxQuad.frustumCulled=false;const fxScene=new Scene();fxScene.add(fxQuad);const lc=new Color();
  const quad=new Mesh(new PlaneGeometry(2,2),mat);quad.frustumCulled=false;
  const scene=new Scene();scene.add(quad);const cam=new OrthographicCamera(-1,1,1,-1,0,1);
  let w=0,h=0;
  const fillLights=(L,P,C,n)=>{let k=0;for(const l of L){if(k>=n)break;P[k].set(l.x,l.y,l.z||30,l.r||160);lc.set(l.col);C[k].set(lc.r,lc.g,lc.b,l.i);k++}return k};
  return{
    rt,overCanvas,overCtx:overCanvas.getContext('2d'),uniforms:mat.uniforms,fxUniforms:fxMat.uniforms,
    /* Voxel: Enhanced: on runs the effects pass this frame, at full size or half; extra: lights beyond the scene's own,
       main: the scene's brightest lights (their shadows); sky: the bake's sky shade texture */
    fx(on,full,extra,main,sky){U.fxOn.value=on?1:0;if(!on)return;const fw=full?w:Math.ceil(w/2),fh=full?h:Math.ceil(h/2);if(fxRT.width!==fw||fxRT.height!==fh)fxRT.setSize(fw,fh);
      const F=fxMat.uniforms;F.nL.value=fillLights(extra||[],F.lp.value,F.lc.value,24);F.nM.value=fillLights(main||[],F.mp.value,F.mc.value,4);F.skyT.value=sky||null},
    /* Internal pixel size of the low-resolution frame */
    size(iw,ih){if(iw===w&&ih===h)return;w=iw;h=ih;rt.setSize(iw,ih);overCanvas.width=iw;overCanvas.height=ih;mat.uniforms.res.value.set(iw,ih);overTex.dispose()},
    setLut(weights){lutTex.image.data.set(buildLut(weights));lutTex.needsUpdate=true},
    /* HD on: the scene is read with smooth filtering (for the edge smoothing, and a smooth scale-up when it is drawn smaller than
       the screen); off: hard pixels. The target is rebuilt with the new filter on its next use, only when this changes */
    hd(on){on=on?1:0;if(U.hd.value===on)return;U.hd.value=on;rt.texture.minFilter=rt.texture.magFilter=on?LinearFilter:NearestFilter;rt.dispose()},
    /* light brighter than white (the new land): the scene is drawn into half floats. Only this picture's own kind changes, no setting of the renderer */
    bright(on){on=on?1:0;if(U.hdr.value===on)return;U.hdr.value=on;rt.texture.type=on?HalfFloatType:UnsignedByteType;rt.dispose()},
    render(){overTex.needsUpdate=true;if(U.fxOn.value>0&&U.ray.value>0){renderer.setRenderTarget(fxRT);renderer.render(fxScene,cam)}renderer.setRenderTarget(null);renderer.render(scene,cam)},
    dispose(){rt.dispose();rt.depthTexture.dispose();lutTex.dispose();overTex.dispose();mat.dispose();quad.geometry.dispose();fxRT.dispose();fxMat.dispose();fxQuad.geometry.dispose()}
  };
}
