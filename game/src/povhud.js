/* ---------- The display in third person (owner request 2026-12-12: "beautify the design of the UI in game overall", "this fix apply to pov") ----------
   The other views keep hudBody (render.js). In third person the hero stands in the lower middle and the crosshair goes all over the
   picture, so everything sits in the corners and along the edges, in one style: dark glass with cut corners, gold studs and block icons.
     bottom left    your face, name and level, life, mana and stamina, and what is working on you
     bottom right   what you can do, each with its key, its icon and what is left of its wait; the ultimate fills with your rage
     top left       the stage and its goal with a bar, your gold, and the party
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
function pvWeapon(p){const own=pvArm(p);if(own)return pvIcon(own[0]);const w=p.weapon,sp=SPECS[p.char]||{},wc=w===sp.w?sp.wc:undefined,key='wpn|'+w+'|'+(wc||'');let c=PV_IC.get(key);if(c!==undefined)return c;c=null;
  if(w!=='fists'){const N=216,t=document.createElement('canvas');t.width=t.height=N;const g=t.getContext('2d',{willReadFrequently:true});g.scale(3,3);
    try{drawWeaponSprite(g,w,28,46,UPRIGHT_W.has(w)?1.95:-.8,wc,'rgba(0,0,0,0)',false);const d=g.getImageData(0,0,N,N).data;let x0=N,y0=N,x1=-1,y1=-1;
      for(let y=0;y<N;y++)for(let x=0;x<N;x++)if(d[(y*N+x)*4+3]>70){if(x<x0)x0=x;if(x>x1)x1=x;if(y<y0)y0=y;if(y>y1)y1=y}
      if(x1-x0>8){const n=Math.max(x1-x0,y1-y0)+12;c=document.createElement('canvas');c.width=c.height=n;c.big=true;const q=c.getContext('2d'),ox=(n-(x1-x0))/2-x0,oy=(n-(y1-y0))/2-y0;
        for(let i=0;i<12;i++){const a=i*TAU/12;q.drawImage(t,ox+Math.cos(a)*4,oy+Math.sin(a)*4)}q.globalCompositeOperation='source-in';q.fillStyle=PVP.k;q.fillRect(0,0,n,n);q.globalCompositeOperation='source-over';q.drawImage(t,ox,oy)}}catch(e){c=null}}
  PV_IC.set(key,c);return c}
/* your face: the block head as it is in the world (from the character preview, once that is loaded), else the old picture; the wolf and the truck use the party panel's */
function pvFace(p){const f=partyForm(p),vox=(f==='base'||f==='titan'||f==='bat')&&!!PV3.pv&&!PV3.failed&&!!SPECS[p.char],k=p.char+'|'+f+'|'+vox;if(PV_FACE.k===k)return PV_FACE.cv;PV_FACE.k=k;
  const c=PV_FACE.cv=document.createElement('canvas'),S=c.width=c.height=144,g=c.getContext('2d');let done=false;
  if(vox)try{const s=pv3State(p.char,.01),h=s.h[0],v=pvRgb(ROLE_COL[archKey(p.char)]||'#6a5030'),m=.36;Object.assign(h,{face:Math.PI/2-.42,still:true});
      const src=PV3.pv.render([h],{W:512,H:600,t:1,plain:true,back:((v[0]*m+14)<<16)|((v[1]*m+10)<<8)|(v[2]*m+8)}),[x,y,w]=PV_HEAD;g.imageSmoothingEnabled=true;g.imageSmoothingQuality='high';g.drawImage(src,x,y,w,w,0,0,S,S);done=true}catch(e){}
  if(!done){const t=document.createElement('canvas');t.width=t.height=48;partyIcon(t,p,f,false);g.imageSmoothingEnabled=false;g.drawImage(t,0,0,S,S)}
  return c}
const PV_HEAD=[172,166,158];// where the head is in that picture: left, top, width
/* a party member's face, the party panel's picture */
function pvPic(q){const down=q.deadT>0||q.respawnT>0,f=partyForm(q),key='pic|'+q.char+'|'+f+'|'+down;let c=PV_IC.get(key);if(!c){c=document.createElement('canvas');c.width=c.height=32;partyIcon(c,q,f,down);PV_IC.set(key,c)}return c}

/* ---- Pieces: text, boxes, bars, keys ---- */
const pvPx=()=>hudK*dpr,pvSnap=v=>Math.round(v*pvPx())/pvPx();
function pvT(t,x,y,px,col,o={}){ctx.font=(o.w||700)+' '+px+'px '+(o.f||'"Alegreya",serif');ctx.textAlign=o.a||'left';ctx.textBaseline='alphabetic';ctx.lineJoin='round';if(o.s!==0){ctx.lineWidth=o.s||3;ctx.strokeStyle='rgba(12,7,3,.82)';ctx.strokeText(t,x,y,o.m)}ctx.fillStyle=col;ctx.fillText(t,x,y,o.m)}
/* a picture centred on x, y, about s wide; block icons get a whole number of screen pixels a block, so all blocks are the same size */
function pvPut(c,x,y,s){if(!c)return;const px=pvPx(),S=c.big?s:Math.max(1,Math.round(s*px/13))*13/px;ctx.imageSmoothingEnabled=!!c.big;ctx.drawImage(c,pvSnap(x-S/2),pvSnap(y-S/2),S,S);ctx.imageSmoothingEnabled=false}
function pvCut(x,y,w,h,r){ctx.beginPath();ctx.moveTo(x+r,y);ctx.lineTo(x+w-r,y);ctx.lineTo(x+w-r,y+r);ctx.lineTo(x+w,y+r);ctx.lineTo(x+w,y+h-r);ctx.lineTo(x+w-r,y+h-r);ctx.lineTo(x+w-r,y+h);ctx.lineTo(x+r,y+h);ctx.lineTo(x+r,y+h-r);ctx.lineTo(x,y+h-r);ctx.lineTo(x,y+r);ctx.lineTo(x+r,y+r);ctx.closePath()}
/* a soft dark patch behind text that stands on the sky: darkest at x0, gone at x1 (or at both ends, o.mid) */
function pvShade(x0,x1,y,h,a=.5,mid=false){const g=ctx.createLinearGradient(x0,0,x1,0);g.addColorStop(0,'rgba(14,9,5,'+(mid?0:a)+')');if(mid)g.addColorStop(.5,'rgba(14,9,5,'+a+')');g.addColorStop(1,'rgba(14,9,5,0)');ctx.fillStyle=g;ctx.fillRect(Math.min(x0,x1),y,Math.abs(x1-x0),h)}
/* dark glass: a soft dark edge, a thin line of gold inside it and a stud in each corner */
function pvBox(x,y,w,h,o={}){x=pvSnap(x);y=pvSnap(y);w=pvSnap(w);h=pvSnap(h);const r=o.r||3,g=ctx.createLinearGradient(0,y,0,y+h);g.addColorStop(0,'rgba(44,32,20,.8)');g.addColorStop(1,'rgba(14,9,5,.76)');
  pvCut(x-1.5,y-1.5,w+3,h+3,r);ctx.fillStyle='rgba(8,5,3,.62)';ctx.fill();pvCut(x,y,w,h,r);ctx.fillStyle=g;ctx.fill();ctx.fillStyle='rgba(255,230,180,.14)';ctx.fillRect(x+r,y,w-2*r,1.2);
  ctx.strokeStyle=o.edge||'rgba(201,162,106,.5)';ctx.lineWidth=o.lw||1;pvCut(x+1.5,y+1.5,w-3,h-3,r);ctx.stroke();if(o.stud!==0){ctx.fillStyle=o.studs||'#d8ae6a';for(const [i,j] of [[0,0],[1,0],[0,1],[1,1]])ctx.fillRect(x+(i?w-r:0),y+(j?h-r:0),r,r)}}
