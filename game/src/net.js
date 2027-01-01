/* ---------- Online play. The server runs the world. This file sends what you press and draws what it reports. ---------- */
const net={avail:false,ws:null,ready:false,inRoom:false,lobby:false,you:0,host:0,code:'',token:null,name:'',rooms:[],err:'',seq:0,sendT:0,idleT:0,last:'',pending:[],dash:0,dx:0,dy:0,rtt:0,pingT:0,retry:0,down:false,wantRoom:null,ents:null,bossId:0,bytes:0,onReady:null,reviveT:0,pick:null,typed:'',invite:'',off:false};
const mkEnts=()=>({p:new Map(),e:new Map(),n:new Map(),an:new Map(),h:new Map(),z:new Map(),l:new Map(),pr:new Map()});
function netAvailable(){return net.avail}
function netOn(){return net.inRoom}
function netIsHost(){return net.you===net.host}
const store={get(k){try{return localStorage.getItem(k)}catch(e){return null}},set(k,v){try{localStorage.setItem(k,v)}catch(e){}}};
/* The online button only appears when the page is served by the Dayrim server */
if(/^https?:$/.test(location.protocol))fetch('api/info',{cache:'no-store'}).then(r=>r.ok?r.json():null).then(j=>{if(j&&j.dayrim){net.avail=true;if(G&&G.mode==='title'&&!net.lobby)renderSelect();if(vsOpenNow())vsPaint();netInvite()}}).catch(()=>{});
/* An invite link is the page's own address with ?room=CODE. It opens the lobby with the code filled in, once the title is past. */
{const m=/[?&]room=([a-z]{5})(?:&|$)/i.exec(location.search||'');if(m){net.invite=net.typed=m[1].toUpperCase();net.inviteVs=/[?&]vs=1/.test(location.search)}}
function netInvite(){if(!net.invite||!net.avail||splashOn()||net.lobby||net.inRoom||!G||G.mode!=='title')return;net.invite='';if(net.inviteVs){net.inviteVs=false;vsOpen(net.typed);return}hideModes();renderLobby(false)}
/* Rooms live on one server, so friends must open the same address. localhost only ever means this computer. */
const netLocal=()=>/^(localhost|127\.|\[::1\]|.*\.localhost$)/.test(location.hostname),netLink=()=>location.origin+location.pathname+'?room='+net.code+(VS.on?'&vs=1':'');
const netWhere=()=>netLocal()?'You opened the game at <b>'+esc(location.host)+'</b>, which only works on this computer. To play with someone on another computer, both of you must open the same online address.':'Friends must open this same address: <b>'+esc(location.host)+'</b>.';

/* weak: the lobby's refresh, which must never take the place of a join or create still waiting for the connection */
function netConnect(then,weak){
  if(net.ws&&net.ws.readyState===1&&net.ready){if(then)then();return}
  if(!(weak&&net.onReady))net.onReady=then||net.onReady;if(net.ws&&net.ws.readyState<=1)return;
  net.ready=false;const u=new URL('ws',location.href);u.protocol=location.protocol==='https:'?'wss:':'ws:';u.search='';u.hash='';
  const ws=new WebSocket(u.href);net.ws=ws;
  ws.onopen=()=>{netSend({t:'hello',token:store.get('dayrim-token'),name:net.name||store.get('dayrim-name')||''})};
  ws.onmessage=ev=>{net.bytes+=ev.data.length;let m;try{m=JSON.parse(ev.data)}catch(e){return}try{netMessage(m)}catch(e){console.error(e)}};
  ws.onclose=ev=>{if(net.ws!==ws)return;net.ready=false;netDropped(ev)};
  ws.onerror=()=>{};
}
function netSend(o){const w=net.ws;if(w&&w.readyState===1)w.send(JSON.stringify(o))}
/* Lost the connection in a room: keep trying for a while, then come back to the select screen */
function netDropped(ev){
  if(ev&&ev.code===4001){net.off=true;/* stay away until the player uses this window, or the two windows would sign each other out for ever */net.onReady=null;net.err='You opened the game in another window of this browser, which counts as the same player. For a second player on this computer, use a private window or another browser.';if(net.inRoom)netExit();else if(VS.on)vsPaint();else if(net.lobby)renderLobby();return}
  if(VS.on&&!net.inRoom){vsDropped();return}
  if(!net.inRoom){net.onReady=null;net.err=net.lobby?'Could not reach the server.':'';if(net.lobby)renderLobby();return}
  net.down=true;net.retry++;if(net.retry>6){net.err='The connection was lost.';netExit();return}
  const rejoin={code:net.code,char:G.p.char,perk:G.p.perk||''};
  setTimeout(()=>{if(!net.inRoom)return;netConnect(()=>{net.wantRoom=rejoin;netSend({t:'join',code:rejoin.code,char:rejoin.char,perk:rejoin.perk})})},Math.min(8000,700*Math.pow(1.6,net.retry)));
}
function netExit(){net.inRoom=false;const vs=VS.on;vsView(false);G.pvp=null;pvpResult();net.down=false;net.retry=0;net.wantRoom=null;net.pending=[];net.bossId=0;demoScene();setMode('title');if(vs)vsShow();else if(net.err)renderLobby()}
function netLeave(){netSend({t:'leave'});net.err='';netExit()}

