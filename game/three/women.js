/* The women drawn anew (docs/FEMALE_REDRAW_PLAN.md, Z-250; June, the Ranger, first): a slim figure with hips, knees and elbows of its own, a hood
   pushed back from the face, a braid, and the way she moves. A look in heroes.js or villains.js calls woman(J) first and hangs its clothes on what it
   gives back. Drawing only: HIT in moves.js and VX_ATTACK in voxel.js still say when a blow lands, and an attack straightens her arms and legs, so
   the moves in moves.js look the same on her. Same axes as joined.js: x forward, y to the left of the picture when they face you, z up. */
import {Quaternion,Vector3,Matrix4,Euler} from '../vendor/three.module.js';
import {WXU,gustAt} from './weather.js';
/* half the width at the legs and the shoulders, and where the knee and the elbow are along the limb */
export const FIG={leg:2.9,knee:6.1,ankle:5,sole:1.9,arm:7.2,elbow:6.2,hand:7.2,hips:14.6};
const clamp=(v,a,b)=>v<a?a:v>b?b:v,lerp=(a,b,k)=>a+(b-a)*k,soft=k=>k<=0?0:k>=1?1:k*k*(3-2*k);
/* her joints. hdL and hdR: the arm's own frame as the forearm carries it, so a weapon hangs in it by the same numbers as in a straight arm */
export function woman(J){const {M,g,I}=J;M.clear(M.legL,M.legR,M.armL,M.armR);
  M.armL.position.y=FIG.arm;M.armR.position.y=-FIG.arm;M.legL.position.y=FIG.leg;M.legR.position.y=-FIG.leg;
  const hips=g(I,0,0,FIG.hips),knL=g(M.legL,0,0,-FIG.knee),knR=g(M.legR,0,0,-FIG.knee),anL=g(knL,0,0,-FIG.ankle),anR=g(knR,0,0,-FIG.ankle);M.elL=g(M.armL,0,0,-FIG.elbow);M.elR=g(M.armR,0,0,-FIG.elbow);M.hdL=g(M.elL,0,0,FIG.elbow);M.hdR=g(M.elR,0,0,FIG.elbow);
  return M.fig={hips,knL,knR,anL,anR,run:0,idle:0,touch:0,wx:0,wy:0,sh:[M.armR.position.clone(),M.armL.position.clone()]}}
/* slim legs: thigh, knee, calf, ankle and foot. o.top: how high the boot comes up the thigh (in from the hip); o.c the leg, o.b the boot, o.cuff, o.strap, o.sole.
   o.low: a boot below the knee, or a shoe: how far under the knee it begins (o.ch: the height of its cuff). o.on: only her left leg (1) or her right one (-1) */
export function slimLegs(J,o){const {M,A}=J,F=M.fig;for(const [l,k,f,s] of [[M.legL,F.knL,F.anL,1],[M.legR,F.knR,F.anR,-1]]){if(o.on&&o.on!==s)continue;const t=o.top||3.2;
  if(o.low){const q=o.low;A(l,[[4.9,4.5,4,o.c,0,0,-1.4],[4.7,4.3,3.6,o.c,.05,0,-4.6]]);A(k,[[4.4,4,3.4,o.c,.15,0,.1],[4.2,3.8,q-.3,o.c,-.2,0,-(q+.9)/2],[4.3,3.9,5.5-q,o.b,-.15,0,-(q+5.1)/2],[4.8,4.4,o.ch||.9,o.cuff,-.15,0,-q]]);if(o.strap!==undefined)A(k,[[4.5,4.1,.6,o.strap,-.15,0,-4.3]]);
    A(f,[[3.4,3.3,2,o.b,0,0,.2],[6.4,3.7,2.2,o.b,1.2,0,-.4],[6.7,3.9,.8,o.sole,1.2,0,-1.5]]);continue}
  A(l,[[4.9,4.5,t+.8,o.c,0,0,-t/2+.2],[4.7,4.3,6.4-t,o.b,.05,0,-(t+6.2)/2],[5.1,4.7,1.2,o.cuff,.05,0,-t]]);
  A(k,[[4.4,4,3.4,o.b,.15,0,.1],[4.2,3.8,4,o.b,-.2,0,-2.2],[3.5,3.3,3,o.b,-.1,0,-4.4],[3.9,3.7,.7,o.strap,-.1,0,-3.7],[1,2.6,2.4,o.cuff,2.2,0,.2]]);
  A(f,[[3.4,3.3,2,o.b,0,0,.2],[6.4,3.7,2.2,o.b,1.2,0,-.4],[6.7,3.9,.8,o.sole,1.2,0,-1.5]])}}
/* slim arms: shoulder, upper arm, elbow, forearm and hand. o.c the sleeve, o.u the shoulder if it is bare, o.d the sleeve's hem, o.f the forearm, o.t its trim, o.s the hand */
export function slimArms(J,o){const {M,A}=J;for(const [a,e,s] of [[M.armL,M.elL,1],[M.armR,M.elR,-1]]){if(o.on&&o.on!==s)continue;A(a,[[4.5,4,3.4,o.u===undefined?o.c:o.u,0,0,-.7],[3.7,3.5,5,o.c,0,0,-3.5],[3.95,3.75,.8,o.d,0,0,-5.7]]);
  A(e,[[3.4,3.2,2.8,o.c,0,0,0],[3.6,3.4,4.6,o.f,0,0,-2.9],[3.95,3.75,.8,o.t,0,0,-.9],[3.75,3.55,.8,o.t,0,0,-4.8],[2.9,2.6,2.8,o.s,.1,0,-6.6],[1.1,1.1,1.7,o.s,1.5,0,-6.1]])}}
/* A hood pushed back: plates round the back of the head like the staves of a barrel, a lit rim round the hair, a smaller ring where it draws in, and
   the tip that hangs behind. c, l the lit rim, d the dark side */
export function hoodBack(J,c,l,d){const {A,H}=J,R=11.7,Z=8.3;
  for(const s of [1,-1]){for(const a of [0,.4,.8,1.2]){if(!a&&s<0)continue;const y=s*Math.sin(a)*R,u=Math.cos(a)*R;
      A(H,[[10,6,2.3,c,-6.4,y,Z+u,0,-s*a],[1.9,6.1,2.7,l,-1,y*1.015,Z+u*1.015,0,-s*a],[5,5.4,2.6,c,-11.4,y*.89,Z-.5+u*.89,0,-s*a]])}
    A(H,[[10,2.3,14,c,-6.4,s*11.7,4.4],[1.9,2.7,14,l,-1,s*11.85,4.6],[4.6,2.6,10.4,c,-11.2,s*10.3,5],[.7,.8,8,d,-14,s*4.6,5.4],
      // it runs down to the collar under the jaw
      [5.2,2.4,6,c,-2.6,s*10.4,-2.4,0,s*.34,-.3],[1.7,2.5,6.4,l,.6,s*9.9,-2.6,0,s*.42,-.3]])}
  A(H,[[2.6,20.6,14,c,-11,0,6.4],[2.6,16.4,18.6,c,-11,0,8.2],[2.6,9.6,20.8,c,-11,0,8.4],[3.2,18,11.6,c,-12.3,0,6],[3,13,6.4,c,-12.2,0,13],[3.2,8,7,c,-14.1,0,10.6],[2.8,5.6,6,d,-14.9,0,6.4],[2.2,3.4,4,d,-15,0,2.6],[10,19.6,4,c,-5.2,0,-1.8],[8,16.4,2.6,d,-4.8,0,-4]])}
