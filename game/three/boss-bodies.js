/* The stage bosses modelled anew (docs/VILLAGERS_MINIONS_BOSSES_PLAN.md, Z-284), one after another; the ones that are not here yet are in bosses.js. The bodies
   are made with the animals' tools (sculpt in beasts.js) and hang on joints, so a boss is two or three draws: its body, and the parts that light up by
   themselves. kit() in bosses.js still gives the frame (root, inner, motes) and poseBoss the motion every boss shares; M.pose adds its own.
   Same axes as bosses.js: x forward, y to the picture's left when it faces you, z up, one unit is one world pixel at size 1. */
import {Bone} from '../vendor/three.module.js';
import {sculpt,space,skinned,shade,blend} from './beasts.js';
import {LITE} from './joined.js';

const TAU=Math.PI*2,sin=Math.sin,cos=Math.cos,ab=Math.abs,cl=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),lp=(a,b,k)=>a+(b-a)*k,fr=v=>v-Math.floor(v),rnd=i=>fr(sin(i*127.1+311.7)*43758.5453);
const READY=new Map();
/* parts: {name: build(B)}, every one a mesh of its own on the same joints (joints(B) makes them). Built once and shared; each body gets its own bones and materials */
function onBones(M,key,joints,parts,r){const k0=key+(LITE.now?'~lite':'');let T=READY.get(k0);if(!T){T={geo:{}};for(const n in parts){const B=sculpt(LITE.now?.6:1);joints(B);parts[n](B);T.geo[n]=B.geo();T.list=T.list||B.bones.map(b=>({name:b.name,up:b.parent&&b.parent.isBone?B.id[b.parent.name]:-1,at:b.userData.at}))}READY.set(k0,T)}
  const j={},bones=T.list.map(q=>{const b=new Bone();b.name=q.name;b.position.set(...q.at);j[q.name]=b;return b});T.list.forEach((q,i)=>(q.up<0?M.inner:bones[q.up]).add(bones[i]));
  M.mat={};M.tris=0;const skin=[];for(const n in parts){const S=skinned(M.root,T.geo[n],bones,r);S.m.frustumCulled=false;S.m.renderOrder=10;M.vmats.push(S.mat);M.mat[n]=S.mat;skin.push(S);M.tris+=T.geo[n].index.count/3}
  M.skins=skin;return j}

/* ---------- 1. Crystal Scurrier: a spider whose crystals have broken out of its own shell. Raw flesh shows where the shell split, light runs in the cracks, and
   those it caught are still stuck between the crystals. The crystals on its back fly up in Shard Storm and grow back ---------- */
const SC={ink:0x170a2a,dark:0x2a1450,shell:0x43207c,lit:0x6436ac,flesh:0x7c1846,raw:0xb0305e,wet:0xe0648c,vein:0xff6ad8,hot:0xffc8f4,bone:0xcfc4a4,boneD:0x8e8264,eye:0xff5ec8},
  /* a crystal's sides in turn: one bright, one middle, one deep, as light falls on the card's */
  SC_FACE=[[0x7428c0,0xd858f4,0xffd0fa],[0x4a1a92,0x9a3ce0,0xec90fa],[0x280e5c,0x4e1ea0,0x9048e0],[0x34127a,0x6a28bc,0xb868f0],[0x5e22a8,0xb84af0,0xffb4fa],[0x8a34d0,0xf08cf8,0xfff0ff]],
  gemCol=(k=0)=>(i,u)=>SC_FACE[(i+k)%6][u];
