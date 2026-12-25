/* The ten stage bosses: their frame (kit), and the motion every one shares (poseBoss). The bodies are modelled after the owner's cards in boss-bodies.js (Crystal
   Scurrier), boss-wild.js (Gloom Eye, Banshee Phantasm, Chitin Horror, Spore Brute) and boss-dark.js (Flesh Amalgam, Rusted Ghoul, Cyber Dread, Void Weaver,
   Nameless King), with the tools in boss-tools.js (Z-313). Drawing only: every pose is read from the boss as the rules leave it (act, actT, tel, phase, staggerT,
   buried, eyeT, finPh, and the states side, down, reach, over, open and tailCut from vxBossOf). Same axes as voxel.js: x forward, y to the picture's left when it
   faces you, z up. One unit is one world pixel at size 1: a boss stands about as tall as its picture (ah). */
import {Group,InstancedMesh,MeshLambertMaterial,MeshBasicMaterial,Object3D,Color,Matrix4} from '../vendor/three.module.js';
import {flipBox,loose,markChar,setFoe} from './joined.js';
import {scurrier} from './boss-bodies.js';
import {gloom,banshee,chitin,brute} from './boss-wild.js';
import {flesh,ghoul,dread,weaver,king} from './boss-dark.js';

const UNIT=flipBox(1,1,1),TAU=Math.PI*2;
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),fr=v=>v-Math.floor(v),rnd=i=>fr(Math.sin(i*127.1+311.7)*43758.5453);
const O=new Object3D(),MT=new Matrix4(),MR=new Matrix4(),C=new Color();
O.rotation.order='ZYX';
/* the pieces posed every frame (tentacles, hair, rags, eyelids) are lit like the joined body: a little of their own light, the
   hit flash and the outline mark */
function pieceMat(){const m=new MeshLambertMaterial({color:0xffffff}),u={value:0};m.userData.flash=u;
  m.onBeforeCompile=sh=>{markChar(m,sh);sh.uniforms.uFlash=u;sh.fragmentShader='uniform float uFlash;\n'+sh.fragmentShader.replace('#include <emissivemap_fragment>','#include <emissivemap_fragment>\n\ttotalEmissiveRadiance+=diffuseColor.rgb*.28+vec3(uFlash*.5);')};return m}
/* ---------- The frame every body hangs on ---------- */
function kit(key){
  const mats=[],R=new Group(),I=new Group();R.add(I);
  const M={root:R,inner:I,key,boss:1,vmats:[],vmeshes:[],live:[],pieces:[],legs:[],alpha:1,ev:{}};
  /* pieces placed fresh every frame: f(i,t,O,h) sets the i-th one's place, turn and size in its part's frame */
  const piece=(pa,n,col,f)=>{const q={pa,n,col,f};M.pieces.push(q);return q};
  /* loose glowing blocks drawn fresh every frame (the aura): fn(i,t,r,h) fills r {x,y,z,s,c}; s 0 hides one */
  const motes=(pa,n,fn)=>{const mt=loose(new MeshBasicMaterial({color:0xffffff})),m=new InstancedMesh(UNIT,mt,n),r={x:0,y:0,z:0,s:0,c:0};mats.push(mt);m.frustumCulled=false;m.userData.motes=1;pa.add(m);M.vmeshes.push(m);
    for(let i=0;i<n;i++)m.setColorAt(i,C.setHex(0xffffff));
    M.live.push((h,t)=>{for(let i=0;i<n;i++){r.s=0;r.c=0xffffff;fn(i,t,r,h);O.position.set(r.x,r.y,r.z);O.rotation.set(0,0,0);O.scale.setScalar(r.s>0?r.s:1e-4);O.updateMatrix();m.setMatrixAt(i,O.matrix);m.setColorAt(i,C.setHex(r.c))}m.instanceMatrix.needsUpdate=true;m.instanceColor.needsUpdate=true});return m};
  M.join=()=>{const n=M.pieces.reduce((s,q)=>s+q.n,0);if(n){const pm=pieceMat();mats.push(pm);M.vmats.push(pm);const m=new InstancedMesh(UNIT,pm,n);m.frustumCulled=false;m.castShadow=true;I.add(m);M.pm=m;M.vmeshes.push(m);
      let j=0;for(const q of M.pieces)for(let k=0;k<q.n;k++)m.setColorAt(j++,C.setHex(typeof q.col==='function'?q.col(k):q.col))}
    setFoe(M,true);M.dispose=()=>{R.traverse(o=>{if(o.isSkinnedMesh)o.skeleton.dispose()});for(const m of new Set([...mats,...M.vmats]))m.dispose();M.vmeshes.forEach(m=>m.dispose())}};
  M.J={piece,motes};return M}

