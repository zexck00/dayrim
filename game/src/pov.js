/* ---------- Playing in third person (owner request 2026-12-12) ----------
   Everything here works only in the third-person view (V, the fourth view; "this fix apply to pov"): the crosshair that moves
   over the picture, what it aims at, the head that follows it, the mouse sensitivity, zoom and slow motion, the idle acts and the HUD.
   The camera itself is tpCam in effects3d.js; the rules that go with it (jump, three-click attacks, range) are POV in game.js,
   switched on per player by p.pov. Drawing and input only: nothing here decides an outcome. */

/* ---- The crosshair (owner, 2026-12-12: "multiple angle for viewing the crosshairs"; 2026-12-13: "the location must be aligned at the
   center of the character, so when it moves, the camera frame and the character heads moves together", "smoothened") ----
   The mouse steers one aim: which way (TP.yaw) and how far down or up (TP.el, its angle below the horizon, up.. down). The camera and the
   head turn with it together, so the crosshair always stands on the line through the middle of the hero; the body stays as it is until
   W, A, S, D or an attack. Looking up or down, the camera takes nearly all of it and the crosshair climbs or sinks along that line by the
   rest (lean: how much of it, soft: after about how much, each for up and for down).
   Hand movement reaches the page in uneven steps, so every frame takes only a share of what is still to come, twice over (tpSteer; ease: the
   seconds of one pass): half of a move shows after 40 ms and nine tenths after 90, and the turn changes about 3% from frame to frame instead
   of 18%. edge, edgeV: see tpEdge. */
const POV_AIM={up:-.42,down:.9,lean:[.3,.1],soft:[.12,.2],ease:.025,top:.44,low:.3,edge:.05,edgeV:2.4};
const povTilt=el=>{const d=el-TP_K.pitch,i=d<0?0:1,q=Math.abs(d);return el-POV_AIM.lean[i]*d*q/(q+POV_AIM.soft[i])*(1-clamp(TP.zm,0,1))*(1-(TP.fpk||0))};// the camera's own part; through the sights it is all of it
/* Mouse sensitivity, 20% to 300%: the pause menu's Settings tab, or [ and ] while playing. Kept on this device. */
const POV_SENS={min:.2,max:3,step:.1,k:1};
{const v=parseFloat(store.get('dayrim-povsens'));if(v>0)POV_SENS.k=clamp(v,POV_SENS.min,POV_SENS.max)}
function povSens(v,note){POV_SENS.k=Math.round(clamp(v,POV_SENS.min,POV_SENS.max)*100)/100;store.set('dayrim-povsens',String(POV_SENS.k));if(note)POV_NOTE.say('Mouse sensitivity '+Math.round(POV_SENS.k*100)+'%','[ slower · ] faster')}
/* a short note in the middle of the view; the same words again just start it over */
const POV_NOTE={a:'',b:'',t:-9,say(a,b='',d=1.8){this.a=a;this.b=b;this.t=performance.now()/1000+d}};
/* once, the first time the mouse steers this view: the keys that work differently here */
function povFirst(){if(!G||G.mode!=='play'||!G.p||!tpWant()||store.get('dayrim-povkeys'))return;store.set('dayrim-povkeys','1');const m=povArm(G.p);if(touchMode){POV_NOTE.say('Touch the picture and drag to look round.','Hold Attack and drag to aim.',7);return}POV_NOTE.say('Space jumps. A tap of Shift dodges.',m==='shoot'||m==='spell'?'Q zooms in. Hold the left button to charge':'Click up to three times for a combo',7)}
/* zoomed in, the same hand movement turns the view less: by how much narrower the view is */
const povZoomSens=()=>Math.tan(tpFov()/2)/Math.tan(TP_K.fov/2);
/* dx, dy in screen pixels; right turns right, up looks up. A browser now and then reports one huge step: no single one counts for more than 250 */
function tpLook(dx,dy){if(cineAny())return;/* the cinematic view is steered with the keys alone (views.js cineVec) */if(!(TP.k>0||tpWant())||G.mode!=='play'||!isFinite(dx)||!isFinite(dy)||!(dx||dy))return;povWake();TP.keep=null;TP.lt=performance.now();const S=POV_SENS.k*povZoomSens();TP.mx+=clamp(dx,-250,250)*S;TP.my+=clamp(dy,-250,250)*S}
/* once a frame, before the camera is worked out (tpCam): this frame's share of the movement still to come, for the aim, the camera and the head at once */
const tpTurning=()=>Math.abs(TP.mx)+Math.abs(TP.my)+Math.abs(TP.nx)+Math.abs(TP.ny);
/* how far down you can look: farther from the top of the watchtower, whose parapet would otherwise hide whoever stands within 360 units */
const povDown=()=>POV_AIM.down+.18*clamp((TP.fl-200)/200,0,1);
function tpSteer(dt){const Z=POV_AIM,dn=povDown(),m=tpTurning();if(m){const q=m<.04?1:1-Math.exp(-dt/(touchMode&&!G.relax?TURN.rest:Z.ease)),x=TP.mx*q,y=TP.my*q,u=(TP.nx+x)*q,v=(TP.ny+y)*q;TP.mx-=x;TP.my-=y;TP.nx+=x-u;TP.ny+=y-v;TP.yaw=wrapA((TP.yaw||0)+u*TP_K.sens);TP.el+=v*TP_K.sens}
  if(TP.el<Z.up||TP.el>dn){TP.el=clamp(TP.el,Z.up,dn);TP.my=TP.ny=0}TP.pitch=povTilt(TP.el)}
/* Without the pointer lock (a page that may not take it) the hidden cursor steers the same way, by how far it moves; when it has run out of
   room, in the outer edge of the view, the view goes on turning that way (edgeV: at most so fast, in radians a second) */
function tpFree(cx,cy){const r=canvas.getBoundingClientRect(),x=cx-r.left,y=cy-r.top;if(G.mode!=='play'){TP.cx=null;return}if(TP.cx!==null)tpLook(x-TP.cx,y-TP.cy);TP.cx=x;TP.cy=y}
function tpEdge(dt){if(cineAny()||TP.cx===null||tpLocked()||!tpWant()||G.mode!=='play'||!document.hasFocus())return;const Z=POV_AIM,e=(v,m)=>{const u=v/m*2-1,q=(Math.abs(u)-1)/(Z.edge*2)+1;return q>0?Math.sign(u)*Math.min(1,q)*Math.min(1,q):0},
  x=e(TP.cx,W),y=e(TP.cy,H),k=Z.edgeV*dt/TP_K.sens*POV_SENS.k*povZoomSens();if(x||y){povWake();TP.keep=null;TP.lt=performance.now();TP.mx+=x*k;TP.my+=y*k*.4}}
/* Who the crosshair is on: the nearest living enemy whose body, as drawn, is under it (with a little help for small, far ones),
   within reach and not behind a wall. Its size on screen comes from its feet and the top of its head. */
