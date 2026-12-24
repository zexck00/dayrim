/* Pixel 3D maths that runs without a browser: palette, colour lookup, projection, wall faces.
   Run with: node test-three.mjs */
import assert from 'node:assert';
import {DAYRIM64,buildLut,lutLookup,nearest,hexToRgb} from '../three/palette.js';
import {obliqueMatrix,project,SHEAR} from '../three/world.js';
import {WALL_LOOK,landShape,buildLand,groundField,RELIEF,lone,LONE,landItems} from '../three/land.js';
import {STAGE_THEMES,THEME_KEYS,themeFor} from '../three/stages.js';
import {TREE_KINDS,EXTRA_KINDS,scatterExtras,createScatter,waterBorders,kitGeometry,setKitDetail} from '../three/vegetation.js';
import {WEATHER,FALL,createVfx} from '../three/vfx.js';
import {CAM_ZONES,CAM_FLY,CAM_SOFT,camZone,camSpring,camShake,camCap,camForeground} from '../three/camera.js';
import {isoMatrix,isoProject,isoUnproject,isoScale,isoSpan,isoInView,ISO_TURN,ISO_ELEV,ISO_R,ISO_U,hullVoxels,PROP_SHAPES,HOUSE,TOWER,BARRACKS,LEVELS,houseAt,VX_ATTACK,camFit,camMatrix,camProject,camUnproject,camInView,camArea,camSpan,camDepth,CAM_FOV,footZ} from '../three/voxel.js';
import {GROUND} from '../three/weather.js';
import {parseRig,pose,shell,placeCopy,PARK} from '../three/riders.js';
import {readFileSync} from 'node:fs';
import {Vector3,Box3} from '../vendor/three.module.js';
let n=0;const ok=(c,m)=>{assert.ok(c,m);n++;console.log('  ok  '+m)};
// the 18 who are women (e1, Z-250)
const MEN=['Detective','Vigilante','Guardian','Inventor','Firefighter','Gunslinger','Patriot','Chronomancer','Beastmaster','Voidwalker','Cyborg','Blood Reaper','Shadow Monarch','Puppeteer','Plague Doctor','Mad Scientist','Demon Knight','Mecha Tyrant','Ice Archmage','Ash Shaman','Soul Forger','Cyber Priest'];
const WOMEN=['Ranger','Druid','Exorcist','Sage','Pyromancer','Prodigy','Gravity Mage','Illusionist','Phantom','Void Empress','Swarm Queen','Deep Siren','Necromancer','Soul Stealer','Gravity Weaver','Mirror Jester','Toxin Alchemist','Chrono Thief'];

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

// Follow camera (VOXEL_CAMERA_PLAN.md A1): one camera object draws both views, and the perspective one must agree with its own aim maths
{const s=isoScale(zoom),iso=camFit({cx,cy,s,th:ISO_ELEV,W,H}),im=isoMatrix(cx,cy,W,H,s),cm=camMatrix(iso),pts=[[cx,cy,0],[cx-300,cy+120,0],[cx+250,cy-160,30],[cx+10,cy+170,60]];
 ok(im.every((v,i)=>Math.abs(v-cm[i])<1e-12)&&pts.every(([x,y,z])=>{const a=camProject(iso,x,y,z),b=isoProject(x,y,z,cx,cy,W,H,s);return Math.hypot(a.x-b.x,a.y-b.y)<1e-9}),'the camera object at 40° is exactly the isometric camera');
 const mulW=(m,x,y,z)=>{const c=mul(m,x,y,z),w=m[12]*x+m[13]*y+m[14]*z+m[15];return[c[0]/w,c[1]/w,c[2]/w,w]};
 const kA=Math.sqrt(camArea(camFit({cx,cy,s,th:ISO_ELEV,W,H,persp:true}))/camArea(iso)),P=camFit({cx,cy,s:s*kA,th:ISO_ELEV,W,H,persp:true,fov:CAM_FOV});
 ok(Math.abs(camArea(P)-camArea(iso))/camArea(iso)<1e-9&&Math.abs(camArea(iso)-vw*vh)/(vw*vh)<1e-9,'the follow camera shows the same ground area as the isometric view ('+kA.toFixed(3)+'× its scale)');
 let bad=0,back=0;for(const th of [ISO_ELEV,34*Math.PI/180,52*Math.PI/180])for(const roll of [0,.02]){const c=camFit({cx,cy,s:s*kA,th,roll,W,H,persp:true}),M=camMatrix(c);
   for(const [x,y,z] of pts){const q=mulW(M,x,y,z),p=camProject(c,x,y,z);bad=Math.max(bad,Math.hypot((q[0]+1)/2*W-p.x,(1-q[1])/2*H-p.y))}
   for(const [x,y,h] of [[cx+90,cy-40,0],[cx-200,cy+150,18],[cx+5,cy+5,40],[cx-260,cy-220,18]]){const p=camProject(c,x,y,h),r=camUnproject(c,p.x,p.y,h);back=Math.max(back,Math.hypot(r.x-x,r.y-y))}}
 ok(bad<1e-6,'the follow camera draws points where its own screen maths says, at every pitch and with roll ('+bad.toExponential(1)+' px)');
 ok(back<1e-6,'follow camera aim: a ground point to the screen and back lands within 1e-6 ('+back.toExponential(1)+')');
 const M=camMatrix(P),z=(x,y,h)=>mulW(M,x,y,h)[2];
 ok(z(cx-30,cy-30,0)>z(cx+30,cy+30,0)&&Math.abs(z(cx,cy,40)-z(cx,cy,0))<1e-12&&z(cx,cy,0)>-1&&z(cx,cy,0)<1,'in the follow view, things up the screen are farther, a spot is as far at any height (a level camera), and the hero is inside the depth range');
 // upright lines stay upright anywhere on screen (owner 2026-12-08: the trees leaned out and stretched at the edges), and at the centre a
 // height, a step away and a step across look exactly as in the old tilted view
 {let lean=0;for(const th of [28,34,40,46,52,70].map(d=>d*Math.PI/180)){const c=camFit({cx,cy,s:s*kA,th,W,H,persp:true});for(const [u,v] of [[0,0],[.02,.02],[W*.98,.02],[0,H*.98],[W,H],[W*.5,H*.1]]){const g=camUnproject(c,u,v,0),a=camProject(c,g.x,g.y,0),b=camProject(c,g.x,g.y,80);lean=Math.max(lean,Math.abs(a.x-b.x)/Math.abs(a.y-b.y))}}
  const c=camFit({cx,cy,s,th:ISO_ELEV,W,H,persp:true}),e=1e-3,o=camProject(c,cx,cy,0),up=(camProject(c,cx,cy,e).y-o.y)/e,dep=(camProject(c,cx+e*ISO_U[0],cy+e*ISO_U[1],0).y-o.y)/e,acr=(camProject(c,cx+e*ISO_R[0],cy+e*ISO_R[1],0).x-o.x)/e;
  ok(lean<1e-9&&Math.abs(up+s*Math.cos(ISO_ELEV))<1e-4&&Math.abs(dep+s*Math.sin(ISO_ELEV))<1e-4&&Math.abs(acr-s)<1e-4,'the follow camera keeps trees and walls upright on every part of the screen at every pitch, and at the centre shows heights, depth and width as the old view did')}
 const dirOn=(x,y)=>{const a=camProject(P,cx,cy,0),b=camProject(P,cx+x*5,cy+y*5,0);return Math.atan2(b.y-a.y,b.x-a.x)},t=(x,y)=>{const c=Math.cos(ISO_TURN),sn=Math.sin(ISO_TURN);return[x*c-y*sn,x*sn+y*c]};
 ok(Math.abs(dirOn(...t(0,-1))+Math.PI/2)<1e-9&&Math.abs(dirOn(...t(1,0)))<1e-9&&Math.abs(dirOn(...t(0,1))-Math.PI/2)<1e-9,'with the follow camera, W, D and S still move up, right and down on screen');
 const span=camSpan(P);let cover=true;for(const [px,py] of [[0,0],[W,0],[0,H],[W,H]]){const q=camUnproject(P,px,py,0);if(Math.abs(q.x-cx)>span+1e-6||Math.abs(q.y-cy)>span+1e-6)cover=false}
 const eye=[cx-P.D*P.F[0],cy-P.D*P.F[1]],far=camProject(P,cx,cy-1,0).y<camProject(P,cx,cy,0).y;
 ok(cover&&camInView(P,cx,cy)&&!camInView(P,cx+span*3,cy+span*3)&&!camInView(P,eye[0]-(cx-eye[0]),eye[1]-(cy-eye[1]))&&far,'the follow camera ground layer covers every screen corner, and far things and things behind the camera are culled');
 ok(camDepth(P,cx-50,cy-50)>0&&camDepth(P,cx+50,cy+50)<0,'follow camera depth grows away from the camera')}

// Calm Follow (Phase 5.5, VOXEL_CAMERA_PLAN 7b): the same zone script as above, but tilt and distance stay in a narrow band,
// change slowly, a water jump changes nothing, shake has no roll, and the view never outruns 1.3 × the hero's sprint
{const D=180/Math.PI,dt=1/60,seq=[{dense:0},{dense:.9},{talk:1},{boss:{d:900}},{foes:{n:6,d:900}},{haven:1,jump:1},{dense:0},{boss:{d:100}}].map(z=>Object.assign({soft:1},z));
 const ths=seq.map(z=>camZone(z).th*D),dms=seq.map(z=>camZone(z).dm);
 ok(Math.min(...ths)>=38-1e-9&&Math.max(...ths)<=46+1e-9&&Math.min(...dms)>=.85&&Math.max(...dms)<=1.2+1e-9,'calm zones keep the tilt within 38° to 46° and the distance within 0.85 to 1.2 (talk 0.85), not 28° to 52° and up to 1.45 ('+ths.map(Math.round).join('°, ')+'°)');
 const rate=soft=>{const o={th:40/D,vth:0,dm:1,vdm:0};let w=0;for(const s of seq){const z=camZone(Object.assign({},s,{soft}));for(let i=0;i<240;i++){const a=o.th;camSpring(o,'th','vth',z.th,z.w,dt);camSpring(o,'dm','vdm',z.dm,z.w,dt);w=Math.max(w,Math.abs(o.th-a)*D/dt)}}return w};
 const rs=rate(1),rf=rate(0);ok(rs<6&&rs<rf/3,'calm tilt never changes faster than 6° a second ('+rs.toFixed(2)+'°/s; Full peaks at '+rf.toFixed(1)+'°/s)');
 const j=camZone({soft:1,dense:0,jump:1}),n=camZone({soft:1,dense:0}),f0=camZone({soft:1,dense:0,fly:0}),fe=camZone({soft:1,dense:0,fly:CAM_SOFT.flyT});
 ok(j.th===n.th&&j.dm===n.dm&&Math.abs(f0.th*D-55)<1e-9&&f0.dm===1.4&&fe.zone==='open','calm: a water jump changes nothing; the fly-in starts at 55° and 1.4 × and lands on the play view after '+CAM_SOFT.flyT+' s');
 let roll=0,mv=0,tr=1,lastS=null,lastF=null;for(let i=0;i<120;i++){const a=camShake(tr,i*dt,false,true),b=camShake(tr,i*dt,false,false);roll=Math.max(roll,Math.abs(a.roll));mv=Math.max(mv,Math.hypot(a.x,a.y));tr*=Math.pow(.002,dt);if(i===20){lastS=Math.hypot(a.x,a.y);lastF=Math.hypot(b.x,b.y)}}
 ok(roll===0&&mv<=5*Math.SQRT2+1e-9,'calm shake never rolls and moves at most '+mv.toFixed(2)+' units (Full: 9 and 1.5° of roll)');
 // a hero zigzagging every 0.4 s at sprint speed, then a 260-unit dash: the capped calm spring against the Full one
 const run=(w,cap)=>{const o={x:0,y:0,vx:0,vy:0};let hx=0,hy=0,hvx=0,top=0,acc=0,pvx=0,pvy=0;for(let i=0;i<600;i++){const t=i*dt;hvx=(Math.floor(t/.4)%2?-1:1)*313;hx+=hvx*dt;hy+=120*dt;if(i===400)hx+=260;
   const x0=o.x,y0=o.y;camSpring(o,'x','vx',hx,w,dt,0);camSpring(o,'y','vy',hy,w,dt,0);if(cap)camCap(o,x0,y0,1.3*313,dt);const vx=(o.x-x0)/dt,vy=(o.y-y0)/dt;if(i>1){top=Math.max(top,Math.hypot(vx,vy));acc+=Math.hypot(vx-pvx,vy-pvy)/dt}pvx=vx;pvy=vy}return{top,acc:acc/598}};
 const C=run(3.5,1),F=run(7,0);ok(C.top<=1.3*313+1e-6&&C.acc<F.acc/2,'calm view never outruns 1.3 × the sprint ('+C.top.toFixed(0)+' of '+(1.3*313).toFixed(0)+'), and shakes about half as hard through a zigzag and a dash (mean acceleration '+C.acc.toFixed(0)+' against '+F.acc.toFixed(0)+')')}

// every camera function the page reaches through the 3D bundle (M.cam…, M.CAM_…) is exported by three/world.js
{const fs=await import('node:fs'),src=fs.readFileSync(new URL('../src/effects3d.js',import.meta.url),'utf8'),w=fs.readFileSync(new URL('../three/world.js',import.meta.url),'utf8');
 const used=[...new Set([...src.matchAll(/\b(?:M|FX3\.mod)\.((?:cam|CAM_)\w+)/g)].map(m=>m[1]))],miss=used.filter(n=>!new RegExp('\\b'+n+'\\b').test(w));
 ok(used.length>5&&miss.length===0,'the page finds every camera function it uses in the 3D bundle'+(miss.length?' (missing: '+miss.join(', ')+')':' ('+used.length+')'))}

// Camera zones (A2): every switch blends with no jump, the fly-in lands on the play view, shake dies away, and Reduced turns it all off
{const dt=1/60,o={th:CAM_ZONES.open.th,vth:0,dm:1.1,vdm:0},seq=[{dense:0},{dense:.9},{talk:1},{boss:{d:500}},{foes:{n:4,d:260}},{haven:1,jump:1},{dense:0}];let jump=0,worst=0,settled=true;
 for(const s of seq){const z=camZone(s);for(let i=0;i<150;i++){const a=o.th,b=o.dm;camSpring(o,'th','vth',z.th,z.w,dt);camSpring(o,'dm','vdm',z.dm,z.w,dt);jump=Math.max(jump,Math.abs(o.th-a)*180/Math.PI,Math.abs(o.dm-b)*10)}
   worst=Math.max(worst,Math.abs(o.th-z.th));if(Math.abs(o.th-z.th)>.2*Math.PI/180)settled=false}
 ok(jump<1.2&&settled,'camera zones blend with no jump (at most '+jump.toFixed(2)+'° a frame) and settle within 2.5 s');
 const z=['open','forest','haven','fight','boss','talk'].map(k=>CAM_ZONES[k].th*180/Math.PI);ok(camZone({dense:0}).zone==='open'&&camZone({dense:.8}).zone==='forest'&&camZone({foes:{n:3,d:900}}).dm===1.25&&camZone({foes:{n:2,d:200}}).zone!=='fight'&&camZone({talk:1,boss:{d:300}}).zone==='talk',
   'zones: open ground, forest, a fight of 3 or more (widening up to 1.25), and talk wins over the boss ('+z.map(Math.round).join('°, ')+'°)');
 const f0=camZone({fly:0,dense:0}),fe=camZone({fly:CAM_FLY,dense:0});ok(Math.abs(f0.th-70*Math.PI/180)<1e-9&&f0.dm===2&&fe.zone==='open','the stage fly-in starts at 70° and twice as far, and ends on the play view');
 let peak=0,tr=1,last=null;for(let i=0;i<120;i++){const k=camShake(tr,i*dt,false);peak=Math.max(peak,Math.abs(k.roll));tr*=Math.pow(.002,dt);last=k}
 ok(peak<=1.5*Math.PI/180+1e-12&&Math.hypot(last.x,last.y)<.05&&Math.abs(last.roll)<1e-4,'camera shake rolls at most 1.5° and fades to nothing within 2 s');
 {const P=camFit({cx:1200,cy:900,s:1.6,th:34*Math.PI/180,W:1600,H:900,persp:true}),sp=camForeground(P,3);let good=sp.length>0&&sp.length<=6;
  for(const q of sp){const g=camProject(P,q.x,q.y,0),t=camProject(P,q.x,q.y,q.h);if(!(g.y>P.H&&t.y<P.H&&t.y>P.H*.8))good=false}
  ok(good&&camForeground(camFit({cx:0,cy:0,s:1.6,th:ISO_ELEV,W:1600,H:900}),3).length===0,'foreground clumps: at most 6, standing below the bottom edge and rising a little way into the frame, follow camera only ('+sp.length+')')}
 const c=camZone({calm:1,talk:1,boss:{d:400},fly:0,jump:1}),r=camShake(1,.3,true);ok(c.zone==='calm'&&Math.abs(c.th-40*Math.PI/180)<1e-9&&c.dm===1&&r.x===0&&r.roll===0,'"Camera motion: Reduced" turns off zones, the fly-in, shake and roll')}

// Ground marks, contact shadows, dust and plants pushing aside (A5)
{const fs=await import('node:fs'),fx=fs.readFileSync(new URL('../src/effects3d.js',import.meta.url),'utf8'),rd=fs.readFileSync(new URL('../src/render.js',import.meta.url),'utf8'),{WXU}=await import('../three/weather.js');
 ok(/VX_MARK_K=\{life:12,foot:6,max:64,lite:16\}/.test(fx)&&/while\(VX_MARK\.length>=max\)VX_MARK\.shift\(\)/.test(fx)&&/drawDecals\(inView\);if\(VX\)vxMarks\(\)/.test(rd)&&/marks/.test(fx.match(/VX_CUTS=\[[^\]]*\]/)[0]),'ground marks are pooled at 64 (16 on light voxel), fade over 12 s, are drawn on the voxel ground, and the speed check can turn them off');
 ok((fx.match(/function vxPuffs\(/g)||[]).length===1&&/function vxDust\(/.test(fx)&&/vxDust\(\);vxBlobs\(\)/.test(fx),'running and dodge dust draws (no other function shares its name), and every body gets a contact shadow');
 ok(WXU.push.value.length===16&&WXU.push.value.every(v=>v.w===0)&&/slice\(0,16\)/.test(fx)&&/for\(const e of G\.enemies\|\|\[\]\)if\(!e\.pl\)body\(e,/.test(fx)&&/for\(const c of G\.npcs\|\|\[\]\)body\(c,/.test(fx),'plants are pushed aside by at most 16 pushers (players, enemies, villagers and animals), none when nobody is near')}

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
const colours=STAGE_THEMES.flatMap(t=>[...t.canopy,...t.shrub,...t.grass,...t.flower,t.trunk,t.gnd,t.glow,t.ink,t.sun,t.sky,...Object.values(t.water),...(t.fallGlow?[t.fallGlow[0]]:[])]);
ok(colours.every(h=>DAYRIM64.includes(h)),'theme colours are all DAYRIM-64 entries, so the palette keeps them exact');
ok(themeFor(1)===STAGE_THEMES[0]&&themeFor(10)===STAGE_THEMES[9]&&themeFor(99)===STAGE_THEMES[9],'stage numbers pick their theme');
// Phases 14 and 15 (2026-12-20): every stage has its own far view from the look sheet, in palette colours, and the sky takes it
{const {FAR_DEF,skyState}=await import('../three/sky.js'),F=STAGE_THEMES.map(t=>t.far);
  ok(F.every(f=>f&&DAYRIM64.includes(f.back)&&Object.keys(f).every(k=>k==='back'||k in FAR_DEF))&&new Set(F.map(f=>JSON.stringify(f))).size===10&&new Set(F.slice(0,5).map(f=>f.shape)).size===5,'all 10 stages have their own far view (ranges, haze and giant shapes; Phases 14 and 15), in palette colours');
  ok(F[5].shape===5&&F[8].shape===6&&F[9].fire===1&&!F.slice(0,9).some(f=>f.fire),'the look sheet\'s far sights: ruined towers on Stage 6, a dead giant tree on Stage 9, volcanoes and a burning tree only on Stage 10');
  const s=skyState(12,0,{},0,'#fff',{col:'#2a5f38',back:'#2c4470',far:F[1]});ok(s.far.snow===1&&s.far.hill===1.15&&s.ridge2.b>s.ridge2.g,'the sky takes a stage\'s far view: Stage 2 has snow on blue far ranges')}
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
ok(['lantern','terminal','terminalOn','egg','pillar','pillarCracked','pillarDone','bell','bellRung','sporeVent','vent','coil','coilReady','scrap','spring','plate','generator'].every(k=>(PROP_SHAPES[k]||[]).length&&PROP_SHAPES[k].every(b=>b.length>=7&&b[0]>0&&b[1]>0&&b[2]>0)),'every stage objective has a voxel block model');
for(const [H,free] of [[HOUSE,452],[HOUSE.small,330]])ok(Math.hypot(H.w/2+H.cor,H.d/2+H.cor)<free&&H.doorW<H.w/2&&H.doorH<H.wall&&H.ridge>H.wall*1.4,'the voxel castle ('+H.w+' by '+H.d+') keeps to its ground, with a gate lower than its walls and a steep roof over them');
for(const HOUSE of [houseAt(620),houseAt(420)])ok(HOUSE.stations.length===4&&['shop','weapons','gym','save'].every(k=>HOUSE.stations.some(o=>o.k===k))&&HOUSE.stations.every(o=>Math.abs(o.x)<HOUSE.w/2-8&&Math.abs(o.y)<HOUSE.d/2-8),'the haven house has its shop, weapons, training and save stations inside its walls (inside the house counts as at the haven)');
ok(Object.values(VX_ATTACK).every(k=>k.f.length===5&&k.b.length===5&&[...k.f,...k.b,k.lean].every(Number.isFinite))&&['punch','shoot','swing','heavy','thrust','throw'].every(n=>Math.abs(VX_ATTACK[n].f[2])<.7)&&VX_ATTACK.swing.f[0]<-2&&VX_ATTACK.punch.f[0]>2,'voxel attacks have five keyframes each, wind up behind or overhead and strike forward on the impact frame, as in the 2D rig');
{const {POT_LOOT,potGeo}=await import('../three/potions.js');ok(['lootGold','lootGem','lootApple','lootBerry','lootMush'].every(k=>(PROP_SHAPES[k]||[]).length&&PROP_SHAPES[k].every(b=>b.length>=7&&b[0]>0&&b[1]>0&&b[2]>0))&&['lootPotion','lootFast','lootMagic','lootStamina'].every(k=>POT_LOOT[k]&&potGeo(POT_LOOT[k]).index.count>300),'every kind of loot has a shape in the voxel view')}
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
  // since Phase 5.1 the Guardian's shield and gold sword are part of his own body (heroes.js), held in the left and right hands
  {const M=P.rigModel({w:'shield'},'Guardian',{}),px={w:1,h:1,front:[200,200,200,255],ax:0,ay:0,k:.75,z0:0},at=q=>{for(let i=0;i<8;i++)P.poseHero(M,rec(10+i*.05,{kind:'rig',name:'Guardian',weapon:'shield',mk:'guardsword',offArt:px,atk:true,anim:'attack',moving:false,q}),10+i*.05);return M.armR.quaternion.clone()};
    const up=at(.1),hit=at(.5),sh=M.grips.find(q=>q.a===M.armL),sw=M.grips.find(q=>q.a===M.armR);
    ok(sh&&sw&&sh.G.visible&&sw.G.visible&&!M.wpnG&&!M.offG&&up.angleTo(hit)>1.5,'the Guardian holds his own shield on the left arm and swings his own sword with the right ('+up.angleTo(hit).toFixed(2)+' rad)')}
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
      if(x.anim==='attack'&&i===3)for(const q of M.grips)if(q.o.reach&&q.G.visible){const e=q.G.matrixWorld.elements,s=q.o.strike==='blade'?-1:1,z=e[14]+e[10]*s*q.o.reach;if(z<-3)low.push(n+' '+mk+' '+x.q+' '+z.toFixed(1))}}
    M.root.traverse(o=>{if(o.isMesh&&!o.material.userData.nomark&&o.material.userData.mark.value!==FOE)marks=false});
    P.poseHero(M,{name:n,spec:{},art:{head},weapon:'sword',size:1,x:0,y:0,face:0,hit:0,dash:-1,anim:'idle',getup:1,rise:1},12);M.root.traverse(o=>{if(o.isMesh&&!o.material.userData.nomark&&o.material.userData.mark.value!==CHAR)marks=false})}
  ok(!bad,'all 20 villains hold together in every pose'+(bad?' ('+bad+')':''));
  ok(most<=50&&boxes>names.length*150,'their boxes are joined: at most '+most+' pieces to draw a body, for '+Math.round(boxes/20)+' boxes on average');
  ok(!low.length,'long weapons stay above the ground in a swing'+(low.length?' ('+low.slice(0,3).join(', ')+')':''));
  ok(marks&&FOE!==CHAR,'a villain is marked as an enemy only while it is one, so the outline tells them apart');
  {const M=build('Demon Knight'),pose=weapon=>P.poseHero(M,{name:'Demon Knight',spec:{},art:{head},weapon,size:1,x:0,y:0,face:0,hit:0,dash:-1,anim:'idle',getup:1,rise:1},10),own=()=>M.grips.every(q=>q.G.visible);pose('sword');const a=own()&&!M.wpnG;pose('pistol');const b=!own()&&!!M.wpnG;pose('sword');
    ok(a&&b&&own(),'a villain shows its own weapon from the card, and any other weapon when it holds one')}
  const fx=fs.readFileSync(new URL('../src/effects3d.js',import.meta.url),'utf8');ok(/vxCast=\{villains:true,kits:true,shade:true,bosses:true,me:true\}/.test(fx),'villains, playing as a villain, heroes as enemies, your double and the bosses with a block body are drawn in blocks');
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
    ok(a&&b&&a!==b&&at(101)===a&&at(201)===b&&H.top('foe:Necromancer')>30,'two villains of one kind keep their own bodies when the drawing order changes');
    const {XRAY_MAT:X}=await import('../three/voxel.js'),now=()=>[X.transparent,X.opacity,X.depthWrite,X.color.getHex()].join(),was=now(),me=(uid,x,o)=>({...rec(uid,x),foe:false,...o});H.update([me('p1',300),me('p2',400,{stealth:1}),me('p3',500,{shade:1}),me('p4',600,{riv:true})],2);H.update([me('p1',300),me('p2',400),me('p3',500),me('p4',600,{riv:true})],2.1);
    ok(now()===was&&H.xray(true)===3,'the gold outline behind walls stays as it is when a body turns see-through or into a shade, and never shows an opponent in a match')}
  {const o=new Array(MOVE_ROW).fill(0);ok(movePose(MOVES.Puppeteer,null,0,1,o)===0&&movePose(MOVES.Puppeteer,'hit',.9,1,o)===0&&movePose(MOVES.Puppeteer,'wind',1,1,o)===1,'a villain goes back to its normal stance after a hit')}
  {const k=(t,n)=>{const i=fx.indexOf(t);return i>=0&&new RegExp("\\n? ?(?:'"+n+"'|"+n.replace(/ /g,'\\ ')+")[(:]").test(fx.slice(i,fx.indexOf('\n};',i)>0?fx.indexOf('\n};',i):i+14000))},far=['Necromancer','Toxin Alchemist','Soul Stealer','Puppeteer','Void Empress','Mad Scientist','Gravity Weaver','Chrono Thief','Swarm Queen','Ice Archmage'],bl=fx.slice(fx.indexOf('const VX_BLOW={'),fx.indexOf('function vxFoeBlow'));
    ok(far.every(n=>k('const VX_SHOT={',n))&&names.filter(n=>!far.includes(n)).every(n=>bl.includes("'"+n+"':")),'the 10 villains who shoot or cast have a shot of their own in 3D, and the other 10 a blow of their own')}}
// Voxel villains Phase 7: the first five bosses in blocks (bosses.js), in every pose their rules can leave them in
{const {VX_POSE_TEST:P}=await import('../three/voxel.js'),{bossModel,poseBoss,BOSS_BLOCKS}=await import('../three/bosses.js'),{BOSS_FACES}=await import('../three/boss-faces.js'),{FOE}=await import('../three/joined.js'),fs=await import('node:fs');
  const g=fs.readFileSync(new URL('../src/game.js',import.meta.url),'utf8'),first=[...g.matchAll(/boss:'([^']+)',ah:/g)].map(m=>m[1]).slice(0,5);
  ok(first.length===5&&first.every(n=>BOSS_BLOCKS.has(n)),'the first five stage bosses have block bodies ('+first.join(', ')+')');
  ok(['Gloom Eye','Banshee Phantasm','Chitin Horror','Spore Brute'].every(n=>{const F=BOSS_FACES[n];return F&&F.rows.length>15&&F.pal.length>=8&&F.rows.join('').split('').every(c=>c===' '||F.pal[c.charCodeAt(0)-97]!==undefined)}),'four boss faces come from their repaired pictures, every block with a colour');
  const ACTS={'Crystal Scurrier':[['spray','cone',.65],['aim','line',.62],['charge'],['slam','circle',.6],['burrow'],['erupt','circle',.6]],'Gloom Eye':[['beamAim','beam',.8],['beam'],['slam3','spots',.85],['pulse','circle',.7],['gaze','gaze',2.2],['call'],['slam','circle',.5]],
    'Banshee Phantasm':[['wail','wail',1.1],['wailGo'],['drift'],['tether','tether',1.1],['aim','line',.8],['charge'],['slam','circle',.8]],'Chitin Horror':[['chitinAim','line',.8],['chitinCharge'],['webSpit','line',.7],['slam','circle',.6]],'Spore Brute':[['sporeSlam','circle',.9],['sporeCast','spots',.8],['toxicStorm','storm',1.4],['call']]};
  const rec=h=>Object.assign({kind:'boss',x:0,y:0,face:0,size:1,act:'walk',actT:1,moving:false,flash:0,phase:0},h),fin=M=>{M.root.updateMatrixWorld(true);let k=true;M.root.traverse(o=>{if(!o.matrixWorld.elements.every(Number.isFinite)||o.isInstancedMesh&&!o.instanceMatrix.array.every(Number.isFinite))k=false});return k};
  let bad='',most=0,marks=true;const M5={};
  for(const n of first){const M=bossModel(n);M5[n]=M;let meshes=0,t=10;M.root.traverse(o=>{if(o.isMesh)meshes++;if(o.isMesh&&!o.material.userData.nomark&&o.material.userData.mark.value!==FOE)marks=false});most=Math.max(most,meshes);
    const run=(h,k=5)=>{for(let i=0;i<k;i++){t+=.05;poseBoss(M,rec(h),t);if(!fin(M))bad=bad||n+' '+h.act}};
    run({act:'rise',actT:.9});run({act:'rise',actT:.1});run({act:'walk',moving:true,x:9});
    for(const [a,k,d] of ACTS[n]){const tel=k?{k,dur:d}:null,buried=a==='burrow'||a==='erupt';run({act:a,actT:(d||1)*.6,tel,buried});run({act:a,actT:.05,tel,buried});run({act:'walk'})}
    run({stag:3});run({flash:.2,recoil:.1});run({act:'final',fin:0,actT:1});run({act:'final',fin:1,actT:.4});run({},12);run({phase:2,eyeT:3,eyeA:2},12);run({ghost:true});for(const q of[.1,.4,.8,.99])run({act:'die',die:q},2)}
  ok(!bad,'the five bosses hold together in every act, the final attack, a guard break, rising, burrowing and death'+(bad?' ('+bad+')':''));
  ok(most<=40&&marks,'each boss is drawn in at most '+most+' pieces and carries the enemy outline');
  {const M=M5['Crystal Scurrier'],z=()=>{M.cry[0].updateMatrixWorld(true);return M.cry[0].matrixWorld.elements[14]};let t=50;const at=(h,d)=>{t+=d;poseBoss(M,rec(h),t)};at({},.05);const z0=z();at({act:'final',fin:0,actT:.2},.05);at({act:'final',fin:1,actT:.9},.05);at({act:'final',fin:1,actT:.6},.3);const z1=z();at({act:'walk'},.05);const s0=M.cry[0].scale.x;at({},2);
    ok(z1>z0+30&&s0<.1&&M.cry[0].scale.x>.99,'the Scurrier\'s crystals fly up in Shard Storm and grow back after ('+z0.toFixed(0)+' to '+z1.toFixed(0)+' high)')}
  {const M=M5['Gloom Eye'];let shut=0,open=0;for(let i=0;i<400;i++){poseBoss(M,rec({}),100+i*.05);const e=M.pm.instanceMatrix.array,L=Math.hypot(e[8],e[9],e[10]);if(L>4)shut++;else if(L<1)open++}
    poseBoss(M,rec({act:'call',actT:.3}),130);poseBoss(M,rec({act:'call',actT:.2}),130.2);const jaw=M.jaw.rotation.y;for(let i=0;i<20;i++)poseBoss(M,rec({eyeT:3,eyeA:1}),131+i*.05);
    ok(shut>0&&open>shut&&jaw>.3&&M.open>.9,'the Gloom Eye\'s little eyes blink, its jaw opens to roar and its back eye opens when the rules open it')}
  {const M=M5['Banshee Phantasm'];poseBoss(M,rec({}),200);poseBoss(M,rec({act:'wail',actT:.05,tel:{k:'wail',dur:1.1}}),200.5);const j=M.jaw.rotation.y;P.poseHero(M,rec({ghost:true}),201);const a=M.alpha;P.poseHero(M,rec({}),201.1);
    ok(j>.4&&a<.5&&M.alpha===1,'the Banshee\'s jaw drops to wail, and she is see-through only while she drifts')}
  {const M=M5['Chitin Horror'];let t=300;poseBoss(M,rec({phase:1}),t);const on=M.plates.every(q=>q.visible)&&!M.flesh.visible;for(let i=0;i<40;i++)poseBoss(M,rec({phase:2}),t+=.05);
    const D=bossModel('Chitin Horror');let u=1;for(let i=0;i<10;i++)poseBoss(D,rec({}),u+=.05);for(let i=0;i<10;i++)poseBoss(D,rec({act:'die',die:i/10}),u+=.05);
    ok(on&&M.plates.every(q=>!q.visible)&&M.flesh.visible&&!D.flesh.visible,'the Chitin Horror\'s plates come off in the molt and leave its soft body, and not when it dies before the molt')}
  {const M=M5['Spore Brute'];let t=400;poseBoss(M,rec({}),t);poseBoss(M,rec({act:'sporeCast',actT:.05,tel:{k:'spots',dur:.8}}),t+=.05);const big=M.shr[0].scale.x;poseBoss(M,rec({}),t+=.05);const gone=M.shr[0].scale.x;for(let i=0;i<40;i++)poseBoss(M,rec({}),t+=.05);
    const back=M.shr[0].scale.x;let low=1e9;for(let i=0;i<30;i++){poseBoss(M,rec({act:'die',die:i/30}),t+=.05);M.root.updateMatrixWorld(true);for(const a of M.arm){const e=a.el.matrixWorld.elements;low=Math.min(low,e[14]+e[2]*38)}}
    ok(big>1.3&&gone<.05&&back>.99&&low>-2,'the Spore Brute\'s mushrooms swell before the spores fly, burst and grow back, and its fists stay on the ground when it falls ('+low.toFixed(0)+')')}}