/* v: how full, o.g: what was just lost, o.c: light and dark colour, o.seg: a line every so much, o.fl: a flash */
function pvBar(x,y,w,h,v,o){x=pvSnap(x);y=pvSnap(y);const r=h<6?1:2;pvCut(x-1.5,y-1.5,w+3,h+3,r);ctx.fillStyle='rgba(8,5,3,.8)';ctx.fill();ctx.save();pvCut(x,y,w,h,r);ctx.clip();ctx.fillStyle='rgba(52,38,26,.85)';ctx.fillRect(x,y,w,h);
  const f=w*clamp(v,0,1);if(o.g>v){ctx.fillStyle='#ffe9b0';ctx.fillRect(x,y,w*clamp(o.g,0,1),h)}const g=ctx.createLinearGradient(0,y,0,y+h);g.addColorStop(0,o.c[0]);g.addColorStop(1,o.c[1]);ctx.fillStyle=g;ctx.fillRect(x,y,f,h);
  ctx.fillStyle='rgba(255,250,230,.3)';ctx.fillRect(x,y,f,Math.max(1,h*.22));if(o.seg){ctx.fillStyle='rgba(12,7,3,.4)';for(let i=1;i<o.seg;i++)ctx.fillRect(pvSnap(x+w*i/o.seg),y,1,h)}if(o.fl>0){ctx.fillStyle='rgba(255,255,255,'+(.5*o.fl).toFixed(2)+')';ctx.fillRect(x,y,f,h)}ctx.restore()}
/* a key cap from x, y to the right; the mouse buttons are a small mouse. Gives its width */
const pvKeyW=(k,z)=>k==='LMB'||k==='RMB'?10*z:(ctx.font='700 '+10*z+'px "IBM Plex Mono",monospace',Math.max(13*z,ctx.measureText(k).width+6*z));
function pvKey(k,x,y,z=1){const w=pvKeyW(k,z),h=13*z;x=pvSnap(x);y=pvSnap(y);if(k==='LMB'||k==='RMB'){const L=k==='LMB';pvCut(x-1,y-1,w+2,h+2,2*z);ctx.fillStyle=PVP.k;ctx.fill();pvCut(x,y,w,h,2*z);ctx.fillStyle='#ecdcb6';ctx.fill();ctx.fillStyle='#c8541e';ctx.fillRect(x+(L?1:5.5)*z,y+z,3.5*z,4.6*z);ctx.fillStyle=PVP.k;ctx.fillRect(x+4.5*z,y,z,6*z);ctx.fillRect(x,y+5.6*z,w,z);return w}
  pvCut(x-1,y-1,w+2,h+3,2);ctx.fillStyle=PVP.k;ctx.fill();ctx.fillStyle='#a88a5c';ctx.fillRect(x,y+h-1,w,1.5);ctx.fillStyle='#ecdcb6';ctx.fillRect(x,y,w,h-1);ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillStyle='#2a1608';ctx.fillText(k,x+w/2,y+h/2);ctx.textBaseline='alphabetic';return w}

