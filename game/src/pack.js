/* ---------- Downloads (owner 2027-01-01: "low, medium, high (full game feature), to load/or prepares the game for all mode, how much mb needed, player can choose by itself") ----------
   The game fetches each file when it needs it. Here a player fetches them before that: on the first visit a card with three sizes, later in Settings, and in front of explore mode.
   PACK_URL is a list the build makes: [address, bytes, group] of every file. The files stay in the browser's own store for the site (they never change under one address). What clay mode
   reads is also kept in Cache Storage, which a browser empties last; that one is missing on an address without https, and then the first one does it alone. */
const PACK={list:null,busy:null,asked:false,name:'dayrim-files'};
const PACK_SET={low:{n:'Low',d:'Quick Game and Warzone: the characters, the lands and the music',g:'a'},medium:{n:'Medium',d:'Also the 3D pictures, and Relax mode',g:'ab'},high:{n:'High',d:'The full game: every sound, the 3D rooms, the clay screen and explore mode',g:'abcx'},explore:{n:'Explore mode',d:'Falcon EX and Pixie in clay',g:'x'}};
const packHave=()=>!!PACK_URL&&/^https?:$/.test(location.protocol),packMB=n=>Math.max(1,Math.round(n/1e6))+' MB';
const packStore=()=>typeof caches!=='undefined'?caches.open(PACK.name).catch(()=>null):Promise.resolve(null);
const packAbs=u=>new URL(u,document.baseURI).href;
/* one file, from the store when it is there */
async function packGet(url){const u=packAbs(url),c=await packStore();if(c){const r=await c.match(u).catch(()=>null);if(r)return r}const r=await fetch(u);if(!r.ok)throw new Error(url+': '+r.status);return r}
function packList(){if(!PACK.list){PACK.list=fetch(packAbs(PACK_URL)).then(r=>{if(!r.ok)throw new Error(r.status);return r.json()});PACK.list.catch(()=>{PACK.list=null})}return PACK.list}
const packFiles=async k=>(await packList()).filter(f=>PACK_SET[k].g.includes(f[2]));
const packSize=async k=>(await packFiles(k)).reduce((n,f)=>n+f[1],0);
/* which sizes this browser has. The mark holds the list's address, so a new version of the game asks for what is new */
const packDone=k=>{const v=store.get('dayrim-pack-'+k)===PACK_URL;return v||k!=='high'&&store.get('dayrim-pack-high')===PACK_URL||k==='low'&&store.get('dayrim-pack-medium')===PACK_URL};
const packNow=()=>['high','medium','low'].find(packDone)||'';
/* fetch a set, four files at a time. tell(done bytes, all bytes). A file that fails is tried once more; then the whole thing says so */
async function packLoad(k,tell,stop){const files=await packFiles(k),all=files.reduce((n,f)=>n+f[1],0),c=await packStore();let at=0,got=0;const one=async()=>{while(at<files.length){if(stop&&stop.stop)throw new Error('stopped');const [u,n,g]=files[at++],a=packAbs(u);for(let i=0;;i++)try{const keep=c&&g==='x';if(keep&&await c.match(a))break;const r=await fetch(a);if(!r.ok)throw new Error(u+': '+r.status);if(keep)await c.put(a,r.clone()).catch(()=>{});await r.arrayBuffer();break}catch(e){if(i)throw e}got+=n;if(tell)tell(got,all)}};
  await Promise.all([one(),one(),one(),one()]);store.set('dayrim-pack-'+k,PACK_URL);if(c){const want=new Set((await packList()).filter(f=>f[2]==='x').map(f=>packAbs(f[0])));for(const q of await c.keys())if(!want.has(q.url))c.delete(q)}return true}
/* a card with a bar while it comes. done(true) when everything is here */
function packCard(k,done){const o=$('ppick');if(o)o.remove();const d=document.createElement('div'),stop={stop:false};d.id='ppick';d.className='ppick pack';d.setAttribute('role','dialog');d.setAttribute('aria-label','Download');
  d.innerHTML='<div><b>'+PACK_SET[k].n+'</b><p role="status">Getting ready…</p><progress max="1" value="0" aria-label="Download"></progress><div class="pp-b"><button class="ghost" type="button">Stop</button></div></div>';$('screen').appendChild(d);const p=d.querySelector('p'),b=d.querySelector('progress'),end=v=>{d.remove();done(v)};
  d.querySelector('button').onclick=()=>{stop.stop=true;end(false)};
  packLoad(k,(n,all)=>{b.value=n/all;p.textContent=(n/1e6).toFixed(1)+' of '+(all/1e6).toFixed(1)+' MB'},stop).then(()=>{if(!stop.stop)end(true)},e=>{if(stop.stop)return;console.warn('Download:',e);p.textContent='The download stopped. What came is kept, so trying again is quicker';const g=document.createElement('button');g.type='button';g.className='go';g.textContent='Try again';g.onclick=()=>packCard(k,done);d.querySelector('.pp-b').prepend(g)})}
/* the first visit: how much of the game to fetch now */
async function packAsk(){if(!packHave()||PACK.asked||store.get('dayrim-packask')||$('ppick'))return;PACK.asked=true;let s;try{s=await Promise.all(['low','medium','high'].map(packSize))}catch(e){PACK.asked=false;return}if(!modesOn()||$('ppick')){PACK.asked=false;return}
  const d=document.createElement('div');d.id='ppick';d.className='ppick pack';d.setAttribute('role','dialog');d.setAttribute('aria-label','Prepare the game');
  d.innerHTML='<div><b>Prepare the game?</b><p>Fetch the files now, and everything opens faster later. They stay in this browser. Without it, the game fetches each part when you first need it.</p><div class="pk-l">'+['low','medium','high'].map((k,i)=>'<button type="button" class="ghost" data-pk="'+k+'"><b>'+PACK_SET[k].n+' <i>'+packMB(s[i])+'</i></b><span>'+PACK_SET[k].d+'</span></button>').join('')+'</div><div class="pp-b"><button class="ghost" type="button" data-pk="">Not now</button></div></div>';
  d.querySelectorAll('[data-pk]').forEach(b=>b.onclick=()=>{store.set('dayrim-packask','1');d.remove();if(b.dataset.pk)packCard(b.dataset.pk,()=>{if(modeOpen==='set')renderSettings()})});$('screen').appendChild(d)}
/* the row in Settings: the sizes are filled in when the list is here */
function packRow(){const now=packNow();if(!PACK.mb&&!PACK.busy){PACK.busy=Promise.all(['low','medium','high'].map(packSize)).then(s=>{PACK.mb=s;PACK.busy=null;if(modeOpen==='set'&&modesOn())renderSettings()},()=>{PACK.busy=null;PACK.mb=[0,0,0]})}
  return['Downloads',now?'You have '+PACK_SET[now].n+'. '+PACK_SET[now].d:'Fetch the game now, so everything opens faster later',['low','medium','high'].map((k,i)=>['pack:'+k,PACK_SET[k].n+(PACK.mb&&PACK.mb[i]?' '+packMB(PACK.mb[i]):''),now===k])]}
const packPick=k=>new Promise(ok=>packCard(k,ok));
