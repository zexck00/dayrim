/* ---------- Quest guidance (owner request 2026-12-02) ----------
   A lit channel on the ground from your feet to the quest you follow, round walls and water, with a beacon of light at the end; a large
   pointer with the name and the distance; and a zoomed minimap with the route on it. Drawing only: it reads the same targets as the
   quests panel (objTargets), online too, and changes nothing in the rules. */
const GUIDE={every:.45,step:34,near:70,col:'255,208,84',max:26};
const ROUTE={t:-9,key:'',pts:[],len:0,from:null,d:null,q:null};
/* where to go now: what is tracked, or the open boss gate when nothing else is */
function guideTargets(){if(!G||!G.p||!G.w)return[];if(G.boss||G.shadeUp||store.get('dayrim-track')==='off')return[];const tq=trackedQuest();if(!tq&&G.gate&&G.gate.open)return[{x:G.gate.x,y:G.gate.y,label:'Boss gate',gate:1}];const L=objTargets();if(L.length||tq||G.story)return L;const e=huntFor();return e?[{x:e.x,y:e.y,label:'Nearest villain',hunt:1}]:L}
/* with nothing else to do the path leads to the nearest villain, and stays on that one unless another gets much closer */
let huntE=null;
function huntFor(){const p=G.p,ok=e=>e&&!e.dead&&!e.ally&&G.enemies.includes(e);if(G.mode!=='play')return null;let b=null,bd=1e9;for(const e of G.enemies){if(!ok(e))continue;const d=dist(e,p);if(d<bd){b=e;bd=d}}if(bd<340)return null;if(!ok(huntE)||dist(huntE,p)>bd*1.5)huntE=b;return huntE}
const guideTitle=()=>{const q=trackedQuest(),c=typeof objNow==='function'&&objNow();return G.swarm?(G.swarm.over?'Run ended':'The Swarm · wave '+G.swarm.wave):G.boss?'Defeat '+G.boss.name:q?(sideDef(q.id)||{}).title||'':G.gate.open?'Enter the boss gate':G.story?storyTitle():c?objLine(c):'Defeat '+foeWord()};
const guideState=()=>{if(G.swarm)return G.swarm.breakT>0?'Next wave in '+Math.ceil(G.swarm.breakT)+' s':(G.swarm.left||0)+' left';const q=trackedQuest();if(!q)return G.gate.open||G.boss||G.story||(typeof objNow==='function'&&objNow())?'':Math.min(G.killsStage,quota(G.stage))+' of '+quota(G.stage);const d=sideDef(q.id)||{};return q.st===0?'Talk to '+d.giver:q.need>1?Math.floor(q.have)+' of '+q.need+(q.kind==='hold'?' seconds':' '+(d.item||'')):({rescue:'Find: ',bounty:'Defeat: '}[q.kind]||'')+(d.item||'')};
/* The haven's house has one door, in the south wall, so a route in or out of it goes through there */
const doorSpot=()=>({x:G.safe.x,y:G.safe.y+HAVEN.d/2+26}),inHouse=o=>Math.abs(o.x-G.safe.x)<HAVEN.w/2+4&&Math.abs(o.y-G.safe.y)<HAVEN.d/2+4;
function clearWay(ax,ay,bx,by){const d=Math.hypot(bx-ax,by-ay),n=Math.ceil(d/14);for(let i=0;i<=n;i++)if(blocked(ax+(bx-ax)*i/n,ay+(by-ay)*i/n,11))return false;return true}
function guideRoute(){const R=ROUTE,p=G.p,T0=guideTargets();if(!T0.length||p.deadT>0||p.respawnT>0){R.pts=[];R.len=0;R.to=null;return R}
  const who=(store.get('dayrim-track')||'')+(T0[0].hunt?'h':'')+T0.length;if(R.w===G.w&&who===R.who&&G.t-R.t<GUIDE.every&&G.t>=R.t){if(R.pts.length)R.pts[0]={x:p.x,y:p.y};return R}R.w=G.w;R.who=who;R.t=G.t;
  const N=MW*MH;if(!R.d||R.d.length!==N){R.d=new Int16Array(N);R.q=new Int32Array(N)}const D=R.d,Q=R.q,map=G.w.map;D.fill(-1);let h=0,t=0;const home=inHouse(p),cell=(x,y)=>idx(clamp(x/T|0,0,MW-1),clamp(y/T|0,0,MH-1));
  // tiles covered by the house are closed; inside it the route starts (or ends) at the door
  const x0=(G.safe.x-HAVEN.w/2)/T|0,x1=(G.safe.x+HAVEN.w/2)/T|0,y0=(G.safe.y-HAVEN.d/2)/T|0,y1=(G.safe.y+HAVEN.d/2)/T|0,shut=c=>{const x=c%MW,y=c/MW|0;return x>=x0&&x<=x1&&y>=y0&&y<=y1},door=doorSpot();
  const ends=T0.map(o=>{const e=inHouse(o)?door:freeSpot(o.x,o.y,11);return{c:cell(e.x,e.y),o,e}});for(const e of ends)if(D[e.c]<0){D[e.c]=0;Q[t++]=e.c}
  const start=home?door:p,s=cell(start.x,start.y);
  while(h<t&&D[s]<0){const c=Q[h++],x=c%MW,y=c/MW|0,d=D[c]+1;for(const [n,ok] of [[c-1,x>0],[c+1,x<MW-1],[c-MW,y>0],[c+MW,y<MH-1]])if(ok&&D[n]<0&&!map[n]&&!(shut(n)&&n!==s)){D[n]=d;Q[t++]=n}}
  if(D[s]<0){const o=T0.slice().sort((a,b)=>dist(a,p)-dist(b,p))[0];R.pts=[{x:p.x,y:p.y},{x:o.x,y:o.y}];R.to=o;R.len=dist(p,o);return R}
  const raw=[{x:p.x,y:p.y}];if(home)raw.push({x:G.safe.x,y:G.safe.y+HAVEN.d/2-20},door);let c=s,guard=0;
  while(D[c]>0&&guard++<N){const x=c%MW,y=c/MW|0;let b=c,bd=D[c];for(let j=-1;j<=1;j++)for(let i=-1;i<=1;i++){if(!i&&!j)continue;const nx=x+i,ny=y+j;if(nx<0||ny<0||nx>=MW||ny>=MH)continue;const n=idx(nx,ny);if(D[n]<0||D[n]>=bd)continue;if(i&&j&&(map[idx(nx,y)]||map[idx(x,ny)]))continue;bd=D[n];b=n}if(b===c)break;c=b;raw.push({x:(c%MW+.5)*T,y:((c/MW|0)+.5)*T})}
  const end=ends.find(e=>e.c===c)||ends[0];if(inHouse(end.o))raw.push(door);raw.push({x:end.o.x,y:end.o.y});
  // pull the string tight: keep only the corners that matter (a limited look-ahead keeps this cheap)
  const k0=home?2:0,out=raw.slice(0,k0+1);let i=k0;while(i<raw.length-1){let j=Math.min(raw.length-1,i+14);while(j>i+1&&!clearWay(raw[i].x,raw[i].y,raw[j].x,raw[j].y))j--;out.push(raw[j]);i=j}
  R.pts=out;R.to=end.o;R.len=0;for(let n=1;n<out.length;n++)R.len+=Math.hypot(out[n].x-out[n-1].x,out[n].y-out[n-1].y);return R}
