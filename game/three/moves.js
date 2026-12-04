/* How the 20 villains fight and walk (VOXEL_VILLAINS_PLAN Phases 2 and 3). Each one has its own wind-up, hit and follow-through
   with the weapon on its card, and some have their own walk. Drawing only: when a hit lands is decided by the rules, and the
   record says how far along it is (h.act and h.u).
   A pose: R and L point an arm [turn, up, roll] (turn 0 is straight ahead and + is to the left arm's side, up 0 is level and 1.57 is
   over the head), W points the weapon the same way (left out: it runs along its arm), two puts the left hand on the shaft that far
   from the right hand, tw turns the body, ln leans it forward, dz lifts it, fx steps it forward, rx and lx push an arm out,
   hy bows the head and sp sets the feet apart. */
import {Quaternion,Vector3} from '../vendor/three.module.js';
const HP=Math.PI/2,Y=new Vector3(0,1,0),Z=new Vector3(0,0,1),QT=new Quaternion();
/* an arm (or a weapon that runs down it) pointing one way */
export const pointTo=(q,yaw,up,roll)=>q.setFromAxisAngle(Z,yaw).multiply(QT.setFromAxisAngle(Y,-(HP+up))).multiply(QT.setFromAxisAngle(Z,roll));
const KEY=['tw','ln','dz','fx','rx','lx','hy','sp'];
/* a pose as a row of numbers, so two of them can be mixed: R, L, W, then KEY */
const row=p=>[...(p.R||[-.2,-1.2,0]),...(p.L||[.2,-1.2,0]),...(p.W||p.R||[0,0,0]),...KEY.map(k=>p[k]||0)].map(v=>v||0);
const move=(gait,wind,hit,end,o={})=>({gait,wind:row(wind),hit:row(hit),end:row(end),cast:row(o.cast||{R:[-.45,1.05,0],L:[.45,1.05,0],ln:-.1,dz:1}),
  two:[wind.two,hit.two,end.two],twoCast:(o.cast||{}).two,aim:!!(wind.W||hit.W),spin:o.spin||0,swap:!!o.swap,throws:!!o.throws});
