/* ---------- Rendering ---------- */
/* ---------- Rich attack drawing (owner request 2026-12-11: no plain one-colour attack drawings) ----------
   While RICH.on, every single-colour stroke is drawn as three bands of its own hue: a wide dark under-band, the colour
   itself and a thin light core (a purple beam becomes dark purple, purple and light purple); reds also get a near-black
   edge. Every single-colour fill gets a darker rim, and a black one for reds. Gradients, pictures and text are left as
   they are. RICH.on is set only around attack and status drawing: the actor loop for players and enemies (swings, charges,
   wind-ups, boss telegraphs and final attacks), shots, effects, hazards, abilities, ultimates and danger marks; tiles,
   props, shadows and the HUD stay plain. Light voxel (phones) skips the extra bands. */
const RICH={on:0,busy:0,tones:new Map()};
function richTones(st){let T=RICH.tones.get(st);if(T!==undefined)return T;let r,g,b,a=1;
  if(st[0]==='#'&&st.length===7){r=parseInt(st.slice(1,3),16);g=parseInt(st.slice(3,5),16);b=parseInt(st.slice(5,7),16)}
  else{const m=/^rgba?\(([\d.]+),\s*([\d.]+),\s*([\d.]+)(?:,\s*([\d.]+))?\)$/.exec(st);if(!m){RICH.tones.set(st,null);return null}r=+m[1];g=+m[2];b=+m[3];if(m[4]!==undefined)a=+m[4]}
  const red=r>140&&g<120&&b<120&&r>g*1.6,mx=Math.max(r,g,b),grey=mx-Math.min(r,g,b)<18,k=red?.26:.42,lw=grey?.35:.5,f=v=>Math.round(v);
  T={red,dark:'rgba('+f(r*k)+','+f(g*k)+','+f(b*k)+','+(a*.85).toFixed(3)+')',light:'rgba('+f(r+(255-r)*lw)+','+f(g+(255-g)*lw)+','+f(b+(255-b)*lw)+','+a.toFixed(3)+')',
    black:'rgba(8,0,0,'+(a*.7).toFixed(3)+')',a};if(RICH.tones.size>4000)RICH.tones.clear();RICH.tones.set(st,T);return T}
const richLite=()=>typeof VX_SPD!=='undefined'&&VX_SPD.light;
{const P=CanvasRenderingContext2D.prototype,_st=P.stroke,_fi=P.fill;
  P.stroke=function(...a){if(!RICH.on||RICH.busy||typeof this.strokeStyle!=='string'||richLite()||this.globalAlpha<.04)return _st.apply(this,a);const T=richTones(this.strokeStyle);if(!T||T.a<.04)return _st.apply(this,a);
    RICH.busy=1;const w=this.lineWidth,s=this.strokeStyle,op=this.globalCompositeOperation;try{this.globalCompositeOperation='source-over';
      if(T.red){this.lineWidth=w*2.4+2;this.strokeStyle=T.black;_st.apply(this,a)}this.lineWidth=w*1.8+1.2;this.strokeStyle=T.dark;_st.apply(this,a);
      this.globalCompositeOperation=op;this.lineWidth=w;this.strokeStyle=s;_st.apply(this,a);this.lineWidth=Math.max(.6,w*.36);this.strokeStyle=T.light;_st.apply(this,a)}
    finally{this.lineWidth=w;this.strokeStyle=s;this.globalCompositeOperation=op;RICH.busy=0}};
  P.fill=function(...a){_fi.apply(this,a);if(!RICH.on||RICH.busy||typeof this.fillStyle!=='string'||richLite()||this.globalAlpha<.04)return;const T=richTones(this.fillStyle);if(!T||T.a<.05)return;
    RICH.busy=1;const w=this.lineWidth,s=this.strokeStyle,op=this.globalCompositeOperation,d=this.getLineDash();const pa=a[0] instanceof Path2D?[a[0]]:[];
    try{this.globalCompositeOperation='source-over';this.setLineDash([]);if(T.red){this.lineWidth=3;this.strokeStyle=T.black;_st.apply(this,pa)}this.lineWidth=1.6;this.strokeStyle=T.dark;_st.apply(this,pa);
      this.globalCompositeOperation=op;this.lineWidth=.7;this.strokeStyle=T.light;_st.apply(this,pa)}finally{this.lineWidth=w;this.strokeStyle=s;this.globalCompositeOperation=op;this.setLineDash(d);RICH.busy=0}}}
/* run f with the rich drawing on (or off, for plain parts such as shadows inside an attack drawing) */
const richly=(f,on=1)=>function(...a){const was=RICH.on;RICH.on=on;try{return f.apply(this,a)}finally{RICH.on=was}};
const BCOL=[null,['#7a4a40','#5c352f','#3a2428'],['#5a6878','#435060','#2a3340'],['#8a7a5a','#6c5e44','#403a2c'],['#4a5a70','#364458','#20293a'],['#9a5a48','#7a4438','#3f2622'],['#606a60','#4a5249','#2c312c']];
/* Classic view: rounded leaves (or boulders on bare stages) over the solid tiles, so woods and hills have no square edges */
let bushArt=null;
function bushSprites(b){if(bushArt&&bushArt.b===b)return bushArt.s;const rock=/dead|lair|ash|spire|void/i.test(b.n||'')||!!b.rock,s=[0,1,2,3].map(v=>{const c=document.createElement('canvas');c.width=c.height=60;const g=c.getContext('2d'),E=(x,y,rx,ry,f)=>{g.fillStyle=f;g.beginPath();g.ellipse(x,y,rx,ry,0,0,TAU);g.fill()},L=rock?[b.w[1],b.w[0],b.w[2]]:b.leaf,H=k=>{const q=Math.sin(v*57.3+k*12.9)*437.5;return q-Math.floor(q)};
    const lumps=rock?[[30,34,22,16],[18,30,11,10],[43,31,11,11]]:[[30,34,20,15],[16,32,12,11],[44,32,12,11],[24,21,12,10],[38,21,12,10]];
    for(const[x,y,a,d]of lumps)E(x,y+3,a+2,d+2,'rgba(10,16,12,.5)');lumps.forEach(([x,y,a,d],i)=>E(x,y,a,d,L[(i+v)%L.length]));for(const[x,y,a,d]of lumps)E(x-a*.18,y-d*.3,a*.62,d*.5,'rgba(255,255,225,.1)');
    if(rock){g.strokeStyle='rgba(8,6,12,.35)';g.lineWidth=1.6;g.beginPath();g.moveTo(20+8*H(1),24);g.lineTo(27,33);g.lineTo(24+10*H(2),44);g.stroke()}
    else for(let i=0;i<30;i++){const q=lumps[i%5],a=H(i)*TAU,k=Math.sqrt(H(i+40));g.fillStyle=k*Math.sin(a)<-.05?'rgba(255,255,200,.22)':'rgba(6,20,12,.22)';g.fillRect(Math.round(q[0]+Math.cos(a)*k*q[2]*.85),Math.round(q[1]+Math.sin(a)*k*q[3]*.85),3,2)}
    return c});bushArt={b,s};return s}
function drawBushes(l,t,r,b){const {map,deco,bld,biome}=G.w,S=bushSprites(biome);for(let y=Math.max(0,t);y<=Math.min(MH-1,b+1);y++)for(let x=Math.max(0,l-1);x<=Math.min(MW-1,r+1);x++){const i=y*MW+x;if(!map[i]||(bld&&bld[i]))continue;const d=deco[i],px=x*T,py=y*T,s=T/40;
    ctx.drawImage(S[d%4],px-10*s+(d%5)-2,py-18*s+((d*3)%5)-2,60*s,60*s);if(y+1>=MH||map[i+MW])ctx.drawImage(S[(d+1)%4],px+8*s-((d*7)%6),py-2*s,52*s,52*s)}}
/* Borders stand only where the ground meets water, the same edges rimAt blocks in game.js: stones along a bank, a
   railing along a bridge. The 3D views build theirs, so the baked ground (tileBake) leaves them out. */
let tileBake=false;
const waterTile=(x,y)=>x>=0&&y>=0&&x<MW&&y<MH&&!G.w.map[y*MW+x]&&G.w.ground[y*MW+x]===3;
/* The map as it is drawn (GRAPHIC_UP_PLAN Phase 4): the locked end of the river is a wall to the rules but water you can see, so it is drawn open */
const lockedAt=i=>!!(G.w.lock&&G.w.lock[i]);
function viewMap(){const w=G.w;if(!w.lock)return w.map;const m=w.map.slice();for(let i=0;i<m.length;i++)if(w.lock[i])m[i]=0;return m}
/* Which way each bridge runs, one answer for the whole deck (1 = east-west): from the land its ends touch and the water at its sides */
function deckWays(){const w=G.w;if(w.deckEW)return w.deckEW;const E=w.deckEW=new Uint8Array(MW*MH),seen=new Uint8Array(MW*MH),D=[[1,0,1],[-1,0,1],[0,1,0],[0,-1,0]];
  for(let s=0;s<E.length;s++){if(seen[s]||w.map[s]||w.ground[s]!==4)continue;const q=[s];seen[s]=1;let vote=0;for(let h=0;h<q.length;h++){const i=q[h],x=i%MW,y=i/MW|0;for(const[dx,dy,ew]of D){const X=x+dx,Y=y+dy,j=Y*MW+X;if(X<0||Y<0||X>=MW||Y>=MH||w.map[j])continue;const g=w.ground[j];if(g===4){if(!seen[j]){seen[j]=1;q.push(j)}}else vote+=(g===3?-1:g===1||g===2?3:2)*(ew?1:-1)}}if(vote>0)for(const i of q)E[i]=1}
  return E}
function drawRails(x,y,px,py){const R=(c,a,b,w,h)=>{ctx.fillStyle=c;ctx.fillRect(px+a,py+b,w,h)};
  for(const dy of [-1,1])if(waterTile(x,y+dy)){const b=dy<0?-7:T-13;R('rgba(16,10,6,.35)',0,b+12,T+.5,3);R('#5a4028',0,b+2,T+.5,4);R('#a07c50',0,b+2,T+.5,1.5);for(const a of [2,21]){R('#3e2a18',a,b-3,6,16);R('#8a6840',a+1,b-3,3,15);R('#c09a68',a,b-4,6,2)}}
  for(const dx of [-1,1])if(waterTile(x+dx,y)){const a=dx<0?0:T-6;R('rgba(16,10,6,.35)',dx<0?6:-3+a,0,3,T+.5);R('#5a4028',a+1,0,4,T+.5);R('#a07c50',a+1,0,1.5,T+.5);for(const b of [2,22]){R('#3e2a18',a-1,b-7,8,13);R('#8a6840',a,b-7,4,12);R('#c09a68',a-1,b-8,8,2)}}}
function drawKerb(x,y,px,py,d){for(const [dx,dy] of [[0,-1],[0,1],[-1,0],[1,0]]){if(!waterTile(x+dx,y+dy))continue;for(let k=0;k<4;k++){const q=(d*(k+3)+k*37)%7,s=5.2+q*.35,a=5+k*10+(q-3)*.4,X=px+(dx?(dx<0?4:T-4):a),Y=py+(dy?(dy<0?3:T-4):a);ctx.fillStyle='rgba(14,16,20,.4)';ctx.beginPath();ctx.ellipse(X,Y+3,s+.8,s*.72,0,0,TAU);ctx.fill();ctx.fillStyle=['#7c7a72','#8c887c','#6e6c68'][q%3];ctx.beginPath();ctx.ellipse(X,Y,s,s*.82,0,0,TAU);ctx.fill();ctx.fillStyle='rgba(255,250,232,.3)';ctx.beginPath();ctx.ellipse(X-1.4,Y-1.8,s*.5,s*.32,0,0,TAU);ctx.fill()}}}
/* Classic 2D's waterfall (GRAPHIC_UP_PLAN Phase 19, 2026-12-20): the 3D views build it in three/waterfall.js; here, seen from above, it is
   a sheet of water falling over the ledge in moving streaks, white foam where it lands in the pool, and the cave behind it darker and wet
   (its floor is the ledge's paving, ground 2). Drawn each frame over the tiles, from the map's st.fall. */
function drawFall2D(l,t,r,b){const F=G.w&&G.w.fall;if(!F)return;const C=F.cave,tm=G.t,wa=G.w.biome.wa;
  if(C&&C.x+C.a>=l&&C.x-C.a<=r&&C.y+C.b>=t&&C.y-C.b<=b){const cx=(C.x+.5)*T,cy=(C.y+.5)*T,g=ctx.createRadialGradient(cx,cy,T,cx,cy,(C.a+1.5)*T);g.addColorStop(0,'rgba(8,14,20,.55)');g.addColorStop(1,'rgba(8,14,20,.18)');
    for(let y=C.y-C.b-1;y<=F.face;y++)for(let x=C.x-C.a-1;x<=C.x+C.a+1;x++){const i=y*MW+x;if(x<0||y<0||x>=MW||y>=MH||G.w.map[i]||G.w.ground[i]!==2)continue;ctx.fillStyle=g;ctx.fillRect(x*T,y*T,T+.5,T+.5);
      if((x*7+y*13)%5===0){const k=(tm*.9+x*.37+y*.61)%1;ctx.fillStyle='rgba(170,210,230,'+(.35*(1-k)).toFixed(3)+')';ctx.beginPath();ctx.ellipse(x*T+20,y*T+20,3+9*k,2+5*k,0,0,TAU);ctx.fill()}}}// drips ring the wet floor
  const x0=(F.x-1)*T+4,x1=(F.x+2)*T-4,y0=(F.face-.6)*T,y1=(F.face+2.2)*T;if(F.x+2<l||F.x-1>r||F.face+3<t||F.face-1>b)return;
  const g=ctx.createLinearGradient(0,y0,0,y1);g.addColorStop(0,wa[1]);g.addColorStop(.35,'#cfe9f2');g.addColorStop(1,'#f4fbff');ctx.fillStyle=g;ctx.globalAlpha=.88;ctx.fillRect(x0,y0,x1-x0,y1-y0);ctx.globalAlpha=1;
  for(let k=0;k<18;k++){const x=x0+((k*37)%(x1-x0-3)),sp=150+(k*53)%90,len=14+(k*29)%22,yy=y0+((tm*sp+k*71)%(y1-y0+len))-len;ctx.fillStyle=k%3?'rgba(255,255,255,.75)':'rgba(120,170,200,.5)';ctx.fillRect(x,Math.max(y0,yy),2+(k%2),Math.min(len,y1-Math.max(y0,yy)))}
  ctx.fillStyle='rgba(20,40,50,.25)';ctx.fillRect(x0,y0,x1-x0,4);// the lip
  for(let k=0;k<14;k++){const a=k/14*TAU+tm*.7,rr=(x1-x0)*.55+Math.sin(tm*3+k)*6,ex=(x0+x1)/2+Math.cos(a)*rr,ey=y1+6+Math.sin(a)*rr*.32;ctx.fillStyle='rgba(255,255,255,'+(.55+.3*Math.sin(tm*5+k*1.7)).toFixed(2)+')';ctx.beginPath();ctx.arc(ex,ey,5+3*Math.sin(tm*4+k),0,TAU);ctx.fill()}
  ctx.fillStyle='rgba(255,255,255,.5)';ctx.beginPath();ctx.ellipse((x0+x1)/2,y1+6,(x1-x0)*.5,(x1-x0)*.16,0,0,TAU);ctx.fill()}
/* Z-354: Classic 2D's share of the new land, colours only: stones at the foot of the rock (1) and needles or fallen leaves under the trees (2), in each stage's own colours (VLY2C: stones, then what lies under the trees). Not in the ground the 3D views are baked from, they paint their own */
const VLY2D=new WeakMap(),VLY2C={1:[['#b0a48c','#9a8e76','#7d7363'],['110,90,52','132,112,62']],2:[['#a09a8c','#8a857a','#767573'],['112,80,50','150,108,66']],3:[['#5e5640','#4c4632','#6a6450'],['60,48,32','78,66,42']],4:[['#67666f','#55545d','#77767f'],['78,72,63','98,92,80']],6:[['#b5a98f','#a0957c','#8c8370'],['106,96,68','132,120,84']],7:[['#8f7a62','#7d6a54','#6b5a4a'],['176,62,30','208,138,48']],8:[['#3f3d50','#34324a','#4c4a5c'],['44,34,38','44,106,94']],5:[['#6e6546','#5a5238','#7d7350'],['74,58,36','138,146,54']],9:[['#a7a0b4','#8d8699','#6a6178'],['46,36,52','112,80,134']],10:[['#4c464b','#3a343a','#2a242a'],['91,84,88','70,64,68']]};
function vly2d(){if(tileBake||!newLand||!VLY2C[G.stage]||G.story)return null;let m=VLY2D.get(G.w);if(!m){const {map,ground}=G.w;m=new Uint8Array(MW*MH);for(let y=1;y<MH-1;y++)for(let x=1;x<MW-1;x++){const i=idx(x,y);if(map[i]||ground[i])continue;if(map[i-1]||map[i+1]||map[i-MW]||map[i+MW])m[i]=1}
    for(const p of G.w.props)if(p.t==='tree'){const X=p.x/T|0,Y=p.y/T|0;for(let j=-1;j<=1;j++)for(let i=-1;i<=1;i++){const x=X+i,y=Y+j,k=idx(x,y);if(x>=0&&y>=0&&x<MW&&y<MH&&!map[k]&&!ground[k]&&(!i||!j))m[k]|=2}}VLY2D.set(G.w,m)}return m}
function drawVly2d(v,px,py,d){const [S2,N2]=VLY2C[G.stage];if(v&2)for(let k=0;k<15;k++){const a=(d*(k*3+5)+k*19)%38,b=(d*(k*7+2)+k*23)%38;if(k<5){ctx.fillStyle='rgba(95,70,48,.3)';ctx.fillRect(px+a*.8,py+b*.8,7+k,5+k%3)}else{ctx.fillStyle='rgba('+N2[k%3?0:1]+',.75)';ctx.fillRect(px+a,py+b,k%2?4:1.5,k%2?1.5:4)}}
  if(v&1)for(let k=0;k<6;k++){const x=px+(d*(k*2+3)+k*13)%33,y=py+(d*(k+5)+k*17)%34,w=4+(d+k*3)%4;ctx.fillStyle='rgba(40,36,30,.35)';ctx.fillRect(x,y+w-2,w,2);ctx.fillStyle=S2[k%3];ctx.fillRect(x,y,w,w-1)}}
function drawTiles(l,t,r,b){const V2=vly2d();
  const {map,ground,deco,biome}=G.w,tm=G.t,tide=tileBake?0:G.tide||0;
  for(let y=t;y<=b;y++)for(let x=l;x<=r;x++){
    const px=x*T,py=y*T;
    if(x<0||y<0||x>=MW||y>=MH){ctx.fillStyle=biome.w[2];ctx.fillRect(px,py,T+.5,T+.5);continue}
    const i=idx(x,y),d=deco[i];
    if(map[i]&&!lockedAt(i)){
      if(G.w.bld[i]){drawStoryTile(0,px,py,x,y,d,biome);continue}
      const open=y+1<MH&&!map[idx(x,y+1)];
      ctx.fillStyle=open?biome.w[0]:biome.w[2];ctx.fillRect(px,py,T+.5,T+.5);
      if(open){ctx.fillStyle=biome.w[1];ctx.fillRect(px,py+4,T+.5,6);ctx.fillRect(px+(d%18),py+16,14,5);ctx.fillRect(px+(d%24)+6,py+28,10,4);ctx.fillStyle=biome.w[2];ctx.fillRect(px,py+36,T+.5,4);ctx.fillStyle=biome.leaf[d%3];ctx.fillRect(px,py,T+.5,5);ctx.fillRect(px+(d%30),py+5,6,4+(d%6))}
      else{ctx.fillStyle=biome.w[0];if(d%4===0)ctx.fillRect(px+(d%26),py+(d%24),10,8);ctx.fillStyle=biome.leaf[d%3];if(d%3===0)ctx.fillRect(px+(d%30),py+((d*3)%30),9,7)}
    }else{
      const g=ground[i];
      if(g>=5)drawStoryTile(g,px,py,x,y,d,biome);
      else if(g===3||g===4){const wa=biome.wa,isW=n=>{const k=ground[n];return (!map[n]||lockedAt(n))&&(k===3||k===4)};
        ctx.fillStyle=wa[0];ctx.fillRect(px,py,T+.5,T+.5);
        // slow ripples, then a pale shore where the water meets land
        const ph=tm*1.6+d*.05;ctx.fillStyle=wa[1];ctx.fillRect(px+((d+tm*6)%34),py+6+(d%22),8,2);ctx.fillRect(px+((d*3+tm*4)%30),py+22+(d%12),6,2);
        ctx.fillStyle='rgba(255,255,255,'+(.07+.05*Math.sin(ph)).toFixed(3)+')';ctx.fillRect(px+(d%28),py+((d*5)%30),4,1);
        ctx.fillStyle=wa[2];ctx.globalAlpha=.55;if(!isW(i-1))ctx.fillRect(px,py,3,T);if(!isW(i+1))ctx.fillRect(px+T-3,py,3,T);if(!isW(i-MW))ctx.fillRect(px,py,T,3);if(!isW(i+MW))ctx.fillRect(px,py+T-3,T,3);ctx.globalAlpha=1;
        // a bridge: planks laid across the way you walk, and a railing on the sides that touch water
        if(g===4){const ew=deckWays()[i];ctx.fillStyle='#4a3420';ctx.fillRect(px,py,T+.5,T+.5);for(let k=0;k<5;k++){const q=(k*7+d)%4;ctx.fillStyle=q===0?'#7a5a38':q===1?'#94724a':'#8a6840';if(ew)ctx.fillRect(px+k*8,py,7,T+.5);else ctx.fillRect(px,py+k*8,T+.5,7);ctx.fillStyle='rgba(255,226,170,.16)';if(ew)ctx.fillRect(px+k*8,py,1.5,T);else ctx.fillRect(px,py+k*8,T,1.5);ctx.fillStyle='#3a2816';if(ew){ctx.fillRect(px+k*8+3,py+5,1.5,1.5);ctx.fillRect(px+k*8+3,py+T-7,1.5,1.5)}else{ctx.fillRect(px+5,py+k*8+3,1.5,1.5);ctx.fillRect(px+T-7,py+k*8+3,1.5,1.5)}}
          if(!tileBake)drawRails(x,y,px,py)}}
      else if(g===2){ctx.fillStyle=(x+y)%2?'#a89a7c':'#9c8e70';ctx.fillRect(px,py,T+.5,T+.5);ctx.fillStyle='rgba(40,34,24,.28)';ctx.fillRect(px,py,T,1);ctx.fillRect(px,py,1,T);if(d<40){ctx.fillStyle=biome.leaf[d%3];ctx.fillRect(px+(d%30),py+(d%32),7,3)}}
      else{ctx.fillStyle=g===1?biome.d:biome.g[0];ctx.fillRect(px,py,T+.5,T+.5);
        // soften edges against grass and paths with chunky dither
        if(g===1){ctx.fillStyle=biome.g[0];if(d%2)ctx.fillRect(px+(d%34),py,6,3);if(d%3===0)ctx.fillRect(px,py+(d%34),3,6);ctx.fillStyle='rgba(30,24,16,.3)';ctx.fillRect(px+(d%28),py+(d*3%30),5,3)}
        else{ctx.fillStyle=biome.g[1+d%2];ctx.fillRect(px+(d%26),py+(d*7%28),12,8);if(G.w.isle&&G.w.isle[i]){ctx.fillStyle='rgba(255,240,190,.09)';ctx.fillRect(px,py,T+.5,T+.5)}ctx.fillRect(px+(d*3%30),py+(d*11%32),7,5);ctx.fillStyle='rgba(255,255,255,.05)';ctx.fillRect(px+(d*5%34),py+(d*3%36),3,3);if(d>205){const sw=Math.sin(tm*2+x+y)*1.5;ctx.fillStyle=biome.leaf[d%3];ctx.fillRect(px+(d%32)+sw,py+(d%20)+10,2,6);ctx.fillRect(px+(d%32)+4+sw,py+(d%20)+12,2,4)}}
      }
      if(V2&&V2[i])drawVly2d(V2[i],px,py,d);
      if(tide>.02&&G.w.isle&&!G.w.isle[i]&&g!==2&&g!==4){ctx.fillStyle='rgba(60,120,150,'+(.5*tide).toFixed(3)+')';ctx.fillRect(px,py,T+.5,T+.5);if(d%4===0){ctx.fillStyle='rgba(220,240,255,'+(.3*tide).toFixed(3)+')';ctx.fillRect(px+((d+tm*9)%34),py+(d%30),8,1.5)}}
      if(g<3&&!tileBake)drawKerb(x,y,px,py,d);
      if(y>0&&map[idx(x,y-1)]){const gr=ctx.createLinearGradient(0,py,0,py+16);gr.addColorStop(0,'rgba(5,10,10,.5)');gr.addColorStop(1,'rgba(5,10,10,0)');ctx.fillStyle=gr;ctx.fillRect(px,py,T+.5,16)}
    }
  }
}
/* Solo keeps every step on G.obj; online the server sends only the current one as G.obj.cur. */
/* The objective as one line. Story steps that are a single task show no counter. */
const objLine=c=>(c.label||'Objective')+(G.story&&c.need<=1?'':' '+Math.min(c.have,c.need)+'/'+c.need+(c.secs?'s':''));
function objNow(){const o=G.obj;if(!o)return null;const st=o.steps&&o.steps[o.i];return st&&st.need?st:(o.cur||null)}
/* Objective props: hold zones, carriable items, the drop ring and the bells. */
/* Side-quest objects: givers with a "!", items to gather, totems to cleanse, the lost one, the parcel and its drop, the shrine to hold */
const trackedQuest=()=>{const id=store.get('dayrim-track');return id&&id!=='main'?(G.side||[]).find(q=>q.id===id&&q.st!==2)||null:null};
function drawSideProp(o){const t=G.t,k=o.k,d=sideDef(o.q)||{},R=(c,x,y,w,h)=>{ctx.fillStyle=c;ctx.fillRect(x,y,w,h)};
  if(k==='sq_giver'){shadow(o.x,o.y,9);blit(ctx,d.art||'Tourist',o.x,o.y,2,'idle',Math.floor(t*2)%2,false,0);const q=(G.side||[]).find(x=>x.id===o.q);if(q&&q.st!==2){const b=Math.sin(t*4)*2;ctx.save();ctx.font='900 18px "Barlow","Helvetica Neue",Arial,sans-serif';ctx.textAlign='center';ctx.lineWidth=4;ctx.strokeStyle='#07080a';const m=q.st===0?'!':'?';ctx.strokeText(m,o.x,o.y-84+b);ctx.fillStyle=q.st===0?'#f0c23c':'#c8c4b0';ctx.fillText(m,o.x,o.y-84+b);ctx.restore()}return}
  if(k==='sq_item'){const b=Math.sin(t*3+o.x)*3,g=ctx.createRadialGradient(o.x,o.y-12+b,1,o.x,o.y-12+b,16);g.addColorStop(0,'rgba(255,230,150,.6)');g.addColorStop(1,'rgba(255,230,150,0)');ctx.fillStyle=g;ctx.fillRect(o.x-16,o.y-28+b,32,32);R('#3a2410',o.x-5,o.y-17+b,10,10);R('#f0c23c',o.x-4,o.y-16+b,8,8);R('#fff6c0',o.x-2,o.y-14+b,3,3);return}
  if(k==='sq_totem'){const q=clamp((o.t||0)/SIDE_CHANNEL,0,1);ctx.save();ctx.strokeStyle=o.d?'#5c7a68':'rgba(160,110,230,.7)';ctx.lineWidth=2;ctx.setLineDash([6,6]);ctx.beginPath();ctx.ellipse(o.x,o.y,o.r,o.r*.6,0,0,TAU);ctx.stroke();ctx.setLineDash([]);if(q>0){ctx.strokeStyle='#8fe6b8';ctx.lineWidth=4;ctx.beginPath();ctx.ellipse(o.x,o.y,o.r,o.r*.6,0,-Math.PI/2,-Math.PI/2+TAU*q);ctx.stroke()}ctx.restore();shadow(o.x,o.y,10);R('#4e4a5a',o.x-7,o.y-34,14,34);R('#6a6574',o.x-7,o.y-34,5,34);R(o.d?'#8fe6b8':'#9a7ad8',o.x-3,o.y-28+Math.sin(t*5)*1,6,6);return}
  if(k==='sq_lost'){shadow(o.x,o.y,9);const beast=/sheep|hound|dog/i.test(d.item||'');if(beast){const c=/sheep/i.test(d.item)?'#f0ece0':'#8a6840',w=Math.sin(t*10)*(o.by?2:0);R('#2a211a',o.x-9,o.y-6+w,3,6);R('#2a211a',o.x+6,o.y-6-w,3,6);R(c,o.x-11,o.y-16,22,11);R(c,o.x+8,o.y-21,8,8);R('#1a1626',o.x+12,o.y-19,2,2)}else blit(ctx,'Tourist',o.x,o.y,2,o.by?'walk':'idle',Math.floor(t*(o.by?8:2))%2,false,0);
    if(!o.by){ctx.save();ctx.font='700 12px "Barlow","Helvetica Neue",Arial,sans-serif';ctx.textAlign='center';ctx.fillStyle='#f3f5f8';ctx.strokeStyle='#07080a';ctx.lineWidth=3;ctx.strokeText('Help!',o.x,o.y-46);ctx.fillText('Help!',o.x,o.y-46);ctx.restore()}return}
  if(k==='sq_parcel'){shadow(o.x,o.y,8);R('#4a3524',o.x-9,o.y-16,18,14);R('#8a6840',o.x-8,o.y-15,16,12);R('#c88a30',o.x-1,o.y-15,2,12);return}
  if(k==='sq_drop'){ctx.save();ctx.strokeStyle='rgba(232,200,142,'+(.5+.3*Math.sin(t*3)).toFixed(2)+')';ctx.lineWidth=3;ctx.beginPath();ctx.ellipse(o.x,o.y,o.r,o.r*.6,0,0,TAU);ctx.stroke();ctx.restore();R('#4a3524',o.x-1,o.y-40,3,40);R('#a8302a',o.x+2,o.y-40,16,10);return}
  if(k==='sq_shrine'){const q=clamp((o.t||0)/((sideOf(o.q)||{}).need||20),0,1);ctx.save();ctx.strokeStyle='rgba(240,194,60,.55)';ctx.lineWidth=2;ctx.setLineDash([10,8]);ctx.beginPath();ctx.ellipse(o.x,o.y,o.r,o.r*.6,0,0,TAU);ctx.stroke();ctx.setLineDash([]);if(q>0){ctx.strokeStyle='#f0c23c';ctx.lineWidth=5;ctx.beginPath();ctx.ellipse(o.x,o.y,o.r,o.r*.6,0,-Math.PI/2,-Math.PI/2+TAU*q);ctx.stroke()}ctx.restore();shadow(o.x,o.y,16);R('#6a6574',o.x-16,o.y-14,32,14);R('#8a8678',o.x-12,o.y-30,24,16);const f=Math.sin(t*14)*2;ctx.fillStyle='#ff8a30';ctx.beginPath();ctx.moveTo(o.x-6,o.y-30);ctx.quadraticCurveTo(o.x+f,o.y-48,o.x+6,o.y-30);ctx.fill();return}}
/* A bell's state and label. by is below 0 for the two in the Banshee's arena. Colours: body, shade, light. */
const bellLook=o=>{const arena=o.by<0,d=o.d||o.done;return d?arena?{st:'quiet',label:Math.max(1,-1-o.by)+'s',c:['#6f6a5e','#4a463e','#8a8578']}:{st:'rung',label:'',c:['#f0c860','#b8863f','#fff0b0']}:{st:'ready',label:arena?'Ring the bell':o.by>0?BELL.hits-o.by+' more':'Strike it',c:['#c08a3a','#7a5426','#e8bc68']}};
const bellSwing=o=>Math.sin(G.t*8)*.5*clamp((o.t||0)/BELL.swing,0,1);
function drawBell(o){const B=bellLook(o),x=o.x,y=o.y,R=(c,a,b,w,h)=>{ctx.fillStyle=c;ctx.fillRect(a,b,w,h)},[c,dk,lt]=B.c;
  if(B.st!=='quiet'){ctx.save();ctx.strokeStyle=B.st==='rung'?'rgba(255,226,160,.35)':'rgba(255,226,160,'+(.45+.25*Math.sin(G.t*3)).toFixed(2)+')';ctx.lineWidth=2;ctx.setLineDash(B.st==='rung'?[]:[7,6]);ctx.beginPath();ctx.ellipse(x,y,46,28,0,0,TAU);ctx.stroke();ctx.restore()}
  shadow(x,y,26);R('#3a2a1c',x-25,y-4,12,5);R('#3a2a1c',x+13,y-4,12,5);R('#5a4028',x-22,y-62,6,60);R('#5a4028',x+16,y-62,6,60);R('#7a5a3a',x-22,y-62,2,60);R('#7a5a3a',x+16,y-62,2,60);R('#4a6a4a',x-23,y-10,8,4);R('#4a6a4a',x+15,y-13,8,4);
  ctx.save();ctx.translate(x,y-58);ctx.rotate(bellSwing(o));R('#2a211a',-1.5,0,3,8);R(c,-5,6,10,5);R(c,-9,11,18,12);R(c,-11,23,22,8);R(dk,-14,31,28,5);R(dk,5,11,4,20);R(lt,-7,12,3,17);R(lt,-12,31,9,2);R('#2a211a',-2.5,36,5,6);ctx.restore();
  R('#6a4a2e',x-28,y-66,56,7);R('#8a6440',x-28,y-66,56,2);R('#4a3420',x-20,y-72,40,6);
  if(B.label){ctx.save();ctx.font='700 12px "Barlow","Helvetica Neue",Arial,sans-serif';ctx.textAlign='center';ctx.lineWidth=3;ctx.strokeStyle='#07080a';ctx.strokeText(B.label,x,y-80);ctx.fillStyle=B.st==='quiet'?'#b8b2a4':'#ffe2a0';ctx.fillText(B.label,x,y-80);ctx.restore()}}
function drawProp2(o){if(o.k&&o.k.startsWith('sq_')){drawSideProp(o);return}const tm=G.t;if(o.k==='zone'||o.k==='plate'){if(o.k==='plate'){ctx.fillStyle=o.d?'#60866b':'#8a806e';ctx.fillRect(o.x-24,o.y-12,48,24);ctx.strokeStyle='#ded2aa';ctx.lineWidth=2;ctx.strokeRect(o.x-24,o.y-12,48,24)}const q=clamp((o.t||0)/zoneNeed(),0,1),col=o.d?'#5c7a68':'#6fdca0';ctx.save();ctx.globalAlpha=.5;ctx.strokeStyle=col;ctx.lineWidth=2;ctx.beginPath();ctx.arc(o.x,o.y,o.r,0,TAU);ctx.stroke();ctx.globalAlpha=.18;ctx.fillStyle=col;ctx.beginPath();ctx.arc(o.x,o.y,o.r,0,TAU);ctx.fill();ctx.restore();if(q>0&&!o.d){ctx.strokeStyle='#bdf5d2';ctx.lineWidth=3;ctx.beginPath();ctx.arc(o.x,o.y,o.r+4,-Math.PI/2,-Math.PI/2+TAU*q);ctx.stroke()}if(G.stage===9){ctx.fillStyle=o.d?'#68885b':'#5a5360';ctx.fillRect(o.x-16,o.y-18,32,17);ctx.fillStyle='#8a806e';ctx.fillRect(o.x-10,o.y-40,20,25);ctx.fillStyle=o.d?'#c8f49a':'#b8ec72';ctx.fillRect(o.x-4,o.y-47,8,10)}if(!o.d){ctx.globalAlpha=.5+.3*Math.sin(tm*3);ctx.fillStyle='#6fdca0';ctx.fillRect(o.x-2,o.y-o.r-14,4,10);ctx.globalAlpha=1}}
  else if(o.k==='ghoulGen'){ctx.save();ctx.fillStyle='#8b7963';ctx.fillRect(o.x-22,o.y-35,44,33);ctx.strokeStyle='#e6cba5';ctx.lineWidth=2;ctx.strokeRect(o.x-22,o.y-35,44,33);ctx.fillStyle=o.by?'#ffe080':'#574b3d';ctx.fillRect(o.x-7,o.y-25,14,8);ctx.strokeStyle='#ffd080';ctx.lineWidth=3;ctx.beginPath();ctx.arc(o.x,o.y,42,-Math.PI/2,-Math.PI/2+TAU*clamp(o.t||0,0,1));ctx.stroke();ctx.font='700 12px "Barlow","Helvetica Neue",Arial,sans-serif';ctx.textAlign='center';ctx.lineWidth=3;ctx.strokeStyle='#07080a';ctx.strokeText('GENERATOR',o.x,o.y+25);ctx.fillStyle='#ffe0ae';ctx.fillText('GENERATOR',o.x,o.y+25);ctx.restore()}
  else if(o.k==='ghoulCoil'){ctx.save();ctx.fillStyle=o.by?'rgba(130,220,255,.28)':'rgba(170,150,120,.16)';ctx.strokeStyle=o.by?'#a4eaff':'#c6ad89';ctx.lineWidth=3;ctx.setLineDash([7,5]);ctx.beginPath();ctx.arc(o.x,o.y,o.r,0,TAU);ctx.fill();ctx.stroke();ctx.setLineDash([]);ctx.fillStyle=o.by?'#d4f8ff':'#ad9978';ctx.fillRect(o.x-14,o.y-14,28,14);ctx.fillRect(o.x-4,o.y-26,8,14);ctx.font='700 12px "Barlow","Helvetica Neue",Arial,sans-serif';ctx.textAlign='center';ctx.lineWidth=3;ctx.strokeStyle='#101820';const label=o.by?'COIL READY':'COIL';ctx.strokeText(label,o.x,o.y+o.r+18);ctx.fillStyle=o.by?'#c8f5ff':'#ffe0ae';ctx.fillText(label,o.x,o.y+o.r+18);ctx.restore()}
  else if(o.k==='generator'){ctx.save();ctx.fillStyle=o.d?'#72c995':'#8c826c';ctx.fillRect(o.x-22,o.y-32,44,30);ctx.strokeStyle='#343c38';ctx.lineWidth=3;ctx.strokeRect(o.x-22,o.y-32,44,30);ctx.fillStyle=o.d?'#b9ffca':o.by?'#ffd080':'#5a4940';ctx.fillRect(o.x-5,o.y-25,10,8);if(o.by&&!o.d){ctx.strokeStyle='#ffd080';ctx.lineWidth=3;ctx.beginPath();ctx.arc(o.x,o.y,40,-Math.PI/2,-Math.PI/2+TAU*clamp((o.t||0)/RUST.repair,0,1));ctx.stroke()}ctx.restore()}
  else if(o.k==='scrapPart'){if(o.d)return;ctx.save();ctx.fillStyle='#9b8264';ctx.strokeStyle='#ffcf80';ctx.lineWidth=2;ctx.beginPath();ctx.rect(o.x-10,o.y-15,20,15);ctx.fill();ctx.stroke();ctx.beginPath();ctx.moveTo(o.x-6,o.y-10);ctx.lineTo(o.x+6,o.y-4);ctx.moveTo(o.x+6,o.y-10);ctx.lineTo(o.x-6,o.y-4);ctx.stroke();ctx.restore()}
  else if(o.k==='collapse'){ctx.save();if(!o.by){const q=clamp(1-(o.t||0)/VALE.warning,0,1);ctx.fillStyle='rgba(255,130,55,'+(.12+.3*q).toFixed(2)+')';ctx.strokeStyle='#ffbd72';ctx.lineWidth=3;ctx.setLineDash([6,5]);ctx.beginPath();ctx.arc(o.x,o.y,o.r,0,TAU);ctx.fill();ctx.stroke();ctx.setLineDash([]);ctx.beginPath();ctx.moveTo(o.x-15,o.y-16);ctx.lineTo(o.x+4,o.y-4);ctx.lineTo(o.x-6,o.y+6);ctx.lineTo(o.x+17,o.y+16);ctx.stroke()}else{ctx.fillStyle='#18151b';ctx.strokeStyle='#776351';ctx.lineWidth=5;ctx.beginPath();for(let i=0;i<12;i++){const a=i*TAU/12,r=o.r*(i%2?.8:1);if(!i)ctx.moveTo(o.x+Math.cos(a)*r,o.y+Math.sin(a)*r);else ctx.lineTo(o.x+Math.cos(a)*r,o.y+Math.sin(a)*r)}ctx.closePath();ctx.fill();ctx.stroke()}ctx.restore()}
  else if(o.k==='egg'){if(o.d)return;ctx.fillStyle='#e6e6c8';for(const [x,y] of [[-9,-8],[0,-15],[9,-8]]){ctx.beginPath();ctx.ellipse(o.x+x,o.y+y,8,12,0,0,TAU);ctx.fill()}ctx.strokeStyle='#a6b0a3';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(o.x-20,o.y);ctx.lineTo(o.x+20,o.y-22);ctx.moveTo(o.x+20,o.y);ctx.lineTo(o.x-20,o.y-22);ctx.stroke();ctx.fillStyle='#fff';ctx.font='600 11px "Barlow","Helvetica Neue",Arial,sans-serif';ctx.textAlign='center';ctx.fillText(Math.ceil(o.t)+'s',o.x,o.y-34)}
  else if(o.k==='lantern'){const lift=o.by?5:0;ctx.save();if(o.by||!o.d){ctx.globalCompositeOperation='lighter';const g=ctx.createRadialGradient(o.x,o.y-8-lift,2,o.x,o.y-8-lift,34);g.addColorStop(0,'rgba(255,230,140,.42)');g.addColorStop(1,'rgba(255,190,70,0)');ctx.fillStyle=g;ctx.fillRect(o.x-34,o.y-42-lift,68,68);ctx.globalCompositeOperation='source-over'}ctx.strokeStyle='#4a3826';ctx.lineWidth=3;ctx.strokeRect(o.x-7,o.y-19-lift,14,17);ctx.beginPath();ctx.arc(o.x,o.y-23-lift,6,Math.PI,TAU);ctx.stroke();ctx.fillStyle='#ffe7a0';ctx.fillRect(o.x-5,o.y-17-lift,10,13);ctx.fillStyle='#d08030';ctx.fillRect(o.x-2,o.y-13-lift,4,8);ctx.restore()}
  else if(o.k==='canister'){if(o.d)return;const lift=o.by?4:0;ctx.fillStyle='rgba(10,18,26,.35)';ctx.beginPath();ctx.ellipse(o.x,o.y+3,o.r,o.r*.45,0,0,TAU);ctx.fill();ctx.fillStyle='#8fd6ff';ctx.fillRect(o.x-6,o.y-16-lift,12,16);ctx.fillStyle='#2b4a63';ctx.fillRect(o.x-6,o.y-11-lift,12,3);ctx.fillStyle='#d8f2ff';ctx.fillRect(o.x-2,o.y-18-lift,4,3)}
  else if(o.k==='terminal'){const q=clamp(o.t||0,0,1),on=!!o.d;ctx.save();ctx.fillStyle=on?'#8fe6ff':'#735064';ctx.fillRect(o.x-13,o.y-28,26,28);ctx.fillStyle='#2a2632';ctx.fillRect(o.x-18,o.y-4,36,7);ctx.fillStyle=on?'#c8f8ff':'#ff6078';ctx.fillRect(o.x-8,o.y-23,16,10);ctx.strokeStyle=on?'#b8f4ff':'#ff7888';ctx.lineWidth=3;ctx.setLineDash([6,5]);ctx.beginPath();ctx.arc(o.x,o.y,o.r,0,TAU);ctx.stroke();ctx.setLineDash([]);if(q>0&&!on){ctx.strokeStyle='#ffd080';ctx.lineWidth=5;ctx.beginPath();ctx.arc(o.x,o.y,o.r+5,-Math.PI/2,-Math.PI/2+TAU*q);ctx.stroke()}ctx.restore()}
  else if(o.k==='bell')drawBell(o);
  else if(o.k==='sporeVent'){ctx.save();ctx.fillStyle='rgba(115,230,145,.12)';ctx.beginPath();ctx.arc(o.x,o.y,o.r,0,TAU);ctx.fill();ctx.strokeStyle='#8fe6a0';ctx.lineWidth=3;ctx.setLineDash([6,6]);ctx.stroke();ctx.setLineDash([]);ctx.fillStyle='#5b9271';ctx.fillRect(o.x-12,o.y-10,24,12);ctx.fillStyle='#173c27';for(let i=-8;i<=8;i+=8)ctx.fillRect(o.x+i,o.y-7,3,8);ctx.restore()}
  else if(o.k==='purifier'){ctx.fillStyle='#b8ec72';ctx.fillRect(o.x-7,o.y-20,14,19);ctx.fillStyle='#304b2c';ctx.fillRect(o.x-7,o.y-14,14,3);ctx.fillStyle='#e9ffd8';ctx.fillRect(o.x-2,o.y-23,4,3)}
  else if(o.k==='spring'){const t=G.t+o.x*.01,p=(Math.sin(t*2)+1)/2;ctx.save();const g=ctx.createRadialGradient(o.x,o.y,4,o.x,o.y,o.r);g.addColorStop(0,'rgba(140,240,255,.32)');g.addColorStop(1,'rgba(140,240,255,0)');ctx.fillStyle=g;ctx.beginPath();ctx.ellipse(o.x,o.y,o.r,o.r*.6,0,0,TAU);ctx.fill();
    ctx.strokeStyle='rgba(160,245,255,'+(.45+.3*p).toFixed(2)+')';ctx.lineWidth=2;ctx.setLineDash([6,6]);ctx.beginPath();ctx.ellipse(o.x,o.y,o.r,o.r*.6,0,0,TAU);ctx.stroke();ctx.setLineDash([]);
    ctx.fillStyle='#3a6a7a';ctx.beginPath();ctx.ellipse(o.x,o.y,18,9,0,0,TAU);ctx.fill();ctx.fillStyle='#8fe8ff';ctx.beginPath();ctx.ellipse(o.x,o.y-1,13,6,0,0,TAU);ctx.fill();
    if(!reduced)for(let i=0;i<5;i++){const u=(t*.7+i/5)%1;ctx.fillStyle='rgba(220,252,255,'+(1-u).toFixed(2)+')';ctx.fillRect(o.x+Math.sin(i*2.3+t)*10,o.y-6-u*34,2,2)}
    ctx.font='600 11px "Barlow","Helvetica Neue",Arial,sans-serif';ctx.textAlign='center';ctx.fillStyle='rgba(200,250,255,.85)';ctx.fillText('Clean spring',o.x,o.y+22);ctx.restore();return}
  else if(o.k==='vent'){ctx.save();ctx.strokeStyle=o.d?'#8ff0b0':'#d4e59a';ctx.lineWidth=3;ctx.setLineDash(o.d?[]:[7,7]);ctx.beginPath();ctx.arc(o.x,o.y,o.d?110:o.r,0,TAU);ctx.stroke();ctx.setLineDash([]);ctx.fillStyle=o.d?'#72ca88':'#83935d';ctx.fillRect(o.x-14,o.y-13,28,17);ctx.fillStyle='#263b28';for(let i=-9;i<=9;i+=6)ctx.fillRect(o.x+i,o.y-10,3,11);ctx.restore()}
  else if(o.k==='drop'){ctx.save();const stage8=G.stage===8,st=G.obj&&G.obj.steps&&G.obj.steps[G.obj.i],q=stage8&&st&&st.kind==='exit'?clamp(st.have/st.need,0,1):0;ctx.globalAlpha=.35+.2*Math.sin(tm*2.5);ctx.strokeStyle=stage8?'#ffe2a0':'#8fd6ff';ctx.lineWidth=3;ctx.setLineDash([7,7]);ctx.beginPath();ctx.arc(o.x,o.y,o.r,0,TAU);ctx.stroke();ctx.setLineDash([]);if(q>0){ctx.globalAlpha=.9;ctx.lineWidth=5;ctx.beginPath();ctx.arc(o.x,o.y,o.r+6,-Math.PI/2,-Math.PI/2+TAU*q);ctx.stroke()}ctx.restore()}
  else if(o.k==='pillar'){if(o.done){ctx.globalAlpha=.35;ctx.fillStyle='#5a7a8c';ctx.fillRect(o.x-9,o.y-8,18,8);ctx.globalAlpha=1;return}
    ctx.fillStyle='rgba(10,18,26,.4)';ctx.beginPath();ctx.ellipse(o.x,o.y+3,o.r*.9,o.r*.4,0,0,TAU);ctx.fill();
    const g=ctx.createLinearGradient(o.x,o.y-64,o.x,o.y);g.addColorStop(0,'#e8f8ff');g.addColorStop(.55,'#8fd6ff');g.addColorStop(1,'#2f6f8c');
    ctx.fillStyle=g;ctx.beginPath();ctx.moveTo(o.x,o.y-66);ctx.lineTo(o.x+o.r*.55,o.y-40);ctx.lineTo(o.x+o.r*.4,o.y-2);ctx.lineTo(o.x-o.r*.4,o.y-2);ctx.lineTo(o.x-o.r*.55,o.y-40);ctx.closePath();ctx.fill();
    if((o.hits||[]).length){ctx.strokeStyle='#ffe27a';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(o.x-8,o.y-44);ctx.lineTo(o.x+4,o.y-30);ctx.lineTo(o.x-3,o.y-16);ctx.stroke()}}}
function drawDecals(inV){const d=G.decals;if(!d)return;for(const o of d){if(!inV(o))continue;const base=o.col||(o.pool?'#5e0f16':'#7c141c'),hi=o.col?shade(o.col):'#8c1820',lo=o.col?shade(hi):'#6e1219';ctx.fillStyle=base;if(o.pool){const s=o.seed;ctx.beginPath();ctx.ellipse(o.x,o.y+2,o.r,o.r*.55,0,0,TAU);ctx.fill();ctx.fillStyle=hi;ctx.beginPath();ctx.ellipse(o.x-3,o.y,o.r*.6,o.r*.3,0,0,TAU);ctx.fill();for(let i=0;i<5;i++){const a=(s+i*53)%63/10;ctx.fillStyle=lo;ctx.fillRect(o.x+Math.cos(a)*o.r*1.2,o.y+Math.sin(a)*o.r*.7,3,3)}}else ctx.fillRect(o.x-o.r/2,o.y-o.r/3,o.r,o.r*.66)}}
function drawCar(c){ctx.save();ctx.translate(c.x,c.y);if(c.v)ctx.rotate(Math.PI/2);if(c.s<0)ctx.scale(-1,1);ctx.fillStyle='rgba(0,0,0,.28)';ctx.fillRect(-21,-8,44,20);ctx.fillStyle=c.col;ctx.fillRect(-22,-10,44,20);ctx.fillStyle='#22303c';ctx.fillRect(-8,-8,18,16);ctx.fillStyle=shade(c.col);ctx.fillRect(-4,-7,9,14);ctx.fillStyle='#fff6c0';ctx.fillRect(20,-8,2,4);ctx.fillRect(20,4,2,4);ctx.fillStyle='#d02020';ctx.fillRect(-22,-8,2,4);ctx.fillRect(-22,4,2,4);ctx.restore()}
function shadow(x,y,r){const c=shadowTo||ctx;c.fillStyle='rgba(10,14,20,.34)';c.beginPath();c.ellipse(x,y+3,r*.95,r*.4,0,0,TAU);c.fill()}
/* ---- the owner's flames and lamp posts in the flat views (2026-12-22): the same pictures the 3D views play (tools/fires.mjs packs them) ---- */
/* Whose fire it is (Z-369): 'ember' is the blue of hers in berserk (bl:1, see fireBlue in game.js). blueOf: a warm colour of a flame, '#rrggbb' as a number or 'r,g,b', as one of her four blues, as light as it was */
const fireKind=o=>o&&(o.bl||o.blazeB)?'ember':'inferno',EMBER_TONES=[[.86,0xdff4ff],[.66,0x7fd2ff],[.42,0x3f9dff],[-1,0x1746d8]],blueOf=c=>{const n=typeof c==='string'?rgbHex(c):c,l=((n>>16&255)*.45+(n>>8&255)*.5+(n&255)*.05)/255,t=EMBER_TONES.find(q=>l>q[0])[1];return typeof c==='string'?(t>>16)+','+(t>>8&255)+','+(t&255):t},fireCol=(o,c)=>fireKind(o)==='ember'?blueOf(c):c,
 /* what burns on an enemy: with the Hellfire's own fire on it too, that one */foeFire=e=>e.hbT>0?'inferno':fireKind(e),
 /* the rune, rings and aim of an Ability of hers */abCol=(q,ab)=>q&&q.char==='Pyromancer'&&!q.cop?bzCol(q,ab.col):ab.col;
const FIRE_IM={},FL_NO={inferno:0,frost:1,venom:2,arcane:3,blossom:4,spirit:5,shadow:6,tide:7,ember:7},FL_MV={idle:[0,8,8],sway:[8,12,10],flare:[20,12,14],dance:[32,10,12],relight:[42,18,12]},
  POST_NO=['ShepherdsCrook','TwistedVine','SwanNeck','OldTown','Tulip','AncientBrazier','Bamboo','GnarledStaff','BentKnee','GrandBoulevard'],/* where the flame stands in each post's picture */
  POST_AT={ShepherdsCrook:[[111,136]],TwistedVine:[[80,75]],SwanNeck:[[109,108]],OldTown:[[80,73]],Tulip:[[80,78]],AncientBrazier:[[80,127]],Bamboo:[[106,134]],GnarledStaff:[[80,80]],BentKnee:[[59,76]],GrandBoulevard:[[30,106],[129,106]]},POST_CV=new Map(),POST_K=.4;
function fireIm(k){let im=FIRE_IM[k];if(!im){im=FIRE_IM[k]=new Image();im.src=FIRE_ART[k]}return im.complete&&im.naturalWidth?im:null}
const hexRgb=h=>{const n=parseInt(h.slice(1),16);return(n>>16)+','+(n>>8&255)+','+(n&255)};
/* which of its eight idle pictures a lamp or an open fire shows now; -1 until the pictures are here */
const fireFrame=o=>fireIm('flames')&&(o.t!=='post'||fireIm('lamps'))?reduced?0:Math.floor(G.t*8+o.x*.13+o.y*.07)%8:-1;
/* The owner's real fire in Pixel 3D and Classic 2D (2027-01-02): flat films of 32 pictures, 96 x 144 each, 8 across, foot at row 138, 89 high (the small, medium and large of incoming/real-fire/sheets), here at half size so they have dots like
   everything else. Voxel has the films themselves (three/realfires.js). realPic: the film, or null (Voxel, a menu, the switch off, not loaded yet, missing): then the old flame is drawn */
const RF_PIC=new Map(),flatReal=()=>!!(realFire&&!vxOn()&&G&&G.w&&W3_MODES[G.mode]);
function realPic(kind,col){if(!flatReal())return null;const k=kind+'-'+col,own=col==='ember',u=(FIRE_ART.flat||{})[own?kind+'-spirit':k];if(!u)return null;let p=RF_PIC.get(k);if(!p){RF_PIC.set(k,p={im:null,fr:[],so:[],thin:kind==='aura',/* hers is the white film with her four blues over it, the lightest in its heart: the sea's turquoise looked like water */hue:own});const im=new Image();im.onload=()=>{if(im.naturalWidth===768&&im.naturalHeight===576)p.im=im};im.onerror=()=>console.warn('The flat fire is unavailable',k);im.src=u}return p.im?p:null}
const realNo=at=>reduced?0:Math.floor((G.t+99+at%3)*11)%32;
/* solid: in Classic 2D a flame is laid over itself, or the night's colour over everything makes its thin parts too faint to see; an aura stays thin */
function realFrame(p,f){const solid=!W3.d3&&!p.thin,F=solid?p.so:p.fr;let c=F[f];if(!c){c=F[f]=document.createElement('canvas');c.width=48;c.height=72;const g=c.getContext('2d'),put=q=>q.drawImage(p.im,f%8*96,(f>>3)*144,96,144,0,0,48,72);g.imageSmoothingQuality='high';if(p.hue){/* no reading of pixels: the page may be opened as a file */const t=document.createElement('canvas'),q=t.getContext('2d');t.width=48;t.height=72;q.imageSmoothingQuality='high';put(q);q.globalCompositeOperation='multiply';{const h=q.createLinearGradient(0,70,0,8);[[0,'#3a86ff'],[.1,'#7fd2ff'],[.22,'#dff4ff'],[.5,'#56b0ff'],[1,'#3468f4']].forEach(a=>h.addColorStop(...a));q.fillStyle=h}q.fillRect(0,0,48,72);q.globalCompositeOperation='destination-in';put(q);for(let i=solid?3:1;i--;)g.drawImage(t,0,0)}else for(let i=solid?3:1;i--;)put(g)}return c}
/* on the picture g; w: how wide, a: how solid, rot: which way it burns (0 is up). False: draw the old one */
function drawReal(g,x,y,h,kind,col,at=0,{w=1.2,a=1,rot=0}={}){const p=realPic(kind,col);if(!p)return false;const s=h/(kind==='aura'?50:44.5);g.save();g.globalCompositeOperation='source-over';g.globalAlpha*=Math.max(0,Math.min(1,a));g.imageSmoothingEnabled=false;g.translate(x,y);if(rot)g.rotate(rot);g.drawImage(realFrame(p,realNo(at)),-24*s*w,-69*s,48*s*w,72*s);g.restore();return true}
/* a picture standing in the world: a card in Pixel 3D, in Classic 2D drawn there and then, as everybody there is drawn in turn */
const realPut=(c,l,t,r,b,footY)=>{if(W3.d3){W3.cards.push({canvas:c,q:[l,t,r,t,r,b,l,b],footY});return}ctx.save();ctx.imageSmoothingEnabled=false;ctx.drawImage(c,l,t,r-l,b-t);ctx.restore()};
/* a flame standing in the world. Its flames rise and fall and are thinner than the old ones, so it is this much bigger to look as big; the ones in a hearth stay under the mantel */
function realCard(x,y,h,kind,col,at,footY,wd=kind==='small'?2:1.4){const p=realPic(kind,col);if(!p)return false;const s=h*(h>14?1.25:1.5)/44.5,w=wd*24*s,l=x-w,r=x+w,t=y-69*s,b=y+3*s;realPut(realFrame(p,realNo(at)),l,t,r,b,footY);return true}
/* one flame, h high, standing on (x,y) of the picture g */
function drawFlame(g,x,y,h,kind,mv='idle',at=0){if(drawReal(g,x,y,h,'medium',kind,at))return true;const im=fireIm('flames');if(!im)return false;const M=FL_MV[mv]||FL_MV.idle,f=M[0]+(reduced?0:Math.floor(Math.max(0,G.t-at)*M[2])%M[1]),s=h/50,sm=g.imageSmoothingEnabled;g.imageSmoothingEnabled=false;g.drawImage(im,f*64,(FL_NO[kind]||0)*80,64,80,x-32*s,y-76*s,64*s,80*s);g.imageSmoothingEnabled=sm;return true}
/* a post with its flame burning in it, one picture a frame: the flame is cut to where it may show, the back goes behind it and the glass before it */
function postCv(id,kind,f){const k=id+kind+f;let c=POST_CV.get(k);if(c)return c;const im=fireIm('flames'),la=fireIm('lamps'),X=POST_NO.indexOf(id)*160;c=document.createElement('canvas');c.width=160;c.height=300;const g=c.getContext('2d'),s=id==='AncientBrazier'?1:.5;g.imageSmoothingEnabled=false;
  if(f!=='b')for(const [x,y] of POST_AT[id])g.drawImage(im,f*64,FL_NO[kind]*80,64,80,x-32*s,y-76*s,64*s,80*s);g.globalCompositeOperation='destination-in';g.drawImage(la,X,300,160,300,0,0,160,300);g.globalCompositeOperation='destination-over';g.drawImage(la,X,0,160,300,0,0,160,300);g.globalCompositeOperation='source-over';g.drawImage(la,X,600,160,300,0,0,160,300);
  if(POST_CV.size>60)POST_CV.clear();POST_CV.set(k,c);return c}
/* the lamp's head with the real fire in it, cut as the old one is, as a card before the post: a small canvas for each picture of the film */
const postKind=id=>id==='AncientBrazier'?'medium':'small',RF_POST=new Map();
function realPost(o){const L=fireLook(),id=L.lamp,kind=postKind(id),p=realPic(kind,L.fl),la=fireIm('lamps');if(!p||!la)return;const A=POST_AT[id],f=realNo(o.x*.13+o.y*.07),m=Math.cos(o.a)<0,s=id==='AncientBrazier'?1:.5,five=v=>Math.floor(v/5)*5,x0=Math.max(0,five(Math.min(...A.map(q=>q[0]))-50*s)),x1=Math.min(160,five(Math.max(...A.map(q=>q[0]))+50*s)+5),y0=Math.max(0,five(Math.min(...A.map(q=>q[1]))-90*s)),y1=five(Math.max(...A.map(q=>q[1]))+10*s)+5,w=x1-x0,h=y1-y0,k=id+L.fl+f+(m?'m':'');let c=RF_POST.get(k);
  if(!c){const t=document.createElement('canvas');t.width=w;t.height=h;const g=t.getContext('2d'),X=POST_NO.indexOf(id)*160,z=s*50/44.5*(kind==='small'?1.8:1.3),wd=kind==='small'?2.1:1.3;g.imageSmoothingEnabled=false;/* twice over itself: behind pale glass it has to be deeper in colour to be seen */for(const op of ['source-over','multiply']){g.globalCompositeOperation=op;for(const [x,y] of A)g.drawImage(realFrame(p,f),x-x0-24*z*wd,y-y0-69*z,48*z*wd,72*z)}
    g.globalCompositeOperation='destination-in';g.drawImage(la,X+x0,300+y0,w,h,0,0,w,h);g.globalCompositeOperation='destination-over';g.drawImage(la,X+x0,y0,w,h,0,0,w,h);g.globalCompositeOperation='source-over';g.drawImage(la,X+x0,600+y0,w,h,0,0,w,h);
    c=document.createElement('canvas');c.width=w*POST_K;c.height=h*POST_K;const q=c.getContext('2d');q.imageSmoothingEnabled=false;if(m){q.translate(c.width,0);q.scale(-1,1)}q.drawImage(t,0,0,c.width,c.height);if(RF_POST.size>200)RF_POST.clear();RF_POST.set(k,c)}
  const l=o.x+(m?80-x1:x0-80)*POST_K,t=o.y-118+y0*POST_K,r=l+c.width,b=t+c.height;realPut(c,l,t,r,b,o.y+1)}
/* the film for this lamp post or open fire, and the open fire itself */
const realLit=o=>{const L=fireLook();return o.t==='post'?!!(realPic(postKind(L.lamp),L.fl)&&fireIm('lamps')):!!realPic('medium',L.op)},realOpen=o=>realCard(o.x,o.y-27,34,'medium',fireLook().op,o.x*.13+o.y*.07,o.y+1,1.05);
function drawPost(o){if(!o.bare&&!W3.d3&&realLit(o)){drawPost(Object.assign({},o,{bare:1}));realPost(o);return}const f=o.bare?'b':fireFrame(o),L=fireLook();shadow(o.x,o.y,9);if(f<0)return;ctx.save();ctx.translate(o.x,o.y);if(Math.cos(o.a)<0)ctx.scale(-1,1);ctx.imageSmoothingEnabled=false;ctx.drawImage(postCv(L.lamp,L.fl,f),-80*POST_K,-296*POST_K,160*POST_K,300*POST_K);ctx.restore()}
/* a bench in the flat pictures (its 3D shape: three/bench.js), from the four sides it can face: dark iron with brass ends, oak slats. Seen from the front or
   from behind it is drawn before or after whoever sits on it (sy: its place in that order), as they sit a little in front of its middle */
const benchProp=o=>{const m=benchMid(o,benchK()),d=Math.abs(Math.cos(o.a))>.5?26:0;return{t:'bench',x:m.x,y:m.y-d,dy:d,k:Math.round(o.a/Math.PI*2),q:benchK()}};
function drawBench(o){const x=0,y=0,k=o.k,b=(c,X,Y,w,h)=>{ctx.fillStyle=c;ctx.fillRect(x+X,y+Y,w,h)},I='#2c2d35',L='#454752',B='#d0a24e',W=['#9a6a3c','#83552e','#a97a4c','#7a4e2a'];
  ctx.save();ctx.translate(o.x,o.y+(o.dy||0));ctx.scale(o.q||1,o.q||1);ctx.fillStyle='rgba(8,8,16,.28)';ctx.beginPath();if(k&1)ctx.ellipse(x,y+3,42,13,0,0,TAU);else ctx.ellipse(x,y+2,17,42,0,0,TAU);ctx.fill();
  if(k===1){for(const q of [-37,-2,34]){b(I,q,-36,3,30);b(I,q,-10,3,18)}for(let i=0;i<4;i++){b(W[i],-38,-37+i*5,76,4);b('rgba(255,230,180,.16)',-38,-37+i*5,76,1)}b(I,-4,-32,8,10);b(B,-2,-30,4,6);
    for(let i=0;i<4;i++){b(W[(i+2)%4],-38,-16+i*4,76,3.4);b('rgba(255,230,180,.14)',-38,-16+i*4,76,1)}b('#5e3d20',-38,0,76,2);for(const q of [-39,35]){b(L,q,-26,4,3);b(I,q,-24,4,18);b(B,q,-27,4,2);b(B,q,-40,4,3);b(I,q-1,6,6,2)}}
  else if(k===3){for(let i=0;i<3;i++)b(W[(i+1)%4],-38,-22+i*4,76,3.4);for(let i=0;i<4;i++){b(W[i],-38,-30+i*5.4,76,4.4);b('rgba(0,0,0,.16)',-38,-26.4+i*5.4,76,1)}for(const q of [-38,-2,35]){b(I,q,-33,3,42);b(L,q,-33,1,42)}for(const q of [-39,34])b(B,q,-36,5,3)}
  else{const f=k===0?1:-1,h=(c,X,Y,w,H2)=>b(c,f>0?X:-X-w,Y,w,H2);/* from the side: the far frame, the slats' ends running along it, the near frame */
    for(const q of [-36,34]){if(q>0){for(let i=0;i<4;i++)h(W[i],-8+i*4.4,-50,3.8,72-6);h('rgba(0,0,0,.2)',-8,14,18,2);h(W[1],-13,-70,4,72);h(W[2],-12,-70,1.6,72);h('#5e3d20',-13,0,4,3)}h(I,-13,q-34,3,36);h(I,-12,q-14,22,2.6);h(I,8,q-14,3,16);h(L,-11,q-26,18,2.6);h(I,6,q-26,2.6,13);h(B,6,q-27,4,3);h(B,-14,q-37,4,3)}}ctx.restore()}
function drawProp(o){
  const B=G.w.biome,t=G.t,sw=Math.sin(t*1.6+o.x*.04)*1.2;
  switch(o.t){
   case'tree':{shadow(o.x,o.y,20);ctx.fillStyle='#4a3524';ctx.fillRect(o.x-5,o.y-26,10,28);ctx.fillStyle='#35261a';ctx.fillRect(o.x+1,o.y-26,4,28);const c=B.leaf,v=o.v;[[0,-52,24,c[v]],[-16,-38,18,c[(v+1)%3]],[16,-38,18,c[(v+2)%3]],[-6,-66,17,c[(v+1)%3]],[8,-58,14,c[v]]].forEach(([ax,ay,r,col])=>{ctx.fillStyle=col;ctx.beginPath();ctx.arc(o.x+ax+sw,o.y+ay,r,0,TAU);ctx.fill()});ctx.fillStyle='rgba(255,255,255,.1)';ctx.beginPath();ctx.arc(o.x-6+sw,o.y-60,8,0,TAU);ctx.fill();break}
   case'post':drawPost(o);break;
   case'bench':drawBench(o);break;
   case'shrub':{shadow(o.x,o.y,12);const c=B.leaf;[[-7,-9,8,c[o.v]],[7,-9,8,c[(o.v+1)%3]],[0,-15,9,c[(o.v+2)%3]]].forEach(([a,b,r,col])=>{ctx.fillStyle=col;ctx.beginPath();ctx.arc(o.x+a+sw*.6,o.y+b,r,0,TAU);ctx.fill()});ctx.fillStyle=B.flower[o.v];if(o.v===1){ctx.fillRect(o.x-5+sw,o.y-13,2,2);ctx.fillRect(o.x+4+sw,o.y-8,2,2)}break}
   case'thicket':{const c=B.leaf;for(let i=-3;i<=3;i++){const h=30+((i+4)*(o.v+2))%14;ctx.fillStyle=c[(i+4+o.v)%3];ctx.fillRect(o.x+i*5+sw*(h/14),o.y-h,4,h)}break}
   case'grass':{ctx.fillStyle=B.leaf[o.v];for(let i=-2;i<=2;i++){const h=6+((i+3)*o.v)%6;ctx.fillRect(o.x+i*3+sw*(h/8),o.y-h,2,h)}break}
   case'fern':{ctx.strokeStyle=B.leaf[o.v];ctx.lineWidth=2;ctx.lineCap='round';for(let i=-2;i<=2;i++){ctx.beginPath();ctx.moveTo(o.x,o.y);ctx.quadraticCurveTo(o.x+i*4,o.y-12,o.x+i*8+sw,o.y-8+Math.abs(i));ctx.stroke()}break}
   case'flower':{ctx.fillStyle=B.leaf[0];ctx.fillRect(o.x,o.y-7,2,7);ctx.fillStyle=B.flower[o.v];ctx.fillRect(o.x-2+sw*.5,o.y-10,6,4);ctx.fillRect(o.x+sw*.5,o.y-12,2,8);ctx.fillStyle='#fff6c0';ctx.fillRect(o.x+sw*.5,o.y-9,2,2);break}
   case'mush':{ctx.fillStyle='#e8e0cc';ctx.fillRect(o.x-1,o.y-6,3,6);ctx.fillStyle=['#c0392f','#c88a30','#8a5ac8'][o.v];ctx.beginPath();ctx.ellipse(o.x,o.y-7,6,4,0,Math.PI,0);ctx.fill();break}
   case'rock':{shadow(o.x,o.y,9);ctx.fillStyle=B.w[1];ctx.beginPath();ctx.moveTo(o.x-10,o.y);ctx.lineTo(o.x-6,o.y-9);ctx.lineTo(o.x+3,o.y-11);ctx.lineTo(o.x+10,o.y);ctx.closePath();ctx.fill();ctx.fillStyle=B.w[0];ctx.fillRect(o.x+1,o.y-7,7,7);break}
   case'ruin':{shadow(o.x,o.y,14);const h=[46,30,58][o.v||0];ctx.fillStyle='#8a8678';ctx.fillRect(o.x-10,o.y-h,20,h);ctx.fillStyle='#6c685c';ctx.fillRect(o.x+3,o.y-h,7,h);ctx.fillStyle='#a8a494';ctx.fillRect(o.x-12,o.y-h-5,24,6);ctx.fillStyle=B.leaf[0];ctx.fillRect(o.x-10,o.y-h+6,6,14);ctx.fillRect(o.x-4,o.y-10,10,10);break}
   case'lamp':{shadow(o.x,o.y,8);ctx.fillStyle='#3a3630';ctx.fillRect(o.x-3,o.y-24,6,24);ctx.fillStyle='#55504a';ctx.fillRect(o.x-8,o.y-28,16,5);if(o.bare||!W3.d3&&realLit(o)&&realOpen(o))break;if(fireFrame(o)>=0){drawFlame(ctx,o.x,o.y-27,26,fireLook().op,'idle',-(o.x*.13+o.y*.07)/8);break}const fl=Math.sin(t*14+o.x)*2;ctx.fillStyle='#ff8a30';ctx.beginPath();ctx.moveTo(o.x-6,o.y-28);ctx.quadraticCurveTo(o.x+fl,o.y-46,o.x+6,o.y-28);ctx.fill();ctx.fillStyle='#ffe080';ctx.beginPath();ctx.moveTo(o.x-3,o.y-28);ctx.quadraticCurveTo(o.x+fl,o.y-38,o.x+3,o.y-28);ctx.fill();break}
   case'piece':drawHard(o);break;
   default:drawStoryProp(o);
  }
}
/* one of the owner's heavy pieces in the views that have no models (hardViews in pieces.js): a trunk with its crown, a rock or a log of the size that stands in the way.
   o.k: "kind hx hy r h turn" */
function drawHard(o){const [k,...v]=o.k.split(' '),[hx,hy,r,h,a]=v.map(Number),B=G.w.biome,C=k==='stone'?['#5c5a55','#8d8a82','#a5a298']:['#35261a','#5a4028',k==='tree'?'#5a4028':'#a87c4c'],H=k==='tree'?Math.min(70,26+r):Math.min(90,h*.75);
  const at=(z,c,s=1)=>{ctx.save();ctx.translate(o.x,o.y-z);ctx.scale(1,.8);ctx.rotate(a*Math.PI/180);ctx.lineJoin='round';ctx.strokeStyle=ctx.fillStyle=c;ctx.lineWidth=2*r*s;ctx.strokeRect(-hx*s,-hy*s,2*hx*s,2*hy*s);ctx.fillRect(-hx*s,-hy*s,2*hx*s,2*hy*s);ctx.restore()};
  at(-3,'rgba(8,8,16,.28)',1.06);const s=k==='stone'?.3:k==='tree'?.15:0;for(let z=0;z<H;z+=3)at(z,z<H*.4?C[0]:C[1],1-s*z/H);at(H,C[2],1-s);
  if(k==='tree'){const R=clamp(20+r*.9,22,84),L=B.leaf;[[0,-.9,1,0],[-.75,-.35,.75,1],[.75,-.35,.75,2],[-.3,-1.5,.7,1],[.35,-1.2,.6,0]].forEach(([x,y,q,c])=>{ctx.fillStyle=L[c];ctx.beginPath();ctx.arc(o.x+x*R,o.y-H+y*R*.8,R*q,0,TAU);ctx.fill()})}}
function poseOf(e,moving,attacking,facing){let anim='idle',f=Math.floor(G.t*2.4)%2,dir=dirOf(facing),flip=Math.cos(facing)<0;
  if(moving){anim='walk';f=walkFrame(e.walk)}
  return{anim,f,dir,flip:dir===2&&flip}}
/* Kit attacks on the pixel figures: a coloured sweep for small and moderate, a light on the ground round the feet for the special */
function kitMoveFx(a,mv,key,col,behind){const q=clamp(mv.t/mv.dur,0,1),side=mv.side||1,cy=a.y-24;ctx.save();ctx.globalCompositeOperation='lighter';
  if(mv.id==='special'){if(behind){const r=(26+Math.sin(G.t*10)*3)*2.2;ctx.save();ctx.translate(a.x,a.y+2);ctx.scale(1,.42);const g=ctx.createRadialGradient(0,0,4,0,0,r);g.addColorStop(0,'rgba('+col+',.55)');g.addColorStop(1,'rgba('+col+',0)');ctx.fillStyle=g;ctx.beginPath();ctx.arc(0,0,r,0,TAU);ctx.fill();ctx.restore();
      ctx.strokeStyle='rgba('+col+',.7)';ctx.lineWidth=2;ctx.beginPath();ctx.ellipse(a.x,a.y+2,30+q*18,10+q*6,0,0,TAU);ctx.stroke()}
    else{for(let i=0;i<3;i++){const t=(G.t*1.6+i/3)%1,px=a.x+Math.sin(i*2.3+G.t*3)*24,py=a.y+6-t*12;ctx.fillStyle='rgba('+col+','+(1-t).toFixed(2)+')';ctx.fillRect(px-2,py-2,4,4)}
      const NH=KIT.necro.special.hits;if(key==='necro'&&q>=NH[0]&&q<NH[NH.length-1]+.06){const len=374,sx=a.x+side*16,/* when and how far it hurts (game.js) */wob=Math.sin(G.t*40)*2,g=ctx.createLinearGradient(sx,0,sx+side*len,0);g.addColorStop(0,'rgba(170,255,210,.9)');g.addColorStop(1,'rgba(90,255,160,0)');ctx.fillStyle=g;ctx.fillRect(Math.min(sx,sx+side*len),cy-12-wob,len,24+wob*2);
        const g2=ctx.createLinearGradient(sx,0,sx+side*len,0);g2.addColorStop(0,'rgba(255,255,255,.9)');g2.addColorStop(1,'rgba(255,255,255,0)');ctx.fillStyle=g2;ctx.fillRect(Math.min(sx,sx+side*len),cy-4,len,8)}}}
  else if(!behind){const big=mv.id==='moderate',R=big?62:46,arc=big?1.5:1.05,a0=side>0?0:Math.PI,st=a0-arc,en=st+2*arc*clamp(q*1.8,0,1);
    ctx.strokeStyle='rgba('+col+','+(1-q*.6).toFixed(2)+')';ctx.lineWidth=big?7:5;ctx.lineCap='round';ctx.beginPath();ctx.arc(a.x,cy,R,st,en);ctx.stroke();
    ctx.strokeStyle='rgba(255,255,255,'+(.7-q*.6).toFixed(2)+')';ctx.lineWidth=2;ctx.beginPath();ctx.arc(a.x,cy,R,st,en);ctx.stroke()}
  ctx.restore()}
/* The Necromancer, Void Empress and Toxin Alchemist use the same pixel figures as every other villain.
   Their own attacks (small, moderate, special) still run from KIT in game.js; here they show as the
   pixel attack and cast poses, with a swing or aura in the kit's colour. */
/* ---------- Smooth motion ----------
   The rig gives the poses; this adds motion between them on every drawn frame: a bob and lean while
   walking, breathing at rest, a lunge on attacks, a flinch when hit, an eased dodge roll with a crouch
   and a landing squash, ghost trails while dodging, and a smear on the fastest attack frames. */
const ANIM=new WeakMap(),DASH_T=DASH.t,LAND_T=.14;
/* The stride behind walking, running and their sounds: the leg phase moves with the distance walked, with longer steps when running.
   A foot lands each time the phase passes half a turn; side is which one, steps counts them (footsteps() plays them). */
const STRIDE=new WeakMap(),STRIDE_LEN={walk:5.2,run:6.6};
function strideOf(o){let s=STRIDE.get(o);const w=o.walk||0;if(!s){s={w,ph:0,steps:0,step:0,side:1};STRIDE.set(o,s);return s}const d=w-s.w;s.w=w;if(!(d>0)||d>4)return s;
  const n0=Math.floor(s.ph/Math.PI);s.ph+=d/(o.sprint?STRIDE_LEN.run:STRIDE_LEN.walk)*TAU;if(Math.floor(s.ph/Math.PI)!==n0){s.steps++;s.step=1;s.side=-s.side}return s}
const easeInOut=k=>k<.5?2*k*k:1-2*(1-k)*(1-k);
function dashRoll(a){const k=clamp(1-a.dashT/DASH_T,0,1),ang=Math.atan2(a.dashY||0,a.dashX||0);return(1-Math.pow(1-k,2.1))*TAU*(Math.cos(ang)<0?-1:1)}
function dust(x,y,n,dirX){if(reduced)return;for(let i=0;i<n;i++)G.fx.push({k:'p',x:x+rnd(-10,10),y:y+rnd(-2,4),vx:-(dirX||0)*rnd(20,70)+rnd(-30,30),vy:rnd(-30,-5),t:.35,m:.35,c:'#c8c2b0',s:rnd(2,4)})}
/* st: anim, walk (stride timer), moveA, face, q (attack progress 0..1) */
function motionOf(a,st){let m=ANIM.get(a);if(!m){m={t:G.t};ANIM.set(a,m)}const dt=clamp(G.t-m.t,0,.1);m.t=G.t;
  const dashing=a.dashT>0;if(dashing!==!!m.dash){dust(a.x,a.y,dashing?10:8,a.dashX);if(!dashing)m.land=LAND_T}m.dash=dashing;m.land=Math.max(0,(m.land||0)-dt);
  /* Sprint dust kicks */
  if(st.anim==='run'){m.kick=(m.kick||0)-dt;if(m.kick<=0){m.kick=.14;dust(a.x,a.y,2,Math.cos(st.moveA||0))}}
  const o={dx:0,dy:0,rot:0,sx:1,sy:1,red:a.redT>0,face:st.face},c=Math.cos(st.face||0);
  /* jumping a water border: up and over, stretched going up, gathered at the top, squashed on landing */
  {const k=jumpOf(a);if(k>=0){o.dy-=jumpLift(k)*RIM.h*1.5;if(!reduced&&!dashing){const s=Math.cos(k*Math.PI*2);o.sy=1+.1*s;o.sx=1-.07*s;o.rot=(Math.abs(Math.cos(st.moveA||0))>.3?Math.sign(Math.cos(st.moveA||0)):0)*.14*Math.sin(k*Math.PI)}return o}}
  if(reduced)return o;
  if(st.anim==='walk'||st.anim==='run'){const run=st.anim==='run',ph=(st.walk||0)/4*TAU,mc=Math.cos(st.moveA||0);o.dy=-Math.abs(Math.sin(ph))*(run?1.8:1);o.rot=(Math.abs(mc)>.3?Math.sign(mc):0)*(run?.1:.035);
    /* chibi squash as each foot lands, stretch at the top of the step */
    const plant=1-Math.abs(Math.sin(ph));o.sy=1-plant*(run?.06:.035);o.sx=1+plant*(run?.04:.025)}
  else if(st.anim==='idle'){/* slow breathing: a 2.6 s cycle, the big head rising a little on each breath */const b=Math.sin(G.t*2.4+(a.ph||0)+(a.x||0)*.01);o.sy=1+b*.025;o.sx=1-b*.012}
  else if(st.anim==='attack'){const q=clamp(st.q||0,0,1),l=Math.sin(q*Math.PI);
    if(st.kind==='shoot'){const kick=Math.max(0,1-q*4);o.dx=-c*3*kick;o.rot=-.05*kick*(c<0?-1:1)}
    else if(st.kind==='spell'){o.dy=-1.5*l;o.sy=1+.04*l;o.sx=1-.02*l}
    else{o.dx=c*3.5*l;o.dy=Math.sin(st.face||0)*1.5*l;o.sx=1+.07*l;o.sy=1-.05*l}}
  else if(st.anim==='hit'){o.dx=-c*2.5;o.rot=-.07*(c<0?-1:1)}
  else if(st.anim==='dodge'){const k=clamp(1-a.dashT/DASH_T,0,1);if(k<.18){o.sx=1.12;o.sy=.84}}
  if(m.land>0){const k=m.land/LAND_T;o.sx*=1+.15*k;o.sy*=1-.15*k}
  if(a.dive&&!reduced&&Math.random()<.5)G.fx.push({k:'p',x:a.x+rnd(-10,10),y:a.y-20-diveLift(a),vx:rnd(-30,30),vy:40,t:.3,m:.3,c:'#9fe8ff',s:rnd(2,3.5)});
  return o}
/* Singularity: a swirling black disk with a purple rim that grows as it pulls */
function drawSing(S){const R=60+20*Math.sin(G.t*6),sp=reduced?0:G.t*5;ctx.save();ctx.translate(S.x,S.y);ctx.globalCompositeOperation='lighter';const g=ctx.createRadialGradient(0,0,4,0,0,R*2.4);g.addColorStop(0,'rgba(200,150,255,.0)');g.addColorStop(.35,'rgba(170,110,255,.45)');g.addColorStop(1,'rgba(120,60,220,0)');ctx.fillStyle=g;ctx.beginPath();ctx.ellipse(0,0,R*2.4,R*1.5,0,0,TAU);ctx.fill();ctx.globalCompositeOperation='source-over';ctx.fillStyle='#08040e';ctx.beginPath();ctx.ellipse(0,0,R*.55,R*.35,0,0,TAU);ctx.fill();ctx.strokeStyle='rgba(200,160,255,.85)';ctx.lineWidth=2;for(let i=0;i<4;i++){ctx.beginPath();ctx.ellipse(0,0,R*(.7+i*.35),R*(.42+i*.21),0,sp+i,sp+i+2.2);ctx.stroke()}ctx.restore()}
/* ---------- Charge and beam ----------
   Charging: a ball of the character's colour grows and pulses at the hands while sparks gather into it; a ring
   turns once it is strong enough to fire. Beam: a start ball, a glowing body that reaches out, and an end cap. */
/* Unique quick attack: the charge glows blue, then green (3 s), then red (6 s) */
const TIER_COL=['','111,180,255','111,220,138','255,90,74','255,208,64'];// the last: gold (p.gAura)
/* The aura in the flat views, as in 3D (vxAuraRing): a low ring of fire on the ground round the feet, only while you strike, charge or cast, and all the time (green,
   beating) while somebody is berserk, in their colour (BERSERK). It is drawn before the body, which stands in it: nothing of it lies over the body or higher than the ankles.
   drawFeet: k its size, o how strongly it burns; the tongues at the back first */
const AURA2D=new WeakMap();
function drawFeet(p,k,o,col,core){const ctx=vxGround(),R=24*k,q=.42,n=reduced?14:20,t=reduced?0:G.t,L=R*1.7;ctx.save();ctx.translate(p.x,p.y+1);ctx.save();ctx.scale(1,q);const g=ctx.createRadialGradient(0,0,2,0,0,L);g.addColorStop(0,'rgba('+col+','+(.36*Math.min(1,o)).toFixed(2)+')');g.addColorStop(1,'rgba('+col+',0)');ctx.fillStyle=g;ctx.beginPath();ctx.arc(0,0,L,0,TAU);ctx.fill();ctx.restore();
  for(let j=0;j<n;j++){const a=-Math.PI/2+(j%2?-1:1)*Math.ceil(j/2)*TAU/n,r=vxFr(j*.618+.1),b=Math.sin(Math.PI*Math.pow((t*(1.1+.5*r)+r*7)%1,.6)),x=Math.cos(a)*R,y=Math.sin(a)*R*q,h=((4+6*vxFr(j*.377))*(.35+.65*b)*o+1)*k,w=3.6*k*(.55+.45*b)*Math.min(1,o*1.6),s=Math.sin(t*7+j*2.4)*1.6*k;
    for(const [f,c]of[[1,'rgba('+col+',.8)'],[.52,'rgba('+(core||'255,255,255')+',.72)']]){ctx.fillStyle=c;ctx.beginPath();ctx.moveTo(x-w*f,y);ctx.quadraticCurveTo(x-w*f*.8+s*.3,y-h*f*.5,x+s*f,y-h*f);ctx.quadraticCurveTo(x+w*f*.8+s*.3,y-h*f*.5,x+w*f,y);ctx.quadraticCurveTo(x,y+w*f*.7,x-w*f,y);ctx.fill()}}
  ctx.restore()}
/* The real fire's aura in Pixel 3D, as in 3D (vxAura): to the knee, and round the whole body during an ultimate. It takes the ring's place, stands behind the body and goes where the body goes (up a tower, in a jump).
   o: how strongly it burns, which here is how high it stands; its colour is the nearest of the eight films. False: draw the ring */
const AURA_KIND={inferno:[255,120,30],frost:[130,220,255],venom:[110,240,70],arcane:[165,90,255],blossom:[255,110,190],spirit:[235,240,255],shadow:[40,20,60],tide:[50,120,255]},AURA_NO=new Map(),AURA_R=new WeakMap();
function auraKind(col){let k=AURA_NO.get(col);if(k)return k;const c=String(col).split(',').map(Number),tone=q=>{const m=Math.max(...q,1);return q.map(v=>v/m*255)},dark=Math.max(...c)<48,a=tone(c);let best=1e9;for(const n in AURA_KIND){if((n==='shadow')!==dark)continue;const b=tone(AURA_KIND[n]),d=Math.hypot(a[0]-b[0],a[1]-b[1],a[2]-b[2]);if(d<best){best=d;k=n}}AURA_NO.set(col,k);return k}
function realAura(p,o,col,all){const kind=p.char==='Pyromancer'&&p.bzk?'ember':auraKind(col);if(!realPic('aura',kind))return false;const now=performance.now()/1000;let a=AURA_R.get(p);if(!a)AURA_R.set(p,a={all:0,at:now});const d=Math.min(.1,Math.max(0,now-a.at))*5;a.at=now;a.all+=clamp((all?1:0)-a.all,-d,d);
  const h=(34+58*a.all)*Math.min(1.25,.35+.75*o)*(abilSize(p)||1);let x=p.x,y=p.y+3;if(W3.d3&&!W3.baking){const q=W3.baseInv.multiply(ctx.getTransform()).transformPoint(new DOMPoint(x,y));x=q.x;y=q.y}
  /* on the ground's picture in Pixel 3D, which is under every body and can be see-through; two flames, one at either side, as the body hides the middle */const off=(15+5*a.all)*(abilSize(p)||1),n=(p.id||1)*.7,g=W3.d3&&W3.uctx||ctx,w={w:2.3-.8*a.all};return drawReal(g,x-off,y,h,'aura',kind,n,w)&&drawReal(g,x+off,y,h*.94,'aura',kind,n+1.3,w)}
function drawAura(p){const t=p.gAura?4:p.chg>=1?p.chgTier||0:0,k=p.chg||0,now=performance.now()/1000;let a=AURA2D.get(p);if(!a){a={on:0,at:now,ab:0,abT:-9,atk:0,rip:-9};AURA2D.set(p,a)}const dt=Math.min(.1,Math.max(0,now-a.at)),at=p.atkT||0;a.at=now;if(at>a.atk+.01)a.rip=G.t;a.atk=at;if(p.abil&&!a.ab)a.abT=G.t;a.ab=!!p.abil;
  const up=!(p.deadT>0),bz=p.bzk&&up;a.on=clamp(a.on+((auraBusy(p,k)||G.t-a.abT<.9)&&up?dt*9:-dt*2.4),0,1);const own=bz?(bzOf(p)||BERSERK.who.Ranger).hue.feet:spellCol(p.char,'orb'),q=Math.max(k,t/4),u=(G.t-a.rip)/.32;
  if(p.ult&&up&&flatReal()&&realAura(p,1,String(p.ult.col||own),true)){}else if(bz&&flatReal()&&realAura(p,.8+.4*vxBeatOf(p),own)){}else if(!bz&&a.on>.02&&flatReal()&&realAura(p,a.on*(.75+.4*q),t?TIER_COL[t]:own)){}
  else if(bz){const b=vxBeatOf(p);drawFeet(p,1.12+.16*b,.8+.45*b,own,p.char==='Ranger'?0:bzOf(p)&&bzOf(p).hue.dark)}else if(a.on>.02)drawFeet(p,1+.2*q,a.on*(.75+.4*q),t?TIER_COL[t]:own);
  if(u>=0&&u<1){const ctx=vxGround(),R=26+u*28;ctx.save();ctx.strokeStyle='rgba('+own+','+(.8*(1-u)).toFixed(2)+')';ctx.lineWidth=3*(1-u)+.5;ctx.beginPath();ctx.ellipse(p.x,p.y+1,R,R*.42,0,0,TAU);ctx.stroke();ctx.restore()}}
/* Chronomancer: the time-stop fan, the Time Field, the rewind after-images, frozen foes and the time buff on players */
function drawTimeFx(){ctx.save();const VXS=vxOn();
  for(const f of G.fx){const q=1-f.t/f.m,al=clamp(1-q,0,1);if(VXS&&vxSigFx(f,q,al))continue;
    if(f.k==='timefan'){const col=TIER_COL[f.tier||1];ctx.fillStyle='rgba('+col+','+(.35*al).toFixed(2)+')';ctx.beginPath();ctx.moveTo(f.x,f.y-20);ctx.arc(f.x,f.y-20,f.r*(.6+.4*q),f.a-f.arc,f.a+f.arc);ctx.closePath();ctx.fill();ctx.strokeStyle='rgba(220,250,255,'+al.toFixed(2)+')';ctx.lineWidth=2;for(let i=0;i<=6;i++){const a=f.a-f.arc+i*f.arc/3;ctx.beginPath();ctx.moveTo(f.x+Math.cos(a)*f.r*.8,f.y-20+Math.sin(a)*f.r*.8);ctx.lineTo(f.x+Math.cos(a)*f.r,f.y-20+Math.sin(a)*f.r);ctx.stroke()}}
    else if(f.k==='timefield'){const R=f.r*Math.min(1,q*2.5);ctx.strokeStyle='rgba(112,221,255,'+al.toFixed(2)+')';ctx.lineWidth=4;ctx.beginPath();ctx.ellipse(f.x,f.y,R,R*.62,0,0,TAU);ctx.stroke();ctx.fillStyle='rgba(112,221,255,'+(.15*al).toFixed(2)+')';ctx.fill();
      ctx.lineWidth=2;for(let i=0;i<12;i++){const a=i/12*TAU;ctx.beginPath();ctx.moveTo(f.x+Math.cos(a)*R*.88,f.y+Math.sin(a)*R*.55);ctx.lineTo(f.x+Math.cos(a)*R,f.y+Math.sin(a)*R*.62);ctx.stroke()}
      const hand=-Math.PI/2+q*TAU;ctx.beginPath();ctx.moveTo(f.x,f.y);ctx.lineTo(f.x+Math.cos(hand)*R*.7,f.y+Math.sin(hand)*R*.43);ctx.stroke()}
    else if(f.k==='rewind'){for(let i=0;i<4;i++){const u=i/3,x=f.x0+(f.x1-f.x0)*u,y=f.y0+(f.y1-f.y0)*u;ctx.fillStyle='rgba(112,221,255,'+(al*(1-u*.6)*.6).toFixed(2)+')';ctx.beginPath();ctx.ellipse(x,y-22,10,22,0,0,TAU);ctx.fill()}
      ctx.strokeStyle='rgba(220,250,255,'+al.toFixed(2)+')';ctx.lineWidth=2;ctx.setLineDash([5,5]);ctx.beginPath();ctx.moveTo(f.x0,f.y0-22);ctx.lineTo(f.x1,f.y1-22);ctx.stroke();ctx.setLineDash([])}}
  for(const e of G.enemies){if(e.pl||!(e.frozenT>0)||!e.tsBy||e.dead||vxOn())continue;const y=e.y-(e.ah||60)-18;ctx.fillStyle='rgba(112,221,255,.18)';ctx.beginPath();ctx.ellipse(e.x,e.y-(e.ah||50)*.45,(e.r||14)+10,(e.ah||50)*.55,0,0,TAU);ctx.fill();
    ctx.fillStyle='#0d1a24';ctx.beginPath();ctx.arc(e.x,y,8,0,TAU);ctx.fill();ctx.strokeStyle='#9ff0ff';ctx.lineWidth=2;ctx.stroke();ctx.beginPath();ctx.moveTo(e.x,y);ctx.lineTo(e.x,y-5);ctx.moveTo(e.x,y);ctx.lineTo(e.x+4,y);ctx.stroke();
    ctx.font='700 11px "Barlow","Helvetica Neue",Arial,sans-serif';ctx.textAlign='center';ctx.fillStyle='#9ff0ff';ctx.fillText(Math.ceil(e.frozenT)+'s',e.x,y-12)}
  for(const q of G.players){if(!(q.timeBuffT>0)||q.deadT>0)continue;const a=G.t*4;ctx.strokeStyle='rgba(112,221,255,.7)';ctx.lineWidth=2;ctx.beginPath();ctx.ellipse(q.x,q.y+2,22,8,0,a,a+4);ctx.stroke()}
  ctx.restore()}
/* ---------- Signature kits on screen ----------
   Fire Truck: a red chibi fire truck with a ladder, siren and hose reel; the Firefighter sits in the cab. Boosting
   lights the exhaust. Vampire Form: the Shadow Monarch darkens, hovers and spreads bat wings. Void kits: void areas,
   small void pops, the Void Field with its strikes, trapped and scared enemies. */
const tagLift=p=>(treeOn(p)?84:riding(p)?26:batForm(p)?34:wolfForm(p)?16:p.rw>0?RIDE_UP.d2:0)+(p.dive?diveLift(p):0)+jumpLift(jumpOf(p))*RIM.h*1.5,rideAng=p=>p.moving&&p.moveA!==undefined?p.moveA:p.face,batLift=p=>18+Math.sin(G.t*6)*3;
/* Falcon Dive: he hops up between two dives, the same in every view. RIDE_UP: how high the Beastmaster sits on his wolf, in the flat views and in blocks */
const RIDE_UP={d2:17,vx:20},diveLift=p=>Math.sin((1-clamp(p.dive.t/ABILITY_FX.dive.gap,0,1))*Math.PI)*36;
function truckWheel(x,y,t){ctx.fillStyle='#16161c';ctx.beginPath();ctx.arc(x,y,8,0,TAU);ctx.fill();ctx.fillStyle='#8a8f9a';ctx.beginPath();ctx.arc(x,y,3.5,0,TAU);ctx.fill();
  ctx.strokeStyle='#4a4e58';ctx.lineWidth=1.5;for(let i=0;i<3;i++){const a=t*14+i*2.09;ctx.beginPath();ctx.moveTo(x+Math.cos(a)*3,y+Math.sin(a)*3);ctx.lineTo(x+Math.cos(a)*7,y+Math.sin(a)*7);ctx.stroke()}}
/* Fire truck seen head-on (driving toward you) or from behind (driving away). The driver sits in the cab between the layers. */
function drawTruckVert(p,front,back){const t=G.t,bob=(p.moving?Math.abs(Math.sin(t*18))*1.5:0)+jumpLift(jumpOf(p))*RIM.h,R=(c,x,y,w,h)=>{ctx.fillStyle=c;ctx.fillRect(x,y,w,h)},on=Math.floor(t*6)%2;
  ctx.save();if(!front){const c=shadowTo||ctx;c.fillStyle='rgba(10,14,20,.38)';c.beginPath();c.ellipse(p.x,p.y+3,32,12,0,0,TAU);c.fill()}
  ctx.translate(p.x,p.y-bob);
  const siren=y=>{R('#2a2a30',-9,y,18,4);R(on?'#ff3030':'#4a1010',-8,y-4,7,4);R(on?'#2a2a60':'#3070ff',1,y-4,7,4);
    if(!reduced){ctx.save();ctx.globalCompositeOperation='lighter';const g=ctx.createRadialGradient(on?-4:4,y-2,1,on?-4:4,y-2,24);g.addColorStop(0,on?'rgba(255,60,60,.45)':'rgba(60,120,255,.45)');g.addColorStop(1,'rgba(0,0,0,0)');ctx.fillStyle=g;ctx.fillRect(-28,y-26,56,48);ctx.restore()}};
  const wheels=()=>{R('#16161c',-28,-12,7,13);R('#16161c',21,-12,7,13);R('#4a4e58',-27,-9,5,3);R('#4a4e58',22,-9,5,3)};
  if(!back){ // head-on: the long body and ladder behind, the cab face in front
    if(!front){R('#3a0a0c',-22,-52,44,22);R('#a81c20',-20,-50,40,18);R('#8a8f9a',-18,-54,36,3);for(let i=0;i<5;i++)R('#c8ccd4',-16+i*8,-56,2,6);siren(-50)}
    else{wheels();R('#3a0a0c',-26,-32,52,28);R('#d8282a',-24,-30,48,24);R('#2a2a30',-20,-46,40,2);R('#2a2a30',-20,-46,2,16);R('#2a2a30',18,-46,2,16);R('rgba(159,216,255,.28)',-18,-44,36,14);R('rgba(232,246,255,.6)',-14,-42,6,2);
      R('#c8ccd4',-12,-24,24,10);for(let i=0;i<4;i++)R('#8a8f9a',-11,-23+i*2.5,22,1);R('#fff2a0',-23,-22,7,6);R('#fff2a0',16,-22,7,6);R('#f2ecd8',-24,-12,48,3);R('#c8ccd4',-26,-8,52,5);R('#f0c23c',-4,-30,8,3)}}
  else{ // from behind: the cab ahead, the rear of the body nearest you with its doors, ladder ends and tail lights
    if(!front){R('#3a0a0c',-22,-56,44,20);R('#d8282a',-20,-54,40,16);R('#2a2a30',-18,-52,36,8);siren(-58)}
    else{wheels();R('#3a0a0c',-26,-40,52,36);R('#d8282a',-24,-38,48,32);R('#a81c20',-1,-38,2,28);R('#f2ecd8',-24,-26,48,3);R('#f0c23c',-24,-22,48,2);
      R('#8a8f9a',-18,-44,4,6);R('#8a8f9a',14,-44,4,6);R('#c8ccd4',-18,-44,36,2);R('#ff3a2a',-23,-14,6,5);R('#ff3a2a',17,-14,6,5);
      ctx.fillStyle='#2a2a30';ctx.beginPath();ctx.arc(0,-30,6,0,TAU);ctx.fill();ctx.strokeStyle='#e8d84a';ctx.lineWidth=2;ctx.beginPath();ctx.arc(0,-30,4,0,TAU);ctx.stroke();R('#c8ccd4',-26,-8,52,5)}}
  if(p.boost&&!reduced&&front){ctx.save();ctx.globalCompositeOperation='lighter';for(let i=0;i<6;i++){const q=(t*6+i/6)%1,x=(i%2?-16:16)+Math.sin(i*2.3+t*20)*3,y=back?-4+q*22:-56-q*20,s=(1-q)*8+3;ctx.fillStyle='rgba('+(q<.4?'255,240,170':'255,120,40')+','+(1-q).toFixed(2)+')';ctx.fillRect(x-s/2,y-s/2,s,s)}ctx.restore()}
  ctx.restore()}
function drawTruck(p,front){const a=rideAng(p),dv=dirOf(a);if(dv!==2)return drawTruckVert(p,front,dv===1);const fl=Math.cos(a)<0?-1:1,t=G.t,bob=(p.moving?Math.abs(Math.sin(t*18))*1.5:0)+jumpLift(jumpOf(p))*RIM.h,R=(c,x,y,w,h)=>{ctx.fillStyle=c;ctx.fillRect(x,y,w,h)},spin=p.moving?t:0;
  ctx.save();
  if(!front){const c=shadowTo||ctx;c.fillStyle='rgba(10,14,20,.38)';c.beginPath();c.ellipse(p.x,p.y+3,48,12,0,0,TAU);c.fill()}
  ctx.translate(p.x,p.y-bob);ctx.scale(fl,1);
  if(!front){
    if(p.boost&&!reduced){ctx.save();ctx.globalCompositeOperation='lighter';for(let i=0;i<7;i++){const q=(t*6+i/7)%1,x=-46-q*34,y=-12+Math.sin(i*2.3+t*20)*4,s=(1-q)*10+3;ctx.fillStyle='rgba('+(q<.4?'255,240,170':'255,120,40')+','+(1-q).toFixed(2)+')';ctx.fillRect(x-s/2,y-s/2,s,s)}
      ctx.strokeStyle='rgba(255,220,160,.55)';ctx.lineWidth=2;for(let i=0;i<3;i++){const y=-30+i*10,o=(t*90+i*23)%40;ctx.beginPath();ctx.moveTo(-60-o,y);ctx.lineTo(-84-o,y);ctx.stroke()}ctx.restore()}
    R('#3a0a0c',-44,-38,58,32);R('#d8282a',-42,-36,54,28);R('#a81c20',-42,-12,54,4);R('#f2ecd8',-42,-26,54,3);R('#f0c23c',-42,-22,54,2);
    R('#8a8f9a',-40,-46,50,3);R('#8a8f9a',-40,-41,50,2);for(let i=0;i<7;i++)R('#c8ccd4',-39+i*8,-46,2,7);
    ctx.fillStyle='#2a2a30';ctx.beginPath();ctx.arc(-22,-24,7,0,TAU);ctx.fill();ctx.strokeStyle='#e8d84a';ctx.lineWidth=2;ctx.beginPath();ctx.arc(-22,-24,5,0,TAU);ctx.stroke();
    R('#3a2a20',4,-40,6,18);truckWheel(-28,-5,spin)}
  else{
    R('#3a0a0c',8,-30,42,26);R('#d8282a',10,-28,38,22);R('#f2ecd8',10,-18,38,3);R('#f0c23c',10,-14,38,2);R('#a81c20',10,-8,38,4);
    R('#2a2a30',36,-48,4,20);R('#9fd8ff',38,-46,8,14);R('#e8f6ff',40,-44,2,6);R('#2a2a30',36,-48,12,3);
    R('#c8ccd4',46,-12,8,7);R('#fff2a0',46,-26,5,6);if(!reduced){ctx.save();ctx.globalCompositeOperation='lighter';ctx.fillStyle='rgba(255,240,170,.18)';ctx.beginPath();ctx.moveTo(51,-23);ctx.lineTo(96,-40);ctx.lineTo(96,-6);ctx.closePath();ctx.fill();ctx.restore()}
    const on=Math.floor(t*6)%2;R('#2a2a30',14,-34,16,4);R(on?'#ff3030':'#4a1010',15,-38,7,4);R(on?'#2a2a60':'#3070ff',22,-38,7,4);
    if(!reduced){ctx.save();ctx.globalCompositeOperation='lighter';const g=ctx.createRadialGradient(on?18:26,-36,1,on?18:26,-36,26);g.addColorStop(0,on?'rgba(255,60,60,.45)':'rgba(60,120,255,.45)');g.addColorStop(1,'rgba(0,0,0,0)');ctx.fillStyle=g;ctx.fillRect(-10,-62,56,52);ctx.restore()}
    truckWheel(32,-5,spin)}
  ctx.restore()}
function wingPair(p,y,flap,k){for(const sd of [-1,1]){ctx.save();ctx.translate(p.x+sd*6,y);ctx.scale(sd*k,k);ctx.rotate(-.25*flap);
    ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(16,-20-8*flap);ctx.lineTo(44,-30-14*flap);ctx.lineTo(64,-8-10*flap);ctx.lineTo(54,8);ctx.lineTo(46,2);ctx.lineTo(38,16);ctx.lineTo(28,8);ctx.lineTo(18,20);ctx.lineTo(10,10);ctx.closePath();
    ctx.fillStyle='#2a0610';ctx.fill();ctx.strokeStyle='#0c0205';ctx.lineWidth=2;ctx.stroke();ctx.strokeStyle='#8a1428';ctx.lineWidth=1.5;
    for(const [x,yy] of [[44,-30-14*flap],[64,-8-10*flap],[38,16],[18,20]]){ctx.beginPath();ctx.moveTo(4,-2);ctx.lineTo(x,yy);ctx.stroke()}ctx.restore()}}
function drawWings(p,front){const t=G.t,flap=reduced?0:Math.sin(t*12),y=p.y-batLift(p)-36,dv=dirOf(p.face),back=dv===1;ctx.save();
  /* Seen from behind the wings spread over his back, so they are drawn in front of him; from the front they sit behind */
  if(back&&front){wingPair(p,y,flap,1.15);ctx.restore();return}
  if(!front){const c=shadowTo||ctx;c.fillStyle='rgba(10,14,20,.3)';c.beginPath();c.ellipse(p.x,p.y+3,22,7,0,0,TAU);c.fill();
    const g=ctx.createRadialGradient(p.x,y+10,4,p.x,y+10,80);g.addColorStop(0,'rgba(160,10,40,.4)');g.addColorStop(1,'rgba(40,0,10,0)');ctx.fillStyle=g;ctx.beginPath();ctx.ellipse(p.x,y+14,70,62,0,0,TAU);ctx.fill();
    if(!back)wingPair(p,y,flap,dv===2?.8:1);
}
  else if(!reduced){for(let i=0;i<5;i++){const q=(t*.9+i/5)%1;ctx.fillStyle='rgba(220,30,60,'+(.7*(1-q)).toFixed(2)+')';ctx.fillRect(p.x+Math.sin(i*2.1+t*2)*18,y+20+q*50,2,4)}
    if(dv===0){ctx.fillStyle='rgba(255,60,80,.9)';ctx.fillRect(p.x-5,y-8,3,2);ctx.fillRect(p.x+3,y-8,3,2)}else if(dv===2){ctx.fillStyle='rgba(255,60,80,.9)';ctx.fillRect(p.x+(Math.cos(p.face)<0?-6:4),y-8,3,2)}}
  ctx.restore()}
/* Wolf Form: the Detective as an upright werewolf in his police cap, navy trench coat, grey vest and red tie.
   He strides fast on two legs; the stride speeds up with his speed. */
/* Front (toward you) and back (away) views of the werewolf: a symmetric stride, the coat open over vest and tie in front,
   the coat's back vent and a swaying tail behind */
function drawWolfVert(p,back){const t=G.t,mv=p.moving?1:0,st=Math.sin(t*(mv?18:3)),R=(c,x,y,w,h)=>{ctx.fillStyle=c;ctx.fillRect(x,y,w,h)};
  const NAVY='#26304a',NAVYD='#18203a',NAVYL='#34405e',FUR='#4a3020',FURL='#8a6a4a',FURD='#2a1a10';
  ctx.save();const c=shadowTo||ctx;c.fillStyle='rgba(10,14,20,.36)';c.beginPath();c.ellipse(p.x,p.y+3,18,6,0,0,TAU);c.fill();
  ctx.translate(p.x,p.y-(mv?Math.abs(st)*2.5:Math.abs(Math.sin(t*2)))-jumpLift(jumpOf(p))*RIM.h*1.5);
  const lift=k=>mv?Math.max(0,k*st)*4:0;
  R('#2a3550',-8,-22-lift(1),7,18);R('#3a2414',-9,-5-lift(1),9,5);R('#2a3550',1,-22-lift(-1),7,18);R('#3a2414',0,-5-lift(-1),9,5);
  if(back){ctx.save();ctx.translate(0,-18);ctx.rotate(Math.sin(t*(mv?10:3))*.35);R(FURD,-3,0,6,14);R(FUR,-2,0,4,12);ctx.restore()}
  const sw=mv?st*3:0;R(back?NAVY:NAVYD,-17,-48+sw,6,18);R(FUR,-17,-31+sw,6,5);R(back?NAVY:NAVYD,11,-48-sw,6,18);R(FUR,11,-31-sw,6,5);
  if(!back){R('#e8e0c8',-17,-27+sw,1,3);R('#e8e0c8',-14,-27+sw,1,3);R('#e8e0c8',13,-27-sw,1,3);R('#e8e0c8',16,-27-sw,1,3)}
  ctx.fillStyle=NAVY;ctx.beginPath();ctx.moveTo(-11,-50);ctx.lineTo(11,-50);ctx.lineTo(14,-14);ctx.lineTo(-14,-14);ctx.closePath();ctx.fill();R(NAVYD,-14,-16,28,3);
  if(back){R(NAVYD,-1,-34,2,20);R(NAVYL,-11,-50,22,3)}
  else{R('#9a9a88',-5,-48,10,22);R('#f2ecd8',-2,-48,4,9);R('#b02020',-1,-46,2,13);R('#801010',-2,-35,4,3);R('#d8b040',-10,-44,4,5);R(NAVYL,-11,-50,4,34);R(NAVYL,7,-50,4,34)}
  R('#c8a060',-11,-52,22,3);
  R(FURD,-10,-70,20,19);R(FUR,-9,-69,18,17);R(FUR,-10,-77,5,9);R(FUR,5,-77,5,9);
  if(back){R(FURD,-9,-62,18,3);R(FURD,-8,-74,3,5);R(FURD,6,-74,3,5);R(NAVYD,-11,-74,22,4);R(NAVY,-10,-79,20,6)}
  else{R(FURD,-8,-74,3,6);R(FURD,6,-74,3,6);R(FURL,-5,-59,10,8);R(FURD,-2,-60,4,3);R('#f2ecd8',-4,-53,8,2);R('#801818',-4,-51,8,2);R('#f2ecd8',-3,-50,2,2);R('#f2ecd8',1,-50,2,2);
    const glow=.65+.35*Math.sin(t*6);R('rgba(255,200,60,'+glow.toFixed(2)+')',-7,-64,4,3);R('rgba(255,200,60,'+glow.toFixed(2)+')',3,-64,4,3);R('#000',-6,-64,1,3);R('#000',5,-64,1,3);
    R(NAVYD,-11,-74,22,4);R(NAVY,-10,-79,20,6);R('#111',-10,-71,20,2);R('#d8b040',-2,-78,4,3)}
  ctx.restore()}
function drawWolf(p){const a=p.moving&&p.moveA!==undefined?p.moveA:p.face,dv=dirOf(a);if(dv!==2)return drawWolfVert(p,dv===1);const fl=Math.cos(a)<0?-1:1,t=G.t,mv=p.moving?1:0,ph=t*(mv?18:3),st=Math.sin(ph),R=(c,x,y,w,h)=>{ctx.fillStyle=c;ctx.fillRect(x,y,w,h)};
  const NAVY='#26304a',NAVYD='#18203a',NAVYL='#34405e',FUR='#4a3020',FURL='#8a6a4a',FURD='#2a1a10';
  ctx.save();const c=shadowTo||ctx;c.fillStyle='rgba(10,14,20,.36)';c.beginPath();c.ellipse(p.x,p.y+3,20,6,0,0,TAU);c.fill();
  ctx.translate(p.x,p.y-(mv?Math.abs(st)*2.5:Math.abs(Math.sin(t*2))*1)-jumpLift(jumpOf(p))*RIM.h*1.5);ctx.scale(fl,1);if(mv)ctx.rotate(.08);
  // legs: navy trousers and brown boots, a long stride
  const leg=(sw,dark)=>{ctx.save();ctx.translate(0,-22);ctx.rotate(sw);R(dark?NAVYD:'#2a3550',-4,0,8,18);R('#3a2414',-5,16,11,6);R('#1a0e06',-5,21,11,2);ctx.restore()};
  leg(-st*.55*mv,true);leg(st*.55*mv,false);
  // back arm swings opposite the front leg
  const arm=(sw,dark)=>{ctx.save();ctx.translate(0,-46);ctx.rotate(sw);R(dark?NAVYD:NAVY,-4,0,8,18);R(FUR,-4,17,8,6);R('#e8e0c8',4,20,2,3);R('#e8e0c8',1,22,2,3);ctx.restore()};
  arm(st*.7*mv-.1,true);
  // trench coat: long, flaring at the hem, open over the vest, shirt and red tie
  ctx.fillStyle=NAVY;ctx.beginPath();ctx.moveTo(-10,-50);ctx.lineTo(10,-50);ctx.lineTo(14+st*mv*2,-14);ctx.lineTo(-15-st*mv*2,-14);ctx.closePath();ctx.fill();
  R(NAVYD,-15-st*mv*2,-16,30,3);R(NAVYL,-10,-50,3,34);
  R('#9a9a88',-1,-48,9,20);R('#f2ecd8',2,-48,4,8);R('#b02020',3,-46,2,12);R('#801010',2,-36,4,3);
  R('#d8b040',-8,-44,5,6);R('#806020',-7,-43,3,4);
  R('#c8a060',-11,-51,22,3);
  // front arm
  arm(-st*.7*mv+.15,false);
  // head: brown wolf head, light muzzle, open jaw with teeth, glowing eye, pointed ears under a police cap
  R(FURD,-9,-68,18,18);R(FUR,-8,-67,16,16);R(FURL,6,-60,11,7);R(FURD,15,-61,3,3);R('#f2ecd8',8,-54,7,2);R('#801818',8,-52,7,2);R('#f2ecd8',9,-51,2,2);R('#f2ecd8',13,-51,2,2);
  R(FURL,-6,-55,8,4);const glow=.65+.35*Math.sin(t*6);R('rgba(255,200,60,'+glow.toFixed(2)+')',3,-63,4,3);R('#000',5,-63,1,3);
  R(FUR,-9,-75,5,9);R(FUR,0,-76,5,9);R(FURD,-8,-73,3,6);
  R(NAVYD,-11,-73,22,4);R(NAVY,-10,-78,20,6);R('#111',4,-70,12,2);R('#d8b040',-2,-77,4,3);
  ctx.restore()}
function drawSigFx(){ctx.save();const VXS=vxOn();
  for(const f of G.fx){const q=1-f.t/f.m,al=clamp(1-q,0,1);if(VXS&&vxSigFx(f,q,al))continue;if(ksFx(f,q,al)||drawLootFx(f,q,al))continue;
    if(f.k==='voidarea'){const R=f.r*Math.min(1,.4+q*2),col=f.c?f.c:f.tier>=3?'255,90,140':f.tier===2?'200,120,255':'150,110,255';const g=ctx.createRadialGradient(f.x,f.y,2,f.x,f.y,R);g.addColorStop(0,'rgba(6,0,14,'+(.85*al).toFixed(2)+')');g.addColorStop(.75,'rgba(40,10,70,'+(.6*al).toFixed(2)+')');g.addColorStop(1,'rgba('+col+',0)');
      ctx.fillStyle=g;ctx.beginPath();ctx.ellipse(f.x,f.y,R,R*.6,0,0,TAU);ctx.fill();ctx.strokeStyle='rgba('+col+','+al.toFixed(2)+')';ctx.lineWidth=3;ctx.beginPath();ctx.ellipse(f.x,f.y,R,R*.6,0,0,TAU);ctx.stroke();
      for(let i=0;i<10;i++){const a=i/10*TAU+q*4,rr=R*(1-q*.7);ctx.fillStyle='rgba(230,210,255,'+al.toFixed(2)+')';ctx.fillRect(f.x+Math.cos(a)*rr,f.y+Math.sin(a)*rr*.6,2,2)}}
    else if(f.k==='voidpop'){const R=f.r*(.5+q*.6);ctx.strokeStyle='rgba('+(f.c||'180,120,255')+','+al.toFixed(2)+')';ctx.lineWidth=2;ctx.beginPath();ctx.ellipse(f.x,f.y,R,R*.6,0,0,TAU);ctx.stroke();ctx.fillStyle='rgba(20,4,36,'+(.5*al).toFixed(2)+')';ctx.beginPath();ctx.ellipse(f.x,f.y,R*.5,R*.3,0,0,TAU);ctx.fill()}
    else if(f.k==='voidbolt'){const x=f.x0+(f.x1-f.x0)*Math.min(1,q*1.6),y=f.y0+(f.y1-f.y0)*Math.min(1,q*1.6);ctx.strokeStyle='rgba('+(f.c||'170,110,255')+','+(.6*al).toFixed(2)+')';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(f.x0,f.y0);ctx.lineTo(x,y);ctx.stroke();
      ctx.fillStyle='#08020f';ctx.beginPath();ctx.arc(x,y,6,0,TAU);ctx.fill();ctx.strokeStyle='rgba(210,170,255,'+al.toFixed(2)+')';ctx.beginPath();ctx.arc(x,y,6,0,TAU);ctx.stroke()}
    else if(f.k==='voidfield'){const R=f.r*Math.min(1,q*f.m*3),fade=Math.min(1,f.t*2);ctx.fillStyle='rgba('+(f.c?'43,15,102':'8,0,18')+','+((f.c?.6:.45)*fade).toFixed(2)+')';ctx.beginPath();ctx.ellipse(f.x,f.y,R,R*.6,0,0,TAU);ctx.fill();
      ctx.lineWidth=3;for(let i=0;i<3;i++){const a=G.t*(1.2+i*.5)+i*2;ctx.strokeStyle='rgba('+(i?f.c||'150,90,240':'220,180,255')+','+(.8*fade).toFixed(2)+')';ctx.beginPath();ctx.ellipse(f.x,f.y,R*(1-i*.12),R*.6*(1-i*.12),0,a,a+3.6);ctx.stroke()}
      if(!reduced)for(let i=0;i<14;i++){const u=(G.t*.4+i/14)%1,a=i*2.4+G.t*.8,rr=R*(1-u);ctx.fillStyle='rgba(220,200,255,'+(fade*(1-u)).toFixed(2)+')';ctx.fillRect(f.x+Math.cos(a)*rr,f.y+Math.sin(a)*rr*.6,2,2)}}
    else if(f.k==='flamewave'){const R=f.r*(.35+.65*Math.min(1,q*2.2));for(let i=0;i<3;i++){const rr=R*(1-i*.22);ctx.fillStyle='rgba('+fireCol(f,['255,90,30','255,150,50','255,230,140'][i])+','+(al*(.35+i*.15)).toFixed(2)+')';ctx.beginPath();ctx.moveTo(f.x,f.y-20);ctx.arc(f.x,f.y-20,rr,f.a-f.arc,f.a+f.arc);ctx.closePath();ctx.fill()}
      if(!reduced)for(let i=0;i<16;i++){const a=f.a-f.arc+((i*.618)%1)*2*f.arc,rr=R*((i*.37)%1);ctx.fillStyle='rgba('+fireCol(f,'255,240,170')+','+al.toFixed(2)+')';ctx.fillRect(f.x+Math.cos(a)*rr,f.y-20+Math.sin(a)*rr-q*20,3,3)}
      if(flatReal()){const g=Math.min(1,q*5)*(1-q*q);for(let i=0;i<9;i++){const a=f.a+((i+.5)/9*2-1)*f.arc,d=f.r*(.3+.62*Math.min(1,q*2.2))*(i%2?.72:1);if(!drawReal(ctx,f.x+Math.cos(a)*d,f.y+Math.sin(a)*d,50*g+1,'medium',fireKind(f),i*.37))break}}}
    else if(f.k==='flamepillar'&&realPic(f.bl?'medium':'large',fireKind(f))){const g=.4+.6*al,H=165*Math.min(1,q*3)*g;ctx.strokeStyle='rgba('+fireCol(f,'255,140,40')+','+al.toFixed(2)+')';ctx.lineWidth=4;ctx.beginPath();ctx.ellipse(f.x,f.y,f.r*(.6+q*.5),f.r*.36*(1+q*.5),0,0,TAU);ctx.stroke();drawReal(ctx,f.x,f.y,H+1,f.bl?'medium':'large',fireKind(f),0);for(const [i,d] of [[1,-.5],[2,.5],[3,-.22],[4,.25]])drawReal(ctx,f.x+f.r*d,f.y+(i>2?9:3),H*.42+1,'medium',fireKind(f),i*.37)}
    else if(f.k==='flamepillar'){const H=180*Math.min(1,q*3),w=f.r*.55*(1-q*.4);const g=ctx.createLinearGradient(0,f.y-H,0,f.y);g.addColorStop(0,'rgba('+fireCol(f,'255,240,170')+',0)');g.addColorStop(.3,'rgba('+fireCol(f,'255,180,60')+','+(.8*al).toFixed(2)+')');g.addColorStop(1,'rgba('+fireCol(f,'220,50,10')+','+(.9*al).toFixed(2)+')');ctx.fillStyle=g;ctx.fillRect(f.x-w/2,f.y-H,w,H);
      ctx.fillStyle='rgba('+fireCol(f,'255,250,210')+','+(.8*al).toFixed(2)+')';ctx.fillRect(f.x-w/6,f.y-H*.9,w/3,H*.9);ctx.strokeStyle='rgba('+fireCol(f,'255,140,40')+','+al.toFixed(2)+')';ctx.lineWidth=4;ctx.beginPath();ctx.ellipse(f.x,f.y,f.r*(.6+q*.5),f.r*.36*(1+q*.5),0,0,TAU);ctx.stroke()}
    else if(f.k==='meteor'){const u=q,sh=f.r*(.3+.7*u);ctx.fillStyle='rgba(20,6,0,'+(.25+.35*u).toFixed(2)+')';ctx.beginPath();ctx.ellipse(f.x,f.y,sh,sh*.55,0,0,TAU);ctx.fill();ctx.strokeStyle='rgba('+fireCol(f,'255,120,40')+','+(.4+.5*u).toFixed(2)+')';ctx.lineWidth=2;ctx.beginPath();ctx.ellipse(f.x,f.y,f.r,f.r*.55,0,0,TAU);ctx.stroke();
      const mx=f.x-110*(1-u),my=f.y-320*(1-u)-12;if(!drawReal(ctx,mx+3,my+10,120,'medium',fireKind(f),0,{rot:-.35})){ctx.strokeStyle='rgba('+fireCol(f,'255,170,60')+',.7)';ctx.lineWidth=6;ctx.beginPath();ctx.moveTo(mx,my);ctx.lineTo(mx-40,my-110);ctx.stroke()}ctx.fillStyle='#3a1a10';ctx.beginPath();ctx.arc(mx,my,11,0,TAU);ctx.fill();ctx.fillStyle='rgb('+fireCol(f,'255,138,42')+')';ctx.beginPath();ctx.arc(mx+2,my-2,6,0,TAU);ctx.fill()}
    else if(f.k==='meteorhit'){const R=f.r*(.4+q*.8);const g=ctx.createRadialGradient(f.x,f.y-10,2,f.x,f.y-10,R);g.addColorStop(0,'rgba('+fireCol(f,'255,250,210')+','+al.toFixed(2)+')');g.addColorStop(.5,'rgba('+fireCol(f,'255,140,40')+','+(.7*al).toFixed(2)+')');g.addColorStop(1,'rgba('+fireCol(f,'120,20,0')+',0)');ctx.fillStyle=g;ctx.beginPath();ctx.ellipse(f.x,f.y-10,R,R*.7,0,0,TAU);ctx.fill();if(flatReal()){const g=Math.min(1,q*5)*(1-q*q);for(let i=0;i<7;i++){const a=i*2.4,d=f.r*.75*Math.sqrt((i+.4)/7);if(!drawReal(ctx,f.x+Math.cos(a)*d,f.y+Math.sin(a)*d*.55,58*g+1,'medium',fireKind(f),i*.37))break}}}
    else if(f.k==='shieldslam'){const R=f.r*(.4+.6*Math.min(1,q*2.2));ctx.fillStyle='rgba(255,215,110,'+(al*(f.wave?.3:.42)).toFixed(2)+')';ctx.beginPath();ctx.moveTo(f.x,f.y-20);ctx.arc(f.x,f.y-20,R,f.a-f.arc,f.a+f.arc);ctx.closePath();ctx.fill();
      ctx.strokeStyle='rgba(255,245,200,'+al.toFixed(2)+')';ctx.lineWidth=f.wave?5:3;ctx.beginPath();ctx.arc(f.x,f.y-20,R,f.a-f.arc,f.a+f.arc);ctx.stroke()}
    else if(f.k==='judgement'){const R=f.r*Math.min(1,q*2.5);ctx.strokeStyle='rgba(255,230,140,'+al.toFixed(2)+')';ctx.lineWidth=5;ctx.beginPath();ctx.ellipse(f.x,f.y,R,R*.6,0,0,TAU);ctx.stroke();ctx.fillStyle='rgba(255,240,170,'+(.18*al).toFixed(2)+')';ctx.fill();
      for(let i=0;i<8;i++){const a=i/8*TAU,x=f.x+Math.cos(a)*R*.85,y=f.y+Math.sin(a)*R*.5,h=60*al;const g=ctx.createLinearGradient(0,y-h,0,y);g.addColorStop(0,'rgba(255,250,220,0)');g.addColorStop(1,'rgba(255,225,120,'+(.8*al).toFixed(2)+')');ctx.fillStyle=g;ctx.fillRect(x-3,y-h,6,h)}}
    else if(f.k==='anvilslam'){const R=f.r*(.3+.7*Math.min(1,q*2));ctx.strokeStyle='rgba(255,150,50,'+al.toFixed(2)+')';ctx.lineWidth=6;ctx.beginPath();ctx.ellipse(f.x,f.y,R,R*.6,0,0,TAU);ctx.stroke();ctx.strokeStyle='rgba(255,230,160,'+(.7*al).toFixed(2)+')';ctx.lineWidth=2;ctx.beginPath();ctx.ellipse(f.x,f.y,R*.75,R*.45,0,0,TAU);ctx.stroke();
      if(!reduced)for(let i=0;i<12;i++){const a=i/12*TAU+i,rr=R*(.5+q*.6);ctx.fillStyle='rgba(255,200,90,'+al.toFixed(2)+')';ctx.fillRect(f.x+Math.cos(a)*rr,f.y+Math.sin(a)*rr*.6-q*24,3,3)}}
    else if(f.k==='fissure'){const L=f.len*Math.min(1,q*2.5);ctx.save();ctx.translate(f.x,f.y);ctx.rotate(f.a);ctx.fillStyle='rgba(255,120,30,'+(.55*al).toFixed(2)+')';ctx.fillRect(0,-10,L,20);ctx.fillStyle='rgba(255,230,150,'+(.8*al).toFixed(2)+')';for(let x=0;x<L;x+=14)ctx.fillRect(x,-2+Math.sin(x*.3)*5,10,4);ctx.restore()}
    else if(f.k==='anvilfall'){const drop=Math.min(1,q*2.4),ay=f.y-260*(1-drop);ctx.fillStyle='rgba(20,8,0,'+(.3+.4*drop).toFixed(2)+')';ctx.beginPath();ctx.ellipse(f.x,f.y,f.r*drop,f.r*.55*drop,0,0,TAU);ctx.fill();
      if(drop<1||q<.6){ctx.fillStyle='#3a3a44';ctx.fillRect(f.x-34,ay-34,68,18);ctx.fillRect(f.x-18,ay-16,36,10);ctx.fillRect(f.x-28,ay-6,56,10);ctx.fillStyle='#ff9a3a';ctx.fillRect(f.x-34,ay-34,68,3)}
      if(drop>=1){const R=f.r*(.5+(q-.42)*1.2);ctx.strokeStyle='rgba(255,150,50,'+al.toFixed(2)+')';ctx.lineWidth=5;ctx.beginPath();ctx.ellipse(f.x,f.y,R,R*.6,0,0,TAU);ctx.stroke()}}
    else if(f.k==='sparks'){if(!reduced)for(let i=0;i<8;i++){const a=i*.8,rr=10+q*40;ctx.fillStyle='rgba(255,'+(160+i*10)+',60,'+al.toFixed(2)+')';ctx.fillRect(f.x+Math.cos(a)*rr,f.y-24+Math.sin(a)*rr*.6-q*14,3,3)}}
    else if(f.k==='soak'){const col=f.f===1?'255,225,120':'255,150,60';ctx.strokeStyle='rgba('+col+','+al.toFixed(2)+')';ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(f.x0,f.y0-26);ctx.lineTo(f.x1,f.y1-30);ctx.stroke();ctx.fillStyle='rgba('+col+','+(.5*al).toFixed(2)+')';ctx.beginPath();ctx.arc(f.x0,f.y0-26,14*(1+q),0,TAU);ctx.fill()}
    else if(f.k==='tankup'){const R=f.r*Math.min(1,q*2.5),col=f.f===1?'255,225,120':'255,150,60';ctx.strokeStyle='rgba('+col+','+al.toFixed(2)+')';ctx.lineWidth=4;ctx.beginPath();ctx.ellipse(f.x,f.y,R,R*.6,0,0,TAU);ctx.stroke()}
    else if(f.k==='hooksweep'){const R=f.r*(.5+.5*Math.min(1,q*2.4)),a0=f.a-1.3,a1=f.a-1.3+2.6*Math.min(1,q*2.2);ctx.fillStyle='rgba(200,215,255,'+(.22*al).toFixed(2)+')';ctx.beginPath();ctx.moveTo(f.x,f.y-22);ctx.arc(f.x,f.y-22,R,a0,a1);ctx.closePath();ctx.fill();
      ctx.strokeStyle='rgba(235,240,255,'+al.toFixed(2)+')';ctx.lineWidth=2+f.tier;ctx.beginPath();ctx.arc(f.x,f.y-22,R,a0,a1);ctx.stroke();const hx=f.x+Math.cos(a1)*R,hy=f.y-22+Math.sin(a1)*R;ctx.fillStyle='#c8ccd4';ctx.fillRect(hx-4,hy-4,8,8)}
    else if(f.k==='thrust'){ctx.save();ctx.translate(f.x,f.y-24);ctx.rotate(f.a);const L=f.len*Math.min(1,q*3.5),w=7*al+1.5,c=f.c||'255,240,200',g=ctx.createLinearGradient(14,0,L,0);g.addColorStop(0,'rgba('+c+',0)');g.addColorStop(1,'rgba('+c+','+(.75*al).toFixed(2)+')');ctx.fillStyle=g;ctx.beginPath();ctx.moveTo(14,-w*.4);ctx.lineTo(L,-w);ctx.lineTo(L+10,0);ctx.lineTo(L,w);ctx.lineTo(14,w*.4);ctx.closePath();ctx.fill();ctx.fillStyle='rgba(255,255,255,'+al.toFixed(2)+')';ctx.fillRect(L*.45,-1,L*.55,2);ctx.beginPath();ctx.moveTo(L-4,-4);ctx.lineTo(L+12,0);ctx.lineTo(L-4,4);ctx.closePath();ctx.fill();ctx.restore()}
    else if(f.k==='wolfbite'){const u=Math.min(1,q*2.2),gap=14*(1-u)+2,x=f.x,y=f.y-22;ctx.save();ctx.strokeStyle='rgba(225,248,255,'+al.toFixed(2)+')';ctx.lineWidth=3;ctx.lineCap='round';for(const s of[-1,1]){ctx.beginPath();ctx.arc(x,y+s*gap,15,s<0?Math.PI*.15:Math.PI*1.15,s<0?Math.PI*.85:Math.PI*1.85);ctx.stroke();for(let i=0;i<4;i++){const a=(s<0?.3:1.3)*Math.PI+i*.13*Math.PI,tx=x+Math.cos(a)*15,ty=y+s*gap+Math.sin(a)*15;ctx.beginPath();ctx.moveTo(tx,ty);ctx.lineTo(tx,ty-s*5);ctx.stroke()}}ctx.restore()}
    else if(f.k==='wolfcall'){const c='130,210,255',R=16+44*Math.min(1,q*1.6);ctx.save();ctx.strokeStyle='rgba('+c+','+(.8*al).toFixed(2)+')';ctx.lineWidth=3;ctx.beginPath();ctx.ellipse(f.x,f.y,R,R*.45,0,0,TAU);ctx.stroke();ctx.globalCompositeOperation='lighter';
      if(!reduced)for(let i=0;i<22;i++){const v=(i/22+q*1.3)%1,a=i*2.4+q*7,r=26*(1-v*.7);ctx.fillStyle='rgba('+(i%3?c:'235,250,255')+','+(al*(1-v)).toFixed(2)+')';const s=4*(1-v)+1.5;ctx.fillRect(f.x+Math.cos(a)*r-s/2,f.y+Math.sin(a)*r*.45-v*70-s/2,s,s)}ctx.restore()}
    else if(f.k==='rope'){const u=Math.min(1,q*2);ctx.strokeStyle='rgba(200,170,110,'+al.toFixed(2)+')';ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(f.x0,f.y0-26);ctx.quadraticCurveTo((f.x0+f.x1)/2,(f.y0+f.y1)/2-60,f.x0+(f.x1-f.x0)*u,f.y0-26+(f.y1-f.y0)*u);ctx.stroke()}
    else if(f.k==='snare'){const R=f.r*Math.min(1,q*2.5);ctx.strokeStyle='rgba(200,170,110,'+al.toFixed(2)+')';ctx.lineWidth=3;for(let i=0;i<3;i++){ctx.beginPath();ctx.ellipse(f.x,f.y,R*(1-i*.15),R*.6*(1-i*.15),q*2+i,0,TAU);ctx.stroke()}}
    /* Titan Form's stomp: the ground breaks open all round. Its red eye: a beam from the head runs out along the line and leaves it burning */
    else if(f.k==='stomp'){const R=f.r*Math.min(1,q*2.6);ctx.save();ctx.lineCap='round';ctx.fillStyle='rgba(255,140,80,'+(.16*al).toFixed(2)+')';ctx.beginPath();ctx.ellipse(f.x,f.y,R,R*.62,0,0,TAU);ctx.fill();for(const [k,w,c]of[[1,5,'255,150,90'],[.72,3,'230,210,180']]){ctx.strokeStyle='rgba('+c+','+al.toFixed(2)+')';ctx.lineWidth=w*al+1;ctx.beginPath();ctx.ellipse(f.x,f.y,R*k,R*k*.62,0,0,TAU);ctx.stroke()}ctx.strokeStyle='rgba(30,20,16,'+(.8*al).toFixed(2)+')';ctx.lineWidth=3;for(let i=0;i<9;i++){const an=i*TAU/9+.3;ctx.beginPath();ctx.moveTo(f.x+Math.cos(an)*22,f.y+Math.sin(an)*14);for(let j=1;j<4;j++){const d=22+(R*.9-22)*j/3,b=an+(j%2?.09:-.07);ctx.lineTo(f.x+Math.cos(b)*d,f.y+Math.sin(b)*d*.62)}ctx.stroke()}ctx.restore()}
    else if(f.k==='redeye'){const D=f.len*Math.min(1,q/.42),ca=Math.cos(f.a),sa=Math.sin(f.a),w=f.w,b=1-Math.max(0,q-.42)/.58;ctx.save();ctx.globalCompositeOperation='lighter';ctx.save();ctx.translate(f.x,f.y);ctx.rotate(f.a);const g=ctx.createLinearGradient(0,-w,0,w);g.addColorStop(0,'rgba(255,60,20,0)');g.addColorStop(.3,'rgba(255,70,20,'+(.45*b).toFixed(2)+')');g.addColorStop(.5,'rgba(255,220,150,'+(.95*b).toFixed(2)+')');g.addColorStop(.7,'rgba(255,70,20,'+(.45*b).toFixed(2)+')');g.addColorStop(1,'rgba(255,60,20,0)');ctx.fillStyle=g;ctx.fillRect(0,-w,D,w*2);ctx.restore();
      if(!reduced)for(let d=14,i=0;d<D;d+=22,i++){const h=(12+10*vxFr(i*.618))*b*(.7+.3*Math.sin(G.t*18+i*2)),o=(vxFr(i*.37)-.5)*w*.9,x=f.x+ca*d-sa*o,y=f.y+sa*d+ca*o;ctx.fillStyle='rgba(255,110,30,'+(.8*b).toFixed(2)+')';ctx.beginPath();ctx.moveTo(x-5,y);ctx.quadraticCurveTo(x-4,y-h*.6,x,y-h);ctx.quadraticCurveTo(x+4,y-h*.6,x+5,y);ctx.fill()}
      if(q<.5){const ex=f.x+ca*8,ey=f.y-46,tx=f.x+ca*D,ty=f.y+sa*D,o=q<.42?1:(.5-q)/.08;ctx.lineCap='round';for(const [lw,c]of[[16,'255,40,20,.35'],[8,'255,90,50,.8'],[3,'255,250,230,1']]){ctx.strokeStyle='rgba('+c+')';ctx.globalAlpha=o;ctx.lineWidth=lw;ctx.beginPath();ctx.moveTo(ex,ey);ctx.lineTo(tx,ty);ctx.stroke()}ctx.globalAlpha=1}ctx.restore()}
    else if(f.k==='raybeam'){ctx.save();ctx.translate(f.x,f.y-24);ctx.rotate(f.a);const L=f.len*Math.min(1,q*4),w=14*al+4;const g=ctx.createLinearGradient(0,-w,0,w);g.addColorStop(0,'rgba(80,255,200,0)');g.addColorStop(.5,'rgba(120,255,230,'+(.9*al).toFixed(2)+')');g.addColorStop(1,'rgba(60,160,255,0)');ctx.fillStyle=g;ctx.fillRect(0,-w,L,w*2);ctx.fillStyle='rgba(235,255,250,'+al.toFixed(2)+')';ctx.fillRect(0,-2,L,4);ctx.restore()}
    else if(f.k==='pounce'){ctx.strokeStyle='rgba(255,210,110,'+al.toFixed(2)+')';ctx.lineWidth=4;ctx.setLineDash([10,6]);ctx.beginPath();ctx.moveTo(f.x0,f.y0-20);ctx.lineTo(f.x1,f.y1-20);ctx.stroke();ctx.setLineDash([])}
    else if(f.k==='shower'){ctx.strokeStyle='rgba(190,240,140,'+(.6*al).toFixed(2)+')';ctx.lineWidth=2;ctx.beginPath();ctx.ellipse(f.x,f.y,f.r,f.r*.6,0,0,TAU);ctx.stroke();
      if(!reduced)for(let i=0;i<22;i++){const u=((i*.37+q*2.2)%1),ax=f.x+Math.cos(i*2.4)*f.r*((i*.61)%1),ay=f.y+Math.sin(i*2.4)*f.r*.6*((i*.61)%1),y=ay-120*(1-u);ctx.strokeStyle='rgba(230,220,180,'+al.toFixed(2)+')';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(ax-6,y-16);ctx.lineTo(ax,y);ctx.stroke();ctx.fillStyle='#e8e0c0';ctx.fillRect(ax-1,y-1,3,3)}}
    else if(f.k==='ram'){const R=10+q*26;ctx.strokeStyle=f.boost?'rgba(255,170,60,'+al.toFixed(2)+')':'rgba(255,240,220,'+al.toFixed(2)+')';ctx.lineWidth=3;for(let i=0;i<8;i++){const a=i/8*TAU;ctx.beginPath();ctx.moveTo(f.x+Math.cos(a)*R*.4,f.y-24+Math.sin(a)*R*.4);ctx.lineTo(f.x+Math.cos(a)*R,f.y-24+Math.sin(a)*R);ctx.stroke()}}
    else if(f.k==='hose'){for(let i=0;i<14;i++){const u=((i*.37)%1)*q*1.4,sp=(i%5-2)*.12,x=f.x+Math.cos(f.a+sp)*(30+u*150),y=f.y-24+Math.sin(f.a+sp)*(30+u*150)*.8;ctx.fillStyle='rgba(150,215,255,'+al.toFixed(2)+')';ctx.fillRect(x-3,y-3,6,6)}}}
  /* the Ranger's empowered shots and Vanish glow */
  for(const p of G.players){if(p.deadT>0)continue;if(p.empT>0&&!reduced){const a=G.t*5;ctx.strokeStyle='rgba(190,240,140,.75)';ctx.lineWidth=2;ctx.beginPath();ctx.ellipse(p.x,p.y+2,20,7,0,a,a+3.5);ctx.stroke()}}
  /* active tank shields: a dome over the covered area, a link to each ally inside, and the shield bar above the tank */
  for(const p of G.players){if(!(p.tankPool>0)||p.deadT>0||!p.abil||p.abil.fx!=='aegis')continue;const col='255,225,120',R=TANK.r,pul=reduced?0:Math.sin(G.t*4)*.5+.5;
    const g=ctx.createRadialGradient(p.x,p.y-30,10,p.x,p.y-30,R);g.addColorStop(0,'rgba('+col+',0)');g.addColorStop(.85,'rgba('+col+','+(.1+.06*pul).toFixed(2)+')');g.addColorStop(1,'rgba('+col+',0)');ctx.fillStyle=g;ctx.beginPath();ctx.ellipse(p.x,p.y-10,R,R*.75,0,0,TAU);ctx.fill();
    ctx.strokeStyle='rgba('+col+','+(.45+.3*pul).toFixed(2)+')';ctx.lineWidth=2;ctx.beginPath();ctx.ellipse(p.x,p.y,R,R*.6,0,0,TAU);ctx.stroke();
    for(const q of G.players)if(!vxOn()&&q!==p&&!(q.deadT>0)&&dist(q,p)<R){ctx.strokeStyle='rgba('+col+',.5)';ctx.lineWidth=1.5;ctx.beginPath();ctx.moveTo(p.x,p.y-30);ctx.lineTo(q.x,q.y-30);ctx.stroke();ctx.strokeStyle='rgba('+col+',.7)';ctx.beginPath();ctx.ellipse(q.x,q.y-24,18,26,0,0,TAU);ctx.stroke()}
    const bw=60,by=p.y-112-tagLift(p),k=clamp(p.tankPool/(p.tankMax||1),0,1),bar=()=>{ctx.fillStyle='rgba(12,7,3,.9)';ctx.fillRect(p.x-bw/2-1,by-1,bw+2,8);ctx.fillStyle='rgba('+col+',.95)';ctx.fillRect(p.x-bw/2,by,bw*k,6)};
    // voxel view: the soak bar floats over the hero on an upright card instead of lying on the ground behind them
    if(vxOn()){const key=TANK_BAR.get(p)||{};TANK_BAR.set(p,key);key.x=p.x;key.y=p.y;vxActor(key,bar,120,200,180)}else bar()}
  for(const e of G.enemies){if(e.dead||e.pl)continue;
    if(vxOn()){vxSmall(e,()=>vxFoeState(e));continue}
    if(e.tiedT>0){const h=e.ah||60;ctx.strokeStyle='rgba(200,170,110,.95)';ctx.lineWidth=2.5;for(let i=0;i<3;i++){const y=e.y-h*(.25+i*.18);ctx.beginPath();ctx.ellipse(e.x,y,(e.r||14)+4,4,0,0,TAU);ctx.stroke()}ctx.font='700 11px "Barlow","Helvetica Neue",Arial,sans-serif';ctx.textAlign='center';ctx.fillStyle='#e8d4a8';ctx.fillText('Tied '+Math.ceil(e.tiedT)+'s',e.x,e.y-h-18)}
    if(e.slowT>0&&!(e.tiedT>0)&&!reduced){ctx.strokeStyle='rgba(120,230,255,.6)';ctx.lineWidth=2;ctx.beginPath();ctx.ellipse(e.x,e.y+2,(e.r||14)+6,6,0,0,TAU);ctx.stroke()}
    if(e.voidT>0){const h=e.ah||60;ctx.fillStyle='rgba(30,6,60,.35)';ctx.strokeStyle='rgba(190,130,255,.8)';ctx.lineWidth=2;ctx.beginPath();ctx.ellipse(e.x,e.y-h*.45,(e.r||14)+12,h*.6,0,0,TAU);ctx.fill();ctx.stroke();
      ctx.font='700 11px "Barlow","Helvetica Neue",Arial,sans-serif';ctx.textAlign='center';ctx.fillStyle='#d8b8ff';ctx.fillText(Math.ceil(e.voidT)+'s',e.x,e.y-h-18)}
    if((e.hbT>0||e.blazeT>0)&&realPic('medium',foeFire(e))){const h=clamp((e.ah||60)*.6,26,120),r=(e.r||14)*.75;for(const s of[-1,1])drawReal(ctx,e.x+s*r,e.y+3,h*(s<0?1:.8),'medium',foeFire(e),e.ah*.01+s*.4);continue}
    if(e.hbT>0&&!reduced){const h=e.ah||60,n=e.kind==='boss'?12:8;ctx.save();ctx.globalCompositeOperation='lighter';for(let i=0;i<n;i++){const u=(G.t*2.4+i/n)%1,x=e.x+Math.sin(i*2.1+G.t*4)*(e.r||14)*.9,y=e.y-h*.15-u*h*.8;ctx.fillStyle=u<.25?'rgba(255,230,150,.9)':u<.6?'rgba(240,70,20,.85)':'rgba(130,10,10,.6)';ctx.fillRect(x-2.5,y-3,5,7*(1-u)+2)}ctx.restore()}
    if(e.blazeT>0&&!reduced){const h=e.ah||60;for(let i=0;i<6;i++){const u=(G.t*2+i/6)%1,x=e.x+Math.sin(i*2.3+G.t*3)*(e.r||14)*.8,y=e.y-h*.2-u*h*.7;ctx.fillStyle='rgba('+fireCol(e,u<.3?'255,240,170':u<.7?'255,140,40':'200,50,20')+(u<.3?',.9)':u<.7?',.8)':',.6)');ctx.fillRect(x-2,y-3,4,6*(1-u)+2)}}
    if(e.scaredT>0&&!reduced){const y=e.y-(e.ah||60)-8,j=Math.sin(G.t*30)*1.5;ctx.fillStyle='#d8b8ff';ctx.fillRect(e.x-8+j,y-10,3,8);ctx.fillRect(e.x-8+j,y,3,3);ctx.fillRect(e.x+5-j,y-10,3,8);ctx.fillRect(e.x+5-j,y,3,3)}}
  ctx.restore()}
function drawChargeFx(p){
  const col=bzCol(p,spellCol(p.char,'orb')),c=Math.cos(p.face),sn=Math.sin(p.face);
  /* Marksmen aim instead: the fan of the coming charged shot grows and brightens; a ring turns once it is ready. */
  if(p.chg>0&&shotUser(p)){const C=CHARGED_SHOT[p.weapon]||CHARGED_SHOT.pistol,k=p.chg,ok=k>=CHARGE.min,hx=p.x+c*20,hy=p.y-24+sn*20,L=(C.flash?C.flash.range:Math.min(260,C.sp*(C.life||.5)))*(.35+.65*k),n=C.flash?5:Math.max(1,Math.min(C.n,7)),sp=C.flash?C.flash.arc*2:C.spread;
    ctx.save();ctx.globalCompositeOperation='lighter';ctx.lineCap='round';ctx.strokeStyle='rgba(255,233,160,'+(ok?.55:.22)+')';ctx.lineWidth=ok?2:1.2;ctx.setLineDash([6,6]);ctx.lineDashOffset=reduced?0:-G.t*30;
    for(let i=0;i<n;i++){const a=p.face+(n>1?-sp/2+sp*i/(n-1):0);ctx.beginPath();ctx.moveTo(hx,hy);ctx.lineTo(hx+Math.cos(a)*L,hy+Math.sin(a)*L);ctx.stroke()}ctx.setLineDash([]);
    if(ok){ctx.strokeStyle='rgba(255,233,160,.9)';ctx.lineWidth=2;const r0=reduced?0:G.t*8;ctx.beginPath();ctx.arc(hx,hy,9,r0,r0+4.2);ctx.stroke()}
    const g=ctx.createRadialGradient(hx,hy,1,hx,hy,8+6*k);g.addColorStop(0,'rgba(255,250,220,'+(.5+.4*k)+')');g.addColorStop(1,'rgba(255,200,90,0)');ctx.fillStyle=g;ctx.beginPath();ctx.arc(hx,hy,8+6*k,0,TAU);ctx.fill();ctx.restore();return}
  if(p.chg>0&&!p.beam){const k=p.chg,hx=p.x+c*16,hy=p.y-20+sn*6,pulse=reduced?0:Math.sin(G.t*18)*1.5,R=3+10*k+pulse;
    ctx.save();ctx.globalCompositeOperation='lighter';const g=ctx.createRadialGradient(hx,hy,1,hx,hy,R*2.2);g.addColorStop(0,'rgba(255,255,255,.95)');g.addColorStop(.3,'rgba('+col+',.85)');g.addColorStop(1,'rgba('+col+',0)');ctx.fillStyle=g;ctx.beginPath();ctx.arc(hx,hy,R*2.2,0,TAU);ctx.fill();
    if(k>=CHARGE.min){ctx.strokeStyle='rgba('+col+',.9)';ctx.lineWidth=2;const sp=reduced?0:G.t*8;ctx.beginPath();ctx.arc(hx,hy,R+6,sp,sp+4.2);ctx.stroke()}ctx.restore();
    if(!reduced&&Math.random()<.6){const a=rnd(TAU),d=rnd(24,40);G.fx.push({k:'p',x:hx+Math.cos(a)*d,y:hy+Math.sin(a)*d,vx:-Math.cos(a)*d*4,vy:-Math.sin(a)*d*4,t:.22,m:.22,c:'rgb('+col+')',s:rnd(1.5,3)})}}
  const b=p.beam;if(!b)return;
  const a=b.a,ca=Math.cos(a),sa=Math.sin(a),x0=p.x+ca*18,y0=p.y-22+sa*18,L=b.len*(b.ext||0),x1=x0+ca*L,y1=y0+sa*L,fade=b.t<.1?b.t/.1:1,w=(14+(reduced?0:Math.sin(G.t*40)*3))*b.k*fade;
  ctx.save();ctx.globalCompositeOperation='lighter';ctx.lineCap='round';
  ctx.strokeStyle='rgba('+b.col+',.35)';ctx.lineWidth=w*1.8;ctx.beginPath();ctx.moveTo(x0,y0);ctx.lineTo(x1,y1);ctx.stroke();
  ctx.strokeStyle='rgba('+b.col+',.9)';ctx.lineWidth=w;ctx.stroke();
  ctx.strokeStyle='rgba(255,255,255,.95)';ctx.lineWidth=w*.4;ctx.stroke();
  const ball=(x,y,r)=>{const g=ctx.createRadialGradient(x,y,1,x,y,r*2);g.addColorStop(0,'rgba(255,255,255,1)');g.addColorStop(.35,'rgba('+b.col+',.9)');g.addColorStop(1,'rgba('+b.col+',0)');ctx.fillStyle=g;ctx.beginPath();ctx.arc(x,y,r*2,0,TAU);ctx.fill()};
  ball(x0,y0,w*.9);ball(x1+(reduced?0:rnd(-2,2)),y1+(reduced?0:rnd(-2,2)),w*1.1);ctx.restore();
  if(!reduced&&Math.random()<.7)G.fx.push({k:'p',x:x1,y:y1,vx:rnd(-80,80)-ca*60,vy:rnd(-80,40)-sa*60,t:.3,m:.3,c:Math.random()<.5?'#d8c8a0':'rgb('+b.col+')',s:rnd(2,4)})}
/* ---------- Basic attack effects ----------
   The three attack styles each get their own feel. They key off the attack timer, so they play online too.
   melee: a glint on the weapon as the swing starts (the swing arc is drawn elsewhere) · ranged: a muzzle flash,
   a smoke puff and a recoil kick · spell: a turning rune circle at the hand, then a flash as it lets go.
   Enemies spark where they are hit. */
/* the weapon in hand with its level, as frame() reads it; and a level's glow as the 'r,g,b' text the effects use */
/* how far a weapon is on its way to the back or the hip, or back to the hand (R, doHolster in game.js): a 1 away, k how much of the motion is done. The clock is this
   screen's own, so it runs smoothly for everybody online too */
const HOL=new WeakMap();
function holOf(p){const a=p.hol&&p.weapon!=='fists'&&!(p.deadT>0||p.respawnT>0)?1:0;let s=HOL.get(p);if(!s){if(!a)return null;s={a,t:-9,d:1};HOL.set(p,s)}if(s.a!==a){s.a=a;s.t=p.deadT>0||p.respawnT>0||p.weapon==='fists'?-9:G.t;s.d=p.holD||.6}s.k=clamp((G.t-s.t)/s.d,0,1);return s}
const holMark=p=>{const s=holOf(p);if(!s||!s.a&&s.k>=1)return'';const k=s.k;return'~'+(s.a?k<.3?3:k<.65?2:k<1?1:0:k<.3?1:k<.6?2:3)};
const wpnLv=p=>p.weapon+(p.wl>0?'*'+p.wl:'')+holMark(p),LV_RGB=WEAPON_LV.map(l=>l&&lvRgb(l.a).join());
const attackKind=p=>{const m=(WEAPONS[p.weapon]||{}).m;return m==='shoot'?'shoot':m==='spell'?'spell':'melee'};
const ATTACK_FX_T=.12;
function attackFx(p,face,kind){const m=ANIM.get(p);if(!m||kind===undefined||smHero(p))return;const at=p.atkT||0;if(at>(m.atk||0)+.01)m.fire=G.t;m.atk=at;
  const age=G.t-(m.fire||-9),c=Math.cos(face),sn=Math.sin(face),hx=p.x+c*18,hy=p.y-24+sn*10;if(reduced||age>(kind==='spell'?(p.atkDur||.3):ATTACK_FX_T))return;
  ctx.save();ctx.globalCompositeOperation='lighter';
  if(kind==='shoot'){const k=1-age/ATTACK_FX_T,mx=hx+c*12,my=hy+sn*12,R=14*k+4,g=ctx.createRadialGradient(mx,my,1,mx,my,R);g.addColorStop(0,'rgba(255,250,210,'+k+')');g.addColorStop(.4,'rgba(255,190,80,'+(.8*k)+')');g.addColorStop(1,'rgba(255,120,40,0)');ctx.fillStyle=g;ctx.beginPath();ctx.arc(mx,my,R,0,TAU);ctx.fill();
    ctx.strokeStyle='rgba(255,240,190,'+k+')';ctx.lineWidth=2;for(const s of [-.5,0,.5]){ctx.beginPath();ctx.moveTo(mx,my);ctx.lineTo(mx+Math.cos(face+s)*R*1.3,my+Math.sin(face+s)*R*1.3);ctx.stroke()}
    if(!m.smoked||m.smoked!==m.fire){m.smoked=m.fire;for(let i=0;i<3;i++)G.fx.push({k:'p',x:mx,y:my,vx:c*rnd(10,40)+rnd(-10,10),vy:rnd(-30,-10),t:.45,m:.45,c:'#b8b4a8',s:rnd(2,3.5)})}}
  else if(kind==='spell'){const col=spellCol(p.char,'orb'),k=clamp(age/(p.atkDur||.3),0,1),r=7+4*Math.sin(k*Math.PI),spin=G.t*6;ctx.strokeStyle='rgba('+col+','+(.9-.5*k)+')';ctx.lineWidth=1.5;ctx.beginPath();ctx.arc(hx,hy,r,0,TAU);ctx.stroke();
    for(let i=0;i<6;i++){const a=spin+i*TAU/6;ctx.beginPath();ctx.moveTo(hx+Math.cos(a)*r,hy+Math.sin(a)*r);ctx.lineTo(hx+Math.cos(a)*(r+4),hy+Math.sin(a)*(r+4));ctx.stroke()}
    if(age<.08){const g=ctx.createRadialGradient(hx,hy,1,hx,hy,16);g.addColorStop(0,'rgba(255,255,255,.9)');g.addColorStop(1,'rgba('+col+',0)');ctx.fillStyle=g;ctx.beginPath();ctx.arc(hx,hy,16,0,TAU);ctx.fill()}}
  else{const k=1-age/ATTACK_FX_T,tx=p.x+c*30,ty=p.y-30+sn*14,L=10*k+3;ctx.strokeStyle='rgba(255,255,255,'+k+')';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(tx-L,ty);ctx.lineTo(tx+L,ty);ctx.moveTo(tx,ty-L);ctx.lineTo(tx,ty+L);ctx.stroke()}
  ctx.restore()}
/* A short star where an enemy was hit, keyed off its hit flash. */
function hitSpark(e){if(reduced)return;let m=ANIM.get(e);if(!m)return;const fl=e.flash||0;if(fl>(m.fl||0)+.01){m.spark=G.t;m.sa=rnd(TAU)}m.fl=fl;const age=G.t-(m.spark||-9);if(age>.14)return;
  const k=1-age/.14,x=e.x,y=e.y-(e.ah?e.ah*.5:30),R=6+18*(1-k);ctx.save();ctx.globalCompositeOperation='lighter';ctx.strokeStyle='rgba(255,240,200,'+k+')';ctx.lineWidth=2.5*k+.5;
  for(let i=0;i<4;i++){const a=m.sa+i*TAU/4;ctx.beginPath();ctx.moveTo(x+Math.cos(a)*R*.3,y+Math.sin(a)*R*.3);ctx.lineTo(x+Math.cos(a)*R,y+Math.sin(a)*R);ctx.stroke()}
  ctx.strokeStyle='rgba(255,200,120,'+(k*.7)+')';ctx.beginPath();ctx.arc(x,y,R*.8,0,TAU);ctx.stroke();ctx.restore()}
/* One character on screen: ghost trail while dodging, a smear behind fast attack frames, then the pose. */
/* Wading: someone standing in open water shows only above the waterline */
/* The jump over a water border, for everyone: 0 to 1 while in the air, else -1. A hero's own jump comes from the rules
   (p.jumpT); anyone else who steps or dodges across a border gets the same arc from the moment they cross it. */
const JUMP_SEEN=new WeakMap();
/* on the bike it is the bike that crosses the shore, not its riders: it has its own hop and splash (relaxSound), and none in the air */
const onBike=a=>{const R=G&&G.relax;return !!R&&(a===G.p&&!!(R.bike&&R.bike.rider)||a===R.mate&&!!R.mate.seat)};
function jumpOf(a){if(!a||!G.w||!G.w.ground||(a.char&&batForm(a))||a.rideWith)return-1;if(onBike(a)){JUMP_SEEN.delete(a);return-1}let s=JUMP_SEEN.get(a);const w=wetAt(a.x,a.y);if(!s||s.G!==G.w){s={G:G.w,w,t:-9,x:a.x,y:a.y,on:false};JUMP_SEEN.set(a,s)}
  const was=s.on;let k=-1;
  // a third-person jump has its own height (p.lz): no second arc over the border, but the same dust, splash and step when it lands
  if(a.lz>0||a.lv>0){if(!s.air&&typeof jumpSound==='function'&&dist(a,G.p)<900)jumpSound(a,true,w);s.air=1;s.w=w;s.own=G.t;s.x=a.x;s.y=a.y;s.on=false;return-1}
  if(s.air){s.air=0;s.w=w;s.own=G.t;if(dist(a,G.p)<900){if(!reduced)for(let i=0;i<(w?14:8);i++)G.fx.push({k:'p',x:a.x+rnd(-9,9),y:a.y+rnd(-3,4),vx:rnd(-80,80),vy:w?rnd(-110,-40):rnd(-30,-5),t:.4,m:.4,c:w?'#cfeaf4':'#c8c2b0',s:rnd(2,4)});if(typeof jumpSound==='function')jumpSound(a,false,w)}}
  if(a.jumpT>0){k=clamp(1-a.jumpT/RIM.t,0,1);s.w=w;s.own=G.t}
  else{if(w!==s.w){if(Math.hypot(a.x-s.x,a.y-s.y)<70&&!(G.t-(s.own||-9)<.12))s.t=G.t;s.w=w}const u=(G.t-s.t)/RIM.t;if(u>=0&&u<1)k=.25+.75*u}
  s.x=a.x;s.y=a.y;s.on=k>=0;
  /* take-off and landing: dust or a splash, and a step on this ground */
  if(s.on!==was&&dist(a,G.p)<900){const wet=w;if(!reduced)for(let i=0;i<(wet?10:6);i++)G.fx.push({k:'p',x:a.x+rnd(-9,9),y:a.y+rnd(-3,4),vx:rnd(-70,70),vy:wet?rnd(-90,-30):rnd(-30,-5),t:.35,m:.35,c:wet?'#cfeaf4':'#c8c2b0',s:rnd(2,4)});if(typeof jumpSound==='function')jumpSound(a,s.on,wet)}
  return k}
const jumpLift=k=>k<0?0:Math.sin(k*Math.PI);
const WADE=13,inWater=a=>!(jumpOf(a)>=0)&&!(a.lz>0)&&!!(G.w&&G.w.ground&&!(a.dashT>0)&&!(a.char&&batForm(a))&&(()=>{const tx=Math.floor(a.x/T),ty=Math.floor(a.y/T);return tx>=0&&ty>=0&&tx<MW&&ty<MH&&!G.w.map[idx(tx,ty)]&&G.w.ground[idx(tx,ty)]===3})());
function ripple(a){const q=(G.t*1.4+a.x*.01)%1,y=a.y-WADE+3;ctx.save();ctx.strokeStyle='rgba(220,240,255,'+(.55*(1-q)).toFixed(2)+')';ctx.lineWidth=1.5;ctx.beginPath();ctx.ellipse(a.x,y,13+q*9,4+q*3,0,0,TAU);ctx.stroke();ctx.strokeStyle='rgba(255,255,255,.6)';ctx.beginPath();ctx.ellipse(a.x,y,11,3.5,0,0,TAU);ctx.stroke();ctx.restore()}
function drawActor(name,a,dir,anim,f,flip,rot,alpha,wpn,size,mo){
  if(inWater(a)){blitSink=WADE;try{drawActor0(name,a,dir,anim,f,flip,rot,alpha,wpn,size,mo)}finally{blitSink=0}ripple(a);return}
  drawActor0(name,a,dir,anim,f,flip,rot,alpha,wpn,size,mo)}
function drawActor0(name,a,dir,anim,f,flip,rot,alpha,wpn,size,mo){if(smFlat(name,a,alpha,size,mo))return;/* the smooth bodies (smooth.js) */
  if(!reduced&&anim==='dodge'&&a.dashT>0)for(let i=3;i>=1;i--)blit(ctx,name,a.x-(a.dashX||0)*i*13,a.y-(a.dashY||0)*i*13,dir,anim,f,flip,rot-(Math.cos(Math.atan2(a.dashY||0,a.dashX||0))<0?-1:1)*i*.5,.32/i*(alpha===undefined?1:alpha),wpn,size,mo);
  if(!reduced&&anim==='attack'&&(f===2||f===3)){ctx.save();ctx.globalCompositeOperation='lighter';blit(ctx,name,a.x,a.y,dir,anim,f-1,flip,rot,.28,wpn,size,mo);ctx.restore()}
  blit(ctx,name,a.x,a.y,dir,anim,f,flip,rot,alpha,wpn,size,mo)}
function drawKitActor(a,moving,walkT,face,opts={}){
  const key=opts.key,name=a.char||a.name,mv=a.mv,col=(KIT[key]||{}).col||'200,140,255';
  shadow(a.x,a.y,(a.r||14)+2);
  const iced=a.stats?pkIced(a):undefined;let anim='idle',f=iced===undefined?idleFrame(name,G.t+(a.ph||0)):0,fc=iced===undefined?face:iced,rot=0;
  if(mv){const q=mv.t/mv.dur;fc=mv.side>0?0:Math.PI;if(mv.id==='special'){anim='cast';f=Math.floor(G.t*6)%2}else{anim='attack';f=attackFrame(q)}}
  else if(a.beam){anim='beam';f=Math.floor(G.t*20)%2;fc=a.beam.a}
  else if(a.chg>0){anim='charge';f=Math.floor(G.t*10)%2}
  else if(a.dashT>0){anim='dodge';f=0;fc=Math.atan2(a.dashY||0,a.dashX||0);rot=dashRoll(a)}
  else if(a.hitT>0){anim='hit';f=0}
  else if(a.guard){anim='guard';f=0}
  else if(a.castT>0){anim='cast';f=a.castT>.2?0:1}
  else if(a.pickT>0){anim='pickup';f=clamp(Math.floor((1-a.pickT/.45)*3),0,2)}
  else if(moving){anim=a.sprint?'run':'walk';f=walkFrame(walkT)}
  if(opts.idle){if(opts.idle.anim){anim=opts.idle.anim[0];f=opts.idle.anim[1]}rot=opts.idle.rot||0}
  const dir=anim==='dodge'?2:dirOf(fc),flip=dir===2&&Math.cos(fc)<0,blink=a.inv>0&&!(a.dashT>0)&&Math.floor(G.t*22)%2===0;
  if(mv)kitMoveFx(a,mv,key,col,true);const mot=motionOf(a,{anim,walk:walkT,moveA:a.moveA,face:fc,q:mv?mv.t/mv.dur:0});if(opts.idle)opts.idle.move(mot);
  drawActor(name,a,dir,anim,f,flip,rot,blink?.5:undefined,undefined,1,mot);
  if(mv)kitMoveFx(a,mv,key,col,false);
  if(a.healFx>0){const q=a.healFx/.8;ctx.save();ctx.globalCompositeOperation='lighter';ctx.strokeStyle='rgba(110,240,160,'+q+')';ctx.lineWidth=3;ctx.beginPath();ctx.ellipse(a.x,a.y,34*(1.4-q),16*(1.4-q),0,0,TAU);ctx.stroke();for(let i=0;i<4;i++){const py=a.y-(1-q)*90-i*18,px=a.x+Math.sin(i*2.1)*18;ctx.fillStyle='rgba(120,255,170,'+q+')';ctx.fillRect(px-1,py-5,3,10);ctx.fillRect(px-5,py-1,10,3)}ctx.restore()}
  if(a.pillT>0){const q=a.pillT/.8,c=a.pillC||'200,140,255';ctx.save();ctx.globalCompositeOperation='lighter';const g=ctx.createRadialGradient(a.x,a.y-50,4,a.x,a.y-50,70);g.addColorStop(0,'rgba('+c+','+(.5*q)+')');g.addColorStop(1,'rgba('+c+',0)');ctx.fillStyle=g;ctx.fillRect(a.x-70,a.y-120,140,140);ctx.restore();ctx.fillStyle='rgb('+c+')';ctx.fillRect(a.x-6,a.y-96-(1-q)*16,6,5);ctx.fillStyle='#fff';ctx.fillRect(a.x,a.y-96-(1-q)*16,6,5)}
}
function drawFireGround(h){const q=clamp(h.t/.8,0,1),tm=G.t;ctx.save();ctx.globalAlpha=q;const g=ctx.createRadialGradient(h.x,h.y,2,h.x,h.y,h.r);g.addColorStop(0,'rgba('+fireCol(h,'255,170,60')+',.45)');g.addColorStop(1,'rgba('+fireCol(h,'120,20,0')+',0)');ctx.fillStyle=g;ctx.beginPath();ctx.ellipse(h.x,h.y,h.r,h.r*.6,0,0,TAU);ctx.fill();
  if(vxOn()&&vxFl()){/* the standing 3D flames (vxHazard) are enough */}else if(fireIm('flames'))for(let i=0;i<9;i++){const a=i*2.4,R=h.r*Math.sqrt((i+.4)/9)*.85;drawFlame(ctx,h.x+Math.cos(a)*R,h.y+Math.sin(a)*R*.55+4,clamp(h.r*.4,18,34),fireKind(h),['dance','idle','sway'][i%3],-i*.37)}
  else if(!reduced)for(let i=0;i<10;i++){const a=i*2.4,R=h.r*(.2+((i*37)%70)/100),x=h.x+Math.cos(a)*R,y=h.y+Math.sin(a)*R*.55,u=(tm*2.2+i*.37)%1,fh=(1-u)*14+4;ctx.fillStyle='rgb('+fireCol(h,u<.3?'255,242,160':u<.65?'255,154,58':'200,56,26')+')';ctx.fillRect(x-2,y-u*16-fh/2,4,fh*.5)}
  ctx.restore()}
function drawHazard(h){if(h.fan)return;/* bzPours */if(h.fire)return drawFireGround(h);const q=h.k==='corruption'?1:clamp(h.t/1.2,0,1),c=h.col,tm=G.t;ctx.save();ctx.globalAlpha=(h.k==='corruption'?.4:.55)*q;for(let i=0;i<9;i++){const a=i*.7+tm*.4,R=h.r*(.25+((i*37)%70)/100),px=h.x+Math.cos(a)*R,py=h.y+Math.sin(a)*R*.5,r=h.r*.3+Math.sin(tm*2+i)*2;ctx.fillStyle=i%2?'rgba('+c+','+(h.k==='corruption'?.72:.55)+')':'rgba('+(h.k==='corruption'?'42,28,58':'70,150,40')+',.5)';ctx.beginPath();ctx.ellipse(px,py-6,r,r*.65,0,0,TAU);ctx.fill()}if(h.k==='corruption'){ctx.globalAlpha=.7;ctx.strokeStyle='rgba(120,70,145,.5)';ctx.lineWidth=3;ctx.setLineDash([10,9]);ctx.beginPath();ctx.ellipse(h.x,h.y,h.r,h.r*.58,0,0,TAU);ctx.stroke()}ctx.restore()}
/* Your own level tag: name and level above your character, always shown while you're up. A level-up makes it glow,
   and any upgrade (skill rank, weapon or signature tier, gym training, checkpoint boon) shows a note above it for 10 seconds. */
const MY_TAG={snap:null,char:null,pulse:-1e9,notes:[]},NOTE_LIFE=10000,BOON_NAME={wide:'Safer dodge',opening:'Longer opening'};
function upgradeSnap(p){return{lvl:p.lvl,sk:Object.assign({},p.skills),tr:Object.assign({},p.train),wu:Object.assign({},p.weaponUpgrades||{}),rb:Object.assign({},p.runBoons||{})}}
function watchUpgrades(p){const n=upgradeSnap(p),o=MY_TAG.snap;
  if(!o||G.pvp||MY_TAG.char!==p.char||n.lvl<o.lvl){MY_TAG.snap=n;MY_TAG.char=p.char;MY_TAG.notes=[];return}
  const now=performance.now(),add=t=>{MY_TAG.notes.push({t,at:now});if(MY_TAG.notes.length>3)MY_TAG.notes.shift()};
  if(n.lvl>o.lvl){MY_TAG.pulse=now;add('Level up!')}
  for(const k in n.sk)if((n.sk[k]||0)>(o.sk[k]||0)){const s=SKILLS.find(x=>x.id===k);add((s?s.n:k)+' · rank '+n.sk[k])}
  for(const k in n.tr)if((n.tr[k]||0)>(o.tr[k]||0)){const g=GYM.find(x=>x.id===k);add((g?g.n:k)+' · '+n.tr[k])}
  for(const k in n.wu)if((n.wu[k]||0)>(o.wu[k]||0))add((k==='signature'?'Signature move':WEAPONS[k]?WEAPONS[k].n:k)+' · level '+n.wu[k]+' '+WEAPON_LV[n.wu[k]].n);
  for(const k in n.rb)if((n.rb[k]||0)>(o.rb[k]||0))add((BOON_NAME[k]||k)+' boon · '+n.rb[k]);
  MY_TAG.snap=n}
/* A rounded pill behind tag text */
/* a small voxel plate (tags, notes): pixel-cut corners, bevel and corner studs */
/* A speech balloon (2026-12-17): rows of words in a soft rounded cream balloon with a curved tail down to whoever speaks.
   x: the speaker's middle; y: where the tail's tip is; rows: lines already split. The caller sets the font and alpha. */
function speechBalloon(x,y,rows,o={}){const lh=Math.max(11,(o.lh||15)*Math.min(1,uiShrink(12)*1.05)),n=rows.length,tw=Math.min(o.max||240,Math.max(...rows.map(s=>ctx.measureText(s).width)))+24,th=n*lh+12,r=Math.min(14,th/2),x0=x-tw/2,y1=y-11,y0=y1-th,side=o.side||0;
  ctx.save();ctx.beginPath();ctx.moveTo(x0+r,y0);ctx.arcTo(x0+tw,y0,x0+tw,y1,r);ctx.arcTo(x0+tw,y1,x0,y1,r);ctx.lineTo(x+7+side,y1);ctx.quadraticCurveTo(x+3+side,y-4,x-2+side*1.6,y);ctx.quadraticCurveTo(x-1+side,y-6,x-7+side,y1);ctx.arcTo(x0,y1,x0,y0,r);ctx.arcTo(x0,y0,x0+tw,y0,r);ctx.closePath();
  ctx.shadowColor='rgba(0,0,0,.35)';ctx.shadowBlur=6;ctx.shadowOffsetY=2;ctx.fillStyle=o.fill||'rgba(14,15,18,.9)';ctx.fill();ctx.shadowColor='transparent';ctx.lineWidth=1.6;ctx.strokeStyle=o.edge||'rgba(226,234,246,.4)';ctx.stroke();
  ctx.fillStyle='rgba(255,255,255,.12)';ctx.beginPath();ctx.ellipse(x0+r+6,y0+4,Math.min(18,tw/5),1.6,0,0,TAU);ctx.fill();
  ctx.fillStyle=o.ink||'#f3f5f8';ctx.textAlign='center';ctx.textBaseline='middle';rows.forEach((s,i)=>ctx.fillText(s,x,y0+6+lh/2+i*lh,(o.max||240)-4));ctx.restore()}
function tagPill(x,y,w,h,fill,edge){const r=h/2,x0=x-w/2,y0=y-h/2;ctx.beginPath();ctx.moveTo(x0+r,y0);ctx.arcTo(x0+w,y0,x0+w,y0+h,r);ctx.arcTo(x0+w,y0+h,x0,y0+h,r);ctx.arcTo(x0,y0+h,x0,y0,r);ctx.arcTo(x0,y0,x0+w,y0,r);ctx.closePath();ctx.fillStyle='rgba(6,7,9,.6)';ctx.fill();if(edge){ctx.strokeStyle=edge;ctx.lineWidth=.8;ctx.stroke()}}
function drawMyTag(p,lift=0,k=1,bare=false){watchUpgrades(p);const now=performance.now(),name=p.pname||fullName(p.char),lv='Lv '+p.lvl;
  const q=clamp((now-MY_TAG.pulse)/700,0,1),pop=q<1?1+.22*Math.sin(q*Math.PI):1,glow=q<1?1-q:0;
  const y=p.y-72-(bare?-30:tagLift(p)+smTall(p))-lift;if(!bare){ctx.save();ctx.translate(p.x,y);ctx.scale(pop*k,pop*k);ctx.textAlign='center';ctx.textBaseline='middle';
  ctx.font='600 11px "Barlow","Helvetica Neue",Arial,sans-serif';const wn=ctx.measureText(name+'  ').width;ctx.font='700 11px "Barlow","Helvetica Neue",Arial,sans-serif';const wl=ctx.measureText(lv).width,w=wn+wl+16;
  if(glow){ctx.shadowColor='rgba(240,194,60,'+glow+')';ctx.shadowBlur=14*glow}
  // words alone: the name, then the level in silver
  ctx.textAlign='left';ctx.lineWidth=2.4;ctx.strokeStyle='rgba(6,7,9,.75)';ctx.font='600 11px '+UI_FONT;ctx.strokeText(name,-w/2+4,.5);ctx.fillStyle='#f3f5f8';ctx.fillText(name,-w/2+4,.5);ctx.font='700 11px '+UI_FONT;ctx.strokeText(lv,-w/2+4+wn,.5);ctx.fillStyle=glow?'#ffe07a':'#b9bfca';ctx.fillText(lv,-w/2+4+wn,.5);ctx.restore()}
  /* thinking aloud (E with nobody around): a voxel speech plate above the label */
  if(selfTalk&&selfTalk.id===(p.id||1)){ctx.save();ctx.font='600 12px "Barlow","Helvetica Neue",Arial,sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';const L=selfRows(selfTalk.s),n=L.length-1,tw=Math.min(240,Math.max(...L.map(s=>ctx.measureText(s).width)))+18,by=y-34*k,a=Math.min(1,selfTalk.t*2,((selfTalk.T||SELF_T)-selfTalk.t)*6);ctx.globalAlpha=a;
    ctx.translate(p.x,by);ctx.scale(k,k);speechBalloon(0,18,L,{max:240});ctx.restore()}
  /* Upgrade notes stack above the tag: fade in, hold, then fade out over the last second of their 10 */
  MY_TAG.notes=MY_TAG.notes.filter(n=>now-n.at<NOTE_LIFE);let ny=y-17;
  for(let i=MY_TAG.notes.length-1;i>=0;i--){const n=MY_TAG.notes[i],age=now-n.at,a=Math.min(1,age/250,(NOTE_LIFE-age)/1000),rise=Math.min(1,age/250)*4;
    ctx.save();ctx.globalAlpha=a;ctx.font='600 10px "Barlow","Helvetica Neue",Arial,sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';const tw=ctx.measureText('▲ '+n.t).width+14;
    tagPill(p.x,ny-rise+4,tw,15,'rgba(8,14,28,.72)','rgba(111,220,160,.45)');ctx.fillStyle='#8fe6b8';ctx.fillText('▲ '+n.t,p.x,ny-rise+4.5);ctx.restore();ny-=17}
}
/* what somebody says to themselves, in one row or, when it is long, two of about the same length */
function selfRows(s){if(ctx.measureText(s).width<=190)return[s];const w=s.split(' ');let best=null,bd=1e9;for(let i=1;i<w.length;i++){const a=w.slice(0,i).join(' '),b=w.slice(i).join(' '),d=Math.max(ctx.measureText(a).width,ctx.measureText(b).width);if(d<bd){bd=d;best=[a,b]}}return best||[s]}
function drawTag(q){const rv=pvpRival(q),y=q.y-70-tagLift(q)-smTall(q),n=q.pname||fullName(q.char),v=clamp(q.hp/(q.s.maxHp||1),0,1);ctx.save();ctx.textAlign='center';ctx.textBaseline='middle';ctx.font='700 11px '+UI_FONT;ctx.lineWidth=2.4;ctx.strokeStyle='rgba(6,7,9,.75)';ctx.strokeText(n,q.x,y+3);ctx.fillStyle=rv?'#ffb3a8':G.pvp?'#bfe0ff':q.ai?'#dbe9c8':'#c4ecff';ctx.fillText(n,q.x,y+3);
  bar(q.x-20,y+10,40,4,v,rv?'#ff5a4e':v>.5?'#5fd76a':v>.25?'#ffb85a':'#ff4d42');ctx.restore()}
function drawDowned(p){const r=G.players.find(q=>q.reviveTarget===p.id&&q.reviveProgress>0);ctx.textAlign='center';ctx.font='700 14px "Barlow","Helvetica Neue",Arial,sans-serif';ctx.lineWidth=4;ctx.strokeStyle='#101019';const t=r?'Reviving '+Math.round(r.reviveProgress*100)+'%':'Down · '+Math.ceil(p.deadT)+'s';ctx.strokeText(t,p.x,p.y-125);ctx.fillStyle='#ffcf65';ctx.fillText(t,p.x,p.y-125)}
/* asleep in the barracks, seen from above: on the bed with the head on the pillow, the cover over the legs */
function drawSleeper(p){ctx.save();ctx.translate(p.x,p.y+(HP.bed===G.w?15:34)/* the head on the pillow of the bed in the picture */);ctx.scale(.72,.72);ctx.translate(-p.x,-p.y);const f=p.face;p.face=Math.PI/2;try{drawPlayer(p,1)}finally{p.face=f}ctx.restore();ctx.fillStyle=havenLook()[5];ctx.fillRect(p.x-19,p.y-6,38,43);ctx.fillStyle='#f0ece0';ctx.fillRect(p.x-19,p.y-9,38,5)}
/* on a bench, in the flat pictures: the body cut at the hips, as in the truck, and two feet that swing in turn for a while and then hang still */
function drawSitter(p,flat){const s=sitAt(p),d=dirOf(s.a),fl=d===2&&Math.cos(s.a)<0,y=p.y-12,w=G.t/13+(p.id||1)*.37,u=w-Math.floor(w),k=reduced||u>.45&&u<.72?0:1,q=G.t*3.1+(p.id||1),foot=(i,v)=>{const sx=d===2?(fl?-1:1)*(7+v*3):i*4.2,z=d===2?0:v*2.2;ctx.fillStyle='#2e2a38';ctx.fillRect(p.x+sx-2.4,y-3,4.8,8-z);ctx.fillStyle='#17131c';ctx.fillRect(p.x+sx-2.8+(d===2?(fl?-1:1):0),y+4-z,5.8,3.4)},A=k*Math.sin(q),B=k*Math.sin(q+2.9);
  if(d!==1&&!smFlatOn(p.char)){foot(-1,A);foot(1,B)}blitSink=6;try{drawActor(p.char,Object.assign({},p,{y:y+2}),d,'idle',Math.floor(G.t*1.6)%2,fl,0,undefined,wpnLv(p),abilSize(p),motionOf(p,{anim:'idle',walk:0,moveA:s.a,face:s.a,q:0,kind:attackKind(p)}))}finally{blitSink=0}}
/* a speck at the feet, for what hangs round a hero for a while (a potion, a cast, a full ultimate): it stays on the ground, in the 3D views too (lo: vxBit) */
const feetP=(p,c,k='p')=>G.fx.push({k,lo:1,x:p.x+rnd(-18,18),y:p.y+rnd(-7,7),vx:rnd(-8,8),vy:-12,t:.4,m:.4,c,s:rnd(2,3)});
function drawPlayer(p,abed){const idle=abed?null:povFlat(p);if(idle)p=idle.p;/* two minutes without a key (pov.js) */
  if(p.sit&&!W3.skip&&sitAt(p)&&!kitOf(p)){drawSitter(p);return}
  if(p.slp>0&&!abed&&!W3.skip){drawSleeper(p);return}
  if(p.pet==='wolf'){drawSpiritWolf(p);return}
  if(p.loadMark||p.toxicLoad>0){ctx.save();ctx.textAlign='center';ctx.font='700 12px "Barlow","Helvetica Neue",Arial,sans-serif';ctx.lineWidth=3;ctx.strokeStyle='#101a10';const t=(p.loadMark?'LOAD ':'')+Math.floor(p.toxicLoad||0)+'%';ctx.strokeText(t,p.x,p.y-135);ctx.fillStyle='#c9f68e';ctx.fillText(t,p.x,p.y-135);ctx.restore()}
  if((p.rust||0)+(p.fieldRust||0)>0){ctx.save();ctx.strokeStyle='rgba(210,130,70,'+Math.min(.8,.25+((p.rust||0)+(p.fieldRust||0))/100)+')';ctx.lineWidth=3;ctx.beginPath();ctx.ellipse(p.x,p.y-22,28,34,0,0,TAU);ctx.stroke();ctx.restore()}
  if(p.webT>0){ctx.save();ctx.strokeStyle='#e6e6c8';ctx.lineWidth=2;ctx.beginPath();ctx.ellipse(p.x,p.y-16,23,13,0,0,TAU);ctx.moveTo(p.x-22,p.y-22);ctx.lineTo(p.x+22,p.y-8);ctx.moveTo(p.x+22,p.y-22);ctx.lineTo(p.x-22,p.y-8);ctx.stroke();ctx.restore()}
  if(W3.skip!==p)drawAura(p);
  if(kitOf(p)){drawKitActor(p,p.moving&&!p.mv,p.walk,p.moving&&touchAuto()&&p.moveA!==undefined?p.moveA:p.face,{key:kitOf(p),idle});if(idle)povFlatBits(G.p);drawChargeFx(p);if(p.guard){ctx.strokeStyle='rgba(150,190,240,.85)';ctx.lineWidth=3;ctx.beginPath();ctx.arc(p.x,p.y-40,42,p.face-1,p.face+1);ctx.stroke()}return}
  shadow(p.x,p.y,p.r+2);
  const blink=bzBlink(p);const iced=pkIced(p);let anim='idle',f=iced===undefined?idleFrame(p.char,G.t):0,face=iced===undefined?p.face:iced,rot=0,atkQ=0;
  /* a passenger looks where the truck is going (but still turns to aim while attacking) */
  if(p.rideWith&&!(p.atkT>0)&&!(p.chg>0)){const d=G.players.find(q=>(q.id||1)===p.rideWith);if(d&&riding(d))face=truckA(d)}
  if(p.dashT>0){anim='dodge';f=0;face=Math.atan2(p.dashY,p.dashX);rot=dashRoll(p);for(let i=0;i<2;i++)G.fx.push({k:'p',x:p.x+rnd(-8,8),y:p.y+rnd(-2,4),vx:-p.dashX*50,vy:rnd(-20,5),t:.25,m:.25,c:'#c8c8c0',s:rnd(2,4)})}
  else if(p.beam){anim='beam';f=Math.floor(G.t*20)%2;face=p.beam.a}
  else if(p.chg>0){if(shotUser(p)){anim='attack';f=0}else{anim='charge';f=Math.floor(G.t*10)%2}}
  else if(p.hitT>0){anim='hit';f=0}
  else if(p.guard){anim='guard';f=0}
  else if(p.castT>0){anim='cast';f=p.castT>.2?0:1}
  else if(p.atkT>0){anim='attack';atkQ=1-p.atkT/(p.atkDur||.3);f=attackFrame(atkQ)}
  else if(p.pickT>0){anim='pickup';f=clamp(Math.floor((1-p.pickT/.45)*3),0,2)}
  else if(jumpOf(p)>=0){anim='run';f=1;if(p.moveA!==undefined)face=p.moveA}
  else if(p.moving){anim=p.sprint?'run':'walk';f=walkFrame(p.walk);if(p.sprint&&p.moveA!==undefined)face=p.moveA;if(touchMode&&!p.pov&&!(p===G.p&&touchCur.on)&&p.moveA!==undefined&&!touchHold.slash)face=p.moveA}
  if(idle){if(idle.anim){anim=idle.anim[0];f=idle.anim[1]}rot=idle.rot||0}
  const dir=(anim==='dodge')?2:dirOf(face),flip=dir===2&&Math.cos(face)<0;
  if(p.fastT>0&&Math.random()<.4)feetP(p,'#6fb4ff');
  if(p.magicT>0&&Math.random()<.4)feetP(p,'#c88cff');
  if(p.castT>0&&Math.random()<.6)feetP(p,'#e0c8ff');
  if(p.lungeT>0&&!reduced&&!smFlatOn(p.char))for(let i=3;i>=1;i--)blit(ctx,p.char,p.x-Math.cos(p.lungeA||0)*i*14,p.y-Math.sin(p.lungeA||0)*i*14,dir,'attack',2,flip,0,.3/i,wpnLv(p),abilSize(p));
  const kind=attackKind(p),ride=riding(p),bat=batForm(p),mount=p.rw>0,mfl=Math.cos(p.moving&&p.moveA!==undefined?p.moveA:p.face)<0,me=ride?Object.assign({},p,dirOf(rideAng(p))===2?{x:p.x+(Math.cos(rideAng(p))<0?-12:12),y:p.y-27}:{x:p.x-(seatedWith(p)?SEAT_SIDE:0),y:p.y-(dirOf(rideAng(p))===1?40:32)}):bat?Object.assign({},p,{y:p.y-batLift(p)}):p.dive?Object.assign({},p,{y:p.y-diveLift(p)}):mount?Object.assign({},p,{x:p.x-(mfl?-1:1)*3,y:p.y-RIDE_UP.d2}):p;
  if(ride&&W3.skip!==p)drawTruck(p,false);if(bat&&W3.skip!==p)drawWings(p,false);
  const who=dualOn(p)&&p.weapon==='shotgun'?'Gunslinger Dual':p.char,drawMe=()=>(ride?drawActor0:drawActor)(who,me,ride?dirOf(rideAng(p)):dir,ride?'idle':anim,ride?0:f,ride?Math.cos(rideAng(p))<0&&dirOf(rideAng(p))===2:flip,ride?0:rot,blink?.5:abilStealth(p)?.3:undefined,wpnLv(p),abilSize(p)*(bat?1.12:1),mot);const mot=motionOf(p,{anim,walk:p.walk,moveA:p.moveA,face,q:atkQ,kind});if(idle)idle.move(mot);if(p.dive&&p.dive.s)rot=Math.cos(p.face)<0?-.9:.9;
  if(mount&&!ride){blitSink=7;try{drawActor0(who,me,2,'idle',0,mfl,0,blink?.5:undefined,wpnLv(p),1,mot)}finally{blitSink=0}}else if(ride){blitSink=7;try{drawMe()}finally{blitSink=0}}else if(wolfForm(p)){if(W3.skip!==p)drawWolf(p)}else drawMe();
  if(ride&&W3.skip!==p)drawTruck(p,true);if(bat&&W3.skip!==p)drawWings(p,true);
  if(idle)povFlatBits(G.p);if(W3.skip!==p){attackFx(p,face,kind);drawChargeFx(p)}
  if(p.guard){const on=p.weapon==='shield'?'120,200,255':'150,190,240';ctx.strokeStyle='rgba('+on+',.85)';ctx.lineWidth=p.weapon==='shield'?5:3;ctx.lineCap='round';ctx.beginPath();ctx.arc(p.x,p.y-24,30,p.face-1,p.face+1);ctx.stroke();ctx.fillStyle='rgba('+on+',.1)';ctx.beginPath();ctx.ellipse(p.x,p.y-24,30,36,0,0,TAU);ctx.fill()}
  if(p.swing>0&&W3.skip!==p&&!beastSpear(p)){const q=1-p.swing/.17,st=p.swingA-(p.swingArc||1.1),en=st+2*(p.swingArc||1.1)*q,R=(p.swingR||60)*.9,cy=p.y-24;const SW={axe:'255,120,50',cleaver:'240,70,70',bat:'255,220,130',knife:'200,240,255',sword:'190,110,255',scythe:'110,255,170',hammer:'255,170,70',trident:'110,230,255',spear:'255,240,190',fists:'255,255,255',shield:'255,222,120'}[p.weapon]||'230,240,255',LVC=LV_RGB[p.wl||0];ctx.save();ctx.globalCompositeOperation='lighter';ctx.lineCap='round';if(!reduced){const a0=st+Math.max(0,q-.45)*2*(p.swingArc||1.1);ctx.fillStyle='rgba('+SW+','+(.16*(1-q)).toFixed(3)+')';ctx.beginPath();ctx.arc(p.x,cy,R*1.08,a0,en);ctx.arc(p.x,cy,R*.5,en,a0,true);ctx.closePath();ctx.fill();const tx=p.x+Math.cos(en)*R,ty=cy+Math.sin(en)*R,g=ctx.createRadialGradient(tx,ty,1,tx,ty,18);g.addColorStop(0,'rgba(255,255,255,'+(.8*(1-q)).toFixed(2)+')');g.addColorStop(1,'rgba('+SW+',0)');ctx.fillStyle=g;ctx.fillRect(tx-18,ty-18,36,36)}[[14,.28],[8,.55],[3,1]].forEach(([lw,al])=>{ctx.strokeStyle='rgba('+(LVC&&lw>3?LVC:SW)+','+(al*(1-q*.55)).toFixed(2)+')';ctx.lineWidth=lw*(1-q*.4);ctx.beginPath();ctx.arc(p.x,cy,R,st+Math.max(0,q-.45)*2*(p.swingArc||1.1),en);ctx.stroke()});ctx.restore();if(Math.random()<.8)glowP(p.x+Math.cos(en)*R,cy+Math.sin(en)*R,SW,2,120,.3,3)}
}
/* The Beastmaster's spirit wolf (owner request 2026-12-07, after the blue ghost wolf on his card): a pale blue see-through wolf
   with a white glowing edge and eyes, seen from the side. It trots and gallops, opens its jaws to bite, leaves wisps while it
   runs and afterimages while it charges, and rises out of blue fire when it is called. In voxel it is a block wolf (voxel.js). */
const WOLF2D={fill:'64,134,238',edge:'120,230,255',dark:'30,72,180'};// the card's colours: deep blue, edged in glowing cyan
function wolfShape(c,p,x,y,fl,al,ph,run,bite,white){const C=WOLF2D,mv=p.moving?1:0,sw=mv?Math.sin(ph):0,sw2=mv?Math.sin(ph+Math.PI*(run?.35:1)):0,bob=mv?Math.abs(Math.cos(ph))*(run?2.6:1.2):Math.sin(G.t*2.4)*.5,X=v=>x+v*fl,f=white?C.edge:C.fill;
  c.save();c.globalAlpha=al;c.lineJoin='round';c.lineCap='round';
  // legs: front pair and hind pair swing against each other (a gallop pairs them)
  const leg=(hx,hy,a,len,near)=>{c.strokeStyle='rgba('+(near?f:C.dark)+',.95)';c.lineWidth=near?3.6:3;c.beginPath();c.moveTo(X(hx),y+hy-bob);const kx=hx+Math.sin(a)*len*.55,ky=hy+Math.cos(a)*len*.55;c.lineTo(X(kx),y+ky-bob);c.lineTo(X(kx+Math.sin(a*.4)*len*.45),y-1);c.stroke()};
  leg(-12,-15,-sw*.65,15,false);leg(10,-15,sw2*.65,15,false);
  // tail: a bushy brush that wags, streaming back as it runs
  const ta=mv?.35+Math.sin(G.t*14)*.15:Math.sin(G.t*5)*.35+.6;c.fillStyle='rgba('+f+',.75)';c.beginPath();c.moveTo(X(-15),y-20-bob);c.quadraticCurveTo(X(-26),y-22-bob-ta*10,X(-33),y-17-bob-ta*12);c.quadraticCurveTo(X(-25),y-15-bob-ta*4,X(-15),y-15-bob);c.fill();
  // body and chest
  c.fillStyle='rgba('+f+',.62)';c.strokeStyle='rgba('+C.edge+',.95)';c.lineWidth=1.6;c.beginPath();c.ellipse(X(-1),y-19-bob,17,7.5,fl*(run?-.06:0),0,TAU);c.fill();c.stroke();
  c.beginPath();c.ellipse(X(9),y-20-bob,8.5,9,0,0,TAU);c.fill();c.stroke();
  c.fillStyle='rgba(235,250,255,.45)';c.beginPath();c.ellipse(X(-2),y-24-bob,13,2.4,0,0,TAU);c.fill();
  leg(-15,-15,sw*.65,15,true);leg(8,-15,-sw2*.65,15,true);
  // head: skull, long snout, pointed ears laid back while running, a jaw that opens to bite
  const hx=17,hy=-29-bob+(run?3:0),jaw=bite>0?Math.sin(Math.min(1,bite)*Math.PI)*.7:0;c.fillStyle='rgba('+f+',.72)';c.strokeStyle='rgba('+C.edge+',.95)';
  c.beginPath();c.moveTo(X(hx-4),y+hy-5);c.lineTo(X(hx-1),y+hy-14+(run?4:0));c.lineTo(X(hx+2),y+hy-6);c.closePath();c.fill();c.stroke();
  c.beginPath();c.ellipse(X(hx+2),y+hy,7,6,0,0,TAU);c.fill();c.stroke();
  c.beginPath();c.moveTo(X(hx+6),y+hy-3);c.lineTo(X(hx+15),y+hy+1);c.lineTo(X(hx+15),y+hy+3);c.lineTo(X(hx+6),y+hy+3);c.closePath();c.fill();c.stroke();
  c.save();c.translate(X(hx+6),y+hy+3);c.rotate(jaw*fl);c.beginPath();c.moveTo(0,0);c.lineTo(8*fl,1);c.lineTo(7*fl,3);c.lineTo(0,3);c.closePath();c.fill();c.stroke();c.restore();
  if(jaw>.15){c.fillStyle='rgba(255,255,255,.95)';for(let i=0;i<3;i++)c.fillRect(X(hx+8+i*2.4)-.6,y+hy+3,1.2,2.4)}
  c.fillStyle='rgba(30,70,170,.9)';c.fillRect(X(hx+14.5)-1.4,y+hy-.5,2.8,2.4);
  c.fillStyle='rgba(255,255,255,1)';c.shadowColor='rgba(180,240,255,1)';c.shadowBlur=reduced?0:6;c.fillRect(X(hx+5)-1.6,y+hy-3,3.2,2.2);c.restore()}
function drawSpiritWolf(p){if(W3.skip===p)return;const W=BEAST.wolf,k=p.rise>0?clamp(1-p.rise/W.rise,0,1):1,run=p.lungeT>0||p.sprint,ph=(p.walk||0)*(run?1.6:1.15),fl=Math.cos(p.moving&&p.moveA!==undefined?p.moveA:p.face)<0?-1:1,bite=p.atkT>0&&p.bite?1-p.atkT/(p.atkDur||.3):0,blink=p.inv>0&&!(p.rise>0)&&Math.floor(G.t*22)%2===0;
  const c=ctx,pul=reduced?.5:.5+.5*Math.sin(G.t*4+p.id);c.save();c.globalCompositeOperation='lighter';const g=c.createRadialGradient(p.x,p.y,2,p.x,p.y,30);g.addColorStop(0,'rgba(130,210,255,'+(.35*k).toFixed(2)+')');g.addColorStop(1,'rgba(130,210,255,0)');c.fillStyle=g;c.beginPath();c.ellipse(p.x,p.y,30,12,0,0,TAU);c.fill();c.restore();
  if(p.lungeT>0&&!reduced)for(let i=3;i>=1;i--)wolfShape(c,p,p.x-Math.cos(p.lungeA||p.face)*i*13,p.y-Math.sin(p.lungeA||p.face)*i*13,fl,.16/i*k,ph,true,0,false);
  if(p.moving&&!reduced&&Math.random()<(run?.7:.3))G.fx.push({k:'p',x:p.x-fl*rnd(10,22),y:p.y-rnd(10,26),vx:-fl*20,vy:-18,t:.45,m:.45,c:'#9fdcff',s:rnd(2,3.5)});
  const sy=.35+.65*k;c.save();c.translate(p.x,p.y);c.scale(1,sy);c.translate(-p.x,-p.y);wolfShape(c,p,p.x,p.y,fl,(.55+.25*pul)*k*(blink?.5:1),ph,run,bite,p.hitT>0);c.restore()}
/* an annoyed enemy (AI.mad): a throbbing red anger mark by its head */
function drawAnnoy(e,size){const s=(1+(reduced?0:Math.max(0,Math.sin(G.t*9))*.35))*size,x=e.x+12*size,y=e.y-58*size;ctx.save();ctx.strokeStyle='#ff3a2a';ctx.lineWidth=2.4*s;ctx.lineCap='round';
  for(const [a,b] of [[-1,-1],[1,-1],[-1,1],[1,1]]){ctx.beginPath();ctx.moveTo(x+a*1.5*s,y+b*5*s);ctx.quadraticCurveTo(x+a*1.5*s,y+b*1.5*s,x+a*5*s,y+b*1.5*s);ctx.stroke()}ctx.restore()}
/* Minions use the same pixel rig as the cast; strong ones are drawn larger. */
const MINION_SIZE=1.4;
function drawMinion(e){const size=e.mob==='strong'?MINION_SIZE:1;
  let anim='idle',f=idleFrame(e.name,G.t+e.ph);
  if(e.stunT>0){anim='hit';f=0}else if(e.wind>0||e.atkShow>0){anim='attack';f=enemyAttackFrame(e)}else if(e.moving){anim='walk';f=walkFrame(e.walk)}
  const dir=dirOf(e.ang),flip=dir===2&&Math.cos(e.ang)<0,mo=motionOf(e,{anim,walk:e.walk,moveA:e.ang,face:e.ang,q:anim==='attack'?f/(ATTACK_N-1):0});
  drawActor(e.name,e,dir,anim,f,flip,0,undefined,undefined,size,mo);hitSpark(e);if(e.annoy&&!(e.stunT>0))drawAnnoy(e,size);
  if(e.flash>0){ctx.globalCompositeOperation='lighter';blit(ctx,e.name,e.x,e.y,dir,anim,f,flip,0,.7,undefined,size,mo);ctx.globalCompositeOperation='source-over'}}
/* The Sage's raised minions (p.risen, synced with the player): drawn as pale, glowing minions in both views. One view
   object per raised minion (by id) keeps its animation and its effect card steady between frames. */
const RISEN_VIEW=new Map();
function risenViews(){const out=[],seen=new Set();for(const q of G.players)for(const o of q.risen||[]){seen.add(o.id);let v=RISEN_VIEW.get(o.id);if(!v){v={risen:1,ph:(o.id*.37)%1,wind:0,stunT:0,flash:0};RISEN_VIEW.set(o.id,v)}
  Object.assign(v,{name:SPECS[o.n]?o.n:'Skeleton',mob:o.s?'strong':'weak',ah:o.s?100:70,x:o.x,y:o.y,r:13,ang:o.a||0,moving:!!o.m,walk:o.w||0,atkShow:o.k||0,up:o.up||0});out.push(v)}
  for(const id of RISEN_VIEW.keys())if(!seen.has(id))RISEN_VIEW.delete(id);return out}
function risenGlow(e){const pul=reduced?.5:.5+.5*Math.sin(G.t*4+e.ph*TAU),c=ctx;c.save();c.globalCompositeOperation='lighter';c.strokeStyle='rgba(190,255,220,'+(.35+.3*pul).toFixed(2)+')';c.lineWidth=2;c.beginPath();c.ellipse(e.x,e.y,e.r+6,(e.r+6)*.45,0,0,TAU);c.stroke();
  if(e.up>0){const k=clamp(e.up/SAGE.raise.rise,0,1);c.fillStyle='rgba(190,255,220,'+(.5*k).toFixed(2)+')';c.beginPath();c.ellipse(e.x,e.y,18+20*(1-k),8+8*(1-k),0,0,TAU);c.fill()}c.restore()}
function drawRisen(e,VX){if(VX&&vxMinion(e)){W3.heroes.push(Object.assign(vxMinionOf(e),{ghost:.72,rise:1-clamp((e.up||0)/SAGE.raise.rise,0,1)}));vxActor(e,risenGlow);return}
  shadow(e.x,e.y,e.r+2);ctx.save();ctx.globalAlpha=e.up>0?.4:.75;drawMinion(e);ctx.globalCompositeOperation='lighter';ctx.globalAlpha=.35;ctx.filter='saturate(0)';drawMinion(e);ctx.restore();risenGlow(e)}
function drawMob(e){
  shadow(e.x,e.y,e.r+2);
  if(e.wind>0){const ctx=vxGround(),R=e.a.range+e.r+12,q=.5+.5*Math.sin(G.t*30);ctx.fillStyle='rgba(240,80,60,.3)';ctx.beginPath();ctx.moveTo(e.x,e.y);ctx.arc(e.x,e.y,R,e.ang-1.2,e.ang+1.2);ctx.closePath();ctx.fill();ctx.strokeStyle='rgba(255,170,120,'+(reduced?.7:.45+.45*q).toFixed(2)+')';ctx.lineWidth=2;ctx.beginPath();ctx.arc(e.x,e.y,R,e.ang-1.2,e.ang+1.2);ctx.stroke()}
  const P={sx:1,sy:1,rot:e.atkShow>0?.14:e.wind>0?-.08:0,dy:(e.wind>0?-3:0)-jumpLift(jumpOf(e))*RIM.h*1.5,arm:e.wind>0?1:0,glow:e.wind>0?.25:0,shake:0,walk:e.moving?1:0,rise:1,tint:0};
  ctx.save();if(e.scrapDown)ctx.globalAlpha=.35;if(e.mob)drawMinion(e);else drawBossSprite(ctx,e,G.t,P);ctx.restore();
  if(e.shieldbearer&&e.guarding&&vxOn())vxShield(e);else if(e.shieldbearer&&e.guarding){ctx.save();ctx.strokeStyle='#9bc5d5';ctx.lineWidth=6;ctx.beginPath();ctx.arc(e.x,e.y-24,e.r+8,e.ang-1.05,e.ang+1.05);ctx.stroke();ctx.restore()}
  if(e.hp<e.maxHp||e.aware)enemyBar(e,e.r*2.8,e.y-e.ah-6,4,e.mob==='strong'?'#e8c95c':'#e8463f');
}
/* what an enemy is doing or is, in a word, and its colour; null for nothing to say */
function combatMark(e){if(e.fleshDown||e.fleshSplit)return null;const s=e.scrapGolem?(e.scrapDown?'BREAK PARTS · '+Math.ceil(e.scrapT||0)+'s':'SCRAP GOLEM'):e.healWind>0?'HEALING · Q TO INTERRUPT':e.exposedT>0?'OPEN':e.brokenT>0?'BROKEN':e.markT>0?'MARKED':e.role==='healer'?'HEALER':e.role==='brute'?'BRUTE':e.role==='rusher'?'RUSHER':e.role==='shooter'?'SHOOTER':e.role==='caster'?'CASTER':e.shieldbearer?'SHIELDBEARER':e.role==='guard'?'GUARD':e.role==='shieldDrone'?'SHIELD DRONE':e.role==='corruptor'?'CORRUPTOR':e.role==='mushroom'?'HEALING MUSHROOM':e.role==='bloater'?(e.fuseT>0?'SPORES':'BLOATER'):e.role==='webber'?'WEBBER':e.role==='stalker'?'STALKER':e.role==='lightbreaker'?'LIGHTBREAKER':e.statusT>0?'STATUS':e.tauntT>0?'TAUNTED':'';return s?[s,e.healWind>0?'#80e5aa':e.exposedT>0?'#ffe27a':'#bcd9ee']:null}
/* tagsOff: third person draws every label itself (pov.js povTags), so the drawing of a body leaves them out */
let tagsOff=false;
function drawCombatMarker(e){if(tagsOff)return;const m=combatMark(e);if(!m)return;const status=m[0];ctx.textAlign='center';ctx.font='700 12px "Barlow","Helvetica Neue",Arial,sans-serif';ctx.lineWidth=3;ctx.strokeStyle='rgba(20,13,7,.9)';ctx.strokeText(status,e.x,e.y-markTop(e)-20);ctx.fillStyle=m[1];ctx.fillText(status,e.x,e.y-markTop(e)-20);if(e.statusT>0&&e.statusType){const t=e.statusType+' '+Math.ceil(e.statusT)+'s';ctx.font='600 10px "Barlow","Helvetica Neue",Arial,sans-serif';ctx.fillStyle='#80eaff';ctx.fillText(t,e.x,e.y-markTop(e)-8)}if(e.tauntT>0){ctx.fillStyle='#ffd166';ctx.fillText('Taunted '+Math.ceil(e.tauntT)+'s',e.x,e.y-markTop(e)-48)}}
/* Who an enemy is coming for. Red means you, pale with a party number means an ally. */
function drawTargetMark(e){if(tagsOff||e.fleshDown||e.scrapDown||!e.aware||!e.targetId)return;const idx=G.players.findIndex(q=>(q.id||0)===e.targetId);if(idx<0)return;const mine=!!G.p&&(G.p.id||0)===e.targetId,x=e.x,y=e.y-markTop(e)-38+Math.sin(G.t*7+e.x*.3)*1.5;ctx.beginPath();ctx.moveTo(x-6,y-4);ctx.lineTo(x+6,y-4);ctx.lineTo(x,y+4);ctx.closePath();ctx.globalAlpha=mine?.95:.5;ctx.fillStyle=mine?'#ff5a4a':'#8fd4ff';ctx.fill();ctx.globalAlpha=1;if(!mine&&G.players.length>1){ctx.font='700 10px "Barlow","Helvetica Neue",Arial,sans-serif';ctx.textAlign='center';ctx.fillStyle='#8fd4ff';ctx.fillText(String(idx+1),x,y-6)}}
/* The Shade: a darkened double wrapped in rising black-violet smoke, with burning eyes above */
function shadeAura(e,front){const t=G.t+(e.ph||0);ctx.save();
  if(!front){const g=ctx.createRadialGradient(e.x,e.y-26,4,e.x,e.y-26,58);g.addColorStop(0,'rgba(70,20,110,.45)');g.addColorStop(1,'rgba(10,0,20,0)');ctx.fillStyle=g;ctx.beginPath();ctx.ellipse(e.x,e.y-26,46,60,0,0,TAU);ctx.fill();
    for(let i=0;i<9;i++){const q=(t*.55+i/9)%1,a=i*2.4+t*.6,x=e.x+Math.sin(a)*(14+q*20),y=e.y-4-q*80,s=(1-q)*9+3;ctx.fillStyle='rgba('+(i%3?'20,8,34':'90,40,150')+','+(.55*(1-q)).toFixed(2)+')';ctx.fillRect(x-s/2,y-s/2,s,s)}
    ctx.strokeStyle='rgba(150,80,230,'+(.35+.2*Math.sin(t*5)).toFixed(2)+')';ctx.lineWidth=2;ctx.beginPath();ctx.ellipse(e.x,e.y+2,26+Math.sin(t*3)*3,9,0,0,TAU);ctx.stroke()}
  else if(!reduced){for(let i=0;i<4;i++){const q=(t*.8+i/4)%1,x=e.x+Math.sin(i*1.7+t*2)*22,y=e.y-20-q*60;ctx.fillStyle='rgba(180,120,255,'+(.5*(1-q)).toFixed(2)+')';ctx.fillRect(x,y,2,2)}}
  ctx.restore()}
function drawRival(e){if(!e.shade)return drawRival0(e);shadeAura(e,false);blitDark=true;try{drawRival0(e)}finally{blitDark=false}shadeAura(e,true);
  shadeGems(e,e.y-104)}
/* its lives as three violet gems over its head */
function shadeGems(e,y){const n=e.lives||1;for(let i=0;i<3;i++){const x=e.x-14+i*14;ctx.fillStyle='#1a0e24';ctx.fillRect(x-5,y-5,10,10);ctx.fillStyle=i<n?(n===1?'#ff5a7a':'#b07aff'):'#3a2f5a';ctx.fillRect(x-3,y-3,6,6)}}
/* On the ground under a rival: a gold ring for an elite, and the part a wind-up is about to hit. k (voxel): how far along the wind-up is */
function foeGround(e,k){const ctx=vxGround(),VX=vxOn();
  if(e.elite){ctx.strokeStyle='rgba(232,201,92,'+(.5+.3*Math.sin((G.t+e.ph)*4)).toFixed(2)+')';ctx.lineWidth=VX?3:2;ctx.beginPath();if(VX)ctx.arc(e.x,e.y,e.r+10,0,TAU);else ctx.ellipse(e.x,e.y+2,e.r+7,(e.r+7)*.5,0,0,TAU);ctx.stroke()}
  if(e.wind>0){const R=e.a.range+e.r+12,q=.5+.5*Math.sin(G.t*30);ctx.fillStyle='rgba(240,80,60,.3)';ctx.beginPath();ctx.moveTo(e.x,e.y);ctx.arc(e.x,e.y,R,e.ang-1.2,e.ang+1.2);ctx.closePath();ctx.fill();if(k>0){ctx.fillStyle='rgba(255,110,70,.35)';ctx.beginPath();ctx.moveTo(e.x,e.y);ctx.arc(e.x,e.y,R*k,e.ang-1.2,e.ang+1.2);ctx.closePath();ctx.fill()}ctx.strokeStyle='rgba(255,170,120,'+(reduced?.7:.45+.45*q).toFixed(2)+')';ctx.lineWidth=2;ctx.beginPath();ctx.arc(e.x,e.y,R,e.ang-1.2,e.ang+1.2);ctx.stroke()}}
/* markUp: how high over its feet a block villain's marks sit; 0 for everyone else, who use the height of their picture */
let markUp=0;const markTop=e=>markUp||e.ah||74;
function drawRival0(e){
  if(e.art)return drawMob(e);
  if(e.vill){drawKitActor(e,e.moving,e.walk,e.ang,{key:KIT_OF[e.name]});enemyBar(e,56,e.y-74,5,'#ff4a6a');return}
  shadow(e.x,e.y,e.r);
  foeGround(e,0);
  let anim='idle',f=Math.floor((G.t+e.ph)*2.4)%2;
  if(e.castT>0){anim='cast';f=e.castT>.15?0:1}else if(e.guarding&&!e.moving){anim='guard';f=0}else if(e.wind>0||e.atkShow>0){anim='attack';f=enemyAttackFrame(e)}else if(e.moving){anim='walk';f=walkFrame(e.walk)}
  const dir=dirOf(e.ang),flip=dir===2&&Math.cos(e.ang)<0,mo=motionOf(e,{anim,walk:e.walk,moveA:e.ang,face:e.ang,q:anim==='attack'?f/(ATTACK_N-1):0});
  drawActor(e.name,e,dir,anim,f,flip,0,undefined,undefined,1,mo);hitSpark(e);
  if(e.flash>0&&!smFlatOn(e.name,true)){ctx.globalCompositeOperation='lighter';blit(ctx,e.name,e.x,e.y,dir,anim,f,flip,0,.7,undefined,1,mo);ctx.globalCompositeOperation='source-over'}
  if(e.hp<e.maxHp||e.aware)enemyBar(e,e.r*2.8,e.y-74,4,e.elite?'#e8c95c':'#e8463f');
}
/* Ability aim and cast, drawn by aim type: a crosshair on a target, a ring on a spot, a line, or a
   ring around you. While it casts: a tracer, a thrown orb, a beam or a closing ring. */
/* the pieces of mirror round a jester who holds a copy, in the colour of what she copied (flat view) */
function copyShards(q,col){ctx.save();ctx.fillStyle='rgba('+col+',.9)';ctx.strokeStyle='#f4fcff';ctx.lineWidth=1;for(let i=0;i<4;i++){const a=(reduced?0:G.t*2.2)+i*TAU/4,x=q.x+Math.cos(a)*26,y=q.y-2+Math.sin(a)*11;ctx.beginPath();ctx.moveTo(x,y-7);ctx.lineTo(x+4,y);ctx.lineTo(x,y+6);ctx.lineTo(x-3,y-1);ctx.closePath();ctx.fill();ctx.stroke()}ctx.restore()}
function drawAbility(q){const ab=abilityOf(q);if(!ab)return;if(q.cop&&!vxHero(q))copyShards(q,ab.col);if(vxHero(q)){vxAbility(q,ab);return}const a=q.abil,c=q.abilCast,spin=reduced?0:G.t*2.4,col=abCol(q,ab),rgba=o=>'rgba('+col+','+o+')',mine=q===G.p;
  ctx.save();ctx.lineWidth=2;
  const ring=(x,y,r,o,dash)=>{ctx.setLineDash(dash?[6,6]:[]);ctx.lineDashOffset=-spin*8;ctx.strokeStyle=rgba(o);ctx.fillStyle=rgba(o*.14);ctx.beginPath();ctx.ellipse(x,y,r,r*.55,0,0,TAU);ctx.fill();ctx.stroke()};
  const cross=(x,y)=>{const R=22+Math.sin(G.t*6)*2;ctx.setLineDash([]);ctx.strokeStyle=rgba(.9);ctx.beginPath();ctx.arc(x,y,R,0,TAU);ctx.stroke();for(let i=0;i<4;i++){const t=spin+i*TAU/4;ctx.beginPath();ctx.moveTo(x+Math.cos(t)*(R-8),y+Math.sin(t)*(R-8));ctx.lineTo(x+Math.cos(t)*(R+8),y+Math.sin(t)*(R+8));ctx.stroke()}};
  const lineTo=(x,y,o,w)=>{ctx.strokeStyle=rgba(o);ctx.lineWidth=w||2;ctx.beginPath();ctx.moveTo(q.x,q.y-24);ctx.lineTo(x,y);ctx.stroke()};
  if(a){
    if(a.aim==='foe'){cross(a.x,a.y-30);ctx.setLineDash([4,6]);lineTo(a.x,a.y-30,.35)}
    else if(a.aim==='grab'){ring(a.x,a.y,20,.8)}
    else if(a.aim==='ally'){const x=a.x,y=a.y-82;ctx.fillStyle=rgba(.9);ctx.fillRect(x-3,y-9,6,18);ctx.fillRect(x-9,y-3,18,6);ring(a.x,a.y,24,.7)}
    else if(a.aim==='spot'){const pt=mine?clampRange(q,abilAim(q),ab.range):a;ring(pt.x,pt.y,ab.r,.85,true);ring(q.x,q.y,ab.range,.16,false)}
    if(mine&&touchMode&&!q.pov&&!aimLock&&(a.aim==='spot'||a.aim==='line'||ab.fx==='hurl'||ab.fx==='blitz')){ctx.setLineDash([]);ctx.font='700 11px "Barlow","Helvetica Neue",Arial,sans-serif';ctx.textAlign='center';ctx.lineWidth=3;ctx.strokeStyle='rgba(20,13,7,.9)';const t='Aim with the stick';ctx.strokeText(t,q.x,q.y+22);ctx.fillStyle=rgba(1);ctx.fillText(t,q.x,q.y+22)}
    if(a.aim==='line'){let ang=a.a;if(mine){const m=abilAim(q);ang=Math.atan2(m.y-q.y,m.x-q.x)}const x=q.x+Math.cos(ang)*ab.len,y=q.y+Math.sin(ang)*ab.len,k=abilCharge(a,ab);ctx.setLineDash([8,6]);ctx.lineDashOffset=-spin*10;ctx.lineCap='round';lineTo(x,y-24,.25+.6*k,ab.w*.4+k*4)}
    else{const k=abilCharge(a,ab),pulse=.5+.5*Math.sin(G.t*5);
      if(ab.fx==='dual'){ring(q.x,q.y,26+3*pulse,.8);ring(q.x,q.y,40+6*pulse,.35,true);if(!reduced&&Math.random()<.5)feetP(q,'#b47cff')}
      else if(ab.fx==='brace')ring(q.x,q.y,ab.r,.55+.3*pulse);
      else if(ab.fx==='roar')ring(q.x,q.y,ab.r*(.4+.6*pulse),.4);
      else if(ab.fx==='push')ring(q.x,q.y,ab.r+ab.grow*k,.5+.4*k,k<1);
      else if(ab.fx==='decoy'){blit(ctx,q.char,a.x,a.y,0,'idle',Math.floor(G.t*2)%2,false,0,.45,q.weapon);ring(a.x,a.y,ab.r,.35,true)}
      else if(ab.fx==='blitz'&&q.moving){for(let i=1;i<4;i++){ctx.globalAlpha=.25/i;blit(ctx,q.char,q.x-Math.cos(q.moveA||0)*i*14,q.y-Math.sin(q.moveA||0)*i*14,dirOf(q.moveA||0),'walk',walkFrame(q.walk),Math.cos(q.moveA||0)<0,0,undefined,q.weapon)}ctx.globalAlpha=1}
      else if(ab.fx==='titan')ring(q.x,q.y,40,.4+.3*pulse);
      else if(ab.fx==='magnet'){ring(q.x,q.y,ab.r,.3+.12*pulse);ctx.setLineDash([]);ctx.lineCap='round';for(let i=0;i<(reduced?8:20);i++){const an=i*2.4,u=reduced?.5:(G.t*.9+i*.37)%1,r0=ab.r*(1-u),r1=Math.max(16,r0-34);ctx.lineWidth=2+u*2;ctx.strokeStyle=rgba(.25+.6*u);ctx.beginPath();ctx.moveTo(q.x+Math.cos(an)*r0,q.y+Math.sin(an)*r0*.55);ctx.lineTo(q.x+Math.cos(an)*r1,q.y+Math.sin(an)*r1*.55);ctx.stroke()}
        const g=ctx.createRadialGradient(q.x,q.y-30,1,q.x,q.y-30,20+4*pulse);g.addColorStop(0,'rgba(255,255,255,.95)');g.addColorStop(.35,rgba(.8));g.addColorStop(1,rgba(0));ctx.fillStyle=g;ctx.beginPath();ctx.arc(q.x,q.y-30,24,0,TAU);ctx.fill();
        for(let i=0,n=q.mg||0;i<n;i++){const an=(reduced?0:G.t*4.6)+i*TAU/n,x=q.x+Math.cos(an)*36,y=q.y-30+Math.sin(an)*15;ctx.fillStyle='rgba(255,120,80,.45)';ctx.beginPath();ctx.arc(x,y,6,0,TAU);ctx.fill();ctx.fillStyle='#fff0d8';ctx.beginPath();ctx.arc(x,y,2.6,0,TAU);ctx.fill()}}
      else if(ab.fx==='raise')ring(q.x,q.y,ab.r,.18+.1*pulse,true)}}
  if(c&&c.fly&&ab.shot)drawAbilityShot(q,ab,c,rgba);
  else if(c){const k=1-clamp(c.t/c.m,0,1);ctx.setLineDash([]);
    /* Ranged kinds gather power at the hand before launching; the rest close in on the target. */
    if(ab.shot){const hx=q.x+Math.cos(q.face||0)*16,hy=q.y-SHOT_Y+Math.sin(q.face||0)*10;ctx.fillStyle=rgba(.25+.5*k);ctx.beginPath();ctx.arc(hx,hy,4+k*7,0,TAU);ctx.fill();ctx.strokeStyle=rgba(.6);ctx.beginPath();ctx.arc(hx,hy,14*(1-k)+5,0,TAU);ctx.stroke();
      if(c.aim==='foe'||c.aim==='line'){ctx.setLineDash([3,7]);const tx=c.aim==='foe'?c.x:q.x+Math.cos(c.a)*ab.len,ty=(c.aim==='foe'?c.y:q.y+Math.sin(c.a)*ab.len)-SHOT_Y;lineTo(tx,ty,.15+.3*k,1)}}
    else if(c.aim==='foe'||c.aim==='ally'){lineTo(c.x,c.y-30,.3+.6*k,1+k*3);ctx.strokeStyle=rgba(.3+.6*k);ctx.beginPath();ctx.arc(c.x,c.y-30,30*(1-k)+6,0,TAU);ctx.stroke()}
    else{const r=(ab.r||60)*(1-k)+20;ring(q.x,q.y,r,.3+.6*k)}}
  ctx.restore()}
const riderOf=w=>w.pet==='wolf'&&G.players.find(q=>(q.id||1)===w.owner&&q.rw>0);
/* A flying ability projectile, drawn by kind. px, py: where it is on the ground; it flies at hand height. */
function drawAbilityShot(q,ab,c,rgba){const x=c.px,y=c.py-SHOT_Y,a=c.a||0,kind=ab.shot.kind,col='rgb('+ab.col+')';ctx.save();ctx.setLineDash([]);ctx.lineCap='round';
  const glow=r=>{const g=ctx.createRadialGradient(x,y,1,x,y,r);g.addColorStop(0,rgba(.75));g.addColorStop(1,rgba(0));ctx.fillStyle=g;ctx.beginPath();ctx.arc(x,y,r,0,TAU);ctx.fill()};
  if(kind==='bullet'){glow(14);ctx.strokeStyle=rgba(.5);ctx.lineWidth=4;ctx.beginPath();ctx.moveTo(x-Math.cos(a)*26,y-Math.sin(a)*26);ctx.lineTo(x,y);ctx.stroke();ctx.strokeStyle='#fff8e0';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(x-Math.cos(a)*10,y-Math.sin(a)*10);ctx.lineTo(x,y);ctx.stroke()}
  else if(kind==='bolt'){glow(18);ctx.fillStyle=col;ctx.beginPath();ctx.arc(x,y,6,0,TAU);ctx.fill();ctx.strokeStyle='#ffffff';ctx.lineWidth=1.5;for(let i=0;i<3;i++){const t=(reduced?i:G.t*20+i)*2.1;ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x+Math.cos(t)*12,y+Math.sin(t)*12);ctx.stroke()}}
  else if(kind==='spear'){glow(16);ctx.translate(x,y);ctx.rotate(a);ctx.fillStyle=col;ctx.beginPath();ctx.moveTo(14,0);ctx.lineTo(-10,-4);ctx.lineTo(-16,0);ctx.lineTo(-10,4);ctx.closePath();ctx.fill();ctx.fillStyle='#ffffff';ctx.fillRect(0,-1,10,2);ctx.strokeStyle=rgba(.35);ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(-16,0);ctx.lineTo(-40,0);ctx.stroke()}
  else if(kind==='hook'){ctx.strokeStyle=rgba(.85);ctx.lineWidth=2;ctx.setLineDash([4,3]);ctx.beginPath();ctx.moveTo(q.x,q.y-SHOT_Y);ctx.lineTo(x,y);ctx.stroke();ctx.setLineDash([]);ctx.translate(x,y);ctx.rotate(a);ctx.strokeStyle='#e8ecf4';ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(-4,0);ctx.lineTo(6,0);ctx.arc(6,5,5,-Math.PI/2,Math.PI*.7);ctx.stroke()}
  else{/* lob: an arcing orb (or the character's bottle) with its shadow and the landing ring */const h=Math.sin(c.lt*Math.PI)*130,oy=c.py-SHOT_Y-h;if(ab.thrown==='flask'){ctx.fillStyle='rgba(10,14,20,.3)';ctx.beginPath();ctx.ellipse(c.px,c.py+2,8,3,0,0,TAU);ctx.fill();ctx.strokeStyle=rgba(.6);ctx.lineWidth=2;ctx.setLineDash([6,6]);ctx.beginPath();ctx.ellipse(c.x,c.y,ab.r,ab.r*.55,0,0,TAU);ctx.stroke();ctx.setLineDash([]);drawFlask(c.px,oy,c.lt*TAU*2.5,ab.col,1.5);ctx.restore();return}ctx.fillStyle='rgba(10,14,20,.3)';ctx.beginPath();ctx.ellipse(c.px,c.py+2,8,3,0,0,TAU);ctx.fill();
    ctx.strokeStyle=rgba(.6);ctx.lineWidth=2;ctx.setLineDash([6,6]);ctx.beginPath();ctx.ellipse(c.x,c.y,ab.r,ab.r*.55,0,0,TAU);ctx.stroke();ctx.setLineDash([]);
    const g=ctx.createRadialGradient(c.px,oy,1,c.px,oy,16);g.addColorStop(0,rgba(.8));g.addColorStop(1,rgba(0));ctx.fillStyle=g;ctx.beginPath();ctx.arc(c.px,oy,16,0,TAU);ctx.fill();ctx.fillStyle=col;ctx.beginPath();ctx.arc(c.px,oy,6,0,TAU);ctx.fill();ctx.fillStyle='#ffffff';ctx.fillRect(c.px-1,oy-4,2,2)}
  ctx.restore()}
/* In-game banner, game style: a ribbon plate with gold (or red, for danger) edges and diamond ends that
   snaps open, a shine across the title, then a fade at the end. b: {a: title, b: subtitle, t: time left}. */
const BANNER_DANGER=/arriv|boss|web|possess|storm|danger|ambush|swarm|wave|warning/i;
/* where the banner stands on the page, so the fps meter can step below it (effects3d.js fpsTick) */
const BANNER_AT={l:0,r:0,t:0,b:0,at:-9e9};
function drawBanner(b,cx,cy,small){if(!b.m0||b.t>b.m0)b.m0=b.t;const age=b.m0-b.t,open=reduced?1:clamp(age/.28,0,1),fade=clamp(b.t/.5,0,1)*open,danger=BANNER_DANGER.test((b.a||'')+' '+(b.b||'')),fs=small?touchMode?22:40:44,sub=small?touchMode?13:24:26;
  /* words alone on a dark patch that fades out to both sides, with a thin line under them */
  ctx.save();ctx.globalAlpha*=fade;ctx.textAlign='center';ctx.font='700 '+sub+'px '+UI_FONT;const u=uiShrink(sub),sw=ctx.measureText(b.b||'').width;ctx.font='700 '+fs+'px '+UI_FONT;const f=fs*uiShrink(fs),tw=Math.max(ctx.measureText(b.a||'').width,sw),w=Math.min(W-24,tw+f*6)*(.7+.3*open),h=f+(b.b?sub*u+8:0)+f*.8,x=cx-w/2,y=cy-h*.55,ty=y+f*1.2;
  {const m=ctx.getTransform();BANNER_AT.l=(x*m.a+m.e)/dpr;BANNER_AT.r=((x+w)*m.a+m.e)/dpr;BANNER_AT.t=(y*m.d+m.f)/dpr;BANNER_AT.b=((y+h)*m.d+m.f)/dpr;BANNER_AT.at=performance.now()}
  const g=(c,a)=>{const l=ctx.createLinearGradient(x,0,x+w,0);l.addColorStop(0,'rgba('+c+',0)');l.addColorStop(.5,'rgba('+c+','+a+')');l.addColorStop(1,'rgba('+c+',0)');return l};ctx.fillStyle=g('6,7,9',.62);ctx.fillRect(x,y,w,h);ctx.fillStyle=g(danger?'255,90,78':'232,238,248',.75);ctx.fillRect(x,y,w,1);ctx.fillRect(x,y+h-1,w,1);
  ctx.fillStyle=danger?'#ffb0a6':'#f3f5f8';ctx.fillText(b.a||'',cx,ty,W-24);if(b.b){ctx.font='600 '+sub+'px '+UI_FONT;ctx.fillStyle=danger?'#ffd0c8':'#cfd5df';ctx.fillText(b.b,cx,ty+sub*u+5,W-24)}ctx.restore()}
/* Life bar with the enemy's level beside it */
function enemyBar(e,w,y,h,col){if(tagsOff)return;ctx.fillStyle='rgba(20,13,7,.8)';ctx.fillRect(e.x-w/2,y,w,h);ctx.fillStyle=col;ctx.fillRect(e.x-w/2,y,w*Math.max(0,e.hp/e.maxHp),h);
  ctx.font='700 9px "Barlow","Helvetica Neue",Arial,sans-serif';ctx.textAlign='right';ctx.lineWidth=3;ctx.strokeStyle='rgba(20,13,7,.9)';const t='LVL '+enemyLevel(e);ctx.strokeText(t,e.x-w/2-3,y+h);ctx.fillStyle='#f2ecd8';ctx.fillText(t,e.x-w/2-3,y+h)}
/* Boss animation: the art is cut into a grid of cells, and each cell is moved by the monster's style and current pose. */
function bossPose(e){
  const P={sx:1,sy:1,rot:0,dy:0,arm:0,glow:0,shake:0,walk:0,rise:1,tint:0},k=(d)=>clamp(1-e.actT/d,0,1);
  switch(e.act){
    case'rise':P.rise=k(.95);P.sy=.82+.18*P.rise;P.sx=1.14-.14*P.rise;P.arm=P.rise>.65?(P.rise-.65)/.35:0;P.shake=1.5*(1-P.rise);break;
    case'walk':P.walk=e.moving?1:0;break;
    case'slam':{const q=k(.5),snap=q>.8?(1-q)/.2:1;P.sy=1+.13*q*snap;P.sx=1-.09*q*snap;P.dy=-13*q*snap;P.arm=q*snap;P.glow=q*.35;break}
    case'aim':{const q=k(.7);P.sy=1-.15*q;P.sx=1+.1*q;P.rot=-.13*q;P.glow=q*.6;P.shake=q*1.6;break}
    case'charge':P.sy=.9;P.sx=1.13;P.rot=.24;P.walk=2.6;P.glow=.3;break;
    case'nova':{const q=k(.6);P.sx=P.sy=1+.15*q;P.arm=q;P.glow=q;P.shake=q*1.3;break}
    case'call':{const q=k(.5);P.sy=1+.08*Math.sin(q*Math.PI);P.arm=Math.sin(q*Math.PI);P.rot=Math.sin(G.t*30)*.03;P.shake=1.5;P.glow=.25;break}
  }
  if(e.recover>0){const r=e.recover/.3;P.sy*=1-.24*r;P.sx*=1+.2*r;P.arm=0}
  if(e.release>0){const r=e.release/.25;P.sx*=1-.1*r;P.sy*=1-.1*r}
  if(e.recoil>0){P.rot-=.035*(e.recoil/.16);P.sx*=1-.02}
  if(e.hp!==undefined&&e.hp<e.maxHp*.5)P.tint=.1+.08*Math.sin(G.t*7);
  return P;
}
function paintBossCells(c,art,h,st,tm,P,seed,extra){
  const a=bossArt(art),big=Math.max(1,h/150)/* the steps of a tall one are longer */,k=h/a.h,w=a.w*k,cols=12,rows=16,cw=a.w/cols,ch=a.h/rows,dw=w/cols,dh=h/rows,tq=tm,SOFT=.5;
  const walk=P.walk,ph=(seedPhase(seed)+tq*(walk?3.2*st.rate*(walk>1?1.7:1):0));
  for(let r=0;r<rows;r++)for(let q=0;q<cols;q++){
    const u=(q+.5)/cols,v=(r+.5)/rows;let dx=0,dy=0;
    if(st.step&&walk){const w2=clamp((v-st.legV)/(1-st.legV),0,1),left=u<.5,sn=Math.sin(ph);
      dy-=Math.max(0,left?sn:-sn)*st.step*SOFT*w2*Math.min(walk,1.5);dx+=(left?sn:-sn)*st.step*.5*SOFT*w2;
      dy+=(v<st.legV?Math.abs(sn)*-st.bob*1:0);if(st.sway)dx+=sn*st.sway*h*(1-v)}
    else if(st.bob)dy+=Math.sin(tq*2.4+seed)*st.bob*.45*(1-v);
    if(st.jitter&&walk&&v>st.legV)dx+=Math.sin(tq*14+q*1.3)*st.jitter*SOFT;
    if(st.float)dy+=Math.sin(tq*2.3+seed)*st.float-st.float;
    if(st.wave){const am=st.wave*SOFT*(v*v+.08)*(1+P.glow*.5);dx+=Math.sin(v*st.waveK-tq*3.2+u*2)*am;dy+=Math.cos(u*6+tq*2.2)*am*.2}
    if(st.radial){const ux=u-.5,uy=v-.5,d=Math.hypot(ux,uy),an=Math.atan2(uy,ux),edge=clamp((d-.26)/.24,0,1);const wr=Math.sin(an*5+tq*3.4)*st.radial*SOFT*edge;dx+=Math.cos(an+1.57)*wr;dy+=Math.sin(an+1.57)*wr}
    if(st.arms&&P.arm){const side=clamp((Math.abs(u-.5)-.16)/.3,0,1),band=clamp(1-Math.abs(v-.4)/.28,0,1);dy-=P.arm*st.arms*side*band;dx+=(u<.5?-1:1)*P.arm*st.arms*.3*side*band}
    dx*=big;dy*=big;if(extra){const o=extra(u,v,q,r);dx+=o[0];dy+=o[1];if(o[2]!==undefined)c.globalAlpha=o[2]}
    c.drawImage(a.img,a.x+q*cw,a.y+r*ch,cw,ch,-w/2+q*dw+dx-.4,-h+r*dh+dy-.4,dw+.9,dh+.9);
  }
}
const seedPhase=s=>s*7.3;
/* Whole-body motion for bosses, like the characters: breathing at rest, a bob and a squash on each step, a lean into
   movement, a crouch to wind up, a lunge to strike, a snap back when hit and a wobble when staggered. Every value eases
   toward its target, so the picture moves smoothly instead of jumping between poses. */
function bossBody(e,P,h,t){const b=e._b||(e._b={dx:0,dy:0,rot:0,sx:1,sy:1,t:G.t}),dt=clamp(G.t-b.t,0,.1);b.t=G.t;
  let dx=0,dy=0,rot=0,sx=1,sy=1;const ph=(e.walk||0)*.31*BOSS_RATE(e);
  if(e.moving||P.walk){const s=Math.sin(ph*2);dy=-Math.abs(Math.sin(ph))*h*.035;sy=1-.035*Math.max(0,Math.cos(ph*2));sx=1+.02*Math.max(0,Math.cos(ph*2));rot=.06+s*.02}
  else{const br=Math.sin(t*2.1+(e.ph||0));sy=1+.022*br;sx=1-.012*br;dy=-br*h*.006}
  if(e.wind>0||P.arm>0||(e.tel&&!e.tel.done)){sy*=.9;sx*=1.07;rot-=.11;dy+=h*.02}
  if(e.atkShow>0||e.release>0){sy*=1.08;sx*=.95;rot+=.15;dx+=h*.08}
  if(e.flash>0||e.recoil>0){rot-=.09;dx-=h*.04;sx*=1.03}
  if((e.staggerT||0)>0){rot+=Math.sin(t*16)*.12;sy*=.92;dy+=h*.03}
  if(e.act==='final'){const q=Math.sin(t*30)*.02;sx*=1.06+q;sy*=1.06-q;rot+=Math.sin(t*22)*.04}
  const k=1-Math.exp(-dt*14);b.dx+=(dx-b.dx)*k;b.dy+=(dy-b.dy)*k;b.rot+=(rot-b.rot)*k;b.sx+=(sx-b.sx)*k;b.sy+=(sy-b.sy)*k;return b}
/* where each boss's picture stands (tools/body-pictures.html, c.foot): how far its middle on the ground is above the picture's lower edge, and beside its middle, in
   parts of its height. Under 0 it hangs in the air */
const BOSS_STAND={'Crystal Scurrier':[.13,0],'Gloom Eye':[.03,0],'Banshee Phantasm':[.09,-.01],'Chitin Horror':[.12,-.01],'Spore Brute':[.095,.02],'Flesh Amalgam':[.08,.02],'Rusted Ghoul':[.045,.11],'Cyber Dread':[-.06,.18],'Void Weaver':[.05,.06],'Nameless King':[.08,.01]},bossStand=n=>BOSS_IMG[n]&&BOSS_STAND[n]||[0,0];
function drawBossSprite(c,e,t,only){
  if(!ATLAS.complete||!ATLAS.naturalWidth)return;const aura=!!AURA[e.art]&&!only;
  if(aura)drawBossAura(c,e,false);
  const st=BOSS_STYLE[STYLE_OF[e.art]],P=only||bossPose(e),h=e.ah,seed=e.ph||0;
  const target=(e.act==='charge'?Math.cos(e.ang)<0:G.p&&G.p.x<e.x)?-1:1;e.fs=(e.fs===undefined?target:e.fs+(target-e.fs)*.14);
  const tx=Math.abs(e.fs)<.25?(e.fs<0?-.25:.25):e.fs;
  const sh=P.shake?[rnd(-P.shake,P.shake),rnd(-P.shake,P.shake)]:[0,0];
  c.save();c.translate(e.x+sh[0],e.y+4+sh[1]+h*bossStand(e.art)[0]/* its front legs stand nearer to you than its middle */);c.imageSmoothingEnabled=true;
  if(P.rise<1){const w=h*2;c.beginPath();c.rect(-w,-h*1.6,w*2,h*1.6+6);c.clip();c.translate(0,h*(1-P.rise)*.95)}
  c.scale(tx,1);c.rotate(P.rot);c.scale(P.sx,P.sy);c.translate(h*bossStand(e.art)[1],P.dy);
  if(!only&&e.kind==='boss'){const b=bossBody(e,P,h,t);c.translate(b.dx,b.dy);c.rotate(b.rot);c.scale(b.sx,b.sy)}
  // walk phase follows distance walked, so feet match ground speed
  const tm=(e.walk||0)*.31+0*t;
  const anim=(ca,extra)=>paintBossCells(ca,e.art,h,st,P.walk?tm:t,P,seed,extra);
  anim(c);
  if(e.flash>0||P.glow>0||P.tint>0){c.globalCompositeOperation='lighter';c.globalAlpha=Math.min(.9,(e.flash>0?.7:0)+P.glow*.32+P.tint);anim(c);c.globalCompositeOperation='source-over';c.globalAlpha=1}
  c.restore();
  if(aura)drawBossAura(c,e,true);
}
function drawBoss(e){
  // a boss with a block body (vxBossDraw) only has its warnings painted here: no picture, shadow or back-eye glow
  const blk=W3.skip&&W3.skip.boss===e;
  if(e.act==='final'&&e.fin)drawFinal(e);
  if(!e.buried&&!blk)shadow(e.x,e.y,(e.r+8)*(e.act==='rise'?clamp(1-e.actT/.95,.2,1):1));
  if((e.kit||G.stage)===9&&G.arena){const a=G.arena,ctx=vxGround();ctx.save();ctx.strokeStyle=e.unmakeT>0?'rgba(190,120,255,.9)':'rgba(120,80,170,.55)';ctx.lineWidth=e.unmakeT>0?5:2;ctx.setLineDash(e.unmakeT>0?[8,7]:[]);ctx.beginPath();ctx.arc(a.x,a.y,a.r,0,TAU);ctx.stroke();ctx.restore();
    for(const p of G.players){const t=tetherTarget(p);if(!t||((p.id||1)>(t.id||1)&&t.id))continue;const d=dist(p,t),bad=d<WEAVER.min||d>WEAVER.max;ctx.save();ctx.strokeStyle=bad?'rgba(255,90,120,.8)':'rgba(200,160,255,.72)';ctx.lineWidth=bad?4:2.5;ctx.setLineDash([7,5]);ctx.beginPath();ctx.moveTo(p.x,p.y-22);ctx.lineTo(t.x,(t.y||p.y)-22);ctx.stroke();ctx.setLineDash([]);ctx.fillStyle=bad?'#ff7088':'#caa8ff';ctx.beginPath();ctx.arc(p.x,p.y-22,4,0,TAU);ctx.fill();if(!t.id){ctx.beginPath();ctx.arc(t.x,t.y,10,0,TAU);ctx.stroke();ctx.restore();}else ctx.restore()}}
  if((e.kit||G.stage)===4&&(e.phase||0)<2){const a=e.ang||0,r=e.r+18;ctx.save();ctx.strokeStyle='#f6ca83';ctx.lineWidth=5;ctx.beginPath();ctx.arc(e.x,e.y,r,a-Math.PI/2,a+Math.PI/2);ctx.stroke();ctx.strokeStyle='#8ff0b0';ctx.lineWidth=3;ctx.beginPath();ctx.arc(e.x,e.y,r,a+Math.PI/2,a+3*Math.PI/2);ctx.stroke();ctx.restore()}
  if(e.rustField){ctx.save();ctx.strokeStyle='rgba(220,140,75,.65)';ctx.lineWidth=4;ctx.setLineDash([9,7]);ctx.beginPath();ctx.arc(e.x,e.y,e.r+32,0,TAU);ctx.stroke();ctx.restore()}
  if(e.cyberShield){const p=.5+.5*Math.sin(G.t*6);ctx.save();ctx.globalCompositeOperation='lighter';ctx.strokeStyle='rgba(145,230,255,'+(.55+.3*p).toFixed(2)+')';ctx.lineWidth=6;ctx.beginPath();ctx.arc(e.x,e.y-28,e.r+32,G.t*1.8,G.t*1.8+Math.PI*1.35);ctx.stroke();ctx.strokeStyle='rgba(255,96,120,.55)';ctx.lineWidth=2;ctx.beginPath();ctx.arc(e.x,e.y-28,e.r+44,-G.t*.9,-G.t*.9+Math.PI*1.5);ctx.stroke();ctx.font='700 12px "Barlow","Helvetica Neue",Arial,sans-serif';ctx.textAlign='center';ctx.lineWidth=3;ctx.strokeStyle='#101820';ctx.strokeText('SHIELDED · HACK TERMINALS',e.x,e.y-e.ah-52);ctx.fillStyle='#b8f4ff';ctx.fillText('SHIELDED · HACK TERMINALS',e.x,e.y-e.ah-52);ctx.restore()}
  /* One telegraph renderer for every boss attack: the marked area fills as the timer runs out. */
  if(e.tel){const ctx=vxGround(),q=clamp(1-(e.actT||0)/e.tel.dur,0,1);
    if(e.tel.k==='threads'){ctx.save();ctx.globalCompositeOperation='lighter';for(const t of e.tel.threads||e.threads||[]){ctx.strokeStyle=t.cut?'rgba(145,255,190,.6)':'rgba(180,120,255,'+(.35+.45*q).toFixed(2)+')';ctx.lineWidth=t.cut?4:WEAVER.threadW*2;ctx.setLineDash(t.cut?[]:[10,8]);ctx.beginPath();ctx.moveTo(t.x1,t.y1);ctx.lineTo(t.x2,t.y2);ctx.stroke()}ctx.restore()}
    else if(e.tel.k==='voidOrb'){const t=G.players.find(o=>(o.id||1)===e.orbTarget);if(t){ctx.save();ctx.strokeStyle='rgba(180,120,255,'+(.45+.4*q).toFixed(2)+')';ctx.lineWidth=3;ctx.setLineDash([5,6]);ctx.beginPath();ctx.arc(t.x,t.y-22,24+q*12,0,TAU);ctx.stroke();ctx.restore()}}
    else if(e.tel.k==='cyberGrid'){ctx.save();ctx.globalCompositeOperation='lighter';ctx.strokeStyle='rgba(255,85,115,'+(.35+.55*q).toFixed(2)+')';ctx.lineWidth=CYBER.gridW*2;for(let i=0;i<3;i++){const l=cyberLine(e,i,q);ctx.beginPath();ctx.moveTo(l.x1,l.y1);ctx.lineTo(l.x2,l.y2);ctx.stroke()}ctx.strokeStyle='#d8f8ff';ctx.lineWidth=3;for(let i=0;i<3;i++){const l=cyberLine(e,i,q);ctx.beginPath();ctx.moveTo(l.x1,l.y1);ctx.lineTo(l.x2,l.y2);ctx.stroke()}ctx.restore()}
    else if(e.tel.k==='missileLock'){const t=G.players.find(o=>(o.id||1)===e.lockId);if(t){ctx.save();ctx.strokeStyle='rgba(255,90,110,'+(.45+.4*q).toFixed(2)+')';ctx.lineWidth=3;ctx.setLineDash([8,7]);ctx.beginPath();ctx.moveTo(e.x,e.y-30);ctx.lineTo(t.x,t.y-30);ctx.stroke();ctx.setLineDash([]);ctx.font='700 12px "Barlow","Helvetica Neue",Arial,sans-serif';ctx.textAlign='center';ctx.lineWidth=3;ctx.strokeStyle='#151018';ctx.strokeText('MISSILE LOCK',t.x,t.y-94);ctx.fillStyle='#ff96a0';ctx.fillText('MISSILE LOCK',t.x,t.y-94);ctx.restore()}}
    else if(e.tel.k==='cone'){const half=e.tel.half||.5,rust=e.act==='ghoulCleave';ctx.save();ctx.globalAlpha=.16+.3*q;ctx.fillStyle=rust?'#e5aa70':'#90e0ff';ctx.beginPath();ctx.moveTo(e.x,e.y);ctx.arc(e.x,e.y,e.tel.r,e.ang-half,e.ang+half);ctx.closePath();ctx.fill();ctx.restore();
      ctx.strokeStyle=rust?'rgba(255,195,125,.8)':'rgba(160,235,255,.7)';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(e.x,e.y);ctx.lineTo(e.x+Math.cos(e.ang-half)*e.tel.r,e.y+Math.sin(e.ang-half)*e.tel.r);ctx.moveTo(e.x,e.y);ctx.lineTo(e.x+Math.cos(e.ang+half)*e.tel.r,e.y+Math.sin(e.ang+half)*e.tel.r);ctx.stroke()}
    else if(e.tel.k==='storm'){ctx.save();ctx.fillStyle='rgba(165,205,75,'+(.1+.22*q).toFixed(2)+')';ctx.beginPath();ctx.arc(e.tel.x,e.tel.y,e.tel.r,0,TAU);ctx.fill();ctx.strokeStyle='rgba(200,240,130,.8)';ctx.lineWidth=3;ctx.beginPath();ctx.arc(e.tel.x,e.tel.y,e.tel.r*(.25+.75*q),0,TAU);ctx.stroke();ctx.restore()}
    else if(e.tel.k==='circle'){ctx.fillStyle='rgba(240,80,60,'+(.1+.24*q).toFixed(2)+')';ctx.beginPath();ctx.arc(e.x,e.y,e.tel.r,0,TAU);ctx.fill();ctx.strokeStyle='rgba(255,168,120,'+(.35+.55*q).toFixed(2)+')';ctx.lineWidth=2;ctx.beginPath();ctx.arc(e.x,e.y,e.tel.r*(.3+.7*q),0,TAU);ctx.stroke()}
    else if(e.tel.k==='beam'){const a=e.beamA||0;ctx.save();ctx.globalAlpha=.2+.45*q;ctx.strokeStyle='#c88cff';ctx.lineWidth=GLOOM.beamW*2;ctx.beginPath();ctx.moveTo(e.x,e.y-30);ctx.lineTo(e.x+Math.cos(a)*e.tel.r,e.y-30+Math.sin(a)*e.tel.r);ctx.stroke();ctx.globalAlpha=.5;ctx.lineWidth=2;ctx.setLineDash([6,8]);ctx.beginPath();ctx.arc(e.x,e.y-30,e.tel.r*.6,a,a+(e.beamDir||1)*GLOOM.beamSweep,(e.beamDir||1)<0);ctx.stroke();ctx.restore()}
    else if(e.tel.k==='spots'){for(const s of e.tel.spots||[]){ctx.fillStyle='rgba(200,140,255,'+(.1+.26*q).toFixed(2)+')';ctx.beginPath();ctx.arc(s.x,s.y,e.tel.r,0,TAU);ctx.fill();ctx.strokeStyle='rgba(225,190,255,'+(.4+.5*q).toFixed(2)+')';ctx.lineWidth=2;ctx.beginPath();ctx.arc(s.x,s.y,e.tel.r*(.3+.7*q),0,TAU);ctx.stroke()}}
    else if(e.tel.k==='wail'){ctx.save();ctx.strokeStyle='rgba(200,184,255,'+(.3+.5*q).toFixed(2)+')';ctx.lineWidth=4;ctx.setLineDash([10,8]);const wr=e.tel.r+80*q;wailArcs(ctx,e,wr);ctx.setLineDash([]);ctx.fillStyle='rgba(143,230,184,'+(.16+.2*q).toFixed(2)+')';for(const g of [e.wailGap,e.wailGap+Math.PI]){ctx.beginPath();ctx.moveTo(e.x,e.y);ctx.arc(e.x,e.y,BANSHEE.wailMax*.62+bossOut(e),g-BANSHEE.wailGap,g+BANSHEE.wailGap);ctx.closePath();ctx.fill()}ctx.restore()}
    else if(e.tel.k==='ghoulHook'){const t=G.players.find(o=>(o.id||1)===e.hookId);if(t){ctx.save();ctx.strokeStyle='rgba(255,170,100,'+(.4+.5*q).toFixed(2)+')';ctx.lineWidth=3;ctx.setLineDash([8,6]);ctx.beginPath();ctx.moveTo(e.x,e.y-30);ctx.lineTo(t.x,t.y-20);ctx.stroke();ctx.setLineDash([]);ctx.font='700 13px "Barlow","Helvetica Neue",Arial,sans-serif';ctx.textAlign='center';ctx.lineWidth=3;ctx.strokeStyle='#171018';ctx.strokeText('HOOK',t.x,t.y-100);ctx.fillStyle='#ffcf95';ctx.fillText('HOOK',t.x,t.y-100);ctx.restore()}}
    else if(e.tel.k==='gaze'||e.tel.k==='tether'){const t=G.players.find(o=>(o.id||1)===(e.tel.k==='gaze'?e.gazeId:e.possId));if(t){ctx.save();ctx.strokeStyle=e.tel.k==='gaze'?'rgba(255,90,120,'+(.4+.5*q).toFixed(2)+')':'rgba(200,184,255,'+(.4+.5*q).toFixed(2)+')';ctx.lineWidth=2+3*q;ctx.setLineDash([4,6]);ctx.beginPath();ctx.moveTo(e.x,e.y-40);ctx.lineTo(t.x,t.y-30);ctx.stroke();ctx.setLineDash([]);ctx.font='700 13px "Barlow","Helvetica Neue",Arial,sans-serif';ctx.textAlign='center';ctx.lineWidth=3;ctx.strokeStyle='rgba(20,13,7,.9)';const s=e.tel.k==='gaze'?(t===G.p?'LOOK AWAY':'GAZE'):'POSSESS';ctx.strokeText(s,t.x,t.y-96);ctx.fillStyle=e.tel.k==='gaze'?'#ff8fa0':'#d8ccff';ctx.fillText(s,t.x,t.y-96);ctx.restore()}}
    else{ctx.save();ctx.globalAlpha=.26+.42*q;ctx.strokeStyle='#f0805c';ctx.lineCap='butt';ctx.lineWidth=e.r*1.4;ctx.beginPath();ctx.moveTo(e.x,e.y);ctx.lineTo(e.x+Math.cos(e.ang)*e.tel.r,e.y+Math.sin(e.ang)*e.tel.r);ctx.stroke();ctx.restore()}}
  if(e.act==='beam'){const ctx=vxGround(),a=e.beamA||0,L=GLOOM.beamLen+bossOut(e),x2=e.x+Math.cos(a)*L,y2=e.y-30+Math.sin(a)*L;ctx.save();ctx.globalCompositeOperation='lighter';ctx.lineCap='round';[[GLOOM.beamW*2.6,.18],[GLOOM.beamW*1.6,.35],[GLOOM.beamW*.6,.9]].forEach(([w,al])=>{ctx.strokeStyle='rgba(210,150,255,'+al+')';ctx.lineWidth=w;ctx.beginPath();ctx.moveTo(e.x,e.y-30);ctx.lineTo(x2,y2);ctx.stroke()});ctx.strokeStyle='#fff';ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(e.x,e.y-30);ctx.lineTo(x2,y2);ctx.stroke();ctx.restore()}
  if(e.act==='wailGo'&&e.wailR){const ctx=vxGround();ctx.save();ctx.globalCompositeOperation='lighter';[[14,.18],[6,.5],[2,1]].forEach(([w,al])=>{ctx.strokeStyle='rgba(200,184,255,'+al+')';ctx.lineWidth=w;wailArcs(ctx,e,e.wailR)});ctx.restore()}
  if(e.eyeT>0&&!blk){const a=(e.eyeA||0)+Math.PI,ex=e.x+Math.cos(a)*e.r*.9,ey=e.y-40+Math.sin(a)*e.r*.5,q=.6+.4*Math.sin(G.t*10);ctx.save();ctx.globalCompositeOperation='lighter';const g=ctx.createRadialGradient(ex,ey,2,ex,ey,30);g.addColorStop(0,'rgba(255,230,120,'+q+')');g.addColorStop(1,'rgba(255,230,120,0)');ctx.fillStyle=g;ctx.fillRect(ex-30,ey-30,60,60);ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(ex,ey,5,0,TAU);ctx.fill();ctx.restore()}
  if((e.ghostT>0||e.fleshDown)&&!blk)ctx.globalAlpha=.35;
  if(!e.buried&&!blk){(e.trail||[]).forEach((o,i)=>{ctx.globalAlpha=.1+.06*i;drawBossSprite(ctx,Object.assign({},e,{x:o.x,y:o.y,flash:0,hp:undefined}),G.t);ctx.globalAlpha=1});
  drawBossSprite(ctx,e,G.t)}
  ctx.globalAlpha=1;
  if(e.fleshSplit){ctx.save();ctx.textAlign='center';ctx.font='700 13px "Barlow","Helvetica Neue",Arial,sans-serif';ctx.lineWidth=3;ctx.strokeStyle='#151018';const t=e.fleshDown?'DOWN · '+Math.ceil((G.boss&&G.boss.fleshTime)||0)+'s':'BODY '+e.fleshSide;ctx.strokeText(t,e.x,e.y+27);ctx.fillStyle=e.fleshDown?'#ffd080':'#eab1b1';ctx.fillText(t,e.x,e.y+27);if(!e.fleshDown){ctx.fillStyle='#20191b';ctx.fillRect(e.x-30,e.y+32,60,5);ctx.fillStyle='#e8463f';ctx.fillRect(e.x-29,e.y+33,58*clamp(e.hp/(e.maxHp*FLESH.rejoin),0,1),3)}ctx.restore()}
}
/* The Banshee's wail: a ring with two gaps, one on each side of her */
function wailArcs(c,e,r){for(const g of [e.wailGap,e.wailGap+Math.PI]){c.beginPath();c.arc(e.x,e.y,r,g+BANSHEE.wailGap,g+Math.PI-BANSHEE.wailGap);c.stroke()}}
function drawBossDeath(f){
  if(!ATLAS.complete||!ATLAS.naturalWidth)return;
  const q=1-f.t/f.m,st=BOSS_STYLE[STYLE_OF[f.art]],sn=q<.28;
  ctx.save();ctx.translate(f.x+(sn?rnd(-3,3):0),f.y+4);ctx.imageSmoothingEnabled=true;ctx.scale(f.fs<0?-1:1,1);
  const P={sx:1,sy:1,rot:0,dy:0,arm:sn?q/.28:0,glow:0,shake:0,walk:0,rise:1,tint:0},b=clamp((q-.28)/.72,0,1);
  paintBossCells(ctx,f.art,f.ah,st,G.t,P,1,(u,v,c,r)=>{const j=Math.sin(c*12.9+r*78.2)*43758.5,rn=j-Math.floor(j),an=Math.atan2(v-.55,u-.5),sp=f.ah*(.35+rn*.9);return[Math.cos(an)*sp*b,Math.sin(an)*sp*b-f.ah*.4*b+f.ah*1.2*b*b,clamp(1-b*(1+rn*.5),0,1)]});
  if(sn){ctx.globalCompositeOperation='lighter';ctx.globalAlpha=.55*q/.28;paintBossCells(ctx,f.art,f.ah,st,G.t,P,1);ctx.globalCompositeOperation='source-over'}
  ctx.globalAlpha=1;ctx.restore();
}
/* the falconer's signal camp in the flat views: a sun banner, a fire with green smoke, and the falcon (voxel: vxScout) */
function drawCamp2D(c){const x=c.campX,y=c.campY,t=reduced?0:G.t,B=(X,Y,w,h,k)=>{ctx.fillStyle=k;ctx.fillRect(Math.round(x+X),Math.round(y+Y),w,h)};B(-16,-3,32,7,'#5a3a22');B(-16,-3,32,2,'#8a5f38');
  B(-31,-62,3,64,'#6a4a2a');B(-28,-60,20,28,'#1f7a78');B(-28,-34,20,3,'#e0a92e');B(-22,-51,8,8,'#f2c63c');
  B(22,4,14,4,'#4a3524');B(25,-4-Math.abs(Math.sin(t*9))*3,8,8,'#ff8a2a');B(27,-2,4,5,'#ffd05a');for(let i=0;i<5;i++){const u=(t*.35+i/5)%1;ctx.globalAlpha=.5*(1-u);B(26+Math.sin(u*6+i)*5,-8-u*70,6+u*6,6+u*6,'#7ad89a')}ctx.globalAlpha=1;
  const a=t*1.3,fx=c.wounded?Math.cos(a)*42:32,fy=c.wounded?-104+Math.sin(a)*16:-30,w=c.wounded?Math.sin(t*9)*5:0;if(!c.wounded)B(31,-26,3,30,'#6a4a2a');B(fx-5,fy,11,5,'#7a5230');B(fx+5,fy-2,4,4,'#efe2c0');if(c.wounded){B(fx-3,fy-6+w,6,6,'#5a3a20');B(fx-3,fy+4-w,6,6,'#5a3a20')}}
function drawNpc(c){if(c.campX!==undefined&&!W3.skip)drawCamp2D(c);shadow(c.x,c.y,9);const a=(c.dx||c.dy)?Math.atan2(c.dy,c.dx):Math.PI/2,dir=dirOf(a),walking=c.dx||c.dy,hurt=c.flash>0;blit(ctx,c.art||c.name,c.x,c.y,dir,hurt?'hit':walking?'walk':'idle',hurt?0:walking?walkFrame(c.walk):sheetOf(c.art||c.name)?idleFrame(c.art||c.name,G.t+(c.x%7)):Math.floor(G.t*2)%2,dir===2&&c.dx<0,0,undefined,undefined,1,motionOf(c,{anim:hurt?'hit':walking?'walk':'idle',walk:c.walk,moveA:a,face:a}));if(!tpWant())npcMarks(c)}
/* what hangs over a villager's head: their life, what they say, their name. Third person draws it as a label (vxNpc): on the card it grew to
   fill the screen when they stood by the camera (Phase 21.4) */
function npcMarks(c){if(c.hp<c.maxHp){const w=24,y=c.y-74;ctx.fillStyle='rgba(20,13,7,.8)';ctx.fillRect(c.x-w/2,y,w,3);ctx.fillStyle='#6fdca0';ctx.fillRect(c.x-w/2,y,w*Math.max(0,c.hp/c.maxHp),3)}
  if(c.qt>0){ctx.save();ctx.font='600 12px "Barlow","Helvetica Neue",Arial,sans-serif';ctx.globalAlpha=Math.min(1,c.qt*3,(2.6-c.qt)*8+.2);speechBalloon(c.x,c.y-66,selfRows(c.quip),{max:220});ctx.restore()}if(c.fixed)drawStoryNpcTag(c)}
/* A tumbling flask: the potion's own drawing (potDraw in povhud.js) with another drink in it. c: its colour, 'r,g,b' */
const FLASKS=new Map();
function drawFlask(x,y,rot,c,k=1){let v=FLASKS.get(c);if(!v){const n=String(c).split(',').map(Number),m=q=>'rgb('+n.map(a=>Math.round(q>0?a+(255-a)*q:a*(1+q))).join()+')';FLASKS.set(c,v=potPic('potion',96,[m(.5),m(0),m(-.55),m(.7)]))}
  potPut(v,x,y,24*k,rot)}
/* a potion's drawing, s wide, in the flat views */
function potPut(v,x,y,s,rot=0){ctx.save();ctx.translate(x,y);if(rot)ctx.rotate(rot);ctx.imageSmoothingEnabled=true;ctx.imageSmoothingQuality='medium';ctx.drawImage(v,-s/2,-s/2,s,s);ctx.restore()}
function drawShot(s){
  const c=s.col||'255,200,120',f=s.fx||'bullet',a=Math.atan2(s.vy,s.vx),lift=thrownLift(s)+hpDrop(s),X=s.x,Y=s.y-lift;
  /* Thrown and lobbed shots leave a shadow on their ground track, so the arc reads */
  if(lift>0||s.hopT||s.lob){ctx.fillStyle='rgba(10,14,20,.28)';ctx.beginPath();ctx.ellipse(s.x,s.y+22,7+lift*.04,3,0,0,TAU);ctx.fill()}
  const glow=(R,al,col=c)=>{const g=ctx.createRadialGradient(X,Y,1,X,Y,R);g.addColorStop(0,'rgba('+col+','+al+')');g.addColorStop(1,'rgba('+col+',0)');ctx.fillStyle=g;ctx.fillRect(X-R,Y-R,R*2,R*2)};
  ctx.save();ctx.globalCompositeOperation='lighter';
  /* Tier ornament sits behind the original sprite so arrows, cards and flasks stay recognizable. */
  const tier=s.from==='p'?Math.max(0,Math.min(5,s.tier||0)):0;
  if(tier){const accent=LV_RGB[Math.min(MAX_WEAPON_TIER,s.tier)]||'130,225,255',pulse=reduced?0:Math.sin(G.t*9)*1.5;ctx.save();ctx.translate(X,Y);ctx.rotate(a);ctx.lineCap='round';ctx.strokeStyle='rgba('+accent+',.8)';ctx.lineWidth=1.2+tier*.18;const len=16+tier*5;ctx.beginPath();ctx.moveTo(-len,-3-tier*.4);ctx.lineTo(-8,-3-tier*.4);ctx.moveTo(-len,3+tier*.4);ctx.lineTo(-8,3+tier*.4);ctx.stroke();if(tier>=2){ctx.beginPath();ctx.moveTo(-8,-9);ctx.lineTo(1,0);ctx.lineTo(-8,9);ctx.stroke()}if(tier>=3){ctx.strokeStyle='rgba('+accent+',.75)';ctx.beginPath();ctx.ellipse(0,0,10+tier+pulse,7+tier*.5,0,0,TAU);ctx.stroke()}if(tier>=4){ctx.fillStyle='rgba('+accent+',.9)';for(const side of [-1,1]){ctx.beginPath();ctx.moveTo(-7,side*(13+tier));ctx.lineTo(2,side*(9+tier*.5));ctx.lineTo(-4,side*(7+tier*.5));ctx.closePath();ctx.fill()}}if(tier>=5){ctx.strokeStyle='rgba(255,245,210,.9)';ctx.lineWidth=1.4;ctx.beginPath();ctx.moveTo(0,-19-pulse);ctx.lineTo(0,-12);ctx.moveTo(0,12);ctx.lineTo(0,19+pulse);ctx.moveTo(12,0);ctx.lineTo(19+pulse,0);ctx.stroke()}ctx.restore();if(!reduced&&tier>=3)glow(15+tier*3,.12+tier*.035,accent)}
  if(s.piercing){ctx.save();ctx.translate(X,Y);ctx.rotate(a);ctx.strokeStyle='rgba(135,235,255,.85)';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(reduced?-14:-30,0);ctx.lineTo(-5,0);ctx.stroke();ctx.restore()}
  const sp=s.spin||0;
  if(s.voidOrb){glow(28,.75,'160,90,230');ctx.translate(X,Y);ctx.rotate(G.t*1.5);ctx.fillStyle='rgba(80,35,130,.9)';ctx.beginPath();ctx.arc(0,0,11,0,TAU);ctx.fill();ctx.strokeStyle='rgba(210,160,255,.9)';ctx.lineWidth=3;for(let i=0;i<3;i++){ctx.beginPath();ctx.arc(0,0,7+i*3,i*2,i*2+1.2);ctx.stroke()}ctx.restore();return}
  if(f==='bullet'||f==='tracer'){const L=f==='tracer'?46:26;if(!reduced)glow(11,.55);ctx.translate(X,Y);ctx.rotate(a);const g=ctx.createLinearGradient(-L,0,4,0);g.addColorStop(0,'rgba('+c+',0)');g.addColorStop(1,'rgba('+c+',1)');ctx.fillStyle=g;ctx.fillRect(-L,-1.5,L+4,3);ctx.fillStyle='#fff';ctx.fillRect(-4,-1,8,2)}
  else if(f==='hellfire'){if(!reduced)glow(16,.6,'255,90,20');ctx.translate(X,Y);ctx.rotate(a);const L=34,g=ctx.createLinearGradient(-L,0,5,0);g.addColorStop(0,'rgba(120,10,0,0)');g.addColorStop(.5,'rgba(255,70,10,.85)');g.addColorStop(1,'rgba(255,220,120,1)');ctx.fillStyle=g;ctx.beginPath();ctx.moveTo(5,0);ctx.lineTo(-L,-3.5);ctx.lineTo(-L*.7,0);ctx.lineTo(-L,3.5);ctx.closePath();ctx.fill();ctx.fillStyle='#fff6d0';ctx.fillRect(-3,-1.5,7,3);if(!reduced)for(let i=0;i<4;i++){const u=(G.t*6+i*.25+(s.id||0)*.13)%1;ctx.fillStyle='rgba(255,'+(160-u*120|0)+',40,'+(1-u).toFixed(2)+')';ctx.fillRect(-10-u*30,Math.sin(i*2.1+G.t*20)*4*u-1,2,2)}}
  else if(f==='pellet'){if(!reduced)glow(8,.6);ctx.translate(X,Y);ctx.rotate(a);const g=ctx.createLinearGradient(-14,0,3,0);g.addColorStop(0,'rgba('+c+',0)');g.addColorStop(1,'rgba('+c+',1)');ctx.fillStyle=g;ctx.fillRect(-14,-1.5,17,3);ctx.fillStyle='#fff';ctx.fillRect(-2,-1.5,4,3)}
  else if(f==='wind'){if(s.big){ctx.translate(X,Y);ctx.scale(1.6,1.6);ctx.translate(-X,-Y)}/* a cyan wind crescent with trailing gust lines */if(!reduced)glow(18,.55);ctx.translate(X,Y);ctx.rotate(a);ctx.strokeStyle='rgba('+c+',.95)';ctx.lineWidth=3;ctx.lineCap='round';ctx.beginPath();ctx.arc(-4,0,9,-1.25,1.25);ctx.stroke();ctx.strokeStyle='rgba(255,255,255,.9)';ctx.lineWidth=1.5;ctx.beginPath();ctx.arc(-3,0,6,-1.1,1.1);ctx.stroke();ctx.strokeStyle='rgba('+c+',.5)';ctx.lineWidth=1.5;for(const o of[-5,0,5]){ctx.beginPath();ctx.moveTo(-10,o);ctx.lineTo(reduced?-18:-28+Math.abs(o),o);ctx.stroke()}}
  else if(f==='plasma'){if(s.big){glow(42,.8);ctx.translate(X,Y);ctx.scale(2,2);ctx.translate(-X,-Y)}glow(20,.7);ctx.translate(X,Y);ctx.rotate(a);ctx.fillStyle='rgba('+c+',.8)';ctx.fillRect(-22,-3,26,6);ctx.fillStyle='#fff';ctx.beginPath();ctx.ellipse(0,0,8,4,0,0,TAU);ctx.fill()}
  else if(f==='arrow'){ctx.globalCompositeOperation='source-over';ctx.translate(X,Y);ctx.rotate(a);ctx.fillStyle='rgba(255,240,180,.35)';ctx.fillRect(-34,-1,22,2);ctx.fillStyle='#8a5a30';ctx.fillRect(-14,-1,20,2);ctx.fillStyle='#d8e0e8';ctx.beginPath();ctx.moveTo(10,0);ctx.lineTo(3,-4);ctx.lineTo(3,4);ctx.closePath();ctx.fill();ctx.fillStyle='#e8e4d8';ctx.fillRect(-16,-4,5,2);ctx.fillRect(-16,2,5,2)}
  else if(f==='flash'){glow(26,.9,'255,255,240');ctx.translate(X,Y);ctx.rotate(sp);ctx.fillStyle='#fff';for(let i=0;i<4;i++){ctx.rotate(Math.PI/2);ctx.fillRect(0,-1,16,2)}}
  else if(f==='comet'){glow(30,.75);ctx.translate(X,Y);ctx.rotate(a);const g=ctx.createLinearGradient(-44,0,6,0);g.addColorStop(0,'rgba('+c+',0)');g.addColorStop(1,'rgba('+c+',.9)');ctx.fillStyle=g;ctx.beginPath();ctx.moveTo(-44,0);ctx.lineTo(4,-8);ctx.lineTo(4,8);ctx.closePath();ctx.fill();ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(2,0,6,0,TAU);ctx.fill();ctx.rotate(sp);ctx.strokeStyle='rgba('+c+',.9)';ctx.lineWidth=2;ctx.beginPath();ctx.ellipse(0,0,14,5,0,0,TAU);ctx.stroke()}
  else if(f==='orb'||f==='arcane'){if(s.big){glow(46,.8);ctx.translate(X,Y);ctx.scale(2.2,2.2);ctx.translate(-X,-Y)}glow(24,.7);ctx.translate(X,Y);ctx.rotate(sp);ctx.fillStyle='rgba('+c+',1)';ctx.beginPath();ctx.arc(0,0,6,0,TAU);ctx.fill();ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(-1,-1,2.6,0,TAU);ctx.fill();ctx.strokeStyle='rgba('+c+',.9)';ctx.lineWidth=2;if(f==='arcane'){for(let i=0;i<3;i++){ctx.rotate(TAU/3);ctx.fillStyle='rgba('+c+',1)';ctx.fillRect(10,-2,4,4)}ctx.beginPath();ctx.arc(0,0,11,0,TAU);ctx.stroke()}else{ctx.beginPath();ctx.arc(0,0,11,0,4);ctx.stroke()}}
  else if(f==='ember'){glow(22,.75);ctx.translate(X,Y);ctx.rotate(a);if(!drawReal(ctx,9,0,30,'medium',fireKind(s),(s.id||0)*.37,{rot:-Math.PI/2})){ctx.fillStyle='rgb('+fireCol(s,'255,122,40')+')';ctx.beginPath();ctx.moveTo(8,0);ctx.quadraticCurveTo(-2,-8,-16+Math.sin(sp*2)*3,0);ctx.quadraticCurveTo(-2,8,8,0);ctx.fill()}ctx.fillStyle='rgb('+fireCol(s,'255,224,128')+')';ctx.beginPath();ctx.arc(2,0,3.5,0,TAU);ctx.fill()}
  else if(f==='skull'){glow(24,.7);ctx.globalCompositeOperation='source-over';ctx.translate(X,Y);ctx.fillStyle='#e8e0cc';ctx.beginPath();ctx.arc(0,-1,6,0,TAU);ctx.fill();ctx.fillRect(-3,3,6,4);ctx.fillStyle='rgba('+c+',1)';ctx.fillRect(-4,-3,3,3);ctx.fillRect(1,-3,3,3)}
  else if(f==='flask'){glow(18,.5);ctx.globalCompositeOperation='source-over';drawFlask(X,Y,sp,c,s.lob?1.3:1)}
  else if(f==='shard'){if(!reduced)glow(16,.5);ctx.globalCompositeOperation='source-over';ctx.translate(X,Y);ctx.rotate(a+(reduced?0:G.t*14));ctx.fillStyle='#e6f7ff';ctx.strokeStyle='rgba('+c+',1)';ctx.lineWidth=1.5;ctx.beginPath();ctx.moveTo(11,0);ctx.lineTo(-2,-5);ctx.lineTo(-8,1);ctx.lineTo(-1,4);ctx.closePath();ctx.fill();ctx.stroke()}
  /* the held attack of the Mecha Tyrant (HELD_X in game.js): a rocket fist with fire behind it */
  else if(f==='fist'){const back=s.mir===2,k=(reduced?.8:.7+.3*Math.sin(G.t*40+(s.id||0)))*(back?.5:1);if(!reduced)glow(20,.5,'255,130,50');ctx.translate(X,Y);ctx.rotate(back?a+Math.PI:a);const g=ctx.createLinearGradient(-13,0,-13-26*k,0);g.addColorStop(0,'rgba(255,240,190,1)');g.addColorStop(.35,'rgba(255,150,50,.95)');g.addColorStop(1,'rgba(220,40,10,0)');ctx.fillStyle=g;ctx.beginPath();ctx.moveTo(-11,-5.5);ctx.lineTo(-13-26*k,0);ctx.lineTo(-11,5.5);ctx.closePath();ctx.fill();
    ctx.globalCompositeOperation='source-over';ctx.fillStyle='#1c1e26';ctx.fillRect(-13,-6.5,9,13);ctx.fillRect(-6,-9.5,18,19);ctx.fillStyle='#6d7482';ctx.fillRect(-12,-5,7,10);ctx.fillStyle='#8a92a2';ctx.fillRect(-4.5,-8,14.5,16);ctx.fillStyle='#b8c0ce';ctx.fillRect(-4.5,-8,14.5,3);ctx.fillStyle='rgba('+c+',1)';ctx.fillRect(-9,-5,2,10);ctx.fillStyle='#1c1e26';for(const o of[-4.5,-.7,3.1])ctx.fillRect(4,o,8,1.4);ctx.fillStyle='#ff5a3a';ctx.fillRect(-1.5,-2,3.6,3.6)}
  else if(f==='card'){glow(16,.5);ctx.globalCompositeOperation='source-over';ctx.translate(X,Y);ctx.rotate(sp);ctx.fillStyle='#f2ecd8';ctx.fillRect(-5,-7,10,14);ctx.fillStyle='#c8282a';ctx.beginPath();ctx.arc(0,0,3,0,TAU);ctx.fill()}
  else ksShot(s,f,X,Y,a,c,glow);/* the shots of step 3 of the 40 kits (kitshow.js) */
  ctx.restore();
}
/* The emblem paths are vector sprites, kept legible at phone and world scales. */
function ultEmblem(k){
  ctx.beginPath();
  if(k==='crosshair'||k==='target'){ctx.arc(0,0,23,0,TAU);ctx.moveTo(-32,0);ctx.lineTo(-10,0);ctx.moveTo(10,0);ctx.lineTo(32,0);ctx.moveTo(0,-32);ctx.lineTo(0,-10);ctx.moveTo(0,10);ctx.lineTo(0,32);if(k==='target'){ctx.moveTo(-16,-16);ctx.lineTo(16,16);ctx.moveTo(16,-16);ctx.lineTo(-16,16)}}
  else if(k==='shield'){ctx.moveTo(0,-30);ctx.lineTo(25,-20);ctx.lineTo(21,8);ctx.lineTo(0,30);ctx.lineTo(-21,8);ctx.lineTo(-25,-20);ctx.closePath();ctx.moveTo(0,-22);ctx.lineTo(0,21)}
  else if(k==='star'||k==='snow'){for(let i=0;i<(k==='star'?10:12);i++){const a=-Math.PI/2+i*TAU/(k==='star'?10:12),r=i%2?10:30;i?ctx.lineTo(Math.cos(a)*r,Math.sin(a)*r):ctx.moveTo(Math.cos(a)*r,Math.sin(a)*r)}ctx.closePath();if(k==='snow'){ctx.moveTo(-26,0);ctx.lineTo(26,0);ctx.moveTo(0,-26);ctx.lineTo(0,26)}}
  else if(k==='clock'){ctx.arc(0,0,26,0,TAU);ctx.moveTo(0,-19);ctx.lineTo(0,0);ctx.lineTo(16,9);for(let i=0;i<4;i++){const a=i*Math.PI/2;ctx.moveTo(Math.cos(a)*21,Math.sin(a)*21);ctx.lineTo(Math.cos(a)*26,Math.sin(a)*26)}}
  else if(k==='cross'||k==='circuit'){ctx.moveTo(-7,-27);ctx.lineTo(7,-27);ctx.lineTo(7,-7);ctx.lineTo(27,-7);ctx.lineTo(27,7);ctx.lineTo(7,7);ctx.lineTo(7,27);ctx.lineTo(-7,27);ctx.lineTo(-7,7);ctx.lineTo(-27,7);ctx.lineTo(-27,-7);ctx.lineTo(-7,-7);ctx.closePath();if(k==='circuit'){ctx.rect(-30,-30,60,60);ctx.moveTo(-38,-16);ctx.lineTo(-30,-16);ctx.moveTo(30,16);ctx.lineTo(38,16)}}
  else if(k==='arrow'||k==='trident'||k==='stinger'){ctx.moveTo(0,30);ctx.lineTo(0,-30);ctx.moveTo(-15,-13);ctx.lineTo(0,-30);ctx.lineTo(15,-13);if(k==='trident'){ctx.moveTo(-22,-24);ctx.lineTo(-22,-8);ctx.quadraticCurveTo(0,10,22,-8);ctx.lineTo(22,-24)}else{ctx.moveTo(-12,17);ctx.lineTo(0,9);ctx.lineTo(12,17)}}
  else if(k==='blade'||k==='dagger'||k==='sword'||k==='scythe'||k==='hook'||k==='axe'||k==='bat'||k==='hammer'){ctx.moveTo(-20,25);ctx.lineTo(17,-18);if(k==='scythe'||k==='hook'){ctx.moveTo(9,-12);ctx.quadraticCurveTo(30,-40,32,-9);ctx.quadraticCurveTo(24,-22,17,-18)}else if(k==='axe'){ctx.moveTo(5,-18);ctx.quadraticCurveTo(5,-32,25,-32);ctx.quadraticCurveTo(18,-23,31,-17);ctx.lineTo(17,-10)}else if(k==='hammer'){ctx.rect(5,-31,25,15)}else if(k==='bat'){ctx.moveTo(-12,10);ctx.lineTo(8,-21);ctx.quadraticCurveTo(17,-32,23,-24);ctx.quadraticCurveTo(27,-19,17,-8);ctx.lineTo(-5,16);ctx.closePath()}else{ctx.moveTo(-12,4);ctx.lineTo(5,19);ctx.moveTo(8,-20);ctx.lineTo(27,-30);ctx.lineTo(19,-9);if(k==='dagger'){ctx.moveTo(4,-6);ctx.lineTo(16,-18)}}}
  else if(k==='flame'||k==='leaf'||k==='soul'||k==='ghost'){ctx.moveTo(0,-32);ctx.bezierCurveTo(5,-8,27,-8,24,11);ctx.bezierCurveTo(21,34,-21,34,-24,11);ctx.bezierCurveTo(-25,-3,-10,-16,0,-32);ctx.closePath();if(k==='leaf'){ctx.moveTo(0,25);ctx.lineTo(0,-18);ctx.moveTo(0,10);ctx.lineTo(13,0);ctx.moveTo(0,2);ctx.lineTo(-12,-7)}else if(k==='ghost'){ctx.moveTo(-9,0);ctx.lineTo(-5,0);ctx.moveTo(6,0);ctx.lineTo(10,0)}else{ctx.moveTo(0,20);ctx.quadraticCurveTo(-12,10,0,-5);ctx.quadraticCurveTo(12,10,0,20)}}
  else if(k==='skull'||k==='mask'){ctx.arc(0,-5,23,Math.PI,TAU);ctx.lineTo(19,20);ctx.lineTo(-19,20);ctx.closePath();ctx.moveTo(-12,-3);ctx.lineTo(-5,1);ctx.moveTo(12,-3);ctx.lineTo(5,1);if(k==='mask'){ctx.moveTo(0,0);ctx.lineTo(0,15);ctx.lineTo(18,8)}else{ctx.moveTo(-10,13);ctx.lineTo(10,13)}}
  else if(k==='crown'){ctx.moveTo(-28,18);ctx.lineTo(-32,-19);ctx.lineTo(-13,-5);ctx.lineTo(0,-28);ctx.lineTo(13,-5);ctx.lineTo(32,-19);ctx.lineTo(28,18);ctx.closePath();ctx.moveTo(-26,25);ctx.lineTo(26,25)}
  else if(k==='portal'||k==='orbit'){ctx.ellipse(0,0,27,14,-.6,0,TAU);ctx.moveTo(14,0);ctx.ellipse(0,0,27,14,.6,0,TAU);ctx.moveTo(5,0);ctx.arc(0,0,5,0,TAU);if(k==='portal'){ctx.moveTo(22,0);ctx.arc(0,0,22,0,TAU)}}
  else if(k==='card'||k==='book'||k==='mirror'){ctx.rect(-19,-27,38,54);if(k==='card'){ctx.moveTo(0,-15);ctx.lineTo(10,0);ctx.lineTo(0,15);ctx.lineTo(-10,0);ctx.closePath()}else if(k==='book'){ctx.moveTo(0,-27);ctx.lineTo(0,27);ctx.moveTo(-13,-14);ctx.lineTo(-5,-14);ctx.moveTo(5,-14);ctx.lineTo(13,-14)}else{ctx.moveTo(-12,20);ctx.lineTo(12,-20);ctx.moveTo(0,-8);ctx.lineTo(8,-8)}}
  else if(k==='bolt'){ctx.moveTo(6,-32);ctx.lineTo(-20,3);ctx.lineTo(-3,3);ctx.lineTo(-9,32);ctx.lineTo(21,-7);ctx.lineTo(4,-7);ctx.closePath()}
  else if(k==='flask'){ctx.moveTo(-8,-29);ctx.lineTo(8,-29);ctx.lineTo(8,-13);ctx.lineTo(24,15);ctx.quadraticCurveTo(27,26,14,27);ctx.lineTo(-14,27);ctx.quadraticCurveTo(-27,26,-24,15);ctx.lineTo(-8,-13);ctx.closePath();ctx.moveTo(-17,8);ctx.lineTo(17,8)}
  else if(k==='strings'){ctx.moveTo(-25,-25);ctx.lineTo(25,-25);ctx.moveTo(-18,-25);ctx.lineTo(-18,14);ctx.lineTo(-8,25);ctx.moveTo(18,-25);ctx.lineTo(18,14);ctx.lineTo(8,25);ctx.moveTo(-8,-11);ctx.lineTo(8,-11);ctx.lineTo(8,9);ctx.lineTo(-8,9);ctx.closePath()}
  else if(k==='claw'){for(let i=-1;i<=1;i++){ctx.moveTo(i*13-8,-25);ctx.quadraticCurveTo(i*13+5,-5,i*13-4,25)}}
  else if(k==='gear'){for(let i=0;i<16;i++){const a=i*TAU/16,r=i%2?23:30;i?ctx.lineTo(Math.cos(a)*r,Math.sin(a)*r):ctx.moveTo(Math.cos(a)*r,Math.sin(a)*r)}ctx.closePath();ctx.moveTo(8,0);ctx.arc(0,0,8,0,TAU)}
  else{ctx.moveTo(0,-30);ctx.lineTo(25,0);ctx.lineTo(0,30);ctx.lineTo(-25,0);ctx.closePath()}
  ctx.stroke();
}
/* Shared families animate around each character's own emblem and palette. */
function ultPattern(style,t,R){const family=style[2]||'rays',n=reduced?6:12,c=style[1],turn=reduced?0:t*1.5;ctx.save();ctx.strokeStyle='rgba('+c+',.8)';ctx.fillStyle='rgba('+c+',.25)';ctx.lineWidth=Math.max(1.5,R*.008);ctx.lineCap='round';
  if(family==='orbit'||family==='spiral'){for(let i=0;i<3;i++){ctx.save();ctx.rotate(turn+i*TAU/3);ctx.beginPath();ctx.ellipse(0,0,R*(.36+i*.14),R*(family==='orbit'?.16:.3),0,0,TAU);ctx.stroke();ctx.fillRect(R*(.36+i*.14)-3,-3,6,6);ctx.restore()}}
  else if(family==='rune'||family==='tech'||family==='shield'){for(let j=0;j<2;j++){const r=R*(.34+j*.17);ctx.beginPath();for(let i=0;i<=n;i++){const a=i*TAU/n+(j?-turn:turn)*.2,x=Math.cos(a)*r,y=Math.sin(a)*r;i?ctx.lineTo(x,y):ctx.moveTo(x,y)}ctx.stroke()}for(let i=0;i<n;i++){const a=i*TAU/n+turn*.2;ctx.save();ctx.rotate(a);ctx.fillRect(R*.55,-2,R*.08,4);ctx.restore()}}
  else if(family==='wave'){for(let j=0;j<3;j++){ctx.beginPath();const r=R*(.26+j*.18);ctx.ellipse(0,0,r,r*.42,0,0,TAU);ctx.stroke()}for(let i=0;i<n;i++){const a=i*TAU/n+turn*.2;ctx.beginPath();ctx.arc(Math.cos(a)*R*.65,Math.sin(a)*R*.3,3+R*.012,0,TAU);ctx.stroke()}}
  else{for(let i=0;i<n;i++){const a=i*TAU/n+turn*.14,inner=R*(family==='bloom'?.24:.3),outer=R*(.58+(i%3)*.09);ctx.save();ctx.rotate(a);ctx.beginPath();if(family==='bloom'){ctx.ellipse((inner+outer)/2,0,(outer-inner)/2,R*.07,0,0,TAU);ctx.fill();ctx.stroke()}else if(family==='shard'){ctx.moveTo(inner,0);ctx.lineTo(outer,-R*.06);ctx.lineTo(outer+R*.09,0);ctx.lineTo(outer,R*.06);ctx.closePath();ctx.fill();ctx.stroke()}else if(family==='flame'){ctx.moveTo(inner,-R*.06);ctx.quadraticCurveTo(outer*.75,-R*.17,outer+R*.09,-R*.06);ctx.quadraticCurveTo(outer*.8,R*.03,outer*.77,R*.08);ctx.quadraticCurveTo(outer*.64,R*.14,inner,R*.06);ctx.closePath();ctx.fill();ctx.stroke()}else if(family==='slash'){ctx.arc(0,0,outer,-.15,.15);ctx.stroke()}else{ctx.moveTo(inner,0);ctx.lineTo(outer,0);ctx.stroke()}ctx.restore()}}
  ctx.restore()}
function drawUltStyle(f){const own=ULT_STYLE[f.char]||[f.char,f.c,'rays','star'],style=[own[0],f.c||own[1],own[2],own[3]]/* berserk has a colour of its own */,q=clamp(1-f.t/f.m,0,1),impact=f.phase==='impact',r=impact?45:f.phase==='charge'?110:150+q*150;ctx.save();ctx.translate(f.x,f.y);ctx.globalCompositeOperation='lighter';ctx.globalAlpha=(1-q)*(reduced?.55:.85);ultPattern(style,q,r);ctx.strokeStyle='rgb('+style[1]+')';ctx.lineWidth=3;ctx.save();ctx.scale((impact?20:35)/30,(impact?20:35)/30);ultEmblem(style[3]);ctx.restore();ctx.restore()}
function drawFxTop(){
  if(!vxOn())huntFlat();
  {const p=G.p;if(p.rage>=100&&!G.p.ult){const q=.5+.5*Math.sin(G.t*7),[,c]=ultOf(p);ctx.save();ctx.globalCompositeOperation='lighter';ctx.strokeStyle='rgba('+c+','+(.35+.5*q)+')';ctx.lineWidth=3;ctx.beginPath();ctx.ellipse(p.x,p.y+3,26+q*7,12+q*3,0,0,TAU);ctx.stroke();ctx.restore();if(Math.random()<.5)feetP(p,c,'g')}}
  const pv=vxOn()&&tpWant();G.fx.forEach(f=>{
    if(pv&&(f.k==='g'||f.k==='muz'||f.k==='spark')){vxBit(f);return}// third person: in the air where it happened, not flat on the ground
    if(f.k==='ultStyle'){if(!huntSign(f))drawUltStyle(f)}
    else if(f.k==='threadCut'){const q=f.t/f.m;ctx.save();ctx.globalCompositeOperation='lighter';ctx.globalAlpha=q;ctx.strokeStyle='#d8c0ff';ctx.lineWidth=5*q+1;ctx.beginPath();ctx.arc(f.x,f.y,15+(1-q)*35,0,TAU);ctx.stroke();ctx.restore()}
    else if(f.k==='cyberGrid'){const q=f.t/f.m;ctx.save();ctx.globalCompositeOperation='lighter';ctx.translate(f.x,f.y);ctx.rotate(f.a);ctx.globalAlpha=q;for(let i=-1;i<=1;i++){ctx.strokeStyle='rgba(255,75,110,'+(.45*q).toFixed(2)+')';ctx.lineWidth=26*q+3;ctx.beginPath();ctx.moveTo(-CYBER.gridLen/2,i*CYBER.gridGap);ctx.lineTo(CYBER.gridLen/2,i*CYBER.gridGap);ctx.stroke();ctx.strokeStyle='#fff0f4';ctx.lineWidth=3*q;ctx.stroke()}ctx.restore()}
    else if(f.k==='pierceFx'){ctx.save();ctx.globalAlpha=clamp(f.t/f.m,0,1);ctx.translate(f.x,f.y);ctx.rotate(f.a);ctx.strokeStyle='#a7f2ff';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(-6,-6);ctx.lineTo(1,0);ctx.lineTo(-6,6);ctx.moveTo(2,-6);ctx.lineTo(9,0);ctx.lineTo(2,6);ctx.stroke();ctx.restore()}
    else if(f.k==='shieldFx'){ctx.save();ctx.globalAlpha=clamp(f.t/f.m,0,1);ctx.translate(f.x,f.y);ctx.rotate(f.a);ctx.strokeStyle='#a7dfff';ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(-5,-12);ctx.lineTo(8,-9);ctx.lineTo(11,0);ctx.lineTo(8,9);ctx.lineTo(-5,12);ctx.closePath();ctx.stroke();ctx.restore()}
    else if(f.k==='healLink'){ctx.save();ctx.globalAlpha=clamp(f.t/f.m,0,1)*(reduced?.65:.9);ctx.strokeStyle=f.c||'#80e5aa';ctx.lineWidth=reduced?2:3;ctx.beginPath();ctx.moveTo(f.x,f.y);ctx.lineTo(f.x2,f.y2);ctx.stroke();ctx.fillStyle='#d6ffe3';ctx.beginPath();ctx.arc(f.x2,f.y2,4,0,TAU);ctx.fill();ctx.restore()}
    else if(f.k==='g'){ctx.save();ctx.globalCompositeOperation='lighter';ctx.globalAlpha=clamp(f.t/f.m,0,1);ctx.fillStyle='rgb('+f.c+')';ctx.fillRect(f.x-f.s/2,f.y-f.s/2,f.s,f.s);ctx.restore()}
    else if(f.k==='muz'){if(smHides(f))return;const q=f.t/f.m;ctx.save();ctx.globalCompositeOperation='lighter';if(!reduced){const g=ctx.createRadialGradient(f.x,f.y,1,f.x,f.y,(f.big?34:24)*q+4);g.addColorStop(0,'rgba(255,240,190,'+(.7*q).toFixed(2)+')');g.addColorStop(1,'rgba(255,170,80,0)');ctx.fillStyle=g;ctx.beginPath();ctx.arc(f.x,f.y,(f.big?34:24)*q+4,0,TAU);ctx.fill()}ctx.translate(f.x,f.y);ctx.rotate(f.a);if(f.hf){ctx.fillStyle='rgba(255,70,20,'+(.85*q).toFixed(2)+')';const L2=40*q+8;ctx.beginPath();ctx.moveTo(0,-8);ctx.quadraticCurveTo(L2*.6,-9,L2,0);ctx.quadraticCurveTo(L2*.6,9,0,8);ctx.closePath();ctx.fill()}ctx.fillStyle='rgba(255,220,120,'+q+')';const L=(f.big?30:20)*q+6;ctx.beginPath();ctx.moveTo(0,-5);ctx.lineTo(L,0);ctx.lineTo(0,5);ctx.closePath();ctx.fill();ctx.fillStyle='#fff';ctx.fillRect(-2,-2,6,4);ctx.restore()}
    else if(f.k==='nova'){if(f.kit&&vxOn())return;const q=1-f.t/f.m,R=f.r*q+6;ctx.save();ctx.globalCompositeOperation='lighter';ctx.translate(f.x,f.y+(pv?VX_CHEST:0));ctx.rotate(f.a);ctx.globalAlpha=1-q;ctx.strokeStyle='rgb('+f.c+')';ctx.lineWidth=5*(1-q)+1;ctx.beginPath();ctx.arc(0,0,R,0,TAU);ctx.stroke();ctx.fillStyle='rgb('+f.c+')';for(let i=0;i<8;i++){ctx.rotate(TAU/8);ctx.beginPath();ctx.moveTo(R*.4,-3);ctx.lineTo(R*1.25,0);ctx.lineTo(R*.4,3);ctx.closePath();ctx.fill()}const g=ctx.createRadialGradient(0,0,1,0,0,R);g.addColorStop(0,'rgba(255,255,255,.9)');g.addColorStop(1,'rgba('+f.c+',0)');ctx.fillStyle=g;ctx.fillRect(-R,-R,R*2,R*2);ctx.restore()}
    else if(f.k==='pillar'){const q=f.t/f.m,w=f.w*(.4+q);ctx.save();ctx.globalCompositeOperation='lighter';const g=ctx.createLinearGradient(0,f.y-520,0,f.y);g.addColorStop(0,'rgba('+f.c+',0)');g.addColorStop(1,'rgba('+f.c+','+q+')');ctx.fillStyle=g;ctx.fillRect(f.x-w,f.y-520,w*2,522);ctx.fillStyle='rgba(255,255,255,'+q+')';ctx.fillRect(f.x-w*.3,f.y-520,w*.6,522);ctx.beginPath();ctx.ellipse(f.x,f.y,w*1.8,w*.8,0,0,TAU);ctx.fill();ctx.restore()}
    else if(f.k==='spark'){const q=clamp(f.t/f.m,0,1),n=reduced?4:(f.crit?11:7),L=(f.crit?34:20)*(1.2-q*.6);ctx.save();ctx.globalCompositeOperation='lighter';ctx.translate(f.x,f.y);const g=ctx.createRadialGradient(0,0,1,0,0,f.crit?30:16);g.addColorStop(0,'rgba('+f.c+','+q.toFixed(2)+')');g.addColorStop(1,'rgba('+f.c+',0)');ctx.fillStyle=g;ctx.fillRect(-32,-32,64,64);ctx.strokeStyle='rgba('+f.c+','+q.toFixed(2)+')';ctx.lineWidth=f.crit?2.5:1.6;ctx.lineCap='round';for(let i=0;i<n;i++){const a=(f.a||0)+(i/(n-1)-.5)*(f.crit?3.4:2.2)+Math.sin(i*7.3)*.2,r0=L*.25,r1=L*(.7+.3*Math.sin(i*3.1));ctx.beginPath();ctx.moveTo(Math.cos(a)*r0,Math.sin(a)*r0);ctx.lineTo(Math.cos(a)*r1,Math.sin(a)*r1);ctx.stroke()}if(f.crit){ctx.rotate(G.t*6);ctx.fillStyle='rgba(255,255,255,'+q.toFixed(2)+')';for(let i=0;i<4;i++){ctx.rotate(Math.PI/2);ctx.beginPath();ctx.moveTo(0,-2);ctx.lineTo(22*q+6,0);ctx.lineTo(0,2);ctx.closePath();ctx.fill()}}ctx.restore()}
    else if(f.k==='blood'){ctx.fillStyle='#b01c26';ctx.fillRect(f.x-f.s/2,f.y+f.z-f.s/2,f.s,f.s)}
    else if(f.k==='gib'){ctx.save();ctx.translate(f.x,f.y+f.z);ctx.rotate(f.rot);ctx.globalAlpha=clamp(f.t/.2,0,1);ctx.fillStyle=f.col;ctx.fillRect(-f.s/2,-f.s/2,f.s,f.s*(f.kind==='arm'||f.kind==='leg'?2.2:1));ctx.fillStyle='#8c1820';ctx.fillRect(-f.s/2,f.s/4,f.s,2);if(f.kind==='head'){ctx.fillStyle=f.hair;ctx.fillRect(-f.s/2,-f.s/2,f.s,f.s/3);ctx.fillStyle='#151520';ctx.fillRect(-2,-1,1,1);ctx.fillRect(1,-1,1,1)}ctx.restore()}
  });
}

/* ---------- Treasure chests and the secret stash's gun (owner request 2026-12-07), as in the owner's videos ----------
   Four chest looks by what is inside: wood and iron, silver on blue, gold on deep blue, gold on rose with a purple gem.
   The secret stash is dark purple trimmed in gold with bone horns and a skull lock, and shines: turning rays, a pulse
   of light and sparkles. Lids swing back to open, light spills out and what was inside rises from the chest. */
const CHEST_LOOK=[{b:'#7a4a26',d:'#4a2a14',t:'#5c6068',h:'#a8acb4'},{b:'#3a5a9a',d:'#22365e',t:'#c8d0dc',h:'#eef2f8'},{b:'#283a8c',d:'#18225a',t:'#e8b830',h:'#fff0a0'},{b:'#b0488a',d:'#6a2050',t:'#e8b830',h:'#fff0a0',g:'#a040e8'},{b:'#3a1a4a',d:'#1e0c28',t:'#f0c040',h:'#fff4b0',g:'#e8203a'}];
const LOOT_ICON={copper:'#d08a40',stash:'#e8c95c',royal:'#fff0a0',vital:'#ff5a6a',boots:'#6fb4ff',iron:'#c8ccd8',fang:'#f0f0f0',ember:'#ff7a2a',tome:'#a07ad8',gun:'#ff4a1a'};
/* how far open a chest's lid is (0 shut, 1 open); each browser times the swing from when it first sees the chest open */
function chestOpenK(l){if(!l.o)return 0;if(l._oa===undefined)l._oa=G.t;return clamp((G.t-l._oa)/.35,0,1)}
const chestFade=l=>l.o&&l._oa!==undefined?clamp((CHEST.stay-(G.t-l._oa))/1.5,0,1):1;
function drawChest(l){const L=CHEST_LOOK[l.tier]||CHEST_LOOK[0],k=chestOpenK(l),x=Math.round(l.x),y=Math.round(l.y),R=(X,Y,w,h,c)=>{ctx.fillStyle=c;ctx.fillRect(x+X,y+Y,w,h)},sec=!!l.secret,th=sec?1.2:1;
  ctx.save();ctx.globalAlpha=chestFade(l);ctx.fillStyle='rgba(10,8,6,.35)';ctx.beginPath();ctx.ellipse(x,y+2,18*th,5,0,0,TAU);ctx.fill();
  if(sec&&!l.o){const pul=reduced?.6:.5+.5*Math.sin(G.t*4);ctx.save();ctx.globalCompositeOperation='lighter';
    const g=ctx.createLinearGradient(0,y-150,0,y);g.addColorStop(0,'rgba(255,60,90,0)');g.addColorStop(1,'rgba(255,90,160,'+(.22+.18*pul).toFixed(2)+')');ctx.fillStyle=g;ctx.fillRect(x-9,y-150,18,150);
    if(!reduced){ctx.translate(x,y-16);for(let i=0;i<8;i++){ctx.rotate(TAU/8+(i?0:G.t*.6));ctx.fillStyle='rgba(255,200,120,'+(.12+.1*pul).toFixed(2)+')';ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(46+12*pul,-5);ctx.lineTo(46+12*pul,5);ctx.closePath();ctx.fill()}}
    ctx.restore();ctx.save();ctx.globalCompositeOperation='lighter';const r=ctx.createRadialGradient(x,y-14,2,x,y-14,40);r.addColorStop(0,'rgba(255,150,210,'+(.45*pul).toFixed(2)+')');r.addColorStop(1,'rgba(255,60,120,0)');ctx.fillStyle=r;ctx.fillRect(x-40,y-54,80,80);ctx.restore()}
  // the body: planks, corner bands, a dark base and the lock plate
  const w=sec?30:26,hw=w/2;R(-hw,-14,w,14,L.b);R(-hw,-3,w,3,L.d);for(let i=-hw+6;i<hw-2;i+=6)R(i,-12,1,9,L.d);R(-hw,-14,3,14,L.t);R(hw-3,-14,3,14,L.t);R(-hw,-14,w,2,L.t);
  // the lid: an arched top that swings back about its rear edge; open, its dark inside shows behind the body
  const a=k*1.9,front=Math.max(0,Math.cos(a))*8,inside=Math.sin(a)*9;
  if(inside>.5){R(-hw+1,-14-Math.round(inside)-Math.round(front),w-2,Math.round(inside),L.d);R(-hw+1,-14-Math.round(inside)-Math.round(front),w-2,1,L.t);
    if(!reduced){ctx.save();ctx.globalCompositeOperation='lighter';const gl=ctx.createRadialGradient(x,y-15,1,x,y-15,26);gl.addColorStop(0,'rgba(255,236,170,'+(.75*k*chestFade(l)).toFixed(2)+')');gl.addColorStop(1,'rgba(255,200,90,0)');ctx.fillStyle=gl;ctx.fillRect(x-26,y-41,52,40);ctx.restore()}}
  if(front>.5){const fh=Math.round(front);R(-hw,-14-fh,w,fh,L.b);R(-hw+2,-15-fh,w-4,1,L.b);R(-hw,-14-fh,w,1,L.h);R(-hw,-14-fh,3,fh,L.t);R(hw-3,-14-fh,3,fh,L.t);if(fh>4)R(-hw,-14-Math.round(fh/2),w,1,L.t)}
  // lock: iron hasp, silver, gold, a purple gem, or the secret stash's skull with red eyes and bone horns
  if(sec){R(-4,-13,8,7,'#e8e0d0');R(-3,-11,2,2,L.g);R(1,-11,2,2,L.g);R(-2,-8,4,1,'#3a3030');if(!l.o){for(const s of [-1,1]){R(s*(hw+1)-(s<0?3:0),-24+(front<8?8-front|0:0),3,6,'#e8dcc0');R(s*(hw+3)-(s<0?2:0),-28+(front<8?8-front|0:0),2,4,'#d8ccb0')}}}
  else{R(-3,-12,6,6,L.t);R(-2,-11,4,4,L.h);if(L.g){R(-1,-10,2,2,L.g)}else R(-1,-9,2,2,L.d)}
  if(sec&&!l.o&&!reduced)for(let i=0;i<5;i++){const u=(G.t*.9+i/5)%1,sx=x+Math.sin(i*2.7+G.t)*20,sy=y-12-u*40;ctx.fillStyle='rgba(255,'+(220-u*80|0)+',220,'+(1-u).toFixed(2)+')';ctx.fillRect(sx-1,sy-1,2,2);if(i%2===0){ctx.fillRect(sx-3,sy,6,1);ctx.fillRect(sx,sy-3,1,6)}}
  ctx.restore()}
/* the gun lying in the world: turning and pulsing in a dark red flaming aura, with its name, rounds and a prompt */
function drawHellGun(l){const t=G.t,pul=reduced?.5:.5+.5*Math.sin(t*5),x=l.x,y=l.y-8+(reduced?0:Math.sin(t*3)*2);ctx.save();
  ctx.fillStyle='rgba(20,0,0,.45)';ctx.beginPath();ctx.ellipse(l.x,l.y+2,20,6,0,0,TAU);ctx.fill();
  ctx.globalCompositeOperation='lighter';ctx.strokeStyle='rgba(200,30,20,'+(.45+.4*pul).toFixed(2)+')';ctx.lineWidth=2;ctx.beginPath();ctx.ellipse(l.x,l.y+2,22+pul*5,(22+pul*5)*.4,0,0,TAU);ctx.stroke();
  const g=ctx.createRadialGradient(x,y,2,x,y,34+pul*6);g.addColorStop(0,'rgba(255,60,20,'+(.5*pul+.2).toFixed(2)+')');g.addColorStop(.6,'rgba(140,10,10,.25)');g.addColorStop(1,'rgba(80,0,0,0)');ctx.fillStyle=g;ctx.fillRect(x-42,y-42,84,84);
  if(!reduced)for(let i=0;i<16;i++){const u=(t*1.3+i/16)%1,ang=i*TAU/16+t*.8,fx=x+Math.cos(ang)*(i%2?22:15)*(1-u*.3),fy=y+8+Math.sin(ang)*7-u*44;ctx.fillStyle=u<.25?'rgba(255,200,90,.9)':u<.6?'rgba(230,60,20,.85)':'rgba(110,10,10,.6)';ctx.fillRect(fx-3,fy-4,6,9*(1-u)+2)}
  ctx.globalCompositeOperation='source-over';ctx.translate(x,y);const sc=2*(1+.07*pul);ctx.scale(sc,sc);const a=reduced?-.4:t*1.6;drawWeaponSprite(ctx,'hellfire',-Math.cos(a)*8,-Math.sin(a)*8,a,undefined,'#d9ac83');ctx.restore();
  const near=G.p&&dist(l,G.p)<HELLGUN.reach+40;ctx.save();ctx.font='700 12px "Barlow","Helvetica Neue",Arial,sans-serif';ctx.textAlign='center';const lb=HELLGUN.n+' · '+commas(l.ammo||0)+' rounds',w=ctx.measureText(lb).width;ctx.fillStyle='rgba(20,4,4,.85)';ctx.fillRect(l.x-w/2-4,l.y-58,w+8,16);ctx.fillStyle='#ff7a4a';ctx.fillText(lb,l.x,l.y-46);
  if(near){const tip=touchMode?'Use: take':'E: take';ctx.font='600 11px "Barlow","Helvetica Neue",Arial,sans-serif';ctx.fillStyle='#ffe0b0';ctx.fillText(tip,l.x,l.y-32)}ctx.restore()}
/* the fiery round's hit, the chest's pop and the spent gun's ash (2D; the voxel view draws its own) */
function drawLootFx(f,q,al){
  if(f.k==='hgHit'){if(reduced&&q>.5)return true;ctx.save();ctx.globalCompositeOperation='lighter';const R=(f.b?22:14)*(.4+q);const g=ctx.createRadialGradient(f.x,f.y,1,f.x,f.y,R);g.addColorStop(0,'rgba(255,230,150,'+(.8*al).toFixed(2)+')');g.addColorStop(.5,'rgba(255,90,20,'+(.6*al).toFixed(2)+')');g.addColorStop(1,'rgba(120,10,0,0)');ctx.fillStyle=g;ctx.fillRect(f.x-R,f.y-R,R*2,R*2);
    if(!reduced)for(let i=0;i<(f.b?9:6);i++){const sa=f.a+Math.PI+(i-3)*.45,d=6+q*(20+i*3),ex=f.x+Math.cos(sa)*d,ey=f.y+Math.sin(sa)*d-q*q*10+q*14;ctx.fillStyle=i%2?'rgba(255,200,80,'+al.toFixed(2)+')':'rgba(255,90,30,'+al.toFixed(2)+')';ctx.fillRect(ex-1,ey-1,2,2)}ctx.restore();return true}
  if(f.k==='chestPop'){const col=LOOT_ICON[f.got]||'#ffe080',up=Math.min(1,q*1.8),y=f.y-18-up*30;ctx.save();ctx.globalAlpha=q<.75?1:clamp((1-q)/.25,0,1);ctx.globalCompositeOperation='lighter';
    if(!reduced)for(let i=0;i<10;i++){const sa=i*TAU/10+q*2,d=8+q*36;ctx.fillStyle=f.tier>=4?'rgba(255,90,160,.9)':'rgba(255,230,140,.9)';ctx.fillRect(f.x+Math.cos(sa)*d-1,f.y-16+Math.sin(sa)*d*.5-q*20-1,2,2)}
    ctx.globalCompositeOperation='source-over';ctx.fillStyle='rgba(10,8,6,.6)';ctx.beginPath();ctx.arc(f.x,y,7,0,TAU);ctx.fill();ctx.fillStyle=col;
    if(['copper','stash','royal'].includes(f.got)){for(let i=0;i<(f.got==='royal'?4:f.got==='stash'?3:2);i++)ctx.fillRect(f.x-4,y+2-i*3,8,2)}else if(f.got==='gun'){ctx.save();ctx.translate(f.x,y);drawWeaponSprite(ctx,'hellfire',-8,0,0,undefined,'#d9ac83');ctx.restore()}else{ctx.beginPath();ctx.arc(f.x,y,4.5,0,TAU);ctx.fill();ctx.fillStyle='#fff';ctx.fillRect(f.x-1,y-3,2,2)}
    ctx.restore();return true}
  if(f.k==='hgAsh'){ctx.save();if(!reduced)for(let i=0;i<14;i++){const u=q,sa=i*2.39,d=4+u*28;ctx.fillStyle=i%3?'rgba(70,60,56,'+al.toFixed(2)+')':'rgba(255,90,30,'+al.toFixed(2)+')';ctx.fillRect(f.x+Math.cos(sa)*d-1.5,f.y-24+Math.sin(sa)*d*.6-u*26,3,3)}ctx.restore();return true}
  return false}
/* the animals in the flat pictures: small block drawings, side on */
const BEAST_2D={bird:['#7a5a3c','#3f7cc4','#2c2a34'],cat:['#d98a3c','#8a8782','#26232a'],dog:['#c98a48','#f0ece2','#3a3230'],rabbit:['#9a7450','#f2efe8','#7e7c80'],cow:['#f2efe8','#8a5432','#b0622c'],goat:['#ece6d8','#8a6a4a','#34302e'],fox:['#d8642a','#e8ecf0','#4a4a54'],butterfly:['#f0a030','#4a9ae8','#f4f0e0'],fish:['#f07a30','#a8bcc8','#6a8a4a']};
function drawBeast(o){const c=BEAST_2D[o.k][o.v]||'#888',f=Math.cos(o.a)<0?-1:1,t=G.t+(o.seed||0),mv=o.st===2||o.st===3,K={bird:[7,4,2],cat:[12,5,5],dog:[14,6,7],rabbit:[9,6,3],cow:[26,13,8],goat:[17,8,8],fox:[14,5,6]}[o.k],R=(k,x,y,w,h)=>{ctx.fillStyle=k;ctx.fillRect(x,y,w,h)};if(o.k!=='fish')shadow(o.x,o.y,FAUNA.kinds[o.k].r*.8);
  ctx.save();ctx.translate(o.x,o.y-(o.z||0)*.6);ctx.scale(f*1.3,o.st===5?-1.3:1.3);if(o.st===5&&K)ctx.translate(0,K[1]+K[2]);
  if(o.k==='butterfly'){const w=2+Math.abs(Math.sin(t*14))*4;R(c,-w,-8,w*2,4);R('#2a1a10',-.7,-9,1.4,6)}
  else if(o.k==='fish'){ctx.globalAlpha=.8;R(c,-6,-3,11,5);R(c,-10,-4+Math.sin(t*8),4,6);R('#17130f',3,-2,1.4,1.4)}
  else{const [L,H,G2]=K,s=mv?Math.sin(t*12)*2:0,eat=o.st===1;if(o.st!==4)for(const [x,q] of [[-L/2+1,s],[-L/2+4,-s],[L/2-5,s],[L/2-2,-s]])R('#4a3a2c',x+q*.4,-G2,o.k==='cow'?3:2,G2);R(c,-L/2,-G2-H,L,H);const hx=L/2-1,hy=eat?-G2-H*.4:-G2-H-(o.k==='bird'?2:4),hs=o.k==='cow'?9:o.k==='bird'?4:6;R(c,hx,hy,hs,hs*.9);R('#17130f',hx+hs-2,hy+hs*.25,1.4,1.4);
    if(o.k==='rabbit')R(c,hx,hy-6,2,6);else if(o.k==='bird'){R('#e0b040',hx+hs,hy+1.6,2.4,1.2);if(o.st===4)R(c,-3,-G2-H-2-Math.sin(t*18)*5,5,Math.abs(Math.sin(t*18)*5)+1)}else{R(c,hx+1,hy-2,2,2);R(c,-L/2-5,-G2-H+1,5,o.k==='fox'?3:1.6)}if(o.k==='cow'&&o.v===0){R('#26221f',-6,-G2-H+1,7,6)}}
  ctx.restore()}
function drawLoot(l){if(l.kind==='chest'){drawChest(l);return}if(l.kind==='hgun'){drawHellGun(l);return}if(l.kind==='tbow'){ctx.save();ctx.translate(l.x,l.y);ctx.scale(1.8,1.8);drawWeaponSprite(ctx,'bow',2,-3,-.65,undefined,'#d9ac83');ctx.restore();return}const c=l.kind==='item'?RAR[l.item.rar].c:l.kind==='weapon'?'#f0c23c':l.kind==='gold'?'#e8c95c':l.kind==='potions'?'#ff6a7a':l.kind==='fast'?'#6fb4ff':l.kind==='food'?'#c87038':'#c88cff',y=l.y-3+Math.sin(l.t*3)*1.8;
  if(l.kind==='weapon'){const owned=G.p.weapons.includes(l.w),W=WEAPONS[l.w];ctx.save();ctx.translate(l.x,y);ctx.scale(1.8,1.8);drawWeaponSprite(ctx,l.w==='fists'?'fist':l.w,-3,1,-.65,undefined,'#d9ac83');ctx.restore();if(!owned){ctx.font='700 12px "Barlow","Helvetica Neue",Arial,sans-serif';ctx.textAlign='center';const lb=W.n+' (power '+W.p+')',w=ctx.measureText(lb).width;ctx.fillStyle='rgba(6,10,20,.82)';ctx.fillRect(l.x-w/2-4,l.y-34,w+8,16);ctx.fillStyle='#f0c23c';ctx.fillText(lb,l.x,l.y-22)}return}
  if(l.kind==='item'){const g=ctx.createLinearGradient(0,l.y-54,0,l.y);g.addColorStop(0,'rgba(255,255,255,0)');g.addColorStop(1,c+'aa');ctx.fillStyle=g;ctx.fillRect(l.x-3,l.y-54,6,54);ctx.save();ctx.translate(l.x,y);ctx.rotate(.78);ctx.fillStyle=c;ctx.fillRect(-5,-5,10,10);ctx.fillStyle='#12203a';ctx.fillRect(-2,-2,4,4);ctx.restore();
    ctx.font='700 12px "Barlow","Helvetica Neue",Arial,sans-serif';ctx.textAlign='center';const w=ctx.measureText(l.item.name).width;ctx.fillStyle='rgba(6,10,20,.82)';ctx.fillRect(l.x-w/2-4,l.y-73,w+8,16);ctx.fillStyle=c;ctx.fillText(l.item.name,l.x,l.y-61)}
  else if(l.kind==='gold'){ctx.fillStyle=c;ctx.beginPath();ctx.arc(l.x-2,y,3.2,0,TAU);ctx.arc(l.x+3,y+2,3.2,0,TAU);ctx.fill()}
  else if(POT_OF[l.kind]){ctx.fillStyle='rgba(6,10,20,.3)';ctx.beginPath();ctx.ellipse(l.x,l.y+7,8,3,0,0,TAU);ctx.fill();potPut(potPic(POT_OF[l.kind],96),l.x,y-4,24)}
  else if(l.fr){const m=l.fr==='mush';if(m){ctx.fillStyle='#f0e6d0';ctx.fillRect(l.x-2,y-1,4,6)}ctx.fillStyle=l.fr==='berry'?'#7a4ae0':m?'#d8503a':'#e04038';ctx.beginPath();if(m)ctx.ellipse(l.x,y-1,6,4.5,0,Math.PI,TAU);else if(l.fr==='berry')for(const [i,j] of [[-3,1],[3,1],[0,-3]]){ctx.moveTo(l.x+i+3,y+j);ctx.arc(l.x+i,y+j,3,0,TAU)}else ctx.arc(l.x,y,5,0,TAU);ctx.fill();if(!m){ctx.fillStyle='#4aa040';ctx.fillRect(l.x,y-8,4,3)}}
  else{ctx.fillStyle=c;ctx.fillRect(l.x-6,y-3,6,6);ctx.fillStyle='#fff';ctx.fillRect(l.x,y-3,6,6)}}
const TANK_BAR=new WeakMap();
/* Voxel and Pixel 3D: marks that belong on the ground (danger cones, telegraphs, elite rings) are drawn on the ground layer even
   when their owner is being painted onto an upright card, so they lie flat instead of standing up */
const vxGround=()=>W3.baking&&W3.uctx?W3.uctx:ctx;
/* Stamina: a thin bar right under the mana bar. Green when full enough, amber when low, red and pulsing when empty;
   it brightens a step for each run speed while running. */
const stamNow=p=>p.stam===undefined?stamMax(p):p.stam;
const stamCol=p=>{const k=stamNow(p)/stamMax(p),t=p.sprint?runTier(p):0;return k<=0?(Math.floor(G.t*6)%2?'#e8463f':'#7a2420'):k<.25?'#e8a03a':['#5fae3a','#7bc24a','#98d65a','#b8ea6e'][t]};
function stamStrip(p,x,y,w,h){const k=clamp(stamNow(p)/stamMax(p),0,1),t=p.sprint?runTier(p):0;
  ctx.fillStyle='rgba(10,8,4,.85)';ctx.fillRect(x,y,w,h);ctx.fillStyle=k<=0?(Math.floor(G.t*6)%2?'#e8463f':'#7a2420'):k<.25?'#e8a03a':['#8fd65e','#a8e86e','#c6f282','#e6ff9c'][t];ctx.fillRect(x,y,w*k,h)}
/* the watchtowers in the flat pictures: a round wall with its doorway, the floor inside, and the ladder on the far wall */
const FENCE_2D=['#8a6238','#5e4630','#9a8458','#4c4644','#6a5a62','#7c7a68','#9a5438','#54402e','#3a3440','#8c8a96'];
function drawFences2D(){if(!fencesOn())return;const c=FENCE_2D[(G.stage-1)%10];for(const f of G.w.fences){if(Math.abs(f.x-G.p.x)>1400||Math.abs(f.y-G.p.y)>1000)continue;const u=f.dn?clamp((G.t-f.dt)/.42,0,1):0,k=u*u,h=22*(1-k),R=(x,y,w,q)=>{ctx.fillStyle=c;ctx.fillRect(x,y,w,q)};ctx.save();ctx.translate(f.x,f.y);
  if(f.v){const w=2+k*20*f.dn;R(Math.min(0,w),-20-h*.9,Math.max(3,Math.abs(w)),40);ctx.fillStyle='#2a1e14';ctx.fillRect(-2,-22-h,4,h+4)}else{const o=f.dn*k*16;R(-20,-h*.85+o,40,3);R(-20,-h*.42+o*.6,40,3);ctx.fillStyle='#2a1e14';ctx.fillRect(-21,-h-1,3,h+2);if(f.end)ctx.fillRect(18,-h-1,3,h+2)}ctx.restore()}}
/* Hills in the flat pictures (Z-296, owner 2026-12-25: "the hills appear floating, player can go inside it"). They used to be pale plates, each drawn a little higher than the
   ground it stood for. Now a hill is the shade of its real height (hillZ, the ground the rules and Voxel use), right where you walk: lit from the north-west, dark on the
   south-east, a ledge at every HILL_2D.step of height and a shadow at its foot. The owner's own hills (HILL_TOPS), which these views left out, are drawn the same way.
   One small canvas for each hill, made when it first comes into view */
const HILL_2D={c:4,step:24,pad:44},HILL_PIC=[new WeakMap(),new WeakMap()];
function hillPic(h,at,a,b){const d3=W3.d3?1:0,had=HILL_PIC[d3].get(h);if(had)return had;/* the light and the dark are the stage's own ground, lighter and darker */const gc=parseInt((G.w.biome.g[0]||'#4a8a3a').slice(1),16),gr=[gc>>16,gc>>8&255,gc&255],hi=gr.map((v,i)=>Math.min(255,Math.round(v*1.25+[86,82,52][i]))),lo=gr.map(v=>Math.round(v*.16+4)),pow=d3?1.35:1.1;const C=HILL_2D.c,P=HILL_2D.pad,x0=Math.floor((h.x-a-P)/C)*C,y0=Math.floor((h.y-b-P)/C)*C,w=Math.ceil((a+P)*2/C)+1,n=Math.ceil((b+P)*2/C)+1,Z=new Float32Array(w*n);
  for(let j=0;j<n;j++)for(let i=0;i<w;i++)Z[j*w+i]=at(x0+(i+.5)*C,y0+(j+.5)*C);
  const cv=document.createElement('canvas');cv.width=w;cv.height=n;const g=cv.getContext('2d'),D=g.createImageData(w,n),z=(i,j)=>i<0||j<0||i>=w||j>=n?0:Z[j*w+i],S=HILL_2D.step;
  for(let j=0;j<n;j++)for(let i=0;i<w;i++){const v=z(i,j);let s=0;if(v>1.5){const gx=(z(i+1,j)-z(i-1,j))/(2*C),gy=(z(i,j+1)-z(i,j-1))/(2*C),k=Math.floor(v/S);
      s=(gx*.55+gy*.85)/Math.sqrt(1+gx*gx+gy*gy)*.62+Math.min(.13,v/S*.022);s=Math.round(s*18)/18;/* a few plain tones, as in the rest of the picture */
      if(Math.floor(z(i,j+1)/S)<k||Math.floor(z(i+1,j)/S)<k)s-=.16;else if(Math.floor(z(i,j-1)/S)<k||Math.floor(z(i-1,j)/S)<k)s+=.12;if(z(i,j+1)<=1.5||z(i+1,j)<=1.5)s-=.14}
    else{let m=0;for(let q=1;q<=9;q++)m=Math.max(m,z(i-Math.round(q*.6),j-q)-q*C*.9);if(m>0)s=-.2}
    if(!s)continue;const o=(j*w+i)*4,c=s>0?hi:lo;for(let q=0;q<3;q++)D.data[o+q]=c[q];D.data[o+3]=Math.round(Math.min(.62,Math.abs(s)*pow)*255)}
  g.putImageData(D,0,0);const o={cv,x:x0,y:y0,w:w*C,h:n*C};HILL_PIC[d3].set(h,o);return o}
function drawHills2D(){const c=G.cam,vw=W/zoom/2+HILL_2D.pad,vh=H/zoom/2+HILL_2D.pad,put=(h,at,a,b)=>{if(Math.abs(h.x-c.x)>a+vw||Math.abs(h.y-c.y)>b+vh)return;const o=hillPic(h,at,a,b);ctx.imageSmoothingEnabled=false;ctx.drawImage(o.cv,o.x,o.y,o.w,o.h)};
  const L=G.w.hills||[];for(const h of L)put(h,(x,y)=>{const z=hillAt(h,x,y);return z>0&&z>=hillsAt(L,x,y)-1e-6?z:0},h.a,h.b);const n=G.pvp?0:pcMap();if(n)for(const h of pcHills(n))put(h,(x,y)=>pcHillAt(h,x,y),h.r,h.r)}
function drawTower2D(){const C=havenLook();for(const w of towers()){ctx.save();ctx.translate(w.x,w.y);ctx.rotate(w.a);const disc=(r,c)=>{ctx.fillStyle=c;ctx.beginPath();ctx.arc(0,0,r,0,TAU);ctx.fill()};disc(WATCH.r+3,C[0]);disc(WATCH.r,C[3]);disc(WATCH.in+2,C[0]);disc(WATCH.in,C[2]);
    for(let i=1;i<16;i++){const a=i*TAU/16;ctx.fillStyle=C[1];ctx.fillRect(Math.cos(a)*58-3,Math.sin(a)*58-3,6,6)}ctx.fillStyle=C[2];ctx.fillRect(WATCH.in-6,-WATCH.door,WATCH.r-WATCH.in+12,WATCH.door*2);
    ctx.fillStyle='#3a2412';ctx.fillRect(-52,-10,8,3);ctx.fillRect(-52,7,8,3);for(let i=0;i<3;i++)ctx.fillRect(-51+i*3,-9,1.6,18);ctx.restore()}}
/* the barracks in the flat pictures: its floor, its walls with the door in the south one, and what stands inside */
function drawBenchHint(){const n=touchMode||G.mode!=='play'||G.relax?0:benchAt(G.p);if(!n)return;const m=benchMid(benches()[(n-1)>>1],benchK());ctx.font='600 13px "Barlow","Helvetica Neue",Arial,sans-serif';ctx.textAlign='center';ctx.lineWidth=3;ctx.strokeStyle='#07080a';ctx.strokeText('Sit (E)',m.x,m.y+34);ctx.fillStyle='#f3f5f8';ctx.fillText('Sit (E)',m.x,m.y+34)}
function drawBunk2D(){const s=bunkHere();if(!s)return;const C=havenLook(),W2=BUNK.w/2,D2=BUNK.d/2,t=BUNK.t,b=(x,y,w,h,c)=>{ctx.fillStyle=c;ctx.fillRect(s.x+x,s.y+y,w,h)};b(-W2,-D2,W2*2,D2*2,'#8a6238');for(let i=1;i<9;i++)b(-W2,-D2+i*20,W2*2,1.5,'#6e4c2a');
  b(-34,-6,68,36,'#5a3a22');b(-30,-2,60,28,'#a87848');b(-10,8,8,8,'#f0c84a');for(const y of [-40,40]){b(-109,y-39,42,78,'#5a3a22');b(-106,y-36,36,72,'#e6dcc8');b(-106,y-14,36,50,C[5]);b(-102,y-34,28,14,'#ffffff')}b(-6,-80,46,14,'#5a3a22');for(let i=0;i<4;i++)b(-2+i*11,-77,6,8,['#d83a3a','#4a8ae0','#c88cff','#9be36a'][i]);b(-60,-80,40,14,'#6a625a');b(-50,-76,20,9,'#ff8a2a');b(92,-62,16,60,'#7a5230');b(100,28,8,36,'#c8a070');
  /* the barracks' heavy furniture (pieces.js), where it stands in the way */for(const q of (hardSet()||{L:[]}).L)if(q.room&&q.id!=='OakTable'){const X=q.x-s.x,Y=q.y-s.y,u=q.hx+q.r,v=q.hy+q.r;b(X-u,Y-v-14,2*u,2*v+14,'#5a3a22');b(X-u+2,Y-v-12,2*u-4,2*v-2,'#9a6c40')}
  const w='#4a2f1a';b(-W2,-D2,W2*2,t,w);b(-W2,-D2,t,D2*2,w);b(W2-t,-D2,t,D2*2,w);for(const q of [-W2,BUNK.door/2])b(q,D2-t,W2-BUNK.door/2,t,w);
  /* the door, across the doorway or standing open outside it */if(s.shut){b(-BUNK.door/2,D2-t+2,BUNK.door,t-3,'#8a6038');b(BUNK.door/2-12,D2-t+3,5,4,'#e0b050')}else b(-BUNK.door/2-5,D2-2,6,BUNK.door*.6,'#8a6038');
  if(bunkDoorAt(G.p)&&!touchMode){ctx.font='600 13px "Barlow","Helvetica Neue",Arial,sans-serif';ctx.textAlign='center';ctx.lineWidth=3;ctx.strokeStyle='#07080a';ctx.strokeText(bunkDoorWord(G.p)+' (E)',s.x,s.y+D2+18);ctx.fillStyle='#f3f5f8';ctx.fillText(bunkDoorWord(G.p)+' (E)',s.x,s.y+D2+18)}}
function drawSafe(){if(!(W3.d3&&W3.f&&W3.f.iso))drawHills2D();if(G.relax){/* no castle, but the watchtower is part of the land */if(W3.d3&&W3.f&&W3.f.iso)vxTower();else{hpBegin();if(!hpTowers())drawTower2D()}return}if(W3.d3&&W3.f&&W3.f.iso){vxSafe();return}hpBegin();{const a=hpTowers(),b=hpBunk(),c=hpCastle();if(!a)drawTower2D();if(!b)drawBunk2D();drawBenchHint();if(c)return}/* the plain drawings, until the pictures of the buildings are here */const s=G.safe,on=G.p.nearSafe;ctx.fillStyle=on?'rgba(111,220,160,.5)':'rgba(111,220,160,.28)';ctx.beginPath();ctx.ellipse(s.x,s.y,120,76,0,0,TAU);ctx.fill();ctx.strokeStyle='#6fdca0';ctx.lineWidth=3;ctx.stroke();/* the haven castle's walls seen from above (solid in the rules), with towers at the corners and the gate gap in the south
     wall: pale stone for heroes, black stone with red for villains (2026-12-10) */{const C=havenLook(),hx=HAVEN.w/2,hy=HAVEN.d/2,t=HAVEN.t,dw=HAVEN.door/2,wl=(x0,y0,x1,y1)=>{ctx.fillStyle=C[0];ctx.fillRect(s.x+x0-1,s.y+y0-1,x1-x0+2,y1-y0+2);ctx.fillStyle=C[1];ctx.fillRect(s.x+x0,s.y+y0,x1-x0,y1-y0);ctx.fillStyle=C[2];ctx.fillRect(s.x+x0,s.y+y0,x1-x0,2);ctx.fillStyle=C[0];for(let x=x0+4;x<x1-4;x+=14)if(y1-y0<x1-x0)ctx.fillRect(s.x+x,s.y+y0+2,5,2);for(let y=y0+4;y<y1-4;y+=14)if(y1-y0>x1-x0)ctx.fillRect(s.x+x0+2,s.y+y,2,5)};wl(-hx,-hy,hx,-hy+t);wl(-hx,-hy,-hx+t,hy);wl(hx-t,-hy,hx,hy);wl(-hx,hy-t,-dw,hy);wl(dw,hy-t,hx,hy);
     for(const [a,b] of [[-1,-1],[1,-1],[-1,1],[1,1]]){const x=s.x+a*hx,y=s.y+b*hy,q=HAVEN.cor;for(const [k,c] of [[q+2,C[0]],[q,C[3]],[q*.62,C[4]],[5,C[5]]]){ctx.fillStyle=c;ctx.beginPath();ctx.arc(x,y,k,0,TAU);ctx.fill()}}
     // the windows along the walls
     ctx.fillStyle=C[5];for(const u of [-.62,-.3,.3,.62]){ctx.fillRect(s.x+u*hx*1.1-14,s.y-hy+t-3,28,3);ctx.fillRect(s.x+u*hx*1.1-14,s.y+hy-3,28,3)}for(const u of [-.6,-.2,.2,.6]){ctx.fillRect(s.x-hx,s.y+u*hy-16,3,32);ctx.fillRect(s.x+hx-3,s.y+u*hy-16,3,32)}}
  const sy=s.y-HAVEN.d/2-22,nm=G.story?storySafeName():havenName().toUpperCase(),L=havenLook();ctx.fillStyle=L[0];ctx.fillRect(s.x-66,sy-17,132,24);ctx.fillStyle=L[3];ctx.fillRect(s.x-64,sy-15,128,20);ctx.fillStyle=L[5];ctx.fillRect(s.x-64,sy-15,128,3);ctx.fillStyle='#f0e2c4';ctx.font='900 14px "Barlow","Helvetica Neue",Arial,sans-serif';ctx.textAlign='center';ctx.fillText(nm,s.x,sy,124)}
/* The haven castle's look for the 2D views: outline, wall, wall top, tower, tower roof, finial. Heroes and villains differ. */
const havenEvil=()=>!!(G&&G.p)&&factionOf(G.p.char)==='villain';
const havenLook=()=>havenEvil()?['#0c0810','#2c2833','#3d3645','#26222c','#2a1e30','#ff3a24']:['#5a5040','#c9bfa8','#e4dccb','#bfb59e','#3d5a9c','#d9a22a'];
const havenName=()=>havenEvil()?'Dread Keep':'Haven Castle';
function drawGate(){const g=G.gate;if(G.boss||G.swarm||G.relax||G.pvp)return;const o=g.open,t=G.t;ctx.fillStyle=o?'rgba(232,70,63,.4)':'rgba(40,44,58,.65)';ctx.beginPath();ctx.ellipse(g.x,g.y,48,30,0,0,TAU);ctx.fill();ctx.strokeStyle=o?'#ff6a5f':'#5a6070';ctx.lineWidth=4;ctx.stroke();
  if(o){ctx.strokeStyle='rgba(255,200,190,.8)';ctx.lineWidth=2;for(let i=0;i<3;i++){const a=t*2+i*2.1;ctx.beginPath();ctx.ellipse(g.x,g.y,32,18,0,a,a+1.4);ctx.stroke()}}
  if(tpWant()&&TP.k>.5)return;/* its word stands over it there: pov.js povGate */ctx.fillStyle='#223040';ctx.fillRect(g.x-52,g.y-60,104,20);ctx.fillStyle=o?'#ff8f80':'#a0a8b8';ctx.font='700 14px "Barlow","Helvetica Neue",Arial,sans-serif';ctx.textAlign='center';ctx.fillText(o?'BOSS GATE':G.story?'SEALED':'LOCKED',g.x,g.y-45)}
/* The Warrens' dark with round holes of light, on its own sheet: rings that cross stay open where they cross */
let DARK_CV=null;function darkHoles(ls,x,y,w,h,{fill=['rgba(2,4,14,.9)'],beam=.8,iso=false}={}){const m=ctx.getTransform(),q=.5,c=DARK_CV||(DARK_CV=document.createElement('canvas')),cw=Math.max(1,Math.ceil(w*m.a*q)),ch=Math.max(1,Math.ceil(h*m.d*q)),k=m.a*q;if(c.width!==cw||c.height!==ch){c.width=cw;c.height=ch}const g=c.getContext('2d');
  g.setTransform(1,0,0,1,0,0);g.globalAlpha=1;g.globalCompositeOperation='source-over';g.clearRect(0,0,cw,ch);for(const s of fill){g.fillStyle=s;g.fillRect(0,0,cw,ch)}g.globalCompositeOperation='destination-out';g.fillStyle='#000';for(const [a,b,r] of ls){g.beginPath();g.arc((a-x)*k,(b-y)*k,r*k,0,TAU);g.fill()}
  /* the flashlight opens it too, as it does in third person (post.js) */if(beam>0)for(const L of torchAll()){g.globalAlpha=beam;torchDraw(g,L,x,y,k,iso)}ctx.drawImage(c,x,y,w,h)}
/* ---- The flashlight (F, torchOn in ui.js) in every kind of graphics (Z-272, owner 2026-12-24: "enable flashlight on all graphics, 2d,3d and so on") ----
   Voxel and Pixel 3D work the beam out in the shader (vxLamp and pxLamp in effects3d.js, three/post.js); Classic 2D lays the night over the picture as a sheet with
   the beam cut out of it. TORCH has the same numbers as the shader: the cone's edge (cosines), where it fades, and the pool of light round one's feet.
   Playing together, everybody sees everybody's (Z-292): each player's tor says whether theirs is on, and max of them are drawn, the nearest first. */
const TORCH={cos:[.8,.93],far:[300,560],pool:.6,near:[30,120],up:16,max:6,back:124,side:330,col:[255,238,200],glow:.13,dim:.3};let TORCH_CV=null;
/* where it is held and where it points, or null while it is off */
function torchAt(){const p=G.p;return!torchOn||!p||p.deadT>0||p.respawnT>0?null:G.relax?relaxTorchAt():{x:p.x,y:p.y,z:(p.fz||0)+(p.lz||0),a:p.face||0}}
/* the others' (Z-292, owner 2026-12-24: "during party play, when one opens flashlight, others can see it too, light sync") */
function torchOthers(){const p=G.p;if(!p||G.relax||!G.players||G.players.length<2)return[];return G.players.filter(q=>q!==p&&q.tor&&!abilStealth(q)&&!(q.deadT>0)&&!(q.respawnT>0)&&dist(p,q)<1500).sort((a,b)=>dist(a,p)-dist(b,p)).slice(0,TORCH.max).map(q=>({x:q.x,y:q.y,z:(q.fz||0)+(q.lz||0),a:q.face||0}))}
const torchAll=()=>{const L=torchAt(),o=torchOthers();return L?[L,...o]:o};
/* how bright it is at x ahead and y to the side: 0 to 1 */
function torchLit(x,y){const s=([a,b],v)=>{v=clamp((v-a)/(b-a),0,1);return v*v*(3-2*v)},L=Math.hypot(x,y);return Math.max(s(TORCH.cos,x/Math.max(L,1))*(1-s(TORCH.far,L)),TORCH.pool*(1-s(TORCH.near,L)))}
/* the beam as a picture at half size, pointing right, painted once */
function torchBeam(){if(TORCH_CV)return TORCH_CV;const w=(TORCH.far[1]+TORCH.back)/2,h=TORCH.side,c=document.createElement('canvas');c.width=w;c.height=h;const g=c.getContext('2d'),I=g.createImageData(w,h);
  for(let j=0;j<h;j++)for(let i=0;i<w;i++){const k=(j*w+i)*4;I.data.set(TORCH.col,k);I.data[k+3]=255*torchLit(i*2+1-TORCH.back,j*2+1-TORCH.side)}g.putImageData(I,0,0);return TORCH_CV=c}
/* put the beam on g, whose corner is at (x,y) and whose scale is k; iso: g is the screen of the voxel view, which looks at the ground aslant */
function torchDraw(g,L,x=0,y=0,k=1,iso=false){let X=L.x,Y=L.y-TORCH.up-(L.z||0),e=[1,0,0,1];if(iso){const f=W3.f,C=f.cam,P=vxScreen(L.x,L.y,18+(L.z||0)),s=P.k||f.s,R=C&&C.R0||FX3.mod.ISO_R,U=C&&C.FU||FX3.mod.ISO_U,q=s*Math.sin(C?C.th:FX3.mod.ISO_ELEV);X=P.x;Y=P.y;e=[R[0]*s,-U[0]*q,R[1]*s,-U[1]*q]}
  g.save();g.transform(e[0]*k,e[1]*k,e[2]*k,e[3]*k,(X-x)*k,(Y-y)*k);g.rotate(L.a);g.drawImage(torchBeam(),-TORCH.back,-TORCH.side,TORCH.far[1]+TORCH.back,TORCH.side*2);g.restore()}
/* Classic 2D at night with the flashlight on: the night's colour, a little darker, open along the beam, and some warm light in it */
function torchNight(cam,vw,vh,tint,n){const L=torchAll();if(!L.length||!(n>.02))return false;/* only your own makes the rest of the night darker, and not on a ride (RELAX.clear) */const own=torchAt()&&!G.relax?1:0;darkHoles([],cam.x-vw/2-20,cam.y-vh/2-20,vw+40,vh+40,{fill:['rgba('+tint.c.join(',')+','+tint.a.toFixed(3)+')','rgba(0,0,0,'+(TORCH.dim*n*own).toFixed(3)+')'],beam:Math.min(1,n*1.2)*.95});
  ctx.save();ctx.globalCompositeOperation='lighter';ctx.globalAlpha=TORCH.glow*n;for(const q of L)torchDraw(ctx,q);ctx.restore();return true}
/* the open fires and the lamp posts light a smaller ring there. Only the picture: what counts as light in the rules is still the lanterns (lanternLights) */
const fireGlow=()=>{const near=o=>G.p&&Math.abs(o.x-G.p.x)<1500&&Math.abs(o.y-G.p.y)<1100;return(G.w.lamps||[]).filter(near).map(o=>[o.x,o.y,WARREN.light*.62]).concat((G.w.posts||[]).filter(near).map(o=>[o.x,o.y,WARREN.light*.7]))};
function drawWarrenDark(cam,vw,vh,D3){if(G.stage!==8||G.story||G.pvp/* a match is fought in the light (owner 2026-12-25) */||(G.boss&&G.boss.fin&&G.boss.fin.dark))return;const ls=lanternLights().map(o=>[o.x,o.y,WARREN.light]).concat(fireGlow()),tk=D3&&W3.f&&W3.f.cam&&W3.f.cam.tp||0;if(tk>.99)return;// third person has its own dark (vxMurk)
  ctx.save();ctx.globalAlpha=1-tk;
  if(D3&&W3.f&&W3.f.iso){/* Voxel only: in Pixel 3D the map's own places are right */ctx.setTransform(dpr,0,0,dpr,0,0);darkHoles(ls.map(o=>{const P=vxScreen(o[0],o[1],12);return[P.x,P.y,o[2]*(P.k||W3.f.s||zoom)]}),0,0,W,H,{iso:true});
    ctx.globalCompositeOperation='lighter';for(const o of ls){const P=vxScreen(o[0],o[1],12),R=o[2]*(P.k||W3.f.s||zoom),g=ctx.createRadialGradient(P.x,P.y,2,P.x,P.y,R);g.addColorStop(0,'rgba(255,222,130,.2)');g.addColorStop(1,'rgba(255,190,70,0)');ctx.fillStyle=g;ctx.fillRect(P.x-R,P.y-R,R*2,R*2)}}
  else{const x=cam.x-vw/2-20,y=cam.y-vh/2-20;darkHoles(ls,x,y,vw+40,vh+40,D3?{fill:['rgba(4,7,20,.7)'],beam:1}:{});/* Pixel 3D: dark, but not black (owner 2026-12-24) */
    ctx.globalCompositeOperation='lighter';for(const [ox,oy,R] of ls){const g=ctx.createRadialGradient(ox,oy-8,2,ox,oy-8,R);g.addColorStop(0,'rgba(255,222,130,.2)');g.addColorStop(1,'rgba(255,190,70,0)');ctx.fillStyle=g;ctx.fillRect(ox-R,oy-R-8,R*2,R*2)}}
  ctx.restore()}
function render(){
  const cam=G.cam,sx=G.shake>.05?rnd(-G.shake,G.shake):0,sy=G.shake>.05?rnd(-G.shake,G.shake):0,vw=W/zoom,vh=H/zoom;
  // Pixel 3D draws the ground, walls and props in Three.js; the 2D code below then draws onto its layers
  const D3=w3On(),VX=D3&&vxOn();pkWatch();
  if(D3)w3Begin(cam,sx,sy);
  else{ctx.setTransform(dpr,0,0,dpr,0,0);ctx.fillStyle='#22262e';ctx.fillRect(0,0,W,H);
  ctx.setTransform(zoom*dpr,0,0,zoom*dpr,(W/2-(cam.x+sx)*zoom)*dpr,(H/2-(cam.y+sy)*zoom)*dpr)}
  const l=Math.floor((cam.x-vw/2)/T)-1,r=Math.ceil((cam.x+vw/2)/T)+1,t=Math.floor((cam.y-vh/2)/T)-1,b=Math.ceil((cam.y+vh/2)/T)+1;
  wxView();if(!D3){ctx.imageSmoothingEnabled=false;drawTiles(l,t,r,b);drawBushes(l,t,r,b);wxGround(l,t,r,b);drawFall2D(l,t,r,b)}
  const inView=VX?vxInView:o=>o.x>cam.x-vw/2-90&&o.x<cam.x+vw/2+90&&o.y>cam.y-vh/2-60&&o.y<cam.y+vh/2+150;
  G.w.cars.forEach(c=>{if(inView(c))drawCar(c)});
  drawDecals(inView);if(VX)vxMarks();
  G.fx.forEach(f=>{if(f.k==='corpse'){if(VX){if(inView(f))vxCorpse(f);return}ctx.globalAlpha=clamp(f.t/1.5,0,1);blit(ctx,f.name,f.x,f.y,2,'ko',0,false,Math.PI/2);ctx.globalAlpha=1}});
  drawSafe();drawGate();arenaGround();if(G.story)drawStoryWorld(inView);
  {const a=G.enemies.find(e=>e.fleshSplit&&e.fleshSide===1),b=G.enemies.find(e=>e.fleshSplit&&e.fleshSide===2);if(a&&b&&!a.fleshDown&&!b.fleshDown&&dist(a,b)<FLESH.apart){ctx.save();ctx.strokeStyle='rgba(120,235,150,.8)';ctx.lineWidth=3;ctx.setLineDash([8,7]);ctx.beginPath();ctx.moveTo(a.x,a.y-24);ctx.lineTo(b.x,b.y-24);ctx.stroke();ctx.setLineDash([]);ctx.textAlign='center';ctx.font='700 13px "Barlow","Helvetica Neue",Arial,sans-serif';ctx.fillStyle='#a6efae';ctx.fillText('HEALING', (a.x+b.x)/2,(a.y+b.y)/2-35);ctx.restore()}}
  for(const q of G.players){if(q.deadT>0||q.respawnT>0)continue;const a=auraOf(q);if(!a||!inView(q))continue;ctx.save();ctx.globalAlpha=.22;ctx.strokeStyle=a.col;ctx.lineWidth=2;ctx.setLineDash([8,8]);ctx.beginPath();ctx.arc(q.x,q.y,AURA_RADIUS,0,TAU);ctx.stroke();ctx.restore()}
  const PVB=VX&&tpWant();G.fx.forEach(f=>{if(f.k!=='p')return;if(PVB){vxBit(f);return}ctx.globalAlpha=clamp(f.t/f.m,0,1);ctx.fillStyle=f.c;ctx.fillRect(f.x-f.s/2,f.y-f.s/2,f.s,f.s)});ctx.globalAlpha=1;
  for(const e of G.enemies){if(e.role!=='lurker'||e.dead)continue;if(e.lurk&&concealed(e,G.p)&&dist(e,G.p)<420){const q=(G.t*1.3+e.x*.01)%1;ctx.strokeStyle='rgba(200,230,255,'+(.35*(1-q)).toFixed(2)+')';ctx.lineWidth=2;ctx.beginPath();ctx.ellipse(e.x,e.y,8+18*q,4+9*q,0,0,TAU);ctx.stroke()}if(e.grab){const t=G.players.find(o=>(o.id||1)===e.grab);if(t){ctx.strokeStyle='#5a7a50';ctx.lineWidth=5;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(e.x,e.y-10);ctx.quadraticCurveTo((e.x+t.x)/2,(e.y+t.y)/2+18,t.x,t.y-14);ctx.stroke()}}}
  G.fx.forEach(f=>{if(f.k==='ko'&&!(VX?vxKo(f):smKo(f)))blit(ctx,f.name,f.x,f.y,2,'ko',0,false,Math.PI/2,clamp(f.t/f.m,0,1))});
  drawGuide(VX);if(VX)vxFences();else drawFences2D();
  if(!VX)pkFlat(inView,false);kitGround(inView);if(D3)ctx=W3.octx;
  const list=[...G.enemies.filter(e=>!e.pl&&!concealed(e,G.p)),...risenViews(),...G.players.filter(q=>!(q.respawnT>0)&&!(q===G.p&&G.relax)&&!pvpHid(q)),...(VX?G.loot:G.loot.filter(hpSeen)),...G.npcs,...(G.relax?[]:G.fauna||[]),...(G.relax?relaxViews(VX):[]),...kitThings(),...G.w.props.filter(inView),...(G.w.posts||[]).filter(inView),...(VX?[]:benches().filter(inView).map(benchProp).concat(hardViews().filter(inView)))].filter(inView).concat(VX?[]:HP.L).sort(VX?(a,b)=>a.y-b.y:(a,b)=>hpKey(a)-hpKey(b));
  const lc=ctx,lm=ctx.getTransform();list.forEach(o=>{
    /* thrown up (camera Phase 7): an enemy in the air is drawn az higher in both views; bosses are never thrown */
    const lie=o.beast||o.relax?0:kitLies(o),az=o.az>0&&o.kind!=='boss'?o.az:o.stats&&o.deadT>0&&beeLiftUp(o)>0?beeLiftUp(o):o.stats&&o.zz===3&&kitLift(o)>0?kitLift(o):!VX&&o.stats&&G.relax?relaxLift2D(o):!VX&&o.stats&&o.lz>0?/* a jump or a fall, in the flat pictures; above the bushes of low land it slides over */o.lz*(wall(o.x/T|0,o.y/T|0)?.8:.3):o.stats&&o.px&&pkUp(o)?/* the Lane Spring (perkshow.js) */pkUp(o)*(VX?1:PK_FLAT_UP):!VX&&o.stats&&o.fz>0?/* on the watchtower's ladder, in the flat pictures */hpUp(o):!VX&&o.kind==='tbow'?/* the bow lies on top of the tower, not at its foot (until 2026-12-25 it was drawn there, where E can't reach it) */hpUp(o):0,hn=VX?W3.heroes.length:0,bn=VX?W3.blocks.length:0,fn=VX?W3.flames.length:0;if(az){ctx.save();ctx.translate(0,-az)}if(lie&&!VX){/* it slipped (the Frozen Lake) and lies on its side */ctx.save();ctx.translate(o.x,o.y);ctx.rotate(1.45*lie);ctx.translate(-o.x,-o.y);tagsOff=true}if(o.t==='hpic'){hpDraw(o);return}/* houses.js; 'house' is a story village's own */if(!VX)W3.lift=o.stats||o.kind==='tbow'?hpKey(o)-o.y+(o.fz>0?az:0):0;RICH.on=(o.stats||G.enemies.includes(o))?1:0;try{
    /* risen===1 is a raised minion. The Sage keeps the list of them in the same field, and used to be drawn as one, flat on the ground. */
    if(o.beast){if(VX)vxBeast(o);else drawBeast(o);if(az)ctx.restore();RICH.on=0;return}if(o.kitThing){drawKitThing(o,VX);RICH.on=0;return}
    if(o.relax){relaxDraw(o,VX);if(az)ctx.restore();RICH.on=0;return}/* relax mode's bike, friend and light (relax.js); voxel lifts them itself, so az is 0 there */if(o.risen===1){drawRisen(o,VX);return}if(isBun(o)){drawBunny(o,VX);if(az)ctx.restore();RICH.on=0;return}if(formNow(o)){drawForm(o,VX);if((G.mp||o.ai)&&o!==G.p){if(VX)W3.tags.push({o,kind:'ally',up:72+tagLift(o),draw:()=>drawTag(o)});else drawTag(o)}if(az)ctx.restore();RICH.on=0;return}/* a tree, a cloud of bees, an enemy with the Phantom in it (kitshow.js) */if(o.stats){if(o.ashT>0)drawAshHeap(o,VX);else if(VX&&vxHero(o)){W3.skip=o;try{vxActor(o,drawPlayer,340,320,250)}finally{W3.skip=null}if(!(o.respawnT>0)){vxPushHero(o);if(riding(o))W3.heroes.push(vxTruckOf(o))}}else if(D3&&(riding(o)||batForm(o)||wolfForm(o)||o.pet))w3Boss(o,drawPlayer);else drawPlayer(o);if((G.mp||o.ai)&&o!==G.p&&!riderOf(o)){if(VX)W3.tags.push({o,kind:'ally',up:72+tagLift(o),draw:()=>drawTag(o)});else drawTag(o)}if(o.deadT>0){if(VX)vxDowned(o);if(!tpWant())drawDowned(o)/* third person: the name tag and the display say it */}}else if(typeof o.t==='string'){if(D3)w3Prop(o);else drawProp(o)}else if(o.kind==='boss'){if(VX&&vxBoss(o))vxBossDraw(o);else{if(D3)w3Boss(o,drawBoss);else drawBoss(o);drawCombatMarker(o);drawTargetMark(o)}}else if(o.kind==='rival'){if(VX&&!o.mob&&vxFoe(o))vxFoeDraw(o);else if(VX){const mob=vxMinion(o),blk=mob||vxFoe(o);if(blk){W3.heroes.push(mob?vxMinionOf(o):vxFoeOf(o));W3.skip={char:o.name}}const pv=tpWant(),own=mob&&!pv;try{tagsOff=pv||own;vxActor(o,e=>{drawRival(e);drawCombatMarker(e);drawTargetMark(e);if(e.title)drawStoryEliteTag(e)})}finally{tagsOff=false;if(blk)W3.skip=null}if(pv)W3.tags.push({o,up:0,draw(){}});else if(own)vxMobTag(o)}else{drawRival(o);drawCombatMarker(o);drawTargetMark(o);if(o.title)drawStoryEliteTag(o)}}else if(o.name&&o.quip!==undefined){if(VX)vxNpc(o);else drawNpc(o)}else if(VX&&vxLoot(o)){}else drawLoot(o)
    /* one actor that cannot be drawn must not stop the whole picture */
    }catch(err){ctx=lc;ctx.setTransform(lm);ctx.globalAlpha=1;ctx.globalCompositeOperation='source-over';W3.skip=null;if(!window.__actorErr){window.__actorErr=err.message;console.error(err)}}
    if(lie){if(VX)for(let i=hn;i<W3.heroes.length;i++)W3.heroes[i].getup=clamp(1-lie,.01,.99);else{tagsOff=false;ctx.restore()}}RICH.on=0;if(az){ctx.restore();if(VX){for(let i=hn;i<W3.heroes.length;i++)W3.heroes[i].z=(W3.heroes[i].z||0)+az;for(let i=bn;i<W3.blocks.length;i+=6)W3.blocks[i+2]+=az;for(let i=fn;i<W3.flames.length;i+=7)W3.flames[i+2]+=az}}});
  W3.lift=0;if(!VX)hpTop();
  if(aimLock&&lockValid(aimLock)){const e=aimLock;if(VX)vxSmall(e,()=>vxLockMark(e));else{const h=e.ah||(e.kind==='boss'?100:60),y=e.y-h-14,sp=reduced?0:G.t*3,R=14+Math.sin(G.t*6)*2;ctx.save();ctx.strokeStyle='#ff9a50';ctx.lineWidth=3;for(let i=0;i<4;i++){const a=sp+i*TAU/4;ctx.beginPath();ctx.arc(e.x,y,R,a,a+.9);ctx.stroke()}ctx.fillStyle='#ffd070';ctx.beginPath();ctx.moveTo(e.x,y+R+10);ctx.lineTo(e.x-6,y+R+2);ctx.lineTo(e.x+6,y+R+2);ctx.closePath();ctx.fill();ctx.restore()}}
  if(W3.opts.lineup==='bosses')lineBosses(D3,VX);else if(VX&&W3.opts.lineup)vxLineup();
  RICH.on=1;drawTimeFx();drawSigFx();
  for(const q of G.players)if((q.abil||q.abilCast||q.cop)&&!(q.deadT>0||q.respawnT>0))drawAbility(q);
  kitOver(inView);
  for(const q of G.players)if(q.sing&&inView(q.sing))drawSing(q.sing);
  {const me=G.p;if(me&&me.char==='Toxin Alchemist'&&!(me.deadT>0)&&!(me.fz>0)&&!reduced){ctx.save();ctx.strokeStyle='rgba(140,240,70,'+(.18+.08*Math.sin(G.t*3)).toFixed(3)+')';ctx.lineWidth=2;ctx.setLineDash([4,6]);ctx.beginPath();ctx.ellipse(me.x,me.y,TOXIC_AURA.r,TOXIC_AURA.r*(VX?1:.6),0,0,TAU);ctx.stroke();ctx.restore();if(VX)vxToxicAura(me)}}
  {const me=povTagAt(G.p);if(me&&me.stats&&!G.relax&&!(me.deadT>0)&&!(me.respawnT>0)&&inView(me)){if(VX)W3.tags.push({o:me,kind:'me',up:74+tagLift(me),draw:()=>drawMyTag(me,2)});else drawMyTag(me,me.fz>0?hpUp(me):0)}}
  if(VX)G.shots.forEach(s=>{if(inView(s)){vxId('s',s.id===undefined?s:s.id+'');vxSmall(null,()=>vxShot(s))}});else G.shots.forEach(drawShot);
  drawFxTop();
  /* Single-player props carry kind and done; the network shape is k and d. Draw both the same way. */
  (G.props||[]).forEach(o=>{if(!inView(o))return;RICH.on=0;const q=o.k?o:Object.assign({},o,{k:o.kind,d:o.done?1:0});if(VX&&(((q.k==='sq_giver'||q.k==='sq_lost')&&vxQuestPerson(q))||vxProp(q,o)))return;drawProp2(q)});
  RICH.on=1;(G.hazards||[]).forEach(h=>{if(inView(h)&&!(VX&&vxHazard(h)))drawHazard(h)});
  if(!VX)pkFlat(inView,true);arenaUp(VX);if(VX)for(const e of G.enemies)if(e.rustField&&!e.dead&&inView(e))vxRustField(e);
  if(VX)vxCombat(inView);
  G.fx.forEach(f=>{if(f.k==='bossdie'){if(!(VX&&vxBossDie(f)))drawBossDeath(f)}else if(f.k==='kitdie'){if(VX&&vxKitKo(f))return;const nm=Object.keys(KIT_OF).find(n=>KIT_OF[n]===f.key),q=1-clamp(f.t/f.m,0,1);if(nm)blit(ctx,nm,f.x,f.y,2,'hit',0,!!f.mir,(f.mir?-1:1)*Math.min(1.5,(f.m-f.t)*3),clamp(f.t/1.2,0,1))}});
  G.fx.forEach(f=>{if(f.k==='finalfx')drawFinalFx(f)});
  G.fx.forEach(f=>{if(f.k!=='ring')return;const fl=VX?vxFloor(f.x,f.y):0;if(fl>0){vxRingHigh(f,fl);return}if(PVB&&f.to<42){vxRingUp(f);return}RICH.on=1;const q=reduced?.5:1-f.t/f.m;ctx.strokeStyle=f.c;ctx.globalAlpha=clamp(f.t/f.m,0,1);ctx.lineWidth=4;const R=f.r+(f.to-f.r)*q;ctx.beginPath();if(f.shape==='diamond'){ctx.moveTo(f.x,f.y-R);ctx.lineTo(f.x+R,f.y);ctx.lineTo(f.x,f.y+R);ctx.lineTo(f.x-R,f.y);ctx.closePath()}else ctx.arc(f.x,f.y,R,0,TAU);ctx.stroke();ctx.globalAlpha=1});
  RICH.on=0;
  // day and night lighting
  const hs=skyHour(),n=nightness(hs),nv=G.relax&&!VX?n*RELAX.clear[D3?1:0]:n,tint=skyTint(tintOf(hs,nv));
  if(D3){w3End(w3Light(nv,tint,inView));if(VX)vxTags()}
  else{
  if(!torchNight(cam,vw,vh,hpTint(tint),n)&&tint.a>.01)hpNight(tint,cam.x-vw,cam.y-vh,vw*2,vh*2);
  if(n>.25){ctx.globalCompositeOperation='lighter';(G.shots||[]).forEach(s=>{if(inView(s)){const R=46,g0=ctx.createRadialGradient(s.x,s.y,1,s.x,s.y,R);g0.addColorStop(0,'rgba('+(s.col||'255,200,120')+','+(.35*n).toFixed(2)+')');g0.addColorStop(1,'rgba('+(s.col||'255,200,120')+',0)');ctx.fillStyle=g0;ctx.fillRect(s.x-R,s.y-R,R*2,R*2)}});const glow=(x,y,R,c,a)=>{const g=ctx.createRadialGradient(x,y,2,x,y,R);g.addColorStop(0,'rgba('+c+','+a+')');g.addColorStop(1,'rgba('+c+',0)');ctx.fillStyle=g;ctx.fillRect(x-R,y-R,R*2,R*2)};
    for(const [x,y,R] of HP.glow)glow(x,y,R,'255,190,110',(.24*n).toFixed(2));
    G.w.lamps.forEach(o=>{if(inView(o))glow(o.x,o.y-24,130,hexRgb(FLAME_LIGHT[fireLook().op]),(.28*n).toFixed(2))});
    (G.w.posts||[]).forEach(o=>{if(inView(o))glow(o.x+(Math.cos(o.a)<0?-1:1)*8,o.y-70,150,hexRgb(FLAME_LIGHT[fireLook().fl]),(.26*n).toFixed(2))});
    G.w.cars.forEach(c=>{if(inView(c))glow(c.x+(c.v?0:Math.sign(c.s)*44),c.y+(c.v?Math.sign(c.s)*44:0),60,'255,245,190',(.28*n).toFixed(2))});
    glow(G.p.x,G.p.y-24,150,'170,190,230',(.2*n).toFixed(2));if(G.relax)relaxGlows(glow,n);else glow(G.safe.x,G.safe.y,200,'111,220,160',(.22*n).toFixed(2));if(G.gate.open&&!G.boss)glow(G.gate.x,G.gate.y,120,'255,90,80',(.3*n).toFixed(2));
    ctx.globalCompositeOperation='source-over'}
  }
  drawWarrenDark(cam,vw,vh,D3);drawFinalDark(cam,vw,vh,D3);
  if(!VX)pkItems2D(inView);{const m=ctx.getTransform();drawWeather();ctx.setTransform(m)}
  ctx.textAlign='center';POV_TXT.length=0;G.texts.forEach(x=>{ctx.globalAlpha=clamp(x.t/.35,0,1);if(VX){/* voxel preview: float the text over whoever it belongs to */const a=vxAnchor(x.x,x.y,x.z||0),pv=W3.f.cam&&W3.f.cam.tp>.5,P=vxScreen(a.x,a.y,a.z*(pv?vxBodyK():1)+(a.f||0)),k=pv?clamp(.5+P.k*.2,.8,1.3)*clamp(hudK,1,1.5)*(x.big?.7:1):W3.f.s;if(pv)povTextAt(x,P,k);ctx.setTransform(dpr*k,0,0,dpr*k,dpr*(P.x-k*x.x),dpr*(P.y-k*x.y))}const up=!VX&&x.z?hpUp({fz:x.z}):0;if(up){ctx.save();ctx.translate(0,-up)}if(x.big){/* Callouts pop in large and settle */const age=.8-x.t,k=1+.6*Math.max(0,1-age/.14);ctx.save();ctx.translate(x.x,x.y);ctx.scale(k,k);ctx.font='700 19px "Barlow","Helvetica Neue",Arial,sans-serif';ctx.lineWidth=5;ctx.strokeStyle='rgba(5,8,14,.95)';ctx.strokeText(x.s,0,0);const g=ctx.createLinearGradient(0,-14,0,4);g.addColorStop(0,'#ffffff');g.addColorStop(1,x.c);ctx.fillStyle=g;ctx.fillText(x.s,0,0);ctx.restore()}else{ctx.font='700 14px "Barlow","Helvetica Neue",Arial,sans-serif';ctx.lineWidth=3;ctx.strokeStyle='rgba(20,13,7,.9)';ctx.strokeText(x.s,x.x,x.y);ctx.fillStyle=x.c;ctx.fillText(x.s,x.x,x.y)}if(up)ctx.restore()});ctx.globalAlpha=1;if(G.pvp)drawHitSay();
  /* one dark frame on the first hit of a fully charged beam */
  if(G.flashT>0&&!reduced){ctx.setTransform(dpr,0,0,dpr,0,0);ctx.fillStyle='rgba(4,4,10,.55)';ctx.fillRect(0,0,W,H)}
  hud();if(!touchMode)drawTrackNote();/* hudTouch says it at the side */
  if(G.p.ult)drawUlt(G.p.ult);
  {const bu=G.fx.find(f=>f.k==='bossult');if(bu)drawBossUlt(bu)}
  if(!G.relax){if((aimHidden()||touchMode&&(tpWant()||touchCur.on&&!(G.p.deadT>0||G.p.respawnT>0)))&&!cineOn()&&mouse.sx!==undefined&&!(tpWant()&&POV_IDLE.of>.02)&&!faceHot())drawCrosshair();if(tpWant())povOverlay()}
}
/* ---- "Hit!" ----
   (owner 2026-12-26: "small, red colour and black outline, comic-style font slanted orientation, appear only 1 s on the hitted target everytime they hitted")
   The letters are drawn here, not typed: a phone has no comic font, and so they look the same everywhere. k: size, up and side: where they stand by the
   head, tilt and slant: how they lean, pop: how much bigger they start, for in seconds; out: the seconds they fade. */
const HITSAY={k:.62,up:50,side:19,tilt:-.2,slant:-.22,pop:.7,in:.1,out:.22,col:'#f5231c',line:6.5,path:null,
  shape:'M0 1L7 0L6.6 9L12 8.6L12.4 .4L19 0L18 24L11.4 23.6L11.8 14.6L6.2 15L5.8 24L-1 23.4ZM22.8 1.6L29 1L28.6 6.2L22.8 6.6ZM22.5 9L28.6 8.4L27.8 24L21.8 23.6ZM33 3L39 2.4L38.7 8.2L43 7.9L42.6 13L38.4 13.2L38 18L42 18.2L41.6 23.8L34 24.2L31.9 21.5L32.3 13.6L29.9 13.7L30.2 8.8L32.7 8.6ZM46 0L53.5 -1.4L50.6 15.4L46.6 15.8ZM46 18.4L51 18L50.6 23.6L45.6 24Z'};
/* the words of a longer row of blows, in the same hand: each letter is a few strokes. col: a colour for each word */
const HIT_ABC={C:[14,'M13 4C9 0 2 3 1.5 12C1.5 21 8 25 13.5 20'],F:[13,'M2 1.5L1.5 23M2 2L13 1.5M2 12L10.5 11.5'],S:[13,'M12.5 4C9 0 2 1.5 2.5 6.5C3 11.5 12.5 11 12.5 17C12.5 23.5 4 24.5 1 20'],U:[14,'M2 1.5L1.5 14C1.5 25 13 25 13 14L13.5 1.5'],r:[9,'M2 9L1.5 23M2 14C3.5 9.5 6.5 8.5 9 10'],i:[3,'M2 10L1.5 23M2.2 3L2.1 3.6'],t:[9,'M4.5 3L4 19C4 23 7 23.5 9 22M.5 9.5L9 9'],'!':[3,'M2.6 1L2 15M1.6 21.8L1.5 22.4'],a:[11,'M10 10C6 7.5 1.5 11 1.5 16C1.5 23 7.5 24 9.5 17M10.2 9L10 23'],b:[11,'M2 1.5L1.5 23M1.8 14C4 8.5 10.5 9 10.5 16C10.5 23.5 4 24.5 1.6 20'],u:[11,'M2 9L1.7 17C2 24 8.5 24 9.7 17M10 9L9.8 23'],l:[3,'M2 1L1.5 23'],o:[11,'M6 9C0 9 0 23 5.6 23C12 23 12 9 6 9Z'],s:[9,'M8.5 11C6 8 1.5 9 2 12.5C2.5 16 8.5 15 8.5 19C8.5 23.5 3 24 .8 21'],p:[11,'M2 9L1.3 30M1.8 14C4 8.5 10.5 9 10.5 16C10.5 23.5 4 24 1.6 20'],e:[10,'M2 16.5L9.5 15.5C9.5 7.5 1.5 8 1.5 16C1.5 24 7.5 24.5 10 21'],m:[15,'M2 9L1.6 23M1.8 14C4 8 7.6 8.5 7.6 13L7.4 23M7.6 14C10 8 13.6 8.5 13.8 13L13.6 23']};
const HIT_WORDS=[null,['Crit!','#ff9a1f'],['Fabulous!','#ff5fb4'],['Superb!','#43b4ff'],['Ultimate!','#ffd930']],HIT_PATH=[];
function hitWord(i){if(HIT_PATH[i])return HIT_PATH[i];const p=new Path2D();let x=0;for(const ch of HIT_WORDS[i][0]){const [w,d]=HIT_ABC[ch];p.addPath(new Path2D(d),new DOMMatrix([1,0,0,1,x,0]));x+=w+7}return HIT_PATH[i]={p,w:x-7,c:HIT_WORDS[i][1]}}
function drawHitSay(){const last=new Map();for(const f of G.fx)if(f.k==='hitsay'&&f.t>0)last.set(f.id,f);if(!last.size)return;const H=HITSAY,VX=vxOn(),pv=VX&&tpWant();H.path=H.path||new Path2D(H.shape);
  for(const [id,f] of last){const q=G.players.find(p=>(p.id||1)===id);if(!q||q.summon||q===G.p&&fpOn())continue;const age=f.m-f.t,k=H.k*(1+(reduced?0:H.pop*Math.max(0,1-age/H.in)));
    ctx.save();if(VX){const P=vxScreen(q.x,q.y,(q.fz||0)+(q.lz||0)+(pv?H.up*vxBodyK():H.up));if(P.w!==undefined&&P.w<CAM_NEAR_TP){ctx.restore();continue}const s=pv?clamp(.55+P.k*.22,.85,1.6)*clamp(hudK,1,1.5):W3.f.s;ctx.setTransform(dpr*s,0,0,dpr*s,dpr*(P.x+H.side*(pv?P.k*vxBodyK()*.62:s)),dpr*P.y)}else ctx.translate(q.x+H.side,q.y-H.up-hpUp(q));
    ctx.globalAlpha=clamp(f.t/H.out,0,1);ctx.rotate(H.tilt);ctx.transform(k,0,H.slant*k,k,0,0);ctx.translate(0,-12);ctx.lineJoin='round';ctx.lineWidth=H.line;ctx.strokeStyle='#000';const q2=f.w>0&&f.w<HIT_WORDS.length?hitWord(f.w):null;if(q2){ctx.translate(-q2.w*.32,0);ctx.lineCap='round';ctx.lineWidth=12;ctx.stroke(q2.p);ctx.lineWidth=5.6;ctx.strokeStyle=q2.c;ctx.stroke(q2.p)}else{ctx.stroke(H.path);ctx.fillStyle=H.col;ctx.fill(H.path)}ctx.restore()}}
/* ---- Crosshairs (owner art, packed by tools/crosshairs.py into CROSSHAIR_URL) ----
   While playing with a mouse the system cursor is hidden and the game draws a crosshair of the hero's own: every hero
   has one for aiming and attacking, one for holding a charge and one for an armed or active ability, and forms (Wolf
   Form, Fire Truck, bat) have their own. The three art variants each do one job:
     solid (row 1)        aiming and attacking: crisp, tinted in the hero's colour, with an outline for contrast
     translucent (row 2)  holding a charge: soft so the target shows through; it closes in as the charge fills and
                          takes the tier colour (blue, green, red)
     mask (row 0)         abilities and forms: tinted in the ability colour and glowing
   Each stage sets the outline and glow so the crosshair reads on its ground (dark outline on light stages, a light
   outline and glow on dark stages and at night). It tightens and turns red over an enemy, and kicks on each attack. */
const XH_IDS=[...Array(55)].map((_,i)=>i+1).concat([81,85,90,103]),XH_CELL=32,XH_SIZE=64;
// per hero: c colour (chosen to suit the character), n aim and attack, h holding a charge, a ability (ids from ASSETS/others/crosshair)
const XHAIR={Detective:{c:'240,194,60',n:31,h:4,a:49},Vigilante:{c:'230,80,64',n:55,h:25,a:23},Guardian:{c:'255,220,110',n:46,h:47,a:29},Ranger:{c:'130,214,96',n:40,h:41,a:33},Inventor:{c:'90,220,255',n:39,h:22,a:15},
  Firefighter:{c:'255,124,52',n:34,h:36,a:44},Gunslinger:{c:'176,124,255',n:50,h:51,a:52},Prodigy:{c:'255,150,200',n:37,h:38,a:48},Sage:{c:'211,168,255',n:21,h:14,a:5},Patriot:{c:'120,176,255',n:17,h:18,a:16},
  Phantom:{c:'110,240,170',n:27,h:82,a:28},Pyromancer:{c:'255,112,40',n:9,h:10,a:30},Chronomancer:{c:'112,221,255',n:12,h:13,a:26},Beastmaster:{c:'224,164,92',n:53,h:54,a:49},Voidwalker:{c:'160,100,255',n:24,h:28,a:85},
  Exorcist:{c:'255,229,159',n:45,h:44,a:42},'Gravity Mage':{c:'190,120,255',n:19,h:20,a:2},Druid:{c:'120,220,110',n:32,h:35,a:43},Cyborg:{c:'255,72,72',n:6,h:7,a:30},Illusionist:{c:'240,84,150',n:3,h:11,a:81}};
// anyone else (villains and the rest) by how their weapon attacks
const XH_KIND={shoot:{n:31,h:4,a:5},spell:{n:21,h:22,a:14},melee:{n:34,h:36,a:9},heal:{n:44,h:45,a:42},shield:{n:46,h:47,a:29},unarmed:{n:37,h:38,a:9}};
const XH_FORM={wolf:{id:49,col:'255,200,90'},truck:{id:46,col:'255,110,70'},bat:{id:53,col:'200,120,255'}};
// stages: outline colour, and whether it glows (dark grounds)
const XH_STAGE={1:['20,12,6',0],2:['20,12,6',0],3:['14,10,24',0],4:['246,238,220',1],5:['20,12,6',0],6:['20,12,6',0],7:['30,16,8',0],8:['246,238,220',1],9:['246,238,220',1],10:['246,238,220',1]};
const XH={img:null,ok:false,px:null,w:0,cache:new Map(),kick:0,lastAtk:0};
/* The sheet's pixels are read once, as it loads, and every crosshair is coloured from them. Until 2026-12-26 each new colour read its own picture back from the
   graphics card in the middle of play, and the whole game stood still until the card was done: 50 to 190 ms, up to five times in one held attack (owner: "sometimes when holding attack, it freeze and cannot moves") */
if(typeof CROSSHAIR_URL==='string'){XH.img=new Image();XH.img.onload=()=>{const im=XH.img,c=document.createElement('canvas');c.width=im.width;c.height=im.height;const g=c.getContext('2d',{willReadFrequently:true});g.drawImage(im,0,0);XH.px=g.getImageData(0,0,c.width,c.height).data;XH.w=c.width;XH.ok=true};XH.img.src=CROSSHAIR_URL}
/* one tinted crosshair: row (0 mask, 1 solid, 2 translucent), shape id, colour 'r,g,b'; cached per combination. edge: only its frame, for the outline: the
   see-through glass of the round ones, outlined eight times over, was a dark disc in front of what you aim at (owner 2026-12-24: "too dark, light it") */
function xhSprite(row,id,col,edge){const key=row+'|'+id+'|'+col+(edge?'|e':'');let c=XH.cache.get(key);if(c)return c;const k=XH_IDS.indexOf(id);if(k<0||!XH.ok)return null;
  c=document.createElement('canvas');c.width=c.height=XH_CELL;const g=c.getContext('2d'),im=g.createImageData(XH_CELL,XH_CELL),d=im.data,[r,gg,b]=col.split(',').map(Number);
  for(let y=0;y<XH_CELL;y++){const o=((row*XH_CELL+y)*XH.w+k*XH_CELL)*4;d.set(XH.px.subarray(o,o+XH_CELL*4),y*XH_CELL*4)}
  for(let i=0;i<d.length;i+=4){if(!d[i+3])continue;const v=row===0?1:Math.min(1,d[i]/255*.55+.68),m=row===0&&!edge?20:0,glass=d[i+3]<40/* the glass has 16, every frame 64 or more */;d[i]=Math.min(255,r*v+m);d[i+1]=Math.min(255,gg*v+m);d[i+2]=Math.min(255,b*v+m);d[i+3]=glass?edge?0:10:edge||row===1?255:Math.min(255,d[i+3]*(row===2?1.7:1.9))}
  g.putImageData(im,0,0);if(XH.cache.size>400)XH.cache.clear();XH.cache.set(key,c);return c}
/* the sight's own colour at full strength and a little lighter: it keeps its hue and reads on grass, snow and at night */
function xhLight(col){if(col[0]==='#'){const v=parseInt(col.slice(1,7),16);col=[(v>>16)&255,(v>>8)&255,v&255].join()}const q=col.split(',').map(Number),t=255/Math.max(1,...q),c=q.map(v=>v*t),l=c[0]*.299+c[1]*.587+c[2]*.114,k=clamp((195-l)/(255-l),0,.2);return c.map(v=>Math.round(v+(255-v)*k)).join()}
/* which crosshair this moment calls for */
function xhPick(p){const set=XHAIR[p.char]||XH_KIND[(WEAPONS[p.weapon]||{}).m]||XH_KIND.melee,hero=set.c||spellCol(p.char,'orb')||'240,194,60';
  if(typeof wolfForm==='function'&&wolfForm(p))return{row:0,id:XH_FORM.wolf.id,col:XH_FORM.wolf.col,glow:1};
  if(typeof riding==='function'&&riding(p))return{row:0,id:XH_FORM.truck.id,col:XH_FORM.truck.col,glow:1};
  if(typeof batForm==='function'&&batForm(p))return{row:0,id:XH_FORM.bat.id,col:XH_FORM.bat.col,glow:1};
  const ab=typeof abilityOf==='function'&&abilityOf(p);
  if(p.abil||p.abilCast)return{row:0,id:set.a,col:(ab&&abCol(p,ab))||hero,glow:1};
  if(p.chg>0){const t=p.chgTier||0;return{row:2,id:set.h,col:t?TIER_COL[t]:hero,charge:p.chg,ready:p.chg>=CHARGE.min}}
  return{row:1,id:set.n,col:hero}}
const XH_RING=[[-1,0],[1,0],[0,-1],[0,1],[-.7,-.7],[.7,-.7],[-.7,.7],[.7,.7]];
function drawCrosshair(){const pv=tpWant()&&TP.k>.5,r=pv?null:canvas.getBoundingClientRect(),x=pv?W/2+TP.ax:mouse.sx-r.left,y=pv?H/2+TP.ay:mouse.sy-r.top;ctx.setTransform(dpr,0,0,dpr,0,0);ctx.globalAlpha=1;ctx.globalCompositeOperation='source-over';
  const p=G.p;if(!p||p.deadT>0||p.respawnT>0||!XH.ok){// fallback: the old drawn cross
    const arms=c=>{ctx.strokeStyle=c;ctx.beginPath();for(const [a,b] of [[1,0],[-1,0],[0,1],[0,-1]]){ctx.moveTo(x+a*5,y+b*5);ctx.lineTo(x+a*13,y+b*13)}ctx.stroke()};ctx.lineWidth=4;arms('rgba(20,13,7,.85)');ctx.lineWidth=2;arms('#f0c23c');return}
  const pk=xhPick(p),st=XH_STAGE[G.stage]||XH_STAGE[1],night=nightness(G.hour)>.55,lightInk=st[1]||night,ink=lightInk?'246,238,220':st[0];
  // over an enemy it tightens and the outline turns red
  const foe=p.pov?!!TP.foe:G.enemies.some(e=>!e.dead&&Math.hypot(e.x-mouse.x,(e.y-(e.ah?e.ah*.4:20))-mouse.y)<(e.r||14)+16);
  // each new attack kicks it out a little
  if((p.atkT||0)>XH.lastAtk+.01)XH.kick=1;XH.lastAtk=p.atkT||0;XH.kick=Math.max(0,XH.kick-.12);
  let sc=XH_SIZE*(foe?.88:1)*(1+.22*XH.kick),rot=0,alpha=1;
  if(pk.charge!==undefined){sc*=1.35-.45*Math.min(1,pk.charge);rot=reduced?0:G.t*(pk.ready?2.5:1.2);if(pk.ready&&!reduced)sc*=1+.06*Math.sin(G.t*14)}
  if(pk.row===0&&!reduced)sc*=1+.05*Math.sin(G.t*6);
  const col=xhLight(pk.col),spr=xhSprite(pk.row,pk.id,col);if(!spr)return;ctx.save();ctx.translate(Math.round(x*dpr)/dpr,Math.round(y*dpr)/dpr);if(rot)ctx.rotate(rot);ctx.imageSmoothingEnabled=false;const h=sc/2;
  // a dark outline on every stage (owner request 2026-12-02), so the shape reads on bright ground; a thin light line inside it on
  // dark stages and at night; red over an enemy
  const soft=pk.row===2,ring=(im,d,al)=>{if(!im)return;ctx.globalAlpha=al;for(const [dx,dy] of XH_RING)ctx.drawImage(im,-h+dx*d,-h+dy*d,sc,sc)},dark=xhSprite(0,pk.id,'10,6,4',true);
  ring(dark,2.5,soft?.08:.14);ring(dark,1.25,soft?.35:.62);if(foe)ring(xhSprite(0,pk.id,'224,44,36',true),1.5,.95);else if(lightInk)ring(xhSprite(0,pk.id,ink,true),1,.35);
  if(pk.glow){ctx.globalCompositeOperation='lighter';ctx.globalAlpha=.2+(reduced?0:.08*Math.sin(G.t*5));const gl=xhSprite(0,pk.id,col);ctx.drawImage(gl,-h*1.2,-h*1.2,sc*1.2,sc*1.2);ctx.globalCompositeOperation='source-over'}
  if(soft){ctx.globalAlpha=1;ctx.drawImage(spr,-h,-h,sc,sc)}
  ctx.globalAlpha=alpha;ctx.drawImage(spr,-h,-h,sc,sc);ctx.restore()}
/* Fullscreen ultimate: world dims and nearly stops, a character banner slashes across, then flash and shockwaves */
function drawUlt(u){
  ctx.setTransform(dpr,0,0,dpr,0,0);ctx.imageSmoothingEnabled=true;
  /* the one of berserk is to be seen: its banner is short and near the top, and the world stays brighter */const T=u.t,c=u.col,hitsAt=ultHits(u),big=!!u.bz,hitT=big?.75:ULT_HITS[0],cx=W/2,cy=big?H*.2:H/2,R=Math.hypot(W,H)*.6,after=T-hitT;
  const dim=T<hitT?clamp(T/.12,0,1)*(big?.4:.74):clamp((big?.4:.74)*(1-after/.5),0,.74);
  ctx.fillStyle='rgba(6,2,14,'+dim+')';ctx.fillRect(0,0,W,H);
  ctx.save();ctx.globalCompositeOperation='lighter';
  // colored vignette for the whole move
  const fade=clamp((ultLen(u)-T)/.4,0,1),v=ctx.createRadialGradient(cx,cy,R*.35,cx,cy,R);v.addColorStop(0,'rgba('+c+',0)');v.addColorStop(1,'rgba('+c+','+((big?.3:.55)*fade)+')');ctx.fillStyle=v;ctx.fillRect(0,0,W,H);
  // Character-specific geometry replaces the shared generic speed lines.
  const style=ULT_STYLE[G.p.char]||[u.name,c,'rays','star'];
  if(!big){ctx.save();ctx.translate(cx,cy);ctx.globalAlpha=fade*(reduced?.45:.7);ultPattern(style,T,R*(T<hitT?.7:1));ctx.strokeStyle='rgba('+c+',.8)';ctx.lineWidth=2;ctx.save();ctx.scale(Math.min(W,H)/210,Math.min(W,H)/210);ultEmblem(style[3]);ctx.restore();ctx.restore()}
  if(!big)hitsAt.forEach(h=>{const q=(T-h)/.55;if(q<0||q>1)return;ctx.save();ctx.translate(cx,cy);ctx.globalAlpha=(1-q)*(reduced?.3:.65);ultPattern(style,q,R*(.25+.8*q));ctx.restore()});
  ctx.restore();
  // diagonal banner with the character card and the attack's name
  if(T<hitT){const inn=clamp(T/.16,0,1),out=clamp((T-(hitT-.12))/.12,0,1),ease=1-Math.pow(1-inn,3),sl=(ease-1)*W*1.2+out*W*1.2,bh=Math.min(H*(big?.26:.46),big?130:210,W*.34),by=cy-bh/2;
    ctx.save();ctx.translate(sl,0);ctx.beginPath();ctx.moveTo(-40,by+34);ctx.lineTo(W+40,by-34);ctx.lineTo(W+40,by+bh-34);ctx.lineTo(-40,by+bh+34);ctx.closePath();const g=ctx.createLinearGradient(0,0,W,0);g.addColorStop(0,'rgba('+c+',.95)');g.addColorStop(.55,'rgba(20,10,30,.96)');g.addColorStop(1,'rgba(8,4,16,.96)');ctx.fillStyle=g;ctx.fill();ctx.clip();
    const face=smStill(G.p.char),own=CARD_IMG[G.p.char],a=CAST[G.p.char];if(face)/* the new picture of a smooth body: square, as high as the banner, which slants down to the left, and clear of the name */ctx.drawImage(face,W*.06,cy+24-bh*.55,bh*1.1,bh*1.1);else if(own&&own.complete&&own.naturalWidth){const ch=bh*1.3,cw=own.naturalWidth/own.naturalHeight*ch;ctx.drawImage(own,W*.06,cy-ch/2+10,cw,ch)}else if(a&&ATLAS.complete){const ch=bh*1.3,cw=a.w/a.h*ch;ctx.drawImage(ATLAS,a.x,a.y,a.w,a.h,W*.06,cy-ch/2+10,cw,ch)}
    ctx.textAlign='left';const tx=W*.06+bh*1.05+14,sz=Math.min(54,Math.max(24,(W-tx)/Math.max(8,u.name.length)*1.45));ctx.font='700 '+Math.round(sz*.42)+'px "Barlow","Helvetica Neue",Arial,sans-serif';ctx.fillStyle='rgb('+c+')';ctx.fillText('ULTIMATE',tx,cy-sz*.55);ctx.font='700 '+Math.round(sz)+'px "Barlow","Helvetica Neue",Arial,sans-serif';ctx.lineWidth=5;ctx.strokeStyle='rgba(0,0,0,.8)';ctx.strokeText(u.name,tx,cy+sz*.35,Math.max(30,W-tx-10));ctx.fillStyle='#fff';ctx.fillText(u.name,tx,cy+sz*.35,Math.max(30,W-tx-10));ctx.restore()}
  // flashes, softened for players who ask for reduced motion
  hitsAt.forEach((h,i)=>{const q=(T-h)/.2;if(q>=0&&q<1){ctx.fillStyle='rgba(255,255,255,'+((reduced?.25:big?.3:(i?.45:.95))*(1-q))+')';ctx.fillRect(0,0,W,H)}});
}
/* ---- Black chrome (F, owner 2026-12-23) ----
   Every drawn box is dark glass with round corners and a thin silver edge that fades out toward the bottom; words stand alone wherever they can.
   One font. In play with a mouse all words are half the size they were, never under UI_TXT.min on the screen, so they can still be read. */
const UI_FONT='"Barlow","Helvetica Neue",Arial,sans-serif',UI_TXT={k:.5,min:10,on:false/* on a touch screen: only while its HUD is drawn */},UI_FC=new Map();
function uiText(c){if(!c||c.uiText||typeof CanvasRenderingContext2D!=='function')return c;const d=Object.getOwnPropertyDescriptor(CanvasRenderingContext2D.prototype,'font');if(!d||!d.set)return c;c.uiText=true;
  Object.defineProperty(c,'font',{configurable:true,get(){return d.get.call(this)},set(v){if(touchMode&&!UI_TXT.on||!G||G.relax||G.mode==='title'||c.uiPlain){d.set.call(this,v);return}
    let f=UI_FC.get(v);if(!f){const m=/^(.*?)([\d.]+)px(.*)$/.exec(v);f=m?[m[1],+m[2],m[3]]:0;if(UI_FC.size>400)UI_FC.clear();UI_FC.set(v,f)}if(!f){d.set.call(this,v);return}
    const t=this.getTransform(),z=Math.hypot(t.a,t.b)/dpr||1;d.set.call(this,f[0]+Math.min(f[1],Math.max(f[1]*UI_TXT.k,UI_TXT.min/z)).toFixed(2)+'px'+f[2])}});return c}
uiText(ctx0);
/* how much smaller the words are now than px, for what is laid out around them */
const uiShrink=px=>{const m=/([\d.]+)px/.exec(ctx.font);return m?Math.min(1,+m[1]/px):1};
function vxuiBox(x,y,w,h,o={}){if(w<4||h<4)return;const r=Math.min(o.r||12,h/2,w/2),a=o.a===undefined?.94:o.a,path=d=>{ctx.beginPath();ctx.moveTo(x+d+r,y+d);ctx.arcTo(x+w-d,y+d,x+w-d,y+h-d,r);ctx.arcTo(x+w-d,y+h-d,x+d,y+h-d,r);ctx.arcTo(x+d,y+h-d,x+d,y+d,r);ctx.arcTo(x+d,y+d,x+w-d,y+d,r);ctx.closePath()};ctx.save();ctx.globalAlpha*=a;
  const g=ctx.createLinearGradient(0,y,0,y+h);g.addColorStop(0,'rgba(30,32,37,.74)');g.addColorStop(1,'rgba(5,6,8,.7)');path(0);ctx.fillStyle=o.fill||g;ctx.fill();const e=ctx.createLinearGradient(0,y,0,y+h);e.addColorStop(0,'rgba(232,238,248,.5)');e.addColorStop(1,'rgba(232,238,248,.04)');path(.5);ctx.strokeStyle=e;ctx.lineWidth=1;ctx.stroke();ctx.restore()}
function plaque(x,y,w,h,a=.78){vxuiBox(x,y,w,h,{a:Math.min(1,a+.16)})}
function bar(x,y,w,h,v,c,label){const r=h/2,path=(X,Wd)=>{const R=Math.min(r,Wd/2);ctx.beginPath();ctx.moveTo(X+R,y);ctx.arcTo(X+Wd,y,X+Wd,y+h,R);ctx.arcTo(X+Wd,y+h,X,y+h,R);ctx.arcTo(X,y+h,X,y,R);ctx.arcTo(X,y,X+Wd,y,R);ctx.closePath()};path(x,w);ctx.fillStyle='rgba(6,7,9,.7)';ctx.fill();
  const fw=w*clamp(v,0,1);if(fw>1){ctx.save();path(x,w);ctx.clip();ctx.fillStyle=c;ctx.fillRect(x,y,fw,h);ctx.fillStyle='rgba(255,255,255,.22)';ctx.fillRect(x,y,fw,h*.35);ctx.restore()}path(x,w);ctx.strokeStyle='rgba(232,238,248,.22)';ctx.lineWidth=1;ctx.stroke();
  if(label){const z=Math.min(12,h-2),ly=y+h/2+z*.36;ctx.font='700 '+z+'px '+UI_FONT;ctx.textAlign='left';ctx.lineWidth=2;ctx.strokeStyle='rgba(6,7,9,.7)';ctx.strokeText(label,x+8,ly);ctx.fillStyle='#f3f5f8';ctx.fillText(label,x+8,ly)}}
/* The HUD is laid out for about 640 tall and grows on larger screens, so it stays readable at Full HD and above */

/* Quality of life: blind and low-life vignettes, arrows for off-screen attackers aimed at you, and a mark showing where a hit came from. */
function drawDanger(){const p=G.p;if(!p||G.mode!=='play')return;const cam=G.cam,z=zoom/hudK,VP=vxOn()?vxHud(p.x,p.y,22):null,sx=VP?VP.x:W/2+(p.x-cam.x)*z,sy=VP?VP.y:H/2+(p.y-22-cam.y)*z,R=Math.hypot(W,H);
  if(p.blindT>0){const k=Math.min(1,p.blindT/.4),g=ctx.createRadialGradient(sx,sy,90,sx,sy,190);g.addColorStop(0,'rgba(8,4,16,0)');g.addColorStop(1,'rgba(8,4,16,'+(.94*k).toFixed(2)+')');ctx.fillStyle=g;ctx.fillRect(0,0,W,H)}
  const life=p.hp/((p.s&&p.s.maxHp)||1);if(life<.3&&!(p.deadT>0)){const pul=reduced?.5:.5+.5*Math.sin(G.t*6),g=ctx.createRadialGradient(W/2,H/2,Math.min(W,H)*.35,W/2,H/2,R*.6);g.addColorStop(0,'rgba(200,20,30,0)');g.addColorStop(1,'rgba(210,20,30,'+(.32+.3*pul*(1-life/.3)).toFixed(2)+')');ctx.fillStyle=g;ctx.fillRect(0,0,W,H)}
  if(drawDanger.hp!==undefined&&p.hp<drawDanger.hp-.5&&!(p.deadT>0)){let src=null,bd=1e9;for(const e of G.enemies){if(e.dead)continue;const d=dist(e,p);if(d<bd&&(e.targetId===p.id||d<220)){bd=d;src=e}}for(const s of G.shots){if(s.from!=='e')continue;const d=dist(s,p);if(d<bd){bd=d;src=s}}if(src)drawDanger.mark={a:Math.atan2(src.y-p.y,src.x-p.x),t:.7}}drawDanger.hp=p.hp;
  const mk=drawDanger.mark;if(mk&&mk.t>0){mk.t-=1/60;ctx.save();ctx.strokeStyle='rgba(255,90,80,'+clamp(mk.t/.7,0,1).toFixed(2)+')';ctx.lineWidth=6;ctx.lineCap='round';ctx.beginPath();ctx.arc(sx,sy,64,mk.a-.45,mk.a+.45);ctx.stroke();ctx.restore()}
  let n=0;for(const e of G.enemies){if(e.dead||n>=6)continue;const winding=e.wind>0||e.aimT>0||e.pounceT>0||e.tel||e.act==='beam';if(!winding||(e.kind!=='boss'&&e.targetId!==p.id))continue;const EP=vxOn()?vxHud(e.x,e.y,0):null,ex=EP?EP.x:W/2+(e.x-cam.x)*z,ey=EP?EP.y:H/2+(e.y-cam.y)*z;const bounds=portraitHud()?portraitBounds():{top:38,bottom:H-38},cy=(bounds.top+bounds.bottom)/2;if(ex>30&&ex<W-30&&ey>bounds.top&&ey<bounds.bottom)continue;n++;const a=Math.atan2(ey-cy,ex-W/2),hw=W/2-38,hh=Math.max(18,(bounds.bottom-bounds.top)/2),k=Math.min(hw/Math.max(Math.abs(Math.cos(a)),1e-6),hh/Math.max(Math.abs(Math.sin(a)),1e-6)),q=reduced?1:.6+.4*Math.sin(G.t*14);ctx.save();ctx.translate(W/2+Math.cos(a)*k,cy+Math.sin(a)*k);ctx.rotate(a);ctx.fillStyle='rgba(255,80,70,'+q.toFixed(2)+')';ctx.beginPath();ctx.moveTo(16,0);ctx.lineTo(-6,-11);ctx.lineTo(-6,11);ctx.closePath();ctx.fill();ctx.strokeStyle='rgba(20,13,7,.9)';ctx.lineWidth=2;ctx.stroke();ctx.restore()}}
/* drawObjPointer, the route, the beacon and the minimap are in guide.js */

let hudK=1,hudTop=0,hudBottom=0,portraitMode=false;
const portraitHud=()=>portraitMode;
const portraitBounds=()=>({top:hudTop+(G.boss?176:124)+(G.mp?100:0),bottom:H-hudBottom-180});
/* Party panel under the stage box: everyone's name, level, life and status (down, reviving, or where and when they come back).
   You come first; online teammates and AI teammates follow. Returns its height so other panels can sit below it. */
let PARTY_H=0;
function partyStatus(q){const rev=G.players.find(z=>z.reviveTarget===q.id&&z.reviveProgress>0);
  if(q.respawnT>0)return['Back in '+Math.ceil(q.respawnT)+'s · '+(G.boss&&G.arena?'boss arena':'haven'),'#ffcf65'];
  if(q.deadT>0)return[rev?'Reviving '+Math.round(rev.reviveProgress*100)+'%':q.windDown?'Second Wind '+Math.ceil(q.deadT)+'s':'Down · '+Math.ceil(q.deadT)+'s','#ff8f80'];
  if(q.rideWith)return['In the fire truck','#ffb070'];return['','']}
/* The panel is a page element (so its Teleport buttons can be clicked); the HUD only tells it where to sit. */
const ROLE_COL={bruiser:'#c8503c',shooter:'#3f7fd0',scout:'#3fae6a',striker:'#d39a2c',medic:'#58c9a0'};
let partyKey='';
/* Party icons: a square portrait of each player's current character, redrawn whenever they change form (Wolf Form shows
   the werewolf, the Fire Truck the truck, bat form the bat-tinted hero, Titan a glowing frame), greyed while down */
const partyForm=q=>typeof wolfForm==='function'&&wolfForm(q)?'wolf':typeof riding==='function'&&riding(q)?'truck':typeof batForm==='function'&&batForm(q)?'bat':q.abil&&q.abil.fx==='titan'?'titan':'base';
/* the finished new face of Falcon EX, Pixie and June (smooth.js), unless they are changed into something else */
const smParty=(q,form)=>form==='base'||form==='titan'?smStill(q.char):null;
function partyIcon(cv,q,form,down){const sm=smParty(q,form);if(sm)cv.width=cv.height=96;else if(cv.width===96)cv.width=cv.height=32;cv.style.imageRendering=sm?'auto':'';const g=cv.getContext('2d'),S=cv.width;g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,S,S);g.imageSmoothingEnabled=false;
  try{if(sm){g.imageSmoothingEnabled=true;g.imageSmoothingQuality='high';g.drawImage(sm,0,0,S,S)}else if(form==='wolf'||form==='truck'){const Wd=form==='truck'?240:150,Hd=form==='truck'?150:140,FY=Hd-10,t=document.createElement('canvas');t.width=Wd;t.height=Hd;const kc=ctx,ks=shadowTo,kt=G.t,kb=W3.baking;ctx=t.getContext('2d');shadowTo=ctx;W3.baking=true;
      try{const o=Object.assign({},q,{x:Wd/2,y:FY,face:Math.PI/2,moveA:Math.PI/2,moving:false,dashT:0,hitT:0,inv:0});if(form==='wolf')drawWolf(o);else{drawTruck(o,false);drawTruck(o,true)}}finally{ctx=kc;shadowTo=ks;G.t=kt;W3.baking=kb}
      if(form==='wolf')g.drawImage(t,Wd*.2,Hd*.02,Wd*.6,Wd*.6,0,0,S,S);else g.drawImage(t,0,Hd*.1,Wd,Wd*.62,0,S*.18,S,S*.62)}
    else{const f=frame(q.char,0,'idle',0),fw=f.width,fh=f.height;g.drawImage(f,fw*.2,fh*.08,fw*.6,fw*.6,0,0,S,S);if(form==='bat'){g.globalCompositeOperation='source-atop';g.fillStyle='rgba(150,80,220,.35)';g.fillRect(0,0,S,S);g.globalCompositeOperation='source-over'}}}catch(e){}
  if(down){g.globalCompositeOperation='saturation';g.fillStyle='#808080';g.fillRect(0,0,S,S);g.globalCompositeOperation='source-over'}
  cv.classList.toggle('titan',form==='titan');cv.classList.toggle('form',form!=='base'&&form!=='titan')}
function partyRow(q,me){const role=archKey(q.char)||'striker',nm=q===me?'You · '+label(q.char):(q.pname||label(q.char));
  return '<div class="pr'+(q===me?' me':'')+(q.ai?' ai':'')+'" data-id="'+(q.id||1)+'"><canvas class="pr-ico" width="32" height="32" style="--c:'+(ROLE_COL[role]||'#888')+'" title="'+esc(label(q.char)+' · '+archOf(q.char).n)+'" aria-hidden="true"></canvas>'+
    '<div class="pr-main"><div class="pr-top"><b class="pr-name">'+esc(nm)+'</b><span class="pr-lv"></span></div><div class="pr-bar"><i></i><span></span></div></div>'+
    (q===me?'':'<button type="button" class="pr-tp" data-tp="'+(q.id||1)+'" aria-label="Teleport to '+esc(nm)+'" title="Teleport to '+esc(nm)+'"><span aria-hidden="true">⇢</span><em></em></button>')+'</div>'}
/* Place a page panel (party, quests, chat) at HUD position x,y and width w, and scale it with the HUD so its text grows
   and shrinks with the rest (2026-12-10; before, only its width followed the HUD). Returns its height in HUD units. */
function hudPanel(el,x,y,w,scale=1,offY=0){if(el.hidden)el.hidden=false;const st=el.style,L=x*scale+'px',T=(y*scale+offY)+'px',Wd=w+'px',tf=scale===1?'':'scale('+scale.toFixed(3)+')';
  if(st.left!==L)st.left=L;if(st.top!==T)st.top=T;if(st.width!==Wd)st.width=Wd;if(st.transform!==tf)st.transform=tf;return el.offsetHeight+6}
function drawPartyPanel(x,y,w,rowH=22,scale=1,offY=0){const el=$('party'),me=G.p;PARTY_H=0;if(!el)return 0;if(!me||!me.s||G.mode!=='play'){if(!el.hidden)el.hidden=true;return 0}
  const list=[me,...G.players.filter(q=>q!==me)],room=G.mp&&net.code?net.code:'',key=room+list.map(q=>(q.id||1)+q.char+(q.pname||'')).join('|');
  if(key!==partyKey){partyKey=key;el.innerHTML='<div class="pr-head"><span>Party'+(room?' · Room '+esc(room):'')+'</span><em class="pr-cd"></em></div>'+list.map(q=>partyRow(q,me)).join('')}
  hudPanel(el,x,y,w,scale,offY);
  const cd=Math.ceil(me.tpT||0),head=el.querySelector('.pr-cd'),ht=list.length<2?'':cd?'Teleport in '+cd+'s':'Teleport ready';if(head.textContent!==ht)head.textContent=ht;
  el.querySelectorAll('.pr').forEach(row=>{const q=G.players.find(o=>String(o.id||1)===row.dataset.id);if(!q)return;const mx=(q.s&&q.s.maxHp)||1,hp=clamp(q.hp/mx,0,1),[stx]=partyStatus(q),down=q.deadT>0||q.respawnT>0;
    const lv=row.querySelector('.pr-lv'),bar=row.querySelector('.pr-bar i'),tx=row.querySelector('.pr-bar span'),wPct=(hp*100).toFixed(1)+'%';
    if(lv.textContent!=='Lv '+(q.lvl||1))lv.textContent='Lv '+(q.lvl||1);if(bar.style.width!==wPct)bar.style.width=wPct;
    const cls=down?'down':hp>.5?'ok':hp>.25?'mid':'low';if(bar.dataset.s!==cls)bar.dataset.s=cls;const t=stx||(Math.min(Math.ceil(q.hp),Math.round(mx))+'/'+Math.round(mx));if(tx.textContent!==t)tx.textContent=t;row.classList.toggle('isdown',down);
    {const ic=row.querySelector('.pr-ico'),fk=q.char+'|'+partyForm(q)+'|'+(down?1:0)+(smStill(q.char)?'s':'');if(ic&&ic.dataset.k!==fk){ic.dataset.k=fk;partyIcon(ic,q,partyForm(q),down)}}
    const b=row.querySelector('.pr-tp');if(b){const ok=canTeleportTo(me,q);if(b.disabled===ok)b.disabled=!ok;const e=b.querySelector('em'),et=cd?String(cd):'';if(e.textContent!==et)e.textContent=et}});
  PARTY_H=el.offsetHeight+6;return PARTY_H}
function hud(){if(G.relax)return relaxHud();if(cineOn())return cineHud();const w0=W,h0=H;W=w0/hudK;H=h0/hudK;try{if(touchMode)hudTouch();else if(tpWant())hudPov();else hudPovAll()}finally{W=w0;H=h0}}
/* Bronze-edged panels keep mobile text readable over the world. */
function mobilePanel(x,y,w,h){vxuiBox(x,y,w,h,{a:.95})}
/* Draw the player's current gold as a coin and a number inside a HUD panel. */
function hudGold(right,y,gold){ctx.save();ctx.font='700 12px "Barlow","Helvetica Neue",Arial,sans-serif';const amount=String(Math.max(0,Math.floor(gold||0))),tw=Math.min(70,ctx.measureText(amount).width),x=right-tw-16;ctx.fillStyle='#e8b933';ctx.beginPath();ctx.arc(x+6,y-4,5,0,TAU);ctx.fill();ctx.strokeStyle='#e7e9eb';ctx.lineWidth=1;ctx.stroke();ctx.textAlign='right';ctx.fillStyle='#ffe48a';ctx.fillText(amount,right,y,70);ctx.restore();return tw+20}
/* Phones play sideways. Like a mobile arena game: a small status panel, the minimap and the party in the top left,
   the joystick in the bottom left, the attack cluster in the bottom right, items along the bottom (page.html). */
/* Portrait uses CSS pixels and a single top panel, leaving the middle of the fight clear. */
/* kill counts stay clear of the buttons under the minimap */
const COMBO_X=small=>small||touchMode?16:150;
/* what to do now, in a line */
function hudGoal(){const cur=objNow(),S=G.swarm,q=quota(G.stage);return S?(S.over?'The swarm wins. Wave '+S.wave:S.breakT>0?(S.wave?'Wave '+S.wave+' cleared · next in '+Math.ceil(S.breakT)+'s':'The Swarm · first wave in '+Math.ceil(S.breakT)+'s'):'Wave '+S.wave+' · '+S.left+' left'):G.boss?'Defeat '+G.boss.name:G.shadeUp?'Defeat your shade':G.gate.open?'Boss gate open. Rec. level '+recLevel(G.stage):trackedQuest()?sideLine(trackedQuest()):cur?objLine(cur):'Defeat '+foeWord()+': '+Math.min(G.killsStage,q)+'/'+q}
/* what a boss is in the middle of: [text, colour] */
function bossState(e){if(e.fleshTime>0)return['OTHER BODY: '+Math.ceil(e.fleshTime)+'s','#ffd080'];if((e.staggerT||0)>0)return['STAGGERED '+Math.ceil(e.staggerT)+'s','#ffd860'];if((e.wornT||0)>0)return['WORN OUT '+Math.ceil(e.wornT)+'s','#ffd860'];
  if(e.fin&&e.fin.b>=0)return[(FINAL.names[e.art]||'Final attack').toUpperCase()+' '+(e.fin.b+1)+'/'+e.fin.n+(e.fin.need?' · TAIL '+Math.min(e.fin.cut||0,e.fin.need)+'/'+e.fin.need:''),'#ff8f80'];if(e.enraged)return['ENRAGED','#ff8f80'];const pu=pillarsUp();return pu?['PILLARS '+pu,'#8fd6ff']:null}
/* the kill combo, the party chain and the linked ultimate, ending at right */
function hudCombo(small,right){
  // kill combo
  if(G.p.combo>=2){const t=comboTier(G.p.combo)||COMBO_TIERS[0],sc=1+G.p.comboPop*.45,xr=right,yc=small?250:Math.max(278,H*.4),q=clamp(G.p.comboT/COMBO_WINDOW,0,1);ctx.save();ctx.translate(xr,yc);ctx.scale(sc,sc);ctx.textAlign='right';ctx.font='700 '+(small?44:62)+'px "Barlow","Helvetica Neue",Arial,sans-serif';ctx.lineWidth=7;ctx.strokeStyle='rgba(5,5,15,.9)';ctx.strokeText(G.p.combo,0,0);ctx.fillStyle=t[2];ctx.fillText(G.p.combo,0,0);ctx.restore();ctx.textAlign='right';ctx.font='700 12px "Barlow","Helvetica Neue",Arial,sans-serif';ctx.lineWidth=3;ctx.strokeStyle='rgba(5,5,15,.9)';ctx.strokeText('KILL COMBO',xr,yc+18);ctx.fillStyle='#f1f2f3';ctx.fillText('KILL COMBO',xr,yc+18);ctx.font='700 '+(small?16:21)+'px "Barlow","Helvetica Neue",Arial,sans-serif';ctx.strokeText(t[1],xr,yc+40);ctx.fillStyle=t[2];ctx.fillText(t[1],xr,yc+40);ctx.fillStyle='rgba(5,5,15,.8)';ctx.fillRect(xr-110,yc+47,110,5);ctx.fillStyle=t[2];ctx.fillRect(xr-110*q,yc+47,110*q,5)}
  // Party chain: everyone's kills feed one counter, and its bonus tiers belong to the whole party.
  {const ch=G.chain;if(G.mp&&ch&&ch.n>=2){const t=comboTier(ch.n)||COMBO_TIERS[0],xr=right,yc=(small?190:Math.max(205,H*.4))+70;ctx.textAlign='right';ctx.font='700 12px "Barlow","Helvetica Neue",Arial,sans-serif';ctx.lineWidth=3;ctx.strokeStyle='rgba(5,5,15,.9)';ctx.strokeText('PARTY CHAIN '+ch.n,xr,yc);ctx.fillStyle=t[2];ctx.fillText('PARTY CHAIN '+ch.n,xr,yc);const bonuses=CHAIN_BONUS.filter(c=>ch.n>=c[0]).map(c=>c[2]).reverse().join(' · ');if(bonuses){const mw=W-24;ctx.font='600 11px "Barlow","Helvetica Neue",Arial,sans-serif';ctx.strokeText(bonuses,xr,yc+15,mw);ctx.fillStyle='#cbeee4';ctx.fillText(bonuses,xr,yc+15,mw)}ctx.fillStyle='rgba(5,5,15,.8)';ctx.fillRect(xr-110,yc+20,110,4);ctx.fillStyle='#8fe6ff';ctx.fillRect(xr-110,yc+20,110*clamp(ch.t/CHAIN_WINDOW,0,1),4)}}
  // Linked ultimates: an ally's ultimate opens a three second window.
  {const L=G.link;if(L&&L.t>0){const mine=L.ids&&L.ids.indexOf(G.p.id)>=0,q=.5+.5*Math.sin(G.t*8),compact=touchMode&&H<500,xr=compact?W/2+60:right,yc=compact?65:(small?190:Math.max(205,H*.4))+110;
    ctx.textAlign='right';ctx.font='700 '+(small?15:19)+'px "Barlow","Helvetica Neue",Arial,sans-serif';ctx.lineWidth=4;ctx.strokeStyle='rgba(5,5,15,.92)';
    const lab=mine?'LINKED '+L.n+(L.dmg?' · +'+Math.round(L.dmg*100)+'%':''):(touchMode?'LINK NOW: tap Ult':'LINK NOW: press B');
    ctx.strokeText(lab,xr,yc);ctx.fillStyle=mine?'rgba(143,230,255,'+(.7+.3*q)+')':'rgba(255,240,160,'+(.55+.45*q)+')';ctx.fillText(lab,xr,yc);
    const bw=120;ctx.fillStyle='rgba(5,5,15,.8)';ctx.fillRect(xr-bw,yc+7,bw,5);ctx.fillStyle='#8fe6ff';ctx.fillRect(xr-bw*clamp(L.t/3,0,1),yc+7,bw*clamp(L.t/3,0,1),5)}}
}

/* Rich attack drawing: what is drawn outside the sections above that still counts as an attack or a status, and the plain
   parts inside them (shadows) */
drawDanger=richly(drawDanger);drawUlt=richly(drawUlt);drawBossUlt=richly(drawBossUlt);drawFinalDark=richly(drawFinalDark,0);drawWarrenDark=richly(drawWarrenDark,0);
shadow=richly(shadow,0);enemyBar=richly(enemyBar,0);drawTag=richly(drawTag,0);drawMyTag=richly(drawMyTag,0);
