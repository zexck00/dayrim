/* Pixel 3D: the world drawn with Three.js (game/three/, bundled as vendor/three-world.js), then reduced to
   the DAYRIM-64 palette with ordered dither and ink outlines. Visual only: rules and hit areas never read it.
   Without WebGL, or when frames run slow, the game falls back to the classic 2D drawing. */
const FX3={enabled:false,layer:null,loading:false,failed:false,mod:null};
const fx3Canvas=$('fx3'),fx3Button=$('fx3btn');
const W3={seen:new WeakSet(),d3:false,uctx:null,octx:null,base:null,baseInv:null,cards:[],w:null,props:new Map(),bossCv:new WeakMap(),baking:false,slow:0,slowT:0,
  opts:{pal:true,ink:true,dither:true}};
/* Graphics (Phase 10, 2026-12-01): one saved setting with three choices, dayrim-gfx = classic, pixel3d or voxel. Voxel draws
   heroes outside Story mode in the voxel view and everything else in Pixel 3D; the old separate voxel button (dayrim-vox)
   is gone and a saved 'on' becomes the voxel choice. */
/* Villains in voxel (VOXEL_VILLAINS_PLAN): one switch per group, all off until that group's phase is finished. In the browser console,
   DAYRIM_GFX.vxCast.villains=true turns on street villains, elites, healers and shield bearers (Phase 2), kits the three villains with
   moves of their own (Phase 4), shade your double and heroes as enemies (Phase 6), bosses (Phases 7 and 8, nothing to show yet) and me
   playing as a villain (Phase 6). */
W3.opts.vxCast={villains:false,kits:false,shade:false,bosses:false,me:false};
const vxCast=k=>!!(W3.opts.vxCast&&W3.opts.vxCast[k]);
const vxGroupOf=e=>e.kind==='boss'?'bosses':e.kind!=='rival'||e.mob?null:e.shade||isHero(e.name)?'shade':e.vill?'kits':'villains';
const GFX_MODES=['classic','pixel3d','voxel'];
const gfxMode=()=>{const g=store.get('dayrim-gfx');return GFX_MODES.includes(g)?g:'pixel3d'};
const gfxLabel=()=>FX3.failed?'Graphics: Classic 2D (3D unavailable)':!FX3.enabled?'Graphics: Classic 2D':gfxMode()==='voxel'?'Graphics: Voxel':'Graphics: Pixel 3D';
async function setGfx(m){if(!GFX_MODES.includes(m))m='pixel3d';store.set('dayrim-gfx',m);VX.want=m==='voxel';if(!VX.want&&VX.on)vxStop('');await setFx3(m!=='classic');fx3Button.textContent=gfxLabel()}
/* the Graphics button and the menu's Settings tab step through the three choices; without WebGL only Classic 2D is left */
const gfxNext=()=>setGfx(FX3.failed?'classic':GFX_MODES[(GFX_MODES.indexOf(FX3.enabled?gfxMode():'classic')+1)%3]);
async function setFx3(on){
  FX3.enabled=on;fx3Button.textContent=gfxLabel();fx3Button.setAttribute('aria-pressed',String(on));
  if(!on){fx3Canvas.hidden=true;return}if(FX3.layer||FX3.loading)return;FX3.loading=true;
  try{const mod=await import(new URL(THREE_WORLD_URL,document.baseURI).href);FX3.mod=mod;FX3.layer=mod.createWorld(fx3Canvas);FX3.layer.setVoxel(false,vxLight());FX3.failed=false;W3.w=null}
  catch(e){console.warn('Pixel 3D unavailable',e);FX3.failed=true;FX3.enabled=false;fx3Button.textContent=gfxLabel();fx3Button.setAttribute('aria-pressed','false');fx3Canvas.hidden=true}
  finally{FX3.loading=false}
}
function fx3Off(reason){if(FX3.layer)try{FX3.layer.dispose()}catch(e){}FX3.layer=null;FX3.enabled=false;FX3.failed=true;fx3Canvas.hidden=true;fx3Button.textContent=gfxLabel();fx3Button.setAttribute('aria-pressed','false');console.warn('Pixel 3D off:',reason)}
fx3Canvas.addEventListener('webglcontextlost',e=>{e.preventDefault();fx3Off('context lost')});
fx3Button.onclick=()=>gfxNext();
blitHook=w3Card;
// for checking the look in the browser console: DAYRIM_GFX.pal / .ink / .dither = false
window.DAYRIM_GFX=W3.opts;W3.opts.finalPreview=art=>{G.fx.push({k:'bossult',art,name:art,move:FINAL.names[art]||'Final assault',x:0,y:0,t:FINAL.wind+.5,m:FINAL.wind+.5});return 'ok'};Object.defineProperty(W3.opts,'state',{get:()=>({cards:W3.cards.map(c=>[c.canvas.width,Math.round(c.footY)]),slow:W3.slow,fx:FX3.layer&&FX3.layer.stats(),p:G.p&&[Math.round(G.p.x),Math.round(G.p.y)],water:(()=>{const i=G.w.ground.findIndex((g,j)=>g===3&&!G.w.map[j]);return i<0?null:[(i%MW+.5)*T,((i/MW|0)+.5)*T]})(),tree:(G.w.props.find(o=>o.t==='tree')||{}).x}),enumerable:false});
/* The world is drawn in 3D only while playing; menus keep their 2D backdrops */
const w3On=()=>!!(FX3.enabled&&FX3.layer&&G&&(G.mode==='play'||G.mode==='talk')&&G.w);

/* ---- baking the stage for the 3D world ---- */
/* the 2D ground in chunks of at most ~2600 px; the landscape takes its colours, streets and floors from it. Phones bake a bit smaller */
function w3Bake(){
  const s=(touchMode?.75:1)/PS,step=Math.max(8,Math.floor(2600/(T*s))),chunks=[];
  for(let ty0=0;ty0<MH;ty0+=step)for(let tx0=0;tx0<MW;tx0+=step){const tx1=Math.min(MW,tx0+step),ty1=Math.min(MH,ty0+step),gc=document.createElement('canvas');gc.width=Math.ceil((tx1-tx0)*T*s);gc.height=Math.ceil((ty1-ty0)*T*s);
    const g=gc.getContext('2d',{willReadFrequently:true}),keep=ctx;ctx=g;tileBake=true;g.imageSmoothingEnabled=false;g.setTransform(s,0,0,s,-tx0*T*s,-ty0*T*s);
    try{drawTiles(tx0,ty0,tx1-1,ty1-1)}finally{ctx=keep;tileBake=false}
    chunks.push({canvas:gc,tx0,ty0,tx1,ty1})}
  return chunks;
}
function w3Stage(){
  // DAYRIM_GFX.look=1..10 previews another stage's look on the current map (visual only)
  const look=W3.opts.look|0;if(W3.w===G.w&&W3.look===look)return;
  // a look preview also paints the ground in that stage's colours (restored straight after)
  const realBiome=G.w.biome;if(look)G.w.biome=BIOMES[STAGES[look-1].biome];
  let chunks;try{chunks=w3Bake()}finally{G.w.biome=realBiome}
  W3.props.clear();W3.veg=new Set(FX3.layer.vegKinds);
  // the stage picks its theme, plants, scattered extras and water; the safehouse and gate stay clear
  const avoid=[G.safe&&{x:G.safe.x,y:G.safe.y,r:150},G.gate&&{x:G.gate.x,y:G.gate.y,r:120}].filter(Boolean);
  W3.theme=FX3.layer.setStage({isle:G.w.isle,bld:G.w.bld,deckEW:deckWays(),map:G.w.map,ground:G.w.ground,MW,MH,T,chunks,edge:(look?BIOMES[STAGES[look-1].biome]:G.w.biome).w[2],stage:look||G.stage,story:!look&&!!G.story,ci:G.story?G.story.ci:0,props:G.w.props,avoid,biome:G.w.biome});
  W3.w=G.w;W3.look=look;
}

/* ---- the frame: 2D layers under and over the 3D world, plus sprite cards ---- */
function w3Begin(cam,sx,sy){
  w3Stage();
  // DAYRIM_GFX.peek={x,y} moves only the picture (for screenshots); the game camera is unchanged
  if(W3.opts.peek)cam=W3.opts.peek;
  const L=FX3.layer,iso=vxOn();if(iso)vxAutoZoom();const s=iso?vxScale():0,D=iso?2*(FX3.mod.isoSpan(W,H,s)+40):0,vw=iso?D:W/zoom,vh=iso?D:H/zoom,iw=Math.max(16,Math.round(vw/PS)),ih=Math.max(16,Math.round(vh/PS));
  const rk=iso?vxRes():1;W3.f={iw,ih,vw,vh,cx:cam.x+sx,cy:cam.y+sy,iso,s,rw:Math.round(W*rk),rh:Math.round(H*rk)};W3.heroes=[];W3.blocks=[];W3.tags=[];
  // voxel preview: everything 2D goes on the ground layer; the screen overlay stays empty (the post pass sizes it)
  for(const cv of iso?[L.underCanvas]:[L.underCanvas,L.overCanvas])if(cv.width!==iw||cv.height!==ih){cv.width=iw;cv.height=ih}
  if(iso){L.overCtx.setTransform(1,0,0,1,0,0);L.overCtx.clearRect(0,0,L.overCanvas.width,L.overCanvas.height)}
  W3.base=new DOMMatrix([iw/vw,0,0,ih/vh,iw/2-(cam.x+sx)*iw/vw,ih/2-(cam.y+sy)*ih/vh]);W3.baseInv=W3.base.inverse();
  for(const c of iso?[L.underCtx]:[L.underCtx,L.overCtx]){c.setTransform(1,0,0,1,0,0);c.clearRect(0,0,iw,ih);c.imageSmoothingEnabled=false;c.setTransform(W3.base)}
  w3Text(L.overCtx);L.overCtx.__txt.length=0;w3Text(L.underCtx);L.underCtx.__txt.length=0;W3.uctx=L.underCtx;W3.octx=iso?L.underCtx:L.overCtx;W3.cards.length=0;W3.d3=true;ctx=W3.uctx;shadowTo=W3.uctx;
}
/* blit() hands its sprite here when it would draw on the over layer at full opacity */
function w3Card(c2,name,x,y,dir,anim,f,flip,rot,alpha,wpn,size,mo){
  if(W3.skip&&name===W3.skip.char)return true;// drawn as a voxel model instead
  if(!W3.d3||W3.baking||c2!==W3.octx||(alpha!==undefined&&alpha<.99)||c2.globalAlpha<.99||c2.globalCompositeOperation!=='source-over')return false;
  let im=frame(name,dir,anim,f,wpn);if(blitDark)im=darkFrame(im);if(mo&&mo.red)im=redFrame(im);
  const m=W3.baseInv.multiply(c2.getTransform()),foot=m.transformPoint(new DOMPoint(x,y));
  m.translateSelf(x,y);
  if(mo){m.translateSelf(mo.dx||0,mo.dy||0);if(mo.rot)m.rotateSelf(mo.rot*180/Math.PI);if(mo.sx||mo.sy)m.scaleSelf(mo.sx||1,mo.sy||1)}
  if(size!==1)m.scaleSelf(size,size);if(flip)m.scaleSelf(-1,1);
  if(rot){m.translateSelf(0,-19*PS);m.rotateSelf(rot*180/Math.PI);m.translateSelf(0,19*PS)}
  const x0=-32*PS,y0=-61*PS,x1=x0+FS*PS,y1=y0+FS*PS,q=[];
  for(const [px,py] of [[x0,y0],[x1,y0],[x1,y1],[x0,y1]]){const p=m.transformPoint(new DOMPoint(px,py));q.push(p.x,p.y)}
  W3.cards.push({canvas:im,q,footY:foot.y,sink:blitSink});return true;
}
/* Trees, rocks and other props: drawn once into a picture, then stood up as a card */
const PROP_W=240,PROP_H=260,PROP_FOOT=228;
function w3Prop(o){
  if(W3.veg&&W3.veg.has(o.t)||o.t==='ruin')return;// drawn as real 3D scenery
  // voxel view: ruins are part of the block stage; braziers are block posts with a flickering flame
  if(W3.f&&W3.f.iso){if(o.t==='ruin')return;if(o.t==='lamp'){W3.heroes.push({kind:'prop',key:'prop:brazier',prop:'brazier',x:o.x,y:o.y,face:0,size:1});return}}
  const k=o.t+'|'+(o.v||0)+'|'+(o.k||'');let cv=W3.props.get(k);
  if(!cv){cv=document.createElement('canvas');cv.width=PROP_W;cv.height=PROP_H;const g=cv.getContext('2d'),keep=ctx,b=W3.baking,sh=shadowTo;ctx=g;W3.baking=true;shadowTo=null;g.imageSmoothingEnabled=false;
    try{drawProp(Object.assign({},o,{x:PROP_W/2,y:PROP_FOOT}))}catch(e){}finally{ctx=keep;W3.baking=b;shadowTo=sh}W3.props.set(k,cv)}
  const l=o.x-PROP_W/2,t=o.y-PROP_FOOT;W3.cards.push({canvas:cv,q:[l,t,l+PROP_W,t,l+PROP_W,t+PROP_H,l,t+PROP_H],footY:o.y});
}
/* Bosses are painted fresh each frame onto their own picture */
function w3Boss(e,draw){
  const h=e.ah||100,cw=Math.ceil(h*4),ch=Math.ceil(h*3.2),fy=Math.round(ch*.82);let cv=W3.bossCv.get(e);
  if(!cv||cv.width!==cw){cv=document.createElement('canvas');cv.width=cw;cv.height=ch;W3.bossCv.set(e,cv)}
  const g=cv.getContext('2d'),keep=ctx,b=W3.baking;g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,cw,ch);g.setTransform(1,0,0,1,cw/2-e.x,fy-e.y);const sh=shadowTo;ctx=g;W3.baking=true;shadowTo=null;
  try{draw(e)}finally{ctx=keep;W3.baking=b;shadowTo=sh}
  const l=e.x-cw/2,t=e.y-fy;W3.cards.push({canvas:cv,q:[l,t,l+cw,t,l+cw,t+ch,l,t+ch],footY:e.y,dynamic:true});
}
/* Day and night: sun, ambient, point lights and the screen tint, from the game clock */
function w3Light(n,tint,inView){
  const h=((G.hour%24)+24)%24,day=1-n,warm=(h>=5&&h<8)||(h>=16&&h<20);
  const lights=[];
  G.w.lamps.forEach(o=>{if(inView(o))lights.push({x:o.x,y:o.y,z:34,col:'#ffc070',r:200,i:.25+n})});
  G.shots.forEach(s=>{if(inView(s))lights.push({x:s.x,y:s.y,z:20,col:'rgb('+(s.col||'255,200,120')+')',r:110,i:.3+.5*n})});
  if(n>.2&&G.p)lights.push({x:G.p.x,y:G.p.y,z:40,col:'#aabce6',r:170,i:.4*n});
  if(n>.2&&G.safe)lights.push({x:G.safe.x,y:G.safe.y,z:20,col:'#6fdca0',r:150,i:.5*n});
  // combat for the 3D layer: shot glows, beams (same start and growth as the 2D beam) and new hits
  const iso=W3.f&&W3.f.iso,shots=G.shots.filter(inView).map(s=>({x:s.x,y:s.y+(iso?VX_CHEST:0),z:(iso?VX_HAND:18)+(thrownLift(s)||0),col:s.col,big:!!s.big}));
  const beams=G.players.filter(q=>q.beam&&!(q.deadT>0)).map(q=>{const b=q.beam,ca=Math.cos(b.a),sa=Math.sin(b.a);return{x:q.x+ca*18,y:q.y+sa*18,z:iso?VX_HAND:22,a:b.a,len:b.len*(b.ext||0),col:b.col,full:!!b.full}});
  const hits=[];for(const f of G.fx){if(W3.seen.has(f))continue;W3.seen.add(f);
    if(f.k==='spark')hits.push({k:'spark',x:f.x,y:f.y+24,z:24,col:f.c,power:f.crit?1.6:1});
    else if(f.k==='bossdie')hits.push({k:'bossdie',x:f.x,y:f.y,z:40,col:'255,200,140',power:2});
    else if(f.k==='nova')hits.push({k:'nova',x:f.x,y:f.y,z:10,col:f.c,power:1.2});
    else if(f.k==='muz')hits.push({k:'muz',x:f.x,y:f.y+22,z:22,col:'255,230,170',power:.4})}
  // Three.js divides diffuse light by pi; these keep a lit face at about its 2D brightness at noon
  return{sun:{dir:[-.45,.55,1],col:warm?'#ffd8a8':n>.6?'#8090d0':'#fff6e4',i:Math.PI*(.35+.15*day)},
    amb:{sky:n>.6?'#7080b0':'#f0f4ff',ground:'#b0a080',i:Math.PI*.55},lights,
    tint:tint.a>.01?[tint.c[0]/255,tint.c[1]/255,tint.c[2]/255,tint.a*.75]:[0,0,0,0],cardLight:[1,1,1],time:G.t,night:n,dayLight:1-.35*n,shots,beams,hits,reduced};
}
/* The flashlight (F): a cone from the hero towards the aim, worked out on the ground. Seen only on this screen. */
function vxLamp(){const p=G.p;if(!torchOn||!p||p.deadT>0||p.respawnT>0)return null;const f=W3.f,P=vxScreen(p.x,p.y,18),a=p.face,R=FX3.mod.ISO_R,U=FX3.mod.ISO_U,cx=Math.cos(a),cy=Math.sin(a);
  return{on:1,u:P.x/W,v:1-P.y/H,ax:cx*R[0]+cy*R[1],ay:cx*U[0]+cy*U[1],sx:W/f.s,sy:H/f.s/Math.sin(FX3.mod.ISO_ELEV)}}