/* every `step` units along the route from `from` to `to`: f(x,y,angle,distance) */
function alongRoute(pts,from,to,step,f){let d0=0,next=from;for(let i=1;i<pts.length;i++){const a=pts[i-1],b=pts[i],L=Math.hypot(b.x-a.x,b.y-a.y);if(L<.01)continue;const an=Math.atan2(b.y-a.y,b.x-a.x);while(next<=d0+L){if(next>to)return;const k=(next-d0)/L;f(a.x+(b.x-a.x)*k,a.y+(b.y-a.y)*k,an,next);next+=step}d0+=L}}
const guideOn=()=>G.mode==='play'&&!!G.p&&!(G.p.deadT>0)&&!G.relax;
/* The channel, drawn on the ground under everyone */
function drawGuide(VX){if(!guideOn())return;const R=guideRoute();if(R.pts.length<2||R.len<GUIDE.near)return;const C=GUIDE.col,view=Math.min(R.len-22,1500),t=reduced?0:G.t,tp=VX&&tpWant(),S=tp?.55*Math.pow(tpMag(),-.8):1;// third person: as small as the bodies there, smaller still and faint through the zoom, and without floating blocks
  ctx.save();if(tp)ctx.globalAlpha=1-.6*clamp(TP.zm,0,1);ctx.lineJoin='round';ctx.lineCap='round';
  // the bed: a soft wide band with two bright rails
  const path=()=>{ctx.beginPath();let d=0,first=true;for(let i=1;i<R.pts.length;i++){const a=R.pts[i-1],b=R.pts[i],L=Math.hypot(b.x-a.x,b.y-a.y);if(L<.01)continue;if(first){const k=Math.min(1,40/L);ctx.moveTo(a.x+(b.x-a.x)*k,a.y+(b.y-a.y)*k);first=false}ctx.lineTo(b.x,b.y);d+=L;if(d>view+200)break}};
  path();ctx.strokeStyle='rgba(20,12,4,.22)';ctx.lineWidth=34*S;ctx.stroke();path();ctx.strokeStyle='rgba('+C+',.2)';ctx.lineWidth=28*S;ctx.stroke();path();ctx.strokeStyle='rgba('+C+',.13)';ctx.lineWidth=14*S;ctx.stroke();
  // arrows running along it towards the quest
  alongRoute(R.pts,46+(t*70)%GUIDE.step,view,GUIDE.step,(x,y,a,d)=>{const f=Math.min(1,(d-30)/60)*Math.max(.35,1-d/1700);ctx.save();ctx.translate(x,y);ctx.rotate(a);ctx.scale(S,S);ctx.beginPath();ctx.moveTo(11,0);ctx.lineTo(-3,-12);ctx.lineTo(-9,-12);ctx.lineTo(3,0);ctx.lineTo(-9,12);ctx.lineTo(-3,12);ctx.closePath();ctx.strokeStyle='rgba(40,22,4,'+(.7*f).toFixed(2)+')';ctx.lineWidth=4;ctx.stroke();ctx.fillStyle='rgba('+(G.gate.open&&R.to&&R.to.gate?'255,132,104':'255,222,120')+','+(.95*f).toFixed(2)+')';ctx.fill();ctx.restore()});
  if(VX&&!(tp&&TP.zm>.3))alongRoute(R.pts,60+(t*70)%(GUIDE.step*3),view,GUIDE.step*3,(x,y,a,d)=>{vxB(x,y,(9+(reduced?0:Math.sin(G.t*4+d*.02)*4))*S,4.5*S,0xffe08a,1)});
  ctx.restore();
  // the beacon: a ring on the ground and, in the voxel view, a column of light with blocks rising in it
  for(const o of guideTargets().slice(0,6)){const on=o===R.to||(R.to&&o.x===R.to.x&&o.y===R.to.y),r=(on?30:20)*(tp?.65:1),pu=reduced?.5:.5+.5*Math.sin(G.t*4);ctx.save();if(tp)ctx.globalAlpha=1-.6*clamp(TP.zm,0,1);ctx.strokeStyle='rgba('+C+','+(on?.9:.5)+')';ctx.lineWidth=(on?4:2.5)*S;ctx.beginPath();ctx.arc(o.x,o.y,r+pu*5*S,0,TAU);ctx.stroke();ctx.fillStyle='rgba('+C+',.14)';ctx.fill();ctx.restore();
    if(VX&&!(tp&&(o.hunt||TP.zm>.3))){const H=(on?190:110)*(tp?.7:1),b=tp?.6:1;for(let z=6;z<H;z+=13)vxB(o.x,o.y,z,(on?7:4.5)*b*(1-z/H*.75),z%26<13?0xffe9a8:0xffc84a,1);for(let i=0;i<(on?8:4);i++){const a=(reduced?0:G.t*2)+i*TAU/(on?8:4),z=reduced?30:vxFr(G.t*.5+i*.31)*H*.8;vxB(o.x+Math.cos(a)*r*.75,o.y+Math.sin(a)*r*.75,z,4*b,0xfff0c0,1)}}}}
