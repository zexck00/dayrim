/* ---------- The castle, the barracks and the watchtowers in Classic 2D and Pixel 3D (Z-295) ----------
   Owner request 2026-12-25: "for classic 2d, and pixels 2d, make the same feature that has on voxel". The pictures are Voxel's own buildings seen from the south and
   from above (tools/house-pictures.html, tools/houses.py, HOUSE_PICS): a place on the floor stays where the rules have it, and what is z high stands HP_S*z
   higher in the picture. A sheet has two views: in (no roof, no south wall) and out (closed). A view is a floor, drawn under everybody, and rows from north to
   south, each drawn when its y comes, like a person: so people walk behind and in front of the furniture. The roof goes while your own hero is inside, and
   thins out while they are hidden behind it. Everything else is as in Voxel: the glowing tiles that open the menus, doors that open, names, fires and smoke
   (vxSafe, vxTower and vxBunk in effects3d.js, which share houseDoors and houseStep with this). Until a sheet has loaded, the old plain drawings stay */
const HP_S=.42,HP={L:[],N:[],k:new Map(),at:0,dt:0,room:0,door:0,back:0,leaf:0,rf:0,smoke:[],glow:[]};
const hpSheet=n=>{const P=HOUSE_PICS[n];if(!P||P.bad)return null;if(!P.im){P.im=new Image();P.im.onerror=()=>{P.bad=1};P.im.src=P.u}return P.im.complete&&P.im.naturalWidth?P:null};
/* one view (or one door's picture) of a building at x,y. a: how solid, g: thinned out because your hero is behind it, from: what stands further north is left out */
function hpPut(P,tag,x,y,a=1,g=0,from=-9999){const L=P[tag];if(!L||a<=.01)return;const c0=G.cam,w2=W/zoom/2+20,h2=H/zoom/2+20;for(const c of L){const l=x+c[4],t=y+c[5];if(l>c0.x+w2||l+c[2]<c0.x-w2||t>c0.y+h2||t+c[3]<c0.y-h2||c[6]<from&&c[6]>-9999)continue;
    if(c[6]===-9999){ctx.globalAlpha=a;ctx.imageSmoothingEnabled=false;ctx.drawImage(P.im,c[0],c[1],c[2],c[3],l,t,c[2],c[3]);ctx.globalAlpha=1}else HP.L.push({t:'hpic',x,y:y+c[6],l,top:t,P,c,a,g})}}
/* a cell on a canvas of its own, for Pixel 3D's cards; thinned out it keeps every second block of two */
function hpCell(P,c,g){const k=g?'g':'s',m=c.cv||(c.cv={});if(m[k])return m[k];const cv=document.createElement('canvas');cv.width=c[2];cv.height=c[3];const q=cv.getContext('2d');q.drawImage(P.im,c[0],c[1],c[2],c[3],0,0,c[2],c[3]);if(g)for(let y=0;y<c[3];y+=4)for(let x=(y/4&1)*4;x<c[2];x+=8)q.clearRect(x,y,4,4);return m[k]=cv}
/* Pixel 3D's ground leaves out its cobbles where Voxel's walls stand: plain slabs under a building there, w by d round x,y */
function hpSlabs(x,y,w,d){if(!W3.d3)return;const c0=G.cam;if(Math.abs(x-c0.x)>(W/zoom+w)/2+30||Math.abs(y-c0.y)>(H/zoom+d)/2+30)return;const l=x-w/2,t=y-d/2;ctx.fillStyle='#8d8676';ctx.fillRect(l,t,w,d);for(let j=0;j<d/20;j++)for(let i=0;i<w/20;i++){const a=l+i*20,b=t+j*20;ctx.fillStyle=(i*7+j*13)%5<2?'#a39b88':(i+j*3)%4?'#99917e':'#ada591';ctx.fillRect(a+1,b+1,Math.min(18,l+w-a-1),Math.min(18,t+d-b-1))}}
const HP_FL=new Map(),HP_MV={idle:[0,24],dance:[24,40]};/* the owner's 3D flame from 30 degrees above, two movements at 12 a second (tools/flame-pictures.html); a canvas for every frame. Before it is there, his pixel flame */
function hpFlame(o){if(realCard(o.l,o.top,o.h,o.h>30?'large':o.h>9?'medium':'small','inferno',o.l*.013+o.top*.021,o.y+18))return;const mv=o.h>14?'dance':'idle',ph=(o.l*.013+o.top*.021)%3,im=fireIm('flame3d'),old=im?null:fireIm('flames');if(!im&&!old)return;const M=im?HP_MV[mv]:FL_MV[mv],f=M[0]+(reduced?0:Math.floor((G.t+ph+9)*(im?12:M[2]))%M[1]),sx=im?f%16*64:f*64,sy=im?(f>>4)*80:0,s=o.h/50,l=o.l-32*s,t=o.top-76*s;
  if(!W3.d3){const sm=ctx.imageSmoothingEnabled;ctx.imageSmoothingEnabled=false;ctx.drawImage(im||old,sx,sy,64,80,l,t,64*s,80*s);ctx.imageSmoothingEnabled=sm;return}const k=(im?'n':'o')+f;let c=HP_FL.get(k);
  if(!c){c=document.createElement('canvas');c.width=64;c.height=80;c.getContext('2d').drawImage(im||old,sx,sy,64,80,0,0,64,80);HP_FL.set(k,c)}const r=l+64*s,b=t+80*s;W3.cards.push({canvas:c,q:[l,t,r,t,r,b,l,b],footY:o.y+18/* in front of its fireplace */})}
