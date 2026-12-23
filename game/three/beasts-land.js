/* The other four-legged animals (Z-251, docs/ANIMALS_PLAN.md): dogs, foxes, goats and rabbits, made with the tools in beasts.js and moved by its
   poseQuad. Three looks each: what differs between them is in tables, so that a dog is one plan and not three. Drawing only */
import {sculpt,space,quadSpaces,legBones,inBlob,crom,shade,blend,EYE,PINK,HOOF} from './beasts.js';

const sin=Math.sin,ab=Math.abs,fr=v=>v-Math.floor(v);export const SIDES=[1,-1];
/* the ragged line where long fur changes colour */
const rag=p=>sin(p[0]*2.3+p[1]*1.9)*.3+sin(p[1]*3.3-p[0]*1.1+p[2]*.7)*.22;
/* the left side of a head (its rows, sq: how square it is) at x and z: the point on its surface and the way that faces. Eyes and brows sit on it. The rings
   of a head stand across its middle line, so where that drops to the muzzle they lean forward: the ring through the point is looked for first */
export const skin=(rows,x,z,sq=2.35)=>{const m=rows.length-1,v=(n,k)=>rows[Math.max(0,Math.min(m,k))][n],at=u=>{const j=Math.max(0,Math.min(m-1,Math.floor(u)));return[0,1,2,3,4].map(n=>crom(v(n,j-1),v(n,j),v(n,j+1),v(n,j+2),u-j))},
    ring=(u,X,Z)=>{const a=at(Math.max(0,u-.02)),b=at(Math.min(m,u+.02)),r=at(u),l=Math.hypot(b[0]-a[0],b[2]-a[2])||1,tx=(b[0]-a[0])/l,tz=(b[2]-a[2])/l,dx=X-r[0],dz=Z-r[2];return{off:dx*tx+dz*tz,up:dz*tx-dx*tz,r}},
    y=(X,Z)=>{let lo=0,hi=m;for(let i=0;i<24;i++){const u=(lo+hi)/2;if(ring(u,X,Z).off>0)lo=u;else hi=u}const {up,r}=ring(lo,X,Z),q=ab(up/r[4]);return q>=1?0:r[3]*Math.pow(1-Math.pow(q,sq),1/sq)},e=.06,n=[(y(x-e,z)-y(x+e,z))/(2*e),1,(y(x,z-e)-y(x,z+e))/(2*e)],l=Math.hypot(...n);return{p:[x,y(x,z),z],n:n.map(v=>v/l)}};
/* two eyes on a head: a dome with the pupil, the lid and a dark rim cut into it, and a glint. at: from skin; w h: half its width and height; iris, rim,
   lid: colours; slit: [half the width, half the height] of the pupil against the eye's own; up: where the upper lid starts; fwd: how much more it looks
   forward than the skull does there; out: how far it stands out */
export function eyes(B,H,at,w,h,{iris,rim,lid,slit=[.6,.7],up=.55,glint=.26,seg=16,fwd=.12,out=-.07,bone='head'}){const A=[at.n[0]+fwd,at.n[1],at.n[2]*.6],l=Math.hypot(...A);
  for(const y of SIDES){const n=[A[0]/l,A[1]*y/l,A[2]/l],q=k=>[at.p[0]+n[0]*(k+out),at.p[1]*y+n[1]*(k+out),at.p[2]+n[2]*(k+out)],m=q(0),L=Math.hypot(n[0],n[1])||1,U=[-n[1]/L,n[0]/L,0],V=[-n[2]*n[0]/L,-n[2]*n[1]/L,L],
      in2=(p,a)=>((p[0]-m[0])*a[0]+(p[1]-m[1])*a[1]+(p[2]-m[2])*a[2]);
    B.ball(H,bone,...m,w*.42,w,h,p=>{const a=in2(p,U)/w,b=in2(p,V)/h;return rim!==undefined&&a*a+b*b>.74?rim:lid!==undefined&&b>up?lid:(a/slit[0])**2+(b/slit[1])**2<1?EYE:iris},seg,2,n);
    const g=q(w*.36);B.ball(H,bone,g[0]-U[0]*y*w*.2+V[0]*h*.3,g[1]-U[1]*y*w*.2+V[1]*h*.3,g[2]+V[2]*h*.3,w*.1,glint*.55,glint*.55,0xffffff,5,2,n)}}
/* a pale spot over each eye */
const brows=(B,H,rows,x,z,r,c)=>{const {p,n}=skin(rows,x,z);for(const y of SIDES)B.ball(H,'head',p[0]-n[0]*.06,(p[1]-n[1]*.06)*y,p[2]-n[2]*.06,.17,r,r*.8,c,9,2,[n[0],n[1]*y,n[2]])};