// Voxel villains Phase 8: the other five bosses in blocks (bosses.js): the Amalgam's split and stretching arm, the Ghoul's plates and sword, the Dread's tail, the Weaver's arms and star, the King's eyes
{const {bossModel,poseBoss,BOSS_BLOCKS}=await import('../three/bosses.js'),{BOSS_FACES}=await import('../three/boss-faces.js'),{FOE}=await import('../three/joined.js'),fs=await import('node:fs');
  const g=fs.readFileSync(new URL('../src/game.js',import.meta.url),'utf8'),late=[...g.matchAll(/boss:'([^']+)',(?:label:'[^']*',)?ah:/g)].map(m=>m[1]).slice(5,10);
  ok(late.length===5&&late.every(n=>BOSS_BLOCKS.has(n))&&BOSS_BLOCKS.size===10,'all ten stage bosses have block bodies, the later five too ('+late.join(', ')+')');
  ok(['Flesh Amalgam/left','Flesh Amalgam/middle','Flesh Amalgam/right','Flesh Amalgam/chest','Rusted Ghoul','Cyber Dread','Void Weaver'].every(n=>{const F=BOSS_FACES[n];return F&&F.rows.length>15&&F.pal.length>=8&&F.rows.join('').split('').every(c=>c===' '||F.pal[c.charCodeAt(0)-97]!==undefined)}),'seven more faces come from the later bosses\' repaired pictures, every block with a colour');
  const ACTS={'Flesh Amalgam':[['fleshGrasp','line',.85],['fleshBile','spots',.9],['slam','circle',.5]],'Rusted Ghoul':[['ghoulHook','ghoulHook',.9],['ghoulCleave','cone',.9],['slam','circle',.5]],
    'Cyber Dread':[['cyberGrid','cyberGrid',1.1],['missileLock','missileLock',.9],['slam','circle',.5]],'Void Weaver':[['threadCut','threads',1.1],['voidOrb','voidOrb',.9],['slam','circle',.5]],'Nameless King':[['aim','line',.6],['charge'],['nova','circle',.6],['call'],['slam','circle',.4]]};
  const rec=h=>Object.assign({kind:'boss',x:0,y:0,face:0,size:1,act:'walk',actT:1,moving:false,flash:0,phase:0},h),fin=M=>{M.root.updateMatrixWorld(true);let k=true;M.root.traverse(o=>{if(!o.matrixWorld.elements.every(Number.isFinite)||o.isInstancedMesh&&!o.instanceMatrix.array.every(Number.isFinite))k=false});return k};
  const at=o=>{const e=o.matrixWorld.elements;return[e[12],e[13],e[14]]},far=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1],a[2]-b[2]);
  let bad='',most=0,marks=true;
  for(const n of late){const M=bossModel(n);let meshes=0,t=10;M.root.traverse(o=>{if(o.isMesh)meshes++;if(o.isMesh&&!o.material.userData.nomark&&o.material.userData.mark.value!==FOE)marks=false});most=Math.max(most,meshes);
    const run=(h,k=5)=>{for(let i=0;i<k;i++){t+=.05;poseBoss(M,rec(h),t);if(!fin(M))bad=bad||n+' '+(h.act||'walk')}};
    run({act:'rise',actT:.9});run({act:'rise',actT:.1});run({act:'walk',moving:true,x:9});
    for(const [a,k,d] of ACTS[n]){const tel=k?{k,dur:d}:null;run({act:a,actT:(d||1)*.6,tel,reach:220});run({act:a,actT:.05,tel,reach:220});run({act:'walk'})}
    run({stag:3});run({flash:.2,recoil:.1});run({phase:1},12);run({phase:2},12);run({side:1},4);run({side:2,down:true},10);run({over:true,open:2,tailCut:true},20);run({},4);
    run({act:'final',fin:0,actT:1});run({act:'final',fin:1,actT:.4});run({},12);for(const q of[.1,.4,.8,.99])run({act:'die',die:q},2)}
  ok(!bad,'the five later bosses hold together in every act, both phases, the split, a downed body, overheating, an open guard, a cut tail, the final attack and death'+(bad?' ('+bad+')':''));
  ok(most<=40&&marks,'each of them is drawn in at most '+most+' pieces and carries the enemy outline');
  {const M=bossModel('Flesh Amalgam'),vis=()=>M.heads.map(H=>+H.hd.visible).join('');let t=1;const at1=h=>{t+=.05;poseBoss(M,rec(h),t)};at1({});const whole=vis();at1({side:1});const s1=vis()+(M.tear[1].visible?'t':'');at1({side:2});const s2=vis()+(M.tear[0].visible?'t':'');at1({phase:2});const seam=M.seam.visible;
    for(let i=0;i<10;i++)at1({});const A=()=>M.arm[M.ga],d0=(M.root.updateMatrixWorld(true),far(at(A().sh),at(A().hd)));for(let i=0;i<12;i++)at1({act:'fleshGrasp',actT:.85-i*.07,tel:{k:'line',dur:.85},reach:220});
    let d1=0,k=0;for(let i=0;i<8;i++){at1({});M.root.updateMatrixWorld(true);d1=Math.max(d1,far(at(A().sh),at(A().hd)));k=Math.max(k,A().el.scale.x)}for(let i=0;i<20;i++)at1({});const back=A().el.scale.x;for(let i=0;i<30;i++)at1({side:2,down:true});
    ok(whole==='111'&&s1==='101t'&&s2==='010t'&&seam&&d1>200&&d1>d0*2.5&&k>3&&back===1&&M.inner.position.z<-10,'the Flesh Amalgam splits its three heads between two torn bodies and shows a seam once rejoined, its arm stretches to grab one 220 away ('+d0.toFixed(0)+' to '+d1.toFixed(0)+'), and a downed body slumps')}
  {const M=bossModel('Rusted Ghoul'),D=bossModel('Rusted Ghoul'),on=ph=>M.plates.filter(q=>q.userData.ph===ph&&q.visible).length,n1=M.plates.filter(q=>q.userData.ph===1).length,n2=M.plates.filter(q=>q.userData.ph===2).length;let t=1;
    for(let i=0;i<5;i++)poseBoss(M,rec({}),t+=.05);const a=[on(1),on(2)];for(let i=0;i<40;i++)poseBoss(M,rec({phase:1}),t+=.05);const b=[on(1),on(2)];for(let i=0;i<40;i++)poseBoss(M,rec({phase:2}),t+=.05);const c=[on(1),on(2)];
    let u=1;for(let i=0;i<5;i++)poseBoss(D,rec({}),u+=.05);for(let i=0;i<10;i++)poseBoss(D,rec({act:'die',die:i/10}),u+=.05);
    ok(n1>=2&&n2>=2&&a[0]===n1&&a[1]===n2&&b[0]===0&&b[1]===n2&&c[0]+c[1]===0&&D.plates.every(q=>q.visible),'the Rusted Ghoul\'s plates break off at half life ('+n1+') and in its last stand ('+n2+'), and stay on if it dies first')}
  {const M=bossModel('Rusted Ghoul');let t=1,rest=1e9;for(let i=0;i<20;i++){poseBoss(M,rec({moving:i>9}),t+=.05);rest=Math.min(rest,M.tip.z)}for(let i=0;i<10;i++)poseBoss(M,rec({act:'final',fin:0,actT:2.2-i*.2}),t+=.05);const up=M.tip.z;
    poseBoss(M,rec({act:'final',fin:1,actT:.5}),t+=.05);poseBoss(M,rec({act:'final',fin:1,actT:.05}),t+=.05);let low=1e9;for(let i=0;i<8;i++){poseBoss(M,rec({}),t+=.05);low=Math.min(low,M.tip.z)}
    const D=bossModel('Rusted Ghoul');let u=1,hand=1e9,end=1e9;for(let i=0;i<5;i++)poseBoss(D,rec({}),u+=.05);for(let i=0;i<=20;i++){poseBoss(D,rec({act:'die',die:i/20}),u+=.05);D.root.updateMatrixWorld(true);hand=Math.min(hand,...D.arm.map(a=>a.hd.matrixWorld.elements[14]));end=Math.min(end,D.tip.z)}
    ok(M.blade>=M.H*.6&&rest>-1.5&&up>M.H&&low<0&&low>-12&&hand>0&&end>-1.5,'the Rusted Ghoul\'s long sword ('+M.blade+' against its height of '+M.H+') rests and drags on the ground without sinking in, goes up over its head in its final attack and is driven into the ground ('+up.toFixed(0)+' to '+low.toFixed(0)+'), and its hands land on the ground when it falls')}
  {const M=bossModel('Cyber Dread'),gz=()=>-(74+M.inner.position.z),N=M.ts.length;let t=1,above=1e9;for(let i=0;i<30;i++){poseBoss(M,rec({moving:i%2===0}),t+=.05);above=Math.min(above,...M.ts.map(s=>s.z-gz()))}
    for(let i=0;i<30;i++)poseBoss(M,rec({act:'final',fin:0,actT:Math.max(.05,2.2-i*.1)}),t+=.05);let plug=-1e9;for(let i=0;i<30;i++){poseBoss(M,rec({act:'final',fin:i<15?0:1,actT:i<15?.05:.5}),t+=.05);const s=M.ts[N-1];plug=Math.max(plug,s.z-Math.sin(s.p)*s.l/2-gz())}
    const C=bossModel('Cyber Dread');let u=1;for(let i=0;i<10;i++)poseBoss(C,rec({}),u+=.05);for(let i=0;i<20;i++)poseBoss(C,rec({tailCut:true}),u+=.05);const g2=-(74+C.inner.position.z),lies=C.ts.slice(3).every(s=>Math.abs(s.z-g2-2)<1);
    for(let i=0;i<60;i++)poseBoss(C,rec({tailCut:true}),u+=.05);
    ok(above>0&&plug<0&&lies&&C.ts.slice(3).every(s=>s.w<.01)&&C.ts.slice(0,3).every(s=>s.w>2),'the Cyber Dread\'s tail trails above the ground, plugs into it in its final attack, and when cut leaves a stump while the rest drops and is gone after a few seconds')}
  {const M=bossModel('Void Weaver'),sc=()=>M.star.scale.x;let t=1;for(let i=0;i<10;i++)poseBoss(M,rec({}),t+=.05);const rest=sc();
    for(let i=0;i<20;i++)poseBoss(M,rec({act:'final',fin:0,actT:Math.max(.05,2.2-i*.12)}),t+=.05);const big=sc();for(let i=0;i<10;i++)poseBoss(M,rec({act:'final',fin:1,actT:Math.max(.02,.9-i*.1)}),t+=.05);const small=sc();
    M.root.updateMatrixWorld(true);const hands=M.arm.map(a=>at(a.hd)),apart=hands.every((h,i)=>hands.every((q,j)=>i===j||far(h,q)>8));
    ok(M.arm.length===4&&apart&&big>rest*2&&small<rest*.6,'the Void Weaver has four arms, and its star grows in its final attack and collapses ('+rest.toFixed(2)+' to '+big.toFixed(2)+' to '+small.toFixed(2)+')')}
  {const M=bossModel('Nameless King'),open=()=>M.eyes.filter(e=>e.o>.5).length;let t=1;for(let i=0;i<60;i++)poseBoss(M,rec({}),t+=.05);const rest=open();
    for(let i=0;i<40;i++)poseBoss(M,rec({act:'final',fin:1,actT:.5}),t+=.05);const all=open();for(let i=0;i<40;i++)poseBoss(M,rec({act:'die',die:Math.min(.99,i/30)}),t+=.05);const dead=open();
    ok(M.eyes.length>=12&&rest>0&&rest<M.eyes.length&&all===M.eyes.length&&dead===0,'the Nameless King\'s cloak has '+M.eyes.length+' eyes: some open at rest ('+rest+'), all of them in its final attack, and they close as it dies')}}
// Phase 5.1: the 20 heroes in blocks, built from their cards the way the villains are (heroes.js), with their own moves and walks
{const {VX_POSE_TEST:P}=await import('../three/voxel.js'),{HEROES}=await import('../three/heroes.js'),{HERO_MOVES,GAITS,HIT}=await import('../three/moves.js'),fs=await import('node:fs'),g=fs.readFileSync(new URL('../src/game.js',import.meta.url),'utf8');
  const names=[...g.match(/hero:\{([^}]*)\}/)[1].matchAll(/(?:'([^']+)'|(\w+)):'/g)].map(m=>m[1]||m[2]);
  ok(names.length===20&&names.every(n=>HEROES[n]&&HERO_MOVES[n]&&GAITS[HERO_MOVES[n].gait])&&Object.keys(HEROES).length===20&&Object.keys(HERO_MOVES).length===20,'every one of the 20 heroes has its own block body, moves and walk');
  ok(new Set(names.map(n=>HERO_MOVES[n].gait)).size>=5&&names.every(n=>HERO_MOVES[n].hold&&HERO_MOVES[n].cast),'the heroes walk in '+new Set(names.map(n=>HERO_MOVES[n].gait)).size+' ways, and each has a held (charged) pose and a cast of its own');
  const w=64,h=64,img=(r,q,b)=>{const d=new Uint8ClampedArray(w*h*4);for(let y=10;y<34;y++)for(let x=20;x<44;x++){const i=(y*w+x)*4;d[i]=r;d[i+1]=q;d[i+2]=b;d[i+3]=255}return d},head={w,h,front:img(90,60,40),side:img(60,90,40),back:img(40,40,90),cx:32,sx:32,top:34,k:.75,face:4};
  const build=n=>P.rigModel({w:'own'},n,{head}),dif=(a,b)=>Math.hypot(...a.map((v,i)=>v-b[i]));
  let most=0,boxes=0,off='',still=[],deep=[],sink=[];
  for(const n of names){const M=build(n);let t=10,meshes=0;M.root.traverse(o=>{if(o.isMesh)meshes++});most=Math.max(most,meshes);boxes+=M.boxes;
    const tip=()=>{let z=1e9;for(const q of M.grips)if(q.G.visible&&q.o.reach){const e=q.G.matrixWorld.elements,k=q.o.strike==='blade'?-1:1;z=Math.min(z,e[14]+e[10]*k*q.o.reach)}return z};
    const hold=(x,k=14)=>{for(let i=0;i<k;i++)P.poseHero(M,{name:n,spec:{},art:{head},weapon:'own',size:1,x:0,y:0,face:0,hit:0,dash:-1,getup:1,rise:1,uid:1,anim:'idle',...x},t+=.05);M.root.updateMatrixWorld(true);M.root.traverse(o=>{if(!o.matrixWorld.elements.every(Number.isFinite))off=off||n+' '+(x.act||x.anim)});return[...M.armR.quaternion.toArray(),...M.armL.quaternion.toArray(),...M.body.quaternion.toArray()]};
    const rest=hold({}),wind=hold({act:'wind',u:.95,atk:true,anim:'attack'}),hit=hold({act:'hit',u:HIT.land,atk:true,anim:'attack'}),held=hold({act:'hold',u:1,anim:'charge'}),cast=hold({act:'cast',u:.5,anim:'cast'});
    if(dif(rest,wind)<.35||dif(wind,hit)<.2||dif(rest,held)<.3||dif(rest,cast)<.3)still.push(n);
    for(const x of [{act:'wind',u:.95,atk:true,anim:'attack'},{act:'hit',u:HIT.land,atk:true,anim:'attack'},{act:'hold',u:1,anim:'charge'},{anim:'walk',moving:true,ph:1},{anim:'run',moving:true,sprint:true,ph:4}]){hold(x,6);if(tip()<-3)deep.push(n+' '+(x.act||x.anim))}
    hold({anim:'walk',moving:true,walk:22});sink.push([n,M.body.position.z])}
  {const base=sink.find(o=>o[0]==='Detective')[1];sink=sink.filter(([n,z])=>HERO_MOVES[n].gait==='drift'?z<base+2:Math.abs(z-base)>2).map(([n,z])=>n+' '+(z-base).toFixed(1))}
  ok(!off,'all 20 heroes hold together in their own moves, held poses, casts and walks'+(off?' ('+off+')':''));
  ok(!still.length,'a hero\'s wind-up differs from standing, the hit from the wind-up, and the held pose and the cast from standing'+(still.length?' ('+still.join(', ')+')':''));
  ok(most<=50&&boxes>names.length*120,'their boxes are joined: at most '+most+' pieces to draw a hero, for '+Math.round(boxes/20)+' boxes on average');
  ok(!deep.length,'no hero weapon goes into the ground'+(deep.length?' ('+deep.slice(0,4).join(', ')+')':''));
  ok(!sink.length,'the Phantom, the Voidwalker and the Gravity Mage float as they move, and the others walk on the ground'+(sink.length?' ('+sink.join(', ')+')':''));
  {const M=build('Gunslinger'),px={w:1,h:1,front:[200,200,200,255],ax:0,ay:0,k:.75,z0:0},pose=o=>P.poseHero(M,{name:'Gunslinger',spec:{},art:{head},weapon:'own',size:1,x:0,y:0,face:0,hit:0,dash:-1,anim:'idle',getup:1,rise:1,...o},10);pose({});const a=!M.offOwn.visible&&!M.offG;pose({offArt:px});const b=M.offOwn.visible&&!M.offG;
    ok(a&&b,'the Gunslinger\'s second gun shows only while Dual Guns is on')}
  {const M=build('Detective'),pose=weapon=>P.poseHero(M,{name:'Detective',spec:{},art:{head},weapon,size:1,x:0,y:0,face:0,hit:0,dash:-1,anim:'idle',getup:1,rise:1},10),own=()=>M.grips.every(q=>q.G.visible);pose('own');const a=own()&&!M.wpnG;pose('sword');const b=!M.grips.some(q=>q.G.visible)&&!!M.wpnG;
    ok(a&&b,'a hero shows the weapon from the card, and any other weapon when it holds one')}}
// Weight and life on all 40 block bodies (VOXEL_CAMERA_PLAN A6): lean into turns, tilt when speeding up, squash on landing,
// cloth that swings past and settles, breathing and looking round. Each body runs, turns, stops, stands and jumps.
/* Phase 18 (2026-12-20): the smooth-body trial. The bodies in SMOOTH.who (first the 10 of the trial, then all 18 women, and since 2026-12-24 the men as
   well: all 40) get rounded boxes with normals that turn round them, for a few thousand more triangles each; everyone else is built as before */
{const {VX_POSE_TEST:P}=await import('../three/voxel.js'),{HEROES}=await import('../three/heroes.js'),{SMOOTH}=await import('../three/joined.js');
  const look=n=>{const M=P.rigModel(HEROES[n]?{w:'own'}:{w:'sword',wv:'sword'},n,{});let tri=0;const nr=new Set();M.root.traverse(o=>{if(o.isMesh&&o.geometry.index&&o.geometry.attributes.lit){tri+=o.geometry.index.count/3;const N=o.geometry.attributes.normal.array;for(let i=0;i<N.length;i+=3)nr.add(N[i]+','+N[i+1]+','+N[i+2])}});M.dispose();return{tri,nr:nr.size}};
  const trial=[...SMOOTH.who],round=trial.map(look);HEROES['~flat']=(M,J)=>J.A(J.I,[[8,9,10,0x806040,0,0,20]]);const flat=look('~flat');delete HEROES['~flat'];
  ok(trial.slice().sort().join()===[...WOMEN,...MEN].sort().join()&&round.every(r=>r.nr>60)&&flat.nr<=6&&round.every(r=>r.tri<20000),'smooth bodies: all '+trial.length+' characters are rounded, with normals that turn round their edges, under 20k triangles a body, and any other body stays as it was')}
/* Phase 17 (2026-12-20): every movement, on five characters (heroes and villains) and a form, posed one at a time with the body's own life
   turned off (still) so only the pose is measured */
{const {VX_POSE_TEST:P}=await import('../three/voxel.js'),{HEROES}=await import('../three/heroes.js');
  const w=64,hh=64,img=(r,q,b)=>{const d=new Uint8ClampedArray(w*hh*4);for(let y=10;y<34;y++)for(let x=20;x<44;x++){const i=(y*w+x)*4;d[i]=r;d[i+1]=q;d[i+2]=b;d[i+3]=255}return d},head={w,h:hh,front:img(90,60,40),side:img(60,90,40),back:img(40,40,90),cx:32,sx:32,top:34,k:.75,face:4};
  const names=['Detective','Ranger','Firefighter','Necromancer','Druid','Wolf Form'],bad={};const fail=(k,n)=>(bad[k]=bad[k]||[]).push(n);
  for(const n of names){const M=P.rigModel(HEROES[n]?{w:'own'}:{w:'sword',wv:'sword'},n,{head});
    const at=(o,t=5)=>{P.poseHero(M,{name:n,spec:{},art:{head},weapon:HEROES[n]?'own':'sword',size:1,x:0,y:0,face:0,hit:0,dash:-1,getup:1,rise:1,uid:1,anim:'idle',jump:-1,still:1,...o},t);
      return{tilt:M.body.rotation.y,bz:M.body.position.z,sway:M.inner.rotation.x,lL:M.legL.rotation.y,lR:M.legR.rotation.y,aL:M.armL.rotation.y,aR:M.armR.rotation.y,z:M.inner.position.z}};
    const st=at({});let lo=0,hi=0;for(let t=0;t<16;t+=.25){const q=at({},t);lo=Math.min(lo,q.sway);hi=Math.max(hi,q.sway)}if(!(lo<-.015&&hi>.015))fail('idle',n);
    const wk=at({anim:'walk',moving:true,walk:1}),rn=at({anim:'run',moving:true,walk:1,tier:3});if(!(rn.tilt>wk.tilt+.1&&Math.abs(rn.lL)>Math.abs(wk.lL)))fail('run',n);
    let a0=at({anim:'climb',up:0}),a1=at({anim:'climb',up:(16+24)/4});if(!(Math.abs((a0.lL-a0.lR)-(a1.lL-a1.lR))>.5&&a1.aL<-1&&a1.aR<-1))fail('climb',n);
    const cr=at({crouch:1});if(!(cr.bz<st.bz-4))fail('crouch',n);
    const air=at({anim:'jump',air:.5});if(!(Math.abs(air.lL)>.5))fail('jump',n);
    const hit=at({anim:'hit',hit:.2});if(!(hit.tilt<-.3&&hit.lR>.3))fail('hit',n);
    const f0=at({dead:true,fall:.15}),f1=at({dead:true,fall:.6}),f2=at({dead:true,fall:1});
    if(!(f0.tilt<0&&f0.tilt>-.4&&f0.lR>.2&&f1.tilt<-.2&&f1.tilt>-1.5&&Math.abs(f2.tilt+Math.PI/2)<.01&&f2.bz<8))fail('die',n);
    M.dispose()}
  const B=Object.entries(bad).map(([k,v])=>k+': '+v.join(', ')).join('; ');
  ok(!B,'every movement on 5 characters and Wolf Form: standing shifts its weight, running leans and strides more than walking, climbing goes hand over hand, a jump crouches and tucks, a hit knocks back onto a foot, and dying staggers, falls and lies flat'+(B?' ('+B+')':''))}
{const {VX_POSE_TEST:P,LIFE}=await import('../three/voxel.js'),{HEROES}=await import('../three/heroes.js'),{VILLAINS}=await import('../three/villains.js');
  const w=64,h=64,img=(r,q,b)=>{const d=new Uint8ClampedArray(w*h*4);for(let y=10;y<34;y++)for(let x=20;x<44;x++){const i=(y*w+x)*4;d[i]=r;d[i+1]=q;d[i+2]=b;d[i+3]=255}return d},head={w,h,front:img(90,60,40),side:img(60,90,40),back:img(40,40,90),cx:32,sx:32,top:34,k:.75,face:4};
  const names=[...Object.keys(HEROES),...Object.keys(VILLAINS)],bad={tilt:[],roll:[],settle:[],land:[],look:[],flow:[],off:[],jump:[],still:[]};
  for(const n of names){const M=P.rigModel(HEROES[n]?{w:'own'}:{w:'sword',wv:'sword'},n,{head});let t=5,x=0,y=0,face=0;const dt=1/60;
    const step=(o,k)=>{for(let i=0;i<k;i++){t+=dt;if(o.vx||o.vy){x+=o.vx*dt;y+=o.vy*dt}if(o.turn!==undefined){const d=Math.atan2(Math.sin(o.turn-face),Math.cos(o.turn-face));face+=Math.max(-14*dt,Math.min(14*dt,d))}
      P.poseHero(M,{name:n,spec:{},art:{head},weapon:HEROES[n]?'own':'sword',size:1,x,y,face,hit:0,dash:-1,getup:1,rise:1,uid:1,anim:'idle',jump:-1,...o.h},t);if(o.each)o.each()}};
    const run={anim:'run',moving:true,sprint:true};
    step({h:{}},60);let tilt=0,flowMax=0;step({vx:260,vy:0,h:run,each:()=>{tilt=Math.max(tilt,M.life.f);flowMax=Math.max(flowMax,M.flow||0)}},40);if(!(tilt>.2))bad.tilt.push(n);
    step({vx:260,vy:0,h:run},120);if(Math.abs(M.life.f)>.05||Math.abs(M.life.s)>.05||Math.abs(M.body.rotation.x)>.01)bad.settle.push(n);
    if(M.flow!==undefined&&(!(flowMax>1.03)||Math.abs(M.flow-1)>.05))bad.flow.push(n+' '+flowMax.toFixed(2)+'/'+M.flow.toFixed(2));
    // a quarter turn toward +y: the body leans toward +y (rotation about x below zero) and the cloth swings out
    let roll=0;for(let i=0;i<24;i++){const a=Math.min(Math.PI/2,i/24*Math.PI/2*1.3);step({vx:260*Math.cos(a),vy:260*Math.sin(a),turn:a,h:run,each:()=>{roll=Math.min(roll,M.body.rotation.x)}},1)}if(!(roll<-.03))bad.roll.push(n+' '+roll.toFixed(3));
    step({vx:0,vy:260,turn:Math.PI/2,h:run},40);
    // stop and stand: after a while it looks round, and it keeps breathing
    let look=0;step({h:{}},60*8);for(let i=0;i<60*6;i++){step({h:{}},1);look=Math.max(look,Math.abs(M.life.look))}if(!(look>.1&&look<=LIFE.look*1.15))bad.look.push(n+' '+look.toFixed(2));
    // a water-border jump and the landing
    for(let i=0;i<=30;i++)step({h:{anim:'jump',jump:i/30}},1);let sq=1;step({h:{},each:()=>{sq=Math.min(sq,M.body.scale.z)}},8);if(!(sq<.95))bad.land.push(n+' '+sq.toFixed(3));
    // a jump in place (respawn, new stage) is not a run
    x+=1500;step({h:{}},1);if(Math.abs(M.life.f)>.001||Math.abs(M.life.s)>.001)bad.jump.push(n);
    // Reduced motion (still): none of it
    step({vx:260,vy:0,h:{...run,still:true}},10);if(M.body.rotation.x!==0||M.swF!==0)bad.still.push(n);
    step({vx:-260,vy:0,turn:Math.PI,h:run},30);LIFE.off=true;step({vx:260,vy:200,turn:.6,h:run},10);if(M.body.rotation.x!==0||M.swF!==0)bad.still.push(n+' (Camera motion: Reduced)');LIFE.off=false;
    M.root.updateMatrixWorld(true);M.root.traverse(o=>{if(!o.matrixWorld.elements.every(Number.isFinite))bad.off.push(n)})}
  const why=k=>bad[k].length?' ('+[...new Set(bad[k])].slice(0,4).join(', ')+')':'';
  ok(names.length===40&&!bad.off.length,'all 40 block bodies keep together with weight and life on'+why('off'));
  ok(!bad.tilt.length&&!bad.settle.length,'every body tilts forward when a run starts and stands straight again once the speed is steady'+why('tilt')+why('settle'));
  ok(!bad.roll.length,'every body leans into a turn, toward the inside'+why('roll'));
  ok(!bad.flow.length,'cloth lifts a little past its running height and settles back'+why('flow'));
  ok(!bad.land.length,'every body squashes a little on landing from a jump'+why('land'));
  ok(!bad.look.length,'every body looks round after standing still, never more than '+LIFE.look+' each way'+why('look'));
  ok(!bad.jump.length&&!bad.still.length,'a jump in place gives no lean, and with Reduced motion (the system\'s or the camera setting) there is none at all'+why('jump')+why('still'))}

// The Detective's Wolf Form is built in blocks too (FORMS in heroes.js), with claw moves of its own (FORM_MOVES in moves.js)
{const {VX_POSE_TEST:P,createHeroes}=await import('../three/voxel.js'),{FORMS}=await import('../three/heroes.js'),{FORM_MOVES,GAITS,HIT}=await import('../three/moves.js'),{Group}=await import('../vendor/three.module.js'),fs=await import('node:fs'),fx=fs.readFileSync(new URL('../src/effects3d.js',import.meta.url),'utf8');
  const M=P.wolfModel(),F=FORM_MOVES['Wolf Form'];let meshes=0,off=false,t=10;M.root.traverse(o=>{if(o.isMesh)meshes++});
  ok(FORMS['Wolf Form']&&F&&GAITS[F.gait]&&F.hold&&F.cast&&M.ownHead&&M.own&&M.own.includes('claws')&&meshes<=50&&M.boxes>60,'the Wolf Form is a joined block body ('+meshes+' pieces, '+M.boxes+' boxes) with its own head, claws, walk, held pose and howl');
  const hold=x=>{for(let i=0;i<14;i++)P.poseHero(M,{name:'Wolf Form',spec:{},art:{},size:1,x:0,y:0,face:0,hit:0,dash:-1,getup:1,rise:1,uid:1,anim:'idle',...x},t+=.05);M.root.updateMatrixWorld(true);M.root.traverse(o=>{if(!o.matrixWorld.elements.every(Number.isFinite))off=true});return[...M.armR.quaternion.toArray(),...M.armL.quaternion.toArray(),...M.body.quaternion.toArray()]},dif=(a,b)=>Math.hypot(...a.map((v,i)=>v-b[i]));
  const rest=hold({}),wind=hold({act:'wind',u:.95,atk:true,anim:'attack'}),hit=hold({act:'hit',u:HIT.land,atk:true,anim:'attack'}),held=hold({act:'hold',u:1,anim:'charge'}),cast=hold({act:'cast',u:.5,anim:'cast'});hold({anim:'run',moving:true,sprint:true,ph:3});
  ok(!off&&dif(rest,wind)>=.35&&dif(wind,hit)>=.2&&dif(rest,held)>=.3&&dif(rest,cast)>=.3,'the werewolf holds together, and swipes, crouches to pounce and howls in poses of its own');
  const root=new Group(),H=createHeroes(root);H.update([{kind:'wolf',key:'wolf',uid:'p1',name:'Detective',spec:{},art:{},size:1.75,x:0,y:0,face:0,hit:0,dash:-1,getup:1,rise:1,anim:'idle'}],1);
  ok(/kind=wolf\?'wolf'/.test(fx)&&/art:wolf\?\{\}/.test(fx)&&!/drawWolf/.test(fx)&&(()=>{const v=root.children.filter(o=>o.visible);let k=0;v.forEach(o=>o.traverse(q=>{if(q.isMesh&&!q.userData.xr)k++}));return v.length===1&&k===meshes})(),'a player in Wolf Form is drawn as the block werewolf, not from the 2D frames')}
// The Beastmaster's spirit wolf is a see-through blue block wolf (ghostWolfModel in voxel.js) that trots, gallops, bites and rises
{const {VX_POSE_TEST:P,createHeroes}=await import('../three/voxel.js'),{Group}=await import('../vendor/three.module.js'),fs=await import('node:fs'),fx=fs.readFileSync(new URL('../src/effects3d.js',import.meta.url),'utf8');
  const M=P.ghostWolfModel();let meshes=0,off=false;M.root.traverse(o=>{if(o.isMesh)meshes++});
  const pose=(h,t)=>{P.poseHero(M,{x:0,y:0,face:0,size:1.7,hit:0,...h},t);M.root.updateMatrixWorld(true);M.root.traverse(o=>{if(!o.matrixWorld.elements.every(Number.isFinite))off=true});return M.legs.map(L=>L.g.rotation.y)};
  const a=pose({moving:true,walk:3},10),b=pose({moving:true,walk:4},10.2),still=pose({},10),c=pose({moving:true,run:true,charge:true,walk:5},10.3);
  const jaw0=(pose({},10),M.jaw.rotation.y),jaw1=(pose({bite:.5},10),M.jaw.rotation.y),solid=(pose({},10),M.alpha),faint=(pose({rise:.3},10),M.alpha);
  ok(M.legs.length===4&&M.head&&M.jaw&&M.tail&&meshes<=50,'the spirit wolf is one block body ('+meshes+' pieces) with four legs, a head, a jaw and a tail');
  ok(!off&&Math.hypot(...a.map((v,i)=>v-b[i]))>.1&&still.every(v=>Math.abs(v)<.01)&&Math.abs(jaw1-jaw0)>.2&&solid<1&&faint<solid*.6,'it holds together, moves its legs as it runs, opens its jaw to bite, is see-through, and fades in as it rises');
  const root=new Group(),H=createHeroes(root);H.update([{kind:'gwolf',key:'gwolf',uid:'w1',x:0,y:0,face:0,size:1.7,hit:0,rise:0,jump:-1}],1);
  ok(/if\(p\.pet==='wolf'\)return vxWolfOf\(p\)/.test(fx)&&(()=>{const v=root.children.filter(o=>o.visible);let k=0;v.forEach(o=>o.traverse(q=>{if(q.isMesh&&!q.userData.xr)k++}));return v.length===1&&k===meshes})(),'the spirit wolf is drawn in blocks in voxel mode')}
