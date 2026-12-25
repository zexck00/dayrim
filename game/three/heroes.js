/* The 20 heroes' looks (Phase 5.1, owner request 2026-12-07: "card accurate character for heroes, the same like for villains"),
   read from their cards and built the way the villains are (villains.js): the game's own legs, arms and drawn head from rigModel
   (voxel.js), then clothes, armour, hats, hoods and the weapon they start with, made with the tools in joined.js. The colours
   follow each hero's record in rig.js, so they match the 2D sprites. x forward, y to the left of the picture when they face you,
   z up (feet 0, shoulders 28, chin 29.5); head parts are measured from the chin, and the drawn face is about 9 in front.
   The weapon arm is R. Drawing only. */
import {KIT3} from './villains.js';
import {woman,slimLegs,slimArms,skirt,hoodBack,sideHair,braid,bowOf,bust,hipsOf,tails,gown,bells,locks,hoodUp,hoodDown,leaves,strip,cuffs,shawl,beam,ragged,tone} from './women.js';
import {ARMS,revolver,orb} from './arms.js';
import {man,chest,bar,band,legsM,armsM,hipsM,wide,coatM,gownM,lapels,collar,stack,pauldron,horn,ears,fedora,fireHat} from './men.js';
const {torso,mantle,belt,boots,legs,arms,disc,ball,GOLD,STEEL,LEATD}=KIT3;
const GUN=0x2a2c34,GUN2=0x3c3f48,WOOD=0x8a5a32,WOODD=0x5c3a20,WHITE=0xeeeae0;
/* a long coat: the body, the front left open on what is under it, lapels, a turned-up collar, and three skirt panels that swing
   with the legs and lift when running */
const coat=(J,c,d,o={})=>{const {p,A,g,I,live,M}=J,len=o.len||11,ow=o.ow||4.4,bt=o.btn===undefined?d:o.btn,tl2=o.tail||0;
  p(I,10.4,14,16.4,c,0,0,21);if(o.under!==undefined)p(I,1,ow,14.4,o.under,5.25,0,21.4);
  for(const s of [1,-1])A(I,[[1.3,2,10,d,5.7,s*(ow/2+.8),24.2],[1.2,1.2,1.2,bt,5.8,s*(ow/2+2.6),20.6],[1.2,1.2,1.2,bt,5.8,s*(ow/2+2.6),17.4]]);
  if(o.collar!==false)A(I,[[4,15,3.4,c,-3.6,0,29.8],[1,15.2,3.4,d,-5.5,0,29.8]]);
  const fr=[1,-1].map(s=>{const q=g(I,0,s*3.9,13.4);A(q,[[11,6.4,len,c,0,s*1.25,-len/2],[11.1,6.6,1.1,d,0,s*1.25,-len+.5],[1,1.2,len,d,5.55,s*-1.1,-len/2]]);return q});
  const bk=g(I,-5.2,0,13.4);A(bk,[[1.4,13.4,len+tl2,c,0,0,-(len+tl2)/2],[1.5,13.6,1.1,d,-.05,0,-len-tl2+.5],[1.5,.8,(len+tl2)*.8,d,-.1,0,-(len+tl2)*.4]]);
  live.push((h,t)=>{fr.forEach((q,i)=>{const l=i?M.legR:M.legL;q.rotation.y=l.rotation.y*.5+M.flow*.12;q.rotation.x=(i?-1:1)*(.04+M.flow*.07)-(M.swS||0)*.2});bk.rotation.y=M.flow*.42+Math.sin(t*1.8)*.02;bk.rotation.x=-(M.swS||0)*.3})};
/* trousers with a hem, and plain shoes */
const pants=(J,c,shoe,o={})=>legs(J,l=>{J.A(l,[[5.9,5.4,9.4,c,0,0,-5],[6,5.5,1,o.d===undefined?c:o.d,0,0,-9.6]]);if(shoe!==undefined)J.A(l,[[8.2,6,2.8,shoe,1.2,0,-11.6],[8.4,6.2,.8,o.sole===undefined?0x15140f:o.sole,1.2,0,-12.7]])});
/* a knot at the back of the head with two tails that flutter */
const knot=(J,c,z,e)=>{const {g,A,H,live,M}=J,kn=g(H,-9.3,0,z);A(kn,[[2,3,3,c,0,0,0]]);const tl=[1,-1].map(s=>{const q=g(kn,-.6,s*1.2,-.6);A(q,[[1,2.2,6,c,0,0,-3]]);if(e!==undefined)A(q,[[1.1,.6,.6,e,0,0,-2]]);return q});
  live.push((h,t)=>{tl.forEach((q,i)=>{q.rotation.y=.5+M.flow*.6+Math.sin(t*3+i)*.1;q.rotation.x=(i?-1:1)*.25-(M.swS||0)*.35})})};

