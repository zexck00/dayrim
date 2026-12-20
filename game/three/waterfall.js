/* The waterfall at the river's head, the cave behind it, and the water and light in it (GRAPHIC_UP_PLAN Phase 8, owner 2026-12-17).
   The map gives the cliff, the cave, the ledge and the plunge pool (st.fall, game.js Phase 4). Drawing only: nothing here blocks or hurts.
   - A stream runs along a channel cut into the cliff's top (FALLS.chan, carved in land.js landShape) to the lip, and falls in a sheet that
     bows out over the ledge, so you can walk behind it, into the pool. White water churns where it lands, mist rises and drifts off with
     the wind, and spray flies out.
   - The cave: the cliff's top goes on over it as its roof (land.js landMass, caveZone below), and under that a shell of wet dark rock,
     walls and ceiling in one surface that comes down to the floor along the cave's edge. Light through the curtain ripples over the floor
     and the walls by the mouth, and water drips from the roof into small rings on the wet floor.
   The roar and the cave's song are in game/src (weather.js fallRoar, ui.js caveSong). */
import {BufferGeometry,Float32BufferAttribute,Mesh,Points,Group,ShaderMaterial,MeshLambertMaterial,Color,Vector3,Vector4,DoubleSide,BackSide,PlaneGeometry,
  CustomBlending,AddEquation,OneFactor,ZeroFactor,OneMinusSrcAlphaFactor} from '../vendor/three.module.js';
import {WXU,VX_FADE,NOISE_GLSL,landMaterial} from './weather.js';

/* chan: the channel on the cliff's top, from a spring len tiles back from the face (its head rises over head tiles) to the lip, half-wide
   w tiles with banks bank tiles wide, its bed bed of the cliff's height up (the cliff's top is .88 of it at its lowest), the water deep
   in it. It stops short of the map's edge, so from below it is a notch in the lip, not a slot through the cliff. out: how far the sheet has come out from the face when it lands (units); spread: how
   much wider it is at the bottom; front: the roof's front edge, in tiles past the face row's north edge (the face is at 1); mouth, dome:
   the cave's height at its mouth and inside (units at k3 = 1); edge: the mass (land.js) where its walls meet the floor; mist, spray,
   drips: how many (mist and spray half on the light setting) */
export const FALLS={chan:{w:1.5,bank:.8,bed:.86,deep:3,len:5,head:1.2},out:66,spread:.22,front:.9,mouth:72,dome:104,edge:[.22,.6],mist:260,spray:200,drips:14};
const SKIP=1.5;// tiles each side of the mouth's middle (its width) where the roof's front is drawn here (the land leaves its own face out there)

/* The cave's roof: the part of the cliff's top drawn over the hollow. in(x,y): a point the land draws at the cliff's full height;
   front(S): the last row of a grid of step S inside it; skip(x): where the land leaves the front to this file */
export function caveZone(st){const F=st.fall;if(!F||!F.cave)return null;const T=st.T,C=F.cave,cx=(F.x+.5)*T,yl=(F.face+FALLS.front)*T,y0=(C.y-C.b-2)*T,hw=(C.a+2.2)*T;
  return{cx,yl,y0,hw,in:(x,y)=>y<=yl&&y>=y0&&Math.abs(x-cx)<=hw,front:S=>Math.floor(yl/S+1e-6)*S,skip:x=>Math.abs(x-cx)<=SKIP*T,
    span:S=>[Math.ceil((cx-SKIP*T)/S-.5),Math.floor((cx+SKIP*T)/S-.5)]}}
/* The channel (land.js cuts it): how much of it a point is in (1 in its bed, 0 off it), and its bed's height */
export function channelAt(st,x,y){const F=st.fall;if(!F)return 0;const T=st.T,c=FALLS.chan,ax=Math.abs(x-(F.x+.5)*T),w=c.w*T,b=c.bank*T,y0=(F.face-c.len)*T;
  if(ax>=w+b||y>(F.face+FALLS.front)*T+T*.6||y<y0-c.head*T)return 0;const s=ax<=w?1:1-(ax-w)/b;let k=s*s*(3-2*s);if(y<y0){const t=1-(y0-y)/(c.head*T);k*=t*t*(3-2*t)}return k}