/* ---- dogs and foxes: one plan. V: what makes one different from another ---- */
function canid(o,s,fine,V){const B=sculpt(fine),q=quadSpaces(s,V.hip,V.mid-5,V.neck[0],V.neck[1],[V.tail[0][0],0,V.tail[0][1]],V.tall),{T}=q,hd=q.headAt,b=B.bone,m=V.mid;
  b('trunk',null,T.at(0,0,m));b('hips','trunk',T.at(-5,0,m-.2));b('chest','trunk',T.at(4.6,0,m-.2));b('neck','chest',T.at(...V.neck[0]));b('head','neck',hd);
  const H=space([0,0,0],hd,s.head,s.head,V.tilt||.05),E=SIDES.map(y=>H.at(V.ear[0],y*V.ear[1],V.ear[2]));b('jaw','head',H.at(.9,0,-1.2));if(V.tongue)b('tongue','jaw',H.at(V.len*.42,0,-1.5));b('el','head',E[0]);b('er','head',E[1]);
  const tn=['tail','tail2','tail3','tip'];V.tail.forEach((p,i)=>b(tn[i],i?tn[i-1]:'hips',q.tail.at(p[0],0,p[1])));
  B.tube(T,V.body,{chain:['hips','trunk','chest'],seg:16,k:20,ax:[1,0,0],n:2.4,col:V.coat});
  B.tube(q.neck,V.nape,{chain:['chest','neck','head'],seg:14,k:7,n:2.3,open:1,col:V.napeCol||V.coat});
  // the head: a skull that steps down to the muzzle, a jaw that opens, a wet nose
  B.tube(H,V.skull,{chain:['head'],seg:22,k:18,n:2.35,col:V.face});const L=V.len,w=V.chin||1;
  B.tube(H,[[.4,0,-1.2,1.1*w,.6],[2,0,-1.65,1.25*w,.62],[L*.62,0,-1.85,1*w,.52],[L-1,0,-1.82,.68*w,.4],[L-.45,0,-1.7,.22,.2]],{chain:['jaw'],seg:10,k:7,n:2.4,col:(p,n)=>n[2]>.6?0x5e2628:typeof V.jaw==='function'?V.jaw(p,n):V.jaw});
  B.ball(H,'head',L,0,V.noseZ,.52,.72*w,.5,0x1c1614,9,2.6);if(V.tongue)B.tube(H,[[L*.42,0,-1.42,.62*w,.16],[L*.7,0,-1.36,.66*w,.17],[L*.95,0,-1.5,.64*w,.17],[L*1.1,0,-2.1,.58*w,.17],[L*1.12,0,-2.9,.42*w,.13]],{chain:['tongue'],seg:8,k:8,n:2.6,col:0xe07a7e});
  {const [x,z,...e]=V.eye;eyes(B,H,skin(V.skull,x,z),...e);if(V.brow)brows(B,H,V.skull,...V.brow,o.l)}V.more&&V.more(B,H,q);
  SIDES.forEach((y,i)=>{const n=i?'er':'el',S=space([0,0,0],E[i],s.head*s.ears,undefined,V.ear[3]||0);
    if(o.flop)B.tube(S,[[-.1,-y*.5,.5,.7,.35],[0,y*.35,.1,1.35,.5],[.15,y*.95,-1.5,1.75,.42],[.35,y*1.05,-3.3,1.7,.36],[.55,y*.85,-4.7,1.15,.3],[.65,y*.65,-5.4,.3,.14]],{chain:[n],seg:10,k:9,n:2.2,side:[1,0,0],col:V.earCol});
    else{const h=V.ear[4],r=V.ear[5];B.tube(S,[[-.1,-y*.15,-.9,1.55*r,.95],[-.1,y*.05,h*.12,1.4*r,.75],[-.05,y*.3,h*.55,.92*r,.46],[0,y*.5,h,.1,.08]],{chain:[n],seg:12,k:7,n:2.1,col:(p,e,u)=>e[0]>.45&&u<.86&&u>.1&&ab(p[1]-y*.18)<(1.02-u*.8)*r?V.earIn:u>(V.earTip||2)?V.earBack:e[0]<.1?V.earBack:V.earCol})}});
  // legs: elbows close to the chest, long forearms, thighs that taper to a clear hock
  const G4=[],t=V.leg,Y0=V.track,h0=V.hip;
  for(const [n,y] of [['fl',1],['fr',-1]]){const Y=y*Y0,G=legBones(B,q,'chest',n,Y,[['',5.2,h0],['2',4.8,h0*.54],['3',5.25,1.45]]),ch=G.names;G4.push(Object.assign(G,{front:1}));
    B.tube(G.sp,[[5,Y*.72,h0*1.24,1.25*t,2.4,0],[5.2,Y,h0,1.5*t,2.1,0],[5,Y,h0*.75,1.22*t,1.5,.1],[4.8,Y,h0*.55,1*t,1.14,.5],[4.95,Y,h0*.37,.88*t,.94,.95],[5.2,Y,2.05,.88*t,.92,1.5],[5.4,Y,1.1,.96*t,.98,2]],{chain:ch,seg:10,k:11,n:2.2,col:V.legCol});
    B.tube(G.sp,[[4.4,Y,.78,.8*t,.64,2],[5.3,Y,.88,1.12*t,.86,2],[6.35,Y,.8,1.2*t,.8,2],[7.05,Y,.62,.82*t,.52,2]],{chain:ch,seg:9,k:5,n:2.5,ax:[1,0,0],col:V.paw})}
  for(const [n,y] of [['bl',1],['br',-1]]){const Y=y*Y0*1.06,G=legBones(B,q,'hips',n,Y,[['',-5.3,h0*1.04],['1',-3.4,h0*.7],['2',-7,h0*.4],['3',-6.4,1.4]]),ch=G.names;G4.push(G);
    B.tube(G.sp,[[-5.7,Y*.72,h0*1.26,1.35*t,2.6,0],[-5.2,Y,h0*1.02,1.85*t,2.95,.15],[-4.3,Y,h0*.79,1.65*t,2.35,.6],[-4.7,Y,h0*.62,1.22*t,1.62,1],[-6.2,Y,h0*.47,.92*t,1.12,1.45],[-7,Y,h0*.375,.86*t,1.02,1.85],[-6.75,Y,h0*.26,.78*t,.82,2],[-6.42,Y,1.5,.86*t,.9,2.5],[-6.15,Y,1.05,.92*t,.94,3]],{chain:ch,seg:10,k:13,n:2.2,col:V.legCol});
    B.tube(G.sp,[[-7.2,Y,.74,.76*t,.6,3],[-6.3,Y,.84,1.08*t,.84,3],[-5.2,Y,.78,1.16*t,.78,3],[-4.45,Y,.6,.78*t,.5,3]],{chain:ch,seg:9,k:5,n:2.5,ax:[1,0,0],col:V.paw})}
  B.tube(q.tail,V.brush,{chain:tn,seg:V.tailSeg||9,k:V.brush.length*2+2,n:2.1,col:V.tailCol});
  // the links of the tail, for where it lies on the ground
  const TL=[T.at(-5,0,m-.2),...tn.map(n=>B.rest[n]),q.tail.at(V.brush[V.brush.length-1][0],0,V.brush[V.brush.length-1][2])],lie=TL.slice(1).map((p,i)=>[p[0]-TL[i][0],p[2]-TL[i][2],V.lie[i]*Math.sqrt(s.tail)]);
  return{B,legs:G4,kind:V.kind,tail:lie,fold:-1,sitZ:V.sit*s.body,hip:h0*(V.tall||1)*s.legs,head:hd,foot:1.6,wide:2.9*s.body*(V.w||1),reach:25*s.body,flop:!!o.flop,curl:!!o.curl,tongue:V.tongue}}
