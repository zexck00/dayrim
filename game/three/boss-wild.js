/* The bosses of Stages 2 to 5 modelled anew after the owner's card (ASSETS/MONSTERS.jpeg) and the plan's table (Z-313): Gloom Eye, Banshee Phantasm, Chitin Horror and
   Spore Brute. The tools are in boss-tools.js; what each does, and when, comes from the rules as before (poseBoss in bosses.js). */
import {shade,blend} from './beasts.js';
import {LITE} from './joined.js';
import {TAU,clamp,lerp,fr,rnd,S,onBones,horn,eyeball,lid,rope,ropeSkin,bend,homes,show,stepLegs,reach,orient} from './boss-tools.js';

const PI=Math.PI,sin=Math.sin,cos=Math.cos,ab=Math.abs;
/* two slow waves over a body, for skin that is not one flat colour */
const mott=(p,k=.3)=>sin(p[1]*k+sin(p[2]*k*.7)*1.6)+sin(p[2]*k*1.15+sin(p[0]*k*.8)*1.9);

/* ---------- 2. Gloom Eye: one wet eye full of burst veins over a mouth of bare gums, small eyes that blink all over it, and arms that curl. Its lids peel back
   before every blow; an eye opens where its back is soft ---------- */
const GE={ink:0x170f26,dk:0x261c3c,low:0x2f2446,mid:0x3c2e58,top:0x56437a,fleck:0x6d5896,sore:0x7a3a5e,gum:0xb8405a,gum2:0x7c1f38,deep:0x1c060e,tooth:0xf2e2bc,tooth2:0xc49a68,tongue:0xa03850,suck:0xa07ab0,under:0x5c4678};
const GE_E=[13,0,66],GE_R=16.6,GE_Z=54,GE_EYES=[[.98,.62,3.6],[1.32,.2,4.2],[1.05,-.08,2.7],[1.75,.62,3.4],[2.3,.15,4],[2.8,.7,3.2],[-.98,.7,3],[-1.3,.28,4.2],[-1.02,-.02,2.8],[-1.9,.6,3.6],[-2.45,.1,3.8],[.22,1.18,3]];
const egg=(az,el,o=0)=>[(27+o)*cos(el)*cos(az),(30+o)*cos(el)*sin(az),GE_Z+(30+o)*sin(el)];
export function gloom(M){const {motes}=M.J,I=M.inner,few=LITE.now;M.H=96;M.stride=60;
  const TN=[];for(let i=0;i<14;i++){const az=.96+(i/13)*(TAU-1.92),el=[.5,-.12,-.62,.16][i%4]+(rnd(i+3)-.5)*.24;TN.push({az,el,p:egg(az,el,-3),cs:rnd(i+7)<.5?-1:1,ph:rnd(i+11)*TAU,w:4.1-rnd(i+5)*.9,L:6.8+rnd(i+2)*1.4})}
  for(const s of [1,-1])TN.push({az:s*.5,el:-.95,p:egg(s*.5,-.95,-3),cs:s,ph:rnd(s+30)*TAU,w:3.2,L:6});
  const N=few?6:7,skin=(p,n)=>{const w=mott(p);return w>1.3?GE.fleck:w<-1.35?GE.dk:n[2]>.5?GE.top:n[2]<-.45?GE.low:GE.mid};
  const joints=B=>{const b=B.bone;b('body',null,[0,0,GE_Z]);b('eye','body',GE_E);b('lidU','body',GE_E);b('lidD','body',GE_E);b('jaw','body',[-8,0,46]);GE_EYES.forEach(([a,e],i)=>b('el'+i,'body',egg(a,e,-.6)));
    b('back','body',[0,0,GE_Z+4]);b('backE','back',[-25,0,GE_Z+4]);b('backU','backE',[-25,0,GE_Z+4]);b('backD','backE',[-25,0,GE_Z+4]);TN.forEach((T,i)=>rope(B,'t'+i+'_','body',T.p,N,T.L))};
  const arc=(a,r,z)=>[r*27*cos(a)+.6,r*30*sin(a),GE_Z+z],row=(B,b,z,r,w,c)=>B.tube(S,Array.from({length:11},(_,i)=>{const a=-1.35+i*.27;return[...arc(a,r,z+sin(a*5)*.5),w,w*.8]}),{chain:[b],seg:8,k:21,n:2.1,side:[0,0,1],col:c});
  const tooth=(B,b,a,z,L,w,up)=>{const p=arc(a,.985,z),k=(rnd(a*9+z)-.5)*2.6,q=arc(a+k*.02,.94,z+up*L*.6),t=arc(a+k*.035,.86,z+up*L);horn(B,b,[p,q,t],w,(P,n,u)=>u<.22?GE.tooth2:n[2]*up<-.5?GE.tooth2:GE.tooth,{fat:2.2,seg:6,k:6})};
  const body=B=>{const Z=GE_Z,R=(z,k=1)=>[0,0,Z+z,30*Math.sqrt(1-(z/30.4)**2)*k,27*Math.sqrt(1-(z/30.4)**2)*k];
    B.light(.3);B.tube(S,[[-9,0,Z-17,22,16],[-9,0,Z-8,25.6,18],[-7,0,Z-6.4,26,20],[-.4,0,Z-5.4,28,25.6],[0,0,Z-3.6,30.4,28],R(-1,1.01),R(4),R(10),R(16),R(21),R(25),R(28),R(29.6),R(30.3)],{chain:['body'],seg:40,k:40,ax:[0,0,1],n:2,wav:(u,a)=>u<.25?1:1+.018*sin(a*7+u*9)+.014*sin(a*3-u*14),col:(p,n)=>p[2]<Z-4.6?(p[0]>2||n[2]<-.4?n[2]<-.4&&p[0]>16?GE.gum2:GE.deep:GE.dk):skin(p,n)});
    // rolls of skin round the great eye, sore where they meet it
    for(const [r,w,d,c] of [[18.2,3.1,6.4,0],[21.4,2.6,2,1]])B.tube(S,Array.from({length:19},(_,i)=>{const a=i/18*TAU;return[GE_E[0]+d+sin(a*3)*.5,GE_E[1]+cos(a)*r,GE_E[2]+sin(a)*r*(sin(a)<0?.9:.95),w*(1+.16*sin(a*4)),w]}),{chain:['body'],seg:9,k:few?22:37,n:2,side:[1,0,0],col:c?skin:(p,n)=>{const q=[p[1]-GE_E[1],p[2]-GE_E[2]],l=Math.hypot(...q);return n[1]*q[0]/l+n[2]*q[1]/l<-.25?GE.sore:mott(p,.5)>.9?GE.fleck:GE.top}});
    // lumps and folds, so that it is not a ball
    for(let i=0;i<(few?14:30);i++){const a=.8+rnd(i)*4.68,e=-.5+rnd(i+40)*1.7,r=1.6+rnd(i+9)*2.6;B.ball(S,'body',...egg(a,e,-r*.35),r,r*1.2,r,i%3?GE.top:GE.fleck,7)}
    if(!few)for(let i=0;i<9;i++){const a=.75+i*.6,w=[];for(let q=0;q<6;q++)w.push([...egg(a+sin(q*1.3+i)*.14,1.2-q*.34,.2),1.5*sin((q+.6)/6.2*PI),1.1]);B.tube(S,w,{chain:['body'],seg:7,k:13,n:2,col:(p,n)=>n[2]>.2?GE.fleck:GE.mid})}
    // the gums and the teeth of the upper jaw, and threads of spit
    B.light(.4);row(B,'body',-5.6,.965,2.3,(p,n)=>n[2]<-.5?GE.gum2:GE.gum);for(let i=0;i<13;i++)tooth(B,'body',-1.26+i*.21+rnd(i)*.05,-6.2,[8.6,5,6.8,4.4,9.6,5.4,7.6,4.6,9.2,5.6,8,4.4,7][i],1.5+rnd(i+2)*.5,-1);
    B.light(.75);for(const [a,L] of [[-.55,9],[.1,6],[.74,11]]){const p=arc(a,.95,-10);horn(B,'body',[p,[p[0],p[1],p[2]-L*.7],[p[0],p[1],p[2]-L],[p[0],p[1],p[2]-L-1.6]],1,0xc8b4d8,{w:[.3,.2,.62,.05],seg:6,k:9})}
    // the lower jaw: a bowl of flesh with a tongue in it
    B.light(.3);B.tube(S,[[2,0,Z-34,2,2],[2,0,Z-33,9,8],[2,0,Z-30,16.5,15],[1.5,0,Z-24,23.4,21.4],[.8,0,Z-18,27.4,25.4],[.6,0,Z-14,29.2,27],[.6,0,Z-12.6,28.6,26.4],[0,0,Z-13.6,24,22],[0,0,Z-19,20,18]],{chain:['jaw'],seg:36,k:26,ax:[0,0,1],n:2,wav:(u,a)=>1+.02*sin(a*6+u*7),col:(p,n)=>p[2]>Z-19.4&&(p[0]/25)**2+(p[1]/27.6)**2<.9?GE.deep:mott(p)<-1.3?GE.dk:n[2]>.1?GE.mid:GE.low});
    B.light(.4);row(B,'jaw',-13.2,.955,2.4,(p,n)=>n[2]>.5?GE.gum2:GE.gum);for(let i=0;i<12;i++)tooth(B,'jaw',-1.2+i*.218+rnd(i+20)*.05,-12.4,[5.4,8.2,4.6,9.4,5.4,6.6,4.4,8.8,5,9,4.8,6.4][i],1.5+rnd(i+22)*.5,1);
    B.tube(S,[[-8,0,Z-20,8,3],[2,0,Z-16,8.4,3.4],[12,1,Z-14,7.4,2.8],[20,2,Z-13.4,5.4,2.2],[25,2.6,Z-11.6,2.8,1.3],[26.6,2.8,Z-10.2,.5,.4]],{chain:['jaw'],seg:12,k:14,n:2.2,col:(p,n)=>n[2]>.3&&ab(p[1]-(p[0]+8)*.08)<.9?GE.gum2:GE.tongue});
    // the lids of the great eye, heavy above and thin below
    B.light(.32);lid(B,'lidU',GE_E,GE_R+1.5,[0,0,1],(p,n)=>fr((p[2]-GE_E[2])/4.4+sin(p[1]*.3)*.12)<.24?GE.dk:mott(p,.5)>1?GE.fleck:GE.top,1.62,26);lid(B,'lidD',GE_E,GE_R+1.2,[0,0,-1],(p,n)=>fr((GE_E[2]-p[2])/4)<.24?GE.sore:GE.mid,1.56,24);
    // small eyes, each in its own sore ring under its own lid
    GE_EYES.forEach(([a,e,r],i)=>{const c=egg(a,e,-.6),d=[cos(e)*cos(a),cos(e)*sin(a),sin(e)],up=[-sin(e)*cos(a),-sin(e)*sin(a),cos(e)];B.light(.3);B.ball(S,'body',c[0]-d[0]*r*.5,c[1]-d[1]*r*.5,c[2]-d[2]*r*.5,r*.9,r*1.42,r*1.42,i%2?GE.sore:GE.top,12,2,d);
      eyeball(B,'body',c,r,[d[0]+cos(i)*.16,d[1]+sin(i*2)*.16,d[2]+.05],{iris:i%3?0xc23a4c:0x5a6cc8,rim:0x3a1420,pupil:0x0b0512,big:.7,seg:12,plain:few||r<3});B.light(.3);lid(B,'el'+i,c,r+.5,up,GE.top,1.6,12)});
    // its arms: thick where they grow, thin as a whip at the end, with suckers underneath
    TN.forEach((T,i)=>{B.light(.3);const Nn=Array.from({length:N},(_,k)=>'t'+i+'_'+k);ropeSkin(B,Nn,T.p,T.L,u=>T.w*(1.28-u)*.8+.24,(p,n,u)=>n[2]<-.45?(u>.14&&u<.9&&n[2]<-.8&&fr(u*17)<.42?GE.suck:GE.under):n[2]>.62?(fr(u*5+T.ph)<.22?GE.fleck:GE.top):GE.mid,{seg:few?7:10,k:few?10:22})});B.light()};
  const eye=B=>{eyeball(B,'eye',GE_E,GE_R,[1,0,0],{iris:0x7a6ad6,iris2:0x5a48b0,rim:0x2c2260,pupil:0x08030e,white:0xf4decd,big:.8,seg:few?20:34,lit:.55})};
  const back=B=>{eyeball(B,'backE',[-25,0,GE_Z+4],8.4,[-1,0,0],{iris:0xffb030,iris2:0xf07818,rim:0x7a2010,pupil:0x140404,slit:1,big:.72,seg:20,lit:.7});B.light(.3);lid(B,'backU',[-25,0,GE_Z+4],9.3,[0,0,1],GE.top,1.62,16);lid(B,'backD',[-25,0,GE_Z+4],9.3,[0,0,-1],GE.mid,1.62,16);B.light()};
  /* wet: two lights on the eye that stay where they are when it turns */
  const wet=B=>{B.light(1,1);for(const [y,z,r] of [[5.6,7.4,2.3],[-5,-6,1.1]])B.ball(S,'body',GE_E[0]+Math.sqrt(GE_R*GE_R-y*y-z*z)+.15,GE_E[1]+y,GE_E[2]+z,.5,r*1.25,r,0xffffff,8,2,[.8,y/GE_R,z/GE_R]);B.light()};
  const j=onBones(M,'boss:Gloom Eye',joints,{body:B=>{body(B);wet(B)},eye,back},130);
  M.body=j.body;M.eye=j.eye;M.jaw=j.jaw;M.back=j.back;M.lids=GE_EYES.map(([a,e],i)=>{const o=j['el'+i];o.userData.ax=[-sin(a),cos(a),0];o.userData.s=0;return o});M.ropes=TN.map((T,i)=>Array.from({length:N},(_,k)=>j['t'+i+'_'+k]));M.tw={up:0,whip:0,spread:0,limp:0};
  motes(M.root,8+36,(i,t,r,h)=>{if(h.still||h.act==='die')return;if(i<8){const k=i>>1,a=t*.7+k*1.6,bl=sin(t*3+k)>.85;r.x=cos(a)*66;r.y=sin(a)*66;r.z=54+sin(a*1.3)*16;if(i&1){if(bl)return;r.x+=cos(a)*1.6;r.y+=sin(a)*1.6;r.s=1.4;r.c=0xc25a66}else{r.s=bl?.6:3;r.c=0xf8f4e4}return}
    const j=i-8,ring=(j/12)|0,q=fr(t*.4+ring/3),a=(j%12)/12*TAU,R=36+q*44;r.x=cos(a)*R;r.y=sin(a)*R;r.z=50;r.s=3.2*(1-q)+.4;r.c=0x3a2f5a});
  M.pose=(h,S)=>{const {t,tel,act,die}=S,ev=M.ev,fw=S.fin===0?S.fq:0,ft=S.fin===1?S.fq:0,tt=h.still?0:t;
    const ba=act==='beamAim'?tel:0,bm=act==='beam'?1:0,s3=act==='slam3'?tel:0,whip=clamp(1-(t-ev.slam3)/.35),pu=act==='pulse'?tel:0,gz=act==='gaze'?tel:0,call=act==='call'?1:0,sl=act==='slam'?tel:0,crash=clamp(1-(t-ev.slam)/.35);
    // it floats: a slow bob, higher in its final attack, down on the ground when it dies
    I.position.z+=(die<0?sin(tt*1.25)*3:0)+fw*8+ft*8-sl*6-crash*4;I.rotation.y+=-.12*ba+.08*bm-.1*pu+.12*sl-.18*crash;
    if(die>0){const k=clamp(die/.45),bo=ab(sin(clamp((die-.45)/.3)*PI))*6;I.position.z-=k*k*20-bo;I.rotation.x+=k*.5}
    const w=M.tw,e=S.ez;w.up+=(s3+pu*.6+fw*.5-w.up)*e(10);w.whip+=(whip+crash-w.whip)*e(25);w.spread+=(pu+fw+ft+bm*.5-w.spread)*e(8);w.limp+=((die>0?1:S.sg*.5)-w.limp)*e(6);
    // the lids peel back before a blow; they blink, hang when it is dazed and shut when it dies
    const wd=Math.max(pu,fw,ft,gz,bm,ba,s3,sl);M.wide=(M.wide||0)+(wd-(M.wide||0))*e(12);M.dead=die>0;const bl=M.wide>.3||die>0?0:Math.max(0,1-ab(fr(tt*.17)-.5)/.02),dn=Math.max(bl,S.sg*.55,die>0?clamp(die/.5)*.86:0),sq=ba*.3;
    j.lidU.rotation.y=lerp(-.68-.36*M.wide+sq*.8+.03*sin(tt*2.3),.2,dn);j.lidD.rotation.y=lerp(.8+.28*M.wide-sq*.8,-.2,dn);
    M.jaw.rotation.y=Math.max(.2+.07*sin(tt*1.6),call*.5,pu*.45,s3*.34,whip*.38,fw*.55,ft*.62,sl*.38,crash*.3,bm*.3,S.ht*.2,S.sg*.25,die>0?.5:0);M.jaw.rotation.x=.03*sin(tt*1.1);
    // the great eye looks ahead and wanders; it circles when dazed and rolls up when it dies
    const foc=gz||bm||ba||S.fin>=0,ly=die>0?0:S.sg>.1?cos(t*9)*.3:foc?0:sin(tt*.9)*.24,lz=die>0?-.75:S.sg>.1?sin(t*9)*.3:foc?0:-sin(tt*.6)*.12;M.eye.rotation.set(0,lz+(foc?sin(t*47)*.012:0),ly+(foc?cos(t*41)*.012:0));
    M.mat.eye.userData.flash.value=Math.max(S.hf,ba*.08,bm*.16,gz*.08,fw*.1,ft*.16);
    // the small ones blink one by one, and all stare when it is about to strike
    M.lids.forEach((o,i)=>{const u=o.userData,sh=die>0?1:M.wide>.5?-.12:(fr(tt*.21+i*.37)<.04||fr(tt*.13+i*.61)<.025)?1:.02;u.s+=(sh-u.s)*e(22);o.quaternion.setFromAxisAngle({x:u.ax[0],y:u.ax[1],z:0},-.98+u.s*1.95)});
    // the back eye turns to where the rules opened it, and its lids part
    const op=h.eyeT>0?1:0;M.open=(M.open||0)+(op-(M.open||0))*e(op?10:6);const bz=op||M.open>.05?(h.eyeA||0)-(h.face||0):0;M.back.rotation.z=bz;j.backE.position.x=-(25+3*sin(bz)**2);j.backU.rotation.y=lerp(-.2,1,M.open);j.backD.rotation.y=lerp(.2,-1,M.open);M.mat.back.userData.flash.value=Math.max(S.hf,M.open*.12);
    M.ropes.forEach((R,i)=>{const T=TN[i];bend(R,(k,r)=>{const q=k/(N-1),wave=sin(tt*2.1-k*.7+T.ph)*(.2+.1*w.spread)*(1-w.limp),cu=(1-w.limp)*(1-.7*w.whip);
      r.p=lerp(.1-T.el*.8-q*.3+(T.cs>0?-1:.55)*q*q*1.5*cu,PI/2*.92,w.limp)-w.up*(.9+k*.1)+w.whip*(.5+k*.05)-w.spread*.3+wave;r.y=T.az+(q*q*1.5*T.cs*cu+sin(tt*1.3-k*.5+T.ph)*.2)*(1-w.limp)})})}}