/* ---- Bottom left: you ---- */
const PV_ME={p:null,hp:0,gh:0,fl:0,wait:0,t:0};
function pvVitals(p,x,y,q,lim=0){const M=PV_ME,now=performance.now()/1000,dt=Math.min(.1,Math.max(0,now-M.t)),mx=p.s.maxHp,hp=clamp(p.hp/mx,0,1);M.t=now;if(M.p!==p){M.p=p;M.hp=M.gh=hp;M.fl=0}
  if(hp<M.hp-.003){M.fl=1;M.wait=.5}M.hp=hp;M.fl=Math.max(0,M.fl-dt*3.5);if((M.wait-=dt)<=0)M.gh+=(hp-M.gh)*Math.min(1,dt*6);if(M.gh<hp)M.gh=hp;const low=hp<.3&&hp>0,pu=reduced?.5:.5+.5*Math.sin(G.t*7),S=64*q,bx=x+S+12*q,nm=p.pname||label(p.char);
  // the face, with the level on a gold plate and the way to the next one under it
  pvBox(x,y,S,S,{edge:low?'rgba(255,90,70,'+(.5+.5*pu).toFixed(2)+')':'rgba(224,180,110,.75)',lw:1.5});{const f=pvFace(p);ctx.save();pvCut(x+3,y+3,S-6,S-6,2);ctx.clip();ctx.imageSmoothingEnabled=true;if(f)ctx.drawImage(f,x+3,y+3,S-6,S-6);if(M.fl>0){ctx.fillStyle='rgba(255,60,40,'+(.55*M.fl).toFixed(2)+')';ctx.fillRect(x,y,S,S)}ctx.restore();ctx.imageSmoothingEnabled=false}
  pvBar(x+2,y+S+4.5*q,S-4,3.5*q,p.xp/xpNeed(p.lvl),{c:['#ffe07a','#d09a20']});
  {ctx.font='900 '+12*q+'px "Cinzel",serif';const t=String(p.lvl||1),w=Math.max(19*q,ctx.measureText(t).width+9*q),X=x-4*q,Y=y+S-13*q;pvCut(X-1.5,Y-1.5,w+3,18*q,2);ctx.fillStyle=PVP.k;ctx.fill();const g=ctx.createLinearGradient(0,Y,0,Y+15*q);g.addColorStop(0,'#ffe9a0');g.addColorStop(1,'#d09a2c');pvCut(X,Y,w,15*q,2);ctx.fillStyle=g;ctx.fill();ctx.textAlign='center';ctx.fillStyle='#2a1608';ctx.fillText(t,X+w/2,Y+11.5*q)}
  pvT(nm,bx-1,y+11*q,14*q,'#fff3d2',{f:'"Cinzel",serif',m:170*q});pvT(archOf(p.char).n,bx+Math.min(170*q,ctx.measureText(nm).width)+8*q,y+11*q,12*q,'#c9b48a',{w:600});
  const W1=232*q;pvBar(bx,y+18*q,W1,17*q,hp,{g:M.gh,c:low?['#ff7a5c','#b01e14']:['#e8574a','#9c231b'],seg:10,fl:M.fl});pvT(Math.min(Math.ceil(p.hp),Math.round(mx))+' / '+Math.round(mx),bx+W1-6*q,y+31.5*q,14*q,'#fff8ea',{a:'right'});
  pvBar(bx,y+40*q,W1*.86,11*q,p.mana/p.s.maxMana,{c:['#6fb0ff','#235aa8']});pvT(Math.floor(p.mana)+' / '+Math.round(p.s.maxMana),bx+W1*.86-5*q,y+49.8*q,11.5*q,'#eef5ff',{a:'right'});
  {const s=stamNow(p)/stamMax(p);pvBar(bx,y+56*q,W1*.72,6*q,s,{c:s<.25?['#ffb85a','#b86a18']:[stamCol(p),'#3f7f2a']})}
  // what is working on you, for how long: pills and gear, then the party's auras, then the stage's poison or rust
  let cx=x,cy=y-29*q;const chip=(i,t,col,v)=>{ctx.font='700 '+12.5*q+'px "Alegreya",serif';const w=(i?22*q:8*q)+ctx.measureText(t).width+8*q,h=22*q;if(cx+w>(lim||x+S+W1+42*q)){cx=x;cy-=26*q}pvBox(cx,cy,w,h,{stud:0,r:2,edge:col});if(v!==undefined){ctx.globalAlpha*=.35;ctx.fillStyle=col;ctx.fillRect(cx+2,cy+2,(w-4)*clamp(v,0,1),h-4);ctx.globalAlpha/=.35}if(i)pvPut(i,cx+12*q,cy+h/2,13*q);pvT(t,cx+(i?22*q:8*q),cy+15.5*q,12.5*q,'#fff3d2');cx+=w+5*q};
  for(const [v,n,i,c] of [[p.fastT,'Fast','fast','#6fb4ff'],[p.magicT,'Power','pill','#c88cff'],[p.bootsT,'Swift','dash','#9be3ff'],[p.ironT,'Iron','shield','#c8ccd8'],[p.fangT,'Fang','skull','#ff6b7a'],[p.emberT,'Ember','ember','#ffb040']])if(v>0)chip(pvIcon(i),n+' '+Math.ceil(v)+'s',c);
  if(p.boonPending)chip(pvIcon('rune','255,212,90'),'Boon ready','#ffd45a');if(p.killerT>0)chip(pvIcon('skull'),'Citizens fear you '+Math.ceil(p.killerT)+'s','#ffb080');
  if(G.players.length>1)for(const k of Object.keys(AURA_TYPES))if(auraHas(p,k))chip(null,AURA_TYPES[k].n,AURA_TYPES[k].col);
  if(G.stage===5)chip(null,'Toxin '+Math.floor(p.toxin||0)+'%',(p.toxin||0)>=100?'#ff6a4a':'#a8d050',(p.toxin||0)/100);if(G.boss&&(G.boss.kit||G.stage)===5)chip(null,'Load '+Math.floor(p.toxicLoad||0)+'%','#d7b957',(p.toxicLoad||0)/100);
  if(G.stage===7){const r=(p.rust||0)+(p.fieldRust||0);chip(null,'Rust '+Math.floor(r)+'%','#d08a58',r/(G.boss&&(G.boss.kit||G.stage)===7?RUST.max+GHOUL.fieldMax:RUST.max))}}

