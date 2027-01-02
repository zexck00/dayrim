/* The minions after the owner's cards (minion necromancer, minion toxic, minion void .jpeg), Z-286; the Skeleton is in people.js. Each is made like the people
   there: make(B) models it round the shared joints, tick(M,h,t,e,down) moves what is its own, late(...) puts its hands on what it holds. The three strong ones
   are broad: their shoulders and hips stand wider apart (AY, LX), and the game draws them 1.4 times as large. Drawing only. */
import {space,shade} from './beasts.js';
import {FIG} from './women.js';
import {LITE} from './joined.js';
import {joints,turned,hand,skull,flame,flicker,ring,aim,armTo,hold,chop,reap,mix3} from './figure.js';

const PI=Math.PI,TAU=PI*2,sin=Math.sin,cos=Math.cos,ab=Math.abs,cl=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),lp=(a,b,k)=>a+(b-a)*k,soft=k=>{k=cl(k);return k*k*(3-2*k)},fr=v=>v-Math.floor(v);
const one=n=>({chain:[n]}),S=space([0,0,0],[0,0,0],1);
/* a ragged strip of cloth that hangs from x y z: l long, ending dx dy further out */
const strip=(B,b,x,y,z,w,l,c,dx,dy,o={})=>B.tube(S,[[x,y,z,w,.5],[x+dx*.35,y+dy*.4,z-l*.4,w*1.04,.46],[x+dx*.75,y+dy*.8,z-l*.76,w*.74,.38],[x+dx,y+dy,z-l,.1,.14]],{...one(b),seg:7,k:7,n:2.6,col:c,side:o.side||[0,1,0]});
/* a curved spike or horn: along the points, thick w at its root */
const spike=(B,b,P,w,c,tip=c)=>B.tube(S,P.map((p,i)=>[...p,lp(w,.07,i/(P.length-1)),lp(w,.07,i/(P.length-1))]),{...one(b),seg:8,k:P.length>2?7:4,n:2.2,side:[1,0,0],col:(p,n,u)=>u>.62?tip:c});
/* a blow is told in five steps; what is held moves smoothly between them. Gives how far the arms are in the blow (k) and how far it is (q) */
const strike=(M,h,e)=>{const q=h.anim==='attack'?h.q||0:0;M.qs=M.qs===undefined||M.aK<.05||q<M.qs-.4?q:lp(M.qs,q,e(26));return[soft(M.aK*1.25),M.qs]};
/* where the hands are when it stands or walks, and in the blow */
const held=(M,h,t,e,tool,R,blow,offR,offB,down)=>{if(down){tool.rotation.set(0,0,0);return}const [k,q]=strike(M,h,e),p=(M.phase||0)*5,b=sin(t*1.45+p)*.25*(1-M.wk),w=M.wk*sin((M.stepPh||0)*2)*.4,A=blow(q),H=[R[0][0],R[0][1]+M.wk*sin(M.stepPh||0)*.5,R[0][2]+b+w];
  hold(M,tool,mix3(H,A[0],k),mix3(R[1],A[1],k),mix3(R[2],A[2],k),offR===undefined?offB:offB===undefined?offR:lp(offR,offB,k),1,offR===undefined?k:1)};

