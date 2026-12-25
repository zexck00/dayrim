/* ---------- The owner's weapon sounds and voices (2026-12-25; the files are in game/sounds, their list is ARMORY from tools/build.py) ----------
   cue() in game.js says what somebody's weapon or voice does, in single-player at once and online as an event ('c', server/sim-glue.js). Here that becomes their own sound,
   a word in their own gibberish, and a move of the weapon in their hand (armClip, three/weapons.js). Each weapon's sounds, and each voice, are one file, fetched when somebody
   who has them comes near. Whoever has none, or not yet, keeps the sound they had before. Nothing here changes a rule. */
const ARMK={max:24,ally:.7,near:260,far:1150,keep:{phone:36e6,pc:120e6},hush:new Set(['shot','bolt','slash','dash','boom']),shots:6,rest:1200};
/* what a weapon does in a quiet moment, after some blows or shots (its own clip and its sound), and when its owner uses their ability: the first clip the weapon has, and by set of sounds */
const ARM_REST={clip:'Reload|QuiverDraw|Vent|Shuffle|PageFlip|CorkPop|ChainRattle|LeafRustle|ServoWhir|Flick|Jingle|BoneRattle|Tap|Twirl|Spin|Adjust|FilmWind|KnuckleCrack|EmberBurst',
  s:{pistol:'reload',shotgun:'reload',tommy_gun:'reload',blaster:'vent',trick_cards:'shuffle',spell_book:'page_flip',potion_flask:'cork_pop',holy_censer:'chain_rattle',living_herb:'leaf_rustle',mecha_fists:'servo_whir',knife:'flick',staff:'tap',spear:'spin',trident:'spin',flash_camera:'film_wind',fists:'knuckle_crack',longbow:'quiver_draw',forge_hammer:'ember_burst'}};
const ARM_ABIL={clip:'PowerUp|DoubleBlast|HomeRun|WoodSplit|BookSlam|WindBlast|HolyPulse|Bloom|RocketPunch|CardFan|FrostCrack|BoneRattle|SoulRip|GlassShatter|DarkRing|GroundSlam|WaterSplash|MirrorImage|Spin|FlashPop|FlameWhoosh|FlameBurst|KnuckleCrack|Cock',
  s:{pistol:'cock',shotgun:'pump',blaster:'power_up',baseball_bat:'home_run',fire_axe:'metal_clang',spell_book:'book_slam',gale_gauntlets:'wind_blast',holy_censer:'chime',living_herb:'bloom',mecha_fists:'steam_hiss',trick_cards:'card_fan',staff:'tap',reaper_scythe:'blade_ring',dark_blade:'dark_ring',forge_hammer:'anvil_clang',trident:'water_splash',spear:'spin',knife:'flick',orb:'cast',sword_shield:'shield_bash',longbow:'string_pull',medkit:'heal',cursed_candle:'curse_whisper',fists:'knuckle_crack',potion_flask:'slosh'}};
const ARM={packs:new Map(),on:[],mem:new WeakMap(),said:new Map(),clips:new Map(),n:0,seed:0,hushT:0,lookT:0,last:new Map(),talk:new Map(),log:[]};
/* how a hero's or villain's body sounds when it is struck (the rival_ sets); everybody else is 'normal' */
const ARM_BODY={Phantom:'ghost','Soul Stealer':'ghost',Cyborg:'mechanical','Mecha Tyrant':'mechanical','Cyber Priest':'mechanical',Guardian:'heavy',Firefighter:'heavy',Beastmaster:'heavy','Demon Knight':'heavy','Soul Forger':'heavy',Prodigy:'light',Ranger:'light','Chrono Thief':'light','Mirror Jester':'light',Phantasm:'ghost'};
/* a stage's own foes are minions with a part to play: they have the voice and the body of that part */
const ARM_ROLE={stalker:'Stalker',lurker:'Lurker',webber:'Webber',bloater:'Bloater',lightbreaker:'Lightbreaker',corruptor:'Corruptor'};
/* a villager keeps one voice for good: it goes with who they are, not with the moment. The people of the story have their own (the names in STORY_CAST) */
const TOWN_VOICE={Clerk:'shopkeeper',Busker:'man_light',Sweeper:'old_man',Mail:'man_light',Tourist:'man_light',Patron:'woman_warm',Gardener:'woman_warm',Builder:'man_deep',Shopper:'woman_bright',Plumber:'man_deep',Commuter:'man_light',Barista:'woman_bright',Elder:'old_woman',Janitor:'old_man',Chef:'man_deep',Guard:'man_deep',Carpenter:'man_deep',Singer:'woman_bright',Fisher:'man_light',Oldman:'old_man',Nurse:'woman_warm',Baker:'woman_warm',Initiate:'man_light',Smuggler:'woman_warm',Falconer:'royal_falconer',
  maren:'old_woman',odalys:'woman_warm',holt:'man_deep',tolliver:'old_man',brakka:'man_deep',quill:'old_woman',nell:'woman_bright',aldous:'old_man',sallow:'man_deep',wick:'village_boy',vesh:'woman_warm',tam:'man_light',jo:'man_light',hanna:'woman_warm',finn:'man_light',lune:'woman_bright',ysolde:'woman_warm'};