/* Name tags are drawn straight on the screen, at full sharpness and never smaller than is easy to read */
function vxTags(){for(const t of W3.tags||[]){const o=t.o,f=W3.f,P=vxScreen(o.x,o.y,0),k=Math.max(1.12*clamp(hudK,1,1.5),f.s*.66),up=t.up*f.s;ctx.save();ctx.setTransform(dpr*k,0,0,dpr*k,Math.round(dpr*(P.x-k*o.x)),Math.round(dpr*(P.y-up-k*(o.y-t.up))));try{t.draw()}finally{ctx.restore()}}W3.tags=[]}
function w3End(lt){
  ctx=ctx0;W3.d3=false;shadowTo=null;
  ctx.setTransform(1,0,0,1,0,0);ctx.clearRect(0,0,canvas.width,canvas.height);
  // back to the screen with the usual world transform, for damage numbers and callouts
  ctx.setTransform(zoom*dpr,0,0,zoom*dpr,(W/2-W3.f.cx*zoom)*dpr,(H/2-W3.f.cy*zoom)*dpr);
  if(W3.f.iso)vxPuffs();
  W3.frame=Object.assign({W,H,dpr,cards:W3.cards,opts:W3.f.iso?{pal:false,ink:false,dither:false}:W3.opts,heroes:W3.heroes,blocks:W3.blocks,hero:W3.f.iso&&G.p&&!(G.p.deadT>0)?{x:G.p.x,y:G.p.y}:null,fade:W3.opts.wallFade!==false,tide:G.tide||0,wx:{snow:WV.snow,wet:WV.wet,rain:WV.rain,wind:WV.wind,gloom:Math.min(1,WV.gloom)}},W3.f,lt,W3.f.iso?{dark:lt.night,lamp:vxLamp(),outline:W3.opts.outline!==false}:{});
  // text held back from the pixel layer is drawn here at full screen resolution
  const o=FX3.layer.overCtx,S=ctx.getTransform(),list=W3.f.iso?(FX3.layer.underCtx.__txt||[]):(o.__txt||[]);ctx.save();
  for(const t of list){if(W3.f.iso){const m=W3.baseInv.multiply(t.m),p=m.transformPoint(new DOMPoint(t.x,t.y)),a=vxAnchor(p.x,p.y),P=vxScreen(a.x,a.y,a.z),k=W3.f.s;
      ctx.setTransform(dpr*k*m.a,dpr*k*m.b,dpr*k*m.c,dpr*k*m.d,dpr*(P.x-k*(m.a*t.x+m.c*t.y)),dpr*(P.y-k*(m.b*t.x+m.d*t.y)))}
    else ctx.setTransform(S.multiply(W3.baseInv).multiply(t.m));ctx.font=t.font;ctx.fillStyle=t.fill;ctx.strokeStyle=t.stroke;ctx.lineWidth=t.lw;ctx.lineJoin=t.lj;ctx.textAlign=t.al;ctx.textBaseline=t.bl;ctx.globalAlpha=t.ga;
    if(t.mw===undefined)ctx[t.op](t.s,t.x,t.y);else ctx[t.op](t.s,t.x,t.y,t.mw)}
  ctx.restore();list.length=0;
}
/* Text on the 3D overlay would be drawn at pixel-art resolution and dithered, so it looks blurry.
   Names, levels, labels and timers are kept aside instead and drawn crisp on the screen in w3End. */
function w3Text(c){if(c.__txt)return;c.__txt=[];const P=CanvasRenderingContext2D.prototype;
  for(const op of ['fillText','strokeText'])c[op]=function(s,x,y,mw){if(!W3.d3||W3.baking)return mw===undefined?P[op].call(this,s,x,y):P[op].call(this,s,x,y,mw);
    this.__txt.push({op,s:String(s),x,y,mw,m:this.getTransform(),font:this.font,fill:this.fillStyle,stroke:this.strokeStyle,lw:this.lineWidth,lj:this.lineJoin,al:this.textAlign,bl:this.textBaseline,ga:this.globalAlpha})}}
function drawFx3(now){
  const show=!!(W3.frame&&w3On());fx3Canvas.hidden=!show;if(!show){W3.frame=null;return}
  const t0=performance.now();if(W3.frame.iso)vxSpeed(t0);
  try{FX3.layer.frame(W3.frame)}catch(e){fx3Off(e.message)}
  W3.frame=null;
  // a device that keeps missing frames gets the classic view
  const dt=performance.now()-t0;W3.slowT+=1;W3.slow=W3.slow*.97+dt*.03;
  if(W3.slowT>180&&W3.slow>22){if(vxOn()){W3.slowT=0;W3.slow=0;vxStepDown();return}store.set('dayrim-gfx','classic');fx3Off('too slow ('+W3.slow.toFixed(1)+' ms)')}
}
{if(store.get('dayrim-vox')==='1'&&store.get('dayrim-gfx')!=='classic')store.set('dayrim-gfx','voxel');store.set('dayrim-vox','');fx3Button.textContent=gfxLabel();if(gfxMode()!=='classic')setFx3(true)}

/* ---- Voxel view ----
   An isometric camera, block ground, walls and trees, and block-built heroes. Drawing and camera only: aim is still a world
   point and movement still sends a world direction, so the rules see the same game. It is the Graphics choice 'voxel'
   (VX.want): menus, pause, the title, a new run or a new stage never turn it off, and it starts by itself whenever the
   player is a hero outside Story mode. */
const VX={on:false,end:Infinity,starting:false,want:gfxMode()==='voxel'};
/* Phase 9, phones: the light voxel view (fewer, larger blocks, VX_LITE.res of the screen resolution) is the default on touch
   screens and on any device the speed check has stepped down (dayrim-voxlite). DAYRIM_GFX.vxLight=true/false forces it.
   The speed check (vxSpeed) watches the time between voxel frames: after VX_LITE.warm frames averaging over VX_LITE.ms it
   first switches to the light view, and if that is still too slow it steps back to Pixel 3D and saves that choice. */
const VX_LITE={res:.66,ms:42,sharpMs:27,warm:240,cap:250};
const vxLight=()=>W3.opts.vxLight!==undefined?!!W3.opts.vxLight:store.get('dayrim-voxlite')==='1'||!!(window.matchMedia&&matchMedia('(pointer:coarse)').matches);
const VX_SPD={n:0,avg:0,last:0,light:null,plain:store.get('dayrim-voxres')==='1'};
/* Voxel pictures are drawn at the screen's full resolution (owner request 2026-12-02: sharper heroes). A screen that cannot keep
   up (VX_LITE.sharpMs a frame) goes back to one dot per CSS pixel first, then to the light view. DAYRIM_GFX.vxRes forces a value. */
const vxRes=()=>W3.opts.vxRes!==undefined?+W3.opts.vxRes:VX_SPD.light?VX_LITE.res:VX_SPD.plain?1:Math.min(2,Math.max(1,dpr));
const isHero=c=>!!(c&&ROSTER.hero[c]);
const vxAllowed=()=>!!(G&&G.mode==='play'&&!G.story&&G.p&&(isHero(G.p.char)||vxCast('me')));
function vxOn(){return !!(VX.on&&FX3.enabled&&FX3.layer&&FX3.mod&&w3On())}
async function vxStart(){
  if(VX.on||VX.starting||!vxAllowed())return;VX.starting=true;
  try{if(!FX3.enabled||!FX3.layer)await setFx3(true);if(!FX3.layer||!FX3.mod)return;VX_SPD.light=vxLight();FX3.layer.setVoxel(true,VX_SPD.light);vxSpeedReset();VX.on=true;VX.end=Infinity;moveRot=FX3.mod.ISO_TURN}
  finally{VX.starting=false;vxButton()}
}
function vxStop(why){
  if(!VX.on)return;VX.on=false;moveRot=0;if(FX3.layer)FX3.layer.setVoxel(false);
  if(why&&G&&G.mode==='play')G.banner={t:3,a:'Voxel view off',b:why};vxButton();
}
function vxSpeedReset(){VX_SPD.n=0;VX_SPD.avg=0;VX_SPD.last=0}
function vxSpeed(now){const d=VX_SPD.last?now-VX_SPD.last:0,force=W3.opts.vxLight;VX_SPD.last=now;
  if(force!==undefined){if(!!force!==VX_SPD.light){VX_SPD.light=!!force;FX3.layer.setVoxel(true,VX_SPD.light)}return}if(!d||d>VX_LITE.cap)return;// pauses and hitches do not count
  VX_SPD.n++;VX_SPD.avg=VX_SPD.n<30?d:VX_SPD.avg*.97+d*.03;if(VX_SPD.n>VX_LITE.warm&&VX_SPD.avg>(vxRes()>1?VX_LITE.sharpMs:VX_LITE.ms))vxStepDown()}
function vxStepDown(){
  if(!VX_SPD.light&&!VX_SPD.plain&&vxRes()>1){VX_SPD.plain=true;store.set('dayrim-voxres','1');vxSpeedReset();return}
  if(!VX_SPD.light){VX_SPD.light=true;store.set('dayrim-voxlite','1');FX3.layer.setVoxel(true,true);vxSpeedReset();if(G&&G.mode==='play')G.banner={t:3,a:'Voxel view',b:'Lighter scenery, for speed on this device'};return}
  VX.want=false;store.set('dayrim-gfx','pixel3d');vxStop('Too slow on this device, back to Pixel 3D')}
/* the Graphics button shows the current choice (kept up to date by the check below) */
function vxButton(){const t=gfxLabel();if(fx3Button.textContent!==t)fx3Button.textContent=t;fx3Button.setAttribute('aria-pressed',String(FX3.enabled))}
/* Lineup for screenshot review (DAYRIM_GFX.lineup=true): all 20 heroes in voxel, facing the camera, each with its 2D
   sprite standing just in front. Drawing only; nothing is added to the game. */
function vxLineup(){const p=G.p;if(!p)return;if(W3.opts.lineup==='villains')return vxLineVillains(p);const names=Object.keys(ROSTER.hero),down=W3.opts.lineupFace!==undefined?+W3.opts.lineupFace:Math.PI/4;// DAYRIM_GFX.lineupFace turns them (radians)
  const H2=Math.SQRT1_2,at=(a,b)=>({x:p.x+(a+b)*H2,y:p.y+(b-a)*H2});
  names.forEach((n,i)=>{const c=at(-405+(i%10)*90,70+Math.floor(i/10)*150),x=c.x,y=c.y,sp=SPECS[n]||{};
    W3.heroes.push({kind:n==='Detective'?'det':'rig',key:'line:'+n,name:n,spec:sp,art:{head:vxHeadArt(n)},weapon:sp.w,wc:sp.wc,wart:vxWeaponArt(sp.w,sp.wc,sp.s),size:1.55,x,y,face:down,moving:false,atk:false,guard:false,hit:0,dash:-1,dead:false,blink:false,sink:false});
    const card=at(-405+(i%10)*90+38,70+Math.floor(i/10)*150+8),im=frame(n,dirOf(Math.PI/2),'idle',0),fx=card.x,fy=card.y,x0=fx-32*PS,y0=fy-61*PS;W3.cards.push({canvas:im,q:[x0,y0,x0+FS*PS,y0,x0+FS*PS,y0+FS*PS,x0,y0+FS*PS],footY:fy})})}
/* The same for the villains (DAYRIM_GFX.lineup='villains'): their block bodies, each beside its own card, 10 to a row.
   DAYRIM_GFX.lineupOnly=['Necromancer',...] shows just those, lineupPose={anim,q,mk,moving} holds a pose. */
const lineAt=(p,a,b)=>({x:p.x+(a+b)*Math.SQRT1_2,y:p.y+(b-a)*Math.SQRT1_2});
function lineCard(name,x,y,h){const a=CAST[name],k='card|'+name;if(!a||!ATLAS.complete||!ATLAS.naturalWidth)return;let cv=W3.props.get(k);if(!cv){cv=document.createElement('canvas');cv.width=a.w;cv.height=a.h;cv.getContext('2d').drawImage(ATLAS,a.x,a.y,a.w,a.h,0,0,a.w,a.h);W3.props.set(k,cv)}
  const w=h*a.w/a.h;W3.cards.push({canvas:cv,q:[x-w/2,y-h,x+w/2,y-h,x+w/2,y,x-w/2,y],footY:y})}
function vxLineVillains(p){const only=W3.opts.lineupOnly,names=only||Object.keys(ROSTER.villain),cols=Math.min(10,names.length),gap=120,down=W3.opts.lineupFace!==undefined?+W3.opts.lineupFace:Math.PI/4;
  names.forEach((n,i)=>{const a=((i%cols)-(cols-1)/2)*gap,b=70+Math.floor(i/cols)*190,c=lineAt(p,a-22,b),k=lineAt(p,a+38,b-14);W3.heroes.push(Object.assign(vxFoeOf({name:n,x:c.x,y:c.y,ang:down,line:1}),{key:'line:'+n,face:down},W3.opts.lineupPose||{}));lineCard(n,k.x,k.y,86)})}
/* The bosses (DAYRIM_GFX.lineup='bosses'), in every graphics mode: each one as it stands in the game, at its own size, beside its still picture */
const LINE_BOSS=[];
function lineBosses(D3,VX){const p=G.p;if(!p)return;if(!LINE_BOSS.length)STAGES.forEach((s,i)=>LINE_BOSS.push({kind:'boss',art:s.boss,ah:s.ah,r:s.r,ph:i,kit:i+1,act:'walk',actT:0,ang:0,walk:0}));
  LINE_BOSS.forEach((e,i)=>{const a=((i%5)-2)*280,b=40+Math.floor(i/5)*250,c=VX?lineAt(p,a-40,b):{x:p.x+a-40,y:p.y+b},k=VX?lineAt(p,a+74,b+6):{x:p.x+a+74,y:p.y+b+6};e.x=c.x;e.y=c.y;
    if(D3){w3Boss(e,o=>drawBossSprite(ctx,o,G.t));lineCard(e.art,k.x,k.y,e.ah*.5)}else{drawBossSprite(ctx,e,G.t);const q=CAST[e.art],h=e.ah*.5,w=h*q.w/q.h;ctx.drawImage(ATLAS,q.x,q.y,q.w,q.h,k.x-w/2,k.y-h,w,h)}})}