/* ---- the Bone Goliath: a horned skull in a cowl, skulls on its shoulders, green fire in its ribs and a burning scythe ---- */
const BN=0xc8be9a,BD=0x998d6c,DK=0x14120f,IR=0x4a5058,IL=0x868f98,ID=0x2e3239,CG=0x33423a,CD=0x212b25,CL=0x44574b,G0=0xb0ffc8,G1=0x37e884,G2=0x18b45c;
const iron=(p,n)=>n[2]>.72?IL:n[2]<-.4||n[0]<-.75?ID:IR,bone=(p,n)=>n[2]<-.35?BD:BN;
function boneGoliath(B){const b=B.bone,LX=4.4,AY=10.2,ft=!LITE.now;joints(B,LX,AY);b('jaw','head',[-.2,0,34.6]);b('padL','inner',[0,AY-1.4,29]);b('padR','inner',[0,1.4-AY,29]);b('ragF','hips',[4.2,0,15]);b('ragB','hips',[-4.2,0,15]);b('sideL','hips',[0,5.4,15]);b('sideR','hips',[0,-5.4,15]);b('scythe','hdR',[.5,-AY,14]);
  const cloth=(p,n)=>n[2]<-.45||fr(p[1]*.23+p[2]*.07)<.2?CD:n[0]>.5&&fr(p[1]*.31+.4)<.14?CL:CG;
  // legs: dark cloth, plates in steps down the shin, iron boots with bare toes
  for(const [q,s] of [['L',1],['R',-1]]){const y=s*LX,T='leg'+q,K='kn'+q,F='an'+q;B.light(.26);
    B.tube(S,[[0,y*.95,14.4,3.4,3.7,0],[.1,y,11.6,3.5,3.7,0],[.1,y,8.6,2.9,3.1,0],[.1,y,6.4,2.7,2.9,.6]],{chain:[T,K],seg:12,k:8,n:2.6,col:cloth});B.light(.32);
    B.tube(S,[[0,y,7.4,2.5,2.6],[.2,y,6.9,3.2,3.3],[.1,y,5.3,2.8,2.9],[.2,y,5.1,3.3,3.4],[.1,y,3.6,2.8,2.9],[.2,y,3.4,3.4,3.5],[0,y,1.8,3,3.1]],{chain:[K],seg:13,k:19,n:2.7,col:(p,n)=>n[2]>.35?IL:n[2]<-.3?ID:IR});
    if(s<0)skull(B,turned([3,y,7.9],2.2,s*.12,-.1),K,BN);else{B.ball(S,K,2.5,y,7.6,1.5,2.3,2.2,iron,10);B.ball(S,K,3.9,y,7.6,.4,.7,.7,IL,7)}
    B.tube(S,[[-2.7,y,1.5,1.7,1.4],[-1.4,y,2,2.4,2],[1.2,y,1.8,2.6,1.8],[3.2,y,1.25,2.6,1.25],[3.9,y,1.1,2.2,1]],{...one(F),seg:12,k:9,n:2.6,col:(p,n)=>p[0]>2.9?IL:p[2]<.6?ID:iron(p,n)});B.light(.4);
    for(let i=0;i<3;i++)B.tube(S,[[3.3,y-1.6+i*1.6,1.1,.8,.85],[5,y-1.7+i*1.7,.95,.72,.8],[6.4,y-1.75+i*1.75,.45,.2,.3]],{...one(F),seg:7,k:5,n:2.3,col:bone})}
  // the robe under the belt: torn panels, and iron plates over the thighs
  B.light(.24);B.tube(S,[[0,0,17,6.5,4.6],[0,0,15,7.2,5],[0,0,12.4,7.3,5.1],[0,0,11,6.7,4.6]],{...one('hips'),seg:18,k:6,n:2.7,col:cloth});
  [[-3,1.9,8.4],[-1.1,1.7,10.6],[1.1,1.8,9.4],[3,1.9,11]].forEach(([y,w,l],i)=>strip(B,'ragF',4.9-ab(y)*.12,y,14.4,w,l,i%2?CG:CD,.9,y*.16));
  [[-5.4,2,10.4],[-2.9,2,12],[-.2,2.1,11],[2.6,2,12.6],[5.2,2,10]].forEach(([y,w,l],i)=>strip(B,'ragB',-4.7+ab(y)*.1,y,14.4,w,l,i%2?CD:CG,-1.7,y*.14));
  for(const [q,s] of [['L',1],['R',-1]])[[-2.4,2,11.4],[.4,2,9.6]].forEach(([x,w,l],i)=>strip(B,'side'+q,x,s*6.9,14.4,w,l,i?CG:CD,-.6,s*1.6,{side:[1,0,0]}));
  B.light(.32);for(const [q,s] of [['L',1],['R',-1]]){const ch=['hips','leg'+q],pl=(z,w,x,h)=>{B.tube(S,[[x,s*5.1,z,w,.7,.4],[x+.55,s*5.5,z-h*.5,w*1.08,.75,.5],[x+.5,s*5.6,z-h,w*.96,.6,.6]],{chain:ch,seg:9,k:6,n:3.4,side:[-s*.42,1,0],col:(p,n,u)=>u>.8?IL:u<.14?ID:IR})};pl(12,2.4,4.2,3.6);pl(14.7,2.7,4.3,3.8);if(ft)for(const y of [4,6.4])B.ball(S,'leg'+q,5.3-(y-4)*.42,s*y,12.6,.35,.42,.42,IL,6)}
  // the belt with a skull
  B.tube(S,[[0,0,14.3,6.9,5],[0,0,14.7,7.4,5.4],[0,0,16.7,7.4,5.4],[0,0,17.2,6.8,5]],{...one('hips'),seg:20,k:8,n:2.7,col:(p,n)=>p[2]>16.5||p[2]<14.8?IL:IR});skull(B,turned([5.2,0,15.9],2.3),'hips',BN);
  // the trunk: a torn coat over an open chest, ribs round the fire
  const open=p=>p[0]>1.6&&ab(p[1])<4+(p[2]-18)*.18&&p[2]>17.4&&p[2]<28.2;B.light(.2);
  B.tube(S,[[0,0,15.8,6.3,4.4],[0,0,18,6.6,4.6],[0,0,21,7.4,5.1],[-.1,0,24.6,8.7,5.6],[-.3,0,27.6,9,5.7],[-.5,0,29.6,7.4,5],[-.6,0,31,4.8,4]],{...one('inner'),seg:24,k:18,n:2.6,col:(p,n)=>open(p)?ab(p[1])<2.6&&p[2]>18.6&&p[2]<26?0x12402a:0x0f1613:cloth(p,n)});
  B.light(.42);[[27,.95],[24.9,1.04],[22.7,1.02],[20.6,.9]].forEach(([z,w],i)=>{for(const s of [1,-1])B.tube(S,[[1.9,s*7.4*w,z+.7,.6,.5],[4.2,s*6.1*w,z+.3,.78,.6],[5.6,s*4*w,z-.5,.8,.6],[5.9,s*(1.7+i*.12),z-1,.66,.5],[5.7,s*(1.1+i*.1),z-.7,.14,.14]],{...one('inner'),seg:7,k:10,n:2.1,side:[0,0,1],col:bone})});
  b('heart','inner',[4.4,0,19.6]);B.light(1,1);B.tube(S,[[4.2,0,18.8,.7,.6],[4.6,0,20.2,1.8,1.2],[4.8,.2,22.2,1.9,1.2],[4.9,-.4,24.2,1.25,.9],[5,.4,26,.7,.6],[4.9,-.2,28,.05,.05]],{...one('heart'),seg:9,k:12,n:2.1,col:(p,n,u)=>u<.5&&ab(p[1])<1.2?G0:G1});
  // the cowl, two folds round the neck and a hood that has fallen back, held by two small skulls
  B.light(.26);const fold=(f,s0,k0,r)=>B.tube(S,Array.from({length:13},(_,i)=>{const a=i/12*TAU,c=cos(a),z=c>0?lp(s0[2],f[1],c):lp(s0[2],k0[1],-c);return[c>0?c*f[0]:-c*k0[0],sin(a)*s0[0],z,r*(1+.12*sin(i*2.4)),r*.8]}),{...one('inner'),seg:9,k:30,n:2.2,side:[0,0,1],col:(p,n)=>n[2]<-.2?CD:fr(Math.atan2(p[1],p[0])*1.7+p[2]*.1)<.2?CL:CG});
  fold([6.9,27.6],[8,0,30.2],[-6.2,31.6],1.9);fold([5.8,29.2],[7.2,0,33.2],[-6,36],1.9);B.ball(S,'inner',-4.4,0,36,3.2,6.6,6,(p,n)=>n[2]<0?CD:CG,14);
  if(ft)for(const s of [1,-1])skull(B,turned([5.9,s*5.4,27.6],1.65,s*.3),'inner',BN,{seg:10});
  // shoulders: an iron plate in two steps with a great skull on it
  for(const [q,s] of [['L',1],['R',-1]]){const P='pad'+q,Y=s*AY;B.light(.32);
    B.tube(S,[[0,Y+s*.7,24,4.1,4.3],[0,Y+s*.8,24.5,4.9,4.9],[-.1,Y+s*.5,26.4,4.6,4.7],[-.1,Y+s*.4,26.7,4.9,5],[-.6,Y-s*.4,29.4,4.6,4.7],[-1,Y-s*1.4,31.2,3.4,3.6],[-1.2,Y-s*2,32.2,1.4,1.8]],{...one(P),seg:14,k:17,n:2.5,col:(p,n)=>p[2]<24.8||p[2]>26.5&&p[2]<27.2?IL:n[2]<-.2?ID:p[1]*s<AY-2.4&&n[2]>.3?IL:IR});
    skull(B,turned([2.2,Y+s*1.5,32.6],s<0?4.5:3.9,s*.5,.04),P,BN,{seg:14});
    // torn sleeves, bare elbows with spurs, iron bracers with spikes, long bone fingers
    const A='arm'+q,L='el'+q,H='hd'+q;B.light(.24);B.tube(S,[[0,Y,28,2.7,2.8],[0,Y,25,2.9,3],[0,Y,23,2.7,2.8]],{...one(A),seg:11,k:5,n:2.5,col:cloth});for(const [x,l] of [[-1.8,4.2],[.2,5],[2,3.8]])strip(B,A,x,Y+s*2,23.8,1.3,l,x>0?CG:CD,0,s*.7,{side:[1,0,0]});if(ft)strip(B,A,-2.4,Y,23.8,1.4,4.4,CD,-.6,0);
    B.light(.42);B.tube(S,[[0,Y,24,1.5,1.5,0],[0,Y,22.4,1.9,1.9,.3],[0,Y,21,1.6,1.6,1]],{chain:[A,L],seg:9,k:6,n:2.2,col:bone});spike(B,L,[[-1,Y,21.6],[-2.6,Y+s*.5,22.8],[-3.4,Y+s*.7,25]],.95,BD,BN);
    B.light(.32);B.tube(S,[[0,Y,21.6,2.4,2.5],[0,Y,21.1,3,3.1],[0,Y,20.6,2.7,2.8],[0,Y,17.6,2.3,2.4],[0,Y,16.6,2.7,2.7],[0,Y,15.9,2.5,2.5]],{...one(L),seg:12,k:12,n:3,col:(p,n)=>p[2]>20.8||p[2]<16.8?IL:iron(p,n)});B.light(.42);
    (ft?[[20.6,1.1,3.2],[19,.2,2.8],[17.6,1,2.3]]:[]).forEach(([z,x,l])=>spike(B,L,[[x-.3,Y+s*2.2,z],[x-.4,Y+s*(2.2+l*.6),z+l*.35],[x-.7,Y+s*(2.2+l*.85),z+l]],.75,BD,BN));spike(B,L,[[2.2,Y,20.8],[3.4,Y+s*.3,21.8],[3.6,Y+s*.4,23.8]],.8,BD,BN);
    hand(B,S,H,s,Y,BN,BD,s<0,1.34);if(s>0)for(let i=0;i<4;i++)B.tube(S,[[2.2-i*1.18,Y-s*.8,10,.42,.4],[2.4-i*1.1,Y-s*1.5,8.6,.34,.32],[2.4-i*1.05,Y-s*2.4,7.6,.08,.08]],{...one(H),seg:6,k:4,n:2,col:i%2?BD:BN})}
  // the head: a heavy brow, slanted sockets with green light, horns and three spikes
  B.light(.42);const sock=(y,z)=>{const a=ab(y)-2.6,c=z-37.5-a*.5;return a*a/3.6+c*c/2.1<1},hole=p=>p[0]>2.4&&(sock(p[1],p[2])||ab(p[1])<(36-p[2])*.55&&p[2]>34.5),crack=p=>p[0]>1&&ab(p[1]-1.6-sin(p[2]*2.1)*.4)<.2&&p[2]>40&&p[2]<43;
  B.tube(S,[[2.6,0,32.4,3,2.8],[2.1,0,33.6,3.9,3.7],[1.3,0,35.3,4.8,5],[.6,0,37.4,5.8,6],[.2,0,39.6,6.2,6.3],[-.2,0,41.6,5.8,5.8],[-.4,0,43.2,4.2,4.3],[-.5,0,44,1.6,1.7]],{...one('head'),seg:22,k:21,n:2.5,col:(p,n)=>hole(p)?DK:crack(p)?BD:n[2]<-.4||p[0]<-3.6&&p[2]<37?BD:p[0]>.4&&p[0]<2.6&&p[2]<37.4&&p[2]>34.6&&ab(p[1])>4.6?BD:BN});
  for(const s of [1,-1]){B.tube(S,[[6.6,s*.7,38.1,.6,.7],[6.5,s*2.4,39.2,.85,.85],[5.4,s*4.3,40.2,.75,.8],[3.6,s*5.6,40.4,.35,.4]],{...one('head'),seg:7,k:7,n:2.2,col:bone,side:[0,0,1]});B.tube(S,[[5.4,s*2.6,34.7,.45,.45],[5.2,s*3.9,35.2,.8,.7],[3.6,s*5.1,35.8,.5,.5]],{...one('head'),seg:7,k:5,n:2.2,col:bone,side:[0,0,1]});
    B.light(1,1);B.ball(S,'head',5.35,s*2.6,37.5,.9,1.35,1.05,G1,9);B.ball(S,'head',6,s*2.6,37.6,.5,.7,.55,G0,7);B.light(.42);
    B.tube(S,[[.2,s*4.4,40.9,1.9,1.9],[.5,s*7,41.6,1.75,1.75],[.8,s*8.8,43.6,1.35,1.35],[.8,s*8.9,46.6,.85,.85],[.2,s*7.8,49.6,.08,.08]],{...one('head'),seg:10,k:14,n:2.2,side:[1,0,0],col:(p,n,u)=>fr(u*7)<.24&&u<.8?0x7d7256:u<.3?BD:u>.86?0xe6dfc0:BN})}
  spike(B,'head',[[4.4,0,41.4],[5.4,0,43.6],[5.2,0,46.6]],1.15,BN,0xe6dfc0);for(const s of [1,-1])spike(B,'head',[[3.6,s*2.5,42],[4.4,s*2.8,43.6],[4.2,s*2.9,45.6]],.95,BN,0xe6dfc0);
  for(let i=0;i<6;i++){const y=(i-2.5)*.98,x=5.4-ab(y)*.42;B.tube(S,[[x,y,33.6,.44,.46],[x,y,32.6,.42,.42],[x-.1,y,i===0||i===5?30.9:31.6,.2,.2]],{...one('head'),seg:6,k:3,n:2.8,col:i%2?BN:shade(BN,1.07)})}
  B.light(.1);B.ball(S,'head',2.2,0,32.6,2.8,3.4,1.8,DK,9);B.light(.42);
  B.tube(S,[[-.4,4.7,35.4,.7,.8],[.4,4.3,32.6,1.1,.85],[2.6,3.5,30.6,1.3,.9],[4.9,1.7,29.7,1.35,.95],[5.4,0,29.5,1.45,1],[4.9,-1.7,29.7,1.35,.95],[2.6,-3.5,30.6,1.3,.9],[.4,-4.3,32.6,1.1,.85],[-.4,-4.7,35.4,.7,.8]],{...one('jaw'),seg:8,k:17,n:2.4,col:bone,side:[0,0,1]});
  for(let i=0;i<4;i++){const y=(i-1.5)*1.25;B.tube(S,[[4.9-ab(y)*.4,y,30.2,.45,.45],[4.8-ab(y)*.4,y,i===0||i===3?32.4:31.5,.14,.14]],{...one('jaw'),seg:6,k:3,n:2.6,col:BN})}
  // green fire behind the head and on both shoulders
  flame(B,S,'fH','inner',[-6.6,.6,37],21,4.6,G0,G1,-1);flame(B,S,'fHx','inner',[-7,-3.6,36],13,3.4,G1,G2,1);
  for(const [q,s] of [['L',1],['R',-1]]){flame(B,S,'f'+q,'pad'+q,[-2.6,s*12.2,31.6],15.5,3.3,G0,G1,s);flame(B,S,'f'+q+'x','pad'+q,[-3,s*8.8,32],10,2.6,G1,G2,-s)}
  // the scythe: a long grey-green shaft, a bone where it meets the blade, and a blade of green fire
  const X0=.5,Y0=-AY,wood=0x6a6f58,wd=0x4a4e3e;B.light(.3);
  B.tube(S,[[X0-.3,Y0,27.5,.35,.35],[X0-.1,Y0,26.8,.85,.85],[X0+.1,Y0,21,.75,.75],[X0,Y0,14,.8,.8],[X0-.1,Y0,6,.8,.8],[X0,Y0,-1,.95,.95],[X0+.1,Y0,-5,1.15,1.15]],{...one('scythe'),seg:8,k:22,n:2.3,col:(p,n)=>fr(p[2]*.16)<.09?wd:n[0]<-.4?wd:p[2]>11.8&&p[2]<16.6?0x3a332a:wood});
  B.light(.42);B.tube(S,[[X0-2.2,Y0,-3.4,.5,.6],[X0-.6,Y0,-4.8,1.7,1.6],[X0+1.8,Y0,-5.6,1.9,1.7],[X0+4.2,Y0,-5.4,1.3,1.3]],{...one('scythe'),seg:9,k:9,n:2.3,col:(p,n)=>n[2]>.4?BN:0x9fb08a});spike(B,'scythe',[[X0-.6,Y0,-5.6],[X0-1.6,Y0,-8],[X0-1,Y0,-10.4]],1.1,0x9fb08a,BN);
  // it cuts with the inside of its curve, as a scythe does: a thick dark back outside, ground down to a thin bright edge inside (egg)
  B.light(.8,.62);const BL=[[2.2,-5.8,.8,1.3],[5.6,-6.6,.95,2.7],[9.8,-6,.9,2.9],[13.8,-3.6,.76,2.5],[17.2,.4,.56,1.75],[19.2,5,.3,.85],[19.9,9.2,.04,.06]],edge=(p)=>{let d=9,at=0;for(let i=0;i<BL.length-1;i++){const [x0,z0,,a]=BL[i],[x1,z1,,b2]=BL[i+1],L=(x1-x0)**2+(z1-z0)**2,k=cl(((p[0]-X0-x0)*(x1-x0)+(p[2]-z0)*(z1-z0))/L),x=lp(x0,x1,k),z=lp(z0,z1,k),D=Math.hypot(p[0]-X0-x,p[2]-z);if(D<d){d=D;at=(D*Math.sign((p[2]-z)*(x1-x0)-(p[0]-X0-x)*(z1-z0)))/Math.max(.2,lp(a,b2,k))}}return at};
  B.tube(S,BL.map(([x,z,w,h])=>[X0+x,Y0,z,w,h]),{...one('scythe'),seg:12,k:26,n:1.5,side:[0,1,0],egg:-.93,col:p=>{const e=edge(p);return e>.42?0xe4fff0:e>-.05?0x5cf6a4:e>-.55?0x22c468:0x128046}});
  if(ft){flame(B,turned([X0+5,Y0,-8.4],1,0,PI),'fS','scythe',[0,0,0],7,1.7,G1,G2,1);flame(B,turned([X0+11,Y0,-7.6],1,0,PI*.84),'fSx','scythe',[0,0,0],5.6,1.4,G1,G2,-1)}else{b('fS','scythe',[X0,Y0,0]);b('fSx','scythe',[X0,Y0,0]);b('fS2','fS',[X0,Y0,0]);b('fSx2','fSx',[X0,Y0,0])}}
const SCY=[[5.2,-9.4,18.4],[.56,.66,-.36],[.5,-.66,-.36]];

/* cloth down their back on two bones (n and n+'2'): strips side by side from the height z, each [y, half its width, how long, colour] */
const cape=(B,n,x,z,L,out=2.2)=>{B.bone(n,'inner',[x,0,z]);B.bone(n+'2',n,[x-out*.4,0,z-10]);for(const [y,w,l,c,e] of L){const W=c2=>(p,q)=>e!==undefined&&(p[1]-y)*Math.sign(y||1)>w*.55?e:q[0]>.2?shade(c2,.62):c2;
  B.tube(S,[[x+ab(y)*.12,y*.82,z,w*.9,.5,0],[x-out*.25+ab(y)*.1,y*.94,z-l*.25,w,.5,.1],[x-out*.55+ab(y)*.06,y*1.04,z-l*.55,w*1.08,.46,.8],[x-out*.85,y*1.12,z-l*.82,w*.78,.4,1],[x-out,y*1.18,z-l,.1,.14,1]],{chain:[n,n+'2'],seg:7,k:9,n:2.8,col:W(c)})}};
