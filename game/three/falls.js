/* What makes each stage's waterfall and cave its own (LOOK_SHEET.md; Z-229, 2026-12-22). waterfall.js builds the water, the rock and the
   light and reads the numbers here; dressFall below hangs the stage's own things on the cliff and in the cave.
   Drawing only: nothing here blocks or hurts, and everything stands by the walls, clear of where people walk.
   w: half the fall's width in tiles; tall: the cliff's height (1 is CLIFF.h); bed: how far up the cliff the lip is; ledges: [how far down the
   fall, how far out] of rock steps or caps the water lands on; kind: rock or cap; back: [colour, strength] light coming through the water;
   shal, foam: the falling water's own colours; bits: [colours, how many] of leaves tumbling in it; on: what hangs on the cliff
   cave: tint [colour, strength] the cave's own light; drip: how much faster it drips; has: {thing: how many}; motes: [colour, how many, size] */
export const FALL_LOOK={
  oak:{w:1,tall:1.14,bed:.88,back:['#ffe9a8',.3],on:{moss:12,ferns:8},cave:{tint:['#e8d8a0',.16],has:{fern:20,moss:18}}},
  pine:{w:1.75,tall:1,bed:.86,ledges:[[.17,22],[.42,24]],kind:'rock',on:{moss:9,crag:8},cave:{tint:['#8a9aa4',.14],drip:2.4,has:{stalactite:34,stalagmite:22,moss:5}}},
  willow:{w:2.3,tall:.86,bed:.72,ledges:[[.1,28]],kind:'rock',on:{moss:20,reeds:10},cave:{tint:['#a8a850',.2],has:{moss:20,root:12,fern:6},motes:['#f0e070',46,6]}},
  dead:{w:.85,tall:1,bed:.86,on:{web:4,stones:6},cave:{tint:['#a8bcd0',.13],has:{web:13,strand:22,bone:8}}},
  shroom:{w:1.45,tall:1,bed:.86,ledges:[[.1,26],[.29,28],[.48,22]],kind:'cap',shal:'#7aa850',foam:'#dcecc8',back:['#a8e060',.06],on:{caps:9},cave:{tint:['#8ae05a',.13],has:{mush:26,moss:6},motes:['#c8f080',22,4]}},
  cypress:{w:1.3,tall:1,bed:.86,on:{aqueduct:1,ivy:14},cave:{tint:['#e0c890',.17],has:{glyph:9,column:6,rubble:14}}},
  maple:{w:1.5,tall:1,bed:.86,shal:'#8a9a78',foam:'#f0ead8',bits:[['#e8463f','#f0a040','#c88a30','#d8b040'],110],on:{moss:7,roots:9},cave:{tint:['#d08a48',.15],has:{root:40,leaf:22}}},
  root:{w:1.4,tall:1,bed:.86,back:['#70e0d8',.3],on:{crystal:12},cave:{tint:['#4ab8d0',.42],has:{crystal:22,roofcrystal:14},motes:['#a8f0ff',18,3]}},
  thorn:{w:1.3,tall:1.05,bed:.87,shal:'#100c20',foam:'#56487c',back:['#7a3ad0',.16],on:{thorn:12},cave:{tint:['#8a4af0',.2],has:{thorn:16,shard:16},motes:['#c080ff',16,4]}},
  spire:{w:1.25,tall:1.2,bed:.89,shal:'#241014',foam:'#a87870',back:['#ff2a14',.6],on:{lava:9,spire:8},cave:{tint:['#6ab0e0',.2],has:{moss:12,pale:20,fern:10},motes:['#a8dce4',10,3]}}
};
export const fallLook=th=>FALL_LOOK[th&&th.tree]||FALL_LOOK.oak;

import {kitPart as P,kitMerge as merge,kitCyl as cyl,kitBox as box,kitBlob as blob} from './vegetation.js';
import {Mesh} from '../vendor/three.module.js';

/* c: {g, st, th, look, mats:{still,glow}, field, shape, ceil, mass, light, cx, yf, hw, T, k3, lipZ, D, C, prof}. Places are the same on every
   screen and every visit (h below). Returns how many of each thing stand, for the tests */