export const channelBed=(k3,Lh,cliffH)=>-3+k3*(Lh+3+cliffH*FALLS.chan.bed);

/* blending: colour premultiplied over what is there; the alpha already there is kept (the post pass reads water and cards from it) */
const OVER={transparent:true,depthWrite:false,blending:CustomBlending,blendEquation:AddEquation,blendSrc:OneFactor,blendDst:OneMinusSrcAlphaFactor,blendSrcAlpha:ZeroFactor,blendDstAlpha:OneFactor};
/* light: the light falling on the water now (sun and sky together, world.js); sky: the sky's colour; day: 0 at night to 1 */
export const FALLU={light:{value:new Color(1,1,1)},sky:{value:new Color(.6,.75,.9)},day:{value:1}};
const FADE_U=()=>({uHero:VX_FADE.hero,uFadeOn:VX_FADE.on,uFR:VX_FADE.fr,uFU:VX_FADE.fu,uFBack:VX_FADE.back,uFTp:VX_FADE.tp,uFCone:VX_FADE.cone});
// third person: how much a point is in the see-through cone between the camera and the hero (weather.js FADE), to thin the curtain there
const CONE=`uniform vec2 uHero,uFR,uFU;uniform float uFadeOn,uFBack,uFTp,uFCone;
float cone(vec3 p){vec2 d=p.xy-uHero;float u=dot(d,uFU),a=abs(dot(d,uFR)),w=u+uFBack-30.,c=max(w,0.)*uFCone;
return uFadeOn*step(.5,uFTp)*step(u,-9.)*max(1.-smoothstep(c*.75+6.,c*1.2+20.,a),1.-smoothstep(24.,58.,w));}`;

/* The falling sheet: s from the lip (0) to the pool (1), u across (-1 to 1). The water speeds up as it falls, so its streaks stretch out
   (w: time along the fall); clear and glassy over the lip, white lower down, ragged at the sides */
const SHEET_V=`attribute vec2 aU;varying vec2 vU;varying vec3 vP;void main(){vU=aU;vec4 p=modelMatrix*vec4(position,1.);vP=p.xyz;gl_Position=projectionMatrix*viewMatrix*p;}`;
const SHEET_F=`varying vec2 vU;varying vec3 vP;uniform float uT,uD,uHW,uDay;uniform vec3 uLight,uSky,uShal,uFoam;uniform vec4 uGlow;${NOISE_GLSL}${CONE}
void main(){float s=vU.y,u=vU.x,d=uD*s*s,w=sqrt(d+4.)*.9-uT*1.9,x=u*uHW;
  float a1=wxn(vec2(x*.19,w*.42)),a2=wxn(vec2(x*.47+11.,w*.9)),a3=wxn(vec2(x*.08+3.,w*.2)),st=a1*.45+a2*.3+a3*.25;
  float cl=smoothstep(.55,.85,wxn(vec2(x*.11+5.,w*1.7)));
  float white=clamp(smoothstep(0.,.75,s)*.65+st*.55-.2+cl*.35*s,0.,1.),lip=1.-smoothstep(0.,.08,s);
  float edge=1.-smoothstep(.72,1.,abs(u)+(a2-.5)*.25+(1.-s)*.05);
  float a=edge*clamp(.3+.55*white+.25*st,0.,1.);
  vec3 c=mix(uShal*.75+uSky*.3,uFoam,white)*uLight;
  c+=uLight*(smoothstep(.62,.9,a2)*.25+lip*.3);
  c+=uGlow.rgb*uGlow.a*(.35+.65*smoothstep(.45,.9,a1*.6+cl*.6))*(.6+.4*white);
  a=min(a,1.)*(1.-.55*cone(vP));
  gl_FragColor=vec4(c*a,a);}`;

