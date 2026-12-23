/* The 20 heroes' looks (Phase 5.1, owner request 2026-12-07: "card accurate character for heroes, the same like for villains"),
   read from their cards and built the way the villains are (villains.js): the game's own legs, arms and drawn head from rigModel
   (voxel.js), then clothes, armour, hats, hoods and the weapon they start with, made with the tools in joined.js. The colours
   follow each hero's record in rig.js, so they match the 2D sprites. x forward, y to the left of the picture when they face you,
   z up (feet 0, shoulders 28, chin 29.5); head parts are measured from the chin, and the drawn face is about 9 in front.
   The weapon arm is R. Drawing only. */
import {KIT3} from './villains.js';
import {woman,slimLegs,slimArms,skirt,hoodBack,sideHair,braid,bowOf,bust,hipsOf,tails,gown,bells,locks,hoodUp,hoodDown,leaves,strip,cuffs,shawl,beam,tone} from './women.js';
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
/* 1: brown fedora, tan trench coat open on a dark suit, white shirt and tie; the gold badge in his free hand */
Detective(M,J){const {A,g,I,H,L,R}=J,C=0x9a7a48,D=0x6e5530,HAT=0x6b5540,HB=0x2e241a,S=0xf0c8a0;
  coat(J,C,D,{under:0x34302e,ow:5,len:8.6,btn:0x4a3a24});A(I,[[1.1,2.4,6,0xe8e2d4,5.5,0,25.6],[1.3,1.3,7,0x2a2e3a,5.8,0,23.4],[1.4,1.8,1.4,0x2a2e3a,5.9,0,26.8],[10.8,14.4,1.8,D,0,0,15]]);
  for(const s of [1,-1])A(I,[[2,5,1.6,D,1,s*7.4,27.6]]);
  pants(J,0x3a3632,0x1c1a18);arms(J,a=>{J.arm(a,C,S);A(a,[[5.2,5.2,1.8,D,0,0,-10.2]])});
  const h=g(H,-.8,0,15.2,0,-.08,0);A(h,[[25,25,1.4,HAT,0,0,0],[24,1.4,1.4,0x5a4632,0,12.2,.2],[24,1.4,1.4,0x5a4632,0,-12.2,.2],[15.6,15.6,7.6,HAT,-.6,0,4.2],[16,16,2.2,HB,-.6,0,1.6],[4,16,1.4,0x5a4632,1.6,0,8.6],[3,7,1,0x5a4632,-4.6,0,8.4]]);
  const b=g(L,2.4,0,-15.2);A(b,[[1.2,4.4,6,0x3a2a1a,0,0,-.6],[1,3.6,4,GOLD,.5,0,.2],[1.2,1.8,1.8,0xffe680,.7,0,.6,1]]);
  J.stance([.2,-.8],[-.15,-1.02]);
  const s=J.grip(R,{strike:'blade',x:2,z:-14.6,carry:[0,.15,0]});A(s,[[2.4,2,9,GUN,.9,0,-4.4],[4.2,2.2,2.8,GUN2,-1.4,0,.2],[1.6,2.2,2.4,GUN,-.2,0,-1.6],[2,2.2,1.6,0x6a4a2e,-1.5,0,1.8],[1,1,1,0x8a8f98,1.9,0,-8.4]])},

/* 2: black hoodie with the hood up, a mask over the eyes, harness straps, pouches, knee pads and a grappling hook */
Vigilante(M,J){const {p,A,I,R}=J,C=0x2a2c36,D=0x1c1d24,E=0x343744,ST=0x3a3326;J.eyes(0xeeeae0);
  torso(J,C);A(I,[[1,8.4,4.4,E,5.3,0,17],[1.1,.8,13,D,5.5,0,22],[1.2,1.8,17,ST,5.7,0,22,0,.62],[1.2,1.8,17,ST,5.8,0,22,0,-.62],[1.6,2.6,2.6,0x8a8f98,6.2,0,22.8]]);
  belt(J,0x2a2620,14.6,{buckle:0x6a6a70});for(const s of [1,-1])A(I,[[3.4,3.4,3.6,0x3a3a34,4.6,s*5,12.6],[3.6,3.6,1,0x2a2a26,4.6,s*5,14.2]]);
  pants(J,0x23252f);legs(J,l=>A(l,[[1.8,5.2,3.6,0x3a3c46,3.2,0,-6],[2,4,1,0x4a4c56,3.4,0,-4.6]]));boots(J,0x1a1a20,0x101014,{h:5.4});
  arms(J,a=>{J.arm(a,C,0x15161e);A(a,[[5.2,5.2,3,0x15161e,0,0,-11],[1.2,3,1.2,0xe2b48a,2.5,0,-14.8]])});
  J.hood(0x20222c,0x2c2e38,{d:0x18191f});
  J.stance([.3,-.9],[-.3,-.9]);
  const s=J.grip(R,{strike:'blade',x:1.6,z:-14.2,carry:[0,.2,0]});A(s,[[2,2,5,0x3a3c44,0,0,-1.6],[1.4,1.4,7,STEEL,0,0,-7.4],[1.4,1.4,4,STEEL,0,1.6,-12.2],[1.4,3.8,1.4,STEEL,0,2.6,-13.8],[1.4,1.4,3.4,STEEL,0,3.8,-12.2],[1.2,1.2,1.6,0xd0d4dc,0,3.8,-10],[1.4,1.4,4,STEEL,0,-1.6,-12.2],[1.4,3.8,1.4,STEEL,0,-2.6,-13.8],[1.4,1.4,3.4,STEEL,0,-3.8,-12.2]]);
  for(let k=0;k<5;k++)p(I,4.6,1.2,1.2,0x8a7a5a,-2+k*.2,7.8,12+k*1.1,0,0,.3*k)},