/* Her hair at the sides of the head, in locks from the crown down behind the cheek, over the flat side of the drawn head. c, d the shade, hi the light */
export function sideHair(J,c,d,hi){const {A,H}=J;for(const s of [1,-1])A(H,[[3.6,1.6,13,c,6,s*10.2,7.2,0,s*.12,.1],[3.6,1.7,14.6,d,3.1,s*10.4,6.8,0,s*.11,.05],[3.4,1.8,14,c,.6,s*10.5,7,0,s*.1],[1.5,1.5,9,hi,4.7,s*10.7,8.4,0,s*.12,.1],[1.5,1.5,8,hi,1.8,s*10.9,9,0,s*.11,.05],[2.6,1.5,6,d,7,s*10.2,2.2,0,s*.02,-.1]])}
/* A short pleated skirt that hangs from the hips and opens towards the hem; its front lifts with the leg that goes forward, its back with the one
   that goes back. c, e the pleats, d their shade */
export function skirt(J,o){const {M,A,g,live}=J,F=M.fig,n=o.len||6.4,f=o.flare||.17,z=-1.2,fr=g(F.hips,4.7,0,z),bk=g(F.hips,-4.3,0,z),e=o.hem;if(e!==undefined){for(const q of [fr,bk])for(let k=-1;k<=1;k++)A(q,[[1.5,4.1,.9,e,0,k*4,-n+.3,0,k*.1]]);for(const s of [1,-1])for(const k of [1,-1])A(F.hips,[[4.1,1.5,.9,e,k*2.15,s*7.35,z-n+.35,0,s*f,-k*.06]])}A(F.hips,[[8,11,n-1.6,o.d,0,0,z-n/2+1]]);
  for(const [q,s] of [[fr,1],[bk,-1]]){for(let k=-1;k<=1;k++)A(q,[[1.3,4,n,k?o.c:o.e||o.c,0,k*3.85,-n/2,0,k*.1]]);for(const k of [1,-1])A(q,[[3,3,n-.3,o.d,-s*.8,k*5.4,-n/2,0,k*f*.7]])}
  for(const s of [1,-1])for(const k of [1,-1])A(F.hips,[[4,1.3,n,k>0?o.c:o.e||o.c,k*2.1,s*6.3,z-n/2,0,s*f,-k*.06]]);
  live.push(()=>{const p=M.body.rotation.y*.3,l=M.legL.rotation.y,q=M.legR.rotation.y;fr.rotation.y=Math.min(-f,Math.min(l,q)*.8)-p*.2;bk.rotation.y=Math.max(f*.5,Math.max(l,q)*.55+(M.flow||0)*.1)})}
/* A braid from beside the neck down over the front of the shoulder: lobes left and right in turn, a tie and the loose end. It swings with the walk and
   the turns (M.flow, M.swS) and with the wind where she stands. o: x, y, z where it leaves the hair, n links, c l d its colours, tie, dr: how much it drifts away from her. In a light body every second link is one
   piece with the link above it */
export function braid(J,o){const {M,g,A,H,live}=J,n=o.n||5,L=o.l||2.55,sd=o.y>0?1:-1,ch=[],dr=i=>o.dr?sd*o.dr*[.9,.5,.7,1.1,1,.6][Math.min(i,5)]:0,add=(q,i)=>{if(J.light&&i%2){J.fix(q).rotation.set(sd*.015+dr(i),-.015,0);ch.push(null)}else ch.push(q)};let q=g(H,o.x,o.y,o.z);
  for(let i=0;i<n;i++){const k=1-i*.07,s=i%2?1:-1;A(q,[[3.3*k,2.9*k,3.2,i%2?o.c:o.hi,.1,s*.75*k,-L/2,0,s*.6],[3*k,2.4*k,2.8,o.d,-.25,s*-.85*k,-L/2-.6,0,s*-.6]]);add(q,i);q=g(q,0,0,-L)}
  A(q,[[2.5,2.3,1.1,o.tie,0,0,-.5],[2.4,2.2,2.6,o.c,0,0,-2],[1.6,1.5,2,o.d,.1,0,-3.7]]);add(q,n);
  live.push((h,t)=>{const F=M.fig,f=M.flow||0,sw=M.swS||0,st=Math.sin(M.stepPh||0)*(M.wk||0);ch.forEach((c,i)=>{if(!c)return;const k=i/n;
    c.rotation.y=(i?-.015:.1)+f*(i?.13:.34)-F.wx*(i?.12:.2)+Math.sin(t*2.1-i*.7)*(.012+.03*f)+F.touch*(i===1?-.1:0);
    c.rotation.x=sd*(i?.015:-.17)+sd*f*(i?.03:.24)+F.wy*(i?.12:.2)-sw*(i?.07:.2)-st*(i?.045:.05)+Math.sin(t*1.3-i*.6)*(o.dr?.07:.016)*(1+k)+dr(i)})});return ch}
/* Her bow, drawn anew (owner, 2026-12-23: "looks like sausage"): one piece of wood that thins out as it bends back to its silver tips, a leather-wrapped
   grip that fills her fist, and the string well behind her hand. b: the grip it hangs in, its middle in her fist; o: w the wood, d the dark bindings, l, ll the
   leather, s the silver. The left hand holds the wood (armR: the left of the picture from behind her), the right hand pulls the string. F.pull (0 to 1) bends the
   bow as she draws, F.aim turns it square to the arrow (F.dir), and F.string runs the string from tip to tip, or to her fingers with the arrow on it.
   BOW: deep how far the wood bends back, nock where the string is tied, tip its end, draw how far back she pulls, rest where the arrow lies on her fist
   (to the string hand's side, up). graceLimbs moves the hand and the arrow, fpHold does in first person */
