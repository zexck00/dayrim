/* What the bodies in people.js and minions.js share (Z-285, Z-286): the joints of a person, a few things that are modelled more than once (hands, skulls,
   flames, rings), and how a weapon is held. Drawing only. x forward, y to their left, z up, feet at z 0; all points are in the drawing of a standing body. */
import {Matrix4,Quaternion,Vector3} from '../vendor/three.module.js';
import {shade} from './beasts.js';
import {FIG,reachTo} from './women.js';

const PI=Math.PI,TAU=PI*2,sin=Math.sin,cos=Math.cos,ab=Math.abs,fr=v=>v-Math.floor(v),lp=(a,b,k)=>a+(b-a)*k,soft=k=>{k=Math.max(0,Math.min(1,k));return k*k*(3-2*k)};
/* the joints every person has, by the names the shared poses use */
export function joints(B,leg=FIG.leg,arm=FIG.arm,elbow=FIG.elbow){const b=(n,p,at)=>B.bone(n,p,at);b('body',null,[0,0,24]);b('inner','body',[0,0,0]);b('hips','inner',[0,0,FIG.hips]);
  for(const [q,s] of [['L',1],['R',-1]]){b('leg'+q,'inner',[0,s*leg,13]);b('kn'+q,'leg'+q,[0,s*leg,13-FIG.knee]);b('an'+q,'kn'+q,[0,s*leg,13-FIG.knee-FIG.ankle]);b('arm'+q,'inner',[0,s*arm,28]);b('el'+q,'arm'+q,[0,s*arm,28-elbow]);b('hd'+q,'el'+q,[0,s*arm,28])}
  b('head','inner',[0,0,29.5])}
/* a space (beasts.js) of its own at a point, k times as large, turned about the upright (yaw, to their left) and tipped (nose down is +) */
export const turned=(to,k=1,yaw=0,tip=0)=>{const c=cos(yaw),s=sin(yaw),a=cos(tip),b=sin(tip),dir=([x,y,z])=>{const X=x*a+z*b,Z=z*a-x*b;return[X*c-y*s,X*s+y*c,Z]},un=([x,y,z])=>{const X=x*c+y*s,Y=y*c-x*s;return[X*a-z*b,Y,X*b+z*a]};
  return{r:k,dir,un,at:(x,y,z)=>{const v=dir([x*k,y*k,z*k]);return[to[0]+v[0],to[1]+v[1],to[2]+v[2]]}}};
/* a hand: grip closes it round a handle. w: how large it is, sk and sd its colours */
export function hand(B,S,H,s,Y,sk,sd,grip,w=1){const X=v=>v*w,Z=z=>14.6+(z-14.6)*w;
  B.tube(S,[[.1,Y,Z(16.4),1.25*w,1.35*w],[.2,Y,Z(15.2),1.3*w,1.6*w],[.3,Y,Z(13.9),1.35*w,1.75*w],[.35,Y,Z(12.8),1.25*w,1.6*w]],{chain:[H],seg:10,k:6,n:2.7,col:(p,n)=>n[0]<-.5?sd:sk});
  for(let i=0;i<4;i++){const x=X(1.55-i*.88);B.tube(S,grip?[[x,Y,Z(13),.45*w,.42*w],[x,Y+s*.9*w,Z(12.2),.45*w,.42*w],[x,Y+s*.1*w,Z(11.4),.42*w,.4*w],[x,Y-s*.8*w,Z(11.8),.36*w,.34*w]]:[[x,Y,Z(13.1),.46*w,.42*w],[x+.05,Y-s*.1*w,Z(11.9),.44*w,.4*w],[x+.15,Y-s*.55*w,Z(11),.34*w,.3*w]],{chain:[H],seg:6,k:5,n:2.4,col:i%2?sk:shade(sk,.94)})}
  B.tube(S,[[X(1.5),Y-s*.4*w,Z(15),.5*w,.5*w],[X(2.5),Y-s*.8*w,Z(13.9),.5*w,.48*w],[X(2.5),Y-s*.9*w,Z(12.7),.36*w,.34*w]],{chain:[H],seg:6,k:5,n:2.4,col:sk})}
