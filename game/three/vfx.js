/* GPU-drawn particles, updated on the CPU (a few thousand at most): weather around the camera for each
   stage, and short bursts (sparks, embers, dust) that combat asks for. Particles are square pixels in the
   low-resolution frame, so they stay crisp through the palette and dither pass. */
import {BufferGeometry,Float32BufferAttribute,BufferAttribute,Points,Mesh,DoubleSide,ShaderMaterial,Color,CustomBlending,AddEquation,SrcAlphaFactor,OneFactor,OneMinusSrcAlphaFactor,ZeroFactor} from '../vendor/three.module.js';
import {GROUND} from './weather.js';

// uPx: 0 draws a particle size pixels wide (bursts); more makes size a length in the world, so it is smaller farther off (what is in the air)
const VERT=`attribute vec3 color;attribute float size,alpha;varying vec3 vC;varying float vA,vS;uniform float uPx;
void main(){vC=color;vA=alpha;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);float s=uPx>0.?clamp(size*uPx/max(gl_Position.w,1.),1.,90.):size;vS=s;gl_PointSize=s;}`;
const SVERT=`attribute vec4 tint;varying vec4 vC;void main(){vC=tint;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,SFRAG=`varying vec4 vC;void main(){if(vC.a<.01)discard;gl_FragColor=vC;}`;
// small particles are square pixels; big ones (mist) are round puffs
const FRAG=`varying vec3 vC;varying float vA,vS;
void main(){vec2 d=gl_PointCoord-.5;if(vA<.01||(vS>5.&&dot(d,d)>.25))discard;gl_FragColor=vec4(vC,vA);}`;

/* Weather recipes: count, colours, size, glow, how they move */
export const WEATHER={
  butterflies:{n:26,cols:['#f0e070','#f08ab0','#e8e4d0','#6aa8c8'],size:[2,3],glow:false,z:[8,40],move:'flutter'},
  pollen:{n:120,cols:['#fff6c0','#f0e070'],size:[1,2],glow:true,z:[4,70],move:'drift',alpha:.55},
  fireflies:{n:35,cols:['#f0e070','#a8d060'],size:[2,3],glow:true,z:[4,32],move:'blink',night:true},
  dust:{n:90,cols:['#a89a7c','#c8c4b0'],size:[1,2],glow:false,z:[2,50],move:'drift',alpha:.5},
  spores:{n:130,cols:['#90e040','#a8d060','#c080ff'],size:[1,3],glow:true,z:[0,80],move:'rise',alpha:.7},
  leaves:{n:46,cols:['#2f7a3f','#4f8a3f','#5a9a48'],size:[2,3],glow:false,z:[0,90],move:'fall'},
  autumn:{n:80,cols:['#c88a30','#a8682a','#e8463f','#f0a040'],size:[2,3],glow:false,z:[0,90],move:'fall'},
  mist:{n:34,cols:['#a8dce4','#e8e4d0'],size:[14,22],glow:false,z:[0,10],move:'drift',alpha:.13},
  ash:{n:150,cols:['#6a6574','#8a8678','#c080ff'],size:[1,2],glow:false,z:[0,90],move:'fall',alpha:.75},
  embers:{n:150,cols:['#e8463f','#ff6a5f','#f0a040'],size:[1,3],glow:true,z:[0,90],move:'rise'}
};
const BURST_MAX=900;
/* What is in the air of the world itself (relax mode since 2026-12-20; every 3D view since 2026-12-22, owner request: "rain, snow and
   fireflies belong to the game world, not stuck to the screen"; and half the fireflies: 46 before). f.fall is {rain, snow, fire, breeze
   from 0 to 1, wind, dir, leaf: colours, dry: [{x0,y0,x1,y1,z}] the roofs nothing falls through}. How many of each at full strength, how
   high they start (top), how fast rain and snow fall, a raindrop's streak (long, wide), how often a drop that lands splashes;
   the views from above draw them larger (up), and in
   third person the box round the view they live in (box, ahead of the hero); tp: more of the rain and snow in the views where it is this small */
export const FALL={rain:340,snow:300,fire:23,leaf:34,gust:9,top:300,rainV:760,snowV:38,long:20,wide:.42,splash:.3,max:1700,quads:1500,box:1150,ahead:230,tp:2.3,up:2.1,lens:[45,120]};
const rnd=(a,b)=>a+Math.random()*(b-a);

function makePoints(n,glow){
  const g=new BufferGeometry();
  g.setAttribute('position',new Float32BufferAttribute(new Float32Array(n*3),3));g.setAttribute('color',new Float32BufferAttribute(new Float32Array(n*3),3));
  g.setAttribute('size',new Float32BufferAttribute(new Float32Array(n),1));g.setAttribute('alpha',new Float32BufferAttribute(new Float32Array(n),1));
  // keep the frame's alpha (the post pass reads it as a marker); glow adds light, the rest blends over
  const mat=new ShaderMaterial({vertexShader:VERT,fragmentShader:FRAG,uniforms:{uPx:{value:0}},transparent:true,depthWrite:false,blending:CustomBlending,blendEquation:AddEquation,
    blendSrc:SrcAlphaFactor,blendDst:glow?OneFactor:OneMinusSrcAlphaFactor,blendSrcAlpha:ZeroFactor,blendDstAlpha:OneFactor});
  const p=new Points(g,mat);p.frustumCulled=false;p.renderOrder=3;return p;
}

/* thin flat strips that face the camera: rain and the lines of the wind */
function makeStrips(n){const g=new BufferGeometry(),ix=new Uint16Array(n*6);for(let i=0;i<n;i++)ix.set([0,1,2,2,1,3].map(k=>k+i*4),i*6);g.setAttribute('position',new Float32BufferAttribute(new Float32Array(n*12),3));g.setAttribute('tint',new Float32BufferAttribute(new Float32Array(n*16),4));g.setIndex(new BufferAttribute(ix,1));
  const m=new Mesh(g,new ShaderMaterial({vertexShader:SVERT,fragmentShader:SFRAG,transparent:true,depthWrite:false,side:DoubleSide,blending:CustomBlending,blendEquation:AddEquation,blendSrc:SrcAlphaFactor,blendDst:OneMinusSrcAlphaFactor,blendSrcAlpha:ZeroFactor,blendDstAlpha:OneFactor}));m.frustumCulled=false;m.renderOrder=3;return m}
export function createVfx(scene){
  const soft=makePoints(BURST_MAX+260,false),glow=makePoints(BURST_MAX+260,true);scene.add(soft,glow);
  const col=new Color();let weather=null,wx=[],bursts=[];
  const fallS=makePoints(FALL.max,false),fallG=makePoints(340,true),strips=makeStrips(FALL.quads);scene.add(fallS,fallG,strips);const fall={rain:[],snow:[],fire:[],leaf:[],gust:[]};let ai=0,ag=0;
  const put=(pts,i,x,y,z,c,s,a)=>{const g=pts.geometry.attributes;g.position.array.set([x,y,z],i*3);col.set(c);g.color.array.set([col.r,col.g,col.b],i*3);g.size.array[i]=s;g.alpha.array[i]=a};
  return{
    setWeather(kind){weather=WEATHER[kind]||null;wx=[]},
    /* sparks, embers or dust at a point; dir (radians) biases them, power scales count and speed */
    burst(x,y,z,c,{n=14,power=1,dir,up=60,life=.45,size=2,glow:g=true,grav=220}={}){
      for(let i=0;i<n*power&&bursts.length<BURST_MAX;i++){const a=dir===undefined?rnd(0,Math.PI*2):dir+rnd(-.9,.9),sp=rnd(40,150)*power;
        bursts.push({x,y,z,fl:Math.min(z,GROUND.wet(x,y)?GROUND.water:GROUND.stand(x,y)),vx:Math.cos(a)*sp,vy:Math.sin(a)*sp*.7,vz:rnd(up*.4,up)*power,t:life*rnd(.6,1.2),m:life,c:Array.isArray(c)?c[i%c.length]:c,s:Math.round(rnd(size*.6,size+.5)),g,grav})}
    },
    update(dt,f){
      const tm=f.time||0,night=f.night||0,reduced=f.reduced;
      let si=0,gi=0;
      /* the stage's own air (pollen, spores, embers, ...): every speck has its own place in the world and keeps it while the camera moves and
         turns; one that is left behind comes back in at the box's other side (until 2026-12-22 they were carried along with the camera) */
      const B=boxOf(f,120);ai=ag=0;
      if(weather){const W=weather,n=Math.min(260,Math.round(W.n*(reduced?.35:1)*B.k)),dry=f.fall&&f.fall.dry||[];if(wx.length>n)wx.length=n;
        while(wx.length<n)wx.push({x:B.x0+Math.random()*B.w,y:B.y0+Math.random()*B.h,z:rnd(W.z[0],W.z[1]),ph:Math.random()*6.28,s:rnd(W.size[0],W.size[1]),c:W.cols[(Math.random()*W.cols.length)|0],sp:rnd(.6,1.4)});
        for(let k=0;k<n;k++){const p=wx[k];
          const m=reduced?.25:1;let dx=0,dy=0,dz=0,a=W.alpha||1;
          if(W.move==='flutter'){dx=Math.sin(tm*.7*p.sp+p.ph)*60;dy=Math.cos(tm*.5*p.sp+p.ph)*40;dz=Math.sin(tm*6+p.ph)*4}
          else if(W.move==='drift'){p.x+=dt*6*p.sp*m;dy=Math.sin(tm*.3+p.ph)*12;dz=Math.sin(tm*.8+p.ph)*3}
          else if(W.move==='blink'){dx=Math.sin(tm*.4+p.ph)*30;dy=Math.cos(tm*.33+p.ph)*24;a=Math.max(0,Math.sin(tm*2*p.sp+p.ph))*(W.night?.25+night:1)}
          else if(W.move==='rise'){p.z+=dt*14*p.sp*m;if(p.z>W.z[1])p.z=W.z[0];dx=Math.sin(tm+p.ph)*6;a*=Math.min(1,(W.z[1]-p.z)/20,(p.z-W.z[0])/6)}
          else if(W.move==='fall'){p.z-=dt*22*p.sp*m;p.x+=dt*10*m;if(p.z<W.z[0])p.z=W.z[1];dx=Math.sin(tm*1.5+p.ph)*10;a*=Math.min(1,(W.z[1]-p.z)/8)}
          B.wrap(p);const x=p.x+dx,y=p.y+dy;if(under(dry,x,y,p.z))continue;const z=p.z+dz+GROUND.z(x,y);
          if(W.glow)put(fallG,ag++,x,y,z,p.c,p.s,a);else put(fallS,ai++,x,y,z,p.c,p.s,a)}
      }
      // bursts fly, fall and fade
      bursts=bursts.filter(b=>(b.t-=dt)>0);
      for(const b of bursts){b.x+=b.vx*dt;b.y+=b.vy*dt;b.z+=b.vz*dt;b.vz-=b.grav*dt;if(b.z<(b.fl||0)){b.z=b.fl||0;b.vz*=-.3;b.vx*=.6;b.vy*=.6}
        const a=Math.min(1,b.t/b.m*1.5);if(b.g)put(glow,gi++,b.x,b.y,b.z,b.c,b.s,a);else put(soft,si++,b.x,b.y,b.z,b.c,b.s,a)}
      for(const [pts,n] of [[soft,si],[glow,gi]]){const g=pts.geometry;g.setDrawRange(0,n);for(const k of ['position','color','size','alpha'])g.attributes[k].needsUpdate=true}
      fallStep(dt,f);
    },
    /* where the first few of each are now, for checks: they must not move with the camera */
    air:()=>({wx:wx.slice(0,40).map(p=>[p.x,p.y]),rain:fall.rain.slice(0,200).map(p=>[p.x,p.y,p.z]),fire:fall.fire.map(p=>[p.x,p.y]),splash:bursts.filter(b=>b.t===b.m).map(b=>[b.x,b.y,b.fl])}),
    counts:()=>({weather:wx.length,leaf:fall.leaf.length,bursts:bursts.length,rain:fall.rain.length,snow:fall.snow.length,fire:fall.fire.length}),
    dispose(){for(const p of [soft,glow,fallS,fallG,strips]){p.geometry.dispose();p.material.dispose()}}
  };
  /* The box the air is drawn in: round the view, and in third person round the ground ahead of the hero. wrap: whatever is left behind comes
     back in at the other side; everything else keeps its place in the world. up: how far it reaches further south (the sky over it) */
  function boxOf(f,up){const C=f.cam,tp=C&&C.tp>.5;let w,h,x0,y0,k;if(tp){const s=FALL.box+2*Math.max(0,(C.focus||0)-220),F=C.FU||[0,-1],hx=f.hero?f.hero.x:C.E[0],hy=f.hero?f.hero.y:C.E[1];w=h=s;x0=hx+F[0]*FALL.ahead-s/2;y0=hy+F[1]*FALL.ahead-s/2;k=1}
    else{w=f.vw*1.15;h=f.vh+up;x0=f.cx-w/2;y0=f.cy-f.vh/2-40;k=Math.min(1.6,f.vw*f.vh/(820*470))}
    return{x0,y0,w,h,k,tp,wrap(p){p.x=x0+(((p.x-x0)%w)+w)%w;p.y=y0+(((p.y-y0)%h)+h)%h},at:()=>({x:x0+Math.random()*w,y:y0+Math.random()*h})}}
  /* under a roof (the castle, the cave): nothing falls or flies there */
  function under(dry,x,y,z){for(const r of dry)if(x>r.x0&&x<r.x1&&y>r.y0&&y<r.y1&&z<r.z)return true;return false}
  function fallStep(dt,f){const F=f.fall;let si=ai,gi=ag,qi=0;const C=f.cam,rk=f.rh&&f.H?f.rh/f.H:1,px=C&&C.persp?C.fx*rk:f.iso?(f.s||1)*rk:0;for(const m of [fallS,fallG])m.material.uniforms.uPx.value=px*(C&&C.tp>.5?1:FALL.up);
    const P=strips.geometry.attributes.position.array,Q=strips.geometry.attributes.tint.array;
    // a strip from a to b, facing the camera: across it lies along the ground at right angles to the view
    const strip=(ax,ay,az,bx,by,bz,wd,r,g,b,a0,a1)=>{if(qi>=FALL.quads)return;let nx=1,ny=0;if(C&&C.E&&C.tp>.5){const vx=ax-C.E[0],vy=ay-C.E[1],l=Math.hypot(vx,vy)||1;nx=-vy/l;ny=vx/l}else if(C&&C.R0){nx=C.R0[0];ny=C.R0[1]}
      const flat=Math.abs(bz-az)<Math.hypot(bx-ax,by-ay)*.6,ox=flat?0:nx*wd,oy=flat?0:ny*wd,oz=flat?wd:0,o=qi*12,t=qi*16;P.set([ax-ox,ay-oy,az-oz,ax+ox,ay+oy,az+oz,bx-ox,by-oy,bz-oz,bx+ox,by+oy,bz+oz],o);Q.set([r,g,b,a0,r,g,b,a0,r,g,b,a1,r,g,b,a1],t);qi++};
    if(F){const B=boxOf(f,FALL.top*1.4),dry=F.dry||[],k=(f.reduced?.35:1)*B.k,kt=k*FALL.tp,tm=f.time||0,wx=-(F.dir||1)*(40+160*(F.wind===undefined?.3:F.wind)),at=B.at,wrap=B.wrap,land=p=>{p.fl=GROUND.wet(p.x,p.y)?GROUND.water:GROUND.z(p.x,p.y);return p};
      const fit=(a,n,mk)=>{while(a.length<n)a.push(mk());if(a.length>n)a.length=n},wide=FALL.wide*(B.tp?1:FALL.up),ra=B.tp?.62:.85,long=FALL.long*(B.tp?1:1.6);
      fit(fall.rain,Math.round(FALL.rain*(F.rain||0)*kt),()=>land(Object.assign(at(),{z:Math.random()*FALL.top,s:rnd(.8,1.2)})));
      fit(fall.snow,Math.round(FALL.snow*(F.snow||0)*kt),()=>land(Object.assign(at(),{z:Math.random()*FALL.top,s:rnd(.6,1.4),ph:Math.random()*6.28,sz:Math.random()<.3?1.5:2.6})));
      fit(fall.fire,Math.round(FALL.fire*(F.fire||0)*k),()=>land(Object.assign(at(),{z:rnd(8,50),s:rnd(.6,1.4),ph:Math.random()*6.28,c:Math.random()<.5?'#f0e070':'#c8e070',sz:Math.random()<.4?3.4:2.4})));
      fit(fall.leaf,Math.round(FALL.leaf*(F.breeze||0)*k),()=>Object.assign(at(),{z:rnd(6,110),s:rnd(.7,1.4),ph:Math.random()*6.28,c:(Math.random()*8)|0}));
      fit(fall.gust,Math.round(FALL.gust*(F.breeze||0)*k),()=>Object.assign(at(),{z:rnd(26,120),u:Math.random()*2,s:rnd(.7,1.2),ph:Math.random()*6.28}));
      for(const p of fall.rain){p.z-=FALL.rainV*p.s*dt;p.x+=wx*dt;const x0=p.x;wrap(p);
        /* the ground under it now: the wind and the moving view carry it off the spot it started over, and it splashed in the air there */if(Math.abs(p.x-x0)>1||p.z<p.fl+90)land(p);
        if(p.z<=p.fl){if(!f.reduced&&Math.random()<FALL.splash&&bursts.length<BURST_MAX*.8&&!under(dry,p.x,p.y,p.z))for(const q of [-1,1])bursts.push({x:p.x,y:p.y,z:p.fl+2,fl:p.fl,vx:q*rnd(8,34),vy:rnd(-20,20),vz:rnd(26,50),t:.16,m:.16,c:'#c8d8ec',s:1,g:false,grav:420});
          const q=at();p.x=q.x;p.y=q.y;land(p);p.z=p.fl+FALL.top*rnd(.85,1.15)}
        if(under(dry,p.x,p.y,p.z))continue;/* a drop right in front of the lens would be a thick bar: it fades out (FALL.lens, units from the camera) */const nr=B.tp&&C.E?Math.max(0,Math.min(1,(Math.hypot(p.x-C.E[0],p.y-C.E[1],p.z-C.E[2])-FALL.lens[0])/(FALL.lens[1]-FALL.lens[0]))):1;if(nr<=0)continue;const l=long*p.s;strip(p.x,p.y,p.z,p.x-wx*l/FALL.rainV,p.y,p.z+l,wide,.78,.87,.97,ra*nr,.08*nr)}
      for(const p of fall.snow){p.z-=FALL.snowV*p.s*dt;p.x+=(wx*.35+Math.sin(tm*.9*p.s+p.ph)*14)*dt;wrap(p);if(p.z<p.fl+12)land(p);if(p.z<=p.fl){const q=at();p.x=q.x;p.y=q.y;land(p);p.z=p.fl+FALL.top}if(si<FALL.max&&!under(dry,p.x,p.y,p.z))put(fallS,si++,p.x,p.y,p.z,'#f4f8ff',p.sz,.92)}
      for(const p of fall.fire){wrap(p);const b=Math.max(0,Math.sin(tm*2*p.s+p.ph)),x=p.x+Math.sin(tm*.4*p.s+p.ph)*30,y=p.y+Math.cos(tm*.33*p.s+p.ph)*24;if(b<.05||gi>=340||under(dry,x,y,p.z))continue;put(fallG,gi++,x,y,p.z+GROUND.z(x,y)+Math.sin(tm*.8+p.ph)*5,p.c,p.sz,b*Math.min(1,F.fire*1.4))}
      const lc=F.leaf&&F.leaf.length?F.leaf:['#7a9a4a'];for(const p of fall.leaf){p.x+=wx*(.6+.5*p.s)*dt;p.z-=14*p.s*dt;if(p.z<2)p.z=110;wrap(p);const y=p.y+Math.sin(tm*1.7+p.ph)*16;if(si<FALL.max&&!under(dry,p.x,y,p.z))put(fallS,si++,p.x,y,p.z+GROUND.z(p.x,y)+Math.sin(tm*3*p.s+p.ph)*5,lc[p.c%lc.length],3+1.6*Math.sin(tm*5*p.s+p.ph),.9)}
      // the wind itself: thin lines that run along and curl at the end
      for(const p of fall.gust){p.u+=dt*.6*p.s;if(p.u>1.6){p.u=0;Object.assign(p,at())}wrap(p);const e=Math.min(1,p.u),s0=Math.max(0,p.u-.6),dir=Math.sign(wx),L=150;let ax,ay,az;for(let i=0;i<=16;i++){const u=s0+(e-s0)*i/16;let x=p.x+dir*u*L,z=p.z+Math.sin(u*5+p.ph)*6;if(u>.72){const g=(u-.72)/.28,R=13*(1-.5*g),h=g*5.4;x=p.x+dir*(.72*L+Math.sin(h)*R);z=p.z+Math.sin(3.6+p.ph)*6+R*(1-Math.cos(h))}const y=p.y+Math.cos(u*3+p.ph)*8,al=.34*F.breeze*Math.sin(Math.min(1,p.u/1.6)*Math.PI);if(i&&!under(dry,x,y,z))strip(ax,ay,az,x,y,z,.45,.95,.98,1,al,al);ax=x;ay=y;az=z}}}
    else for(const a of Object.values(fall))a.length=0;
    for(const [pts,n] of [[fallS,si],[fallG,gi]]){const g=pts.geometry;g.setDrawRange(0,n);for(const k of ['position','color','size','alpha'])g.attributes[k].needsUpdate=true}
    {const g=strips.geometry;strips.visible=qi>0;g.setDrawRange(0,qi*6);if(qi)g.attributes.position.needsUpdate=g.attributes.tint.needsUpdate=true}}
}