const BP=new Quaternion(),BQ=new Quaternion(),BR=new Quaternion(),BV=new Vector3();
export const BOW={deep:3.5,draw:10.8,nock:14.7,tip:16.6,x:z=>-BOW.deep*Math.pow(Math.max(0,Math.abs(z)-2.2)/12.5,1.8),get string(){return BOW.x(BOW.nock)-.45},rest:[1.3,1.8]};
/* the wood, ring by ring (rodOf in joined.js), from the lower tip to the upper. few: fewer rings, for phones */
export function bowRings(o,few){const X=BOW.x,up=[],ring=(z,t,w,c,dx=0)=>up.push([X(z)+dx,0,z,t,w,c]);
  // from the grip up; the lower half is its mirror
  for(let i=0;i<4;i++){const c=i%2?o.ll:o.l;ring(i*.66,1.95,2.05,c);ring(i*.66+.5,1.95,2.05,c);ring(i*.66+.5,1.75,1.85,o.l);ring((i+1)*.66,1.75,1.85,o.l)}ring(2.64,1.4,1.55,o.w);
  for(const z of few?[4,7,10]:[3.2,4,5.2,6.7,8.3,9.9,11.4])ring(z,1.42-.04*(z-2.6),1.62-.05*(z-2.6),o.w);
  for(const [z,k,c] of [[12.4,0,o.w],[12.4,.22,o.d],[13.5,.2,o.d],[13.5,0,o.w],[14.2,0,o.w],[14.2,.2,o.s],[15.1,.05,o.s]])ring(z,1+k,1.1+k,c);ring(15.9,.62,.7,o.s,.35);ring(BOW.tip,.12,.14,o.s,1.15);
  return[...up.slice(1).reverse().map(([x,y,z,t,w,c])=>[x,y,-z,t,w,c]),...up]}
/* an arrow, its nock at 0 and its point forward: the shaft and two feathers (boxes w, d, h, colour, x, y, z), then the head in rings */
export const ARROW=[[[16.6,.6,.6,0xd8c8a0,8.3,0,0],[3,1.7,.24,0xf4eedd,1.9,0,0],[3,.24,1.7,0xe6dcc0,1.9,0,0]],[[16.4,0,0,.8,.8,0x9aa2ac],[17,0,0,.7,1.9,0xcfd6de],[18,0,0,.55,1.5,0xe4e9ee],[20,0,0,.06,.06,0xffffff]]];
/* v, a point of top, as o has it (o hangs somewhere on top) */
export const into=(o,v,top)=>{if(!o||o===top)return v;into(o.parent,v,top);return v.sub(o.position).applyQuaternion(BI.copy(o.quaternion).invert()).divide(o.scale)};const BI=new Quaternion();
/* the owner's Longbow (weapons.js) in its place: G.userData.long. It is taller, so it leans forward as far as it must to keep its lower end off the ground */
const CLEARS=1.2;
export function bowOf(J,b,o){const {M,A,g,I,at,live,rod}=J,F=M.fig,cord=g(b,0,0,0),two=J.ropes(2,0xe8e0d0),P=J.v3(0,0,0),K=J.v3(0,0,0),tx=BOW.string,tz=BOW.nock;rod(b,bowRings(o,J.light));
  A(cord,[[.34,.34,tz*2,0xe8e0d0,tx,0,0],[.5,.5,2.6,o.l,tx,0,0]]);cord.userData.string=1;two.m.visible=false;
  F.arrow=g(I,0,0,0);A(F.arrow,ARROW[0]);rod(F.arrow,ARROW[1],{n:6});F.arrow.visible=false;F.pull=F.aim=0;F.bow=b;b.userData.bow=2.6;/* the wood leaves the grip here (levels.js) */F.dir=J.v3(1,0,0);
  live.push(F.string=h=>{const lb=b.userData.long,on=F.arrow.visible&&b.visible;if(F.aim>0){BP.identity();for(let q=b.parent;q&&q!==I;q=q.parent)BP.premultiply(q.quaternion);BQ.copy(BP).multiply(b.quaternion);BV.set(1,0,0).applyQuaternion(BQ);BQ.premultiply(BR.setFromUnitVectors(BV,F.dir)).premultiply(BP.invert());b.quaternion.slerp(BQ,F.aim)}
    if(lb&&h&&!h.fp&&F.aim<1&&!h.dead&&!(h.dash>=0)&&!(h.getup<1))b.quaternion.multiply(BQ.setFromAxisAngle(BV.set(0,1,0),(1-F.aim)*Math.acos(clamp((at(b,0,0,0,P).z-CLEARS)/lb.tip,.6,1))));F.arrow.visible=on;cord.visible=!on;two.m.visible=on&&!lb;b.scale.set(1+.42*F.pull,1,1-.05*F.pull);if(lb)lb.pull(on?into(b,P.copy(F.arrow.position),I):null,b.scale.x);else if(on){const e=F.arrow.position;at(I,e.x,e.y,e.z,K);for(const i of [0,1])two.set(i,at(b,tx,0,i?-tz:tz,P),K,.34)}})}
/* ---- parts the other women share (Z-250, owner 2026-12-23: "their design in voxel"). Colours: c the cloth, d its shade, l its light ---- */
export const tone=(h,k)=>[16,8,0].reduce((v,b)=>v|Math.max(0,Math.min(255,Math.round(k>1?(h>>b&255)+(255-(h>>b&255))*(k-1):(h>>b&255)*k)))<<b,0);
/* the upper body with a waist and a bust: o.t the shoulders, o.s skin (o.v: how much shows at the neck, 0 none) */
export function bust(J,o){const {A,I}=J,c=o.c,t=o.t===undefined?c:o.t;A(I,[[6.2,8.2,8.4,c,0,0,18.4],[6.9,9.3,6.4,c,.1,0,21.6],[7.5,10.4,5,c,.25,0,23.6],[3,8.8,4.4,c,3.1,0,23.3],[6.8,11.4,3.4,t,-.1,0,27.1]]);
  if(o.s!==undefined){A(I,[[3.5,3.5,3.4,tone(o.s,.89),0,0,29.6]]);if(o.v!==0)A(I,[[1,3.2,1.7,o.s,3.2,0,27.4]])}}
/* the hips, with a belt and its buckle */
export function hipsOf(J,o){const {A,M}=J;A(M.fig.hips,[[7.5,10.3,3.6,o.c,0,0,-.6]]);if(o.b!==undefined)A(M.fig.hips,[[7.7,9.9,1.9,o.b,0,0,1.3]]);if(o.k!==undefined)A(M.fig.hips,[[.9,2.9,2.4,o.k,3.9,0,1.3],[1,1.3,1,o.kc===undefined?o.b:o.kc,4.05,0,1.3]])}
/* a coat below the waist: two front panels that stand open (o.o: half the gap), each following its leg, the sides and the back. o.e the front edges, o.h the hem, o.len, o.f flare;
   o.tc: a tailcoat, cut away in front with two long tails behind */
