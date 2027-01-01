/* Story mode engine: runs the script in story-data.js on the maps in story-map.js.
   A chapter is a list of beats (talk, go, kill, collect, defend, hold, elite, boss). One beat is live at a time;
   finishing the boss beat ends the chapter. Story mode is single player and keeps its own save, one per side. */
const STORY_KEY='dayrim-story',STORY_FIELDS=['char','lvl','xp','gold','potions','fast','magic','gear','bag','weapons','weapon','skills','train','sp','kills','rage','bestCombo','runBoons','weaponUpgrades','achievements','maxStage','beaten'];
function storyRead(){try{const r=JSON.parse(localStorage.getItem(STORY_KEY)||'{}');return r&&typeof r==='object'?r:{}}catch(e){return{}}}
function storyPack(p){const o={};for(const k of STORY_FIELDS)o[k]=p[k];return o}
function storyWrite(){const S=G.story;if(!S)return;const all=storyRead();all[S.fac]={char:G.players[0].char,ci:S.ci,q:S.q,top:S.top,opened:S.opened,time:Math.round(S.time),p:storyPack(G.players[0])};try{localStorage.setItem(STORY_KEY,JSON.stringify(all))}catch(e){}}
const storyTitle=()=>'Chapter '+(G.story.ci+1)+': '+STORY[G.story.ci].n;
const storySafeName=()=>STORY[G.story.ci].safe[G.story.fac];
/* The nearest walkable spot to a tile, in world units */
function storySpot(tx,ty){tx=Math.round(tx);ty=Math.round(ty);for(let r=0;r<7;r++)for(let b=-r;b<=r;b++)for(let a=-r;a<=r;a++){if(Math.max(Math.abs(a),Math.abs(b))!==r)continue;const x=tx+a,y=ty+b;if(x>1&&y>1&&x<MW-2&&y<MH-2&&!G.w.map[idx(x,y)])return tilePx(x,y)}return tilePx(tx,ty)}
const storySpotAt=(x,y)=>storySpot(x/T-.5,y/T-.5);

