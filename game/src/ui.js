/* ---------- Sheet, menus, input and main loop ---------- */
const achievementQueue=[];let achievementTimer=0;
function showAchievement(id){const a=ACHIEVEMENTS.find(x=>x.id===id);if(!a)return;achievementQueue.push(a);if(achievementTimer)return;const next=()=>{const item=achievementQueue.shift(),box=$('achievement-toast');if(!item){box.hidden=true;achievementTimer=0;return}$('achievement-name').textContent=item.n;box.hidden=false;sfx('award');achievementTimer=setTimeout(next,3500)};next()}
achievementNotice=(p,id)=>{if(G.p===p)showAchievement(id)};

function renderStats(){const p=G.p,s=p.s;
  $('whoname').textContent=fullName(p.char);$('who').textContent='Level '+p.lvl+' · '+Math.floor(p.gold)+' gold'+(p.sp?' · '+p.sp+' skill pts':'');
  const rows=[['Hit damage',Math.round(weaponDamage(p.weapon))],['Life',Math.ceil(p.hp)+' / '+Math.round(s.maxHp)],['Mana',Math.floor(p.mana)+' / '+Math.round(s.maxMana)],['Stamina',Math.floor(p.stam)+' / '+Math.round(s.maxStam)],['Armor',Math.round(s.armor)],['Critical',Math.round(s.crit*100)+'%'],['Speed',Math.round(s.speed)],['Haste',Math.round((1-s.cdMul)*100)+'%'],['Items','P'+p.potions+' F'+p.fast+' M'+p.magic],['Rage',Math.floor(p.rage)+'%'],['Best combo',p.bestCombo]];
  $('stats').innerHTML=rows.map(r=>'<dt>'+r[0]+'</dt><dd>'+r[1]+'</dd>').join('')}
const statBars=st=>Object.keys(STAT_NAMES).map(k=>'<div class="sb"><span>'+STAT_NAMES[k]+'</span><i>'+'<b></b>'.repeat(st[k])+'<u></u>'.repeat(5-st[k])+'</i></div>').join('');
function renderPanel(){const p=G.p;renderStats();$('whoart').style.cssText=artStyle(p.char,52,62);
  $('gear').innerHTML=SLOTS.map(k=>{const it=p.gear[k],label=k[0].toUpperCase()+k.slice(1);return it?'<li><span class="iname r'+it.rar+'">'+esc(it.name)+'</span><span></span><span class="iinfo">'+itemInfo(it)+'</span></li>':'<li><span class="empty">'+label+': empty</span></li>'}).join('');
  {const k=!!kitOf(p);$('rack').hidden=k;$('rackh').hidden=k}
  $('rack').innerHTML=p.weapons.map(id=>{const W=WEAPONS[id],on=id===p.weapon,dm=Math.round(weaponDamage(id));return '<li class="'+(on?'wrow on':'wrow')+'"><span class="iname">'+esc(W.n)+'</span><span class="acts">'+(on?'<em>In hand</em>':'<button type="button" data-w="'+id+'">Use</button>')+'</span><span class="iinfo">'+METHODS[W.m].n+' · power '+W.p+' · '+dm+' per hit</span></li>'}).join('');
  $('bag').innerHTML=p.bag.length?p.bag.map((it,i)=>{const cur=p.gear[it.slot],delta=cur?it.score-cur.score:it.score,tag=delta>=0?'<span class="up">▲'+Math.round(delta)+'</span>':'<span class="down">▼'+Math.round(-delta)+'</span>';return '<li><span class="iname r'+it.rar+'">'+esc(it.name)+' '+tag+'</span><span class="acts"><button type="button" data-eq="'+i+'" aria-label="Equip '+esc(it.name)+'">Equip</button><button type="button" data-sell="'+i+'" aria-label="Sell '+esc(it.name)+'">Sell</button></span><span class="iinfo">'+itemInfo(it)+'</span></li>'}).join(''):'<li><span class="empty">Nothing yet. Defeated '+(G.p&&factionOf(p.char)==='hero'?'villains':'heroes')+' drop gear.</span></li>';
  $('log').innerHTML=G.log.length?G.log.map(l=>'<li>'+l+'</li>').join(''):'<li>Your story has not started.</li>'}
$('bag').addEventListener('click',ev=>{const b=ev.target.closest('button');if(!b)return;const p=G.p;
  if(b.dataset.eq!==undefined){const i=+b.dataset.eq,it=p.bag[i];if(!it)return;const old=p.gear[it.slot];p.gear[it.slot]=it;p.bag.splice(i,1);if(old)p.bag.unshift(old);recalc();addLog(esc(it.name)+' worn.');writeSave()}
  if(b.dataset.sell!==undefined){const i=+b.dataset.sell,it=p.bag[i];if(!it)return;const g=salvage(it);p.gold+=g;p.bag.splice(i,1);addLog('Sold '+esc(it.name)+' for '+g+' gold.');writeSave()}});
$('rack').addEventListener('click',ev=>{const b=ev.target.closest('button');if(b&&b.dataset.w){if(netOn())netAct('weapon',b.dataset.w);else equipWeapon(b.dataset.w)}});
$('wearbest').addEventListener('click',()=>wearBest());
function returnToMenu(){if(netOn()){netLeave();return}if(G.story&&!G.story.over)storyWrite();writeSave();demoScene();setMode('title');showModes()}
const touchPointers=new Map();
let scoutHold=false;
function stopScoutRevive(){if(!scoutHold)return;scoutHold=false;touchHold.revive=false;if(netOn())netAct('revive',false)}
function updateScoutButton(){const p=G.p,b=$('scout-revive'),show=G.mode==='play'&&!touchMode&&p&&!(p.deadT>0||p.respawnT>0)&&G.npcs.some(c=>c.wounded&&!c.dead&&dist(p,c)<=Math.max(archKey(p.char)==='medic'?120:60,80));if(!show)stopScoutRevive();b.hidden=!show}
$('scout-revive').addEventListener('pointerdown',ev=>{if(ev.button!==0)return;ev.preventDefault();scoutHold=true;touchHold.revive=true;ev.currentTarget.setPointerCapture(ev.pointerId);if(netOn())netAct('revive',true)});
['pointerup','pointercancel','lostpointercapture'].forEach(n=>$('scout-revive').addEventListener(n,stopScoutRevive));
$('scout-revive').addEventListener('keydown',ev=>{if((ev.code==='Space'||ev.code==='Enter')&&!ev.repeat){ev.preventDefault();scoutHold=true;touchHold.revive=true;if(netOn())netAct('revive',true)}});
$('scout-revive').addEventListener('keyup',ev=>{if(ev.code==='Space'||ev.code==='Enter'){ev.preventDefault();stopScoutRevive()}});
$('scout-revive').addEventListener('blur',stopScoutRevive);
function closeTouchExtra(){$('touch-extra').hidden=true;const b=$('touch').querySelector('[data-a=more]');b.setAttribute('aria-expanded','false')}
function resetTouch(){closeTouchExtra();relaxPadReset();stopScoutRevive();if(touchHold.revive&&netOn())netAct('revive',false);touchPointers.clear();lookAt.clear();touchHold.slash=touchHold.guard=touchHold.revive=false;joy.on=false;joy.id=null;joy.dx=joy.dy=0;$('joystick').hidden=true;$('scout-revive').hidden=true;$('touch').querySelectorAll('.held').forEach(b=>b.classList.remove('held'))}
/* Game-style notice card, used for being downed, stage clear, the final victory and pause.
   tone sets the colour: dead (red), win (gold), pause (blue). chips: [label, value] pairs shown as stat plates. */
/* Words on pop-ups, in a light medieval voice. Controls and numbers stay plain so they remain clear. */
const TXT={pauseK:'The realm rests',pause:'Rest a While',pauseLine:'Thy deeds are written down as thou goest.',resume:'Onward',toMenu:'Leave the Realm',
  deadK:'Fallen in battle',dead:'Thou Hast Fallen',deadLine:story=>'awakens at the haven. Level, gear and '+(story?'tale':'stage')+' progress are kept. Train, hone thy skills and stock potions ere the boss.',wake:'Rise at the Haven',
  winK:'Victory',win:'The Land Is Freed',winLine:'lies vanquished. Onward to stage',next:'March to Stage',stay:'Linger and Train',
  legendK:'Legend of Dayrim',legendHero:'Dayrim Is Saved',legendVillain:'Dayrim Kneels',legendLine:'The crowned horror is fallen and all ten lands stand free.',keepPlaying:'Ride On'};
function gameCard(c,tone,o){c.classList.add('notice');c.dataset.tone=tone;$('ov').dataset.tone=tone;
  c.innerHTML='<div class="notice-k"><span>'+o.kicker+'</span></div><h2 class="notice-t">'+o.title+'</h2>'+(o.line?'<p class="notice-l">'+o.line+'</p>':'')+
    (o.chips&&o.chips.length?'<div class="chips">'+o.chips.map(([k,v])=>'<span class="chip"><b>'+v+'</b><small>'+k+'</small></span>').join('')+'</div>':'')+'<div class="btnrow">'+o.buttons+'</div>'}
function setMode(m){
  /* A story chapter ends with its closing scene before the victory card. */
  if(m==='clear'&&G.story&&!G.story.over){storyOutro();return}
  setTimeout(()=>{menuMusic();gameAmbience()},0);
  /* a lost connection, a new stage or the victory card ends a talk that is still open, or its box would stay and swallow every later talk */
  if(DLG.on){dlgHush();DLG.on=false;DLG.done=null;$('dlg').hidden=true}
  if((m==='menu'||m==='pause')&&G.mode==='play'&&!document.hidden)sfx('menu');
  resetTouch();G.mode=m;mouse.left=mouse.right=false;keys.clear();const ov=$('ov'),c=$('card');
  $('touch').hidden=!(touchMode&&m==='play');$('screen').classList.toggle('touch-playing',touchMode&&m==='play');$('screen').classList.toggle('fingers',touchMode);$('screen').classList.toggle('relaxing',!!G.relax);$('screen').classList.toggle('playing',m!=='title');
  if(m==='play'){ov.hidden=true;return}$('story-act').hidden=true;
  ov.hidden=false;ov.classList.toggle('pick',m==='title'||m==='menu');c.classList.toggle('sel',m==='title'||m==='menu');c.classList.remove('notice','cs','gm');delete c.dataset.tone;delete ov.dataset.tone;
  if(m==='title')renderSelect();
  else if(m==='menu')renderMenu();
  else if(netOn()&&netOverlay(m,c))return;
  else if(m==='pause'&&G.relax){gameCard(c,'pause',{kicker:TXT.pauseK,title:TXT.pause,line:'Relax mode. Take your time.',buttons:'<button class="go" id="go" type="button">'+TXT.resume+'</button>'+'<button class="ghost" id="rxset" type="button">Settings and views</button>'+'<button class="ghost" id="tomenu" type="button">'+TXT.toMenu+'</button>'});$('go').onclick=()=>setMode('play');$('rxset').onclick=()=>setMode('menu');$('tomenu').onclick=returnToMenu}
  else if(m==='pause'){gameCard(c,'pause',{kicker:TXT.pauseK,title:TXT.pause,line:(G.story?esc(storyTitle()):'Stage '+G.stage+' · '+esc(STAGES[G.stage-1].n))+'. '+TXT.pauseLine,chips:[['Level',G.p.lvl],['Gold',Math.floor(G.p.gold)],['Foes slain',G.p.kills||0]],buttons:'<button class="go" id="go" type="button">'+TXT.resume+'</button><button class="ghost" id="tomenu" type="button">'+TXT.toMenu+'</button>'});$('go').onclick=()=>setMode('play');$('tomenu').onclick=returnToMenu}
  else if(m==='dead'){gameCard(c,'dead',{kicker:TXT.deadK,title:TXT.dead,line:esc(fullName(G.p.char))+' '+TXT.deadLine(G.story),chips:[['Gold lost','20%'],['Stage',G.stage],['Level',G.p.lvl]],buttons:'<button class="go" id="go" type="button">'+TXT.wake+'</button><button class="ghost" id="tomenu" type="button">'+TXT.toMenu+'</button>'});$('tomenu').onclick=returnToMenu;$('go').onclick=()=>{const p=G.p;enterStage(G.stage,true);p.hp=p.s.maxHp;p.mana=p.s.maxMana;p.fastT=p.magicT=0;setMode('play');sfx('revive_done')}}
  else if(m==='clear'&&G.story)storyCard(c);
  else if(m==='clear'){const n=G.stage,last=n>=10,hero=factionOf(G.p.char)==='hero';
    if(last)gameCard(c,'win',{kicker:TXT.legendK,title:hero?TXT.legendHero:TXT.legendVillain,line:TXT.legendLine,chips:[['Level',G.p.lvl],['Defeated',G.p.kills],['Hero',esc(fullName(G.p.char))]],buttons:'<button class="go" id="go" type="button">'+TXT.keepPlaying+'</button>'});
    else gameCard(c,'win',{kicker:TXT.winK,title:TXT.win,line:esc(STAGES[n-1].label||STAGES[n-1].boss)+' '+TXT.winLine+' '+(n+1)+', '+esc(STAGES[n].n)+'.',chips:[['Skill points','+2'],['Your level',G.p.lvl],['Recommended',recLevel(n+1)]],buttons:'<button class="go" id="go" type="button">'+TXT.next+' '+(n+1)+'</button><button class="ghost" id="stay" type="button">'+TXT.stay+'</button>'});
    c.querySelector('.btnrow').insertAdjacentHTML('beforeend','<button class="ghost" id="tomenu" type="button">'+TXT.toMenu+'</button>');$('tomenu').onclick=returnToMenu;
    $('go').onclick=()=>{if(!last)enterStage(n+1);setMode('play')};const st=$('stay');if(st)st.onclick=()=>{G.gate.open=true;setMode('play')}}
}
/* Scales with its column through CSS alone, so it never depends on measuring the page */
const cardStyle=n=>{const sf=smFace(n);if(sf)return 'width:100%;aspect-ratio:222/296;background:url('+sf+') center/cover no-repeat;image-rendering:auto';if(CARD_ART[n])return 'width:100%;aspect-ratio:222/296;background:url('+CARD_ART[n]+') center/100% 100% no-repeat';const a=CAST[n];return 'width:100%;aspect-ratio:'+a.w+'/'+a.h+';background-size:'+(AW/a.w*100)+'% '+(AH/a.h*100)+'%;background-position:'+(a.x/(AW-a.w)*100)+'% '+(a.y/(AH-a.h)*100)+'%'};
/* The Swarm picker: any stage this character has reached. */
function swarmPanel(sv){const top=sv&&sv.char===chosen?Math.max(sv.stage||1,sv.maxStage||1):1;let best=0;try{best=JSON.parse(localStorage.getItem('dayrim-swarm-best')||'{}')[chosen]||0}catch(e){}
  return '<div class="cont"><span>The Swarm: endless waves on a stage map. Nothing carries over to your saved game.'+(best?' Best: wave '+best+'.':'')+'</span>'+Array.from({length:Math.min(10,top)},(_,i)=>'<button class="buy" type="button" data-swarm="'+(i+1)+'">Stage '+(i+1)+'</button>').join('')+(netAvailable()?'<button class="ghost" type="button" id="swarmnet" style="margin-left:8px">Swarm online</button>':'')+'</div>'}
/* renderSelect, the character menu and the sword pointer are in select.js */
/* Summaries come from the same upgrade tables that the attack rules use. */
function upgradeSummary(w,n){if(w.m==='shoot'){const u=GUN_UP[n];return u.angles.length+' shot'+(u.angles.length===1?'':'s')+' at '+Math.round(u.damage*100)+'% each'}if(w.m==='spell'){const u=SPELL_UP[n];return u.angles.length+' blast'+(u.angles.length===1?'':'s')+' at '+Math.round(u.damage*100)+'% each · radius '+u.blast}return 'Damage +'+Math.round((MELEE_UP[n]-1)*100)+'% · reach '+meleeReach(w,n)+' · swing '+Math.round(meleeArc(n)*2*180/Math.PI)+'°'}
/* a weapon at a level, cut to its outline and fitted to its box with whole pixels where they fit */
function lvIcon(el,id,lv){const N=112,sp=SPECS[G.p.char]||{},t=document.createElement('canvas');t.width=t.height=N;const q=t.getContext('2d',{willReadFrequently:true}),w=id==='fists'?'fist':id;drawWeaponSprite(q,w,56,56,UPRIGHT_W.has(w)?1.95:-.8,id===sp.w?sp.wc:undefined,sp.s||'#d9ac83',false,lv);
  const d=q.getImageData(0,0,N,N).data;let x0=N,y0=N,x1=-1,y1=-1;for(let y=0;y<N;y++)for(let x=0;x<N;x++)if(d[(y*N+x)*4+3]>60){x0=Math.min(x0,x);x1=Math.max(x1,x);y0=Math.min(y0,y);y1=Math.max(y1,y)}if(x1<x0)return;
  const g=el.getContext('2d'),S=el.width,n=Math.max(x1-x0,y1-y0)+3,k=Math.min(4,S/n>=2?Math.floor(S/n):S/n);g.imageSmoothingEnabled=false;g.clearRect(0,0,S,S);g.drawImage(t,x0,y0,x1-x0+1,y1-y0+1,(S-(x1-x0+1)*k)/2,(S-(y1-y0+1)*k)/2,(x1-x0+1)*k,(y1-y0+1)*k)}
/* In Voxel the Weapons tab shows the weapon as it is in the hand (owner 2026-12-25: "yes show new weapon"): its 3D model at that level, drawn by the character preview. Drawn once each,
   a few at a time, and only what is on the screen, so a weapon's file is fetched when its card is looked at. The flat picture stands in where there is no model or its file takes long */
const LVP3={pic:new Map(),jobs:[],t:0,S:192,keep:160,back:0x15171a};
function lvShow(el,id,lv){if(!VX.on||!FX3.mod||PV3.failed||!SPECS[G.p.char]){lvIcon(el,id,lv);return}const key=G.p.char+'|'+id+'|'+lv,c=LVP3.pic.get(key);el.classList.add('v3');
  if(c)lvPaint(el,c);else{LVP3.jobs.push({el,id,lv,key,char:G.p.char,at:performance.now()});if(!LVP3.t)LVP3.t=setTimeout(lvDraw,0)}}
function lvPaint(el,c){const n=Math.min(LVP3.S,Math.round((el.clientWidth||64)*Math.min(2,window.devicePixelRatio||1)));el.width=el.height=n;const g=el.getContext('2d');g.imageSmoothingEnabled=true;g.imageSmoothingQuality='high';g.drawImage(c,0,0,n,n)}
function lvModel(j){const sp=SPECS[j.char],own=j.id===weaponOf(j.char),wc=j.id===sp.w?sp.wc:undefined,h=pv3State(j.char,.01).h[0];
  return PV3.pv.weapon(Object.assign(h,{uid:'shop',weapon:j.id,own,wc,wart:vxWeaponArt(j.id,wc,sp.s,j.lv),wl:j.lv,offArt:j.id==='shield'?vxWeaponArt('glowsword','#d9a22a',sp.s,j.lv):null,moving:false,atk:false}),LVP3.S,LVP3.back)}
function lvDraw(){LVP3.t=0;const t0=performance.now(),flat=j=>{j.el.classList.remove('v3');lvIcon(j.el,j.id,j.lv)};let idle=true;pv3Load();
  LVP3.jobs=LVP3.jobs.filter(j=>{if(!j.el.isConnected)return false;const r=j.el.getBoundingClientRect();if(!r.width||r.bottom<-150||r.top>innerHeight+150||performance.now()-t0>10)return true;if(PV3.failed){flat(j);return false}
    let c;if(PV3.pv)try{c=lvModel(j)}catch(e){console.warn('Weapon picture off',e);c=null}
    if(c===undefined){if(!j.flat&&performance.now()-j.at>1500){j.flat=1;flat(j)}return true}
    if(!c){flat(j);return false}
    idle=false;const k=document.createElement('canvas');k.width=k.height=LVP3.S;k.getContext('2d').drawImage(c,0,0);LVP3.pic.set(j.key,k);if(LVP3.pic.size>LVP3.keep)LVP3.pic.delete(LVP3.pic.keys().next().value);j.el.classList.add('v3');lvPaint(j.el,k);return false});
  if(LVP3.jobs.length)LVP3.t=setTimeout(lvDraw,idle?120:16)}
function weaponEffect(id,w){if(PIERCING_WEAPONS.has(id))return 'Shots pierce one additional enemy.';if(w.m==='shield')return 'Bash interrupts ordinary enemy wind-ups.';if(w.m==='heal')return 'A hit restores 2% life to one nearby ally, once per second.';return ''}
function weaponTier(n){return '<span class="weapon-tier"><span class="weapon-pips" aria-hidden="true">'+Array.from({length:MAX_WEAPON_TIER},(_,i)=>'<i class="'+(n>i?'on':'')+(n===i+1?' now':'')+'" style="--lv:'+LV_INK(i+1)+'"></i>').join('')+'</span><b>Level '+n+' of '+MAX_WEAPON_TIER+'</b></span>'}
/* a level's colour, light enough to read on the dark menu */
const LV_INK=n=>n===9?'#c98aff':n===8?'#ff6a7a':WEAPON_LV[n]?WEAPON_LV[n].a:'#c8bfa8';
/* One weapon in the Weapons tab: it now and at its next level, the ten looks to come, what it does, and the button (Z-222) */
function weaponCard(id,name,line,lv,gains,cost,gold,safe,o={}){const L=WEAPON_LV[lv],X=WEAPON_LV[lv+1],reason=upgradeReason(lv,safe,cost,gold),pic=(n,c,s)=>'<canvas class="'+c+'" width="'+s+'" height="'+s+'" data-icon="'+id+'" data-lv="'+n+'" aria-hidden="true"></canvas>';
  return '<div class="lv-card'+(o.on?' in-hand':'')+'" style="--lv:'+LV_INK(lv)+';--nx:'+LV_INK(Math.min(lv+1,MAX_WEAPON_TIER))+'"><div class="lv-head"><div class="lv-now">'+pic(lv,'lv-pic',96)+'</div><div class="lv-text"><strong>'+esc(name)+'</strong><b class="lv-name">'+(L?L.n:'Plain')+'</b><span>'+line+'</span>'+weaponTier(lv)+'<span>Now: '+gains(lv)+'</span>'+(o.effect?'<span class="weapon-effect">'+(lv>=2?'Effect: ':'From level 2: ')+o.effect+'</span>':'')+'</div>'+
    '<div class="lv-btns">'+(o.equip?'<button type="button" class="buy" data-weapon="'+id+'"'+(o.on?' disabled':'')+'>'+(o.on?'In hand':'Equip')+'</button>':'')+'<button type="button" class="buy" data-upgrade="'+(o.up||id)+'"'+(!safe||!cost||gold<cost?' disabled':'')+'>'+(cost?'Upgrade '+commas(cost)+' gold':'Highest level')+'</button></div></div>'+
    (X?'<div class="lv-next">'+pic(lv+1,'lv-pic small',64)+'<div><b>Next: level '+(lv+1)+', '+X.n+'</b><span>'+X.d+'</span><span>'+gains(lv+1)+'</span></div></div>':'')+
    '<div class="lv-row" role="list" aria-label="The ten levels">'+Array.from({length:MAX_WEAPON_TIER},(_,i)=>'<span role="listitem" class="lv-step'+(lv>i?' got':'')+(lv===i+1?' now':'')+'" style="--lv:'+LV_INK(i+1)+'" title="Level '+(i+1)+', '+WEAPON_LV[i+1].n+': '+esc(WEAPON_LV[i+1].d)+'">'+pic(i+1,'lv-pic tiny',48)+'<i>'+WEAPON_LV[i+1].n+'</i></span>').join('')+'</div>'+(reason?'<span class="weapon-reason">'+reason+'</span>':'')+'</div>'}