/* one row, flame or floating icon, in its turn among the people (the actors' loop in render.js) */
function hpDraw(o){if(o.h){hpFlame(o);return}const c=o.c;if(W3.d3){if(o.a<.5&&!o.g)return;const r=o.l+c[2],b=o.top+c[3];W3.cards.push({canvas:hpCell(o.P,c,o.g),q:[o.l,o.top,r,o.top,r,b,o.l,b],footY:Math.max(o.y,b+2)/* a card's part south of its foot would lie under the ground */});return}
  ctx.globalAlpha=o.a;ctx.imageSmoothingEnabled=false;ctx.drawImage(o.P.im,c[0],c[1],c[2],c[3],o.l,o.top,c[2],c[3]);ctx.globalAlpha=1}
/* hearth: the y of the great hearth's logs; its fire is low enough to burn under the mantel */
const hpFires=(L,x,y,dy=0,hearth=0)=>{for(let [a,b,k,h] of L||[]){if(hearth&&k===hearth&&Math.abs(a)<40){a=a*.62-3;b+=11;k+=44;h*=.6}HP.L.push({t:'hpic',x:x+a,y:y+k+3+dy,l:x+a,top:y+b,h:h*.8});if(h>14&&!HP.glow.some(q=>Math.hypot(q[0]-x-a,q[1]-y-b)<70))HP.glow.push([x+a,y+b-h*.4,60+h*2.4])}};
/* the roof of a building: 1 closed, 0 gone, .42 while your hero is behind it. A new stage starts as it is */
function hpRoof(k,inside,behind){const to=inside?0:behind?.42:1;let q=HP.k.get(k);if(!q||q.w!==G.w||reduced)HP.k.set(k,q={w:G.w,v:to});q.v+=(to-q.v)*Math.min(1,HP.dt*9);if(Math.abs(to-q.v)<.02)q.v=to;return q.v}
const hpLive=q=>!!q&&!(q.deadT>0)&&!(q.respawnT>0);
/* how much higher somebody up a tower is drawn, and where they stand in the row of things (on top: over the whole tower; asleep: over the bed) */
const hpUp=o=>o.fz>0?o.fz*(hpTowerOn()?HP_S:24/WATCH.h):0,hpTowerOn=()=>HP.tow===G.w,hpKey=o=>(o.stats?o.fz>WATCH.h-60:o.kind==='tbow'&&o.fz>0)?hpHigh(o):o.stats?o.y+(o.slp>0?46:0):o.y;
function hpHigh(o){const w=twAt(o);return w?w.y+WATCH.r+14+(o.y-w.y)*.1/* past the last row of the tower's own picture */:o.y}
/* what lies on top of a tower is not seen while you are inside it, under its floor */
const hpSeen=l=>{if(l.kind!=='tbow'||!(l.fz>0))return true;const w=hpLive(G.p)&&!(G.p.fz>WATCH.h-60)&&inTower(G.p);return !w||twAt(l)!==w};
/* called with the ground: draws the floors and gathers the rows. Returns which buildings it has drawn */
function hpBegin(){const now=performance.now()/1000;HP.dt=Math.min(.1,Math.max(0,now-HP.at));HP.at=now;HP.L.length=HP.N.length=HP.smoke.length=HP.glow.length=0;HP.room=0}
function hpCastle(){const s=G.safe,me=G.p,big=HAVEN.w>500,fac=havenEvil()?'villain':'hero',P=hpSheet((big?'castle-':'keep-')+fac);if(!P||!s)return false;const hx=HAVEN.w/2,hy=HAVEN.d/2,inside=hpLive(me)&&!(me.fz>0)&&Math.abs(me.x-s.x)<hx-2&&Math.abs(me.y-s.y)<hy+4;
  const behind=hpLive(me)&&!inside&&!(me.fz>0)&&!inTower(me)&&me.y<s.y-hy+20&&Math.abs(me.x-s.x)<hx+HAVEN.cor+20&&me.y-14>s.y-hy-HP_S*(170+(P.top-170)*Math.max(0,1-Math.abs(me.x-s.x)/hx))-20,k=hpRoof('castle',inside,behind);
  const {door,back}=houseDoors(s,hy),e=Math.min(1,HP.dt*5);HP.door+=(door-HP.door)*e;HP.back+=(back-HP.back)*e;hpSlabs(s.x,s.y+8,HAVEN.w+76,HAVEN.d+80);const pic=(q,a,b)=>q>.75?a+2:q>.25?a+1:q<-.75?a+4:q<-.25?a+3:'';
  if(k<.99){hpPut(P,'in',s.x,s.y,1,0,behind?30-hy:-9999);const b=behind?'':pic(HP.back,'b');if(b)hpPut(P,b,s.x,s.y);hpFires(P.fi,s.x,s.y,0,havenEvil()?0:Math.round(21-hy));const on=me.nearSafe;ctx.fillStyle=on?'rgba(111,220,160,.34)':'rgba(111,220,160,.2)';ctx.beginPath();ctx.ellipse(s.x,s.y+4,40,26,0,0,TAU);ctx.fill();ctx.strokeStyle='#6fdca0';ctx.lineWidth=2;ctx.stroke()}
  if(k>.01){const g=behind&&k<.9;hpPut(P,'out',s.x,s.y,k,g);const b=pic(HP.door,'g');if(b)hpPut(P,b,s.x,s.y,k,g);if(k>.9)hpFires(P.fo,s.x,s.y);HP.smoke.push([s.x+P.ch[0],s.y+P.ch[1]])}
  HP.ridge=P.top;const st=houseStep(P.st,inside);
  if(inside){const I=hpSheet('icons');for(const [q,x,y,label,col] of P.st){const on=st===q,X=s.x+x,Y=s.y+y,c=I&&I[q]&&I[q][0];if(c){const b=reduced?0:Math.sin(G.t*2.2+x)*2.5;HP.L.push({t:'hpic',x:X,y:Y+2,l:X-c[2]/2,top:Y-26-c[3]/2-b-(on?8:0),P:I,c,a:1})}HP.N.push([X,Y-54-(on?8:0),label,col,on])}}
  else HP.N.push([s.x,s.y+hy-HP_S*P.top-16,G.story?storySafeName():havenName(),fac==='villain'?0xffb0a0:0xf0e2c4,0,1]);return true}