/* ---------- 3. Banshee Phantasm: a drowned ghost in a torn gown. Her ribs show where it is open, her hair and rags drift as if under water, and her jaw drops to
   her chest when she wails ---------- */
const BN={deep:0x0b1a1e,dk:0x2c464a,robe:0x486a6c,robe2:0x628688,fold:0x86aaa6,lite:0xa8c8c0,skin:0xb4cdc4,skin2:0x8eaca6,bone:0xd8e4d2,hair:0x7c9c9a,hair2:0x577678,hair3:0xb0ccc4,claw:0xdfe8da,eye:0xf4fffa,gum:0x3a2a34};
export function banshee(M){const {motes}=M.J,I=M.inner,few=LITE.now;M.H=122;M.stride=70;
  const RN=9,HG=6.7,HN=few?5:7,TR=[4,0,78],HD=[10,0,97],HAIR=[],RAG=[],NH=few?9:13,NR=few?12:18;
  for(let i=0;i<NH;i++){const u=(i/(NH-1)-.5)*2;HAIR.push({p:[HD[0]-7+ab(u)*4,u*8.4,HD[2]+9.5-ab(u)*9],u,ph:rnd(i+5)*TAU,L:(8.4+rnd(i+9)*2.4)*7/HN,w:3.1})}
  for(const s of [1,-1])for(let q=0;q<2;q++)HAIR.push({p:[HD[0]+3-q*4,s*(8.2+q*.8),HD[2]+4],side:s,q,ph:rnd(q+s*3+40)*TAU,L:6*7/HN,w:2.3});
  for(let i=0;i<NR;i++){const a=i/NR*TAU;RAG.push({a,p:[-6.6+cos(a)*17.6,sin(a)*22.4,71-HG*(RN-1)+4],ph:rnd(i)*TAU,L:7.2+Math.max(0,-cos(a))*4.4+rnd(i+4)*3,w:6.8-rnd(i+8)*1.8})}
  const RL=4,joints=B=>{const b=B.bone;b('tor',null,TR);b('head','tor',HD);b('jaw','head',[HD[0]-1,0,HD[2]-3]);for(let i=0;i<RN;i++)b('r'+i,i?'r'+(i-1):'tor',[3,0,71-HG*i]);
    for(const [n,s] of [['L',1],['R',-1]]){const y=s*13,z=TR[2]+5;b('sh'+n,'tor',[6,y,z]);b('el'+n,'sh'+n,[23,y,z]);b('hd'+n,'el'+n,[39,y,z]);for(let f=0;f<4;f++){b('f'+n+f,'hd'+n,[43.6,y+(f-1.5)*1.9,z]);b('g'+n+f,'f'+n+f,[49.6,y+(f-1.5)*1.9,z])}for(let q=0;q<3;q++)rope(B,'s'+n+q+'_',q<2?'sh'+n:'el'+n,[q<2?10+q*9:28,y,z-2.6],3,6.4)}
    HAIR.forEach((q,i)=>rope(B,'h'+i+'_','head',q.p,HN,q.L));RAG.forEach((q,i)=>rope(B,'g_'+i+'_','r'+(RN-1),q.p,RL,q.L))};
  // a strip of cloth or a lock of hair along its rope, torn to points at the end
  const strip=(B,N,p,L,w,col,torn)=>{const n=N.length,R=[],m=n*2;for(let i=0;i<=m;i++){const u=i/m,x=p[0]+u*n*L,W=w*(torn?1-u*u*.8:sin(Math.min(1,u*1.6+.32)*PI/2)*(1.04-u)),z=p[2]+.6*sin(u*6);R.push([-1,-.36,.3,1].map((v,c)=>[x+(torn&&i===m?(c&1?-4:3):0),p[1]+v*W+(torn?sin(u*7+c)*.3:0),z+(1-v*v)*(torn?1:1.5),Math.max(0,u*n-.5)]))}B.sheet(S,R,{chain:N,col})};
  const body=B=>{const hd=HD,H=(x,y,z)=>[hd[0]+x,y,hd[2]+z];
    // the gown, in folds that run down it, open over the ribs
    B.light(.34);const FN=few?9:13,gown=(p,n,u,a)=>{const f=sin(a*FN+u*3);return f<-.72?BN.dk:f>.8?BN.fold:f>.1?BN.robe2:BN.robe};
    B.tube(S,[[3,0,72,11,8],[2.6,0,66,11.6,8.4],[1.6,0,58,13,10],[0,0,49,15,12],[-2,0,40,17.4,14],[-4,0,31,20,16],[-6,0,22,22.6,18],[-7.4,0,17.6,23.4,18.6]],{chain:Array.from({length:RN},(_,i)=>'r'+i),seg:few?42:78,k:few?9:14,ax:[0,0,-1],n:2,wav:(u,a)=>1+(.05+.1*u)*sin(a*FN+u*3)+.03*sin(a*5),col:gown});
    B.light(.1);B.ball(S,'r8',-7.4,0,17.4,16,20,3,BN.deep,16,2,[0,0,1]);
    // shoulders and back, and the hollow of the chest with its ribs and a cold light inside
    B.light(.34);B.tube(S,[[3,0,68,11,7.6],[3.4,0,74,12.4,8.4],[4,0,80,14.6,8.6],[4.4,0,85,13,7.4],[5,0,88.6,7,5.4],[5.6,0,91,4.4,4.2]],{chain:['tor'],seg:30,k:18,ax:[0,0,1],n:2.3,wav:(u,a)=>1+.03*sin(a*11),col:(p,n)=>p[0]>6&&ab(p[1]+sin(p[2]*1.4)*1.1)<7.6-ab(p[2]-78)*.42?BN.deep:p[2]>87?BN.skin2:fr(p[1]*.17+sin(p[2]*.2)*.3)<.24?BN.dk:n[0]>.3?BN.robe2:BN.robe});
    B.light(.85);B.ball(S,'tor',9.4,0,78,1.8,4.6,6,0x2a6a70,10);B.light(.5);for(let i=0;i<5;i++)for(const s of [1,-1]){const z=84-i*3.4,w=6.8-ab(i-1.6)*.7;B.tube(S,[[12.9-i*.1,s*.4,z-1.6,.8,.8],[13.2,s*w*.55,z-.9,.95,.8],[11.4,s*w*.96,z+.7,.8,.7],[7.6,s*(w+1.6),z+1.8,.4,.4]],{chain:['tor'],seg:6,k:9,n:2,side:[0,0,1],col:(p,n)=>n[2]<-.3?BN.skin2:BN.bone})}
    B.tube(S,[[12.9,0,86,1.2,1],[13.4,0,79,1,1],[12.8,0,72,.6,.6]],{chain:['tor'],seg:6,k:7,n:2,col:BN.bone});for(const s of [1,-1])B.tube(S,[[9,s*1,87,1,.9],[10.4,s*6,87.4,1.05,.9],[8,s*11.6,87,.9,.8]],{chain:['tor'],seg:6,k:8,n:2,side:[0,0,1],col:BN.skin});
    // torn edges of the gown round the hollow
    for(let i=0;i<12;i++){const a=i/12*TAU,y=cos(a)*7.4,z=78+sin(a)*8.6;horn(B,'tor',[[11.4-ab(y)*.34,y,z],[12.8-ab(y)*.3,y*.78,z-1.2-rnd(i)*1.4],[12.6-ab(y)*.2,y*.62,z-3-rnd(i+3)*3]],1.5,i%2?BN.fold:BN.robe2,{flat:1.6,side:[0,1,0],seg:6,k:6})}
    // the neck: thin, with its cords
    B.light(.36);B.tube(S,[[4.6,0,86,4,3.6],[6.4,0,91,2.9,2.9],[7.4,0,95,3.2,3.2]],{chain:['tor','head'],seg:10,k:7,n:2,col:(p,n)=>fr(p[1]*.7)<.3?BN.skin2:BN.skin});
    // the head: a long skull under thin skin, hollow eyes with a white point in them, and no nose left
    const EY=[[7.2,3.7,3.4]],sock=p=>{const y=ab(p[1])-3.8,z=p[2]-hd[2]-3.2-(ab(p[1])-3.8)*.28;return p[0]>hd[0]+2&&(y/2.9)**2+(z/3.3)**2<1},nose=p=>p[0]>hd[0]+5&&ab(p[1])<1.15-(p[2]-hd[2]+2.4)*.3&&p[2]>hd[2]-2.8&&p[2]<hd[2]+1;
    B.light(.4);B.tube(S,[H(1.6,0,-5).concat([5.6,5.4]),H(1.4,0,-4.2).concat([7,7.2]),H(1,0,-1).concat([7.6,7.8]),H(.6,0,2.6).concat([8,8.2]),H(.2,0,6.4).concat([8.6,8.6]),H(-.4,0,10).concat([8.2,8.2]),H(-.8,0,13).concat([6.2,6.2]),H(-1,0,14.8).concat([2.6,2.6])],{chain:['head'],seg:34,k:30,ax:[0,0,1],n:2.1,egg:.06,col:(p,n)=>sock(p)||nose(p)?BN.deep:n[2]<-.7?BN.gum:p[2]>hd[2]+12.6-ab(p[1])*.9||p[0]<hd[0]-3?BN.hair2:ab(p[1])>5.4&&p[2]<hd[2]?BN.skin2:n[2]>.35?BN.lite:BN.skin});
    for(const s of [1,-1]){B.tube(S,[[...H(8.4,s*1.1,5.4),.8,.8],[...H(8.2,s*3.4,7),1.25,1],[...H(6.2,s*6.6,5.6),.9,.8]],{chain:['head'],seg:7,k:8,n:2,side:[0,0,1],col:BN.lite});B.tube(S,[[...H(8,s*2.2,-2.6),.6,.6],[...H(6.8,s*5.4,-1),1.2,1],[...H(3.2,s*7.7,.6),.7,.7]],{chain:['head'],seg:7,k:8,n:2,side:[0,0,1],col:BN.lite});
      B.light(1,1);B.ball(S,'head',...H(7.7,s*3.7,3.2),.8,1.15,1.25,BN.eye,8);B.light(.55);horn(B,'head',[H(8.3,s*3.9,.2),H(8.4,s*4.4,-4),H(7.6,s*4.6,-8)],.55,BN.deep,{seg:5,k:7});B.light(.4)}
    // the mouth: one dark hole from her nose to her chin, with skin stretched down its sides; it goes with the jaw
    const J=(x,y,z)=>[hd[0]+x,y,hd[2]+z];B.light(.04);B.tube(S,[[...J(4.6,0,-3.4),3.6,2.8,0],[...J(5,0,-7),4.1,3.2,.35],[...J(4.4,0,-11),3.9,3,.75],[...J(3.2,0,-14.6),2.4,2,1]],{chain:['head','jaw'],seg:14,k:10,ax:[0,0,-1],n:2,col:BN.deep});
    B.light(.4);for(const s of [1,-1]){B.tube(S,[[...J(4.4,s*5.2,-2.4),1.7,1.3,0],[...J(5.6,s*5,-6),1.15,1.1,.3],[...J(5.2,s*4.7,-10.4),1.2,1.1,.7],[...J(4.6,s*3.6,-14.6),1.6,1.4,1]],{chain:['head','jaw'],seg:9,k:11,n:2,side:[0,1,0],col:(p,n)=>n[1]*s<-.35?BN.gum:n[1]*s>.4?BN.skin2:BN.skin});
      if(!few)for(let q=0;q<2;q++)B.tube(S,[[...J(6.6-q*.4,s*(3.6-q*1.7),-3.6),.5,.4,0],[...J(6.8,s*(3.4-q*1.5),-7.4),.2,.2,.5],[...J(6.4,s*(3-q*1.3),-13),.45,.4,1]],{chain:['head','jaw'],seg:5,k:7,n:2,col:BN.skin2})}
    B.tube(S,[[...J(-1,7,-5),1.6,1.4],[...J(2.4,5.8,-11),1.6,1.7],[...J(6.2,2.6,-15.6),1.7,2],[...J(7,0,-16.6),1.9,2.3],[...J(6.2,-2.6,-15.6),1.7,2],[...J(2.4,-5.8,-11),1.6,1.7],[...J(-1,-7,-5),1.6,1.4]],{chain:['jaw'],seg:10,k:20,n:2.2,side:[0,0,1],col:(p,n)=>n[2]>.5&&p[0]>hd[0]+3?BN.gum:n[2]<-.3?BN.skin2:BN.skin});
    B.light(.55);for(let i=0;i<8;i++){const y=(i-3.5)*1.15,x=7.6-y*y*.12;horn(B,'head',[J(x,y,-3.4),J(x+.1,y,-5-rnd(i)*1.4)],.5,BN.claw,{seg:5,k:3});if(i&&i<7)horn(B,'jaw',[J(x-.8,y,-14.6),J(x-.9,y,-13-rnd(i+9)*1.4)],.5,BN.claw,{seg:5,k:3})}
    // arms: bone and skin in torn sleeves, with fingers as long as knives
    for(const [n,s] of [['L',1],['R',-1]]){const y=s*13,z=TR[2]+5,X=6;B.light(.38);B.tube(S,[[X-3,y*.9,z,3.6,3.6,0],[X+3,y,z,3,3,0],[X+11,y,z,2,2.1,0],[X+16.6,y,z,2.3,2.5,.5],[X+22,y,z,2,2.1,1],[X+30,y,z,1.35,1.45,1],[X+33.4,y,z,1.7,1.4,1.5],[X+36.8,y,z,2.9,1.3,2],[X+38.4,y,z,3.2,1.2,2]],{chain:['sh'+n,'el'+n,'hd'+n],seg:11,k:20,n:2.2,col:(p,q)=>fr(p[0]*.13+q[1]*.2)<.2?BN.skin2:q[2]>.3?BN.lite:BN.skin});
      B.light(.34);B.tube(S,[[X-3.6,y*.86,z,6,5.6,0],[X+3,y,z-.4,5.8,5.4,0],[X+10,y,z-1.4,5.2,5.6,0],[X+16.5,y,z-2.4,5.4,6.4,.5],[X+21,y,z-3.4,5.8,7.4,1]],{chain:['sh'+n,'el'+n],seg:18,k:12,n:2.1,wav:(u,a)=>1+.09*u*sin(a*7),col:(p,q)=>fr(p[0]*.09+q[1]*.5)<.28?BN.dk:q[2]>.3?BN.fold:BN.robe2});
      for(let f=0;f<4;f++){const Y=y+(f-1.5)*1.9,fx=X+37.6;B.light(.44);B.tube(S,[[fx-1,Y,z,.95,.9,0],[fx+3,Y,z,.72,.72,.2],[fx+6,Y,z,.85,.85,.6],[fx+9,Y,z,.6,.6,1],[fx+15.6,Y,z,.06,.06,1]],{chain:['f'+n+f,'g'+n+f],seg:6,k:11,n:2,col:(p,q,u)=>u>.62?BN.claw:BN.skin})}
      for(let q=0;q<3;q++)strip(B,[0,1,2].map(k=>'s'+n+q+'_'+k),[q<2?10+q*9:28,y,z-2.6],6.4,4.4-q*.4,(i,c)=>(i+c+q)%3?BN.robe:BN.robe2,1)}
    // hair and rags
    B.light(.36);for(const s of [1,-1])for(let q=0;q<2;q++)B.tube(S,[[...H(4.4-q*2,s*.4,14-q*.4),1,.7],[...H(6.4-q*3,s*(4+q),11.4),2.1,.9],[...H(5.4-q*3,s*(8+q*.6),4.6),2.4,.9],[...H(3.6-q*3,s*(9.2+q*.6),-5),2.2,.9],[...H(2.4-q*3,s*(8.8+q),-14-q*4),1.4,.7],[...H(2-q*3,s*(8+q),-20-q*5),.2,.2]],{chain:['head'],seg:7,k:few?9:15,n:2,side:[1,0,0],col:(p,n)=>n[2]>.5?BN.hair3:fr(p[0]*.5)<.4?BN.hair2:BN.hair});
    B.tube(S,[[...H(-3.4,0,-6),7.4,4],[...H(-3.6,0,2),9,7],[...H(-2.4,0,9),9,8.8],[...H(-1.8,0,13.8),6.6,7],[...H(-1.6,0,16),2.4,2.6]],{chain:['head'],seg:20,k:12,ax:[0,0,1],n:2.1,wav:(u,a)=>1+.035*sin(a*15),col:(p,n)=>{const f=fr(Math.atan2(p[1],p[0]-hd[0])*2.6);return f<.3?BN.hair2:f>.75?BN.hair3:BN.hair}});
    HAIR.forEach((q,i)=>strip(B,Array.from({length:HN},(_,k)=>'h'+i+'_'+k),q.p,q.L,q.w,(r,c)=>c===1?(i%3?BN.hair3:BN.hair):i%2?BN.hair2:BN.hair));B.light(.32);
    RAG.forEach((q,i)=>strip(B,Array.from({length:RL},(_,k)=>'g_'+i+'_'+k),q.p,q.L,q.w,(r,c)=>c===1?BN.robe2:i%3===1?BN.dk:c?BN.robe:BN.dk,1));B.light()};
  const j=onBones(M,'boss:Banshee Phantasm',joints,{body},170);
  M.body=j.tor;M.head=j.head;M.jaw=j.jaw;M.rings=Array.from({length:RN},(_,i)=>j['r'+i]);M.flow=0;const jz=j.jaw.position.z;
  M.arm=['L','R'].map((n,i)=>({sh:j['sh'+n],el:j['el'+n],hd:j['hd'+n],s:i?-1:1,f:[0,1,2,3].map(f=>[j['f'+n+f],j['g'+n+f]]),sl:[0,1,2].map(q=>[0,1,2].map(k=>j['s'+n+q+'_'+k]))}));
  M.hair=HAIR.map((_,i)=>Array.from({length:HN},(_,k)=>j['h'+i+'_'+k]));M.rag=RAG.map((_,i)=>Array.from({length:RL},(_,k)=>j['g_'+i+'_'+k]));
  motes(M.root,8,(i,t,r,h)=>{if(h.still||h.act==='die')return;const q=fr(t*.5+i/8);r.x=sin(i*2.1+t)*40;r.y=cos(i*1.7+t*.8)*40;r.z=20+q*110;r.s=2.8*(1-q)+.3;r.c=0xc8f0ff});
  M.pose=(h,S)=>{const {t,tel,act,die}=S,ev=M.ev,fw=S.fin===0?S.fq:0,ft=S.fin===1?S.fq:0,tt=h.still?0:t;
    const wl=act==='wail'?tel:0,wg=act==='wailGo'?1:0,te=act==='tether'?tel:0,aim=act==='aim'?tel:0,ch=act==='charge'?1:0,sl=act==='slam'?tel:0,crash=clamp(1-(t-ev.slam)/.4),dr=act==='drift'?1:0;
    I.position.z+=11+sin(tt*1.4)*3+fw*16+ft*18-S.sg*6;I.rotation.y+=.14*S.wk+.3*ch-.12*aim+.15*crash-.1*fw+.08*te;
    if(die>0){/* a ghost does not fall: she rises, turns and thins away */I.position.z+=die*34;I.rotation.z+=die*die*2.4;const q=1-.72*die*die;I.scale.x*=q;I.scale.y*=q}
    M.flow+=((S.wk*.7+dr+ch*1.2+wg*1.4+ft*1.4+fw*.6+(die>0?1:0))-M.flow)*S.ez(5);const F=M.flow;
    M.body.rotation.y=.3-.34*Math.max(wl,fw)+.1*wg;
    M.head.rotation.set(S.sg>.1?sin(t*5)*.3*S.sg:sin(tt*.8)*.05,-.24-.3*wl+.15*wg-.3*fw+.1*ft+.25*S.sg-(die>0?.2:0)+(wg||ft?sin(t*38)*.03:0),sin(tt*.55)*.1);
    // the jaw drops off its hinge as she wails, down to her chest
    M.jaw.rotation.y=Math.max(.1+.05*sin(tt*1.3),wl*.34,wg*.42,fw*.4,ft*.5,sl*.3,crash*.3,te*.25,S.ht*.2,die>0?.5:0);M.jaw.position.z=jz-Math.max(wl*3,wg*11,fw*7,ft*12,die>0?9:0);
    M.rings.forEach((c,i)=>{c.rotation.y=F*.04+sin(tt*(1.6+3*F)-i*.55)*(.012+.02*F)-(i?0:.18);c.rotation.x=sin(tt*1.2-i*.4)*.018});
    // hair and rags drift, slower than the water would let them fall
    const f1=clamp(F,0,1.5)/1.5;M.hair.forEach((R,i)=>{const q=HAIR[i];bend(R,(k,r)=>{const u=k*7/HN;if(q.side){r.p=1.2+u*.03+sin(tt*1.5-u*.7+q.ph)*.14-f1*.5;r.y=q.side*(PI/2+.75+q.q*.5+f1*.4)+sin(tt*.9-u*.5+q.ph)*.2;return}
      r.p=lerp(.5+u*.13,.02+u*.03,f1)+sin(tt*1.5-u*.8+q.ph)*(.13+.07*F)-ab(q.u)*-.12;r.y=PI-q.u*.34*(1-f1*.4)+sin(tt*1.1-u*.6+q.ph)*.17*(1+F)})});
    M.rag.forEach((R,i)=>{const q=RAG[i],bk=Math.max(0,-cos(q.a));bend(R,(k,r)=>{r.p=PI/2-.16-bk*.5-k*.09-F*.2+sin(tt*2.2-k+q.ph)*.2;r.y=q.a+sin(tt*1.4-k*.6+q.ph)*.3})});
    // arms: reaching like the picture at rest, thrown wide to wail, one claw out to possess, raised to slam
    for(const a of M.arm){const s=a.s,lf=s>0;let tx=lf?30:26,ty=s*30,tz=lf?-2:-9,cu=.5;const set=(x,y,z,k)=>{tx=lerp(tx,x,k);ty=lerp(ty,y,k);tz=lerp(tz,z,k)};
      set(-4,s*32,10,Math.max(wl,fw));set(-12,s*26,8,wg+ft);if(lf)set(34,6,4,te);set(4,s*16,28,sl);set(26,s*12,-12,crash);set(24,s*10,-2,ch);set(-6,s*18,-6,aim);set(8,s*16,-26,S.sg);set(0,s*22,24,die>0?1:0);
      tx+=sin(tt*1.3+s)*2;tz+=sin(tt*1.7+s*2)*2;reach(M,a.sh,a.el,17,16,tx,ty,tz+83,0,s*.4,-1);const op=Math.max(wl,wg,fw,ft,sl,ch,lf?te:0);a.hd.rotation.y=lerp(.75,-.1,op)+.14*sin(tt*2+s);
      a.f.forEach(([p,q],i)=>{p.rotation.set(0,lerp(.24+.09*i,-.2,op)+sin(tt*1.7+i*.8)*.08,(i-1.5)*(.1+.16*op));q.rotation.y=lerp(.5,.62,op)+sin(tt*1.7+i*.8-.6)*.1});
      a.sl.forEach((R,i)=>bend(R,(k,r)=>{r.p=PI/2-.3+sin(tt*2-k+i*2+s)*.24-F*.4-a.sh.rotation.y*.4;r.y=PI+s*.2}))}}}