function upgradeReason(n,safe,cost,gold){if(!cost)return 'This is the highest level.';if(!safe)return 'Go to the safehouse or the barracks to upgrade.';if(gold<cost)return 'Need '+commas(Math.ceil(cost-gold))+' more gold.';return ''}
/* Keep the open progress menu in sync with authoritative online updates. */
let GM_TAB=null;/* the tab the menu was last drawn with */
function refreshProgressMenu(){const ov=$('ov'),scroll=ov.scrollTop,active=document.activeElement,key=active&&active.dataset&&(active.dataset.upgrade!==undefined?['upgrade',active.dataset.upgrade]:active.dataset.weapon!==undefined?['weapon',active.dataset.weapon]:active.dataset.skill!==undefined?['skill',active.dataset.skill]:active.dataset.boon!==undefined?['boon',active.dataset.boon]:null);renderMenu();ov.scrollTop=scroll;if(key){const b=[...$('card').querySelectorAll('[data-'+key[0]+']')].find(x=>x.dataset[key[0]]===key[1]);if(b&&!b.disabled)b.focus({preventScroll:true})}}
const SKILL_GROUPS=[['Offense',['power','aim','spell','crit']],['Defense',['guard','tough','mend','leech']],['Mobility and magic',['foot','focus']]];
const SKILL_VALUES={power:[8,'% damage'],aim:[8,'% damage'],spell:[10,'% damage'],guard:[12,'% shield armor'],mend:[10,'% self-healing'],tough:[6,'% maximum life'],foot:[2,'% move speed (cap 290)'],focus:[1,' mana per second'],crit:[1.5,'% critical chance'],leech:[.5,' life per hit']};
function skillValue(s,r){const v=SKILL_VALUES[s.id];return '+'+(Math.round(v[0]*r*10)/10)+v[1]}
function renderMenu(){if(G.relax){relaxMenu();return}
  const c=$('card'),p=G.p,tabs=G.pvp?[['controls','Controls'],['settings','Settings']]:[['quests','Quests'],['party','Party'],['skills','Skills'+(p.sp>0?' <i class="tab-n">'+p.sp+'</i>':'')],['weapons','Weapons'],['achievements','Achievements'],['gym','Gym'],['shop','Shop'],...(G.story?[]:[['travel','Travel']]),['controls','Controls'],['settings','Settings']],safe=G.p.nearSafe;
  if(G.pvp&&menuTab!=='controls')menuTab='settings';
  let body='';
  if(menuTab==='skills'){const aura=auraOf(p),team=TEAM_ABILITY[archKey(p.char)],boon=p.boonPending?'<div class="boons"><p class="mhead">Checkpoint boon: choose one for this run.</p><button class="boon" type="button" data-boon="wide"'+((p.runBoons.wide||0)>=3?' disabled':'')+'><strong>Safer dodge</strong><span>Longer dodge protection.</span></button><button class="boon" type="button" data-boon="opening"'+((p.runBoons.opening||0)>=3?' disabled':'')+'><strong>Longer opening</strong><span>Dodged brute attacks stay open longer.</span></button></div>':'';const ab=abilityOf(p);body=boon+(ab?'<p class="mhead">Ability (C): <b>'+abilityTitle(ab)+'</b> · '+ab.d+' '+ABILITY_HOW+'</p>':'')+'<p class="mhead">Team ability (P): <b>'+team.n+'</b> · '+team.d+'</p><p class="mhead">Aura: <b>'+aura.n+'</b> · '+aura.d+' for you and nearby allies.</p><p class="mhead">Element: <b>'+ELEMENT[p.char]+'</b>. Different players combine statuses for reactions; other pairs resonate. Alone, a second hit triggers weaker resonance.</p><p class="mhead">Skill points: <b>'+p.sp+'</b>. You earn 1 per level and 2 per boss.</p>'+SKILL_GROUPS.map(([name,ids])=>'<h3 class="skill-group">'+name+'</h3>'+ids.map(id=>{const s=SKILLS.find(x=>x.id===id),r=p.skills[id]||0,full=r>=s.max;return'<div class="mrow skill-row"><div><strong>'+s.n+'</strong><span>'+s.d+'</span><span>Now: '+skillValue(s,r)+(full?'':' · Next: '+skillValue(s,r+1))+'</span><span class="skill-progress" role="progressbar" aria-label="'+s.n+' rank" aria-valuemin="0" aria-valuemax="'+s.max+'" aria-valuenow="'+r+'"><i style="width:'+(100*r/s.max)+'%"></i></span></div><em>'+r+'/'+s.max+'</em><button type="button" class="buy" data-skill="'+s.id+'"'+(p.sp<=0||full?' disabled':'')+'>'+(full?'Max':p.sp<=0?'No points':'Train')+'</button></div>'}).join('')).join('')}
  else if(menuTab==='weapons'){const gold=Math.floor(p.gold),intro='<p class="mhead">Gold: <b>'+commas(gold)+'</b>. Every weapon has ten levels, each with its own look, and each costs more than the last. Upgrade at the safehouse or the barracks.</p>';
    if(kitOf(p)){const lv=upgradeLevel(p,'signature'),cost=upgradeCost(lv);body=intro+weaponCard('fists','Signature moves','Small, moderate and special moves',lv,n=>'Damage +'+Math.round((MELEE_UP[n]-1)*100)+'%',cost,p.gold,safe,{up:'signature'})}
    else body=intro+[p.weapon,...p.weapons.filter(id=>id!==p.weapon)].filter(id=>p.weapons.includes(id)).map(id=>{const w=WEAPONS[id],lv=upgradeLevel(p,id);return weaponCard(id,w.n,METHODS[w.m].n+' · power '+w.p,lv,n=>upgradeSummary(w,n),upgradeCost(lv),p.gold,safe,{on:id===p.weapon,equip:1,effect:weaponEffect(id,w)})}).join('')}
  else if(menuTab==='achievements'){const earned=ACHIEVEMENTS.filter(a=>(p.achievements||{})[a.id]).length,view=G.swarm&&p.swarmSave?Object.assign({},p.swarmSave,{achievements:p.achievements,swarmBest:p.swarmBest}):p;body='<p class="mhead">'+earned+' / '+ACHIEVEMENTS.length+' unlocked · Story progress is for this run. Some teamwork goals require multiplayer.</p>'+[...new Set(ACHIEVEMENTS.map(a=>a.group))].map(group=>'<h3 class="skill-group">'+group+'</h3>'+ACHIEVEMENTS.filter(a=>a.group===group).map(a=>{const done=!!(p.achievements||{})[a.id],value=Math.min(a.goal,achievementValue(view,a));return '<div class="achievement-card'+(done?' earned':'')+'"><span class="medal" aria-hidden="true">'+(done?'★':'◇')+'</span><div><strong>'+a.n+'</strong><span>'+a.d+'</span></div><em>'+(done?'Unlocked':value+' / '+a.goal)+'</em></div>'}).join('')).join('')}
  else if(menuTab==='quests')body='<div class="gm-quests" id="gmq">'+questHtml()+'</div>';
  else if(menuTab==='party')body=partyHtml();
  else if(menuTab==='controls')body='<div class="gm-keys">'+(touchMode?'<p class="mhead">Drag on the left of the screen to move. You aim the way you move, and an attack finds an enemy that way. Drag anywhere else on the picture to move the view; it stays where you leave it. In third and first person you aim where you look. Hold Attack to charge. The camera button changes the view. Talk, weapon, special and light are under the three dots. Tap the map for the large one, and your picture for your skills.</p>'+actionHtml():actionHtml()+'<h3 class="skill-group">Every key</h3>'+csKeyList(CS_KEYS.concat([['N','Large map and your pin'],['U','Unstuck, back to the haven'],['H','Hop in or out'],['Enter','Chat with your team'],['Shift Enter','Chat with everybody in a match'],['M','Sound'],['Esc','Pause']]))+'<h3 class="skill-group">In the third-person view (V)</h3>'+csKeyList(CS_POV))+'</div>';
  else if(menuTab==='settings')body=setRows('quality').concat(setRows('sound')).map(setRowHtml).join('')+setVols()+'<div class="settings-actions">'+(touchMode?'<button class="ghost" type="button" data-setting="phoneq" title="Low is faster and saves battery. Full is sharper.">Phone graphics: '+(phoneLow()?'Low':'Full')+'</button><button class="ghost" type="button" data-setting="fps" aria-pressed="'+fpsOn()+'">Speed meter '+(fpsOn()?'on':'off')+'</button>':'')+(coarsePointer()?'':'<button class="ghost" type="button" data-setting="shape" title="Widescreen keeps the picture 16 to 9, with black above and below on a taller screen.">Picture: '+(wideOn?'Widescreen 16:9':'Fill the screen')+'</button><button class="ghost" type="button" data-setting="fps" aria-pressed="'+fpsOn()+'">Speed meter '+(fpsOn()?'on':'off')+'</button>')+'<button class="ghost" type="button" data-setting="unstuck" title="Get out of a wall, back to the haven">Unstuck</button>'+(canFullscreen?'<button class="ghost" type="button" data-setting="fsbtn">'+(fsEl()?'Exit fullscreen':'Fullscreen')+'</button>':'')+'<button class="ghost" type="button" data-setting="fx3btn">'+esc($('fx3btn').textContent)+'</button>'+(coarsePointer()?'':'<button class="ghost" type="button" data-setting="voxfx" aria-pressed="'+(voxFx()==='enhanced')+'" title="Voxel graphics only. Enhanced adds ray-traced shade, sun shadows and water reflections, and needs a stronger graphics card.">Voxel: '+(voxFx()==='enhanced'?'Enhanced':'Standard')+'</button>'+'<button class="ghost" type="button" data-setting="voxlvl" title="Automatic makes the voxel picture lighter when this device is too slow for it.">Graphics level: '+VOX_LVL_N[voxLvl()]+(voxLvl()==='auto'?' ('+voxLvlNow()+')':'')+'</button>'+(voxFx()==='enhanced'?'<button class="ghost" type="button" data-setting="voxq" title="Low, Medium, High and Max turn on more effects. Changing one below makes it Custom.">Quality: '+voxQLabel()+'</button>':''))+'<button class="ghost" type="button" data-setting="tphd" aria-pressed="'+tpHd()+'" title="How third person looks. HD is smooth, with soft shadows. Voxel keeps the block look and runs faster.">Third person: '+(tpHd()?'HD':'Voxel')+'</button>'+(smHave()?'<button class="ghost" type="button" data-setting="smooth" title="Falcon EX, Pixie and June as smooth 3D figures, or as they were">New bodies: '+(SMOOTH_BODIES.on?'on':'off')+'</button>':'')+'<button class="ghost" type="button" data-setting="shake" aria-pressed="'+abilShake+'">Ability shake '+(abilShake?'on':'off')+'</button><button class="ghost" type="button" data-setting="vxcam" title="Voxel graphics only. Phones keep the isometric camera.">Camera: '+(vxCamIso?'Isometric':'Follow')+'</button><button class="ghost" type="button" data-setting="cammotion" aria-pressed="'+(camMotion!=='full')+'">Camera motion: '+({calm:'Calm',full:'Full',reduced:'Reduced'}[camMotion]||'Calm')+'</button></div>'+(touchMode?'<label class="set-range"><span>Look sensitivity, third and first person: <b>'+Math.round(POV_SENS.k*100)+'%</b></span><input type="range" data-range="povsens" min="'+POV_SENS.min*100+'" max="'+POV_SENS.max*100+'" step="5" value="'+Math.round(POV_SENS.k*100)+'"></label>':coarsePointer()?'':'<label class="set-range"><span>Mouse sensitivity, third person: <b>'+Math.round(POV_SENS.k*100)+'%</b></span><input type="range" data-range="povsens" min="'+POV_SENS.min*100+'" max="'+POV_SENS.max*100+'" step="5" value="'+Math.round(POV_SENS.k*100)+'"><em>[ and ] change it while you play</em></label>')+(!coarsePointer()&&voxFx()==='enhanced'?(()=>{const on=voxFeats();return'<p class="mhead">Enhanced voxel effects · '+voxQLabel()+'</p><div class="settings-actions vxfx">'+VXFX_FEATS.map(([k,n])=>'<button class="ghost" type="button" data-vxfeat="'+k+'" aria-pressed="'+on.has(k)+'">'+n+(on.has(k)?' on':' off')+'</button>').join('')+'</div>'})():'');
  else if(!safe)body='<p class="mhead">Go to the green safehouse marker to use the '+(menuTab==='gym'?'gym':menuTab==='shop'?'shop':'travel board')+'. Follow its dot on the mini map.</p>';
  else if(menuTab==='gym'){body='<p class="mhead">Gold: <b>'+Math.floor(p.gold)+'</b>. Training is permanent and gets more expensive.</p>'+GYM.map(g=>{const r=p.train[g.id]||0,cost=gymCost(r);return'<div class="mrow"><div><strong>'+g.n+'</strong><span>'+g.d+'</span></div><em>'+r+' done</em><button type="button" class="buy" data-gym="'+g.id+'"'+(p.gold<cost?' disabled':'')+'>'+cost+' gold</button></div>'}).join('')}
  else if(menuTab==='shop')body=shopHtml(p);
  else{body='<p class="mhead">'+(netOn()&&!netIsHost()?'Only the room host can change stage.':'Replay any unlocked stage to train.')+'</p>'+STAGES.map((s,i)=>{const n=i+1,locked=n>p.maxStage;return'<div class="mrow"><div><strong>Stage '+n+': '+s.n+'</strong><span>Boss: '+(locked?'unknown':(s.label||s.boss))+'. Recommended level '+recLevel(n)+'.</span></div><em>'+(n<=p.beaten?'Cleared':locked?'Locked':'Open')+'</em><button type="button" class="buy" data-go="'+n+'"'+(locked||n===G.stage||(netOn()&&!netIsHost())?' disabled':'')+'>'+(n===G.stage?'Here':'Go')+'</button></div>'}).join('')}
  c.classList.add('gm');const S1=p.s||{},num=(t,a,b,k)=>'<div style="--c:'+k+'"><span>'+t+'</span><b>'+(t==='Next level'?Math.ceil(a):Math.min(Math.round(b),Math.max(0,Math.ceil(a))))+' / '+Math.round(b)+'</b><i><u style="width:'+clamp(a/b,0,1)*100+'%"></u></i></div>';
  /* the menu is drawn afresh after each buy or upgrade, here or when the server has answered: the button that had the keyboard keeps it, and the page
     stays where it was scrolled to (owner 2026-12-24: "everytime they hit upgrade, it goes up automatically"). Another tab starts at its top */
  const at=document.activeElement,hk=at&&c.contains(at)?['shop','skill','gym','upgrade','weapon'].find(k=>at.dataset[k]!==undefined):null,had=hk&&at.dataset[hk];
  const same=GM_TAB===menuTab,scr=['.mlist','.tabs','.gm-main'].map(s=>{const e=c.querySelector(s);return e&&(same||s==='.tabs')?[s,e.scrollTop,e.scrollLeft]:null}),ovT=same?$('ov').scrollTop:0,cT=same?c.scrollTop:0;GM_TAB=menuTab;
  c.innerHTML='<aside class="gm-side"><div class="gm-me">'+(smRound(p)||smMatch(p.char)&&smFace(p.char)?'<canvas class="gm-face" id="gmface" width="256" height="256" aria-hidden="true"></canvas>':'<i style="'+cardStyle(p.char)+'"></i>')+'<div><b>'+esc(fullName(p.char))+'</b><span>Level '+p.lvl+' · '+commas(Math.floor(p.gold))+' gold</span></div></div><nav class="tabs" aria-label="Menu">'+tabs.map(t=>'<button class="tab" type="button" data-m="'+t[0]+'" aria-pressed="'+(menuTab===t[0])+'">'+t[1]+'</button>').join('')+'</nav><div class="gm-nums">'+num('Life',p.hp,S1.maxHp,PV_COL.hp)+num('Mana',p.mana,S1.maxMana,PV_COL.mana)+num('Stamina',stamNow(p),stamMax(p),PV_COL.stam)+num('Next level',p.xp,xpNeed(p.lvl),'#f3f5f8')+'</div></aside>'+
    '<section class="gm-main"><header class="gm-goal"><div><h2>'+esc(G.pvp?VERSUS.modes[G.pvp.m].n+': '+STAGES[G.stage-1].n:G.swarm?'The Swarm':G.story?storyTitle():'Stage '+G.stage+': '+STAGES[G.stage-1].n)+'</h2><p>'+esc(G.pvp?pvpAim(G.pvp.m,G.pvp.goal):hudGoal())+'</p></div>'+(canFullscreen?'<button class="ghost fsmenu" type="button" data-fs>'+(fsEl()?'Exit fullscreen':'Fullscreen')+'</button>':'')+'</header><div class="mlist">'+body+'</div><div class="btnrow"><button class="go" id="go" type="button">Back to the game</button><button class="ghost" id="tomenu" type="button">'+(G.pvp?'Leave the match':'Return to main menu')+'</button></div></section>';
  smMenuFace();for(const q of scr)if(q){const e=c.querySelector(q[0]);if(e){e.scrollTop=q[1];e.scrollLeft=q[2]}}$('ov').scrollTop=ovT;c.scrollTop=cT;
  {const q=$('gmq');if(q)q.onclick=ev=>{const b=ev.target.closest('button');if(!b)return;questClick(b);setTimeout(()=>{if(G.mode==='menu'&&menuTab==='quests')renderMenu()},b.dataset.q==='accept'?150:0)}}
  c.querySelectorAll('[data-tp]').forEach(b=>b.onclick=()=>{setMode('play');doAct('tp',+b.dataset.tp)});
  c.querySelectorAll('[data-icon]').forEach(el=>lvShow(el,el.dataset.icon,+el.dataset.lv||0));
  c.querySelectorAll('[data-boon]').forEach(b=>b.onclick=()=>{if(netOn())netAct('boon',b.dataset.boon);else{chooseBoon(b.dataset.boon);renderMenu()}});
  c.querySelectorAll('[data-upgrade]').forEach(b=>b.onclick=()=>{if(netOn())netAct('upgrade',b.dataset.upgrade);else{upgradeWeapon(b.dataset.upgrade);renderMenu()}});
  c.querySelectorAll('[data-weapon]').forEach(b=>b.onclick=()=>{if(netOn())netAct('weapon',b.dataset.weapon);else{equipWeapon(b.dataset.weapon);renderMenu()}});
  c.querySelectorAll('[data-setting]').forEach(b=>b.onclick=async()=>{if(b.dataset.setting==='shape')setWide(!wideOn);else if(b.dataset.setting==='smooth')smSwitch(!SMOOTH_BODIES.on);else if(b.dataset.setting==='fps')store.set('dayrim-fps',fpsOn()?'':'1');else if(b.dataset.setting==='phoneq')setPhoneQ(phoneLow()?'full':'low');else if(b.dataset.setting==='unstuck'){setMode('play');doAct('unstuck');return}else if(b.dataset.setting==='fx3btn')await gfxNext();else if(b.dataset.setting==='shake'){abilShake=!abilShake;store.set('dayrim-shake',abilShake?'1':'')}else if(b.dataset.setting==='voxfx')setVoxFx(voxFx()==='enhanced'?'standard':'enhanced');else if(b.dataset.setting==='voxq')voxQNext();else if(b.dataset.setting==='voxlvl')setVoxLvl(VOX_LVLS[(VOX_LVLS.indexOf(voxLvl())+1)%4]);else if(b.dataset.setting==='tphd')setTpHd(!tpHd());else if(b.dataset.setting==='vxcam'){vxCamIso=!vxCamIso;store.set('dayrim-vxcam',vxCamIso?'iso':'follow')}else if(b.dataset.setting==='cammotion'){camMotion=CAM_MOTIONS[(CAM_MOTIONS.indexOf(camMotion)+1)%3];store.set('dayrim-cammotion',camMotion)}else $(b.dataset.setting).click();if(G.mode==='menu'&&menuTab==='settings')renderMenu()});
  c.querySelectorAll('[data-range="povsens"]').forEach(r=>r.oninput=()=>{povSens(+r.value/100);r.parentNode.querySelector('b').textContent=Math.round(POV_SENS.k*100)+'%'});
  c.querySelectorAll('[data-vxfeat]').forEach(b=>b.onclick=()=>{toggleVoxFeat(b.dataset.vxfeat);if(G.mode==='menu'&&menuTab==='settings')renderMenu()});
  if(menuTab==='settings')setWire(c,()=>{if(G.mode==='menu'&&menuTab==='settings')renderMenu()});
  $('tomenu').onclick=G.pvp?vsLeave:returnToMenu;
  c.querySelectorAll('[data-m]').forEach(b=>b.onclick=()=>{menuTab=b.dataset.m;sfx('menu');renderMenu()});c.querySelectorAll('[data-fs]').forEach(b=>b.onclick=()=>{toggleFullscreen();setTimeout(()=>{if(G.mode==='menu')renderMenu()},300)});
  c.querySelectorAll('[data-skill]').forEach(b=>b.onclick=()=>{if(netOn()){netAct('skill',b.dataset.skill);return}const skill=SKILLS.find(s=>s.id===b.dataset.skill);if(!skill||p.sp<=0||(p.skills[skill.id]||0)>=skill.max)return;p.sp--;p.skills[skill.id]=(p.skills[skill.id]||0)+1;sfx('learn');recalc();writeSave();renderMenu()});
  c.querySelectorAll('[data-gym]').forEach(b=>b.onclick=()=>{if(netOn()){netAct('gym',b.dataset.gym);return}const id=b.dataset.gym,cost=gymCost(p.train[id]||0);if(p.gold<cost)return;p.gold-=cost;p.train[id]=(p.train[id]||0)+1;sfx('train');recalc();writeSave();renderMenu()});
  c.querySelectorAll('[data-shop]').forEach(b=>b.onclick=()=>{if(netOn()){netAct('shop',b.dataset.shop);return}const s=SHOP.find(x=>x.id===b.dataset.shop),cost=shopCost(s);if(p.gold<cost||p[s.id]>=9)return;p.gold-=cost;p[s.id]++;sfx('buy');dirty();writeSave();renderMenu()});
  c.querySelectorAll('[data-go]').forEach(b=>b.onclick=()=>{if(G.swarm){addLog('Travel is closed during the Swarm.');return}if(netOn()){netAct('travel',+b.dataset.go);setMode('play');return}enterStage(+b.dataset.go);p.hp=p.s.maxHp;p.mana=p.s.maxMana;setMode('play')});
  $('go').onclick=()=>{writeSave();setMode('play')};
  if(had){const n=c.querySelector('[data-'+hk+'="'+had+'"]');if(n&&!n.disabled)n.focus({preventScroll:true})}
}

