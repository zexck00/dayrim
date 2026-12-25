/* ---------- Boss auras and the final-attack scene (drawing only; the server never loads this file) ----------
   Each stage boss keeps its own picture and gets its own animated aura, and a full-screen scene when it unleashes
   its final attack. */
/* ---------- Auras: each boss's own animated glow, behind (front=false) and in front ---------- */
const AURA={
  'Crystal Scurrier':{c:'192,128,255',draw:(c,e,t,h,front)=>{for(let i=0;i<7;i++){const a=t*1.6+i/7*TAU,x=Math.cos(a)*h*.55,y=-h*.4+Math.sin(a)*h*.18;if((Math.sin(a)>0)!==front)continue;c.fillStyle=i%2?'#c080ff':'#ff70a0';c.beginPath();c.moveTo(x,y-7);c.lineTo(x+3,y);c.lineTo(x,y+7);c.lineTo(x-3,y);c.closePath();c.fill()}}},
  'Gloom Eye':{c:'106,76,154',draw:(c,e,t,h,front)=>{if(front){for(let i=0;i<4;i++){const a=t*.7+i*1.6,x=Math.cos(a)*h*.6,y=-h*.5+Math.sin(a*1.3)*h*.3,bl=Math.sin(t*3+i)>.85;c.fillStyle='#f8f4e4';c.fillRect(x-3,y-(bl?.5:3),6,bl?1:6);if(!bl){c.fillStyle='#c25a66';c.fillRect(x-1,y-1,2,2)}}}else for(let k=0;k<3;k++){const q=(t*.4+k/3)%1;c.strokeStyle='rgba(58,47,90,'+(.7*(1-q)).toFixed(2)+')';c.lineWidth=6;c.beginPath();c.ellipse(0,-h*.45,h*(.4+q*.5),h*(.3+q*.35),0,0,TAU);c.stroke()}}},
  'Banshee Phantasm':{c:'168,220,228',draw:(c,e,t,h,front)=>{for(let i=0;i<8;i++){const q=(t*.5+i/8)%1,x=Math.sin(i*2.1+t)*h*.45,y=-q*h*1.1;if((i%2===0)!==front)continue;c.fillStyle='rgba(200,240,255,'+(.5*(1-q)).toFixed(2)+')';c.fillRect(x-2,y-6,4,12)}if(!front){const q=(t*.9)%1;c.strokeStyle='rgba(168,220,228,'+(.5*(1-q)).toFixed(2)+')';c.lineWidth=2;c.beginPath();c.ellipse(0,-h*.6,h*.3+q*h*.5,h*.2+q*h*.3,0,0,TAU);c.stroke()}}},
  'Chitin Horror':{c:'232,70,63',draw:(c,e,t,h,front)=>{if(!front){c.fillStyle='rgba(10,6,10,.45)';for(let i=0;i<8;i++){const a=i/8*TAU+Math.sin(t*4+i)*.15;c.fillRect(Math.cos(a)*h*.5-2,Math.sin(a)*h*.18-2,Math.cos(a)*h*.25,3)}}else for(let i=0;i<6;i++){const q=(t*.7+i/6)%1;c.fillStyle='rgba(255,106,95,'+(1-q).toFixed(2)+')';c.fillRect(Math.sin(i*2.3+t*2)*h*.5,-q*h*.9,2,2)}}},
  'Spore Brute':{c:'144,224,64',draw:(c,e,t,h,front)=>{for(let i=0;i<10;i++){const q=(t*.35+i/10)%1,x=Math.sin(i*1.7+t*.6)*h*(.4+q*.3),y=-h*.2-q*h*.9,r=3+q*7;if((i%2===0)!==front)continue;c.fillStyle='rgba(144,224,64,'+(.35*(1-q)).toFixed(2)+')';c.beginPath();c.arc(x,y,r,0,TAU);c.fill()}}},
  'Flesh Amalgam':{c:'168,48,42',draw:(c,e,t,h,front)=>{if(!front){const p=.5+.5*Math.sin(t*5);c.fillStyle='rgba(110,18,25,'+(.25+.15*p).toFixed(2)+')';c.beginPath();c.ellipse(0,-h*.4,h*.62,h*.55,0,0,TAU);if(!W3.baking)c.fill();c.strokeStyle='rgba(232,70,63,'+(.35+.3*p).toFixed(2)+')';c.lineWidth=2;for(let i=0;i<6;i++){const a=i/6*TAU;c.beginPath();c.moveTo(Math.cos(a)*h*.3,-h*.4+Math.sin(a)*h*.3);c.quadraticCurveTo(Math.cos(a+.4)*h*.5,-h*.4+Math.sin(a+.4)*h*.45,Math.cos(a+.2)*h*.62,-h*.4+Math.sin(a+.2)*h*.55);c.stroke()}}else for(let i=0;i<5;i++){const q=(t*.8+i/5)%1;c.fillStyle='rgba(168,48,42,'+(1-q).toFixed(2)+')';c.fillRect(Math.sin(i*3+t)*h*.4,-h*.2+q*h*.25,2,3)}}},
  'Rusted Ghoul':{c:'240,160,64',draw:(c,e,t,h,front)=>{for(let i=0;i<9;i++){const q=(t*.9+i/9)%1,x=Math.sin(i*2.7+t*3)*h*.35,y=-h*.3-q*h*.9;if((i%2===0)!==front)continue;c.fillStyle=i%3?'rgba(240,160,64,'+(1-q).toFixed(2)+')':'rgba(255,106,95,'+(1-q).toFixed(2)+')';c.fillRect(x,y,2,2)}if(!front){c.fillStyle='rgba(168,104,42,.18)';c.beginPath();c.ellipse(0,0,h*.5,h*.16,0,0,TAU);c.fill()}}},
  'Cyber Dread':{c:'232,70,63',draw:(c,e,t,h,front)=>{if((Math.sin(t*9)>.2)===front)return;for(let k=0;k<3;k++){const a=t*4+k*2.1,r=h*.55;let x=Math.cos(a)*r,y=-h*.45+Math.sin(a)*r*.6;c.strokeStyle=k%2?'rgba(112,224,192,.85)':'rgba(255,106,95,.85)';c.lineWidth=1.5;c.beginPath();c.moveTo(x,y);for(let s=0;s<4;s++){x+=(-x)*.25+Math.sin(t*20+s+k)*6;y+=(-h*.45-y)*.25+Math.cos(t*17+s)*6;c.lineTo(x,y)}c.stroke()}}},
  'Void Weaver':{c:'192,128,255',draw:(c,e,t,h,front)=>{if(!front){for(let k=0;k<5;k++){const a=t*.6+k/5*TAU;c.strokeStyle='rgba(106,76,154,.55)';c.lineWidth=4;c.beginPath();c.moveTo(0,-h*.35);c.quadraticCurveTo(Math.cos(a)*h*.6,-h*.35+Math.sin(a)*h*.5,Math.cos(a+1)*h*.7,-h*.35+Math.sin(a+1)*h*.55);c.stroke()}}else for(let i=0;i<8;i++){const a=t*1.2+i/8*TAU;c.fillStyle=i%2?'#c080ff':'#f8f4e4';c.fillRect(Math.cos(a)*h*.6,-h*.45+Math.sin(a)*h*.4,1.5,1.5)}}},
  'Nameless King':{c:'232,70,63',draw:(c,e,t,h,front)=>{if(!front){/* Pixel 3D's upright pictures have no soft edges, so the dark round him would be a black slab there */if(!W3.baking){const g=c.createRadialGradient(0,-h*.45,h*.1,0,-h*.45,h*.8);g.addColorStop(0,'rgba(0,0,0,.6)');g.addColorStop(.7,'rgba(58,20,24,.35)');g.addColorStop(1,'rgba(0,0,0,0)');c.fillStyle=g;c.beginPath();c.arc(0,-h*.45,h*.8,0,TAU);c.fill()}
    for(let i=0;i<12;i++){const a=i/12*TAU,fl=Math.sin(t*6+i*1.7)*.5+.5,r=h*.62;c.fillStyle='rgba(232,70,63,'+(.35+.4*fl).toFixed(2)+')';c.beginPath();c.moveTo(Math.cos(a-.12)*r,-h*.45+Math.sin(a-.12)*r*.85);c.lineTo(Math.cos(a)*(r+10+fl*12),-h*.45+Math.sin(a)*(r+10+fl*12)*.85);c.lineTo(Math.cos(a+.12)*r,-h*.45+Math.sin(a+.12)*r*.85);c.fill()}}
    else for(let i=0;i<5;i++){const a=t*.5+i*1.3,x=Math.cos(a)*h*.75,y=-h*.5+Math.sin(a*1.4)*h*.4;if(Math.sin(t*2+i)>.3){c.fillStyle='#ff6a5f';c.fillRect(x-2,y-1,4,2)}}}}
};
/* Behind or in front of the boss, around its feet (the front layer adds light) */
function drawBossAura(c,e,front){const a=AURA[e.art];if(!a||(reduced&&front))return;const t=G.t+(e.ph||0),h=e.ah||100;c.save();c.translate(e.x,e.y);if(front)c.globalCompositeOperation='lighter';try{a.draw(c,e,t,h,front)}finally{c.restore()}}
/* ---------- The final attack scene: the boss's portrait slashes across a darkened screen, then a flash ---------- */
function drawBossUlt(f){const a=AURA[f.art],col=a?a.c:'255,90,80',q=1-f.t/f.m,inn=clamp(q/.14,0,1),out=clamp((q-.78)/.22,0,1),fade=1-out;
  ctx.setTransform(dpr,0,0,dpr,0,0);ctx.save();
  ctx.fillStyle='rgba(6,2,10,'+(.72*inn*fade).toFixed(3)+')';ctx.fillRect(0,0,W,H);
  const cx=W/2,cy=H/2,R=Math.hypot(W,H)*.6,v=ctx.createRadialGradient(cx,cy,R*.3,cx,cy,R);v.addColorStop(0,'rgba('+col+',0)');v.addColorStop(1,'rgba('+col+','+(.5*fade).toFixed(2)+')');ctx.fillStyle=v;ctx.fillRect(0,0,W,H);
  if(!reduced){ctx.globalCompositeOperation='lighter';ctx.strokeStyle='rgba('+col+','+(.45*fade).toFixed(2)+')';ctx.lineWidth=2;for(let i=0;i<28;i++){const an=i/28*TAU+q*.6,r0=R*(.25+((i*7)%5)*.05);ctx.beginPath();ctx.moveTo(cx+Math.cos(an)*r0,cy+Math.sin(an)*r0);ctx.lineTo(cx+Math.cos(an)*R,cy+Math.sin(an)*R);ctx.stroke()}ctx.globalCompositeOperation='source-over'}
  const ease=1-Math.pow(1-inn,3),sl=(ease-1)*W*1.2+out*W*1.2,bh=Math.min(H*.5,240,W*.42),by=cy-bh/2;
  ctx.translate(sl,0);ctx.beginPath();ctx.moveTo(-40,by+36);ctx.lineTo(W+40,by-36);ctx.lineTo(W+40,by+bh-36);ctx.lineTo(-40,by+bh+36);ctx.closePath();
  const g=ctx.createLinearGradient(0,0,W,0);g.addColorStop(0,'rgba('+col+',.95)');g.addColorStop(.5,'rgba(24,8,12,.97)');g.addColorStop(1,'rgba(8,2,6,.97)');ctx.fillStyle=g;ctx.fill();ctx.strokeStyle='#cfd4dc';ctx.lineWidth=3;ctx.stroke();
  // the boss's own picture breaks out of the banner, head and all
  const art=CAST[f.art]&&bossArt(f.art),ph=Math.min(bh*1.45,H*.62),pw=art?art.w/art.h*ph:ph,shake=reduced?0:Math.sin(q*90)*3;if(art&&ATLAS.complete){ctx.imageSmoothingEnabled=true;ctx.drawImage(art.img,art.x,art.y,art.w,art.h,W*.03+shake,cy-ph*.6,pw,ph)}
  const tx=W*.04+pw*.9,maxW=W-tx-24,sz=Math.min(58,Math.max(22,maxW/Math.max(8,f.move.length)*1.5));ctx.textAlign='left';
  ctx.font='900 '+Math.round(sz*.38)+'px "Barlow","Helvetica Neue",Arial,sans-serif';ctx.fillStyle='#ff8f80';ctx.fillText('FINAL ATTACK',tx,cy-sz*.75,maxW);
  ctx.font='900 '+Math.round(sz)+'px "Barlow","Helvetica Neue",Arial,sans-serif';ctx.lineWidth=6;ctx.strokeStyle='rgba(12,4,4,.9)';ctx.strokeText(f.move,tx,cy+sz*.2,maxW);const tg=ctx.createLinearGradient(0,cy-sz*.6,0,cy+sz*.3);tg.addColorStop(0,'#ffffff');tg.addColorStop(1,'#b9c0cb');ctx.fillStyle=tg;ctx.fillText(f.move,tx,cy+sz*.2,maxW);
  ctx.font='700 '+Math.round(sz*.36)+'px "Barlow","Helvetica Neue",Arial,sans-serif';ctx.fillStyle='#cfd4dc';ctx.fillText(f.name,tx,cy+sz*.75,maxW);ctx.restore();
  if(q>.74&&q<.9){ctx.setTransform(dpr,0,0,dpr,0,0);ctx.fillStyle='rgba(255,'+(reduced?200:240)+',220,'+((reduced?.25:.8)*(1-(q-.74)/.16)).toFixed(2)+')';ctx.fillRect(0,0,W,H)}}
