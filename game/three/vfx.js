/* GPU-drawn particles, updated on the CPU (a few thousand at most): weather around the camera for each
   stage, and short bursts (sparks, embers, dust) that combat asks for. Particles are square pixels in the
   low-resolution frame, so they stay crisp through the palette and dither pass. */
import {BufferGeometry,Float32BufferAttribute,Points,ShaderMaterial,Color,CustomBlending,AddEquation,SrcAlphaFactor,OneFactor,OneMinusSrcAlphaFactor,ZeroFactor} from '../vendor/three.module.js';
import {GROUND} from './weather.js';

const VERT=`attribute vec3 color;attribute float size,alpha;varying vec3 vC;varying float vA,vS;
void main(){vC=color;vA=alpha;vS=size;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);gl_PointSize=size;}`;
// small particles are square pixels; big ones (mist) are round puffs
const FRAG=`varying vec3 vC;varying float vA,vS;
void main(){vec2 d=gl_PointCoord-.5;if(vA<.01||(vS>5.&&dot(d,d)>.25))discard;gl_FragColor=vec4(vC,vA);}`;

/* Weather recipes: count, colours, size, glow, how they move */
export const WEATHER={
  butterflies:{n:26,cols:['#f0e070','#f08ab0','#e8e4d0','#6aa8c8'],size:[2,3],glow:false,z:[8,40],move:'flutter'},
  pollen:{n:120,cols:['#fff6c0','#f0e070'],size:[1,2],glow:true,z:[4,70],move:'drift',alpha:.55},
  fireflies:{n:70,cols:['#f0e070','#a8d060'],size:[2,3],glow:true,z:[4,32],move:'blink',night:true},
  dust:{n:90,cols:['#a89a7c','#c8c4b0'],size:[1,2],glow:false,z:[2,50],move:'drift',alpha:.5},
  spores:{n:130,cols:['#90e040','#a8d060','#c080ff'],size:[1,3],glow:true,z:[0,80],move:'rise',alpha:.7},
  leaves:{n:46,cols:['#2f7a3f','#4f8a3f','#5a9a48'],size:[2,3],glow:false,z:[0,90],move:'fall'},
  autumn:{n:80,cols:['#c88a30','#a8682a','#e8463f','#f0a040'],size:[2,3],glow:false,z:[0,90],move:'fall'},
  mist:{n:34,cols:['#a8dce4','#e8e4d0'],size:[14,22],glow:false,z:[0,10],move:'drift',alpha:.13},
  ash:{n:150,cols:['#6a6574','#8a8678','#c080ff'],size:[1,2],glow:false,z:[0,90],move:'fall',alpha:.75},
  embers:{n:150,cols:['#e8463f','#ff6a5f','#f0a040'],size:[1,3],glow:true,z:[0,90],move:'rise'}
};
const BURST_MAX=900;
/* Rain, snow and fireflies in the world itself (relax mode, owner 2026-12-20; f.fall {rain, snow, fire from 0 to 1, wind, dir}): how many
   of each at full strength in a view of 820 by 470, how high they start (top), how fast rain and snow fall, a raindrop's streak (seg
   pixels, gap apart), and how often a drop that lands splashes */
export const FALL={rain:340,snow:300,fire:46,top:300,rainV:760,snowV:38,seg:4,gap:5,splash:.12,max:1700};
const rnd=(a,b)=>a+Math.random()*(b-a);

function makePoints(n,glow){
  const g=new BufferGeometry();
  g.setAttribute('position',new Float32BufferAttribute(new Float32Array(n*3),3));g.setAttribute('color',new Float32BufferAttribute(new Float32Array(n*3),3));
  g.setAttribute('size',new Float32BufferAttribute(new Float32Array(n),1));g.setAttribute('alpha',new Float32BufferAttribute(new Float32Array(n),1));
  // keep the frame's alpha (the post pass reads it as a marker); glow adds light, the rest blends over
  const mat=new ShaderMaterial({vertexShader:VERT,fragmentShader:FRAG,transparent:true,depthWrite:false,blending:CustomBlending,blendEquation:AddEquation,
    blendSrc:SrcAlphaFactor,blendDst:glow?OneFactor:OneMinusSrcAlphaFactor,blendSrcAlpha:ZeroFactor,blendDstAlpha:OneFactor});
  const p=new Points(g,mat);p.frustumCulled=false;p.renderOrder=3;return p;
}

