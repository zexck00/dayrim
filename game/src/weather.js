/* Weather on screen and the sound behind it. The rules (what the weather is, when it changes) are in game.js: G.wx is
   {k, lv}, the same for everyone online. Here: the eased strengths every view uses, one layer of effects drawn over the
   world in all three graphics modes, the little label beside the clock, and the layers of background sound.
   Drawing and sound only. Nothing here changes the game. */
const WXN={sun:['Sunny','☀'],breeze:['Breezy','≋'],rain:['Rain','☂'],snow:['Snow','❄'],storm:['Storm','⚡']},WXR=['','Light rain','Steady rain','Heavy rain'];
function wxLabel(){const w=G.wx||{k:'sun',lv:1},n=WXN[w.k]||WXN.sun,night=wxNight(G.hour);return{icon:w.k==='sun'&&night?'☾':n[1],name:w.k==='rain'?WXR[w.lv]||WXR[2]:w.k==='sun'&&night?'Clear night':n[0]}}
/* Eased strengths, 0 to 1. A change of weather takes a few seconds to arrive; snow and wet ground take longer to go. */
const WV={snow:0,wet:0,rain:0,wind:.3,gloom:0,sun:0,breeze:0,storm:0,flake:0,night:0,flash:0,bolt:null,next:6,at:0,w:null,dir:1,drift:0};
/* The wind blows one way for everything (2026-12-08): rain, snow, the breeze's lines and leaves, and the plants in the 3D
   views. dir 1 blows toward the left of the screen, -1 toward the right; it is picked from the stage and the weather (the
   same for every player) and turns over 2 s when the weather changes. drift is how far the wind has carried things. */
const wxDirOf=w=>(((G&&G.stage)||1)*7+w.k.length*3+(w.lv||1))%2?1:-1;
const WXT={sun:{wind:.3,sun:1},breeze:{wind:1,breeze:1,sun:.45,gloom:.04},rain:{rain:1,wet:1,gloom:1,wind:.45},snow:{snow:1,flake:1,gloom:.35,wind:.35},storm:{rain:1,wet:1,gloom:1.5,wind:1.25,storm:1,breeze:.4}};
/* The hour that is drawn (Z-354, owner 2027-01-01): it is the game's own hour, but when that jumps (four hours' sleep) the sun, the sky, the light and the fog glide after it, the short
   way round the clock, in about five seconds. Only what is drawn asks it; the rules go on with G.hour. On a new stage it is there at once. soft: how gently it ends; most: hours a second, more only when it has farther to go than four hours */
const SKYH={w:null,off:0,v:1,was:0,at:0,soft:.5,most:1,jump:.25};
function skyHour(){const g=G,h=g.hour,now=performance.now()/1000;if(SKYH.w!==g.w){SKYH.w=g.w;SKYH.off=0;SKYH.was=h;SKYH.at=now;return h}
  const dt=Math.min(.1,now-SKYH.at);SKYH.at=now;const d=((h-SKYH.was+12)%24+24)%24-12;SKYH.was=h;if(Math.abs(d)>SKYH.jump){SKYH.off=((SKYH.off-d+12)%24+24)%24-12;SKYH.v=Math.max(SKYH.most,Math.abs(SKYH.off)/4.5)}
  if(SKYH.off){const step=-SKYH.off*(1-Math.exp(-dt/SKYH.soft));SKYH.off+=clamp(step,-SKYH.v*dt,SKYH.v*dt);if(Math.abs(SKYH.off)<.01)SKYH.off=0}
  return SKYH.off?((h+SKYH.off)%24+24)%24:h}
/* numbers that used to change from one picture to the next (the colour of the sun's light, the sheet of night) follow softly while the hour glides */
const SKYE=new Map();let skyEw=null;
function skyEase(k,v){if(skyEw!==G.w){skyEw=G.w;SKYE.clear()}const now=performance.now()/1000,o=SKYE.get(k);if(!o||!SKYH.off&&!o.on){SKYE.set(k,{v:v.slice(),at:now,on:0});return v}
  const q=1-Math.exp(-Math.min(.1,now-o.at)*2.2);o.at=now;let far=0;o.v=o.v.map((a,i)=>{const b=a+(v[i]-a)*q;far=Math.max(far,Math.abs(v[i]-b)/(Math.abs(v[i])+.05));return b});o.on=SKYH.off||far>.01?1:0;if(!o.on)o.v=v.slice();return o.v.slice()}
