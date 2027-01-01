/* Water (GRAPHIC_UP_PLAN Phase 7, 2026-12-17: clear spring water). The surface only adds light to what lies under it (screen blending):
   the sky reflected at a slant, the trees on the banks darkening that reflection near the shore, the sun's glints, a faint tint of the
   water's own colour, foam and rings. So the bed, its stones and plants and the fish show through all the way across; the bed itself
   takes the water's colour with depth and carries the light rippling over it (land.js, landMaterial in weather.js). The current flows
   down the river (st.river) and the lakes lie still. The shape comes from a small picture of which tiles are water, read smoothly, so
   shores are curves instead of tile corners. The alpha written stays .34: the post pass knows water by it (post.js). */
import {BufferGeometry,Float32BufferAttribute,Mesh,ShaderMaterial,Color,Vector2,Vector3,Vector4,Uniform,DataTexture,RGBAFormat,UnsignedByteType,LinearFilter,ClampToEdgeWrapping,
  CustomBlending,AddEquation,OneFactor,ZeroFactor,OneMinusSrcColorFactor} from '../vendor/three.module.js';
import {WXU,NOISE_GLSL,GROUND} from './weather.js';
import {riverLook,shoreDistance} from './river.js';
import {vlyOf} from './rich.js';

const VERT=`varying vec2 vW;varying vec3 vP;void main(){vW=position.xy;vec4 p=modelMatrix*vec4(position,1.);vP=p.xyz;gl_Position=projectionMatrix*viewMatrix*p;}`;
const FRAG=`#ifdef VLY
#define VLINE .4*light*wxn(vW*.06+t*.1)
#else
#define VLINE .4
#endif
uniform vec3 deep,shallow,foam,hi,skyc,sunc,sun,floatc;uniform float t,light,glow,px,wind,rain,snow,flow,floats;uniform vec2 size;uniform sampler2D field;uniform vec4 wade[8],eye;varying vec2 vW;varying vec3 vP;
${NOISE_GLSL}
#ifdef VLY
/* the new river (Z-354, rich.js VLY.river): the bed under it takes the colours of the depth (VLY_BED), so its face only carries ripples, the sky at a flat angle, the glitter under
   the sun that stands in the sky, and white water. vR: how high the ripples go in the current and in still water, how much sky, how much glitter. skK: dawn or dusk, sunlight, how much moon;
   the last number is 1 in Enhanced, whose reflections are its own (post.js) */
uniform vec4 vR,skK;uniform vec3 skyz,ssun,scol;
float vlyH(vec2 q){return wxn(q*1.6)*.62+wxn(q.yx*3.9+5.)*.28+wxn(q*9.5+11.)*.1;}
vec2 vlyTilt(vec2 q,float h){const float e=.07;return vec2(h-vlyH(q+vec2(e,0.)),h-vlyH(q+vec2(0.,e)))/e;}
#endif
float rip(vec2 q){return wxn(q*.07)*.6+wxn(q*.19+3.)*.4;}
void main(){
  vec2 w=px>0.?floor(vW/px)*px:vW;
  vec4 F=texture2D(field,w/size);
  float n=wxn(w*.045)*.65+wxn(w*.13)*.35,e=F.r+(n-.5)*.09-.5;
  if(e<0.)discard;
  float sp=1.+wind*1.3,dist=F.g*8.,open=smoothstep(.4,2.6,dist);
  // the current: down the river (F.b how strong, F.a its lean east or west), in two layers that take turns so it never jumps back;
  // the lakes lie still and only the wind moves them
  vec2 fdn=normalize(vec2((F.a-.5)*2.,1.)),fd=fdn*F.b*flow,pr=vec2(fdn.y,-fdn.x),dr=vec2(t*.11,-t*.07)*sp;
  float p0=fract(t*.5),p1=fract(t*.5+.5),wb=abs(1.-2.*p0);
  vec2 q0=vW-fd*p0*20.,q1=vW-fd*p1*20.+vec2(37.,11.);
#ifdef VLY
  vec2 a0=(q0+dr*9.)/40.,a1=(q1+dr*9.)/40.;float far=length(fwidth(vW))/40.,quiet=1./(1.+far*9.),calm=mix(vR.y,vR.x,F.b)*(1.+.9*wind)*(1.+.5*rain)*quiet;
  vec2 tl=mix(vlyTilt(a0,vlyH(a0)),vlyTilt(a1,vlyH(a1)),wb)/max(.72,sqrt(wb*wb+(1.-wb)*(1.-wb)));vec3 N=normalize(vec3(tl*calm,1.));
  vec3 V=eye.w>.5?normalize(eye.xyz-vP):normalize(eye.xyz);float low=pow(1.-clamp(dot(N,V),0.,1.),4.),tr=(1.-smoothstep(.4,2.,dist+(wxn(w*.02)-.5)*1.6))*(1.-glow)*(1.-.5*low);
  vec3 R=reflect(-V,N);R.z=abs(R.z);vec3 sk=mix(skyc,skyz,pow(clamp(R.z*1.8,0.,1.),.6)),c=shallow*.05*light;
  float toSun=max(dot(R,ssun),0.),up=smoothstep(-.02,.05,ssun.z);sk+=scol*(pow(toSun,9.)*.34*skK.x+pow(toSun,40.)*.3*skK.y)*up;
  if(skK.w<.5)c+=sk*(.07+vR.z*low)*mix(1.,.34,tr);else c+=skyc*.85*mix(1.,.28,tr)*min(.55,.02+.98*low)*light;
  // glitter: broken into sparks near the eye, a shining path farther off
  float sp1=pow(toSun,260.)*2.2+pow(toSun,60.)*.22,tw=smoothstep(.5,.85,wxn(vW*.5+vec2(t*2.3,-t*1.7)));c+=scol*min(sp1*mix(.35+1.5*tw,1.,smoothstep(.02,.12,far))*vR.w*max(skK.y,skK.z*.3)*up,2.6);
  // white water: where the river runs over shallow stones it breaks, torn by the current, and round the pool of the falls
  float sh=smoothstep(.56,.72,wxn(vW*.0085+41.)*.8+wxn(vW*.03)*.2)*smoothstep(.15,.7,F.b)*smoothstep(.1,.5,dist);
  if(sh>.01){vec2 K1=vec2(.17,.055),K2=vec2(.5,.19);float tn=mix(wxn(q0*K1)*.55+wxn(q0*K2+4.)*.45,wxn(q1*K1)*.55+wxn(q1*K2+4.)*.45,wb);
    float fm=smoothstep(.66-.16*sh,.84-.14*sh,tn)*sh;c=mix(c,foam*light,fm*.8);}
#else
  float h=mix(rip(q0+dr*14.),rip(q1+dr*14.),wb)+wxn(vW*.018+t*.05*sp)*.5;
  // the surface's tilt, from how the ripples change across the pixel
  vec3 Q=vec3(vW,h*(.55+.9*wind+F.b*flow*.45)),N=normalize(cross(dFdx(Q),dFdy(Q)));if(N.z<0.)N=-N;
  vec3 V=eye.w>.5?normalize(eye.xyz-vP):normalize(eye.xyz);
  float fr=.02+.98*pow(1.-clamp(dot(N,V),0.,1.),5.);
  // the trees on the banks reflect dark near the shore; farther out it is the sky
  float tr=(1.-smoothstep(.5,2.2,dist+(wxn(w*.02)-.5)*1.6))*(1.-glow);
  vec3 c=shallow*(.05+.08*open)+skyc*.85*mix(1.,.28,tr)*min(.55,fr);
  // the sun's glints, and a sparkle on the ripples
  vec3 R=reflect(-V,N);c+=sunc*pow(max(dot(R,sun),0.),eye.w>.5?170.:60.)*smoothstep(0.,.15,sun.z)*1.6;
  c+=hi*step(.972,wxn(vW*.21+vec2(t*.6*sp,t*.35)))*.08*(1.-rain*.6);
  // long streaks carried down the river
  float sk=mix(wxn(vec2(dot(q0,pr)*.16,dot(q0,fdn)*.025)),wxn(vec2(dot(q1,pr)*.16,dot(q1,fdn)*.025)),wb);c+=hi*smoothstep(.72,.9,sk)*.1*F.b;
#endif
  // wind: long streaks running with it
  c=mix(c,hi,wind*.12*smoothstep(.72,.86,wxn(vec2(dot(w,vec2(.9,.4))*.02-t*.9,dot(w,vec2(-.4,.9))*.11))));
  // what drifts on top (spores, red leaves), carried by the current
  if(floats>0.){float fl=0.;for(int k=0;k<2;k++){vec2 qq=(k==0?q0:q1)/16.,i=floor(qq),f=fract(qq)-.5-.35*(vec2(wxh(i),wxh(i+3.))-.5);float a=wxh(i+11.)*6.28;f=mat2(cos(a),-sin(a),sin(a),cos(a))*f;
    fl+=smoothstep(.12,.06,length(f*vec2(1.,2.)))*step(1.-floats,wxh(i+7.))*(k==0?1.-wb:wb);}c=mix(c,floatc,fl*.85);}
  // the shore: a foam edge that breathes, and two thin lines rolling in
  float lap=.035+.022*sin(t*1.5+n*9.)+wind*.012;
#ifndef VLY
  c=mix(c,foam,(1.-smoothstep(lap*.6,lap,e))*.7);
#endif
  for(int k=0;k<2;k++){float q=fract(t*.13*sp+float(k)*.5+n*.25),r=.3*(1.-q);c=mix(c,foam,smoothstep(.016,.0,abs(e-r))*q*VLINE);}
  // rings where rain lands
  if(rain>.01){for(int k=0;k<2;k++){vec2 g=w/(17.+float(k)*9.)+float(k)*5.3,i=floor(g),q=fract(g)-.5-.4*(vec2(wxh(i),wxh(i+7.))-.5);float ph=fract(t*(1.1+.3*float(k))+wxh(i+3.)),rr=length(q);
    c+=foam*smoothstep(.05,.0,abs(rr-ph*.4))*(1.-ph)*rain*.5;}}
  // anyone wading: a collar of foam round the body and rings spreading from it, bigger while it moves and just after it lands
  for(int k=0;k<8;k++){vec4 q=wade[k];if(q.z<=0.)continue;float dd=length(vW-q.xy);if(dd>60.)continue;
    c=mix(c,foam,smoothstep(2.2,0.,abs(dd-8.5-sin(t*5.+q.x)*.8))*.55*min(1.,q.z));
    for(int j=0;j<2;j++){float ph=fract(t*(.9+.4*q.z)+float(j)*.5+q.x*.013),r=9.+ph*(22.+18.*q.w);c=mix(c,foam,smoothstep(1.8,0.,abs(dd-r))*(1.-ph)*.5*min(1.,q.z+q.w));}}
  // ice creeping in from the shore in snow
  c=mix(c,vec3(.8,.89,.95),snow*(1.-glow)*(1.-smoothstep(.05,.2+.1*n,e))*.7);
#ifdef VLY
  gl_FragColor=vec4(max(c,0.),.34);
#else
  gl_FragColor=vec4(c*mix(light,1.,glow),.34);
#endif
}`;