const capeMoves=(M,n,T,p,st)=>{const j=M.j,f=M.flow;j[n].rotation.set(st*.05,.04+Math.max(0,f)*.27+M.wk*.05+sin(T*1.6+p)*.025,0);j[n+'2'].rotation.set(st*.06,Math.max(0,f)*.17+sin(T*1.6+p-.8)*.045,0)};
/* puffs of smoke or vapour that rise from a point: made as balls on bones n0, n1 .., told where to be by drift() */
const puffs=(B,n,k,parent,at,r,c)=>{B.light(1,1);for(let i=0;i<k;i++){B.bone(n+i,parent,at);B.ball(S,n+i,...at,r,r,r*.9,i%2?c[1]:c[0],8);B.ball(S,n+i,at[0]+r*.7,at[1]-r*.5,at[2]+r*.6,r*.6,r*.6,r*.55,c[0],6)}B.light()};
const drift=(j,n,k,T,at,up,side,sp,g=1)=>{for(let i=0;i<k;i++){const u=fr(T*sp+i/k),b=j[n+i];b.position.set(at[0]-u*side*.5,at[1]+side*u+sin(u*7+i*2)*side*.16,at[2]+u*up);b.scale.setScalar(Math.max(.001,g*sin(Math.min(1,u*1.12)*PI)*(.55+.75*u)));b.rotation.z=u*2+i}};
/* a round bottle of green in a space whose z 0 is its cork: r its size */
const flask=(B,sp,b,o={})=>{B.light(.6,.3);B.tube(sp,[[0,0,-5.3,.5,.5],[0,0,-5,1.4,1.4],[0,0,-3.9,2.05,2.05],[0,0,-2.8,1.75,1.75],[0,0,-1.9,.75,.75],[0,0,-.3,.6,.6],[0,0,0,.8,.8]],{...one(b),seg:12,k:14,n:2.05,col:(p,n)=>p[2]>-2.1?0xb8ead0:n[0]>.45&&n[2]>.2&&p[1]>.2?0xe8ffe8:p[2]>-3.1?0x9af0b0:fr(p[1]*.6+p[2]*.43)<.16?0x8cff9a:0x2cc860});B.light(.3);B.tube(sp,[[0,0,-.2,.62,.62],[0,0,.9,.66,.66]],{...one(b),seg:7,k:2,n:2.2,col:o.cork||0xa86a42})};

/* ---- the Toxin Grunt: a frightened young man in a ragged cloak and a mask, a rusty knife and a flask that bubbles ---- */
function toxinGrunt(B){const b=B.bone,LX=2.9,AY=7.4,sk=0xe8b08a,sd=0xc08660,hr=0x5a3622,hd=0x3a2216,hl=0x7a4c30,ol=0x6e6a3a,od=0x4c4a28,ok=0x2e3a24,ve=0x3c3c28,vd=0x2b2b1d,le=0x7a4a2c,ld=0x54311d,wr=0xcab48a,wd=0x9c855c,tr=0x57523a,td=0x3e3b28,mk=0xb4a684,md=0x867a5c;
  joints(B,LX,AY);b('knife','hdR',[.4,-AY,14.2]);b('flask','hdL',[1.2,AY,14.4]);b('pouch','hips',[2.6,5.4,15]);
  // worn trousers with patched knees, laced boots with turned cuffs
  B.light(.3);B.tube(S,[[0,0,16.6,5,3.6],[0,0,15,5.5,4],[0,0,13,5.4,4],[-.1,0,11.6,4.7,3.6]],{...one('hips'),seg:16,k:6,n:2.9,col:(p,n)=>n[2]<-.4||fr(p[1]*.29+.1)<.15?td:tr});
  for(const [q,s] of [['L',1],['R',-1]]){const y=s*LX,F='an'+q;B.light(.3);
    B.tube(S,[[0,y,14,2.6,3.2,0],[.05,y,11.8,2.7,3.1,0],[.2,y,9,2.5,2.8,0],[.3,y,7.2,2.5,2.7,.5],[0,y,5.4,2.5,2.6,1],[0,y,4.4,2.2,2.3,1]],{chain:['leg'+q,'kn'+q],seg:13,k:13,n:2.8,col:(p,n)=>p[0]>1.2&&Math.pow((p[1]-y)/1.5,2)+Math.pow((p[2]-7.4)/1.5,2)<1?0x8e8058:n[2]<-.35||n[0]<-.6||fr(p[2]*.17+p[1]*.12)<.12?td:tr});
    B.tube(S,[[0,y,5.6,2.4,2.5],[0,y,5.2,2.95,3],[0,y,4,2.9,3],[0,y,3.7,2.3,2.4],[0,y,1.6,2.2,2.5]],{...one('kn'+q),seg:12,k:10,n:2.8,col:(p,n)=>p[2]>3.8?n[2]<-.2?ld:shade(le,1.12):le});
    B.tube(S,[[-2.5,y,1.4,1.5,1.2],[-1.3,y,1.8,2,1.7],[.8,y,1.8,2.1,1.7],[3,y,1.4,2.15,1.35],[4.7,y,1.1,1.9,1],[5.6,y,.9,1,.6]],{...one(F),seg:12,k:11,n:2.7,col:(p,n)=>p[2]<.6?0x2a1a10:n[2]>.8&&p[0]>3?shade(le,1.2):le});if(!LITE.now)for(const [x,z] of [[2.2,3.1],[2.45,2.4]])B.block(S,F,x+.2,y,z+.2,.4,2,.35,0xc8a878)}
  // a dark vest, a belt with a square buckle, a strap over the chest with a pouch
  B.tube(S,[[0,0,15.2,5.3,3.9],[0,0,17,5.5,4.1],[.1,0,20,5.6,4.2],[.2,0,24,6.2,4.4],[0,0,27.2,6.2,4],[-.2,0,29,4.6,3.2]],{...one('inner'),seg:18,k:12,n:2.9,col:(p,n)=>n[2]<-.35||ab(p[1])<.28&&p[0]>0?vd:ab(p[1])>4.4&&fr(p[2]*.2)<.2?vd:ve});B.block(S,'inner',4.5,-1.1,21.5,.5,.7,.7,0xa8b08a);B.block(S,'inner',4.5,-1.1,24.2,.5,.7,.7,0xa8b08a);
  B.tube(S,[[0,0,14.9,5.8,4.3],[0,0,16.6,5.8,4.3]],{...one('hips'),seg:18,k:3,n:2.9,col:ld,open:1});B.block(S,'hips',4.35,0,15.75,.7,2.9,2.2,0xb6b2a4);B.block(S,'hips',4.55,0,15.75,.6,1.6,1,ld);
  B.tube(S,[[1.8,-5.6,28.2,.5,.95],[4.2,-3.4,25.4,.5,1],[4.85,0,21.4,.5,1],[4.7,3.2,17.8,.5,1],[3.2,5.4,15.6,.5,.95]],{...one('inner'),seg:7,k:12,n:3,side:[1,0,0],col:(p,n,u)=>ab(fr(u*9)-.5)>.42?ld:le});
  B.tube(S,[[3,5.6,14.8,1.5,1],[3.1,5.8,14.2,1.9,1.25],[3.1,5.9,11.4,2,1.35],[3.1,5.9,10.6,1.6,1.1]],{...one('pouch'),seg:10,k:7,n:3.2,col:(p,n)=>p[2]>13.2&&p[2]<13.6?ld:le});
  // the cloak: folds round the neck, a mantle over the shoulders, ragged tails to the calves
  B.light(.28);const mant=(p,n)=>n[2]<-.4?ok:fr(Math.atan2(p[1],p[0])*1.4+p[2]*.09)<.2?od:fr(Math.atan2(p[1],p[0])*2.2-p[2]*.06+.3)<.16?0x868250:ol;
  B.tube(S,[[-.3,0,22.6,9.4,5.4],[-.2,0,23.6,9.7,5.8],[-.2,0,26,9.2,5.7],[-.4,0,28.4,7.6,5.2],[-.6,0,30.2,5,4.2],[-.6,0,31.4,3.4,3.4]],{...one('inner'),seg:22,k:12,n:2.7,col:mant});
  for(let i=0;i<9;i++){const a=(i/9)*TAU+.2,x=cos(a)*5.5-.2,y=sin(a)*9.2,c=ab(cos(a));B.tube(S,[[x,y,23.8,1.7,.55],[x*1.03,y*1.02,22,1.4,.5],[x*1.05,y*1.03,20.6-(i*7%3)*.7,.1,.12]],{...one('inner'),seg:6,k:4,n:2.6,side:[-sin(a),cos(a),0],col:i%2?ol:od})}
  for(const [f,sd2,k,r] of [[[6.4,27.4],[7,29.8],[-5.4,31],1.5],[[5.6,29.4],[5.9,31.2],[-5,33],1.45]])B.tube(S,Array.from({length:13},(_,i)=>{const a=i/12*TAU,c=cos(a);return[c>0?c*f[0]:-c*k[0],sin(a)*sd2[0],c>0?lp(sd2[1],f[1],c):lp(sd2[1],k[1],-c),r*(1+.15*sin(i*2.2)),r*.8]}),{...one('inner'),seg:8,k:26,n:2.2,side:[0,0,1],col:mant});
  cape(B,'cape',-4.8,27.4,[[-7,2.3,22.6,ok,0x8a8450],[-3.6,2.5,19.4,ok],[0,2.6,21,0x35402a],[3.6,2.5,18.8,ok],[7,2.3,22.4,ok,0x8a8450]],3);
  // rolled sleeves in bandages, leather gloves
  for(const [q,s] of [['L',1],['R',-1]]){const Y=s*AY,ch=['arm'+q,'el'+q];B.light(.32);
    B.tube(S,[[0,Y,28,2.2,2.3,0],[0,Y,25.4,2.5,2.6,0],[0,Y,23,2.4,2.5,.1],[0,Y,21.4,2.3,2.4,.6],[.05,Y,19.4,2.1,2.2,1],[.1,Y,18.4,1.9,1.9,1]],{chain:ch,seg:12,k:14,n:2.6,col:(p,n)=>fr(p[2]*.42+p[1]*.16*s)<.24?wd:wr});B.light(.3);
    B.tube(S,[[.1,Y,19.6,2,2.1],[.1,Y,19,2.5,2.6],[.1,Y,17.6,2.2,2.3],[.1,Y,16,1.8,1.8]],{...one('el'+q),seg:11,k:7,n:2.6,col:(p,n)=>p[2]>18.6?shade(le,1.15):le});hand(B,S,'hd'+q,s,Y,le,ld,true,1.08)}
  // the head: young, with worried eyes over the mask
  B.light(.4);B.tube(S,[[2.2,0,30.4,2.4,2.6],[1.6,0,31.4,4,4.2],[.9,0,33,5.5,5.8],[.4,0,35.4,6.4,6.8],[.1,0,38.2,6.8,7],[-.1,0,41,6.8,7],[-.4,0,43.8,5.8,6],[-.5,0,45.4,3,3.4]],{...one('head'),seg:20,k:17,n:2.6,col:(p,n)=>n[2]<-.7||p[0]>2&&p[2]<36.4&&p[2]>35.7?sd:sk});
  for(const s of [1,-1]){B.ball(S,'head',.2,s*7,36.6,1.3,.8,1.9,sk,9);B.ball(S,'head',.5,s*7.5,36.5,.7,.35,1,sd,7);
    B.light(.6);B.ball(S,'head',6.2,s*2.9,38,.55,1.5,1.35,0xf2ead8,9);B.ball(S,'head',6.65,s*2.75,37.95,.3,.85,1,0x5a3418,8);B.ball(S,'head',6.85,s*2.75,37.95,.18,.45,.55,0x120c08,7);B.block(S,'head',7,s*2.75+.4,38.4,.2,.42,.42,0xffffff);B.light(.4);
    B.tube(S,[[6.5,s*1.2,40.5,.4,.4],[6.5,s*2.8,40.1,.6,.45],[5.6,s*4.7,39,.3,.35]],{...one('head'),seg:6,k:5,n:2.6,side:[0,0,1],col:hd});B.tube(S,[[6.6,s*1.6,36.4,.2,.25],[6.5,s*3,36.1,.35,.3],[5.8,s*4.3,36.6,.2,.25]],{...one('head'),seg:5,k:4,n:2.6,side:[0,0,1],col:sd})}
  // the mask: a worn cup over nose and mouth, a round filter each side, straps to the back
  B.light(.34);B.tube(S,[[4.4,0,33.2,4.4,3.9],[6,0,33.2,3.7,3.7],[7.6,0,33.4,2.4,2.9],[8.6,0,33.7,1,1.6]],{...one('head'),seg:14,k:9,n:2.4,ax:[1,0,0],col:(p,n)=>ab(p[1])<.22||n[2]<-.35?md:p[0]<5?md:mk});B.ball(S,'head',6.4,0,36.4,.9,1.2,1,mk,8);
  for(const s of [1,-1]){const sp=turned([5.6,s*4.6,31.9],1,s*.55);B.tube(sp,[[-.8,0,0,1.7,1.7],[.4,0,0,2.2,2.2],[1.5,0,0,2.2,2.2],[1.9,0,0,1.8,1.8]],{...one('head'),seg:12,k:7,n:2,ax:[1,0,0],col:(p,n)=>p[0]>1.7?fr(p[1]*.9)<.34||fr(p[2]*.9)<.34?0x3a4a34:0x202a20:p[0]>.2?mk:md});B.tube(S,[[4.8,s*4.6,34.4,.3,.5],[2.4,s*6.9,35,.3,.5],[-1.6,s*7.2,35.6,.3,.5],[-5,s*4.4,36,.3,.5]],{...one('head'),seg:5,k:8,n:3,side:[0,1,0],col:ld})}
  // wild brown hair
  B.light(.34);const loc=(p,n)=>{const a=fr(Math.atan2(p[1],p[0]+1.5)*2.1+p[2]*.03);return n[2]<-.3?hd:a<.16?hd:a>.84?hl:hr};
  B.tube(S,[[-3.6,0,32,3.6,2.8],[-3,0,34,6.4,4.6],[-2.1,0,37.4,7.5,6],[-1.3,0,41,7.9,7.1],[-.9,0,43.6,7.4,7.2],[-.8,0,45.8,5.6,6],[-.8,0,47,2,2.4]],{...one('head'),seg:20,k:15,n:2.6,col:loc});
  // locks: from the point a round the head at the height z, l out and up (or down) from there; a fringe that falls over the brow
  const lock=(a,z,l,up,w,c,r0=7)=>{const r=r0-Math.max(0,z-42)*.62,x=cos(a)*r-1,y=sin(a)*r,dx=cos(a),dy=sin(a);B.tube(S,[[x-dx*2.4,y-dy*2.4,z-up*.12,w*.9,w*.9],[x+dx*l*.3,y+dy*l*.3,z+up*.45,w,w*.8],[x+dx*l*.72,y+dy*l*.72,z+up*.85,w*.6,w*.5],[x+dx*l,y+dy*l,z+up*1.15,.08,.08]],{...one('head'),seg:7,k:8,n:2.2,side:[-dy,dx,0],col:c})};
  [[-.95,3.4],[-.6,4.6],[-.24,3.7],[.12,5],[.46,3.8],[.82,4.8],[1.15,3.6]].forEach(([a,l],i)=>{const dx=cos(a),dy=sin(a),at=(q,z)=>[dx*q-.9,dy*q*1.02,z];B.tube(S,[[...at(5,46.2),1.3,.9],[...at(7.7,44.4),1.7,1],[...at(8.3,44.4-l*.45),1.35,.75],[...at(8,44.4-l*.8),.7,.45],[...at(7.8,44.4-l*1.05),.06,.06]],{...one('head'),seg:7,k:10,n:2.4,side:[-dy,dx,0],col:i%3===1?hl:i%2?hd:hr})});
  [[1.7,41.6,3.6,-2.2],[-1.7,41.6,3.6,-2],[2.15,39.4,4,-2.4],[-2.15,39.4,4,-2.6],[2.7,37.6,4.2,-2.6],[-2.7,37.6,4.2,-2.4],[PI,36.2,4.2,-2.6],[1.35,44.6,3.8,1],[-1.35,44.8,3.8,1.4],[2.2,43.6,4.2,1.2],[-2.3,43.4,4.2,1.4],[PI,42.4,4.4,1],[.4,46.6,3,3],[-.7,46.8,3.2,2.8],[1.7,46.4,3.2,2.8],[-2.1,46.4,3.4,2.8],[2.9,46,3.6,2.6]].forEach(([a,z,l,up],i)=>lock(a,z,l,up,1.7-(i%3)*.15,i%4===1?hl:i%3===2?hd:hr));
  // the rusty knife, held low, and the flask with its vapour
  const X=.4,Y=-AY;B.light(.3);B.tube(S,[[X,Y,17,.8,.8],[X,Y,16.4,.7,.7],[X,Y,12.4,.7,.7]],{...one('knife'),seg:8,k:5,n:2.4,col:(p)=>p[2]>16.5?0x8a9a7a:ld});B.tube(S,[[X-2.4,Y,12.2,.5,.5],[X,Y,12,.7,.6],[X+2.4,Y,12.2,.5,.5]],{...one('knife'),seg:7,k:4,n:3,side:[0,1,0],col:0x8c8c86});
  B.tube(S,[[X,Y,12,.38,1.3],[X+.1,Y,8.6,.36,1.45],[X+.3,Y,5.4,.3,1.3],[X+.8,Y,3,.2,.75],[X+1.3,Y,1.5,.05,.08]],{...one('knife'),seg:8,k:12,n:1.5,ax:[0,0,-1],side:[0,1,0],col:(p,n,u)=>p[0]>X+.75?0xd0d4d0:sin(p[2]*1.7+p[0]*2)>.1&&ab(p[0]-X)<.8?0x9a5228:0x8e938e});
  flask(B,turned([1.2,AY,14.6],1.46),'flask');puffs(B,'vap',3,'inner',[8.4,5.6,24],1.1,[0x8ee05a,0x5fb83e])}