const skyHex=(k,h)=>{const v=skyEase(k,[1,3,5].map(i=>parseInt(h.substr(i,2),16)));return'#'+v.map(x=>Math.round(clamp(x,0,255)).toString(16).padStart(2,'0')).join('')};
const skyTint=t=>{const[r,g,b,a]=skyEase('tint',[...t.c.map(v=>v*t.a),t.a]);return a>1e-4?{c:[r/a,g/a,b/a].map(Math.round),a}:t};
function wxView(){const now=performance.now(),first=WV.w!==G.w;let dt=Math.min(.25,(now-WV.at)/1000);WV.at=now;const w=G.wx||{k:'sun',lv:1},T0=WXT[w.k]||WXT.sun,lv=w.k==='rain'?[0,.34,.66,1][w.lv]||.66:1;
  const want={snow:0,wet:0,rain:0,wind:.3,gloom:0,sun:0,breeze:0,storm:0,flake:0,...T0};want.rain*=lv;want.wet*=.45+.55*lv;if(w.k==='rain'){want.gloom*=.35+.65*lv;want.wind+=.25*lv}want.night=nightness(skyHour());
  // arriving on a stage shows its weather at once
  if(first){Object.assign(WV,want);WV.w=G.w;WV.flash=0;WV.bolt=null;WV.next=5+Math.random()*6;WV.dir=wxDirOf(w);return WV}
  WV.dir+=(wxDirOf(w)-WV.dir)*(1-Math.exp(-dt*1.6));WV.drift+=dt*WV.dir;
  for(const k in want){const sp=k==='snow'?(want[k]>WV[k]?.16:.07):k==='wet'?(want[k]>WV[k]?.3:.06):k==='night'?2:.55;WV[k]+=(want[k]-WV[k])*(1-Math.exp(-dt*sp*1.6))}
  // lightning: a double flicker, and thunder after it, sooner when the strike is near
  WV.flash=Math.max(0,WV.flash-dt*(WV.flash>.5?2.6:1.5));if(WV.bolt&&(WV.bolt.t-=dt)<=0)WV.bolt=null;
  if(WV.storm>.5&&G.mode==='play'){WV.next-=dt;if(WV.next<=0){WV.next=7+Math.random()*11;const near=Math.random();WV.flash=.55+.45*near;WV.again=.16;WV.bolt=reduced?null:wxBolt(near);setTimeout(()=>wxThunder(.45+.55*near),250+(1-near)*1900)}else if(WV.again>0&&(WV.again-=dt)<=0&&!reduced)WV.flash=Math.max(WV.flash,.7)}
  return WV}
function wxBolt(near){const x=W*(.12+.76*Math.random()),h=H*(.22+.34*near),pts=[[x,-10]];let cx=x;const n=9;for(let i=1;i<=n;i++){cx+=(Math.random()-.5)*46;pts.push([cx,h*i/n])}const side=[];const k=3+Math.floor(Math.random()*3);let[a,b]=pts[k];side.push([a,b]);for(let i=0;i<4;i++){a+=(x%2?1:-1)*(10+Math.random()*22);b+=h/n*.8;side.push([a,b])}return{pts,side,t:.28,m:.28}}

/* ---- effects over the world ---- */
/* Where the ground point (0,0) is on screen: particles drift with the ground when the camera moves, in every view */
function wxOrigin(){if(w3On()&&vxOn()){const P=vxScreen(0,0,0);return[P.x,P.y]}const c=w3On()&&W3.f?{x:W3.f.cx,y:W3.f.cy}:G.cam;return[W/2-c.x*zoom,H/2-c.y*zoom]}
const wxH=(i,k)=>{const s=Math.sin(i*127.1+k*311.7)*43758.5453;return s-Math.floor(s)},wxMod=(a,n)=>((a%n)+n)%n;
let wxFlake=null,wxBlob=null;
function wxSprites(){const mk=(n,f)=>{const c=document.createElement('canvas');c.width=c.height=n;f(c.getContext('2d'),n);return c};
  wxFlake=mk(32,(g,n)=>{const r=g.createRadialGradient(n/2,n/2,0,n/2,n/2,n/2);r.addColorStop(0,'rgba(255,255,255,1)');r.addColorStop(.35,'rgba(255,255,255,.85)');r.addColorStop(1,'rgba(240,248,255,0)');g.fillStyle=r;g.fillRect(0,0,n,n)});
  // a shaft of light: soft at both sides and fading to nothing at its foot
  wxRay=mk(64,(g,n)=>{for(let y=0;y<n;y++)for(let x=0;x<n;x++){const u=Math.sin((x+.5)/n*Math.PI),k=y/n;g.fillStyle='rgba(255,226,150,'+(u*u*(1-k)*(1-k)).toFixed(3)+')';g.fillRect(x,y,1,1)}});
  wxMoon=mk(64,(g,n)=>{g.drawImage(wxRay,0,0);g.globalCompositeOperation='source-in';g.fillStyle='#9cc0ff';g.fillRect(0,0,n,n)});
  // a cloud's shadow on the ground, and (tinted) mist: a few soft circles in one picture
  wxBlob=mk(256,(g,n)=>{for(let i=0;i<13;i++){const x=n*(.28+.44*wxH(i,1)),y=n*(.36+.28*wxH(i,2)),R=n*(.12+.15*wxH(i,3)),r=g.createRadialGradient(x,y,0,x,y,R);r.addColorStop(0,'rgba(255,255,255,.34)');r.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=r;g.fillRect(0,0,n,n)}})}