/* 3: dark plate with gold trim, a full helm with a T visor and a gold crest, round shoulders, a gold sword and a kite shield */
Guardian(M,J){M.ownHead=1;M.ownOff=1;const {p,A,I,H,L,R}=J,K=0x3a3c48,B=0x484a58,N=0x2e3038,X=0x50525e;
  torso(J,K);A(I,[[1.6,12.4,10,B,5.4,0,23.8],[1.8,1.6,8,GOLD,6.2,0,23.6],[1.8,6,1.6,GOLD,6.2,0,25.2],[1.7,12.8,.8,GOLD,5.5,0,28.6],[1.6,13,9,B,-5.3,0,24]]);
  for(let k=0;k<3;k++)p(I,11,14.8,1.8,k%2?0x34363f:0x444654,0,0,17.6-k*1.9);belt(J,0x2a2420,14,{buckle:GOLD});for(const s of [1,-1])A(I,[[10.8,6.6,4.4,K,0,s*3.6,11.4],[11,6.8,.8,GOLD,0,s*3.6,9.4]]);
  legs(J,l=>A(l,[[6.6,6,6,K,.2,0,-3],[2,5.6,3,X,3,0,-6],[1.4,3,2,GOLD,3.8,0,-6],[6.8,6.2,4,B,.2,0,-9.2]]));boots(J,K,GOLD);
  arms(J,a=>{J.arm(a,N,K,{w:5});A(a,[[9,9,5,B,0,0,.4],[9.6,9.6,1.2,GOLD,0,0,-2.2],[7,7,2,X,0,0,3],[5.8,5.8,5,B,0,0,-9],[6,6,.8,GOLD,0,0,-6.6],[4.8,4.8,3.4,K,0,0,-13.4]])});
  A(H,[[16,17,15,K,0,0,7.8],[14,15,3,B,-.4,0,16.6],[1.2,15.4,13,B,8.2,0,7.4],[1.4,11,1.8,0x0a0a0e,8.7,0,9.6],[1.4,2.4,6.4,0x0a0a0e,8.7,0,5.8],[1.5,12.6,.8,GOLD,8.8,0,11],[1.5,.8,6.6,GOLD,8.8,1.6,5.8],[1.5,.8,6.6,GOLD,8.8,-1.6,5.8],[16,1.6,2.6,GOLD,-.6,0,18.2],[16.4,17.4,1,GOLD,0,0,.6],[1,1.6,1,0xffd870,8.95,2.6,9.6,1],[1,1.6,1,0xffd870,8.95,-2.6,9.6,1]]);
  for(const s of [1,-1])A(H,[[6,1.4,9,X,4,s*8.6,5.4],[1,1,1,GOLD,7.2,s*9.4,8]]);
  J.stance([.3,-.75],[-.15,-1.05]);
  // the shield stays upright on the arm, facing forward
  const sh=J.grip(L,{up:1,x:4.6,y:2.4,z:-9,strike:'keep'});A(sh,[[2,15.6,10,K,0,0,3],[2,13.2,5,K,0,0,-4.4],[2,9.4,4,K,0,0,-8.8],[2,5,3,K,0,0,-12],[2,1.8,2,K,0,0,-14.2],[2.1,16.4,1.2,GOLD,0,0,8.4],[2.1,1.2,11.6,GOLD,0,7.9,1.6],[2.1,1.2,11.6,GOLD,0,-7.9,1.6],[2.1,1.2,5,GOLD,0,5.6,-6.4],[2.1,1.2,5,GOLD,0,-5.6,-6.4],[2.1,1.2,4,GOLD,0,3.2,-10.6],[2.1,1.2,4,GOLD,0,-3.2,-10.6],[2.2,1.6,19,GOLD,.1,0,-2],[2.2,10.4,1.6,GOLD,.1,0,3.4],[1,2.4,2.4,0xfff0a0,1.2,0,3.4,1]]);
  const s=J.grip(R,{strike:'blade',x:1.4,z:-14.2,carry:[0,.25,0]});A(s,[[1.8,1.8,4,0x4a3020,0,0,.4],[2.4,2.4,1.6,GOLD,0,0,2.8],[2.4,7,1.6,GOLD,0,0,-2.2],[2.6,1.2,17,0xf8e090,0,0,-11.6,1],[1,1.4,17,0xfff4c0,0,0,-11.6,1],[1.6,.8,2,0xfff8d8,0,0,-20.8,1]])},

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
  J.stance([.12,.1],[-.14,-.55]);
  // the bow stays upright in the hand, its curve to the front and the string behind
  const s=J.grip(R,{up:1,x:2,z:-14,strike:'keep'});A(s,[[1.8,1.8,4.4,LEATD,0,0,0],[1.4,1.6,6,WOOD,.8,0,4.8],[1.4,1.6,6,WOOD,-.2,0,10.4],[1.2,1.4,4,WOODD,-1.6,0,14.4],[1.4,1.6,1.4,SI,-2,0,16.4],[1.4,1.6,6,WOOD,.8,0,-4.8],[1.4,1.6,6,WOOD,-.2,0,-10.4],[1.2,1.4,4,WOODD,-1.6,0,-14.4],[1.4,1.6,1.4,SI,-2,0,-16.4]]);bowOf(J,s,-2.4,16)},

