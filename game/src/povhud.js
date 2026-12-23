/* ---------- The display in third person (owner request 2026-12-12: "beautify the design of the UI in game overall", "this fix apply to pov") ----------
   Every view uses it; touch screens place the same parts with hudTouch, below. In third person the hero stands in the lower middle and the crosshair goes all over the
   picture, so everything sits in the corners and along the edges, in one style: words alone, thin rings and small circles (minimal since 2026-12-23).
     top left       your face in three rings (life, mana, stamina), unused skill points, what is working on you, then the party
     bottom right   what you can do, in circles with the key above and what is left of each wait; the ultimate fills with your rage
     bottom left    the chat's lines
     top middle     a compass: the goal, the haven, the open gate, the party and strong enemies near you; a boss's life below it
     top right      the map, turned the way you look, and the clock
     bottom middle  what you can do right here, with its key (shop, talk, hop in, revive)
   While the game holds the mouse nothing on the page can be clicked, so the buttons, the party panel and the quest list (page elements)
   wait until the mouse is free again (Esc). It only reads the game: nothing here decides an outcome. */

/* ---- Block icons: 13 by 13, a letter a block (PVP). x, y and z take a colour of their own: plain, light and dark ---- */
const PVP={k:'#1a0f06',w:'#fff6e0',l:'#dfe6ee',s:'#a9b4c2',d:'#5c6674',g:'#f0c23c',o:'#f08a30',r:'#e0483a',m:'#8a2420',b:'#4f9bea',n:'#23508a',c:'#9fe4f4',e:'#7fd07a',f:'#2f7a3c',p:'#b98aff',v:'#5f3aa0',h:'#9a6430',t:'#e0b88a'};
const PV_ART={
  fist:'.............|..kkkkkkkk...|.kttkttkttkk.|.kttkttkttktk|.kttkttkttktk|.kttkttkttktk|.kkkkkkkkkttk|.kttttttttttk|.kttttttttthk|..kttttttthk.|..kttttttthk.|..khhhhhhhhk.|..kkkkkkkkkk.',
  shield:'.kkkkkkkkkkk.|kwllllgssssdk|kwllllgssssdk|kwllllgssssdk|kgggggggggggk|kwllllgssssdk|kwllllgssssdk|kwllllgssssdk|.kwlllgsssdk.|.kwlllgsssdk.|..kwllgssdk..|...kwlgsdk...|....kkkkk....',
  heal:'.............|..kkk...kkk..|.krrrk.krrrk.|krwwrrkrrrrmk|krwrrrrrrrrmk|krrrrrrrrrrmk|krrrrrrrrrmmk|.krrrrrrrrmk.|..krrrrrrmk..|...krrrrmk...|....krrmk....|.....kmk.....|......k......',
  spell:'......k......|.....kxk.....|.....kxk.....|....kxyxk....|....kywyk....|.kkkxywyxkkk.|kxxyywwwyyxxk|.kkkxywyxkkk.|....kywyk....|....kxyxk....|.....kxk.....|.....kxk.....|......k......',
  rune:'......k......|.....kyk.....|....kyyxk....|...kyyyxxk...|..kyywyxxxk..|.kyywwyxxxzk.|kyyywyyxxxzzk|.kyyyyyxxxzk.|..kyyyxxxzk..|...kyyxxzk...|....kyxzk....|.....kzk.....|......k......',
  team:'..kkk........|..kgkkkkkkk..|..khkbbbbbbk.|..khkbwwwbbk.|..khkbwwwbbk.|..khkbbwbbbk.|..khkbbbbbbk.|..khknnbbnnk.|..khkkkkkkk..|..khk........|..khk........|..khk........|..kkk........',
  jump:'......k......|.....kwk.....|....kwwwk....|...kwwwwwk...|..kwwwwwwwk..|.kkkkwwwkkkk.|....kwwwk....|....klllk....|....ksssk....|....kkkkk....|.............|.kkkkkkkkkkk.|.ktttttttthk.',
  dash:'.............|......kk.....|......kwk....|.kkkk.kwwk...|.klllkkwwwk..|.kkkkkkwwwwk.|kssllwwwwwwwk|.kkkkkkwwwwk.|.klllkkwwwk..|.kkkk.kwwk...|......kwk....|......kk.....|.............',
  slow:'.kkkkkkkkkkk.|.khhhhhhhhhk.|.kkkkkkkkkkk.|..kwccccclk..|...kgggggk...|....kgggk....|.....kgk.....|....kwglk....|...kwlgclk...|..kwgggggck..|.kkkkkkkkkkk.|.khhhhhhhhhk.|.kkkkkkkkkkk.',
  talk:'.............|..kkkkkkkkk..|.kwwwwwwwwwk.|kwwwwwwwwwwwk|kwwkwwkwwkwwk|kwwkwwkwwkwwk|kwwwwwwwwwwlk|.kwwwwwwwwlk.|..kkkwwkkkk..|....kwk......|....kk.......|.............|.............',
  hand:'.....kk......|..kkkttkk....|.kttkttktk...|.kttkttkttk..|.kttkttkttkk.|.kttkttkttktk|.ktttttttttk.|kkttttttttttk|ktttttttttttk|.ktttttttttk.|..kttttttthk.|...ktttttthk.|....kkkkkkk..',
  potion:'....kkkkk....|....khhhk....|....kkkkk....|.....kck.....|.....kck.....|....kclck....|...kcrrrck...|..kcrrrrrck..|.kcrwrrrrrck.|.kcrrrrrrrck.|.kcmrrrrrmck.|..kcmmmmmck..|...kkkkkkk...',
  fast:'......kkkk...|.....kgggk...|....kgggk....|...kgggk.....|..kgggkkkk...|.kggggggwk...|.kkkkgggk....|....kggk.....|...kggk......|..kggk.......|..kgk........|..kk.........|.............',
  pill:'.............|.......kkkk..|......kppppk.|.....kpwppppk|....kppwpppvk|...kwpppppvk.|..kwwwpppvk..|.kwwwwwpvk...|kwwwwwwlk....|kwwwwwlk.....|kwwwwlk......|.kwwlk.......|..kkk........',
  tonic:'....kkkkk....|....khhhk....|....kkkkk....|.....kck.....|....kkckk....|...kceeeck...|...kcweeck...|...kceeeck...|...kceeeck...|...kceefck...|...kceffck...|...kcfffck...|...kkkkkkk...',
  coin:'.............|....kkkkk....|..kkgggggkk..|.kggwwwggook.|.kgwgggggook.|kggwggkggggok|kggwgkkkggook|kggwggkggggok|.kggggggggok.|.kgggggggook.|..kkoooookk..|....kkkkk....|.............',
  skull:'.............|...kkkkkkk...|..kwwwwwwwk..|.kwwwwwwwwlk.|.kwkkwwwkklk.|.kwkrwwwrklk.|.kwkkwkwkklk.|.kwwwwkwwwlk.|..kwwwwwwlk..|...kwkwkwk...|...kwkwkwk...|....kkkkk....|.............',
  house:'......k......|.....kek.....|....keeek....|...keeeffk...|..keeeeeefk..|.keeeeeeeffk.|kkkkkkkkkkkkk|.ktttttttttk.|.kttkkkttttk.|.kttkhkttttk.|.kttkhkttttk.|.kttkhkttttk.|.kkkkkkkkkkk.',
  ult:'......k......|.....kyk.....|.....kyk.....|....kyxyk....|kkkkkyxykkkkk|kxxxxywyxxxzk|.kxxywwwyxzk.|..kxywwwyzk..|..kxxywyxzk..|.kxxxkkkxxzk.|.kxxk...kxzk.|.kkk.....kkk.|.............',
  ember:'......k......|.....kok.....|.....kook....|....koook....|...kooggok...|..kooggggok..|.kooggwwggok.|.koggwwwwgok.|.koggwwwwgok.|.kroggwwgork.|..krrooorrk..|...kkkkkkk...|.............',
  blade:'..........kkk|.........kwck|........kwcck|.......kwcck.|......kwcck..|.....kwcck...|.kk.kwcck....|.kdkwcck.....|..kdcck......|..kkdk.......|.khkkdk......|khk..kk......|.k...........',
  maul:'..kk.kkk.kk..|.ksskslskssk.|.kslllllllsk.|kkslldddllskk|ksslldgdllssk|kkslldddllskk|.kssllllllsk.|.ksskslskssk.|..kkkkhkkkk..|.....khk.....|.....khk.....|.....khk.....|.....kkk.....',
  club:'........k.k..|......kkhkhk.|.....khhhhhkk|....kkhthhhk.|....khthhhkk.|...kkhhhhhk..|....khhhkk...|...khhhkeek..|..khhkkeek...|.kekhk.kk....|keekk........|khkk.........|.k...........',
  saw:'..........kk.|.........kllk|........klllk|.......klllsk|......klllsk.|.....klllsdk.|....klllsk...|...klllsdk...|..kkllsk.....|.khhksdk.....|khkkhk.......|khhhk........|.kkk.........',
  mace:'.....kkk.....|.....kck.....|..kkkkckkkk..|..kcccwccck..|..kkkkckkkk..|.....kck.....|.....kck.....|....kkkkk....|.....ksk.....|.....ksk.....|.....kdk.....|....kkdkk....|.....kkk.....',
  flail:'.kk..........|khhk.........|khhhk..kk....|.khhhkkssk...|..khhhskksk..|...kkkk..ksk.|.......k.ksk.|.....k.kkgkk.|.....kkgggggk|......kggwogk|.....kkgoogkk|......kggggk.|.....k.kkkk.k',
};
/* the six who fight with a weapon of their own in third person only (three/heroes.js, villains.js): its icon and name */
const PV_ARM={Cyborg:['blade','Arc blade'],'Mecha Tyrant':['maul','Cog maul'],Druid:['club','Thorn club'],'Plague Doctor':['saw','Bone saw'],'Cyber Priest':['mace','Cross mace'],Exorcist:['flail','Spiked censer']},pvArm=p=>p.weapon===weaponOf(p.char)&&PV_ARM[p.char]||null;
const PV_IC=new Map(),PV_FACE={k:'',cv:null},pvRgb=s=>{s=String(s||'185,138,255');if(s[0]==='#'){const v=parseInt(s.slice(1,7),16);return[v>>16&255,v>>8&255,v&255]}return s.split(',').map(Number)};
function pvIcon(id,col){const key=id+'|'+(col||'');let c=PV_IC.get(key);if(c)return c;const a=PV_ART[id];if(!a)return null;c=document.createElement('canvas');c.width=c.height=13;
  const g=c.getContext('2d'),v=pvRgb(col),sh=k=>'rgb('+v.map(n=>Math.round(clamp(k>1?n+(255-n)*(k-1):n*k,0,255))).join()+')',P={...PVP,x:sh(1),y:sh(1.5),z:sh(.6)};
  a.split('|').forEach((r,j)=>{for(let i=0;i<r.length;i++)if(P[r[i]]){g.fillStyle=P[r[i]];g.fillRect(i,j,1,1)}});PV_IC.set(key,c);return c}
