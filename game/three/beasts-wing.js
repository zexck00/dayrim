/* What flies and what swims (Z-251, docs/ANIMALS_PLAN.md): birds, butterflies and fish, made with the tools in beasts.js. Each has its movement right under
   its body. Drawing only: where it is, how high, and what it does (st) are in game.js (FAUNA) */
import {sculpt,space,crom,limb,reach,shade,blend} from './beasts.js';
import {eyes,skin,SIDES} from './beasts-land.js';

const PI=Math.PI,TAU=PI*2,sin=Math.sin,cos=Math.cos,ab=Math.abs,cl=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),lp=(a,b,k)=>a+(b-a)*k,soft=u=>{u=cl(u);return u*u*(3-2*u)},fr=v=>v-Math.floor(v);

/* ---- birds ----
   Two shapes: a round songbird and a crow (big). A wing is there twice: folded, a smooth drop along the flank (cl, cr), and open (wl to the wrist, wl2 the
   hand); one shrinks away as the other unfolds. The body is drawn level, as it flies; standing, it is tipped up */
const SONG={body:[[-4.7,0,.75,.45,.35,0],[-3.9,0,.55,1.2,.95,0],[-2.5,0,.1,2,1.85,0],[-.7,0,-.25,2.45,2.5,0],[1.1,0,-.2,2.5,2.65,0],[2.6,0,.3,2.15,2.35,.3],[3.7,0,1.1,1.75,1.8,.75],[4.4,0,1.8,1.45,1.4,1]],
    skull:[[2.3,0,2.5,.6,.7],[2.8,0,2.55,1.5,1.5],[3.9,0,2.55,2.05,1.95],[5.1,0,2.35,1.85,1.7],[5.95,0,2.15,1.2,1.1],[6.3,0,2.1,.6,.55]],bill:[[5.9,0,2.2,.62,.5],[6.8,0,2.12,.4,.32],[7.7,0,1.9,.06,.05]],chin:[[5.9,0,1.75,.5,.25],[6.7,0,1.74,.32,.16],[7.4,0,1.74,.05,.04]],
    fold:[[2.6,1.75,.7,.2,.5],[1.5,2.4,.4,.36,1.45],[-.4,2.6,.3,.4,1.8],[-2.3,2.2,.5,.34,1.45],[-4.1,1.45,.8,.24,.85],[-5.8,.8,1.05,.07,.2]],
    arm:[[0,1.2,1.1,1.9,.42,0],[.1,2.6,1.15,2.2,.34,0],[.25,4.4,1.2,2.35,.24,.5],[.3,6,1.2,2.2,.18,1],[.1,7.2,1.15,1.7,.12,1],[-.05,7.8,1.1,.9,.06,1]],hand:[[.95,6.6,10.9,-.15],[.35,6.6,10.7,-1.25],[-.35,6.4,9.9,-2.3],[-.95,6,8.8,-3.1]],
    tail:[[-3.6,0,.75,.95,.4],[-5.4,0,.7,1.2,.24],[-7.6,0,.62,1.55,.16],[-9.1,0,.55,1.65,.1],[-9.5,0,.52,1.1,.05]],eye:[5,2.75,.44],leg:3.4,thin:.3,hold:-.5,hop:6.4},
  CROW={body:[[-5.3,0,.8,.45,.35,0],[-4.4,0,.65,1.15,.95,0],[-2.8,0,.25,1.85,1.7,0],[-.8,0,-.1,2.2,2.2,0],[1.2,0,-.05,2.2,2.3,0],[2.8,0,.45,1.85,2,.3],[3.9,0,1.15,1.5,1.6,.75],[4.6,0,1.75,1.25,1.25,1]],
    skull:[[2.8,0,2.2,.5,.6],[3.3,0,2.25,1.25,1.25],[4.3,0,2.3,1.65,1.55],[5.4,0,2.15,1.45,1.35],[6.2,0,2,.95,.95],[6.5,0,1.98,.5,.55]],bill:[[6,0,2.15,.62,.62],[7.2,0,2.12,.48,.5],[8.4,0,1.92,.28,.3],[9.1,0,1.6,.05,.06]],chin:[[6,0,1.62,.5,.3],[7.2,0,1.6,.36,.2],[8.6,0,1.55,.05,.04]],
    fold:[[2.7,1.5,.85,.2,.5],[1.6,2.1,.55,.36,1.35],[-.5,2.3,.4,.4,1.65],[-2.8,1.95,.55,.34,1.35],[-5.1,1.25,.8,.24,.85],[-7.6,.6,1,.07,.2]],
    arm:[[0,1.1,1.1,1.95,.42,0],[.15,2.7,1.15,2.25,.34,0],[.35,4.7,1.2,2.4,.24,.5],[.4,6.5,1.2,2.2,.18,1],[.2,7.7,1.15,1.6,.12,1],[.05,8.3,1.1,.8,.06,1]],hand:[[1.25,7,12.6,.35],[.7,7,12.7,-.85],[.05,6.9,12.1,-2.05],[-.6,6.7,11,-3.1],[-1.15,6.3,9.6,-3.8]],
    tail:[[-4.2,0,.8,.9,.4],[-6,0,.75,1.25,.24],[-8.4,0,.65,1.85,.16],[-10.2,0,.55,1.9,.1],[-10.9,0,.52,.9,.05]],eye:[5.25,2.6,.34],leg:4,thin:.34,hold:-.42,stride:7.4};