export function tails(J,o){const {M,A,g,live}=J,F=M.fig,n=o.len||10,f=o.f||.13,z=-.6,ga=o.o||1.4,c=o.c,d=o.d,y1=6.1,w=y1-ga,hem=(q,w0,d0,x,y,rx)=>{if(o.h!==undefined)A(q,[[w0+.2,d0+.2,.9,o.h,x,y,-n+.2,0,rx]])};
  if(o.tc){const q=g(F.hips,-3.6,0,z+1);for(const s of [1,-1]){A(q,[[1.7,4.9,n,c,0,s*2.75,-n/2,0,s*.035],[1.8,.7,n*.96,d,0,s*4.9,-n*.48,0,s*.035],[1.5,4,1.6,c,.05,s*2.6,-n-.4,0,s*.16]]);A(F.hips,[[4.4,1.6,n*.5,c,-2.2,s*5.4,z+1-n*.25,0,s*.1],[2.6,1.5,n*.26,c,1,s*5.3,z+1-n*.13,0,s*.08]]);if(o.e!==undefined)A(q,[[.5,4.3,n-.6,o.e,.95,s*2.75,-n/2+.2,0,s*.035]])}
    live.push((h,t)=>{const l=M.legL.rotation.y,r=M.legR.rotation.y;q.rotation.y=Math.max(.1,Math.max(l,r)*.5+(M.flow||0)*.42)+Math.sin(t*1.8)*.02;q.rotation.x=-(M.swS||0)*.25});return[null,null,q]}
  const fr=[1,-1].map(s=>{const q=g(F.hips,3.5,0,z);A(q,[[1.8,w,n,c,0,s*(ga+w/2),-n/2,0,s*.05],[1.9,.7,n,o.e===undefined?d:o.e,.05,s*(ga+.2),-n/2,0,s*.05]]);hem(q,1.8,w,0,s*(ga+w/2+n*.02),s*.05);return q});
  for(const s of [1,-1])A(F.hips,[[8.2,1.7,n,c,-.2,s*6,z-n/2,0,s*f],[.8,1.8,n*.92,d,1.6,s*6.1,z-n*.46,0,s*f],[.8,1.8,n*.92,d,-2.2,s*6.1,z-n*.46,0,s*f]]),o.h!==undefined&&A(F.hips,[[8.4,1.9,.9,o.h,-.2,s*(6+Math.sin(f)*n/2),z-n+.2,0,s*f]]);
  const bk=g(F.hips,-3.7,0,z);A(bk,[[1.8,11.8,n,c,0,0,-n/2],[2,.8,n*.94,d,-.05,2.8,-n*.47],[2,.8,n*.94,d,-.05,-2.8,-n*.47],[2,.7,n*.7,d,-.1,0,-n*.62]]);hem(bk,1.8,11.8,0,0,0);
  live.push((h,t)=>{const p=M.body.rotation.y*.3,l=M.legL.rotation.y,q=M.legR.rotation.y,w0=Math.sin(t*1.7)*.015;fr[0].rotation.y=Math.min(-f*.7,l*.72)-p*.2+w0;fr[1].rotation.y=Math.min(-f*.7,q*.72)-p*.2+w0;bk.rotation.y=Math.max(f,Math.max(l,q)*.5+(M.flow||0)*.24)+w0});return[fr[0],fr[1],bk]}
/* a robe or a gown from the waist down: J.robe hung from her hips */
export const gown=(J,o)=>J.robe({pa:J.M.fig.hips,z:o.z===undefined?.4:o.z,a:[8.2,11],b:[14,17.6],n:3,...o});
/* the wide end of a sleeve on each forearm: o.w its width, o.e the edge, o.in what is dark inside */
export function bells(J,o){const {A,M}=J,w=o.w||6.4;for(const e of o.one?[o.one]:[M.elL,M.elR])A(e,[[w*.7,w*.7,2.4,o.c,0,0,-1.7],[w*.87,w*.87,2.2,o.c,0,0,-3.4],[w,w,1.8,o.c,0,0,-4.9],[w+.3,w+.3,.8,o.e===undefined?o.c:o.e,0,0,-5.8,o.g],[w-1.2,w-1.2,.5,o.in===undefined?0x0c0a10:o.in,0,0,-6.2]])}
/* Loose hair in joints, from the head: each [x, y, z, [[depth, width, length] ...], q], every joint a bundle of strands side by side whose ends are uneven. It hangs, or with
   q.up it rises. q.rx, ry: how the lock leaves the head, q.cx, cy: how each joint bends on (a number, or one for each joint after the first), q.t: how many joints at its end have
   the second colour (o.t, th, td; o.tg: it glows), q.v: how many at its end are see-through, q.m how much it moves, q.w how fast. o.c the hair, o.d its shade, o.hi its light.
   Every second joint of a long lock (in a light body, of any lock) keeps its bend but is one piece with the joint above it: a body is drawn in 50 pieces at most */
export function locks(J,list,o){const {M,A,g,H,live}=J,F=M.fig;list.forEach(([x,y,z,seg,q={}],e0)=>{const u=q.up?-1:1,n=seg.length,ch=[],s=y<0?-1:1,m=q.m===undefined?1:q.m,v=q.w||1,one=i=>i%2===1&&(n>2||J.light),of=(a,i)=>a===undefined?0:a.length?a[i-1]||0:a;let p=g(q.pa||H,x,y,z);
    seg.forEach(([w,d,l],i)=>{const e=q.t&&i>=n-q.t,P=e?[o.t,o.th===undefined?o.t:o.th,o.td===undefined?o.t:o.td]:[o.c,o.hi,o.d],G=e&&o.tg?1:0,N=Math.max(2,Math.min(7,Math.round(d/1.2))),last=i===n-1,b=d/N,see=q.v&&i>=n-q.v;
      for(let k=0;k<N;k++){const r=(k*7+e0*3+i)%4,L=last?l*(.62+.38*((k*5+e0)%3)/2):l+.5+r*.22,c=P[N<3?k*2:[2,0,1,0,2,0,1][(k+e0)%7]],W=w*(1-.13*((k+e0)%3)),Y=s*(k-(N-1)/2)*b;const D=Math.min(b+.24,1.38),X=(k%2?.1:-.08)*w;if(see)J.veil(p,W,D,L,c,X,Y,-u*L/2);else if(w>3)A(p,[[W*.54,D,L,c,X+W*.24,Y,-u*L/2,G],[W*.54,D,L*(last?.8:1),P[(k+e0+1)%3],X-W*.24,Y,-u*L*(last?.4:.5),G]]);else A(p,[[W,D,L,c,X,Y,-u*L/2,G]])}
      if(!see&&d<5)A(p,[[w*.34,.6,l*.9,P[2],-w*.12,s*(d/2+.05),-u*l*.48,G]]);if(one(i)){J.fix(p).rotation.set(of(q.cx,i),of(q.cy,i),0);ch.push(null)}else ch.push(p);if(i<n-1)p=g(p,0,0,-u*l)});
    live.push((h,t)=>{const f=M.flow||0,sw=M.swS||0;ch.forEach((b,i)=>{if(!b)return;const e=one(i+1)&&i<n-1?.05:0;b.rotation.y=(i?of(q.cy,i):q.ry||0)+u*m*(f*((i?.1:.26)+e)-F.wx*((i?.1:.14)+e))+Math.sin(t*2*v-i*.8+x+y)*(q.up?.07:.014+.03*f)*m;b.rotation.x=(i?of(q.cx,i):q.rx||0)+u*m*(F.wy*((i?.1:.14)+e)-sw*((i?.07:.16)+e*.7))+Math.sin(t*1.5*v-i*.7+y)*(q.up?.06:.014)*m})})})}