/* your own weapon as its icon: the game's drawing of it, held up to the right, at three times the size, cut to fit and with the dark line the block icons have */
function pvWeapon(p){const own=pvArm(p);if(own)return pvIcon(own[0]);const w=p.weapon,sp=SPECS[p.char]||{},wc=w===sp.w?sp.wc:undefined,key='wpn|'+w+'|'+(wc||'')+'|'+(p.wl||0);let c=PV_IC.get(key);if(c!==undefined)return c;c=null;
  if(w!=='fists'){const N=216,t=document.createElement('canvas');t.width=t.height=N;const g=t.getContext('2d',{willReadFrequently:true});g.scale(3,3);
    try{drawWeaponSprite(g,w,28,46,UPRIGHT_W.has(w)?1.95:-.8,wc,'rgba(0,0,0,0)',false,p.wl||0);const d=g.getImageData(0,0,N,N).data;let x0=N,y0=N,x1=-1,y1=-1;
      for(let y=0;y<N;y++)for(let x=0;x<N;x++)if(d[(y*N+x)*4+3]>70){if(x<x0)x0=x;if(x>x1)x1=x;if(y<y0)y0=y;if(y>y1)y1=y}
      if(x1-x0>8){const n=Math.max(x1-x0,y1-y0)+12;c=document.createElement('canvas');c.width=c.height=n;c.big=true;const q=c.getContext('2d'),ox=(n-(x1-x0))/2-x0,oy=(n-(y1-y0))/2-y0;
        for(let i=0;i<12;i++){const a=i*TAU/12;q.drawImage(t,ox+Math.cos(a)*4,oy+Math.sin(a)*4)}q.globalCompositeOperation='source-in';q.fillStyle=PVP.k;q.fillRect(0,0,n,n);q.globalCompositeOperation='source-over';q.drawImage(t,ox,oy)}}catch(e){c=null}}
  PV_IC.set(key,c);return c}
/* your face: the block head as it is in the world (from the character preview, once that is loaded), else the old picture; the wolf and the truck use the party panel's.
   The character menu shows the same body, often in the middle of a blow or a roll: an id of its own (uid) puts it at rest at once */
function pvFace(p){const f=partyForm(p),vox=(f==='base'||f==='titan'||f==='bat')&&!!PV3.pv&&!PV3.failed&&!!SPECS[p.char],k=p.char+'|'+f+'|'+vox;if(PV_FACE.k===k)return PV_FACE.cv;PV_FACE.k=k;
  const c=PV_FACE.cv=document.createElement('canvas'),S=c.width=c.height=256,g=c.getContext('2d');let done=false;
  if(vox)try{const s=pv3State(p.char,.01),h=s.h[0],v=pvRgb(ROLE_COL[archKey(p.char)]||'#6a5030'),m=.36;Object.assign(h,{uid:'face',face:Math.PI/2-.42,still:true});
      const src=PV3.pv.render([h],{W:512*PV_HEAD[3],H:600*PV_HEAD[3],t:1,plain:true,face:true,back:((v[0]*m+14)<<16)|((v[1]*m+10)<<8)|(v[2]*m+8)}),[x,y,w]=PV_HEAD.map(n=>n*PV_HEAD[3]);g.imageSmoothingEnabled=true;g.imageSmoothingQuality='high';g.drawImage(src,x,y,w,w,0,0,S,S);done=true}catch(e){}
  if(!done){const t=document.createElement('canvas');t.width=t.height=48;partyIcon(t,p,f,false);g.imageSmoothingEnabled=false;g.drawImage(t,0,0,S,S)}
  return c}