function netMessage(m){
  if(m.t==='s')return netSnapshot(m);
  if(m.t==='pong'){net.rtt=Math.round(performance.now()-m.c);return}
  if(m.t==='welcome'){store.set('dayrim-token',m.token);net.token=m.token;net.name=m.name;net.ready=true;const f=net.onReady;net.onReady=null;if(f)f();return}
  if(m.t==='rooms'){net.rooms=m.rooms;if(VS.on){vsRooms();return}if(net.lobby&&!net.inRoom)paintRooms();return}
  if(m.t==='error'){
    net.err=m.msg;net.pick=m.side&&m.code?{side:m.side==='villain'?'villain':'hero',code:String(m.code)}:null;net.perkAsk=Array.isArray(m.perks)&&m.code?{code:String(m.code),has:m.perks.map(String)}:null;
    if(net.inRoom&&net.wantRoom){net.wantRoom=null;netExit();return}
    if(VS.on&&!net.inRoom){vsError(m.msg);return}if(net.lobby&&!net.inRoom)renderLobby();return}
  if(m.t==='lobby')return vsLobby(m);
  if(m.t==='joined')return netJoined(m);
  if(m.t==='stage')return netStage(m);
  if(m.t==='chat'){if(typeof m.s==='string'&&m.s)chatAdd(m.id?String(m.n||'Player').slice(0,16):'',m.s.slice(0,120),m.id===net.you,!m.id,m.to);return}
  if(m.t==='host'){net.host=m.host;if(netIsHost())addLog('You are now the room host.');if(G.mode==='clear')setMode('clear');return}
  if(m.t==='left'){if(net.inRoom){net.err='This room closed.';netExit()}return}
}
function netJoined(m){if(typeof announce==='function')announce('start',2);
  if(net.code!==m.code)chatReset();net.lobby=false;net.pick=net.perkAsk=null;net.typed='';net.you=m.you;net.host=m.host;net.code=m.code;net.err='';net.down=false;net.retry=0;net.wantRoom=null;net.seq=0;net.pending=[];net.bossId=0;
  if(!net.inRoom||!G.mp){G=baseState(false);G.mp=true;G.log=[]}
  const me=freshPlayer(m.char);me.id=m.you;me.pname=net.name;G.p=me;G.players=[me];me.x=m.x;me.y=m.y;recalc();net.inRoom=true;vsHide();VS.on=!!m.vs;net.vs=m.vs?1:0;vsView(!!m.vs);
  netStage(m);/* the arena at once: the 3D scenery is dressed for it (pcRing) */if(m.vs){if(typeof m.pv==='string')pvpRead(m.pv);if(Array.isArray(m.ar)&&m.ar.length===3&&m.ar.every(Number.isFinite))G.arena={x:m.ar[0],y:m.ar[1],r:m.ar[2]};pvpFlat()}G.cam={x:me.x,y:me.y};setMode('play');if(m.vs)return;addLog('Room '+esc(m.code)+'. Share this code so friends can join.');if(m.you===m.host)chatAdd('','Room '+m.code+'. Friends can join with this code. Pause (Esc) for an invite link.',false,true);if(m.cleared)setMode('clear');
}
function netStage(m){
  const me=G.p;G.stage=m.stage;setMapSize(STAGE_MW,STAGE_MH);G.w=stageMap(m.stage,m.seed);const bin=atob(m.map);for(let i=0;i<bin.length;i++)G.w.map[i]=bin.charCodeAt(i);
  G.killsStage=m.kills||0;G.enemies=[];G.shots=[];G.loot=[];G.fx=[];G.texts=[];G.npcs=[];G.fauna=[];G.hazards=[];G.decals=[];G.boss=null;G.banner=null;net.bossId=0;placeInStage(m.stage);
  net.ents=mkEnts();net.ents.p.set(me.id,me);G.players=[me];net.pending=[];net.hop=null;net.hopN=0;net.dash=0;net.fz=net.cl=net.climbT=0;me.fz=me.cl=me.lz=me.lv=me.pk=0;me.tx=undefined;
  G.cam=G.cam||{x:me.x,y:me.y};dirty();if(m.t==='stage'&&(G.mode==='clear'||G.mode==='talk'))setMode('play');
}

/* Apply what the server says changed */
const OWN_PREDICTED=new Set(['face','walk','moving','moveA','sprint','sprintT','jumpT','pov','lz','lv','landT','jcT','gvx','gvy','ovT','ovN','lg','rnT','rnK','ovX','ovY','ovAx','ovAy','ovP']);
/* the watchtower's ladder: your own climb runs here at once, the server's numbers are kept beside it (net.fz, net.cl) and win if they stay different */
function patch(o,d,glide,own){for(const k in d){if(k==='id')continue;if(own&&OWN_PREDICTED.has(k))continue;if(own&&(k==='fz'||k==='cl')){net[k]=d[k]||0;continue}let v=d[k];if(typeof v==='string'&&(v[0]==='{'||v[0]==='['))v=JSON.parse(v);
  if(k==='x'&&glide){o.tx=v;continue}if(k==='y'&&glide){o.ty=v;continue}o[k]=v===null?undefined:v}}