/* the shop (owner request 2026-12-24: "re-draw all potions and its display on menu shops"): each potion large on its own lit shelf, what it does, how many of the nine
   you carry, and the price in coins. On phones a card lies on its side. One that was just bought hops (SHOP_HAD: how many you had when the shop was last drawn) */
const SHOP_HAD={p:null};
function shopHtml(p){const was=SHOP_HAD.p===p?Object.assign({},SHOP_HAD):null,coin='<img alt="" src="'+potUrl('coin')+'">';SHOP_HAD.p=p;
  return'<p class="mhead shop-h"><b aria-label="'+Math.floor(p.gold)+' gold">'+coin+commas(Math.floor(p.gold))+'</b><span>You can carry up to 9 of each.</span></p><div class="shop">'+SHOP.map((s,i)=>{const cost=shopCost(s),have=p[s.id]||0,full=have>=9,miss=Math.ceil(cost-p.gold),art=POT_OF[s.id],got=was&&have>was[s.id];SHOP_HAD[s.id]=have;
    return'<article class="pot'+(got?' got':'')+'" style="--c:'+POT_COL[art]+'">'+(touchMode?'':'<kbd title="Press '+(i+1)+' to use it">'+(i+1)+'</kbd>')+'<div class="pot-p"><img alt="" src="'+potUrl(art)+'"></div><div class="pot-t"><strong>'+s.n+'</strong><span>'+s.d+'</span></div><div class="pot-n" role="img" aria-label="You carry '+have+' of 9">'+Array.from({length:9},(_,k)=>'<i'+(k<have?' class="on"':'')+'></i>').join('')+'<em>'+have+' / 9</em></div>'+
      '<button type="button" class="buy" data-shop="'+s.id+'" aria-label="'+(full?s.n+': you carry 9 already':'Buy '+s.n+' for '+cost+' gold'+(miss>0?', '+miss+' gold short':''))+'"'+(full||miss>0?' disabled':'')+'>'+(full?'Full':coin+cost)+'</button><small>'+(full?'You carry all you can':miss>0?'Need '+miss+' more gold':'')+'</small></article>'}).join('')+'</div>'}
const fpsOn=()=>store.get('dayrim-fps')==='1';
/* the party in the menu: everyone, how they are, and the way to them */
function partyHtml(){const me=G.p,cd=Math.ceil(me.tpT||0);return(G.mp&&net.code?'<p class="mhead">Room <b>'+esc(net.code)+'</b> · Hope <b>'+(G.hope??0)+' / '+(G.hopeMax??0)+'</b> · Difficulty ×'+partyScale().difficulty+' · Spent '+(G.hopeSpent||0)+'</p>':'')+[me,...G.players.filter(q=>q!==me)].map(q=>{const st=partyStatus(q)[0],mx=(q.s&&q.s.maxHp)||1;
  return'<div class="mrow gm-p"><i style="'+(smFace(q.char)?'aspect-ratio:1;border-radius:50%;'+vsFace(q.char):cardStyle(q.char))+'"></i><div><strong>'+esc((q===me?'You · ':q.pname&&!q.ai?q.pname+' · ':'')+fullName(q.char)+(q.ai?' (AI)':''))+'</strong><span>Level '+(q.lvl||1)+' · '+esc(archOf(q.char).n)+' · Life '+Math.min(Math.round(mx),Math.max(0,Math.ceil(q.hp)))+' / '+Math.round(mx)+(st?' · '+esc(st):'')+'</span></div><em></em>'+(q===me?'<span></span>':'<button type="button" class="buy" data-tp="'+(q.id||1)+'"'+(canTeleportTo(me,q)?'':' disabled')+'>'+(cd?'Teleport in '+cd+'s':'Teleport')+'</button>')+'</div>'}).join('')+(G.players.length<2?'<p class="mhead">You are alone. Add AI teammates in the character menu, or play online with friends.</p>':'')}
/* what the round buttons at bottom right are, with their keys */
function actionHtml(){const p=G.p,ab=abilityOf(p),tm=TEAM_ABILITY[archKey(p.char)],L=[['LMB',pvWeapon(p)||pvIcon('fist'),WEAPONS[p.weapon].n,'Attack. Hold to charge.'],['RMB',pvIcon('shield'),'Shield','Hold to block.'],ab&&['C',pvIcon('rune',ab.col||spellCol(p.char,'orb')),abilityTitle(ab),ab.d],['Z',pvIcon('heal'),'Heal','Costs 22 mana.'],tm&&['P',pvIcon('team'),tm.n,tm.d],['B',pvIcon('ult',ultOf(p)[1]),ultOf(p)[0],'When the ring round it is full.'],['1',pvIcon('potion'),'Potion',p.potions+' held'],['2',pvIcon('fast'),'Fast pill',(p.fast||0)+' held'],['3',pvIcon('pill'),'Magic pill',(p.magic||0)+' held'],['4',pvIcon('tonic'),'Stamina tonic',(p.stamina||0)+' held']].filter(Boolean);
  return'<h3 class="skill-group">The round buttons</h3><div class="gm-acts">'+L.map(([k,i,n,d])=>'<div><i>'+(i?'<img alt=""'+(i.fit?' class="art"':'')+' src="'+i.toDataURL()+'">':'')+'</i><div><strong>'+esc(n)+'</strong><span>'+esc(d)+'</span></div>'+(touchMode?'':'<kbd>'+(k==='LMB'?'Click':k==='RMB'?'Right click':k)+'</kbd>')+'</div>').join('')+'</div>'}

/* ---------- Quests panel (K): the stage goal and this stage's side quests. Track picks what the HUD follows ---------- */
const qpanel=$('qpanel'),questBtn=$('questbtn');let qFocus=null,qTimer=null;
const trackId=()=>store.get('dayrim-track')||'main';
function setTrack(id){store.set('dayrim-track',id);renderQuests()}
/* J: follow the next side quest that is not followed yet, then the stage goal, then nothing ("no quest track", owner request 2026-12-10),
   then the first side quest again. One key, no panel (owner request 2026-12-02). The quest's name and what it asks show for a moment; the light, the arrow and the HUD line follow it at once. */
let trackNote=null;
function trackNext(){if(!G||!G.w)return;const side=(G.side||[]).filter(q=>q.st!==2),ids=side.map(q=>q.id).concat('main','off'),cur=trackId();
  const i=ids.indexOf(cur),id=ids[(i<0?-1:i===ids.length-1?-1:i)+1],q=side.find(x=>x.id===id),d=q&&sideDef(id);if(id==='off')qlLast=cur;setTrack(id);sfx('menu');qlHtml='';
  if(id==='off'){trackNote={t:performance.now(),a:'Not following any quest',b:'Press J to follow one again'};return}
  if(!side.length){trackNote={t:performance.now(),a:'No side quests left here',b:'Following the stage goal'};return}
  trackNote=q?{t:performance.now(),a:'Following: '+d.title,b:q.st===0?'Talk to '+d.giver+' to take this quest':sideTask(id),n:(ids.indexOf(id)+1)+' of '+side.length+' side quests'}:{t:performance.now(),a:'Following: stage goal',b:G.story?storyTitle():objNow()?objLine(objNow()):'Defeat the '+foeWord()}}
function questHtml(){const n=G.stage,cur=objNow&&objNow(),tid=trackId();
  const steps=[],swarm=!!G.swarm;if(swarm)steps.push(esc(qlGoal()));else if(G.story)steps.push(esc(G.story&&storyTitle?storyTitle():'Story'));else{if(cur)steps.push([esc(objLine(cur)),G.gate.open]);else steps.push(['Defeat '+foeWord()+' '+Math.min(G.killsStage,quota(n))+'/'+quota(n),G.gate.open]);
    if(n>=SHADE.from)steps.push(['Defeat your shade at the gate',!!G.shadeDone]);steps.push(['Slay '+esc(STAGES[n-1].label||STAGES[n-1].boss),false])}
  let h='<section class="qp-sec'+(tid==='main'?' on':'')+'"><h3>'+(swarm?'The Swarm':'Stage goal')+'</h3><p>'+esc(swarm?'Hold out for as many waves as you can.':STAGE_GOAL[n]||'')+'</p><ul>'+steps.map(s=>Array.isArray(s)?'<li'+(s[1]?' class="ok"':'')+'>'+(s[1]?'✓ ':'')+s[0]+'</li>':'<li>'+s+'</li>').join('')+'</ul><div class="qp-row"><button type="button" data-q="track" data-id="main" aria-pressed="'+(tid==='main')+'">Track</button></div></section>';
  const side=G.side||[];if(!side.length)h+='<p class="qp-sec">No side quests here.</p>';
  for(const q of side){const d=sideDef(q.id);if(!d)continue;const on=tid===q.id&&q.st!==2,st=q.st===2?'Done':q.st===1?'Under way':'Not started',prog=q.st===1&&q.need>1?' · '+Math.floor(q.have)+'/'+q.need+(q.kind==='hold'?'s':''):'';
    const btns=(q.st===0?'<button class="go" type="button" data-q="accept" data-id="'+q.id+'">Accept</button>':'')+(q.st!==2?'<button type="button" data-q="track" data-id="'+q.id+'" aria-pressed="'+on+'">Track</button>':'');
    // the buttons sit beside the title, so they are always in view without scrolling
    h+='<section class="qp-sec'+(on?' on':'')+(q.st===2?' done':'')+(qFocus===q.id||(qGlow&&qGlow.id===q.id)?' focus':'')+'" id="qp-'+q.id+'"><div class="qp-head"><div><h3>'+esc(d.title)+'</h3><div class="who">'+esc(d.giver)+'</div></div><div class="qp-row">'+btns+'</div></div><div class="st">'+st+prog+'</div><p>'+d.story.map(esc).join(' ')+'</p><p class="task">'+esc(sideTask(q.id))+'</p><div class="rw">Reward: '+sidePay(d)+' gold, XP'+(d.loot?' and treasure':'')+'</div></section>'}
  return h}
function renderQuests(){if(qpanel.hidden||!G||!G.w)return;const h='<div class="qp-top"><h2>Quests</h2><button type="button" data-q="close">Close</button></div>'+questHtml();
  if(h!==qpanel._html){qpanel._html=h;qpanel.innerHTML=h}if(qFocus){const el=$('qp-'+qFocus);if(el)el.scrollIntoView({block:'nearest'});qFocus=null}}
/* Light up one quest: its panel entry is shown for a few seconds once the talk is over */
let qGlow=null;
function questGlow(id){qGlow={id,wait:1}}
function questGlowStep(){if(!qGlow||G.mode!=='play')return;if(qGlow.wait){const id=qGlow.id;qGlow.wait=0;qGlow.until=performance.now()+5200;const d=sideDef(id);if(d)trackNote={t:performance.now(),a:d.title,b:sideTask(id)};qGlow=null;return}else if(performance.now()>qGlow.until){qGlow=null;if(!qpanel.matches(':hover'))toggleQuests(false)}}
/* the quests are a page of the full-screen menu (owner 2026-12-23) */
function toggleQuests(open,focus){if(!focus&&(open===undefined||open)){if(G.mode==='play'){menuTab='quests';setMode('menu')}return}if(!focus)qGlow=null;const show=open===undefined?qpanel.hidden:open;qpanel.hidden=!show;qpanel._html='';questBtn.setAttribute('aria-expanded',String(show));if(focus)qFocus=focus;clearInterval(qTimer);if(show){renderQuests();qTimer=setInterval(()=>{if(G.mode!=='play')toggleQuests(false);else renderQuests()},500)}}
qpanel.addEventListener('click',ev=>{const b=ev.target.closest('button');if(b)questClick(b)});
function questClick(b){const a=b.dataset.q,id=b.dataset.id;
  if(a==='close')toggleQuests(false);else if(a==='track')setTrack(id);else if(a==='accept'){doAct('quest',id);store.set('dayrim-track',id);setTimeout(renderQuests,60)}}
questBtn.onclick=()=>toggleQuests();$('bm-close').onclick=()=>bigMap(false);$('bm-unpin').onclick=()=>{doAct('pin',null);sfx('lock')};$('bm-map').addEventListener('click',bigMapPin);$('trackbtn').onclick=()=>{trackNext();$('trackbtn').blur()};
/* ---- The quest list (VOXEL_CAMERA_PLAN C1, owner request 2026-12-07) ----
   Under the party panel on the left: the stage goal first, then each side quest that is not done (a finished one shows ✓ for
   10 s). Click a quest to follow it: the path on the map, the arrow and the light go there. Click it again to stop following. The
   header button turns following off and on for everything ('off' is kept in dayrim-track; objTargets and the guide then show
   nothing). Folded, only the followed quest shows; phones start folded and a boss fight folds it. A page element, like the
   party panel, so clicks on it never reach the game and never fire an attack. What you follow is your own; no server change. */
const qlist=$('qlist');let QLIST_H=0,qlHtml='',qlFold=null,qlBoss=null,qlLast='main';const qlDone={},QL_DONE=10000;
const trackOff=()=>store.get('dayrim-track')==='off';
function qlGoal(){const S=G.swarm,cur=objNow&&objNow(),q=quota(G.stage);
  return S?(S.over?'Run ended · wave '+S.wave:S.breakT>0?'Wave '+S.wave+' · next in '+Math.ceil(S.breakT)+'s':'Wave '+S.wave+' · '+S.left+' left'):G.boss?'Defeat '+G.boss.name:G.shadeUp?'Defeat your shade':G.gate.open?'Boss gate open':G.story?storyTitle():cur?objLine(cur):'Defeat '+foeWord()+' '+Math.min(G.killsStage,q)+'/'+q}
function qlState(q,d){if(q.st===2)return'✓ Done';if(q.st===0)return'Talk to '+d.giver;const n=Math.floor(q.have);return q.kind==='hold'?'Hold the ring '+n+'/'+q.need+'s':q.need>1?(d.item?d.item+' ':'')+n+'/'+q.need:({rescue:'Find: ',bounty:'Defeat: '}[q.kind]||'')+(d.item||'')}
function qlRows(){const now=performance.now(),rows=[{id:'main',t:G.story?'Story':G.swarm?'The Swarm':G.boss?'Boss fight':'Stage goal',s:qlGoal()}];
  for(const q of G.side||[]){const d=sideDef(q.id);if(!d)continue;if(q.st===2){if(!qlDone[q.id])qlDone[q.id]=now;if(now-qlDone[q.id]>QL_DONE)continue}else delete qlDone[q.id];rows.push({id:q.id,t:d.title,s:qlState(q,d),done:q.st===2})}
  return rows}
function drawQuestList(x,y,w,scale=1,offY=0){const el=qlist;QLIST_H=0;if(!el)return 0;if(!G||!G.p||!G.w||G.mode!=='play'){if(!el.hidden)el.hidden=true;return 0}
  if(qlFold===null)qlFold=!!touchMode;if(G.boss&&qlBoss!==G.boss){qlBoss=G.boss;qlFold=true}if(!G.boss)qlBoss=null;
  const off=trackOff(),tid=trackId(),rows=qlRows(),live=rows.some(r=>r.id===tid&&!r.done),on=r=>!off&&(r.id===tid||(r.id==='main'&&!live));
  const h='<div class="ql-head"><b>Quests</b><button type="button" data-ql="track" aria-pressed="'+!off+'" title="Follow quests with the path on the map and the arrow">Tracking '+(off?'off':'on')+'</button><button type="button" data-ql="fold" aria-expanded="'+!qlFold+'" aria-label="'+(qlFold?'Show all quests':'Fold the quest list')+'">'+(qlFold?'▸':'▾')+'</button></div>'+
    '<div class="ql-rows">'+rows.map(r=>'<button type="button" class="ql-row'+(on(r)?' on':'')+(r.done?' done':'')+'" data-ql="row" data-id="'+esc(r.id)+'" aria-pressed="'+on(r)+'"><b>'+esc(r.t)+'</b><span>'+esc(r.s)+'</span></button>').join('')+'</div>';
  if(h!==qlHtml){qlHtml=h;const box=el.querySelector('.ql-rows'),top=box?box.scrollTop:0;el.innerHTML=h;const nb=el.querySelector('.ql-rows');if(nb)nb.scrollTop=top}
  el.classList.toggle('fold',!!qlFold);el.classList.toggle('none',!!qlFold&&!rows.some(on));
  QLIST_H=hudPanel(el,x,y,w,scale,offY);return QLIST_H}
/* Chat (owner request 2026-12-10; see-through with white letters, and team and all apart, 2026-12-24). Enter opens it and sends, Escape closes it.
   In a match with sides there are two: Enter writes to your team, Shift and Enter to everybody, and Tab or the word before the line changes it. A Free
   for All has no teams, and a co-op room is one team, so those have one. The server passes each line on to whom it is for; alone, lines stay on your own
   screen. Lines fade after a while unless the box is open, and are always shown escaped. */
const chatEl=$('chat'),chatLog=$('chat-log'),chatIn=$('chat-in'),CHAT_UI={keep:30,show:6,fade:20};let CHAT_H=0,chatLines=[],chatHtml='',chatSolo=false;
let chatTo='team';const chatBoth=()=>!!G&&!!G.pvp&&G.pvp.m!=='ffa',chatNow=()=>chatBoth()?chatTo:G&&G.pvp?'all':'team',CHAT_N={team:'Team',all:'All'};
function chatSwitch(k){if(chatBoth())chatTo=k||(chatTo==='team'?'all':'team');chatHtml='';chatWord()}
function chatWord(){const b=$('chat-to'),k=chatNow(),two=chatBoth(),h=touchMode?'Tap to chat':two?k==='team'?'To your team (Tab: all)':'To everybody (Tab: team)':G&&G.pvp?'To everybody':'To your team';if(b){if(b.textContent!==CHAT_N[k])b.textContent=CHAT_N[k];if(b.hidden===two)b.hidden=!two}if(chatIn.placeholder!==h)chatIn.placeholder=h}
function chatAdd(n,s,me,sys,to){chatLines.push({n:String(n||''),s:String(s||''),me:!!me,sys:!!sys,to:to==='all'||to==='team'?to:'',t:performance.now()});if(chatLines.length>CHAT_UI.keep)chatLines.shift();chatHtml=''}
const chatReset=()=>{chatLines=[];chatHtml='';chatSolo=false};
const chatTyping=()=>!!chatIn&&document.activeElement===chatIn;
function chatSend(){const s=chatIn.value.replace(/\s+/g,' ').trim().slice(0,120);chatIn.value='';if(!s)return;
  if(netOn()&&net.inRoom){netSend({t:'chat',s,to:chatNow()});return}chatAdd('You',s,true);if(!chatSolo){chatSolo=true;chatAdd('','Only you see this. Play online to chat with your party.',false,true)}}
function chatOpen(all){if(!chatEl||chatEl.hidden)return;chatSwitch(all?'all':'team');keys.clear();sprintKey=false;mouse.left=mouse.right=false;chatIn.focus()}
function drawChat(x,y,w,scale=1,offY=0){const el=chatEl;CHAT_H=0;if(!el)return 0;if(!G||!G.p||!G.w||G.mode!=='play'){if(!el.hidden){el.hidden=true;if(chatTyping())chatIn.blur()}return 0}
  const now=performance.now(),typing=chatTyping(),show=chatLines.filter(l=>typing||now-l.t<CHAT_UI.fade*1000).slice(-CHAT_UI.show);
  const h=show.map(l=>'<div class="ch-line'+(l.sys?' sys':'')+(l.me?' me':'')+'">'+(l.to&&chatBoth()?'<i>'+CHAT_N[l.to]+'</i> ':'')+(l.n?'<b>'+esc(l.n)+'</b> ':'')+esc(l.s)+'</div>').join('');
  if(h!==chatHtml){chatHtml=h;chatLog.innerHTML=h;chatLog.hidden=!h;chatLog.scrollTop=chatLog.scrollHeight}el.classList.toggle('typing',typing);chatWord();
  CHAT_H=hudPanel(el,x,y,w,scale,offY);return CHAT_H}
if(chatIn){// keys typed here never reach the game
  chatIn.addEventListener('keydown',ev=>{ev.stopPropagation();if(ev.code==='Escape'){ev.preventDefault();chatIn.blur()}else if(ev.code==='Tab'&&chatBoth()){ev.preventDefault();chatSwitch()}});chatIn.addEventListener('keyup',ev=>ev.stopPropagation());
  chatIn.addEventListener('focus',()=>{keys.clear();sprintKey=false;chatHtml=''});chatIn.addEventListener('blur',()=>{chatHtml=''});
  $('chat-form').addEventListener('submit',ev=>{ev.preventDefault();chatSend();chatIn.blur()});
  // the word before the line: a press on it must not take the keys away from the line
  $('chat-to').addEventListener('pointerdown',ev=>ev.preventDefault());$('chat-to').addEventListener('click',()=>{chatSwitch();chatIn.focus()})}
if(qlist)qlist.addEventListener('click',ev=>{const b=ev.target.closest('button');if(!b)return;b.blur();const a=b.dataset.ql;
  if(a==='fold')qlFold=!qlFold;
  else if(a==='track'){if(trackOff())setTrack(qlLast||'main');else{qlLast=trackId();setTrack('off')}sfx('menu')}
  else if(a==='row'){const id=b.dataset.id;if(!trackOff()&&trackId()===id){qlLast=id;setTrack('off')}else{qlLast=id;setTrack(id)}sfx('menu')}
  qlHtml=''});