/* ---------- 4. Chitin Horror: a spider in blue steel. Its plates lift when it is hurt and fly off in the molt, and under them it is raw; its jaws open in three
   parts, and it carries its eggs under its belly ---------- */
const CH={ink:0x10141c,dk:0x1e2836,body:0x2c3a4c,plate:0x42607a,plate2:0x587c94,hi:0x86aec0,edge:0x26364a,red:0xa42430,red2:0xe8443c,hot:0xff7a5a,flesh:0x6a2032,flesh2:0x963448,wet:0xc85464,sac:0xb8b060,sac2:0x7c8238,yolk:0xe8e078,eye:0xff2a2a,drip:0xb8e060};
/* its plates from the neck back: x, z of the top, how long, half as wide, how far it leans back; and the spikes on each: y, length, how far it leans to the side */
const CH_PL=[[15,66,20,19,.34,[[0,20,0]]],[2,73,21,23,.14,[[9,24,.35],[-9,24,-.35]]],[-12,78,22,26,-.02,[[0,17,0],[17,22,.8],[-17,22,-.8]]],[-27,78,22,25,-.2,[[9,26,.4],[-9,26,-.4]]],[-41,72,20,21,-.46,[[0,18,0],[13,18,.8],[-13,18,-.8]]],[-53,61,17,14,-.86,[[5,14,.5],[-5,14,-.5]]]];
const CH_LEG={l1:42,l2:62,D:50};
export function chitin(M){const {motes}=M.J,I=M.inner,few=LITE.now;M.H=100;M.stride=44;M.lite=.42;
  const LEGS=[];for(const s of [1,-1])for(let j=0;j<3;j++)LEGS.push({x:4-j*13,y:s*15,z:47,yaw:s*(1.02+j*.6),l1:CH_LEG.l1,l2:CH_LEG.l2,D:CH_LEG.D,ph:((j+(s>0?0:1))%2)*PI+j*.3,lift:9,swing:.2,j,s,n:(s>0?'l':'r')+j});
  const HD=[24,0,49],joints=B=>{const b=B.bone;b('body',null,[0,0,0]);b('head','body',HD);b('mL','head',[41,5,40]);b('mR','head',[41,-5,40]);b('mD','head',[37,0,36]);
    CH_PL.forEach((c,i)=>b('pl'+i,'body',[c[0]+c[2]*.45,0,c[1]]));for(let i=0;i<6;i++)b('sac'+i,'body',[-14-(i%3)*12,(i<3?1:-1)*7,40-(i%3)*1.5]);
    for(const [n,s] of [['L',1],['R',-1]]){b('sh'+n,'body',[17,s*13,52]);b('sc'+n,'sh'+n,[45,s*13,52])}
    for(const o of LEGS){b('hip'+o.n,'body',[o.x,o.y,o.z]);b('th'+o.n,'hip'+o.n,[o.x,o.y,o.z]);b('kn'+o.n,'th'+o.n,[o.x+o.l1,o.y,o.z])}};
  // steel with a light edge, dark seams and scratches
  const steel=(p,n)=>{const w=mott(p,.42);return w>1.45?CH.hi:w<-1.5?CH.edge:n[2]>.55?CH.plate2:n[2]<-.3?CH.dk:CH.plate};
  const tipped=(a=.52,b=.8)=>(p,n,u)=>u>b?CH.hot:u>a?CH.red2:u>a-.16?CH.red:n[2]>.4?CH.plate2:CH.edge;
  const body=B=>{
    // under the plates: raw flesh with pale cords, and the belly
    B.light(.34);B.tube(S,[[-58,0,52,3,3],[-54,0,55,9,8],[-44,0,57,16,13],[-28,0,58,21,17.6],[-12,0,57,20,17],[2,0,54,16.5,14.4],[14,0,51,13.4,12],[24,0,49,9,8.6]],{chain:['body'],seg:32,k:34,ax:[1,0,0],n:2.2,col:(p,n)=>n[2]<-.5?CH.dk:ab(p[1])<1+sin(p[0]*.6)*.6&&n[2]>0?CH.wet:fr(p[0]/7.4+sin(p[1]*.35)*.22)<.2?CH.wet:mott(p,.5)>.9?CH.flesh2:CH.flesh});
    // side shells that stay on, with hooked edges
    for(const s of [1,-1])for(let i=0;i<5;i++){const x=8-i*13,k=1-Math.pow((x+20)/42,2)*.5;B.light(.34);B.tube(S,[[x+7,s*17*k,53,2,5],[x+2,s*20.5*k,52,3.4,8.4],[x-5,s*21.5*k,51,3.2,8.8],[x-10,s*20*k,50,2,6],[x-13,s*19*k,49,.4,1.4]],{chain:['body'],seg:14,k:11,n:2.4,ax:[-1,0,0],col:(p,n)=>p[2]<46?CH.red:steel(p,n)});horn(B,'body',[[x-7,s*21*k,48],[x-10,s*(25*k+2),45],[x-15,s*(27*k+2),45]],1.8,tipped(.5,.86),{seg:6,k:7})}
    // belly rings, and a sting of three hooks at the back
    B.light(.26);for(let i=0;i<(few?4:7);i++)B.tube(S,[[-46+i*8,-13,45,1,1],[-46.6+i*8,0,40.4,1.8,1.6],[-46+i*8,13,45,1,1]],{chain:['body'],seg:8,k:9,n:2,side:[1,0,0],col:CH.body});for(const s of [0,1,-1])horn(B,'body',[[-54,s*3,56],[-64,s*7,60-ab(s)*5],[-72,s*8,56-ab(s)*8],[-76,s*7,48-ab(s)*8]],3,tipped(.44,.8),{seg:8,k:12});
    // the head: a wedge of steel with a ridge, set with eyes like coals
    const EY=[[45,4.4,51,2.7],[41.5,9.2,54,3.1],[37.5,11.6,51.4,1.9],[43.6,7.6,46.8,1.7],[39.4,5,58.6,1.7],[34,10.4,56.8,1.5]],near=p=>{for(const [x,y,z,r] of EY){const a=(p[0]-x)*.7,b=ab(p[1])-y,c=p[2]-z;if(a*a+b*b+c*c<(r*1.45)**2)return true}return false};
    B.light(.36);B.tube(S,[[20,0,50,9,8],[24,0,51,12.6,10.6],[30,0,52,13.8,11.4],[36,0,51.4,12.6,10.4],[41,0,49.6,9.8,8.4],[45,0,47.4,6.6,5.8],[48,0,45,3,2.8]],{chain:['head'],seg:36,k:30,ax:[1,0,0],n:2.4,egg:.08,col:(p,n)=>near(p)?CH.ink:n[2]<-.5?CH.dk:ab(p[1])<1.2&&n[2]>.2?CH.hi:ab(ab(p[1])-(48-p[0])*.36)<.7&&n[2]>.1?CH.edge:n[2]>.5?CH.plate2:CH.plate});
    for(const s of [1,-1]){for(const [x,y,z,r] of EY){B.light(1,1);B.ball(S,'head',x,s*y,z,r,r,r,(p,n)=>n[2]>.62&&n[0]>.42&&n[1]*s<.12?0xffc0ac:n[2]<-.35?0x9a0e18:CH.eye,few?8:12);B.light(.4)}
      // brows and cheek spines
      for(const q of [[[38,s*5,60.4],[44,s*6.6,58.6],[48.6,s*5.6,54.6],2],[[32,s*10,60],[29,s*15,65],[22,s*19,70],2.5],[[31,s*13,54],[28,s*20,55],[21,s*25,57],2.3],[[33,s*12,47],[31,s*18,43],[26,s*22,39],2]])horn(B,'head',q.slice(0,3),q[3],tipped(.5,.84),{seg:7,k:8})}
    horn(B,'head',[[30,0,62],[25,0,70],[16,0,77]],2.8,tipped(.5,.84),{seg:7,k:9});
    // the jaws, in three parts that open like a flower, wet inside
    B.light(.2);B.ball(S,'head',42,0,41,5,5.4,4.6,0x2a0408,12);B.light(.4);for(const [n,s] of [['mL',1],['mR',-1]]){B.tube(S,[[39,s*6.4,44,3.4,3.6],[44,s*8.2,40,3.8,3.8],[49,s*7.6,35,2.9,3.2],[52.6,s*4.6,30.6,1.8,2],[53.6,s*1.4,27.6,.12,.12]],{chain:[n],seg:11,k:14,n:2.3,col:(p,q,u)=>q[1]*s<-.4?CH.flesh2:u>.84?CH.hot:u>.66?CH.red2:u>.54?CH.red:steel(p,q)});
      for(let i=0;i<5;i++){const u=i/4;horn(B,n,[[44+u*7,s*(5.6-u*2.4),39-u*7],[45.4+u*7,s*(3-u*1.4),37.4-u*7]],.8,0xe8dcc0,{seg:5,k:4})}}
    B.tube(S,[[36,0,40,5,2.6],[42,0,36.4,4.6,2.4],[47.6,0,32.6,3,1.8],[51,0,30.4,.3,.3]],{chain:['mD'],seg:11,k:9,n:2.3,col:(p,n)=>n[2]>.35?CH.flesh2:n[2]<-.2?CH.edge:CH.plate});for(let i=0;i<4;i++)for(const s of [1,-1])horn(B,'mD',[[40+i*2.6,s*(4-i*.6),37.6-i*1.7],[41+i*2.6,s*(3.4-i*.6),41-i*1.7]],.7,0xe8dcc0,{seg:5,k:4});
    B.light(.8);for(const [n,x,y,z,L] of [['mL',53,1.6,28,9],['mR',53,-1.6,28,6.4],['mD',50,.6,30,7.4],['mD',47,-1.6,31.6,4.6]])horn(B,n,[[x,y,z],[x,y,z-L*.72],[x,y,z-L],[x,y,z-L-1.7]],1,CH.drip,{w:[.34,.2,.7,.05],seg:6,k:9});
    // the eggs under its belly, skin stretched over what moves in them
    for(let i=0;i<6;i++){const x=-14-(i%3)*12,y=(i<3?1:-1)*7,z=36-(i%3)*1.5,r=6.6-(i%3)*.7;B.light(.5);B.ball(S,'sac'+i,x,y,z-r*.3,r,r,r*1.16,(p,n)=>{const a=Math.atan2(p[1]-y,p[0]-x);return fr(a*1.6+sin(p[2]*.9)*.2)<.13?CH.sac2:(p[0]-x-1)**2/6+(p[2]-z+r*.3)**2/9<1&&n[1]*y>0?CH.flesh:n[2]>.4?CH.yolk:CH.sac},few?10:14);if(!few)B.tube(S,[[x,y,z+r*.6,1.6,1.6],[x,y*1.02,z+r+3,1,1]],{chain:['sac'+i],seg:7,k:4,n:2,col:CH.wet})}
    // the legs: thighs of steel with a red seam below, then one long blade each
    for(const o of LEGS){const X=o.x,Y=o.y,Z=o.z,T='th'+o.n,K='kn'+o.n,l=o.l1,m=o.l2;B.light(.32);
      B.tube(S,[[X-4,Y,Z,3.6,3.8],[X+2,Y,Z,5.4,5.8],[X+9,Y,Z,4,4.6],[X+l*.5,Y,Z,4,5],[X+l-7,Y,Z,3.6,4.4],[X+l-1,Y,Z,4.8,5.2],[X+l+2,Y,Z,3.4,3.6]],{chain:[T],seg:14,k:18,n:2.5,col:(p,n)=>n[2]<-.72?CH.red:n[2]<-.35?CH.dk:fr((p[0]-X)/13)<.1?CH.edge:steel(p,n)});
      for(let q=0;q<(few?1:3);q++)horn(B,T,[[X+11+q*9,Y+(q%2?1:-1),Z+4],[X+9+q*9,Y+(q%2?2:-2),Z+9],[X+4+q*9,Y+(q%2?2:-2),Z+13+q]],1.6,tipped(.46,.82),{seg:6,k:6});
      horn(B,K,[[X+l-2,Y,Z+1],[X+l-6,Y,Z+10],[X+l-14,Y,Z+17]],3.3,tipped(.5,.84),{seg:8,k:9});
      B.tube(S,[[X+l-3,Y,Z,3.4,4],[X+l+4,Y,Z,3.7,5.4],[X+l+16,Y,Z-.4,3,6.2],[X+l+30,Y,Z-.2,2.3,5],[X+l+44,Y,Z+.4,1.7,3.5],[X+l+54,Y,Z+.8,1.1,2],[X+l+m,Y,Z+.6,.1,.12]],{chain:[K],seg:13,k:22,n:1.8,col:(p,n,u)=>u>.9?CH.hot:u>.74?CH.red2:u>.64+.05*sin(p[2]*2)?CH.red:n[2]<-.5?CH.edge:steel(p,n)});
      if(!few)for(let q=0;q<4;q++)horn(B,K,[[X+l+9+q*8,Y,Z+5.2-q*.5],[X+l+7+q*8,Y,Z+8.8-q*.6],[X+l+3+q*8,Y,Z+11-q*.7]],1.2,tipped(.36,.8),{seg:5,k:5})}
    // the scythes: a jointed arm and a saw-edged blade as long as a man
    for(const [n,s] of [['L',1],['R',-1]]){const Y=s*13,Z=52,H='sh'+n,E='sc'+n;B.light(.33);B.tube(S,[[13,Y,Z,3.4,4],[19,Y,Z,5.4,6],[30,Y,Z,4.6,5.6],[41,Y,Z,4,4.8],[46,Y,Z,5.4,5.8],[49,Y,Z,3,3.4]],{chain:[H],seg:14,k:14,n:2.5,col:(p,q)=>q[2]<-.7?CH.red:fr((p[0]-14)/11)<.1?CH.edge:steel(p,q)});for(let q=0;q<2;q++)horn(B,H,[[26+q*9,Y,Z+5],[23+q*9,Y+s*2,Z+11],[18+q*9,Y+s*3,Z+15]],1.9,tipped(.46,.82),{seg:6,k:7});horn(B,E,[[44,Y,Z+2],[39,Y,Z+12],[30,Y,Z+19]],3.4,tipped(.5,.84),{seg:8,k:9});
      B.light(.4);B.tube(S,[[43,Y,Z,3.4,4.4],[50,Y,Z,3.2,6.6],[60,Y,Z-1,2.4,8.6],[72,Y,Z-1,1.9,8],[84,Y,Z+1,1.4,6],[93,Y,Z+4,.9,3.4],[100,Y,Z+8.6,.1,.14]],{chain:[E],seg:12,k:26,n:1.7,col:(p,q,u)=>u>.9?CH.hot:u>.72?CH.red2:u>.62+.05*sin(p[2]*1.4)?CH.red:p[2]<Z-5.4?CH.hi:q[2]>.5?CH.edge:steel(p,q)});
      for(let q=0;q<(few?4:8);q++){const u=q/8;horn(B,E,[[52+u*36,Y,Z-6.4+u*u*4],[54+u*36,Y,Z-10.6+u*u*4.6],[58.4+u*36,Y,Z-12.4+u*u*5]],1.5-u*.5,u>.5?CH.red2:CH.hi,{seg:5,k:5})}}B.light()};
  const plates=B=>{CH_PL.forEach(([x,z,L,w,a,sp],i)=>{const b='pl'+i,c=cos(a),s=sin(a),R=S,at=(u,y,h)=>[x+u*c+h*s,y,z-u*s+h*c],row=(u,wk,h,t)=>[...at(u,0,h),w*wk,t];B.light(.36);
      // an arched shell that lies over the next one
      B.tube(R,[row(L*.62,.82,-3,6),row(L*.5,.94,-1.6,9),row(L*.2,1,0,10.6),row(-L*.2,1.03,.6,11),row(-L*.5,1.04,1.6,10.4),row(-L*.66,1,2,8.6),row(-L*.72,.9,.4,5.4)],{chain:[b],seg:few?20:32,k:few?11:20,ax:[-c,0,s],n:2.3,wav:(u,A)=>1+.012*sin(A*9)+(u>.7?.02*sin(A*17):0),col:(p,n,u)=>u>.92?CH.red:u>.84?CH.hi:u<.1?CH.ink:ab(p[1])<1.1&&n[2]>.3?CH.hi:ab(ab(p[1])-w*(.34+u*.22))<.7&&n[2]>.1?CH.edge:steel(p,n)});
      sp.forEach(([y,l,lean],q)=>{const f=at(-L*.1,y,10-ab(y)*.26);horn(B,b,[f,[f[0]-l*.28,f[1]+sin(lean)*l*.42,f[2]+cos(lean)*l*.5],[f[0]-l*.78,f[1]+sin(lean)*l*.7,f[2]+cos(lean)*l*.96]],2.7,tipped(.5,.84),{seg:8,k:10})});
      if(!few)for(const s2 of [1,-1])for(let q=0;q<2;q++){const f=at(L*(.1-q*.4),s2*w*.93,1);horn(B,b,[f,[f[0]-3,f[1]+s2*4,f[2]+1],[f[0]-8,f[1]+s2*6,f[2]+2]],1.5,tipped(.4,.82),{seg:5,k:6})}});B.light()};
  const j=onBones(M,'boss:Chitin Horror',joints,{body,plates},150);
  M.body=j.body;M.head=j.head;M.fang=[j.mL,j.mR];M.plates=homes(j,CH_PL.map((_,i)=>'pl'+i));M.pmat=M.mat.plates;for(const o of LEGS){o.hip=j['hip'+o.n];o.th=j['th'+o.n];o.kn=j['kn'+o.n];M.legs.push(o)}M.scy=['L','R'].map((n,i)=>({sh:j['sh'+n],el:j['sc'+n],s:i?-1:1}));const sac=[0,1,2,3,4,5].map(i=>j['sac'+i]);
  motes(M.root,6,(i,t,r,h)=>{if(h.still||h.act==='die')return;const q=fr(t*.7+i/6);r.x=sin(i*2.3+t*2)*50;r.y=cos(i*1.9+t)*44;r.z=20+q*90;r.s=1.8*(1-q)+.3;r.c=0xff6a5f});
  M.pose=(h,S)=>{const {t,tel,act,die}=S,ev=M.ev,fw=S.fin===0?S.fq:0,ft=S.fin===1?S.fq:0,tt=h.still?0:t;
    const am=act==='chitinAim'?tel:0,cg=act==='chitinCharge'?1:0,ws=act==='webSpit'?tel:0,spit=clamp(1-(t-ev.webSpit)/.3),sl=act==='slam'?tel:0,crash=clamp(1-(t-ev.slam)/.4);
    const rear=Math.max(sl,fw*.9);I.position.z+=ab(sin(S.ph*2))*1.2*S.wk-6*am-5*cg+4*rear-4*crash+ft*2;I.rotation.y+=.1*am+.16*cg-.38*rear+.16*crash-.08*ws+.06*spit;
    if(ft>0){I.position.x+=sin(t*34)*.8;I.position.y+=cos(t*29)*.8}if(die>0){const k=clamp(die/.4);I.position.z-=k*k*17;I.rotation.x+=.16*k}
    // the plates lift when it is hurt and shake before its final attack; they fly off when the molt starts and stay gone
    const mk=ev.molt===null?-1:clamp((t-ev.molt)/1.3);
    M.plates.forEach((q,i)=>{const H=q.userData.home,a=i*2.1+.6;q.position.copy(H);let sc=1,rx=0,ry=-(.05+.03*sin(tt*1.7-i*.6))-S.ht*.34-S.sg*.24-fw*(.2+.12*sin(t*36+i)),rz=0;
      if(mk>=0){q.position.x+=cos(a)*mk*70;q.position.y+=sin(a)*mk*70;q.position.z+=mk*60-mk*mk*110;rx=mk*7*(i%2?1:-1);rz=mk*4;sc=mk<1?1-mk*.3:1e-3}
      else if(die>0){const k=clamp((die-.2)/.8);q.position.x+=cos(a)*k*50;q.position.y+=sin(a)*k*50;q.position.z+=k*40-k*k*80;rx=k*5*(i%2?1:-1)}
      q.rotation.set(rx,ry,rz);q.scale.setScalar(sc);q.userData.on=mk<1});
    M.pmat.userData.flash.value=Math.max(S.hf,fw*.12);if(mk>=0&&!(die>0))M.mat.body.userData.flash.value=Math.max(S.hf,(fw+ft)*.1);
    M.head.rotation.set(0,-.18*rear+.12*cg+.05*sin(tt*1.2)+.2*S.sg,sin(tt*.6)*.1*(1-Math.max(am,cg,ws)));
    // jaws: three parts that open to spit, to bite and as it dies; they work a little at rest
    const open=Math.max(ws,spit,sl*.7,cg*.8,am*.5,fw,ft,crash*.6,die>0?.8:0,S.ht*.4),chew=(1-open)*Math.max(0,sin(tt*1.1))**4*ab(sin(tt*8))*.3;M.fang.forEach((f,i)=>{f.rotation.set(0,-open*.3,(i?-1:1)*(open*.62+chew))});j.mD.rotation.y=open*.62+chew*.5;
    sac.forEach((o,i)=>{const b=1+.05*sin(tt*2.6+i*1.4)+(fr(tt*.4+i*.37)<.06?.1*sin(t*40):0);o.scale.set(b,b,2-b);o.rotation.x=sin(S.ph*2+i)*.1*S.wk;o.rotation.y=.12*cg});
    // scythes: held up in front, raised back to aim, high to slam, swung down in the crash, forward in a charge
    for(const c of M.scy){let yaw=c.s*.42,pit=-.72,bend_=2.2;const mix=(y,pp,bb,k)=>{yaw=lerp(yaw,y,k);pit=lerp(pit,pp,k);bend_=lerp(bend_,bb,k)};
      mix(c.s*.6,-1.25,2.7,am);mix(c.s*.15,-.25,1.2,cg);mix(c.s*.5,-1.6,1.4,rear);mix(c.s*.3,.35,1.9,crash);mix(c.s*.3,-.5,2.6,ws);mix(c.s*.8,-.2,2.9,S.sg);mix(c.s*.35,-.9+.5*sin(t*16+c.s),1.5+.5*sin(t*16+c.s*2),ft);mix(c.s*1.2,.1,2.6,die>0?clamp(die/.4):0);
      c.sh.rotation.set(0,pit+sin(tt*1.8+c.s)*.05,yaw,'ZYX');c.el.rotation.y=bend_+sin(tt*1.8+c.s-.7)*.05}
    stepLegs(M,S,o=>{if(die>0){const k=clamp(die/.4);return{out:(8+o.j*3)*k,up:0,yaw:o.s*.1*k*(o.j-1)}}return{up:o.j===0?rear*16:0,out:am*6+S.sg*8-(o.j===2?rear*6:0),yaw:cg*.06*o.s}})}}