function storyBegin(char,ci,sv,q){
  G=baseState(false);G.p=sv?Object.assign(freshPlayer(char),sv.p):freshPlayer(char);G.players=[G.p];achievementInit(G.p,true);
  G.story={ci,fac:factionOf(char),q:q||0,top:Math.max(ci,(sv&&sv.top)||0),opened:(sv&&sv.ci===ci&&(q||0)===(sv.q||0)&&sv.opened)||[],time:(sv&&sv.time)||0,rt:null,npcs:{},roamT:6,over:false,freed:false};
  recalc();enterStage(ci+1);G.p.hp=G.p.s.maxHp;G.p.mana=G.p.s.maxMana;hideModes();setMode('play');startCount();storyWrite();
  const ch=STORY[ci];G.banner={t:4,a:'Chapter '+(ci+1)+' · '+ch.n,b:ch.title[G.story.fac]};
  if(!q)storyTalk(ch.intro[G.story.fac]);
}
/* Called by enterStage once the map is built and the player is placed: people, camps and the live beat. */
function storyEnter(){
  const S=G.story,ch=STORY[S.ci];G.gate.open=false;G.hour=ch.hour;G.villT=1e9;G.decals=[];G.hazards=[];S.npcs={};S.rt=null;
  for(const c of ch.npcs){if(c.f&&c.f!==S.fac)continue;const o=storySpot(c.at[0],c.at[1]),k=STORY_CAST[c.id];
    const n={name:k.n,art:k.art,sid:c.id,x:o.x,y:o.y,r:9,dx:0,dy:0,t:0,walk:0,quip:null,qt:0,sp:0,hp:1e9,maxHp:1e9,scare:0,kx:0,ky:0,flash:0,fixed:true,chat:(c.chat&&c.chat[S.fac])||[],ci:0};G.npcs.push(n);S.npcs[c.id]=n}
  for(let i=0,t=0;i<7&&t<200;t++){const c=pick(G.w.open),x=(c%MW+.5)*T,y=((c/MW|0)+.5)*T;if(Math.hypot(x-G.safe.x,y-G.safe.y)>620)continue;const hp=26*stageScale(G.stage);G.npcs.push({name:pick(NPC_NAMES),x,y,r:9,dx:0,dy:1,t:0,walk:rnd(9),quip:null,qt:0,sp:rnd(34,56),hp,maxHp:hp,scare:0,kx:0,ky:0,flash:0});i++}
  for(const c of ch.camps){const o=storySpot(c[0],c[1]);storyFoes(o.x,o.y,4,{strong:1,spread:140})}
  G.obj={i:0,done:false,steps:[{kind:'story',label:'',have:0,need:1}],tg:[]};
  if(S.over){G.obj.steps[0].label='Chapter complete. Explore freely.';return}
  storyBeat(true);
}
/* Enemies for a beat. Heroes fight the chapter's minions; villains fight heroes, who are tougher, so fewer come. */
function storyFoes(x,y,n,o={}){
  const S=G.story,hero=S.fac==='hero',own=STORY[S.ci].own,out=[],cnt=hero?n:Math.max(2,Math.round(n*.6));
  for(let i=0;i<cnt;i++){const a=rnd(TAU),d=rnd(20,o.spread||150),at=storySpotAt(x+Math.cos(a)*d,y+Math.sin(a)*d),strong=i<(o.strong||0);
    const e=hero?spawnMob(0,at,strong):spawnRival(0,strong&&!hero?true:false,at);if(!e)continue;
    if(hero){const m=MINIONS[own][strong?1:0];e.owner=own;e.name=e.art=m.n;e.ah=m.ah}
    if(o.tag)e.sq=o.tag;if(o.aware)e.aware=true;out.push(e)}
  return out;
}
function storyElite(at,name,adds){
  const e=spawnRival(0,true,{x:at.x,y:at.y},name);
  if(e){e.hp*=3.2;e.maxHp=e.hp;e.dmg*=1.15;e.xp*=2.5;e.gold*=5;e.lvl=recLevel(G.stage)+3;e.sq='elite';e.lt=true;e.aware=true;e.title=theName(name)}
  storyFoes(at.x,at.y,adds,{tag:'adds',spread:170,aware:true,strong:1});
  G.banner={t:3,a:theName(name),b:'Lieutenant of the '+(G.story.fac==='hero'?'Night Court':'Dawn Watch')};sfx('boom');quake(6);return e;
}
/* Leftover wave enemies give up when a defence is won */
function storyRout(tag){for(const e of G.enemies)if(e.sq===tag&&!e.dead){e.dead=true;G.fx.push({k:'ring',x:e.x,y:e.y-20,r:6,to:40,t:.3,m:.3,c:'#c8d8ff'});burst(e.x,e.y-20,'#c8d8ff',8,120)}}
function storyBeat(quiet){
  const S=G.story,b=STORY[S.ci].beats[S.q];if(!b){S.rt=null;storyHud();return}
  const f=b[S.fac],rt=S.rt={k:b.k,have:0,need:1,label:f.l,t:0},P=a=>storySpot(a[0],a[1]);
  if(b.k==='talk')rt.npc=S.npcs[f.npc];
  else if(b.k==='go')rt.at=P(b.at);
  else if(b.k==='kill'){rt.at=P(b.at);rt.foes=storyFoes(rt.at.x,rt.at.y,b.n,{strong:b.strong,tag:'q',spread:210});rt.need=rt.foes.length}
  else if(b.k==='collect'){rt.items=b.items.map(a=>Object.assign(P(a),{done:false}));rt.need=rt.items.length;rt.item=f.item;if(b.guards){const g=P(b.guards);storyFoes(g.x,g.y,b.guards[2],{spread:230})}}
  else if(b.k==='defend'){rt.at=P(b.at);rt.need=b.t;rt.wave=2.5;rt.r=180}
  else if(b.k==='hold'){rt.zones=b.pts.map(a=>Object.assign(P(a),{t:0,done:false,woke:false}));rt.need=rt.zones.length;rt.hold=b.t;rt.mark=b.mark||'Zone';rt.r=115}
  else if(b.k==='elite'){rt.at=P(b.at);rt.phase=0}
  else if(b.k==='boss'){rt.at={x:G.gate.x,y:G.gate.y};if(quiet)G.gate.open=true;else openGate()}
  storyHud();
  if(!quiet){if(b.k!=='boss')G.banner={t:3.4,a:'New objective',b:f.l};if(f.in)storyTalk(f.in)}
}
/* The objective line and the on-screen pointers both read G.obj */
function storyHud(){
  const S=G.story,rt=S.rt,st=G.obj.steps[0],tg=[];
  if(!rt){st.label=S.over?'Chapter complete. Explore freely.':'';st.have=0;st.need=1;G.obj.tg=tg;return}
  st.label=rt.label;st.have=Math.min(rt.have,rt.need);st.need=rt.need;st.secs=rt.k==='defend';
  if(rt.k==='talk'&&rt.npc)tg.push([rt.npc.x,rt.npc.y,rt.npc.name]);
  else if(rt.k==='go'||rt.k==='defend')tg.push([rt.at.x,rt.at.y,rt.k==='go'?'Go here':'Defend']);
  else if(rt.k==='kill'){const live=rt.foes.filter(e=>!e.dead);if(live.length){const n=live.reduce((a,e)=>dist(e,G.p)<dist(a,G.p)?e:a);tg.push([n.x,n.y,'Enemy'])}}
  else if(rt.k==='collect'){for(const it of rt.items)if(!it.done)tg.push([it.x,it.y,rt.item])}
  else if(rt.k==='hold'){for(const z of rt.zones)if(!z.done)tg.push([z.x,z.y,rt.mark])}
  else if(rt.k==='elite'){if(rt.boss&&!rt.boss.dead)tg.push([rt.boss.x,rt.boss.y,rt.boss.title]);else if(rt.phase===0)tg.push([rt.at.x,rt.at.y,'Lieutenant'])}
  else if(rt.k==='boss'&&!G.boss)tg.push([G.gate.x,G.gate.y,'Boss']);
  G.obj.tg=tg;
}
function storyTick(dt){
  const S=G.story,ch=STORY[S.ci],b=ch.beats[S.q],rt=S.rt,p=G.players[0];S.time+=dt;if(!S.freed)G.hour=ch.hour;G.p=p;
  /* a few enemies always roam the wilds, away from the town, so there is something to fight between objectives */
  S.roamT-=dt;if(S.roamT<=0){S.roamT=5;if(!G.boss&&G.enemies.filter(e=>e.kind==='rival'&&!e.sq).length<7+S.ci*2)for(let t=0;t<24;t++){const c=pick(G.w.open),x=(c%MW+.5)*T,y=((c/MW|0)+.5)*T,d=Math.hypot(x-p.x,y-p.y);if(d>620&&d<1500&&Math.hypot(x-G.safe.x,y-G.safe.y)>700){storyFoes(x,y,irnd(2,3),{spread:90,strong:Math.random()<.25?1:0});break}}}
  if(!rt||!b||S.over)return;const alive=!(p.deadT>0||p.respawnT>0);
  if(rt.k==='go'){if(alive&&dist(p,rt.at)<95)return storyDone()}
  else if(rt.k==='kill'){rt.have=rt.foes.filter(e=>e.dead).length;if(rt.have>=rt.need)return storyDone()}
  else if(rt.k==='collect'){if(alive)for(const it of rt.items)if(!it.done&&dist(p,it)<32){it.done=true;rt.have++;sfx('loot');text(it.x,it.y-24,rt.item,'#8fe6b8',true);burst(it.x,it.y-12,'#8fe6b8',14,150)}if(rt.have>=rt.need)return storyDone()}
  else if(rt.k==='defend'){if(alive&&dist(p,rt.at)<rt.r){rt.t+=dt;rt.wave-=dt;if(rt.wave<=0){rt.wave=7.5;const a=rnd(TAU);storyFoes(rt.at.x+Math.cos(a)*340,rt.at.y+Math.sin(a)*340,3,{tag:'w',spread:70,aware:true})}}rt.have=Math.floor(rt.t);if(rt.t>=rt.need){storyRout('w');return storyDone()}}
  else if(rt.k==='hold'){for(const z of rt.zones){if(z.done)continue;if(alive&&dist(p,z)<rt.r){if(!z.woke){z.woke=true;const a=rnd(TAU);storyFoes(z.x+Math.cos(a)*270,z.y+Math.sin(a)*270,4,{tag:'w',spread:80,aware:true,strong:1})}z.t+=dt;if(z.t>=rt.hold){z.done=true;rt.have++;sfx('level');burst(z.x,z.y-24,'#ffe9a0',26,210);text(z.x,z.y-60,S.fac==='hero'?'SHRINE LIT':'SHRINE SNUFFED','#ffe9a0',true);const sh=G.w.props.find(o=>o.t==='shrine'&&Math.hypot(o.x-z.x,o.y-z.y)<120);if(sh)sh.on=S.fac==='hero'}}else z.t=Math.max(0,z.t-dt*.5)}if(rt.have>=rt.need)return storyDone()}
  else if(rt.k==='elite'){if(rt.phase===0){if(alive&&dist(p,rt.at)<380){rt.phase=1;const f=b[S.fac],go=()=>{rt.boss=storyElite(rt.at,f.name,b.adds);rt.phase=2};if(f.pre)storyTalk(f.pre,go);else go()}}else if(rt.phase===2&&rt.boss&&rt.boss.dead)return storyDone()}
  storyHud();
}
function storyDone(){
  const S=G.story,f=STORY[S.ci].beats[S.q][S.fac],p=G.players[0];S.rt=null;G.p=p;storyHud();
  const xp=Math.round(xpNeed(p.lvl)*.2),gold=25*(S.ci+1);p.gold+=gold;gainXp(xp);sfx('level');text(p.x,p.y-92,'OBJECTIVE COMPLETE','#8fe6b8',true);addLog('Objective complete: +'+xp+' XP and '+gold+' gold.');
  const next=()=>{S.q++;storyWrite();storyBeat(false)};
  if(f.out)storyTalk(f.out,next);else next();
}
/* What the player can use right now: a named person within reach, or an unopened chest */
function storyNear(){
  const S=G&&G.story;if(!S||G.mode!=='play'||!G.w||!G.w.props)return null;const p=G.p;if(!p||p.deadT>0||p.respawnT>0)return null;let best=null,bd=74;
  for(const c of G.npcs)if(c.fixed){const d=dist(p,c);if(d<bd){bd=d;best={kind:'npc',o:c,label:'Talk'}}}
  for(const o of G.w.props)if(o.t==='chest'&&!S.opened.includes(o.id)){const d=dist(p,o);if(d<bd){bd=d;best={kind:'chest',o,label:'Open chest'}}}
  return best;
}
function storyAct(){
  const n=storyNear();if(!n)return false;const S=G.story,p=G.p;
  if(n.kind==='chest'){const o=n.o,gold=Math.round((50+rnd(30))*(S.ci+1));S.opened.push(o.id);p.gold+=gold;p.potions++;sfx('loot');burst(o.x,o.y-14,'#e8c95c',22,190);text(o.x,o.y-34,'+'+gold+' gold','#e8c95c',true);
    if(o.id===3){p.sp++;text(o.x,o.y-56,'+1 SKILL POINT','#8fe6b8',true);addLog('The chest held an old relic: +1 skill point, '+gold+' gold and a potion.')}else{if(Math.random()<.5)p.fast++;else p.magic++;addLog('Chest opened: '+gold+' gold, a potion and a pill.')}
    dirty();storyWrite();return true}
  const c=n.o,rt=S.rt;
  if(rt&&rt.k==='talk'&&rt.npc===c){storyTalk(STORY[S.ci].beats[S.q][S.fac].t,storyDone);return true}
  if(c.chat.length)storyTalk([c.sid+': '+c.chat[c.ci++%c.chat.length]]);
  return true;
}
function storyGift(kind){if(kind==='talk'||!G.story)return;const p=G.players[0],ci=G.story.ci;if(kind==='sp'){p.sp+=2;addLog('Gift: +2 skill points. Press T to spend them.')}else if(kind==='supplies'){p.potions+=3;p.fast++;p.magic++;addLog('Gift: 3 potions, a fast pill and a magic pill.')}else{const g=150*(ci+1);p.gold+=g;addLog('Gift: '+g+' gold.')}sfx('level');dirty()}

