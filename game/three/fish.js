/* Fish (GRAPHIC_UP_PLAN Phase 7, 2026-12-17): shoals of small fish that dart away when someone wades near, and a few large fish
   swimming slowly in the deeper water, each stage its own (RIVER_LOOK in river.js), with their shadows on the bed in clear sunlight.
   Drawing only: they don't block, hurt or count for anything, and the rules never see them, so each screen has its own and they may
   swim differently on two screens. Built with the landscape (land.js), from its ground field: where the bed is deep enough. */
import {BufferGeometry,Float32BufferAttribute,InstancedBufferAttribute,InstancedMesh,MeshLambertMaterial,MeshBasicMaterial,CircleGeometry,Group,
  Matrix4,Quaternion,Vector3,Color,DoubleSide} from '../vendor/three.module.js';
import {WXU} from './weather.js';
import {riverLook} from './river.js';

/* How the fish behave. scare: how near a wader comes before they flee; dart: their speed then, and for how long; cruise: their speed
   otherwise; turn: radians a second; deep: the water they need under them (units at k3 = 1); cell: the squares their next spot is picked in */
export const FISH={small:{cruise:18,dart:95,dartT:1.3,turn:2.6,scare:85,deep:5},big:{cruise:8,dart:38,dartT:1.6,turn:.8,scare:55,deep:12},cell:160};
const rnd=s=>()=>{s=(s+0x6D2B79F5)|0;let t=Math.imul(s^(s>>>15),1|s);t=(t+Math.imul(t^(t>>>7),61|t))^t;return((t^(t>>>14))>>>0)/4294967296};

/* One fish, 1 unit long, head forward along +x, back up along +z: a body of rings, a forked tail, a fin on its back (and barbels).
   Vertex colours carry the shading (a darker back, a pale belly) and the markings; bend says how much each point swings (0 at the nose). */
function fishGeo(o,seed){const R=o.eel?16:9,S=8,W=o.eel?.032:.12,H=o.eel?.038:.17,pos=[],col=[],bend=[],idx=[],r=rnd(seed),c=o.c.map(h=>new Color(h)),base=new Color(),tmp=new Color();
  const prof=u=>o.eel?.55+.45*Math.sin(Math.min(1,u*6)*Math.PI/2)*(1-u*.7):Math.pow(Math.sin(Math.PI*(u*.88+.06)),.75)*(1-u*.25);
  const shade=(z,u,a)=>{// the back darker, the belly pale; spots, koi patches and the dark eye
    base.set(o.pat==='koi'?(Math.sin(u*9+a*1.7+seed)>0?c[1]:c[(seed&1)?0:2]):'#ffffff');
    if(o.pat==='spots'&&r()<.22)base.multiplyScalar(.45);
    const k=z>0?1-.42*Math.min(1,z/H):1+.18*Math.min(1,-z/H);tmp.copy(base).multiplyScalar(k);if(o.pat==='scale'&&z>0)tmp.lerp(new Color('#3a2a10'),.22*z/H);
    if(u<.12&&u>.06&&Math.abs(z)<H*.4)tmp.multiplyScalar(.25);return tmp};
  for(let i=0;i<=R;i++){const u=i/R,x=.5-u,p=prof(u);for(let j=0;j<S;j++){const a=j/S*Math.PI*2,y=Math.cos(a)*W*p,z=Math.sin(a)*H*p*(1+.15*Math.sin(a));pos.push(x,y,z);const s=shade(z,u,a);col.push(s.r,s.g,s.b);bend.push(u)}}
  for(let i=0;i<R;i++)for(let j=0;j<S;j++){const a=i*S+j,b=i*S+(j+1)%S,cc=a+S,d=b+S;idx.push(a,cc,b,b,cc,d)}
  // the nose and the tail's root closed off
  const tip=(x,u,ring)=>{const k=pos.length/3;pos.push(x,0,0);const s=shade(0,u,0);col.push(s.r,s.g,s.b);bend.push(u);for(let j=0;j<S;j++)idx.push(k,ring*S+j,ring*S+(j+1)%S);return k};tip(.52,0,0);tip(-.5,1,R);
  const tri=(a,b,cc,u,cl)=>{const k=pos.length/3;for(const [p,uu] of [[a,u[0]],[b,u[1]],[cc,u[2]]]){pos.push(...p);col.push(cl.r,cl.g,cl.b);bend.push(uu)}idx.push(k,k+1,k+2)};
  const fin=new Color(o.c[o.c.length-1]).multiplyScalar(o.pat==='koi'?1:.8);
  if(!o.eel){const t=.25;tri([-.47,0,0],[-.74,0,t],[-.63,0,0],[1,1.25,1.15],fin);tri([-.47,0,0],[-.63,0,0],[-.74,0,-t],[1,1.15,1.25],fin);
    tri([.12,0,H*.82],[-.16,0,H*.75],[-.06,0,H*1.55],[.38,.66,.56],fin);
    if(o.pat==='whisker')for(const s of [1,-1])tri([.48,s*.03,-.02],[.47,s*.035,-.04],[.6,s*.16,-.1],[0,0,0],new Color('#2a2418'))}
  else tri([-.48,0,.03],[-.48,0,-.03],[-.6,0,0],[1,1,1.1],fin);
  const g=new BufferGeometry();g.setAttribute('position',new Float32BufferAttribute(pos,3));g.setAttribute('color',new Float32BufferAttribute(col,3));g.setAttribute('bend',new Float32BufferAttribute(bend,1));g.setIndex(idx);g.computeVertexNormals();return g}