const TOWN_ANY=['man_light','woman_warm','man_deep','woman_bright','old_man','old_woman'];
/* by which name somebody is on the lists: a foe that is on none is a Recruit or a Veteran */
function armName(o){if(!o)return'';if(o.char)return o.char;const V=ARMORY.voice||{};return o.scrapGolem?'Scrap Golem':o.shieldbearer?'Shieldbearer':ARM_ROLE[o.role]||(V[o.name]?o.name:V[o.art]?o.art:o.mob?(o.mob==='strong'?'Veteran':'Recruit'):o.name||'')}
const armMe=()=>netOn()?G.p:G.players[0];
/* the voice of a hero, villain, minion or boss by name, or of a villager ('' for an animal, and for whoever has none yet) */
function voiceKey(name,id,town){const S=ARMORY.say||{},T=k=>S[TOWN_VOICE[k]]?TOWN_VOICE[k]:'';if(id&&T(id))return T(id);const V=(ARMORY.voice||{})[name];if(V)return V;if(T(name))return T(name);
  if(!town||!S[TOWN_ANY[0]])return'';let h=0;for(const c of String(name))h=(h*31+c.charCodeAt(0))%997;return TOWN_ANY[h%TOWN_ANY.length]}
/* the set of sounds of what somebody holds: their own weapon, or what they picked up (PICK in tools/build.py). A wolf or a shade holds nothing */
function armSet(o){if(!o)return'';let k;if(o.char){if(wolfForm(o)||shadeForm(o))return'';k=(o.weapon===weaponOf(o.char)&&!bowOn(o)&&!hellOn(o)?ARMORY.sound:ARMORY.psound||{})[o.weapon===weaponOf(o.char)&&!bowOn(o)&&!hellOn(o)?o.char:o.weapon]}else k=(ARMORY.sound||{})[o.name];return Array.isArray(k)?k[0]:k||''}
/* whose voice: a villager's goes with who they are, everybody else's with their name */
const armVoice=o=>{const town=!(o.char||o.role||o.kind);return voiceKey(town?o.art||o.name:armName(o),town?o.cast:undefined,town)};
const armBody=o=>{const n=armName(o);if(!n)return'';const c=(ARMORY.creature||{})[n];if(c)return c;return(ARMORY.voice||{})[n]?'rival_'+(ARM_BODY[n]||'normal'):''};
const armMem=o=>{let m=ARM.mem.get(o);if(!m)ARM.mem.set(o,m={shots:0,shotAt:0,relAt:0,guard:false,loops:null});return m};

/* one file: {url, st:0 waiting, 1 there, -1 failed, head, buf} */
function armNeed(k){if(!k||!ac)return null;let P=ARM.packs.get(k);if(!P){const say=k.startsWith('say:'),url=say?(ARMORY.say||{})[k.slice(4)]:(ARMORY.snd||{})[k];if(!url)return null;P={k,url,say,st:0,buf:{},size:0,at:0};ARM.packs.set(k,P);
    fetch(url).then(r=>{if(!r.ok)throw new Error(r.status);return r.arrayBuffer()}).then(b=>armRead(P,b)).then(()=>{P.st=1},e=>{P.st=-1;P.at=performance.now();console.warn('Sounds unavailable',k,e)})}
  if(P.st===-1&&performance.now()-P.at>30000){ARM.packs.delete(k);return null}if(P.st>=0)P.at=performance.now();return P}
