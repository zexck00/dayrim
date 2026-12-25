/* ---------- The picture of a versus match (rules: versus.js, lobby: vslobby.js) ----------
   The edge of the arena, the bases and the flags, who is with you (blue) and against you (red), the score, and the result. It only reads G.pvp. */
const ARENA={mine:'95,178,255',theirs:'255,106,90',edge:'255,214,120',hexM:0x5fb2ff,hexT:0xff6a5a,see:620,near:170,step:44};
const pvpMine=side=>!!G.p&&side===G.p.tm,pvpRgb=side=>pvpMine(side)?ARENA.mine:ARENA.theirs;
/* somebody you fight, and whether they are out of sight in a thicket. Whoever strikes or carries a flag shows */
const pvpRival=q=>!!G.pvp&&!!G.p&&q!==G.p&&q.tm!==undefined&&q.tm!==G.p.tm;
const pvpHid=q=>pvpRival(q)&&!q.flag&&!(q.atkT>0)&&!(q.hitT>0)&&concealed(pvpFoe(q),G.p);
/* on the ground: the edge, and the bases (in a deathmatch, where each side starts) */
function arenaGround(){const V=G.pvp,A=G.arena;if(!V||!A)return;const pu=reduced?.5:.5+.5*Math.sin(G.t*2.4);ctx.save();ctx.strokeStyle='rgba('+ARENA.edge+',.16)';ctx.lineWidth=16;ctx.beginPath();ctx.arc(A.x,A.y,A.r-4,0,TAU);ctx.stroke();ctx.strokeStyle='rgba('+ARENA.edge+','+(.65+.25*pu).toFixed(2)+')';ctx.lineWidth=3;ctx.beginPath();ctx.arc(A.x,A.y,A.r-2,0,TAU);ctx.stroke();
  if(V.m!=='ffa')V.bases.forEach((b,i)=>{const c=pvpRgb(i+1),r=V.m==='ctf'?VERSUS.flag.base:46;ctx.fillStyle='rgba('+c+','+(V.m==='ctf'?.2:.1)+')';ctx.beginPath();ctx.arc(b.x,b.y,r,0,TAU);ctx.fill();ctx.strokeStyle='rgba('+c+',.85)';ctx.lineWidth=3;ctx.stroke();if(V.m==='ctf'){ctx.setLineDash([10,9]);ctx.lineDashOffset=reduced?0:-G.t*14;ctx.strokeStyle='rgba('+c+',.6)';ctx.lineWidth=2;ctx.beginPath();ctx.arc(b.x,b.y,r-12,0,TAU);ctx.stroke()}});ctx.restore()}
/* standing up: a wall of light where you come near the edge, and the flags */
function arenaUp(VX){const V=G.pvp,A=G.arena,p=G.p;if(!V||!A||!p)return;
  if(VX){const gap=A.r-Math.hypot(p.x-A.x,p.y-A.y),close=clamp(1-gap/ARENA.near,0,1),n=Math.round(TAU*A.r/ARENA.step);for(let i=0;i<n;i++){const a=i*TAU/n,x=A.x+Math.cos(a)*A.r,y=A.y+Math.sin(a)*A.r,d=Math.hypot(x-p.x,y-p.y);if(d>ARENA.see)continue;const k=1-d/ARENA.see,s=(i%2?1.6:2.6)*(.6+.5*k);vxRaw(x,y,4,s*1.6,0xffd678,1);
        const up=close>0&&d<230?Math.round(1+7*close*(1-d/230)):i%2?0:1;for(let j=0;j<up;j++){const u=reduced?j/up:(j/up+G.t*.22+i*.13)%1;vxRaw(x,y,8+u*(26+62*close),s*(1-u*.7),j%3?0xffd678:0xfff2c8,1)}}}
  V.f.forEach((f,i)=>{const side=i+1,q=f.by?G.players.find(v=>v.id===f.by):null;if(q&&(q.respawnT>0||q.deadT>0))return;const mine=pvpMine(side),hex=mine?ARENA.hexM:ARENA.hexT,own=q===p,x=q?q.x-Math.cos(q.face||0)*13:f.x,y=q?q.y-Math.sin(q.face||0)*13:f.y,z=q?(q.fz||0)+12:0;
    if(VX){if(!(own&&fpWant()))W3.heroes.push(vxPropEntry({x,y},'warflag',{key:'prop:warflag'+(mine?1:0),cols:{cloth:hex,cloth2:mine?0x2f74c8:0xb8322a},size:q?.95:1.5,z,face:q?(q.face||0)+Math.PI/2:-Math.PI/4}));
      if(!q){for(let j=0;j<9;j++){const u=reduced?j/9:(j/9+G.t*.18)%1;vxRaw(x,y,64+u*110,2.4*(1-u)+.4,hex,1)}vxLabel({x,y},mine?f.home?'Your flag':'Your flag: touch it':f.home?'Their flag':'Their flag: take it',92,mine?'#a9d4ff':'#ffb3a8')}}
    else{const c='rgb('+pvpRgb(side)+')',Y=y-(q?16:0),w=reduced?0:Math.sin(G.t*5)*3;ctx.save();ctx.strokeStyle='#3a2a1c';ctx.lineWidth=4;ctx.beginPath();ctx.moveTo(x,Y);ctx.lineTo(x,Y-62);ctx.stroke();ctx.fillStyle=c;ctx.beginPath();ctx.moveTo(x+1,Y-62);ctx.lineTo(x+32,Y-56+w);ctx.lineTo(x+24,Y-48);ctx.lineTo(x+32,Y-38+w);ctx.lineTo(x+1,Y-36);ctx.closePath();ctx.fill();ctx.restore()}})}