/* The stream along the channel on top: the current runs to the lip and whitens over the last stretch */
const STREAM_F=`varying vec2 vU;varying vec3 vP;uniform float uT,uDay;uniform vec3 uLight,uSky,uShal,uFoam,uDeep;${NOISE_GLSL}
void main(){float s=vU.y,u=vU.x,y=vP.y;
  float n=wxn(vec2(vP.x*.08,y*.03-uT*1.4)),n2=wxn(vec2(vP.x*.19+3.,y*.07-uT*2.6));
  float white=smoothstep(.75,1.,s)*(.5+.5*n2)+smoothstep(.72,.9,n2)*.35+(1.-smoothstep(0.,.12,s))*.5*n2;
  float edge=(1.-smoothstep(.82,1.,abs(u)+(n-.5)*.2))*smoothstep(0.,.08,s);
  vec3 c=mix(mix(uDeep,uShal,.55)+uSky*.35*(.6+.4*n),uFoam,clamp(white,0.,1.))*uLight;
  float a=edge*mix(.82,.95,clamp(white,0.,1.));gl_FragColor=vec4(c*a,a);}`;

/* White water where the sheet lands: foam churning outward from the line it falls on, thinning into the pool */
const FOAM_V=`varying vec2 vQ;varying vec3 vP;void main(){vQ=position.xy;vec4 p=modelMatrix*vec4(position,1.);vP=p.xyz;gl_Position=projectionMatrix*viewMatrix*p;}`;
const FOAM_F=`varying vec2 vQ;varying vec3 vP;uniform float uT,uHW,uR;uniform vec3 uLight,uFoam;${NOISE_GLSL}
void main(){vec2 q=vec2(max(abs(vQ.x)-uHW*.6,0.)/(uHW*.8),vQ.y/uR);float r=length(q);
  vec2 o=normalize(vQ+vec2(0.,.001))*uT*14.;
  float f=wxn((vP.xy-o)*.09)*.6+wxn(vP.xy*.21+vec2(0.,uT*1.7))*.4,rings=.5+.5*sin(r*16.-uT*5.+f*4.);
  float d=(1.-smoothstep(.1,1.,r)),a=clamp(d*1.5*smoothstep(.25,.65,f*.8+rings*.35+d*.3),0.,1.)*.92;
  gl_FragColor=vec4(uFoam*uLight*a,a);}`;

/* Mist and spray, moved here from a seed each: mist rises from the foot, grows and drifts off downwind; spray is thrown out and falls back */
/* a point's size on screen: sz units at p, measured through the projection along both ground axes (whichever lies across the view) */
const PSIZE=`float psize(vec3 p,float sz,vec4 c,float H){mat4 M=projectionMatrix*viewMatrix;vec4 a=M*vec4(p+vec3(sz,0.,0.),1.),b=M*vec4(p+vec3(0.,sz,0.),1.);
  vec2 o=c.xy/c.w;return max(length(a.xy/a.w-o),length(b.xy/b.w-o))*H*.5;}`;
const PTS_V=PSIZE+`attribute vec4 aSeed;uniform vec4 uEye;uniform float uT,uH,uSpray;uniform vec3 uBase;uniform vec2 uHalf,uWind;varying float vA;
void main(){vec3 p;float sz;
  if(uSpray<.5){float L=3.2+aSeed.w*2.8,k=fract(uT/L+aSeed.z);
    p=uBase+vec3((aSeed.x*2.-1.)*uHalf.x*1.15,(aSeed.y-.35)*28.+k*(26.+aSeed.x*46.),k*(22.+aSeed.y*70.));p.xy+=uWind*k*k*70.;
    sz=mix(16.,78.,sqrt(k))*(.65+.7*aSeed.w);vA=smoothstep(0.,.18,k)*(1.-smoothstep(.45,1.,k));
    vec3 to=uEye.w>.5?uEye.xyz-p:uEye.xyz;float l=length(to);p+=to/max(l,1.)*min(sz*.55,l*.3);}
  else{float L=.8+aSeed.w*.7,k=fract(uT/L+aSeed.z),t=k*L;vec3 v=vec3((aSeed.x*2.-1.)*45.,25.+aSeed.y*70.,45.+aSeed.w*95.);
    p=uBase+vec3((aSeed.x*2.-1.)*uHalf.x,(aSeed.y-.5)*10.,2.)+v*t+vec3(0.,0.,-125.*t*t);p.z=max(p.z,uBase.z-1.);
    sz=2.5+aSeed.y*4.;vA=1.-smoothstep(.6,1.,k);}
  vec4 c=projectionMatrix*viewMatrix*vec4(p,1.);gl_Position=c;gl_PointSize=min(psize(p,sz,c,uH),256.);}`;