// The drawn house and the haven's solid walls in the rules must be the same size, with the same door
{const fs=await import('node:fs');const g=fs.readFileSync(new URL('../src/game.js',import.meta.url),'utf8'),m=g.match(/const HAVEN=\{w:(\d+),d:(\d+),t:(\d+),door:(\d+)[,}]/);
  ok(m&&+m[1]===HOUSE.w&&+m[2]===HOUSE.d&&+m[4]===HOUSE.doorW,'the voxel house matches the haven walls in the rules (size and door)');
  ok(HOUSE.stations.every(s=>Math.abs(s.x)+12<HOUSE.w/2&&Math.abs(s.y)+12<HOUSE.d/2)&&Math.abs(HOUSE.bed.x)+11<HOUSE.w/2,'every station and the bed stand inside the house');
  const g2=g.match(/q\.x=G\.safe\.x\+(\d+)-i\*30;q\.y=G\.safe\.y\+(\d+)/);ok(g2&&+g2[1]===HOUSE.spawn.x&&+g2[2]===HOUSE.spawn.y&&HOUSE.stations.every(s=>[0,1,2,3].every(i=>Math.hypot(s.x-(HOUSE.spawn.x-i*30),s.y-HOUSE.spawn.y)>30)),'no station opens its menu on the spots where the four players start')
  // both castles build, look different, and merge their fixed blocks so each costs few draw calls (owner request 2026-12-10)
  {const {createHeroes}=await import('../three/voxel.js'),{Group}=await import('../vendor/three.module.js'),root=new Group(),H=createHeroes(root),cnt={},cols={};
   for(const fac of ['hero','villain']){H.update([{kind:'house',key:'house:'+fac,fac,x:0,y:0,door:0,inside:0}],1);const v=root.children.filter(o=>o.visible);let k=0,bad=false;const c=new Set();v.forEach(o=>{o.updateMatrixWorld(true);o.traverse(q=>{if(q.isMesh&&!q.userData.flame){k++;const C=q.geometry.attributes.color;if(C)for(let i=0;i<C.count;i+=4)c.add(Math.round(C.getX(i)*255)<<16|Math.round(C.getY(i)*255)<<8|Math.round(C.getZ(i)*255));else c.add(q.material.color.getHex());if(!q.matrixWorld.elements.every(Number.isFinite))bad=true}})});cnt[fac]=k;cols[fac]=c;ok(v.length===1&&!bad&&k>20&&k<115,'the '+fac+' castle builds as one model of '+k+' meshes after merging')}
   ok(HOUSE.looks.hero.name!==HOUSE.looks.villain.name&&[...cols.villain].filter(c=>!cols.hero.has(c)).length>10,'the villain keep has its own colours, not the hero castle\'s')
   // the small castle of the story maps has the sizes the rules use there, and its own stations clear of the players
   {const z=g.match(/HAVEN_SIZE=\{stage:\[(\d+),(\d+)\],story:\[(\d+),(\d+)\]\}/),Q=HOUSE.small;ok(z&&+z[1]===HOUSE.w&&+z[2]===HOUSE.d&&+z[3]===Q.w&&+z[4]===Q.d&&houseAt(+z[3])===Q&&houseAt(+z[1])===HOUSE,'the story maps\' small castle matches the rules too');
    const bk=g.match(/\[HAVEN\.back,HAVEN\.ty\]=w===STORY_MW\?\[(-?\d+),(-?\d+)\]:\[(-?\d+),(-?\d+)\]/);ok(bk&&+bk[1]===Q.back&&+bk[2]===Q.ty&&+bk[3]===HOUSE.back&&+bk[4]===HOUSE.ty,'the back door and the way into the tower are drawn where the rules open them, on both sizes');
    ok(Q.stations.every(s=>[0,1,2,3].every(i=>Math.hypot(s.x-(Q.spawn.x-i*30),s.y-Q.spawn.y)>30)),'and no station of it stands on a starting spot')}
   // the barracks (Z-221) and the ten weapon levels (Z-222): what is drawn is what the rules say
   {const bk=g.match(/const BUNK=\{([\s\S]*?)\};/)[1],B=BARRACKS,num=k=>+(bk.match(new RegExp('(?:^|,)'+k+':(-?[\\d.]+)'))||[])[1];ok(['w','d','t','door','h'].every(k=>num(k)===B[k]),'the drawn barracks has the size the rules have');
    const at=(bk.match(/spots:(\[[\s\S]*\])/)||[])[1]||'';ok(B.spots.length===5&&B.spots.every(([k,x,y])=>at.includes(k)&&at.includes(String(x))&&at.includes(String(y))),'and its beds, shelf, shop and board stand where you use them');
    const V=await import('../three/voxel.js');for(const fac of ['hero','villain']){const M=V.barracksModel(fac);let n=0,bad=false;M.root.updateMatrixWorld(true);M.root.traverse(o=>{if(o.isMesh){n++;if(!o.matrixWorld.elements.every(Number.isFinite))bad=true}});M.dispose();ok(!bad&&n>3&&n<90,'the '+fac+' barracks builds in '+n+' meshes')}
    const rig=(await import('node:fs')).readFileSync(new URL('../src/rig.js',import.meta.url),'utf8'),rows=[...rig.slice(rig.indexOf('const WEAPON_LV=')).split('];\n')[0].matchAll(/r:\['#(\w{6})','#(\w{6})','#(\w{6})'\],a:'#(\w{6})'/g)].map(m=>m.slice(1).map(x=>parseInt(x,16)).join());
    ok(rows.length===10&&rows.every((x,i)=>x===[...LEVELS[i+1].r,LEVELS[i+1].a].join()),'the block weapons use the same ten colours as the drawn ones');
    const {Group:G3}=await import('../vendor/three.module.js'),R=new G3(),H=V.createHeroes(R),pose=(name,w,wl,t)=>{H.update([{kind:'rig',key:'lv:'+name,uid:'lv',name,spec:{w:w==='fists'?'fist':w},art:{},weapon:w,wl,size:1,x:0,y:0,face:0,hit:0,dash:-1,anim:'idle',jump:-1,walk:0}],t);const out=[];R.traverse(o=>{if(o.isMesh&&o.userData.lv)out.push(o)});return out};
    let t=1;for(const [name,w] of [['Guardian','shield'],['Ranger','bow'],['Firefighter','axe'],['Pyromancer','orb'],['Sage','book'],['Cyborg','fists']]){const seen=new Set();let bad=0;for(let l=1;l<=10;l++){const ms=pose(name,w,l,t++);let sig='';for(const m of ms){const P=m.geometry.attributes.position;sig+=P.count+':'+[...P.array.slice(0,24)].map(v=>v.toFixed(1)).join()+';';for(const v of P.array)if(!Number.isFinite(v)||Math.abs(v)>80)bad++}if(ms.length)seen.add(sig)}ok(seen.size===10&&!bad,name+"'s "+w+' has ten different ornaments, none out of place');ok(!pose(name,w,0,t++).length,'and a plain one has none')}
    H.dispose()}
   // the watchtower (2026-12-13; alone near the middle of the map since 2026-12-22): the size the rules have, room on top, far taller than the castles
   const num=k=>+(g.match(/const WATCH=\{([^}]*)\}/)[1].match(new RegExp('(?:^|,)'+k+':(-?[\\d.]+)'))||[])[1],{Box3}=await import('../vendor/three.module.js');
   ok(TOWER.in===num('in')&&TOWER.door===num('door')&&TOWER.r===num('r')&&TOWER.h===num('h')&&TOWER.foot===num('foot')&&num('walk')+13<=TOWER.crown+.5,'the drawn watchtower has the size the rules have, and its parapet holds everybody on top');
   const {houseModel,towerModel}=await import('../three/voxel.js'),{Vector3}=await import('../vendor/three.module.js'),v=new Vector3();
   for(const fac of ['hero','villain']){const t=towerModel(fac),b=new Box3().setFromObject(t.root);ok(b.max.z>=TOWER.h&&b.max.z>HOUSE.ridge+60,'the '+fac+' watchtower stands on its own, taller than the castle ('+Math.round(b.max.z)+' against a ridge of '+HOUSE.ridge+')');t.dispose();
    for(const w of [620,420]){const Q=houseAt(w),M=houseModel(fac,w);M.root.updateMatrixWorld(true);const rb=new Box3().setFromObject(M.roof);let post=0;M.root.traverse(q=>{if(!q.isMesh||!q.geometry.attributes.position)return;for(let a=q;a;a=a.parent)if(M.icons.some(i=>i.g===a))return;const P=q.geometry.attributes.position;for(let i=0;i<P.count;i++){v.fromBufferAttribute(P,i).applyMatrix4(q.matrixWorld);if(v.z>14&&v.z<96&&Math.abs(v.x)<Q.w*.28&&Math.abs(v.y)<Q.d*.24)post++}});
      ok(!post,'not one post or piece of furniture stands in the middle of the '+fac+' hall ('+w+' wide)');ok((fac==='villain'||rb.min.z>Q.wall*.4)&&rb.max.z>=Q.ridge,'its roof slopes up to '+Math.round(rb.max.z)+(fac==='villain'?', on ribs that run down the walls':' and hangs no lower than '+Math.round(rb.min.z)));M.dispose()}
    // third person (shut): all of it stays, inside and out; from above, the roof and the near walls are away while you are inside
    const pose=(inside,shut)=>{H.update([{kind:'house',key:'house:'+fac,fac,w:620,x:0,y:0,door:0,inside,shut}],70+Math.random(),undefined,true);let n=0;for(const o of root.children)if(o.visible)o.traverseVisible(q=>{if(q.isMesh)n++});return n},all=pose(0,false),tp=pose(1,true),cut=pose(1,false);
    ok(tp>=all&&cut<all,'inside the '+fac+' hall nothing is hidden in third person, and the views from above take the roof and near walls away ('+tp+' and '+cut+' meshes)')}}}
// Third person: people far away in one piece, the land past the map's edge, the idle acts, the weapons drawn only there
{const {farPose}=await import('../three/far.js'),{IDLE_NAMES,SETS,LINES,idleActs,idleInfo,idleWay}=await import('../three/idle.js'),e={kind:'rig',uid:'e4',anim:'walk',getup:1};
 ok(farPose(e)==='walk'&&farPose({...e,anim:'idle'})==='idle'&&[{uid:'p1'},{atk:true},{act:'wind'},{dead:true},{dash:.4},{getup:.5},{rise:.4},{ghost:1},{stealth:1},{kind:'gwolf'},{anim:'cast'}].every(o=>farPose({...e,...o})===null),'far away only somebody standing or walking is drawn in one piece: never a player, an attack, a fall or a see-through body');
 const all=IDLE_NAMES.flatMap(n=>LINES[n]||[]);ok(IDLE_NAMES.length===40&&new Set(IDLE_NAMES.map(n=>SETS[n].join())).size===40&&all.length===160&&new Set(all).size===160,'left alone, all 40 characters have their own set of idle acts and their own four lines');
 let bad='';for(const n of IDLE_NAMES)for(const id of idleActs(n)){const A=idleInfo(n,id);if(!A||!(A.T>1)){bad=bad||n+' '+id;continue}const w=idleWay(n,id,A.T+.01,{});if(Math.hypot(w.x,w.y)>1)bad=bad||n+' '+id+' ends '+Math.round(Math.hypot(w.x,w.y))+' away'}ok(!bad,'every idle act ends where it began'+(bad?' ('+bad+')':''));
 const {VX_POSE_TEST:P}=await import('../three/voxel.js'),{PVW}=await import('../three/joined.js'),w=64,h=64,d=new Uint8ClampedArray(w*h*4).fill(120),head={w,h,front:d,side:d,back:d,cx:32,sx:32,top:34,k:.75,face:4},low=[];let seen=0;PVW.on=true;
 for(const n of ['Plague Doctor','Mecha Tyrant','Cyber Priest','Exorcist','Druid','Cyborg']){const M=P.rigModel({w:'sword',wv:'sword'},n,{head});for(const cs of [0,1,2])for(const act of ['wind','hit'])for(const q of [.05,.25,.45,.6,.8,.95])for(let i=0;i<3;i++){P.poseHero(M,{name:n,spec:{},art:{head},weapon:'sword',size:1,x:0,y:0,face:0,hit:0,dash:-1,getup:1,rise:1,mk:'swing',anim:'attack',atk:true,act,cs,q,k:q},10+i*.03+q);M.root.updateMatrixWorld(true);
   if(i===2)for(const o of M.grips)if(o.o.pv>0){if(o.G.visible)seen++;if(o.o.reach&&o.G.visible){const m=o.G.matrixWorld.elements,z=m[14]+m[10]*(o.o.strike==='blade'?-1:1)*o.o.reach;if(z<-3)low.push(n+' '+act+' '+cs+' '+q+': '+z.toFixed(1))}}}}
 PVW.on=false;ok(seen>100&&!low.length,'the weapons drawn only in third person stay above the ground in all three clicks'+(low.length?' ('+low.slice(0,6).join('; ')+', '+low.length+' in all)':''))}
// Weather
// Phase 9, phones: the light landscape keeps the walls and paving but uses far fewer blocks (a stub canvas stands in for the ground picture)
{const cv=(w=4,h=4)=>({width:w,height:h,getContext:()=>({createImageData:(w,h)=>({data:new Uint8ClampedArray(w*h*4)}),getImageData:(x,y,w,h)=>({data:new Uint8ClampedArray(w*h*4).fill(90)}),putImageData(){},fillRect(){},drawImage(){}})});
  const keep=globalThis.document;globalThis.document={createElement:()=>cv()};
  const MW=40,MH=40,T=40,map=new Uint8Array(MW*MH),ground=new Uint8Array(MW*MH);
  for(let y=0;y<MH;y++)for(let x=0;x<MW;x++){if(x<2||y<2||x>=MW-2||y>=MH-2)map[y*MW+x]=1;ground[y*MW+x]=x>15&&x<19?2:y>20&&y<24?1:0}
  const props=[];for(let i=0;i<60;i++)props.push({t:['tree','shrub','grass','flower','rock'][i%5],v:i,x:120+(i*97)%1300,y:120+(i*53)%1300});
  const st={map,ground,MW,MH,T,chunks:[{tx0:0,ty0:0,tx1:MW,ty1:MH,canvas:cv(MW*T,MH*T)}],props,avoid:[],biome:null};
  /* Z-296: the hills people walk up stand in Voxel and lie flat in Pixel 3D, whose camera would draw them off their place, over whoever is on them */
  {const top=(x,y)=>Math.max(0,120-Math.hypot(x-1100,y-1200)*.5),sh=Object.assign({},st,{hills:top}),z=p=>{const r=buildLand(sh,STAGE_THEMES[0],true,p),v=GROUND.stand(1100,1200);r.userData.dispose();return v},hv=z(false),hp=z(true);ok(hv>100&&hp<20&&sh.hills===top,'hills stand '+Math.round(hv)+' high in Voxel and lie flat in Pixel 3D ('+Math.round(hp)+')')}
  try{const full=buildLand(st,STAGE_THEMES[0],false),lite=buildLand(st,STAGE_THEMES[0],true),a=full.userData.blocks,b=lite.userData.blocks;
    ok(b>0&&b<a*.5&&lite.userData.light&&!full.userData.light,'the phone landscape uses under half the pieces ('+b+' of '+a+')')}finally{globalThis.document=keep}}
// GRAPHIC_UP_PLAN Phase 2 (2026-12-17): a stage packed with plants, seen in third person with every stage's theme, stays inside the scenery budget
// (world.js BUDGET.scenery), and far trees become flat cards once the world can make them (cards.js; here a stand-in, as node has no GPU)
{const cv=(w=4,h=4)=>({width:w,height:h,getContext:()=>({createImageData:(w,h)=>({data:new Uint8ClampedArray(w*h*4)}),getImageData:(x,y,w,h)=>({data:new Uint8ClampedArray(w*h*4).fill(90)}),putImageData(){},fillRect(){},drawImage(){}})});
  const {LOD,BUDGET}=await import('../three/world.js'),{CARD}=await import('../three/vegetation.js'),{InstancedMesh,BufferGeometry,BufferAttribute,MeshBasicMaterial}=await import('../vendor/three.module.js');
  const keep=globalThis.document;globalThis.document={createElement:()=>cv()};
  const MW=150,MH=100,T=40,map=new Uint8Array(MW*MH),ground=new Uint8Array(MW*MH);
  for(let y=0;y<MH;y++)for(let x=0;x<MW;x++){const i=y*MW+x;if(x<2||y<2||x>=MW-2||y>=MH-2)map[i]=1;ground[i]=Math.abs(x-75+Math.sin(y*.2)*4)<3?3:Math.abs(y-50)<2?1:0}
  let h=1;const rnd=()=>(h=Math.imul(h^h>>>15,2246822519)+0x9e3779b9|0,(h>>>0)/4294967296),props=[];
  for(const [t,n] of Object.entries({tree:2600,shrub:1400,grass:6000,flower:900,rock:500,fern:600}))for(let i=0;i<n;i++){const x=(3+rnd()*(MW-6))*T,y=(3+rnd()*(MH-6))*T;if(ground[(x/T|0)+(y/T|0)*MW]!==3)props.push({t,v:i,x,y})}
  const st={map,ground,MW,MH,T,chunks:[{tx0:0,ty0:0,tx1:MW,ty1:MH,canvas:cv(MW*T,MH*T)}],props,avoid:[],biome:null};
  const lodAt=(sx,sy,fx,fy)=>{const x=sx*T,y=sy*T,tx=1;return{x,y,near:LOD.near,dim:LOD.dim,card:LOD.card,thin:LOD.thin,sx:x+fx*300,sy:y+fy*300,sr:LOD.shade*1.15,fx,fy,rx:-fy,ry:fx,tx:tx+(1+tx*tx)*LOD.turn*1.1,max:2600}};
  const cost=(root,lod)=>{for(let k=0;k<80&&root.userData.update(()=>true,lod);k++);let calls=0,tris=0,cards=0;
    root.traverse(o=>{if(!o.isMesh||!o.visible)return;for(let p=o.parent;p;p=p.parent)if(!p.visible)return;const g=o.geometry,c=o.isInstancedMesh?o.count:1;if(!c)return;calls++;tris+=(g.index?g.index.count:g.attributes.position.count)/3*c;if(o.userData.card)cards+=c});return{calls,tris,cards}};
  const spots=[[20,50,1,0],[75,95,0,-1]];
  try{let worst={calls:0,tris:0},over='',base=null;
    for(const th of STAGE_THEMES){const root=buildLand(st,th,false);for(const s of spots){const c=cost(root,lodAt(...s));base=base||c;worst.calls=Math.max(worst.calls,c.calls);worst.tris=Math.max(worst.tris,c.tris);if(c.calls>BUDGET.scenery.calls||c.tris>BUDGET.scenery.tris)over=over||th.n}root.userData.dispose()}
    ok(!over,'a stage packed with plants stays inside the scenery budget in third person on all 10 stages (worst '+worst.calls+' draws and '+(worst.tris/1e6).toFixed(2)+'M triangles, budget '+BUDGET.scenery.calls+' and '+(BUDGET.scenery.tris/1e6).toFixed(1)+'M)'+(over?', over on '+over:''));
    const q=new BufferGeometry();q.setAttribute('position',new BufferAttribute(new Float32Array(12),3));q.setIndex([0,1,2,0,2,3]);CARD.make=(b,n)=>{const im=new InstancedMesh(q,new MeshBasicMaterial(),n);im.userData.card=1;return im};
    const root=buildLand(st,STAGE_THEMES[0],false),c=cost(root,lodAt(...spots[0]));root.userData.dispose();
    ok(c.cards>100&&c.tris<base.tris,'far trees become flat cards ('+c.cards+' cards, '+Math.round((base.tris-c.tris)/1000)+'k fewer triangles)')}
  finally{CARD.make=null;globalThis.document=keep}}