/* ---------- 5. Spore Brute: an ape that is being eaten by what grows on it. The mushrooms split its skin, one eye is overgrown, its side has rotted open and
   spores glow between the ribs. The mushrooms swell and burst when it casts ---------- */
const SB={ink:0x14101c,dk:0x261f34,fur:0x3a3048,fur2:0x4c4260,skin:0x63587a,skin2:0x7c7094,moss:0x2f7a3c,moss2:0x46a04c,moss3:0x1f5230,glow:0xa8f868,glow2:0x5ce07a,cap:0xd8661c,cap2:0xf29234,cap3:0x8c3410,spot:0xffd888,stalk:0xbfe8a0,stalk2:0x76c47c,gill:0xffc890,raw:0x7a2438,raw2:0xb04454,bone:0xe0d4b0,tooth:0xf2e6c4,gum:0x9a3040,eye:0xffc828};
/* x, y, z of the foot, length, how wide the cap is, how it leans to the side and back */
const SB_SH=[[-6,-13,102,24,15,.26,-.34],[-12,10,103,18,11.4,-.26,-.4],[2,27,96,15,10.6,-.7,-.12],[0,-29,95,17,12,.72,-.1],[-19,-3,100,13,8.6,.06,-.74],[-20,19,95,11,7.6,-.5,-.6],[8,16,101,10,6.4,-.3,.1]];
const SB_LEG={l1:25,l2:25};
export function brute(M){const {motes}=M.J,I=M.inner,few=LITE.now;M.H=126;M.stride=48;M.lite=.42;
  const TR=[-6,0,46],HD=[22,0,86],LEGS=[1,-1].map(s=>({x:-12,y:s*14,z:42,yaw:0,l1:SB_LEG.l1,l2:SB_LEG.l2,D:4,ph:s>0?0:PI,lift:6,swing:9,fwd:true,s,n:s>0?'l':'r'})),A1=36,A2=38;
  const joints=B=>{const b=B.bone;b('hips',null,[-12,0,42]);b('tor',null,TR);b('head','tor',HD);b('jaw','head',[HD[0]+4,0,HD[2]-5]);SB_SH.forEach((c,i)=>{b('m'+i,'tor',[c[0],c[1],c[2]]);b('c'+i,'m'+i,[c[0],c[1],c[2]+c[3]])});
    for(const [n,s] of [['L',1],['R',-1]]){b('sh'+n,'tor',[2,s*26,86]);b('el'+n,'sh'+n,[2+A1,s*26,86]);b('hd'+n,'el'+n,[2+A1+A2,s*26,86])}for(const o of LEGS){b('hip'+o.n,null,[o.x,o.y,o.z]);b('th'+o.n,'hip'+o.n,[o.x,o.y,o.z]);b('kn'+o.n,'th'+o.n,[o.x+o.l1,o.y,o.z])}};
  const fur=(p,n)=>{const w=fr(p[2]*.16+sin(p[1]*.5+p[0]*.3)*.45);return n[2]<-.45?SB.dk:w<.2?SB.dk:w>.78?SB.fur2:SB.fur};
  // moss: ragged tufts that grow in clumps; some of it glows
  const tuft=(B,b,p,d,L,i,k=1)=>{const g=rnd(i*3+1)<.2;B.light(g?.95:.42,g?1:0);const c=g?SB.glow2:i%3===0?SB.moss2:i%3===1?SB.moss:SB.moss3,w=(1.5+rnd(i)*1.3)*k;horn(B,b,[p,[p[0]+d[0]*L*.5,p[1]+d[1]*L*.5,p[2]+d[2]*L*.5],[p[0]+d[0]*L*.9,p[1]+d[1]*L*.9,p[2]+d[2]*L*.7]],w,g?(q,n,u)=>u>.5?SB.glow:SB.glow2:c,{seg:5,k:4,flat:1.5,side:[-d[1],d[0],0].every(v=>!v)?[0,1,0]:[-d[1],d[0],.01]})};
  const hump=(az,el,o=0)=>{const e=Math.max(0,el),dn=Math.max(0,-el);return[-6+(21+o-dn*6)*cos(e)*cos(az),(31+o-dn*7)*cos(e)*sin(az),88+(18+o)*sin(e)-dn*42]};
  const body=B=>{
    B.light(.3);B.tube(S,[[-12,0,30,12,9],[-12,0,34,18,13],[-11,0,42,20.4,15],[-9.4,0,50,20,15.4]],{chain:['hips'],seg:26,k:12,ax:[0,0,1],n:2.2,col:fur});
    // the great chest and the hump, bare at the front
    const bare=p=>p[0]>4&&ab(p[1])<19-ab(p[2]-74)*.16&&p[2]<90,side=p=>p[1]<-9&&p[1]>-25&&p[2]>54&&p[2]<74&&p[0]>-2;
    B.tube(S,[[-9,0,44,18,14],[-6,0,50,21,17],[-3,0,58,23,19.4],[-1,0,67,26.4,21],[-1,0,76,29.6,21.6],[-3,0,84,31.4,21.6],[-5,0,91,30,20.6],[-7,0,97.6,25.6,17.8],[-8.4,0,103,17,12.6],[-9,0,106,7,5.6]],{chain:['tor'],seg:46,k:44,ax:[0,0,1],n:2.35,wav:(u,a)=>1+.015*sin(a*8+u*16),col:(p,n)=>side(p)&&(p[1]+17)**2/60+(p[2]-64)**2/92<1+.18*sin(p[1]*1.3+p[2])?(p[1]+17)**2/60+(p[2]-64)**2/92<.72?SB.ink:SB.raw2:bare(p)?(ab(p[1])<.9||ab(p[2]-68-ab(p[1])*.12)<.8||p[2]<62&&fr(p[2]/8.4)<.12?SB.fur:n[2]>.25?SB.skin2:SB.skin):p[2]>88+sin(p[1]*.5)*4&&p[0]<8?SB.moss3:fur(p,n)});
    B.light(.32);for(const s of [1,-1]){B.ball(S,'tor',13.6,s*10.6,76,7.6,11.6,9.2,(p,n)=>n[2]<-.55?SB.fur:n[2]>.35?SB.skin2:SB.skin,18,2.2);for(let i=0;i<3;i++)B.ball(S,'tor',17-i*1.4,s*5.4,61-i*6.6,2.8,5.2,3.2,(p,n)=>n[2]>.3?SB.skin2:SB.skin,10,2.4)}
    // the rotten side: ribs over a green light
    B.light(1,1);B.ball(S,'tor',10,-17.4,64,3.4,5.4,7.2,(p,n)=>mott(p,.9)>.6?0xe8ffb0:SB.glow,12);B.light(.5);for(let i=0;i<4;i++){const z=71-i*4.4;B.tube(S,[[19.4-i*.3,-8.4,z-1,.9,.9],[17.4-i*.4,-15,z,1.25,1.05],[10,-24,z+1.6,1.05,1],[4,-27,z+2.6,.5,.5]],{chain:['tor'],seg:7,k:9,n:2,side:[0,0,1],col:SB.bone})}
    B.light(.4);for(let i=0;i<14;i++){const a=i/14*TAU,y=-17+cos(a)*8,z=64+sin(a)*10;B.ball(S,'tor',17.2-(y+17)**2*.03-(y<-17?(-17-y)*.62:0),y,z,2.2,2.4+rnd(i)*1.2,2.2,i%2?SB.raw:SB.raw2,7)}
    // splits in the skin where the mushrooms came out
    SB_SH.forEach(([x,y,z,L,W],i)=>{for(let q=0;q<6;q++){const a=q/6*TAU+i,r=W*.34;horn(B,'tor',[[x+cos(a)*r*.6,y+sin(a)*r*.6,z-3],[x+cos(a)*r,y+sin(a)*r,z+1.4],[x+cos(a)*r*2,y+sin(a)*r*2,z+.4]],2.2,q%2?SB.raw:SB.raw2,{seg:6,k:5,flat:1.4,side:[-sin(a),cos(a),0]})}});
    // moss over the hump and the shoulders
    const MN=few?46:150;for(let i=0;i<MN;i++){const az=PI*(.3+rnd(i)*1.4)*(rnd(i+1)<.5?1:-1),el=i%5<2&&cos(az)<-.1?-rnd(i+2)*.85:.02+rnd(i+2)*1.3,p=hump(az,el,-1.4),c=cos(Math.max(0,el)),d=[c*cos(az)-.2,c*sin(az),Math.max(0,sin(el))*.5+.1-rnd(i+6)*.8];tuft(B,'tor',p,d,8+rnd(i+3)*8,i,few?1.6:1.15)}
    // neck and head: a low brow, a flat nose, yellow eyes; the left one is gone under what grows on it
    const H=(x,y,z)=>[HD[0]+x,y,HD[2]+z],ht=(r,o)=>B.tube(S,r.map(q=>[...H(q[0],q[1],q[2]),q[3],q[4]]),{chain:['head'],...o});B.light(.32);B.tube(S,[[4,0,86,16,13],[12,0,88,14,12],[20,0,89,11.6,10.6]],{chain:['tor','head'],seg:20,k:8,n:2.2,col:fur});
    const eyeAt=p=>(p[0]>HD[0]+7)&&(ab(p[1])-4.9)**2/8+(p[2]-HD[2]-5)**2/3.6<1;
    ht([[1,0,-7,8.4,8],[1.6,0,-4,10.6,10.6],[2,0,0,11.8,11.4],[1.6,0,4,12,11.2],[.6,0,8,11.4,10.6],[-1,0,12,9.6,9.4],[-3,0,16,6.6,7],[-5,0,18.6,2,2.4]],{seg:34,k:28,ax:[0,0,1],n:2.3,col:(p,n)=>eyeAt(p)?SB.ink:p[0]>HD[0]+3&&p[2]<HD[2]+8.4&&ab(p[1])<9.6?(n[2]>.3?SB.skin2:SB.skin):fur(p,n)});
    // the brow, cheeks and muzzle
    ht([[8,10.6,5.6,1.6,1.4],[11.6,6.4,8.2,2.6,2],[12.6,2.6,7,2.5,2],[12.8,0,6.2,2.2,1.8],[12.6,-2.6,7,2.5,2],[11.6,-6.4,8.2,2.6,2],[8,-10.6,5.6,1.6,1.4]],{seg:11,k:22,n:2.2,side:[0,0,1],col:(p,n)=>n[2]>.3?SB.fur2:SB.fur});
    ht([[8,0,-1.6,7.8,4.6],[12.6,0,-1.8,7.4,4.2],[16.4,0,-2.4,6.2,3.5],[18.4,0,-2.8,3.6,2]],{seg:20,k:11,ax:[1,0,0],n:2.6,col:(p,n)=>n[2]<-.6?SB.gum:p[0]>HD[0]+15.4&&(ab(p[1])-2.1)**2/1.7+(p[2]-HD[2]+.4)**2/1.2<1?SB.ink:fr((p[0]-HD[0])/3.1)<.16&&n[2]>.2?SB.fur2:n[2]>.4?SB.skin2:SB.skin});
    for(const s of [1,-1]){ht([[-1,s*11.4,3,1,1.6],[-2,s*13.8,4.4,1.8,2.8],[-3,s*14,2,1.4,2.2],[-3,s*12.6,-.6,.5,.8]],{seg:9,k:8,n:2,side:[1,0,0],col:SB.skin})}
    B.light(1,1);B.ball(S,'head',...H(10.6,-4.9,4.8),2,2.4,1.8,(p,n)=>n[0]>.84&&ab(n[1])<.32?0x140800:SB.eye,10);B.light(.4);
    // the overgrown eye: small caps and glowing threads
    for(const [x,y,z,r,q] of [[11.4,5.4,5.6,2.7,0],[12.6,3,8.6,1.9,1],[10.4,8.6,6.6,2,1],[12,6.4,2,1.7,0],[9.4,7.6,10,1.6,1]]){B.light(.6);horn(B,'head',[H(x-3,y,z-1.4),H(x,y,z)],r*.42,SB.stalk,{seg:6,k:3,w:[r*.4,r*.36]});B.light(.46);B.ball(S,'head',...H(x+.6,y,z+.3),r*.62,r,r,(p,n)=>fr(p[1]*1.1)<.2&&n[0]>.3?SB.spot:q?SB.cap2:SB.cap,9,2,[.8,.24,.4])}
    if(!few)for(let i=0;i<7;i++)tuft(B,'head',H(-1+rnd(i)*4,(i-3)*2.6,15-ab(i-3)*1.2),[-.3+rnd(i)*.5,(i-3)*.16,1],5+rnd(i+4)*4,i+200,1.1);
    // the mouth: gums, long fangs, and the jaw under it
    B.light(.1);B.ball(S,'head',...H(9,0,-6),6,6.4,4.4,0x2a060c,12);B.light(.46);const TU=[[17.2,1.1,3.2],[17,3.2,4.2],[15.6,5.1,8.4],[13,6.2,4.4],[10.4,6.7,3.8]];for(const s of [1,-1])for(const [x,y,L] of TU)horn(B,'head',[H(x,s*y,-4.8),H(x+.5,s*y*1.04,-5-L*.6),H(x+(L>6?.2:.4),s*y*1.02,-5-L)],L>6?1.6:1.05,(p,n,u)=>u<.2?0xc8a468:SB.tooth,{seg:7,k:6,fat:2});
    const J=H,jt=(r,o)=>B.tube(S,r.map(q=>[...J(q[0],q[1],q[2]),q[3],q[4]]),{chain:['jaw'],...o});B.light(.34);jt([[3,0,-8,8.6,3],[8,0,-9.6,8.4,4],[13,0,-10.4,7.2,3.8],[16.6,0,-10.4,5,3],[18,0,-10,2,1.4]],{seg:20,k:12,ax:[1,0,0],n:2.6,col:(p,n)=>n[2]>.45?SB.gum:n[2]<-.2?SB.fur2:SB.skin});jt([[4,0,-8,4.6,2],[10,0,-7.4,4.4,2],[14,0,-7.2,3,1.4],[15.6,0,-6.8,.4,.4]],{seg:10,k:8,n:2.2,col:0xa83c4c});
    B.light(.46);for(const s of [1,-1])for(const [x,y,L] of [[16.8,1.3,3],[16.4,3.7,7],[14,5.4,3.6],[11,6.2,3.4]])horn(B,'jaw',[J(x,s*y,-8.6),J(x+.4,s*y*1.06,-8.4+L*.6),J(x+.2,s*y*1.06,-8.2+L)],L>6?1.45:1,(p,n,u)=>u<.2?0xc8a468:SB.tooth,{seg:7,k:6,fat:2});
    B.light(.8);for(const [y,L] of [[4,7],[-3,10],[.6,5]])horn(B,'jaw',[J(16.6,y,-11.6),J(16.8,y,-11.6-L*.7),J(16.8,y,-11.6-L),J(16.8,y,-13.4-L)],1,SB.glow2,{w:[.4,.24,.8,.05],seg:6,k:9});
    // arms like trees, down to the knuckles
    for(const [n,s] of [['L',1],['R',-1]]){const X=2,Y=s*26,Z=86,HN=X+A1+A2,ch=['sh'+n,'el'+n,'hd'+n];B.light(.3);B.tube(S,[[X-8,Y*.92,Z,11,11,0],[X,Y,Z,15.4,14.6,0],[X+10,Y,Z,14.4,13.4,0],[X+24,Y,Z,11.4,10.8,0],[X+A1-3,Y,Z,10.2,10.4,.4],[X+A1+4,Y,Z,11.2,11,.8],[X+A1+15,Y,Z,12.8,12.2,1],[X+A1+27,Y,Z,10.6,10,1],[X+A1+A2-3,Y,Z,8.6,8,1.5]],{chain:ch,seg:20,k:30,n:2.2,wav:(u,a)=>1+.02*sin(a*5+u*22),col:fur});
      // the fist: four thick fingers folded under, a thumb
      B.light(.32);B.tube(S,[[HN-4,Y,Z,7.2,6.6],[HN+2,Y,Z,9.4,7.4],[HN+8,Y,Z,10.2,7.4],[HN+12,Y,Z,9,6]],{chain:['hd'+n],seg:18,k:9,n:2.6,col:(p,q)=>q[2]>.3?SB.skin2:SB.skin});
      for(let f=0;f<4;f++){const y=Y+(f-1.5)*4.9;B.tube(S,[[HN+8,y,Z+3,2.6,2.6],[HN+14.6,y,Z+1.6,3.1,3],[HN+16,y,Z-4,2.9,2.8],[HN+11,y,Z-7.4,2.5,2.4],[HN+6,y,Z-6,1.8,1.8]],{chain:['hd'+n],seg:9,k:13,n:2.3,side:[0,1,0],col:(p,q)=>p[0]>HN+14.6&&q[0]>.4?SB.fur2:q[2]>.2?SB.skin2:SB.skin})}
      B.tube(S,[[HN+1,Y-s*8,Z-2,2.6,2.6],[HN+7,Y-s*11,Z-5,2.9,2.8],[HN+12,Y-s*8,Z-8,2,2]],{chain:['hd'+n],seg:9,k:8,n:2.2,col:SB.skin});
      const K=few?14:42;for(let i=0;i<K;i++){const u=rnd(i+s*50+60),el=u*(A1+A2-10),a=-.5+rnd(i+20)*4.1,r=11.4,b=el<A1?ch[0]:ch[1];tuft(B,b,[X+el,Y+cos(a)*r,Z+sin(a)*r],[.7,cos(a)*.7,sin(a)*.6],6+rnd(i+30)*6,i+90,few?1.6:1.1)}
      for(const [e,a,r] of [[14,1.9,4.2],[A1+10,1.2,3.4],[A1+20,2.3,2.8]]){const b=e<A1?ch[0]:ch[1],q=[X+e,Y+cos(a)*11*s,Z+sin(a)*11.4];B.light(.5);B.ball(S,b,q[0],q[1]+cos(a)*2*s,q[2]+sin(a)*2,r*.6,r,r,(p,n)=>fr(p[0]*.8+p[1]*.6)<.18?SB.spot:SB.cap2,9,2,[.2,cos(a)*s,sin(a)])}}
    for(const o of LEGS){const X=o.x,Y=o.y,Z=o.z,a=o.l1,b=o.l2,T='th'+o.n,K='kn'+o.n;B.light(.3);B.tube(S,[[X-3,Y,Z,9,10,0],[X+6,Y,Z,9.6,11,0],[X+a-4,Y,Z,7.8,8.6,.3],[X+a+4,Y,Z,7.4,8,.8],[X+a+13,Y,Z,7.4,8,1],[X+a+b-2,Y,Z,6,6.4,1]],{chain:[T,K],seg:16,k:15,n:2.3,col:fur});
      B.light(.32);B.tube(S,[[X+a+b,Y,Z-5,5.6,3.2],[X+a+b-.4,Y,Z+4,7,3.6],[X+a+b-.8,Y,Z+12,7.6,3],[X+a+b-.6,Y,Z+17,5,2]],{chain:[K],seg:12,k:9,n:2.4,side:[0,1,0],col:SB.skin});for(let f=0;f<4;f++)B.ball(S,K,X+a+b-.2,Y+(f-1.5)*3.4,Z+17,2.2,1.8,3,SB.skin2,7)}B.light()};
  /* the mushrooms: a bent stalk that glows, gills under a wet cap */
  const shrooms=B=>{SB_SH.forEach(([x,y,z,L,W],i)=>{const m='m'+i,c='c'+i,T=z+L;B.light(.85,1);B.tube(S,[[x,y,z-5,W*.26,W*.26,0],[x+1,y,z+L*.2,W*.2,W*.2,0],[x+.6,y+.6,z+L*.6,W*.155,W*.155,.4],[x,y,T+1,W*.2,W*.2,1]],{chain:[m,c],seg:10,k:10,ax:[0,0,1],n:2,col:(p,n,u,a)=>fr(a/TAU*7)<.3?SB.stalk2:u>.75?SB.glow:SB.stalk});
      B.light(.75);B.tube(S,[[x,y,T+.6,W*.24,W*.24],[x,y,T,W*.62,W*.62],[x,y,T-.4,W*.94,W*.94]],{chain:[c],seg:few?16:28,k:4,ax:[0,0,-1],n:2,col:(p,n,u,a)=>fr(a/TAU*(few?8:14))<.5?SB.gill:SB.cap3});
      B.light(.42);B.tube(S,[[x,y,T-.8,W*.93,W*.93],[x,y,T+.4,W*1.02,W*1.02],[x,y,T+W*.2,W*.96,W*.96],[x,y,T+W*.4,W*.76,W*.76],[x,y,T+W*.56,W*.44,W*.44],[x,y,T+W*.62,W*.1,W*.1]],{chain:[c],seg:few?18:30,k:14,ax:[0,0,1],n:2,wav:(u,a)=>1+.03*sin(a*5+i),col:(p,n,u,a)=>{if(u>.12)for(let q=0;q<7;q++){const b=q*2.4+i,r=W*(.24+.52*fr(q*.37+.2)),d=(p[0]-x-cos(b)*r)**2+(p[1]-y-sin(b)*r)**2;if(d<(W*(.075+.05*rnd(q+i)))**2)return SB.spot}return u<.1?SB.cap3:u>.68?SB.cap2:u>.3+.05*sin(a*7)?SB.cap:0xb84c14}})});B.light()};
  const j=onBones(M,'boss:Spore Brute',joints,{body,shrooms},190);
  M.body=j.tor;M.head=j.head;M.jaw=j.jaw;M.shr=homes(j,SB_SH.map((_,i)=>'m'+i));M.mmat=M.mat.shrooms;M.arm=['L','R'].map((n,i)=>({sh:j['sh'+n],el:j['el'+n],hd:j['hd'+n],s:i?-1:1}));for(const o of LEGS){o.hip=j['hip'+o.n];o.th=j['th'+o.n];o.kn=j['kn'+o.n];M.legs.push(o)}
  /* spores: bubbles rising round it, and a cloud when the mushrooms burst */
  motes(M.root,10+24,(i,t,r,h)=>{if(i<10){if(h.still||h.act==='die')return;const q=fr(t*.35+i/10);r.x=sin(i*1.7+t*.6)*(40+q*20);r.y=cos(i*1.3+t*.5)*(40+q*20);r.z=30+q*100;r.s=2+q*3.4;r.c=0x90e040;return}
    const k=(t-M.ev.burst)/1.1;if(k<0||k>=1)return;const n=i-10,a=n*2.4,d=12+k*40;r.x=cos(a)*d-10;r.y=sin(a)*d;r.z=104+k*30*sin(n)+k*20;r.s=(5+n%3*2)*(1-k);r.c=n%3?0x9ae050:0xd8f890});
  M.pose=(h,S)=>{const {t,tel,act,die}=S,ev=M.ev,fw=S.fin===0?S.fq:0,ft=S.fin===1?S.fq:0,tt=h.still?0:t;
    const ss=act==='sporeSlam'||act==='slam'?tel:0,crash=clamp(1-(t-Math.max(ev.sporeSlam,ev.slam))/.45),sc=act==='sporeCast'?tel:0,st=act==='toxicStorm'?tel:0,call=act==='call'?1:0;
    I.position.z+=ab(sin(S.ph))*1.8*S.wk-crash*5-S.sg*4;I.rotation.y+=-.2*ss+.22*crash-.18*st-.14*fw+.18*ft+.1*S.sg;I.rotation.z+=sin(S.ph)*.05*S.wk;
    const fall=die>0?clamp(die/.55)**2*1.05:0;if(die>0){I.rotation.y+=fall;I.position.z-=fall*8;I.position.x+=fall*12}
    M.body.rotation.y=.25+.02*sin(tt*1.9);M.jaw.rotation.y=Math.max(.16+.05*sin(tt*1.9),st*.6,fw*.66,ft*.6,call*.55,ss*.4,crash*.5,sc*.3,S.ht*.35,die>0?.5:0);
    M.head.rotation.set(sin(tt*.7)*.05,-.25-.25*st-.3*fw+.2*S.sg+(st>0||fw>0?sin(t*36)*.025:0),sin(tt*.5)*.16*(1-Math.max(ss,sc,st,fw,ft)));
    // mushrooms swell before spores, burst when they fly, and grow back; the caps nod
    const sw=Math.max(sc*.6,st*.6,fw,ft),bk=clamp((t-ev.burst)/1.4),pop=bk<.06?0:(bk-.06)/.94;
    M.shr.forEach((q,i)=>{const [,,,,,rx,ry]=SB_SH[i];q.position.copy(q.userData.home);q.rotation.set(rx+sin(tt*1.3+i)*.04,ry,0);j['c'+i].rotation.set(sin(tt*1.7+i*2)*.08-rx*.4,cos(tt*1.4+i)*.07-ry*.4,0);j['c'+i].scale.setScalar(1+sw*(.22+.08*sin(t*20+i)));let s=(1+sw*(.4+.14*sin(t*20+i)))*(1-Math.pow(1-pop,3));
      if(die>0){const k=clamp((die-.15)/.85);q.position.x+=cos(i*2.2)*k*50;q.position.y+=sin(i*2.2)*k*50;q.position.z+=k*50-k*k*90;q.rotation.x+=k*6;s*=1-k*.4}
      q.scale.setScalar(Math.max(1e-3,s))});M.mmat.userData.flash.value=Math.max(S.hf,sw*.08);
    // arms: knuckle walking, raised to slam and crashed down, beating its chest, spread to roar
    for(const a of M.arm){const s=a.s,w=S.ph+(s>0?PI:0);let tx=28+sin(w)*12*S.wk,ty=s*33,tz=17+Math.max(0,cos(w))*8*S.wk,dn=1;const set=(x,y,z,k,f=0)=>{tx=lerp(tx,x,k);ty=lerp(ty,y,k);tz=lerp(tz,z,k);dn=lerp(dn,f,k)};
      set(4,s*20,132,Math.max(ss,ft));set(42,s*18,16,crash,1);set(28,s*9,64+s*sin(t*16)*6,sc);set(10,s*60,76,Math.max(st,fw));set(28,s*40,16,S.sg,1);if(die>0){/* the fists land on the ground ahead as it falls on its face */const X=60,Z=12-I.position.z;set(X*cos(fall)-Z*sin(fall),s*44,X*sin(fall)+Z*cos(fall),clamp(die/.5))}
      reach(M,a.sh,a.el,A1,A2,tx,ty,tz,-.8,s*.45,.1);if(dn>.05)orient(M,a.hd,lerp(.6,.2,dn),0,-1,0,s>0?1:1,0);else a.hd.rotation.set(0,.1,0)}
    stepLegs(M,S,o=>die>0?{out:6*clamp(die/.5)}:{out:-crash*2})}}