/* 5: messy hair and green goggles, a brown coat, a metal left arm, a pack of tanks and pipes, and a ray gun */
Inventor(M,J){const {A,I,L,R}=J,C=0x6a4a2a,D=0x4e3420,ME=0x8a929c,MD=0x5a626c,CU=0xc8742a,G=0x3ac85a;
  coat(J,C,D,{under:0x7a8a70,ow:4.6,len:10});A(I,[[1.1,4,1.2,0x5a6a50,5.6,0,26],[10.8,14.4,1.8,0x3a2a1a,0,0,14.8],[1.2,2.4,2,0xb8bcc4,5.9,0,14.8]]);
  pants(J,0x2c3a5a,0x3a2a1a);J.arm(R,C,0xf0c8a0);A(R,[[5.2,5.2,1.6,D,0,0,-10]]);
  // the metal arm, with a copper pipe, a glowing joint and claw fingers
  J.arm(L,ME,MD,{w:4.8});A(L,[[6,6,4,MD,0,0,-.4],[5,5,2,0x3a3e44,0,0,-6.4],[1,1.2,9,CU,2.8,0,-6],[1.2,1.2,1.2,G,2.8,0,-6.4,1],[4.6,4.6,3.6,0x9aa2ac,0,0,-12.8],[1.4,1.2,3.4,0x9aa2ac,2,1.6,-15.6],[1.4,1.2,3.4,0x9aa2ac,2,-1.6,-15.6],[1.4,1.2,2.8,0x9aa2ac,-1.2,0,-15.2]]);
  A(I,[[5,12,12,0x5a4a3a,-8,0,23],[4,4,13,0x9aa2ac,-11.2,3.4,24],[4,4,13,0x9aa2ac,-11.2,-3.4,24],[4.4,4.4,1,CU,-11.2,3.4,30.4],[4.4,4.4,1,CU,-11.2,-3.4,30.4],[4.4,4.4,1,CU,-11.2,3.4,18],[4.4,4.4,1,CU,-11.2,-3.4,18],[1.4,1.4,3,MD,-11.2,3.4,32],[1.4,1.4,3,MD,-11.2,-3.4,32],[1.6,1.6,7,CU,-7,7.2,30.4,0,0,.6],[1.6,6,1.6,CU,-3,8.4,33],[1.2,1.2,1.2,G,-11.2,0,27,1]]);
  J.motes(I,4,(i,t,q)=>{const u=J.fr(t*.5+i/4);q.x=-11.2;q.y=(i%2?3.4:-3.4)+Math.sin(t+i)*.8;q.z=34+u*7;q.s=1.6*(1-u)+.2;q.c=0xc8ccd0});
  J.stance([.18,-.95],[-.15,-1]);
  const s=J.grip(R,{strike:'blade',x:2,z:-14.4,carry:[0,.15,0]});A(s,[[4,2.4,3,0x7a4a2a,-1.8,0,-.2],[3.4,3,6.4,0x9aa2ac,.8,0,-3.6],[4.6,4.6,1.4,CU,.8,0,-5],[4.6,4.6,1.4,CU,.8,0,-7.2],[2,2,4,MD,.8,0,-9.4],[2.8,2.8,1.4,G,.8,0,-11.6,1],[1.2,1.2,3,G,2.6,0,-4,1]])},

/* 6: a black helmet with a red and gold badge, a turnout coat with yellow and silver bands, an air tank and a red axe */
Firefighter(M,J){const {A,g,I,H,R}=J,C=0x2e2a24,Y=0xe8d84a,SV=0xc0c4c8,BK=0x1c1c20;
  torso(J,C);A(I,[[10.6,14.2,5,C,0,0,11.6],[10.8,14.3,2.2,Y,0,0,24.6],[10.9,14.4,.8,SV,0,0,24.6],[10.8,14.3,2.2,Y,0,0,16.6],[10.9,14.4,.8,SV,0,0,16.6],[10.8,14.3,2,Y,0,0,10.4],[1,1.6,14,Y,5.4,4,21],[1,1.6,14,Y,5.4,-4,21],[1,.9,14,0x8a8478,5.5,0,20],[4,14.4,3.4,C,-.6,0,29.8]]);
  for(const s of [1,-1])A(I,[[12,1.6,1.2,0x2a2622,0,s*4.4,29.8],[1.4,2,4,0x2a2622,5.6,s*4.4,26.6]]);
  A(I,[[5,6.4,14,0xb8b0a0,-8.8,0,24],[5.2,6.6,1.2,0x8a8478,-8.8,0,30.2],[2.4,2.4,2,0x6a6458,-8.8,0,32],[1,9,1.4,0x2a2622,-6.4,0,27.6],[1,9,1.4,0x2a2622,-6.4,0,19.6]]);
  legs(J,l=>A(l,[[6,5.4,9.4,C,0,0,-5],[6.1,5.5,1.8,Y,0,0,-7.4],[6.2,5.6,.6,SV,0,0,-7.4]]));boots(J,BK,0xe8b82a,{h:5});
  arms(J,a=>{J.arm(a,C,BK);A(a,[[5.2,5.2,2,Y,0,0,-8],[5.3,5.3,.7,SV,0,0,-8],[5,5,3.6,BK,0,0,-12.8]])});
  // the helmet: a dome with a comb, a long brim at the back and the badge on the front
  const h=g(H,0,0,13.2);A(h,[[18,17,6,BK,-.6,0,2.6],[13.4,12.6,3,BK,-.8,0,6.6],[20,18,1.4,BK,-1,0,-.2],[9,18.6,1.4,BK,-10.4,0,-1.4,0,0,-.15],[15,1.8,1.8,0x34343a,-.6,0,8.6],[18.2,17.2,1,0xc89a2a,-.6,0,.9],[1.6,6.4,7.4,0xc82828,9,0,3.4],[1.8,4.2,4.8,GOLD,9.2,0,3.6],[1.9,2.2,2.6,0xc82828,9.3,0,3.8]]);
  J.stance([.25,-.92],[-.2,-.95]);
  const s=J.grip(R,{strike:'blade',x:1.4,z:-14,carry:[0,.1,0]});A(s,[[1.9,1.9,19,0xb02020,0,0,-7.4],[2.2,2.2,2,0x2a2a30,0,0,1.2],[6.6,1.6,7.6,STEEL,3.3,0,-16.6],[1.2,1.8,7.8,0xe0e6ee,6.8,0,-16.6],[2.8,2,3,0x3a3a40,-1.6,0,-16.6],[1.4,1.6,2,STEEL,-3.6,0,-16.6]])},

