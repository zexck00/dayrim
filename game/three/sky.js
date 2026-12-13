/* Skies (owner request 2026-12-11). The land stays as it is; above it, a dome round the camera that only shows when the
   view looks toward the horizon (the third-person camera). It is drawn first, writes no depth, and marks its pixels with
   alpha .15 so the post pass leaves them out of fog, grade and the night tint (the sky does its own day and night).
   Day: blue with drifting anime clouds, a sun with soft rays and a bank of cumulus on the horizon, changing with the hour
   (dawn, morning, noon, afternoon, dusk) and the weather (rain and storms grey it over, lightning lights the clouds, snow
   pales it). Night: a starry sky with the Milky Way, twinkling stars and the odd shooting star; with snow, a brighter
   Milky Way and flakes drifting across it. Mysterious day (eerie stages): a pastel sky with a ringed planet, floating
   islands with waterfalls and rising motes. Mysterious night: a nebula, aurora curtains and a shattered moon with glowing
   cracks and drifting pieces. Both take their colours from the stage's own glow. */
import {SphereGeometry,ShaderMaterial,Mesh,DoubleSide,Vector2,Vector3,Color} from '../vendor/three.module.js';

/* the stages whose sky is mysterious: the dark and magic lands (Webbed Barrow, Sporefall Marsh, Midnight Warrens,
   Blightmoor, The Last Night) */
export const SKY_MYST=new Set(['Webbed Barrow','Sporefall Marsh','Midnight Warrens','Blightmoor','The Last Night']);
/* zenith and horizon through the day: [hour, zenith, horizon]; the colours of the owner's pictures at noon and at night */
export const SKY_KEYS=[[0,'#03081c','#0c2152'],[4.4,'#050b22','#12285a'],[5.4,'#1c2c62','#d07a74'],[6.2,'#355aa8','#ffb07e'],[7.4,'#2c6cd0','#a8d2f4'],
  [10,'#1e62d8','#a4d4fa'],[15,'#2466d0','#b2daf6'],[16.8,'#3a62b6','#f0c496'],[18.2,'#2a3880','#ff8656'],[19.2,'#121a4a','#6a4676'],[20.4,'#050b22','#0f2050'],[24,'#03081c','#0c2152']];
const tc=new Color(),tc2=new Color(),tc3=new Color();
function keyAt(h){h=((h%24)+24)%24;let i=0;while(i<SKY_KEYS.length-2&&SKY_KEYS[i+1][0]<=h)i++;const a=SKY_KEYS[i],b=SKY_KEYS[i+1],k=(h-a[0])/(b[0]-a[0]||1),e=k*k*(3-2*k);
  return[tc.set(a[1]).lerp(tc2.set(b[1]),e).clone(),tc.set(a[2]).lerp(tc2.set(b[2]),e).clone()]}
/* The sky's numbers for a moment: hour, night (0 to 1), wx {rain,snow,gloom,storm,flash,wind,dir}, myst (0 or 1), glow (the
   stage's glow colour). Kept apart from Three.js drawing so the tests can check them, and so fog can take the horizon. */
export function skyState(hour,night,wx={},myst=0,glow='#c080ff'){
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
  const sunCol=new Color('#fff4dc').lerp(tc.set('#ff9a50'),warm);
  // night is mostly clear (stars by default; snow at night falls from a clear, starry sky, as in the owner's picture)
  const cloud=Math.min(.97,(myst?.36:.52)*(1-.55*night)+.08*(wx.wind||0)+over*.62*(1-.7*snow*night)+snow*.3*(1-night));
  const lit=new Color(myst?'#fff0fa':'#ffffff').lerp(tc.set('#ffb48a'),warm*.7).lerp(tc.set('#9aa0aa'),over*.75).lerp(tc.set('#28324a'),night*.85);
  const dark=new Color(myst?'#a890d0':'#9fb4d8').lerp(tc.set('#7a5a8a'),warm*.6).lerp(tc.set('#4a505c'),over*.85).lerp(tc.set('#0b1120'),night*.9);
  if(myst){lit.lerp(tc.set(glow),.12);dark.lerp(tc.set(glow).multiplyScalar(.6),.2)}
  return{zen,hor,sun,moon,sunCol,sunK:Math.max(0,Math.min(1,(Math.sin(th)+.08)*6))*(1-over*.9)*day,warm,cloud,lit,dark,night,over,snow,storm,flash:wx.flash||0,
    wind:new Vector2(-(wx.dir===undefined?1:wx.dir)*(.004+.012*(wx.wind||.3)),.002),myst:myst?1:0,glow:new Color(glow)}}