const PV_HEAD=[172,166,158,1.75];// where the head is in that picture (512 by 600): left, top, width; and how much larger it is drawn
/* a party member's face, the party panel's picture */
function pvPic(q){const down=q.deadT>0||q.respawnT>0,f=partyForm(q),key='pic|'+q.char+'|'+f+'|'+down;let c=PV_IC.get(key);if(!c){c=document.createElement('canvas');c.width=c.height=32;partyIcon(c,q,f,down);PV_IC.set(key,c)}return c}

/* ---- Pieces: text, boxes, bars, keys ---- */
const pvPx=()=>hudK*dpr,pvSnap=v=>Math.round(v*pvPx())/pvPx();
function pvT(t,x,y,px,col,o={}){ctx.font=(o.w||700)+' '+px+'px '+UI_FONT;ctx.textAlign=o.a||'left';ctx.textBaseline='alphabetic';ctx.lineJoin='round';if(o.s!==0){ctx.lineWidth=o.s||2.4;ctx.strokeStyle='rgba(6,7,9,.7)';ctx.strokeText(t,x,y,o.m)}ctx.fillStyle=col;ctx.fillText(t,x,y,o.m)}
/* a picture centred on x, y, about s wide; block icons get a whole number of screen pixels a block, so all blocks are the same size */
function pvPut(c,x,y,s){if(!c)return;const px=pvPx(),S=c.big?s:Math.max(1,Math.round(s*px/13))*13/px;ctx.imageSmoothingEnabled=!!c.big;ctx.drawImage(c,pvSnap(x-S/2),pvSnap(y-S/2),S,S);ctx.imageSmoothingEnabled=false}
/* a rounded shape; r at most half its height */
function pvCut(x,y,w,h,r){r=Math.max(0,Math.min(r,w/2,h/2));ctx.beginPath();ctx.moveTo(x+r,y);ctx.arcTo(x+w,y,x+w,y+h,r);ctx.arcTo(x+w,y+h,x,y+h,r);ctx.arcTo(x,y+h,x,y,r);ctx.arcTo(x,y,x+w,y,r);ctx.closePath()}
/* a soft dark patch behind words that stand on the sky: darkest at x0, gone at x1 (or at both ends, o.mid) */
function pvShade(x0,x1,y,h,a=.5,mid=false){const g=ctx.createLinearGradient(x0,0,x1,0);g.addColorStop(0,'rgba(6,7,9,'+(mid?0:a)+')');if(mid)g.addColorStop(.5,'rgba(6,7,9,'+a+')');g.addColorStop(1,'rgba(6,7,9,0)');ctx.fillStyle=g;ctx.fillRect(Math.min(x0,x1),y,Math.abs(x1-x0),h)}
/* v: how full, o.g: what was just lost, o.c: light and dark colour, o.fl: a flash */
function pvBar(x,y,w,h,v,o){const r=h/2;pvCut(x-1,y-1,w+2,h+2,r+1);ctx.fillStyle='rgba(6,7,9,.6)';ctx.fill();ctx.save();pvCut(x,y,w,h,r);ctx.clip();const f=w*clamp(v,0,1);if(o.g>v){ctx.fillStyle='#f3f5f8';ctx.fillRect(x,y,w*clamp(o.g,0,1),h)}
  const g=ctx.createLinearGradient(0,y,0,y+h);g.addColorStop(0,o.c[0]);g.addColorStop(1,o.c[1]);ctx.fillStyle=g;ctx.fillRect(x,y,f,h);if(o.fl>0){ctx.fillStyle='rgba(255,255,255,'+(.5*o.fl).toFixed(2)+')';ctx.fillRect(x,y,f,h)}ctx.restore()}
/* a ring from the top, clockwise: v how full, g what was just lost */
function pvRing(x,y,r,w,v,c,g=0,back=.5){const a=-Math.PI/2,arc=(k,col,lw)=>{if(k<=.004)return;ctx.strokeStyle=col;ctx.lineWidth=lw;ctx.beginPath();ctx.arc(x,y,r,a,a+TAU*Math.min(1,k));ctx.stroke()};
  ctx.lineCap='butt';arc(1,'rgba(6,7,9,'+back+')',w+1.4);if(g>v)arc(g,'rgba(243,245,248,.9)',w);ctx.lineCap=v<.99?'round':'butt';arc(clamp(v,0,1),c,w);ctx.lineCap='butt'}
/* a round picture */
function pvRound(c,x,y,r,smooth){if(!c)return;ctx.save();ctx.beginPath();ctx.arc(x,y,r,0,TAU);ctx.clip();ctx.imageSmoothingEnabled=!!smooth;ctx.drawImage(c,x-r,y-r,r*2,r*2);ctx.restore();ctx.imageSmoothingEnabled=false}
/* a key, in words: light letters in a thin round line. Gives its width */
const pvKeyW=(k,z)=>{ctx.font='700 '+10*z+'px '+UI_FONT;return Math.max(13*z,ctx.measureText(pvKeyName(k)).width+8*z)},pvKeyName=k=>k==='LMB'?'Click':k==='RMB'?'Right click':k;
function pvKey(k,x,y,z=1){const w=pvKeyW(k,z),h=13*z;pvCut(x,y,w,h,h/2);ctx.fillStyle='rgba(6,7,9,.55)';ctx.fill();ctx.strokeStyle='rgba(226,234,246,.55)';ctx.lineWidth=.8;ctx.stroke();ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillStyle='#f3f5f8';ctx.fillText(pvKeyName(k),x+w/2,y+h/2+.4);ctx.textBaseline='alphabetic';return w}

/* ---- Top left: you. Your face in three rings, life outside, mana, then stamina; a yellow bubble counts the skill points you have not used. R: the ring's
   radius, nearly the map's (owner 2026-12-23: "larger or almost similar to the size of map") ---- */