/* ---- the Toxin Enforcer: a gas mask, a boiler on its back, hoses of green and a great hammer ---- */
const ST=0x5f605a,SL=0xa2a398,SD=0x3a3b38,G3=0xa4ff62,G4=0x4fdc34,G5=0x2a9a3a;
const steel=(p,n)=>n[2]>.7||n[0]>.55&&n[2]>.35?SL:n[2]<-.35||n[0]<-.75?SD:ST;
function toxinEnforcer(B){const b=B.bone,LX=4.7,AY=10.4,le=0x7a4a2c,ld=0x4c2e1c,ll=0x9a6238,ol=0x4c4828,od=0x35321c,ba=0x5e4430,ft=!LITE.now;joints(B,LX,AY);
  b('padL','inner',[0,AY-1.4,29]);b('padR','inner',[0,1.4-AY,29]);b('tank','inner',[-6,0,28]);b('ragF','hips',[4.6,0,15]);b('ragB','hips',[-4.4,0,15]);b('hammer','hdR',[.5,-AY,14]);b('brew','tank',[-4.6,-9,40]);
  const hose=(P,ch,r=.95,c=[G3,G4,G5])=>{B.light(1,.8);B.tube(S,P.map(p=>[p[0],p[1],p[2],r,r,p[3]||0]),{chain:ch,seg:8,k:P.length*4,n:2,side:[1,0,0],col:(p,n,u)=>n[2]>.5?c[0]:fr(u*P.length*2.2)<.2?c[2]:c[1]});B.light(.3)};
  // legs: olive trousers, knee domes, shin plates with a leather calf, boots with steel toes
  for(const [q,s] of [['L',1],['R',-1]]){const y=s*LX,T='leg'+q,K='kn'+q,F='an'+q;B.light(.3);
    B.tube(S,[[0,y*.94,14.6,3.7,4,0],[.1,y,11.8,3.9,4,0],[.1,y,9,3.4,3.6,0],[.1,y,7,3.1,3.2,.6]],{chain:[T,K],seg:13,k:9,n:2.7,col:(p,n)=>n[2]<-.4||fr(p[2]*.2+p[1]*.14)<.15?od:ol});
    B.tube(S,[[-.3,y,7.4,2.7,2.8],[-.3,y,4.6,3,3.1],[-.2,y,1.8,2.8,3]],{...one(K),seg:12,k:6,n:2.7,col:(p,n)=>fr(p[2]*.5)<.22?ld:le});B.light(.34);
    B.ball(S,K,2,y,8.2,1.7,2.9,2.6,steel,12,2.4);B.tube(S,[[2.4,y,6.6,2.4,1.1],[2.9,y,6,2.9,1.2],[2.9,y,3,2.7,1.2],[2.7,y,2.2,3,1.3]],{...one(K),seg:10,k:9,n:3.2,col:(p,n)=>p[2]>5.8||p[2]<2.8?SL:p[1]*s>LX+2||n[0]<0?SD:ST});
    B.tube(S,[[-2.9,y,1.5,1.8,1.4],[-1.5,y,2,2.6,2],[1.2,y,1.9,2.8,1.9],[3.8,y,1.5,2.85,1.5],[5.6,y,1.2,2.4,1.15],[6.4,y,1,1.2,.7]],{...one(F),seg:13,k:12,n:2.7,col:(p,n)=>p[2]<.6?0x20140c:p[0]>3.6?p[0]<4?SD:n[2]>.5?SL:ST:le})}
  // the belly and the torn leather apron
  B.light(.3);B.tube(S,[[0,0,17,6.6,4.8],[0,0,15,7.4,5.3],[0,0,12.4,7.4,5.3],[0,0,11,6.8,4.7]],{...one('hips'),seg:18,k:6,n:2.7,col:(p,n)=>n[2]<-.4?od:ol});
  const hide=(p,n)=>n[2]<-.2||fr(p[1]*.33+p[2]*.06)<.15?ld:fr(p[1]*.21+.5)<.12?ll:le;[[-3.4,1.9,6.6],[-1.4,1.8,9.4],[.7,1.9,8],[2.8,1.9,9.8]].forEach(([y,w,l])=>strip(B,'ragF',5.2-ab(y)*.12,y,14.4,w,l,hide,.8,y*.14));[[-4.6,2.2,6.4],[-1.6,2.2,8.2],[1.6,2.2,7],[4.6,2.2,8.6]].forEach(([y,w,l])=>strip(B,'ragB',-5+ab(y)*.1,y,14.4,w,l,hide,-1.2,y*.12));
  B.tube(S,[[0,0,14.2,7.4,5.4],[0,0,14.6,7.9,5.9],[0,0,16.9,7.9,5.9],[0,0,17.3,7.4,5.4]],{...one('hips'),seg:20,k:7,n:2.7,col:(p,n)=>ab(p[2]-15.8)>1.1?ld:le});B.block(S,'hips',6,0,15.8,.8,4.2,3.2,SL);B.block(S,'hips',6.2,0,15.8,.8,2.6,1.7,ld);B.block(S,'hips',6.4,.3,15.8,.8,1.7,.6,SL);
  // bottles and vials on the belt
  flask(B,turned([5.5,3.9,15],1.02),'hips');flask(B,turned([4.2,6.7,15.6],.82),'hips');if(ft)for(const [x,y] of [[5.4,-3.9],[4.8,-5.1],[4,-6.2]]){B.light(.7,.4);B.tube(S,[[x,y,10.6,.35,.35],[x,y,11,.62,.62],[x,y,14.6,.62,.62]],{...one('hips'),seg:7,k:5,n:2.1,col:(p,n)=>p[2]>13.4?0xb8ead0:n[0]>.6?G3:G4});B.light(.3);B.ball(S,'hips',x,y,15,.6,.6,.5,0xa86a42,6)}
  // the trunk: a breast plate over banded armour, two straps and a ring
  B.light(.32);B.tube(S,[[0,0,16,6.8,4.8],[0,0,18,7.2,5.2],[.1,0,21,8,5.7],[.1,0,24.6,9,6.2],[-.1,0,27.6,9,6],[-.4,0,29.8,7.2,5.2],[-.6,0,31.2,4.6,4]],{...one('inner'),seg:24,k:18,n:2.7,col:(p,n)=>p[0]<1.5?p[2]>26?SD:od:p[2]<21?ab(p[1])<.25||fr((p[2]-16)*.42)<.16?SD:0x55564f:p[2]<21.6?SD:ab(p[1])<.3?SD:n[2]>.42?SL:ST});
  const st=(P)=>B.tube(S,P.map(p=>[...p,.5,1.25]),{...one('inner'),seg:7,k:14,n:3,side:[1,0,0],col:(p,n,u)=>ab(fr(u*8)-.5)>.42?ld:le});st([[2.4,-7.4,29.4],[5.6,-4.6,26.6],[6.6,-.4,23],[5.9,4.4,19.8],[3.4,7.4,18]]);st([[2.4,7.4,29.4],[5.6,4.6,26.6],[6.6,.4,23],[5.9,-4.4,19.8],[3.4,-7.4,18]]);
  B.tube(turned([7.1,0,23],1),Array.from({length:5},(_,i)=>{const a=i/4*TAU+PI/4;return[0,cos(a)*2.1,sin(a)*2.1,.45,.5]}),{...one('inner'),seg:6,k:17,n:2.4,side:[1,0,0],col:SL});B.ball(S,'inner',6.9,0,23,.5,1.2,1.2,ll,8);
  // shoulders: round steel plates in two steps, a bolt on each
  for(const [q,s] of [['L',1],['R',-1]]){const P='pad'+q,Y=s*AY,k=s>0?1.12:1;B.light(.34);
    B.tube(S,[[.2,Y+s*.9,23,3.9*k,4.4*k],[.2,Y+s*1,23.6,4.9*k,5.2*k],[.1,Y+s*.9,24.6,4.6*k,4.9*k],[.1,Y+s*.8,25,5.2*k,5.4*k],[0,Y+s*.4,28.4,5.1*k,5.3*k],[-.1,Y-s*.4,31.4,3.9*k,4.3*k],[-.2,Y-s*1.2,33,1.6,2]],{...one(P),seg:15,k:18,n:2.4,col:(p,n)=>p[2]<23.9||p[2]>24.8&&p[2]<25.5?SL:n[2]<-.2?SD:n[2]>.62&&n[0]>.1?0x8a8b80:fr(p[1]*.37+p[2]*.23)<.1?0x504a40:ST});B.ball(S,P,2.6,Y+s*4.8*k,30,1.2,1.2,1.2,SL,8);
    // sleeves, leather gauntlets; a plate with green rivets on the left
    const A='arm'+q,L='el'+q,H='hd'+q;B.light(.3);B.tube(S,[[0,Y,28,3,3.1,0],[0,Y,24.4,3.4,3.5,0],[0,Y,22,3.1,3.2,.4],[0,Y,20.4,2.9,3,1]],{chain:[A,L],seg:12,k:8,n:2.6,col:(p,n)=>n[2]<-.4||fr(p[2]*.24+p[1]*.2)<.15?od:0x5c4c2e});
    B.tube(S,[[0,Y,21.4,3.1,3.2],[0,Y,20.8,3.6,3.7],[0,Y,20.2,3.3,3.4],[0,Y,17.4,2.8,2.9],[0,Y,16,2.9,3],[0,Y,15.4,2.5,2.6]],{...one(L),seg:12,k:11,n:2.8,col:(p,n)=>p[2]>20.4||p[2]<16.4?ld:fr(p[2]*.36)<.12?ld:le});
    if(s>0){B.light(.34);B.tube(S,[[.6,Y+2.4,21.8,2.6,.9],[.6,Y+2.9,21.2,3.1,1],[.6,Y+2.7,16.8,2.8,1],[.6,Y+2.3,16.2,2.2,.8]],{...one(L),seg:9,k:8,n:3.6,side:[1,0,0],col:steel});B.light(1,1);for(const [x,z] of [[-1,20.2],[2,20.4],[2.2,17.8],[-.8,18]])B.ball(S,L,x,Y+3.8,z,.5,.4,.5,G4,6)}
    hand(B,S,H,s,Y,le,ld,true,1.36)}
  // the head: riveted leather cap, a steel mask with round lenses, grille and filters
  B.light(.34);B.tube(S,[[.8,0,30.6,4.6,4.4],[.6,0,32.4,6,5.8],[.3,0,35.2,6.6,6.5],[0,0,38.4,6.7,6.8],[-.2,0,41.2,6.1,6.2],[-.4,0,43.4,4.2,4.4],[-.5,0,44.3,1.6,1.8]],{...one('head'),seg:20,k:17,n:2.5,col:(p,n)=>p[0]>2.6-(p[2]-36)*.16&&p[2]<42?steel(p,n):ab(p[1])<.6||ab(p[2]-40.4)<.35?SD:fr(p[1]*.23+p[2]*.17)<.3?ll:le});if(ft)for(const y of [-2,2])for(const x of [-3.4,1.2])B.ball(S,'head',x,y,43.4-ab(x)*.25,.45,.45,.4,SL,6);
  B.tube(S,[[4.8,0,40.6,4.2,1],[5.2,0,39.6,5.6,1.6],[5,0,37,5.8,1.9],[5.2,0,35.4,3.6,1.8],[5.4,0,33.4,3.4,2],[4.6,0,31.4,2.6,1.7]],{...one('head'),seg:14,k:14,n:2.8,col:steel});
  for(const s of [1,-1]){const e=turned([6.4,s*2.9,38],1,s*.16);B.light(.36);B.tube(e,[[-.6,0,0,2.3,2.3],[.3,0,0,2.55,2.55],[.9,0,0,2.3,2.3],[1,0,0,1.8,1.8]],{...one('head'),seg:14,k:7,n:2,ax:[1,0,0],col:(p,n)=>p[0]>.6?SL:SD});B.light(1,1);B.tube(e,[[.7,0,0,1.75,1.75],[1.15,0,0,1.65,1.65],[1.5,0,0,.7,.7]],{...one('head'),seg:12,k:5,n:2,ax:[1,0,0],col:(p,n)=>p[1]*p[1]+p[2]*p[2]<.7?0xd8ffd0:0x46f07a});B.light(.34);
    const f=turned([5.6,s*4.5,32.6],1,s*.62,.1);B.tube(f,[[-.8,0,0,1.8,1.8],[.4,0,0,2.35,2.35],[2,0,0,2.35,2.35],[2.4,0,0,1.9,1.9]],{...one('head'),seg:12,k:7,n:2,ax:[1,0,0],col:(p,n)=>p[0]>2.2?fr(p[1]*.8)<.36||fr(p[2]*.8)<.36?ST:0x1c1e1a:p[0]>1.5?SL:ST});B.tube(S,[[3.4,s*5.8,37.4,.4,.7],[-1.6,s*6.7,37.6,.4,.7],[-5.6,s*3.6,37.4,.4,.7]],{...one('head'),seg:5,k:6,n:3,side:[0,1,0],col:ld})}
  B.tube(S,[[6,0,33.8,2,2],[7.6,0,33.7,2.1,2.1],[8.4,0,33.6,1.7,1.7]],{...one('head'),seg:12,k:5,n:2,ax:[1,0,0],col:(p,n)=>p[0]>8.1?fr(p[1]*.75+.25)<.4?0x151614:SL:SL});B.tube(S,[[7,0,31.8,1.1,1.1],[7.4,0,30.4,1.25,1.25],[7.4,0,29.6,1,1]],{...one('head'),seg:9,k:5,n:2.1,col:SL});
  hose([[7.4,0,30,0],[7.9,1,26.6,.8],[8,4.4,25,1],[7.6,7.6,27,1],[5.4,8,32,1],[1,6.6,35.2,1],[-4.6,5,34.6,1]],['head','inner'],1.2);
  // the boiler: a banded barrel with a chimney, a tilted glass of green and a glass tube between
  B.light(.3);B.tube(S,[[-9.4,2.6,15,3,3],[-9.4,2.6,15.8,4.6,4.4],[-9.6,2.6,24,5.3,5.1],[-9.4,2.6,33,4.8,4.6],[-9.4,2.6,34.4,3.2,3]],{...one('tank'),seg:15,k:16,n:2.2,col:(p,n)=>[17.4,24.6,31.6].some(z=>ab(p[2]-z)<.75)?n[2]>.1?SL:ST:p[2]>33.6||p[2]<15.8?SD:fr(Math.atan2(p[1]-2.6,p[0]+9.4)*2.6)<.14?shade(ba,.66):ba});
  B.light(.34);B.tube(S,[[-9.2,5,33.6,2,2],[-9.2,5,40,2,2],[-9.2,5,40.4,2.6,2.6],[-9.2,5,42.6,2.6,2.6],[-9.2,5,42.8,1.9,1.9]],{...one('tank'),seg:11,k:11,n:2.1,col:(p,n)=>p[2]>40.2?p[2]>42.4?0x141512:SL:fr(p[2]*.32)<.2?SD:ST});
  const T1=[-7,-6.4,29],T2=[-6.2,-10.6,45],at=u=>[lp(T1[0],T2[0],u),lp(T1[1],T2[1],u),lp(T1[2],T2[2],u)],row=(u,r)=>[...at(u),r,r];B.tube(S,[row(-.04,2.6),row(0,3.4),row(.16,3.4),row(.18,2.8)],{...one('tank'),seg:13,k:7,n:2.1,col:steel});
  B.light(.8,.45);B.tube(S,[row(.16,2.9),row(.5,2.95),row(.86,2.9),row(.98,2.3),row(1.02,1)],{...one('tank'),seg:13,k:13,n:2.1,col:(p,n)=>{const u=(p[2]-T1[2])/(T2[2]-T1[2]);return u>.72+sin(p[1]*1.4)*.02?n[0]>.3&&n[1]<-.3?0xe8fff0:0x8fbf9c:n[0]>.55&&n[1]<.2&&n[1]>-.35?0xc8ffc0:fr(p[1]*.47+p[2]*.31)<.12?G3:G4}});B.light(.34);B.tube(S,[row(.98,2),row(1.03,2),row(1.08,1.3)],{...one('tank'),seg:10,k:4,n:2.1,col:SD});
  B.light(.8,.45);B.tube(S,[[-6.8,-1.2,36,1.5,1.5],[-6.8,-1.6,43,1.5,1.5]],{...one('tank'),seg:10,k:5,n:2.1,col:(p,n)=>p[2]>40.4?0xb8ead0:n[0]>.6?G3:G4});B.light(.34);B.tube(S,[[-6.8,-1.2,34.6,1.9,1.9],[-6.8,-1.2,36.4,1.9,1.9]],{...one('tank'),seg:10,k:3,n:2.1,col:ST});B.tube(S,[[-6.8,-1.6,42.8,1.9,1.9],[-6.8,-1.7,45.4,1.9,1.9],[-6.8,-1.7,45.6,1.2,1.2]],{...one('tank'),seg:10,k:5,n:2.1,col:(p,n)=>n[2]>.4?0x23241f:ST});
  hose([[-6.2,-10.9,46],[-6.2,-10.4,48.6],[-6.4,-7,50],[-6.6,-3.6,48.8],[-6.8,-2.2,45.8]],['tank'],.75);hose([[-8,-6,27,0],[-6.4,-12.6,26,.7],[-4.4,-14.6,21,1.6],[-1.6,-13.4,17.6,2]],['tank','armR','elR'],.85);hose([[-8.6,7,28,0],[-6.6,13.6,27,.7],[-4.8,15.4,22,1.6],[-1.6,13.6,18,2]],['tank','armL','elL'],.85);
  puffs(B,'puff',4,'inner',[-9.2,5,43],2.1,[0xa8f86a,0x62c83c]);puffs(B,'fume',2,'inner',[-6.8,-1.7,46],1.3,[0xa8f86a,0x62c83c]);
  // bubbles in the glass
  for(let i=0;i<3;i++){b('bub'+i,'tank',at(.3));B.light(1,1);B.ball(S,'bub'+i,at(.3)[0]+2.7,at(.3)[1]-.6,at(.3)[2],.5,.62,.62,0xe4ffdc,6)}
  // the hammer: a long shaft and a great steel head with slime running down it
  const X0=.5,Y0=-AY;B.light(.3);B.tube(S,[[X0,Y0,20.6,1.3,1.3],[X0,Y0,19.6,1.4,1.4],[X0,Y0,19.2,.95,.95],[X0,Y0,-3,1,1]],{...one('hammer'),seg:9,k:14,n:2.3,col:(p,n)=>p[2]>19.2?SL:p[2]>10.8&&p[2]<17.4?fr(p[2]*.6)<.3?ld:le:n[0]<-.4?0x4a3c2e:0x6b5a46});
  B.light(.36);B.tube(S,[[X0,Y0,-1.6,1.9,1.9],[X0,Y0,-3,2.1,2.1]],{...one('hammer'),seg:9,k:3,n:2.4,col:SL});B.tube(S,[[X0-8.4,Y0,-7,3.6,3.4],[X0-8,Y0,-7,4.2,4],[X0-5,Y0,-7,4.2,4],[X0-4.6,Y0,-7,3.4,3.2],[X0+4.6,Y0,-7,3.4,3.2],[X0+5,Y0,-7,4.3,4.1],[X0+8,Y0,-7,4.3,4.1],[X0+8.6,Y0,-7,3.6,3.4]],{...one('hammer'),seg:16,k:30,n:4.4,ax:[1,0,0],col:(p,n)=>{const x=p[0]-X0;return x>5.4+sin(p[1]*1.7)*1.3+sin(p[2]*1.9)*1.1?n[1]>.5||n[2]<-.4?G5:G4:ab(x)>7.6||ab(ab(x)-4.8)<.3?SL:fr(p[1]*.3+x*.2)<.1?SD:ST}});
  B.light(1,.7);for(const [z,y,l] of [[-5.4,1.6,3],[-7.4,-2.2,4.6],[-9.2,1.4,3.6]])B.tube(S,[[X0+8,Y0+y,z,.9,.9],[X0+8.8+l*.5,Y0+y,z,.42,.42],[X0+8.8+l*.82,Y0+y,z,.6,.6],[X0+8.8+l,Y0+y,z,.1,.1]],{...one('hammer'),seg:6,k:6,n:2,col:G3});B.light()}