/* If the character art arrives after the character screen is drawn (slow connection, or the PNG fallback), draw it again */
ATLAS.addEventListener('load',()=>{try{if(document.querySelector('#card .rc'))renderSelect()}catch(e){}});{const pe=$('party');if(pe)pe.addEventListener('click',ev=>{const b=ev.target.closest('[data-tp]');if(!b||b.disabled)return;b.blur();doAct('tp',+b.dataset.tp)})}{const ub=$('unstuckbtn');if(ub)ub.onclick=()=>{ub.blur();doAct('unstuck')}}{const hb=$('hopbtn');if(hb)hb.onclick=()=>{hb.blur();if(hb.dataset.climb)climbGo();else doAct('ride')}}
const onTower=()=>!!G.p&&(G.p.fz>0||!!G.p.cl),nearGiver=()=>G.p&&!onTower()&&(G.props||[]).find(o=>(o.k||o.kind)==='sq_giver'&&Math.hypot(o.x-G.p.x,o.y-G.p.y)<46);
/* The hold-to-charge tiers, as shown in character details */
const QUICK_TEXT={
 Prodigy:'Bat swings hit +1 and push back, and every third hit sparks (+2). Hold to charge: blue (1.2 s) a quick swing, +2 with a push, green (2 s hold) a slide through everybody ahead, +4, red (4 s hold) a full spin with the bat, +7 to all around with a harder push.',
 'Blood Reaper':'Wide scythe swings hit +2. Hold to charge, and whoever is hit bleeds: blue (1.2 s) +3 and bleeding for 2 s, green (2 s hold) +5 and 3 s, red (4 s hold) a full circle, +8 and 4 s.',
 'Chrono Thief':'Clockwork shots hit +1 and slow a little; keep firing for 2 s and attack speed goes +2. Hold to charge: blue (1.2 s) a cog, +3, green (2 s hold) a clock hand, +4, that slows for 2 s, red (4 s hold) an hourglass that breaks where you aim, +6, and slows all near it for 3 s.',
 'Soul Stealer':'Ghosts from the lantern hit +1 and slow. Hold to charge: blue (1.2 s) one bigger ghost, +2, green (2 s hold) two, +4, red (4 s hold) three ghosts that bite all around, +6, and hold for 1 s.',
 Phantom:'Ghost orbs hit +1 and go through every enemy. Hold to charge: blue (1.2 s) a cold touch ahead, +2, that slows, green (2 s hold) a bigger orb through a whole line, +4, and slow for 2 s, red (4 s hold) a scream all around, +5, and they hit 30% weaker for 3 s.',
 Druid:'Thorns hit +1 and poison for 2 s. Hold to charge: blue (1.2 s) a thorn whip, +2, green (2 s hold) roots that hold one enemy for 1 s, +3, red (4 s hold) flowers all around, +5, and friends near get 10% life.',
 'Swarm Queen':'Bees hit +1 and poison for 2 s. Hold to charge: blue (1.2 s) 3 bees, +2, green (2 s hold) 6 bees, +4, and poison for 3 s, red (4 s hold) the hive bursts and bees sting all near, +5.',
 'Mirror Jester':'Everything you do hits twice as hard (+2). Hold for Broken Mirror: shards fly out and come back to you, cutting both ways. Blue (1.2 s) throws 3, green (2 s hold) 5, red (4 s hold) 7.',
 Firefighter:'Fire axe hits +2. Hold to charge: blue (1.2 s) +4, green (2 s hold) +6, red (4 s hold) +10.',
 Voidwalker:'Basic shots open a small void that pushes enemies back (+1). Hold to charge a void area at your aim: blue +1, green (2 s hold) +2, red (4 s hold) +3 and scares enemies for 1 s.',
 'Shadow Monarch':'Sword hits steal life (+1, 10% of the damage). Hold to charge: blue +1 dmg and +1 life steal, green (2 s hold) +2 and +2, red (4 s hold) +5 dmg and +4 life steal.',
 Detective:'Gun shots hit +1 and push back; keep firing for 2 s and attack speed goes +2. Hold to charge: blue (1.2 s) +3, green (2 s hold) +4, red (4 s hold) +7, all with a heavy push, and on red you roll aside.',
 Ranger:'Arrows hit +1 and push back; keep firing for 2 s and attack speed goes +2. Hold to charge: blue (1.2 s) +3, green (2 s hold) +4, red (4 s hold) +7, all with a heavy push, and red empowers your next shots (+4) for 4 s.',
 Inventor:'Ray gun shots hit +1 and slow enemies; keep firing for 2 s and attack speed goes +2. Hold to charge: blue (1.2 s) +2 with a push and a slow, green (2 s hold) +4 with a harder push and slow, red (4 s hold) a green-blue ray beam (+5) through every enemy in a line, slowing them.',
 Vigilante:'A wide hook sweep that hits +1 and pushes back; keep attacking for 2 s and attack speed goes +2. Hold to charge: blue (1.2 s) +2 with +1 reach, green (2 s hold) +4 with +2 reach, red (4 s hold) +7 with +4 reach and a heavy push.',
 Patriot:'Wind punches that shoot hit +1 and push back; keep punching for 2 s and attack speed goes +2. Hold to charge three big gusts that go through enemies and push them back: blue (1.2 s) is the charged attack, green (2 s hold) hits twice as hard, red (4 s hold) four times as hard.',
 Necromancer:'Green fire from the skull staff hits +1, and every kill gives back 3% life. Hold to charge a soul beam: blue (1.2 s) +2, green (2 s hold) a longer beam, +4, red (4 s hold) goes through everyone, +6, and gives back 5% life.',
 'Mecha Tyrant':'His claw hits +2. Hold to charge: blue (1.2 s) one rocket fist flies out and comes back (+3), green (2 s hold) both fists, which push back (+5), red (4 s hold) both fists explode (+8) and throw enemies back (+3).',
 Cyborg:'Metal fists hit +2 at short reach. Hold to charge: blue (1.2 s) a charged punch (+3), green (2 s hold) a shock punch (+5) that stuns for half a second, red (4 s hold) both fists hit the ground: +8 all around you and a stun of 1 second.',
 Guardian:'Sword swings behind the shield hit +1 and taunt the enemy. Hold to charge: blue (1.2 s) Shield Slam, a close cone that stuns (×1.5); green (2 s hold) Bulwark Wave, a long cone that throws enemies back (×2.5); red (4 s hold) Judgement, a holy ring that stuns and taunts everything around you (×4).',
 'Soul Forger':'Hammer hits +1 and splash molten sparks on enemies next to the target. Hold to charge: blue (1.2 s) Anvil Slam, a ring around you (+2); green (2 s hold) Molten Fissure, a burning line ahead (+3); red (4 s hold) Anvil Fall, an anvil crushes your aim and stuns (+5).',
 Exorcist:'Swings of the censer hit +1, and each one that strikes gives you and friends near you 2% life. Hold to charge: blue (1.2 s) a ring of smoke (+1) that gives friends near you 5% life, green (2 s hold) a bigger one (+2) that gives 10%, red (4 s hold) a golden bell that rings all around you (+5) and gives 15%.',
 'Plague Doctor':'The needle hits +1 and poisons for 2 seconds. Hold to charge a thrown syringe that works on the first one in its way, enemy or hurt friend: blue (1.2 s) +1, or 5% life, green (2 s hold) +3, or 10% life. Red (4 s hold) throws the green flask, which breaks where you aim: +5 to enemies and 15% life to friends near it.',
 'Ash Shaman':'The burning root staff hits +1 and burns for 2 seconds. Hold to charge: blue (1.2 s) throws a hot ember (+2), green (2 s hold) raises a cloud of ash ahead (+3) that slows for 2 seconds, red (4 s hold) a circle of fire around you (+5) that gives friends in it 10% life.',
 'Cyber Priest':'Throws pages of light from afar that hit +1. Hold to charge: blue (1.2 s) a bigger page (+1) and 5% life for the nearest friend, green (2 s hold) +3 and 10% life, red (4 s hold) a cross of light from above where you aim (+5) and 10% life for all friends near you.',
 Pyromancer:'Fire bolts hit +1 and set enemies ablaze for 3 s. Hold to charge: blue (1.2 s) Flame Wave, a cone of fire (×2); green (2 s hold) Fire Wall, the wave plus burning ground (×3); red (4 s hold) Flame Pillar at your aim that stuns (×5).',
 Gunslinger:'No charged attack: hold attack to keep firing the sawed-off shotgun in a combo of three blasts, ×2, ×2 and ×3, then it starts again. Shots push back, and after 2 s of steady fire attack speed goes +2.',
 Sage:'White spells hit +1 and push back; keep casting for 2 s and attack speed goes +2 and the push +2. Hold to charge a beam: blue (1.2 s) +3, green (2 s hold) +4, red (4 s hold) +6, and red also slows every enemy near you for 3 s.',
 Beastmaster:'His spear thrusts straight ahead, farther than a sword reaches but in a narrow line. Hold to charge Spear Flurry, quick thrusts in a fan: blue (1.2 s) 3, green (2 s hold) 5 and harder, red (4 s hold) 7 and hardest. While his spirit wolf is out, the first hold puts him on its back instead.',
 'Void Empress':'Basic shots open a void that pushes enemies back (+2). Hold to charge a void area at your aim: blue +2, green (2 s hold) +4, red (4 s hold) +5 and scares enemies for 2 s.'};
/* AI teammates for single play: none, +1, +2 or +3, remembered on this device */
const mates=()=>clamp(+(store.get('dayrim-mates')||0)|0,0,3);
function quickAttackText(n){if(QUICK_TEXT[n])return QUICK_TEXT[n];if(n==='Chronomancer')return 'Hold to charge a time-stop fan. Blue (1.2 s) freezes enemies hit for '+CHRONO.stop[1]+' s, green (2 s hold) for '+CHRONO.stop[2]+' s, red (4 s hold) for '+CHRONO.stop[3]+' s, and frozen enemies take '+CHRONO.bonus*100+'% more from you. Basic shots rewind enemies two steps.';
  return 'Hold to charge. Blue (1.2 s) is the charged attack, green (2 s hold) hits twice as hard, red (4 s hold) four times as hard.'}
/* Input. Online, actions go to the server. Alone, they run here. */
/* ---- The Ranger's trick arrows: the choice on the screen (owner requests 2026-12-16 and 2026-12-26) ----
   The rules keep the choice (p.aq in game.js), so here it is only shown: three arrows for the 2 seconds, the marked one lit, and the time that is left under them.
   E, or C again (on a phone the Ability button), goes on to the next. The mouse stays with the game. */
const PICK={el:null,i:-1};
const PICK_INFO={fire:['Fire','Burns'],ice:['Ice','Slows'],poison:['Poison','Keeps hurting']};
function pickShow(){const p=G&&G.p,q=p&&G.mode==='play'&&p.aq,el=PICK.el;if(!q){if(el&&!el.hidden){el.hidden=true;PICK.i=-1}return}
  if(!el){const e=PICK.el=document.createElement('div');e.id='arrowpick';e.className='arrowpick';e.setAttribute('role','status');e.innerHTML=ARROW_KINDS.map(k=>'<div class="ap" style="--c:rgb('+ARROWS[k].col+')"><svg viewBox="0 0 40 40" aria-hidden="true"><path d="M6 34 L30 10 M30 10 l-9 1 M30 10 l-1 9 M6 34 l5-1 M6 34 l1-5"/></svg><b>'+PICK_INFO[k][0]+'</b><span>'+PICK_INFO[k][1]+'</span></div>').join('')+'<div class="ap-note"></div><i class="ap-bar"><u></u></i>';$('screen').appendChild(e)}
  const e=PICK.el;if(e.hidden||PICK.i<0){e.hidden=false;e.querySelector('.ap-note').textContent=touchMode?'Tap Ability for the next arrow':'Press E for the next arrow'}if(PICK.i!==q.k){PICK.i=q.k;[...e.querySelectorAll('.ap')].forEach((b,i)=>b.classList.toggle('on',i===q.k))}
  e.querySelector('u').style.width=(clamp(q.t/KITNUM.Ranger.pick,0,1)*100).toFixed(1)+'%'}
const LOCAL_ACT={pin:v=>setPin(G.p,v),jump:()=>doJump(),climb:()=>doClimb(),gun:()=>gunUse(),bunk:()=>doBunk(),sit:()=>doSit(),holster:()=>doHolster(),piece:v=>doPiece(v),quest:v=>sideAccept(v),unstuck:()=>doUnstuck(),ride:()=>doRide(),tp:v=>doTeleport(v),dash:()=>doDash(),ult:()=>doUlt(),team:()=>doTeam(),special:()=>doMove('special'),ability:()=>doAbility(),arrow:()=>arrowNext(G.p),perk:()=>doPerk(),use:()=>doUse(),heal:()=>doHeal(),potion:()=>usePotion(),fast:()=>useFast(),magic:()=>useMagic(),tonic:()=>useTonic(),cycle:d=>cycleWeapon(d)};
/* Name shown in menus: Ability → what using it does. How to use it is the same for everyone. */
const RIDE_FX=new Set(['truck','bat','aegis','wolf','shade','lasso','cyborg','raise','titan','magnet']),abilityTitle=ab=>ab.use?ab.n+' → '+ab.use:ab.n,ABILITY_HOW='Press C to ready it, then click to use it (on touch, tap Ability again). C again cancels; for buffs and grabs it fires the finisher.';
function doAct(n,v){if(G.mode==='play'&&counting()&&n!=='light')return;if(G.p&&(G.p.deadT>0||G.p.respawnT>0||G.p.cl&&!CLIMB_OK.has(n)))return;if(n==='ability')touchAim=null;if(netOn())netAct(n,v);else LOCAL_ACT[n](v)}
/* Screen point → world point; the voxel preview's isometric camera has its own mapping */
function scrPt(cx,cy){const r=canvas.getBoundingClientRect(),x=cx-r.left,y=cy-r.top;if(vxOn())return vxUnproject(x,y);return{x:G.cam.x+(x-W/2)/zoom,y:G.cam.y+(y-H/2)/zoom}}
function screenToWorld(ev){return scrPt(ev.clientX,ev.clientY)}
function trackMouse(ev){const w=screenToWorld(ev);mouse.x=w.x;mouse.y=w.y;mouse.sx=ev.clientX;mouse.sy=ev.clientY}
function setTouch(on){if(touchMode===on)return;resetTouch();touchMode=on;resize();$('touch').hidden=!(on&&G.mode==='play');$('screen').classList.toggle('touch-playing',on&&G.mode==='play');$('screen').classList.toggle('fingers',on)}
/* A click that starts and ends between two frames, or a second click right after the first, still counts */
function stepTaps(f){const tap=mouse.tap,p=G.p,was=mouse.left;mouse.tap=false;if(tap){if(!was)mouse.left=true;else if(p&&p.holdT>0&&!(p.chg>0))p.holdT=0}f();if(tap&&!was&&mouse.left)mouse.left=false}
/* The buttons. A move reports them too, but now and then one of its reports says "up" while the button is still held (owner, 2026-12-16:
   a held shot "frequently disrupted"), so a move only presses; letting go needs a button-up, or three moves in a row that agree. */
let BTN_UP=0;
function mouseButtons(ev,move){if(G.mode!=='play')return;const l=!!(ev.buttons&1),r=!!(ev.buttons&2);
  if(move){if(l||r||!(mouse.left||mouse.right)){BTN_UP=0}else if(++BTN_UP<3)return;}else BTN_UP=0;
  if(l&&!mouse.left)mouse.tap=true;if(G.relax&&exHero()){if(!touchMode&&G.mode==='play'){if(l&&!mouse.left)exHit(0);else if(r&&!mouse.right)exHit(1)}}else if(G.relax&&(r&&!mouse.right||l&&!mouse.left&&G.relax.bike.rider))relaxBell();mouse.left=l;mouse.right=r}
/* Touch screens, the same in every kind of graphics (owner 2026-12-23 and 24): the stick is the lower left of the picture, and a finger anywhere else on it
   turns the view in third and first person, and so does a finger that holds Attack or Shield. From above it does nothing: you stay in the middle of the
   picture, as in Relax mode, so the right side can be touched freely (owner 2026-12-31; from 2026-12-24 until then it slid the view away and left you
   under the buttons). From above the sight belongs to the left hand: it stands ahead of you, the way the stick last went.
   Turning has some weight in a fight (owner 2026-12-31, after playing on a phone: "make it turning a bit heavy, so can control the attacks"), the same for
   melee, guns and magic. TURN: from above the sight comes round softly (ease, a second) and at most so fast (max, radians a second); in third and first
   person a finger turns the view less (look) and it comes to rest more slowly (rest, seconds); busy: how much of all that is left while you attack.
   A flick of the stick is still turned to the end. Walking is as quick as ever, and a mouse turns as before.
   lookAt: the last place of each such finger, one entry longer for a button; LOOK_K: how far it turns, against the same way with a mouse */
const lookAt=new Map(),LOOK_K=2.1,CUR={dead:.25,out:150,help:.35,abil:.6,reach:420};
const TURN={ease:11,max:8,busy:.6,look:.78,rest:.045},turnBusy=()=>{const p=G.p;return !!p&&(touchHold.slash||p.atkT>0)},lookK=()=>G.relax?LOOK_K:LOOK_K*TURN.look*(turnBusy()?TURN.busy:1);
const stickAt=(x,y)=>x<W*.45&&y>H*.3;
function lookDrag(ev){const q=lookAt.get(ev.pointerId);if(!q)return false;const x=ev.clientX,y=ev.clientY;
  if(tpWant()){const k=lookK();tpLook((x-q[0])*k,(y-q[1])*k)}
  q[0]=x;q[1]=y;return true}
const lookEnd=id=>lookAt.delete(id);
/* the sight over a place in the world */
function sightAt(x,y){const r=canvas.getBoundingClientRect(),q=vxOn()?vxScreen(x,y,18/* as vxUnproject */):{x:(x-G.cam.x)*zoom+W/2,y:(y-G.cam.y)*zoom+H/2};mouse.sx=r.left+q.x;mouse.sy=r.top+q.y}
/* While the Chrono Thief's ring is out (Stolen Time), the sight rides on it, at its outermost edge (owner 2026-12-31), or as far that way as the picture
   goes (edge: how far it stays from its border, in pixels) */
const ringOut=p=>p.abil&&p.abil.fx==='stolen'?KITNUM['Chrono Thief'].stolen.r:0;
function sightIn(edge=30){const r=canvas.getBoundingClientRect(),x=mouse.sx-r.left,y=mouse.sy-r.top;return x>=edge&&x<=W-edge&&y>=edge&&y<=H-edge}
/* once a frame from above: the sight goes along ahead of the hero. An attack or an ability goes to an enemy near that way (a thumb points less finely than a mouse) */
function curStep(dt=1){const p=G.p,C=touchCur;if(!p)return;if(C.G!==G){C.G=G;C.a=p.face||0}C.on=!G.relax;if(!C.on)return;if(C.a!==C.was)C.to=C.a;/* another view has set it */
  if(!p.cl){const v=moveVec();if(Math.hypot(v.x,v.y)>CUR.dead)C.to=Math.atan2(v.y,v.x);const d=wrapA(C.to-C.a),k=turnBusy()?TURN.busy:1,m=TURN.max*k*dt;C.a=Math.abs(d)<.01?C.to:wrapA(C.a+clamp(d*(1-Math.exp(-TURN.ease*k*dt)),-m,m))}C.was=C.a;
  const base=Math.min(CUR.out,Math.min(W,H)*.3/zoom),R=ringOut(p),at=d=>{mouse.x=p.x+Math.cos(C.a)*d;mouse.y=p.y-(R?0:aimLift(p))+Math.sin(C.a)*d;sightAt(mouse.x,mouse.y)};C.d=C.d===undefined?base:C.d+((R||base)-C.d)*(1-Math.exp(-14*dt));if(Math.abs(C.d-(R||base))<.5)C.d=R||base;
  at(C.d);if(C.d>base)for(let d=C.d;d>base&&!sightIn();)at(d=Math.max(base,d-12));
  const f=p.abil?curFoe(p,C.a,CUR.abil):touchHold.slash||p.atkT>0?curFoe(p,C.a,CUR.help):null;if(f){mouse.x=f.x;mouse.y=f.y-aimLift(p)}}
function curFoe(p,a,help){let b=null,bd=help;for(const e of G.enemies){if(e.dead||e.fleshDown||e.scrapDown||concealed(e,p))continue;const d=dist(e,p);if(d>CUR.reach)continue;const q=Math.abs(wrapA(Math.atan2(e.y-p.y,e.x-p.x)-a))-Math.atan((e.r||14)/Math.max(d,20))+d/CUR.reach*.1;if(q<bd&&los(e,p)){bd=q;b=e}}return b}
canvas.addEventListener('pointerdown',ev=>{if(mapTap(ev)||faceTap(ev)){ev.preventDefault();return}if(ev.pointerType==='touch'){setTouch(true);if(G.mode!=='play')return;const r=canvas.getBoundingClientRect();povWake();const lx=ev.clientX-r.left,ly=ev.clientY-r.top;if(joy.on||!stickAt(lx,ly)){lookAt.set(ev.pointerId,[ev.clientX,ev.clientY]);try{canvas.setPointerCapture(ev.pointerId)}catch(e){}return}{joy.on=true;joy.id=ev.pointerId;joy.ox=lx;joy.oy=ly;joy.dx=joy.rx=0;joy.dy=joy.ry=0;const el=$('joystick');el.style.left=joy.ox+'px';el.style.top=joy.oy+'px';el.firstElementChild.style.transform='';el.hidden=false;canvas.setPointerCapture(ev.pointerId)}return}
  setTouch(false);let ask=false;/* third person: the click that asks for the mouse is an attack too */if(tpWant()){if(G.mode==='play'&&!tpLocked()&&tpCanLock()){tpLock();ask=true}if(!tpLocked())tpFree(ev.clientX,ev.clientY)}else trackMouse(ev);mouseButtons(ev);if(G.mode==='play'&&!tpLocked()&&!ask)try{canvas.setPointerCapture(ev.pointerId)}catch(e){}});