const PV_ME={p:null,hp:0,gh:0,fl:0,wait:0,t:0},PV_COL={hp:'#ff4d42',low:'#ff7a5c',mana:'#4a9dff',stam:'#5fd76a'};
function pvVitals(p,x,y,q,mw=190*q,R=57*q){const M=PV_ME,now=performance.now()/1000,dt=Math.min(.1,Math.max(0,now-M.t)),hp=clamp(p.hp/p.s.maxHp,0,1);M.t=now;if(M.p!==p){M.p=p;M.hp=M.gh=hp;M.fl=0}
  if(hp<M.hp-.003){M.fl=1;M.wait=.5}M.hp=hp;M.fl=Math.max(0,M.fl-dt*3.5);if((M.wait-=dt)<=0)M.gh+=(hp-M.gh)*Math.min(1,dt*6);if(M.gh<hp)M.gh=hp;const low=hp<.3&&hp>0,pu=reduced?.5:.5+.5*Math.sin(G.t*7),w=R*.098,g=R*.036,cx=x+R+w/2,cy=y+R+w/2,st=clamp(stamNow(p)/stamMax(p),0,1),rf=R-3*(w+g)+w/2;
  if(low){const h=ctx.createRadialGradient(cx,cy,R*.8,cx,cy,R*1.5);h.addColorStop(0,'rgba(255,60,50,'+(.25+.4*pu).toFixed(2)+')');h.addColorStop(1,'rgba(255,60,50,0)');ctx.fillStyle=h;ctx.fillRect(cx-R*1.5,cy-R*1.5,R*3,R*3)}
  ctx.fillStyle='rgba(6,7,9,.45)';ctx.beginPath();ctx.arc(cx,cy,R,0,TAU);ctx.fill();pvRound(pvFace(p),cx,cy,rf,true);if(M.fl>0){ctx.fillStyle='rgba(255,60,40,'+(.5*M.fl).toFixed(2)+')';ctx.beginPath();ctx.arc(cx,cy,rf,0,TAU);ctx.fill()}
  pvRing(cx,cy,R,w,hp,low?PV_COL.low:PV_COL.hp,M.gh);pvRing(cx,cy,R-w-g,w,p.mana/p.s.maxMana,PV_COL.mana);pvRing(cx,cy,R-2*(w+g),w,st,st<.25?'#ffb85a':PV_COL.stam);
  if(p.sp>0){const t=p.sp>99?'99':String(p.sp),z=R/(48*q),r=(t.length>1?7.6:6.6)*q*z,by=cy+R;ctx.beginPath();ctx.arc(cx,by,r+1.3*q,0,TAU);ctx.fillStyle='rgba(6,7,9,.85)';ctx.fill();ctx.beginPath();ctx.arc(cx,by,r,0,TAU);ctx.fillStyle='#ffd21f';ctx.fill();pvT(t,cx,by+3.6*q*z,20*q*z,'#000',{a:'center',w:700,s:0})}
  // your name and level, then what is working on you, as words alone
  // on two lines where one is too narrow (phones)
  const X=cx+R+w/2+9*q,nm=p.pname||fullName(p.char);ctx.font='700 '+27*q+'px '+UI_FONT;const long=ctx.measureText(nm).width>mw&&nm.includes(' ');let Y=cy-(long?9:3)*q;if(long)Y=pvWords(nm,X,Y-Math.max(11,27*q*.5+3),mw,27*q,'#f3f5f8');else pvT(nm,X,Y,27*q,'#f3f5f8',{m:mw});pvT('Level '+(p.lvl||1),X,Y+=13*q,21*q,'#b9bfca',{w:600});
  const L=[],say=(t,c)=>L.push([t,c]);for(const [v,n,c] of [[p.fastT,'Fast','#8fc4ff'],[p.magicT,'Power','#d2a4ff'],[p.bootsT,'Swift','#9be3ff'],[p.ironT,'Iron','#dfe4ec'],[p.fangT,'Fang','#ff8d99'],[p.emberT,'Ember','#ffc070'],[p.killerT,'Citizens fear you','#ffb080']])if(v>0)say(n+' '+Math.ceil(v),c);
  if(p.boonPending)say('Boon ready','#ffe07a');if(G.players.length>1)for(const k of Object.keys(AURA_TYPES))if(auraHas(p,k))say(AURA_TYPES[k].n,AURA_TYPES[k].col);
  if(G.stage===5)say('Toxin '+Math.floor(p.toxin||0)+'%',(p.toxin||0)>=100?'#ff7a5c':'#b8e060');if(G.boss&&(G.boss.kit||G.stage)===5)say('Load '+Math.floor(p.toxicLoad||0)+'%','#e6d27a');if(G.stage===7)say('Rust '+Math.floor((p.rust||0)+(p.fieldRust||0))+'%','#e0a070');
  Y+=13*q;let lx=X;for(const [t,c] of L){ctx.font='600 '+19*q+'px '+UI_FONT;const tw=ctx.measureText(t).width+8*q;if(lx>X&&lx+tw>X+mw){lx=X;Y+=11*q}pvT(t,lx,Y,19*q,c,{w:600});lx+=tw}
  return Math.max(cy+R+w/2+(p.sp>0?8*q*R/(48*q):0),Y)+8*q}
/* the party under you: a face with its life round it, the name, and what happened to them */
function pvParty(p,x,y,q,mw=150*q){for(const o of G.players){if(o===p||!o.s||pvpRival(o))continue;const [st,sc]=partyStatus(o),v=clamp(o.hp/o.s.maxHp,0,1),r=12*q,cx=x+r+2*q,cy=y+r+1*q;ctx.fillStyle='rgba(6,7,9,.45)';ctx.beginPath();ctx.arc(cx,cy,r,0,TAU);ctx.fill();pvRound(pvPic(o),cx,cy,r-2.2*q);pvRing(cx,cy,r,2.4*q,v,v>.5?PV_COL.stam:v>.25?'#ffb85a':PV_COL.hp);
    pvT(o.pname||label(o.char),cx+r+7*q,cy+(st?-.5:3)*q,20*q,o.ai?'#dbe9c8':'#c4ecff',{m:mw});if(st)pvT(st,cx+r+7*q,cy+9.5*q,18*q,sc,{w:600});y+=2*r+7*q}return y}

/* ---- Bottom right: what you can do ---- */
const PV_USE=new Map();
/* one round action. o: k its key (written above it), i its icon, cd what is left of the wait (1 to 0), sec the same in seconds, off: not now, on: working, c: how many you have, v: how full, col: its colour */
function pvDot(x,y,r,o,q){const now=performance.now()/1000,cd=clamp(o.cd||0,0,1);let u=PV_USE.get(o.k);if(!u)PV_USE.set(o.k,u={cd:0,t:-9,r:-9,m:0});if(cd>u.cd+.12)u.t=now;if(cd<=0){if(u.m>1.5)u.r=now;u.m=0}else u.m=Math.max(u.m,o.sec||0);u.cd=cd;
  const press=reduced?0:clamp(1-(now-u.t)/.16,0,1),back=clamp(1-(now-u.r)/.5,0,1),A=ctx.globalAlpha,dim=cd>0||o.off;ctx.save();ctx.translate(x,y);ctx.scale(1-press*.12,1-press*.12);
  const g=ctx.createLinearGradient(0,-r,0,r);g.addColorStop(0,'rgba(40,43,49,.62)');g.addColorStop(1,'rgba(6,7,9,.62)');ctx.beginPath();ctx.arc(0,0,r,0,TAU);ctx.fillStyle=g;ctx.fill();ctx.strokeStyle=o.on?'rgba(243,245,248,.95)':'rgba(226,234,246,.28)';ctx.lineWidth=o.on?1.6:.9;ctx.stroke();
  if(back>0&&!o.off){ctx.globalAlpha=A*back*.5;ctx.fillStyle='#fff';ctx.fill();ctx.globalAlpha=A}ctx.globalAlpha=A*(dim?.4:1);pvPut(o.i,0,0,r*(o.i&&o.i.big?1.35:1.12));ctx.globalAlpha=A;
  if(o.v!==undefined)pvRing(0,0,r,2*q,o.v,'rgb('+o.col+')',0,0);if(cd>0)pvRing(0,0,r,1.6*q,1-cd,'rgba(226,234,246,.85)',0,0);ctx.restore();
  if(o.sec>1)pvT(String(Math.ceil(o.sec)),x,y+5*q,30*q,'#fff',{a:'center'});if(o.c!==undefined)pvT(String(o.c),x+r*.86,y+r*.98,21*q,'#f3f5f8',{a:'center'});
  pvT(pvKeyName(o.k),x,y-r-4.5*q,23*q,'#f3f5f8',{a:'center',m:2*r+7*q})}