/* ---- the pointer: name and distance over the target in view, a big arrow on the screen edge when it is not ---- */
const metres=d=>Math.max(1,Math.round(d/40))+' m';
function guidePlate(x,y,name,d,col){ctx.font='700 14px "Alegreya",serif';const wn=ctx.measureText(name).width;ctx.font='700 12px "IBM Plex Mono",monospace';const wd=ctx.measureText(d).width,w=wn+wd+30;x=clamp(x,w/2+8,W-w/2-8);vxuiBox(x-w/2,y-13,w,26,{edge:col,a:.95});ctx.textBaseline='middle';ctx.textAlign='left';ctx.font='700 14px "Alegreya",serif';ctx.fillStyle='#fff3d2';ctx.fillText(name,x-w/2+9,y+.5);ctx.textAlign='right';ctx.font='700 12px "IBM Plex Mono",monospace';ctx.fillStyle=col;ctx.fillText(d,x+w/2-9,y+.5);ctx.textBaseline='alphabetic'}
function drawObjPointer(){
  if(!G.p||!guideOn())return;const list=guideTargets();if(!list.length)return;const R=guideRoute(),portrait=portraitHud(),z=zoom/hudK,cam=G.cam,m=56,pad=portrait||touchMode?64:96,top=portrait?portraitBounds().top:pad,bottom=portrait?portraitBounds().bottom:H-pad-20,cx=W/2,cy=(top+bottom)/2;
  for(const o of list.slice(0,6)){const on=R.to&&o.x===R.to.x&&o.y===R.to.y;let sx=W/2+(o.x-cam.x)*z,sy=H/2+(o.y-cam.y)*z;if(vxOn()){const P=vxHud(o.x,o.y,0);sx=P.x;sy=P.y}
    const inside=sx>m&&sx<W-m&&sy>(portrait?top:m)&&sy<(portrait?bottom:H-m),far=on?R.len:Math.hypot(o.x-G.p.x,o.y-G.p.y),col=o.gate?'#ff9a80':'#ffd45a',pu=reduced?0:Math.sin(G.t*4);if(!inside&&!on)continue;
    ctx.save();ctx.globalAlpha=on?1:.75;
    if(inside){const y=Math.max((portrait?top:m)+10,sy-(vxOn()?118:74)*Math.max(.8,z)-6-4*pu);if(far>GUIDE.near||!on)guidePlate(sx,y,o.label,metres(far),col);ctx.fillStyle='#1a0f04';ctx.beginPath();ctx.moveTo(sx,y+31);ctx.lineTo(sx-12,y+15);ctx.lineTo(sx+12,y+15);ctx.closePath();ctx.fill();ctx.fillStyle=col;ctx.beginPath();ctx.moveTo(sx,y+27);ctx.lineTo(sx-8,y+17);ctx.lineTo(sx+8,y+17);ctx.closePath();ctx.fill()}
    else{// the edge arrow follows the route, so it shows the way to walk and not the line through the walls
      let tx=sx,ty=sy;{let g=null;alongRoute(R.pts,Math.min(260,R.len*.9),1e9,1e9,(x,y)=>{g=g||{x,y}});if(g){if(vxOn()){const P=vxHud(g.x,g.y,0);tx=P.x;ty=P.y}else{tx=W/2+(g.x-cam.x)*z;ty=H/2+(g.y-cam.y)*z}}}
      const me=vxOn()?vxHud(G.p.x,G.p.y,0):{x:W/2+(G.p.x-cam.x)*z,y:H/2+(G.p.y-cam.y)*z},a=Math.atan2(ty-me.y,tx-me.x),hw=W/2-pad,hh=(bottom-top)/2,k=Math.min(hw/Math.max(Math.abs(Math.cos(a)),1e-6),hh/Math.max(Math.abs(Math.sin(a)),1e-6))*.94,ey=cy+Math.sin(a)*k,ex=Math.min(cx+Math.cos(a)*k,touchMode&&!portrait?(ey>H*.4?W*.6:W-130):!touchMode&&ey<480?W-(W<1000?200:250):W-pad);
      ctx.save();ctx.translate(ex+Math.cos(a)*pu*4,ey+Math.sin(a)*pu*4);ctx.rotate(a);ctx.beginPath();ctx.moveTo(26,0);ctx.lineTo(-10,-19);ctx.lineTo(-3,0);ctx.lineTo(-10,19);ctx.closePath();ctx.lineWidth=6;ctx.lineJoin='round';ctx.strokeStyle='#1a0f04';ctx.stroke();ctx.fillStyle=col;ctx.fill();ctx.fillStyle='rgba(255,255,255,.45)';ctx.beginPath();ctx.moveTo(22,-1);ctx.lineTo(-8,-16);ctx.lineTo(-3,-3);ctx.closePath();ctx.fill();ctx.restore();
      guidePlate(ex-Math.cos(a)*8,ey-Math.sin(a)*8+(Math.sin(a)<-.5?38:-34),o.label,metres(far),col)}
    ctx.restore()}}