async function armRead(P,b){const n=new DataView(b).getUint32(0,true),H=P.head=JSON.parse(new TextDecoder().decode(new Uint8Array(b,4,n))),base=4+n;
  // unpacked at the rate they were made at (voices 24 kHz), and lower on phones: a weapon is about 2 MB then
  let c=ac;const hz=P.say?24000:touchMode?32000:0;if(hz)try{c=new (window.OfflineAudioContext||window.webkitOfflineAudioContext)(1,1,hz)}catch(e){c=ac}
  const read=([at,len])=>new Promise((ok,no)=>{const r=c.decodeAudioData(b.slice(base+at,base+at+len),ok,no);if(r&&r.catch)r.catch(()=>{})});
  const sets=P.say?Object.entries(H.clips).map(([k,f])=>[k,f]):Object.entries(H.s).map(([k,s])=>[k,s.f]);if(P.say){P.bank=await read(H.syllables.f);P.size+=P.bank.length*4}
  for(const [k,f] of sets){const L=[];for(const q of f){const u=await read(q);P.size+=u.length*4*u.numberOfChannels;L.push(u)}P.buf[k]=L}}
/* what nobody near has needed for a while goes, once there is a lot of it */
function armTidy(){let n=0;for(const P of [...ARM.packs.values()].filter(P=>P.st===1).sort((a,b)=>b.at-a.at)){n+=P.size;if(n>ARMK.keep[touchMode?'phone':'pc']&&performance.now()-P.at>20000)ARM.packs.delete(P.k)}}

/* how loud from there: all of it nearby, less farther off, nothing beyond far */
function armGain(x,y){const me=armMe();if(!me||x===undefined)return 1;const d=Math.hypot(x-me.x,y-me.y);return d<ARMK.near?1:d>ARMK.far?0:Math.max(.12,1-(d-ARMK.near)/(ARMK.far-ARMK.near))}
const armAlly=o=>{const me=armMe();return !!(o&&o.char&&o!==me&&!(G.pvp&&me&&o.tm!==me.tm))};
function armStop(q){if(q.off)return;q.off=true;try{const t=ac.currentTime;q.g.gain.setTargetAtTime(0,t,.02);q.s.stop(t+.12)}catch(e){}}
/* one sound, at most ARMK.max at a time: your own before the others', then the newer one. a: {r: which version (0 to 99), v: how loud, own, hold} */
function armStart(buf,loop,a){const v=a.v;if(!(v>.01))return null;const L=ARM.on;if(L.length>=ARMK.max){let w=null;for(const q of L)if(!q.off&&!q.hold&&(!q.own||a.own)&&(!w||q.own<w.own||q.own===w.own&&q.at<w.at))w=q;if(!w)return null;armStop(w);L.splice(L.indexOf(w),1)}
  try{const s=ac.createBufferSource(),g=ac.createGain(),q={s,g,own:a.own?1:0,at:performance.now(),hold:!!a.hold,off:false,v,stop(){armStop(q)}};s.buffer=buf;s.playbackRate.value=.97+(a.r*7%100)*.0006;if(a.hold&&loop){s.loop=true;s.loopStart=loop[0];s.loopEnd=loop[1]}g.gain.value=v;s.connect(g).connect(mainOut());s.onended=()=>{const i=L.indexOf(q);if(i>=0)L.splice(i,1)};s.start(ac.currentTime+(a.wait||0));L.push(q);return q}catch(e){return null}}
/* the sound id (a base name such as 'attack', or one of its own) of set k. True when that set is there: then the old sound stays silent, even if this one is too far off */
function armPlay(k,id,a){const P=armNeed(k);if(!P||P.st!==1)return false;const n=P.head.base&&P.head.base[id]||id,B=P.buf[n];if(!B||!B.length)return false;const t=performance.now(),key=k+'|'+n;
  if(!a.hold){/* five pellets landing at once are one hit */if(t-(ARM.last.get(key)||0)<45)return true;ARM.last.set(key,t)}
  const q=armStart(B[a.r%B.length],P.head.s[n].loop,Object.assign({},a,{v:(a.v===undefined?1:a.v)*armGain(a.x,a.y)*(a.ally?ARMK.ally:1)}));if(q)ARM.log.push(key),ARM.log.length>60&&ARM.log.shift();return a.hold?q||true:true}