const povVox=k=>FX3.layer&&FX3.layer.voxTop&&FX3.layer.voxTop(k);
const povTop=e=>(e.kind==='boss'||e.art?TP_BIG.boss*(povVox('boss:'+e.art)*vxBig(e)||e.ah||100):(povVox(e.mob?'rig:'+e.name:vxFoeKey(e))||52)*1.55*(e.mob==='strong'?MINION_SIZE:1))*vxBodyK();
/* can a shot of this player get there? From the watchtower it goes down over the walls and hills */
const povSees=(p,e)=>p.fz>0?!losHigh(p,e,p.fz+POVK.hand,foeTall(e)*.55):losWalls(p,e);
function povPick(sx,sy,reach,more=0){const p=G.p,C=W3.f.cam;let best=null,bd=1e9;for(const e of G.enemies){if(e.dead||e.buried||!foeAlive(e))continue;const d=Math.hypot(e.x-p.x,e.y-p.y);if(d>reach+(e.r||14))continue;
    if((e.x-p.x)*C.FU[0]+(e.y-p.y)*C.FU[1]<-20)continue;
    const A=vxScreen(e.x,e.y,0),B=vxScreen(e.x,e.y,povTop(e)),hw=Math.max(13,(e.r||14)*.8*A.k),pad=Math.max(5,10-(A.y-B.y)*.1)+more;
    if(Math.abs(sx-A.x)>hw+pad||sy>A.y+pad||sy<B.y-pad)continue;const q=d+Math.abs(sx-A.x)/hw*40;if(q<bd&&povSees(p,e)){bd=q;best=e}}return best}
/* Zooming keeps its aim: a narrower view would slide the picture out from under the crosshair, so while TP.zm changes the camera turns to
   hold the point the crosshair was on (TP.keep) under it. Moving the mouse lets go. */
function povMark(C,x,y,foe){const w=Math.max(40,C.Fh[0]*(x-C.E[0])+C.Fh[1]*(y-C.E[1])),r=FX3.mod.camRay(C,TP.ax,-TP.ay),z=C.E[2]+w*r[2]/Math.max(.05,C.Fh[0]*r[0]+C.Fh[1]*r[1]),K={foe,ox:foe?foe.x:0,oy:foe?foe.y:0,zm:TP.zm,t:0};
  if(foe){const G0=FX3.mod.GROUND,g0=(G0?G0.stand(x,y):0)+(foe.az>0?foe.az:0),h=povTop(foe);return Object.assign(K,{x,y,z:g0+clamp(z-g0,h*.35,h*.85)})}// an enemy: its body, also when the crosshair only just touched it
  const s=TP.ax*w/C.fx;return Object.assign(K,{x:C.E[0]+C.Fh[0]*w+C.R0[0]*s,y:C.E[1]+C.Fh[1]*w+C.R0[1]*s,z})}
function povKeep(C,dt){let K=TP.keep;if(!K||TP.k<1)return;if(Math.abs(TP.zm-K.zm)>4e-4){if(!(K.t>0)&&TP.zm>K.zm&&!K.foe){const f=povPick(W/2+TP.ax,H/2+TP.ay,povReach(G.p),18);if(f)K=TP.keep=povMark(C,f.x,f.y,f)}K.t=.35}K.zm=TP.zm;// zooming in next to an enemy takes hold of it
  if(!(K.t>0))return;K.t-=dt;const f=K.foe&&foeAlive(K.foe)?K.foe:null,P=FX3.mod.camProject(C,K.x+(f?f.x-K.ox:0),K.y+(f?f.y-K.oy:0),K.z);if(!(P.w>30))return;
  const ex=P.x-W/2-TP.ax,ey=P.y-H/2-TP.ay;TP.yaw=wrapA(TP.yaw+Math.atan(ex/C.fx)*.85);TP.el=clamp(TP.el+Math.atan(ey/C.fy)*.85,POV_AIM.up,povDown())}
/* Third person aims through the crosshair: at the enemy under it, else at the ground it covers (which rises and dips), else, over
   the horizon, as far as this weapon reaches that way. The aim is a ground point here (aimLift in game.js). */
/* how far a shot gets towards a point before a wall stops it (hills, houses and the castle), or 0 when nothing is in the way */
function povStop(x0,y0,x1,y1){const d=Math.hypot(x1-x0,y1-y0),n=Math.ceil(d/12);for(let i=1;i<=n;i++){const x=x0+(x1-x0)*i/n,y=y0+(y1-y0)*i/n;if(wall(x/T|0,y/T|0)||havenWall(x,y,1))return d*i/n}return 0}
/* Aimed past the straight reach, a shot is thrown up (LOB in game.js): its launch angle, from how far the crosshair's line of sight rises above
   the line from the camera to the end of that reach. The line drops TP.ay/fy+tn for every unit ahead (povMark). */
function povLob(C,p,far){const M=FX3.mod,g=M.GROUND?M.GROUND.stand(p.x,p.y):0,e=Math.hypot(C.E[0]-p.x,C.E[1]-p.y),s0=(C.E[2]-g)/(far+e),r=M.camRay(C,TP.ax,-TP.ay),s=-r[2]/Math.max(.05,C.Fh[0]*r[0]+C.Fh[1]*r[1]);
  return Math.round(clamp(LOB.a0+LOB.k*(Math.atan(s0)-Math.atan(s)),LOB.a0,LOB.max)*1000)/1000}
/* among hills the line of sight is followed step by step to where it meets the ground: null when that is flat land or none in reach */
function povHill(C){const M=FX3.mod,r=M.camRay(C,TP.ax,-TP.ay),E=C.E,h=t=>E[2]+r[2]*t-M.GROUND.stand(E[0]+r[0]*t,E[1]+r[1]*t)-8;if(!M.GROUND)return null;for(let t=30;t<1500;t+=14)if(h(t)<0){let a=t-14,b=t;for(let i=0;i<5;i++){const m=(a+b)/2;if(h(m)<0)b=m;else a=m}const x=E[0]+r[0]*b,y=E[1]+r[1]*b;return hillZ(x,y)>1?{x,y}:null}return null}
/* the animal under the crosshair: a shot then goes for it, also high in the air */
function povBeast(sx,sy,reach){const p=G.p,C=W3.f.cam;let best=null,bd=1e9;for(const a of G.fauna||[]){if(a.st===5)continue;const d=dist(a,p);if(d>reach||(a.x-p.x)*C.FU[0]+(a.y-p.y)*C.FU[1]<10)continue;const A=vxScreen(a.x,a.y,a.z||0),h=FAUNA.kinds[a.k].h,B=vxScreen(a.x,a.y,(a.z||0)+h),w=Math.max(9,FAUNA.kinds[a.k].r*A.k)+5;
    if(Math.abs(sx-A.x)>w||sy>A.y+6||sy<B.y-6||d>=bd||!losWalls(p,a))continue;bd=d;best=a}return best}
