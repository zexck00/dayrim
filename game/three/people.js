/* Villagers and minions drawn anew (docs/VILLAGERS_MINIONS_BOSSES_PLAN.md, Z-284), after the owner's cards. A body is modelled with the animals' tools
   (sculpt in beasts.js) round the joints of the 40 heroes (FIG in women.js): the same shoulders, hips, elbows and knees, so it takes every shared pose
   (poseAnim, poseLife) and the heroes' walk (grace, graceLimbs). All of it is one skinned mesh, so a villager or a minion is one draw; what it holds is
   modelled with it. Drawing only. Same axes as voxel.js: x forward, y to the left of the picture when they face you, z up, feet at z 0.
   PEOPLE: name to {make(S,o) builds it, own: the weapon that is part of it, fig: how it stands and walks, tick(M,h,t,E): what moves besides} */
import {Bone,Group,Vector3,Quaternion,Euler} from '../vendor/three.module.js';
import {sculpt,space,skinned,shade,blend} from './beasts.js';
import {FIG,grace,graceLimbs,reachTo} from './women.js';
import {LITE,setFoe} from './joined.js';
import {hand,joints} from './figure.js';
import {MINIONS} from './minions.js';

const PI=Math.PI,TAU=PI*2,sin=Math.sin,cos=Math.cos,ab=Math.abs,cl=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),lp=(a,b,k)=>a+(b-a)*k,soft=k=>{k=cl(k);return k*k*(3-2*k)},fr=v=>v-Math.floor(v),rnd=i=>fr(sin(i*127.1+311.7)*43758.5453);
const SKIN=.4,CLOTH=.3,V=new Vector3(),QA=new Quaternion(),QB=new Quaternion(),E0=new Euler();