let wxRay=null,wxMoon=null;let wxTintCv={};function wxTinted(c){let cv=wxTintCv[c];if(cv)return cv;cv=document.createElement('canvas');cv.width=cv.height=256;const g=cv.getContext('2d');g.drawImage(wxBlob,0,0);g.globalCompositeOperation='source-in';g.fillStyle=c;g.fillRect(0,0,256,256);return wxTintCv[c]=cv}
/* What is in the air of the 3D world itself (three/vfx.js): rain, snow, fireflies, leaves and the lines of the wind. Relax mode had it from
   2026-12-20, every 3D view since 2026-12-22 (owner: "belong to the game world, not stuck to the screen"); the screen layer below draws
   them in the flat Classic view only. dry: the roofs nothing falls through (z: how high they reach): the castle and the waterfall's cave */
function wxAir(){const v=WV,dry=[],F=G.w&&G.w.fall,C=F&&F.cave;if(G.safe&&!G.relax){const e=8;dry.push({x0:G.safe.x-HAVEN.w/2-e,x1:G.safe.x+HAVEN.w/2+e,y0:G.safe.y-HAVEN.d/2-e,y1:G.safe.y+HAVEN.d/2+e,z:1e4})}
  for(const w of towers())dry.push({x0:w.x-46,x1:w.x+46,y0:w.y-46,y1:w.y+46,z:WATCH.h-4});
  {const b=bunkHere();if(b)dry.push({x0:b.x-BUNK.w/2-8,x1:b.x+BUNK.w/2+8,y0:b.y-BUNK.d/2-8,y1:b.y+BUNK.d/2+8,z:BUNK.h+50})}
  if(C)dry.push({x0:(C.x-C.a-1)*T,x1:(C.x+C.a+2)*T,y0:(C.y-C.b-1)*T,y1:(F.face+.6)*T,z:FX3&&FX3.mod&&FX3.mod.FALLS?FX3.mod.FALLS.mouth+20:110});
  // seen from above, what falls between the camera and an open hall would look as if it fell inside: none at all while you are under the roof
  if(wxRoofed()&&!tpWant())dry.push({x0:-1e9,x1:1e9,y0:-1e9,y1:1e9,z:1e9});
  return{rain:v.rain,snow:v.flake,fire:clamp(v.night*(1-v.rain)*(1-v.flake)*(1-.5*v.breeze)*1.3,0,1),breeze:v.breeze,wind:v.wind,dir:v.dir,leaf:G.w&&G.w.biome&&G.w.biome.leaf,dry}}