/* ---- the minimap: the ground near you at about three times the old size, turned the way the screen is turned ----
   Redrawn 2026-12-10 (owner: "less pixel, more 3D like but easy to see and read, dynamic and animated"). It is baked once a
   map at 8 px a tile: the ground is smoothed instead of blocky, and the walls stand up with soft rounded edges, lit from the
   top left, a dark outline and a shadow down and to the right, so paths read at a glance. Live on top: water glints, cloud
   shadows drift with the wind, the route flows, a ring pulses round you, and chests near you glow (hidden ones only when
   close, so they stay a find). Icons: you (white arrow), party, enemies, boss, castle, gate, people with a quest (!), the
   spring, and the quest you follow with the route to it; things outside the window sit on its rim. */
const MAPHI={w:null,cv:null,K:8},MINI_CHEST={see:520,hid:240,cloud:900};
function miniHi(){const M=MAPHI;if(M.w===G.w&&M.cv)return M.cv;M.w=G.w;const K=M.K,Wd=MW*K,Hd=MH*K,cv=M.cv=document.createElement('canvas');cv.width=Wd;cv.height=Hd;const g=cv.getContext('2d');
  g.imageSmoothingEnabled=true;g.drawImage(mini,0,0,Wd,Hd);let img;try{img=g.getImageData(0,0,Wd,Hd)}catch(e){return cv}
  const d=img.data,map=G.w.map,h=new Float32Array(Wd*Hd);
  // wall height between tile centres, so a wall's edge is soft and its corners round off
  for(let py=0;py<Hd;py++){const fy=(py+.5)/K-.5,y0=fy<0?0:Math.min(MH-1,fy|0),y1=Math.min(MH-1,y0+1),ty=Math.max(0,Math.min(1,fy-y0));
    for(let px=0;px<Wd;px++){const fx=(px+.5)/K-.5,x0=fx<0?0:Math.min(MW-1,fx|0),x1=Math.min(MW-1,x0+1),tx=Math.max(0,Math.min(1,fx-x0)),a=map[y0*MW+x0]?1:0,b=map[y0*MW+x1]?1:0,c=map[y1*MW+x0]?1:0,e=map[y1*MW+x1]?1:0;
      h[py*Wd+px]=(a+(b-a)*tx)*(1-ty)+(c+(e-c)*tx)*ty}}
  const B=(G.w.biome&&G.w.biome.w)||['#3a3a34','#4a4a42'],rgb=c=>{const n=parseInt(String(c).slice(1),16);return[n>>16&255,n>>8&255,n&255]},w0=rgb(B[1]||B[0]),wc=w0.map(v=>v*.62+18),S=Math.round(K*.75);
  // each pixel blends the wall top and the ground across the edge, under a soft dark outline, so edges stay smooth
  const ss=(a,b,x)=>{const t=Math.max(0,Math.min(1,(x-a)/(b-a)));return t*t*(3-2*t)};
  for(let py=0;py<Hd;py++)for(let px=0;px<Wd;px++){const i=py*Wd+px,v=h[i],o=i*4,mw=ss(.44,.56,v),line=1-.5*Math.max(0,1-Math.abs(v-.5)/.07);let r=0,gg=0,bb=0;
    if(mw>0){const gx=(px<Wd-1?h[i+1]:v)-(px>0?h[i-1]:v),gy=(py<Hd-1?h[i+Wd]:v)-(py>0?h[i-Wd]:v),lit=Math.max(-.55,Math.min(.65,(gx+gy)*K*.6)),tile=((px/K|0)*7+(py/K|0)*13)%3*.035,f=(1+lit+tile)*(.86+.18*v)*mw;
      r=wc[0]*f;gg=wc[1]*f;bb=wc[2]*f}
    if(mw<1){const sx=Math.max(0,px-S),sy=Math.max(0,py-S),hs=h[sy*Wd+sx],sh=1-.42*ss(.3,.62,hs),ao=(1-Math.min(v,.5)*.7)*sh*(1-mw);
      r+=(d[o]*.86+236*.14)*ao;gg+=(d[o+1]*.86+224*.14)*ao;bb+=(d[o+2]*.86+196*.14)*ao}
    r*=line;gg*=line;bb*=line;d[o]=r>255?255:r;d[o+1]=gg>255?255:gg;d[o+2]=bb>255?255:bb;d[o+3]=255}
  g.putImageData(img,0,0);return cv}
