/* Pixel 3D maths that runs without a browser: palette, colour lookup, projection, wall faces.
   Run with: node test-three.mjs */
import assert from 'node:assert';
import {DAYRIM64,buildLut,lutLookup,nearest,hexToRgb} from '../three/palette.js';
import {obliqueMatrix,project,SHEAR} from '../three/world.js';
import {WALL_LOOK,landShape,buildLand} from '../three/land.js';
import {STAGE_THEMES,THEME_KEYS,themeFor} from '../three/stages.js';
import {TREE_KINDS,EXTRA_KINDS,scatterExtras,createScatter,waterBorders} from '../three/vegetation.js';
import {WEATHER} from '../three/vfx.js';
import {isoMatrix,isoProject,isoUnproject,isoScale,isoSpan,isoInView,ISO_TURN,ISO_ELEV,hullVoxels,PROP_SHAPES,HOUSE,VX_ATTACK} from '../three/voxel.js';
let n=0;const ok=(c,m)=>{assert.ok(c,m);n++;console.log('  ok  '+m)};

ok(DAYRIM64.length===64&&new Set(DAYRIM64).size===64,'DAYRIM-64 has 64 different colours');
ok(DAYRIM64.every((h,i)=>nearest(hexToRgb(h))===i),'every palette colour is its own nearest colour');
const lut=buildLut(),inPal=new Set(DAYRIM64.map(h=>hexToRgb(h).join(',')));
ok(DAYRIM64.every(h=>inPal.has(lutLookup(lut,hexToRgb(h)).join(','))),'the lookup table only ever returns palette colours');
const self=DAYRIM64.filter(h=>lutLookup(lut,hexToRgb(h)).join(',')===hexToRgb(h).join(',')).length;
ok(self>=56,'the lookup table keeps at least 56 of 64 palette colours exactly ('+self+')');

// The oblique camera must put ground points exactly where the 2D game draws them
const mul=(m,x,y,z)=>[m[0]*x+m[1]*y+m[2]*z+m[3],m[4]*x+m[5]*y+m[6]*z+m[7],m[8]*x+m[9]*y+m[10]*z+m[11]];
const W=980,H=560,zoom=1.5,cx=1200,cy=900,vw=W/zoom,vh=H/zoom,m=obliqueMatrix(cx,cy,vw,vh);
let worst=0;for(const [x,y] of [[cx,cy],[cx-300,cy+120],[cx+250,cy-160],[cx+10,cy+170]]){
  const c=mul(m,x,y,0),sx=(c[0]+1)/2*W,sy=(1-c[1])/2*H,p=project(x,y,0,cx,cy,W,H,zoom),q2d={x:W/2+(x-cx)*zoom,y:H/2+(y-cy)*zoom};
  worst=Math.max(worst,Math.hypot(sx-q2d.x,sy-q2d.y),Math.hypot(p.x-q2d.x,p.y-q2d.y))}
ok(worst<1,'ground points land on the same screen pixel as in 2D (within '+worst.toFixed(3)+' px)');
{const a=mul(m,cx,cy,0),b=mul(m,cx,cy,40);ok(Math.abs((b[1]-a[1])/2*H-40*SHEAR*zoom)<1e-6&&Math.abs(b[0]-a[0])<1e-9,'height rises straight up the screen at full size')}
{const back=mul(m,cx,cy-40,0)[2],front=mul(m,cx,cy+40,0)[2],high=mul(m,cx,cy,30)[2],low=mul(m,cx,cy,0)[2];
 ok(front<back,'things further south are nearer the camera');ok(high<low&&low-high<(back-front)/50,'height only nudges depth, so tall walls do not cover what stands in front')}