/* The sky along the horizon, and so the colour the far land fades into (post.js): with two different ones a hard line showed where they meet. The
   hour's own colour, the glow of dawn and dusk, and the soft light of a low sun. h: which way you look, along the ground. */
export const LOW_SKY=`vec3 lowSky(vec2 h,vec3 hor,vec3 sun,vec3 sunCol,float warm,float sunK){
  float r=length(vec3(h,0.)-sun);return hor+sunCol*(pow(max(dot(h,normalize(sun.xy+vec2(1e-5))),0.),4.)*warm*.53+(exp(-r*10.)*.6+exp(-r*2.8)*.22)*sunK);}
`;
const VERT=`varying vec3 vDir;void main(){vDir=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`;
const FRAG=`precision highp float;varying vec3 vDir;
uniform float uT,uNight,uCloud,uOver,uSunK,uWarm,uSnow,uStorm,uFlash,uMyst,uSeed;uniform vec3 uZen,uHor,uSun,uSunCol,uMoon,uLit,uDark,uGlow;uniform vec2 uWind;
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
  float hz=smoothstep(-.02,.22,d.z);col=mix(uHor,col,mix(.45,1.,hz));return vec4(col,a*mix(.7,1.,hz));}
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
${LOW_SKY}void main(){vec3 d=normalize(vDir);float el=d.z,day=1.-uNight;
  // the gradient, darker just under the horizon (seen only where the land ends)
  vec3 col=mix(uHor,uZen,pow(clamp(el*1.8,0.,1.),.6));if(el<0.)col=mix(uHor,uHor*.82,smoothstep(0.,-.25,el));
  // dawn and dusk glow toward the sun
  vec2 sh=normalize(uSun.xy+vec2(1e-5));col+=uSunCol*pow(max(dot(normalize(d.xy+vec2(1e-5)),sh),0.),4.)*(1.-smoothstep(-.05,.4,el))*uWarm*.55;
  // night: Milky Way, stars, the odd shooting star (snow: a brighter Milky Way; under cloud they fade)
  float clear=1.-uOver*.9;
  if(uNight>.02){float k=uNight*clear*smoothstep(-.01,.05,el);col+=milky(d,(.55+.6*uSnow)*(1.-uMyst*.5))*k;
    col+=vec3(.75,.85,1.)*(pstars(d,420.,.986)*.9+pstars(d,260.,.993)*.7)*k*(.6+.4*sin(uT*2.+h31(floor(d*420.))*50.));
    col+=mix(vec3(.8,.9,1.),vec3(1.,.85,.7),step(.8,h31(floor(d*90.))))*bstars(d,90.,.93)*k*1.3;col+=vec3(1.,.97,.9)*(shoot(d,7.,0.)+shoot(d,11.,.5))*k*1.4;
    // the moon (not on mysterious nights, which have their own)
    if(uMyst<.5){float md=dot(d,uMoon);if(md>.99){vec2 q=loc(d,uMoon);float r=length(q)/.045;if(r<1.)col=mix(col,vec3(.92,.93,.98)*(.75+.25*fbm(q*90.)),uNight*smoothstep(1.,.92,r));}col+=vec3(.5,.6,.85)*pow(max(md,0.),60.)*.25*uNight;}}
  // mysterious night: nebula, aurora, the shattered moon
  if(uMyst>.5&&uNight>.02){float k=uNight*clear;float nb=fbm3(d*2.2+uSeed);vec3 neb=mix(vec3(.55,.12,.6),vec3(.1,.55,.7),fbm3(d*3.1+4.))*smoothstep(.45,.85,nb)*.55;col+=mix(neb,uGlow*.5*smoothstep(.5,.9,nb),.3)*k*smoothstep(0.,.2,el);
    col+=aurora(d)*k;vec4 m=brokenMoon(d);col=mix(col,m.rgb,m.a*k);}
  // the day sky: the sun, mysterious sights, then clouds over all of it
  if(day>.02){col+=sunGlow(d)*day;
    if(uMyst>.5){vec4 p=planet(d);col=mix(col,p.rgb,p.a*day*.95);
      for(int k=0;k<3;k++){float fk=float(k);vec4 is=island(d,uSeed*.5+1.9+fk*2.1,.11+.09*fk,.07+.03*h21(vec2(fk,9.)),fk*3.7);col=mix(col,is.rgb,is.a*day);}
      vec3 mq=d*70.+vec3(0.,0.,-uT*.6);vec3 mi=floor(mq);float mh=h31(mi);if(mh>.985){vec3 mc=h33(mi)*.6+.2;col+=uGlow*1.3*smoothstep(.22,0.,length(fract(mq)-mc))*day*(.5+.5*sin(uT*3.+mh*40.));}}}
  vec4 cl=clouds(d);if(uNight>.5)cl.a*=mix(.85,1.,uOver);col=mix(col,cl.rgb,cl.a);
  // the haze of the horizon: the lowest three degrees turn into the one colour the far land has there; the sun's disc still shows in it
  float bd=1.-smoothstep(0.,.05,el);if(bd>0.)col=mix(col,lowSky(normalize(d.xy+vec2(1e-5)),uHor,uSun,uSunCol,uWarm,uSunK*day)+uSunCol*smoothstep(.028,.02,length(d-uSun))*1.5*uSunK*day,bd);
  // snow at night: flakes drifting down across the stars
  if(uSnow>.02){vec3 fq=d+vec3(sin(uT*.4+d.y*7.)*.01,0.,uT*.02);col+=vec3(.85,.9,1.)*(pstars(fq,160.,.965)*.8+bstars(fq,60.,.95)*.6)*uSnow*smoothstep(-.05,.1,el);}
  col+=vec3(.6,.65,.8)*uFlash*.35;// the whole sky flickers with the lightning
  gl_FragColor=vec4(col,.15);}`;

