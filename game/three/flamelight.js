/* What lights a castle, a watchtower and the barracks (owner 2027-01-02: "the only thing that lights up the castle is flames/candles decorates there, inside and outside", "also the
   barracks", "so there will be an area of dim"). Every flame on a building is a source of its own, worked out in the building's own material: near a torch the stone is bright and warm,
   far from all of them it is dim. No lights are added to the scene (they would cost everything else too). Indoors that is all there is, by day as by night; outdoors the sun still
   shines by day, and at night only a little of the sky is left. What burns indoors does not light the outside, and the other way round.
   flamesOf(M) reads the flames once a model is built; fireLit(material, U) puts their light into a material; litAt(U, x, y, z) is the light at one place, for whoever stands there. */
import {Vector3,Vector4,Color} from '../vendor/three.module.js';
import {FLU} from './fires.js';
export const LITF={max:24,/* sources nearer to each other than this are one (a hearth, a ring of candles) */join:30,/* how strong: a torch is 1; the most one source may have */torch:17,cap:3.2,
  /* how far a torch reaches: at this distance it has half its strength */half:66,/* the light of day and sky that is left: indoors; outdoors at night. day, out: how strong the flames outdoors are by day (the sun is stronger) and at night */day:.22,out:1.15,inside:.19,night:.4,power:{hero:1.15,villain:1.5},col:{hero:0xffb066,villain:0xff8a4e},still:{value:0},dark:{value:0},/* whose light falls on the furniture (the barracks), and the buildings of this picture */room:null,now:[],/* the furniture's candles that burn: [x,y,z,strength] in the world */candles:[]};
const N=LITF.max;
/* shape: {hx,hy: half the room's size to the middle of its walls, r: round instead, top: where the roof begins, rise: how much higher its ridge is, along: 'x' or 'y', the way the ridge runs (without it the roof is no straight slope)} */
export function fireU(fac,shape){return{n:0,shape,uFl:{value:Array.from({length:N},()=>new Vector4(0,0,0,0))},uFn:{value:0},uFc:{value:new Color(LITF.col[fac])},uFp:{value:LITF.power[fac]},uFbox:{value:new Vector4(shape.r||shape.hx,shape.r||shape.hy,shape.r?1:0,shape.top)},uFrf:{value:new Vector3(shape.rise||0,shape.along==='y'?1/(shape.hx+6):0,shape.along==='x'?1/(shape.hy+5):0)},uFat:{value:new Vector3()},uFT:FLU.time,uFs:LITF.still,uFd:LITF.dark}}
export const inRoom=(S,x,y)=>S.r?Math.hypot(x,y)<S.r:Math.abs(x)<S.hx&&Math.abs(y)<S.hy;
/* M.flames of a model that stands at the origin: [x,y,z,strength] with a minus for those outside */
export function flamesOf(M,U){M.root.updateMatrixWorld(true);const L=[],v=new Vector3();for(const m of M.flames)if(m.userData.list)for(const [x,y,z,h] of m.userData.list){v.set(x,y,z+h*.45).applyMatrix4(m.matrixWorld);const inn=inRoom(U.shape,v.x,v.y)&&v.z<U.shape.top+(U.shape.rise||0)+5,s=h/LITF.torch;
    const o=L.find(o=>o.inn===inn&&Math.hypot(o.x-v.x,o.y-v.y,o.z-v.z)<LITF.join*(o.s>1.5?1.3:1));if(o){const k=s/(o.s+s);o.x+=(v.x-o.x)*k;o.y+=(v.y-o.y)*k;o.z+=(v.z-o.z)*k;o.s+=s}else L.push({x:v.x,y:v.y,z:v.z,s,inn})}
  L.sort((a,b)=>b.s-a.s);U.list=L.slice(0,N).map(o=>[o.x,o.y,o.z,Math.min(LITF.cap,Math.pow(o.s,.8))*(o.inn?1:-1)]);return setFires(U)}