const HAM=[[6.6,-7.8,19],[.1,.9,-.34],[.34,-.3,-.9]];

/* ---- the Voidling: a thin thing of the dark with a great head, long arms, and a small black hole that keeps it company ---- */
const VB=0x33284e,VD=0x1f1833,VL=0x584684,VV=0x8a5cff,VP=0xf4b8ff,VM=0xc77bff,VK=0x060409;
/* a black hole in a space of its own that looks along x: a dark ball with a bright edge, and arms of light that turn round it on the bone `spin` */
const hole=(B,b,spin,at,R,ft)=>{const sp=turned(at,1);B.light(1,1);B.ball(sp,b,-.02*R,0,0,R*.1,R*.97,R*.97,VK,ft?18:12);ring(B,sp,b,[0,0,0],R,R*.11,(p,n)=>n[0]>.2?0xffd0ff:VM,{seg:7,k:ft?29:19});ring(B,sp,b,[-.1*R,0,0],R*1.17,R*.08,VV,{seg:5,k:ft?25:17});
  for(let a=0;a<3;a++)B.tube(sp,Array.from({length:7},(_,i)=>{const u=i/6,w=a*TAU/3+u*1.9,r=R*(1.2+u*.55);return[-.12*R,cos(w)*r,sin(w)*r,R*.09*(1-u)+.02,R*.13*(1-u)+.02]}),{...one(spin),seg:5,k:ft?12:7,n:2,side:[1,0,0],col:(p,n,u)=>u<.35?VM:u<.7?VV:0x5a34b0});B.light()};