export function createSky(scene){
  const geo=new SphereGeometry(1,48,24),U={uT:{value:0},uNight:{value:0},uCloud:{value:.4},uOver:{value:0},uSunK:{value:1},uWarm:{value:0},uSnow:{value:0},uStorm:{value:0},uFlash:{value:0},uMyst:{value:0},uSeed:{value:0},
    uZen:{value:new Vector3()},uHor:{value:new Vector3()},uSun:{value:new Vector3(0,0,1)},uSunCol:{value:new Vector3(1,1,1)},uMoon:{value:new Vector3(0,0,1)},uLit:{value:new Vector3(1,1,1)},uDark:{value:new Vector3(.6,.7,.85)},uGlow:{value:new Vector3(.75,.5,1)},uWind:{value:new Vector2()}};
  const mat=new ShaderMaterial({vertexShader:VERT,fragmentShader:FRAG,uniforms:U,side:DoubleSide,depthTest:false,depthWrite:false});// both sides: this view mirrors the picture (voxel.js)
  const dome=new Mesh(geo,mat);dome.frustumCulled=false;dome.renderOrder=-1000;dome.visible=false;scene.add(dome);
  const v3=(u,c)=>u.value.set(c.r,c.g,c.b);let last=null;
  return{
    /* C: the camera (its eye, C.E), on: how much of the sky shows (0 hides it), s: skyState(...), time in seconds, seed */
    update(C,on,s,time,seed){dome.visible=!!(C&&C.persp&&on>.01&&s);if(!dome.visible)return;last=s;dome.position.set(C.E[0],C.E[1],C.E[2]);dome.scale.setScalar(2400);dome.updateMatrix();dome.updateMatrixWorld();
      U.uT.value=time||0;U.uNight.value=s.night;U.uCloud.value=s.cloud;U.uOver.value=s.over;U.uSunK.value=s.sunK;U.uWarm.value=s.warm;U.uSnow.value=s.snow;U.uStorm.value=s.storm;U.uFlash.value=s.flash;U.uMyst.value=s.myst;U.uSeed.value=seed||0;
      v3(U.uZen,s.zen);v3(U.uHor,s.hor);U.uSun.value.copy(s.sun);U.uMoon.value.copy(s.moon);v3(U.uSunCol,s.sunCol);v3(U.uLit,s.lit);v3(U.uDark,s.dark);v3(U.uGlow,s.glow);U.uWind.value.copy(s.wind)},
    last:()=>last,
    dispose(){scene.remove(dome);geo.dispose();mat.dispose()}};
}