const STAFF={R:[-.2,1.15,0],W:[0,HP,0],L:[.55,1.05,0],ln:-.1,dz:1};
export const MOVES={
  // the staff rises, then its skull is thrust at you while the open hand pushes
  Necromancer:move('glide',{R:[-.55,.6,0],W:[-.1,1.95,0],L:[.75,.2,0],ln:-.1},{R:[.1,.15,0],W:[.05,.6,0],L:[.15,.3,0],lx:3,ln:.18,fx:2},{R:[.05,-.05,0],W:[0,.95,0],L:[.35,.1,0],ln:.08},{cast:STAFF}),
  // a level sweep with the whole scythe, from behind his right side to his left
  'Blood Reaper':move('prowl',{R:[-1.05,-.1,0],W:[-1.3,.1,-HP],two:-9,tw:-.4,ln:.04,dz:-1.4,sp:.3},{R:[-.05,-.2,0],W:[.25,-.04,-HP],two:-9,tw:.35,ln:.14,fx:4,dz:-1.4,sp:.35},{R:[.75,-.2,0],W:[1.6,.04,-HP],two:-9,tw:.75,ln:.1,fx:3,dz:-1,sp:.3}),
  // an overarm throw; the flask leaves the hand
  'Toxin Alchemist':move('walk',{R:[-1.15,1.05,0],L:[.35,.25,0],tw:-.25,ln:-.12},{R:[.1,.35,0],L:[.8,-.7,0],tw:.3,ln:.2,fx:2},{R:[.35,-.75,0],L:[.9,-.9,0],tw:.35,ln:.2},{throws:1}),
  // the lantern is swung out at arm's length and the souls leave it
  'Soul Stealer':move('prowl',{R:[-.5,-.75,0],L:[.5,.15,0],tw:-.3,ln:-.08},{R:[0,.5,0],L:[.4,.35,0],rx:3,tw:.2,ln:.14,fx:2},{R:[0,.3,0],L:[.55,.1,0],rx:1,ln:.06}),
  // a slash from his right shoulder down across you
  'Shadow Monarch':move('stride',{R:[-1.1,.75,0],W:[-1.35,1.1,.8],L:[.7,-.35,0],tw:-.3,ln:-.1,sp:.2},{R:[.1,.05,0],W:[.45,-.12,.8],L:[1,-.6,0],tw:.4,ln:.18,fx:5,sp:.35},{R:[.85,-.55,0],W:[1.45,-.35,.8],L:[1.1,-.8,0],tw:.6,ln:.14,fx:4,sp:.3}),
  // both hands lift the strings, then jerk them down and the puppets leap at you
  Puppeteer:move('walk',{R:[-.55,.95,0],L:[.55,.95,0],ln:-.14},{R:[-.1,-.15,0],L:[.1,-.15,0],rx:2,lx:2,ln:.22,fx:2},{R:[-.45,-.1,0],L:[.45,-.1,0],ln:.1}),
  // her arms open, the black holes gather in front of her and her hands close on them
  'Void Empress':move('glide',{R:[-1.25,.5,0],L:[1.25,.5,0],ln:-.14,dz:1},{R:[-.06,.2,0],L:[.06,.2,0],ln:.14,fx:1},{R:[-.45,.1,0],L:[.45,.1,0],ln:.04}),
  // a jab with the syringe in his left hand; he heals with the flask held high
  'Plague Doctor':move('walk',{R:[-.35,-.5,0],L:[1.1,-.05,0],lx:-3,tw:.55,ln:-.04,sp:-.2},{R:[-.6,-.6,0],L:[-.12,-.02,0],lx:6,tw:-.35,ln:.22,fx:5,sp:-.35},{R:[-.5,-.7,0],L:[-.05,-.25,0],lx:3,tw:-.2,ln:.12,fx:3,sp:-.2},{cast:{R:[-.1,1.15,0],L:[.6,.5,0],ln:-.1}}),
  // he crouches behind the blaster with both hands on it, and it kicks up and throws him back when it fires
  'Mad Scientist':move('walk',{R:[-.3,-.3,0],W:[.14,.02,0],two:11,rx:3,tw:-.14,ln:.2,dz:-2,sp:.4},{R:[-.35,.12,0],W:[.1,.62,0],two:11,rx:-4,ln:-.28,fx:-4,sp:.5},{R:[-.2,-.35,0],W:[.06,.2,0],two:11,rx:-1,ln:-.06,fx:-2,sp:.35}),
  // the burning sword goes up in both hands and comes straight down
  'Demon Knight':move('stomp',{R:[-.75,.95,HP],W:[-1.1,1.3,HP],two:-4,tw:-.15,ln:-.14,dz:1,sp:.2},{R:[0,-.05,HP],W:[0,-.18,HP],two:-4,ln:.32,fx:5,dz:-2,sp:.4},{R:[0,-.4,HP],W:[.05,-.36,HP],two:-4,ln:.3,fx:5,dz:-2,sp:.4}),
  // the stones rise over the raised hands and are pushed at you
  'Gravity Weaver':move('hover',{R:[-.6,1.1,0],L:[.6,1.1,0],ln:-.12,dz:3},{R:[-.08,.1,0],L:[.08,.1,0],rx:2,lx:2,ln:.2,fx:2},{R:[-.4,-.05,0],L:[.4,-.05,0],ln:.08}),
  // a straight punch from the shoulder, right and left in turn
  'Mecha Tyrant':move('stomp',{R:[-.6,-.1,0],L:[.35,.1,0],rx:-7,tw:-.5,ln:-.02,sp:.25},{R:[.2,.02,0],L:[1,-.5,0],rx:9,tw:.45,ln:.22,fx:7,sp:.45},{R:[.15,-.15,0],L:[.8,-.5,0],rx:5,tw:.3,ln:.16,fx:5,sp:.35},{swap:1}),
  // the hourglass is held out, turns over, and time is let go
  'Chrono Thief':move('prowl',{R:[-.1,.35,0],L:[.9,-.5,0],ln:-.06,tw:-.15},{R:[.02,.15,0],L:[.1,.3,0],rx:3,lx:2,ln:.14,fx:3,tw:.1},{R:[0,0,0],L:[.5,-.1,0],rx:1,ln:.06}),
  // all four arms up, then down at you, and the swarm goes
  'Swarm Queen':move('fly',{R:[-.9,1,0],L:[.9,1,0],ln:-.16,dz:2},{R:[-.1,.02,0],L:[.1,.02,0],ln:.28,fx:3},{R:[-.5,-.2,0],L:[.5,-.2,0],ln:.12}),
  // the crystal staff swings up and points, and the shards follow it
  'Ice Archmage':move('glide',{R:[-.6,.65,0],W:[-.15,1.95,0],L:[.7,.35,0],ln:-.12},{R:[.08,.2,0],W:[.05,.45,0],L:[.2,.3,0],lx:2,ln:.18,fx:2},{R:[.05,0,0],W:[0,.85,0],L:[.4,.1,0],ln:.08},{cast:STAFF}),
  // the trident is drawn back level in both hands and driven forward
  'Deep Siren':move('swim',{R:[-1.1,-.85,0],W:[.45,.03,0],two:15,rx:-6,tw:-.45,ln:-.06},{R:[-.12,-.35,0],W:[-.25,-.02,0],two:9,rx:8,tw:.25,ln:.18,fx:7},{R:[-.2,-.5,0],W:[-.1,-.04,0],two:10,rx:4,tw:.1,ln:.12,fx:5}),
  // the burning staff comes down in front of him; he heals with it held upright over his head
  'Ash Shaman':move('walk',{R:[-.35,1.2,0],W:[-.15,2,0],two:-9,ln:-.14},{R:[0,.02,0],W:[0,.04,0],two:-9,ln:.26,fx:4,sp:.3},{R:[0,-.25,0],W:[0,-.12,0],two:-9,ln:.22,fx:4,sp:.3},{cast:STAFF}),
  // the hammer goes up beside his head, where you can see it, and lands in front of him
  'Soul Forger':move('stomp',{R:[-.8,.75,HP],W:[-1.25,1.2,HP],two:-11,tw:-.25,ln:-.1,dz:1,sp:.25},{R:[0,-.3,HP],W:[0,-.48,HP],two:-11,ln:.36,fx:5,dz:-3,sp:.45},{R:[0,-.3,HP],W:[0,-.4,HP],two:-11,ln:.32,fx:5,dz:-3,sp:.45}),
  // a crouch with the knife behind him, then one quick turn on his toes
  'Mirror Jester':move('skip',{R:[-1.5,.05,0],L:[1.1,.5,0],tw:-.6,ln:.1,dz:-3,sp:.35},{R:[-.35,.02,0],L:[1.3,.3,0],rx:3,ln:.12,fx:5},{R:[.5,-.1,0],L:[1.3,.4,0],tw:.3,ln:.06,fx:4},{spin:1}),
  // the hologram cross is drawn in and thrown forward; he heals with both arms open and the screens wide
  'Cyber Priest':move('glide',{R:[-.35,.75,0],L:[.6,.3,0],ln:-.1},{R:[.02,.1,0],L:[.35,.25,0],rx:4,ln:.18,fx:3},{R:[-.05,-.05,0],L:[.5,0,0],rx:1,ln:.08},{cast:{R:[-.95,.5,0],L:[.95,.5,0],ln:-.12,dz:1}})
};
/* what every villain does when it is stunned, and when it is scared */
const STUN=row({R:[-.25,-1.35,0],L:[.25,-1.35,0],ln:.1,hy:.4,dz:-1}),SCARED=row({R:[-.45,1.25,0],L:[.45,1.25,0],ln:-.16,hy:.2,dz:-4,sp:.2});
const mix=(o,a,b,k)=>{for(let i=0;i<o.length;i++)o[i]=a[i]+(b[i]-a[i])*k},cl=v=>v<0?0:v>1?1:v,soft=k=>k*k*(3-2*k);
/* Parts of a hit (of h.u): the weapon arrives, follows through, rests, and the arms go back */
export const HIT={land:.14,end:.42,rest:.62};
/* The pose asked for now: fills o and returns how much of it to show (0 to 1), or 0 when the villain only stands or walks */
export function movePose(m,act,u,t,o){
  if(act==='wind'){const k=cl((u-.5)*2);mix(o,m.wind,m.wind,0);o[10]-=.05*k;o[9]+=Math.sin(t*41)*.025*k;return 1}
  if(act==='hit'){if(u<HIT.land)mix(o,m.wind,m.hit,soft(cl(u/HIT.land)));else mix(o,m.hit,m.end,soft(cl((u-HIT.land)/(HIT.end-HIT.land))));return u<HIT.rest?1:0}
  if(act==='cast'){mix(o,m.cast,m.cast,0);o[11]+=Math.sin(t*5)*.6;return 1}
  if(act==='stun'){mix(o,STUN,STUN,0);o[9]=Math.sin(t*2.6)*.22;o[10]+=Math.cos(t*2.1)*.07;return 1}
  if(act==='scared'){mix(o,SCARED,SCARED,0);o[9]=Math.sin(t*34)*.05;return 1}
  return 0}
