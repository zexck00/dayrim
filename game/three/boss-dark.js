/* The bosses of Stages 6 to 10 modelled anew after the owner's card (ASSETS/MONSTERS.jpeg) and the plan's table (Z-313): Flesh Amalgam, Rusted Ghoul, Cyber Dread,
   Void Weaver and the Nameless King. The tools are in boss-tools.js; what each does, and when, comes from the rules as before (poseBoss in bosses.js). */
import {Vector3} from '../vendor/three.module.js';
import {space} from './beasts.js';
import {LITE} from './joined.js';
import {TAU,VU,clamp,lerp,fr,rnd,S,onBones,horn,eyeball,rope,ropeSkin,bend,homes,show,stepLegs,reach,orient,place,where,inner,aboveGround} from './boss-tools.js';

const PI=Math.PI,sin=Math.sin,cos=Math.cos,ab=Math.abs,VA=new Vector3(),VB=new Vector3(),VC=new Vector3(),VG=new Vector3();
const mott=(p,k=.3)=>sin(p[1]*k+sin(p[2]*k*.7)*1.6)+sin(p[2]*k*1.15+sin(p[0]*k*.8)*1.9);
/* a screaming mouth in the drawing sp, its middle at x y z: w half as wide, up and dn how far it reaches; the lower lip hangs on the joint j, the skin between stretches */
const maw=(B,sp,b,j,x,y,z,w,up,dn,o)=>{const L=(r,q)=>B.tube(sp,r,q),n=o.n||7,edge=(a,k=1)=>[x-.09*w*(cos(a)*k)**2*2.2,y+cos(a)*w*k,z+(sin(a)>0?up:dn)*sin(a)*k];
  B.light(.05);L([[x-w*.34,y,z+up*.9,w*.62,w*.3,0],[x-w*.26,y,z+up*.2,w*.96,w*.36,.4],[x-w*.26,y,z-dn*.4,w*.9,w*.36,.7],[x-w*.34,y,z-dn*.94,w*.56,w*.3,1]],{chain:[b,j],seg:14,k:9,ax:[0,0,-1],n:2,col:o.deep});
  B.light(.42);for(const [h,c] of [[1,b],[-1,j]])L(Array.from({length:9},(_,i)=>{const a=h*(.02+i/8*(PI-.04));return[...edge(a),w*.15,w*.13]}),{chain:[c],seg:8,k:17,n:2,side:[1,0,0],col:(p,q)=>{const a=Math.atan2(p[2]-z,p[1]-y);return q[1]*cos(a)+q[2]*sin(a)<-.1?o.gum:o.lip}});
  B.light(.55);for(let i=0;i<n;i++)for(const h of [1,-1]){const a=h*(.42+(i+.2*rnd(i+w))/(n-1)*(PI-.84)),p=edge(a,.95),t=edge(a,.95-(.34+.3*rnd(i*3+h+y))*(o.long||1)*.8);horn(B,h>0?b:j,[p,[(p[0]+t[0])/2+w*.05,(p[1]+t[1])/2,(p[2]+t[2])/2],t],w*.085*(o.fat||1),o.tooth,{sp,seg:5,k:4,side:[1,0,0],fat:2})}B.light()};
/* a thread of slime, blood or oil with its drop */
const drip=(B,b,p,L,c,k=1,sp)=>horn(B,b,[p,[p[0]+.1,p[1],p[2]-L*.7],[p[0]+.1,p[1],p[2]-L],[p[0]+.1,p[1],p[2]-L-2*k]],1,c,{w:[.5*k,.26*k,.85*k,.05],seg:6,k:9,sp});
/* rough stitches along points, with n cross threads */
const stitch=(B,b,pts,n,c,skin,w=.8)=>{B.light(.25);B.tube(S,pts.map(p=>[...p,w*.9,w*.6]),{chain:[b],seg:6,k:pts.length*4,n:2,col:skin});const m=pts.length-1;for(let i=0;i<n;i++){const u=(i+.5)/n*m,k=Math.min(m-1,Math.floor(u)),f=u-k,p=[0,1,2].map(a=>lerp(pts[k][a],pts[k+1][a],f)),d=[0,1,2].map(a=>pts[k+1][a]-pts[k][a]),l=Math.hypot(...d),q=[0,-d[2]/l,d[1]/l],h=w*2.6*(1+.4*sin(i*2.1));B.tube(S,[[p[0]-.6,p[1]-q[1]*h,p[2]-q[2]*h,w*.34,w*.34],[p[0]+w*.8,p[1],p[2],w*.4,w*.4],[p[0]-.6,p[1]+q[1]*h,p[2]+q[2]*h,w*.34,w*.34]],{chain:[b],seg:5,k:5,n:2,side:[1,0,0],col:c})}B.light()};

/* ---------- 6. Flesh Amalgam: people sewn into one. Its heads scream in turn, a mouth has torn open in its belly, and when it splits each half shows the
   meat it was torn from ---------- */
const FA={deep:0x1a060a,dk:0x54343a,skin:0x8a645e,mid:0xa67e74,light:0xc49e90,pale:0xd8b8a6,red:0x7c1420,red2:0xa42430,meat:0xc04048,slime:0x90dc3c,slime2:0x5c9c28,vein:0x6c3c50,claw:0xd8c4a8,thread:0x2a1a1c,tooth:0xeadcb4,bone:0xe4d6b4};
/* where slime drips from: the three mouths and the belly's */
const FA_DRIP=[[26,28,104],[30,-16,92],[36,12,76],[32,-3,58],[20,40,70],[18,-44,66]];
/* its heads: joint, how large, how it leans (x, y, z), which eyes it has left */
const FA_HD=[{n:'A',c:[7,27,120],k:1.02,r:[.3,-.3,.34],e:'stare'},{n:'B',c:[10,-18,112],k:1.16,r:[-.2,.02,-.26],e:'green'},{n:'C',c:[22,12,92],k:.84,r:[.1,.16,.12],e:'one'}];
export function flesh(M){const {motes}=M.J,I=M.inner,few=LITE.now;M.H=128;M.stride=58;M.lite=.36;
  const A1=34,A2=38,SH=[-4,38,94],TD=[];for(let i=0;i<6;i++)TD.push({p:[-19+ab(i-2.5)*2,(i-2.5)*11,92+rnd(i)*8],ph:rnd(i+50)*TAU,L:5.4+rnd(i+3)*2});const TN=few?4:5;
  const LEGS=[1,-1].map(s=>({x:-2,y:s*20,z:46,yaw:s*.75,l1:26,l2:27,D:16,ph:s>0?0:PI,lift:s>0?9:4,swing:s>0?11:7,fwd:true,s,n:s>0?'l':'r'}));
  const joints=B=>{const b=B.bone;b('hips',null,[-2,0,46]);b('tor',null,[-2,0,50]);b('cj','tor',[12,-3,62]);for(const h of FA_HD){b('h'+h.n,'tor',[h.c[0]-4,h.c[1],h.c[2]-6]);b('j'+h.n,'h'+h.n,[h.c[0]-1,h.c[1],h.c[2]-3*h.k])}
    b('tearL','tor',[-2,30,80]);b('tearR','tor',[-2,-30,80]);b('seam','tor',[0,0,76]);for(const [n,s] of [['L',1],['R',-1]]){const y=s*SH[1];b('sh'+n,'tor',[SH[0],y,SH[2]]);b('el'+n,'sh'+n,[SH[0]+A1,y,SH[2]]);b('hd'+n,'el'+n,[SH[0]+A1+A2,y,SH[2]]);b('fg'+n,'hd'+n,[SH[0]+A1+A2+8,y,SH[2]])}
    TD.forEach((T,i)=>rope(B,'t'+i+'_','tor',T.p,TN,T.L));for(const o of LEGS){b('hip'+o.n,null,[o.x,o.y,o.z]);b('th'+o.n,'hip'+o.n,[o.x,o.y,o.z]);b('kn'+o.n,'th'+o.n,[o.x+o.l1,o.y,o.z])}};
  const skin=(p,n)=>{const w=mott(p,.34),v=fr(p[2]*.045+sin(p[1]*.16+p[0]*.2)*.32);return v<.045?FA.vein:w>1.5?FA.pale:w<-1.45?FA.dk:n[2]<-.5?FA.dk:n[2]>.5?FA.light:n[2]<-.1?FA.skin:FA.mid};
  const slab=(B,b,p,r,q)=>{B.light(.9);B.ball(S,b,...p,r[0],r[1],r[2],q%2?FA.slime2:FA.slime,8);B.light()};
  const body=B=>{
    B.light(.3);B.tube(S,[[-2,0,33,13,10],[-2,0,38,20,14],[-2,0,45,23,16],[-2,0,52,22,16]],{chain:['hips'],seg:26,k:11,ax:[0,0,1],n:2.3,col:skin});
    // the hunched trunk, creased and sewn
    B.tube(S,[[-2,0,46,20,15],[-1,0,52,22.6,18],[1,0,60,25.6,20],[1,0,69,29.4,21.6],[0,0,78,34,22.4],[-3,0,87,37.4,21.6],[-6,0,95,36,19.6],[-8,0,102,28,16],[-9,0,107,15,10]],{chain:['tor'],seg:44,k:44,ax:[0,0,1],n:2.35,wav:(u,a)=>1+.02*sin(a*7+u*13)+.016*sin(a*4-u*21),col:skin});
    if(!few)for(let i=0;i<6;i++){const z=54+i*5.6,x=21.4-ab(i-3)*.7;B.tube(S,[[x-7,-19-i,z+3,.6,.6],[x-.6,-9,z+sin(i)*1.4,1.4,1.1],[x+.2,2,z-1+cos(i*2),1.5,1.2],[x-2,13,z+1.6,1.2,1],[x-8,21+i,z+4,.5,.5]],{chain:['tor'],seg:7,k:15,n:2,side:[0,0,1],col:(p,n)=>n[2]<-.3?FA.dk:FA.light})}
    B.light(.32);for(const [x,y,z,a,b,c] of [[12,17,88,8,13,8],[13,-17,86,8,13,9],[-5,37,95,12,13,12],[-5,-37,95,12,13,12],[10,1,96,8,9,7]])B.ball(S,'tor',x,y,z,a,b,c,skin,18,2.2);
    // the wounds of the belly mouth, and what runs from it
    maw(B,S,'tor','cj',22.6,-3,63,13.4,8.4,8.6,{deep:FA.deep,gum:FA.meat,lip:FA.red2,tooth:FA.tooth,n:9,long:1.25,fat:1.05});B.light(.4);for(let i=0;i<13;i++){const a=i/13*TAU;B.ball(S,sin(a)<-.1?'cj':'tor',19.6-ab(cos(a))*3,-3+cos(a)*16,63+sin(a)*11,2.2,2.6+rnd(i)*1.6,2.2+rnd(i+4),i%2?FA.red:FA.red2,8)}
    B.light(.5);for(let i=0;i<7;i++)drip(B,'cj',[22.6-ab(i-3)*.9,-3+(i-3)*3.4,55.4+ab(i-3)*1.3],5+rnd(i+9)*12,i%3===1?FA.slime:FA.red2,.9);
    // seams: people were sewn together here
    stitch(B,'tor',[[16,24,97],[19.4,14,88],[21.6,3,82],[22,-9,78],[19,-21,74],[10,-30,70]],few?8:15,FA.thread,FA.red);stitch(B,'tor',[[18.6,18,70],[20.4,13,60],[18.6,10,50]],few?4:8,FA.thread,FA.red);stitch(B,'tor',[[-24,-3,60],[-25.6,1,74],[-25,-2,88],[-22,2,98]],few?5:10,FA.thread,FA.red);
    B.light(.46);for(const [x,y,z,r] of [[18,-24,90,2.4],[11,29,82,2.2],[21,8,74,1.8],[-22,14,82,2.6]]){B.ball(S,'tor',x,y,z,r*.7,r*1.6,r*1.2,FA.meat,9)}
    // three heads that were three people
    for(const h of FA_HD){const [x,y,z]=h.c,k=h.k,H=space([0,0,0],[x,y,z],k),b='h'+h.n,j='j'+h.n,T=(r,o)=>B.tube(H,r,{chain:[b],...o});B.light(.32);
      B.tube(S,[[lerp(-4,x,.16),y*.82,lerp(94,z,.12),9*k,8.4*k,0],[lerp(-4,x,.5),y*.93,lerp(96,z,.44),6.6*k,6.2*k,.4],[x-3.4*k,y,z-7*k,5.8*k,5.6*k,1]],{chain:['tor',b],seg:14,k:9,n:2.1,col:(p,n)=>fr(Math.atan2(p[1]-y,p[0]-x+4)*1.4)<.2?FA.dk:skin(p,n)});stitch(B,b,Array.from({length:7},(_,i)=>{const a=-1.5+i*.5;return[x-3.4*k+cos(a)*6*k,y+sin(a)*6.1*k,z-7.4*k]}),few?4:8,FA.thread,FA.red,.6);
      const E=[[3.7,3.4],[-3.7,3.2]],sock=p=>{for(const [ey,ez] of E){const u=p[1]-ey,v=p[2]-ez+(ab(p[1])-3.7)*.2;if(p[0]>2.4&&u*u/6+v*v/6.4<1)return true}return false},nose=p=>p[0]>5&&ab(p[1])<1.1-(p[2]+1.9)*.3&&p[2]>-2.6&&p[2]<1.2,hs=(p,n)=>skin([p[0]*k+x,p[1]*k+y,p[2]*k+z],n);
      T([[-.6,0,-6.4,5.4,5.8],[-.2,0,-4,6.9,7.3],[0,0,0,7.6,8],[-.4,0,4,8.1,8.4],[-.9,0,8,7.8,8],[-1.4,0,11,5.8,6.2],[-1.6,0,12.8,2.2,2.4]],{seg:30,k:26,ax:[0,0,1],n:2.1,egg:.05,col:(p,n)=>sock(p)||nose(p)?FA.deep:n[2]<-.75?FA.red:hs(p,n)});
      B.light(.34);for(const s of [1,-1]){T([[7.4,s*.9,5.8,.8,.7],[7.5,s*3.4,7.4-(s>0?.8:0),1.35,1],[5.6,s*6.6,5.4,.9,.8]],{seg:7,k:8,n:2,side:[0,0,1],col:FA.light});T([[7.5,s*2,-.6,.6,.6],[6.8,s*5.2,0,1.3,1],[3.4,s*7.6,1.6,.6,.6]],{seg:7,k:8,n:2,side:[0,0,1],col:FA.light});T([[-1,s*7.4,.4,1,1.5],[-1.4,s*8.8,1.8,.9,1.9],[-1.6,s*8,3.6,.4,.7]],{seg:7,k:6,n:2,side:[1,0,0],col:FA.skin})}
      const eye=(s,o)=>{const p=[x+5.3*k,y+s*3.7*k,z+3.3*k];eyeball(B,b,p,2.1*k,[1,s*.14,.04],{seg:12,plain:1,...o})};if(h.e==='stare'){eye(1,{iris:0x3a2a20,rim:0x1a100c,pupil:0x000000,big:.9});eye(-1,{iris:0x3a2a20,rim:0x1a100c,pupil:0x000000,big:.88})}else if(h.e==='green'){B.light(1,1);for(const s of [1,-1])B.ball(H,b,6.1,s*3.6,3.2,1,1.6,1.6,(p,n)=>n[0]>.93?0xf4ffd0:0x6cf03c,9)}else eye(-1,{iris:0x8a1c1c,rim:0x3a0808,pupil:0x100000,big:.84});
      // thin hair, a crack in the skull, and the scream
      B.light(.3);for(let i=0;i<(few?3:7);i++){const a=(i-3)*.5;horn(B,b,[[-1+cos(a*2),sin(a)*6.4,11],[-5,sin(a)*9,9.4],[-8.4,sin(a)*10.4,2-rnd(i)*4]],.5,FA.thread,{sp:H,seg:5,k:7})}if(h.n==='B'){B.light(.4);B.tube(H,[[5.4,-5.8,8.4,.9,.8],[2,-5,11.4,1.3,1],[-2.4,-2.4,12.8,.9,.8]],{chain:[b],seg:7,k:8,n:2,col:FA.meat})}
      const O={deep:FA.deep,gum:FA.meat,lip:FA.skin,tooth:FA.tooth,n:6,long:.95};maw(B,H,b,j,7.1,0,-6.4,4.3,3.4,5.4,O);
      T([[-1,6.8,-3,1.6,1.7],[2,6.2,-9,1.7,1.9],[5.6,3.2,-13,1.8,2],[6.6,0,-13.8,2,2.2],[5.6,-3.2,-13,1.8,2],[2,-6.2,-9,1.7,1.9],[-1,-6.8,-3,1.6,1.7]],{chain:[j],seg:10,k:20,n:2.2,side:[0,0,1],col:hs});for(const s of [1,-1])T([[4,s*6.2,-2,1.4,1.2,0],[5,s*5.6,-6.6,1.1,1,.45],[4.4,s*4.8,-11.6,1.5,1.3,1]],{chain:[b,j],seg:8,k:9,n:2,side:[0,1,0],col:(p,n)=>n[1]*s<-.3?FA.meat:hs(p,n)});
      if(h.n!=='C'){B.light(.9);for(const [q,L] of [[-1.6,9],[1.2,5],[2.8,12]])drip(B,j,[7.4,q,-11.4],L,FA.slime,.8,H)}}
    // what grows out of its back
    TD.forEach((T,i)=>{B.light(.34);ropeSkin(B,Array.from({length:TN},(_,k)=>'t'+i+'_'+k),T.p,T.L,u=>3.4*(1.1-u),(p,n,u)=>fr(u*6)<.2?FA.red2:n[2]>.3?FA.vein:FA.red,{seg:7,k:TN*2+2})});
    // the meat it was torn from, and the scar it leaves when it grows together again
    for(const [n,s] of [['tearL',1],['tearR',-1]]){B.light(.42);for(let i=0;i<(few?12:26);i++){const a=rnd(i)*TAU,r=Math.sqrt(rnd(i+5))*17;B.ball(S,n,cos(a)*r*.8-2,s*(27+rnd(i+2)*7),80+sin(a)*r*1.25,3+rnd(i+7)*3,2.6+rnd(i+8)*3,3+rnd(i+9)*3.4,[FA.red,FA.red2,FA.meat][i%3],7)}for(let i=0;i<5;i++)B.tube(S,[[12,s*25,92-i*6,1.4,1.4],[8,s*33,91-i*6,1.5,1.5],[1,s*(38+rnd(i)*4),90-i*6.4,1,1],[0,s*(40+rnd(i)*4),89.6-i*6.4,.2,.2]],{chain:[n],seg:7,k:8,n:2,side:[0,0,1],col:FA.bone});for(let i=0;i<4;i++)drip(B,n,[6-i*4,s*32,66-i],8+rnd(i)*9,FA.red2,1.2)}
    stitch(B,'seam',Array.from({length:9},(_,i)=>{const z=52+i*6;return[22.6-ab(i-3.4)*1.3-(i>6?(i-6)*4:0),14-i*2.6,z]}),few?8:16,FA.pale,FA.meat,1.5);
    // arms as long as it is tall; the forearm stretches
    for(const [n,s] of [['L',1],['R',-1]]){const [X,,Z]=SH,Y=s*SH[1],E=X+A1,W=E+A2,ch=['sh'+n,'el'+n,'hd'+n];B.light(.32);B.tube(S,[[X-8,Y*.9,Z,10,10,0],[X,Y,Z,11.6,11.4,0],[X+9,Y,Z,9.4,9.8,0],[X+21,Y,Z,6.8,7.2,0],[E-3,Y,Z,6.4,6.6,.4],[E+4,Y,Z,7.4,7.4,.8],[E+13,Y,Z,7.8,7.4,1],[E+26,Y,Z,5.6,5.4,1],[W-2,Y,Z,4.8,4.4,1.5]],{chain:ch,seg:18,k:28,n:2.2,wav:(u,a)=>1+.03*sin(a*4+u*20),col:skin});
      for(const [e,q,b] of [[12,1,0],[E-X+16,-1,1]]){B.light(.4);B.tube(S,[[X+e-5,Y+q*s*6,Z+4,.5,.5],[X+e,Y+q*s*7,Z+3.4,2.2,1.6],[X+e+6,Y+q*s*6.4,Z+2.6,.5,.5]],{chain:[ch[b]],seg:7,k:7,n:2,side:[0,0,1],col:FA.meat})}stitch(B,ch[0],Array.from({length:7},(_,i)=>{const a=-.4+i*.62;return[X+17,Y+cos(a)*8.2,Z+sin(a)*8.6]}),few?4:8,FA.thread,FA.red,.7);
      for(let i=0;i<3;i++){slab(B,ch[1],[E+8+i*9,Y+sin(i*2+s)*3.6,Z-6.4+i*.6],[2.6,2,1.4],i);B.light(.9);if(!few)drip(B,ch[1],[E+8+i*9,Y+sin(i*2+s)*3.6,Z-6.8],3+rnd(i+s)*5,FA.slime,.9)}
      B.light(.34);B.tube(S,[[W-3,Y,Z,4.6,4],[W+2,Y,Z,7,3.8],[W+8,Y,Z,7.6,3.4],[W+11,Y,Z,6.4,2.6]],{chain:[ch[2]],seg:14,k:9,n:2.4,col:(p,q)=>q[2]>.3?FA.light:FA.mid});
      for(let f=0;f<4;f++){const y=Y+(f-1.5)*3.7;B.light(.36);B.tube(S,[[W+8,y,Z,1.9,1.9],[W+13,y+(f-1.5)*.7,Z+1.4,1.6,1.6],[W+17,y+(f-1.5)*1.1,Z+.6,1.8,1.8],[W+22,y+(f-1.5)*1.2,Z-2.6,1.3,1.3]],{chain:['fg'+n],seg:8,k:11,n:2,col:(p,q)=>q[2]>.3?FA.light:FA.mid});horn(B,'fg'+n,[[W+20.6,y+(f-1.5)*1.2,Z-1.4],[W+25,y+(f-1.5)*1.3,Z-4.6],[W+27,y+(f-1.5)*1.2,Z-10]],1.35,(p,q,u)=>u>.7?FA.red2:FA.claw,{seg:7,k:7})}
      horn(B,ch[2],[[W+2,Y-s*6,Z-1],[W+8,Y-s*10.6,Z-2.6],[W+13,Y-s*10.4,Z-6],[W+16,Y-s*8,Z-10]],2.1,(p,q,u)=>u>.6?FA.claw:FA.mid,{seg:8,k:11})}
    for(const o of LEGS){const X=o.x,Y=o.y,Z=o.z,a=o.l1,b=o.l2,T='th'+o.n,K='kn'+o.n,F=X+a+b;B.light(.3);B.tube(S,[[X-4,Y,Z,10,11,0],[X+6,Y,Z,10.6,11.4,0],[X+a-5,Y,Z,7.4,8,.3],[X+a+2,Y,Z,7.6,8.2,.8],[X+a+11,Y,Z,7,7.6,1],[X+a+b-4,Y,Z,4.8,5.2,1]],{chain:[T,K],seg:18,k:20,n:2.2,wav:(u,q)=>1+.03*sin(q*4+u*15),col:skin});stitch(B,T,Array.from({length:7},(_,i)=>{const q=-.6+i*.62;return[X+15,Y+cos(q)*9.4,Z+sin(q)*9.8]}),few?4:9,FA.thread,FA.red,.7);
      B.tube(S,[[F,Y,Z-6,4.4,3],[F-.6,Y,Z+3,6,3.4],[F-.8,Y,Z+11,7.2,2.8],[F-.4,Y,Z+15,6,2]],{chain:[K],seg:13,k:10,n:2.4,side:[0,1,0],col:skin});for(let f=0;f<5;f++){B.ball(S,K,F-.2,Y+(f-2)*2.8,Z+16-ab(f-1.6)*.8,1.6,1.5,2.6,FA.mid,7);horn(B,K,[[F-.6,Y+(f-2)*2.8,Z+17],[F+.6,Y+(f-2)*2.8,Z+20.4]],.9,FA.claw,{seg:5,k:3})}
      slab(B,K,[X+a+6,Y+3,Z+6.4],[3,2.4,1.6],0);slab(B,T,[X+9,Y-2,Z+10.2],[3.4,3,1.6],1)}B.light()};
  const j=onBones(M,'boss:Flesh Amalgam',joints,{body},200);
  M.body=j.tor;M.cjaw=j.cj;M.heads=FA_HD.map(h=>({hd:j['h'+h.n],jaw:j['j'+h.n],rx:h.r[0],ry:h.r[1],rz:h.r[2]}));M.tear=[j.tearL,j.tearR];M.seam=j.seam;M.arm=['L','R'].map((n,i)=>({sh:j['sh'+n],el:j['el'+n],hd:j['hd'+n],fg:j['fg'+n],s:i?-1:1}));M.ga=0;for(const o of LEGS){o.hip=j['hip'+o.n];o.th=j['th'+o.n];o.kn=j['kn'+o.n];M.legs.push(o)}
  const ropes=TD.map((_,i)=>Array.from({length:TN},(_,k)=>j['t'+i+'_'+k]));
  /* slime and blood dripping, and bile sprayed from the heads */
  motes(M.root,18+12,(i,t,r,h)=>{if(h.still||h.act==='die'||h.down)return;
    if(i<18){const src=FA_DRIP[i%FA_DRIP.length],q=fr(t*.5+i*.37);if((h.side===1&&src[1]<-10&&src[2]>80)||(h.side===2&&src[1]>10))return;r.x=src[0]+q*4;r.y=src[1]+(rnd(i)-.5)*6;r.z=Math.max(.6,src[2]*(1-q*q));r.s=q>.96?3.4:1.4+rnd(i+3);r.c=i%4===3?0xc4303a:i%2?0x96d040:0x6cae30;return}
    const k=(t-M.ev.fleshBile)/.6;if(k<0||k>=1)return;const n=i-18,a=(n-5.5)*.09;r.x=30+k*120;r.y=(n%3-1)*10+sin(a)*k*90;r.z=96-k*60-k*k*30+(n%4)*3;r.s=(3.4+n%3)*(1-k*.6);r.c=n%3?0x96d040:0xc8f070});
  M.pose=(h,S)=>{const {t,tel,act,die}=S,ev=M.ev,fw=S.fin===0?S.fq:0,ft=S.fin===1?S.fq:0,side=h.side||0,tt=h.still?0:t;M.dn=(M.dn||0)+((h.down?1:0)-(M.dn||0))*S.ez(5);
    if(act==='fleshGrasp'&&M.la!=='fleshGrasp')M.ga^=1;M.la=act;if(act==='fleshGrasp'&&h.reach>0)M.rd=h.reach;
    const gr=act==='fleshGrasp'?tel:0,gk=t-ev.fleshGrasp,shot=gk>=0&&gk<.75?(gk<.12?gk/.12:gk<.3?1:1-(gk-.3)/.45):0,bi=act==='fleshBile'?tel:0,spit=clamp(1-(t-ev.fleshBile)/.35),
      sl=act==='slam'?tel:0,crash=clamp(1-(t-ev.slam)/.4),bite=clamp(1-(t-ev.finEnd)/.35);
    // split: the left two heads go one way and the right one the other, each body torn on that side; rejoined, a scar
    show(M.heads[0].hd,side!==2);show(M.heads[2].hd,side!==2);show(M.heads[1].hd,side!==1);show(M.tear[0],side===2);show(M.tear[1],side===1);show(M.seam,(h.phase||0)>=2&&!side);if(side)M.tear[side===2?0:1].scale.setScalar(1+.05*sin(tt*4));
    // a heavy, uneven lurch: one leg drags, the body rolls toward it
    const lu=sin(S.ph);I.rotation.x+=lu*.07*S.wk;I.position.z-=ab(cos(S.ph))*2.4*S.wk;I.position.y+=lu*2*S.wk;I.rotation.z+=(M.ga?-1:1)*.18*gr;
    const fall=Math.max(die>0?clamp(die/.6):0,M.dn*.85);if(fall>0){I.position.z-=fall*fall*26;I.rotation.y+=fall*.7;I.position.x+=fall*10}
    M.body.rotation.y=.2-.16*bi+.22*spit-.24*sl+.26*crash-.1*fw+.3*bite+.12*S.sg+sin(tt*1.6)*.025;
    // the heads scream in turn; each drops its jaw off the hinge
    M.heads.forEach((H,i)=>{const w=sin(tt*(1.7+i*.4)+i*2),turn=Math.max(0,sin(tt*1.05-i*TAU/3))**3,op=Math.max(.12+.08*w+turn*.75,bi*.8,spit,fw*.95,ft*.85,sl*.6,crash*.5,S.ht*.5,S.sg*.4,fall*.8);
      H.hd.rotation.set(H.rx+w*.08,H.ry-.35*bi+.3*spit+.1*w*S.wk+.25*S.sg+.45*fall-.2*turn,H.rz+sin(tt*1.1+i)*.12+(op>.7?sin(t*37+i)*.03:0));if(H.hd.userData.on)H.hd.scale.setScalar(1);H.jaw.rotation.y=op*.46;H.jaw.userData.z0??=H.jaw.position.z;H.jaw.position.z=H.jaw.userData.z0-op*2.4});
    M.cjaw.rotation.y=Math.max(.08+.06*sin(tt*2),fw*.75,ft*.9*(1-bite),gr*.2,shot*.3,fall*.5);M.cjaw.userData.z0??=M.cjaw.position.z;M.cjaw.position.z=M.cjaw.userData.z0-M.cjaw.rotation.y*5;
    ropes.forEach((R,i)=>{const T=TD[i];bend(R,(k,r)=>{r.p=-1.1+k*.42+sin(tt*2.3-k*.9+T.ph)*.34-fw*.3;r.y=PI+(i-2.5)*.34+sin(tt*1.7-k+T.ph)*.5})});
    // arms: one draws back and shoots out to grab, both stretch out to every side in its final attack
    for(const a of M.arm){const s=a.s,mine=(s>0?0:1)===M.ga,w=S.ph+(s>0?PI:0);let tx=16+sin(w)*8*S.wk,ty=s*56,tz=30+sin(tt*1.3+s)*2,k=1,cu=.35;const set=(x,y,z,q,c=.35)=>{tx=lerp(tx,x,q);ty=lerp(ty,y,q);tz=lerp(tz,z,q);cu=lerp(cu,c,q)};
      if(mine){set(-20,s*46,78,gr,-.3);if(shot>0){const D=clamp(M.rd||200,60,300);set(D,s*8,44,shot,gk<.3?-.4:.9);k=lerp(1,Math.max(1,(D-30)/38),shot)}}
      set(10,s*30,146,sl,-.2);set(40,s*24,14,crash,.1);
      if(fw>0){const D=40+fw*150;set(D*.7,s*D*.75,52,Math.min(1,fw*2),-.35);k=Math.max(k,lerp(1,Math.max(1,(D-26)/38),fw))}
      if(ft>0){set(46,s*18,44,ft,.9);k=Math.max(k,lerp(160/38,1,ft))}
      set(26,s*40,12,S.sg*.7);set(50,s*56,-18-I.position.z*.5,fall,0);
      a.el.scale.x=k;a.hd.scale.x=1/k;reach(M,a.sh,a.el,A1,A2*k,tx,ty,tz,-.6,s*.5,-.2);a.hd.rotation.y=.15+cu*.4;a.fg.rotation.y=cu+.1*sin(tt*2.1+s)}
    stepLegs(M,S,()=>fall>0?{out:fall*10}:{out:-crash*2})}}

