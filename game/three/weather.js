/* Weather and wind on the 3D landscape: one set of shared uniforms, and the shader pieces that use them.
   snow settles on everything that faces up, rain darkens the ground and lays puddles, wind bends plants and drives the
   water. The game eases the values (src/weather.js); nothing here touches the rules. */
import {VLY_GLSL,VLY_LAND,VLY_GROUND,VLY_PLANT,VLY_BED} from './rich.js';
import {Vector2,Vector3,Vector4,DataTexture,LinearFilter,RepeatWrapping} from '../vendor/three.module.js';

export const WXU={snow:{value:0},wet:{value:0},rain:{value:0},wind:{value:.3},time:{value:0},
  // where the wind blows, on the ground (world units; length 1, or less while it turns round)
  wdir:{value:new Vector2(-Math.SQRT1_2,Math.SQRT1_2)},
  // plants push aside (VOXEL_CAMERA_PLAN.md A5): up to 16 pushers (players, enemies, villagers and animals), each x, y, radius, strength (0 is none)
  push:{value:Array.from({length:16},()=>new Vector4(0,0,0,0))},
  // bodies in the water (up to 8): x, y, how much they stir it (0 is none), and 1 just after they land in it
  wade:{value:Array.from({length:8},()=>new Vector4(0,0,0,0))},
  // under the clear water (GRAPHIC_UP_PLAN Phase 7; land.js sets them for each stage): the water's surface, what its colour does to what lies
  // deep in it, and how strongly the light ripples over the bed
  wz:{value:0},wabs:{value:new Vector3(1,1,1)},caus:{value:0}};
/* Gusts (owner 2026-12-22: "when wind blows to that part, only that part moves"). The wind is a patchy map that drifts over the land
   downwind: plants under a patch bend, rock and flutter, those between patches stand nearly still, and every area rocks at its own moment.
   All plants read it from one small repeating picture: r the large patches, g their ragged edges, b each area's own moment.
   N: pixels a side, cells: patches a side; big, small, area: world units one whole picture covers (so a patch is about big/cells across);
   from, to: how much of the patches is wind; v: how fast they travel in units a second, still air and more per wind; beat: how far apart the
   areas' moments lie (radians) */
export const GUST={N:128,cells:16,big:4300,small:2100,area:3400,from:.36,to:.76,v:[34,58],beat:13};
const gustPx=(()=>{const {N,cells:C}=GUST,px=new Uint8Array(N*N*4),h=(x,y,k)=>{let n=(((x%C)+C)%C)*374761393+(((y%C)+C)%C)*668265263+k*974634777|0;n=Math.imul(n^n>>>13,1274126177);return((n^n>>>16)>>>0)/4294967296},s=t=>t*t*(3-2*t);
  for(let y=0;y<N;y++)for(let x=0;x<N;x++)for(let k=0;k<4;k++){const u=x/N*C,v=y/N*C,i=Math.floor(u),j=Math.floor(v),a=s(u-i),b=s(v-j),n=(h(i,j,k)*(1-a)+h(i+1,j,k)*a)*(1-b)+(h(i,j+1,k)*(1-a)+h(i+1,j+1,k)*a)*b;px[(y*N+x)*4+k]=Math.round(n*255)}return px})();
{const t=new DataTexture(gustPx,GUST.N,GUST.N);t.wrapS=t.wrapT=RepeatWrapping;t.minFilter=t.magFilter=LinearFilter;t.needsUpdate=true;WXU.gustT={value:t}}
// gust: x, y how far the patches have drifted; z the wind added up over time, so a change of wind changes how fast plants rock and never makes them jump
WXU.gust={value:new Vector3()};
let gustAt0=null;
export function gustStep(time){const U=WXU.gust.value,w=WXU.wind.value,d=WXU.wdir.value,dt=gustAt0===null?0:Math.max(0,Math.min(.1,time-gustAt0)),v=GUST.v[0]+GUST.v[1]*w;gustAt0=time;U.x+=d.x*v*dt;U.y+=d.y*v*dt;U.z+=w*dt}
/* the wind at a spot, 0 still to 1 full, and that area's own moment: the same sums as the plants' shader (GUST_GLSL) */
export function gustAt(x,y){const N=GUST.N,px=(u,v,k)=>{u=u*N-.5;v=v*N-.5;const i=Math.floor(u),j=Math.floor(v),a=u-i,b=v-j,q=(m,n)=>gustPx[((((n%N)+N)%N)*N+((m%N)+N)%N)*4+k]/255;return(q(i,j)*(1-a)+q(i+1,j)*a)*(1-b)+(q(i,j+1)*(1-a)+q(i+1,j+1)*a)*b},g=WXU.gust.value;
  const n=px((x-g.x)/GUST.big,(y-g.y)/GUST.big,0)*.86+px((x-g.x*1.2)/GUST.small,(y-g.y*1.2)/GUST.small,1)*.14,t=Math.max(0,Math.min(1,(n-GUST.from)/(GUST.to-GUST.from)));return[t*t*(3-2*t),px(x/GUST.area,y/GUST.area,2)*GUST.beat]}