/* ---- Bottom right: what you can do ---- */
const PV_USE=new Map();
/* o: k its key, i its icon, n its name, cd what is left of the wait (1 to 0), sec the same in seconds, off: not now, on: working, c: how many you have, v: how full, col: its colour, t: a text on it */
function pvSlot(x,y,s,o,q){x=pvSnap(x);y=pvSnap(y);const now=performance.now()/1000,cd=clamp(o.cd||0,0,1);let u=PV_USE.get(o.k);if(!u)PV_USE.set(o.k,u={cd:0,t:-9,r:-9,m:0});if(cd>u.cd+.12)u.t=now;if(cd<=0){if(u.m>1.5)u.r=now;u.m=0}else u.m=Math.max(u.m,o.sec||0);u.cd=cd;
  const press=reduced?0:clamp(1-(now-u.t)/.16,0,1),back=clamp(1-(now-u.r)/.4,0,1),A=ctx.globalAlpha,dim=cd>0||o.off,pu=reduced?.5:.5+.5*Math.sin(G.t*6);ctx.save();if(press>0){ctx.translate(x+s/2,y+s/2);ctx.scale(1-press*.12,1-press*.12);ctx.translate(-x-s/2,-y-s/2)}
  pvBox(x,y,s,s,{edge:o.on?'rgba(255,224,122,'+(.65+.35*pu).toFixed(2)+')':o.off?'rgba(150,84,64,.7)':'rgba(201,162,106,.62)',lw:o.on?2:1,studs:o.on?'#ffe9a0':o.off?'#7b4a3d':undefined});
  if(o.v>0){const h=(s-6)*clamp(o.v,0,1),g=ctx.createLinearGradient(0,y+s,0,y);g.addColorStop(0,'rgba('+o.col+',.75)');g.addColorStop(1,'rgba('+o.col+',.3)');ctx.fillStyle=g;ctx.fillRect(x+3,y+s-3-h,s-6,h);if(o.v<1){ctx.fillStyle='rgba(255,245,215,.6)';ctx.fillRect(x+3,y+s-3-h,s-6,1.2)}}
  ctx.globalAlpha=A*(dim?.45:1);pvPut(o.i,x+s/2,y+s/2,s*(o.i&&o.i.big?.7:.62));ctx.globalAlpha=A;
  if(cd>0){const h=(s-4)*cd;ctx.fillStyle='rgba(8,5,3,.5)';ctx.fillRect(x+2,y+2,s-4,h);ctx.fillStyle='rgba(255,230,170,.5)';ctx.fillRect(x+2,y+1+h,s-4,1)}
  if(back>0&&!o.off){ctx.globalAlpha=A*back*.55;ctx.fillStyle='#fff3c8';ctx.fillRect(x+2,y+2,s-4,s-4);ctx.globalAlpha=A}ctx.restore();
  if(o.sec>1)pvT(String(Math.ceil(o.sec)),x+s/2,y+s/2+7*q,19*q,'#fff8ea',{a:'center',s:4});if(o.t)pvT(o.t,x+s/2,y+s/2+5*q,14*q,'#fff8ea',{a:'center',s:4});
  if(o.c!==undefined)pvT(String(o.c),x+s-4*q,y+s-4*q,13.5*q,o.c>0?'#fff8ea':'#e0907a',{a:'right'});pvKey(o.k,x-3*q,y-5*q,q);
  if(o.n)pvT(o.n,x+s/2,y+s+12.5*q,12*q,o.off?'#b8a28c':'#f6ead0',{a:'center',m:o.m||s+7*q,w:600})}
/* what E does here and now: take or drop the big gun, talk, or slow time */
function pvUse(p){if(p.cl)return['hand','Turn'];const cd=climbDir(p)?['hand','Climb']:null;if(G.story){const n=storyNear();return n?['talk',n.label]:cd||['slow','Slow time']}if(mouse.left||POV_SLOW.on)return['slow','Slow time'];return cd||(gunNear(p)?['hand','Take']:nearGiver()||nearTalker()?['talk','Talk']:hellOn(p)?['hand','Drop']:['slow','Slow time'])}
function pvSkills(p,right,bottom,q){const WP=WEAPONS[p.weapon],ab=abilityOf(p),at=p.abilT||0,tk=archKey(p.char),tm=TEAM_ABILITY[tk],aimed=tk==='shooter'||tk==='medic'||tk==='scout',[un,ucol]=ultOf(p),full=p.rage>=100,S=46*q,gap=8*q,y=bottom-S-15*q,gun=hellOn(p),own=spellCol(p.char,'orb'),arm=pvArm(p);
  const kind={unarmed:'fist',shield:'shield',heal:'heal',spell:'spell'}[WP.m]||'fist';
  const main=[{k:'LMB',i:pvWeapon(p)||pvIcon(kind,own),n:arm?'Strike':p.weapon==='staff'?'Current':{unarmed:'Punch',melee:'Strike',shoot:'Shoot',spell:'Cast',shield:'Sword',heal:'Mend'}[WP.m],cd:p.cd.slash/(WP.cd*p.s.cdMul),off:WP.m==='spell'&&p.mana<WP.cost},{k:'RMB',i:pvIcon('shield'),n:'Shield',on:!!p.guard},...(povZoomer(p)?[{k:'Q',i:pvIcon('rune'),n:POV_Q.on?'Zoom out':'Zoom',on:POV_Q.on}]:[]),
    ab&&{k:'C',i:pvIcon('rune',ab.col||own),n:p.abil?'Click to use':petOf(p)?'Wolf is out':quiverLabel(p)||ab.n,cd:p.abilCast?1-p.abilCast.t/p.abilCast.m:p.abil?0:at/SPECIAL_CD,sec:p.abil||p.abilCast?0:at,on:!!p.abil||!!petOf(p)||!!p.bzk||!!p.arrow},{k:'Z',i:pvIcon('heal'),n:'Heal',cd:p.cd.pull/5,sec:p.cd.pull,off:p.mana<22},
    tm&&{k:'G',i:pvIcon('team'),n:tm.n,cd:(p.teamCd||0)/tm.cd,sec:p.teamCd||0,off:aimed&&!(p.teamCd>0)&&!teamTarget(p,tk)}].filter(Boolean);
  // the ultimate stands at the end, bigger: it fills with rage, and glows when it is ready
  const U=58*q;let x=right-U;if(full){const pu=reduced?.5:.5+.5*Math.sin(G.t*6),cx=x+U/2,cy=y+S-U/2,g=ctx.createRadialGradient(cx,cy,U*.3,cx,cy,U*(.85+.15*pu));g.addColorStop(0,'rgba('+ucol+',.6)');g.addColorStop(1,'rgba('+ucol+',0)');ctx.fillStyle=g;ctx.fillRect(cx-U,cy-U,U*2,U*2)}
  pvSlot(x,y+S-U,U,{k:'B',i:pvIcon('ult',full?ucol:'170,150,130'),n:full?un:'Ultimate',on:full,v:p.rage/100,col:ucol,t:full?'':Math.floor(p.rage)+'%',m:U+22*q},q);x-=6*q;
  for(let i=main.length-1;i>=0;i--){x-=S+gap;pvSlot(x,y,S,main[i],q)}
  // the three clicks of a combination: how far you are, for as long as the next click still counts
  if(!gun){const left=COMBO3.win+WP.cd*p.s.cdMul-(G.t-(p.csT===undefined?-9:p.csT)),on=left>0?(p.cs||0)+1:0;for(let i=0;i<3;i++){const r=(i<on?4:3)*q;ctx.save();ctx.translate(x+S/2+(i-1)*11*q+5*q,y-9*q);ctx.rotate(Math.PI/4);ctx.fillStyle=PVP.k;ctx.fillRect(-r-1.2,-r-1.2,2*r+2.4,2*r+2.4);ctx.fillStyle=i<on?i===2?'#ff9a4a':'#ffe07a':'rgba(132,106,74,.9)';ctx.fillRect(-r,-r,2*r,2*r);ctx.restore()}}
  // above them, smaller: moving, the use key and the belt
  const s=34*q,g2=8*q,Y=y-s-27*q,use=pvUse(p),slow=use[0]==='slow',net=netOn();
  const small=[{k:'Space',i:pvIcon('jump'),n:p.rideWith||riding(p)?'Hop out':'Jump',off:p.lz>0||!!p.cl},{k:'Shift',i:pvIcon('dash'),n:'Dodge',cd:p.cd.dash/p.s.dashCd,off:!!p.cl},{k:'E',i:pvIcon(use[0]),n:use[1],on:slow&&POV_SLOW.on,off:slow&&net,v:slow&&!net?POV_SLOW.left/POV_SLOW.max:0,col:'110,170,255',m:s+16*q},null,
    {k:'1',i:pvIcon('potion'),c:p.potions,cd:p.cd.potion,off:p.potions<=0},{k:'2',i:pvIcon('fast'),c:p.fast,on:p.fastT>0,off:p.fast<=0},{k:'3',i:pvIcon('pill'),c:p.magic,on:p.magicT>0,off:p.magic<=0},{k:'4',i:pvIcon('tonic'),c:p.stamina||0,off:!(p.stamina>0)}];
  let X=right+g2;for(let i=small.length-1;i>=0;i--){const o=small[i];if(!o){X-=12*q;continue}X-=s+g2+(i<3?8*q:0);pvSlot(X,Y,s,o,q)}
  // what you hold
  {const n=gun?HELLGUN.n:arm?arm[1]:WP.n,t=gun?commas(p.hg)+' rounds':WP.p?'power '+WP.p:'change weapon',m=X-x-14*q;if(m>60*q){pvT(n,x,Y+12*q,14*q,'#ffe9b0',{m});const w=pvKey('Tab',x,Y+18*q,q);pvT(t,x+w+6*q,Y+29*q,12*q,'#c9b48a',{w:600,m:m-w-6*q})}}}