canvas.addEventListener('pointermove',ev=>{if(ev.pointerType==='touch'){if(lookDrag(ev))return;if(joy.on&&ev.pointerId===joy.id){const r=canvas.getBoundingClientRect(),dx=ev.clientX-r.left-joy.ox,dy=ev.clientY-r.top-joy.oy,m=Math.max(1,Math.hypot(dx,dy)),k=Math.min(1,m/46);sprintKey=m>SPRINT.drag;$('joystick').classList.toggle('sprint',sprintKey);joy.dx=joy.rx=dx/m*k;joy.dy=joy.ry=dy/m*k;$('joystick').firstElementChild.style.transform='translate('+joy.dx*46+'px,'+joy.dy*46+'px)';/* the knob follows the thumb; the voxel camera turns only the direction sent to the game */joyTurn()}return}if(tpWant()){if(tpLocked())tpLook(ev.movementX,ev.movementY);else tpFree(ev.clientX,ev.clientY)}else trackMouse(ev);mouseButtons(ev,true)});
const up=ev=>{if(ev.pointerType==='touch'){lookEnd(ev.pointerId);if(ev.pointerId===joy.id){sprintKey=false;$('joystick').classList.remove('sprint');joy.on=false;joy.id=null;joy.dx=0;joy.dy=0;$('joystick').hidden=!mobileLand();joyHome()}return}if(ev.type!=='lostpointercapture')mouseButtons(ev)};
canvas.addEventListener('click',faceClick);canvas.addEventListener('pointerleave',()=>{TP.cx=null});canvas.addEventListener('pointerup',up);canvas.addEventListener('pointercancel',up);canvas.addEventListener('lostpointercapture',up);canvas.addEventListener('contextmenu',e=>{e.preventDefault();/* a Mac's Ctrl and click is a right click, but the button it reports is the left one */if(e.ctrlKey&&G.relax)relaxBell()});canvas.addEventListener('wheel',e=>{if(G.mode!=='play')return;e.preventDefault();doAct('cycle',e.deltaY>0?1:-1)},{passive:false});
const GAME_CODES=new Set(['Tab','Space','ArrowUp','ArrowDown','ArrowLeft','ArrowRight']);
addEventListener('keydown',ev=>{if(ev.metaKey||ev.ctrlKey||ev.altKey)return;
  if(ev.code==='KeyL'&&!ev.repeat&&ev.target.tagName!=='INPUT'){toggleFullscreen();return}
  if(splashOn()){if((ev.code==='Enter'||ev.code==='Space')&&!ev.repeat){ev.preventDefault();leaveSplash()}return}
  if(relaxIntroOn()){relaxIntroKey(ev);return}
  if(clayOn()){if(!ev.repeat)clayKey(ev);return}
  if(exWinOn()){exWinKey(ev);return}if(ev.code==='KeyP'&&!ev.repeat&&G.mode==='play'&&G.relax&&exCalm())return;
  if(modesOn()){if(ev.code==='Escape'&&!ev.repeat){const b=$('mdpanel').querySelector('.mp-back');if(b)b.click();else toTitle()}return}
  if(G.mode==='talk'){if(ev.target.closest&&ev.target.closest('.dlg-opt,.dlg-skip'))return;if(ev.code==='Escape')dlgSkip();else if(['Space','Enter','KeyF','KeyE'].includes(ev.code)&&!ev.repeat){ev.preventDefault();dlgNext()}return}
  if(bigMapOn()){if((ev.code==='Escape'||ev.code==='KeyN')&&!ev.repeat){ev.preventDefault();bigMap(false)}return}
  if(ev.code==='Escape'&&!qpanel.hidden){toggleQuests(false);return}
  /* G uses the perk and P the team ability (owner 2027-01-01, they were the other way round); Escape pauses, and P still ends a pause */if(ev.code==='Escape'||ev.code==='KeyP'&&(G.mode!=='play'||G.relax)){if(G.mode==='play'){setMode('pause');return}if(G.mode==='pause'||G.mode==='menu'){writeSave();setMode('play');return}}
  if(G.mode==='menu'&&(ev.code==='KeyT'||ev.code==='KeyO'||ev.code==='KeyK')){writeSave();setMode('play');return}
  if(G.mode==='play'&&(ev.code==='Enter'||ev.code==='NumpadEnter')&&!ev.repeat&&chatEl&&!chatEl.hidden){ev.preventDefault();chatOpen(ev.shiftKey);return}
  if(G.mode!=='play')return;if(GAME_CODES.has(ev.code))ev.preventDefault();if(ev.repeat)return;keys.add(ev.code);
  if(G.relax&&relaxKey(ev))return;
  if(ev.code==='KeyF'&&G.story&&storyAct())return;
  if(ev.code==='KeyJ'){trackNext();return}
  if(ev.code==='KeyK'){toggleQuests();return}
  if(ev.code==='KeyN'){bigMap(true);return}
  if(ev.code==='KeyU'){doAct('unstuck');return}
  if(ev.code==='KeyH'){doAct('ride');return}
  if(ev.code==='KeyF'){const g=!G.story&&!counting()&&nearGiver();if(g){giverTalk(g);return}if(!nearDowned())toggleTorch()}
  if((ev.code==='BracketLeft'||ev.code==='BracketRight')&&tpWant())povSens(POV_SENS.k+(ev.code==='BracketLeft'?-1:1)*POV_SENS.step,true);
  if(ev.code==='KeyM')toggleSound();
  // third person: Space jumps and a quick tap of Shift dodges (holding Shift still runs); elsewhere Space dodges as before
  /* Shift and Space together dodge the way you are going (owner request 2026-12-22, b9), in third and first person; Space alone jumps */if(ev.code==='Space'&&!ev.repeat){const combo=tpWant()&&sprintKey&&!G.p.cl;if(combo)shiftAt=-1e9;doAct(!combo&&(tpWant()||onTower())&&!G.p.rideWith?'jump':'dash')}
  if(ev.code==='ShiftLeft'||ev.code==='ShiftRight'){sprintKey=true;if(!ev.repeat)shiftAt=performance.now()}
  if(ev.code==='KeyG')doAct('perk');if(ev.code==='KeyB')doAct('ult');if(ev.code==='KeyV')cycleCam();if(ev.code==='KeyX')doAct('special');if(ev.code==='KeyC'&&!(ev.repeat&&G.p.aq))doAct('ability');if(ev.code==='KeyP')doAct('team');if(ev.code==='KeyQ'&&!ev.repeat)povQ();if(ev.code==='KeyZ')doAct('heal');if(ev.code==='KeyE'&&!ev.repeat){if(G.p.aq)doAct('arrow');else interact()}if(ev.code==='Tab'){ev.preventDefault();doAct('cycle',ev.shiftKey?-1:1)}
  if(ev.code==='Digit1')doAct('potion');if(ev.code==='KeyF'&&netOn())netAct('revive',true);if(ev.code==='Digit2')doAct('fast');if(ev.code==='Digit3')doAct('magic');if(ev.code==='Digit4')doAct('tonic');
  if(ev.code==='KeyT'){if(G.pvp){setMode('pause');return}menuTab=G.p.sp>0?'skills':'quests';setMode('menu')}
  if(ev.code==='KeyR')doAct('holster');
  if(ev.code==='KeyO'&&G.p.nearSafe&&!G.pvp){menuTab='shop';setMode('menu')}});
let shiftAt=0;
addEventListener('keyup',ev=>{keys.delete(ev.code);if(ev.code==='ShiftLeft'||ev.code==='ShiftRight'){sprintKey=false;if(tpWant()&&G.mode==='play'&&!G.relax&&performance.now()-shiftAt<POV_TAP)doAct('dash')}if(ev.code==='KeyF'&&netOn())netAct('revive',false)});
addEventListener('blur',()=>{keys.clear();sprintKey=false;resetTouch();mouse.left=mouse.right=false;if(G&&G.mode==='play'&&!window.__botOn&&!netOn())setMode('pause')});
/* Phones (2026-12-24). Switching to another app doesn't always send 'blur': the game pauses and saves, and the sound stops, when the page is hidden (a phone may
   close it while it is away). The screen stays lit while you play, and a long press never opens the browser's own menu */
let wakeOn=null;
function wakeKeep(){const want=touchMode&&!!G&&G.mode==='play'&&!document.hidden;if(want===!!wakeOn||!navigator.wakeLock)return;if(want){wakeOn=1;navigator.wakeLock.request('screen').then(l=>{if(wakeOn!==1){l.release().catch(()=>{});return}wakeOn=l;l.addEventListener('release',()=>{if(wakeOn===l)wakeOn=null})},()=>{wakeOn=null;wakeNo=performance.now()})}else{const l=wakeOn;wakeOn=null;if(l&&l.release)l.release().catch(()=>{})}}
let wakeNo=-1e9;setInterval(()=>{if(performance.now()-wakeNo>30000)wakeKeep()},2000);
document.addEventListener('visibilitychange',()=>{if(!touchMode)return;if(document.hidden){keys.clear();resetTouch();if(G&&G.mode==='play'&&!window.__botOn&&!netOn())setMode('pause');if(G&&!netOn()){if(G.story&&!G.story.over)storyWrite();writeSave()}if(ac)ac.suspend().catch(()=>{})}else if(ac&&ac.state!=='running')ac.resume().catch(()=>{});wakeKeep()});
$('screen').addEventListener('contextmenu',e=>{if(touchMode&&!(e.target.closest&&e.target.closest('input,textarea')))e.preventDefault()});
function toggleSound(){muted=!muted;store.set('dayrim-mute',muted?'1':'');$('sound').textContent=muted?'Sound off':'Sound on';titleMusic();menuMusic();caveSong();gameAmbience();stageSong();nightSong();fallRoar()}
/* Menu music and the browse sounds. The files are the owner's, from ASSETS/audio, converted by tools/make_sfx.sh. */
const SOUND_BUF={},SOUND_WAIT={};let browseSrc=null;
/* Sounds load in priority order: the title song and menu music first, then the browse sounds and start line, then everything else */
const SOUND_FIRST=['heroBrowse','villainBrowse','an_start','an_relax'];
/* The long songs and loops (phones, 2026-12-24). Everything unpacked at once took 570 MB, enough for a phone's browser to throw the page out, and 19 MB
   of download before the title. Each of these now loads when it is first wanted (longBuf), and when more than LONG_MAX of them is held the ones
   wanted longest ago are let go; what is playing stays. Phones unpack them at 32 kHz, two thirds of the size. */
const SND_BIG=new Set(['titleSong','menu','tm1','tm2','tm3','mus_night','mus_boss','mus_flybike','ambA','ambB','wx_wind','wx_snow','wx_rain_low','wx_rain_medium','wx_rain_high']),LONG_AT={},LONG_NO={},LONG_MAX={phone:90e6,pc:320e6};
const longPlaying=k=>!!ambGains[k]||frontKey===k||k===NIGHT.k&&!!nightSrc||!!caveSrc&&caveSrc.k===k||!!bossMus&&bossMus.k===k,longSize=b=>b.length*b.numberOfChannels*4;
function longBuf(k){const now=performance.now(),b=SOUND_BUF[k];LONG_AT[k]=now;if(!b&&ac&&SOUND_WAIT[k]!==-1&&!(now-LONG_NO[k]<15000)){SOUND_WAIT[k]=-1;queueAudio(SOUND_CLIPS[k],b=>{soundLoaded(k,b);longTidy()},()=>{SOUND_WAIT[k]=0;LONG_NO[k]=performance.now()},touchMode?32000:0)}return b}
function longTidy(){let n=0;const at=k=>longPlaying(k)?Infinity:LONG_AT[k]||0;[...SND_BIG].filter(k=>SOUND_BUF[k]).sort((a,b)=>at(b)-at(a)).forEach(k=>{n+=longSize(SOUND_BUF[k]);if(n>LONG_MAX[touchMode?'phone':'pc']&&!longPlaying(k)&&performance.now()-LONG_AT[k]>3000)delete SOUND_BUF[k]})}
function soundLoaded(k,b){SOUND_BUF[k]=b;if(k.startsWith('an_')&&SOUND_WAIT[k]>0&&performance.now()-SOUND_WAIT[k]<900){SOUND_WAIT[k]=0;announce(k.slice(3))}if(FRONT_KEYS.includes(k))frontMusic();else if(k==='ambA'||k==='ambB')gameAmbience();else if(SOUND_WAIT[k]>0&&performance.now()-SOUND_WAIT[k]<900)playSound(k);SOUND_WAIT[k]=0}
function loadSounds(){if(!ac)return;const ks=Object.keys(SOUND_CLIPS).sort((a,b)=>{const ia=SOUND_FIRST.indexOf(a),ib=SOUND_FIRST.indexOf(b);return(ia<0?99:ia)-(ib<0?99:ib)});
  ks.forEach(k=>{if(SND_BIG.has(k)||SOUND_BUF[k]||SOUND_WAIT[k]===-1)return;SOUND_WAIT[k]=SOUND_WAIT[k]||-1;queueAudio(SOUND_CLIPS[k],b=>soundLoaded(k,b),()=>{SOUND_WAIT[k]=0})})}
/* A browse sound cuts off the one before it, so clicking quickly through cards doesn't pile up */
/* Villain browse is twice the hero browse level, at the owner's request. Its loudest point stays below clipping (about -1.7 dB). */
const SOUND_VOL={heroBrowse:.8,villainBrowse:1.6};
function playSound(k,v=SOUND_VOL[k]||.8){if(muted||!ac)return;const b=SOUND_BUF[k];if(!b){if(SOUND_WAIT[k]===-1)SOUND_WAIT[k]=performance.now();return}
  try{if(browseSrc)browseSrc.stop()}catch(e){}try{const s=ac.createBufferSource(),g=ac.createGain();s.buffer=b;g.gain.value=v;s.connect(g).connect(mainOut());s.start();browseSrc=s;(window.__soundLog=window.__soundLog||[]).push(k)}catch(e){}}
/* Title and menu music (owner request 2026-12-01): four songs in a shuffled order. 'cur' is the music the game had before,
   the title song on the title poster and the menu song on the menu screens; tm1 to tm3 are "Title & Menu", v2 and v3, and
   carry on from the poster into the menus. Each opening of the game starts on a random song; when a song ends the next
   one plays, and a new shuffle never starts with the song that just played. Stages keep their own music. */
const FRONT=['cur','tm1','tm2','tm3'],FRONT_KEYS=['titleSong','menu','tm1','tm2','tm3'],FRONT_VOL={titleSong:.7,menu:.5,tm1:.6,tm2:.6,tm3:.6};
const frontShuffle=last=>{const a=FRONT.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}if(a[0]===last)a.push(a.shift());return a};
let frontOrder=frontShuffle(null),frontI=0,frontSrc=null,frontGain=null,frontKey=null;
const frontScreen=()=>splashOn()?'title':G&&G.mode==='title'?'menu':null;
function frontWant(){const sc=frontScreen();if(!sc)return null;const slot=frontOrder[frontI];return slot==='cur'?(sc==='title'?'titleSong':'menu'):slot}
function frontStop(fade){const s=frontSrc,g=frontGain;frontSrc=frontGain=frontKey=null;if(!s)return;const now=ac.currentTime;try{g.gain.cancelScheduledValues(now);g.gain.setValueAtTime(g.gain.value,now);g.gain.linearRampToValueAtTime(0,now+fade);s.stop(now+fade+.05)}catch(e){}}
function frontNext(){frontI++;if(frontI>=frontOrder.length){frontOrder=frontShuffle(frontOrder[frontOrder.length-1]);frontI=0}frontMusic()}
function frontMusic(){const k=!muted&&ac?frontWant():null;if(k===frontKey)return;if(frontSrc)frontStop(k?1.2:.8);const b=k&&longBuf(k);if(!b)return;
  try{const now=ac.currentTime,s=ac.createBufferSource(),g=ac.createGain();s.buffer=b;const t0=loopTrim(s,b);s.loop=false;g.gain.setValueAtTime(0,now);g.gain.linearRampToValueAtTime(FRONT_VOL[k]||.6,now+2);s.connect(g).connect(bgOut());
    s.onended=()=>{if(frontSrc===s){frontSrc=frontGain=frontKey=null;frontNext()}};s.start(now,t0);frontSrc=s;frontGain=g;frontKey=k;(window.__soundLog=window.__soundLog||[]).push('song:'+k)}catch(e){}}
/* the old names, still called from the title, the menus and the Sound button */
const titleMusic=frontMusic,menuMusic=frontMusic;
/* Music and ambience volume (owner 2026-12-20: "too loud", 70%): every song, the boss and victory music, the ambience, the weather and
   night loops and the waterfall's roar go through this one gain, so they all sit at MUSIC_VOL of what they were. Effects and voices don't. */
const MUSIC_VOL=.7;let bgBus=null;
function bgOut(){if(!bgBus){bgBus=ac.createGain();bgBus.gain.value=MUSIC_VOL*SND.mus;bgBus.connect(masterOut())}return bgBus}
/* Encoders add a sliver of silence at each end, so loops skip it to avoid a gap */
function loopTrim(s,b){const d=b.getChannelData(0);let i=0,j=d.length-1;while(i<j&&Math.abs(d[i])<1e-4)i++;while(j>i&&Math.abs(d[j])<1e-4)j--;s.loop=true;s.loopStart=i/b.sampleRate;s.loopEnd=(j+1)/b.sampleRate;return i/b.sampleRate}
/* The in-game background (both ambience tracks, and the weather and night loops) is mixed in weather.js */
/* Stage song: "For the King" greets every new stage, softly, for its first 10 seconds, then fades back to the stage's
   usual sound (the same ambience Stage 1 has). While it plays the bird track (ambience A) drops to half so the song sits
   on top. Boss music takes over in a boss fight. (Owner request 2026-11-29: it was too loud looping on even stages.) */
const SONG={k:'mus_for_the_king',ms:10000,fade:2.5,vol:.16,birds:.5};let songSrc=null,songStageSeen=null,songAt=-1e9;
/* The song plays once for each new stage of a run: waking on the same stage after a fall builds a new map but does not
   start it again (2026-12-08). It waits until any music before it has faded (musQuiet), so two songs never overlap. */
let songKey=null;
const songStage=()=>{if(!G||G.story||G.relax||G.mode==='title')return false;if(G.w&&(songStageSeen!==G||songKey!==G.stage)){songStageSeen=G;songKey=G.stage;songAt=performance.now()}return performance.now()-songAt<SONG.ms};
let musQuiet=0;const musBusy=()=>!!ac&&ac.currentTime<musQuiet;
function stageSong(){const want=!muted&&!!ac&&!!SOUND_BUF[SONG.k]&&!!G&&G.mode!=='title'&&!G.boss&&!victoryOn()&&!caveSrc&&songStage()&&(!!songSrc||!musBusy());
  if(want===!!songSrc)return;const now=ac?ac.currentTime:0;
  if(want){try{const s=ac.createBufferSource(),g=ac.createGain();s.buffer=SOUND_BUF[SONG.k];s.loop=true;g.gain.setValueAtTime(0,now);g.gain.linearRampToValueAtTime(SONG.vol,now+2.5);s.connect(g).connect(bgOut());s.start();songSrc={s,g}}catch(e){songSrc=null}}
  else{const o=songSrc,f=!G||G.mode==='title'?1:SONG.fade;songSrc=null;try{o.g.gain.cancelScheduledValues(now);o.g.gain.setValueAtTime(o.g.gain.value,now);o.g.gain.linearRampToValueAtTime(0,now+f);o.s.stop(now+f+.05)}catch(e){}}}
/* Night song, "Exploring (night)" in the music list (owner 2026-12-18: night-1-AJ1 Reaching Mid-dream, 3 min 37 s, from
   ASSETS/audio/background music, made by tools/make_sfx.sh): once it is night while you explore, it plays once in full, then again after NIGHT.gap seconds
   of quiet if it is still night. Boss music, the victory music and the new-stage song come first: it fades out for them (and they
   wait for that fade, musQuiet). When morning comes it plays on to its end. */
const NIGHT={k:'mus_night',at:.75,vol:.24,gap:50,fade:1.2};let nightSrc=null,nightNext=0,nightFrom=0;
function nightSong(){if(!ac)return;const now=ac.currentTime,ok=!muted&&!!G&&G.mode!=='title'&&!!G.w&&!G.boss&&!victoryOn()&&!songStage()&&!caveSrc;
  if(nightSrc){if(ok)return;const o=nightSrc,f=G&&G.boss?MUS_CUT.boss:NIGHT.fade;nightSrc=null;if(caveSrc&&!G.boss)nightFrom=(now-o.at)%o.s.buffer.duration;else musQuiet=Math.max(musQuiet,now+f);
    try{o.g.gain.cancelScheduledValues(now);o.g.gain.setValueAtTime(o.g.gain.value,now);o.g.gain.linearRampToValueAtTime(0,now+f);o.s.stop(now+f+.05)}catch(e){}return}
  const rx=!!G&&!!G.relax,dark=rx||nightness(G&&G.hour)>=NIGHT.at;if(!dark)nightFrom=0;
  if(!ok||G.mode!=='play'||!dark||now<nightNext&&!nightFrom&&!rx||musBusy()||songSrc||!longBuf(NIGHT.k))return;
  try{const s=ac.createBufferSource(),g=ac.createGain(),from=nightFrom;nightFrom=0;s.buffer=SOUND_BUF[NIGHT.k];g.gain.setValueAtTime(0,now);g.gain.linearRampToValueAtTime(rx?RELAX_SND.night:NIGHT.vol,now+(rx&&G.t<1?.4:1.5)/* relax mode begins with it */);s.connect(g).connect(musOut());
    s.onended=()=>{if(nightSrc&&nightSrc.s===s){nightSrc=null;nightNext=ac.currentTime+(G&&G.relax?0:NIGHT.gap)}};s.start(now,from);nightSrc={s,g,at:now-from};(window.__soundLog=window.__soundLog||[]).push('song:night')}catch(e){}}
/* Cave song (GRAPHIC_UP_PLAN Phase 8, owner 2026-12-17: "waterfall-1-AJ4 Bucket of Stardust", from ASSETS/audio/background music, made by
   tools/make_sfx.sh). Walking into the cave behind the waterfall (inCave, game.js) plays it once, in full. The music of that moment steps
   aside: the night song fades out and the new-stage song stops, and the ambience and the roar of the falling water drop to CAVE.under.
   When it ends that music carries on (the night song from where it was) and the ambience comes back up. Leaving the cave early doesn't cut
   it; walking in again after it has ended plays it again. Boss music and the victory music take over (it fades out for them, and they wait
   for that fade, musQuiet). Only this screen's player counts, so online only whoever walks in hears it. */