const BUILD={'Crystal Scurrier':scurrier,'Gloom Eye':gloom,'Banshee Phantasm':banshee,'Chitin Horror':chitin,'Spore Brute':brute,'Flesh Amalgam':flesh,'Rusted Ghoul':ghoul,'Cyber Dread':dread,'Void Weaver':weaver,'Nameless King':king};
/* the bosses with a body of their own in 3D: all ten */
export const BOSS_BLOCKS=new Set(Object.keys(BUILD));
export function bossModel(name){const M=kit('boss:'+name);M.name=name;(BUILD[name]||scurrier)(M);M.join();M.top=M.H;M.seed=rnd(name.length)*TAU;return M}
/* acts whose end a pose looks back to (the crash after a slam, the kick after a spray). An act that starts again at once (the
   Ghoul's chained cleaves, a second slam) also counts as ending */
const ENDS=['spray','slam','sporeSlam','webSpit','slam3','fleshGrasp','fleshBile','ghoulHook','ghoulCleave','missileLock','cyberGrid','threadCut','voidOrb','nova'];
/* Phase 9B: the whole body takes each move. The rules' acts and the final attack's beats (FIN in game.js) map to eight motions;
   the boss's own pose adds its limbs on top. wind: crouch and lean back while the warning fills; blow: the half second after it
   lands; hold: an active beat (a charge, a spray) */
const ACT_MOVE={charge:'charge',chitinCharge:'charge',slam:'slam',sporeSlam:'slam',slam3:'slam',ghoulCleave:'slam',nova:'nova',pulse:'nova',cyberGrid:'nova',toxicStorm:'nova',
  spray:'spray',webSpit:'spray',fleshBile:'spray',sporeCast:'spray',voidOrb:'spray',call:'call',wail:'call',wailGo:'call',tether:'call',threadCut:'call',
  aim:'aim',chitinAim:'aim',beamAim:'aim',missileLock:'aim',gaze:'aim',beam:'aim',fleshGrasp:'lunge',ghoulHook:'lunge'};
export const BEAT_MOVE={drop:'slam',storm:'nova',burst:'nova',lines:'aim',gaze:'call',sweep:'aim',wail:'call',plates:'nova',charge:'charge',shell:'curl',band:'slam',
  poison:'spray',seed:'slam',arms:'lunge',bite:'lunge',crack:'slam',swing:'spin',impale:'slam',dark:'call',wave:'nova',overload:'nova',threads:'call',star:'nova',toll:'call',scene:'roar'};
function bodyMove(M,I,k,w,bl,hd,t){if(!k)return;const sh=Math.sin(t*31),L=I.rotation,P=I.position,Z=I.scale;
  if(k==='slam'){L.y+=-.2*w+.25*bl;P.z+=7*w-5*bl;Z.z*=1+.05*w-.12*bl;Z.x*=1+.06*bl;Z.y*=1+.06*bl}
  else if(k==='nova'){const s=1+.06*w+.1*bl;Z.multiplyScalar(s);P.x+=sh*.8*w;P.z+=4*bl}
  else if(k==='charge'){L.y+=-.15*w+.2*hd;P.z+=-3*w+Math.abs(Math.sin(t*14))*2*hd}
  else if(k==='spray'){L.y+=-.12*w+.1*Math.max(bl,hd);P.x-=1.5*Math.sin(t*28)*hd}
  else if(k==='call'||k==='roar'){L.y-=.16*w;P.z+=8*w+4*bl;P.x+=(k==='roar'?sh*1.2*w:0)}
  else if(k==='aim'){L.y+=.06*w;P.z-=2*w}
  else if(k==='curl'){Z.z*=1-.18*w;Z.x*=1+.06*w;Z.y*=1+.06*w}
  else if(k==='lunge'){L.y+=-.14*w+.2*bl;P.x+=-5*w+14*bl}
  else if(k==='spin'){L.y-=.1*w;L.z+=TAU*(1-bl*bl)*(bl>0?1:0)}}