function tpAim(dt=0){const C=W3.f&&W3.f.cam,p=G.p;if(!C||!C.FU||!p||!C.persp)return false;if(tpTurning()>.5)TP.keep=null;// still turning
  if(POV_IDLE.of>0){mouse.x=p.x+Math.cos(TP.yaw)*240;mouse.y=p.y+Math.sin(TP.yaw)*240;TP.foe=TP.keep=null;TP.ad=240;TP.sky=false;p.la=0;return true}// the camera is round at the face (the idle acts): straight ahead, as the view will look again
  povKeep(C,dt);
  const sx=W/2+TP.ax,sy=H/2+TP.ay,top=p.fz>0,far=top?WATCH.see:povReach(p),foe=povPick(sx,sy,povReach(p),touchMode?26:0)/* a finger aims less finely than a mouse */,M=FX3.mod,fu=C.FU,r0=C.R0,wild=foe||top?null:povBeast(sx,sy,povReach(p));let x,y;
  if(foe){x=foe.x;y=foe.y}
  else if(wild){x=wild.x;y=wild.y}
  else{const hl=G.w.hills&&G.w.hills.length?povHill(C):null;let hit=hl||M.camUnproject(C,sx,sy,8);if(!hl&&M.GROUND&&Math.hypot(hit.x-p.x,hit.y-p.y)<(top?4000:900))for(let i=0;i<2;i++)hit=M.camUnproject(C,sx,sy,8+M.GROUND.stand(hit.x,hit.y));
    // a point beside or behind the feet would spin the aim round: it stays at least aimMin ahead
    const ax=hit.x-p.x,ay=hit.y-p.y,a=Math.max(TP_K.aimMin,ax*fu[0]+ay*fu[1]),s=ax*r0[0]+ay*r0[1],dx=fu[0]*a+r0[0]*s,dy=fu[1]*a+r0[1]*s,d=Math.hypot(dx,dy),k=d>far?far/d:1;x=p.x+dx*k;y=p.y+dy*k}
  mouse.x=x;mouse.y=y;TP.foe=foe;TP.ad=Math.hypot(x-p.x,y-p.y);TP.sky=!foe&&TP.ad>=far-1;p.la=TP.sky&&!top&&povArm(p)!=='melee'&&povArm(p)!=='unarmed'?povLob(C,p,far):0;TP.wd=foe||!(TP.zm>.2)||p.la>0?0:top?TP.sky?0:losHigh(p,{x,y},p.fz+POVK.hand,0):povStop(p.x,p.y,x,y);if(!(TP.keep&&TP.keep.t>0))TP.keep=povMark(C,x,y,foe);
  const r=canvas.getBoundingClientRect();mouse.sx=r.left+sx;mouse.sy=r.top+sy;return true}
/* ---- The head follows the crosshair (owner: "when moving cursor, heads of the character moves as well") ----
   Standing still, the body stays as it is and only the head turns, together with the camera, up to 80° to a side and 35° up or down; W, A, S, D turn and
   move the body, and an attack turns it to the aim. hy (turn) and hp (nod, + is down) go to the block body with the hero record. */
const POV_HEAD={yaw:1.4,pitch:.6,q:0};
function povHead(p,face){const C=W3.f&&W3.f.cam;if(p!==G.p||!tpWant()||!C||!C.persp||TP.yaw===null)return null;let q=wrapA(TP.yaw-face);
  // behind the back the head keeps to the side it was on, so it never whips round
  if(Math.abs(q)>2.5&&q*POV_HEAD.q<0)q=POV_HEAD.q;POV_HEAD.q=q;
  return{hy:clamp(q,-POV_HEAD.yaw,POV_HEAD.yaw),hp:clamp(TP.el,-POV_HEAD.pitch,POV_HEAD.pitch)}}
/* ---- Labels (owner: "don't put labelling for minions/enemy in far, only when they appear nearby", own label out, minimised) ----
   Every label over a head goes through here in third person: an enemy's only within near (gone by far) and never through a wall,
   except that one you have just hurt shows its life for hit seconds; your own plate is gone (the corner panel has name, level and life),
   only what you say and what you picked up still shows; party members and things on the ground have their own distances.
   All at one small size, whatever the camera does, and every label fades in and out over about a fifth of a second. */
const POV_TAG={foe:[210,300],boss:[620,760],ally:[430,600],thing:[190,270],hit:2.4,seen:new WeakMap(),roles:{healer:'#80e5aa',brute:'#ffb07a',caster:'#c9a6ff',shooter:'#ffd98a',rusher:'#ff9a8a'}};
const povTagA=(d,r)=>clamp((r[1]-d)/(r[1]-r[0]),0,1);
/* what label t does now: null to leave it out, else a (opacity) and bar (only its life) */
function povTag(t){const o=t.o,p=G.p,now=performance.now()/1000,K=POV_TAG,kind=t.kind||'foe';if(kind==='thing'){const a=povTagA(dist(o,p),t.rng||K.thing);return a>.04?{a}:null}let s=K.seen.get(o);if(!s){s={a:0,t:now,hp:o.hp,hit:-9,o:0,b:0};K.seen.set(o,s)}
  const dt=Math.min(.1,now-s.t);if(dt>0){if(o.hp<s.hp-.01)s.hit=now;s.hp=o.hp;s.t=now}if(kind==='me')return{a:1,bar:false};
  const d=dist(o,p),hurt=now-s.hit<K.hit,near=povTagA(d,K[kind]||K.foe),see=kind==='ally'||near<=0||povSees(p,o),goal=see?near:0;
  s.a+=((hurt?Math.max(goal,.95):goal)-s.a)*Math.min(1,dt*9);if(s.a<.04)return null;return{a:Math.min(1,s.a),bar:goal<.05,s,dt}}
/* An enemy's label: its part in the fight in small letters, a slim life bar with its level, and a red arrow while it is after you. ta: how much of the
   words shows (0: only the bar) */