/* ---- the Skeleton: bare bones, a ragged loincloth, a rusty notched blade and green light in the eyes ---- */
const BN=0xc2b792,BD=0x978a68,BK=0x6c6148,DK=0x1a1712,EYEG=0x34e060,EYEW=0xd8ffd8,RAG=[0x6b6450,0x565040,0x7d7560];
function skeleton(B,o={}){const S=space([0,0,0],[0,0,0],1),b=B.bone,LX=3.1;joints(B,LX);b('jaw','head',[-.4,0,35.4]);b('blade','hdR',[.5,-FIG.arm,14.3]);b('ragF','hips',[3.2,0,14.4]);b('ragB','hips',[-3,0,14.4]);b('smoke','head',[6.4,5.2,40]);b('smoke2','smoke',[5.6,8.4,43.4]);b('smoke3','smoke2',[5,9.2,48]);for(let i=0;i<3;i++)b('spark'+i,'inner',[0,0,20]);
  const one=n=>({chain:[n]}),bone=(p,n)=>n[2]<-.5?BK:n[2]<-.05?BD:BN,rod=(c,rows,o={})=>B.tube(S,rows,{chain:c,seg:7,n:2,col:bone,k:rows.length,...o}),knob=(c,x,y,z,r,q=1)=>B.ball(S,c,x,y,z,r,r*q,r,bone,8);
  B.light(.42);
  // the skull: a high round crown, deep sockets, a nose hole, cheekbones and a row of teeth
  const crack=(y,z)=>ab(y+2.6-sin(z*2.4)*.55-(z-44)*.5)<.26&&z>42.6&&z<46.6,sock=(y,z,k=1)=>{const a=ab(y)-3.45,c=z-39.1+a*.22*Math.sign(1);return a*a/(6.6*k)+c*c/(6.4*k)<1},hole=p=>p[0]>3&&(sock(p[1],p[2])||ab(p[1])<(36.9-p[2])*.62&&p[2]>34.9&&p[2]<36.8);
  B.tube(S,[[2.2,0,32.9,3.9,3.7],[1.9,0,34,4.9,4.6],[1.1,0,35.8,6.2,6.2],[.4,0,37.8,7.5,7.5],[0,0,40.4,8.5,8.3],[-.3,0,43,8.5,8.3],[-.6,0,45.4,7.2,7.1],[-.7,0,47,4.7,4.8],[-.8,0,47.8,1.8,1.9]],{chain:['head'],seg:26,k:24,n:2.45,col:(p,n)=>hole(p)?DK:crack(p[1],p[2])&&p[0]>1?BK:n[2]<-.45||p[0]<-5&&p[2]<37?BD:p[0]<3.4&&p[0]>.4&&p[2]<40.6&&p[2]>37.6&&ab(p[1])>7?BD:BN});
  for(const s of [1,-1]){// brows, cheekbones and the light in the sockets
    B.tube(S,[[7.8,s*.8,41.4,.4,.5],[7.9,s*2.6,41.9,.7,.7],[7,s*4.9,41.8,.65,.7],[5.4,s*6.6,40.7,.35,.4]],{chain:['head'],seg:7,k:7,n:2.2,col:BN,side:[0,0,1]});
    B.tube(S,[[6,s*3.3,35.9,.5,.5],[6.1,s*4.5,36.4,.85,.8],[4.6,s*6.1,37,.7,.7],[2.4,s*7.2,37.8,.35,.45]],{chain:['head'],seg:7,k:7,n:2.2,col:(p,n)=>n[2]<-.3?BD:BN,side:[0,0,1]});
    B.light(1,1);B.ball(S,'head',6.75,s*3.45,39.1,1.1,1.75,1.75,EYEG,10);B.ball(S,'head',7.6,s*3.45,39.2,.55,.85,.85,EYEW,8);B.light(.42)}
  for(let i=-3;i<=3;i++)B.tube(S,[[6-ab(i)*.34,i*1.12,34,.5,.55],[6.1-ab(i)*.36,i*1.12,33,.5,.5],[6-ab(i)*.36,i*1.12,31.9,.36,.34]],{chain:['head'],seg:6,k:3,n:3,col:i%2?BN:shade(BN,1.06)});
  B.light(.1);B.ball(S,'head',2.4,0,33,3.4,4.3,2.2,DK,9);B.light(.42);
  // the jaw hangs from under the ears; its own teeth stand on it
  B.tube(S,[[-.2,5.7,36.4,.6,.7],[.5,5.1,33.4,1,.75],[2.6,4.3,31.3,1.25,.8],[5.2,2.3,30.3,1.25,.85],[5.9,0,30.2,1.3,.95],[5.2,-2.3,30.3,1.25,.85],[2.6,-4.3,31.3,1.25,.8],[.5,-5.1,33.4,1,.75],[-.2,-5.7,36.4,.6,.7]],{chain:['jaw'],seg:8,k:17,n:2.4,col:bone,side:[0,0,1]});
  for(let i=-2;i<=2;i++)B.tube(S,[[5.3-ab(i)*.45,i*1.05,30.9,.48,.48],[5.2-ab(i)*.45,i*1.05,32.2,.34,.34]],{chain:['jaw'],seg:6,k:2,n:3,col:shade(BN,1.04)});
  // neck and spine, bone by bone
  for(let i=0;i<3;i++)B.ball(S,i>1?'head':'inner',-.9,0,28.7+i*1.5,1.5,1.35,.85,bone,8);
  for(let i=0;i<7;i++){const z=16.4+i*1.75,x=-1.1-sin(i/6*PI)*1.5;B.ball(S,i<2?'hips':'inner',x,0,z,1.35,1.45,.95,bone,8);if(!LITE.now)B.tube(S,[[x-1,0,z,.4,.5],[x-2.5,0,z-.5,.2,.25]],{...one(i<2?'hips':'inner'),seg:5,k:2,n:2,col:BD})}
  // the ribs, on the dark inside of the chest
  B.light(.08);B.tube(S,[[-.2,0,20.4,1.8,1.2],[-.1,0,22,3.9,2.7],[0,0,24.4,4.5,3],[-.2,0,26.6,3.9,2.6],[-.4,0,27.8,2,1.4]],{...one('inner'),seg:10,k:7,n:2.4,col:DK});B.light(.42);
  [[27.2,.86,1],[25.3,1,1],[23.4,1.04,1],[21.6,.98,.86],[20,.84,.5]].forEach(([z,w,f],i)=>{for(const s of [1,-1])rod(['inner'],f>.8?[[-3,s*.7,z+.7,.55,.5],[-2.9,s*3.6*w,z+.8,.62,.5],[-.4,s*5.7*w,z+.2,.7,.5],[2.4,s*4.9*w,z-.7,.72,.5],[4.1,s*2.6*w,z-1.2,.7,.5],[4.5,s*.7,z-1,.62,.5]]:[[-3,s*.7,z+.7,.5,.5],[-2.7,s*3.4*w,z+.7,.6,.5],[-.2,s*5.4*w,z+.1,.6,.5],[2.4,s*4.4*w,z-.9,.3,.3]],{k:f>.8?11:7,side:[0,0,1],seg:6})});
  B.tube(S,[[4.5,0,28,1.35,.6],[4.8,0,26.2,.95,.6],[4.9,0,23.4,.85,.55],[4.7,0,20.9,.7,.5],[4.5,0,19.9,.25,.25]],{...one('inner'),seg:8,k:8,n:3,col:bone});
  for(const [q,s] of [['L',1],['R',-1]]){const Y=s*FIG.arm,A='arm'+q,L='el'+q,H='hd'+q;
    rod(['inner'],[[4,s*.9,28.1,.6,.55],[3.2,s*3.4,28.9,.6,.55],[1,s*6,28.9,.7,.6],[.2,s*7,28.6,.7,.6]],{k:7,side:[0,0,1]});B.tube(S,[[-3.4,s*2.4,23.4,.4,.35],[-3.5,s*3.4,25.6,1.4,.4],[-3.1,s*4.3,27.6,2,.45],[-2,s*6,28.5,.9,.5]],{...one('inner'),seg:8,k:6,n:2.4,col:bone});
    // arms: one bone above the elbow, two below, and a hand with fingers
    knob(A,0,Y,28.1,1.75);rod([A],[[0,Y,27.4,1.05,1.05],[0,Y,25.6,.8,.8],[0,Y,23.6,.78,.78],[0,Y,22.3,1.15,1.1]],{k:6});knob(L,0,Y,21.8,1.4);for(const k of [1,-1])rod([L],[[0,Y+k*.75,21,.62,.62],[0,Y+k*.95,18.8,.5,.5],[.1,Y+k*.75,16.4,.62,.62]],{k:5,seg:6});
    B.ball(S,H,.2,Y,14.9,1.35,1.5,1.35,bone,8,2.6);const g=s<0;for(let i=0;i<4;i++){const x=1.5-i*.95;rod([H],g?[[x*.4+1.1,Y-1.2+i*.8,14.8,.42,.42],[2.6,Y-1.2+i*.8,14,.45,.45],[2.3,Y-1.2+i*.8,12.8,.42,.42],[.9,Y-1.2+i*.8,12.5,.36,.36]]:[[.4+(i-1.5)*.25,Y-1.35+i*.9,14,.44,.44],[.7,Y-1.5+i*1,12.4,.4,.4],[1.3,Y-1.5+i*1,10.9,.36,.36],[1.9,Y-1.5+i*1,10,.24,.24]],{k:5,seg:5})}rod([H],[[.6,Y-s*1.1,14.9,.45,.45],[1.9,Y-s*1.7,14.1,.42,.42],[2.6,Y-s*1.4,g?13.4:12.8,.34,.34]],{k:4,seg:5});
    // legs: thigh, a big knee, shin and its thin neighbour, a long foot with toes
    const y=s*LX,T='leg'+q,K='kn'+q,F='an'+q;knob(T,0,y*.98,13.2,1.65);rod([T],[[0,y,12.6,1.2,1.2],[.1,y,10.6,.88,.9],[.1,y,8.8,.9,.92],[.1,y,7.4,1.35,1.35]],{k:7});knob(K,.35,y,6.9,1.65,1.05);rod([K],[[.1,y,6,1.15,1.15],[0,y,4.4,.78,.8],[0,y,2.4,.95,.95]],{k:6});if(!LITE.now)rod([K],[[-.8,y+s*.9,5.7,.42,.42],[-.7,y+s*.8,2.5,.45,.45]],{k:3,seg:5});
    B.tube(S,[[-1.9,y,.95,.95,.8],[-.6,y,1.5,1.2,1.35],[1.4,y,1.15,1.35,.95],[3.2,y,.7,1.5,.62]],{chain:[F],seg:9,k:7,n:2.4,col:bone});for(let i=0;i<4;i++)rod([F],[[2.8,y-1.15+i*.77,.75,.42,.42],[4.2,y-1.3+i*.87,.65,.42,.42],[5.2,y-1.35+i*.9,.4,.3,.3]],{k:4,seg:5})}
  // the hips and what is left of a cloth
  B.ball(S,'hips',-1.1,0,14.9,1.7,2.4,1.6,bone,9);for(const s of [1,-1])rod(['hips'],[[-1.6,s*1.4,14.4,1.4,.8],[-1.2,s*3.6,16,1.5,.85],[1,s*4.6,16.2,1.1,.8],[2.7,s*3.4,15,.9,.7],[3,s*1.2,13.8,.8,.7],[3,0,13.7,.8,.7]],{k:10,side:[0,0,1],seg:8});
  B.light(CLOTH);const rag=(p,n)=>fr(ab(p[1])*.31+p[2]*.05)<.36?RAG[1]:n[2]>.5?RAG[2]:RAG[0];
  B.tube(S,[[.1,0,15.6,4.9,3.4],[.1,0,14.6,5.4,3.9],[.1,0,13.3,5.5,4],[.1,0,12.5,5.3,3.8]],{...one('hips'),seg:20,k:5,n:2.6,col:rag});
  const strip=(bn,x,y,w,l,c,dx,dy)=>B.tube(S,[[x,y,14.4,w,.45],[x+dx*.35,y+dy*.4,14.4-l*.4,w*1.02,.42],[x+dx*.75,y+dy*.8,14.4-l*.75,w*.72,.36],[x+dx,y+dy,14.4-l,.12,.14]],{chain:[bn],seg:7,k:7,n:2.6,col:c,side:[ab(y)>5?1:0,ab(y)>5?0:1,0]});
  [[-3.5,1.5,5.4],[-1.7,1.6,7.6],[.2,1.5,9],[1.9,1.6,6.4],[3.6,1.5,7.4]].forEach(([y,w,l],i)=>{strip('ragF',3.7-ab(y)*.12,y,w,l,RAG[i%3],1,y*.12);strip('ragB',-3.5+ab(y)*.12,-y,w,l*.92,RAG[(i+1)%3],-1.1,-y*.12)});for(const s of [1,-1])for(const x of [-1.8,.2,2.1])strip('hips',x,s*5.3,1.2,x>1?5.6:4.2,RAG[x>1?0:1],0,s*.8);
  if(!o.bare){// (bare: it holds the owner's own blade, weapons.js)
  // the blade: rust with a bright notched edge, along the hand; the edge looks forward when the arm hangs
  const X=.5,Y=-FIG.arm,rust=[0x8a4a22,0x6a3418,0xa86430],B1=(p,n,u)=>p[0]>X+.95+sin(p[2]*1.9)*.3?0xbfc4c0:sin(p[2]*.9+p[0]*1.3)>.62?rust[1]:sin(p[2]*.6-p[0]*.9+2)>.78?0x8e9490:p[0]<X-1?rust[2]:rust[0];
  B.light(.3);B.tube(S,[[X,Y,16.4,.75,.75],[X,Y,15.8,1,1.05],[X,Y,15.2,.72,.75],[X,Y,12.2,.72,.75]],{...one('blade'),seg:8,k:7,n:2.4,col:(p,n,u)=>u<.25?rust[1]:fr(p[2]*.9)<.4?0x3a2618:0x54371f});
  B.tube(S,[[X-2.6,Y,12.5,.5,.45],[X-1.4,Y,12,.75,.6],[X+1.4,Y,12,.75,.6],[X+2.8,Y,11.6,.5,.45]],{...one('blade'),seg:8,k:6,n:3,side:[0,1,0],col:(p,n)=>n[2]>.4?rust[2]:rust[1]});
  const e=[[11.6,1.25,0],[10.2,1.35,.05],[8.8,1.5,.1],[8.1,1.05,-.3],[7.3,1.6,.2],[5.6,1.75,.3],[4.9,1.25,-.15],[4.1,1.85,.4],[2.2,1.95,.5],[1.5,1.5,.15],[.7,2,.62],[-1.2,1.9,.75],[-3,1.45,.95],[-4.6,.85,1.3],[-5.8,.14,1.75]];
  B.tube(S,e.map(([z,w,x])=>[X+x,Y,z,.42-(11.6-z)*.012,w]),{...one('blade'),seg:10,k:38,n:1.5,ax:[0,0,-1],col:B1});}
  // green smoke from one eye, and sparks that float round it
  B.light(1,1);[['smoke',[[6.6,4.6,39.6,.8,.8],[6.4,7,41,1.15,1],[5.6,8.4,43.6,1.3,1.1]]],['smoke2',[[5.6,8.4,43.2,1.3,1.1],[5.2,7.6,45.6,1.1,1],[5,9.2,48.2,.85,.8]]],['smoke3',[[5,9.2,47.8,.85,.8],[5,10.6,50,.65,.6],[4.6,9.4,53,.1,.1]]]].forEach(([n,r],i)=>B.tube(S,r,{chain:[n],seg:6,k:5,n:2,col:i?EYEG:0x86ff9e}));
  for(let i=0;i<3;i++)B.ball(S,'spark'+i,0,0,20,.6,.6,.9,i%2?0x86ff9e:EYEG,6);B.light()}