const CAVE={k:'mus_cave',vol:.3,fade:1.2,under:.35};let caveSrc=null,caveIn=false;
/* The flying song (owner 2026-12-26: "flybike-1-Space and Time", "when C1 and C2 starts to fly, for the first time in that session, loop 2 times only"): the first
   time the two leave the ground in a Relax game (relaxFlyDue) it plays twice, also when they land before its end. Same place as the cave song, so all else steps aside for it */
const FLYSONG={k:'mus_flybike',times:2};
function caveStart(k,vol,rise,times=1){const now=ac.currentTime;
  try{const s=ac.createBufferSource(),g=ac.createGain();s.buffer=SOUND_BUF[k];g.gain.setValueAtTime(0,now);g.gain.linearRampToValueAtTime(vol,now+rise);if(vol>1.5){const l=ac.createDynamicsCompressor();l.threshold.value=-3;l.knee.value=2;l.ratio.value=20;l.attack.value=.003;l.release.value=.2;s.connect(g).connect(l).connect(musOut())}else s.connect(g).connect(musOut());
    s.onended=()=>{if(caveSrc&&caveSrc.s===s)caveSrc=null};if(times>1){const t0=loopTrim(s,s.buffer);s.start(now,t0);s.stop(now+(s.loopEnd-s.loopStart)*times)}else s.start(now);caveSrc={s,g,k};(window.__soundLog=window.__soundLog||[]).push('song:'+k.slice(4))}catch(e){caveSrc=null}
  stageSong();nightSong()}
function caveStop(f){const now=ac.currentTime,o=caveSrc;caveSrc=null;try{o.g.gain.cancelScheduledValues(now);o.g.gain.setValueAtTime(o.g.gain.value,now);o.g.gain.linearRampToValueAtTime(0,now+f);o.s.stop(now+f+.05)}catch(e){}}
function caveSong(){if(!ac)return;const now=ac.currentTime,play=!!G&&G.mode!=='title'&&!!G.w,ok=!muted&&play&&!G.boss&&!victoryOn();
  const inside=play&&G.mode==='play'&&!!G.p&&!(G.p.deadT>0)&&inCave(G.p),enter=G&&G.relax?relaxSongDue():inside&&!caveIn;caveIn=inside;
  if(ok&&G.relax&&G.mode==='play'&&relaxFlyDue(FLYSONG.k)){if(caveSrc)caveStop(CAVE.fade);caveStart(FLYSONG.k,RELAX_SND.first,.3,FLYSONG.times);return}
  if(caveSrc){if(ok)return;const f=G&&G.boss?MUS_CUT.boss:CAVE.fade;musQuiet=Math.max(musQuiet,now+f);caveStop(f);return}
  if(enter&&ok&&SOUND_BUF[CAVE.k])caveStart(CAVE.k,G.relax?RELAX_SND.found:CAVE.vol,.8)}
abilShake=store.get('dayrim-shake')==='1';
/* A jump over a water border: a short rush of air as someone takes off, then a splash or a step where they land */
function jumpSound(a,on,wet){if(muted||!ac)return;const p=G.p,d=a===p?0:Math.hypot(a.x-p.x,a.y-p.y),v=(a===p?1:.5)*clamp(1-d/620,0,1);if(v<.05)return;
  try{if(on){const t=ac.currentTime;if(!stepNoise){stepNoise=ac.createBuffer(1,ac.sampleRate*.2,ac.sampleRate);const n=stepNoise.getChannelData(0);for(let j=0;j<n.length;j++)n[j]=Math.random()*2-1}
      const q=ac.createBufferSource(),f=ac.createBiquadFilter(),g=ac.createGain();q.buffer=stepNoise;f.type='bandpass';f.Q.value=1.2;f.frequency.setValueAtTime(420,t);f.frequency.exponentialRampToValueAtTime(1500,t+.16);g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(.1*v,t+.05);g.gain.exponentialRampToValueAtTime(.0001,t+.19);q.connect(f).connect(g).connect(mainOut());q.start(t)}
    else playStep(wet?'water':'dirt',(wet?1.1:.4)*v,{run:1})}catch(e){}}
/* Footsteps. The ground under each player picks the sound, and each surface has several takes.
   Grass uses the dirt takes (8 of them, as grass is walked on most), sandy paths use dirt v2,
   stone clearings use stone, ponds use water and bridges use wood. Water and wood are boosted to match. */
const STEP_OF={0:'dirt',1:'dirtv2',2:'stone',3:'water',4:'wood'},STEP_VOL={dirt:.3,dirtv2:.3,stone:.3,water:.75,wood:.42},stepLast={};
function stepTakes(set){return Object.keys(SOUND_BUF).filter(k=>k.startsWith('step_'+set+'_'))}
/* One foot landing: the recorded step for this ground, plus weight under it. o.run 0 walking, 1 to 3 the running speeds; o.side which
   foot (a touch left or right and a slightly different pitch); o.heavy for armoured heroes, who add a short clink. */
let stepNoise=null;const HEAVY=new Set(['Guardian','Firefighter','Cyborg']);
function playStep(set,vol,o={}){const ks=stepTakes(set);if(!ks.length)return;let k=ks[Math.floor(Math.random()*ks.length)];if(ks.length>1&&k===stepLast[set])k=ks[(ks.indexOf(k)+1)%ks.length];stepLast[set]=k;
  try{const b=SOUND_BUF[k],d=b.getChannelData(0),run=o.run||0,t=ac.currentTime;let i=0;while(i<d.length&&Math.abs(d[i])<.003)i++;
    const out=ac.createGain();out.gain.value=1;let end=out;if(ac.createStereoPanner){end=ac.createStereoPanner();end.pan.value=(o.side||0)*.16;out.connect(end)}end.connect(mainOut());
    const s=ac.createBufferSource(),g=ac.createGain(),f=ac.createBiquadFilter();f.type='lowpass';f.frequency.value=run?9000:4200;s.buffer=b;s.playbackRate.value=(run?.9:1)+(o.side||0)*.025+(Math.random()-.5)*.07;g.gain.value=vol*(run?1.3+.12*run:.9);s.connect(f).connect(g).connect(out);s.start(t,i/b.sampleRate);
    // the body's weight landing: a short low thump, deeper when running
    {const q=ac.createOscillator(),h=ac.createGain();q.type='sine';q.frequency.setValueAtTime(run?96:78,t);q.frequency.exponentialRampToValueAtTime(40,t+.07);h.gain.setValueAtTime(vol*(run?.5+.1*run:.2)*(o.heavy?1.5:1),t);h.gain.exponentialRampToValueAtTime(.0001,t+.09);q.connect(h).connect(out);q.start(t);q.stop(t+.1)}
    // running: grit thrown back by the foot
    if(run){if(!stepNoise){stepNoise=ac.createBuffer(1,ac.sampleRate*.2,ac.sampleRate);const n=stepNoise.getChannelData(0);for(let j=0;j<n.length;j++)n[j]=Math.random()*2-1}const q=ac.createBufferSource(),p=ac.createBiquadFilter(),h=ac.createGain();q.buffer=stepNoise;p.type='bandpass';p.frequency.value=set==='stone'?3400:set==='water'?1400:2300;p.Q.value=.8;h.gain.setValueAtTime(.0001,t);h.gain.linearRampToValueAtTime(vol*(.16+.05*run),t+.018);h.gain.exponentialRampToValueAtTime(.0001,t+.11);q.connect(p).connect(h).connect(out);q.start(t,Math.random()*.05,.13)}
    if(o.heavy){const q=ac.createOscillator(),h=ac.createGain();q.type='triangle';q.frequency.value=1900+Math.random()*500;h.gain.setValueAtTime(vol*(run?.1:.05),t);h.gain.exponentialRampToValueAtTime(.0001,t+.05);q.connect(h).connect(out);q.start(t);q.stop(t+.06)}
    (window.__stepLog=window.__stepLog||[]).push(set)}catch(e){}}
function footsteps(){if(muted||!ac||!G||!G.w||G.mode!=='play')return;const me=G.p;
  for(const q of G.players){const n=q.cl&&q.fz>0&&q.fz<WATCH.h?Math.floor(q.fz/26)+1:0;if(n&&q._rung&&n!==q._rung){const d=q===me?0:dist(q,me);if(d<500)playStep('wood',.34*(q===me?1:.5*(1-d/500)),{side:n%2?1:-1})}q._rung=n}
  for(const q of G.players){const st=strideOf(q).steps;if(!q.moving||q.deadT>0||q.dashT>0||q.downed||smGlides(q)||riding(q)||q.rideWith||q.bike){q._st=st;continue}if(q._st===undefined||st===q._st){q._st=st;continue}q._st=st;
    const d=q===me?0:dist(q,me);if(d>650)continue;const g=G.w.ground[idx(clamp(q.x/T|0,0,MW-1),clamp(q.y/T|0,0,MH-1))]||0,set=STEP_OF[g]||'dirt';playStep(set,STEP_VOL[set]*(q===me?1:.5*(1-d/650)),{run:q.sprint?runTier(q)||1:0,side:strideOf(q).side,heavy:HEAVY.has(q.char)})}}
/* The owner's announcer lines share one voice, so they never talk over each other. A more important line interrupts a less important one. */
let annPrio=0,annUntil=0;
function announce(k,prio=2,vol=.8){if(muted||!ac)return false;const b=SOUND_BUF['an_'+k];if(!b){if(SOUND_WAIT['an_'+k]===-1)SOUND_WAIT['an_'+k]=performance.now();return false}
  const now=performance.now();if(now<annUntil&&prio<annPrio)return true;try{if(voiceSrc)voiceSrc.stop()}catch(e){}
  try{const s=ac.createBufferSource(),g=ac.createGain();s.buffer=b;g.gain.value=vol;s.connect(g).connect(masterOut());s.start();voiceSrc=s;annPrio=prio;annUntil=now+b.duration*1000;(window.__annLog=window.__annLog||[]).push(k)}catch(e){}return true}
/* kill 1 is the owner's "First blood" line. Combo tiers follow it: Double Kill is kill 2, up to Godlike as kill 9.
   Legendary has no recording yet, so it falls back to the computer voice. */
function announceTier(text){const i=COMBO_TIERS.findIndex(c=>c[1]===text);return i>=0&&announce('kill_'+(i+2),2)}
/* First blood plays on a kill only if it hasn't played in the last 10 minutes, at the owner's request */
const FIRST_BLOOD_GAP=10*60*1000;let firstBloodAt=-Infinity,killSeen=null;
function watchFirstBlood(){const k=(G.killsStage||0)+((G.p&&G.p.kills)||0);if(killSeen===null||k<killSeen){killSeen=k;return}if(k===killSeen)return;killSeen=k;
  const now=performance.now();if(now-firstBloodAt<FIRST_BLOOD_GAP)return;if(announce('kill_1',3))firstBloodAt=now}
/* Rule sounds that have the owner's recording. Anything else falls back to the synth. */
const GEN_VOL={react:.6,link:.75,revive:.5,downed:.6,ping:.5,weak:.32,strong:.4,beast:.42,boss:.7};
/* A generated sound plays under its own name, or one of its numbered versions: sfx('weak_hurt') picks sfx_weak_hurt_1 to _3 */
const genSets={};
function genSet(n){const have=Object.keys(SOUND_BUF).length;if(genSets[n]&&genSets[n].have===have)return genSets[n].keys.length?genSets[n]:null;const k='sfx_'+n,keys=Object.keys(SOUND_BUF).filter(x=>x===k||(x.startsWith(k+'_')&&/^\d+$/.test(x.slice(k.length+1))));
  genSets[n]={keys,have,vol:GEN_VOL[n.split('_')[0]]||.55};return keys.length?genSets[n]:null}
/* Crowds of minions would flood the mix, so each enemy sound waits a moment before it can play again (milliseconds) */
const GEN_GAP={weak_spot:500,strong_spot:600,beast_spot:700,weak_attack:180,strong_attack:220,beast_attack:250,weak_hurt:110,strong_hurt:140,beast_hurt:160,weak_die:90,strong_die:120,beast_die:150,boss_warn:300},genLast={};
const ASSET_SFX={slash:{keys:['sfx_melee_1','sfx_melee_2','sfx_melee_3'],vol:.45},pull:{keys:['sfx_heal_1','sfx_heal_2','sfx_heal_3'],vol:.3}};
let rivalAnnT=0;
function playAsset(n){if(n==='rivalDown'){if(performance.now()-rivalAnnT>6000){rivalAnnT=performance.now();announce('rival_down',1)}return true}
  /* Generated sounds (tools/make_audio.py) play under their own name: sfx('react_inferno') plays sfx_react_inferno */
  if(n in GEN_GAP){const now=performance.now();if(now-(genLast[n]||0)<GEN_GAP[n])return true;genLast[n]=now}
  const a=ASSET_SFX[n]||genSet(n);if(!a)return false;if(!ASSET_SFX[n])(window.__genLog=window.__genLog||[]).push(n);const ks=a.keys.filter(k=>SOUND_BUF[k]);if(!ks.length)return false;
  try{const s=ac.createBufferSource(),g=ac.createGain();s.buffer=SOUND_BUF[ks[Math.floor(Math.random()*ks.length)]];s.playbackRate.value=.95+Math.random()*.1;g.gain.value=a.vol;s.connect(g).connect(mainOut());s.start()}catch(e){}return true}
/* Boss music: the entrance track loops through the fight. After the first minute the "not defeated yet" track cuts in
   for 10 seconds, then again every 30 seconds while the boss lives. When the boss falls the victory music plays for 8
   seconds and then fades slowly away (VICTORY_FADE), and the ambience comes back after it. */
const BOSS_MUS={mus_boss:.35,mus_boss_late:.3,mus_victory:.4},BOSS_LATE={after:60,burst:10,gap:30},VICTORY_MS=8000,VICTORY_FADE=4;let victoryAt=-1e9,victoryStage=0;
const victoryOn=()=>!!G&&G.stage===victoryStage&&performance.now()-victoryAt<VICTORY_MS&&!G.boss;
const lateDue=t=>t>=BOSS_LATE.after&&((t-BOSS_LATE.after)%(BOSS_LATE.burst+BOSS_LATE.gap))<BOSS_LATE.burst;let lateMus=null;
/* The burst plays on top of the entrance music, which dips under it, so the entrance music never restarts */
function lateBurst(on){if(!ac||on===!!lateMus)return;const now=ac.currentTime;
  if(on&&SOUND_BUF.mus_boss_late){try{const s=ac.createBufferSource(),g=ac.createGain();s.buffer=SOUND_BUF.mus_boss_late;loopTrim(s,SOUND_BUF.mus_boss_late);g.gain.setValueAtTime(0,now);g.gain.linearRampToValueAtTime(BOSS_MUS.mus_boss_late,now+.6);s.connect(g).connect(musOut());s.start();lateMus={s,g};
    if(bossMus&&bossMus.k==='mus_boss')bossMus.g.gain.setTargetAtTime(BOSS_MUS.mus_boss*.25,now,.3)}catch(e){lateMus=null}}
  else if(!on){const o=lateMus;lateMus=null;try{o.g.gain.cancelScheduledValues(now);o.g.gain.setValueAtTime(o.g.gain.value,now);o.g.gain.linearRampToValueAtTime(0,now+1.2);o.s.stop(now+1.25)}catch(e){}if(bossMus&&bossMus.k==='mus_boss')try{bossMus.g.gain.setTargetAtTime(BOSS_MUS.mus_boss,now,.5)}catch(e){}}}let bossMus=null,bossT0=0,bossSeen=null,bossLastHp=1,downSeen={},stageSeen=0;
/* The order through a boss (VOXEL_CAMERA_PLAN C4, 2026-12-08): the boss music stops in 0.4 s when the boss falls and the victory
   music starts 0.3 s after; a new stage or the menu cuts the victory music in 1 s (fade), and the stage song waits for it
   (musQuiet). All boss music goes through musDuck, which drops to 30% under the "You fell" card. */
const MUS_CUT={boss:.4,victoryIn:.3,stage:1};let musDuck=null;
const musOut=()=>{if(!musDuck){musDuck=ac.createGain();musDuck.connect(bgOut())}return musDuck};
function setBossMusic(k,fade){if(bossMus&&bossMus.k===k)return;const now=ac.currentTime;if(bossMus){const o=bossMus,f=fade!==undefined?fade:o.k==='mus_victory'?VICTORY_FADE:k==='mus_victory'?MUS_CUT.boss:1.5;try{o.g.gain.cancelScheduledValues(now);o.g.gain.setValueAtTime(o.g.gain.value,now);o.g.gain.linearRampToValueAtTime(0,now+f);o.s.stop(now+f+.05)}catch(e){}bossMus=null;musQuiet=Math.max(musQuiet,now+f)}
  if(k&&(SND_BIG.has(k)?longBuf(k):SOUND_BUF[k])){try{const s=ac.createBufferSource(),g=ac.createGain(),at=now+(k==='mus_victory'?MUS_CUT.victoryIn:0);s.buffer=SOUND_BUF[k];loopTrim(s,SOUND_BUF[k]);g.gain.setValueAtTime(0,at);g.gain.linearRampToValueAtTime(BOSS_MUS[k],at+(k==='mus_victory'?.3:1.5));s.connect(g).connect(musOut());s.start(at);bossMus={k,s,g}}catch(e){}}}
const isDown=q=>q.deadT>0||q.downed||q.hp<=0;
/* Watches the game each frame for moments that have a sound: a boss arriving or falling, and players going down */
/* A boss counts as beaten only when the rules' kill count (G.bossDown) goes up within 2 s of it leaving: a wipe, a restart or
   joining a room never plays "Boss defeated". After that line no other announcer line plays for 3 s. */
/* camera Phase 8: 0.4 s of slow motion when the rules' boss kill count goes up. Single-player only, on your own screen: online
   the server keeps the room's time, so the browser never slows its own steps there. The camera does not zoom for it. */
let slowBd=null,slowG=null,slowT=0;function bossSlow(dt){const bd=G.bossDown||0;if(slowG!==G||slowBd===null||bd<slowBd){slowG=G;slowBd=bd}else if(bd>slowBd){slowBd=bd;if(!net.inRoom&&!reduced)slowT=.4}
  if(slowT>0){slowT-=dt;return dt*.3}return dt}
let bossDownSeen=null,bossDownG=null,bossGone=0;const BOSS_QUIET=3000;
function soundWatch(){if(!ac||!G||!G.p||G.mode==='title'){if(bossMus&&ac)setBossMusic(null,MUS_CUT.stage);if(ac){lateBurst(false);caveSong();fallRoar()}bossSeen=null;downSeen={};return}
  const bd=G.bossDown||0;if(bossDownG!==G||bossDownSeen===null||bd<bossDownSeen){bossDownG=G;bossDownSeen=bd}
  if((G.gate&&G.gate.open||G.shadeUp)&&!G.boss&&!muted&&!SOUND_BUF.mus_boss)longBuf('mus_boss');// ready before the boss walks in
  if(G.stage!==stageSeen){stageSeen=G.stage;bossSeen=null;if(bossMus&&bossMus.k==='mus_victory')setBossMusic(null,MUS_CUT.stage)}
  const b=G.boss;if(b&&b!==bossSeen){bossSeen=b;bossT0=G.t;bossGone=0;announce('boss_fight',3)}
  if(b){bossLastHp=b.hp/(b.maxHp||1);setBossMusic(muted?null:'mus_boss');lateBurst(!muted&&lateDue(G.t-bossT0))}
  else{lateBurst(false);if(bossSeen){if(!bossGone)bossGone=performance.now();if(bd>bossDownSeen){announce('boss_defeated',4);annUntil=Math.max(annUntil,performance.now()+BOSS_QUIET);victoryAt=performance.now();victoryStage=G.stage;bossSeen=null}else if(performance.now()-bossGone>2000)bossSeen=null}
    setBossMusic(!muted&&(victoryOn()||vsWon())?'mus_victory':null)}
  bossDownSeen=bd;
  if(musDuck)try{const d=G.mode==='dead'?.3:1;if(Math.abs(musDuck.gain.value-d)>.01&&musDuck.want!==d){musDuck.want=d;musDuck.gain.setTargetAtTime(d,ac.currentTime,.25)}}catch(e){}
  caveSong();gameAmbience();stageSong();nightSong();fallRoar();
  {const p=G.p,out=p.respawnT>0;if(p._out&&!out&&!(p.deadT>0))sfx('revive_done');p._out=out}/* back on your feet, in the haven or at your base */
  if(G.pvp){vsHear();downSeen={};return}watchFirstBlood();
  const me=G.p,ps=(G.players||[me]).filter(q=>!q.summon);for(const q of ps){const d=isDown(q),was=!!downSeen[q.id||0];downSeen[q.id||0]=d;if(!d||was)continue;
    const all=ps.every(isDown),others=ps.filter(o=>o!==q);
    if(q===me)announce(all&&others.length?'all_down':'you_down',4);
    else if(!isDown(me)&&others.filter(o=>o!==me).every(isDown))announce(others.length>1?'friends_all_down':'friend_down',4);
    else if(all)announce('all_down',5);else announce('friend_down',3)}}
/* Browsers only allow sound after the player interacts, so the first click or key turns it on */
/* Sound starts on its own where the browser allows it. Browsers that wait for the player let any first touch, click or key start it (they never allow it on a mouse move alone). */
/* on a touch screen a browser counts the finger's letting go, not its coming down, so both ends are listened to (phones, 2026-12-25) */
['pointerdown','keydown','touchstart','mousedown','click','pointerup','touchend'].forEach(n=>addEventListener(n,()=>{audioOn();titleMusic();menuMusic();gameAmbience()},{capture:true,passive:true}));
$('sound').onclick=ev=>{audioOn();toggleSound();ev.currentTarget.blur()};
/* Fullscreen. Browsers keep Esc for themselves, so the game reacts to the change, not the key. */
const SCREEN=$('screen'),canFullscreen=!!(SCREEN.requestFullscreen||SCREEN.webkitRequestFullscreen);
function fsEl(){return document.fullscreenElement||document.webkitFullscreenElement||null}
/* While playing with a mouse the system cursor is hidden and the game draws the hero's crosshair (render.js) */
function aimHidden(){return G.mode==='play'&&!touchMode}
function toggleFullscreen(){if(!canFullscreen)return;try{/* the whole page goes, so the picture keeps its own shape in it */const going=!fsEl(),E=document.documentElement,r=fsEl()?(document.exitFullscreen||document.webkitExitFullscreen).call(document):(E.requestFullscreen||E.webkitRequestFullscreen).call(E);if(r&&r.catch)r.catch(()=>{});
  // phones play sideways only: ask the browser to hold landscape while fullscreen (ignored where unsupported)
  if(going&&touchMode&&r&&r.then)r.then(()=>{try{const o=screen.orientation;if(o&&o.lock)o.lock('landscape').catch(()=>{})}catch(e){}})}catch(e){}}