/* ---- Top left: the stage, its goal, your gold and the party (list: who to show) ---- */
function pvGoal(p,x,y,q,list){const w=290*q,h=48*q,k=trackedQuest(),S=G.swarm,c=objNow(),part=S||G.boss||G.shadeUp||G.gate.open?null:k?k.st===1&&k.need>1?k.have/k.need:null:c?c.need>1?c.have/c.need:null:Math.min(1,G.killsStage/quota(G.stage));
  pvBox(x,y,w,h);{const s=34*q,X=x+7*q,Y=y+7*q,g=ctx.createLinearGradient(0,Y,0,Y+s);g.addColorStop(0,'#ffe9a0');g.addColorStop(1,'#c8902a');pvCut(X-1,Y-1,s+2,s+2,3);ctx.fillStyle=PVP.k;ctx.fill();pvCut(X,Y,s,s,3);ctx.fillStyle=g;ctx.fill();ctx.textAlign='center';ctx.font='900 '+20*q+'px "Cinzel",serif';ctx.fillStyle='#2a1608';ctx.fillText(S?'S':G.story?String(G.story.ci+1):String(G.stage),X+s/2,Y+24*q)}
  const tx=x+50*q,gold=commas(Math.max(0,Math.floor(p.gold||0)));ctx.font='700 '+14*q+'px "Alegreya",serif';const gw=ctx.measureText(gold).width;pvT(gold,x+w-9*q,y+19*q,14*q,'#ffe48a',{a:'right'});pvPut(pvIcon('coin'),x+w-19*q-gw,y+14*q,13*q);
  pvT(S?'The Swarm':G.story?STORY[G.story.ci].n:STAGES[G.stage-1].n,tx,y+19*q,16*q,'#fff3d2',{f:'"Cinzel",serif',m:w-86*q-gw});pvT(hudGoal(),tx,y+(part===null?37:34)*q,13.5*q,G.gate.open&&!G.boss?'#ff9a86':'#e6d9b8',{w:600,m:w-60*q});if(part!==null)pvBar(tx+1,y+39*q,w-62*q,3.5*q,part,{c:['#ffe07a','#d09a20']});
  // a face, the name, life, and what happened to them
  let Y=y+h+9*q;const s=26*q;for(const o of list){if(!o.s)continue;const [st,sc]=partyStatus(o),v=clamp(o.hp/o.s.maxHp,0,1);pvShade(x+s,x+s+230*q,Y-1,s+2);pvBox(x,Y,s,s,{stud:0,r:2,edge:ROLE_COL[archKey(o.char)]||'#888',lw:1.5});ctx.imageSmoothingEnabled=false;ctx.drawImage(pvPic(o),x+2,Y+2,s-4,s-4);
    pvT(o.pname||label(o.char),x+s+7*q,Y+11*q,13*q,o.ai?'#d8ecb4':'#a8e4ff',{m:140*q});pvBar(x+s+7*q,Y+16.5*q,118*q,6*q,v,{c:v>.5?['#7fd07a','#34803c']:v>.25?['#ffb85a','#b86a18']:['#ff7a5c','#b01e14']});if(st)pvT(st,x+s+133*q,Y+23*q,12*q,sc,{w:600});Y+=32*q}
  return Y}