/* 7: long dark hair under a purple bandana, a long duster, a vest crossed by two ammo belts, a gun belt and a shotgun */
Gunslinger(M,J){M.ownOff=1;const {p,A,I,L,R}=J,C=0x3a3430,D=0x2a2420,V=0x5a4a3e,BR=0xc8962a;
  coat(J,C,D,{under:V,ow:6,len:11.4,btn:BR});for(const k of [-1,1])for(let i=0;i<5;i++){p(I,1.2,2.2,2.2,0x3a2618,5.7,k*(3.6-i*1.8),25.6-i*2.4);p(I,1.3,1,1.2,BR,6.2,k*(3.6-i*1.8),25.6-i*2.4)}
  A(I,[[11,14.6,2.2,0x4a3220,0,0,14.4],[1.2,3.4,2.6,BR,5.8,0,14.4],[3,3,7,0x3a2618,1,-7.6,11.6]]);
  pants(J,0x3a3430);boots(J,0x2a201a,0x15100c,{h:6});
  arms(J,a=>{J.arm(a,C,0xe2b48a);A(a,[[5.4,5.4,2,D,0,0,-10.4],[4.6,4.6,2.6,0x2a201a,0,0,-12.4]])});
  knot(J,0x7a3ab0,10);
  J.stance([.2,-.95],[-.25,-1]);
  const gun=G=>A(G,[[2.6,2.2,6,WOOD,-.8,0,3],[3,2.4,4,GUN,0,0,-1],[1.5,1.3,14,GUN,.7,.72,-10],[1.5,1.3,14,GUN,.7,-.72,-10],[2,2.8,4,WOOD,-.6,0,-6],[2,2.9,1,0x8a8f98,.6,0,-16.4],[1.4,1.4,1.6,BR,-.6,0,-2.8]]);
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
  const s=J.grip(R,{up:1,x:1.4,z:-14,carry:[.75,-.55,0]});A(s,[[1.6,1.6,6,WOODD,0,0,1],[2.2,2.2,1,WOODD,0,0,-2.2],[1.8,1.8,3,0x2a2a30,0,0,-.4],[2.6,2.6,9,0xc89a60,0,0,8.4],[3.2,3.2,7,0xd8aa70,0,0,14.6],[3,3,1,0xb88a50,0,0,18.4]])},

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
  const s=J.grip(R,{up:1,x:3,z:-14.6,strike:'keep',carry:[0,-.25,0]});A(s,[[5.6,4.6,.9,0x5a3418,0,2.4,0,0,-.28],[5.6,4.6,.9,0x5a3418,0,-2.4,0,0,.28],[5.2,4.2,.8,0xe8dcc0,0,2.2,.7,0,-.28],[5.2,4.2,.8,0xe8dcc0,0,-2.2,.7,0,.28],[5.8,1.2,1.4,0x3a2010,0,0,-.2],[1,1,.4,PU,0,1.8,1.3,1],[1,1,.4,PU,0,-2,1.3,1]]);
  J.motes(s,9,(i,t,q)=>{const u=J.fr(t*.7+i/9),a=i*2.4+t;q.x=Math.cos(a)*1.6*(1+u);q.y=Math.sin(a)*2.4*(1+u);q.z=1.6+u*12;q.s=1.6*(1-u)+.3;q.c=u<.3?0xe8c8ff:i%2?PU:0x7a30c0})},

/* 10: Falcon EX (key Patriot; his card is falcon-ex.jpg): a blue helm with white wings, red trim, a glowing V visor and a silver
   jaw guard, a red scarf, a red falcon on a silver chest, feathered blue shoulders, a red gauntlet with cyan knuckles, a glowing orb
   on the other wrist, a red cape, and red and white shins */