/* under a roof: the hall or the cave. Eased, for the sound: the weather is heard from outside, muffled (WX_IN) */
const wxRoofed=()=>!!G&&!!G.p&&(!G.relax&&!(G.p.fz>0)&&(havenInside(G.p)||bunkIn(G.p))||inCave(G.p)||(!(G.p.fz>WATCH.h-30)&&!!inTower(G.p)));
const WX_IN={amb:.34,top:900,open:20000,thunder:.45};
function drawWeather(){
  if(!wxFlake)wxSprites();const v=WV,t=performance.now()/1000,n=v.night,day=1-n,[ox,oy]=wxOrigin(),q=(touchMode?.55:1)*(W*H>1.6e6?1.25:1),c=ctx;
  c.save();c.setTransform(dpr,0,0,dpr,0,0);c.globalAlpha=1;c.imageSmoothingEnabled=true;
  // the colour of the light: grey-blue under rain, cold under snow, warm in sun, green-blue at night (none of it under a roof)
  const wash=(r,g,b,a)=>{if(a>.004){c.fillStyle='rgba('+r+','+g+','+b+','+a.toFixed(3)+')';c.fillRect(0,0,W,H)}};
  const ro=wxRoofed()?.15:1;wash(44,58,82,ro*v.gloom*(.17+.05*n)*(w3On()&&!(W3.f&&W3.f.iso)?.35:1)/* Pixel 3D stays clear in a storm too (Z-276) */);wash(206,222,246,ro*v.flake*.1*day);wash(255,196,96,ro*v.sun*.065*day*(1-v.gloom));
  // inside the hall or the cave the weather stays outside (Phase 21; in every view since 2026-12-22); only the lightning's flash comes in
  if(wxRoofed()){if(v.flash>.01)wash(214,226,255,(reduced?.05:.12)*v.flash);c.restore();return}
  const air=w3On(),tp3=air&&tpWant();// the 3D world has its own rain, snow, fireflies and wind (wxAir)
  // clouds pass over the ground by day: light ones in sun, many in a breeze
  // (none of these in third person: they hang on the screen, and there the view turns)
  if(!tp3){const a=day*(1-v.rain)*(1-v.flake)*(.07*v.sun+.1*v.breeze);if(a>.01){const im=wxTinted('#101a30'),S=Math.max(W,H)*.75,bw=W+S*2,bh=H+S*2;c.globalAlpha=Math.min(.2,a);for(let i=0;i<3;i++){const x=wxMod(wxH(i,5)*bw+ox+t*(14+40*v.breeze),bw)-S,y=wxMod(wxH(i,6)*bh+oy+t*(5+9*v.breeze),bh)-S;c.drawImage(im,x-S*.2,y-S*.2,S*1.4,S)}c.globalAlpha=1}}
  // sunshine: wide soft shafts from the top right, and lit dust
  if(v.sun>.05&&day>.1&&!tp3){const a=v.sun*day*(reduced?.06:.075+.02*Math.sin(t*.5));c.globalCompositeOperation='lighter';for(let i=0;i<5;i++){const x=W*(.3+i*.2)+Math.sin(t*.13+i*1.7)*26,w=90+130*wxH(i,9);c.save();c.globalAlpha=a*(2+.8*Math.sin(t*.4+i*2));c.translate(x,-30);c.rotate(.5);c.drawImage(wxRay,-w/2,0,w,H*(.8+.3*wxH(i,10)));c.restore()}
    if(!air)for(let i=0;i<26*q;i++){const x=wxMod(wxH(i,11)*W+ox*.9+Math.sin(t*.3+i)*24+t*5,W),y=wxMod(wxH(i,12)*H+oy*.9+Math.cos(t*.23+i*2)*18-t*3,H),s=3+4*wxH(i,13);c.globalAlpha=v.sun*day*(.16+.2*Math.max(0,Math.sin(t*.8+i*3)));c.drawImage(wxTintF('#ffe9a8'),x,y,s,s)}c.globalAlpha=1;c.globalCompositeOperation='source-over'}
  // a clear night: moonlight falls in pale shafts
  if(n>.2&&v.sun>.05&&!tp3){const a=v.sun*n*.1;c.globalCompositeOperation='lighter';for(let i=0;i<4;i++){const x=W*(.34+i*.22)+Math.sin(t*.1+i)*18,w=150+120*wxH(i,18);c.save();c.globalAlpha=a*(1.5+.5*Math.sin(t*.3+i*2));c.translate(x,-30);c.rotate(.42);c.drawImage(wxMoon,-w/2,0,w,H*1.05);c.restore()}c.globalAlpha=1;c.globalCompositeOperation='source-over'}
  // night: low mist, and fireflies when it is dry
  if(n>.15&&!tp3){const m=wxTinted('#8ea6d8'),S=Math.max(W,H)*.6,bw=W+S,bh=H+S;c.globalAlpha=n*(.05+.07*v.rain+.03*v.flake);for(let i=0;i<4;i++){const x=wxMod(wxH(i,15)*bw+ox+t*(6+i*2),bw)-S,y=wxMod(wxH(i,16)*bh+oy+Math.sin(t*.1+i)*20,bh)-S*.7;c.drawImage(m,x,y,S*1.3,S*.8)}
    const f=n*(1-v.rain)*(1-v.flake)*(1-.5*v.breeze);if(f>.05&&!air){c.globalCompositeOperation='lighter';for(let i=0;i<12*q;i++){const x=wxMod(wxH(i,21)*W+ox+Math.sin(t*.5+i*1.3)*30,W),y=wxMod(wxH(i,22)*H+oy+Math.cos(t*.4+i*2.1)*22,H),b=Math.max(0,Math.sin(t*1.6+i*2.4));if(b<.05)continue;const s=14*b+5;c.globalAlpha=f*b;c.drawImage(wxTintF('#d8f08a'),x-s/2,y-s/2,s,s)}c.globalCompositeOperation='source-over'}c.globalAlpha=1}
  if(v.breeze>.05&&!air)wxBreeze(c,t,ox,oy,q);
  if(v.rain>.03&&!air)wxRain(c,t,ox,oy,q);
  if(v.flake>.03&&!air)wxSnow(c,t,ox,oy,q);
  if(v.bolt){const b=v.bolt,a=Math.min(1,b.t/b.m*1.6);c.lineJoin='round';c.lineCap='round';const go=(p,w,s)=>{c.strokeStyle=s;c.lineWidth=w;c.beginPath();p.forEach((z,i)=>i?c.lineTo(z[0],z[1]):c.moveTo(z[0],z[1]));c.stroke()};c.globalAlpha=a;c.globalCompositeOperation='lighter';for(const[p,k]of[[b.pts,1],[b.side,.55]]){go(p,12*k,'rgba(120,150,255,.22)');go(p,5*k,'rgba(170,195,255,.55)');go(p,2*k,'#ffffff')}c.globalAlpha=1;c.globalCompositeOperation='source-over'}
  if(v.flash>.01)wash(214,226,255,(reduced?.1:.34)*v.flash);
  c.restore()}