/* a word in somebody's own voice. One mouth says one thing at a time: a cry (3) cuts off a shout (1). False when their voice isn't there */
function armSay(o,clip,lvl,a){const key=armVoice(o),P=key&&armNeed('say:'+key);if(!P||P.st!==1)return false;const B=P.buf[clip];if(!B)return false;const t=performance.now(),S=ARM.said.get(o);
  if(S&&t<S.until&&S.lvl>=lvl)return true;if(clip==='hurt'&&S&&t<S.hurt)return true;if(S&&S.q)S.q.stop();const b=B[a.r%B.length],q=armStart(b,null,{r:a.r,own:a.own,v:armGain(a.x,a.y)*(a.ally?ARMK.ally:1)});
  ARM.said.set(o,{until:t+b.duration*1000,lvl,q,hurt:clip==='hurt'?t+900:S?S.hurt:0});if(ARM.said.size>60)for(const [k,s] of ARM.said)if(s.until<t)ARM.said.delete(k);if(q)ARM.log.push('say:'+key+'|'+clip);return true}
/* a move of the weapon in somebody's hand (its own clip, three/weapons.js): vxHeroOf passes it on */
function armClip(o,k){if(o&&o.char)ARM.clips.set('p'+(o.id||1),{k,n:++ARM.n,at:performance.now()})}
function armCueOf(uid){const c=ARM.clips.get(uid);if(!c)return null;const age=(performance.now()-c.at)/1000;if(age>4){ARM.clips.delete(uid);return null}return{k:c.k,n:c.n,age}}

/* a moment (cue in game.js). r: 0 to 99, the same on every screen */
function armCue(o,w,old,r,v,x,y){let ok=false;if(w.startsWith('perk')){pkCue(w.slice(4),o,v,r,x,y);return}if(!G||!o&&w!=='surf'){if(old)sfx(old);return}
  const me=armMe(),t=performance.now(),a={r,x,y,own:o===me,ally:armAlly(o)},m=o?armMem(o):null,set=armSet(o);
  // the weapon's own moves, with the sound on or off
  if(o&&o.char){if(w==='attack'&&t-m.relAt>=90||w==='release'){m.shots++;m.shotAt=t}if(w==='release'){m.relAt=t;armClip(o,'ChargedRelease')}if(w==='block')armClip(o,'ShieldBlock');if(w==='ability'||w==='ult')armClip(o,ARM_ABIL.clip)}
  if(v&&(w==='struck'||w==='guard')){const s=G.players.find(q=>(q.id||1)===v);if(s)armClip(s,'Hit')}
  if(ac&&!muted)switch(w){
    case'attack':if(!o.char){/* a foe makes ready: about one time in three it shouts */ok=!!armVoice(o)&&armHas(o);if(ok&&r<34)armSay(o,'attack',1,a);break}
      if(t-m.relAt<90){ok=armHasSet(set);break}ok=armPlay(set,'attack',a);if(r<(set==='hellfire'?4:34))armSay(o,'attack',1,a);break;
    case'swing':ok=armPlay(set,'attack',a);break;
    case'release':ok=armPlay(set,'charged_release',a);if(ok)ARM.hushT=t+40;if(r<34)armSay(o,'attack',1,a);break;
    case'draw':case'holster':ok=armPlay(set,w,a);break;
    case'struck':case'guard':{const s=v?G.players.find(q=>(q.id||1)===v):null,b={r,x,y,own:s===me,ally:armAlly(s)},hit=!!s&&armPlay(armSet(s),'hit',b);
      ok=w==='guard'?armPlay('surfaces','shield',b):armPlay(armBody(o),'hit',b);ok=ok||hit;if(o.char)armSay(o,'hurt',2,a);else if(!o.role&&!o.kind)armSay(o,'hurt',2,a);break}
    case'block':ok=armPlay('surfaces','shield',a);if(armPlay(set,'shield_block',a))ok=true;break;
    case'hurt':if(o.char){ok=armPlay(armBody(o),'hit',a);ok=armSay(o,'hurt',2,a)||ok}else ok=armSay(o,'hurt',2,a);break;
    case'downed':case'die':ok=armPlay(armBody(o),'down',a);ok=armSay(o,w,3,a)||armSay(o,'downed',3,a)||ok;break;
    case'spot':ok=armSay(o,'spot',2,a)||armSay(o,'exclaim',2,a);break;
    case'ability':ok=armSay(o,'ability',2,a);if(ARM_ABIL.s[set])armPlay(set,ARM_ABIL.s[set],a);break;
    /* no shout: the name of the ultimate is spoken at that moment (ultSay) */case'ult':ok=true;if(ARM_ABIL.s[set])armPlay(set,ARM_ABIL.s[set],a);break;
    case'roar':ok=armSay(o,'roar',3,a);break;case'phase':ok=armSay(o,'phase_change',3,a);break;
    case'surf':if(o&&set){ok=armPlay('surfaces',v,a);if(v==='stone'&&r%4===0)armPlay(set,'ricochet',a)}break}
  if(!ok&&old)sfx(old)}