export const HEROES={
/* 1, drawn anew (Z-264) from his card: a brown fedora, stubble, a tan trench coat with its collar up over a dark suit, a white shirt and a tie, the gold badge held out in his free hand */
Detective(M,J){const {A,g,H,I,L,R}=J,C=0x94744a,CL=0xa5845a,D=0x6e5432,SU=0x3a3234,S=0xe2a982,F=man(J,{bend:[-1.05,-.35]});
  legsM(J,{c:0x3c3436,b:0x242126,sole:0x121013});armsM(J,{c:C,d:D,f:C,t:D,s:S});chest(J,{c:C,s:S});
  bar(J,0,5.4,SU,.05,14.4,28.6);bar(J,0,2.8,0xe8e4da,.2,24.4,28.8);bar(J,0,1.3,0x23242e,.36,18.6,27.8);A(I,[[1.1,1.9,1.5,0x2e303c,4.7,0,27.4]]);for(const z of [22.6,19.8,17])A(I,[[.5,.8,.8,0x1c181a,4.5,-1.7,z]]);
  lapels(J,CL,D);collar(J,C,CL);for(const s of [1,-1])A(I,[[5,3,.8,D,0,s*6.2,29.6],[1,1.2,1.2,D,1.6,s*6.4,30.1]]);
  hipsM(J,{c:SU,b:0x2a2224});coatM(J,{c:C,d:D,e:CL,h:D,len:11,o:1.7,f:.19});A(F.hips,[[9.6,13.4,1.7,D,-.3,0,1.4],[.9,2.2,2.4,0x4a3620,4.6,-3.6,1.4]]);for(const s of [1,-1])A(F.hips,[[4.4,.8,1.2,D,1,s*8,-3.4,0,s*.19]]);
  ears(J,S);fedora(J,0x7e6240,0x2c2830);
  const b=g(M.hdL,2.6,0,-14.4);A(b,[[1.1,4.2,6,0x3a2a1a,0,0,-.4]]);stack(J,g(b,.5,0,.2,0,Math.PI/2,0),0,0,[[0,.5,4,3.8,0xb8862a],[.5,1,3,2.8,GOLD]],10);A(b,[[.5,1.3,1.3,0xffe680,1.7,0,.2,1]]);
  J.stance([.22,-.55],[-.15,-.62]);
  const s=J.grip(R,{strike:'blade',x:2,z:-14.6,carry:[0,.15,0]});revolver(J,s)},

/* 2, drawn anew (Z-264) from his card: a dark hoodie with the hood up, a black mask over white eyes and a cloth over the mouth, gloves without fingers, knee pads, a rope at the belt and a grappling hook */
Vigilante(M,J){const {A,g,I,L,R}=J,C=0x353640,CL=0x4a4b57,D=0x24252d,G=0x1c1d24,S=0xd99c74,F=man(J,{bend:[-.85,-.6]});J.eyes(0xf0f4f8);
  legsM(J,{c:0x3b434b,b:0x2a2b33,sole:0x14141a,cuff:0x3c3e48,low:2,ch:1.2,kn:0x5a6068});armsM(J,{c:C,d:D,f:C,t:D,s:G});for(const e of [M.elL,M.elR])A(e,[[2.6,3,1.2,S,.3,0,-8.4],[1.2,1.2,1,S,2.1,0,-7.3]]);
  chest(J,{c:C});bar(J,0,.7,D,.12,14.4,26.4);bar(J,0,9.4,0x2b2c35,.14,15.4,19.4);bar(J,0,9.4,CL,.18,19.2,19.9);for(const s of [1,-1])A(I,[[.6,.6,5,0xc8ccd4,4.95,s*2,24.6-(s>0?.6:0)],[.8,.8,.9,0x8a8f98,5,s*2,21.8-(s>0?.6:0)]]);
  // the straps of his pack, the pouches and the coil of rope
  for(const s of [1,-1]){band(J,s*5,28.8,s*4.4,20.4,1.3,0x2a2622);A(I,[[1.4,1.4,9,0x2a2622,-4.6,s*4.4,24]])}A(I,[[4,9.4,10.4,0x2a2b33,-6.4,0,22.4],[4.2,8,1,CL,-6.5,0,26.4],[1,5,4,D,-8.6,0,20.4]]);
  hipsM(J,{c:0x3b434b,b:0x22232a,k:0x8a8f98});for(const s of [1,-1])A(F.hips,[[3,3.2,3.4,0x3a3a34,3.2,s*4.6,-.2],[3.2,3.4,1,0x2a2a26,3.2,s*4.6,1.2]]);const c=J.fix(g(F.hips,-.6,6.6,-1.2));for(let k=0;k<10;k++){const a=k*Math.PI/5;A(c,[[1.9,1.2,1.4,k%2?0x9a8a66:0x7a6a48,Math.cos(a)*2.6,.2*(k%3),Math.sin(a)*2.6,0,0,-a]])}
  hoodUp(J,0x3a3b46,0x50525f,0x2b2c35);J.stance([.4,-.75],[-.35,-.8]);
  const s=J.grip(R,{strike:'blade',x:1.6,z:-14.2,carry:[0,.2,0]});ARMS.Vigilante(J,s);},

/* 3, drawn anew (Z-264) from his card: dark plate edged with gold, a great helm with a T of darkness and a gold crest, round shoulders, a glowing sword and a kite shield with a gold cross */
Guardian(M,J){M.ownOff=1;const {A,g,I,H,L,R}=J,K=0x4a4c58,KL=0x6a6d7c,N=0x2e3038,D=0x3a3c46,G=0xd9a22a,GL=0xffd870,F=man(J,{arm:9.6,leg:3.9,k:1.12,calm:.2,bend:[-.7,-.5]});J.eyes(0xc8902a);
  legsM(J,{c:D,b:K,sole:G,cuff:G,low:2,k:1.08,kn:G,sh:KL});armsM(J,{c:N,f:K,t:G,s:N,k:1.05});arms(J,(a,s)=>pauldron(J,a,s,{r:5,c:K,l:KL,t:G,p:D,z:.4}));
  // the breast plate in two halves, a gold cross on it, plates over the belly
  chest(J,{c:D,t:N});for(const s of [1,-1])A(I,[[1.4,6.2,5.6,K,5,s*3.3,25,0,s*.06],[1.2,4.6,1.2,KL,5.5,s*3.5,27.2,0,s*.14],[1.3,6.8,.8,G,5.2,s*3.4,22,0,s*.14]]);A(I,[[.8,1.5,7,G,6,0,24.6],[.8,5.6,1.5,G,6,0,25.8],[.8,1.4,1.4,GL,6.3,0,25.8,1],[1.6,12.6,1,G,4.3,0,28.6],[2,13.6,8.6,K,-4.6,0,24.4],[2.1,1.2,8.6,G,-4.8,0,24.4]]);
  for(let k=0;k<3;k++)A(I,[[9.4,12.6-k*.4,1.6,k%2?D:K,0,0,20.4-k*1.9],[9.7,12.8-k*.4,.4,N,0,0,19.5-k*1.9]]);
  hipsM(J,{c:D,b:0x2a2420,k:G,kc:GL});for(const s of [1,-1]){const q=g(F.hips,.2,s*3.8,-1);A(q,[[9,6.4,4.6,K,0,s*.8,-1.6,0,s*.1],[9.3,6.7,.9,G,0,s*1,-3.8,0,s*.1],[.8,2.6,2.6,KL,4.6,s*.8,-1.2]]);J.live.push(()=>{q.rotation.y=(s>0?M.legL:M.legR).rotation.y*.45})}const fr=g(F.hips,4.4,0,-1.4);A(fr,[[1,3.4,6,0x7a2a24,0,0,-2.8],[1.1,3.6,.9,G,0,0,-5.6]]);J.live.push(()=>{fr.rotation.y=-Math.abs(M.legL.rotation.y)*.7});
  // the crest over the helm
  horn(J,H,[[8.6,0,14.4,1.6,G,2],[5.6,0,17.6,1.8,G,2.4],[0,0,19.3,1.8,G,2.6],[-5.8,0,17.9,1.8,G,2.4],[-9.6,0,13.6,1.6,G,2]],8);for(const s of [1,-1])A(H,[[2.2,1,2.2,G,.6,s*9.8,8],[1.2,1.2,1.2,KL,.6,s*10,8]]);
  J.stance([.35,-.7],[-.2,-.75]);
  // the shield stays upright on the arm, facing forward
  const sh=J.grip(L,{up:1,x:4.6,y:2.4,z:-9,strike:'keep',fp:{k:.6,x:-5.5,y:2.6,z:-4}});ARMS['Guardian shield'](J,sh,GOLD);
  const s=J.grip(R,{strike:'blade',x:1.4,z:-14.2,carry:[0,.25,0]});ARMS.Guardian(J,s,GOLD)},

/* 4, drawn anew (Z-250) from her new card: auburn hair with a side braid, the hood pushed back, a grey tunic under a laced leather bodice, belt and
   pouches, a short skirt, tall boots, bracers, a green cloak, a quiver and the longbow. Her figure and the way she moves are in women.js */
Ranger(M,J){const {A,g,I,R}=J,C=0x474c51,CD=0x34383d,G=0x2f5a30,GD=0x203f24,GL=0x4a7a46,LE=0x6e4a2c,LD=0x46301d,LL=0x91683f,BT=0x6a4628,SI=0xcfd6de,S=0xf3c39e,HR=0xa5481f;
  const F=woman(J);slimLegs(J,{c:0x3b3f3e,b:BT,cuff:0x8a6240,strap:LD,sole:0x2a1a10,top:3.4});slimArms(J,{c:C,d:CD,f:LE,t:LL,s:0x7a5535});
  skirt(J,{c:C,e:0x51565c,d:CD});A(F.hips,[[7.5,10.3,3.6,C,0,0,-.6],[7.7,9.9,1.9,LD,0,0,1.3],[.9,3.1,2.5,SI,3.9,0,1.3],[1,1.4,1,LD,4.05,0,1.3]]);
  for(const s of [1,-1])A(F.hips,[[3.4,2.7,3.6,LE,2.2,s*5.7,-1.3],[3.7,2.9,1.1,LL,2.2,s*5.7,.4],[.7,1,.8,SI,4,s*5.7,-.4]]);
  A(I,[[6.2,8.2,8.4,LE,0,0,18.4],[6.9,9.3,6.4,LE,.1,0,21.6],[7.5,10.4,5,LE,.25,0,23.6],[3,8.8,4.4,LE,3.1,0,23.3],[7.8,10.6,.9,LL,.35,0,25.7],[6.8,11.4,3.4,C,-.1,0,27.1],[3.5,3.5,3.4,0xd8ac84,0,0,29.6],[1,3.2,1.7,S,3.2,0,27.4],
    [.5,1.6,9.2,LD,3.35,0,20.4],[.6,1.8,4,LD,4.55,0,23.4]]);
  for(let k=0;k<5;k++){const z=17.2+k*1.75,x=k<2?3.55:k<3?3.85:4.95;A(I,[[.5,3,.6,0xd9c79a,x,0,z,0,k%2?.32:-.32],[.55,.7,.7,0xb89a68,x,k%2?1.5:-1.5,z+(k%2?.5:.5)]])}
  // the cloak over her shoulders and down her back, held by a silver clasp
  A(I,[[8.8,11.4,2,G,-.8,0,28.7],[7,8.6,1.6,GL,-.8,0,30]]);for(const s of [1,-1])A(I,[[7.4,3.4,2.6,G,-1.2,s*6.3,27.7,0,s*-.3],[2,5,2.2,G,3.7,s*2.9,28,0,s*.3],[2.1,4.6,.7,GL,3.9,s*2.7,29.2,0,s*.3]]);A(I,[[1.1,2.1,2.1,SI,5,0,27.6],[1.2,.9,.9,0xf6fafc,5.15,0,27.6]]);
  // the strap of the quiver, from the shoulder under the braid to the other hip
  A(I,[[1,10,1.7,LD,4.75,-1.5,24.5,0,.66],[.6,9.6,.5,LL,5.1,-1.5,24.5,0,.66]]);
  J.cape(I,{x:-6.3,z:28.6,len:23.5,w:12.6,w2:19.5,c:G,lin:GD,folds:0x25482a,n:6,th:1.3,wrap:2.6,rag:1.2,droop:.24});
  hoodBack(J,G,GL,GD);sideHair(J,HR,0x8a3a18,0xc8622c);braid(J,{x:5.6,y:7.8,z:1.4,c:HR,d:0x7a2f16,hi:0xdf7c3c,tie:0x4a8a50});
  // the quiver lies across her back over the cloak, its arrows beside the hood
  const q=g(I,-9.6,2.6,21,-1.1);A(q,[[4,4.2,14,LE,0,0,0],[4.3,4.6,1.3,LD,0,0,6.4],[4.2,4.4,1,LL,0,0,1.6],[4.2,4.4,1.2,LD,0,0,-6.6]]);for(let k=0;k<5;k++){const x=(k%2)*1.8-.9,y=k*.8-1.6;A(q,[[.8,.8,5,0xcfc4a4,x,y,9],[1.1,1.3,3,k%2?0xe6dcc0:0xf4eedd,x,y,12.2+(k%3)*.5]])}
  J.stance([.12,.1],[-.879,.055,.252]);F.bend=[-.2,-.93];
  // the bow stays upright in her left hand, out at her side so it is seen from behind too: the grip in her fist, its curve to the front, the string behind and just outside her forearm
  bowOf(J,J.grip(R,{up:1,x:.1,z:-12.9,strike:'keep',carry:[0,0,.45]}),{w:0x9a673a,d:LD,l:0x3a2616,ll:0x54361f,s:SI})},

/* 5, drawn anew (Z-264) from his card: brown hair swept back, round green goggles and a grin, a brown coat over a grey shirt with a green cravat, jeans, an arm of metal with pipes that comes from the machine on his back, and a small ray tool */
Inventor(M,J){const {A,g,I,H,L,R}=J,C=0x7a4a2a,CL=0x8a5632,D=0x5a341c,SH=0xaab2a2,S=0xe6ac86,ME=0x8a929c,ML=0xb8c0ca,MD=0x5a626c,CU=0xc8742a,G=0x3ac85a,F=man(J,{bend:[-.7,-.95]});
  legsM(J,{c:0x34465e,b:0x2e201a,sole:0x17100c});armsM(J,{on:-1,c:C,d:D,f:C,t:D,s:S});chest(J,{c:C,s:S});
  bar(J,0,5.6,SH,.05,14.4,28.6);bar(J,-1.7,.5,0x8a9284,.12,14.4,25);bar(J,1.9,.5,0x8a9284,.12,14.4,25);for(const z of [22.4,19.4,16.6])A(I,[[.5,.8,.8,0x5a6054,4.6,0,z]]);A(I,[[1.3,3.8,2.4,0x4a9a48,4.4,0,27.8],[1.2,2,3.6,0x3a7a3a,5,.4,25.4,0,.1],[1.1,1.6,2.4,0x5ab058,5.1,-1,26,0,-.3]]);
  lapels(J,CL,D);collar(J,C,CL,{h:2.8});hipsM(J,{c:0x34465e,b:0x2a2018,k:0xc8ccd4});coatM(J,{c:C,d:D,e:CL,h:D,len:10.6,o:1.9,f:.2});for(const s of [1,-1])A(F.hips,[[4,1,3.6,CL,1.2,s*7.6,-4.6,0,s*.2],[4.2,1.1,1,D,1.2,s*7.5,-3.2,0,s*.2]]);
  // the arm of metal: round plates, a pipe of copper, a joint that glows and a claw
  M.clear(L);stack(J,L,0,0,[[-1.6,1.8,6.6,6.2,ME],[1.8,3,4.6,4.4,ML],[-2.4,-1.6,7,6.6,CU],[-6.4,-2.4,4.6,4.4,MD]],10);stack(J,M.elL,0,0,[[-1.4,1.4,4.4,4.4,CU],[-2.4,-1.4,6,5.8,ML],[-5.2,-2.4,5.4,5.2,ME],[-6,-5.2,6,5.8,CU]],10);A(M.elL,[[1.2,1.6,1.6,G,2.8,0,-3.8,1],[3.4,3.4,1.6,MD,0,0,-6.8],[1.3,1.2,3.2,ML,1.7,1.4,-8.2,0,0,.2],[1.3,1.2,3.2,ML,1.7,-1.4,-8.2,0,0,.2],[1.3,1.4,2.8,ML,-1.3,0,-8,0,0,-.2]]);
  // the machine: a box with a green window, two tanks and pipes that run up over the shoulder to the arm
  A(I,[[4.4,11,11,0x5a4a3a,-7,0,22.6],[.8,5,4.4,0x2a322c,-9.4,0,22.4],[.8,3.8,3.2,G,-9.7,0,22.4,1],[.7,8,.9,CU,-9.4,0,26.6]]);for(const s of [1,-1])stack(J,I,-8.4,s*6.2,[[15.6,16.6,4,4,CU],[16.6,27.4,3.8,3.8,ME],[27.4,28.6,4.2,4.2,CU],[28.6,30,2.4,2.4,ML]],10);
  horn(J,I,[[-8.4,6.2,29,2.6,ML],[-8.6,6.8,33,2.8,ME],[-7.4,8.8,36,2.9,ML],[-4.4,10.8,35.4,2.9,ME],[-2.2,11.4,32.6,2.8,ML],[-1.2,11,29.6,2.8,ME]],10);horn(J,I,[[-8.6,2,27,1.5,CU],[-10.2,3,32,1.6,CU],[-9.8,6.2,36.4,1.6,CU],[-6.6,10.6,38,1.6,CU],[-3,13,34,1.5,CU],[-1.4,12.4,29.4,1.5,CU]],8);
  ears(J,S);J.motes(I,4,(i,t,q)=>{const u=J.fr(t*.5+i/4);q.x=-8.4;q.y=(i%2?6.2:-6.2)+Math.sin(t+i)*.8;q.z=30+u*8;q.s=1.7*(1-u)+.2;q.c=0xc8ccd0});
  J.stance([.18,-.6],[-.15,-.55]);
  const s=J.grip(R,{strike:'blade',x:2,z:-14.4,carry:[0,.15,0]});ARMS.Inventor(J,s,{g:G,cu:CU})},

/* 6, drawn anew (Z-264) from his card: a black helmet with a red and gold shield and a long brim behind, stubble, dark turnout gear with yellow and grey bands, an air tank, yellow boots and a red axe */
Firefighter(M,J){const {A,g,I,H,L,R}=J,C=0x4c4438,CL=0x5e5546,D=0x332d25,Y=0xe6d83a,SV=0xb4b6ae,S=0xdca07a,BK=0x2c2c34,F=man(J,{arm:9,leg:3.7,k:1.05,bend:[-.7,-.75]}),bands=(q,w,d,z,x=0)=>A(q,[[w,d,.9,Y,x,0,z+.75],[w-.05,d-.05,.8,SV,x,0,z],[w,d,.9,Y,x,0,z-.75]]);
  legsM(J,{c:0x40392f,b:0xdca02a,sole:0x8a5f18,cuff:0xb88020,low:2.6,ch:1.2});for(const n of [F.knL,F.knR])bands(n,5.5,5.2,-1.2);armsM(J,{c:C,f:C,t:D,s:0x4e4e58});for(const e of [M.elL,M.elR])bands(e,4.9,4.7,-3.2);for(const a of [L,R])bands(a,5.1,4.9,-3.6);
  chest(J,{c:C});collar(J,C,CL,{h:3});bands(I,9.3,14.1,23.6,.2);bands(I,7.9,10.6,16.2);bar(J,0,1.2,D,.14,14.4,29);for(const z of [27.4,21,18.8])A(I,[[.7,2.4,1,0x8a8f98,4.9,.4,z]]);
  // the straps, the air tank and the hose over his shoulder
  for(const s of [1,-1]){band(J,s*4.6,29,s*4.8,18.4,1.7,0x2a2622,.32);A(I,[[1.1,2.1,1.4,0x9aa0aa,5.3,s*4.7,22]])}A(I,[[8.4,2,1.1,0x2a2622,-.2,4.6,30.8],[8.4,2,1.1,0x2a2622,-.2,-4.6,30.8],[1.6,10,12,0x2a2622,-5.2,0,22]]);stack(J,I,-8.6,0,[[14.6,16,4.4,4.8,0x6a6e76],[16,27.6,6.2,6.6,0xb8b0a0],[27.6,29.4,5,5.4,0x9a9486],[29.4,31.4,2.2,2.2,0x6a6e76],[19,20,6.5,6.9,0x2a2622],[25,26,6.5,6.9,0x2a2622]],12);
  horn(J,I,[[-8.2,-1,30.8,1.4,BK],[-6,-5,32.6,1.5,BK],[-1,-7.4,31.8,1.5,BK],[3.4,-6.6,28,1.5,BK],[5.4,-5.4,23.4,1.4,BK]],8);A(I,[[1.6,2.4,2.4,0x9aa0aa,5.6,-5.3,22.4],[.6,1.4,1.4,0xc82828,6.4,-5.3,22.4]]);
  hipsM(J,{c:C,b:0x2a2622,k:0xc8ccd4});const k=[1,-1].map(s=>{const q=g(F.hips,0,s*3.4,-1);A(q,[[9.2,6.4,4.6,C,0,s*.5,-1.8,0,s*.06]]);A(q,[[9.5,6.7,.8,Y,0,s*.6,-3.2,0,s*.06],[9.45,6.65,.6,SV,0,s*.6,-3.8,0,s*.06]]);return q});J.live.push(()=>k.forEach((q,i)=>{q.rotation.y=(i?M.legR:M.legL).rotation.y*.5}));
  ears(J,S);fireHat(J,BK,{b:0xc89a2a,s:0xc82828,k:GOLD});J.stance([.3,-.65],[-.22,-.6]);
  const s=J.grip(R,{strike:'blade',x:1.4,z:-14,carry:[0,.1,0]});ARMS.Firefighter(J,s)},

/* 7, drawn anew (Z-264) from his card: shaggy dark hair under a purple band whose tails fly behind, stubble, a long grey-brown coat with torn ends, two belts of cartridges over a vest, a silver buckle and his guns */
Gunslinger(M,J){M.ownOff=1;const {p,A,g,I,L,R}=J,C=0x5c5242,CL=0x6e6352,D=0x3e372c,V=0x857c6a,LE=0x7a4a26,LD=0x543218,BR=0xd9a640,S=0xd2966c,F=man(J,{bend:[-.55,-.6]});
  legsM(J,{c:0x4a443a,b:0x543a28,sole:0x2a1c14,cuff:0x6e4e36,low:1.4,ch:1.3});for(const n of [F.knL,F.knR])A(n,[[5.6,5.2,.7,0x3a281c,-.1,0,-3.6],[.8,1.4,1.2,0xb0b4bc,2.8,0,-3.6]]);armsM(J,{c:C,d:D,f:C,t:D,s:0x3a302a});for(const e of [M.elL,M.elR])A(e,[[2.4,2.8,1.2,S,.4,0,-8.3]]);
  chest(J,{c:C,s:S});bar(J,0,7.4,V,.05,14.4,28.4);for(const s of [1,-1]){band(J,s*4.4,28.4,-s*4.4,16.8,2.4,LE,s>0?.3:.38);const n=7;for(let k=0;k<n;k++){const u=(k+.5)/n,z=28-u*10.8,y=s*(4.2-u*8.4);A(I,[[.8,.8,1.7,BR,(z<18.4?3.7:z<22?4.2:4.65)+.75,y,z,0,-s*.6]])}}
  lapels(J,CL,D,{y:3.6});collar(J,C,CL);hipsM(J,{c:0x4a443a,b:0x8e939c,k:0xe0e4ea,kc:0x7a808a});A(F.hips,[[8.6,11.2,1.6,LE,0,0,-.6,0,.1],[3.2,2.2,6.4,LD,.4,-6.6,-3,0,.06],[3,3,3,LD,2.6,4.8,-1.4]]);
  coatM(J,{c:C,d:D,e:CL,len:11.8,o:2.2,f:.2});ragged(J,F.hips,{rx:6.4,ry:9,z:-10.6,l:3.4,c:C,d:D,n:18,f:.14});
  stack(J,J.H,-.6,0,[[10.6,13.2,20.8,20.6,0x7a3ab0],[11.6,12.1,21,20.8,0x9a58d0]],16);knot(J,0x7a3ab0,11.6,0x9a58d0);ears(J,S);
  J.stance([.25,-.65],[-.3,-.7]);
  const gun=G=>ARMS.Gunslinger(J,G);
  gun(J.grip(R,{strike:'blade',x:2,z:-13.4,carry:[-.3,-1.25,0],reach:18}));
  // the second gun of Dual Guns, in the other hand; shown only while it is out
  const o=J.grip(L,{strike:'blade',x:2,z:-13.4,carry:[.3,-1.25,0]});gun(o);M.offOwn=o},

/* 8, drawn anew (Z-250) from her new card: a high ponytail through a purple headband with white dots, a short plum jacket open on a purple top, jeans, purple
   high-tops with white soles, and the bat on her shoulder */
Prodigy(M,J){const {A,g,H,R,I,live}=J,C=0x5e3854,D=0x452840,CL=0x7a4c6c,SH=0x5a3283,SL=0x7444a3,S=0xf3c39e,JN=0x3c4a68,JL=0x506080,HR=0x7f5034,HD=0x5c3826,HL=0xa8744a,BD=0x3c2c78,W=0xf0eef6;
  const F=woman(J);F.free=false;F.bend=[-1.15,-.5];slimLegs(J,{c:JN,b:0x6f3a74,cuff:0x8a4e90,strap:W,sole:0xfbfbff,low:1.6});for(const f of [F.anL,F.anR])A(f,[[1.6,3.8,1.3,W,4.1,0,-.9]]);for(const k of [F.knL,F.knR])A(k,[[.5,2.8,2.6,JL,2.1,0,.2],[4.5,4.1,.6,W,-.15,0,-3.1]]);
  slimArms(J,{c:C,d:C,f:C,t:C,s:S});cuffs(J,D,-5,1.4);for(const a of [M.armL,M.armR])A(a,[[4.8,4.3,1,CL,0,0,-1.4]]);
  bust(J,{c:SH,s:S});strip(J,0,4.6,SL,.02,15.4,26.4);hipsOf(J,{c:JN,b:0x5c3c26,k:0xe0dfe8,kc:0x8a8a98});
  // the jacket: short, open, its zip a white line on each side, and a soft collar
  for(const s of [1,-1]){A(I,[[6.9,2.6,7.4,C,.05,s*3.4,19],[8,2.7,7,C,.2,s*4.3,23.4],[7.4,4.2,3.6,C,-.1,s*4.1,27.3],[1.2,2.4,8.4,C,3.4,s*3.4,18.6],[1.6,2.7,5,C,4.45,s*3.9,23.5],[1.2,2.6,4,CL,3.4,s*3.3,27],[4.6,2.2,3,CL,1.4,s*4.4,29.1,0,s*-.3]]);strip(J,s*2.3,.6,W,.35,15,27);A(F.hips,[[8,1.4,1.4,D,0,s*4.9,1.9]])}
  A(I,[[1.6,9.4,13,C,-3.1,0,22],[8.2,10.8,1.5,D,-.2,0,15.2],[3.4,9.6,3.6,CL,-3.6,0,28.6]]);A(I,[[2,3.8,1.6,SH,3.6,0,15.2]]);
  // the knot of the headband at the side of her head, with two tails that flutter
  const kn=g(H,-3.4,10.4,13.4);A(kn,[[3,2.2,3,BD,0,0,0],[1.6,2.4,1.6,0x5a4a98,.2,.2,.2]]);const tl=[1,-1].map(k=>{const q=g(kn,-.6,.4,-.8);A(q,[[2.2,.9,5.8,BD,0,0,-3],[.8,1,.8,W,0,0,-2],[.8,1,.8,W,.3,0,-4.2]]);return q});
  live.push((h,t)=>tl.forEach((q,i)=>{q.rotation.y=(i?.25:.75)+M.flow*.6+Math.sin(t*3+i)*.09;q.rotation.x=.24+(i?.2:0)-(M.swS||0)*.35}));
  A(H,[[4,4,2,BD,-5.6,2.6,19.4,0,-.4,-.4]]);
  // up from the crown, over and down behind her
  locks(J,[[-5.8,2.8,18.8,[[4.2,4.4,4.4],[5,5.6,4.6],[5,5.8,5],[4.4,5,5],[3.2,3.6,5]],{up:1,ry:-.34,cy:[-.44,-.6,-.66,-.3],rx:-.4,cx:[-.42,-.5,-.5,-.2],m:.8}]],{c:HR,d:HD,hi:HL});
  J.stance([.34,.3],[-.45,-1.75]);
  // the bat rests back over her shoulder between swings
  const s=J.grip(R,{up:1,x:1.4,z:-14,carry:[.75,-.55,0]});ARMS.Prodigy(J,s)},

/* 9, drawn anew (Z-250) from her new card: grey hair in a bun, gold glasses, a long black coat open on a rust waistcoat and dark trousers, a white collar, and an
   open spellbook with purple light */
Sage(M,J){const {A,I,H,R}=J,C=0x38383c,D=0x26262a,CL=0x54534e,W=0x8a4636,WL=0x9f5844,S=0xeec7a8,TR=0x382e3a,PU=0xa050d8,HR=0x8d8c97,HD=0x6f6e79,HL=0xb9b8c1;
  const F=woman(J);F.free=false;F.calm=.35;F.bend=[-.45,-.35];slimLegs(J,{c:TR,b:0x2c2632,cuff:0x3c3444,sole:0x17141a,low:3.4});slimArms(J,{c:C,d:C,f:C,t:C,s:S});cuffs(J,D,-4.9,1.5);cuffs(J,0xf2efe8,-5.7,.6,.96);
  bust(J,{c:C,s:S});hipsOf(J,{c:TR});strip(J,0,5,W,.05,14.2,26.4);A(F.hips,[[7.6,5.4,1.8,W,.25,0,.6],[7.7,1.6,1,W,.25,1.6,-.7,0,.5],[7.7,1.6,1,W,.25,-1.6,-.7,0,-.5]]);
  for(const [x,z] of [[3.95,16.2],[3.95,18.6],[4.4,20.9],[5.4,23.2]])A(I,[[.5,.9,.9,0xf2dd90,x,0,z]]);A(I,[[.5,.4,7.4,WL,3.85,1.9,17.4],[.5,.4,7.4,WL,3.85,-1.9,17.4]]);
  // the collar of the shirt, the dark tie, and the coat's lapels
  A(I,[[1,1.9,3.4,0x2a2430,4.15,0,27.2],[1,1.3,2.6,0x2a2430,5.25,0,24.8]]);
  for(const s of [1,-1])A(I,[[1.6,2.4,2.4,0xf6f3ee,3.6,s*1.9,28.8,0,s*-.42],[4.6,1.3,2,0xf6f3ee,1.4,s*2.7,30,0,s*-.16],[1.1,1.9,6.6,D,5.05,s*3.5,23.4,0,s*.1],[1,2,3.6,CL,3.9,s*3.5,27.2,0,s*.34],[1,.5,11.4,CL,3.7,s*2.7,17.6]]);
  A(I,[[3,10,3.2,D,-3.4,0,29.4],[8.6,12.6,1.6,D,-.6,0,28.6]]);
  tails(J,{c:C,d:D,e:CL,h:D,len:11.8,o:2.3,f:.15});
  // the bun: three crossed blocks, a band under it
  for(const [a,b,e] of [[1,.7,.7],[.7,1,.7],[.7,.7,1]])A(H,[[8.4*a,8.4*b,8.4*e,HL,-3.6,3,21.6]]);A(H,[[5.4,5.4,1.4,HD,-3.4,2.8,18],[.8,5.6,.8,HR,.5,3,22.6,0,.5],[.8,5.6,.8,HR,.5,3,20.6,0,-.4],[7,.8,.8,HR,-3.6,7.1,21.6,0,0,.4]]);
  J.stance([.22,.2],[-.05,-1.12]);
  // the book lies open in the hand, its pages lit, purple sparks rising
  const s=J.grip(R,{up:1,x:3,z:-14.6,strike:'keep',carry:[0,-.25,0]});ARMS.Sage(J,s,PU);
  J.motes(s,9,(i,t,q)=>{const u=J.fr(t*.7+i/9),a=i*2.4+t;q.x=Math.cos(a)*1.6*(1+u);q.y=Math.sin(a)*2.4*(1+u);q.z=1.6+u*12;q.s=1.6*(1-u)+.3;q.c=u<.3?0xe8c8ff:i%2?PU:0x7a30c0})},

/* 10, drawn anew (Z-264) from his card (Max Falcon EX): a blue helm with a silver falcon over the brow, a visor of cyan light and three wings of silver and blue on each side, a red scarf, white armour with a red falcon, blue and white shoulders, a red cape, red knees, and cyan light in both fists */
Patriot(M,J){const {A,g,I,H,L,R,live}=J,B=0x2f6ad8,BL=0x5a92f4,BD=0x24439e,RD=0xd82a2a,RDD=0xa81a24,W=0xe4e8f0,SV=0xb4c0d4,CY=0x6fe8ff,F=man(J,{arm:9.2,leg:3.7,k:1.06,calm:.25,bend:[-.95,-.95]});J.eyes(0x30b8e0,0x6fe8ff);
  legsM(J,{c:W,b:0x2f55c8,sole:W,cuff:RD,low:1.8,ch:1.2,kn:RD,sh:W});armsM(J,{c:W,d:SV,f:B,t:W,s:RD});arms(J,(a,s)=>{pauldron(J,a,s,{r:5,c:B,l:BL,t:W,p:SV,z:.4});
    // three feathers off each shoulder
    for(let k=0;k<3;k++)A(a,[[2.4,1.2,6.4-k,k%2?W:BL,-2.4-k*1.1,s*(4.4+k*.4),1.6-k*.8,0,-s*(.7+k*.22),-.5]])});for(const e of [M.elL,M.elR])A(e,[[1,3,1.4,CY,2.5,0,-3,1],[1,2.8,1,CY,2.2,0,-7.6,1]]);
  chest(J,{c:0x2f55c8,t:W});for(const s of [1,-1])A(I,[[1.4,6,5.6,W,5,s*3.2,24.8,0,s*.08],[1.3,4.4,1,SV,5.2,s*3.4,21.9,0,s*.16],[1.2,2.4,3.6,W,4.4,s*2.2,18.6]]);A(I,[[2,13,8,W,-4.6,0,24.4],[2.1,1,8,SV,-4.8,0,24.4]]);
  J.pix(I,['R         R','RR       RR',' RRR   RRR ','  RRRRRRR  ','    RRR    ','     R     '],{R:RD},{x:6,z:24.8,k:.9,d:.9});
  // the scarf: a thick round of cloth, a knot in front and a tail that streams behind
  stack(J,I,-.4,0,[[28.2,30,11.4,14,RD],[30,31,10.6,12.8,0xe84848]],14);A(I,[[1.6,6.6,2.6,RD,5.2,0,28.2,0,.08],[1.7,2.8,2.6,RDD,5.5,.4,27.2]]);const sc=g(I,-5.6,4,29.4);A(sc,[[1.2,3.4,9,RD,0,0,-4.5],[1.3,3.6,1.2,RDD,0,0,-8.6]]);
  live.push((h,t)=>{sc.rotation.y=.7+M.flow*.8+Math.sin(t*4)*.14;sc.rotation.x=-.35+Math.sin(t*2.6)*.08-(M.swS||0)*.45});
  J.cape(I,{x:-6.6,z:28.6,len:22,w:14,w2:21,c:RD,c2:0xc42424,lin:0x7a141e,gore:1,folds:0x8a1620,n:5,wrap:2.6});
  hipsM(J,{c:W,b:RD,k:SV,kc:CY});for(const s of [1,-1])A(F.hips,[[6,1.4,4.4,W,.4,s*5.8,-1.6,0,s*.16],[6.2,1.5,.8,RD,.4,s*6.2,-3.6,0,s*.16]]);
  // the falcon over the brow with its beak, and the wings: three long feathers behind each other on each side
  A(H,[[2.2,3,3.4,SV,9.6,0,14.6,0,0,.3],[2.4,1.8,2,0xe0b84a,10.8,0,12.6,0,0,.5]]);horn(J,H,[[9,0,15.6,2,RD,2.4],[3.6,0,18.8,2.2,RD,2.6],[-3,0,19.4,2.2,RD,2.6],[-8.6,0,16.4,2,RD,2.2]],8);
  for(const s of [1,-1]){stack(J,g(H,.6,s*9.2,9.4,-s*Math.PI/2,0,0),0,0,[[0,1.4,5.6,5.6,SV],[1.4,2,3.6,3.6,RD]],12);A(H,[[1.2,1,1.2,CY,.6,s*11.4,9.4,1]]);[[0,17,W,BL],[-2.2,14.4,BL,W],[-4.2,11.6,W,B]].forEach(([x,l,c,c2],k)=>{const q=J.fix(g(H,x,s*(9.8+k*.3),9.6,-s*(.16+k*.16),-.34-k*.24,0));A(q,[[3.4,1.1,l*.62,c,0,0,l*.31],[2.7,1.2,l*.3,c,-.1,0,l*.72],[1.7,1.1,l*.16,c2,-.3,0,l*.94],[.8,1.3,l*.8,c2,1.1,0,l*.42],[1.2,1.25,1,c2,-1.4,0,l*.3]])})}
  J.stance([.3,-.75],[-.25,-.95]);
  // the wind round the fist (his weapon)
  const s=J.grip(R,{x:1,z:-14,strike:'keep'});J.motes(s,8,(i,t,q)=>{const a=t*9+i*.8,u=J.fr(t*1.4+i/8);q.x=Math.cos(a)*(3.4+u*1.6);q.y=Math.sin(a)*(3.4+u*1.6);q.z=-1+u*4;q.s=1.2*(1-u)+.3;q.c=i%3?CY:0xe8fbff})},

/* 11, drawn anew (Z-250) from her new card: a pale green ghost under a hood that is up, white glowing eyes, long hair that drifts, a torn cloak and dress over
   legs that fade away, glowing hands and green spirit smoke round her */
Phantom(M,J){const {A,g,I,R,aura}=J,C=0x2f5550,D=0x1c3a38,E=0x3f6a5f,EL=0x578a77,IN=0x143034,G=0x6fe0a0,GP=0xbff0d0,S=0xc2ead0,HR=0x93d6b0,HD=0x5fa586,HL=0xc4f2d6;J.eyes(0x5df0a8,0xf2fff8);
  const F=woman(J);F.free=false;F.fl=1;F.bend=[-.5,-.6];
  for(const [l,k,f] of [[M.legL,F.knL,F.anL],[M.legR,F.knR,F.anR]]){A(l,[[4.7,4.3,6.4,C,0,0,-2.8]]);A(k,[[4,3.6,3.6,C,.1,0,.1],[3.5,3.1,3.4,E,-.1,0,-2.2]]);A(f,[[2.9,2.5,2.6,EL,0,0,.6],[2.1,1.8,2.6,G,0,0,-1.4,1],[1.2,1,2.4,GP,0,0,-3.4,1]])}
  slimArms(J,{c:C,d:C,f:C,t:C,s:G});bells(J,{c:C,e:EL,in:IN,w:6.6});for(const e of [M.elL,M.elR])A(e,[[3.1,2.8,3,GP,.1,0,-7,1],[1.2,1.2,1.8,GP,1.6,0,-6.6,1]]);
  bust(J,{c:C,s:S,v:0});strip(J,0,.6,EL,.05,15,25);A(I,[[.6,.9,6.6,E,3.7,2.6,18,0,.12],[.6,.9,6.6,E,3.7,-2.6,18,0,-.12]]);hipsOf(J,{c:C,b:EL});A(F.hips,[[.8,2.4,2,GP,3.9,0,1.3]]);
  const rb=J.robe({pa:F.hips,z:.2,c:C,d:D,e:E,len:5.8,a:[8,10.8],b:[10.6,14],n:2,rag:3.4});for(const s of [1,-1])A(rb[0],[[.7,1.2,6,EL,5,s*1.1,-2.4,0,s*.06]]);
  shawl(J,{c:0x264846,l:E,k:G,kl:0xe2fff0,kg:1});for(const s of [1,-1])A(I,[[1.8,4.2,3.4,0x264846,4.4,s*2.7,25.4,0,s*.5],[1.9,4.4,.7,EL,4.6,s*3.2,23.9,0,s*.5]]);
  J.cape(I,{x:-6,z:28.4,len:18.5,w:14.6,w2:31,c:0x264846,c2:0x2b4e4b,lin:IN,gore:1,folds:0x1f3d3c,n:5,th:1.3,wrap:4,rag:3.4,droop:.16});
  hoodUp(J,0x2d504c,0x3f6a5f,0x1f3d3c,{g:0x9effc4});
  // her hair comes out of the hood on both sides and drifts, as if under water
  const Q=(rx,cx,m=1.3)=>({ry:.06,rx,cy:-.05,cx,m,w:.8,v:1});locks(J,[[6.4,7.4,2.4,[[1.3,4.2,5.4],[1.3,3.8,4.4],[1.2,3.2,4.4],[1,2,4.2]],Q(.06,[.3,.55,.55])],[6.4,-7.4,2.4,[[1.3,4.2,5.4],[1.3,3.8,4.8],[1.2,3.2,4.4],[1,2,4.2]],Q(-.04,[-.2,-.6,-.6])],[5.2,8.6,1.6,[[1.2,2.8,4.6],[1.1,2.4,4],[1,1.6,4]],Q(.3,[.5,.6])],[5.2,-8.6,1.6,[[1.2,2.8,4.6],[1.1,2.4,4],[1,1.6,4]],Q(-.34,[-.5,-.5])]],{c:HR,d:HD,hi:HL});
  J.motes(aura,16,(i,t,q)=>{const u=J.fr(t*.35+i/16),a=i*2.4+t*.9+u*3;q.x=Math.cos(a)*(8+u*6);q.y=Math.sin(a)*(9+u*6);q.z=4+u*34;q.s=(2.6-u*2)*(i%3?1:1.4);q.c=u<.25?0xbfffe8:i%2?G:0x3aa878});
  J.stance([.42,-.3],[-.42,-.35]);
  const s=J.grip(R,{x:2,z:-16.4,strike:'keep'});ball(J,s,2.2,0x9ffff0,0,0,0,1);J.motes(s,6,(i,t,q)=>{const a=t*4+i;q.x=Math.cos(a)*3.4;q.y=Math.sin(a)*3.4;q.z=Math.sin(t*3+i)*2;q.s=1;q.c=G})},

/* 12, drawn anew (Z-250) from her new card: short red hair that burns at its tips, eyes of ember, a brown coat edged with orange, a red cloak with the hood lowered
   round her neck, tall boots, and fire burning in both hands */
Pyromancer(M,J){const {p,A,I,H,R}=J,C=0x5e493b,D=0x463529,CL=0x7a6250,O=0xdc6c2a,OL=0xf59a44,HC=0x7a2c28,HK=0x541c1c,HE=0x9c4434,S=0xf8bf88,HR=0xbf3a1a,HD=0x8c2614,HL=0xee641e;
  const F=woman(J);F.free=false;F.bend=[-.75,-.75];slimLegs(J,{c:0x33222c,b:0x6d523c,cuff:0x8c6f50,strap:0x4e3828,sole:0x241710,low:.8,ch:1.5});slimArms(J,{c:C,d:D,f:C,t:C,s:S});cuffs(J,0x4e3828,-3.4,2.2,1.02);cuffs(J,O,-4.9,1.2,1.06);cuffs(J,OL,-5.5,.5,1.08);
  bust(J,{c:C,s:S});strip(J,0,.9,O,.1,14.2,26);A(I,[[.6,3,.7,OL,4,0,18.4],[.6,3,.7,OL,4.2,0,20.6]]);for(const s of [1,-1])A(I,[[.7,.6,9.4,CL,3.6,s*2.9,18.6,0,s*.1]]);
  hipsOf(J,{c:C,b:0x7a5c42,k:OL,kc:0xffe0a0});tails(J,{c:C,d:D,e:OL,h:O,len:9.4,o:1.5,f:.24});
  shawl(J,{c:HC,l:HE,k:OL,kl:0xffe8b0});for(const s of [1,-1])A(I,[[1.8,4.4,3.2,HC,4.5,s*2.8,25.3,0,s*.52],[1.9,4.6,.7,OL,4.7,s*3.4,23.9,0,s*.52]]);hoodDown(J,HC,OL,HK);
  J.cape(I,{x:-6.2,z:28,len:22,w:13,w2:22,c:HC,lin:HK,gore:1,folds:0x682420,n:5,th:1.3,wrap:2.8,rag:1.4,droop:.2});
  // short hair, its ends alight: tongues of it rise from her head and lick to the side
  const U=(rx,ry=-.1,cx=.1)=>({up:1,rx,ry,cx,cy:.12,t:1,m:.9,w:2.2});
  locks(J,[[1.5,0,18.4,[[3.6,4.2,3.4],[2.4,2.6,3.6]],U(.05,0,.2)],[-1,5.6,17,[[3.8,4,3.6],[2.4,2.4,3.8]],U(-.34,-.1,.22)],[-1,-5.6,17,[[3.8,4,3.6],[2.4,2.4,3.8]],U(.34,-.1,-.22)],[-6.6,2.6,16.6,[[4,5,3.8],[2.6,3,4]],U(-.1,-.5,-.2)],
    [-1.4,10.2,8.4,[[2.8,3.4,3.6],[2.2,2.4,3.8]],U(-.7,-.1,.5)],[-1.4,-10.2,8.4,[[2.8,3.4,3.6],[2.2,2.4,3.8]],U(.7,-.1,-.5)],[-9.6,-3,9,[[3.2,4.6,3.6],[2.2,2.8,3.6]],U(.1,-.9,.2)]],{c:HL,d:HR,hi:0xffa032,t:0xffb63c,th:0xffe890,tg:1});
  const fire={n:22,r:3.4,h:16,s:3.6,cols:[0xfff0a0,0xffc858,0xff8a30,0xff5a1c,0xc02a10]};J.flame(J.loose(M.hdL),2,0,-15.6,fire);
  J.stance([.44,-.35],[-.44,-.35]);
  const s=J.grip(R,{x:2,z:-15.6,strike:'keep'});J.flame(s,0,0,0,fire);p(s,2.4,2.4,2.4,0xffe080,0,0,.6,1)},

/* 13, drawn anew (Z-264) from his card: brown hair combed up, green goggles rimmed with gold, a long dark coat over a rust waistcoat with a grey tie and a gold chain, a big pocket watch, and a clock of blue light behind him */
Chronomancer(M,J){const {A,g,I,H,R,live,aura}=J,C=0x3a3840,CL=0x54525c,D=0x26242c,W=0x6e4634,S=0xe2a682,CY=0x6fd6ff,G=0xc89a3a,F=man(J,{bend:[-.35,-1]});
  legsM(J,{c:0x40353a,b:0x26242a,sole:0x121114});armsM(J,{c:C,d:D,f:C,t:G,s:S});chest(J,{c:C,s:S});
  bar(J,0,6,W,.05,14.4,27);bar(J,0,3,0xe8ecf2,.2,26,28.8);bar(J,0,1.7,0x64748a,.34,21.6,27.8);A(I,[[1.1,2.2,1.6,0x7688a0,4.7,0,27.6]]);for(const z of [22.8,20,17.2])A(I,[[.6,.9,.9,0xe0b84a,(z<18.4?3.7:4.2)+.6,1.9,z]]);horn(J,I,[[4.8,1.8,19.6,.6,G],[5.1,.6,18.4,.6,G],[4.9,-1,18.2,.6,G],[4.7,-2.6,19.6,.6,G]],6);
  lapels(J,CL,D);collar(J,C,CL);hipsM(J,{c:0x40353a,b:0x2a2224,k:G});coatM(J,{c:C,d:D,e:CL,h:CL,len:12.6,o:1.8,f:.18});ears(J,S);
  // a ring of light behind him with the twelve marks of a clock, turning slowly
  const rg=g(aura,-10,0,25);for(let k=0;k<36;k++){const a=k/36*Math.PI*2;J.veil(rg,.8,k%3?1.6:2.6,k%3?1.6:2.6,k%3?0x3aa8e0:CY,0,Math.cos(a)*19,Math.sin(a)*19)}for(let k=0;k<12;k++){const a=k/12*Math.PI*2;J.veil(rg,.8,1.4,3.4,0xbff0ff,0,Math.cos(a)*15.6,Math.sin(a)*15.6,a,0,0)}
  J.veil(rg,.8,1.2,11,CY,.2,0,4.6);J.veil(rg,.8,1.2,8,CY,.2,3,-1,1.2,0,0);live.push((h,t)=>{rg.rotation.x=t*.25});
  J.stance([.2,-.7],[-.12,-.7]);
  // the watch on its chain, face out
  const s=J.grip(R,{up:1,x:2.6,z:-15.6,strike:'keep',fp:{rz:2.7}});ARMS.Chronomancer(J,s,GOLD);
  J.motes(s,6,(i,t,q)=>{const u=J.fr(t*.6+i/6),a=i*1.05+t*1.3;q.x=.4;q.y=Math.cos(a)*(4.6+u*3);q.z=Math.sin(a)*(4.6+u*3);q.s=1.2*(1-u)+.2;q.c=CY})},

/* 14, drawn anew (Z-264) from his card: a long brown mane and a full beard, tan skin, a mantle of grey fur, straps over a bare chest, a skirt of fur, brown boots and a spear */
Beastmaster(M,J){const {p,A,g,I,H,R}=J,SK=0xc4875f,SD=0x9a6244,SL=0xd89a70,LE=0x6a4630,LD=0x4a3020,FU=0x8c8678,FL=0xb0aa9c,FD=0x6e685c,HR=0x5e3e2a,HD=0x422a1c,HL=0x7a5438,F=man(J,{arm:9.2,leg:3.7,k:1.06,bend:[-.5,-.7]});
  legsM(J,{c:0x5c5c56,b:0x7a4a30,sole:0x3a2216,cuff:FU,low:1.8,ch:1.8});for(const n of [F.knL,F.knR])A(n,[[5.7,5.4,.8,LD,-.1,0,-4.2]]);armsM(J,{c:SK,u:SK,f:LE,t:LD,s:SK});arms(J,a=>A(a,[[5.2,5,3,SL,.3,0,-1.6]]));
  // a bare chest: two broad muscles, the line down the middle, the belly in pairs
  chest(J,{c:SK,s:SK});for(const s of [1,-1])A(I,[[1,5.6,4,SL,4.8,s*3.1,25,0,s*.06],[1.05,5.2,.6,SD,4.8,s*3.1,22.9,0,s*.12]]);for(let k=0;k<3;k++)for(const s of [1,-1])A(I,[[.7,2.6,1.6,SL,(k?3.7:4.2)+.2,s*1.8,20.4-k*2.1]]);bar(J,0,.6,SD,.24,14.4,26);
  band(J,5,28.4,-5,16.4,1.9,LE,.4);band(J,-5,28.4,5,16.4,1.9,LD,.34);stack(J,g(I,5.4,0,22.4,0,Math.PI/2,0),0,0,[[0,.6,3.4,3.4,0x8a8f98],[.6,1,2.2,2.2,0xc8ccd4]],10);
  // the mantle: tufts of fur all the way round in two rows
  for(let r=0;r<2;r++)for(let k=0;k<16;k++){const a=(k+r*.5)*Math.PI/8,l=4.2+J.rnd(k*3+r)*2.4;p(I,3.2,3.6,l,(k+r)%3?FU:r?FD:FL,-.6+Math.cos(a)*(5+r*1.2),Math.sin(a)*(8.2+r*2.2),29.4-r*2.2,0,-Math.sin(a)*(.35+r*.25),Math.cos(a)*(.25+r*.2))}A(I,[[8.6,14.6,2.4,FL,-1,0,30.2]]);
  hipsM(J,{c:LE,b:0x3a2a20,k:0xc8ccd4});ragged(J,F.hips,{rx:4.6,ry:6.4,z:-.2,l:7.4,c:0x7a5230,d:0x5c3c22,n:20,f:.22});A(F.hips,[[2.8,3.2,3.4,LD,3.4,-5,-1],[1,1.2,2.8,0xece2c6,4.6,3.4,-1.6,0,.2],[1,1.1,2.2,0xece2c6,4.7,1.9,-1.4]]);
  // the beard on his chest and the mane over his shoulders
  const Q=(rx,ry,m=.6)=>({rx,ry,cy:.03,m});locks(J,[[8.6,0,1.6,[[3,8.4,3.2],[2.6,6,3.2],[1.9,3,2.8]],Q(0,.12,.5)],[1,9.6,5,[[4.2,2.4,5.4],[3.6,2.2,4.6],[2.6,1.8,3.6]],Q(.12,.05)],[1,-9.6,5,[[4.2,2.4,5.4],[3.6,2.2,4.6],[2.6,1.8,3.6]],Q(-.12,.05)],[-9.4,0,5,[[2.8,15,5],[2.6,13,5],[2.2,9,4.4]],Q(0,.1)]],{c:HR,d:HD,hi:HL});ears(J,SK);
  J.stance([.35,-.75],[-.22,-.7]);
  const s=J.grip(R,{up:1,x:1.2,z:-14,carry:[.35,-.2,0],reach:26});ARMS.Beastmaster(J,s)},

/* 15, drawn anew (Z-264) from his card: a grey hood and cloak round a body made of night with stars in it, two violet eyes and no face, light along the edge of the hand and a black hole over it; he floats */
Voidwalker(M,J){const {p,A,g,I,R,live,aura}=J,C=0x4c4c58,CL=0x62626e,D=0x34343e,N=0x17142e,ND=0x0f0d20,NL=0x2a2550,PU=0x8a5af0,ST=[0xd8c8ff,0xffffff,0xa880ff],F=man(J,{bend:[-.7,-.9]});F.fl=1;J.eyes(0xa256f0,0xc890ff);
  legsM(J,{c:N,b:ND,sole:ND});armsM(J,{c:N,f:N,s:NL});chest(J,{c:N});bells(wide(J,1.1),{c:N,e:NL,in:0x05040c,w:6.6});for(const e of [M.elL,M.elR])A(e,[[.5,.7,5.4,PU,1.9,1.5,-7,1],[.5,2.8,.6,PU,1.9,0,-8.2,1],[.5,.7,2.2,PU,2.9,-.4,-6.2,1]]);
  hipsM(J,{c:N});const rb=gownM(J,{c:N,d:ND,e:NL,len:13.4,b:[13.6,17.4],rag:4.4});
  const cp=J.cape(I,{x:-6.4,z:29.4,len:26,w:16,w2:25,c:C,c2:0x464652,lin:ND,gore:1,folds:D,n:5,wrap:4.4,rag:3.4,droop:.1});shawl(wide(J,1.18),{c:C,l:CL});
  rb.forEach((q,i)=>{for(let k=0;k<6;k++){const w=J.rnd(i*7+k)>.6?1.2:.8;p(q,.6,w,w,ST[k%3],5.2+i*1.1,(J.rnd(i*5+k)-.5)*13,-1-J.rnd(i*3+k)*4,1)}});for(let k=0;k<10;k++){const z=15+J.rnd(k+7)*12,w=k%4?.8:1.3;p(I,.6,w,w,ST[k%3],(z<18.4?3.7:z<22?4.2:4.65)+.2,(J.rnd(k)-.5)*9.4,z,1)}
  cp.forEach((q,i)=>{for(let k=0;k<3;k++)p(q,.6,.9,.9,ST[k%3],1.2,(J.rnd(i*5+k+40)-.5)*15,-1-J.rnd(i*3+k+40)*4,1)});
  hoodUp(J,C,CL,D);
  J.motes(aura,10,(i,t,q)=>{const u=J.fr(t*.3+i/10);q.x=-4+Math.cos(i*2.4)*6;q.y=Math.sin(i*2.4)*8;q.z=2+u*6;q.s=(2.6-u*2);q.c=i%2?0x2a1a50:0x1a1030});
  J.stance([.45,-.6],[-.25,-.8]);
  // the black hole: a dark heart, a turning ring of purple light and sparks falling in
  const s=J.grip(R,{up:1,x:2,z:-19,strike:'keep'});const rg=g(s,0,0,0);ARMS.hole(J,s,rg,{r:2.5,c:PU,l:0xc8a8ff,d:0x5a30a8});
  live.push((h,t)=>{rg.rotation.x=t*2.2});J.motes(s,8,(i,t,q)=>{const u=J.fr(t*1.2+i/8),a=i*.8-t*3;q.x=0;q.y=Math.cos(a)*7*(1-u);q.z=Math.sin(a)*7*(1-u);q.s=1.2*(1-u)+.2;q.c=i%2?PU:0xe0d0ff})},

/* 16, drawn anew (Z-250) from her new card: long straight silver hair, a black cassock with a waist and a white collar, a white and gold stole, a gold cross, a
   brown book with a cross and a swinging censer */
Exorcist(M,J){const {p,A,g,I,H,L,R}=J,C=0x2e2e39,D=0x1f1f28,E=0x3c3c48,W=0xece2cb,WD=0xcabf9f,S=0xf3c39e,HR=0x9c9ba8,HD=0x7f7e8b,HL=0xc4c3ce;
  const F=woman(J);F.free=false;F.bend=[-.55,-.2];slimLegs(J,{c:D,b:0x1f202a,cuff:0x34353f,sole:0x101014,low:3.4});slimArms(J,{c:C,d:C,f:C,t:C,s:S});cuffs(J,E,-5,1.3);cuffs(J,0xf2f0ea,-5.8,.5,.96);
  bust(J,{c:C,s:S});hipsOf(J,{c:C,b:D});strip(J,0,1,D,.02,14.4,27);for(const [x,z] of [[3.75,16],[3.75,18],[4.1,20],[5.2,22]])A(I,[[.5,.8,.8,0x5a5966,x,0,z]]);
  A(I,[[4.4,4.8,1.6,D,0,0,29],[1.2,2.8,1.5,0xfbf7ea,2.5,0,29.3]]);
  const rb=gown(J,{c:C,d:D,e:E,len:12.4,b:[13.4,17],f:D,fw:1.4});
  // the stole lies round her neck and hangs down both sides of the front, gold at its ends
  for(const s of [1,-1]){strip(J,s*3,2.3,W,.3,14.2,28.4);A(I,[[7.6,2.3,1.4,W,-.2,s*2.9,29.2,0,s*-.1],[1,2.3,9,W,-4,s*2.6,25.6]]);A(F.hips,[[1,2.3,3,W,4.7,s*3,.5]]);A(rb[0],[[.8,2.4,4.6,W,5.5,s*3.1,-2.1],[.9,2.5,.5,WD,5.55,s*3.1,-2.6]]);A(rb[1],[[.8,2.4,2,W,6.4,s*3.2,-.9],[.9,2.5,.6,GOLD,6.45,s*3.2,-1],[.9,2.5,.6,GOLD,6.45,s*3.2,-2.1]]);A(rb[0],[[1,.6,1.9,GOLD,5.6,s*3.1,-1.2],[1,1.5,.6,GOLD,5.6,s*3.1,-.9]])}
  A(I,[[.8,1,4.6,GOLD,5.4,0,23.3],[.8,3.2,1,GOLD,5.4,0,24.2],[.5,.4,4.4,0xc9912c,4.4,1,27,0,.4],[.5,.4,4.4,0xc9912c,4.4,-1,27,0,-.4]]);
  // straight down behind her shoulders, a lock before the right one
  const Q=(ry=.05,m=.8)=>({ry,cy:.01,m});locks(J,[[-9.2,0,1,[[2.6,8.6,6.6],[2.5,8.2,6.6],[2.2,6.6,5.6]],Q()],[-8.4,7,1.4,[[2.6,5.8,6.4],[2.4,5.4,6.4],[2,4,5]],Q()],[-8.4,-7,1.4,[[2.6,5.8,6.4],[2.4,5.4,6.4],[2,4,5]],Q()],
    [-2.6,10,1.6,[[5,2.6,5.4],[4.2,2.2,5]],Q(.12)],[-2.6,-10,1.6,[[5,2.6,5.4],[4.2,2.2,5]],Q(.12)]],{c:HR,d:HD,hi:HL});
  const b=g(M.hdL,2.4,0,-15.2);A(b,[[4.6,2.6,6.2,0x5c3422,0,0,0],[4.2,2.8,5.6,0xf2e6c8,.3,0,0],[4.7,.5,6.3,0x7a4a30,0,1.4,0],[4.7,.5,6.3,0x7a4a30,0,-1.4,0],[2.6,3.4,.8,GOLD,.2,0,1],[.8,3.4,3.2,GOLD,.2,0,.2]]);
  J.stance([.25,-1.0],[-.2,-.95]);
  // the censer hangs on its chain and swings; light shows through its slits and sparks drift up
  const s=J.grip(R,{hang:1,x:1,z:-14,pv:-1});ARMS.Exorcist(J,s,GOLD);
  J.motes(s,8,(i,t,q)=>{const u=J.fr(t*.8+i/8);q.x=Math.sin(i*2.4)*2*(1+u*2);q.y=Math.cos(i*2.4)*2*(1+u*2);q.z=-10+u*12;q.s=1.2*(1-u)+.2;q.c=u<.4?0xfff0a0:0xffc040});
  // third person: the censer is a flail, with a haft, a chain of links and spikes on the burning ball
  const f=J.grip(R,{hang:1,strike:'blade',x:1.4,z:-14,pv:1});ARMS['Exorcist flail'](J,f,GOLD);
  
  J.motes(f,8,(i,t,q)=>{const u=J.fr(t*.8+i/8);q.x=Math.sin(i*2.4)*2.4*(1+u*2);q.y=Math.cos(i*2.4)*2.4*(1+u*2);q.z=-12+u*13;q.s=1.3*(1-u)+.2;q.c=u<.4?0xfff0a0:0xffc040})},

/* 17, drawn anew (Z-250) from her new card: brown hair that floats upwards, violet eyes, a dark suit with violet seams, a cloak with a starry lining, violet
   boots and cuffs, stones that float round her and a black hole */
'Gravity Mage'(M,J){const {p,A,g,I,R,live,aura}=J,C=0x3b394c,D=0x2b2939,CL=0x504e64,PU=0x7440c8,PM=0x9d68ee,PL=0xcba4ff,CP=0x3d3962,CPL=0x5c5688,LN=0x28174c,S=0xf3c39e,BT=0x6c4699,HR=0x7f5440,HD=0x643f30,HL=0xa07656;
  const F=woman(J);F.free=false;F.fl=1;F.bend=[-.7,-.5];slimLegs(J,{c:C,b:BT,cuff:PM,strap:0x4d2f74,sole:0x2a1a4a,low:.6,ch:1.7});slimArms(J,{c:C,d:D,f:C,t:C,s:S});cuffs(J,0x8a5ae0,-4.4,2.6,1.06);cuffs(J,PL,-3,.6,1.1);
  bust(J,{c:C,s:S});strip(J,0,.8,PM,.06,14.6,26);for(const s of [1,-1]){A(I,[[.6,.7,9,PU,3.75,s*2.7,18.8,0,s*-.12],[.6,3.2,.8,PM,5,s*1.8,25,0,s*-.5]])}hipsOf(J,{c:C,b:BT,k:PL,kc:0xf2e6ff});
  tails(J,{c:C,d:D,e:PM,h:PU,len:8.4,o:2,f:.24});shawl(J,{c:CP,l:CPL,k:PL,kl:0xf6ecff,kg:1});for(const s of [1,-1]){A(I,[[1.8,4.2,2.6,CP,4.4,s*2.7,25.8,0,s*.5],[1.9,4.4,.6,PM,4.6,s*3.1,24.5,0,s*.5],[4.8,1.6,4,CP,-.6,s*4.6,31,0,s*-.24],[4.9,.6,4,PU,-.6,s*3.9,31.2,0,s*-.24]])}A(I,[[1.7,8.6,4,CP,-3.4,0,30.8]]);
  // the stars are inside the cloak
  const cp=J.cape(I,{x:-6.3,z:28.4,len:22.5,w:14,w2:27,c:CP,c2:0x37335a,lin:LN,gore:1,folds:0x2f2b4e,n:5,th:1.3,wrap:3.4,droop:.2});cp.forEach((q,i)=>{for(let k=0;k<5;k++){const w=7+i*1.5,y=(k%2?1:-1)*(w-J.rnd(i*7+k)*(4+i*.5));p(q,.5,.8,.8,k%3?0xffffff:0xc8b0ff,1.25,y,-.8-J.rnd(i*3+k)*3.4,1)}});
  // her hair floats: broad locks that rise from the crown and the sides and sway slowly
  const U=(rx,cx,ry=-.12,cy=.1)=>({up:1,rx,cx,ry,cy,m:1.1,w:.7});
  locks(J,[[2.4,-1.4,17.4,[[2.6,5.4,4.2],[2.2,4.4,4.2],[1.6,2.6,4]],U(.14,[-.5,.62])],[.4,4.8,16.8,[[2.8,5.8,4.6],[2.4,4.8,4.6],[1.8,2.8,4.2]],U(-.2,[-.3,.66])],[.2,-6,16.2,[[2.8,5.6,4.4],[2.4,4.6,4.2],[1.8,2.8,4]],U(.32,[.3,-.7])],[-4.8,.6,17.4,[[3,6.8,5],[2.6,5.4,4.8],[2,3.2,4.4]],U(.06,[.34,-.62],-.2)],
    [-7.6,-3.6,14.6,[[3,6.6,4.8],[2.4,4.8,4.4],[1.8,2.8,4]],U(.2,[.3,-.5],-.6,.16)],
    // at the sides it curls out from under the jaw and up beside her head
    [-.4,8.6,1.4,[[3,3.6,2.4],[2.8,3.8,2.8],[2.6,3.4,3.4],[2.2,2.8,3.4],[1.6,1.8,3]],U(-1.8,[.62,.72,.6,-.3])],[-.4,-8.6,1.4,[[3,3.6,2.4],[2.8,3.8,2.8],[2.6,3.4,3.4],[2.2,2.8,3.4],[1.6,1.8,3]],U(1.8,[-.62,-.72,-.6,.3])],[-2,9.6,8.8,[[2.8,3.4,2.8],[2.4,3,3.4],[1.8,2,3.2]],U(-.95,[.7,.4])],[-2,-9.6,9.4,[[2.8,3.4,2.8],[2.4,3,3.4],[1.8,2,3.2]],U(.95,[-.7,-.4])]],{c:HR,d:HD,hi:HL});
  // four stones float round her
  const st=[[0,1],[1.6,.8],[3.2,1.1],[4.7,.7]].map(([a0,k],i)=>{const q=g(aura,0,0,0);A(q,[[4*k,3.6*k,3.4*k,0x7a6a5a,0,0,0],[2.6*k,3*k,1.6*k,0x9a8a78,.6,0,1.6*k],[2*k,2*k,1.4*k,0x5a4c40,-.8,.8,-1.6*k]]);return{q,a0,i}});
  live.push((h,t)=>{st.forEach(o=>{const a=o.a0+t*.55;o.q.position.set(Math.cos(a)*17,Math.sin(a)*17,22+Math.sin(t*1.3+o.i*2)*5+o.i*3);o.q.rotation.set(t*.4+o.i,t*.3,t*.5)})});
  J.stance([.5,-.4],[-.35,-1]);
  // a larger black hole than before, two rings of light round its dark heart
  const s=J.grip(R,{up:1,x:2,z:-17.6,strike:'keep'});const rg=g(s,0,0,0);ARMS.hole(J,s,rg,{r:2.8,c:PU,l:PL,d:0x5a30a8,flat:1,big:1});
  live.push((h,t)=>{rg.rotation.z=t*2.6})},

/* 18, drawn anew (Z-250) from her new card: long moss-green hair with leaves in it, antlers, the hood pushed back, leaves round her neck, a bark-brown bodice and
   sleeves, a short skirt of leaves edged with gold, tall boots, a green cloak and green fire in both hands */
Druid(M,J){const {p,A,I,H,L,R}=J,G=0x4a6726,GD=0x1c282b,GL=0x869f3a,GK=0x35491c,LE=0x734c38,LL=0x916a4c,LD=0x4e3128,GO=0xd8b75c,S=0xefc69c,HR=0x7d9040,HD=0x5f7433,HL=0xadb863,L0=0x2b5f2b,L1=0x3f7d33,L2=0x5f9d3e,L3=0x8bbf4d,AN=0x7a5a44,AL=0x9a785c,GF=0x8bee8b;
  const F=woman(J);F.free=false;F.bend=[-.75,-.75];slimLegs(J,{c:0x643e34,b:0x74603a,cuff:0x8c7650,strap:0x57442a,sole:0x2a2012,low:.8,ch:1.6});slimArms(J,{c:0x7a543c,d:LD,f:0x7a543c,t:LD,s:S});for(const e of [M.elL,M.elR])A(e,[[3.8,1.2,3.6,LL,.1,0,-2.9],[4.3,3.6,1.3,L1,0,0,-5]]);
  bust(J,{c:LE,s:S});for(let k=0;k<4;k++)A(I,[[.5,7.8-k*.1,.7,k%2?LD:LL,k<3?3.45:3.8,0,15.8+k*1.7,0,k%2?.2:-.2]]);A(I,[[.6,.8,5.6,LD,4.75,0,23],[.6,7.6,.8,LL,4.75,0,21.8]]);
  hipsOf(J,{c:0x643e34,b:LD,k:GO,kc:0xf6e29a});
  // the skirt: two green panels edged with gold that open in front, leaves lying over them
  const [f1,f2,bk]=tails(J,{c:L1,d:L0,e:GO,h:GO,len:7,o:.9,f:.28});leaves(J,f1,[[1.1,2.4,-1.8,.3,1.05,L2],[1.2,4.4,-3.4,.2,1,L3],[1.1,2.8,-4.6,.1,.9,L2]]);leaves(J,f2,[[1.1,-2.4,-1.8,-.3,1.05,L2],[1.2,-4.4,-3.4,-.2,1,L3],[1.1,-2.8,-4.6,-.1,.9,L2]]);leaves(J,bk,[[-.8,3,-2.4,.2,1.1,L2],[-.8,-3,-2.4,-.2,1.1,L2],[-.8,0,-3.4,0,1.1,L3]]);
  // leaves round her neck, and the cloak
  leaves(J,I,[[4.6,0,25.9,0,1.05,L2],[4.5,2.2,26.2,.32,1.05,L1],[4.5,-2.2,26.2,-.32,1.05,L1],[4.2,4.2,26.8,.6,1.05,L2],[4.2,-4.2,26.8,-.6,1.05,L2],[4,1.2,28,.2,.8,L3],[4,-1.2,28,-.2,.8,L3],[5,1.1,24.6,.16,.8,L0],[5,-1.1,24.6,-.16,.8,L0]]);
  A(I,[[8.8,11.4,2,G,-.8,0,28.7],[7,8.6,1.4,GK,-.8,0,29.9]]);for(const s of [1,-1])A(I,[[7.4,3.4,2.6,G,-1.2,s*6.3,27.7,0,s*-.3],[2,2.6,2,G,3.2,s*5,27.6,0,s*.3],[7.5,.8,.8,GL,-1.2,s*8,26.8,0,s*-.3]]);
  J.cape(I,{x:-6.3,z:28.6,len:23.5,w:13,w2:21,c:G,lin:GD,gore:1,folds:GK,n:6,th:1.3,wrap:2.8,rag:1.2,droop:.24});
  hoodBack(J,G,GL,GK);sideHair(J,HR,HD,HL);
  // two long falls of hair before the shoulders, a leaf here and there
  const Q=s=>({rx:s*.02,ry:.1,cy:-.03,m:.8});for(const s of [1,-1])locks(J,[[5.2,s*7.7,2.6,[[3.2,4.2,5.6],[3.3,4.4,5.4],[3,3.8,4.8],[2.1,2.6,4]],Q(s)]],{c:HR,d:HD,hi:HL});leaves(J,H,[[7,-7.2,1.4,.5,.6,L3],[7.2,7.4,3,-.4,.6,L2]]);
  // a crown of leaves over the brow
  for(let k=0;k<9;k++){const a=(k-4)*.36;leaves(J,H,[[Math.cos(a)*9.4-.5,Math.sin(a)*10.8,13+(k%2)*.9,(k%2?.6:-.5),.8,[L2,L1,L3][k%3]]])}
  // the antlers branch out from her temples
  for(const s of [1,-1]){const B=(a,b,w,c)=>beam(J,H,[a[0],a[1]*s,a[2]],[b[0],b[1]*s,b[2]],w,c);B([-.6,7.6,15],[-1.4,11.4,20.4],2.1,AN);B([-1.4,11.4,20.4],[-1.8,14.4,24],1.9,AN);B([-1.8,14.4,24],[-1.4,14.8,29],1.6,AL);B([-1.8,14.4,24],[-2.4,18.4,26.6],1.6,AN);B([-2.4,18.4,26.6],[-2.2,19,29.8],1.3,AL);B([-1.2,10.4,19],[1.4,10,23.6],1.5,AL);B([-1.4,12.4,21.6],[-2,16.4,21.2],1.4,AL)}
  const fire={n:20,r:3.2,h:15,s:3.4,cols:[0xe8ffd8,0xb8ff9a,GF,0x3ac85a,0x1a7a3a]};J.flame(J.loose(M.hdL),2,0,-15.6,fire);
  J.stance([.42,-.35],[-.42,-.35]);
  const s=J.grip(R,{x:2,z:-15.6,strike:'keep',pv:-1});J.flame(s,0,0,0,fire);p(s,2.2,2.2,2.2,0xd8ffc8,0,0,.6,1);
  // third person: a club grown from one root, thorns all round its head and the same fire caught in it
  const c=J.grip(R,{up:1,x:1.6,z:-14.2,carry:[.34,.3,0],reach:27,pv:1}),B1=0x6a4a2a,B2=0x4c3420,B3=0x86643c,TH=0xe4d8b0;ARMS.Druid(J,c,{b:B1,d:B2,l:B3,g:GL});
  for(let k=0;k<10;k++){const a=k*2.4,z=17.6+k*1.05,r=k<3?3.4:4.2;J.rod(c,[[r-1.6,0,0,1.7,1.7,TH],[r+.6,0,.3,1.2,1.2,TH],[r+2.8,0,1,.1,.1,0xfffbe8]],{n:6,far:4,at:[0,0,z,0,0,a]})}J.flame(c,0,0,27,{n:12,r:2.4,h:9,s:2.6,cols:fire.cols})},

/* 20, drawn anew (Z-264) from his card: short brown hair, a visor of cyan light, an orange earpiece, grey armour shaped like muscles, a broken arm with bare wires and lightning, a metal fist */
Cyborg(M,J){const {A,g,I,H,L,R,live}=J,K=0x5a626b,P=0x6c757e,PL=0x929ca6,D=0x3a4048,CY=0x6fd6ff,O=0xf0902a,S=0xd89c76,F=man(J,{arm:9.2,leg:3.7,k:1.08,calm:.22,bend:[-.75,-.75]});
  legsM(J,{c:0x4e565e,b:P,sole:D,cuff:PL,low:1.8,kn:PL,sh:PL});for(const l of [M.legL,M.legR])A(l,[[6,3.6,5.6,P,.5,0,-3],[6.3,.7,5.6,D,.5,0,-3]]);
  armsM(J,{on:-1,c:K,u:P,f:P,t:D,s:PL});pauldron(J,R,-1,{r:4.7,c:P,l:PL,t:D});
  // the other arm: torn open below the shoulder, wires, a rod and a hand of bare metal
  M.clear(L);pauldron(J,L,1,{r:4.7,c:P,l:PL,t:D});A(L,[[4.2,4,2.6,K,0,0,-3.6],[1.2,1.4,2.2,PL,1.6,1.2,-5.4,0,.3],[1.2,1.2,1.8,PL,-1.4,-1.2,-5.2,0,-.3],[2.2,2.2,3.4,D,0,0,-5.6]]);A(M.elL,[[2,2,3,D,0,0,.2],[1,1,5,CY,1.2,.8,-1.6,1,.1],[.8,.8,5,O,-1,.9,-1.6,0,-.1],[1.6,1.6,4.4,PL,0,-.6,-2],[5,4.8,1.2,D,0,0,-3.8],[4.6,4.4,2,P,0,0,-5],[4.2,3.8,2.4,PL,.2,0,-6.8],[1.2,1.2,2.4,PL,2.1,1.2,-8.2],[1.2,1.2,2.6,PL,2.1,0,-8.4],[1.2,1.2,2.4,PL,2.1,-1.2,-8.2],[1.4,1.4,2,PL,.8,-2.4,-7,0,.4]]);
  // armour like muscles
  chest(J,{c:K,t:D,s:S});for(const s of [1,-1])A(I,[[1.5,6,5.2,P,5,s*3.2,25,0,s*.08],[1.2,4.6,1,PL,5.6,s*3.3,26.8,0,s*.12],[2,5.6,7.4,P,-4.4,s*3,24.6,0,s*.08]]);for(let k=0;k<3;k++)for(const s of [1,-1])A(I,[[.9,3,1.9,P,(k?3.7:4.2)+.3,s*1.9,20.6-k*2.3],[.95,2,.5,PL,(k?3.7:4.2)+.35,s*1.8,21.2-k*2.3]]);
  A(I,[[.9,2.4,2.4,O,6,3.6,25.4],[.9,1.2,1.2,0xffd090,6.2,3.6,25.4,1],[1.2,2,9,D,-5.4,0,24],[1,.9,7,CY,-5.9,0,24.2,1],[7.4,10.6,1.2,D,-.2,0,30.4]]);hipsM(J,{c:K,b:D,k:PL,kc:CY});for(const s of [1,-1])A(F.hips,[[5.4,1.4,4,P,.2,s*5.6,-1.4,0,s*.14]]);
  // the visor wraps back to the earpiece with its little microphone
  for(const s of [1,-1])A(H,[[11,1.2,3.2,D,3.8,s*9.7,8.8],[7,.8,1.4,CY,5.4,s*10.2,8.9,1]]);stack(J,g(H,-1,9.8,7.6,-Math.PI/2,0,0),0,0,[[0,1.6,6,6,D],[1.6,2.6,4.4,4.4,O]],12);stack(J,g(H,-1,-9.8,7.6,Math.PI/2,0,0),0,0,[[0,1.6,6,6,D],[1.6,2.6,4.4,4.4,O]],12);A(H,[[7,.9,.9,D,2.8,-10.8,3.4,0,0,.35,.1],[1.5,1.4,1.4,O,6.4,-10.4,1.8]]);
  // lightning crackles round the metal hand
  const ro=J.ropes(10,0x8adcff,1),a=J.v3(0,0,0),b=J.v3(0,0,0),q=J.v3(0,0,0),pr=J.v3(0,0,0);
  live.push((h,t)=>{const r=Math.floor(t*16);for(let k=0;k<2;k++){J.at(M.hdL,1,0,-8-k*5,a);const on=J.rnd(r+k*13)>.3;pr.copy(a);for(let i=0;i<5;i++){if(!on){ro.set(k*5+i,a,a,.01);continue}q.set(a.x+(J.rnd(r+i*3+k*7)-.5)*12,a.y+(J.rnd(r+i*5+k)-.5)*12,a.z+(J.rnd(r+i*7+k*3)-.3)*14);b.copy(pr).lerp(q,.6);ro.set(k*5+i,pr,b,.7);pr.copy(b)}}});
  J.stance([.3,-.7],[-.3,-.75]);
  // third person: an arc blade that folds out of the right forearm
  const bl=J.grip(R,{strike:'blade',x:3.4,z:-10.6,carry:[0,-.72,0],reach:24,pv:1});ARMS.Cyborg(J,bl,{k:K,p:P,c:CY});
  J.motes(bl,6,(i,t,q)=>{const r=Math.floor(t*18)+i*7;q.x=(J.rnd(r)-.5)*3;q.y=(J.rnd(r+3)-.5)*6;q.z=-4-J.rnd(r+5)*20;q.s=.5+J.rnd(r+9)*.9;q.c=i%2?0xffffff:0x8adcff})},

/* 20, drawn anew (Z-250) from her new card: red waves under a top hat with a wide brim, blue eyes, a dark tailcoat on a red waistcoat, a red bow tie, white
   gloves, trousers, a cape lined with red, and a fan of cards */
Illusionist(M,J){const {A,g,I,H,L,R,aura}=J,C=0x3a404d,D=0x262a36,CL=0x50586a,RD=0xa02c2c,RL=0xc03a38,RK=0x7a1822,W=0xeef2f6,TR=0x424d68,S=0xf3c39e,HR=0xc0432f,HD=0x8e2a22,HL=0xe2734a;
  const F=woman(J);F.free=false;F.bend=[-.6,-.35];slimLegs(J,{c:TR,b:0x2c303c,cuff:0x3c4252,sole:0x14161c,low:3.4});slimArms(J,{c:C,d:C,f:C,t:C,s:W});cuffs(J,W,-5.1,1.6,1.02);cuffs(J,D,-4.1,.7,1.04);
  bust(J,{c:C,s:S});strip(J,0,5.2,RD,.05,14.6,25.6);hipsOf(J,{c:TR});for(const s of [1,-1])A(F.hips,[[7.6,2.9,2.2,RD,.25,s*1.35,.6],[7.7,2,1.6,RD,.25,s*1.7,-.8,0,s*.5]]);
  for(const [x,z] of [[3.95,16.2],[3.95,18.6],[4.4,20.9]])A(I,[[.5,.9,.9,0xf2dd90,x,.9,z]]);A(I,[[.7,2.6,3.6,0xf4f6f8,5.05,0,24.4],[.8,2.8,3,0xf4f6f8,3.8,0,27.2]]);
  for(const s of [1,-1]){A(I,[[1.1,2.2,6.8,CL,5.05,s*3.7,23.4,0,s*.12],[1,2.2,3.6,CL,3.9,s*3.7,27.2,0,s*.3],[1.5,2.7,2.2,RL,4.7,s*1.9,27.8,0,s*.16],[1.6,1.2,2.8,RL,4.7,s*3,27.9,0,s*.16]])}A(I,[[1.7,1.4,1.6,RK,4.9,0,27.8]]);
  tails(J,{tc:1,c:C,d:D,e:RK,len:12});
  // the cape with its red lining and high collar
  shawl(J,{c:D,l:D});for(const s of [1,-1])A(I,[[5,1.3,6.4,D,-2.4,s*6.4,31.6,0,s*-.3],[4.6,.6,6,RD,-2.2,s*5.7,31.7,0,s*-.3]]);A(I,[[1.4,11.6,6.4,D,-5,0,31.6],[.6,10.6,6,RD,-4.1,0,31.6]]);
  J.cape(I,{x:-6.6,z:28,len:22.5,w:14,w2:26,c:0x2d313d,lin:RD,gore:1,folds:0x20242e,n:5,th:1.3,wrap:3.4,droop:.2});
  const h=g(H,-.6,0,16.4,0,-.05,0);A(h,[[24.6,18,1.3,C,0,0,0],[17,27,1.3,C,0,0,0],[21.6,23.4,1.3,C,0,0,0],[22,22,1.5,D,-.2,0,.05],[15.6,16.4,6,0x30343f,-.4,0,3.4],[16.6,17.4,6.4,0x30343f,-.4,0,9],[16.2,17,2.8,RL,-.4,0,2.2],[1,3.4,3,RK,7.8,0,2.3],[15,15.8,1,CL,-.4,0,12.4],[.7,2,8.6,CL,7.8,-4.6,7.8]]);
  // red waves: two before the shoulders, three down her back
  sideHair(J,HR,HD,HL);const Q=(s,m=.8)=>({rx:s*.2,cx:[s*-.5,s*.6,s*-.42],ry:.08,m});locks(J,[[5.4,7.6,3.4,[[3,4.6,4.8],[3,5.2,4.6],[3,4.6,4.6],[2.2,3,4]],Q(1)],[5.4,-7.6,3.4,[[3,4.6,4.8],[3,5.2,4.6],[3,4.6,4.6],[2.2,3,4]],Q(-1)],
    [-9.4,0,2,[[3,9,5.6],[2.8,9.4,5.4],[2.2,6,5]],Q(.5)],[-8.4,6.8,2.4,[[3,6,5.4],[2.8,6.4,5.2],[2.2,4,4.8]],Q(1)],[-8.4,-6.8,2.4,[[3,6,5.4],[2.8,6.4,5.2],[2.2,4,4.8]],Q(-1)]],{c:HR,d:HD,hi:HL});
  const c1=g(M.hdL,2,0,-15.6);A(c1,[[.5,3.2,4.6,W,0,0,0],[.55,1.2,1.2,0xc81818,.05,0,.4]]);
  J.motes(aura,8,(i,t,q)=>{const u=J.fr(t*.5+i/8),a=i*2.4+t;q.x=Math.cos(a)*(10+u*4);q.y=Math.sin(a)*(10+u*4);q.z=10+u*30;q.s=1.4*(1-u)+.2;q.c=i%2?0xd080ff:0xffffff});
  J.stance([.4,-.6],[-.3,-1]);
  const s=J.grip(R,{up:1,x:2.4,z:-15,strike:'keep',fp:{rz:2.8}});ARMS.Illusionist(J,s,{w:W,d:D})}
};