let wxTF={};function wxTintF(col){let cv=wxTF[col];if(cv)return cv;cv=document.createElement('canvas');cv.width=cv.height=32;const g=cv.getContext('2d');g.drawImage(wxFlake,0,0);g.globalCompositeOperation='source-in';g.fillStyle=col;g.fillRect(0,0,32,32);return wxTF[col]=cv}
/* Rain in three depths, slanting with the wind, and a splash where drops land */
function wxRain(c,t,ox,oy,q){const v=WV,r=v.rain,sl=.1+.34*Math.max(0,v.wind-.4)+.26*v.storm,N=Math.round((50+230*r+130*v.storm)*q);c.lineCap='round';
  for(let L=0;L<3;L++){const sp=[900,1180,1500][L]*(.85+.25*r),len=[13,21,32][L]*(.75+.5*r),k=[1,1.05,1.2][L],m=Math.round(N*[.46,.34,.2][L]),bw=W+260,bh=H+80;c.strokeStyle=['rgba(168,196,226,.34)','rgba(186,212,238,.44)','rgba(214,232,250,.5)'][L];c.lineWidth=[1,1.3,1.8][L];c.beginPath();
    for(let i=0;i<m;i++){const u=i+L*977,s=sp*(.85+.3*wxH(u,1)),y=wxMod(wxH(u,2)*bh+oy*k+t*s,bh)-40,x=wxMod(wxH(u,3)*bw+ox*k-WV.drift*s*sl,bw)-130;c.moveTo(x,y);c.lineTo(x+len*sl*WV.dir,y-len)}c.stroke()}
  // each splash stays on its spot of ground for its short life
  const M=Math.round((16+90*r)*q);c.strokeStyle='rgba(214,232,248,.6)';c.fillStyle='rgba(226,240,252,.75)';c.lineWidth=1.1;for(let i=0;i<M;i++){const T1=.42+.2*wxH(i,31),z=t/T1+wxH(i,32),cy=Math.floor(z),f=z-cy;let x,y,k=1;
    x=wxMod(wxH(i*13+cy*7,33)*W+ox,W);y=wxMod(wxH(i*17+cy*11,34)*H+oy,H);{const i=((y-oy)/zoom/T|0)*MW+((x-ox)/zoom/T|0);if(G.w.map[i])continue}/* on open ground only, not on walls and trees */
    c.globalAlpha=(1-f)*(.35+.4*r);c.beginPath();c.ellipse(x,y,(1.5+7*f)*k,(.8+3.4*f)*k,0,0,TAU);c.stroke();if(f<.6){const h=Math.sin(f/.6*Math.PI)*6*k;c.fillRect(x-(3+4*f)*k,y-h,1.6,1.6);c.fillRect(x+(2+4*f)*k,y-h*.8,1.6,1.6)}}c.globalAlpha=1}