/* the tail swings (aSw: the tail's phase and how far it swings) and the water colours a fish with depth, like the bed (weather.js) */
function fishMat(glow,eel){const m=glow?new MeshBasicMaterial({vertexColors:true,side:DoubleSide}):new MeshLambertMaterial({vertexColors:true,side:DoubleSide});
  m.onBeforeCompile=sh=>{Object.assign(sh.uniforms,{uWZ:WXU.wz,uWAbs:WXU.wabs});
    sh.vertexShader='attribute float bend;attribute vec2 aSw;varying float vFz;\n'+sh.vertexShader
      .replace('#include <begin_vertex>','#include <begin_vertex>\n'+(eel?'transformed.y+=sin(aSw.x-bend*9.)*aSw.y*.11*(.3+bend);':'transformed.y+=sin(aSw.x-bend*4.5)*aSw.y*.16*bend*bend;transformed.x-=abs(sin(aSw.x-bend*4.5))*aSw.y*.03*bend*bend;'))
      .replace('#include <project_vertex>','#include <project_vertex>\nvFz=(modelMatrix*instanceMatrix*vec4(transformed,1.)).z;');
    sh.fragmentShader='uniform float uWZ;uniform vec3 uWAbs;varying float vFz;\n'+sh.fragmentShader.replace('#include <color_fragment>','#include <color_fragment>\ndiffuseColor.rgb*=mix(vec3(1.),uWAbs,'+(glow?'.15':'.15')+'+.4*smoothstep(0.,18.,uWZ-vFz));')};
  m.customProgramCacheKey=()=>'fish'+(glow?1:0)+(eel?1:0);return m}

/* st: the stage; field: the ground field (z, water, k3); light: phones get half as many. Returns a Group, or null when no water is deep
   enough. update(dt, sun) moves them: sun {dir (toward the sun), i}. */
