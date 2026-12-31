/* ---------- C1, C2 and C3 in clay, in Relax mode (owner 2027-01-01): everything they can do that no key did ----------
   A panel (G, the Moves button on a touch screen) with a button for each. A move is one clip for each body in it (RXA.m, played by relaxAnim over their own moves and eased in and
   out like all the rest); walking off, getting on or off, or another move ends it. With his friend, C2 first walks to her place beside C1.
   foot, seat, park: where it can be done. up: the arms and back only, so the legs keep pedalling. at: her place from C1 (metres to his left, metres ahead, turned by degrees).
   The land, the light and the sky stay as they were: only the three of them are clay. ---- */
const RX_MOVES=[
  ['With C2',[['HighFive','High five',{at:[.588,0,0]}],['StickyFive','High five that sticks',{at:[.588,0,0]}],['Dance','Dance',{at:[.66,0,0],loop:1}],['Twirl','Twirl',{at:[0,.35,180],loop:1}],['Secret','Hear a secret',{at:[.69,0,0]}],['SitDown','Look at the stars',{at:[.56,0,0],then:'SitGround'}],['BuildBike','Make the bicycle',{at:[.56,-.05,-90],me:[-.56,-.05,90],bike:'MakeItself'}]]],
  ['C1',[['RollUp','Roll up',{boy:1,then:'MakeHimself'}],['LongArm','Pull his arm longer',{boy:1}],['Splat','Land flat',{boy:1}],['Call','Call',{boy:1}],['TuftPuff','Blow at his tuft',{boy:1}],['KickStone','Kick a pebble',{boy:1}],['Laugh','Laugh',{boy:1}],['Cheer','Cheer',{boy:1}]]],
  ['C2',[['RollUp','Roll up',{girl:1,then:'MakeHerself'}],['Balloon','Float like a balloon',{girl:1}],['HelmetOff','Out of her helmet',{girl:1}],['MoonWalk','Moon steps',{girl:1,loop:1}],['Rocket','Three, two, one',{girl:1}],['Spin','Spin',{girl:1}],['KnockGlass','Knock on her helmet',{girl:1}],['Laugh','Laugh',{girl:1}],['JumpClay','Jump',{girl:1}]]],
  ['On the bike',[['RideNoHands','No hands',{seat:1,up:1,loop:1}],['RideStand','Stand on the pedals',{seat:1,loop:1,g:'RideHold'}],['LegsOut','Legs out',{seat:1,loop:1,g:'RideFly'}],['RideHighFive','High five',{seat:1,up:1,loop:1,g:'RideHighFive',two:1}],['RideBump','Over a bump',{seat:1,g:'RideBump',bike:'RideBump'}],['RideFly','C2: arms out',{seat:1,loop:1,only:'girl',g:'RideFly',two:1}],['RidePoint','C2: look, up there',{seat:1,loop:1,only:'girl',g:'RidePoint',two:1}]]],
  ['C3',[['MakeItself','Make itself',{bike:'MakeItself'}],['Hop','Hop',{bike:'Hop'}],['WingsGone','Wings go',{bike:'WingsGone'}],['WingsGrow','Wings grow',{bike:'WingsGrow'}]]]];