export const GUST_GLSL=`uniform sampler2D uGustT;uniform vec3 uGust;
vec2 gustAt(vec2 p){float n=texture2D(uGustT,(p-uGust.xy)/${GUST.big.toFixed(1)}).r*.86+texture2D(uGustT,(p-uGust.xy*1.2)/${GUST.small.toFixed(1)}).g*.14;
  return vec2(smoothstep(${GUST.from.toFixed(3)},${GUST.to.toFixed(3)},n),texture2D(uGustT,p/${GUST.area.toFixed(1)}).b*${GUST.beat.toFixed(1)});}
`;
/* The height of the land (three/land.js sets it when the landscape is built; flat until then). z: the ground itself;
   stand: where a body's feet go (a bridge's deck, the water's surface, else the ground); water: the water's surface;
   wet: a water tile (where the rules make you wade). */
export const GROUND={z:()=>0,stand:()=>0,top:()=>0,tone:null,water:0,wet:()=>false,ceil:null};
/* Voxel view: whatever stands between the camera and the hero thins out, so the hero is never hidden.
   hero: the local player's feet; on: 0 turns it off (DAYRIM_GFX.wallFade=false) */
/* fr, fu: the camera's right and forward along the ground (third person turns them); back: how far behind the hero the camera
   stands (only what is between them fades; far for the views from above). tp (third person, 2026-12-12): what is in the way opens
   like a window instead: a soft cone from the camera to a little wider than the hero (cone: its slope), at every height, and all
   that is right in front of the lens. So the camera can stay where it is beside a hill rather than jump over it or in to the hero. */
/* hz: how high the ground is under the hero (on a hill what lies lower than the feet stays) */
export const VX_FADE={hero:{value:new Vector2(-1e6,-1e6)},hz:{value:0},on:{value:1},se:{value:Math.sin(40*Math.PI/180)},ce:{value:Math.cos(40*Math.PI/180)},fr:{value:new Vector2(Math.SQRT1_2,-Math.SQRT1_2)},fu:{value:new Vector2(-Math.SQRT1_2,-Math.SQRT1_2)},back:{value:1e5},tp:{value:0},cone:{value:.3},cave:{value:new Vector4(0,0,-1,-1)},caveOn:{value:0},eye:{value:new Vector4(0,.55,.83,0)}};
/* eye: where the camera is (w 1), or the way it looks from (w 0) in the views from above. The scene's camera carries the whole view in its
   projection and stands at the origin, so the shaders' cameraPosition is no use: world.js sets this each frame */