/* where to go: with a flag to your base, else to your own flag when it is away and to theirs; without flags the nearest opponent, when nobody is near */
function pvpAims(){const V=G.pvp,p=G.p;if(V.st!=='play'||p.respawnT>0)return[];if(V.m==='ctf'){const i=p.tm-1,mine=V.f[i],theirs=V.f[1-i],L=[],put=(f,label)=>{const o=pvpFlagAt(f);if(o)L.push({x:o.x,y:o.y,label})};if(!mine||!theirs)return[];if(p.flag){L.push({x:V.bases[i].x,y:V.bases[i].y,label:'Your base'});if(!mine.home)put(mine,'Your flag');return L}if(!mine.home)put(mine,'Your flag');if(!theirs.by)put(theirs,'Their flag');return L}
  const e=huntFor();return e?[{x:e.x,y:e.y,label:'Nearest opponent',hunt:1}]:[]}
/* what the match is about now, in a line */
const pvpLine=()=>{const V=G.pvp,p=G.p;if(V.m!=='ctf')return pvpAim(V.m,V.goal);const i=p.tm-1,mine=V.f[i],theirs=V.f[1-i];return p.flag?mine&&mine.home?'Bring the flag to your base':'Get your own flag back first':mine&&mine.by?'They have your flag: stop them':mine&&!mine.home?'Your flag lies out there: touch it':theirs&&theirs.by?'Guard your flag carrier':'Take their flag'};
const pvpClock=t=>{t=Math.max(0,Math.ceil(t));return Math.floor(t/60)+':'+String(t%60).padStart(2,'0')};
/* everybody, the best first */
const pvpTable=()=>G.players.filter(q=>!q.summon).sort((a,b)=>G.pvp.m==='ctf'?(b.caps||0)-(a.caps||0)||(b.kos||0)-(a.kos||0):(b.kos||0)-(a.kos||0)||(a.falls||0)-(b.falls||0));
const pvpWho=q=>q.pname||label(q.char);
/* the score with a mouse: your side left, the clock in the middle, theirs right; in a Free for All your place and the leader */
function pvScore(cx,y,q){const V=G.pvp,p=G.p,low=V.st==='play'&&V.t<=30,ck=V.st==='count'?'Ready':V.st==='over'?'Over':pvpClock(V.t);pvShade(cx-250*q,cx+250*q,y-4*q,34*q,.62,true);pvT(ck,cx,y+17*q,38*q,low?'#ff8f80':'#f3f5f8',{a:'center'});if(V.extra)pvT('Extra time',cx,y+28*q,19*q,'#ffd45a',{a:'center'});
  if(V.m!=='ffa'){const a=p.tm||1,b=3-a,cA='rgb('+ARENA.mine+')',cB='rgb('+ARENA.theirs+')';pvT(String(V.sc[a-1]),cx-46*q,y+21*q,56*q,cA,{a:'right'});pvT(String(V.sc[b-1]),cx+46*q,y+21*q,56*q,cB);pvT(pvpName(a),cx-84*q,y+13*q,22*q,'#dbeaff',{a:'right'});pvT(pvpName(b),cx+84*q,y+13*q,22*q,'#ffd9d3');pvT('to '+V.goal,cx-84*q,y+23*q,18*q,'#b9bfca',{a:'right',w:600});pvT('to '+V.goal,cx+84*q,y+23*q,18*q,'#b9bfca',{w:600})}
  else{const L=pvpTable(),i=L.indexOf(p)+1,o=L.find(v=>v!==p);pvT('You '+(p.kos||0),cx-40*q,y+15*q,30*q,'rgb('+ARENA.mine+')',{a:'right'});pvT(pvpPlace(i)+' of '+L.length,cx-40*q,y+26*q,18*q,'#b9bfca',{a:'right',w:600});if(o){pvT((i===1?'Next ':'Best ')+(o.kos||0),cx+40*q,y+15*q,30*q,'rgb('+ARENA.theirs+')');pvT(pvpWho(o)+' · to '+V.goal,cx+40*q,y+26*q,18*q,'#b9bfca',{w:600})}}
  if(V.st==='play'&&!G.banner&&V.m==='ctf')pvT(pvpLine(),cx,y+(V.extra?41:33)*q,21*q,'#e6eaf0',{a:'center',w:600})}
