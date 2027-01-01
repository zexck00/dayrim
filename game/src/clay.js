/* ---------- Clay mode, the page side (owner 2027-01-01) ----------
   CLAY_ART has the addresses of the owner's clay Falcon EX, Pixie, C1, C2 and C3 (tools/build.py clay_art); everything behind them is fetched when it is needed and not before.
   Here: the lists and sounds, the clay screen (the button "Clay" on the modes page: who, and a button for everything they do), and the player for the sounds that explore mode
   (explore.js) shares. June isn't in it. The figures and their moves are the owner's, played by his own scripts (three/clay/). */
const CLAY={info:null,mod:null,three:null,S:null,cast:'falcon',smooth:store.get('dayrim-clay-smooth')!=='off',last:0,raf:0,drag:null,snd:null,at:null,err:''};
const clayHave=()=>!!(CLAY_ART&&CLAY_ART.js);
const clayUrl=u=>new URL(u,document.baseURI).href;
const clayBytes=f=>packGet(CLAY_ART.model[f]).then(r=>r.arrayBuffer());
/* the lists of moves, scenes, buttons and sounds; once */
function clayInfo(){if(!CLAY.info){CLAY.info=packGet(CLAY_ART.lists).then(r=>r.json()).then(d=>CLAY.data=d);CLAY.info.catch(()=>{CLAY.info=null})}return CLAY.info}
/* the 3D module and clay mode's own */
async function clayMods(){if(!CLAY.mod){const [w,c]=await Promise.all([import(clayUrl(THREE_WORLD_URL)),import(clayUrl(CLAY_ART.js))]);CLAY.three=w;CLAY.mod=c}return CLAY.mod}
/* ---- sounds: the owner's 213 files in two packs. One player for the screen, the choosing window and explore mode ---- */
const CLAY_BLOB=new Map(),CLAY_PACK=new Map();
async function claySounds(files){if(!ac)return null;const I=await clayInfo(),W=CLAY.three||(CLAY.three=await import(clayUrl(THREE_WORLD_URL)));if(!CLAY.snd)CLAY.snd=new W.SmoothSounds({context:ac,out:mainOut(),url:f=>CLAY_BLOB.get(f)});
  const pack=k=>{let P=CLAY_PACK.get(k);if(!P){P=packGet(CLAY_ART.snd[k]).then(r=>r.arrayBuffer());P.catch(()=>CLAY_PACK.delete(k));CLAY_PACK.set(k,P)}return P},want=files.filter(f=>I.snd[f]&&!CLAY_BLOB.has(f));
  await Promise.all(want.map(async f=>{const [k,at,len]=I.snd[f];try{const b=await pack(k),n=4+at;if(!CLAY_BLOB.has(f))CLAY_BLOB.set(f,URL.createObjectURL(new Blob([b.slice(n,n+len)],{type:'audio/mpeg'})))}catch(e){}}));
  await CLAY.snd.load(files.filter(f=>CLAY_BLOB.has(f)));return CLAY.snd}
const clayFilesOf=o=>Object.values(o&&o.sounds||{}).flat();
async function clayCastFiles(k){const L=(await clayInfo()).lists;return[...new Set(k==='falcon'?clayFilesOf(L.falcon):k==='pixie'?clayFilesOf(L.pixie):k==='duo'?[L.falcon,L.pixie,L.scenes].flatMap(clayFilesOf):Object.values(L.kids.figures).flatMap(clayFilesOf))]}
const clayHush=()=>{if(CLAY.snd)CLAY.snd.hush()};
/* ---- the screen ---- */
const clayOn=()=>{const e=$('clay');return!!e&&!e.hidden};
function clayOpen(){if(!clayHave())return;audioOn();const e=$('clay');hideModes();e.hidden=false;CLAY.err='';e.innerHTML='<div class="cl-stage" id="clstage"><p class="cl-wait" id="clwait" role="status">Getting the clay ready…</p></div>'+
   '<div class="cl-top"><button type="button" class="ghost" id="clback">‹ Back</button><h2>Clay</h2><div class="cl-tools"><button type="button" class="ghost" id="clsmooth"></button><button type="button" class="ghost" id="clturn">Turn to the front</button></div></div><aside class="cl-side"><div class="cl-who" id="clwho" role="group" aria-label="Who"></div><p class="cl-sees" id="clsees"></p><div class="cl-list" id="cllist"></div></aside>';
  $('clback').onclick=clayClose;$('clturn').onclick=()=>{if(CLAY.S)CLAY.S.home()};$('clsmooth').onclick=()=>{CLAY.smooth=!CLAY.smooth;store.set('dayrim-clay-smooth',CLAY.smooth?'on':'off');claySmoothSet()};
  const st=$('clstage');st.addEventListener('pointerdown',ev=>{CLAY.drag={x:ev.clientX,y:ev.clientY,id:ev.pointerId,far:0};try{st.setPointerCapture(ev.pointerId)}catch(e){}});
  st.addEventListener('pointermove',ev=>{const d=CLAY.drag;if(!d||d.id!==ev.pointerId||!CLAY.S)return;const dx=ev.clientX-d.x;d.far+=Math.abs(dx)+Math.abs(ev.clientY-d.y);d.x=ev.clientX;d.y=ev.clientY;if(d.far>6)CLAY.S.turn(-dx*.008)});
  st.addEventListener('pointerup',ev=>{const d=CLAY.drag;CLAY.drag=null;if(!d||d.far>6||!CLAY.S||CLAY.cast!=='pixie')return;const r=st.getBoundingClientRect(),p=CLAY.S.pick((ev.clientX-r.left)/r.width,(ev.clientY-r.top)/r.height);if(p)CLAY.S.stage.pointAt(p)});st.addEventListener('pointercancel',()=>{CLAY.drag=null});
  frontStop(.8);clayStart()}