/* seconds of one turn of the looping clips that play by themselves here */
const RX_SECS={RideNoHands:3,RideFly:2,RidePoint:2.417,RideHighFive:2,RideStand:1};
const RXV={open:false,snd:new Map(),last:-9,ans:'',list:null,on:''};
const rxClay=()=>RXM.st==='ready'&&!!RXM.clay,rxFull=k=>/^(MakeItself|Hop)$/.test(k),rxWing=k=>/^Wings/.test(k);
const rxPart=(who,k,o={})=>{const c=RXM.rigs[who].clips.get(k);return c?Object.assign({k,t:0,d:c.duration,loop:false},o):null};
function rxMoveEnd(){const M=RXA.m;if(!M)return;M.boy=M.girl=null;if(M.bike&&!rxWing(M.bike.k))M.bike=null;M.pair=null;RXV.on='';rxPanelLit()}
/* start one. gi, i: its place in RX_MOVES. Returns true when it began */
function rxMove(gi,i){if(!rxClay()||!G.relax||G.mode!=='play')return false;const [k,n,o]=RX_MOVES[gi][1][i],R=G.relax,b=R.bike,m=R.mate,p=G.p,id=gi+'.'+i,M=RXA.m,no=s=>{relaxSay(s);return false};
  if(o.loop&&RXV.on===id){rxMoveEnd();return false}
  if(o.seat){if(!b.rider||b.mount>0||b.off||b.landing)return no('Get on the bike first');if(o.two&&(!b.mate||b.mateT>0))return no('Your friend has to be on the back for that');if(o.bike&&b.z>0)return no('Only on the ground')}
  else if(o.bike&&!o.at){if(rxWing(k)?b.fly:b.rider||b.go)return no(rxWing(k)?'Not in the air':'Get off the bike first')}
  else if(o.boy||o.at){if(b.rider||b.go||p.sit||airborne(p)||p.jcT>0||relaxSwims(p))return no(p.sit?'Get up first':'Only on foot')}
  if(o.girl||o.at){if(m.seat||m.sit||m.toSit)return no('Your friend has to stand for that');if(!rxNear(o.at?420:500))return no('Your friend is too far away')}
  if(o.me&&Math.hypot(p.x-b.x,p.y-b.y)>RELAX.bike.reach*1.6)return no('Do that beside the bike');
  if(!o.bike||o.at||o.seat)rxMoveEnd();const q={loop:!!o.loop,then:o.then,up:!!o.up};
  if(o.at){let c={x:p.x,y:p.y,a:p.face||0};if(o.me){c=b;const s=bikeSpot(b,o.me[1]*RX_MODEL.s,o.me[0]*RX_MODEL.s);p.x=s.x;p.y=s.y;p.face=p.moveA=b.a-o.me[2]*Math.PI/180}const s=bikeSpot(c,o.at[1]*RX_MODEL.s,o.at[0]*RX_MODEL.s);
    if(blocked(s.x,s.y,6))return no('Not enough room here');M.pair={k,q,x:s.x,y:s.y,a:c.a-o.at[2]*Math.PI/180,t:0,go:false,bike:o.bike,px:p.x,py:p.y}}
  else if(o.seat){if(o.only!=='girl')M.boy=rxPart('boy',k,q);if(o.g&&b.mate&&!(b.mateT>0))M.girl=rxPart('girl',o.g,{loop:q.loop});if(o.bike)M.bike=rxPart('bike',o.bike)}
  else if(o.bike)M.bike=rxPart('bike',o.bike);else if(o.boy)M.boy=rxPart('boy',k,q);else M.girl=rxPart('girl',k,q);
  RXV.on=id;rxPanelLit();return true}
/* one step of what is going on, before the bodies are posed */
function rxMoveStep(dt){const M=RXA.m,R=G.relax,b=R.bike,m=R.mate,p=G.p,ride=!!b.rider,seated=ride&&!(b.mount>0)&&!(b.off&&b.offT>0);if(!M)return;
  const P=M.pair,foot=ride||b.go||p.sit||p.moving||airborne(p)||p.jcT>0;
  if(P){if(foot||m.seat||m.sit){rxMoveEnd()}else{m.hold=Math.max(m.hold||0,.25);const x=P.x-m.x,y=P.y-m.y,q=Math.hypot(x,y);P.t+=dt;
      if(!P.go){if(q<2||P.t>4){m.x=P.x;m.y=P.y;P.go=true;M.boy=rxPart('boy',P.k,P.q);M.girl=rxPart('girl',P.k,P.q);if(P.bike)M.bike=rxPart('bike',P.bike)}else{const s=Math.min(q,Math.min(95,20+q*4)*dt);m.x+=x/q*s;m.y+=y/q*s;m.dx=x/q;m.dy=y/q}}
      if(P.go){m.dx=Math.cos(P.a);m.dy=Math.sin(P.a);if(!M.boy&&!M.girl)rxMoveEnd()}}}
  else{const seat=n=>/^(Ride|LegsOut)/.test(n);if(M.boy&&(seat(M.boy.k)?!seated||b.landing||b.v<-1:foot))M.boy=null;if(M.girl){if(seat(M.girl.k)?!m.seat||b.mateT>0||!seated||b.landing:m.seat||m.sit||m.toSit)M.girl=null;else if(!m.seat)m.hold=Math.max(m.hold||0,.25)}}
  if(M.bike&&(M.bike.k==='RideBump'?!seated||b.z>0:rxWing(M.bike.k)?b.fly:ride||b.go))M.bike=null;
  for(const [who,B] of [['boy',RXA.boy],['girl',RXA.girl],['bike',RXA.bike]]){const q=M[who];B.old=B.old||new Set();
    if(q){const was=q.t;q.t+=dt;rxMoveSound(who,q,was);let u=q.t/q.d;if(q.loop)u%=1;else if(u>=1){u=.999;if(q.then){B.old.add(q.k);B.us[q.k]=u;const n=rxPart(who,q.then,{loop:q.then==='SitGround'});M[who]=n;if(n)B.us[n.k]=0;continue}if(!(q.k==='WingsGone'))M[who]=null}B.us[q.k]=clamp(u,0,.999);B.old.add(q.k)}
    // a clip's place is kept until nothing of it shows
    for(const k of B.old)if(!(M[who]&&M[who].k===k)&&!(who==='bike'?A_W(B,k):(B.lo.w[k]||B.up.w[k]))){B.old.delete(k);delete B.us[k]}}
  if(RXV.on&&!M.pair&&!M.boy&&!M.girl&&!M.bike)rxMoveEnd()}