/* A hood that is up: its rim (l) stands round her face and hair at o.f in front, with a thin line of light along it (o.g its colour). Behind that it closes like a
   dome, ring by ring, to a soft peak that falls back, and gathers to the nape, so the shoulders show from behind and from above (a barrel until 2026-12-24) */
export function hoodUp(J,c,l,d,o={}){const {A,H}=J,R=12.3,Z=8.4,f=o.f===undefined?5:o.f,L=f+5,m=f-L/2,G=o.g,B=x=>R*Math.pow(1-Math.pow(clamp((-2-x)/13,0,.995),2.3),1/2.3);
  for(const s of [1,-1]){for(const a of [0,.42,.84,1.26]){if(!a&&s<0)continue;const y=s*Math.sin(a)*R,u=Math.cos(a)*R*1.02;A(H,[[L,6.4,2,c,m,y,Z+u,0,-s*a],[1.7,6.5,2.5,l,f,y*1.01,Z+u*1.01,0,-s*a]]);if(G!==undefined)A(H,[[.6,6.3,.7,G,f+.8,y*.955,Z+u*.955,1,-s*a]])}
    A(H,[[L,2,14.6,c,m,s*12.2,3.6],[1.7,2.5,15,l,f,s*12.35,3.8],[L-1,2.2,5.4,c,m-.4,s*10.6,-4.8,0,s*.55],[1.7,2.6,5.8,l,f-.4,s*10.5,-5,0,s*.55]]);if(G!==undefined)A(H,[[.6,.7,14.8,G,f+.8,s*11.4,3.8,1],[.6,.7,5.4,G,f+.5,s*9.7,-4.7,1,s*.55]])}
  [[-2.6,3.4],[-5.4,3.6],[-8,3.4],[-10.3,3.5],[-12.2,3.8],[-13.7,3.9]].forEach(([x,w])=>{const r=B(x),q=-Math.atan((B(x+1)-B(x-1))/2)*.94;for(let n=-5;n<=5;n++){const a=n*.42;A(H,[[w,r*.43+1.2,1.9,c,x,-Math.sin(a)*r,Z+Math.cos(a)*r*1.02,0,a,q]])}});
  // the end of the dome with its peak; and the cloth from there down to the nape, narrower and narrower, with a hem
  A(H,[[2,10.4,10.4,c,-14,0,Z],[2,10.4,10.4,c,-13.9,0,Z,0,.785],[4,6.4,4.6,c,-14.4,0,Z+3,0,0,-.5],[3.4,3.4,2.8,c,-16.2,0,Z+1,0,0,-.75]]);
  for(const s of [1,-1])A(H,[[7.4,2,9,c,-5.4,s*10.9,-.4,0,s*.16,0,s*.18],[7,2.1,4.4,c,-5.4,s*9.4,-4.8,0,s*.5,0,s*.2],[5,2,7.4,c,-10.4,s*6.8,-.4,0,s*.1,.12,s*.95],[4.4,2,4,c,-9.6,s*6,-4.8,0,s*.1,.3,s*.95],[4.6,2.3,.9,l,-9.2,s*5.8,-6.7,0,0,.3,s*.95]]);
  A(H,[[2.4,9.4,8,c,-12,0,-.2,0,0,.14],[2.4,8.6,4,c,-10.8,0,-4.8,0,0,.34],[2.6,8.8,.9,l,-10.4,0,-6.7,0,0,.34],[.6,.8,9,d,-13.2,0,.2,0,0,.14],[7,13,3,c,-5.4,0,-5]])}
/* a hood lowered round the neck: a thick ring that rises behind, its edge l */
export function hoodDown(J,c,l,d){const {A,I}=J;A(I,[[4.4,13.4,4.4,c,-5.6,0,28.8],[3,11.4,3.6,c,-7.6,0,26.6],[2.4,7.6,3.2,d,-8.8,0,24.2],[1.6,9.4,1.2,l,-4.6,0,31.2]]);
  for(const s of [1,-1])A(I,[[9,3.4,3.8,c,-.6,s*6,28.6,0,s*-.22],[8.6,1.1,1.1,l,-.8,s*4.9,30.6,0,s*-.22],[2.6,5.4,3.4,c,4,s*3.2,27.4,0,s*.42],[2.7,5.6,.9,l,4.2,s*2.6,29,0,s*.42]])}
/* a strip of cloth down her front that follows the waist, the bust and the chest: y its middle, w its width, u how far it stands out, from z0 up to z1 */
export const strip=(J,y,w,c,u=0,z0=14.2,z1=28.8,gl=0)=>{for(const [x,a,b] of [[3.1,14.2,20.2],[3.6,20,21.8],[4.6,21.4,25.6],[3.35,25.4,28.8]]){const lo=Math.max(a,z0),hi=Math.min(b,z1);if(hi-lo>.3)J.A(J.I,[[.7,w,hi-lo,c,x+u,y,(lo+hi)/2,gl]])}};
/* a strap laid over her front from one side to the other, in short pieces that follow her shape */
export const sash=(J,y0,z0,y1,z1,w,c,u=.15)=>{const n=Math.ceil(Math.hypot(y1-y0,z1-z0)/1.2),a=Math.atan2(y1-y0,z0-z1);for(let k=0;k<n;k++){const t=(k+.5)/n,z=lerp(z0,z1,t),y=lerp(y0,y1,t);J.A(J.I,[[.8,w,1.7,c,(z<20?3.1:z<21.6?3.6:z<25.6?Math.abs(y)>4.2?4:4.6:3.35)+u,y,z,0,a]])}};
/* torn cloth in strips round her: rx, ry half its depth and width, z where it hangs from, l the longest strip, n how many, f how far it stands out, s another draw */
export const ragged=(J,pa,o)=>{const n=o.n||16,f=o.f||.12;for(let k=0;k<n;k++){const a=(k+.5)/n*Math.PI*2,l=o.l*(.4+.6*J.rnd(k*3.7+(o.s||1)));J.A(pa,[[1.1,Math.hypot(o.rx*Math.sin(a),o.ry*Math.cos(a))*Math.PI*2/n*1.12,l,k%3?o.c:o.d,Math.cos(a)*(o.rx+f*l/2),Math.sin(a)*(o.ry+f*l/2),o.z-l/2,0,Math.sin(a)*f,-Math.cos(a)*f,Math.atan2(Math.sin(a)/o.ry,Math.cos(a)/o.rx)]])}};
/* the cuffs of a sleeve, z under the elbow */
export const cuffs=(J,c,z=-5,h=1.3,k=1)=>{for(const e of [J.M.elL,J.M.elR])J.A(e,[[4.1*k,3.9*k,h,c,0,0,z]])};
/* a cloak over the shoulders, drawn together at the neck: c, l its edge, k the clasp, kl the light on it (kg: it glows) */
export function shawl(J,o){const {A,I}=J;A(I,[[8.8,11.4,2,o.c,-.8,0,28.7],[7,8.6,1.6,o.l,-.8,0,30]]);for(const s of [1,-1])A(I,[[7.4,3.4,2.6,o.c,-1.2,s*6.3,27.7,0,s*-.3],[2,5,2.2,o.c,3.7,s*2.9,28,0,s*.3],[2.1,4.6,.7,o.l,3.9,s*2.7,29.2,0,s*.3]]);
  if(o.k!==undefined)A(I,[[1.1,2.1,2.1,o.k,5,0,27.6,o.kg],[1.2,.9,.9,o.kl===undefined?0xffffff:o.kl,5.15,0,27.6,o.kg]])}