/* ---------- Dialogue ---------- */
const DLG={q:[],i:0,n:0,text:'',who:'',art:null,ask:null,on:false,done:null,/* the voice: its key, the line it is saying, how far the letters may go, until when to wait for it */vk:'',line:null,to:0,wait:0};
function storyTalk(lines,done){
  if(!lines||!lines.length){if(done)done();return}
  if(DLG.on){DLG.q.push(...lines);const prev=DLG.done;DLG.done=()=>{if(prev)prev();if(done)done()};return}
  DLG.q=lines.slice();DLG.i=0;DLG.done=done||null;DLG.on=true;
  resetTouch();G.mode='talk';keys.clear();mouse.left=mouse.right=false;sprintKey=false;$('touch').hidden=true;$('screen').classList.remove('touch-playing');$('ov').hidden=true;$('story-act').hidden=true;$('dlg').hidden=false;dlgLine();
}
function dlgLine(){
  const raw=DLG.q[DLG.i],ask=typeof raw==='object'?raw:null,s=ask?ask.ask:raw,k=s.indexOf(': '),who=k<0?'':s.slice(0,k),p=G.players[0];
  DLG.text=s.slice(k<0?0:k+2).replace('{voice}',(STORY_VOICE[p.char]||[''])[G.story?G.story.ci:0]||'').replace(/\{me\}/g,label(p.char));
  const c=who==='me'?{n:theName(p.char),art:p.char}:STORY_CAST[who]||null;DLG.who=who;DLG.art=c&&c.art&&SPECS[c.art]?c.art:null;DLG.ask=ask;DLG.n=reduced?DLG.text.length:0;
  const d=$('dlg');d.classList.toggle('narr',!c);d.classList.toggle('mine',who==='me');d.classList.toggle('noart',!DLG.art);$('dlgn').textContent=c?c.n:'';$('dlgo').innerHTML='';$('dlgt').textContent=DLG.text.slice(0,DLG.n);dlgOpts();
  // who has a voice babbles along, and the letters keep to it (armory.js); its file may still be on its way for a moment
  dlgHush();DLG.to=0;DLG.vk=c?voiceKey(who==='me'?p.char:c.art||c.n,who,who!=='me'&&!(c.art&&(ROSTER.hero[c.art]||ROSTER.villain[c.art]))):'';DLG.wait=performance.now()+450;dlgVoice();
}
function dlgVoice(){const L=DLG.line=armTalk(DLG.vk,DLG.text,n=>{if(DLG.line===L)DLG.to=n},()=>{if(DLG.line===L){DLG.line=null;DLG.to=DLG.text.length}});if(L)DLG.wait=0;return !!L}
function dlgHush(){const L=DLG.line;DLG.line=null;if(L)L.stop()}
function dlgOpts(){
  const o=$('dlgo'),typing=DLG.n<DLG.text.length;$('dlgh').textContent=typing?'':DLG.ask?'Choose one':touchMode?'Tap to continue':'Space or click to continue';
  if(typing||!DLG.ask||o.childElementCount)return;
  DLG.ask.opts.forEach(([kind,[lab,reply]])=>{const b=document.createElement('button');b.type='button';b.className='dlg-opt';b.textContent=lab;b.onclick=ev=>{ev.stopPropagation();if(typeof kind==='function')kind();else storyGift(kind);DLG.q.splice(DLG.i+1,0,...(Array.isArray(reply)?reply:[DLG.who+': '+reply]));DLG.ask=null;dlgNext(true)};o.appendChild(b)});
  const first=o.querySelector('button');if(first&&!touchMode)try{first.focus({preventScroll:true})}catch(e){}
}
function dlgNext(force){
  if(!DLG.on)return;dlgHush();DLG.wait=0;if(DLG.n<DLG.text.length&&!force){DLG.n=DLG.text.length;$('dlgt').textContent=DLG.text;dlgOpts();return}
  if(DLG.ask&&!force)return;
  DLG.i++;if(DLG.i<DLG.q.length){dlgLine();return}
  DLG.on=false;$('dlg').hidden=true;const done=DLG.done;DLG.done=null;setMode('play');if(done)done();
}
/* Skip runs to the next choice, or to the end */
function dlgSkip(){if(!DLG.on)return;dlgHush();while(DLG.on&&!(typeof DLG.q[DLG.i]==='object')){if(DLG.i>=DLG.q.length-1){DLG.n=DLG.text.length;dlgNext(true);return}DLG.i++}if(DLG.on){dlgLine();dlgHush();DLG.wait=0;DLG.n=DLG.text.length;$('dlgt').textContent=DLG.text;dlgOpts()}}
/* Online, being hit or knocked down ends a talk at once, whatever it was asking */
function dlgAbort(){if(!DLG.on)return;DLG.i=DLG.q.length;dlgNext(true)}
let dlgAcc=0;
function dlgTick(dt,now){
  if(!DLG.on)return;
  if(DLG.wait&&!DLG.line){if(!(armTalkWaits(DLG.vk)&&now<DLG.wait))DLG.wait=0;dlgVoice()}
  if(DLG.n<DLG.text.length&&!DLG.wait){/* 70 letters a second, or as fast as the voice says them */const top=DLG.line?DLG.to:DLG.text.length;dlgAcc+=dt*(DLG.line?42:70);const add=dlgAcc|0;if(add){dlgAcc-=add;DLG.n=Math.max(DLG.n,Math.min(top,DLG.n+add));$('dlgt').textContent=DLG.text.slice(0,DLG.n);if(DLG.n>=DLG.text.length)dlgOpts()}}
  dlgFace(now);
}
/* the speaker's face, close up: the mouth moves and the head nods while the letters appear, and the eyes blink now and then */
function dlgFace(now){const cv=$('dlgp'),g=cv.getContext('2d'),S=cv.width;g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,S,S);if(!DLG.art)return;pv3Load();
  const say=DLG.n<DLG.text.length,t=now/1000,open=say&&!reduced&&Math.sin(t*41)+Math.sin(t*26.7)>-.15,rest=talkPic(DLG.art);
  if(rest){const wide=open&&talkPic(DLG.art,'talk'),shut=!wide&&!reduced&&(now%3700)<130&&talkPic(DLG.art,'blink'),q=S/256;g.imageSmoothingEnabled=true;g.imageSmoothingQuality='high';
    if(!reduced){g.translate(S/2,S);g.rotate(say?Math.sin(t*5.3)*.022:Math.sin(t*1.1)*.008);g.translate(-S/2,-S+(say?Math.sin(t*9.1)*3.2:Math.sin(t*1.7)*1.4)*q);g.translate(S/2,S/2);g.scale(1.06,1.06);g.translate(-S/2,-S/2)}
    g.drawImage(wide||shut||rest,0,0,S,S);return}
  // until the 3D bodies have loaded: the old drawing, its head close up
  g.imageSmoothingEnabled=false;blit(g,DLG.art,S/2,S*2.02,S/42,'idle',Math.floor(now/420)%2,false,0)}
/* The floating Talk / Open button, for mouse and touch alike. Keyboard: F. */
function storyButton(){const b=$('story-act'),n=storyNear();if(!n){if(!b.hidden)b.hidden=true;return}const t=(touchMode?'':'F · ')+n.label;if(b.textContent!==t)b.textContent=t;b.hidden=false}

/* ---------- Chapter end ---------- */
function storyOutro(){
  const S=G.story,ch=STORY[S.ci],last=S.ci>=STORY.length-1;S.over=true;S.freed=true;S.rt=null;G.gate.open=false;storyHud();
  S.top=Math.min(STORY.length-1,Math.max(S.top,S.ci+1));
  {const all=storyRead();all[S.fac]={char:G.players[0].char,ci:last?S.ci:S.ci+1,q:last?ch.beats.length:0,top:S.top,opened:last?S.opened:[],time:Math.round(S.time),p:storyPack(G.players[0])};try{localStorage.setItem(STORY_KEY,JSON.stringify(all))}catch(e){}}
  storyTalk(ch.outro[S.fac],()=>setMode('clear'));
}
const storyClock=s=>Math.floor(s/60)+':'+String(Math.floor(s%60)).padStart(2,'0');
function storyCard(c){
  const S=G.story,ch=STORY[S.ci],last=S.ci>=STORY.length-1,hero=S.fac==='hero',p=G.players[0];
  gameCard(c,'win',{kicker:'Chapter '+(S.ci+1)+' complete',title:esc(ch.title[S.fac]),line:esc(ch.boss)+' is defeated. '+(hero?'The Hour is free.':'The Hour is yours.')+(last?' The story continues in a later update.':' Next: '+esc(STORY[S.ci+1].n)+'.'),
    chips:[['Level',p.lvl],['Play time',storyClock(S.time)],['Hours',(S.ci+1)+'/10']],
    buttons:(last?'':'<button class="go" id="go" type="button">Chapter '+(S.ci+2)+'</button>')+'<button class="'+(last?'go':'ghost')+'" id="stay" type="button">Keep exploring</button><button class="ghost" id="tomenu" type="button">Return to main menu</button>'});
  const g=$('go');if(g)g.onclick=()=>storyBegin(p.char,S.ci+1,{p:storyPack(p),top:S.top,time:S.time},0);
  $('stay').onclick=()=>setMode('play');$('tomenu').onclick=returnToMenu;
}