function applyList(rec,map,kind){if(!rec)return false;const [upd,rm]=rec;let changed=rm.length>0;
  for(const d of upd){let o=map.get(d.id);const fresh=!o;if(fresh){o=kind==='p'?Object.assign(freshPlayer(d.char||G.p.char),{s:{maxHp:1}}):{};o.id=d.id;map.set(d.id,o);changed=true}
    const x0=o.x,y0=o.y;patch(o,d,kind==='p'||kind==='e'||kind==='n',false);if(kind==='h'&&!fresh){/* a hunting skull: eased to where the server has it */if(d.x!==undefined)o.x=(o.x+x0)/2;if(d.y!==undefined)o.y=(o.y+y0)/2}if(fresh&&o.tx!==undefined){o.x=o.tx;o.y=o.ty}if(fresh&&kind==='l')o.t=0}
  for(const id of rm)map.delete(id);return changed}
function netSnapshot(m){
  if(!net.inRoom||!net.ents)return;const E=net.ents,me=G.p;
  if(m.p){const [upd,rm]=m.p,others=[];
    for(const d of upd){if(d.id===me.id){const was=me.s&&me.s.maxHp;patch(me,d,true,true);if(d.lvl!==undefined||d.gold!==undefined||d.potions!==undefined||d.sp!==undefined||d.weapon!==undefined||was!==me.s.maxHp)dirty();if(G.mode==='menu'&&menuTab==='weapons'&&(d.gold!==undefined||d.weapon!==undefined||d.weapons!==undefined||d.weaponUpgrades!==undefined||d.nearSafe!==undefined))refreshProgressMenu();if(G.mode==='menu'&&menuTab==='achievements'&&(d.achievements!==undefined||d.kills!==undefined||d.bestCombo!==undefined||d.lvl!==undefined||d.beaten!==undefined||d.swarmBest!==undefined||d.weaponUpgrades!==undefined))refreshProgressMenu();if(G.mode==='menu'&&menuTab==='skills'&&(d.sp!==undefined||d.skills!==undefined||d.boonPending!==undefined||d.runBoons!==undefined))refreshProgressMenu()}else others.push(d)}
    if(applyList([others,rm],E.p,'p')){const before=G.players.length;G.players=[...E.p.values()];if(before!==G.players.length&&before>0)net.scaleNotice=performance.now()+4000}}
  if(applyList(m.e,E.e,'e'))G.enemies=[...E.e.values()];
  if(applyList(m.n,E.n,'n'))G.npcs=[...E.n.values()];
  if(applyList(m.an,E.an,'n'))G.fauna=[...E.an.values()];
  if(applyList(m.h,E.h,'h'))G.shots=[...E.h.values()];
  if(applyList(m.z,E.z,'z'))G.hazards=[...E.z.values()];
  if(applyList(m.l,E.l,'l'))G.loot=[...E.l.values()];
  if(applyList(m.pr,E.pr,'pr'))G.props=[...E.pr.values()];
  const g=m.g;if(g){if(g.cn!==undefined)G.count=g.cn;if(g.hour!==undefined)G.hour=g.hour;if(g.fd)fenceRead(g.fd);if(g.pc!==undefined||g.lx!==undefined)pcRead(g.pc,g.lx);if(g.bs!==undefined&&G.bk)G.bk.shut=g.bs?1:0;if(g.wx!==undefined)G.wx=wxRead(g.wx);if(g.kills!==undefined)G.killsStage=g.kills;if(g.hope!==undefined)G.hope=g.hope;if(g.hopeSpent!==undefined)G.hopeSpent=g.hopeSpent;if(g.ar!==undefined){try{G.arena=g.ar?JSON.parse(g.ar):null}catch(e){}}if(g.obj!==undefined){try{const o=JSON.parse(g.obj);G.obj={i:o.i,done:!!o.d,steps:[],cur:{have:o.h,need:o.n,label:o.l},tg:o.tg||[],holdNeed:o.hn||0}}catch(e){}}if(g.sd!==undefined){try{G.side=JSON.parse(g.sd).map(a=>({id:a[0],st:a[1],have:a[2],need:a[3],tg:a[4],kind:(sideDef(a[0])||{}).kind}))}catch(e){}}if(g.maxHope!==undefined)G.hopeMax=g.maxHope;if(g.gate!==undefined)G.gate.open=!!g.gate;if(g.td!==undefined)G.tide=g.td;if(g.sw!==undefined){try{const o=g.sw?JSON.parse(g.sw):null;G.swarm=o?{wave:o.w,left:o.l,breakT:o.b,over:!!o.o}:null}catch(e){}}if(g.time!==undefined&&Math.abs(G.t-g.time)>4)G.t=g.time;if(g.ch!==undefined){if(!G.chain)G.chain={n:0,t:0,tier:null};G.chain.n=g.ch}if(g.ct!==undefined){if(!G.chain)G.chain={n:0,t:0,tier:null};G.chain.t=g.ct}if(g.lk!==undefined){try{const L=g.lk?JSON.parse(g.lk):null;G.link=L?{n:L.n,t:L.t,dmg:(linkTier(L.n)||[0,0])[1],name:'',ids:L.in?[G.p.id]:[]}:null}catch(e){}}
    if(g.ban!==undefined){if(g.ban){const b=JSON.parse(g.ban);G.banner={a:b.a,b:b.b,t:b.t}}else G.banner=null}
    if(g.boss!==undefined)net.bossId=g.boss;if(g.bd!==undefined)G.bossDown=g.bd}
  G.boss=net.bossId?E.e.get(net.bossId)||null:null;
  if(g&&g.pv!==undefined){pvpRead(g.pv);G.enemies=G.pvp?pvpFoes(me):[]}
  if(m.v)for(const v of m.v)netEvent(v);
  // Your own position: trust the server, add back the moves it has not seen yet, and ease toward that
  if(me.rideWith&&me.tx!==undefined){net.pending=[];me.x=me.tx;me.y=me.ty}
  else if(me.tx!==undefined){const a=m.a;while(net.pending.length&&net.pending[0].s<=a)net.pending.shift();let x=me.tx,y=me.ty;for(const q of net.pending){x+=q.dx;y+=q.dy}const ex=x-me.x,ey=y-me.y,err=Math.hypot(ex,ey);if(err>110){net.hop=null;me.x=x;me.y=y;me.fz=net.fz||0;me.cl=net.cl||0;net.climbT=0;G.cam.x=x;G.cam.y=y;net.down=false}else if(!net.hop){me.x+=ex*.22;me.y+=ey*.22}}
}
function netEvent(v){switch(v[0]){
  case's':sfxFrom(v[1],v[2]?G.players.find(q=>q.id===v[2]):null);break;case'c':armNet(v);break;case'v':voice(v[1]);break;case'u':{const q=G.players.find(o=>o.id===v[1]);if(q)ultSay(q,v[2]);break}case't':tone(v[1],v[2],v[3],v[4],v[5],v[6]);break;case'o':noiseHit(v[1],v[2]);break;case'g':stinger(v[1]);break;case'k':(v[2]===2?gunKick:v[2]?quake:shake)(v[1]);break;
  case'l':addLog(v[1]);break;case'x':text(v[1],v[2],v[3],v[4],!!v[5],v[6]||0);break;case'b':burst(v[1],v[2],v[3],v[4],v[5]);break;case'w':glowP(v[1],v[2],v[3],v[4],v[5],v[6],v[7]);break;
  case'e':bleed(v[1],v[2],v[3],v[4],v[5]);break;case'd':addDecal(v[1],v[2],v[3],!!v[4],v[5]||undefined);break;case'f':G.fx.push(v[1]);break;
  case'achievement':showAchievement(v[1]);break;case'clear':if(G.mode==='play'||G.mode==='talk'||G.mode==='menu'||G.mode==='pause')setMode('clear');break;case'clearDone':if(G.mode==='clear')setMode('play');break}}