/* a bar from one point to another: a horn, a branch, a spine */
export const beam=(J,pa,a,b,w,c,g)=>{const x=b[0]-a[0],y=b[1]-a[1],z=b[2]-a[2],l=Math.hypot(x,y,z);J.A(pa,[[w,w,l+w*.5,c,(a[0]+b[0])/2,(a[1]+b[1])/2,(a[2]+b[2])/2,g||0,Math.atan2(-y,z),Math.asin(x/l)]])};
/* leaves: small slanted plates [x, y, z, how it leans, size, colour] */
export const leaves=(J,pa,list)=>{for(const [x,y,z,a,k,c] of list)J.A(pa,[[.8*k,2.4*k,3.4*k,c,x,y,z,0,a,.2],[1*k,.5*k,2.8*k,tone(c,1.25),x+.1,y,z,0,a,.2]])};
/* ---- the way she moves, over the shared poses (poseAnim in voxel.js) and her own walk (GAITS) ---- */
const X=new Vector3(),Y=new Vector3(),Z=new Vector3(),U=new Vector3(),T=new Vector3(),D=new Vector3(),TO=new Vector3(),MX=new Matrix4(),Q=new Quaternion();
/* the hand to a point (in the upper body's frame) with the elbow towards the pole (px, py, pz): turns the arm by k, returns how far the elbow bends */
export function reachTo(a,to,px,py,pz,k){const u=FIG.elbow,v=FIG.hand;D.copy(to).sub(a.position);const L=clamp(D.length(),Math.abs(u-v)+.6,u+v-.05);D.normalize();
  const A=Math.acos(clamp((u*u+L*L-v*v)/(2*u*L),-1,1)),B=Math.PI-Math.acos(clamp((u*u+v*v-L*L)/(2*u*v),-1,1));
  // the upper arm: from the straight line to the hand, turned by A towards the pole
  T.set(px,py,pz);T.addScaledVector(D,-T.dot(D)).normalize();U.copy(D).multiplyScalar(Math.cos(A)).addScaledVector(T,Math.sin(A));
  // the forearm bends in the plane of the two
  Z.copy(U).negate();X.copy(D).multiplyScalar(L).addScaledVector(U,-u).divideScalar(v);X.addScaledVector(U,-X.dot(U)).normalize();Y.crossVectors(Z,X);MX.makeBasis(X,Y,Z);Q.setFromRotationMatrix(MX);a.quaternion.slerp(Q,k);return B}
/* First person: her forearms come up into the picture from below, with bracer and hand in sight, while nothing else moves them; what she holds stays
   turned as in a straight arm (W). R, L: where the shoulder (s) goes from its place and where the hand (h) is held, in the upper body's frame */
const FPW={R:{s:[18,-.8,-2],h:[29,-4,30.5]},L:{s:[17,.8,-2.5],h:[27.5,4.4,29.6]}},WQ=new Quaternion(),PV=new Vector3();
export function fpLady(M,a,el,hd,o,W,k){const s=a===M.armR?-1:1;if(M.fig.man)a.position.y=s*Math.min(s*a.position.y,10);/* the widest shoulders come in, or their hands do not meet */a.position.x+=o.s[0];a.position.y+=o.s[1];a.position.z+=o.s[2];WQ.copy(a.quaternion).slerp(W,k);
  el.rotation.y=-reachTo(a,TO.set(...o.h),-.3,s,-.9,k)*k;hd.quaternion.copy(a.quaternion).multiply(el.quaternion).invert().multiply(WQ);hd.position.set(0,0,-FIG.hand).sub(PV.set(0,0,-FIG.elbow-FIG.hand).applyQuaternion(hd.quaternion));M.fig.fp=1}
/* and her bow: at rest it stands beside her wrist (rest). As she draws it the bow arm goes out to the middle (R), the other hand takes the string (on),
   brings it back past the lens with the arrow (back) and flies open as the arrow leaves (go). The shared pose turns her side on, which would put her upper arm in front of her eyes */
const FPB={R:{s:[20.5,.7,-2.2],h:[31.5,-1.4,30.2]},rest:{s:[18,-4,-2],h:[29,-4,30.5]},on:{s:[20.5,-1.2,-2.3],h:[27.7,.6,31.4]},back:{s:[14.5,.4,-3.4],h:[21.8,1.7,30.6]},go:{s:[10,4,-3.8],h:[16,8,29.5]}},
  FPD=new Quaternion().setFromEuler(new Euler(.3,-1.5,0)),OR={s:[0,0,0],h:[0,0,0]},OL={s:[0,0,0],h:[0,0,0]},mixO=(o,a,b,k)=>{for(let i=0;i<3;i++){o.s[i]=lerp(a.s[i],b.s[i],k);o.h[i]=lerp(a.h[i],b.h[i],k)}return o};
