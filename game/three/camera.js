/* Camera zones and camera motion for the voxel follow camera (VOXEL_CAMERA_PLAN.md A1, A2). Plain numbers only, so
   test-three.mjs can check them; the game (src/effects3d.js) gathers what it sees around the hero and the projection
   lives in voxel.js. Nothing here touches the rules. */
import {camProject,camUnproject} from './voxel.js';
const DEG=Math.PI/180;
/* Each zone: pitch th, distance multiplier dm, and how fast the view blends there (w, a spring rate: about 4.7/w seconds) */
export const CAM_ZONES={
  calm:{th:40*DEG,dm:1,w:4},// "Camera motion: Reduced": one fixed follow view
  open:{th:46*DEG,dm:1.10,w:4},// few trees or walls near: more ground to read fights
  forest:{th:34*DEG,dm:.85,w:4},// many trees or walls near: low, and the trees rise round the hero
  haven:{th:40*DEG,dm:.95,w:4},
  fight:{th:44*DEG,dm:1,w:4.5},// widens to fit the foes, up to 1.25
  boss:{th:52*DEG,dm:1.1,w:3.2},// fits boss and party, a slow 1.5 s blend on entry
  talk:{th:28*DEG,dm:.65,w:8},// low and close while a talk box is open, 0.6 s
  fly:{th:70*DEG,dm:2,w:4}// the start of a stage: from high above down to the play view
};
export const CAM_FLY=2.5,CAM_JUMP={th:4*DEG,dm:1.08};
/* "Camera motion: Calm", the default since 2026-12-10 (VOXEL_CAMERA_PLAN 7b, Phase 5.5): the owner found Full too dizzy.
   Tilt stays within 38° to 46°, distance within 0.92 to 1.2, zones blend over about 2.5 s, water jumps change nothing,
   the fly-in is short and low, and shake has no roll. */
export const CAM_SOFT={
  open:{th:43*DEG,dm:1.04,w:1.5},forest:{th:38*DEG,dm:.92,w:1.5},haven:{th:40*DEG,dm:.96,w:1.5},
  fight:{th:42*DEG,dm:1,w:1.5,max:1.15},boss:{th:46*DEG,dm:1.05,w:1.5,max:1.2},talk:{th:38*DEG,dm:.85,w:3},
  fly:{th:55*DEG,dm:1.4},flyT:1.6,shake:{move:5,roll:0},hold:1};
const ease=k=>k*k*(3-2*k);
const lerp=(a,b,k)=>a+(b-a)*k,clamp=(v,a,b)=>v<a?a:v>b?b:v;
/* What the view wants. s: {calm, talk, boss:{d} (hero to boss), foes:{n,d} (foes within 300 and the farthest of them),
   haven, dense (0..1, share of wall tiles within 6 tiles), jump, fly (seconds since the stage began, or -1)}.
   Returns {th, dm, w, zone}. */
export function camZone(s){
  if(s.calm)return Object.assign({zone:'calm'},CAM_ZONES.calm);
  let z;const Z=s.soft?CAM_SOFT:CAM_ZONES;
  if(s.talk)z=Object.assign({zone:'talk'},Z.talk);
  else if(s.boss){z=Object.assign({zone:'boss'},Z.boss);z.dm=s.soft?clamp(s.boss.d/380,Z.boss.dm,Z.boss.max):clamp(s.boss.d/320,1.1,1.45)}
  else if(s.foes&&s.foes.n>=3){z=Object.assign({zone:'fight'},Z.fight);z.dm=clamp(s.foes.d/280,1,s.soft?Z.fight.max:1.25)}
  else if(s.haven)z=Object.assign({zone:'haven'},Z.haven);
  else{const k=clamp(((s.dense||0)-.15)/.3,0,1),o=Z.open,f=Z.forest;z={zone:k>.5?'forest':'open',th:lerp(o.th,f.th,k),dm:lerp(o.dm,f.dm,k),w:s.soft?Z.open.w:4}}
  delete z.max;
  if(s.soft){if(s.fly>=0&&s.fly<CAM_SOFT.flyT){const e=ease(s.fly/CAM_SOFT.flyT),F=CAM_SOFT.fly;z={zone:'fly',th:lerp(F.th,z.th,e),dm:lerp(F.dm,z.dm,e),w:30}}return z}
  if(s.jump){z.th+=CAM_JUMP.th;z.dm*=CAM_JUMP.dm}
  // the fly-in: from 70° and twice as far, easing down to the zone over 2.5 s (the springs follow it closely)
  if(s.fly>=0&&s.fly<CAM_FLY){const e=1-Math.pow(1-s.fly/CAM_FLY,3),F=CAM_ZONES.fly;z={zone:'fly',th:lerp(F.th,z.th,e),dm:lerp(F.dm,z.dm,e),w:30}}
  return z}