function onFullscreen(){const on=!!fsEl();$('fsbtn').textContent=$('fsbtn').title=on?'Exit fullscreen':'Fullscreen';resize();if(G.mode==='menu'&&menuTab==='settings')renderMenu();if(!on&&G&&G.mode==='play'&&!netOn()&&!window.__botOn)setMode('pause')}
document.addEventListener('fullscreenchange',onFullscreen);document.addEventListener('webkitfullscreenchange',onFullscreen);
$('fsbtn').hidden=!canFullscreen;$('fsbtn').onclick=ev=>{ev.currentTarget.blur();toggleFullscreen()};
/* Fullscreen on the title, modes and character screens (in play the HUD's own button and the menu's header button do it) */
$('fsany').onclick=ev=>{ev.currentTarget.blur();toggleFullscreen()};
setInterval(()=>{const b=$('fsany'),show=canFullscreen&&!appRunning()&&!!G&&G.mode!=='play'&&G.mode!=='menu'&&G.mode!=='talk';if(b.hidden===show)b.hidden=!show;const t=fsEl()?'Exit fullscreen':'Fullscreen';if(b.textContent!==t)b.textContent=t},250);
$('menubtn').onclick=ev=>{ev.currentTarget.blur();if(G.mode==='play'){if(G.pvp){setMode('pause');return}menuTab=G.p.sp>0?'skills':'quests';setMode('menu')}};
/* Indicators describe known local or server-confirmed state; action validation stays in the rules. */
/* The touch Ability and Use buttons carry the character's own move names. */
let touchAbilFor=null;
/* the pictures on the finger buttons are the small HUD's own; what each does stands in the menu, under Controls */
let safeL=0,safeR=0;/* the notch: page.html --sl, --sr */
function touchIcons(p,ab){const own=spellCol(p.char,'orb'),L={slash:pvWeapon(p)||pvIcon('fist'),guard:pvIcon('shield'),dash:pvIcon('dash'),heal:pvIcon('heal'),revive:pvIcon('heal'),team:pvIcon('team'),ult:pvIcon('ult',p.rage>=100?ultOf(p)[1]:'150,156,168'),ability:pvIcon('rune',ab&&ab.col||own),perk:pkCv(p.perk),potion:pvIcon('potion'),fast:pvIcon('fast'),magic:pvIcon('pill'),tonic:pvIcon('tonic')},N={potion:p.potions,fast:p.fast,magic:p.magic,tonic:p.stamina};
  for(const id in L){const b=$('touch').querySelector('[data-a="'+id+'"]');if(!b)continue;if(L[id]&&b._ic!==L[id]){b._ic=L[id];b.classList.add('ic');const e=b.querySelector('.touch-icon');e.textContent='';e.style.backgroundImage='url('+L[id].toDataURL()+')';e.classList.toggle('art',!!L[id].fit)}if(id in N){const n=String(N[id]||0);if(b.dataset.n!==n){b.dataset.n=n;b.classList.toggle('none',n==='0')}}}}
function touchAbilityLabels(ab){const box=$('touch-ability');box.hidden=!ab;if(!ab)return;const p=G.p,name=p.aq?PICK_INFO[ARROW_KINDS[p.aq.k]][0]:p.abil&&ab.use||ab.n,b=box.querySelector('[data-a="ability"]');b.classList.toggle('armed',!!p.abil||!!p.aq);if(touchAbilFor===name)return;touchAbilFor=name;
  const l=b.querySelector('.touch-label');l.textContent=name;l.classList.toggle('long',name.length>8)}
function updateTouchStatus(){if(!touchMode||G.mode!=='play'||!G.p)return;touchAbilityLabels(abilityOf(G.p));touchIcons(G.p,abilityOf(G.p));const p=G.p,cd=p.cd||{},kit=!!kitOf(p),wait=t=>t>0?Math.ceil(t)+'s':'',low=p.hp>=p.s.maxHp,states={
  dash:wait(cd.dash),team:wait(p.teamCd),ability:p.aq?'Next':p.abilCast?'Casting':p.dive?'Dive':p.abil?(abilityOf(p)||{}).use?'Tap again':Math.ceil(p.abil.t)+'s':p.rw>0?'Riding':wait(p.abilT),perk:p.px?'':wait(p.perkT),ult:p.rage<100?Math.floor(p.rage)+'%':'',special:kit?wait(p.specT):'—',
  spell:kit&&p.mv?'Busy':'',heal:wait(cd.pull)||(p.mana<22?'Mana':low?'Full':''),
  potion:wait(cd.potion)||(!p.potions?'Empty':low?'Full':''),fast:wait(p.fastT)||(!p.fast?'Empty':''),magic:wait(p.magicT)||(!p.magic?'Empty':''),tonic:!p.stamina?'Empty':(p.stam>=stamMax(p)?'Full':'')};
  const near=!(p.deadT>0||p.respawnT>0)&&((G.players||[]).some(q=>q!==p&&q.deadT>0&&dist(p,q)<=(archKey(p.char)==='medic'?120:60))||(G.npcs||[]).some(q=>q.wounded&&!q.dead&&dist(p,q)<=Math.max(archKey(p.char)==='medic'?120:60,80)));{const rv=$('touch').querySelector('[data-a=revive]');if(rv)rv.classList.toggle('nearby',near)}
  {const T=$('touch'),pv=tpWant(),b=k=>T.querySelector('[data-a='+k+']'),on=(e,v)=>{if(e.hidden===v)e.hidden=!v},w=G.story&&storyNear()?null:climbDir(p)||p.cl?null/* climbing has its own button */:pvHere(p,true).find(r=>r[0]==='E'),a=b('act'),l=a.querySelector('.touch-label');on(b('jump'),pv||onTower()||!!p.cl);on(b('zoom'),pv&&povZoomer(p));{const k=perkOf(p),e=b('perk');on(e,!!k);e.classList.toggle('armed',!!p.px);T.classList.toggle('haspk',!!k);if(k&&e._n!==k.n){e._n=k.n;e.querySelector('.touch-label').textContent=k.n}}b('zoom').classList.toggle('armed',POV_Q.on);on(a,!!w);if(w&&l.textContent!==w[1])l.textContent=w[1];
    {const h=b('holster'),t=p.hol?'Draw':'Put away',hl=h.querySelector('.touch-label');on(h,p.weapon!=='fists');if(hl.textContent!==t)hl.textContent=t}}
  for(const [id,status] of Object.entries(states)){const b=$('touch').querySelector('[data-a="'+id+'"]'),value=status||'';/* a button this hero doesn't have (spell, 2026-12-20: its absence threw here every frame and stopped the whole game on phones) */if(!b||b.dataset.status===value)continue;b.dataset.status=value;b.dataset.short=/^\d/.test(value)?value:'';b.dataset.state=value?'waiting':id==='ult'?'ready':'';b.setAttribute('aria-label',b.querySelector('.touch-label').textContent+(value?', '+value:''))}}
$('touch').addEventListener('pointerdown',ev=>{const b=ev.target.closest('button');if(!b)return;ev.preventDefault();const a=b.dataset.a;
  if(a==='more'){const panel=$('touch-extra');panel.hidden=!panel.hidden;b.setAttribute('aria-expanded',String(!panel.hidden));return}if(b.closest('#touch-extra'))closeTouchExtra();
  if(['slash','guard','revive'].includes(a)){touchPointers.set(ev.pointerId,a);if(a!=='revive')lookAt.set(ev.pointerId,[ev.clientX,ev.clientY,a]);touchHold[a]=true;b.classList.add('held');b.setPointerCapture(ev.pointerId);if(a==='revive'&&netOn())netAct('revive',true)}if(a==='swap')doAct('cycle',1);if(a==='holster')doAct('holster');if(a==='quests')toggleQuests();if(a==='track')trackNext();if(a==='unstuck')doAct('unstuck');if(a==='view')cycleCam();if(a==='torch')toggleTorch();if(a==='ride')doAct('ride');if(a==='ability'){doAct(G.p&&G.p.abil?'use':'ability')}if(['perk','ult','team','special','heal','dash','potion','fast','magic','tonic'].includes(a))doAct(a);if(a==='interact'||a==='act')interact();if(a==='jump')doAct('jump');if(a==='zoom')povQ();if(a==='menu'){menuTab=G.p.nearSafe?'shop':'skills';setMode('menu')}});
$('touch').addEventListener('pointermove',lookDrag);
['pointerup','pointercancel','lostpointercapture'].forEach(n=>$('touch').addEventListener(n,ev=>{lookEnd(ev.pointerId);const a=touchPointers.get(ev.pointerId);if(!a)return;touchPointers.delete(ev.pointerId);if(![...touchPointers.values()].includes(a)){touchHold[a]=false;const b=$('touch').querySelector('[data-a="'+a+'"]');if(b)b.classList.remove('held');if(a==='revive'&&netOn())netAct('revive',false)}}));
document.querySelectorAll('.copy').forEach(b=>b.addEventListener('click',()=>{const pre=b.previousElementSibling,done=()=>{b.textContent='Copied';setTimeout(()=>b.textContent='Copy',1400)},sel=()=>{const r=document.createRange();r.selectNodeContents(pre);const s=getSelection();s.removeAllRanges();s.addRange(r);b.textContent='Selected';setTimeout(()=>b.textContent='Copy',1400)};try{navigator.clipboard.writeText(pre.textContent).then(done,sel)}catch(e){sel()}}));
if('IntersectionObserver'in window)new IntersectionObserver(es=>{es.forEach(e=>{if(e.intersectionRatio<.35&&G&&G.mode==='play'&&!window.__botOn&&!netOn())setMode('pause')})},{threshold:[.35]}).observe($('screen'));
/* Select-screen preview cycles through every animation */
const PV=[['walk',WALK_N,18,2,'Walking'],['run',WALK_N,26,2,'Sprinting'],['attack',ATTACK_N,12,2,'Attacking'],['dodge',1,1,2,'Dodging'],['pickup',3,4,2,'Picking up'],['walk',WALK_N,18,0,'Walking'],['walk',WALK_N,18,1,'Walking']];
/* The voxel preview (owner request 2026-11-30): the chosen character's block body on a dais in a small medieval hall,
   turning like a figure on a turntable while it stands, walks, sprints, attacks, holds a charged attack (blue, green, red)
   and lets it go, uses its ability in its real look (forms, summons, see-through, leaps) and dodges. No labels (owner
   request 2026-12-01). The 3D module is loaded on the select screen even in Classic 2D; until it is ready, or without
   WebGL, the sprite loop above plays instead. */
const PV3={pv:null,loading:false,failed:false},PV3_SEQ=[['idle',3.6],['walk',3.4],['run',2.2],['attack',2.6],['hold',3.6],['ability',3.6],['dodge',1.6]],PV3_LEN=PV3_SEQ.reduce((a,s)=>a+s[1],0);
function pv3Load(){if(PV3.pv||PV3.loading||PV3.failed)return;PV3.loading=true;
  const done=m=>{try{PV3.pv=m.createPreview();PV3.pv.fires(realUrls())}catch(e){PV3.failed=true;console.warn('Voxel preview unavailable',e)}PV3.loading=false};
  if(FX3.mod)done(FX3.mod);else import(new URL(THREE_WORLD_URL,document.baseURI).href).then(m=>{if(!FX3.mod)FX3.mod=m;done(m)},e=>{PV3.failed=true;PV3.loading=false;console.warn('Voxel preview unavailable',e)})}
/* the ability in the preview: the body record changed into its form, plus extra records (truck, decoy, ally, ghosts) */
function pv3Ability(h,name,ab,u,front){const fx=ab?ab.fx:'',extra=[],face=h.face,stand=Object.assign({},h);
  if(fx==='wolf'){Object.assign(h,{kind:'wolf',key:'pv:wolf',art:{},weapon:undefined,wart:undefined,size:h.size*1.13,anim:'idle'})}
  else if(fx==='truck'){Object.assign(h,{z:18,seated:true,anim:'idle'});extra.push({kind:'form',key:'pv:truck',art:vxFormArt('truck',{char:name,face,moving:false},0,false),size:1,x:0,y:0,face,hit:0,dash:-1,blink:false,sink:false})}
  else if(fx==='aegis'){h.dome={r:76,col:0xffe178};h.anim='guard';h.guard=true}
  else if(fx==='titan'){h.size=1.55*1.35;h.anim='idle'}
  else if(fx==='magnet'){h.anim='guard';h.f=0;h.face=face+Math.sin(u*2)*.2}
  else if(fx==='vanish'||fx==='shade'){h.stealth=true;h.anim='walk';h.moving=true;h.walk=u*11}
  else if(fx==='dive'||fx==='leap'){const k=(u*.9)%1;h.z=Math.sin(k*Math.PI)*(fx==='dive'?36:28);h.anim=fx==='dive'?'attack':'run';h.q=k;h.atk=fx==='dive';h.walk=u*17}
  else if(fx==='blitz'){h.anim='run';h.moving=h.sprint=true;h.walk=u*17;const a=face;for(let i=1;i<=3;i++)extra.push(Object.assign({},h,{key:'pv:ghost'+i,x:-Math.cos(a)*i*14,y:-Math.sin(a)*i*14,ghost:.3/i}))}
  else if(fx==='decoy'){h.anim='cast';h.f=0;extra.push(Object.assign({},stand,{key:'pv:decoy',x:-34,y:12,ghost:.5,face:face+.4}))}
  else if(fx==='dual'){const sp=SPECS[name]||{};h.offArt=vxWeaponArt('shotgun',undefined,sp.s);h.atk=true;h.anim='attack';h.q=(u/.38)%1;h.face=face+u*3.4}// both guns, turning all the way round
  else if(fx==='spiritwolf'){h.anim='cast';h.f=0;const b=u>2.5&&u<3.1?Math.sin((u-2.5)/.6*Math.PI):0;extra.push({kind:'gwolf',key:'pv:gwolf',uid:'pv:gwolf',x:40,y:22,face:.4,moving:false,run:false,charge:false,bite:b,hit:0,rise:Math.min(1,u/1.2),blink:false,size:1.7,jump:-1,walk:0,dash:-1,dead:false,sink:false})}// the ghost wolf rises at his front right, side on as on the card, then snaps
  else if(fx==='cyborg'){h.anim='cast';h.f=0;const sp=SPECS.Cyborg||{};extra.push(Object.assign({},stand,{kind:'rig',key:'pv:ally',name:'Cyborg',spec:sp,art:{head:vxHeadArt('Cyborg')},weapon:sp.w,wc:sp.wc,wart:vxWeaponArt(sp.w,sp.wc,sp.s),x:-36,y:14,face:face+.3,anim:'idle'}))}
  else{h.anim='cast';h.f=u%1<.5?0:1}
  return extra}
/* the hero records for one moment of the preview loop (T seconds), plus the banner colour and the glow at the dais */
function pv3State(name,T){let u=T%PV3_LEN,i=0;while(i<PV3_SEQ.length-1&&u>=PV3_SEQ[i][1]){u-=PV3_SEQ[i][1];i++}const [k,dur]=PV3_SEQ[i],q=u/dur;
  const sp=SPECS[name]||{},w=weaponOf(name),wc=w===sp.w?sp.wc:undefined,mk=vxMotionKind(w),ab=ABILITIES[name],col=rgbHex((ab&&ab.col)||spellCol(name,'orb')),front=Math.PI/2;
  const h={kind:name==='Detective'?'det':'rig',key:'pv:'+name,name,spec:sp,art:{head:vxHeadArt(name)},weapon:w,wc,wart:vxWeaponArt(w,wc,sp.s),size:1.55,face:front,moving:false,sprint:false,atk:false,guard:false,hit:0,dash:-1,dead:false,blink:false,sink:false,anim:'idle',mk,walk:0,getup:1,rise:1};if(w==='shield')h.offArt=vxWeaponArt('glowsword','#d9a22a',sp.s);
  let fx=null,extra=[];
  if(k==='idle')h.face=front+q*TAU;
  else if(k==='walk'){h.face=front+q*TAU;h.moving=true;h.anim='walk';h.walk=u*11}
  else if(k==='run'){h.face=front-.7;h.moving=h.sprint=true;h.anim='run';h.walk=u*17}
  else if(k==='attack'){h.face=front-.45;const sw=.7,v=u%sw;if(u<sw*3){h.atk=true;h.anim='attack';h.q=v/sw}}
  else if(k==='hold'&&name==='Gunslinger'){h.face=front-.3;h.atk=true;h.anim='attack';h.q=(u/.38)%1}// no charged attack: holding fires the shotgun combo
  else if(k==='hold'){h.face=front-.3;// hold to charge through blue, green and red, then let go
    const H=2.8;if(u<H){const c=u/H,tier=c<.33?1:c<.66?2:3,tc=rgbHex(TIER_COL[tier]);h.atk=true;h.chg=c;h.anim=shotUser({weapon:w,char:name})?'attack':'charge';h.q=0;h.f=0;fx={col:tc,k:.35+.65*c,burst:0,core:{col:tc,k:c}}}
    else{const c=(u-H)/(dur-H);h.atk=true;h.anim='attack';h.q=Math.min(1,c*1.6);fx={col:rgbHex(TIER_COL[3]),k:Math.max(0,1-c),burst:c}}}
  else if(k==='ability'){h.face=front-.2;extra=pv3Ability(h,name,ab,u,h.face);fx={col,k:u<.5?u/.5:u>dur-.5?(dur-u)/.5:1,burst:0}}
  else if(k==='dodge'){h.face=0;if(q<.55){h.anim='dodge';h.dash=q/.55}}
  // banners in the character's role colour (as on the party list), a shade darker so they read as cloth
  const rc=parseInt((ROLE_COL[archKey(name)]||'#8a2a2a').slice(1),16),m=.78;
  return{h:[h,...extra],fx,banner:((((rc>>16)&255)*m)<<16)|((((rc>>8)&255)*m)<<8)|((rc&255)*m)}}
function drawPreview(now){const cv=$('pv');if(!cv||vsOpenNow())return;pv3Load();if(PV3.warm&&(splashOn()||modesOn()))return;/* drawn once behind them, so it is ready */
  if(smDraw(PVU.hero||chosen,now,cv))return;
  const who=PVU.hero||chosen;if(PV3.pv&&!PV3.failed&&SPECS[who]){try{const r=cv.getBoundingClientRect(),pd=Math.min(1.5,Math.max(1,dpr)),Wp=Math.max(64,Math.round(r.width*pd)),Hp=Math.max(64,Math.round(r.height*pd));if(cv.width!==Wp||cv.height!==Hp){cv.width=Wp;cv.height=Hp}
      const s=pv3State(who,pvClock(now));if(PVU.turn)for(const v of s.h)v.face+=PVU.turn;const src=PV3.pv.render(s.h,{W:Wp,H:Hp,t:now/1000,banner:s.banner,fx:s.fx,real:realFire,still:reduced}),g=cv.getContext('2d');g.setTransform(1,0,0,1,0,0);g.imageSmoothingEnabled=false;g.drawImage(src,0,0,Wp,Hp);PV3.warm=true;
      return}
    catch(e){PV3.failed=true;console.warn('Voxel preview off',e)}}
  if(cv.width!==96||cv.height!==96){cv.width=cv.height=96}
  const g=cv.getContext('2d');g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,96,96);
  const seg=Math.floor(now/1400)%PV.length,[anim,nf,fps,dir]=PV[seg],f=Math.floor(now/1000*fps)%nf;g.fillStyle='rgba(10,14,28,.5)';g.beginPath();g.ellipse(48,90,20,5,0,0,TAU);g.fill();blit(g,who,48,88,dir,anim,f,false,anim==='dodge'?(now/1000*9)%TAU:0)}
/* Loop */
/* Phones play in landscape only. mobileLand: the phone landscape layout (joystick bottom left, attack cluster bottom
   right, small status top left). rotateWait: a phone held upright sees the turn-sideways notice and solo play waits. */
const ROTATE_Q=window.matchMedia?window.matchMedia('(pointer:coarse) and (orientation:portrait) and (max-width:600px)'):null;
const rotateWait=()=>!!(ROTATE_Q&&ROTATE_Q.matches);
function mobileLand(){return touchMode&&W>H&&H<=600}
/* the joystick's resting place in the phone landscape layout */
function joyHome(){if(!mobileLand()||joy.on)return;const el=$('joystick'),x=Math.min(safeL+72,W*.25-58)+'px',y=(H-84)+'px';if(el.style.left!==x)el.style.left=x;if(el.style.top!==y)el.style.top=y;el.firstElementChild.style.transform=''}
/* Camera views, changed with V (or View under More on touch) and remembered: normal (wide), close up, and the closest, which
   was the only one before 2026-12-02. k is how much of that old closeness each keeps; phones stay a little closer.
   Third person (2026-12-11) is the fourth and first person the fifth, in the voxel view (effects3d.js, TP), on touch too since
   2026-12-23. A change springs past its goal a little and back, with a zoom blur in the voxel view. */
const CAM=[{n:'Normal view',k:.64,touch:.78},{n:'Close up',k:.82,touch:.9},{n:'Closest view',k:1,touch:1},{n:'Third person',k:1,touch:1},{n:'First person',k:1,touch:1}];
let camMode=clamp(parseInt(store.get('dayrim-cam')||'0',10)||0,0,4),zoomBase=1,camK=1,camV=0;
/* up on the watchtower the pictures without a tilting camera show more (the others rise with the hero: vxCamStep, tpCam) */
/* near a large boss the view steps back a little (Z-313), so its head and the warnings round it are in sight: by zoom from above, by distance in third person.
   far is where it is now (0 to 1), eased over about a second so a fight never starts with a jolt */