function claySmoothSet(){const b=$('clsmooth');if(CLAY.S)CLAY.S.smooth=CLAY.smooth;if(b){b.textContent=CLAY.smooth?'Smooth':'Stop motion';b.setAttribute('aria-pressed',String(CLAY.smooth));b.title='Smooth lets one picture flow into the next. Stop motion holds each picture, as the figures were filmed'}}
async function clayStart(){try{const [M,I]=await Promise.all([clayMods(),clayInfo()]);if(!clayOn())return;const light=phoneLow()||touchMode;
    const S=CLAY.S=M.createClayShow(CLAY.three.CLAY_THREE,{bytes:clayBytes,lists:I.lists,buttons:I.buttons,light}),h=S.stage;$('clstage').prepend(S.canvas);S.canvas.className='cl-cv';S.canvas.setAttribute('aria-hidden','true');claySmoothSet();
    h.onSound=s=>{if(!muted&&CLAY.snd)CLAY.snd.play(s)};h.onBed=b=>{if(CLAY.snd&&(!b||!muted))CLAY.snd.bed(b)};h.onChange=clayLit;
    $('clwho').innerHTML=I.buttons.casts.map(c=>'<button type="button" class="tab" data-cl="'+c.id+'">'+esc(c.name)+'</button>').join('');$('clwho').querySelectorAll('button').forEach(b=>b.onclick=()=>clayWho(b.dataset.cl));
    CLAY.last=performance.now();cancelAnimationFrame(CLAY.raf);CLAY.raf=requestAnimationFrame(clayFrame);clayWho(CLAY.cast)}
  catch(e){clayFail(e)}}
function clayFail(e){console.warn('Clay mode:',e);const w=$('clwait');if(w){w.hidden=false;w.textContent='The clay did not load. Check the connection, go back and try again'}}
async function clayWho(k){if(!CLAY.S)return;CLAY.cast=k;clayHush();const I=await clayInfo(),c=I.buttons.casts.find(q=>q.id===k);if(CLAY.cast!==k||!clayOn())return;$('clwho').querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.cl===k)));
  $('cllist').innerHTML=c.groups.map(g=>'<h4>'+esc(g.title)+'</h4><div>'+g.buttons.map(b=>'<button type="button" class="tab" data-cb="'+k+'.'+b.id+'" aria-pressed="false" title="'+esc(b.sees||'')+'">'+esc(b.label)+'</button>').join('')+'</div>').join('');$('cllist').scrollTop=0;$('clsees').textContent=k==='pixie'?'Tap the stage and Pixie opens a door there':'Drag the stage to turn it';
  $('cllist').querySelectorAll('[data-cb]').forEach(b=>b.onclick=()=>clayPress(b.dataset.cb));const w=$('clwait');w.textContent='Getting the clay ready…';w.hidden=!!CLAY.S.stage.cast&&CLAY.S.stage.cast!==null&&CLAY['seen_'+k];
  try{const ok=await CLAY.S.open(k);if(ok){CLAY['seen_'+k]=true;if(CLAY.smooth)CLAY.S.smooth=true;w.hidden=true;claySounds(await clayCastFiles(k)).catch(()=>{})}}catch(e){if(CLAY.cast===k)clayFail(e)}}
async function clayPress(id){if(!CLAY.S)return;audioOn();const b=id.split('.');const c=(await clayInfo()).buttons.casts.find(q=>q.id===b[0]),q=c.groups.flatMap(g=>g.buttons).find(x=>x.id===b[1]);if($('clsees'))$('clsees').textContent=q.sees||'';try{await CLAY.S.press(id);const w=$('clwait');if(w)w.hidden=true}catch(e){clayFail(e)}}
/* the button that is on */
function clayLit(o){document.querySelectorAll('#cllist [data-cb]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.cb===o.id)))}
function clayFrame(now){if(!clayOn()||!CLAY.S)return;CLAY.raf=requestAnimationFrame(clayFrame);const st=$('clstage'),r=st.getBoundingClientRect(),dt=clamp((now-CLAY.last)/1000,0,.1);CLAY.last=now;if(muted)clayHush();const top=$('clay').querySelector('.cl-top').offsetHeight;
  try{CLAY.S.frame(dt,Math.max(64,r.width),Math.max(64,r.height),{right:0,bottom:0,top})}catch(e){clayFail(e);cancelAnimationFrame(CLAY.raf)}}
/* away: the memory goes back */
function clayFree(){cancelAnimationFrame(CLAY.raf);clayHush();if(CLAY.S){CLAY.S.dispose();CLAY.S=null}for(const k in CLAY)if(k.startsWith('seen_'))delete CLAY[k]}
function clayClose(){const e=$('clay');clayFree();e.hidden=true;e.innerHTML='';showModes();frontMusic();const b=$('modes').querySelector('[data-m=clay]');if(b)try{b.focus({preventScroll:true})}catch(x){}}
function clayKey(ev){if(ev.code==='Escape'){clayClose();return}if(ev.code==='KeyM')toggleSound()}
function initClay(){const b=$('modes')&&$('modes').querySelector('[data-m=clay]');/* not on the first page for now (owner 2027-01-01: "remove clay mode on game menu"). The screen itself is still here */if(b){b.hidden=true;b.onclick=clayOpen}}
