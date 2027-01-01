/* Skies (owner request 2026-12-11). The land stays as it is; above it, a dome round the camera that only shows when the
   view looks toward the horizon (the third-person camera). It is drawn first, writes no depth, and marks its pixels with
   alpha .15 so the post pass leaves them out of fog, grade and the night tint (the sky does its own day and night).
   Day: blue with drifting anime clouds, a sun with soft rays and a bank of cumulus on the horizon, changing with the hour
   (dawn, morning, noon, afternoon, dusk) and the weather (rain and storms grey it over, lightning lights the clouds, snow
   pales it). Night: a starry sky with the Milky Way, twinkling stars and the odd shooting star; with snow, a brighter
   Milky Way and flakes drifting across it. Mysterious day (eerie stages): a pastel sky with a ringed planet, floating
   islands with waterfalls and rising motes. Mysterious night: a nebula, aurora curtains and a shattered moon with glowing
   cracks and drifting pieces. Both take their colours from the stage's own glow. */
import {VLY_AIR,vlyAir} from './rich.js';
import {SphereGeometry,ShaderMaterial,Mesh,DoubleSide,Vector2,Vector3,Vector4,Color} from '../vendor/three.module.js';

/* the stages whose sky is mysterious: the dark and magic lands (Webbed Barrow, Sporefall Marsh, Midnight Warrens,
   Blightmoor, The Last Night) */
/* one thing at a time in the eerie sky: the ringed planet of the day is gone before the broken moon of the night comes up (how dark it is: gone at the
   first number, all there at the second; the planet the same the other way round) */
export const SKY_ONE=[.52,.74];
export const SKY_MYST=new Set(['Webbed Barrow','Sporefall Marsh','Midnight Warrens','Blightmoor','The Last Night']);
/* zenith and horizon through the day: [hour, zenith, horizon]; the colours of the owner's pictures at noon and at night */
export const SKY_KEYS=[[0,'#03081c','#0c2152'],[4.4,'#050b22','#12285a'],[5.4,'#1c2c62','#d07a74'],[6.2,'#355aa8','#ffb07e'],[7.4,'#2c6cd0','#a8d2f4'],
  [10,'#1e62d8','#a4d4fa'],[15,'#2466d0','#b2daf6'],[16.8,'#3a62b6','#f0c496'],[18.2,'#2a3880','#ff8656'],[19.2,'#121a4a','#6a4676'],[20.4,'#050b22','#0f2050'],[24,'#03081c','#0c2152']];
const tc=new Color(),tc2=new Color(),tc3=new Color();
function keyAt(h){h=((h%24)+24)%24;let i=0;while(i<SKY_KEYS.length-2&&SKY_KEYS[i+1][0]<=h)i++;const a=SKY_KEYS[i],b=SKY_KEYS[i+1],k=(h-a[0])/(b[0]-a[0]||1),e=k*k*(3-2*k);
  return[tc.set(a[1]).lerp(tc2.set(b[1]),e).clone(),tc.set(a[2]).lerp(tc2.set(b[2]),e).clone()]}
/* The sky's numbers for a moment: hour, night (0 to 1), wx {rain,snow,gloom,storm,flash,wind,dir}, myst (0 or 1), glow (the
   stage's glow colour). Kept apart from Three.js drawing so the tests can check them, and so fog can take the horizon. */
/* Phase 14 (2026-12-20): each stage's far view, from the look sheet (stages.js far): hill, how high the ranges stand; peak, how sharp the back
   ones are (0: round barrows, 1: mountains); snow on their tops; haze, how much more the air hides them; woods, how ragged the front ones are
   with tree tops; giant: how many giant shapes stand on the nearest range, and which (0 a tree, 1 a willow, 2 a mushroom, 3 a standing stone,
   4 a pine; Phase 15: 5 a ruined tower, 6 a dead tree); fire: the back ranges burn at their tops like volcanoes and the giant shapes burn,
   in the stage's glow colour */
export const FAR_DEF={hill:1,peak:.5,snow:0,haze:0,woods:1,giant:6,shape:0,fire:0};
/* air (Z-354, rich.js VLY.air): a stage of the new land takes its sky's colours from the air itself; rain and snow bring the grey sky back, and the night is the game's own.
   horN, zenN: that sky over the horizon and overhead, for the fog, the water and the light on the land */