/* Snow: small far flakes and big soft near ones, swaying down */
function wxSnow(c,t,ox,oy,q){const a=WV.flake,N=Math.round(230*q*a),w=20+70*Math.max(0,WV.wind-.3);for(let i=0;i<N;i++){const L=wxH(i,41),near=L>.9,k=.96+.3*L*L,s=near?9+7*wxH(i,42):2.4+4*L,bw=W+40,bh=H+40,x=wxMod(wxH(i,43)*bw+ox*k-WV.drift*w*(.5+L)+Math.sin(t*(.5+.6*wxH(i,45))+i)*(8+16*L),bw)-20,y=wxMod(wxH(i,44)*bh+oy*k+t*(30+64*L),bh)-20;c.globalAlpha=a*(near?.42:.62+.3*L);c.drawImage(wxFlake,x,y,s,s)}c.globalAlpha=1}
/* Breeze: the wind itself as thin curling lines, and the stage's own leaves carried along it */
function wxBreeze(c,t,ox,oy,q){const a=WV.breeze,bw=W+420,bh=H+60;c.lineCap='round';
  for(let i=0;i<9*q;i++){const T1=2.2+1.4*wxH(i,51),z=t/T1+wxH(i,52),cy=Math.floor(z),f=z-cy,x0=wxMod(wxH(i*7+cy,53)*bw+ox,bw)-320,y0=wxMod(wxH(i*5+cy,54)*bh+oy,bh)-30,len=150+170*wxH(i+cy,55),A=8+10*wxH(i,56),e=f*1.5,s=Math.max(0,e-.5),k=Math.min(1,e);if(k<=s)continue;const curl=wxH(i+cy,57)>.55;
    c.strokeStyle='rgba(244,250,255,'+(.34*a*Math.sin(Math.min(1,f)*Math.PI)).toFixed(3)+')';c.lineWidth=1.6;c.beginPath();const n=18;for(let j=0;j<=n;j++){const u=s+(k-s)*j/n;let x=x0-WV.dir*u*len,y=y0+Math.sin(u*5+i)*A+u*18;if(curl&&u>.72){const g=(u-.72)/.28,R=13*(1-.5*g),h=g*5.4;x=x0-WV.dir*(.72*len+Math.sin(h)*R);y=y0+Math.sin(3.6+i)*A+R*(Math.cos(h)-1)}j?c.lineTo(x,y):c.moveTo(x,y)}c.stroke()}
  const L=G.w.biome.leaf||['#7a9a4a'],N=Math.round(34*q*a);for(let i=0;i<N;i++){const sp=120+130*wxH(i,61),k=1+.12*wxH(i,62),x=wxMod(wxH(i,63)*(W+80)+ox*k-WV.drift*sp,W+80)-40,y=wxMod(wxH(i,64)*(H+80)+oy*k+t*sp*.2+Math.sin(t*1.7+i)*18,H+80)-40,r=t*(2+3*wxH(i,65))+i,s=3+3*wxH(i,66);c.save();c.translate(x,y);c.rotate(r);c.scale(1,.35+.65*Math.abs(Math.sin(r*1.3)));c.globalAlpha=.9*a;c.fillStyle=L[i%L.length];c.beginPath();c.moveTo(-s*1.5,0);c.quadraticCurveTo(0,-s,s*1.5,0);c.quadraticCurveTo(0,s,-s*1.5,0);c.fill();c.restore()}c.globalAlpha=1}
/* Classic view: snow lies on the land and rain leaves it dark with puddles (the 3D views do this in their own light) */
function wxGround(l,t,r,b){const v=WV;if(v.snow<.04&&v.wet<.04)return;const {map,ground,deco}=G.w;for(let y=Math.max(0,t);y<=Math.min(MH-1,b);y++)for(let x=Math.max(0,l);x<=Math.min(MW-1,r);x++){const i=y*MW+x,g=ground[i],px=x*T,py=y*T,d=deco[i],water=!map[i]&&g===3;if(water)continue;
    if(v.wet>.04){ctx.fillStyle='rgba(20,30,48,'+(.2*v.wet).toFixed(3)+')';ctx.fillRect(px,py,T+.5,T+.5);if(!map[i]&&g<3&&d%6===0){ctx.fillStyle='rgba(150,180,210,'+(.34*v.wet).toFixed(3)+')';ctx.beginPath();ctx.ellipse(px+20,py+22,8+d%9,4+d%4,0,0,TAU);ctx.fill()}}
    if(v.snow>.04){const a=v.snow,bare=!map[i]&&d%5===0;ctx.fillStyle='rgba(232,240,250,'+((map[i]?.42:g===1?.6:g===2||g===4?.66:.82)*a).toFixed(3)+')';ctx.fillRect(px,py,T+.5,T+.5);ctx.fillStyle='rgba(198,212,232,'+(.5*a).toFixed(3)+')';ctx.fillRect(px+d%28,py+(d*7)%34,10,2);ctx.fillRect(px+(d*3)%30,py+(d*5)%32,5,2);ctx.fillStyle='rgba(255,255,255,'+(.8*a).toFixed(3)+')';ctx.fillRect(px+(d*5)%28,py+(d*3)%32,9,4);if(bare){ctx.fillStyle=g===1?G.w.biome.d:G.w.biome.g[1];ctx.globalAlpha=.4*a;ctx.fillRect(px+d%22,py+(d*3)%30,12,4);ctx.fillRect(px+d%22+3,py+(d*3)%30+4,7,3);ctx.globalAlpha=1}}}}

/* ---- sound ----
   Every weather is a mix of loops that keep playing for as long as it lasts, so any two can be heard together: rain at
   night is the rain loop and the night loop, a storm is heavy rain and wind with thunder on top. */