/* o.oct: in third person, turned so that up is where you look, in an eight-sided window (the frame is pvMap's, povhud.js) */
function drawMiniMap(x,y,w,h,span,o={}){const p=G.p,k=w/(span*T),oct=o.oct,rot=oct?-(TP.yaw||0)-Math.PI/2:vxOn()?Math.PI/4:0,ca=Math.cos(rot),sa=Math.sin(rot),cx=x+w/2,cy=y+h/2,cv=miniHi(),K=MAPHI.K,q=o.small?.8:1;
  if(!oct)vxuiBox(x-4,y-4,w+8,h+8,{edge:'#e0b060',a:1});ctx.save();if(oct)pvOct(x,y,w,h,oct);else{ctx.beginPath();ctx.rect(x,y,w,h)}ctx.clip();ctx.fillStyle='#14110c';ctx.fillRect(x,y,w,h);
  ctx.save();ctx.translate(cx,cy);ctx.rotate(rot);ctx.scale(k*T/K,k*T/K);ctx.imageSmoothingEnabled=true;ctx.drawImage(cv,-p.x/T*K,-p.y/T*K);ctx.restore();
  const at=(ox,oy)=>{const dx=(ox-p.x)*k,dy=(oy-p.y)*k;return{x:cx+dx*ca-dy*sa,y:cy+dx*sa+dy*ca}},m=7*q,rim=P=>{const dx=P.x-cx,dy=P.y-cy,f=oct?Math.min(1,(w/2-m-2)/Math.max(1e-6,Math.hypot(dx,dy))):Math.min(1,(w/2-m)/Math.max(1e-6,Math.abs(dx)),(h/2-m)/Math.max(1e-6,Math.abs(dy)));return{x:cx+dx*f,y:cy+dy*f,out:f<1,a:Math.atan2(dy,dx)}},ink='#120b04',pu=reduced?.5:.5+.5*Math.sin(G.t*5);
  const inBox=P=>P.x>x-6&&P.x<x+w+6&&P.y>y-6&&P.y<y+h+6,disc=(P,r,c)=>{ctx.fillStyle=ink;ctx.beginPath();ctx.arc(P.x,P.y,r+1.5,0,TAU);ctx.fill();ctx.fillStyle=c;ctx.beginPath();ctx.arc(P.x,P.y,r,0,TAU);ctx.fill()};
  // live: water glints, and cloud shadows drifting with the wind
  {const gw=G.w.ground,mp=G.w.map,ptx=p.x/T|0,pty=p.y/T|0,n=Math.ceil(span*.75);if(gw&&!reduced){ctx.strokeStyle='#e8fbff';ctx.lineWidth=1.2*q;ctx.lineCap='round';
     for(let ty=Math.max(0,pty-n);ty<Math.min(MH,pty+n);ty++)for(let tx=Math.max(0,ptx-n);tx<Math.min(MW,ptx+n);tx++){const i=idx(tx,ty);if(gw[i]!==3||mp[i])continue;const ph=Math.sin(G.t*2.2+tx*.9+ty*.6);if(ph<.55)continue;const P=at((tx+.5)*T,(ty+.5)*T);if(!inBox(P))continue;ctx.globalAlpha=(ph-.55)*1.6;ctx.beginPath();ctx.moveTo(P.x-2*q,P.y);ctx.lineTo(P.x+2*q,P.y);ctx.stroke()}ctx.globalAlpha=1}
   if(!reduced){const C=MINI_CHEST.cloud,ox=G.t*16,oy=G.t*6,bx=Math.floor((p.x-ox)/C),by=Math.floor((p.y-oy)/C);for(let j=-1;j<=1;j++)for(let i=-1;i<=1;i++){const gx=bx+i,gy=by+j,hh=Math.abs(Math.sin(gx*12.99+gy*78.23)*43758.5)%1;if(hh<.35)continue;
     const P=at(gx*C+ox+hh*C*.6,gy*C+oy+(hh*7%1)*C*.6),rr=(220+hh*180)*k,gr=ctx.createRadialGradient(P.x,P.y,0,P.x,P.y,rr);gr.addColorStop(0,'rgba(8,12,22,.22)');gr.addColorStop(1,'rgba(8,12,22,0)');ctx.fillStyle=gr;ctx.fillRect(x,y,w,h)}}}
  // a soft dark edge, so the map sits in its frame like a lit table
  {const gr=ctx.createRadialGradient(cx,cy,Math.min(w,h)*.35,cx,cy,Math.max(w,h)*.72);gr.addColorStop(0,'rgba(0,0,0,0)');gr.addColorStop(1,'rgba(0,0,0,.34)');ctx.fillStyle=gr;ctx.fillRect(x,y,w,h)}
  // the route
  const R=guideOn()?guideRoute():{pts:[]};if(R.pts.length>1){const line=()=>{ctx.beginPath();R.pts.forEach((v,i)=>{const P=at(v.x,v.y);i?ctx.lineTo(P.x,P.y):ctx.moveTo(P.x,P.y)})};ctx.lineJoin='round';ctx.lineCap='round';line();ctx.strokeStyle='rgba(20,10,0,.8)';ctx.lineWidth=5*q;ctx.stroke();line();ctx.setLineDash([5,4]);ctx.lineDashOffset=reduced?0:-G.t*14;ctx.strokeStyle='#ffd45a';ctx.lineWidth=2.6*q;ctx.stroke();ctx.setLineDash([])}
  // places
  if(!G.relax){const P=rim(at(G.safe.x,G.safe.y)),s=6*q;ctx.save();ctx.translate(P.x,P.y);ctx.fillStyle=ink;ctx.beginPath();ctx.moveTo(0,-s-3);ctx.lineTo(s+4,1);ctx.lineTo(s+1,1);ctx.lineTo(s+1,s+2);ctx.lineTo(-s-1,s+2);ctx.lineTo(-s-1,1);ctx.lineTo(-s-4,1);ctx.closePath();ctx.fill();ctx.fillStyle='#7fe6a8';ctx.beginPath();ctx.moveTo(0,-s-.5);ctx.lineTo(s+1,0);ctx.lineTo(-s-1,0);ctx.closePath();ctx.fill();ctx.fillRect(-s+1,0,2*s-2,s);ctx.fillStyle=ink;ctx.fillRect(-1.5,s-4,3,4);ctx.restore()}
  if(G.gate&&!G.relax){const P=rim(at(G.gate.x,G.gate.y)),c=G.gate.open?'#ff6a50':'#8a93a4',s=5*q;ctx.save();ctx.translate(P.x,P.y);ctx.fillStyle=ink;ctx.fillRect(-s-2,-s-3,2*s+4,2*s+5);ctx.fillStyle=c;ctx.fillRect(-s,-s-1,2*s,2*s+1);ctx.fillStyle=ink;ctx.fillRect(-s+2.4,-s+2,2*s-4.8,2*s-2);if(G.gate.open){ctx.globalAlpha=.35+.5*pu;ctx.strokeStyle=c;ctx.lineWidth=2;ctx.strokeRect(-s-4,-s-5,2*s+8,2*s+9)}ctx.restore()}
  for(const r of G.props||[]){const kd=r.k||r.kind;if(kd==='spring'){const P=at(r.x,r.y);if(inBox(P))disc(P,3*q,'#8fe8ff')}}
  // everyone
  for(const e of G.enemies){if(e.dead||(e.kind!=='boss'&&(dist(e,p)>900||concealed(e,p))))continue;const P=at(e.x,e.y);if(e.kind==='boss'){const B=rim(P);disc(B,(5+pu)*q,'#ff2a20');ctx.fillStyle='#fff';ctx.fillRect(B.x-2.6,B.y-1.6,1.8,1.8);ctx.fillRect(B.x+.8,B.y-1.6,1.8,1.8);continue}if(inBox(P))disc(P,(e.vill||e.elite?3.8:2.6)*q,e.vill||e.elite?'#ff8a30':'#ff4a3c')}
  for(const c of G.side||[]){if(c.st!==0)continue;const g=(G.props||[]).find(v=>v.q===c.id&&(v.k||v.kind)==='sq_giver');if(!g)continue;const P=at(g.x,g.y);if(!inBox(P))continue;disc(P,5.5*q,'#ffe070');ctx.fillStyle=ink;ctx.font='900 '+Math.round(10*q)+'px "Cinzel",serif';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText('!',P.x,P.y+.5);ctx.textBaseline='alphabetic'}
  for(const v of G.players){if(v===p||v.respawnT>0)continue;const P=rim(at(v.x,v.y));disc(P,3.6*q,v.deadT>0?'#ff9a70':'#6fd8ff')}
  // chests near you glow softly, pulsing; hidden ones show only when you are close
  {const pc=reduced?.5:.5+.5*Math.sin(G.t*4);for(const l of G.loot||[]){if(l.kind!=='chest'||l.o||dist(l,p)>(l.hid?MINI_CHEST.hid:MINI_CHEST.see))continue;const P=at(l.x,l.y);if(!inBox(P))continue;
    const c=l.secret?'255,106,58':'255,214,96',r=(8+5*pc)*q,gr=ctx.createRadialGradient(P.x,P.y,0,P.x,P.y,r);gr.addColorStop(0,'rgba('+c+',.95)');gr.addColorStop(.45,'rgba('+c+','+(.4+.3*pc).toFixed(2)+')');gr.addColorStop(1,'rgba('+c+',0)');ctx.fillStyle=gr;ctx.beginPath();ctx.arc(P.x,P.y,r,0,TAU);ctx.fill();
    const s=2.4*q;ctx.fillStyle=ink;ctx.fillRect(P.x-s-1,P.y-s*.8-1,2*s+2,1.6*s+2);ctx.fillStyle='#9a6430';ctx.fillRect(P.x-s,P.y-s*.8,2*s,1.6*s);ctx.fillStyle='#ffd45a';ctx.fillRect(P.x-s,P.y-.4*q,2*s,.9*q)}}
  // the quest: a gold diamond, held on the rim when it is far away
  if(G.relax)relaxMapMarks(at,rim,disc,q,ink,pu);else for(const v of guideTargets().slice(0,6)){const P=rim(at(v.x,v.y)),on=R.to&&v.x===R.to.x&&v.y===R.to.y,s=(on?6.5+pu*1.5:4.5)*q;ctx.save();ctx.translate(P.x,P.y);ctx.rotate(Math.PI/4);ctx.fillStyle=ink;ctx.fillRect(-s/1.4-2,-s/1.4-2,s*1.43+4,s*1.43+4);ctx.fillStyle=v.gate?'#ff9a80':'#ffd45a';ctx.fillRect(-s/1.4,-s/1.4,s*1.43,s*1.43);ctx.fillStyle='rgba(255,255,255,.7)';ctx.fillRect(-s/1.4,-s/1.4,s*.7,s*.7);ctx.restore()}
  // you: a ring that pulses out, and an arrow the way you face
  if(!reduced){const ph=G.t*.7%1;ctx.strokeStyle='rgba(255,255,255,'+(.7*(1-ph)).toFixed(2)+')';ctx.lineWidth=1.5*q;ctx.beginPath();ctx.arc(cx,cy,(7+ph*15)*q,0,TAU);ctx.stroke()}
  ctx.save();ctx.translate(cx,cy);ctx.rotate((p.face||0)+rot);ctx.beginPath();ctx.moveTo(9*q,0);ctx.lineTo(-6*q,-6*q);ctx.lineTo(-3*q,0);ctx.lineTo(-6*q,6*q);ctx.closePath();ctx.lineWidth=4*q;ctx.lineJoin='round';ctx.strokeStyle=ink;ctx.stroke();ctx.fillStyle='#fff';ctx.fill();ctx.restore();
  ctx.restore();return R}