const PTS_F=`varying float vA;uniform float uSpray,uAmt;uniform vec3 uLight;
void main(){float r=length(gl_PointCoord-.5)*2.;float a=uSpray<.5?(1.-smoothstep(.1,1.,r))*.11:(1.-smoothstep(.5,1.,r))*.75;a*=vA*uAmt;
  gl_FragColor=vec4(min(uLight*vec3(.9,.94,.97),vec3(uSpray<.5?.82:1.))*a,a);}`;

/* The cave's floor: light through the curtain rippling over it near the mouth, the shine of wet stone there, and the rings of the drips */
const FLOOR_F=`varying vec2 vQ;varying vec3 vP;uniform float uT,uMouthY,uCX,uMW;uniform vec3 uLight;uniform vec4 uDrip[${FALLS.drips}];${NOISE_GLSL}
void main(){float back=max(0.,uMouthY-vP.y),side=max(0.,abs(vP.x-uCX)-uMW),near=exp(-back/70.)*exp(-side/40.);
  float m=wxn(vP.xy*.045+vec2(uT*.15,-uT*.9))+wxn(vP.xy*.07+vec2(-uT*.2,-uT*1.3)),cs=1.-smoothstep(0.,.1,abs(m-1.));
  float wet=smoothstep(.55,.7,wxn(vP.xy*.025+3.));
  vec3 c=uLight*near*(.2+.42*cs+.26*wet);float add=0.;
  for(int i=0;i<${FALLS.drips};i++){vec4 D=uDrip[i];float age=mod(uT+D.w,D.z)-.45;if(age<0.||age>1.1)continue;float r=length(vP.xy-D.xy),R=2.+age*24.;
    add+=(1.-smoothstep(0.,1.6,abs(r-R)))*(1.-age/1.1)*.55;}
  c+=vec3(.75,.85,.95)*add*(.25+.75*length(uLight)*.6);gl_FragColor=vec4(c,0.);}`;

/* The drips themselves: a bright bead falling from the roof */
const DRIP_V=PSIZE+`attribute vec4 aD;attribute vec2 aZ;uniform float uT,uH;varying float vA;
void main(){float age=mod(uT+aD.w,aD.z),f=clamp(age/.45,0.,1.);vec3 p=vec3(aD.xy,mix(aZ.x,aZ.y,f*f));vA=age<.45?1.:0.;
  vec4 c=projectionMatrix*viewMatrix*vec4(p,1.);gl_Position=c;gl_PointSize=clamp(psize(p,2.6,c,uH),1.5,24.);}`;
const DRIP_F=`varying float vA;uniform vec3 uLight;void main(){float r=length(gl_PointCoord-.5)*2.;float a=(1.-smoothstep(.4,1.,r))*vA*.85;gl_FragColor=vec4((uLight*.6+.25)*a,a);}`;

