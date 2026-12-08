/* Weather and wind on the 3D landscape: one set of shared uniforms, and the shader pieces that use them.
   snow settles on everything that faces up, rain darkens the ground and lays puddles, wind bends plants and drives the
   water. The game eases the values (src/weather.js); nothing here touches the rules. */
import {Vector2,Vector4} from '../vendor/three.module.js';

export const WXU={snow:{value:0},wet:{value:0},rain:{value:0},wind:{value:.3},time:{value:0},
  // plants push aside (VOXEL_CAMERA_PLAN.md A5): up to 8 pushers, each x, y, radius, strength (0 is none)
  push:{value:Array.from({length:8},()=>new Vector4(0,0,0,0))}};
/* Voxel view: whatever stands between the camera and the hero thins out, so the hero is never hidden.
   hero: the local player's feet; on: 0 turns it off (DAYRIM_GFX.wallFade=false) */
export const VX_FADE={hero:{value:new Vector2(-1e6,-1e6)},on:{value:1},se:{value:Math.sin(40*Math.PI/180)},ce:{value:Math.cos(40*Math.PI/180)}};
export const NOISE_GLSL=`float wxh(vec2 p){p=fract(p*vec2(.1031,.1030));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.y);}
float wxn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(wxh(i),wxh(i+vec2(1.,0.)),f.x),mix(wxh(i+vec2(0.,1.)),wxh(i+vec2(1.,1.)),f.x),f.y);}`;
const H2=Math.SQRT1_2,R=`vec2(${H2},${-H2})`,U=`vec2(${-H2},${-H2})`;
/* a 4×4 ordered (Bayer) pattern: a pixel goes when its threshold is under the fade */
// the camera's pitch comes in as uFSe, uFCe, since the follow camera tilts
const FADE=`{vec2 d=vWx.xy-uHero;float u=dot(d,${U}),a=abs(dot(d,${R})),up=u*uFSe+vWx.z*uFCe;
float f=uFadeOn*step(u,-6.)*smoothstep(7.,12.,vWx.z)*smoothstep(-6.,2.,up)*(1.-smoothstep(52.,70.,up))*(1.-smoothstep(24.,42.,a));
if(f>.01){vec2 q=floor(gl_FragCoord.xy),r=floor(q/2.);float b=(mod(mod(q.x,2.)*2.+mod(q.y,2.)*3.,4.)*4.+mod(mod(r.x,2.)*2.+mod(r.y,2.)*3.,4.)+.5)/16.;if(b<f*.78)discard;}}`;
/* Patch a material for the landscape. sway: plants bend in the wind (needs the sway attribute); fade: thin out in front of
   the hero; ground: puddles and fine grain (a flat ground with no thickness); lit: takes snow and rain */
export function landMaterial(m,{sway=false,fade=false,ground=false,grain=ground,lit=true}={}){
  m.onBeforeCompile=sh=>{Object.assign(sh.uniforms,{uSnow:WXU.snow,uWet:WXU.wet,uRain:WXU.rain,uWind:WXU.wind,uT:WXU.time,uPush:WXU.push,uHero:VX_FADE.hero,uFadeOn:VX_FADE.on,uFSe:VX_FADE.se,uFCe:VX_FADE.ce});
    sh.vertexShader='varying vec3 vWx;uniform float uT,uWind;\n'+(sway?'attribute float sway;uniform vec4 uPush[8];\n':'')+sh.vertexShader
      .replace('#include <begin_vertex>','#include <begin_vertex>\n'+(sway?`#ifdef USE_INSTANCING
vec2 wp=instanceMatrix[3].xy;
#else
vec2 wp=vec2(0.);
#endif
{float wh=max(transformed.z,0.)/60.,g=sin(uT*(1.3+uWind*1.6)+wp.x*.031+wp.y*.023)*(1.4+uWind*2.6)+uWind*2.6*(.6+.4*sin(uT*.7+wp.x*.008-wp.y*.006));
float b=(wh*wh+wh*.12)*g*sway;transformed.x+=b;transformed.y+=b*.45;
vec2 pw=vec2(0.);for(int i=0;i<8;i++){vec4 q=uPush[i];if(q.w<=0.)continue;vec2 d=wp-q.xy;float l=length(d);if(l<q.z&&l>.001)pw+=d/l*(1.-l/q.z)*q.w;}
if(dot(pw,pw)>0.){
#ifdef USE_INSTANCING
mat3 im=mat3(instanceMatrix);vec3 lp=transpose(im)*vec3(pw,0.)/max(dot(im[0],im[0]),1e-4);
#else
vec3 lp=vec3(pw,0.);
#endif
float k=(wh*wh*1.6+wh*.3)*sway*18.;transformed.xy+=lp.xy*k;transformed.z-=length(lp.xy)*k*.25;}}`:''))
      .replace('#include <project_vertex>',`#include <project_vertex>
{vec4 w=vec4(transformed,1.);
#ifdef USE_INSTANCING
w=instanceMatrix*w;
#endif
vWx=(modelMatrix*w).xyz;}`);
    sh.fragmentShader='varying vec3 vWx;uniform float uSnow,uWet,uRain,uT,uFadeOn,uFSe,uFCe;uniform vec2 uHero;\n'+NOISE_GLSL+'\n'+sh.fragmentShader.replace('void main() {','void main() {\n'+(fade?FADE:''));
    if(lit)sh.fragmentShader=sh.fragmentShader.replace('#include <emissivemap_fragment>',`#include <emissivemap_fragment>
{float up=normal.z,n=wxn(vWx.xy*.06)*.6+wxn(vWx.xy*.21)*.4;
${grain?`vec2 gp=vWx.xy+vWx.z*vec2(.63,-.41);float gr=wxn(gp*.55)*.5+wxn(gp*1.3)*.5;diffuseColor.rgb*=${ground?'.87+.26*gr':'.48+.62*gr+.42*smoothstep(.25,.75,wxn(gp*.19+wxn(gp*.42)*1.6))'};`:''}
diffuseColor.rgb*=1.-uWet*(${ground?'.24':'.14'});
${ground?`float pud=smoothstep(.62,.76,wxn(vWx.xy*.021+7.)*.75+n*.25)*smoothstep(.15,.8,uWet);
if(pud>0.){vec2 c=vWx.xy/15.,i=floor(c),f=fract(c)-.5-.28*(vec2(wxh(i),wxh(i+9.))-.5);float ph=fract(uT*1.15+wxh(i+3.)),rr=length(f);
float ring=smoothstep(.045,0.,abs(rr-ph*.42))*(1.-ph)*uRain;diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.46,.56,.66),pud*.55)+ring*pud*.5;}`:''}
float sn=uSnow*smoothstep(.28,.62,up${ground?'':'*.9'}+(n-.5)*.5-(1.-uSnow)*.55);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.93,.96,1.)*(.93+.1*n),sn*${ground?(grain?'mix(.4,.84,smoothstep(.8,.96,diffuseColor.a))*(.86+.2*n)':'(.5+.2*n)'):'.94'});}`)};
  m.customProgramCacheKey=()=>'land'+(sway?1:0)+(fade?1:0)+(ground?1:0)+(grain?1:0)+(lit?1:0);
  return m}