Patriot(M,J){M.ownHead=1;const {p,A,g,I,H,L,R,live}=J,B=0x2f55c8,BL=0x4a78e8,BD=0x24439e,RD=0xd82a2a,RDD=0xb81e2a,W=0xf0f0f0,SV=0xc8ccd6,CY=0x6fe8ff,VS=0x0e1622;
  torso(J,B);A(I,[[1.8,13,9.6,SV,5.4,0,24.2],[1.6,12.6,9.6,SV,-5.4,0,24.2],[1.2,5,4.6,0xe4e8f0,5.3,0,17.6],[1.2,1.6,4.6,BD,5.35,3.4,17.6],[1.2,1.6,4.6,BD,5.35,-3.4,17.6],[10.8,14.4,2,0xe8eaf0,0,0,14.6],[1.2,3.4,2.6,SV,5.9,0,14.6],[1.3,1.6,1.4,CY,6.1,0,14.6,1]]);
  J.pix(I,['R         R','RR       RR',' RRR   RRR ','  RRRRRRR  ','    RRR    ','     R     '],{R:RD},{x:6.4,z:24.6,k:.85,d:1});
  // the scarf: a band round the neck, a knot in front and a tail that streams behind
  A(I,[[11.6,15.6,2.6,RD,0,0,28.8],[1.4,6,3.2,RD,6,0,27],[1.5,2.4,2.4,RDD,6.3,0,26.6]]);const sc=g(I,-5.8,4,28.4);A(sc,[[1.2,3.2,9,RD,0,0,-4.5],[1.3,3.4,1.2,RDD,0,0,-8.6]]);
  live.push((h,t)=>{sc.rotation.y=.7+M.flow*.8+Math.sin(t*4)*.14;sc.rotation.x=-.35+Math.sin(t*2.6)*.08-(M.swS||0)*.45});
  J.cape(I,{x:-6.6,z:27.4,len:21,w:16,w2:21,c:RD,c2:0xc42424,lin:0x8a1420,n:5,wrap:2.6});
  legs(J,l=>A(l,[[5.9,5.4,6,B,0,0,-3.2],[2.2,5.8,3.4,W,3,0,-6.2],[1.4,3,1.6,RD,4.2,0,-6.2],[6.2,5.8,4.4,RD,.2,0,-9.4],[1.4,5.9,4,W,3.2,0,-9.8]]));boots(J,W,RD,{h:3.6});
  // feathered shoulders, silver arms and blue forearm guards
  arms(J,a=>{J.arm(a,SV,W,{w:4.6});A(a,[[8.6,8.6,4.6,B,0,0,.8],[8.8,8.8,1.2,W,0,0,-1.8],[8,8.4,1.4,BL,-.2,0,-3],[7.2,8,1.2,W,-.4,0,-4.2],[6.4,7.4,1.2,B,-.6,0,-5.2],[5.6,5.6,4.6,B,0,0,-9.6],[5.8,5.8,.8,RD,0,0,-7.4]])});
  A(R,[[5.6,5.6,4.2,RD,0,0,-13.4],[5.8,5.8,1,RDD,0,0,-11.2],[1.2,4.4,1.4,CY,2.95,0,-14.4,1]]);
  A(L,[[5.2,5.2,3.6,W,0,0,-13.4]]);disc(J,L,3.2,1,SV,2.6,0,-10.4);ball(J,L,2.2,CY,3.2,0,-10.4,1);
  // the helm: shell and dome, red trim round the visor and over the top, the V of light, the jaw guard and lights at the ears
  A(H,[[16,17,14,B,-.2,0,8.2],[13,15,3,B,-.6,0,16.4],[10,12,1.6,BL,-1,0,18.2],[1.2,15.4,7.4,VS,8.2,0,9.2],[1.4,15,4.6,SV,8.2,0,3.2],[1.5,1,3.2,0x6a7080,8.95,2.2,3],[1.5,1,3.2,0x6a7080,8.95,0,3],[1.5,1,3.2,0x6a7080,8.95,-2.2,3],
    [1.4,15.6,1.2,RD,8.4,0,13.4],[1.4,1.2,7,RD,8.4,7.6,9.6],[1.4,1.2,7,RD,8.4,-7.6,9.6],[1.6,2.4,4.4,RD,8.2,0,15.6],[13,2.4,1,RD,-1.2,0,19.4],[16.4,17.4,1,BD,-.2,0,1.4]]);
  J.pix(H,['CC         CC',' CCC     CCC ','  CCCC CCCC  ','    CCCCC    ','      C      '],{C:[CY,1]},{x:8.95,z:9.6,k:.9,d:.8});
  for(const s of [1,-1]){A(H,[[3,1.2,3,SV,1.6,s*8.9,7.4],[2,1.4,2,CY,1.6,s*9.3,7.4,1]]);
    // a wing rising from each side of the helm, leaning out and back
    const wg=g(H,-2,s*8.4,10.4,0,-.28,0);[[13,W],[14.6,BL],[12.4,B],[10,W],[7.6,BL]].forEach(([l,c],k)=>{const f=g(wg,-k*1.4,0,0,-s*(.08+k*.17),0,0);A(f,[[1.8,3.2,l,c,0,0,l/2],[1.9,2,2.4,k%2?W:BL,0,s*.5,l-.6]])});A(wg,[[3.4,3.4,3.4,RD,-1.8,s*.6,1]])}
  J.stance([.35,-.55],[-.25,-1.3]);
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
  const fire={n:22,r:3.4,h:16,s:3.6,cols:[0xfff0a0,0xffc858,0xff8a30,0xff5a1c,0xc02a10]};J.flame(M.hdL,2,0,-15.6,fire);
  J.stance([.44,-.35],[-.44,-.35]);
  const s=J.grip(R,{x:2,z:-15.6,strike:'keep'});J.flame(s,0,0,0,fire);p(s,2.4,2.4,2.4,0xffe080,0,0,.6,1)},