// Voxel preview (Stage 1 proof of concept): the isometric camera, aim and movement must agree with each other
{const s=isoScale(zoom),im=isoMatrix(cx,cy,W,H,s);let bad=0,back=0;
 for(const [x,y,z] of [[cx,cy,0],[cx-300,cy+120,0],[cx+250,cy-160,30],[cx+10,cy+170,60]]){const c=mul(im,x,y,z),p=isoProject(x,y,z,cx,cy,W,H,s);bad=Math.max(bad,Math.hypot((c[0]+1)/2*W-p.x,(1-c[1])/2*H-p.y))}
 ok(bad<1e-6,'the voxel camera draws points where its own screen maths says ('+bad.toExponential(1)+' px)');
 for(const [x,y,h] of [[cx+90,cy-40,0],[cx-200,cy+150,18],[cx+5,cy+5,40]]){const p=isoProject(x,y,h,cx,cy,W,H,s),q=isoUnproject(p.x,p.y,cx,cy,W,H,s,h);back=Math.max(back,Math.hypot(q.x-x,q.y-y))}
 ok(back<1e-6,'aiming at a screen point finds the same ground point back ('+back.toExponential(1)+')');
 const turn=(x,y)=>{const c=Math.cos(ISO_TURN),sn=Math.sin(ISO_TURN);return[x*c-y*sn,x*sn+y*c]},dirOn=(x,y)=>{const a=isoProject(cx,cy,0,cx,cy,W,H,s),b=isoProject(cx+x*50,cy+y*50,0,cx,cy,W,H,s);return Math.atan2(b.y-a.y,b.x-a.x)};
 const up=dirOn(...turn(0,-1)),right=dirOn(...turn(1,0)),down=dirOn(...turn(0,1)),left=dirOn(...turn(-1,0));
 ok(Math.abs(up+Math.PI/2)<1e-9&&Math.abs(right)<1e-9&&Math.abs(down-Math.PI/2)<1e-9&&Math.abs(Math.abs(left)-Math.PI)<1e-9,'with the voxel camera, W, D, S and A move up, right, down and left on screen');
 const area=(W/s)*(H/s)/Math.sin(ISO_ELEV);ok(Math.abs(area-vw*vh)/(vw*vh)<1e-9,'the voxel view shows the same ground area as the classic view');
 ok(mul(im,cx-30,cy-30,0)[2]>mul(im,cx+30,cy+30,0)[2]&&mul(im,cx,cy,40)[2]<mul(im,cx,cy,0)[2],'in the voxel view, things up the screen are farther and tall things are nearer');
 const span=isoSpan(W,H,s);let cover=true;for(const [px,py] of [[0,0],[W,0],[0,H],[W,H]]){const q=isoUnproject(px,py,cx,cy,W,H,s,0);if(Math.abs(q.x-cx)>span+1e-6||Math.abs(q.y-cy)>span+1e-6)cover=false}
 ok(cover&&isoInView(cx,cy,cx,cy,W,H,s)&&!isoInView(cx+span*2,cy,cx,cy,W,H,s),'the voxel ground layer covers every screen corner, and far things are culled')}

// Chibi art to voxels: a 4×4 square seen from the front (red) and side (green) becomes a 4×4×4 block, front red
{const w=8,h=8,img=(r,g,b)=>{const d=new Uint8ClampedArray(w*h*4);for(let y=2;y<6;y++)for(let x=2;x<6;x++){const i=(y*w+x)*4;d[i]=r;d[i+1]=g;d[i+2]=b;d[i+3]=255}return d};
 const v=hullVoxels({w,h,front:img(255,0,0),side:img(0,255,0),back:img(0,0,255),cx:4,sx:4,top:6,k:1}),n=v.list.length/4,cols=new Set();let front=0;
 for(let i=0;i<n;i++){const x=v.list[i*4],c=v.list[i*4+3];cols.add(c);if(x===1&&c===0xff0000)front++}
 ok(n===56,'the voxel builder keeps only the outside blocks of a solid shape ('+n+' of 64)');
 ok(front===16&&cols.has(0x0000ff)&&cols.has(0x00ff00),'front blocks take the front drawing, back and sides their own drawings')}

// Every stage has a complete, different look
ok(STAGE_THEMES.length===10&&STAGE_THEMES.every(t=>THEME_KEYS.every(k=>t[k]!==undefined)),'all 10 stages have a complete theme');
ok(new Set(STAGE_THEMES.map(t=>t.tree)).size===10,'each stage grows its own kind of tree');
ok(STAGE_THEMES.every(t=>TREE_KINDS.includes(t.tree)&&t.extras.every(([k])=>EXTRA_KINDS.includes(k))),'every tree and scenery kind a theme names exists');
const colours=STAGE_THEMES.flatMap(t=>[...t.canopy,...t.shrub,...t.grass,...t.flower,t.trunk,t.gnd,t.glow,t.ink,t.sun,t.sky,...Object.values(t.water)]);
ok(colours.every(h=>DAYRIM64.includes(h)),'theme colours are all DAYRIM-64 entries, so the palette keeps them exact');
ok(themeFor(1)===STAGE_THEMES[0]&&themeFor(10)===STAGE_THEMES[9]&&themeFor(99)===STAGE_THEMES[9],'stage numbers pick their theme');
{const MW=20,MH=20,N=MW*MH,map=new Uint8Array(N),ground=new Uint8Array(N);for(let i=0;i<N;i++){if(i%7===0)map[i]=1;if(i%MW>14)ground[i]=3}
 const st={map,ground,MW,MH,T:40},ex=scatterExtras(STAGE_THEMES[2],st,[{x:400,y:400,r:120}]);
 const tile=o=>(Math.floor(o.y/40))*MW+Math.floor(o.x/40);
 ok(ex.length>0&&ex.every(o=>!map[tile(o)]),'scattered scenery never lands on a wall');
 ok(ex.every(o=>Math.hypot(o.x-400,o.y-400)>120),'scattered scenery keeps the safehouse clear');
 ok(ex.filter(o=>o.t==='lily').every(o=>ground[tile(o)]===3),'lily pads only float on water');
 ok(JSON.stringify(ex)===JSON.stringify(scatterExtras(STAGE_THEMES[2],st,[{x:400,y:400,r:120}])),'scenery is placed the same way every time');
 for(const th of STAGE_THEMES){const kinds=['tree','shrub','grass','bush','crag','log','cobble','deck','rail','shore'].concat(th.extras.map(([k])=>k)),g=createScatter(th,kinds.map((k,i)=>({t:k,x:60+i*30,y:200,v:i%3})),{solid:null,glow:null});
   if(g.children.length<kinds.length)throw new Error(th.n+' built too little');g.userData.update(x=>x<300);const seen=g.userData.info();if(seen.drawn!==8||seen.items!==kinds.length)throw new Error('culling drew '+seen.drawn);g.userData.dispose()}
 ok(true,'every stage kit builds its trees, shrubs, grass and scenery, and only what is near the view is drawn')}

