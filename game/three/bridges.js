/* Bridges (GRAPHIC_UP_PLAN Phase 6, 2026-12-17). Every bridge over a stage's river is built whole, in the kind the look sheet gives that stage:
   planks with rope or wooden rails, logs, boardwalks on stilts, stone with low walls, stone arches (one broken and mended with planks), an
   arched wooden bridge, a fallen mushroom stalk, a giant root arching over, an iron bridge hung on chains, planks with lanterns. Posts, piers
   and arches go down into the water. The deck follows deck(x,y) from the ground field, which is also where feet go, so on an arch you walk up
   and over it. Rails stand only along the sides that touch water, where the rules' water borders are.
   Drawing only: the rules see the bridge's tiles (ground 4). The map's bridges come from game.js (w.bridges: x0, x1, y0, y1 in tiles). */
import {kitPart as P,kitMerge as merge,kitCyl as cyl,kitBox as box,kitBlob as blob} from './vegetation.js';
import {Group,Mesh} from '../vendor/three.module.js';

/* deck: what you walk on; rail: what runs along the sides over the water; post: what goes down into the water; arch: how high the middle
   rises above the ends; lamps: lanterns on the posts; mend: the middle is broken and mended with planks */
export const BRIDGE_KINDS={
  rope:{deck:'plank',rail:'rope',post:'pile',arch:4},
  plank:{deck:'plank',rail:'wood',post:'pile',arch:3},
  log:{deck:'log',rail:'log',post:'pile',arch:0},
  stilts:{deck:'plank',rail:'wood',post:'stilt',arch:0},
  stone:{deck:'stone',rail:'wall',post:'pier',arch:5},
  arch:{deck:'stone',rail:'wall',post:'arch',arch:16},
  mended:{deck:'stone',rail:'wall',post:'arch',arch:16,mend:1},
  woodarch:{deck:'plank',rail:'wood',post:'pile',arch:15},
  stalk:{deck:'stalk',rail:'rope',post:'none',arch:0},
  root:{deck:'root',rail:'rootlet',post:'none',arch:18},
  iron:{deck:'iron',rail:'chain',post:'pier',arch:2},
  lantern:{deck:'plank',rail:'wood',post:'pile',arch:3,lamps:1}
};
/* Each stage's bridges, in the order the map lists them (the top of the map first), from the look sheet. dress: what hangs on them. */
export const STAGE_BRIDGES={1:['rope'],2:['log','plank'],3:['stilts','stilts'],4:['stone'],5:['stalk'],6:['arch','mended'],7:['woodarch'],8:['root','lantern'],9:['stone'],10:['iron','stone']};
export const BRIDGE_DRESS={4:'web',9:'thornbush'};
export const bridgeKind=(st,k)=>{const l=STAGE_BRIDGES[st&&st.stage]||['plank'];return BRIDGE_KINDS[l[k%l.length]]};