export function createVfx(scene){
  const soft=makePoints(BURST_MAX+260,false),glow=makePoints(BURST_MAX+260,true);scene.add(soft,glow);
  const col=new Color();let weather=null,wx=[],bursts=[];
  const fallS=makePoints(FALL.max,false),fallG=makePoints(80,true);scene.add(fallS,fallG);const fall={rain:[],snow:[],fire:[]};
  const put=(pts,i,x,y,z,c,s,a)=>{const g=pts.geometry.attributes;g.position.array.set([x,y,z],i*3);col.set(c);g.color.array.set([col.r,col.g,col.b],i*3);g.size.array[i]=s;g.alpha.array[i]=a};
  return{
    setWeather(kind){weather=WEATHER[kind]||null;wx=[]},
    /* sparks, embers or dust at a point; dir (radians) biases them, power scales count and speed */
    burst(x,y,z,c,{n=14,power=1,dir,up=60,life=.45,size=2,glow:g=true,grav=220}={}){
      for(let i=0;i<n*power&&bursts.length<BURST_MAX;i++){const a=dir===undefined?rnd(0,Math.PI*2):dir+rnd(-.9,.9),sp=rnd(40,150)*power;
        bursts.push({x,y,z,fl:Math.min(z,GROUND.wet(x,y)?GROUND.water:GROUND.stand(x,y)),vx:Math.cos(a)*sp,vy:Math.sin(a)*sp*.7,vz:rnd(up*.4,up)*power,t:life*rnd(.6,1.2),m:life,c:Array.isArray(c)?c[i%c.length]:c,s:Math.round(rnd(size*.6,size+.5)),g,grav})}
    },
    update(dt,f){
      const vw=f.vw,vh=f.vh,cx=f.cx,cy=f.cy,tm=f.time,night=f.night||0,reduced=f.reduced;
      let si=0,gi=0;
      // weather lives in a box the size of the view, wrapping around the camera
      if(weather){const W=weather,n=Math.min(260,Math.round(W.n*(reduced?.35:1)*Math.min(1.6,vw*vh/(820*470))));
        while(wx.length<n)wx.push({ox:Math.random(),oy:Math.random(),z:rnd(W.z[0],W.z[1]),ph:Math.random()*6.28,s:Math.round(rnd(W.size[0],W.size[1])),c:W.cols[(Math.random()*W.cols.length)|0],sp:rnd(.6,1.4)});
        for(let k=0;k<n;k++){const p=wx[k];
          const m=reduced?.25:1;let dx=0,dy=0,dz=0,a=W.alpha||1;
          if(W.move==='flutter'){dx=Math.sin(tm*.7*p.sp+p.ph)*60;dy=Math.cos(tm*.5*p.sp+p.ph)*40;dz=Math.sin(tm*6+p.ph)*4}
          else if(W.move==='drift'){p.ox+=dt*.006*p.sp*m;dy=Math.sin(tm*.3+p.ph)*12;dz=Math.sin(tm*.8+p.ph)*3}
          else if(W.move==='blink'){dx=Math.sin(tm*.4+p.ph)*30;dy=Math.cos(tm*.33+p.ph)*24;a=Math.max(0,Math.sin(tm*2*p.sp+p.ph))*(W.night?.25+night:1)}
          else if(W.move==='rise'){p.z+=dt*14*p.sp*m;if(p.z>W.z[1]){p.z=W.z[0];p.ox=Math.random();p.oy=Math.random()}dx=Math.sin(tm+p.ph)*6;a*=Math.min(1,(W.z[1]-p.z)/20)}
          else if(W.move==='fall'){p.z-=dt*22*p.sp*m;p.ox+=dt*.01*m;if(p.z<W.z[0]){p.z=W.z[1];p.ox=Math.random();p.oy=Math.random()}dx=Math.sin(tm*1.5+p.ph)*10}
          const x=cx-vw/2+(((p.ox*vw+dx)%vw)+vw)%vw,y=cy-vh/2+(((p.oy*(vh+120)+dy)%(vh+120))+vh+120)%(vh+120);
          if(W.glow)put(glow,gi++,x,y,p.z+dz,p.c,p.s,a);else put(soft,si++,x,y,p.z+dz,p.c,p.s,a)}
      }
      // bursts fly, fall and fade
      bursts=bursts.filter(b=>(b.t-=dt)>0);
      for(const b of bursts){b.x+=b.vx*dt;b.y+=b.vy*dt;b.z+=b.vz*dt;b.vz-=b.grav*dt;if(b.z<(b.fl||0)){b.z=b.fl||0;b.vz*=-.3;b.vx*=.6;b.vy*=.6}
        const a=Math.min(1,b.t/b.m*1.5);if(b.g)put(glow,gi++,b.x,b.y,b.z,b.c,b.s,a);else put(soft,si++,b.x,b.y,b.z,b.c,b.s,a)}
      for(const [pts,n] of [[soft,si],[glow,gi]]){const g=pts.geometry;g.setDrawRange(0,n);for(const k of ['position','color','size','alpha'])g.attributes[k].needsUpdate=true}
      fallStep(dt,f);
    },
    counts:()=>({weather:wx.length,bursts:bursts.length,rain:fall.rain.length,snow:fall.snow.length,fire:fall.fire.length}),
    dispose(){for(const p of [soft,glow,fallS,fallG]){p.geometry.dispose();p.material.dispose()}}
  };
  /* Each falls in a box round the camera that reaches further south (the sky over the ground in view stands there) and keeps its place
     in the world: one that leaves the box comes back in at its other side. A raindrop is a short slanting streak, a flake one pixel
     that sways, a firefly a glow that wanders and blinks. */
  function fallStep(dt,f){const F=f.fall;let si=0,gi=0;
    if(F){const k=(f.reduced?.35:1)*Math.min(1.6,f.vw*f.vh/(820*470)),bw=f.vw*1.15,bh=f.vh+FALL.top*1.4,x0=f.cx-bw/2,y0=f.cy-f.vh/2-40,tm=f.time||0,wx=-(F.dir||1)*(40+160*(F.wind===undefined?.3:F.wind));
      const wrap=p=>{p.x=x0+(((p.x-x0)%bw)+bw)%bw;p.y=y0+(((p.y-y0)%bh)+bh)%bh},at=()=>({x:x0+Math.random()*bw,y:y0+Math.random()*bh}),fit=(a,n,mk)=>{while(a.length<n)a.push(mk());if(a.length>n)a.length=n};
      fit(fall.rain,Math.round(FALL.rain*(F.rain||0)*k),()=>Object.assign(at(),{z:Math.random()*FALL.top,s:rnd(.8,1.2)}));
      fit(fall.snow,Math.round(FALL.snow*(F.snow||0)*k),()=>Object.assign(at(),{z:Math.random()*FALL.top,s:rnd(.6,1.4),ph:Math.random()*6.28,sz:Math.random()<.3?1:2}));
      fit(fall.fire,Math.round(FALL.fire*(F.fire||0)*k),()=>Object.assign(at(),{z:rnd(6,46),s:rnd(.6,1.4),ph:Math.random()*6.28,c:Math.random()<.5?'#f0e070':'#c8e070',sz:Math.random()<.4?3:2}));
      for(const p of fall.rain){p.z-=FALL.rainV*p.s*dt;p.x+=wx*dt;wrap(p);
        if(p.z<=0){if(Math.random()<FALL.splash&&bursts.length<BURST_MAX*.8&&!f.reduced)bursts.push({x:p.x,y:p.y,z:2,fl:0,vx:rnd(-40,40),vy:rnd(-25,25),vz:rnd(30,55),t:.16,m:.16,c:'#c8d8ec',s:1,g:false,grav:420});
          p.z+=FALL.top*rnd(.85,1.15);const q=at();p.x=q.x;p.y=q.y}
        for(let i=0;i<FALL.seg&&si<FALL.max;i++)put(fallS,si++,p.x-wx*.012*i,p.y,p.z+i*FALL.gap,'#a8bcd8',1,.55*(1-i/(FALL.seg+1)))}
      for(const p of fall.snow){p.z-=FALL.snowV*p.s*dt;p.x+=(wx*.35+Math.sin(tm*.9*p.s+p.ph)*14)*dt;wrap(p);if(p.z<=0){p.z+=FALL.top;const q=at();p.x=q.x;p.y=q.y}if(si<FALL.max)put(fallS,si++,p.x,p.y,p.z,'#eef3ff',p.sz,.9)}
      for(const p of fall.fire){wrap(p);const b=Math.max(0,Math.sin(tm*2*p.s+p.ph));if(b<.05||gi>=80)continue;put(fallG,gi++,p.x+Math.sin(tm*.4*p.s+p.ph)*30,p.y+Math.cos(tm*.33*p.s+p.ph)*24,p.z+Math.sin(tm*.8+p.ph)*5,p.c,p.sz,b*Math.min(1,F.fire*1.4))}}
    else for(const a of Object.values(fall))a.length=0;
    for(const [pts,n] of [[fallS,si],[fallG,gi]]){const g=pts.geometry;g.setDrawRange(0,n);for(const k of ['position','color','size','alpha'])g.attributes[k].needsUpdate=true}}
}