/* Runs every frame in a room, in place of update() */
function netUpdate(dt){
  const me=G.p,k=Math.min(1,dt*14);G.t+=dt;net.pingT-=dt;if(net.pingT<=0){net.pingT=2;netSend({t:'ping',c:performance.now()})}
  const glide=o=>{if(o.tx===undefined)return;const ex=o.tx-o.x,ey=o.ty-o.y;if(Math.abs(ex)+Math.abs(ey)>260){o.x=o.tx;o.y=o.ty}else{o.x+=ex*k;o.y+=ey*k}};
  /* a passenger sits behind the driver as drawn on this screen, every frame, so the view follows the truck smoothly */
  if(me.rideWith){const f=G.players.find(q=>(q.id||1)===me.rideWith);if(f&&f!==me){const o=seatPos(f);me.x=o.x;me.y=o.y;me.moving=false}}
  if(G.pvp)G.enemies=pvpFoes(me);G.enemies.forEach(glide);G.npcs.forEach(glide);(G.fauna||[]).forEach(glide);G.players.forEach(q=>{if(q!==me)glide(q)});
  for(const q of G.players)if(q.pet&&q.rise<=0){const o=G.players.find(o=>(o.id||1)===q.owner);if(o&&o.rw>0)rideSeat(o,q)}/* a ridden wolf is where its rider is drawn */
  for(const s of G.shots){if(s.missile||s.voidOrb){const t=G.players.find(q=>(q.id||1)===s.target&&!(q.deadT>0||q.respawnT>0));if(t){const cur=Math.atan2(s.vy,s.vx),want=Math.atan2(t.y-22-s.y,t.x-s.x),da=((want-cur+Math.PI)%TAU+TAU)%TAU-Math.PI,turn=s.voidOrb?WEAVER.orbTurn:CYBER.missileTurn,sp=s.voidOrb?WEAVER.orbSpeed:CYBER.missileSpeed,a=cur+clamp(da,-turn*dt,turn*dt);s.vx=Math.cos(a)*sp;s.vy=Math.sin(a)*sp;s.a=a}}s.x+=s.vx*dt;s.y+=s.vy*dt;if(s.zd)s.trav=(s.trav||0)+Math.hypot(s.vx,s.vy)*dt;trail(s,dt)}
  for(const h of G.hazards)h.t-=dt;for(const l of G.loot)l.t+=dt;
  if(G.banner){G.banner.t-=dt;if(G.banner.t<=0)G.banner=null}
  if(me.ult)me.ult.t+=dt;
  // Your character answers at once. The server corrects it if it disagrees.
  const hold=counting(),playing=G.mode==='play'&&!hold&&!(me.deadT>0||me.respawnT>0),v=G.mode==='play'&&!hold&&!(me.respawnT>0)?moveVec():{x:0,y:0},guard=playing&&!me.cl&&(mouse.right||touchHold.guard);
  if(touchAuto()){const n=nearestEnemy();if(n)me.face=Math.atan2(n.y-me.y,n.x-me.x);else if(v.x||v.y)me.face=Math.atan2(v.y,v.x)}else if(playing)me.face=Math.atan2(mouse.y-(me.y-aimLift(me)),mouse.x-me.x);
  const bx=me.x,by=me.y;if(me.deadT>0||me.respawnT>0)net.dash=0;watchFix(me,true);if(G.mode==='play')jumpStep(me,dt,false);
  {const off=Math.abs((net.fz||0)-(me.fz||0)),un=off>90||!me.cl!==!net.cl||!me.cl&&off>1;net.climbT=un?(net.climbT||0)+dt:0;if(net.climbT>.8){me.fz=net.fz||0;me.cl=net.cl||0;me.clT=1;me.lz=me.lv=me.pk=0;net.climbT=0}}
  if(me.webT>0||me.rideWith)net.dash=0;if(me.deadT>0||me.respawnT>0||me.rideWith)me.jumpT=0;if(!(v.x||v.y))me.jumpP=0;
  {const n=me.px&&me.px.LaneSpring||0;if(n&&n!==net.hopN&&me.jp&&!me.cl){net.hop={J:me.jp.slice(),t:0,o:[me.x-me.jp[0],me.y-me.jp[1]]};net.pending=[]}net.hopN=n;if(me.cl||me.deadT>0||me.respawnT>0)net.hop=null}const hopping=!!net.hop;
  if(me.cl){net.dash=me.jumpT=0;climbStep(me,dt,v)}
  /* the Lane Spring: the same jump as the server's, begun when this screen hears of it and flown to its end here, a moment behind the server, so nothing jerks. o: how far off its first place was */
  else if(net.hop){const h=net.hop,u=Math.min(1,(h.t+=dt)/PERKS.list.LaneSpring.t),a=springAt(h.J,u),k=(1-u)*(1-u);me.x=a.x+h.o[0]*k;me.y=a.y+h.o[1]*k;net.dash=0;if(u>=1)net.hop=null}
  else if(!(me.deadT>0)&&net.dash>0){const ds=dashSpeed(net.dash)*Math.min(dt,net.dash);net.dash-=dt;move(me,net.dx*ds,net.dy*ds)}
  else if(me.jumpT>0&&!me.rideWith&&!(me.deadT>0||me.respawnT>0))walkStep(me,0,0,dt);
  else if(!me.rideWith&&!me.sit&&(v.x||v.y)){me.sprint=canSprint(me,v);me.sprintT=me.sprint?(me.sprintT||0)+dt:0;const sp=me.deadT>0?me.s.speed*.25:paceOf(me,guard,archKey(me.char)==='scout'&&me.reviveTarget);if(me.deadT>0)move(me,v.x*sp*dt,v.y*sp*dt);else walkStep(me,v.x*sp*dt,v.y*sp*dt,dt);me.walk+=dt*11*STAMINA.walk*(me.sprint?SPRINT.stride*(1+.12*(runTier(me)-1)):1);me.moveA=Math.atan2(v.y,v.x)}
  if(!me.cl)me.moving=!!(v.x||v.y)&&!me.sit&&!hopping&&!perkOn(me,'FrostGlobe');if(!me.moving){me.sprint=false;me.sprintT=0}
  // solid bodies: part your own player from what this screen shows, as the server does (bodyStep in game.js)
  if(playing&&!hopping&&bodyFree(me)){for(const e of G.enemies)if(bodySolid(e))bodyPart(me,e,0);for(const c of G.npcs)if(!c.dead)bodyPart(me,c,0);for(const o of G.props||[])if(o.kind==='sq_giver'&&!o.done)bodyPart(me,o,0);for(const q of G.players)if(q!==me&&bodyFree(q))bodyPart(me,q,0)}
  if(!hopping&&(me.x!==bx||me.y!==by))net.pending.push({s:net.seq+1,dx:me.x-bx,dy:me.y-by});if(net.pending.length>240)net.pending.shift();
  /* your flashlight, for the others to see: told again until the server has it, so it is right after joining, too */net.torT=(net.torT||0)-dt;if(net.torT<=0&&!!me.tor!==torchOn){net.torT=.5;netSend({t:'a',n:'light',v:torchOn})}
  net.reviveT-=dt;if(net.reviveT<=0&&G.mode==='play'&&(keys.has('KeyF')||touchHold.revive)){net.reviveT=.2;netSend({t:'a',n:'revive',v:true})}net.sendT+=dt;net.idleT+=dt;if(net.sendT>=1/30){net.sendT=0;netSendInput(false,v,playing)}
  tickFx(dt);
}
function netSendInput(force,v,playing){
  const me=G.p;if(playing===undefined)playing=G.mode==='play'&&!counting()&&!(me.deadT>0||me.respawnT>0);v=v||(G.mode==='play'&&!counting()&&!(me.respawnT>0)?moveVec():{x:0,y:0});const aim=touchAuto()?(me.abil?abilAim(me):{x:me.x+Math.cos(me.face)*120,y:me.y-22+Math.sin(me.face)*120}):mouse;
  const l=playing&&!!(mouse.left||mouse.tap||touchHold.slash),r=playing&&!!(mouse.right||touchHold.guard);
  const body={x:+v.x.toFixed(3),y:+v.y.toFixed(3),ax:Math.round(aim.x||0),ay:Math.round(aim.y||0),l,r,sp:playing&&sprintKey,pv:!!me.pov,la:me.pov&&me.la>0?me.la:0},str=JSON.stringify(body),same=str===net.last;
  if(same&&!force&&!(v.x||v.y)&&net.dash<=0&&net.idleT<.25)return;
  net.idleT=0;net.last=str;mouse.tap=false;net.seq++;netSend(Object.assign({t:'i',s:net.seq},body));
}
function netAct(n,v){
  if(!net.inRoom)return;netSendInput(true);
  if(n==='dash'){const me=G.p;if(me.cd.dash<=0&&!me.cl&&!(me.deadT>0)&&net.dash<=0){const q=moveVec(),a=(q.x||q.y)?Math.atan2(q.y,q.x):me.face;net.dash=DASH.t;net.dx=Math.cos(a);net.dy=Math.sin(a);sfx('dash')}}
  if(n==='jump')doJump();if(n==='climb')doClimb(true);// felt at once; the server runs the same rule
  netSend({t:'a',n,v});
  if(G.mode==='menu')setTimeout(()=>{if(net.inRoom&&G.mode==='menu')renderMenu()},160);
}