export function bird(o,s,fine){const V=o.big?CROW:SONG,crow=!!o.big,B=sculpt(fine),b=B.bone,c=o.c,d=o.d,l=o.l,bk=o.b,hipZ=V.leg*s.legs,zb=hipZ+1.75*s.body,T=space([0,0,0],[0,0,zb],s.body),NK=[3.4,0,1.2],hd=T.at(...NK),H=space(NK,hd,s.head);
  b('trunk',null,[0,0,zb]);b('head','trunk',hd);b('jaw','head',H.at(5.7,0,1.95));const TL=T.at(V.tail[0][0],0,V.tail[0][2]),TS=space([V.tail[0][0],0,V.tail[0][2]],TL,[s.tail,s.tail,1]);b('tail','trunk',TL);
  // robin: a breast and face of one colour and a pale belly; crow: all dark, with a sheen
  const belly=o.bib?blend(l,0xf6efe2,.82):l,under=crow?(p,n)=>n[2]>.72?blend(c,l,.55):c:o.bib?(p,n)=>n[2]<.42&&p[0]>.1-p[2]*.35?l:n[2]<-.12?belly:c:(p,n)=>n[2]<.02+(p[0]>2?.12:0)?l:c;
  B.tube(T,V.body,{chain:['trunk','head'],seg:14,k:14,ax:[1,0,.12],n:2.1,col:under});
  B.tube(H,V.skull,{chain:['head'],seg:14,k:10,n:2.05,col:crow?(p,n)=>n[2]>.7?blend(c,l,.5):c:o.bib?(p,n)=>p[0]>3.7+ab(p[1])*.1+(p[2]-2.2)*.75?l:c:(p,n)=>p[2]<1.75+(p[0]-4)*-.12?l:c});
  B.tube(H,V.bill,{chain:['head'],seg:7,k:V.bill.length+1,n:2,open:1,col:bk});B.tube(H,V.chin,{chain:['jaw'],seg:7,k:4,n:2,open:1,col:shade(bk,.82)});
  {const [x,z,r]=V.eye,at=skin(V.skull,x,z,2.05),ey=o.e;eyes(B,H,at,r,r,{iris:ey,rim:crow?shade(c,1.5):undefined,slit:[.01,.01],lid:undefined,glint:.24,seg:9,fwd:.05,out:.02})}
  const legs=[];
  // the tail: feathers side by side, closed on the ground and fanned in the air (the bone is made wider)
  B.tube(TS,V.tail,{chain:['tail'],seg:12,k:7,n:2.6,ax:[-1,0,-.05],col:(p,n)=>fr(p[1]*1.35+.5)<.2&&p[0]<-6?shade(d,.8):crow&&n[2]>.4&&ab(p[1])<.5?blend(d,l,.4):d});
  SIDES.forEach((y,i)=>{const q=i?'r':'l',m=r=>[r[0],y*r[1],...r.slice(2)];
    {const f0=V.fold[0],at=T.at(f0[0]-.6,y*f0[1],f0[2]),S=space([f0[0]-.6,y*f0[1],f0[2]],at,s.wings);b('c'+q,'trunk',at);
      // folded: small feathers at the shoulder, a pale bar, and the long ones to the tip
      B.tube(S,V.fold.map(m),{chain:['c'+q],seg:11,k:12,n:2.1,ax:[-1,0,.12],col:(p,n)=>{const w=p[0]+(p[2]-.4)*.55;return w>.1?crow?blend(c,l,n[2]>.45?.45:0):blend(c,d,.25):fr(p[2]*.8+p[0]*.1)<.2?shade(d,1.3):d}})}
    {const at=T.at(1,y*1.3,1.1),S=space([.6,y*1.2,1.1],at,s.wings);b('w'+q,'trunk',at);b('w'+q+'2','w'+q,S.at(.4,y*5.3,1.2));
      B.tube(S,V.arm.map(m),{chain:['w'+q,'w'+q+'2'],seg:12,k:10,n:2.3,side:[1,0,0],col:(p,n)=>n[2]<0?blend(d,belly,crow?.1:.45):p[0]>.55?c:p[0]>.15&&!crow?blend(c,belly,.45):fr(p[1]*.8)<.14?shade(d,.8):d});
      for(const [x,y0,y1,x1] of V.hand)B.tube(S,[[x,y*(y0-1.4),1.18,.62,.13],[lp(x,x1,.35),y*lp(y0,y1,.4),1.17,.66,.1],[lp(x,x1,.8),y*lp(y0,y1,.82),1.14,.5,.07],[x1,y*y1,1.1,.08,.03]],{chain:['w'+q+'2'],seg:6,k:4,n:2.2,side:[1,0,0],col:(p,n)=>n[2]<0?blend(d,belly,crow?.06:.3):d})}
    // legs: a feathered thigh, a thin shank and four toes
    {const Y=y*1.05*s.body,t=V.thin,k=s.legs,L=V.leg,G=space([0,0,0],[0,0,0],[Math.sqrt(k),1,k],Math.sqrt(k)),n=i?'fr':'fl',J=[['',-.3,L],['2',-1,L*.6],['3',-.35,.3]].map(([m,x,z],i,a)=>{const p=G.at(x,Y,z);b(n+m,i?n+a[i-1][0]:null,p);return[p[0],p[2]]});legs.push(limb({at:J,names:[n,n+'2',n+'3'],front:1}));
      B.tube(G,[[.1,Y*.9,L+.9,.85,1.25,0],[-.3,Y,L,.8,1.05,0],[-.75,Y,L*.78,.5,.62,.4],[-1,Y,L*.6,.3,.34,1]],{chain:[n,n+'2'],seg:8,k:5,n:2,col:belly});
      B.tube(G,[[-1,Y,L*.62,t,t,0],[-.7,Y,L*.36,t*.8,t*.8,0],[-.4,Y,.42,t*.85,t*.85,1],[-.3,Y,.2,t,t*.8,1]],{chain:[n+'2',n+'3'],seg:5,k:4,n:2,col:bk});
      for(const [a,w] of [[-.5,1.75],[0,2],[.5,1.75],[PI,1.25]])B.tube(G,[[-.35,Y,.2,t*.7,.17],[-.35+cos(a)*w*.55,Y+sin(a)*w*.55,.24,t*.62,.17],[-.35+cos(a)*w,Y+sin(a)*w,.1,.09,.08]],{chain:[n+'3'],seg:4,k:3,n:2,side:[-sin(a),cos(a),0],col:bk})}});
  return{B,legs,fold:-1,kind:'bird',pose:poseBird,leg:V.leg*s.legs,hold:-Math.min(-V.hold,Math.asin(cl((zb-.6)/(-V.tail[V.tail.length-1][0]*Math.max(s.body,s.tail)))+.05)),hop:V.hop,stride:(V.stride||0)*Math.sqrt(s.legs),zb,wide:2.5*s.body,reach:16*Math.max(s.body,s.wings)}}