/* which way the bow points in first person, at rest and drawn: the wood in her fist, the string free on the inner side of her wrist */
export const FPG=[new Quaternion().setFromEuler(new Euler(.58,-.12,-.85,'ZYX')),new Quaternion().setFromEuler(new Euler(.28,-.14,-.18,'ZYX'))];
export const bowAct=h=>h.mk==='bow'&&(h.act==='wind'||h.act==='hold'||h.act==='hit');export const drawn=h=>h.act==='wind'?soft((h.u||0)*1.25):h.act==='hold'?soft(.55+.45*Math.min(1,(h.u||0)*1.6)):1;
/* the bow in her hand: her own, or the watcher's (bow.js) */
const bowIn=M=>M.fig.bow||(M.wpnG&&M.wpnG.userData.spare?M.wpnG:null);
export const fpBow=(M,h)=>!!(bowIn(M)&&bowAct(h));
export function fpHold(M,k,WR,WL,h){const F=M.fig,B=bowIn(M),m=h.mk==='bow'&&B?soft((M.mv||0)*1.2):0,on=bowAct(h),go=h.act==='hit'?clamp(((h.u||0)-.04)/.1,0,1):on?0:1;
  // her eyes stay where they are while she braces for the shot, so her arms do too (up)
  const up=-(M.body.position.z+M.inner.position.z)*m;M.inner.rotation.z*=1-m;k=lerp(k,1,m);mixO(OR,B?FPB.rest:FPW.R,FPB.R,m);mixO(OL,FPB.on,FPB.back,drawn(h));mixO(OL,OL,FPB.go,go);mixO(OL,FPW.L,OL,m);for(const o of [OR,OL]){o.s[2]+=up;o.h[2]+=up}M.armR.position.lerp(F.sh[0],m);M.armL.position.lerp(F.sh[1],m);
  WR.slerp(FPD,m);if(B){F.aim=0;B.quaternion.copy(WR).invert().multiply(Q.copy(FPG[0]).slerp(FPG[1],m))}fpLady(M,M.armR,M.elR,M.hdR,OR,WR,k);fpLady(M,M.armL,M.elL,M.hdL,OL,WL,k);
  if(F.arrow&&on&&go<=0&&m>.5){F.arrow.visible=true;F.arrow.position.set(...OL.h);D.set(OR.h[0],OR.h[1]+BOW.rest[0],OR.h[2]+BOW.rest[1]).sub(F.arrow.position).normalize();F.arrow.quaternion.setFromUnitVectors(X.set(1,0,0),D);F.pull=drawn(h)*m;F.string()}}
/* before the attack's pose: hips over the standing foot, shoulders the other way, arms close, slow breath, now and then a hand to her braid */
/* t0: the clock itself (t stands still for whoever asked for less motion; the slow shift of weight stays, as for everyone) */
export function grace(M,h,t,t0,dt,posed,down){const F=M.fig,e=k=>posed?1:1-Math.exp(-dt*k),ph=M.stepPh=h.ph!==undefined?h.ph:(h.walk||0)/4*Math.PI*2,c=Math.cos(ph),s=Math.sin(ph),still=h.still?0:1,p0=(M.phase||0)*5;
  F.run+=((h.anim==='run'||h.sprint&&h.anim!=='walk'?1:0)-F.run)*e(8);const quiet=(h.anim==='idle'||!h.anim&&!h.moving)&&!down&&!h.act&&!h.atk&&!h.seated&&!(h.sit>0)&&!h.fp&&!h.wave&&!h.salute&&!M.wading;F.idle+=((quiet?1:0)-F.idle)*e(5);
  const w=down||F.fl?0:M.wk,r=F.run*w,l=w-r,i=F.fl?0:F.idle*(1-w),q=Math.sin(t0*.42+p0),ws=F.ws=q/Math.sqrt(q*q+.05);// ws 1: the left leg is the free one, -1: the right
  // F.calm: how much of the sway and the turn of the shoulders she has (1 if it is not given)
  const cm=F.calm||1,lc=l*cm,rc=r*cm,is=F.man?.45:1,hy=-s*(.95*lc+.6*rc)-ws*.85*i*is,roll=-s*(.1*lc+.06*rc)-ws*.1*i*is,tw=c*(.1*lc+.2*rc),back=-c*(.075*lc+.13*rc);
  F.hy=hy;F.hips.position.y=hy;F.hips.rotation.set(roll,0,c*(.2*lc+.28*rc)-back);F.upL=M.legL.position.z-(M.legZ||13);F.upR=M.legR.position.z-(M.legZ||13);const lg=F.leg||FIG.leg;/* a man stands wider (men.js) */M.legL.position.y=lg+hy;M.legR.position.y=-lg+hy;M.legL.position.z+=roll*lg;M.legR.position.z-=roll*lg;
  M.inner.position.z-=.9*c*c*l+1.3*c*c*r;M.inner.position.y=-hy*.3;M.inner.rotation.z+=back-tw;M.inner.rotation.x=M.inner.rotation.x*(1-.55*w)*(1-i)+.03*ws*i;M.head.rotation.z+=(tw-back)*(1-(M.mv||0));M.head.rotation.x-=.05*ws*i;
  // a slower breath than the others'
  const b=Math.sin(t*1.45+p0)*still;M.inner.position.z+=i*(.3*b-.5*Math.sin(t*2.4+p0));M.armL.position.z=M.armR.position.z=28+.22*b*i-.2;
  // narrower and shorter steps, arms close to the body
  const sh=F.man?.04:.14;M.legL.rotation.y*=1-sh*l;M.legR.rotation.y*=1-sh*l;const cl=(F.man?.25:.6)*w;M.armL.rotation.x=lerp(M.armL.rotation.x,.07,cl);M.armR.rotation.x=lerp(M.armR.rotation.x,-.09,F.bow?0:cl);M.armL.rotation.y*=1-.22*l-.3*r;M.armR.rotation.y*=1-.22*l-.3*r;
  // the wind where she stands, in her own frame
  {const d=WXU.wdir.value,a=still*WXU.wind.value*(.25+.75*(h.x===undefined?0:gustAt(h.x,h.y)[0])),cf=Math.cos(h.face||0),sf=Math.sin(h.face||0),k=e(3);F.wx+=((d.x*cf+d.y*sf)*a-F.wx)*k;F.wy+=((d.y*cf-d.x*sf)*a-F.wy)*k}
  // a hand to her braid for three seconds in every eleven, when the hand is free
  const u=(t*still+(M.phase||0)*9)%11,on=F.free!==false&&still&&!h.offArt&&h.weapon!=='shield'?soft((u-7)/.6)*(1-soft((u-9.6)/.7)):0;F.touch=on*i;F.elT=0;
  if(F.touch>.001){const z=lerp(27.4,22.4,soft((u-7.7)/1.7)),k=F.touch;F.elT=reachTo(M.armL,TO.set(8.3,7.2,z),-.25,.7,-1,k);M.head.rotation.x-=.1*k;M.head.rotation.z+=.1*k}}
/* after the attack's pose: the legs reach for where each foot goes, so knees bend and soles lie flat whether she stands, walks, kneels or lands; the
   elbows; the bow drawn to her cheek; and a lighter spring in jumps, dodges and blows */
