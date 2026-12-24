/* The men drawn anew (docs/MALE_REDRAW_PLAN.md, Z-264): broad shoulders, a chest that narrows to the waist, and hips, knees and elbows of their own. A look in
   heroes.js or villains.js calls man(J) first and hangs its clothes on what it gives back. The joints and the way they move are the women's (women.js: grace and
   graceLimbs), with less sway, a wider stand and thicker limbs. Drawing only: HIT in moves.js and VX_ATTACK in voxel.js still say when a blow lands, and an attack
   straightens the arms. Same axes as joined.js: x forward, y to the left of the picture when they face you, z up (feet 0, shoulders 28, chin 29.5). */
import {woman,tails,tone} from './women.js';
/* his joints. o.arm, o.leg: half the width at the shoulders and the hips, o.k: how broad the body is (1 a man, 1.15 a giant), o.calm: how much the hips sway */
export function man(J,o={}){const F=woman(J),{M}=J,a=o.arm||8.7;F.man=1;F.k=o.k||1;F.leg=o.leg||3.5;F.calm=o.calm||.32;F.free=false;F.bend=o.bend||[-.5,-.45];M.armL.position.y=a;M.armR.position.y=-a;M.legL.position.y=F.leg;M.legR.position.y=-F.leg;F.sh=[M.armR.position.clone(),M.armL.position.clone()];return F}
/* how far in front the chest is at height z */
const front=(J,z)=>(z<18.4?3.7:z<22?4.2:z<27.5?4.65:3.9)*(1+(J.M.fig.k-1)*.6);
/* the upper body: waist, ribs, chest, shoulders and the slope to the neck. o.c the cloth, o.t the shoulders, o.s skin at the neck */
export function chest(J,o){const {A,I}=J,k=J.M.fig.k,e=1+(k-1)*.6,c=o.c,t=o.t===undefined?c:o.t;A(I,[[7.4*e,9.8*k,8,c,0,0,17.8],[8.2*e,11.6*k,5.4,c,.1,0,21],[8.9*e,13.2*k,5.2,c,.2,0,25],[8*e,13.6*k,2.6,t,-.1,0,28.1],[6.4*e,9.4*k,1.5,t,-.5,0,29.9]]);
  if(o.s!==undefined)A(I,[[4.6,5,3.4,tone(o.s,.88),.2,0,30],[1,4.4,1.8,o.s,3.6*e,0,28.2]])}
/* a strip of cloth down his front that follows the belly and the chest: y its middle, w its width, u how far it stands out, from z0 up to z1 */
export const bar=(J,y,w,c,u=.1,z0=14.2,z1=29,gl=0)=>{for(const [a,b] of [[14,18.5],[18.3,22],[21.8,27.6],[27.4,29.4]]){const lo=Math.max(a,z0),hi=Math.min(b,z1);if(hi-lo>.3)J.A(J.I,[[.8,w,hi-lo,c,front(J,(lo+hi)/2)+u-.1,y,(lo+hi)/2,gl]])}};
/* a strap across his front from one side to the other, in short pieces that follow his shape */
export const band=(J,y0,z0,y1,z1,w,c,u=.2,gl=0)=>{const n=Math.ceil(Math.hypot(y1-y0,z1-z0)/1.3),a=Math.atan2(y1-y0,z0-z1);for(let q=0;q<n;q++){const t=(q+.5)/n,z=z0+(z1-z0)*t;J.A(J.I,[[.8,w,1.85,c,front(J,z)+u-.1,y0+(y1-y0)*t,z,gl,a]])}};
/* legs: thigh, knee, calf and foot. o.c the trousers, o.b the boot or shoe, o.sole, o.cuff, o.low how far under the knee the boot begins, o.k how thick, o.kn a knee pad, o.sh a plate on the shin */
export function legsM(J,o){const {M,A}=J,F=M.fig,k=(o.k||1)*(1+(F.k-1)*.5),q=o.low===undefined?4.1:o.low,b=o.b;for(const [l,n,f] of [[M.legL,F.knL,F.anL],[M.legR,F.knR,F.anR]]){
  A(l,[[5.9*k,5.4*k,4.4,o.c,0,0,-1.5],[5.5*k,5*k,3.6,o.c,.05,0,-4.6]]);A(n,[[5.2*k,4.8*k,3.4,o.c,.15,0,.1],[5*k,4.7*k,q-.2,o.c,-.15,0,-(q+.9)/2],[5.1*k,4.8*k,5.6-q,b,-.1,0,-(q+5.2)/2],[5.6*k,5.3*k,o.ch||.9,o.cuff===undefined?b:o.cuff,-.1,0,-q]]);
  if(o.kn!==undefined)A(n,[[1.4,4*k,3.4,o.kn,2.7*k,0,.3],[1.2,2.8*k,1,tone(o.kn,1.3),3.1*k,0,1.4]]);if(o.sh!==undefined)A(n,[[1.3,3.8*k,3.6,o.sh,2.4*k,0,-3],[1.4,.8,3.6,tone(o.sh,1.3),2.6*k,0,-3]]);
  A(f,[[4.4*k,4.2*k,2,b,0,0,.3],[7.3*k,4.7*k,2.2,b,1.25,0,-.4],[2.2*k,4.3*k,.7,tone(b,1.28),3.6*k,0,.75],[7.6*k,5*k,.8,o.sole===undefined?tone(b,.55):o.sole,1.25,0,-1.5]])}}