/* h: the boss as the rules leave it (vxBossOf in effects3d), or its death (act 'die', die 0 to 1). gz: the ground under it.
   Returns how solid it is drawn (1 solid; a drifting Banshee, a downed Amalgam body and the end of a death are see-through) */
export function poseBoss(M,h,t,gz=0){
  const first=M.lt===undefined,dt=first?0:clamp(t-M.lt,0,.1);M.lt=t;const ez=k=>first?1:1-Math.exp(-dt*k),ev=M.ev,s=M.s||(M.s={});
  if(first){for(const k in s)delete s[k];M.dist=0;M.px=h.x;M.py=h.y;M.open=0;M.wide=0;M.flow=0;for(const k of[...ENDS,'burst','finEnd','finTel','pop','blow'])ev[k]=-9;M.mk='';M.mw=0;M.bk='';ev.molt=(h.phase||0)>=2?-99:null;ev.p1=(h.phase||0)>=1?-99:null;M.prev={act:h.act,fin:h.fin,phase:h.phase||0,buried:!!h.buried,actT:h.actT||0}}
  const d=Math.hypot(h.x-M.px,h.y-M.py);if(d<60)M.dist+=d;M.px=h.x;M.py=h.y;
  // what just ended or began
  const pv=M.prev;if(h.act===pv.act&&ENDS.includes(h.act)&&(h.actT||0)>pv.actT+.05)ev[h.act]=t;if(h.act!==pv.act){if(ENDS.includes(pv.act))ev[pv.act]=t;if(pv.act==='sporeCast'||pv.act==='toxicStorm')ev.burst=t;if(pv.act==='final'){ev.finEnd=t;ev.slam=t;if(M.name==='Spore Brute')ev.burst=t}}
  if(h.fin===1&&pv.fin!==1)ev.finTel=t;if((h.phase||0)<2){if(h.act!=='die')ev.molt=null/* a new fight with the same body */}else if(pv.phase<2&&ev.molt===null)ev.molt=t;
  if((h.phase||0)<1){if(h.act!=='die')ev.p1=null}else if(pv.phase<1&&ev.p1===null)ev.p1=t;if(pv.buried&&!h.buried)ev.pop=t;
  pv.act=h.act;pv.fin=h.fin;pv.phase=h.phase||0;pv.buried=!!h.buried;pv.actT=h.actT||0;
  const R=M.root,I=M.inner,die=h.act==='die'?clamp(h.die||0,0,1):-1,tt=h.still?0:t;
  R.position.set(h.x,h.y,(h.z||0)+gz);R.rotation.z=h.face||0;R.scale.setScalar(h.size||1);
  const ease=(k,v,r)=>{s[k]=s[k]===undefined||first?v:s[k]+(v-s[k])*ez(r);return s[k]},tel=h.tel&&h.actT>0&&die<0?clamp(1-h.actT/h.tel.dur,0,1):0;
  const fin=die<0&&h.act==='final'?h.fin||0:-1,S={t,dt,first,ez,tel,act:die<0?h.act:'die',die,fin,fq:fin<0?0:h.fq!==undefined?h.fq:fin===0?clamp(1-h.actT/2.2,0,1):clamp(1-h.actT/.9,0,1),fk:fin>=0?h.fk||'':'',
    wk:ease('wk',die<0&&(h.moving||dt>0&&d/dt>25)?1:0,8),ph:M.dist/M.stride*TAU,ht:ease('ht',die<0&&(h.flash>0||h.recoil>0)?1:0,30),sg:ease('sg',die<0&&h.stag>0?1:0,8),
    hf:die>=0?(die<.28?.5+.3*Math.sin(t*40):0):h.flash>0?Math.min(.9,h.flash*4):0};
  // the glow grows with each phase and during the final attack
  const gl=ease('gl',die<0?.22*(h.phase||0)+(fin>=0?.3+(fin===0?.25*S.fq:0):0):0,4);
  for(const m of M.vmats){m.userData.flash.value=S.hf;if(m.userData.glow)m.userData.glow.value=gl}
  // breathing, the hit, a guard break (stagger), rising from the ground, burrowing, the pop back up and the final attack's shake
  const br=Math.sin(tt*2.1+(M.seed||0));I.position.set(0,0,0);I.rotation.set(0,0,0);I.scale.set(1-.01*br,1-.01*br,1+.02*br);
  I.rotation.y-=.1*S.ht;I.position.x-=2.5*S.ht;
  I.rotation.x+=Math.sin(t*16)*.08*S.sg;I.position.z-=3*S.sg;
  if(h.act==='rise'&&die<0){const k=clamp(1-h.actT/.95,0,1);I.position.z-=(1-k)*M.H*1.05;I.position.x+=Math.sin(t*40)*1.4*(1-k)}
  if(h.buried&&h.act==='burrow'){const k=clamp(1-h.actT/1.1,0,1);I.position.z-=k*k*M.H*1.1;I.position.y+=Math.sin(t*35)*1.2}
  const pop=(t-ev.pop)/.4;if(pop>=0&&pop<1)I.position.z-=Math.pow(1-pop,2)*M.H*.75-Math.sin(pop*Math.PI)*6;
  if(fin>=0){const j=S.fq*(fin?1:.6);I.position.x+=Math.sin(t*31)*.7*j;I.position.y+=Math.cos(t*27)*.7*j;I.scale.multiplyScalar(1+.05*S.fq*(fin?1:.7))}
  if(die>=0&&die<.28){I.position.x+=Math.sin(t*47)*1.5;I.position.y+=Math.cos(t*41)*1.5}
  {const mk=die>=0?'':fin>=0?BEAT_MOVE[S.fk]||'':ACT_MOVE[h.act]||'',w=mk?fin>=0?fin===0?S.fq:0:tel:0;
    if(M.mk&&M.mw>.3&&(w===0||mk!==M.mk)||fin===1&&ev.finTel===t){ev.blow=t;M.bk=fin===1?mk:M.mk}M.mk=mk;M.mw=w;
    const bl=1-clamp((t-ev.blow)/.5,0,1),hd=ease('hd',fin===1&&!h.rel||fin<0&&mk&&!h.tel&&h.act!=='walk'?1:0,8);
    bodyMove(M,I,mk,w,0,mk===M.bk?hd:0,t);if(bl>0)bodyMove(M,I,M.bk,0,bl,0,t)}
  M.pose(h,S);
  // hidden only while it is under the ground waiting to erupt
  const vis=!(h.buried&&h.act!=='burrow');R.visible=vis;
  if(vis&&M.pm){let i=0;const m=M.pm;for(const q of M.pieces){MR.identity();for(let o=q.pa;o&&o!==I;o=o.parent){o.updateMatrix();MR.premultiply(o.matrix)}
    for(let k=0;k<q.n;k++){O.position.set(0,0,0);O.rotation.set(0,0,0);O.scale.set(1,1,1);q.f(k,tt,O,h);O.updateMatrix();MT.multiplyMatrices(MR,O.matrix);m.setMatrixAt(i++,MT)}}m.instanceMatrix.needsUpdate=true}
  if(vis)for(const f of M.live)f(h,tt);
  return h.ghost?.35:h.down?.4:die>.7?Math.max(.05,1-(die-.7)/.3):1}