const pvpPlace=i=>i+(['th','st','nd','rd'][i%100>10&&i%100<14?0:i%10]||'th');
/* the same on a phone, in the left quarter */
function pvScoreTouch(x,y,w,q){const V=G.pvp,p=G.p,ck=V.st==='play'?pvpClock(V.t)+(V.extra?' extra':''):V.st==='count'?'Ready':'Over',low=V.st==='play'&&V.t<=30;if(V.m!=='ffa'){const a=p.tm||1,b=3-a;pvT(String(V.sc[a-1]),x,y+15*q,40*q,'rgb('+ARENA.mine+')');ctx.font='700 '+40*q+'px '+UI_FONT;const u=ctx.measureText(String(V.sc[a-1])).width+6*q;pvT(':',x+u,y+14*q,34*q,'#b9bfca');pvT(String(V.sc[b-1]),x+u+9*q,y+15*q,40*q,'rgb('+ARENA.theirs+')');pvT(ck,x+w,y+14*q,28*q,low?'#ff8f80':'#f3f5f8',{a:'right'})}
  else{const L=pvpTable();pvT((p.kos||0)+' of '+V.goal,x,y+14*q,32*q,'rgb('+ARENA.mine+')');pvT(ck,x+w,y+14*q,28*q,low?'#ff8f80':'#f3f5f8',{a:'right'});pvT(pvpPlace(L.indexOf(p)+1)+' of '+L.length,x,y+25*q,20*q,'#b9bfca',{w:600});y+=11*q}
  y+=18*q;return V.st==='play'&&V.m==='ctf'?pvWords(pvpLine(),x,y,w,20*q,'#cfd5df')+5*q:y+3*q}
/* the big words of a match: the count before it, and until you are back */
function pvpStop(p,say){const V=G.pvp;if(G.mp&&net.down)return false;if(V.st==='count')return true;if(V.st==='play'&&p.respawnT>0){say('Knocked out','Back in '+Math.ceil(p.respawnT),'#ff8f80');return true}return true}
/* the table of a match, for the pause card and the result */
function pvpTableHtml(){const V=G.pvp,ctf=V.m==='ctf',th=t=>'<th scope="col">'+t+'</th>';return'<table class="vr-t"><thead><tr><th scope="col">Player</th>'+(ctf?th('Flags'):'')+th('Knockouts')+th('Falls')+'</tr></thead><tbody>'+pvpTable().map(q=>'<tr class="'+(q===G.p?'me ':'')+(pvpMine(q.tm)?'a':'b')+'"><th scope="row"><i style="'+vsFace(q.char)+'"></i><b>'+esc(pvpWho(q))+'</b><small>'+esc(label(q.char))+'</small></th>'+(ctf?'<td>'+(q.caps||0)+'</td>':'')+'<td>'+(q.kos||0)+'</td><td>'+(q.falls||0)+'</td></tr>').join('')+'</tbody></table>'}
/* Warzone starts in third person (owner 2026-12-24), whatever view you play the rest in. V goes through all of them as always, and Warzone remembers its own
   last view (dayrim-camvs). Third and first person only exist in voxel, so a match draws in voxel for them and gives your own graphics back after it.
   A device too slow even for the lowest picture (vxStepDown) sees the match from above, in its own graphics; V brings third person back */