/* ---------- 7. Rusted Ghoul: a knight who burned in his armour. The helm has run down over his face, embers glow in the cracks of what is under the plates,
   and the plates break off as he loses ---------- */
const RG={ink:0x0c0608,char:0x241418,char2:0x3a2020,steel:0x5c4c52,steel2:0x7c6a6c,light:0xa4948e,hi:0xd0c4b8,dk:0x33262c,rust:0x8c4a34,rust2:0xb0683c,cloth:0x7a1c2a,cloth2:0x4c101c,cloth3:0x9c2c38,gold:0xb08848,gold2:0x6e4c28,hot:0xff5a18,hot2:0xffb040,hot3:0xffe890,bone:0xb8a48c};
const RG_L=84;
export function ghoul(M){const {piece,motes}=M.J,I=M.inner,few=LITE.now;M.H=136;M.stride=40;M.lite=.44;
  const LEGS=[1,-1].map(s=>({x:0,y:s*12,z:54,yaw:0,l1:27,l2:27,D:5,ph:s>0?0:PI,lift:5,swing:10,fwd:true,s,n:s>0?'l':'r'})),A1=24,A2=22,Z=90;
  const CL=[{p:[12,5,56],y:0,w:5.4,ph:.4},{p:[12.4,-5,56],y:0,w:5.4,ph:2.1},{p:[-11,6,56],y:PI,w:6,ph:3.3},{p:[-11,-6,56],y:PI,w:6,ph:4.6},{p:[-10,0,92],y:PI,w:15,ph:1.2,long:1}],FL=[];for(let i=0;i<(few?5:9);i++){const a=i/9*TAU;FL.push({p:[-3+cos(a)*5.6,sin(a)*6,113],ph:rnd(i)*TAU,L:5+rnd(i+3)*2.6,w:3+rnd(i+6)*1.2})}
  const PL=[{n:'cL',at:[7,12,80],ph:2},{n:'cR',at:[7,-12,80],ph:2},{n:'pL',at:[-1,26,93],ph:1},{n:'pR',at:[-1,-25,94],ph:2},{n:'tL',at:[5,11,49],ph:1},{n:'tR',at:[5,-11,49],ph:2}];
  const joints=B=>{const b=B.bone;b('hips',null,[0,0,54]);b('tor',null,[0,0,60]);b('core','tor',[8,0,65]);b('head','tor',[2,0,92]);b('jaw','head',[1,0,95]);for(const q of PL)b(q.n,q.n[0]==='t'?'hips':'tor',q.at);
    for(const [n,s] of [['L',1],['R',-1]]){b('sh'+n,'tor',[-1,s*24,Z]);b('el'+n,'sh'+n,[-1+A1,s*24,Z]);b('hd'+n,'el'+n,[-1+A1+A2,s*24,Z])}b('sw','hdL',[A1+A2+3,24,Z]);b('hk','hdR',[A1+A2+5,-24,Z-12]);CL.forEach((c,i)=>rope(B,'cl'+i+'_',c.long?'tor':'hips',c.p,c.long?7:5,c.long?8.4:6));FL.forEach((f,i)=>rope(B,'fl'+i+'_','head',f.p,3,f.L));
    for(const o of LEGS){b('hip'+o.n,null,[o.x,o.y,o.z]);b('th'+o.n,'hip'+o.n,[o.x,o.y,o.z]);b('kn'+o.n,'th'+o.n,[o.x+o.l1,o.y,o.z])}};
  const HOT=new Set([RG.hot,RG.hot2,RG.hot3]);
  // old steel: worn light at the top, rust that has eaten in; burnt flesh with fire in its cracks
  const steel=(p,n)=>{const w=mott(p,.5),v=mott(p,1.1);return w>1.35?RG.rust:w>1.1?RG.rust2:v<-1.7?RG.dk:n[2]>.55?RG.light:n[2]<-.35?RG.dk:n[2]>.1?RG.steel2:RG.steel},plate=(p,n)=>{const w=mott(p,.5),v=mott(p,1.1);return w>1.35?RG.rust:w>1.1?RG.rust2:v<-1.7?RG.dk:n[2]>.5?RG.steel2:n[2]<-.45?RG.dk:RG.steel},burnt=(p,n)=>{const a=fr(p[2]*.13+sin(p[1]*.33+p[0]*.2)*.42),b=fr(p[1]*.12+sin(p[2]*.28)*.45);return a<.05||b<.045?RG.hot:a<.085||b<.075?RG.cloth2:n[2]>.4?RG.char2:RG.char};
  const T=(B,b,r,o)=>B.tube(S,r,{chain:Array.isArray(b)?b:[b],hot:HOT,...o}),rivet=(B,b,p,c=RG.gold)=>B.ball(S,b,...p,1,1,1,c,6);
  const body=B=>{
    B.light(.28);T(B,'hips',[[0,0,40,8,7],[0,0,44,15,10],[0,0,51,17.4,11.4],[0,0,58,15.6,10.4]],{seg:22,k:9,ax:[0,0,1],n:2.5,col:burnt});T(B,'hips',[[0,0,54.4,17.6,12],[0,0,56,18.6,12.8],[0,0,59.6,18.4,12.6],[0,0,61,17,11.6]],{seg:26,k:7,ax:[0,0,1],n:2.6,col:(p,n)=>p[2]>55.6&&p[2]<59.8&&fr(p[1]/5.4)<.2?RG.gold2:steel(p,n)});
    B.light(.5);T(B,'hips',[[11.6,0,57.8,5.4,4],[13.6,0,57.8,4.6,3.4],[14.4,0,57.8,2.4,1.8]],{seg:10,k:6,ax:[1,0,0],n:3,col:(p,n)=>(p[1]**2+(p[2]-57.8)**2)<3?RG.hot:RG.gold});
    // what burned: the trunk under the plates, its ribs, and the mail that hangs from it
    B.light(.28);T(B,'tor',[[0,0,56,14.6,9.6],[0,0,62,14,9.4],[-1,0,70,17.6,11],[-2,0,80,21,12],[-2,0,88,21,11],[-1,0,94,13,8.6],[0,0,98,6.4,6]],{seg:32,k:30,ax:[0,0,1],n:2.4,col:burnt});B.light(.36);for(let i=0;i<5;i++)for(const s of [1,-1])T(B,'tor',[[9.6,s*1.4,86-i*4,1,1],[9.8,s*8,87-i*4,1.3,1.1],[4,s*17,89-i*4,1.2,1],[-3,s*19.6,90-i*4,.5,.5]],{seg:7,k:9,n:2,side:[0,0,1],col:(p,n)=>n[2]<-.2?RG.char2:RG.bone});
    if(!few)for(let i=0;i<11;i++)T(B,'tor',[[9.6-ab(i-5)*.5,(i-5)*2.9,70,1.3,.9],[10.4-ab(i-5)*.5,(i-5)*2.9,61-rnd(i)*4,1.4,.8],[10-ab(i-5)*.5,(i-5)*2.9,56-rnd(i)*6,.2,.2]],{seg:6,k:7,n:2,side:[0,1,0],col:i%3?RG.dk:RG.steel});
    // the gorget, and the back plate, cracked through
    B.light(.32);T(B,'tor',[[0,0,90,15,12],[0,0,94,12.4,10.6],[0,0,98,10,9.4],[0,0,99.4,9.2,8.6]],{seg:24,k:9,ax:[0,0,1],n:2.2,col:(p,n)=>n[2]>.7&&p[2]>98?RG.ink:steel(p,n)});T(B,'tor',[[-7,0,64,12,6],[-8,0,72,16.4,7],[-9,0,82,18.6,7],[-8,0,91,16,6],[-6,0,95,10,4]],{seg:22,k:16,ax:[0,0,1],n:2.6,col:(p,n)=>p[0]<-10&&ab(p[1]-sin(p[2]*.6)*2.6)<1?RG.hot:ab(p[1]-sin(p[2]*.6)*2.6)<1.8&&p[0]<-10?RG.ink:steel(p,n)});
    // the helm: a great helm whose lower half has melted and run; the burnt jaw shows beneath, and the top is open and on fire
    const slit=(p,n)=>n[0]>.25&&p[0]>5&&(ab(p[2]-105.4+ab(p[1])*.1)<1.05&&ab(p[1])<7.4&&ab(p[1])>1.7||ab(p[1])<.75&&p[2]<104&&p[2]>97.6);
    B.light(.3);T(B,'head',[[0,0,93,6.4,6],[1,0,97,7.4,7.4],[1,0,101,7,7]],{seg:16,k:7,ax:[0,0,1],n:2.1,col:burnt});B.light(.34);T(B,'head',[[1,0,96.4,8.4,8.6],[1.2,0,97.4,9.4,10],[1.2,0,101,9.7,10.6],[1,0,106,9.8,10.8],[.6,0,111,9.6,10.2],[.4,0,114,9.8,10.3],[.4,0,115,9.2,9.8],[.4,0,112.6,7.8,8.4],[.4,0,111,7,7.6]],{seg:40,k:44,ax:[0,0,1],n:2.7,wav:(u,a)=>u<.12?1+.05*sin(a*9):u>.6&&u<.9?1+.02*sin(a*11):1,col:(p,n,u)=>u>.93?RG.hot2:u>.8?(fr(p[1]*.4+p[0]*.3)<.5?RG.hot:RG.rust):slit(p,n)?RG.hot2:n[0]>.3&&(ab(p[2]-105.4+ab(p[1])*.1)<2.4&&ab(p[1])<9||ab(p[1])<2.3)?RG.gold:p[2]<99.6+sin(p[1]*1.1+p[0])*1?RG.rust:steel(p,n)});
    for(let i=0;i<(few?8:17);i++){const a=-2.6+i*.325,x=1.2+cos(a)*9.6,y=sin(a)*9.2,L=2.6+rnd(i)*6.4;horn(B,'head',[[x,y,99.4],[x*1.02+.4,y*1.02,96.8],[x+.4,y,95.4-L*.6],[x+.4,y,94.4-L]],1.7,(p,n,u)=>u>.8?RG.hot:u>.62?RG.rust2:n[2]>0?RG.steel2:RG.rust,{seg:7,k:9,fat:1.2})}
    for(let i=0;i<9;i++){const a=i/9*TAU;horn(B,'head',[[.4+cos(a)*9.4,sin(a)*9.2,112.4],[.4+cos(a)*10,sin(a)*9.8,115.4+rnd(i)*2.4],[.4+cos(a)*9.6,sin(a)*9.4,117+rnd(i)*4]],2,(p,n,u)=>u>.75?RG.rust2:RG.steel,{seg:5,k:6,flat:1.5,side:[-sin(a),cos(a),0]})}
    // the jaw, teeth bare
    B.light(.3);T(B,'jaw',[[2,6.4,95,1.5,1.7],[6.4,5.4,91.4,1.6,1.9],[9.6,2.4,89.4,1.7,2],[10.2,0,89,1.8,2.1],[9.6,-2.4,89.4,1.7,2],[6.4,-5.4,91.4,1.6,1.9],[2,-6.4,95,1.5,1.7]],{seg:9,k:18,n:2.2,side:[0,0,1],col:burnt});B.light(.42);for(let i=0;i<8;i++){const y=(i-3.5)*1.35;horn(B,'jaw',[[10-y*y*.12,y,90.4],[10.2-y*y*.12,y,92.8+rnd(i)]],.6,RG.bone,{seg:5,k:3});horn(B,'head',[[10.2-y*y*.12,y,96.4],[10.3-y*y*.12,y,94.2-rnd(i+4)]],.6,RG.bone,{seg:5,k:3})}
    // cloth: the tabard, front and back, and what is left of the cloak
    const rag=(N,p,L,w,col)=>{const n=N.length,m=n*2,R=[];for(let i=0;i<=m;i++){const u=i/m;R.push([-1,-.34,.34,1].map((v,c)=>[p[0]+u*n*L-(i===m?[7,0,4,9][c]*L/8:0),p[1]+v*w*(1-u*.12),p[2]+sin(v*5+u*3)*.7,Math.max(0,u*n-.5)]))}B.light(.34);B.sheet(S,R,{chain:N,col})};
    CL.forEach((c,i)=>rag(Array.from({length:c.long?7:5},(_,k)=>'cl'+i+'_'+k),c.p,c.long?8.4:6,c.w,(r,q)=>c.long?(q===1?RG.cloth:(r+q)%5===0?RG.ink:RG.cloth2):r>c.p.length*2+1&&q!==1?RG.cloth2:q===1?RG.cloth3:RG.cloth));
    // arms: burnt flesh to the elbow, a dented vambrace and a gauntlet
    for(const [n,s] of [['L',1],['R',-1]]){const X=-1,Y=s*24,E=X+A1,W=E+A2,a='sh'+n,e='el'+n,h='hd'+n;B.light(.3);T(B,[a,e],[[X-4,Y*.9,Z,6,6,0],[X+4,Y,Z,6.8,7,0],[X+16,Y,Z,5.2,5.6,0],[E,Y,Z,5.2,5.4,.5],[E+8,Y,Z,5,5,1]],{seg:14,k:14,n:2.2,col:burnt});B.light(.34);T(B,a,[[X+3,Y,Z,7.6,8,0],[X+6,Y,Z,8.6,8.8],[X+14,Y,Z,7.4,7.8],[X+16,Y,Z,6,6.4]],{seg:16,k:9,n:2.6,col:plate});
      T(B,e,[[E-4,Y,Z,6.4,6.8],[E,Y,Z+.6,8.2,8.4],[E+4,Y,Z,6.6,7]],{seg:14,k:8,n:2.3,col:(p,q)=>q[2]>.6?RG.light:plate(p,q)});horn(B,e,[[E,Y+s*5,Z+4],[E-3,Y+s*10,Z+8],[E-8,Y+s*13,Z+11]],2.6,(p,q,u)=>u>.7?RG.hi:RG.steel2,{seg:7,k:8});T(B,e,[[E+4,Y,Z,6.6,7],[E+7,Y,Z,8,8.2],[E+15,Y,Z,7,7],[E+20,Y,Z,7.8,7.6],[E+21,Y,Z,6.6,6.4]],{seg:16,k:11,n:2.6,col:(p,q)=>fr((p[0]-E)/7.2)<.1?RG.dk:plate(p,q)});
      T(B,h,[[W-1,Y,Z,5,4.6],[W+3,Y,Z,6.2,5.4],[W+7,Y,Z,6,4.8],[W+9,Y,Z,4.4,3.4]],{seg:12,k:8,n:2.6,col:plate});for(let f=0;f<4;f++){const y=Y+(f-1.5)*2.8;T(B,h,[[W+6,y,Z+2.6,1.7,1.7],[W+10.4,y,Z+1.4,1.9,1.9],[W+10.8,y,Z-3,1.7,1.7],[W+7,y,Z-5,1.5,1.5],[W+4,y,Z-3.6,.8,.8]],{seg:7,k:11,n:2.2,side:[0,1,0],col:(p,q)=>q[0]>.5||q[2]>.4?RG.steel2:RG.dk})}T(B,h,[[W+1,Y-s*5,Z-2,1.8,1.8],[W+5,Y-s*6.6,Z-4.6,1.9,1.9],[W+8.6,Y-s*3,Z-6,1.2,1.2]],{seg:7,k:7,n:2,col:RG.steel})}
    // legs: greaves over what is left
    for(const o of LEGS){const X=o.x,Y=o.y,z=o.z,a=o.l1,b=o.l2,H='th'+o.n,K='kn'+o.n,F=X+a+b;B.light(.3);T(B,[H,K],[[X-3,Y,z,7.4,7.6,0],[X+8,Y,z,7.6,8,0],[X+a-3,Y,z,5.8,6.4,.3],[X+a+5,Y,z,5.4,6,.9],[X+a+b-3,Y,z,4.6,5,1]],{seg:14,k:14,n:2.3,col:burnt});B.light(.34);T(B,H,[[X+5,Y,z+.6,8,8.6],[X+8,Y,z+.6,9,9.4],[X+18,Y,z+.6,7.6,8.4],[X+20,Y,z+.6,6.4,7]],{seg:16,k:9,n:2.7,col:plate});
      T(B,K,[[X+a-5,Y,z+1,6.6,7.6],[X+a,Y,z+2,8.4,9.4],[X+a+5,Y,z+1,6.6,7.4]],{seg:14,k:8,n:2.2,col:(p,q)=>q[2]>.55?RG.light:plate(p,q)});horn(B,K,[[X+a,Y,z+9],[X+a-2,Y,z+14],[X+a-7,Y,z+17]],2.4,(p,q,u)=>u>.7?RG.hi:RG.steel2,{seg:7,k:7});T(B,K,[[X+a+4,Y,z+.6,6.4,7.4],[X+a+8,Y,z+.8,7.8,8.6],[X+a+17,Y,z+.4,6.2,7],[F-3,Y,z+.4,6.8,7.6],[F-1,Y,z,5.4,6.4]],{seg:16,k:13,n:2.7,col:(p,q)=>ab(p[1]-Y)<.9&&q[2]>.4?RG.light:plate(p,q)});
      T(B,K,[[F-3,Y,z-6,5,3.6],[F-3.4,Y,z+2,6.8,4.4],[F-2.6,Y,z+9,7,3.6],[F-1.8,Y,z+15,5.4,2.8],[F-1.4,Y,z+20,2,1.6]],{seg:13,k:12,n:2.6,side:[0,1,0],col:(p,q)=>fr(p[2]/4.4)<.16?RG.dk:plate(p,q)})}
    // the sword: as long as he is, broad at the end, chipped, with a stain that never dried
    const X=A1+A2+3,Y=24,L=RG_L;B.light(.34);T(B,'sw',[[X-15,Y,Z,1.7,1.7],[X-6,Y,Z,2,2],[X+4,Y,Z,1.9,1.9]],{seg:9,k:14,n:2,col:p=>fr(p[0]/2.6+p[2]*.12)<.4?RG.cloth2:RG.gold2});B.light(.5);B.ball(S,'sw',X-17,Y,Z,3,3,3,(p,n)=>n[0]<-.6?RG.hot:RG.gold,10);
      for(const s of [1,-1])horn(B,'sw',[[X+5,Y,Z],[X+6.4,Y+s*7,Z],[X+4.6,Y+s*13,Z],[X+.6,Y+s*17,Z]],2.6,(p,n)=>n[2]>.3?RG.gold:RG.gold2,{seg:9,k:12,fat:2.4});B.ball(S,'sw',X+5.4,Y,Z,3.2,4,3.4,RG.gold,10);
      const notch=u=>{let v=0;for(const [c,w,d] of [[.16,.018,.3],[.27,.012,.18],[.41,.026,.4],[.55,.014,.24],[.66,.02,.34],[.79,.014,.22],[.9,.024,.36]])v=Math.max(v,d*Math.max(0,1-ab(u-c)/w));return v};
      B.light(.44);T(B,'sw',[[X+6,Y,Z,3.6,1.5],[X+9,Y,Z,4.4,1.5],[X+30,Y,Z,4.8,1.45],[X+56,Y,Z,5.8,1.4],[X+72,Y,Z,7.4,1.3],[X+82,Y+.6,Z,7.6,1.2],[X+88,Y+2.6,Z,5,1],[X+L+10,Y+5.6,Z,.4,.3]],{seg:14,k:few?34:78,n:1.5,wav:(u,a)=>1-notch(cos(a)>0?u:fr(u+.09))*cos(a)**6,col:(p,n,u)=>{const y=ab(p[1]-Y)/(4+u*3);return y<.22&&u<.72?RG.dk:y>.72?RG.hi:mott(p,.45)>1.25?RG.rust:mott(p,.4)<-1.35&&u>.4?RG.cloth2:n[2]>0?RG.light:RG.steel2}});
    // the hook
    const K=[A1+A2+5,-24,Z-12];B.light(.36);T(B,'hk',[[K[0],K[1],K[2]+4,1.6,1.6],[K[0],K[1],K[2]-3,1.7,1.7],[K[0]+1,K[1],K[2]-9,1.8,1.8],[K[0]+5,K[1],K[2]-12,1.7,1.7],[K[0]+9.6,K[1],K[2]-9.6,1.4,1.4],[K[0]+11,K[1],K[2]-4,.8,.8],[K[0]+10.4,K[1],K[2]-.6,.06,.06]],{seg:8,k:20,n:2,col:(p,n,u)=>u>.78?RG.hi:mott(p,.8)>.8?RG.rust2:RG.rust});horn(B,'hk',[[K[0]+8.4,K[1],K[2]-9.6],[K[0]+5.6,K[1],K[2]-6]],1,RG.hi,{seg:5,k:4});B.light()};
  const plates=B=>{const L=(b,r,o)=>T(B,b,r,o);B.light(.36);
    for(const [n,s] of [['cL',1],['cR',-1]]){L(n,[[4,s*8,67,8,8.4],[4.4,s*8.6,72,9.8,10],[3.4,s*10,80,11.6,11.2],[1.6,s*11,88,11.4,10.2],[-.4,s*11,93,8.4,7.4],[-1,s*11,94.6,5,5]],{seg:22,k:20,ax:[0,0,1],n:2.35,col:(p,q)=>ab(p[1])<1.3&&q[0]>0?RG.hi:n==='cL'&&q[0]>.2&&ab(p[2]-78-(p[1]-9)*.7)<.7&&p[1]>3?RG.hot:p[2]<69.6?RG.gold2:steel(p,q)});if(!few)for(let i=0;i<4;i++)rivet(B,n,[13.6-i*1.8,s*(5+i*4.4),69.4+i*.5])}
    // the left shoulder is a dome with a row of horns, the right one three lames
    L('pL',[[-1,17,92,8,8],[-1,20,95,12.6,12],[-1,27,95.6,14.4,12.4],[-1,34,92.4,12.4,11],[-1,39,87,8,8],[-1,41,84,5,5.6]],{seg:26,k:20,ax:[0,1,0],n:2.2,side:[1,0,0],col:(p,q)=>ab(p[1]-37+(p[2]-90)*.2)<.9||ab(p[1]-20.6)<.8?RG.gold2:steel(p,q)});for(const [y,z,l] of [[25,106,13],[32,104,12],[38,98,10]])horn(B,'pL',[[-1,y,z],[-2,y+4,z+l*.5],[-3,y+4.4,z+l]],3,(p,q,u)=>u>.72?RG.hi:u>.5?RG.light:RG.steel2,{seg:8,k:9});
    for(let i=0;i<3;i++)L('pR',[[-1,-(17+i*5.6),93-i*2.4,8.6,8.4],[-1,-(20+i*5.6),94.4-i*3,12.8-i*.8,11.4-i*.8],[-1,-(25+i*5.6),92-i*3.6,12-i,10.4-i],[-1,-(27+i*5.6),90-i*3.6,9-i,8-i]],{seg:22,k:10,ax:[0,-1,0],n:2.3,side:[1,0,0],col:(p,q)=>steel(p,q)});horn(B,'pR',[[-1,-22,104],[-2,-24,110],[-5,-24,117]],2.8,(p,q,u)=>u>.72?RG.hi:RG.steel2,{seg:8,k:8});
    for(const [n,s] of [['tL',1],['tR',-1]])L(n,[[5,s*11,58,8.4,7],[6,s*11.6,54,9.6,8],[6.6,s*12,46,9,7.6],[6.4,s*12.4,39.6,6.4,6],[6,s*12.4,36,1.4,2]],{seg:18,k:15,ax:[0,0,-1],n:2.5,col:(p,q)=>fr((p[2]-36)/7.4)<.12?RG.dk:p[2]<39.6?RG.rust:steel(p,q)});B.light()};
  const core=B=>{B.light(.9,.8);B.ball(S,'core',6.4,0,65,5.4,11.4,6.2,(p,n)=>{const a=fr(p[1]*.19+sin(p[2]*.6)*.4),b=fr(p[2]*.24+sin(p[1]*.5)*.4);return a<.2||b<.2?RG.char:a<.5?RG.hot:mott(p,.8)>.7?RG.hot3:RG.hot2},few?14:22,2.3);B.light()};
  const fire=B=>{FL.forEach((f,i)=>{const N=[0,1,2].map(k=>'fl'+i+'_'+k);B.light(1,1);ropeSkin(B,N,f.p,f.L,u=>f.w*sin(Math.min(1,u*2.2+.3)*PI/2)*(1.03-u),(p,n,u)=>u<.24?RG.hot3:u<.42?RG.hot2:u<.6?RG.hot:u<.74?RG.cloth:RG.ink,{seg:7,k:few?8:13})});B.light()};
  const j=onBones(M,'boss:Rusted Ghoul',joints,{body,plates,core,fire},220);
  M.body=j.tor;M.head=j.head;M.jaw=j.jaw;M.core=j.core;M.kmat=M.mat.core;M.plates=homes(j,PL.map(q=>q.n));M.plates.forEach((q,i)=>{q.userData.ph=PL[i].ph});M.arm=['L','R'].map((n,i)=>({sh:j['sh'+n],el:j['el'+n],hd:j['hd'+n],s:i?-1:1}));M.sword=j.sw;M.blade=RG_L+10;M.hook=j.hk;M.cl=0;
  for(const o of LEGS){o.hip=j['hip'+o.n];o.th=j['th'+o.n];o.kn=j['kn'+o.n];M.legs.push(o)}const cloth=CL.map((c,i)=>Array.from({length:c.long?7:5},(_,k)=>j['cl'+i+'_'+k])),flames=FL.map((_,i)=>[0,1,2].map(k=>j['fl'+i+'_'+k]));
  /* the chain from the left hand to the hook */
  const HL=18,H0=new Vector3(),H1=new Vector3();M.hk={H0,H1};
  piece(I,HL,k=>k%2?RG.dk:RG.steel2,(k,t,Q)=>{const d=H1.distanceTo(H0),n=Math.max(2,Math.min(HL,Math.ceil(d/4.4)));if(k>=n){Q.scale.setScalar(1e-4);return}Q.position.lerpVectors(H0,H1,(k+.5)/n);VA.subVectors(H1,H0);Q.rotation.set(k%2*PI/2,Math.atan2(-VA.z,Math.hypot(VA.x,VA.y)),Math.atan2(VA.y,VA.x));Q.scale.set(Math.max(1,d/n)*1.24,2.4,.9)});
  // dark flames and embers, and sparks where the sword drags
  const S0={wk:0};
  motes(M.root,22,(i,t,r,h)=>{if(h.still||h.act==='die')return;const q=fr(t*.6+i*.29),a=i*2.4,R=14+rnd(i)*12;r.x=cos(a)*R*.6-4;r.y=sin(a)*R;r.z=72+rnd(i+3)*52+q*34;r.s=(i%4?4.4:2.2)*(1-q)+.4;r.c=i%4?0x1c0c16:0xff5a20});
  motes(M.root,8,(i,t,r,h)=>{if(h.still||!M.tip||S0.wk<.3||h.act==='die')return;const q=fr(t*3+i*.13);r.x=M.tip.x-q*6;r.y=M.tip.y+(rnd(i)-.5)*6*q;r.z=1+q*6-q*q*6;r.s=1.6*(1-q)+.3;r.c=i%2?0xffd070:0xff8030});
  M.pose=(h,S)=>{const {t,tel,act,die}=S,ev=M.ev,fw=S.fin===0?S.fq:0,ft=S.fin===1?S.fq:0,ph=h.phase||0,tt=h.still?0:t;S0.wk=S.wk;
    if(M.ce===undefined){M.ce=ev.ghoulCleave;/* the crown of flames as one real fire (bodyFires in realfires.js) */M.burns=[{at:flames.map(R=>R[0]),bones:flames.map(R=>R[0]),h:25,wide:1.5,colour:'inferno',k:1}]}M.burns[0].flare=fw>0||ft>0;if(ev.ghoulCleave!==M.ce){M.ce=ev.ghoulCleave;M.cn=(M.cn||0)+1}if(act==='ghoulHook'&&h.reach>0)M.rd=h.reach;
    // cleaves swing from alternate sides: a wind-up is on the side its swing starts from (dW), a swing keeps its wind-up's side (dS)
    const dW=((M.cn||0)+1)%2?1:-1,dS=(M.cn||0)%2?1:-1,cl=act==='ghoulCleave'?tel:0,ck=t-ev.ghoulCleave,sw=ck>=0&&ck<.55?clamp(ck/.2):-1,hk=act==='ghoulHook'?tel:0,hg=t-ev.ghoulHook,
      thr=hg>=0&&hg<.75?(hg<.15?hg/.15:hg<.3?1:1-(hg-.3)/.45):0,stk=ev.finEnd>0?clamp(1-(t-ev.finEnd)/1.1):0,fall=die>0?clamp(die/.7):0;
    M.cl+=((S.wk>.3||sw>=0?1:0)-M.cl)*S.ez(4);
    // stiff steps: a small bob, it barely sways; the body turns into a cleave
    I.position.z+=ab(sin(S.ph))*1.2*S.wk-3*S.sg;I.rotation.x+=sin(S.ph)*.03*S.wk;
    I.rotation.z+=(sw>=0?lerp(.35,-.45,sw)*(1-clamp((ck-.2)/.35))*dS:.35*cl*dW)*.8;I.rotation.y+=.08*cl+.12*fw-.1*ft+.3*Math.min(1,stk*3);
    if(fall>0){I.position.z-=fall*fall*30;I.rotation.y+=fall*fall*.9;I.position.x+=fall*14}
    M.body.rotation.y=.07+.015*sin(tt*1.7);M.head.rotation.set(sin(tt*.6)*.04+.2*S.sg,.05-.24*Math.max(fw,ft)+.2*S.sg+.35*fall,sin(tt*.45)*.14*(1-Math.max(cl,hk,fw,ft)));M.jaw.rotation.y=Math.max(.06+.05*sin(tt*1.7),fw*.6,ft*.65,cl*.3,sw>=0?.4:0,hk*.3,S.ht*.4,fall*.5);
    // plates break off when the phases start and stay gone; the core burns brighter
    const b1=ev.p1===null?-1:clamp((t-ev.p1)/1.2),b2=ev.molt===null?-1:clamp((t-ev.molt)/1.2);
    M.plates.forEach((q,i)=>{const H=q.userData.home,k=q.userData.ph===1?b1:b2,a=i*2.3+.5;q.position.copy(H);q.rotation.set(S.ht*.05*sin(i*3),-S.ht*.06,0);q.scale.setScalar(1);q.userData.on=true;
      const fly=k>=0?k:die>0?clamp((die-.15)/.85)*.9:-1;if(fly>=0){q.position.x+=cos(a)*fly*40+12*fly;q.position.y+=(i%2?-1:1)*fly*40;q.position.z+=fly*40-fly*fly*130;q.rotation.x=fly*6;q.rotation.y=fly*4;if(k>=1)show(q,false)}});
    M.kmat.userData.flash.value=Math.max(S.hf,.03*ph+.04*sin(t*7)+.04+fw*.12+ft*.18-fall*.3);M.core.scale.setScalar(1+.05*sin(t*5)+ph*.1+fw*.2);
    cloth.forEach((R,i)=>{const c=CL[i];bend(R,(k,r)=>{const g=(c.long?.03:.05)+.22*M.cl;r.p=PI/2-(c.long?.1:.06)-k*(c.long?.045:.02)-M.cl*(c.long?.25:.06)-sin(tt*(c.long?2:3)-k*.7+c.ph)*g-ab(fall)*.3;r.y=c.y+sin(tt*1.6-k*.5+c.ph)*.06})});
    const fb=1+ph*.12+fw*.5+ft*.8-fall*.8;flames.forEach((R,i)=>{const f=FL[i];R[0].scale.setScalar(Math.max(.02,fb*(.9+.2*sin(t*9+f.ph))));bend(R,(k,r)=>{r.p=-PI/2+.16+k*(.14+.3*S.wk)+sin(t*8-k*1.3+f.ph)*.24;r.y=PI+sin(t*5-k+f.ph)*.8})});
    // right arm and sword: held low across the body at rest as in its picture, dragged behind when it walks, raised and swung in
    // a cleave, overhead in its final attack
    const R=M.arm[0],Lf=M.arm[1];let hx=14,hy=22,hz=44,tx=28,ty=-56,tz=6;const set=(a,b,c,d,e,f,k)=>{if(k<=0)return;hx=lerp(hx,a,k);hy=lerp(hy,b,k);hz=lerp(hz,c,k);tx=lerp(tx,d,k);ty=lerp(ty,e,k);tz=lerp(tz,f,k)};
    set(2,28,44,-62,52,2,S.wk);
    const tw=dW*1.9;set(30*cos(tw)-6,30*sin(tw),100,cos(tw)*42,sin(tw)*70,165,cl);
    if(sw>=0){const th=lerp(dS*1.9,-dS*1.55,sw),back=clamp((ck-.25)/.3);set(30*cos(th),30*sin(th),66,118*cos(th),118*sin(th),56,1-back)}
    set(4,6,120,-10,10,212,fw);set(0,6,114,-64,8,186,ft);if(stk>0){const k=clamp((1-stk)/.15);set(lerp(0,36,k),6,lerp(112,42,k),lerp(-64,128,k),6,lerp(184,3,k),Math.min(1,stk*4))}
    // when it falls, the sword hand lands on the ground beside it and the blade lies flat on it
    set(14,26,30,60,44,0,S.sg);if(fall>0){const a=inner(M,56,30,6),ax=a.x,ay=a.y,az=a.z,b=inner(M,150,64,0);set(ax,ay,az,b.x,b.y,b.z,fall)}
    // the blade never goes into the ground except when it is driven in at the end of its final attack; M.tip is its real end
    reach(M,R.sh,R.el,A1,A2,hx,hy,hz,-.4,.6,-.5);if(!M.tip)M.tip=new Vector3();VG.set(tx-hx,ty-hy,tz-hz);aboveGround(M,M.sword,M.blade+2,stk>0?-8:-1,VG,M.tip);
    if(fall>0){VC.crossVectors(VG,VU).normalize();VU.lerp(VC,fall).normalize()}R.hd.rotation.set(0,0,0);orient(M,R.hd,VG.x,VG.y,VG.z,VU.x,VU.y,VU.z);M.sword.quaternion.identity();
    // left arm and hook: hanging, whirled to throw, flying out to the one it hooks; on the grip in its final attack
    const two=Math.max(fw,ft,Math.min(1,stk*4));let lx=10,ly=-30,lz=48;const lset=(a,b,c,k)=>{if(k<=0)return;lx=lerp(lx,a,k);ly=lerp(ly,b,k);lz=lerp(lz,c,k)};
    lset(6,-36,90,hk);lset(40,-12,74,thr);lset(hx,hy-7,hz-8,two);lset(20,-36,24,S.sg);if(fall>0){const a=inner(M,50,-34,6);lset(a.x,a.y,a.z,fall)}reach(M,Lf.sh,Lf.el,A1,A2,lx,ly,lz,-.4,-.6,-.5);Lf.hd.rotation.set(0,.1,0);
    const hand=where(M,Lf.hd,6,0,0);H0.copy(hand);let px=hand.x,py=hand.y,pz=hand.z-14;
    if(hk>0){const a=t*(8+10*hk);px=hand.x+cos(a)*16*hk;py=hand.y-4*hk;pz=hand.z+sin(a)*16*hk-14*(1-hk)}
    if(thr>0){const D=clamp(M.rd||300,60,600);px=lerp(px,D,thr);py=lerp(py,0,thr);pz=lerp(pz,34,thr)}
    if(two>0){px=lerp(px,hand.x,two);py=lerp(py,hand.y,two);pz=lerp(pz,hand.z-6,two)}
    H1.set(px,py,pz);place(M,M.hook,px,py,pz+3);M.hook.rotation.set(0,0,0);if(thr>0)orient(M,M.hook,0,0,1,0,1,0);else orient(M,M.hook,1,0,0,0,1,0);
    stepLegs(M,S,()=>fall>0?{out:fall*14,up:fall*12}:{out:S.sg*3})}}