/* ---- Top middle: the compass, and the boss ---- */
/* is o the one the route leads to? A villain on the move is no longer where it was when the route was last drawn */
const pvLed=(o,R,n)=>!!(R&&R.to)&&(n<2||o.x===R.to.x&&o.y===R.to.y);
const PV_COMP={span:Math.PI*1.05,names:{0:'E',3:'SE',6:'S',9:'SW',12:'W',15:'NW',18:'N',21:'NE'}};
const pvDia=(X,Y,r,c)=>{ctx.save();ctx.translate(X,Y);ctx.rotate(Math.PI/4);ctx.fillStyle=PVP.k;ctx.fillRect(-r-1.5,-r-1.5,2*r+3,2*r+3);ctx.fillStyle=c;ctx.fillRect(-r,-r,2*r,2*r);ctx.fillStyle='rgba(255,255,255,.55)';ctx.fillRect(-r,-r,r,r);ctx.restore()};
function pvCompass(p,cx,y,w,q){const yaw=TP.yaw||0,h=23*q,half=PV_COMP.span/2,at=a=>{const d=wrapA(a-yaw);return{x:cx+clamp(d/half,-1,1)*(w/2-10*q),out:Math.abs(d)>half,d}},A=ctx.globalAlpha,fade=X=>clamp((w/2-Math.abs(X-cx))/(w*.12),0,1),bear=o=>Math.atan2(o.y-p.y,o.x-p.x),yb=y+h+q;
  {const g=ctx.createLinearGradient(cx-w/2,0,cx+w/2,0);g.addColorStop(0,'rgba(14,9,5,0)');g.addColorStop(.18,'rgba(14,9,5,.68)');g.addColorStop(.82,'rgba(14,9,5,.68)');g.addColorStop(1,'rgba(14,9,5,0)');ctx.fillStyle=g;ctx.fillRect(cx-w/2,y,w,h);const l=ctx.createLinearGradient(cx-w/2,0,cx+w/2,0);l.addColorStop(0,'rgba(216,174,106,0)');l.addColorStop(.5,'rgba(216,174,106,.8)');l.addColorStop(1,'rgba(216,174,106,0)');ctx.fillStyle=l;ctx.fillRect(cx-w/2,y,w,1);ctx.fillRect(cx-w/2,y+h-1,w,1)}
  // up on the map is north
  for(let i=0;i<24;i++){const P=at(i*TAU/24),n=PV_COMP.names[i];if(P.out)continue;ctx.globalAlpha=A*fade(P.x);if(n)pvT(n,P.x,y+16*q,(n[1]?11:14)*q,n==='N'?'#ffb08a':n[1]?'#c9b48a':'#fff3d2',{a:'center',f:'"Cinzel",serif',s:2});else{ctx.fillStyle='rgba(233,213,170,.55)';ctx.fillRect(P.x-.5,y+h*.36,1,h*.3)}}
  for(const e of G.enemies){if(e.dead||e.kind==='boss'||!(e.vill||e.elite||e.shade)||concealed(e,p)||dist(e,p)>900)continue;const P=at(bear(e));if(P.out)continue;ctx.globalAlpha=A*fade(P.x);ctx.fillStyle=PVP.k;ctx.fillRect(P.x-2.5*q,yb-5*q,5*q,8*q);ctx.fillStyle='#ff6a4a';ctx.fillRect(P.x-1.5*q,yb-4*q,3*q,6*q)}
  const pic=(i,o,s)=>{const P=at(bear(o));if(P.out)return;ctx.globalAlpha=A*fade(P.x);pvPut(pvIcon(i),P.x,yb,s*q)};if(!p.nearSafe&&G.safe)pic('house',G.safe,13);if(G.gate&&G.gate.open&&!G.boss)pic('skull',G.gate,13);if(G.boss&&!G.boss.dead)pic('skull',G.boss,15);
  for(const o of G.players){if(o===p||o.respawnT>0)continue;const P=at(bear(o));if(P.out)continue;ctx.globalAlpha=A*fade(P.x);pvDia(P.x,yb,2.8*q,o.deadT>0?'#ff9a70':'#6fd8ff')}
  ctx.globalAlpha=A;
  // the goal: a gold diamond with the way there in metres; behind you, an arrow at the end you should turn to
  const T0=guideOn()?guideTargets():[],R=T0.length?guideRoute():null;for(const o of T0.slice(0,6)){const on=pvLed(o,R,T0.length),P=at(bear(o)),c=o.gate?'#ff9a80':'#ffd45a';if(!P.out){pvDia(P.x,yb,(on?4.6:3)*q,c);if(on)pvT(metres(R.len),P.x,yb+18*q,13*q,c,{a:'center'});continue}if(!on)continue;
    const s=P.d>0?1:-1,X=cx+s*(w/2-6*q),Y=y+h/2,tri=(a,b,f)=>{ctx.fillStyle=f;ctx.beginPath();ctx.moveTo(X+s*a*q,Y);ctx.lineTo(X-s*q,Y-b*q);ctx.lineTo(X-s*q,Y+b*q);ctx.closePath();ctx.fill()};tri(12,9,PVP.k);tri(9,6,c);pvT(metres(R.len),X-s*2*q,Y+25*q,13*q,c,{a:'center'})}
  ctx.fillStyle=PVP.k;ctx.beginPath();ctx.moveTo(cx,y+8*q);ctx.lineTo(cx-6*q,y-2*q);ctx.lineTo(cx+6*q,y-2*q);ctx.closePath();ctx.fill();ctx.fillStyle='#fff3d2';ctx.beginPath();ctx.moveTo(cx,y+5.5*q);ctx.lineTo(cx-4*q,y-1*q);ctx.lineTo(cx+4*q,y-1*q);ctx.closePath();ctx.fill()}
function pvBoss(e,cx,y,q){const w=Math.min(W*.4,430*q),x=cx-w/2,v=clamp((e.fleshTotal==null?e.hp:e.fleshTotal)/e.maxHp,0,1);if(!(e.pvG>=v))e.pvG=v;e.pvG+=(v-e.pvG)*.04;pvT(e.name,cx,y,18*q,'#fff3d2',{a:'center',f:'"Cinzel",serif',w:900,s:4,m:w});
  pvBar(x,y+7*q,w,14*q,v,{g:e.pvG,c:['#f0604a','#8c1c16'],seg:10});pvBar(x+w*.08,y+25*q,w*.84,4.5*q,(e.guard||0)/(e.guardMax||100),{c:(e.staggerT||0)>0?['#ffe9a0','#e0a830']:['#a8d4ff','#3f7cc0']});const t=bossState(e);if(t)pvT(t[0],cx,y+44*q,13*q,t[1],{a:'center'})}