function hpTowers(){const me=G.p,fac=havenEvil()?'villain':'hero';let all=true;for(const w of towers()){const lone=w.k==='lone',P=hpSheet((lone?'lone-':'tower-')+fac);if(!P){all=false;continue}
    const live=hpLive(me),ins=live&&inTower(me)===w&&!(me.fz>WATCH.h-30),dx=Math.abs(me.x-w.x),behind=live&&!ins&&!(me.fz>0)&&dx<WATCH.r+16&&me.y<w.y-10&&me.y>w.y-WATCH.r-HP_S*WATCH.h,k=hpRoof('tow'+w.k,ins,behind);
    if(k<.99){hpPut(P,'in',w.x,w.y,1,0,behind?999:-9999);if(!behind)hpFires(P.fi,w.x,w.y)}if(k>.01){const g=behind&&k<.9;hpPut(P,'out',w.x,w.y,k,g);if(G.players.some(q=>q.cl&&q.fz>WATCH.h-90&&twAt(q)===w))hpPut(P,'h1',w.x,w.y,k,g);if(k>.9)hpFires(P.fo,w.x,w.y)}
    if(G.relax||!live)continue;const o=twSpot(w,-WATCH.foot);if(ins&&!me.cl&&dist(me,o)<70)HP.N.push([o.x,o.y-84,touchMode?'Ladder':'Ladder (E)',0xffe9a0,1]);else if(!ins&&!(me.fz>0)&&lone&&flat2(me,w)<360)HP.N.push([w.x,w.y+18,'Watchtower',0xffe9a0,0,1])}
  HP.tow=all&&towers().length?G.w:null;return all}