/* ---------- World drawing for the live beat ---------- */
function drawStoryWorld(inView){
  const S=G.story,rt=S&&S.rt,t=G.t;if(!rt)return;
  const ring=(z,r,col,q)=>{ctx.save();ctx.fillStyle='rgba('+col+',.1)';ctx.strokeStyle='rgba('+col+',.75)';ctx.lineWidth=3;ctx.setLineDash([10,8]);ctx.lineDashOffset=reduced?0:-t*18;ctx.beginPath();ctx.ellipse(z.x,z.y,r,r*.62,0,0,TAU);ctx.fill();ctx.stroke();ctx.setLineDash([]);
    if(q>0){ctx.strokeStyle='rgba('+col+',1)';ctx.lineWidth=6;ctx.beginPath();ctx.ellipse(z.x,z.y,r,r*.62,0,-Math.PI/2,-Math.PI/2+TAU*clamp(q,0,1));ctx.stroke()}ctx.restore()};
  if(rt.k==='defend'&&inView(rt.at))ring(rt.at,rt.r,'143,230,184',rt.t/rt.need);
  else if(rt.k==='go'&&inView(rt.at))ring(rt.at,70,'143,230,184',0);
  else if(rt.k==='hold'){for(const z of rt.zones)if(!z.done&&inView(z))ring(z,rt.r,'255,233,160',z.t/rt.hold)}
  else if(rt.k==='elite'&&rt.phase===0&&inView(rt.at))ring(rt.at,90,'255,120,110',0);
  else if(rt.k==='collect'){for(const it of rt.items){if(it.done||!inView(it))continue;const bob=reduced?0:Math.sin(t*3+it.x)*3,y=it.y-10+bob;
    ctx.fillStyle='rgba(143,230,184,'+(.2+.12*Math.sin(t*4+it.x)).toFixed(2)+')';ctx.beginPath();ctx.arc(it.x,y,20,0,TAU);ctx.fill();shadow(it.x,it.y,9);
    const R=(c,x,yy,w,h)=>{ctx.fillStyle=c;ctx.fillRect(x,yy,w,h)};
    if(/keg|oil/i.test(rt.item)){R('#7a5230',it.x-8,y-12,16,18);R('#3a3a3e',it.x-9,y-8,18,2);R('#3a3a3e',it.x-9,y+1,18,2);R(/oil/i.test(rt.item)?'#f0c23c':'#e8463f',it.x-3,y-5,6,5)}
    else if(/axe/i.test(rt.item)){ctx.save();ctx.translate(it.x,y);ctx.rotate(.6);R('#7a5634',-2,-14,4,26);R('#c8ccd0',2,-14,10,9);R('#8a9098',2,-14,10,3);ctx.restore()}
    else if(/stone/i.test(rt.item)){R('#8a8678',it.x-7,y-14,14,20);R('#6c685c',it.x+2,y-14,5,20);R('#8fe0ff',it.x-3,y-9,6,6)}
    else{R('#3f8a3a',it.x-1,y-4,2,12);R('#c8f0ff',it.x-6,y-12,5,5);R('#e8f8ff',it.x+1,y-14,6,6);R('#c8f0ff',it.x-3,y-6,5,4)}}}
}
/* Name plate and a marker over the people you can talk to */
function drawStoryNpcTag(c){
  const S=G.story,want=S&&S.rt&&S.rt.k==='talk'&&S.rt.npc===c,y=c.y-70;ctx.textAlign='center';ctx.font='700 11px "Barlow","Helvetica Neue",Arial,sans-serif';ctx.lineWidth=3;ctx.strokeStyle='rgba(20,13,7,.9)';ctx.strokeText(c.name,c.x,y);ctx.fillStyle=want?'#ffe9a0':'#d8e4f4';ctx.fillText(c.name,c.x,y);
  if(want){const b=reduced?0:Math.sin(G.t*4)*3;ctx.font='700 22px "Barlow","Helvetica Neue",Arial,sans-serif';ctx.lineWidth=4;ctx.strokeText('!',c.x,y-16+b);ctx.fillStyle='#ffd23c';ctx.fillText('!',c.x,y-16+b)}
}

function drawStoryEliteTag(e){if(tagsOff)return;const y=e.y-markTop(e)-4;ctx.textAlign='center';ctx.font='700 13px "Barlow","Helvetica Neue",Arial,sans-serif';ctx.lineWidth=4;ctx.strokeStyle='rgba(20,13,7,.92)';ctx.strokeText(e.title,e.x,y);ctx.fillStyle='#ff9a8a';ctx.fillText(e.title,e.x,y)}

/* ---------- Game modes screen ---------- */
let storyTab='hero',storyPickChar={hero:STORY_PICK.hero[0],villain:STORY_PICK.villain[0]},storyWipe=false;
const modesOn=()=>!$('modes').hidden;
let modeOpen=null;
/* ---- Z-263: the land behind the title, the modes, the character select and the Warzone page: one wide picture of a stage (tools/landscapes.py),
   slid sideways, which is what a turning camera sees. It is chosen anew at every load, never the one of the last time, and stays the same (and
   goes on moving) whichever of those screens is up. LAND.view: how many seconds one picture height takes; w, h: the picture ---- */
const LAND={view:26,w:4,an:null,k:-1,n:0};
const landOn=()=>splashOn()||!!G&&G.mode==='title';
function landPan(){const im=$('landim'),b=$('land');if(!im||!b||!im.naturalWidth)return;const h=b.clientHeight,go=Math.max(0,h*im.naturalWidth/im.naturalHeight-b.clientWidth);if(!h)return;
  const at=LAND.an?(LAND.an.currentTime||0)/LAND.ms:LAND.at;if(LAND.an)LAND.an.cancel();LAND.ms=Math.max(1,go/h*LAND.view*1000);
  LAND.an=im.animate([{transform:'translate3d(0,0,0)'},{transform:'translate3d('+-go+'px,0,0)'}],{duration:LAND.ms,iterations:Infinity,direction:'alternate',easing:'cubic-bezier(.37,0,.63,1)'});LAND.an.currentTime=at*LAND.ms;if(reduced)LAND.an.pause()}
function landInit(){const im=$('landim'),was=+store.get('dayrim-land');if(!im||!LAND_PICS.length)return Promise.resolve();let k=Math.random()*LAND_PICS.length|0;if(k===was)k=(k+1+(Math.random()*(LAND_PICS.length-1)|0))%LAND_PICS.length;
  LAND.k=k;store.set('dayrim-land',''+k);LAND.at=Math.random()*2;im.src=LAND_PICS[k];addEventListener('resize',()=>setTimeout(landPan,60));
  return(im.decode?im.decode():new Promise(ok=>{im.onload=ok})).then(()=>{landPan();im.classList.add('on')}).catch(()=>{})}