/* The cave's rock: the light from the mouth on what faces it, rippling through the water, with wet glints; m is the material to patch */
function caveRock(m,U){const base=m.onBeforeCompile;m.onBeforeCompile=(sh,r)=>{base(sh,r);Object.assign(sh.uniforms,{uCaveL:U.light,uMouth:U.mouth});
  sh.fragmentShader=sh.fragmentShader.replace('void main() {','uniform vec3 uCaveL;uniform vec4 uMouth;\nvoid main() {').replace('#include <emissivemap_fragment>',`#include <emissivemap_fragment>
{vec3 V=uEye.w>.5?normalize(uEye.xyz-vWx):normalize(uEye.xyz),Nw=normalize(cross(dFdx(vWx),dFdy(vWx)));if(dot(Nw,V)<0.)Nw=-Nw;vec3 L=uMouth.xyz-vWx;float dl=length(L);L/=dl;
float lam=max(dot(Nw,L),0.),near=exp(-max(0.,dl-30.)/uMouth.w);
float m=wxn(vWx.xy*.05+vec2(uT*.2,vWx.z*.04-uT*1.1))+wxn(vWx.xz*.07+vec2(-uT*.25,-uT*1.4)),cs=1.-smoothstep(0.,.16,abs(m-1.));
float gl=pow(max(dot(reflect(-L,Nw),V),0.),18.)*smoothstep(.45,.75,wxn(vWx.xy*.09+vWx.z*.05));
totalEmissiveRadiance+=uCaveL*near*(lam*(.2+.55*cs)+gl*.6);}`)};m.customProgramCacheKey=()=>'cave-rock';return m}

/* Everything for st.fall, built with the land (land.js buildLand): field (the ground's heights), shape (landShape), th (the stage's look).
   update(o): world.js every frame; o.H: the drawing's height in pixels */