/* a small skull as an ornament, in a space whose unit is half its width. It looks along x */
export function skull(B,sp,b,c,o={}){const d=shade(c,.72),k=o.dark||0x17140f,seg=o.seg||12;
  B.tube(sp,[[.22,0,-1.2,.42,.36],[.2,0,-.95,.55,.5],[.12,0,-.6,.66,.66],[.04,0,-.25,.9,.86],[0,0,.15,1,1],[-.06,0,.55,.9,.92],[-.1,0,.84,.52,.56],[-.1,0,.94,.14,.16]],{chain:[b],seg,k:11,n:2.4,col:(p,n)=>{const a=ab(p[1])-.42,z=p[2]+.1+a*.25;return p[0]>.2&&(a*a/.085+z*z/.085<1||ab(p[1])<(-.34-p[2])*.55&&p[2]>-.62||p[2]<-.7&&fr(p[1]*2.6+.5)<.24)?k:n[2]<-.4||p[2]<-.5&&p[0]<.1?d:c}})}
/* a flame on two bones (n and n+'2'), h high and w wide at its foot: one long tongue that bends like an S and two short ones beside it, light at the heart */
export function flame(B,S,n,parent,[x,y,z],h,w,c0,c1,lean=1){B.bone(n,parent,[x,y,z]);B.bone(n+'2',n,[x,y+lean*.25*w,z+h*.42]);B.light(1,1);
  const heart=(p,q)=>p[2]-z<h*(.36-.3*Math.pow(ab(p[1]-y)/w,1.6))+sin(p[1]*2.1)*h*.03?c0:c1,tongue=(P,k,seg)=>B.tube(S,P.map(([dy,dz,r,d,b])=>[x,y+lean*dy*w,z+dz*h,r*w,d*w,b||0]),{chain:[n,n+'2'],seg,k,n:2,col:heart});
  tongue([[0,-.04,.3,.25],[0,.07,.95,.72],[.18,.22,.92,.66,.2],[.3,.38,.62,.48,.7],[.08,.56,.42,.34,1],[-.12,.72,.3,.24,1],[.1,.88,.16,.13,1],[.42,1,.02,.02,1]],15,10);
  tongue([[-.5,.02,.42,.36],[-.86,.16,.42,.34,.1],[-1,.32,.27,.22,.4],[-.8,.46,.13,.11,.7],[-.92,.58,.02,.02,.9]],9,8);tongue([[.6,.02,.4,.34],[1,.13,.36,.3,.1],[1.12,.25,.22,.18,.3],[1,.38,.02,.02,.5]],7,8);B.light()}
/* flames, moved: T the time, f how fast they are carried along (it lays them back), on 0 to 1 */
export function flicker(j,names,T,p,f,on=1){names.forEach((n,i)=>{const a=j[n],b=j[n+'2'],k=i*1.9+p;a.rotation.set(sin(T*3.1+k)*.13,-f*.55+sin(T*2.3+k*1.3)*.1,0);b.rotation.set(sin(T*4.7+k+.8)*.26,-f*.3+sin(T*3.7+k)*.2,0);const s=Math.max(.001,on);a.scale.set(s*(1+.07*sin(T*6.1+k)),s*(1+.07*sin(T*6.1+k)),s*(1+.17*sin(T*7.3+k*2.1)));b.scale.setScalar(1+.12*sin(T*9.1+k))})}
/* a ring round the point c that looks along x (before the space turns it): R wide, r thick */
export const ring=(B,sp,b,[x,y,z],R,r,col,o={})=>B.tube(sp,Array.from({length:13},(_,i)=>{const a=i/12*TAU;return[x,y+cos(a)*R,z+sin(a)*R,r,o.flat?r*o.flat:r]}),{chain:[b],seg:o.seg||6,k:o.k||25,n:2,side:[1,0,0],col});