/* ---------- 8. Cyber Dread: a skull and a spine that a machine still drives. Red cables pull on it like tendons, black oil runs from its joints, and it moves in
   jerks. It plugs its tail into the ground in its final attack; the tail comes off when the rules cut it (tailCut) ---------- */
const CD={ink:0x120e18,blk:0x221e2a,dk:0x35303f,metal:0x575261,metal2:0x7c7788,light:0xa5a0ac,hi:0xd2ccd0,bone:0xb8ab98,cable:0x7a1c28,cable2:0xb8323a,grey:0x6e6a78,red:0xff3434,red2:0xff9a80,claw:0xb4604e,claw2:0xd88a70,claw3:0x78382f,tip:0xf0b89c,oil:0x0a0810,rust:0x8c4c34};
export function dread(M){const {motes}=M.J,I=M.inner,few=LITE.now;M.H=118;M.stride=46;M.lite=.42;
  const Z=74,HD=[9,-11,95],A1=26,A2=30,TL=12,CB=[],NC=few?9:14,CN=few?5:8;
  for(let i=0;i<NC;i++){const top=i%2===0,u=rnd(i+5)-.5;CB.push({top,p:top?[-10+rnd(i)*10,u*42,Z+12]:[-4+rnd(i)*8,u*28,Z-22],ph:rnd(i+9)*TAU,red:i%3!==1,L:(top?7.4:5.4)*8/CN,w:1.25+rnd(i+2)*.7,cu:.32+rnd(i+13)*.24})}
  const joints=B=>{const b=B.bone;b('b',null,[0,0,Z]);b('head','b',HD);b('jaw','head',[HD[0]-1,HD[1],HD[2]-6]);b('l1','head',[HD[0]+8,HD[1]+4,HD[2]+2]);b('l2','b',[13,22,Z+20]);
    for(const [n,s] of [['L',1],['R',-1]]){const y=s*24,z=Z+4;b('sh'+n,'b',[0,y,z]);b('el'+n,'sh'+n,[A1,y,z]);b('cw'+n,'el'+n,[A1+A2,y,z]);for(const [q,u] of [['u',1],['d',-1]]){b('p'+n+q,'cw'+n,[A1+A2+11,y,z+u*5]);b('q'+n+q,'p'+n+q,[A1+A2+25,y,z+u*8.6])}b('lid'+n,'b',[-7,s*10,Z+21])}
    for(let k=0;k<TL;k++)b('t'+k,'b',[0,0,Z]);CB.forEach((c,i)=>rope(B,'c'+i+'_','b',c.p,CN,c.L))};
  const steel=(p,n)=>{const w=mott(p,.55);return w>1.5?CD.rust:n[2]>.5?CD.light:n[2]<-.4?CD.dk:n[2]>.05?CD.metal2:CD.metal},limb=(p,n)=>{const w=mott(p,.6);return w>1.45?CD.rust:w<-1.5?CD.dk:n[2]>.4?CD.metal2:CD.metal},T=(B,b,r,o)=>B.tube(S,r,{chain:Array.isArray(b)?b:[b],...o});
  const HOT=new Set([CD.red,CD.red2]);
  const body=B=>{const joint=(b,x,y,z,r,w=1)=>{B.light(.32);B.ball(S,b,x,y,z,r,r*w,r,(p,n)=>ab(n[1])>.8?CD.light:fr((p[0]-x+p[2]-z)/3.6)<.18?CD.ink:CD.metal,14,2.2)};
    // the shoulders: a dented hull with seams and bolts
    B.light(.32);T(B,'b',[[-4,-26,Z+7,6,5],[-4,-22,Z+7,11,9],[-5,-12,Z+8,13.6,11],[-5,2,Z+9,14.4,12],[-4,14,Z+8,12.6,11],[-3,22,Z+7,10,9],[-3,27,Z+6,5,5]],{seg:26,k:30,ax:[0,1,0],n:2.6,side:[1,0,0],col:(p,n)=>ab(p[1]+13)<.7||ab(p[1]-10)<.7||ab(p[0]+4+p[1]*.1)<.6&&n[2]>.2?CD.ink:steel(p,n)});
    B.light(.4);for(let i=0;i<8;i++)B.ball(S,'b',-13+(i%4)*5,i<4?-15.4:12.4,Z+19-(i%4===3?1.8:0),1.1,1.1,.8,CD.hi,6);
    // the spine, in bone and steel, bare down the back, and the ribs with the red tendons strung between them
    for(let i=0;i<(few?7:11);i++){const z=Z+16-i*4.6,x=-13+ab(i-3)*.7+(i>6?(i-6)*1.5:0);B.light(.38);B.ball(S,'b',x,0,z,3.4,4.6,2.2,i%2?CD.bone:CD.metal2,10,2.6);horn(B,'b',[[x-2,0,z],[x-6,0,z+.6],[x-10,0,z-2]],1.7,(p,n,u)=>u>.6?CD.hi:i%2?CD.bone:CD.metal2,{seg:6,k:6});for(const s of [1,-1])horn(B,'b',[[x,s*3,z],[x-2,s*7,z+1]],1.4,CD.bone,{seg:5,k:4})}
    B.light(.26);T(B,'b',[[-5,0,Z+2,9,8],[-5,0,Z-8,7,6.6],[-6,0,Z-20,5,5],[-7,0,Z-31,3.6,3.6],[-6,0,Z-35,2,2]],{seg:14,k:14,ax:[0,0,-1],n:2.1,wav:(u,a)=>1+.08*sin(a*5+u*30),col:(p,n)=>fr(p[2]*.2+sin(p[1]*.6)*.3)<.35?CD.cable:CD.ink});
    for(let i=0;i<6;i++){const z=Z-3-i*4.8,w=15.4-i*1.7,x=10-i*1.3;for(const s of [1,-1]){B.light(.38);T(B,'b',[[-11+i*.6,s*2.6,z+3,1.5,1.4],[-7,s*w*.86,z+2.4,1.7,1.5],[2,s*w,z+.6,1.8,1.4],[x-1,s*w*.62,z-1.4,1.7,1.3],[x+.6,s*2.2,z-2.6,1.2,1]],{seg:8,k:15,n:2,side:[0,0,1],col:(p,n)=>n[2]>.35?CD.light:n[2]<-.3?CD.dk:CD.metal2});if(!few&&i<5){B.light(.4);T(B,'b',[[x-.6,s*(w*.5),z-1.6,.8,.8],[x-3.4,s*(w*.42),z-3.8,.5,.5],[x-1.6,s*(w*.36),z-6.2,.8,.8]],{seg:6,k:7,n:2,col:CD.cable2})}}}
    B.light(.42);T(B,'b',[[10.8,0,Z+1,2.6,1.6],[10.8,0,Z-9,1.9,1.5],[7,0,Z-22,1.5,1.3],[4,0,Z-30,.4,.5]],{seg:9,k:14,ax:[0,0,-1],n:2.4,col:(p,n)=>fr((p[2]-Z)/4.8)<.3?CD.ink:CD.metal2});
    // the neck: tendons and a hose
    B.light(.34);T(B,['b','head'],[[1,-6,Z+12,5.4,5,0],[4,-9,Z+15,4.4,4.2,.5],[5,-11,Z+17,4.6,4.6,1]],{seg:12,k:8,n:2.1,col:p=>fr(p[2]/2.6)<.4?CD.ink:CD.metal});for(const y of [-5,-1.6,3.4])T(B,['b','head'],[[8,-7+y*1.6,Z+9,.9,.9,0],[10,-10+y,Z+13,.8,.8,.5],[9.6,-11+y*.8,Z+17,.9,.9,1]],{seg:6,k:8,n:2,col:CD.cable2});
    // the skull: half of it plated over, a red lens where the left eye was
    const [hx,hy,hz]=HD,H=space([0,0,0],[hx,hy,hz],1.16),HT=(b,r,o)=>B.tube(H,r,{chain:[b],hot:HOT,...o}),sock=p=>p[0]>3&&(p[1]+3.7)**2/6.4+(p[2]-2)**2/6.8<1,nose=p=>p[0]>5&&ab(p[1])<1.3-(p[2]+3)*.34&&p[2]>-3.6&&p[2]<.4;
    B.light(.38);HT('head',[[0,0,-6.4,5,5.6],[.4,0,-4,6.4,7.4],[.2,0,-.4,7.8,8.2],[-.4,0,3.6,8.8,8.8],[-1.2,0,8,8.4,8.4],[-2,0,11.4,5.8,6.2],[-2.2,0,13,2,2.4]],{seg:34,k:30,ax:[0,0,1],n:2.2,egg:.07,col:(p,n)=>sock(p)||nose(p)?CD.ink:n[2]<-.75?CD.blk:p[1]>.8+sin(p[2]*.5)*.7?(ab(p[1]-1.8-sin(p[2]*.5)*.7)<.5||ab(p[2]-6.4)<.4?CD.ink:n[2]>.3?CD.light:CD.metal2):ab(p[1]+3+sin(p[2]*.8)*1.4)<.34&&p[2]>4.6?CD.ink:n[2]>.4?CD.hi:p[2]<-1?CD.bone:0xc8bca8});
    B.light(1,1);B.ball(H,'head',5.6,-3.7,2,1,1.1,1.1,CD.red2,8);B.light(.4);HT('head',[[4,4,2,4.6,4.6],[7,4,2,4.8,4.8],[8.4,4,2,4.4,4.4],[8.4,4,2,3.4,3.4],[6.6,4,2,3,3]],{seg:18,k:10,ax:[1,0,0],n:2,col:(p,n,u)=>u>.75?CD.ink:fr(Math.atan2(p[2]-2,p[1]-4)*1.27)<.12?CD.ink:CD.light});
    for(const [y,z] of [[6.6,7],[2,8.4],[5.4,-3]])B.ball(H,'head',5.6-ab(y-4)*.2,y,z,.9,1,1,CD.hi,6);horn(B,'head',[[-1,-7,1.4],[-3,-9.4,3],[-8,-10,7]],1.4,CD.metal2,{sp:H,seg:6,k:7});
    B.light(.46);for(let i=0;i<8;i++){const y=(i-3.5)*1.45,x=7.4-y*y*.13;T2(B,H,'head',x,y,-6,-1,1.9);T2(B,H,'jaw',x-.4,y,-9.6,1,1.7)}
    B.light(.36);HT('jaw',[[-1,6.8,-4,1.4,1.7],[3,6.2,-9.4,1.7,1.9],[6.4,3,-11,1.8,2],[7.2,0,-11.2,1.9,2.1],[6.4,-3,-11,1.8,2],[3,-6.2,-9.4,1.7,1.9],[-1,-6.8,-4,1.4,1.7]],{seg:10,k:20,n:2.5,side:[0,0,1],col:(p,n)=>ab(fr(p[1]/4.4)-.5)<.07?CD.ink:p[1]>0?CD.metal2:CD.bone});for(const s of [1,-1])HT('jaw',[[-1.4,s*7.4,-3.6,1.8,1],[-1.4,s*8.4,-3.6,1.6,1]],{seg:10,k:3,ax:[0,s,0],n:2,side:[1,0,0],col:CD.light});
    // the second eye: a lamp housing on its shoulder
    B.light(.36);T(B,'b',[[-9,22,Z+19,5,5],[-7,22,Z+19.6,9,9],[1,22,Z+20,11.4,11.4],[7,22,Z+20,11,11],[10,22,Z+20,9.4,9.4],[13,22,Z+20,9.6,9.6],[13.6,22,Z+20,8.6,8.6],[11.4,22,Z+20,7.6,7.6]],{seg:26,k:24,ax:[1,0,0],n:2.1,col:(p,n,u)=>u>.86?CD.ink:fr(Math.atan2(p[2]-Z-20,p[1]-22)*.955)<.06?CD.ink:u>.6&&u<.68?CD.dk:steel(p,n)});
    // missile racks with their lids
    for(const [n,s] of [['L',1],['R',-1]]){B.light(.32);T(B,'b',[[-14,s*10,Z+11,7.6,5.4],[-14,s*10,Z+20,7.6,5.4],[-14,s*10,Z+20.6,6.6,4.6]],{seg:12,k:7,ax:[0,0,1],n:5,side:[1,0,0],col:(p,q)=>q[2]>.7?CD.ink:steel(p,q)});B.light(1,1);for(let i=0;i<3;i++)B.ball(S,'b',-19+i*5,s*10,Z+20.6,1.5,2.4,1.2,CD.red,8);B.light(.36);T(B,'lid'+n,[[-14,s*10,Z+21.4,8,5.8],[-14,s*10,Z+23,8,5.8],[-14,s*10,Z+23.6,7,5]],{seg:12,k:5,ax:[0,0,1],n:5,side:[1,0,0],col:(p,q)=>fr((p[0]+20)/4)<.2?CD.dk:CD.light});B.light(.5);for(let i=0;i<4;i++)B.ball(S,'b',-19.4,s*(5+i*.1),Z-1-i*3.4,1,3.4,1,i%2?CD.red2:CD.cable2,7)}
    // arms: pistons and tendons that end in a crab's claw the colour of raw meat
    for(const [n,s] of [['L',1],['R',-1]]){const Y=s*24,z=Z+4,E=A1,W=A1+A2,a='sh'+n,e='el'+n,c='cw'+n;joint(a,0,Y,z,8.6);B.light(.34);T(B,a,[[4,Y,z,5.6,5.6],[7,Y,z,7,7],[14,Y,z,6,6.4],[19,Y,z,6.8,7],[21,Y,z,5,5]],{seg:16,k:14,n:2.6,col:(p,q)=>ab(p[0]-10)<.5||ab(p[0]-17)<.5?CD.ink:limb(p,q)});for(const u of [1,-1]){T(B,[a,e],[[4,Y+u*5.4,z+4.4,1.1,1.1,0],[15,Y+u*6.4,z+6,1.1,1.1,0],[E+1,Y+u*5.4,z+6.6,1.1,1.1,.5],[E+12,Y+u*4.6,z+4.6,1.1,1.1,1]],{seg:7,k:14,n:2,col:u>0?CD.cable2:CD.grey});B.light(.46);T(B,a,[[7,Y+u*3.6,z-6.4,1.5,1.5],[13,Y+u*3.6,z-6.8,1.5,1.5],[13.4,Y+u*3.6,z-6.8,.9,.9],[22,Y+u*3.6,z-6,.9,.9]],{seg:7,k:8,n:2,col:(p,q,v)=>v>.55?CD.hi:CD.dk});B.light(.34)}
      joint(e,E,Y,z,7);B.light(.34);T(B,e,[[E+3,Y,z,4.4,4.6],[E+7,Y,z,6.6,6.8],[E+16,Y,z,5.4,5.8],[E+22,Y,z,4.4,4.6],[E+27,Y,z,5.2,5.2]],{seg:15,k:16,n:2.5,col:(p,q)=>ab(p[0]-E-11)<.5||p[0]>E+21&&fr((p[0]-E)/2.4)<.4?CD.ink:limb(p,q)});T(B,e,[[E+6,Y+s*6,z-1,1.3,1.3],[E+16,Y+s*7.4,z-2,1.2,1.2],[E+27,Y+s*5,z-1,1.3,1.3]],{seg:7,k:12,n:2,col:CD.cable2});
      B.light(.36);T(B,c,[[W-3,Y,z,5.4,5.6],[W+1,Y,z,8.6,8],[W+7,Y,z,9.6,8.8],[W+12,Y,z,8.4,8],[W+14,Y,z,5,6]],{seg:16,k:13,n:2.5,col:(p,q)=>{const w=mott(p,.7);return w>1.1?CD.claw2:w<-1.2?CD.claw3:q[2]>.5?CD.claw2:CD.claw}});B.light(.42);B.ball(S,c,W+6,Y,z+8,3.6,3.6,1.8,(p,q)=>(p[0]-W-6)**2+(p[1]-Y)**2<2.6?CD.ink:CD.light,10);
      for(const [q,u] of [['u',1],['d',-1]]){const w=u>0?1:.82;B.light(.4);T(B,'p'+n+q,[[W+9,Y,z+u*4,4,4],[W+13,Y,z+u*7.4,5*w,4.6*w],[W+20,Y,z+u*9.4,4.6*w,4.2*w],[W+25,Y,z+u*9,4*w,3.8*w]],{seg:12,k:10,n:2.3,col:(p,k)=>mott(p,.8)>1.1?CD.claw3:k[2]*u>.2?CD.claw2:CD.claw});B.ball(S,'q'+n+q,W+25,Y,z+u*8.8,3.6,4.4,3.6,CD.dk,10);
        T(B,'q'+n+q,[[W+25,Y,z+u*8.6,3.8*w,3.8*w],[W+31,Y,z+u*8.6,4*w,4.2*w],[W+38,Y,z+u*5.6,3*w,3.2*w],[W+43,Y,z+u*1.6,1.7,1.8],[W+45,Y,z-u*1.6,.1,.1]],{seg:12,k:15,n:2.2,col:(p,k,v)=>v>.8?CD.tip:v>.6?CD.claw2:k[2]*u>.3?CD.claw2:mott(p,.8)>1?CD.claw3:CD.claw});for(let i=0;i<4;i++)horn(B,'q'+n+q,[[W+28+i*3.4,Y,z+u*(5.6-i*.7)],[W+28.6+i*3.4,Y,z+u*(3-i*.7)]],1.1,CD.tip,{seg:5,k:3})}
      // oil that runs from the joints
      drip(B,a,[2,Y,z-7.6],7,CD.oil,1.2);drip(B,e,[E,Y+2,z-6],5,CD.oil,1);drip(B,c,[W+4,Y-2,z-7.4],9,CD.oil,1.1)}
    B.light(.2);for(const [x,y,z,L] of [[8,-6,Z-3,10],[4,8,Z-12,13],[-8,-2,Z-30,9],[2,-9,Z-16,7]])drip(B,'b',[x,y,z],L,CD.oil,1.2);drip(B,'jaw',[hx+7,hy-2,hz-14],6,CD.oil,1);
    // the tail: more spine, with a plug at its end
    for(let k=0;k<TL;k++){const w=1-k*.045;if(k===TL-1){B.light(.46);T(B,'t'+k,[[-3.4,0,Z,2.6,2.6],[-1,0,Z,3.4,3.4],[1.6,0,Z,3.2,3.2],[2.2,0,Z,2.4,2.4]],{seg:10,k:7,ax:[1,0,0],n:2.4,col:CD.hi});for(const [y,z] of [[1.3,1],[-1.3,1],[0,-1.4]])horn(B,'t'+k,[[2,y,Z+z],[7,y,Z+z]],.7,CD.red2,{seg:5,k:3});continue}
      B.light(.36);T(B,'t'+k,[[-4,0,Z,2*w,2*w],[-2.4,0,Z,3.7*w,3.4*w],[1,0,Z,3.9*w,3.6*w],[2.6,0,Z,2.6*w,2.6*w],[4,0,Z,2*w,2*w]],{seg:11,k:9,ax:[1,0,0],n:2.3,col:(p,n)=>ab(p[0]+.6)<2.2?(k%2?CD.bone:n[2]>.2?CD.light:CD.metal2):CD.ink});horn(B,'t'+k,[[0,0,Z+2.6],[-2,0,Z+6*w],[-5,0,Z+8*w]],1.5*w,(p,n,u)=>u>.6?CD.hi:CD.metal2,{seg:6,k:6})}B.light()};
  const T2=(B,H,b,x,y,z,u,L)=>B.tube(H,[[x,y,z,.62,.6],[x+.1,y,z+u*L*.7,.66,.6],[x+.1,y,z+u*L,.4,.4]],{chain:[b],seg:6,k:4,n:2.6,ax:[0,0,u],col:CD.bone});
  const cables=B=>{CB.forEach((c,i)=>{B.light(.38);ropeSkin(B,Array.from({length:CN},(_,k)=>'c'+i+'_'+k),c.p,c.L,u=>c.w,(p,n,u)=>c.red?(fr(u*CN*1.5)<.12?CD.ink:n[2]>.3?CD.cable2:CD.cable):fr(u*CN*3)<.34?CD.blk:CD.grey,{seg:7,k:few?10:20})});B.light()};
  const lens=B=>{const [hx,hy,hz]=HD,eye=(b,x,y,z,r)=>{B.light(1,1);B.ball(S,b,x,y,z,r*.55,r,r,(p,n)=>{const d=Math.hypot(p[1]-y,p[2]-z)/r;return d<.26?0xfff0e4:d<.55?CD.red2:d<.86?CD.red:0xa00e18},few?12:18,2)};eye('l1',hx+8.4,hy+4.64,hz+2.3,3.9);eye('l2',12.6,22,Z+20,7.2);B.light()};
  const j=onBones(M,'boss:Cyber Dread',joints,{body,cables,lens},170);
  M.body=j.b;M.head=j.head;M.jaw=j.jaw;M.lens=j.l1;M.lmat=M.mat.lens;M.arm=['L','R'].map((n,i)=>({sh:j['sh'+n],el:j['el'+n],cw:j['cw'+n],f:[[j['p'+n+'u'],j['q'+n+'u'],1],[j['p'+n+'d'],j['q'+n+'d'],-1]],s:i?-1:1}));M.pods=[j.lidL,j.lidR];M.lit=0;const cab=CB.map((_,i)=>Array.from({length:CN},(_,k)=>j['c'+i+'_'+k])),tail=Array.from({length:TL},(_,k)=>j['t'+k]);
  M.ts=Array.from({length:TL},()=>({x:0,y:0,z:0,p:0,yw:0,l:6.6,w:1}));
  motes(M.root,24,(i,t,r,h)=>{if(h.still)return;
    if(i<8){if(!(h.over||M.lit>.1)||h.act==='die')return;const q=fr(t*1.4+i/8);r.x=-24-q*10;r.y=(i-3.5)*3;r.z=74+q*30;r.s=(i%2?2.6:1.6)*(1-q)+.3;r.c=M.lit>.1?0xff3a3a:i%2?0xff8a40:0x8a8494;return}
    if(i<14){const k=(t-M.ev.missileLock)/.7;if(k<0||k>=1)return;const n=i-8,s=n%2?1:-1;r.x=-12+k*60;r.y=s*(10+k*20*(n>>1));r.z=94+k*80-k*k*40;r.s=3*(1-k*.5);r.c=n%3?0xff6a40:0xffe0a0;return}
    if(M.cutT===undefined||h.act==='die')return;const q=fr(t*2+i*.3),e=M.ts[2];r.x=e.x-q*4;r.y=e.y+(rnd(i)-.5)*8;r.z=74+e.z+q*8-q*q*16;r.s=1.8*(1-q)+.3;r.c=i%2?0xffd070:0x9fe8ff});
  M.pose=(h,S)=>{const {t,tel,act,die}=S,ev=M.ev,fw=S.fin===0?S.fq:0,ft=S.fin===1?S.fq:0,hot=h.over?1:0,fall=die>0?clamp(die/.6):0,tt=h.still?0:t;
    const gd=act==='cyberGrid'?tel:0,gk=clamp(1-(t-ev.cyberGrid)/.35),ml=act==='missileLock'?tel:0,fire=clamp(1-(t-ev.missileLock)/.4),sl=act==='slam'?tel:0,crash=clamp(1-(t-ev.slam)/.4);
    M.lit+=((S.fin>=0?Math.min(1,S.fin===1?1:S.fq*1.6):0)-M.lit)*S.ez(4);
    // it hovers in jerks: the bob holds and snaps, it lurches forward step by step, the head twitches to new places
    const st=TAU/6,u=fr(S.ph/st);S.ph=(Math.floor(S.ph/st)+Math.min(1,u*(hot?3.4:2.5)))*st;
    I.position.z+=sin(Math.floor(tt*6)/6*2.3)*2.6+6*gd-4*ml-12*M.lit+6*sl-8*crash-8*S.sg-fall*fall*58;I.rotation.y+=-.08*gd+.1*ml-.25*sl+.22*crash+.12*M.lit+.15*S.sg+fall*.5;
    const jt=Math.floor(tt*(hot?2.6:1.5)),tw=fall>0?0:1-Math.max(gd,ml,M.lit);M.head.rotation.set((rnd(jt+3)-.5)*.3*tw+sin(t*40)*.03*S.sg,(rnd(jt+7)-.5)*.34*tw+.3*S.sg+.3*fall-.2*Math.max(sl,ft),(rnd(jt)-.5)*.7*tw+sin(t*6)*.5*gd);
    M.jaw.rotation.y=Math.max(.05,(rnd(jt+11)<.3?.3:0)*tw,sl*.5,gd*.3,ft*.7+(ft>0?sin(t*30)*.06:0),fw*.4,S.ht*.4,fall*.6);
    const bl=1+.2*gd+.25*M.lit+.2*ft+.05*sin(t*9);M.lens.scale.setScalar(Math.max(.05,bl*(1-fall*.9)));j.l2.scale.setScalar(Math.max(.05,bl*(1-fall*.9)));M.lmat.userData.flash.value=Math.max(S.hf,.12*gd+.16*gk+.1*ml+M.lit*.14+ft*.1);
    M.pods.forEach(o=>{o.rotation.y=Math.max(ml*1.25,fire*1.25)*(1-fall)});
    // its cables turn red hot when its lights go out, and when it overheats
    const cr=Math.max(M.lit,hot*(.4+.3*sin(t*12)));M.mat.cables.color.setRGB(1+cr*1.5,1-cr*.35,1-cr*.35);
    cab.forEach((R,i)=>{const c=CB[i],jk=sin(Math.floor(tt*6)/6*3+c.ph)*.06,pull=.12*S.wk*sin(S.ph+c.ph)+.25*Math.max(sl,gd);bend(R,(k,r)=>{const q=k*8/CN;if(c.top){r.p=-1.4+q*c.cu+jk-pull*.4;r.y=PI+c.p[1]*.03+sin(c.ph)*.5}else{r.p=PI/2-.2+sin(tt*2+c.ph-q)*.13-q*.05;r.y=c.p[1]>0?PI/2+.7:-PI/2-.7}})});
    // claws held out at its sides, one lower as in its picture, pulling it along in turns, planted for the grid, raised to slam
    for(const a of M.arm){const s=a.s,w=S.ph+(s>0?PI:0);let tx=s>0?26:30,ty=s>0?46:-48,tz=s>0?46:60;const set=(x,y,z,k)=>{if(k<=0)return;tx=lerp(tx,x,k);ty=lerp(ty,y,k);tz=lerp(tz,z,k)};
      set(30+sin(w)*12,s*44,42+Math.max(0,cos(w))*14,S.wk);set(46,s*42,8,gd);set(24,s*34,74,ml);set(24,s*28,110,sl);set(56,s*18,8,crash);set(40,s*52,4,M.lit);set(26,s*40,24,S.sg);set(40,s*50,-6,fall);
      reach(M,a.sh,a.el,A1,A2,tx,ty,tz,.2,s*.9,.6);const dn=Math.max(gd,crash,M.lit,fall)*.9;orient(M,a.cw,1-dn*.6,s*.18,-.3-dn,-s*.5,.86,0);const snap=Math.max(0,sin(Math.floor(tt*4)/4*5+s))*.3,open=Math.max(.16+snap*(1-dn),sl*.9,M.lit*.6,S.sg*.7,fall*.8,ml*.5)*(1-crash*.8);a.f.forEach(([p,q,u])=>{p.rotation.y=-u*open*.62;q.rotation.y=u*(.18-open*.3)})}
    // the tail: hanging and trailing on the ground, plugged into it in its final attack, cut off when the rules say so
    if(!h.tailCut)M.cutT=undefined;else if(M.cutT===undefined){M.cutT=t;M.cutAt=M.ts.map(s=>({x:s.x,y:s.y,z:s.z,yw:s.yw}))}
    const gz=-(74+I.position.z),cut=M.cutT===undefined?-1:t-M.cutT;let x=-6,y=0,z=-32;
    for(let k=0;k<M.ts.length;k++){const s=M.ts[k],sway=sin(Math.floor(tt*5)/5*1.6-k*.5)*.18*(1-M.lit),L=6.6-k*.12;let pp=lerp(1.25-k*.1+sin(tt*1.7-k*.4)*.05,-.45+k*.22,M.lit),yw=PI+sway;
      if(fall>0)yw+=fall*.4*sin(k);const lim=k<M.ts.length-2||M.lit<.5?gz+2.4:-1e9;if(z-sin(pp)*L<lim)pp=Math.asin(clamp((z-lim)/L,-1,1));
      const cp=cos(pp);s.p=pp;s.yw=yw;s.w=1;s.x=x+cp*cos(yw)*L/2;s.y=y+cp*sin(yw)*L/2;s.z=z-sin(pp)*L/2;x+=cp*cos(yw)*L;y+=cp*sin(yw)*L;z-=sin(pp)*L;
      if(cut>=0&&k>=3){const o=M.cutAt[k],f=clamp(cut/.5);s.x=o.x-f*8;s.y=o.y+f*(k-3)*1.2;s.z=lerp(o.z,gz+2.4,f*f);s.p=lerp(s.p,0,f);s.yw=o.yw;s.w=1-clamp((cut-3)/.6)}
      const b=tail[k];b.position.set(s.x,s.y,s.z);b.rotation.set(0,s.p,s.yw,'ZYX');b.scale.setScalar(Math.max(1e-3,s.w))}}}