/* the new land's plants (Z-354) go on thinning out by the waterfall, where its cliff does not */
export const PLANT_THIN={on:{value:1},hz:VX_FADE.hz,back:VX_FADE.back};
export const NOISE_GLSL=`float wxh(vec2 p){p=fract(p*vec2(.1031,.1030));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.y);}
float wxn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(wxh(i),wxh(i+vec2(1.,0.)),f.x),mix(wxh(i+vec2(0.,1.)),wxh(i+vec2(1.,1.)),f.x),f.y);}`;
/* a 4×4 ordered (Bayer) pattern: a pixel goes when its threshold is under the fade */
// the camera's pitch comes in as uFSe, uFCe, since the follow camera tilts
const FADE=`{vec2 d=vWx.xy-uHero;float u=dot(d,uFU),a=abs(dot(d,uFR)),hz=vWx.z-uHeroZ,up=u*uFSe+hz*uFCe;
float f=uFadeOn*step(u,-6.)*step(-uFBack,u)*smoothstep(7.,12.,hz)*smoothstep(-6.,2.,up)*(1.-smoothstep(52.,70.,up))*(1.-smoothstep(24.,42.,a));float k=.78;
if(uFTp>.5){float w=u+uFBack-30.,c=max(w,0.)*uFCone;k=1.03;f=uFadeOn*step(u,-9.)*smoothstep(7.,12.,hz)*max(1.-smoothstep(c*.75+6.,c*1.2+20.,a),1.-smoothstep(24.,58.,w));}
bool inCave=vWx.x>uCave.x&&vWx.x<uCave.z&&vWx.y>uCave.y&&vWx.y<uCave.w;
if(inCave){if(uFTp>.5&&uEye.w>.5)f*=1.-smoothstep(uEye.z+4.,uEye.z+16.,vWx.z);else f=max(f,uFadeOn*uCaveOn*smoothstep(16.,28.,vWx.z));}
if(f>.01){vec2 q=floor(gl_FragCoord.xy),r=floor(q/2.);float b=(mod(mod(q.x,2.)*2.+mod(q.y,2.)*3.,4.)*4.+mod(mod(r.x,2.)*2.+mod(r.y,2.)*3.,4.)+.5)/16.;if(b<f*k)discard;}}`;
/* Indoors nothing thins out in third person but what stands in a small room (the barracks' furniture, 2026-12-24): it has a switch and a distance of its own
   (world.js sets them each frame; near: so many units nearer than a plant a thing may come to the lens; low: what is no higher than a table stays; cut: x0,y0,x1,y1, what lies beyond
   is not drawn: with your back to a wall the lens stands outside it and looks through). thinMaterial: the same for a joined body's material (fade false: only the cut) */
export const NO_CUT=[-1e9,-1e9,1e9,1e9],ROOM_THIN={on:{value:0},back:{value:1e5},hz:{value:0},near:16,low:24,cut:{value:new Vector4(...NO_CUT)}};
export function thinMaterial(m,fade=true){const was=m.onBeforeCompile;m.onBeforeCompile=(sh,q)=>{was(sh,q);Object.assign(sh.uniforms,{uHero:VX_FADE.hero,uHeroZ:ROOM_THIN.hz,uFadeOn:ROOM_THIN.on,uFSe:VX_FADE.se,uFCe:VX_FADE.ce,uFR:VX_FADE.fr,uFU:VX_FADE.fu,uFBack:ROOM_THIN.back,uFTp:VX_FADE.tp,uFCone:VX_FADE.cone,uCave:VX_FADE.cave,uCaveOn:VX_FADE.caveOn,uEye:VX_FADE.eye,uCut:ROOM_THIN.cut});
    sh.vertexShader='varying vec3 vWx;\n'+sh.vertexShader.replace('#include <project_vertex>','#include <project_vertex>\nvWx=(modelMatrix*vec4(transformed,1.)).xyz;');
    sh.fragmentShader='varying vec3 vWx;uniform float uHeroZ,uFadeOn,uFSe,uFCe,uFBack,uFTp,uFCone,uCaveOn;uniform vec2 uHero,uFR,uFU;uniform vec4 uCave,uEye,uCut;\n'+sh.fragmentShader.replace('void main() {','void main() {\nif(vWx.x<uCut.x||vWx.y<uCut.y||vWx.x>uCut.z||vWx.y>uCut.w)discard;\n'+(fade?FADE:''))};m.customProgramCacheKey=()=>fade?'thin':'cut';return m}
/* Patch a material for the landscape. sway: plants bend in the wind (needs the sway attribute); fade: thin out in front of
   the hero; ground: puddles and fine grain (a flat ground with no thickness); lit: takes snow and rain */