/* ---------- Final attack warnings (Z-144) ----------
   Each beat's zones as plain shapes on the ground: red where it will hit, green where it is safe, gold for a shared
   target, filling as the strike nears. They are drawn on the ground layer, so they read in classic, Pixel 3D and voxel;
   with the lights out (drawFinalDark) their outlines are drawn again above the darkness. */
const FIN_DRAW={danger:'232,50,40',safe:'90,230,140',gold:'255,214,110',poison:'150,220,90',eye:'200,140,255',tail:'143,230,255',crystal:'190,140,255'};
const finCirc=(x,y,r,n=40)=>{const a=[];for(let i=0;i<n;i++){const t=i/n*TAU;a.push([x+Math.cos(t)*r,y+Math.sin(t)*r])}return a};
const finRectP=(x1,y1,x2,y2,w)=>{const a=Math.atan2(y2-y1,x2-x1),px=-Math.sin(a)*w,py=Math.cos(a)*w;return[[x1+px,y1+py],[x2+px,y2+py],[x2-px,y2-py],[x1-px,y1-py]]};
const finArcP=(x,y,r1,r2,a1,a2,n=40)=>{const o=[];for(let i=0;i<=n;i++){const t=a1+(a2-a1)*i/n;o.push([x+Math.cos(t)*r2,y+Math.sin(t)*r2])}for(let i=n;i>=0;i--){const t=a1+(a2-a1)*i/n;o.push([x+Math.cos(t)*r1,y+Math.sin(t)*r1])}return o};
/* The shapes of the beat now playing: {p: points on the ground, c: colour, safe, solid} */
function finShapes(e){const f=e.fin;if(!f||f.b<0||f.ph===2)return[];const b=finBeat(e,f)||{},z=f.z||{},ar=finArena(e),R=ar.r+40,out=[],D=(p,c=FIN_DRAW.danger)=>out.push({p,c}),S=(p,c=FIN_DRAW.safe)=>out.push({p,c,safe:1});
  switch(f.k){
    case 'drop':(z.s||[]).forEach(s=>D(finCirc(s[0],s[1],b.r)));break;
    case 'storm':D(finCirc(ar.x,ar.y,R,56));(z.sh||[]).forEach(s=>S(finCirc(s[0],s[1],b.safe)));break;
    case 'burst':(f.cr||[]).forEach(c=>D(finCirc(c[0],c[1],b.r)));break;
    case 'lines':case 'plates':case 'arms':case 'crack':case 'threads':if(f.ph===0)(z.l||[]).forEach(l=>D(finRectP(l[0],l[1],l[2],l[3],b.w)));break;
    case 'gaze':D(finCirc(e.x,e.y,e.r+40),FIN_DRAW.eye);break;
    case 'sweep':{const a=finSweepA(e,f);D(finRectP(e.x,e.y,e.x+Math.cos(a)*finFar_(e),e.y+Math.sin(a)*finFar_(e),b.w));break}
    case 'wail':if(!z.off){D(finArcP(e.x,e.y,e.r,R*1.6,z.g+b.gap,z.g+TAU-b.gap,56));S(finArcP(e.x,e.y,e.r,R*1.6,z.g-b.gap,z.g+b.gap,12))}break;
    case 'charge':if(f.ph===0)D(finRectP(e.x,e.y,e.x+Math.cos(z.a)*(320+bossOut(e)),e.y+Math.sin(z.a)*(320+bossOut(e)),e.r));break;
    case 'shell':for(let i=0;i<b.gaps;i++){const g=z.g+i*TAU/b.gaps,n=g+TAU/b.gaps;D(finArcP(e.x,e.y,e.r,R*1.6,g+b.gap,n-b.gap,16));S(finArcP(e.x,e.y,e.r,R*1.6,g-b.gap,g+b.gap,8))}break;
    case 'band':D(finArcP(e.x,e.y,b.r1,b.r2,0,TAU,56));break;
    case 'poison':D(finCirc(ar.x,ar.y,R,56),FIN_DRAW.poison);(z.s||[]).forEach(s=>S(finCirc(s[0],s[1],b.r)));break;
    case 'seed':{const c=G.players.find(q=>(q.id||1)===z.id);if(c)out.push({p:finCirc(c.x,c.y,b.r),c:FIN_DRAW.gold});break}
    case 'bite':D(finCirc(e.x,e.y,e.r+b.r));break;
    case 'impale':D(finCirc(e.x,e.y,b.r));break;
    case 'swing':D(finArcP(e.x,e.y,0,b.r,z.a-b.half,z.a+b.half,28));break;
    case 'wave':{const u=finUnit(z.a),o=finWaveOff(e,f),cx=z.cx+u.x*o,cy=z.cy+u.y*o;D(finRectP(cx-u.y*z.L,cy+u.x*z.L,cx+u.y*z.L,cy-u.x*z.L,b.w));break}
    case 'overload':D(finCirc(ar.x,ar.y,R,56));break;
    case 'star':D(finCirc(ar.x,ar.y,R,56),FIN_DRAW.eye);S(finCirc(z.x,z.y,b.r));break;
    case 'toll':out.push({p:finCirc(z.x,z.y,z.r),c:FIN_DRAW.gold,safe:1});break}
  if(f.cr&&f.cr.length&&f.k!=='burst')f.cr.forEach(c=>out.push({p:finCirc(c[0],c[1],16,10),c:FIN_DRAW.crystal,solid:1}));
  if(f.need&&!(f.cut>=f.need)){const a=e.ang+Math.PI;out.push({p:finCirc(e.x+Math.cos(a)*(e.r+26),e.y+Math.sin(a)*(e.r+26),22,16),c:FIN_DRAW.tail,safe:1})}
  return out}