// The rounded landscape: ten different looks, hills only where the map blocks, open ground flat
{const looks=STAGE_THEMES.map(t=>WALL_LOOK[t.tree]);ok(looks.every(Boolean)&&new Set(looks.map(l=>JSON.stringify(l))).size===10,'every stage has its own kind of hill');
 const MW=12,MH=12,T=40,map=new Uint8Array(MW*MH);for(let y=3;y<8;y++)for(let x=3;x<8;x++)map[y*MW+x]=1;let bad=0,tall=0;
 for(const th of STAGE_THEMES){const s=landShape({map,MW,MH,T},th);for(let y=0;y<MH;y++)for(let x=0;x<MW;x++){const h=s.height((x+.5)*T,(y+.5)*T),near=x>1&&x<9&&y>1&&y<9;if(!near&&h>0)bad++;if(map[y*MW+x]){if(h<10||h>60)bad++;tall=Math.max(tall,h)}else if(h>0)bad++}}
 ok(!bad,'hills rise on every solid tile (10 to 60 high, tallest '+tall.toFixed(0)+') and nowhere else')}
// Borders: exactly on the edges where open ground or a bridge meets water, rails on bridges and stones on banks
{const MW=12,MH=9,T=40,map=new Uint8Array(MW*MH),ground=new Uint8Array(MW*MH);for(let x=0;x<MW;x++)for(let y=3;y<6;y++)ground[y*MW+x]=3;for(let y=3;y<6;y++)ground[y*MW+5]=ground[y*MW+6]=4;map[2*MW+1]=1;
 const b=waterBorders({map,ground,MW,MH,T}),rails=b.filter(o=>o.t==='rail'),shore=b.filter(o=>o.t==='shore'),at=(x,y)=>ground[Math.floor(y/T)*MW+Math.floor(x/T)];
 ok(b.filter(o=>o.t==='deck').length===6&&rails.length===6&&rails.every(o=>o.dy===0&&at(o.x,o.y)===4&&at(o.x+o.dx*8,o.y)===3),'a bridge has railings only along its sides, where it touches water, and none across its ends');
 ok(shore.length===2*(MW-2)-1&&shore.every(o=>at(o.x,o.y)===0&&at(o.x,o.y+o.dy*8)===3),'a bank has border stones on every edge that touches water')}