/* the rows of a trunk, made wider (w), deeper (d) or fuller */
const stout=(rows,w,d=w)=>rows.map(r=>[r[0],r[1],r[2],r[3]*w,r[4]*d,...r.slice(5)]);

const DOG_BODY=[[-8.3,0,13.1,.9,1.1,0],[-7.6,0,12.9,2.05,2.4,0],[-5.9,0,12.6,2.85,3.2,0],[-3.5,0,12.9,2.8,2.95,.4],[-.9,0,12.8,2.85,3.1,.9],[1.9,0,12.3,3.1,3.7,1.4],[4.5,0,12.1,3.15,4,2],[6.6,0,12.6,2.7,3.5,2],[8,0,13.4,1.8,2.3,2],[8.5,0,13.8,.75,1,2]],
  DOG_SPOTS=[[-6.6,2,15,3.6,3.4,3],[1.6,-1.5,16,2.8,3.2,2.8],[3.4,4.5,11.4,2.3,3,2.5],[-1.2,-4.5,12.2,2.4,3,2.2],[6.6,-3,15.6,2.4,3,2.4]];
export function dog(o,s,fine){const c=o.c,d=o.d,l=o.l,iris=o.e;
  if(o.curl){// shiba: short coat, white from the cheeks to the belly, small ears and a tail that curls over its back
    return canid(o,s,fine,{kind:'dog',hip:9.9,tall:.95,mid:12.6,sit:8,w:1.08,track:1.95,leg:1.06,neck:[[6.3,0,14.2],[9.5,0,18]],body:stout(DOG_BODY,1.08,1.04),coat:(p,n)=>n[2]<-.42||p[0]>6.4&&n[2]<.35&&n[0]>.3?l:n[2]>.93&&p[0]<5?d:c,
      nape:[[4.4,0,13.1,2.7,3.4,0],[6.6,0,14.9,2.8,3,.5],[8.3,0,16.7,2.75,2.7,1.2],[9.6,0,18.3,2.3,2.3,2]],napeCol:(p,n)=>n[2]<-.05?l:c,
      skull:[[-2.7,0,.8,1.1,1.1],[-2,0,.9,2.4,2.2],[-.5,0,.9,3.2,2.75],[.9,0,.6,3.2,2.65],[2.1,0,.05,2.5,2.2],[3,0,-.35,1.72,1.66],[4.1,0,-.55,1.42,1.36],[5.2,0,-.65,1.2,1.12],[5.9,0,-.7,.75,.72],[6.15,0,-.7,.3,.3]],len:6.1,noseZ:-.12,chin:1.02,
      face:(p,n)=>{return p[2]<(p[0]<.5?-.2:p[0]<2.8?-.2+(p[0]-.5)*.2:.28)?l:c},jaw:l,
      eye:[2.3,.86,.78,.76,{iris,rim:shade(d,.4),lid:shade(c,.9),slit:[.62,.7],up:.62,glint:.3}],brow:[2,2.05,.52],ear:[-.1,1.95,2.75,.14,2.7,1],earCol:c,earBack:d,earIn:blend(o.n,l,.55),
      legCol:(p,n)=>p[2]<3.1+rag(p)||n[0]<-.6&&p[2]<9?l:c,paw:l,tongue:1,
      tail:[[-7.7,14.7],[-9.8,17.2],[-9,19.6],[-6.8,19.8]],brush:[[-7.2,0,14.1,1.1,1.1,0],[-8.9,0,15.5,1.45,1.45,.45],[-9.95,0,17.5,1.65,1.65,1.1],[-9.1,0,19.5,1.6,1.6,1.9],[-7,0,20,1.4,1.4,2.7],[-5.7,0,18.9,1,1,3],[-5.5,0,17.9,.2,.2,3]],tailSeg:11,lie:[1.2,1.6,1.6,1.4,.3],tailCol:(p,n)=>{const x=-7.6-p[0],z=17.9-p[2],h=Math.hypot(x,z)||1;return(x*n[0]+z*n[2])/h>.25?l:c}})}
  if(o.flop){// hound: white with brown patches, a long muzzle, long hanging ears and a tail carried high
    const patch=p=>inBlob(p,DOG_SPOTS)?d:c;return canid(o,s,fine,{kind:'dog',hip:10.1,tall:1.04,mid:12.7,sit:8,w:.98,track:1.8,leg:.98,neck:[[6.3,0,14.4],[10.1,0,18.7]],body:stout(DOG_BODY,.98,1),coat:patch,
      nape:[[4.4,0,13.4,2.3,3,0],[6.8,0,15.2,2.15,2.5,.5],[8.7,0,17.2,2.05,2.1,1.2],[10,0,18.9,1.8,1.9,2]],napeCol:p=>p[0]>8.4+rag(p)||inBlob(p,DOG_SPOTS)?d:c,
      skull:[[-2.9,0,1,1,1],[-2.2,0,1.1,2.05,2],[-.7,0,1.15,2.7,2.55],[.9,0,.9,2.65,2.45],[2.1,0,.4,2.1,2.05],[3,0,-.15,1.62,1.7],[4.5,0,-.5,1.45,1.52],[6.1,0,-.62,1.42,1.42],[7.1,0,-.65,1.15,1.15],[7.55,0,-.65,.5,.5]],len:7.5,noseZ:-.05,chin:1.06,
      face:(p,n)=>p[0]>3.5+rag(p)*.6||ab(p[1])<.34+Math.max(0,p[0])*.12&&n[2]>.2?c:d,jaw:p=>p[0]>3.3?c:d,eye:[2.25,1.15,.74,.74,{iris,rim:shade(d,.45),lid:shade(d,.9),slit:[.56,.64],up:.58,glint:.28}],ear:[-.8,2.15,2.35,.1],earCol:shade(d,.9),
      legCol:p=>p[0]>0&&p[2]>7.6+rag(p)&&p[1]>0?d:c,paw:l,tongue:1,
      tail:[[-7.8,14.6],[-10.2,15.9],[-11.9,18],[-12.7,20.4]],brush:[[-7.3,0,14.2,1.05,1.05,0],[-9,0,15.1,.9,.9,.5],[-11,0,16.8,.76,.76,1.4],[-12.3,0,19,.62,.62,2.4],[-12.9,0,21.2,.46,.46,3],[-13,0,22.2,.12,.12,3]],lie:[.9,.85,.7,.5,.1],tailCol:(p,n,u)=>u<.42?d:c})}
  // black and tan: a lean dog with tall ears; tan on its brows, muzzle, chest and legs
  return canid(o,s,fine,{kind:'dog',hip:10.2,tall:1.05,mid:12.8,sit:8,w:.95,track:1.75,leg:.94,neck:[[6.3,0,14.5],[9.9,0,18.9]],body:stout(DOG_BODY,.95,.98),coat:(p,n)=>p[0]>6.4&&Math.hypot(ab(p[1])-1.2,(p[2]-12)*.8)<.86||p[0]<-7&&n[0]<-.35&&p[2]<13.4?l:n[2]>.95?d:c,
    nape:[[4.4,0,13.5,2.25,3,0],[6.7,0,15.3,2.1,2.5,.5],[8.5,0,17.3,2,2.1,1.2],[9.8,0,19.1,1.75,1.85,2]],napeCol:(p,n)=>n[2]<-.72&&p[0]>8?l:c,
    skull:[[-2.8,0,.9,1,1],[-2.1,0,1,2,1.95],[-.6,0,1,2.6,2.4],[.9,0,.75,2.5,2.3],[2.1,0,.25,1.95,1.92],[3.2,0,-.2,1.46,1.5],[4.8,0,-.48,1.24,1.26],[6.3,0,-.6,1.1,1.08],[7.1,0,-.65,.7,.7],[7.35,0,-.65,.3,.3]],len:7.3,noseZ:-.1,chin:.98,
    face:(p,n)=>{return p[0]>2.6&&p[2]<-.15+(p[0]-2.6)*.02||p[0]>-.4&&p[0]<2.6&&p[2]<-.55?l:c},jaw:l,
    eye:[2.25,.95,.7,.68,{iris,rim:shade(d,.6),lid:c,slit:[.54,.62],up:.6,glint:.28}],brow:[2.05,2,.42],ear:[-.35,1.6,2.55,.02,4.1,.92],earCol:c,earBack:d,earIn:blend(o.n,c,.45),
    legCol:(p,n)=>p[2]<(p[0]>0?6.1:5.2)+rag(p)?l:c,paw:l,tongue:1,
    tail:[[-7.8,14.6],[-10.4,13.6],[-13,12.8],[-15.2,12.8]],brush:[[-7.3,0,14.4,1.05,1.05,0],[-9.2,0,14,.95,.95,.5],[-11.6,0,13,.88,.88,1.4],[-14,0,12.6,.74,.74,2.4],[-16,0,12.9,.48,.48,3],[-16.8,0,13.1,.12,.12,3]],lie:[.9,.9,.8,.6,.1],tailCol:(p,n)=>n[2]<-.72?l:c})}