const armHasSet=k=>{const P=armNeed(k);return !!P&&P.st===1};
const armHas=o=>{const P=armNeed('say:'+armVoice(o));return !!P&&P.st===1};
cue=(o,w,old,v,x,y)=>armCue(o,w,old,ARM.seed=(ARM.seed+37)%100,v,x===undefined&&o?o.x:x,y===undefined&&o?o.y:y);
/* the same from a room's server */
function armNet(e){const [,ref,w,old,r,v,name,x,y]=e,id=+String(ref).slice(1),L=ref[0]==='p'?G.players:ref[0]==='e'?G.enemies:ref[0]==='n'?G.npcs:null,o=L&&L.find(q=>(q.id||1)===id)||(name?{name,x,y,role:ref[0]==='e'?'gone':undefined}:w==='surf'?armMe():null);armCue(o,w,old,r|0,v,x===undefined&&o?o.x:x,y===undefined&&o?o.y:y)}
/* a charged blow has its own sound: the ones it was put together from stay out of it. And what somebody else does (SNDP in game.js) is softer the farther away they are,
   and nothing beyond ARMK.far. A boss, a bell, a link and an ally who falls or gets up are for the whole party, wherever they are */
const SFX_ALL=/^(boss_|link_|bell|stash|rivalDown)/,SFX_PARTY=/^(downed|revive_)/;
{const sfx0=sfx;sfx=n=>{if(performance.now()<ARM.hushT&&ARMK.hush.has(n))return;const q=SNDP;if(q&&G&&!netOn()&&q!==armMe()){sfxFrom(n,q,sfx0);return}sfx0(n)}}
function sfxFrom(n,q,play=sfx){const me=armMe();if(!q||!me||q===me||SFX_ALL.test(n)||!G.pvp&&SFX_PARTY.test(n))return play(n);const k=armGain(q.x,q.y)*(armAlly(q)?ARMK.ally:1);if(!(k>.01)||!ac||muted)return;if(k>=1)return play(n);
  const out=mainOut(),g=ac.createGain();g.gain.value=k;g.connect(out);const was=softBus;softBus=g;try{play(n)}finally{softBus=was}}

/* every picture: what lasts (a charge, the shield going up, a reload in a quiet moment), and what to fetch */
function armStep(){if(!G||!ARMORY.snd)return;const t=performance.now(),live=G.mode==='play'&&!muted,me=armMe();
  for(const p of G.players||[]){const m=armMem(p),set=live?armSet(p):'',busy=live&&p.chg>0&&!(p.deadT>0),a={r:(t/7|0)%100,x:p.x,y:p.y,own:p===me,ally:armAlly(p)};
    if(busy&&!m.loops&&set){m.loops=[];armPlay(set,set==='longbow'?'string_pull':'cock',a);for(const id of ['charge','glow_hum','hum_loop']){const q=armPlay(set,id,Object.assign({hold:true},a));if(q&&q.stop)m.loops.push(q)}if(!m.loops.length)m.loops=null}
    else if(!busy&&m.loops){m.loops.forEach(q=>q.stop());m.loops=null}
    if(!!p.guard!==m.guard){m.guard=!!p.guard;if(m.guard&&live&&!armPlay(set,'shield_raise',a))sfxFrom('guard',p)}
    if(m.shots>=ARMK.shots&&t-m.shotAt>ARMK.rest){m.shots=0;if(G.mode==='play'&&armSet(p)&&!p.hol&&!(p.chg>0)&&!(p.deadT>0)){armClip(p,ARM_REST.clip);const id=ARM_REST.s[set];if(id&&armPlay(set,id,a)&&id==='reload')armPlay(set,'shell_drop',Object.assign({wait:.35},a))}}}
  armBubbles(live,me);
  for(const q of ARM.on)if(q.hold&&!q.off&&!(G.players||[]).some(p=>{const m=ARM.mem.get(p);return m&&m.loops&&m.loops.includes(q)}))q.stop();
  if(t-ARM.lookT<400||!me)return;ARM.lookT=t;if(G.mode==='title')return;/* the line of everybody's ultimate */if(ac&&!G.relax)for(const p of G.players)if(p.char&&!p.summon)voiceNeed(lineKey(ultOf(p)[0]));if(G.relax){for(const k of Object.values(ARMORY.relax||{}))armNeed('say:'+k);return}armNeed('surfaces');const near=(o,d)=>Math.hypot(o.x-me.x,o.y-me.y)<d;
  for(const p of G.players)if(near(p,1500)){armNeed(armSet(p));armNeed(armBody(p));armNeed('say:'+voiceKey(p.char))}
  for(const e of G.enemies||[])if(!e.dead&&e.name&&near(e,1100)){armNeed(armSet(e));armNeed(armBody(e));armNeed('say:'+armVoice(e))}
  for(const c of [...(G.npcs||[]),...(G.props||[]).filter(o=>o.kind==='sq_giver')])if(!c.dead&&near(c,420))armNeed('say:'+voiceKey(c.art||c.name,c.cast,true));armTidy()}