/* ambA, the birds: 2.2 since 2026-12-11 (owner: "reduce the overall sounds of the birds"; 3.5 before, 4.6 before 2026-12-08).
   They no longer sing all the time: BIRDS.on seconds of song (5 min at most), then BIRDS.off seconds of quiet (20 min), and
   so on, counted from when the game first plays them. They fade in and out over a few seconds (BIRDS.fade). */
const BIRDS={on:300,off:1200,fade:4,t0:null};
function birdsSinging(){const now=performance.now()/1000;if(BIRDS.t0===null)BIRDS.t0=now;return(now-BIRDS.t0)%(BIRDS.on+BIRDS.off)<BIRDS.on}
const AMB_LEVEL={ambB:.25,ambA:2.2,wx_wind:.5,wx_night:.45,wx_rain_low:.45,wx_rain_medium:.55,wx_rain_high:.65,wx_snow:.5};
function ambWant(){const w=G.wx||{k:'sun',lv:1},n=nightness(G.hour),day=1-n,o={ambB:1,ambA:birdsSinging()&&!G.relax?day:0,wx_night:n};
  if(w.k==='breeze'){o.wx_wind=1;o.ambA*=.75;o.wx_night*=.7}
  else if(w.k==='rain'){o['wx_rain_'+(['','low','medium','high'][w.lv]||'medium')]=1;o.ambA*=[0,.5,.28,.12][w.lv]||.28;o.wx_night*=[0,.9,.75,.55][w.lv]||.75;if(w.lv===3)o.wx_wind=.35}
  else if(w.k==='snow'){o.wx_snow=1;o.wx_wind=.22;o.ambA*=.35;o.wx_night*=.5}
  else if(w.k==='storm'){o.wx_rain_high=1;o.wx_wind=.85;o.ambA=0;o.wx_night*=.35}
  return o}
/* One source per loop, started when it is first wanted and stopped once it has faded out */
let ambGain=null,ambGains={},ambOff=0;const ambLive=k=>!!ambGains[k];
/* Blends the last 80 ms of a loop into its first 80 ms, once per buffer, so the join cannot tick (audio compression roughens it) */
const BLENDED=new WeakMap();
function loopBlend(s,b){let q=BLENDED.get(b);if(!q){const off=loopTrim(s,b),i=Math.round(s.loopStart*b.sampleRate),j=Math.round(s.loopEnd*b.sampleRate),n=Math.min(Math.round(b.sampleRate*.08),(j-i)>>2);
    for(let c=0;c<b.numberOfChannels;c++){const d=b.getChannelData(c);for(let t=0;t<n;t++){const k=(t+1)/n*Math.PI/2;d[j-n+t]=d[j-n+t]*Math.cos(k)+d[i+t]*Math.sin(k)}}
    BLENDED.set(b,q={a:(i+n)/b.sampleRate,z:j/b.sampleRate,off})}
  s.loop=true;s.loopStart=q.a;s.loopEnd=q.z;return q.off}
/* Under the victory music the ambience comes back softly (AMB_UNDER), then rises to full when the music ends (2026-12-08) */
const AMB_UNDER=.35;
function gameAmbience(){const want=!muted&&!!ac&&!!G&&G.mode!=='title'&&!G.boss,now=ac?ac.currentTime:0,roofed=want&&wxRoofed(),lvl=(victoryOn()?AMB_UNDER:caveSrc?CAVE.under:roofed?WX_IN.amb:1)*(G&&G.relax?RELAX_SND.amb:1);
  if(!want){if(!ambGain)return;const m=ambGain,ss=Object.values(ambGains);ambGain=null;ambGains={};try{m.gain.cancelScheduledValues(now);m.gain.setValueAtTime(m.gain.value,now);m.gain.linearRampToValueAtTime(0,now+1);ss.forEach(g=>g.src.stop(now+1.05))}catch(e){}return}
  try{if(!ambGain){ambGain=ac.createGain();ambGain.gain.setValueAtTime(0,now);ambGain.gain.linearRampToValueAtTime(lvl,now+2.5);ambGain.lvl=lvl;const f=ambGain.muf=ac.createBiquadFilter();f.type='lowpass';f.Q.value=.3;f.frequency.value=ambGain.top=WX_IN.open;ambGain.connect(f).connect(bgOut())}
    else if(ambGain.lvl!==lvl){ambGain.lvl=lvl;ambGain.gain.cancelScheduledValues(now);ambGain.gain.setValueAtTime(ambGain.gain.value,now);ambGain.gain.linearRampToValueAtTime(lvl,now+(roofed?.7:1.6))}
    // under a roof the air outside is heard through the walls: quieter and dull
    {const top=roofed?WX_IN.top:WX_IN.open;if(ambGain.top!==top){ambGain.top=top;ambGain.muf.frequency.setTargetAtTime(top,now,.25)}}
    const mix=ambWant();for(const k in AMB_LEVEL){const on=(mix[k]||0)*AMB_LEVEL[k]*(k==='ambA'&&songStage()?SONG.birds:1);let g=ambGains[k];
      if(!g){if(on<.004||!(SND_BIG.has(k)?longBuf(k):SOUND_BUF[k]))continue;const s=ac.createBufferSource();g=ac.createGain();s.buffer=SOUND_BUF[k];const off=loopBlend(s,SOUND_BUF[k]);g.gain.value=0;g.src=s;g.want=-1;s.connect(g).connect(ambGain);s.start(now,off);ambGains[k]=g}
      if(on<.004){g.idle=g.idle||now;if(now-g.idle>9){try{g.src.stop()}catch(e){}g.disconnect();delete ambGains[k];continue}}else g.idle=0;
      if(Math.abs(on-g.want)>.004){g.want=on;g.gain.setTargetAtTime(on,now,k==='ambA'?BIRDS.fade/3:1.4)}}}catch(e){}}