/* 13: brown hair and green goggles, a long dark coat on a brown waistcoat with a gold chain, a big pocket watch and a clock of light */
Chronomancer(M,J){const {A,g,I,R,live,aura}=J,C=0x20222c,D=0x15161e,W=0x6a4a2a,CY=0x6fd6ff;
  coat(J,C,D,{under:W,ow:5.4,len:13});A(I,[[1.2,3,2.4,0xe8e4d8,5.7,0,27.4],[1.3,1.6,4,0x3a7ab8,6,0,25.6],[1,.6,5,GOLD,5.85,1.2,19.6,0,.6],[1.2,1,1,GOLD,5.9,0,22.4],[1.2,1,1,GOLD,5.9,0,19.6]]);
  pants(J,C,0x1c1a18);arms(J,a=>{J.arm(a,C,0xf0c8a0);A(a,[[5.2,5.2,1.8,D,0,0,-10.2]])});
  // a ring of light behind him with the twelve marks of a clock, turning slowly
  const rg=g(aura,-10,0,25);for(let k=0;k<36;k++){const a=k/36*Math.PI*2;J.veil(rg,.8,k%3?1.6:2.6,k%3?1.6:2.6,k%3?0x3aa8e0:CY,0,Math.cos(a)*19,Math.sin(a)*19)}for(let k=0;k<12;k++){const a=k/12*Math.PI*2;J.veil(rg,.8,1.4,3.4,0xbff0ff,0,Math.cos(a)*15.6,Math.sin(a)*15.6,a,0,0)}
  J.veil(rg,.8,1.2,11,CY,.2,0,4.6);J.veil(rg,.8,1.2,8,CY,.2,3,-1,1.2,0,0);live.push((h,t)=>{rg.rotation.x=t*.25});
  J.stance([.2,-.9],[-.12,-1.25]);
  // the watch on its chain, face out
  const s=J.grip(R,{up:1,x:2.6,z:-15.6,strike:'keep'});disc(J,s,3.8,1.4,GOLD,0,0,0);disc(J,s,3.1,1.6,0xe8f8ff,.2,0,0,1);A(s,[[1.7,.5,2.6,D,.6,0,1.1],[1.7,1.8,.5,D,.6,.8,0],[1.6,1.6,1.6,GOLD,0,0,4.4],[2.2,.8,.8,GOLD,0,0,5.6]]);
  J.motes(s,6,(i,t,q)=>{const u=J.fr(t*.6+i/6),a=i*1.05+t*1.3;q.x=.4;q.y=Math.cos(a)*(4.6+u*3);q.z=Math.sin(a)*(4.6+u*3);q.s=1.2*(1-u)+.2;q.c=CY})},

/* 14: long hair and a full beard, a fur mantle, bare arms with bracers, leather straps and a spear */
Beastmaster(M,J){const {p,A,I,H,R}=J,SK=0xc49068,LE=0x6a4a2e,FU=0x8a8478,FD=0x6a6458,HR=0x5a3a20;
  torso(J,LE);A(I,[[1.2,1.8,17,LEATD,5.6,0,22,0,.6],[1.2,1.8,17,LEATD,5.7,0,22,0,-.6],[1.6,2.4,2.4,0x9a9080,6.2,0,22.4],[1,6,6,SK,5.1,0,26.6]]);belt(J,LEATD,14.6,{buckle:0x9a8a6a});A(I,[[3,3.4,3.4,LE,4.6,5,12.6],[10.8,14.4,4,0x5a3a20,0,0,11.6]]);
  mantle(J,FU,FD,{w:21,q:13,rag:2.4});for(let k=0;k<6;k++)p(I,3,3,2.4,k%2?FU:0x9a9488,-3+((k*5)%7)-3,-8+k*3.2,30);
  legs(J,l=>A(l,[[5.9,5.4,9,0x4a4a44,0,0,-5],[6.2,5.8,1,LEATD,0,0,-3.4],[6.2,5.8,1,LEATD,0,0,-6.6]]));boots(J,0x6a4a2a,FU,{h:6});
  arms(J,a=>{J.arm(a,SK,SK,{w:4.8});A(a,[[5.6,5.6,4.6,LE,0,0,-10.2],[5.8,5.8,.8,LEATD,0,0,-8]])});
  A(H,[[3,11,6,HR,8.4,0,1.4],[2.4,8,3.4,HR,8.8,0,-1.6],[1.6,4,2,HR,9.4,0,-3.4],[1.4,5,1.4,HR,9.6,0,4.6]]);
  J.stance([.3,-.95],[-.2,-1.1]);
  const s=J.grip(R,{up:1,x:1.2,z:-14,carry:[.35,-.2,0],reach:26});A(s,[[1.6,1.6,36,WOOD,0,0,4],[2,2,2.4,LEATD,0,0,20.6],[1.4,3.6,6,STEEL,0,0,24.6],[1.2,2.4,3,STEEL,0,0,28.6],[1,1,2,0xd0d4dc,0,0,31]])},