// for checking in the browser console: DAYRIM_GFX.vx and __vx
window.__vx={FX3,VX,W3};
Object.defineProperty(W3.opts,'vx',{get:()=>({on:VX.on,light:VX_SPD.light,ms:+VX_SPD.avg.toFixed(1),blocks:FX3.layer&&FX3.layer.voxInfo?FX3.layer.voxInfo().blocks:0,starting:VX.starting,allowed:vxAllowed(),fx3:FX3.enabled,layer:!!FX3.layer,mod:!!FX3.mod,failed:FX3.failed,w3:w3On(),heroes:(W3.heroes||[]).length,cards:W3.cards.length}),enumerable:false});
// the checks run only while playing: menus, pause and dialogue (the haven's stations open menus) keep the voxel view
setInterval(()=>{if(G&&G.mode==='play'){if(VX.on){if(!vxAllowed())vxStop('');else if(!vxOn()&&!VX.starting&&!FX3.loading)vxStop('')}else if(VX.want&&!VX.starting&&!FX3.failed&&vxAllowed())vxStart()}vxButton()},250);
/* view helpers for the voxel camera (CSS pixels on screen) */
function vxScreen(x,y,z){const f=W3.f||{cx:G.cam.x,cy:G.cam.y,s:vxScale()};return FX3.mod.isoProject(x,y,z||0,f.cx,f.cy,W,H,f.s)}
function vxUnproject(sx,sy){return FX3.mod.isoUnproject(sx,sy,G.cam.x,G.cam.y,W,H,vxScale(),18)}
function vxInView(o){const f=W3.f;return FX3.mod.isoInView(o.x,o.y,f.cx,f.cy,W,H,f.s,90)}
/* HUD markers use the same formula as the classic view, so this keeps their scale */
function vxHud(x,y,z){const P=vxScreen(x,y,z);return{x:W/2+(P.x-W/2)/hudK,y:H/2+(P.y-H/2)/hudK}}
/* Labels drawn in 2D sit above someone's feet: find whose, so the label floats above them in the 3D view */
function vxAnchor(x,y){let best=null,bd=1e9;
  const look=o=>{if(!o||o.dead)return;const dx=Math.abs(o.x-x),up=o.y-y;if(dx<64&&up>=18&&up<230){const d=dx+up*.05;if(d<bd){bd=d;best=o}}};
  G.players.forEach(look);G.enemies.forEach(look);(G.npcs||[]).forEach(look);
  return best?{x,y:best.y,z:best.y-y}:{x,y,z:0}}
/* Voxel stand-in for a player: the Detective in normal form */
/* every hero stands as a block body (Phase 1); the Fire Truck stays a card until Phase 5 */
const vxHero=o=>vxOn()&&(isHero(o.char)||vxCast('me'))&&!batForm(o);
/* the Fire Truck under its driver, drawn by drawTruck and turned into voxels */
function vxTruckOf(p){const a=rideAng(p);return{kind:'form',key:'truck',art:vxFormArt('truck',p,0,false),size:1,x:p.x,y:p.y,face:a,hit:0,dash:-1,jump:jumpOf(p),blink:false,sink:false}}
/* Phase 3: the same animation choice as drawPlayer (anim, frame, attack progress), plus the weapon's motion kind and
   the get-up and respawn timers, so the block body takes the same pose at the same moment as the 2D sprite */
const VX_MOTION={fists:'punch',fist:'punch',knife:'thrust',spear:'thrust',trident:'thrust',hammer:'heavy',axe:'heavy',scythe:'heavy',shovel:'heavy',flask:'throw',cards:'throw',bow:'bow',shield:'guardsword'};
const vxMotionKind=w=>VX_MOTION[w]||({shoot:'shoot',spell:'cast',heal:'cast',unarmed:'punch',shield:'bash'})[(WEAPONS[w]||{}).m]||'swing';
const VX_UP=new WeakMap(),VX_GETUP=.45,VX_RISE=.6;
function vxAnimOf(p){
  if(p.dashT>0)return{anim:'dodge'};if(p.beam)return{anim:'beam'};
  if(p.chg>0)return shotUser(p)?{anim:'attack',q:0}:{anim:'charge'};
  if(p.hitT>0)return{anim:'hit'};if(p.guard)return{anim:'guard'};if(p.castT>0)return{anim:'cast',f:p.castT>.2?0:1};
  if(p.atkT>0)return{anim:'attack',q:1-p.atkT/(p.atkDur||.3)};if(p.pickT>0)return{anim:'pickup',f:clamp(Math.floor((1-p.pickT/.45)*3),0,2)};
  if(jumpOf(p)>=0)return{anim:'jump'};if(p.moving)return{anim:p.sprint?'run':'walk'};return{anim:'idle'}}
/* down → up (revive) eases the body upright; a respawn rises out of the ground */
function vxUpOf(p){let u=VX_UP.get(p);if(!u){u={dead:p.deadT>0,gone:p.respawnT>0,g:-9,r:-9};VX_UP.set(p,u)}
  const dead=p.deadT>0,gone=p.respawnT>0;if(u.dead&&!dead&&!gone)u.g=G.t;if(u.gone&&!gone)u.r=G.t;u.dead=dead;u.gone=gone;
  return{getup:clamp((G.t-u.g)/VX_GETUP,0,1),rise:clamp((G.t-u.r)/VX_RISE,0,1)}}
/* the hero record plus lunge ghosts: three fading copies behind a lunge, as in 2D */
/* Dust: a puff of ground blocks thrown back by each running step, and by the start and end of a dodge */
const VX_PUFF=[],VX_DASHED=new WeakMap();
function vxPuff(x,y,a,n,k){if(reduced)return;if(VX_PUFF.length>60)VX_PUFF.splice(0,10);VX_PUFF.push({x,y,a,n,k,t:G.t,s:Math.random()*9})}
function vxPuffs(){for(let i=VX_PUFF.length-1;i>=0;i--){const f=VX_PUFF[i],u=(G.t-f.t)/.42;if(!(u>=0)||u>=1){VX_PUFF.splice(i,1);continue}
  for(let j=0;j<f.n;j++){const a=f.a+Math.sin(j*2.4+f.s)*.9,d=(6+j*2.2)*f.k*Math.sqrt(u)*2;vxB(f.x+Math.cos(a)*d,f.y+Math.sin(a)*d,1+Math.sin(u*3.1)*(5+j%3*3)*f.k,(4.6-j%3)*f.k*(1-u)+.4,j%2?0xd8ccb0:0xb8a888,0)}}}
function vxPushHero(p){const h=vxHeroOf(p);W3.heroes.push(h);
  // a dodge leaves three fading copies behind it and kicks up dust where it starts and lands
  {const on=p.dashT>0,was=VX_DASHED.get(p);if(on!==!!was){VX_DASHED.set(p,on);const a=Math.atan2(p.dashY||0,p.dashX||0)+Math.PI;if(on||was)vxPuff(p.x,p.y,a,on?9:6,on?1.3:1)}
   if(on&&!reduced&&!wolfForm(p)){const u=1-p.dashT/DASH.t;for(let i=1;i<=3;i++){const ds=i*20*(1-u*.6);W3.heroes.push(Object.assign({},h,{key:'ghost'+i+':'+h.key,x:p.x-p.dashX*ds,y:p.y-p.dashY*ds,dash:Math.max(0,u-i*.1),ghost:.42/i,blink:false,dome:null}))}
     const col=HEX(spellCol(p.char,'orb'));for(let i=0;i<5;i++){const s=(i-2)*7,d=20+((i*37)%23);vxLine(p.x-p.dashX*d-p.dashY*s,p.y-p.dashY*d+p.dashX*s,14+i%3*13,p.dashX,p.dashY,6,6,2.6*(1-u)+.6,.6,i%2?0xffffff:col,1)}}}
  {const s=strideOf(p);if(s.step&&p.sprint&&p.moving&&!(p.dashT>0)){const a=(p.moveA||0);vxPuff(p.x-Math.cos(a)*8+Math.sin(a)*4*s.side,p.y-Math.sin(a)*8-Math.cos(a)*4*s.side,a+Math.PI,3+runTier(p),.7+.15*runTier(p))}s.step=0}
vxAttackFx(p);vxStatus(p);if(!(p.deadT>0)){const f=p.face||0;vxChargeFx(p,f,Math.cos(f),Math.sin(f))}
  if(p.lungeT>0&&!reduced){const a=p.lungeA||0;for(let i=1;i<=3;i++)W3.heroes.push(Object.assign({},h,{key:'ghost'+i+':'+h.key,x:p.x-Math.cos(a)*i*14,y:p.y-Math.sin(a)*i*14,anim:'attack',q:.5,ghost:.3/i,blink:false,dome:null}))}}
/* Block bodies face the way they walk (legs and arms stride that way) and turn to the aim only while they attack, charge,
   cast, guard or fire a beam; in 2D the sprite always faces the aim, which reads as walking backwards in 3D */
const vxBusy=p=>p.atkT>0||p.chg>0||!!p.beam||p.guard||p.castT>0||p.swing>0||p.lungeT>0;
/* Facing without spinning: the body follows the aim, but keeps its last facing while the aim point is within VX_DEAD of
   the hero (a cursor next to the feet would otherwise swing it round on every twitch), and turns at most VX_TURN radians
   a second, so it never whips through a full turn */
const VX_DEAD=50,VX_TURN=14,VX_FACE=new WeakMap();
function vxFacing(p,want,near,snap){let f=VX_FACE.get(p);if(!f){f={a:want,t:G.t};VX_FACE.set(p,f)}const dt=Math.min(.1,Math.max(0,G.t-f.t));f.t=G.t;
  if(snap){f.a=want;return f.a}
  if(!near){const d=Math.atan2(Math.sin(want-f.a),Math.cos(want-f.a)),m=VX_TURN*dt;f.a+=Math.max(-m,Math.min(m,d))}return f.a}
/* Aiming: attacking (or holding the attack button) turns the body to the aim, and it stays on the aim for VX_AIM_HOLD
   after the last attack, so quick clicks while walking don't swing it back and forth between the walk and the aim */
const VX_AIM_HOLD=.4,VX_AIM=new WeakMap();
function vxAiming(p){const busy=vxBusy(p)||(p===G.p&&!touchMode&&!!mouse.left);if(busy){VX_AIM.set(p,G.t);return true}
  const t=VX_AIM.get(p);return t!==undefined&&G.t-t>=0&&G.t-t<VX_AIM_HOLD}
// movement is free; the body faces the dodge, else the aim while attacking (walking up while aiming down walks
// backwards), else the way you walk, else (standing) the aim
function vxHeroOf(p){const walking=p.moving&&p.moveA!==undefined,dodge=p.dashT>0,aim=!dodge&&(!walking||vxAiming(p)),raw=dodge?Math.atan2(p.dashY,p.dashX):aim?p.face:p.moveA;
  // a dodge snaps the body to the dodge direction, so the front flip always rolls the way you dodge
  const near=aim&&p===G.p&&!touchMode&&Math.hypot(mouse.x-p.x,mouse.y-p.y)<VX_DEAD,face=vxFacing(p,raw,near,dodge);
  const wolf=wolfForm(p),det=p.char==='Detective',sp=SPECS[p.char]||{},kind=wolf?'form':det?'det':'rig',wc=p.weapon===sp.w?sp.wc:undefined,ride=riding(p)||!!p.rideWith,tank=p.tankPool>0&&p.abil&&(p.abil.fx==='aegis'||p.abil.fx==='anvil');
  return{kind,key:wolf?'wolf':kind==='rig'?'hero:'+p.char:kind,name:p.char,spec:sp,art:wolf?vxWolfArt(p):{head:vxHeadArt(p.char)},weapon:wolf?undefined:p.weapon,wc,wart:wolf?undefined:vxWeaponArt(p.weapon,wc,sp.s),offArt:!wolf&&p.weapon==='shield'?vxWeaponArt('glowsword','#d9a22a',sp.s):!wolf&&typeof dualOn==='function'&&dualOn(p)&&p.weapon==='shotgun'?vxWeaponArt('shotgun',wc,sp.s):null,
    size:wolf?1:1.55*(typeof abilSize==='function'?abilSize(p):1),z:(ride?18:0)+(p.dive?Math.sin((1-clamp(p.dive.t/.38,0,1))*Math.PI)*36:0),seated:ride,dome:tank?{r:TANK.r,col:p.abil.fx==='aegis'?0xffe178:0xff963c}:null,x:p.x,y:p.y,face,moving:!!p.moving,sprint:!!p.sprint,atk:p.atkT>0||p.chg>0||!!p.beam,guard:!!p.guard,hit:p.hitT>0?p.hitT:0,dash:p.dashT>0?1-p.dashT/DASH.t:-1,dead:p.deadT>0,still:reduced,
    jump:jumpOf(p),blink:p.inv>0&&p.dashT<=0&&Math.floor(G.t*22)%2===0,sink:typeof inWater==='function'&&inWater(p),
    ...(reduced?{}:vxUpOf(p)),...vxAnimOf(p),mk:vxMotionKind(p.weapon),walk:p.walk||0,ph:strideOf(p).ph,tier:p.sprint?runTier(p):0,chg:p.chg>0?Math.min(1,p.chg):0,stealth:typeof abilStealth==='function'&&abilStealth(p)}}
/* Minions and rivals are painted with their bars and markers onto a small picture that stands up as one card */
/* Pixels per world unit for the voxel camera; DAYRIM_GFX.vxZoom changes it for screenshots only (above 1 a close-up, down to
   0.5 a wider view, used for the 20-hero lineup sheets) */
const vxScale=()=>FX3.mod.isoScale(zoom)*(W3.az||1)*Math.min(4,Math.max(.5,+W3.opts.vxZoom||1));
/* Auto zoom: the voxel camera eases in a little when the hero is alone and back out to the normal view in a fight or
   near a boss. It only runs in the closest of the three camera views (V).
   DAYRIM_GFX.autoZoom=false keeps it still; reduced motion keeps it still too. */
const VX_ZOOM={calm:1.16,near:1.08,fight:1,ease:1.6};/* only in the closest camera (V) */
function vxAutoZoom(){const t=G.t,dt=W3.azT===undefined?0:Math.min(.1,Math.max(0,t-W3.azT));W3.azT=t;
  if(W3.opts.autoZoom===false||reduced||camMode!==2){W3.az=1;return}const p=G.p;let n=0,boss=false;
  if(p)for(const e of G.enemies){if(e.dead)continue;const d=dist(e,p);if(e.kind==='boss'&&d<760)boss=true;else if(d<380)n++}
  const goal=boss||n>=4?VX_ZOOM.fight:n?VX_ZOOM.near:VX_ZOOM.calm;W3.az=W3.az===undefined?goal:W3.az+(goal-W3.az)*Math.min(1,dt*VX_ZOOM.ease)}
/* ---- Chibi art for the voxel builder: the game's own chibi drawings, read as pixels (VOXEL_PLAN.md) ----
   Heads come from drawHead (front, side, back), weapons from drawWeaponSprite, and the code-drawn forms (Wolf Form,
   Fire Truck) from their own drawing functions, so the voxel versions show exactly what the 2D game shows. */
const VXART=new Map(),VXNUL=document.createElement('canvas').getContext('2d');
function vxPixels(w,h,draw){const cv=document.createElement('canvas');cv.width=w;cv.height=h;const g=cv.getContext('2d');g.imageSmoothingEnabled=false;draw(g);
  // the same light top edge and dark bottom edge the chibi frames get, so the colours match the sprites
  const im=g.getImageData(0,0,w,h),d=im.data,o=new Uint8ClampedArray(d),S=w*4;
  for(let y=0;y<h;y++)for(let x=0;x<w;x++){const i=(y*w+x)*4;if(d[i+3]<=200)continue;if(y>0&&d[i-S+3]<40){for(let k=0;k<3;k++)o[i+k]=Math.min(255,d[i+k]*1.14+14)}else if(y<h-1&&d[i+S+3]<40){for(let k=0;k<3;k++)o[i+k]=d[i+k]*.76}}
  return o}
const vxP=g=>(x,y,w,h,c)=>{g.fillStyle=c;g.fillRect(Math.round(x),Math.round(y),w,h)};
const vxE=g=>(cx,cy,rx,ry,c)=>{g.fillStyle=c;for(let y=-ry;y<=ry;y++)for(let x=-rx;x<=rx;x++)if((x*x)/(rx*rx)+(y*y)/(ry*ry)<=1)g.fillRect(Math.round(cx+x),Math.round(cy+y),1,1)};
/* The chibi head: 64 × 40 pixels, chin on row 31, 0.75 model units a pixel (as big as the sprite's head) */
/* Villains whose hat, horns, fins or wild hair are real blocks in voxel (three/villains.js): the head is drawn without them.
   cut: clear everything above this row (the Swarm Queen's drawn antennae). The 2D sprites and cards are unchanged. */
const VX_HEAD={'Mirror Jester':{hat:null,hair:'bald'},'Void Empress':{hat:null,hair:'bob'},'Plague Doctor':{hat:null,hair:'bald',s:'#34322a'},Puppeteer:{hat:null},'Demon Knight':{hat:'helm',t2:'#ff8a2a'},'Ash Shaman':{hat:null},'Swarm Queen':{hat:null,cut:8},
  'Mad Scientist':{hair:'bald'},'Shadow Monarch':{fx:['ears','eyeshade']},'Deep Siren':{hair:'bald'}};