const FOX_BODY=[[-7.9,0,12,.8,1,0],[-7.3,0,11.9,1.85,2.15,0],[-5.7,0,11.6,2.6,2.9,0],[-3.3,0,11.9,2.6,2.75,.4],[-.8,0,11.8,2.65,2.85,.9],[1.9,0,11.4,2.8,3.25,1.4],[4.3,0,11.2,2.85,3.5,2],[6.2,0,11.6,2.5,3.2,2],[7.5,0,12.3,1.7,2.2,2],[8,0,12.7,.7,1,2]];
export function fox(o,s,fine){const c=o.c,d=o.d,l=o.l,snow=!!o.snow,w=snow?1.14:1;
  return canid(o,s,fine,{kind:'fox',hip:9.2,tall:snow?.92:1,mid:11.7,sit:8,w,track:1.6*w,leg:snow?1.12:.88,neck:[[6,0,13.2],[9,0,16.4]],body:stout(FOX_BODY,w,snow?1.08:1),coat:(p,n)=>n[2]<-.55||p[0]>6+rag(p)*.6&&n[2]<.3?l:snow&&n[2]>.55+rag(p)*.5?blend(c,d,.55):c,
    nape:[[4.2,0,12.2,2.3*w,3,0],[6.2,0,13.8,2.45*w,2.75,.5],[7.8,0,15.3,2.5*w,2.5,1.2],[9.1,0,16.7,2.15*w,2.15,2]],napeCol:(p,n)=>n[2]<.05+rag(p)*.2?l:c,
    // a broad head that runs out into a thin, pointed face
    skull:snow?[[-2.5,0,.7,1.1,1.1],[-1.9,0,.8,2.4,2.15],[-.5,0,.85,3.2,2.6],[.8,0,.55,3.1,2.5],[2,0,.05,2.25,2],[2.9,0,-.35,1.5,1.45],[4,0,-.6,1.14,1.1],[5.1,0,-.75,.86,.84],[5.7,0,-.8,.58,.58],[6,0,-.8,.25,.25]]
      :[[-2.5,0,.7,1,1],[-1.9,0,.8,2.2,2],[-.5,0,.85,3.1,2.5],[.8,0,.55,3,2.4],[2,0,.05,2.15,1.9],[2.9,0,-.35,1.4,1.38],[4.2,0,-.62,1.04,1.02],[5.6,0,-.82,.8,.78],[6.4,0,-.9,.56,.56],[6.75,0,-.9,.25,.25]],len:snow?5.9:6.65,noseZ:snow?-.4:-.5,chin:.74,tilt:.08,
    face:(p,n)=>{const y=ab(p[1]);return p[0]>1.6&&p[2]<-.28-(p[0]-1.6)*.06||p[0]<=1.6&&p[2]<.55-ab(p[0]-.6)*.35+y*.05&&y>1.2||p[2]<-.9?l:c},jaw:l,
    eye:[2.05,.72,.78,.64,{iris:o.e,rim:snow?0x2c2c34:shade(d,.6),lid:shade(c,.82),slit:[.26,.72],up:.5,glint:.26}],ear:[-.35,1.85,2.45,.04,snow?2.8:4,snow?.95:1.08],earCol:c,earBack:snow?d:shade(d,.8),earTip:.6,earIn:blend(l,o.n,.25),
    // the ruff on its cheeks
    more:(B,H)=>{for(const y of SIDES){B.tube(H,[[1.4,y*1.95,-.5,.2,.5],[.4,y*2.5,-.8,.36,.95],[-.8,y*2.95,-1.35,.3,.8],[-2.1,y*3.25,-2.15,.06,.08]],{chain:['head'],seg:8,k:6,n:2.1,col:l});B.tube(H,[[.6,y*2.4,.2,.22,.5],[-.7,y*2.98,-.2,.28,.58],[-2,y*3.3,-.8,.06,.08]],{chain:['head'],seg:7,k:5,n:2.1,col:snow?l:p=>p[2]>.05?c:l})}},
    legCol:(p,n)=>p[2]<(p[0]>0?6.4:5.6)+rag(p)*1.3?d:c,paw:d,
    tail:[[-7.3,12.5],[-10.4,10.9],[-13.6,9.7],[-16.6,9.4]],tailSeg:12,brush:stout([[-6.9,0,12.6,.95,.95,0],[-8.6,0,11.9,1.3,1.3,.4],[-10.8,0,10.8,2.05,2.05,1],[-13.4,0,9.9,2.6,2.6,1.8],[-15.8,0,9.5,2.5,2.5,2.5],[-17.8,0,9.6,1.7,1.7,3],[-19.2,0,9.8,.75,.75,3],[-19.9,0,9.9,.12,.12,3]],w),lie:[1,1.9*w,2.5*w,2.2*w,.3],tailCol:(p,n,u)=>u>.7+rag(p)*.05?l:u>.5&&!snow&&sin(p[0]*1.7+p[1]*2.4+p[2])>.72?blend(c,d,.5):c})}