/* ---------- 9. Void Weaver: tall, thin and many-armed, in a coat with the night inside. It pulls its threads out of its own open chest, and four more arms unfold
   from its back when it strikes ---------- */
const VW={ink:0x0c0618,dk:0x24134a,skin:0x6a4ca4,skin2:0x8a68c6,skin3:0xb394e4,deep:0x452c78,robe:0x2c1a58,robe2:0x3e2676,robe3:0x543492,blue:0x4c5ca4,blue2:0x7c90d4,blue3:0xaebcf0,night:0x140a34,neb:0x5a1e8c,neb2:0xa03cc8,pink:0xe86ae8,pink2:0xffb4fa,star:0xfdf0ff,gem:0xff5ee0};
export function weaver(M){const {piece,motes}=M.J,I=M.inner,few=LITE.now;M.H=146;M.stride=80;
  const TZ=92,HD=[2,0,137],RN=10,HG=8.6,AR=[['A',1,1],['B',-1,1],['C',1,0],['D',-1,0]],BK=[['E',1,0],['F',-1,0],['G',1,1],['H',-1,1]],NR=few?10:16,RG_=[];
  const ax=i=>-6*i/(RN-1);for(let i=0;i<NR;i++){const a=(i+.5)/NR*TAU;if(ab(a>PI?a-TAU:a)<.34)continue;RG_.push({a,p:[-6+cos(a)*16.4,sin(a)*27,TZ-4-HG*(RN-1)-3],ph:rnd(i+60)*TAU,L:4.6+rnd(i)*2.4,w:7.4*16/NR*.72})}
  const joints=B=>{const b=B.bone;b('tor',null,[0,0,TZ]);b('gem','tor',[10.4,0,TZ+15]);b('rib0','tor',[6,3,TZ+3]);b('rib1','tor',[6,-3,TZ+3]);b('head','tor',HD);for(let i=0;i<RN;i++)b('r'+i,i?'r'+(i-1):'tor',[0,0,TZ-4-HG*i]);b('star',null,[0,0,0]);
    for(const [n,s,up] of AR){const y=s*(up?15:12),z=TZ+(up?26:10),L=up?22:20;b('sh'+n,'tor',[0,y,z]);b('el'+n,'sh'+n,[L,y,z]);b('hd'+n,'el'+n,[2*L,y,z]);for(let f=0;f<4;f++){b('f'+n+f,'hd'+n,[2*L+4,y+(f-1.5)*1.5,z]);b('g'+n+f,'f'+n+f,[2*L+10.4,y+(f-1.5)*1.5,z])}}
    for(const [n,s,up] of BK){const y=s*6,z=TZ+(up?30:20);b('sh'+n,'tor',[-7,y,z]);b('el'+n,'sh'+n,[19,y,z]);b('hd'+n,'el'+n,[47,y,z])}RG_.forEach((q,i)=>rope(B,'g_'+i+'_','r'+(RN-1),q.p,3,q.L))};
  const T=(B,b,r,o)=>B.tube(S,r,{chain:Array.isArray(b)?b:[b],...o}),skin=(p,n)=>{const w=mott(p,.4);return n[2]>.45||w>1.5?VW.skin3:n[2]<-.4||w<-1.6?VW.deep:n[2]>0?VW.skin2:VW.skin},arm=(p,n)=>{const w=mott(p,.5);return w>1.35?VW.skin3:w<-1.45?VW.deep:n[2]>.3?VW.skin2:VW.skin};
  const rows=Array.from({length:RN+1},(_,i)=>{const u=i/RN;return[ax(Math.min(i,RN-1)),0,TZ-4-HG*i,lerp(13.4,28,u*.72+u*u*.28),lerp(8.8,17,u)]});
  const body=B=>{
    /* the coat: folds down to a torn blue hem, open in front on a night full of stars */
    const open=(u,a)=>ab(((a-PI/2+PI)%TAU+TAU)%TAU-PI)<.42+.2*u,edge=(u,a)=>ab(((a-PI/2+PI)%TAU+TAU)%TAU-PI)<.56+.2*u,FN=few?8:12;
    B.light(.34);T(B,Array.from({length:RN},(_,i)=>'r'+i),rows.map((r,i)=>[...r,i]),{seg:few?40:72,k:few?12:20,ax:[0,0,-1],n:2.1,wav:(u,a)=>open(u,a)?.9:1+(.03+.07*u)*sin(a*FN)+.02*sin(a*5+u*4),col:(p,n,u,a)=>{if(open(u,a)){const c=sin(p[2]*.13+sin(p[1]*.3)*1.4)+sin(p[1]*.34-p[2]*.07);return c>1.25?VW.neb2:c>.5?VW.neb:VW.night}if(edge(u,a))return u>.62?VW.blue3:VW.blue2;const f=sin(a*FN);return u>.66+.05*sin(a*9)?(f<-.4?VW.blue:f>.7?VW.blue3:VW.blue2):f<-.65?VW.dk:f>.75?VW.robe3:f>0?VW.robe2:VW.robe}});
    // stars in it, and down the coat
    B.light(1,1);for(let i=0;i<(few?20:64);i++){const front=i%3<2,u=rnd(i+3),a=front?(rnd(i+8)-.5)*(.7+u*.34):(rnd(i+9)-.5)*4.6+PI,r=Math.min(RN-1,Math.floor(u*RN)),A=lerp(13.4,28,u*.72+u*u*.28)*(front?.93:1.05),b=lerp(8.8,17,u)*(front?.93:1.05),s=(rnd(i+17)<.25?1:.5)*(front?1.1:.9);B.ball(S,'r'+r,-6*u+cos(a)*b,sin(a)*A,TZ-4-u*HG*RN,s*.6,s,s,i%4===1?VW.pink2:i%7===3?VW.pink:VW.star,few?5:6)}
    // hem
    B.light(.36);RG_.forEach((q,i)=>{const N=[0,1,2].map(k=>'g_'+i+'_'+k),R=[];for(let r=0;r<=6;r++){const u=r/6;R.push([-1,-.36,.36,1].map((v,c)=>[q.p[0]+u*3*q.L,q.p[1]+v*q.w*(1-u*u*.86),q.p[2]+(1-v*v)*.8,Math.max(0,u*3-.5)]))}B.sheet(S,R,{chain:N,col:(r,c)=>c===1?VW.blue2:(i+r)%4===0?VW.robe3:VW.blue})});
    // the chest: ribs that open like a cage on a light, its threads wound round them
    B.light(.32);T(B,'tor',[[0,0,TZ-8,12.6,8.4],[0,0,TZ-2,11.4,7.6],[0,0,TZ+5,12.4,8.6],[0,0,TZ+13,14.6,9.4],[-1,0,TZ+20,16.4,9],[-1,0,TZ+26,13,7.6],[-1,0,TZ+30,7,6]],{seg:32,k:26,ax:[0,0,1],n:2.2,col:(p,n)=>p[0]>3&&ab(p[1])<6.4-ab(p[2]-TZ-4)*.5?VW.ink:p[0]>2&&ab(p[1])<8.4-ab(p[2]-TZ-6)*.24&&p[2]<TZ+24?skin(p,n):ab(p[1])>12?VW.robe3:VW.robe2});
    B.light(1,1);B.ball(S,'tor',5.4,0,TZ+4,2.6,4.6,6.6,(p,n)=>mott(p,1.1)>.5?VW.pink2:VW.neb2,12);B.light(.44);for(const [b,s] of [['rib0',1],['rib1',-1]])for(let i=0;i<5;i++){const z=TZ+10-i*3;T(B,b,[[4,s*7.4,z+1.4,1.1,1],[8.4,s*6.4,z+.4,1.05,.95],[10.6,s*3,z-.8,.95,.85],[10.8,s*.5,z-1.4,.2,.2]],{seg:7,k:9,n:2,side:[0,0,1],col:(p,n)=>n[2]>.2?VW.skin3:VW.skin2})}
    if(!few){B.light(1,1);for(let i=0;i<5;i++)T(B,'tor',[[9.4,-7+i,TZ+9-i*3.4,.3,.3],[11,-1+i*.4,TZ+7-i*3,.26,.26],[9.6,6-i*.4,TZ+10.4-i*3.6,.3,.3]],{seg:5,k:8,n:2,col:VW.pink2})}
    // the collar: tall wings of cloth behind the head, edged in blue
    for(const s of [1,-1]){const G=[];for(let i=0;i<=5;i++){const u=i/5,r=[];for(let q=0;q<=6;q++){const v=q/6,a=lerp(2.9,.36,v);r.push([-3+cos(a)*(8.6+u*13)+u*3,s*sin(a)*(10+u*13.6)+s*.6,TZ+24+u*(30-v*v*19)+sin(v*PI)*2*u,0])}G.push(r)}B.light(.36);B.sheet(S,G,{chain:['tor'],col:(i,q)=>i===4?VW.blue2:q===5?VW.blue3:(i+q)%4===1?VW.robe3:i<1?VW.robe:VW.robe2});horn(B,'tor',[[14,s*8.4,TZ+34],[17,s*11.4,TZ+37],[19,s*15,TZ+41]],1.6,VW.blue2,{seg:6,k:7});
      // pauldrons like folded petals
      for(let i=0;i<3;i++)horn(B,'tor',[[-1+i*2,s*12,TZ+27-i*2.4],[-1+i*2,s*(20-i),TZ+29-i*4],[-2+i*2,s*(28-i*2.4),TZ+25-i*6.4]],5.4-i*.8,(p,n,u)=>u>.86?VW.blue3:n[2]>.5?VW.robe3:VW.robe2,{seg:11,k:9,flat:1.5,side:[1,0,0],fat:1.3})}
    // the neck, long and corded, and the head: a high skull, black almond eyes, a mark on the brow, almost no mouth
    B.light(.36);T(B,['tor','head'],[[-1,0,TZ+26,5.4,5,0],[0,0,TZ+32,3.3,3.3,.2],[.6,0,TZ+38,3,3,.7],[1,0,TZ+42,3.4,3.6,1]],{seg:12,k:12,n:2,col:(p,n)=>fr(Math.atan2(p[1],p[0])*1.3)<.22?VW.deep:skin(p,n)});
    const [hx,,hz]=HD,eye=p=>{const y=ab(p[1])-4.2,z=p[2]-hz-2,u=y*.86+z*.5,v=z*.86-y*.5;return p[0]>hx+3&&u*u/11+v*v/3.2<1},rim=p=>{const y=ab(p[1])-4.2,z=p[2]-hz-2,u=y*.86+z*.5,v=z*.86-y*.5;return p[0]>hx+3&&u*u/16+v*v/6<1};
    B.light(.38);T(B,'head',[[hx+4.6,0,hz-10,1.4,1.4],[hx+4,0,hz-9,3,3],[hx+2.6,0,hz-6,5,5.2],[hx+1.4,0,hz-2,7,7.4],[hx,0,hz+3,8.8,9.2],[hx-1.4,0,hz+8,9.8,10.4],[hx-3,0,hz+13,9.2,9.8],[hx-4.4,0,hz+17,6.2,6.8],[hx-5,0,hz+19,2.4,2.6]],{seg:36,k:40,ax:[0,0,1],n:2.1,egg:.06,col:(p,n)=>eye(p)?VW.ink:rim(p)?VW.deep:p[0]>hx+6&&ab(p[2]-hz+6.8+ab(p[1])*.12)<.36&&ab(p[1])<2.4?VW.ink:p[0]>hx&&(p[1]**2+(p[2]-hz-9)**2<8.4)&&((p[1]-1.2)**2+(p[2]-hz-9)**2>5)?VW.pink:p[0]>hx+6&&ab(p[1])<.9&&ab(p[2]-hz+3)<.5?VW.deep:skin(p,n)});
    B.light(1,1);for(const s of [1,-1]){B.ball(S,'head',hx+8.6,s*3.7,hz+2.4,.5,.55,.55,VW.star,6);for(let i=0;i<(few?2:5);i++)B.ball(S,'head',hx-1-i*1.8,s*(9.4-i*.3),hz+6+i*2.4,.45,.4,.5,VW.pink2,5)}
    // arms: four of its own, with fingers that never keep still
    for(const [n,s,up] of AR){const y=s*(up?15:12),z=TZ+(up?26:10),L=up?22:20,ch=['sh'+n,'el'+n,'hd'+n];B.light(.38);T(B,ch,[[-3,y*.9,z,3.6,3.6,0],[3,y,z,3.7,3.7,0],[L*.6,y,z,2.4,2.5,0],[L,y,z,2.9,3,.5],[L*1.3,y,z,2.5,2.6,1],[L*1.75,y,z,1.6,1.7,1],[L*2,y,z,1.9,1.5,1.6],[L*2+4,y,z,3.3,1.4,2],[L*2+6,y,z,2.8,1,2]],{seg:12,k:22,n:2.1,col:arm});
      B.light(.34);T(B,ch[0],[[-2,y*.94,z,5.4,5.4],[4,y,z-.4,5.8,5.8],[L*.55,y,z-1.4,6.4,7.4],[L*.8,y,z-2.8,7.4,9.6]],{seg:18,k:10,n:2.1,wav:(u,a)=>1+.08*u*sin(a*7),col:(p,q,u)=>u>.84?VW.blue3:u>.72?VW.blue:sin(p[0]*.6+q[1]*4)<-.4?VW.robe:VW.robe2});
      for(let f=0;f<4;f++){const Y=y+(f-1.5)*1.5,x=2*L+4;B.light(.42);T(B,['f'+n+f,'g'+n+f],[[x-.6,Y,z,.95,.9,0],[x+3,Y,z,.7,.7,.2],[x+6.4,Y,z,.86,.86,.6],[x+9,Y,z,.6,.6,1],[x+15,Y,z,.06,.06,1]],{seg:6,k:11,n:2,col:(p,q,u)=>u>.74?VW.pink2:q[2]>.2?VW.skin3:VW.skin2})}}
    // the four on its back: thin as a spider's
    for(const [n,s,up] of BK){const y=s*6,z=TZ+(up?30:20);B.light(.36);T(B,['sh'+n,'el'+n,'hd'+n],[[-9,y,z,1.9,1.9,0],[-4,y,z,2.2,2.2,0],[8,y,z,1.3,1.4,0],[19,y,z,1.9,2,.5],[23,y,z,1.4,1.5,1],[44,y,z,1,1.1,1],[48,y,z,1.4,1.2,2]],{seg:8,k:22,n:2,col:(p,q)=>fr(p[0]*.12)<.14?VW.deep:arm(p,q)});horn(B,'el'+n,[[18,y,z+1],[14,y,z+5],[8,y,z+7]],1.2,VW.skin3,{seg:6,k:6});for(let f=0;f<3;f++)horn(B,'hd'+n,[[47,y,z],[52,y+(f-1)*3,z-.6],[58,y+(f-1)*4.4,z-4]],1,(p,q,u)=>u>.6?VW.pink2:VW.skin2,{seg:6,k:8})}B.light()};
  const gem=B=>{B.light(1,1);B.gem('gem',[10,0,TZ+15],[1,0,0],3.4,4.4,(i,u)=>u>1?0xffffff:u?(i%2?VW.gem:VW.pink2):VW.neb2,{n:4,tip:.6,cut:0,root:.6});B.light()};
  const star=B=>{B.light(1,1);for(const [d,L] of [[[0,1,0],19],[[0,-1,0],19],[[0,0,1],19],[[0,0,-1],19],[[1,0,0],9],[[-1,0,0],9],[[0,1,1],8],[[0,1,-1],8],[[0,-1,1],8],[[0,-1,-1],8]])B.gem('star',[0,0,0],d,L,2.4,(i,u)=>u>1?VW.pink:u?VW.pink2:VW.star,{n:4,tip:.94,root:1,cut:0,off:[0,0]});B.ball(S,'star',0,0,0,3.6,3.6,3.6,VW.star,10);B.light()};
  const j=onBones(M,'boss:Void Weaver',joints,{body,gem,star},200);
  M.body=j.tor;M.head=j.head;M.rings=Array.from({length:RN},(_,i)=>j['r'+i]);M.gem=j.gem;M.gmat=M.mat.gem;M.star=j.star;M.smat=M.mat.star;
  M.arm=AR.map(([n,s,up])=>({sh:j['sh'+n],el:j['el'+n],hd:j['hd'+n],s,up,l1:up?22:20,l2:up?22:20,f:[0,1,2,3].map(f=>[j['f'+n+f],j['g'+n+f]])}));const back=BK.map(([n,s,up])=>({sh:j['sh'+n],el:j['el'+n],hd:j['hd'+n],s,up})),rags=RG_.map((_,i)=>[0,1,2].map(k=>j['g_'+i+'_'+k]));
  /* its threads: from the open chest to the upper hands while it strings them */
  const TH=few?5:9,HA=[new Vector3(),new Vector3()],C0=new Vector3();M.thr=0;
  piece(I,TH*4,k=>k%3?VW.pink:VW.pink2,(k,t,Q)=>{const w=M.thr;if(w<=.02){Q.scale.setScalar(1e-4);return}const s=k%4,e=HA[s&1],i=(k/4)|0,at=u=>VA.set(lerp(C0.x,e.x,u*w)+sin(u*PI)*3,lerp(C0.y,e.y,u*w)+(s>1?1:-1)*sin(u*PI)*3*(1+.4*sin(t*9+s)),lerp(C0.z,e.z,u*w)-sin(u*PI)*(4+2*sin(t*7+s*2)));VB.copy(at(i/TH));VC.copy(at((i+1)/TH));const d=VB.distanceTo(VC);Q.position.lerpVectors(VB,VC,.5);VC.sub(VB);Q.rotation.set(0,Math.atan2(-VC.z,Math.hypot(VC.x,VC.y)),Math.atan2(VC.y,VC.x));Q.scale.set(d*1.06,.55,.55)});
  M.orbAt=new Vector3();
  motes(M.root,26,(i,t,r,h)=>{if(h.still||h.act==='die')return;
    if(i<10){const a=t*2.2+i/10*TAU,o=M.star.position,s=M.star.scale.x,R=(14+3*sin(t*3+i))*s;r.x=o.x+cos(a)*R*.5;r.y=o.y+sin(a)*R;r.z=o.z+sin(a*2)*4*s;r.s=(i%3?1.2:2)*Math.min(2,s);r.c=i%2?0xfce8ff:0xf090f0;return}
    if(i<18){const q=fr(t*.4+i*.21);r.x=(rnd(i)-.3)*30;r.y=(rnd(i+5)-.5)*60;r.z=10+q*120;r.s=1.6*(1-q)+.3;r.c=i%2?0xf2a6f2:0xb8a0ff;return}
    const k=M.orbK||0;if(k<=0)return;const n=i-18,a=t*5+n/8*TAU,o=M.orbAt;r.x=o.x+cos(a)*4*k;r.y=o.y+sin(a)*4*k;r.z=o.z+sin(a*1.5)*3*k;r.s=(n%2?5:3)*k;r.c=n%2?0x2a0a48:0xd060ff});
  M.pose=(h,S)=>{const {t,tel,act,die}=S,ev=M.ev,fw=S.fin===0?S.fq:0,ft=S.fin===1?S.fq:0,ph=h.phase||0,fall=die>0?clamp(die/.8):0,tt=h.still?0:t;M.op=(M.op||0)+(((h.open||0)>0?1:0)-(M.op||0))*S.ez(6);const op=M.op;
    const th=act==='threadCut'?tel:0,snap=clamp(1-(t-ev.threadCut)/.3),orb=act==='voidOrb'?tel:0,go=clamp(1-(t-ev.voidOrb)/.3),sl=act==='slam'?tel:0,crash=clamp(1-(t-ev.slam)/.4),
      col=S.fin===1?ft:0,burst=ev.finEnd>0?clamp(1-(t-ev.finEnd)/.5):0;
    // it glides: a slow bob, the robe trailing, crumpling when it dies
    I.position.z+=4+sin(tt*1.1)*2.5+fw*6-fall*fall*40;M.flow=(M.flow||0)+((S.wk*.8+fw*.5+ft+op*.4)-(M.flow||0))*S.ez(4);
    M.rings.forEach((c,i)=>{c.rotation.y=M.flow*.025+sin(tt*1.3-i*.5)*(.01+.014*M.flow)+fall*.06;c.rotation.x=sin(tt*.9-i*.4)*.014;c.scale.z=i?1:1-fall*.55});
    rags.forEach((R,i)=>{const q=RG_[i];bend(R,(k,r)=>{r.p=PI/2-.26-M.flow*.25-k*.06+sin(tt*2.2-k+q.ph)*.18;r.y=q.a})});
    M.head.rotation.set(sin(tt*.7)*.08,-.06-.4*op+.12*S.sg+.35*fall-.15*fw,sin(tt*.5)*.14);
    M.gmat.userData.flash.value=Math.max(S.hf,.05+.05*sin(t*3)+ph*.05+fw*.15);M.gem.scale.setScalar(1+.1*sin(tt*3)+ph*.12+.3*fw);
    // the ribs open: a little as it breathes, wide while it strings its threads and when its guard is down
    const rib=Math.max(.1+.07*sin(tt*1.6),th*.95,snap*.6,fw*.8,col,op*1.1,orb*.4);j.rib0.rotation.z=rib;j.rib1.rotation.z=-rib;
    // arms: out to the sides with the upper hands raised, spread to string threads, the lower pair shaping an orb, all raised to the star
    const At={1:[[12,44,108],[16,34,58]],'-1':[[12,-50,104],[18,-44,72]]};
    for(const a of M.arm){const s=a.s,b0=At[s][a.up?0:1];let tx=b0[0],ty=b0[1],tz=b0[2]+sin(tt*1.2+s+(a.up?0:2))*3,sp=.4,cu=.25,pl=0;const set=(x,y,z,k)=>{if(k<=0)return;tx=lerp(tx,x,k);ty=lerp(ty,y,k);tz=lerp(tz,z,k)};
      if(a.up){set(6,s*64,122,th);set(30,s*8,96,snap);set(6,s*44,124,orb);set(0,s*20,172,sl);set(40,s*16,40,crash);set(-2,s*40,176,fw);set(8,s*14,172,col);set(0,s*46,80,op);set(10,s*40,64,S.sg);set(10,s*34,30,fall)}
      else{set(10,s*62,72,th);set(30,s*9,84,snap);set(26,s*7,84,orb);set(42,s*6,86,go);set(6,s*30,150,sl);set(30,s*22,30,crash);set(4,s*52,142,fw);set(10,s*18,150,col);set(6,s*30,40,op);set(14,s*30,36,S.sg);set(12,s*30,18,fall)}
      if(th>0){sp=1.2;pl=.25*th}if(orb>0)cu=lerp(cu,.9,orb);if(fw>0||col>0){sp=1.4;cu=.1}if(op>0||fall>0)cu=lerp(cu,1.1,Math.max(op,fall));
      reach(M,a.sh,a.el,a.l1,a.l2,tx,ty,tz,-.5,s*.4,a.up?.6:-.6);a.hd.rotation.set(0,a.up?-1.1+.6*Math.max(th,snap,crash,op,fall):-.2+.2*sin(tt*1.4+s),0);
      a.f.forEach(([p,q],f)=>{p.rotation.set(0,cu*.6+sin(tt*4+f*1.3)*(pl+.06),(f-1.5)*.24*(1+sp)+sin(tt*3+f+s)*.05);q.rotation.y=cu*1.1+.12+sin(tt*2.4+f)*.08})}
    // the arms on its back: folded behind it, unfolding when it strikes
    const un=Math.max(ph>=1?.45:.12,th,snap,orb*.8,sl,fw,ft,crash)*(1-fall*.7)*(1-op*.8);M.unf=(M.unf||0)+(un-(M.unf||0))*S.ez(9);const U=M.unf;
    for(const a of back){const s=a.s,q=a.up?1:0,w=sin(tt*1.7+s+q*2)*.08;a.sh.rotation.set(0,lerp(.5,-.95-.1*q,U)+w,lerp(PI*s*.92,s*(1.5+.28*q),U),'ZYX');a.el.rotation.set(0,lerp(2.5,1.25+.25*q,U)+w,0);a.hd.rotation.y=lerp(.2,-.35,U)+w*2}
    // threads
    M.thr=Math.max(th,snap*.7,fw*.9*(S.fk==='threads'?1:.6));if(M.thr>.02){C0.copy(where(M,j.tor,10,0,4));HA[0].copy(where(M,M.arm[0].hd,8,0,0));HA[1].copy(where(M,M.arm[1].hd,8,0,0))}
    // the orb forms between the lower hands
    M.orbK=orb>0?orb:go*.6;if(M.orbK>0){VB.copy(where(M,M.arm[2].hd,4,0,0));M.orbAt.copy(where(M,M.arm[3].hd,4,0,0)).add(VB).multiplyScalar(.5);I.updateMatrix();M.orbAt.applyMatrix4(I.matrix);M.orbAt.x+=go*40}
    // the star: by its upper hand, larger in its last phase; rises and grows in its final attack, then collapses
    const up=Math.max(fw,col),sc=(1+ph*.35)*(1+fw*1.6)*(col>0?lerp(2.6,.35,col):1)*(1+burst*2.2)*(1-fall*.7)*(1-op*.3);
    M.star.position.set(lerp(10,0,up),lerp(44,0,up),lerp(138+sin(tt*1.6)*4,208,up)-fall*fall*130-op*16);
    M.star.rotation.set(tt*.7,0,tt*(.9+ph*.6));M.star.scale.setScalar(Math.max(.05,sc*.62));M.smat.userData.flash.value=Math.max(S.hf,.05+.05*sin(t*4)+ph*.05+fw*.2+burst*.4)}}

