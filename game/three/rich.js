/* The natural land (Z-354, owner 2027-01-01: "start the new land and plants on Stage 2"). One table of values a stage; a stage without one, the Pixel 3D view and the switch in Settings
   (st.rich off) keep the land as it was. Drawing only: the map, the hills and every place somebody can stand on are the game's own.
   Here: the values, the shaders of rock and ground, where stones, needles and gullies lie (vlyMask), the rain that wore the land past the map's edge (vlyErode) and what grows
   at the edges of the woods (vlyPlants). It hangs in land.js, edge.js, vegetation.js (the kinds vfir, vboulder, vscree, vlog), weather.js (landMaterial's rich) and grass.js.
   DAYRIM_GFX.vly={...} tries out other values; enter the stage again to see them. */
import {DataTexture,RGBAFormat,UnsignedByteType,LinearFilter,Color,Vector2,Vector3,Vector4} from '../vendor/three.module.js';
export const VLY={
  /* rock, scree, moss, needle, gravel: colours; ledge: [how high a step in the rock, how much of it is stepped]; roll: the second, finer roll of the open ground, in units (wide, high);
     rise: how much higher the land inside the rim goes; trees: the kinds of its woods and how many of each; wood: share of the solid tiles with a tree in the thick of the woods;
     snow: from where to where the highest firs carry snow; erode: how deep rain may cut past the map's edge, in units */
  pine:{rock:'#b3b1ab',rock2:'#767573',scree:'#a09a8c',moss:'#6d8a34',needle:'#5f4630',gravel:'#8f8672',ledge:[15,.85],roll:[58,7],rise:1.35,trees:[['vfir',9],['birch',2],['oak',1],['sapling',1]],wood:.5,snow:[215,300],erode:70}
};
export function vlyOf(st,th,pixel){const L=st&&st.rich&&!pixel?VLY[th.tree]:null;return L?typeof st.rich==='object'?Object.assign({},L,st.rich):L:null}
/* the stage's theme with the woods of its new look */
export const vlyTheme=(th,V)=>V&&V.trees?Object.assign({},th,{trees:V.trees}):th;
const sm=(a,b,x)=>{const t=Math.max(0,Math.min(1,(x-a)/(b-a)));return t*t*(3-2*t)};
const hash=(x,y,k=0)=>{let h=Math.imul(x|0,374761393)+Math.imul(y|0,668265263)+Math.imul(k|0,2246822519)|0;h=Math.imul(h^h>>>13,1274126177);return((h^h>>>16)>>>0)/4294967296};
/* ledges: a height in steps with worn edges. n: 0 to 1, so the steps do not run level round a hill */
export const vlyLedge=(V,h,n)=>{const s=V.ledge[0],t=h/s+n*1.3,k=Math.floor(t),f=t-k;return h+((k+sm(.3,.92,f)-n*1.3)*s-h)*V.ledge[1]};