/* ---- goats: a round barrel on thin legs, a narrow face with a beard, horns that sweep back. fleece: long hair; stripe: pale lines down the face ---- */
const GOAT_HORNS=[[[-.4,.85,1.8,.85,.75],[-.6,1,3.5,.82,.72],[-1.3,1.25,5.2,.72,.62],[-2.7,1.6,6.7,.58,.5],[-4.5,2.05,7.3,.42,.36],[-6,2.5,7,.24,.2],[-6.9,2.8,6.4,.06,.06]],
  [[-.4,1,1.8,1.15,1],[-.7,1.2,4.1,1.15,1],[-1.9,1.7,6.6,1.06,.9],[-4.2,2.4,8.5,.94,.8],[-7,3.3,8.8,.76,.66],[-9.3,4.3,7.3,.56,.48],[-10.1,5.1,5.1,.36,.3],[-9.7,5.7,3.4,.08,.08]]];
export function goat(o,s,fine){const B=sculpt(fine),q=quadSpaces(s,11,o.fleece?6.9:8.6,[6.6,0,16.6],[10.2,0,21.6],[-7.9,0,17.2]),{T}=q,c=o.c,d=o.d,l=o.l,h=o.h,hd=q.headAt,b=B.bone,fleece=!!o.fleece,stripe=!!o.stripe,big=!!o.big;
  b('trunk',null,T.at(0,0,13.8));b('hips','trunk',T.at(-5.2,0,13.8));b('chest','trunk',T.at(4.8,0,13.8));b('neck','chest',T.at(6.6,0,16.6));b('head','neck',hd);
  const H=space([0,0,0],hd,s.head,s.head,.42),E=SIDES.map(y=>H.at(-1,y*1.9,1.7));b('jaw','head',H.at(1.4,0,-1.5));b('el','head',E[0]);b('er','head',E[1]);b('tail','hips',q.tail.at(-7.9,0,17.2));b('tip','tail',q.tail.at(-9.3,0,18.3));
  const line=(p,n)=>n[2]>.72+rag(p)*.2&&ab(p[1])<1.25,coat=stripe?(p,n)=>line(p,n)?d:n[2]<-.72?l:c:(p,n)=>n[2]>.86?blend(c,d,.45):c;
  B.tube(T,[[-8.2,0,15.5,.9,1.2,0],[-7.5,0,15.1,2.5,2.9,0],[-5.8,0,14.6,3.3,3.7,0],[-3,0,13.8,3.8,4.25,.45],[0,0,13.4,4,4.5,.95],[3,0,13.6,3.75,4.3,1.5],[5.6,0,14.2,3.15,3.9,2],[7.3,0,14.9,2.15,2.9,2],[8,0,15.4,.95,1.4,2]],{chain:['hips','trunk','chest'],seg:18,k:20,ax:[1,0,0],n:2.5,egg:-.05,col:coat});
  B.tube(q.neck,[[4.4,0,14.4,2.7,3.7,0],[6.6,0,16.4,2.4,3.05,.4],[8.2,0,18.6,2.05,2.5,1],[9.4,0,20.6,1.8,2.05,1.6],[10.3,0,22,1.5,1.6,2]],{chain:['chest','neck','head'],seg:13,k:8,n:2.4,open:1,col:stripe?(p,n)=>n[0]<-.72&&ab(p[1])<.9?d:c:c});
  const skull=[[-2.5,0,.8,.9,1],[-1.8,0,.85,1.8,1.9],[-.4,0,.8,2.2,2.3],[1.1,0,.45,2.1,2.2],[2.7,0,0,1.7,1.85],[4.4,0,-.35,1.38,1.5],[6,0,-.6,1.32,1.36],[7.2,0,-.75,1.18,1.16],[7.9,0,-.8,.72,.76],[8.15,0,-.8,.3,.3]];
  B.tube(H,skull,{chain:['head'],seg:18,k:17,n:2.5,col:stripe?(p,n)=>p[0]>6.1||p[2]<-1.3||p[0]>-.2&&ab(ab(p[1])-(1.45-p[0]*.09))<.36&&n[2]>.05?l:p[0]>.4&&ab(p[1])<.9?d:c:(p,n)=>p[0]>6.8?blend(l,PINK,.35):c});
  B.tube(H,[[.8,0,-1.5,1,.7],[3,0,-2,1.1,.75],[5.4,0,-2.1,1.02,.62],[6.9,0,-2,.75,.45],[7.45,0,-1.9,.25,.2]],{chain:['jaw'],seg:10,k:6,n:2.6,col:stripe?l:c});
  const nose=stripe?shade(d,.8):blend(l,PINK,.7);B.ball(H,'head',7.95,0,-.45,.36,.78,.46,nose,9,2.6);for(const y of SIDES)B.ball(H,'head',8.2,y*.42,-.38,.16,.2,.15,0x2a1c1a,5);
  // the beard, on the jaw, so it wags when it chews
  B.tube(H,[[6.5,0,-2.2,.5,.6],[6.1,0,-3.5,.66,.66],[5.6,0,-5,.54,.5],[5.1,0,-6.4,.27,.24],[4.9,0,-7.1,.06,.06]],{chain:['jaw'],seg:7,k:7,n:2,col:stripe?d:blend(c,d,.4)});
  // eyes with the long level pupil of a goat
  eyes(B,H,skin(skull,1.55,1.05,2.5),.66,.6,{iris:o.e,rim:stripe?shade(d,.6):0x4a3c34,lid:stripe?c:shade(c,.88),slit:[.62,.26],up:.56,glint:.24});
  // horns with rings
  const hr=s.horns;for(const y of SIDES){const h0=H.at(-.4,y*.85,2),HS=space([-.4,y*.85,2],h0,s.head*hr,s.head*Math.sqrt(hr),.42);B.tube(HS,GOAT_HORNS[big?1:0].map(r=>[r[0],y*r[1],...r.slice(2)]),{chain:['head'],seg:9,k:big?22:17,n:2.2,side:[1,0,0],col:(p,n,u)=>u>.88?shade(h,.62):fr(u*(big?8:6))<.36?shade(h,.76):h})}
  SIDES.forEach((y,i)=>{const S=space([0,0,0],E[i],s.head*s.ears,undefined,.3);B.tube(S,[[0,-y*.3,0,.5,.45],[0,y*1.2,.05,.98,.48],[-.05,y*3,-.2,1.2,.42],[-.1,y*4.6,-.75,.86,.32],[-.1,y*5.7,-1.25,.14,.12]],{chain:[i?'er':'el'],seg:9,k:8,n:2.1,side:[0,0,1],col:(p,e,u)=>e[0]>.42&&u>.14&&u<.88?blend(PINK,stripe?d:l,.35):stripe?(u>.55?l:c):c})});
  const L=[],leg=o.big?p=>p[2]<5.2+rag(p)?l:c:stripe?p=>p[2]<7.4+rag(p)*1.3?d:c:c;
  for(const [n,y] of [['fl',1],['fr',-1]]){const Y=y*2.45,G=legBones(B,q,'chest',n,Y,[['',5.6,11],['2',5.9,6],['3',5.7,2.1]]),ch=G.names;L.push(Object.assign(G,{front:1}));
    B.tube(G.sp,[[5.2,Y*.76,14.8,1.2,2.7,0],[5.4,Y,12,1.45,2.35,0],[5.6,Y,9.4,1.18,1.65,0],[5.8,Y,7.4,.96,1.14,.2],[5.95,Y,6,1.02,1.14,.5],[5.88,Y,4.8,.78,.82,.85],[5.7,Y,3.3,.68,.72,1],[5.66,Y,2.4,.86,.92,1.4],[5.82,Y,1.5,.9,1,2]],{chain:ch,seg:9,k:13,n:2.4,col:leg});
    for(const t of SIDES)B.tube(G.sp,[[5.76,Y+t*.45,1.75,.42,.82,2],[5.92,Y+t*.49,.85,.48,1.02,2],[6.05,Y+t*.52,.02,.53,1.2,2]],{chain:ch,seg:7,k:3,n:2.8,ax:[0,0,-1],col:HOOF})}
  for(const [n,y] of [['bl',1],['br',-1]]){const Y=y*2.55,G=legBones(B,q,'hips',n,Y,[['',-6,12.6],['1',-4.7,9.2],['2',-7.7,6.2],['3',-7.2,2.1]]),ch=G.names;L.push(G);
    B.tube(G.sp,[[-6.3,Y*.76,15.8,1.35,2.8,0],[-6,Y,13,1.75,3,.15],[-5.4,Y,10.6,1.68,2.5,.6],[-5.9,Y,8.7,1.28,1.7,1],[-7.1,Y,7.1,1,1.25,1.5],[-7.7,Y,6.05,.92,1.1,1.85],[-7.55,Y,4.7,.72,.76,2],[-7.28,Y,3.1,.68,.72,2],[-7.2,Y,2.35,.86,.9,2.45],[-7.05,Y,1.5,.9,.98,3]],{chain:ch,seg:9,k:14,n:2.4,col:leg});
    for(const t of SIDES)B.tube(G.sp,[[-7.1,Y+t*.45,1.75,.42,.8,3],[-6.94,Y+t*.49,.85,.48,1,3],[-6.82,Y+t*.52,.02,.53,1.18,3]],{chain:ch,seg:7,k:3,n:2.8,ax:[0,0,-1],col:HOOF})}
  B.tube(q.tail,[[-7.3,0,16.8,.9,.9,0],[-8.6,0,17.7,.98,.72,.5],[-9.8,0,18.8,.86,.52,1],[-10.7,0,19.8,.14,.12,1]],{chain:['tail','tip'],seg:8,k:7,n:2.2,col:(p,n)=>n[0]>.1?l:stripe?d:c});
  if(fleece){// long hair: a skirt of locks along each side and down the neck
    const lock=(sp,bone,x,y,z,len,w,out,cc)=>B.tube(sp,[[x,y,z,.45,w*.8],[x-.1,y+out*.5,z-len*.35,.5,w],[x-.2,y+out*.45,z-len*.72,.36,w*.75],[x,y+out*.1,z-len,.08,w*.14]],{chain:[bone],seg:6,k:4,n:2.2,col:cc}),tone=i=>[c,blend(c,d,.35),shade(c,.95),blend(c,d,.6)][((i%4)+4)%4];
    for(const y of SIDES){for(let i=0;i<8;i++){const x=-6.8+i*1.75;lock(T,x<-2.4?'hips':x<2.4?'trunk':'chest',x,y*(3.5-ab(x)*.09),12.2+ab(x)*.09,5.2-(i%2)*.9,1.1,y*.3,tone(i+(y>0?2:0)))}for(let i=0;i<3;i++)lock(q.neck,'neck',7+i*1.05,y*1.5,16.4+i*1.7,3.8,.9,y*.3,tone(i*3+1))}
    for(let i=0;i<3;i++)lock(q.neck,'chest',7+i*.8,0,14.2+i*1.7,4,.95,0,tone(i+1))}
  return{B,legs:L,kind:'goat',fold:1,hip:11*s.legs,head:hd,foot:1.3,wide:3.9*s.body,reach:26*s.body}}