function povFoeTag(e,a,ta){const boss=e.kind==='boss',bar=ta<.04,m=bar?null:combatMark(e),w=boss?0:e.vill||e.shade?54:e.mob==='strong'||e.elite?44:34,hp=clamp(e.hp/(e.maxHp||1),0,1),col=e.vill||e.shade?'#ff4a6a':e.elite||e.mob==='strong'?'#f0b040':'#e8564a';let y=0;ctx.save();ctx.globalAlpha=a;ctx.textBaseline='middle';
  if(w&&(e.hp<e.maxHp||e.aware)){ctx.fillStyle='rgba(10,7,5,.82)';ctx.fillRect(-w/2-1.5,-6.5,w+3,7);ctx.fillStyle='#3a1c18';ctx.fillRect(-w/2,-5,w,4);ctx.fillStyle=col;ctx.fillRect(-w/2,-5,w*hp,4);ctx.fillStyle='rgba(255,255,255,.3)';ctx.fillRect(-w/2,-5,w*hp,1.2);
    if(!bar){ctx.globalAlpha=a*ta;ctx.font='700 8px "Barlow","Helvetica Neue",Arial,sans-serif';ctx.textAlign='right';ctx.lineWidth=2.5;ctx.strokeStyle='rgba(12,8,5,.9)';const l=String(enemyLevel(e));ctx.strokeText(l,-w/2-5,-2.6);ctx.fillStyle='#f2ecd8';ctx.fillText(l,-w/2-5,-2.6)}y=-13}
  if(!bar){ctx.globalAlpha=a*ta;ctx.textAlign='center';ctx.lineWidth=2.5;ctx.strokeStyle='rgba(12,8,5,.88)';if(e.title){ctx.font='700 10px "Barlow","Helvetica Neue",Arial,sans-serif';ctx.strokeText(e.title,0,y);ctx.fillStyle='#ffb0a0';ctx.fillText(e.title,0,y);y-=11}
    if(m){ctx.font='700 8.5px "Barlow","Helvetica Neue",Arial,sans-serif';const s=m[0].toLowerCase(),q=s[0].toUpperCase()+s.slice(1);ctx.strokeText(q,0,y);ctx.fillStyle=POV_TAG.roles[e.role]||m[1];ctx.fillText(q,0,y);y-=10}
    if(e.statusT>0&&e.statusType||e.tauntT>0){ctx.font='600 8.5px "Barlow","Helvetica Neue",Arial,sans-serif';const st=String(e.statusType||''),s=e.tauntT>0?'Taunted '+Math.ceil(e.tauntT)+'s':st.slice(0,1).toUpperCase()+st.slice(1)+' '+Math.ceil(e.statusT)+'s';ctx.strokeText(s,0,y);ctx.fillStyle=e.tauntT>0?'#ffd166':'#80eaff';ctx.fillText(s,0,y);y-=10}
    if(e.shade){const n=e.lives||1;for(let i=0;i<3;i++){ctx.fillStyle='#1a0e24';ctx.fillRect(-12+i*9-3,y-3,6.5,6.5);ctx.fillStyle=i<n?(n===1?'#ff5a7a':'#b07aff'):'#3a2c48';ctx.fillRect(-12+i*9-2,y-2,4.5,4.5)}y-=10}
    if(e.aware&&e.targetId&&(G.p.id||0)===e.targetId){const b=reduced?0:Math.sin(G.t*7+e.x*.3)*1.2;ctx.fillStyle='#ff5a4a';ctx.beginPath();ctx.moveTo(-4.5,y-4+b);ctx.lineTo(4.5,y-4+b);ctx.lineTo(0,y+2+b);ctx.closePath();ctx.fill()}}
  ctx.restore()}
/* a party member: the name and a slim life bar */
const downText=q=>{const r=G.players.find(o=>o.reviveTarget===q.id&&o.reviveProgress>0);return r?'Reviving '+Math.round(r.reviveProgress*100)+'%':(q.windDown?'Second Wind ':'Down · ')+Math.ceil(q.deadT)+'s'};
function povAllyTag(q,a){const rv=pvpRival(q),n=q.pname||label(q.char);ctx.save();ctx.globalAlpha=a;ctx.textAlign='center';ctx.textBaseline='middle';ctx.font='700 10px "Barlow","Helvetica Neue",Arial,sans-serif';ctx.lineWidth=3;ctx.strokeStyle='rgba(8,14,20,.9)';const st=q.deadT>0?downText(q):'';if(st){ctx.strokeText(st,0,-25);ctx.fillStyle='#ffcf65';ctx.fillText(st,0,-25)}ctx.strokeText(n,0,-13);ctx.fillStyle=st?'#ff9a86':rv?'#ffb3a8':'#bfe6ff';ctx.fillText(n,0,-13);
  ctx.fillStyle='rgba(10,7,5,.82)';ctx.fillRect(-19.5,-6.5,39,6);ctx.fillStyle=rv?'#e8564a':'#6fc46a';ctx.fillRect(-18,-5,36*clamp(q.hp/(q.s.maxHp||1),0,1),3);ctx.restore()}
/* The boss gate's word, over the gate while you are near it (the other views lay a plate on the ground, render.js drawGate) */
function povGate(){if(G.relax||G.pvp)return;const g=G.gate,p=G.p;if(!g||!p||G.boss||G.swarm)return;const a=povTagA(dist(g,p),[440,600]),P=a>.04?vxScreen(g.x,g.y,0):null;if(!P||P.w<CAM_NEAR_TP)return;const pk=P.k||1,k=clamp(hudK,1,1.5)*clamp(.95+pk*.12,1.18,1.5),s=g.open?'Open':G.story?'Sealed':'Locked';
  ctx.save();ctx.setTransform(dpr*k,0,0,dpr*k,Math.round(dpr*P.x),Math.round(dpr*(P.y-44*pk)));ctx.globalAlpha=a;ctx.textAlign='center';ctx.textBaseline='middle';ctx.lineWidth=3;ctx.strokeStyle='rgba(12,8,5,.88)';
  for(const [t,y,fo,c] of [['Boss gate',-12,'700 11px "Barlow","Helvetica Neue",Arial,sans-serif',g.open?'#ffd0c4':'#f0e2c4'],[s,1,'700 10px "Barlow","Helvetica Neue",Arial,sans-serif',g.open?'#ff8f80':'#b8bec8']]){ctx.font=fo;ctx.strokeText(t,0,y);ctx.fillStyle=c;ctx.fillText(t,0,y)}ctx.restore()}
/* all the labels of this frame, drawn on the screen (vxTags hands over to this in third person). In a crowd the nearest enemy keeps its words; where
   a farther one's would cover them they fade, and its bar with them if even that is in the way (a fight with five brutes read "10B10rute") */
function povTags(list){povGate();const f=W3.f,ce=Math.cos(f.cam.th),hk=clamp(hudK,1,1.5),L=[],put=[];for(const t of list){const o=t.o,kind=t.kind||'foe',q=povTag(t);if(!q)continue;const me=kind==='me'?POV_IDLE:null,P=vxScreen(o.x+(me?me.ox:0),o.y+(me?me.oy:0),o.fz||0);if(P.w!==undefined&&P.w<CAM_NEAR_TP)continue;const pk=P.k||f.s,
    up=kind==='thing'?t.up*pk*ce:kind==='me'?povMeUp(o)*pk*ce+6:kind==='ally'?povMeUp(o)*pk*ce+5:(povTop(o)+(o.az>0?o.az:0))*pk*ce+5,k=hk*clamp(.95+pk*.12,1.18,1.5);L.push({t,o,kind,q,me,P,pk,up,k,x:P.x,y:P.y-up})}
  L.sort((a,b)=>(a.P.w||0)-(b.P.w||0));for(const l of L){const s=l.q.s;if(!s||l.t.own)continue;const K=l.k,over=(w,h)=>put.some(r=>Math.abs(r.x-l.x)<(r.w+w)/2&&l.y-h<r.y&&l.y>r.y-r.h),a=over(54*K,23*K),b=a&&over(44*K,8*K),q=Math.min(1,l.q.dt*9);s.o+=((a?1:0)-s.o)*q;s.b+=((b?1:0)-s.b)*q;put.push({x:l.x,y:l.y,w:(a?44:54)*K,h:(a?8:23)*K})}
  for(const {t,o,kind,q,P,up,k} of L.reverse()){
    ctx.save();ctx.setTransform(dpr*k,0,0,dpr*k,Math.round(dpr*P.x),Math.round(dpr*(P.y-up)));try{
      if(kind==='me'){ctx.translate(-o.x,-(o.y-72));drawMyTag(o,0,.86,true)}
      else if(kind==='ally')povAllyTag(o,q.a);
      else if(kind==='thing'||t.own){ctx.globalAlpha=q.a;ctx.translate(-o.x,-(o.y-t.up));t.draw()}
      else{const s=q.s||{o:0,b:0};povFoeTag(o,q.a*(1-s.b),q.bar?0:1-s.o)}}finally{ctx.restore()}}}