/* ---- shaders: metres (40 units), z up ---- */
export const VLY_GLSL=`uniform vec3 uVRock,uVRock2,uVMoss,uVScree,uVNeedle;uniform vec4 uVFall;
float vlyNoise3(vec3 p,vec3 n){vec3 w=n*n*n*n;w/=w.x+w.y+w.z;return wxn(p.yz)*w.x+wxn(p.xz)*w.y+wxn(p.xy)*w.z;}
vec3 vlyBump(vec3 n,vec3 p,float high,float much){vec3 a=dFdx(p),b=dFdy(p),u=cross(b,n),v=cross(n,a);float d=dot(a,u);vec3 r=abs(d)*n-much*sign(d)*(dFdx(high)*u+dFdy(high)*v);return dot(r,r)>1e-20?normalize(r):n;}
vec3 vlyCells(vec2 q){vec2 i=floor(q),f=fract(q);float a=9.,b=9.,id=0.;for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){vec2 c=vec2(x,y),g=i+c;float h=wxh(g),d=length(c+vec2(h,wxh(g+37.))*.8+.1-f);if(d<a){b=a;a=d;id=h;}else b=min(b,d);}return vec3(b-a,id,fract(id*57.3));}
vec4 vlySplat(vec4 want,vec4 high){vec4 a=want*(.25+high);a=max(a-max(max(a.x,a.y),max(a.z,a.w))+.1,0.)*step(.001,want);return a/max(a.x+a.y+a.z+a.w,1e-4);}
/* rock in lying beds that jut out over each other, split by a few leaning cracks into blocks with a face and a tone of their own; alpha: how wet it shines */
vec4 vlyBlocks(vec3 q){vec3 b=floor(q-.5);float a=9.,c=9.;vec2 id=vec2(0.);for(int k=0;k<8;k++){vec3 g=b+vec3(k&1,(k>>1)&1,(k>>2)&1);float h=wxh(g.xy+g.z*17.3),h2=fract(h*91.7),h3=fract(h*373.1);float d=length(g+.5+(vec3(h,h2,h3)-.5)*.8-q);if(d<a){c=a;a=d;id=vec2(h2,h3);}else c=min(c,d);}return vec4(c-a,id,fract(id.x*57.3));}
vec4 vlyStone(vec3 p,inout vec3 n,float pixel,float wet){float near=1.-smoothstep(.02,.1,pixel),blk=1.-smoothstep(.07,.26,pixel),f1=vlyNoise3(p*6.,n),f2=vlyNoise3(p*17.,n),fine=mix(.5,f1*.55+f2*.45,near),mid=vlyNoise3(p*.8+5.,n),m2=vlyNoise3(p*2.3+1.,n);
  float z=p.z*2.2+wxn(p.xy*.33)*2.4+(p.x-p.y)*.13+(m2-.5)*.5,row=floor(z),fz=fract(z);vec2 aq=p.xy*.85;
  float j0=wxn(aq+row*7.3),j1=wxn(aq+(row+1.)*7.3),jb=wxn(aq+(row-1.)*7.3),under=smoothstep(.05,.45,j1-j0)*(1.-smoothstep(0.,.42,1.-fz)),top=smoothstep(.05,.4,j0-j1)*smoothstep(.8,.97,fz),lip=smoothstep(.05,.4,j0-jb)*(1.-smoothstep(.0,.14,fz));
  vec4 k=blk>.01?vlyBlocks(p*vec3(1.05,1.05,.8)+vec3(m2*.35,mid*.4,m2*.2)):vec4(1.,.5,.5,.5);float wd=max(.02+.024*m2,pixel*1.2),crack=(1.-smoothstep(wd*.25,wd,k.x))*smoothstep(.45,.62,wxn(p.xy*.9+p.z*.7+11.))*blk;
  vec3 tilt=vec3(k.y-.5,k.z-.5,k.w-.6);n=normalize(n+blk*.85*(tilt-n*dot(tilt,n)));n=vlyBump(n,p,f1*.02,near*near);n=normalize(n+blk*vec3(0.,0.,.9*top+.35*lip-.45*under));
  float thin=mix(wxn(vec2(z*6.+m2*2.,3.)),.5,smoothstep(.03,.1,pixel));
  vec3 c=mix(uVRock2,uVRock,clamp(.02+.7*mid+.4*(wxh(vec2(row,7.))-.3)*blk+.3*(k.w-.5)*blk+.14*(1.-blk),0.,1.));c=mix(c,c*vec3(1.1,1.,.86),smoothstep(.55,.8,wxn(p.xy*.5+p.z*.25+40.)));
  return vec4(c*(.74+.52*fine)*(.9+.2*thin)*(1.-.5*under*blk)*(1.-.6*crack)*(1.+.22*(top+lip)*blk)*(1.-.42*wet),wet*(1.-crack));}
/* light that wet stone throws back (the sun's direction is light.js's own) */
#if NUM_DIR_LIGHTS>0
#define VLY_SHINE(n,k) if(uEye.w>.5&&(k)>.01){vec3 to=normalize(vWx-uEye.xyz);totalEmissiveRadiance+=directionalLights[0].color*pow(max(dot(reflect(to,n),normalize(vec3(-.45,.55,1.))),0.),18.)*.4*(k)+hemisphereLights[0].skyColor*pow(1.-max(dot(-to,n),0.),4.)*.3*(k);}
#else
#define VLY_SHINE(n,k)
#endif
`;
const wetAt=`float vwet=max(uWet*.85,max(1.-smoothstep(uWZ+2.,uWZ+13.,vWx.z),uVFall.w*(1.-smoothstep(uVFall.z*.5,uVFall.z,length(vWx.xy-uVFall.xy)))));`;
/* the solid land and the ring: today's colour is the turf, rock shows by the true slope, moss grows where rock turns flat */
export const VLY_LAND=`{vec3 vp=vWx/40.;vec3 v0=normal;float vpx=length(fwidth(vp)),rag=vlyNoise3(vp*1.9,v0),rg2=wxn(vp.xy*.7+3.),up=max(v0.z,0.);${wetAt}
float rock=1.-smoothstep(.76,.91,up+(rag-.5)*.2+(rg2-.5)*.12);vec3 vb=v0;vec4 st=vlyStone(vp,vb,vpx,vwet);
float gr=mix(.5,wxn(vp.xy*9.)*.5+wxn(vp.xy*23.)*.5,1.-smoothstep(.02,.09,vpx));vec3 turf=diffuseColor.rgb*(.74+.52*gr)*(.86+.3*rag);
float mossy=smoothstep(.52,.72,up+(rag-.5)*.45)*(1.-smoothstep(.9,.97,up));turf=mix(turf,uVMoss*(.62+.6*gr)*(.8+.4*rag),mossy*.75);
float ms=rock*smoothstep(.45,.72,up*.75+rag*.55-.12);st.rgb=mix(st.rgb,uVMoss*(.55+.5*gr),ms*.8);
diffuseColor.rgb=mix(turf,st.rgb,rock);normal=normalize(mix(vlyBump(v0,vp,gr*.03,1.-smoothstep(.02,.09,vpx)),vb,rock*(1.-ms*.5)));VLY_SHINE(normal,st.a*rock*(1.-ms))}
`;
/* the open ground: needles, stones and gravel stand out of the grass by height instead of melting into it. uVMask: r loose stones, g needles, b gullies, a how damp */
export const VLY_GROUND=`{vec2 vq=vWx.xy/40.;float vpx=length(fwidth(vq)),near=1.-smoothstep(.016,.07,vpx),nat=smoothstep(.8,.95,diffuseColor.a),dry=smoothstep(uWZ-1.,uWZ+3.,vWx.z);vec4 vm=texture2D(uVMask,vWx.xy*uVSize);
if(near>.005&&dry>0.){float n1=wxn(vq*3.1),n2=wxn(vq*11.),n3=wxn(vq*27.);vec3 pb=vlyCells(vq*6.4),ps=vlyCells(vq*15.+7.);float few=mix(.78,.42,smoothstep(.2,.8,vm.r+vm.b)*nat),h1=smoothstep(.06,.34,pb.x)*step(few,pb.z),h2=smoothstep(.06,.4,ps.x)*step(few*.8,ps.z);
float stone=clamp(max(vm.r,vm.b*.9)*nat+(1.-nat)*.6*smoothstep(.45,.7,wxn(vq*.9+4.)),0.,1.),peb=max(h1,h2*.72);
vec2 q1=mat2(.8,.6,-.6,.8)*vq,q2=mat2(.26,.97,-.97,.26)*vq,q3=mat2(-.57,.82,-.82,-.57)*vq;float str=max(max(wxn(q1*vec2(6.,58.)),wxn(q2*vec2(6.,58.)+9.)),wxn(q3*vec2(7.,62.)+4.));str=smoothstep(.55,1.,str);
vec4 w=vlySplat(vec4(1.-max(stone,vm.g*nat)*.85,.5*(1.-vm.g)+stone*.6,vm.g*nat*(1.-stone*.7),stone),vec4(.35+.5*n2,.25+.3*n1,.3+.3*str+.25*n2,peb));
vec3 base=diffuseColor.rgb*(.84+.32*n3)*(.92+.16*n2),earth=base*vec3(.9,.82,.74),ndl=uVNeedle*(.72+.3*n2+.42*str),pbc=uVScree*(h1>h2*.72?.68+.5*pb.y:.6+.5*ps.y)*(.62+.42*peb);
vec3 c=base*w.x+earth*w.y+ndl*w.z+pbc*w.w;diffuseColor.rgb=mix(diffuseColor.rgb,c,near*dry);
float hh=(n3*.35+n2*.4)*.03*w.x+str*.02*w.z+(peb*.06)*w.w;normal=vlyBump(normal,vec3(vq,vWx.z/40.),hh,near*.8);VLY_SHINE(normal,uWet*w.w*near)}}
`;
/* plants: lasting snow on what stands highest */
export const VLY_PLANT=`{float s=smoothstep(uVSnow.x,uVSnow.y,vWx.z+(wxn(vWx.xy*.05)-.5)*40.)*smoothstep(.2,.55,normal.z);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.93,.96,1.),s*.9);}
`;
const WHITE=new DataTexture(new Uint8Array(4),1,1);WHITE.needsUpdate=true;
export function vlyUniforms(V,st,mask){const c=k=>({value:new Color(V[k])}),F=st.fall,T=st.T;return{uVRock:c('rock'),uVRock2:c('rock2'),uVMoss:c('moss'),uVScree:c('scree'),uVNeedle:c('needle'),uVSnow:{value:new Vector2(...V.snow)},
  uVFall:{value:F?new Vector4((F.x+.5)*T,(F.face+1)*T,260,1):new Vector4(0,0,1,0)},uVMask:{value:mask?mask.tex:WHITE},uVSize:{value:mask?new Vector2(1/(st.MW*T),1/(st.MH*T)):new Vector2()}}}

