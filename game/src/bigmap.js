/* The map's marks and the large map (owner request 2026-12-23):
   - each player is a small face in their own character's colours (mapFace), where a white arrow and blue dots were; a point on its ring shows
     the way they look;
   - a click or tap on the small map, or N, opens the whole map with a legend. A click on it sets your pin, a click on your pin takes it off;
   - every player has one pin, in their own colour, and the whole party sees all of them on both maps (setPin in game.js).
   Drawing only. drawMiniMap in guide.js draws both maps. */
const MAPUI={box:null,on:false,t:0,k:0,faces:new Map()};
const mapCol=q=>spellCol(q.char,'orb')||'255,255,255';
/* ---- a face like an emoji, from the character's own record in rig.js: skin, hair, hat, mask and clothes ---- */
function mapFace(ch){let cv=MAPUI.faces.get(ch);if(cv)return cv;cv=document.createElement('canvas');cv.width=cv.height=96;MAPUI.faces.set(ch,cv);const g=cv.getContext('2d'),c=SPECS[ch]||SPECS.Detective,I='#1a0f08',W0=c.m,hat=c.hat,hc=c.hc;
  g.scale(1.5,1.5);g.lineJoin=g.lineCap='round';g.lineWidth=2.4;g.strokeStyle=I;
  const shape=(col,f)=>{g.beginPath();f();g.fillStyle=col;g.fill();g.stroke()},circ=(x,y,r,col)=>shape(col,()=>g.arc(x,y,r,0,TAU)),dot=(x,y,r,col)=>{g.beginPath();g.arc(x,y,r,0,TAU);g.fillStyle=col;g.fill()},poly=(col,p)=>shape(col,()=>{p.forEach((v,i)=>i?g.lineTo(v[0],v[1]):g.moveTo(v[0],v[1]));g.closePath()});
  // shoulders in the clothes' colours, then what lies behind the head
  shape(c.t,()=>{g.moveTo(8,64);g.quadraticCurveTo(10,49,32,49);g.quadraticCurveTo(54,49,56,64)});poly(c.t2,[[25,50],[39,50],[32,61]]);
  if(['long','bob','wild','pony'].includes(c.hs)&&hat!=='hood')shape(c.h,()=>c.hs==='wild'?[...Array(15)].forEach((_,i)=>{const a=Math.PI*.85+i/14*Math.PI*1.3,r=i%2?21:28;g.lineTo(32+Math.cos(a)*r,32+Math.sin(a)*r)}):g.roundRect(11,12,42,c.hs==='long'?44:c.hs==='bob'?34:28,16));
  if(c.hs==='bun'&&!hat)circ(32,9,7,c.h);
  if(hat==='hood')shape(hc,()=>{g.moveTo(32,3);g.bezierCurveTo(52,5,57,24,53,48);g.quadraticCurveTo(32,58,11,48);g.bezierCurveTo(7,24,12,5,32,3)});
  const skin=W0==='void'?'#14121c':W0==='skull'?'#eae4d2':W0==='robot'?'#9aa4ae':c.s;shape(skin,()=>g.ellipse(32,34,hat==='hood'?15.5:18,hat==='hood'?16:18,0,0,TAU));
  if(!hat&&c.hs!=='bald'&&W0!=='skull')shape(c.h,()=>{g.moveTo(13,33);g.bezierCurveTo(11,8,53,8,51,33);g.quadraticCurveTo(46,22,36,22);g.quadraticCurveTo(22,22,13,33)});
  if(!hat&&c.hs==='bald'&&c.h!==c.s&&W0!=='shade'){dot(14.5,34,3.6,c.h);dot(49.5,34,3.6,c.h)}
  // eyes, mask and mouth
  const glow=c.mc||c.wc||c.t2,eye=(x)=>{g.beginPath();g.ellipse(x,34,2.7,3.7,0,0,TAU);g.fillStyle=I;g.fill();dot(x+.9,32.6,1.1,'#fff')};
  if(W0==='void'){for(const x of [25.5,38.5]){dot(x,34,4.6,glow);dot(x,34,2,'#fff')}}
  else if(W0==='skull'){for(const x of [25,39])dot(x,34,4.8,I);poly(I,[[32,38],[30,41.5],[34,41.5]]);g.lineWidth=1.6;g.beginPath();for(const x of [27,30.5,33.5,37]){g.moveTo(x,44);g.lineTo(x,48)}g.stroke()}
  else{const M=c.mc||'#20222c';if(W0==='goggles'||W0==='gasmask'){g.lineWidth=4.5;g.beginPath();g.moveTo(14.5,32);g.lineTo(49.5,32);g.stroke();g.lineWidth=2.2;for(const x of [24.5,39.5]){circ(x,33,6.4,c.mc||'#e8b84a');dot(x-2,31,1.8,'rgba(255,255,255,.85)')}}
    else if(W0==='shade'){for(const x of [18,34])shape(c.mc||'#15161e',()=>g.roundRect(x,29,12,8,3));g.beginPath();g.moveTo(30,31);g.lineTo(34,31);g.stroke();dot(21.5,31.6,1.3,'#fff');dot(37.5,31.6,1.3,'#fff')}
    else if(['falcon','visor','cyber'].includes(W0)){shape(c.mc||'#6fe8ff',()=>g.roundRect(16,28,32,9,4));g.beginPath();g.moveTo(20,30.8);g.lineTo(30,30.8);g.strokeStyle='rgba(255,255,255,.85)';g.stroke();g.strokeStyle=I}
    else{if(W0==='domino')shape(M,()=>g.roundRect(17,28,30,12,6));if(W0==='domino')for(const x of [25,39]){dot(x,34,3.6,'#fff');dot(x,34,1.9,I)}else{eye(25);eye(39)}if(W0==='glasses'){g.lineWidth=1.8;for(const x of [25,39]){g.beginPath();g.arc(x,34,6.2,0,TAU);g.stroke()}g.beginPath();g.moveTo(31,33.5);g.lineTo(33,33.5);g.stroke()}}
    if(W0==='bandana')poly(M,[[15,38],[49,38],[43,49],[32,55],[21,49]]);else if(W0==='beak')poly('#cbb992',[[24,38],[40,38],[32,58]]);else if(W0==='gasmask')circ(32,45,6,'#3a3e48');else{g.lineWidth=2.2;g.beginPath();g.arc(32,39,6.2,.25*Math.PI,.75*Math.PI);g.stroke()}}
  // hats
  g.lineWidth=2.4;g.strokeStyle=I;const band=(y,h,col,x=13)=>shape(col,()=>g.roundRect(x,y,64-2*x,h,2)),dome=(y,col,r=19)=>shape(col,()=>{g.arc(32,y,r,Math.PI,TAU);g.closePath()}),hb=c.hb||c.t2;
  if(['fedora','ranger','top','bowler','flat'].includes(hat)){const top=hat==='top'?1:hat==='flat'?13:7;shape(hc,()=>hat==='bowler'?(g.arc(32,20,14,Math.PI,TAU),g.closePath()):g.roundRect(hat==='flat'?14:18,top,hat==='flat'?36:28,23-top,hat==='top'?2:6));if(hat!=='flat'){g.fillStyle=hb;g.fillRect(19.2,16.5,25.6,4)}shape(hc,()=>hat==='flat'?g.ellipse(32,24,20,4,0,0,TAU):g.ellipse(32,23,27,4.6,0,0,TAU))}
  else if(['cap','police','beanie','hard','riot'].includes(hat)){dome(25,hc);if(hat==='beanie')circ(32,6,4,hb);else shape(hat==='police'?'#15161e':hc,()=>g.ellipse(32,25.5,20,3.8,0,0,TAU));if(hat==='police')dot(32,16,3.4,'#e8c95c');if(hat==='riot')shape('rgba(150,205,240,.5)',()=>g.roundRect(15,27,34,15,5))}
  else if(hat==='fire'){dome(25,'#c8302a');poly('#c8302a',[[7,27],[57,27],[50,22],[14,22]]);poly('#ffd45a',[[27,12],[37,12],[36,20],[32,23],[28,20]])}
  else if(hat==='band'){shape(c.h,()=>{g.moveTo(13,31);g.bezierCurveTo(11,8,53,8,51,31);g.closePath()});band(23,6,hc)}
  else if(['helm','hornhelm','falcon','horn','horns'].includes(hat)){if(hat!=='helm'){const hn=hat==='falcon'?'#f4f0e4':'#d8ccaa';for(const s of [-1,1])shape(hn,()=>{g.moveTo(32+s*15,20);g.quadraticCurveTo(32+s*30,18,32+s*27,2);g.quadraticCurveTo(32+s*20,11,32+s*10,11);g.closePath()})}if(hat==='horns'&&c.hs!=='bald')dome(27,c.h);else dome(27,hc);if(hat!=='horns'){band(24,5,hb);if(hat==='helm')poly(hc,[[29,26],[35,26],[33.5,39],[30.5,39]])}}
  else if(hat==='antler'){shape(c.h,()=>{g.moveTo(13,31);g.bezierCurveTo(11,8,53,8,51,31);g.quadraticCurveTo(32,20,13,31)});for(const [w,col] of [[6,I],[3,'#c9a06a']]){g.lineWidth=w;g.strokeStyle=col;g.beginPath();for(const s of [-1,1]){g.moveTo(32+s*9,15);g.lineTo(32+s*17,3);g.moveTo(32+s*13,9);g.lineTo(32+s*22,9)}g.stroke()}g.lineWidth=2.4;g.strokeStyle=I;for(const x of [18,25,32,39,46])circ(x,20.5-Math.abs(x-32)*-.2,4.2,hc)}
  else if(hat==='crown'||hat==='spikecrown'){shape(c.h,()=>{g.moveTo(13,31);g.bezierCurveTo(11,8,53,8,51,31);g.quadraticCurveTo(32,20,13,31)});poly(hc,[[15,23],[13,5],[23,13],[32,2],[41,13],[51,5],[49,23]]);dot(32,16,3,c.wc||'#ffd45a')}
  else if(hat==='jester'){poly(hc,[[13,27],[3,12],[20,12],[32,5],[32,27]]);poly(c.t,[[51,27],[61,12],[44,12],[32,5],[32,27]]);circ(4,13,3.4,'#ffd45a');circ(60,13,3.4,'#ffd45a')}
  else if(hat==='nurse'||hat==='chef'){shape(hc,()=>g.roundRect(17,hat==='chef'?3:11,30,hat==='chef'?21:12,5));if(hat==='nurse'){g.fillStyle='#d83a3a';g.fillRect(30,12.5,4,9);g.fillRect(27.5,15,9,4)}}
  return cv}