export function graceLimbs(M,h,t,down){const F=M.fig;if(F.fp){F.fp=0;for(const q of [M.hdL,M.hdR]){q.quaternion.identity();q.position.set(0,0,FIG.elbow)}}
  const mv=M.mv||0,k=1-mv,w=down||F.fl?0:M.wk,r=F.run*w,l=w-r,i=F.fl?0:F.idle*(1-w)*k,ph=M.stepPh||0,s=Math.sin(ph),c=Math.cos(ph),ws=F.ws,SW=M.sw===undefined?1:M.sw,E=F.bend?[(-.2+(F.bend[0]+.2)*SW)*k,(-.2+(F.bend[1]+.2)*(F.bow?Math.min(1,SW*1.9):SW))*k]:[-.2*k,-.2*k],still=h.still?0:1;
  const air=h.jump>=0?h.jump:h.air>=0?h.air:-1,sit=h.seated?1:h.sit>0?h.sit:0,blow=mv>.01&&!down&&h.act==='hit'&&!(h.cs>0)?Math.sin(Math.min(1,(h.u||0)/.62)*Math.PI)*mv*still:0;M.body.position.z+=1.1*blow;
  // knees for a body that is not standing on the ground
  let a=.05,b=.05;if(air>=0&&!down){const u=Math.sin(Math.min(1,air)*Math.PI);a+=.95*u;b+=1.25*u}if(h.dash>=0){const n=Math.min(1,Math.sin(clamp(h.dash,0,1)*Math.PI)*1.5);a+=1.75*n;b+=1.75*n;E[0]-=1.5*n;E[1]-=1.1*n}
  if(h.seated)a=b=1.3;else if(h.sit>0)a=b=.95*h.sit;if(h.anim==='climb')a=b=.75;if(M.wading)a=b=.3;if(h.dead&&!h.sleep){a=.5;b=.15}
  // one who floats (F.fl): her legs hang, knees a little bent, toes down
  if(F.fl&&!down&&!sit){a=.3+.08*Math.sin(t*1.7);b=.62+.1*Math.sin(t*1.7+1)}
  const T0=M.body.rotation.y,ct=Math.cos(T0),st=Math.sin(T0),tip=M.inner.rotation.x+M.body.rotation.x,on=down||F.fl||air>=0||sit||h.anim==='climb'||h.anim==='fly'||M.wading||(M.swimK||0)>.05||h.getup>0&&h.getup<1?0:1;
  for(const [leg,kn,an,sg,up0,kn0] of [[M.legL,F.knL,F.anL,1,F.upL,a],[M.legR,F.knR,F.anR,-1,F.upR,b]]){const free=Math.max(0,ws*sg)*i,up=Math.max(0,s*sg)*w;
    // the feet towards one line in a walk, the free one a little out in a stand
    leg.rotation.x+=((lerp(F.leg||FIG.leg,F.man?(F.leg*.78):1.1,w*k)-(F.leg||FIG.leg)+free*(F.man?.6:.9))*sg-(F.hy||0))/13*Math.max(w*k,i);let K=kn0,P=0;
    if(on){leg.position.z-=(up0||0);let g=1;const lx=M.inner.position.x,lz=leg.position.z+M.inner.position.z,px=lx*ct+lz*st,pz=M.body.position.z+(lz*ct-lx*st)*M.body.scale.z,R=FIG.knee+FIG.ankle,phi=leg.rotation.y+T0-up*(.12*l+.3*r),
        dx=-R*Math.sin(phi)+free*2.2,dz=FIG.sole+up*(2.9*l+6.4*r)/Math.max(w,.01)-pz,d=Math.min(R-.03,Math.max(3,Math.hypot(dx,dz))),al=Math.atan2(-dx,-dz);
      g=Math.max(clamp((FIG.knee+FIG.ankle+FIG.sole+1.6-pz)/1.2,0,1),Math.min(1,up*1.5));const n=Math.acos(clamp((FIG.knee**2+d*d-FIG.ankle**2)/(2*FIG.knee*d),-1,1)),m=Math.PI-Math.acos(clamp((FIG.knee**2+FIG.ankle**2-d*d)/(2*FIG.knee*FIG.ankle),-1,1)),psi=al-n+m;
      if(sg<0&&h.anim==='hit')g=0;/* knocked back: she braces on a straight leg */leg.rotation.y=lerp(leg.rotation.y,al-n-T0,g);K=lerp(kn0+(sg<0?.5*blow:0),m,g);
      // flat on the ground, heel first in front and off the toes behind
      const flat=up>.01?.45:1-clamp(Math.abs(phi)-.16,0,.5)*(w?1.5:phi>0?1:0);P=-psi*flat*g}
    kn.rotation.y=K;an.rotation.set(down?0:-(leg.rotation.x+tip)*.95,F.fl&&!down&&!sit?.55:clamp(P,-.95,.95),0)}
  E[0]+=w*k*(-.1-.25*Math.max(0,c))-1.1*r*k;E[1]+=(w*k*(-.1-.2*Math.max(0,-c))-.75*r*k)*(F.bow?.2:1)-.12*i;
  if(F.touch>.001)E[0]=lerp(E[0],-F.elT,F.touch*k);
  // the bow: the string comes back to her cheek with the elbow high, an arrow on it, and the hand flies open when it is let go
  const pull=mv>.01&&!down&&!h.fp&&bowAct(h);if(F.arrow)F.arrow.visible=false;
  if(F.arrow){F.pull=0;F.aim=pull?mv:0}
  if(pull){const u=h.u||0,go=h.act==='hit'?clamp((u-.04)/.1,0,1):0,back=drawn(h),e=M.armR,d=F.dir||PV;d.set(1,0,0).applyQuaternion(Q.copy(M.body.quaternion).multiply(M.inner.quaternion).invert());
    TO.set(0,0,-FIG.elbow-6.7).applyQuaternion(e.quaternion).add(e.position);const n=Math.hypot(d.x,d.y)||1;TO.x-=d.y/n*BOW.rest[0];TO.y+=d.x/n*BOW.rest[0];TO.z+=BOW.rest[1];TO.addScaledVector(d,lerp(BOW.string,-BOW.draw,back)-6*go);if(go){TO.y+=5.6*go;TO.z+=1.4*go}
    // a very wide man's shoulder gives until his hand is at the string; it goes back before the next pose (restArm in bow.js)
    if(F.man){const q=TO.distanceTo(M.armL.position)-FIG.elbow-FIG.hand+.1;if(q>0){M.bowSh=(M.bowSh0||(M.bowSh0=new Vector3())).copy(M.armL.position);M.armL.position.addScaledVector(D.copy(TO).sub(M.armL.position).normalize(),q*mv)}}
    const B=reachTo(M.armL,TO,-.8,.75,.35,mv);E[0]=lerp(E[0],-B,mv);
    if(F.arrow&&!go){F.arrow.visible=true;F.arrow.position.copy(TO);F.arrow.quaternion.setFromUnitVectors(X.set(1,0,0),d);F.pull=back*mv}}
  if(h.fp)E[0]=E[1]=0;M.elL.rotation.y=E[0];M.elR.rotation.y=E[1]}