function voidling(B){const b=B.bone,LX=2.6,AY=6.6,ft=!LITE.now;joints(B,LX,AY,8);b('claw','hdR',[.4,-AY,14.2]);b('wisp','head',[-3.4,1.4,43]);b('wisp2','wisp',[-7,2,48]);b('wisp3','wisp2',[-7.4,1.4,53]);b('hole','inner',[7,11.6,27]);b('spin','hole',[7,11.6,27]);
  const body=(p,n)=>n[2]>.55||n[0]>.35&&fr(p[2]*.13+p[1]*.21)<.2?VL:n[2]<-.4||n[0]<-.6||fr(p[2]*.09-p[1]*.17+.3)<.16?VD:VB,rod=(b2,P,o={})=>B.tube(S,P,{chain:b2,seg:o.seg||9,k:o.k||P.length*2,n:2.3,side:o.side,col:o.col||body});B.light(.34);
  // legs like a creeping thing's: thin, with big knees and long bare feet
  for(const [q,s] of [['L',1],['R',-1]]){const y=s*LX,F='an'+q;
    rod(['leg'+q,'kn'+q],[[0,y*.8,13.8,1.2,1.2,0],[.3,y,12,1.9,1.9,0],[.5,y,9,1.45,1.45,0],[.9,y,6.9,1.65,1.6,.5],[.1,y,4.8,1.2,1.2,1],[0,y,2.4,1.05,1.05,1],[.1,y,1.5,1.25,1.25,1]],{seg:11,k:14});
    rod([F],[[-1.8,y,.9,.8,.75],[-.6,y,1.4,1.2,1.25],[1.6,y,1.1,1.4,.9],[3.4,y,.7,1.6,.6]],{k:7,side:[0,1,0]});for(let i=0;i<3;i++)rod([F],[[3,y-1+i,.7,.55,.5],[5,y-1.3+i*1.3,.55,.45,.45],[6.6,y-1.5+i*1.5,.3,.06,.08]],{seg:6,k:4});
    spike(B,'kn'+q,[[-1,y,4.4],[-2.6,y+s*.4,5.6],[-3.6,y+s*.6,8]],.7,VD,VB);if(ft)spike(B,'kn'+q,[[-.9,y,2.6],[-2.2,y,3.2],[-2.8,y,4.8]],.5,VD,VB)}
  // a narrow waist, a small chest with ribs, a bent back with thorns
  rod(['hips','inner'],[[0,0,12.2,2.4,1.9,0],[-.1,0,14.2,3.9,2.8,0],[.2,0,17,2.9,2.3,.6],[.3,0,19.4,2.9,2.4,1],[.1,0,22.4,4.2,3.2,1],[-.3,0,25.6,5,3.6,1],[-.6,0,27.8,4.6,3.2,1],[-.4,0,29.4,2.4,2.2,1]],{seg:16,k:20});
  for(const [z,w] of [[26,1],[24.2,1.02],[22.5,.9],[21,.72]])for(const s of [1,-1])rod(['inner'],[[2.2,s*4.2*w,z+.5,.3,.3],[3.1,s*2.6*w,z,.42,.36],[3.2,s*.8,z-.6,.1,.1]],{seg:5,k:6,side:[0,0,1],col:VL});
  for(const [z,l] of [[28.4,4.4],[25.4,3.8],[22.4,3]])spike(B,'inner',[[-3,0,z-.6],[-4.6,.3,z+l*.4],[-5.4,.5,z+l]],.85,VD,VL);
  // arms that nearly reach the ground, each with a few thorns and long claws
  for(const [q,s] of [['L',1],['R',-1]]){const Y=s*AY,A='arm'+q,L='el'+q,H='hd'+q;
    rod([A,L],[[0,Y-s*1.6,28.4,1.5,1.5,0],[0,Y,28,1.9,1.9,0],[0,Y,25.6,1.4,1.4,0],[0,Y,22.4,1.1,1.15,0],[-.1,Y,20,1.45,1.45,.5],[0,Y,17.4,1.15,1.15,1],[.1,Y,13.4,.95,1,1],[.1,Y,12,1.1,1.2,1]],{seg:10,k:17});
    for(const [z,l] of [[28.6,3.6],[20.4,3.8],[18,2.8]])spike(B,z>27?A:L,[[-.6,Y+s*.6,z],[-1.6,Y+s*1.4,z+l*.5],[-1.7,Y+s*1.8,z+l]],.75,VD,VL);
    rod([H],[[.1,Y,12.6,1,1.1],[.2,Y,11.2,1.2,1.7],[.3,Y,9.8,1.1,1.6]],{k:6,side:[1,0,0]});for(let i=0;i<4;i++){const x=1.35-i*.75,l=[5.4,6.4,6,4.8][i],o=(i-1.5);rod([H],[[x*.7,Y-s*.2,10,.5,.5],[x+.5-o*.25,Y-s*.5,10-l*.42,.42,.42],[x+.9-o*.5,Y-s*1.2,10-l*.78,.36,.36],[x+.9-o*.6,Y-s*2.2,10-l*1.05,.05,.05]],{seg:6,k:8,col:(p,n,u)=>u>.7?VD:body(p,n)})}rod([H],[[1.1,Y-s*.5,11.4,.5,.5],[2.6,Y-s*1.2,9.8,.42,.42],[3.1,Y-s*2,7.6,.05,.05]],{seg:6,k:6})}
  // the neck and a great smooth head, two slanted eyes, no mouth
  rod(['inner','head'],[[-.4,0,27.6,2.4,2.2,0],[.2,0,30,1.7,1.7,.6],[.8,0,32,2,2,1]],{k:6});
  const eye=(p)=>{const y=ab(p[1])-3,z=p[2]-36.4-y*.52;return p[0]>2&&y*y/3.3+z*z/1.5<1};
  B.tube(S,[[3,0,31.2,1.8,1.7],[2.6,0,32.4,3.6,3.4],[1.9,0,34.4,5.3,5],[1.1,0,37,6.7,6.5],[.3,0,40,7.4,7.6],[-.5,0,42.8,6.9,7.4],[-1.2,0,45,4.8,5.4],[-1.6,0,46.2,1.8,2.2]],{...one('head'),seg:22,k:21,n:2.25,col:(p,n)=>n[2]<-.45?VD:p[2]>38.5&&fr(Math.atan2(p[1],p[0]+6)*1.6+p[2]*.035)<.13?VL:n[2]>.74?VL:p[0]<-3&&fr(p[2]*.17)<.2?VD:VB});
  B.light(1,1);for(const s of [1,-1]){const sp=turned([6.1,s*3.05,36.7],1,s*.42);B.tube(sp,[[.1,-1.9*s,-1,.2,.15],[.35,-1*s,-.55,.45,1],[.45,.1*s,.1,.5,1.3],[.3,1.2*s,.85,.4,1],[-.05,2.1*s,1.7,.12,.12]],{...one('head'),seg:9,k:12,n:2.1,side:[1,0,0],col:(p,n)=>{const y=p[1]*s-.05,z=p[2]-.1-y*.5;return y*y/1.1+z*z/.5<1?0xffffff:VP}})}B.light(.34);
  // the wisp of smoke that is its horn, and smaller ones by the neck
  rod(['head','wisp','wisp2','wisp3'],[[-2.4,1.6,41.4,3.1,3,0],[-5.2,2.4,44.4,2.3,2.2,.8],[-7.4,2.6,47.4,1.6,1.5,1.6],[-7.2,2,50.4,1.15,1.1,2.2],[-6.4,.2,53,.8,.8,2.8],[-7.6,-2.2,54.6,.55,.55,3],[-9.2,-2.6,56.4,.06,.06,3]],{seg:9,k:22,side:[0,1,0],col:(p,n,u)=>u>.75?VD:n[0]>.4?VL:VB});
  spike(B,'head',[[-4.6,3.4,43.6],[-8.6,5.2,45],[-10,5,48.2],[-9,4,50]],1.2,VB,VD);spike(B,'head',[[-5,-3.6,40],[-8.4,-5,40.6],[-9.8,-5,43.6]],1.2,VB,VD);spike(B,'head',[[-5,3.8,36.4],[-7.8,5.4,36],[-9.4,5.6,38.6]],1,VB,VD);spike(B,'head',[[-4.4,-1.6,34.4],[-7,-2.6,33.6],[-8.6,-2.6,36]],.95,VB,VD);
  hole(B,'hole','spin',[7,11.6,27],3.1,ft);for(let i=0;i<4;i++){const n='mote'+i,at=[0,0,20];b(n,'inner',at);B.light(1,1);if(i<2){ring(B,turned(at,1),n,[0,0,0],1.1,.3,VV,{seg:5,k:9});B.ball(S,n,...at,.3,.8,.8,VK,7)}else B.block(S,n,...at,1.1,1.1,1.1,i%2?VM:VV,.7,.5)}B.light()}