/* more: candles that were lit by hand (the furniture's), in the world: [x,y,z,strength] */
export function setFires(U,more=[]){const a=U.uFat.value;let n=0;for(const o of U.list)U.uFl.value[n++].set(...o);for(const [x,y,z,s] of more)if(n<N)U.uFl.value[n++].set(x-a.x,y-a.y,z-a.z,s);U.uFn.value=n;return U}
const GLSL=`uniform vec4 uFl[${N}];uniform int uFn;uniform vec3 uFc,uFat,uFrf;uniform vec4 uFbox;uniform float uFp,uFT,uFs,uFd;varying vec3 vFw,vFo;
float fTop(vec2 p){return uFbox.w+uFrf.x*(1.-abs(p.x)*uFrf.y-abs(p.y)*uFrf.z);}
bool fIn(vec3 p,vec3 n){return (uFbox.z>.5?length(p.xy)<uFbox.x:abs(p.x)<uFbox.x&&abs(p.y)<uFbox.y)&&!(p.z>uFbox.w&&(p.z>fTop(p.xy)+8.||n.z>.25&&(uFrf.y+uFrf.z<=0.||p.z>fTop(p.xy)-20.)));}
vec3 fireLight(vec3 p,vec3 n,bool inn){float s=0.;for(int i=0;i<${N};i++){if(i>=uFn)break;vec4 f=uFl[i];if((f.w>0.)!=inn)continue;vec3 d=f.xyz-p;float l=length(d),q=l/${LITF.half.toFixed(1)};
    s+=abs(f.w)*(.22+.78*max(0.,dot(n,d)/max(l,1.)))/(1.+q*q*(1.+.25*q))*(1.+uFs*(.07*sin(uFT*9.+float(i)*2.3)+.05*sin(uFT*14.7+float(i)*4.1)));}
  return uFc*s*uFp;}`;
/* windows: the panes in the walls (the lit attribute); glow: what in the shader says that a part shines by itself and keeps doing so */
export function fireLit(m,U,{windows=true,glow=''}={}){const was=m.onBeforeCompile,key=m.customProgramCacheKey();m.onBeforeCompile=(sh,r)=>{was(sh,r);for(const k in U)if(k[0]==='u')sh.uniforms[k]=U[k];
    sh.vertexShader='varying vec3 vFw,vFo;\n'+sh.vertexShader.replace('#include <project_vertex>','#include <project_vertex>\nvFw=(modelMatrix*vec4(transformed,1.)).xyz;vFo=mat3(modelMatrix)*objectNormal;');
    sh.fragmentShader=GLSL+'\n'+sh.fragmentShader.replace('#include <lights_fragment_end>',`#include <lights_fragment_end>
  vec3 fP=vFw-uFat,fN=normalize(vFo);bool fI=fIn(fP+fN*1.5,fN);float fK=fI?${LITF.inside.toFixed(2)}:mix(1.,${LITF.night.toFixed(2)},uFd);
  reflectedLight.directDiffuse*=fK;reflectedLight.indirectDiffuse*=fK;totalEmissiveRadiance*=${glow?`mix(fK,1.,${glow})`:'fK'};reflectedLight.directDiffuse+=diffuseColor.rgb*min(fireLight(fP,fN,fI)*(fI?1.:mix(${LITF.day.toFixed(2)},${LITF.out.toFixed(2)},uFd)),fI?vec3(1.1):vec3(1.7));`)
      // the panes of a window: daylight comes through them into the room; at night they are dark from inside, and from outside the fires shine through
      .replace('outgoingLight=mix(outgoingLight,diffuseColor.rgb*(1.+uGlow),vLit.y);',windows?'{bool fW=uFbox.z>.5?length(fP.xy)>uFbox.x-4.:abs(fP.x)>uFbox.x-9.||abs(fP.y)>uFbox.y-9.;outgoingLight=mix(outgoingLight,diffuseColor.rgb*(1.+uGlow)*(fW&&fI?mix(1.,.16,uFd):1.),vLit.y);}':'outgoingLight=mix(outgoingLight,diffuseColor.rgb*(1.+uGlow),vLit.y);')};
  m.customProgramCacheKey=()=>'firelit'+(windows?1:0)+key;return m}
/* the light on whoever stands at (x,y,z) of the world: where it comes from, as one lamp a step away, and how much there is */
export function litAt(U,x,y,z){const a=U.uFat.value,px=x-a.x,py=y-a.y,pz=z-a.z;if(!inRoom(U.shape,px,py))return null;let s=0,dx=0,dy=0,dz=0;for(let i=0;i<U.uFn.value;i++){const f=U.uFl.value[i];if(f.w<=0)continue;const X=f.x-px,Y=f.y-py,Z=f.z-pz,l=Math.max(1,Math.hypot(X,Y,Z)),q=l/LITF.half,k=f.w/(1+q*q*(1+.25*q));s+=k;dx+=X/l*k;dy+=Y/l*k;dz+=Z/l*k}
  const l=Math.hypot(dx,dy,dz)||1;return{x:x+dx/l*70,y:y+dy/l*70,z:z+Math.max(20,dz/l*70),s:s*U.uFp.value,col:'#'+U.uFc.value.getHexString()}}