function finPath(c,p,P){c.beginPath();p.forEach((v,i)=>{const o=P?P(v[0],v[1]):{x:v[0],y:v[1]};if(i)c.lineTo(o.x,o.y);else c.moveTo(o.x,o.y)});c.closePath()}
function drawFinal(e){const f=e.fin,sh=finShapes(e);if(!sh.length)return;const c=vxGround(),q=f.ph===0?clamp(1-(e.actT||0)/(f.T||1),0,1):1,pul=.5+.5*Math.sin(G.t*18);
  c.save();c.setLineDash([12,8]);c.lineDashOffset=-G.t*40;
  for(const s of sh){finPath(c,s.p);c.fillStyle='rgba('+s.c+','+(s.solid?.85:s.safe?.3+.15*pul:.1+.26*q).toFixed(3)+')';c.fill();c.setLineDash(s.safe||s.solid?[]:[12,8]);
    c.lineWidth=s.solid?2:s.safe?4:3+2*pul;c.strokeStyle=s.solid?'rgba(235,255,240,.9)':s.safe?(s.c===FIN_DRAW.safe?'rgba(170,255,200,.95)':'rgba('+s.c+',.95)'):s.c===FIN_DRAW.danger?'rgba(255,'+Math.round(90+120*pul)+',80,.95)':'rgba('+s.c+',.95)';c.stroke()}
  c.setLineDash([]);c.textAlign='center';c.font='900 30px "Barlow","Helvetica Neue",Arial,sans-serif';c.lineWidth=5;c.strokeStyle='rgba(10,6,4,.85)';
  const say=(t,x,y,col)=>{c.strokeText(t,x,y);c.fillStyle=col;c.fillText(t,x,y)};
  if(f.k==='toll'&&f.z)say(String(Math.ceil(e.actT||0)),f.z.x,f.z.y+10,'#ffe6a0');
  if(f.need&&!(f.cut>=f.need)){const a=e.ang+Math.PI;c.font='800 16px "Barlow","Helvetica Neue",Arial,sans-serif';say('TAIL '+(f.cut||0)+'/'+f.need,e.x+Math.cos(a)*(e.r+26),e.y+Math.sin(a)*(e.r+26)+34,'#bff4ff')}
  c.restore()}