/* its great crystals: where each stands on the back, how long and wide, how far it leans to the side and back */
const SC_BACK=[[-9,0,41,60,11,0,-.1],[-7,10,40,51,9.4,-.46,-.06],[-7,-10,40,48,9.4,.5,-.04],[-9,16,36,41,7.4,-.95,-.04],[-9,-16,36,42,7.4,.92,-.1],[-21,6,40,45,8.6,-.22,-.5],[-21,-8,39,41,8,.36,-.56],[-25,14,34,30,6.4,-.84,-.62],[-25,-14,34,29,6.4,.86,-.58],[-32,0,34,33,7,0,-1],[2,6,41,30,6,-.36,.2],[2,-7,41,28,5.8,.42,.22],[6,0,41,27,5.4,.02,.3],[2,14,36,24,4.8,-1.08,.24],[2,-14,36,25,4.8,1.12,.22]];
const SC_LEG={l1:32,l2:50,z:30,D:46};
export function scurrier(M,stepLegs){const {motes}=M.J,I=M.inner,few=LITE.now;M.H=96;M.stride=40;
  const LEGS=[];for(const s of [1,-1])for(let j=0;j<4;j++)LEGS.push({x:15-j*9.5,y:s*13,z:SC_LEG.z,yaw:s*(.5+j*.62),l1:SC_LEG.l1+(j===1||j===2?-3:0),l2:SC_LEG.l2+(j===3?4:0),D:SC_LEG.D+(j===0?6:j===3?5:0),ph:((j+(s>0?0:1))%2)*Math.PI+j*.4,lift:9,swing:.22,j,s,n:(s>0?'l':'r')+j});
  const S=space([0,0,0],[0,0,0],1),joints=B=>{const b=B.bone;b('body',null,[0,0,0]);b('head','body',[19,0,29]);b('fangL','head',[33,5.7,22.5]);b('fangR','head',[33,-5.7,22.5]);b('maw','head',[26.2,0,20.5]);
    SC_BACK.forEach((c,i)=>b('cry'+i,'body',[c[0],c[1],c[2]]));for(const o of LEGS){b('hip'+o.n,'body',[o.x,o.y,o.z]);b('th'+o.n,'hip'+o.n,[o.x,o.y,o.z]);b('kn'+o.n,'th'+o.n,[o.x+o.l1,o.y,o.z])}};
  /* a skull or a hand of somebody it caught */
  const skull=(B,x,y,z,a,k,tip)=>{const P=space([0,0,0],[x,y,z],k,k,tip),c=cos(a),s=sin(a),R=(u,v,w)=>[u*c-v*s,u*s+v*c,w],T=(l,o)=>B.tube(P,l.map(q=>[...R(q[0],q[1],q[2]),q[3],q[4]]),{chain:['body'],seg:o.seg||12,k:o.k||10,n:2.3,side:R(0,1,0),col:o.c});B.light(.3);
    const un=p=>[p[0]*c+p[1]*s,-p[0]*s+p[1]*c,p[2]];T([[.9,0,-3.4,2,1.8],[.6,0,-2,2.9,2.9],[.2,0,0,3.9,4],[-.2,0,2.2,4.2,4.3],[-.3,0,4.2,3,3.1],[-.3,0,5.1,.9,1]],{c:(p,n)=>{const q=un(p),e=ab(q[1])-1.7,f=q[2]-.3;return q[0]>1&&(e*e/1.5+f*f/1.7<1||ab(q[1])<.55&&q[2]<-1.1&&q[2]>-2)?SC.ink:n[2]<-.35?SC.boneD:SC.bone},seg:16,k:14});
    for(let i=-2;i<=2;i++)B.block(P,'body',...R(2.4-ab(i)*.2,i*.75,-3.8),.6,.6,1.1,SC.bone,a);T([[1.2,2.3,-4,.5,.5],[2.2,1.4,-5.4,.6,.6],[2.6,0,-5.7,.65,.6],[2.2,-1.4,-5.4,.6,.6],[1.2,-2.3,-4,.5,.5]],{c:SC.boneD,seg:7,k:9})};
  const body=B=>{
    // the belly and the back: plates of shell, split along the seams so the flesh shows
    const seam=p=>{const u=fr((p[0]+38)/8.6+sin(p[1]*.35)*.07);return u<.17},split=p=>ab(p[1]-sin(p[0]*.55)*1.6)<1.7+sin(p[0]*1.3)*.5&&p[2]>40,sh=(p,n)=>seam(p)||split(p)?(fr(p[0]*.6+p[1]*.45)<.4?SC.raw:SC.flesh):n[2]<-.35?(fr(p[1]*.28)<.22?SC.flesh:SC.ink):n[2]>.72?SC.lit:n[2]>.1?SC.shell:SC.dark;
    B.light(.32);const pl=[[-38,3,4,33],[-37,8,7,33]];for(let i=0;i<5;i++){const x=-35+i*8.6,k=1-Math.pow((x+15)/26,2)*.42,w=20.5*k,h=14.5*k,z=33+k*1.4;pl.push([x-.2,w*.91,h*.9,z],[x+1.6,w*.98,h*.98,z],[x+5.4,w,h,z],[x+7.8,w*.97,h*.96,z])}pl.push([10,12.5,9.6,33],[12,9,7,32]);
    B.tube(S,pl.map(([x,w,h,z])=>[x,0,z,w,h]),{chain:['body'],seg:36,k:46,ax:[1,0,0],n:2.25,egg:-.06,col:sh});
    // the front half, where the legs are: lower and hard
    B.tube(S,[[2,0,31,11,8],[8,0,31.5,14.6,10.4],[15,0,31,13.4,9.4],[21,0,30,8.6,6.8],[24,0,29.6,5,4.6]],{chain:['body'],seg:26,k:18,ax:[1,0,0],n:2.5,col:(p,n)=>n[2]>.7?SC.lit:n[2]<-.4?SC.ink:fr((p[0]+ab(p[1])*.6)/6.4)<.14?SC.flesh:SC.shell});
    // light in the cracks: they wander over the shell from where the crystals came out
    B.light(1,1);const egg=(a,e,o=0)=>{const k=1-Math.pow(sin(a)*.0+cos(a)*.0,2);return[-15+(23.5+o)*cos(e)*cos(a),(20.4+o)*cos(e)*sin(a)*k,34.4+(14.8+o)*sin(e)]};
    for(let i=0;i<(few?9:18);i++){let a=i/(few?9:18)*TAU+rnd(i)*.4,e=1.05-rnd(i+3)*.2;const w=[];for(let q=0;q<6;q++){w.push([...egg(a,e,.25),.62*(1-q/6.4),.5*(1-q/7)]);a+=(rnd(i*7+q)-.5)*.42;e-=.17+rnd(i*5+q)*.12}B.tube(S,w,{chain:['body'],seg:5,k:few?8:13,n:2,col:(p,n,u)=>u<.35?SC.hot:SC.vein})}
    // flesh swells round the foot of every crystal
    B.light(.34);SC_BACK.forEach((c,i)=>{for(let q=0;q<5;q++){const a=q/5*TAU+i,r=c[4]*.86;B.ball(S,'body',c[0]+cos(a)*r,c[1]+sin(a)*r,c[2]-1.4+rnd(i*5+q)*1.2,2.6,2.6,2.3,q%2?SC.raw:SC.flesh,few?6:8,2.2)}});
    // spines along the sides, and pale ribs under the belly
    B.light(.4);for(let i=0;i<14;i++){const s=i%2?1:-1,u=i>>1,x=-33+u*6;B.gem('body',[x,s*(18.6-ab(x+15)*.22),35-u%2*3],[-.35,s*1,.28+rnd(i)*.4],10+rnd(i)*7,2.1,gemCol(i),{n:5,tip:.5})}
    if(!few)for(let i=0;i<5;i++)for(const s of [1,-1])B.tube(S,[[-29+i*6.4,s*1.4,18.8+ab(i-2)*.9,.7,.8],[-29.5+i*6.4,s*8,19.8+ab(i-2)*.9,.9,.8],[-30+i*6.4,s*14.5,25,.7,.7],[-30+i*6.4,s*17.4,30,.25,.3]],{chain:['body'],seg:6,k:8,n:2,col:SC.boneD});
    // those it caught
    skull(B,6.5,8.8,43.2,.5,1.2,.25);skull(B,-15.5,-15.4,44.5,-1.5,1.15,.1);if(!few)skull(B,-29,7.5,44,2.6,1.1,-.2);
    B.light(.3);{const A=[[-1,15.5,40],[1.5,19.5,45.5],[4.5,21,50]];B.tube(S,A.map(([x,y,z],i)=>[x,y,z,i===1?.7:1.1,i===1?.7:1.1]),{chain:['body'],seg:7,k:7,n:2,col:SC.bone});for(let i=0;i<4;i++)B.tube(S,[[4.5,20.4+i*.5,50,.55,.55],[5+i*.7,20+i*1.2,53,.45,.45],[7+i*.6,20+i*1.4,54.6,.4,.4],[8.6+i*.4,20.2+i*1.4,53.6-i*.2,.2,.2]],{chain:['body'],seg:5,k:7,n:2,col:SC.bone})}
    // the head: a wedge of shell under a crown of thorns, four slanted eyes in dark hollows and a stone in the brow
    const HK=1.36,hp=(x,y,z)=>[18+(x-18)*HK,y*HK,30+(z-30)*HK],hr=r=>r.map(([x,y,z,a,b])=>[...hp(x,y,z),a*HK,b*HK]),HT=(c,r,o)=>B.tube(S,hr(r),{chain:[c],...o}),thorn=(x,y,z,dx,dy,dz,L,w,k)=>B.gem('head',hp(x,y,z),[dx,dy,dz],L*HK*1.02,w*HK*1.15,gemCol(k),{n:5,tip:.55,cut:.2});
    const EYES=[[31.6,3.7,30.5,.45,1.3],[29.4,6.5,31.7,.5,1],[33.4,2.2,28.4,.3,.6]],un=p=>[18+(p[0]-18)/HK,p[1]/HK,30+(p[2]-30)/HK];
    B.light(.38);HT('head',[[18,0,30,6.4,5.4],[21,0,30.4,9.2,7.4],[25,0,30.2,9.6,7.4],[29,0,29,7.8,6],[32.4,0,27.4,5.4,4.2],[34.4,0,26.4,2.6,2.2]],{seg:30,k:22,ax:[1,0,0],n:2.6,egg:.12,col:(p,n)=>{const q=un(p),y=ab(q[1]);if(q[0]>27)for(const [x,ey,ez,a,k] of EYES){const u=(y-ey)*.9+(q[2]-ez)*.44,v=(q[2]-ez)*.9-(y-ey)*.44;if(u*u/(9*k*k)+v*v/(2.6*k*k)<1)return SC.ink}
      return n[2]<-.5?SC.flesh:y<.9+(33-q[0])*.16&&n[2]>.1?0xc060f0:n[2]>.5?0x8a3cd4:y>7?SC.shell:0x5a2a9c}});
    // brows of crystal over the eyes, a ridge down the nose
    for(const s of [1,-1]){thorn(33,1.4*s,31,-.9,.95*s,.75,8.4,1.15,s>0?0:5);thorn(31.4,5.2*s,33,-.7,1.1*s,.5,7.4,1.05,s>0?4:1);thorn(34.4,2.4*s,27.4,-.75,1.05*s,-.06,8,.95,s>0?0:5)}B.gem('head',hp(29.4,0,33.6),[1,0,-1.05],8.6*HK,1.5*HK,gemCol(0),{n:4,tip:.62,cut:.1});
    B.light(.46);thorn(27,0,35.6,.35,0,1,15,2.2,0);for(const s of [1,-1]){[[26,3.4,35.4,.3,.42,1,14,2.1],[25,6,34.6,.25,.85,.9,15,2.2],[24,8,33,.2,1.2,.62,15,2.2],[24,9,30.6,.2,1.35,.22,13.5,2],[24.6,8.8,28,.3,1.3,-.16,11,1.8],[26,7.6,25.8,.4,1.1,-.5,8.4,1.5],[29.6,2.6,33.6,.6,.4,.95,7.5,1.3]].forEach((q,i)=>thorn(q[0],s*q[1],q[2],q[3],s*q[4],q[5],q[6],q[7],i+(s>0?0:3)))}
    B.light(1,1);for(const s of [1,-1])for(const [x,y,z,a,k] of EYES)HT('head',[[x-.3,s*(y-1.9*k),z-1.1*k,.12,.2],[x+.55,s*(y-.5*k),z-.1*k,.95*k,.78*k],[x+.1,s*(y+1.1*k),z+.85*k,.8*k,.72*k],[x-.8,s*(y+2.5*k),z+1.6*k,.1,.15]],{seg:8,k:8,n:2,side:[0,0,1],col:(p,n,u)=>u>.26&&u<.6&&n[0]>.5?0xffffff:SC.eye});
    B.gem('head',hp(31.3,0,32.2),[.75,0,.75],4.6*HK,1.75*HK,(i,u)=>u?0xfff0ff:0xff9af0,{n:4,tip:.5,cut:0});
    // the mouth under it: raw, round, with teeth all round, and long threads of spit
    B.light(.12);B.ball(S,'maw',...hp(28.6,0,23.4),3.6*HK,4.6*HK,3*HK,0x2a0414,14);B.light(.36);HT('maw',[[31.2,4,25,.9,.9],[32.2,2.4,22.2,1,1],[32.4,0,21,1,1],[32.2,-2.4,22.2,1,1],[31.2,-4,25,.9,.9]],{seg:8,k:11,n:2,col:SC.raw});
    for(let i=0;i<9;i++){const a=-2.75+i/8*2.36,y=cos(a)*3.5,z=24.4+sin(a)*3.1;HT('maw',[[32,y,z,.6,.6],[32.8,y*.7,24.4+(z-24.4)*.7,.42,.42],[33.2,y*.36,24.4+(z-24.4)*.36,.06,.06]],{seg:5,k:4,n:2,col:SC.bone})}
    for(const [f,s] of [['fangL',1],['fangR',-1]]){B.light(.34);HT(f,[[27.5,s*4.4,26,2.2,2.2],[30,s*5.6,23.4,2.5,2.4],[31.6,s*5.8,20.6,1.7,1.7]],{seg:10,k:7,n:2.4,col:SC.shell});B.light(.5);
      HT(f,[[31,s*5.9,21.8,2,2],[32.8,s*6.4,18.2,1.9,1.9],[33.6,s*5.6,14,1.35,1.35],[33.2,s*3.4,10.6,.6,.6],[32.6,s*1.8,9,.06,.06]],{seg:8,k:13,n:2.2,col:(p,n,u)=>u>.66?0xffe4ff:n[0]>.4?0xf08cf8:n[1]*s>.2?0xb84af0:0x6426b8});
      B.light(.6);HT(f,[[32.6,s*1.8,9.2,.2,.2],[32.6,s*1.8,6.8,.14,.14],[32.6,s*1.8,5.4,.38,.38],[32.6,s*1.8,4.6,.1,.1]],{seg:5,k:7,n:2,col:0xffb0e4});
      if(!few)for(const q of [0,1])HT('maw',[[31.4,s*(1+q*1.5),21,.18,.18],[31.8,s*(1.2+q*1.4),17-q*2,.12,.12],[31.8,s*(1.2+q*1.4),15-q*3,.32,.32],[31.8,s*(1.2+q*1.4),14.2-q*3,.08,.08]],{seg:5,k:6,n:2,col:0xffb0e4})}
    // legs: a dark limb up to the knee, and below it one long blade of crystal
    for(const o of LEGS){const X=o.x,Y=o.y,Z=o.z,T='th'+o.n,K='kn'+o.n,l=o.l1,m=o.l2,k0=o.j+(o.s>0?0:3);B.light(.3);
      B.tube(S,[[X-3,Y,Z,3,3],[X+1,Y,Z,4.2,4.4],[X+6,Y,Z,3.3,3.6],[X+l*.55,Y,Z,2.5,2.9],[X+l-3,Y,Z,2.8,3],[X+l+1,Y,Z,3.2,3.4]],{chain:[T],seg:12,k:12,n:2.7,col:(p,n)=>fr((p[0]-X)/9.2)<.12?SC.raw:n[2]>.6?SC.lit:n[2]<-.3?SC.ink:SC.dark});
      B.light(.4);for(let q=0;q<(few?1:3);q++)B.gem(T,[X+9+q*8,Y,Z+2.2],[-.35,(q%2?.35:-.35),1],6+q*1.6,1.3,gemCol(q+k0),{n:5,tip:.55});
      // the knee: a tall spike that stands up from the blade, and smaller ones beside it
      B.gem(K,[X+l-1,Y,Z-1],[-.42,0,1],23,5.2,gemCol(k0),{tip:.6,flat:.7,cut:.5});B.gem(K,[X+l+3,Y+1.6,Z],[-.12,.35,1],15,3.1,gemCol(k0+2),{n:5,tip:.55});B.gem(K,[X+l+4,Y-1.8,Z],[-.02,-.4,1],12.5,2.9,gemCol(k0+4),{n:5,tip:.55});
      B.gem(K,[X+l-3,Y,Z],[1,0,.03],m*.56,6.6,gemCol(k0+1),{root:.6,tip:.46,flat:.58,side:[0,0,1],cut:.5});B.gem(K,[X+l+6,Y,Z-.6],[1,0,-.02],m-6,4.3,gemCol(k0),{root:.95,tip:.68,flat:.62,side:[0,0,1],cut:.9,off:[0,0]});
      if(!few)for(let q=0;q<3;q++)B.gem(K,[X+l+11+q*8,Y+(q%2?1:-1),Z+2.4-q*.4],[-.62,(q%2?.3:-.3),1],8.5-q*1.7,1.5-q*.2,gemCol(q*2+k0),{n:5,tip:.6})}B.light()};
  const crystals=B=>{B.light(.34);SC_BACK.forEach((c,i)=>{const [x,y,z,L,W]=c,n='cry'+i;B.gem(n,[x,y,z-5],[0,0,1],L+5,W,gemCol(i),{turn:i*.7,tip:.26+rnd(i)*.1,cut:.8,off:[.25-rnd(i+4)*.5,.2]});
      // smaller ones round its foot
      for(let q=0;q<(few?1:3);q++){const a=q*2.1+i*1.3,r=W*.72;B.gem(n,[x+cos(a)*r,y+sin(a)*r,z-3],[cos(a)*.42,sin(a)*.42,1],L*(.3+.22*rnd(i*3+q)),W*.42,gemCol(q+i+1),{n:5,tip:.42})}});B.light()};
  const j=onBones(M,'boss:Crystal Scurrier',joints,{body,crystals},120);
  M.body=j.body;M.head=j.head;M.fang=[j.fangL,j.fangR];M.cry=SC_BACK.map((_,i)=>j['cry'+i]);M.cmat=M.mat.crystals;for(const o of LEGS){o.hip=j['hip'+o.n];o.th=j['th'+o.n];o.kn=j['kn'+o.n];M.legs.push(o)}
  motes(M.root,14,(i,t,r,h)=>{if(h.still||h.act==='die'||h.buried)return;const k=i>>1,a=t*1.1+k/7*TAU;r.x=cos(a)*50;r.y=sin(a)*50;r.z=46+sin(a*2+k)*7+(i&1?1.7:0);r.s=i&1?.9:1.5;r.c=k%2?0xc080ff:0xff70d0});
  M.pose=(h,S)=>{const {t,tel,act,die}=S,ev=M.ev,fw=S.fin===0?S.fq:0,ft=S.fin===1?S.fq:0,tt=h.still?0:t;
    const spr=act==='spray'?tel:0,kick=cl(1-(t-ev.spray)/.3),sl=act==='slam'?tel:0,crash=cl(1-(t-ev.slam)/.4),aim=act==='aim'?tel:0,ch=act==='charge'?1:0;
    I.position.z+=ab(sin(S.ph*2))*1.3*S.wk-5*aim-4*ch+5*sl-3*crash;
    I.rotation.y+=-.16*spr+.08*kick-.44*sl+.16*crash+.1*aim+.14*ch-.12*fw;I.rotation.x+=sin(S.ph)*.02*S.wk;
    if(die>0){/* the legs give way and it comes down on its belly */const k=cl(die/.35);I.position.z-=17*k*k;I.rotation.x+=.13*k}
    // the head looks about; the fangs and the mouth open to spray, to roar and as it dies, and chew a little at rest
    const open=Math.max(spr,kick,sl,fw,ft,S.sg*.5,die>0?.7:0),chew=(1-open)*Math.pow(Math.max(0,sin(tt*.7)),6)*ab(sin(tt*9))*.35;
    j.head.rotation.set(sin(tt*.6)*.05,-.16*open+.06*sin(tt*1.3)-.12*ft,sin(tt*.45)*.12*(1-open)*(1-S.wk*.6));
    M.fang.forEach((f,i)=>{f.rotation.z=(i?-1:1)*(open*.55+chew);f.rotation.y=-open*.35});j.maw.scale.set(1,1+.3*open,1+.5*open);
    // crystals: gather light to spray and before Shard Storm, then fly up in it and grow back after
    M.cmat.userData.flash.value=Math.max(S.hf,spr*.55,fw>0?fw*.7+sin(t*30)*.15:0,ft*.4);
    const gone=S.fin===1?t-ev.finTel:-1,back=cl((t-ev.finEnd)/1.6);
    M.cry.forEach((c,i)=>{const [x,y,z,,,rx,ry]=SC_BACK[i];c.position.set(x-M.body.userData.x0,y,z);c.rotation.set(rx+(fw>0?sin(t*40+i)*.05*fw:0),ry+kick*.1*sin(i),0);
      let sc=back<1?1-Math.pow(1-back,3):1+.012*sin(tt*2.1+i);
      if(gone>=0){const k=Math.max(0,gone-i*.03);c.position.z+=k*k*520;c.position.x+=k*40*cos(i*2.4);c.position.y+=k*40*sin(i*2.4);c.rotation.z=k*9;sc=k>.55?0:1}
      if(die>0){const k=cl((die-.25)/.75);c.position.x+=cos(i*2.4)*k*60;c.position.y+=sin(i*2.4)*k*60;c.position.z+=k*40-k*k*90;c.rotation.x+=k*6*(i%2?1:-1)}
      c.scale.setScalar(Math.max(1e-3,sc))});
    stepLegs(M,S,o=>{const front=o.j<2;if(die>0){const k=cl(die/.35);return{out:(9+o.j*2)*k,up:0,yaw:o.s*.12*k*(o.j<2?1:-1)}}
      return{up:front?sl*(24+8*o.j)-crash*2:0,out:aim*5+S.sg*7+(front?sl*-6:0),yaw:ch*(o.j<2?-.08:.08)*o.s}})};
  M.body.userData.x0=0}