ok(['egg','pillar','pillarCracked','pillarDone','bell','bellRung','sporeVent','vent','coil','coilReady','scrap','spring','plate','generator'].every(k=>(PROP_SHAPES[k]||[]).length&&PROP_SHAPES[k].every(b=>b.length>=7&&b[0]>0&&b[1]>0&&b[2]>0)),'every stage objective has a voxel block model');
ok(Math.hypot(HOUSE.w/2+7,HOUSE.d/2+7)<150&&HOUSE.doorW<HOUSE.w/2&&HOUSE.doorH<HOUSE.wall&&HOUSE.wall%HOUSE.course===0,'the voxel haven house fits inside the clearing kept around the haven, with a door lower than its walls');
ok(HOUSE.stations.length===4&&['shop','weapons','gym','save'].every(k=>HOUSE.stations.some(o=>o.k===k))&&HOUSE.stations.every(o=>Math.abs(o.x)<HOUSE.w/2-8&&Math.abs(o.y)<HOUSE.d/2-8),'the haven house has its shop, weapons, training and save stations inside its walls (inside the house counts as at the haven)');
ok(Object.values(VX_ATTACK).every(k=>k.f.length===5&&k.b.length===5&&[...k.f,...k.b,k.lean].every(Number.isFinite))&&['punch','shoot','swing','heavy','thrust','throw'].every(n=>Math.abs(VX_ATTACK[n].f[2])<.7)&&VX_ATTACK.swing.f[0]<-2&&VX_ATTACK.punch.f[0]>2,'voxel attacks have five keyframes each, wind up behind or overhead and strike forward on the impact frame, as in the 2D rig');
ok(['lootGold','lootPotion','lootFast','lootMagic','lootStamina','lootGem'].every(k=>(PROP_SHAPES[k]||[]).length&&PROP_SHAPES[k].every(b=>b.length>=7&&b[0]>0&&b[1]>0&&b[2]>0)),'every kind of loot has a voxel block model');
// The built page's script must parse: the client-only sources (render.js, ui.js, story.js, effects3d.js) are joined into
// one script that the rule tests never load, so a clash of names between them would only show up in a browser
{const fs=await import('node:fs');const h=fs.readFileSync(new URL('../dayrim.html',import.meta.url),'utf8');const parts=[...h.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(x=>x[1]);let bad='';for(const c of parts){try{new Function(c)}catch(e){bad=e.message}}ok(parts.length>0&&!bad,'the built page script parses'+(bad?' ('+bad+')':''))}
// Posing block bodies (regression 2026-11-30: the weapon-loot flag M.wpn clashed with the held weapon's name, so every
// armed hero, minion and NPC was posed as floating loot: frozen limbs, endless turning, bobbing)
{const {VX_POSE_TEST:P}=await import('../three/voxel.js');
  const rec=(t,o)=>Object.assign({kind:'det',key:'det',name:'Detective',spec:{},art:{},weapon:'pistol',size:1.55,x:100,y:100,face:.7,moving:true,sprint:false,atk:false,guard:false,hit:0,dash:-1,dead:false,blink:false,sink:false,anim:'walk',walk:t*11,mk:'shoot',getup:1,rise:1},o);
  const run=(M,o,n=6)=>{const out=[];for(let i=0;i<n;i++){const t=10+i*.07;P.poseHero(M,rec(t,o),t);out.push({leg:M.legL.rotation.y,arm:M.armR.rotation.y,yaw:M.root.rotation.z,z:M.root.position.z})}return out};
  const w=run(P.detectiveModel({}),{});
  ok(w.every(s=>Math.abs(s.yaw-.7)<1e-9),'an armed walking hero keeps the facing it is given (no turning on its own)');
  ok(Math.max(...w.map(s=>s.leg))-Math.min(...w.map(s=>s.leg))>.8,'a walking hero strides (legs swing)');
  ok(w.every(s=>s.z===0),'a walking hero stays on the ground (no bobbing)');
  const r=run(P.rigModel({w:'sword'},'Grunt',{}),{kind:'rig',key:'rig:Grunt',weapon:'sword',mk:'swing'});
  ok(r.every(s=>Math.abs(s.yaw-.7)<1e-9)&&Math.max(...r.map(s=>s.leg))-Math.min(...r.map(s=>s.leg))>.8,'an armed minion body walks and keeps its facing');
  const a=run(P.detectiveModel({}),{atk:true,anim:'attack',q:.5});
  ok(a[a.length-1].arm<-1,'a shooting hero raises the gun arm');
  {const M=P.detectiveModel({}),tilt=u=>{P.poseHero(M,rec(10,{anim:'dodge',dash:u}),10);return M.body.rotation.y};
    ok(Math.abs(tilt(0))<1e-9&&tilt(.5)>Math.PI&&tilt(.5)<2*Math.PI&&Math.abs(tilt(1)-2*Math.PI)<1e-9&&tilt(.25)>0&&tilt(.75)>tilt(.5),'a dodge is one full front flip that starts fast and eases out (0 to 360 degrees)')}
  {const M=P.rigModel({w:'shield'},'Guardian',{}),px={w:1,h:1,front:[200,200,200,255],ax:0,ay:0,k:.75,z0:0};P.poseHero(M,rec(10,{kind:'rig',weapon:'shield',mk:'guardsword',offArt:px,atk:true,anim:'attack',q:.1}),10);const up=M.armR.rotation.y;P.poseHero(M,rec(10,{kind:'rig',weapon:'shield',mk:'guardsword',offArt:px,atk:true,anim:'attack',q:.7}),10);
    ok(M.offG&&M.offG.parent===M.armR&&M.wpnG&&M.wpnG.parent===M.armL&&M.armR.rotation.y-up>2,'the Guardian holds the shield on the left arm and swings a sword with the right')}
  const L=P.weaponModel(null),l=[];for(const t of [1,2])P.poseHero(L,{x:0,y:0,size:1.6},t),l.push(L.root.rotation.z);
  ok(l[1]!==l[0],'weapon loot still floats and turns')}
// Voxel villains, phases 0 and 1 (VOXEL_VILLAINS_PLAN). The hall of the character preview was lost once (2026-12-02: blocks() had been removed)
{const {VX_POSE_TEST:P}=await import('../three/voxel.js'),{VILLAINS}=await import('../three/villains.js'),{CHAR,FOE}=await import('../three/joined.js'),fs=await import('node:fs'),g=fs.readFileSync(new URL('../src/game.js',import.meta.url),'utf8');
  const hall=P.pvHall();ok(hall.lit&&hall.lit.count>300&&hall.lit.instanceColor,'the hall of the character preview builds ('+hall.lit.count+' blocks)');
  const names=[...g.match(/villain:\{([^}]*)\}/)[1].matchAll(/(?:'([^']+)'|(\w+)):'/g)].map(m=>m[1]||m[2]);
  ok(names.length===20&&names.every(n=>VILLAINS[n])&&Object.keys(VILLAINS).length===20,'every one of the 20 villains has its own block body');
  // a plain square stands in for the drawn head
  const w=64,h=64,img=(r,q,b)=>{const d=new Uint8ClampedArray(w*h*4);for(let y=10;y<34;y++)for(let x=20;x<44;x++){const i=(y*w+x)*4;d[i]=r;d[i+1]=q;d[i+2]=b;d[i+3]=255}return d},head={w,h,front:img(90,60,40),side:img(60,90,40),back:img(40,40,90),cx:32,sx:32,top:34,k:.75,face:4};
  const POSES=[{anim:'idle'},{anim:'walk',moving:true,walk:22},{anim:'run',moving:true,sprint:true,walk:40},...[.08,.3,.5,.7,.95].map(q=>({anim:'attack',atk:true,q})),{anim:'cast',f:0},{anim:'guard',guard:true},{anim:'hit',hit:.2},{anim:'dodge',dash:.4},{anim:'idle',dead:true},{anim:'idle',still:true}];
  let most=0,boxes=0,bad='',low=[],marks=true;const build=n=>P.rigModel({w:'sword',wv:'sword'},n,{head});
  for(const n of names){const M=build(n);let meshes=0;M.root.traverse(o=>{if(o.isMesh)meshes++});most=Math.max(most,meshes);boxes+=M.boxes;
    for(const mk of ['swing','heavy','thrust','cast','shoot','throw'])for(const x of POSES)for(let i=0;i<4;i++){P.poseHero(M,{name:n,spec:{},art:{head},weapon:'sword',size:1,x:0,y:0,face:0,hit:0,dash:-1,getup:1,rise:1,foe:true,mk,...x},10+i*.2);M.root.updateMatrixWorld(true);
      M.root.traverse(o=>{if(!o.matrixWorld.elements.every(Number.isFinite))bad=bad||n+' '+x.anim+' '+mk});
      // a weapon with a known reach: its head stays above the ground in a swing
      if(x.anim==='attack'&&i===3)for(const q of M.grips)if(q.o.reach){const e=q.G.matrixWorld.elements,s=q.o.strike==='blade'?-1:1,z=e[14]+e[10]*s*q.o.reach;if(z<-3)low.push(n+' '+mk+' '+x.q+' '+z.toFixed(1))}}
    M.root.traverse(o=>{if(o.isMesh&&!o.material.userData.nomark&&o.material.userData.mark.value!==FOE)marks=false});
    P.poseHero(M,{name:n,spec:{},art:{head},weapon:'sword',size:1,x:0,y:0,face:0,hit:0,dash:-1,anim:'idle',getup:1,rise:1},12);M.root.traverse(o=>{if(o.isMesh&&!o.material.userData.nomark&&o.material.userData.mark.value!==CHAR)marks=false})}
  ok(!bad,'all 20 villains hold together in every pose'+(bad?' ('+bad+')':''));
  ok(most<=50&&boxes>names.length*150,'their boxes are joined: at most '+most+' pieces to draw a body, for '+Math.round(boxes/20)+' boxes on average');
  ok(!low.length,'long weapons stay above the ground in a swing'+(low.length?' ('+low.slice(0,3).join(', ')+')':''));
  ok(marks&&FOE!==CHAR,'a villain is marked as an enemy only while it is one, so the outline tells them apart');
  {const M=build('Demon Knight'),pose=weapon=>P.poseHero(M,{name:'Demon Knight',spec:{},art:{head},weapon,size:1,x:0,y:0,face:0,hit:0,dash:-1,anim:'idle',getup:1,rise:1},10),own=()=>M.grips.every(q=>q.G.visible);pose('sword');const a=own()&&!M.wpnG;pose('pistol');const b=!own()&&!!M.wpnG;pose('sword');
    ok(a&&b&&own(),'a villain shows its own weapon from the card, and any other weapon when it holds one')}
  const fx=fs.readFileSync(new URL('../src/effects3d.js',import.meta.url),'utf8');ok(/vxCast=\{villains:true,kits:true,shade:true,bosses:false,me:true\}/.test(fx),'villains, playing as a villain, heroes as enemies and your double are drawn in blocks; only the bosses wait for their phases');
  // Phases 5 and 6: playing a villain, heroes as enemies, and the Shade
  {const at=(n,x)=>({name:n,spec:{},art:{head},weapon:'sword',size:1,x:0,y:0,face:0,hit:0,dash:-1,anim:'idle',getup:1,rise:1,...x}),seen=(M,f)=>M.root.traverseVisible(o=>{if(o.isMesh)f(o)}),
    count=M=>{let n=0;seen(M,()=>n++);return n};
    const SM=build('Shadow Monarch');P.poseHero(SM,at('Shadow Monarch',{}),10);const w0=count(SM);P.poseHero(SM,at('Shadow Monarch',{bat:true,anim:'fly',z:20}),10.1);const w1=count(SM);P.poseHero(SM,at('Shadow Monarch',{}),10.2);ok(w1>=w0+2&&count(SM)===w0,'the Shadow Monarch has bat wings in Vampire Form only ('+w0+' pieces, then '+w1+')');
    const marks=M=>{const c={foe:0,own:0};seen(M,o=>{const m=o.material.userData;if(m&&m.mark&&!m.nomark)c[m.mark.value===FOE?'foe':'own']++});return c},H=P.rigModel({w:'sword',wv:'sword'},'Guardian',{head});P.poseHero(H,at('Guardian',{foe:true}),10);const h1=marks(H);P.poseHero(H,at('Guardian',{}),10);const h2=marks(H);ok(h1.foe>0&&!h1.own&&h2.own>0&&!h2.foe,'a hero you fight has the enemy outline, and one on your side does not');
    const lum=M=>{let t=0,n=0;seen(M,o=>{const c=o.material.color;if(c){t+=c.r+c.g+c.b;n++}});return t/n};let dark=true,eyes=true;for(const n of ['Necromancer','Mecha Tyrant','Guardian']){const M=P.rigModel({w:'sword',wv:'sword'},n,{head});P.poseHero(M,at(n,{foe:true}),10);const l0=lum(M);P.poseHero(M,at(n,{foe:true,shade:true}),10.1);const l1=lum(M),k=M.vmeshes.length;P.poseHero(M,at(n,{foe:true,shade:true}),10.2);if(l1>l0*.75||Math.abs(lum(M)-l1)>.01)dark=n;if(M.vmeshes.length!==k)eyes=n}
    ok(dark===true&&eyes===true,'a double is a darkened copy of you with burning eyes, darkened once'+(dark===true&&eyes===true?'':' ('+dark+', '+eyes+')'))}
  {const ab=g.slice(g.indexOf('const ABILITIES={')),kinds=new Map(names.map(n=>[n,(ab.match(new RegExp("(?:'"+n+"'|\\b"+n+"):defAbility\\('(\\w+)'"))||[])[1]])),fin=fx.slice(fx.indexOf('function vxFinDraw'),fx.indexOf('function vxTimeWall')),sig=fx.slice(fx.indexOf('function vxSigFx'),fx.indexOf('function vxTied')),miss=names.filter(n=>{const k=kinds.get(n);return !(k&&(fin.includes("fx==='"+k+"'")||(k==='anvil'&&sig.includes("k==='anvilslam'"))||sig.includes("k==='"+k+"'")))});
    ok(!miss.length,'every villain ability has a landing of its own in 3D'+(miss.length?' ('+miss.join(', ')+')':''));
    const sh=fx.slice(fx.indexOf('const VX_SHOT={'),fx.indexOf('const VX_BEAM=')),bm=fx.slice(fx.indexOf('const VX_BEAM='),fx.indexOf('};',fx.indexOf('const VX_BEAM='))),has=(t,n)=>t.includes("'"+n+"'")||new RegExp('\\b'+n+'[(:]').test(t);ok(names.every(n=>has(sh,n)&&has(bm,n)),'every villain you can play has its own shot and its own sign in a charged beam'+(names.every(n=>has(sh,n)&&has(bm,n))?'':' ('+names.filter(n=>!has(sh,n)||!has(bm,n)).join(', ')+')'))}
  // Phases 2 and 3: how they fight and walk
  const {MOVES,GAITS,movePose,MOVE_ROW,HIT}=await import('../three/moves.js');ok(Object.keys(MOVES).length===20&&names.every(n=>MOVES[n]&&GAITS[MOVES[n].gait])&&new Set(names.map(n=>MOVES[n].gait)).size>=8,'every villain has its own wind-up, hit and follow-through, and a way to walk');
  {let off='',deep=[],still='',fwd=[];const tip=M=>{let z=1e9,x=-1e9;for(const q of M.grips)if(q.G.visible&&q.o.reach){const e=q.G.matrixWorld.elements,k=q.o.strike==='blade'?-1:1;z=Math.min(z,e[14]+e[10]*k*q.o.reach);x=Math.max(x,e[12]+e[8]*k*q.o.reach)}return[z,x]};
    for(const n of names){const M=build(n);let t=10;const hold=(x,k=14)=>{for(let i=0;i<k;i++)P.poseHero(M,{name:n,spec:{},art:{head},weapon:'sword',size:1,x:0,y:0,face:0,hit:0,dash:-1,getup:1,rise:1,foe:true,uid:1,n:1,anim:'idle',...x},t+=.05);M.root.updateMatrixWorld(true);M.root.traverse(o=>{if(!o.matrixWorld.elements.every(Number.isFinite))off=off||n+' '+(x.act||x.anim)});return[...M.armR.quaternion.toArray(),...M.armL.quaternion.toArray(),...M.body.quaternion.toArray()]};
      const rest=hold({}),wind=hold({act:'wind',u:.95,atk:true,anim:'attack'}),w0=tip(M),hit=hold({act:'hit',u:HIT.land,atk:true,anim:'attack'}),h0=tip(M),dif=(a,b)=>Math.hypot(...a.map((v,i)=>v-b[i]));
      if(dif(rest,wind)<.35||dif(wind,hit)<.2)still=still||n;if(w0[0]<-3||h0[0]<-3)deep.push(n);if(h0[1]>-1e8&&h0[1]<10&&!MOVES[n].spin)fwd.push(n+' '+h0[1].toFixed(0));
      for(const x of [{act:'hit',u:.5,atk:true,anim:'attack'},{act:'cast',u:.5,anim:'cast'},{act:'stun',u:0},{act:'scared',u:0},{anim:'walk',moving:true,ph:1},{anim:'run',moving:true,ph:4}]){hold(x,6);if(x.act&&tip(M)[0]<-3)deep.push(n+' '+x.act)}}
    ok(!off,'every villain holds together in its own moves and walks'+(off?' ('+off+')':''));ok(!still,'a wind-up differs from standing, and the hit from the wind-up, for all 20'+(still?' ('+still+')':''));
    ok(!deep.length,'no weapon goes into the ground in those moves'+(deep.length?' ('+deep.slice(0,4).join(', ')+')':''));ok(!fwd.length,'a long weapon points forward when its hit lands (the Mirror Jester spins)'+(fwd.length?' ('+fwd.slice(0,4).join(', ')+')':''))}
  {const {createHeroes}=await import('../three/voxel.js'),{Group}=await import('../vendor/three.module.js'),root=new Group(),H=createHeroes(root),rec=(uid,x)=>({kind:'rig',key:'foe:Necromancer',uid,name:'Necromancer',spec:{w:'staff',wv:'staff'},art:{head},weapon:'staff',size:1,x,y:0,face:0,hit:0,dash:-1,getup:1,rise:1,foe:true,anim:'idle'});
    H.update([rec(1,100),rec(2,200)],1);const at=x=>root.children.find(o=>o.visible&&Math.round(o.position.x)===x),a=at(100),b=at(200);H.update([rec(2,201),rec(1,101)],1.02);
    ok(a&&b&&a!==b&&at(101)===a&&at(201)===b&&H.top('foe:Necromancer')>30,'two villains of one kind keep their own bodies when the drawing order changes')}
  {const o=new Array(MOVE_ROW).fill(0);ok(movePose(MOVES.Puppeteer,null,0,1,o)===0&&movePose(MOVES.Puppeteer,'hit',.9,1,o)===0&&movePose(MOVES.Puppeteer,'wind',1,1,o)===1,'a villain goes back to its normal stance after a hit')}
  {const k=(t,n)=>{const i=fx.indexOf(t);return i>=0&&new RegExp("\\n? ?(?:'"+n+"'|"+n.replace(/ /g,'\\ ')+")[(:]").test(fx.slice(i,fx.indexOf('\n};',i)>0?fx.indexOf('\n};',i):i+14000))},far=['Necromancer','Toxin Alchemist','Soul Stealer','Puppeteer','Void Empress','Mad Scientist','Gravity Weaver','Chrono Thief','Swarm Queen','Ice Archmage'],bl=fx.slice(fx.indexOf('const VX_BLOW={'),fx.indexOf('function vxFoeBlow'));
    ok(far.every(n=>k('const VX_SHOT={',n))&&names.filter(n=>!far.includes(n)).every(n=>bl.includes("'"+n+"':")),'the 10 villains who shoot or cast have a shot of their own in 3D, and the other 10 a blow of their own')}}