// Phase 10: voxel is a saved graphics choice (Classic 2D, Pixel 3D, Voxel); the old separate voxel button is gone
{const fs=await import('node:fs');const h=fs.readFileSync(new URL('../dayrim.html',import.meta.url),'utf8');
  ok(!h.includes('id="voxbtn"')&&/const GFX_MODES=\['classic','pixel3d','voxel'\]/.test(h)&&h.includes("VX={on:false,end:Infinity,starting:false,want:gfxMode()==='voxel'}"),'voxel is the third Graphics choice and the old voxel button is gone');
  // D-34 (owner request 2026-12-09): Hybrid rays are a desktop Voxel: Standard / Enhanced setting, not a fourth Graphics choice
  ok(/const voxFx=\(\)=>voxFxSaved&&!coarsePointer\(\)\?'enhanced':'standard'/.test(h)&&/const hybridRays=\(\)=>W3\.opts\.ray!==undefined\?!!W3\.opts\.ray:voxFx\(\)==='enhanced'/.test(h)&&/data-setting="voxfx"/.test(h)&&/if\(store\.get\('dayrim-gfx'\)==='hybrid'\)\{store\.set\('dayrim-gfx','voxel'\);setVoxFx\('enhanced'\)\}/.test(h),'Enhanced is a desktop Voxel setting in the Settings tab, and a saved hybrid choice becomes Voxel with Enhanced')}
{const fs=await import('node:fs'),post=fs.readFileSync(new URL('../three/post.js',import.meta.url),'utf8'),water=fs.readFileSync(new URL('../three/water.js',import.meta.url),'utf8'),world=fs.readFileSync(new URL('../three/world.js',import.meta.url),'utf8');
  ok(/uniform .*raySun/.test(post)&&/rayAo\(/.test(post)&&/rayShadow\(/.test(post)&&/rayReflect\(/.test(post),'the hybrid post pass ray-marches ambient occlusion, sun shadows and water reflections from the depth buffer');
  ok(/gl_FragColor=vec4\(c\*mix\(light,1\.,glow\),\.34\)/.test(water)&&/const fx=!lt&&f\.fx\|\|null;u\.ray\.value=fx\?1:0;/.test(world),'water is marked for the reflection ray and the world turns the ray work on only for Enhanced frames');
  // D-69: every Enhanced read in the shared ray library and the effects pass uses an explicit level, and the main pass gates it on the uniform alone
  {const lib=post.slice(post.indexOf('const RAY_LIB'),post.indexOf('const FRAG')),fxs=post.slice(post.indexOf('const FX_FRAG'),post.indexOf('export function createPost'));
    ok(lib.length>500&&fxs.length>500&&!/texture2D\(/.test(lib)&&!/texture2D\(/.test(fxs)&&(post.match(/if\(ray>0\.\)\{/g)||[]).length>=3,'the Enhanced ray work reads at an explicit level and sits behind its own uniform test')}
  {const bake=fs.readFileSync(new URL('../three/bake.js',import.meta.url),'utf8');
    ok(/export function createBake/.test(bake)&&/const SKY=/.test(bake)&&/const SUN=/.test(bake)&&/overrideMaterial=onlyDepth/.test(bake),'the stage bake draws the land from above and traces sky shade and sun shadow heights through it');
    ok(/light\.shadowRes\(f\.low\?512:fx&&fx\.shadowMax\?4096:big\|\|hd\?2048:1024\)/.test(world)&&/fx&&vox&&lastSt&&\(fx\.sky\|\|fx\.lampShadow\|\|fx\.beams\)/.test(world),'Standard keeps the 1024 sun shadow map (2048 in HD third person, 512 on phones set to Low) and never bakes; Enhanced asks for sharper shadows and the bake only when an effect needs them')}
  const h=fs.readFileSync(new URL('../dayrim.html',import.meta.url),'utf8');
  ok(/function vxStepDown\(far\)\{\s*if\(hybridRays\(\)&&VSV\.on\)\{VX_SPD\.noRay=true;[^\n]*\n\s*if\(hybridRays\(\)\)\{vxSpeedReset\(\);if\(!VX_SPD\.rayTip&&G&&G\.mode==='play'\)\{VX_SPD\.rayTip=true;G\.banner=\{[^}]*\}\}return\}/.test(h)&&!/store\.set\('dayrim-voxfx'/.test(h.slice(h.indexOf('function vxStepDown'),h.indexOf('function vxButton'))),'the speed check leaves the Enhanced setting alone and only shows a tip once; a match that is too slow goes without it until it is over');
  // FPS meter (owner request 2026-12-09): hidden by default, fed only by voxel frames, hidden again when the voxel view stops
  ok(/<div class="fpsm" id="fpsm" aria-hidden="true" hidden><\/div>/.test(h)&&/if\(!show\)\{fpsTick\(0,false\);/.test(h)&&/fpsTick\(t0,!!W3\.frame\.iso\)/.test(h)&&/if\(!on\|\|!fpsOn\(\)\)\{[^}]*fpsEl\.hidden=true/.test(h),'the FPS meter shows only while the voxel view draws, and only when turned on in Settings');
  // D-69 (owner request 2026-12-09): Low, Medium, High and Max add effects cheapest first; one changed effect makes it Custom
  ok(/const add=\[\['shadowHi','sky','rim','glint'\],\['ao','reflect','wet'\],\['lights','bounce','detail','lampShadow'\],\['beams','full','shadowMax'\]\]/.test(h)&&/function toggleVoxFeat\(k\)\{[^}]*setVoxQ\('custom'\)\}/.test(h)&&/data-setting="voxq"/.test(h)&&/data-vxfeat="'\+k\+'"/.test(h)&&/W3\.f\.iso\?\{fx:vxFx\(\)/.test(h),'Enhanced has Low, Medium, High and Max presets, a switch for each effect, and Custom when one is changed')}
ok(STAGE_THEMES.every(t=>WEATHER[t.weather]),'every stage has a weather recipe');
ok(new Set(STAGE_THEMES.map(t=>t.weather)).size===10,'each stage has its own weather');
/* treasure chests (owner request 2026-12-07): block models whose lid swings back on its rear edge; the secret stash has horns */
{const {createHeroes}=await import('../three/voxel.js'),{Group,Box3}=await import('../vendor/three.module.js');
  ok(['chest','chestS'].every(k=>(PROP_SHAPES[k]||[]).length&&PROP_SHAPES[k].every(b=>b.length>=7&&b[0]>0&&b[1]>0&&b[2]>0))&&PROP_SHAPES.chest.some(b=>b[7]==='lid')&&PROP_SHAPES.chestS.some(b=>b[7]==='lid'),'both chests have a block model with a lid');
  const box=(prop,lid,cols)=>{const root=new Group(),H=createHeroes(root);H.update([{kind:'prop',key:'prop:'+prop+lid,prop,cols,x:0,y:0,face:0,size:1,lid}],1);root.updateMatrixWorld(true);return new Box3().setFromObject(root)};
  const cols={cb:0x283a8c,cd:0x18225a,ct:0xe8b830,ch:0xfff0a0,cg:0xa040e8},shut=box('chest',0,cols),open=box('chest',-1.9,cols),sec=box('chestS',0);
  ok(open.max.z>shut.max.z+5&&open.min.x<shut.min.x+.01,'the lid swings up and back to open ('+shut.max.z.toFixed(1)+' to '+open.max.z.toFixed(1)+' high)');
  ok(sec.max.y-sec.min.y>shut.max.y-shut.min.y+4,'the secret stash is wider for its horns')}
// Trees, hills, hollows and sunken water (owner, 2026-12-08)
{ok(STAGE_THEMES.every(t=>t.trees.length>=5&&t.trees.length<=6&&t.trees[0][0]===t.tree&&t.trees.every(([k,w])=>TREE_KINDS.includes(k)&&w>0)),'every stage mixes 5 or 6 kinds of tree, led by its own');
  let built=0,bad=[];for(const th of STAGE_THEMES)for(const [k] of th.trees)for(let v=0;v<3;v++){const g=kitGeometry('tree',th,v,k);if(g&&g.solid&&g.solid.attributes.position.count>30)built++;else bad.push(th.n+' '+k+' '+v)}
  ok(!bad.length,'every tree kind builds on every stage that uses it, in all three variants ('+built+' models)'+(bad.length?' bad: '+bad.join(', '):''));
  const kinds=new Set(STAGE_THEMES.flatMap(t=>t.trees.map(x=>x[0])));ok(kinds.size>=18,'the 10 stages use '+kinds.size+' kinds of tree between them');
  // a map: walls round the edge, a pond (3) with a bridge (4) across it, and a paved square (2)
  const MW=60,MH=50,T=40,map=new Uint8Array(MW*MH),ground=new Uint8Array(MW*MH);
  for(let y=0;y<MH;y++)for(let x=0;x<MW;x++){const i=y*MW+x;if(x<2||y<2||x>=MW-2||y>=MH-2)map[i]=1;else if((x-40)**2/36+(y-25)**2/25<1)ground[i]=y===25?4:3;else if(x>8&&x<14&&y>8&&y<14)ground[i]=2}
  const st={map,ground,MW,MH,T},th=STAGE_THEMES[0],shape=landShape(st,th),f=groundField(st,th,shape,false),Lh=WALL_LOOK[th.tree].h;
  ok(Math.abs(f.water+RELIEF.water*Lh)<1e-9&&Math.abs(f.water/Lh+.2)<1e-9,'the water lies a fifth of a cliff below the ground ('+f.water.toFixed(1)+' of '+Lh+')');
  let up=0,down=0,dry=0,flat=0,pav=0;for(let y=4;y<MH-4;y++)for(let x=4;x<MW-4;x++){const i=y*MW+x,cx=(x+.5)*T,cy=(y+.5)*T,z=f.z(cx,cy);if(ground[i]===2){pav++;if(Math.abs(z)<.6)flat++;continue}
    if(ground[i]||Math.hypot(x-40,y-25)<10)continue;dry++;if(z>RELIEF.hill*Lh*.4)up++;if(z<-RELIEF.hollow*Lh*.4)down++}
  ok(up/dry>.1&&up/dry<.3&&down/dry>.1&&down/dry<.3,'about a fifth of the open ground rises and a fifth dips ('+Math.round(up/dry*100)+'% and '+Math.round(down/dry*100)+'%)');
  let top=-9,bot=9;for(let y=4;y<MH-4;y++)for(let x=4;x<MW-4;x++)if(!ground[y*MW+x]&&Math.hypot(x-40,y-25)>10){const z=f.z((x+.5)*T,(y+.5)*T);top=Math.max(top,z);bot=Math.min(bot,z)}
  ok(top<=Lh*.3&&bot>=-Lh*.3,'hills and hollows stay gentle, within about a fifth of a cliff ('+bot.toFixed(1)+' to '+top.toFixed(1)+')');
  ok(flat===pav,'paving stays level');
  const pond=(40.5)*T,mid=(25.5)*T;ok(f.wet(pond,(23.5)*T)&&f.stand(pond,(23.5)*T)===f.water&&f.z(pond,(23.5)*T)<f.water-1,'in the pond, feet go to the surface and the bed lies below it');
  ok(!f.wet(pond,mid)&&f.stand(pond,mid)===0,'a bridge stands at ground level over the water');
  ok(Math.abs(f.z((40.5-7)*T,(25.5)*T))<.5,'the land at a bridge\'s end stays level with the deck');
  // feet: the ground, then a hop down into the water and wading depth, then back out
  const keep=Object.assign({},GROUND);Object.assign(GROUND,{z:f.z,stand:f.stand,water:f.water,wet:f.wet});
  try{const M={},h={x:20.5*T,y:30.5*T,jump:-1};const z0=footZ(h,M,0);ok(Math.abs(z0-f.z(h.x,h.y))<1e-9,'on land a body stands on the ground as it rises and dips');
    h.x=pond;h.y=23.5*T;h.jump=.5;let z=footZ(h,M,.05);ok(z<z0&&z>f.water,'jumping into the water it eases down under the arc ('+z.toFixed(1)+')');
    h.jump=-1;h.sink=true;for(let k=2;k<40;k++)z=footZ(h,M,k*.05);ok(Math.abs(z-(f.water-6))<.05&&M.wading,'in the water it wades, sunk below the surface ('+z.toFixed(1)+')');
    h.sink=false;h.x=20.5*T;h.y=30.5*T;h.jump=.6;z=footZ(h,M,2.05);ok(z<f.z(h.x,h.y),'jumping out it rises from the water rather than snapping up');
    h.jump=-1;for(let k=42;k<60;k++)z=footZ(h,M,k*.05);ok(Math.abs(z-f.z(h.x,h.y))<1e-6&&!M.wading,'and is back on the ground soon after landing')}finally{Object.assign(GROUND,keep)}}
// Voxel villains Phase 9B: the bosses' whole-body moves, the final attack's beats and the glow that grows (Z-144)
{const {bossModel,poseBoss,BOSS_BLOCKS,BEAT_MOVE}=await import('../three/bosses.js');
  const rec=h=>Object.assign({kind:'boss',x:0,y:0,face:0,size:1,act:'walk',actT:1,moving:false,flash:0,phase:0},h),fin=M=>{M.root.updateMatrixWorld(true);let k=true;M.root.traverse(o=>{if(!o.matrixWorld.elements.every(Number.isFinite)||o.isInstancedMesh&&!o.instanceMatrix.array.every(Number.isFinite))k=false});return k};
  const beats=Object.keys(BEAT_MOVE);let bad='';
  for(const name of BOSS_BLOCKS){const M=bossModel(name);let t=1;const at=h=>{t+=.05;poseBoss(M,rec(h),t);if(!fin(M))bad=bad||name+' '+JSON.stringify(h)};at({});
    for(const fk of beats){for(const q of[.1,.5,.95])at({act:'final',fin:0,fq:q,fk,actT:1});for(const q of[.05,.4,1])at({act:'final',fin:1,fq:q,fk,actT:1});for(const q of[1,.5,0])at({act:'final',fin:1,fq:q,fk,rel:true,actT:.3})}
    for(const act of['charge','slam','nova','spray','call','aim','burrow','erupt'])for(const q of[.9,.4,.05])at({act,actT:q,tel:{k:'circle',dur:1}});at({})}
  ok(!bad,'all ten block bosses hold together through every beat of the new final attacks (warning, blow, hold and rest) and every whole-body move'+(bad?' ('+bad+')':''));
  const M=bossModel('Rusted Ghoul'),I=M.inner;let t=10;const at=h=>{t+=1/30;poseBoss(M,rec(h),t)};for(let i=0;i<20;i++)at({});const rest={y:I.rotation.y,z:I.rotation.z};
  for(let i=0;i<30;i++)at({act:'final',fin:0,fq:Math.min(1,i/25),fk:'crack',actT:1});const lean=I.rotation.y;
  ok(lean<rest.y-.05,'a slam beat leans the whole body back while its warning fills ('+rest.y.toFixed(2)+' to '+lean.toFixed(2)+')');
  for(let i=0;i<40;i++)at({act:'final',fin:0,fq:Math.min(1,i/35),fk:'swing',actT:1});let turn=0;for(let i=0;i<15;i++){at({act:'final',fin:1,fq:Math.min(1,i/27),fk:'swing',actT:1});turn=Math.max(turn,Math.abs(I.rotation.z-rest.z))}
  ok(turn>2,'the Ghoul\'s Iron Requiem swing turns the whole body round ('+turn.toFixed(2)+' rad)');
  for(let i=0;i<75;i++)at({});const R=bossModel('Rusted Ghoul');for(let i=0;i<20;i++)poseBoss(R,rec({}),t-1+i/20);poseBoss(R,rec({}),t);
  const dz=Math.abs(I.rotation.z-R.inner.rotation.z),dy=Math.abs(I.rotation.y-R.inner.rotation.y);ok(dz<.05&&dy<.05,'and once the end of the attack has played out the body is where a resting one is ('+dz.toFixed(3)+', '+dy.toFixed(3)+')');
  const G=bossModel('Crystal Scurrier'),glow=()=>G.vmats.find(m=>m.userData.glow).userData.glow.value;let u=50;const pg=h=>{for(let i=0;i<60;i++){u+=1/30;poseBoss(G,rec(h),u)}return glow()};
  const g0=pg({phase:0}),g1=pg({phase:1}),g2=pg({phase:2}),gf=pg({phase:2,act:'final',fin:0,fq:.9,fk:'storm',actT:1});
  ok(g0<.02&&g1>g0+.15&&g2>g1+.15&&gf>g2+.2,'its glow grows with each phase and again in the final attack ('+[g0,g1,g2,gf].map(v=>v.toFixed(2)).join(', ')+')')}
// Voxel villains Phase 10: the light bodies for phones and the stepped-down view (LITE in joined.js), Z-145
{const {VX_POSE_TEST:P,createHeroes}=await import('../three/voxel.js'),{VILLAINS}=await import('../three/villains.js'),{bossModel,poseBoss,BOSS_BLOCKS}=await import('../three/bosses.js'),{LITE}=await import('../three/joined.js'),{Group}=await import('../vendor/three.module.js');
  const tri=M=>{let k=0;M.root.traverse(o=>{if(o.isInstancedMesh)k+=o.count*12;else if(o.isMesh&&!o.userData.xr){const g=o.geometry;k+=(g.index?g.index.count:g.attributes.position.count)/3}});return k};
  const w=64,h=64,img=()=>{const d=new Uint8ClampedArray(w*h*4);for(let y=10;y<34;y++)for(let x=20;x<44;x++){const i=(y*w+x)*4;d[i]=90;d[i+1]=60;d[i+2]=40;d[i+3]=255}return d},head=()=>({w,h,front:img(),side:img(),back:img(),cx:32,sx:32,top:34,k:.75,face:4});
  const fin=M=>{M.root.updateMatrixWorld(true);let k=true;M.root.traverse(o=>{if(!o.matrixWorld.elements.every(Number.isFinite))k=false});return k};
  let vf=0,vl=0,bf=0,bl=0,bad='',worst=1;
  try{for(const nm of Object.keys(VILLAINS)){const hd=head();LITE.now=false;const a=tri(P.rigModel({w:'sword',wv:'sword'},nm,{head:hd}));LITE.now=true;const M=P.rigModel({w:'sword',wv:'sword'},nm,{head:hd});LITE.now=false;const b=tri(M);vf+=a;vl+=b;worst=Math.max(worst===1?0:worst,b/a);
      for(const x of[{anim:'idle'},{anim:'walk',moving:true,walk:22},{anim:'attack',atk:true,q:.5}]){P.poseHero(M,{name:nm,spec:{},art:{head:hd},weapon:'sword',size:1,x:0,y:0,face:0,hit:0,dash:-1,getup:1,rise:1,foe:true,mk:'swing',...x},3);if(!fin(M))bad=bad||nm}}
    for(const nm of BOSS_BLOCKS){LITE.now=false;const a=tri(bossModel(nm));LITE.now=true;const M=bossModel(nm);LITE.now=false;const b=tri(M);bf+=a;bl+=b;let t=1;for(const hh of[{},{act:'slam',actT:.3,tel:{k:'circle',dur:1}},{act:'final',fin:0,fq:.5,fk:'drop',actT:1},{phase:2}]){t+=.05;poseBoss(M,Object.assign({kind:'boss',x:0,y:0,face:0,size:1,act:'walk',actT:1,flash:0,phase:0},hh),t);if(!fin(M))bad=bad||nm}}}finally{LITE.now=false}
  ok(vl<vf*.6&&bl<bf*.75,'the light bodies are lighter: 20 villains '+vf+' to '+vl+' triangles, 10 bosses '+bf+' to '+bl);
  ok(!bad,'every light villain and boss body still poses'+(bad?' ('+bad+')':''));
  const root=new Group(),H=createHeroes(root),one=[{kind:'boss',key:'boss:Gloom Eye',uid:'b',art:'Gloom Eye',x:0,y:0,face:0,size:1,act:'walk',actT:1,flash:0,phase:0}],shown=()=>{let k=0;root.children.forEach(c=>{if(c.visible){const M={root:c};k+=tri(M)}});return k};
  try{LITE.on=false;H.update(one,1);const full=shown();LITE.on=true;H.update(one,1.05);const lite=shown();LITE.on=false;H.update(one,1.1);const again=shown();
    ok(lite<full*.6&&again===full,'switching to the light view swaps the boss for its light body and back ('+full+', '+lite+', '+again+' triangles)')}finally{LITE.on=false}}
// Third-person camera and skies (owner request 2026-12-11, Z-185 and Z-186)
{const {ISO_YAW}=await import('../three/voxel.js'),{skyState,SKY_MYST,SKY_KEYS,createSky}=await import('../three/sky.js'),{Scene}=await import('../vendor/three.module.js');
  const W=1280,H=800,cx=1500,cy=1100;
  // a camera turned to the iso heading is the iso camera, in both the flat and the perspective fit
  let worst=0;for(const persp of [false,true]){const a=camFit({cx,cy,s:1.4,th:ISO_ELEV,W,H,persp}),b=camFit({cx,cy,s:1.4,th:ISO_ELEV,W,H,persp,yaw:ISO_YAW});
    for(const [x,y,z] of [[cx,cy,0],[cx-200,cy+90,0],[cx+160,cy-120,40],[cx+30,cy+140,80]]){const P=camProject(a,x,y,z),Q=camProject(b,x,y,z);worst=Math.max(worst,Math.hypot(P.x-Q.x,P.y-Q.y))}}
  ok(worst<1e-6,'a camera turned to the iso heading draws exactly as the iso camera ('+worst.toExponential(1)+' px)');
  // any heading: ground ahead of the target is higher up the screen, the right-hand side is to the right, and the eye is behind
  let turned=true;for(const yaw of [0,.7,2,3.1,-1.4,-2.6]){const c=camFit({cx,cy,s:1.3,th:.16,W,H,persp:true,fov:56*Math.PI/180,yaw}),F=[Math.cos(yaw),Math.sin(yaw)],R=[-F[1],F[0]];
    const o=camProject(c,cx,cy,0),ahead=camProject(c,cx+F[0]*120,cy+F[1]*120,0),right=camProject(c,cx+R[0]*60,cy+R[1]*60,0),back=c.E[0]*F[0]+c.E[1]*F[1]-(cx*F[0]+cy*F[1]);
    if(!(ahead.y<o.y&&Math.abs(right.y-o.y)<Math.abs(right.x-o.x)&&back<0&&Math.abs(c.FU[0]-F[0])<1e-9&&Math.abs(c.FU[1]-F[1])<1e-9))turned=false}
  ok(turned,'the camera turns to any heading: ahead goes up the screen, the eye stays behind the target, sideways stays sideways');
  {const c=camFit({cx,cy,s:1.3,th:.16,W,H,persp:true,fov:56*Math.PI/180,yaw:.5});c.maxW=900;const near=camInView(c,cx+Math.cos(.5)*300,cy+Math.sin(.5)*300),far=camInView(c,cx+Math.cos(.5)*3000,cy+Math.sin(.5)*3000);c.maxW=0;
    ok(near&&!far&&camInView(c,cx+Math.cos(.5)*3000,cy+Math.sin(.5)*3000),'the third-person draw distance leaves out things past it, and only when it is set')}
  // skies: the hours, the weather and the mysterious stages
  const noon=skyState(12,0,{}),mid=skyState(0,1,{}),dawn=skyState(6.2,.4,{}),dusk=skyState(18,.3,{});
  ok(noon.sun.z>0&&noon.sun.z<Math.sin(22*Math.PI/180)&&noon.sunK>.9&&noon.zen.b>noon.zen.r*2&&noon.night===0,'the noon sky is blue with the sun up, low enough for the third-person view to see');
  ok(mid.moon.z>0&&mid.moon.z<Math.sin(22*Math.PI/180)&&mid.sunK===0&&mid.zen.r+mid.zen.g+mid.zen.b<.3&&mid.cloud<noon.cloud,'the midnight sky is dark and mostly clear, with the moon up in view');
  ok(dawn.warm>.9&&dusk.warm>.9&&noon.warm===0&&mid.warm===0,'dawn and dusk glow warm; noon and midnight do not');
  const storm=skyState(12,0,{rain:1,storm:1,flash:.8}),snowN=skyState(0,1,{snow:1}),snowD=skyState(12,0,{snow:1});
  ok(storm.over===1&&storm.cloud>.9&&storm.sunK<.15&&storm.flash===.8,'a storm covers the sky, hides the sun and passes the lightning through');
  ok(snowN.cloud<snowD.cloud&&snowN.snow===1&&snowD.hor.r>noon.hor.r,'snow by night falls from a clear starry sky; snow by day pales it');
  const STG=['Sunrise Hollow','Noonshade Thicket','Duskwater Fen','Webbed Barrow','Sporefall Marsh','Ruined Vale','Rustleaf Woods','Midnight Warrens','Blightmoor','The Last Night'];
  ok(SKY_MYST.size===5&&[...SKY_MYST].every(x=>STG.includes(x)&&STAGE_THEMES.some(t=>t.n===x)),'the five mysterious skies belong to real stages: '+[...SKY_MYST].join(', '));
  const my=skyState(12,0,{},1,'#40ff90');ok(my.myst===1&&my.glow.g>.9&&my.zen.r+my.zen.g+my.zen.b<noon.zen.r+noon.zen.g+noon.zen.b,'a mysterious sky darkens toward violet and takes the stage glow');
  ok(SKY_KEYS.every((k,i)=>i===0||k[0]>SKY_KEYS[i-1][0])&&SKY_KEYS[0][1]===SKY_KEYS[SKY_KEYS.length-1][1],'the sky colour keys run through the day in order and meet at midnight');
  // the dome only shows in the perspective view, round the eye
  const sc=new Scene(),sky=createSky(sc),dome=sc.children[sc.children.length-1],C=camFit({cx,cy,s:1.3,th:.16,W,H,persp:true,fov:56*Math.PI/180,yaw:1});
  sky.update(C,1,noon,3,1.4);const shown=dome.visible&&Math.hypot(dome.position.x-C.E[0],dome.position.y-C.E[1],dome.position.z-C.E[2])<1e-6;
  sky.update(C,0,noon,3,1.4);const hid0=!dome.visible;sky.update(camFit({cx,cy,s:1.3,th:ISO_ELEV,W,H}),1,noon,3,1.4);const hidIso=!dome.visible;
  ok(shown&&hid0&&hidIso,'the sky dome shows round the eye in third person and hides otherwise');sky.dispose();ok(!sc.children.includes(dome),'the sky dome is removed when the world is')}
// Trees, Phase 11 (2026-12-20): lone trees grow bigger with their roots, crowns are layered near and plain far, trunks carry bark
{const L=lone([{t:'tree',x:100,y:100,sc:1},{t:'tree',x:150,y:110,sc:1},{t:'tree',x:900,y:900,sc:1},{t:'tree',x:2000,y:400,sc:1,hill:1},{t:'roots',x:900,y:900,v:0,sc:1}],false),[a,b,c,h]=L;
  ok(a.sc===1&&b.sc===1&&!a.lone&&c.sc===1.25&&c.lone&&h.sc===1&&L.filter(p=>p.t==='roots').length===1&&L.find(p=>p.t==='roots').sc===1.25,'a tree with no other within '+LONE+' units grows a quarter bigger and its roots with it; a pair, and a tree on a hill, stay as they are');
  const th=STAGE_THEMES[0],tri=q=>{setKitDetail(q);const g=kitGeometry('tree',th,0,'oak');setKitDetail(0);return g.solid.attributes.position.count/3},near=tri(0),far=tri(1);
  ok(near>far*3,'an oak near the camera has layers of leaves ('+near+' triangles), its simple copy does not ('+far+')');
  const g=kitGeometry('tree',STAGE_THEMES[1],0,'pine').solid,P=g.attributes.position.array,C=g.attributes.color.array;let lo=1e9;for(let i=0;i<P.length;i+=3)if(C[i+1]>C[i]*1.15&&P[i+2]<lo)lo=P[i+2];
  ok(lo>15,'a pine is bare for its lowest '+Math.round(lo)+' units, like the tall pines in the owner\'s pictures')}
// The land past the map's edge, Phase 12 (2026-12-20): made for it, no longer the map mirrored
{const {edgeLand,edgeItems,EDGE}=await import('../three/edge.js'),{noise}=await import('../three/land.js'),smooth=(a,b,x)=>{const t=Math.max(0,Math.min(1,(x-a)/(b-a)));return t*t*(3-2*t)};
  const MW=60,MH=50,T=40,map=new Uint8Array(MW*MH),ground=new Uint8Array(MW*MH);
  for(let y=0;y<MH;y++)for(let x=0;x<MW;x++){const i=y*MW+x,r=x>=28&&x<=31&&y>30;if(r){ground[i]=3;continue}if(x<2||y<2||x>=MW-2||y>=MH-2)map[i]=1}
  const st={map,ground,MW,MH,T},th=STAGE_THEMES[0],shape=landShape(st,th);shape.field=groundField(st,th,shape,false);
  const E=edgeLand(st,shape,{noise,smooth}),W=MW*T,H=MH*T;let seam=0;for(let k=0;k<40;k++){const x=40+k*55;seam=Math.max(seam,Math.abs(E.height(x,-.01)-E.surf(x,1)),Math.abs(E.height(-.01,40+k*45)-E.surf(1,40+k*45)))}
  ok(seam<1.5,'past the edge the land starts at the height the map ends at (worst step '+seam.toFixed(2)+' units)');
  let up=0,n=0;for(let k=0;k<60;k++){const x=-300-k*37,y=200+k*61;n++;if(E.height(x-1800,y)>E.height(x,y))up++}
  ok(up/n>.7,'and climbs away from the map into hills ('+up+' of '+n+' spots higher farther out)');
  ok(E.rivers.length===1&&E.rivers[0].x0===28*T&&E.rivers[0].x1===32*T&&E.inRiver(30*T,H+1500)&&Math.abs(E.height(30*T,H+1500)-E.surf(30*T,H-1))<.01,'the river leaves the south edge and runs on in its valley, its bed level with the bed where it left');
  const I=edgeItems(st,th,shape,{noise,smooth}),o=p=>E.out(p.x,p.y);
  ok(I.length>500&&I.every(p=>p.out===1&&o(p)>0&&o(p)<EDGE.D)&&I.some(p=>p.t==='tree')&&!I.some(p=>p.t==='tree'&&E.valley(p.x,p.y,o(p))>.25),'woods grow on it ('+I.filter(p=>p.t==='tree').length+' trees), none inside the map, past '+EDGE.D+' units or in the river valley')}

// Phase 21.14: no fish shows above the water, back fin included, however shallow it is
/* Phase 21.7: a path crosses a map from the west to a river; its planks come in runs of three or more and stop short of the water */
{const MW=60,MH=40,T=40,N=MW*MH,map=new Uint8Array(N),ground=new Uint8Array(N);for(let y=0;y<MH;y++)for(let x=0;x<MW;x++){const i=y*MW+x;if(!x||!y||x===MW-1||y===MH-1)map[i]=1;else if(x>=40&&x<=44)ground[i]=3;else if(y%6<2)ground[i]=1}
  let n=0,lone=0,wet=0;for(let k=0;k<10;k++){const st={map,ground,MW,MH,T,stage:k+1,props:[],avoid:[],bridges:[]},th=STAGE_THEMES[k],shape=landShape(st,th);shape.field=groundField(st,th,shape,false);
    const D=new Set(landItems(st,th,false,shape).filter(p=>p.t==='deck').map(p=>(p.x/T|0)+','+(p.y/T|0))),has=(x,y)=>D.has(x+','+y);
    for(const q of D){const [x,y]=q.split(',').map(Number),run=(a,b)=>{let m=1;for(const s of[1,-1])for(let i=1;i<3&&has(x+a*i*s,y+b*i*s);i++)m++;return m};n++;if(run(1,0)<3&&run(0,1)<3)lone++;for(let j=-1;j<=1;j++)for(let i=-1;i<=1;i++)if(ground[(y+j)*MW+x+i]===3)wet++}}
  ok(n>40&&!lone&&!wet,'planks on a path come three or more in a row and never stand at the water ('+n+' planks, '+lone+' alone, '+wet+' at the water)')}
{const {buildFish}=await import('../three/fish.js'),MW=60,MH=50,T=40,map=new Uint8Array(MW*MH),ground=new Uint8Array(MW*MH);
  for(let y=8;y<40;y++)for(let x=20;x<34;x++)ground[y*MW+x]=3;
  let worst=-1e9,small=0,big=0;for(let k=0;k<10;k++){const st={map,ground,MW,MH,T,stage:k+1},th=STAGE_THEMES[k],f=groundField(st,th,landShape(st,th),false),g=buildFish(st,th,f,false);
    for(let t=0;t<400;t++){g.userData.update(.05,null);if(t%20)continue;for(const c of g.children){if(!c.geometry.attributes.bend)continue;const p=c.geometry.attributes.position.array,a=c.instanceMatrix.array;let top=0;for(let i=2;i<p.length;i+=3)top=Math.max(top,p[i]);
      for(let i=0;i<c.count;i++){const L=Math.hypot(a[i*16+8],a[i*16+9],a[i*16+10]);worst=Math.max(worst,a[i*16+14]+top*L-f.water);L>12?big++:small++}}}g.userData.dispose()}
  ok(small>1000&&big>500&&worst<0,'fish stay under water on every stage: the highest back fin is '+(-worst).toFixed(1)+' units below the surface')}

// 2026-12-22: rain, snow, fireflies and the stage's own specks belong to the world: they keep their places while the camera moves and turns, and none is under a roof
{const {Scene}=await import('../vendor/three.module.js'),V=createVfx(new Scene()),cam=(a,x)=>({tp:1,persp:true,fx:700,focus:300,FU:[Math.cos(a),Math.sin(a)],E:[x-Math.cos(a)*200,-Math.sin(a)*200,90]}),fr=(a,x,t,dry=[],fall={rain:1,snow:1,fire:1,breeze:1})=>({W:1200,H:900,rh:900,iso:1,s:1,cx:x,cy:0,vw:900,vh:700,time:t,cam:cam(a,x),hero:{x,y:0,z:0},fall:Object.assign({wind:.3,dir:1,dry},fall)});
 V.setWeather('butterflies');V.update(.016,fr(0,0,1));const A=V.air(),n=V.counts();V.update(0,fr(1.4,12,1));const B=V.air(),same=(a,b)=>a.filter((p,i)=>Math.hypot(p[0]-b[i][0],p[1]-b[i][1])<.01).length;
 ok(same(A.fire,B.fire)>=A.fire.length*.3&&same(A.wx,B.wx)>=A.wx.length*.25&&same(A.rain,B.rain)>=A.rain.length*.4,'turning the camera leaves rain, fireflies and butterflies where they were ('+same(A.fire,B.fire)+' of '+A.fire.length+' fireflies inside both views)');
 ok(WEATHER.fireflies.n===35&&FALL.fire===23&&n.fire===23&&n.rain>300&&n.snow>300,'half the fireflies there were (23 and 35, from 46 and 70)');
 const src=(await import('node:fs')).readFileSync(new URL('../src/weather.js',import.meta.url),'utf8');ok(/i<12\*q;i\+\+\)\{const x=wxMod\(wxH\(i,21\)/.test(src)&&['wxRain','wxSnow','wxBreeze'].every(k=>new RegExp('&&!air\\)'+k+'\\(').test(src)),'the screen layer draws them in the flat view only, with half the fireflies');
 const sc=new Scene(),D=createVfx(sc);D.update(.016,fr(0,0,1,[{x0:-1e6,x1:1e6,y0:-1e6,y1:1e6,z:1e6}]));const drawn=()=>sc.children.reduce((k,o)=>k+(o.visible?o.geometry.drawRange.count:0),0);const dry=drawn();D.update(.016,fr(0,0,1.02));ok(dry===0&&drawn()>1000,'nothing falls or flies under a roof ('+dry+' against '+drawn()+' in the open)');
 // 2026-12-22 (owner: "water droplets should be on the ground only"): over hills, in a strong wind and with the view racing along, every splash is on the ground under it
 {const {GROUND}=await import('../three/weather.js'),was=GROUND.z;GROUND.z=(x,y)=>40+40*Math.sin(x/70)*Math.cos(y/90);try{const r=createVfx(new Scene());let k=0,worst=0;for(let i=0;i<240;i++){r.update(1/30,fr(0,i*5,1+i/30,[],{rain:1,wind:1.2}));for(const [x,y,z] of r.air().splash){k++;worst=Math.max(worst,Math.abs(z-GROUND.z(x,y)))}}ok(k>300&&worst<.5,'rain splashes on the ground only, over hills and in a strong wind ('+k+' splashes, '+worst.toFixed(1)+' units off at most)')}finally{GROUND.z=was}}
 const c2=createVfx(new Scene());c2.update(.016,Object.assign(fr(0,0,1),{fall:null}));ok(c2.counts().rain===0,'and no weather is drawn without any')}
// 2026-12-22 (owner: "when wind blows to that part, only that part moves"): gusts cross the land in patches, softly, and no change of weather makes the plants jump
{const {GUST,GUST_GLSL,gustAt,gustStep,WXU,landMaterial}=await import('../three/weather.js'),was=WXU.wind.value;let n=0,windy=0,still=0,near=0;for(let y=0;y<4400;y+=40)for(let x=0;x<6240;x+=40){const g=gustAt(x,y)[0];n++;if(g>.5)windy++;if(g<.15)still++;near=Math.max(near,Math.abs(g-gustAt(x+20,y)[0]))}
 ok(windy/n>.15&&windy/n<.5&&still/n>.3&&near<.35,'at any moment the wind blows over part of the land ('+Math.round(windy/n*100)+'%) while other areas stand still ('+Math.round(still/n*100)+'%), and neighbours move together');
 const spots=Array.from({length:40},(_,i)=>[400+i%8*700,400+(i/8|0)*800]),felt=spots.map(()=>[1,0]);let jump=0,t=5000;gustStep(t);for(const w of [.3,1,1.25]){WXU.wind.value=w;for(let i=0;i<2400;i++){const a=spots.slice(0,6).map(p=>gustAt(...p)[0]);gustStep(t+=1/30);spots.forEach((p,k)=>{const g=gustAt(...p)[0];if(k<6)jump=Math.max(jump,Math.abs(g-a[k])*30);felt[k][0]=Math.min(felt[k][0],g);felt[k][1]=Math.max(felt[k][1],g)})}}
 ok(felt.every(([a,b])=>a<.1&&b>.7)&&jump<2.5,'every area gets its own gusts and its own calm, and they rise and fall softly ('+jump.toFixed(1)+' a second at most)');
 const m=landMaterial({},{sway:true}),sh={uniforms:{},vertexShader:'#include <begin_vertex>\n#include <project_vertex>',fragmentShader:'void main() {'};m.onBeforeCompile(sh);const src=sh.vertexShader+readFileSync(new URL('../three/grass.js',import.meta.url),'utf8');
 ok(sh.vertexShader.includes(GUST_GLSL)&&sh.uniforms.uGustT&&sh.uniforms.uGust&&!/uT\*\([^)]*uWind/.test(src),'trees, plants and grass share the gusts, and a change of wind never makes them jump');WXU.wind.value=was}
// 2026-12-22: Stage 1's falconer has blocks for the camp and the bird
ok(['dawncamp','falcon','falconFly'].every(k=>PROP_SHAPES[k]&&PROP_SHAPES[k].length>8),'the falconer has a camp and a falcon in blocks');

// Relax mode's riders (Z-215): the owner's three models load, carry their clips, and the wheels, cranks and legs move
{const load=k=>{const b=readFileSync(new URL('../models/relax/'+k+'.glb',import.meta.url));return parseRig(b.buffer.slice(b.byteOffset,b.byteOffset+b.byteLength),k)};
  const R={bike:load('bike'),boy:load('boy'),girl:load('girl')},need={bike:['Idle','RideSlow','RideFast','PedalSlow','PedalFast','WheelsSlow','WheelsFast','Wheels','Cranks','Bell','Idle:b','RideFastSway:b','TurnLeft:b','TurnRight:b','Reverse:b','WingsFolded:w','WingsOpen:w','WingsClose:w','FlySlow:w','FlyFast:w','Landing:w'],
    boy:['Idle','Walk','Wave','LookUp','ClimbOn','ClimbOff','Ride','RideFast','RideFastSway','RideBell','RideLookUp','RideWave','LegsOut','TurnLeft','TurnRight','Reverse'].flatMap(n=>[n+':lo',n+':up']),girl:['Idle','WalkSlow','Walk','WalkFast','WaveBack','LookUp','Ride','RideHandUp','RideHold','RideHoldSway','RideLookUp','TurnLeft','TurnRight','Reverse'].flatMap(n=>[n+':lo',n+':up'])};
  ok(Object.entries(need).every(([k,l])=>l.every(c=>R[k].names.includes(c))),'relax riders: the bike, the boy and the girl load with all their clips ('+Object.values(R).map(r=>r.names.length).join(', ')+')');
  ok(Object.values(R).every(r=>r.tris<26000&&r.calls<=4),'relax riders: each model stays small ('+Object.values(R).map(r=>Math.round(r.tris)+' triangles in '+r.calls+' parts').join(', ')+')');
  const tall=k=>{const I=shell(R[k].make());pose(I,k==='bike'?[['Idle:b',0,1],['WingsFolded:w',0,1]]:[['Idle',0,1]]);I.outer.updateMatrixWorld(true);const b=new Box3();for(const m of I.meshes){m.skeleton.update();const p=m.geometry.attributes.position,v=new Vector3();for(let i=0;i<p.count;i+=7){m.getVertexPosition(i,v);v.applyMatrix4(m.matrixWorld);b.expandByPoint(v)}}return b};
  const hb=tall('boy'),hg=tall('girl'),bb=tall('bike');
  ok(Math.abs(hb.max.z-1.25)<.1&&Math.abs(hg.max.z-1.1)<.1&&hb.min.z>-.05,'relax riders: standing in the world the boy is '+hb.max.z.toFixed(2)+' m and the girl '+hg.max.z.toFixed(2)+' m tall, feet on the ground (z up)');
  ok(bb.max.y-bb.min.y>.85&&bb.max.x-bb.min.x<.5,'relax riders: the bike lies along its heading ('+(bb.max.y-bb.min.y).toFixed(2)+' m long, '+(bb.max.x-bb.min.x).toFixed(2)+' m wide)');
  const bk=shell(R.bike.make()),q=n=>bk.bones.get(n).quaternion.clone(),at=(w,c)=>{pose(bk,[['Idle:b',0,1],['WingsFolded:w',0,1],['Wheels',w,1],['Cranks',c,1]]);return{w:q('wheel_F'),c:q('crank')}};
  const a0=at(0,0),a1=at(.125,0),a2=at(.125,.25);
  ok(a0.w.angleTo(a1.w)>.5&&a0.c.angleTo(a1.c)<1e-6,'relax riders: the wheels turn on their own (the cranks stay still while coasting)');
  ok(a1.c.angleTo(a2.c)>.5&&a1.w.angleTo(a2.w)<1e-6,'relax riders: the cranks turn on their own');
  const by=shell(R.boy.make()),leg=u=>{pose(by,[['Ride',u,1]]);return by.bones.get('thighL').quaternion.clone()};
  ok(leg(0).angleTo(leg(.5))>.1,'relax riders: the boy\'s legs follow the cranks');
  // the layers: a gesture moves only his arms and back, and the bike and both riders lean the same way by the same amount in every move they share
  const part=(I,n)=>I.bones.get(n).quaternion.clone();pose(by,[['Ride:lo',.3,1],['Ride:up',.3,1]]);const l0=part(by,'thighL'),h0=part(by,'handR');pose(by,[['Ride:lo',.3,1],['RideBell:up',.25,1]]);
  ok(l0.angleTo(part(by,'thighL'))<1e-6&&h0.angleTo(part(by,'handR'))>.1,'relax riders: ringing the bell moves his hand and leaves his legs pedalling');
  const gl=shell(R.girl.make()),lean=(I,n,u)=>{pose(I,[[n,u,1]]);return part(I,'root')};let far=0;for(const [b,y,g,k] of [['TurnLeft','TurnLeft','TurnLeft',1],['TurnRight','TurnRight','TurnRight',1],['Reverse','Reverse','Reverse',1],['RideFastSway','RideFastSway','RideHoldSway',4]])for(const u of [.1,.35,.6,.85]){const q=lean(bk,b+':b',u);far=Math.max(far,q.angleTo(lean(by,y+':lo',u)),q.angleTo(lean(gl,g+':lo',u/k)))}
  ok(far<.03,'relax riders: the bike, the boy and the girl lean together in the turns, the wobble and the reverse ('+(far*57.3).toFixed(1)+' degrees apart at most)');
  // left is left: heading east (yaw 0), the climb starts to the north of the bike (y points south), and a right turn leans south
  {const at=(I,n)=>{I.outer.updateMatrixWorld(true);return new Vector3().setFromMatrixPosition(I.bones.get(n).matrixWorld)};placeCopy(by,{x:0,y:0,yaw:0,s:1});placeCopy(bk,{x:0,y:0,yaw:0,s:1});pose(by,[['ClimbOn:lo',0,1],['ClimbOn:up',0,1]]);const c=at(by,'hips').y;pose(by,[['TurnRight:lo',0,1],['TurnRight:up',0,1]]);const t=at(by,'head').y;
   ok(c<-.2&&t>.1,'relax riders: he climbs on from the left, and leans right to turn right ('+c.toFixed(2)+', '+t.toFixed(2)+' m to the side)')}
  // 2026-12-22 (owner: "have stand and bike appear slanted"): parked, the bike leans to its left onto a stand whose foot rests on the ground, and folded the stand is clear of the ground and the wheels
  {const low=(bank,u)=>{placeCopy(bk,{x:0,y:0,yaw:0,s:1,bank});pose(bk,[['Parked:b',0,1],['WingsFolded:w',0,1],['Stand',u,1]]);bk.outer.updateMatrixWorld(true);let st;bk.root.traverse(q=>{if(q.name==='stand')st=q});const B=new Box3().expandByObject(st,true);return{z:B.min.z,y:B.min.y,seat:bk.bones.get('wing_rootL').getWorldPosition(new Vector3()).y}},p=low(-PARK.lean,.999),f=low(0,0),src=readFileSync(new URL('../src/relax.js',import.meta.url),'utf8');
   ok(p.y<-.15&&p.seat<-.15&&Math.abs(p.z)<.008&&f.z>.09&&f.y>-.09,'relax riders: parked, the bike leans onto its stand and the foot rests on the ground ('+(p.z*1000).toFixed(1)+' mm off); folded, it is '+(f.z*100).toFixed(0)+' cm up and close to the frame');
   ok(src.includes('RX_PARK={lean:'+String(PARK.lean).replace(/^0/,'')+','),'relax riders: the game leans it exactly as far as the stand is made for')}
  // 2026-12-22 (owner: "make both"): the moves made in ridermoves.js. The jump crouches, tucks the knees and lands soft; C2 climbs from either side, her standing foot stays put, and each grows out of and into the model's own poses
  {const spot=(I,n)=>{I.root.updateMatrixWorld(true);return I.root.worldToLocal(I.bones.get(n).getWorldPosition(new Vector3()))},st=(I,n,u)=>pose(I,[[n+':lo',u,1],[n+':up',u,1]]),bones=['hips','head','handL','handR','footL','footR'],near=(I,a,b)=>{st(I,...a);const p=bones.map(n=>spot(I,n)),o=p[0].clone();st(I,...b);const q=bones.map(n=>spot(I,n)),o2=q[0].clone();return Math.max(...p.map((v,i)=>v.sub(o).distanceTo(q[i].sub(o2))))};
   const h=u=>{st(by,'Jump',u);return[spot(by,'hips').y,spot(by,'footL').y,spot(by,'handL').y]},c=h(.15),t=h(.45),l=h(.82);
   ok(c[0]<.41&&l[0]<.4&&c[1]<.1&&l[1]<.1&&t[1]>.18&&t[2]>.7&&near(by,['Jump',0],['Idle',0])<.02&&near(by,['Jump',.999],['Idle',0])<.02,'relax riders: C1 crouches, jumps with his knees up and arms out, and lands on bent knees');
   let slip=0,step=0,seat=0;for(const S of ['L','R']){const foot='foot'+S,m=S==='L'?1:-1;st(gl,'ClimbOn'+S,0);const f0=spot(gl,foot);for(let i=0;i<=8;i++){st(gl,'ClimbOn'+S,.22*i/8);slip=Math.max(slip,spot(gl,foot).distanceTo(f0))}
     for(const n of ['ClimbOn','ClimbOff']){let last=null;for(let i=0;i<=80;i++){st(gl,n+S,i/80*.999);const p=bones.map(b=>spot(gl,b));if(last)step=Math.max(step,...p.map((v,k)=>v.distanceTo(last[k])));last=p}}
     st(gl,'ClimbOn'+S,.999);const a=bones.map(b=>spot(gl,b));st(gl,'Ride',0);seat=Math.max(seat,...bones.map((b,i)=>spot(gl,b).distanceTo(a[i])));st(gl,'ClimbOff'+S,0);seat=Math.max(seat,...bones.map((b,i)=>{const v=spot(gl,b);st(gl,'Ride',0);const w=spot(gl,b);st(gl,'ClimbOff'+S,0);return v.distanceTo(w)}));
     seat=Math.max(seat,near(gl,['ClimbOn'+S,0],['Idle',0]),near(gl,['ClimbOff'+S,.999],['Idle',0]));st(gl,'ClimbOn'+S,0);if(spot(gl,'hips').x*m<.25)seat=9}
   ok(slip<.04&&step<.06&&seat<.03,'relax riders: C2 climbs on and off on either side, without a slip or a jump ('+[slip,step,seat].map(v=>(v*100).toFixed(1)).join(', ')+' cm at most: her standing foot, one step of 80, and the joins to her own poses)')}
  // 2026-12-22 (owner: "the player moves by swim"): swimming, both lie flat with the head up and each arm goes over and under; treading, they are upright; both loop without a jump
  {const spot=(I,n)=>{I.root.updateMatrixWorld(true);return I.root.worldToLocal(I.bones.get(n).getWorldPosition(new Vector3()))},st=(I,n,u)=>pose(I,[[n+':lo',u,1],[n+':up',u,1]]),bones=['hips','head','handL','handR','footL','footR'];let ok1=true,step=0;
   for(const I of [by,gl]){let hi=0,lo=9;for(const n of ['Swim','Tread']){let last=null;for(let i=0;i<=64;i++){st(I,n,i/64);const p=bones.map(b=>spot(I,b)),[h,hd,l,,f]=p;if(last)step=Math.max(step,...p.map((v,k)=>v.distanceTo(last[k])));last=p;
      if(n==='Swim'){hi=Math.max(hi,l.y);lo=Math.min(lo,l.y);if(!(Math.abs(hd.z-h.z)>.15&&f.z<h.z-.15&&hd.y>=h.y))ok1=false}else if(!(hd.y-h.y>.15&&f.y<h.y-.15))ok1=false}}if(!(hi-lo>.25))ok1=false}
   ok(ok1&&step<.09,'relax riders: C1 and C2 swim flat with their heads up, tread water upright, and loop smoothly ('+(step*100).toFixed(1)+' cm at most in a step of 64)')}
  // 2026-12-23 (owner: "design a 3D bench suitable for Old Post Lamp", "moving both feets naturally, or do nothing"): both sit on the bench's top, one foot then the other swings, then they hang still
  {const {benchGeo,BENCH_TOP,BENCH_HALF}=await import('../three/bench.js'),g=benchGeo(),P=g.attributes.position;let lo=9,hi=0,wide=0,top=0;for(let i=0;i<P.count;i++){lo=Math.min(lo,P.getZ(i));hi=Math.max(hi,P.getZ(i));wide=Math.max(wide,Math.abs(P.getY(i)));if(Math.abs(P.getY(i))<30&&Math.abs(P.getX(i))<4&&P.getZ(i)<20)top=Math.max(top,P.getZ(i))}
   ok(lo>=-1&&lo<.6&&hi>26&&hi<46&&Math.abs(wide-BENCH_HALF)<5&&Math.abs(top-BENCH_TOP)<1.5,'bench: it stands on the ground, '+(wide*2).toFixed(0)+' wide and '+hi.toFixed(0)+' high, its seat at '+top.toFixed(1));g.dispose();
   const spot=(I,n)=>{I.root.updateMatrixWorld(true);return I.root.worldToLocal(I.bones.get(n).getWorldPosition(new Vector3()))},st=(I,u)=>pose(I,[['Sit:lo',u,1],['Sit:up',u,1]]);let good=true,step=0,sw=[];
   for(const I of [by,gl]){let mv=0,still=9,last=null,h0=null;for(let i=0;i<=360;i++){st(I,i/360);const p=['hips','head','footL','footR','handL','handR'].map(b=>spot(I,b)),s=BENCH_TOP/54;if(!(p[0].y>s&&p[0].y<s+.12&&p[1].y>p[0].y+.15&&p[2].z>p[0].z+.05&&p[3].z>p[0].z+.05&&p[2].y<s&&p[3].y<s))good=false;h0=h0||p[0].clone();if(p[0].distanceTo(h0)>.03)good=false;
      if(last){step=Math.max(step,...p.map((v,k)=>v.distanceTo(last[k])));const d=Math.max(p[2].distanceTo(last[2]),p[3].distanceTo(last[3]));mv=Math.max(mv,d);still=Math.min(still,d)}last=p}sw.push(mv,still)}
   ok(good&&step<.03&&sw[0]>.002&&sw[2]>.002&&sw[1]<.0005&&sw[3]<.0005,'relax riders: C1 and C2 sit on the bench, swing their feet and let them hang still ('+(step*100).toFixed(1)+' cm at most in a step of 360)')}
  const wing=l=>{pose(bk,l);return part(bk,'wing_rootL')};ok(wing([['WingsFolded:w',0,1]]).angleTo(wing([['WingsOpen:w',0,1]]))<.05&&wing([['WingsOpen:w',0,1]]).angleTo(wing([['WingsOpen:w',.999,1]]))>.5,'relax riders: the wings open from their folded place');
}
/* Animals, fences and swimming (owner 2026-12-22): what is drawn is what the rules say */
{const {LOOKS,SIZE,animalModel,poseAnimal,ST}=await import('../three/animals.js'),{FENCES,fenceModel,poseFence,fenceTip}=await import('../three/castle.js'),{VX_POSE_TEST:P}=await import('../three/voxel.js'),{readFileSync:rd}=await import('node:fs'),src=rd(new URL('../src/game.js',import.meta.url),'utf8');
  const kinds=[...src.match(/const FAUNA=\{[\s\S]*?\}\}\};/)[0].matchAll(/([a-z]+):\{n:\d/g)].map(m=>m[1]),bad=[],flat=M=>{const a=[];M.root.updateMatrixWorld(true);M.root.traverse(o=>a.push(...o.matrixWorld.elements));return a};
  for(const k of kinds){if(!LOOKS[k]||LOOKS[k].length<2||LOOKS[k].length>3||!SIZE[k]){bad.push(k+': looks');continue}for(let v=0;v<LOOKS[k].length;v++){const M=animalModel(k,v),still={};for(const [n,st] of Object.entries(ST)){const h={x:0,y:0,z:st===ST.fly?60:0,a:0,st,seed:1,speed:30,moving:st>1&&st<5,age:1};poseAnimal(M,h,1);const a=flat(M);let mv=0;for(let i=1;i<=12;i++){poseAnimal(M,h,1+i*.09);const b=flat(M);if(b.some(q=>!Number.isFinite(q)))bad.push(k+' '+n+': not a number');mv=Math.max(mv,...b.map((q,j)=>Math.abs(q-a[j])))}still[n]=mv}
      for(const n of k==='fish'?['idle','walk']:k==='bird'?['eat','walk','fly']:k==='butterfly'?['fly']:['idle','eat','walk','run'])if(!(still[n]>.02))bad.push(k+' '+v+' stands stiff: '+n);M.dispose()}}
  ok(kinds.length===9&&!bad.length,'all nine kinds of animals have 2 or 3 looks and move while they stand, eat, walk, run, fly or swim'+(bad.length?' ('+[...new Set(bad)].slice(0,8).join('; ')+')':''));
  ok(FENCES.length===10&&new Set(FENCES.map(f=>f.k+':'+f.a)).size===10&&fenceTip(0)===0&&fenceTip(5)===1,'each stage has its own fence, and a fallen one ends flat');
  const top=(st,v,dn)=>{const M=fenceModel(st,true);poseFence(M,{x:0,y:0,v,dn,age:9,still:1,bump:9},1);M.root.updateMatrixWorld(true);const b=new Box3().setFromObject(M.root);M.dispose();return b},F=[];for(let st=1;st<=10;st++)for(const v of [0,1]){const up=top(st,v,0),a=top(st,v,1),b=top(st,v,-1),mid=q=>v?(q.min.x+q.max.x)/2:(q.min.y+q.max.y)/2;if(!(up.max.z>24&&up.max.z<40))F.push(st+': height '+up.max.z.toFixed(0));if(!(mid(a)>5&&mid(b)<-5))F.push(st+(v?'v':'h')+': falls the wrong way')}
  ok(!F.length,'on all ten it stands about waist high and falls away from the blow, both ways'+(F.length?' ('+F.join('; ')+')':''));
  const M=P.rigModel({w:'own'},'Detective',{}),wet=GROUND.wet,at=(o,n=40)=>{for(let i=0;i<n;i++)P.poseHero(M,{name:'Detective',spec:{},weapon:'own',size:1,x:0,y:0,face:0,hit:0,dash:-1,getup:1,rise:1,uid:1,anim:'idle',jump:-1,sink:true,...o},T0+=.05);return{tilt:M.body.rotation.y,aL:M.armL.rotation.y,z:M.root.position.z}};let T0=1;const dry=at({anim:'walk',moving:true,walk:1});GROUND.wet=()=>true;const sw=at({anim:'walk',moving:true,walk:1}),s2=at({anim:'walk',moving:true,walk:1},5);GROUND.wet=wet;const out=at({anim:'walk',moving:true,walk:1},80);M.dispose();
  ok(sw.tilt>dry.tilt+.5&&Math.abs(s2.aL-sw.aL)>.05&&Math.abs(out.tilt-dry.tilt)<.3,'in deep water a body lies forward and strokes, and stands up again on land ('+[dry.tilt,sw.tilt,out.tilt].map(q=>q.toFixed(2)).join(', ')+')')}
// Z-229: the look sheet's waterfall and cave for each of the ten stages, on the stages' own maps
{const {createRequire}=await import('module'),R=createRequire(import.meta.url)('./sim').test,{FALL_LOOK,fallLook}=await import('../three/falls.js'),{buildFall,fallPath,channelAt,caveZone}=await import('../three/waterfall.js'),{MeshBasicMaterial}=await import('../vendor/three.module.js');
 const looks=STAGE_THEMES.map(fallLook),T=40,MW=R.STAGE_MW,MH=R.STAGE_MH,mats={still:new MeshBasicMaterial(),glow:new MeshBasicMaterial()};
 ok(STAGE_THEMES.every(t=>FALL_LOOK[t.tree])&&new Set(looks.map(l=>JSON.stringify([l.w,l.tall,l.ledges,l.kind,l.on]))).size===10&&new Set(looks.map(l=>JSON.stringify(l.cave))).size===10,'each stage has its own waterfall and its own cave');
 const want=[['moss','ferns','cave.fern'],['ledge','crag','cave.stalactite'],['ledge','moss','cave.moss'],['web','stones','cave.web'],['ledge','caps','cave.mush'],['aqueduct','ivy','cave.glyph'],['roots','cave.root','cave.leaf'],['crystal','cave.crystal','cave.roofcrystal'],['thorn','cave.shard'],['spire','lava','cave.pale']];
 const miss=[],bad=[],way=[],most=[0,0],lips=[];for(const light of [false,true])for(let k=0;k<10;k++){const w=R.stageMap(k+1,R.STAGE_PLAN[k].seed),st=Object.assign({},w,{MW,MH,T,stage:k+1,hills:null}),th=STAGE_THEMES[k],shape=landShape(st,th,light?.66:1);shape.field=groundField(st,th,shape,light);
  const g=buildFall(st,th,shape.field,shape,light,mats),I=g.userData.info,cx=(w.fall.x+.5)*T;if(!light)lips.push(I.lipZ);
  for(const q of want[k])if(!I.dress[q])miss.push(k+1+' '+q);if(Object.keys(I.dress).some(q=>q!=='ledge'&&!(q.startsWith('cave.')?(looks[k].cave.has||{})[q.slice(5)]:looks[k].on[q])))miss.push(k+1+' has another stage\'s things');
  let tri=0,ms=0;g.traverse(m=>{if(!m.geometry)return;ms++;const p=m.geometry.attributes.position;for(let i=0;i<p.count;i++)if(!isFinite(p.getX(i)+p.getY(i)+p.getZ(i))){bad.push(k+1+' '+m.name);break}
   if(!/^(fall-on|fall-glow|cave-in|cave-glow)$/.test(m.name))return;tri+=p.count/3;
   // nothing solid stands in the open middle of the cave or in its way in, at the height of a person
   if(m.name.startsWith('cave'))for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i),h=p.getZ(i)-shape.field.z(x,y);if(h>3&&h<42&&(Math.hypot((x-cx)/((w.fall.cave.a-1.4)*T),(y-(w.fall.cave.y+.5)*T)/((w.fall.cave.b-1.4)*T))<1||Math.abs(x-cx)<30&&y>w.fall.cave.y*T+T)){way.push(k+1+' '+m.name+' '+Math.round(x-cx)+','+Math.round(y-I.yf)+','+Math.round(h));break}}});
  most[0]=Math.max(most[0],tri);most[1]=Math.max(most[1],ms);g.userData.dispose()}
 ok(!miss.length,'each has what the look sheet gives it, and nothing of another stage'+(miss.length?' ('+miss.join('; ')+')':''));
 ok(!bad.length&&most[0]<24000&&most[1]<=18,'all ten build whole, full and light, in few pieces (at most '+Math.round(most[0])+' triangles, '+most[1]+' meshes)'+(bad.length?' ('+bad.join('; ')+')':''));
 ok(!way.length,'the caves stay clear to walk through'+(way.length?' ('+way.join('; ')+')':''));
 ok(Math.max(...lips)===lips[9]&&Math.min(...lips)===lips[2]&&looks[3].w===Math.min(...looks.map(l=>l.w))&&looks[2].w===Math.max(...looks.map(l=>l.w)),'the Last Night has the tallest fall, the Fen the lowest and broadest, the Barrow the thinnest');
 const down=looks.every(l=>{const P=fallPath(l,l.w*T),q=P.pts;return q[0].d===0&&Math.abs(q[q.length-1].d-1)<1e-6&&q.every((p,i)=>!i||p.d>=q[i-1].d-1e-9&&p.out>=q[i-1].out-1e-9)&&P.ledges.length===(l.ledges||[]).length});
 ok(down,'the water always runs down and outward, over every ledge, to the pool');
 {const w=R.stageMap(3,R.STAGE_PLAN[2].seed),st=Object.assign({},w,{T}),cx=(w.fall.x+.5)*T,y=(w.fall.face-2)*T;ok(channelAt(st,cx+2.2*T,y,looks[2])===1&&channelAt(st,cx+2.2*T,y,looks[3])===0,'the channel on top is cut as wide as the stage\'s fall')}}
/* Z-230: the green river banks of Stages 9 and 10 (three/banks.js) */
{const {createRequire}=await import('module'),R=createRequire(import.meta.url)('./sim').test,{BANK_LOOK,greenBank}=await import('../three/banks.js'),T=40,MW=R.STAGE_MW,MH=R.STAGE_MH,
  nz=(x,y)=>.5+.5*Math.sin(x*1.7)*Math.cos(y*2.3),none=[],share={},far=[],lake=[],off=[],few=[],wild=[];
 for(let k=0;k<10;k++){const w=R.stageMap(k+1,R.STAGE_PLAN[k].seed),st=Object.assign({},w,{MW,MH,T,stage:k+1,hills:null}),th=STAGE_THEMES[k],f=greenBank(st,th,nz);
  if(k<8){if(f)none.push(k+1);continue}
  const wet=(x,y)=>x>=0&&y>=0&&x<MW&&y<MH&&!w.map[y*MW+x]&&(w.ground[y*MW+x]===3||w.ground[y*MW+x]===4),P=w.fall&&w.fall.pool,inRiver=(x,y)=>wet(x,y)&&(Math.abs(x-w.river.x[y])<=w.river.w+1||P&&Math.hypot(x-P.x,y-P.y)<=Math.max(P.a,P.b)+1);
  let by=0,green=0,all=0;for(let y=0;y<MH;y++)for(let x=0;x<MW;x++){if(w.map[y*MW+x]||w.ground[y*MW+x])continue;const g=f((x+.5)*T,(y+.5)*T);all++;if(g>.5)green++;if(!(g>=0&&g<=1))wild.push([k+1,x,y]);
    if(inRiver(x+1,y)||inRiver(x-1,y)||inRiver(x,y+1)||inRiver(x,y-1)){by++;if(g<.5)off.push([k+1,x,y])}
    let d=99;const n=BANK_LOOK[th.tree].w+3|0;for(let j=-n;j<=n;j++)for(let i=-n;i<=n;i++)if(inRiver(x+i,y+j))d=Math.min(d,Math.hypot(i,j));if(d>BANK_LOOK[th.tree].w+2.5&&g>0)far.push([k+1,x,y])}
  if(by<40)off.push([k+1,'too few bank tiles',by]);share[k+1]=green/all;
  for(const L of w.lakes||[]){const x=Math.round(L.x),y=Math.round(L.y);if(Math.abs(x-w.river.x[Math.max(0,Math.min(MH-1,y))])>L.a+w.river.w+8&&f((x+.5)*T,(y+L.b+1.5)*T)>.05)lake.push([k+1,x,y])}
  for(const light of [false,true]){const shape=landShape(st,th,light?.66:1);shape.field=groundField(st,th,shape,light);const it=landItems(st,th,light,shape).filter(p=>/^bank/.test(p.t));if(it.length<100)few.push([k+1,light,it.length]);
    const F=greenBank(st,th,()=>.5);for(const p of it)if(F(p.x,p.y)<=0&&f(p.x,p.y)<=0)few.push([k+1,light,p.t,p.x|0,p.y|0])}}
 ok(!none.length,'only Blightmoor and the Last Night have green banks '+none);
 ok(!off.length,'the open ground beside the river is green on both '+JSON.stringify(off.slice(0,4)));
 ok(!far.length&&!wild.length,'the green stays by the river '+JSON.stringify(far.concat(wild).slice(0,4)));
 ok(!lake.length,'lakes away from the river keep their dark shores '+JSON.stringify(lake.slice(0,4)));
 ok(share[9]>share[10]*1.2&&share[9]<.25&&share[10]>.01,'the band is wider on Blightmoor, narrow on the Last Night '+JSON.stringify(share));
 ok(!few.length,'moss, ferns and grass grow on it, and only there, in the light build too '+JSON.stringify(few.slice(0,4)));
 let bad=0;for(const th of STAGE_THEMES.slice(8))for(const t of ['bankgrass','bankfern','bankflower','bankmoss'])for(let v=0;v<3;v++){const g=kitGeometry(t,th,v);if(!g||!g.solid||!g.solid.attributes.position.count)bad++}
 ok(!bad,'every plant of the green banks has a shape')}
/* Z-231: each stage's own land (three/shapes.js), on the ten real maps */
{const {createRequire}=await import('module'),R=createRequire(import.meta.url)('./sim').test,{LAND_SHAPE,plates}=await import('../three/shapes.js'),{noise,lumps}=await import('../three/land.js'),T=40,MW=R.STAGE_MW,MH=R.STAGE_MH,
  bad=[],steep=[],roll=[],top={},H={noise,lumps};
 ok(STAGE_THEMES.every(t=>LAND_SHAPE[t.tree])&&Object.keys(LAND_SHAPE).length===10,'every stage has a land of its own');
 for(let k=0;k<10;k++){const w=R.stageMap(k+1,R.STAGE_PLAN[k].seed),st=Object.assign({},w,{MW,MH,T,stage:k+1,hills:null}),th=STAGE_THEMES[k],sh=landShape(st,th),F=w.fall,near=(x,y)=>F&&Math.abs(x-F.x)<F.cliff+3&&y<F.face+5,L=WALL_LOOK[th.tree],f=groundField(st,th,sh,true);let sum=0,n=0,hi=0;
  for(let y=1;y<MH-1;y++)for(let x=1;x<MW-1;x++){if(near(x,y))continue;const X=(x+.5)*T,Y=(y+.5)*T,h=sh.height(X,Y),m=w.map[y*MW+x];if(m){if(!(h>=10&&h<=125))bad.push([k+1,x,y,h|0]);sum+=h;n++;hi=Math.max(hi,h)}
    else{let open=1;for(let j=-1;j<=1;j++)for(let i=-1;i<=1;i++)if(w.map[(y+j)*MW+x+i])open=0;if(open){if(h>0)bad.push([k+1,x,y,'open',h|0]);if(!w.ground[y*MW+x]&&Math.abs(f.z(X,Y))>L.h*.36)roll.push([k+1,x,y,f.z(X,Y)|0])}}}
  top[k+1]=[Math.round(sum/n),Math.round(hi)];
  for(let i=0;i<300;i++){const x=i*137%6000,y=i*271%4400,r=LAND_SHAPE[th.tree].rise;if(Math.abs(r(x,y,0,H))>5.01)steep.push([k+1,'edge']);for(const d of [.5,1,2,4])if(!(r(x,y,d,H)<=d*26+.01))steep.push([k+1,d])}}
 ok(!bad.length,'solid land stands 10 to 125 high on every real map and open ground stays open '+JSON.stringify(bad.slice(0,4))+' '+JSON.stringify(top));
 ok(!steep.length,'it rises from its rim no steeper than the camera looks down, so it hides no more than before '+JSON.stringify(steep.slice(0,4)));
 ok(!roll.length,'the open ground rolls by about a quarter of a cliff at most '+JSON.stringify(roll.slice(0,4)));
 ok(top[2][0]>top[1][0]&&top[3][0]<top[1][0]&&top[3][0]<top[8][0]+6,'the Thicket stands higher than the Hollow, the Fen lower');
 let e=0;for(let i=0;i<400;i++){const [n,d]=plates(i*13.7,i*7.1,118);if(!(n>=0&&n<=1&&d>=0&&d<118))e++}ok(!e,'the cracks of the Last Night come from whole plates')}
// The owner's flames and lamp posts (Z-232)
{const fs=await import('node:fs'),rd=f=>fs.readFileSync(new URL(f,import.meta.url)),F=await import('../three/fires.js'),{Group}=await import('../vendor/three.module.js'),pack=rd('../tools/fires.mjs').toString(),rend=rd('../src/render.js').toString(),game=rd('../src/game.js').toString();
  const ids=fs.readdirSync(new URL('../models/lamps/',import.meta.url)).filter(f=>f.endsWith('.glb')).map(f=>f.slice(0,-4));let bad='';for(const id of ids){const b=rd('../models/lamps/'+id+'.glb'),L=F.parseLamp(b.buffer.slice(b.byteOffset,b.byteOffset+b.length));L.solid.computeBoundingBox();const q=L.solid.boundingBox;if(!L.fire.length||q.max.z<70||q.max.z>170||q.min.z<-4||L.fire.some(f=>f.z<30||f.z>q.max.z+5))bad+=' '+id}
  ok(ids.length===10&&!bad&&ids.every(id=>game.includes("lamp:'"+id+"'")),'all ten lamp posts load, stand on the ground and hold a flame'+bad);
  ok(Object.keys(F.HOLDERS).length===10&&Object.keys(F.HOLDERS).every(k=>{const h=F.holderGeo(k);h.g.computeBoundingBox();return h.g.boundingBox.min.z>-3&&h.top>25&&game.includes("hold:'"+k+"'")}),'and every open fire has one of ten stands under it');
  const png=rd('../sprites/fires/flames.png');ok(png.readUInt32BE(16)===64*60&&png.readUInt32BE(20)===80*F.FLAMES.length&&F.FLAMES.every((k,i)=>new RegExp(k+':'+i+'[,}]').test(rend))&&Object.keys(F.MOVES).every(k=>rend.includes(k+':['+F.MOVES[k].join()+']')),'the 2D and 3D views read the same flame picture');
  let lo=9,hi=0,idle=1;for(let i=0;i<=300;i++){const t=10+i/100,o=F.smoothMove('relight',t,10,.4);lo=Math.min(lo,o[4]);hi=Math.max(hi,o[4]);if(F.smoothMove('idle',t,10,.4)[4]!==1)idle=0}
  {const g=F.createFires(new Group()),o={t:'post',i:0,x:0,y:0,a:0};g.set({fire:{lamp:'OldTown',fl:'inferno',hold:'basket',op:'inferno',mv:'idle',smooth:1},posts:[o],props:[]});const n=g.info();g.set({fire:{lamp:'ShepherdsCrook',fl:'inferno',hold:'basket',op:'inferno',mv:'idle'},posts:[],props:[{t:'lamp',x:0,y:0}]});
    ok(idle&&lo>0&&lo<.12&&hi>1.1&&n.posts===1&&n.fires===0&&g.info().fires===1,'relax mode\'s smooth flame keeps its size, dies down and lights again ('+lo.toFixed(2)+' to '+hi.toFixed(2)+'), and the main game keeps its open fires');g.dispose()}
  ok(F.flameOf(0xff7a20)==='inferno'&&F.flameOf(0x4ade60)==='venom'&&F.flameOf(0x5a9aff)==='frost'&&F.flameOf(0xb060ff)==='arcane','a fire in blocks takes the flame nearest its colour');
  const seen=new Set();for(let t=0;t<900;t+=6)seen.add(F.standMove(3,t,{open:true,mv:'sway'})[0]);ok(seen.size>=3&&F.standMove(1,5,{open:true,near:true})[0]==='dance'&&F.standMove(1,5,{open:true,still:true,near:true})[0]==='idle','a flame changes how it moves, dances when a hero is near and keeps calm with reduced motion');
  const g=new Group(),f=F.flameMesh(g,0,0,0,20,'inferno');ok(!f.visible,'no flame is drawn before its picture has loaded');f.dispose()}
// The barracks' door swings and its covers rise over the sleepers
{const V=await import('../three/voxel.js'),{poseBarracks}=await import('../three/castle.js'),M=V.barracksModel('hero'),h={x:0,y:0,door:0,beds:[false,false]};poseBarracks(M,h,1);const a=M.leaf.rotation.z;h.door=1;h.beds=[true,false];for(let i=1;i<20;i++)poseBarracks(M,h,1+i*.05);ok(a>1.5&&Math.abs(M.leaf.rotation.z)<1e-6&&M.covers[0][1].visible&&!M.covers[1][1].visible,'the barracks door swings shut and the cover rises over the one asleep');M.dispose()}
// and the rock beside the waterfall's mouth is closed (it was a slit you could see the sky through)
{const w=(await import('node:fs')).readFileSync(new URL('../three/waterfall.js',import.meta.url),'utf8');ok(/for\(const i of \[i0,i1\+1\]\)\{const x=i\*S,Y=\[\]/.test(w),'both sides of the waterfall\'s mouth have their wall of rock')}

// 18 of the 40 are women (e1, owner 2026-12-23), each drawn anew on her card, in her flat body and in her voxel body (Z-250), the 22 men after them (Z-264), and a widescreen picture is never stretched
{const fs=await import('node:fs'),r=fs.readFileSync(new URL('../src/rig.js',import.meta.url),'utf8'),b=fs.readFileSync(new URL('../tools/build.py',import.meta.url),'utf8'),h=fs.readFileSync(new URL('../dayrim.html',import.meta.url),'utf8');
  const own=r.slice(r.indexOf('const FEMALE='),r.indexOf("'Nurse'",r.indexOf('const FEMALE=')));
  ok(WOMEN.every(n=>own.includes("'"+n+"'"))&&(own.match(/'/g)||[]).length===WOMEN.length*2,'exactly 18 of the 40 characters are women');
  const file=n=>n.toLowerCase().replace(' ','-'),dir=fs.readdirSync(new URL('../sprites/cards-f/',import.meta.url)).filter(f=>f.endsWith('.webp')).sort(),i=b.indexOf('cards-f'),art=b.slice(i,b.indexOf('\n',i)),old=[...fs.readdirSync(new URL('../sprites/hero-cards/',import.meta.url)),...fs.readdirSync(new URL('../sprites/villain-cards/',import.meta.url))].map(f=>f.replace(/\.\w+$/,''));
  const no=WOMEN.filter(n=>!art.includes("'"+n+"'")||!new RegExp('assets/card-'+file(n)+'\\.[0-9a-f]+\\.webp').test(h));
  ok(dir.join()===WOMEN.map(n=>file(n)+'.webp').sort().join()&&!no.length&&WOMEN.filter(n=>old.includes(file(n))).length>=17,'the new cards of all 18 are shipped, and the first cards are left alone'+(no.length?' (missing: '+no.join(', ')+')':''));
  {const md=fs.readdirSync(new URL('../sprites/cards-m/',import.meta.url)).filter(f=>f.endsWith('.webp')).sort(),k=MEN.filter(n=>!new RegExp('"'+n+'": ?"assets/card-'+file(n)+'\\.[0-9a-f]+\\.webp').test(h)),tool=fs.readFileSync(new URL('../tools/man-figure.js',import.meta.url),'utf8');
    ok(md.join()===MEN.map(n=>file(n)+'.webp').sort().join()&&!k.length&&MEN.every(n=>old.includes(file(n))&&new RegExp("'(hero|villain)/"+file(n)+"'\\(S,Q\\)").test(tool)),'the new cards of all 22 men are shipped, each with its painter in the tool, and the first cards are left alone'+(k.length?' (missing: '+k.join(', ')+')':''))}
  ok(/\.screen\.wide\{[^}]*56\.25vw/.test(h)&&/HD_LINES=\[1440,1080,900,720\]/.test(h),'the picture is 16 to 9 on a computer and drawn at 900, 1080 or 1440 lines, or 720 on the lowest level');
  ok(/function vxAuraRing\(p,k,t,wave\)/.test(h)&&/const auraBusy=/.test(h)&&!/Dual Guns: a purple aura/.test(h),'the aura burns only while you strike, charge or cast')}

/* June, the Ranger, drawn anew (Z-250, docs/FEMALE_REDRAW_PLAN.md): the way she looks and moves is new, when her blows land is not */
{const {VX_POSE_TEST:P}=await import('../three/voxel.js'),{Vector3,Quaternion}=await import('../vendor/three.module.js'),{HIT,HERO_MOVES}=await import('../three/moves.js'),fs=await import('node:fs');
  const w=64,hh=64,img=(r,q,b)=>{const d=new Uint8ClampedArray(w*hh*4);for(let y=10;y<34;y++)for(let x=20;x<44;x++){const i=(y*w+x)*4;d[i]=r;d[i+1]=q;d[i+2]=b;d[i+3]=255}return d},head={w,h:hh,front:img(90,60,40),side:img(60,90,40),back:img(40,40,90),cx:32,sx:32,top:34,k:.75,face:4};
  const M=P.rigModel({w:'own'},'Ranger',{head}),F=M.fig,V=new Vector3(),Q=new Quaternion();M.phase=0;
  const at=(o,t=1)=>{M.lt=undefined;P.poseHero(M,{name:'Ranger',spec:{},art:{head},weapon:'own',size:1,x:0,y:0,face:0,hit:0,dash:-1,getup:1,rise:1,uid:1,anim:'idle',jump:-1,still:1,...o},t);M.root.updateMatrixWorld(true);return M};
  // the same body over time, so what eases and swings has time to
  const run=(o,t0=1,n=60)=>{M.lt=undefined;for(let i=0;i<=n;i++)P.poseHero(M,{name:'Ranger',spec:{},art:{head},weapon:'own',size:1,x:0,y:0,face:0,hit:0,dash:-1,getup:1,rise:1,uid:1,anim:'idle',jump:-1,...o},t0-(n-i)/60);M.root.updateMatrixWorld(true);return M};
  const sole=f=>{f.getWorldQuaternion(Q);V.set(0,0,1).applyQuaternion(Q);const up=V.z;f.getWorldPosition(V);return[V.z-1.9*up,up]};
  ok(HIT.land===.14&&HIT.end===.42&&HIT.rest===.62&&/const WALK_N=8,ATTACK_N=5;/.test(fs.readFileSync(new URL('../src/rig.js',import.meta.url),'utf8')),'June: a blow still lands at the same moment, and the flat pictures keep their 8 steps and 5 strike frames');
  {const el=mk=>{at({act:'hit',u:HIT.land,atk:true,anim:'attack',mk});return Math.max(Math.abs(M.elL.rotation.y),Math.abs(M.elR.rotation.y))};ok(M.mv!==undefined&&el('swing')<.05&&M.mv>.98,'June: both arms are straight when a blow lands, so every weapon reaches as far as before')}
  {const S=[];for(let i=0;i<16;i++){at({anim:'walk',moving:true,ph:i/16*Math.PI*2});S.push([F.hips.rotation.z,M.inner.rotation.z,F.hips.position.y])}const hz=S.map(q=>q[0]),iz=S.map(q=>q[1]),y=S.map(q=>q[2]),d=hz.reduce((a,v,i)=>a+v*iz[i],0);
    ok(d<-.05&&Math.max(...y)>.6&&Math.min(...y)<-.6&&Math.max(...y)<2,'June: her hips sway a little in a walk, and her shoulders turn against them')}
  {const l=[],st=[at({}),0]&&[sole(F.anL),sole(F.anR)];ok(st.every(([z,u])=>Math.abs(z)<.6&&u>.97),'June: standing, both soles lie flat on the ground ('+st.map(q=>q[0].toFixed(2)).join(', ')+')');
    let low=1e9;for(const [an,mv] of [['walk',{}],['run',{sprint:true}]])for(let i=0;i<16;i++){at({anim:an,moving:true,ph:i/16*Math.PI*2,...mv});for(const f of [F.anL,F.anR])low=Math.min(low,sole(f)[0]);l.push(Math.max(F.knL.rotation.y,F.knR.rotation.y))}
    ok(low>-1.6&&Math.max(...l)>.7&&Math.min(...l)>=0,'June: her knees bend as she walks and runs, never backwards, and no foot goes into the ground ('+low.toFixed(2)+')')}
  {const hand=()=>M.elL.localToWorld(new Vector3(0,0,-7.2)),A=run({},8.9),h=hand(),b=F.touch,k=hand().distanceTo(M.head.getWorldPosition(new Vector3()));run({anim:'walk',moving:true,ph:1},8.9);const c=F.touch;run({},5);const e=F.touch;run({act:'wind',u:1,atk:true,anim:'attack',mk:'bow'},8.9);
    ok(b>.95&&h.x>5&&h.y>4&&h.z>18&&k<16&&c<.05&&e<.05&&F.touch<.05,'June: now and then a hand goes to her braid, only while she stands')}
  {const ch=[];M.head.children.forEach(q=>{let n=0,c=q;while(c.children.some(o=>o.type==='Group')){c=c.children.find(o=>o.type==='Group');n++}if(n>=5)ch.push(q)});const b=ch[0],tip=()=>{let c=b;while(c.children.some(o=>o.type==='Group'))c=c.children.find(o=>o.type==='Group');const v=c.getWorldPosition(new Vector3());return M.head.worldToLocal(v)};
    run({},1);const s0=tip();run({anim:'run',moving:true,sprint:true,ph:0},1);const s1=tip();ok(ch.length===1&&s0.distanceTo(s1)>1.5,'June: her braid hangs from her hair in links and swings back as she runs ('+(ch.length&&s0.distanceTo(s1).toFixed(1))+')')}
  {const o={atk:true,anim:'attack',mk:'bow'};at({...o,act:'wind',u:1});const a=F.arrow.visible,p=F.arrow.position.clone(),h=M.elL.localToWorld(new Vector3(0,0,-7.2)),d=M.inner.localToWorld(p).distanceTo(h);at({...o,act:'hit',u:.3});const b=F.arrow.visible;at({...o,act:'wind',u:1,weapon:'sword',mk:'swing'});
    ok(a&&!b&&!F.arrow.visible&&d<1.2,'June: she draws the string with the arrow in her fingers, and it is gone once she lets go')}
  {at({fp:{walk:0,up:0}});const q=M.hdR.getWorldQuaternion(new Quaternion()),r=M.elR.localToWorld(new Vector3(0,0,-7.2)),g=M.hdR.localToWorld(new Vector3(0,0,-13.4)),l=M.elL.localToWorld(new Vector3(0,0,-7.2)),hid=!M.head.visible;at({});
    ok(hid&&r.x>22&&l.x>20&&r.y<0&&l.y>0&&r.distanceTo(g)<.01&&M.head.visible&&Math.abs(M.hdR.position.z-6.2)<1e-6,'June: from her own eyes both hands are held up in the picture, and what she holds is in them')}
  {const o={fp:{walk:0,up:0},atk:true,anim:'attack',mk:'bow'},hand=()=>M.elL.localToWorld(new Vector3(0,0,-7.2)),high=()=>Math.max(...[M.armL,M.armR,M.elL,M.elR].map(q=>q.getWorldPosition(new Vector3()).z));run({...o,act:'wind',u:.05});const a=hand();run({...o,act:'hold',u:1});const b=hand(),c=M.inner.localToWorld(F.arrow.position.clone()).distanceTo(b),v=F.arrow.visible,z=high();run({...o,act:'hit',u:.3});const g=F.arrow.visible;at({});
    ok(v&&!g&&c<.1&&a.x-b.x>5&&z<30&&!M.fpS,'June: from her own eyes she draws the arrow back in her fingers, and neither arm comes up in front of her eyes ('+z.toFixed(0)+' high, her eyes are at 35)')}
  ok(HERO_MOVES.Ranger.gait==='light','June: her step is a light one');M.dispose();
  /* her card and her voxel body are the same person (owner 2026-12-23: "make sure the female character cards is edited aswell as their design in voxel") */
  {const front=new Uint8ClampedArray(w*40*4),side=new Uint8ClampedArray(w*40*4),put=(I,x,y,c)=>{const i=(y*w+x)*4;I[i]=c>>16;I[i+1]=c>>8&255;I[i+2]=c&255;I[i+3]=255},SK=0xf3c39e,HA=0xa5481f;
    for(let y=6;y<32;y++)for(let x=0;x<w;x++){if(x>=20&&x<44)put(front,x,y,y<12?HA:SK);if(x>=22&&x<(y<12?44:y>=23&&y<27?45:y>=27&&y<30?44:43))put(side,x,y,y<12?HA:SK)}
    const art={w,h:40,front,side,back:front,cx:32,sx:33,top:31,k:1},pts=v=>{const o=[];for(let i=0;i<v.list.length;i+=4)o.push(v.list.slice(i,i+4));return o},old=pts(hullVoxels(art)),neu=pts(hullVoxels({...art,fig:{plane:42,y0:23,y1:29,hair:new Set([HA])}}));
    const out=neu.filter(q=>q[0]>9),cut=(l,z)=>l.filter(q=>q[2]===z&&Math.abs(q[1]+.5)>11&&(q[0]>8||q[0]<-10)).length,wide=l=>Math.max(...l.filter(q=>q[0]>9&&q[3]===SK).map(q=>Math.abs(q[1])));
    ok(out.length>0&&out.every(q=>q[3]===HA?q[0]===10:Math.abs(q[1])<=2)&&wide(old)>10,'a woman drawn anew: her face is one plane, only her hair lies a block above it and only her nose and lips stand out, in the middle');
    ok(cut(old,5)>0&&cut(neu,5)===0&&neu.some(q=>q[2]===5&&Math.abs(q[1])>10),'a woman drawn anew: her head is round, not a box with four corners')}
  {const lit=n=>{const m=P.rigModel({w:'own'},n,{head}),s=new Set();m.head.traverse(o=>{const a=o.isMesh&&o.geometry.attributes.lit;if(a)for(let i=0;i<a.count;i++)if(!a.getY(i))s.add(a.getX(i))});m.dispose();return Math.max(...s)},a=lit('Ranger'),b=lit('Gunslinger');
    ok(Math.abs(a-.4)<.01&&Math.abs(b-.4)<.01,'June and Silas: a face has little light of its own ('+a.toFixed(2)+' and '+b.toFixed(2)+'), so the skin is as on the card and not white')}
  {const J=await import('../three/joined.js'),src=fs.readFileSync(new URL('../three/voxel.js',import.meta.url),'utf8'),own=v=>{J.OWNLIT.now=v;const m=J.joinMat();J.OWNLIT.now=1;const s={uniforms:{},vertexShader:'#include <begin_vertex>',fragmentShader:'#include <emissivemap_fragment>\n#include <opaque_fragment>'};m.onBeforeCompile(s);m.dispose();return[s.uniforms.uOwn.value,/min\(vLit\.x,uOwn\)/.test(s.fragmentShader)]};
    ok(own(1)+''==='1,true'&&own(.2)+''==='0.2,true'&&J.OWNLIT.now===1&&/OWNLIT\.now=\.2;try\{heroes\.update\([^;]*\}finally\{OWNLIT\.now=1\}/.test(src)&&/uOwn=ow/.test(src),'the character menu and the lobby light every face from the front, so there bodies, hands and weapons give less light of their own and nobody\'s skin comes out white')}
  {const r=fs.readFileSync(new URL('../src/rig.js',import.meta.url),'utf8').match(/ Ranger:\{fig:1,[^\n]*/)[0],v=fs.readFileSync(new URL('../three/heroes.js',import.meta.url),'utf8'),q=v.slice(v.indexOf('\nRanger(M,J)'),v.indexOf('\n\n',v.indexOf('\nRanger(M,J)'))),f=k=>(r.match(new RegExp("[,{]"+k+":'#([0-9a-f]{6})'"))||[])[1];
    ok(q.includes('C=0x'+f('t')+',')&&q.includes('LE=0x'+f('t2')+',')&&q.includes('s:0x'+f('gl')+'}')&&q.includes('S=0x'+f('s')+',')&&q.includes('HR=0x'+f('h')+';'),'June: her flat body and her voxel body have the same skin and hair, tunic, leather and gloves')}}
/* June's bow (Z-255; owner 2026-12-23: "it should hold at the wooden part, not the string part", "left hand hold bow, right hand pulls the string", "re-draw the
   bow, looks like sausage"), and the watcher's, which is the same bow in anybody's hands (three/bow.js). The world is mirrored: armR is the left hand */
{const {VX_POSE_TEST:P}=await import('../three/voxel.js'),{BOW,bowRings}=await import('../three/women.js'),{bowLoot}=await import('../three/bow.js'),{HEROES,FORMS}=await import('../three/heroes.js'),{VILLAINS}=await import('../three/villains.js'),{LITE}=await import('../three/joined.js'),{Vector3,Quaternion}=await import('../vendor/three.module.js'),fs=await import('node:fs');
  const w=64,hh=64,img=(r,q,b)=>{const d=new Uint8ClampedArray(w*hh*4);for(let y=10;y<34;y++)for(let x=20;x<44;x++){const i=(y*w+x)*4;d[i]=r;d[i+1]=q;d[i+2]=b;d[i+3]=255}return d},head={w,h:hh,front:img(90,60,40),side:img(60,90,40),back:img(40,40,90),cx:32,sx:32,top:34,k:.75,face:4};
  const pt=(o,x=0,y=0,z=0)=>o.localToWorld(new Vector3(x,y,z)),seg=(p,a,c)=>{const d=c.clone().sub(a),t=Math.max(0,Math.min(1,p.clone().sub(a).dot(d)/d.lengthSq()));return p.distanceTo(a.clone().addScaledVector(d,t))},dir=(o,x,y,z)=>new Vector3(x,y,z).applyQuaternion(o.getWorldQuaternion(new Quaternion()));
  const pose=(M,name,weapon,o)=>{M.lt=undefined;M.phase=0;P.poseHero(M,{name,spec:{},art:{head},weapon,size:1,x:0,y:0,face:0,hit:0,dash:-1,getup:1,rise:1,uid:1,anim:'idle',jump:-1,mk:'bow',still:1,...o},1);M.root.updateMatrixWorld(true)};
  const stride=(anim,n,x={})=>Array.from({length:n},(_,i)=>[anim,{anim,moving:true,ph:i/n*Math.PI*2,...x}]),DRAW=[...[.3,.6,1].map(u=>['draws',{act:'wind',u,atk:true,anim:'attack'}]),['holds',{act:'hold',u:1,atk:true,anim:'charge'}]],REST=[['stands',{}],...stride('walk',8),...stride('run',8,{sprint:true}),['guards',{anim:'guard',guard:true}],['lets go',{act:'hit',u:.3,atk:true,anim:'attack'}]],EYES={fp:{walk:0,up:0}};
  const M=P.rigModel({w:'own'},'Ranger',{head}),F=M.fig,B=F.bow,fist=()=>pt(M.elR,.1,0,-6.6),fingers=()=>pt(M.elL,0,0,-7.2),cord=()=>[pt(B,BOW.string,0,-BOW.nock),pt(B,BOW.string,0,BOW.nock)],low=()=>pt(B,BOW.x(BOW.tip)+1.15,0,-BOW.tip).z;
  const arm=()=>{const [a,c]=cord(),e=pt(M.elR),h=pt(M.elR,0,0,-4.8);let n=9;for(let i=0;i<=20;i++)n=Math.min(n,seg(e.clone().lerp(h,i/20),a,c));return n};
  {let grip=0,glove=9,bare=9,tip=9,up=1;for(const [,o] of [...REST,...DRAW]){pose(M,'Ranger','own',o);grip=Math.max(grip,pt(B).distanceTo(fist()));glove=Math.min(glove,seg(fist(),...cord()));bare=Math.min(bare,arm());tip=Math.min(tip,low());up=Math.min(up,dir(B,0,0,1).z)}
    ok(grip<.2&&glove>3&&bare>1.5,'June: whatever she does, her left fist is on the wood of the grip ('+grip.toFixed(2)+' off its middle) and the string is clear of her glove and her arm ('+glove.toFixed(1)+' and '+bare.toFixed(1)+')');
    ok(tip>1.5&&up>.9,'June: the bow stays upright and its lower end off the ground as she walks and runs ('+tip.toFixed(1)+' above it)')}
  {const r=DRAW.map(([,o])=>{pose(M,'Ranger','own',o);const a=pt(F.arrow),d=dir(F.arrow,1,0,0),f=dir(B,1,0,0);return[F.arrow.visible,a.distanceTo(fingers()),d.angleTo(f)*57.3,seg(fist(),a,pt(F.arrow,20)),BOW.string-B.worldToLocal(a).x]});pose(M,'Ranger','own',{});const idle=F.arrow.visible;
    ok(r.every(q=>q[0]&&q[1]<1.2&&q[2]<4&&q[3]>1&&q[3]<3)&&r[2][4]>r[0][4]+2&&!idle,'June: her right hand pulls the string back with the arrow, which lies straight over her left fist ('+r.map(q=>q[4].toFixed(0)).join(', ')+' back, at most '+Math.max(...r.map(q=>q[2])).toFixed(0)+' degrees off)')}
  {let grip=0,bare=9,at=9;for(const [,o] of [['',{}],...DRAW]){pose(M,'Ranger','own',{...o,...EYES});grip=Math.max(grip,pt(B).distanceTo(fist()));bare=Math.min(bare,seg(fist(),...cord()));if(o.act)at=Math.min(at,F.arrow.visible?1-pt(F.arrow).distanceTo(fingers()):0)}pose(M,'Ranger','own',{});
    ok(grip<.6&&bare>3&&at>.9,'June: from her own eyes too: the wood in her left hand, the string in her right')}
  {let y=99;for(const [,o] of REST.filter(q=>q[0]!=='guards'&&q[0]!=='lets go')){pose(M,'Ranger','own',o);y=Math.min(y,-pt(B).y)}ok(y>11,'June: seen from behind the bow is out at her left side, past her hood and cloak, also on the move ('+y.toFixed(1)+' from the middle)')}
  /* one smooth piece: thickest at the grip, thinner all the way out, and only the metal ends swell again */
  {const o={w:1,d:2,l:3,ll:4,s:5},swell=R=>{let n=0;for(let i=1;i<R.length-1;i++)if(R[i][4]>R[i-1][4]+1e-6&&R[i][4]>=R[i+1][4]-1e-6&&Math.max(R[i][3],R[i][4])>.3)n++;return n},R=bowRings(o),L=bowRings(o,true),U=R.filter(q=>q[2]>=2.7&&q[5]===1);let jump=0;for(let i=1;i<U.length;i++)jump=Math.max(jump,(U[i-1][3]-U[i][3])/U[i-1][3],(U[i][3]-U[i-1][3])/U[i-1][3]);const sym=R.every((q,i)=>{const p=R[R.length-1-i];return Math.abs(q[2]+p[2])<1e-9&&Math.abs(q[0]-p[0])<1e-9&&q[3]===p[3]});let parts=0;B.traverse(q=>{if(q.isMesh&&!q.isInstancedMesh)parts++});
    ok(U.length>6&&jump<.2&&sym&&L.length<R.length,'the bow is one smooth bar, not a row of lumps: its two halves are alike and no step in the wood is more than a fifth ('+(jump*100).toFixed(0)+'%)')}
  {const {dress,LEVELS}=await import('../three/levels.js'),{Matrix4}=await import('../vendor/three.module.js'),bad=[];for(let lv=1;lv<LEVELS.length;lv++){pose(M,'Ranger','own',{wl:lv});dress(M,{weapon:'own',wl:lv,still:1},1);M.root.updateMatrixWorld(true);const inv=new Matrix4().copy(B.matrixWorld).invert(),v=new Vector3(),wood=[],cord=[];let lo=0,hi=0;
      B.traverse(q=>{if(!q.isMesh)return;if(q.userData.lv){const p=q.geometry.attributes.position;for(let i=0;i<p.count;i++){const z=v.fromBufferAttribute(p,i).applyMatrix4(q.matrixWorld).applyMatrix4(inv).z;lo=Math.min(lo,z);hi=Math.max(hi,z)}}else if(!q.isInstancedMesh)(q.parent.userData.string?cord:wood).push(q)});
      const tint=(q,s)=>{const c=q.geometry.attributes.color,c0=q.userData.g0.attributes.color,p=c&&q.geometry.attributes.position;let d=0,k=0;for(let i=0;i<p.count;i++){const z=p.getZ(i)*s;if(z<6||z>14)continue;k++;d+=Math.abs(c.getX(i)-c0.getX(i))+Math.abs(c.getY(i)-c0.getY(i))+Math.abs(c.getZ(i)-c0.getZ(i))}return d/k},up=Math.max(...wood.map(q=>tint(q,1))),dn=Math.max(...wood.map(q=>tint(q,-1)));
      if(!(lo<-15&&hi>15&&up>.05&&Math.abs(up-dn)<.02&&cord.length&&cord.every(q=>!q.userData.g0||q.geometry===q.userData.g0)))bad.push(lv)}pose(M,'Ranger','own',{});dress(M,{weapon:'own',wl:0,still:1},1);
    ok(!bad.length,'June: the ten looks of an upgraded bow cover both halves of the wood alike and leave the string alone'+(bad.length?' (not: '+bad.join(', ')+')':''))}
  M.dispose();
  /* the watcher's bow, in everybody else's hands */
  {const bad=[];let n=0;for(const set of [HEROES,FORMS,VILLAINS])for(const name of Object.keys(set)){if(name==='Ranger')continue;const m=P.rigModel({w:'own'},name,{head});if(!m||!m.armR)continue;n++;pose(m,name,'bow',{});const g=m.wpnG,U=g&&g.userData;if(!U||!U.spare){bad.push(name+' has no bow');continue}
      const L=()=>m.fig?pt(m.elR,.1,0,-6.7):pt(m.armR,.4,0,-13.7),R=()=>g.worldToLocal(m.fig?pt(m.elL,0,0,-7.2):pt(m.armL,0,0,-13.9)),tip=()=>Math.min(pt(g,0,0,-BOW.tip).z,pt(g,0,0,BOW.tip).z);
      for(const [t,o] of [['stands',{}],...stride('walk',4),...stride('run',4,{sprint:true})]){pose(m,name,'bow',o);if(pt(g).distanceTo(L())>.3||tip()<.5||U.arrow.visible||!U.cord.visible)bad.push(name+' '+t)}
      for(const e of [{},EYES]){pose(m,name,'bow',{...DRAW[3][1],...e});const h=R();if(!U.arrow.visible||U.cord.visible||h.distanceTo(U.arrow.position)>.1||h.x>-6||Math.abs(h.y)>2.5||pt(g).distanceTo(L())>.6)bad.push(name+' draws'+(e.fp?' (own eyes)':''))}m.dispose()}
    ok(n>=40&&!bad.length,"the watcher's bow: all "+n+' other bodies hold it by the grip in the left hand and draw the string with the right'+(bad.length?' (not: '+bad.join(', ')+')':''))}
  {const m=P.rigModel({w:'own'},'Firefighter',{head}),sh=()=>m.armL.position.toArray().map(v=>+v.toFixed(6)).join();pose(m,'Firefighter','bow',{});const s0=sh();pose(m,'Firefighter','bow',DRAW[3][1]);const s1=sh();pose(m,'Firefighter','bow',DRAW[3][1]);const s2=sh();pose(m,'Firefighter','bow',{});
    ok(s1!==s0&&s2===s1&&sh()===s0,"the watcher's bow: a straight arm gives a little at the shoulder to reach the string, and is back in place after the shot");m.dispose()}
  {const m=P.rigModel({w:'own'},'Firefighter',{head});pose(m,'Firefighter','bow',{});const g=m.wpnG,wood=g.userData.b.children[0].geometry,l=bowLoot();let gone=0,mat=0;wood.addEventListener('dispose',()=>gone++);g.userData.mat.addEventListener('dispose',()=>mat++);let same=false;l.root.traverse(o=>{if(o.isMesh&&o.geometry===wood)same=true});l.root.updateMatrixWorld(true);const low=pt(l.root.children[0],0,0,-BOW.tip).z;
    pose(m,'Firefighter','own',{});const back=m.wpnG===null&&m.grips.some(q=>q.G.visible);pose(m,'Firefighter','bow',{dead:1});const lie=Math.abs(dir(m.wpnG,0,0,1).z);m.dispose();l.dispose();
    ok(same&&low>-1&&back&&!gone&&mat===1&&lie<.75,"the watcher's bow: the one on the tower has the same shape, putting it down brings your own weapon back, and it falls with its holder")}
  {const m=P.rigModel({w:'own'},'Druid',{head});let A=null;m.root.traverse(o=>{if(o.userData&&o.userData.flame&&(o.parent===m.hdL||o.parent===m.armL))A=o.geometry.attributes.aA});pose(m,'Druid','bow',{});const a=A.getW(0);for(let i=0;i<3;i++)pose(m,'Druid','bow',DRAW[3][1]);const b=A.getW(0);for(let i=0;i<3;i++)pose(m,'Druid','bow',{});const c=A.getW(0);m.dispose();ok(a>5&&b<a*.05&&c===a,"the watcher's bow: a flame in the hand that pulls the string goes out while it pulls, so it is not in front of your eyes")}
  {const e=fs.readFileSync(new URL('../src/effects3d.js',import.meta.url),'utf8'),v=fs.readFileSync(new URL('../three/voxel.js',import.meta.url),'utf8');ok(/const mine=!p\.weapon\|\|p\.weapon===weaponOf\(p\.char\)\|\|p\.weapon==='bow'/.test(e)&&/h\.key==='wpn:bow'\?bowLoot\(\)/.test(v),"the watcher's bow: the game tells the 3D body of every hero when it is drawn, held and let go")}}
/* The page's own drawing code against a stand-in canvas, which writes down where its circles, its words and the weapons land */
{const vm=(await import('node:vm')).default,fs=await import('node:fs'),SRC=new URL('../src/',import.meta.url),rd=f=>fs.readFileSync(new URL(f,SRC),'utf8'),LOG=[];let N=0,m=[1,0,1,0],keep=[];
  const base={save(){keep.push(m.slice())},restore(){m=keep.pop()||m},translate(x,y){m[1]+=m[0]*x;m[3]+=m[2]*y},scale(a,b){m[0]*=a;m[2]*=b},setTransform(a,b,c,d,e,f){m=[a,e,d,f]},measureText:t=>({width:String(t).length*parseFloat(/([\d.]+)px/.exec(base.font||'10px')[1])*.5}),createLinearGradient:()=>({addColorStop(){}}),createRadialGradient:()=>({addColorStop(){}}),
    getImageData:(x,y,w,h)=>({data:new Uint8ClampedArray(w*h*4),width:w,height:h}),fillRect(){N++},fill(){N++},arc(x,y,r){LOG.push({r:r*Math.abs(m[0]),x:m[0]*x+m[1],y:m[2]*y+m[3]})},fillText(t,x,y){LOG.push({t:String(t),x:m[0]*x+m[1],y:m[2]*y+m[3]})}};
  base.getTransform=()=>({a:1,b:0,c:0,d:1,e:0,f:0});const g=new Proxy(base,{get:(t,k)=>k in t?t[k]:()=>{},set:(t,k,v)=>{t[k]=v;return true}}),blank=new Proxy(function(){},{get:(t,k)=>k===Symbol.toPrimitive?()=>0:blank,set:()=>true,apply:()=>blank,construct:()=>blank}),page=new Proxy(function(){},{get:(t,k)=>k==='getContext'?()=>g:blank,set:()=>true});
  const o=vm.runInNewContext('(()=>{"use strict";const ATLAS_URL="",CAST={},AW=1,AH=1,MOVES={},MOVE_URLS={},VOICE_CLIPS={},UI_FONT="x",UI_TXT={k:.5,min:10,on:false},POV_SLOW={on:false,left:3,max:3},POV_Q={on:false},stamNow=()=>50,tpWant=()=>false;\n'+rd('rig.js')+'\n'+rd('game.js')+'\n'+rd('pieces.js')+'\n'+rd('povhud.js')+
    '\npvPut=()=>{};pvWeapon=()=>null;pvFace=()=>null;const sprite=drawWeaponSprite;return{pvSkills,pvVitals,SPECS,bowNock,flipDir,run(n){newRun(n);return G.p},body(sp,dir,anim,f){drawWeaponSprite=(c,id,x,y)=>mark(x,y);try{buildFrame(sp,dir,anim,f)}finally{drawWeaponSprite=sprite}}}})()',
    {console,Buffer,performance,document:{documentElement:blank,getElementById:()=>page,createElement:()=>({width:0,height:0,getContext:()=>g}),querySelectorAll:()=>[]},matchMedia:()=>({matches:false}),Image:class{},localStorage:{getItem:()=>null,setItem(){},removeItem(){}},window:{},mark:(x,y)=>LOG.push({hand:m[0]*x+m[1],n:N})},{filename:'dayrim-page.js'});
  /* the flat pictures of archers (Z-255): facing you the left hand is on the right of the picture, from behind on its left; from the side it is the far hand (drawn before the body) facing right and the near one facing left */
  {const bad=[];for(const [who,sp] of [['June',o.SPECS.Ranger],['the Firefighter',{...o.SPECS.Firefighter,w:'bow'}]])for(const dir of [0,1,2,3])for(const [an,f] of [['idle',0],['walk',2],['run',3],['attack',1],['charge',0],['guard',0]]){LOG.length=0;m=[1,0,1,0];keep=[];N=0;o.body(sp,dir,an,f);const q=LOG.filter(e=>e.hand!==undefined),h=q[0];if(q.length!==1||!(dir===0?h.hand>34:dir===1?h.hand<30:dir===2?h.n<N*.3:h.n>N*.9))bad.push(who+' '+['front','back','right','left'][dir]+' '+an)}
    ok(!bad.length&&o.flipDir(2,true)===3&&o.flipDir(2,false)===2&&o.flipDir(0,true)===0,'the flat pictures: the bow is in the left hand from the front, from behind and from both sides'+(bad.length?' (not: '+bad.join(', ')+')':''))}
  {const d=(a,p)=>{const [x,y]=o.bowNock(0,0,a,p);return -(x*Math.cos(a)+y*Math.sin(a))};ok([0,.7,Math.PI].every(a=>Math.abs(d(a,0)-6)<1e-9&&Math.abs(d(a,7)-15)<1e-9),'the flat pictures: the hand is on the wood, the string 6 behind it, and 15 when it is drawn')}
  /* the screen (Z-256, owner 2026-12-23: a portrait nearly as large as the map, larger icons, and the key above each) */
  {const p=o.run('Ranger');Object.assign(p,{potions:3,fast:2,magic:1,stamina:1,rage:40});const clean=()=>{LOG.length=0;m=[1,0,1,0]};clean();o.pvVitals(p,14,12,1);const ring=Math.max(...LOG.filter(q=>q.r).map(q=>q.r)),map=+/function pvMap\(right,y,q,n\)\{const s=(\d+)\*q/.exec(rd('povhud.js'))[1]/2;
    o.pvSkills(p,1000,600,1);/* the potions' pictures are painted once and kept */clean();o.pvSkills(p,1000,600,1);const C=LOG.filter(q=>q.r).filter((q,i,l)=>l.findIndex(e=>Math.abs(e.x-q.x)<.5&&Math.abs(e.y-q.y)<.5)===i),T=LOG.filter(q=>q.t),key=c=>T.filter(t=>Math.abs(t.x-c.x)<.5&&t.y<c.y-c.r-2&&t.y>c.y-c.r-9).map(t=>t.t),K=C.map(key),big=C.filter(c=>c.r>14),small=C.filter(c=>c.r<=14);
    ok(ring>map*.85&&ring<=map,'the screen: your portrait is nearly as large as the map ('+ring+' against '+map+')');
    ok(big.length===5&&small.length===4&&big.every(c=>c.r>=17)&&small.every(c=>c.r>=12)&&K.every(k=>k.length===1)&&K.map(k=>k[0]).join()==='B,G,Z,C,Click,4,3,2,1','the screen: every icon has its key right above it ('+K.map(k=>k[0]).join(', ')+')');
    const gaps=C.flatMap((a,i)=>C.slice(i+1).map(b=>Math.hypot(a.x-b.x,a.y-b.y)-a.r-b.r));const kt=T.filter(t=>/^(B|G|Z|C|Click)$/.test(t.t)),over=kt.filter(t=>small.some(c=>Math.abs(c.x-t.x)<c.r+4&&t.y-9<c.y+c.r&&t.y>c.y-c.r));ok(Math.min(...gaps)>5&&!over.length,'the screen: no icon touches another, and no key is written over an item');
    const h=rd('povhud.js'),i=h.indexOf('function hudTouch()'),touch=h.slice(i,h.indexOf('\nfunction ',i+20));ok(i>0&&/pvVitals\(p,x,9\*q,q,w-2\.1\*R-9\*q,R\)/.test(touch)&&!/pvSkills\(|pvDot\(/.test(touch),'the screen on a phone: the larger portrait too, and no keyboard letters')}
  /* the portrait shares its body with the character menu, which leaves it in the middle of a blow or a roll (Willow's fire covered her face, 2026-12-23) */
  {const {createHeroes}=await import('../three/voxel.js'),{Group}=await import('../vendor/three.module.js'),rest={kind:'rig',key:'pv:Druid',name:'Druid',spec:{w:'own'},art:{},weapon:'own',size:1,x:0,y:0,face:0,hit:0,dash:-1,getup:1,rise:1,anim:'idle',still:true};
    const after=(n,x)=>{const H=createHeroes(new Group());for(let i=0;i<n;i++)H.update([{...rest,still:false,act:'hold',u:1,atk:true,anim:'charge'}],2+i/60);H.update([{...rest,...x}],1);const M=H.shown()[0],v=[];M.root.traverse(q=>v.push(q.rotation.x,q.rotation.y,q.rotation.z));let fire=0;for(const a of [M.armL,M.armR])a.traverse(q=>{if(q.userData.flame)fire++});H.dispose();return{v,fire}},far=(p,q)=>Math.max(...p.v.map((k,i)=>Math.abs(k-q.v[i])));
    const fresh=after(0,{uid:'face'}),shown=after(40,{uid:'face'}),old=after(40,{}),h=rd('povhud.js'),v=fs.readFileSync(new URL('../three/voxel.js',import.meta.url),'utf8');
    ok(far(fresh,shown)<.02&&far(fresh,old)>.3&&/Object\.assign\(h,\{uid:'face',/.test(h),'the screen: your portrait is taken at rest, whatever the character menu was showing ('+far(fresh,shown).toFixed(3)+' off, '+far(fresh,old).toFixed(1)+' without its own id)');
    ok(fresh.fire>0&&/plain:true,face:true,/.test(h)&&/if\(o\.face\)for\(const M of heroes\.shown\(\)\)for\(const a of \[M\.armL,M\.armR\]\)/.test(v),'the screen: a fire held in the hands is left out of your portrait, where it would cover the face')}
  /* all of game/src is joined into one script: a name used twice stops the page, or quietly replaces the first (it happened on 2026-12-23) */
  {const at=new Map(),two=[];for(const f of fs.readdirSync(SRC).filter(f=>f.endsWith('.js')))for(const q of rd(f).matchAll(/^(?:async )?(?:function\*?|const|let|var|class) +([A-Za-z_$][\w$]*)/gm)){if(at.has(q[1]))two.push(q[1]+' in '+at.get(q[1])+' and '+f);at.set(q[1],f)}
    ok(at.size>2000&&!two.length,'no name is declared twice in the '+at.size+' of game/src'+(two.length?': '+two.join(', '):''))}}
/* All 18 women (Z-250) and all 22 men (Z-264) drawn anew: what holds for June holds for the others */
{const {VX_POSE_TEST:P}=await import('../three/voxel.js'),{HEROES}=await import('../three/heroes.js'),{VILLAINS}=await import('../three/villains.js'),{LITE}=await import('../three/joined.js'),{oneBody}=await import('../three/far.js'),{FLU}=await import('../three/fires.js'),{HIT}=await import('../three/moves.js'),{Vector3,Quaternion}=await import('../vendor/three.module.js'),fs=await import('node:fs');
  const rd=f=>fs.readFileSync(new URL(f,import.meta.url),'utf8'),w=64,hh=40,img=(r,q,b)=>{const d=new Uint8ClampedArray(w*hh*4);for(let y=10;y<31;y++)for(let x=20;x<44;x++){const i=(y*w+x)*4;d[i]=r;d[i+1]=q;d[i+2]=b;d[i+3]=255}return d},head={w,h:hh,front:img(90,60,40),side:img(60,90,40),back:img(40,40,90),cx:32,sx:32,top:31,k:.75,face:4},ALL=[...Object.keys(HEROES),...Object.keys(VILLAINS)];
  const make=(n,lite)=>{LITE.now=!!lite;try{const M=P.rigModel({w:'own'},n,{head});M.phase=0;return M}finally{LITE.now=false}},V=new Vector3(),Q=new Quaternion(),pose=(M,n,o,t=1)=>{M.lt=undefined;P.poseHero(M,{name:n,spec:{},art:{head},weapon:'own',size:1,x:0,y:0,face:0,hit:0,dash:-1,getup:1,rise:1,uid:1,anim:'idle',jump:-1,still:1,...o},t);M.root.updateMatrixWorld(true);return M},meshes=M=>{let k=0;M.root.traverse(o=>{if(o.isMesh)k++});return k};
  const figs=ALL.map(n=>{const M=make(n),F=M.fig,f=F&&F.knL&&M.elL?F.man?'m':'w':'';M.dispose();return f+n});ok(ALL.length===40&&figs.sort().join()===[...WOMEN.map(n=>'w'+n),...MEN.map(n=>'m'+n)].sort().join(),'all 40 have hips, knees and elbows: the 18 women the slim figure, the 22 men the broad one');
  // the same person in every view: skin and clothes to the number, hair within a shade (silver hair is darker in voxel, or the light turns it white)
  {const r=rd('../src/rig.js'),src=[rd('../three/heroes.js'),rd('../three/villains.js')],far=(a,b)=>[16,8,0].reduce((m,k)=>Math.max(m,Math.abs((a>>k&255)-(b>>k&255))),0),off=[];
    for(const n of ALL){const man=MEN.includes(n),q=/ /.test(n)?"'"+n+"'":n,i=r.indexOf('\n '+q+(man?':{fig:2':':{fig:1')),rec=r.slice(i+1,r.indexOf('\n',i+1)),f=k=>parseInt((rec.match(new RegExp("[,{]"+k+":'#([0-9a-f]{6})'"))||[])[1],16);let L='';for(const s of src){const a=s.search(new RegExp("\\n'?"+n+"'?\\(M,J\\)"));if(a>=0){const e=s.slice(a+1).search(/\n(\/\*|'?[A-Z][A-Za-z ]*'?\(M,J\))/);L=s.slice(a,e<0?undefined:a+1+e)}}
      const cs=[...new Set((L.match(/0x[0-9a-f]{6}/g)||[]).map(x=>parseInt(x,16)))],near=c=>Math.min(...cs.map(y=>far(c,y)));if(man?i<0||!/[=;]man\(J[,)]/.test(L)||['t','b','f'].some(k=>!(near(f(k))<=2))||['hc','t2'].some(k=>f(k)>=0&&near(f(k))>32)||!/hood|helm|visor|void|robot|skull|cyber/.test(rec)&&near(f('s')):i<0||!/woman\(J\)/.test(L)||near(f('s'))||near(f('t'))||!(near(f('h'))<=24))off.push(n)}
    ok(!off.length,'the flat body and the voxel body of all 40 have the same clothes and skin, and their hair or hat is within a shade'+(off.length?' (not: '+off.join(', ')+')':''))}
  // a blow reaches as far as before, feet stand on the ground, knees bend the right way
  {const bent=[],deep=[],back=[],hid=[];for(const n of ALL){const M=make(n),F=M.fig,sole=f=>{f.getWorldQuaternion(Q);const up=V.set(0,0,1).applyQuaternion(Q).z;f.getWorldPosition(V);return V.z-1.9*up};
      for(const mk of ['swing','thrust','heavy']){pose(M,n,{act:'hit',u:HIT.land,atk:true,anim:'attack',mk});if(Math.max(Math.abs(M.elL.rotation.y),Math.abs(M.elR.rotation.y))>.05)bent.push(n+' '+mk)}
      if(!F.fl)for(const [an,mv] of [['idle',{}],['walk',{moving:true}],['run',{moving:true,sprint:true}]])for(let i=0;i<8;i++){pose(M,n,{anim:an,ph:i/8*Math.PI*2,...mv});for(const f of [F.anL,F.anR])if(sole(f)<-1.7)deep.push(n+' '+an+' '+sole(f).toFixed(1));if(Math.min(F.knL.rotation.y,F.knR.rotation.y)<-1e-6)back.push(n)}
      pose(M,n,{fp:{walk:0,up:0}});if(M.head.visible)hid.push(n);pose(M,n,{});if(!M.head.visible)hid.push(n);M.dispose()}
    ok(!bent.length,'all 40: the arms are straight when a blow lands, so it reaches as far as before'+(bent.length?' (not: '+bent.join(', ')+')':''));
    ok(!deep.length&&!back.length,'all 40: no foot goes into the ground and no knee bends backwards'+(deep.length||back.length?' ('+[...new Set([...deep,...back])].slice(0,6).join(', ')+')':''));
    ok(!hid.length,'all 40: the head is out of the way of its own eyes, and back when others see it'+(hid.length?' (not: '+hid.join(', ')+')':''))}
  // Agatha and Selene keep a straight back, even running, and look ahead as the others do
  {const pitch=o=>{o.getWorldQuaternion(Q);V.set(0,0,1).applyQuaternion(Q);return Math.atan2(V.x,V.z)},run=n=>{const M=make(n),b=[],e=[];for(let i=0;i<8;i++){pose(M,n,{anim:'run',moving:true,sprint:true,ph:i/8*Math.PI*2});b.push(pitch(M.inner));e.push(pitch(M.head))}M.dispose();const m=l=>l.reduce((x,y)=>x+y,0)/l.length;return[m(b),m(e)]},[jb,jh]=run('Ranger'),two=['Sage','Void Empress'].map(run);
    ok(jb>.15&&two.every(([b,e])=>b>0&&b<.1&&Math.abs(e-jh)<.09),'Agatha and Selene run with a straight back and a level head ('+[jb,two[0][0],two[1][0]].map(v=>(v*57.3).toFixed(0)).join(', ')+' degrees: June, Agatha, Selene)')}
  // what turns round her stays out of the middle of her own picture
  {const M=make('Swarm Queen'),near=()=>{let k=0;M.root.traverseVisible(o=>{if(!o.isMesh)return;for(let q=o;q;q=q.parent)if(q===M.armL||q===M.armR||q===M.head)return;if(!o.geometry.boundingBox)o.geometry.computeBoundingBox();const c=o.geometry.boundingBox.getCenter(new Vector3()).applyMatrix4(o.matrixWorld);if(c.x>-3&&c.x<16.5&&Math.abs(c.y)<12&&c.z>29)k++});return k};let most=0,seen=0;for(let i=0;i<40;i++){pose(M,'Swarm Queen',{fp:{walk:0,up:0}},1+i*.31);most=Math.max(most,near());pose(M,'Swarm Queen',{},1+i*.31);seen=Math.max(seen,near())}M.dispose();
    ok(most===0&&seen>0,'Beatrix: neither her ruff nor a bee comes right before her own eyes, and everyone else sees them')}
  // and her bees do not fly across her face (they did a fifth of the time)
  {const M=make('Swarm Queen'),H=new Vector3();let hit=0,front=0;for(let i=0;i<500;i++){pose(M,'Swarm Queen',{still:0},1+i*.23);M.head.getWorldPosition(H);for(const q of M.aura.children){q.getWorldPosition(V);if(V.x-H.x>9&&Math.abs(V.y-H.y)<8){front++;const z=V.z-H.z;if(z>1&&z<14)hit++}}}M.dispose();ok(front>50&&!hit,'Beatrix: her bees pass below or above her face, never across it')}
  // parts that never move are drawn with what they hang on (fix in joined.js): fewer pieces, not a corner out of place
  {const look=on=>(M,J)=>{J.A(J.I,[[5,5,5,0x806040,0,0,18]]);const f=on?J.fix:q=>q;let q=f(J.g(J.I,3,-2,20,.3,-.4,.5));J.A(q,[[4,2,6,0xa08060,1,2,3,0,.2,-.3,.7]]);q=f(J.g(q,1,2,5,-.6,.2,.1));J.A(q,[[2,3,5,0x406080,-1,.5,2,0,0,.4,0]]);J.veil(q,1,4,4,0xffffff,0,1,1,.2,0,.3)};
    const pts=M=>{const o=[];M.root.updateMatrixWorld(true);M.inner.traverse(m=>{if(!m.isMesh)return;const p=m.geometry.attributes.position;for(let i=0;i<p.count;i++){V.fromBufferAttribute(p,i).applyMatrix4(m.matrixWorld);o.push([V.x,V.y,V.z].map(v=>(Math.round(v*50)/50+0).toFixed(2)).join())}});return o.sort().join('|')};
    HEROES['~a']=look(false);HEROES['~b']=look(true);const a=make('~a'),b=make('~b'),ka=meshes(a),kb=meshes(b),same=pts(a)===pts(b);delete HEROES['~a'];delete HEROES['~b'];a.dispose();b.dispose();ok(same&&kb===ka-2,'parts that never move are joined to what they hang on and stay where they were ('+ka+' pieces, then '+kb+')')}
  {const n=ALL.map(k=>{const a=make(k),b=make(k,1),r=[meshes(a),meshes(b)];a.dispose();b.dispose();return r});ok(Math.max(...n.map(q=>q[0]))<=48&&n.every(q=>q[1]<=q[0]),'all 40 are drawn in 48 pieces at most ('+Math.max(...n.map(q=>q[0]))+'), and a phone never needs more')}
  // a character on fire far away: the flame is a picture without normals, and taking it for a part of the body switched the whole 3D view off
  {const was=FLU.ready,bad=[];let fires=0,xr=0;FLU.ready=true;try{for(const lite of [0,1])for(const n of ALL){const M=make(n,lite);pose(M,n,{anim:'walk',moving:true,ph:1});M.root.traverse(o=>{if(o.userData.flame&&o.visible)fires++});try{const g=oneBody(M.root,{body:.5,head:.5}),p=g.attributes.position.array;if(!(p.length>3000)||!p.every(Number.isFinite))bad.push(n);g.dispose()}catch(e){bad.push(n+': '+e.message)}M.dispose()}}finally{FLU.ready=was}
    const v=rd('../three/voxel.js');ok(!bad.length&&fires>=20&&/if\(o\.userData\.flame\)continue;const x=new Mesh\(o\.geometry,XRAY_MAT\)/.test(v),'all 40 can be seen from far away with their fires burning ('+fires+' flames)'+(bad.length?' (not: '+bad.slice(0,4).join(', ')+')':''))}}
/* Auras lie on the ground (Z-259, owner 2026-12-24: "just make it minimal, non-blocking the character and at ground level only") */
{const F=await import('../three/fires.js'),{Group,ZeroFactor,OneFactor}=await import('../vendor/three.module.js'),fs=await import('node:fs'),rd=f=>fs.readFileSync(new URL(f,import.meta.url),'utf8'),e=rd('../src/effects3d.js');
  const root=new Group(),f=F.createFires(root),shown=()=>{const n=[];root.traverse(o=>{if(o.isMesh&&o.material.fragmentShader&&o.geometry.isInstancedBufferGeometry&&o.visible&&/MARK/.test(o.material.fragmentShader))n.push(o)});return n},one=[10,20,0,21,9,1,0x46c85f,0];
  f.rings([],0);const a=!shown().length;f.rings(one,1);const L=shown(),b=L.length===2&&L.every(o=>o.material.transparent&&!o.material.depthWrite)&&f.info().rings===1;
  // the first pass lays its colour over the picture and leaves the marks, the second leaves the colours and writes a flame's mark
  const c=b&&L[0].material.blendSrcAlpha===ZeroFactor&&L[1].material.blendSrc===ZeroFactor&&L[1].material.blendDst===OneFactor&&L[1].material.defines.MARK===1;f.rings([].concat(...Array(F.RING_MAX+9).fill(one)),2);const d=f.info().rings===F.RING_MAX;f.rings([],3);const g=!shown().length;f.dispose();
  ok(a&&b&&c&&d&&g,'auras: one ring of small flames a hero, drawn in two goes, gone when nobody has one, for at most '+F.RING_MAX+' at once');
  const n=k=>+e.match(new RegExp('VX_AUR=\\{[^}]*\\b'+k+':([\\d.]+)'))[1],hero=78;ok(n('up')+n('h')*F.RING_TOP<hero*.3&&n('r')<30&&!/h\.burn/.test(e+rd('../three/voxel.js')),'auras: the flames end below the knee ('+(n('h')*F.RING_TOP).toFixed(1)+' of '+hero+' units) and nothing burns round the body any more');
  const v=e.slice(e.indexOf('function vxBerserk(p)'),e.indexOf('\n',e.indexOf('function vxBerserk(p)'))+400);ok(/vxFeet\(/.test(v)&&!/vxFlame\(|vxFlames\(/.test(v),'berserk: the same ring in green, no wall of flames');
  const w=rd('../three/world.js');ok(/GROUND\.stand\(f\.cx\+P\.getX\(i\)\*f\.vw,f\.cy\+P\.getY\(i\)\*f\.vh\)/.test(w)&&!/lastSt\.marks/.test(w),'rings, shadows and warnings on the ground follow the land wherever it rises')}
/* The graphics adjust themselves (Z-261) and Warzone starts in third person (Z-260) */
{const fs=await import('node:fs'),rd=f=>fs.readFileSync(new URL(f,import.meta.url),'utf8'),e=rd('../src/effects3d.js'),from=(t,a,b)=>t.slice(t.indexOf(a),t.indexOf(b,t.indexOf(a)));
  // the speed check itself, taken out of the game with what it needs: a device that draws every picture in ms milliseconds, for sec seconds
  const run=(ms,sec,vs,hi)=>{const log=[],mem={},src=from(e,'function vxSpeedReset()','/* The speed check turns')+from(e,'const VX_CUTS=','/* Graphics level')+from(e,'function vxStepDown(far){','/* the Graphics button shows');
    return new Function('log','mem','ms','sec','vs','hi',`let G={mode:'play'},touchMode=false,camMode=3,voxLvl=()=>'auto';const store={get:k=>mem[k],set:(k,v)=>{mem[k]=v}},W3={opts:{}},VX={},VX_LITE={res:.66,ms:42,sharpMs:27,vsMs:34,warm:240,soon:75,cap:250},VX_SPD={n:0,avg:0,last:0,light:false,plain:false,low:false},FX3={layer:{setVoxel(){}}},VSV={on:vs},hybridRays=()=>false,vxRes=()=>VX_SPD.plain||VX_SPD.light?1:hi,tpWant=()=>camMode>2,vsSlow=()=>{log.push('above');camMode=0;return true},vxStop=()=>log.push('pixel3d');${src};
      let t=1;for(let i=0;i<sec*1000/ms;i++){vxSpeed(t+=ms);const k=[VX_SPD.cut||0,VX_SPD.plain,VX_SPD.light,VX_SPD.low].join();if(log.at(-1)!==k&&camMode>2)log.push(k)}return{cut:VX_SPD.cut||0,plain:VX_SPD.plain,light:VX_SPD.light,low:VX_SPD.low,log,cam:camMode}`)(log,mem,ms,sec,vs,hi)};
  const good=run(16.7,60,true,2),mid=run(31,60,false,2),bad=run(80,60,true,2),solo=run(80,60,false,1);
  ok(!good.cut&&!good.plain&&!good.light&&!good.low,'graphics: a device that keeps up loses nothing');
  ok(mid.cut===5&&mid.plain&&!mid.light&&!mid.low,'graphics: one that is a little slow gives up the small extras and the sharpest picture, no more');
  ok(bad.low&&bad.cam===0&&bad.log.includes('above'),'graphics: one far too slow is at the lowest level within a minute, and a match then goes to the view from above');
  ok(solo.low&&solo.cam===3,'graphics: outside a match the view you chose stays');
  const S=rd('../src/arena.js'),n=rd('../src/net.js'),l=rd('../src/vslobby.js'),u=rd('../src/ui.js'),view=(o)=>new Function('o',`const mem=Object.assign({},o.mem),store={get:k=>k in mem?mem[k]:null,set:(k,v)=>{mem[k]=v}},CAM=[{n:'a'},{n:'b'},{n:'c'},{n:'d'},{n:'e'}],FX3={failed:!!o.failed},VX={on:false},fx3Button={},VXS={},G={};let gfxMatch='',camMode=o.cam,camK=1,camV=0,touchMode=false;const gfxMode=()=>gfxMatch||mem['dayrim-gfx']||'pixel3d',vxStop=()=>{},setFx3=()=>{},gfxLabel=()=>'',cineStop=()=>{},camGoal=()=>1,camViews=()=>5,tpUnlock=()=>{},vxSpeedReset=()=>{};${from(S,'const VSV=','/* the result, over')};
      const out=[];vsView(true);out.push(camMode,gfxMode());if(o.v!==undefined){camMode=o.v;vsCam()}if(o.slow)vsSlow();out.push(camMode,gfxMode());vsView(false);out.push(camMode,gfxMode());vsView(true);out.push(camMode);return{out,mem}`)(o);
  ok(view({cam:0,mem:{'dayrim-gfx':'classic','dayrim-cam':'0'}}).out.join()==='3,voxel,3,voxel,0,classic,3','Warzone starts in third person, and afterwards your own view and graphics are back');
  {const a=view({cam:2,v:1,mem:{'dayrim-gfx':'voxel','dayrim-cam':'2'}});ok(a.out.join()==='3,voxel,1,voxel,2,voxel,1'&&a.mem['dayrim-cam']==='2'&&a.mem['dayrim-camvs']==='1','any other view can be chosen there, and the next match begins in it')}
  ok(view({cam:0,slow:1,mem:{'dayrim-gfx':'pixel3d'}}).out.join()==='3,voxel,0,pixel3d,0,pixel3d,0'&&view({cam:1,failed:1,mem:{'dayrim-gfx':'classic'}}).out.join()==='1,classic,1,classic,1,classic,1','without 3D, or when it is too slow, it stays with the views from above');
  ok(/vsView\(!!m\.vs\)/.test(n)&&/vsView\(false\)/.test(n)&&/vsView\(false\)/.test(l)&&/if\(VSV\.on\)vsCam\(\)/.test(u),'and both ways out of a match give them back')}

/* Potions, pills and drinks (Z-258) */
{const P=await import('../three/potions.js'),fs=await import('node:fs'),rd=f=>fs.readFileSync(new URL(f,import.meta.url),'utf8'),h=rd('../src/povhud.js'),g=rd('../src/game.js'),bad=[];
  for(const k of P.POT_KINDS){const q=P.potGeo(k,16),p=q.attributes.position,i=q.index.array,n=q.attributes.normal;let lo=1e9,vol=0,fin=true;for(let v=0;v<p.count;v++){lo=Math.min(lo,p.getZ(v));if(![p.getX(v),p.getY(v),p.getZ(v)].every(Number.isFinite))fin=false}
    for(let t=0;t<i.length;t+=3){const [a,b,c]=[i[t],i[t+1],i[t+2]].map(v=>[p.getX(v),p.getY(v),p.getZ(v)]);vol+=(a[0]*(b[1]*c[2]-b[2]*c[1])+a[1]*(b[2]*c[0]-b[0]*c[2])+a[2]*(b[0]*c[1]-b[1]*c[0]))/6}
    if(!fin||lo<-.35||lo>2/* a pill lies on its round side */||!(vol<0)/* wound for this mirrored world */||!n)bad.push(k+' '+lo.toFixed(2)+' '+vol.toFixed(1))}
  ok(P.POT_KINDS.length>=8&&!bad.length,'potions: every shape is whole and stands on the ground'+(bad.length?' ('+bad.join(', ')+')':''));
  const ids=[...g.slice(g.indexOf('const SHOP=')).split('\n')[0].matchAll(/id:'(\w+)'/g)].map(m=>m[1]),of=h.match(/POT_OF=\{([^}]*)\}/)[1];ok(ids.length===4&&ids.every(k=>new RegExp('\\b'+k+':').test(of)),'potions: everything the shop sells has its own picture');
  ok(['flask','tonic','fast','magic'].every(k=>P.potTall(k)<24),'potions: none is too tall for a shelf or the ground ('+['flask','tonic','fast','magic'].map(k=>k+' '+P.potTall(k).toFixed(1)).join(', ')+')')}

/* The owner's 3D pieces (Z-257): the shipped files against the rules (src/pieces.js) */
{const fs=await import('node:fs'),Q=await import('../three/pieces.js'),{createRequire}=await import('node:module'),T=createRequire(import.meta.url)('./sim').test,h=fs.readFileSync(new URL('../dayrim.html',import.meta.url),'utf8'),ART=JSON.parse(h.match(/const PIECE_ART=(\{[^}]*\})/)[1]),buf=f=>{const b=fs.readFileSync(new URL('../'+f,import.meta.url));return b.buffer.slice(b.byteOffset,b.byteOffset+b.length)};
  const used=[...new Set([1,2,3,4,5,6,7,8,9,10].flatMap(n=>[...T.pcRoom(n),...T.pcLand(n),...T.pcBugs(n)]).concat(T.PC_CAMP).map(o=>o[0]))],models={},no=[];for(const id of Object.keys(ART))try{models[id]=await Q.readPiece(buf(ART[id]))}catch(e){no.push(id+': '+e.message)}
  {const miss=[...T.FIRE_LOOK,{lamp:'OldTown',fl:'inferno'}].filter(q=>!models[q.lamp+'_'+q.fl]||!models[q.lamp+'_'+q.fl].clips.idle||!models[q.lamp+'_'+q.fl].parts.flame);ok(!miss.length,'pieces: every stage\'s lamp post has a copy with its own flame'+miss.map(q=>' '+q.lamp+' '+q.fl).join())}
  ok(!no.length&&used.every(id=>models[id]),'pieces: all '+used.length+' kinds the game places are shipped and can be read'+(no.length?' ('+no.slice(0,3).join(', ')+')':''));
  {const bad=[];for(const id in T.PC){const m=models[id];if(!m)continue;for(const c of [].concat(T.PC[id].on||[],T.PC[id].off||[]).flat())if(typeof c==='string'&&/^[A-Z]/.test(c)&&!m.clips[c])bad.push(id+' '+c)}for(const id in T.PC_LOOP)if(models[id])for(const c of [].concat(T.PC_LOOP[id]))if(!models[id].clips[c])bad.push(id+' '+c);
    ok(!bad.length,'pieces: every movement the rules ask for is in its file'+(bad.length?' ('+bad.slice(0,6).join(', ')+')':''))}
  {const bad=[];for(const id of used){const s=T.PC_SIZE[id],p=models[id]&&models[id].parts.solid;if(!s||!p)continue;const a=Q.stillGeo(models[id]).attributes.position;let x=0,y=0,z=0;for(let i=0;i<a.count;i++){x=Math.max(x,Math.abs(a.getX(i)-(s[3]||0)));y=Math.max(y,Math.abs(a.getY(i)-(s[4]||0)));z=Math.max(z,a.getZ(i))}if(Math.abs(z-s[2])>2.5)bad.push(id+' '+z.toFixed(1)+' for '+s[2])}
    ok(!bad.length,'pieces: the rules know how high each one is'+(bad.length?' ('+bad.slice(0,6).join(', ')+')':''))}
  /* what is heavy stands in the way as wide as it looks (Z-271): the model between a shin and a chest, against its shape in the rules */
  {const bad=[],R=n=>n.toFixed(0);for(const id in T.PC_HARD){const m=models[id];if(!m){bad.push(id+' has no model');continue}const a=Q.stillGeo(m).attributes.position,q=T.PC_HARD[id],tree=/Tree|Maple|Blossom|Pine|Redwood|Oak$|Palm|Spruce|Birch|Willow/.test(id);let far=0,n=0,hit=0;
      for(let i=0;i<a.count;i++){const x=a.getX(i),y=a.getY(i),z=a.getZ(i);if(z<2||z>(tree?16:38))continue;let d=1e9;for(let k=0;k<q.length;k+=5)d=Math.min(d,Math.hypot(Math.max(0,Math.abs(x-q[k])-q[k+2]),Math.max(0,Math.abs(y-q[k+1])-q[k+3]))-q[k+4]);n++;far=Math.max(far,d);if(Math.abs(d)<12)hit++}
      const w=q.length===5?Math.max(q[2],q[3])+q[4]:0,s=T.PC_SIZE[id],most=Math.max(s[0],s[1])+Math.max(Math.abs(s[3]||0),Math.abs(s[4]||0))+4;if(!n||hit<n*.2||!tree&&far>26||w>most)bad.push(id+' (out by '+R(far)+', '+R(hit/n*100)+'% at its edge)')}
    ok(!bad.length,'pieces: '+Object.keys(T.PC_HARD).length+' heavy ones stand in the way as wide as they look'+(bad.length?' (not: '+bad.join(', ')+')':''))}
  {const m=models.TallBookshelf,g=Q.stillGeo(m),l=Q.lighter(g,.6),a=g.index.count,b=l.index.count,p=l.attributes.position.array;ok(b<a*.75&&b>300&&p.every(Number.isFinite)&&['position','normal','color','glow'].every(k=>l.attributes[k]),'pieces: far away a lighter copy is drawn ('+a/3+' to '+b/3+' triangles)')}}

/* The animals' new bodies and their editor (Z-251, docs/ANIMALS_PLAN.md). Bodies are the same in the game and in tools/animal-editor.html */
{const A=await import('../three/animals.js'),{GROUND}=await import('../three/weather.js'),{LITE}=await import('../three/joined.js'),fs=await import('node:fs'),rd=f=>fs.readFileSync(new URL(f,import.meta.url),'utf8'),{LOOKS,SIZE,PARTS,ST,animalModel,poseAnimal,coloursOf,cleanLooks,lookFrom,setLooks,looksOf,lookOf,beastKey}=A,kinds=Object.keys(LOOKS),V=new Vector3(),mesh=M=>{const l=[];M.root.traverse(o=>{if(o.isMesh)l.push(o)});return l};
  {const bad=[];for(const k of kinds)for(let v=0;v<3;v++){const a=animalModel(k,v),b=animalModel(k,v),x=mesh(a),y=mesh(b);if(x.length!==1||y.length!==1)bad.push(k+v+': '+x.length+' draws');else if(x[0].geometry!==y[0].geometry||x[0].skeleton===y[0].skeleton||x[0].material===y[0].material)bad.push(k+v+': shares the wrong things');a.dispose();b.dispose()}
    ok(!bad.length,'animals: each is one draw, however many joints it has, and two of a look share their shape but not their pose'+(bad.length?' ('+bad.join('; ')+')':''))}
  // a walk or a run at the speed the rules give, with the feet followed on the ground
  const F=new Function('return '+rd('../src/game.js').match(/const FAUNA=(\{[\s\S]*?\}\}\});/)[1])().kinds,feet=(k,st,size,w=0)=>{const M=animalModel(k,Object.assign({},LOOKS[k][w],size?{size}:{})),S=SIZE[k]*M.big,v=st===ST.run?F[k].run:F[k].w,L=M.rig.legs,slip=[],bend=[9,-9];let x=0,low=9,last=null;
    for(let i=0;i<240;i++){x+=v/60;poseAnimal(M,{x,y:0,z:0,face:0,st,seed:0,uid:1},1+i/60);M.root.updateMatrixWorld(true);if(i<90)continue;const f=L.map(q=>{const b=q.j[q.j.length-1];b.localToWorld(V.set(0,0,-q.rest[1]));const a=[V.x,V.z];b.localToWorld(V.set(1,0,-q.rest[1]));return[...a,V.z]});
      for(const q of f)low=Math.min(low,q[1]/S,q[2]/S);if(last)f.forEach((q,j)=>{if(q[1]<.12*S&&last[j][1]<.12*S)slip.push(Math.abs(q[0]-last[j][0])/(v/60))});last=f;for(const q of L){bend[0]=Math.min(bend[0],q.j[1].rotation.y);bend[1]=Math.max(bend[1],q.j[1].rotation.y)}}
    M.dispose();slip.sort((a,b)=>a-b);return{low,slip:slip[slip.length>>1],n:slip.length,bend:bend[1]-bend[0]}};
  const four=['cow','cat','dog','fox','goat','rabbit'];
  {const r=[];for(const k of four)for(const st of [ST.walk,ST.run])r.push([k,st,feet(k,st)]);
    ok(r.every(([,,q])=>q.bend>.8&&q.n>40),'the six four-legged animals: their knees and hocks bend as they walk and run ('+r.map(q=>q[2].bend.toFixed(1)).join(', ')+')');
    ok(r.every(([,,q])=>q.slip<.1),'the six four-legged animals: a foot on the ground stays where it is while the body passes over it (it slips '+Math.round(Math.max(...r.map(q=>q[2].slip))*100)+'% of the way at most)');
    const z=[];for(const k of four)for(const size of [{legs:.5},{legs:2},{body:.5},{body:2},{neck:2,head:2}])for(const st of [ST.walk,ST.run])z.push(feet(k,st,size).low);ok(Math.min(...r.map(q=>q[2].low))>-.5&&Math.min(...z)>-1,'the six four-legged animals: no foot goes into the ground, whatever sizes the editor gives ('+Math.min(...z).toFixed(2)+')')}
  // the lowest corner of a whole body over three seconds, in the animal's own lengths
  const low=(k,v,st,o={},size)=>{const M=animalModel(k,Object.assign({},LOOKS[k][v],size?{size}:{})),g=mesh(M)[0],p=g.geometry.attributes.position,sp=st===ST.run?F[k].run:st===ST.walk?F[k].w:0,S=SIZE[k]*M.big;let x=0,z=1e9;for(let i=0;i<180;i++){x+=sp/60;poseAnimal(M,{x,y:0,z:0,face:0,st,seed:2,uid:1,...o},1+i/60);if(i<70||i%11)continue;M.root.updateMatrixWorld(true);g.skeleton.update();for(let j=0;j<p.count;j+=2){g.getVertexPosition(j,V);z=Math.min(z,V.applyMatrix4(g.matrixWorld).z)}}M.dispose();return z/S};
  {const bad=[];for(const k of [...four,'bird'])for(let v=0;v<3;v++)for(const [n,st,o] of [['stands',0,{do:'none'}],['eats',1],['walks',2],...(k==='bird'?[]:[['runs',3]]),...(['cat','dog','fox'].includes(k)?[['sits',0,{do:'sit'}]]:[]),...(['cat','dog'].includes(k)?[['stretches',0,{do:'stretch'}]]:[]),...(k==='rabbit'?[['looks out',0,{do:'up'}]]:[])]){const z=low(k,v,st,o);if(z<-.62)bad.push(k+v+' '+n+' '+z.toFixed(2))}
    for(const k of [...four,'bird'])for(const size of [{head:2,neck:1.5},{body:2,legs:.6}]){const z=low(k,0,1,{},size);if(z<-2.2)bad.push(k+' eats with '+JSON.stringify(size)+' '+z.toFixed(2))}
    for(const k of ['cat','dog','fox'])for(let v=0;v<3;v++)for(const size of [{},{legs:.5},{legs:1.5},{legs:2},{body:.5},{body:2},{legs:.5,body:2}])for(const what of k==='fox'?['sit']:['sit','stretch']){const M=animalModel(k,Object.assign({},LOOKS[k][v],{size})),S=SIZE[k]*M.big;for(let i=0;i<150;i++)poseAnimal(M,{x:0,y:0,z:0,face:0,st:0,seed:2,uid:1,do:what},1+i/60);M.root.updateMatrixWorld(true);
      const at=G=>G.j.map(b=>b.getWorldPosition(new Vector3()).divideScalar(S)),off=M.rig.legs.map(G=>at(G).pop().z-G.rest[1]),G=M.rig.legs[0],p=at(G),far=p[0].distanceTo(p[2])/(G.A+G.B);if(Math.max(...off.map(Math.abs))>.6||what==='sit'&&!(size.legs===2)&&(far<.93||far>1.15))bad.push(k+v+' '+what+'s with '+JSON.stringify(size)+': feet '+off.map(q=>q.toFixed(1))+' off the ground, front leg '+far.toFixed(2)+' of its length');M.dispose()}
    ok(!bad.length,'animals: nothing of them goes into the ground, whether they stand, eat, walk, run, sit or stretch; a big head bends down less. Sitting and stretching, all four feet stay on the ground at every size, and front legs stand straight'+(bad.length?' ('+bad.slice(0,8).join('; ')+')':''))}
  {// standing still for a moment, cats, dogs and foxes sit down, some stretch first, and rabbits look out. Only the drawing knows: the rules say they stand
    const stand=(k,seed,o={})=>{const M=animalModel(k,0),r=[];for(let i=0;i<=360;i++){poseAnimal(M,{x:0,y:0,z:0,face:0,st:i<30?ST.walk:ST.idle,seed,uid:1,...o},1+i/60);if(i%30===0){M.root.updateMatrixWorld(true);r.push([M.u.sit||0,M.u.str||0,M.j.hips.getWorldPosition(V).z/SIZE[k],M.j.chest.getWorldPosition(new Vector3()).z/SIZE[k],M.u.up||0])}}for(let i=0;i<60;i++)poseAnimal(M,{x:i,y:0,z:0,face:0,st:ST.walk,seed,uid:1,...o},7.1+i/60);r.up=Math.max(M.u.sit,M.u.str,M.u.up);M.dispose();return r},c=[...Array(12)].map((_,i)=>stand('cat',i)),e=c.map(r=>r[r.length-1]);
    ok(e.every(q=>q[0]>.95&&q[3]>q[2]+3)&&c.some(r=>r.some(q=>q[1]>.8))&&c.some(r=>r.every(q=>q[1]<.05))&&c.every(r=>r.up<.05),'cat: left alone it sits down, some stretch first, and it gets up to walk on');
    const st=stand('cat',0,{still:true}),w=['cow','goat'].map(k=>stand(k,0));ok([st,...w].every(r=>r.every(q=>!(q[0]>0)&&!(q[1]>0)&&!(q[4]>0))),'cat: with less motion asked for it just stands, and cows and goats never sit');
    const many=k=>[...Array(10)].map((_,i)=>stand(k,i)),d=many('dog'),f=many('fox'),r=many('rabbit'),sat=l=>l.filter(r=>r.some(q=>q[0]>.95&&q[3]>q[2]+3)).length,up=r.filter(r=>r.some(q=>q[4]>.9&&q[3]>q[2]+2)).length;
    ok(sat(d)>1&&sat(d)<10&&d.some(r=>r.some(q=>q[1]>.8))&&sat(f)>1&&sat(f)<10&&up>2&&[...d,...f,...r].every(r=>r.up<.05),'some dogs and foxes sit down, dogs stretch, and rabbits look out from their hind legs ('+[sat(d),sat(f),up].join(', ')+' of 10), and all go on when they walk')}
  {// birds: a robin hops with both feet together, a crow walks; folded wings on the ground, open ones in the air
    const step=(v)=>{const M=animalModel('bird',v),L=M.rig.legs;let x=0,both=0,one=0;for(let i=0;i<240;i++){x+=F.bird.w/60;poseAnimal(M,{x,y:0,z:0,face:0,st:ST.walk,seed:0,uid:1},1+i/60);M.root.updateMatrixWorld(true);if(i<60)continue;const u=L.map(q=>q.j[2].getWorldPosition(V).z/SIZE.bird/M.big>q.rest[1]+.15);if(u[0]&&u[1])both++;else if(u[0]||u[1])one++}M.dispose();return[both,one]},h=step(0),w=step(2),s=[0,2].map(v=>feet('bird',ST.walk,undefined,v));
    ok(h[0]>50&&!h[1]&&!w[0]&&w[1]>50&&s.every(q=>q.slip<.12&&q.low>-.2),'birds: a robin hops, both feet together, and a crow walks, one after the other; a foot on the ground stays there (it slips '+Math.round(Math.max(...s.map(q=>q.slip))*100)+'%)');
    const M=animalModel('bird',0),run=(st,n,z)=>{let up=-9,dn=9,peck=9;for(let i=0;i<n;i++){poseAnimal(M,{x:0,y:0,z:z||0,face:0,st,seed:1,uid:1},(M.lastT||1)+1/60);M.root.updateMatrixWorld(true);up=Math.max(up,M.j.wl.rotation.x);dn=Math.min(dn,M.j.wl.rotation.x);peck=Math.min(peck,M.j.jaw.getWorldPosition(V).z)}return{up,dn,peck,open:M.j.wl.scale.y,fold:M.j.cl.scale.y,foot:M.rig.legs[0].j[2].getWorldPosition(V).z-M.root.position.z}},g=run(0,90),a=run(4,150,60),b=run(1,240);M.dispose();
    ok(g.open<.05&&g.fold>.95&&a.open>.95&&a.fold<.05&&a.up>.5&&a.dn<-.3&&a.foot>g.foot+1.5&&b.fold>.95&&b.peck<3.2&&g.peck>6,'birds: wings folded on the ground and open in the air, where they beat up and down and the feet are drawn up; they bend down to peck')}
  {// butterflies and fish
    const B=animalModel('butterfly',0),r={};for(const [n,st] of [['fly',4],['rest',1]]){let a=9,b=-9,lag=0;for(let i=0;i<200;i++){poseAnimal(B,{x:0,y:0,z:20,face:0,st,seed:1,uid:n},1+i/60);if(i<60)continue;a=Math.min(a,B.j.wl.rotation.x);b=Math.max(b,B.j.wl.rotation.x);lag=Math.max(lag,Math.abs(B.j.wl.rotation.x-B.j.hl.rotation.x))}r[n]=[a,b,lag]}B.dispose();
    ok(r.fly[0]<-.5&&r.fly[1]>1.1&&r.fly[2]>.3&&r.rest[0]>.6&&r.rest[1]<1.6&&r.rest[2]<.2,'butterflies: quick beats with the hind wings a little behind, and rests with the wings held up');
    const bad=[],was=[GROUND.wet,GROUND.water];GROUND.wet=()=>true;GROUND.water=0;for(let v=0;v<3;v++){const M=animalModel('fish',v),S=SIZE.fish,go=(st,n,z=()=>0)=>{const q={bend:[0,0,0,0],top:-99,nose:[9,-9]};for(let i=0;i<n;i++){poseAnimal(M,{x:i,y:0,z:z(i/n),face:0,st,seed:1,uid:st},1+i/60);if(i<n*.3&&st!==4)continue;['trunk','mid','tail','tip'].forEach((k,j)=>q.bend[j]=Math.max(q.bend[j],Math.abs(M.j[k].rotation.z)));q.top=Math.max(q.top,M.root.position.z);q.nose=[Math.min(q.nose[0],M.inner.rotation.y),Math.max(q.nose[1],M.inner.rotation.y)]}return q},w=go(2,120),f=go(3,120),l=go(4,54,u=>Math.sin(u*Math.PI)*22);
      if(!(w.bend[0]<w.bend[1]&&w.bend[1]<w.bend[2]))bad.push(v+': the swing does not grow towards the tail');if(!(f.bend[2]>w.bend[2]*1.3))bad.push(v+': no harder when it flees');if(!(w.top<-2*S&&l.top>10))bad.push(v+': at the wrong height');if(!(l.nose[0]<-.5&&l.nose[1]>.5))bad.push(v+': leaps flat');M.dispose()}[GROUND.wet,GROUND.water]=was;
    ok(!bad.length,'fish: the swing grows from the shoulders to the tail, harder when they flee; they stay under the surface and leap nose up, then nose down'+(bad.length?' ('+bad.join('; ')+')':''))}
  {const bad=[],p=o=>{const M=animalModel(o[0],o[1]),g=mesh(M)[0].geometry,a=[Array.from(g.attributes.position.array),Array.from(g.attributes.color.array)];M.dispose();return a},dif=(a,b)=>a.length!==b.length||a.some((v,i)=>Math.abs(v-b[i])>1e-3);let n=0;
    for(const k of kinds)for(let v=0;v<3;v++){const o=LOOKS[k][v],was=p([k,Object.assign({},o)]);if(!o.name)bad.push(k+v+' has no name');for(const [c,t] of coloursOf(k,v)){n++;if(!dif(p([k,lookFrom(k,{from:v,[c]:'#12fe34'})])[1],was[1]))bad.push(k+v+' '+t)}for(const [c,t] of PARTS[k]){n++;if(!dif(p([k,lookFrom(k,{from:v,size:{[c]:1.5}})])[0],was[0]))bad.push(k+v+' '+t)}}
    ok(!bad.length&&n>200,'animal editor: every colour and every size it offers changes the animal ('+n+' controls tried)'+(bad.length?' ('+bad.slice(0,6).join('; ')+')':''))}
  {const w=cleanLooks({lion:[{}],cow:[{c:'#ABCDEF',e:'#ffffff',size:{legs:9,neck:-3,wings:1.5,head:'2',all:1}},{name:' <b>Bess</b>\n'},{},{from:2,c:'red'},{from:7,h:'#010203'},5,...Array(9).fill({})],cat:[{}],dog:'x',constructor:[{c:'#ffffff'}]}),q=w.cow;
    ok(Object.keys(w).join()==='cow'&&q.length===8&&q[0].c==='#abcdef'&&!q[0].e&&JSON.stringify(q[0].size)==='{"legs":2,"neck":0.5}'&&q[1].name==='bBess/b'&&q[3].from===2&&!q[3].c&&q[4].from===0&&q[4].h==='#010203'&&cleanLooks(null)===null&&cleanLooks({cat:[{},{},{}]})===null&&cleanLooks('x')===null,'saved animal looks: what does not belong in the file is left out, sizes stay within a half and double, at most 8 looks a kind')}
  {const k0=beastKey({beast:'cow',v:1,seed:5}),many=n=>{const c=Array(n).fill(0);for(let v=0;v<3;v++)for(let s=0;s<100;s++)c[lookOf('cow',v,s)]++;return c},m3=many(3);setLooks({cow:[{c:'#0000ff'},{},{},{from:1,name:'Night',c:'#101020'},{from:2,size:{all:1.5}}]});const n=looksOf('cow').length,c5=many(5),M=animalModel('cow',0),blue=Array.from(mesh(M)[0].geometry.attributes.color.array),B=animalModel('cow',4),big=B.big;M.dispose();B.dispose();setLooks({});const back=looksOf('cow')===LOOKS.cow;
    ok(k0==='beast:cow1'&&m3.join()==='100,100,100'&&n===5&&Math.min(...c5)>=50&&Math.max(...c5)<=70&&blue.some((v,i)=>i%3===2&&v>.9&&blue[i-1]<.05)&&big===1.5&&back,'saved animal looks: the game wears them, added ones turn up about as often as the built-in ones ('+c5.join(', ')+' of 300), and without a file the built-in ones are back')}
  {const t=k=>[0,1,2].map(v=>{const M=animalModel(k,v),n=M.tris;M.dispose();return n}),a=kinds.map(t),ka=beastKey({beast:'cat',v:0,seed:1});LITE.on=true;const b=kinds.map(t),kb=beastKey({beast:'cat',v:0,seed:1});LITE.on=false;const was=kinds.every(k=>{const M=animalModel(k,0),old=animalModel(k,0,{old:1}),r=!!M.rig&&!old.rig&&old.tris<600;M.dispose();old.dispose();return r});
    ok(kinds.every((k,i)=>b[i].every((n,v)=>n<a[i][v]*(k==='butterfly'?.85:.72)))&&kb===ka+'~lite'&&Math.max(...a.flat())<12000&&Math.max(...a[kinds.indexOf('bird')],...a[kinds.indexOf('fish')],...a[kinds.indexOf('butterfly')])<4500&&was,'all nine animals have the new bodies; phones draw lighter ones ('+kinds.map((k,i)=>k+' '+Math.max(...a[i])+', then '+Math.max(...b[i])).join('; ')+' triangles), and the old boxes are still there to compare')}
  {const h=rd('../tools/animal-editor.html'),e=rd('../src/effects3d.js'),bad=[];for(const [,l,f] of h.matchAll(/^import \{([^}]+)\} from '\.\.\/([^']+)'/gm)){const m=await import('../'+f);for(const q of l.split(','))if(m[q.trim()]===undefined)bad.push(f+' '+q)}const i=e.indexOf('const VXART=new Map()'),j=e.indexOf('function vxFormArt',i);
    ok(!bad.length&&i>0&&j>i&&e.slice(i,j).includes('function vxHeadArt(')&&Object.keys(F).join()===kinds.sort((a,b)=>Object.keys(F).indexOf(a)-Object.keys(F).indexOf(b)).join()&&/mod\.setBeastLooks\(BEAST_LOOKS\);FX3\.layer=mod\.createWorld/.test(e)&&/const BEAST_LOOKS=\{/.test(rd('../dayrim.html')),'animal editor: all it takes from the game is there, and the page hands the saved looks to the 3D view before anything is drawn'+(bad.length?' ('+bad.join(', ')+')':''))}}

/* The weapons drawn anew (Z-265), the block ones (three/arms.js) and the flat ones (drawWeaponSprite in rig.js) */
{const {VX_POSE_TEST:P}=await import('../three/voxel.js'),{HEROES}=await import('../three/heroes.js'),{VILLAINS}=await import('../three/villains.js'),{ARMS}=await import('../three/arms.js'),fs=await import('node:fs'),rd=f=>fs.readFileSync(new URL(f,import.meta.url),'utf8'),look=rd('../three/heroes.js')+rd('../three/villains.js');
  const NONE=['Ranger','Patriot','Phantom','Pyromancer','Wolf Form'],bad=[],glow=[],far=[];let n=0;
  const parts=G=>{const l=[];G.traverse(o=>{if(o.isMesh&&!o.isInstancedMesh&&o.geometry.attributes.lit)l.push(o)});return l};
  for(const set of [HEROES,VILLAINS])for(const name of Object.keys(set)){const M=P.rigModel({w:'own'},name,{});if(!M.grips||!M.grips.length||NONE.includes(name)){M.dispose();continue}let tri=0,lit=0;
    for(const q of M.grips)for(const o of parts(q.G)){const g=o.geometry,L=g.attributes.lit,p=g.attributes.position;tri+=g.index.count/3;for(let i=0;i<L.count;i++)if(L.getY(i)>.9)lit++;for(let i=0;i<p.count;i++)if(!(Math.hypot(p.getX(i),p.getY(i),p.getZ(i))<50))far.push(name)}
    n++;if(tri<240||tri>4000)bad.push(name+' '+tri);if(lit)glow.push(name);M.dispose()}
  ok(n>=30&&!bad.length&&!far.length&&Object.keys(ARMS).every(k=>look.includes('ARMS.'+k+'(')||look.includes("ARMS['"+k+"'](")),'the weapons are turned and forged, not stacked from boxes: '+n+' characters, every model in use'+(bad.length?' ('+bad.join(', ')+')':''));
  ok(['Guardian','Cyborg','Demon Knight','Shadow Monarch','Soul Stealer','Voidwalker','Mad Scientist'].every(k=>glow.includes(k)),'what burns or shines on a weapon glows');
  const M=P.rigModel({w:'own'},'Guardian',{}),at=o=>P.poseHero(M,{name:'Guardian',spec:{},art:{},weapon:'own',size:1,x:0,y:0,face:0,hit:0,dash:-1,getup:1,rise:1,uid:1,anim:'idle',jump:-1,still:1,...o},1),sh=M.grips.find(q=>q.a===M.armL).G;at({});const a=[sh.scale.x,...sh.position.toArray()];at({fp:1});const b=sh.scale.x;at({});
  ok(a[0]===1&&b<.7&&a.join()===[sh.scale.x,...sh.position.toArray()].join(),'the Guardian holds the shield small and low in first person, and as it was in the other views');M.dispose();
  const rig=rd('../src/rig.js'),R=new Function('TAU','clamp',rig+';return{drawWeaponSprite,UPRIGHT_W,WEAPON_UP}')(Math.PI*2,(v,a,b)=>Math.max(a,Math.min(b,v))),fn=rig.slice(rig.indexOf('function drawWeaponSprite('),rig.indexOf('/* Face and head design per character')),ids=[...new Set([...fn.matchAll(/case'(\w+)':/g)].map(m=>m[1]))],off=[];
  for(const id of ids)for(const wc of [undefined,'#a050d8'])for(const [a,atk] of [[-.8,false],[Math.PI/2,false],[.3,true],[2.6,true]]){const seen=new Set();let ok1=1;const g={set fillStyle(c){if(!/^(#[0-9a-f]{6}|rgba?\([\d., ]+\))$/i.test(c))ok1=0},fillRect(x,y,w,h){if(!(x>=-40&&y>=-40&&x+w<=41&&y+h<=41&&w>0&&h>0&&x===Math.round(x)&&y===Math.round(y)))ok1=0;for(let j=0;j<h;j++)for(let i=0;i<w;i++)seen.add((x+i)+','+(y+j))}};R.drawWeaponSprite(g,id,0,0,a,wc,'#f0c8a0',atk);if(!ok1||seen.size<30)off.push(id+' '+seen.size)}
  ok(ids.length>=47&&!off.length,'the flat weapons: all '+ids.length+' are drawn on whole pixels, in real colours, within 40 of the hand'+(off.length?' ('+[...new Set(off)].slice(0,8).join(', ')+')':''));}

/* The flashlight, the bell, a finger as the cursor and the round picture (Z-272 to Z-275) */
{const fs=await import('node:fs'),rd=f=>fs.readFileSync(new URL(f,import.meta.url),'utf8'),ui=rd('../src/ui.js'),post=rd('../three/post.js'),ren=rd('../src/render.js'),rx=rd('../src/relax.js'),fx=rd('../src/effects3d.js'),hud=rd('../src/povhud.js');
  const K=new Function('return{'+ren.match(/const TORCH=\{([^}]+)\}/)[1]+'}')(),b=post.match(/vec2 beam\(vec2 uv\)\{([^}]+)\}/)[1],f=v=>String(v).replace(/^0/,'').replace(/^(\d+)$/,'$1.');
  ok(b.includes('smoothstep('+f(K.cos[0])+','+f(K.cos[1])+',ca)')&&b.includes('smoothstep('+f(K.far[0])+','+f(K.far[1])+',L)')&&b.includes(f(K.pool)+'*(1.-smoothstep('+f(K.near[0])+','+f(K.near[1])+',L))'),'the flashlight: the same beam in the flat pictures as in the 3D ones');
  const tog=ui.slice(ui.indexOf('function toggleTorch('),ui.indexOf('\n',ui.indexOf('function toggleTorch(')+20));ok(tog.length>40&&!/vxOn|FX3/.test(tog)&&/torchNight\(cam/.test(ren)&&/lamp:pxLamp\(\)/.test(fx.replace(/\s/g,''))&&/lampN/.test(post),'the flashlight can be used in every kind of graphics');
  {const nums=s=>(s.match(/smoothstep\([^)]*?\d+\.?\d*,\s*\.?\d+\.?\d*,(?:ca|L)\)/g)||[]).join(),own=post.slice(post.indexOf('vec2 beam(vec2 uv)')).split('\n')[0],oth=post.slice(post.indexOf('float others(vec2 uv)')).split('\n')[1];ok(nums(own).length>40&&nums(own)===nums(oth)&&(fx.match(/oth:\s*lampOthers\(\)/g)||[]).length===2&&/for\(const L of torchAll\(\)\)/.test(ren),'the others see the same beam, in every kind of graphics')}
  {const wo=rd('../three/world.js');ok(/u\.pix\.value=iso\?0:1/.test(wo)&&/pow\(col,vec3\(\.8\)\)/.test(post)&&/tint\.a\*\(1\.-off\)\*\(1\.-\.5\*pix\)/.test(post)&&/mix\(lut\(col\),col,\.5\*pix\)/.test(post)&&/f\.stage===8\?1:f\.night/.test(wo)&&/u\.pixN\.value=iso\?0:/.test(wo),'Pixel 3D is brighter and clearer, and only Pixel 3D');ok(/\(w3On\(\)&&!\(W3\.f&&W3\.f\.iso\)\?\.35:1\)/.test(rd('../src/weather.js')),'and a storm darkens it less')}
  ok(+rx.match(/RELAX_SND=\{[^}]*?bell:([\d.]+)/)[1]>=1&&/c==='KeyB'\)\{if\(!ev\.repeat\)relaxBell\(\)/.test(rx)&&/The bell is on the bike/.test(rx),'the bell: loud, on B too, and on foot it says where it is');
  // left hand and right hand (owner 2026-12-24), on a flat picture of 800 by 400
  const gm=rd('../src/game.js'),src=ui.slice(ui.indexOf('const lookAt=new Map()'),ui.indexOf("canvas.addEventListener('pointerdown'")),E={turned:0,tp:false,iso:false,v:{x:0,y:0}},G={p:{x:1000,y:1000,atkT:0,face:Math.PI/2},cam:{x:1000,y:1000},enemies:[]},mouse={},cur={on:false,a:0,G:null},hold={slash:false},pan={px:0,py:0,x:0,y:0},FX={mod:{ISO_ELEV:40*Math.PI/180,ISO_R:[Math.SQRT1_2,-Math.SQRT1_2],ISO_U:[-Math.SQRT1_2,-Math.SQRT1_2]}};
  const M=new Function('E','G','mouse','touchCur','viewPan','touchHold','W','H','zoom','canvas','clamp','vxOn','tpWant','tpLook','vxScreen','aimLift','concealed','dist','wrapA','los','moveVec','touchMode','cineOn','reduced','FX3','W3','vxScale',src+';return{lookAt,CUR,stickAt,lookDrag,lookEnd,viewStep,viewHome,curStep,curFoe}')(E,G,mouse,cur,pan,hold,800,400,1,{getBoundingClientRect:()=>({left:10,top:5})},(v,a,c)=>Math.max(a,Math.min(c,v)),()=>E.iso,()=>E.tp,dx=>{E.turned+=dx},()=>({x:0,y:0}),()=>22,()=>false,(a,c)=>Math.hypot(a.x-c.x,a.y-c.y),a=>Math.atan2(Math.sin(a),Math.cos(a)),()=>true,()=>E.v,true,()=>false,false,FX,{f:{s:1}},()=>1);
  const way=()=>Math.atan2(mouse.y-(G.p.y-22),mouse.x-G.p.x),near=(a,b)=>Math.abs(a-b)<1e-9,walk=a=>{E.v={x:Math.cos(a),y:Math.sin(a)};M.curStep();E.v={x:0,y:0};M.curStep()};
  M.curStep();ok(cur.on&&near(way(),Math.PI/2)&&M.stickAt(100,300)&&!M.stickAt(400,200)&&!M.stickAt(100,60),'touch: the stick is the lower left, and the sight starts ahead of you');
  walk(-.7);const a0=way();G.p.x+=300;G.p.y-=170;M.curStep();ok(near(a0,-.7)&&near(way(),-.7),'touch: from above the sight stands the way the stick last went, and stays there when it is let go');
  M.lookAt.set(1,[500,200]);for(const x of [540,600,660])M.lookDrag({pointerId:1,clientX:x,clientY:200});M.curStep();for(let i=0;i<90;i++)M.viewStep(1/30);ok(near(way(),-.7)&&pan.x>150&&pan.x<=800*M.CUR.pan[0]+1&&Math.abs(pan.y)<1e-9,'touch: a finger on the picture moves only the view, never the aim ('+Math.round(pan.x)+' to the right)');
  M.lookEnd(1);const was=pan.x;for(let i=0;i<90;i++)M.viewStep(1/30);M.lookAt.set(1,[500,200]);M.lookDrag({pointerId:1,clientX:500-was/M.CUR.drag+8,clientY:200});M.lookEnd(1);for(let i=0;i<90;i++)M.viewStep(1/30);ok(was>150&&pan.x===0&&pan.px===0,'touch: the view stays when the finger lifts, and let go near the middle it is on you again');
  M.lookAt.set(1,[500,200]);M.lookDrag({pointerId:1,clientX:5000,clientY:-5000});for(let i=0;i<200;i++)M.viewStep(1/30);const far=[pan.px,pan.py];E.iso=true;for(let i=0;i<200;i++)M.viewStep(1/30);const vr=pan.x*Math.SQRT1_2-pan.y*Math.SQRT1_2,vu=-(pan.x+pan.y)*Math.SQRT1_2*Math.sin(40*Math.PI/180);ok(far[0]<=800*.3&&far[1]>=-400*.3&&Math.abs(vr-far[0])<.5&&Math.abs(vu+far[1])<.5,'touch: it never leaves you behind, and in Voxel it goes the same way over the turned ground');E.iso=false;M.lookEnd(1);M.viewHome();
  G.enemies=[{x:G.p.x-90,y:G.p.y,r:14}];hold.slash=true;M.curStep();const back=way();G.enemies.push({x:G.p.x+100*Math.cos(-.5),y:G.p.y+100*Math.sin(-.5),r:14});M.curStep();ok(near(back,-.7)&&Math.abs(way()+.5)<.02,'touch: an attack finds an enemy near that way, never one behind you');hold.slash=false;
  M.lookAt.set(2,[700,300,'slash']);M.lookDrag({pointerId:2,clientX:640,clientY:300});M.curStep();ok(near(way(),-.7)&&pan.px===0,'touch: from above a slip on Attack moves nothing');
  E.tp=true;M.lookDrag({pointerId:2,clientX:660,clientY:300});ok(Math.abs(E.turned-42)<1e-6,'touch: in third and first person a finger turns the view, on Attack too');
  ok(/const viewPan=\{px:0,py:0,x:0,y:0\}/.test(gm)&&/gx=p\.x\+viewPan\.x/.test(gm)&&(fx.match(/viewPan\.[xy]/g)||[]).length===2&&/viewHome\(\);camMode=/.test(ui),'touch: every kind of graphics takes the moved view, and a change of view puts it back on you');
  ok(/!!G&&!!G\.relax&&RXC\.k==='pov'/.test(fx)&&/!camCalm\(\)&&!touchMode/.test(rd('../src/pov.js')),'Relax mode\'s first person is turned by the mouse or a finger, and nothing turns the view by itself on foot');
  // the sight's colours
  {const L=new Function('clamp',ren.match(/function xhLight\(.*/)[0]+';return xhLight')((v,a,b)=>Math.max(a,Math.min(b,v))),lum=c=>{const q=c.split(',').map(Number);return q[0]*.299+q[1]*.587+q[2]*.114},all=[...ren.matchAll(/c:'(\d+,\d+,\d+)',n:/g)].map(m=>m[1]).concat(['#3f8cff','#ffffff']);ok(all.length>20&&all.every(c=>(c[0]==='#'||lum(L(c))>=lum(c))&&lum(L(c))>150&&Math.max(...L(c).split(',').map(Number))===255)&&lum(L('120,176,255'))>180&&/edge\?0:/.test(ren)&&/dark=xhSprite\(0,pk\.id,'10,6,4',true\)/.test(ren),'the sight is bright in every hero\'s colour, and nothing dark is drawn over what you aim at')}
  // the bike's view: W goes where you look, and the view comes back to the front (a rider as in game.js bikeStep: it turns toward the push)
  {const cut=rx.slice(rx.indexOf('const RX_FRONT='),rx.indexOf('/* the camera at an eye point')),b={rider:1,mount:0,a:0,v:120,back:false},S={turn:0,t:0},TP={yaw:0,el:.4,lt:-1e9},RXC={k:'normal',fv:0,fk:0},K=new Set(),w=a=>Math.atan2(Math.sin(a),Math.cos(a)),B=gm.match(/bike:\{top:[^}]*\}/)[0],bk=k=>+B.match(new RegExp('[{,]'+k+':([\\d.]+)'))[1];
   const F=new Function('G','RXC','TP','TP_K','tpWant','tpTurning','wrapA','performance','joy','keys',cut+';return rxFront')({relax:{bike:b}},RXC,TP,{pitch:.126},()=>!S.above,()=>S.turn,w,{now:()=>S.t},{on:false},K);let tv=0;
   const run=(sec,f)=>{for(let i=0;i<Math.round(sec*60);i++){S.t+=1000/60;f&&f(i);const x=K.has('KeyD')?1:0,z=K.has('KeyW')?1:0;if(x||z){const da=w(TP.yaw+Math.atan2(x,z)-b.a),want=Math.max(-bk('turn'),Math.min(bk('turn'),da*bk('steer')));tv+=(want-tv)*(1-Math.exp(-bk('grip')/60))}else tv+=(0-tv)*(1-Math.exp(-bk('grip')/60));b.a=w(b.a+tv/60);F(1/60)}},look=a=>{TP.yaw=w(TP.yaw+a);TP.lt=S.t};
   for(const k of ['normal','pov']){RXC.k=k;const n=k==='pov'?' (first person)':'';K.clear();K.add('KeyW');b.a=TP.yaw=tv=RXC.fv=0;b.v=120;run(4);const st=TP.yaw===0&&b.a===0;look(.9);run(4);const met=w(TP.yaw-b.a),way=b.a;ok(st&&Math.abs(met)<.03&&way>.6,'the bike: straight on the view goes straight, and W rides where you look'+n+' (it came round '+way.toFixed(2)+' of 0.90)');
    K.add('KeyD');let last=TP.yaw,v0=0,jerk=0,lag=0;const a0=b.a;let sum=0,pa=b.a;run(4,()=>{const v=w(TP.yaw-last)*60;last=TP.yaw;jerk=Math.max(jerk,Math.abs(v-v0));v0=v;lag=Math.max(lag,Math.abs(w(b.a-TP.yaw)));sum+=w(b.a-pa);pa=b.a});K.delete('KeyD');run(4);
    ok(sum>2.5&&lag<.8&&jerk<.15&&Math.abs(w(TP.yaw-b.a))<.03,'the bike: with D held it goes on turning and the view follows softly'+n+' ('+(sum/4).toFixed(1)+' radians a second, '+lag.toFixed(2)+' behind at most)');
    K.clear();run(1);const h=b.a;look(1.3);run(.7);const held=w(TP.yaw-b.a);let q=TP.yaw,most=0;run(6,()=>{most=Math.max(most,Math.abs(w(TP.yaw-q))*60);q=TP.yaw});ok(Math.abs(held-1.3)<.01&&Math.abs(w(TP.yaw-h))<.03&&Math.abs(w(b.a-h))<.1&&most<2.1,'the bike: rolling, you look to the side, and a moment later the view comes back to the front'+n)}
   S.above=true;b.v=120;K.clear();look(1);const y0=TP.yaw;run(4);ok(TP.yaw===y0&&/tpWant\(\)&&\(keys\.has\('KeyS'\)/.test(gm),'the bike: from above and in the cinematic view none of this happens');S.above=false;
   b.v=120;TP.yaw=b.a;look(1);run(1.5);b.v=0;run(4);ok(Math.abs(w(TP.yaw-b.a))<.03,'the bike: when it stops on the way back, the view still gets to the front');
   run(.1);RXC.fk=0;look(1.2);run(6);ok(Math.abs(w(TP.yaw-b.a)-1.2)<.01&&/bikeStep/.test(gm),'the bike: standing still, the view stays where you turned it')}
  const face=hud.slice(hud.indexOf('const FACEUI='),hud.indexOf('const PV_ME=')),S={mode:'play'},R=new Function('G','S','performance','canvas','touchMode','tpWant','mouse',"let menuTab='quests';const setMode=m=>{S.mode=G.mode=m};"+face+';return{FACEUI,faceTap,faceClick,tab:()=>menuTab}')(S,S,{now:()=>1000},{getBoundingClientRect:()=>({left:0,top:0})},true,()=>false,{});
  R.FACEUI.box={x:60,y:60,r:50,t:900};const out=R.faceTap({pointerType:'touch',clientX:140,clientY:60}),inn=R.faceTap({pointerType:'touch',clientX:80,clientY:70}),wait=S.mode;R.faceClick({clientX:80,clientY:70});ok(!out&&inn&&wait==='play'&&S.mode==='menu'&&R.tab()==='skills','the round picture opens the skills page, when the finger lifts');}

// Z-285: the first bodies drawn anew after their cards (people.js, boss-bodies.js), and the pictures made from them for the two flat styles
{const {VX_POSE_TEST:P}=await import('../three/voxel.js'),{PEOPLE,personModel}=await import('../three/people.js'),{bossModel,poseBoss}=await import('../three/bosses.js'),{oneBody}=await import('../three/far.js'),{LITE}=await import('../three/joined.js'),fs=await import('node:fs'),V=new Vector3();
  const rec=h=>Object.assign({kind:'rig',key:'rig:x',weapon:'sword',x:0,y:0,face:0,anim:'idle',size:1,moving:false,ph:0},h),span=M=>{M.root.updateMatrixWorld(true);let lo=1e9,hi=-1e9,ok=true;M.root.traverse(o=>{if(!o.isSkinnedMesh)return;const c=o.geometry.attributes.position.count;for(let i=0;i<c;i+=3){o.getVertexPosition(i,V);V.applyMatrix4(o.matrixWorld);if(!Number.isFinite(V.x+V.y+V.z))ok=false;lo=Math.min(lo,V.z);hi=Math.max(hi,V.z)}});return{lo,hi,ok}};
  let bad='',big=0,low=[];for(const n of Object.keys(PEOPLE)){const arm=(PEOPLE[n].own||[])[0],M=P.rigModel({w:arm},n,{});if(M.person!==n)bad=bad||n+' is not the new body';let t=5;const run=(h,k=12)=>{for(let i=0;i<k;i++){t+=.05;P.poseHero(M,rec(Object.assign({name:n,weapon:arm},h)),t)}const q=span(M);if(!q.ok)bad=bad||n+' '+JSON.stringify(h);return q};
    const st=run({});low.push(st.lo);if(st.hi<44||st.hi>64)bad=bad||n+' is '+st.hi.toFixed(0)+' high';run({anim:'walk',moving:true,ph:1});run({anim:'run',moving:true,ph:2});for(const q of [.1,.5,.95])run({anim:'attack',atk:true,q,mk:'swing'},4);run({anim:'hit',hit:.2,foe:true},4);run({seated:true});const d=run({anim:'dead',dead:true,fall:1},30);if(d.hi>st.hi*.62)bad=bad||n+' lies '+d.hi.toFixed(0)+' high';
    big=Math.max(big,M.tris);LITE.now=true;const L=personModel(n);LITE.now=false;if(!(L.tris<M.tris*.75))bad=bad||n+' has no light body';let k=0;M.root.traverse(o=>{if(o.isMesh&&!o.userData.xr)k++});if(k!==1)bad=bad||n+' is drawn in '+k+' pieces'}
  ok(!bad,'the '+Object.keys(PEOPLE).length+' bodies drawn anew hold together standing, walking, striking, hit, sitting and lying, in one piece each'+(bad?' ('+bad+')':''));
  ok(low.every(v=>Math.abs(v)<1.6)&&big<2e4,'their feet stand on the ground ('+low.map(v=>v.toFixed(1)).join(', ')+') and none has more than 20,000 faces ('+Math.round(big)+')');
  // Z-287: one planet or moon in the eerie sky at a time, at any hour
  {const {SKY_ONE}=await import('../three/sky.js'),sm=x=>{const q=Math.max(0,Math.min(1,(x-SKY_ONE[0])/(SKY_ONE[1]-SKY_ONE[0])));return q*q*(3-2*q)};let both=0,p=0,m=0;for(let n=0;n<=1.0001;n+=.01){const a=sm(1-n),b=sm(n);if(a>0&&b>0)both++;if(a>=1)p++;if(b>=1)m++}ok(!both&&p>20&&m>20,'the ringed planet and the broken moon never stand in the sky together')}
  // Z-286: a scythe cuts with the inside of its curve: the bright edge is nearer to the hand than its dark back, and thinner
  {const M=personModel('Bone Goliath'),b=M.root.getObjectByName('scythe'),m=(()=>{let k;M.root.traverse(o=>{if(o.isSkinnedMesh)k=o});return k})(),i=m.skeleton.bones.indexOf(b),A=m.geometry.attributes,E={e:[0,0,0],d:[0,0,0]};for(let v=0;v<A.position.count;v++){if(A.skinIndex.getX(v)!==i)continue;const z=A.position.getZ(v),r=A.color.getX(v),g=A.color.getY(v),bl=A.color.getZ(v),k=r>.7&&g>.95&&bl>.8?'e':r<.02&&g>.15&&g<.3?'d':0;if(k){E[k][0]++;E[k][1]+=z;E[k][2]=Math.max(E[k][2],Math.abs(A.position.getY(v)+10.2))}}
    ok(E.e[0]>20&&E.d[0]>20&&E.e[1]/E.e[0]>E.d[1]/E.d[0]+1.2&&E.e[2]<E.d[2]*.8,'the scythe is sharp on the inside of its curve and thick on its back ('+E.e[2].toFixed(2)+' against '+E.d[2].toFixed(2)+')')}
  {const M=P.rigModel({w:'sword'},'Skeleton',{}),top=g=>{let h=0;const p=g.attributes.position.array;for(let i=2;i<p.length;i+=3)h=Math.max(h,p[i]);return h},own={head:null,body:0};let t=5;for(let i=0;i<9;i++)P.poseHero(M,rec({name:'Skeleton'}),t+=.05);const a=top(oneBody(M.root,own));for(let i=0;i<30;i++)P.poseHero(M,rec({name:'Skeleton',anim:'dead',dead:true,fall:1}),t+=.05);const b=top(oneBody(M.root,own));
    ok(a>44&&b<a*.62,'a far copy of a new body takes the pose its bones hold ('+a.toFixed(0)+' high standing, '+b.toFixed(0)+' lying)')}
  {const M=bossModel('Crystal Scurrier');let t=5;const at=(h,k)=>{for(let i=0;i<k;i++)poseBoss(M,Object.assign({kind:'boss',x:0,y:0,face:0,size:1,act:'walk',actT:1,moving:false,flash:0,phase:0},h),t+=.05);return span(M)},a=at({},20),d=at({act:'die',die:.95},20);
    ok(a.ok&&d.ok&&Math.abs(a.lo)<6&&a.hi>70&&d.hi<a.hi*.85,'the new Scurrier stands on its claws ('+a.lo.toFixed(1)+' to '+a.hi.toFixed(0)+') and comes down on its belly when it dies ('+d.hi.toFixed(0)+' high)')}
  const size=f=>{const b=fs.readFileSync(new URL('../sprites/'+f,import.meta.url)),k=b.toString('latin1',12,16);return k==='VP8X'?[b.readUIntLE(24,3)+1,b.readUIntLE(27,3)+1]:k==='VP8L'?[(b.readUInt32LE(21)&16383)+1,(b.readUInt32LE(21)>>14&16383)+1]:[b.readUInt16LE(26)&16383,b.readUInt16LE(28)&16383]},rig=fs.readFileSync(new URL('../src/rig.js',import.meta.url),'utf8'),py=fs.readFileSync(new URL('../tools/build.py',import.meta.url),'utf8'),sw=+rig.match(/SHEET=\{w:(\d+)/)[1],sh=+rig.match(/SHEET=\{w:\d+,h:(\d+)/)[1];
  ok(Object.keys(PEOPLE).every(n=>{const [w,h]=size('people/'+n.toLowerCase().replace(/ /g,'-')+'.webp');return py.includes("'"+n+"'")&&w===sw*18&&h===sh*3}),'everybody drawn anew has a picture with all 54 frames for Classic 2D and Pixel 3D');
  {const [w,h]=size('bosses/crystal-scurrier.webp');ok(h===288&&w>200&&py.includes("'Crystal Scurrier'"),'and so has the Scurrier, at its full height ('+w+' by '+h+')')}}

/* Z-289: a weapon put away (holster.js): off the hand and onto the body, above the ground, and back in the hand exactly as it was */
{const P=(await import('../three/voxel.js')).VX_POSE_TEST,SPECS=new Function('document','Image',readFileSync(new URL('../src/rig.js',import.meta.url),'utf8')+';return SPECS')({createElement:()=>({getContext:()=>({})})},class{}),all=[...MEN,...WOMEN],bad=[];let back=0,out=0;
  for(const n of all){const sp=SPECS[n],M=P.rigModel(Object.assign({},sp),n,{}),w=sp.w==='fist'?'fists':sp.w,h=o=>({name:n,spec:sp,art:{},weapon:w,size:1,x:0,y:0,face:0,hit:0,dash:-1,anim:'idle',getup:1,rise:1,hol:0,holK:1,...o});let t=5;const run=(o,k=12)=>{for(let i=0;i<k;i++)P.poseHero(M,h(o),t+=1/30)};
    run({});const G=(M.grips||[]).filter(q=>q.G.visible).map(q=>q.G),was=G.map(g=>[g.parent,g.position.clone()]);if(!G.length||w==='fists')continue;for(let k=0;k<=1;k+=.1)run({hol:1,holK:k},1);run({hol:1,holK:1});
    G.forEach((g,i)=>{if(!g.visible){out++;return}back++;if(g.parent!==M.inner)bad.push(n+' still in the hand')});M.root.updateMatrixWorld(true);
    for(let k=0;k<=1;k+=.1)run({hol:0,holK:k},1);run({});G.forEach((g,i)=>{if(!g.visible||g.parent!==was[i][0]||g.position.distanceTo(was[i][1])>1e-6||g.scale.x!==1)bad.push(n+' not back in the hand')})}
  ok(!bad.length&&back>20&&out>3,'holster: '+back+' weapons of the 40 go to the back or the hip and '+out+' of light go out, and all come back to the hand'+(bad.length?' ('+bad.slice(0,6).join(', ')+')':''))}

console.log('\n'+n+' checks passed');