/* what E does here and now: the ladder, the barracks, take or drop the big gun or the bow, talk, or slow time */
const armWord=p=>armOn(p)?'':gunNear(p)?'Take the big gun':bowNear(p)?'Take the bow and arrows':'';
/* circles with the key above each (owner 2026-12-23), names in the menu under Controls: what you hold, your ability, heal, the team ability and the ultimate.
   Shield, zoom, slow time and dodge show only while they matter; an item only while you have it */
function pvSkills(p,right,bottom,q){const WP=WEAPONS[p.weapon],ab=abilityOf(p),at=p.abilT||0,tk=archKey(p.char),tm=TEAM_ABILITY[tk],aimed=tk==='shooter'||tk==='medic'||tk==='scout',[,ucol]=ultOf(p),full=p.rage>=100,r=17*q,gap=9*q,U=21*q,y=bottom-U,gun=hellOn(p),own=spellCol(p.char,'orb'),kind={unarmed:'fist',shield:'shield',heal:'heal',spell:'spell'}[WP.m]||'fist',use=POV_SLOW.on;
  const main=[use&&{k:'E',i:pvIcon('slow'),on:true,v:POV_SLOW.left/POV_SLOW.max,col:'110,170,255'},p.cd.dash>.15&&{k:'Shift',i:pvIcon('dash'),cd:p.cd.dash/p.s.dashCd},POV_Q.on&&{k:'Q',i:pvIcon('rune'),on:true},p.guard&&{k:'RMB',i:pvIcon('shield'),on:true},
    {k:'LMB',i:pvWeapon(p)||pvIcon(kind,own),cd:p.cd.slash/(WP.cd*p.s.cdMul),off:WP.m==='spell'&&p.mana<WP.cost},ab&&{k:'C',i:pvIcon('rune',ab.col||own),cd:p.abilCast?1-p.abilCast.t/p.abilCast.m:p.abil?0:at/SPECIAL_CD,sec:p.abil||p.abilCast?0:at,on:!!p.abil||!!petOf(p)||!!p.bzk||!!p.arrow},
    kitOf(p)&&{k:'X',i:pvIcon('spell',own),cd:Math.min(1,(p.specT||0)/SPECIAL_CD),sec:p.specT||0},{k:'Z',i:pvIcon('heal'),cd:p.cd.pull/5,sec:p.cd.pull,off:p.mana<22},tm&&{k:'G',i:pvIcon('team'),cd:(p.teamCd||0)/tm.cd,sec:p.teamCd||0,off:aimed&&!(p.teamCd>0)&&!teamTarget(p,tk)}].filter(Boolean);
  let x=right-U;if(full){const pu=reduced?.5:.5+.5*Math.sin(G.t*6),g=ctx.createRadialGradient(x,y,U*.6,x,y,U*(1.7+.3*pu));g.addColorStop(0,'rgba('+ucol+',.6)');g.addColorStop(1,'rgba('+ucol+',0)');ctx.fillStyle=g;ctx.fillRect(x-U*2,y-U*2,U*4,U*4)}
  pvDot(x,y,U,{k:'B',i:pvIcon('ult',full?ucol:'150,156,168'),on:full,v:p.rage/100,col:full?'255,255,255':ucol},q);x-=U+gap+r;let wx=x;
  for(let i=main.length-1;i>=0;i--){if(main[i].k==='LMB')wx=x;pvDot(x,y,r,main[i],q);x-=2*r+gap}
  // the three clicks of a combination, while the next click still counts, and the rounds of the big gun
  {const left=COMBO3.win+WP.cd*p.s.cdMul-(G.t-(p.csT===undefined?-9:p.csT)),on=left>0?(p.cs||0)+1:0;if(!gun&&on)for(let i=0;i<3;i++){ctx.fillStyle=i<on?'#f3f5f8':'rgba(226,234,246,.3)';ctx.beginPath();ctx.arc(wx+(i-1)*7*q,y+r+6*q,2.2*q,0,TAU);ctx.fill()}if(gun)pvT(commas(p.hg),wx,y+r+11*q,21*q,'#f3f5f8',{a:'center'})}
  const s=12*q,Y=y-U-21*q-s;let X=right-U;for(const o of [{k:'4',i:pvIcon('tonic'),c:p.stamina||0},{k:'3',i:pvIcon('pill'),c:p.magic||0,on:p.magicT>0},{k:'2',i:pvIcon('fast'),c:p.fast||0,on:p.fastT>0},{k:'1',i:pvIcon('potion'),c:p.potions||0,cd:p.cd.potion}])if(o.c>0||o.on){pvDot(X,Y,s,o,q);X-=2*s+11*q}}
/* the goal, in words alone, for a few seconds whenever it is a new one; it always stands in the menu */
const PV_GOAL={s:'',t:0,show:5};
/* the goal's title, and how much it shows: whole when it is new, then not at all */
function pvGoalNow(){const S=G.swarm,name=S?'The Swarm':G.story?STORY[G.story.ci].n:STAGES[G.stage-1].n,k=trackedQuest(),s=name+'|'+hudGoal().replace(/[\d]+/g,'')+(k?k.id:''),now=performance.now()/1000;if(s!==PV_GOAL.s){PV_GOAL.s=s;PV_GOAL.t=now}
  const a=now-PV_GOAL.t;return[name,clamp(a/.3,0,1)*clamp((PV_GOAL.show-a)/.8,0,1)]}
function pvGoal(cx,y,q){const [name,k2]=pvGoalNow();if(k2<=.01||G.banner)return;const A=ctx.globalAlpha;ctx.globalAlpha=A*k2;pvT(name,cx,y,34*q,'#f3f5f8',{a:'center'});pvT(hudGoal(),cx,y+14*q,22*q,'#cfd5df',{a:'center',w:600});ctx.globalAlpha=A}