export function skyState(hour,night,wx={},myst=0,glow='#c080ff',land='#2a5f38',air=null/* the new land's air; own: 1 keeps the stage's own sky */){
  const [zen,hor]=keyAt(hour),rain=Math.min(1,wx.rain||0),snow=Math.min(1,wx.snow||0),gloom=Math.min(1,wx.gloom||0),storm=Math.min(1,wx.storm||0),day=1-night;
  const over=Math.min(1,rain*.85+gloom*.6+storm*.4);
  // mysterious: the stage's glow through a deep violet zenith and a luminous horizon
  if(myst){const g=tc3.set(glow);zen.lerp(tc.set('#1a0f3a').lerp(g,.28),.82);hor.lerp(tc.set('#f6e2c8').lerp(g,.45),.75*day).lerp(tc.set('#2a1a4a').lerp(g,.3),.8*night)}
  // weather: overcast greys the sky (darker at night); snow pales the day
  zen.lerp(tc.set(night>.5?'#07090f':'#4c5462'),over*.85);hor.lerp(tc.set(night>.5?'#1a1e28':'#9aa2ac'),over*.85);
  zen.lerp(tc.set('#8c99ad'),snow*.55*day);hor.lerp(tc.set('#dfe6ee'),snow*.55*day);
  // the sun crosses from east (+x) through south (+y) to west on a low arc (at most 21 degrees up), so the third-person view,
  // which sees about 22 degrees above the horizon, can find it at any hour; the moon takes the other half of the day
  const th=(hour-6)/12*Math.PI,el=Math.sin(th)*.36,mth=(hour-18)/12*Math.PI,mel=Math.sin(mth)*.3;
  const sun=new Vector3(Math.cos(th)*Math.cos(el),Math.sin(th)*Math.cos(el),Math.sin(el)),moon=new Vector3(Math.cos(mth)*Math.cos(mel),Math.sin(mth)*Math.cos(mel),Math.sin(mel));
  const h24=((hour%24)+24)%24,warm=Math.min(1,Math.max(0,1-Math.abs(h24-6.2)/1.3)+Math.max(0,1-Math.abs(h24-18)/1.3))*(1-over);// sunrise and sunset
  if(air&&air.eve&&!myst){hor.lerp(tc.set(air.eve[0]),air.eve[1]*warm);zen.lerp(tc.set(air.eve[0]),air.eve[1]*warm*.45)}// Stage 3's teal evening
  const sunCol=new Color('#fff4dc').lerp(tc.set('#ff9a50'),warm);
  // night is mostly clear (stars by default; snow at night falls from a clear, starry sky, as in the owner's picture)
  const cloud=Math.min(.97,(myst?.36:.52)*(1-.55*night)+.08*(wx.wind||0)+over*.62*(1-.7*snow*night)+snow*.3*(1-night));
  const lit=new Color(myst?'#fff0fa':'#ffffff').lerp(tc.set('#ffb48a'),warm*.7).lerp(tc.set('#9aa0aa'),over*.75).lerp(tc.set('#28324a'),night*.85);
  const dark=new Color(myst?'#a890d0':'#9fb4d8').lerp(tc.set('#7a5a8a'),warm*.6).lerp(tc.set('#4a505c'),over*.85).lerp(tc.set('#0b1120'),night*.9);
  if(myst){lit.lerp(tc.set(glow),.12);dark.lerp(tc.set(glow).multiplyScalar(.6),.2)}
  // Phase 12: the far ridges, in the stage's own land colour, lit as the hour and the weather light the clouds (dimmer, as they lie in shade)
  const L0=typeof land==='string'?{col:land}:land||{},litK=tc3.copy(lit).lerp(tc2.set('#ffffff'),.25*(1-night)).clone(),shade=c=>new Color(c).lerp(tc.set(myst?glow:'#ffffff'),myst?.18:0).multiply(litK).multiplyScalar(.82-.1*over);
  const ridge=shade(air&&air.hills||L0.col||'#2a5f38'),ridge2=shade(air&&air.back||L0.back||L0.col||'#2a5f38'),far=Object.assign({},FAR_DEF,L0.far||{});
  let N=null;if(air&&!air.own&&!myst){const up=Math.sin(th)*.9,lo=Math.max(0,Math.min(1,(up-.04)/.4)),k=(1-over*.85)*(1-snow*.5*day)*(.12+.88*lo*lo*(3-2*lo))/* a low sun: the game's own rose and blue evening shows through, the air alone turns olive brown */,q=Math.max(0,Math.min(1,(night-.55)/.45)),nk=q*q*(3-2*q),s=[sun.x,sun.y,sun.z],old=(c,w)=>[c.r+sunCol.r*w,c.g+sunCol.g*w,c.b+sunCol.b*w],
      at=(d,o)=>{const a=vlyAir(d,s,up,air.dust,air.bright);return o.map((v,i)=>v+(Math.max(a[i],v*nk)-v)*k)},H=[0,0,0];for(let i=0;i<8;i++){const a=i*Math.PI/4;at([Math.cos(a),Math.sin(a),.03],old(hor,Math.pow(Math.max(0,Math.cos(a-Math.atan2(sun.y,sun.x))),4)*warm*.5)).forEach((v,j)=>H[j]+=v/8)}
    N={air:[air.dust,air.bright,k,up],horN:new Color(...H),zenN:new Color(...at([0,0,1],old(zen,0))),peaks:air.peaks,thin:air.land}}
  return{...N,zen,hor,sun,moon,sunCol,ridge,ridge2,far,sunK:Math.max(0,Math.min(1,(Math.sin(th)+.08)*6))*(1-over*.9)*day,warm,cloud,lit,dark,night,over,snow,storm,flash:wx.flash||0,
    wind:new Vector2(-(wx.dir===undefined?1:wx.dir)*(.004+.012*(wx.wind||.3)),.002),myst:myst?1:0,glow:new Color(glow)}}

/* The sky along the horizon, and so the colour the far land fades into (post.js): with two different ones a hard line showed where they meet. The
   hour's own colour, the glow of dawn and dusk, and the soft light of a low sun. h: which way you look, along the ground. */