/* on the ground: songbirds hop with both feet and crows walk, nodding; they peck, look about in quick turns, flick their tails and sing. In the air: beats
   and glides; the hand folds on the way up; it leans into its turns, and lands with its tail spread and its feet out */
function poseBird(M,E){const R=M.rig,j=M.j,I=M.inner,{T,dt,ea,st,dead,id,h,S,live}=E,air=st===4,f=ea('fly',air?1:0,8),open=ea('open',air||st===5?1:0,air?16:9),go=st===2||st===3,mv=ea('mv',go?1:0,14)*(1-f),eat=ea('eat',st===1?1:0,8),climb=ea('cl',cl((h.z-(M.lz===undefined?h.z:M.lz))/Math.max(dt,.01)/60,-1,1),4),land=ea('land',air&&climb<-.12&&h.z<30?1:0,6);M.lz=h.z||0;
  const v=Math.max(go?22/S*.5:0,E.v);M.ph+=dt*(air?(climb>.1?23:land>.5?21:15):0);const p=M.ph,glide=climb>.08||land>.3?0:Math.pow(Math.max(0,sin(T*.8)),2)*f,beat=f*(1-glide);
  // the ground: g is how far through a hop or a pair of steps it is
  if(go)M.st=fr((M.st||0)+dt*v/(R.hop||R.stride));const g=M.st||0,step=[[0,0],[0,0]];let z=0,x=0,crouch=.04+eat*.1,nod=0;
  if(R.hop){const c=.42,q=cl((g-c)/(1-c)),fly=mv*sin(PI*q);z=fly*1.7;x=mv*R.hop*(soft(q)-g+c*.5);crouch+=mv*(g<c?.3*sin(PI*g/c):0);for(const s of step)s[1]=fly*.5;nod=-.18*fly}
  else{step.forEach((s,i)=>{const u=fr(g+i*.5),q=(u-.6)/.4;s[0]=mv*R.stride*(u<.6?.3-u:-.3+.6*soft(q));s[1]=u<.6?0:mv*sin(PI*q)*1.1});nod=mv*.14*sin(TAU*2*g);crouch+=mv*(.1+.05*cos(TAU*2*g))}
  const peck=eat*soft(Math.pow(Math.max(0,sin(T*3.1+sin(T*.7)*2)),2)*1.4),calm=(1-f)*(1-eat)*(1-mv)*live,jerk=ea('look',Math.round(sin(T*.9)*1.5+sin(T*.37+2))*.5*calm,16),sing=calm*(sin(T*.43+id*2)>.55?1:0),chirp=sing*Math.max(0,sin(T*17))*Math.max(0,sin(T*2.6));
  const pitch=(1-f)*(R.hold*(1-eat*.35)+peck*.98+nod*.5-sing*.12)-f*(climb*.42+land*.5)-beat*.04*sin(p*1);j.trunk.rotation.set(0,pitch,0);const down=(1-f)*crouch*R.leg*.85;j.trunk.position.set(0,0,R.zb-down);
  const br=1+.018*sin(T*5)*(1-f);j.trunk.scale.set(1,br,br);
  j.head.rotation.set((1-f)*jerk*.25,(1-f)*(-R.hold*.8*(1-eat*.5)-nod-peck*.05-sing*.25)+f*(climb*.3+land*.35),jerk+f*cl(E.turn*.2,-.4,.4));j.jaw.rotation.y=chirp*.55+dead*.2;
  const flick=(1-f)*live*Math.pow(Math.max(0,sin(T*1.7)),10);j.tail.rotation.y=-.06+flick*.45+(1-f)*.12+land*-.35;j.tail.scale.y=lp(.62,1.1+land*.75+glide*.25,f);
  // the wings: rotation.x lifts the left one, and the right one the other way
  const up=sin(p),lift=beat*(up*.95+.12)+glide*(.2+.03*sin(T*5))+(1-open)*.2,hand=beat*(sin(p-1)*.62-.1)-glide*.12,back=beat*Math.max(0,cos(p-.3))*.55;
  for(const [n,s] of [['l',1],['r',-1]]){const w=j['w'+n],w2=j['w'+n+'2'],c=j['c'+n],o=Math.max(.012,open);w.scale.set(lp(.3,1,open)*(open<.02?.02:1),o,o>.02?1:.02);w.rotation.set(s*lp(lift,-.25,dead),0,-s*((1-open)*1.15+back*.35+land*-.12));w2.rotation.set(s*lp(hand,-.1,dead),0,-s*((1-open)*.9+back));const q=Math.max(.012,1-cl(open*2.4));c.scale.set(q,q,q);c.rotation.set(s*(.03*sin(T*5)+flick*.12+chirp*.06),0,0)}
  // the feet stand where they are while the body moves over them; in the air they are drawn up under the tail, and come forward to land
  R.legs.forEach((G,i)=>{const [hx,hz]=G.at[0],k=f*(1-land),l=f*land,t=step[i];G.j[0].position.z=hz-down;reach(G,hx,hz-down,0,lp(lp(lp(G.rest[0]+t[0],hx-2.4,k),hx+1.7,l),hx-1.4,dead),lp(lp(lp(G.rest[1]+t[1],hz-.7,k),hz-R.leg*.62,l),hz-1.7,dead),lp(lp(t[1]*.45,2.7,k),-.5,l)+dead*.9)});
  I.position.set(x,0,z-beat*cos(p)*.55);I.rotation.set(-f*cl(E.turn*.4,-.7,.7),0,0);
  if(dead>.01){I.rotation.x=dead*2.85;I.position.z=lp(I.position.z,R.zb+R.wide*1.1,dead);j.trunk.rotation.y=lp(j.trunk.rotation.y,.1,dead);j.head.rotation.set(0,.5*dead,.4*dead)}}