function vxHeadArt(name){const key='head|'+name;let a=VXART.get(key);if(a)return a;const vh=VX_HEAD[name],sp=Object.assign({},SPECS[name],vh);
  const view=dir=>vxPixels(64,40,g=>{drawHead(g,vxP(g),vxE(g),sp,dir,32+(dir===2?1:0),8,false);if(vh&&vh.cut)g.clearRect(0,0,64,vh.cut)});
  a={w:64,h:40,front:view(0),side:view(2),back:view(1),cx:32,sx:33,top:31,k:.75};VXART.set(key,a);return a}
/* The chibi weapon, drawn hanging from the hand (hand at row 10), for the block arm */
function vxWeaponArt(w,wc,skin){if(!w)return null;const id=w==='fists'?'fist':w,key='wpn|'+id+'|'+(wc||'')+'|'+(skin||'');let a=VXART.get(key);if(a)return a;
  const front=vxPixels(48,48,g=>drawWeaponSprite(g,id,24,10,Math.PI/2,wc,skin||'#f0c8a0',false));let any=false;for(let i=3;i<front.length;i+=4)if(front[i]>100){any=true;break}
  a=any?{w:48,h:48,front,ax:24,ay:10,k:.75,z0:-14.3}:null;VXART.set(key,a);return a}
/* Code-drawn forms: each pose drawn by the game's own function onto a picture (front, side, back) */
function vxFormArt(kind,p,t,moving){const key=kind+'|'+t.toFixed(3)+'|'+(moving?1:0);let a=VXART.get(key);if(a)return a;
  const W=kind==='truck'?240:150,H=kind==='truck'?150:140,FY=H-10;
  const view=ang=>vxPixels(W,H,g=>{const kc=ctx,ks=shadowTo,kt=G.t;ctx=g;shadowTo=VXNUL;G.t=t;
    try{const q=Object.assign({},p,{x:W/2,y:FY,face:ang,moveA:ang,moving,dashT:0,hitT:0,inv:0});if(kind==='wolf')drawWolf(q);else{drawTruck(q,false);drawTruck(q,true)}}catch(e){}finally{ctx=kc;shadowTo=ks;G.t=kt}});
  // the werewolf keeps every pixel (its face is small); the truck samples every second pixel
  a={w:W,h:H,front:view(Math.PI/2),side:view(0),back:view(-Math.PI/2),cx:W/2,sx:W/2,top:FY,k:1,step:kind==='wolf'?1:2};VXART.set(key,a);return a}
/* Wolf Form flipbook: standing, and four steps of its fast stride (the 2D stride runs at 18 radians a second) */
function vxWolfArt(p){const mv=!!p.moving;if(!mv)return vxFormArt('wolf',p,0,false);const i=Math.floor(G.t*18/(Math.PI/2))%4;return vxFormArt('wolf',p,i*(Math.PI/2)/18,true)}
/* NPCs (villagers, scouts, story characters, side-quest givers, lost villagers): the same chibi voxel people, with their
   labels, bubbles and markers on a card above them */
function vxPerson(o,name,face,moving,hit){const sp=SPECS[name]||SPECS.Tourist||{};return{kind:'rig',key:'npc:'+name,name,spec:sp,art:{head:vxHeadArt(SPECS[name]?name:'Tourist')},wart:vxWeaponArt(sp.w,sp.wc,sp.s),weapon:sp.w,wc:sp.wc,
  size:1.55,x:o.x,y:o.y,face,moving:!!moving,atk:false,guard:false,hit:hit||0,dash:-1,dead:false,blink:false,jump:jumpOf(o),sink:typeof inWater==='function'&&inWater(o),
  anim:moving?'walk':'idle',walk:o.walk!==undefined?o.walk*.3:G.t*3}}
function vxNpc(c){const name=c.art||c.name,a=(c.dx||c.dy)?Math.atan2(c.dy,c.dx):Math.PI/2;W3.heroes.push(vxPerson(c,name,a,c.dx||c.dy,c.flash>0?.2:0));
  W3.skip={char:name};try{vxActor(c,drawNpc)}finally{W3.skip=null}}
/* side-quest people stand as voxels; their "!" and "Help!" stay on a card. Animals keep their drawing. */
function vxQuestPerson(o){const d=sideDef(o.q)||{};let name=null,moving=false;
  if(o.k==='sq_giver')name=d.art||'Tourist';else if(o.k==='sq_lost'&&!/sheep|hound|dog/i.test(d.item||'')){name='Tourist';moving=!!o.by}
  if(!name)return false;W3.heroes.push(vxPerson(o,name,Math.PI/4,moving,0));W3.skip={char:name};try{vxActor(o,drawSideProp)}finally{W3.skip=null}return true}
/* Quest objects and animals as blocks (side-quest items, totems, the guard shrine, the parcel and its flag, lost sheep
   and hounds, the lantern boat, canisters, purifiers, generators). Their flat parts (guard rings, progress arcs) stay on
   the ground layer exactly as in 2D; the standing part becomes the block model. */
const VXLAST=new WeakMap();
function vxFaceOf(o,dflt){const l=VXLAST.get(o);let a=l?l.a:dflt;if(l&&Math.hypot(o.x-l.x,o.y-l.y)>.4)a=Math.atan2(o.y-l.y,o.x-l.x);VXLAST.set(o,{x:o.x,y:o.y,a});return{a,moving:!!(l&&Math.hypot(o.x-l.x,o.y-l.y)>.4)}}
function vxRing(o,col,dash,q,qc){ctx.save();ctx.strokeStyle=col;ctx.lineWidth=2;ctx.setLineDash(dash||[]);ctx.beginPath();ctx.ellipse(o.x,o.y,o.r,o.r*.6,0,0,TAU);ctx.stroke();ctx.setLineDash([]);
  if(q>0){ctx.strokeStyle=qc;ctx.lineWidth=5;ctx.beginPath();ctx.ellipse(o.x,o.y,o.r,o.r*.6,0,-Math.PI/2,-Math.PI/2+TAU*q);ctx.stroke()}ctx.restore()}
const vxPropEntry=(o,prop,extra)=>Object.assign({kind:'prop',key:'prop:'+prop,prop,x:o.x,y:o.y,face:-Math.PI/4,size:1.2},extra||{});
function vxProp(o,src){src=src||o;const k=o.k,t=G.t,d=k.startsWith('sq_')?sideDef(o.q)||{}:{};
  if(k==='sq_item'){W3.heroes.push(vxPropEntry(o,'item',{size:1.3}));return true}
  if(k==='sq_totem'){vxRing(o,o.d?'#5c7a68':'rgba(160,110,230,.7)',[6,6],clamp((o.t||0)/SIDE_CHANNEL,0,1),'#8fe6b8');shadow(o.x,o.y,10);
    W3.heroes.push(vxPropEntry(o,'totem',{key:'prop:totem'+(o.d?1:0),cols:{rune:o.d?0x8fe6b8:0x9a7ad8}}));return true}
  if(k==='sq_lost'){const sheep=/sheep/i.test(d.item||'');if(!sheep&&!/hound|dog/i.test(d.item||''))return false;shadow(o.x,o.y,9);const f=vxFaceOf(o,-Math.PI/4);
    W3.heroes.push(vxPropEntry(o,sheep?'sheep':'hound',{face:f.a,moving:f.moving||!!o.by}));
    if(!o.by)vxActor(o,e=>{ctx.save();ctx.font='700 12px "Alegreya",serif';ctx.textAlign='center';ctx.fillStyle='#f0e2c4';ctx.strokeStyle='#1a0e04';ctx.lineWidth=3;ctx.strokeText('Help!',e.x,e.y-46);ctx.fillText('Help!',e.x,e.y-46);ctx.restore()});return true}
  if(k==='sq_parcel'){shadow(o.x,o.y,8);W3.heroes.push(vxPropEntry(o,'parcel',{size:1}));return true}
  if(k==='sq_drop'){vxRing(o,'rgba(232,200,142,'+(.5+.3*Math.sin(t*3)).toFixed(2)+')',null,0);W3.heroes.push(vxPropEntry(o,'flag',{size:1}));return true}
  if(k==='sq_shrine'){vxRing(o,'rgba(240,194,60,.55)',[10,8],clamp((o.t||0)/((sideOf(o.q)||{}).need||20),0,1),'#f0c23c');shadow(o.x,o.y,16);W3.heroes.push(vxPropEntry(o,'shrine',{size:1}));return true}
  if(k==='escort'){ctx.fillStyle='rgba(10,18,26,.4)';ctx.beginPath();ctx.ellipse(o.x,o.y+4,o.r+6,o.r*.5,0,0,TAU);ctx.fill();const f=vxFaceOf(o,-Math.PI/4);
    W3.heroes.push(vxPropEntry(o,'boat',{key:'prop:boat'+(o.d?1:0),cols:{lamp:o.d?0x5c7a68:0xffe9a8},face:f.a,size:Math.max(.6,(o.r||22)/22)}));return true}
  if(k==='canister'){if(o.d)return true;shadow(o.x,o.y,o.r||8);W3.heroes.push(vxPropEntry(o,'canister',{z:o.by?4:0,size:1}));return true}
  if(k==='purifier'){W3.heroes.push(vxPropEntry(o,'purifier',{size:1}));return true}
  if(k==='generator'){W3.heroes.push(vxPropEntry(o,'generator',{key:'prop:gen'+(o.d?2:o.by?1:0),cols:{gen:o.d?0x72c995:0x8c826c,genlight:o.d?0xb9ffca:o.by?0xffd080:0x5a4940},size:1}));return true}
  // ---- stage objectives: flat rings and glows stay on the ground; the standing part is a block model; labels stand up ----
  if(k==='egg'){if(o.d)return true;shadow(o.x,o.y,16);W3.heroes.push(vxPropEntry(o,'egg',{size:1}));vxLabel(src,Math.ceil(o.t)+'s',44,'#ffffff');return true}
  if(k==='pillar'){shadow(o.x,o.y,(o.r||18)*.9);const done=o.done||o.d,cr=!done&&(o.hits||[]).length;W3.heroes.push(vxPropEntry(o,done?'pillarDone':cr?'pillarCracked':'pillar',{size:1}));return true}
  if(k==='lantern'){const lit=o.by||o.t>0,fl=.85+.15*Math.sin(t*13+o.x);
    if(lit){ctx.save();ctx.globalCompositeOperation='lighter';const g=ctx.createRadialGradient(o.x,o.y,8,o.x,o.y,BANSHEE.lanternR);g.addColorStop(0,'rgba(255,214,140,'+(.32*fl).toFixed(3)+')');g.addColorStop(1,'rgba(255,214,140,0)');ctx.fillStyle=g;ctx.beginPath();ctx.arc(o.x,o.y,BANSHEE.lanternR,0,TAU);ctx.fill();ctx.restore();
      ctx.save();ctx.strokeStyle='rgba(255,214,140,.35)';ctx.setLineDash([6,8]);ctx.lineWidth=2;ctx.beginPath();ctx.arc(o.x,o.y,BANSHEE.lanternR,0,TAU);ctx.stroke();ctx.restore()}
    shadow(o.x,o.y,7);W3.heroes.push(vxPropEntry(o,lit?'lanternLit':'lantern',{size:1.2}));if(!o.by&&o.t>0&&o.t<900)vxLabel(src,Math.ceil(o.t)+'s',46,'#ffe0a0');return true}
  if(k==='sporeVent'){ctx.save();ctx.fillStyle='rgba(115,230,145,.12)';ctx.beginPath();ctx.arc(o.x,o.y,o.r,0,TAU);ctx.fill();ctx.strokeStyle='#8fe6a0';ctx.lineWidth=3;ctx.setLineDash([6,6]);ctx.stroke();ctx.restore();
    W3.heroes.push(vxPropEntry(o,'sporeVent',{size:1}));vxPuffs(o.x,o.y,10,6,0x90e040,1,.6,30,3.5);return true}
  if(k==='vent'){ctx.save();ctx.strokeStyle=o.d?'#8ff0b0':'#d4e59a';ctx.lineWidth=3;ctx.setLineDash(o.d?[]:[7,7]);ctx.beginPath();ctx.arc(o.x,o.y,o.d?110:o.r,0,TAU);ctx.stroke();ctx.restore();
    W3.heroes.push(vxPropEntry(o,'vent',{key:'prop:vent'+(o.d?1:0),cols:{vent:o.d?0x72ca88:0x83935d},size:1}));vxPuffs(o.x,o.y,10,o.d?7:4,o.d?0xc8f5d2:0xb8b870,o.d?1:0,o.d?.45:.3,o.d?34:20,o.d?3:4);return true}
  if(k==='ghoulGen'){ctx.save();ctx.strokeStyle='#ffd080';ctx.lineWidth=3;ctx.beginPath();ctx.arc(o.x,o.y,42,-Math.PI/2,-Math.PI/2+TAU*clamp(o.t||0,0,1));ctx.stroke();ctx.restore();
    W3.heroes.push(vxPropEntry(o,'generator',{key:'prop:ggen'+(o.by?1:0),cols:{gen:0x8b7963,genlight:o.by?0xffe080:0x574b3d},size:1}));vxLabel(src,'Generator',50,'#ffe0ae');return true}
  if(k==='ghoulCoil'){ctx.save();ctx.fillStyle=o.by?'rgba(130,220,255,.28)':'rgba(170,150,120,.16)';ctx.strokeStyle=o.by?'#a4eaff':'#c6ad89';ctx.lineWidth=3;ctx.setLineDash([7,5]);ctx.beginPath();ctx.arc(o.x,o.y,o.r,0,TAU);ctx.fill();ctx.stroke();ctx.restore();
    W3.heroes.push(vxPropEntry(o,o.by?'coilReady':'coil',{cols:{coil:0xad9978},size:1}));if(o.by)vxPuffs(o.x,o.y,8,4,0xa4eaff,1,1.4,34,2);vxLabel(src,o.by?'Coil ready':'Coil',46,o.by?'#c8f5ff':'#ffe0ae');return true}
  if(k==='scrapPart'){if(o.d)return true;shadow(o.x,o.y,11);W3.heroes.push(vxPropEntry(o,'scrap',{size:1}));return true}
  if(k==='spring'){const tt=t+o.x*.01,pp=(Math.sin(tt*2)+1)/2;ctx.save();const g=ctx.createRadialGradient(o.x,o.y,4,o.x,o.y,o.r);g.addColorStop(0,'rgba(140,240,255,.32)');g.addColorStop(1,'rgba(140,240,255,0)');ctx.fillStyle=g;ctx.beginPath();ctx.ellipse(o.x,o.y,o.r,o.r*.6,0,0,TAU);ctx.fill();
    ctx.strokeStyle='rgba(160,245,255,'+(.45+.3*pp).toFixed(2)+')';ctx.lineWidth=2;ctx.setLineDash([6,6]);ctx.beginPath();ctx.ellipse(o.x,o.y,o.r,o.r*.6,0,0,TAU);ctx.stroke();ctx.restore();
    W3.heroes.push(vxPropEntry(o,'spring',{size:1}));if(!reduced)vxPuffs(o.x,o.y,9,5,0xdcfcff,1,.7,34,2);vxLabel(src,'Clean spring',28,'rgba(200,250,255,.9)');return true}
  if(k==='plate'){drawProp2(Object.assign({},o,{k:'zone'}));W3.heroes.push(vxPropEntry(o,'plate',{key:'prop:plate'+(o.d?1:0),cols:{plate:o.d?0x60866b:0x8a806e},size:1,face:0}));return true}
  return false}
/* The haven as a log house (voxel view): its zone stays on the floor, the house stands over it, the door opens for anyone
   near it, and the roof lifts away while you are inside. Smoke rises from the chimney; the name floats above. */