export function landMaterial(m,{sway=false,fade=false,ground=false,grain=ground,lit=true,thin=VX_FADE,rich=null,beds=false}={}){
  m.onBeforeCompile=sh=>{if(rich)Object.assign(sh.uniforms,rich.u);Object.assign(sh.uniforms,{uWZ:WXU.wz,uWAbs:WXU.wabs,uCaus:WXU.caus,uSnow:WXU.snow,uWet:WXU.wet,uRain:WXU.rain,uWind:WXU.wind,uWDir:WXU.wdir,uGustT:WXU.gustT,uGust:WXU.gust,uT:WXU.time,uPush:WXU.push,uHero:VX_FADE.hero,uHeroZ:thin.hz,uFadeOn:thin.on,uFSe:VX_FADE.se,uFCe:VX_FADE.ce,uFR:VX_FADE.fr,uFU:VX_FADE.fu,uFBack:thin.back,uFTp:VX_FADE.tp,uFCone:VX_FADE.cone,uCave:VX_FADE.cave,uCaveOn:VX_FADE.caveOn,uEye:VX_FADE.eye});
    sh.vertexShader='varying vec3 vWx;uniform float uT,uWind;\n'+(sway?'attribute float sway;uniform vec4 uPush[16];uniform vec2 uWDir;\n'+GUST_GLSL:'')+sh.vertexShader
      .replace('#include <begin_vertex>','#include <begin_vertex>\n'+(sway?`#ifdef USE_INSTANCING
vec2 wp=instanceMatrix[3].xy;
#else
vec2 wp=vec2(0.);
#endif
#ifdef USE_INSTANCING
mat3 wxIm=mat3(instanceMatrix);mat3 toL=transpose(wxIm)/max(dot(wxIm[0],wxIm[0]),1e-4);
#else
mat3 toL=mat3(1.);
#endif
/* Wind (2026-12-08). Every plant bends the same way, downwind (uWDir), never each its own way. Gusts cross the land
   downwind in patches (GUST): a plant bends, rocks and flutters while one passes over it and is nearly still between them. Each area
   rocks at its own moment (ga.y), each plant a little off from its neighbours (own). uGust.z is the wind added up over time. sway above 3 marks a short plant (grass, ferns, flowers, reeds): it bends
   from 14 units up rather than 60, so it moves as much as a tree does. */
{float sw=sway,H=60.,HP=60.;if(sw>3.){sw-=4.;H=14.;HP=30.;}
float z=max(transformed.z,0.),wh=min(z/H,H<20.?1.5:9.),prof=(wh*wh+wh*.12)*sw;
vec2 wd=uWDir;float wl=length(wd);vec2 wn=wl>.001?wd/wl:vec2(.7071,-.7071),pp=vec2(-wd.y,wd.x);
vec2 ga=gustAt(wp);float gu=ga.x,own=fract(sin(dot(wp,vec2(12.9898,78.233)))*43758.5453)*1.5,g2=.5+.5*sin(uT*2.3+uGust.z*1.4+ga.y*1.7+own);
float os=sin(uT*1.5+uGust.z*1.8+ga.y+own)*(.9+uWind*1.3)*(.2+1.2*gu),lean=uWind*(.6+4.6*gu+1.6*g2*gu)+smoothstep(.4,1.3,uWind)*(1.5+8.*gu);
vec2 bw=wd*(lean+os*.55)+pp*os*.25+(1.-wl)*vec2(.7071,-.7071)*os*.6;
vec3 lb=toL*vec3(bw*prof,0.);transformed.xy+=lb.xy;transformed.z-=min(dot(lb.xy,lb.xy)/(2.*max(z,4.)),z*.3);
float fl=sw*smoothstep(.12,.45,wh)*(uWind*uWind*.9+uWind*.35)*(.15+1.35*gu);
if(fl>0.){vec3 q=transformed*.37+vec3(wp*.05,0.);
transformed+=vec3(sin(uT*5.+uGust.z*6.+q.x+q.y*1.3),sin(uT*5.7+uGust.z*6.+q.y+q.z*1.7),.6*sin(uT*6.3+uGust.z*5.+q.z+q.x*1.1))*fl;}
vec2 pw=vec2(0.);for(int i=0;i<16;i++){vec4 q=uPush[i];if(q.w<=0.)continue;vec2 d=wp-q.xy;float l=length(d);if(l<q.z&&l>.001)pw+=d/l*(1.-l/q.z)*q.w;}
if(dot(pw,pw)>0.){vec3 lp=toL*vec3(pw,0.);float hp=z/HP,k=(hp*hp*1.6+hp*.3)*sw*18.;transformed.xy+=lp.xy*k;transformed.z-=length(lp.xy)*k*.25;}}`:''))
      .replace('#include <project_vertex>',`#include <project_vertex>
{vec4 w=vec4(transformed,1.);
#ifdef USE_BATCHING
w=batchingMatrix*w;
#endif
#ifdef USE_INSTANCING
w=instanceMatrix*w;
#endif
vWx=(modelMatrix*w).xyz;}`);
    sh.fragmentShader='varying vec3 vWx;uniform vec3 uWAbs;uniform float uWZ,uCaus,uSnow,uWet,uRain,uT,uHeroZ,uFadeOn,uFSe,uFCe,uFBack,uFTp,uFCone,uCaveOn;uniform vec2 uHero,uFR,uFU;uniform vec4 uCave,uEye;\n'+NOISE_GLSL+'\n'+(rich?'uniform vec2 uVSnow;uniform sampler2D uVMask;\n':'')+(rich?sh.fragmentShader.replace('void main() {',VLY_GLSL+'void main() {'):sh.fragmentShader).replace('void main() {','void main() {\n'+(fade?FADE:''));
    if(lit)sh.fragmentShader=sh.fragmentShader.replace('#include <emissivemap_fragment>',`#include <emissivemap_fragment>
${rich?{land:VLY_LAND,ground:VLY_GROUND,plant:VLY_PLANT}[rich.k]:''}{float up=normal.z,n=wxn(vWx.xy*.06)*.6+wxn(vWx.xy*.21)*.4,uw=smoothstep(uWZ-1.,uWZ-6.,vWx.z);
${grain&&!(rich&&rich.k==='land')?`vec2 gp=${beds?'mix(vec2((vWx.x+vWx.y)*.22,vWx.z*1.6+wxn(vWx.xy*.03)*26.),vWx.xy,smoothstep(.62,.82,up))':'vWx.xy+vWx.z*vec2(.63,-.41)'};float gr=wxn(gp*.55)*.5+wxn(gp*1.3)*.5;diffuseColor.rgb*=${ground?'.87+.26*gr':'.48+.62*gr+.42*smoothstep(.25,.75,wxn(gp*.19+wxn(gp*.42)*1.6))'};`:''}
${ground?'{float hz=clamp(vWx.z/5.,-1.,1.);diffuseColor.rgb*=hz>0.?mix(vec3(1.),vec3(1.12,1.09,.94),hz):mix(vec3(1.),vec3(.84,.9,.94),-hz);}':''}
diffuseColor.rgb*=1.-uWet*(${ground?'.24':'.14'});
${ground?`/* Z-231: lava in the cracks of the Last Night glows of itself: the picture marks it (alpha .39) */float lava=smoothstep(.62,.45,diffuseColor.a);totalEmissiveRadiance+=diffuseColor.rgb*lava*(.85+.25*sin(uT*1.3+vWx.x*.02+vWx.y*.031));
float pud=smoothstep(.62,.76,wxn(vWx.xy*.021+7.)*.75+n*.25+smoothstep(-1.,-3.5,vWx.z)*.32)*smoothstep(.15,.8,uWet)*(1.-uw);
if(pud>0.){vec2 c=vWx.xy/15.,i=floor(c),f=fract(c)-.5-.28*(vec2(wxh(i),wxh(i+9.))-.5);float ph=fract(uT*1.15+wxh(i+3.)),rr=length(f);
float ring=smoothstep(.045,0.,abs(rr-ph*.42))*(1.-ph)*uRain;diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.46,.56,.66),pud*.55)+ring*pud*.5;}`:''}
float sn=uSnow*(1.-uw)*smoothstep(.28,.62,up${ground?'':'*.9'}+(n-.5)*.5-(1.-uSnow)*.55);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.93,.96,1.)*(.93+.1*n),sn*${ground?(grain?'mix(.4,.84,smoothstep(.8,.96,diffuseColor.a))*(.86+.2*n)':'(.5+.2*n)'):'.94'});
${rich?VLY_BED(ground):`if(uw>0.){float dd=uWZ-vWx.z;vec2 ca=vWx.xy*.07+vec2(uT*.14,-uT*.09),cb=vWx.xy*.095+vec2(-uT*.1,uT*.13);float m=wxn(ca)+wxn(cb+3.7),cs=1.-smoothstep(0.,.09,abs(m-1.));
diffuseColor.rgb*=1.+cs*uCaus*.6*uw*(1.-.6*smoothstep(4.,24.,dd));diffuseColor.rgb*=mix(vec3(1.),uWAbs,uw*(.25+.75*smoothstep(0.,18.,dd)));}`}}`)};
  m.customProgramCacheKey=()=>'land'+(sway?1:0)+(fade?1:0)+(ground?1:0)+(grain?1:0)+(lit?1:0)+(rich?rich.k:'')+(beds?'beds':'');
  return m}