/* Screens */
/* Copy the invite link; where the browser won't allow it (a plain http address), show the link ready to copy by hand */
function netCopy(b){const link=netLink(),hand=()=>{const i=document.createElement('input');i.readOnly=true;i.value=link;i.setAttribute('aria-label','Invite link');i.style.cssText='font:inherit;padding:8px;width:min(100%,320px)';b.replaceWith(i);i.focus();i.select()};
  if(!navigator.clipboard||!navigator.clipboard.writeText)return hand();navigator.clipboard.writeText(link).then(()=>{b.textContent='Link copied'},hand)}
/* A room of the other side: choose somebody from that side here and go straight in */
function netPickHtml(){const k=net.pick;if(!k)return'';return'<div class="mrow" id="pk" style="display:block"><strong>Room '+esc(k.code)+' plays as '+(k.side==='hero'?'heroes':'villains')+'. Choose who to join as</strong><div style="display:flex;flex-wrap:wrap;gap:6px;margin-top:8px">'+Object.keys(ROSTER[k.side]).map(n=>'<button type="button" class="buy" data-pick="'+esc(n)+'">'+esc(label(n))+'</button>').join('')+'</div></div>'}
function netOverlay(m,c){
  if(m==='pause'&&G.pvp){gameCard(c,'pause',{kicker:esc(VERSUS.modes[G.pvp.m].n)+' · Stage '+G.stage,title:'The fight goes on',line:pvpAim(G.pvp.m,G.pvp.goal)+'. If you leave, an AI player takes your place.',buttons:'<button class="go" id="go" type="button">Back to the fight</button><button class="ghost" id="vsset" type="button">Settings and controls</button><button class="ghost" id="leave" type="button">Leave the match</button>'});c.querySelector('.btnrow').insertAdjacentHTML('beforebegin',pvpTableHtml());$('go').onclick=()=>setMode('play');$('vsset').onclick=()=>{menuTab='settings';setMode('menu')};$('leave').onclick=vsLeave;return true}
  if(m==='pause'){gameCard(c,'pause',{kicker:'Party room',title:'Room '+esc(net.code),line:'The game keeps running while this is open. Give friends this code so they can join. Returning to the menu leaves the room. '+netWhere(),chips:[['Players',G.players.length],['Stage',G.stage]],buttons:'<button class="go" id="go" type="button">Back to the game</button>'+(netLocal()?'':'<button class="ghost" id="invite" type="button">Copy invite link</button>')+'<button class="ghost" id="leave" type="button">Return to menu</button>'});$('go').onclick=()=>setMode('play');$('leave').onclick=netLeave;const iv=$('invite');if(iv)iv.onclick=()=>netCopy(iv);return true}
  if(m==='clear'){const n=G.stage,last=n>=10,host=netIsHost(),next=last?'':' Next is stage '+(n+1)+': '+esc(STAGES[n].n)+'.';
    gameCard(c,'win',{kicker:last?'Legend of Dayrim':'Party victory',title:last?'All 10 stages clear':'Stage '+n+' cleared',line:'Your party defeated the boss.'+next+(host||last?'':' The room host chooses when to move on.'),chips:[['Skill points','+2'],['Party',G.players.length]],buttons:(host&&!last?'<button class="go" id="go" type="button">Go to stage '+(n+1)+'</button><button class="ghost" id="stay" type="button">Keep training here</button>':'<button class="go" id="stay" type="button">Keep fighting</button>')});
    c.querySelector('.btnrow').insertAdjacentHTML('beforeend','<button class="ghost" id="tomenu" type="button">Return to main menu</button>');$('tomenu').onclick=netLeave;const g=$('go');if(g)g.onclick=()=>{netAct('next');setMode('play')};$('stay').onclick=()=>{if(host)netAct('stay');setMode('play')};return true}
  return false;
}
let lobbyPoll=null;
function renderLobby(swarm){$('card').classList.remove('cs');if(swarm!==undefined)net.swarmPick=!!swarm;
  net.lobby=true;const c=$('card');$('ov').hidden=false;
  const side=factionOf(chosen),nm=net.name||store.get('dayrim-name')||'';
  c.innerHTML='<div class="sel-top"><h2>Play online</h2></div><div class="mlist"><p class="mhead">Up to 4 players fight together. You play as <b>the '+esc(label(chosen))+'</b> ('+(side==='hero'?'hero':'villain')+'). Everyone in a room plays on the same side. '+netWhere()+'</p>'+
   (net.err?'<p class="mhead" role="alert" style="color:#ff8f80">'+esc(net.err)+'</p>':'')+netPickHtml()+(net.perkAsk?pkRefused(net.perkAsk):'')+
   '<div class="mrow"><div><strong><label for="nm">Your name</label></strong></div><input id="nm" maxlength="16" autocomplete="nickname" value="'+esc(nm)+'" style="font:inherit;padding:8px;min-width:0;width:170px"></div>'+
   '<div class="mrow"><div><strong>New room</strong><span>Stages: the story stages with your party. <label><input type="checkbox" id="prv"> Private: only people with the code can join</label></span></div><button type="button" class="buy" id="mk">Create room</button></div>'+
   '<div class="mrow"'+(net.swarmPick?' style="outline:2px solid #e8b04a;outline-offset:2px"':'')+'><div><strong>New Swarm room</strong><span>The Swarm online: endless waves together on stage <select id="sws" aria-label="Swarm stage">'+[1,2,3,4,5,6,7,8,9,10].map(n=>'<option>'+n+'</option>').join('')+'</select> (up to your furthest stage). Nothing carries over to your saved game.</span></div><button type="button" class="buy" id="mks">Create Swarm room</button></div>'+
   '<div class="mrow"><div><strong><label for="cd">Join with a code</label></strong></div><input id="cd" value="'+esc(net.typed)+'" maxlength="5" autocapitalize="characters" autocomplete="off" style="font:inherit;padding:8px;width:90px;text-transform:uppercase"><button type="button" class="buy" id="jn">Join</button></div>'+
   '<div id="rl"></div></div><div class="btnrow"><button class="ghost" id="bk" type="button">Back to characters</button></div>';
  const setName=()=>{net.name=$('nm').value.slice(0,16);store.set('dayrim-name',net.name)};
  const go=msg=>{setName();net.off=false;net.err='';net.pick=net.perkAsk=null;netConnect(()=>{netSend({t:'name',name:net.name});netSend(msg)})};
  $('mk').onclick=()=>go({t:'create',char:chosen,perk:pkSaved(),private:$('prv').checked,mode:'story'});
  $('mks').onclick=()=>go({t:'create',char:chosen,perk:pkSaved(),private:$('prv').checked,mode:'swarm',stage:+$('sws').value||1});
  const join=(code,perk)=>{if(code)go({t:'join',code,char:chosen,perk:perk===undefined?pkSaved():perk})};c.querySelectorAll('.pk-ref [data-perk]').forEach(b=>b.onclick=()=>{const id=b.dataset.perk;if(b.getAttribute('aria-disabled')){sfx('hover');return}if(id)store.set('dayrim-perk',id);join(net.perkAsk.code,id)});$('cd').oninput=()=>{net.typed=$('cd').value};$('jn').onclick=()=>join($('cd').value.trim());$('cd').onkeydown=ev=>{if(ev.key==='Enter'){ev.preventDefault();join($('cd').value.trim())}};
  c.querySelectorAll('[data-pick]').forEach(b=>b.onclick=()=>{const code=net.pick.code,n=b.dataset.pick;chosen=n;selTab=factionOf(n);store.set('dayrim-char',n);G.p.char=n;recalc();join(code)});{const pk=$('pk');if(pk)pk.scrollIntoView({block:'nearest'})}
  $('bk').onclick=()=>{net.lobby=false;net.err='';net.pick=net.perkAsk=null;clearInterval(lobbyPoll);renderSelect()};
  paintRooms();clearInterval(lobbyPoll);const poll=()=>{if(!net.lobby){clearInterval(lobbyPoll);return}if(!net.off)netConnect(()=>netSend({t:'rooms'}),true)};poll();lobbyPoll=setInterval(poll,3000);
}
function paintRooms(){const el=$('rl');if(!el)return;
  el.innerHTML=net.rooms.some(r=>!r.vs)?'<p class="mhead">Open rooms</p>'+net.rooms.filter(r=>!r.vs).map(r=>'<div class="mrow"><div><strong>'+esc(r.host)+'</strong><span>'+(r.side==='hero'?'Heroes':'Villains')+' · '+(r.mode==='swarm'?'The Swarm, stage '+r.stage+', wave '+(r.wave||0):'Stage '+r.stage)+' · Difficulty ×'+PARTY_SCALE[Math.max(0,Math.min(3,r.count-1))].difficulty+'</span></div><em>'+r.count+'/'+r.max+'</em><button type="button" class="buy" data-room="'+esc(r.code)+'" data-side="'+(r.side==='hero'?'hero':'villain')+'">'+(r.side!==factionOf(chosen)?'Join as a '+(r.side==='hero'?'hero':'villain'):'Join')+'</button></div>').join(''):'<p class="mhead">No open rooms right now. Create one.</p>';
  el.querySelectorAll('[data-room]').forEach(b=>b.onclick=()=>{const nm=$('nm');net.name=nm?nm.value.slice(0,16):net.name;store.set('dayrim-name',net.name);net.err='';if(b.dataset.side!==factionOf(chosen)){net.pick={side:b.dataset.side,code:b.dataset.room};renderLobby();return}net.pick=net.perkAsk=null;net.off=false;netConnect(()=>{netSend({t:'name',name:net.name});netSend({t:'join',code:b.dataset.room,char:chosen,perk:pkSaved()})})})}