/* The plate under the map: the clock, and the quest you follow with its progress and distance */
/* The box under the minimap: the clock, the weather and the distance; while the quest list shows (QLIST_H) the goal lines live there instead */
function drawMapQuest(x,y,w,R,n){ctx.save();const t=guideTitle(),s=guideState(),d=R&&R.to&&R.len?metres(R.len):'',one=QLIST_H>0;vxuiBox(x-4,y,w+8,one?22:56,{edge:'#e0b060',a:.96});ctx.textAlign='left';ctx.font='700 12px "IBM Plex Mono",monospace';ctx.fillStyle=n>.5?'#b8c6ff':'#f0c23c';{const wl=wxLabel();ctx.fillText(wl.icon+' '+clock(G.hour)+' '+wl.name,x+5,y+15,w-10-(d?ctx.measureText(d).width+8:0))}ctx.textAlign='right';ctx.fillStyle='#ffd45a';ctx.fillText(d,x+w-5,y+15);if(one){ctx.restore();return}
  ctx.fillStyle='rgba(224,176,96,.4)';ctx.fillRect(x+4,y+20,w-8,1);ctx.textAlign='left';ctx.font='700 14px "Alegreya",serif';ctx.fillStyle='#fff3d2';ctx.fillText(t,x+5,y+34,w-10);ctx.font='600 12px "Alegreya",serif';ctx.fillStyle='#d8c49a';ctx.fillText(s||(n>.5?'Enemies are stronger at night':'Follow the lit path'),x+5,y+49,w-10);ctx.restore()}
