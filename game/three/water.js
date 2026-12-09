/* Water: the same shader in Pixel 3D and the voxel view. The shape comes from a small picture of which tiles are water,
   read smoothly, so shores are curves instead of tile corners. Lapping foam lines, depth, drifting light, rings where
   rain lands, and choppier waves in wind. Colours come from the stage theme (the Last Night's "water" is lava, so it
   glows instead of taking the light). */
import {BufferGeometry,Float32BufferAttribute,Mesh,ShaderMaterial,Color,Vector2,Vector3,Uniform,DataTexture,RedFormat,UnsignedByteType,LinearFilter,ClampToEdgeWrapping} from '../vendor/three.module.js';
import {WXU,NOISE_GLSL,GROUND} from './weather.js';

const VERT=`varying vec2 vW;void main(){vW=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`;
const FRAG=`uniform vec3 deep,shallow,foam,hi;uniform float t,light,glow,px,wind,rain,snow;uniform vec2 size;uniform sampler2D field;uniform vec4 wade[8];varying vec2 vW;
${NOISE_GLSL}
void main(){
  vec2 w=px>0.?floor(vW/px)*px:vW;
  float n=wxn(w*.045)*.65+wxn(w*.13)*.35,f=texture2D(field,w/size).r,e=f+(n-.5)*.09-.5;
  if(e<0.)discard;
  float sp=1.+wind*1.3,d=smoothstep(.02,.4,e);
  // two layers of drifting noise make the light on the surface
  vec2 a=w*.034+vec2(t*.11,-t*.07)*sp,b=w*.05+vec2(-t*.08,t*.1)*sp;
  float m=wxn(a)+wxn(b+3.7),caus=1.-smoothstep(.0,.1+.04*wind,abs(m-1.)),swell=wxn(w*.018+t*.05*sp);
  vec3 c=mix(shallow*1.12,deep,d*.85+swell*.15);
  c=mix(c,hi,caus*(.16+.2*(1.-d))*(1.-rain*.5));
  c+=hi*step(.965,wxn(w*.21+vec2(t*.6*sp,t*.35)))*.28*(1.-rain*.6);
  // wind: long streaks running with it
  c=mix(c,hi,wind*.22*smoothstep(.72,.86,wxn(vec2(dot(w,vec2(.9,.4))*.02-t*.9,dot(w,vec2(-.4,.9))*.11))));
  // the shore: a foam edge that breathes, and two thin lines rolling in
  float lap=.035+.022*sin(t*1.5+n*9.)+wind*.012;
  c=mix(c,foam,(1.-smoothstep(lap*.6,lap,e))*.85);
  for(int k=0;k<2;k++){float q=fract(t*.13*sp+float(k)*.5+n*.25),r=.3*(1.-q);c=mix(c,foam,smoothstep(.016,.0,abs(e-r))*q*.5);}
  // rings where rain lands
  if(rain>.01){for(int k=0;k<2;k++){vec2 g=w/(17.+float(k)*9.)+float(k)*5.3,i=floor(g),q=fract(g)-.5-.4*(vec2(wxh(i),wxh(i+7.))-.5);float ph=fract(t*(1.1+.3*float(k))+wxh(i+3.)),rr=length(q);
    c+=foam*smoothstep(.05,.0,abs(rr-ph*.4))*(1.-ph)*rain*.5;}}
  // anyone wading: a collar of foam round the body and rings spreading from it, bigger while it moves and just after it lands
  for(int k=0;k<8;k++){vec4 q=wade[k];if(q.z<=0.)continue;float dd=length(vW-q.xy);if(dd>60.)continue;
    c=mix(c,foam,smoothstep(2.2,0.,abs(dd-8.5-sin(t*5.+q.x)*.8))*.55*min(1.,q.z));
    for(int j=0;j<2;j++){float ph=fract(t*(.9+.4*q.z)+float(j)*.5+q.x*.013),r=9.+ph*(22.+18.*q.w);c=mix(c,foam,smoothstep(1.8,0.,abs(dd-r))*(1.-ph)*.5*min(1.,q.z+q.w));}}
  // ice creeping in from the shore in snow
  c=mix(c,vec3(.8,.89,.95),snow*(1.-glow)*(1.-smoothstep(.05,.2+.1*n,e))*.7);
  gl_FragColor=vec4(c*mix(light,1.,glow),.34);
}`;

/* One byte a tile: 255 where there is water (bridges have water under them). Row 0 is the north edge. */
export function waterField(st){const {map,ground,MW,MH}=st,a=new Uint8Array(MW*MH);for(let i=0;i<a.length;i++)a[i]=!map[i]&&ground&&(ground[i]===3||ground[i]===4)?255:0;return a}
/* st: {map,ground,MW,MH,T}; th: theme; returns a Mesh (or null when the stage has no water) */
export function buildWater(st,th,px){
  const {map,ground,MW,MH,T}=st;if(!ground)return null;
  const F=waterField(st),P=[],z=.8,has=(x,y)=>x>=0&&y>=0&&x<MW&&y<MH&&F[y*MW+x]>0;
  for(let y=0;y<MH;y++)for(let x=0;x<MW;x++){let any=false;for(let j=-1;j<=1&&!any;j++)for(let i=-1;i<=1;i++)if(has(x+i,y+j)){any=true;break}if(!any)continue;
    const x0=x*T,x1=x0+T,y0=y*T,y1=y0+T;P.push(x0,y0,z,x1,y1,z,x1,y0,z,x0,y0,z,x0,y1,z,x1,y1,z)}
  if(!P.length)return null;
  const g=new BufferGeometry();g.setAttribute('position',new Float32BufferAttribute(P,3));
  const tex=new DataTexture(F,MW,MH,RedFormat,UnsignedByteType);tex.minFilter=tex.magFilter=LinearFilter;tex.wrapS=tex.wrapT=ClampToEdgeWrapping;tex.unpackAlignment=1;tex.needsUpdate=true;
  const c=h=>new Vector3(...new Color(h).toArray()),lava=th.tree==='spire';
  const mat=new ShaderMaterial({vertexShader:VERT,fragmentShader:FRAG,uniforms:{deep:new Uniform(c(th.water.deep)),shallow:new Uniform(c(th.water.shallow)),foam:new Uniform(c(th.water.foam)),hi:new Uniform(c(th.water.hi)),
    t:new Uniform(0),light:new Uniform(1),glow:new Uniform(lava?1:0),wade:WXU.wade,px:new Uniform(px||0),size:new Uniform(new Vector2(MW*T,MH*T)),field:new Uniform(tex),wind:WXU.wind,rain:WXU.rain,snow:WXU.snow}});
  const m=new Mesh(g,mat);m.frustumCulled=false;m.receiveShadow=false;m.renderOrder=6;// after the see-through outline (5): a wader is not hidden
  m.userData.update=(time,light,iso)=>{m.position.z=GROUND.water<0?GROUND.water-.8:0;// the water lies below the ground (land.js groundField)
    mat.uniforms.t.value=time;mat.uniforms.light.value=light;mat.uniforms.px.value=iso?0:(px||0)};
  m.userData.dispose=()=>{g.dispose();mat.dispose();tex.dispose()};
  return m;
}