/* ---- butterflies ----
   A wing is drawn as it grows: veins from its root to the margin, and a cell between every two. V: where the veins end, from the front edge round to the
   back; bow: how far each one curves forward */
const FORE={root:[.35,.2],V:[[4.7,6.5],[4.35,7.3],[3,7.2],[1.65,6.45],[.4,5.3],[-.6,3.8],[-1,2.1]],bow:[1,.6,.3,.1,0,-.1,-.15],z:.05},
  HIND={root:[-.3,.2],V:[[.45,3.1],[-.7,5],[-2.2,5.7],[-3.7,5.3],[-4.8,4.1],[-5.1,2.5],[-4.3,1]],bow:[.5,.3,.1,0,0,-.1,-.2],z:-.05};
export function butterfly(o,s,fine){const B=sculpt(fine),b=B.bone,c=o.c,d=o.d,l=o.l,T=space([0,0,0],[0,0,0],s.body),w=s.wings;b('trunk',null,[0,0,0]);
  // head, chest and a ringed tail end, feelers with a knob, dark eyes and six thin legs
  B.tube(T,[[-4.2,0,-.35,.12,.12],[-3.4,0,-.28,.36,.36],[-2,0,-.12,.46,.46],[-.6,0,0,.42,.42],[.2,0,.05,.66,.66],[1.2,0,.08,.7,.7],[1.9,0,.05,.42,.42],[2.3,0,.08,.52,.5],[2.8,0,.08,.5,.48],[3.15,0,.05,.2,.2]],{chain:['trunk'],seg:8,k:16,n:2,ax:[1,0,0],col:p=>p[0]<-.5&&fr(p[0]*1.15)<.32?blend(d,l,.4):d});
  for(const y of SIDES){B.ball(T,'trunk',2.75,y*.42,.18,.24,.2,.26,shade(d,.5),6);B.tube(T,[[2.9,y*.2,.35,.075,.075],[4,y*.7,1,.06,.06],[5.1,y*1.35,1.35,.06,.06],[5.4,y*1.5,1.4,.17,.17],[5.75,y*1.65,1.42,.05,.05]],{chain:['trunk'],seg:4,k:6,n:2,open:1,col:d});
    if(fine===1)for(let i=0;i<3;i++)B.block(T,'trunk',.3+i*.6,y*.85,-.75,.1,1.2,.1,d,0,0)}
  // the pattern. veins: dark veins and a dark margin with two rows of dots; sheen: a bright middle in a dark margin; tips: pale, with dark tips and a spot
  const wing=(S,n,W,fore)=>{const m=W.V.length,[rx,ry]=W.root,G=[[],[],[],[]],P=(v,bow,off,t)=>{const x=v[0]-rx,y=v[1]-ry,L=Math.hypot(x,y),q=bow*4*t*(1-t)+off*Math.min(1,t*3);return[rx+x*t+y/L*q,ry+y*t-x/L*q,W.z+.3*sin(PI*t)]},
      dark=i=>!o.tips||fore&&i<3,wide=o.veins?.11:.05,add=(v,bow,off,edge)=>[0,.4,edge,1].forEach((t,i)=>G[i].push(P(v,bow,off,t))),cell=[];
    for(let i=0;i<m;i++){const v=W.V[i],e=o.tips?fore&&i<3?[.66,.72,.86][i]:.96:.78;add(v,W.bow[i],i?wide:.12,e);add(v,W.bow[i],i<m-1?-wide:-.1,e);if(i===m-1)break;
      const q=W.V[i+1],x=(v[0]+q[0])/2-rx,y=(v[1]+q[1])/2-ry,k=1+.3/Math.hypot(x,y),u=[rx+x*k,ry+y*k],e2=o.tips?fore&&i<3?[.7,.8,.92][i]:.96:.85;add(u,(W.bow[i]+W.bow[i+1])/2,0,e2);cell.push([u,(W.bow[i]+W.bow[i+1])/2,e2])}
    B.sheet(S,G.map(r=>r.map(p=>[p[0],SIDE*p[1],p[2]])),{chain:[n],col:(i,j)=>{const v=j%3===0,q=j/3|0;if(i===2)return dark(q)?d:shade(c,.93);if(v)return o.veins||!q?dark(q)?d:shade(c,.88):shade(c,.9);return o.sheen&&!i?blend(c,l,.5):c}});
    // dots along the margin, and the spots of a white
    const dot=(p,r,cc,k=1)=>B.spot(S,n,p[0],SIDE*p[1],p[2],r,r*k,cc,.06,fine===1?7:5);
    if(o.tips)for(const [x,y,r] of fore?[[1.35,3.7,.62]]:[[-2.4,3.1,.7]])dot([x,y,W.z+.3],r,l);
    else cell.forEach(([u,bow],i)=>{if(o.sheen&&i%2)return;dot(P(u,bow,0,.93),.2,l);if(o.veins&&fine===1&&fore&&i<3)dot(P(u,bow,0,.86),.16,blend(l,0xffffff,.4))})};
  let SIDE=1;SIDES.forEach((y,i)=>{SIDE=y;const q=i?'r':'l',at=T.at(.7,y*.35,.35),S=space([.7,y*.35,0],at,w);b('w'+q,'trunk',at);b('h'+q,'trunk',at);wing(S,'w'+q,FORE,true);wing(S,'h'+q,HIND,false)});
  return{B,legs:[],kind:'butterfly',pose:poseButterfly,wide:1,reach:9*Math.max(1,w)}}