/* arms: shoulder, upper arm, elbow, forearm and hand. o.c the sleeve, o.u the shoulder, o.d the hem, o.f the forearm, o.t its trim, o.s the hand, o.k how thick, o.on: only one of them */
export function armsM(J,o){const {M,A}=J,k=(o.k||1)*(1+(M.fig.k-1)*.6);M.fig.fat=Math.max(M.fig.fat||0,2.8*k);for(const [a,e,s] of [[M.armL,M.elL,1],[M.armR,M.elR,-1]]){if(o.on&&o.on!==s)continue;A(a,[[5.6*k,5.1*k,3.8,o.u===undefined?o.c:o.u,0,0,-.5],[4.8*k,4.6*k,5,o.c,0,0,-3.5]]);if(o.d!==undefined)A(a,[[5.1*k,4.9*k,.8,o.d,0,0,-5.7]]);
  A(e,[[4.5*k,4.3*k,2.8,o.c,0,0,0],[4.6*k,4.4*k,4.6,o.f===undefined?o.c:o.f,0,0,-2.9]]);if(o.t!==undefined)A(e,[[4.9*k,4.7*k,.8,o.t,0,0,-.9],[4.9*k,4.7*k,.9,o.t,0,0,-4.9]]);A(e,[[3.7*k,3.4*k,2.9,o.s,.1,0,-6.7],[1.4,1.5,2,o.s,1.95*k,0,-6.2],[.5,3.1*k,.5,tone(o.s,.78),1.75*k,0,-7.2]])}}