/* ---- the Void Goliath: black plate with thorns, a crown between two horns, an axe cracked with light, and a black hole over its shoulder ---- */
const KB=0x2f2d3d,KL=0x6a6782,KD=0x1b1a26,K2=0x45425a,KV=0x4c2c80,KW=0x33205a;
const plate=(p,n)=>n[2]>.7||n[0]>.6&&n[2]>.3?KL:n[2]<-.35||n[0]<-.75?KD:KB;
function voidGoliath(B){const b=B.bone,LX=4.2,AY=9.9,ft=!LITE.now;joints(B,LX,AY);b('padL','inner',[0,AY-1.4,29]);b('padR','inner',[0,1.4-AY,29]);b('ragF','hips',[4.4,0,15]);b('ragB','hips',[-4.4,0,15]);b('axe','hdR',[.5,-AY,14]);b('hole','inner',[-10.5,11.5,42]);b('spin','hole',[-10.5,11.5,42]);
  // legs: plate in pointed steps down to pointed boots
  for(const [q,s] of [['L',1],['R',-1]]){const y=s*LX,T='leg'+q,K='kn'+q,F='an'+q;B.light(.34);
    B.tube(S,[[0,y*.95,14.4,3.4,3.6,0],[.1,y,11.6,3.5,3.6,0],[.1,y,8.8,3,3.1,0],[.1,y,6.8,2.7,2.8,.6]],{chain:[T,K],seg:13,k:9,n:2.6,col:(p,n)=>n[0]<-.5||n[2]<-.4?KD:0x26222f});B.tube(S,[[2,y,13.4,2.6,1.6],[2.7,y,12,3.1,1.7],[2.7,y,10,2.7,1.5],[2.9,y,8.6,.6,.6]],{...one(T),seg:9,k:8,n:3,col:(p,n)=>n[2]<-.2?KD:p[1]*s>LX+1.9||ab(p[1]-y)<.3?KL:KB});
    B.ball(S,K,2.2,y,7.8,1.6,2.6,2.3,plate,11);spike(B,K,[[3,y,8.4],[4.6,y,9.4],[5.2,y,11.2]],1,KB,KL);
    B.tube(S,[[0,y,7,2.6,2.7],[.1,y,5.4,2.9,3],[.1,y,4.4,2.5,2.6],[.1,y,4.2,3,3.1],[.1,y,2.8,2.6,2.7],[.1,y,2.6,3.1,3.2],[0,y,1.6,2.8,2.9]],{...one(K),seg:13,k:17,n:2.7,col:(p,n)=>n[2]>.42?K2:n[2]<-.25||n[0]<-.7?KD:KB});for(const z of [5.6,3.4])B.tube(S,[[2.6,y,z+.8,1.7,.9],[3.2,y,z,1.5,.8],[3.6,y,z-1.4,.1,.1]],{...one(K),seg:7,k:5,n:2.8,col:KL});
    B.tube(S,[[-2.8,y,1.5,1.7,1.4],[-1.4,y,2,2.4,2],[1.2,y,1.8,2.5,1.8],[3.6,y,1.3,2.3,1.3],[5.8,y,.9,1.3,.8],[7.4,y,.7,.1,.12]],{...one(F),seg:12,k:14,n:2.5,col:(p,n)=>fr((p[0]+3)*.44)<.2&&p[0]>.6?KL:p[2]<.6?KD:KB})}
  // hips: a violet tabard between pointed plates
  B.light(.3);B.tube(S,[[0,0,17,6.4,4.6],[0,0,15,7,5],[0,0,12.4,7,5],[0,0,11,6.4,4.5]],{...one('hips'),seg:18,k:6,n:2.7,col:(p,n)=>n[2]<-.4?KD:0x26222f});const vio=(p,n)=>n[2]<-.3||fr(p[1]*.42+p[2]*.05)<.22?KW:fr(p[1]*.29+.4)<.12?0x6a44a8:KV;
  [[-2.4,1.7,9.6],[-.4,1.7,12.4],[1.7,1.7,10.6]].forEach(([y,w,l])=>strip(B,'ragF',5.1,y,14.8,w,l,vio,.9,y*.18));[[-4.4,2.2,10.6],[-1.6,2.2,12.8],[1.6,2.2,11.4],[4.4,2.2,12.6]].forEach(([y,w,l])=>strip(B,'ragB',-4.8+ab(y)*.1,y,14.8,w,l,vio,-1.8,y*.14));
  B.light(.34);for(const [q,s] of [['L',1],['R',-1]])for(const [z,h,w,o] of [[14.8,4.4,2.7,0],[12.2,5,2.5,.5]])B.tube(S,[[4,s*5.2,z,w,.7,.4],[4.7+o*.3,s*(5.7+o),z-h*.45,w*1.08,.75,.5],[4.8+o*.3,s*(6+o),z-h*.75,w*.7,.6,.6],[4.8+o*.3,s*(6.4+o),z-h*1.15,.1,.1,.6]],{chain:['hips','leg'+q],seg:9,k:9,n:3,side:[-s*.42,1,0],col:(p,n,u)=>u<.12?KD:u>.7||ab(p[1]-s*5.7)>2?KL:KB});
  B.tube(S,[[0,0,14.4,6.8,5],[0,0,14.8,7.3,5.4],[0,0,16.8,7.3,5.4],[0,0,17.3,6.7,5]],{...one('hips'),seg:20,k:8,n:2.7,col:(p,n)=>p[2]>16.6||p[2]<14.9?KL:KB});B.tube(S,[[5.4,-3.4,17.2,.5,.6],[5.9,-1.8,15.4,.6,1.2],[6,0,13.6,.7,1.6],[5.9,1.8,15.4,.6,1.2],[5.4,3.4,17.2,.5,.6]],{...one('hips'),seg:8,k:12,n:2.6,side:[1,0,0],col:KL});B.light(1,.8);B.gem('hips',[6.4,0,13.6],[0,0,1],3.6,1,i=>[0xe070ff,0xb040f0,0x8a28d0][i%3],{n:5,flat:.6});
  // the breast: two plates that meet at a ridge, and bands below them, each coming down to a point
  B.light(.34);B.tube(S,[[0,0,16,6,4.4],[.1,0,18,6.2,4.6],[.2,0,21,7,5.2],[.2,0,24.6,8.4,5.8],[-.1,0,27.6,8.8,5.6],[-.4,0,29.8,7,4.8],[-.6,0,31.4,4.2,3.8]],{...one('inner'),seg:22,k:16,n:2.6,col:(p,n)=>n[2]<-.3||p[0]<0&&ab(p[1])<.5?KD:p[0]<0&&fr(p[2]*.2)<.16?KD:p[0]>0&&p[2]<22?0x211f2c:KB});
  for(const s of [1,-1]){B.tube(S,[[4.9,s*.3,30,.4,.5],[6.5,s*2.2,28.4,.8,2.4],[6.6,s*3.2,26,.9,3.4],[6.2,s*3,23.6,.8,2.8],[6.2,s*1.2,21.6,.4,.6]],{...one('inner'),seg:11,k:13,n:2.7,side:[1,0,0],col:(p,n,u)=>u>.8||n[1]*s<-.8||n[2]<-.35?KL:n[2]>.35?K2:KB});B.tube(S,[[4.4,s*5.6,30.2,.5,.6],[5.6,s*3.2,30.4,.6,.7],[6.2,0,29,.6,.7]],{...one('inner'),seg:7,k:7,n:2.4,side:[1,0,0],col:KL})}
  for(const [z,w,x] of [[21.4,5.4,5.5],[19.4,5,5],[17.6,4.6,4.8]])B.tube(S,[[x-3,-w-1,z+1,.4,.9],[x-.5,-w*.6,z+.3,.6,1.05],[x+.25,0,z-.8,.7,1.15],[x-.5,w*.6,z+.3,.6,1.05],[x-3,w+1,z+1,.4,.9]],{...one('inner'),seg:8,k:12,n:3,side:[1,0,0],col:(p,n)=>n[2]<-.2?KD:n[2]>.4?KL:KB});
  // shoulders: three plates one over the other with thorns; arms with winged bracers
  for(const [q,s] of [['L',1],['R',-1]]){const P='pad'+q,Y=s*AY,k=s>0?1.1:1;B.light(.36);
    B.tube(S,[[0,Y+s*1.4,22.4,3.6*k,4.2*k],[0,Y+s*1.6,23,4.8*k,5*k],[0,Y+s*1.4,24.4,4.4*k,4.7*k],[0,Y+s*1.3,24.8,5*k,5.2*k],[0,Y+s*1,26.8,4.7*k,4.9*k],[0,Y+s*.8,27.2,5.1*k,5.3*k],[-.1,Y+s*.2,29.8,4.7*k,4.9*k],[-.2,Y-s*.8,32,3.2*k,3.6*k],[-.2,Y-s*1.6,33,1.2,1.6]],{...one(P),seg:15,k:23,n:2.5,col:(p,n)=>[23,24.8,27.2].some(z=>ab(p[2]-z)<.38)?KL:n[2]<-.15?KD:n[2]>.72?K2:KB});
    for(const [x,y,z,dx,dy,dz,w] of [[.4,2.6,31.6,.6,3.4,9.6,1.75],[-2.6,.6,32,-2,1,7.4,1.4],[1,5,27.6,1,6.4,5,1.5],[2.8,1,31.4,2,1,6,1.2]])spike(B,P,[[x,Y+s*(y-.6),z-.8],[x+dx*.45,Y+s*(y+dy*.62),z+dz*.42],[x+dx,Y+s*(y+dy),z+dz]],w*k,K2,KL);
    const A='arm'+q,L='el'+q,H='hd'+q;B.light(.34);B.tube(S,[[0,Y,28,2.7,2.8,0],[0,Y,24.6,2.9,3,0],[0,Y,22,2.5,2.6,.4],[0,Y,20.6,2.4,2.5,1]],{chain:[A,L],seg:11,k:8,n:2.6,col:(p,n)=>fr(p[2]*.5)<.26?KD:0x2a2440});
    B.tube(S,[[0,Y,22,2.7,2.8],[0,Y,21.4,3.4,3.5],[0,Y,20.8,3,3.1],[0,Y,17.6,2.5,2.6],[0,Y,16.6,2.9,3],[0,Y,15.8,2.5,2.6]],{...one(L),seg:12,k:12,n:2.8,col:(p,n)=>p[2]>21||p[2]<16.8?KL:plate(p,n)});
    for(const [z,l,x] of [[21,6.4,-.6],[19.2,5,-.8],[17.4,3.8,-1]])B.tube(S,[[x,Y+s*2.4,z,.5,1.3],[x-.5,Y+s*(2.8+l*.36),z+l*.5,.42,1],[x-1.2,Y+s*(2.8+l*.48),z+l*1.05,.06,.08]],{...one(L),seg:7,k:7,n:2.2,side:[1,0,0],col:(p,n,u)=>u>.5?KL:K2});hand(B,S,H,s,Y,K2,KD,true,1.32);for(let i=0;i<3;i++)spike(B,H,[[1.6-i*1.2,Y+s*1.4,15.8],[1.7-i*1.2,Y+s*3,16.2]],.55,KB,KL)}
  // the helmet: a slit like a T with two eyes in it, a crown of thorns and a violet stone, great horns
  B.light(.34);const slit=p=>p[0]>1.5&&(ab(p[1])<1.7&&p[2]<37.6||ab(p[1])<5&&p[2]>35.8+ab(p[1])*.2&&p[2]<38.6+ab(p[1])*.3);
  B.tube(S,[[2.6,0,29.6,1.8,2],[2,0,31,4.4,4.4],[1.3,0,33.4,5.6,5.8],[.8,0,36.4,6.2,6.5],[.3,0,39.6,6.4,6.6],[0,0,42,5.8,6],[-.3,0,44,3.8,4.2],[-.4,0,45,1.4,1.6]],{...one('head'),seg:24,k:24,n:2.5,col:(p,n)=>slit(p)?0x08060e:n[2]<-.4?KD:p[0]<-2&&fr(p[2]*.3)<.18?KD:KB});
  // cheek plates that leave the slit open, and a visor that comes down between the eyes
  for(const s of [1,-1]){B.tube(S,[[4.6,s*5,37,.5,.9],[5.9,s*3.9,35.2,.6,1.5],[6.4,s*2.9,32.8,.6,1.5],[6,s*2.2,30.4,.55,1.1],[5.5,s*1.8,28.8,.1,.14]],{...one('head'),seg:9,k:13,n:3,side:[1,0,0],col:(p,n)=>n[1]*s<-.45||n[2]>.6?KL:n[0]<.2?KD:K2});B.tube(S,[[7.7,s*.2,36.6,.3,.4],[7.3,s*1.5,38.9,.5,.7],[6.2,s*3.8,40,.6,.8],[3.4,s*5.8,41,.45,.6]],{...one('head'),seg:7,k:9,n:2.6,side:[1,0,0],col:KL})}
  B.light(1,1);for(const s of [1,-1]){const e=turned([6.75,s*2.9,37.3],1,s*.42);B.tube(e,[[.15,-1.6*s,-.35,.12,.15],[.35,-.5*s,-.05,.35,.6],[.3,.7*s,.4,.3,.55],[-.05,1.8*s,.9,.08,.1]],{...one('head'),seg:7,k:8,n:2,side:[1,0,0],col:(p,n)=>ab(p[1])<.7?0xffe0ff:0xf078ff})}
  B.light(.36);for(const s of [1,-1]){
    B.tube(S,[[-.4,s*5.2,40.4,2.1,2.1],[-.2,s*8.4,41,2,2],[.4,s*10.8,43.6,1.65,1.65],[.9,s*11,48,1.2,1.2],[.6,s*9.8,52,.75,.75],[-.4,s*10.4,55.6,.08,.08]],{...one('head'),seg:10,k:20,n:2.2,side:[1,0,0],col:(p,n,u)=>fr(u*9)<.24&&u<.7?KD:u>.8?0x8d89a8:n[0]>.4?KL:K2})}
  for(const [a,h,w] of [[0,13.4,1.35],[.62,8.6,1.05],[-.62,8.6,1.05],[1.25,10,1.05],[-1.25,10,1.05],[2.1,7,1],[-2.1,7,1]]){const x=cos(a)*5.4+.2,y=sin(a)*5.5;spike(B,'head',[[x,y,40.4],[x*1.12,y*1.08,41+h*.45],[x*1.04,y*1.04,41+h]],w,K2,0x8d89a8)}
  B.light(1,.8);B.gem('head',[6.5,0,39.6],[.12,0,1],3.8,1.05,i=>[0xf080ff,0xb040f0,0x8a28d0][i%3],{n:6,flat:.55});
  hole(B,'hole','spin',[-10.5,11.5,42],8.2,ft);for(let i=0;i<3;i++){const n='mote'+i,at=[0,0,20];b(n,'inner',at);B.light(1,1);B.block(S,n,...at,1.1,1.1,1.1,i%2?VM:VV,.7,.5)}
  // the axe: a violet shaft, a black crescent cracked with light and a burning edge
  const X0=.5,Y0=-AY;B.light(.36);B.tube(S,[[X0,Y0,30.4,.1,.1],[X0,Y0,28,1.2,1.2],[X0,Y0,27.2,.9,.9],[X0,Y0,14,.95,.95],[X0,Y0,-4,.95,.95],[X0,Y0,-13,1.2,1.2],[X0,Y0,-16.4,.1,.1]],{...one('axe'),seg:9,k:26,n:2.3,col:(p,n)=>p[2]>27.4||p[2]<-11?KL:fr(p[2]*.2+(p[0]-X0)*.3)<.16?0x7a4cc0:n[0]<-.4?0x2c1a50:0x45287a});
  B.light(.4);const E=[[-18.6,8,.1],[-15.4,7.9,2.5],[-11.2,7.3,5],[-6,7,6.8],[-.8,7.3,5],[3.4,7.9,2.5],[6.6,8,.1]];B.tube(S,E.map(([z,x,h],i)=>[X0+x,Y0,z,lp(.35,1,sin(i/6*PI)),h]),{...one('axe'),seg:16,k:32,n:1.7,side:[0,1,0],ax:[0,0,1],egg:.86,hot:new Set([0xff9cff,0xd05cff,0x9a4dff]),col:(p,n)=>{const x=p[0]-X0,z=p[2]+6,out=x-13.8+Math.pow(ab(z)/12.6,2)*5.7;return out>-1.1?0xff9cff:out>-2.3?0xd05cff:ab(sin(z*.62+sin(x*.9)*1.2))<.13&&x>2.4||ab(x-6.4-sin(z*.8)*1.3)<.26?0x9a4dff:out>-3.6?0x4a2c84:0x241b3a}});
  B.tube(S,[[X0-6.8,Y0,-6,.08,.1],[X0-3.4,Y0,-6,.6,1.8],[X0+1.4,Y0,-6,1.3,3.2]],{...one('axe'),seg:9,k:7,n:2,side:[0,1,0],col:(p,n,u)=>u<.4?KL:KB});B.light()}