/* ---- how a weapon is held ---- */
const V=new Vector3(),W=new Vector3(),X=new Vector3(),Y=new Vector3(),Z=new Vector3(),MX=new Matrix4(),Q=new Quaternion(),QP=new Quaternion();
/* where the point v of bone b (from the bone's own place) is now, in the frame of the upper body */
export const inInner=(M,b,v)=>{while(b&&b!==M.inner){v.applyQuaternion(b.quaternion).add(b.position);b=b.parent}return v};
/* turn a bone so that its shaft (drawn hanging down) points along P and its edge (drawn looking forward) along E, both in the frame of the upper body */
export function aim(M,b,P,E,k=1){QP.identity();for(let a=b.parent;a&&a!==M.inner;a=a.parent)QP.premultiply(a.quaternion);Z.set(-P[0],-P[1],-P[2]).normalize();X.set(E[0],E[1],E[2]);X.addScaledVector(Z,-X.dot(Z)).normalize();Y.crossVectors(Z,X);MX.makeBasis(X,Y,Z);Q.setFromRotationMatrix(MX);QP.invert().multiply(Q);if(k<1)b.quaternion.slerp(QP,k);else b.quaternion.copy(QP)}
/* one arm to a point: s 1 the left, -1 the right; the elbow goes out and back */
export function armTo(M,s,H,k=1,out=.8){const a=s>0?M.armL:M.armR,e=s>0?M.elL:M.elR,b=reachTo(a,V.set(H[0],H[1],H[2]),-.45,s*out,-.35,k);e.rotation.set(0,lp(e.rotation.y,-b,k),0)}
/* a weapon in the right hand: at H, its shaft along P, its edge along E; off: how far along the shaft the left hand holds it, if it does (kL: how much) */
export function hold(M,tool,H,P,E,off,k=1,kL=k){armTo(M,-1,H,k);aim(M,tool,P,E,k);if(off===undefined)return;inInner(M,tool.parent,W.copy(tool.position));const l=Math.hypot(...P);armTo(M,1,[W.x+P[0]/l*off,W.y+P[1]/l*off,W.z+P[2]/l*off],kL)}
/* a value that goes through keys [[q, ...values], ...] as q goes from 0 to 1 */
export const keyed=(q,K)=>{let i=0;while(i<K.length-2&&q>K[i+1][0])i++;const a=K[i],b=K[i+1],u=soft((q-a[0])/(b[0]-a[0]));return a.slice(1).map((v,n)=>lp(v,b[n+1],u))};
export const mix3=(a,b,k)=>[lp(a[0],b[0],k),lp(a[1],b[1],k),lp(a[2],b[2],k)];
/* a blow from overhead to the ground with both hands: q how far it is; tip: how much it comes from the side they hold it on; low: how far down it goes, in degrees from straight up. Gives H, P and E for hold() */
export function chop(q,tip=0,low=116){const [d,r,z]=keyed(q,[[0,-52,9.5,30],[.1,-58,9.5,30],[.32,-26,10.5,30],[.52,72,11,27],[.7,low,11,22],[1,low+5,10.5,20.5]]),a=d*PI/180,h=Math.min(a,1.75)*.82;return[[1.5+r*sin(h),-3.4-tip*3*cos(a),z+r*cos(h)*.85],[sin(a),.16-tip*.5*cos(a),cos(a)],[cos(a),tip*.4*sin(a),-sin(a)]]}
/* a wide sweep from their right to their left at the height of the hips, as with a scythe */
export function reap(q){const [d,z,low]=keyed(q,[[0,-118,22,-.05],[.1,-128,23,-.02],[.32,-74,21,-.2],[.52,14,19,-.28],[.7,74,19,-.2],[1,92,20,-.1]]),a=d*PI/180;return[[2.4+9*cos(a),-3+9.6*sin(a),z],[cos(a),sin(a),low],[-sin(a),cos(a),-.08]]}