const VX_HOUSE={doorR:60,onR:16,offR:24},VX_ST={at:null,keys:new Map()};
function vxSafe(){const s=G.safe,me=G.p,on=me&&me.nearSafe,Hs=FX3.mod.HOUSE,hx=Hs.w/2,hy=Hs.d/2;
  ctx.fillStyle=on?'rgba(111,220,160,.42)':'rgba(111,220,160,.22)';ctx.beginPath();ctx.ellipse(s.x,s.y+4,40,26,0,0,TAU);ctx.fill();ctx.strokeStyle='#6fdca0';ctx.lineWidth=2;ctx.stroke();
  const live=q=>q&&!(q.deadT>0)&&!(q.respawnT>0),inHouse=q=>Math.abs(q.x-s.x)<hx-2&&Math.abs(q.y-s.y)<hy+4;
  // the door swings in for whoever walks up to it from outside, and out for whoever walks up to it from inside
  const dx=s.x,dy=s.y+hy;let door=0,best=VX_HOUSE.doorR;
  for(const q of G.players){if(!live(q))continue;const d=Math.hypot(q.x-dx,q.y-dy);if(d<best){best=d;door=q.y<dy-4?-1:1}}
  for(const c of G.npcs||[])if(!door&&Math.hypot(c.x-dx,c.y-dy)<VX_HOUSE.doorR*.6)door=c.y<dy?-1:1;
  const inside=live(me)&&inHouse(me);
  // stations: step on a glowing tile to open that menu of the haven; the diskette asks before saving
  // running, dodging or sprinting as a beast over a tile does not open it (that used to stop a sprint dead with a menu)
  const rush=me&&(me.dashT>0||(me.moving&&(me.sprinting||sprintKey||wolfForm(me)||batForm(me)||riding(me))));
  let st=null;if(inside&&G.mode==='play'&&(!rush||VX_ST.at))for(const o of Hs.stations){const d=Math.hypot(me.x-(s.x+o.x),me.y-(s.y+o.y));if(d<(VX_ST.at===o.k?VX_HOUSE.offR:VX_HOUSE.onR)){st=o.k;break}}
  if(st!==VX_ST.at){VX_ST.at=st;if(st)vxStation(st)}
  W3.heroes.push({kind:'house',key:'house',x:s.x,y:s.y,door,inside,station:st});
  const cx=Hs.hearth,cy=-hy+4.5,cz=Hs.wall+22,n=reduced?3:6;for(let i=0;i<n;i++){const u=vxFr(G.t*.22+i/n);vxB(s.x+cx+Math.sin(G.t*.7+i*1.9)*u*8,s.y+cy-u*10,cz+u*50,5+u*5,u<.5?0xb8b8c0:0x8a8a94,0)}
  if(!inside)vxLabel(s,G.story?storySafeName():'The Haven',128,'#f0e2c4');
  // inside, a station's name shows only when the hero is close to it, so the room stays readable
  else for(const o of Hs.stations){const x=s.x+o.x,y=s.y+o.y;if(Math.hypot(me.x-x,me.y-y)>44)continue;let k=VX_ST.keys.get(o.k);if(!k){k={};VX_ST.keys.set(o.k,k)}k.x=x;k.y=y;vxLabel(k,o.label,70,st===o.k?'#fff6c0':'#f0e2c4')}}
/* A station opens its menu tab; saving asks first */
function vxStation(k){if(k==='save'){vxSavePrompt();return}menuTab=k;setMode('menu')}
let vxSaveEl=null;
function vxSavePrompt(){if(!vxSaveEl){const d=document.createElement('div');d.id='vxsave';d.setAttribute('role','dialog');d.setAttribute('aria-label','Save progress');
    d.style.cssText='position:fixed;left:50%;top:38%;transform:translate(-50%,-50%);z-index:60;min-width:240px;padding:16px 18px;background:#2a1d10;border:2px solid #a8823c;box-shadow:0 6px 0 #120a04;color:#f0e2c4;font:600 15px "Alegreya",serif;text-align:center';
    d.innerHTML='<p style="margin:0 0 4px;font:700 18px Cinzel,serif">Save progress?</p><p id="vxsave-msg" style="margin:0 0 12px;opacity:.85"></p><div style="display:flex;gap:10px;justify-content:center"><button type="button" data-v="1" class="ghost">Yes</button><button type="button" data-v="0" class="ghost">No</button></div>';
    d.addEventListener('click',ev=>{const b=ev.target.closest('button');if(!b)return;vxSaveClose(b.dataset.v==='1')});d.addEventListener('keydown',ev=>{if(ev.code==='Escape'){ev.stopPropagation();vxSaveClose(false)}});
    document.body.appendChild(d);vxSaveEl=d}
  const p=G.p;$('vxsave-msg').textContent=G.mp?'Online, your character saves on the server.':'Stage '+G.stage+' · Level '+p.lvl+' · '+Math.floor(p.gold)+' gold';vxSaveEl.hidden=false;vxSaveEl.querySelector('[data-v="1"]').focus()}
function vxSaveClose(yes){if(!vxSaveEl)return;vxSaveEl.hidden=true;try{canvas.focus&&canvas.focus()}catch(e){}if(!yes||!G)return;
  if(G.mp){G.banner={t:2.5,a:'Progress saved',b:'Your character is saved on the server'};return}
  if(G.swarm||G.story||G.demo){G.banner={t:2.5,a:'Not saved',b:'This mode does not save here'};return}
  writeSave();G.banner={t:2.5,a:'Progress saved',b:'Stage '+G.stage+' · Level '+G.p.lvl};sfx('ping')}
/* A short label standing over a prop, on its own upright card */
function vxLabel(o,text,dy,col){vxActor(o,e=>{ctx.save();ctx.font='700 12px "Alegreya",serif';ctx.textAlign='center';ctx.lineWidth=3;ctx.strokeStyle='#181310';ctx.strokeText(text,e.x,e.y-dy);ctx.fillStyle=col;ctx.fillText(text,e.x,e.y-dy);ctx.restore()})}
/* Moving blocks for the voxel view: W3.blocks takes [x,y,z,size,colour,glow] per block, rebuilt each frame */
const vxB=(x,y,z,s,c,g)=>{if(s>.3)W3.blocks.push(x,y,z,s,c,g?1:0)};
const rgbHex=s=>{const a=String(s||'200,200,200').split(',').map(Number);return((a[0]&255)<<16)|((a[1]&255)<<8)|(a[2]&255)};
const vxFr=v=>v-Math.floor(v);
/* puffs or bubbles rising from a spot: n blocks over radius r, each rising `rise` units and shrinking as it goes */
function vxPuffs(x,y,r,n,col,glow,speed,rise,size){if(reduced)n=Math.ceil(n/2);for(let i=0;i<n;i++){const u=vxFr(G.t*speed+i/n+vxFr(x*.013)),a=i*2.4+x*.01,R=r*Math.sqrt(vxFr(i*.618+.3));
  vxB(x+Math.cos(a)*R,y+Math.sin(a)*R,2+u*rise,size*(1-u*.6),col,glow)}}
/* Stage hazards stand up as blocks over their flat 2D area: toxin and spore clouds drift and rise, burning ground
   flickers with flames, pools bubble; they shrink away as the hazard runs out */
function vxHazard(h){const q=clamp(h.t/1.2,0,1),t=G.t,R=h.r||40;if(q<=0)return;
  if(h.fire){const n=Math.round(clamp(R/4.5,8,30)*(reduced?.5:1));for(let i=0;i<n;i++){const u=vxFr(t*1.4+i*.29),a=i*2.39996,rr=R*.85*Math.sqrt(vxFr(i*.618+.2));
      vxB(h.x+Math.cos(a)*rr,h.y+Math.sin(a)*rr,u*24,(9-u*6)*q,u<.3?0xffe080:u<.65?0xff8a30:0xc83a1a,1)}return}
  const col=rgbHex(h.col),dark=((((col>>16)&255)*.7)<<16)|((((col>>8)&255)*.7)<<8)|((col&255)*.7|0),n=Math.round(clamp(R/5.5,10,28)*(reduced?.5:1));
  for(let i=0;i<n;i++){const u=vxFr(t*.35+i*.37),a=i*2.39996+t*.3,rr=R*.85*Math.sqrt(vxFr(i*.618+.1)),s=(8+(i%3)*3)*(1-u*.5)*q;
    vxB(h.x+Math.cos(a)*rr,h.y+Math.sin(a)*rr,3+u*26,s,i%2?col:dark,i%3===0)}}
/* ---- Phase 4: weapons and basic attacks in blocks ----
   Shots fly at chest height (a shot's y is drawn 23 units above its ground track in 2D, as it leaves the hand), so the
   voxel view puts the ground point back under it and raises the blocks. Each kind has its own block shape; tiers,
   piercing and push add rings and streaks, as the 2D ornaments do. */
/* VX_CHEST: shots start 24 above the feet in the 2D rules, so their ground track is y+VX_CHEST. VX_HAND: the height of
   a voxel hero's hand held out in front (shoulders are at 28×1.55≈43), where shots, muzzle flashes, charges and beams
   start (owner request 2026-12-01: they sat at hip height). */
const VX_CHEST=23,VX_HAND=38,HEX=c=>rgbHex(c||'255,200,120');
const vxLine=(x,y,z,dx,dy,n,step,s0,s1,col,glow,dz=0)=>{for(let i=0;i<n;i++){const k=n>1?i/(n-1):0;vxB(x-dx*i*step,y-dy*i*step,z-dz*i*step-(s0+(s1-s0)*k)/2,s0+(s1-s0)*k,typeof col==='function'?col(k):col,glow)}};
/* Every hero's own shot, beam and spell (owner request 2026-12-02): s.hs names who fired. Sage, Falcon EX and the Gunslinger keep the
   look they were designed with, and so do charged shots and enemies. o: position, direction (dx,dy), sideways (px,py), colour c,
   size k (the Q spell is larger) and time t. */
const VX_SHOT={
 // a brass round with a hot tail and a curl of smoke
 Detective(o){vxB(o.x,o.y,o.z-2.4*o.k,4.8*o.k,0xfff6d8,1);vxLine(o.x-o.dx*4.5*o.k,o.y-o.dy*4.5*o.k,o.z,o.dx,o.dy,7,4.4*o.k,4.2*o.k,1,o.c,1);for(let i=1;i<4;i++)vxB(o.x-o.dx*(18+i*9)*o.k,o.y-o.dy*(18+i*9)*o.k,o.z+i*1.4,2.6-i*.4,0xb8b0a4,0)},
 // a long arrow with leaf-green feathers and leaves falling off it
 Ranger(o){vxB(o.x+o.dx*3,o.y+o.dy*3,o.z-2,4*o.k,0xf2f6ff,1);vxLine(o.x,o.y,o.z,o.dx,o.dy,10,2.7*o.k,2.2,2,0x9a6c3c,0);for(const s of[-1,1])for(let i=0;i<3;i++)vxB(o.x-o.dx*(22+i*3)*o.k+o.px*s*(1.5+i),o.y-o.dy*(22+i*3)*o.k+o.py*s*(1.5+i),o.z,2.6,o.c,1);for(let i=0;i<3;i++){const u=vxFr(o.t*2+i/3);vxB(o.x-o.dx*(26+u*26)+o.px*Math.sin(o.t*9+i*2)*5,o.y-o.dy*(26+u*26)+o.py*Math.sin(o.t*9+i*2)*5,o.z-u*8,2.6*(1-u)+.6,o.c,0)}},
 // a ray-gun bolt: a hard zigzag of current
 Inventor(o){vxB(o.x,o.y,o.z-3.4*o.k,6.8*o.k,0xeafffb,1);for(let i=0;i<9;i++){const s=((i+Math.floor(o.t*24))%2?1:-1)*(2+i*.45)*o.k;vxB(o.x-o.dx*i*4.4*o.k+o.px*s,o.y-o.dy*i*4.4*o.k+o.py*s,o.z-1.6,3.6-i*.26,i%3?o.c:0xffffff,1)}},
 // a little ghost: round head, two dark eyes and a wavering tail
 Phantom(o){const b=o.k;vxB(o.x,o.y,o.z-5*b,10*b,0xdfffef,1);for(const s of[-1,1])vxB(o.x+o.dx*4.6*b+o.px*s*2.4*b,o.y+o.dy*4.6*b+o.py*s*2.4*b,o.z,2.2*b,0x0a2018,0);for(let i=1;i<8;i++){const w=Math.sin(o.t*11-i*.9)*i*.9;vxB(o.x-o.dx*i*5*b+o.px*w,o.y-o.dy*i*5*b+o.py*w,o.z-4+i*.4,(8-i*.9)*b,o.c,1)}},
 // a fireball that licks and sheds embers
 Pyromancer(o){const b=o.k,fl=1+.16*Math.sin(o.t*31);vxB(o.x,o.y,o.z-4*b,7.4*b,0xfff2b0,1);vxB(o.x-o.dx*3*b,o.y-o.dy*3*b,o.z-5.4*b*fl,10*b*fl,0xffa030,1);for(let i=0;i<9;i++){const u=vxFr(o.t*3.2+i/9),w=Math.sin(i*2.3)*6*u;vxB(o.x-o.dx*(6+u*34)*b+o.px*w,o.y-o.dy*(6+u*34)*b+o.py*w,o.z-3+u*11,(6.4*(1-u)+.8)*b,u<.35?0xffd060:u<.7?0xff7a20:0xb8301a,1)}},
 // a clock face turning as it flies: twelve marks and two hands
 Chronomancer(o){const R=9*o.k;vxB(o.x,o.y,o.z-2,4*o.k,0xffffff,1);for(let i=0;i<12;i++){const a=i*TAU/12+o.t*1.5;vxB(o.x+Math.cos(a)*R,o.y+Math.sin(a)*R,o.z-1.2,i%3?2:3.4,i%3?o.c:0xfff0b0,1)}for(const [w,l] of[[9,R*.8],[-3,R*.55]]){const a=o.t*w;for(let d=2.4;d<l;d+=2.2)vxB(o.x+Math.cos(a)*d,o.y+Math.sin(a)*d,o.z,1.8,0xfff0b0,1)}for(let i=1;i<5;i++)vxB(o.x-o.dx*(R+i*6),o.y-o.dy*(R+i*6),o.z-1,3-i*.5,o.c,1)},
 // a hole in the air with light spiralling into it
 Voidwalker(o){const b=o.k;vxB(o.x,o.y,o.z-5*b,10*b,0x0c0418,0);for(let i=0;i<14;i++){const u=vxFr(o.t*1.4+i/14),a=i*2.4+o.t*7+u*5,r=(15*(1-u)+5)*b;vxB(o.x+Math.cos(a)*r,o.y+Math.sin(a)*r,o.z-1+Math.sin(a)*2,2+u*1.6,i%4?o.c:0xf0e0ff,1)}vxLine(o.x-o.dx*9*b,o.y-o.dy*9*b,o.z,o.dx,o.dy,5,6*b,5*b,1,0x4a1a8a,1)},
 // a dense ball dragging stones round it
 'Gravity Mage'(o){const b=o.k;vxB(o.x,o.y,o.z-4.5*b,9*b,0x2a1238,0);vxB(o.x,o.y,o.z-2.5*b+4*b,4*b,o.c,1);for(let i=0;i<5;i++){const a=o.t*5+i*TAU/5;vxB(o.x+Math.cos(a)*13*b,o.y+Math.sin(a)*13*b,o.z-2+Math.sin(a+o.t)*4,4*b,0x8a8296,0)}for(let i=0;i<10;i++){const a=-o.t*8+i*TAU/10,r=9*b*(1-.25*Math.sin(o.t*12));vxB(o.x+Math.cos(a)*r,o.y+Math.sin(a)*r,o.z-6*b,1.8,o.c,1)}},
 // three cards fanned and flipping
 Illusionist(o){const fl=Math.floor(o.t*14)%2;for(const s of[-1,0,1]){const cx=o.x+o.px*s*6.5*o.k-o.dx*Math.abs(s)*5,cy=o.y+o.py*s*6.5*o.k-o.dy*Math.abs(s)*5,w=(fl+s)&1;for(let j=0;j<3;j++)vxB(cx,cy,o.z-5*o.k+j*3.6*o.k,3.8*o.k,w?0xfaf4e6:(j===1?0xfaf4e6:0xc81f3a),0)}for(let i=1;i<6;i++)vxB(o.x-o.dx*(6+i*6)+o.px*Math.sin(o.t*10+i)*6,o.y-o.dy*(6+i*6)+o.py*Math.sin(o.t*10+i)*6,o.z+Math.sin(i*3+o.t*6)*4,2.8-i*.35,i%2?o.c:0xffffff,1)},
 // a spinning hook blade
 Vigilante(o){const a0=o.t*22;for(let i=0;i<11;i++){const a=a0+i*.3,r=(11-i*.25)*o.k;vxB(o.x+Math.cos(a)*r,o.y+Math.sin(a)*r,o.z-2,(i<3?4.6:3.4)*o.k,i<3?0xffffff:i<7?0xd8dce6:o.c,i<3?1:0)}vxB(o.x,o.y,o.z-2,3,o.c,1);for(let i=1;i<5;i++)vxB(o.x-o.dx*(10+i*6),o.y-o.dy*(10+i*6),o.z-1,3-i*.5,o.c,1)},
 // a golden shield of light, edge first
 Guardian(o){const b=o.k;for(let j=0;j<5;j++){const w=[5,6,6,4,2][4-j];for(let i=-w;i<=w;i+=2.6)vxB(o.x+o.px*i*b,o.y+o.py*i*b,o.z-8*b+j*4*b,3*b,Math.abs(i)>w-2.6||j===4||j===0?0xfff6d0:o.c,1)}vxLine(o.x-o.dx*5,o.y-o.dy*5,o.z,o.dx,o.dy,6,6,5*b,1,o.c,1)},
 // a burst of water
 Firefighter(o){for(let i=0;i<12;i++){const u=vxFr(o.t*2.6+i/12),w=Math.sin(i*2.1)*9*u;vxB(o.x+o.dx*(6-u*34)*o.k+o.px*w,o.y+o.dy*(6-u*34)*o.k+o.py*w,o.z+Math.sin(u*3.1)*6-3-u*5,(6.6*(1-u)+1.4)*o.k,i%3?o.c:0xf0fbff,1)}vxB(o.x+o.dx*4,o.y+o.dy*4,o.z-4*o.k,7.6*o.k,0xdff4ff,1)},
 // a baseball with stitches and a star trail
 Prodigy(o){const b=o.k;vxB(o.x,o.y,o.z-5*b,10*b,0xfdfaf2,0);for(let i=0;i<6;i++){const a=o.t*14+i*TAU/6;vxB(o.x+Math.cos(a)*5.4*b,o.y+Math.sin(a)*5.4*b,o.z+Math.sin(a*2)*2.4*b,2,0xd8283c,0)}for(let i=1;i<7;i++){const s=i%2?1:-1;vxB(o.x-o.dx*(8+i*6)+o.px*s*i*.9,o.y-o.dy*(8+i*6)+o.py*s*i*.9,o.z,4-i*.45,i%2?o.c:0xfff0a0,1)}},
 // three claw marks side by side
 Beastmaster(o){for(const s of[-1,0,1])for(let i=0;i<7;i++){const cv=(i-3)*(i-3)*.28;vxB(o.x+o.px*s*6.5*o.k-o.dx*(i*3.6+cv)*o.k+o.dx*(s?0:4),o.y+o.py*s*6.5*o.k-o.dy*(i*3.6+cv)*o.k+o.dy*(s?0:4),o.z-2+(3-Math.abs(i-3)),(4.4-i*.4)*o.k,i<2?0xffffff:o.c,1)}},
 // a cross of light
 Exorcist(o){const b=o.k;for(let j=-2;j<=3;j++)vxB(o.x,o.y,o.z+j*3.8*b-2,4*b,j===1?0xffffff:o.c,1);for(const s of[-2,-1,1,2])vxB(o.x+o.px*s*3.8*b,o.y+o.py*s*3.8*b,o.z+3.8*b-2,4*b,o.c,1);for(let i=1;i<6;i++)vxB(o.x-o.dx*i*7,o.y-o.dy*i*7,o.z-1+Math.sin(o.t*8+i)*3,3-i*.4,0xfff6d0,1)},
 // a whirl of leaves round a seed
 Druid(o){vxB(o.x,o.y,o.z-3*o.k,6*o.k,0xe8ffc8,1);for(let i=0;i<12;i++){const a=o.t*8+i*1.9,r=(6+i*.7)*o.k,b=i*3;vxB(o.x-o.dx*b+o.px*Math.cos(a)*r,o.y-o.dy*b+o.py*Math.cos(a)*r,o.z+Math.sin(a)*r*.6,3.8-i*.16,i%3===0?0xf2c860:i%3===1?o.c:0x4f9a3c,i%3===1?1:0)}},
 // a straight red laser bolt
 Cyborg(o){vxLine(o.x+o.dx*6,o.y+o.dy*6,o.z,o.dx,o.dy,11,3.4*o.k,3.4*o.k,3*o.k,k=>k<.5?0xffffff:o.c,1);for(const s of[-1,1])vxLine(o.x+o.px*s*4*o.k,o.y+o.py*s*4*o.k,o.z,o.dx,o.dy,7,4.4,1.8,1,o.c,1)}};