const AXE=[[6.6,-6.6,18.6],[.34,-.86,-.26],[.22,.3,-.9]];

/* it holds the owner's weapon (weapons.js) in place of the one modelled with it */
const armed=M=>!!(M.arms&&M.arms.u.length),CLV=[[7.6,-8.4,17.5],[.62,.1,.5],[.5,0,-.86]];

export const MINIONS={
  'Bone Goliath':{make:boneGoliath,arm:'scythe',cut:['scythe'],fine:.74,own:['hammer'],mk:'swing',leg:4.4,calm:.5,bend:[-.42,-.3],hunch:.1,low:.2,top:50,
    tick(M,h,t,e,down){const j=M.j,p=(M.phase||0)*5,T=h.still?0:t,act=M.aK,f=M.flow,st=sin(M.stepPh||0)*M.wk;
      j.jaw.rotation.y=down?.4:.04+.5*act*(1-cl(((M.qs||0)-.6)*2.5))+.05*(1+sin(T*.9+p));
      for(const [q,s] of [['L',1],['R',-1]])j['pad'+q].rotation.set(s*.05*(1+sin(T*1.45+p))*.5,-.16*act,0);
      j.ragF.rotation.set(st*.05,Math.min(-.02,Math.min(M.legL.rotation.y,M.legR.rotation.y)*.8)+f*.08,0);j.ragB.rotation.set(st*.05,Math.max(.05,Math.max(M.legL.rotation.y,M.legR.rotation.y)*.65)+f*.34+sin(T*1.7+p)*.03,0);j.sideL.rotation.set(.06+.05*sin(T*1.5+p),f*.2,0);j.sideR.rotation.set(-.06-.05*sin(T*1.5+p+1),f*.2,0);
      if(!M.burns)M.burns=[['fH',21],['fL',15.5],['fR',15.5],['fS',8]].map(([n,h])=>({at:j[n],bones:[j[n],j[n+'x']],h,colour:'venom',k:1}));M.burns.forEach(b=>{b.flare=act>.3&&!down});flicker(j,['fH','fHx','fL','fLx','fR','fRx'],T,p,f*.6,down?.35:1);flicker(j,['fS','fSx'],T,p+2,0,down?.35:1);const g=down?.2:1+.12*sin(T*4.3+p)+.25*act;j.heart.scale.set(g,g,g*(1+.1*sin(T*7.7+p)));
      if(!down&&act>.01){const q=M.qs||0,y=lp(-.5,.62,soft((q-.12)/.55));M.inner.rotation.z+=y*act;M.head.rotation.z-=y*.75*act}},
    late(M,h,t,e,down){if(armed(M))held(M,h,t,e,M.j.scythe,HAM,q=>chop(q,.12),9,6.5,down);else held(M,h,t,e,M.j.scythe,SCY,reap,undefined,-6.5,down)}},
  'Toxin Grunt':{make:toxinGrunt,arm:'flask',cut:['flask'],own:['flask'],mk:'thrust',leg:2.9,calm:.6,bend:[-.6,-.5],hunch:.2,plant:1.25,low:.5,top:49,
    tick(M,h,t,e,down){const j=M.j,p=(M.phase||0)*5,T=h.still?0:t,w=M.wk,st=sin(M.stepPh||0)*w,i=M.fig.idle*(1-w);
      // it looks round, first over one shoulder and then the other, and shivers
      if(!down){const u=fr(T/6.4+p*.17)*6.4,g=soft((u-1.2)/.22)*(1-soft((u-2.5)/.3))-soft((u-3.5)/.2)*(1-soft((u-5.2)/.35));M.head.rotation.z+=.62*g*(i+.4*w);M.head.rotation.y-=.16-.08*ab(g);M.head.rotation.x+=.05*g;M.inner.rotation.z+=.1*g*i;M.inner.position.y+=sin(T*31)*.07*i}
      capeMoves(M,'cape',T,p,st);j.pouch.rotation.set(0,st*.16+M.flow*.12,0);j.knife.rotation.set(0,down?0:lp(-.45,-.05,M.aK),0)},
    late(M,h,t,e,down){const j=M.j,T=h.still?0:t,p=(M.phase||0)*5;if(down){j.flask.rotation.set(0,0,0);drift(j,'vap',3,T,[8,6,20],1,0,.4,.001);return}
      // the flask is held up, away from its face, and always upright
      const b=sin(T*1.45+p)*.3,H=[8.2-M.aK*2.4,8.8+M.aK*.6,21+b+sin((M.stepPh||0)*2)*.5*M.wk];armTo(M,1,H,1,.7);aim(M,j.flask,[-.12+sin(T*2.2+p)*.05-M.flow*.2,sin(T*1.7+p)*.06,-1],[1,0,0]);drift(j,'vap',3,T+p,[H[0]+.6,H[1],H[2]+2.6],9,1.2,.42)}},
  'Toxin Enforcer':{make:toxinEnforcer,arm:'hammer',cut:['hammer'],fine:.84,own:['cleaver'],mk:'heavy',leg:4.7,calm:.45,bend:[-.6,-.6],hunch:.08,low:.2,top:51,
    tick(M,h,t,e,down){const j=M.j,p=(M.phase||0)*5,T=h.still?0:t,st=sin(M.stepPh||0)*M.wk,act=M.aK;for(const [q,s] of [['L',1],['R',-1]])j['pad'+q].rotation.set(s*.03*(1+sin(T*1.45+p)),-.2*act,0);
      j.tank.rotation.set(st*.03,.012*sin(T*9+p)*(1-M.wk*.4),0);j.ragF.rotation.set(st*.05,Math.min(-.02,Math.min(M.legL.rotation.y,M.legR.rotation.y)*.8)+M.flow*.06,0);j.ragB.rotation.set(st*.05,Math.max(.05,Math.max(M.legL.rotation.y,M.legR.rotation.y)*.65)+M.flow*.26,0);
      const g=down?.001:1;drift(j,'puff',4,T+p,[-9.2,5,43],15,-3.4-M.flow*3,.36,g);drift(j,'fume',2,T+p,[-6.8,-1.7,46],8,1.6,.5,g);for(let i=0;i<3;i++){const u=fr(T*.55+i/3+p*.1);j['bub'+i].position.set(-.84+.4*u,-7.24-2.1*u+sin(i*2.4)*1.1,4.2+8*u);j['bub'+i].scale.setScalar(Math.max(.001,sin(u*PI)*(.6+.3*i)))}
      if(!down){M.head.rotation.z+=sin(T*.5+p)*.12*(1-act);if(act>.01){const y=lp(-.22,.16,soft(((M.qs||0)-.12)/.5));M.inner.rotation.z+=y*act}}},
    late(M,h,t,e,down){if(armed(M))held(M,h,t,e,M.j.hammer,CLV,q=>chop(q,.12),undefined,undefined,down);else held(M,h,t,e,M.j.hammer,HAM,q=>chop(q,.12),13,6.5,down)}},
  Voidling:{make:voidling,arm:'claw',own:['knife'],mk:'swing',leg:2.6,calm:.7,bend:[-.5,-.62],hunch:.36,plant:1.4,low:1.4,top:52,
    tick(M,h,t,e,down){const j=M.j,p=(M.phase||0)*5,T=h.still?0:t,w=M.wk,act=M.aK,rest=down?0:1-act,f=M.flow;
      // it creeps: the head low and forward, the arms trailing behind as it runs, a swipe with both claws
      if(!down){M.head.rotation.y-=.3;M.head.rotation.x+=sin(T*.8+p)*.1*(1-w);M.armL.rotation.x+=.24*rest;M.armR.rotation.x-=.24*rest;M.armL.rotation.y+=lp(-.12,.5,w)*rest;M.armR.rotation.y+=lp(-.12,.5,w)*rest;if(act>.01){const [k,q]=strike(M,h,e),u=soft((q-.1)/.5);M.armL.rotation.y=lp(M.armL.rotation.y,lp(-2.2,-.5,soft((q-.28)/.45)),k);M.armL.rotation.x=lp(M.armL.rotation.x,lp(.7,-.35,u),k);M.armR.rotation.x=lp(M.armR.rotation.x,lp(-.7,.35,u),k)}}
      for(const [n,k,a] of [['wisp',0,.1],['wisp2',.9,.18],['wisp3',1.8,.3]])j[n].rotation.set(sin(T*2.1+p-k)*a,f*.3+sin(T*1.6+p-k)*a*.7,0);
      const c=[7+sin(T*.9+p)*1.2-f*5,11.6+cos(T*.7+p),27+sin(T*1.3+p)*1.3];j.hole.position.set(...c);j.spin.rotation.x=-T*2.2;j.hole.rotation.y=-M.body.rotation.y;j.hole.scale.setScalar(down?.001:1+.05*sin(T*5+p)+.25*act);
      for(let i=0;i<4;i++){const u=fr(T*.22+i/4+p*.13),a=i*1.7+T*.4+p,s=j['mote'+i];s.position.set(cos(a)*(8+i*1.6),sin(a)*(9+i*1.6),2+u*30);s.rotation.set(0,0,-a*.2);s.scale.setScalar(Math.max(.001,down?.001:sin(u*PI)))}}},
  'Void Goliath':{make:voidGoliath,cut:['axe'],fine:.82,own:['fist'],mk:'heavy',leg:4.2,calm:.4,bend:[-.5,-.5],hunch:.03,low:.1,top:56,
    tick(M,h,t,e,down){const j=M.j,p=(M.phase||0)*5,T=h.still?0:t,st=sin(M.stepPh||0)*M.wk,act=M.aK;for(const [q,s] of [['L',1],['R',-1]])j['pad'+q].rotation.set(s*.03*(1+sin(T*1.45+p)),-.2*act,0);
      j.ragF.rotation.set(st*.05,Math.min(-.02,Math.min(M.legL.rotation.y,M.legR.rotation.y)*.8)+M.flow*.08,0);j.ragB.rotation.set(st*.05,Math.max(.05,Math.max(M.legL.rotation.y,M.legR.rotation.y)*.65)+M.flow*.34+sin(T*1.7+p)*.03,0);
      j.hole.position.set(-10.5-M.flow*2,11.5+sin(T*.6+p)*.8,42+sin(T*.9+p)*1.1);j.hole.scale.setScalar(down?.001:1+.03*sin(T*4+p)+.16*act);j.spin.rotation.x=-T*(1.1+2*act);
      for(let i=0;i<3;i++){const u=fr(T*.2+i/3+p*.13),a=i*2.1+T*.35+p,s=j['mote'+i];s.position.set(cos(a)*15,sin(a)*16,3+u*36);s.scale.setScalar(Math.max(.001,down?.001:sin(u*PI)))}
      if(!down&&act>.01){const y=lp(-.34,.24,soft(((M.qs||0)-.12)/.5));M.inner.rotation.z+=y*act;M.head.rotation.z-=y*.7*act}},
    late(M,h,t,e,down){if(armed(M)){/* fists: its arms are free, without the turns the axe left in them */if(!M.freed){M.freed=1;for(const q of [M.elL,M.elR])q.rotation.set(0,q.rotation.y,0)}return}/* at rest its right hand is close to the blade; it slides down the shaft for the blow */M.j.axe.position.z=-14+(down?0:5*(1-M.aK));held(M,h,t,e,M.j.axe,AXE,q=>chop(q,.5,102),-7.5,-6.5,down)}}
};