/* a player on a map: the face on a disc of their colour, with a point the way they look. r: the disc's radius */
function mapPlayer(q,P,r,a){const col='rgb('+mapCol(q)+')',down=q.deadT>0,pt=(R,w,c)=>{ctx.fillStyle=c;ctx.beginPath();ctx.moveTo(Math.cos(a)*(R+r*.55),Math.sin(a)*(R+r*.55));ctx.lineTo(Math.cos(a+w)*R,Math.sin(a+w)*R);ctx.lineTo(Math.cos(a-w)*R,Math.sin(a-w)*R);ctx.closePath();ctx.fill()};
  ctx.save();ctx.translate(P.x,P.y);if(!down&&!P.out){pt(r+1.6,.62,'#120b04');pt(r-.4,.5,col)}ctx.fillStyle='#120b04';ctx.beginPath();ctx.arc(0,0,r+1.6,0,TAU);ctx.fill();ctx.fillStyle=down?'#8a4a40':col;ctx.beginPath();ctx.arc(0,0,r,0,TAU);ctx.fill();ctx.fillStyle='rgba(255,250,235,.55)';ctx.beginPath();ctx.arc(0,0,r*.84,0,TAU);ctx.fill();
  ctx.beginPath();ctx.arc(0,0,r*.96,0,TAU);ctx.clip();if(down)ctx.globalAlpha=.55;ctx.imageSmoothingEnabled=true;ctx.drawImage(mapFace(q.char),-r*.98,-r*.98,r*1.96,r*1.96);ctx.restore()}