/* ---- rain wears the land down (the prompt's code 6): high in metres, w by h points, one every step metres; answers where it is worn and where silt lies, 0 to 1 ---- */
export function vlyErode(high,w,h,{seed=1,step=1,drops=w*h*1.2,long=34,deep=step*1.5,free=()=>1}={}){
  const was=Float32Array.from(high);let s=seed>>>0;const rnd=()=>{s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
  const worn=new Float32Array(w*h),silt=new Float32Array(w*h),may=new Float32Array(w*h);for(let i=0;i<w*h;i++){const x=i%w,y=i/w|0;may[i]=x<2||y<2||x>w-3||y>h-3?0:free(i)}
  const put1=(k,q,much,map)=>{const m=much*q*may[k];if(!m)return;const room=1-Math.sign(m)*(high[k]-was[k])/deep;high[k]+=m*Math.min(1,room);map[k]+=Math.abs(m)},put=(i,u,v,m,map)=>{put1(i,(1-u)*(1-v),m,map);put1(i+1,u*(1-v),m,map);put1(i+w,(1-u)*v,m,map);put1(i+w+1,u*v,m,map)};
  for(let n=0;n<drops;n++){let x=1+rnd()*(w-3),y=1+rnd()*(h-3),dx=0,dy=0,speed=1,water=1,load=0;
    for(let k=0;k<long;k++){const xi=x|0,yi=y|0,i=yi*w+xi,u=x-xi,v=y-yi,a=high[i],b=high[i+1],c=high[i+w],d=high[i+w+1],gx=(b-a)*(1-v)+(d-c)*v,gy=(c-a)*(1-u)+(d-b)*u,z=a*(1-u)*(1-v)+b*u*(1-v)+c*(1-u)*v+d*u*v;
      dx=dx*.1-gx*.9;dy=dy*.1-gy*.9;const l=Math.hypot(dx,dy);if(l<1e-6)break;dx/=l;dy/=l;x+=dx;y+=dy;if(x<1||y<1||x>=w-2||y>=h-2)break;
      const j=(y|0)*w+(x|0),p=x-(x|0),q=y-(y|0),fall=high[j]*(1-p)*(1-q)+high[j+1]*p*(1-q)+high[j+w]*(1-p)*q+high[j+w+1]*p*q-z,can=Math.max(-fall,.01*step)*speed*water*4;
      if(load>can||fall>0){const much=fall>0?Math.min(fall,load):(load-can)*.3;load-=much;put(i,u,v,much,silt)}else{const much=Math.min((can-load)*.3,-fall);load+=much;put(i,u,v,-much,worn)}
      speed=Math.sqrt(Math.max(speed*speed-fall/step*1.5,.01));water*=.97}}
  const by=high.map((v,i)=>v-was[i]);for(let y=1;y<h-1;y++)for(let x=1;x<w-1;x++){const i=y*w+x;if(may[i])high[i]=was[i]+may[i]*(by[i]*4+(by[i-1]+by[i+1]+by[i-w]+by[i+w])*2+by[i-w-1]+by[i-w+1]+by[i+w-1]+by[i+w+1])/16}
  for(const m of[worn,silt]){const l=Float32Array.from(m).sort(),most=l[l.length*.98|0]||1;for(let i=0;i<m.length;i++)m[i]=Math.min(1,m[i]/most)}
  return{worn,silt}}

/* ---- where stones, needles and gullies lie on the open ground: M points a tile, 0 to 255. Worked out from the map alone, so the same stage always looks the same.
   at(x,y): [stones, needles, gullies, damp], 0 to 1 each ---- */
export function vlyMask(st,shape,noise,V,light){const {MW,MH,T,map}=st,gnd=st.ground||[],M=light?2:4,w=MW*M,h=MH*M,px=new Uint8Array(w*h*4),f=shape.field,A=st.low;
  // the rain runs over a copy of the heights: only its colours are kept, nobody's ground moves
  const E=light?1:2,ew=MW*E,eh=MH*E,H=new Float32Array(ew*eh);for(let j=0;j<eh;j++)for(let i=0;i<ew;i++){const x=(i+.5)*T/E,y=(j+.5)*T/E;H[j*ew+i]=Math.max(f.z(x,y),shape.height(x,y))/40}
  const R=vlyErode(H,ew,eh,{seed:(st.stage||1)*7919+MW,step:T/E/40,drops:ew*eh*(light?.5:.9),deep:.8});
  const bil=(m,x,y)=>{const X=Math.max(0,Math.min(ew-1.001,x/T*E-.5)),Y=Math.max(0,Math.min(eh-1.001,y/T*E-.5)),i=X|0,j=Y|0,a=X-i,b=Y-j,k=j*ew+i;return(m[k]*(1-a)+m[k+1]*a)*(1-b)+(m[k+ew]*(1-a)+m[k+ew+1]*a)*b};
  const ND=new Float32Array(w*h);for(const p of st.props||[])if(p.t==='tree'){const r=78*M/T,cx=p.x/T*M-.5,cy=p.y/T*M-.5;for(let j=Math.max(0,Math.ceil(cy-r));j<=Math.min(h-1,cy+r);j++)for(let i=Math.max(0,Math.ceil(cx-r));i<=Math.min(w-1,cx+r);i++){const k=1-Math.hypot(i-cx,j-cy)/r;if(k>0)ND[j*w+i]=Math.min(1,ND[j*w+i]+k*1.5)}}
  for(let j=0;j<h;j++)for(let i=0;i<w;i++){const x=(i+.5)*T/M,y=(j+.5)*T/M,t=(y/T|0)*MW+(x/T|0),o=(j*w+i)*4;if(map[t]){px[o]=230*sm(.25,.55,noise(x/46+21,y/46+5));px[o+1]=150;continue}
    const m=shape.mass(x,y),arena=A&&Math.hypot(x-A.x,y-A.y)<A.r+280,n=noise(x/46+21,y/46+5),n2=noise(x/15+3,y/15+61),sl=bil(R.silt,x,y),wr=bil(R.worn,x,y),foot=sm(.035,.16,m+(n2-.5)*.05);
    px[o]=255*Math.min(1,Math.max(foot*(.35+.65*sm(.3,.55,n)),sm(.5,.9,sl)*sm(.35,.6,n)*.8))*(arena?.4:1);
    px[o+1]=255*Math.min(1,Math.max(ND[j*w+i]*sm(.2,.5,n2+.15),sm(.01,.06,m)*sm(.5,.35,n)*.8));
    px[o+2]=255*sm(.3,.8,wr+(n2-.5)*.25)*(arena?.3:.9);px[o+3]=255*sm(6,-3,f.z(x,y)-f.water-8)}
  const tex=new DataTexture(px,w,h,RGBAFormat,UnsignedByteType);tex.magFilter=tex.minFilter=LinearFilter;tex.needsUpdate=true;
  const at=(x,y)=>{const i=Math.max(0,Math.min(w-1,x/T*M|0)),j=Math.max(0,Math.min(h-1,y/T*M|0)),o=(j*w+i)*4;return[px[o]/255,px[o+1]/255,px[o+2]/255,px[o+3]/255]};
  return{tex,px,w,h,at,dispose:()=>tex.dispose()}}

/* ---- what grows and lies in the new land. put(kind,x,y,variant,options) is landItems's own. Tall trees, boulders and logs only on tiles nobody can walk on; on open ground nothing
   higher than a knee, and nothing on paths, in water, at doors or beside pieces (free) ---- */
export function vlyPlants(st,V,shape,put,{noise,light,free}){const {map,MW,MH,T}=st,gnd=st.ground||[],A=st.low,S=(st.stage||1)*131,open=(x,y)=>x>=0&&y>=0&&x<MW&&y<MH&&!map[y*MW+x],F=st.fall,
    arena=(x,y)=>A&&Math.hypot(x-A.x,y-A.y)<A.r+320,low=(x,y,r)=>{let z=1e9;for(const [a,b] of [[0,0],[r,0],[-r,0],[0,r],[0,-r]])z=Math.min(z,shape.height(x+a,y+b));return z};
  for(let ty=0;ty<MH;ty++)for(let tx=0;tx<MW;tx++){const r=k=>hash(tx,ty,S+k),x=(tx+.12+.76*r(1))*T,y=(ty+.12+.76*r(2))*T,v=(r(3)*3)|0;if(arena(x,y))continue;
    if(map[ty*MW+tx]){let d=3;for(let q=1;q<3&&d===3;q++)for(let j=-q;j<=q&&d===3;j++)for(let i=-q;i<=q;i++)if(open(tx+i,ty+j)){d=q;break}
      const wood=noise(x/210+17,y/210+43)*.75+noise(x/80+5,y/80+9)*.25,thick=sm(.36,.56,wood),z=low(x,y,7),grad=Math.hypot(shape.height(x+10,y)-shape.height(x-10,y),shape.height(x,y+10)-shape.height(x,y-10))/20;
      // the firs: old ones in the thick of the wood, younger toward its edge, each among others of other ages
      if(z>1&&r(4)<V.wood*thick*(light?.3:1)*(d===1?.35:1)*(grad>1.6?.25:1)){const a=r(5)+(d-2)*.18+(wood-.5)*.5,k=a>.52?0:a>.22?1:2;put('tree',x,y,k,{k:'vfir',hill:1,z:z-2.5,sc:.82+.42*r(6),rr:[21,15,9][k]})}
      if(light){if(d===1&&r(7)<.07)put('vboulder',x,y,v,{z:z-4,sc:.5+.4*r(8)});continue}
      const e=(d<3?1:.3)*(1-.5*thick*(d>2?1:0)),u=r(9),px=(tx+.15+.7*r(10))*T,py=(ty+.15+.7*r(11))*T,pz=low(px,py,6);if(pz<1)continue;let q=u/e;
      for(const [t,c,o] of [['vboulder',grad>.5?.2:.09,{z:pz-5,sc:.55+.6*r(12)*r(13)}],['fernbed',.2,{z:pz-.6,sc:.8+.4*r(12)}],['shrub',.14,{z:pz-1,sc:.7+.5*r(12)}],['tree',.13,{k:'vfir',hill:1,z:pz-1.5,sc:.6+.5*r(12),rr:8}],['stump',.03,{z:pz-1,sc:.8+.4*r(12)}],['vlog',.035,{z:pz-.5,sc:.9+.4*r(12)}],['vscree',.1,{z:pz-.8,sc:.9+.6*r(12)}]]){if(q<c){if(t==='vlog'&&grad>.45)break;put(t,px,py,t==='tree'?2:v,o);break}q-=c}
      continue}
    if((gnd[ty*MW+tx]||0)!==0||light||!free(x,y))continue;const m=shape.mass(x,y),n=noise(x/60+31,y/60+12);
    // the foot of the rock: small stones close to it, ferns and a low shrub between them. Nothing here is higher than a knee
    if(m>.02){if(r(14)<.72*sm(.02,.1,m)*sm(.25,.45,n)+.1)put('vscree',x,y,v,{sc:.5+.45*r(15)});else if(r(16)<.3)put('fern',x,y,v,{sc:.55+.35*r(15)})}
    else if(r(16)<.05*sm(.5,.7,n))put('fern',x,y,v,{sc:.5+.35*r(15)})}}