/* One byte a tile: 255 where there is water (bridges have water under them). Row 0 is the north edge. */
export function waterField(st){const {map,ground,MW,MH}=st,a=new Uint8Array(MW*MH);for(let i=0;i<a.length;i++)a[i]=!map[i]&&ground&&(ground[i]===3||ground[i]===4)?255:0;return a}
/* Four bytes a tile: water (255, bridges included), how far from the shore (32 a tile), how strongly the current runs (the river), and
   which way it leans (128 straight down the map, less to the west, more to the east) */
export function waterInfo(st){const {map,ground,MW,MH}=st,N=MW*MH,wet=waterField(st),a=new Uint8Array(N*4),D=shoreDistance(wet,MW,MH),R=st.river,P=st.fall&&st.fall.pool;
  let S=new Float32Array(N),L=new Float32Array(N);
  for(let i=0;i<N;i++){if(!wet[i])continue;const x=i%MW,y=i/MW|0;a[i*4]=255;a[i*4+1]=Math.min(255,D[i]*32);
    if(R&&R.x&&Math.abs(x-R.x[y])<=R.w+1&&(!P||y>=P.y-P.b)){const dx=(R.x[Math.min(MH-1,y+3)]-R.x[Math.max(0,y-3)])/6;S[i]=1;L[i]=dx/Math.hypot(1,dx)}}
  // the current changes smoothly over a few tiles: a jump from one tile to the next would bend the ripples tile by tile (FLOW_BLUR passes)
  for(let k=0;k<FLOW_BLUR;k++){const S2=new Float32Array(N),L2=new Float32Array(N);for(let y=0;y<MH;y++)for(let x=0;x<MW;x++){const i=y*MW+x;if(!wet[i])continue;let s=0,l=0,n=0;
      for(let j=-1;j<=1;j++)for(let q=-1;q<=1;q++){const X=x+q,Y=y+j;if(X<0||Y<0||X>=MW||Y>=MH)continue;const o=Y*MW+X;if(!wet[o])continue;s+=S[o];l+=L[o];n++}S2[i]=s/n;L2[i]=l/n}S=S2;L=L2}
  for(let i=0;i<N;i++)if(wet[i]){a[i*4+2]=Math.round(S[i]*255);a[i*4+3]=Math.round(128+127*L[i])}
  return a}