/* Beams: two strands of the hero's colour wind along the light, with their own small sign running down it */
const VX_BEAM={Chronomancer:'ring',Voidwalker:'ring','Gravity Mage':'ring',Exorcist:'cross',Guardian:'cross',Druid:'leaf',Ranger:'leaf',Pyromancer:'flame',Firefighter:'flame',Phantom:'flame',Illusionist:'card',Inventor:'zig',Cyborg:'zig'};
function vxBeamFx(p){const b=p.beam;if(!b||reduced)return;const ca=Math.cos(b.a),sa=Math.sin(b.a),px=-sa,py=ca,x0=p.x+ca*18,y0=p.y+sa*18,L=b.len*(b.ext||0),c=HEX(b.col||spellCol(p.char,'orb')),t=G.t,m=p.char==='Sage'?'':VX_BEAM[p.char]||'';
  for(let d=6;d<L;d+=11){const q=d*.07-t*16;for(const s of[0,Math.PI]){const w=Math.sin(q+s)*11;vxB(x0+ca*d+px*w,y0+sa*d+py*w,VX_HAND-1.5+Math.cos(q+s)*9,3.4,s?0xffffff:c,1)}}
  if(m)for(let d=(t*260)%64;d<L;d+=64){const x=x0+ca*d,y=y0+sa*d,z=VX_HAND;
    if(m==='ring')for(let i=0;i<12;i++){const a=i*TAU/12;vxB(x+px*Math.cos(a)*17,y+py*Math.cos(a)*17,z+Math.sin(a)*17,3,c,1)}
    else if(m==='cross'){for(let j=-2;j<=2;j++)vxB(x,y,z+j*4,4,0xfff6d0,1);for(const s of[-1,1])vxB(x+px*s*4,y+py*s*4,z+4,4,0xfff6d0,1)}
    else if(m==='leaf')for(let i=0;i<4;i++){const a=t*7+i*TAU/4;vxB(x+px*Math.cos(a)*15,y+py*Math.cos(a)*15,z+Math.sin(a)*13,4,i%2?c:0x4f9a3c,0)}
    else if(m==='flame')for(let i=0;i<5;i++){const u=vxFr(t*3+i/5);vxB(x+px*Math.sin(i*2)*9,y+py*Math.sin(i*2)*9,z+u*20,5*(1-u)+1,u<.5?0xffffff:c,1)}
    else if(m==='card')for(let j=0;j<3;j++)vxB(x+px*14,y+py*14,z-4+j*3.8,4,j===1?0xc81f3a:0xfaf4e6,0);
    else if(m==='zig')for(let i=0;i<6;i++)vxB(x-ca*i*4+px*(i%2?9:-9),y-sa*i*4+py*(i%2?9:-9),z,3.2,c,1)}}
function vxShot(s){const own=s.from==='p'&&s.hs&&VX_SHOT[s.hs];if(own){const a=Math.atan2(s.vy,s.vx),lift=thrownLift(s)||0,tier=Math.max(0,Math.min(5,s.tier||0)),o={x:s.x,y:s.y+VX_CHEST,z:VX_HAND+lift*.4,dx:Math.cos(a),dy:Math.sin(a),px:-Math.sin(a),py:Math.cos(a),c:HEX(s.col),k:(s.fx==='comet'?1.45:1)*(1+tier*.07),t:G.t+(s.id||0)*.37};
    ctx.fillStyle='rgba(10,14,20,.22)';ctx.beginPath();ctx.ellipse(o.x,o.y,7,3.4,0,0,TAU);ctx.fill();own(o);
    if(tier){const ac=tier>=5?0xffbe5a:tier>=3?0x9bb4ff:0x82e1ff,n=2+tier*2,r=13+tier*1.6;for(let i=0;i<n;i++){const q=o.t*(4+tier)+i*TAU/n;vxB(o.x+Math.cos(q)*r,o.y+Math.sin(q)*r,o.z-1,1.8+tier*.2,ac,1)}}return}
  const f=s.fx||'bullet',a=Math.atan2(s.vy,s.vx),dx=Math.cos(a),dy=Math.sin(a),lift=thrownLift(s)||0,x=s.x,y=s.y+VX_CHEST,z=VX_HAND+lift,c=HEX(s.col),big=(s.big?1.6:1)*(s.from==='p'?1.25:1),t=G.t;
  // thrown and lobbed shots keep their shadow on the ground track
  if(lift>0||s.hopT||s.lob){ctx.fillStyle='rgba(10,14,20,.28)';ctx.beginPath();ctx.ellipse(x,y,7+lift*.04,3,0,0,TAU);ctx.fill()}
  if(f==='bullet'||f==='tracer'||f==='pellet'){const n=f==='tracer'?9:f==='pellet'?3:5;vxB(x,y,z-2*big,4*big,0xffffff,1);vxLine(x-dx*4,y-dy*4,z,dx,dy,n+1,4,3.4*big,1.2,c,1)}
  else if(f==='arrow'){vxB(x,y,z-1.4,2.8,0xc8ccd4,0);vxLine(x-dx*3,y-dy*3,z,dx,dy,7,2.4,1.6,1.6,0x8a6a40,0);vxB(x-dx*20,y-dy*20,z-1,2.4,0xeeeae0,0)}
  else if(f==='wind'){for(let i=-2;i<=2;i++){const k=i*.42,r=9*big;vxB(x+Math.cos(a+k)*r-dx*6,y+Math.sin(a+k)*r-dy*6,z-2,3*big,i?c:0xffffff,1)}vxLine(x-dx*10,y-dy*10,z,dx,dy,4,5,2,1,c,1)}
  else if(f==='card'){vxB(x,y,z-2,4,(Math.floor(t*12)%2)?0xeeeae0:0xa01818,0);vxB(x-dx*6,y-dy*6,z-1,2,c,1)}
  else if(f==='flask'){vxB(x,y,z-3,6,c,0);vxB(x,y,z+3,2.4,0xd8d4c8,0);vxB(x-dx*7,y-dy*7,z-1,2,c,1)}
  else if(f==='shard'){vxLine(x,y,z,dx,dy,4,3.5,4,1.6,c,1)}
  else if(f==='flash'){vxB(x,y,z-4,8*big,0xffffff,1);vxB(x,y,z-5,10*big,c,1)}
  else{// orb, arcane, comet, plasma, ember, skull: a glowing core, little blocks circling it and a fading trail
    const R=(f==='comet'?8:6)*big;vxB(x,y,z-R/2,R,f==='skull'?0xe4dcc4:c,1);
    for(let i=0;i<3;i++){const q=t*7+i*TAU/3;vxB(x+Math.cos(q)*R*.95,y+Math.sin(q)*R*.95,z-1+Math.sin(q*1.3)*2,2,0xffffff,1)}
    vxLine(x-dx*R,y-dy*R,z,dx,dy,f==='comet'?6:3,R*.7,R*.6,R*.2,c,1)}
  if(s.piercing)vxLine(x-dx*8,y-dy*8,z,dx,dy,reduced?3:7,4,1.6,.8,0x87ebff,1);
  if(s.vpush||s.kb){const r=8*big;for(let i=0;i<4;i++){const q=t*9+i*TAU/4;vxB(x+Math.cos(q)*r,y+Math.sin(q)*r,z-1,1.8,0xeef6ff,1)}}
  const tier=s.from==='p'?Math.max(0,Math.min(5,s.tier||0)):0;
  if(tier){const ac=tier>=5?0xffbe5a:tier>=3?0x9bb4ff:0x82e1ff,n=2+tier*2,r=7+tier*1.6;for(let i=0;i<n;i++){const q=t*(4+tier)+i*TAU/n;vxB(x+Math.cos(q)*r,y+Math.sin(q)*r,z-1+Math.sin(q*2)*1.5,1.6+tier*.2,ac,1)}}}
/* Muzzle flash, spell ring and Rapid fire for a voxel hero, and its melee swing as a fan of blocks at chest height */
const VX_SWING={axe:0xff7832,cleaver:0xf04646,bat:0xffdc82,knife:0xc8f0ff,sword:0xbe6eff,scythe:0x6effaa,hammer:0xffaa46,trident:0x6ee6ff,spear:0xfff0be,fists:0xffffff,shield:0xffde78};
function vxAttackFx(p){if(reduced||p.deadT>0)return;vxBeamFx(p);const face=p.face||0,c=Math.cos(face),sn=Math.sin(face),hx=p.x+c*22,hy=p.y+sn*22,kind=attackKind(p);
  if(p.atkT>0){const q=1-p.atkT/(p.atkDur||.3);
    if(kind==='shoot'&&q<.4){const k=1-q/.4,mx=hx+c*10,my=hy+sn*10;vxB(mx,my,VX_HAND-3*k,6*k+1,0xfffad2,1);for(const o of [-.5,0,.5])vxB(mx+Math.cos(face+o)*9*k,my+Math.sin(face+o)*9*k,VX_HAND-1,2.6*k+.6,0xffbe50,1)}
    else if(kind==='spell'){const col=HEX(spellCol(p.char,'orb')),r=7+4*Math.sin(q*Math.PI);for(let i=0;i<6;i++){const a=G.t*6+i*TAU/6;vxB(hx+Math.cos(a)*r,hy+Math.sin(a)*r,VX_HAND+1+Math.sin(a)*r*.4,1.8,col,1)}}}
  if(p.swing>0){const q=1-p.swing/.17,arc=p.swingArc||1.1,st=(p.swingA||face)-arc,en=st+2*arc*q,a0=st+Math.max(0,q-.45)*2*arc,R=(p.swingR||60)*.9,col=VX_SWING[p.weapon]||0xe6f0ff,n=Math.max(3,Math.round((en-a0)*R/5));
    for(let i=0;i<=n;i++){const a=a0+(en-a0)*i/n,tip=i===n;for(const rr of [R*.95,R*.72]){vxB(p.x+Math.cos(a)*rr,p.y+Math.sin(a)*rr,VX_HAND-5.5+(tip?-1:0),tip?5:3.2*(.5+.5*i/n),tip?0xffffff:col,1)}}}
  // Rapid fire: after two seconds of steady shots, a hot glow circles the gun hand and embers fly off it
  if(p.streakOn&&G.t-(p.lastShot||-9)<STREAK.gap){for(let i=0;i<6;i++){const a=G.t*9+i*TAU/6;vxB(hx+Math.cos(a)*9,hy+Math.sin(a)*9,VX_HAND-2+Math.sin(a*2)*4,3.4,i%2?0xffe08a:0xff8a30,1)}vxB(hx,hy,VX_HAND-2,4,0xfff2c0,1);
    for(let i=0;i<3;i++){const u=vxFr(G.t*2.5+i/3);vxB(hx-c*u*16,hy-sn*u*16,VX_HAND+u*18,3.4*(1-u)+.8,0xffc040,1)}}}
/* ---- Phase 5: quick attacks (hold to charge) in blocks ----
   The tier ring (blue, green, red: TIER_COL) lies around the feet as a ring of blocks that pulses, with sparks rising
   from it at green and red. Marksmen see the fan of the coming charged shot as marching dotted blocks at chest height,
   with a ring at the hand once it is ready; everyone else gathers a glowing core at the hand while sparks are drawn in.
   Letting go throws a burst of blocks in the tier's colour. Same thresholds and timing as the 2D charge (CHARGE). */