/* Lights out (the Cyber Dread's Overload and the Nameless King's Last Night): the stage goes black except a little light
   round each player and the boss, and every warning's outline is drawn again on top so it still reads. */
function drawFinalDark(cam,vw,vh,D3){const e=G.boss;if(!e||e.dead||!e.fin||!e.fin.dark||G.story)return;const holes=finFolk().map(q=>({x:q.x,y:q.y,r:120})).concat([{x:e.x,y:e.y,r:e.r+30}]),sh=finShapes(e),dark='rgba(3,2,10,.84)';
  ctx.save();
  // third person: the dark lies on the land itself (vxMurk); here only the warnings' outlines, where they are in front of the camera, and the eye
  if(D3&&W3.f&&W3.f.cam&&W3.f.cam.tp>.5){ctx.setTransform(dpr,0,0,dpr,0,0);ctx.lineWidth=2;for(const s of sh){ctx.beginPath();s.p.forEach((a,i)=>{const b=s.p[(i+1)%s.p.length],n=Math.max(1,Math.ceil(Math.hypot(b[0]-a[0],b[1]-a[1])/60));let o=null;for(let k=0;k<=n;k++){const P=vxScreen(a[0]+(b[0]-a[0])*k/n,a[1]+(b[1]-a[1])*k/n,2),ok=P.w>CAM_NEAR_TP;if(ok&&o)ctx.lineTo(P.x,P.y);else if(ok)ctx.moveTo(P.x,P.y);o=ok}});ctx.strokeStyle='rgba('+(s.safe?'200,255,215':s.c)+',.9)';ctx.stroke()}
    const L=vxScreen(e.x,e.y,povTop(e)*.6),R=clamp(26*(L.k||1),10,60);if(L.w>CAM_NEAR_TP){const g=ctx.createRadialGradient(L.x,L.y,2,L.x,L.y,R);g.addColorStop(0,'rgba(255,60,50,.8)');g.addColorStop(1,'rgba(255,40,40,0)');ctx.globalCompositeOperation='lighter';ctx.fillStyle=g;ctx.fillRect(L.x-R,L.y-R,R*2,R*2)}ctx.restore();return}
  if(D3&&W3.f&&W3.f.iso){ctx.setTransform(dpr,0,0,dpr,0,0);const P=(x,y)=>vxScreen(x,y,0);ctx.fillStyle=dark;ctx.beginPath();ctx.rect(0,0,W,H);for(const o of holes){const s=vxScreen(o.x,o.y,12),R=o.r*(s.k||W3.f.s||zoom);ctx.moveTo(s.x+R,s.y);ctx.arc(s.x,s.y,R,0,TAU,true)}ctx.fill('evenodd');
    ctx.lineWidth=2.5;for(const s of sh){finPath(ctx,s.p,P);ctx.strokeStyle='rgba('+(s.safe?'200,255,215':s.c)+',.9)';ctx.stroke()}
    const L=vxScreen(e.x,e.y,(e.ah||100)*.55),g=ctx.createRadialGradient(L.x,L.y,2,L.x,L.y,34);g.addColorStop(0,'rgba(255,60,50,.9)');g.addColorStop(1,'rgba(255,40,40,0)');ctx.globalCompositeOperation='lighter';ctx.fillStyle=g;ctx.fillRect(L.x-34,L.y-34,68,68)}
  else{const x=cam.x-vw/2-20,y=cam.y-vh/2-20;ctx.fillStyle=dark;ctx.beginPath();ctx.rect(x,y,vw+40,vh+40);for(const o of holes){ctx.moveTo(o.x+o.r,o.y);ctx.arc(o.x,o.y,o.r,0,TAU,true)}ctx.fill('evenodd');
    ctx.lineWidth=2.5;for(const s of sh){finPath(ctx,s.p);ctx.strokeStyle='rgba('+(s.safe?'200,255,215':s.c)+',.9)';ctx.stroke()}
    const ly=e.y-(e.ah||100)*.55,g=ctx.createRadialGradient(e.x,ly,2,e.x,ly,34);g.addColorStop(0,'rgba(255,60,50,.9)');g.addColorStop(1,'rgba(255,40,40,0)');ctx.globalCompositeOperation='lighter';ctx.fillStyle=g;ctx.fillRect(e.x-34,ly-34,68,68)}
  ctx.restore()}