const A_W=(B,k)=>B.mk===k&&B.mw>.01||B.wing.w[k]>0;
/* the sounds of a move, at their places in it (the owner's list) */
function rxMoveSound(who,q,was){const I=RXV.list,F=I&&I.figures[who],name={JumpClay:'Jump',SitGround:'Sit'}[q.k]||q.k,mv=F&&F.moves[name];if(!mv||!mv.sounds||muted||!CLAY.snd)return;const a=was%q.d,z=a+(q.t-was);
  for(const s of mv.sounds)if(s.t>=a&&s.t<z||z>q.d&&q.loop&&s.t<z-q.d){const f=F.sounds[s.play],now=G.relax.t;if(!f||now-(RXV.snd.get('t'+s.play)??-9)<.12)continue;RXV.snd.set('t'+s.play,now);CLAY.snd.play({file:rxOther(f,s.play),gain:(s.gain??1)*.8,voice:s.play.startsWith('voice')})}}
/* one of several, never the one before */
function rxOther(f,k){const was=RXV.snd.get(k),l=f.length>1?f.filter(x=>x!==was):f,x=l[Math.floor(Math.random()*l.length)];RXV.snd.set(k,x);return x}
/* ---- C2 answers the bell (owner 2027-01-01: "add different multiple sound for C2 responding, when C1 press the bell"): one of fifteen, never the same twice in a row */
const RX_ANSWER=['girl_laugh_1','girl_laugh_2','girl_exclaim_1','girl_exclaim_2','girl_question_1','girl_question_2','girl_talk_1','girl_talk_2','girl_talk_3','girl_pfff_1','girl_float_1','girl_float_2','girl_count_1','girl_count_2','girl_count_3'].map(f=>f+'.mp3');
function rxBellAnswer(){if(!CLAY.snd||!RXV.list||muted||!rxNear(420))return false;const at=performance.now()/1000;if(at-RXV.last<1.3)return true;RXV.last=at;const f=rxOther(RX_ANSWER,'bell');(window.__soundLog=window.__soundLog||[]).push('answer:'+f);setTimeout(()=>{if(G&&G.relax&&!muted&&CLAY.snd)CLAY.snd.play({file:f,gain:.95,voice:true})},420);return true}
async function rxClaySounds(){if(!clayHave())return;try{const I=await clayInfo();RXV.list=I.lists.kids;await claySounds(await clayCastFiles('kids'))}catch(e){console.warn('Clay sounds:',e)}}
/* ---- the panel ---- */
function rxPanel(on=!RXV.open){const e=$('rxmoves');if(!e||!G||!G.relax)return;if(on===RXV.open)return;const L=typeof exMoves==='function'?exMoves():null;if(on&&!L&&!rxClay()){relaxSay('The moves come with the clay models');return}
  RXV.open=on;e.hidden=!on;if(!on){e.innerHTML='';if(!touchMode&&tpWant()&&G.mode==='play')tpLock();return}if(!touchMode)tpUnlock();
  const S=L||RX_MOVES.map(([t,l],g)=>[t,l.map(([k,n],i)=>[g+'.'+i,n])]);
  e.innerHTML='<div class="rxm-top"><b>'+(L?L.name:'Moves')+'</b><button type="button" class="ghost" aria-label="Close">✕</button></div><div class="rxm-l">'+(L?L.list:S).map(([t,l])=>'<h4>'+esc(t)+'</h4><div>'+l.map(([id,n])=>'<button type="button" class="tab" data-mv="'+id+'" aria-pressed="false">'+esc(n)+'</button>').join('')+'</div>').join('')+'</div>';
  e.querySelector('.ghost').onclick=()=>rxPanel(false);e.querySelectorAll('[data-mv]').forEach(b=>b.onclick=()=>{audioOn();if(L)L.pick(b.dataset.mv);else rxMove(...b.dataset.mv.split('.').map(Number));b.blur();if(touchMode&&W<H*2.4&&H<520)rxPanel(false)});rxPanelLit()}
function rxPanelLit(){if(!RXV.open)return;document.querySelectorAll('#rxmoves [data-mv]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.mv===RXV.on)))}