/* ---- the Clerk: glasses, a light blue shirt with a navy tie, grey trousers, a watch and a brown briefcase ---- */
function clerk(B,o={}){const S=space([0,0,0],[0,0,0],1),b=B.bone,LX=2.7,sk=o.s||0xf0b48c,sd=shade(sk,.82),hr=o.h||0x5e4028,hd=shade(hr,.68),hl=blend(hr,0xffd8a8,.24),sh=o.t||0xb2cbec,s2=shade(sh,.84),s3=blend(sh,0xffffff,.5),tie=o.t2||0x24386e,tr=o.b||0x565766,t2=shade(tr,.78),one=n=>({chain:[n]});joints(B,LX);b('bag','hdR',[.3,-FIG.arm,13.8]);b('lip','head',[6.6,0,33]);
  // trousers with a pressed crease, and polished shoes
  B.light(CLOTH);B.tube(S,[[0,0,16.4,5,3.5],[0,0,15,5.5,3.9],[0,0,13,5.5,3.95],[-.1,0,11.6,4.7,3.6]],{...one('hips'),seg:18,k:6,n:3,col:(p,n)=>n[2]<-.4||ab(p[1])<.3&&p[0]>0?t2:tr});
  for(const [q,s] of [['L',1],['R',-1]]){const y=s*LX,ch=['leg'+q,'kn'+q];
    B.tube(S,[[0,y,14,2.6,3.3,0],[.05,y,11.8,2.75,3.2,0],[.15,y,9,2.5,2.8,0],[.2,y,7,2.35,2.6,.5],[-.05,y,5,2.2,2.5,1],[0,y,2.9,2.25,2.65,1],[.15,y,1.7,2.3,2.8,1]],{chain:ch,seg:13,k:14,n:2.9,col:(p,n)=>ab(p[1]-y)<.24&&n[0]>.3?blend(tr,0xffffff,.16):n[0]<-.55||n[1]*s<-.75?t2:tr});
    B.tube(S,[[-2.3,y,1.25,1.3,.95],[-1.3,y,1.45,1.75,1.35],[.6,y,1.5,1.8,1.4],[2.6,y,1.15,1.85,1.05],[4.2,y,.95,1.7,.85],[5.2,y,.8,.9,.5]],{...one('an'+q),seg:12,k:11,n:2.8,col:(p,n)=>p[2]<.55?0x15141a:n[2]>.75&&p[0]>2.6?0x5a5560:0x2b2831})}
  // the shirt: a flat front with a row of buttons, folds over the belt
  B.tube(S,[[0,0,15.4,5.2,3.7],[0,0,16.6,5.6,4],[.1,0,19,5.6,4],[.2,0,22,6,4.2],[.2,0,25,6.5,4.3],[0,0,27.2,6.5,3.9],[-.2,0,28.7,5.2,3.3],[-.3,0,29.8,3.2,2.7]],{chain:['inner'],seg:20,k:18,n:3,col:(p,n)=>n[2]<-.35||p[2]<17.2&&fr(p[1]*.37+.2)<.24||ab(p[1])>4.7&&p[2]<25&&fr(p[2]*.21+p[0]*.1)<.2?s2:sh});
  B.tube(S,[[0,0,15,5.65,4.1],[0,0,15.9,5.65,4.1]],{...one('hips'),seg:18,k:2,n:3,col:0x4a2a1e,open:1});B.block(S,'hips',4.15,0,15.45,.7,2.5,1.9,0xc9ccd2);B.block(S,'hips',4.3,0,15.45,.6,1.4,.9,0x4a2a1e);
  // neck, collar and tie
  B.light(SKIN);B.tube(S,[[-.2,0,27.6,2.5,2.4],[0,0,30.4,2.4,2.4],[.2,0,32,2.6,2.6]],{chain:['inner','head'],seg:10,k:4,n:2.4,col:sd});B.light(CLOTH);
  for(const s of [1,-1]){B.tube(S,[[-2.7,s*.4,30.6,1.15,.45],[-1.2,s*2.9,30.4,1.2,.5],[1.4,s*3.1,29.7,1.3,.5],[3.3,s*1.7,28.8,1.25,.5],[4.4,s*1.9,27.5,.5,.35]],{...one('inner'),seg:8,k:10,n:3,side:[0,0,1],col:s3})}
  B.tube(S,[[3.7,0,29,.95,.75],[4,0,28.2,1.2,.95],[4.1,0,27.3,.75,.7]],{...one('inner'),seg:8,k:4,n:3,col:shade(tie,1.2)});B.tube(S,[[4.3,0,27.6,.8,.45],[4.75,0,25,1.2,.45],[4.75,0,21.6,1.45,.45],[4.55,0,18.6,1.75,.45],[4.45,0,17.3,1.5,.42],[4.4,0,16,.12,.2]],{...one('inner'),seg:8,k:15,n:3,col:(p,n)=>fr((p[2]+p[1])*.24)<.2?shade(tie,1.55):p[1]*1>.95?shade(tie,.75):tie});
  // sleeves with cuffs, hands, and a watch on the left wrist
  for(const [q,s] of [['L',1],['R',-1]]){const Y=s*FIG.arm,ch=['arm'+q,'el'+q],H='hd'+q;B.light(CLOTH);
    B.tube(S,[[0,Y-s*1.4,29,1.4,1.8,0],[0,Y-s*.3,28.2,2.35,2.5,0],[0,Y,26,2.3,2.45,0],[0,Y,23.4,2.05,2.2,0],[-.1,Y,21.6,2.05,2.2,.5],[.05,Y,19.4,1.95,2.05,1],[.1,Y,17,1.8,1.85,1]],{chain:ch,seg:12,k:15,n:2.8,col:(p,n)=>n[1]*s<-.7||ab(p[2]-21.9)<.35&&n[0]>0||ab(p[2]-20.5)<.25&&n[0]>.4?s2:sh});
    B.tube(S,[[.1,Y,17.2,1.95,2],[.1,Y,16,2.05,2.1]],{...one('el'+q),seg:12,k:2,n:2.8,col:s3});B.light(SKIN);
    hand(B,S,H,s,Y,sk,sd,s<0);
    if(s>0){B.light(.35);B.tube(S,[[.15,Y,16,1.55,1.75],[.15,Y,15.1,1.6,1.8]],{...one(H),seg:10,k:2,n:2.6,col:0x2a2b33});B.ball(S,H,.2,Y+1.65,15.55,.95,.4,.95,0xb8c2cc,8,2.4,[0,1,0]);B.block(S,H,.2,Y+2.02,15.55,1.1,.25,1.1,0xe8f4ff)}}
  // the head: a long face with a chin, ears, a straight nose
  B.light(SKIN);B.tube(S,[[2.3,0,30,2.4,2.6],[1.7,0,30.9,4,4.2],[1,0,32.6,5.5,5.8],[.5,0,35,6.5,6.8],[.2,0,38,7,7.2],[0,0,41,7.1,7.2],[-.2,0,44,6.5,6.7],[-.4,0,46,4.4,4.8],[-.4,0,46.9,1.6,1.8]],{chain:['head'],seg:22,k:20,n:2.8,col:(p,n)=>p[0]>3&&ab(p[1]-.2)<1.75&&ab(p[2]-33.15-ab(p[1])*.06)<.24?shade(sk,.42):p[0]>3&&ab(p[1])<1.1&&ab(p[2]-32.1)<.2||n[2]<-.72?sd:sk});
  for(const s of [1,-1]){B.ball(S,'head',.2,s*7.2,37.4,1.35,.8,1.9,sk,9);B.ball(S,'head',.5,s*7.75,37.3,.7,.35,1,sd,7)}
  B.tube(S,[[6.8,0,38.6,.7,.5],[7.4,0,37,.85,.7],[8.1,0,35.8,1.2,.8],[7.2,0,35.1,1.1,.5]],{...one('head'),seg:8,k:7,n:2.3,col:(p,n)=>n[2]<-.35||n[1]>.72?sd:shade(sk,1.04)});
  // an open mouth, for the talk box: out of sight inside the head until h.talk
  B.light(.1);B.block(S,'lip',6.4,0,33,.7,3.1,2.2,0x4a1a20);B.block(S,'lip',6.5,0,33.8,.7,2.5,.6,0xf6f3ee);B.light(SKIN);
  // eyes behind thick black frames
  for(const s of [1,-1]){const y=s*3.05;B.light(.5);B.block(S,'head',7.25,y,37.9,.6,3.9,3,0xe6f2f8);B.block(S,'head',7.62,y-s*.25,37.75,.25,1.55,2.2,0x3a2c24);B.block(S,'head',7.72,y-s*.25+.35,38.35,.2,.6,.7,0xffffff);B.light(.15);
    for(const z of [36.2,39.6])B.tube(S,[[7.75,y-2.25,z,.42,.45],[7.95,y,z,.42,.45],[7.75,y+2.25,z,.42,.45]],{...one('head'),seg:6,k:3,n:3,side:[0,0,1],col:0x17161b});for(const d of [-2.25,2.25])B.block(S,'head',7.75,y+d,37.9,.85,.8,3.9,0x17161b);
    B.tube(S,[[7.6,s*5.2,38.6,.4,.35],[4.4,s*7.35,38.6,.4,.35],[.6,s*7.85,38.5,.4,.3]],{...one('head'),seg:6,k:5,n:3,side:[0,0,1],col:0x17161b});B.light(SKIN);
    B.tube(S,[[7.5,s*1.5,41.1,.4,.4],[7.7,s*3.2,41.7,.62,.45],[6.9,s*5.1,41.2,.35,.4]],{...one('head'),seg:6,k:5,n:2.6,side:[0,0,1],col:hd})}
  B.light(.15);B.block(S,'head',8.1,0,38.5,.6,1.9,.7,0x17161b);
  // short hair, parted on one side and combed over
  B.light(.34);const strand=(p,n)=>{const a=fr(Math.atan2(p[1],p[0]+2)*2.4+p[2]*.02);return p[2]>39&&a<.09?hd:n[2]<-.3||p[2]<34.6?hd:p[2]>44.5&&a>.8?hl:hr};
  B.tube(S,[[-4,0,33.4,4.7,3],[-3.2,0,35,6.6,4.7],[-2.2,0,37.6,7.5,6],[-1.5,0,41,7.9,7],[-1.1,0,44,7.7,7.4],[-.9,0,46.4,6.2,6.5],[-.9,0,48,3.6,4.2],[-.9,0,48.7,1.4,1.6]],{...one('head'),seg:22,k:18,n:2.7,col:strand});
  for(const s of [1,-1])B.tube(S,[[1.7,s*7,42.4,1.3,.7],[2.2,s*7.2,40,1.1,.6],[1.9,s*7.2,37.8,.7,.45]],{...one('head'),seg:7,k:5,n:2.6,side:[1,0,0],col:hd});
  for(let i=0;i<7;i++){const k=i/6,y0=4.6-k*1.2,x0=-3+k*7.2;B.tube(S,[[x0-1.6,y0+.6,46.6-k*1.6,.6,.7],[x0+.6,y0-1.4,48.6-k*2.1,1.35,1.15],[x0+1.7,y0-4.6,48.4-k*2.7,1.55,1.25],[x0+1.6,y0-8,46.5-k*2.5,1.35,1.1],[x0+.6,y0-10.6,43.6-k*1.3,.5,.45]],{...one('head'),seg:8,k:12,n:2.3,side:[1,0,.2],col:i%3===1?hl:i%2?hr:shade(hr,.88)})}
  B.tube(S,[[4,5.6,45,1,.9],[6,4.4,45.2,1.25,1],[6.9,1.6,44.7,1.3,1],[6.7,-1.8,43.9,1.2,.9],[5.4,-4.9,42.9,.4,.4]],{...one('head'),seg:8,k:12,n:2.3,side:[0,0,1],col:hr});
  // the briefcase, hanging from the fist
  const y=-FIG.arm-.1,le=0x7a4028;B.light(CLOTH);B.tube(S,[[.3,y,10.9,1.15,4.4],[.3,y,10.3,1.6,5.1],[.3,y,6.6,1.7,5.2],[.3,y,3.4,1.7,5.2],[.3,y,2.7,1.3,4.7]],{...one('bag'),seg:16,k:11,n:7,col:(p,n)=>ab(p[2]-8.6)<.24?shade(le,.5):ab(p[0]-.3)>4.4||p[2]>10.2||p[2]<3.5?shade(le,1.28):le});
  for(const x of [-2.4,3]){B.block(S,'bag',x,y,8.5,1,3.8,1.5,0xd8b45a)}B.tube(S,[[-1.5,y,10.8,.45,.45],[-1.2,y,12.2,.5,.45],[.3,y,12.6,.55,.5],[1.8,y,12.2,.5,.45],[2.1,y,10.8,.45,.45]],{...one('bag'),seg:7,k:10,n:2.6,side:[0,1,0],col:shade(le,.62)});B.light()}