/* The Detective's Wolf Form, as the 2D drawing has him (drawWolf in render.js): an upright werewolf in his police cap with its
   gold badge, a navy trench coat open over a grey vest, white shirt and red tie, a tan fur collar, clawed hands, navy trousers,
   brown boots and a tail. Built on the hero skeleton and drawn a little bigger than the Detective (size in vxHeroOf). */
export const FORMS={
'Wolf Form'(M,J){M.ownHead=1;M.clear(M.head,M.legL,M.legR);const {A,g,I,H,live}=J,N=0x26304a,ND=0x18203a,NL=0x34405e,F=0x4a3020,FL=0x8a6a4a,FD=0x2a1a10,BT=0x3a2414,CL=0xf0ead8,EY=0xffd040,GO=0xd8b040;
  coat(J,N,ND,{under:0x9a9a88,ow:6,len:10.6,collar:false,btn:NL});
  A(I,[[1.1,2.4,5,0xf2ecd8,5.7,0,26],[1.3,1.4,8,0xb02020,6,0,23.2],[1.4,2.2,1.6,0x801010,6.1,0,19.4],[1.4,2.6,3,GO,5.9,4.8,24.6],[1.5,1.2,1.2,0xfff0a0,6.1,4.8,25,1],[10.8,14.4,1.8,ND,0,0,15],[12,16,3,0xc8a060,-.4,0,29.4],[6,14,4.4,F,-4,0,31.2],[2,12,2,FD,-6.8,0,29.6]]);
  // the tail sways, and swings harder when he runs
  const tl=g(I,-5.6,0,14.4,0,.85,0);A(tl,[[5.2,5.2,3,FD,0,0,-1],[5,5,12,F,0,0,-6.4],[4,4,4.4,FL,0,0,-14]]);live.push((h,t)=>{tl.rotation.x=Math.sin(t*(3+7*M.flow))*.35-(M.swS||0)*.5;tl.rotation.y=.85+M.flow*.35});
  legs(J,l=>A(l,[[6.4,6,9.4,0x2a3550,0,0,-5],[6.6,6.2,1.2,ND,0,0,-1.2],[9,6.6,3,BT,1.6,0,-11.8],[9.2,6.8,.9,0x1a0e06,1.6,0,-13],[1.4,1,1.6,CL,6.4,1.8,-12],[1.4,1,1.6,CL,6.4,-1.8,-12]]));
  // big fur hands with three claws each, out of navy sleeves
  arms(J,a=>{J.arm(a,N,F,{w:5.4,l:12.6});A(a,[[6.2,6.2,2.2,ND,0,0,-10.4],[6.4,6.4,1.6,FL,0,0,-12],[5.8,5.8,4.4,F,0,0,-14.2]]);for(let k=-1;k<=1;k++)A(a,[[1.2,1.2,4,CL,2.2,k*1.9,-17.8,0,0,-.35]])});
  // the head: fur skull, a long pale snout, a black nose, teeth, glowing eyes under dark brows, cheek ruffs and tall ears
  A(H,[[13,14,12,F,-.5,0,6.6],[11,12,3,FD,-1,0,13.4],[8,8,6.4,FL,9,0,3.6],[6,7,2.4,F,9.4,0,7.2],[2.2,3.2,2.2,0x101010,13.3,0,5.8],[7,7.4,1.6,0x801818,9.5,0,.4],
    [1,1,1.6,CL,12.6,2.4,1.2],[1,1,1.6,CL,12.6,-2.4,1.2],[1,1,1.4,CL,12.6,.9,1.4],[1,1,1.4,CL,12.6,-.9,1.4],[6,15,3,FD,-1,0,-.6],
    [1,2.4,2,EY,6.2,3.2,8.6,1],[1,2.4,2,EY,6.2,-3.2,8.6,1],[1.2,3,1,FD,6.3,3.2,10.2],[1.2,3,1,FD,6.3,-3.2,10.2]]);
  for(const s of [1,-1])A(H,[[6,2.4,6,F,0,s*7.6,4,0,s*-.2],[3,3,7,F,-2,s*4.8,16,0,s*-.15],[1,1.6,4,FL,-.4,s*4.8,15.8,0,s*-.15]]);
  // the police cap, tipped back a little: navy crown, black peak and the gold badge
  const cap=g(H,0,0,13.6,0,-.1,0);A(cap,[[14.6,14.6,4.4,N,-1,0,1.8],[15,15,1.2,ND,-1,0,-.2],[6,13,1.2,0x101018,6.4,0,-.4],[1,3,3,GO,6.2,0,2.4],[1.1,1.6,1.6,0xfff0a0,6.3,0,2.4,1]]);
  J.stance([.35,-.55],[-.35,-.55])}
};