/* quick beats, the hind wings a little behind the front ones, and rests with the wings held up, slowly opening and closing; the body bobs against them */
function poseButterfly(M,E){const j=M.j,I=M.inner,{T,ea,st,dead}=E,rest=ea('rest',st===1?1:0,7),a=T*17,slow=1.12+sin(T*1.5)*.36,beat=k=>sin(a-k)*1.02+.3,f=lp(lp(beat(0),slow,rest),.12,dead),h=lp(lp(beat(.55)*.92,slow*.97,rest),.06,dead);
  j.wl.rotation.set(f,0,0);j.wr.rotation.set(-f,0,0);j.hl.rotation.set(h,0,0);j.hr.rotation.set(-h,0,0);I.position.set(0,0,rest*1.1-(1-rest)*(1-dead)*sin(a)*.85);I.rotation.set((1-rest)*(1-dead)*cl(-E.turn*.12,-.5,.5),lp(-.28+sin(T*2.3)*.14,-.12,Math.max(rest,dead)),(1-rest)*(1-dead)*sin(T*3.1)*.12)}

/* ---- fish ----
   Three shapes: a round goldfish with a long flowing tail, a slim silver one, and a pike (long, a flat snout, its back fin near the tail). d: back and
   fins, c: sides, l: belly. A fin is [its root, its edge], each a line of points from front to back; fin and belly are pairs */