/* how each stands and moves. bend: how far the elbows are bent at rest; hunch: how far it leans, plant: how much of that its legs make up for, low: how far its knees give; fine: fewer corners for a body with a great many parts (1 if it is not given); calm: how much the hips sway */
export const PEOPLE={
  ...MINIONS,
  Skeleton:{make:skeleton,own:['sword'],arm:'blade',leg:3.1,calm:.5,bend:[-.55,-1.05],hunch:.17,low:.45,top:47.8,
    tick(M,h,t,e,down){const j=M.j,p=(M.phase||0)*5,act=h.anim==='attack'&&!down,q=h.q||0,hit=act&&q>.3,w=M.wk,rest=down?0:1-M.aK;
      // the arms hang away from the ribs, the blade ready; in a blow the blade follows the arm
      M.armL.rotation.x+=.2*rest;M.armR.rotation.x-=.24*rest;M.armL.rotation.y-=.1*rest;M.armR.rotation.y-=.02*rest;j.blade.rotation.set(0,lp(-.62,-.12,M.aK)+sin(t*1.6+p)*.03*rest,0);if(down)j.blade.rotation.set(0,0,0);
      // its jaw drops as it strikes and clatters as it runs
      j.jaw.rotation.y=down?.5:Math.max(.05,hit?.62*(1-cl((q-.6)/.4)):act?.3:0,h.hit>0?.5:0)+w*ab(sin(t*17+p))*.13+(1-w)*Math.pow(Math.max(0,sin(t*.9+p)),24)*ab(sin(t*24))*.2;
      // loose bones: the head sways and rattles
      if(!down){M.head.rotation.y-=.12;M.head.rotation.x+=sin(t*1.1+p)*.06+w*sin((M.stepPh||0)*2)*.05;M.head.rotation.z+=sin(t*.63+p)*.1*(1-w)}
      const f=M.flow,st=sin(M.stepPh||0)*w;j.ragF.rotation.y=Math.min(-.02,Math.min(M.legL.rotation.y,M.legR.rotation.y)*.75)+f*.1;j.ragB.rotation.y=Math.max(.04,Math.max(M.legL.rotation.y,M.legR.rotation.y)*.6)+f*.3+sin(t*1.9+p)*.03;j.ragF.rotation.x=j.ragB.rotation.x=st*.06;
      const T=h.still?0:t,g=down?0:1;for(const [n,k,a] of [['smoke',0,.18],['smoke2',.9,.3],['smoke3',1.8,.4]]){j[n].rotation.set(sin(T*2.6+p-k)*a,f*.35*(k?.8:1)+sin(T*1.9+p-k)*a*.6,0)}j.smoke.scale.setScalar(Math.max(.001,g*(.92+.12*sin(T*5+p))));
      for(let i=0;i<3;i++){const u=fr(T*.32+i/3+p*.13),a=i*2.1+T*.5+p,s=j['spark'+i];s.position.set(cos(a)*(9+i*2),sin(a)*(9+i*2),8+u*40);s.scale.setScalar(Math.max(.001,g*sin(u*PI)*1.1))}}},
  Clerk:{make:clerk,leg:2.7,calm:.7,bend:[-.32,-.1],top:48.7,
    tick(M,h,t,e,down){const j=M.j,i=M.fig.idle*(1-M.wk),u=fr((h.still?0:t)/11+(M.phase||0)*.37)*11,on=down||h.still?0:soft((u-5)/.5)*(1-soft((u-8.2)/.5))*i;M.watch=on;if(j.lip)j.lip.scale.setScalar(h.talk?1:.02);
      // now and then the left wrist comes up and the eyes go to the watch
      if(on>.001){M.elT=reachTo(M.armL,V.set(8.6,1.6,25.6),-.2,.95,-.35,on);M.head.rotation.y+=.2*on;M.head.rotation.z-=.1*on}else M.elT=0;
      if(!down)M.armR.rotation.y*=1-.45*M.wk;
      // the briefcase hangs straight down and swings with the steps
      const a=down?0:-(M.armR.rotation.y+M.body.rotation.y+M.inner.rotation.y)*.82-M.flow*.1+sin((M.stepPh||0)*2)*.09*M.wk+sin(t*1.3)*.015;M.bagY=a;j.bag.rotation.set(down?0:-M.armR.rotation.x*.9,a,0)},
    late(M,h,t,e,down){if(M.watch>.001)M.elL.rotation.y=lp(M.elL.rotation.y,-M.elT,M.watch);M.j.bag.rotation.y=M.bagY-(down?0:M.elR.rotation.y)}}};

