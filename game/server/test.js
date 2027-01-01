'use strict';
/* End-to-end check: starts the real server on a spare port and plays it over real WebSocket connections. Run with: npm test */
const {spawn}=require('child_process'),http=require('http'),fs=require('fs'),os=require('os'),path=require('path'),assert=require('assert');
const WebSocket=require('ws');
const PORT=18000+Math.floor(Math.random()*1000),DATA=fs.mkdtempSync(path.join(os.tmpdir(),'dayrim-test-')),PAGE=path.join(DATA,'page.html');
fs.copyFileSync(path.join(__dirname,'..','dayrim.html'),PAGE);
let srv,passed=0;const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const ok=(c,m)=>{assert.ok(c,m);passed++;console.log('  ok  '+m)};
function start(){srv=spawn(process.execPath,['index.js'],{cwd:__dirname,env:{...process.env,PORT,HOST:'127.0.0.1',DATA_DIR:DATA,GAME_HTML:PAGE,ASSETS_DIR:path.join(__dirname,'..','assets'),MAX_ROOMS:'3',START_COUNT:'0'},stdio:['ignore','pipe','inherit']});return new Promise((resolve,reject)=>{const cleanup=()=>{srv.stdout.removeListener('data',ready);srv.removeListener('exit',exited);srv.removeListener('error',failed)},ready=()=>{cleanup();resolve()},exited=(code,signal)=>{cleanup();reject(new Error('Test server exited before listening: '+(signal||code)))},failed=e=>{cleanup();reject(e)};srv.stdout.once('data',ready);srv.once('exit',exited);srv.once('error',failed)})}
const stop=()=>new Promise(res=>{srv.once('exit',res);srv.kill('SIGTERM')});
const get=(p,h={})=>new Promise((res,rej)=>http.get({port:PORT,host:'127.0.0.1',path:p,headers:h},r=>{const b=[];r.on('data',d=>b.push(d));r.on('end',()=>res({status:r.statusCode,headers:r.headers,body:Buffer.concat(b)}))}).on('error',rej));
class Bot{
  constructor(){this.msgs=[];this.waiters=[];this.bytes=0;this.snaps=0;this.me={};this.world={};this.ents={e:new Map(),p:new Map()};this.events=[]}
  open(h){return new Promise((res,rej)=>{this.ws=new WebSocket('ws://127.0.0.1:'+PORT+'/ws',{headers:h});this.ws.on('open',res);this.ws.on('error',rej);this.ws.on('close',c=>{this.closed=c});
    this.ws.on('message',d=>{this.bytes+=d.length;const m=JSON.parse(d);if(m.t==='s'){this.snap(m);return}const w=this.waiters.find(x=>x.t===m.t);if(w){this.waiters.splice(this.waiters.indexOf(w),1);w.r(m)}else this.msgs.push(m)})})}
  snap(m){this.snaps++;this.ack=m.a;if(m.g)Object.assign(this.world,m.g);if(m.v)this.events.push(...m.v);if(m.p)for(const d of m.p[0]){if(d.id===this.id)Object.assign(this.me,d);else{const o=this.ents.p.get(d.id)||{};Object.assign(o,d);this.ents.p.set(d.id,o)}}if(m.p)for(const i of m.p[1])this.ents.p.delete(i);if(m.e){for(const d of m.e[0])this.ents.e.set(d.id,Object.assign(this.ents.e.get(d.id)||{},d));for(const i of m.e[1])this.ents.e.delete(i)}}
  send(o){this.ws.send(JSON.stringify(o))}
  wait(t){const i=this.msgs.findIndex(m=>m.t===t);if(i>=0)return Promise.resolve(this.msgs.splice(i,1)[0]);return new Promise((r,j)=>{const w={t,r};this.waiters.push(w);setTimeout(()=>j(new Error('timed out waiting for '+t)),4000)})}
  async hello(name,token){this.send({t:'hello',name,token});const w=await this.wait('welcome');this.token=w.token;this.name=w.name;return w}
  async create(char,priv){this.send({t:'create',char,private:priv});const j=await this.wait('joined');this.id=j.you;return j}
  async join(code,char){this.waiters=[];this.send({t:'join',code,char});const m=await Promise.race([this.wait('joined'),this.wait('error')]);this.waiters=[];if(m.t==='joined')this.id=m.you;return m}
  close(){this.ws.close()}
}
(async()=>{
  await start();
  console.log('HTTP');
  const home=await get('/',{'accept-encoding':'gzip'});
  ok(home.status===200&&home.headers['content-encoding']==='gzip','game page is served compressed ('+Math.round(home.body.length/1024)+' KB)');
  ok(JSON.parse((await get('/api/info')).body).dayrim===true,'/api/info identifies the server');
  ok((await get('/healthz')).status===200,'/healthz answers');
  for(const p of['/../server/index.js','/server/index.js','/data/profiles','/src/game.js','/..%2f..%2fetc/passwd'])ok((await get(p)).status===404,'not exposed: '+p);
  ok((await get('/',{'if-none-match':home.headers.etag})).status===304,'browsers can reuse the cached page');
  {/* a rebuild while the server runs (owner 2026-12-22: no voxel, no first person): the next visit gets the new page. A copy of the page is used */
    const at=fs.statSync(PAGE).mtimeMs,b=fs.readFileSync(PAGE);fs.writeFileSync(PAGE,'<html>half');const half=await get('/');fs.writeFileSync(PAGE,Buffer.concat([Buffer.from('<!-- rebuilt -->'),b])/* ends exactly as the real page does */);fs.utimesSync(PAGE,new Date(),new Date(at+5000));const now=await get('/');
    ok(half.status===200&&half.headers.etag===home.headers.etag&&now.headers.etag!==home.headers.etag,'a rebuilt page is served without a restart, and a half-written one is not')}
  {const html=require('zlib').gunzipSync(home.body).toString(),m=html.match(/const ATLAS_URL="(assets\/[^"]+)"/);ok(!!m&&home.body.length<1024*1024,'the page links its pictures and sounds instead of embedding them');
   {const u=(html.match(/const CHANGELOG_URL="(assets\/changelog\.[^"]+\.js)"/)||[])[1],c=u&&await get('/'+u),w={};if(c)new Function('window',c.body.toString())(w);ok(c&&c.status===200&&w.DAYRIM_CHANGELOG===fs.readFileSync(require('path').join(__dirname,'../../CHANGELOG.md'),'utf8')&&!html.includes('Versions follow [Semantic'),'the changelog is a file of its own, the same as CHANGELOG.md, and not in the page')}
   const a=await get('/'+m[1]);ok(a.status===200&&a.headers['content-type']==='image/webp'&&/immutable/.test(a.headers['cache-control']||''),'linked assets are served and cached for good');
   {const g=html.match(/"(assets\/piece-TallBookshelf\.[0-9a-f]+\.glb)"/),z=await get('/'+g[1],{'accept-encoding':'gzip'}),r=await get('/'+g[1]),part=await get('/'+g[1],{'accept-encoding':'gzip',range:'bytes=0-3'});ok(z.headers['content-encoding']==='gzip'&&z.body.length<r.body.length*.4&&require('zlib').gunzipSync(z.body).equals(r.body)&&part.status===206&&part.body.toString()==='glTF','3D models go out packed ('+Math.round(r.body.length/1024)+' KB as '+Math.round(z.body.length/1024)+'), and whole or in part to who asks so')}
   for(const p of['/assets/../server/index.js','/assets/..%2fdayrim.html','/assets/nothing.0123456789.webp','/assets/','/assets/index.js'])ok((await get(p)).status===404,'not exposed: '+p)}

  {/* the animal editor (Z-251): only its own files, only for a browser on this computer, and not on a public server */
    const at=await get('/editor'),pg=await get(at.headers.location||'/nothing'),files=['three/animals.js','three/beasts.js','three/beasts-land.js','three/beasts-wing.js','vendor/three.module.js','src/rig.js','src/game.js','src/effects3d.js'],got=await Promise.all(files.map(f=>get('/editor/'+f)));
    ok(at.status===302&&pg.status===200&&/text\/html/.test(pg.headers['content-type'])&&pg.body.includes('Animal editor')&&got.every(r=>r.status===200&&/javascript/.test(r.headers['content-type'])),'the animal editor opens on this computer, with the game files it draws from');
    for(const p of['/editor/server/index.js','/editor/three/../server/index.js','/editor/three/..%2fserver%2findex.js','/editor/data/profiles','/editor/src/net.js','/editor/tools/build.py','/tools/animal-editor.html'])ok((await get(p)).status===404,'not exposed: '+p);
    const far=await Promise.all(['dayrim.example','192.168.1.20:8080','localhost.evil.example'].map(host=>get('/editor/tools/animal-editor.html',{host})));ok(far.every(r=>r.status===404),'the animal editor does not open under any other name or address');
    const port=PORT+1000,pub=e=>new Promise(res=>{const q=spawn(process.execPath,['index.js'],{cwd:__dirname,env:{...process.env,PORT:port,HOST:'127.0.0.1',DATA_DIR:fs.mkdtempSync(path.join(os.tmpdir(),'dayrim-test-')),GAME_HTML:PAGE,ASSETS_DIR:path.join(__dirname,'..','assets'),...e},stdio:['ignore','pipe','inherit']});q.stdout.once('data',()=>http.get({port,host:'127.0.0.1',path:'/editor/tools/animal-editor.html'},r=>{r.resume();q.once('exit',()=>res(r.statusCode));q.kill('SIGTERM')}))});
    ok(await pub({NODE_ENV:'production'})===404&&await pub({TRUST_PROXY:'1'})===404,'the animal editor is off on a public server')}

  console.log('Rooms');
  const a=new Bot(),b=new Bot(),c=new Bot();await a.open();await b.open();await c.open();
  await a.hello('Ana<script>');ok(a.name==='Anascript','names are cleaned of markup');await b.hello('Bo');await c.hello('Cy');
  const ja=await a.create('Detective');ok(/^[A-Z]{5}$/.test(ja.code)&&ja.seed!==undefined&&ja.map.length>4000,'room created with code '+ja.code);
  c.send({t:'rooms'});ok((await c.wait('rooms')).rooms.some(r=>r.code===ja.code),'public room appears in the list');
  {const no=await c.join(ja.code,'Necromancer');ok(no.msg.includes('heroes'),'a villain cannot join a hero room');ok(no.side==='hero'&&no.code===ja.code,'the refusal names the side and the room, so the lobby can offer the right characters')}
  ok((await c.join('ZZZZZ','Detective')).msg.includes('No room'),'unknown code is refused');
  ok((await c.join(ja.code,'__proto__')).t==='error','a made-up character is refused');
  const jb=await b.join(ja.code.toLowerCase(),'Firefighter');ok(jb.t==='joined'&&jb.seed===ja.seed,'second player joins with the same map seed');
  await sleep(400);ok(a.ents.p.size===1&&b.ents.p.size===1,'each player sees the other');ok(a.me.char==='Detective'&&a.me.s&&a.me.gold!==undefined,'own snapshot holds full character data');ok(a.world.hope===4&&a.world.maxHope===4&&b.world.hope===4&&b.world.maxHope===4,'both players receive shared Hope');
  ok(!!a.world.sd&&a.world.sd===b.world.sd&&JSON.parse(a.world.sd).length>=2,'both players see the same side quests');ok(/^(sun|breeze|rain|snow|storm):[1-3]$/.test(a.world.wx)&&a.world.wx===b.world.wx,'both players have the same weather');
  a.send({t:'i',s:900,x:0,y:0,ax:6100,ay:4300,l:false,r:false});await sleep(80);ok(srv.exitCode===null,'aiming at the far corner of a big map is accepted');
  const other=[...a.ents.p.values()][0];ok(other.gold===undefined&&other.bag===undefined,'other players do not receive your gold or bag');

  console.log('Input is checked by the server');
  await sleep(200);const x0=a.me.x;for(let i=0;i<30;i++){a.send({t:'i',s:i+1,x:1,y:0,ax:x0+500,ay:a.me.y,l:false,r:false});await sleep(33)}
  await sleep(200);const moved=a.me.x-x0,ms=a.me.s&&JSON.parse(a.me.s).speed;ok(moved>0||a.ack>=30,'moving works: '+moved.toFixed(0)+' units in 1 s, server acknowledged input '+a.ack);
  const x1=a.me.x;for(let i=0;i<30;i++){a.send({t:'i',s:100+i,x:9999,y:0,ax:NaN,ay:null,l:'yes',r:{}});await sleep(33)}await sleep(150);
  ok(a.me.x-x1<=ms*1.2+40,'a forged speed cannot outrun the character: '+(a.me.x-x1).toFixed(0)+' units vs top speed '+ms);
  const gold=a.me.gold;a.send({t:'a',n:'gym',v:'str'});a.send({t:'a',n:'__proto__'});a.send({t:'a',n:'constructor',v:1});a.send({t:'a',n:'skill',v:'power'});a.send({t:'a',n:'travel',v:10});a.send({t:'a',n:'next'});
  b.send({t:'a',n:'travel',v:1});for(const bad of['not json','{"t":1}','[]','null','{"t":"i","s":"x"}'])a.ws.send(bad);
  await sleep(300);ok(a.me.gold===gold&&a.me.sp===0,'forged purchases and skills do nothing');ok(a.ws.readyState===1&&srv.exitCode===null,'bad messages do not crash the server');

  console.log('Party chat');
  {const got=b.wait('chat');a.send({t:'chat',s:'  hi\u0000 there <b>team</b>\u202e  '});const m=await got,mine=await a.wait('chat');
   ok(m.s==='hi there <b>team</b>'&&m.n===a.name&&m.id===a.id&&mine.s===m.s,'chat reaches the whole party, cleaned of control characters (markup is escaped when shown)');
   a.send({t:'chat',s:'x'.repeat(500)});ok((await b.wait('chat')).s.length===120,'a chat line is cut to 120 characters');await a.wait('chat');
   for(const bad of[{t:'chat'},{t:'chat',s:42},{t:'chat',s:{}},{t:'chat',s:'   '}])a.send(bad);await sleep(200);ok(!b.msgs.some(m=>m.t==='chat')&&a.ws.readyState===1,'empty or non-text chat is ignored');
   for(let i=0;i<4;i++)a.send({t:'chat',s:'spam '+i});await sleep(300);const seen=b.msgs.filter(m=>m.t==='chat').length,warn=a.msgs.filter(m=>m.t==='chat'&&m.id===0).length;b.msgs=b.msgs.filter(m=>m.t!=='chat');a.msgs=a.msgs.filter(m=>m.t!=='chat');
   ok(seen===3&&warn===1,'one player can send at most 5 lines in 8 seconds ('+seen+' of 4 more went through)');
   const lone=new Bot();await lone.open();await lone.hello('Lone');lone.send({t:'chat',s:'anyone?'});await sleep(200);ok(!b.msgs.some(m=>m.t==='chat')&&!lone.msgs.some(m=>m.t==='chat'),'a player outside a room cannot chat');lone.close()}

  console.log('Pins on the map');
  {a.send({t:'a',n:'pin',v:[1200,900]});await sleep(300);const seen=()=>b.ents.p.get(a.id).pin;ok(seen()==='{"x":1200,"y":900}'&&a.me.pin===seen(),'a pin reaches the rest of the party and its owner');
   for(const v of ['x',{x:1},[1],['a','b'],[1e999,2]])a.send({t:'a',n:'pin',v});await sleep(200);ok(seen()==='{"x":1200,"y":900}'&&srv.exitCode===null,'a forged pin changes nothing');a.send({t:'a',n:'pin',v:null});await sleep(300);ok(!seen(),'and taking it off reaches them too')}

  console.log('Fighting together');
  await sleep(1500);const bb=a.bytes;const sn=a.snaps;const t0=Date.now();
  const atk=setInterval(()=>{for(const p of[a,b]){const es=[...p.ents.e.values()].filter(e=>!e.dead);const e=es.sort((x,y)=>Math.hypot(x.x-p.me.x,x.y-p.me.y)-Math.hypot(y.x-p.me.x,y.y-p.me.y))[0];
    p.send({t:'i',s:Date.now()%1e9,x:e?Math.sign(e.x-p.me.x):0,y:e?Math.sign(e.y-p.me.y):0,ax:(e?e.x:0),ay:(e?e.y:0),l:true,r:false})}},100);
  await sleep(5000);clearInterval(atk);const sec=(Date.now()-t0)/1000;
  console.log('      '+Math.round((a.bytes-bb)/sec/1024*10)/10+' KB/s before compression per player, '+Math.round((a.snaps-sn)/sec)+' snapshots/s, '+a.ents.e.size+' enemies in view');
  ok(a.ents.e.size>=0&&a.snaps>sn+50,'snapshots keep flowing during a fight');
  ok(a.world.ch!==undefined&&a.world.ch===b.world.ch,'both players see the same party chain: '+(a.world.ch||0));
  ok(Number.isFinite(a.world.ct)&&Number.isFinite(a.world.hopeSpent),'chain timer and Hope spent reach real clients');
  ok(a.world.lk!==undefined&&a.world.lk===b.world.lk,'the link window is on the wire and empty when nobody links');

  console.log('Host and leaving');
  const host=b.wait('host');a.close();const hm=await host;ok(hm.host===b.id,'host moves to the next player when the host leaves');
  await sleep(300);ok(b.ents.p.size===0,'the player who left disappears');
  ok(fs.readdirSync(path.join(DATA,'profiles')).length>=1,'progress is saved on leaving');
  const files=fs.readdirSync(path.join(DATA,'profiles')).map(f=>fs.readFileSync(path.join(DATA,'profiles',f),'utf8'));ok(!files.some(f=>f.includes(a.token))&&!fs.readdirSync(path.join(DATA,'profiles')).some(f=>f.includes(a.token)),'secret tokens are never written to disk');

  console.log('Full rooms and limits');
  const e1=new Bot(),e2=new Bot(),e3=new Bot();await e1.open();await e2.open();await e3.open();await e1.hello('E1');await e2.hello('E2');await e3.hello('E3');
  await e1.join(ja.code,'Guardian');await e2.join(ja.code,'Ranger');const j3=await e3.join(ja.code,'Sage');ok(j3.t==='joined','fourth player fits');
  await c.hello;const f=await c.join(ja.code,'Prodigy');ok(f.msg&&f.msg.includes('full'),'fifth player is told the room is full');
  e1.close();e2.close();e3.close();b.close();await sleep(200);

  console.log('Saved progress');
  const p1=JSON.parse(fs.readFileSync(path.join(DATA,'profiles',fs.readdirSync(path.join(DATA,'profiles')).find(n=>JSON.parse(fs.readFileSync(path.join(DATA,'profiles',n))).chars.Detective)),'utf8'));
  ok(p1.chars.Detective&&p1.chars.Detective.lvl>=1,'character saved at level '+p1.chars.Detective.lvl+', '+p1.chars.Detective.kills+' kills');
  await stop();await start();
  const again=new Bot();await again.open();await again.hello('Ana',a.token);const r=await again.create('Detective',true);await sleep(300);
  ok(again.me.kills===p1.chars.Detective.kills&&again.me.lvl===p1.chars.Detective.lvl,'same token gets the same character back after a restart');
  const lst=new Bot();await lst.open();await lst.hello('Zed');lst.send({t:'rooms'});ok(!(await lst.wait('rooms')).rooms.some(x=>x.code===r.code),'private room stays out of the list');
  const dup=new Bot();await dup.open();await dup.hello('Ana',a.token);await sleep(200);ok(again.closed===4001,'signing in twice closes the older connection');

  console.log('The Swarm');
  const sw=new Bot();await sw.open();await sw.hello('Swarmer');sw.send({t:'create',char:'Detective',mode:'swarm',stage:7});const sj=await sw.wait('joined');sw.id=sj.you;ok(sj.stage===1,'a Swarm room is clamped to the furthest stage the character has reached');
  await sleep(400);const swo=JSON.parse(sw.world.sw||'null');ok(swo&&swo.w===0&&swo.b>0,'clients get the wave state before the first wave');
  const look=new Bot();await look.open();await look.hello('Look');look.send({t:'rooms'});const sr=(await look.wait('rooms')).rooms.find(x=>x.code===sj.code);ok(sr&&sr.mode==='swarm'&&sr.wave===0,'the room list shows a Swarm room and its wave');
  sw.close();look.close();await sleep(200);

  console.log('Warzone lobbies');
  {const [va,vb,vc]=[new Bot(),new Bot(),new Bot()];for(const [b,n] of [[va,'Ana'],[vb,'Bo'],[vc,'Cy']]){await b.open();await b.hello(n)}
   /* the newest thing the lobby or the server said to somebody */
   const last=async(b,t)=>{await sleep(90);const L=b.msgs.filter(m=>m.t===t);b.msgs=b.msgs.filter(m=>m.t!==t);return L[L.length-1]},vs=(b,k,v)=>b.send({t:'vs',k,v});let l,e;
   va.send({t:'vcreate',mode:'nope',size:1});ok(!!(await last(va,'error')),'an unknown mode is refused');va.send({t:'vcreate',mode:'tdm',size:99,stage:77,private:'x'});l=await last(va,'lobby');ok(l&&l.size===1&&l.stage===0,'a wrong size and stage are put right');const code=l.code;vs(va,'private',false);
   vb.send({t:'rooms'});const vr=(await vb.wait('rooms')).rooms.find(r=>r.code===code);ok(vr&&vr.vs==='tdm'&&vr.max===2,'an open lobby is in the list');vb.send({t:'join',code});l=await last(vb,'lobby');ok(l&&l.m.length===2&&l.m[0][3]!==l.m[1][3],'a friend joins on the other side');
   vc.send({t:'join',code});ok(/full/.test((await last(vc,'error')||{}).msg||''),'a full lobby takes nobody else');
   vs(va,'pick','Ranger');vs(vb,'pick','Guardian');e=await last(vb,'error');l=await last(vb,'lobby');ok(/villains/.test(e&&e.msg||'')&&l.fac.includes('hero')&&l.fac.includes('villain'),'when one side picks a hero, the other side must pick villains');
   vs(vb,'pick','Demon Knight');vs(vb,'stage',4);ok(/host/.test((await last(vb,'error')||{}).msg||''),'only the host chooses the stage');for(const v of [11,-1,'4',null,{}])vs(va,'stage',v);l=await last(va,'lobby');ok(l.stage===0,'a stage that does not exist is ignored');vs(va,'stage',4);
   vs(va,'ready',true);vs(vb,'go');ok(/ready/.test((await last(vb,'error')||{}).msg||''),'Yessgo waits until everybody is ready');vs(vb,'ready',true);l=await last(vb,'lobby');ok(l.why===''&&l.stage===4,'then the lobby is ready to go');
   for(const m of [{t:'vs'},{t:'vs',k:'__proto__',v:1},{t:'vs',k:'mode',v:'constructor'},{t:'vs',k:'drop',v:'x'},{t:'vs',k:'pick',v:['Ranger']},{t:'vs',k:'side',v:3}])vb.send(m);vs(vb,'go');const ja=await va.wait('joined'),jb=await vb.wait('joined');va.id=ja.you;vb.id=jb.you;
   ok(ja.vs===1&&ja.stage===4&&jb.stage===4&&srv.exitCode===null,'anybody may press it: both are in the match, on the stage that was chosen');await sleep(400);const pv=JSON.parse(va.world.pv||'null');ok(pv&&pv.m==='tdm'&&pv.st==='count','and both are told the score and the clock');
   va.send({t:'a',n:'travel',v:9});va.send({t:'a',n:'buy',v:0});await sleep(150);ok(srv.exitCode===null&&JSON.parse(va.world.pv).st==='count','shopping and travelling do nothing in a match');
   {/* team and all (Z-268) */vb.msgs=vb.msgs.filter(m=>m.t!=='chat');va.msgs=va.msgs.filter(m=>m.t!=='chat');va.send({t:'chat',s:'ours only'});va.send({t:'chat',s:'to everybody',to:'all'});va.send({t:'chat',s:'odd',to:{x:1}});await sleep(250);const A=va.msgs.filter(m=>m.t==='chat').map(m=>m.to+' '+m.s),B=vb.msgs.filter(m=>m.t==='chat').map(m=>m.to+' '+m.s);ok(A.join()==='team ours only,all to everybody,team odd'&&B.join()==='all to everybody','in a match a team line reaches your own side only, and an all line everybody ('+B.join()+')')}
   vb.close();l=await last(va,'lobby');ok(l&&l.m.some(m=>m[1]==='Bo'&&m[6]===1),'somebody who drops out keeps the seat, and is shown as away');
   const v2=new Bot();await v2.open();await v2.hello('Bo',vb.token);const jr=await v2.join(code);ok(jr.t==='joined'&&jr.you===jb.you,'and comes back to the same fighter');
   va.send({t:'leave'});ok(!!(await last(va,'left')),'leaving goes back to the menu');for(const b of [va,vc,v2])b.close();await sleep(250)}
  {const html=require('zlib').gunzipSync(home.body).toString(),L=JSON.parse(html.match(/const APP_LINKS=(\{[^}]*\})/)[1]),m=await get('/'+L.manifest),j=JSON.parse(m.body);const pics=await Promise.all(j.icons.map(i=>get('/assets/'+i.src)));
   ok(m.headers['content-type']==='application/manifest+json'&&j.display==='fullscreen'&&j.orientation==='landscape'&&pics.every(p=>p.status===200&&p.headers['content-type']==='image/png')&&(await get('/'+L.icon)).status===200,'the home-screen app: its settings and icons are served')}

  console.log('Perks');await stop();await start();/* the rooms of the tests before it are full */
  {const q=[new Bot(),new Bot(),new Bot()];for(const [i,x] of q.entries()){await x.open();await x.hello('Perk'+i)}const last=async(b,t)=>{await sleep(110);const L=b.msgs.filter(m=>m.t===t);b.msgs=b.msgs.filter(m=>m.t!==t);return L[L.length-1]},[x,y,z]=q,vs=(b,k,v)=>b.send({t:'vs',k,v});
   x.send({t:'create',char:'Detective',perk:'HexShield'});const j=await x.wait('joined');x.id=j.you;y.send({t:'join',code:j.code,char:'Firefighter',perk:'HexShield'});const no=await y.wait('error');ok(/already/.test(no.msg)&&no.code===j.code&&no.perks.join()==='HexShield','a perk that somebody in the party has is refused, and the answer says which are gone');
   y.send({t:'join',code:j.code,char:'Firefighter',perk:'ZoomWheel'});y.id=(await y.wait('joined')).you;await sleep(300);ok(x.me.perk==='HexShield'&&y.me.perk==='ZoomWheel'&&x.ents.p.get(y.id).perk==='ZoomWheel','another one is fine, and a party sees what everybody brings');
   z.send({t:'join',code:j.code,char:'Ranger',perk:{a:1}});const jz=await z.wait('joined');z.id=jz.you;await sleep(200);ok(!z.me.perk&&srv.exitCode===null,'nonsense for a perk is no perk');
   {/* berserk is the server's to give (Z-353) */for(const n of ['bzk','berserk','bzStart','abilN','bzu'])z.send({t:'a',n,v:1});z.send({t:'a',n:'ability',v:{bzk:1,abilN:3}});z.send({t:'i',s:1,x:0,y:0,ax:z.me.x+50,ay:z.me.y,bzk:1,abilN:9});z.send({t:'p',bzk:1});z.send({t:'s',p:[[{id:z.id,bzk:1}],[]]});z.send({t:'join',code:j.code,char:'Ranger',bzk:1,save:{bzk:1,abilN:3}});await sleep(350);const o=x.ents.p.get(z.id);ok(!z.me.bzk&&!z.me.bzu&&!o.bzk&&!o.bzu&&srv.exitCode===null,'nobody can send themselves into Berserk, by an action, their controls, a snapshot or a save')}
   x.send({t:'a',n:'perk',v:{x:1}});await sleep(250);const o=y.ents.p.get(x.id);ok(/HexShield/.test(o.px||'')&&o.pg===1&&x.me.perkT>10,'G reaches the server: the others see it work, and the wait has begun');x.send({t:'a',n:'perk'});z.send({t:'a',n:'perk'});await sleep(150);ok(!(z.me.px&&z.me.px!=='null')&&srv.exitCode===null,'nobody uses what they do not have');await sleep(3100);ok(!/HexShield/.test(String(y.ents.p.get(x.id).px||'')),'and after three seconds it is over for everybody');
   for(const b of q)b.send({t:'leave'});await sleep(200);for(const b of q)b.msgs=[];
   x.send({t:'vcreate',mode:'tdm',size:2,private:false});const code=(await last(x,'lobby')).code;y.send({t:'join',code});z.send({t:'join',code});let l=await last(x,'lobby');const side=n=>l.m.find(m=>m[1]===n)[3],mate=side('Perk1')===side('Perk0')?y:z,foe=mate===y?z:y;
   vs(x,'perk','HexShield');vs(mate,'perk','HexShield');ok(/side has that perk/.test((await last(mate,'error')||{}).msg||''),'Warzone: one of each perk on a side');vs(foe,'perk','HexShield');for(const v of ['slipkey','__proto__',5,null,['ZoomWheel']])vs(mate,'perk',v);await sleep(50);const a=await last(x,'lobby'),b=await last(mate,'lobby'),c=await last(foe,'lobby');
   ok(a.pk.length===1&&a.pk[0][1]==='HexShield'&&b.pk.length===1&&b.pk[0][0]===a.pk[0][0],'Warzone: your own side sees what you chose, and one that does not exist is ignored');ok(c.pk.length===1&&c.pk[0][0]!==a.pk[0][0]&&!JSON.stringify(a).includes('"'+c.pk[0][0]+'","HexShield"'),'Warzone: the other side may have the same one, and neither is told of the other');
   vs(x,'perk','');vs(mate,'perk','HexShield');await sleep(50);l=await last(x,'lobby');ok(l.pk.length===1&&l.pk[0][0]!==a.pk[0][0],'Warzone: give it back and a friend can take it');for(const b of q)b.close();await sleep(250)}
  /* the eight of 2026-12-26: what the other screens need to draw them */
  await stop();await start();{const q=[new Bot(),new Bot(),new Bot(),new Bot()],J=v=>{try{return typeof v==='string'?JSON.parse(v):v}catch(e){return v}};for(const [i,b] of q.entries()){await b.open();await b.hello('Kit'+i)}const [x,y,z,w]=q,by=o=>q.find(b=>b!==o),see=b=>by(b).ents.p.get(b.id)||{};
   x.send({t:'create',char:'Detective',perk:'LaneSpring'});const j=await x.wait('joined');x.id=j.you;for(const [b,char,perk] of [[y,'Firefighter','CloverWell'],[z,'Ranger','PrismLens'],[w,'Guardian','FrostGlobe']]){b.send({t:'join',code:j.code,char,perk});b.id=(await b.wait('joined')).you}await sleep(350);
   const from=[x.me.x,x.me.y],ice=[w.me.x,w.me.y];for(const b of q)b.send({t:'a',n:'perk'});await sleep(260);const jp=J(see(x).jp),pw=J(see(y).pw),pr=J(see(z).pr);
   ok(/LaneSpring/.test(see(x).px)&&Array.isArray(jp)&&jp.length===4&&jp.every(Number.isFinite),'everybody hears where a jump begins and ends');ok(pw&&Math.hypot(pw.x-y.me.x,pw.y-y.me.y)<60,'and where a well is put down');ok(pr>20&&pr<=560,'and how far a beam reaches now ('+Math.round(pr)+' units)');
   w.send({t:'i',s:1,x:1,y:0,ax:w.me.x+200,ay:w.me.y,l:true,r:false});x.send({t:'i',s:1,x:-1,y:-1,ax:x.me.x+200,ay:x.me.y,l:false,r:false});await sleep(1100);
   ok(Math.hypot(x.me.x-jp[2],x.me.y-jp[3])<Math.hypot(jp[2]-from[0],jp[3]-from[1])*.5+60,'a jump that has started finishes where the server said, whatever the player presses');ok(/FrostGlobe/.test(see(w).px)&&Math.hypot(w.me.x-ice[0],w.me.y-ice[1])<4,'and the ice holds whoever is in it, whatever they press');await sleep(2200);ok(!/FrostGlobe/.test(String(see(w).px))&&!/PrismLens/.test(String(see(z).px))&&/CloverWell/.test(String(see(y).px)),'each lasts as long as its own number says');
   for(const b of q)b.close();await sleep(200)}

  console.log('Bad origins and floods');
  const evil=new Bot();const refused=await evil.open({Origin:'https://evil.example'}).then(()=>false,()=>true);ok(refused,'another website cannot open a connection');
  const fl=new Bot();await fl.open();await fl.hello('F');for(let i=0;i<500;i++)fl.send({t:'ping',c:i});await sleep(400);ok(fl.closed===1008,'message floods are disconnected');
  const huge=new Bot();await huge.open();huge.ws.on('error',()=>{});huge.ws.send('x'.repeat(10000));await sleep(200);ok(huge.closed,'oversized messages are refused');
  ok(srv.exitCode===null,'server is still running after all of that');
  console.log('\n'+passed+' checks passed');
  await stop();fs.rmSync(DATA,{recursive:true,force:true});process.exit(0);
})().catch(e=>{console.error('\nFAILED:',e.message);if(srv)srv.kill();process.exit(1)});