/* ---------- 10. Nameless King: a tower of darkness. Faces push out of it from inside, hands reach from under the robe, the crown has grown into what was a head,
   and more eyes open in it with every phase ---------- */
const NK={ink:0x06040e,blk:0x0d0a1a,dk:0x151030,navy:0x1c1a44,navy2:0x282660,blue:0x36458c,blue2:0x5a78c4,blue3:0x9ab8f0,purple:0x4a2478,violet:0x7a48c0,violet2:0xb070f4,crown:0xb8a8c0,crown2:0xe8dcec,crown3:0x786890,gem:0xb03cf0,gem2:0xf08cff,eye:0xff3a3a,eye2:0xff8a30,eyeP:0xc060ff,star:0xf4ecff,claw:0x2c2460,claw2:0x5a4aa0};
/* the eyes on him: across, height, how large; they open in this order, more with each phase */
const NK_EYES=[[0,116,5.4],[13,110,5],[-13,111,5],[7,101,4.6],[-8,100,4.8],[0,92,4],[17,98,3.6],[-18,97,3.8],[11,88,3.6],[-12,86,3.8],[23,112,3.4],[-24,113,3.4],[2,79,3.4],[-22,82,3.4],[22,84,3.2],[34,72,4],[-35,68,4],[9,68,3.2],[-10,64,3.2],[45,52,3.8],[-46,50,3.6],[28,54,3.2],[-27,50,3.2],[0,54,3.4]];
const NK_FACE=[[-.34,.6,1],[.42,.52,.92],[.06,.76,1.1],[-.95,.7,1],[1.05,.68,.95]];
export function king(M){const {motes}=M.J,I=M.inner,few=LITE.now;M.H=170;M.stride=96;M.lite=.4;
  const TZ=124,RN=11,HG=11.6,HD=[2,0,142],A1=38,A2=40,RAD=u=>({w:lerp(25,76,Math.pow(u,1.18)),d:lerp(14.4,39,Math.pow(u,1.3)),x:-u*18}),FC=few?NK_FACE.slice(0,3):NK_FACE,HN=few?4:7,HANDS=[],NR=few?12:20,RAG=[],FN=few?9:15;
  for(let i=0;i<HN;i++){const a=(i-(HN-1)/2)*(few?.7:.42);HANDS.push({a,p:[-16+cos(a)*37,sin(a)*68,7],ph:rnd(i+3)*TAU,k:.9+rnd(i)*.35})}
  for(let i=0;i<NR;i++){const a=i/NR*TAU+.1;RAG.push({a,p:[-18+cos(a)*37,sin(a)*72,TZ+4-HG*RN+7],ph:rnd(i)*TAU,L:6.4+rnd(i+4)*4,w:9.4*20/NR*.7})}
  /* a point on the robe: u down it (0 to 1), a round it, o out of it */
  const on=(u,a,o=0)=>{const r=RAD(u);return[r.x+cos(a)*(r.d+o),sin(a)*(r.w+o),TZ+4-u*HG*RN]},ring=u=>Math.min(RN-1,Math.max(0,Math.floor(u*RN)));
  const EY=NK_EYES.map(([y,z,r],i)=>{const u=clamp((TZ+4-z)/(HG*RN),.01,.99),R=RAD(u),a=Math.asin(clamp(y/R.w,-.95,.95));return{u,a,r,i,p:on(u,a,1.6),d:[cos(a)*R.w,sin(a)*R.d,(R.d-14)*.5]}});
  const joints=B=>{const b=B.bone;b('tor',null,[0,0,TZ]);for(let i=0;i<RN;i++)b('r'+i,i?'r'+(i-1):'tor',[0,0,TZ+4-HG*i]);b('head','tor',HD);b('crown','head',[1,0,HD[2]+12]);EY.forEach(e=>b('e'+e.i,'r'+ring(e.u),e.p));FC.forEach(([a,u],i)=>{const p=on(u,a,-4);b('fc'+i,'r'+ring(u),p);b('fj'+i,'fc'+i,[p[0],p[1],p[2]-6])});
    for(const [n,s] of [['L',1],['R',-1]]){const y=s*26,z=TZ+8;b('sh'+n,'tor',[-2,y,z]);b('el'+n,'sh'+n,[-2+A1,y,z]);b('hd'+n,'el'+n,[-2+A1+A2,y,z]);for(let f=0;f<5;f++){b('f'+n+f,'hd'+n,[A1+A2+5,y+(f-2)*3.2,z]);b('g'+n+f,'f'+n+f,[A1+A2+21,y+(f-2)*3.2,z])}}
    HANDS.forEach((q,i)=>rope(B,'u'+i+'_',null,q.p,3,11));for(let i=0;i<8;i++)b('rn'+i,null,[0,0,0]);RAG.forEach((q,i)=>rope(B,'g_'+i+'_','r'+(RN-1),q.p,3,q.L))};
  const T=(B,b,r,o)=>B.tube(S,r,{chain:Array.isArray(b)?b:[b],...o}),dark=(p,n)=>{const w=mott(p,.26);return w>1.4?NK.navy2:w<-1.4?NK.ink:n[2]>.4?NK.navy:NK.blk};
  const body=B=>{
    // the robe: darkness in folds, blue and violet where the light finds an edge, stars in it
    B.light(.34);T(B,Array.from({length:RN},(_,i)=>'r'+i),Array.from({length:RN+1},(_,i)=>{const r=RAD(i/RN);return[r.x,0,TZ+4-HG*i,r.w,r.d,i]}),{seg:few?90:90,k:few?14:23,ax:[0,0,-1],n:2.1,wav:(u,a)=>1+(.012+.075*u)*sin(a*FN+u*1.4)+.03*u*sin(a*4-u*3),col:(p,n,u,a)=>{const f=sin(a*FN+u*1.4),front=sin(a)>.55&&u<.62+.1*sin(a*5),g=sin(a*3+u*5);if(front)return f>.86&&u>.3?NK.navy:f<-.5?NK.ink:NK.blk;return f<-.6?NK.ink:f>.82?(g>.3?NK.blue:NK.purple):f>.3?(g>0?NK.navy2:NK.navy):NK.dk}});
    B.light(1,1);for(let i=0;i<(few?26:90);i++){const u=.12+rnd(i+3)*.86,a=(rnd(i+8)-.5)*TAU,p=on(u,a,RAD(u).w*(.02+.075*u)*.6),s=rnd(i+17)<.16?1.5:.75;B.ball(S,'r'+ring(u),...p,s*.7,s,s,i%4===1?NK.violet2:i%5===3?NK.blue3:NK.star,5)}
    // hem
    B.light(.34);RAG.forEach((q,i)=>{const N=[0,1,2].map(k=>'g_'+i+'_'+k),R=[];for(let r=0;r<=5;r++){const u=r/5;R.push([-1,-.3,.4,1].map(v=>[q.p[0]+u*3*q.L,q.p[1]+v*q.w*(1-u*u*.9),q.p[2]+(1-v*v)*1.2,Math.max(0,u*3-.5)]))}B.sheet(S,R,{chain:N,col:(r,c)=>c===1?NK.navy2:i%3===0?NK.purple:c?NK.navy:NK.blk})});
    // chest and shoulders, with a mantle of dark feathers and horns
    B.light(.3);T(B,'tor',[[0,0,TZ-8,25,14],[0,0,TZ,26,15],[-1,0,TZ+8,25,14],[-1,0,TZ+14,16,11],[0,0,TZ+19,9,8.6]],{seg:34,k:16,ax:[0,0,1],n:2.2,col:dark});
    for(const s of [1,-1]){const K=few?7:13;for(let i=0;i<K;i++){const v=i/(K-1),row=i%2,a=lerp(-.9,1.9,v),L=30-ab(v-.55)*22+row*5,x=-9+cos(a)*6+row*3,y=s*(16+row*5),z=TZ+13-row*4;B.light(.38);horn(B,'tor',[[x,y,z],[x-2+sin(a)*3,y+s*L*.42,z+L*(.34-.42*v)+3],[x-6+sin(a)*4,y+s*L*.86,z+L*(.62-.78*v)]],5.2-ab(v-.5)*2,(p,n,u)=>u>.86?NK.blue3:u>.6?NK.blue2:n[2]>.4?NK.blue:u>.3?NK.navy2:NK.navy,{seg:8,k:11,flat:1.7,side:[1,0,0],fat:1.7})}
      for(let i=0;i<4;i++){const v=i/3;horn(B,'tor',[[-4-i*4,s*(14+i*4),TZ+16-i*2],[-8-i*5,s*(20+i*7),TZ+30-i*3],[-10-i*5,s*(24+i*10),TZ+42-i*7]],3.4-i*.3,(p,n,u)=>u>.8?NK.violet2:u>.5?NK.violet:NK.navy2,{seg:8,k:10})}}
    // a head that is only a hollow, with one cold star in it
    B.light(.28);T(B,'head',[[-1,0,HD[2]-10,9.6,8.6],[-1,0,HD[2]-6,11.6,10.4],[-1,0,HD[2],12.4,11.4],[-1.4,0,HD[2]+6,12,11],[-2,0,HD[2]+11,10,9.4],[-3,0,HD[2]+15,6,6]],{seg:30,k:24,ax:[0,0,1],n:2.2,wav:(u,a)=>1+.03*sin(a*7),col:(p,n)=>{const y=p[1]/7.4,z=(p[2]-HD[2]+.6)/9.4;return p[0]>2&&y*y+z*z<1?NK.ink:p[0]>2&&y*y+z*z<1.32?NK.violet:dark(p,n)}});
    for(const s of [1,-1])for(let i=0;i<3;i++)horn(B,'head',[[2-i*4,s*9.4,HD[2]+4-i*4],[-2-i*4,s*(14+i),HD[2]+8-i*4],[-8-i*4,s*(17+i*2),HD[2]+15-i*5]],2.8,(p,n,u)=>u>.7?NK.blue3:u>.4?NK.blue:NK.navy2,{seg:7,k:8});
    B.light(1,1);for(const [d,L] of [[[0,1,0],6],[[0,-1,0],6],[[0,0,1],7.4],[[0,0,-1],7.4]])B.gem('head',[11.4,0,HD[2]+3],d,L,.9,(i,u)=>u>1?NK.gem2:NK.star,{n:4,tip:.96,root:1,cut:0,off:[0,0]});B.ball(S,'head',11.4,0,HD[2]+3,1.2,1.5,1.5,NK.star,8);
    // faces that push out from inside the robe, their mouths open
    FC.forEach(([a,u,k],i)=>{const p=on(u,a,-4),b='fc'+i,jn='fj'+i,ca=cos(a),sa=sin(a),R=(x,y,z)=>[p[0]+(x*ca-y*sa)*k,p[1]+(x*sa+y*ca)*k,p[2]+z*k],W=(l,o)=>T(B,o.c||b,l.map(q=>[...R(q[0],q[1],q[2]),q[3]*k,q[4]*k,q[5]||0]),{seg:o.s||9,k:o.k||9,n:2,side:o.d||[0,0,1],col:o.col}),sk=(q,n)=>n[2]>.3?NK.navy2:n[2]<-.3?NK.ink:NK.navy;
      B.light(.34);W([[-4,0,14,3,3],[1,0,12,8,5.4],[3.4,0,6,9.4,6],[3.6,0,1,8.8,5.8],[2.4,0,-5,7,5]],{s:20,k:16,d:[-sa,ca,0],col:sk});
      for(const s of [1,-1]){W([[8,s*.8,4.6,.9,.9],[9.2,s*3.6,6,1.5,1.3],[6.4,s*7.4,4.4,.9,.9]],{col:NK.navy2});W([[8.6,s*2.2,-2.4,.7,.7],[8,s*5.4,-1,1.4,1.2],[4.6,s*8,1,.7,.7]],{col:NK.navy2});B.light(.05);B.ball(S,b,...R(7.6,s*3.7,2.4),2*k,2.4*k,2.1*k,NK.ink,9,2,[ca,sa,0]);B.light(.34);W([[7,s*5.2,-2,1,1,0],[7.4,s*4.6,-6.6,.9,.9,.5],[6.6,s*3.4,-12,1.1,1,1]],{c:[b,jn],col:NK.navy2,d:[-sa,ca,0]})}
      W([[8.6,0,4.6,1,1],[10.4,0,1,1.3,1.2],[10,0,-1.6,1.7,1.1],[8,0,-2.4,.8,.6]],{d:[-sa,ca,0],col:NK.navy2});B.light(.05);W([[6.4,0,-3.6,3,2.2,0],[7,0,-7,3.6,2.6,.5],[6,0,-11.4,2.6,2,1]],{c:[b,jn],s:12,k:8,d:[-sa,ca,0],col:NK.ink});B.light(.34);W([[4,5.6,-9,1.2,1.4],[7,2.8,-12.6,1.4,1.5],[7.6,0,-13.2,1.5,1.6],[7,-2.8,-12.6,1.4,1.5],[4,-5.6,-9,1.2,1.4]],{c:jn,k:13,col:sk})});
    // arms: longer than he is wide, and claws to match
    for(const [n,s] of [['L',1],['R',-1]]){const X=-2,Y=s*26,z=TZ+8,E=X+A1,W=E+A2;B.light(.3);T(B,['sh'+n,'el'+n,'hd'+n],[[X-6,Y*.9,z,8,8,0],[X+2,Y,z,9,9,0],[X+14,Y,z,6.4,6.8,0],[X+28,Y,z,4.6,5,0],[E,Y,z,5.6,6,.5],[E+9,Y,z,6,6.2,1],[E+24,Y,z,4,4.2,1],[W-3,Y,z,3.6,3.4,1.4],[W+2,Y,z,7,3.6,2],[W+7,Y,z,7.6,3,2],[W+9,Y,z,6,2,2]],{seg:15,k:34,n:2.1,wav:(u,a)=>1+.035*sin(a*4+u*26),col:(p,q)=>{const w=mott(p,.36);return w>1.3?NK.navy2:q[2]>.55?NK.navy:NK.blk}});
      for(let i=0;i<(few?2:5);i++)horn(B,i<2?'sh'+n:'el'+n,[[i<2?X+10+i*10:E+2+(i-2)*9,Y+s*2,z+5],[(i<2?X+6+i*10:E-2+(i-2)*9),Y+s*5,z+11],[(i<2?X-1+i*10:E-9+(i-2)*9),Y+s*6,z+16]],2.1,(p,q,u)=>u>.7?NK.violet:NK.navy2,{seg:7,k:8});
      for(let f=0;f<5;f++){const y=Y+(f-2)*3.2,x=W+5;B.light(.34);T(B,['f'+n+f,'g'+n+f],[[x-1,y,z,2.1,2,0],[x+7,y,z,1.5,1.5,.1],[x+16,y,z,2,2,.6],[x+22,y,z,1.4,1.5,1],[x+36,y,z-1,.06,.06,1]],{seg:8,k:16,n:2,col:(p,q,u)=>u>.8?NK.violet2:u>.6?NK.claw2:q[2]>.3?NK.claw:NK.dk})}}
    // the hands that reach out from under him
    HANDS.forEach((q,i)=>{const N=[0,1,2].map(k=>'u'+i+'_'+k),[x,y,z]=q.p,k=q.k;B.light(.32);T(B,N,[[x-8,y,z,3*k,3*k,0],[x,y,z,2.8*k,2.8*k,0],[x+11,y,z,2.2*k,2.3*k,.6],[x+20,y,z,1.7*k,1.7*k,1.4],[x+24,y,z,2.9*k,1.6*k,2],[x+29,y,z,2.8*k,1.3*k,2]],{seg:9,k:14,n:2.1,col:(p,n)=>mott(p,.6)>1.2?NK.navy2:n[2]>.4?NK.navy:NK.blk});for(let f=0;f<4;f++){const e=(f-1.5)*1.6*k;horn(B,N[2],[[x+27,y+e,z],[x+33,y+e*1.7,z+1.6],[x+38,y+e*2,z-1],[x+41,y+e*2,z-5]],1*k,(p,n,u)=>u>.6?NK.claw2:NK.claw,{seg:6,k:9})}horn(B,N[2],[[x+24,y+2.4*k,z],[x+28,y+6*k,z],[x+32,y+7*k,z-3]],1*k,NK.claw,{seg:6,k:7})});B.light()};
  /* the crown: pale metal that has put down roots into him */
  const crown=B=>{const z=HD[2]+12;B.light(.5);T(B,'crown',[[-1,0,z-2.6,12.4,11.6],[-1,0,z-1.6,13.2,12.4],[-1,0,z+1.6,12.8,12],[-1,0,z+2.6,12.2,11.4],[-1,0,z+1,10.6,9.8]],{seg:few?18:32,k:10,ax:[0,0,1],n:2,wav:(u,a)=>1+.02*sin(a*9),col:(p,n)=>n[2]>.5?NK.crown2:ab(p[2]-z)<.6?NK.crown3:NK.crown});
    for(let k=0;k<9;k++){const a=k/9*TAU,L=k===0?34:k===1||k===8?25:k===2||k===7?20:15,c=cos(a),s=sin(a),x=-1+c*11.4,y=s*12.2;horn(B,'crown',[[x,y,z],[x+c*2.4,y+s*3,z+L*.45],[x+c*1.4,y+s*2.4,z+L]],2.9,(p,n,u)=>u>.78?0xffffff:n[0]*c+n[1]*s>.2?NK.crown2:NK.crown,{seg:6,k:8,fat:1.2});if(L>19)for(const e of [1,-1])horn(B,'crown',[[x+c*1.6,y+s*2,z+L*.3],[x+c*2.4-s*e*3.4,y+s*2.8+c*e*3.4,z+L*.44],[x+c*2-s*e*4,y+s*2.4+c*e*4,z+L*.62]],1.2,NK.crown,{seg:5,k:6})}
    // roots over the brow
    for(let k=0;k<(few?6:11);k++){const a=-1.7+k*.34,c=cos(a),s=sin(a),w=rnd(k+3)-.5;horn(B,'crown',[[-1+c*12,s*12.6,z-1],[-1+c*12.4+.4,s*13+w*2,z-5],[-1+c*11.8,s*12.6+w*4,z-10-rnd(k)*4],[-1+c*11.4,s*12.4+w*6,z-14-rnd(k)*8]],1.5,(p,n,u)=>u>.6?NK.crown3:NK.crown,{seg:6,k:11})}
    B.light(1,1);B.gem('crown',[10.6,0,z],[1,0,0],4,4,(i,u)=>u>1?0xffffff:i%2?NK.gem2:NK.gem,{n:4,tip:.7,cut:0});for(const s of [1,-1])B.gem('crown',[8.4,s*7.4,z],[.8,s*.6,0],3,2.6,(i,u)=>u>1?0xffffff:i%2?NK.gem2:NK.gem,{n:4,tip:.7,cut:0});B.light()};
  /* eyes: a slit pupil in a burning almond; the joint is squeezed flat to shut one */
  const eyes=B=>{EY.forEach(e=>{const d=Math.hypot(...e.d),D=e.d.map(v=>v/d),[x,y,z]=e.p,r=e.r,c=e.i%5===3||e.i%7===5?[NK.eyeP,0xe8b0ff]:e.i%3===1?[NK.eye2,0xffd070]:[NK.eye,0xff8a50],Y=[-D[1],D[0],0],yl=Math.hypot(D[0],D[1]);B.light(.3);B.ball(S,'e'+e.i,x-D[0]*1.2,y-D[1]*1.2,z-D[2]*1.2,r*.5,r*1.75,r*1.1,NK.purple,few?10:16,1.7,D);B.light(1,1);
      B.ball(S,'e'+e.i,x,y,z,r*.62,r*1.45,r*.86,p=>{const u=((p[0]-x)*Y[0]+(p[1]-y)*Y[1])/yl/r,v=(p[2]-z)/r;return ab(u)<.2*(1-ab(v)*1.05)?NK.ink:u*u+v*v<.36?c[1]:u*u*.5+v*v<.62?c[0]:0x5a0e2a},few?24:20,1.6,D)});B.light()};
  const runes=B=>{const G=[[[-3,-4,-3,4],[-3,4,2,2],[2,2,-3,0],[-3,0,3,-4]],[[-3,-4,3,4],[-3,4,3,-4]],[[-3,-4,-3,4],[-3,4,3,4],[3,4,3,-4]],[[0,-4,0,4],[0,4,3,1],[0,0,-3,-3]],[[-3,4,3,4],[3,4,-3,-4],[-3,-4,3,-4]],[[-3,-4,-3,4],[-3,0,3,4],[-3,0,3,-4]],[[-3,2,0,4],[0,4,3,2],[0,4,0,-4]],[[-3,4,-3,-4],[-3,-4,3,-4],[3,-4,3,1]]];B.light(1,1);G.forEach((g,i)=>g.forEach(([a,b,c,d])=>T(B,'rn'+i,[[0,a,b,.62,.62],[0,c,d,.62,.62]],{seg:5,k:2,n:2,side:[1,0,0],col:i%3?NK.violet2:NK.gem2})));B.light()};
  const j=onBones(M,'boss:Nameless King',joints,{body,crown,eyes,runes},300);
  M.body=j.tor;M.head=j.head;M.crown=j.crown;M.rings=Array.from({length:RN},(_,i)=>j['r'+i]);M.cmat=M.mat.crown;M.eyes=EY.map(e=>({i:e.i,o:0,b:j['e'+e.i]}));M.arm=['L','R'].map((n,i)=>({sh:j['sh'+n],el:j['el'+n],hd:j['hd'+n],s:i?-1:1,curl:.3,f:[0,1,2,3,4].map(f=>[j['f'+n+f],j['g'+n+f]])}));
  const faces=FC.map(([a,u],i)=>({b:j['fc'+i],j:j['fj'+i],a,p:j['fc'+i].position.clone(),jz:j['fj'+i].position.z})),hands=HANDS.map((_,i)=>[0,1,2].map(k=>j['u'+i+'_'+k])),rags=RAG.map((_,i)=>[0,1,2].map(k=>j['g_'+i+'_'+k])),rn=Array.from({length:8},(_,i)=>j['rn'+i]),cp=j.crown.position.clone();
  motes(M.root,22,(i,t,r,h)=>{if(h.still||h.act==='die')return;if(i<14){const q=fr(t*.3+i*.31),a=i*2.4;r.x=cos(a)*56*(1+q*.4)-14;r.y=sin(a)*78*(1+q*.4);r.z=4+q*60;r.s=(5+i%3*2)*(1-q)+.4;r.c=i%3?0x2a1a4a:0x4a2a7a;return}
    const n=i-14,a=n*.8+t*.2;r.x=cos(a)*34-10;r.y=sin(a)*60;r.z=30+n*10+sin(t*2+n)*3;r.s=sin(t*3+n*2)>.6?1.6:.4;r.c=0xeae2ff});
  M.pose=(h,S)=>{const {t,tel,act,die}=S,ev=M.ev,fw=S.fin===0?S.fq:0,ft=S.fin===1?S.fq:0,fall=die>0?clamp(die/.85):0,tt=h.still?0:t,ph=h.phase||0;
    const am=act==='aim'?tel:0,ch=act==='charge'?1:0,nv=act==='nova'?tel:0,nk=clamp(1-(t-ev.nova)/.4),call=act==='call'?1:0,sl=act==='slam'?tel:0,crash=clamp(1-(t-ev.slam)/.45);
    I.position.z+=sin(tt*.8)*2;I.rotation.y+=.12*am+.2*ch-.06*nv+.1*crash;M.body.position.z=124-fall*fall*70;
    M.spr=(M.spr||0)+((Math.max(fw,ft*.9,nv*.4,nk*.5,crash*.3))-(M.spr||0))*S.ez(3);M.flow=(M.flow||0)+((S.wk*.6+ch)-(M.flow||0))*S.ez(4);
    // the rings are nested, so each spreads by its share and only the top one squashes
    const kk=i=>1+M.spr*(i/(RN-1))**2*1.6;M.rings.forEach((c,i)=>{const k=kk(i)/(i?kk(i-1):1);c.rotation.y=sin(tt*.9-i*.5)*.01+M.flow*.03;c.rotation.x=sin(tt*.7-i*.4)*.01;c.scale.set(k,k,i?1:1-fall*.5)});
    rags.forEach((R,i)=>{const q=RAG[i];bend(R,(k,r)=>{r.p=PI/2-.5-k*.3-M.flow*.2+sin(tt*1.5-k+q.ph)*.2;r.y=q.a+sin(tt*.9-k*.6+q.ph)*.2})});
    // eyes: some watch and blink, more with each phase; more open in his attacks, every one in his final attack; they shut one by one as he dies
    const N=M.eyes.length,own=8+ph*5;M.awake=(M.awake||0)+((Math.max(nv,nk,call*.8,am*.6,ch*.5,crash*.5,S.fin===1?1:fw*1.1,S.sg*.15))-(M.awake||0))*S.ez(4);
    for(const e of M.eyes){const o=e.i<own||fr(tt*.07+e.i*.37)<.06?1:0,bl=fr(tt*.23+e.i*.61)<.04,want=die>0?(fall<(N-e.i)/(N+4)*.9?o:0):Math.max(o,M.awake*N>e.i+.5?1:0)*(bl&&M.awake<.5?0:1);e.o+=(want-e.o)*S.ez(want>e.o?8:12);const wd=1+.22*M.awake+(S.fin>=0?.05*sin(t*30+e.i):0);e.b.scale.set(1,1+.1*M.awake,Math.max(.05,e.o*wd))}
    M.cmat.userData.flash.value=Math.max(S.hf,.02*sin(t*2)+.02+fw*.14+ft*.2);
    // faces push out of the robe and scream, one after another, all of them when he strikes
    faces.forEach((f,i)=>{const w=Math.max(0,sin(tt*.75-i*1.35)),k=Math.max(w*w,nv,nk,call*.7,fw*1.1,ft*1.2,sl*.8,crash)*(1-fall),q=9.5*k-5;f.b.position.set(f.p.x+cos(f.a)*q,f.p.y+sin(f.a)*q,f.p.z+k*2);f.b.rotation.set(sin(tt*2.3+i)*.1*k,-.12*k,sin(tt*1.9+i*2)*.16*k);f.j.position.z=f.jz-3.4*k-(k>.6?ab(sin(t*17+i))*1:0)});
    // hands under the robe: they feel their way over the ground, and claw at it when he strikes
    const rch=Math.max(.25+.2*S.wk,nv,crash,fw,ft,sl*.6,call*.8)*(1-fall);hands.forEach((R,i)=>{const q=HANDS[i],w=sin(tt*1.3+q.ph),k=clamp(rch+.22*w,.05,1.15),sp=1+M.spr*1.2;R[0].position.set(q.p[0]*sp-lerp(26,2,k)*cos(q.a),q.p[1]*sp-lerp(26,2,k)*sin(q.a),q.p[2]-I.position.z*.6);bend(R,(n,r)=>{r.p=n===0?-.5*k+.1*w:n===1?.25+.25*k:.45+.3*sin(tt*(rch>.5?9:2.1)+q.ph);r.y=q.a+.24*sin(tt*.8+q.ph)*(n+1)*.5})});
    // runes turn round him, faster and nearer as he gathers himself
    rn.forEach((o,i)=>{const a=i/8*TAU+tt*(.25+.6*fw),R=lerp(88,70,fw)+6*sin(tt+i),z=150+34*sin(i*2.1+tt*.5);o.position.set(cos(a)*R*.7-10,sin(a)*R*1.12,z);o.rotation.set(0,0,a);const v=die>0?1-fall:sin(tt*1.4+i*2.3)>-.55?1:.02;o.scale.setScalar(Math.max(.01,v*(1.15+.6*fw+.4*ft)))});
    M.head.rotation.set(sin(tt*.6)*.05,.1*am-.1*nv-.08*fw+.25*S.sg+.3*fall,sin(tt*.4)*.08);
    // the crown tilts when his guard breaks and falls to the ground when he dies
    const cf=die>0?clamp((die-.2)/.6):0;M.crown.position.set(cp.x+cf*24,0,cp.z-cf*cf*(142-fall*fall*70));M.crown.rotation.set(cf*1.4+.12*S.sg,cf*.6,0);
    for(const a of M.arm){const s=a.s;let tx=14,ty=s*68,tz=176+sin(tt*.9+s)*4;const set=(x,y,z,k)=>{if(k<=0)return;tx=lerp(tx,x,k);ty=lerp(ty,y,k);tz=lerp(tz,z,k)};a.curl=.42+.1*sin(tt*.7+s);
      set(-20,s*50,150,am);set(60,s*30,110,ch);set(0,s*80,192,nv);set(10,s*92,162,nk);set(20,s*84,140,call);set(6,s*18,204,sl);set(72,s*22,14,crash);set(0,s*70,200,fw);set(10,s*14,208,ft);
      set(20,s*50,90,S.sg);set(30,s*60,20,fall);if(ch>0||nv>0||nk>0||call>0)a.curl=.08;if(am>0||sl>0||ft>0)a.curl=lerp(a.curl,.95,Math.max(am,sl,ft));
      reach(M,a.sh,a.el,A1,A2,tx,ty,tz,-.5,s*.5,-.3);a.hd.rotation.y=-.25+.3*Math.max(crash,fall);a.f.forEach(([p,q],f)=>{p.rotation.set(0,a.curl*.7+(f===0||f===4?.14:0)+sin(tt*1.1+f*.9)*.06-.2,(f-2)*.26+sin(tt*.8+f)*.04);q.rotation.y=a.curl*1.25+sin(tt*1.1+f*.9-.6)*.08})}}}