/* a pin: its tip is the place. The owner's face is in its head where there is room (s is its size) */
function mapPin(P,s,ch,rgb,face){ctx.save();ctx.translate(P.x,P.y);ctx.fillStyle='rgba(0,0,0,.35)';ctx.beginPath();ctx.ellipse(0,0,s*.5,s*.2,0,0,TAU);ctx.fill();const R=s*.62,y=-s*1.45;ctx.beginPath();ctx.moveTo(0,0);ctx.quadraticCurveTo(-R*.35,y+R*1.5,-R*.9,y+R*.45);ctx.arc(0,y,R,Math.PI*.85,Math.PI*.15);ctx.quadraticCurveTo(R*.35,y+R*1.5,0,0);ctx.closePath();ctx.lineJoin='round';ctx.lineWidth=3;ctx.strokeStyle='#120b04';ctx.stroke();ctx.fillStyle='rgb('+rgb+')';ctx.fill();
  ctx.fillStyle='#fff8e6';ctx.beginPath();ctx.arc(0,y,R*(face?.78:.42),0,TAU);ctx.fill();if(face){ctx.clip();ctx.imageSmoothingEnabled=true;ctx.drawImage(mapFace(ch),-R*.8,y-R*.8,R*1.6,R*1.6)}ctx.restore()}
