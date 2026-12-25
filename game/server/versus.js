'use strict';
/* The versus lobby (owner request 2026-12-23): players meet, choose sides, characters and a stage, say they are ready, and somebody presses Yessgo.
   The fight itself is src/versus.js, run by sim.js like every other room; after it everybody is back here with their seats.
   A room holds members (people and AI players). The first to choose decides whether their side plays heroes or villains, and the other side gets
   the other; in a Free for All everybody chooses freely. Nothing here touches a saved game. */
const {snapshot,newClient}=require('./sync');
/* seconds a seat is kept for somebody whose connection dropped */
const HOLD=25;
/* what a fighter may do; travelling, shops, quests and the rest belong to the story */
const ACTS=new Set(['dash','ult','special','ability','use','heal','potion','fast','magic','tonic','cycle','weapon','jump','team','unstuck','sit','ride','holster','light','perk']);
const BOTS=['Ash','Bram','Cora','Dune','Ember','Flint','Gale','Hazel','Iris','Jett'];
module.exports=({rooms,sim,send,err,makeCode,stageInfo,maxRooms,TICK,SNAP_EVERY})=>{
  const L=sim.versusLimits,chars=sim.versusChars,pick=a=>a[Math.random()*a.length|0],own=(o,k)=>typeof k==='string'&&Object.prototype.hasOwnProperty.call(o,k);
  const seats=r=>r.mode==='ffa'?L.max:r.size*2,people=r=>r.members.filter(m=>!m.ai),on=(r,s)=>r.members.filter(m=>m.side===s),teams=r=>r.mode!=='ffa';
  /* what side s plays, as the others' choices have it: 'hero', 'villain', or '' while nobody has decided. but: a member whose own choice doesn't count */
  const facOf=(r,s,but)=>{if(!teams(r))return'';for(const m of r.members){if(m===but||!m.char)continue;const f=sim.factionOf(m.char);return m.side===s?f:f==='hero'?'villain':'hero'}return''};
  const freeSide=r=>!teams(r)?0:on(r,1).length<=on(r,2).length&&on(r,1).length<r.size?1:on(r,2).length<r.size?2:on(r,1).length<r.size?1:0;
  /* why the match can't start yet, or '' */
  function why(r){if(r.st!=='lobby')return'A match is on';const M=r.members;if(teams(r)){if(on(r,1).length<r.size||on(r,2).length<r.size)return'Waiting for players: '+M.length+' of '+seats(r)}else if(M.length<2)return'Waiting for one more player';
    if(M.some(m=>!m.char))return'Everybody chooses a character first';const n=M.filter(m=>!m.ready).length;return n?'Waiting for '+n+' to be ready':''}
  function tell(r){const w=why(r),o={t:'lobby',code:r.code,priv:r.private?1:0,mode:r.mode,size:r.size,max:seats(r),stage:r.stage,st:r.st,host:r.hostId,fac:teams(r)?[facOf(r,1),facOf(r,2)]:['',''],why:w,last:r.last||null,m:r.members.map(m=>[m.id,m.name,m.char||'',m.side,m.ready?1:0,m.ai?1:0,m.c||m.ai?0:1])};
    /* the perks of your own side, and nobody else's: [who, which] */for(const m of r.members)if(m.c)send(m.c.ws,Object.assign({you:m.id,pk:r.members.filter(q=>q.perk&&(q===m||teams(r)&&q.side===m.side)).map(q=>[q.id,q.perk])},o))}
  /* does somebody on that side have it already? In a Free for All everybody is a side of their own */
  const perkGone=(r,m,id)=>teams(r)&&r.members.some(q=>q!==m&&q.side===m.side&&q.perk===id);
  function seat(r,c){const m={id:r.nextMember++,c,token:c.token,name:c.name,char:'',perk:'',side:freeSide(r),ready:false,ai:false,p:null,goneAt:0};r.members.push(m);r.clients.set(m.id,c);c.room=r;c.member=m;r.emptyAt=0;if(!r.hostId){r.hostId=m.id;r.hostName=m.name}return m}
  function create(c,m){
    if(c.room)return err(c,'You are already in a room.');
    if(!own(L.modes,m.mode))return err(c,'Choose a mode first.');if(rooms.size>=maxRooms)return err(c,'The server is full. Try again soon.');
    const S=L.modes[m.mode].sizes,r={vs:true,code:makeCode(),private:!!m.private,mode:m.mode,size:S.includes(m.size)?m.size:S[0],stage:Number.isInteger(m.stage)&&m.stage>=0&&m.stage<=L.stages?m.stage:0,st:'lobby',members:[],nextMember:1,clients:new Map(),tick:0,emptyAt:0,hostId:0,hostName:c.name,G:null,ev:null,stageChanged:false,last:null};
    rooms.set(r.code,r);seat(r,c);tell(r);console.log('versus',r.code,'+',c.name,'('+r.mode+')')}
  function join(c,r){
    const back=r.members.find(m=>!m.ai&&!m.c&&m.token===c.token);
    if(back){back.c=c;back.goneAt=0;back.name=c.name;c.room=r;c.member=back;r.clients.set(back.id,c);r.emptyAt=0;if(!r.hostId){r.hostId=back.id;r.hostName=back.name}if(r.st==='play'&&back.p){sim.versusAuto(r,back.p,false);into(r,back)}tell(r);return}
    if(r.members.length>=seats(r))return err(c,'That room is full.');seat(r,c);tell(r);console.log('versus',r.code,'+',c.name,'('+r.members.length+' of '+seats(r)+')')}
  function host(r){const h=r.members.find(m=>m.id===r.hostId);if(h&&h.c)return;const n=r.members.find(m=>m.c);r.hostId=n?n.id:0;if(n)r.hostName=n.name}
  /* a member goes: for good, or because their connection dropped. In a match an AI player takes over; in the lobby a dropped seat is kept for a while */
  function leave(c,dropped){const r=c.room,m=c.member;if(!r||!m)return;c.room=c.member=c.player=c.known=null;m.c=null;m.ready=false;r.clients.delete(m.id);
    if(r.st==='play'&&m.p){sim.versusAuto(r,m.p,true);m.goneAt=dropped?Date.now():1}else if(dropped)m.goneAt=Date.now();else r.members=r.members.filter(q=>q!==m);
    if(!dropped)m.token=null;host(r);if(!r.clients.size){r.emptyAt=dropped?Date.now():1;return}tell(r)}
  /* put a member into the running match */
  function into(r,m){const c=m.c,p=m.p;c.player=p;c.known=newClient();send(c.ws,Object.assign({t:'joined',vs:1,code:r.code,you:p.id,host:0,char:p.char,x:p.x,y:p.y,cleared:false},sim.versusInfo(r),stageInfo(r)))}
  function start(r){r.members=r.members.filter(m=>m.c||m.ai);if(why(r))return tell(r);
    const n=r.stage||1+(Math.random()*L.stages|0),fac=teams(r)?[1,2].map(s=>facOf(r,s)==='hero'?'Heroes':'Villains'):null;r.members.forEach((m,i)=>{m.tm=teams(r)?m.side:i+1});for(const m of r.members)if(m.ai){m.perk='';const left=sim.perkReady().filter(id=>!perkGone(r,m,id));m.perk=left.length?pick(left):''}
    sim.versusRoom(r,{mode:r.mode,size:r.size,stage:n,players:r.members,fac,wait:process.env.START_COUNT!=='0'});r.stageChanged=false;r.tick=0;r.st='play';r.last=null;for(const m of r.members)if(m.c)into(r,m);tell(r);console.log('versus',r.code,'starts',r.mode,'on stage',n)}
  function finish(r){const V=r.G.pvp;r.last={w:V.win,mode:r.mode,sc:V.sc};r.st='lobby';r.G=null;r.ev=null;r.members=r.members.filter(m=>m.c||m.ai);for(const m of r.members){m.p=null;m.ready=!!m.ai;if(m.c){m.c.player=null;m.c.known=null}}host(r);tell(r)}
  /* an AI player's character: the side's faction, somebody nobody has yet if possible */
  function botChar(r,m){const f=facOf(r,m.side,m),all=teams(r)?chars[f||pick(['hero','villain'])]:chars.hero.concat(chars.villain),left=all.filter(n=>!r.members.some(q=>q.char===n));return pick(left.length?left:all)}
  function act(c,m){const r=c.room,me=c.member,k=m.k,v=m.v;if(!r||!me||r.st==='play'&&me.p)return;const boss=r.hostId===me.id;
    if(k==='pick'){if(v===''){me.char='';me.ready=false}else{if(!sim.charExists(v))return;const f=facOf(r,me.side,me);if(f&&sim.factionOf(v)!==f)return err(c,'Your side plays '+(f==='hero'?'heroes':'villains')+'.');if(me.char!==v){me.char=v;me.ready=false}}}
    /* a perk, or '' for none: one of each on a side. Changing it does not undo Ready */
    else if(k==='perk'){if(v==='')me.perk='';else{const id=sim.perkOk(v);if(!id)return;if(perkGone(r,me,id))return err(c,'Somebody on your side has that perk already.');me.perk=id}}
    else if(k==='ready'){if(!me.char)return err(c,'Choose a character first.');me.ready=!!v}
    else if(k==='side'){if(!teams(r)||v!==1&&v!==2||v===me.side)return;if(on(r,v).length>=r.size)return err(c,'That side is full.');me.side=v;me.ready=false;if(me.perk&&perkGone(r,me,me.perk))me.perk='';const f=facOf(r,v,me);if(me.char&&f&&sim.factionOf(me.char)!==f)me.char=''}
    else if(k==='go'){if(why(r))return err(c,why(r)+'.');start(r);return}
    else if(!boss)return err(c,'Only the host can change that.');
    else if(k==='stage'){if(!Number.isInteger(v)||v<0||v>L.stages)return;r.stage=v}
    else if(k==='private')r.private=!!v;
    else if(k==='mode'||k==='size'){const mode=k==='mode'?v:r.mode;if(!own(L.modes,mode))return;const S=L.modes[mode].sizes,size=k==='size'?v:S.includes(r.size)?r.size:S[S.length-1];if(!S.includes(size))return;
      const room=mode==='ffa'?L.max:size*2;if(r.members.length>room)return err(c,'There are too many players here for that.');const was=r.mode;r.mode=mode;r.size=size;
      if(mode==='ffa')for(const q of r.members)q.side=0;else{const M=r.members,old=was==='ffa';for(const q of M)if(old)q.side=0;for(const s of [1,2])while(on(r,s).length>size)on(r,s).pop().side=0;for(const q of M)if(!q.side){q.side=freeSide(r);const f=facOf(r,q.side,q);if(q.char&&f&&sim.factionOf(q.char)!==f)q.char=q.ai?botChar(r,q):''}}
      for(const q of r.members){if(!q.ai)q.ready=false;if(q.perk&&perkGone(r,q,q.perk))q.perk=''}}
    else if(k==='bot'){if(r.members.length>=seats(r))return err(c,'The lobby is full.');const side=teams(r)?(v===1||v===2)&&on(r,v).length<r.size?v:freeSide(r):0,names=BOTS.filter(n=>!r.members.some(q=>q.name===n+' (AI)')),b={id:r.nextMember++,c:null,token:null,name:pick(names)+' (AI)',char:'',perk:'',side,ready:true,ai:true,p:null,goneAt:0};r.members.push(b);b.char=botChar(r,b)}
    else if(k==='drop'){const q=r.members.find(o=>o.id===v&&o.ai);if(!q)return;r.members=r.members.filter(o=>o!==q)}
    else return;
    fixBots(r);tell(r)}
  /* AI players follow the people: when a side turns to the other faction, theirs do too */
  function fixBots(r){if(!teams(r))return;for(const b of r.members)if(b.ai&&b.char){const p=r.members.find(q=>!q.ai&&q.char);if(!p)return;const f=sim.factionOf(p.char),need=b.side===p.side?f:f==='hero'?'villain':'hero';if(sim.factionOf(b.char)!==need){b.char='';b.char=pick(chars[need])}}}
  function step(r){const now=Date.now();
    if(r.st!=='play'){const old=r.members.filter(m=>!m.ai&&!m.c&&now-m.goneAt>HOLD*1000);if(old.length){r.members=r.members.filter(m=>!old.includes(m));host(r);tell(r)}return}
    sim.step(r,TICK);r.tick++;if(r.G.pvp.st==='over'&&r.G.pvp.t<=0){finish(r);return}
    if(r.tick%SNAP_EVERY)return;for(const c of r.clients.values()){if(!c.player||c.ws.readyState!==1||c.ws.bufferedAmount>262144)continue;c.ws.send(JSON.stringify(snapshot(r,c.player,c.known,r.tick)))}r.ev.length=0}
  const list=()=>[...rooms.values()].filter(r=>r.vs&&!r.private&&r.clients.size>0&&r.members.length<seats(r)).slice(0,30).map(r=>({code:r.code,vs:r.mode,size:r.size,stage:r.stage,st:r.st,count:r.members.length,max:seats(r),host:r.hostName}));
  return{create,join,leave,act,step,list,tell,ACTS}};