const VSV={on:false,cam:0};
function vsVoxel(on){on=on&&!FX3.failed;if(on===(gfxMatch==='voxel'))return;if(on&&gfxMode()==='voxel')return;gfxMatch=on?'voxel':'';const m=gfxMode();VX.want=m==='voxel';if(!VX.want&&VX.on)vxStop('');setFx3(m!=='classic');fx3Button.textContent=gfxLabel()}
function vsView(on){if(on===VSV.on)return;VSV.on=on;cineStop();if(!on){camMode=VSV.cam;vsVoxel(false);camK=camGoal();camV=0;return}
  VSV.cam=camMode;const s=parseInt(store.get('dayrim-camvs')||'',10);camMode=FX3.failed?Math.min(2,camMode):store.get('dayrim-vsslow')==='1'?0:s>=0&&s<5?s:3;vsVoxel(camMode>2);camK=camGoal();camV=0;G.camNote={t:5,s:CAM[camMode].n+(touchMode?'':' · V changes it'),i:camMode,n:camViews()}}
/* V in a match */
function vsCam(){store.set('dayrim-camvs',String(camMode));if(camMode>2){store.set('dayrim-vsslow','');vsVoxel(true)}}
function vsSlow(){if(camMode<3||VSV.told)return false;VSV.told=true;camMode=0;store.set('dayrim-vsslow','1');tpUnlock();vsVoxel(false);vxSpeedReset();G.banner={t:4,a:'Seen from above, for speed',b:touchMode?'The view button brings third person back':'V brings third person back'};return true}
/* the result, over the last picture of the fight, until the lobby is back */
let vsResSt='';
function pvpResult(){const V=G.pvp,el=$('vsres');if(!el)return;const st=V&&V.st==='over'&&net.inRoom?'over':'';if(st!==vsResSt){vsResSt=st;el.hidden=!st;if(st){const win=V.win,mine=win&&pvpMine(win);if(G.mode!=='play')setMode('play');tpUnlock();
      el.className='vr '+(!win?'even':mine?'won':'lost');el.innerHTML='<div class="vr-c"><p class="vr-k">'+esc(VERSUS.modes[V.m].n)+(V.m==='ffa'?'':' · '+V.sc[(G.p.tm||1)-1]+' to '+V.sc[2-(G.p.tm||1)])+'</p><h2>'+(!win?'It is a draw':V.m==='ffa'?(mine?'You win':esc(pvpName(win))+' wins'):esc(pvpName(win))+' win')+'</h2><p class="vr-s">'+(!win?'Nobody was better today':mine?'Well fought':'Next time')+'</p>'+pvpTableHtml()+'<p class="vr-n" id="vsresn"></p></div>';sfx(!win?'bell':mine?'vs_win':'vs_lose')}else el.innerHTML=''}
  if(st){const n=$('vsresn'),t='Back to the lobby in '+Math.max(1,V.t);if(n&&n.textContent!==t)n.textContent=t}}
/* the arena on the maps: its edge, the bases and the flags */
function arenaMap(at,rim,q){const V=G.pvp,A=G.arena;if(!A)return;const c=at(A.x,A.y),e=at(A.x+A.r,A.y),R=Math.hypot(e.x-c.x,e.y-c.y);ctx.save();ctx.strokeStyle='rgba('+ARENA.edge+',.9)';ctx.lineWidth=1.6*q;ctx.beginPath();ctx.arc(c.x,c.y,R,0,TAU);ctx.stroke();
  V.f.forEach((f,i)=>{const s='rgb('+pvpRgb(i+1)+')',b=at(V.bases[i].x,V.bases[i].y),o=pvpFlagAt(f),P=rim(at(o.x,o.y));ctx.strokeStyle=s;ctx.lineWidth=1.6*q;ctx.beginPath();ctx.arc(b.x,b.y,6*q,0,TAU);ctx.stroke();ctx.fillStyle='#120b04';ctx.fillRect(P.x-1.6*q,P.y-11*q,3.2*q,13*q);ctx.fillStyle=s;ctx.strokeStyle='#120b04';ctx.lineWidth=1.2;ctx.beginPath();ctx.moveTo(P.x+1*q,P.y-11*q);ctx.lineTo(P.x+10*q,P.y-7.5*q);ctx.lineTo(P.x+1*q,P.y-4*q);ctx.closePath();ctx.fill();ctx.stroke()});ctx.restore()}