/* ---- What you can do right here, lowest first. With a free mouse the page's own buttons say hop in and the story's line ---- */
function pvHere(p,bare){const L=[];if(p.deadT>0)return L;if(p.nearSafe&&!G.boss&&!onTower())L.push(['R','Shop, training and travel']);
  if(bare){const d=climbDir(p);if(d&&(p.cl||!climbWhy(p)))L.push(['E',p.cl?d>0?'Climb back up':'Climb back down':d>0?'Climb the watchtower':'Climb down'])}

  if(G.story){const n=bare&&storyNear();if(n)L.push(['F',n.label])}else{const g=nearGiver();if(gunNear(p))L.push(['E','Take the big gun']);else if(g){const s=(G.side||[]).find(v=>v.id===g.q);L.push(['E','Talk to '+((sideDef(g.q)||{}).giver||'them')+(s&&s.st===0?' about a quest':'')])}else if(nearTalker())L.push(['E','Talk'])}
  if(p.rideWith)L.push(['Space','Hop out']);else if(bare)if(riding(p)){if(seatedWith(p))L.push(['H','Drop them off']);else if(pickUpTarget(p))L.push(['H','Pick up'])}else if(canHopIn(p))L.push(['H','Hop in']);
  if(nearDowned())L.push(['F','Hold to revive']);return L}
function pvPrompts(p,cx,y,q,bare,room,up){const L=pvHere(p,bare);ctx.font='700 '+14.5*q+'px "Alegreya",serif';if(L.some(([k,t])=>ctx.measureText(t).width+pvKeyW(k,1.25*q)+25*q>room))y=up;// no room between the life panel and the slots: above them
  for(const [k,t] of L){ctx.font='700 '+14.5*q+'px "Alegreya",serif';const tw=ctx.measureText(t).width,kw=pvKeyW(k,1.25*q),w=tw+kw+25*q,h=27*q;pvBox(cx-w/2,y-h,w,h);pvKey(k,cx-w/2+8*q,y-h+5*q,1.25*q);pvT(t,cx-w/2+16*q+kw,y-h+18.5*q,14.5*q,'#fff3d2');y-=h+7*q}}
/* the goal in the world: a small diamond over it with the metres, quiet near the crosshair and gone in the scope; out of view, the compass shows the way */
function pvMark(q){if(!guideOn()||TP.zm>.5)return;const T0=guideTargets(),R=T0.length?guideRoute():null,A=ctx.globalAlpha;for(const o of T0.slice(0,6)){const P=vxScreen(o.x,o.y,o.hunt?58:74);if(P.w!==undefined&&P.w<CAM_NEAR_TP)continue;const x=P.x/hudK,y0=P.y/hudK;if(!(x>30&&x<W-30&&y0>-60&&y0<H-110))continue;
    const on=pvLed(o,R,T0.length),far=on?R.len:Math.hypot(o.x-G.p.x,o.y-G.p.y);if(far<GUIDE.near)continue;const y=Math.max(84*q,y0-14*q),near=clamp(Math.hypot(x-W/2-TP.ax/hudK,y-H/2-TP.ay/hudK)/(80*q),.25,1),c=o.gate?'#ff9a80':'#ffd45a',b=reduced?0:Math.sin(G.t*4)*2*q;
    ctx.globalAlpha=A*near*(on?1:.7);pvDia(x,y+b,(on?5:3.6)*q,c);pvT(metres(far),x,y+b-12*q,13*q,c,{a:'center'});ctx.globalAlpha=A}}
/* the map's window: eight-sided, in the same dark glass */
function pvOct(x,y,w,h,c){ctx.beginPath();ctx.moveTo(x+c,y);ctx.lineTo(x+w-c,y);ctx.lineTo(x+w,y+c);ctx.lineTo(x+w,y+h-c);ctx.lineTo(x+w-c,y+h);ctx.lineTo(x+c,y+h);ctx.lineTo(x,y+h-c);ctx.lineTo(x,y+c);ctx.closePath()}
function pvMap(right,y,q,n){const s=138*q,x=right-s,c=s*.29,wl=wxLabel(),yaw=TP.yaw||0,cx=x+s/2,cy=y+s/2;pvOct(x-5,y-5,s+10,s+10,c+2);ctx.fillStyle='rgba(8,5,3,.72)';ctx.fill();
  drawMiniMap(x,y,s,s,36,{small:true,oct:c});pvOct(x-2,y-2,s+4,s+4,c+1);ctx.strokeStyle='#1a0f06';ctx.lineWidth=5;ctx.stroke();ctx.strokeStyle='#d8ae6a';ctx.lineWidth=2;ctx.stroke();pvOct(x+1.5,y+1.5,s-3,s-3,c);ctx.strokeStyle='rgba(255,236,196,.28)';ctx.lineWidth=1;ctx.stroke();
  // north on the rim
  {const a=-Math.PI/2-yaw-Math.PI/2,X=cx+Math.cos(a)*s*.5,Y=cy+Math.sin(a)*s*.5,r=8*q;ctx.fillStyle=PVP.k;ctx.beginPath();ctx.arc(X,Y,r+1.5,0,TAU);ctx.fill();ctx.fillStyle='#e8b04a';ctx.beginPath();ctx.arc(X,Y,r,0,TAU);ctx.fill();pvT('N',X,Y+3.8*q,11*q,'#2a1608',{a:'center',f:'"Cinzel",serif',w:900,s:0})}
  pvShade(cx-s*.62,cx+s*.62,y+s+9*q,18*q,.55,true);pvT(wl.icon+' '+clock(G.hour)+' · '+wl.name,cx,y+s+22*q,13.5*q,n>.5?'#c8d4ff':'#ffe2a0',{a:'center',m:s+20})}