/* Ways to walk, on top of the stride in voxel.js. w: how much it is walking (0 to 1), ph: where it is in the stride */
export const GAITS={
  walk(){},
  // long, upright steps
  stride(M,w){M.body.rotation.y-=.03*w;M.inner.rotation.x*=1.5},
  // low and forward, hardly bobbing
  prowl(M,w){M.inner.position.z-=1.6*w;M.body.rotation.y+=.13*w;M.head.rotation.y-=.1*w},
  // a robe that slides over the ground
  glide(M,w,ph,t){const k=.72*w;M.legL.rotation.y*=1-k;M.legR.rotation.y*=1-k;M.inner.position.z+=(-Math.abs(Math.sin(ph))*1.3+Math.sin(t*2.2)*.7)*w;M.inner.rotation.x*=1-.8*w;M.inner.rotation.z*=1-.7*w;M.body.rotation.y+=.1*w},
  // heavy steps: the knee comes up, the body rolls over the standing leg and drops as the foot lands
  stomp(M,w,ph){const s=Math.sin(ph),a=Math.abs(s),drop=Math.pow(1-a,5);M.legL.position.z+=Math.max(0,s)*2.6*w;M.legR.position.z+=Math.max(0,-s)*2.6*w;M.inner.position.z+=(a*1.5-drop*1.8)*w;M.inner.rotation.x+=s*.075*w;M.body.rotation.y+=(.05+drop*.06)*w},
  // a hop on every step, knees high and arms out
  skip(M,w,ph){const s=Math.sin(ph),a=Math.abs(s);M.inner.position.z+=a*5*w;M.legL.rotation.y-=Math.max(0,s)*.75*w;M.legR.rotation.y-=Math.max(0,-s)*.75*w;M.inner.rotation.x+=Math.cos(ph)*.1*w;M.armL.rotation.x+=.45*w*a;M.armR.rotation.x-=.45*w*a},
  // the whole body waves behind the head
  swim(M,w,ph,t){const s=Math.sin(ph*.8);M.inner.rotation.z+=s*.2*w;M.inner.rotation.x+=Math.cos(ph*.8)*.09*w;M.inner.position.z+=(2.2+Math.sin(t*3)*1.2)*(.4+.6*w);M.body.rotation.y+=.2*w;M.head.rotation.z-=s*.16*w;M.head.rotation.y-=.14*w},
  // off the ground, legs trailing
  fly(M,w,ph,t){M.inner.position.z+=4.5+Math.sin(t*5.2)*1.3;M.legL.rotation.y=.28+.4*w+Math.sin(t*2.3)*.06;M.legR.rotation.y=.4+.4*w-Math.sin(t*2.1)*.06;M.body.rotation.y+=.2*w;M.head.rotation.y-=.14*w;M.inner.rotation.x*=1-w;M.inner.rotation.z*=1-.6*w},
  hover(M,w,ph,t){M.legL.rotation.y*=1-.8*w;M.legR.rotation.y*=1-.8*w;M.inner.position.z-=Math.abs(Math.sin(ph))*1.3*w;M.inner.rotation.x*=1-w;M.inner.rotation.z*=1-.8*w;M.body.rotation.y+=.16*w;M.head.rotation.y-=.1*w}
};
export const MOVE_ROW=17;