function hpBunk(){const s=bunkHere(),me=G.p;if(!s)return true;const fac=havenEvil()?'villain':'hero',I=hpSheet('bunk-'+fac+'-'+(pcMap()||1)),O=hpSheet('bunk-out-'+fac);if(!I||!O)return false;const hy=BUNK.d/2,live=hpLive(me),inside=live&&!(me.fz>0)&&bunkIn(me),dx=Math.abs(me.x-s.x);HP.room=inside&&pcOn()?1:0;
  const behind=live&&!inside&&!(me.fz>0)&&dx<BUNK.w/2+20&&me.y<s.y-hy+10&&me.y>s.y-hy-70,k=hpRoof('bunk',inside,behind),to=s.shut?0:1;HP.leaf=HP.leafW!==G.w||reduced?to:HP.leaf+clamp(to-HP.leaf,-HP.dt*3.2,HP.dt*3.2);HP.leafW=G.w;HP.bed=G.w;hpSlabs(s.x,s.y+10,BUNK.w+40,BUNK.d+60);const d=HP.leaf>.75?'d2':HP.leaf>.2?'d1':'';
  if(k<.99){hpPut(I,'in',s.x,s.y,1,0,behind?30-hy:-9999);if(d)hpPut(I,d,s.x,s.y);hpFires(I.fi,s.x,s.y);
    /* what somebody has opened or taken, and the candles that burn */if(pcOn())for(const o of pieces())if(o.room&&o.k){if(o.k==='two'&&pcCount(o.i)&1)hpPut(I,'p'+o.i,s.x,s.y);else if(o.k==='light'&&I.lit[o.i]&&pcLit(o.i+1))hpFires([I.lit[o.i]],s.x,s.y,12)}}
  if(k>.01){const g=behind&&k<.9;hpPut(O,'out',s.x,s.y,k,g);if(d)hpPut(O,d,s.x,s.y,k,g);if(k>.9)hpFires(O.fo,s.x,s.y);HP.smoke.push([s.x+O.ch[0],s.y+O.ch[1]])}
  const v=pieceNow(),e=touchMode?'':' (E)';if(live&&bunkDoorAt(me)&&!v)HP.N.push([s.x,s.y+hy-46,bunkDoorWord(me)+e,0xffd98a,1]);
  if(!inside){if(live&&Math.hypot(me.x-s.x,me.y-s.y)<420)HP.N.push([s.x,s.y+hy-HP_S*(BUNK.h+58)-10,'Barracks',0xffe0a8,0,1]);return true}
  const b=v||me.sit?null:bunkAt(me);if(!(me.slp>0))for(const o of BUNK.spots){const on=!!b&&b.x===o.x&&b.y===o.y;HP.N.push([s.x+o.x,s.y+o.y-30,o.n+(on?e:''),VX_BK_COL[o.k],on])}
  const q=v&&!touchMode&&pcSign(v);if(q)HP.N.push([q.x,q.y-HP_S*q.up-14,pcWord(v)+e,0xffd98a,1]);return true}