/* 15: a hooded cloak full of stars, a dark face, purple light in the veins of the arm and a black hole over the open hand; it floats */
Voidwalker(M,J){const {p,A,g,I,R,live,aura}=J,C=0x14142a,D=0x0e0e20,E=0x1c1c38,PU=0x8a5af0,ST=[0xd8c8ff,0xffffff,0xa880ff];J.eyes(0xa050d8,0xc080ff);M.clear(M.legL,M.legR);
  torso(J,C);mantle(J,C,D,{w:21,rag:2});const rb=J.robe({c:C,d:D,e:E,z:15.4,len:15,a:[11,15],b:[16,22],n:3,rag:3.2});
  const cp=J.cape(I,{x:-6.2,z:27.6,len:24,w:18,w2:24,c:C,c2:0x18183a,lin:0x0a0a18,n:5,rag:2});
  rb.forEach((q,i)=>{for(let k=0;k<4;k++)p(q,.6,.9,.9,ST[k%3],J.rnd(i*9+k)>.5?6:-6,(J.rnd(i*5+k)-.5)*14,-1-J.rnd(i*3+k)*4,1)});
  cp.forEach((q,i)=>{for(let k=0;k<4;k++)p(q,.6,.9,.9,ST[k%3],-1,(J.rnd(i*5+k+40)-.5)*16,-1-J.rnd(i*3+k+40)*4,1)});
  for(let k=0;k<8;k++)p(I,.6,.9,.9,ST[k%3],5.3,(J.rnd(k)-.5)*11,15+J.rnd(k+7)*12,1);
  J.hood(0x1c1c34,0x2a2a48,{d:D});
  arms(J,a=>{J.arm(a,C,0x2a1a40);J.sleeve(a,C,{w:7.4,e:E})});A(R,[[1,1,9,PU,2.5,.6,-8.6,1],[1,1,4,PU,2.5,-.8,-5.6,1]]);
  J.motes(aura,10,(i,t,q)=>{const u=J.fr(t*.3+i/10);q.x=-4+Math.cos(i*2.4)*6;q.y=Math.sin(i*2.4)*8;q.z=2+u*6;q.s=(2.6-u*2);q.c=i%2?0x2a1a50:0x1a1030});
  J.stance([.3,-.75],[-.15,-1.3]);
  // the black hole: a dark heart, a turning ring of purple light and sparks falling in
  const s=J.grip(R,{up:1,x:2,z:-19,strike:'keep'});ball(J,s,2.3,0x05030a,0,0,0);const rg=g(s,0,0,0);for(let k=0;k<16;k++){const a=k/16*Math.PI*2;p(rg,1,1.6,1.6,k%2?PU:0xc8a8ff,0,Math.cos(a)*4.2,Math.sin(a)*4.2,1)}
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
  const s=J.grip(R,{hang:1,x:1,z:-14,pv:-1});A(s,[[.6,.6,9,0xb8a060,0,0,-4.5],[4.6,4.6,4.4,GOLD,0,0,-11.2],[3.2,3.2,1.4,GOLD,0,0,-8.4],[1.6,1.6,1.4,GOLD,0,0,-7.2],[5,5,1,0xb8862a,0,0,-13.6],[1.2,1.4,2.6,0xffd860,2.35,0,-11.2,1],[1.4,1.2,2.6,0xffd860,0,2.35,-11.2,1],[1.4,1.2,2.6,0xffd860,0,-2.35,-11.2,1]]);
  J.motes(s,8,(i,t,q)=>{const u=J.fr(t*.8+i/8);q.x=Math.sin(i*2.4)*2*(1+u*2);q.y=Math.cos(i*2.4)*2*(1+u*2);q.z=-10+u*12;q.s=1.2*(1-u)+.2;q.c=u<.4?0xfff0a0:0xffc040});
  // third person: the censer is a flail, with a haft, a chain of links and spikes on the burning ball
  const f=J.grip(R,{hang:1,strike:'blade',x:1.4,z:-14,pv:1});A(f,[[1.9,1.9,9,0x5a3418,0,0,1.6],[2.4,2.4,1.2,GOLD,0,0,6.2],[2.4,2.4,1.2,GOLD,0,0,-2.8]]);for(let k=0;k<4;k++)A(f,[[k%2?.7:1.9,k%2?1.9:.7,1.7,0xc8ccd4,0,0,-4.2-k*1.6]]);
  A(f,[[5.6,5.6,5.2,GOLD,0,0,-13],[4.2,4.2,1.6,0xb8862a,0,0,-9.9],[4.2,4.2,1.6,0xb8862a,0,0,-16.2],[5.9,1.8,2.6,0xffe070,0,0,-13,1],[1.8,5.9,2.6,0xffe070,0,0,-13,1]]);for(let k=0;k<4;k++){const a=k*Math.PI/2+Math.PI/4;A(f,[[2.6,1.5,1.5,0xe6ebf2,Math.cos(a)*4.4,Math.sin(a)*4.4,-13,0,0,0,a],[1.4,.9,.9,0xffffff,Math.cos(a)*6.2,Math.sin(a)*6.2,-13,0,0,0,a]])}A(f,[[1.5,1.5,2.4,0xe6ebf2,0,0,-18]]);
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
  const s=J.grip(R,{up:1,x:2,z:-17.6,strike:'keep'});ball(J,s,2.7,0x05030a,0,0,0);const rg=g(s,0,0,0);for(let k=0;k<14;k++){const a=k/14*Math.PI*2;p(rg,1.1,1.6,1.6,k%2?PU:PL,Math.cos(a)*4.6,Math.sin(a)*4.6,0,1)}for(let k=0;k<9;k++){const a=k/9*Math.PI*2+.3;p(rg,.8,1.2,.8,k%2?PM:0x5a30a8,Math.cos(a)*6.6,Math.sin(a)*6.6,0,1)}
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
  const fire={n:20,r:3.2,h:15,s:3.4,cols:[0xe8ffd8,0xb8ff9a,GF,0x3ac85a,0x1a7a3a]};J.flame(M.hdL,2,0,-15.6,fire);
  J.stance([.42,-.35],[-.42,-.35]);
  const s=J.grip(R,{x:2,z:-15.6,strike:'keep',pv:-1});J.flame(s,0,0,0,fire);p(s,2.2,2.2,2.2,0xd8ffc8,0,0,.6,1);
  // third person: a club grown from one root, thorns all round its head and the same fire caught in it
  const c=J.grip(R,{up:1,x:1.6,z:-14.2,carry:[.34,.3,0],reach:27,pv:1}),B1=0x6a4a2a,B2=0x4c3420,B3=0x86643c,TH=0xe4d8b0;A(c,[[2.2,2.2,12,B1,0,0,1],[2.6,2.4,3,B2,.2,0,-5.4],[2.6,2.8,7,B1,.5,.3,9.6],[3.6,3.6,6,B3,.1,-.2,14.4],[5.4,5.2,6,B1,0,0,19.4],[6.6,6.4,6,B2,.2,.2,23.6],[4.6,4.8,3,B1,0,0,27.4],[2.9,2.7,1.1,GL,0,0,4],[2.9,2.7,1.1,GL,.2,.1,8.2],[2.8,1.2,2,GL,-.4,2.2,12.4,0,.5],[2.8,1.2,2,GL,.6,-2.4,15.4,0,-.5],[6.9,2,2.2,0x8bff8b,.2,.2,21.6,1],[2,6.7,2.2,0x8bff8b,.2,.2,24.4,1]]);
  for(let k=0;k<10;k++){const a=k*2.4,z=17.6+k*1.05,r=k<3?3.4:4.2;A(c,[[2.6,1.3,1.3,TH,Math.cos(a)*r,Math.sin(a)*r,z,0,0,0,a],[1.3,.8,.8,0xfffbe8,Math.cos(a)*(r+1.8),Math.sin(a)*(r+1.8),z,0,0,0,a]])}J.flame(c,0,0,27,{n:12,r:2.4,h:9,s:2.6,cols:fire.cols})},