/* ---- Top middle: the compass, and the boss ---- */
/* is o the one the route leads to? A villain on the move is no longer where it was when the route was last drawn */
const pvLed=(o,R,n)=>!!(R&&R.to)&&(n<2||o.x===R.to.x&&o.y===R.to.y);
const PV_COMP={span:Math.PI*1.05,names:{0:'E',3:'SE',6:'S',9:'SW',12:'W',15:'NW',18:'N',21:'NE'}};
const pvDia=(X,Y,r,c)=>{ctx.save();ctx.translate(X,Y);ctx.rotate(Math.PI/4);ctx.fillStyle=PVP.k;ctx.fillRect(-r-1.5,-r-1.5,2*r+3,2*r+3);ctx.fillStyle=c;ctx.fillRect(-r,-r,2*r,2*r);ctx.fillStyle='rgba(255,255,255,.55)';ctx.fillRect(-r,-r,r,r);ctx.restore()};
function pvCompass(p,cx,y,w,q){const yaw=TP.yaw||0,h=23*q,half=PV_COMP.span/2,at=a=>{const d=wrapA(a-yaw);return{x:cx+clamp(d/half,-1,1)*(w/2-10*q),out:Math.abs(d)>half,d}},A=ctx.globalAlpha,fade=X=>clamp((w/2-Math.abs(X-cx))/(w*.12),0,1),bear=o=>Math.atan2(o.y-p.y,o.x-p.x),yb=y+h+q;
  {const g=ctx.createLinearGradient(cx-w/2,0,cx+w/2,0);g.addColorStop(0,'rgba(4,4,4,0)');g.addColorStop(.18,'rgba(4,4,4,.68)');g.addColorStop(.82,'rgba(4,4,4,.68)');g.addColorStop(1,'rgba(4,4,4,0)');ctx.fillStyle=g;ctx.fillRect(cx-w/2,y,w,h);const l=ctx.createLinearGradient(cx-w/2,0,cx+w/2,0);l.addColorStop(0,'rgba(200,203,208,0)');l.addColorStop(.5,'rgba(200,203,208,.8)');l.addColorStop(1,'rgba(200,203,208,0)');ctx.fillStyle=l;ctx.fillRect(cx-w/2,y,w,1);ctx.fillRect(cx-w/2,y+h-1,w,1)}
  // up on the map is north
  for(let i=0;i<24;i++){const P=at(i*TAU/24),n=PV_COMP.names[i];if(P.out)continue;ctx.globalAlpha=A*fade(P.x);if(n)pvT(n,P.x,y+16*q,(n[1]?11:14)*q,n==='N'?'#ffb08a':n[1]?'#c8cbd0':'#f1f2f3',{a:'center',s:2});else{ctx.fillStyle='rgba(225,226,229,.55)';ctx.fillRect(P.x-.5,y+h*.36,1,h*.3)}}
  for(const e of G.enemies){if(e.dead||e.kind==='boss'||!(e.vill||e.elite||e.shade)||concealed(e,p)||dist(e,p)>900)continue;const P=at(bear(e));if(P.out)continue;ctx.globalAlpha=A*fade(P.x);ctx.fillStyle=PVP.k;ctx.fillRect(P.x-2.5*q,yb-5*q,5*q,8*q);ctx.fillStyle='#ff6a4a';ctx.fillRect(P.x-1.5*q,yb-4*q,3*q,6*q)}
  const pic=(i,o,s)=>{const P=at(bear(o));if(P.out)return;ctx.globalAlpha=A*fade(P.x);pvPut(pvIcon(i),P.x,yb,s*q)};if(!p.nearSafe&&G.safe&&!G.pvp)pic('house',G.safe,13);if(G.gate&&G.gate.open&&!G.boss)pic('skull',G.gate,13);if(G.boss&&!G.boss.dead)pic('skull',G.boss,15);
  for(const o of G.players){if(o===p||o.respawnT>0||pvpHid(o))continue;const P=at(bear(o));if(P.out)continue;ctx.globalAlpha=A*fade(P.x);pvDia(P.x,yb,2.8*q,o.deadT>0?'#ff9a70':pvpRival(o)?'#ff6a5a':'#6fd8ff')}
  ctx.globalAlpha=A;
  // the goal: a gold diamond with the way there in metres; behind you, an arrow at the end you should turn to
  const T0=guideOn()?guideTargets():[],R=T0.length?guideRoute():null;for(const o of T0.slice(0,6)){const on=pvLed(o,R,T0.length),P=at(bear(o)),c=o.gate?'#ff9a80':'#ffd45a';if(!P.out){pvDia(P.x,yb,(on?4.6:3)*q,c);if(on)pvT(metres(R.len),P.x,yb+18*q,13*q,c,{a:'center'});continue}if(!on)continue;
    const s=P.d>0?1:-1,X=cx+s*(w/2-6*q),Y=y+h/2,tri=(a,b,f)=>{ctx.fillStyle=f;ctx.beginPath();ctx.moveTo(X+s*a*q,Y);ctx.lineTo(X-s*q,Y-b*q);ctx.lineTo(X-s*q,Y+b*q);ctx.closePath();ctx.fill()};tri(12,9,PVP.k);tri(9,6,c);pvT(metres(R.len),X-s*2*q,Y+25*q,13*q,c,{a:'center'})}
  ctx.fillStyle=PVP.k;ctx.beginPath();ctx.moveTo(cx,y+8*q);ctx.lineTo(cx-6*q,y-2*q);ctx.lineTo(cx+6*q,y-2*q);ctx.closePath();ctx.fill();ctx.fillStyle='#f1f2f3';ctx.beginPath();ctx.moveTo(cx,y+5.5*q);ctx.lineTo(cx-4*q,y-1*q);ctx.lineTo(cx+4*q,y-1*q);ctx.closePath();ctx.fill()}
function pvBoss(e,cx,y,q,mw=430*q){const w=Math.min(W*.4,mw),x=cx-w/2,v=clamp((e.fleshTotal==null?e.hp:e.fleshTotal)/e.maxHp,0,1);if(!(e.pvG>=v))e.pvG=v;e.pvG+=(v-e.pvG)*.04;pvT(e.name,cx,y,18*q,'#f1f2f3',{a:'center',w:700,s:4,m:w});
  pvBar(x,y+7*q,w,14*q,v,{g:e.pvG,c:['#f0604a','#8c1c16'],seg:10});pvBar(x+w*.08,y+25*q,w*.84,4.5*q,(e.guard||0)/(e.guardMax||100),{c:(e.staggerT||0)>0?['#e7e9eb','#e0a830']:['#a8d4ff','#3f7cc0']});const t=bossState(e);if(t)pvT(t[0],cx,y+44*q,13*q,t[1],{a:'center'})}

/* ---- What you can do right here, lowest first. With a free mouse the page's own buttons say hop in and the story's line ---- */
function pvHere(p,bare){const L=[];if(p.deadT>0)return L;
  if(bare){const d=climbDir(p);if(p.cl)L.push(['E','Let go'],['Space','Jump off'],['W S','Climb up or down']);else if(d&&!climbWhy(p)&&(armOn(p)||!bowNear(p)))L.push(['E',d>0?'Climb the watchtower':'Climb down']);const b=!d&&bunkAt(p);if(p.sit)L.push(['E','Get up']);else if(b)L.push(['E',b.n]);else if(!d&&benchAt(p))L.push(['E','Sit down']);else if(!d&&bunkDoorAt(p))L.push(['E',bunkDoorWord(p)])}

  if(G.story){const n=bare&&storyNear();if(n)L.push(['F',n.label])}else{const g=nearGiver();if(armWord(p))L.push(['E',armWord(p)]);else if(g){const s=(G.side||[]).find(v=>v.id===g.q);L.push(['E','Talk to '+((sideDef(g.q)||{}).giver||'them')+(s&&s.st===0?' about a quest':'')])}else if(nearTalker())L.push(['E','Talk'])}
  if(p.rideWith)L.push(['Space','Hop out']);else if(bare)if(riding(p)){if(seatedWith(p))L.push(['H','Drop them off']);else if(pickUpTarget(p))L.push(['H','Pick up'])}else if(canHopIn(p))L.push(['H','Hop in']);
  if(nearDowned())L.push(['F','Hold to revive']);return L}