const GOLD={body:[[6.5,0,-.35,.3,.32,0],[6,0,-.25,.85,.9,0],[4.8,0,0,1.5,1.95,0],[2.9,0,.15,1.95,2.9,0],[.8,0,.15,2,3.2,.3],[-1.3,0,.15,1.65,2.7,1],[-3.1,0,.15,1.1,1.75,1.7],[-4.5,0,.15,.62,1.1,2.4],[-5.3,0,.15,.36,.95,3]],eye:[4.75,.65,.56],gill:[4.6,1.95],
    back:[[[2.7,0,2.6],[1,0,3],[-.8,0,2.7],[-2.4,0,1.9]],[[2,0,4.6],[.2,0,6],[-2,0,5.5],[-3.7,0,3]]],vent:[[[-1.8,0,-2],[-2.8,0,-1.5],[-3.8,0,-1]],[[-2.8,0,-4.2],[-4.4,0,-4],[-5.3,0,-2.3]]],fin:[[[2.9,1.6,-.7],[2.1,1.5,-1.6]],[[1.6,3.9,-1.5],[.5,3.7,-2.4],[.8,2.4,-2.9]]],belly:[[[1.7,.5,-2.6],[.6,.5,-2.7]],[[.9,1.4,-4.4],[-.3,1.3,-4.5],[-.7,.8,-3.5]]],
    tail:[[[-4.9,0,1.05],[-5.2,0,.15],[-4.9,0,-.75]],[[-12.6,0,5.3],[-10.7,0,4],[-9,0,1.9],[-8.1,0,.2],[-8.8,0,-1.6],[-10.4,0,-3.8],[-12,0,-5]],1.5],cut:[-1.4,-3.5,-5],deep:5.4,wave:1},
  SLIM={body:[[7,0,-.2,.28,.3,0],[6.5,0,-.15,.72,.78,0],[5.1,0,0,1.15,1.45,0],[3,0,.1,1.42,2.05,0],[.6,0,.1,1.42,2.2,.3],[-1.9,0,.1,1.18,1.85,1],[-4.1,0,.1,.78,1.2,1.8],[-5.8,0,.1,.44,.78,2.6],[-6.6,0,.1,.28,.75,3]],eye:[5.2,.5,.46],gill:[4.9,1.6],
    back:[[[1.7,0,1.85],[.6,0,2],[-.6,0,1.8]],[[.6,0,4.3],[-.6,0,4],[-1.8,0,2.5]]],vent:[[[-2.2,0,-1.4],[-3.1,0,-1.1],[-4.2,0,-.8]],[[-3.1,0,-3],[-4.2,0,-2.6],[-5,0,-1.5]]],fin:[[[3.4,1.15,-.6],[2.8,1.15,-1.2]],[[2.2,2.9,-1.3],[1.3,2.7,-1.9],[1.6,1.7,-2.1]]],belly:[[[1.3,.45,-1.8],[.4,.45,-1.85]],[[.7,1.1,-3.1],[-.3,1,-3.1],[-.6,.7,-2.4]]],
    tail:[[[-6.2,0,.8],[-6.5,0,.1],[-6.2,0,-.6]],[[-10.2,0,3.9],[-9.3,0,2.4],[-8.3,0,1.1],[-7.9,0,.1],[-8.3,0,-.9],[-9.3,0,-2.2],[-10.1,0,-3.7]],.6],cut:[-2,-4.4,-6.2],deep:4.3,wave:1.1},
  PIKE={body:[[10.2,0,-.35,.6,.16,0],[9.6,0,-.3,.9,.3,0],[8.2,0,-.15,.98,.62,0],[6.6,0,0,1.15,1.1,0],[4.6,0,.05,1.35,1.55,0],[1.4,0,.05,1.4,1.75,.3],[-2.2,0,.05,1.25,1.6,1],[-5.4,0,.05,.85,1.2,1.8],[-7.6,0,.05,.48,.72,2.6],[-8.5,0,.05,.3,.68,3]],eye:[6.7,.72,.42],gill:[5.6,1.7],
    back:[[[-3.9,0,1.15],[-5.1,0,1],[-6.4,0,.7]],[[-4.8,0,3.3],[-6.3,0,3.3],[-7.5,0,1.8]]],vent:[[[-4.2,0,-1.05],[-5.3,0,-.9],[-6.4,0,-.6]],[[-5,0,-3],[-6.4,0,-2.9],[-7.4,0,-1.6]]],fin:[[[4.4,1.15,-.7],[3.8,1.15,-1.2]],[[3.2,2.9,-1.3],[2.3,2.7,-1.8],[2.5,1.7,-2]]],belly:[[[.2,.45,-1.4],[-.7,.45,-1.4]],[[-.5,1.1,-2.7],[-1.5,1,-2.7],[-1.8,.7,-2]]],
    tail:[[[-8.1,0,.75],[-8.4,0,.05],[-8.1,0,-.65]],[[-12,0,3.3],[-11.1,0,2.2],[-10.2,0,1.1],[-9.8,0,.05],[-10.2,0,-1],[-11.1,0,-2.1],[-11.9,0,-3.2]],.6],cut:[-2.8,-6,-8],deep:3.6,wave:.9};
