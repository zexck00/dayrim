/* Pixel 3D: the world drawn with Three.js (game/three/, bundled as vendor/three-world.js), then reduced to
   the DAYRIM-64 palette with ordered dither and ink outlines. Visual only: rules and hit areas never read it.
   Without WebGL, or when frames run slow, the game falls back to the classic 2D drawing. */
const FX3={enabled:false,layer:null,loading:false,failed:false,mod:null};
const fx3Canvas=$('fx3'),fx3Button=$('fx3btn');
const W3={seen:new WeakSet(),d3:false,uctx:null,octx:null,base:null,baseInv:null,cards:[],w:null,props:new Map(),bossCv:new WeakMap(),baking:false,slow:0,slowT:0,
  opts:{pal:true,ink:true,dither:true}};
/* Graphics (Phase 10, 2026-12-01): one saved setting with three choices, dayrim-gfx = classic, pixel3d or voxel. Voxel draws
   heroes outside Story mode in the voxel view and everything else in Pixel 3D; the old separate voxel button (dayrim-vox)
   is gone and a saved 'on' becomes the voxel choice.
   Voxel quality (D-34, owner request 2026-12-09): dayrim-voxfx = '' (Standard) or 'enhanced', a desktop-only Settings toggle.
   Enhanced adds the hybrid ray pass (depth-ray shade, sun shadows, water reflections). It is the player's choice, so the
   speed check never turns it off; it shows a tip once instead. A saved dayrim-gfx 'hybrid' from the first build becomes
   Voxel with Enhanced. DAYRIM_GFX.ray=true/false forces the ray pass. */
/* Villains in voxel (VOXEL_VILLAINS_PLAN): one switch per group, off until that group's phase is finished. villains: street villains,
   elites and healers. kits: the three villains with moves of their own. me: playing as a villain. shade: your double, and heroes as
   enemies. bosses: the stage bosses in blocks (bosses.js: all ten since Phase 8). All five are on. In the browser console, DAYRIM_GFX.vxCast.me=false turns one off. */
W3.opts.vxCast={villains:true,kits:true,shade:true,bosses:true,me:true};
const vxCast=k=>!!(W3.opts.vxCast&&W3.opts.vxCast[k]);
const vxGroupOf=e=>e.kind==='boss'?'bosses':e.kind!=='rival'||e.mob?null:e.shade||isHero(e.name)?'shade':e.vill?'kits':'villains';
const GFX_MODES=['classic','pixel3d','voxel'];
/* a match draws in voxel while it shows third or first person, whatever the saved choice is (vsView, arena.js) */
let gfxMatch='';
const gfxMode=()=>{if(gfxMatch)return gfxMatch;const g=store.get('dayrim-gfx');return GFX_MODES.includes(g)?g:'pixel3d'};
const gfxLabel=()=>FX3.failed?'Graphics: Classic 2D (3D unavailable)':!FX3.enabled?'Graphics: Classic 2D':gfxMode()==='voxel'?'Graphics: Voxel':'Graphics: Pixel 3D';
async function setGfx(m){if(!GFX_MODES.includes(m))m='pixel3d';gfxMatch='';store.set('dayrim-gfx',m);VX.want=m==='voxel';if(!VX.want&&VX.on)vxStop('');await setFx3(m!=='classic');fx3Button.textContent=gfxLabel()}
/* the Graphics button and the menu's Settings tab step through the three choices; without WebGL only Classic 2D is left */
const gfxNext=()=>setGfx(FX3.failed?'classic':GFX_MODES[(GFX_MODES.indexOf(FX3.enabled?gfxMode():'classic')+1)%3]);
/* read every voxel frame, so the saved choice and the pointer query are kept rather than looked up each time */
const coarseMQ=window.matchMedia?matchMedia('(pointer:coarse)'):null,coarsePointer=()=>!!(coarseMQ&&coarseMQ.matches);
let voxFxSaved=store.get('dayrim-voxfx')==='enhanced';
const voxFx=()=>voxFxSaved&&!coarsePointer()?'enhanced':'standard';
/* Z-354: the new rock, ground and woods of Voxel (three/rich.js; all ten stages since step 7: VLY_ST), on unless it is switched off in Settings. DAYRIM_GFX.vly={...} tries other values */
const VLY_ST=new Set([1,2,3,4,5,6,7,8,9,10]);let newLand=store.get('dayrim-newland')!=='0';
/* the owner's real fire (three/realfires.js, 2027-01-02). The places hand over their flames in three/; from here come the auras (vxAura) and the test fire, with ?fire in the address */
let realFire=store.get('dayrim-realfire')!=='0';function setRealFire(on){realFire=!!on;store.set('dayrim-realfire',on?'1':'0')}
const REAL_TEST={on:/[?&]fire\b/.test(location.search),w:null,at:null,high:40};
/* one fire of a metre beside where the player is when the map begins, on open ground */
/* where the films of the real fire are; the inline page has none */
function realUrls(){return Object.fromEntries(Object.entries(FIRE_ART.real||{}).map(([k,f])=>[k,new URL(f,document.baseURI).href]))}
function realFires(){if(!realFire)return null;if(!G||!G.p||G.mode==='title')return[];const A=vxAuras();if(!REAL_TEST.on)return A;const q=REAL_TEST,p=G.p;if(q.w!==G.w){if(W3.w!==G.w||!FX3.mod.GROUND)return A;const up=FX3.mod.GROUND.stand;q.w=G.w;q.at=null;let low=1e9;for(let i=0;i<64;i++){const a=i*.7854+.4,d=110+40*(i>>3),x=p.x+Math.cos(a)*d,y=p.y+Math.sin(a)*d;if(blocked(x,y,30)||wetAt(x,y))continue;/* the flattest of them */let k=d*.01;for(let j=0;j<8;j++)k+=Math.abs(up(x+Math.cos(j*.7854)*60,y+Math.sin(j*.7854)*60)-up(x,y));if(k<low){low=k;q.at={x,y}}}if(!q.at)q.at={x:p.x+60,y:p.y}}
  return A.concat({id:'test',kind:'medium',x:q.at.x,y:q.at.y,high:q.high,near:.2,colour:q.colour||'inferno'})}
function setNewLand(on){newLand=!!on;store.set('dayrim-newland',on?'1':'0');W3.w=null;W3.mk=0}
function setVoxFx(v){voxFxSaved=v==='enhanced';store.set('dayrim-voxfx',voxFxSaved?'enhanced':'')}
const hybridRays=()=>W3.opts.ray!==undefined?!!W3.opts.ray:voxFx()==='enhanced'&&!(VSV.on&&VX_SPD.noRay);
/* Third person in HD (GRAPHIC_UP_PLAN Phase 1, owner 2026-12-17): third person is drawn smooth, with soft shadows and smoothed edges;
   the other views keep the voxel look. dayrim-tphd = 'on' or 'off', unset for the default: on, except on touch screens.
   DAYRIM_GFX.hd=true/false forces it. The setting also picks the shadow type for every view (world.js setHD). */
let tpHdSaved=store.get('dayrim-tphd');
const tpHd=()=>W3.opts.hd!==undefined?!!W3.opts.hd:tpHdSaved==='on'?true:tpHdSaved==='off'?false:!coarsePointer();
function setTpHd(on){tpHdSaved=on===null?'':on?'on':'off';store.set('dayrim-tphd',tpHdSaved);if(FX3.layer)FX3.layer.setHD(tpHd())}
/* Enhanced presets (D-69, owner request 2026-12-09): Low, Medium, High and Max switch on a growing set of effects, cheapest
   first; changing any single effect in Settings makes it Custom. dayrim-voxq holds the preset, dayrim-voxfeat the Custom list.
   Low: nearly free each frame (sharper sun shadows, sky shade baked once per stage, a sun rim on characters, water glint).
   Medium: a few reads a pixel (contact shade, water reflections, wet streets in rain). High: loops over lights and rays (more
   lights, bounce light, detail shadows, shadows from lights). Max: the dearest (light beams, full resolution for the ray work,
   the largest sun shadow map). DAYRIM_GFX.fx={beams:true} overrides single effects for tuning. */
const VXFX_FEATS=[['shadowHi','Sharp shadows'],['sky','Sky shade'],['rim','Sun rim'],['glint','Water glint'],['ao','Contact shade'],['reflect','Water reflections'],['wet','Wet streets'],
  ['lights','More lights'],['bounce','Bounce light'],['detail','Detail shadows'],['lampShadow','Light shadows'],['beams','Light beams'],['full','Full resolution'],['shadowMax','Max shadows']];
const VXFX_KEYS=VXFX_FEATS.map(f=>f[0]),VXFX_Q=['low','medium','high','max'];
const VXFX_TIERS=(()=>{const add=[['shadowHi','sky','rim','glint'],['ao','reflect','wet'],['lights','bounce','detail','lampShadow'],['beams','full','shadowMax']],o={};let acc=[];VXFX_Q.forEach((q,i)=>{acc=acc.concat(add[i]);o[q]=acc});return o})();
let voxQSaved=store.get('dayrim-voxq');if(voxQSaved!=='custom'&&!VXFX_Q.includes(voxQSaved))voxQSaved='medium';
let voxFeatSaved=new Set((store.get('dayrim-voxfeat')||'').split(',').filter(k=>VXFX_KEYS.includes(k))),vxFxMemo=null;
const voxQ=()=>voxQSaved,voxQLabel=()=>voxQSaved[0].toUpperCase()+voxQSaved.slice(1);
const voxFeats=()=>voxQSaved==='custom'?voxFeatSaved:new Set(VXFX_TIERS[voxQSaved]);
function setVoxQ(q){voxQSaved=q==='custom'||VXFX_Q.includes(q)?q:'medium';store.set('dayrim-voxq',voxQSaved);vxFxMemo=null}
const voxQNext=()=>setVoxQ(VXFX_Q[(VXFX_Q.indexOf(voxQSaved)+1)%VXFX_Q.length]);
function toggleVoxFeat(k){if(!VXFX_KEYS.includes(k))return;const s=new Set(voxFeats());if(s.has(k))s.delete(k);else s.add(k);voxFeatSaved=s;store.set('dayrim-voxfeat',[...s].join(','));setVoxQ('custom')}
/* the effect switches the 3D layer gets each voxel frame, or null with Enhanced off; rebuilt only when a setting changes */
function vxFx(){if(!hybridRays())return null;const o=W3.opts.fx,key=voxQSaved+(o?JSON.stringify(o):'');if(vxFxMemo&&vxFxMemo.key===key)return vxFxMemo.fx;
  const s=voxFeats(),fx={};for(const k of VXFX_KEYS)fx[k]=s.has(k);if(o)for(const k in o)if(VXFX_KEYS.includes(k))fx[k]=!!o[k];vxFxMemo={key,fx};return fx}
async function setFx3(on){
  FX3.enabled=on;fx3Button.textContent=gfxLabel();fx3Button.setAttribute('aria-pressed',String(on));
  if(!on){fx3Canvas.hidden=true;return}if(FX3.layer||FX3.loading)return;FX3.loading=true;
  try{const mod=await import(new URL(THREE_WORLD_URL,document.baseURI).href);FX3.mod=mod;/* the owner's animal looks (tools/animal-editor.html) */mod.setBeastLooks(BEAST_LOOKS);FX3.layer=mod.createWorld(fx3Canvas);FX3.layer.setHD(tpHd());FX3.layer.setVoxel(false,vxLight());if(FX3.layer.fires){const u=f=>new URL(f,document.baseURI).href,q={};for(const k in FIRE_ART.posts)q[k]=u(FIRE_ART.posts[k]);FX3.layer.fires({sheet:u(FIRE_ART.flames),solid:u(FIRE_ART.solid),lamps:q,real:realUrls()});if(realFire&&VX.on&&FX3.layer.realWant){FX3.layer.realWant('medium',vxLight()||touchMode);FX3.layer.realWant('small',vxLight()||touchMode);FX3.layer.realWant('aura',vxLight()||touchMode)};if(FX3.layer.pieces){const p={};for(const k in PIECE_ART)p[k]=u(PIECE_ART[k]);FX3.layer.pieces(p)}if(FX3.layer.arsenal){const w={};for(const k in ARMORY.weapons||{})w[k]=u(ARMORY.weapons[k]);FX3.layer.arsenal({files:w,hold:ARMORY.hold||{},pick:ARMORY.pick||{}})}if(FX3.layer.perks){const k={};for(const id in PERK_ART){const a=PERK_ART[id];if(a.fx)k[id]={item:u(a.item),fx:u(a.fx),sec:PERKS.list[id].t}}FX3.layer.perks(k)}}FX3.failed=false;W3.w=null;W3.mk=0;/* a new layer has no scenery yet */W3.slow=W3.slowT=0}
  catch(e){console.warn('Pixel 3D unavailable',e);FX3.failed=true;FX3.enabled=false;fx3Button.textContent=gfxLabel();fx3Button.setAttribute('aria-pressed','false');fx3Canvas.hidden=true}
  finally{FX3.loading=false}
}
function fx3Off(reason,slow){if(FX3.layer)try{FX3.layer.dispose()}catch(e){}FX3.layer=null;FX3.enabled=false;FX3.failed=!slow;/* slow is not broken: 3D can be chosen again without a reload */if(slow)VX.want=false;fx3Canvas.hidden=true;fx3Button.textContent=gfxLabel();fx3Button.setAttribute('aria-pressed','false');console.warn('Pixel 3D off:',reason)}
fx3Canvas.addEventListener('webglcontextlost',e=>{e.preventDefault();fx3Off('context lost')});
fx3Button.onclick=()=>gfxNext();
blitHook=w3Card;
// for checking the look in the browser console: DAYRIM_GFX.pal / .ink / .dither = false
window.DAYRIM_GFX=W3.opts;W3.opts.finalPreview=art=>{G.fx.push({k:'bossult',art,name:art,move:FINAL.names[art]||'Final assault',x:0,y:0,t:FINAL.wind+.5,m:FINAL.wind+.5});return 'ok'};Object.defineProperty(W3.opts,'state',{get:()=>({cards:W3.cards.map(c=>[c.canvas.width,Math.round(c.footY)]),slow:W3.slow,fx:FX3.layer&&FX3.layer.stats(),p:G.p&&[Math.round(G.p.x),Math.round(G.p.y)],water:(()=>{const i=G.w.ground.findIndex((g,j)=>g===3&&!G.w.map[j]);return i<0?null:[(i%MW+.5)*T,((i/MW|0)+.5)*T]})(),tree:(G.w.props.find(o=>o.t==='tree')||{}).x}),enumerable:false});
/* The world is drawn in 3D only while playing; menus keep their 2D backdrops */
const W3_MODES={play:1,talk:1,pause:1,dead:1,clear:1};// the view stays as it is behind the pause, death and victory cards
const w3On=()=>!!(FX3.enabled&&FX3.layer&&G&&W3_MODES[G.mode]&&G.w);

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
  const look=W3.opts.look|0;const low=G.pvp&&G.arena?{x:G.arena.x,y:G.arena.y,r:G.arena.r}:null,pk=pcKey()+(low&&!pcOn()?'w'+low.x+','+low.y+','+low.r:'');if(W3.w===G.w&&W3.look===look&&W3.pk===pk)return;W3.pk=pk;/* the same fixed map again (a retry, coming back, a new run): the scenery already built stands (2026-12-22) */const mk=G.w.key&&!look?G.w.key+(pk||(G.relax?'r':'')):0;if(mk&&mk===W3.mk&&W3.theme){W3.w=G.w;W3.look=look;return}W3.mk=mk;
  // a look preview also paints the ground in that stage's colours (restored straight after)
  const realBiome=G.w.biome;if(look)G.w.biome=BIOMES[STAGES[look-1].biome];
  let chunks;try{chunks=w3Bake()}finally{G.w.biome=realBiome}
  W3.props.clear();W3.veg=new Set(FX3.layer.vegKinds);
  // the stage picks its theme, plants, scattered extras and water; the safehouse and gate stay clear
  const pcs=look>1?null:pcScene(),avoid=[!G.relax&&G.safe&&{x:G.safe.x,y:G.safe.y,r:HAVEN.w/2+100,w:HAVEN.w/2+HAVEN.cor+6,h:HAVEN.d/2+HAVEN.cor+6},...towers().map(w=>({x:w.x,y:w.y,r:w.k==='castle'?WATCH.r+8:130})),bunkHere()&&{x:G.bk.x,y:G.bk.y,r:170,w:BUNK.w/2+12,h:BUNK.d/2+12},!G.relax&&G.gate&&{x:G.gate.x,y:G.gate.y,r:120},...benches().map(o=>({x:o.x,y:o.y,r:54})),...(pcs?pcs.avoid:[])].filter(Boolean),fire=look===1?OLD_FIRE:look?FIRE_LOOK[look-1]:fireLook();
  W3.theme=FX3.layer.setStage({rich:newLand/* also in Relax, which is on Stage 1's map (the owner, 2027-01-02) */&&(W3.opts.vly||true),low/* a Warzone arena: solid land in it stays as low as its rim (land.js) */,hills:G.w.hills&&G.w.hills.length?((H)=>(x,y)=>hillsAt(H,x,y))(G.w.hills):null,...(pcs?{tops:pcs.tops,pieces:pcs.pieces,bugs:W3.opts.noBugs?[]:pcs.bugs}:null),empty:!!W3.opts.noBugs/* no fish either: tools/landscapes.py */,isle:G.w.isle,bld:G.w.bld,deckEW:deckWays(),map:viewMap(),ground:G.w.ground,fall:G.w.fall||null,bridges:G.w.bridges||null,river:G.w.river||null,MW,MH,T,chunks,edge:(look?BIOMES[STAGES[look-1].biome]:G.w.biome).w[2],stage:look||G.stage,story:!look&&!!G.story,ci:G.story?G.story.ci:0,own:!look&&pcOn(),props:look>1?G.w.props.concat((G.w.fires||[]).map(o=>({t:'lamp',x:o.x,y:o.y}))):pcs?G.w.props.filter(o=>o.t!=='shrub'||pcs.free(o.x,o.y)):G.w.props,posts:look>1?(G.w.posts||[]).filter(o=>!o.was):G.w.posts||[],benches:look>1?[]:benches(),fire:pcs?Object.assign({},fire,{lit:pcs.lit}):fire,avoid,biome:G.w.biome});
  W3.w=G.w;W3.look=look;
}

/* ---- the frame: 2D layers under and over the 3D world, plus sprite cards ---- */
function w3Begin(cam,sx,sy){
  w3Stage();
  // DAYRIM_GFX.peek={x,y} moves only the picture (for screenshots); the game camera is unchanged
  if(W3.opts.peek)cam=W3.opts.peek;
  const L=FX3.layer,iso=vxOn();if(iso)vxAutoZoom();
  // the voxel camera: the follow camera trails the hero itself (its shake moves the camera, so the picture offset is dropped)
  let C=null;if(iso){vxRise();if(vxFollow()||tpWant()||TP.k>0||relaxShot()||cineOn()){C=vxCamStep(cam);cam={x:C.cx,y:C.cy};sx=sy=0}else{const M=FX3.mod,k=W3.rise/Math.tan(M.ISO_ELEV);cam={x:cam.x+M.ISO_U[0]*k,y:cam.y+M.ISO_U[1]*k};C=M.camFit({cx:cam.x+sx,cy:cam.y+sy,s:vxScale(),th:M.ISO_ELEV,W,H})}}
  let D=iso?2*(FX3.mod.camSpan(C)+40):0;if(iso&&W3.rise>(G.relax?60:1))D=Math.min(D,2400);
  if(iso&&C.tp>0){const e=C.tp,p=G.p,hx=p?p.x:C.cx,hy=p?p.y:C.cy;D=Math.min(D,2*(TP_K.under+40));cam={x:C.cx+(hx+C.FU[0]*TP_K.ahead-C.cx)*e,y:C.cy+(hy+C.FU[1]*TP_K.ahead-C.cy)*e}}
  const s=iso?C.s:0,vw=iso?D:W/zoom,vh=iso?D:H/zoom,iw=Math.max(16,Math.round(vw/PS)),ih=Math.max(16,Math.round(vh/PS));
  const rk=iso?vxRes():1;W3.f={iw,ih,vw,vh,cx:cam.x+sx,cy:cam.y+sy,iso,s,cam:C,rw:Math.round(W*rk),rh:Math.round(H*rk)};W3.heroes=[];W3.blocks=[];W3.flames=[];W3.more=[];VXI=null;W3.rings=[];W3.air={t:[],j:[]};W3.tags=[];W3.forms=[];{const q=clamp(TP.zm||0,0,1);VXE=C&&C.tp>.5?[C.E[0],C.E[1],C.E[2],60-32*q,95-50*q]:null}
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
  let im=frame(name,flipDir(dir,flip),anim,f,wpn);if(blitDark)im=darkFrame(im);if(mo&&mo.red)im=redFrame(im);
  const m=W3.baseInv.multiply(c2.getTransform()),foot=m.transformPoint(new DOMPoint(x,y));
  m.translateSelf(x,y);
  if(mo){m.translateSelf(mo.dx||0,mo.dy||0);if(mo.rot)m.rotateSelf(mo.rot*180/Math.PI);if(mo.sx||mo.sy)m.scaleSelf(mo.sx||1,mo.sy||1)}
  if(size!==1)m.scaleSelf(size,size);if(flip)m.scaleSelf(-1,1);
  if(rot){m.translateSelf(0,-19*PS);m.rotateSelf(rot*180/Math.PI);m.translateSelf(0,19*PS)}
  const x0=-im.width/2*PS,y0=(3-im.height)*PS,x1=-x0,y1=3*PS,q=[];
  for(const [px,py] of [[x0,y0],[x1,y0],[x1,y1],[x0,y1]]){const p=m.transformPoint(new DOMPoint(px,py));q.push(p.x,p.y)}
  W3.cards.push({canvas:im,q,footY:foot.y+(W3.lift||0)/* somebody up a tower stands where the tower does (render.js) */,sink:blitSink});return true;
}
/* Trees, rocks and other props: drawn once into a picture, then stood up as a card */
const PROP_W=240,PROP_H=260,PROP_FOOT=228;
function w3Prop(o){
  if(W3.veg&&W3.veg.has(o.t)||o.t==='ruin')return;// drawn as real 3D scenery
  // voxel view: ruins are part of the block stage; the lamp posts and the open fires are drawn by three/fires.js
  if(W3.f&&W3.f.iso){if(o.t==='ruin')return;if(o.t==='lamp'||o.t==='post')return}
  const lit=o.t==='lamp'||o.t==='post',R=lit&&realLit(o),bn=o.t==='bench',FT=bn||o.t==='piece'?150:PROP_FOOT/* a bench seen from its side reaches further down, and so does a big rock */,k=o.t+'|'+(o.v||0)+'|'+(o.k||'')+(o.t==='bench'?o.q+'b':'')+(lit?'|'+(R?'r':fireFrame(o))+(o.a!==undefined&&Math.cos(o.a)<0?'m':''):'');let cv=W3.props.get(k);
  if(!cv){cv=document.createElement('canvas');cv.width=PROP_W;cv.height=PROP_H;const g=cv.getContext('2d'),keep=ctx,b=W3.baking,sh=shadowTo;ctx=g;W3.baking=true;shadowTo=null;g.imageSmoothingEnabled=false;
    try{drawProp(Object.assign({},o,{x:PROP_W/2,y:FT,bare:R}))}catch(e){}finally{ctx=keep;W3.baking=b;shadowTo=sh}W3.props.set(k,cv)}
  const l=o.x-PROP_W/2,t=o.y-FT;
  // a bench seen from its side runs towards you: rows of 16, each as deep as it lies, or the ground would cover its near end and it the one who sits
  if(bn&&!(o.k&1)){if(!cv.rows){cv.rows=[];for(let y=36;y<PROP_H;y+=16){const c=document.createElement('canvas');c.width=PROP_W;c.height=16;c.getContext('2d').drawImage(cv,0,-y);cv.rows.push([y,c])}}
    for(const [y,c] of cv.rows)W3.cards.push({canvas:c,q:[l,t+y,l+PROP_W,t+y,l+PROP_W,t+y+16,l,t+y+16],footY:t+y+16});return}
  W3.cards.push({canvas:cv,q:[l,t,l+PROP_W,t,l+PROP_W,t+PROP_H,l,t+PROP_H],footY:o.y-(bn&&o.k===1?14:0)/* whoever sits on it is in front of it */});
  /* the real fire on it is a card of its own */if(R){if(o.t==='post')realPost(o);else realOpen(o)}
}
/* Bosses are painted fresh each frame onto their own picture */
function w3Boss(e,draw){
  const h=e.ah||100,k=Math.min(1,190/h)/* a tall one is painted smaller and shown larger: this goes to the graphics card every frame */,cw=Math.ceil(h*(k<1?2.6:4)),ch=Math.ceil(h*(k<1?2:3.2)),fy=Math.round(ch*.82),pw=Math.ceil(cw*k),ph=Math.ceil(ch*k);let cv=W3.bossCv.get(e);
  if(!cv||cv.width!==pw){cv=document.createElement('canvas');cv.width=pw;cv.height=ph;W3.bossCv.set(e,cv)}
  const g=cv.getContext('2d'),keep=ctx,b=W3.baking;g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,pw,ph);g.setTransform(k,0,0,k,(cw/2-e.x)*k,(fy-e.y)*k);const sh=shadowTo;ctx=g;W3.baking=true;shadowTo=null;
  try{draw(e)}finally{ctx=keep;W3.baking=b;shadowTo=sh}
  const l=e.x-cw/2,t=e.y-fy;W3.cards.push({canvas:cv,q:[l,t,l+cw,t,l+cw,t+ch,l,t+ch],footY:e.y+Math.max(0,h*bossStand(e.art)[0]),dynamic:true,body:true});
}
/* Day and night: sun, ambient, point lights and the screen tint, from the game clock */
function w3Light(n,tint,inView){
  const h=((skyHour()%24)+24)%24,day=1-n,warm=(h>=5&&h<8)||(h>=16&&h<20);
  /* rf: how far you are inside the hall. There the night is outside: its blue sheet over the picture lifts and the room takes the fires' colour */
  const now=performance.now()/1000,roofed=!G.relax&&G.p&&G.safe&&!(G.p.fz>0)&&(havenInside(G.p)||bunkIn(G.p)||inTower(G.p))||!G.relax&&G.p&&G.p.fz>0&&G.p.fz<WATCH.h-40?1:0,rf=W3.rf=W3.rfW!==G.w||W3.rf===undefined?roofed:W3.rf+(roofed-W3.rf)*(1-Math.exp(-Math.min(.1,now-(W3.rfT||now))*4)),hallEvil=rf>.01&&havenEvil(),ta=tint.a*(1-.92*rf);W3.rfT=now;W3.rfW=G.w;
  const iso0=!!(W3.f&&W3.f.iso),lights=[];
  const overheat=G.stage===8&&G.boss&&G.boss.overheat;
  if(!overheat)G.w.lamps.forEach(o=>{if(inView(o))lights.push({x:o.x,y:o.y,z:56,col:FLAME_LIGHT[fireLook().op],r:230,soft:1,i:(.12+.9*n)*(reduced?1:.93+.07*Math.sin(G.t*9+o.x))})});
  // the lamp posts, each in the colour of the flame in it (where E turns them on and off, those that burn)
  const burns=pcOn()?pcLamps():null;if(!overheat&&(burns||n>.05))(G.w.posts||[]).forEach((o,i)=>{if((!burns||burns[i])&&inView(o))lights.push({x:o.x+Math.cos(o.a)*14,y:o.y+Math.sin(o.a)*14,z:78,col:FLAME_LIGHT[fireLook().fl],r:260,soft:1,i:.1+.9*n})});
  if(G.stage===8)lanternLights().forEach(o=>lights.push({x:o.x,y:o.y,z:32,col:'#ffe09a',r:WARREN.light,i:1.1}));
  if(G.stage===8&&!overheat)G.props.forEach(o=>{if(o.kind==='terminal'&&inView(o))lights.push({x:o.x,y:o.y,z:28,col:o.done?'#b8f4ff':'#ff6078',r:95,i:o.done?.7:1})});
  G.shots.forEach(s=>{if(inView(s))lights.push({x:s.x,y:s.y,z:20+(s.zd?Math.max(0,povZ(s)-20):vxDrop(s)),col:'rgb('+(s.col||'255,200,120')+')',r:110,i:.3+.5*n})});
  if(n>.2&&G.p&&!exHero()/* clay Falcon EX and Pixie have none: it was a green circle on the grass round them (owner 2027-01-02) */)lights.push({x:G.p.x,y:G.p.y,z:40+(G.p.fz||0)+(G.p.lz||0)/* it rises with a jump: he jumped into it and his legs glowed */,col:'#aabce6',r:170,i:.4*n*(iso0?1-rf:1)});
  if(W3.f&&W3.f.iso)for(const p of G.players)if(p.bzk&&!(p.deadT>0)&&!(p.respawnT>0)&&inView(p))lights.push({x:p.x,y:p.y,z:7+(p.fz||0),col:bzOf(p)?bzOf(p).hue.light:'#58e070',r:120,i:(.3+.7*n)*(.5+.6*vxBeatOf(p))});// berserk (vxBerserk)
  if(W3.f&&W3.f.iso)for(const [x,y,z,r,i] of hourLights())lights.push({x,y,z,col:'#4f9dff',r,i:i*(.45+.75*n)});/* Blue Hour */
  {/* the torches in the shaft you are in */const p=G.p,w=!G.relax&&p&&p.fz<WATCH.h-20||p&&!p.fz?inTower(p):null;if(w){const z=(p.fz||0)+52,c=havenEvil()?'#ff8a4a':'#ffb060';lights.push({x:w.x,y:w.y,z,col:c,r:190,i:1.15,hall:1},{x:w.x,y:w.y,z:z+90,col:c,r:170,i:.6,hall:1})}}
  if(G.relax)relaxLights(lights);else if(n>.2&&G.safe){const S=G.safe,w=HAVEN.w/2,d=HAVEN.d/2,evil=havenEvil();
    // at night the hall is lit from its fires and candles, warm for the heroes and blood-red for the villains (their fire was green until 2026-12-22); outside, the gate's lamps
    if(G.p&&havenInside(G.p)&&!(G.p.fz>0))for(const [a,b,z,k] of [[0,-.72,70,1.5],[-.55,.1,120,1.15],[.55,.1,120,1.15],[0,.62,110,1]])lights.push({x:S.x+w*a,y:S.y+d*b,z,col:evil?(k>1.2?'#ff7038':'#ff8a5a'):'#ffc27a',r:430,i:k*1.5*n,hall:1});
    else lights.push({x:S.x,y:S.y+d+30,z:46,col:evil?'#ff7a4a':'#ffc27a',r:240,i:.8*n});
    const K=bunkHere();if(K){const h=evil?'#ff8a5a':'#ffc27a';if(G.p&&bunkIn(G.p))lights.push({x:K.x-40,y:K.y-60,z:36,col:evil?'#ff7038':'#ff9a4a',r:260,i:1.3*n,hall:1},{x:K.x,y:K.y+14,z:56,col:h,r:240,i:1.1*n,hall:1});else lights.push({x:K.x+46,y:K.y+BUNK.d/2+16,z:50,col:h,r:190,i:.75*n})}}
  // combat for the 3D layer: shot glows, beams (same start and growth as the 2D beam) and new hits
  const iso=W3.f&&W3.f.iso,tp=iso&&tpWant(),shots=G.shots.filter(inView).map(s=>({x:s.x,y:s.y+(iso?VX_CHEST:0),z:s.zd?Math.max(2,povZ(s)):(iso?tp?POVK.hand:VX_HAND:18)+(thrownLift(s)||0)+vxDrop(s),col:s.col,big:!!s.big}));
  const beams=G.players.filter(q=>q.beam&&!(q.deadT>0)).map(q=>{const b=q.beam,ca=Math.cos(b.a),sa=Math.sin(b.a);return{x:q.x+ca*18,y:q.y+sa*18,z:iso?VX_HAND:22,a:b.a,len:b.len*(b.ext||0),col:b.col,full:!!b.full}});
  const hits=[];for(const f of G.fx){if(W3.seen.has(f))continue;W3.seen.add(f);
    const up=iso&&f.x!==undefined?vxFloor(f.x,f.y+24):0;if(f.k==='spark')hits.push({k:'spark',x:f.x,y:f.y+24,z:(tp?POVK.hand:24)+up,col:f.c,power:f.crit?1.6:1});
    else if(f.k==='bossdie')hits.push({k:'bossdie',x:f.x,y:f.y,z:40,col:'255,200,140',power:2});
    else if(f.k==='nova')hits.push({k:'nova',x:f.x,y:f.y+(iso&&f.kit?44:tp?VX_CHEST:0),z:10+up,col:f.c,power:1.2});
    else if(f.k==='muz')hits.push({k:'muz',x:f.x,y:f.y+22,z:22+up,col:'255,230,170',power:.4})}
  // Three.js divides diffuse light by pi; these keep a lit face at about its 2D brightness at noon
  const px=!iso;/* Pixel 3D has a brighter moon */
  const fit=(G.pvp?1+VERSUS.lift*nightness0(skyHour()):1)*(iso0?1-.6*rf:1/* in Voxel the flames light the rooms (three/flamelight.js) */);/* a night match: the dark ground of the Warrens too is light enough to fight on */
  return{sun:{dir:[-.45,.55,1],col:skyHex('sun',warm?'#ffd8a8':n>.6?rf>.5?hallEvil?'#ff9a80':'#ffc890':px?'#b8c4f4':'#8090d0':'#fff6e4'),i:Math.PI*(.35+.15*day)*fit},
    amb:{sky:skyHex('amb',n>.6?rf>.5?hallEvil?'#b08488':'#d8b894':px?'#a8b6e2':'#7080b0':'#f0f4ff'),ground:'#b0a080',i:Math.PI*.55*fit},lights,
    tint:ta>.01?[tint.c[0]/255,tint.c[1]/255,tint.c[2]/255,ta*.75]:[0,0,0,0],cardLight:[1,1,1],time:G.t,night:n,dayLight:1-.35*n,shots,beams,hits,reduced};
}
/* Third person: the dark of the Midnight Warrens (stage 8) and of a boss's lights out. The other views lay a black sheet with round holes over
   the picture (drawWarrenDark, drawFinalDark); here it is worked out on the land itself (post.js). {k: how far into third person, l: lights} */
function vxMurk(){const k=W3.f&&W3.f.cam&&W3.f.cam.tp||0,e=G.boss;if(!(k>0)||G.story||G.pvp)return null;
  if(e&&!e.dead&&e.fin&&e.fin.dark)return{k,l:finFolk().map(q=>[q.x,q.y,120]).slice(0,5).concat([[e.x,e.y,e.r+60]])};
  /* from the watchtower the land below shows dimly, as by moonlight */return G.stage===8?{k:k*(1-.36*clamp((TP.fl-90)/(WATCH.h-90),0,1)),l:lanternLights().map(o=>[o.x,o.y,WARREN.light]).concat(vxFallLight(),vxBridgeLight(),fireGlow()).sort((a,b)=>dist({x:a[0],y:a[1]},G.p)-dist({x:b[0],y:b[1]},G.p)).slice(0,6)}:null}
/* Phase 20 (2026-12-20): the Warrens' waterfall shimmers with crystal light (the look sheet), so its pool is lit like a lantern's ring. Only
   this picture: the rules' lights (lanternLights) are unchanged */
function vxFallLight(){const F=G.w&&G.w.fall;return F?[[(F.x+.5)*T,(F.face+1.2)*T,WARREN.light*1.4]].concat(F.cave?[[(F.cave.x+.5)*T,(F.cave.y-.2)*T,WARREN.light*1.3]]:[]):[]/* and the crystals light their cave (Z-229) */}
/* Phase 21.8: the lanterns on its bridges light the deck and the water round them, so a crossing can be found in the dark. This picture only, too */
function vxBridgeLight(){return((G.w&&G.w.bridges)||[]).map(b=>[(b.x0+b.x1+1)/2*T,(b.y0+b.y1+1)/2*T,Math.max(WARREN.light,(b.x1-b.x0+3)*T*.62)])}
/* Your flashlight (F): a cone from the hero towards the aim, worked out on the ground. The others': lampOthers */
function vxLamp(){const p=G.p;if(!torchOn||!p||p.deadT>0||p.respawnT>0)return null;const f=W3.f,P=vxScreen(p.x,p.y,18+(p.fz||0)),a=relaxPov()?RXC.yaw:p.face,R=f.cam&&f.cam.R0||FX3.mod.ISO_R,U=f.cam&&f.cam.FU||FX3.mod.ISO_U,cx=Math.cos(a),cy=Math.sin(a),k=P.k||f.s;
  return{on:1,u:P.x/W,v:1-P.y/H,ax:cx*R[0]+cy*R[1],ay:cx*U[0]+cy*U[1],sx:W/k,sy:H/k/Math.sin(f.cam?f.cam.th:FX3.mod.ISO_ELEV)}}
/* the same in Pixel 3D, whose picture is the map seen straight from above */
function pxLamp(){const L=torchAt(),f=W3.f;return L&&{on:1,u:((L.x-f.cx)*zoom+W/2)/W,v:1-((L.y-TORCH.up-(L.z||0)-f.cy)*zoom+H/2)/H,ax:Math.cos(L.a),ay:-Math.sin(L.a),sx:W/zoom,sy:H/zoom}}
/* the others' (torchOthers): in the voxel view where they stand on the map, as the shader knows where on the map each dot of the picture lies; in Pixel 3D the picture is the map */
function lampOthers(){const L=torchOthers(),f=W3.f;return L.length?{l:L.map(o=>f.iso?[o.x,o.y,o.z,o.a]:[o.x,o.y-TORCH.up-o.z,0,o.a]),s:[f.cx,f.cy,W/zoom,-H/zoom]}:null}
/* Name tags are drawn straight on the screen, at full sharpness and never smaller than is easy to read */
function vxTags(){const f=W3.f;if(!f){W3.tags=[];return}if(f.cam&&f.cam.tp>.5&&G.p){povTags(W3.tags||[]);W3.tags=[];return}const tp=f.cam&&f.cam.tp||0,bk=vxBodyK(),ce=f.cam?Math.cos(f.cam.th):1;for(const t of W3.tags||[]){const o=t.o,P=vxScreen(o.x,o.y,(o.fz||0)+(o.stats?pkUp(o):0)),k=Math.max((t.min||1.12)*clamp(hudK,1,1.5),f.s*.66),up=t.up*(f.s+((P.k||f.s)*1.3*bk*ce-f.s)*tp);ctx.save();ctx.setTransform(dpr*k,0,0,dpr*k,Math.round(dpr*(P.x-k*o.x)),Math.round(dpr*(P.y-up-k*(o.y-t.up))));try{t.draw()}finally{ctx.restore()}}W3.tags=[]}
function w3End(lt){
  ctx=ctx0;W3.d3=false;shadowTo=null;
  ctx.setTransform(1,0,0,1,0,0);ctx.clearRect(0,0,canvas.width,canvas.height);
  // back to the screen with the usual world transform, for damage numbers and callouts
  ctx.setTransform(zoom*dpr,0,0,zoom*dpr,(W/2-W3.f.cx*zoom)*dpr,(H/2-W3.f.cy*zoom)*dpr);
  if(W3.f.iso){vxShrink();vxDust();vxBlobs()}
  if(W3.f.iso)vlyRelax();vxHills();const pcs=W3.f.iso&&pcOn()&&!(W3.opts.look>1);
  W3.frame=Object.assign({W,H,dpr,pc:pcs?pcShown():null,lamps:pcs?pcLamps():null,fac:pcs&&havenEvil()?'villain':'hero',low:picVeg(),touch:touchMode,cards:W3.cards,opts:W3.f.iso?{pal:false,ink:false,dither:false}:W3.opts,heroes:W3.heroes,forms:W3.forms,blocks:W3.blocks,flames:W3.flames,more:W3.more,rings:W3.rings,real:W3.f.iso?realFires():null,air:W3.air,hero:W3.f.iso&&G.p&&!(G.p.deadT>0)?{x:G.p.x,y:G.p.y,z:G.p.fz||0}:null,fade:W3.opts.wallFade!==false&&!(G.p&&G.p.fz>150)&&!(tpWant()&&(tpRoom()||byFall(G.p)))&&!relaxPov()&&!fpOn(),pfade:W3.opts.wallFade!==false&&!(G.p&&G.p.fz>150)&&!(tpWant()&&tpRoom())&&!relaxPov()&&!fpOn(),rfade:tpWant()&&!fpOn()&&(tpRoom()||{}).k==='bunk'/* the barracks' furniture (ROOM_THIN) */,tide:G.tide||0,riders:G.relax&&W3.f.iso?relaxRiders3D():null,perks:W3.f.iso?pkScene():null,bodyK:vxBodyK()*benchK(),benchAt:benchMid,fall:wxAir(),wx:{snow:WV.snow,wet:WV.wet,rain:WV.rain,wind:WV.wind,dir:WV.dir,gloom:Math.min(1,WV.gloom)*(1-(W3.rf||0)),storm:(WV.storm||0)*(1-(W3.rf||0)),flash:WV.flash||0}},W3.f,lt,W3.f.iso?{fx:vxFx(),fxDbg:W3.opts.fxDebug||0,dark:lt.night*(1-.65*(W3.rf||0)),lamp:vxLamp(),oth:lampOthers(),outline:W3.opts.outline!==false,xray:W3.opts.xray!==false&&!fpOn(),fg:vxFgKind(),still:camCalm()||reduced,fgSeed:G.stage||1,hour:G.stage===8&&!G.story&&W3.f.cam&&W3.f.cam.tp>.5?0:skyHour(),murk:vxMurk(),stage:G.stage,cut:vxCuts(),push:vxPushers(),tp:W3.f.cam&&W3.f.cam.tp||0,zb:vxBlur(),hd:tpHd()}:{lamp:pxLamp(),oth:lampOthers()});
  // text held back from the pixel layer is drawn here at full screen resolution
  const o=FX3.layer.overCtx,S=ctx.getTransform(),list=W3.f.iso?(FX3.layer.underCtx.__txt||[]):(o.__txt||[]);ctx.save();
  let far=1;for(const t of list){if(W3.f.iso){const m=W3.baseInv.multiply(t.m),p=m.transformPoint(new DOMPoint(t.x,t.y)),a=vxAnchor(p.x,p.y),P=vxScreen(a.x,a.y,a.z+(a.f||0)),pv=W3.f.cam&&W3.f.cam.tp>.5&&G.p,k=pv?clamp(.4+P.k*.22,.7,1.25):W3.f.s;far=pv?clamp((720-Math.hypot(a.x-G.p.x,a.y-G.p.y))/160,0,1):1;if(far<=0||pv&&P.w<CAM_NEAR_TP)continue;
      ctx.setTransform(dpr*k*m.a,dpr*k*m.b,dpr*k*m.c,dpr*k*m.d,dpr*(P.x-k*(m.a*t.x+m.c*t.y)),dpr*(P.y-k*(m.b*t.x+m.d*t.y)))}
    else ctx.setTransform(S.multiply(W3.baseInv).multiply(t.m));ctx.font=t.font;ctx.fillStyle=t.fill;ctx.strokeStyle=t.stroke;ctx.lineWidth=t.lw;ctx.lineJoin=t.lj;ctx.textAlign=t.al;ctx.textBaseline=t.bl;ctx.globalAlpha=t.ga*far;
    if(t.mw===undefined)ctx[t.op](t.s,t.x,t.y);else ctx[t.op](t.s,t.x,t.y,t.mw)}
  ctx.restore();list.length=0;
}
/* Text on the 3D overlay would be drawn at pixel-art resolution and dithered, so it looks blurry.
   Names, levels, labels and timers are kept aside instead and drawn crisp on the screen in w3End. */
function w3Text(c){if(c.__txt)return;c.__txt=[];const P=CanvasRenderingContext2D.prototype;
  for(const op of ['fillText','strokeText'])c[op]=function(s,x,y,mw){if(!W3.d3||W3.baking)return mw===undefined?P[op].call(this,s,x,y):P[op].call(this,s,x,y,mw);
    this.__txt.push({op,s:String(s),x,y,mw,m:this.getTransform(),font:this.font,fill:this.fillStyle,stroke:this.strokeStyle,lw:this.lineWidth,lj:this.lineJoin,al:this.textAlign,bl:this.textBaseline,ga:this.globalAlpha})}}
/* FPS meter (owner request 2026-12-09): shown only while the voxel view draws. It counts the real gaps between frames, so time
   the GPU spends (Voxel: Enhanced) shows too, and updates twice a second: frames a second, the slowest frame and the voxel quality. */
const fpsEl=$('fpsm'),FPS={last:0,from:0,n:0,worst:0,s:''};
/* below the banner while one stands over the meter, back up after it */
function fpsClear(){let x=0,y=0;if(!fpsEl.hidden&&performance.now()-BANNER_AT.at<200){const l=fpsEl.offsetLeft,t=fpsEl.offsetTop;if(l<BANNER_AT.r&&l+fpsEl.offsetWidth>BANNER_AT.l&&t<BANNER_AT.b&&t+fpsEl.offsetHeight>BANNER_AT.t){y=Math.ceil(BANNER_AT.b-t+8);const b=$('fx3btn');if(b&&b.offsetParent)x=Math.min(0,b.offsetLeft-10-l-fpsEl.offsetWidth)}}
  const s=y?'translate('+x+'px,'+y+'px)':'';if(s!==FPS.s){FPS.s=s;fpsEl.style.transform=s}}
function fpsTick(now,on){
  if(!on||!fpsOn()){FPS.last=0;if(!fpsEl.hidden)fpsEl.hidden=true;return}
  const d=FPS.last?now-FPS.last:0;FPS.last=now;fpsClear();
  if(!d||d>5000){FPS.from=now;FPS.n=FPS.worst=0;return}// the first frame, or a hidden tab (menus reset it above), starts a fresh count
  FPS.n++;if(d>FPS.worst)FPS.worst=d;const t=now-FPS.from;if(t<500)return;
  // GRAPHIC_UP_PLAN Phase 2: the frame's draw calls and triangles, with a mark when they pass the budget (world.js BUDGET)
  const st=FX3.layer&&FX3.layer.stats?FX3.layer.stats().draw:null,dr=st?' · '+st.calls+' draws'+(st.calls>st.budget.calls?' (over)':'')+' · '+(st.tris/1e6).toFixed(1)+'M triangles'+(st.tris>st.budget.tris?' (over)':''):'';
  const f=FPS.n*1000/t;fpsEl.textContent=(f<10?f.toFixed(1):Math.round(f))+' fps · worst '+Math.round(FPS.worst)+' ms · '+(hybridRays()?'Enhanced '+voxQSaved:'Standard')+(W3.frame&&W3.frame.tp>.5&&tpHd()?' HD':'')+dr;fpsEl.hidden=false;FPS.from=now;FPS.n=FPS.worst=0}
function drawFx3(now){
  const show=!!(W3.frame&&w3On());fx3Canvas.hidden=!show;if(!show){fpsTick(0,false);W3.frame=null;return}
  const t0=performance.now();fpsTick(t0,!!W3.frame.iso);if(W3.frame.iso)vxSpeed(t0);
  W3.frame.train=exTrain();try{FX3.layer.frame(W3.frame)}catch(e){fx3Off(e.message)}
  W3.frame=null;
  // a device that keeps missing frames gets the classic view
  const dt=performance.now()-t0;W3.slowT+=1;W3.slow=W3.slow*.97+Math.min(dt,60)*.03;/* one long hitch is not a slow device */
  if(W3.slowT>180&&W3.slow>22){if(vxOn()){W3.slowT=0;W3.slow=0;vxStepDown();return}if(touchMode&&ppSlow()){W3.slowT=0;W3.slow=0;return}store.set('dayrim-gfx','classic');fx3Off('too slow ('+W3.slow.toFixed(1)+' ms)',true);if(G)G.banner={t:4,a:'3D was too slow just now',b:'Now in Classic 2D. Graphics in the menu turns it back on'}}
}
{if(store.get('dayrim-gfx')==='hybrid'){store.set('dayrim-gfx','voxel');setVoxFx('enhanced')}if(store.get('dayrim-vox')==='1'&&store.get('dayrim-gfx')!=='classic')store.set('dayrim-gfx','voxel');store.set('dayrim-vox','');fx3Button.textContent=gfxLabel();if(gfxMode()!=='classic')setFx3(true)}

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
const VX_LITE={res:.66,ms:42,sharpMs:27,vsMs:34,warm:240,soon:75,cap:250};
const vxLight=()=>W3.opts.vxLight!==undefined?!!W3.opts.vxLight:store.get('dayrim-voxlite')==='1'||!!(window.matchMedia&&matchMedia('(pointer:coarse)').matches);
/* Phones (owner 2026-12-23: "lower graphic"): on a touch screen the picture is Low unless Settings says Full: at most PHONE.dpr dots per CSS pixel, half
   the shadow map and only every second frame, plants to PHONE.veg of the usual distance, and a nearer horizon in third and first person */
const PHONE={dpr:1.5,veg:.6,maxW:1500};let phoneQSaved=store.get('dayrim-phoneq');
const phoneLow=()=>touchMode&&phoneQSaved!=='full';
/* the picture a weak device gets (owner 2026-12-24: "adjust the graphic, if pc/mobile not suitable"): what a phone's Low has, on any device, and on a phone
   even less (LOWEST: the share of the dots, the plants' distance and the horizon) */
const LOWEST={res:.5,veg:.4,maxW:1100},picLow=()=>phoneLow()||VX_SPD.low,picVeg=()=>!picLow()?0:phoneLow()&&VX_SPD.low?LOWEST.veg:PHONE.veg,picFar=()=>!picLow()?TP_K.maxW:phoneLow()&&VX_SPD.low?LOWEST.maxW:PHONE.maxW;
function setPhoneQ(v){phoneQSaved=v==='full'?'full':'';store.set('dayrim-phoneq',phoneQSaved);resize()}
const VX_SPD={n:0,avg:0,last:0,light:null,plain:store.get('dayrim-voxres')==='1',low:store.get('dayrim-voxlow')==='1'};
/* Voxel pictures are drawn at the screen's full resolution (owner request 2026-12-02: sharper heroes). A screen that cannot keep
   up (VX_LITE.sharpMs a frame) goes back to one dot per CSS pixel first, then to the light view. DAYRIM_GFX.vxRes forces a value. */
const vxRes=()=>W3.opts.vxRes!==undefined?+W3.opts.vxRes:touchMode?!phoneLow()?1:VX_SPD.low?LOWEST.res:VX_SPD.light?VX_LITE.res:VX_SPD.plain?1:Math.min(2,Math.max(1,dpr)):hdRes(VX_SPD.low?3:VX_SPD.light?2:VX_SPD.plain?1:0);
/* With a mouse the picture counts in lines, like other games (owner 2026-12-23): 1440 at best, 1080 when that is too slow and 900 in the light
   view, never more than the screen has. Before, a Mac's screen asked for over 2000 lines, was too slow, and fell to .66 of a dot: a soft picture */
const HD_LINES=[1440,1080,900,720],hdRes=(k,h=H,d=dpr)=>Math.min(Math.max(1,d),2,Math.max(k>2?.5:1,HD_LINES[k]/Math.max(1,h)));
/* what an older version found too slow was measured on far more dots: look again, once */
if(store.get('dayrim-hd')!=='2'){store.set('dayrim-hd','2');store.set('dayrim-voxres','');if(!(window.matchMedia&&matchMedia('(pointer:coarse)').matches))store.set('dayrim-voxlite','');VX_SPD.plain=false}
const isHero=c=>!!(c&&ROSTER.hero[c]);
const vxAllowed=()=>!!(G&&G.mode==='play'&&!G.story&&G.p&&(isHero(G.p.char)||vxCast('me')));
function vxOn(){return !!(VX.on&&FX3.enabled&&FX3.layer&&FX3.mod&&w3On())}
async function vxStart(){
  if(VX.on||VX.starting||!vxAllowed())return;VX.starting=true;
  try{if(!FX3.enabled||!FX3.layer)await setFx3(true);if(!FX3.layer||!FX3.mod)return;VX_SPD.light=vxLight();FX3.layer.setVoxel(true,VX_SPD.light);vxSpeedReset();VX.on=true;VX.end=Infinity;moveRot=FX3.mod.ISO_TURN}
  finally{VX.starting=false;vxButton()}
}
function vxStop(why){
  if(!VX.on)return;VX.on=false;moveRot=0;TP.k=0;TP.px=null;if(FX3.layer)FX3.layer.setVoxel(false);
  if(why&&G&&G.mode==='play')G.banner={t:3,a:'Voxel view off',b:why};vxButton();
}
function vxSpeedReset(){VX_SPD.n=0;VX_SPD.avg=0;VX_SPD.last=0}
function vxSpeed(now){const d=VX_SPD.last?now-VX_SPD.last:0,force=W3.opts.vxLight;VX_SPD.last=now;
  if(force!==undefined){if(!!force!==VX_SPD.light){VX_SPD.light=!!force;FX3.layer.setVoxel(true,VX_SPD.light)}return}if(!d||d>VX_LITE.cap)return;// pauses and hitches do not count
  /* far too slow: don't wait for long, and take the small steps all at once. In a match (vsView) the picture has to run faster than elsewhere */
  const lim=VSV.on?Math.min(VX_LITE.vsMs,vxRes()>1?VX_LITE.sharpMs:VX_LITE.ms):vxRes()>1?VX_LITE.sharpMs:VX_LITE.ms,far=VX_SPD.avg>lim*1.6;
  VX_SPD.n++;VX_SPD.avg=VX_SPD.n<30?d:VX_SPD.avg*.97+d*.03;if(voxLvl()==='auto'&&VX_SPD.n>(far?VX_LITE.soon:VSV.on?VX_LITE.warm/2:VX_LITE.warm)&&VX_SPD.avg>lim)vxStepDown(far)}
/* The speed check turns the camera plan's extras off first, cheapest loss first (A7): light shafts, depth of field, foreground
   props, ground marks, then fog. Only then does it drop the resolution and move to light voxel. Kept for the session.
   With Voxel: Enhanced on, the player has asked for the dearer picture, so nothing is cut: a slow device gets one tip per
   session pointing at Voxel: Standard. (The ray cost is on the GPU, which the CPU-time check in drawFx3 cannot see; this
   frame-gap check is the one that notices it.) */
/* the new land's own pieces go first: mist (and the lights brighter than white), nets of light, the fine grain of rock and ground, the middle storey */
const VX_CUTS=['vmist','vnets','vgrain','vmid','shafts','dof','fg','marks','fog'];
const vxCuts=()=>{const n=VX_SPD.cut||0,o={};for(let i=0;i<n;i++)o[VX_CUTS[i]]=true;return o};
/* Graphics level in Settings: automatic (the check above), or held at full, light or lowest */
const VOX_LVLS=['auto','full','light','low'],VOX_LVL_N={auto:'Automatic',full:'Full',light:'Light',low:'Lowest'};
let voxLvlSaved=store.get('dayrim-voxlvl');
const voxLvl=()=>VOX_LVLS.includes(voxLvlSaved)?voxLvlSaved:'auto',voxLvlNow=()=>VX_SPD.low?'lowest':VX_SPD.light?'light':VX_SPD.plain||VX_SPD.cut?'lighter':'full';
function setVoxLvl(v){voxLvlSaved=v;store.set('dayrim-voxlvl',v==='auto'?'':v);const low=v==='low',light=low||v==='light';VX_SPD.cut=light?VX_CUTS.length:0;VX_SPD.noFg=light;VX_SPD.plain=light;VX_SPD.low=low;VX_SPD.tpTip=false;store.set('dayrim-voxres',light?'1':'');store.set('dayrim-voxlite',light?'1':'');store.set('dayrim-voxlow',low?'1':'');VX_SPD.light=light||coarsePointer();vxSpeedReset();if(VX.on&&FX3.layer)FX3.layer.setVoxel(true,VX_SPD.light)}
function vxStepDown(far){
  if(hybridRays()&&VSV.on){VX_SPD.noRay=true;vxSpeedReset();G.banner={t:3,a:'Lighter picture, for speed',b:'Enhanced is back after the match'};return}/* a fight has to run smoothly */
  if(hybridRays()){vxSpeedReset();if(!VX_SPD.rayTip&&G&&G.mode==='play'){VX_SPD.rayTip=true;G.banner={t:4,a:'Enhanced voxel is slow here',b:'Choose Voxel: Standard in Settings for speed'}}return}
  if(!VX_SPD.light&&(VX_SPD.cut||0)<VX_CUTS.length){const c=VX_SPD.cut||0;VX_SPD.cut=far?VX_CUTS.length:c<4?newLand&&VLY_ST.has(G.stage)&&!G.story?c+2:5:c+1;/* the first four go two at a time; other stages have none of them */if(VX_SPD.cut>VX_CUTS.indexOf('fg'))VX_SPD.noFg=true;vxSpeedReset();return}
  if(!VX_SPD.light&&!VX_SPD.plain&&vxRes()>1){VX_SPD.plain=true;store.set('dayrim-voxres','1');vxSpeedReset();return}
  if(!VX_SPD.light){VX_SPD.light=true;store.set('dayrim-voxlite','1');FX3.layer.setVoxel(true,true);vxSpeedReset();if(G&&G.mode==='play')G.banner={t:3,a:'Voxel view',b:'Lighter scenery, for speed on this device'};return}
  if(!VX_SPD.low){VX_SPD.low=true;store.set('dayrim-voxlow','1');vxSpeedReset();return}
  if(VSV.on&&vsSlow())return;
  // Pixel 3D has no third-person view: who plays in it keeps it, in the light picture (2026-12-12)
  if(tpWant()){vxSpeedReset();if(!VX_SPD.tpTip&&G&&G.mode==='play'){VX_SPD.tpTip=true;G.banner={t:4,a:'This view is slow here',b:touchMode?'Tap the view button for a lighter one':'Press V for a lighter one'}}return}
  if(touchMode&&ppSlow()){vxSpeedReset();return}/* a phone asks first (phonepick.js) */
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
   DAYRIM_GFX.lineupOnly=['Necromancer',...] shows just those, lineupPose={anim,act,u,moving,ph} holds a pose (act: wind, hit, cast, stun or scared; u: how far along), lineupCards=false leaves the cards out, lineupDown sets how far from the player they stand. */
const lineAt=(p,a,b)=>({x:p.x+(a+b)*Math.SQRT1_2,y:p.y+(b-a)*Math.SQRT1_2});
function lineCard(name,x,y,h){const a=CAST[name],k='card|'+name;if(!a||!ATLAS.complete||!ATLAS.naturalWidth)return;let cv=W3.props.get(k);if(!cv){cv=document.createElement('canvas');cv.width=a.w;cv.height=a.h;cv.getContext('2d').drawImage(ATLAS,a.x,a.y,a.w,a.h,0,0,a.w,a.h);W3.props.set(k,cv)}
  const w=h*a.w/a.h;W3.cards.push({canvas:cv,q:[x-w/2,y-h,x+w/2,y-h,x+w/2,y,x-w/2,y],footY:y})}
function vxLineVillains(p){const only=W3.opts.lineupOnly,names=only||Object.keys(ROSTER.villain),cols=Math.min(10,names.length),gap=120,down=W3.opts.lineupFace!==undefined?+W3.opts.lineupFace:Math.PI/4;
  names.forEach((n,i)=>{const a=((i%cols)-(cols-1)/2)*gap,b=(W3.opts.lineupDown||70)+Math.floor(i/cols)*190,c=lineAt(p,a-22,b),k=lineAt(p,a+38,b-14);W3.heroes.push(Object.assign(vxFoeOf({name:n,x:c.x,y:c.y,ang:down,line:1}),{key:'line:'+n,face:down},W3.opts.lineupPose||{}));if(W3.opts.lineupCards!==false)lineCard(n,k.x,k.y,86);
    // DAYRIM_GFX.lineupShade=true adds each one's Shade in the row behind it, to compare the double with the body you play
    if(W3.opts.lineupShade){const s=lineAt(p,a-22,b+95);W3.heroes.push(Object.assign(vxFoeOf({name:n,x:s.x,y:s.y,ang:down,line:1,shade:true}),{key:'lineshade:'+n,face:down},W3.opts.lineupPose||{}))}})}
/* The bosses (DAYRIM_GFX.lineup='bosses'), in every graphics mode: each one as it stands in the game, at its own size, beside its still picture.
   lineupOnly=['Gloom Eye',...] shows just those, centred; in voxel, lineupPose={act,actT,tel,fin,stag,die,...} holds a block boss in a pose. */
const LINE_BOSS=[];
function lineBosses(D3,VX){const p=G.p;if(!p)return;if(!LINE_BOSS.length)STAGES.forEach((s,i)=>LINE_BOSS.push({kind:'boss',art:s.boss,ah:s.ah/(s.big||1),r:s.r/(s.big||1),ph:i,kit:i+1,act:'walk',actT:0,ang:0,walk:0,line:1}));
  const only=W3.opts.lineupOnly,L=only?LINE_BOSS.filter(e=>only.includes(e.art)):LINE_BOSS,cols=Math.max(1,Math.min(5,L.length));
  L.forEach((e,i)=>{const a=((i%cols)-(cols-1)/2)*280,b=40+Math.floor(i/cols)*250,c=VX?lineAt(p,a-40,b):{x:p.x+a-40,y:p.y+b},k=VX?lineAt(p,a+74,b+6):{x:p.x+a+74,y:p.y+b+6};e.x=c.x;e.y=c.y;
    if(D3){if(VX&&vxBoss(e)){e.ang=W3.opts.lineupFace!==undefined?+W3.opts.lineupFace:Math.PI/4;W3.heroes.push(Object.assign(vxBossOf(e),{uid:'line:'+e.art},W3.opts.lineupPose||{}))}else w3Boss(e,o=>drawBossSprite(ctx,o,G.t));lineCard(e.art,k.x,k.y,e.ah*.5)}else{drawBossSprite(ctx,e,G.t);const q=CAST[e.art],h=e.ah*.5,w=h*q.w/q.h;ctx.drawImage(ATLAS,q.x,q.y,q.w,q.h,k.x-w/2,k.y-h,w,h)}})}
// for checking in the browser console: DAYRIM_GFX.vx and __vx
window.__vx={FX3,VX,W3};
Object.defineProperty(W3.opts,'vx',{get:()=>({on:VX.on,light:VX_SPD.light,ms:+VX_SPD.avg.toFixed(1),blocks:FX3.layer&&FX3.layer.voxInfo?FX3.layer.voxInfo().blocks:0,starting:VX.starting,allowed:vxAllowed(),fx3:FX3.enabled,layer:!!FX3.layer,mod:!!FX3.mod,failed:FX3.failed,w3:w3On(),heroes:(W3.heroes||[]).length,cards:W3.cards.length}),enumerable:false});
// the checks run only while playing: menus, pause and dialogue (the haven's stations open menus) keep the voxel view
setInterval(()=>{if(G&&G.mode==='play'){if(VX.on){if(!vxAllowed())vxStop('');else if(!vxOn()&&!VX.starting&&!FX3.loading)vxStop('')}else if(VX.want&&!VX.starting&&!FX3.failed&&vxAllowed())vxStart()}vxButton()},250);
/* view helpers for the voxel camera (CSS pixels on screen) */
/* z is above the ground where it rises and dips, or the water's surface (three/land.js groundField) */
function vxScreen(x,y,z){const f=W3.f,gs=FX3.mod&&FX3.mod.GROUND,zz=(z||0)+(gs?gs.stand(x,y):0);if(f&&f.cam)return FX3.mod.camProject(f.cam,x,y,zz);const g=f||{cx:G.cam.x,cy:G.cam.y,s:vxScale()};return FX3.mod.isoProject(x,y,zz,g.cx,g.cy,W,H,g.s)}
/* aim: the follow camera casts a ray through the cursor to hand height; the isometric view keeps its own maths */
function vxUnproject(sx,sy){const c=W3.f&&W3.f.cam;if(c&&(c.persp||W3.rise>1))return FX3.mod.camUnproject(c,sx,sy,18);return FX3.mod.isoUnproject(sx,sy,G.cam.x,G.cam.y,W,H,vxScale(),18)}
/* whoever is up on the watchtower, and what happens there, is always drawn: the ground under it can be out of the picture */
function vxInView(o){const f=W3.f;if(o===G.p&&fpOn()/* its middle is behind its own eyes */||o.fz>0||o.z0>200&&o.from==='p'||vxFloor(o.x,o.y)>0)return true;return f.cam?FX3.mod.camInView(f.cam,o.x,o.y,90):FX3.mod.isoInView(o.x,o.y,f.cx,f.cy,W,H,f.s,90)}
/* ---- Follow camera (VOXEL_CAMERA_PLAN.md A1). Drawing only: G.cam stays the rules camera. This one trails the hero on a
   critically damped spring (ω 7 for position, ω 4 for distance and pitch) with a dead zone, leads where they run (0.22 s of
   their speed, up to 70) and leans 12% toward the cursor (up to 60). Hits shake the camera itself (trauma², a little roll).
   Settings: "Camera: Follow / Isometric" (dayrim-vxcam) and "Camera motion: Calm / Full / Reduced" (dayrim-cammotion; prefers
   reduced motion picks Reduced). Light voxel (phones) keeps the isometric camera.
   Calm (the default since 2026-12-10, Phase 5.5, because the owner found Full too dizzy): VCAM_SOFT below. The spring is half
   as quick and never moves faster than 1.3 × the hero's sprint, the dead zone is 24 with a soft edge, look-ahead (36) waits
   for 0.3 s of running one way and the mouse lean (24) ignores flicks; both are smoothed on their own springs, so no target
   jerks the view. A new zone must hold 1 s before the view starts to change. ---- */
const VCAM_K={wPos:7,wDist:4,dead:8,lead:.22,leadMax:70,lean:.12,leanMax:60,snap:400};
/* how far the cursor is from the hero; on a touch screen only a finger moves the view */
const vxLean=p=>({x:mouse.x-p.x,y:mouse.y-p.y}),vxLeans=()=>!touchMode&&mouse.sx!==undefined&&G.mode==='play';
const VCAM_SOFT={wPos:3.5,dead:24,lead:.12,leadMax:36,leadW:1.5,leadAfter:.3,lean:.04,leanMax:24,leanW:2,flick:1500,cap:1.3,sprint:1.9,gvK:4,drift:2};
const VCAM={x:null,y:null,vx:0,vy:0,gx:0,gy:0,gvx:0,gvy:0,hx:0,hy:0,hvx:0,hvy:0,t:null,G:null,th:null,vth:0,dm:1,vdm:0,fov:null,vfov:0,area:null};
let vxCamIso=store.get('dayrim-vxcam')==='iso',camMotion=store.get('dayrim-cammotion')||(reduced?'reduced':'calm');
// a "full" saved before Calm existed becomes Calm once, since the owner found Full too strong (choosing Full again sticks)
if(camMotion==='full'&&!store.get('dayrim-cammotion2')){camMotion='calm';store.set('dayrim-cammotion','calm')}store.set('dayrim-cammotion2','1');
const CAM_MOTIONS=['calm','full','reduced'],camSoft=()=>camMotion==='calm';
const vxFollow=()=>!vxCamIso&&!VX_SPD.light&&W3.opts.camera!=='iso';
const camCalm=()=>camMotion==='reduced';
/* The ground area matches the isometric view at 40°: the follow camera's scale is the isometric one times this */
function vxAreaK(s){const M=FX3.mod,k=W+'x'+H;if(VCAM.area&&VCAM.area.k===k)return VCAM.area.v;
  const a=M.camArea(M.camFit({cx:0,cy:0,s,th:M.ISO_ELEV,W,H})),b=M.camArea(M.camFit({cx:0,cy:0,s,th:M.ISO_ELEV,W,H,persp:true}));VCAM.area={k,v:Math.sqrt(b/a)};return VCAM.area.v}
/* Camera zones (A2): the view each frame wants (pitch, distance multiplier, field of view and blend rate), worked out from
   the map round the hero; three/camera.js holds the table. The view never changes zone in a dodge or a held attack, and
   "Camera motion: Reduced" keeps one fixed follow view. The stage fly-in starts each new stage; any key skips it. */
function vxDense(p){const t=G.t;if(VCAM.denseT!==undefined&&Math.abs(t-VCAM.denseT)<.5)return VCAM.dense;VCAM.denseT=t;const cx=p.x/T|0,cy=p.y/T|0;let n=0,w=0;
  for(let y=-6;y<=6;y++)for(let x=-6;x<=6;x++){if(x*x+y*y>36)continue;n++;if(wall(cx+x,cy+y))w++}return VCAM.dense=w/n}
function vxCamWant(){const M=FX3.mod,p=G.p,fov=M.CAM_FOV;if(!p||G.mode==='title')return{th:M.ISO_ELEV,dm:1,fov,w:4,zone:'title'};
  if(VCAM.flyG!==G||VCAM.flyS!==G.stage){VCAM.flyG=G;VCAM.flyS=G.stage;VCAM.flyWait=true;VCAM.flyAt=-1e9}
  if(VCAM.flyWait&&G.mode==='play'){VCAM.flyWait=false;VCAM.flyAt=performance.now()}
  if(VCAM.hold&&(p.dashT>0||p.chg>0))return VCAM.hold;
  let foes=null,boss=null;if(!camCalm()){let n=0,d=0;for(const e of G.enemies){if(e.dead||e.hp<=0)continue;const k=Math.hypot(e.x-p.x,e.y-p.y);if(e===G.boss&&G.arena)boss={d:k};else if(k<300){n++;d=Math.max(d,k)}}foes={n,d}}
  const z=M.camZone({calm:camCalm(),soft:camSoft(),talk:G.mode==='talk'||(typeof DLG!=='undefined'&&DLG.on),boss,foes,haven:!!p.nearSafe&&!(p.fz>150),dense:camCalm()?0:vxDense(p),
    jump:typeof jumpOf==='function'&&jumpOf(p)>=0,fly:camCalm()?-1:(performance.now()-VCAM.flyAt)/1000});
  z.fov=fov;
  // Calm: a new zone must hold for 1 s before the view starts to change (forest and open don't flicker at their edge);
  // talk, the fly-in and the title change at once, and inside one zone its numbers (a fight widening) follow straight away
  if(camSoft()&&VCAM.zw&&z.zone!==VCAM.zw.zone&&!/^(talk|fly|title)$/.test(z.zone)&&!/^(talk|fly|title)$/.test(VCAM.zw.zone)){const now=G.t;
    if(VCAM.zn!==z.zone){VCAM.zn=z.zone;VCAM.znT=now}if(now-VCAM.znT<M.CAM_SOFT.hold)return VCAM.hold=VCAM.zw}
  VCAM.zn=null;VCAM.zw=z;return VCAM.hold=z}
/* Calm look-ahead and mouse lean (Phase 5.5): each on its own critically damped spring. Look-ahead starts only after
   0.3 s of running the same way, so a quick left-right dodge never swings the view; the lean holds still while the cursor
   is flicked faster than 1500 px a second. */
function vxCamSoftAim(p,dt){const K=VCAM_SOFT,M=FX3.mod;if(VCAM.lx===undefined)Object.assign(VCAM,{lx:0,ly:0,lvx:0,lvy:0,mx:0,my:0,mvx:0,mvy:0,runT:0});
  const vx=VCAM.hvx,vy=VCAM.hvy,v=Math.hypot(vx,vy);
  if(v>40){const d=VCAM.rdx!==undefined?(vx*VCAM.rdx+vy*VCAM.rdy)/v:0;VCAM.runT=d>.8?VCAM.runT+dt:0;VCAM.rdx=vx/v;VCAM.rdy=vy/v}else VCAM.runT=0;
  let gx=0,gy=0;if(VCAM.runT>=K.leadAfter){gx=vx*K.lead;gy=vy*K.lead;const l=Math.hypot(gx,gy);if(l>K.leadMax){gx*=K.leadMax/l;gy*=K.leadMax/l}}
  let ax=VCAM.max0||0,ay=VCAM.may0||0;
  if(vxLeans()){const fs=dt>0&&VCAM.msx!==undefined?Math.hypot(mouse.sx-VCAM.msx,mouse.sy-VCAM.msy)/dt:0;VCAM.msx=mouse.sx;VCAM.msy=mouse.sy;
    if(fs<K.flick){const L=vxLean(p);ax=L.x*K.lean;ay=L.y*K.lean;const m=Math.hypot(ax,ay);if(m>K.leanMax){ax*=K.leanMax/m;ay*=K.leanMax/m}}}else{ax=ay=0}
  VCAM.max0=ax;VCAM.may0=ay;
  if(dt>0){const sp=M.camSpring;sp(VCAM,'lx','lvx',gx,K.leadW,dt);sp(VCAM,'ly','lvy',gy,K.leadW,dt);sp(VCAM,'mx','mvx',ax,K.leanW,dt);sp(VCAM,'my','mvy',ay,K.leanW,dt)}
  return{x:VCAM.lx+VCAM.mx,y:VCAM.ly+VCAM.my}}
['keydown','pointerdown'].forEach(n=>addEventListener(n,()=>{if(VCAM.flyAt>0&&performance.now()-VCAM.flyAt<FX3_FLY_MS)VCAM.flyAt=-1e9},{capture:true,passive:true}));
const FX3_FLY_MS=2500;
/* ---- Third person (owner request 2026-12-11): the fourth view on V, on phones too since 2026-12-23. The camera stands behind the hero, above the head,
   and looks over it toward the horizon (the owner's sketch: the bottom of the view meets the ground just in front of the hero,
   who stands low in the picture). It orbits a point TP_K.pz above the feet at TP_K.L, at a pitch the mouse sets; the mouse also
   turns it (pointer lock, ui.js). The hero faces where it looks (tpAim) and W, A, S, D move from its point of view (moveRot).
   Going in and out, the follow camera's settings blend into these over TP_K.blend seconds, with a dolly-zoom punch in the middle
   (the field of view widens while the centre keeps its size) and a zoom blur (post.js). Drawing only: the rules never see it. */
/* Since 2026-12-12 (owner): everything 10% smaller (the body, the height it looks from and its downward angle; the distance stays,
   so the hero really is smaller on screen), and calm when something is in the way. The old check looked along one line behind the hero,
   all or nothing, and chased the answer within a tenth of a second. Now five lines are weighed together (TP_RAYS: how far each
   is turned, and its weight), so a hill beside the view starts to lift the camera before it is in the way, the lift and the
   pull-in each ride a slow spring (wUp, wDown, wIn, wOut: about a second), it lifts by pCol at most and comes in to minF of its
   distance at most, and what is still in the way opens like a window (VX_FADE in three/weather.js) while the camera stays calm.
   Zoom (pov.js povZoom, TP.zm): 0 the normal view, 1 close over the head, 2 the scope: zL the distances, zPz the heights, zFov the fields
   of view.
   Since 2026-12-13 (owner: the crosshair "aligned at the center of the character") the camera stands straight behind the hero at every zoom, and
   its place and where it looks are two things: it circles the hero at a pitch of pMin at least (tpLow) and the lens tilts up from there
   (C.tn, the level lens of camFit), so the mouse can look up at the sky; duck: how much lower it stands then, so the hero stays in the picture. */
const TP_K={L:165,pz:54,fov:56*Math.PI/180,pitch:.126,idleP:.17,idleZ:25,pMin:.03,pMax:.85,pCol:.42,wallH:115,blend:.85,sens:.0032,maxW:2600,aimMin:40,aimMax:560,under:900,ahead:600,punch:.22,minF:.74,hold:1,
  wUp:2,wDown:1.4,wIn:2,wOut:1.4,zL:[165,86,62],zPz:[54,47,44],zTop:[26,34,46],topW:1400,duck:15,soft:.03,zFov:[56,33,15].map(d=>d*Math.PI/180)};
const TP_RAYS=[[0,.36],[-.16,.2],[.16,.2],[-.34,.12],[.34,.12]];
/* yaw, el: where the aim looks (radians; el down from the horizon), pitch: the camera's part of el, ax, ay: the crosshair from the middle of the
   view (ax stays 0), mx, my, nx, ny: mouse movement still to come, cx, cy: the cursor when it is not captured, ft: this frame's length (ui.js tick),
   px, py: the point it circles, hx, hy, wx, wy: the hero's last place and speed */
const TP={k:0,yaw:null,el:TP_K.pitch,pitch:TP_K.pitch,px:null,py:null,hx:0,hy:0,wx:0,wy:0,gz:0,ft:0,v:0,lift:0,vl:0,fr:1,vf:0,ax:0,ay:0,mx:0,my:0,nx:0,ny:0,cx:null,cy:0,foe:null,ad:0,sky:false,zm:0,jz:0,kick:0,fl:0,ar:0};
/* a value for the zoom: the three stops of a table, eased between */
const tpMix=a=>TP.zm<=0?a[0]:TP.zm<1?a[0]+(a[1]-a[0])*TP.zm:a[1]+(a[2]-a[1])*Math.min(1,TP.zm-1);
const tpFov=()=>Math.exp(tpMix(TP_K.zFov.map(Math.log)));
/* how much larger than usual things look through the zoom (1 to about 4): marks drawn in the world get smaller by it, so they do not cover the target */
const tpMag=()=>TP.zm>0?Math.tan(TP_K.zFov[0]/2)/Math.tan(tpFov()/2):1;
/* the camera's view-change motion for the zoom blur: zoomV (ui.js camStep) and the third-person blend's speed */
const CAMFX={zoomV:0};
const tpWant=()=>typeof camMode!=='undefined'&&(camMode===3||camMode===4||!!G&&!!G.relax&&RXC.k==='pov'/* through his eyes, the mouse or a finger looks round */)&&vxOn()&&G.mode!=='title'&&!!G.p;
const tpEase=k=>k<.5?4*k*k*k:1-Math.pow(-2*k+2,3)/2;
const wrapA=a=>((a+Math.PI)%TAU+TAU)%TAU-Math.PI;
/* the pitch the camera circles at for a view that looks this far down: never under pMin, and it comes to a stop there softly */
const tpLow=p=>{const q=(p-TP_K.pMin)/TP_K.soft;return q>12?p:TP_K.pMin+TP_K.soft*Math.log1p(Math.exp(q))};
/* The watchtower in the views from above: the camera rises with the hero (W3.rise, softened; a teleport jumps there) */
function vxRise(){const p=G.p,z=(p&&!(p.respawnT>0)&&p.fz||0)+(G.relax&&p?relaxMid():0)+(p?hillZ(p.x,p.y):0)/* a hill (HILLS) */,t=G.t,dt=Math.min(.1,Math.max(0,t-(W3.riseT===undefined?t:W3.riseT))),r=W3.rise||0;W3.riseT=t;VXU=0;W3.rise=Math.abs(z-r)>(exHero()?900:240)||Math.abs(z-r)<.4?z:r+(z-r)*Math.min(1,dt*(exHero()?6:10))}
/* on a hill everything drawn at a height over flat ground stands that much higher: effect blocks, lights, picture cards */
function vxHills(){const H=G.w&&G.w.hills;if(!H||!H.length||!(W3.f&&W3.f.iso))return;/* onto the ground as it is drawn, which has small bumps of its own (up to 9 off hillZ, Z-296) */const GR=FX3.mod&&FX3.mod.GROUND,up=(x,y)=>{const z=hillZ(x,y);return z>0&&GR?z+(GR.stand(x,y)-z)*Math.min(1,z/12):z},B=W3.blocks;for(let i=0;i<B.length;i+=6){const z=up(B[i],B[i+1]);if(z)B[i+2]+=z}{const F=W3.flames;for(let i=0;i<F.length;i+=7)F[i+2]+=up(F[i],F[i+1])}for(const c of W3.cards){const z=up((c.q[0]+c.q[2])/2,c.footY);if(z)c.z=(c.z||0)+z}}
/* what stands behind the hero along one line: the pitch that looks over it, or (too close for that) how much of the distance is left */
function tpWall(a,pitch,L){const cx=Math.cos(a),cy=Math.sin(a),e=L*Math.cos(pitch);let need=0;for(let d=20;d<=e;d+=10){const x=TP.px-cx*d,y=TP.py-cy*d,hw=wall(x/T|0,y/T|0)?TP_K.wallH:0;if(!hw)continue;/* the castle and the tower: tpSolidBack */
    const t=Math.atan2(hw-TP_K.pz-TP.gz-TP.fl,Math.max(4,d-8));if(t>TP_K.pCol)return[TP_K.pCol,clamp((d-18)/e,TP_K.minF,1)];if(t>need)need=t}return[need,1]}
/* the follow camera fc ({cx,cy,s,th,roll,fov,W,H}) blended with the third-person camera by the eased TP.k; ox, oy: the shake */
/* Phase 13 (owner 2026-12-18, Z-210): the room the hero stands in, for the inside view: the castle's hall or the cave behind the waterfall, as
   {k, x0,y0,x1,y1: its inner walls, top: its ceiling over the floor}, or null outside, dead or up above the walls (the watchtower). The one
   test for it, so the barracks can join here. Inside, the camera stays in the room: it stands lower (pz: a share of the room's height), no
   farther back than the walls behind it (pad) and no higher than the ceiling (under); its walls and roof stay solid and nothing thins out */
const TP_ROOM={pad:16,hut:5/* a small room: the camera stands against its wall */,trim:5.4/* how far beams, sills and the board with its sheets stand out from it */,wall:64/* the castle's furniture stands along its walls */,under:10,pz:.56,min:34,ease:7};
function tpRoom(){const p=G.p,H=FX3.mod&&FX3.mod.houseAt&&FX3.mod.houseAt(HAVEN.w);if(!p||p.deadT>0||!vxOn()||!H)return null;
  if(G.safe&&!G.relax&&!(p.fz>0)){const s=G.safe,hx=H.w/2-H.t,hy=H.d/2-H.t;if(Math.abs(p.x-s.x)<hx&&Math.abs(p.y-s.y)<hy)return{k:'castle',x0:s.x-hx,x1:s.x+hx,y0:s.y-hy,y1:s.y+hy,top:H.wall}}
  /* a watchtower's shaft, on its floor or its ladder: a square inside its round wall */
  if(!G.relax&&p.fz<WATCH.h-40||!(p.fz>0)){const w=inTower(p),q=40;if(w)return{k:'shaft',cx:w.x,cy:w.y,r:46,x0:w.x-q,x1:w.x+q,y0:w.y-q,y1:w.y+q,top:104}}
  {const b=bunkHere();if(b&&!(p.fz>0)){const hx=BUNK.w/2-BUNK.t,hy=BUNK.d/2-BUNK.t;if(Math.abs(p.x-b.x)<hx&&Math.abs(p.y-b.y)<hy)return{k:'bunk',x0:b.x-hx,x1:b.x+hx,y0:b.y-hy,y1:b.y+hy,top:BUNK.h}}}
  const F=G.w&&G.w.fall,C=F&&F.cave;if(C){const x0=(C.x-C.a)*T,x1=(C.x+C.a+1)*T,y0=(C.y-C.b)*T,y1=F.face*T;if(p.x>x0&&p.x<x1&&p.y>y0&&p.y<y1)return{k:'cave',x0,x1,y0,y1,top:FX3.mod.FALLS?FX3.mod.FALLS.mouth*.9:64}}
  return null}
/* the cave is no box: how far back the camera can go before the rock comes down to it (Phase 21.6; near the side walls it used to
   stand in the rock). M.GROUND.ceil: the height of the cave's rock over a point */
function tpCaveBack(M,x,y,a,z,ph){const f=M.GROUND&&M.GROUND.ceil;if(!f)return 1e9;const c=Math.cos(a),s=Math.sin(a),t=Math.tan(ph);for(let d=16;d<320;d+=8)for(const o of [-9,0,9])if(f(x-c*d-s*o,y-s*d+c*o)<TP.gz+z+d*t+TP_ROOM.under)return d-10;return 1e9}
/* how far the camera can stand behind (x,y), looking along a, before it reaches the room's wall */
function tpRoomBack(R,x,y,a){const dx=-Math.cos(a),dy=-Math.sin(a);if(R.r){const ox=x-R.cx,oy=y-R.cy,b=ox*dx+oy*dy;return Math.max(0,-b+Math.sqrt(Math.max(0,b*b-ox*ox-oy*oy+R.r*R.r)))}let t=1e9;if(dx<-1e-6)t=Math.min(t,(x-R.x0)/-dx);if(dx>1e-6)t=Math.min(t,(R.x1-x)/dx);if(dy<-1e-6)t=Math.min(t,(y-R.y0)/-dy);if(dy>1e-6)t=Math.min(t,(R.y1-y)/dy);return Math.max(0,t)}
/* by the waterfall the cliff never thins out (it is hollow, and you looked into it: owner request 2026-12-22, b4); the camera comes in before it instead */
const byFall=p=>{const F=G.w&&G.w.fall;return !!F&&!!p&&Math.abs(p.x-(F.x+.5)*T)<(F.cliff+7)*T&&p.y<(F.face+11)*T};
function cliffBack(x,y,a){const F=G.w.fall,dx=-Math.cos(a),dy=-Math.sin(a);for(let d=6;d<360;d+=6){const X=x+dx*d,Y=y+dy*d;if(Y<(F.face+1)*T+6&&Math.abs(X-(F.x+.5)*T)<(F.cliff+.5)*T+6&&wall(X/T|0,(Y-6)/T|0))return Math.max(4,d-38)}return 1e9}
/* outside, how far the camera can stand behind (x,y), looking along a, before it reaches the castle or the watchtower (2026-12-22): it comes
   in closer there, so their walls never have to sink out of its way (they did until then: "the squashed view") */
const tpBoxBack=(ax,ay,dx,dy,hx,hy)=>{if(Math.abs(ax)<hx&&Math.abs(ay)<hy)return 1e9;let t0=0,t1=1e9;for(const [q,d,h] of [[ax,dx,hx],[ay,dy,hy]]){if(Math.abs(d)<1e-6){if(Math.abs(q)>h)return 1e9;continue}const u=(-h*Math.sign(d)-q)/d,v=(h*Math.sign(d)-q)/d;t0=Math.max(t0,u);t1=Math.min(t1,v)}return t0<t1?t0:1e9};
function tpSolidBack(x,y,a){const dx=-Math.cos(a),dy=-Math.sin(a);let best=1e9;const ball=(cx,cy,r)=>{const ox=x-cx,oy=y-cy,b=ox*dx+oy*dy,c=ox*ox+oy*oy-r*r,q=b*b-c;if(c<=0||q<0||b>0)return;best=Math.min(best,-b-Math.sqrt(q))};
  const p=G.p;if(byFall(p))best=cliffBack(x,y,a);if(!(p&&p.fz>0))for(const w of towers())ball(w.x,w.y,WATCH.r+12);
  {const b=bunkHere();if(b)best=Math.min(best,tpBoxBack(x-b.x,y-b.y,dx,dy,BUNK.w/2+12,BUNK.d/2+12))}const s=G.safe;if(!s||G.relax)return best;const hx=HAVEN.w/2+14,hy=HAVEN.d/2+14,ax=x-s.x,ay=y-s.y;if(Math.hypot(ax,ay)>HAVEN.w+500)return best;
  for(const i of [-1,1])for(const j of [-1,1])ball(s.x+i*HAVEN.w/2,s.y+j*HAVEN.d/2,HAVEN.cor+16);if(Math.abs(ax)<hx&&Math.abs(ay)<hy)return best;
  let t0=0,t1=1e9;for(const [q,d,h] of [[ax,dx,hx],[ay,dy,hy]]){if(Math.abs(d)<1e-6){if(Math.abs(q)>h)return best;continue}const u=(-h*Math.sign(d)-q)/d,v=(h*Math.sign(d)-q)/d;t0=Math.max(t0,u);t1=Math.min(t1,v)}return t0<t1?Math.min(best,t0):best}
const JUMP_TOP=48;/* higher than any jump goes: what is above it is a fall, and the camera comes down with that */
function tpCam(fc,ox,oy){const M=FX3.mod,dt=TP.ft;
  const want=tpWant()?1:0,k0=TP.k,p=G.p;
  if(want&&k0===0){TP.yaw=p?p.face||0:0;TP.el=TP_K.pitch;TP.px=TP.cx=null;TP.ax=TP.ay=TP.mx=TP.my=TP.nx=TP.ny=TP.zm=TP.ar=0}povZoom(dt);if(want)povWatch(dt);povLadder(dt);tpSteer(dt);
  TP.k=reduced||camCalm()?want:clamp(k0+(want?1:-1)*dt/TP_K.blend,0,1);TP.v=dt>0?Math.abs(tpEase(TP.k)-tpEase(k0))/dt:0;
  if(TP.k===0){if(k0>0&&vxOn())moveRot=M.ISO_TURN;return M.camFit(fc)}
  const e=tpEase(TP.k),hx=p?p.x:fc.cx,hy=p?p.y:fc.cy,fz=p&&!(p.respawnT>0)?(p.fz||0)+Math.max(0,(p.lz||0)-JUMP_TOP):0;
  // the point it circles rides along with the hero: it takes over their speed within a twentieth of a second, so a start or a stop is soft and the
  // hero never stays off the middle of the view. A blink is too fast for that and is caught up with; a teleport or a respawn jumps there
  let fresh=false;if(TP.px===null||Math.hypot(hx-TP.px,hy-TP.py)>400||Math.abs(fz-TP.fl)>WATCH.h*.6){TP.px=hx;TP.py=hy;TP.fl=fz;TP.wx=TP.wy=0;TP.gz=M.GROUND?M.GROUND.stand(hx,hy):0;fresh=true}
  else if(dt>0){const v=1-Math.exp(-dt*20),q=1-Math.exp(-dt*22),ok=Math.hypot(hx-TP.hx,hy-TP.hy)<1300*dt?1/dt:0;TP.wx+=((hx-TP.hx)*ok-TP.wx)*v;TP.wy+=((hy-TP.hy)*ok-TP.wy)*v;TP.px+=TP.wx*dt;TP.py+=TP.wy*dt;TP.px+=(hx-TP.px)*q;TP.py+=(hy-TP.py)*q;const rg=G.relax?relaxGround():null;TP.gz+=((rg!==null?rg:M.GROUND?M.GROUND.stand(TP.px,TP.py):0)-TP.gz)*Math.min(1,dt*(hillZ(TP.px,TP.py)>1?16:6));TP.fl+=(fz-TP.fl)*Math.min(1,dt*14)}
  TP.hx=hx;TP.hy=hy;
  // after two minutes without a key it comes round to the hero's face, a little closer (POV_IDLE in pov.js)
  const I=POV_IDLE,io=povSoft(I.of),a=TP.yaw+io*(I.orb+Math.sin(I.drift*.13)*.22),look=TP.pitch+(TP_K.idleP-TP.pitch)*io,pit=tpLow(look),up=Math.max(0,Math.tan(pit)-Math.tan(look)),zi=clamp(TP.zm,0,1),fu=[Math.cos(a),Math.sin(a)];
  // a jump lifts the view by half its height, softly, so the hero rises in the picture without the ground swinging
  TP.jz+=(Math.min(JUMP_TOP,(p&&(p.lz||pkUp(p)))||0)*.5-TP.jz)*Math.min(1,dt*9);
  // on top of the watchtower (hi: 0 to 1 over the last stretch of the climb) it stands a little higher and closer, so the parapet hides less of the land, and it sees farther
  const hi=povSoft(clamp(TP.fl/WATCH.h*3.3-2.3,0,1));
  // something behind the hero: the camera rises a little to look over it and comes in where it is too close for that
  const rf=relaxFarK(),L0=tpMix(TP_K.zL)*(1-.3*io)*(1-.1*hi*(1-zi))*(1+RX_FAR.tp*rf)*(1+BOSS_FAR.tp(BOSS_FAR.big)*BOSS_FAR.far*(1-zi))*(G.relax?relaxRoom():1),pz0=G.relax?relaxMid(TP_BODY,true)+TP.jz:(tpMix(TP_K.zPz)+tpMix(TP_K.zTop)*hi+TP.jz-TP_K.duck*povSoft(clamp(up/.3,0,1))*(1-zi))*(1-io)+TP_K.idleZ*io,bx=TP.px+I.cx*io,by=TP.py+I.cy*io;let gl=0,gf=0;for(const [o,w] of TP_RAYS){const q=tpWall(a+o,pit,L0);gl+=w*Math.max(0,q[0]-pit);gf+=w*q[1]}
  /* the camera holds its angle and distance when something stands behind the hero (owner request 2026-12-17: "dont change the camera angle,
     make the obstruction passed by turning it invisible"): whatever is between it and the hero thins out (the see-through cone, FADE in
     three/weather.js), so the view, the crosshair and the walk are never pushed about. TP_K.hold:0 brings back the old lift and pull-in */
  if(TP_K.hold){gl=0;gf=1}
  if(fresh){TP.lift=gl;TP.fr=gf;TP.vl=TP.vf=0}else if(dt>0){M.camSpring(TP,'lift','vl',gl,gl>TP.lift?TP_K.wUp:TP_K.wDown,dt);M.camSpring(TP,'fr','vf',gf,gf<TP.fr?TP_K.wIn:TP_K.wOut,dt)}
  // zoomed in it stands close enough to the hero to need no lift, only less distance: raised, the scope could not look at the horizon
  let ph=clamp(pit+(G.relax?RX_FAR.tpPitch*(1+rf):0)+Math.max(0,TP.lift)*(1-zi),TP_K.pMin-.012,TP_K.pMax+.2);let lh=L0*Math.cos(ph)*clamp(TP.fr,TP_K.minF*(1-.5*zi),1),pz=pz0;
  // inside a room (tpRoom) the camera comes in to stay inside its walls and under its ceiling, blended in and out over a moment (TP.rk)
  {const R=tpRoom();if(R)TP.rm=R;TP.rk=fresh?(R?1:0):(TP.rk||0)+((R?1:0)-(TP.rk||0))*Math.min(1,dt*TP_ROOM.ease);const Q=TP.rm;
    if(Q&&TP.rk>.001){const k=TP.rk,z=Math.min(pz,Q.top*TP_ROOM.pz),back=Math.min(tpRoomBack(Q,bx,by,a)-(Q.k==='castle'?TP_ROOM.wall:Q.k==='bunk'?TP_ROOM.hut:Q.k==='shaft'?0:TP_ROOM.pad),Q.k==='cave'?tpCaveBack(M,bx,by,a,z,ph):1e9),roof=Math.tan(ph)>.01?(Q.top-TP_ROOM.under-z)/Math.tan(ph):1e9;
      pz+=(z-pz)*k;lh+=(Math.min(lh,Math.max(TP_ROOM.min,Math.min(back,roof)))-lh)*k}}
  {const b=TP.rk>.5?1e9:tpSolidBack(bx,by,a)-6,f=clamp(b/Math.max(1,lh),.12,1);TP.sf=fresh||TP.sf===undefined?f:TP.sf+(f-TP.sf)*Math.min(1,dt*(f<TP.sf?16:5));lh*=Math.min(1,Math.max(TP.sf,Math.min(f,.12)))}
  {const f=fpStep(dt);/* sat down in first person: the eyes turn to where the seat faces, unless the mouse turns them */if(TP.to){if(f<=0||(TP.to.t-=dt)<=0||tpTurning())TP.to=null;else TP.yaw=wrapA(TP.yaw+wrapA(TP.to.a-TP.yaw)*(1-Math.exp(-dt*9)))}if(f>0){lh+=(-FP.fwd-lh)*f;pz+=(FP.eye*(typeof abilSize==='function'?abilSize(p):1)+Math.min(JUMP_TOP,(p&&p.lz)||0)+(p&&VX_SITS.get(p)?vxSitZ(p,VX_SITS.get(p).k):0)-pz)*f}}
  /* on a hill the camera never goes into the slope behind the hero: it rises over it */
  if(G.w.hills&&G.w.hills.length&&lh>4&&M.GROUND){let need=-9;for(const f of [.5,.75,1,1.15]){const x=bx-fu[0]*lh*f,y=by-fu[1]*lh*f;if(hillZ(x,y)>1)need=Math.max(need,(M.GROUND.stand(x,y)+18-TP.gz-TP.fl-pz)/(lh*f))}const g=Math.max(0,Math.atan(need)-ph);TP.hl=fresh?g:(TP.hl||0)+(g-(TP.hl||0))*Math.min(1,dt*(g>(TP.hl||0)?18:4));ph=Math.min(TP_K.pMax+.2,ph+TP.hl)}
  const L=lh/Math.cos(ph),h=TP.gz+TP.fl,Ez=pz+L*Math.sin(ph),ahead=(pz+h)/Math.tan(ph),D=(Ez+h)/Math.sin(ph),fov=tpFov()*(1+TP.kick*.05),st=fc.H/(2*D*Math.tan(fov/2));
  // on the ledge by the waterfall the drawn rock leans out over it: the camera steps aside, off the rock
  {let o=0;const F=G.w.fall;if(byFall(p)&&!tpRoom()){const X=Math.abs(bx-fu[0]*lh-(F.x+.5)*T),Y=by-fu[1]*lh;if(X>1.2*T&&X<(F.cliff+1)*T)o=clamp((F.face+1)*T+56-Y,0,76)}TP.fo=fresh?o:(TP.fo||0)+(o-(TP.fo||0))*Math.min(1,dt*10)}
  const tx=bx+fu[0]*ahead+ox*.6,ty=by+TP.fo+fu[1]*ahead+oy*.6;
  // the blend: the centre, the scale (by its log), the pitch and the turn (the short way round), plus the punch
  const yF=M.ISO_YAW,yaw=yF+wrapA(a-yF)*e,L2=(u,v)=>u+(v-u)*e,punch=reduced?0:Math.sin(Math.PI*e)*TP_K.punch;
  const C=M.camFit({cx:L2(fc.cx,tx),cy:L2(fc.cy,ty),s:Math.exp(L2(Math.log(fc.s),Math.log(st))),th:L2(fc.th,ph),roll:(fc.roll||0)*(1-.5*e),persp:true,fov:L2(fc.fov,fov)+punch,W:fc.W,H:fc.H,yaw});
  // the lens: tilted up where the pitch ends, and by the kick of a shot. The crosshair is where the aim is in that picture, so a camera that has
  // to rise over a hill takes the view along but not the aim
  // since 2026-12-22 the camera itself turns (camTilt): a shifted lens squashed the picture whenever it looked down
  M.camTilt(C,Math.atan(C.tn-(up+TP.kick*.011*(1-TP.zm*.3))*e),e);TP.ay=clamp(C.fy*(Math.tan(TP.el-C.pt)-C.tn),-H*POV_AIM.top,H*POV_AIM.low);
  // what the drawing needs: the hero's depth (fog and focus centre there), how far to draw, what may fade between camera and hero
  const fw=C.Fh[0]*(hx+I.ox-C.E[0])+C.Fh[1]*(hy+I.oy-C.E[1]);const fk=TP.fpk||0,dw=M.camProject(C,hx+I.ox,hy+I.oy,h+27).w;C.tp=e;C.focus=C.Dw+(Math.max(CAM_NEAR_TP,dw)*(1-fk)+FP.focus*fk-C.Dw)*e;if(fk>0)C.near=M.CAM_NEAR+(FP.near-M.CAM_NEAR)*fk;C.maxW=picFar()+TP_K.topW*hi+(1-e)*6000;if(e>.5&&!(fk>0)){const R=tpRoom();if(R||byFall(p))C.near=4;/* the lens behind a wall of the barracks: that wall is not drawn (ROOM_THIN.cut) */if(R&&R.k==='bunk'){const[x,y]=C.E,t=TP_ROOM.trim,o=1e9;C.cut=[x<R.x0?R.x0+t:-o,y<R.y0?R.y0+t:-o,x>R.x1?R.x1-t:o,y>R.y1?R.y1-t:o]}}C.hi=hi;C.back=e>.5?fw+30:1e5;
  if(vxOn())moveRot=yF+wrapA(TP.yaw-yF)*e+Math.PI/2;return C}
const CAM_NEAR_TP=20;
/* Third person draws every body small (owner, 2026-12-11: half size, so no one fills half the view; 2026-12-12: 10% less again):
   heroes, people, minions, villains, bosses, wolves and the quest animals, with their ground shadows. Drawing only: hit areas never
   change. TP_SIZE is each kind's own size when an entry gives none (voxel.js HERO_SIZE, bosses.js, the ghost wolf). The big ones
   shrink a little more, so they still tower over you without filling the picture: TP_BIG (owner: "fix size for the wolf, Dracula beast
   and all big size heroes/villains"). Until 2026-12-12 the werewolf had no entry here and stood at full size. */
const TP_BODY=.45,TP_SIZE={rig:1.55,det:1.55,wolf:1.75,boss:1,form:1,gwolf:1.7},TP_PETS=new Set(['sheep','hound']),TP_BIG={wolf:.86,boss:.84,form:.9,gwolf:.86};
/* a body's own extra factor: the big kinds, the bat form, and anyone drawn much larger than a person (grown by an ability) */
const tpBig=h=>(TP_BIG[h.kind]||1)*(h.bat?.9:1)*(h.kind==='rig'&&h.size>1.9?1.9/h.size:1);
const vxBodyK=()=>{const c=W3.f&&W3.f.cam;return c&&c.tp>0?1-(1-TP_BODY)*c.tp:1};
function vxShrink(){const k=vxBodyK();if(k===1)return;for(const h of W3.heroes){if(h.sleep)continue;/* somebody asleep fills their bed in every view */const d=TP_SIZE[h.kind]||(h.kind==='prop'&&TP_PETS.has(h.prop)?1:0);if(!d)continue;const q=k*(1-(1-tpBig(h))*(1-k)/(1-TP_BODY));h.size=(h.size||d)*q;if(h.blob)h.blob*=q}
  // their marks, bars and names drawn on upright cards (bosses' too) shrink with them, about the feet; labels on things keep their size
  for(const c of W3.cards){if(!c.body)continue;const q=c.q,cx=(q[0]+q[2])/2,fy=c.footY;for(let i=0;i<8;i+=2){q[i]=cx+(q[i]-cx)*k;q[i+1]=fy+(q[i+1]-fy)*k}}}
/* the zoom blur of a view change: amount, then the hero's place on screen (0 to 1, from the bottom left) */
function vxBlur(){if(reduced||camCalm()||!W3.f||!W3.f.cam)return null;const a=Math.min(.1,Math.abs(CAMFX.zoomV)*.2+TP.v*.05);if(a<.004)return null;const p=G.p,P=p?vxScreen(p.x,p.y,28+(p.fz||0)):{x:W/2,y:H/2};return[a,P.x/W,1-P.y/H]}
function vxCamStep(rc){const M=FX3.mod,p=G.p,t=G.t,first=VCAM.x===null||VCAM.G!==G;let dt=first||VCAM.t===null?0:Math.min(.1,Math.max(0,t-VCAM.t));VCAM.t=t;
  const play=p&&G.mode!=='title',hx=play?p.x:rc.x,hy=play?p.y-(G.relax?0:30):rc.y,jump=Math.hypot(hx-VCAM.hx,hy-VCAM.hy)>(exHero()?1600:VCAM_K.snap);
  // a frame with no game step (dt 0) only redraws: the view stays where it is
  if(dt>0&&!jump){const k=Math.min(1,dt*10);VCAM.hvx+=((hx-VCAM.hx)/dt-VCAM.hvx)*k;VCAM.hvy+=((hy-VCAM.hy)/dt-VCAM.hvy)*k}else if(jump||first){VCAM.hvx=VCAM.hvy=0}
  const still=dt===0&&!first&&!jump;if(!still){VCAM.hx=hx;VCAM.hy=hy}
  // where the view wants to be: the hero, led by their speed, leaning toward the cursor
  const soft=camSoft(),K=soft?VCAM_SOFT:VCAM_K;
  let tx=hx,ty=hy;if(still){tx=VCAM.tx;ty=VCAM.ty}else if(play&&G.relax){/* relax mode: the riders stay in the middle */}else if(play&&soft){const L=vxCamSoftAim(p,dt);tx+=L.x;ty+=L.y}else if(play&&!camCalm()){let lx=VCAM.hvx*VCAM_K.lead,ly=VCAM.hvy*VCAM_K.lead,l=Math.hypot(lx,ly);if(l>VCAM_K.leadMax){lx*=VCAM_K.leadMax/l;ly*=VCAM_K.leadMax/l}tx+=lx;ty+=ly;
    if(vxLeans()){const L=vxLean(p);let mx=L.x*VCAM_K.lean,my=L.y*VCAM_K.lean,m=Math.hypot(mx,my);if(m>VCAM_K.leanMax){mx*=VCAM_K.leanMax/m;my*=VCAM_K.leanMax/m}tx+=mx;ty+=my}}
  if(!still&&play){tx+=BOSS_UP.x;ty+=BOSS_UP.y}/* a tall boss's head stays in the picture (bossFarStep) */
  VCAM.tx=tx;VCAM.ty=ty;const want=vxCamWant();
  if(first||jump){Object.assign(VCAM,{x:tx,y:ty,gx:tx,gy:ty,vx:0,vy:0,gvx:0,gvy:0,G,th:want.th,vth:0,dm:want.dm,vdm:0,fov:want.fov,vfov:0,lx:0,ly:0,lvx:0,lvy:0,mx:0,my:0,mvx:0,mvy:0,runT:0});dt=0}
  // the dead zone: small moves of the goal inside it leave the view still. Calm adds a soft edge: past half the zone the
  // goal drifts gently toward the hero, so the hard edge is rarely reached and the view starts moving slowly
  {const ox=VCAM.gx,oy=VCAM.gy,dx=tx-ox,dy=ty-oy,d=Math.hypot(dx,dy);
    if(soft&&dt>0&&d>K.dead*.5){const m=(d-K.dead*.5)*(1-Math.exp(-K.drift*dt));VCAM.gx+=dx/d*m;VCAM.gy+=dy/d*m}
    {const ex=tx-VCAM.gx,ey=ty-VCAM.gy,e=Math.hypot(ex,ey);if(e>K.dead){VCAM.gx=tx-ex/e*K.dead;VCAM.gy=ty-ey/e*K.dead}}
    if(dt>0){const k=Math.min(1,dt*(soft?K.gvK:12));VCAM.gvx+=((VCAM.gx-ox)/dt-VCAM.gvx)*k;VCAM.gvy+=((VCAM.gy-oy)/dt-VCAM.gvy)*k}}
  if(dt>0){const sp=M.camSpring,x0=VCAM.x,y0=VCAM.y,run=VCAM_SOFT.sprint*((p&&p.s&&p.s.speed)||165),/* faster than anybody's sprint (the Zoom Wheel, a +5 ability): the view hurries as much, or they would run out of the picture (seen 2026-12-26) */fast=play&&p.s?Math.max(1,paceOf(p,false,false)/run,exPace()):1,w=K.wPos*(soft?fast:1);sp(VCAM,'x','vx',VCAM.gx,w,dt,VCAM.gvx);sp(VCAM,'y','vy',VCAM.gy,w,dt,VCAM.gvy);
    if(soft&&play)M.camCap(VCAM,x0,y0,K.cap*run*fast,dt);
    const wd=want.w||VCAM_K.wDist;sp(VCAM,'th','vth',want.th,wd,dt);sp(VCAM,'dm','vdm',want.dm,wd,dt);sp(VCAM,'fov','vfov',want.fov,wd,dt)}
  // shake: hits add trauma (G.shake, up to 12, fading fast); the camera moves by trauma² and rolls a little
  const sh=M.camShake(G.shake>.05?G.shake/10:0,performance.now()/1000,camCalm()||reduced,soft),ox=sh.x,oy=sh.y,roll=sh.roll;VCAM.zone=want.zone;
  // up on the watchtower the whole camera stands that much higher (the hero keeps the same size) and shows up to a fifth more
  const s0=vxScale()*vxAreaK(vxScale())/VCAM.dm*(1-.22*clamp(W3.rise/WATCH.h,0,1)),D0=H/(2*s0*Math.tan(VCAM.fov/2)),si=Math.sin(VCAM.th),uk=W3.rise*Math.cos(VCAM.th)/si,s=s0*D0/(D0+W3.rise/si);
  const C=tpCam({cx:VCAM.x+ox+M.ISO_U[0]*uk,cy:VCAM.y+oy+M.ISO_U[1]*uk,s,th:VCAM.th,roll,persp:true,fov:VCAM.fov,W,H},ox,oy);return relaxShot()&&relaxCam()||cineCam()||C}
/* ---- Ground marks (A5): footprints in sand, snow and mud, scorch after fire, cracks after slams, frost after big icy rings
   (other rings are hits, heals and buffs, so they leave nothing). Pooled:
   at most 64 (16 on light voxel), each fading over 12 s (footprints 6 s), drawn on the voxel ground layer. An effect seen
   twice in one second at the same spot (online snapshots rebuild them) makes one mark. ---- */
const VX_MARK=[],VX_FXSEEN=new WeakSet(),VX_MARKED=new Map(),VX_MARK_K={life:12,foot:6,max:64,lite:16};
const VX_SCORCH=new Set(['meteorhit','flamewave','flamepillar','bossult','hgAsh']),VX_CRACK=new Set(['shieldslam','anvilslam','fissure','anvilfall']),VX_ICY=/^#(8fe0ff|bff0ff|8fd6ff|a4eaff|dcfcff)/i;
function vxMark(k,x,y,r,a){if(vxCuts().marks||reduced&&k==='foot')return;const max=VX_SPD.light?VX_MARK_K.lite:VX_MARK_K.max;while(VX_MARK.length>=max)VX_MARK.shift();VX_MARK.push({k,x,y,r,a:a||0,t:G.t,s:Math.random()*1000|0})}
function vxMarksScan(){const now=G.t;for(const f of G.fx){if(VX_FXSEEN.has(f))continue;VX_FXSEEN.add(f);if(f.x===undefined)continue;
    let k=null,r=0;if(VX_SCORCH.has(f.k)){k='scorch';r=Math.min(70,f.r||f.to||40)}else if(VX_CRACK.has(f.k)){k='crack';r=Math.min(90,f.to||f.r||60)}else if(f.k==='ring'&&(f.to||0)>=80&&(f.m||0)>=.3&&VX_ICY.test(f.c||'')){k='frost';r=Math.min(110,f.to*.5)}
    if(!k)continue;const key=k+(f.x/20|0)+','+(f.y/20|0),t=VX_MARKED.get(key);if(t!==undefined&&now-t<1)continue;VX_MARKED.set(key,now);vxMark(k,f.x,f.y,r)}
  if(VX_MARKED.size>200)for(const [k,t] of VX_MARKED)if(now-t>2)VX_MARKED.delete(k)}
/* a footprint on every step on soft ground, left and right: snow when it has settled, mud when wet, else sandy paths */
function vxFootMark(p){const s=strideOf(p);if(!s.step||smGlides(p)||!p.moving||p.dashT>0||!G.w||!G.w.ground||(typeof jumpOf==='function'&&jumpOf(p)>=0))return;
  const tx=p.x/T|0,ty=p.y/T|0,gk=G.w.ground[ty*MW+tx]||0;if(gk===2||gk===3||gk===4||wall(tx,ty))return;const k=WV.snow>.35?'snow':WV.wet>.45?'mud':gk===1?'sand':null;if(!k)return;
  const a=p.moveA||0,n=VX_MARK.length;vxMark('foot',p.x+Math.sin(a)*4*s.side,p.y-Math.cos(a)*4*s.side,k==='snow'?1.2:1,a);/* 21.19: vxMark adds nothing when the speed check has cut the marks (or with Reduced motion); a full list stays as long, so look at the last one's time */const m=VX_MARK[VX_MARK.length-1];if(m&&(VX_MARK.length>n||m.t===G.t&&m.k==='foot'))m.g=k}
function vxMarks(){if(!W3.f||!W3.f.iso)return;vxMarksScan();if(!VX_MARK.length)return;const g=W3.uctx,now=G.t;g.save();
  for(let i=VX_MARK.length-1;i>=0;i--){const m=VX_MARK[i],age=now-m.t,life=m.k==='foot'?VX_MARK_K.foot:VX_MARK_K.life;if(age>life||age<-1){VX_MARK.splice(i,1);continue}
    const al=Math.min(1,Math.max(0,age)*5)*(1-age/life),R=m.r,sd=m.s;g.globalAlpha=al;
    if(m.k==='foot'){g.save();g.translate(m.x,m.y);g.rotate(m.a);g.fillStyle=m.g==='snow'?'rgba(88,104,140,.72)':m.g==='mud'?'rgba(24,17,10,.62)':'rgba(62,46,26,.5)';g.beginPath();g.ellipse(0,0,7.5*R,4*R,0,0,TAU);g.fill();g.restore()}
    else if(m.k==='scorch'){const q=g.createRadialGradient(m.x,m.y,0,m.x,m.y,R);q.addColorStop(0,'rgba(18,12,8,.62)');q.addColorStop(.6,'rgba(30,20,12,.4)');q.addColorStop(1,'rgba(30,20,12,0)');g.fillStyle=q;g.beginPath();
      for(let k=0;k<14;k++){const a=k/14*TAU,r=R*(.7+.3*Math.sin(sd+k*2.7));k?g.lineTo(m.x+Math.cos(a)*r,m.y+Math.sin(a)*r):g.moveTo(m.x+Math.cos(a)*r,m.y+Math.sin(a)*r)}g.fill()}
    else{const ice=m.k==='frost';if(ice){const q=g.createRadialGradient(m.x,m.y,0,m.x,m.y,R);q.addColorStop(0,'rgba(225,242,255,.55)');q.addColorStop(1,'rgba(225,242,255,0)');g.fillStyle=q;g.beginPath();g.arc(m.x,m.y,R,0,TAU);g.fill()}
      g.strokeStyle=ice?'rgba(235,248,255,.7)':'rgba(26,20,16,.62)';g.lineWidth=ice?1.6:2.2;g.beginPath();
      for(let k=0;k<7;k++){let a=k/7*TAU+sd,x=m.x,y=m.y;g.moveTo(x,y);for(let j=0;j<4;j++){a+=Math.sin(sd+k*3+j*1.7)*.5;const l=R*(.18+.1*Math.sin(sd*j+k));x+=Math.cos(a)*l;y+=Math.sin(a)*l;g.lineTo(x,y)}}g.stroke()}}
  g.restore()}
/* Contact shadows (A5): a soft blob under every body on top of the sun's shadow */
const VX_NOBLOB=new Set(['prop','house','wpn']);
function vxBlobs(){const g=W3.uctx;if(!g)return;g.save();g.setTransform(W3.base);for(const h of W3.heroes){if(VX_NOBLOB.has(h.kind)||h.x===undefined||h.dead||h.up>0)continue;const r=(h.blob||12*(h.size||1))*(h.z>4?.7:1),q=g.createRadialGradient(h.x,h.y,0,h.x,h.y,r);
    q.addColorStop(0,'rgba(10,8,6,.34)');q.addColorStop(1,'rgba(10,8,6,0)');g.fillStyle=q;g.fillRect(h.x-r,h.y-r,r*2,r*2)}g.restore()}
/* Plants push aside (A5): up to 16 pushers for the plant shader, the nearest first: players, then enemies, villagers and animals
   (owner, 2026-12-17: grass moves when any body crosses it), each by its size, then blasts while they spread */
function vxPushers(){const out=[],p=G.p;if(!p||reduced)return out;for(const q of G.players||[p]){if(q.deadT>0||q.respawnT>0||q.fz>0)continue;out.push([q.x,q.y,44,1])}
  const body=(o,r)=>{if(!o||o.dead||o.hp<=0||o.fz>0||o.x===undefined||Math.abs(o.x-p.x)>900||Math.abs(o.y-p.y)>900)return;out.push([o.x,o.y,Math.min(110,Math.max(26,r*2.6)),1])};
  for(const e of G.enemies||[])if(!e.pl)body(e,e.r||12);for(const c of G.npcs||[])body(c,c.r||9);for(const c of G.fauna||[])if(!(c.z>16)&&c.k!=='fish')body(Object.assign({hp:1},{x:c.x,y:c.y}),FAUNA.kinds[c.k].r);if(G.boss&&!(G.enemies||[]).includes(G.boss))body(G.boss,G.boss.r||30);
  for(const f of G.fx){if(f.k!=='ring'||!(f.to>=60)||!(f.m>0))continue;const u=1-f.t/f.m;if(u<0||u>1)continue;out.push([f.x,f.y,f.r+(f.to-f.r)*u+20,1.5*(1-u)])}
  out.sort((a,b)=>Math.hypot(a[0]-p.x,a[1]-p.y)-Math.hypot(b[0]-p.x,b[1]-p.y));return out.slice(0,16)}
/* foreground clumps for the follow camera: branches where the trees are thick, tall grass elsewhere (A3) */
const vxFgKind=()=>W3.f&&W3.f.cam&&W3.f.cam.persp&&!(W3.f.cam.tp>0)&&!VX_SPD.light&&W3.opts.foreground!==false&&!VX_SPD.noFg&&G.mode!=='title'?(VCAM.dense>.3?'branch':'grass'):null;
/* HUD markers use the same formula as the classic view, so this keeps their scale */
function vxHud(x,y,z){const P=vxScreen(x,y,z);return{x:W/2+(P.x-W/2)/hudK,y:H/2+(P.y-H/2)/hudK}}
/* Labels drawn in 2D sit above someone's feet: find whose, so the label floats above them in the 3D view */
/* z: the height the label was made at, so one for somebody on the watchtower isn't put on an enemy at its foot (f: that floor) */
function vxAnchor(x,y,z){let best=null,bd=1e9;
  const look=o=>{if(!o||o.dead||z!==undefined&&(o.fz||0)>150!==z>150)return;const dx=Math.abs(o.x-x),up=o.y-y;if(dx<64&&up>=18&&up<230){const d=dx+up*.05;if(d<bd){bd=d;best=o}}};
  G.players.forEach(look);G.enemies.forEach(e=>{if(!e.pl)look(e)});(G.npcs||[]).forEach(look);
  return best?{x,y:best.y,z:best.y-y,f:best.fz||0}:{x,y,z:0,f:z||0}}
/* Voxel stand-in for a player: the Detective in normal form */
/* every hero stands as a block body (Phase 1); the Fire Truck stays a card until Phase 5 */
const vxHero=o=>vxOn()&&(isHero(o.char)||vxCast('me'));
/* a see-through or second copy of a body (dodge and lunge trails, decoys): never the body itself, so it has no id */
const vxCopy=(h,key,o)=>Object.assign({},h,{key:key+':'+h.key,of:h.uid,uid:undefined,blink:false,dome:null},o);
/* the Fire Truck under its driver, drawn by drawTruck and turned into voxels */
function vxTruckOf(p){const a=rideAng(p);return{kind:'form',key:'truck',art:vxFormArt('truck',p,0,false),size:1,x:p.x,y:p.y,face:a,hit:0,dash:-1,jump:jumpOf(p),blink:false,sink:false}}
/* Phase 3: the same animation choice as drawPlayer (anim, frame, attack progress), plus the weapon's motion kind and
   the get-up and respawn timers, so the block body takes the same pose at the same moment as the 2D sprite */
const VX_MOTION={fists:'punch',fist:'punch',knife:'thrust',spear:'thrust',trident:'thrust',hammer:'heavy',axe:'heavy',scythe:'heavy',shovel:'heavy',flask:'throw',cards:'throw',bow:'bow',shield:'guardsword'};
const vxMotionKind=w=>VX_MOTION[w]||({shoot:'shoot',spell:'cast',heal:'cast',unarmed:'punch',shield:'bash'})[(WEAPONS[w]||{}).m]||'swing';
const VX_UP=new WeakMap(),VX_GETUP=.45,VX_RISE=.6,VX_FALL=.55;// VX_FALL (Phase 16): the knees buckle and the body tips over when you go down
const vxOnLadder=p=>!!p.cl&&p.fz>0&&p.fz<WATCH.h;
function vxAnimOf(p){if(vxOnLadder(p))return{anim:'climb'};if(pkUp(p)>0)return{anim:'jump'};
  if(p.dashT>0)return{anim:'dodge'};if(p.beam)return{anim:'beam'};
  if(p.chg>0)return shotUser(p)?{anim:'attack',q:0}:{anim:'charge'};
  if(p.hitT>0)return{anim:'hit'};if(p.guard)return{anim:'guard'};if(p.castT>0)return{anim:'cast',f:p.castT>.2?0:1};
  if(p.atkT>0)return{anim:'attack',q:1-p.atkT/(p.atkDur||.3)};if(p.lz>0)return{anim:'jump'};if(p.pickT>0)return{anim:'pickup',f:clamp(Math.floor((1-p.pickT/.45)*3),0,2)};
  if(jumpOf(p)>=0)return{anim:'jump'};if(p.moving)return{anim:p.sprint?'run':'walk'};return{anim:'idle'}}
/* A third-person jump (p.lz, its height): 0 at take-off, .5 at the top, 1 at landing, -1 on the ground. Your own goes by its speed,
   anyone else's is read from whether their height grows or shrinks. */
const VX_AIR=new WeakMap();
function vxAir(p){const z=p.lz||0;if(!(z>0)){VX_AIR.delete(p);return-1}const H=JUMP.v*JUMP.v/(2*JUMP.g)*(1+(p.lg||0)*LEAP.higher);let s=VX_AIR.get(p);if(!s){s={z:0,up:true};VX_AIR.set(p,s)}if(p===G.p)s.up=p.lv>0;else if(z<s.z-.2)s.up=false;else if(z>s.z+.2)s.up=true;s.z=z;
  const q=.5*Math.sqrt(Math.max(0,1-Math.min(1,z/H)));return s.up?.5-q:.5+q}
/* down → up (revive) eases the body upright; a respawn rises out of the ground */
function vxUpOf(p){let u=VX_UP.get(p);if(!u){u={dead:p.deadT>0,gone:p.respawnT>0,g:-9,r:-9,f:-9};VX_UP.set(p,u)}
  const dead=p.deadT>0,gone=p.respawnT>0;if(u.dead&&!dead&&!gone)u.g=G.t;if(u.gone&&!gone)u.r=G.t;if(dead&&!u.dead)u.f=G.t;u.dead=dead;u.gone=gone;
  return{getup:clamp((G.t-u.g)/VX_GETUP,0,1),rise:clamp((G.t-u.r)/VX_RISE,0,1),fall:dead?clamp((G.t-u.f)/VX_FALL,0,1):1}}
/* the hero record plus lunge ghosts: three fading copies behind a lunge, as in 2D */
/* Dust: a puff of ground blocks thrown back by each running step, and by the start and end of a dodge */
const VX_PUFF=[],VX_DASHED=new WeakMap();
function vxPuff(x,y,a,n,k){if(reduced)return;if(VX_PUFF.length>60)VX_PUFF.splice(0,10);VX_PUFF.push({x,y,a,n,k,t:G.t,s:Math.random()*9,f:vxFloor(x,y)})}
/* (named vxDust, not vxPuffs: the prop puffs further down share that name and used to replace this, so the running and
   dodge dust never showed until 2026-12-08) */
function vxDust(){for(let i=VX_PUFF.length-1;i>=0;i--){const f=VX_PUFF[i],u=(G.t-f.t)/.42;if(!(u>=0)||u>=1){VX_PUFF.splice(i,1);continue}VXU=f.f||0;
  for(let j=0;j<f.n;j++){const a=f.a+Math.sin(j*2.4+f.s)*.9,d=(6+j*2.2)*f.k*Math.sqrt(u)*2;vxB(f.x+Math.cos(a)*d,f.y+Math.sin(a)*d,1+Math.sin(u*3.1)*(5+j%3*3)*f.k,(4.6-j%3)*f.k*(1-u)+.4,j%2?0xd8ccb0:0xb8a888,0)}}VXU=0}
/* More dust (A5): when a run starts or stops, on a hard turn, and on landing from a jump */
const VX_MOVE=new WeakMap();
function vxMoveDust(p){const m=!!p.moving,a=p.moveA||0,j=typeof jumpOf==='function'?jumpOf(p):-1,z=p.lz||0,o=VX_MOVE.get(p);VX_MOVE.set(p,{m,a,j,z,sp:!!p.sprint});if(z>0&&o&&!(o.z>0))vxPuff(p.x,p.y,a+Math.PI,6,.8);if(z>0)return;if(o&&o.z>0&&!wetAt(p.x,p.y)){vxPuff(p.x,p.y,Math.random()*6.283,10,1.1);return}if(!o||p.dashT>0||p.deadT>0)return;
  if(m&&!o.m)vxPuff(p.x,p.y,a+Math.PI,5,.9);else if(!m&&o.m&&o.sp)vxPuff(p.x,p.y,o.a,6,1);
  else if(m&&o.m){let d=Math.abs(a-o.a)%(2*Math.PI);if(d>Math.PI)d=2*Math.PI-d;if(d>1.9)vxPuff(p.x,p.y,o.a,6,1)}
  if(o.j>=0&&j<0)vxPuff(p.x,p.y,Math.random()*6.283,9,1.25)}
function vxPushHero(p){vxHigh(p.fz,()=>vxPushHero1(p))}
/* ---- threads of air and shock diamonds (Z-354 step 3; drawn by three/flight.js). How hard somebody flies comes from the way the body really goes: speed in metres a second and how
   fast it changes direction. Straight and slow leaves nothing. Only who is drawn and can be seen gets here ---- */
const VLYF={w:null,m:new Map(),/* white with a touch of Falcon EX's sky blue */ex:0xcfeeff,heel:0xffffff},vlyUnit=()=>41*vxBodyK(),vlyForce=(speed,turn)=>clamp((speed-5)/7,0,1)*(.25+.75*Math.min(1,turn/2.2));
/* id, and where the body is: speed in metres a second, turn in radians a second. cut: it came through a door, or jumped */
function vlyWay(id,x,y,z,u){if(VLYF.w!==G.w){VLYF.w=G.w;VLYF.m.clear()}const now=performance.now()/1000,o=VLYF.m.get(id),dt=o?now-o.at:9;if(dt<.004&&o)return o;const n={x,y,z,at:now,v:0,turn:0,d:null,cut:true};VLYF.m.set(id,n);if(dt>.25)return n;
  const X=x-o.x,Y=y-o.y,Z=z-o.z,l=Math.hypot(X,Y,Z);if(l>3*u*Math.max(1,dt*60))return n;n.cut=false;const e=1-Math.exp(-dt*12),q=o.d||[0,0,0],V=[X/dt,Y/dt,Z/dt].map((v,i)=>o.d?q[i]+(v-q[i])*e:v),a=Math.hypot(...V),b=Math.hypot(...q);
  n.d=V;n.v=a/u;const c=a>u&&b>u?Math.acos(clamp((V[0]*q[0]+V[1]*q[1]+V[2]*q[2])/(a*b),-1,1))/dt:0;n.turn=o.turn+(c-o.turn)*(1-Math.exp(-dt*9));return n}
/* two threads, s metres to each side of (x,y,z), f metres ahead and h above */
const vlyTips=(id,x,y,z,a,f,s,h,force,u)=>{const c=Math.cos(a),q=Math.sin(a);for(const k of[-1,1])W3.air.t.push(id+(k<0?'L':'R'),x+(c*f-q*s*k)*u,y+(q*f+c*s*k)*u,z+h*u,force,u)},vlyJet=(id,x,y,z,dx,dy,dz,power,col,u)=>W3.air.j.push(id,x,y,z,dx,dy,dz,power,col,u);
function vlyFly(p,h){if(h.fp||abilStealth(p)||p.deadT>0||p.respawnT>0||h.ghost)return;const u=vlyUnit()*abilSize(p),id='p'+(p.id||1);
  if(p.dive&&p.char==='Patriot'){/* Falcon Dive: threads from both gauntlets, and on the way down a jet behind each of them */const z=h.z||0,w=vlyWay(id,p.x,p.y,z,u),a=h.face||0,down=p.dive.t<ABILITY_FX.dive.gap*.5,c=Math.cos(a),q=Math.sin(a);
    vlyTips(id,p.x,p.y,z,a,.15,.33,down?.25:.5,w.cut?0:clamp((w.v-1.5)/5,0,1),u);if(down)for(const k of[-1,1])vlyJet(id+k,p.x+(c*.1-q*.33*k)*u,p.y+(q*.1+c*.33*k)*u,z+.45*u,-c*.45,-q*.45,1,.75,VLYF.ex,u*.8)}
  if(perkOn(p,'ZoomWheel')&&p.moving&&!h.sink&&!(p.cl||p.rideWith||p.sit||p.slp>0)){const a=p.moveA===undefined?p.face:p.moveA,c=Math.cos(a),q=Math.sin(a);vlyJet(id+'z',p.x-c*.25*u,p.y-q*.25*u,(h.z||0)+.16*u,-c,-q,.06,.6,VLYF.heel,u*.75)}}
/* Relax: clay Falcon EX and Pixie in explore mode, and the flying bicycle */
function vlyRelax(){const R=G.relax,p=G.p;if(!R||!p||G.mode!=='play')return;const H=exHero(),u=vlyUnit();
  if(H){if(H.z<8||H.self||H.lift||EX.film||!EX.cast)return;/* the way comes from the rules, the place from the body as it is drawn: one step behind, and as high as the land lifts it */const w=vlyWay('ex',p.x,p.y,H.z,u),o=EX.cast.hips(H.k);if(w.cut)return;o.a=H.a;
    if(H.k==='falcon'){const tight=clamp((w.turn-.7)/1,0,1);vlyTips('ex',o.x,o.y,o.z,o.a,-.1,.5,.3,vlyForce(w.v,w.turn)*tight,u);
      const c=Math.cos(o.a),q=Math.sin(o.a),on=H.turbo?1.5:H.bs>=0&&H.v>EX_K.falcon.fly*1.2?.7+.1*H.bs:0;vlyJet('ex',o.x-c*.35*u,o.y-q*.35*u,o.z-.2*u,-c,-q,-clamp(H.vz/Math.max(80,H.v),-.6,.6),on,VLYF.ex,u)}
    else vlyTips('ex',o.x,o.y,o.z,o.a,0,.7,.55,vlyForce(w.v,w.turn)*.6,u);return}
  const b=R.bike;if(b&&b.z>20){const w=vlyWay('bike',b.x,b.y,b.z,u),tilt=clamp((Math.abs(b.bank)-.1)/.3,0,1);if(w.cut)return;const P=bikeTo(b,b.x,b.y,b.z+bikeBob(b)),s=VLYF.wing||[-10,26,26];for(const k of[-1,1]){const[x,y,z]=P(s[0],s[1]*k,s[2]);W3.air.t.push('bike'+k,x,y,z,clamp((w.v-3)/5,0,1)*tilt,u)}}}
function vxPushHero1(p){const h=povActor(p,vxHeroOf(p));W3.heroes.push(h);vlyFly(p,h);smWaitDraw(p);if(!p.cl)vxMoveDust(p);if(!(p.fz>0))vxFootMark(p);
  // a dodge leaves three fading copies behind it and kicks up dust where it starts and lands
  {const on=p.dashT>0,was=VX_DASHED.get(p);if(on!==!!was){VX_DASHED.set(p,on);const a=Math.atan2(p.dashY||0,p.dashX||0)+Math.PI;if(on||was)vxPuff(p.x,p.y,a,on?9:6,on?1.3:1)}
   if(on&&!reduced&&!h.fp&&!wolfForm(p)){const u=1-p.dashT/DASH.t;for(let i=1;i<=3;i++){const ds=i*20*(1-u*.6);W3.heroes.push(vxCopy(h,'ghost'+i,{x:p.x-p.dashX*ds,y:p.y-p.dashY*ds,dash:Math.max(0,u-i*.1),ghost:.42/i}))}
     const col=HEX(spellCol(p.char,'orb'));for(let i=0;i<5;i++){const s=(i-2)*7,d=20+((i*37)%23);vxLine(p.x-p.dashX*d-p.dashY*s,p.y-p.dashY*d+p.dashX*s,14+i%3*13,p.dashX,p.dashY,6,6,2.6*(1-u)+.6,.6,i%2?0xffffff:col,1)}}}
  {const s=strideOf(p);if(s.step&&p.sprint&&p.moving&&!(p.dashT>0)&&!smGlides(p)){const a=(p.moveA||0);vxPuff(p.x-Math.cos(a)*8+Math.sin(a)*4*s.side,p.y-Math.sin(a)*8-Math.cos(a)*4*s.side,a+Math.PI,3+runTier(p),.7+.15*runTier(p))}s.step=0}
if(p.beam)vxSmall(null,()=>vxBeamFx(p));if(!vxOnLadder(p))vxSmall(p,()=>{vxAttackFx(p);vxStatus(p);if(!(p.deadT>0)){const f=p.face||0;vxChargeFx(p,f,Math.cos(f),Math.sin(f))}});
  if(p.lungeT>0&&!reduced){const a=p.lungeA||0;for(let i=1;i<=3;i++)W3.heroes.push(vxCopy(h,'ghost'+i,{x:p.x-Math.cos(a)*i*14,y:p.y-Math.sin(a)*i*14,anim:'attack',q:.5,act:h.act===null?null:'hit',u:.3,ghost:.3/i}))}}
/* Block bodies face the way they walk (legs and arms stride that way) and turn to the aim only while they attack, charge,
   cast, guard or fire a beam; in 2D the sprite always faces the aim, which reads as walking backwards in 3D */
const vxBusy=p=>perkOn(p,'PrismLens')||p.atkT>0||p.chg>0||!!p.beam||p.guard||p.castT>0||p.swing>0||p.lungeT>0;
/* Facing without spinning: the body follows the aim, but keeps its last facing while the aim point is within VX_DEAD of
   the hero (a cursor next to the feet would otherwise swing it round on every twitch), and turns at most VX_TURN radians
   a second, so it never whips through a full turn */
const VX_DEAD=50,VX_TURN=14,VX_FACE=new WeakMap();
function vxFacing(p,want,near,snap){let f=VX_FACE.get(p);if(!f){f={a:want,t:G.t};VX_FACE.set(p,f)}const dt=Math.min(.1,Math.max(0,G.t-f.t));f.t=G.t;
  if(snap){f.a=want;return f.a}
  if(!near){const d=Math.atan2(Math.sin(want-f.a),Math.cos(want-f.a)),m=VX_TURN*dt*(p.pov&&p.atkT>0?3:1);/* third person: round to the aim before the first shot is away */f.a+=Math.max(-m,Math.min(m,d))}return f.a}
/* Aiming: attacking (or holding the attack button) turns the body to the aim, and it stays on the aim for VX_AIM_HOLD
   after the last attack, so quick clicks while walking don't swing it back and forth between the walk and the aim */
const VX_AIM_HOLD=.4,VX_AIM=new WeakMap();
function vxAiming(p){const busy=vxBusy(p)||(p===G.p&&!!(touchMode?!touchAuto()&&touchHold.slash:mouse.left));if(busy){VX_AIM.set(p,G.t);return true}
  const t=VX_AIM.get(p);return t!==undefined&&G.t-t>=0&&G.t-t<VX_AIM_HOLD}
/* A character holding its own weapon fights with its own moves (three/moves.js; heroes since Phase 5.1): which one, and how far
   along it is. null: the shared poses (another weapon in hand, or nothing to show). A held attack is 'hold'. */
const VX_ACT=new WeakMap();
function vxActOf(p,A){if(!SPECS[p.char])return null;let s=VX_ACT.get(p);if(!s){s={at:0,n:0};VX_ACT.set(p,s)}const at=p.atkT||0;if(at>s.at+.01)s.n++;s.at=at;
  const mine=!p.weapon||p.weapon===weaponOf(p.char)||p.weapon==='bow'/* everybody draws a bow (three/bow.js) */,an=A.anim,pv=!!p.pov&&an==='attack';let act=null,u=0,cs=pv&&!(p.chg>0)?p.cs|0:0,k=1;
  // third person: the second and third click have their own moves, timed so that the limb arrives when the rules land the blow (p.atkL)
  if((mine||cs)&&!(p.deadT>0)){if(p.stunT>0&&!perkOn(p,'FrostGlobe'))act='stun';else if(pv&&p.chg>0){act='hold';u=clamp(p.chg,0,1)}
    else if(pv){const q=A.q||0,L=clamp(p.atkL||.34,.02,.9),a=L*.5;act=q<a?'wind':'hit';u=act==='wind'?.5+q/a*.5:q<L?(q-a)/(L-a)*.14:.14+(q-L)/(1-L)*.48;k=Math.min(1,q/L)}
    else if(an==='attack'){const q=A.q||0;act=q<.2?'wind':'hit';u=act==='wind'?.5+q*2.5:(q-.2)/.8*.62}else if(an==='charge'){act='hold';u=clamp(p.chg||0,0,1)}else if(an==='beam'){act='hit';u=.15}else if(an==='cast')act='cast'}
  return{act,u,n:pv?p.cn||0:s.n,cs:act==='wind'||act==='hit'?cs:0,k,act0:!mine}}
// movement is free; the body faces the dodge, else the aim while attacking (walking up while aiming down walks
// backwards), else the way you walk, else (standing) the aim
/* the Beastmaster's spirit wolf: a block wolf of its own (ghostWolfModel in voxel.js) */
function vxWolfOf(p){const W=BEAST.wolf,rid=riderOf(p),raw=p.lungeT>0?p.lungeA:p.moving&&p.moveA!==undefined?p.moveA:p.face;
  return{kind:'gwolf',key:'gwolf',uid:'p'+(p.id||1),riv:vxRival(p),x:p.x,y:p.y,z:p.fz||0,up:p.fz||0,face:vxFacing(p,raw||0,false,p.lungeT>0),moving:!!p.moving,run:p.lungeT>0||!!p.sprint,charge:p.lungeT>0,bite:p.atkT>0&&p.bite?1-p.atkT/(p.atkDur||.3):-1,
    hit:p.hitT>0?p.hitT:0,rise:p.rise>0?clamp(1-p.rise/W.rise,0,1):1,blink:p.inv>0&&!(p.rise>0)&&Math.floor(G.t*22)%2===0,size:rid?2:1.7,jump:-1,walk:p.walk||0,still:reduced}}
/* asleep in the barracks: flat on the bed, head on the pillow at its north end. z: how high, y: how far south of the bed's middle, k: a little smaller, to fit */
const BUNK_BED={z:20,y:3,k:.88};
/* sitting down on a bench and getting up again, 0 to 1, eased for each body by itself; low: how far the hips come down onto the seat, at full body size */
const VX_SIT={low:1.2,hip:20,down:5,up:8},VX_SITS=new WeakMap();
function vxSitOf(p){let s=VX_SITS.get(p);if(!s){if(!(p.sit>0))return 0;s={k:0,t:G.t};VX_SITS.set(p,s)}if(p===G.p&&p.sit>0&&!s.on&&fpOn()){const q=sitAt(p);if(q)TP.to={a:q.a,t:.7}}s.on=p.sit>0;if(p.sit){const q=Math.abs(p.sit)>1000&&sitAt(p);s.h=q?q.h:0}const dt=clamp(G.t-s.t,0,.1),w=p.sit>0?1:0;s.t=G.t;s.k+=(w-s.k)*(1-Math.exp(-dt*(w?VX_SIT.down:VX_SIT.up)));if(!w&&s.k<.02)s.k=0;return s.k}
/* how much higher or lower the body is for the seat it sits on: the benches grow and shrink with the bodies (a seat is hip units up at full size, less low), the owner's
   seats have a height of their own (s.h, pieces.js) */
function vxSitZ(p,sit){const s=VX_SITS.get(p),k=vxBodyK();return(s&&s.h?s.h-VX_SIT.hip*k:-VX_SIT.low*k)*sit*sit*(3-2*sit)}
/* somebody else who sat down in another view than yours: their seat is where this picture draws it */
function vxSitShift(p){if(Math.abs(p.sit)>1000)return{x:0,y:0};const n=Math.abs(p.sit)-1,o=benches()[n>>1],a=benchSeat(o,n&1,sitK(p)),b=benchSeat(o,n&1,vxBodyK()*benchK());return{x:b.x-a.x,y:b.y-a.y}}
/* what E does, over the bench you stand by */
const VX_BENCH={k:{}};
function vxBenchHint(){const n=benchAt(G.p);if(!n||G.mode!=='play'||pieceNow())return;const m=benchMid(benches()[(n-1)>>1],vxBodyK()*benchK());VX_BENCH.k.x=m.x;VX_BENCH.k.y=m.y;vxGlowName(VX_BENCH.k,'Sit'+(touchMode?'':' (E)'),40,0xffd98a,true)}
/* in the ice of the Frost Globe a body keeps the pose and the way it had (three/voxel.js leaves it as it is) */
/* over low land (OVER in game.js) the body rides on the land as it is drawn, which stands a little higher here and there than the rules' one height */
const vxOver=(p,z)=>{const M=FX3.mod&&FX3.mod.GROUND;if(!(p.lz>OVER.from)||p.fz>0||!M||!M.top||!wall(p.x/T|0,p.y/T|0))return 0;return clamp(M.top(p.x,p.y)+2-M.stand(p.x,p.y)-z,0,30)*clamp((p.lz-OVER.from)/(OVER.h-OVER.from),0,1)};
function vxHeroOf(p){const h=vxHeroNow(p);if(p.lz>0)h.z+=vxOver(p,h.z||0);if(p.px&&p.px.FrostGlobe){h.ice=1;const f=pkIced(p);if(f!==undefined&&!h.fp)h.face=f}return h}
function vxHeroNow(p){if(p.pet==='wolf')return vxWolfOf(p);const lad=vxOnLadder(p),walking=!lad&&p.moving&&p.moveA!==undefined,dodge=p.dashT>0,busy=vxAiming(p),sit=wolfForm(p)?0:vxSitOf(p),seat=!p.sit?null:Math.abs(p.sit)>1000?sitAt(p):benches()[(Math.abs(p.sit)-1)>>1],aim=!lad&&!dodge&&!seat&&(busy||!walking&&!p.pov),raw=seat?seat.a:lad?twAt(p).a+Math.PI:dodge?Math.atan2(p.dashY,p.dashX):aim?p.face:walking?p.moveA:p.face;// on the ladder: to the tower
  // a dodge snaps the body to the dodge direction, so the front flip always rolls the way you dodge
  const near=lad?false:p.pov?!dodge&&!aim&&!walking:aim&&p===G.p&&!touchAuto()&&Math.hypot(mouse.x-p.x,mouse.y-p.y)<VX_DEAD,fp=p===G.p&&fpOn(),face=fp&&!seat?TP.yaw:vxFacing(p,raw,near,dodge),look=p.pov&&!fp&&!dodge&&!(p.deadT>0)?povHead(p,face):null;
  const wolf=wolfForm(p),det=p.char==='Detective',sp=SPECS[p.char]||{},kind=wolf?'wolf':det?'det':'rig',wc=p.weapon===sp.w?sp.wc:undefined,ride=riding(p)||!!p.rideWith||!!p.bike,mount=!lad&&p.rw>0,bat=batForm(p),A=vxAnimOf(p),tank=p.tankPool>0&&p.abil&&p.abil.fx==='aegis';
  if(p.slp>0||seat){A.anim='idle';A.act=null}
  if(bat&&!lad&&(A.anim==='walk'||A.anim==='run'||A.anim==='idle'||A.anim==='jump'))A.anim='fly';
  const hs=wolf||lad?null:holOf(p);
  return{kind,fp:fp?1:0,hol:hs?hs.a:0,holK:hs?hs.k:1,key:wolf?'wolf':kind==='rig'?'hero:'+p.char:kind,uid:'p'+(p.id||1),riv:vxRival(p),name:p.char,spec:sp,art:wolf?{}:{head:vxHeadArt(p.char)},weapon:wolf?undefined:lad?'fists':p.weapon,wc,wart:wolf?undefined:lad?null:vxWeaponArt(p.weapon,wc,sp.s,p.wl||0),wl:wolf||lad?0:p.wl||0,offArt:lad?null:!wolf&&p.weapon==='shield'?vxWeaponArt('glowsword','#d9a22a',sp.s,p.wl||0):!wolf&&typeof dualOn==='function'&&dualOn(p)&&p.weapon==='shotgun'?vxWeaponArt('shotgun',wc,sp.s,p.wl||0):null,
    sleep:p.slp>0?1:0,size:wolf?1.75:1.55*(p.slp>0?W3.fur&&pcLie(p)?pcLie(p).k:BUNK_BED.k:1)*(typeof abilSize==='function'?abilSize(p):1)*(bat?1.12:1),bat,air:vxAir(p),up:p.fz||0,clD:p.cl||0,z:(p.lz||0)+(p.fz||0)+(ride?(p.bike?relaxSeatZ()+bikeBob(G.relax.bike):18):bat&&!lad?batLift(p):0)+(p.slp>0?W3.fur&&pcLie(p)?pcLie(p).z:BUNK_BED.z:0)+(sit?vxSitZ(p,sit):0)+(p.dive?diveLift(p):0)+(mount?RIDE_UP.vx*vxBodyK():0),seated:ride||mount,sit,dome:tank?{r:TANK.r,col:0xffe178}:null,x:p.x+(seat&&p!==G.p?vxSitShift(p).x:0)-(mount?Math.cos(face)*7*vxBodyK():0),y:p.y+(seat&&p!==G.p?vxSitShift(p).y:0)-(mount?Math.sin(face)*7*vxBodyK():0)+(p.slp>0?W3.fur&&pcLie(p)?pcLie(p).y:BUNK_BED.y:0),face:p.slp>0?Math.PI/2:face,moving:!!p.moving,sprint:!!p.sprint,atk:p.atkT>0||p.chg>0||!!p.beam,guard:!!p.guard,hit:p.hitT>0?p.hitT:0,dash:p.dashT>0?1-p.dashT/DASH.t:-1,dead:p.deadT>0||p.slp>0,still:reduced,
    jump:p.lz>0?-1:jumpOf(p),crouch:p.jcT>0?1:p.landT>0?clamp(p.landT/JUMP.land,0,1):0,blink:bzBlink(p),sink:typeof inWater==='function'&&inWater(p),
    ...(reduced?{}:vxUpOf(p)),...A,...(seat?{act:null}:vxActOf(p,A)),mk:vxMotionKind(p.weapon),walk:p.walk||0,ph:strideOf(p).ph,tier:p.sprint?runTier(p):0,chg:p.chg>0?Math.min(1,p.chg):0,land:p.atkL||.08,cue:armCueOf('p'+(p.id||1)),stealth:typeof abilStealth==='function'&&abilStealth(p),sm:kind==='rig'?smRec(p.char,p):undefined,...(look||{})}}
/* Minions and rivals are painted with their bars and markers onto a small picture that stands up as one card */
/* Pixels per world unit for the voxel camera; DAYRIM_GFX.vxZoom changes it for screenshots only (above 1 a close-up, down to
   0.5 a wider view, used for the 20-hero lineup sheets) */
const vxScale=()=>FX3.mod.isoScale(zoom)*(W3.az||1)*Math.min(4,Math.max(.5,+W3.opts.vxZoom||1));
/* Auto zoom: the voxel camera eases in a little when the hero is alone and back out to the normal view in a fight or
   near a boss. It only runs in the closest of the three camera views (V).
   DAYRIM_GFX.autoZoom=false keeps it still; reduced motion keeps it still too. */
const VX_ZOOM={calm:1.16,near:1.08,fight:1,ease:1.6};/* only in the closest camera (V) */
function vxAutoZoom(){const t=G.t,dt=W3.azT===undefined?0:Math.min(.1,Math.max(0,t-W3.azT));W3.azT=t;
  if(W3.opts.autoZoom===false||reduced||camMode!==2||vxFollow()){W3.az=1;return}const p=G.p;let n=0,boss=false;
  if(p)for(const e of G.enemies){if(e.dead)continue;const d=dist(e,p);if(e.kind==='boss'&&d<760)boss=true;else if(d<380)n++}
  const goal=boss||n>=4?VX_ZOOM.fight:n?VX_ZOOM.near:VX_ZOOM.calm;W3.az=W3.az===undefined?goal:W3.az+(goal-W3.az)*Math.min(1,dt*VX_ZOOM.ease)}
/* ---- Chibi art for the voxel builder: the game's own chibi drawings, read as pixels (VOXEL_PLAN.md) ----
   Heads come from drawHead (front, side, back), weapons from drawWeaponSprite, and the code-drawn forms (Wolf Form,
   Fire Truck) from their own drawing functions, so the voxel versions show exactly what the 2D game shows. */
const VXART=new Map(),VXNUL=document.createElement('canvas').getContext('2d');
function vxPixels(w,h,draw,dk=.76){const cv=document.createElement('canvas');cv.width=w;cv.height=h;/* only ever read, never shown: kept in memory, or reading it stops the game until the graphics card is done (100 to 160 ms for each new face that came near, until 2026-12-26) */const g=cv.getContext('2d',{willReadFrequently:true});g.imageSmoothingEnabled=false;draw(g);
  // the same light top edge and dark bottom edge the chibi frames get, so the colours match the sprites
  const im=g.getImageData(0,0,w,h),d=im.data,o=new Uint8ClampedArray(d),S=w*4;
  for(let y=0;y<h;y++)for(let x=0;x<w;x++){const i=(y*w+x)*4;if(d[i+3]<=200)continue;if(y>0&&d[i-S+3]<40){for(let k=0;k<3;k++)o[i+k]=Math.min(255,d[i+k]*1.14+14)}else if(y<h-1&&d[i+S+3]<40){for(let k=0;k<3;k++)o[i+k]=d[i+k]*dk}}
  return o}
const vxP=g=>(x,y,w,h,c)=>{g.fillStyle=c;g.fillRect(Math.round(x),Math.round(y),w,h)};
const vxE=g=>(cx,cy,rx,ry,c)=>{g.fillStyle=c;for(let y=-ry;y<=ry;y++)for(let x=-rx;x<=rx;x++)if((x*x)/(rx*rx)+(y*y)/(ry*ry)<=1)g.fillRect(Math.round(cx+x),Math.round(cy+y),1,1)};
/* The chibi head: 64 × 40 pixels, chin on row 31, 0.75 model units a pixel (as big as the sprite's head) */
/* Villains whose hat, horns, fins or wild hair are real blocks in voxel (three/villains.js): the head is drawn without them.
   The 2D sprites and cards are unchanged. */
const VX_HEAD={Ranger:{hat:null},
  // the men drawn anew (Z-264): hats, hoods, horns, wings and ears are blocks, and so is what hangs below the chin (low). Grey hair is darker here
  Detective:{hat:null,ears:0},Vigilante:{hat:null,ears:0},Inventor:{ears:0},Firefighter:{hat:null,ears:0},Gunslinger:{hat:null,ears:0},Patriot:{hat:null},Chronomancer:{ears:0},Beastmaster:{ears:0,low:33},Voidwalker:{hat:null},
  Cyborg:{ears:0},'Blood Reaper':{hat:null},'Shadow Monarch':{ears:0},Puppeteer:{hat:null,ears:0},'Plague Doctor':{hat:null},'Mad Scientist':{ears:0,h:'#7e848d'},'Demon Knight':{hat:null},'Ice Archmage':{hat:null,low:33},'Ash Shaman':{hat:null,low:33},'Cyber Priest':{hat:null},
  // the women drawn anew (Z-250): hoods, hats and hair that falls below the chin (low: the first row left off) are blocks in women.js; silver hair is
  // drawn darker here, or the light of the scene turns it white
  Illusionist:{hat:null,low:35},Druid:{hat:null,low:35},Exorcist:{low:35,h:'#9c9ba8',pl:{x:'#83828f',H:'#c4c3ce'}},Sage:{h:'#8d8c97',pl:{x:'#74737e',H:'#b2b1bb'}},Phantom:{hat:null,low:35},
  // and the nine villains: hoods, crowns, horns, fins, goggles and what hangs below the chin are blocks
  Necromancer:{hat:null,low:35},'Soul Stealer':{hat:null,low:35},'Gravity Weaver':{hat:null,low:35},'Chrono Thief':{hair:'bob3'},'Mirror Jester':{hat:null,two:1},'Void Empress':{hat:null},'Swarm Queen':{hat:null},'Deep Siren':{low:35}};
function vxHeadArt(name,mood=''){/* mood: '' as always, 'talk' an open mouth, 'blink' eyes shut (the talk box) */const key='head|'+name+mood;let a=VXART.get(key);if(a)return a;const vh=VX_HEAD[name],sp=Object.assign({},SPECS[name],vh);if(mood==='talk')sp.mo='talk';
  const view=dir=>vxPixels(64,40,g=>{drawHead(g,vxP(g),vxE(g),sp,dir,32+(dir===2?1:0),8,mood==='blink');if(vh&&vh.low)g.clearRect(0,vh.low,64,40)},sp.fig?.92:.76);
  a={w:64,h:40,front:view(0),side:view(2),back:view(1),cx:32,sx:33,top:31,k:.75,mood};if(vh&&vh.two){const h=sp.h;sp.h=sp.h2;a.side2=view(2);sp.h=h}// hair of two colours, one on each side
  // a woman drawn anew (Z-250): hullVoxels rounds her head and keeps her face in one plane
  if(sp.fig){const q=ladyPal(sp),of=l=>new Set([...l].map(c=>parseInt(q[c].slice(1),16)));a.fig={plane:42,y0:23,y1:29,jaw:[24,32],hair:of('hHxuUyaAoeEGqQ')};
    // a man (Z-264): his brows, beard, goggles and visor stand out, his nose is broader and his chin comes forward; a helmet has no face, but holes (K) and a trim (R T Y)
    if(sp.fig===2){a.fig.man=1;if(sp.helm)a.fig.helm={hole:of('K'),trim:of('RTYg'),e:2.7};else{a.fig.jaw=[26,33];a.fig.hair=of('hHxBdDfaA');a.fig.two=of(/goggles|visor/.test(sp.fc||'')?'cCgIi':'');a.fig.bare=/void|reaper|cyber|skull|robot|domino/.test(sp.fc||'')?1:0}}}
  VXART.set(key,a);return a}
/* The chibi weapon, drawn hanging from the hand (hand at row 10), for the block arm */
function vxWeaponArt(w,wc,skin,lv=0){if(!w)return null;const id=w==='fists'?'fist':w,key='wpn|'+id+'|'+(wc||'')+'|'+(skin||'')+'|'+lv;let a=VXART.get(key);if(a)return a;
  const front=vxPixels(80,80,g=>drawWeaponSprite(g,id,40,40,Math.PI/2,wc,skin||'#f0c8a0',false,lv));let any=false;for(let i=3;i<front.length;i+=4)if(front[i]>100){any=true;break}
  a=any?{w:80,h:80,front,ax:40,ay:40,k:.75,z0:-14.3}:null;VXART.set(key,a);return a}
/* Code-drawn forms (the fire truck): each pose drawn by the game's own function onto a picture (front, side, back). The Wolf Form is built in blocks now (FORMS in three/heroes.js) */
function vxFormArt(kind,p,t,moving){const key=kind+'|'+t.toFixed(3)+'|'+(moving?1:0);let a=VXART.get(key);if(a)return a;
  const W=240,H=150,FY=H-10;
  const view=ang=>vxPixels(W,H,g=>{const kc=ctx,ks=shadowTo,kt=G.t;ctx=g;shadowTo=VXNUL;G.t=t;
    try{const q=Object.assign({},p,{x:W/2,y:FY,face:ang,moveA:ang,moving,dashT:0,hitT:0,inv:0});drawTruck(q,false);drawTruck(q,true)}catch(e){}finally{ctx=kc;shadowTo=ks;G.t=kt}});
  // the truck samples every second pixel
  a={w:W,h:H,front:view(Math.PI/2),side:view(0),back:view(-Math.PI/2),cx:W/2,sx:W/2,top:FY,k:1,step:2};VXART.set(key,a);return a}
/* Wolf Form flipbook: standing, and four steps of its fast stride (the 2D stride runs at 18 radians a second) */
/* NPCs (villagers, scouts, story characters, side-quest givers, lost villagers): the same chibi voxel people, with their
   labels, bubbles and markers on a card above them */
function vxPerson(o,name,face,moving,hit){const sp=SPECS[name]||SPECS.Tourist||{};return{kind:'rig',key:'npc:'+name,name,spec:sp,art:{head:vxHeadArt(SPECS[name]?name:'Tourist')},wart:vxWeaponArt(sp.w,sp.wc,sp.s),weapon:sp.w,wc:sp.wc,
  size:1.55,x:o.x,y:o.y,face,moving:!!moving,atk:false,guard:false,hit:hit||0,dash:-1,dead:false,blink:false,jump:jumpOf(o),sink:typeof inWater==='function'&&inWater(o),
  anim:moving?'walk':'idle',walk:o.walk!==undefined?o.walk*.3:G.t*3}}
/* a citizen who was killed: falls where they stood, lies there and fades */
function vxCorpse(f){const u=f.m-f.t;W3.heroes.push(Object.assign(vxPerson({x:f.x,y:f.y,walk:0},f.name,(f.x*7+f.y*3)%TAU,false,u<.15?.2:0),{dead:true,getup:1-clamp(u/.3,0,.999),still:true,ghost:clamp(f.t/1.5,0,1)}))}
/* Stage 1's falconer (owner, 2026-12-22: "replace it with something more unique"): sits hurt on a log at a signal camp and waves for help, the
   falcon circling over green smoke that is seen from afar; once helped they stand and salute, and the falcon comes down to its perch */
function vxScout(c){const x=c.campX,y=c.campY,f=Math.PI/4,t=reduced?0:G.t,at=(u,v)=>[x+Math.cos(f)*u-Math.sin(f)*v,y+Math.sin(f)*u+Math.cos(f)*v],H=W3.heroes,h=H[H.length-1],w=c.wounded,home=Math.hypot(c.x-x,c.y-y)<14;
  H.push({kind:'prop',key:'prop:dawncamp',prop:'dawncamp',x,y,face:f,size:1});
  if(w)Object.assign(h,{seated:true,wave:1,moving:false,anim:'idle',face:f,z:-9});else if(home&&!c.dx&&!c.dy){const p=G.p,near=p&&Math.hypot(p.x-c.x,p.y-c.y)<260;Object.assign(h,{salute:1,face:near?Math.atan2(p.y-c.y,p.x-c.x):f});const q=at(20,2);if(c.x===x||Math.hypot(c.x-x,c.y-y)<14){h.x=q[0];h.y=q[1]}}
  const a=t*1.1,[px,py]=at(-6,-34);H.push({kind:'prop',key:'prop:falcon'+(w?1:0),prop:w?'falconFly':'falcon',x:w?x+Math.cos(a)*62:px,y:w?y+Math.sin(a)*62:py,z:w?118+Math.sin(t*.9)*8:33,face:w?a+Math.PI/2:f,size:1.15});
  const [sx,sy]=at(26,-26);// the smoke: small puffs that wander, spread out and thin as they climb
  for(let i=0,n=reduced?14:w?38:10,R=w?200:60;i<n;i++){const u=vxFr(t*.16+i/n),r=2+u*(w?17:7),b=i*2.4;vxB(sx+Math.cos(b+u*3)*r-WV.dir*u*u*26,sy+Math.sin(b*1.7+u*2)*r,14+u*R,(w?6.4:4)*(1-u*.75)*(.7+.5*vxFr(i*.618)),w?[0x8fe0a8,0x6cc48c,0xb4ecc4][i%3]:0xb8b2a4,0)}}
/* an animal (game.js FAUNA): its own jointed body from three/animals.js, and a shadow that stays on the ground under what flies */
const BEAST_ID=new WeakMap();let beastN=0;
function vxBeast(o){let id=BEAST_ID.get(o);if(!id)BEAST_ID.set(o,id='b'+(++beastN));const K=FAUNA.kinds[o.k];if(!K)return;if(o.k!=='fish')shadow(o.x,o.y,K.r*(o.z>30?.7:1));
  W3.heroes.push({kind:'beast',key:'beast:'+o.k+o.v,beast:o.k,v:o.v,uid:id,x:o.x,y:o.y,z:o.z||0,face:o.a,st:o.st,moving:o.st===2||o.st===3,flash:o.flash||0,seed:o.seed||0,size:o.sc||0,still:reduced})}
/* the fences (game.js FENCE): one body a panel, standing, falling or lying */
function vxFences(){if(!fencesOn())return;const p=G.p,T0=G.t;for(const f of G.w.fences){if(!p||Math.abs(f.x-p.x)>1150||Math.abs(f.y-p.y)>1150)continue;if(!f.uid)f.uid='f'+f.i;
  W3.heroes.push({kind:'fence',key:'fence:'+G.stage+(f.end?'e':''),stage:G.stage,end:f.end,uid:f.uid,x:f.x,y:f.y,v:f.v,dn:f.dn,age:T0-f.dt,bump:f.bt===undefined?9:T0-f.bt,still:reduced})}}
function vxNpc(c){const name=c.art||c.name,a=(c.dx||c.dy)?Math.atan2(c.dy,c.dx):Math.PI/2;W3.heroes.push(vxPerson(c,name,a,c.dx||c.dy,c.flash>0?.2:0));if(c.campX!==undefined)vxScout(c);
  W3.skip={char:name};try{vxActor(c,drawNpc)}finally{W3.skip=null}
  if(tpWant()&&(c.qt>0||c.fixed||c.hp<c.maxHp))W3.tags.push({o:c,kind:'thing',up:78,rng:c.fixed?POV_TAG.boss:null,draw:()=>npcMarks(c)})}
/* side-quest people stand as voxels; their "!" and "Help!" stay on a card. Animals keep their drawing. */
function vxQuestPerson(o){const d=sideDef(o.q)||{};let name=null,moving=false;
  if(o.k==='sq_giver')name=d.art||'Tourist';else if(o.k==='sq_lost'&&!/sheep|hound|dog/i.test(d.item||'')){name='Tourist';moving=!!o.by}
  if(!name)return false;W3.heroes.push(vxPerson(o,name,Math.PI/4,moving,0));W3.skip={char:name};try{vxActor(o,drawSideProp)}finally{W3.skip=null}return true}
/* Quest objects and animals as blocks (side-quest items, totems, the guard shrine, the parcel and its flag, lost sheep
   and hounds, the bells, canisters, purifiers, generators). Their flat parts (guard rings, progress arcs) stay on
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
    if(!o.by)vxActor(o,e=>{ctx.save();ctx.font='700 12px "Barlow","Helvetica Neue",Arial,sans-serif';ctx.textAlign='center';ctx.fillStyle='#f3f5f8';ctx.strokeStyle='#07080a';ctx.lineWidth=3;ctx.strokeText('Help!',e.x,e.y-46);ctx.fillText('Help!',e.x,e.y-46);ctx.restore()});return true}
  if(k==='sq_parcel'){shadow(o.x,o.y,8);W3.heroes.push(vxPropEntry(o,'parcel',{size:1}));return true}
  if(k==='sq_drop'){vxRing(o,'rgba(232,200,142,'+(.5+.3*Math.sin(t*3)).toFixed(2)+')',null,0);W3.heroes.push(vxPropEntry(o,'flag',{size:1}));return true}
  if(k==='sq_shrine'){vxRing(o,'rgba(240,194,60,.55)',[10,8],clamp((o.t||0)/((sideOf(o.q)||{}).need||20),0,1),'#f0c23c');shadow(o.x,o.y,16);W3.heroes.push(vxPropEntry(o,'shrine',{size:1}));return true}
  if(k==='lantern'){shadow(o.x,o.y,o.r||8);W3.heroes.push(vxPropEntry(o,'lantern',{z:o.by?4:0,size:1}));if(o.d)vxRing(o,'rgba(255,226,160,.35)',[6,6],0);return true}
  if(k==='terminal'){vxRing(o,o.d?'rgba(130,230,255,.5)':'rgba(255,100,110,.45)',[6,6],clamp(o.t||0,0,1),o.d?'#b8f4ff':'#ff7888');shadow(o.x,o.y,o.r||16);W3.heroes.push(vxPropEntry(o,o.d?'terminalOn':'terminal',{cols:{term:o.d?0x8fe6ff:0x735064,termLight:o.d?0xc8f8ff:0xff6078},size:1}));return true}
  if(k==='canister'){if(o.d)return true;shadow(o.x,o.y,o.r||8);W3.heroes.push(vxPropEntry(o,'canister',{z:o.by?4:0,size:1}));return true}
  if(k==='purifier'){W3.heroes.push(vxPropEntry(o,'purifier',{size:1}));return true}
  if(k==='generator'){W3.heroes.push(vxPropEntry(o,'generator',{key:'prop:gen'+(o.d?2:o.by?1:0),cols:{gen:o.d?0x72c995:0x8c826c,genlight:o.d?0xb9ffca:o.by?0xffd080:0x5a4940},size:1}));return true}
  // ---- stage objectives: flat rings and glows stay on the ground; the standing part is a block model; labels stand up ----
  if(k==='egg'){if(o.d)return true;shadow(o.x,o.y,16);W3.heroes.push(vxPropEntry(o,'egg',{size:1}));vxLabel(src,Math.ceil(o.t)+'s',44,'#ffffff');return true}
  if(k==='pillar'){shadow(o.x,o.y,(o.r||18)*.9);const done=o.done||o.d,cr=!done&&(o.hits||[]).length;W3.heroes.push(vxPropEntry(o,done?'pillarDone':cr?'pillarCracked':'pillar',{size:1}));return true}
  if(k==='bell'){const B=bellLook(o),hex=c=>parseInt(c.slice(1),16);if(B.st!=='quiet')vxRing({x:o.x,y:o.y,r:46},B.st==='rung'?'rgba(255,226,160,.35)':'rgba(255,226,160,'+(.45+.25*Math.sin(t*3)).toFixed(2)+')',B.st==='rung'?null:[7,6],0);shadow(o.x,o.y,26);
    W3.heroes.push(vxPropEntry(o,B.st==='rung'?'bellRung':'bell',{key:'prop:bell'+B.st,cols:{bell:hex(B.c[0]),bellDk:hex(B.c[1]),bellLt:hex(B.c[2])},size:1,face:Math.PI/4-.28,swing:bellSwing(o)}));if(B.label)vxLabel(src,B.label,86,B.st==='quiet'?'#b8b2a4':'#ffe2a0');return true}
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
  if(k==='zone'&&G.stage===9){drawProp2(Object.assign({},o,{k:'zone'}));W3.heroes.push(vxPropEntry(o,'shrine',{key:'prop:shrine'+(o.d?1:0),cols:{},size:1,face:0}));if(o.d)vxPuffs(o.x,o.y,10,6,0xc8f49a,1,.8,34,2.5);return true}
  if(k==='plate'){drawProp2(Object.assign({},o,{k:'zone'}));W3.heroes.push(vxPropEntry(o,'plate',{key:'prop:plate'+(o.d?1:0),cols:{plate:o.d?0x60866b:0x8a806e},size:1,face:0}));return true}
  return false}
/* The haven as a castle (voxel view; a log house until 2026-12-10): heroes see a bright castle, villains a dark keep
   (havenEvil). Its zone stays on the floor, the castle stands over it, the gate opens for anyone near it, and the roofs
   lift away while you are inside. Smoke rises from the chimney; the name floats above. */
const VX_HOUSE={doorR:90,onR:18,offR:26},VX_ST={at:null,keys:new Map()};
/* the castle's doors: 1 swings in, -1 out. In for whoever walks up from outside, out for whoever comes from inside; the villagers open them too */
function houseDoors(s,hy){const live=q=>q&&!(q.deadT>0)&&!(q.respawnT>0),dx=s.x,dy=s.y+hy;let door=0,best=VX_HOUSE.doorR;
  for(const q of G.players){if(!live(q))continue;const d=Math.hypot(q.x-dx,q.y-dy);if(d<best){best=d;door=q.y<dy-4?-1:1}}
  for(const c of G.npcs||[])if(!door&&Math.hypot(c.x-dx,c.y-dy)<VX_HOUSE.doorR*.6)door=c.y<dy?-1:1;
  const bx=s.x+HAVEN.back,by=s.y-hy;let back=0;best=VX_HOUSE.doorR*.8;for(const q of G.players.concat(G.npcs||[])){if(q.dead||q.deadT>0||q.respawnT>0)continue;const d=Math.hypot(q.x-bx,q.y-by);if(d<best){best=d;back=q.y>by+4?-1:1}}return{door,back}}
/* stations [[name,x,y]]: step on a glowing tile to open that menu of the haven; the diskette asks before saving. Running, dodging or sprinting as a beast
   over a tile does not open it (that used to stop a sprint dead with a menu). Returns the one you stand on */
function houseStep(L,inside){if(G.mode!=='play')return VX_ST.at;/* in the menu it opened: still on the spot, or going back to the game opened it again for ever (owner 2026-12-25) */const me=G.p,s=G.safe,rush=me&&(me.dashT>0||(me.moving&&(me.sprinting||sprintKey||wolfForm(me)||batForm(me)||riding(me))));
  let st=null;if(inside&&!(me.fz>0||me.cl)&&!counting()&&(!rush||VX_ST.at))for(const [k,x,y] of L){const d=Math.hypot(me.x-(s.x+x),me.y-(s.y+y));if(d<(VX_ST.at===k?VX_HOUSE.offR:VX_HOUSE.onR)){st=k;break}}
  if(st!==VX_ST.at){VX_ST.at=st;if(st)vxStation(st)}return st}
function vxSafe(){vxBenchHint();const s=G.safe,me=G.p,on=me&&me.nearSafe,Hs=FX3.mod.houseAt(HAVEN.w),hx=Hs.w/2,hy=Hs.d/2;vxTower();vxBunk();
  ctx.fillStyle=on?'rgba(111,220,160,.42)':'rgba(111,220,160,.22)';ctx.beginPath();ctx.ellipse(s.x,s.y+4,40,26,0,0,TAU);ctx.fill();ctx.strokeStyle='#6fdca0';ctx.lineWidth=2;ctx.stroke();
  const live=q=>q&&!(q.deadT>0)&&!(q.respawnT>0),inHouse=q=>Math.abs(q.x-s.x)<hx-2&&Math.abs(q.y-s.y)<hy+4,{door,back}=houseDoors(s,hy);
  const room=tpWant()?tpRoom():null,shut=!!room&&room.k==='castle'&&TP.k>.55,inside=live(me)&&inHouse(me),open=inside;// third person: the hall is a real room, its walls and roof stay up
  const st=houseStep(Hs.stations.map(o=>[o.k,o.x,o.y]),inside);
  const fac=havenEvil()?'villain':'hero';W3.heroes.push({kind:'house',key:'house:'+fac+HAVEN.w,fac,w:HAVEN.w,x:s.x,y:s.y,door,back,inside:open,shut,dark:nightness(skyHour()),station:st});
  const cx=Hs.chim.x,cy=-hy-6,cz=Hs.chim.z+14,n=reduced||inside&&shut?0:6;for(let i=0;i<n;i++){const u=vxFr(G.t*.22+i/n);vxB(s.x+cx+Math.sin(G.t*.7+i*1.9)*u*8,s.y+cy-u*10,cz+u*50,5+u*5,u<.5?0xb8b8c0:0x8a8a94,0)}
  if(!open)vxLabel(s,G.story?storySafeName():havenName(),tpWant()?170:300,fac==='villain'?'#ffb0a0':'#f0e2c4');
  // inside, every station has its glowing name over its icon (owner 2026-12-22; until then only the nearest had one, and a line of text)
  else for(const o of Hs.stations){const x=s.x+o.x,y=s.y+o.y;let k=VX_ST.keys.get(o.k);if(!k){k={};VX_ST.keys.set(o.k,k)}k.x=x;k.y=y;vxGlowName(k,o.label,shut?62:48,o.col,st===o.k)}
}
/* the watchtowers: the castle's own and the one that stands alone. inside: the hero is in its shaft (the views from above take away the wall on
   the camera's side and the platform); up: somebody is at the hatch, which opens for them */
function vxTower(){const me=G.p,fac=havenEvil()?'villain':'hero',room=tpWant()&&TP.k>.55;if(!me)return;for(const w of towers()){const d=Math.hypot(me.x-w.x,me.y-w.y),ins=inTower(me)===w&&!(me.fz>WATCH.h-30)&&!(me.deadT>0&&me.respawnT>0),o=twSpot(w,-WATCH.foot),near=ins&&!me.cl&&dist(me,o)<70;
    W3.heroes.push({kind:'tower',key:'tower:'+fac+w.k,fac,lone:w.k==='lone',x:w.x,y:w.y,a:w.a,near,inside:ins&&!room,up:G.players.some(q=>q.cl&&q.fz>WATCH.h-90&&twAt(q)===w)});
    if(G.relax)continue;const k=w.lab||(w.lab={});if(near){k.x=o.x;k.y=o.y;vxLabel(k,touchMode?'Ladder':'Ladder (E)',66,'#ffe9a0')}else if(!ins&&!(me.fz>0)&&w.k==='lone'&&d<360){const q=twSpot(w,WATCH.r);k.x=q.x;k.y=q.y;vxLabel(k,'Watchtower',104,'#ffe9a0')}}}
/* the barracks: its roof and the walls on the camera's side go while you are in it (not in third person); a name at each place inside */
const VX_BK={};
function vxBunk(){const v=pieceNow();vxPieceSign(v);W3.fur=!!(pcOn()&&FX3.layer&&FX3.layer.roomReady&&FX3.layer.roomReady());const s=bunkHere(),me=G.p;if(!s||!me)return;const inside=!(me.fz>0)&&!(me.deadT>0)&&bunkIn(me),fac=havenEvil()?'villain':'hero',room=tpWant()&&TP.k>.55;W3.heroes.push({kind:'bunk',key:'bunk:'+fac+(W3.fur?':fur':''),fac,fur:W3.fur,x:s.x,y:s.y,inside,shut:inside&&room,door:s.shut?1:0,still:reduced,
    beds:BUNK.spots.filter(o=>o.k==='bed').map(o=>G.players.some(q=>q.slp>0&&Math.abs(q.x-s.x-o.x)<8&&Math.abs(q.y-s.y-o.y)<8))});
  /* asleep, the third-person camera looks from the middle of the room at the bed */
  if(me.slp>0){if(!VX_BK.sl){VX_BK.sl=1;TP.yaw=Math.PI+.4;TP.el=.26}}else VX_BK.sl=0;
  if(bunkDoorAt(me)&&!v){const k=VX_BK.door||(VX_BK.door={});k.x=s.x;k.y=s.y+BUNK.d/2;vxGlowName(k,bunkDoorWord(me)+(touchMode?'':' (E)'),46,0xffd98a,true)}
  const u0=reduced?0:5;for(let i=0;i<u0&&!inside;i++){const u=vxFr(G.t*.24+i/u0);vxB(s.x-40+Math.sin(G.t*.8+i*1.9)*u*7,s.y-BUNK.d/2-u*8,BUNK.h+62+u*40,3.5+u*4,u<.5?0xb8b8c0:0x8a8a94,0)}
  if(!inside){if(Math.hypot(me.x-s.x,me.y-s.y)<420){const k=VX_BK.name||(VX_BK.name={});k.x=s.x;k.y=s.y+BUNK.d/2;vxLabel(k,'Barracks',112,'#ffe0a8')}return}
  const b=v||me.sit?null:bunkAt(me);if(!(me.slp>0))BUNK.spots.forEach((o,i)=>{const L=VX_BK.at||(VX_BK.at=[]),k=L[i]||(L[i]={}),on=!!b&&b.x===o.x&&b.y===o.y;k.x=s.x+o.x;k.y=s.y+o.y;vxGlowName(k,o.n+(on&&!touchMode?' (E)':''),40,VX_BK_COL[o.k],on)})}
/* E and what it does, on a small sign over the piece it means (pieces.js): on phones their own button says it (ui.js updateTouchStatus) */
const VX_PC={x:0,y:0};
function vxPieceSign(v){const s=v&&!touchMode&&pcSign(v);if(!s)return;const w=pcWord(v);VX_PC.x=s.x;VX_PC.y=s.y;W3.tags.push({o:VX_PC,kind:'thing',up:s.up,rng:[300,420],draw(){const x=s.x,y=s.y-s.up;ctx.font='700 12px '+UI_FONT;const tw=ctx.measureText(w).width,W0=tw+34,l=x-W0/2;
  pvCut(l,y-10,W0,20,10);ctx.fillStyle='rgba(8,9,12,.72)';ctx.fill();ctx.strokeStyle='rgba(255,217,138,.55)';ctx.lineWidth=1;ctx.stroke();pvCut(l+4,y-7,15,14,4);ctx.fillStyle='#ffd98a';ctx.fill();ctx.textAlign='center';ctx.textBaseline='middle';ctx.font='800 11px '+UI_FONT;ctx.fillStyle='#17130b';ctx.fillText('E',l+11.5,y+.6);
  ctx.textAlign='left';ctx.font='700 12px '+UI_FONT;ctx.fillStyle='#fff6e2';ctx.fillText(w,l+25,y+.6);ctx.textBaseline='alphabetic'}})}
/* A station opens its menu tab; saving asks first */
function vxStation(k){if(k==='save'){vxSavePrompt();return}menuTab=k;setMode('menu')}
let vxSaveEl=null;
function vxSavePrompt(){if(!vxSaveEl){const d=document.createElement('div');d.id='vxsave';d.setAttribute('role','dialog');d.setAttribute('aria-label','Save progress');
    d.style.cssText='position:fixed;left:50%;top:38%;transform:translate(-50%,-50%);z-index:60;min-width:240px;padding:16px 18px;background:#2a1d10;border:2px solid #a8823c;box-shadow:0 6px 0 #120a04;color:#f0e2c4;font:600 15px "Barlow","Helvetica Neue",Arial,sans-serif;text-align:center';
    d.innerHTML='<p style="margin:0 0 4px;font:700 18px Cinzel,serif">Save progress?</p><p id="vxsave-msg" style="margin:0 0 12px;opacity:.85"></p><div style="display:flex;gap:10px;justify-content:center"><button type="button" data-v="1" class="ghost">Yes</button><button type="button" data-v="0" class="ghost">No</button></div>';
    d.addEventListener('click',ev=>{const b=ev.target.closest('button');if(!b)return;vxSaveClose(b.dataset.v==='1')});d.addEventListener('keydown',ev=>{if(ev.code==='Escape'){ev.stopPropagation();vxSaveClose(false)}});
    document.body.appendChild(d);vxSaveEl=d}
  const p=G.p;$('vxsave-msg').textContent=G.mp?'Online, your character saves on the server.':'Stage '+G.stage+' · Level '+p.lvl+' · '+Math.floor(p.gold)+' gold';vxSaveEl.hidden=false;vxSaveEl.querySelector('[data-v="1"]').focus()}
function vxSaveClose(yes){if(!vxSaveEl)return;vxSaveEl.hidden=true;try{canvas.focus&&canvas.focus()}catch(e){}if(!yes||!G)return;
  if(G.mp){G.banner={t:2.5,a:'Progress saved',b:'Your character is saved on the server'};return}
  if(G.swarm||G.story||G.demo){G.banner={t:2.5,a:'Not saved',b:'This mode does not save here'};return}
  writeSave();G.banner={t:2.5,a:'Progress saved',b:'Stage '+G.stage+' · Level '+G.p.lvl};sfx('ping')}
/* A short label standing over a prop, on its own upright card */
/* A glowing name over an icon, and a halo of the same colour round the icon and the name together. up: how high the icon hangs; on: somebody
   stands at it, so it is bigger and brighter. The name is drawn once on a small canvas of its own and kept, since a blurred text is slow */
const VX_BK_COL={bed:0x7aa8ff,shelf:0x5ee08a,shop:0xe0503a,board:0xf0c84a},VX_GN=new Map(),VX_GN_K=4,VX_GN_R=[620,900];/* the whole hall */
function vxGlowPic(text,col){const id=text+col;let g=VX_GN.get(id);if(g)return g;const c=document.createElement('canvas'),q=c.getContext('2d'),K=VX_GN_K,F='700 '+13*K+'px "Barlow","Helvetica Neue",Arial,sans-serif',C='#'+col.toString(16).padStart(6,'0'),m=v=>Math.round(v+(255-v)*.5);q.font=F;
  c.width=Math.ceil(q.measureText(text).width)+28*K;c.height=40*K;const x=c.width/2,y=c.height/2+4.4*K;q.font=F;q.textAlign='center';q.lineJoin='round';q.shadowColor=C;q.shadowBlur=9*K;q.lineWidth=4.6*K;q.strokeStyle=C;for(let i=0;i<3;i++)q.strokeText(text,x,y);
  q.shadowBlur=0;q.lineWidth=2.6*K;q.strokeStyle='#07080a';q.strokeText(text,x,y);q.fillStyle='rgb('+m(col>>16)+','+m(col>>8&255)+','+m(col&255)+')';q.fillText(text,x,y);
  g={c,w:c.width/K,h:c.height/K};if(VX_GN.size>60)VX_GN.clear();if(document.fonts&&document.fonts.check(F))VX_GN.set(id,g);return g}
function vxGlowName(o,text,up,col,on){const draw=(x,y)=>{const g=vxGlowPic(text,col),s=on?1.25:1,beat=reduced?.8:.8+.2*Math.sin(G.t*2.6+o.x),rgb=(col>>16)+','+(col>>8&255)+','+(col&255),iy=y-up-(on?3:0),ty=iy-(on?38:30),R=on?50:40;
    ctx.save();ctx.translate(x,iy-(on?20:16));ctx.scale(.86,1.12);const h=ctx.createRadialGradient(0,0,3,0,0,R),a=on?.78:.56;h.addColorStop(0,'rgba('+rgb+','+a*beat+')');h.addColorStop(.45,'rgba('+rgb+','+a*.5*beat+')');h.addColorStop(1,'rgba('+rgb+',0)');ctx.fillStyle=h;ctx.fillRect(-R,-R,R*2,R*2);ctx.restore();
    ctx.save();ctx.globalAlpha=on?1:.86+.14*beat;ctx.drawImage(g.c,x-g.w*s/2,ty-g.h*s/2,g.w*s,g.h*s);ctx.restore()};
  W3.tags.push({o,kind:'thing',up,rng:VX_GN_R,draw(){draw(o.x,o.y)}})}
function vxLabel(o,text,dy,col){if(W3.f&&W3.f.cam&&W3.f.cam.tp>.5&&G.p&&o&&o.x!==undefined){W3.tags.push({o,kind:'thing',up:dy,draw(){ctx.font='700 11px "Barlow","Helvetica Neue",Arial,sans-serif';ctx.textAlign='center';ctx.lineWidth=3;ctx.strokeStyle='#07080a';ctx.strokeText(text,o.x,o.y-dy);ctx.fillStyle=col;ctx.fillText(text,o.x,o.y-dy)}});return}vxActor(o,e=>{ctx.save();ctx.font='700 12px "Barlow","Helvetica Neue",Arial,sans-serif';ctx.textAlign='center';ctx.lineWidth=3;ctx.strokeStyle='#07080a';ctx.strokeText(text,e.x,e.y-dy);ctx.fillStyle=col;ctx.fillText(text,e.x,e.y-dy);ctx.restore()},200,240,200,false)}
/* Moving blocks for the voxel view: W3.blocks takes [x,y,z,size,colour,glow] per block, rebuilt each frame */
/* Rich attack blocks (owner request 2026-12-11): glowing effect blocks of one colour cycle through a dark shade, the colour
   and a light shade of it, in a steady order, so every beam, ring and burst reads in several hues of its colour; reds take
   a near-black shade. White sparks stay white. Light voxel keeps one colour. */
const VX_TONE=new Map();
function vxTone(c,k){let T=VX_TONE.get(c);if(!T){const r=c>>16&255,g=c>>8&255,b=c&255,red=r>140&&g<120&&b<120,d=red?.3:.48,l=.45,f=Math.round;
    T=[c,(f(r*d)<<16)|(f(g*d)<<8)|f(b*d),(f(r+(255-r)*l)<<16)|(f(g+(255-g)*l)<<8)|f(b+(255-b)*l)];if(VX_TONE.size>3000)VX_TONE.clear();VX_TONE.set(c,T)}return T[k]}
/* In third person the bodies are small (TP_BODY), so what belongs to a body (muzzle flash, weapon trail, charge, stars, a shot in flight)
   is drawn that much lower and smaller too: VXS is the factor now, VXO the body it is drawn round (null: only lower and smaller,
   for things that cross the ground at their true length, such as beams and shots). vxSmall(o,f) runs f that way. */
let VXS=1,VXO=null;
const vxSmall=(o,f)=>{const s=VXS,q=VXO,u=VXU;VXS=vxBodyK();VXO=VXS<1?o:null;if(o)VXU=o.fz||0;try{return f()}finally{VXS=s;VXO=q;VXU=u}};
/* VXU: how high the floor is under what is being drawn (the watchtower's top, or a rung of its ladder). vxHigh(z,f) runs f that high.
   vxFloor: the same for an effect that only knows its place: 0 unless somebody up there is right by it and no enemy below is nearer */
let VXU=0;
const vxHigh=(z,f)=>{const u=VXU;VXU=z||0;try{return f()}finally{VXU=u}};
function vxFloor(x,y){const s=G.relax?null:twAt({x,y}),m=WATCH.r+60;if(!s||!(Math.abs(x-s.x)<m&&Math.abs(y-s.y)<m))return 0;let z=0,bd=60;for(const q of G.players){if(!(q.fz>0)||q.respawnT>0)continue;const d=Math.hypot(q.x-x,q.y-y);if(d<bd){bd=d;z=q.fz}}
  if(z)for(const e of G.enemies)if(!e.dead&&!e.pl&&Math.hypot(e.x-x,e.y-y)<bd)return 0;return z}
/* how high a lobbed or homing shot from up there still is (game.js shotStep brings it down in .9 s; a lob in its own flight time) */
const vxDrop=s=>s.z0>200&&!s.zd?s.z0*Math.max(0,1-(s.age||0)/(s.lob||.9)):0;
/* VXZ: a third-person shot being drawn: where it really is (x, y, z), how much smaller (k), and how steeply it flies (tan) */
let VXZ=null;
/* VXE: the third-person eye (x, y, z, where blocks begin to shrink, over how far), or null. A loose block right by the eye would fill a corner of the picture */
let VXE=null;
const vxNear=(x,y,z,s)=>{const d=Math.abs(x-VXE[0])+Math.abs(y-VXE[1])+Math.abs(z-VXE[2])-VXE[3];return d>=VXE[4]?s:d>0?s*d/VXE[4]:0};
const vxRaw=(x,y,z,s,c,g)=>{if(VXE)s=vxNear(x,y,z,s);if(s>.25&&z>-2)W3.blocks.push(x,y,z,s,c,g?1:0)};
const vxB=(x,y,z,s,c,g)=>{if(VXZ){const q=VXZ,ax=(x-q.x)*q.k,ay=(y-q.y)*q.k;vxRaw(q.x+ax,q.y+ay,q.z+(z-VX_HAND)*q.k+q.tan*(ax*q.dx+ay*q.dy),s*q.k,c,g);return}if(VXS!==1){z*=VXS;s*=.35+.65*VXS;if(VXO){x=VXO.x+(x-VXO.x)*VXS;y=VXO.y+(y-VXO.y)*VXS;if(VXO.lz>0&&VXO.pov)z+=VXO.lz}}if(VXU)z+=VXU;if(VXE)s=vxNear(x,y,z,s);if(s>.3){if(g&&c!==0xffffff&&!VX_SPD.light){const k=(W3.blocks.length/6)%5;if(k===1||k===3)c=vxTone(c,k===1?1:2)}W3.blocks.push(x,y,z,s,c,g?1:0)}};
/* One of the owner's flames for this frame (three/fires.js): standing on (x,y,z), h high. k: FLAMES, m: MOVES; at: when its movement began, so flames
   side by side are not in step. vxFl: has his picture loaded? Until then the blocks these replace are drawn. */
const VFK={inferno:0,frost:1,venom:2,arcane:3,blossom:4,spirit:5,shadow:6,tide:7,ember:8},VFM={idle:0,sway:1,flare:2,dance:3,relight:4},vxFl=()=>!!(FX3.mod&&FX3.mod.FLU&&FX3.mod.FLU.ready);
/* The real fire (three/realfires.js) in place of these: each flame has a name that stays from picture to picture, or its film would begin anew. vxId says whose flames come next: p: what it is, o: the thing, or its
   name. more: {lx,ly: how far it is swept along, w: how wide, rest: 1, not needed beside the others of the same owner where they are real, mass: 1, one of very many: from the light film, and left out where there is no room for it}. vxReal: can they be drawn? vxPyre: where fire is built of blocks:
   one real flame for every n of them (i: which), and true, or false: then the blocks are drawn */
let VXI=null;const VX_KEY=new WeakMap();let vxKeyN=0;const vxId=(p,o)=>{let k=o;if(typeof o==='object'){k=VX_KEY.get(o);if(!k)VX_KEY.set(o,k=++vxKeyN)}VXI={k:p+k,n:0}},vxAt=f=>Math.round(f.x)+','+Math.round(f.y);
const vxReal=()=>realFire&&vxFl()&&!!(W3.f&&W3.f.iso&&FX3.layer&&FX3.layer.realOk&&FX3.layer.realOk('medium'));
const vxPyre=(x,y,z,h,i,n=3,more)=>{if(!vxReal())return false;if(i%n===0)vxFlame(x,y,z,h,more&&more.kind||'inferno',i%2?'dance':'sway',-i*.31,more);return true};
const vxFlame=(x,y,z,h,k,m,at=0,more=null)=>{if(VXZ){const q=VXZ,ax=(x-q.x)*q.k,ay=(y-q.y)*q.k;x=q.x+ax;y=q.y+ay;z=q.z+(z-VX_HAND)*q.k+q.tan*(ax*q.dx+ay*q.dy);h*=q.k}else{if(VXS!==1){z*=VXS;h*=.35+.65*VXS;if(VXO){x=VXO.x+(x-VXO.x)*VXS;y=VXO.y+(y-VXO.y)*VXS;if(VXO.lz>0&&VXO.pov)z+=VXO.lz}}if(VXU)z+=VXU}
  if(VXE)h=vxNear(x,y,z,h);const no=VXI?VXI.k+'#'+VXI.n++:'#'+W3.more.length;if(h>1.5&&z>-20){W3.flames.push(x,y,z,h,k==='ember'&&!vxReal()?7:VFK[k]||0,VFM[reduced?'idle':m]||0,at);W3.more.push(more?[no,more.lx||0,more.ly||0,more.w||0,more.rest||0,more.mass||0]:[no,0,0,0,0])}};
/* a patch of them, in the round: n flames within R, low ones at its edge */
/* how high anything that hangs round a hero all the time may rise (owner, 2026-12-24: "at ground level only"): to the ankles, in every view */
const vxLow=()=>12*vxBodyK();
const vxFlames=(x,y,R,n,h,k,z=0)=>{if(reduced)n=Math.ceil(n/2);for(let i=0;i<n;i++){const a=i*2.39996+x*.01,d=Math.sqrt((i+.35)/n),r=R*.86*d;vxFlame(x+Math.cos(a)*r,y+Math.sin(a)*r,z,h*(1.12-.5*d)*(.85+.3*vxFr(i*.618+x*.013)),k,['dance','idle','sway'][i%3],-i*.37,i%3===2?{rest:1}:n>2?{w:2.1}:null)}};
/* flames trailing a shot: n of them behind it, smaller and higher the farther back */
const vxTail=(o,n,h,k,back=9,lift=2)=>{for(let i=0;i<n;i++)vxFlame(o.x-o.dx*back*i*o.k,o.y-o.dy*back*i*o.k,o.z-h*.34*o.k+i*lift,h*o.k*(1-i*.24),k,i?'sway':'dance',-(o.t||0)*.1-i*.21,i?{rest:1}:{lx:-o.dx*1.7,ly:-o.dy*1.7,w:1.3})};
const rgbHex=s=>{const a=String(s||'200,200,200').split(',').map(Number);return((a[0]&255)<<16)|((a[1]&255)<<8)|(a[2]&255)};
const vxFr=v=>v-Math.floor(v);
/* puffs or bubbles rising from a spot: n blocks over radius r, each rising `rise` units and shrinking as it goes */
function vxPuffs(x,y,r,n,col,glow,speed,rise,size){if(reduced)n=Math.ceil(n/2);for(let i=0;i<n;i++){const u=vxFr(G.t*speed+i/n+vxFr(x*.013)),a=i*2.4+x*.01,R=r*Math.sqrt(vxFr(i*.618+.3));
  vxB(x+Math.cos(a)*R,y+Math.sin(a)*R,2+u*rise,size*(1-u*.6),col,glow)}}
/* Stage hazards stand up as blocks over their flat 2D area: toxin and spore clouds drift and rise, burning ground
   flickers with flames, pools bubble; they shrink away as the hazard runs out */
/* A black void floor sunk into the ground over a circle: dark tiles with a few violet glints, faded by o (0 to 1) */
function vxVoidFloor(x,y,R,o,own){if(R<4||o<=0)return;const sp=clamp(R/8,7,22),n=Math.ceil(R/sp),s=sp*1.08,lift=o*1.2-.2;
  for(let j=-n;j<=n;j++)for(let i=-n;i<=n;i++){const dx=(i+(j&1)*.5)*sp,dy=j*sp*.87;if(Math.hypot(dx,dy)>R-sp*.45)continue;const v=vxFr(Math.sin(i*12.9+j*78.2)*437.5);vxB(x+dx,y+dy,lift-s,s,v>.9?own?0xa04bff:0x5a2aa8:v>.5?own?0x1a0938:0x0b0614:own?0x2b0f66:0x1a0c30,v>.9?1:0)}}
/* Poison pools (the Toxin Alchemist's flasks and special) and casters' curse zones are a puddle of blocks over the exact circle that
   hurts (tickHazards: within r of the centre): a rippling surface sunk into the ground, a crusted rim, bubbles and a little fume.
   They grow in when they land and shrink away as they run out. vxHazard returns true when it has drawn the whole hazard. */
const VX_POOLS=()=>[KIT.toxic.col,BERSERK.who['Toxin Alchemist'].hue.own,'120,90,200'],VX_BORN=new WeakMap();
function vxPool(h,q){const t=G.t,col=rgbHex(h.col),sh=(c,k)=>((Math.min(255,((c>>16)&255)*k)|0)<<16)|((Math.min(255,((c>>8)&255)*k)|0)<<8)|(Math.min(255,(c&255)*k)|0),bz=h.col===BERSERK.who['Toxin Alchemist'].hue.own,dark=bz?0x8a4a18:sh(col,.42),deep=sh(col,.62),lite=bz?0xd8ff7a:sh(col,1.35);
  if(!VX_BORN.has(h))VX_BORN.set(h,t);const grow=clamp((t-VX_BORN.get(h))/.28,0,1),R=(h.r||40)*Math.sqrt(grow)*(.55+.45*q),sp=clamp((h.r||40)/9,8,24),n=Math.ceil(R/sp);
  for(let j=-n;j<=n;j++)for(let i=-n;i<=n;i++){const x=(i+(j&1)*.5)*sp,y=j*sp*.87,d=Math.hypot(x,y);if(d>R-sp*.45)continue;const v=vxFr(Math.sin(i*12.9+j*78.2+(h.x|0))*437.5),w=reduced?0:Math.sin(t*2.4+x*.06+y*.05)*.5,s=sp*1.08;
    vxB(h.x+x,h.y+y,1.1+w-s,s,v>.86?lite:v>.45?col:deep,v>.7?1:0)}
  const m=Math.max(10,Math.round(TAU*R/(sp*.7)));for(let i=0;i<m;i++){const a=i*TAU/m,k=vxFr(i*.618);vxB(h.x+Math.cos(a)*R,h.y+Math.sin(a)*R,-1.5,3.2+k*2.4,i%3?dark:deep,0)}
  if(reduced)return;const nb=Math.round(clamp(R/9,3,20));for(let i=0;i<nb;i++){const u=vxFr(t*(.6+vxFr(i*.37)*.5)+i/nb),a=i*2.4+(h.x|0),d=R*.8*Math.sqrt(vxFr(i*.618+.3)),x=h.x+Math.cos(a)*d,y=h.y+Math.sin(a)*d;
    if(u<.8)vxB(x,y,1+u*6,(2+u*3.4)*q,u>.6?lite:col,1);else{const k=(u-.8)/.2;for(let r=0;r<6;r++){const b=r*TAU/6;vxB(x+Math.cos(b)*(3+k*7),y+Math.sin(b)*(3+k*7),1.4,1.8*(1-k)+.3,lite,1)}}}
  const nf=Math.round(clamp(R/22,2,9));for(let i=0;i<nf;i++){const u=vxFr(t*.3+i/nf),a=i*2.4+t*.2,d=R*.6*Math.sqrt(vxFr(i*.5+.1));vxB(h.x+Math.cos(a)*d,h.y+Math.sin(a)*d,4+u*30,(6+i%3*2)*(1-u*.7)*q,i%2?deep:dark,0)}}
function vxHazard(h){if(h.fan)return true;/* bzPours */const q=(h.k==='corruption'||h.kind==='corruption')?1:clamp(h.t/1.2,0,1),t=G.t,R=h.r||40;if(q<=0)return false;vxId('h',vxAt(h));
  if(h.k==='corruption'||h.kind==='corruption'){const old=h.col;h.col='90,45,115';vxPool(h,q);h.col=old;return true}
  if(!h.fire&&VX_POOLS().includes(h.col)){vxPool(h,q);return true}
  if(h.fire&&vxFl()){vxFlames(h.x,h.y,R,Math.round(clamp(R/9,4,16)),clamp(R*.42,22,46)*(.25+.75*q),fireKind(h));return false}
  if(h.fire){const n=Math.round(clamp(R/4.5,8,30)*(reduced?.5:1));for(let i=0;i<n;i++){const u=vxFr(t*1.4+i*.29),a=i*2.39996,rr=R*.85*Math.sqrt(vxFr(i*.618+.2));
      vxB(h.x+Math.cos(a)*rr,h.y+Math.sin(a)*rr,u*24,(9-u*6)*q,fireCol(h,u<.3?0xffe080:u<.65?0xff8a30:0xc83a1a),1)}return false}
  const col=rgbHex(h.col),dark=((((col>>16)&255)*.7)<<16)|((((col>>8)&255)*.7)<<8)|((col&255)*.7|0),n=Math.round(clamp(R/5.5,10,28)*(reduced?.5:1));
  for(let i=0;i<n;i++){const u=vxFr(t*.35+i*.37),a=i*2.39996+t*.3,rr=R*.85*Math.sqrt(vxFr(i*.618+.1)),s=(8+(i%3)*3)*(1-u*.5)*q;
    vxB(h.x+Math.cos(a)*rr,h.y+Math.sin(a)*rr,3+u*26,s,i%2?col:dark,i%3===0)}return false}
/* ---- Phase 4: weapons and basic attacks in blocks ----
   Shots fly at chest height (a shot's y is drawn 23 units above its ground track in 2D, as it leaves the hand), so the
   voxel view puts the ground point back under it and raises the blocks. Each kind has its own block shape; tiers,
   piercing and push add rings and streaks, as the 2D ornaments do. */
/* VX_CHEST: shots start 24 above the feet in the 2D rules, so their ground track is y+VX_CHEST. VX_HAND: the height of
   a voxel hero's hand held out in front (shoulders are at 28×1.55≈43), where shots, muzzle flashes, charges and beams
   start (owner request 2026-12-01: they sat at hip height). */
const VX_CHEST=23,VX_HAND=38,VX_HAND0=VX_HAND,HEX=c=>rgbHex(c||'255,200,120');
const vxLine=(x,y,z,dx,dy,n,step,s0,s1,col,glow,dz=0)=>{for(let i=0;i<n;i++){const k=n>1?i/(n-1):0;vxB(x-dx*i*step,y-dy*i*step,z-dz*i*step-(s0+(s1-s0)*k)/2,s0+(s1-s0)*k,typeof col==='function'?col(k):col,glow)}};
/* Every hero's own shot, beam and spell (owner request 2026-12-02): s.hs names who fired. Sage, Falcon EX and the Gunslinger keep the
   look they were designed with, and so do charged shots. Villains who shoot or cast have their own too. o: position, direction (dx,dy), sideways (px,py), colour c,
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
 Pyromancer(o){if(vxFl()){vxB(o.x,o.y,o.z-3*o.k,6*o.k,fireCol(o,0xfff2b0),1);vxTail(o,reduced?1:4,27,fireKind(o));return}const b=o.k,fl=1+.16*Math.sin(o.t*31);vxB(o.x,o.y,o.z-4*b,7.4*b,fireCol(o,0xfff2b0),1);vxB(o.x-o.dx*3*b,o.y-o.dy*3*b,o.z-5.4*b*fl,10*b*fl,fireCol(o,0xffa030),1);for(let i=0;i<9;i++){const u=vxFr(o.t*3.2+i/9),w=Math.sin(i*2.3)*6*u;vxB(o.x-o.dx*(6+u*34)*b+o.px*w,o.y-o.dy*(6+u*34)*b+o.py*w,o.z-3+u*11,(6.4*(1-u)+.8)*b,fireCol(o,u<.35?0xffd060:u<.7?0xff7a20:0xb8301a),1)}},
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
 /* The villains who shoot or cast */
 // a skull with green eyes and a green flame behind it
 Necromancer(o){const b=o.k;vxB(o.x,o.y,o.z-4*b,9*b,0xe8e2ca,0);vxB(o.x+o.dx*2.6*b,o.y+o.dy*2.6*b,o.z-7*b,5*b,0xcfc8ac,0);for(const s of[-1,1])vxB(o.x+o.dx*4.4*b+o.px*s*2.3*b,o.y+o.dy*4.4*b+o.py*s*2.3*b,o.z-.6*b,2.6*b,0x5affa8,1);for(let i=0;i<10;i++){const u=vxFr(o.t*2.8+i/10),w=Math.sin(i*2.3)*5*u;vxB(o.x-o.dx*(5+u*30)*b+o.px*w,o.y-o.dy*(5+u*30)*b+o.py*w,o.z-3+u*9,(6*(1-u)+.8)*b,u<.35?0xc8ffe0:u<.7?0x3ae890:0x1a8a58,1)}},
 // a flask that tumbles and drips
 'Toxin Alchemist'(o){const b=o.k,a=o.t*11,c=Math.cos(a),n=Math.sin(a),at=(d,s,col,g)=>vxB(o.x+o.dx*c*d*b,o.y+o.dy*c*d*b,o.z+n*d*b-s*b/2,s*b,col,g);at(-2.4,8.4,0x3ee070,1);at(-3.4,4.4,0xb8ffc8,1);at(3,4,0xd8f0d8,0);at(6,3.6,0xd0ecd0,0);at(8.6,3,0x8a6440,0);for(let i=0;i<7;i++){const u=vxFr(o.t*2.2+i/7);vxB(o.x-o.dx*(6+u*26)+o.px*Math.sin(i*2.1)*4,o.y-o.dy*(6+u*26)+o.py*Math.sin(i*2.1)*4,o.z-u*u*22,3.4*(1-u)+.7,i%2?0x7aff9a:0x2fae4c,1)}},
 // a soul let out of the lantern: a pale face, two dark eyes and a long tail
 'Soul Stealer'(o){const b=o.k;vxB(o.x,o.y,o.z-5*b,10*b,0xd8b8ff,1);vxB(o.x-o.dx*2,o.y-o.dy*2,o.z+3*b,6.6*b,0xb890f0,1);for(const s of[-1,1])vxB(o.x+o.dx*4.8*b+o.px*s*2.5*b,o.y+o.dy*4.8*b+o.py*s*2.5*b,o.z,2.6*b,0x2a1040,0);vxB(o.x+o.dx*4.9*b,o.y+o.dy*4.9*b,o.z-4*b,2.2*b,0x2a1040,0);for(let i=1;i<9;i++){const w=Math.sin(o.t*9-i*.8)*i*1.1;vxB(o.x-o.dx*i*5.2*b+o.px*w,o.y-o.dy*i*5.2*b+o.py*w,o.z-4+i*.5,(8.4-i*.9)*b,i%2?0x9a60e0:0xb080f0,1)}},
 // one of his puppets, limbs flying, with its strings trailing back
 Puppeteer(o){const b=o.k,f=Math.sin(o.t*18);vxB(o.x,o.y,o.z+1*b,7.4*b,0x2a2632,0);for(const s of[-1,1])vxB(o.x+o.dx*3.6*b+o.px*s*1.9*b,o.y+o.dy*3.6*b+o.py*s*1.9*b,o.z+4.4*b,2*b,0xf4dcff,1);vxB(o.x-o.dx*3,o.y-o.dy*3,o.z-5*b,5.6*b,0x3a3444,0);for(const s of[-1,1]){vxB(o.x+o.dx*(4+f*s*2)+o.px*s*5,o.y+o.dy*(4+f*s*2)+o.py*s*5,o.z-3+f*s*3,3,0x2a2632,0);vxB(o.x-o.dx*7+o.px*s*(2.6+f*1.4),o.y-o.dy*7+o.py*s*(2.6+f*1.4),o.z-8-f*s*2,3,0x2a2632,0)}for(let i=1;i<9;i++)for(const s of[-1,1])vxB(o.x-o.dx*i*5+o.px*s*(2+i*.5),o.y-o.dy*i*5+o.py*s*(2+i*.5),o.z+6+i*1.8,1.5,o.c,1)},
 // a black hole with a bright turning rim, pulling light in
 'Void Empress'(o){const b=o.k;vxB(o.x,o.y,o.z-5.4*b,10.8*b,0x07040e,0);for(let i=0;i<14;i++){const a=i*TAU/14+o.t*6;vxB(o.x+o.px*Math.cos(a)*9*b,o.y+o.py*Math.cos(a)*9*b,o.z+Math.sin(a)*9*b-1.4,3*b,i%4?o.c:0xf0d8ff,1)}for(let i=0;i<9;i++){const u=1-vxFr(o.t*1.6+i/9),a=i*2.4+o.t*5;vxB(o.x-o.dx*u*12+o.px*Math.cos(a)*(9+u*13),o.y-o.dy*u*12+o.py*Math.cos(a)*(9+u*13),o.z+Math.sin(a)*(9+u*13),2.4*(1-u)+.8,i%2?0xc890ff:0x7a40d0,1)}},
 // a ball of plasma throwing off small bolts
 'Mad Scientist'(o){const b=o.k*1.25;vxB(o.x,o.y,o.z-3.6*b,7.2*b,0xf4ffff,1);vxB(o.x-o.dx*3,o.y-o.dy*3,o.z-4.6*b,9.2*b,o.c,1);const r=Math.floor(o.t*22);for(let k=0;k<3;k++){const a=(r*1.7+k*2.1)%TAU;for(let i=1;i<5;i++){const j=((r+k*3+i)%3-1)*2;vxB(o.x-o.dx*i*2+o.px*(Math.cos(a)*i*3.4+j),o.y-o.dy*i*2+o.py*(Math.cos(a)*i*3.4+j),o.z+Math.sin(a)*i*3.4+j,2.2-i*.25,i%2?0xfff0a0:0xb0ecff,1)}}vxLine(o.x-o.dx*9,o.y-o.dy*9,o.z,o.dx,o.dy,5,5,4.4*b,1,0xf0c030,1)},
 // a small planet with a tilted ring and two stones
 'Gravity Weaver'(o){const b=o.k;vxB(o.x,o.y,o.z-5*b,10*b,0x5a70d8,0);vxB(o.x,o.y,o.z-1.4*b,10.6*b*.95,0x8aa0f0,0);for(let i=0;i<16;i++){const a=i*TAU/16+o.t*4,R=11.5*b;vxB(o.x+Math.cos(a)*R,o.y+Math.sin(a)*R,o.z+Math.cos(a+.6)*4-1,2.6*b,i%3?0xe08ac0:0xffe0f4,1)}for(const s of[0,Math.PI]){const a=o.t*-3+s;vxB(o.x+Math.cos(a)*17*b,o.y+Math.sin(a)*17*b,o.z+Math.sin(a*2)*5-2,4.4*b,0x7a6a78,0)}for(let i=1;i<5;i++)vxB(o.x-o.dx*(9+i*6),o.y-o.dy*(9+i*6),o.z-1,3.4-i*.6,o.c,1)},
 // two gold clock hands turning on their pin, with sand running off behind
 'Chrono Thief'(o){const b=o.k*1.3;vxB(o.x,o.y,o.z-2.2*b,4.4*b,0xfff4c0,1);for(const [w,l] of[[13,11],[-5,8]]){const a=o.t*w;for(let d=2.6;d<l;d+=2.4)vxB(o.x+(o.dx*Math.cos(a)+o.px*Math.sin(a))*d*b,o.y+(o.dy*Math.cos(a)+o.py*Math.sin(a))*d*b,o.z-1.2,(d>l-3?3.6:2.4)*b,0xffd060,1)}for(let i=0;i<8;i++){const u=vxFr(o.t*2+i/8);vxB(o.x-o.dx*(6+u*26)+o.px*Math.sin(i*2.3)*3,o.y-o.dy*(6+u*26)+o.py*Math.sin(i*2.3)*3,o.z-u*12,2.2*(1-u)+.6,i%3?0xf0c050:0xfff4c0,1)}},
 // five hornets flying close together
 'Swarm Queen'(o){const b=o.k;for(let i=0;i<5;i++){const a=o.t*7+i*2.5,x=o.x-o.dx*(i*5-4)+o.px*Math.sin(a)*7,y=o.y-o.dy*(i*5-4)+o.py*Math.sin(a)*7,z=o.z+Math.cos(a*1.3)*6,w=Math.sin(o.t*70+i)*2.4;vxB(x,y,z-2,4.6*b,0xf0c82a,0);vxB(x-o.dx*3.4,y-o.dy*3.4,z-1.6,3.6*b,0x2a2418,0);vxB(x-o.dx*6,y-o.dy*6,z-1.2,2.6*b,0xf0c82a,0);for(const s of[-1,1])vxB(x-o.dx*1.4+o.px*s*3.6,y-o.dy*1.4+o.py*s*3.6,z+2+w*s*.4,2.4,0xe8f4ff,1)}},
 // a long shard of ice with snow falling off it
 'Ice Archmage'(o){const b=o.k;for(let i=0;i<8;i++){const s=[2,4,5.6,6.4,6,4.8,3.4,2][i]*b;vxB(o.x+o.dx*(12-i*4.2)*b,o.y+o.dy*(12-i*4.2)*b,o.z-s/2,s,i<2?0xffffff:i%2?0x8ad8ff:0xc0f0ff,1)}for(const s of[-1,1])vxLine(o.x-o.dx*6+o.px*s*4.4,o.y-o.dy*6+o.py*s*4.4,o.z-1,o.dx,o.dy,3,3.4,3,1.6,0x9ae0ff,1);for(let i=0;i<7;i++){const u=vxFr(o.t*1.8+i/7);vxB(o.x-o.dx*(14+u*24)+o.px*Math.sin(i*2.4+o.t*3)*7,o.y-o.dy*(14+u*24)+o.py*Math.sin(i*2.4+o.t*3)*7,o.z-u*14,2.2*(1-u)+.6,0xf0faff,1)}},
 /* The villains who strike: their spell (Q), and any bow, gun or book they pick up */
 // a crescent of blood that turns on its back, with drops falling off it
 'Blood Reaper'(o){const b=o.k;for(let i=-5;i<=5;i++){const a=i*.24,R=13*b,s=(6-Math.abs(i)*.75)*b;vxB(o.x+o.dx*(Math.cos(a)*R-8)+o.px*Math.sin(a)*R*1.25,o.y+o.dy*(Math.cos(a)*R-8)+o.py*Math.sin(a)*R*1.25,o.z+Math.sin(o.t*9+i*.3)*2-s/2,s,Math.abs(i)<2?0xffd0d0:i%2?0xe02038:0xa01024,1)}for(let i=0;i<8;i++){const u=vxFr(o.t*2+i/8);vxB(o.x-o.dx*(6+u*30)+o.px*Math.sin(i*2.3)*10,o.y-o.dy*(6+u*30)+o.py*Math.sin(i*2.3)*10,o.z-u*u*24,3.4*(1-u)+.7,i%2?0xd01c30:0x7a0c1c,0)}},
 // a bat with red eyes and beating wings, shadow streaming off it
 'Shadow Monarch'(o){const b=o.k*1.1,f=Math.sin(o.t*26);vxB(o.x,o.y,o.z-3.6*b,7.2*b,0x2a1838,0);for(const s of[-1,1]){vxB(o.x+o.dx*3.8*b+o.px*s*1.8*b,o.y+o.dy*3.8*b+o.py*s*1.8*b,o.z+.4*b,2*b,0xff3048,1);vxB(o.x+o.px*s*2.2*b,o.y+o.py*s*2.2*b,o.z+3.4*b,2.4*b,0x2a1838,0);for(let i=1;i<6;i++){const z=f*i*1.9-(i>3?(i-3)*2:0);vxB(o.x-o.dx*(i*.9)+o.px*s*(2+i*3.5)*b,o.y-o.dy*(i*.9)+o.py*s*(2+i*3.5)*b,o.z+z-1,(5-i*.5)*b,i%2?0x5a2a86:0x381c54,i%2)}}for(let i=0;i<8;i++){const u=vxFr(o.t*2.4+i/8);vxB(o.x-o.dx*(6+u*30)+o.px*Math.sin(i*2.1+o.t*3)*6,o.y-o.dy*(6+u*30)+o.py*Math.sin(i*2.1+o.t*3)*6,o.z-3+u*8,5*(1-u)+.8,i%3?0x24103a:0x9a4ae8,i%3?0:1)}},
 // a syringe flying needle first, its green dose sloshing, with fumes behind
 'Plague Doctor'(o){const b=o.k;vxLine(o.x+o.dx*13*b,o.y+o.dy*13*b,o.z,o.dx,o.dy,4,2.2*b,1.4*b,1.8*b,0xe8eef4,0);vxLine(o.x+o.dx*4*b,o.y+o.dy*4*b,o.z,o.dx,o.dy,4,3.6*b,5.4*b,5.4*b,k=>k>.8?0xe0e6ec:0x5af080,1);for(const s of[-1,1])vxB(o.x-o.dx*9.4*b+o.px*s*3.4*b,o.y-o.dy*9.4*b+o.py*s*3.4*b,o.z-1.4,2.8*b,0xc8ccd4,0);vxB(o.x-o.dx*13*b,o.y-o.dy*13*b,o.z-1.6*b,3.2*b,0x8a8f9a,0);for(let i=0;i<8;i++){const u=vxFr(o.t*1.8+i/8),a=i*2.4;vxB(o.x-o.dx*(14+u*26)+o.px*Math.cos(a)*(3+u*7),o.y-o.dy*(14+u*26)+o.py*Math.cos(a)*(3+u*7),o.z-2+u*13,(2+u*3.6)*(1-u*.6),i%2?0x9ae070:0x4a7a3a,i%2)}},
 // a burning horned skull
 'Demon Knight'(o){const b=o.k,q=1+.14*Math.sin(o.t*29);vxB(o.x,o.y,o.z-4.6*b,9.4*b,0x2a1a1c,0);for(const s of[-1,1]){vxB(o.x+o.dx*4.4*b+o.px*s*2.4*b,o.y+o.dy*4.4*b+o.py*s*2.4*b,o.z-.4*b,2.8*b,0xffd060,1);for(let i=0;i<3;i++)vxB(o.x-o.dx*i*1.4+o.px*s*(4.6+i*1.5)*b,o.y-o.dy*i*1.4+o.py*s*(4.6+i*1.5)*b,o.z+(3+i*2.6)*b,(3.4-i*.8)*b,0xe0d0b0,0)}if(vxFl()){vxTail(Object.assign({},o,{x:o.x-o.dx*6*b,y:o.y-o.dy*6*b,z:o.z+3*b}),reduced?1:4,24,'inferno');return}for(let i=0;i<13;i++){const u=vxFr(o.t*3+i/13),w=Math.sin(i*2.3)*7*u;vxB(o.x-o.dx*(3+u*36)*b+o.px*w,o.y-o.dy*(3+u*36)*b+o.py*w,o.z-4+u*13,(7.6*q*(1-u)+.9)*b,u<.3?0xffe080:u<.65?0xff7a20:0xb02a14,1)}},
 // a rocket with fins, a hot nozzle and smoke
 'Mecha Tyrant'(o){const b=o.k;vxB(o.x+o.dx*9*b,o.y+o.dy*9*b,o.z-2*b,4*b,0xd83020,0);vxLine(o.x+o.dx*5*b,o.y+o.dy*5*b,o.z,o.dx,o.dy,4,4*b,6*b,6*b,k=>k>.3&&k<.5?0xe8b040:0x8a929c,0);if(vxFl())vxFlame(o.x-o.dx*13*b,o.y-o.dy*13*b,o.z-7*b,17*b,'inferno','sway',-o.t*.1,{lx:-o.dx*1.9,ly:-o.dy*1.9});for(const s of[-1,1])vxB(o.x-o.dx*8*b+o.px*s*4.6*b,o.y-o.dy*8*b+o.py*s*4.6*b,o.z-1.8*b,3.6*b,0xb02a20,0);vxB(o.x-o.dx*8*b,o.y-o.dy*8*b,o.z+3.4*b,3.4*b,0xb02a20,0);for(let i=0;i<10;i++){const u=vxFr(o.t*3.4+i/10);vxB(o.x-o.dx*(11+u*34)*b+o.px*Math.sin(i*2.3)*4*u,o.y-o.dy*(11+u*34)*b+o.py*Math.sin(i*2.3)*4*u,o.z-2+u*6,u<.45?6*(1-u)*b:(3+u*4)*(1.3-u)*b,u<.2?0xfff0b0:u<.45?0xff8a30:0x6a6664,u<.45?1:0)}},
 // a fish of water and light, its tail beating
 'Deep Siren'(o){const b=o.k;vxB(o.x+o.dx*5*b,o.y+o.dy*5*b,o.z-2.6*b,5.4*b,0xd8fff4,1);for(let i=0;i<7;i++){const w=Math.sin(o.t*15-i*.8)*i*.95,s=[7.4,8,7,5.6,4.2,3,2.4][i]*b;vxB(o.x-o.dx*i*4*b+o.px*w,o.y-o.dy*i*4*b+o.py*w,o.z-s/2,s,i%2?0x3ac0a8:o.c,1)}const tw=Math.sin(o.t*15-5.6)*6.6;for(const s of[-1,1])for(let i=0;i<2;i++)vxB(o.x-o.dx*(28+i*3)*b+o.px*(tw+s*(2+i*2.6)),o.y-o.dy*(28+i*3)*b+o.py*(tw+s*(2+i*2.6)),o.z-1+s*(1+i*1.6),3.2*b,0xa8fff0,1);for(let i=0;i<6;i++){const u=vxFr(o.t*1.7+i/6);vxB(o.x-o.dx*(16+u*26)+o.px*Math.sin(i*2.4+o.t*4)*8,o.y-o.dy*(16+u*26)+o.py*Math.sin(i*2.4+o.t*4)*8,o.z+u*14,2.6*(1-u*.5),0xc8f4ff,1)}},
 // a lump of burning rock wrapped in ash
 'Ash Shaman'(o){const b=o.k,r=o.t*7;vxB(o.x,o.y,o.z-5*b,10*b,0x2c2422,0);for(let i=0;i<6;i++){const a=r+i*TAU/6;vxB(o.x+Math.cos(a)*5.4*b,o.y+Math.sin(a)*5.4*b,o.z+Math.sin(a*2+i)*3.4*b-1.4,3.2*b,i%2?0xff7a20:0xffc050,1)}if(vxFl()){vxTail(Object.assign({},o,{z:o.z+3*b}),reduced?1:3,25,'inferno');for(let i=0;i<5;i++){const u=vxFr(o.t*2+i/5);vxB(o.x-o.dx*(8+u*38)*b,o.y-o.dy*(8+u*38)*b,o.z+u*14,(4.6-u*2.6)*b,i%2?0x6a625c:0x433c38,0)}return}for(let i=0;i<12;i++){const u=vxFr(o.t*2+i/12),a=i*2.4+o.t*2;vxB(o.x-o.dx*(5+u*38)*b+o.px*Math.cos(a)*(2+u*8),o.y-o.dy*(5+u*38)*b+o.py*Math.cos(a)*(2+u*8),o.z-2+u*12,(6-u*3.4)*b*(1-u*.4),i%3===0?0xff8a30:i%2?0x6a625c:0x433c38,i%3===0?1:0)}},
 // a hot hammer head spinning on its haft, throwing sparks
 'Soul Forger'(o){const b=o.k,a=o.t*13,c=Math.cos(a),n=Math.sin(a),at=(d,q,s,col,g)=>vxB(o.x+o.dx*c*d*b+o.px*q*b,o.y+o.dy*c*d*b+o.py*q*b,o.z+n*d*b-s*b/2,s*b,col,g);for(let i=0;i<4;i++)at(-8+i*3,0,2.6,0x6a4a30,0);for(const q of[-5,0,5])at(6.4,q,7,0x3c3e48,0);for(const q of[-8.4,8.4])at(6.4,q,4.8,0xff9a2a,1);at(10,0,3,0xffd478,1);if(vxFl())vxFlame(o.x+o.dx*c*7*b,o.y+o.dy*c*7*b,o.z+n*7*b-3*b,20*b,'inferno','sway',-o.t*.1);for(let i=0;i<9;i++){const u=vxFr(o.t*3+i/9),w=i*2.4;vxB(o.x-o.dx*u*30+Math.cos(w)*(5+u*12),o.y-o.dy*u*30+Math.sin(w)*(5+u*12),o.z+4-u*u*20,2.6*(1-u)+.6,i%2?0xffe080:0xff8a2a,1)}},
 // shards of mirror tumbling round a jester's bell
 'Mirror Jester'(o){const b=o.k;vxB(o.x,o.y,o.z-3*b,6*b,0xf0c840,0);vxB(o.x,o.y,o.z-4.4*b,3*b,0x5a3a10,0);for(let i=0;i<6;i++){const a=o.t*8+i*TAU/6,R=11*b,w=(Math.floor(o.t*12)+i)%3;for(let j=0;j<3;j++)vxB(o.x+Math.cos(a)*(R+j*1.6),o.y+Math.sin(a)*(R+j*1.6),o.z-4*b+j*3.2*b+Math.sin(a*2)*2,(3.8-j*.9)*b,w?i%2?0xbfe8ff:0xf4fcff:o.c===0xf6f2ff?0x0c0911:0xe058a0,w||o.c!==0xf6f2ff?1:0)}for(let i=1;i<7;i++)vxB(o.x-o.dx*(8+i*5.4)+o.px*Math.sin(o.t*11+i)*7,o.y-o.dy*(8+i*5.4)+o.py*Math.sin(o.t*11+i)*7,o.z+Math.cos(i*2+o.t*7)*5,3-i*.35,i%2?o.c:0xffffff,1)},
 // a cross of light inside two turning rings of data
 'Cyber Priest'(o){const b=o.k;for(let j=-2;j<=2;j++)vxB(o.x,o.y,o.z+j*3.6*b-2,3.8*b,j?0x8afff0:0xffffff,1);for(const s of[-1.9,-1,1,1.9])vxB(o.x+o.px*s*3.6*b,o.y+o.py*s*3.6*b,o.z+3*b-2,3.6*b,0x8afff0,1);for(let i=0;i<14;i++){const a=i*TAU/14+o.t*5;if(i%7===0)continue;vxB(o.x+o.px*Math.cos(a)*14*b,o.y+o.py*Math.cos(a)*14*b,o.z+Math.sin(a)*14*b-1,2.2*b,0x3ad0c0,1)}for(let i=0;i<12;i++){const a=i*TAU/12-o.t*6;vxB(o.x+Math.cos(a)*11*b,o.y+Math.sin(a)*11*b,o.z-1,i%3?1.8:3,i%3?0x3ad0c0:0xf0ffff,1)}for(let i=1;i<6;i++)vxB(o.x-o.dx*(9+i*6)+o.px*((i*7)%3-1)*4,o.y-o.dy*(9+i*6)+o.py*((i*7)%3-1)*4,o.z-1+((i*5)%3-1)*3,3-i*.35,0x5af0e0,1)},
 // a straight red laser bolt
 Cyborg(o){vxLine(o.x+o.dx*6,o.y+o.dy*6,o.z,o.dx,o.dy,11,3.4*o.k,3.4*o.k,3*o.k,k=>k<.5?0xffffff:o.c,1);for(const s of[-1,1])vxLine(o.x+o.px*s*4*o.k,o.y+o.py*s*4*o.k,o.z,o.dx,o.dy,7,4.4,1.8,1,o.c,1)}};
/* Beams: two strands of the hero's colour wind along the light, with their own small sign running down it */
const VX_BEAM={Chronomancer:'ring',Voidwalker:'ring','Gravity Mage':'ring',Exorcist:'cross',Guardian:'cross',Druid:'leaf',Ranger:'leaf',Pyromancer:'flame',Firefighter:'flame',Phantom:'flame',Illusionist:'card',Inventor:'zig',Cyborg:'zig',
  Necromancer:'skull','Blood Reaper':'drop','Toxin Alchemist':'drop','Soul Stealer':'skull','Shadow Monarch':'bat',Puppeteer:'card','Void Empress':'ring','Plague Doctor':'drop','Mad Scientist':'zig','Demon Knight':'flame',
  'Gravity Weaver':'stone','Mecha Tyrant':'zig','Chrono Thief':'ring','Swarm Queen':'bee','Ice Archmage':'ice','Deep Siren':'drop','Ash Shaman':'flame','Soul Forger':'stone','Mirror Jester':'ice','Cyber Priest':'cross'};
function vxBeamFx(p){const b=p.beam;if(!b||reduced)return;const ca=Math.cos(b.a),sa=Math.sin(b.a),px=-sa,py=ca,x0=p.x+ca*18,y0=p.y+sa*18,L=b.len*(b.ext||0),c=HEX(b.col||spellCol(p.char,'orb')),t=G.t,m=p.char==='Sage'?'':VX_BEAM[p.char]||'';
  for(let d=6;d<L;d+=11){const q=d*.07-t*16;for(const s of[0,Math.PI]){const w=Math.sin(q+s)*11;vxB(x0+ca*d+px*w,y0+sa*d+py*w,VX_HAND-1.5+Math.cos(q+s)*9,3.4,s?0xffffff:c,1)}}
  if(m)for(let d=(t*260)%64;d<L;d+=64){const x=x0+ca*d,y=y0+sa*d,z=VX_HAND;
    if(m==='ring')for(let i=0;i<12;i++){const a=i*TAU/12;vxB(x+px*Math.cos(a)*17,y+py*Math.cos(a)*17,z+Math.sin(a)*17,3,c,1)}
    else if(m==='cross'){for(let j=-2;j<=2;j++)vxB(x,y,z+j*4,4,0xfff6d0,1);for(const s of[-1,1])vxB(x+px*s*4,y+py*s*4,z+4,4,0xfff6d0,1)}
    else if(m==='leaf')for(let i=0;i<4;i++){const a=t*7+i*TAU/4;vxB(x+px*Math.cos(a)*15,y+py*Math.cos(a)*15,z+Math.sin(a)*13,4,i%2?c:0x4f9a3c,0)}
    else if(m==='flame'&&vxReal()){if(d<65)vxId('b',p);vxFlame(x-px*3,y-py*3,z-8,30,p.char==='Phantom'?'spirit':p.char==='Pyromancer'&&p.bzk?'ember':'inferno','dance',0,{lx:-ca*.5,ly:-sa*.5})}
    else if(m==='flame')for(let i=0;i<5;i++){const u=vxFr(t*3+i/5);vxB(x+px*Math.sin(i*2)*9,y+py*Math.sin(i*2)*9,z+u*20,5*(1-u)+1,u<.5?0xffffff:c,1)}
    else if(m==='card')for(let j=0;j<3;j++)vxB(x+px*14,y+py*14,z-4+j*3.8,4,j===1?0xc81f3a:0xfaf4e6,0);
    else if(m==='skull'){vxB(x,y,z+10,9,0xe8e2ca,0);vxB(x+ca*2,y+sa*2,z+7,5,0xcfc8ac,0);for(const s of[-1,1])vxB(x+ca*4.4+px*s*2.3,y+sa*4.4+py*s*2.3,z+13.4,2.6,c,1)}
    else if(m==='drop')for(let i=0;i<6;i++){const a=i*TAU/6+t*5,u=vxFr(t*2+i/6);vxB(x+px*Math.cos(a)*(11+u*5),y+py*Math.cos(a)*(11+u*5),z+Math.sin(a)*11-u*u*14,5*(1-u)+1.2,i%3?c:0xffffff,1)}
    else if(m==='bat'){const f=Math.sin(t*26+d)*3;vxB(x,y,z+13,5,0x2a1838,0);for(const s of[-1,1])for(let i=1;i<4;i++)vxB(x+px*s*i*4,y+py*s*i*4,z+14+f*i*.7,4.4-i*.6,i%2?0x5a2a86:0x381c54,0)}
    else if(m==='stone')for(let i=0;i<4;i++){const a=t*4+i*TAU/4;vxB(x+px*Math.cos(a)*17,y+py*Math.cos(a)*17,z+Math.sin(a)*15-3,6-i%2*2,i%2?0x55504a:0x7a6a78,0)}
    else if(m==='bee')for(let i=0;i<3;i++){const a=t*8+i*2.1,bx=x+px*Math.cos(a)*15-ca*i*6,by=y+py*Math.cos(a)*15-sa*i*6,bz=z+Math.sin(a)*13;vxB(bx,by,bz-2,4.6,0xf0c82a,0);vxB(bx-ca*3.6,by-sa*3.6,bz-1.6,3.4,0x2a2418,0);vxB(bx,by,bz+3,2.4,0xe8f4ff,1)}
    else if(m==='ice')for(let i=0;i<5;i++){const a=t*5+i*TAU/5;for(let j=0;j<3;j++)vxB(x+px*Math.cos(a)*(11+j*3.4),y+py*Math.cos(a)*(11+j*3.4),z+Math.sin(a)*(11+j*3.4)-1.6,3.8-j,j?c:0xffffff,1)}
    else if(m==='zig')for(let i=0;i<6;i++)vxB(x-ca*i*4+px*(i%2?9:-9),y-sa*i*4+py*(i%2?9:-9),z,3.2,c,1)}}
/* A third-person shot (s.zd, povShot in game.js) on its curve: it leaves the hand at the right of the body, points the way it flies, up
   and then down, and draws its path behind it. It grows a little with the distance, so a far one can still be followed. */
/* the owner's weapons (three/weapons.js): where the muzzle of the one in somebody's hand is (on a blade its tip, or the middle of an orb), and whether it has a flash of its own */
/* as high as it is over the ground, like everything drawn in blocks: on a hill the glow in a hand hung in the air as far above it as the hill is high (2027-01-02) */
const vxTip=(p,n)=>{const t=p&&FX3.layer&&FX3.layer.tip&&vxOn()?FX3.layer.tip('p'+(p.id||1),n):null,g=t&&FX3.mod&&FX3.mod.GROUND;return g?{x:t.x,y:t.y,z:t.z-(g.wet(p.x,p.y)?g.water:g.stand(p.x,p.y))}:t};
const vxOwnFlash=p=>{const b=p&&FX3.layer&&FX3.layer.body&&FX3.layer.body('p'+(p.id||1));return !!(b&&b.arms&&b.arms.u.some(u=>u.W.flash>0&&u.G.visible))};
/* the same place in the measures of vxB, which draws a body's effects as large as the body */
const vxLocal=q=>{if(!q)return null;let{x,y,z}=q;if(VXU)z-=VXU;if(VXS!==1){if(VXO){x=VXO.x+(x-VXO.x)/VXS;y=VXO.y+(y-VXO.y)/VXS;if(VXO.lz>0&&VXO.pov)z-=VXO.lz}z/=VXS}return{x,y,z}};
/* a shot that has just left starts at that muzzle and is on its own path a seventh of a second later. A bow shot at a click is still on its way up in the first frames, so the start goes up with it. Drawing only: what it hits is as before */
const VX_LEFT=new WeakMap();
function vxFrom(s,x,y,z){if(s.from!=='p'||reduced)return null;let m=VX_LEFT.get(s);const o=ownerOf(s);if(!m){const q=(s.trav||0)<130?vxTip(o):null,/* the smooth bodies hold a charge over the head: the shot starts in front of the chest all the same */top=q&&smHero(o)?z+(o.fz||0)+(o.lz||0)+SM_SHOT_Z:1e9,d=q&&Math.hypot(q.x-x,q.y-y)<70?[q.x-x,q.y-y,Math.min(q.z,top)-z]:null;m={t:G.t,d,at:d&&[q.x-o.x,q.y-o.y,q.z]};VX_LEFT.set(s,m)}
  else if(m.d&&G.t-m.t<.05&&!smHero(o)){const q=vxTip(o);if(q){const n=[q.x-o.x,q.y-o.y,q.z];m.d=m.d.map((d,i)=>d+n[i]-m.at[i]);m.at=n}}
  const u=m.d?(G.t-m.t)/.14:1;if(u>=1)return null;const k=(1-u)*(1-u);return m.d.map(d=>d*k)}
const VX_GUNHAND=s=>s==='arrow'?3:10;// how far to the right of the middle the weapon is held
function vxArc(s){const a=Math.atan2(s.vy,s.vx),dx=Math.cos(a),dy=Math.sin(a),tr=s.trav||0,hd=Math.max(0,1-tr/190),off=(s.from==='p'?VX_GUNHAND(s.fx):0)*hd*hd,x0=s.x-dy*off,y0=s.y+VX_CHEST+dx*off,/* it leaves the weapon in the right hand and comes in to the line of aim */at=d=>povZ({trav:d,zd:s.zd,z0:s.z0,zt:s.zt,arc:s.arc}),z0=Math.max(1.2,at(tr)),mz=vxFrom(s,x0,y0,z0)||[0,0,0],x=x0+mz[0],y=y0+mz[1],z=z0+mz[2],
    tan=(at(tr+6)-at(tr-6))/12,far=1+Math.min(1.1,tr/1000),col=HEX(s.col),held=!!s.big||s.tier>2,thin=s.fx==='arrow'||s.fx==='bullet'||s.fx==='tracer'||s.fx==='pellet';
  ctx.fillStyle='rgba(10,14,20,.2)';ctx.beginPath();ctx.ellipse(x,y,3.4*far,1.8*far,0,0,TAU);ctx.fill();
  if(!reduced){const n=Math.round((thin?6:held?20:9)*(VX_SPD.light?.6:1)),st=thin?10:held?13:9,hw=held&&!thin;for(let i=1;i<=n;i++){const d=tr-i*st;if(d<0)break;const u=i/n,w=(thin?(held?1.3:.9):hw?2.6:2)*(1-u)*far+.25,sw=hw?Math.sin(G.t*26+i*.8)*2.2*u*3:0;vxRaw(x-dx*i*st+dy*sw,y-dy*i*st-dx*sw,at(d)+(hw?Math.cos(G.t*26+i*.8)*2.2*u*3:0),w,thin?0xe4e0d4:i%3?col:0xffffff,thin?0:1)}}
  const was=VXZ;VXZ={x,y,z,dx,dy,tan,k:(s.tl>1?1.2:.6)*far*(held?1.15:1)};/* tl: the other views, where bodies are twice as large */try{vxShot(Object.assign({},s,{x,y:y-VX_CHEST,zd:0,hopT:0,lob:0}))}finally{VXZ=was}}
/* Bullets, pellets and arrows are things, not light (owner request 2026-12-16: "for pistol please make bullets, not aura like attack, same
   with shotgun, arrow, multiple arrows"): they skip the heroes' own glowing looks and are drawn as a slug, shot or arrow with a thin pale
   streak of air behind. A staff's current is its own kind too. */
const VX_PHYS=new Set(['bullet','tracer','pellet','arrow']);
/* the held attacks of Falcon EX and the Mecha Tyrant look like what they are, not like their ordinary shots. o as for VX_SHOT; mir 2: a fist on its way back */
const VX_HELD={
 fist(o){const s=o.mir===2?-1:1,dx=o.dx*s,dy=o.dy*s,at=(f,w,h,b,c,g)=>vxB(o.x+dx*f+o.px*w,o.y+dy*f+o.py*w,o.z+h-b/2,b,c,g||0),k=o.mir===2?.5:1;for(const w of[-4,4])for(const h of[-4,4])at(0,w,h,8,h>0?0xa8b0c0:0x767e8e);for(const w of[-6,-2,2,6])at(7,w,1,4.6,0xc8d0de);for(const w of[-5,0,5])at(7.4,w,-4,4,0x4a505c);at(-8,0,0,9,0x5a606e);at(-12,0,0,7,0xff8a3a,1);at(1,0,8,4,0xff4a2a,1);if(vxReal()){vxFlame(o.x-dx*12,o.y-dy*12,o.z-7,24*(.5+.5*k),'inferno','sway',0,{lx:-dx*1.9,ly:-dy*1.9,w:1.3});return}if(reduced)return;for(let i=0;i<9;i++){const u=vxFr(o.t*4+i/9),w=i*2.4;vxB(o.x-dx*(14+u*30*k)+o.px*Math.sin(w)*4*(1-u),o.y-dy*(14+u*30*k)+o.py*Math.sin(w)*4*(1-u),o.z-2+Math.cos(w)*4*(1-u),(6*(1-u)+1)*(.5+.5*k),u<.3?0xfff0c0:u<.65?0xffa030:0xe03a10,1)}}};
function vxShot(s){if(s.mir===1&&s.hs==='Mirror Jester'&&s.fx==='shard'){/* Pixie's splinters leave her hands: not drawn on top of her in the first moment */const o=ownerOf(s);if(smHero(o)&&Math.hypot(s.x-o.x,s.y+24-o.y)<38)return}if(s.zd)return vxArc(s);const up=VXU?0:vxDrop(s);if(up>0)return vxHigh(up,()=>vxShot(s));if(!VXZ&&!VXU){const m=vxFrom(s,s.x,s.y+VX_CHEST,VX_HAND);if(m){const c=Object.assign({},s,{x:s.x+m[0],y:s.y+m[1]});VXU=m[2]||.01;try{vxShot(c)}finally{VXU=0}return}}const held=VX_HELD[s.fx],own=held||s.fx!=='hellfire'&&!VX_PHYS.has(s.fx)&&s.fx!=='current'&&s.hs&&VX_SHOT[s.hs];if(own){const a=Math.atan2(s.vy,s.vx),lift=thrownLift(s)||0,tier=Math.max(0,Math.min(5,s.tier||0)),o={nr:s.nr||0,x:s.x,y:s.y+VX_CHEST,z:VX_HAND+lift*(s.from==='p'?.4:1),dx:Math.cos(a),dy:Math.sin(a),px:-Math.sin(a),py:Math.cos(a),c:HEX(s.col),k:(s.fx==='comet'?1.45:1)*(1+tier*.07),t:G.t+(s.id||0)*.37,mir:s.mir,big:s.big,tier,bl:s.bl};
    if(!VXZ){ctx.fillStyle='rgba(10,14,20,.22)';ctx.beginPath();ctx.ellipse(o.x,o.y,7,3.4,0,0,TAU);ctx.fill()}own(o);if(held)return;
    if(tier){const LV=WEAPON_LV[Math.min(MAX_WEAPON_TIER,s.tier)],ac=vxHex(LV.a),ac2=s.tier>5?vxHex(LV.r[1]):ac,n=2+tier*2,r=13+tier*1.6;for(let i=0;i<n;i++){const q=o.t*(4+tier)+i*TAU/n;vxB(o.x+Math.cos(q)*r,o.y+Math.sin(q)*r,o.z-1,1.8+tier*.2,ac,1)}}return}
  const f=s.fx||'bullet',a=Math.atan2(s.vy,s.vx),dx=Math.cos(a),dy=Math.sin(a),lift=thrownLift(s)||0,x=s.x,y=s.y+VX_CHEST,z=VX_HAND+lift,c=HEX(s.col),big=(s.big?1.6:1)*(s.from==='p'?1.25:1),t=G.t;
  // thrown and lobbed shots keep their shadow on the ground track
  if(lift>0||s.hopT||s.lob){ctx.fillStyle='rgba(10,14,20,.28)';ctx.beginPath();ctx.ellipse(x,y,7+lift*.04,3,0,0,TAU);ctx.fill()}
  if(f==='hellfire'){vxB(x,y,z-3,6,0xfff0c0,1);vxLine(x-dx*5,y-dy*5,z,dx,dy,8,4.6,5.6,1.4,k=>k<.3?0xffa030:k<.7?0xe84010:0x8a1008,1);if(vxFl())vxFlame(x-dx*8,y-dy*8,z-6,16,'inferno','sway',-(s.id||0)*.13,{lx:-dx*1.7,ly:-dy*1.7});else if(!reduced)for(let i=0;i<3;i++){const u=vxFr(t*6+i/3+(s.id||0)*.13);vxB(x-dx*(10+u*26),y-dy*(10+u*26),z+u*8,1.8*(1-u)+.4,0xff7a20,1)}}
  else if(f==='bullet'||f==='tracer'){const b=Math.min(1.6,big);vxB(x+dx*1.6*b,y+dy*1.6*b,z-.9*b,1.8*b,0x9a8a6a,0);vxLine(x,y,z,dx,dy,2,1.8*b,2.6*b,2.6*b,0xc8a050,0);if(!reduced)vxLine(x-dx*5*b,y-dy*5*b,z,dx,dy,f==='tracer'?6:4,3.2*b,1.1*b,.4,0xe6e2d6,0)}
  else if(f==='pellet'){vxB(x,y,z-1.1*big,2.2*big,0x8e9096,0);if(!reduced)vxLine(x-dx*3,y-dy*3,z,dx,dy,2,2.6,.9,.4,0xe0ddd2,0)}
  else if(f==='arrow'){const b=Math.min(1.5,big);vxB(x+dx*1.5,y+dy*1.5,z-1.3*b,2.6*b,0xb8bcc4,0);vxLine(x-dx*2,y-dy*2,z,dx,dy,8,2.6*b,1.4*b,1.4*b,0x8a6a40,0);for(const q of[-1,1])vxB(x-dx*19*b-dy*q*1.6,y-dy*19*b+dx*q*1.6,z-1,2*b,s.from==='p'&&s.col?c:0xeeeae0,0)}
  else if(f==='current'){// a staff's magic current: a crackling line of light in the caster's colour, brightest at its head
    const k=Math.floor(t*30);vxB(x,y,z-2.6*big,5.2*big,0xffffff,1);for(let i=1;i<10;i++){const w=((i+k)%2?1:-1)*(1.4+i*.35)*big;vxB(x-dx*i*4*big-dy*w,y-dy*i*4*big+dx*w,z+Math.sin(i*2.3+k)*1.6-1.4*big,(3.4-i*.25)*big,i%3?c:0xffffff,1)}
    if(!reduced)for(let i=0;i<2;i++){const q=vxFr(t*9+i*.5);vxB(x-dx*q*30+Math.sin(t*40+i)*5,y-dy*q*30+Math.cos(t*40+i)*5,z+Math.sin(t*33+i)*5,1.4,c,1)}}
  else if(f==='wind'){for(let i=-2;i<=2;i++){const k=i*.42,r=9*big;vxB(x+Math.cos(a+k)*r-dx*6,y+Math.sin(a+k)*r-dy*6,z-2,3*big,i?c:c===0xffdf6b?0xfff8dc:0xffffff,1)}vxLine(x-dx*10,y-dy*10,z,dx,dy,4,5,2,1,c,1)}
  else if(f==='card'){vxB(x,y,z-2,4,(Math.floor(t*12)%2)?0xeeeae0:0xa01818,0);vxB(x-dx*6,y-dy*6,z-1,2,c,1)}
  else if(f==='flask'){// the potion's own flask with the alchemist's drink in it, tumbling (three/potions.js), and a drop behind it
    const q=VXZ,k=q?q.k:1;W3.heroes.push(vxPropEntry(q||s,'thrown',{key:'prop:thrown'+c,cols:{drink:c},x:q?q.x:x,y:q?q.y:y,z:q?q.z:z+(VXU||0),size:.62*k*(s.lob?1.25:1),face:a,turn:reduced?.6:t*11+(s.id||0),blob:.1}));vxB(x-dx*9,y-dy*9,z-1,2,c,1)}
  else if(f==='shard'){vxLine(x,y,z,dx,dy,4,3.5,4,1.6,c,1)}
  else if(f==='flash'){vxB(x,y,z-4,8*big,0xffffff,1);vxB(x,y,z-5,10*big,c,1)}
  else{// orb, arcane, comet, plasma, ember, skull: a glowing core, little blocks circling it and a fading trail
    const R=(f==='comet'?8:6)*big;vxB(x,y,z-R/2,R,f==='skull'?0xe4dcc4:c,1);
    for(let i=0;i<3;i++){const q=t*7+i*TAU/3;vxB(x+Math.cos(q)*R*.95,y+Math.sin(q)*R*.95,z-1+Math.sin(q*1.3)*2,2,0xffffff,1)}
    if(f==='ember'&&vxFl()){vxFlame(x,y,z-R*.6,20*big,fireKind(s),'dance',-(s.id||0)*.17,{lx:-dx*1.6,ly:-dy*1.6});return}
    vxLine(x-dx*R,y-dy*R,z,dx,dy,f==='comet'?6:3,R*.7,R*.6,R*.2,c,1)}
  if(VX_PHYS.has(f))return;
  if(s.piercing)vxLine(x-dx*8,y-dy*8,z,dx,dy,reduced?3:7,4,1.6,.8,0x87ebff,1);
  if(s.vpush||s.kb){const r=8*big;for(let i=0;i<4;i++){const q=t*9+i*TAU/4;vxB(x+Math.cos(q)*r,y+Math.sin(q)*r,z-1,1.8,0xeef6ff,1)}}
  const tier=s.from==='p'?Math.max(0,Math.min(5,s.tier||0)):0;
  if(tier){const LV=WEAPON_LV[Math.min(MAX_WEAPON_TIER,s.tier)],ac=vxHex(LV.a),ac2=s.tier>5?vxHex(LV.r[1]):ac,n=2+tier*2,r=7+tier*1.6;for(let i=0;i<n;i++){const q=t*(4+tier)+i*TAU/n;vxB(x+Math.cos(q)*r,y+Math.sin(q)*r,z-1+Math.sin(q*2)*1.5,1.6+tier*.2+(s.tier>5?.4:0),i%2?ac:ac2,1)}}}
/* Muzzle flash, spell ring and Rapid fire for a voxel hero, and its melee swing as a fan of blocks at chest height */
const VX_SWING={axe:0xff7832,cleaver:0xf04646,bat:0xffdc82,knife:0xc8f0ff,sword:0xbe6eff,scythe:0x6effaa,hammer:0xffaa46,trident:0x6ee6ff,spear:0xfff0be,fists:0xffffff,shield:0xffde78};
/* third person, a gun going off: a star of flame, smoke that drifts up, and an empty shell that flies out to the side. It starts when the
   shot leaves (p.atkL), which for the second and third shot is part-way through the move. A bow only stirs the air */
const VX_MUZZLE={bow:0,blaster:0x7affc0,wind:0xc8f0ff,camera:0xffffff,pistol:0xffbe50,shotgun:0xffa030,tommy:0xffc860};
function vxMuzzle(p,q,c,sn,hx,hy){const L=p.cs?p.atkL||0:0,u=(q-L)/(1-L);if(u<0||u>=1)return;const tip=vxLocal(vxTip(p)),VX_HAND=tip?tip.z:VX_HAND0,w=p.weapon,col=tip&&vxOwnFlash(p)?0:VX_MUZZLE[w]??0xffbe50,big=p.cs===2?1.5:1,mx=tip?tip.x:hx+c*12,my=tip?tip.y:hy+sn*12,gun=w==='pistol'||w==='shotgun'||w==='tommy',t=u*(1-L)*(p.atkDur||.3);
  if(col&&u<.32){const k=1-u/.32,R=15*k*big;vxB(mx+c*3,my+sn*3,VX_HAND-3*k,7*k*big+1,0xfffad2,1);for(const o of [-.55,0,.55])for(const d of [.6,1])vxB(mx+Math.cos(p.face+o)*R*d*(o?1:1.5),my+Math.sin(p.face+o)*R*d*(o?1:1.5),VX_HAND-1,(3.4-1.4*d)*k*big+.5,col,1);for(const z of [-1,1])vxB(mx+c*2,my+sn*2,VX_HAND+z*R*.6,2.4*k*big+.4,col,1)}
  if(gun)for(let i=0;i<5;i++){const v=u*1.25-i*.07;if(v<=0||v>=1)continue;vxB(mx+c*(6+i*4+v*12)-sn*Math.sin(i*2.1)*v*7,my+sn*(6+i*4+v*12)+c*Math.sin(i*2.1)*v*7,VX_HAND+v*13+i,(2+4.5*v)*(1-v)*big+.3,i%2?0xa8a49c:0xc8c4bc)}
  if(gun&&t<.5){const z=VX_HAND+95*t-420*t*t;if(z>1)vxB(hx-sn*(5+80*t)-c*20*t,hy+c*(5+80*t)-sn*20*t,z,w==='shotgun'?3.4:2.4,w==='shotgun'?0xc04030:0xe0b040,1)}
  if(w==='bow'&&u<.3)for(const o of [-1,1])vxB(mx+c*u*60-sn*o*4,my+sn*u*60+c*o*4,VX_HAND,2*(1-u/.3)+.3,0xe8f0f8,1)}
/* Third person: the flat sparks, glows and dust of the other views become blocks in the air, thrown out and falling. A flat effect is placed
   where it is seen on the flat picture (about the chest), so its spot on the ground is VX_CHEST further down the map */
const VX_BITS=new WeakMap();let vxBitN=0;
/* fire that comes with a blast: his flames stand where it burned, dying down with it */
const VX_BLZ=new WeakMap();/* the effects are gone through twice for a picture */function vxBlaze(f){if(VX_BLZ.get(f)===W3.flames)return;VX_BLZ.set(f,W3.flames);vxId('z',f.k+vxAt(f));const u=1-clamp(f.t/f.m,0,1),g=Math.min(1,u*5)*(1-u*u);if(f.k==='flamewave')for(let i=0;i<(reduced?4:9);i++){const a=f.a+((i+.5)/9*2-1)*(f.arc||.6),d=f.r*(.3+.62*Math.min(1,u*2.2))*(i%2?.72:1);vxFlame(f.x+Math.cos(a)*d,f.y+Math.sin(a)*d,0,46*g,fireKind(f),'sway',-i*.2,i%2?{rest:1}:{w:1.9})}
  else vxFlames(f.x,f.y,f.r*.8,reduced?5:11,(fpOn()?28/* or it fills the whole picture */:54)*g,fireKind(f))}
function vxBit(f){if(f.k==='spark')return;// vxCombat draws those as blocks already
  const y=f.y+(f.lo?0:VX_CHEST)/* lo: a speck at the feet (feetP) */,q=clamp(f.t/f.m,0,1);if(f.k==='muz'){if(smHides(f))return;/* a weapon with a flash of its own shows that one */if((G.players||[]).some(p=>Math.hypot(p.x+Math.cos(f.a)*30-f.x,p.y-24+Math.sin(f.a)*30-f.y)<16&&vxOwnFlash(p)))return;const X=f.x-Math.cos(f.a)*8-Math.sin(f.a)*VX_GUNHAND(),Y=y-Math.sin(f.a)*8+Math.cos(f.a)*VX_GUNHAND();for(const o of [-.5,0,.5])vxRaw(X+Math.cos(f.a+o)*9*q,Y+Math.sin(f.a+o)*9*q,POVK.hand+vxFloor(f.x,y),(f.big?3.4:2.4)*q+.4,o?0xffbe50:0xfff0c0,1);return}
  let m=VX_BITS.get(f);if(!m){const h=((++vxBitN)*.618)%1;m={t:f.t,v:f.lo?8+h*20:15+h*95,z:f.lo?1:POVK.hand-4+h*9,fl:vxFloor(f.x,y),c:VXC(String(f.c||'').replace(/^rgba?\(|\)$/g,''))};VX_BITS.set(f,m)}if(VX_SPD.light&&m.z>POVK.hand)return;
  const a=m.t-f.t,s=Math.min(3,f.s||2)*.62*(.4+.6*q);vxRaw(f.x,y,m.fl+Math.max(.8,m.z+m.v*a-150*a*a),s,m.c,f.k==='g')}
/* a small ring that marks a hit on somebody stands up in front of them, facing the camera, at the chest */
/* a ring round somebody up on the watchtower: blocks on its floor, no wider than the parapet */
function vxRingHigh(f,z){const q=reduced?.5:1-f.t/f.m,R=Math.min(40,f.r+(f.to-f.r)*q),c=VXC(f.c);for(let i=0;i<26;i++){const a=i*TAU/26;vxRaw(f.x+Math.cos(a)*R,f.y+Math.sin(a)*R,z+2,2.4*(1-q)+.5,c,1)}}
function vxRingUp(f){const q=reduced?.5:1-f.t/f.m,R=(f.r+(f.to-f.r)*q)*.8,rx=-Math.sin(TP.yaw),ry=Math.cos(TP.yaw),c=VXC(f.c),n=f.shape==='diamond'?4:14,fl=vxFloor(f.x,f.y);for(let i=0;i<14;i++){const a=i*TAU/14,k=n===4?1/(Math.abs(Math.cos(a))+Math.abs(Math.sin(a))):1,u=Math.cos(a)*R*k;vxRaw(f.x+rx*u,f.y+21+ry*u,fl+POVK.hand+3+Math.sin(a)*R*k,2.1*(1-q)+.5,c,1)}}
/* the blade of light a smooth body's own swing leaves: thin, pointed at both ends, at the height of the hand, over the ground the swing covers */
function smBlade(p,tip){const q=clamp(1-p.swing/.17,0,1),arc=p.swingArc||1.1,st=(p.swingA||p.face||0)-arc,en=st+2*arc*Math.min(1,q*1.25),a0=st+Math.max(0,q-.35)*2*arc,R=(p.swingR||60)*.86,vb=VX_BLOW[p.char],bw=p.bzk&&isJester(p),col=bw?0x0c0911:vb?vb[1]:0xe6f0ff,z=clamp(tip?tip.z:VX_HAND-4,22,46),n=Math.max(6,Math.round((en-a0)*R/1.3)),fin=p.pov&&p.cs===2?1.35:1;
  for(let i=0;i<=n;i++){const u=i/n,a=a0+(en-a0)*u,w=Math.sin(Math.PI*Math.pow(u,1.6))*fin;if(w<.08)continue;for(const [d,b,k]of[[0,1.7,0xf4f0fa],[-1.7,1.7,col],[-3.3,1.2,col]]){const r=R+d*w*1.5;vxB(p.x+Math.cos(a)*r,p.y+Math.sin(a)*r,z,b*(.35+.65*w),k,bw&&k===col?0:1)}}}
function vxAttackFx(p){if(reduced||p.deadT>0)return;const sm=smHero(p),tipS=sm?vxLocal(vxTip(p)):null,face=p.face||0,c=Math.cos(face),sn=Math.sin(face),hx=p.x+c*22,hy=p.y+sn*22,kind=attackKind(p);
  if(p.atkT>0){const q=1-p.atkT/(p.atkDur||.3);
    if(sm&&kind==='shoot'){/* a fist or a bow has no gun's flash: Falcon EX's gust leaves a small ring of wind at his hand */if(p.char==='Patriot'&&tipS&&q>.3&&q<.75){const k=(q-.3)/.45,r=2+k*7;for(let i=0;i<10;i++){const a=i*TAU/10,w=Math.cos(a)*r;vxB(tipS.x+c*2-sn*w,tipS.y+sn*2+c*w,tipS.z+Math.sin(a)*r,1.5*(1-k)+.4,i%2?p.bzk?0xfff8dc:0xffffff:p.bzk?0xffdf6b:0x9fe8ff,1)}}}
    else if(p.pov&&kind==='shoot')vxMuzzle(p,q,c,sn,hx,hy);
    else if(kind==='shoot'){if(q<.4&&!vxOwnFlash(p)){const k=1-q/.4,mx=hx+c*10,my=hy+sn*10;vxB(mx,my,VX_HAND-3*k,6*k+1,0xfffad2,1);for(const o of [-.5,0,.5])vxB(mx+Math.cos(face+o)*9*k,my+Math.sin(face+o)*9*k,VX_HAND-1,2.6*k+.6,0xffbe50,1)}}
    else if(kind==='spell'){const col=HEX(spellCol(p.char,'orb')),r=7+4*Math.sin(q*Math.PI),tip=vxLocal(vxTip(p)),ox=tip?tip.x:hx,oy=tip?tip.y:hy,oz=tip?tip.z:VX_HAND+1;for(let i=0;i<6;i++){const a=G.t*6+i*TAU/6;vxB(ox+Math.cos(a)*r,oy+Math.sin(a)*r,oz+Math.sin(a)*r*.4,1.8,col,1)}}}
  if(p.swing>0&&sm&&p.weapon===weaponOf(p.char))smBlade(p,tipS);
  else if(p.swing>0&&!beastSpear(p)){const q=1-p.swing/.17,arc=p.swingArc||1.1,st=(p.swingA||face)-arc,en=st+2*arc*q,a0=st+Math.max(0,q-.45)*2*arc,R=(p.swingR||60)*.9,vb=p.weapon===weaponOf(p.char)&&VX_BLOW[p.char],col=vb?vb[1]:VX_SWING[p.weapon]||0xe6f0ff,c2=p.wl>0?vxHex(WEAPON_LV[p.wl].a):vb?vb[2]:col,n=Math.max(3,Math.round((en-a0)*R/5));
    const fin=p.pov&&p.cs===2;for(let i=0;i<=n;i++){const a=a0+(en-a0)*i/n,tip=i===n;if(fin)vxB(p.x+Math.cos(a)*R*1.12,p.y+Math.sin(a)*R*1.12,VX_HAND+6-12*i/n,4*(.4+.6*i/n),i%2?0xffffff:col,1);for(const rr of [R*.95,R*.72]){vxB(p.x+Math.cos(a)*rr,p.y+Math.sin(a)*rr,VX_HAND-5.5+(tip?-1:0),tip?5:3.2*(.5+.5*i/n),tip?0xffffff:rr>R*.8?col:c2,1)}}}
  // Rapid fire: after two seconds of steady shots, a hot glow circles the gun hand and embers fly off it
  if(p.streakOn&&sm&&G.t-(p.lastShot||-9)<STREAK.gap){if(tipS)for(let i=0;i<6;i++){const a=G.t*9+i*TAU/6;vxB(tipS.x+Math.cos(a)*6,tipS.y+Math.sin(a)*6,tipS.z+Math.sin(a*2)*3,1.6,i%2?0xffffff:p.char==='Patriot'?p.bzk?0xffdf6b:0x9fe8ff:0x8fe85a,1)}}
  else if(p.streakOn&&G.t-(p.lastShot||-9)<STREAK.gap){for(let i=0;i<6;i++){const a=G.t*9+i*TAU/6;vxB(hx+Math.cos(a)*9,hy+Math.sin(a)*9,VX_HAND-2+Math.sin(a*2)*4,3.4,i%2?0xffe08a:0xff8a30,1)}vxB(hx,hy,VX_HAND-2,4,0xfff2c0,1);
    for(let i=0;i<3;i++){const u=vxFr(G.t*2.5+i/3);vxB(hx-c*u*16,hy-sn*u*16,VX_HAND+u*18,3.4*(1-u)+.8,0xffc040,1)}}}
/* ---- Phase 5: quick attacks (hold to charge) in blocks ----
   The aura (vxAuraRing) burns round the feet and takes the tier's colour (blue, green, red: TIER_COL) once the charge is ready. Marksmen see the fan of the coming charged shot as marching dotted blocks at chest height,
   with a ring at the hand once it is ready; everyone else gathers a glowing core at the hand while sparks are drawn in.
   Letting go sends a ripple in the tier's colour over the ground. Same thresholds and timing as the 2D charge (CHARGE). */
const VX_CHG=new WeakMap();
/* third person, while the attack is held: the path of the coming shot as marching dots from the hand to what the crosshair is on, and a
   ring where it would come down */
function vxAimArc(p,ok){const L=p.la>0?lobPath(povReach(p),p.la,POVK.hand+(p.lz||0)):null,d=L?L.d:Math.max(40,TP.ad||200),fx=p.weapon==='bow'?'arrow':{book:'arcane',flask:'flask',candle:'ember',staff:'skull',cards:'card',orb:'orb',blaster:'plasma',wind:'wind'}[p.weapon]||'bullet',z0=POVK.hand+(p.lz||0)+(p.fz||0),zt=TP.foe?foeTall(TP.foe)*.55:TP.sky&&!L?z0:0,arc=L?L.arc:0,a=Math.atan2(mouse.y-p.y,mouse.x-p.x),c=Math.cos(a),s=Math.sin(a),
    col=ok?0xffe9a0:0xb8a878,n=Math.min(L?70:46,Math.round(d/15)),mv=reduced?0:vxFr(performance.now()/420),back=165*Math.max(0,1-TP.zm/2),kz=Math.pow(tpMag(),-.75);// back: how far behind the hero the camera is, so a dot looks the same size near and far
  for(let i=0;i<n;i++){const u=(i+mv)/n,r=u*d,off=6*Math.max(0,1-r/160);if(r<16||r+back<90)continue;vxRaw(p.x+c*r+s*off,p.y+s*r-c*off,z0+(zt-z0)*u+4*arc*u*(1-u),(ok?1.7:1.25)*Math.min(3,(r+back)/300)*kz,col,1)}
  if(!TP.foe&&(!TP.sky||L))for(let i=0;i<14;i++){const q=i*TAU/14+G.t*2,R=(9+d*.012)*kz;vxRaw(p.x+c*d+Math.cos(q)*R,p.y+s*d+Math.sin(q)*R,1.5,(1.4+d/700)*kz,col,1)}}
function vxChargeFx(p,face,c,sn){let m=VX_CHG.get(p);if(!m){m={chg:0,tier:0,burst:null};VX_CHG.set(p,m)}
  const k=p.chg||0,t=p.chgTier||0,tm=G.t;
  // letting go: a ripple in the tier's colour (white-gold without one) runs out over the ground
  if(m.chg>=CHARGE.min&&k<=0)m.burst={t0:tm,tier:m.tier};m.chg=k;m.tier=t;
  if(m.burst){const b=m.burst,u=(tm-b.t0)/.35;if(u>=1)m.burst=null;else vxRipple(p,u,26+b.tier*10,b.tier?rgbHex(TIER_COL[b.tier]):0xfff0b4)}
  if(p.bzk)vxBerserk(p);
  vxAuraRing(p,k,t,!m.burst);
  if(k<=0||p.beam)return;
  /* one of the owner's weapons glows by itself as it charges, so no block of light stands in front of it; the ring and the sparks go round it */
  const tip=vxLocal(vxTip(p)),VX_HAND=tip?tip.z:VX_HAND0,hx=tip?tip.x:p.x+c*20,hy=tip?tip.y:p.y+sn*20;
  if(p.pov){if(p===G.p&&tpWant()&&(shotUser(p)||povArm(p)==='spell'))vxAimArc(p,k>=CHARGE.min);if(shotUser(p)){if(!tip&&!(p===G.p&&TP.zm>1))vxB(hx,hy,VX_HAND-2-(3+3*k)/2,3+3*k,k>=CHARGE.min?0xffe9a0:0xfffadc,1);return}}
  if(shotUser(p)){// marksmen: the fan of the coming shot, marching dots, and a ring at the hand once it is ready
    const C=CHARGED_SHOT[p.weapon]||CHARGED_SHOT.pistol,ok=k>=CHARGE.min,L=(C.flash?C.flash.range:Math.min(260,C.sp*(C.life||.5)))*(.35+.65*k),n=C.flash?5:Math.max(1,Math.min(C.n,7)),sp=C.flash?C.flash.arc*2:C.spread,off=reduced?0:(tm*30)%12;
    for(let i=0;i<n;i++){const a=face+(n>1?-sp/2+sp*i/(n-1):0),ca=Math.cos(a),sa=Math.sin(a);for(let d=12+off;d<L;d+=12)vxB(hx+ca*d,hy+sa*d,VX_HAND-2,ok?2:1.4,ok?0xffe9a0:0xb8a878,1)}
    if(ok)for(let i=0;i<8;i++){const a=i*TAU/8+tm*8;vxB(hx+Math.cos(a)*9,hy+Math.sin(a)*9,VX_HAND-2+Math.sin(a)*3,1.8,0xffe9a0,1)}
    if(!tip)vxB(hx,hy,VX_HAND-2-(3+3*k)/2,3+3*k,0xfffadc,1);return}
  // everyone else: a glowing core at the hand, a turning ring when ready, sparks drawn in
  const col=rgbHex(bzCol(p,spellCol(p.char,'orb'))),R=3+10*k+(reduced?0:Math.sin(tm*18)*1.5);
  if(!tip){vxB(hx,hy,VX_HAND-R*.35,R*.7,0xffffff,1);vxB(hx,hy,VX_HAND-R*.55,R*1.1,col,1)}
  if(k>=CHARGE.min)for(let i=0;i<10;i++){const a=i*TAU/10+tm*8;vxB(hx+Math.cos(a)*(R+6),hy+Math.sin(a)*(R+6),VX_HAND+Math.sin(a*2)*2,1.8,col,1)}
  if(!reduced)for(let i=0;i<6;i++){const q=vxFr(tm*3+i/6),a=i*2.1+tm,d=40*(1-q)+6;vxB(hx+Math.cos(a)*d,hy+Math.sin(a)*d,VX_HAND+(1-q)*10*Math.sin(i),1.6+q,col,1)}}
/* The aura (F1). Owner, 2026-12-23: "in the character's colour, only when the player attacks or uses an ability"; 2026-12-24, after a film of the Ranger whose
   flames hid what she aimed at: "minimal, non-blocking the character and at ground level only". So one low ring of fire round the feet (rings in three/fires.js), a
   soft light on the ground, and as you strike or let go a ripple that runs out over the ground. Nothing of it stands higher than the ankles, for anybody, in any view.
   It flares up with a strike, a charge, a cast or an ultimate and dies away in half a second; nothing shows while you only stand or walk. It grows a little with the
   charge and takes the tier's colour (blue, green, red, gold) once that is ready. */
const VX_AURA=new WeakMap(),VX_AUR={up:9,down:2.4,r:21,h:9};// r, h: how wide the ring is and how tall its flames, in the views from above (a body stands 78)
/* The real fire's aura (Z-364, step 4; the owner's prompt, 2027-01-02): it takes the place of the ring, never both. Up to the knee, during an ultimate round the whole body;
   only behind the middle of the body, so never in front of it; none for yourself in first person. It comes in a quarter of a second and goes in .4. Until its film is there, and with
   the switch off, the ring burns (vxFeet). want: what the last picture asked for; the strongest counts */
const VX_REAL=new Map(),RAURA={knee:.3,/* to the knee it is so much wider and stronger, or the body and its cape hide it from behind */wide:1.4,more:1.4,/* and from above, where the body hides more of it */over:2.1,up:4,down:2.5,near:.1,tall:80,max:24};
function vxAura(p,top,on,col){if(!realFire||!W3.f||!W3.f.iso||G.mode==='title'||!FX3.layer||!FX3.layer.realOk||!FX3.layer.realOk('aura'))return false;if(p===G.p&&fpOn())return true;
  let a=VX_REAL.get(p);if(!a)VX_REAL.set(p,a={pw:0,top:RAURA.knee,want:null});if(!a.want||top>a.want.top)a.want={top,on,col,high:RAURA.tall*VXS*abilSize(p)};return true}
/* the auras of this picture, for realFires */
let vxAuraAt=0;
function vxAuras(){const now=performance.now()/1000,dt=Math.min(.1,Math.max(0,now-vxAuraAt)),L=[];vxAuraAt=now;
  for(const [p,a] of VX_REAL){const w=a.want;a.want=null;if(!G.players.includes(p)){VX_REAL.delete(p);continue}if(w){a.col=w.col;a.high=w.high;a.top+=clamp(w.top-a.top,-dt*6,dt*6)}const to=w?Math.min(1.3,w.on):0;a.pw+=clamp(to-a.pw,-dt*RAURA.down,dt*RAURA.up);if(a.pw<=.01||p===G.p&&fpOn()){if(!w)VX_REAL.delete(p);a.pw=Math.max(0,a.pw);if(!w||a.pw<=.01||fpOn())continue}
    const c=a.col,low=1-clamp((a.top-RAURA.knee)/(1.9-RAURA.knee),0,1);L.push({id:'aura'+(p.id||1),kind:'aura',x:p.x,y:p.y,z:p.fz||0,high:a.high,half:1,near:RAURA.near,top:a.top>1.9?undefined:a.top,power:a.pw*(1+(RAURA.more-1)*low),wide:1+((tpWant()?RAURA.wide:RAURA.over)-1)*low,colour:Math.max(c>>16,c>>8&255,c&255)<48?'shadow':p.char==='Pyromancer'&&p.bzk?'ember':'#'+(c&0xffffff).toString(16).padStart(6,'0')})}
  if(L.length>RAURA.max){const d=o=>Math.hypot(o.x-G.p.x,o.y-G.p.y);L.sort((m,n)=>d(m)-d(n));L.length=RAURA.max}return L}
/* one ring of fire (k: its size, on: how strongly it burns). It stays on the floor while the body jumps, and is as small as the bodies are in third person */
const vxFeet=(p,k,on,col,top=RAURA.knee)=>{if(vxAura(p,top,on,col))return;const s=k*VXS*abilSize(p);W3.rings.push(p.x,p.y,p.fz||0,VX_AUR.r*s,VX_AUR.h*s,on,col,(p.id||1)%17)};
/* its light on the ground */
function vxFeetLit(p,R,col,a){if(p.fz>0)return;R*=(.35+.65*VXS)*abilSize(p);const c=(col>>16)+','+(col>>8&255)+','+(col&255);ctx.save();const g=ctx.createRadialGradient(p.x,p.y,2,p.x,p.y,R);g.addColorStop(0,'rgba('+c+','+a.toFixed(2)+')');g.addColorStop(1,'rgba('+c+',0)');ctx.fillStyle=g;ctx.beginPath();ctx.arc(p.x,p.y,R,0,TAU);ctx.fill();ctx.restore()}
/* a ripple that runs out over the ground from the feet (u: 0 to 1): a second ring, wider and lower all the time */
const vxRipple=(p,u,R,col)=>{if(!(u>=0&&u<1))return;const s=VXS*abilSize(p),q=1-(1-u)*(1-u);W3.rings.push(p.x,p.y,p.fz||0,(20+q*R)*s,(8-4*q)*s,1.2*Math.pow(1-u,.8),col,(p.id||1)%17+5)};
/* Berserk (the Ranger's, for now; owner, 2026-12-16): the same ring in green, all the time, beating like a heart, with a green light on the ground that beats with it.
   (Fifteen flames stood round her until 2026-12-23, then one see-through fire along her outline until 2026-12-24.) */
const vxBeat=t=>{const u=vxFr(t/1.25);return Math.max(Math.exp(-((u-.14)**2)/.005),.62*Math.exp(-((u-.4)**2)/.007))},vxBeatOf=p=>reduced?.35:vxBeat(G.t+(p.id||1)*.37);
function vxBerserk(p){const b=vxBeatOf(p),tm=G.t,H=(bzOf(p)||BERSERK.who.Ranger).hue,c1=rgbHex(H.feet),c2=rgbHex(H.dark);vxFeet(p,1.12+.16*b,.8+.45*b,c1);vxFeetLit(p,46+10*b,c1,.3+.3*b);
  if(!reduced)for(let i=0;i<4;i++){const u=vxFr(tm*.8+i*.618),an=i*2.39996+tm*.35,r=22-u*4;vxB(p.x+Math.cos(an)*r,p.y+Math.sin(an)*r,2+u*10,(2-1.4*u)*(.8+.4*b),i%2?c1:c2,c2<0x202020&&!(i%2)?0:1)}}
const auraBusy=(p,k)=>k>0||(p.atkT||0)>0||!!p.gAura||!!p.abilCast||!!p.ult||!!p.arrow||!!p.flurry||!!p.beam;
/* wave: whether a strike sends its own ripple (not when a let-go charge sends one) */
function vxAuraRing(p,k,t,wave){const tm=G.t,now=performance.now()/1000,own=rgbHex(bzCol(p,spellCol(p.char,'orb')));let a=VX_AURA.get(p);if(!a){a={atk:0,rip:-9,on:0,at:now,ab:0,abT:-9};VX_AURA.set(p,a)}
  const at=p.atkT||0;if(at>a.atk+.01)a.rip=tm;a.atk=at;if(p.abil&&!a.ab)a.abT=tm;a.ab=!!p.abil;const dt=Math.min(.1,Math.max(0,now-a.at));a.at=now;
  const busy=(auraBusy(p,k)||tm-a.abT<.9)&&!(p.deadT>0);a.on=clamp(a.on+(busy?dt*VX_AUR.up:-dt*VX_AUR.down),0,1);if(wave)vxRipple(p,(tm-a.rip)/.32,24,own);if(a.on<=.02||p.bzk)return;
  const q=Math.max(k,t/4),col=p.gAura?rgbHex(TIER_COL[4]):t&&k>=1?rgbHex(TIER_COL[t]):own;vxFeet(p,1+.2*q,a.on*(.75+.4*q),col);vxFeetLit(p,40+8*q,col,(.3+.12*q)*a.on)}
/* ---- Phase 6: abilities and forms ----
   In 2D, ability markers and effects show height by moving up the screen (a target cross 30 up, the heal cross 82 up,
   shots at hand height, lobbed orbs arcing, a meteor falling from 320 up). On the voxel ground that turns into a sideways
   shift, so here the flat parts (rings, zones) stay on the ground layer and every part with height is built from
   blocks at its real height. Drawing only. */
const VXC=c=>typeof c==='string'&&c[0]==='#'?parseInt(c.slice(1,7),16)||0xffdc96:rgbHex(c||'255,220,150');
function vxRingFlat(x,y,r,col,o,dash){if(VXU>0&&vxFloor(x,y)>0){if(r<=44)for(let i=0;i<24;i++){const a=i*TAU/24+(reduced?0:G.t*.6);vxB(x+Math.cos(a)*r,y+Math.sin(a)*r,1.5,1+1.6*o,VXC(col),1)}return}ctx.save();ctx.lineWidth=2;ctx.setLineDash(dash?[6,6]:[]);ctx.lineDashOffset=reduced?0:-G.t*19;ctx.strokeStyle='rgba('+col+','+o+')';ctx.fillStyle='rgba('+col+','+(o*.14)+')';ctx.beginPath();ctx.ellipse(x,y,r,r*.55,0,0,TAU);ctx.fill();ctx.stroke();ctx.restore()}
/* a dotted line of blocks between two points in the air */
function vxDots(x0,y0,z0,x1,y1,z1,step,size,col,arc){const d=Math.hypot(x1-x0,y1-y0,z1-z0),n=Math.max(1,Math.floor(d/step)),off=reduced?0:vxFr(G.t*1.5);
  for(let i=0;i<n;i++){const u=(i+off)/n;vxB(x0+(x1-x0)*u,y0+(y1-y0)*u,z0+(z1-z0)*u+(arc?Math.sin(u*Math.PI)*arc:0)-size/2,size,col,1)}}
/* a reticle floating over a target: a turning ring of blocks with four ticks */
function vxReticle(x,y,z,col,R){const sp=reduced?0:G.t*2.4;for(let i=0;i<16;i++){const a=i*TAU/16+sp;vxB(x+Math.cos(a)*R,y+Math.sin(a)*R,z,3,col,1)}for(let i=0;i<4;i++){const a=i*TAU/4-sp;vxB(x+Math.cos(a)*(R+6),y+Math.sin(a)*(R+6),z,3,0xffffff,1)}}
/* From the watchtower (up) only what is on the caster stands up there: what it marks or flies to is on the ground. vxCastZ: how high a flying cast still is */
const vxCastZ=(q,c,kind)=>{const z=q.fz||0;if(!z)return 0;if(kind==='lob')return z*(1-(c.lt||0));if(kind==='spear'||kind==='hook')return castZ(q,c);const D=Math.hypot(c.x-q.x,c.y-q.y);return D>1?z*clamp(Math.hypot(c.x-c.px,c.y-c.py)/D,0,1):0};
function vxAbility(q,ab){const a=q.abil,c=q.abilCast,col=abCol(q,ab),cx=VXC(col),mine=q===G.p,face=q.face||0,hx=q.x+Math.cos(face)*18,hy=q.y+Math.sin(face)*18,up=q.fz||0;if(q.cop)for(let i=0;i<(reduced?4:6);i++){const n=reduced?4:6,t=reduced?0:G.t*2.4,an=t+i*TAU/n,w=vxBodyK(),zz=2+Math.sin(t*1.3+i*2)*1.5;for(let j=0;j<3;j++)vxB(q.x+Math.cos(an)*(34+j)*w,q.y+Math.sin(an)*(34+j)*w,up+(zz+j*3)*w,(4.8-j*1.3)*w,j===1&&(Math.floor(t*4)+i)%3===0?0xffffff:cx,1)}
  if(a){
    if(a.aim==='foe'){vxReticle(a.x,a.y,40,cx,18);vxDots(hx,hy,24+up,a.x,a.y,34,10,1.6,cx)}
    else if(a.aim==='grab'){vxRingFlat(a.x,a.y,20,col,.8);if(!isHero(q.char))for(const s of[-1,1]){const x=q.x+Math.cos(face)*14-Math.sin(face)*s*9,y=q.y+Math.sin(face)*14+Math.cos(face)*s*9;vxDots(x,y,50,a.x-Math.sin(face)*s*7,a.y+Math.cos(face)*s*7,44,4,1.7,cx);vxDots(x,y,50,a.x-Math.sin(face)*s*4,a.y+Math.cos(face)*s*4,18,4,1.5,cx)}}
    else if(a.aim==='ally'){const fl=vxFloor(a.x,a.y),z=70+fl+(reduced?0:Math.sin(G.t*3)*3);vxB(a.x,a.y,z,4,cx,1);for(const k of [-1,1]){vxB(a.x,a.y,z+k*5,4,cx,1);vxB(a.x+k*3.5,a.y-k*3.5,z,4,cx,1);vxB(a.x-k*3.5,a.y+k*3.5,z,4,cx,1)}vxB(a.x,a.y,z+10,4,cx,1);vxHigh(fl,()=>vxRingFlat(a.x,a.y,24,col,.7))}
    else if(a.aim==='spot'){const pt=mine?clampRange(q,abilAim(q),ab.range):a;vxRingFlat(pt.x,pt.y,ab.r,col,.85,true);vxRingFlat(q.x,q.y,ab.range,col,.16)}
    else if(a.aim==='line'){let ang=a.a;if(mine){const m=abilAim(q);ang=Math.atan2(m.y-q.y,m.x-q.x)}const k=abilCharge(a,ab);vxDots(q.x,q.y,24+up,q.x+Math.cos(ang)*ab.len,q.y+Math.sin(ang)*ab.len,24,9,1.6+k*2.4,cx)}
    else{const k=abilCharge(a,ab),pulse=.5+.5*Math.sin(G.t*5);VXU=up;
      if(ab.fx==='brace')vxRingFlat(q.x,q.y,ab.r,col,.55+.3*pulse);
      else if(ab.fx==='roar'){vxRingFlat(q.x,q.y,ab.r*(.4+.6*pulse),col,.4);if(!isHero(q.char)&&!reduced)for(let i=0;i<10;i++){const u=vxFr(G.t*1.1+i/10),an=i*2.4;vxB(q.x+Math.cos(an)*(18+u*10),q.y+Math.sin(an)*(18+u*10),u*vxLow(),3.6*(1-u)+.6,i%3?0xd01c30:0x7a0c1c,1)}}
      else if(ab.fx==='push'){const R=ab.r+ab.grow*k;vxRingFlat(q.x,q.y,R,col,.5+.4*k,k<1);if(!isHero(q.char)){for(let i=0;i<7;i++){const an=i*TAU/7+(reduced?0:G.t*1.1),rr=44+k*26;vxB(q.x+Math.cos(an)*rr,q.y+Math.sin(an)*rr,1+Math.abs(Math.sin(G.t*2+i))*vxLow()*.3,(9-i%3*2)*(.35+.65*vxBodyK()),i%2?0x5c5264:0x7a6a78,0)}for(let i=0;i<24;i++){const an=i*TAU/24;vxB(q.x+Math.cos(an)*R,q.y+Math.sin(an)*R,.5,2.6+k*2,i%4?cx:0xffffff,1)}}}
      else if(ab.fx==='decoy'){W3.heroes.push(vxCopy(vxHeroOf(q),'decoy',{x:a.x,y:a.y,z:a.z||0,up:a.z||0,face:Math.PI/4,anim:'idle',act:null,moving:false,ghost:.45,sink:false}));vxRingFlat(a.x,a.y,ab.r,col,.35,true)}
      else if(ab.fx==='blitz'&&q.moving&&!up){const h=vxHeroOf(q);for(let i=1;i<4;i++)W3.heroes.push(vxCopy(h,'blitz'+i,{x:q.x-Math.cos(q.moveA||0)*i*14,y:q.y-Math.sin(q.moveA||0)*i*14,ghost:.25/i}))}
      else if(ab.fx==='titan'){vxRingFlat(q.x,q.y,40,col,.4+.3*pulse);if(!reduced)for(let i=0;i<10;i++){const u=vxFr(G.t*.9+i/10),an=i*2.4;vxB(q.x+Math.cos(an)*30,q.y+Math.sin(an)*30,u*vxLow(),3*(1-u)+.6,cx,1)}}
      else if(ab.fx==='magnet'){const zc=VX_CHESTZ*vxBodyK();vxRingFlat(q.x,q.y,ab.r,col,.32+.12*pulse);for(let i=0;i<30;i++){const an=i*TAU/30;vxB(q.x+Math.cos(an)*ab.r,q.y+Math.sin(an)*ab.r*.55,.5,2.4,i%3?cx:0xffffff,1)}if(!reduced)for(let i=0;i<(VX_SPD.light?14:30);i++){const u=vxFr(G.t*.8+i*.377),an=i*2.4+u*.7,R=ab.r*(1-u)*(1-u*.1)+10;for(let j=0;j<5;j++)vxB(q.x+Math.cos(an)*(R+j*8),q.y+Math.sin(an)*(R+j*8)*.7,3+u*u*zc,(3+u*3.4)*(1-j*.17),j?cx:0xe8fbff,1)}
        vxB(q.x+Math.cos(face)*9,q.y+Math.sin(face)*9,zc-4,8+2*pulse,0xffffff,1);for(let i=0;i<10;i++){const an=i*TAU/10+(reduced?0:G.t*5);vxB(q.x+Math.cos(face)*10-Math.sin(face)*Math.cos(an)*12,q.y+Math.sin(face)*10+Math.cos(face)*Math.cos(an)*12,zc+Math.sin(an)*12,2.6,cx,1)}
        for(let i=0,n=q.mg||0;i<n;i++){const an=(reduced?0:G.t*4.6)+i*TAU/n;for(let j=0;j<3;j++)vxB(q.x+Math.cos(an-j*.16)*34,q.y+Math.sin(an-j*.16)*34,zc+Math.sin(an*2+i)*5,5-j*1.5,j?0xff8a50:0xfff0d8,1)}}
      else if(ab.fx==='dual'){}// Dual Guns: the aura (vxAuraRing) flares with every shot; nothing in between
      else if(ab.fx==='raise'){vxRingFlat(q.x,q.y,ab.r,col,.2+.1*pulse,true);if(!reduced)for(let i=0;i<8;i++){const u=vxFr(G.t*.6+i/8),an=i*2.4+G.t*.5,R=ab.r*.25+(i%3)*20;vxB(q.x+Math.cos(an)*R,q.y+Math.sin(an)*R,u*vxLow(),2.6*(1-u)+.5,cx,1)}}
      else if(ab.fx==='timefield'){vxTimeWall(q.x,q.y,ab.r*.35*(.6+.4*pulse),cx,1)}
      else if(ab.fx==='bat'){if(!reduced)for(let i=0;i<12;i++){const u=vxFr(G.t*.9+i/12),an=i*2.4+G.t*.7,R=10+i%4*6;vxB(q.x+Math.cos(an)*R,q.y+Math.sin(an)*R,(1-u)*vxLow(),3.2*(1-u*.5),i%3?0xb01428:0xff4a5c,i%3?0:1)}}
      else if(ab.fx==='vanish'||ab.fx==='shade'){if(!reduced)for(let i=0;i<8;i++){const u=vxFr(G.t*.7+i/8),an=i*2.4+G.t;vxB(q.x+Math.cos(an)*16,q.y+Math.sin(an)*16,u*vxLow(),3*(1-u)+.5,cx,0)}}VXU=0}}
  if(c&&c.fly&&ab.shot){const x=c.px,y=c.py,an=c.a||0,dx=Math.cos(an),dy=Math.sin(an),kind=ab.shot.kind,hz=vxCastZ(q,c,kind),z=SHOT_Y+hz,mine=!isHero(q.char)&&VX_SHOT[q.char];
    if(mine){const lob=kind==='lob',lt=c.lt||0,h=lob?Math.sin(lt*Math.PI)*130:0,a1=lob?Math.atan2(c.y-(c.oy||q.y),c.x-(c.ox||q.x)):kind==='hook'?an:Math.atan2(c.y-y,c.x-x)||an,ax=Math.cos(a1),ay=Math.sin(a1);
      if(lob){vxRingFlat(c.x,c.y,ab.r,col,.6,true);ctx.fillStyle='rgba(10,14,20,.3)';ctx.beginPath();ctx.ellipse(c.px,c.py,8,3,0,0,TAU);ctx.fill()}
      if(kind==='hook'){const L=Math.hypot(x-q.x,y-q.y),n=Math.min(70,Math.floor(L/7));for(let i=0;i<n;i++){const d=i*7+8,w=Math.sin(d*.09-G.t*14)*3*(1-i/n);vxB(q.x+ax*d-ay*w,q.y+ay*d+ax*w,VX_HAND-1.5+(i%2)*1.6+up+(hz-up)*Math.min(1,d/(L||1)),i%2?3.6:2.6,i%2?cx:0xe8ecf4,1)}}
      mine({x,y,z:VX_HAND+h+hz,dx:ax,dy:ay,px:-ay,py:ax,c:cx,k:1.5,t:G.t})}
    else if(kind==='bullet'){vxB(x,y,z-1.5,3,0xfff8e0,1);vxLine(x-dx*4,y-dy*4,z,dx,dy,6,4,2.6,1,cx,1)}
    else if(kind==='bolt'){vxB(x,y,z-3,6,cx,1);for(let i=0;i<3;i++){const t=(reduced?i:G.t*20+i)*2.1;vxB(x+Math.cos(t)*9,y+Math.sin(t)*9,z-1,2,0xffffff,1)}}
    else if(kind==='spear'){vxLine(x,y,z,dx,dy,7,3.5,3,2,cx,1);vxB(x,y,z-1,2,0xffffff,1);vxLine(x-dx*24,y-dy*24,z,dx,dy,4,5,2,1,cx,1)}
    else if(kind==='hook'){vxDots(q.x,q.y,SHOT_Y+up,x,y,z,7,1.6,0xc8a070);vxB(x,y,z-2,4,0xe8ecf4,1)}
    else{const h=Math.sin(c.lt*Math.PI)*130;vxRingFlat(c.x,c.y,ab.r,col,.6,true);ctx.fillStyle='rgba(10,14,20,.3)';ctx.beginPath();ctx.ellipse(c.px,c.py,8,3,0,0,TAU);ctx.fill();vxB(x,y,z+h-3.5,7,cx,1);vxB(x,y,z+h-1.5,3,0xffffff,1)}}
  else if(c){const k=1-clamp(c.t/c.m,0,1);
    if(ab.shot){vxB(hx,hy,24+up-(4+k*7)/2,4+k*7,cx,1);const r=14*(1-k)+5;for(let i=0;i<8;i++){const an=i*TAU/8+G.t*4;vxB(hx+Math.cos(an)*r,hy+Math.sin(an)*r,24+up,1.6,cx,1)}
      if(c.aim==='foe'||c.aim==='line'){const tx=c.aim==='foe'?c.x:q.x+Math.cos(c.a)*ab.len,ty=c.aim==='foe'?c.y:q.y+Math.sin(c.a)*ab.len;vxDots(hx,hy,24+up,tx,ty,24,12,1.2,cx)}}
    else if(c.aim==='foe'||c.aim==='ally'){const z1=30+(c.aim==='ally'?vxFloor(c.x,c.y):0);vxDots(hx,hy,24+up,c.x,c.y,z1,9,1+k*2,cx);vxReticle(c.x,c.y,z1,cx,30*(1-k)+6)}
    else vxHigh(up,()=>vxRingFlat(q.x,q.y,(ab.r||60)*(1-k)+20,col,.3+.6*k))}}
/* When a villain's ability lands (the rules only send flat sparks): its own picture in blocks, over the ground it really covers.
   The picture notices the cast that was there a moment ago, so it works the same for teammates and online. */
const VX_CHESTZ=46;/* the chest of a full-size body */
const VX_FIN=new WeakMap(),VX_FIN_T={hook:.4,blitz:.7,heal:1.1,pool:1.1,titan:.8,stun:.7};
function vxFinish(q){if(isHero(q.char))return;let s=VX_FIN.get(q);if(!s){s={c:null,x:q.x,y:q.y,L:[]};VX_FIN.set(q,s)}const c=q.abilCast,ab=abilityOf(q);
  if(s.c&&!c&&ab&&!(q.deadT>0)&&!(q.respawnT>0)){const o=s.c,self=ab.aim==='self'||ab.aim==='line';let x=self?q.x:o.x,y=self?q.y:o.y,to=[];
    if(ab.aim==='grab'){let e=null,bd=140;const p=q===G.p?clampRange(q,abilAim(q),ab.throw):{x:q.x+Math.cos(q.face||0)*200,y:q.y+Math.sin(q.face||0)*200};for(const n of G.enemies){const d=Math.hypot(n.x-p.x,n.y-p.y);if(d<bd){bd=d;e=n}}x=e?e.x:p.x;y=e?e.y:p.y}
    if(ab.chain)to=G.enemies.filter(e=>!e.dead&&dist(e,{x,y})<170).sort((a,b)=>dist(a,{x,y})-dist(b,{x,y})).slice(1,1+ab.chain).map(e=>({x:e.x,y:e.y}));
    s.L.push({fx:ab.fx,ab,x,y,x0:s.x,y0:s.y,hx:o.px===undefined?o.x:o.px,hy:o.py===undefined?o.y:o.py,k:o.k||0,to,t:G.t,z:self?q.fz||0:vxFloor(x,y)});if(s.L.length>4)s.L.shift()}
  s.c=c?{x:c.x,y:c.y,px:c.px,py:c.py,k:c.k}:null;s.x=q.x;s.y=q.y;
  for(let i=s.L.length-1;i>=0;i--){const f=s.L[i],u=(G.t-f.t)/(VX_FIN_T[f.fx]||.6);if(!(u>=0)||u>=1){s.L.splice(i,1);continue}vxHigh(f.z,()=>vxFinDraw(q,f,u))}}
const vxWave=(x,y,R,n,s,a,b,z=.5)=>{for(let i=0;i<n;i++){const an=i*TAU/n;vxB(x+Math.cos(an)*R,y+Math.sin(an)*R,z,s,i%3?a:b,1)}};
/* The Toxin Alchemist's poison cloud: fumes creeping over the ground along the true edge of the ring that hurts */
function vxToxicAura(p){const t=G.t,R=TOXIC_AURA.r;for(let i=0;i<16;i++){const u=vxFr(t*.45+i/16),a=i*TAU/16+t*.25+u*.5,d=R*(.97-u*.12);vxB(p.x+Math.cos(a)*d,p.y+Math.sin(a)*d,u*vxLow()*.7,1.6+Math.sin(u*Math.PI)*3.4*(.35+.65*vxBodyK()),i%3?0x5cc83a:0xa8f070,i%3?0:1)}}
/* stones and clods thrown up and out, and cracks running through the ground */
const vxRocks=(x,y,R,u,n,cols)=>{if(reduced)return;for(let i=0;i<n;i++){const an=i*2.4,v=.45+vxFr(i*.618)*.55,d=R*v*(1-(1-u)*(1-u));vxB(x+Math.cos(an)*d,y+Math.sin(an)*d,Math.sin(Math.min(1,u*1.15)*Math.PI)*(16+i%5*9),(8.4-i%4*1.5)*(1-u*u)+.5,cols[i%cols.length],0)}};
/* Soul Forger's anvil: foot, waist, body and horn, with a glowing face */
const VX_ANVIL=[[-1,15,0,0x2a2a32],[0,17,0,0x2a2a32],[1,15,0,0x2a2a32],[0,13,15,0x3a3a44],[-1.4,15,27,0x4a4a56],[-.5,16,27,0x4a4a56],[.5,16,27,0x4a4a56],[1.4,15,27,0x4a4a56],[2.3,9,30,0x4a4a56]];
function vxAnvil(x,y,z,s){if(s<=0)return;for(const [d,w,h,c]of VX_ANVIL)vxB(x+d*13*s*Math.SQRT1_2,y-d*13*s*Math.SQRT1_2,z+h*s,w*s,c,0);for(let i=-2;i<=2;i++)vxB(x+i*9*s*Math.SQRT1_2,y-i*9*s*Math.SQRT1_2,z+43*s,6*s,i%2?0xffe080:0xff9a3a,1)}
const vxCracks=(x,y,R,u,n,a,b)=>{const L=R*Math.min(1,u*3.2),f=1-u*u;for(let k=0;k<n;k++){const an=k*TAU/n+.3;for(let d=12,i=0;d<L;d+=8,i++){const w=((i*7+k*3)%5-2)*2.6;vxB(x+Math.cos(an)*d-Math.sin(an)*w,y+Math.sin(an)*d+Math.cos(an)*w,.4,(6-d/R*3)*f+.5,i%2?a:b,i%2?1:0)}}};
function vxFinDraw(q,f,u){const {fx,ab,x,y}=f,c=VXC(ab.col),e=1-(1-u)*(1-u),g=1-u*u,R=ab.r||110,W=0xffffff;
  if(fx==='roar'){vxCracks(x,y,170,u,9,0xff3a48,0x3a1014);vxWave(x,y,20+150*e,44,6*g+.5,0xd01c30,0xffb0a8);vxRocks(x,y,150,u,22,[0x5a4a44,0x7a2028,0x3a302c])}
  else if(fx==='titan')vxWave(x,y,20+50*e,26,4.6*g+.5,0xff6a40,0xffd0a0);
  else if(fx==='magnet'){for(const k of[0,.2]){const w=clamp((u-k)/.75,0,1);if(w>0&&w<1)vxWave(x,y,20+(R-20)*(1-(1-w)*(1-w)),50,12*(1-w)+1,c,W)}for(let i=0;i<34;i++){const an=i*2.4,d=R*(.4+.6*vxFr(i*.618))*e;vxB(x+Math.cos(an)*d,y+Math.sin(an)*d,30+Math.sin(u*Math.PI)*(i%4*8),(5-i%3)*g+.5,i%3?c:W,1)}}
  else if(fx==='leap'){vxWave(x,y,14+(R-10)*e,36,6*g+.5,0xff7a20,0xffe080);vxId('f','leap'+Math.round(x)+','+Math.round(y));for(let i=0;i<14;i++){const an=i*TAU/14,h=(34+i%3*12)*g,d=R*(.35+.5*e);if(vxPyre(x+Math.cos(an)*d,y+Math.sin(an)*d,0,h*1.3,i,2,{w:1.9}))continue;for(let z=0;z<h;z+=7)vxB(x+Math.cos(an)*d,y+Math.sin(an)*d,z,(7-z/h*5)*g+.6,z<h*.35?0xffe080:z<h*.7?0xff7a20:0xb02a14,1)}vxRocks(x,y,R,u,16,[0x2a1a1c,0x5a2a1a,0x3c3434])}
  else if(fx==='bat'){for(let i=0;i<40;i++){const an=i*2.4,v=.5+vxFr(i*.37)*.5,d=R*v*e;vxB(x+Math.cos(an)*d,y+Math.sin(an)*d,24+Math.sin(u*Math.PI)*(i%5*7)-u*22,(6.4-i%3*1.4)*g+.5,i%3?0xb01428:0xff5a68,i%3?0:1)}vxWave(x,y,16+(R-16)*e,36,4.6*g+.5,0xd01c30,0xff8a90);
    for(let i=0;i<7;i++){const an=i*TAU/7+.4,d=20+R*1.1*e,bx=x+Math.cos(an)*d,by=y+Math.sin(an)*d,z=34+u*46,w=Math.sin(G.t*30+i)*4;vxB(bx,by,z,4.6*g+.6,0x2a1838,0);for(const s of[-1,1])for(let j=1;j<3;j++)vxB(bx-Math.sin(an)*s*j*3.6,by+Math.cos(an)*s*j*3.6,z+w*j*.6,(4-j*.6)*g+.4,0x4a2444,0)}}
  else if(fx==='souls'){for(let i=0;i<5;i++){const an=(q.face||0)+(i-2)*.5+Math.PI,d=16+10*e;for(let j=0;j<7;j++){const z=e*64-j*7;if(z>0)vxB(x+Math.cos(an+j*.3)*d,y+Math.sin(an+j*.3)*d,z,(7-j*.8)*g+.5,j?j%2?0x3ae890:0x1a8a58:0xe8fff0,1)}}vxWave(x,y,14+40*e,24,4*g+.5,c,0xe8fff0)}
  else if(fx==='hook'){const k=1-e,n=Math.floor(Math.hypot(f.hx-q.x,f.hy-q.y)*k/7);const an=Math.atan2(f.hy-q.y,f.hx-q.x);for(let i=0;i<Math.min(60,n);i++)vxB(q.x+Math.cos(an)*(10+i*7),q.y+Math.sin(an)*(10+i*7),VX_HAND-4+(i%2)*1.6-VXU*Math.min(1,(10+i*7)/Math.max(20,Math.hypot(f.hx-q.x,f.hy-q.y))),i%2?3.8:2.8,i%2?c:0xe8ecf4,1);vxWave(q.x+Math.cos(an)*34,q.y+Math.sin(an)*34,8+26*e,18,4*g+.5,c,W,2)}
  else if(fx==='hurl'){vxWave(x,y,12+(R-12)*e,34,5.6*g+.5,c,W);vxRocks(x,y,R,u,16,[0x5a4a44,0x6a5060,0x3a302c]);for(let i=0;i<6;i++){const an=i*TAU/6;for(let j=0;j<8;j++)vxB(x+Math.cos(an)*(6+j*4*e),y+Math.sin(an)*(6+j*4*e),8+j*9*(1+u*.4),1.8*g+.4,c,1)}}
  else if(fx==='stun'&&ab.freeze){for(let i=0;i<16;i++){const an=i*2.4,d=12+i%4*8,h=(22+i%5*9)*Math.min(1,u*5);for(let z=0;z<h;z+=6)vxB(x+Math.cos(an)*(d+z*.25),y+Math.sin(an)*(d+z*.25),z,(7.4-z/h*5.4)*g+.5,z>h*.6?W:(i+z)%2?0x8ad8ff:0xc0f0ff,1)}vxWave(x,y,10+44*e,26,4*g+.5,0xa8e8ff,W)}
  else if(fx==='stun'){const flick=Math.floor(G.t*30);for(const p of[{x,y,s:1},...f.to.map(o=>({x:o.x,y:o.y,s:0}))]){if(p.s)for(let z=0,i=0;z<230;z+=7,i++){const w=((i*5+flick*3)%7-3)*2.6*Math.min(1,z/40);vxB(p.x+w,p.y-w,z,(7.5-z/50)*g+.6,i%3?0xb0fff8:W,1)}else{const n=12;for(let i=0;i<n;i++){const k=i/n,w=((i*5+flick*3)%7-3)*2.4;vxB(x+(p.x-x)*k+w,y+(p.y-y)*k-w,34+Math.sin(k*Math.PI)*14,4.6*g+.5,i%3?c:W,1)}}vxWave(p.x,p.y,8+34*e,18,4*g+.5,c,W)}}
  else if(fx==='push'){const P=R+(ab.grow||0)*f.k;for(const k of[0,.18,.36]){const v=clamp((u-k)/.64,0,1);if(v>0&&v<1)vxWave(x,y,20+(P-20)*v,48,6*(1-v)+.6,c,W,2+Math.sin(v*Math.PI)*16)}vxRocks(x,y,P,u,18,[0x5c5264,0x7a6a78,0x463e50])}
  else if(fx==='blitz'){const L=Math.hypot(x-f.x0,y-f.y0),an=Math.atan2(y-f.y0,x-f.x0);for(let d=0,i=0;d<L;d+=10,i++){const w=Math.sin(i*1.7)*9,k=clamp(1-u*1.4+d/L*.4,0,1);vxB(f.x0+Math.cos(an)*d-Math.sin(an)*w,f.y0+Math.sin(an)*d+Math.cos(an)*w,12+i*13%44-u*8,5*k+.3,i%3?c:W,1)}for(const p of[{x:f.x0,y:f.y0},{x,y}]){const r=30;for(let i=0;i<12;i++){const a=i*TAU/12;vxB(p.x+Math.cos(a)*r,p.y+Math.sin(a)*r,.6,(i%3?3:5)*g+.4,i%3?c:W,1)}for(const[w,l]of[[9,r*.8],[-4,r*.5]])for(let d=3;d<l;d+=4)vxB(p.x+Math.cos(u*w)*d,p.y+Math.sin(u*w)*d,.8,3*g+.4,0xfff0b0,1)}}
  else if(fx==='pool'&&q.char==='Swarm Queen'){for(let i=0;i<30;i++){const an=i*2.4+G.t*(3+i%3),d=R*Math.sqrt(vxFr(i*.618))*e,bx=x+Math.cos(an)*d,by=y+Math.sin(an)*d,z=12+i%6*9+Math.sin(G.t*7+i)*5,k=g;vxB(bx,by,z,4.6*k+.4,0xf0c82a,0);vxB(bx+Math.sin(an)*3.6,by-Math.cos(an)*3.6,z+.4,3.6*k+.4,0x2a2418,0);vxB(bx,by,z+4.4,2.4*k+.3,0xe8f4ff,1)}vxWave(x,y,12+(R-12)*e,34,4*g+.5,c,W)}
  else if(fx==='pool'){for(let i=0;i<34;i++){const v=vxFr(u*1.6+i/34),an=i*2.4,d=(8+i%5*4)*(1+v*1.8);vxB(x+Math.cos(an)*d,y+Math.sin(an)*d,Math.sin(Math.min(1,v)*Math.PI*.6)*120,(12-v*6)*g+.6,v<.25?0xffe080:v<.5?0xff7a20:i%2?0x5a524e:0x3a3432,v<.5?1:0)}vxWave(x,y,12+(R-12)*e,36,5.6*g+.5,0xff7a20,0xffe080);vxCracks(x,y,R,u,7,0xff8a30,0x2a2220)}
  else if(fx==='heal'){const o=G.players.reduce((b,p)=>Math.hypot(p.x-x,p.y-y)<Math.hypot(b.x-x,b.y-y)?p:b,q),X=o.x,Y=o.y,S=Math.SQRT1_2;for(let i=0;i<6;i++){const v=vxFr(u*1.2+i/6),an=i*TAU/6+u*2,cx=X+Math.cos(an)*24,cy=Y+Math.sin(an)*24,z=v*74,s=4*(1-v*.5)*g+.4;vxB(cx,cy,z,s,W,1);for(const k of[-1,1]){vxB(cx,cy,z+k*s,s,c,1);vxB(cx+k*s*S,cy-k*s*S,z,s,c,1)}}for(const k of[0,.33,.66]){const v=vxFr(u*1.4+k);for(let i=0;i<20;i++){const an=i*TAU/20+k*9;vxB(X+Math.cos(an)*20,Y+Math.sin(an)*20,v*78,3.2*(1-v)*g+.4,i%4?c:W,1)}}}
  else if(fx==='decoy'){for(const p of[{x:f.x0,y:f.y0,r:.6},{x,y,r:1}])for(let i=0;i<26;i++){const an=i*2.4,d=R*p.r*(.35+vxFr(i*.37)*.65)*e,z=20+Math.sin(u*Math.PI)*(14+i%5*8),w=(Math.floor(G.t*14)+i)%3,k=g;vxB(p.x+Math.cos(an)*d,p.y+Math.sin(an)*d,z,(6-i%3)*k+.5,w?i%2?0xbfe8ff:0xf4fcff:0xe058a0,1);vxB(p.x+Math.cos(an)*d,p.y+Math.sin(an)*d,z+(6-i%3)*k,(3.6-i%3*.6)*k+.4,w?0xd8f4ff:0xff90c8,1)}vxWave(x,y,12+(R-12)*e,32,4.4*g+.5,c,W)}}
/* Time Field: a slow wall of clock-blue blocks turning round the field, with ticks like a clock face */
function vxTimeWall(x,y,R,col,rows=3){const sp=reduced?0:G.t*.6,n=Math.max(16,Math.round(R/6));for(let i=0;i<n;i++){const an=i*TAU/n+sp;for(let j=0;j<rows;j++)vxB(x+Math.cos(an)*R,y+Math.sin(an)*R,j*7+(rows>1?i%2*3:.5),2.4,j===rows-1&&i%4===0?0xffffff:col,1)}}
/* effects with height from the kits and abilities; true when the voxel version replaces the 2D one */
const VX_EYE=70;/* how high the eye of a titan is, at full size */
function vxSigFx(f,q,al){const fl=VXU?0:vxFloor(f.x===undefined?f.x0:f.x,f.y===undefined?f.y0:f.y);if(fl>0)return vxHigh(fl,()=>vxSigFx(f,q,al));const k=f.k;if(ksVx(f,q))return true;/* step 3 of the 40 kits (kitshow.js) */
  if(k==='hgHit'){const R=f.b?1.5:1,y=f.y+VX_CHEST;vxB(f.x,y,VX_HAND,(6*(1-q)+1)*R,0xffd080,1);if(!reduced)for(let i=0;i<(f.b?9:6);i++){const sa=f.a+Math.PI+(i-3)*.45,d=4+q*(18+i*3);vxB(f.x+Math.cos(sa)*d,y+Math.sin(sa)*d,VX_HAND+q*14-q*q*20,1.8*(1-q)+.5,i%2?0xffc050:0xff5a1e,1)}return true}
  if(k==='chestPop'){const up=Math.min(1,q*1.8),z=18+up*26,a2=q<.75?1:clamp((1-q)/.25,0,1);if(a2>.05){if(f.got!=='gun'){vxB(f.x,f.y,z,5*a2,vxHex(LOOT_ICON[f.got]||'#ffe080'),1);vxB(f.x,f.y,z+4,2.4*a2,0xffffff,1)}if(!reduced)for(let i=0;i<10;i++){const sa=i*TAU/10+q*2,d=6+q*30;vxB(f.x+Math.cos(sa)*d,f.y+Math.sin(sa)*d*.6,14+q*24,1.6*a2,f.tier>=4?0xff5aa0:0xffe08c,1)}}return true}
  if(k==='hgAsh'){if(!reduced)for(let i=0;i<14;i++){const sa=i*2.39,d=4+q*26;vxB(f.x+Math.cos(sa)*d,f.y+Math.sin(sa)*d*.6,VX_HAND+q*24,2.6*(1-q)+.4,i%3?0x46403a:0xff5a1e,i%3?0:1)}return true}
  if(k==='meteor'){const u=q,sh=f.r*(.3+.7*u);ctx.fillStyle='rgba(20,6,0,'+(.25+.35*u).toFixed(2)+')';ctx.beginPath();ctx.ellipse(f.x,f.y,sh,sh*.55,0,0,TAU);ctx.fill();vxRingFlat(f.x,f.y,f.r,fireCol(f,'255,120,40'),.4+.5*u);
    const mx=f.x-110*(1-u),mz=320*(1-u)+6;vxB(mx,f.y,mz-7,14,0x3a1a10,0);vxB(mx+2,f.y,mz-4,8,fireCol(f,0xff8a2a),1);vxId('f',k+vxAt(f));if(vxPyre(mx,f.y,mz-5,62,0,1,{lx:-.36,w:1.5,kind:fireKind(f)}))return true;for(let i=1;i<7;i++)vxB(mx-i*7*.36,f.y,mz+i*7,7*(1-i/8),fireCol(f,i<3?0xffd060:0xff7020),1);return true}
  if(k==='anvilfall'){const drop=Math.min(1,q*2.4),v=clamp((q-.417)/.583,0,1),g=1-v*v,s=1.45*(v>.6?(1-v)/.4:1);if(drop<1){const R=f.r*(1-drop*.35);for(let i=0;i<34;i++){const a=i*TAU/34+q*3;vxB(f.x+Math.cos(a)*R,f.y+Math.sin(a)*R,.5,i%3?3.4:5,i%3?0xff7a20:0xffe080,1)}ctx.fillStyle='rgba(16,10,8,'+(.1+.3*drop).toFixed(2)+')';ctx.beginPath();ctx.arc(f.x,f.y,26+16*drop,0,TAU);ctx.fill()}
    else{const e=1-(1-v)*(1-v);vxCracks(f.x,f.y,f.r,v,11,0xff9a2a,0x2a2220);vxWave(f.x,f.y,24+(f.r-24)*e,50,7.6*g+.5,0xff7a20,0xffe8a0);vxRocks(f.x,f.y,f.r*.9,v,24,[0x3a3a44,0x55504a,0x7a4020])}
    vxAnvil(f.x,f.y,260*(1-drop),s);return true}
  if(k==='anvilslam'){const e=1-(1-q)*(1-q),g=1-q*q,drop=Math.min(1,q*5),z=(1-drop)*150,s=q>.55?(1-q)/.45:1;vxCracks(f.x,f.y,f.r,q,9,0xff9a2a,0x2a2220);if(drop>=1){vxWave(f.x,f.y,20+(f.r-20)*e,46,7*g+.5,0xff9a2a,0xffe8a0);vxRocks(f.x,f.y,f.r*.8,q,14,[0x3a3a44,0x55504a])}
    const fx=f.x+46*Math.SQRT1_2,fy=f.y+46*Math.SQRT1_2;vxAnvil(fx,fy,z,s);
    if(!reduced)for(let i=0;i<16;i++){const an=i*2.4,d=14+60*e;vxB(fx+Math.cos(an)*d,fy+Math.sin(an)*d,44+Math.sin(q*Math.PI)*(14+i%4*8)-q*40,3.4*g+.5,i%2?0xffe080:0xff8a2a,1)}return true}
  if(k==='fissure'){const L=f.len*Math.min(1,q*2.5),ca=Math.cos(f.a),sa=Math.sin(f.a),g=1-q*q;for(let d=14,i=0;d<L;d+=8,i++){const w=((i*7)%5-2)*3,x=f.x+ca*d-sa*w,y=f.y+sa*d+ca*w;vxB(x,y,.5,7.5*g+.5,i%2?0xffb040:0xfff0b0,1);for(const s of[-1,1])vxB(x-sa*s*(9+i%3*2),y+ca*s*(9+i%3*2),.4,(6+i%3)*g+.4,i%2?0x2a2220:0x4a3a30,0);
      if(!reduced&&i%2){const u=vxFr(q*2.2+i*.37);vxB(x,y,u*34,5*(1-u)*g+.4,u<.35?0xffe080:u<.7?0xff7a20:0xb02a14,1)}}return true}
  if(k==='sparks'){if(!reduced)for(let i=0;i<12;i++){const a=i*2.4,d=8+q*(34+i%4*8);vxB(f.x+Math.cos(a)*d,f.y+Math.sin(a)*d,26+Math.sin(q*Math.PI)*(8+i%3*8)-q*22,3.6*(1-q*q)+.4,i%3?0xff9a2a:0xfff0b0,1)}return true}
  if(k==='tankup'&&f.f!==1){const R=f.r*Math.min(1,q*2.5);vxWave(f.x,f.y,R,48,5.6*(1-q*q)+.5,0xff963c,0xffe8a0);return true}
  if(k==='shower'){vxRingFlat(f.x,f.y,f.r,'190,240,140',.6*al);if(!reduced)for(let i=0;i<22;i++){const u=(i*.37+q*2.2)%1,ax=f.x+Math.cos(i*2.4)*f.r*((i*.61)%1),ay=f.y+Math.sin(i*2.4)*f.r*.6*((i*.61)%1),z=120*(1-u);vxLine(ax,ay,z+12,0,0,1,1,1.6,1.6,0x8a6a40,0);vxB(ax,ay,z+4,1.6,0x8a6a40,0);vxB(ax,ay,z,2.2,0xe8e0c0,1);vxB(ax,ay,z+14,2.6,0xe8e8e0,1)}return true}
  if(k==='judgement'){const R=f.r*Math.min(1,q*2.5);vxRingFlat(f.x,f.y,R,'255,230,140',al);for(let i=0;i<8;i++){const an=i/8*TAU,x=f.x+Math.cos(an)*R*.85,y=f.y+Math.sin(an)*R*.85,h=60*al;for(let z=0;z<h;z+=6)vxB(x,y,z,4*(1-z/(h+1))+1,z<h*.5?0xffe178:0xfff6c8,1)}return true}
  /* (until 2027-01-02 these flames were asked for in vxBit, where neither ever comes, so nobody saw them; with the real fire off it stays so) */if((k==='flamewave'||k==='meteorhit')&&f.r&&vxReal()){vxBlaze(f);return false}
  if(k==='flamepillar'){vxId('f',k+vxAt(f));const H=180*Math.min(1,q*3),w=f.r*.55*(1-q*.4);vxRingFlat(f.x,f.y,f.r*(.6+q*.5),fireCol(f,'255,140,40'),al);if(vxFl()){vxFlame(f.x,f.y,0,H*.92*(.4+.6*al),fireKind(f),'flare',0,{w:1.2});vxFlames(f.x,f.y,f.r*.6,7,H*.42*(.4+.6*al),fireKind(f));return true}for(let z=0;z<H;z+=8){const t=z/H;vxB(f.x+Math.sin(G.t*9+z)*w*.15,f.y,z,w*(1-t*.6),fireCol(f,t<.3?0xc83a1a:t<.7?0xff8a30:0xffe080),1)}return true}
  if(k==='pounce'){vxDots(f.x0,f.y0,20,f.x1,f.y1,20,10,2.6,0xffd26e,30);return true}
  /* the Beastmaster's spear thrust: a streak of light along the spear at hand height, coloured by the charge for the flurry */
  if(k==='thrust'){const L=f.len*Math.min(1,q*3.5),dx=Math.cos(f.a),dy=Math.sin(f.a),c=HEX(f.c||'255,240,200'),w=3.4*al+1;for(let d=16;d<L;d+=4.5)vxB(f.x+dx*d,f.y+dy*d,VX_HAND-w/2,w*(.45+.55*d/L),(d/4.5|0)%3?c:0xffffff,1);vxB(f.x+dx*(L+4),f.y+dy*(L+4),VX_HAND-2,4*al+.6,0xffffff,1);return true}
  /* the spirit wolf's bite: two rows of pale teeth closing on the enemy */
  if(k==='wolfbite'){const u=Math.min(1,q*2.2),gap=12*(1-u)+2,g=1-q*q;for(const s of[-1,1])for(let i=0;i<5;i++){const a=f.a+Math.PI/2+(i-2)*.4;vxB(f.x+Math.cos(a)*(i-2)*3.4,f.y+Math.sin(a)*(i-2)*3.4,24+s*gap,3*g+.5,i%2?0xe8faff:0x9fdcff,1)}return true}
  /* the spirit wolf rising: a ring on the ground and blue fire spiralling up where it forms */
  if(k==='wolfcall'){vxId('f',k+vxAt(f));const R=16+40*Math.min(1,q*1.6);vxRingFlat(f.x,f.y,R,'130,210,255',.8*al);if(vxFl())vxFlames(f.x,f.y,R*.7,reduced?3:7,52*(.35+.65*al)*Math.min(1,q*4),'frost');else if(!reduced)for(let i=0;i<26;i++){const v=(i/26+q*1.3)%1,an=i*2.4+q*7,r=22*(1-v*.7);vxB(f.x+Math.cos(an)*r,f.y+Math.sin(an)*r,v*64,(4.2*(1-v)+.8)*(.4+.6*al),i%4?0x8fd4ff:0xeefaff,1)}return true}
  if(k==='rope'){const u=Math.min(1,q*2),x1=f.x0+(f.x1-f.x0)*u,y1=f.y0+(f.y1-f.y0)*u;vxDots(f.x0,f.y0,26,x1,y1,26-VXU*u,6,1.8,0xc8aa6e,60*u);return true}
  if(k==='stomp'){vxCracks(f.x,f.y,f.r,q,10,0xff8c50,0x2a2a30);for(const k of[0,.22]){const w=clamp((q-k)/.7,0,1);if(w>0&&w<1)vxWave(f.x,f.y,24+(f.r-24)*w,52,7*(1-w)+.6,0xff965a,0xffffff)}vxRocks(f.x,f.y,f.r*.9,q,28,[0x6a6e78,0x44474f,0x8a5038]);return true}
  if(k==='redeye'){const D=f.len*Math.min(1,q/.42),ca=Math.cos(f.a),sa=Math.sin(f.a),b=1-Math.max(0,q-.42)/.58,st=VX_SPD.light?13:8;for(let d=10,i=0;d<D;d+=st,i++){const w=(vxFr(i*.618)-.5)*f.w*1.5,z=vxFr(G.t*2.2+i*.37),x=f.x+ca*d,y=f.y+sa*d;vxB(x,y,.4,(9+3*vxFr(i*.27))*b+.4,i%3?0xff5a20:0xffd070,1);vxB(x-sa*w,y+ca*w,reduced?1:z*30*b,(6*(1-z)+1)*b+.3,z<.3?0xffe0a0:i%2?0xff7a20:0xc02a10,1)}
    if(q<.5){const H=VX_EYE*vxBodyK(),x0=f.x+ca*10,y0=f.y+sa*10,o=q<.42?1:(.5-q)/.08,n=Math.max(4,Math.round(Math.hypot(D,H)/6));vxB(x0,y0,H-5,11*o,0xfff0d0,1);for(let i=0;i<n;i++){const u=i/n,x=x0+(f.x+ca*D-x0)*u,y=y0+(f.y+sa*D-y0)*u,z=H*(1-u);vxB(x,y,z-3,6.4*o,i%2?0xff4a28:0xffc0a0,1)}}return true}
  if(k==='raybeam'){const L=f.len*Math.min(1,q*4),w=6*al+2,dx=Math.cos(f.a),dy=Math.sin(f.a);for(let d=0;d<L;d+=5){vxB(f.x+dx*d,f.y+dy*d,VX_HAND-w/2,w,(d/5)%2?0x78ffe6:0xebfffa,1)}return true}
  if(k==='hose'){for(let i=0;i<14;i++){const u=((i*.37)%1)*q*1.4,sp=(i%5-2)*.12,d=30+u*150;vxB(f.x+Math.cos(f.a+sp)*d,f.y+Math.sin(f.a+sp)*d,24*(1-u*.8),4,0x96d7ff,1)}return true}
  /* The void grounds of the Voidwalker and the Void Empress you play (they were flat): a black floor sunk into the ground over the
     circle the rules use, an edge of light, and motes pulled in. voidarea is the quick attack, voidpop a shot's push, voidbolt a
     strike of Void Field, voidfield the field that holds enemies. */
  if(k==='voidarea'){const R=f.r*Math.min(1,.4+q*2),col=VXC(f.c||(f.tier>=3?'255,90,140':f.tier===2?'200,120,255':'150,110,255'));vxVoidFloor(f.x,f.y,R,al,f.c);
    const m=Math.max(16,Math.round(TAU*R/8));for(let i=0;i<m;i++){const a=i*TAU/m;vxB(f.x+Math.cos(a)*R,f.y+Math.sin(a)*R,.4,(i%4?4:5.6)*al+1,i%4?col:0xffffff,1)}
    for(let i=0;i<12;i++){const a=i/12*TAU+q*4,rr=R*(1-q*.7);vxB(f.x+Math.cos(a)*rr,f.y+Math.sin(a)*rr,6+Math.sin(q*9+i)*4,2.6*al+.4,0xe6d2ff,1)}return true}
  if(k==='voidpop'){const R=f.r*(.5+q*.6),m=Math.max(12,Math.round(TAU*R/7));vxVoidFloor(f.x,f.y,R*.5,al,f.c);for(let i=0;i<m;i++){const a=i*TAU/m;vxB(f.x+Math.cos(a)*R,f.y+Math.sin(a)*R,.4+q*5,2.6*al+.4,i%3?f.c?rgbHex(f.c):0xb478ff:0xe6d2ff,1)}return true}
  if(k==='voidbolt'){const u=Math.min(1,q*1.6),x0=f.x0,y0=f.y0+30,x1=f.x1,y1=f.y1+26,x=x0+(x1-x0)*u,y=y0+(y1-y0)*u,z=52-u*26;vxDots(x0,y0,52,x,y,z,7,2.6*al+.6,f.c?rgbHex(f.c):0xb478ff);
    vxB(x,y,z-4,8,0x9a50f8,1);vxB(x,y,z-2,4,0xf4e4ff,1);for(let i=0;i<6;i++){const a=i*TAU/6+G.t*8;vxB(x+Math.cos(a)*6.5,y+Math.sin(a)*6.5,z-1+Math.sin(a)*3,2.6,i%2?0xe0c0ff:0x5a20b0,1)}return true}
  if(k==='voidfield'){const R=f.r*Math.min(1,q*f.m*3),fade=Math.min(1,f.t*2);vxVoidFloor(f.x,f.y,R,fade,f.c);
    for(let j=0;j<3;j++){const a0=G.t*(1.2+j*.5)+j*2,r=R*(1-j*.12),m=Math.round(TAU*r/9*3.6/TAU);for(let i=0;i<m;i++){const a=a0+3.6*i/m;vxB(f.x+Math.cos(a)*r,f.y+Math.sin(a)*r,.6+j*1.5,(j?3:4)*fade+.4,f.c?j?rgbHex(f.c):0xe3c4ff:j?0x9a5af0:0xdcb4ff,1)}}
    if(!reduced)for(let i=0;i<18;i++){const u=vxFr(G.t*.5+i/18),an=i*2.4+G.t*(1.5+u*2),rr=R*(1-u)*.9;vxB(f.x+Math.cos(an)*rr,f.y+Math.sin(an)*rr,u*50,3*(1-u)+.8,i%3?0x6a3ad8:0xc080ff,1)}return true}
  if(k==='timefield'){const R=f.r*Math.min(1,q*2.5);vxTimeWall(f.x,f.y,R,0x70ddff);return false}
  return false}
/* rope tying an enemy: three loops around its body at their real heights */
function vxTied(e){const h=e.ah||60,R=(e.r||14)+4;for(let i=0;i<3;i++){const z=h*(.25+i*.18);for(let j=0;j<12;j++){const an=j*TAU/12+i;vxB(e.x+Math.cos(an)*R,e.y+Math.sin(an)*R,z,1.8,0xc8aa6e,0)}}}
/* ---- Phase 7: ultimates and combat feel ----
   Ultimate: while it plays, a wide ring of fire in the ultimate's colour burns round the feet, over a pool of light on the
   ground (a pillar of light stood on the hero until 2026-12-24, right in front of what he looked at); each of its three hits (ULT_HITS) sends a shockwave of blocks out to the ultimate's reach. Hit sparks are short
   starbursts of blocks at chest height (bigger on a critical hit), nova bursts are expanding rings of blocks, and a tank's shield links run at chest height
   to every ally it covers. Hit stop and screen shake come from the game and move the voxel camera too. */
function vxCombat(inView){const tm=G.t;
  for(const q of G.players)vxFinish(q);
  for(const q of G.players)if(q.bzk&&!(q.deadT>0)&&inView(q))bzShow(q,(x,y,z,s,c)=>{if(s>0)vxB(x,y,z,s,c,1)},(x,y,r,a,c1=HUNT_COL.ring,c2=HUNT_COL.light)=>{if(!(a>0))return;const n=Math.round(clamp(r*.45,14,reduced?36:72));for(let i=0;i<n;i++){const an=i*TAU/n;vxB(x+Math.cos(an)*r,y+Math.sin(an)*r,1,4.4*a+.6,i%4?c1:c2,(i%4?c1:c2)<0x202020?0:1)}});
  for(const q of G.players){if(q.deadT>0||q.respawnT>0||!inView(q))continue;
    if(q.ult){const u=q.ult,up0=VXU;VXU=q.fz||0;const col=VXC(u.col||'255,220,120'),k=clamp(u.t/ultLen(u),0,1),fade=k<.85?1:(1-k)/.15;
      vxSmall(q,()=>{vxFeet(q,1.6,1.4*fade,col,2);vxFeetLit(q,70,col,.5*fade)});
      VXU=up0;for(const h of ultHits(u)){const w=(u.t-h)/.45;if(w<0||w>=1)continue;const R=40+w*Math.min(ULT_RADIUS,520),n=48;for(let i=0;i<n;i++){const an=i*TAU/n;vxB(q.x+Math.cos(an)*R,q.y+Math.sin(an)*R,0,5*(1-w)+1.2,i%3?col:0xffffff,1)}}}
    if(q.tankPool>0&&q.abil&&q.abil.fx==='aegis'){const col=0xffe178;
      for(const o of G.players)if(o!==q&&!(o.deadT>0)&&dist(o,q)<TANK.r){vxDots(q.x,q.y,30,o.x,o.y,30,9,1.6,col);for(let j=0;j<10;j++){const an=j*TAU/10+tm*2;vxB(o.x+Math.cos(an)*16,o.y+Math.sin(an)*16,8+Math.sin(an*2+tm*4)*6,1.8,col,1)}}}}
  for(const f of G.fx){if(f.t<=0)continue;VXU=f.k==='spark'||f.k==='nova'?vxFloor(f.x,f.y+24):0;
    if(f.k==='spark'){const w=1-f.t/f.m,n=f.crit?8:5,R=4+w*(f.crit?22:14),gx=f.x,gy=f.y+24,hz=tpWant()?POVK.hand:24,col=VXC(f.c);for(let i=0;i<n;i++){const an=i*TAU/n+(f.a||0);vxB(gx+Math.cos(an)*R,gy+Math.sin(an)*R,hz+Math.sin(an*3)*R*.4,(f.crit?3:2.2)*(1-w)+.5,i%2?col:0xffffff,1)}}
    else if(f.k==='snipe')vxSnipe(f);
    else if(f.k==='shotland'){const w=1-f.t/f.m,n=VX_SPD.light?5:9;for(let i=0;i<n;i++){const an=i*2.4+f.x,r=(3+i%3*3)*(.4+w*1.6);if(f.w)vxRaw(f.x+Math.cos(an)*r*.7,f.y+Math.sin(an)*r*.7,Math.max(0,(34-i*2)*w*2.2-w*w*90),2.4*(1-w)+.5,i%2?0xe4f6ff:0xa8dcf0,0);else vxRaw(f.x+Math.cos(an)*r,f.y+Math.sin(an)*r,1+Math.sin(w*3.1)*(5+i%4*4),2.6*(1-w)+.4,i%3?0xb8a888:0x8a7a60,0)}
      if(f.w)for(let i=0;i<16;i++){const an=i*TAU/16;vxRaw(f.x+Math.cos(an)*(4+w*20),f.y+Math.sin(an)*(4+w*20),0,1.6*(1-w)+.3,0xd8f2ff,0)}}
    else if(f.k==='nova'&&!f.kit){const w=1-f.t/f.m,R=10+w*70,ny=f.y+(tpWant()?VX_CHEST:0),col=VXC(f.c||'200,160,255');for(let i=0;i<24;i++){const an=i*TAU/24;vxB(f.x+Math.cos(an)*R,ny+Math.sin(an)*R,2+w*6,3*(1-w)+.8,col,1)}}}
  VXU=0;vxKitPieces(inView)}
/* ---- The battle effects kit (VOXEL_CAMERA_PLAN B1, camera Phase 6, 2026-12-10). Ten reusable block pieces, drawing
   only, each started from a G.fx entry the rules push, so online players see them too (the server sends every G.fx entry).
   A piece takes {x, y, r, c (colour), by (the player who made it)} and u, 0 to 1 through its life.
   - Villain and boss effects come first: kinds the villain phases already draw (vxBossFx, vxFinDraw, vxSigFx, vxKitFx, the
     KO scenes) are never handed to the kit, and the kit never draws on a boss's own effects (VKIT_VILLAIN).
   - Readability: while a boss warns (a wind-up, an aimed line or a final attack), player pieces shrink to 60%; allies'
     pieces are 30% fainter than your own. The kit never shakes or flashes the screen; Reduced motion keeps pieces still.
   - Light voxel (phones) draws about half the blocks. ---- */
const VKIT_VILLAIN=new Set(['bossult','bossdie','finalfx','cyberGrid','hgAsh','hgHit','ko','kitdie','threadCut','ultStyle']);
const vkN=n=>Math.max(3,Math.round(n*(VX_SPD.light?.5:1)));
const vkEase=u=>1-(1-u)*(1-u);
function vkK(f){let k=1;const b=G.boss;if(b&&!b.dead&&(b.fin||b.wind>0||b.aimT>0||b.tel))k*=.6;if(f&&f.by!==undefined&&G.p&&f.by!==G.p.id)k*=.7;return k}
const VKIT={
  // a circle of runes drawing itself in, turning and glowing; enemy runes are always red
  rune(x,y,r,u,c,k){const sw=Math.min(1,u*3),n=vkN(40),spin=reduced?0:G.t*1.2,fade=u>.8?(1-u)/.2:1;
    for(let i=0;i<n*sw;i++){const an=i*TAU/n+spin;vxB(x+Math.cos(an)*r,y+Math.sin(an)*r,.6,2.6*k*fade+.4,i%5?c:0xffffff,1)}
    for(let i=0;i<vkN(24)*sw;i++){const an=-i*TAU/24-spin*1.4;vxB(x+Math.cos(an)*r*.72,y+Math.sin(an)*r*.72,.5,1.8*k*fade+.3,c,1)}
    for(let i=0;i<6;i++){const an=i*TAU/6+spin*.5,pu=reduced?.6:.5+.5*Math.sin(G.t*6+i);vxB(x+Math.cos(an)*r*.86,y+Math.sin(an)*r*.86,1,(3+2*pu)*k*fade*sw,0xffffff,1)}},
  // a beam from the sky with a hot shimmer at its base
  pillar(x,y,r,u,c,k){const w=(u<.15?u/.15:u>.7?(1-u)/.3:1)*k,top=240;for(let z=0;z<top;z+=7)vxB(x+(reduced?0:Math.sin(G.t*30+z)*1.2),y,z,(r*.22*w+1)*(1-z/top*.3),z%14?c:0xffffff,1);
    for(let i=0;i<vkN(14);i++){const an=i*TAU/14+G.t*3,j=reduced?0:vxFr(G.t*2+i/14)*8;vxB(x+Math.cos(an)*(r*.4+j),y+Math.sin(an)*(r*.4+j),2+j,2.4*w+.3,i%2?c:0xffffff,1)}},
  // a half sphere growing fast with a bright rim, then fading
  dome(x,y,r,u,c,k){const R=r*vkEase(Math.min(1,u*1.6)),f=(1-u)*k,rows=5;for(let j=0;j<rows;j++){const el=j/rows*Math.PI/2,rr=R*Math.cos(el),z=R*Math.sin(el)*.8,n=vkN(Math.max(6,Math.round(26*Math.cos(el))));
      for(let i=0;i<n;i++){const an=i*TAU/n+j*.3;vxB(x+Math.cos(an)*rr,y+Math.sin(an)*rr,z,(j?2.2:3.4)*f+.3,j?c:0xffffff,1)}}},
  // a flat ring rolling outward, kicking up dust
  ring(x,y,r,u,c,k){const R=10+(r-10)*vkEase(u),f=(1-u)*k,n=vkN(36);for(let i=0;i<n;i++){const an=i*TAU/n;vxB(x+Math.cos(an)*R,y+Math.sin(an)*R,.6,3.2*f+.4,i%4?c:0xffffff,1)}
    if(!reduced)for(let i=0;i<vkN(12);i++){const an=i*2.4,d=R*(.85+vxFr(i*.37)*.2);vxB(x+Math.cos(an)*d,y+Math.sin(an)*d,4+u*14*vxFr(i*.71),3*f+.4,0x9a8a74,0)}},
  // a spiral funnel moving along a line (a: its heading, len: how far it travels)
  tornado(x,y,r,u,c,k,a=0,len=0){const cx=x+Math.cos(a)*len*u,cy=y+Math.sin(a)*len*u,f=(u<.1?u/.1:u>.85?(1-u)/.15:1)*k,n=vkN(46),sp=reduced?0:G.t*9;
    for(let i=0;i<n;i++){const h=i/n,an=h*TAU*4+sp,rr=(8+h*r*.6)*f;vxB(cx+Math.cos(an)*rr,cy+Math.sin(an)*rr*.8,h*120,2.4*f+.4,i%3?c:0xffffff,1)}},
  // a crystal block grows round the spot, then shatters into shards
  ice(x,y,r,u,c,k){if(u<.75){const g=vkEase(Math.min(1,u/.35))*k;for(let i=0;i<7;i++){const an=i*TAU/7,d=r*.35;vxB(x+Math.cos(an)*d,y+Math.sin(an)*d,8+i%3*10*g,(7+i%2*4)*g+.4,i%2?0xbff0ff:0x8fe0ff,1)}vxB(x,y,22*g,13*g+.4,0xdcfcff,1)}
    else{const v=(u-.75)/.25;for(let i=0;i<vkN(12);i++){const an=i*2.4,d=r*.3+v*r*.9;vxB(x+Math.cos(an)*d,y+Math.sin(an)*d,20+Math.sin(v*Math.PI)*30-i%4*4,4*(1-v)*k+.4,i%2?0xdcfcff:0x8fe0ff,1)}}},
  // a falling rock with a trail, then a crater with flung rocks
  meteor(x,y,r,u,c,k){const fall=.4;if(u<fall){const v=u/fall,hx=x-120*(1-v),hz=300*(1-v);vxB(hx,y,hz,14*k,0x6a5040,0);for(let i=1;i<8;i++)vxB(hx-i*9,y,hz+i*18,(9-i)*k+.4,i%2?c:0xffd080,1)}
    else{const v=(u-fall)/(1-fall);vxCracks(x,y,r,v,8,c,0x2a2a30);vxRocks(x,y,r*.9,v,vkN(16),[0x6a6e78,0x44474f,0x8a5038]);VKIT.ring(x,y,r,v,c,k)}},
  // a large creature made of motes over a casting circle at the caster's feet
  summon(x,y,r,u,c,k){VKIT.rune(x,y,r*.6,u,c,k);const rise=vkEase(Math.min(1,u*2))*(u>.8?(1-u)/.2:1)*k,t=reduced?0:G.t;if(rise<=0)return;
    const P=[[0,0,40,18],[0,14,62,12],[0,22,80,9],[-26,0,58,10],[26,0,58,10],[-44,-4,70,6],[44,-4,70,6]];for(const [dx,dy,z,sz] of P)for(let i=0;i<vkN(5);i++){const an=i*TAU/5+t*2;vxB(x+dx*rise+Math.cos(an)*sz*.5,y+dy*.3+Math.sin(an)*sz*.3,z*rise+Math.sin(t*3+i)*3,sz*.35*rise+.4,i%2?c:0xffffff,1)}},
  // lightning jumping between points (pts: [[x,y],...])
  chain(pts,u,c,k){const f=(1-u)*k;for(let j=1;j<pts.length;j++){const [x0,y0]=pts[j-1],[x1,y1]=pts[j],d=Math.hypot(x1-x0,y1-y0),n=Math.max(3,Math.floor(d/12));
      for(let i=0;i<=n;i++){const v=i/n,jit=reduced?0:(vxFr(Math.sin(i*12.9+j*7+Math.floor(G.t*20))*43758)-.5)*14;vxB(x0+(x1-x0)*v-(y1-y0)/d*jit,y0+(y1-y0)*v+(x1-x0)/d*jit,26+jit*.5-(j>1?VXU:VXU*v),2.4*f+.4,i%2?c:0xffffff,1)}}},
  // a lasting patch with edge motes (fire, poison, frost, void)
  field(x,y,r,u,c,k){const f=(u<.1?u/.1:u>.85?(1-u)/.15:1)*k,n=vkN(26);for(let i=0;i<n;i++){const an=i*2.39996,d=r*Math.sqrt((i+.5)/n);vxB(x+Math.cos(an)*d,y+Math.sin(an)*d,.3,5*f+.4,i%3?c:0x000000|c>>1&0x7f7f7f,0)}
    if(!reduced)for(let i=0;i<vkN(14);i++){const an=i*TAU/14+G.t*.4,v=vxFr(G.t*.8+i/14);vxB(x+Math.cos(an)*r*.95,y+Math.sin(an)*r*.95,v*30,2.4*(1-v)*f+.3,c,1)}}
};
/* the kit pieces for effects the rules already push that had no block drawing (hero side only) */
const VKIT_MAP={
  shieldslam:f=>[['ring',f.x,f.y,f.r,0xffe178],['dome',f.x,f.y,f.r*.35,0xffe178]],
  flamewave:f=>[['ring',f.x,f.y,f.r,fireCol(f,0xff7a30)],['field',f.x,f.y,f.r*.45,fireCol(f,0xff5a20)]],
  meteorhit:f=>[['dome',f.x,f.y,f.r*.8,fireCol(f,0xff8c40)],['ring',f.x,f.y,f.r,fireCol(f,0xffb060)]],
  snare:f=>[['rune',f.x,f.y,f.r,0x7fe08a]],
  shieldFx:f=>[['dome',f.x,f.y+24,26,0x9bc5d5]],
  ram:f=>[['ring',f.x,f.y,70,0xff6040]],
  hooksweep:f=>[['ring',f.x,f.y,f.r,0xc8a070]],
  timefan:f=>[['rune',f.x,f.y,f.r*.5,0x70ddff]],
  rewind:f=>[['rune',f.x0,f.y0,30,0x70ddff],['rune',f.x1,f.y1,30,0x70ddff]],
  healLink:f=>[['chain',[[f.x,f.y],[f.x2,f.y2]],0x7fe08a]],
  soak:f=>[['field',f.x1,f.y1,34,0x5ab0ff]]
};
/* A long shot going home (farHit in game.js): the round goes through in a flash, a ring opens across its path, and splinters fly on the
   way it was going and fall; a kill throws more and farther. Everyone in the room sees it; it is bigger when it was yours. */
function vxSnipe(f){const u=clamp(1-f.t/f.m,0,1),own=f.by===(G.p&&(G.p.id||1)),k=(own?1:.7)*(f.ko?1.5:1),c=Math.cos(f.a),s=Math.sin(f.a),z=Math.max(8,f.z||20),g=1-u;
  if(u<.35){const w=1-u/.35;vxRaw(f.x,f.y,z-6*w*k,12*w*k,0xffffff,1);for(let i=1;i<9;i++)vxRaw(f.x+c*i*7*k,f.y+s*i*7*k,z,(4-i*.4)*w*k,i%2?0xfff0b0:0xffc860,1)}
  const R=(8+30*vkEase(u))*k,n=vkN(22);for(let i=0;i<n;i++){const q=i*TAU/n;vxRaw(f.x-s*Math.cos(q)*R,f.y+c*Math.cos(q)*R,Math.max(.5,z+Math.sin(q)*R*.8),2.6*g*k+.3,i%3?0xffd870:0xffffff,1)}
  if(!reduced)for(let i=0;i<vkN(f.ko?20:12);i++){const a=f.a+(vxFr(i*.37+.1)-.5)*1.1,v=(90+vxFr(i*.61)*130)*k,t=u*.6,zz=z+(40+vxFr(i*.23)*90)*t-330*t*t;vxRaw(f.x+Math.cos(a)*v*t,f.y+Math.sin(a)*v*t,Math.max(0,zz),(3.4-i%3)*g*k+.4,i%3===0?0xffffff:i%3===1?0xffc860:0xd05040,i%3<2)}}
/* camera Phase 7: a minion's block body breaks into 6 to 20 blocks flung along the last hit, gone in 1.5 s */
function vxBreak(f){const u=clamp(1-f.t/f.m,0,1),g=1-u*u,n=VX_SPD.light?Math.ceil(f.n/2):f.n,cols=[0x6a5a4a,0x8a7a64,0x4a3e36,0xa08a70];
  for(let i=0;i<n;i++){const sp=(.6+vxFr(i*.618+f.x*.01)*.8)*(f.big?150:110),an=(f.a||0)+(vxFr(i*.37)-.5)*1.6,tt=u*1.5,z=Math.max(0,20+i%4*6+tt*(160+i%3*40)-tt*tt*420);
    vxB(f.x+Math.cos(an)*sp*Math.min(tt,.9),f.y+Math.sin(an)*sp*Math.min(tt,.9),z,(f.big?7:5)*g*(1-i%3*.15)+.4,cols[i%4],0)}}
function vxKitPieces(inView){for(const f of G.fx)if(f.k==='brk'&&f.t>0&&(!inView||inView(f)))vxBreak(f);for(const f of G.fx){if(!(f.t>0)||!(f.m>0)||VKIT_VILLAIN.has(f.k))continue;const u0=f.u0||0,u=u0+(1-u0)*clamp(1-f.t/f.m,0,1);
    let L=null;if(f.k==='kit'){if(!VKIT[f.p]||smHides(f))continue;L=[[f.p,f.x,f.y,f.r||40,typeof f.c==='number'?f.c:VXC(f.c)]];if(f.p==='chain')L=[['chain',f.pts||[[f.x,f.y],[f.x2,f.y2]],typeof f.c==='number'?f.c:VXC(f.c)]]}
    else if(VKIT_MAP[f.k])L=VKIT_MAP[f.k](f);if(!L)continue;
    const k=vkK(f);for(const P of L){const [n,a,b,c,d]=P;if(n==='chain'){VXU=vxFloor(a[0][0],a[0][1]);VKIT.chain(a,u,b,k);VXU=0;continue}VXU=vxFloor(a,b);if(inView&&!inView({x:a,y:b}))continue;VKIT[n](a,b,VXU?Math.min(c,60):c,u,d,k,f.a||0,f.len||0)}VXU=0}}
/* ---- Phase 8: around the hero ----
   Loot is built from blocks (potions and pills are turned, three/potions.js) and floats over a glowing pickup ring (items in their rarity colour stand in a column of
   light, weapons are the weapon itself turning in the air); names stand up on a card. Status shows on the body:
   stars circle a stunned head, webs wrap webbed legs, rust flakes off a rusting hero, Fast and Magic pills leave motes,
   and a carried canister or purifier is held up overhead. A downed hero lies with a pulsing glow and a revive ring that
   fills as a teammate brings them back. */
const LOOT_SHAPE={apple:'lootApple',berry:'lootBerry',mush:'lootMush',food:'lootFood',gold:'lootGold',potions:'lootPotion',fast:'lootFast',magic:'lootMagic',stamina:'lootStamina'};
/* Treasure chests and the secret stash's gun in blocks (owner request 2026-12-07): chests are block models whose lid swings
   back (three/voxel.js chest, chestS); the secret stash shines with a column of light, turning motes and sparkles; light
   rises from an open chest. The gun lies turning and pulsing in a ring of dark red flame. */
const vxHex=c=>parseInt(String(c||'#ffffff').slice(1),16);
function vxStash(l){const t=G.t,pul=reduced?.6:.5+.5*Math.sin(t*4);for(let z=0;z<130;z+=8)vxB(l.x,l.y,z+10,(5*(1-z/140)+1)*(.7+.3*pul),z%16?0xff5aa0:0xffc0e0,1);
  if(!reduced){for(let i=0;i<8;i++){const a=i*TAU/8+t*.6,r=24+6*pul;vxB(l.x+Math.cos(a)*r,l.y+Math.sin(a)*r,14+Math.sin(t*3+i)*4,2.2,i%2?0xffd070:0xff70b0,1)}for(let i=0;i<5;i++){const u=vxFr(t*.9+i/5);vxB(l.x+Math.sin(i*2.7+t)*16,l.y+Math.cos(i*1.9)*8,16+u*36,2*(1-u)+.5,0xffffff,1)}}}
function vxChest(l){const k=chestOpenK(l),fd=chestFade(l),sec=!!l.secret,L=CHEST_LOOK[l.tier]||CHEST_LOOK[0];
  W3.heroes.push(vxPropEntry(l,sec?'chestS':'chest',{key:'prop:chest'+(l.tier|0),cols:sec?undefined:{cb:vxHex(L.b),cd:vxHex(L.d),ct:vxHex(L.t),ch:vxHex(L.h),cg:vxHex(L.g||L.h)},face:l.f||Math.PI/2,size:(sec?1.25:1.1)*(.25+.75*fd),lid:-k*1.9}));
  if(sec&&!l.o)vxStash(l);if(k>0&&fd>.05&&!reduced)for(let i=0;i<6;i++){const u=vxFr(G.t*1.2+i/6);vxB(l.x+Math.sin(i*2.1)*7,l.y+Math.cos(i*1.7)*4,16+u*24,(3*(1-u)+.6)*k*fd,0xffe8a0,1)}return true}
function vxHellGun(l){vxId('g',l);const t=G.t,pul=reduced?.5:.5+.5*Math.sin(t*5);W3.heroes.push({kind:'wpn',key:'wpn:hellfire',wart:vxWeaponArt('hellfire',undefined,'#d9ac83'),x:l.x,y:l.y,z:8,size:1.9*(1+.07*pul)});
  for(let i=0;i<18;i++){const a=i*TAU/18+t*.8,r=20+pul*4;vxB(l.x+Math.cos(a)*r,l.y+Math.sin(a)*r,.6,2.4,i%3?0x8a1010:0xff4a1a,1)}
  if(vxFl())for(let i=0;i<5;i++){const a=i*TAU/5;vxFlame(l.x+Math.cos(a)*17,l.y+Math.sin(a)*17,0,i%2?26:34,'inferno',i%2?'dance':'flare',-i*.29)}
  else if(!reduced){for(let i=0;i<18;i++){const u=vxFr(t*1.3+i/18),a=i*TAU/18+t*.8,r=(i%2?20:14)*(1-u*.35);vxB(l.x+Math.cos(a)*r,l.y+Math.sin(a)*r,3+u*46,(i%2?5:6.5)*(1-u)+1,u<.25?0xffc060:u<.6?0xe83c14:0x6a0a0a,1)}for(let i=0;i<5;i++){const u=vxFr(t*.7+i/5);vxB(l.x+Math.sin(i*2.3+t)*8,l.y+Math.cos(i*1.7)*5,30+u*40,4*(1-u)+1,0x2a0c0c,0)}}
  const near=G.p&&dist(l,G.p)<HELLGUN.reach+40;vxLabel(l,HELLGUN.n+' · '+commas(l.ammo||0)+' rounds'+(near?(touchMode?' · Use: take':' · E: take'):''),62,'#ff7a4a');return true}
function vxLoot(l){if(!l||!l.kind)return false;if(l.kind==='chest')return vxChest(l);if(l.kind==='hgun')return vxHellGun(l);if(l.kind==='tbow'){W3.heroes.push({kind:'wpn',key:'wpn:bow',wart:vxWeaponArt('bow',undefined,'#d9ac83'),x:l.x,y:l.y,z:6+(l.fz||0),size:1.6});return true}const col=l.kind==='item'?RAR[l.item.rar].c:l.kind==='weapon'?'#f0c23c':l.kind==='gold'?'#e8c95c':l.kind==='potions'?'#ff6a7a':l.kind==='fast'?'#6fb4ff':l.kind==='food'?'#e8b070':l.kind==='stamina'?'#9be36a':'#c88cff';
  const pul=reduced?0:Math.sin(G.t*4+l.x*.01)*.5+.5;ctx.save();ctx.strokeStyle=col;ctx.globalAlpha=.45+.35*pul;ctx.lineWidth=2;ctx.beginPath();ctx.ellipse(l.x,l.y,12+pul*3,(12+pul*3)*.55,0,0,TAU);ctx.stroke();ctx.restore();
  if(l.kind==='weapon'){const sp=SPECS[G.p&&G.p.char]||{};W3.heroes.push({kind:'wpn',key:'wpn:'+l.w,wart:vxWeaponArt(l.w==='fists'?'fist':l.w,undefined,'#d9ac83'),x:l.x,y:l.y,z:6,size:1.6});
    if(!G.p.weapons.includes(l.w)){const W=WEAPONS[l.w];vxLabel(l,W.n+' (power '+W.p+')',40,'#f0c23c')}return true}
  if(l.kind==='item'){const c=parseInt(col.slice(1,7),16);W3.heroes.push(vxPropEntry(l,'lootGem',{key:'prop:gem'+l.item.rar,cols:{gem:c},face:0,size:1.2}));for(let z=0;z<54;z+=6)vxB(l.x,l.y,z,3*(1-z/60)+.6,c,1);vxLabel(l,l.item.name,72,col);return true}
  const shape=LOOT_SHAPE[l.fr]||LOOT_SHAPE[l.kind];if(!shape)return false;W3.heroes.push(vxPropEntry(l,shape,{face:0,size:POT_OF[l.kind]?1.15:1.3}));return true}
function vxStatus(p){if(p.deadT>0||p.respawnT>0)return;const tm=G.t,sz=(typeof abilSize==="function"?abilSize(p):1),top=80*sz;
  if(p.stunT>0&&!p.dz&&!p.zz&&!perkOn(p,'FrostGlobe'))for(let i=0;i<5;i++){const a=i*TAU/5+tm*4;vxB(p.x+Math.cos(a)*12,p.y+Math.sin(a)*12,top+Math.sin(a*2+tm*6)*2,2.6,i%2?0xfff080:0xffffff,1)}
  if(p.webT>0)for(let j=0;j<2;j++)for(let i=0;i<10;i++){const a=i*TAU/10+j*.3;vxB(p.x+Math.cos(a)*(12-j*2),p.y+Math.sin(a)*(12-j*2),4+j*8+((i+j)%2)*2,1.6,0xe6e6c8,0)}
  if((p.rust||0)+(p.fieldRust||0)>0&&!reduced)for(let i=0;i<5;i++){const u=vxFr(tm*.8+i/5),a=i*2.4;vxB(p.x+Math.cos(a)*10,p.y+Math.sin(a)*10,2+u*10,2*(1-u)+.6,0xd2823c,0)}
  if(p.fastT>0&&!reduced)for(let i=0;i<3;i++){const u=vxFr(tm*2+i/3);vxB(p.x-Math.cos(p.moveA||0)*u*20,p.y-Math.sin(p.moveA||0)*u*20,2+i*4,2*(1-u)+.5,0x6fb4ff,1)}
  if(p.magicT>0&&!reduced)for(let i=0;i<4;i++){const a=i*TAU/4+tm*3;vxB(p.x+Math.cos(a)*16,p.y+Math.sin(a)*16,4+Math.sin(tm*4+i)*2,2,0xc88cff,1)}
  if(p.carry&&(p.carry.kind==='canister'||p.carry.kind==='purifier'||p.carry.kind==='lantern'))W3.heroes.push(vxPropEntry(p,p.carry.kind,{key:'carry:'+(p.id||1),z:top+4,size:.9,face:0}))}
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
/* What the picture remembers about an enemy between frames: which way it really moves, how far along its stride is, and when its
   wind-up, hit or cast began. Works the same online, where only the plain fields arrive. Never read by the rules. */
const VX_FOE=new WeakMap(),VX_HIT=.4,VX_READY=.5;let vxFoeUid=0;
function vxFoeMind(e){const t=G.t;let s=VX_FOE.get(e);if(!s||t<s.t-.5){s={uid:++vxFoeUid,x:e.x,y:e.y,t,a:e.ang||0,vx:0,vy:0,ph:e.ph||0,sp:0,wd:0,wm:1,hit:-9,as:0,ct:0,cm:.3,busy:-9,n:0};VX_FOE.set(e,s)}
  const dt=t-s.t;if(dt>0){const dx=e.x-s.x,dy=e.y-s.y,d=Math.hypot(dx,dy),k=Math.min(1,dt*10),ok=d<70;s.x=e.x;s.y=e.y;s.t=t;s.sp+=((ok&&e.moving?d/dt:0)-s.sp)*Math.min(1,dt*7);
    if(e.moving&&ok&&Math.abs(e.kx||0)+Math.abs(e.ky||0)<30){s.vx+=(dx/dt-s.vx)*k;s.vy+=(dy/dt-s.vy)*k;if(Math.hypot(s.vx,s.vy)>8)s.a=Math.atan2(s.vy,s.vx);s.ph+=d*TAU/(s.sp>95?76:54)}}
  const wd=Math.max(0,e.wind||0),as=e.atkShow||0,ct=e.castT||0;if(wd>s.wd+.01)s.wm=wd;s.wd=wd;
  if(as>s.as+.01||(ct>s.ct+.01&&ct<=.35&&!(e.healWind>0))){s.hit=t;s.n++}s.as=as;if(ct>s.ct+.01)s.cm=ct;s.ct=ct;
  // what it is doing: act, and how far along that is (u, 0 to 1). A shooter or caster has no wind-up in the rules, so it gets ready just before its next shot is due
  const mv=e.mv,kit=mv&&(KIT[mv.key]||{})[mv.id],far=e.a&&!e.a.melee&&!e.vill,next=far?e.cd!==undefined?e.cd:(e.a.atk||2)-(t-s.hit):9;let act=null,u=0;
  if(kit){const q=clamp(mv.t/mv.dur,0,1),h=kit.hits[0];if(mv.id==='special'){act='cast';u=q}else if(q<h){act='wind';u=q/h}else{act='hit';u=(q-h)/(1-h)}}
  else if(e.scaredT>0)act='scared';else if(e.stunT>0)act='stun';else if(ct>0&&(s.cm>.35||e.healWind>0)){act='cast';u=1-ct/s.cm}else if(wd>0){act='wind';u=1-wd/s.wm}
  else if(t-s.hit<VX_HIT){act='hit';u=(t-s.hit)/VX_HIT}else if(far&&e.aware&&next<VX_READY&&next>-1.2){act='wind';u=1-Math.max(0,next)/VX_READY}
  s.act=act;s.u=clamp(u,0,1);if(act==='cast'||act==='wind'||act==='hit'||e.guarding)s.busy=t;return s}
/* A villain faces the way it walks, and turns to you to wind up, strike, aim, cast or guard */
function vxFoeFace(e,s){if(e.mv&&e.mv.key==='necro'&&e.mv.id==='special')return s.face=vxFacing(e,e.mv.side>0?0:Math.PI,false);// his beam runs straight left or right
  const held=e.stunT>0||e.scaredT>0||e.frozenT>0||e.tiedT>0||e.voidT>0;if(held&&s.face!==undefined)return s.face;return s.face=vxFacing(e,e.moving&&G.t-s.busy>.3?s.a:e.ang||0,false)}
/* an opponent in a match: no gold outline through a wall gives them away */
const vxRival=p=>!!(G.pvp&&G.p&&p!==G.p&&p.tm!==G.p.tm);
const vxFoeKey=e=>(e.shade||e.sh?'shade:':'foe:')+e.name,vxFoeSize=e=>1.55*(e.elite?1.08:1);
/* how far above its feet a villain's head ends on screen, with its hat, hair, horns or crown (the camera looks down, so height counts less and the back of the head more) */
const vxFoeTop=e=>{const z=FX3.layer&&FX3.layer.voxTop&&FX3.layer.voxTop(vxFoeKey(e)),a=FX3.mod?FX3.mod.ISO_ELEV:.8;return((z||49)*Math.cos(a)+11*Math.sin(a))*vxFoeSize(e)+5+(jumpLift(jumpOf(e))*24-(typeof inWater==='function'&&inWater(e)?12:0))*Math.cos(a)};
/* Your double holds the weapon you held when it rose; everyone else has the one on their card */
const vxFoeArm=e=>{const sp=SPECS[e.name]||{},w=e.shade&&e.w||sp.w,wc=w===sp.w||w==='fists'&&sp.w==='fist'?sp.wc:undefined;return{w,wc,mine:w===sp.w||w===weaponOf(e.name)}};
function vxFoeOf(e){const sp=SPECS[e.name],W=vxFoeArm(e),hero=isHero(e.name),s=e.line?null:vxFoeMind(e),act=s&&s.act,u=s?s.u:0,held=e.frozenT>0||e.tiedT>0||e.voidT>0,hit=act==='hit',run=s&&e.moving&&(s.sp>95||e.retreat),jump=jumpOf(e);
  return{kind:e.name==='Detective'?'det':'rig',key:vxFoeKey(e),uid:s?s.uid:undefined,name:e.name,spec:sp,art:{head:vxHeadArt(e.name)},weapon:W.w,wc:W.wc,wart:vxWeaponArt(W.w,W.wc,sp.s),size:vxFoeSize(e),shade:!!e.shade,x:e.x,y:e.y,face:s?vxFoeFace(e,s):e.ang,moving:!!e.moving&&!held,
  atk:act==='wind'||hit,guard:!!e.guarding&&!e.moving,hit:e.flash>0?Math.min(.2,e.flash):0,dash:-1,dead:false,blink:false,jump,sink:typeof inWater==='function'&&!e.line&&inWater(e),foe:true,still:reduced||held,act:W.mine?act:null,u,n:s?s.n:0,ph:s?s.ph:undefined,
  anim:act==='cast'?'cast':act==='wind'||hit?'attack':act?hero||!W.mine?'hit':'idle':e.guarding&&!e.moving?'guard':jump>=0?'jump':e.moving?run?'run':'walk':'idle',f:u<.5?0:1,q:hit?u<.14?.3+u*1.5:Math.min(1,.5+(u-.14)*.8):.08,mk:vxMotionKind(W.w),walk:e.walk||0,sm:smRec(e.name,e)}}
/* a minion's life bar and marks, sharp over its head as a villain's are (they were part of its small picture, and unreadable) */
function vxMobTag(e){const z=FX3.layer.voxTop&&FX3.layer.voxTop('rig:'+e.name),a=FX3.mod.ISO_ELEV,up=((z||49)*Math.cos(a)+11*Math.sin(a))*1.55*(e.mob==='strong'?MINION_SIZE:1)+5+jumpLift(jumpOf(e))*24;
  W3.tags.push({o:e,up,min:.92,draw(){markUp=up;try{if(e.hp<e.maxHp||e.aware)enemyBar(e,e.mob==='strong'?44:34,e.y-up,4,e.mob==='strong'?'#e8c95c':'#e8463f');drawCombatMarker(e);drawTargetMark(e);if(e.title)drawStoryEliteTag(e)}finally{markUp=0}}})}
/* A villain on the stage: its body, its warnings on the ground, and its life bar and marks over its head, always in front of it */
function vxFoeDraw(e){const h=vxFoeOf(e),s=VX_FOE.get(e),up=vxFoeTop(e);W3.heroes.push(h);foeGround(e,e.wind>0?s.u:0);if(h.sink)vxWade(e);vxSmall(e,()=>{vxFoeHit(e,s);vxFoeBlow(e,s);if(e.shade)vxShadeSmoke(e)});
  if(e.mv&&e.vill)vxKitFx(e,e.mv);
  W3.tags.push({o:e,up,min:.92,draw(){markUp=up;try{if(e.hp<e.maxHp||e.aware)if(e.vill)enemyBar(e,56,e.y-up,5,'#ff4a6a');else enemyBar(e,e.r*2.8,e.y-up,4,e.elite?'#e8c95c':'#e8463f');drawCombatMarker(e);drawTargetMark(e);if(e.title)drawStoryEliteTag(e);if(e.shade)shadeGems(e,e.y-up-30)}finally{markUp=0}}})}
/* The ten stage bosses in blocks (VOXEL_VILLAINS_PLAN Phases 7 and 8, three/bosses.js). The body is posed from the boss as the rules leave it;
   drawBoss still paints its warnings on the ground, without the picture, its shadow or the back eye's glow. The combat mark sits
   over its head, and the last way each boss faced is kept for its death (the bossdie effect has only a left or right). */
const VX_BOSS_FACE=new Map();
const vxBoss=e=>vxCast('bosses')&&!!(FX3.mod&&FX3.mod.BOSS_BLOCKS&&FX3.mod.BOSS_BLOCKS.has(e.art));
/* Phase 8 adds: side (the Flesh Amalgam's two bodies, the second with its own body), down (a downed body), reach (how far the
   one it grabs or hooks stands, for the stretching arm and the hook's chain), over (the Cyber Dread overheated), open (the
   Void Weaver's guard opened by a cut thread) and tailCut (the Dread's tail, which no rule cuts yet) */
/* The final attack for the block body (Phase 9B): fin 0 while a beat's warning fills (or the opening scene), 1 from the blow; fq how
   far along; fk the beat (FIN in game.js); rel the rest after an active beat, when the body eases back */
function vxFinOf(e){const f=e.act==='final'&&e.fin;if(!f)return{fin:-1};const T=f.T||1,a=e.actT||0,el=T-a;
  if(f.b<0||f.ph===0)return{fin:0,fq:clamp(1-a/T,0,1),fk:f.b<0?'scene':f.k};return{fin:1,fq:f.rel?clamp(1-el/.6,0,1):clamp(el/.9,0,1),fk:f.k,rel:!!f.rel}}
/* how many times larger a stage boss is drawn (STAGES, big); in the row of all ten they keep their first size */
const BOSS_BIG={},vxBig=e=>{const n=e.art;if(BOSS_BIG[n]===undefined){const s=STAGES.find(q=>q.boss===n);BOSS_BIG[n]=s&&s.big||1}return e.line?1:BOSS_BIG[n]};
function vxBossOf(e){const face=vxFacing(e,e.ang||0,false),two=e.fleshSide===2;if(!e.line&&!two)VX_BOSS_FACE.set(e.art,face);
  const tid=e.act==='fleshGrasp'?e.graspId:e.act==='ghoulHook'?e.hookId:0,tq=tid&&G.players.find(q=>(q.id||1)===tid);
  return{kind:'boss',key:'boss:'+e.art,uid:'boss:'+e.art+(two?':2':''),art:e.art,x:e.x,y:e.y,face,size:(e.fleshSplit?.84:1)*vxBig(e),act:e.act,actT:e.actT||0,tel:e.tel&&e.tel.dur?{k:e.tel.k,dur:e.tel.dur}:null,moving:!!e.moving,
    flash:e.flash||0,recoil:e.recoil||0,stag:e.staggerT||0,phase:e.phase||0,buried:!!e.buried,eyeT:e.eyeT||0,eyeA:e.eyeA||0,ghost:(e.ghostT||0)>0,...vxFinOf(e),still:reduced,blob:(e.r||30)+8,sink:typeof inWater==='function'&&!e.line&&inWater(e),
    side:e.fleshSplit?e.fleshSide||0:0,down:!!e.fleshDown,reach:tq?Math.hypot(tq.x-e.x,tq.y-e.y):0,over:!!e.overheat,open:e.guardOpen||0,tailCut:!!e.tailCut}}
const vxBossTop=e=>{const z=FX3.layer&&FX3.layer.voxTop&&FX3.layer.voxTop('boss:'+e.art),a=FX3.mod?FX3.mod.ISO_ELEV:.8;return(z?z*vxBig(e):e.ah||100)*Math.cos(a)+11*Math.sin(a)+8};
function vxBossDraw(e){const top=vxBossTop(e),t=G.t;W3.heroes.push(vxBossOf(e));W3.skip={boss:e};try{drawBoss(e)}finally{W3.skip=null}
  // a guard break: stars round its head; rising and bursting out of the ground throw up earth
  if(e.staggerT>0&&!reduced)for(let i=0;i<7;i++){const a=i*TAU/7+t*4;vxB(e.x+Math.cos(a)*(e.r*.8),e.y+Math.sin(a)*(e.r*.8),top*.95+Math.sin(a*2+t*5)*2,i%2?3:4.4,i%2?0xffffff:0xffe860,1)}
  const dig=e.act==='rise'?clamp(1-e.actT/.95,0,1):e.act==='burrow'?clamp(1-e.actT/1.1,0,1):e.act==='erupt'&&e.tel?clamp(1-e.actT/e.tel.dur,0,1):-1;
  if(dig>=0&&!reduced)for(let i=0;i<16;i++){const u=vxFr(t*1.8+i/16),a=i*2.4+t,R=e.r*(.5+u*.9);vxB(e.x+Math.cos(a)*R,e.y+Math.sin(a)*R,Math.sin(u*Math.PI)*22*(.5+dig),5*(1-u)+1.2,i%3?0x6a5a48:0x8a7a62,0)}
  vxBossFx(e);W3.tags.push({o:e,kind:'boss',up:top,min:.92,draw(){markUp=top;try{drawCombatMarker(e);drawTargetMark(e)}finally{markUp=0}}})}
/* Phase 9B: what a block boss throws up, read from the rules each frame (so it is the same online): dust where it charges, cracks
   and dust where a slam lands, shards from a nova, chunks that fall off it at each new phase, and its aura in blocks, which grows
   with each phase. The warnings stay painted on the ground (drawFinal, the tels); these only add to them */
const VX_BFX=new Map(),BFX_SLAM=new Set(['slam','sporeSlam','slam3','ghoulCleave']),BFX_NOVA=new Set(['nova','pulse','cyberGrid','toxicStorm']),BFX_RUN=new Set(['charge','chitinCharge']),
  BEAT_FX={drop:'crack',band:'crack',seed:'crack',crack:'crack',impale:'crack',swing:'dust',charge:'dust',bite:'dust',arms:'dust',storm:'shard',burst:'shard',plates:'shard',wave:'shard',overload:'shard',star:'shard',shell:'shard'},
  /* the body's own two colours, for the pieces that come off it */
  BFX_SHED={'Crystal Scurrier':[0x6834ac,0xb882f4],'Gloom Eye':[0x3a2c54,0x6a5590],'Banshee Phantasm':[0x6c80a0,0x93a7c4],'Chitin Horror':[0x3e4860,0x6c7c98],'Spore Brute':[0x4c4260,0x46a04c],
    'Flesh Amalgam':[0xa67e74,0xa42430],'Rusted Ghoul':[0x5c4c52,0x8c4a34],'Cyber Dread':[0x575261,0xb8323a],'Void Weaver':[0x3e2676,0x8a68c6],'Nameless King':[0x1c1a44,0xb8a8c0]},
  /* the aura of each boss (AURA in monsters.js) in blocks: s the style, n how many, two colours, z and r as parts of its height */
  BFX_AURA={'Crystal Scurrier':{s:'orbit',n:7,c:[0xc080ff,0xff70a0],z:.4,r:.55},'Gloom Eye':{s:'eyes',n:4,c:[0xf8f4e4,0xc25a6a],z:.5,r:.6},'Banshee Phantasm':{s:'rise',n:8,c:[0xc8f0ff,0xa8dce4],r:.45},
    'Chitin Horror':{s:'low',n:10,c:[0xe8463f,0x3a1820],r:.5},'Spore Brute':{s:'rise',n:10,c:[0x90e040,0xc8f080],r:.5},'Flesh Amalgam':{s:'ring',n:16,c:[0xa8302a,0xe8463f],z:.4,r:.6},
    'Rusted Ghoul':{s:'rise',n:9,c:[0xf0a040,0xff6a5f],r:.35},'Cyber Dread':{s:'arcs',n:3,c:[0x70e0c0,0xff6a5f],z:.45,r:.55},'Void Weaver':{s:'orbit',n:6,c:[0xc080ff,0xfcecff],z:.5,r:.62},
    'Nameless King':{s:'ring',n:12,c:[0xe8463f,0x3a1418],z:.45,r:.6}},
  vxHash=i=>vxFr(Math.sin(i*127.1+311.7)*43758.5453);
function vxBossFx(e){const t=G.t,bg=vxBig(e),bk=bg>1?1.9:1,H=(FX3.layer&&FX3.layer.voxTop&&FX3.layer.voxTop('boss:'+e.art)||0)*bg||e.ah||100,ph=e.phase||0;let s=VX_BFX.get(e.art);
  if(!s||t<s.t0)VX_BFX.set(e.art,s={act:e.act,ph,fp:-1,fb:-9,list:[],t0:t});s.t0=t;
  const f=e.act==='final'&&e.fin?e.fin:null,fp=f?f.ph:-1,fb=f?f.b:-9,A=AURA[e.art],c=A?A.c.split(',').reduce((v,x)=>v*256+(+x),0):0xe8463f,
    add=(k,dur,x,y,R)=>{if(s.list.length<12)s.list.push({k,t,dur,x,y,R})},fx=e.x+Math.cos(e.ang||0)*e.r*.6,fy=e.y+Math.sin(e.ang||0)*e.r*.6;
  if(e.act!==s.act){if(BFX_SLAM.has(s.act)){add('crack',1.6,fx,fy,e.r*2.2);add('dust',1,fx,fy,e.r*1.4)}if(BFX_NOVA.has(s.act))add('shard',1.1,e.x,e.y,e.r*3)}
  if(f&&fb>=0&&fb===s.fb&&s.fp===0&&fp>0){const k=BEAT_FX[f.k],z=f.z||{},sd=f.k==='seed'&&G.players.find(q=>(q.id||1)===z.id),
      at=f.k==='drop'&&z.s?z.s.map(([x,y])=>[x,y,70]):sd?[[sd.x,sd.y,110]]:[[e.x,e.y,e.r*2.6]];/* crystals fall on the spots, the seed bursts on its carrier */
    for(const [x,y,R] of at){if(k==='crack'){add('crack',1.6,x,y,R);add('dust',1,x,y,R*.6)}else if(k)add(k,1.1,x,y,k==='shard'?e.r*3:R*.6)}}
  if(ph>s.ph)add('shed',3,e.x,e.y,e.r);s.act=e.act;s.ph=ph;s.fp=fp;s.fb=fb;
  s.list=s.list.filter(o=>t-o.t<o.dur);const still=reduced;
  for(const o of s.list){const u=clamp((t-o.t)/o.dur,0,1),R=o.R;
    if(o.k==='crack'){const g=clamp(u/.12,0,1),fd=1-clamp((u-.6)/.4,0,1);for(let i=0;i<9;i++){const a=i*TAU/9+vxHash(i+o.t)*.5,L=R*(.6+.4*vxHash(i*3+o.t))*g;
      for(let d=10,j=0;d<L;d+=9,j++){const z=Math.sin(j*1.9+i)*3.5;vxB(o.x+Math.cos(a)*d-Math.sin(a)*z,o.y+Math.sin(a)*d+Math.cos(a)*z,.5,4.6*fd*(1-d/R*.4),0x1a1210,0);if(u<.5&&j%2)vxB(o.x+Math.cos(a)*d,o.y+Math.sin(a)*d,1.5,2.2*(1-u*2),c,1)}}}
    else if(o.k==='dust')for(let i=0;i<16;i++){const a=i*TAU/16+vxHash(i+o.t),rr=R*(.5+u*.9);vxB(o.x+Math.cos(a)*rr,o.y+Math.sin(a)*rr,3+u*26*(.6+.4*vxHash(i*7)),7*(1-u)+1,i%3?0x8a7a62:0xb0a184,0)}
    else if(o.k==='shard')for(let i=0;i<14;i++){const a=i*TAU/14+.3,rr=R*u*(.6+.4*vxHash(i*5+o.t)),z=Math.max(1,H*.4+90*u-140*u*u);vxB(o.x+Math.cos(a)*rr,o.y+Math.sin(a)*rr,z,5*(1-u*.6),i%2?c:0xffffff,1)}
    else if(o.k==='shed'){const cs=BFX_SHED[e.art]||[0x444444,0x888888],fl=clamp((t-o.t)/.55,0,1),fd=1-clamp((u-.75)/.25,0,1);for(let i=0;i<10;i++){const a=i*TAU/10+vxHash(i+o.t)*.6,z0=H*(.35+.4*vxHash(i*11)),d=R*(.5+1.1*fl*(.7+.3*vxHash(i*13)));
      vxB(o.x+Math.cos(a)*d,o.y+Math.sin(a)*d,Math.max(2,z0*(1-fl*fl))+(fl>=1?0:Math.sin(fl*Math.PI)*8),(5+3*vxHash(i*17))*fd,cs[i%2],0)}}}
  // dust behind a charge
  if(BFX_RUN.has(e.act)&&e.moving&&!still){const a=(e.ang||0)+Math.PI;for(let i=0;i<8;i++){const u=vxFr(t*2.2+i/8),d=e.r*.6+u*50,sd=(vxHash(i)-.5)*e.r;vxB(e.x+Math.cos(a)*d-Math.sin(a)*sd,e.y+Math.sin(a)*d+Math.cos(a)*sd,2+u*14,6*(1-u)+1,i%3?0x8a7a62:0xb0a184,0)}}
  // the aura: more of it and faster with each phase and in the final attack
  const B=BFX_AURA[e.art];if(!B||e.buried)return;const tk=bg>1?vxBodyK():1/* in third person everybody is drawn smaller, and so is what flies round a large one */,k=1+.4*ph+(f?.5:0),n=Math.round(B.n*Math.min(2,k)),tt=still?0:t*(f?1.6:1),R0=H*(B.r||.5)*tk,Z0=H*(B.z||.4)*tk;
  for(let i=0;i<n;i++){const q=i/n,a=q*TAU+tt*(B.s==='orbit'?1.6:.5);
    if(B.s==='orbit'){const x=e.x+Math.cos(a)*R0,y=e.y+Math.sin(a)*R0,z=Z0+Math.sin(tt*2+i)*5;vxB(x,y,z,5*bk*tk,B.c[i%2],1);vxB(x,y,z+4.5*bk*tk,3*bk*tk,B.c[i%2],1)}
    else if(B.s==='eyes'){const b=Math.sin(tt*3+i)>.85,x=e.x+Math.cos(a+i*1.6)*R0,y=e.y+Math.sin(a+i*1.6)*R0,z=Z0+Math.sin(tt*1.3+i)*H*.25;if(!b){vxB(x,y,z,6,B.c[0],1);vxB(x,y-1,z+.5,2.8,B.c[1],1)}}
    else if(B.s==='rise'){const u=vxFr(tt*.6+q),x=e.x+Math.sin(i*2.1+tt)*R0*(.6+.5*u),y=e.y+Math.cos(i*1.7+tt*.8)*R0*.6;vxB(x,y,u*H*1.1,(5.5-i%2*1.5)*(1-u)+.8,B.c[i%2],1)}
    else if(B.s==='low'){const fl=.5+.5*Math.sin(tt*6+i*1.7);vxB(e.x+Math.cos(a)*R0,e.y+Math.sin(a)*R0,2+fl*4,2.5+fl*2.5,B.c[i%2],i%2?0:1)}
    else if(B.s==='ring'){const fl=.5+.5*Math.sin(tt*6+i*1.7);vxB(e.x+Math.cos(q*TAU)*R0,e.y+Math.sin(q*TAU)*R0,Z0+fl*6,3+fl*3.5,B.c[i%2],i%2?0:1)}
    else if(B.s==='arcs')for(let j=0;j<6;j++){const b=tt*4+i*2.1+j*.18,x=e.x+Math.cos(b)*R0,y=e.y+Math.sin(b)*R0*.8;vxB(x,y,Z0+Math.sin(b*1.5)*H*.2,3.2-j*.35,B.c[i%2],1)}}}
/* A boss's death (the bossdie effect, 1.5 s): its body breaks up where it stood, facing the way it last faced */
function vxBossDie(f){if(!vxBoss(f))return false;const q=1-clamp(f.t/f.m,0,1),face=VX_BOSS_FACE.has(f.art)?VX_BOSS_FACE.get(f.art):f.fs<0?Math.PI:0;
  W3.heroes.push({kind:'boss',key:'boss:'+f.art,uid:'boss:'+f.art,art:f.art,x:f.x,y:f.y,face,size:vxBig(f),act:'die',die:q,still:reduced,blob:(f.ah||100)*.36*(1-q*.6)});return true}
/* The Shade: black and violet smoke in blocks rising off a darkened body, over a ring that breathes on the ground */
function vxShadeSmoke(e){const t=G.t+(e.ph||0),n=reduced?7:20,last=(e.lives||1)===1;for(let i=0;i<n;i++){const u=reduced?i/n:vxFr(t*.55+i/n),a=i*2.4+t*.6,R=(e.r||14)*.8+6+u*12;vxB(e.x+Math.cos(a)*R,e.y+Math.sin(a)*R,u*86,(8.5-i%3*1.6)*(1-u)+1,i%3?i%3===1?0x2a1440:0x5a2896:0x0c0614,0)}
  for(let i=0;i<22;i++){const a=i*TAU/22+(reduced?0:t*.5),R=(e.r||14)+14+(reduced?0:Math.sin(t*3)*2.4);vxB(e.x+Math.cos(a)*R,e.y+Math.sin(a)*R,.5,i%2?2.6:3.8,last?0xff5a7a:0x9650e6,1)}}
/* The moves of the Necromancer, Void Empress and Toxin Alchemist, where they really hit (strike() in game.js): the skull beam runs
   390 along the world's x, 44 to each side, and a close move reaches 112 all round. First the edge on the ground, then the blow. */
function vxKitFx(e,mv){const K=KIT[mv.key],M=K&&K[mv.id];if(!M)return;const q=clamp(mv.t/mv.dur,0,1),c=HEX(K.col),h=M.hits[0],t=G.t,on=q>=h,w=clamp(q/h,0,1),still=reduced;
  if(mv.id==='special'){const R=30+q*18;for(let i=0;i<16;i++){const a=i*TAU/16+(still?0:t*1.4);vxB(e.x+Math.cos(a)*R,e.y+Math.sin(a)*R,.5,i%4?3:4.6,i%4?c:0xffffff,1)}
    if(!still)for(let i=0;i<8;i++){const u=vxFr(t*1.1+i/8),a=i*2.4+t*2;vxB(e.x+Math.cos(a)*20,e.y+Math.sin(a)*20,u*vxLow(),4.4*(1-u)+.8,i%3?c:0xffffff,1)}
    if(mv.key==='void')vxVoidWaves(e,M,q,c,still);
    if(mv.key==='necro'){const s=mv.side||1,far=on?390:390*w,last=M.hits[M.hits.length-1]+.06,f=on?clamp((last-q)/.08,0,1):1;
      for(let d=16;d<far;d+=22)for(const y of[-50,38])vxB(e.x+s*d,e.y+y,.5,on?2.6:3.4,c,1);/* the edges of band(y+6,44) in game.js */
      if(on&&f>0){for(let i=0;i<24;i++){const d=22+i*15.6,b=(10+Math.sin(t*38+i*1.7)*2)*f;vxB(e.x+s*d,e.y-6,32-b/2,b,i%2?0xd8ffe8:0xffffff,1);const a=i*.8-(still?0:t*13),r=13+i*.75;vxB(e.x+s*d,e.y-6+Math.cos(a)*r,32+Math.sin(a)*Math.min(r,24)-2,5.4*f,c,1);vxB(e.x+s*d,e.y-6-Math.cos(a)*r,32-Math.sin(a)*Math.min(r,24)-2,5.4*f,0x2fae6a,1)}
        for(let i=0;i<3;i++){const d=40+vxFr(t*1.6+i/3)*330,y=e.y-6+Math.sin(t*9+i*2)*14,z=32+Math.cos(t*7+i*2)*10;vxB(e.x+s*d,y,z-5*f,10*f,0xe8e2ca,0);for(const k of[-1,1])vxB(e.x+s*(d+5),y+k*2.4,z-1,2.6*f,0x1a6a40,0)}}}}
  else if(mv.id==='moderate'&&mv.key!=='toxic'){const back=mv.key==='necro'?(mv.side||1):0;for(let i=0;i<40;i++){const a=i*TAU/40,x=Math.cos(a)*112,y=Math.sin(a)*112/1.2;if(back&&x*back<-22)continue;if(!on&&i/40>w)break;vxB(e.x+x,e.y+y,.5,on?4.6:3.2,i%5?c:0xffffff,1)}
    for(const hh of M.hits){const k=(q-hh)/.2;if(k<0||k>=1)continue;const f=1-k*k,R=26+k*88;for(let i=0;i<28;i++){const a=i*TAU/28+k*1.2,x=Math.cos(a)*R;if(back&&x*back<-22)continue;vxB(e.x+x,e.y+Math.sin(a)*R/1.2,10+Math.sin(k*3.1)*22-3*f,(mv.key==='void'&&i%2?9:6)*f+.6,mv.key==='void'&&i%2?0x0b0614:i%3?c:0xffffff,mv.key==='void'&&i%2?0:1)}}}
  else{const a0=e.ang||0,n=mv.id==='moderate'?13:9,arc=mv.id==='moderate'?1.5:1.05,R=mv.id==='moderate'?58:44;for(let i=0;i<n;i++){const u=i/(n-1),k=clamp(q*1.8,0,1);if(u>k)break;const a=a0-arc+2*arc*u,b=(3+3*u)*(1-q*.75);vxB(e.x+Math.cos(a)*R,e.y+Math.sin(a)*R,30-b/2,b+.4,i>n-3?0xffffff:c,1)}}}
/* The Void Empress's special in blocks (it used to be a flat ring): each hit of M.hits reaches 70 + 48 more each time, measured
   from her feet like strike() in game.js. Before the first, the first edge glows on the ground and dots mark the furthest reach;
   each hit sends a short wall of void out to its edge and leaves a glowing scar; the next edge lights up just before it lands. */
function vxVoidWaves(e,M,q,c,still){const H=M.hits,R=i=>VOID_RING.r0+i*VOID_RING.step,far=R(H.length-1),t=G.t;let n=0;while(n<H.length&&q>=H[n])n++;
  const ring=(r,z,s,col,glow,step,spin)=>{const m=Math.max(10,Math.round(TAU*r/step));for(let i=0;i<m;i++){const a=i*TAU/m+spin;vxB(e.x+Math.cos(a)*r,e.y+Math.sin(a)*r,z,s,typeof col==='function'?col(i):col,glow)}};
  if(q>.12&&n<H.length){const f=Math.min(1,(q-.12)/.12);ring(far,.4,1.6*f+.3,i=>i%3?c:0x6a3ad8,1,26,still?0:-t*.25)}
  if(n<H.length){const lead=H[n]-(n?H[n]-H[n-1]:H[0]),k=clamp((q-lead)/(H[n]-lead),0,1),pulse=still?1:.75+.25*Math.sin(t*22);
    if(k>0)ring(R(n),.4,(2+k*2.4)*pulse,i=>i%4?c:0xffffff,1,13,still?0:t*.6)}
  for(let i=0;i<n;i++){const w=(q-H[i])/.09,r1=R(i),r0=i?R(i-1):26;
    if(w<1){const r=r0+(r1-r0)*Math.min(1,w*1.3),f=1-w*w,m=Math.max(16,Math.round(TAU*r/11));
      for(let j=0;j<m;j++){const a=j*TAU/m+i*.4,x=e.x+Math.cos(a)*r,y=e.y+Math.sin(a)*r,h=(9+(j%3)*4)*f;vxB(x,y,0,9*f+1.2,0x0b0614,0);vxB(x,y,8*f,7.5*f+.8,j%2?c:0x6a3ad8,1);vxB(x,y,8*f+h,4.4*f+.5,j%2?0x3a1868:c,j%2?0:1);if(j%2===0)vxB(x+Math.cos(a)*6,y+Math.sin(a)*6,10*f+h*1.4,2.8*f+.4,0xffffff,1)}}
    else if(i===n-1||w<2.2){const f=i===n-1?1:clamp(2.2-w,0,1);ring(r1,.3,2.2*f+.4,j=>j%5?0x6a3ad8:c,1,17,0)}}
  if(n&&!still){const r=R(n-1);for(let i=0;i<18;i++){const u=vxFr(t*.7+i/18),a=i*2.4+t*.4,d=r*Math.sqrt(vxFr(i*.618+.2));vxB(e.x+Math.cos(a)*d,e.y+Math.sin(a)*d,u*30,3.4*(1-u)+.6,i%3?0x2a1048:c,i%3?0:1)}}}
/* A villain's blow in the air, over the ground it covers (the same reach and width as the warning): k runs 0 to 1 over .32 s */
const VX_BLOW={
 'Blood Reaper':['sweep',0xff3a48,0xc8cdd6],'Shadow Monarch':['sweep',0xa84af0,0x2c2240],'Mirror Jester':['spin',0xe058a0,0xf4fcff],'Demon Knight':['chop',0xff8a2a,0xffe080],'Ash Shaman':['chop',0xff6a20,0xffc050],'Soul Forger':['slam',0xff9a2a,0xffd478],
 'Mecha Tyrant':['punch',0xffa080,0xe8e4dc],'Deep Siren':['thrust',0x6fe0c0,0xd4e4f4],'Plague Doctor':['thrust',0x4af070,0xe0e6f0],'Cyber Priest':['cross',0x5af0e0,0xd8fffa]};
const VX_BLOW_K={heavy:'slam',thrust:'thrust',punch:'punch',bash:'punch',guardsword:'sweep',swing:'sweep'};
const vxBlowOf=(name,w,mine)=>{if(mine&&VX_BLOW[name])return VX_BLOW[name];const c=VX_SWING[w==='fist'?'fists':w]||0xe6f0ff;return[VX_BLOW_K[vxMotionKind(w)]||'sweep',c,0xffffff]};
function vxFoeBlow(e,s){if(!e.a||!e.a.melee||s.act!=='hit')return;const W=vxFoeArm(e),w=vxBlowOf(e.name,W.w,W.mine);const [kind,c,c2]=w,k=(G.t-s.hit)/.32,R=e.a.range+e.r+12,a=e.ang,ca=Math.cos(a),sa=Math.sin(a),px=-sa,py=ca;if(k>=1)return;const f=1-k*k;
  if(kind==='sweep'||kind==='spin'){const full=kind==='spin',arc=full?TAU:2.4,head=-arc/2+arc*Math.min(1,k*1.7),n=full?30:20;for(let i=0;i<n;i++){const q=head-i*(arc/n)*.72;if(q<-arc/2)break;const b=1-i/n,an=a+q,z=30-(full?0:6*q/arc);vxB(e.x+Math.cos(an)*R,e.y+Math.sin(an)*R,z-3*b*f,6.4*b*f+.6,i<4?0xffffff:c,1);if(i%2)vxB(e.x+Math.cos(an)*R*.82,e.y+Math.sin(an)*R*.82,z-2,4*b*f+.4,c2,1)}}
  else if(kind==='chop'){for(let i=0;i<9;i++){const d=14+i*(R-14)/8,u=Math.min(1,k*2.2);vxB(e.x+ca*d,e.y+sa*d,(1-u)*(54-i*2),(7-i*.3)*f+.6,i%2?c:c2,1)}for(let i=0;i<10;i++){const an=i*TAU/10,d=R*.75,r=k*20;vxB(e.x+ca*d+Math.cos(an)*r,e.y+sa*d+Math.sin(an)*r,k*16*(1-k)*3+(i%3)*3*k,4*f+.4,i%2?c:c2,1)}}
  else if(kind==='slam'){const x=e.x+ca*R*.7,y=e.y+sa*R*.7,r=8+k*30;for(let i=0;i<18;i++){const an=i*TAU/18;vxB(x+Math.cos(an)*r,y+Math.sin(an)*r,.5,5*f+.6,i%3?c:c2,1)}for(let i=0;i<9;i++){const an=i*2.4,d=k*24;vxB(x+Math.cos(an)*d,y+Math.sin(an)*d,Math.sin(k*3.1)*(12+i%4*5),5*f+.6,i%2?0x55504a:c,i%2?0:1)}}
  else if(kind==='punch'){const x=e.x+ca*R*.72,y=e.y+sa*R*.72,r=5+k*20;for(let i=0;i<14;i++){const an=i*TAU/14;vxB(x+px*Math.cos(an)*r,y+py*Math.cos(an)*r,28+Math.sin(an)*r,5*f+.5,i%2?c:0xffffff,1)}for(let i=0;i<5;i++)vxB(e.x-ca*(12+k*14)+px*(i-2)*5,e.y-sa*(12+k*14)+py*(i-2)*5,44+k*16,6*f+.6,c2,0)}
  else if(kind==='thrust'){for(let i=0;i<9;i++){const d=12+(R-6)*Math.min(1,k*2)*(1-i*.08);vxB(e.x+ca*d,e.y+sa*d,26,(6-i*.5)*f+.5,i<2?0xffffff:c,1)}for(let i=0;i<8;i++){const an=i*TAU/8,r=3+k*13;vxB(e.x+ca*R*.9+px*Math.cos(an)*r,e.y+sa*R*.9+py*Math.cos(an)*r,26+Math.sin(an)*r,3.4*f+.4,i%2?c2:c,1)}}
  else{const d=16+(R-10)*Math.min(1,k*1.8),x=e.x+ca*d,y=e.y+sa*d,z=28;for(let j=-2;j<=2;j++)vxB(x,y,z+j*5-2.5,5.4*f+.6,j?c:0xffffff,1);for(const q of[-2,-1,1,2])vxB(x+px*q*5,y+py*q*5,z-2.5,5.4*f+.6,c,1);for(let i=0;i<12;i++){const an=i*TAU/12+k*3,r=13+k*9;vxB(x+px*Math.cos(an)*r,y+py*Math.cos(an)*r,z+Math.sin(an)*r,2.4*f+.4,c2,1)}}}
/* rings on the water round someone wading */
function vxWade(e){if(reduced)return;for(let k=0;k<2;k++){const q=vxFr(G.t*.7+k/2+e.x*.01),R=12+q*13;for(let i=0;i<14;i++){const a=i*TAU/14;vxB(e.x+Math.cos(a)*R,e.y+Math.sin(a)*R,.4,2.2*(1-q)+.4,0xdcf0fa,0)}}}
/* A blow landing on a villain: a burst of sparks at its chest */
function vxFoeHit(e,s){const fl=e.flash||0;if(fl>(s.fl||0)+.01){s.spark=G.t;s.sa=e.x*.7+G.t*9}s.fl=fl;const k=(G.t-(s.spark===undefined?-9:s.spark))/.16;if(reduced||k>=1)return;for(let i=0;i<8;i++){const a=s.sa+i*TAU/8,R=8+20*k;vxB(e.x+Math.cos(a)*R,e.y+Math.sin(a)*R,34+Math.sin(i*2.3)*10,4.2*(1-k)+.4,i%2?0xffc878:0xfff6d8,1)}}
/* What is wrong with an enemy, in blocks at its real height: stars when stunned, marks when scared, ice, rope, fire, a void bubble */
function vxFoeState(e){const bl=e.kind==='rival'&&!e.mob&&vxFoe(e),top=bl?vxFoeTop(e):(e.ah||60)*1.05+6,R=(e.r||14),t=G.t;
  const wait=e.tiedT>0?'Tied '+Math.ceil(e.tiedT)+'s':e.voidT>0?Math.ceil(e.voidT)+'s':e.frozenT>0&&e.tsBy?Math.ceil(e.frozenT)+'s':'';
  if(wait)W3.tags.push({o:e,own:1,up:top,min:.92,draw(){ctx.font='700 11px "Barlow","Helvetica Neue",Arial,sans-serif';ctx.textAlign='left';ctx.lineWidth=3;ctx.strokeStyle='rgba(20,13,7,.9)';const x=e.x+R*1.4+7,y=e.y-top+6;ctx.strokeText(wait,x,y);ctx.fillStyle=e.tiedT>0?'#e8d4a8':e.voidT>0?'#d8b8ff':'#9ff0ff';ctx.fillText(wait,x,y)}});
  // annoyed and hunting (e.annoy, AI.mad): a red anger mark over its head that throbs
  if(e.annoy&&!(e.stunT>0)){const s=1+(reduced?0:Math.max(0,Math.sin(t*9))*.35),x=e.x+R*.7,y=e.y,z=top+8;for(const [a,b] of [[-1,-1],[1,-1],[-1,1],[1,1]]){vxB(x+a*3.2*s,y,z+b*3.2*s,2.6*s,0xff3a2a,1);vxB(x+a*1.6*s,y,z+b*4.6*s,2*s,0xff3a2a,1);vxB(x+a*4.6*s,y,z+b*1.6*s,2*s,0xff3a2a,1)}}
  if(e.tiedT>0)vxTied(e);
  if(e.frozenT>0&&e.tsBy)for(let i=0;i<12;i++){const a=i*TAU/12;vxB(e.x+Math.cos(a)*(R+9),e.y+Math.sin(a)*(R+9),top*.45,i%3?2.4:4,i%3?0x70ddff:0xffffff,1)}
  if(e.frozenT>0&&!e.tsBy)for(let i=0;i<9;i++){const a=i*TAU/9+.2,h=top*(.3+i%3*.12);for(let z=0;z<h;z+=6)vxB(e.x+Math.cos(a)*(R+5-z*.12),e.y+Math.sin(a)*(R+5-z*.12),z,7-z/h*4.6,z>h*.6?0xffffff:(i+z)%2?0x8ad8ff:0xc0f0ff,1)}
  if(e.stunT>0&&!e.dz&&!(e.scaredT>0)&&e.kind==='rival')for(let i=0;i<5;i++){const a=i*TAU/5+(reduced?0:t*4.2);vxB(e.x+Math.cos(a)*(R+4),e.y+Math.sin(a)*(R+4),top-4+Math.sin(a*2+t*5)*1.6,i%2?2.6:3.6,i%2?0xffffff:0xffe860,1)}
  if(e.scaredT>0)for(const s of [-1,1]){const j=reduced?0:Math.sin(t*30+s)*1.2,x=e.x+s*5*Math.SQRT1_2+j,y=e.y-s*5*Math.SQRT1_2;for(let i=0;i<4;i++)vxB(x,y,top+6+i*2.8,3.1,0xd8b8ff,1);vxB(x,y,top+.6,3.1,0xd8b8ff,1)}
  if(e.slowT>0&&!(e.tiedT>0)&&!reduced)for(let i=0;i<10;i++){const a=i*TAU/10-t*.8;vxB(e.x+Math.cos(a)*(R+7),e.y+Math.sin(a)*(R+7),.5,2.4,0x78e6ff,1)}
  if(e.voidT>0){const h=top*.5;for(let j=0;j<5;j++){const la=(j-2)*.6,r=(R+13)*Math.cos(la),n=Math.max(6,Math.round(r*.7));for(let i=0;i<n;i++){const a=i*TAU/n+(reduced?0:t*(j%2?1:-1)*.9);vxB(e.x+Math.cos(a)*r,e.y+Math.sin(a)*r,h+Math.sin(la)*h*1.05,2.4,i%3?0x6a3ad8:0xd0a0ff,1)}}}
  // on fire: his flames climb the body
  if((e.hbT>0||e.blazeT>0)&&vxFl()){vxId('e',e);const n=e.kind==='boss'?7:4,hh=clamp(top*.55,24,78);for(let i=0;i<n;i++){const a=i*TAU/n+e.x*.01;vxFlame(e.x+Math.cos(a)*R*.8,e.y+Math.sin(a)*R*.8,top*(.05+.3*(i%2)),hh*(i%2?.72:1),foeFire(e),i%2?'dance':'sway',-i*.31,i%2?{rest:1}:{w:1.8})}return}
  if(e.hbT>0&&!reduced)for(let i=0,n=e.kind==='boss'?14:10;i<n;i++){const u=vxFr(t*2.3+i/n),a=i*2.1+t*2.4;vxB(e.x+Math.cos(a)*R*(1-u*.4),e.y+Math.sin(a)*R*(1-u*.4),top*.12+u*top*.8,5.2*(1-u)+.8,u<.25?0xffe8a0:u<.6?0xf04a14:0x7a0a0a,1)}
  if(e.blazeT>0&&!reduced)for(let i=0;i<9;i++){const u=vxFr(t*1.9+i/9),a=i*2.3+t*2;vxB(e.x+Math.cos(a)*R*(1-u*.5),e.y+Math.sin(a)*R*(1-u*.5),top*.15+u*top*.75,4.6*(1-u)+.8,fireCol(e,u<.3?0xfff0aa:u<.7?0xff8c28:0xc83214),1)}}
/* The shield of a guarding shield bearer: a curved wall of plates held out in front. It shows which side is covered. */
function vxShield(e){const R=e.r+12,n=9;for(let i=0;i<n;i++){const a=e.ang+(i/(n-1)-.5)*2.1,x=e.x+Math.cos(a)*R,y=e.y+Math.sin(a)*R,rim=i===0||i===n-1;for(let j=0;j<7;j++)vxB(x,y,6+j*6,6.4,rim||j===0||j===6?0x6f95a8:j===3&&i===4?0xf0d070:0x9bc5d5,0)}}
/* Beaten: the body falls on its back where it stood, lies there a moment and fades. The three villains with moves of their own lie there longer */
function vxKitKo(f){const n=Object.keys(KIT_OF).find(k=>KIT_OF[k]===f.key);return !!n&&vxCast('kits')&&vxKo({name:n,x:f.x,y:f.y,a:f.mir?Math.PI:0,t:f.m-f.t<.42?.7-(f.m-f.t):f.t<.28?f.t:.28,m:.7})}
function vxKo(f){const sp=SPECS[f.name];if(!sp||!vxCast(f.sh||isHero(f.name)?'shade':'villains'))return false;const u=1-clamp(f.t/f.m,0,1);W3.heroes.push({kind:f.name==='Detective'?'det':'rig',key:vxFoeKey(f),name:f.name,spec:sp,art:{head:vxHeadArt(f.name)},weapon:sp.w,wc:sp.wc,wart:vxWeaponArt(sp.w,sp.wc,sp.s),size:1.55*(f.fs||1),x:f.x,y:f.y,face:f.a===undefined?Math.PI/4:f.a,moving:false,atk:false,hit:u<.15?.2:0,dash:-1,dead:true,sm:smLies(f.name,clamp(u/.36,0,1)),getup:1-clamp(u/.36,0,.999),jump:-1,foe:true,shade:!!f.sh,still:true,anim:'idle',ghost:clamp(f.t/f.m/.4,0,1)});return true}
/* The upright effect layer: whatever a draw function paints around an actor (its sprite is swallowed when it has a block
   body) lands on one picture that stands up at the actor's feet facing the camera, so arcs, rings and glows stand too. */
function vxActor(e,draw,cw=200,ch=240,fy=200,body=true){
  let cv=W3.bossCv.get(e);if(!cv||cv.width!==cw||cv.height!==ch){cv=document.createElement('canvas');cv.width=cw;cv.height=ch;W3.bossCv.set(e,cv)}
  const g=cv.getContext('2d'),keep=ctx,b=W3.baking,sh=shadowTo;g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,cw,ch);g.imageSmoothingEnabled=false;g.setTransform(1,0,0,1,cw/2-e.x,fy-e.y);ctx=g;W3.baking=true;shadowTo=keep;
  try{draw(e)}finally{ctx=keep;W3.baking=b;shadowTo=sh}
  const l=e.x-cw/2,t=e.y-fy;W3.cards.push({canvas:cv,q:[l,t,l+cw,t,l+cw,t+ch,l,t+ch],footY:e.y,dynamic:true,body,z:e.fz||0});
}