const VX_CHG=new WeakMap();
function vxChargeFx(p,face,c,sn){let m=VX_CHG.get(p);if(!m){m={chg:0,tier:0,burst:null};VX_CHG.set(p,m)}
  const k=p.chg||0,t=p.chgTier||0,tm=G.t;
  // the release burst: blocks flying out in the tier colour (white-gold for an untiered release)
  if(m.chg>=CHARGE.min&&k<=0){m.burst={t0:tm,tier:m.tier,x:p.x+c*18,y:p.y+sn*18}}m.chg=k;m.tier=t;
  if(m.burst){const b=m.burst,u=(tm-b.t0)/.35;if(u>=1)m.burst=null;else{const col=b.tier?rgbHex(TIER_COL[b.tier]):0xfff0b4,n=10+b.tier*4;
    for(let i=0;i<n;i++){const a=i*TAU/n+b.t0,r=6+u*(26+b.tier*10);vxB(b.x+Math.cos(a)*r,b.y+Math.sin(a)*r,VX_HAND-2+Math.sin(i*1.7)*6*u,(3.6+b.tier*.4)*(1-u)+.4,i%3?col:0xffffff,1)}}}
  vxAuraRing(p,k,t);
  if(k<=0||p.beam)return;
  const hx=p.x+c*20,hy=p.y+sn*20;
  if(shotUser(p)){// marksmen: the fan of the coming shot, marching dots, and a ring at the hand once it is ready
    const C=CHARGED_SHOT[p.weapon]||CHARGED_SHOT.pistol,ok=k>=CHARGE.min,L=(C.flash?C.flash.range:Math.min(260,C.sp*(C.life||.5)))*(.35+.65*k),n=C.flash?5:Math.max(1,Math.min(C.n,7)),sp=C.flash?C.flash.arc*2:C.spread,off=reduced?0:(tm*30)%12;
    for(let i=0;i<n;i++){const a=face+(n>1?-sp/2+sp*i/(n-1):0),ca=Math.cos(a),sa=Math.sin(a);for(let d=12+off;d<L;d+=12)vxB(hx+ca*d,hy+sa*d,VX_HAND-2,ok?2:1.4,ok?0xffe9a0:0xb8a878,1)}
    if(ok)for(let i=0;i<8;i++){const a=i*TAU/8+tm*8;vxB(hx+Math.cos(a)*9,hy+Math.sin(a)*9,VX_HAND-2+Math.sin(a)*3,1.8,0xffe9a0,1)}
    vxB(hx,hy,VX_HAND-2-(3+3*k)/2,3+3*k,0xfffadc,1);return}
  // everyone else: a glowing core at the hand, a turning ring when ready, sparks drawn in
  const col=rgbHex(spellCol(p.char,'orb')),R=3+10*k+(reduced?0:Math.sin(tm*18)*1.5);
  vxB(hx,hy,VX_HAND-R*.35,R*.7,0xffffff,1);vxB(hx,hy,VX_HAND-R*.55,R*1.1,col,1);
  if(k>=CHARGE.min)for(let i=0;i<10;i++){const a=i*TAU/10+tm*8;vxB(hx+Math.cos(a)*(R+6),hy+Math.sin(a)*(R+6),VX_HAND+Math.sin(a*2)*2,1.8,col,1)}
  if(!reduced)for(let i=0;i<6;i++){const q=vxFr(tm*3+i/6),a=i*2.1+tm,d=40*(1-q)+6;vxB(hx+Math.cos(a)*d,hy+Math.sin(a)*d,VX_HAND+(1-q)*10*Math.sin(i),1.6+q,col,1)}}
/* The aura at the feet, in the hero's own colours (their spell colour inside, the tier colour outside once charged):
   while charging, an inner ring of the hero's colour turns one way and waves up and down, an outer ring in the tier's
   colour (blue, green, red) turns the other way and pulses, and motes of the hero's colour rise faster as the charge
   grows; each attack sends a short ripple of the hero's colour out from the feet. */
const VX_AURA=new WeakMap();
function vxAuraRing(p,k,t){const tm=G.t,col=rgbHex(spellCol(p.char,'orb')),lite=((Math.min(255,((col>>16)&255)+90))<<16)|((Math.min(255,((col>>8)&255)+90))<<8)|Math.min(255,(col&255)+90);
  let a=VX_AURA.get(p);if(!a){a={atk:0,rip:-9};VX_AURA.set(p,a)}const at=p.atkT||0;if(at>a.atk+.01)a.rip=tm;a.atk=at;
  if(k<=0||p.beam)return;
  if(t&&k>=1){const tc=rgbHex(TIER_COL[t]),pul=reduced?0:Math.sin(tm*(6+t*3))*.5+.5,R=20+t*6+pul*3,n=26+t*4;
    for(let i=0;i<n;i++){const q=i*TAU/n-tm*(.9+t*.35);vxB(p.x+Math.cos(q)*R,p.y+Math.sin(q)*R,.4,2.2+t*.5+pul*1.2,i%4?tc:0xffffff,1)}
    // red: a crown of short flames standing on the outer ring
    if(t>=3&&!reduced)for(let i=0;i<8;i++){const q=i*TAU/8-tm*1.6,u=vxFr(tm*2+i/8);vxB(p.x+Math.cos(q)*R,p.y+Math.sin(q)*R,1+u*10,3*(1-u)+.8,u<.5?0xffe080:tc,1)}}
}
/* ---- Phase 6: abilities and forms ----
   In 2D, ability markers and effects show height by moving up the screen (a target cross 30 up, the heal cross 82 up,
   shots at hand height, lobbed orbs arcing, a meteor falling from 320 up). On the voxel ground that turns into a sideways
   shift, so here the flat parts (rings, zones) stay on the ground layer and every part with height is built from
   blocks at its real height. Drawing only. */
const VXC=c=>typeof c==='string'&&c[0]==='#'?parseInt(c.slice(1,7),16)||0xffdc96:rgbHex(c||'255,220,150');
function vxRingFlat(x,y,r,col,o,dash){ctx.save();ctx.lineWidth=2;ctx.setLineDash(dash?[6,6]:[]);ctx.lineDashOffset=reduced?0:-G.t*19;ctx.strokeStyle='rgba('+col+','+o+')';ctx.fillStyle='rgba('+col+','+(o*.14)+')';ctx.beginPath();ctx.ellipse(x,y,r,r*.55,0,0,TAU);ctx.fill();ctx.stroke();ctx.restore()}
/* a dotted line of blocks between two points in the air */
function vxDots(x0,y0,z0,x1,y1,z1,step,size,col,arc){const d=Math.hypot(x1-x0,y1-y0,z1-z0),n=Math.max(1,Math.floor(d/step)),off=reduced?0:vxFr(G.t*1.5);
  for(let i=0;i<n;i++){const u=(i+off)/n;vxB(x0+(x1-x0)*u,y0+(y1-y0)*u,z0+(z1-z0)*u+(arc?Math.sin(u*Math.PI)*arc:0)-size/2,size,col,1)}}
/* a reticle floating over a target: a turning ring of blocks with four ticks */
function vxReticle(x,y,z,col,R){const sp=reduced?0:G.t*2.4;for(let i=0;i<16;i++){const a=i*TAU/16+sp;vxB(x+Math.cos(a)*R,y+Math.sin(a)*R,z,3,col,1)}for(let i=0;i<4;i++){const a=i*TAU/4-sp;vxB(x+Math.cos(a)*(R+6),y+Math.sin(a)*(R+6),z,3,0xffffff,1)}}
function vxAbility(q,ab){const a=q.abil,c=q.abilCast,col=ab.col,cx=VXC(col),mine=q===G.p,face=q.face||0,hx=q.x+Math.cos(face)*18,hy=q.y+Math.sin(face)*18;
  if(a){
    if(a.aim==='foe'){vxReticle(a.x,a.y,40,cx,18);vxDots(hx,hy,24,a.x,a.y,34,10,1.6,cx)}
    else if(a.aim==='grab')vxRingFlat(a.x,a.y,20,col,.8);
    else if(a.aim==='ally'){const z=70+(reduced?0:Math.sin(G.t*3)*3);vxB(a.x,a.y,z,4,cx,1);for(const k of [-1,1]){vxB(a.x,a.y,z+k*5,4,cx,1);vxB(a.x+k*3.5,a.y-k*3.5,z,4,cx,1);vxB(a.x-k*3.5,a.y+k*3.5,z,4,cx,1)}vxB(a.x,a.y,z+10,4,cx,1);vxRingFlat(a.x,a.y,24,col,.7)}
    else if(a.aim==='spot'){const pt=mine?clampRange(q,abilAim(q),ab.range):a;vxRingFlat(pt.x,pt.y,ab.r,col,.85,true);vxRingFlat(q.x,q.y,ab.range,col,.16)}
    else if(a.aim==='line'){let ang=a.a;if(mine){const m=abilAim(q);ang=Math.atan2(m.y-q.y,m.x-q.x)}const k=abilCharge(a,ab);vxDots(q.x,q.y,24,q.x+Math.cos(ang)*ab.len,q.y+Math.sin(ang)*ab.len,24,9,1.6+k*2.4,cx)}
    else{const k=abilCharge(a,ab),pulse=.5+.5*Math.sin(G.t*5);
      if(ab.fx==='brace')vxRingFlat(q.x,q.y,ab.r,col,.55+.3*pulse);else if(ab.fx==='roar')vxRingFlat(q.x,q.y,ab.r*(.4+.6*pulse),col,.4);else if(ab.fx==='push')vxRingFlat(q.x,q.y,ab.r+ab.grow*k,col,.5+.4*k,k<1);
      else if(ab.fx==='decoy'){W3.heroes.push(Object.assign(vxHeroOf(q),{key:'decoy:'+q.char,x:a.x,y:a.y,face:Math.PI/4,anim:'idle',ghost:.45,blink:false,dome:null,sink:false}));vxRingFlat(a.x,a.y,ab.r,col,.35,true)}
      else if(ab.fx==='blitz'&&q.moving){const h=vxHeroOf(q);for(let i=1;i<4;i++)W3.heroes.push(Object.assign({},h,{key:'blitz'+i+':'+h.key,x:q.x-Math.cos(q.moveA||0)*i*14,y:q.y-Math.sin(q.moveA||0)*i*14,ghost:.25/i,blink:false,dome:null}))}
      else if(ab.fx==='titan'){vxRingFlat(q.x,q.y,40,col,.4+.3*pulse);if(!reduced)for(let i=0;i<10;i++){const u=vxFr(G.t*.9+i/10),an=i*2.4;vxB(q.x+Math.cos(an)*30,q.y+Math.sin(an)*30,u*60,3*(1-u)+.6,cx,1)}}
      else if(ab.fx==='dual'){// Dual Guns: a purple aura, two rings turning opposite ways and motes rising round the body
        vxRingFlat(q.x,q.y,26+3*pulse,col,.55,true);vxRingFlat(q.x,q.y,40+5*pulse,col,.25,true);if(!reduced)for(let i=0;i<10;i++){const u=vxFr(G.t*.9+i/10),an=i*2.4-G.t*1.4,R=14+(i%3)*7;vxB(q.x+Math.cos(an)*R,q.y+Math.sin(an)*R,u*58,2.4*(1-u)+.6,i%3?cx:0xffffff,1)}}
      else if(ab.fx==='raise'){vxRingFlat(q.x,q.y,ab.r,col,.2+.1*pulse,true);if(!reduced)for(let i=0;i<8;i++){const u=vxFr(G.t*.6+i/8),an=i*2.4+G.t*.5,R=ab.r*.25+(i%3)*20;vxB(q.x+Math.cos(an)*R,q.y+Math.sin(an)*R,u*40,2.6*(1-u)+.5,cx,1)}}
      else if(ab.fx==='timefield'){vxTimeWall(q.x,q.y,ab.r*.35*(.6+.4*pulse),cx)}
      else if(ab.fx==='vanish'||ab.fx==='shade'){if(!reduced)for(let i=0;i<8;i++){const u=vxFr(G.t*.7+i/8),an=i*2.4+G.t;vxB(q.x+Math.cos(an)*16,q.y+Math.sin(an)*16,u*50,3*(1-u)+.5,cx,0)}}}}
  if(c&&c.fly&&ab.shot){const x=c.px,y=c.py,an=c.a||0,dx=Math.cos(an),dy=Math.sin(an),kind=ab.shot.kind,z=SHOT_Y;
    if(kind==='bullet'){vxB(x,y,z-1.5,3,0xfff8e0,1);vxLine(x-dx*4,y-dy*4,z,dx,dy,6,4,2.6,1,cx,1)}
    else if(kind==='bolt'){vxB(x,y,z-3,6,cx,1);for(let i=0;i<3;i++){const t=(reduced?i:G.t*20+i)*2.1;vxB(x+Math.cos(t)*9,y+Math.sin(t)*9,z-1,2,0xffffff,1)}}
    else if(kind==='spear'){vxLine(x,y,z,dx,dy,7,3.5,3,2,cx,1);vxB(x,y,z-1,2,0xffffff,1);vxLine(x-dx*24,y-dy*24,z,dx,dy,4,5,2,1,cx,1)}
    else if(kind==='hook'){vxDots(q.x,q.y,SHOT_Y,x,y,z,7,1.6,0xc8a070);vxB(x,y,z-2,4,0xe8ecf4,1)}
    else{const h=Math.sin(c.lt*Math.PI)*130;vxRingFlat(c.x,c.y,ab.r,col,.6,true);ctx.fillStyle='rgba(10,14,20,.3)';ctx.beginPath();ctx.ellipse(c.px,c.py,8,3,0,0,TAU);ctx.fill();vxB(x,y,z+h-3.5,7,cx,1);vxB(x,y,z+h-1.5,3,0xffffff,1)}}
  else if(c){const k=1-clamp(c.t/c.m,0,1);
    if(ab.shot){vxB(hx,hy,24-(4+k*7)/2,4+k*7,cx,1);const r=14*(1-k)+5;for(let i=0;i<8;i++){const an=i*TAU/8+G.t*4;vxB(hx+Math.cos(an)*r,hy+Math.sin(an)*r,24,1.6,cx,1)}
      if(c.aim==='foe'||c.aim==='line'){const tx=c.aim==='foe'?c.x:q.x+Math.cos(c.a)*ab.len,ty=c.aim==='foe'?c.y:q.y+Math.sin(c.a)*ab.len;vxDots(hx,hy,24,tx,ty,24,12,1.2,cx)}}
    else if(c.aim==='foe'||c.aim==='ally'){vxDots(hx,hy,24,c.x,c.y,30,9,1+k*2,cx);vxReticle(c.x,c.y,30,cx,30*(1-k)+6)}
    else vxRingFlat(q.x,q.y,(ab.r||60)*(1-k)+20,col,.3+.6*k)}}
/* Time Field: a slow wall of clock-blue blocks turning round the field, with ticks like a clock face */
function vxTimeWall(x,y,R,col){const sp=reduced?0:G.t*.6,n=Math.max(16,Math.round(R/6));for(let i=0;i<n;i++){const an=i*TAU/n+sp;for(let j=0;j<3;j++)vxB(x+Math.cos(an)*R,y+Math.sin(an)*R,j*7+(i%2)*3,2.4,j===2&&i%4===0?0xffffff:col,1)}}
/* effects with height from the kits and abilities; true when the voxel version replaces the 2D one */
function vxSigFx(f,q,al){const k=f.k;
  if(k==='meteor'){const u=q,sh=f.r*(.3+.7*u);ctx.fillStyle='rgba(20,6,0,'+(.25+.35*u).toFixed(2)+')';ctx.beginPath();ctx.ellipse(f.x,f.y,sh,sh*.55,0,0,TAU);ctx.fill();vxRingFlat(f.x,f.y,f.r,'255,120,40',.4+.5*u);
    const mx=f.x-110*(1-u),mz=320*(1-u)+6;vxB(mx,f.y,mz-7,14,0x3a1a10,0);vxB(mx+2,f.y,mz-4,8,0xff8a2a,1);for(let i=1;i<7;i++)vxB(mx-i*7*.36,f.y,mz+i*7,7*(1-i/8),i<3?0xffd060:0xff7020,1);return true}
  if(k==='anvilfall'){const drop=Math.min(1,q*2.4),z=260*(1-drop);ctx.fillStyle='rgba(20,8,0,'+(.3+.4*drop).toFixed(2)+')';ctx.beginPath();ctx.ellipse(f.x,f.y,f.r*drop,f.r*.55*drop,0,0,TAU);ctx.fill();
    if(drop<1||q<.6){vxB(f.x,f.y,z+16,30,0x3a3a44,0);vxB(f.x,f.y,z+8,16,0x3a3a44,0);vxB(f.x,f.y,z,24,0x2a2a32,0);vxB(f.x,f.y,z+45,4,0xff9a3a,1)}return true}
  if(k==='shower'){vxRingFlat(f.x,f.y,f.r,'190,240,140',.6*al);if(!reduced)for(let i=0;i<22;i++){const u=(i*.37+q*2.2)%1,ax=f.x+Math.cos(i*2.4)*f.r*((i*.61)%1),ay=f.y+Math.sin(i*2.4)*f.r*.6*((i*.61)%1),z=120*(1-u);vxLine(ax,ay,z+12,0,0,1,1,1.6,1.6,0x8a6a40,0);vxB(ax,ay,z+4,1.6,0x8a6a40,0);vxB(ax,ay,z,2.2,0xe8e0c0,1);vxB(ax,ay,z+14,2.6,0xe8e8e0,1)}return true}
  if(k==='judgement'){const R=f.r*Math.min(1,q*2.5);vxRingFlat(f.x,f.y,R,'255,230,140',al);for(let i=0;i<8;i++){const an=i/8*TAU,x=f.x+Math.cos(an)*R*.85,y=f.y+Math.sin(an)*R*.85,h=60*al;for(let z=0;z<h;z+=6)vxB(x,y,z,4*(1-z/(h+1))+1,z<h*.5?0xffe178:0xfff6c8,1)}return true}
  if(k==='flamepillar'){const H=180*Math.min(1,q*3),w=f.r*.55*(1-q*.4);vxRingFlat(f.x,f.y,f.r*(.6+q*.5),'255,140,40',al);for(let z=0;z<H;z+=8){const t=z/H;vxB(f.x+Math.sin(G.t*9+z)*w*.15,f.y,z,w*(1-t*.6),t<.3?0xc83a1a:t<.7?0xff8a30:0xffe080,1)}return true}
  if(k==='pounce'){vxDots(f.x0,f.y0,20,f.x1,f.y1,20,10,2.6,0xffd26e,30);return true}
  if(k==='rope'){const u=Math.min(1,q*2),x1=f.x0+(f.x1-f.x0)*u,y1=f.y0+(f.y1-f.y0)*u;vxDots(f.x0,f.y0,26,x1,y1,26,6,1.8,0xc8aa6e,60*u);return true}
  if(k==='raybeam'){const L=f.len*Math.min(1,q*4),w=6*al+2,dx=Math.cos(f.a),dy=Math.sin(f.a);for(let d=0;d<L;d+=5){vxB(f.x+dx*d,f.y+dy*d,VX_HAND-w/2,w,(d/5)%2?0x78ffe6:0xebfffa,1)}return true}
  if(k==='hose'){for(let i=0;i<14;i++){const u=((i*.37)%1)*q*1.4,sp=(i%5-2)*.12,d=30+u*150;vxB(f.x+Math.cos(f.a+sp)*d,f.y+Math.sin(f.a+sp)*d,24*(1-u*.8),4,0x96d7ff,1)}return true}
  if(k==='voidfield'){const R=f.r*Math.min(1,q*f.m*3);if(!reduced)for(let i=0;i<18;i++){const u=vxFr(G.t*.5+i/18),an=i*2.4+G.t*(1.5+u*2),rr=R*(1-u)*.9;vxB(f.x+Math.cos(an)*rr,f.y+Math.sin(an)*rr,u*50,3*(1-u)+.8,i%3?0x6a3ad8:0xc080ff,1)}return false}
  if(k==='timefield'){const R=f.r*Math.min(1,q*2.5);vxTimeWall(f.x,f.y,R,0x70ddff);return false}
  return false}