/* a point on a line of points, 0 to 1 along it, rounded */
const along=(L,u)=>{const m=L.length-1,v=cl(u)*m,j=Math.min(m-1,Math.floor(v)),q=k=>L[Math.max(0,Math.min(m,k))];return[0,1,2].map(n=>crom(q(j-1)[n],q(j)[n],q(j+1)[n],q(j+2)[n],v-j))};
export function fish(o,s,fine){const V=o.long?PIKE:o.round?GOLD:SLIM,B=sculpt(fine),b=B.bone,c=o.c,d=o.d,l=o.l,T=space([0,0,0],[0,0,0],s.body),C=V.cut,F=s.wings,N=['trunk','mid','tail','tip'],nose=V.body[0];
  b('trunk',null,T.at(1.5,0,0));b('mid','trunk',T.at(C[0]+1.6,0,0));b('tail','mid',T.at(C[1],0,0));const TP=T.at(C[2],0,.1),TS=space([C[2],0,.1],TP,s.tail);b('tip','tail',TP);const end=(V.tail[1][3][0]+C[2])/2-.4;b('fan','tip',TS.at(end,0,.1));b('jaw','trunk',T.at(nose[0],0,nose[2]));
  // dark above, pale below, and the gill covers darker; a pike has pale bars
  const [gx,gr]=V.gill,coat=(p,n)=>{const gill=p[0]>gx+gr*.55||Math.hypot(p[0]-gx-gr*.55,(p[2]-.1)*.78)<gr,cc=gill?blend(c,d,.42):c;if(o.long)return n[2]<-.5?l:n[2]>.78?d:!gill&&n[2]>-.42&&n[2]<.62&&sin(p[0]*1.9+p[2]*.7)>.5?blend(c,l,.55):cc;if(o.round)return n[2]<-.62?l:!gill&&p[2]>1.75+.3*sin(p[0]*1.7)?blend(c,d,.6):cc;return n[2]<-.35?l:p[2]>.75+.1*sin(p[0]*2)?d:gill?blend(c,d,.25):c};
  B.tube(T,V.body,{chain:N,seg:16,k:o.long?30:20,ax:[-1,0,0],n:2.15,col:coat});
  {const [x,z,r]=V.eye;eyes(B,T,skin(V.body.slice().reverse(),x,z,2.15),r,r,{iris:o.e,rim:shade(c,.55),slit:[.56,.56],glint:.24,seg:12,fwd:.04,out:0,bone:'trunk'})}
  // round lips that open; a pike's are wide and flat
  {const [x,,z,w,h]=nose,k=o.long?.95:1.35;B.ball(T,'jaw',x-.02,0,z,.36,w*k,h*k+.08,(p,n)=>p[0]>x+.2?0x3a1a1c:blend(c,l,.45),8)}
  // the fins: rays in two shades, paler and ragged at the edge. Each stands on the part of the body that carries it
  const wide=x=>x>C[0]+1.6?0:x>C[1]?1:2,fin=(S,chain,[a,e,bow=0],n,y=1,rows=[0,.55,1])=>{n=fine===1?n:Math.max(3,Math.round(n*.6));const G=rows.map(t=>{const r=[];for(let j=0;j<=n;j++){const u=j/n,p=along(a,u),q=along(e,u),k=t<1?t:t-(j%2?0:.05);r.push([0,1,2].map(i=>lp(p[i],q[i],k)+(i===2?bow*(1-2*u)*sin(PI*t):0)).concat(t*(chain.length-1)));r[j][1]*=y}return r});B.sheet(S,G,{chain,col:(i,j)=>blend(j%2?blend(d,l,.24):d,l,i===rows.length-2?.2:0)})},
    on=(f,y=1)=>{const p=f[0][0];return space([p[0],y*p[1],p[2]],T.at(p[0],y*p[1],p[2]),F)};
  fin(on(V.back),[N[wide(V.back[0][1][0])]],V.back,9);fin(on(V.vent),[N[wide(V.vent[0][0][0])]],V.vent,6);fin(TS,['tip','fan'],V.tail,14,1,[0,.35,.7,1]);
  SIDES.forEach((y,i)=>{const n=i?'fr':'fl',p=V.fin[0][0];b(n,'trunk',T.at(p[0],y*p[1],p[2]));fin(on(V.fin,y),[n],V.fin,5,y);fin(on(V.belly,y),[N[wide(V.belly[0][0][0])]],V.belly,4,y)});
  return{B,legs:[],kind:'fish',pose:poseFish,deep:V.deep*Math.max(s.body,.6),wave:V.wave,wide:2*s.body,reach:15*Math.max(s.body,s.tail)}}