/* shown on those screens only (ui.js asks every frame) */
function landTick(){const b=$('land'),on=landOn();if(b&&b.hidden===on){b.hidden=!on;if(on)landPan()}return on}
function showModes(){const m=$('modes');m.hidden=false;m.classList.remove('open');modeOpen=null;$('mdpanel').hidden=true;$('mdpanel').innerHTML='';$('mdlogo').src=TITLE_URLS.words;$('mdver').textContent='v'+GAME_VERSION;document.documentElement.style.setProperty('--stone','url('+TITLE_URLS.stone+')');const b=m.querySelector('[data-m=quick]');if(b&&!touchMode)try{b.focus({preventScroll:true})}catch(e){}ppAsk();packAsk()}
function hideModes(){$('modes').hidden=true}
function modePanel(html){const m=$('modes'),p=$('mdpanel');m.classList.add('open');p.hidden=false;p.innerHTML=html;p.scrollTop=0;const bk=p.querySelector('.mp-back');if(bk)bk.onclick=()=>{m.classList.remove('open');p.hidden=true;p.innerHTML='';modeOpen=null}}
function renderStoryPanel(){
  const all=storyRead(),sv=all[storyTab]&&STORY_PICK[storyTab].includes(all[storyTab].char)?all[storyTab]:null,pickC=storyPickChar[storyTab],hero=storyTab==='hero',fin=sv&&sv.ci>=STORY.length-1&&sv.q>=STORY[STORY.length-1].beats.length;
  modePanel('<div class="mp-head"><button class="ghost mp-back" type="button">‹ Back</button><h2>Story</h2></div>'+
   '<p class="mp-kick">'+esc(STORY_NAME)+'</p><p class="mp-lede">The Daywheel of Dayrim is broken and its ten Hours of daylight have been swallowed by beasts. '+(hero?'As a hero you win them back for the sky.':'As a villain you take them for your own crown.')+' Explore each land, talk to its people, grow your character, and bring down the beast that holds its Hour.</p>'+
   '<div class="tabs"><button class="tab" type="button" data-st="hero" aria-pressed="'+hero+'">Heroes</button><button class="tab" type="button" data-st="villain" aria-pressed="'+!hero+'">Villains</button></div>'+
   (sv?'<div class="mp-save"><i style="'+cardStyle(sv.char)+'"></i><div><b>'+esc(theName(sv.char))+' · level '+sv.p.lvl+'</b><span>'+(fin?'All three chapters complete':'Chapter '+(sv.ci+1)+' · '+esc(STORY[sv.ci].n))+' · '+storyClock(sv.time||0)+' played</span></div><button class="go" id="stcont" type="button">'+(fin?'Explore':'Continue')+'</button></div>':'')+
   '<h3 class="mp-h">'+(sv?'Chapters':'Choose your '+(hero?'hero':'villain'))+'</h3>'+
   (sv?'':'<div class="mp-chars">'+STORY_PICK[storyTab].map(n=>'<button class="mp-char" type="button" data-c="'+esc(n)+'" aria-pressed="'+(n===pickC)+'"><i style="'+cardStyle(n)+'"></i><b>'+esc(label(n))+'</b><small>'+esc(archOf(n).n)+'</small></button>').join('')+'</div><p class="mp-note"><b>'+esc(theName(pickC))+'.</b> '+esc(archOf(pickC).d)+(ABILITIES[pickC]?' Ability: '+esc(ABILITIES[pickC].n)+'.':'')+'</p>')+
   '<div class="mp-chs">'+STORY.map((ch,i)=>{const open=sv?i<=(sv.top||0):i===0;return '<button class="mp-ch" type="button" data-ch="'+i+'"'+(open?'':' disabled')+'><span class="mp-num">'+(i+1)+'</span><span class="mp-cht"><b>'+esc(ch.n)+'</b><em>'+esc(ch.title[storyTab])+'</em><small>Boss: '+esc(ch.boss)+' · recommended level '+recLevel(i+1)+'</small></span><span class="mp-state">'+(!open?'Locked':sv&&i<sv.ci||fin?'Replay':sv&&i===sv.ci?'Current':'Start')+'</span></button>'}).join('')+'</div>'+
   (sv?'<button class="ghost mp-new" id="stnew" type="button">'+(storyWipe?'Confirm: erase this story and start again':'Start a new '+(hero?'hero':'villain')+' story')+'</button>':'<button class="go mp-begin" id="stgo" type="button">Begin the story</button>')+
   '<p class="mp-note">A chapter takes about 10 to 30 minutes. Progress saves after every objective. Story mode is single player.</p>');
  const p=$('mdpanel'),start=(char,ci,s,q)=>{audioOn();announce('start',2);storyWipe=false;storyBegin(char,ci,s,q)};
  p.querySelectorAll('[data-st]').forEach(b=>b.onclick=()=>{storyTab=b.dataset.st;storyWipe=false;playSound(storyTab==='hero'?'heroBrowse':'villainBrowse');renderStoryPanel()});
  p.querySelectorAll('.mp-char').forEach(b=>b.onclick=()=>{storyPickChar[storyTab]=b.dataset.c;playSound(hero?'heroBrowse':'villainBrowse');renderStoryPanel()});
  p.querySelectorAll('.mp-ch').forEach(b=>b.onclick=()=>{const i=+b.dataset.ch;if(!sv)start(pickC,0,null,0);else if(i===sv.ci&&!fin)start(sv.char,sv.ci,sv,sv.q);else start(sv.char,i,sv,0)});
  const c=$('stcont');if(c)c.onclick=()=>start(sv.char,sv.ci,sv,sv.q);
  const g=$('stgo');if(g)g.onclick=()=>start(pickC,0,null,0);
  const nw=$('stnew');if(nw)nw.onclick=()=>{if(!storyWipe){storyWipe=true;renderStoryPanel();return}storyWipe=false;const a=storyRead();delete a[storyTab];try{localStorage.setItem(STORY_KEY,JSON.stringify(a))}catch(e){}renderStoryPanel()};
}
/* The changelog is the project's CHANGELOG.md, turned into simple headings and lists. It is a script in assets/ that is loaded the first time its screen is opened */
function changelogHtml(md){
  const inl=s=>esc(s).replace(/\*\*(.+?)\*\*/g,'<b>$1</b>').replace(/`([^`]+)`/g,'<code>$1</code>').replace(/\[([^\]]+)\]\([^)]+\)/g,'$1');let out='',ul=false;const close=()=>{if(ul){out+='</ul>';ul=false}};
  for(const raw of md.split('\n')){const l=raw.trim();if(!l||l.startsWith('# ')||l.startsWith('Versions follow'))continue;
    if(l.startsWith('## ')){close();out+='<h3>'+inl(l.slice(3).replace(/[\[\]]/g,''))+'</h3>'}
    else if(l.startsWith('### ')){close();out+='<h4>'+inl(l.slice(4))+'</h4>'}
    else if(/^\*\*[^*]+\*\*$/.test(l)){close();out+='<h5>'+esc(l.slice(2,-2))+'</h5>'}
    else if(l.startsWith('- ')){if(!ul){out+='<ul>';ul=true}out+='<li>'+inl(l.slice(2))+'</li>'}
    else{close();out+='<p>'+inl(l)+'</p>'}}
  close();return out;
}
function renderChangelog(){modeOpen=null;modePanel('<div class="mp-head"><button class="ghost mp-back" type="button">‹ Back</button><h2>Changelog</h2></div><p class="mp-kick">Dayrim v'+esc(GAME_VERSION)+'</p><div class="mp-log" aria-live="polite"></div>');
  const box=document.querySelector('.mp-log'),show=()=>{if(box&&box.isConnected)box.innerHTML=changelogHtml(window.DAYRIM_CHANGELOG)},bad=()=>{if(box&&box.isConnected)box.innerHTML='<p>The changelog could not be loaded. Check your connection, then open it again.</p>'};if(window.DAYRIM_CHANGELOG){show();return}
  if(box)box.innerHTML='<p>Loading…</p>';const s=document.createElement('script');s.src=CHANGELOG_URL;s.onload=()=>{s.remove();window.DAYRIM_CHANGELOG?show():bad()};s.onerror=()=>{s.remove();bad()};document.head.append(s)}
/* Credits (owner request 2026-12-26). Songs and sounds: name, maker, where from */
const CREDITS={since:'5 November 2026',cc0:'https://creativecommons.org/share-your-work/public-domain/cc0/',used:[
  ['Reaching Mid-dream','Rosko Vair','https://roskovair.itch.io/cinematic-piano-bgm'],
  ['Bucket of Stardust','Rosko Vair','https://roskovair.itch.io/cinematic-piano-bgm'],
  ['Background music and ambience','','https://opengameart.org/'],
  ['Other sound effects','','https://freesound.org/'],
  ['Space and time (music)','xkeril','https://freesound.org/s/789392/']]};
function renderCredits(){
  const a=(u,t)=>'<a href="'+esc(u)+'" target="_blank" rel="noopener noreferrer">'+esc(t)+'</a>',short=u=>u.replace(/^https:\/\//,'').replace(/\/$/,'');modeOpen=null;
  modePanel('<div class="mp-head"><button class="ghost mp-back" type="button">‹ Back</button><h2>Credits</h2></div><div class="mp-log"><h4>Made by</h4><p>Z &amp; Calypso<br>In development since '+esc(CREDITS.since)+'</p><p>Generated by Claude Code &amp; Claude Duet</p>'+
   '<h4>Songs and sounds</h4><ol>'+CREDITS.used.map(([n,by,u])=>'<li>'+esc(n)+(by?' by '+esc(by):'')+': '+a(u,short(u))+'</li>').join('')+'</ol>'+
   '<h4>License</h4><p>Released under '+a(CREDITS.cc0,'CC0 license')+'.</p></div>')}
function initModes(){
  const m=$('modes');
  /* Story mode is paused while Quick Game is the focus; its code stays, ready to switch back on */
  m.querySelector('[data-m=story]').onclick=()=>{};
  m.querySelector('[data-m=quick]').onclick=()=>{audioOn();hideModes();if(G.mode!=='title')setMode('title')};
  /* Warzone: players against players (vslobby.js) */
  m.querySelector('[data-m=war]').onclick=()=>vsOpen();initClay();
  m.querySelector('[data-m=set]').onclick=()=>{audioOn();renderSettings()};
  initRelax();
  $('mdback').onclick=toTitle;$('mdlog').onclick=renderChangelog;$('mdcred').onclick=renderCredits;initHomeApp();
  $('dlg').addEventListener('click',()=>dlgNext());$('dlgskip').addEventListener('click',ev=>{ev.stopPropagation();dlgSkip()});
  $('story-act').addEventListener('click',ev=>{ev.preventDefault();storyAct()});
}

/* ---------- Talk (owner request 2026-11-30) ----------
   E is the interact key in Quick Game. In order: talk to a quest giver beside you (their quest page), talk to a villager
   or scout beside you (a short conversation with a choice, in your hero's own voice), unlock the target you locked,
   lock onto the nearest enemy in range (every attack then aims at it), or, with nothing around, think aloud (a speech
   bubble over your hero). Each hero has three thoughts and three conversations. Drawing and talk only: the lock just
   moves your aim point, which the game already sends as input, so online play needs nothing new. */
const HERO_TALK={
  Detective:{self:['Every footprint tells a story. These ones end badly.','Something about this place smells like a cover-up.','Keep the eyes sharp and the coat buttoned.'],
    npc:[['You are that detective. Am I in trouble?',['That depends.','Where were you when the sun went out?'],['Not yet.','But nobody leaves town. Habit.']],['Something walks past my window every night.',['Same time each night?','Then it has a routine. Routines get caught.'],['Leave a lamp lit.','I\'ll be in the dark part, watching.']],['Three of my geese are gone. Not a feather left.',['No feathers means no fox.','That\'s a professional. I\'ll look into it.'],['Describe the geese.','White, loud, angry. Got it.']]]},
  Vigilante:{self:['The night is mine. They just don\'t know it yet.','No badge, no rules. Just the rope.','Another street to clean.'],
    npc:[['I did not hear you walk up. Nobody ever does, do they?',['No.','That\'s rather the point.'],['You did well.','Most people never see me at all.']],['You look like trouble.',['I am.','Only not yours.'],['You should see the other one.','You won\'t, though.']],['The guards gave up and went home.',['I noticed.','It\'s quieter without them.'],['Then I\'ll stay.','Until it\'s really quiet.']]]},
  Guardian:{self:['Shield up. Heart steady.','No one falls while I stand.','This armour has carried heavier days.'],
    npc:[['Are you a knight?',['A long time ago.','Now I just keep people safe.'],['I\'m whatever you need.','With my life, if it comes to that.']],['My son wants to be like you.',['Tell him to train hard.','And to protect the weak.'],['He\'s brave.','Bravery is the start of it.']],['Is it safe to travel?',['Not yet.','Stay behind my shield.'],['Which road?','Then I\'ll walk you there.']]]},
  Ranger:{self:['The wind says two of them, maybe three.','Quiet feet, quick arrows.','The woods remember everyone who passes.'],
    npc:[['You\'re from the forest?',['Born under the pines.','The trees taught me patience.'],['I know every wolf by name.','The two-legged kind worry me more.']],['Can you hunt for us?',['What do you need?','I\'ll bring back supper.'],['The deer have fled.','Something scared them. I\'ll find it.']],['There are tracks on the north trail. Big ones.',['Too heavy for deer.','Keep the children in tonight.'],['I\'ll check it.','Silent as a fox.']]]},
  Inventor:{self:['If I tighten this coil, it should... probably not explode.','Gears, sparks and a little luck.','Note to self: build a better toaster.'],
    npc:[['What is that gadget?',['A ray gun.','Mostly safe. Mostly.'],['It fixes things.','Or removes them. Don\'t touch the red bit.']],['Our well pump broke.',['I can fix it.','Give me ten minutes and a hammer.'],['Use a bucket?','Buckets are so last century.']],['Is the Cyborg your friend?',['My best one.','He even laughs at my jokes.'],['He\'s family.','He only bites bolts.']]]},
  Firefighter:{self:['Smells like smoke. Always smells like smoke.','Hose ready, axe sharp.','Nobody gets left behind.'],
    npc:[['There was a fire last night!',['Anyone hurt?','Good. I\'ll check the embers.'],['Who started it?','I\'ll find out, then put them out.']],['Can I ride your truck?',['Maybe later.','Hold on tight when you do.'],['It\'s not a toy.','But the siren is fun.']],['Thank you for helping.',['Just doing my job.','Stay safe out there.'],['Anytime.','The truck\'s always running.']]]},
  Gunslinger:{self:['Two barrels, no regrets.','Wind\'s picking up. Somebody\'s about to make a mistake.','Plenty of shells. Not much patience.'],
    npc:[['Is that a shotgun?',['Sawed it off myself.','Fits the hand better.'],['It\'s a conversation starter.','Usually a short one.']],['You look like you\'ve been on the road a while.',['Long road.','Longer with no one to watch your back.'],['Still riding.','Until the trouble stops.']],['All those bullets, are they heavy?',['You get used to it.','Lighter every fight.'],['Not as heavy as the job.','Somebody has to carry both.']]]},
  Prodigy:{self:['Easy. I could do this in my sleep.','Faster, sharper, better than yesterday.','Watch and learn, everyone.'],
    npc:[['You\'re so young to fight!',['Age is just a number.','Skill is what counts.'],['I\'m older than I look.','And twice as quick.']],['Show me a trick!',['Watch this.','Ta-da. You blinked, didn\'t you?'],['Maybe later.','Trust me, it\'s worth waiting for.']],['My brother says you\'re showy.',['He\'s jealous.','Tell him to try keeping up.'],['He\'s not wrong.','But showy works.']]]},
  Sage:{self:['Knowledge is the sharpest blade.','The stars were restless last night.','Patience. Every page in its turn.'],
    npc:[['Are you a wizard?',['A scholar.','Magic is only careful reading.'],['Something like that.','Read more books, child.']],['Can you read this map?',['Let me see.','The old road. Mind the ruins.'],['It\'s upside down.','Ah. Much clearer now.']],['Strange lights in the sky.',['A warning.','Darker days are coming.'],['Just weather.','Weather does not whisper.']]]},
  Patriot:{self:['Wings wide, eyes on the horizon.','For the people. Always for the people.','Time to fly.'],
    npc:[['Can you really fly?',['Like a falcon.','Watch the sky later.'],['Only on good days.','Today is a good day.']],['You make us feel safe.',['That\'s my job.','And my honour.'],['You make me proud.','We\'ll get through this.']],['Can you scout ahead?',['From above.','Nothing hides from a falcon.'],['Already did.','The east road is clear.']]]},
  Phantom:{self:['Half here, half somewhere else.','The dead are quieter than the living.','I feel the cold place calling.'],
    npc:[['You\'re a ghost?',['Not quite.','Not yet, anyway.'],['Boo.','Sorry. Couldn\'t resist.']],['My grandmother passed recently.',['She\'s at peace.','I can feel it.'],['I\'m sorry.','She\'d want you to smile.']],['You give me chills.',['Literally.','It happens.'],['Sorry about that.','I\'ll stand further back.']]]},
  Pyromancer:{self:['Fire answers when I call.','Everything burns if you ask nicely.','Warm hands, warmer heart.'],
    npc:[['Careful with that fire!',['I\'m always careful.','Mostly.'],['It obeys me.','Most days.']],['Can you light our hearth?',['Of course.','There. Cozy.'],['Stand back.','Maybe a little further.']],['Is fire dangerous?',['Only if you fear it.','Respect it instead.'],['Very.','That\'s what makes it fun.']]]},
  Chronomancer:{self:['Tick, tock. Always tock.','I\'ve seen this moment before. Probably.','Time is a river. I\'m the dam.'],
    npc:[['What time is it?',['Which one?','Never mind. It\'s late.'],['Almost now.','Wait for it... now.']],['Can you change the past?',['A little.','Never the big things.'],['Should I?','Some mistakes teach us.']],['You look tired.',['I\'ve lived this day twice.','Third time\'s the charm.'],['Time does that.','Rest helps. Briefly.']]]},
  Beastmaster:{self:['The beasts know who is strong.','Claws out, fangs ready.','The pack hunts together.'],
    npc:[['Your eyes look wild.',['The wild lives in me.','Don\'t be scared.'],['Long night.','The hunt was good.']],['A bear raided our farm.',['I\'ll talk to it.','Bears listen. Mostly.'],['I\'ll chase it off.','It won\'t come back.']],['Do animals understand you?',['Better than people.','They\'re honest.'],['Some do.','The rest learn.']]]},
  Voidwalker:{self:['The void stares back. I stare harder.','Between stars, there is only silence.','I step where nothing walks.'],
    npc:[['Where did you come from?',['Nowhere.','Literally nowhere.'],['Far away.','Further than maps go.']],['The dark scares me.',['It should.','But I keep it busy.'],['It\'s not so bad.','I live there.']],['Your eyes glow.',['Side effect.','You get used to it.'],['They do?','I should check a mirror.']]]},
  Exorcist:{self:['By light and by word, be gone.','Every soul deserves rest.','Faith is armour no blade can pierce.'],
    npc:[['Bless my house, please.',['Gladly.','No spirit will trouble it now.'],['Is it haunted?','Not anymore.']],['My friend is sick.',['I\'ll pray for him.','And bring herbs tomorrow.'],['Bring him to the haven.','We\'ll tend him there.']],['Do you fear the dark?',['No.','The light walks with me.'],['Sometimes.','That\'s why I carry a lantern.']]]},
  'Gravity Mage':{self:['Everything falls eventually.','Heavy thoughts for a heavy day.','Up is just a suggestion.'],
    npc:[['How do you float like that?',['Practice.','And very good boots.'],['Gravity likes me.','We have an understanding.']],['Can you lift my cart?',['Easy.','Step back.'],['How heavy?','Never mind. Done.']],['The stones moved last night!',['That was me.','Sorry. Bad dream.'],['Strange.','I\'ll look into it.']]]},
  Druid:{self:['The roots run deep here.','Every leaf has something to say.','Grow, heal, protect.'],
    npc:[['My crops are dying.',['Let me see the soil.','It needs rest and rain.'],['I\'ll bless the field.','It will be green by spring.']],['Do trees talk?',['All the time.','You just have to listen slowly.'],['Only the old ones.','Ask the oak by the river.']],['You smell like flowers.',['Thank you.','The meadow agrees.'],['Moss, actually.','It\'s a long story.']]]},
  Cyborg:{self:['Systems green. Targets: many.','Recalibrating... still awesome.','Half steel, all heart.'],
    npc:[['Are you a robot?',['Partly.','The good parts are human.'],['Beep boop.','Joking. Mostly.']],['Can you fix the gate?',['Scanning.','Hinge broken. Fixing.'],['Do I look like a smith?','Fine. Hand me the hammer.']],['Does it hurt?',['Sometimes.','Worth it to keep you safe.'],['Error: no.','Okay, a little.']]]},
  Illusionist:{self:['Now you see me...','The best trick is the one they never notice.','Every show needs a little mystery.'],
    npc:[['Do a magic trick!',['Pick a card.','Your card was... a goblin.'],['Look behind you.','Gotcha.']],['Is any of this real?',['Define real.','Exactly.'],['Some of it.','The fun parts.']],['Where did my coin go?',['Check your ear.','There it is.'],['What coin?','Exactly what I was going to say.']]]}
};
const TALK_GENERIC={self:['Stay sharp.','Long road ahead.','Let\'s keep moving.'],npc:[['Hello, traveller.',['Hello.','Nice to be greeted without teeth.'],['Just passing through.','Unless something needs hitting.']],['Be careful out there.',['I will.','You too. Lock the door.'],['Always.','Well. Mostly always.']],['Need help?',['Not today.','But ask me again tomorrow.'],['Maybe later.','I\'ll be around.']]]};
const TALK_RANGE=60,LOCK_RANGE=520,LOCK_KEEP=760,SELF_T=3.4;let talkIx={},aimLock=null,selfTalk=null;
const talkSet=ch=>HERO_TALK[ch]||TALK_GENERIC;
function nearTalker(){const p=G.p;if(onTower())return null;let best=null,bd=TALK_RANGE;for(const c of G.npcs||[]){if(c.dead||c.hp<=0)continue;const d=Math.hypot(c.x-p.x,c.y-p.y);if(d<bd){bd=d;best=c}}return best}
function talkTo(c){const p=G.p,set=talkSet(p.char),k=(talkIx[p.char]=(talkIx[p.char]||0)+1)%set.npc.length,[ask,a,b]=set.npc[k],who='npc_talk';
  STORY_CAST[who]={n:c.name||'Villager',art:SPECS[c.art||c.name]?(c.art||c.name):SPECS.Tourist?'Tourist':null};
  giverHp=p.hp;c.dx=p.x-c.x;c.dy=p.y-c.y;const n=Math.hypot(c.dx,c.dy)||1;c.dx/=n;c.dy/=n;
  // the villager says what is on their mind today (the weather, the stage, someone who needs help), then asks; you pick an answer
  const byes=TALK_SAD.test(ask)?TALK_SOFT:TALK_BYE,bye=byes[(G.t*3|0)%byes.length],need=sideUnmet(),opts=[a,b].map(r=>['talk',[r[0],['me: '+r[1],who+': '+bye]]]);
  if(need){const d=sideDef(need.q.id);opts.push([()=>{store.set('dayrim-track',need.q.id);questGlow(need.q.id)},['Does anyone need help?',[who+': '+d.giver+' does. '+metres(need.d)+' from here, and looking worried. Follow the path on the map.']]])}
  storyTalk([...(netOn()?[]:[who+': '+talkNews()]),{ask:who+': '+ask,opts}])}
/* Someone out on this stage with a quest nobody has taken yet, the nearest first */
function sideUnmet(){let best=null;for(const q of G.side||[]){if(q.st!==0)continue;const t=q.tg?q.tg.map(z=>({x:z[0],y:z[1]})):sideTargets(q.id);if(!t.length)continue;const d=Math.hypot(t[0].x-G.p.x,t[0].y-G.p.y);if(!best||d<best.d)best={q,d}}return best}
const TALK_BYE=['Mind how you go.','I feel better for having asked.','That is going straight in the family story.','Ha! Wait till I tell the others.','Good. I think. Is it good?','Come back in one piece, would you?'];
/* Bad news never ends on a joke */
const TALK_SOFT=['Mind how you go.','I feel better for having asked.','Come back in one piece, would you?'],TALK_SAD=/passed|sick|dying|are gone|raided|a fire|scares me|went home|past my window|on the north trail/i;
/* Small talk that fits: the weather right now, this stage, the gate and the hour */
const TALK_WX={sun:['Clear skies. My washing and I are both suspicious.','Sun like this, you could almost forget the monsters.'],breeze:['That wind has had my hat twice today.','Windy. The scarecrow left before I did.'],rain:['Rain again. The ducks are running for mayor.','Wet boots, warm heart, they say. They never had wet boots.'],snow:['Snow! Pretty, until you need to find your door.','Every footprint shows in this. Remember that tonight.'],storm:['That thunder is close. Stay off the hilltops.','If my roof goes past you, kindly point it home.'],night:['Clear night. You can see every star, and they can see us.','I do not sleep much. The quiet is too loud.']};
const TALK_STAGE={1:['They say a Scurrier has the dawn in its belly. I only know my roosters are confused.','Quiet village, this was. The loudest thing here used to be the cheese.'],2:['If the thicket blinks at you, turn your back on it.','I lost my shadow in there once. It came back with opinions.'],3:['When the water rises, get up on an island. Do not stop for your boots.','Hear singing in the fen? No, you did not. Keep walking.'],4:['Do not pull the threads. Everything here is on the other end of them.','We knock on the barrows before we pass. It is only polite.'],5:['Hold your breath near the big caps, and never near the small ones. Or is it the other way?','The frogs turned purple. Then they turned organised.'],6:['Half of this vale fell down and the other half is considering it.','Listen for the cracking. Then be somewhere else.'],7:['Keep your blade oiled. The woods here are hungry for iron.','I had a tin bath. Had.'],8:['It is always midnight down the warrens. Very hard to be late for anything.','Follow the crystals that hum. Do not follow the ones that stop.'],9:['The moor rearranges itself when you are not looking. So keep looking.','Something out there sews holes in the air. I leave it my mending.'],10:['So this is it, then. The last night. I put my good coat on.','Nobody remembers his name. I think that is what he is so angry about.']};
function talkNews(){const w=(G.wx||{}).k||'sun',night=nightness(G.hour)>.5,L=[...(TALK_WX[w==='sun'&&night?'night':w]||[]),...(G.story?[]:TALK_STAGE[G.stage]||[])];if(G.gate&&G.gate.open&&!G.boss)L.push('The boss gate is open. I can feel it in my teeth.');if(G.p.hp<G.p.s.maxHp*.35)return'Sit down before you fall down. You are bleeding on my road.';return L[(G.t*7|0)%L.length]}
/* People with a quest talk first (owner request 2026-12-02): they tell their story, you accept or not, and an accepted quest is followed at
   once, with its entry lit up in the quests panel. Later they ask how it goes. */
let giverAt=0,giverHp=0;
/* A villain who helps is not called a hero */
const storyTalk0=storyTalk,notHero=s=>s.replace(/\bHero\b/g,'Stranger').replace(/\bhero\b/g,'stranger');
function giverTalk(g){const q=sideOf(g.q),d=sideDef(g.q);if(!q||!d||performance.now()-giverAt<700)return;const storyTalk=(L,e)=>storyTalk0(isHero(G.p.char)?L:L.map(x=>typeof x==='string'?notHero(x):x),e);const end=()=>{giverAt=performance.now()};giverHp=G.p.hp;const who='giver',me=G.p,gold=sidePay(d),task=sideTask(q.id);STORY_CAST[who]={n:d.giver,art:SPECS[d.art]?d.art:SPECS.Tourist?'Tourist':null};
  const follow=()=>{store.set('dayrim-track',q.id);questGlow(q.id)},hi=['You there. You look like someone who finishes things.','Hero! One moment, before I lose my nerve.','Good, you stopped. Most people walk faster when they see my face.'][(G.t|0)%3],yes=['I will do it · '+gold+' gold'+(d.loot?' and treasure':''),[who+': '+(d.yes||'Thank you.'),...(netOn()?[]:[who+': '+task+' Follow the path on the map.'])]];
  if(q.st===2){storyTalk([who+': '+(d.won||'You did it. I will not forget this.'),'me: '+['Glad I could help.','Stay safe out here.','That is what I am here for.'][(G.t|0)%3]],end);return}
  if(q.st===1){storyTalk([{ask:who+': '+(d.mid||'How goes it?')+(q.need>1?q.have>=1?' That is '+Math.floor(q.have)+(q.kind==='hold'?' of '+q.need+' seconds':' of '+q.need)+' so far.':' I need '+q.need+(q.kind==='hold'?' seconds':'')+' in all.':''),opts:[[follow,['Show me the way',task+' Follow the path on the map.']],['talk',['I am on it','Be careful out there.']]]}],end);return}
  const S=d.story||[];
  // they tell you their trouble, then ask for exactly what the quest counts. Online the world does not wait, so the talk is one question
  storyTalk([...(netOn()?[]:[who+': '+hi,...S.map(s=>who+': '+s)]),{ask:who+': '+task+' Will you help?',opts:[[()=>{doAct('quest',q.id);follow()},yes],[()=>questGlow(q.id),['Not now',d.no||'Come back if you change your mind.']]]}],end)}
function thinkAloud(){const p=G.p,set=talkSet(p.char),k=(talkIx['self'+p.char]=((talkIx['self'+p.char]??-1)+1))%set.self.length;selfTalk={s:set.self[k],t:SELF_T,id:p.id||1}}
function lockValid(e){const p=G.p;return !!(e&&!e.dead&&e.hp>0&&G.enemies.includes(e)&&p&&Math.hypot(e.x-p.x,e.y-p.y)<LOCK_KEEP&&!(typeof concealed==='function'&&concealed(e,p)))}
function lockNearest(){const p=G.p;let best=null,bd=LOCK_RANGE;for(const e of G.enemies){if(e.dead||e.hp<=0||(typeof concealed==='function'&&concealed(e,p)))continue;const d=Math.hypot(e.x-p.x,e.y-p.y);if(d<bd){bd=d;best=e}}return best}
/* the watchtower's ladder, in every view: by its foot or the gap up top, E takes hold of it, W and S climb, and on it E lets go. S held while you back up
   to the gap only counts as "climb on down" once it has been let go (climbHold) */
function climbGo(){if(!climbDir(G.p))return false;if(!G.p.cl)climbHold=keys.has('KeyS')||keys.has('ArrowDown');doAct('climb');return true}
/* the piece E means right now, or 0: only where they are drawn (the 3D views), and not with somebody to talk to, a gun to pick up, a target locked or an enemy about */
function pieceNow(){const p=G&&G.p;if(!p||!pcUse()||G.mode!=='play'||!(vxOn()||HP.room/* the barracks in the flat pictures */)||aimLock||climbDir(p)||armWord(p)||nearGiver()||nearTalker()||G.enemies.some(e=>!e.dead&&e.aware&&Math.hypot(e.x-p.x,e.y-p.y)<240))return 0;return pieceAt(p)}
function interact(){if(!G||!G.p||G.mode!=='play'||G.p.deadT>0||counting())return;if(G.relax){if(relaxRide()==='far')relaxCall();return}if(G.p.cl){climbGo();return}if(G.story){const did=typeof storyAct==='function'&&storyAct();if(!did&&!climbGo()&&tpWant())povSlowKey();return}
  /* third person: while you hold an attack (through the sights), or while time is slow, E is always slow motion */
  if(tpWant()&&!G.p.sit&&(mouse.left||POV_SLOW.on)){povSlowKey();return}
  if(!armOn(G.p)&&bowNear(G.p)){doAct('gun');return}
  if(climbGo())return;
  /* one of the owner's pieces (pieces.js), if it is nearer than what else E could mean here */
  if(!G.p.sit){const v=pieceNow();if(v){doAct('piece',v);return}}
  /* a bench: sit down, or get up again */
  if(G.p.sit||benchAt(G.p)){doAct('sit');return}
  {const b=bunkAt(G.p);if(b){if(b.k==='shop'||b.k==='board'){menuTab=b.k==='shop'?'shop':'achievements';setMode('menu')}else doAct('bunk');return}if(bunkDoorAt(G.p)){doAct('bunk');return}}
  /* the secret stash's gun: standing by it, E takes it; holding it, E drops it (people nearby are talked to first) */
  if(!armOn(G.p)&&armNear(G.p)){doAct('gun');return}
  const g=nearGiver();if(g){giverTalk(g);return}
  const c=nearTalker();if(c){talkTo(c);return}
  // third person: with nobody by you, E slows time (owner, 2026-12-12); the crosshair is the aim there, so no target lock
  if(tpWant()){if(armOn(G.p)&&!(mouse.left||mouse.right))doAct('gun');else povSlowKey();return}
  if(armOn(G.p)){doAct('gun');return}
  if(aimLock){aimLock=null;text(G.p.x,G.p.y-80,'Target unlocked','#d0d8e8');return}
  const e=lockNearest();if(e){aimLock=e;text(G.p.x,G.p.y-80,'Target locked','#ffb070');sfx('ping');return}
  thinkAloud()}
/* each frame: while locked, the aim point follows the target's chest, so melee, shots, spells and abilities go to it */
function lockStep(){if(!aimLock)return;if(tpWant()){aimLock=null;return}if(!lockValid(aimLock)){aimLock=null;return}const tx=aimLock.x,ty=aimLock.y-(G.p&&G.p.pov?0:aimLock.ah?Math.min(62,aimLock.ah*.35):20);mouse.x=tx;mouse.y=ty;if(touchMode)touchAim={x:tx,y:ty}}