// The drawn house and the haven's solid walls in the rules must be the same size, with the same door
{const fs=await import('node:fs');const g=fs.readFileSync(new URL('../src/game.js',import.meta.url),'utf8'),m=g.match(/const HAVEN=\{w:(\d+),d:(\d+),t:(\d+),door:(\d+)\}/);
  ok(m&&+m[1]===HOUSE.w&&+m[2]===HOUSE.d&&+m[4]===HOUSE.doorW,'the voxel house matches the haven walls in the rules (size and door)');
  ok(HOUSE.stations.every(s=>Math.abs(s.x)+12<HOUSE.w/2&&Math.abs(s.y)+12<HOUSE.d/2)&&Math.abs(HOUSE.bed.x)+11<HOUSE.w/2,'every station and the bed stand inside the house');
  const g2=g.match(/q\.x=G\.safe\.x\+(\d+)-i\*30;q\.y=G\.safe\.y\+(\d+)/);ok(g2&&+g2[1]===HOUSE.spawn.x&&+g2[2]===HOUSE.spawn.y&&HOUSE.stations.every(s=>Math.hypot(s.x-HOUSE.spawn.x,s.y-HOUSE.spawn.y)>24),'no station opens its menu on the spot where players start')}
// Weather
// Phase 9, phones: the light landscape keeps the walls and paving but uses far fewer blocks (a stub canvas stands in for the ground picture)
{const cv=(w=4,h=4)=>({width:w,height:h,getContext:()=>({createImageData:(w,h)=>({data:new Uint8ClampedArray(w*h*4)}),getImageData:(x,y,w,h)=>({data:new Uint8ClampedArray(w*h*4).fill(90)}),putImageData(){},fillRect(){},drawImage(){}})});
  const keep=globalThis.document;globalThis.document={createElement:()=>cv()};
  const MW=40,MH=40,T=40,map=new Uint8Array(MW*MH),ground=new Uint8Array(MW*MH);
  for(let y=0;y<MH;y++)for(let x=0;x<MW;x++){if(x<2||y<2||x>=MW-2||y>=MH-2)map[y*MW+x]=1;ground[y*MW+x]=x>15&&x<19?2:y>20&&y<24?1:0}
  const props=[];for(let i=0;i<60;i++)props.push({t:['tree','shrub','grass','flower','rock'][i%5],v:i,x:120+(i*97)%1300,y:120+(i*53)%1300});
  const st={map,ground,MW,MH,T,chunks:[{tx0:0,ty0:0,tx1:MW,ty1:MH,canvas:cv(MW*T,MH*T)}],props,avoid:[],biome:null};
  try{const full=buildLand(st,STAGE_THEMES[0],false),lite=buildLand(st,STAGE_THEMES[0],true),a=full.userData.blocks,b=lite.userData.blocks;
    ok(b>0&&b<a*.5&&lite.userData.light&&!full.userData.light,'the phone landscape uses under half the pieces ('+b+' of '+a+')')}finally{globalThis.document=keep}}
// Phase 10: voxel is a saved graphics choice (Classic 2D, Pixel 3D, Voxel); the old separate voxel button is gone
{const fs=await import('node:fs');const h=fs.readFileSync(new URL('../dayrim.html',import.meta.url),'utf8');
  ok(!h.includes('id="voxbtn"')&&/const GFX_MODES=\['classic','pixel3d','voxel'\]/.test(h)&&h.includes("VX={on:false,end:Infinity,starting:false,want:gfxMode()==='voxel'}"),'voxel is the third Graphics choice and the old voxel button is gone')}
ok(STAGE_THEMES.every(t=>WEATHER[t.weather]),'every stage has a weather recipe');
ok(new Set(STAGE_THEMES.map(t=>t.weather)).size===10,'each stage has its own weather');
console.log('\n'+n+' checks passed');