/* the camera view just chosen with V */
/* third person, before the mouse is taken: a short line saying how to look around */
function drawTpHint(){if(typeof tpWant!=='function'||!tpWant()||G.mode!=='play'||tpLocked())return;ctx.save();ctx.font='600 13px "Cinzel",serif';const s='Click to look around with the mouse',w=ctx.measureText(s).width+24,x=W/2-w/2,y=G.camNote?100:66;
  vxuiBox(x,y,w,26,{a:.9});ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillStyle='#fff3d2';ctx.fillText(s,W/2,y+14);ctx.restore()}
function drawCamNote(){drawTpHint();const c=G.camNote;if(!c)return;const n=c.n||3;ctx.save();ctx.globalAlpha=clamp(c.t/.4,0,1);ctx.font='700 15px "Cinzel",serif';const w=ctx.measureText(c.s).width+32+14*n,x=W/2-w/2,y=portraitHud()?portraitBounds().top+6:62;vxuiBox(x,y,w,30,{a:.95});ctx.textAlign='left';ctx.textBaseline='middle';ctx.fillStyle='#fff3d2';ctx.fillText(c.s,x+12,y+16);for(let i=0;i<n;i++){ctx.fillStyle=i===c.i?'#ffd45a':'#5c4426';ctx.fillRect(x+w-8-14*n+i*14,y+11,10,9)}ctx.restore()}