/* Exact step of a critically damped spring toward g, which itself moves at gv (so a steady run leaves no lag) */
export function camSpring(o,k,v,g,w,dt,gv=0){const x0=o[k]-(g-gv*dt),v0=o[v]-gv,e=Math.exp(-w*dt),c=v0+w*x0;o[k]=g+(x0+c*dt)*e;o[v]=gv+(v0-w*c*dt)*e}
/* Shake from trauma (0..1): the camera moves and rolls by trauma², on a smooth wobble. Returns {x, y, roll}. */
const wob=(t,a)=>(Math.sin(t*a)+Math.sin(t*a*1.71+1.3)*.6+Math.sin(t*a*2.93+4.1)*.3)/1.9;
export const CAM_SHAKE={move:9,roll:1.5*DEG};
export function camShake(trauma,t,calm,soft){if(calm||!(trauma>0))return{x:0,y:0,roll:0};const q=Math.min(1,trauma)**(soft?3:2),K=soft?CAM_SOFT.shake:CAM_SHAKE;
  // Calm: trauma³ (it dies away about twice as fast), half the movement and no roll
  return{x:K.move*q*wob(t,31),y:K.move*q*wob(t+7,29),roll:K.roll*q*wob(t+3,23)}}
/* Calm Follow (Phase 5.5): the step of the view toward its goal never moves faster than cap (units a second) */
export function camCap(o,x0,y0,cap,dt){if(!(dt>0)||!(cap>0))return false;const dx=o.x-x0,dy=o.y-y0,d=Math.hypot(dx,dy),m=cap*dt;if(d<=m)return false;
  o.x=x0+dx/d*m;o.y=y0+dy/d*m;const v=Math.hypot(o.vx,o.vy);if(v>cap){o.vx*=cap/v;o.vy*=cap/v}return true}
/* Foreground props (A3, follow camera only): up to 6 big clumps standing on the ground just below the bottom edge of the
   screen, tall enough to rise into the frame. They stand on a fixed grid, so they slide past faster than the ground behind
   them (parallax) as the view moves. Returns [{x,y,h,r}]: ground point, height and a 0..1 variety number. */
const fgHash=(i,j,s)=>{let h=Math.imul(i*73856093^j*19349663^s*83492791,0x5bd1e995);h^=h>>>13;h=Math.imul(h,0x27d4eb2d);return((h^h>>>15)>>>0)/4294967296};
export const CAM_FG={max:6,cell:170,band:[10,300],top:[.04,.12],odds:.62};
export function camForeground(c,seed=1,max=CAM_FG.max){if(!c||!c.persp)return[];const L=camUnproject(c,c.W/2,c.H+120,0),P0=camProject(c,L.x,L.y,0),k=P0.k||c.s,half=c.W/k*.75+300,cell=CAM_FG.cell,out=[];
  const i0=Math.floor((L.x-half)/cell),i1=Math.ceil((L.x+half)/cell),j0=Math.floor((L.y-half)/cell),j1=Math.ceil((L.y+half)/cell);
  for(let i=i0;i<=i1;i++)for(let j=j0;j<=j1;j++){const r=fgHash(i,j,seed);if(r>CAM_FG.odds)continue;const x=(i+.2+.6*fgHash(j,i,seed+1))*cell,y=(j+.2+.6*fgHash(i+7,j,seed+2))*cell,P=camProject(c,x,y,0);
    if(P.y<c.H+CAM_FG.band[0]||P.y>c.H+CAM_FG.band[1]||P.x<-60||P.x>c.W+60||P.w<60)continue;
    // tall enough that the top reaches a little way into the frame
    const want=c.H*(1-(CAM_FG.top[0]+(CAM_FG.top[1]-CAM_FG.top[0])*fgHash(i,j+3,seed))),Q=camProject(c,x,y,100),slope=(P.y-Q.y)/100;if(slope<=0)continue;
    out.push({x,y,h:Math.min(900,(P.y-want)/slope),r:fgHash(i+3,j+5,seed),sx:P.x})}
  out.sort((a,b)=>a.sx-b.sx);while(out.length>max)out.splice(Math.floor(fgHash(out.length,3,seed)*out.length),1);return out}