/* ---- All of it ---- */
const PV_OFF={cv:null},PV_DOM={bare:null,rest:null};
/* the mouse is the game's: only what helps you play stays on the picture */
const povBare=()=>tpWant()&&tpLocked()&&G.mode==='play';
/* page elements in third person (page.html): bare while the game has the mouse, resting while the idle acts play */
function povDom(){const L=$('screen').classList,bare=povBare(),rest=tpWant()&&G.mode==='play'&&POV_IDLE.of>.2;if(bare!==PV_DOM.bare)L.toggle('bare',PV_DOM.bare=bare);if(rest!==PV_DOM.rest)L.toggle('resting',PV_DOM.rest=rest)}
/* it fades while the camera comes in or goes out, for the idle acts, and to a hint of itself through the sights */
function hudPov(){const A=clamp((TP.k-.5)*2,0,1)*(1-povSoft(clamp(POV_IDLE.of*2.2,0,1)))*(1-.6*clamp(TP.zm-1,0,1));if(A>.98)return hudPovAll();
  // it is drawn on a sheet of its own first then, so it fades as one
  const c=PV_OFF.cv||(PV_OFF.cv=document.createElement('canvas')),k=ctx;if(c.width!==canvas.width||c.height!==canvas.height){c.width=canvas.width;c.height=canvas.height}const g=c.getContext('2d');g.setTransform(1,0,0,1,0,0);g.globalAlpha=1;g.globalCompositeOperation='source-over';g.clearRect(0,0,c.width,c.height);ctx=g;try{hudPovAll()}finally{ctx=k}
  if(A>.01){ctx.save();ctx.setTransform(1,0,0,1,0,0);ctx.globalAlpha=A;ctx.globalCompositeOperation='source-over';ctx.drawImage(c,0,0);ctx.restore()}}
/* online: the room, its hope and difficulty in two lines, and who you are helping up; returns where it ends. What it says is netHud's (net.js) */
function pvRoom(p,x,y,q){const chg=net.scaleNotice>performance.now(),hope=G.hope??0,sel=G.players.find(o=>o.id===p.reviveTarget&&o.deadT>0),down=G.players.some(o=>o!==p&&o.deadT>0),Y=y+3*q;pvShade(x,x+290*q,Y,(sel||down?53:37)*q,.55);
  pvT('Room '+net.code,x+7*q,Y+15*q,14*q,'#ffe48a',{f:'"Cinzel",serif'});ctx.font='700 '+14*q+'px "Cinzel",serif';pvT('Hope '+hope+' / '+(G.hopeMax??0),x+19*q+ctx.measureText('Room '+net.code).width,Y+15*q,13*q,hope>1?'#e6d9b8':'#ff9a86');
  pvT((chg?'Difficulty changed ×':'Difficulty ×')+partyScale().difficulty+' · Spent '+(G.hopeSpent||0)+' · Retry: '+(G.gate&&G.gate.open?'boss gate':'checkpoint'),x+7*q,Y+30*q,12.5*q,chg?'#8fe6ff':'#cdbf9c',{w:600,m:278*q});
  if(sel)pvT('Reviving '+(sel.pname||label(sel.char))+' · '+Math.round(p.reviveProgress*100)+'%',x+7*q,Y+46*q,13*q,'#8fe6ff');else if(down)pvT('Hold F near an ally to revive',x+7*q,Y+46*q,13*q,'#d8e9ff');return Y+(sel||down?56:40)*q}
/* what stops you from playing on, in the middle of the view */
function pvStop(p,cx,q){const say=(a,b,c)=>{const y=H*.36;pvShade(cx-260*q,cx+260*q,y-34*q,72*q,.7,true);pvT(a,cx,y,30*q,c,{a:'center',f:'"Cinzel",serif',s:5});pvT(b,cx,y+25*q,15*q,'#f2ecd8',{a:'center'})};
  if(G.mp&&net.down)say('Reconnecting','Trying to get back to room '+net.code,'#ffcf65');else if(G.mp&&p.respawnT>0)say('You bled out','Waking at the safehouse in '+Math.ceil(p.respawnT),'#ff8f80');
  else if(G.mp&&p.deadT>0)say('You are down',G.players.some(o=>o.reviveTarget===p.id&&o.reviveProgress>0)?downText(p):p.windDown?'Second Wind in '+Math.ceil(p.deadT):'Crawl to an ally · Bleeding out in '+Math.ceil(p.deadT),'#ff8f80');else if(!G.mp&&p.deadT>0)say('You are down','Second Wind in '+Math.ceil(p.deadT),'#ffcf65')}
/* the party panel, the quest list and the chat (page elements), below y: all of them with a free mouse, without one only the chat's lines */
function pvPanels(p,y,bare,q){const x=12,w=290;if(bare){const a=$('party');if(a&&!a.hidden)a.hidden=true;if(qlist&&!qlist.hidden)qlist.hidden=true;PARTY_H=QLIST_H=0}else drawPartyPanel(x,y,w,22,hudK);
  let Y=y+PARTY_H;if(G.mp)Y=pvRoom(p,x,Y,q);if(!bare)drawQuestList(x,Y,w,hudK);drawChat(x,Y+QLIST_H,w,hudK)}
function hudPovAll(){const p=G.p,q=clamp(W/1040,.74,1),bare=povBare(),cx=W/2,n=nightness(G.hour);ctx.setTransform(dpr*hudK,0,0,dpr*hudK,0,0);ctx.globalAlpha=1;ctx.globalCompositeOperation='source-over';ctx.imageSmoothingEnabled=false;
  pvMark(q);pvPanels(p,pvGoal(p,12,11,q,bare?G.players.filter(o=>o!==p):[]),bare,q);
  // a narrow window has no room for the slots beside the life panel, so they stand above it
  const sw=(64+54*(4+(abilityOf(p)?1:0)+(TEAM_ABILITY[archKey(p.char)]?1:0)))*q,tight=W<sw+366*q;
  pvVitals(p,16*q,H-84*q,q,tight?W-sw-24*q:0);pvSkills(p,W-14*q,H-(tight?92:6)*q,q);pvMap(W-18,17,q,n);
  const cw=Math.min(430*q,W-2*320*q);if(cw>170*q)pvCompass(p,cx,10,cw,q);if(G.boss&&!G.boss.dead)pvBoss(G.boss,cx,70*q,q);pvPrompts(p,cx,H-14*q,q,bare,tight?0:2*Math.min(cx-336*q,W-24*q-sw-cx),H-(tight?232:146)*q);
  {const y=H*.4,x=bare?W-18:W-COMBO_X(false);ctx.save();ctx.translate(x,y);ctx.scale(.82,.82);ctx.translate(-x,-y);hudCombo(false,x);ctx.restore()}
  pvStop(p,cx,q);
  if(G.banner)drawBanner(G.banner,cx,H*.215,true);drawDanger();ctx.save();ctx.translate(0,G.boss?62*q:0);drawCamNote();ctx.restore()}