/* ---- the places and folk, drawn the same on both maps and in the legend ---- */
function mapIcon(k,P,q,pu=.5,o={}){const ink='#120b04',disc=(r,c)=>{ctx.fillStyle=ink;ctx.beginPath();ctx.arc(0,0,r+1.5,0,TAU);ctx.fill();ctx.fillStyle=c;ctx.beginPath();ctx.arc(0,0,r,0,TAU);ctx.fill()};ctx.save();ctx.translate(P.x,P.y);
  if(k==='tower'){const s=5*q;ctx.beginPath();[[-.65,1.3],[-.65,-.35],[-1,-.7],[-1,-1.7],[-.5,-1.7],[-.5,-1.25],[-.22,-1.25],[-.22,-1.7],[.22,-1.7],[.22,-1.25],[.5,-1.25],[.5,-1.7],[1,-1.7],[1,-.7],[.65,-.35],[.65,1.3]].forEach((v,i)=>ctx[i?'lineTo':'moveTo'](v[0]*s*1.1,v[1]*s));ctx.closePath();ctx.lineWidth=2.8;ctx.lineJoin='round';ctx.strokeStyle=ink;ctx.stroke();ctx.fillStyle='#ffe9a0';ctx.fill();ctx.fillStyle=ink;ctx.fillRect(-s*.2,s*.45,s*.4,s*.85)}
  else if(k==='barracks'){const s=5.5*q;ctx.beginPath();ctx.moveTo(-s*1.3,0);ctx.lineTo(0,-s*1.2);ctx.lineTo(s*1.3,0);ctx.lineTo(s,0);ctx.lineTo(s,s);ctx.lineTo(-s,s);ctx.lineTo(-s,0);ctx.closePath();ctx.lineWidth=3;ctx.strokeStyle=ink;ctx.stroke();ctx.fillStyle='#f0b060';ctx.fill();ctx.fillStyle=ink;ctx.fillRect(-1.3*q,s*.25,2.6*q,s*.75)}
  else if(k==='castle'){const s=6*q;ctx.fillStyle=ink;ctx.beginPath();ctx.moveTo(0,-s-3);ctx.lineTo(s+4,1);ctx.lineTo(s+1,1);ctx.lineTo(s+1,s+2);ctx.lineTo(-s-1,s+2);ctx.lineTo(-s-1,1);ctx.lineTo(-s-4,1);ctx.closePath();ctx.fill();ctx.fillStyle='#7fe6a8';ctx.beginPath();ctx.moveTo(0,-s-.5);ctx.lineTo(s+1,0);ctx.lineTo(-s-1,0);ctx.closePath();ctx.fill();ctx.fillRect(-s+1,0,2*s-2,s);ctx.fillStyle=ink;ctx.fillRect(-1.5,s-4,3,4)}
  else if(k==='gate'){const c=o.open?'#ff6a50':'#8a93a4',s=5*q;ctx.fillStyle=ink;ctx.fillRect(-s-2,-s-3,2*s+4,2*s+5);ctx.fillStyle=c;ctx.fillRect(-s,-s-1,2*s,2*s+1);ctx.fillStyle=ink;ctx.fillRect(-s+2.4,-s+2,2*s-4.8,2*s-2);if(o.open){ctx.globalAlpha=.35+.5*pu;ctx.strokeStyle=c;ctx.lineWidth=2;ctx.strokeRect(-s-4,-s-5,2*s+8,2*s+9)}}
  else if(k==='fall'){const s=5.5*q;ctx.fillStyle=ink;ctx.beginPath();ctx.roundRect(-s-1.5,-s-1.5,2*s+3,2*s+3,3);ctx.fill();ctx.fillStyle='#4a5a6a';ctx.fillRect(-s,-s,2*s,2*s);ctx.fillStyle='#8fe0ff';ctx.fillRect(-s*.55,-s,s*1.1,2*s);ctx.fillStyle='#e8fbff';ctx.fillRect(-s*.3,-s,s*.2,1.6*s);ctx.fillRect(s*.12,-s,s*.2,1.3*s);ctx.fillRect(-s*.8,s*.6,s*1.6,s*.4)}
  else if(k==='spring')disc(3*q,'#8fe8ff');
  else if(k==='boss'){disc((5+pu)*q,'#ff2a20');ctx.fillStyle='#fff';ctx.fillRect(-2.6,-1.6,1.8,1.8);ctx.fillRect(.8,-1.6,1.8,1.8)}
  else if(k==='strong')disc(3.8*q,'#ff8a30');else if(k==='enemy')disc(2.6*q,'#ff4a3c');
  else if(k==='giver'){disc(5.5*q,'#ffe070');ctx.fillStyle=ink;ctx.font='900 '+Math.round(10*q)+'px "Barlow","Helvetica Neue",Arial,sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText('!',0,.5)}
  else if(k==='chest'){const c=o.secret?'255,106,58':'255,214,96',r=(8+5*pu)*q,gr=ctx.createRadialGradient(0,0,0,0,0,r);gr.addColorStop(0,'rgba('+c+',.95)');gr.addColorStop(.45,'rgba('+c+','+(.4+.3*pu).toFixed(2)+')');gr.addColorStop(1,'rgba('+c+',0)');ctx.fillStyle=gr;ctx.beginPath();ctx.arc(0,0,r,0,TAU);ctx.fill();const s=2.4*q;ctx.fillStyle=ink;ctx.fillRect(-s-1,-s*.8-1,2*s+2,1.6*s+2);ctx.fillStyle='#9a6430';ctx.fillRect(-s,-s*.8,2*s,1.6*s);ctx.fillStyle='#ffd45a';ctx.fillRect(-s,-.4*q,2*s,.9*q)}
  else if(k==='quest'){const s=(o.on?6.5+pu*1.5:4.5)*q;ctx.rotate(Math.PI/4);ctx.fillStyle=ink;ctx.fillRect(-s/1.4-2,-s/1.4-2,s*1.43+4,s*1.43+4);ctx.fillStyle=o.gate?'#ff9a80':'#ffd45a';ctx.fillRect(-s/1.4,-s/1.4,s*1.43,s*1.43);ctx.fillStyle='rgba(255,255,255,.7)';ctx.fillRect(-s/1.4,-s/1.4,s*.7,s*.7)}
  ctx.restore()}
/* where the small map is on the screen, for a click, and a small sign on it that it opens */
function mapSpot(x,y,w,h,q){const m=ctx.getTransform();MAPUI.box={x:(x*m.a+m.e)/dpr,y:(y*m.d+m.f)/dpr,w:w*m.a/dpr,h:h*m.d/dpr,t:performance.now()};
  /* the key stands in the menu, under Controls */}
/* ---- the large map ---- */
const bigMapOn=()=>MAPUI.on;
/* a click or tap on the small map opens the large one; not while the mouse is the camera's */
function mapTap(ev){const b=MAPUI.box;if(!b||MAPUI.on||G.mode!=='play'||G.relax||tpLocked()||performance.now()-b.t>500||ev.pointerType!=='touch'&&ev.button!==0)return false;const r=canvas.getBoundingClientRect(),x=ev.clientX-r.left,y=ev.clientY-r.top;if(x<b.x||y<b.y||x>b.x+b.w||y>b.y+b.h)return false;bigMap(true);return true}
function bigMap(on){const el=$('bigmap');if(!el)return;if(on&&(G.mode!=='play'||G.relax||!G.p||MAPUI.on))return;if(!on&&!MAPUI.on)return;MAPUI.on=!!on;el.hidden=!on;if(!on){canvas.focus&&canvas.focus();if(tpWant()&&G.mode==='play'&&!touchMode)tpLock();return}
  keys.clear();sprintKey=false;resetTouch();mouse.left=mouse.right=false;TP.cx=null;tpUnlock();toggleQuests(false);$('bm-close').textContent=touchMode?'Minimize':'Minimize (N)';$('bm-title').textContent='Map · '+(G.story?storyTitle():'Stage '+G.stage+' · '+STAGES[G.stage-1].n);$('bm-how').textContent=(touchMode?'Tap':'Click')+' the map to set your pin. '+(touchMode?'Tap':'Click')+' your pin to remove it.'+(G.players.some(q=>q!==G.p&&!q.ai)?' Your party sees it too.':'');
  bigLegend();MAPUI.t=0;$('bm-close').focus();bigMapStep(performance.now())}
const MAP_LEGEND=[['castle','Castle'],['barracks','Barracks'],['tower','Watchtower'],['gate','Boss gate'],['fall','Waterfall and cave'],['spring','Spring'],['quest','Your quest'],['giver','Someone with a quest'],['chest','Chest nearby'],['enemy','Enemy nearby'],['strong','Strong enemy'],['boss','Boss']];
/* only what this map has */
const mapHas=k=>k==='barracks'?!!bunkHere():k==='tower'?towers().length>0:k==='gate'?!!G.gate:k==='fall'?!!(G.w.fall&&G.w.fall.pool):k==='spring'?(G.props||[]).some(r=>(r.k||r.kind)==='spring'):true;
function bigLegend(){const ul=$('bm-legend'),rows=G.players.map(q=>({q,t:(q===G.p?'You · ':q.pname&&!q.pname.startsWith(label(q.char))?q.pname+' · ':'')+(q.ai&&q!==G.p&&q.pname||label(q.char))+(q.pin?' · pin set':'')})).concat(MAP_LEGEND.filter(r=>mapHas(r[0])).map(r=>({k:r[0],t:r[1]}))),pin=G.p.pin,key=rows.map(r=>r.t).join('|')+G.gate.open;$('bm-unpin').disabled=!pin;if(ul._key===key)return;ul._key=key;ul.textContent='';
  for(const r of rows){const li=document.createElement('li'),cv=document.createElement('canvas'),S=30;cv.width=cv.height=S*2;const kc=ctx;ctx=cv.getContext('2d');try{ctx.scale(2,2);if(r.q)mapPlayer(r.q,{x:S/2,y:S/2,out:true},12,0);else mapIcon(r.k,{x:S/2,y:S/2+(r.k==='castle'?1:0)},r.k==='chest'?1.1:1.35,.4,{on:true,open:G.gate.open})}finally{ctx=kc}li.append(cv,document.createTextNode(r.t));ul.appendChild(li)}}
function bigMapStep(now){if(!MAPUI.on)return;if(G.mode!=='play'||!G.p){bigMap(false);return}if(now-MAPUI.t<50)return;MAPUI.t=now;bigLegend();
  const cv=$('bm-map'),box=cv.parentElement,w=Math.max(120,Math.floor(Math.min(box.clientWidth,box.clientHeight*MW/MH))),h=Math.floor(w*MH/MW),d=Math.min(2,dpr);if(cv.width!==Math.round(w*d)||cv.height!==Math.round(h*d)){cv.width=Math.round(w*d);cv.height=Math.round(h*d);cv.style.width=w+'px';cv.style.height=h+'px'}
  const kc=ctx;ctx=cv.getContext('2d');try{ctx.setTransform(d,0,0,d,0,0);drawMiniMap(0,0,w,h,MW,{big:true})}finally{ctx=kc}}
/* a click on the large map: your pin there, or off when it is on your pin */
function bigMapPin(ev){const cv=$('bm-map'),r=cv.getBoundingClientRect(),k=r.width/(MW*T),x=(ev.clientX-r.left)/k,y=(ev.clientY-r.top)/k,o=G.p.pin,hit=o&&Math.abs(ev.clientX-r.left-o.x*k)<16&&ev.clientY-r.top-o.y*k<8&&ev.clientY-r.top-o.y*k>-40;doAct('pin',hit?null:[Math.round(x),Math.round(y)]);sfx('lock');MAPUI.t=0}