/* the quest just chosen with J */
function drawTrackNote(){const n=trackNote;if(!n)return;const age=(performance.now()-n.t)/1000;if(age>3.6){trackNote=null;return}const k=Math.min(1,age/.18)*Math.min(1,(3.6-age)/.4),low=H<500,small=W<600||low,w=low?Math.min(280,W*.36):Math.min(W-24,small?330:460),x=low&&touchMode?Math.max(276,(W-w)/2):(W-w)/2,y=low?10:small?150:92;ctx.save();ctx.setTransform(dpr,0,0,dpr,0,0);ctx.globalAlpha=k;ctx.translate(0,(1-k)*-8);vxuiBox(x,y,w,n.n?66:52,{edge:'#e0b060',a:.96});ctx.textAlign='center';ctx.font='700 '+(small?15:17)+'px "Alegreya",serif';ctx.fillStyle='#ffd45a';ctx.fillText(n.a,x+w/2,y+21,w-20);ctx.font='600 '+(small?12:14)+'px "Alegreya",serif';ctx.fillStyle='#f2e6c8';ctx.fillText(n.b,x+w/2,y+41,w-20);if(n.n){ctx.font='600 11px "Alegreya",serif';ctx.fillStyle='#b8a878';ctx.fillText(n.n+(touchMode?'':' · J for the next'),x+w/2,y+57,w-20)}ctx.restore()}