export const LOW_SKY=`vec3 lowSky(vec2 h,vec3 hor,vec3 sun,vec3 sunCol,float warm,float sunK){
  float r=length(vec3(h,0.)-sun);return hor+sunCol*(pow(max(dot(h,normalize(sun.xy+vec2(1e-5))),0.),4.)*warm*.53+(exp(-r*10.)*.6+exp(-r*2.8)*.22)*sunK);}
`;
const VERT=`varying vec3 vDir;void main(){vDir=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`;
const FRAG=`precision highp float;varying vec3 vDir;
uniform vec4 uAir;uniform vec2 uPeak;uniform float uT,uNight,uCloud,uOver,uSunK,uWarm,uSnow,uStorm,uFlash,uMyst,uSeed,uRidgeOn;uniform vec4 uFar,uFar2;uniform vec3 uHorN,uZen,uHor,uSun,uSunCol,uMoon,uLit,uDark,uGlow,uRidge,uRidge2;uniform vec2 uWind;
float h21(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float h31(vec3 p){p=fract(p*.1031);p+=dot(p,p.zyx+31.32);return fract((p.x+p.y)*p.z);}
vec3 h33(vec3 p){p=fract(p*vec3(.1031,.1030,.0973));p+=dot(p,p.yxz+33.33);return fract((p.xxy+p.yxx)*p.zyx);}
float n2(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1.,0.)),f.x),mix(h21(i+vec2(0.,1.)),h21(i+vec2(1.,1.)),f.x),f.y);}
float n3(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
  return mix(mix(mix(h31(i),h31(i+vec3(1.,0.,0.)),f.x),mix(h31(i+vec3(0.,1.,0.)),h31(i+vec3(1.,1.,0.)),f.x),f.y),mix(mix(h31(i+vec3(0.,0.,1.)),h31(i+vec3(1.,0.,1.)),f.x),mix(h31(i+vec3(0.,1.,1.)),h31(i+vec3(1.,1.,1.)),f.x),f.y),f.z);}
float fbm(vec2 p){float a=.5,s=0.;mat2 m=mat2(1.6,1.2,-1.2,1.6);for(int i=0;i<5;i++){s+=a*n2(p);p=m*p;a*=.5;}return s;}
float fbm3(vec3 p){float a=.5,s=0.;for(int i=0;i<4;i++){s+=a*n3(p);p=p*2.03+vec3(1.7,9.2,3.1);a*=.5;}return s;}
// local coordinates round a direction c: x across, y up
vec2 loc(vec3 d,vec3 c){vec3 b1=normalize(cross(vec3(0.,0.,1.),c)+vec3(1e-5,0.,0.)),b2=cross(c,b1);return vec2(dot(d,b1),dot(d,b2))/max(dot(d,c),1e-3);}
vec3 dirAt(float az,float el){return vec3(cos(az)*cos(el),sin(az)*cos(el),sin(el));}
// pixel stars fixed in the sky (sc: cells round the sphere, th: how rare), soft bright ones on a coarser grid
float pstars(vec3 d,float sc,float th){vec3 i=floor(d*sc);float h=h31(i+uSeed);return h>th?(h-th)/(1.-th):0.;}
float bstars(vec3 d,float sc,float th){vec3 q=d*sc,i=floor(q),f=fract(q);float h=h31(i+7.3);if(h<th)return 0.;vec3 c=h33(i+3.1)*.6+.2;float r=length(f-c),b=(h-th)/(1.-th);
  return smoothstep(.2+.14*b,0.,r)*(.45+.55*b)*(.62+.38*sin(uT*(1.3+h*4.)+h*80.));}
// a shooting star every few seconds: a short bright streak along a great circle
float shoot(vec3 d,float per,float s){float k=floor(uT/per+s),f=fract(uT/per+s);if(f>.22)return 0.;vec3 r=h33(vec3(k,s,4.2));
  vec3 c=dirAt(r.x*6.283,.35+r.y*.5),t=normalize(cross(c,vec3(0.,0.,1.)+r.z*.3)),head=normalize(c+t*(f*2.2-.25));
  float along=dot(d-head,-t),across=length(d-head-(-t)*along);return smoothstep(.0035,0.,across)*smoothstep(.14,0.,along)*step(-.004,along)*(1.-f/.22)*step(0.,dot(d,head));}
// clouds on a flat layer above: colour and cover; anime edges, light from the sun's side, a bank of cumulus on the horizon
vec4 clouds(vec3 d){if(d.z<-.05)return vec4(0.);float cov=uCloud;
  vec2 p=d.xy/(max(d.z,0.)+.12)*.5+uWind*uT+uSeed;
  float n=(fbm(p*1.05)+.4*fbm(p*3.1+7.7))/1.4,t0=1.-cov,a=smoothstep(t0,t0+.06,n);
  vec2 sp=normalize(uSun.xy+vec2(1e-4))*.16;float nl=(fbm((p+sp)*1.05)+.4*fbm((p+sp)*3.1+7.7))/1.4;
  float lit=clamp(.62+(n-nl)*3.4+(n-t0)*.8,0.,1.);
  // the horizon bank: billows that rise and fall round the whole horizon
  vec3 hq=vec3(normalize(d.xy+vec2(1e-5))*2.4,d.z*7.)+vec3(uT*.003,0.,0.);float bn=fbm3(hq)+.3*fbm3(hq*2.7+5.),btop=.5+d.z*5.5;// billows on the horizon, gone by about 6 degrees up
  float ba=smoothstep(btop,btop+.06,bn)*smoothstep(-.06,.0,d.z)*clamp(cov*1.7,0.,1.);
  float bl=clamp(.5+(bn-btop)*2.2+d.z*1.5,0.,1.);
  a=max(a,ba);lit=mix(lit,bl,step(a-.001,ba));
  // high wisps
  float w=fbm(vec2(p.x*.35,p.y*2.6)+3.)*smoothstep(.0,.3,d.z);a=max(a,smoothstep(.62,.8,w)*.45*(1.-uOver));
  vec3 col=mix(uDark,uLit,lit);
  float sd=max(dot(d,uSun),0.);col+=uSunCol*pow(sd,18.)*(1.-a*.6)*uSunK*.9;// silver lining toward the sun
  col+=vec3(.75,.8,1.)*uFlash*(.4+.6*lit)*a;// lightning lights the clouds
  float hz=smoothstep(-.02,.22,d.z);col=mix(uAir.z>0.?uHorN:uHor,col,mix(.45,1.,hz));return vec4(col,a*mix(.7,1.,hz));}
vec3 sunGlow(vec3 d){vec3 b1=normalize(cross(vec3(0.,0.,1.),uSun)+vec3(1e-5,0.,0.)),b2=cross(uSun,b1);vec2 q=vec2(dot(d,b1),dot(d,b2));float sd=dot(d,uSun);if(sd<0.)return vec3(0.);
  float r=length(q),ang=atan(q.y,q.x),rays=pow(.5+.5*sin(ang*11.+uT*.05),3.)*.6+pow(.5+.5*sin(ang*23.-uT*.04+1.7),4.)*.4;
  return uSunCol*(smoothstep(.028,.02,r)*1.5+exp(-r*10.)*.6+exp(-r*2.8)*.22+rays*exp(-r*3.4)*.5)*uSunK;}
// the Milky Way rises and falls along the low sky, so the third-person view (about 22 degrees of sky) crosses it from any heading
vec3 milky(vec3 d,float k){float a=atan(d.y,d.x),e=asin(clamp(d.z,-1.,1.)),ec=.2+.14*sin(2.*a+uSeed)+.04*sin(5.*a+1.3),b=(e-ec)/(.085+.03*uSnow),w=exp(-b*b);
  float n=fbm3(d*3.6+2.),ln=smoothstep(.48,.78,fbm3(d*8.+11.));float core=w*(.3+n)*(1.-.75*ln*w);
  return mix(mix(vec3(.04,.2,.36),vec3(.42,.92,.9),n*w),vec3(.8,.9,1.),uSnow*.45*w)*core*k;}
// ---- mysterious day: a ringed planet, floating islands with waterfalls, rising motes ----
vec4 planet(vec3 d){vec3 c=normalize(dirAt(uSeed*.9+.8,.2));if(dot(d,c)<.5)return vec4(0.);vec2 q=loc(d,c);float R=.25,r=length(q)/R;
  vec4 o=vec4(0.);float tlt=.3;vec2 rq=vec2(q.x*.96+q.y*.28,q.y*.96-q.x*.28);float rr=length(vec2(rq.x,rq.y/tlt))/R;
  float ring=step(1.3,rr)*step(rr,2.25)*(.45+.35*sin(rr*38.)+.2*sin(rr*91.));vec3 rc=mix(uGlow,vec3(1.,.92,.8),.55)*(.7+.3*sin(rr*13.));
  if(r<1.){vec3 n=vec3(q/R,sqrt(1.-r*r));float l=clamp(dot(n,normalize(vec3(-.55,.45,.7))),0.,1.);float lat=q.y/R+.08*fbm(q*9.+uT*.01);
    vec3 band=mix(mix(vec3(.96,.8,.78),vec3(.62,.72,.95),.5+.5*sin(lat*17.)),uGlow,.25+.15*sin(lat*41.));vec3 pc=band*(.18+.95*l)+uGlow*.35*pow(1.-n.z,3.);
    o=vec4(pc,1.);if(rq.y<0.&&ring>0.)o.rgb=mix(o.rgb,rc,.85);}
  else{o=vec4(uGlow*1.2,exp(-(r-1.)*7.)*.35);if(ring>0.){o=vec4(rc,.8*ring+o.a*(1.-ring));}}
  return o;}
vec4 island(vec3 d,float az,float el,float sz,float s){vec3 c=normalize(dirAt(az,el));if(dot(d,c)<.8)return vec4(0.);vec2 q=loc(d,c)/sz;
  float top=.16*(1.-q.x*q.x)+.04*n2(vec2(q.x*9.,s)),bot=-(1.-abs(q.x))*1.05-.22*n2(vec2(q.x*7.,s+3.))+.1;
  vec4 o=vec4(0.);if(abs(q.x)<1.&&q.y<top&&q.y>bot){float rim=smoothstep(top-.1,top,q.y);vec3 col=mix(vec3(.12,.08,.2),uGlow*.35,.25)+vec3(.35,.9,.6)*rim*.8;o=vec4(mix(col,uHor,.28),1.);}
  // vines and a waterfall off the edge
  float v=step(abs(fract(q.x*7.+s)-.5),.06)*step(q.y,bot+.02)*step(bot-.35*h21(vec2(floor(q.x*7.+s),s)),q.y)*step(abs(q.x),.85);if(v>0.&&o.a<.5)o=vec4(mix(vec3(.2,.4,.3),uHor,.35),.9);
  float wf=step(abs(q.x-.32),.045)*step(q.y,top)*step(-1.9,q.y);if(wf>0.){float fl=.55+.45*n2(vec2(q.x*40.,q.y*6.+uT*3.));o=vec4(mix(vec3(.85,.95,1.),uHor,.2)*fl,max(o.a,.85*smoothstep(-1.9,-1.2,q.y)));}
  return o;}
// ---- mysterious night: a nebula, aurora curtains and a shattered moon ----
vec4 brokenMoon(vec3 d){vec3 c=normalize(dirAt(uSeed*.7+2.6,.21));if(dot(d,c)<.6)return vec4(0.);vec2 q=loc(d,c);float R=.15,r=length(q)/R;vec4 o=vec4(0.);
  if(r<1.){vec2 g=q/R*3.2;vec2 i=floor(g),f=fract(g);float m1=9.,m2=9.;for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){vec2 b=vec2(float(x),float(y)),pt=b+vec2(h21(i+b),h21(i+b+5.3))-f;float dd=dot(pt,pt);if(dd<m1){m2=m1;m1=dd;}else if(dd<m2)m2=dd;}
    float crack=1.-smoothstep(.0,.07,sqrt(m2)-sqrt(m1));vec3 n=vec3(q/R,sqrt(1.-r*r));float l=clamp(dot(n,normalize(vec3(.5,.4,.75))),0.,1.);
    vec3 mc=vec3(.86,.84,.92)*(.35+.75*l)*(.8+.3*fbm(q*30.));vec3 gc=clamp(mix(vec3(dot(uGlow,vec3(.333))),uGlow,2.2),0.,1.);o=vec4(mix(mc,gc*1.7+.08,crack*.95),1.);}
  else o=vec4(uGlow,exp(-(r-1.)*5.)*.45);
  // pieces drifting off it
  for(int k=0;k<7;k++){float fk=float(k),a=fk*.9+uT*.01*(1.+fk*.3),rr=R*(1.35+.3*h21(vec2(fk,2.)));vec2 pc=vec2(cos(a),sin(a)*.6)*rr;float pr=R*(.05+.07*h21(vec2(fk,7.)));float dd=length(q-pc);
    if(dd<pr){vec3 n=vec3((q-pc)/pr,sqrt(max(0.,1.-dd*dd/(pr*pr))));o=vec4(vec3(.8,.78,.88)*(.3+.8*clamp(dot(n,vec3(.5,.4,.75)),0.,1.))+uGlow*.25,1.);}}
  return o;}
vec3 aurora(vec3 d){if(d.z<.02)return vec3(0.);vec2 hz=normalize(d.xy+vec2(1e-5));float u=atan(hz.y,hz.x);vec3 a=vec3(0.);
  for(int k=0;k<2;k++){float fk=float(k),base=.14+.08*fk+.07*sin(u*2.+uT*.11+fk*2.)+.05*n2(vec2(u*3.+uT*.07,fk)),h=.22+.1*fk;float x=(d.z-base)/h;if(x<0.||x>1.)continue;
    float rays=.45+.55*n2(vec2(u*55.+uT*.6,fk*9.)),fade=smoothstep(0.,.08,x)*(1.-x)*(1.-x);vec3 col=mix(mix(vec3(.2,1.,.6),uGlow,.45),mix(vec3(.75,.35,1.),uGlow,.3),x);a+=col*rays*fade*.75;}
  return a;}
${LOW_SKY}${VLY_AIR}
vec3 lowAir(vec2 h){vec3 o=lowSky(h,uHor,uSun,uSunCol,uWarm,uSunK*(1.-uNight));return uAir.z>0.?vlySky(normalize(vec3(h,.03)),o,uAir,uSun,uNight):o;}
/* mountains with flat cut faces (the new land): heights on a net of triangles that closes round the horizon after N steps, so every face is even; x the height, yz how it leans */
vec3 tri(vec2 p,float N){p.x+=p.y*.5;vec2 i=floor(p),f=p-i;
  #define TH(o) h21(vec2(mod(i.x+o.x,N),i.y+o.y)+uSeed)
  float a=TH(vec2(0.,0.)),b=TH(vec2(1.,0.)),c=TH(vec2(0.,1.)),d=TH(vec2(1.,1.));vec2 g=f.x+f.y<1.?vec2(b-a,c-a):vec2(d-c,d-b);float h=f.x+f.y<1.?a+g.x*f.x+g.y*f.y:d+g.x*(f.x-1.)+g.y*(f.y-1.);return vec3(h,g.x,g.y-.5*g.x);}
float crest(float u,float N,float k){float x=u*N,i=floor(x),f=x-i,a=h21(vec2(mod(i,N),k+uSeed)),b=h21(vec2(mod(i+1.,N),k+uSeed));a=mod(i,2.)<.5?a*.42:.58+.42*a;b=mod(i,2.)<.5?.58+.42*b:b*.42;return mix(a,b,f);}
// the two back ranges: how high they stand at u, 0 to 1 round the horizon
float peaks(float u,float k){return uPeak.x*(.058+.03*k)*(.24+.68*crest(u,k<.5?60.:42.,k*7.+1.)+.2*crest(u,k<.5?170.:126.,k*7.+2.)*uPeak.y+.05*crest(u,310.,k*7.+3.));}
vec3 mount(vec3 d,float u,float h,float k,vec3 lo){float v=(h-d.z)/h,N=k<.5?120.:90.;/* down from the top, 0 to 1 */
  vec2 q=vec2(u*N,d.z*N/6.2832*1.05);q+=vec2(n2(vec2(q.x*.8,q.y*.9)+k*5.)-.5,n2(vec2(q.x*.9+7.,q.y*.8))-.5)*vec2(1.3,.8)*(1.-step(.985,u)-step(u,.015));float lean=clamp((peaks(u+.0035,k)-peaks(u-.0035,k))*26.,-1.,1.);vec3 a=tri(q*vec2(1.,.8)+vec2(0.,k*9.),N),b=tri(q*vec2(3.,2.2)+vec2(0.,k*5.),N*3.),c=tri(q*vec2(7.,4.)+3.,N*7.);
  vec2 g=a.yz*1.1+b.yz*.8+c.yz*.3;g.x+=lean*1.1;vec2 hz=normalize(d.xy),side=vec2(-hz.y,hz.x);vec3 n=normalize(vec3(-hz-side*g.x*1.5,.55+g.y*.9));
  // spurs and gullies run down from the tops
  float gl=abs(2.*n2(vec2(q.x*2.6+a.x*2.,q.y*.55+k*3.))-1.),gully=(1.-smoothstep(.0,.22,gl))*smoothstep(.05,.35,v);
  vec3 sd=normalize(vec3(uSun.xy,max(uSun.z,.06)*1.3+.12)),md=normalize(vec3(uMoon.xy,uMoon.z+.3));float lit=max(dot(n,sd),0.),day=1.-uNight,dir=dot(normalize(uSun.xy),hz);
  vec3 sunl=uSunCol*(.62*lit)*uSunK,skyl=mix(uHor,uZen,.45)*(.42+.28*n.z)+vec3(.10,.11,.13)*day*(1.-uSunK);vec3 L=sunl*1.35+skyl*mix(.95,.6,uNight)+vec3(.5,.6,.85)*max(dot(n,md),0.)*.10*uNight;
  vec3 rock=mix(vec3(.40,.39,.40),vec3(.56,.54,.52),.5*a.x+.5*b.x)*(.82+.3*c.x);rock*=1.-.45*gully;
  // snow lies where it is high and not too steep; thin blue cracks run through it
  float sn=smoothstep(.62,.42,v+(b.x-.5)*.55+(a.x-.5)*.35+gully*.16)*smoothstep(-.35,.05,n.z-.52+(c.x-.5)*.25)*uFar.z*smoothstep(.03,.06,h);
  float cr=abs(2.*n2(vec2(q.x*5.+b.x*3.,q.y*3.2+k))-1.),crack=(1.-smoothstep(.02,.1,cr))*smoothstep(.5,.66,n2(q*1.3+8.));
  vec3 snow=mix(vec3(.95,.97,1.),vec3(.45,.68,.92),crack*.75);vec3 c0=mix(rock,snow,sn)*L*1.5;
  float ev=exp(-pow((uAir.w-.05)/.2,2.))*(1.-uOver);c0=mix(c0,c0*vec3(1.35,.82,.74)+vec3(.20,.06,.05)*(.35+lit),ev*smoothstep(.75,.1,v)*(.35+.65*lit)*step(0.,uAir.w+.25));
  float mist=smoothstep(h*.5,0.,d.z);return mix(vlyFar(c0,k<.5?1500.:2300.,lo,2600.),lo,mist*.85);}
/* Phase 12 (2026-12-20): the far view, like the owner's misty-forest pictures: four ranges of hills along the whole horizon, mountains at the
   back and wooded hills in front, each one hazier than the one before it and misty in its valleys, so they fade into the horizon's own colour
   (lowSky, which the far land's fog ends in too: no line where the land stops). A few giant trees stand on the nearest range. Noise is taken
   round the circle of the horizon, so there is no seam behind you. Painted in the sky, so it costs no shapes and always sits on the horizon. */
// uFar: hill, peak, snow, haze; uFar2: woods, giant, shape, fire (Phases 14 and 15, FAR_DEF)
float range(vec2 hz,float fk){vec2 q=hz*(2.2+fk*1.1)+vec2(uSeed*(1.+fk),fk*7.3);float r=fbm(q),m=1.-abs(2.*n2(q*1.7+3.)-1.);
  float h=(.006+.0075*fk+(.012+.017*fk)*r+(.004+.015*fk)*m*m*(.4+.8*uFar.y))*uFar.x;
  return fk<.5?h+(.0035*n2(hz*520.+uSeed)+.002*n2(hz*170.))*uFar2.x:fk<1.5?h+.002*n2(hz*300.+uSeed)*uFar2.x:h;}// the front two are wooded: a ragged line of tree tops
vec3 ridges(vec3 d,vec3 col){if(uRidgeOn<.5||d.z>.3)return col;vec2 hz=normalize(d.xy+vec2(1e-5));
  vec3 lo=lowAir(hz);float un=atan(hz.y,hz.x)/6.28318+.5;
  if(d.z>-.004)for(int k=0;k<4;k++){float fk=float(k);/* from the nearest: what stands behind it is not worked out */if(uAir.z>0.&&k>1){float hp=peaks(un,fk-2.);if(d.z<hp){col=mount(d,un,hp,fk-2.,lo);break;}continue;}
    float h=range(hz,fk);if(d.z>h)continue;
    float hz0=.3+.19*fk,mist=1.-smoothstep(-.004,h*.75+.004,d.z),haze=mix(hz0,1.,mist*(.75-.1*fk));haze+=(1.-haze)*uFar.w*(.4+.15*fk);
    vec3 rc=mix(uRidge,uRidge2,smoothstep(.5,2.5,fk))*(.85+.3*smoothstep(h-.006,h,d.z));// a lighter rim along the top, where the light catches it; the far ones in the back colour
    // snow on the tops of the back ranges, lit as the ridges are
    if(uFar.z>0.&&fk>1.5){float sn=smoothstep(h*.72,h*.8,d.z+.004*n2(hz*240.+fk))*smoothstep(.035,.06,h)*uFar.z;rc=mix(rc,vec3(.92,.94,.97)*min(1.,dot(uRidge2,vec3(.333))*2.6+.2),sn);}
    // fire (Phase 15): the tops of the back ranges glow like volcanoes, the glow less hazed than the rock
    if(uFar2.w>0.&&fk>1.5){float fg=smoothstep(h-.006,h,d.z)*smoothstep(.03,.05,h)*uFar2.w*(.6+.4*n2(hz*300.+fk));col=mix(rc,lo,haze);col=mix(col,uGlow*1.5,fg*.8);break;}
    if(uAir.z>0.){col=mix(vlyFar(rc,k>0?620.:300.,lo,1500.),lo,mist*.8);break;}
    col=mix(rc,lo,haze);break;}
  // under the horizon only the haze itself, as the far land has it: seen from a tower there was a darker strip between the two (2026-12-22)
  col=mix(col,lo,smoothstep(.014,-.004,d.z));
  // giant trees far off on the nearest range: a tall bare trunk and a ragged crown above the tree tops
  // the kind (uFar2.z): 0 a tree, 1 a willow, 2 a giant mushroom, 3 a standing stone, 4 a pine
  float sk=uFar2.z;for(int i=0;i<6;i++){float fi=float(i);if(fi>=uFar2.y)continue;float az=fi*1.047+uSeed*2.3+.4*h21(vec2(fi,uSeed)),a=atan(hz.y,hz.x),dx=mod(a-az+3.14159,6.28318)-3.14159;if(abs(dx)>.06)continue;
    vec2 b=vec2(cos(az),sin(az));float g0=range(b,0.)-.003,H=(.026+.016*h21(vec2(fi,4.)))*(sk>2.5&&sk<3.5?.6:sk>1.5&&sk<2.5?1.5:1.),w=H*(sk>1.5&&sk<2.5?.13:.07),cy=g0+H*.78,ry=H*.28,rx=H*.34,ns=.18*n2(vec2(dx,d.z)*900.+fi)+.12*n2(vec2(dx,d.z)*240.);
    bool on=abs(dx)<w*(1.-.4*(d.z-g0)/H)&&d.z<cy&&d.z>g0-.01;
    if(sk<.5)on=on||length(vec2(dx/rx,(d.z-cy)/ry))-ns<1.;
    else if(sk<1.5){float cw=H*.5,c2=g0+H*.62;on=on||length(vec2(dx/cw,(d.z-c2)/(H*.26)))-ns<1.||abs(dx)<cw*.95&&d.z<c2&&d.z>c2-H*(.35+.25*n2(vec2(dx*700.,fi)))&&fract(dx*900.+fi)>.35;}// drooping curtains
    else if(sk<2.5){float c2=g0+H*.74;on=on||d.z>c2-H*.06&&length(vec2(dx/(H*.6),(d.z-c2)/(H*.3)))<1.;}// a stalk under a broad cap
    else if(sk<3.5)on=abs(dx)<H*.3*(1.-.25*(d.z-g0)/H)&&d.z<g0+H*(.9+.2*h21(vec2(fi,9.)))&&d.z>g0-.01;// a standing stone
    else if(sk<4.5)on=on||d.z>g0+H*.18&&d.z<g0+H*1.05&&abs(dx)<H*.3*(1.-(d.z-g0-H*.18)/(H*.87))*(.85+.15*sin((d.z-g0)/H*40.));// a pine, its tiers
    else if(sk<5.5){float top=g0+H*(1.15-.3*step(0.,dx)-.1*n2(vec2(dx*900.,fi)));on=abs(dx)<H*.17&&d.z<top&&d.z>g0-.01&&!(d.z>top-H*.07&&fract(dx/(H*.085))<.5);}// a ruined tower, broken on one side
    else{on=abs(dx)<H*.05*(1.-.5*(d.z-g0)/H)&&d.z<g0+H*.85&&d.z>g0-.01;for(int k=0;k<4;k++){float fk2=float(k),s2=mod(fk2,2.)*2.-1.;vec2 a0=vec2(0.,g0+H*(.38+.12*fk2)),a1=vec2(s2*H*(.28+.05*fk2),g0+H*(.7+.1*fk2)),pa=vec2(dx,d.z)-a0,ba=a1-a0;
      float t=clamp(dot(pa,ba)/dot(ba,ba),0.,1.);if(length(pa-ba*t)<H*.022*(1.-.6*t))on=true;}}// a dead tree: a bare trunk and crooked limbs
    if(on){float haze=mix(.36,1.,1.-smoothstep(-.004,g0*.75+.004,d.z))*.92;haze+=(1.-haze)*uFar.w*.4;if(uAir.z>0.)col=mix(vlyFar(uRidge*(.8+.25*smoothstep(cy,cy+ry,d.z)),300.,lo,1500.),lo,.8*(1.-smoothstep(-.004,g0*.75+.004,d.z)));else col=mix(uRidge*(.8+.25*smoothstep(cy,cy+ry,d.z)),lo,haze);
      if(uFar2.w>0.)col=mix(col,uGlow*1.5,smoothstep(g0+H*.45,g0+H*.9,d.z)*uFar2.w*(.5+.5*n2(vec2(dx*1500.,d.z*1500.+uT*3.))));}}// burning
  return col;}
void main(){vec3 d=normalize(vDir);float el=d.z,day=1.-uNight;
  vec3 col=vec3(0.);if(el>0.){// at the horizon and under it the haze below covers all of this
  col=mix(uHor,uZen,pow(clamp(el*1.8,0.,1.),.6));if(el<0.)col=mix(uHor,uHor*.82,smoothstep(0.,-.25,el));
  // dawn and dusk glow toward the sun
  vec2 sh=normalize(uSun.xy+vec2(1e-5));col+=uSunCol*pow(max(dot(normalize(d.xy+vec2(1e-5)),sh),0.),4.)*(1.-smoothstep(-.05,.4,el))*uWarm*.55;
  if(uAir.z>0.)col=vlySky(el<0.?normalize(vec3(d.xy,.0)):d,col,uAir,uSun,uNight);
  // night: Milky Way, stars, the odd shooting star (snow: a brighter Milky Way; under cloud they fade)
  float clear=1.-uOver*.9;
  if(uNight>.02){float k=uNight*clear*smoothstep(-.01,.05,el);col+=milky(d,(.55+.6*uSnow)*(1.-uMyst*.5))*k;
    col+=vec3(.75,.85,1.)*(pstars(d,420.,.986)*.9+pstars(d,260.,.993)*.7)*k*(.6+.4*sin(uT*2.+h31(floor(d*420.))*50.));
    col+=mix(vec3(.8,.9,1.),vec3(1.,.85,.7),step(.8,h31(floor(d*90.))))*bstars(d,90.,.93)*k*1.3;col+=vec3(1.,.97,.9)*(shoot(d,7.,0.)+shoot(d,11.,.5))*k*1.4;
    // the moon (not on mysterious nights, which have their own)
    if(uMyst<.5){float md=dot(d,uMoon);if(md>.99){vec2 q=loc(d,uMoon);float r=length(q)/.045;if(r<1.)col=mix(col,vec3(.92,.93,.98)*(.75+.25*fbm(q*90.)),uNight*smoothstep(1.,.92,r));}col+=vec3(.5,.6,.85)*pow(max(md,0.),60.)*.25*uNight;}}
  // mysterious night: nebula, aurora, the shattered moon
  if(uMyst>.5&&uNight>.02){float k=uNight*clear;float nb=fbm3(d*2.2+uSeed);vec3 neb=mix(vec3(.55,.12,.6),vec3(.1,.55,.7),fbm3(d*3.1+4.))*smoothstep(.45,.85,nb)*.55;col+=mix(neb,uGlow*.5*smoothstep(.5,.9,nb),.3)*k*smoothstep(0.,.2,el);
    col+=aurora(d)*k;vec4 m=brokenMoon(d);col=mix(col,m.rgb,m.a*clear*smoothstep(${SKY_ONE[0]},${SKY_ONE[1]},uNight));}
  // the day sky: the sun, mysterious sights, then clouds over all of it
  if(day>.02){col+=sunGlow(d)*day;
    if(uMyst>.5){vec4 p=planet(d);col=mix(col,p.rgb,p.a*smoothstep(${SKY_ONE[0]},${SKY_ONE[1]},day)*.97);
      for(int k=0;k<3;k++){float fk=float(k);vec4 is=island(d,uSeed*.5+1.9+fk*2.1,.11+.09*fk,.07+.03*h21(vec2(fk,9.)),fk*3.7);col=mix(col,is.rgb,is.a*day);}
      vec3 mq=d*70.+vec3(0.,0.,-uT*.6);vec3 mi=floor(mq);float mh=h31(mi);if(mh>.985){vec3 mc=h33(mi)*.6+.2;col+=uGlow*1.3*smoothstep(.22,0.,length(fract(mq)-mc))*day*(.5+.5*sin(uT*3.+mh*40.));}}}
  vec4 cl=clouds(d);if(uNight>.5)cl.a*=mix(.85,1.,uOver);col=mix(col,cl.rgb,cl.a);}
  // the haze of the horizon: the lowest three degrees turn into the one colour the far land has there; the sun's disc still shows in it
  float bd=1.-smoothstep(0.,.05,el);if(bd>0.)col=mix(col,lowAir(normalize(d.xy+vec2(1e-5)))+uSunCol*smoothstep(.028,.02,length(d-uSun))*1.5*uSunK*day,bd);
  col=ridges(d,col);// in front of the sky, the sun and the horizon's clouds; the land is drawn over them
  // snow at night: flakes drifting down across the stars
  if(uSnow>.02){vec3 fq=d+vec3(sin(uT*.4+d.y*7.)*.01,0.,uT*.02);col+=vec3(.85,.9,1.)*(pstars(fq,160.,.965)*.8+bstars(fq,60.,.95)*.6)*uSnow*smoothstep(-.05,.1,el);}
  col+=vec3(.6,.65,.8)*uFlash*.35;// the whole sky flickers with the lightning
  gl_FragColor=vec4(col,.15);}`;