export function buildFish(st,th,field,light){
  const {map,ground,MW,MH,T}=st;if(!ground||!field)return null;
  const look=riverLook(th),k3=field.k3||1,WZ=field.water,bed=(x,y)=>field.z(x,y),R=rnd((st.stage||1)*7919+MW),M=new Matrix4(),Q=new Quaternion(),Z=new Vector3(0,0,1),Pv=new Vector3(),Sv=new Vector3();
  // the spots deep enough to swim in, a few a tile, in squares so a fish picks its next one nearby
  const spots=[[],[]],cells=[new Map(),new Map()],C=FISH.cell;
  for(let ty=0;ty<MH;ty++)for(let tx=0;tx<MW;tx++){const i=ty*MW+tx;if(map[i]||(ground[i]!==3&&ground[i]!==4))continue;
    for(const [a,b] of [[.25,.25],[.75,.25],[.25,.75],[.75,.75]]){const x=(tx+a)*T,y=(ty+b)*T,d=WZ-bed(x,y);
      [FISH.small,FISH.big].forEach((F,k)=>{if(d<F.deep*k3)return;const n=spots[k].length/2,key=Math.floor(x/C)+','+Math.floor(y/C);spots[k].push(x,y);let l=cells[k].get(key);if(!l)cells[k].set(key,l=[]);l.push(n)})}}
  if(!spots[0].length)return null;
  const deepAt=(x,y)=>WZ-bed(x,y);
  // the next spot to swim to: a few tries in the squares round (x, y), the farthest from a wader when fleeing one
  const pick=(k,x,y,far,from)=>{let best=null,bd=-1;for(let t=0;t<(from?8:3);t++){const cx=Math.floor(x/C)+Math.round((R()-.5)*(far?4:2)),cy=Math.floor(y/C)+Math.round((R()-.5)*(far?4:2)),l=cells[k].get(cx+','+cy);if(!l)continue;
      const n=l[(R()*l.length)|0],px=spots[k][n*2],py=spots[k][n*2+1],d=from?Math.hypot(px-from[0],py-from[1]):1;if(d>bd){bd=d;best=[px,py]}}
    if(!best){const n=(R()*spots[k].length/2)|0;best=[spots[k][n*2],spots[k][n*2+1]]}return best};
  const FS=look.fish,shoals=[],bigs=[],half=light?.5:1;
  for(let s=0;s<Math.max(1,Math.round(FS.small.shoals*half));s++){const n=(R()*spots[0].length/2)|0,x=spots[0][n*2],y=spots[0][n*2+1],m=Math.round((FS.small.n[0]+R()*(FS.small.n[1]-FS.small.n[0]))*(light?.7:1)),L={x,y,h:R()*6.28,sp:0,t:pick(0,x,y),flee:0,z:.4+.3*R(),m:[]};
    for(let i=0;i<m;i++){const a=R()*6.28,d=4+R()*15;L.m.push({ox:Math.cos(a)*d*1.3,oy:Math.sin(a)*d*.8,x:x+Math.cos(a)*d,y:y+Math.sin(a)*d,h:L.h,ph:R()*6.28,sc:.8+.4*R(),j:R()*6.28,v:0})}shoals.push(L)}
  for(let i=0;i<Math.max(1,Math.round(FS.big.n*half))&&spots[1].length;i++){const n=(R()*spots[1].length/2)|0,x=spots[1][n*2],y=spots[1][n*2+1];bigs.push({x,y,h:R()*6.28,sp:0,t:pick(1,x,y),flee:0,ph:R()*6.28,sc:.8+.4*R(),rest:R()*3,z:.35+.3*R()})}
  const small=shoals.reduce((a,L)=>a+L.m.length,0);
  // the meshes: one for each size, and one for the shadows on the bed
  const g=new Group(),mk=(o,n,seed)=>{const geo=fishGeo(o,seed),mat=fishMat(!!o.glow,!!o.eel),im=new InstancedMesh(geo,mat,n),sw=new InstancedBufferAttribute(new Float32Array(n*2),2);geo.setAttribute('aSw',sw);
      im.frustumCulled=false;im.castShadow=false;im.receiveShadow=false;im.renderOrder=4;const cl=new Color();for(let i=0;i<n;i++){cl.set(o.pat==='koi'?'#ffffff':o.c[i%o.c.length]).multiplyScalar(.9+.2*R());im.setColorAt(i,cl)}g.add(im);return{im,sw}};
  const A=mk(FS.small,small,3),B=bigs.length?mk(FS.big,bigs.length,7):null;
  const shGeo=new CircleGeometry(1,12),shMat=new MeshBasicMaterial({color:0,transparent:true,opacity:.2,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),
    SH=light?null:new InstancedMesh(shGeo,shMat,small+bigs.length);if(SH){SH.frustumCulled=false;SH.renderOrder=-1;g.add(SH)}else{shGeo.dispose();shMat.dispose()}
  const wrap=a=>Math.atan2(Math.sin(a),Math.cos(a));
  // steer toward the target at the turning speed, never into water too shallow; a new target when this one is reached
  const swim=(f,k,F,dt,speed,turn)=>{const dx=f.t[0]-f.x,dy=f.t[1]-f.y,dh=wrap(Math.atan2(dy,dx)-f.h);f.h+=Math.max(-turn*dt,Math.min(turn*dt,dh));f.sp+=(speed-f.sp)*Math.min(1,dt*3);
    const nx=f.x+Math.cos(f.h)*f.sp*dt,ny=f.y+Math.sin(f.h)*f.sp*dt;if(deepAt(nx,ny)<F.deep*k3*(k?.9:.7)){f.t=pick(k,f.x,f.y);f.h+=dh>0?turn*dt*2:-turn*dt*2;return}f.x=nx;f.y=ny;
    if(dx*dx+dy*dy<(k?20:14)**2)f.t=pick(k,f.x,f.y)};
  const scared=(x,y,r)=>{const W=WXU.wade.value;let best=null,bd=r;for(const w of W){if(w.z<=0)continue;const d=Math.hypot(w.x-x,w.y-y);if(d<bd){bd=d;best=[w.x,w.y]}}return best};
  // the back fin stays under the surface (top: how far it stands above the fish's middle), even where that puts the belly in the bed
  const FT=o=>o.eel?.05:.29,depthZ=(x,y,f,top)=>{const b=bed(x,y);return Math.min(WZ-top-k3,Math.max(b+2*k3,WZ-(WZ-b)*f))};
  let sunX=-.4,sunY=-.4,dayK=1;
  const shadow=(i,x,y,z,h,len)=>{const b=bed(x,y),up=z-b;Pv.set(x-sunX*up,y-sunY*up,b+.5);Q.setFromAxisAngle(Z,h);Sv.set(len*.5,len*.15,1);M.compose(Pv,Q,Sv);SH.setMatrixAt(i,M)};
  g.userData.update=(dt,sun)=>{dt=Math.min(.1,dt||0);if(!dt)return;
    if(sun&&sun.dir){const [x,y,z]=sun.dir,zz=Math.max(.35,z);sunX=x/zz;sunY=y/zz;dayK=Math.max(0,Math.min(1,(sun.i===undefined?1:sun.i)))*(z>0?1:0)}
    const sp=FS.small.speed||1,bp=FS.big.speed||1;let n=0,s=0;
    for(const L of shoals){const w=scared(L.x,L.y,FISH.small.scare);if(w&&L.flee<=0){L.flee=FISH.small.dartT;L.t=pick(0,L.x,L.y,true,w)}L.flee-=dt;
      const fl=L.flee>0;swim(L,0,FISH.small,dt,(fl?FISH.small.dart:FISH.small.cruise)*sp,fl?7:FISH.small.turn);
      const c=Math.cos(L.h),si=Math.sin(L.h);
      for(const f of L.m){f.j+=dt*(.7+.3*f.sc);const tx=L.x+c*f.ox-si*f.oy+Math.sin(f.j)*3,ty=L.y+si*f.ox+c*f.oy+Math.cos(f.j*1.3)*3,dx=tx-f.x,dy=ty-f.y,d=Math.hypot(dx,dy),v=Math.min(d*3,L.sp*1.6+12);
        if(d>.01){const nx=f.x+dx/d*v*dt,ny=f.y+dy/d*v*dt;if(deepAt(nx,ny)>2*k3){f.x=nx;f.y=ny}f.h+=wrap(Math.atan2(dy,dx)-f.h)*Math.min(1,dt*(fl?14:6))}
        f.ph+=dt*(7+v*.22);const len=FS.small.len*f.sc*k3,z=depthZ(f.x,f.y,L.z,len*FT(FS.small));
        Pv.set(f.x,f.y,z);Q.setFromAxisAngle(Z,f.h);Sv.set(len,len,len);M.compose(Pv,Q,Sv);A.im.setMatrixAt(n,M);A.sw.setXY(n,f.ph,.6+Math.min(1.4,v/50));if(SH)shadow(s++,f.x,f.y,z,f.h,len);n++}}
    A.im.instanceMatrix.needsUpdate=true;A.sw.needsUpdate=true;
    if(B){let i=0;for(const f of bigs){const w=scared(f.x,f.y,FISH.big.scare);if(w&&f.flee<=0){f.flee=FISH.big.dartT;f.t=pick(1,f.x,f.y,true,w)}f.flee-=dt;
        // large fish rest now and then, holding still against the current
        f.rest-=dt;const resting=f.rest<0&&f.flee<=0;if(f.rest<-2.5)f.rest=4+R()*8;
        swim(f,1,FISH.big,dt,resting?0:(f.flee>0?FISH.big.dart:FISH.big.cruise)*bp,FISH.big.turn*(f.flee>0?2.5:1));
        f.ph+=dt*(resting?1.6:2.4+f.sp*.12);const len=FS.big.len*f.sc*k3,z=depthZ(f.x,f.y,f.z,len*FT(FS.big));
        Pv.set(f.x,f.y,z);Q.setFromAxisAngle(Z,f.h);Sv.set(len,len,len);M.compose(Pv,Q,Sv);B.im.setMatrixAt(i,M);B.sw.setXY(i,f.ph,resting?.35:.7+Math.min(1,f.sp/30));if(SH)shadow(s++,f.x,f.y,z,f.h,len);i++}
      B.im.instanceMatrix.needsUpdate=true;B.sw.needsUpdate=true}
    if(SH){SH.instanceMatrix.needsUpdate=true;shMat.opacity=.2*dayK;SH.visible=dayK>.05}};
  g.userData.count=small+bigs.length;
  g.userData.dispose=()=>{for(const o of g.children){o.geometry.dispose();o.material.dispose();o.dispose()}};
  return g}