export function buildFall(st,th,field,shape,light){const F=st.fall,Z=caveZone(st);if(!F||!Z)return null;
  const T=st.T,k3=shape.k3,L=shape.L,g=new Group(),C=F.cave,cx=Z.cx,S=light?T/3:T/5,yf=Z.front(S),WZ=field.water,c3=x=>new Color(x),q=light?.5:1;
  const bed=channelBed(k3,L.h,shape.cliffH),lipZ=bed+FALLS.chan.deep*k3,D=lipZ-WZ,hw=FALLS.chan.w*T,out=FALLS.out,land=yf+out,wat=th.water;
  const U={t:WXU.time,light:FALLU.light,sky:FALLU.sky,day:FALLU.day,shal:{value:c3(wat.shallow)},foam:{value:c3(wat.fall||wat.foam||'#ffffff')},glow:{value:th.fallGlow?new Vector4(...c3(th.fallGlow[0]).toArray(),th.fallGlow[1]):new Vector4(0,0,0,0)},deep:{value:c3(wat.deep)},
    mouth:{value:new Vector4(cx,yf+18,field.z(cx,yf-T)+FALLS.mouth*k3*.45,120)},H:{value:1080},wind:{value:WXU.wdir.value}};
  const add=(m,o)=>{m.renderOrder=o;m.frustumCulled=false;g.add(m);return m};

  // the sheet: a parabola from the lip (it leaves level and falls), spreading a little as it goes
  {const NV=light?14:28,NU=light?8:16,pos=[],uv=[],idx=[];for(let i=0;i<=NV;i++){const s=i/NV;for(let j=0;j<=NU;j++){const u=j/NU*2-1,w=hw*(1+FALLS.spread*s)*(1+.04*Math.sin(u*9+s*3));
      pos.push(cx+u*w,yf+2+out*s+Math.cos(u*1.6)*4*s,lipZ-D*s*s);uv.push(u,s)}}
    for(let i=0;i<NV;i++)for(let j=0;j<NU;j++){const a=i*(NU+1)+j,b=a+NU+1;idx.push(a,b,a+1,a+1,b,b+1)}
    const geo=new BufferGeometry();geo.setAttribute('position',new Float32BufferAttribute(pos,3));geo.setAttribute('aU',new Float32BufferAttribute(uv,2));geo.setIndex(idx);
    add(new Mesh(geo,new ShaderMaterial(Object.assign({vertexShader:SHEET_V,fragmentShader:SHEET_F,side:DoubleSide,uniforms:Object.assign({uT:U.t,uD:{value:D},uHW:{value:hw},uDay:U.day,uLight:U.light,uSky:U.sky,uShal:U.shal,uFoam:U.foam,uGlow:U.glow},FADE_U())},OVER))),4)}

  // the stream on top, from its spring to the lip
  {const NV=light?8:16,pos=[],uv=[],idx=[],y0=(F.face-FALLS.chan.len-.2)*T;for(let i=0;i<=NV;i++){const s=i/NV,y=y0+(yf+2-y0)*s;for(const u of [-1,0,1])pos.push(cx+u*hw*1.06,y,lipZ),uv.push(u,s)}
    for(let i=0;i<NV;i++)for(let j=0;j<2;j++){const a=i*3+j,b=a+3;idx.push(a,b,a+1,a+1,b,b+1)}
    const geo=new BufferGeometry();geo.setAttribute('position',new Float32BufferAttribute(pos,3));geo.setAttribute('aU',new Float32BufferAttribute(uv,2));geo.setIndex(idx);
    add(new Mesh(geo,new ShaderMaterial(Object.assign({vertexShader:SHEET_V,fragmentShader:STREAM_F,side:DoubleSide,uniforms:{uT:U.t,uDay:U.day,uLight:U.light,uSky:U.sky,uShal:U.shal,uFoam:U.foam,uDeep:U.deep}},OVER))),1)}

  // the white water on the pool
  {const R=48,geo=new BufferGeometry(),pos=[],idx=[],N=24,W=hw*(1+FALLS.spread)*1.35;pos.push(0,0,0);for(let i=0;i<=N;i++){const a=i/N*Math.PI*2;pos.push(Math.cos(a)*(W+R*.4),Math.sin(a)*R*1.15,0)}
    for(let i=1;i<=N;i++)idx.push(0,i,i+1);geo.setAttribute('position',new Float32BufferAttribute(pos,3));geo.setIndex(idx);
    const m=add(new Mesh(geo,new ShaderMaterial(Object.assign({vertexShader:FOAM_V,fragmentShader:FOAM_F,side:DoubleSide,uniforms:{uT:U.t,uHW:{value:W},uR:{value:R},uLight:U.light,uFoam:U.foam}},OVER))),2);m.position.set(cx,land+6,WZ+.9)}

  // mist and spray
  const base=new Vector3(cx,land,WZ+2);for(const spray of [0,1]){const n=Math.round((spray?FALLS.spray:FALLS.mist)*q),seed=[],pos=[];
    for(let i=0;i<n;i++){seed.push(Math.random(),Math.random(),Math.random(),Math.random());pos.push(cx,land,WZ)}
    const geo=new BufferGeometry();geo.setAttribute('position',new Float32BufferAttribute(pos,3));geo.setAttribute('aSeed',new Float32BufferAttribute(seed,4));
    add(new Points(geo,new ShaderMaterial(Object.assign({vertexShader:PTS_V,fragmentShader:PTS_F,uniforms:{uT:U.t,uH:U.H,uEye:VX_FADE.eye,uSpray:{value:spray},uBase:{value:base},uHalf:{value:{x:hw*(1+FALLS.spread),y:20}},uWind:U.wind,uLight:U.light,uAmt:{value:1}}},OVER))),spray?5:4)}

  // the cave: one surface for its walls and ceiling over the open floor, from the land's own mass, so its edge is where the walls always were
  const mass=shape.mass,[e0,e1]=FALLS.edge,ceil=(x,y)=>{const m=mass(x,y),f=field.z(x,y);if(m>=e1)return f-1;const deep=FALLS.dome+(FALLS.mouth-FALLS.dome)*Math.min(1,Math.max(0,(y-(yf-2.2*T))/(2.2*T)));
    const r=1-Math.min(1,Math.max(0,(m-e0)/(e1-e0)));return f-1+k3*(deep+(Math.sin(x*.07)+Math.sin(y*.09+x*.03))*3)*Math.sqrt(r*r*(3-2*r))};
  {const nx=Math.round(2*Z.hw/S),ny=Math.round((yf-Z.y0)/S),x0=cx-Z.hw,pos=[],col=[],idx=[],rock=(L.side||['#5a5248','#6a6258']).map(c3),wet=c3('#1e2426'),moss=c3(th.grass?th.grass[0]:'#4a6a3a'),cl=new Color();
    const hash=(a,b)=>{const s=Math.sin(a*127.1+b*311.7)*43758.5453;return s-Math.floor(s)};
    for(let j=0;j<=ny;j++)for(let i=0;i<=nx;i++){const x=x0+i*S,y=Z.y0+j*S,z=ceil(x,y),h=z-field.z(x,y);pos.push(x,y,z);
      const st=.5+.5*Math.sin(z*.31+hash(Math.floor(x/14),3)*6),dk=.42+.22*st+.12*hash(Math.floor(x/9),Math.floor(z/7));
      cl.copy(rock[0]).lerp(rock[1],st*.6).lerp(wet,.45).multiplyScalar(dk);
      // moss low by the mouth where the light is, and lighter streaks running down the walls
      const nm=Math.exp(-Math.max(0,yf-y)/60);cl.lerp(moss,Math.min(.55,nm*(h<30*k3?.6:.25)*(.5+.5*hash(Math.floor(x/11),Math.floor(y/11)))));
      if(hash(Math.floor(x/6),7)>.86)cl.multiplyScalar(1.25);col.push(cl.r,cl.g,cl.b)}
    for(let j=0;j<ny;j++)for(let i=0;i<nx;i++){const a=j*(nx+1)+i,b=a+nx+1;let hi=0;for(const k of [a,a+1,b,b+1])hi=Math.max(hi,pos[k*3+2]-field.z(pos[k*3],pos[k*3+1]));if(hi<.5)continue;idx.push(a,a+1,b,a+1,b+1,b)}
    // the front over the mouth: from the cave's own edge up to the roof's front, on the land's own grid points (the pieces of the land's face
    // it leaves out there, caveZone span), in the cliff face's colours (land.js landMass): bands of bare rock, wetter low down
    const [i0,i1]=Z.span(S),n0=pos.length/3,top=(L.top||L.side||['#8a877c']).map(c3),F0=rock[0].clone().lerp(c3('#5a5850'),.6),F1=(top[1]||rock[1]).clone().lerp(c3('#8a877c'),.5);
    for(let i=i0;i<=i1+1;i++){const x=i*S,zb=ceil(x,yf),zt=shape.height(x,yf,1),n=5;for(let k=0;k<=n;k++){const z=zb+(zt-zb)*k/n,bd=.5+.5*Math.sin(z/k3*.21+hash(i,2)*4);
        pos.push(x,yf,z);cl.copy(F0).lerp(F1,bd*.7+.15).multiplyScalar((.8+.3*hash(i,k))*(.82+.18*k/n));col.push(cl.r,cl.g,cl.b)}}
    for(let i=0;i<=i1-i0;i++)for(let k=0;k<5;k++){const a=n0+i*6+k,b=a+6;idx.push(a,b,a+1,a+1,b,b+1)}
    const geo=new BufferGeometry();geo.setAttribute('position',new Float32BufferAttribute(pos,3));geo.setAttribute('color',new Float32BufferAttribute(col,3));geo.setIndex(idx);geo.computeVertexNormals();
    const m=new Mesh(geo,caveRock(landMaterial(new MeshLambertMaterial({vertexColors:true,side:DoubleSide}),{fade:true}),U));m.castShadow=m.receiveShadow=true;g.add(m);
    // a lid of rock under the roof, seen only from below: the third-person camera often stands in the rock behind the hero, and from there
    // the land's own top can't be seen from underneath
    const LM=3*T;let lo=1e9;for(let y=Z.y0-LM;y<=yf;y+=T/2)for(let x=cx-Z.hw-LM;x<=cx+Z.hw+LM;x+=T/2)lo=Math.min(lo,shape.height(x,y,1));
    const lid=new Mesh(new PlaneGeometry(2*Z.hw+2*LM,yf-Z.y0+LM),landMaterial(new MeshLambertMaterial({color:rock[0].clone().lerp(wet,.6).multiplyScalar(.5),side:BackSide}),{fade:true}));
    lid.position.set(cx,(Z.y0-LM+yf)/2,lo-3);g.add(lid)}

  // the floor's light and the drips: spots under the higher part of the roof
  const drips=[],dz=[],RX=(C.a+.6)*T,RY=(C.b+.6)*T,ccy=(C.y+.5)*T;for(let t=0;drips.length<FALLS.drips*4&&t<400;t++){const x=cx+(Math.random()*2-1)*RX,y=ccy+(Math.random()*2-1)*RY;
    if(mass(x,y)>.15||ceil(x,y)-field.z(x,y)<55*k3)continue;drips.push(x,y,2.2+Math.random()*3.2,Math.random()*5);dz.push(ceil(x,y)-2,field.z(x,y)+.5)}
  const found=drips.length/4;while(drips.length<FALLS.drips*4){drips.push(-1e5,-1e5,9,0);dz.push(0,0)}
  {const x0=cx-(C.a+1.5)*T,y0=(C.y-C.b-1.5)*T,y1=yf+1.3*T,nx=Math.round((2*(C.a+1.5)*T)/S),ny=Math.round((y1-y0)/S),pos=[],idx=[];
    for(let j=0;j<=ny;j++)for(let i=0;i<=nx;i++){const x=x0+i*S,y=y0+j*S;pos.push(x,y,field.z(x,y)+.8)}
    for(let j=0;j<ny;j++)for(let i=0;i<nx;i++){const a=j*(nx+1)+i,b=a+nx+1,xs=x0+(i+.5)*S,ys=y0+(j+.5)*S;if(mass(xs,ys)>.42||field.wet&&field.wet(xs,ys)>.3)continue;idx.push(a,a+1,b,a+1,b+1,b)}
    const geo=new BufferGeometry();geo.setAttribute('position',new Float32BufferAttribute(pos,3));geo.setIndex(idx);const v4=[];for(let i=0;i<FALLS.drips;i++)v4.push(new Vector4(drips[i*4],drips[i*4+1],drips[i*4+2],drips[i*4+3]));
    add(new Mesh(geo,new ShaderMaterial(Object.assign({vertexShader:FOAM_V,fragmentShader:FLOOR_F,side:DoubleSide,uniforms:{uT:U.t,uMouthY:{value:yf},uCX:{value:cx},uMW:{value:1.5*T},uLight:U.light,uDrip:{value:v4}}},OVER))),1)}
  {const n=FALLS.drips,pos=[],aD=[],aZ=[];for(let i=0;i<n;i++){pos.push(drips[i*4],drips[i*4+1],0);aD.push(drips[i*4],drips[i*4+1],drips[i*4+2],drips[i*4+3]);aZ.push(dz[i*2],dz[i*2+1])}
    const geo=new BufferGeometry();geo.setAttribute('position',new Float32BufferAttribute(pos,3));geo.setAttribute('aD',new Float32BufferAttribute(aD,4));geo.setAttribute('aZ',new Float32BufferAttribute(aZ,2));
    add(new Points(geo,new ShaderMaterial(Object.assign({vertexShader:DRIP_V,fragmentShader:DRIP_F,uniforms:{uT:U.t,uH:U.H,uLight:U.light}},OVER))),5)}

  g.userData.update=o=>{if(o&&o.H)U.H.value=o.H};
  g.userData.info={lipZ,D,land,yf,drips:found};
  g.userData.dispose=()=>g.traverse(o=>{if(o.geometry)o.geometry.dispose();if(o.material)o.material.dispose()});
  return g}