/* Party list, room code and the respawn message, drawn over the game */
function netHud(small,portrait=false,landscape=false){
  const me=G.p,x=12;let y=(landscape?108:portrait?(G.boss?182:132):touchMode?(H<500?220:195):(small?116:70))+PARTY_H+QLIST_H+CHAT_H;ctx.textAlign='left';
  if(portrait){mobilePanel(6,y-14,148,23);ctx.font='600 12px "Barlow","Helvetica Neue",Arial,sans-serif';ctx.fillStyle='#f0c23c';ctx.fillText('Hope '+(G.hope??0)+'/'+(G.hopeMax??0)+' · Difficulty ×'+partyScale().difficulty,x,y,136);y+=18}else{
  ctx.fillStyle='rgba(5,10,20,.62)';ctx.fillRect(6,y-14,small?180:225,52);
  ctx.font='500 11px "Barlow","Helvetica Neue",Arial,sans-serif';ctx.fillStyle='#f0c23c';ctx.fillText('Room '+net.code+' · Hope '+(G.hope??0)+'/'+(G.hopeMax??0),x,y);y+=15;{const chg=net.scaleNotice>performance.now();ctx.fillStyle=chg?'#8fe6ff':'#f0c23c';ctx.fillText((chg?'Difficulty changed ×':'Difficulty ×')+partyScale().difficulty+' · Spent '+(G.hopeSpent||0),x,y,small?168:210)}y+=15;ctx.fillStyle='#f0c23c';ctx.fillText('Retry: '+(G.gate&&G.gate.open?'boss gate':'objective checkpoint'),x,y,small?168:210);y+=16;}

  const selected=G.players.find(q=>q.id===me.reviveTarget&&q.deadT>0);if(selected){ctx.font='600 11px "Barlow","Helvetica Neue",Arial,sans-serif';ctx.fillStyle='#8fe6ff';ctx.fillText('Reviving '+(selected.pname||label(selected.char))+' · '+Math.round(me.reviveProgress*100)+'%',x,y,portrait?136:W-24);y+=16}else if(G.players.some(q=>q!==me&&q.deadT>0)){ctx.font='600 11px "Barlow","Helvetica Neue",Arial,sans-serif';ctx.fillStyle='#d8e9ff';ctx.fillText((touchMode?'Hold revive':'Hold F')+' near an ally ('+(archKey(me.char)==='medic'?120:60)+')',x,y,portrait?136:W-24);y+=16}
  const big=(a,b)=>{const y=portrait&&!landscape?Math.max(portraitBounds().top+20,Math.min(H*.45,portraitBounds().bottom-30)):H*.45;ctx.textAlign='center';ctx.lineWidth=5;ctx.strokeStyle='rgba(5,10,20,.9)';ctx.font='700 '+(small?26:42)+'px "Barlow","Helvetica Neue",Arial,sans-serif';ctx.strokeText(a,W/2,y,portrait?W-24:W);ctx.fillStyle='#ff8f80';ctx.fillText(a,W/2,y,portrait?W-24:W);ctx.font='600 15px "Barlow","Helvetica Neue",Arial,sans-serif';ctx.lineWidth=3;ctx.strokeText(b,W/2,y+26,portrait?W-24:W);ctx.fillStyle='#f2ecd8';ctx.fillText(b,W/2,y+26,portrait?W-24:W)};
  if(net.down)big('Reconnecting','Trying to get back to room '+net.code);
  else if(me.respawnT>0)big('You bled out','Waking at the safehouse in '+Math.ceil(me.respawnT));else if(me.deadT>0)big('You are down',me.windDown?'Second Wind in '+Math.ceil(me.deadT):'Crawl to an ally · Bleeding out in '+Math.ceil(me.deadT));
}