/* the hips with a belt and its buckle */
export function hipsM(J,o){const {A,M}=J,F=M.fig,k=F.k;A(F.hips,[[7.7*k,10.4*k,3.8,o.c,0,0,-.7]]);if(o.b!==undefined)A(F.hips,[[8.2*k,10.7*k,2,o.b,0,0,1.2]]);if(o.k!==undefined)A(F.hips,[[.9,3.3,2.6,o.k,4.2*k,0,1.2],[1,1.6,1.1,o.kc===undefined?tone(o.b,.7):o.kc,4.35*k,0,1.2]])}
/* the women's helpers for clothes, a size up: every box of J wider and deeper by k */
export const wide=(J,k)=>{const O=Object.create(J);O.A=(pa,rows)=>J.A(pa,rows.map(([w,d,h,c,x,y,z,...r])=>[w*k,d*k,h,c,(x||0)*k,(y||0)*k,z,...r]));O.g=(pa,x,y,z,...r)=>J.g(pa,(x||0)*k,(y||0)*k,z,...r);return O};
export const coatM=(J,o)=>tails(wide(J,(o.w||1.17)*J.M.fig.k),o);
export const gownM=(J,o)=>J.robe({pa:J.M.fig.hips,z:o.z===undefined?.4:o.z,a:[9.4,12.6],b:[15.4,19.4],n:3,...o});
/* the turned edges of a coat on his chest, and its collar turned up round the neck. l the light side, d the dark */
export function lapels(J,c,d,o={}){const {A,I}=J,y=o.y||3,x=4.7*(1+(J.M.fig.k-1)*.6);for(const s of [1,-1])A(I,[[.9,2.5,7.4,c,x+.15,s*y,22.8,0,s*.16],[1,3,2.6,c,x+.05,s*(y+1.1),26.5,0,s*.3],[1,.6,9.6,d,x+.1,s*(y+1.55),22.6,0,s*.12],[.95,1.4,.6,d,x+.25,s*(y+1.5),25.2]])}
export function collar(J,c,l,o={}){const {A,I}=J,h=o.h||3.4;A(I,[[1.8,11.4,h,c,-5,0,29.4+h/2],[1.9,11.6,.8,l,-5,0,29.4+h]]);for(const s of [1,-1])A(I,[[7.6,1.7,h*.92,c,-1.4,s*5.9,29.2+h*.46,0,s*-.12],[7.8,1.8,.8,l,-1.4,s*(5.9+h*.1),29.2+h*.92,0,s*-.12],[1.7,3.4,h*.8,c,2.7,s*4.4,28.8+h*.4,0,s*.2]])}
/* round pieces in steps, one on the other: [from z, to z, depth, width, colour, x, y] */
export const stack=(J,pa,x,y,list,n=14)=>{for(const [a,b,d,w,c,u=0,v=0] of list)J.rod(pa,[[x+u,y+v,a,d,w,c],[x+u,y+v,b,d,w,c]],{n,far:8,k:.1})};
/* a shoulder plate in rounded steps with a trim: r half its width, c, l its light top, t the trim (g: it glows) */
export const pauldron=(J,a,s,o)=>{const r=o.r||4.6,y=s*(o.y===undefined?1:o.y),z=o.z||0,F=J.M.fig;F.fat=Math.max(F.fat||0,r);stack(J,a,0,y,[[z-3.6,z-2.5,r*2+.7,r*2+.4,o.t],[z-2.5,z+.6,r*2.02,r*1.96,o.c],[z+.6,z+2.6,r*1.7,r*1.66,o.c,0,-s*.3],[z+2.6,z+3.8,r*1.15,r*1.12,o.l,0,-s*.6]],12);if(o.p!==undefined)stack(J,a,0,y,[[z-5,z-3.5,r*1.7,r*1.7,o.p]],12)};
/* a horn, a tusk, a beak: a round bar through the points [x, y, z, thickness, colour] */
export const horn=(J,pa,pts,n=8)=>J.rod(pa,pts.map(([x,y,z,w,c,d])=>[x,y,z,d||w,w,c]),{n,far:6});
/* ears at the sides of the head. o.long: they end in a point */
export function ears(J,c,o={}){const {A,H}=J,d=tone(c,.78);for(const s of [1,-1]){if(o.long)A(H,[[3,1.4,4.4,c,-1,s*9.7,7.6],[2.4,1.2,3.4,c,-2,s*10.6,10.6,0,s*-.3,-.25],[1.5,1,2.6,c,-2.8,s*11.4,13,0,s*-.35,-.3],[1.2,.9,3.4,d,-.4,s*10.3,8]]);else A(H,[[2.8,1.5,4.4,c,-1,s*9.7,7.4],[2,1.3,1.4,c,-.7,s*9.6,4.8],[1.2,.8,2.6,d,-.5,s*10.3,7.4]])}}
/* ---- hats, round as on the cards ---- */
export function fedora(J,c,b){const {g,H,A}=J,h=g(H,-.8,0,13.7,0,.05,0),l=tone(c,1.16),d=tone(c,.72);stack(J,h,0,0,[[-.9,0,24.6,23.6,d,.3],[0,.9,26.4,25.2,c,.3],[.9,3.4,20.6,20,b],[3.4,7.2,20.2,19.4,c],[7.2,8.6,18.4,16.6,l,-.2],[8.6,9.3,14,11,c,-.6]],18);A(h,[[12,2.4,.7,d,-.4,0,9.2],[4,1,3.6,d,9.4,2.6,6.4,0,.2,-.2],[4,1,3.6,d,9.4,-2.6,6.4,0,-.2,-.2],[.8,2,2.6,tone(b,1.5),2,-10,2.2]])}
export function topHat(J,c,b,o={}){const {g,H,A}=J,h=g(H,-1,0,14,o.rx===undefined?.05:o.rx,-.03,0),l=tone(c,1.2),d=tone(c,.7),n=o.h||13;stack(J,h,0,0,[[-.8,0,24.4,24,d],[0,1,26.4,26,c],[1,4,20,19.4,b],[4,n-2,19.6,19,c],[n-2,n,20.6,20,c],[n,n+.7,18.6,18,l]],18);A(h,[[.7,1.4,n-6,l,9.2,4,n/2+1.4]]);if(o.k!==undefined)A(h,[[.8,3.4,3,o.k,10,0,2.5],[.9,1.8,1.4,b,10.1,0,2.5]])}
export function fireHat(J,c,o){const {g,H,A}=J,h=g(H,-1,0,12.6),l=tone(c,1.35),d=tone(c,.7);stack(J,h,0,0,[[-1,0,22.6,21.6,d],[0,1.1,25,23.6,c],[1.1,2.1,21.6,20.8,o.b],[2.1,5,21,20.2,c],[5,7.4,18.6,17.8,c],[7.4,9,14,13.4,l],[9,9.8,8,7.6,c]],18);
  // the long brim behind, the ribs over the dome and the shield in front
  A(h,[[9,16,1.2,c,-13,0,-.8,0,0,-.22],[9.2,16.4,.6,d,-13.1,0,-1.5,0,0,-.22]]);for(const a of [0,.85,-.85])horn(J,h,[-1.25,-.8,-.4,0,.4,.8,1.25].map(u=>[Math.sin(u)*10.6*Math.cos(a),Math.sin(u)*10.3*Math.sin(a),1.4+Math.cos(u)*8.6,1.1,l]),6);
  A(h,[[1.3,6.6,8,o.s,11,0,5,0,0,-.1],[1.4,5.2,6.4,o.k,11.2,0,5,0,0,-.1],[1.5,3,3.8,o.s,11.4,0,5,0,0,-.1],[2,3,1.4,o.k,10,0,9.6]])}