/* the swing runs from the shoulders to the tail fin; quick when it flees, slow at rest. It noses up to nibble at the surface, and a leap turns nose up, then
   nose down. It belongs just under the surface, deep enough to hide its back fin. Returns its height */
function poseFish(M,E){const R=M.rig,j=M.j,I=M.inner,{T,dt,ea,st,dead,h,S,gz,live}=E,fast=st===3||st===4,w=ea('w',fast?.5:st===2?.3:.17,5)*R.wave*live,rise=M.lz===undefined?0:(h.z||0)-M.lz;M.lz=h.z||0;M.ph+=dt*(fast?17:st===2?8.5:3.6);const p=M.ph,bend=ea('bend',cl(E.turn*.14,-.5,.5),5);
  j.trunk.rotation.set(0,0,sin(p)*w*.28);j.mid.rotation.set(0,0,sin(p-.75)*w*.6-bend*.5);j.tail.rotation.set(0,0,sin(p-1.5)*w*.95-bend*.6);j.tip.rotation.set(0,0,sin(p-2.35)*w*1.1-bend*.4);j.fan.rotation.set(0,0,sin(p-3.2)*w*1.2-bend*.3);
  // it breathes, and gulps at the surface
  const gulp=(st===1?.55+.55*sin(T*8):.35+.2*sin(T*2.6))*live;j.jaw.scale.set(1,1,.55+gulp*.7);
  const paddle=.35+sin(T*3.4)*.32*live-(fast?.25:0);j.fl.rotation.set(-paddle,0,fast?.5:0);j.fr.rotation.set(paddle,0,fast?-.5:0);
  I.position.set(0,0,0);I.rotation.set(dead*PI*.5+sin(T*1.1)*.05*live,ea('nose',st===4?-cl(rise/Math.max(dt,.01)/70,-1,1)*.95:st===1?-.5+sin(T*5)*.06:0,st===4?14:4),0);
  if(dead>.01)return gz+.4;return st===4?E.z:gz-R.deep*S+(st===1?1.9*S:0)+sin(T*1.4)*.5}
export const WING={bird,butterfly,fish};