const WOOD=['#a67c4e','#c69c66','#b48a58','#9a7044'],WOOD_D='#6e4e30',PILE='#5a3e26',ROPE='#c8b48a',IRON='#34343c',IRON_L='#55555f',BARK=['#4a3828','#5a4430','#3e3022'],STALK=['#e6dcc6','#cfc2a6'],LAMP='#ffcf70';
/* field: the ground field (deck, water); mats: {still, glow}; stone: three stone colours for the stage */
export function buildBridges(st,th,field,mats,stone){
  const {MW,MH,T,map,ground}=st,root=new Group(),k3=field.k3||1,WZ=field.water,BED=WZ-5*k3,bed=(x,y)=>Math.min(field.z?field.z(x,y):BED,BED)-1.5,S=stone||['#8a867a','#a29d90','#6e6a62'],
    wet=(x,y)=>x>=0&&y>=0&&x<MW&&y<MH&&!map[y*MW+x]&&ground[y*MW+x]===3;
  (st.bridges||[]).forEach((b,k)=>{
    const K=bridgeKind(st,k),parts=[],glow=[],X0=b.x0*T,X1=(b.x1+1)*T,Y0=b.y0*T,Y1=(b.y1+1)*T,L=X1-X0,W=Y1-Y0,yc=(Y0+Y1)/2,mid=(b.x0+b.x1)/2,
      z=x=>field.deck(Math.max(X0,Math.min(X1-.01,x)),yc),slope=x=>Math.atan2(z(x+2)-z(x-2),4),h=(i,j=0)=>{const s=Math.sin(i*127.1+j*311.7+k*74.7)*43758.5453;return s-Math.floor(s)},
      broke=i=>!!K.mend&&Math.abs(i-mid)<1;
    // a straight piece from (xa, za) to (xb, zb), x along the bridge and z up, at y across it: a box w high and d deep, or a round bar r thick
    const bar=(xa,za,xb,zb,y,col,{w=2,d=2,r=0,s=6,to=parts}={})=>{const dx=xb-xa,dz=zb-za,l=Math.hypot(dx,dz),a=Math.atan2(dz,dx);
      to.push(r?P(cyl(r,r,l,s),col,(xa+xb)/2,(za+zb)/2,y,{rz:a-Math.PI/2,sway:0}):P(box(l,w,d),col,(xa+xb)/2,(za+zb)/2,y,{rz:a,sway:0}))};
    const upright=(x,y,z0,z1,col,r=2)=>bar(x,z0,x,z1,y,col,{r,s:7}),square=(x,y,z0,z1,col,w=3.4)=>parts.push(P(box(w,z1-z0,w),col,x,(z0+z1)/2,y,{sway:0}));
    // the deck, tile by tile, tilted to follow the arch
    if(K.deck==='log')for(let q=0;q<5;q++){const r=W/10.4,y=Y0+W*(q+.5)/5,zc=z(X0)-r+1;bar(X0-7,zc,X1+7,zc,y,BARK[q%3],{r,s:9});for(const x of [X0-7.2,X1+7.2])parts.push(P(cyl(r*.82,r*.82,.6,9),'#c89a5c',x,zc,y,{rz:Math.PI/2,sway:0}))}
    if(K.deck==='stalk'){const R=W*.42;bar(X0-36,z(X0)-R-1.6,X1+24,z(X1)-R-1.6,yc,STALK[0],{r:R,s:18});for(let a=0;a<3;a++)bar(X0-36+a*.5,z(X0)-R-1.6,X0-34+a*.5,z(X0)-R-1.6,yc,STALK[1],{r:R*(1.02+a*.02),s:18});
      parts.push(P(blob(R*1.7,k+3,.08),(th.canopy||['#c46a3a'])[k%3],X0+L*.68,bed(X0+L*.68,Y1+R*1.4)+R*.5,Y1+R*1.4,{sy:.42,rz:.45,rx:.2,sway:0,round:1}))}
    for(let i=b.x0;i<=b.x1;i++){const xa=i*T,xb=xa+T,dk=broke(i)?'plank':K.deck;
      if(dk==='plank'||dk==='stalk'){for(let q=0;q<5;q++){const x=xa+4+q*8;parts.push(P(box(6.6,1.7,W-(dk==='stalk'?8:3)+h(i,q)*1.5),WOOD[(i+q)%4],x,z(x)-.85,yc,{rz:slope(x),sway:0}))}
        if(dk==='plank')for(const y of [Y0+14,Y1-14])bar(xa,z(xa)-3.3,xb,z(xb)-3.3,y,WOOD_D,{w:3.4,d:4})}
      else if(dk==='stone')for(const [y,d] of [[Y0+W*.25,W*.5],[Y1-W*.25,W*.5]])for(let q=0;q<2;q++){const x0=xa+q*T/2,x1=x0+T/2;bar(x0+.3,z(x0)-1.6,x1-.3,z(x1)-1.6,y,S[(i+q+(y>yc?1:0))%3],{w:3.2,d:d-.8})}
      else if(dk==='iron'){bar(xa,z(xa)-.8,xb,z(xb)-.8,yc,IRON_L,{w:1.6,d:W-4});for(const y of [Y0+3,Y1-3])bar(xa,z(xa)-4,xb,z(xb)-4,y,IRON,{w:6,d:3})}
      else if(dk==='root')for(let q=0;q<4;q++){const y=Y0+W*(q+.5)/4,r=W/8.5;bar(xa-1,z(xa)-r+1.2,xb+1,z(xb)-r+1.2,y,BARK[(q+i)%3],{r,s:7})}}
    // what goes down into the water
    if(K.post==='stilt')for(let i=b.x0;i<=b.x1+1;i++)for(const y of [Y0+5,yc,Y1-5])upright(i*T,y,bed(i*T,y)-2,z(i*T)-2,PILE,1.7);
    if(K.post==='pier')for(const f of [1/3,2/3]){const x=X0+L*f,B=bed(x,yc)-1;parts.push(P(box(14,z(x)-B,W-10),S[2],x,(z(x)+B)/2-1,yc,{sway:0}),P(box(9,z(x)-B-2,9),S[0],x,(z(x)+B)/2-2,Y0-1,{ry:Math.PI/4,sway:0}))}
    if(K.post==='arch'){const top=Math.max(WZ+4,z(X0+L/2)-6),zr=x=>WZ-1+(top-WZ+1)*Math.sin(Math.PI*(x-X0)/L);
      for(let x=X0;x<X1-1;x+=10){const xb=Math.min(X1,x+10),i=Math.floor((x+5)/T);if(broke(i))continue;bar(x,zr(x)-3,xb,zr(xb)-3,yc,S[(x/10|0)%2],{w:6,d:W-2});
        for(const y of [Y0+2.6,Y1-2.6]){const zm=(zr(x)+zr(xb))/2,dm=(z(x)+z(xb))/2;if(dm-zm>1)parts.push(P(box(xb-x,dm-zm,5),S[((x/10|0)+1)%3],(x+xb)/2,(dm+zm)/2-.5,y,{sway:0}))}}}
    // the rails, along the sides that touch water
    for(const [ye,ty,s] of [[Y0,b.y0-1,-1],[Y1,b.y1+1,1]]){const y=ye-s*2.5,on=i=>i>=b.x0&&i<=b.x1&&wet(i,ty);
      if(K.rail==='chain'&&on(Math.round(mid))){const xa=X0+4,xb=X1-4,top=z(xa)+56,low=z(X0+L/2)+15,zc=x=>top-(top-low)*(1-((x-(xa+xb)/2)/((xb-xa)/2))**2);
        for(const x of [xa,xb]){parts.push(P(box(7,58,7),IRON,x,z(x)+28,y,{sway:0}),P(box(9,3,9),IRON_L,x,z(x)+58,y,{sway:0}))}
        let n=0;for(let x=xa;x<xb-1;x+=7,n++)bar(x,zc(x),Math.min(xb,x+7),zc(Math.min(xb,x+7)),y,n%2?IRON_L:IRON,{w:n%2?2.4:1.4,d:n%2?1.4:2.4});
        for(let i=b.x0+1;i<=b.x1;i++)bar(i*T,zc(i*T),i*T,z(i*T)+9,y,IRON,{r:.6,s:4})}
      for(let i=b.x0;i<=b.x1;i++){if(!on(i))continue;const xa=i*T,xb=xa+T,xm=xa+T/2,last=!on(i+1),rail=broke(i)?'wood':K.rail,ends=last?[xa,xb]:[xa];
        if(rail==='wood'){for(const x of ends)square(x,y,z(x)-1,z(x)+18.5,WOOD_D);if(!last)square(xm,y,z(xm)-1,z(xm)+16,WOOD[3],2.6);bar(xa,z(xa)+17.4,xb,z(xb)+17.4,y,WOOD[1],{w:2.4,d:3.4});bar(xa,z(xa)+9.5,xb,z(xb)+9.5,y,WOOD[0],{w:2.6,d:1.6})}
        else if(rail==='rope'){for(const x of ends)upright(x,y,z(x)-1,z(x)+19,WOOD_D,1.7);for(const [hh,sg] of [[15.5,2.4],[9,1.8]]){bar(xa,z(xa)+hh,xm,z(xm)+hh-sg,y,ROPE,{r:.55,s:4});bar(xm,z(xm)+hh-sg,xb,z(xb)+hh,y,ROPE,{r:.55,s:4})}}
        else if(rail==='log'){for(const x of ends)upright(x,y,z(x)-1,z(x)+14,BARK[2],2.2);bar(xa-1,z(xa)+12.5,xb+1,z(xb)+12.5,y,BARK[1],{r:2.6,s:7})}
        else if(rail==='wall'){bar(xa,z(xa)+4.5,xb,z(xb)+4.5,y,S[2],{w:9.5,d:6});bar(xa-.3,z(xa)+10,xb+.3,z(xb)+10,y,S[1],{w:2,d:7.6})}
        else if(rail==='rootlet'){bar(xa,z(xa)+1,xm,z(xm)+13,y,BARK[1],{r:1.7,s:5});bar(xm,z(xm)+13,xb,z(xb)+2,y,BARK[0],{r:1.4,s:5})}
        else if(rail==='chain'){bar(xa,z(xa)+9,xb,z(xb)+9,y,IRON,{w:1.6,d:1.6})}
        // piles under the posts
        if((K.post==='pile'||broke(i))&&rail!=='wall')for(const x of ends)upright(x,y+s*1.5,bed(x,y)-2,z(x)-2,PILE,2.5);
        // lanterns on every other post
        if(K.lamps&&(i-b.x0)%2===0){parts.push(P(box(5.4,1.2,5.4),WOOD_D,xa,z(xa)+24.6,y,{sway:0}),P(box(1,4,1),WOOD_D,xa,z(xa)+20,y,{sway:0}));glow.push(P(box(3.6,4.6,3.6),LAMP,xa,z(xa)+21.6,y,{sway:0,glow:true}))}}}
    const add=(list,mat)=>{const g=merge(list);if(!g)return;g.computeBoundingSphere();const m=new Mesh(g,mat);m.castShadow=mat===mats.still;m.receiveShadow=true;m.renderOrder=6;m.userData.bridge=k;root.add(m)};
    add(parts,mats.still);add(glow,mats.glow)});
  root.userData.dispose=()=>root.children.forEach(m=>m.geometry.dispose());return root}
