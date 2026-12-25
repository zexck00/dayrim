/* The watcher's bow (game.js WBOW), for whoever takes it from the tower, and the one that lies up there. Owner, 2026-12-23: "re-draw the bow, looks like
   sausage", "left hand hold bow, right hand pulls the string". It is June's bow again (bowRings in women.js), so there is one bow in the game: the grip in the
   left fist (armR: the left of the picture from behind them), upright, and the right hand on the string with an arrow while it is drawn. voxel.js puts it in the
   hand (setWeapon) and calls holdBow after every pose; how they stand and pull is WATCH_BOW in moves.js. Since 2026-12-25 the owner's Longbow takes its place as soon as its
   file is read (weapons.js, userData.long), for June too; this one is what is seen until then, or without a server. Drawing only. */
import {Group,Mesh,Quaternion,Vector3,Euler} from '../vendor/three.module.js';
import {joinGeo,joinMat,rodOf,LITE} from './joined.js';
import {BOW,ARROW,bowRings,bowAct,drawn,into,FPG,FIG} from './women.js';
const LOOK={w:0x9a673a,d:0x3f2a1a,l:0x3a2616,ll:0x54361f,s:0xc4ccd4},CORD=0xe8e0d0,GEO=[null,null],lerp=(a,b,k)=>a+(b-a)*k,clamp=(v,a,b)=>v<a?a:v>b?b:v;
const box=([w,d,h,c,x,y,z])=>({w,d,h,c,x,y,z,g:0,rx:0,ry:0,rz:0});
/* made once and shared (userData.keep: setWeapon leaves them alone) */
function shapes(){const i=LITE.on?1:0;if(!GEO[i]){const rod=(R,n)=>({m:rodOf(R,i?5:n,.16)}),q=GEO[i]={wood:joinGeo([rod(bowRings(LOOK,i),8)]),cord:joinGeo([box([.34,.34,BOW.nock*2,CORD,BOW.string,0,0]),box([.5,.5,2.6,LOOK.l,BOW.string,0,0])]),rope:joinGeo([box([.34,.34,1,CORD,0,0,.5])]),arrow:joinGeo([...ARROW[0].map(box),rod(ARROW[1],6)])};for(const k in q)q[k].userData.keep=1}return GEO[i]}
/* the bow with its middle at 0, its front to x and its upper end to z */
export function spareBow(){const G=shapes(),mat=joinMat(),g=new Group(),b=new Group(),put=(pa,geo)=>{const m=new Mesh(geo,mat);m.castShadow=true;pa.add(m);return m};g.add(b);put(b,G.wood);
  g.userData={spare:1,bow:2.6/* as on June's (women.js) */,mat,b,cord:put(b,G.cord),rope:[put(g,G.rope),put(g,G.rope)],arrow:put(g,G.arrow),k:0};string(g,null);return g}
const N=new Vector3(),S=new Vector3(),T=new Vector3(),Z=new Vector3(0,0,1),X=new Vector3(1,0,0),QH=new Quaternion(),D=new Quaternion(),QA=new Quaternion(),E=new Euler();
/* the string: from end to end, or to the fingers at p with the arrow on it */
function string(g,p){const U=g.userData,f=p?clamp((BOW.string-p.x)/(BOW.draw+BOW.string),0,1):0;U.b.scale.set(1+.42*f,1,1-.05*f);U.cord.visible=!p;U.arrow.visible=!!p;U.rope.forEach((r,i)=>{r.visible=!!p;if(!p)return;S.set(BOW.string*U.b.scale.x,0,(i?-1:1)*BOW.nock*U.b.scale.z);T.copy(p).sub(S);r.position.copy(S);r.scale.z=T.length();r.quaternion.setFromUnitVectors(Z,T.normalize())});
  // the owner's Longbow in its place (weapons.js): all of it bends
  if(U.long){g.scale.set(1+.42*f,1,1-.05*f);U.long.pull(p?S.copy(p).divide(g.scale):null,g.scale.x)}
  if(p){U.arrow.position.copy(p);U.arrow.quaternion.setFromUnitVectors(X,T.set(0,BOW.rest[0],BOW.rest[1]).sub(p).normalize())}}
/* a point of o seen from top, and the other way round */
const out=(o,v,top)=>{for(;o&&o!==top;o=o.parent)v.multiply(o.scale).applyQuaternion(o.quaternion).add(o.position);return v};
/* carried at the side with its upper end forward, further when the hand is low, so the lower end stays off the ground; TURN is June's, the string just outside the arm */
const LEAN=.42,TURN=.45,CLEAR=1.6,FPR=new Quaternion().setFromEuler(new Euler(.3,-.07,-.91,'ZYX'));
/* before the next pose: the shoulder goes back to where it was */
export function restArm(M){if(M.bowSh){M.armL.position.copy(M.bowSh);M.bowSh=null}}
export function holdBow(M,h){const g=M.wpnG,U=g.userData,F=M.fig,I=M.inner,w=M.mv||0,down=h.dead||h.dash>=0,rel=h.fp||down||h.getup>0&&h.getup<1/* it falls, rolls and gets up with them */,act=bowAct(h)&&!down,want=act?Math.min(1,w*1.3):0;if(U.long)g.scale.setScalar(1);U.k=h.still||!(M.dt<.5)?want:U.k+(want-U.k)*(1-Math.exp(-M.dt*14));
  // the hand as the body carries it; in first person a woman's bow is turned by fpHold
  if(!(F&&h.fp)){QH.identity();for(let o=g.parent;o&&o!==(rel?I:M.root);o=o.parent)QH.premultiply(o.quaternion);if(h.fp)D.copy(FPR).slerp(FPG[1],U.k);else D.setFromEuler(E.set(0,rel?LEAN:Math.max(LEAN,Math.acos(clamp((out(g,N.set(0,0,0),M.root).z-CLEAR)/(U.long?U.long.tip:BOW.tip),.5,1))),TURN,'ZYX')).slerp(QA.identity(),U.k);g.quaternion.copy(QH.invert()).multiply(D)}
  if(!act||h.act==='hit'&&(h.u||0)>.06||w<.3){string(g,null);return}
  // the other hand to the string: a woman's elbow bends (graceLimbs, fpHold), a straight arm is turned to it and its shoulder gives a little
  if(!F){out(g,N.set(lerp(BOW.string,-BOW.draw*.8,drawn(h)),BOW.rest[0],BOW.rest[1]),I);const a=M.armL;M.bowSh=(M.bowSh0||(M.bowSh0=new Vector3())).copy(a.position);T.copy(N).sub(a.position);const l=T.length();T.divideScalar(l||1);a.position.addScaledVector(T,clamp(l-13.9,-3,11)*w);a.quaternion.slerp(QA.setFromUnitVectors(S.set(0,0,-1),T),w)}
  out(F?M.elL:M.armL,N.set(0,0,F?-FIG.hand:-13.9),I);string(g,into(g,N,I).x<-2&&Math.abs(N.y)<7&&Math.abs(N.z)<9?N:null)}
/* the one on the tower: it stands on its lower end and turns */
export function bowLoot(){const g=spareBow(),mat=g.userData.mat,root=new Group();g.rotation.y=.3;g.position.z=16;root.add(g);return{root,lootWpn:1,vmeshes:[],vmats:[mat],dispose(){mat.dispose()}}}