export function dressFall(c){const {g,th,look,mats,field,shape,ceil,mass,light,cx,yf,hw,T,k3,lipZ,D,C,prof,zone}=c,out=[],glow=[],cave=[],caveGlow=[],n={},seed=c.st.stage||1;
  const h=(a,b=0)=>{const s=Math.sin(a*127.1+b*311.7+seed*74.7)*43758.5453;return s-Math.floor(s)},count=k=>{n[k]=(n[k]||0)+1},few=v=>v?Math.max(1,Math.round(v*(light?.5:1))):0;
  const S={sway:0},grass=th.grass||['#5a9a48'],rock=shape.L.side||['#5a5248','#6a6258'],stone=(shape.L.top||rock);
  /* a straight bar from a to b ([x, y, z] in the game's axes) */
  const bar=(to,a,b,r,col,r2=r,s=5)=>{const dx=b[0]-a[0],dz=b[2]-a[2],dy=b[1]-a[1],l=Math.hypot(dx,dy,dz);if(l<.1)return;const q=cyl(r2,r,l,s),hor=Math.hypot(dx,dy);q.rotateZ(-Math.atan2(hor,dz));q.rotateY(-Math.atan2(dy,dx));to.push(P(q,col,(a[0]+b[0])/2,(a[2]+b[2])/2,(a[1]+b[1])/2,S))};
  /* the rock as the land draws it (over the hollow of the cave it is full height), and the cliff's face: how far out it is at height z */
  const rockZ=(x,y)=>zone.in(x,y)?shape.height(x,y,1):shape.height(x,y),face=(x,z)=>{let y=yf-T;for(;y<yf+4*T;y+=3)if(rockZ(x,y)<z)break;return y-1};
  /* a hanging strand of moss, ivy or root: a few pieces, thinner and bent as it goes */
  const strand=(to,x,y,z,len,col,r=1.1,sway=3)=>{let a=[x,y,z];const q=light?2:4;for(let i=1;i<=q;i++){const b=[x+Math.sin(i*1.7+x)*sway*i/q,y+Math.cos(i*1.3+y)*sway*.6*i/q,z-len*i/q];bar(to,a,b,r*(1-(i-1)/q*.7),col,r*(1-i/q*.7),4);a=b}};
  /* the same down the cliff's face, lying on it */
  const drape=(x,z,len,col,r=1.4,sway=4)=>{const q=light?3:6;let a=[x,face(x,z)+r,z];for(let i=1;i<=q;i++){const zz=z-len*i/q,X=x+Math.sin(i*1.5+x)*sway*i/q,b=[X,face(X,zz)+r,zz];bar(out,a,b,r*(1-(i-1)/q*.65),col,r*(1-i/q*.65),5);a=b}};
  /* a web between spokes: the middle, how wide, and the two ways it spreads ([x, y, z] of length 1) */
  const web=(to,o,R,u,v,q0=1)=>{const N=light?6:9,pt=(k,r)=>{const a=k/N*Math.PI*2,q=r*R*(1+.16*Math.sin(k*2.3+o[0]));return[0,1,2].map(i=>o[i]+(u[i]*Math.cos(a)+v[i]*Math.sin(a))*q)};
    for(let k=0;k<N;k++){bar(to,o,pt(k,1),.32*q0,'#e8e4d0',.32*q0,3);for(const r of light?[.5,.9]:[.24,.45,.67,.9]){const a=pt(k,r),b=pt(k+1,r),m=a.map((q,i)=>(q+b[i])/2+(o[i]-(q+b[i])/2)*.07);bar(to,a,m,.24*q0,'#dcd8c8',.24*q0,3);bar(to,m,b,.24*q0,'#dcd8c8',.24*q0,3)}}};
  const crystal=(to,x,y,z,s,col,up=1)=>{for(let i=0;i<3;i++){const a=i*2.4+x,q=s*[1,.66,.5][i],l=q*2.6,tx=x+Math.cos(a)*q*(.3+i*.7),ty=y+Math.sin(a)*q*(.3+i*.7);bar(to,[x+Math.cos(a)*i*q*.5,y+Math.sin(a)*i*q*.5,z-2*up],[tx,ty,z+l*up],q*.42,col[i%col.length],q*.36,6);bar(to,[tx,ty,z+l*up],[tx+(tx-x)*.2,ty+(ty-y)*.2,z+l*1.45*up],q*.36,col[i%col.length],.1,6)}};
  const mush=(x,y,z,s,col)=>{cave.push(P(cyl(s*.16,s*.24,s*1.1,7),'#e8e4d0',x,z+s*.5,y,S));caveGlow.push(P(blob(s*.62,x,.06,1),col,x,z+s*1.12,y,{sy:.55,sway:0}))};
  const fern=(to,x,y,z,s)=>{for(let i=0;i<(light?4:7);i++){const a=i*.9+x,b=[x+Math.cos(a)*s*.55,y+Math.sin(a)*s*.55,z+s*.75],e=[x+Math.cos(a)*s*1.15,y+Math.sin(a)*s*1.15,z+s*.5],col=[grass[0],th.canopy[2]||grass[0],'#5a9a48'][i%3];
      const lf=(p,q,w)=>{const dx=q[0]-p[0],dy=q[1]-p[1],dz=q[2]-p[2],l=Math.hypot(dx,dy,dz),B=box(l,.5,w);B.rotateZ(Math.atan2(dz,Math.hypot(dx,dy)));B.rotateY(-Math.atan2(dy,dx));to.push(P(B,col,(p[0]+q[0])/2,(p[2]+q[2])/2,(p[1]+q[1])/2,S))};lf([x,y,z],b,s*.24);lf(b,e,s*.17)}};
  const side=i=>i%2?1:-1,W=hw*1.06;

  /* ---- the ledges the water lands on ---- */
  (look.ledges||[]).forEach(([d],i)=>{const L=prof.ledges[i],z=lipZ-D*d-1.2,w=L.w;count('ledge');
    if(look.kind==='cap'){const col=[th.canopy[2],th.canopy[1],th.canopy[0]][i%3],y=yf+L.y1*.42,ry=L.y1*.62+6;out.push(P(blob(1,i+2,.05,light?1:3),col,cx,z-6,y,{sx:w*1.16,sy:8.5,sz:ry,sway:0}),P(cyl(w*1.02,w*.5,8,light?10:20),'#e8dcc4',cx,z-10,y-3,{sz:ry/w*.9,sway:0}));
      for(let k=0;k<few(9);k++){const a=k*.7+i,q=.45+.5*h(k,i);glow.push(P(blob(2+2.6*h(i,k),k,0,1),th.flower[0],cx+Math.cos(a)*w*1.05*q,z-6+8.6*Math.sqrt(Math.max(0,1-q*q)),y+Math.abs(Math.sin(a))*ry*.8*q,{sy:.45,sway:0}))}}
    else{const N=light?5:9;for(let k=0;k<N;k++){const u=(k+.5)/N*2-1,r=8+4*h(k,i),x=cx+u*w*1.12;out.push(P(blob(1,k*3+i,.22,1),k%2?stone[0]:rock[1],x,z-r*.62,yf+L.y1*.36+h(i,k)*2,{sx:w/N*1.55,sy:r*.62,sz:L.y1*.62+2,sway:0,moss:[grass[0],th.tree==='willow'?.95:.55]}))}}});

  /* ---- on the cliff ---- */
  const on=look.on||{},lipTop=x=>rockZ(x,yf-4);
  for(let i=0;i<few(on.moss||0);i++){const s=side(i),x=cx+s*(W+6+h(i)*T*2.6),z=lipTop(x),y=face(x,z*.86);out.push(P(blob(1,i,.3,1),[grass[0],th.canopy[2],th.canopy[1]][i%3],x,z*.86,y,{sx:13+9*h(i,1),sy:8,sz:9,sway:0,round:1}));for(let k=0;k<3;k++)drape(x+(k-1)*8,z*.86,30+55*h(i,k+2),k%2?th.canopy[1]:grass[0],2.6);count('moss')}
  for(let i=0;i<few(on.ferns||0);i++){const s=side(i),x=cx+s*(1.5*T+8+h(i,3)*T*.9),y=face(x,8)+4;fern(out,x,y,field.z(x,y),13+7*h(i,4));count('ferns')}
  for(let i=0;i<few(on.reeds||0);i++){const s=side(i),x=cx+s*(W+4+h(i,2)*T),z=lipTop(x)-4;for(let k=0;k<4;k++)bar(out,[x+k*2,yf+2,z],[x+k*2.6+h(k,i)*4-2,yf+4,z+16+10*h(i,k)],.7,grass[k%2],.2,3);count('reeds')}
  for(let i=0;i<few(on.crag||0);i++){const s=side(i),x=cx+s*(W+22+h(i,5)*T*3),z=[.25,.5,.72][i%3]*lipZ,y=face(x,z);out.push(P(blob(1,i+9,.28,1),i%2?stone[0]:rock[1],x,z,y+2,{sx:24+12*h(i,6),sy:17,sz:20,sway:0,moss:[grass[0],.8]}));count('crag')}
  for(let i=0;i<few(on.web||0);i++){const s=side(i),up=i<2,x=cx+s*(W+(up?26:T*2.4)),z=up?lipZ-26:lipZ*.55,y=face(x,z)+9;web(out,[x,y+6,z],up?46:36,[.97,.24*s*(up?-1:1),0],[0,.1,.99],2.5);count('web')}
  for(let i=0;i<few(on.stones||0);i++){const s=side(i),x=cx+s*(W+22+(i>>1)*T*1.05),z=rockZ(x,yf-20),H=[64,50,40][(i>>1)%3];out.push(P(box(15,H,9),i%2?stone[0]:'#8a8678',x,z+H/2-6,yf-20,{rz:(h(i)-.5)*.22,rx:(h(i,1)-.5)*.16,sway:0,moss:[grass[1]||grass[0],.6]}));count('stones')}
  for(let i=0;i<few(on.caps||0);i++){const s=side(i),x=cx+s*(W+24+h(i,2)*T*3.4),z=lipZ*(.42+.5*h(i,7)),y=face(x,z),r=22+20*h(i,8);out.push(P(blob(1,i,.06,2),th.canopy[i%3],x,z,y+3,{sx:r,sy:r*.36,sz:r*.9,sway:0}),P(cyl(r*.86,r*.3,4,12),'#e8dcc4',x,z-2.4,y+2,S));if(i%2)glow.push(P(blob(3,i,0,1),th.flower[0],x+r*.3,z+r*.33,y+6,{sy:.5,sway:0}));count('caps')}
  if(on.aqueduct){/* an old aqueduct runs along the face high up, on arches that rest on brackets in the rock. Its middle has fallen, and the water pours out there */
    const A='#c4baa2',B='#a89c86',N=light?6:10,mo=[grass[0],.45],zt=lipZ+13,span=76,y1=yf+30;
    for(const s of [-1,1]){const x0=hw+7,arches=s<0?2:3;/* the left end is broken off sooner */
      for(let q=0;q<arches;q++){const xa=x0+q*span,xb=xa+span,xm=cx+s*(xa+xb)/2,R=span/2-9,last=q===arches-1,zs=zt-8-R,yo=y1-7;
        // the trough: floor, front wall and coping; the last stretch is short and jagged
        const len=last?span*.56:span,xc=cx+s*(xa+len/2);out.push(P(box(len,6,34),B,xc,zt-5,yo-10,S),P(box(len,17,7),A,xc,zt+6,yo+3,S),P(box(len+3,4,10),'#d2c8b0',xc,zt+16,yo+3,{sway:0,moss:mo}),P(box(len,17,7),B,xc,zt+6,yo-24,S));
        if(last)for(let k=0;k<3;k++)out.push(P(box(9,12-k*3,8),k%2?A:B,cx+s*(xa+len+3+k*4),zt-3-k*2,yo+3-k*3,{rz:s*(.2+k*.2),sway:0}));
        // the arch under it, one stone after another; the last keeps half
        for(let k=0;k<=N;k++){if(last&&k>N*.55)break;const a=Math.PI-k/N*Math.PI,ax=xm+s*Math.cos(a)*(R+4),az=zs+Math.sin(a)*(R+4);out.push(P(box(9,(R+8)*Math.PI/N*1.05,20),k%2?A:B,ax,az,yo-6,{rz:s*(a),sway:0}))}
        // what stands between two arches, and its bracket
        const px=cx+s*(xa+2);out.push(P(box(16,R+12,24),A,px,zs+R/2-2,yo-8,S),P(box(22,6,30),'#d2c8b0',px,zs-9,yo-9,S));for(let k=0;k<3;k++)out.push(P(box(17-k*3,8,26-k*8),B,px,zs-16-k*8,yo-12-k*3,S))}}
    for(let k=0;k<few(9);k++){const s=side(k),x=cx+s*(hw+30+h(k,3)*T*2),y=yf+T*2.3+h(k,4)*T*.6;out.push(P(box(12+9*h(k),10,13),k%2?A:B,x,field.z(x,y)+2,y,{ry:h(k,5)*3,rz:h(k,6)*.5,sway:0,moss:[grass[0],.2]}))}count('aqueduct')}
  for(let i=0;i<few(on.ivy||0);i++){const s=side(i),x=cx+s*(hw+6+h(i,1)*T*1.9),z=i<6?lipZ+14:lipZ*(.6+.35*h(i,2)),y=i<6?yf+20-h(i,4)*18:face(x,z)+3;for(let k=0;k<3;k++)(i<6?strand(out,x+k*4,y+12,z,20+34*h(i,k+6),['#2a5f38','#3e6a48',grass[0]][k],1.6,5):drape(x+k*5,z,34+50*h(i,k+6),['#2a5f38','#3e6a48',grass[0]][k],2.2,8));count('ivy')}
  for(let i=0;i<few(on.roots||0);i++){const s=side(i),x=cx+s*(hw+4+h(i,1)*T*1.5),z=lipTop(x)-3;drape(x,z,70+60*h(i,2),i%2?'#6a4a30':'#80603c',4.4,16);count('roots')}
  for(let i=0;i<few(on.crystal||0);i++){const s=side(i),x=cx+s*(W+9+h(i,1)*T*1.8),up=i%3!==2,z=up?rockZ(x,yf-6):lipZ*(.35+.4*h(i,2)),y=up?yf-6:face(x,z);crystal(glow,x,y,z,up?9+7*h(i,3):8,[th.glow,'#a8dce4','#6aa8c8']);count('crystal')}
  for(let i=0;i<few(on.thorn||0);i++){const s=side(i),x=cx+s*(W+5+h(i,1)*T*1.9),z=rockZ(x,yf-5)-3;let a=[x,yf-5,z];for(let k=1;k<=4;k++){const b=[x-s*k*5*h(i,2),yf-5+k*7,z+22*Math.sin(k*.95)*(.6+.6*h(i,3))];bar(out,a,b,2.7-k*.5,'#1a1420',2.2-k*.5,5);bar(out,b,[b[0]+(k%2?5:-5),b[1]+3,b[2]+6],.9,'#3a1c34',.1,4);a=b}count('thorn')}
  for(let i=0;i<few(on.lava||0);i++){const s=side(i);let x=cx+s*(W+14+(i>>1)*24+8*h(i)),z=lipZ*(.9-.2*h(i,1)),a=null;for(let k=0;k<6&&z>6;k++){const b=[x,face(x,z)+2.2,z];if(a)bar(glow,a,b,1.5-k*.12,k%2?'#ff6a2a':'#ffb040',1.4-k*.12,4);a=b;x+=(h(i,k+2)-.5)*20;z-=13+11*h(k,i)}count('lava')}
  for(let i=0;i<few(on.spire||0);i++){const s=side(i),x=cx+s*(W+14+h(i,1)*T*1.9),z=rockZ(x,yf-12),H=26+34*h(i,2);out.push(P(cyl(.6,6+4*h(i,3),H,5),i%2?'#1a1626':'#2a2438',x,z+H/2-4,yf-12-h(i,4)*20,{rz:(h(i,5)-.5)*.25,sway:0}));count('spire')}

  /* ---- in the cave: places round its walls, from the floor's edge (at height 0) up ---- */
  const oy=(C.y+.5)*T,wallAt=(a,z=0)=>{const ca=Math.cos(a),sa=Math.sin(a);let r=0,x=cx,y=oy;for(;r<(C.a+3)*T;r+=2){x=cx+ca*r;y=oy+sa*r;if(z?mass(x,y)>.12&&ceil(x,y)-field.z(x,y)<z:mass(x,y)>.2)break}r-=z?3:1;x=cx+ca*r;y=oy+sa*r;return{x,y,z:field.z(x,y),nx:-ca,ny:-sa}};
  // all round but for the mouth, which is to the south; the first places are the back wall, where you look when you come in
  const ang=(i,N,j=0)=>{const u=((i*.618034+j*.27+.5)%1);return -Math.PI*(-.13+u*1.26)};
  const has=(look.cave&&look.cave.has)||{},each=(k,f)=>{const N=few(has[k]||0);if(has[k])for(let i=0;i<N;i++){f(i,N);count('cave.'+k)}};
  // a place on the roof; free: how far something may hang there and still clear a person's head
  const roof=(i,j)=>{for(let t=0;t<12;t++){const x=cx+(h(i,j+t)*2-1)*(C.a+.5)*T,y=oy+(h(j+t,i+40)*2-1)*(C.b+.4)*T;if(mass(x,y)<.4&&y<yf-20&&ceil(x,y)-field.z(x,y)>60*k3)return{x,y,z:ceil(x,y),free:Math.max(4,ceil(x,y)-field.z(x,y)-50)}}return null};
  each('fern',(i,N)=>{const w=wallAt(ang(i,N));fern(cave,w.x+w.nx*4,w.y+w.ny*4,w.z,13+9*h(i,1))});
  each('moss',(i,N)=>{const u=i%3?0:26+16*h(i,5),w=wallAt(ang(i,N,1),u);for(let k=0;k<3;k++){const r=5+4*h(i,k+2),e=(k-1)*7;cave.push(P(blob(1,i*3+k,.3,1),k%2?grass[0]:'#4a7a3a',w.x-w.ny*e-w.nx*r*.45,w.z+u+(u?h(k,i)*8-4:0),w.y+w.nx*e-w.ny*r*.45,{sx:r,sy:u?r*1.1:r*.5,sz:r,sway:0,round:1}))}if(u&&!light)for(let k=0;k<2;k++)strand(cave,w.x+w.nx*2-w.ny*(k*8-4),w.y+w.ny*2+w.nx*(k*8-4),w.z+u,12+12*h(i,k+8),grass[0],.8)});
  each('stalactite',i=>{const q=roof(i,3);if(!q)return;const l=Math.min(q.free,14+24*h(i,9));bar(cave,[q.x,q.y,q.z+4],[q.x,q.y,q.z-l],3+2.6*h(i,5),i%2?'#7a7a74':'#5e605c',.2,6)});
  each('stalagmite',(i,N)=>{const w=wallAt(ang(i,N,1)),l=12+18*h(i,6);cave.push(P(cyl(.4,4+2*h(i,7),l,6),i%2?'#7a7a74':'#666862',w.x+w.nx*3,w.z+l/2-1,w.y+w.ny*3,S))});
  each('root',i=>{if(look.on&&look.on.reeds||i%3){const q=roof(i,5);if(q)strand(cave,q.x,q.y,q.z+3,Math.min(q.free,22+36*h(i,3)),i%2?'#5c4028':'#7a5636',2.1,9)}else{const w=wallAt(ang(i,9),70);let a=[w.x,w.y,w.z+70];for(let k=1;k<=5;k++){const v=wallAt(ang(i,9)+k*.05*side(i),Math.max(2,70-k*14)),b=[v.x+v.nx*2,v.y+v.ny*2,v.z+Math.max(0,70-k*14)];bar(cave,a,b,3.6-k*.4,'#5c4028',3.2-k*.4,6);a=b}}});
  each('strand',i=>{const q=roof(i,7);if(q)strand(cave,q.x,q.y,q.z+2,Math.min(q.free,16+26*h(i,4)),'#dcd8c8',.4,2)});
  each('web',(i,N)=>{const a=ang(i,N),z=30+30*h(i,2),w=wallAt(a,z);web(cave,[w.x+w.nx*9,w.y+w.ny*9,w.z+z],15+9*h(i,3),[-w.ny,w.nx,0],[w.nx*.45,w.ny*.45,.9])});
  each('bone',(i,N)=>{const w=wallAt(ang(i,N,1)),x=w.x+w.nx*6,y=w.y+w.ny*6;if(i%2)cave.push(P(blob(4.4,i,.1,1),'#e0d8c0',x,w.z+3.4,y,S));for(let k=0;k<3;k++)bar(cave,[x-7+k*3,y-3+k*2,w.z+1],[x+5+k*2,y+3-k*2,w.z+1.6],.9,'#cfc6ac',.8,4)});
  each('mush',(i,N)=>{const w=wallAt(ang(i,N)),k=i%4?0:1;mush(w.x+w.nx*(3+h(i,1)*7),w.y+w.ny*(3+h(i,1)*7),w.z,k?22+9*h(i,2):8+7*h(i,2),[th.glow,'#70e0c0','#f0a040','#c080ff'][i%4])});
  each('glyph',(i,N)=>{/* a carved stone: a frame and signs cut into it, still faintly gold */const a=-Math.PI*(.06+.88*i/(N-1||1)),z=36,w=wallAt(a,z+16),tx=-w.ny,ty=w.nx,o=[w.x+w.nx*4,w.y+w.ny*4,w.z+z],at=(u,v,d=0)=>[o[0]+tx*u+w.nx*d,o[1]+ty*u+w.ny*d,o[2]+v];
    const slab=box(26,36,5);slab.rotateY(-Math.atan2(ty,tx));cave.push(P(slab,'#8a8270',o[0],o[2],o[1],S));const L=[[-9,13,9,13],[-9,-13,9,-13],...[[[-6,8,0,3],[0,3,6,8],[0,3,0,-9],[-5,-4,5,-4]],[[-5,8,5,8],[-5,8,-5,-1],[-5,-1,5,-1],[5,-1,5,-9],[-5,-9,5,-9]],[[0,9,-7,-1],[-7,-1,0,-9],[0,-9,7,-1],[7,-1,0,9]]][i%3]];for(const [a0,b0,a1,b1] of L)bar(caveGlow,at(a0,b0,3),at(a1,b1,3),.7,'#d8a850',.7,4)});
  each('column',(i,N)=>{const w=wallAt(ang(i,N,1)),x=w.x+w.nx*8,y=w.y+w.ny*8,H=i%2?26:58;cave.push(P(cyl(6.4,7,H,10),'#a49c88',x,w.z+H/2,y,S),P(box(18,5,18),'#8a8270',x,w.z+2.5,y,S));if(!(i%2))cave.push(P(box(17,5,17),'#b8ae98',x,w.z+H+2,y,S))});
  each('rubble',(i,N)=>{const w=wallAt(ang(i,N)),r=4+5*h(i,1);cave.push(P(box(r*2,r*1.3,r*1.6),i%2?'#8a8270':'#a49c88',w.x+w.nx*5,w.z+r*.5,w.y+w.ny*5,{ry:i,rz:h(i,2)*.5,sway:0}))});
  each('leaf',(i,N)=>{const w=wallAt(ang(i,N,1)),r=6+7*h(i,1);cave.push(P(blob(1,i,.2,1),th.canopy[i%3],w.x+w.nx*6,w.z+.6,w.y+w.ny*6,{sx:r,sy:1.6,sz:r*.8,sway:0}))});
  const gems=['#70e0d8','#a8dce4','#6aa8ff','#b090ff'];
  each('crystal',(i,N)=>{const w=wallAt(ang(i,N));crystal(caveGlow,w.x+w.nx*2,w.y+w.ny*2,w.z,8+10*h(i,2),[gems[i%4],gems[(i+1)%4]])});
  each('roofcrystal',i=>{const q=roof(i,2);if(q)crystal(caveGlow,q.x,q.y,q.z+3,Math.min(q.free/3.8,5+6*h(i,4)),[gems[(i+2)%4],gems[i%4]],-1)});
  each('shard',(i,N)=>{const w=wallAt(ang(i,N));crystal(caveGlow,w.x+w.nx*2,w.y+w.ny*2,w.z,7+7*h(i,2),['#9a5af0','#c080ff'])});
  each('thorn',(i,N)=>{const w=wallAt(ang(i,N,1),50);let a=[w.x,w.y,w.z+50+20*h(i)];for(let k=1;k<=4;k++){const b=[w.x+w.nx*k*7+(h(i,k)-.5)*9,w.y+w.ny*k*7,a[2]-9-5*h(k,i)];bar(cave,a,b,2.6-k*.45,'#1e1628',2.1-k*.45,5);bar(cave,b,[b[0]+4,b[1],b[2]+6],.8,'#4a2440',.1,4);a=b}});
  each('pale',(i,N)=>{const w=wallAt(ang(i,N)),x=w.x+w.nx*7,y=w.y+w.ny*7,H=8+6*h(i,1);bar(cave,[x,y,w.z],[x+1,y+1,w.z+H],.6,'#5a9a48',.4,4);caveGlow.push(P(blob(2.7,i,.2,1),i%2?'#c8e8f0':'#a8dce4',x+1,w.z+H+1,y+1,{sy:.7,sway:0}))});

  const put=(parts,mat,name)=>{const geo=merge(parts);if(!geo)return;const m=new Mesh(geo,mat);m.name=name;m.userData.shared=1;if(mat===mats.still)m.castShadow=m.receiveShadow=true;g.add(m)};
  put(out,mats.still,'fall-on');put(glow,mats.glow,'fall-glow');put(cave,mats.still,'cave-in');put(caveGlow,mats.glow,'cave-glow');return n}