/* ---- rabbits: a round back over big folded hind legs, long hind feet flat on the ground, a nose that never rests. flop: a lop, with hanging ears ---- */
export function rabbit(o,s,fine){const B=sculpt(fine),q=quadSpaces(s,6.2,1.8,[4.5,0,7.4],[6,0,9.5],[-6,0,4.9]),{T}=q,c=o.c,d=o.d,l=o.l,hd=q.headAt,b=B.bone,lop=!!o.flop,pink=o.n,hs=s.head;
  b('trunk',null,T.at(0,0,6));b('hips','trunk',T.at(-3,0,5.6));b('chest','trunk',T.at(2.8,0,5.8));b('neck','chest',T.at(4.5,0,7.4));b('head','neck',hd);
  const H=space([0,0,0],hd,hs,hs,.1),E=SIDES.map(y=>lop?H.at(-1,y*1.5,2.5):H.at(-1.1,y*1,2.6));b('jaw','head',H.at(1.2,0,-1.2));b('nose','head',H.at(3.7,0,-.3));b('el','head',E[0]);b('er','head',E[1]);b('tail','hips',q.tail.at(-6,0,4.9));
  // flecked fur: the back is darker than the flanks
  const coat=(p,n)=>n[2]<-.5||p[0]>4.6&&n[2]<-.05?l:n[2]>.6+rag(p)*.08?blend(c,d,.5):c;
  B.tube(T,[[-6.4,0,4.7,.9,1.1,0],[-5.7,0,4.9,2.6,2.7,0],[-4.2,0,5.6,3.6,3.8,0],[-2.2,0,6.3,3.85,4.35,.4],[-.2,0,6.4,3.55,4.15,.9],[1.9,0,6,3,3.45,1.5],[3.6,0,5.9,2.55,2.95,2],[4.9,0,6.3,1.95,2.3,2],[5.6,0,6.7,.8,1,2]],{chain:['hips','trunk','chest'],seg:18,k:18,ax:[1,0,0],n:2.2,egg:-.06,col:coat});
  B.tube(q.neck,[[3,0,6.3,2.2,2.5,0],[4.5,0,7.6,2.15,2.25,.6],[5.6,0,8.9,2,2,1.3],[6.4,0,10,1.65,1.65,2]],{chain:['chest','neck','head'],seg:12,k:6,n:2.2,open:1,col:(p,n)=>n[2]<-.1?l:c});
  const skull=[[-2.6,0,.6,.9,1],[-1.9,0,.7,2,2],[-.5,0,.75,2.65,2.55],[1,0,.5,2.6,2.45],[2.3,0,.1,2.1,2.05],[3.4,0,-.25,1.52,1.48],[4.1,0,-.4,.98,.96],[4.4,0,-.42,.4,.4]];
  B.tube(H,skull,{chain:['head'],seg:20,k:16,n:2.2,col:(p,n)=>p[2]<-.75+(p[0]>2?.25:0)||p[0]>3.3&&p[2]<.35?l:n[2]>.86&&p[0]<1.4?blend(c,d,.5):c});
  for(const y of SIDES){B.ball(H,'nose',3.55,y*.66,-.72,.86,.82,.66,l,9);if(fine===1)for(let i=0;i<2;i++)B.block(H,'head',3.5,y*2.2,-.62-i*.4,.05,1.9,.05,blend(l,0x8a8480,.25),y*.3,0)}
  B.tube(H,[[.8,0,-1.35,1.1,.55],[2.4,0,-1.6,1,.5],[3.4,0,-1.5,.5,.32]],{chain:['jaw'],seg:9,k:4,n:2.2,col:l});B.block(H,'nose',3.95,0,-1.28,.16,.52,.5,0xfffaf0);
  B.ball(H,'nose',4.32,0,-.18,.3,.46,.3,pink,8);
  eyes(B,H,skin(skull,1.35,.98,2.2),.78,.84,{iris:o.e,rim:blend(shade(d,.55),0x201814,.4),lid:shade(c,.9),slit:[.66,.7],up:.66,glint:.36});
  SIDES.forEach((y,i)=>{const n=i?'er':'el',S=space([0,0,0],E[i],hs*s.ears);
    if(lop)B.tube(S,[[0,-y*.5,.1,.9,.6],[0,y*.55,.35,1.25,.66],[.1,y*1.45,-.6,1.55,.56],[.3,y*1.75,-2.7,1.65,.5],[.45,y*1.65,-4.6,1.3,.42],[.5,y*1.45,-5.7,.3,.2]],{chain:[n],seg:10,k:10,n:2.2,side:[1,0,0],col:(p,e,u)=>e[1]*y<-.5&&u>.3&&u<.9?blend(pink,c,.3):u>.7?d:c});
    else B.tube(S,[[.1,0,-.7,.7,.55],[-.1,y*.1,.8,1.02,.58],[-.55,y*.35,3,1.4,.5],[-1.1,y*.65,5.6,1.2,.42],[-1.55,y*.85,7.7,.62,.28],[-1.75,y*.92,8.6,.1,.08]],{chain:[n],seg:11,k:11,n:2.1,side:[-.42*y,.9,0],col:(p,e,u)=>e[0]*.9+e[1]*y*.42>.42&&u>.12&&u<.86?blend(pink,l,.25):u>.8?d:c})});
  const L=[];
  for(const [n,y] of [['fl',1],['fr',-1]]){const Y=y*1.35,G=legBones(B,q,'chest',n,Y,[['',3.5,5.2],['2',3.2,2.8],['3',3.8,.95]]),ch=G.names;L.push(Object.assign(G,{front:1}));
    B.tube(G.sp,[[3.1,Y*.8,6.4,1.1,1.8,0],[3.4,Y,4.8,1.05,1.4,0],[3.3,Y,3.4,.84,.98,.2],[3.2,Y,2.6,.72,.8,.6],[3.5,Y,1.6,.68,.72,1.2],[3.8,Y,.85,.72,.68,2]],{chain:ch,seg:9,k:8,n:2.1,col:p=>p[2]<1.7?l:c});
    B.tube(G.sp,[[3.2,Y,.5,.5,.4,2],[4,Y,.58,.78,.56,2],[4.8,Y,.52,.72,.48,2],[5.25,Y,.42,.4,.3,2]],{chain:ch,seg:8,k:5,n:2.3,ax:[1,0,0],col:l})}
  for(const [n,y] of [['bl',1],['br',-1]]){const Y=y*2.35,G=legBones(B,q,'hips',n,Y,[['',-3.2,5.4],['1',-.6,3.4],['2',-4.7,1.3],['3',-1.1,.62]]),ch=G.names;L.push(Object.assign(G,{flat:-.03}));
    // the haunch, the shank tucked under it, and the long foot
    B.tube(G.sp,[[-5,Y*.72,6.2,.7,1.2,0],[-4,Y*.92,5.8,1.5,2.6,0],[-2.6,Y*1.04,4.9,1.72,3,0],[-1.3,Y*1.06,4,1.45,2.3,.3],[-.4,Y*1.02,3.3,.9,1.3,.7],[-.1,Y,3.05,.3,.45,1]],{chain:ch,seg:12,k:10,n:2.1,col:(p,e)=>e[2]>.7?blend(c,d,.5):c});
    B.tube(G.sp,[[-.7,Y,3.4,1,1.1,1],[-2.2,Y,2.6,.98,1.12,1.2],[-3.7,Y,1.8,.8,.9,1.6],[-4.7,Y,1.25,.72,.74,2]],{chain:ch,seg:8,k:6,n:2.1,col:c});
    B.tube(G.sp,[[-5.2,Y,.8,.5,.55,2],[-4.2,Y,.78,.82,.72,2],[-2.4,Y,.68,.88,.62,2.3],[-1,Y,.62,1,.6,3],[.2,Y,.56,.94,.5,3],[.85,Y,.45,.5,.32,3]],{chain:ch,seg:9,k:9,n:2.3,ax:[1,0,0],col:(p,e)=>e[2]>.45&&p[0]<-1.2?c:l})}
  B.ball(q.tail,'tail',-6.7,0,5.3,1.45,1.6,1.55,0xffffff,10);
  return{B,legs:L,kind:'rabbit',fold:-1,hip:6.2*s.legs,head:hd,foot:2.1,wide:3.4*s.body,reach:18*s.body,tall:[1.2*s.body,-1.4*s.body,1.5*s.body,2.2*s.legs],flop:lop}}
export const LAND={dog,fox,goat,rabbit};