/* Damage numbers and callouts over one head: the view is small there, so their heights would fall together. Each takes the first free place
   above the ones already there and keeps it (P is moved, in screen pixels) */
const POV_TXT=[],POV_TXO=new WeakMap();
function povTextAt(x,P,k){const h=(x.big?21:15)*k,w=(x.big?13:8)*k*String(x.s).length;let o=POV_TXO.get(x);if(o===undefined){let y=P.y;for(let i=0;i<8;i++){const b=POV_TXT.find(q=>Math.abs(q.x-P.x)<(q.w+w)/2&&Math.abs(q.y-y)<(q.h+h)/2-1);if(!b)break;y=b.y-(b.h+h)/2}o=y-P.y;POV_TXO.set(x,o)}P.y=Math.max(70,P.y+o);POV_TXT.push({x:P.x,y:P.y,w,h})}
/* how high a person's head ends in third person, with a ride, wings or a jump */
const povMeUp=p=>(80*(batForm(p)||wolfForm(p)?1.15:1)+tagLift(p))*vxBodyK()+((p.lz)||0)+pkUp(p);
/* ---- Two minutes without a key ----
   (owner: "when character idle in 5 mins, make the character moves by itself (free random funny moves and talks himself) all unique by
   all characters", and on 2026-12-25 "make it 2 minutes when not moving") After wait seconds with no key, click or mouse the camera comes round to your character's face and it plays: an act of
   its own first, then its three short bits, a walk-about and the act again in mixed order (three/idle.js has the 40 acts and 160 lines).
   Any key, click or mouse move ends it at once. On your own screen only: the rules and the other players never see it, so where your
   character stands does not change. In the views from above the camera stays and your character turns to it; Voxel's bodies play the
   same acts, and Classic 2D and Pixel 3D play them with their pictures (povFlat). It waits while anything hostile is near, and it starts over when you are hurt.
   of: how far the camera has come round (0 to 1), orb: by how much it turns in all. ox, oy: how far the body has wandered, cx, cy: the
   camera after it. back: after a key the body slides to where it really stands from bx, by, looking bf, in a quarter of a second. */
const POV_IDLE={t:0,wait:120,mm:0,f0:0,f1:0,mod:null,on:false,id:null,sm:null,at:0,gap:0,bag:[],first:true,own:0,bit:0,said:0,m:1,g:1,f:0,x:0,y:0,ox:0,oy:0,cx:0,cy:0,d:0,hp:0,of:0,orb:0,drift:0,back:0,bx:0,by:0,bf:0,way:{x:0,y:0,turn:0,walk:0}};
function povWake(){const I=POV_IDLE;I.t=0;if(!I.on)return;I.back=I.id?1:0;I.bx=I.ox;I.by=I.oy;I.bf=I.f+I.way.turn;I.on=false;I.id=null;I.ox=I.oy=0;I.way.walk=I.way.turn=0;if(selfTalk&&selfTalk.idle)selfTalk.t=Math.min(selfTalk.t,.25)}
for(const n of ['keydown','pointerdown','wheel'])addEventListener(n,povWake,{capture:true,passive:true});
// from above the mouse aims: a real move of it ends the act, a nudge of the table does not
addEventListener('pointermove',ev=>{const I=POV_IDLE;if(I.on&&ev.pointerType==='mouse'&&!tpWant()&&(I.mm+=Math.abs(ev.movementX||0)+Math.abs(ev.movementY||0))>60)povWake()},{passive:true});
/* the acts and lines (three/idle.js), part of the 3D file. Classic 2D has not loaded it: it is fetched when they are nearly due, drawing nothing */
function idleMod(){const I=POV_IDLE;if(FX3.mod)return FX3.mod;if(!I.mod&&I.t>I.wait-15&&!I.get){I.get=true;import(new URL(THREE_WORLD_URL,document.baseURI).href).then(m=>{I.mod=m},()=>{})}return I.mod}
const povToYou=()=>VX.on?wrapA(FX3.mod.ISO_YAW+Math.PI):Math.PI/2;/* towards you, in the views from above */
/* may it start, or go on? Only standing still on dry land in its own body, with nothing to do and no enemy about */
function povIdleOk(p){if(G.mode!=='play'||p.bike||p.sit||p.cl||p.deadT>0||p.respawnT>0||p.moving||p.dashT>0||p.lz>0||p.stunT>0||p.hitT>0||p.atkT>0||p.chg>0||p.castT>0||p.beam||p.guard||p.carry||p.abil||p.pet||p.rideWith||p.reviveTarget||wolfForm(p)||batForm(p)||riding(p)||hellOn(p)||inWater(p)||tpWant()&&(TP.zm>0||TP.k<1)||G.relax)return false;
  for(const e of G.enemies){if(e.dead||e.buried||!foeAlive(e))continue;const d=dist(e,p);if(d<150||e.aware&&d<420)return false}return true}
/* is there room? Every stop of the act and the way between them must be dry, free ground (m: the way round) */
function povRoom(p,stops,m){const c=Math.cos(POV_IDLE.f),s=Math.sin(POV_IDLE.f);let x0=0,y0=0;for(const [a,b] of [...stops,[0,0]]){const y=b*m,n=Math.max(1,Math.ceil(Math.hypot(a-x0,y-y0)/9));for(let i=1;i<=n;i++){const u=x0+(a-x0)*i/n,v=y0+(y-y0)*i/n,X=p.x+c*u-s*v,Y=p.y+s*u+c*v;if(blocked(X,Y,12)||wetAt(X,Y))return false}x0=a;y0=y}return true}
/* the next act: its own one first, then everything it knows in mixed order, never the same twice running */
function povIdleNext(p){const I=POV_IDLE,M=idleMod(),acts=M.idleActs(p.char);if(!acts){I.gap=9;return}for(let n=0;n<8;n++){
    if(!I.bag.length){I.bag=acts.filter(a=>a!==I.last).sort(()=>Math.random()-.5);if(I.first){I.bag=['own',...I.bag.filter(a=>a!=='own')];I.first=false}}
    const id=I.bag.shift(),A=M.idleInfo(p.char,id),m=Math.random()<.5&&id!=='own'?-1:1;I.m=m;I.g=1;
    /* a smooth body has acts of its own, on the spot, with the same lines at the same part of the act */I.sm=smWaits(p,id,acts);if(I.sm){I.id=I.last=id;I.at=I.d=I.said=0;I.T=I.sm.T;I.says=A.say.map(q=>q/A.T*I.T);return}
    if(A.far>1&&!povRoom(p,A.stops,I.m)&&!povRoom(p,A.stops,I.m=-m)){if(id!=='own'&&A.far>30)continue;I.m=m;I.g=0}
    I.id=I.last=id;I.at=I.d=I.said=0;I.T=A.T;I.says=A.say;return}
  I.gap=2}