const READY=new Map();
/* without the bones of a weapon and all that hangs on them: their corners stay, their faces go */
function cutOff(g,list,cut){const off=[];list.forEach((q,i)=>{off[i]=cut.includes(q.name)||q.up>=0&&off[q.up]});const J=g.attributes.skinIndex,I=g.index,out=[];for(let i=0;i<I.count;i+=3)if(!off[J.getX(I.getX(i))])out.push(I.getX(i),I.getX(i+1),I.getX(i+2));g.setIndex(out);return g}
/* the body of one person: PEOPLE's name. Its corners and joints are built once and shared; every copy has bones and a material of its own */
export function personModel(name){const D=PEOPLE[name],key=name+(LITE.now?'~lite':'');let T=READY.get(key);
  if(!T){const B=sculpt((LITE.now?.62:1)*(D.fine||1));D.make(B);T={geo:B.geo(),list:B.bones.map(b=>({name:b.name,up:b.parent&&b.parent.isBone?B.id[b.parent.name]:-1,at:b.userData.at}))};READY.set(key,T)}
  const root=new Group(),j={},bones=T.list.map(q=>{const b=new Bone();b.name=q.name;b.position.set(q.at[0],q.at[1],q.at[2]);j[q.name]=b;return b});T.list.forEach((q,n)=>(q.up<0?root:bones[q.up]).add(bones[n]));
  const S=skinned(root,T.geo,bones,64);S.m.userData.nomark=1;S.m.renderOrder=10;S.m.boundingSphere.radius=64;
  const M={root,j,person:name,armAt:D.arm,/* without the weapon that is part of its shape */bare(on){const k=key+(on?'~bare':'');let g=READY.get(k);if(!g){const L=LITE.now;LITE.now=/~lite/.test(key);try{const B=sculpt((LITE.now?.62:1)*(D.fine||1));D.make(B,{bare:on});READY.set(k,g={geo:on&&D.cut?cutOff(B.geo(),T.list,D.cut):B.geo()})}finally{LITE.now=L}}S.m.geometry=g.geo},mk:D.mk,body:j.body,inner:j.inner,head:j.head,armL:j.armL,armR:j.armR,legL:j.legL,legR:j.legR,elL:j.elL,elR:j.elR,hdL:j.hdL,hdR:j.hdR,mats:new Map(),vmats:[S.mat],vmeshes:[],lean:0,wpn:null,wpnG:null,grips:[],own:D.own,flow:0,aK:0,wk:0,mv:0,top:D.top,headTilt:0,tris:T.geo.index.count/3,mesh:S.m,
    dispose(){S.sk.dispose();S.mat.dispose();M.vmeshes.forEach(m=>{m.material.dispose();m.dispose()})}};
  M.fig={hips:j.hips,knL:j.knL,knR:j.knR,anL:j.anL,anR:j.anR,run:0,idle:0,touch:0,wx:0,wy:0,man:1,free:false,leg:D.leg,calm:D.calm,bend:D.bend,ws:0,sh:[j.armR.position.clone(),j.armL.position.clone()]};
  M.tick=(h,t0)=>{const first=M.lt===undefined,dt=first?1:cl(t0-M.lt,0,.1);M.lt=t0;M.dt=dt;const t=h.still?0:t0,down=!!(h.dead||h.dash>=0),posed=first||!!h.still&&!(dt>0),e=k=>posed?1:1-Math.exp(-dt*k);
    if(!!h.foe!==M.foe){M.foe=!!h.foe;setFoe(M,M.foe)}
    const ft=(h.moving&&!h.dead?(h.anim==='run'||h.sprint?1:.55):0)+(M.swF||0)*.35;if(first){M.flow=ft;M.flowV=0}else{M.flowV=(M.flowV||0)+(49*(ft-M.flow)-7*(M.flowV||0))*dt;M.flow=cl(M.flow+M.flowV*dt,-.35,1.4)}
    const wk=h.moving&&!down&&!(h.jump>=0)&&!(h.air>=0)&&h.anim!=='hit'?1:0;M.wk+=(wk-M.wk)*e(9);const act=h.anim==='attack'&&!down?1:0;M.aK+=(act-M.aK)*e(16);M.sw=down?0:1-M.aK;M.mv=0;
    // it leans as its card does, knees bent; the legs find the ground by themselves (graceLimbs)
    if(!down&&D.hunch&&!h.seated&&!(h.sit>0)&&!M.wading){M.body.rotation.y+=D.hunch*(1-.3*M.aK);M.body.position.z-=D.low||0;if(D.plant){/* bent forward: the feet stay under it */const k=D.plant*D.hunch*(1-.3*M.aK);M.legL.rotation.y-=k;M.legR.rotation.y-=k}}
    M.legL.rotation.x=M.legR.rotation.x=M.legL.rotation.z=M.legR.rotation.z=0;grace(M,h,t,t0,dt,posed,down);D.tick(M,h,t,e,down);if(h.dead&&!h.sleep){/* it lies with its arms flung out on the ground */const k=h.fall>=0&&h.fall<1?soft((h.fall-.3)/.7):h.getup>0&&h.getup<1?1-h.getup:1;M.armR.rotation.set(lp(M.armR.rotation.x,-1.05,k),lp(M.armR.rotation.y,.12,k),0);M.armL.rotation.set(lp(M.armL.rotation.x,1.3,k),lp(M.armL.rotation.y,.1,k),0)}if(h.hit>0&&h.foe&&!down)M.body.rotation.y-=Math.min(.2,h.hit)*1.1;graceLimbs(M,h,t,down);if(D.late)D.late(M,h,t,e,down)};
  return M}