function pvPrompts(p,cx,y,q,bare){for(const [k,t] of pvHere(p,bare)){ctx.font='700 '+22*q+'px '+UI_FONT;const tw=ctx.measureText(t).width,kw=pvKeyW(k,1.7*q),w=tw+kw+6*q,h=15*q;pvShade(cx-w*.8,cx+w*.8,y-h,h+2*q,.55,true);pvKey(k,cx-w/2,y-h+(h-22*q*.5)/2-1*q,1*q);pvT(t,cx-w/2+kw+6*q,y-4*q,22*q,'#f3f5f8');y-=h+5*q}}
/* the goal in the world: a small diamond over it with the metres, quiet near the crosshair and gone in the scope; out of view, the compass shows the way */
function pvMark(q){if(!guideOn()||TP.zm>.5)return;const T0=guideTargets(),R=T0.length?guideRoute():null,A=ctx.globalAlpha;for(const o of T0.slice(0,6)){const P=vxScreen(o.x,o.y,o.hunt?58:74);if(P.w!==undefined&&P.w<CAM_NEAR_TP)continue;const x=P.x/hudK,y0=P.y/hudK;if(!(x>30&&x<W-30&&y0>-60&&y0<H-110))continue;
    const on=pvLed(o,R,T0.length),far=on?R.len:Math.hypot(o.x-G.p.x,o.y-G.p.y);if(far<GUIDE.near)continue;const y=Math.max(84*q,y0-14*q),near=clamp(Math.hypot(x-W/2-TP.ax/hudK,y-H/2-TP.ay/hudK)/(80*q),.25,1),c=o.gate?'#ff9a80':'#ffd45a',b=reduced?0:Math.sin(G.t*4)*2*q;
    ctx.globalAlpha=A*near*(on?1:.7);pvDia(x,y+b,(on?5:3.6)*q,c);pvT(metres(far),x,y+b-12*q,13*q,c,{a:'center'});ctx.globalAlpha=A}}
/* the round map, with the clock and the weather under it in words alone */
function pvMap(right,y,q,n){const s=128*q,x=right-s,wl=wxLabel(),cx=x+s/2,cy=y+s/2,tp=tpWant(),rot=tp?-(TP.yaw||0)-Math.PI/2:vxOn()?Math.PI/4:0;ctx.fillStyle='rgba(6,7,9,.5)';ctx.beginPath();ctx.arc(cx,cy,s/2+3*q,0,TAU);ctx.fill();
  drawMiniMap(x,y,s,s,34,{small:true,round:1,rot});{const g=ctx.createLinearGradient(0,y,0,y+s);g.addColorStop(0,'rgba(243,245,248,.8)');g.addColorStop(.5,'rgba(120,126,138,.55)');g.addColorStop(1,'rgba(226,234,246,.12)');ctx.strokeStyle=g;ctx.lineWidth=1.6;ctx.beginPath();ctx.arc(cx,cy,s/2+1,0,TAU);ctx.stroke()}
  {const a=-Math.PI/2+rot,X=cx+Math.cos(a)*s*.5,Y=cy+Math.sin(a)*s*.5,r=6*q;ctx.fillStyle='rgba(6,7,9,.85)';ctx.beginPath();ctx.arc(X,Y,r,0,TAU);ctx.fill();pvT('N',X,Y+3*q,19*q,'#f3f5f8',{a:'center',s:0})}
  pvT(clock(G.hour)+' · '+wl.name,cx,y+s+14*q,21*q,n>.5?'#cdd8ff':'#e6eaf0',{a:'center',w:600,m:s+20})}

/* ---- All of it ---- */
const PV_OFF={cv:null},PV_DOM={bare:null,rest:null};
/* the mouse is the game's: only what helps you play stays on the picture */
const povBare=()=>tpWant()&&tpLocked()&&G.mode==='play';
/* page elements in third person (page.html): bare while the game has the mouse, resting while the idle acts play */
function povDom(){const L=$('screen').classList,bare=povBare(),rest=tpWant()&&G.mode==='play'&&POV_IDLE.of>.2;if(bare!==PV_DOM.bare)L.toggle('bare',PV_DOM.bare=bare);if(rest!==PV_DOM.rest)L.toggle('resting',PV_DOM.rest=rest)}
/* it fades while the camera comes in or goes out, for the idle acts, and to a hint of itself through the sights */
function hudPov(){const A=clamp((TP.k-.5)*2,0,1)*(1-povSoft(clamp(POV_IDLE.of*2.2,0,1)))*(1-.6*clamp(TP.zm-1,0,1));if(A>.98)return hudPovAll();
  // it is drawn on a sheet of its own first then, so it fades as one
  const c=PV_OFF.cv||(PV_OFF.cv=document.createElement('canvas')),k=ctx;if(c.width!==canvas.width||c.height!==canvas.height){c.width=canvas.width;c.height=canvas.height}const g=uiText(c.getContext('2d'));g.setTransform(1,0,0,1,0,0);g.globalAlpha=1;g.globalCompositeOperation='source-over';g.clearRect(0,0,c.width,c.height);ctx=g;try{hudPovAll()}finally{ctx=k}
  if(A>.01){ctx.save();ctx.setTransform(1,0,0,1,0,0);ctx.globalAlpha=A;ctx.globalCompositeOperation='source-over';ctx.drawImage(c,0,0);ctx.restore()}}
/* online: the room, its hope and difficulty in two lines, and who you are helping up; returns where it ends. What it says is netHud's (net.js) */
function pvRoom(p,x,y,q,mw){if(G.pvp)return y;const chg=net.scaleNotice>performance.now(),hope=G.hope??0,sel=G.players.find(o=>o.id===p.reviveTarget&&o.deadT>0),down=G.players.some(o=>o!==p&&o.deadT>0);let Y=y+11*q;
  pvT('Room '+net.code+' · Hope '+hope+' / '+(G.hopeMax??0),x,Y,19*q,hope>1?'#cfd5df':'#ff9a86',{w:600,m:mw});if(chg)pvT('Difficulty changed ×'+partyScale().difficulty,x,Y+=11*q,19*q,'#8fe6ff',{w:600});
  if(sel)pvT('Reviving '+(sel.pname||label(sel.char))+' · '+Math.round(p.reviveProgress*100)+'%',x,Y+=11*q,19*q,'#8fe6ff');else if(down)pvT(touchMode?'Hold Revive near an ally':'Hold F near an ally to revive',x,Y+=11*q,19*q,'#d8e9ff');return Y+6*q}