/* 19: a cyan visor and a headset, grey armour plates with a glowing core, a metal left arm crackling with lightning, metal fists */
Cyborg(M,J){const {A,I,H,L,R,live}=J,K=0x5a6068,P=0x7a828c,D=0x3a4048,CY=0x6fd6ff;
  torso(J,K);A(I,[[1.6,12,9,P,5.4,0,24.4],[1.2,3.6,3.6,CY,6.4,0,24.6,1],[1.4,5,5,D,6,0,24.6]]);for(let k=0;k<3;k++)A(I,[[1.4,4.6,2,P,5.4,2.6,18.6-k*2.3],[1.4,4.6,2,P,5.4,-2.6,18.6-k*2.3]]);A(I,[[11,14.6,2,D,0,0,14.2],[11,15,1.6,P,0,0,28.8],[1.6,12,10,P,-5.4,0,23.6]]);
  J.arm(R,K,0x9aa4ae,{w:5});A(R,[[5.6,5.6,5,P,0,0,-9],[5.8,5.8,4.6,0x9aa4ae,0,0,-13.4],[1.2,5.8,1,D,2.4,0,-12]]);
  J.arm(L,0x6a7078,0x8a929c,{w:5});A(L,[[5.4,5.4,2,D,0,0,-6.4],[1,1,9,CY,2.7,0,-8,1],[5.6,5.6,4.4,0x8a929c,0,0,-13.2],[1,1,1,CY,2.9,1.6,-13,1],[1,1,1,CY,2.9,-1.6,-13,1]]);
  arms(J,a=>A(a,[[7.6,7.6,4.6,P,0,0,.6],[8,8,1,D,0,0,-1.6]]));
  legs(J,l=>A(l,[[6.6,6,6,0x6a7078,.2,0,-3],[2,5.6,3,P,3,0,-6.4],[1,1,1,CY,4,0,-6.4,1],[6.8,6.2,4.4,K,.2,0,-9.4]]));boots(J,D,0x6a7078);
  for(const s of [1,-1])A(H,[[4,2,5,D,0,s*9.6,7.4],[2,1.4,2,CY,1.4,s*10.4,7.4,1]]);A(H,[[1.2,1.2,6,D,4.6,-9.8,3.6,0,0,.6],[1.6,1.6,1.6,D,7.4,-9.6,1.4]]);
  // lightning crackles round the metal hand
  const ro=J.ropes(10,0x8adcff,1),a=J.v3(0,0,0),b=J.v3(0,0,0),q=J.v3(0,0,0),pr=J.v3(0,0,0);
  live.push((h,t)=>{const r=Math.floor(t*16);for(let k=0;k<2;k++){J.at(L,2,0,-14,a);const on=J.rnd(r+k*13)>.3;pr.copy(a);for(let i=0;i<5;i++){if(!on){ro.set(k*5+i,a,a,.01);continue}q.set(a.x+(J.rnd(r+i*3+k*7)-.5)*12,a.y+(J.rnd(r+i*5+k)-.5)*12,a.z+(J.rnd(r+i*7+k*3)-.3)*14);b.copy(pr).lerp(q,.6);ro.set(k*5+i,pr,b,.7);pr.copy(b)}}});
  J.stance([.25,-.8],[-.25,-.8]);
  // third person: an arc blade that folds out of the right forearm
  const bl=J.grip(R,{strike:'blade',x:3.4,z:-10.6,carry:[0,-.72,0],reach:24,pv:1});A(bl,[[3,5.4,7,K,-.6,0,1.4],[3.2,3.6,5,P,-.2,0,1.6],[1,1.2,5,CY,1.5,0,1.6,1],[3.4,4.6,1.6,D,0,0,-2.6],[1.5,4.2,19,0x4ab8f0,0,0,-12.6,1],[1.9,1.9,20,0xe4faff,0,0,-12.8,1],[1.3,2.8,3,0x4ab8f0,0,0,-23.2,1],[1.1,1.4,2,0xe4faff,0,0,-25.4,1]]);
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
  const s=J.grip(R,{up:1,x:2.4,z:-15,strike:'keep'});for(let k=0;k<4;k++){const y=(k-1.5)*1.3,r=(k-1.5)*.32;A(s,[[.5,3.4,4.8,k%2?W:0xf6f0e4,-k*.1,y,0,0,r],[.55,1.2,1.2,k%2?0xc81818:D,.05-k*.1,y+Math.sin(r)*-.6,Math.cos(r)*.6,0,r]])}}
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