/* one line: its own act says the first two of the character's four in turn, the rest the other two. Two short rows at most, long enough to
   read, with a few soft notes at a pitch of its own in place of a voice */
function povIdleSay(p){const I=POV_IDLE,L=(idleMod().IDLE_LINES||{})[p.char];if(!L)return;const own=I.id==='own',s=L[own?I.own++%2:2+I.bit++%2],T=1.7+s.length*.055;selfTalk={s,t:T,T,id:p.id||1,idle:true};
  let h=0;for(const c of p.char)h=(h*31+c.charCodeAt(0))%997;const f=(isHero(p.char)?210:120)*(1+h/997*.7),w=Math.min(9,s.split(' ').length);for(let i=0;i<w;i++){const k=1+(((h+i*7)%5)-2)*.06+(i===w-1&&/\?$/.test(s)?.25:0);tone(f*k,f*k*.86,.07,h%3?'triangle':'sine',.05,i*.13+(i*h%3)*.02)}}
function povIdle(p,dt){const I=POV_IDLE,hurt=p.hp<I.hp-.01;I.hp=p.hp;if(I.who!==p){povWake();I.who=p;I.back=I.of=0}const M=idleMod(),tp=tpWant();if(hurt||p.moving){if(I.on)povWake();I.t=0}if(!M||!M.idleActs){I.t=Math.min(I.t+dt,I.wait-1);return}
  const ok=povIdleOk(p);if(!ok){if(I.on)povWake();I.t=Math.min(G.mode==='play'?I.t+dt:I.t,I.wait-6)}else if(!I.on&&(I.t+=dt)>=I.wait){const f=VX_FACE.get(p);Object.assign(I,{on:true,f:f&&VX.on?f.a:p.face||0,gap:1.2,bag:[],first:true,id:null,drift:0,mm:0});I.f0=I.f;I.f1=tp?I.f:povToYou();
    // the shorter way round to look at the face, a little from one side
    const b=wrapA(I.f+Math.PI-TP.yaw),q=[b+.55,b-.55].map(wrapA);I.orb=Math.abs(q[0])<Math.abs(q[1])?q[0]:q[1]}
  // the camera takes about five seconds to come round, and a third of one to go back. Reduced motion leaves it where it is
  I.of=clamp(I.of+(I.on&&tp&&!reduced&&!camCalm()&&!touchMode/* there only a finger turns the view */?dt/5:-dt/.34),0,1);I.back=Math.max(0,I.back-dt/.26);{const q=Math.min(1,dt*2.4);if(I.on||!I.of){I.cx+=(I.ox-I.cx)*(I.of?q:1);I.cy+=(I.oy-I.cy)*(I.of?q:1)}}if(!I.on)return;I.drift+=dt;if(!tp&&I.f!==I.f1){const d=wrapA(I.f1-I.f);I.f=Math.abs(d)<dt*5?I.f1:I.f+Math.sign(d)*dt*5}
  if(!I.id){if((I.gap-=dt)<=0)povIdleNext(p);return}
  const w=I.way,c=Math.cos(I.f),s=Math.sin(I.f),x0=I.ox,y0=I.oy;I.at+=dt;if(I.sm)w.x=w.y=w.turn=w.walk=0;else M.idleWay(p.char,I.id,I.at,w,I.m,I.g);I.ox=c*w.x-s*w.y;I.oy=s*w.x+c*w.y;if(w.walk)I.d+=Math.hypot(I.ox-x0,I.oy-y0);
  while(I.said<I.says.length&&I.at>=I.says[I.said]){I.said++;povIdleSay(p)}
  if(I.at>=I.T){I.id=null;I.ox=I.oy=w.walk=w.turn=0;I.gap=1.4+Math.random()*1.8}}
/* your own body while it plays: the act (idle.js poses it), where it has walked to and which way it looks; the head is its own again */
function povActor(p,h){const I=POV_IDLE;if(p!==G.p||h.kind==='gwolf')return h;if(!I.on){if(I.back>0){const k=povSoft(I.back);h.x+=I.bx*k;h.y+=I.by*k;h.face+=wrapA(I.bf-h.face)*k}return h}delete h.hy;delete h.hp;if(!I.id){if(!tpWant())h.face=I.f;return h}const w=I.way;if(h.sm)h.sm.now.moving=!!w.walk;return Object.assign(h,{x:p.x+I.ox,y:p.y+I.oy,face:I.f+w.turn,act:'idle',cs:0,idle:{id:I.id,t:I.at,m:I.m,g:I.g},moving:!!w.walk,anim:w.walk?'walk':'idle',ph:I.d*.23})}
const povSoft=k=>k*k*(3-2*k);
/* The same acts with the pictures of Classic 2D and Pixel 3D: null, or your hero as it is drawn now (where it has walked to, which way it looks, which picture) and
   move(o), what is added to the picture's own movement: how high it hops, how far it leans, spins and lies down. Its small things are little squares (povFlatBits) */
const POV_FLAT={p:null,a:{},t:0};
function povFlat(p){const I=POV_IDLE,M=FX3.mod||I.mod;if(p!==G.p||VX.on||!I.on||!M||!M.idleFlat)return null;const F=POV_FLAT,w=I.way,q=F.p=Object.assign(F.p||{},p,{x:p.x+I.ox,y:p.y+I.oy,face:I.f+(I.id?w.turn:0),moveA:I.f+w.turn,moving:!!I.id&&!!w.walk,sprint:false,walk:I.d*.055,atkT:0,castT:0,pickT:0});
  if(!I.id||I.sm)return{p:q,anim:null,move(){}};const a=M.idleFlat(p.char,I.id,I.at,F.a);q.face+=a.spin*I.m+(Math.abs(a.look)>.45?a.look*1.5*I.m:0);const hi=Math.max(a.r[1],a.l[1])*a.on;
  const anim=w.walk?null:a.aim?['attack',hi>.6?1:2]:hi>.55?['cast',Math.floor(I.at*3)%2]:hi>-.25&&a.on>.5?['cast',0]:a.lean>.5&&a.lean<1.1?['pickup',1]:null;
  /* lying down and rolling turn it about its middle (rot), so that nothing of it goes under the ground */const lie=!reduced&&Math.abs(a.lean)>1.1,s=I.m;
  return{p:q,anim,rot:reduced?0:((lie?Math.sign(a.lean)*1.45:0)+a.roll)*s,move(o){if(reduced)return;if(lie)o.dy+=10;else{o.dy-=Math.max(-7,a.up)*1.15;o.rot+=clamp(a.lean,-.7,.7)*.32*s}if(!lie&&a.up<-1.5){const k=clamp(-a.up/14,0,.22);o.sy*=1-k;o.sx*=1+k*.6}}}}