export function createSky(scene){
  const geo=new SphereGeometry(1,48,24),U={uAir:{value:new Vector4()},uPeak:{value:new Vector2(1,1)},uHorN:{value:new Vector3()},uT:{value:0},uNight:{value:0},uCloud:{value:.4},uOver:{value:0},uSunK:{value:1},uWarm:{value:0},uSnow:{value:0},uStorm:{value:0},uFlash:{value:0},uMyst:{value:0},uSeed:{value:0},
    uRidgeOn:{value:0},uRidge:{value:new Vector3(.2,.3,.2)},uRidge2:{value:new Vector3(.2,.3,.2)},uFar:{value:new Vector4(1,.5,0,0)},uFar2:{value:new Vector4(1,6,0,0)},uZen:{value:new Vector3()},uHor:{value:new Vector3()},uSun:{value:new Vector3(0,0,1)},uSunCol:{value:new Vector3(1,1,1)},uMoon:{value:new Vector3(0,0,1)},uLit:{value:new Vector3(1,1,1)},uDark:{value:new Vector3(.6,.7,.85)},uGlow:{value:new Vector3(.75,.5,1)},uWind:{value:new Vector2()}};
  const mat=new ShaderMaterial({vertexShader:VERT,fragmentShader:FRAG,uniforms:U,side:DoubleSide,depthTest:false,depthWrite:false});// both sides: this view mirrors the picture (voxel.js)
  const dome=new Mesh(geo,mat);dome.frustumCulled=false;dome.renderOrder=-1000;dome.visible=false;scene.add(dome);
  const v3=(u,c)=>u.value.set(c.r,c.g,c.b);let last=null;
  return{
    /* C: the camera (its eye, C.E), on: how much of the sky shows (0 hides it), s: skyState(...), time in seconds, seed */
    update(C,on,s,time,seed){dome.visible=!!(C&&C.persp&&on>.01&&s);if(!dome.visible)return;last=s;dome.position.set(C.E[0],C.E[1],C.E[2]);dome.scale.setScalar(2400);dome.updateMatrix();dome.updateMatrixWorld();
      U.uT.value=time||0;U.uNight.value=s.night;U.uCloud.value=s.cloud;U.uOver.value=s.over;U.uSunK.value=s.sunK;U.uWarm.value=s.warm;U.uSnow.value=s.snow;U.uStorm.value=s.storm;U.uFlash.value=s.flash;U.uMyst.value=s.myst;U.uSeed.value=seed||0;
      U.uRidgeOn.value=s.ridge?1:0;if(s.ridge){v3(U.uRidge,s.ridge);v3(U.uRidge2,s.ridge2||s.ridge);const f=s.far||FAR_DEF;U.uFar.value.set(f.hill,f.peak,f.snow,f.haze);U.uFar2.value.set(f.woods,f.giant,f.shape,f.fire||0)}if(s.air){U.uAir.value.set(...s.air);v3(U.uHorN,s.horN);U.uPeak.value.set(...s.peaks)}else U.uAir.value.z=0;v3(U.uZen,s.zen);v3(U.uHor,s.hor);U.uSun.value.copy(s.sun);U.uMoon.value.copy(s.moon);v3(U.uSunCol,s.sunCol);v3(U.uLit,s.lit);v3(U.uDark,s.dark);v3(U.uGlow,s.glow);U.uWind.value.copy(s.wind)},
    last:()=>last,
    dispose(){scene.remove(dome);geo.dispose();mat.dispose()}};
}