const BOSS_FAR={zoom:big=>big>=5?.4:big>3?.2:.15,tp:big=>big>=5?1.1:big>3?.45:.35,far:0,big:3,near:260,ease:1.6};
function bossFarStep(dt){const b=G&&G.mode==='play'&&G.boss,p=G&&G.p,s=b&&!b.dead&&!b.line&&p&&STAGES[(b.kit||G.stage||1)-1],on=s&&(s.big||1)>1&&Math.hypot(b.x-p.x,b.y-p.y)<bossRoom(b)+BOSS_FAR.near;if(on)BOSS_FAR.big=s.big;
  const g=on?1:0;BOSS_FAR.far=reduced||camCalm()?g:Math.abs(g-BOSS_FAR.far)<.003?g:BOSS_FAR.far+(g-BOSS_FAR.far)*(1-Math.exp(-dt*BOSS_FAR.ease));
  /* px: how many pixels the picture moves down, so that the boss's head comes under the upper edge; x, y: the same on the ground */
  const vx=vxOn(),U=BOSS_UP;let go=0;if(on&&!(vx&&tpWant())){const T=vx&&FX3.layer&&FX3.layer.voxTop&&FX3.layer.voxTop('boss:'+b.art)*vxBig(b),y=vx?vxScreen(b.x,b.y,T||b.ah).y:(b.y-b.ah*.96-G.cam.y)*zoom+H/2,me=vx?vxScreen(p.x,p.y,0).y:(p.y-G.cam.y)*zoom+H/2;/* never so far that the player comes near the lower edge */go=clamp(Math.min(U.px+H*.15-y,U.px+H*(touchMode?.64:.76)-me),0,H*(touchMode?.14:.24))}
  U.px+=(go-U.px)*(reduced||camCalm()?1:1-Math.exp(-dt*(go<U.px?4:BOSS_FAR.ease)));if(U.px<.5&&!go){U.px=U.x=U.y=0;return}
  if(vx){const a=vxUnproject(W/2,H/2),c=vxUnproject(W/2,H/2-60);U.x=(c.x-a.x)*U.px/60;U.y=(c.y-a.y)*U.px/60}else{U.x=0;U.y=-U.px/zoom}}
const camGoal=()=>(1-BOSS_FAR.zoom(BOSS_FAR.big)*BOSS_FAR.far)*CAM[Math.min(camMode,2)][touchMode?'touch':'k']*(G&&G.p&&G.p.fz>200&&!(vxOn()&&(vxFollow()||tpWant()))?.72:1)*(1-RX_FAR.zoom*relaxFarK())/* relax mode's far view (V) */,camViews=()=>vxOn()||(touchMode||VSV.on)&&!FX3.failed&&vxAllowed()?5:3;camK=camGoal();
/* after the last view comes the cinematic one (views.js), which is never remembered */
function cycleCam(){const m=camViews(),c=vxOn()?1:0,n=m+c,g0=camGoal();if(c&&!cineOn()&&camMode>=m-1&&cineStart()){G.camNote={t:1.6,s:'Cinematic view',i:m,n};return}cineStop();camMode=camMode>=m-1?0:camMode+1;if(VSV.on)vsCam();else{if(touchMode&&camMode===3&&!vxOn())setGfx('voxel');/* only the voxel world has these views */store.set('dayrim-cam',String(camMode))}G.camNote={t:1.6,s:CAM[camMode].n,i:camMode,n};
  if(reduced||camCalm()){camK=camGoal();camV=0}else camV-=(camGoal()-g0)*2.5;if(tpWant())tpLock();else tpUnlock();if(touchMode&&camMode>2&&vxOn())povFirst()}
function camStep(dt){bossFarStep(dt);const g=camGoal();if(camK!==g||camV){const w=10;camV+=((g-camK)*w*w-1.2*w*camV)*dt;camK+=camV*dt;if(Math.abs(camK-g)<.002&&Math.abs(camV)<.01){camK=g;camV=0}}CAMFX.zoomV=camV;cineStep(dt);
  const z=zoomBase*camK;if(zoom!==z)zoom=z;if(G.camNote&&(G.camNote.t-=dt)<=0)G.camNote=null;if(tpLocked()&&(G.mode!=='play'||!tpWant()))tpUnlock()}
/* Third person turns the camera with the mouse: the pointer is locked to the game while it plays (Esc or a menu frees it, and
   the next click on the game takes it again without attacking) */
const tpLocked=()=>document.pointerLockElement===canvas;
function tpLock(){if(touchMode||!tpWant()||tpLocked()||G.mode!=='play'||!canvas.requestPointerLock)return;try{const r=canvas.requestPointerLock();if(r&&r.catch)r.catch(tpLockFail)}catch(e){tpLockFail()}}
/* A page that may not take the pointer, or a browser still letting it go after Esc, must not swallow every click: after a refusal the
   next clicks play as usual for a moment, and after three in a row for good (the crosshair is then the cursor, pov.js tpFree) */
const TP_LOCK={fails:0,t:0},tpLockFail=()=>{const n=performance.now();if(n-TP_LOCK.t<60)return;TP_LOCK.t=n;TP_LOCK.fails++},tpCanLock=()=>TP_LOCK.fails<3&&(!TP_LOCK.fails||performance.now()-TP_LOCK.t>1500);
document.addEventListener('pointerlockerror',tpLockFail);document.addEventListener('pointerlockchange',()=>{if(tpLocked()){TP_LOCK.fails=0;TP.cx=null;povFirst()}});
function tpUnlock(){if(tpLocked()&&document.exitPointerLock)document.exitPointerLock()}
/* in play, the aim follows the mouse; in third person, where the camera looks */
/* the way the thumb points, in the world: again every frame, as the view turns under a thumb that rests */
function joyTurn(){if(!joy.on||joy.id===null)return;const c=Math.cos(moveRot),s=Math.sin(moveRot),x=joy.rx||0,y=joy.ry||0;joy.dx=x*c-y*s;joy.dy=x*s+y*c}
function aimStep(dt=0){joyTurn();const p=G.p;cineKeys(dt);pickShow();if(p)p.pov=tpWant();if(cineOn()){mouse.x=p.x+Math.cos(CINK.a)*240;mouse.y=p.y+Math.sin(CINK.a)*240;if(touchMode){/* leaving it, you still look the way you went */touchCur.a=CINK.a;touchCur.G=G}return}if(touchMode&&!tpWant()){curStep(dt);return}if(tpWant()){tpEdge(dt);if(tpAim(dt)){if(touchMode){/* the same way when the view changes to one from above */touchCur.a=TP.yaw;touchCur.G=G}return}}if(mouse.sx!==undefined){const w=scrPt(mouse.sx,mouse.sy);mouse.x=w.x;mouse.y=w.y}}
/* The flashlight: F takes it out and puts it away, in every kind of graphics; see torchAt in render.js and vxLamp. net.js tells the server (torSync), and the others see it too. */
let torchOn=false;
const nearDowned=()=>{const p=G.p,r=archKey(p.char)==='medic'?120:60;return(G.players||[]).some(q=>q!==p&&q.deadT>0&&dist(p,q)<=r&&sameFloor(p,q))||!onTower()&&(G.npcs||[]).some(q=>q.wounded&&!q.dead&&dist(p,q)<=Math.max(r,80))};
function toggleTorch(){const p=G.p;if(!p||p.deadT>0||p.respawnT>0)return;
  torchOn=!torchOn;sfx('ping');text(p.x,p.y-118,torchOn?(nightness(G.hour)<.3?'Flashlight on. It helps at night':'Flashlight on'):'Flashlight off','#ffe7a8')}
/* The HUD's size on a computer screen: 30% smaller than before (owner request 2026-12-10, "so I can see more and focus
   on the game"), but never under .8 so small windows stay readable. Touch screens keep the old size for fingers. */
const HUD_SIZE={k:.7,min:.8};
function resize(){const r=$('screen').getBoundingClientRect();W=Math.max(1,r.width);H=Math.max(1,r.height);dpr=Math.min(picDots(),window.devicePixelRatio||1);canvas.width=Math.round(W*dpr);canvas.height=Math.round(H*dpr);zoomBase=Math.max(H/560,W/980);zoom=zoomBase*camK;portraitMode=touchMode&&W<640&&H>W;$('screen').classList.toggle('mland',mobileLand());hudK=portraitMode?1:touchMode?clamp(H/640,1,2.5):Math.max(HUD_SIZE.min,clamp(H/640,1,2.5)*HUD_SIZE.k);const cs=getComputedStyle($('screen'));hudTop=parseFloat(cs.paddingTop)||0;hudBottom=parseFloat(cs.paddingBottom)||0;safeL=parseFloat(cs.getPropertyValue('--sl'))||0;safeR=parseFloat(cs.getPropertyValue('--sr'))||0;$('screen').style.setProperty('--k',hudK);
  /* the finger buttons keep to the right quarter of the picture, under the map: --u is one of four across, five down */if(touchMode)$('screen').style.setProperty('--u',Math.floor(clamp(Math.min(((portraitMode?W*.5:W*.25)-safeR-8)/4,(H-hudTop-hudBottom-hudMapS()*hudK-48)/5),30,60))+'px')}
/* the shape of the picture with a mouse: widescreen, 16 to 9, with black above and below on a taller screen (every Mac), or the whole window */
let wideOn=store.get('dayrim-shape')!=='fill';
function setWide(on){wideOn=on;store.set('dayrim-shape',on?'wide':'fill');$('screen').classList.toggle('wide',on);resize()}
$('screen').classList.toggle('wide',wideOn);
addEventListener('orientationchange',resetTouch);
if('ResizeObserver'in window)new ResizeObserver(resize).observe($('screen'));else addEventListener('resize',resize);
let last=performance.now(),statT=0,touchStatusT=0;
function tickPlay(now,dt){
  smRest();if(G.mode==='menu')smMenuFace();
  if(selfTalk&&G.mode==='play'&&(selfTalk.t-=dt)<=0)selfTalk=null;// before the branches: online it used to stay for good
  if(G.mode==='play'&&!tpWant()&&!G.relax)povWatch(dt);// third person: its camera calls it (tpCam)
  if(netOn()){if(G.mode==='play')aimStep(dt);if(G.mode==='play')lockStep();netUpdate(dt);if(G.mode==='talk'){if(G.p.deadT>0||G.p.hp<giverHp-1)dlgAbort();else{giverHp=G.p.hp;dlgTick(dt,now)}}}
  else if(G.mode==='play'&&bigMapOn()){/* playing alone, the game waits while you read the map */}
  else if(G.mode==='play'&&!rotateWait()){aimStep(dt);lockStep();const sd=povSlow(dt);stepTaps(()=>update(G.hitStop>0?(G.hitStop-=dt,dt*.08):bossSlow(sd)))}
  else if(G.mode==='title'||G.mode==='menu'){G.t+=dt;if(G.mode==='title')drawPreview(now)}
  else if(G.mode==='talk'){G.t+=dt;dlgTick(dt,now)}}
/* the numbers of the count before a game, then "Game on!" (game.js START) */
const CNT={n:0,g:null,go:0,say:''};
function countDraw(now){const el=$('cnt'),n=counting()?Math.max(1,Math.ceil(G.pvp?G.pvp.t:G.count)):0;if(!el)return;
  if(n!==CNT.n||n&&CNT.g!==G){if(n){CNT.go=0;tone(440,440,.14,'triangle',.09)}else if(CNT.g===G&&G.mode!=='title'){CNT.go=now+START.go*1000;tone(660,660,.12,'triangle',.09);tone(990,990,.5,'triangle',.1,.09)}CNT.n=n;CNT.g=G}
  const say=!G||G.mode!=='play'||CNT.g!==G?'':n?String(n):now<CNT.go?'Game on!':'';if(say===CNT.say)return;CNT.say=say;el.hidden=!say;el.innerHTML=say?'<b class="'+(n?'':'cnt-on')+'">'+say+'</b>':''}
/* one error in a frame must never stop the game (Phase 21.20): each part is guarded, reported once, and the next frame carries on */
const TICK_ERR={};function guard(k,f){try{f()}catch(err){if(!TICK_ERR[k]){TICK_ERR[k]=err.message;console.error('In '+k+':',err)}}}
function tick(now){const dt=Math.min(.05,Math.max(0,(now-last)/1000));last=now;TP.ft=dt;requestAnimationFrame(tick);guard('the camera',()=>camStep(dt));guard('the speed of a phone',()=>ppTick(now));guard('the map',()=>bigMapStep(now));guard('the count',()=>countDraw(now));guard('the weapon sounds',armStep);
  /* a mistake in one frame of the rules must never stop the game: it is reported once and the next frame carries on */
  try{tickPlay(now,dt)}catch(err){if(!window.__updErr){window.__updErr=err.message;console.error(err)}}
  guard('the cursor',()=>{const hide=aimHidden()?'none':'';if(canvas.style.cursor!==hide)canvas.style.cursor=hide});
  guard('the quest light',questGlowStep);guard('footsteps',footsteps);guard('relax mode',()=>relaxTick(dt));guard('the views',viewsDom);guard('sound',soundWatch);
  touchStatusT-=dt;if(touchStatusT<=0){touchStatusT=.1;guard('the touch buttons',()=>{updateTouchStatus();updateScoutButton()});guard('the story button',storyButton)}
  guard('the panels',()=>{const pe=$('party');if(pe&&!pe.hidden&&G.mode!=='play')pe.hidden=true;if(qlist&&!qlist.hidden&&G.mode!=='play'){qlist.hidden=true;QLIST_H=0}if(chatEl&&!chatEl.hidden&&G.mode!=='play'){chatEl.hidden=true;CHAT_H=0;if(chatTyping())chatIn.blur()}});
  guard('the hop button',()=>{const hb=$('hopbtn'),me=G.p;if(hb){const drv=!!me&&riding(me),seat=drv&&seatedWith(me),on=G.mode==='play'&&!!me&&(!!me.rideWith||canHopIn(me)||(drv&&(!!seat||!!pickUpTarget(me))));const way=!on&&G.mode==='play'&&me&&!(me.deadT>0||me.respawnT>0)&&!(!armOn(me)&&bowNear(me))?climbDir(me):0,show=on||!!way,cw=way?'1':'';if((hb.dataset.climb||'')!==cw)hb.dataset.climb=cw;if(hb.hidden===show)hb.hidden=!show;const t=!me?'':way?(me.cl?'Let go (E)':way>0?'Climb up (E)':'Climb down (E)'):me.rideWith?'In the fire truck · Hop out (H or Space)':drv?(seat?'Drop off (H)':'Pick up (H)'):'Hop in (H)';const tt=touchMode?t.replace(/ \([^)]*\)$/,''):t;if(show&&hb.textContent!==tt)hb.textContent=tt}});
  guard('third person',povDom);guard('the result',pvpResult);
  const land=landTick();if(vsOpenNow())guard('the lobby',()=>vsDraw(now));else if(!land||LAND.n<30)/* the land covers the whole screen; the 3D world is drawn a few times behind it, so that a game starts at once */try{if(land&&(FX3.layer||G.t>15))LAND.n++;render();drawFx3(now)}catch(err){ctx=ctx0;shadowTo=null;W3.d3=false;ctx.setTransform(1,0,0,1,0,0);ctx.globalAlpha=1;ctx.globalCompositeOperation='source-over';if(!window.__renderErr){window.__renderErr=err.message;console.error(err)}}
  statT+=dt;guard('the menu',()=>{if(isDirty){isDirty=false;statT=0;renderPanel()}else if(statT>.25){statT=0;renderStats()}})}
if(matchMedia('(pointer:coarse)').matches)touchMode=true;
/* Title poster, shown once before hero selection. Play Game (or Enter) goes on to choosing a hero. */
const SPLASH=$('splash');
function splashOn(){return !!SPLASH&&!SPLASH.classList.contains('gone')}
function leaveSplash(){if(!splashOn())return;const b=$('spplay');if(b.classList.contains('go'))return;b.classList.add('go');
  setTimeout(()=>{SPLASH.classList.add('gone');titleMusic();if(G.mode!=='title')setMode('title');showModes();menuMusic();netInvite()},350)}
/* the menu's Back button and Escape: the title poster again, with its embers and Play Game */
function toTitle(){if(!SPLASH||splashOn())return;hideModes();const b=$('spplay');b.classList.remove('go');SPLASH.classList.remove('gone');titleMusic();spLast=0;requestAnimationFrame(splashTick);try{b.focus({preventScroll:true})}catch(e){}}
function initSplash(){if(!SPLASH)return;const im=$('spwords');im.src=TITLE_URLS.words;
  /* Show the title once its letters and the land behind them are decoded, and after three seconds with what there is */
  Promise.all([im.decode?im.decode().catch(()=>{}):0,Promise.race([landInit(),new Promise(ok=>setTimeout(ok,3000))])]).then(()=>SPLASH.classList.add('ready'));
  audioOn();if(ac){ac.addEventListener('statechange',titleMusic);ac.resume().catch(()=>{})}
  /* the first song starts the moment it arrives if audio is already allowed */
  const waitSong=setInterval(()=>{if(!splashOn()){clearInterval(waitSong);return}if(ac&&ac.state==='running'){titleMusic();if(frontKey)clearInterval(waitSong)}},250);const b=$('spplay');b.addEventListener('click',leaveSplash);/* it holds focus so Enter starts the game; it only lights up from focus once the player tabs to it */addEventListener('keydown',ev=>{if(ev.code==='Tab')b.classList.add('kbd')});try{b.focus({preventScroll:true})}catch(e){}requestAnimationFrame(splashTick)}
/* Embers drift slowly up across the poster */
const spEmbers=[];let spLast=0;
function newEmber(){const a=Math.random();return{x:Math.random(),y:1.02,vx:(Math.random()-.5)*.02,vy:-.03-Math.random()*.06,life:0,max:6+Math.random()*8,r:.8+Math.random()*1.8,h:a<.8?24+Math.random()*24:275+Math.random()*20,w:Math.random()*6.28}}
function drawEmbers(cv,list,dt){const w=cv.clientWidth,h=cv.clientHeight;if(!w||!h)return;const dpr=Math.min(2,devicePixelRatio||1);
  if(cv.width!==Math.round(w*dpr)){cv.width=Math.round(w*dpr);cv.height=Math.round(h*dpr)}const c=cv.getContext('2d');c.setTransform(dpr,0,0,dpr,0,0);c.clearRect(0,0,w,h);c.globalCompositeOperation='lighter';
  for(let i=list.length-1;i>=0;i--){const e=list[i];e.life+=dt;if(e.life>e.max){list.splice(i,1);continue}
    e.w+=dt*1.3;e.x+=(e.vx+Math.sin(e.w)*.008)*dt;e.y+=e.vy*dt;
    const k=1-e.life/e.max,al=Math.min(1,e.life*4)*k,x=e.x*w,y=e.y*h,r=e.r*1.2;
    const g=c.createRadialGradient(x,y,0,x,y,r*4);g.addColorStop(0,`hsla(${e.h},100%,75%,${al})`);g.addColorStop(.35,`hsla(${e.h},100%,55%,${al*.55})`);g.addColorStop(1,`hsla(${e.h},100%,45%,0)`);
    c.fillStyle=g;c.beginPath();c.arc(x,y,r*4,0,6.283);c.fill()}}
function splashTick(now){if(!splashOn())return;const dt=Math.min(.05,(now-(spLast||now))/1000);spLast=now;
  if(!matchMedia('(prefers-reduced-motion: reduce)').matches&&Math.random()<dt*14)spEmbers.push(newEmber());
  drawEmbers($('spfx'),spEmbers,dt);requestAnimationFrame(splashTick)}
demoScene();resize();setMode('title');
initModes();initSplash();
window.__dayrim={get realTest(){return REAL_TEST},setRealFire,get clay(){return{CLAY,RXA,RXM,RXV,rxMove,RX_MOVES,packLoad,RXU,relaxSetView,ex:typeof EX==='undefined'?null:EX}},hillZ,stand:(x,y)=>FX3.mod&&FX3.mod.GROUND?FX3.mod.GROUND.stand(x,y):0,HP,bigMap,pc:{pieces,HILL_TOPS,pcTop,pcRing},get versus(){return{VS,pvpWay,pvpAims}},get state(){return G},get vcam(){return VCAM},get tp(){return TP},get tpK(){return TP_K},get pov(){return{aim:POV_AIM,sens:POV_SENS,idle:POV_IDLE,slow:POV_SLOW,hold:POV_HOLD,tag:POV_TAG}},doJump,doAttack,COMBO3,JUMP,povReach,vxHeroOf,weaponOf,WATCH,HAVEN,doClimb,climbDir,climbGo,onTower,doAct,hud:{pvFace,pvWeapon,pvIcon},addCompanions,get fx3(){return FX3},tpLook,cycleCam,get relax(){return{M:RXM,A:RXA,U:RXU,S:RXS,K:RX_MODEL,begin:relaxBegin,intro:relaxIntro,ride:relaxRide,call:relaxCall,view:relaxSetView,C:RXC,CAM:RX_CAM,cut:rxCut,torch:relaxTorch,own:relaxOwnView,torchOn}},get camMode(){return camMode},get cam(){return W3.f&&W3.f.cam},get camMotion(){return camMotion},set camMotion(v){if(CAM_MOTIONS.includes(v))camMotion=v},net,objTargets,get sound(){return{song:!!songSrc,victory:victoryOn(),duck:musDuck?+musDuck.gain.value.toFixed(2):1,songWait:musBusy(),quiet:ac?+(musQuiet-ac.currentTime).toFixed(2):0,t:ac?+ac.currentTime.toFixed(2):0,late:!!lateMus,birds:ambGains.ambA?+ambGains.ambA.gain.value.toFixed(2):null,boss:bossMus&&bossMus.k,announced:[...(window.__annLog||[])],ambiencePlaying:!!ambGain,layers:Object.fromEntries(Object.entries(ambGains).map(([k,g])=>[k,+g.gain.value.toFixed(3)])),steps:(window.__stepLog||[]).length,loaded:Object.keys(SOUND_BUF),menuPlaying:frontKey==='menu'||(!!frontKey&&!splashOn()),frontSong:frontKey,frontOrder:frontOrder.slice(),frontI,firstBloodAt:firstBloodAt===-Infinity?null:Math.round(firstBloodAt),titlePlaying:!!frontKey&&splashOn(),titleGain:frontGain&&+frontGain.gain.value.toFixed(2),ambiencePlaying:!!ambGain,layers:Object.fromEntries(Object.entries(ambGains).map(([k,g])=>[k,+g.gain.value.toFixed(3)])),context:ac&&ac.state,muted}},enterStage,summonBoss,recalc,frame,SPECS,update,keys,mouse,doDash,usePotion,useFast,useMagic,setMode,newRun,gymCost,shopCost,SKILLS,dropLoot,VOICE_BUF,voice,doUlt,addRage,doMove,KIT_OF,KIT,spawnVillainPair,spawnMob,SHOP,GYM,recLevel,quota,xpNeed,STAGES,idx,MW,MH,T,dist,los,drawBossSprite,bossPose,drawBossDeath,doHeal,wearBest,equipWeapon,weaponDamage,WEAPONS,METHODS,STATS,guardArmor,ROSTER,STORY,storyBegin,storyMap,storyDone,storyAct,dlgNext,dlgSkip,showModes,killEnemy};
requestAnimationFrame(tick);