/* what stops you from playing on, in the middle of the view */
function pvStop(p,cx,q){const say=(a,b,c)=>{const y=H*.36;pvShade(cx-260*q,cx+260*q,y-34*q,72*q,.7,true);pvT(a,cx,y,30*q,c,{a:'center',s:5});pvT(b,cx,y+25*q,15*q,'#f1f2f3',{a:'center'})};if(G.pvp&&pvpStop(p,say))return;
  if(G.mp&&net.down)say('Reconnecting','Trying to get back to room '+net.code,'#ffcf65');else if(G.mp&&p.respawnT>0)say('You bled out','Waking at the safehouse in '+Math.ceil(p.respawnT),'#ff8f80');
  else if(G.mp&&p.deadT>0)say('You are down',G.players.some(o=>o.reviveTarget===p.id&&o.reviveProgress>0)?downText(p):p.windDown?'Second Wind in '+Math.ceil(p.deadT):'Crawl to an ally · Bleeding out in '+Math.ceil(p.deadT),'#ff8f80');else if(!G.mp&&p.deadT>0)say('You are down','Second Wind in '+Math.ceil(p.deadT),'#ffcf65')}
/* page elements: with a mouse the party and the quests are in the menu (and the party in small under you), so only the chat's lines stay, at bottom left */
function pvPanels(){const a=$('party');if(a&&!a.hidden)a.hidden=true;if(qlist&&!qlist.hidden)qlist.hidden=true;PARTY_H=QLIST_H=0;const k=hudK*.8,h=chatEl&&!chatEl.hidden?chatEl.offsetHeight:0;drawChat(14/.8,(H*hudK-h*k-12)/k,240,k)}
/* one HUD for every view with a mouse (owner 2026-12-23: minimal). Touch screens: hudTouch below */
function hudPovAll(){const p=G.p,q=clamp(W/1040,.8,1.15),tp=tpWant(),bare=povBare(),cx=W/2,n=nightness(G.hour);ctx.setTransform(dpr*hudK,0,0,dpr*hudK,0,0);ctx.globalAlpha=1;ctx.globalCompositeOperation='source-over';ctx.imageSmoothingEnabled=false;
  if(tp)pvMark(q);pvPanels();let y=pvVitals(p,14*q,12*q,q);y=pvParty(p,16*q,y,q);if(G.mp)pvRoom(p,16*q,y,q);
  pvSkills(p,W-14*q,H-14*q,q);pvMap(W-16*q,14*q,q,n);const cw=Math.min(360*q,W-2*270*q);if(tp&&cw>150*q)pvCompass(p,cx,10,cw,q);
  if(G.pvp)pvScore(cx,tp&&cw>150*q?44*q:10*q,q);else if(G.boss&&!G.boss.dead)pvBoss(G.boss,cx,(tp?64:30)*q,q);else pvGoal(cx,(tp?70:40)*q,q);pvPrompts(p,cx,H-16*q,q,bare);
  {const y=H*.4,x=W-18*q;ctx.save();ctx.translate(x,y);ctx.scale(.6,.6);ctx.translate(-x,-y);hudCombo(false,x);ctx.restore()}
  pvStop(p,cx,q);if(G.banner)drawBanner(G.banner,cx,H*.215,true);drawDanger();ctx.save();ctx.translate(0,G.boss?50*q:0);drawCamNote();ctx.restore();if(!tp)drawObjPointer()}
/* the same HUD on a touch screen (owner 2026-12-23: "phones too"). The middle half of the picture stays empty (the same day): you, your party, the boss and
   whatever there is to say stand in the left quarter, the round map (tap it for the large one) and the round buttons (page.html) in the right one */
const hudMapS=()=>Math.min(96,(portraitMode?W*.5:W*.25)/hudK-(safeR+58)/hudK);
/* words in a column w wide, over as many lines as they need (3 at most); returns the y below */
function pvWords(s,x,y,w,px,col){ctx.font='700 '+px+'px '+UI_FONT;const h=Math.max(11,px*.5+3),L=[];let r='';for(const t of String(s||'').split(' ')){const n=r?r+' '+t:t;if(r&&ctx.measureText(n).width>w){L.push(r);r=t}else r=n}if(r)L.push(r);for(const t of L.slice(0,3))pvT(t,x,y+=h,px,col,{m:w});return y}
function pvSay(x,y,w,q){const say=(a,b,k,c='#f3f5f8')=>{if(k<=.01)return y;const A=ctx.globalAlpha;ctx.globalAlpha=A*Math.min(1,k);y=pvWords(a,x,y,w,27*q,c);if(b)y=pvWords(b,x,y+1,w,21*q,'#cfd5df');ctx.globalAlpha=A;return y+5*q},now=performance.now(),b=G.banner,c=G.camNote,n=trackNote,N=POV_NOTE;
  if(b)return say(b.a,b.b,b.t/.5,BANNER_DANGER.test((b.a||'')+' '+(b.b||''))?'#ffb0a6':'#f3f5f8');if(c)return say(c.s,'',c.t/.4);if(N.t>now/1000)return say(N.a,N.b,(N.t-now/1000)/.3);
  if(n){const a=(now-n.t)/1000;if(a>3.6)trackNote=null;else return say(n.a,n.b,(3.6-a)/.4)}
  if(G.link&&G.link.t>0)return say((G.link.ids||[]).includes(G.p.id)?'Linked '+G.link.n+(G.link.dmg?' · +'+Math.round(G.link.dmg*100)+'%':''):'Link now: tap Ultimate','',1,'#8fe6ff');
  const [t,k]=pvGoalNow();return G.boss||G.pvp?y:say(t,hudGoal(),k)}
function hudTouch(){const p=G.p,land=mobileLand(),q=clamp(Math.min(W,H*1.7)/660,.95,1.1),cx=W/2,l=safeL/hudK,x=10*q+l,w=(portraitMode?W*.5:W*.25)-x-6;ctx.setTransform(dpr*hudK,0,0,dpr*hudK,0,hudTop*dpr);ctx.globalAlpha=1;ctx.globalCompositeOperation='source-over';ctx.imageSmoothingEnabled=false;
  const a=$('party');if(a&&!a.hidden)a.hidden=true;if(qlist&&!qlist.hidden)qlist.hidden=true;PARTY_H=QLIST_H=0;UI_TXT.on=true;
  const R=Math.min(hudMapS()*.43,(w-62*q)/2.2);
  try{if(tpWant())pvMark(q);let y=pvVitals(p,x,9*q,q,w-2.1*R-9*q,R);if(G.boss&&!G.boss.dead){pvBoss(G.boss,x+w/2,y+10*q,q,w);y+=(bossState(G.boss)?62:48)*q}y=pvParty(p,x+2*q,y,q,w-34*q);if(G.pvp)y=pvScoreTouch(x+2*q,y,w-4*q,q);else if(G.mp)y=pvRoom(p,x+2*q,y,q,w);
    y=pvSay(x+2*q,y,w,q);chatEl.classList.toggle('solo',!G.mp);drawChat(x-2,y,Math.max(120,w),hudK,hudTop);
    const s=hudMapS();pvMap(W-(safeR+52)/hudK,8*q,s/128,nightness(G.hour));pvStop(p,cx,q)}finally{UI_TXT.on=false}
  ctx.setTransform(dpr*hudK,0,0,dpr*hudK,0,0);drawDanger();if(land){const el=$('joystick');if(el.hidden)el.hidden=false;joyHome()}}