/* ---------- Talking: the voice babbles while the letters appear (dayrim-voices.js in game/sounds) ---------- */
/* says a line for the talk box. on(n): so many letters are to be seen; end(): done. {stop()} or null when there is no voice for it (yet) */
function armTalk(key,text,on,end,v=1){const P=key&&!muted&&ac&&ac.state==='running'?armNeed('say:'+key):null;if(!P||P.st!==1)return null;const g=ac.createGain();g.gain.value=v;g.connect(mainOut());ARM.log.push('talk:'+key);
  try{const L=DayrimVoices.say(ac,g,P.bank,P.head,text,{speed:1.12,onLetter:on,onEnd:end});return{seconds:L.seconds,stop(){try{g.gain.setTargetAtTime(0,ac.currentTime,.015)}catch(e){}L.stop()}}}catch(e){console.warn('Voice off',e);return null}}
/* the same for the words in a balloon over somebody's head (a villager's remark, a hero thinking aloud): no letters to wait for, softer with the distance, and at most two at a time.
   It stops when the balloon goes, when the one who spoke is hurt or gone, or when a talk box opens */
function armBubbles(live,me){const T=ARM.talk,box=typeof DLG!=='undefined'&&!!DLG.on;for(const [c,q] of T)if(q.L&&(!live||box||c.dead||c.wounded&&q.w!==1||!q.on())){q.L.stop();q.L=null}
  for(const [c,q] of T)if(!q.L&&!q.on())T.delete(c);if(!live||box||!me)return;const say=(o,text,key,on,v)=>{const was=T.get(o);if(was&&was.s===text)return;if(was&&was.L)was.L.stop();let n=0;for(const q of T.values())if(q.L)n++;const L=n<2&&v>.05?armTalk(key,text,null,()=>{const q=T.get(o);if(q&&q.s===text)q.L=null},v*.6):null;if(L||!armTalkWaits(key))T.set(o,{s:text,L,on,w:o.wounded?1:0})};
  for(const c of G.npcs||[])if(c.qt>0&&c.quip&&!c.dead){const s=c.quip;say(c,s,armVoice(c),()=>c.qt>0&&c.quip===s&&(G.npcs||[]).includes(c),Math.hypot(c.x-me.x,c.y-me.y)<420?armGain(c.x,c.y):0)}
  if(selfTalk){const s=selfTalk.s,p=G.players.find(q=>(q.id||1)===selfTalk.id);if(p)say(p,s,voiceKey(p.char),()=>!!selfTalk&&selfTalk.s===s,armGain(p.x,p.y))}}
/* Relax mode: the boy and the girl call to each other when one waves, looks up or rings the bell (rxGest in relax.js) */
function armRelax(who,k,at){if(!ac||muted)return;const key=(ARMORY.relax||{})[who==='boy'?'The boy':'The girl'],P=key&&armNeed('say:'+key),c={wave:who==='boy'?'exclaim':'laugh',look:who==='boy'?'question':'exclaim'}[k],B=P&&P.st===1&&P.buf[c];if(!B)return;ARM.seed=(ARM.seed+37)%100;const q=armStart(B[ARM.seed%B.length],null,{r:ARM.seed,own:true,v:.8,wait:at+.15});if(q)ARM.log.push('say:'+key+'|'+c)}
const armTalkWaits=key=>{const P=key&&!muted&&ac&&ac.state==='running'?armNeed('say:'+key):null;return !!P&&P.st===0};