/* over everybody: smoke, and the names with their glow (big: a building's own name) */
function hpTop(){if(!reduced)for(const [x,y] of HP.smoke)for(let i=0;i<6;i++){const u=(G.t*.2+i/6)%1,r=4+u*7;ctx.globalAlpha=.5*(1-u)*Math.min(1,u*6);ctx.fillStyle=u<.5?'#b8b8c0':'#8a8a94';ctx.fillRect(Math.round(x+Math.sin(G.t*.7+i*1.9)*u*9-r/2),Math.round(y-u*46-r/2),Math.round(r),Math.round(r))}ctx.globalAlpha=1;
  const hex=c=>'#'+c.toString(16).padStart(6,'0');for(const [x,y,s,col,on,big] of HP.N){const beat=reduced?.8:.8+.2*Math.sin(G.t*2.6+x);ctx.save();if(!big){const rgb=(col>>16)+','+(col>>8&255)+','+(col&255),R=on?46:36,h=ctx.createRadialGradient(0,0,3,0,0,R);h.addColorStop(0,'rgba('+rgb+','+(on?.6:.4)*beat+')');h.addColorStop(1,'rgba('+rgb+',0)');ctx.translate(x,y);ctx.scale(1.2,.6);ctx.fillStyle=h;ctx.fillRect(-R,-R,R*2,R*2);ctx.setTransform(ctx.getTransform().scale(1/1.2,1/.6));ctx.translate(-x,-y)}
    ctx.font=(big?'800 15px ':on?'800 14px ':'700 12px ')+UI_FONT;ctx.textAlign='center';ctx.textBaseline='middle';ctx.lineWidth=big?4:3.4;ctx.strokeStyle='#07080a';ctx.strokeText(s,x,y);ctx.fillStyle=big?hex(col):'#fff8e6';ctx.fillText(s,x,y);ctx.restore()}}
/* inside, the night stays outside: Classic 2D's blue sheet has a hole there, as large as the picture of the room you are in (Voxel and Pixel 3D lift all of it, w3Light) */
function hpTint(t){const to=hpLive(G.p)&&wxRoofed()?1:0;HP.rf+=(to-HP.rf)*Math.min(1,HP.dt*4);return HP.rf<.01?t:Object.assign({},t,{a:t.a*(1-.85*HP.rf)})}
function hpNight(t,x,y,w,h){const p=G.p,full=a=>'rgba('+t.c.join(',')+','+a.toFixed(3)+')',s=G.relax?null:G.safe,b=bunkHere(),T1=inTower(p),R=WATCH.r+3,L=HP.rf<.01?null:HP.tow&&T1?[[T1.x-R,T1.y+R*.6],[T1.x-R*.6,T1.y+R],[T1.x+R*.6,T1.y+R],[T1.x+R,T1.y+R*.6],[T1.x+R,T1.y-HP_S*WATCH.h],[T1.x+R*.6,T1.y-HP_S*WATCH.h-R*.7],[T1.x-R*.6,T1.y-HP_S*WATCH.h-R*.7],[T1.x-R,T1.y-HP_S*WATCH.h]]:
    b&&bunkIn(p)?[[b.x-123,b.y+93],[b.x+123,b.y+93],[b.x+123,b.y-123],[b.x-123,b.y-123]]:s&&havenInside(p)&&HP.ridge?(X=>[[s.x-X,s.y+HAVEN.d/2+4],[s.x+X,s.y+HAVEN.d/2+4],[s.x+X,s.y-HAVEN.d/2-74],[s.x,s.y-HAVEN.d/2-HP_S*HP.ridge-6],[s.x-X,s.y-HAVEN.d/2-74]])(HAVEN.w/2+2):null;
  if(!L){ctx.fillStyle=full(t.a);ctx.fillRect(x,y,w,h);return}const hole=()=>L.forEach(([a,c],i)=>i?ctx.lineTo(a,c):ctx.moveTo(a,c));
  ctx.beginPath();ctx.rect(x,y,w,h);hole();ctx.closePath();ctx.fillStyle=full(t.a);ctx.fill('evenodd');ctx.beginPath();hole();ctx.closePath();ctx.fillStyle=full(t.a*(1-.85*HP.rf));ctx.fill()}
/* a shot from the top of a tower comes down from there (vxDrop) */
const hpDrop=s=>vxOn()||!hpTowerOn()?0:vxDrop(s)*HP_S;