/* The strike itself: a white-hot flash in the zone's shape that fades */
function drawFinalFx(f){const z=typeof f.z==='string'?JSON.parse(f.z):f.z;if(!z)return;const q=1-f.t/f.m,al=clamp(1-q,0,1),a=AURA[f.art],col=a?a.c:'255,120,90';
  ctx.save();ctx.globalCompositeOperation='lighter';
  if(z.k==='beam'){ctx.translate(z.x,z.y);ctx.rotate(z.a);const w=z.r*(1+q*.4);const g=ctx.createLinearGradient(0,-w,0,w);g.addColorStop(0,'rgba('+col+',0)');g.addColorStop(.5,'rgba(255,250,235,'+al.toFixed(2)+')');g.addColorStop(1,'rgba('+col+',0)');ctx.fillStyle=g;ctx.fillRect(-20,-w,z.len+20,w*2)}
  else{const cx=z.k==='nova'?f.ex:z.x,cy=z.k==='nova'?f.ey:z.y,r=z.r*(.8+q*.5),g=ctx.createRadialGradient(cx,cy,4,cx,cy,r);g.addColorStop(0,'rgba(255,250,235,'+al.toFixed(2)+')');g.addColorStop(.6,'rgba('+col+','+(al*.8).toFixed(2)+')');g.addColorStop(1,'rgba('+col+',0)');ctx.fillStyle=g;ctx.beginPath();ctx.arc(cx,cy,r,0,TAU);ctx.fill();
    ctx.strokeStyle='rgba(255,240,220,'+al.toFixed(2)+')';ctx.lineWidth=4;ctx.beginPath();ctx.arc(cx,cy,r*1.1,0,TAU);ctx.stroke()}
  ctx.restore()}