/* the name and the speech go along with a hero who wanders about in an act (third person has its own way: povTags) */
const povTagAt=p=>{const I=POV_IDLE;return p&&I.on&&(I.ox||I.oy)&&!tpWant()?Object.assign(Object.create(p),{x:p.x+I.ox,y:p.y+I.oy}):p};
/* an act's butterfly, book or marshmallow in small squares: x ahead, y its left and z up of the body, as three/idle.js places them */
function povFlatBits(p){const I=POV_IDLE,M=FX3.mod||I.mod;if(I.sm&&I.on&&!VX.on){smWaitDraw(p);return}if(p!==G.p||VX.on||!I.on||!I.id||!M||!M.idleProps)return;const F=POV_FLAT,a=F.a,K=1.1,f=I.f+I.way.turn+(a.spin||0),c=Math.cos(f),s=Math.sin(f),X=p.x+I.ox,Y=p.y+I.oy-2,L=[],up=Math.max(-7,a.up||0);
  const arm=(q,sd,l,u=0,lf=0)=>{const e=Math.cos(q[1]);return[e*Math.cos(q[0])*l,sd*8+e*Math.sin(q[0])*l+lf,31+up+Math.sin(q[1])*l+u]};
  M.idleProps(p.char,I.id,I.at,{put(x,y,z,z0,col){if(L.length<190){const w=z0.length?z0:[z0,z0,z0];L.push([X+(x*c-y*s)*K,Y+(x*s+y*c)*K*.42-z*K*.92,Math.max(w[0],w[1])*K,w[2]*K,col])}},hand:(k,l,u,lf)=>arm(k==='R'?a.r:a.l,k==='R'?-1:1,l||13,u,lf),foot:k=>[4,k==='R'?-5:5,1]},.7,I.m,I.g);
  ctx.save();for(const [x,y,w,h,col] of L){if(w<.3||h<.3)continue;ctx.fillStyle='#'+(col>>>0).toString(16).padStart(6,'0');ctx.fillRect(x-w/2,y-h/2,Math.max(1,w),Math.max(1,h))}ctx.restore()}
/* ---- The watchtower's ladder ----
   On the ladder the body looks at the tower, so the view comes round behind it by itself and you can look about 50 degrees to each side. When you reach the top the view looks down a little, over the land, unless the mouse moves. */
function povLadder(dt){const p=G.p;if(!p||!tpWant()||G.mode!=='play')return;
  if(p.cl){const w=twAt(p),q=wrapA(TP.yaw-(w?w.a+Math.PI:-Math.PI/2)),m=.9,x=Math.abs(q)-m;if(x>0)TP.yaw=wrapA(TP.yaw-Math.sign(q)*Math.min(x*Math.min(1,dt*7),4.5*dt));TP.ar=p.cl>0&&!touchMode?1.4:0}
  else if(TP.ar>0){TP.ar-=dt;if(tpTurning()>.5||!(p.fz>0))TP.ar=0;else if(TP.el<.26)TP.el+=(.26-TP.el)*Math.min(1,dt*2.5)}}
/* ---- Zoom, slow motion, and the tap that dodges ----
   Q zooms in and out for shooters and casters (owner request 2026-12-16; until then holding the attack zoomed): shooters through the
   sights, casters over the right shoulder. Holding the attack only charges now. Letting go of a held shot through the sights keeps
   the view on it until it lands. */
const POV_TAP=210,POV_HOLD={t:0,out:0,at:[.5,1.2],back:.45,was:0,tip:+store.get('dayrim-povtip')||0};
const POV_Q={on:false};
/* Q in third person: zoom for a shooter or caster (true), else the key keeps its old job (the spell) */
const povZoomer=p=>{const m=povArm(p);return(m==='shoot'||m==='spell')&&!wolfForm(p)&&!batForm(p)&&!riding(p)&&!p.carry};
function povQ(){const p=G.p;if(!p||!tpWant()||G.mode!=='play'||!povZoomer(p))return false;POV_Q.on=!POV_Q.on;sfx(POV_Q.on?'pull':'hover');
  if(POV_Q.on&&POV_HOLD.tip<3){POV_HOLD.tip++;store.set('dayrim-povtip',String(POV_HOLD.tip));touchMode?POV_NOTE.say('Tap the scope again to zoom out','',2.2):POV_NOTE.say('Q: zoom out',netOn()?'':'E: slow motion',2.2)}return true}
function povZoom(dt){const p=G.p,H=POV_HOLD;if(!p||!tpWant()||G.mode!=='play'||p.deadT>0||p.respawnT>0){H.t=0;POV_Q.on=false;TP.zm=Math.max(0,TP.zm-dt*4);return}
  const m=povArm(p);if(!povZoomer(p))POV_Q.on=false;const can=POV_Q.on&&!p.guard&&!(p.abil&&!keepsAttack(p));H.t=can?H.t+dt:0;
  let g=can?m==='shoot'&&!slinger(p)?2:1:0;H.was=g;if(g){H.out=H.back;H.g=g;H.fly=1.5}else if(H.out>0){H.out-=dt;g=TP.zm>.5?H.g:0;if((H.fly-=dt)>0&&G.shots.some(s=>s.zd&&s.big&&s.from==='p'&&(s.pid||1)===(p.id||1)))H.out=Math.max(H.out,.3)}// the scope waits for a long shot to land
  TP.zm+=(g-TP.zm)*(reduced?1:Math.min(1,dt*(g>TP.zm?5:7)));if(Math.abs(g-TP.zm)<.003)TP.zm=g;TP.kick=Math.max(0,TP.kick-dt*6)}
/* Slow motion (E with nobody to talk to): the world at k of its speed for up to max seconds, then it fills up again. Single player
   only: a room keeps the server's time. hit: the short one when a long shot lands. */
const POV_SLOW={on:false,left:3,max:3,k:.3,back:.4,a:0,hit:0};
function povSlowKey(){const S=POV_SLOW;if(netOn()){POV_NOTE.say('Slow motion works only in single player');return}if(S.on){S.on=false;return}if(S.left<.8){POV_NOTE.say('Slow motion is filling up');return}S.on=true;sfx('pull')}
function povSlow(dt){const S=POV_SLOW;if(S.on){S.left=Math.max(0,S.left-dt);if(!S.left||!tpWant()||G.p.deadT>0)S.on=false}else S.left=Math.min(S.max,S.left+dt*S.back);if(S.hit>0)S.hit-=dt;
  S.a+=((S.on||S.hit>0&&tpWant()?1:0)-S.a)*Math.min(1,dt*(S.on||S.hit>0?10:6));return dt*(1-(1-S.k)*(S.a<.02?0:S.a))}
/* ---- What a shot does to the view, and the marks round the crosshair ----
   povWatch runs once a frame: your own shot kicks the camera up a little (a held one much more), a long shot going home slows time for a
   moment, and any hit near the crosshair shows a hit mark (gold for a long shot, red for a kill). */