const FLOW_BLUR=3;
/* st: {map,ground,MW,MH,T,river,fall}; th: theme; returns a Mesh (or null when the stage has no water).
   update(time, light, iso, o): o = {eye: [x,y,z,1] where the camera stands, or [x,y,z,0] the way it looks from; sun: [x,y,z] toward the
   sun; sunCol, sky: Colors} */
export function buildWater(st,th,px){
  const {map,ground,MW,MH,T}=st;if(!ground)return null;
  const F=waterField(st),P=[],z=.8,has=(x,y)=>x>=0&&y>=0&&x<MW&&y<MH&&F[y*MW+x]>0;
  for(let y=0;y<MH;y++)for(let x=0;x<MW;x++){let any=false;for(let j=-1;j<=1&&!any;j++)for(let i=-1;i<=1;i++)if(has(x+i,y+j)){any=true;break}if(!any)continue;
    const x0=x*T,x1=x0+T,y0=y*T,y1=y0+T;P.push(x0,y0,z,x1,y1,z,x1,y0,z,x0,y0,z,x0,y1,z,x1,y1,z)}
  if(!P.length)return null;
  const g=new BufferGeometry();g.setAttribute('position',new Float32BufferAttribute(P,3));
  const tex=new DataTexture(waterInfo(st),MW,MH,RGBAFormat,UnsignedByteType);tex.minFilter=tex.magFilter=LinearFilter;tex.wrapS=tex.wrapT=ClampToEdgeWrapping;tex.unpackAlignment=1;tex.needsUpdate=true;
  const V=vlyOf(st,th),c=h=>new Vector3(...new Color(h).toArray()),look=riverLook(th),glow=th.water.glow?1:0,fl=look.float||['#ffffff',0];
  const mat=new ShaderMaterial({vertexShader:VERT,fragmentShader:FRAG,transparent:true,blending:CustomBlending,blendEquation:AddEquation,blendSrc:OneFactor,blendDst:OneMinusSrcColorFactor,blendSrcAlpha:OneFactor,blendDstAlpha:ZeroFactor,
    uniforms:{deep:new Uniform(c(th.water.deep)),shallow:new Uniform(c(th.water.shallow)),foam:new Uniform(c(th.water.foam)),hi:new Uniform(c(th.water.hi)),
    skyc:new Uniform(c(th.sky)),sunc:new Uniform(new Vector3(1,.95,.85)),sun:new Uniform(new Vector3(.3,.3,.9).normalize()),eye:new Uniform(new Vector4(0,.55,.83,0)),
    flow:new Uniform(look.flow),floats:new Uniform(fl[1]),floatc:new Uniform(c(fl[0])),
    t:new Uniform(0),light:new Uniform(1),glow:new Uniform(glow),wade:WXU.wade,px:new Uniform(px||0),size:new Uniform(new Vector2(MW*T,MH*T)),field:new Uniform(tex),wind:WXU.wind,rain:WXU.rain,snow:WXU.snow,...(V?{vR:new Uniform(new Vector4(V.river.lively,V.river.still,V.river.sky,V.river.glitter)),skK:new Uniform(new Vector4(0,1,0,0)),skyz:new Uniform(new Vector3(.2,.4,.8)),ssun:new Uniform(new Vector3(0,0,1)),scol:new Uniform(new Vector3(1,.95,.85))}:null)}});
  // see-through, so it is drawn after everything solid (the see-through outline included: a wader is not hidden), and before the ground
  // decals (render order 1), the sparks and the beams, as when it was solid; the fish's shadows go first (-1)
  const m=new Mesh(g,mat);m.frustumCulled=false;m.receiveShadow=false;m.renderOrder=0;
  const U=mat.uniforms;
  // the new river only where the new ground is drawn (o.rich: not in Pixel 3D, nor in the phones' light picture)
  m.userData.update=(time,light,iso,o)=>{const nw=!!(V&&o&&o.rich);if(nw!==!!mat.defines.VLY){if(nw)mat.defines.VLY=1;else delete mat.defines.VLY;if(V&&V.river.white)U.foam.value.copy(c(nw?V.river.white:th.water.foam));mat.needsUpdate=true}
    m.position.z=GROUND.water<0?GROUND.water-.8:0;// the water lies below the ground (land.js groundField)
    U.t.value=time;U.light.value=light;U.px.value=iso?0:(px||0);
    if(o){if(o.eye)U.eye.value.set(...o.eye);if(o.sun){const [x,y,zz]=o.sun,l=Math.hypot(x,y,zz)||1;U.sun.value.set(x/l,y/l,zz/l)}if(o.sunCol)U.sunc.value.set(o.sunCol.r,o.sunCol.g,o.sunCol.b);if(o.sky)U.skyc.value.set(o.sky.r,o.sky.g,o.sky.b)}
    // S: the sky as it is drawn (sky.js); at night its moon glitters instead of the sun
    if(nw&&o.S){const S=o.S,n=S.night>.6,z=S.zenN||S.zen,h=S.horN||S.hor;U.skyc.value.set(h.r,h.g,h.b);U.skyz.value.set(z.r,z.g,z.b);U.ssun.value.copy(n?S.moon:S.sun);if(n)U.scol.value.set(.62,.72,.95);else U.scol.value.set(S.sunCol.r,S.sunCol.g,S.sunCol.b);U.skK.value.set(n?0:S.warm,n?0:S.sunK,n?S.night*(1-S.over):0,o.enh?1:0)}};
  m.userData.dispose=()=>{g.dispose();mat.dispose();tex.dispose()};
  return m;
}