/* rope tying an enemy: three loops around its body at their real heights */
function vxTied(e){const h=e.ah||60,R=(e.r||14)+4;for(let i=0;i<3;i++){const z=h*(.25+i*.18);for(let j=0;j<12;j++){const an=j*TAU/12+i;vxB(e.x+Math.cos(an)*R,e.y+Math.sin(an)*R,z,1.8,0xc8aa6e,0)}}}
/* ---- Phase 7: ultimates and combat feel ----
   Ultimate: while it plays, a pillar of light in the ultimate's colour stands on the hero with embers spiralling up;
   each of its three hits (ULT_HITS) sends a shockwave of blocks out to the ultimate's reach. Hit sparks are short
   starbursts of blocks at chest height (bigger on a critical hit), nova bursts are expanding rings of blocks, passive
   auras show as a few motes of the aura's colour circling each hero, and a tank's shield links run at chest height
   to every ally it covers. Hit stop and screen shake come from the game and move the voxel camera too. */
function vxCombat(inView){const tm=G.t;
  for(const q of G.players){if(q.deadT>0||q.respawnT>0||!inView(q))continue;
    if(q.ult){const u=q.ult,col=VXC(u.col||'255,220,120'),k=clamp(u.t/ULT_LEN,0,1),fade=k<.85?1:(1-k)/.15;
      for(let z=0;z<160*fade;z+=8)vxB(q.x+Math.sin(tm*12+z)*1.5,q.y,z,(9-z/40)*fade+1,z%16?col:0xffffff,1);
      if(!reduced)for(let i=0;i<14;i++){const v=vxFr(tm*1.4+i/14),an=i*2.4+tm*6;vxB(q.x+Math.cos(an)*(14+v*20),q.y+Math.sin(an)*(14+v*20),v*120,3*(1-v)+.6,i%2?col:0xffffff,1)}
      for(const h of ULT_HITS){const w=(u.t-h)/.45;if(w<0||w>=1)continue;const R=40+w*Math.min(ULT_RADIUS,520),n=48;for(let i=0;i<n;i++){const an=i*TAU/n;vxB(q.x+Math.cos(an)*R,q.y+Math.sin(an)*R,0,5*(1-w)+1.2,i%3?col:0xffffff,1)}}}
    if(q.tankPool>0&&q.abil&&(q.abil.fx==='aegis'||q.abil.fx==='anvil')){const col=q.abil.fx==='aegis'?0xffe178:0xff963c;
      for(const o of G.players)if(o!==q&&!(o.deadT>0)&&dist(o,q)<TANK.r){vxDots(q.x,q.y,30,o.x,o.y,30,9,1.6,col);for(let j=0;j<10;j++){const an=j*TAU/10+tm*2;vxB(o.x+Math.cos(an)*16,o.y+Math.sin(an)*16,8+Math.sin(an*2+tm*4)*6,1.8,col,1)}}}}
  for(const f of G.fx){if(f.t<=0)continue;
    if(f.k==='spark'){const w=1-f.t/f.m,n=f.crit?8:5,R=4+w*(f.crit?22:14),gx=f.x,gy=f.y+24,col=VXC(f.c);for(let i=0;i<n;i++){const an=i*TAU/n+(f.a||0);vxB(gx+Math.cos(an)*R,gy+Math.sin(an)*R,24+Math.sin(an*3)*R*.4,(f.crit?3:2.2)*(1-w)+.5,i%2?col:0xffffff,1)}}
    else if(f.k==='nova'){const w=1-f.t/f.m,R=10+w*70,col=VXC(f.c||'200,160,255');for(let i=0;i<24;i++){const an=i*TAU/24;vxB(f.x+Math.cos(an)*R,f.y+Math.sin(an)*R,2+w*6,3*(1-w)+.8,col,1)}}}}
/* ---- Phase 8: around the hero ----
   Loot is built from blocks and floats over a glowing pickup ring (items in their rarity colour stand in a column of
   light, weapons are the weapon itself turning in the air); names stand up on a card. Status shows on the body:
   stars circle a stunned head, webs wrap webbed legs, rust flakes off a rusting hero, Fast and Magic pills leave motes,
   and a carried canister or purifier is held up overhead. A downed hero lies with a pulsing glow and a revive ring that
   fills as a teammate brings them back. */
const LOOT_SHAPE={gold:'lootGold',potions:'lootPotion',fast:'lootFast',magic:'lootMagic',stamina:'lootStamina'};
function vxLoot(l){if(!l||!l.kind)return false;const col=l.kind==='item'?RAR[l.item.rar].c:l.kind==='weapon'?'#f0c23c':l.kind==='gold'?'#e8c95c':l.kind==='potions'?'#ff6a7a':l.kind==='fast'?'#6fb4ff':l.kind==='stamina'?'#9be36a':'#c88cff';
  const pul=reduced?0:Math.sin(G.t*4+l.x*.01)*.5+.5;ctx.save();ctx.strokeStyle=col;ctx.globalAlpha=.45+.35*pul;ctx.lineWidth=2;ctx.beginPath();ctx.ellipse(l.x,l.y,12+pul*3,(12+pul*3)*.55,0,0,TAU);ctx.stroke();ctx.restore();
  if(l.kind==='weapon'){const sp=SPECS[G.p&&G.p.char]||{};W3.heroes.push({kind:'wpn',key:'wpn:'+l.w,wart:vxWeaponArt(l.w==='fists'?'fist':l.w,undefined,'#d9ac83'),x:l.x,y:l.y,z:6,size:1.6});
    if(!G.p.weapons.includes(l.w)){const W=WEAPONS[l.w];vxLabel(l,W.n+' (power '+W.p+')',40,'#f0c23c')}return true}
  if(l.kind==='item'){const c=parseInt(col.slice(1,7),16);W3.heroes.push(vxPropEntry(l,'lootGem',{key:'prop:gem'+l.item.rar,cols:{gem:c},face:0,size:1.2}));for(let z=0;z<54;z+=6)vxB(l.x,l.y,z,3*(1-z/60)+.6,c,1);vxLabel(l,l.item.name,72,col);return true}
  const shape=LOOT_SHAPE[l.kind];if(!shape)return false;W3.heroes.push(vxPropEntry(l,shape,{face:0,size:1.3}));return true}
function vxStatus(p){if(p.deadT>0||p.respawnT>0)return;const tm=G.t,sz=(typeof abilSize==="function"?abilSize(p):1),top=80*sz;
  if(p.stunT>0)for(let i=0;i<5;i++){const a=i*TAU/5+tm*4;vxB(p.x+Math.cos(a)*12,p.y+Math.sin(a)*12,top+Math.sin(a*2+tm*6)*2,2.6,i%2?0xfff080:0xffffff,1)}
  if(p.webT>0)for(let j=0;j<2;j++)for(let i=0;i<10;i++){const a=i*TAU/10+j*.3;vxB(p.x+Math.cos(a)*(12-j*2),p.y+Math.sin(a)*(12-j*2),4+j*8+((i+j)%2)*2,1.6,0xe6e6c8,0)}
  if((p.rust||0)+(p.fieldRust||0)>0&&!reduced)for(let i=0;i<5;i++){const u=vxFr(tm*.8+i/5),a=i*2.4;vxB(p.x+Math.cos(a)*10,p.y+Math.sin(a)*10,20+u*30,2*(1-u)+.6,0xd2823c,0)}
  if(p.fastT>0&&!reduced)for(let i=0;i<3;i++){const u=vxFr(tm*2+i/3);vxB(p.x-Math.cos(p.moveA||0)*u*20,p.y-Math.sin(p.moveA||0)*u*20,8+i*10,2*(1-u)+.5,0x6fb4ff,1)}
  if(p.magicT>0&&!reduced)for(let i=0;i<4;i++){const a=i*TAU/4+tm*3;vxB(p.x+Math.cos(a)*16,p.y+Math.sin(a)*16,26+Math.sin(tm*4+i)*4,2,0xc88cff,1)}
  if(p.carry&&(p.carry.kind==='canister'||p.carry.kind==='purifier'))W3.heroes.push(vxPropEntry(p,p.carry.kind,{key:'carry:'+(p.id||1),z:top+4,size:.9,face:0}))}
function vxDowned(p){const tm=G.t,r=G.players.find(q=>q.reviveTarget===p.id&&q.reviveProgress>0),k=r?clamp(r.reviveProgress,0,1):0,n=28;
  for(let i=0;i<n;i++){const a=-Math.PI/2+i*TAU/n,on=i/n<k;vxB(p.x+Math.cos(a)*26,p.y+Math.sin(a)*26,.5,on?3:1.8,on?0xffcf65:0x6a5a3a,on?1:0)}
  if(!reduced){const pul=.5+.5*Math.sin(tm*5);for(let i=0;i<6;i++){const a=i*TAU/6+tm;vxB(p.x+Math.cos(a)*14,p.y+Math.sin(a)*14,4+pul*6,2.4*pul+.6,0xff5040,1)}}}
/* the lock-on marker: a turning red-gold reticle over the locked enemy and an arrow pointing down at it */
function vxLockMark(e){const h=(e.ah||(e.kind==='boss'?100:56))*1.1,z=h+16,sp=reduced?0:G.t*3,R=13+Math.sin(G.t*6)*2;for(let i=0;i<16;i++){if(i%4===3)continue;const a=sp+i*TAU/16;vxB(e.x+Math.cos(a)*R,e.y+Math.sin(a)*R,z,2.4,i%2?0xff9a50:0xffd070,1)}for(let i=0;i<3;i++)vxB(e.x,e.y,z-6-i*4,4-i*1.2,0xffd070,1)}
/* The Rusted Ghoul's rust field: orange sparks circling the edge of the field */
function vxRustField(e){const R=(e.r||30)+32,n=reduced?6:12;for(let i=0;i<n;i++){const a=i*TAU/n+G.t*.8,z=3+((i*7)%3)*5+Math.sin(G.t*5+i)*2;vxB(e.x+Math.cos(a)*R,e.y+Math.sin(a)*R*.95,z,2.6,i%2?0xffa060:0xd2823c,i%2)}}
/* Minions (weak and strong) stand as block bodies built from their rig record; strong ones are larger, as in 2D */
const vxMinion=e=>!!(e.mob&&SPECS[e.name]&&!e.scrapDown);
/* minions face their own heading (e.ang: where they walk, wind up and strike, as in the dev build), turning steadily
   per minion, never spinning; facing the nearest player instead made them slide sideways and walk backwards */
function vxMinionFace(e){return vxFacing(e,e.ang||0,false)}
function vxMinionOf(e){const sp=SPECS[e.name];return{kind:'rig',key:'rig:'+e.name,name:e.name,spec:sp,art:{head:vxHeadArt(e.name)},wart:vxWeaponArt(sp.w,sp.wc,sp.s),weapon:sp.w,wc:sp.wc,size:1.55*(e.mob==='strong'?MINION_SIZE:1),x:e.x,y:e.y,face:vxMinionFace(e),moving:!!e.moving,
  atk:e.wind>0||e.atkShow>0,hit:e.stunT>0?.2:e.flash>0?Math.min(.2,e.flash):0,dash:-1,dead:false,blink:false,jump:jumpOf(e),sink:typeof inWater==='function'&&inWater(e),
  // the same pose choice as their 2D frames: stunned, winding up (held at the first key), striking, walking, idle
  anim:e.stunT>0?'hit':e.wind>0||e.atkShow>0?'attack':jumpOf(e)>=0?'jump':e.moving?(e.mob==='strong'?'walk':'run'):'idle',q:e.wind>0?.08:(enemyAttackFrame(e)+.5)/5,mk:vxMotionKind(sp.w),walk:e.walk||0}}
/* Villains (and heroes) as enemies: a block body when their group's switch is on. The pose choice is the same as their 2D frames. */
const vxFoe=e=>{const g=vxGroupOf(e);return !!(g&&g!=='bosses'&&vxCast(g)&&SPECS[e.name]&&!e.art&&!e.scrapDown)};
function vxFoeOf(e){const sp=SPECS[e.name];return{kind:e.name==='Detective'?'det':'rig',key:'foe:'+e.name,name:e.name,spec:sp,art:{head:vxHeadArt(e.name)},weapon:sp.w,wc:sp.wc,wart:vxWeaponArt(sp.w,sp.wc,sp.s),size:1.55,x:e.x,y:e.y,face:e.line?e.ang:vxFacing(e,e.ang||0,false),moving:!!e.moving,
  atk:e.wind>0||e.atkShow>0,guard:!!e.guarding&&!e.moving,hit:e.stunT>0?.2:e.flash>0?Math.min(.2,e.flash):0,dash:-1,dead:false,blink:false,jump:jumpOf(e),sink:typeof inWater==='function'&&!e.line&&inWater(e),foe:true,still:reduced,
  anim:e.stunT>0?'hit':e.castT>0?'cast':e.wind>0||e.atkShow>0?'attack':e.guarding&&!e.moving?'guard':jumpOf(e)>=0?'jump':e.moving?'walk':'idle',f:e.castT>.15?0:1,q:e.wind>0?.08:(enemyAttackFrame(e)+.5)/5,mk:vxMotionKind(sp.w),walk:e.walk||0}}
/* The upright effect layer: whatever a draw function paints around an actor (its sprite is swallowed when it has a block
   body) lands on one picture that stands up at the actor's feet facing the camera, so arcs, rings and glows stand too. */
function vxActor(e,draw,cw=200,ch=240,fy=200){
  let cv=W3.bossCv.get(e);if(!cv||cv.width!==cw||cv.height!==ch){cv=document.createElement('canvas');cv.width=cw;cv.height=ch;W3.bossCv.set(e,cv)}
  const g=cv.getContext('2d'),keep=ctx,b=W3.baking,sh=shadowTo;g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,cw,ch);g.imageSmoothingEnabled=false;g.setTransform(1,0,0,1,cw/2-e.x,fy-e.y);ctx=g;W3.baking=true;shadowTo=keep;
  try{draw(e)}finally{ctx=keep;W3.baking=b;shadowTo=sh}
  const l=e.x-cw/2,t=e.y-fy;W3.cards.push({canvas:cv,q:[l,t,l+cw,t,l+cw,t+ch,l,t+ch],footY:e.y,dynamic:true});
}