/* ---------- What a match sounds like (owner 2026-12-25: "check again, all situations for the sound", "it should be enemy down", "also add the first kill, double kill sound") ----------
   It is told from what the server says about the match, so everybody hears it wherever they stand, and each for their own side: a flag taken, dropped, home or scored, the last
   half minute, extra time, and the announcer. An opponent who falls is "enemy down", a teammate "friend down"; in a Free for All only your own knockouts are told.
   Your knockouts: the first of a match, two, three and four that follow each other within `quick` seconds, and from five on how many you have made without falling. */
const VSK={quick:12,multi:{2:0,3:1,4:2},run:{5:3,6:4,7:5,8:6,10:7,12:8},low:30,last:10};let VSH=null;
const vsWon=()=>!!G.pvp&&G.pvp.st==='over'&&!!G.pvp.win&&pvpMine(G.pvp.win);
/* the line for your knockout: n of the match, m in a row quickly, run without falling. The number of a combo name (COMBO_TIERS), -1 the first, null just an enemy down */
const vsTier=(n,m,run)=>n===1?-1:VSK.run[run]!==undefined?VSK.run[run]:VSK.multi[m]!==undefined?VSK.multi[m]:null;
const vsLook=()=>{const V=G.pvp;return{g:G,id:G.p.id,st:V.st,sc:V.sc.slice(),x:!!V.extra,low:V.st==='play'&&V.t<=VSK.low,t:V.t,f:V.f.map(f=>f.by?'by':f.home?'home':'out'),kos:G.p.kos||0,falls:new Map(G.players.filter(q=>!q.summon).map(q=>[q.id,q.falls||0]))}};
function vsHear(){const V=G.pvp,me=G.p,now=vsLook(),was=VSH;VSH=now;if(!was||was.g!==G||was.id!==me.id||now.kos<was.kos){now.run=now.multi=0;now.at=-1e9;return}now.run=was.run;now.multi=was.multi;now.at=was.at;
  if(V.st==='play'&&was.st==='play'){if(now.low&&!was.low)sfx('bell');if(now.x&&!was.x)sfx('boss_warn');if(V.t<=VSK.last&&V.t>0&&V.t!==was.t)tone(560,560,.08,'triangle',.12)}
  const mine=me.tm,own=i=>i+1===mine;V.f.forEach((f,i)=>{const a=was.f[i],b=now.f[i];if(a===b)return;const sc=V.sc.findIndex((n,k)=>n>was.sc[k]);
    if(b==='by')sfx(own(i)?'flag_lost':'flag_got');else if(b==='out')sfx('flag_drop');else if(sc>=0&&a==='by')sfx(own(sc)?'flag_score':'flag_against');else if(own(i))sfx('flag_home');else sfx('flag_drop')});
  // who fell
  const t=G.t,side=G.players.filter(q=>!q.summon&&q.tm===mine),fell=G.players.filter(q=>!q.summon&&was.falls.has(q.id)&&(q.falls||0)>was.falls.get(q.id)),out=q=>q.respawnT>0||q.hp<=0;
  if(fell.includes(me)){now.run=now.multi=0;now.at=-1e9;announce(side.length>1&&side.every(q=>q===me||out(q))?'all_down':'you_down',4)}
  if(now.kos>was.kos){for(let n=was.kos+1;n<=now.kos;n++){now.multi=t-now.at<=VSK.quick?now.multi+1:1;now.run++;now.at=t;const k=vsTier(n,now.multi,now.run);vsSay(k)}}
  else if(V.m!=='ffa'&&fell.some(q=>q.tm!==mine))playAsset('rivalDown');
  const pal=fell.filter(q=>q!==me&&q.tm===mine);if(pal.length&&!out(me)&&!fell.includes(me)){const o=side.filter(q=>q!==me);announce(o.length>1&&o.every(out)?'friends_all_down':'friend_down',3)}}
/* the announcer on your knockout, and its name over your head */
function vsSay(k){const p=G.p;if(k===null){rivalAnnT=performance.now();announce('rival_down',2);return}
  if(k<0){announce('kill_1',3);text(p.x,p.y-116,'First blood','#ffffff',true);return}const c=COMBO_TIERS[k];stinger(k);if(!announce('kill_'+(k+2),3))voice(c[1]);text(p.x,p.y-116,c[1],c[2],true)}