const POV_SEEN={at:0,chg:0,fx:new WeakSet(),mk:0,col:'#fff',big:0,t:0};
function povWatch(dt){const p=G.p,S=POV_SEEN;if(!p){povWake();return}if(!tpWant()){povIdle(p,dt);return}povIdle(p,dt);const at=p.atkT||0,c=p.chg||0,gun=shotUser(p)&&!wolfForm(p);if(at>S.at+.01&&gun)TP.kick=Math.max(TP.kick,.3);S.at=at;if(S.chg>=CHARGE.min&&c<=0&&gun)TP.kick=1.6;S.chg=c;
  for(const f of G.fx){if(f.k!=='snipe'&&f.k!=='spark'||S.fx.has(f))continue;S.fx.add(f);
    if(f.k==='snipe'){if(f.by!==(p.id||1))continue;S.mk=f.ko?.6:.42;S.col=f.ko?'#ff6a4a':'#ffd870';S.big=1;if(!netOn())POV_SLOW.hit=f.ko?.5:.24;sfx('snipe')}
    else if(W3.f&&W3.f.cam){const P=vxScreen(f.x,f.y+24,20);if(Math.hypot(P.x-W/2-TP.ax,P.y-H/2-TP.ay)<90&&S.mk<.2){S.mk=.2;S.col='#ffffff';S.big=0}}}}
/* The marks: sights and distance when zoomed, the slow-motion bar, hit marks and short notes. Screen pixels. */
function povOverlay(){const p=G.p,S=POV_SEEN,now=performance.now()/1000,dt=Math.min(.1,Math.max(0,now-S.t));S.t=now;if(!p||G.mode!=='play'||!(TP.k>.9)||cineOn())return;
  if(POV_IDLE.of>.02){const a=povSoft(POV_IDLE.of)*.75,q=clamp(hudK,1,1.4);ctx.save();ctx.setTransform(dpr,0,0,dpr,0,0);ctx.globalAlpha=a;ctx.globalCompositeOperation='source-over';ctx.textAlign='center';ctx.textBaseline='middle';ctx.font='600 '+Math.round(13*q)+'px "Barlow","Helvetica Neue",Arial,sans-serif';ctx.lineWidth=3*q;ctx.strokeStyle='rgba(12,8,5,.8)';ctx.strokeText((touchMode?'Tap to play on':'Press any key to play on'),W/2,H-26*q);ctx.fillStyle='#f2e6c8';ctx.fillText((touchMode?'Tap to play on':'Press any key to play on'),W/2,H-26*q);ctx.restore();return}
  const x=W/2+TP.ax,y=H/2+TP.ay,R=Math.min(W,H),u=clamp(hudK,1,1.4),z=clamp(TP.zm-1,0,1),z1=clamp(TP.zm,0,1),sl=POV_SLOW;
  ctx.save();ctx.setTransform(dpr,0,0,dpr,0,0);ctx.globalAlpha=1;ctx.globalCompositeOperation='source-over';ctx.textAlign='center';ctx.textBaseline='middle';ctx.lineJoin='round';
  const say=(t,X,Y,px,col,a=1)=>{ctx.globalAlpha=a;ctx.font='700 '+Math.round(px*u)+'px "Barlow","Helvetica Neue",Arial,sans-serif';ctx.lineWidth=3*u;ctx.strokeStyle='rgba(12,8,5,.85)';ctx.strokeText(t,X,Y);ctx.fillStyle=col;ctx.fillText(t,X,Y);ctx.globalAlpha=1};
  if(sl.a>.02){const g=ctx.createRadialGradient(W/2,H/2,R*.34,W/2,H/2,Math.hypot(W,H)*.56);g.addColorStop(0,'rgba(60,120,220,0)');g.addColorStop(1,'rgba(40,90,190,'+(.34*sl.a).toFixed(2)+')');ctx.fillStyle=g;ctx.fillRect(0,0,W,H)}
  if(z>.02){const g=ctx.createRadialGradient(x,y,R*.3,x,y,R*.72);g.addColorStop(0,'rgba(8,5,3,0)');g.addColorStop(.55,'rgba(8,5,3,'+(.16*z).toFixed(2)+')');g.addColorStop(1,'rgba(8,5,3,'+(.72*z).toFixed(2)+')');ctx.fillStyle=g;ctx.fillRect(0,0,W,H);
    ctx.globalAlpha=.8*z;for(const [c,w] of [['rgba(12,8,5,.8)',3],['#f2e6c8',1.2]]){ctx.strokeStyle=c;ctx.lineWidth=w;ctx.beginPath();for(const [a,b] of [[1,0],[-1,0],[0,1]]){ctx.moveTo(x+a*30*u,y+b*30*u);ctx.lineTo(x+a*R*.2,y+b*R*.2);for(let i=2;i<6;i++){const d=i*R*.035,q=i%2?4:7;ctx.moveTo(x+a*d-b*q,y+b*d-a*q);ctx.lineTo(x+a*d+b*q,y+b*d+a*q)}}ctx.stroke()}ctx.globalAlpha=1}
  // how far it is to what you aim at, once you hold
  if(z1>.3&&TP.ad>0){const far=TP.ad>=POVK.far.from;say(TP.wd?metres(TP.wd):G.p.la>0?metres(lobPath(povReach(G.p),G.p.la,POVK.hand).d):TP.sky?'—':metres(TP.ad),x+34*u,y+20*u,12,TP.foe?(far?'#ffd870':'#ffb0a0'):'#e8dcc0',z1)}
  if(sl.on||sl.a>.05||sl.left<sl.max-.05){const w=64*u,h=4*u,X=x-w/2,Y=y+38*u;ctx.globalAlpha=sl.on?1:.6;ctx.fillStyle='rgba(12,8,5,.8)';ctx.fillRect(X-1.5,Y-1.5,w+3,h+3);ctx.fillStyle=sl.on?'#8fc4ff':sl.left<.8?'#8a6a5a':'#5a86c0';ctx.fillRect(X,Y,w*sl.left/sl.max,h);ctx.globalAlpha=1}
  if(S.mk>0){S.mk-=dt;const a=clamp(S.mk/.16,0,1),q=(S.big?15:9)*u*(1+(1-a)*.4),i=(S.big?7:5)*u;ctx.globalAlpha=a;for(const [c,w] of [['rgba(12,8,5,.85)',5],[S.col,2.4]]){ctx.strokeStyle=c;ctx.lineWidth=w;ctx.beginPath();for(const [m,n] of [[1,1],[1,-1],[-1,1],[-1,-1]]){ctx.moveTo(x+m*i,y+n*i);ctx.lineTo(x+m*q,y+n*q)}ctx.stroke()}ctx.globalAlpha=1}
  const N=POV_NOTE,nl=touchMode?0/* hudTouch says it at the side */:N.t-now;if(nl>0){const a=clamp(nl/.3,0,1),Y=H*.31;ctx.globalAlpha=a;pvShade(W/2-230*u,W/2+230*u,Y-15*u,(N.b?50:30)*u,.66,true);say(N.a,W/2,Y,17,'#f6e8c4',a);if(N.b)say(N.b,W/2,Y+21*u,13.5,'#dccaa0',a)}// over the sky, clear of the hero and the aim
  ctx.restore()}