/* The waterfall's roar (GRAPHIC_UP_PLAN Phase 8): made here from noise, nothing recorded. It grows as you come to the falling water: full
   within ROAR.near of where it lands, gone past ROAR.far. In the cave behind it, it is muffled (ROAR.cave: the filter's top) and a little
   louder. It drops with the ambience under the cave song, stops in a boss fight and with the sound off. The fall's place is from the map. */
const ROAR={vol:.5,near:110,far:1150,open:1500,cave:620,rise:.5,len:4};let roarSrc=null;
function roarBuffer(){const n=Math.round(ac.sampleRate*ROAR.len),b=ac.createBuffer(2,n,ac.sampleRate),x=Math.round(ac.sampleRate*.12);
  for(let c=0;c<2;c++){const d=b.getChannelData(c);let b0=0,b1=0,b2=0,br=0;for(let i=0;i<n;i++){const w=Math.random()*2-1;b0=.99765*b0+w*.099046;b1=.963*b1+w*.2965164;b2=.57*b2+w*1.0526913;br=(br+.02*w)/1.02;d[i]=(b0+b1+b2+w*.1848)*.16+br*2.2}
    // the end runs into the start, so the loop has no seam
    for(let i=0;i<x;i++){const k=i/x;d[n-x+i]=d[n-x+i]*(1-k)+d[i]*k}}
  return b}
function fallRoar(){const F=G&&G.w&&G.w.fall,now=ac?ac.currentTime:0,p=G&&G.p;let v=0,top=ROAR.open;
  if(ac&&!muted&&F&&p&&G.mode!=='title'&&!G.boss){const cx=(F.x+.5)*T,y=(F.face+2.2)*T,dx=Math.max(0,Math.abs(p.x-cx)-80),d=Math.hypot(dx,p.y-y),inside=inCave(p),hall=!inside&&wxRoofed();
    v=(hall?WX_IN.amb:1)*ROAR.vol*Math.pow(clamp(1-(d-ROAR.near)/(ROAR.far-ROAR.near),0,1),2)*(inside?1.15:1)*(caveSrc?CAVE.under:1)*(G.mode==='dead'?.5:1)*(G.relax?RELAX_SND.amb:1);if(inside||hall)top=ROAR.cave}
  if(!roarSrc){if(v<.004||!ac)return;try{const s=ac.createBufferSource(),f=ac.createBiquadFilter(),g=ac.createGain();s.buffer=roarBuffer();s.loop=true;f.type='lowpass';f.frequency.value=top;f.Q.value=.4;g.gain.value=0;
      s.connect(f).connect(g).connect(bgOut());s.start();roarSrc={s,f,g,want:-1,top,idle:0};(window.__soundLog=window.__soundLog||[]).push('fall_roar')}catch(e){return}}
  const o=roarSrc;try{if(Math.abs(v-o.want)>.003){o.want=v;o.g.gain.setTargetAtTime(v,now,ROAR.rise)}if(o.top!==top){o.top=top;o.f.frequency.setTargetAtTime(top,now,.35)}
    if(v<.004){o.idle=o.idle||now;if(now-o.idle>4){o.s.stop();o.g.disconnect();roarSrc=null}}else o.idle=0}catch(e){roarSrc=null}}
function wxThunder(v){if(muted||!ac||!SOUND_BUF.wx_thunder||!G||G.mode==='title'||G.boss)return;try{const s=ac.createBufferSource(),g=ac.createGain();s.buffer=SOUND_BUF.wx_thunder;s.playbackRate.value=.88+Math.random()*.24;g.gain.value=v*(wxRoofed()?WX_IN.thunder:1);s.connect(g).connect(bgOut());s.start();(window.__soundLog=window.__soundLog||[]).push('wx_thunder')}catch(e){}}
