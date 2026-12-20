/* Pixel 3D maths that runs without a browser: palette, colour lookup, projection, wall faces.
   Run with: node test-three.mjs */
import assert from 'node:assert';
import {DAYRIM64,buildLut,lutLookup,nearest,hexToRgb} from '../three/palette.js';
import {obliqueMatrix,project,SHEAR} from '../three/world.js';
import {WALL_LOOK,landShape,buildLand,groundField,RELIEF,lone,LONE} from '../three/land.js';
import {STAGE_THEMES,THEME_KEYS,themeFor} from '../three/stages.js';
import {TREE_KINDS,EXTRA_KINDS,scatterExtras,createScatter,waterBorders,kitGeometry,setKitDetail} from '../three/vegetation.js';
import {WEATHER} from '../three/vfx.js';
import {CAM_ZONES,CAM_FLY,CAM_SOFT,camZone,camSpring,camShake,camCap,camForeground} from '../three/camera.js';
import {isoMatrix,isoProject,isoUnproject,isoScale,isoSpan,isoInView,ISO_TURN,ISO_ELEV,ISO_R,ISO_U,hullVoxels,PROP_SHAPES,HOUSE,VX_ATTACK,camFit,camMatrix,camProject,camUnproject,camInView,camArea,camSpan,camDepth,CAM_FOV,footZ} from '../three/voxel.js';
import {GROUND} from '../three/weather.js';
import {parseRig,pose,shell} from '../three/riders.js';
import {readFileSync} from 'node:fs';
import {Vector3,Box3} from '../vendor/three.module.js';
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
 ok(WXU.push.value.length===16&&WXU.push.value.every(v=>v.w===0)&&/slice\(0,16\)/.test(fx)&&/for\(const e of G\.enemies\|\|\[\]\)body\(e,/.test(fx)&&/for\(const c of G\.npcs\|\|\[\]\)body\(c,/.test(fx),'plants are pushed aside by at most 16 pushers (players, enemies, villagers and animals), none when nobody is near')}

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
ok(Math.hypot(HOUSE.w/2+7,HOUSE.d/2+7)<300&&HOUSE.doorW<HOUSE.w/2&&HOUSE.doorH<HOUSE.wall&&HOUSE.wall%HOUSE.course===0,'the voxel haven castle fits inside the clearing kept around the haven, with a gate lower than its walls');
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
    ok(a&&b&&a!==b&&at(101)===a&&at(201)===b&&H.top('foe:Necromancer')>30,'two villains of one kind keep their own bodies when the drawing order changes')}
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
/* Phase 18 (2026-12-20): the smooth-body trial. The 10 bodies in SMOOTH.who get rounded boxes with normals that turn round them, for
   a few thousand more triangles each; everyone else is built as before */
{const {VX_POSE_TEST:P}=await import('../three/voxel.js'),{HEROES}=await import('../three/heroes.js'),{SMOOTH}=await import('../three/joined.js');
  const look=n=>{const M=P.rigModel(HEROES[n]?{w:'own'}:{w:'sword',wv:'sword'},n,{});let tri=0;const nr=new Set();M.root.traverse(o=>{if(o.isMesh&&o.geometry.index&&o.geometry.attributes.lit){tri+=o.geometry.index.count/3;const N=o.geometry.attributes.normal.array;for(let i=0;i<N.length;i+=3)nr.add(N[i]+','+N[i+1]+','+N[i+2])}});M.dispose();return{tri,nr:nr.size}};
  const trial=[...SMOOTH.who],round=trial.map(look),flat=look('Detective');
  ok(trial.length===10&&round.every(r=>r.nr>60)&&flat.nr<=6&&round.every(r=>r.tri<20000),'the smooth trial: 10 bodies (5 heroes, 5 villains) are rounded, with normals that turn round their edges, under 20k triangles a body, and the others stay as they were')}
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
   for(const fac of ['hero','villain']){H.update([{kind:'house',key:'house:'+fac,fac,x:0,y:0,door:0,inside:0}],1);const v=root.children.filter(o=>o.visible);let k=0,bad=false;const c=new Set();v.forEach(o=>{o.updateMatrixWorld(true);o.traverse(q=>{if(q.isMesh){k++;const C=q.geometry.attributes.color;if(C)for(let i=0;i<C.count;i+=4)c.add(Math.round(C.getX(i)*255)<<16|Math.round(C.getY(i)*255)<<8|Math.round(C.getZ(i)*255));else c.add(q.material.color.getHex());if(!q.matrixWorld.elements.every(Number.isFinite))bad=true}})});cnt[fac]=k;cols[fac]=c;ok(v.length===1&&!bad&&k>20&&k<90,'the '+fac+' castle builds as one model of '+k+' meshes after merging')}
   ok(HOUSE.looks.hero.name!==HOUSE.looks.villain.name&&[...cols.villain].filter(c=>!cols.hero.has(c)).length>10,'the villain keep has its own colours, not the hero castle\'s')
   // the watchtower (owner request 2026-12-13): where the rules put it, room on top, the tallest part of both castles, and nearly flat when it would hide the hero
   const num=k=>+(g.match(/const WATCH=\{([^}]*)\}/)[1].match(new RegExp('(?:^|,)'+k+':(-?[\\d.]+)'))||[])[1],W=HOUSE.tower;
   ok(W.x===num('x')&&W.y===num('y')&&W.r===num('r')&&W.h===num('h')&&W.foot===num('foot')&&num('walk')+13<=W.crown+.5,'the drawn watchtower stands where the rules have it, and its parapet holds everybody on top');
   ok(HOUSE.stations.every(q=>Math.hypot(q.x-W.x,q.y-W.foot)>36+20)&&Math.hypot(HOUSE.bed.x-W.x,HOUSE.bed.y-W.y)>W.r+16,'nothing in the hall stands in the way of its ladder');
   const {Vector3}=await import('../vendor/three.module.js'),v=new Vector3(),tops=(R=W.crown+80)=>{let a=-1e9,b=-1e9;for(const o of root.children)if(o.visible){o.updateMatrixWorld(true);o.traverse(q=>{if(!q.isMesh||!q.visible)return;const P=q.geometry.attributes.position;for(let i=0;i<P.count;i++){v.fromBufferAttribute(P,i).applyMatrix4(q.matrixWorld);if(Math.hypot(v.x-W.x,v.y-W.y)<R)a=Math.max(a,v.z)/* with its flag, which leans out */;else b=Math.max(b,v.z)}})}return[a,b]};
   for(const fac of ['hero','villain']){const at=(low,t)=>H.update([Object.assign({kind:'house',key:'house:'+fac,fac,x:0,y:0,door:0,inside:0},low===undefined?{}:{low})],t,undefined,low!==undefined);at(undefined,50);const [a,b]=tops();ok(a>=W.h&&a>b+20,'the watchtower is the tallest part of the '+fac+' castle ('+Math.round(a)+' against '+Math.round(b)+')');
    const high=q=>{let z=-1e9;const P=q.geometry.attributes.position;for(let i=0;i<P.count;i++)z=Math.max(z,v.fromBufferAttribute(P,i).applyMatrix4(q.matrixWorld).z);return z},own=l=>{for(const o of root.children)o.updateMatrixWorld(true);return Math.max(...l.map(high))},shaft=[];for(const o of root.children)if(o.visible)o.traverse(q=>{if(q.isMesh&&q.visible&&high(q)>=W.h-10)shaft.push(q)});// the tower's own pieces
    for(let i=0;i<40;i++)at(16,51+i*.05);const c=own(shaft);ok(shaft.length&&c<W.h*.2,'in third person it sinks nearly flat when it stands between the camera and the hero (to '+Math.round(c)+')');for(let i=0;i<40;i++)at(0,60+i*.05);ok(tops()[0]>=W.h-1,'and comes up again');
    // Phase 13 (Z-210): inside the hall in third person (shut) the roof and its ceiling stay; without shut the roof lifts away as before
    const shown=(q,r)=>{for(let x=q;x&&x!==r.parent;x=x.parent)if(!x.visible)return false;return true},roofOp=()=>{let o=1;for(const r of root.children)if(r.visible)r.traverse(q=>{if(q.isMesh&&q.material.transparent&&q.material.opacity!==undefined)o=Math.min(o,shown(q,r)?q.material.opacity:0)});return o};
    for(let i=0;i<40;i++)H.update([{kind:'house',key:'house:'+fac,fac,x:0,y:0,door:0,inside:1,shut:true,low:0}],70+i*.05,undefined,true);const kept=roofOp();
    for(let i=0;i<40;i++)H.update([{kind:'house',key:'house:'+fac,fac,x:0,y:0,door:0,inside:1,low:0}],80+i*.05,undefined,true);const gone=roofOp();
    ok(kept>.99&&gone<.2,'in third person inside the '+fac+' hall the roof stays on over a ceiling (opacity '+kept.toFixed(2)+'), and lifts away only in the other views ('+gone.toFixed(2)+')')}}}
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
    ok(/light\.shadowRes\(fx&&fx\.shadowMax\?4096:big\|\|hd\?2048:1024\)/.test(world)&&/fx&&vox&&lastSt&&\(fx\.sky\|\|fx\.lampShadow\|\|fx\.beams\)/.test(world),'Standard keeps the 1024 sun shadow map (2048 in HD third person) and never bakes; Enhanced asks for sharper shadows and the bake only when an effect needs them')}
  const h=fs.readFileSync(new URL('../dayrim.html',import.meta.url),'utf8');
  ok(/function vxStepDown\(\)\{\s*if\(hybridRays\(\)\)\{vxSpeedReset\(\);if\(!VX_SPD\.rayTip&&G&&G\.mode==='play'\)\{VX_SPD\.rayTip=true;G\.banner=\{[^}]*\}\}return\}/.test(h)&&!/store\.set\('dayrim-voxfx'/.test(h.slice(h.indexOf('function vxStepDown'),h.indexOf('function vxButton'))),'the speed check never turns Enhanced off or cuts other voxel extras under it; it shows a tip once');
  // FPS meter (owner request 2026-12-09): hidden by default, fed only by voxel frames, hidden again when the voxel view stops
  ok(/<div class="fpsm" id="fpsm" aria-hidden="true" hidden><\/div>/.test(h)&&/if\(!show\)\{fpsTick\(0,false\);/.test(h)&&/fpsTick\(t0,!!W3\.frame\.iso\)/.test(h)&&/if\(!on\)\{[^}]*fpsEl\.hidden=true/.test(h),'the FPS meter shows only while the voxel view draws');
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

// Relax mode's riders (Z-215): the owner's three models load, carry their clips, and the wheels, cranks and legs move
{const load=k=>{const b=readFileSync(new URL('../models/relax/'+k+'.glb',import.meta.url));return parseRig(b.buffer.slice(b.byteOffset,b.byteOffset+b.byteLength),k)};
  const R={bike:load('bike'),boy:load('boy'),girl:load('girl')},need={bike:['Idle','RideSlow','RideFast','PedalSlow','PedalFast','WheelsSlow','WheelsFast','Base','Wheels','Cranks'],boy:['Idle','Walk','Ride','RideFast'],girl:['Idle','Walk','Ride']};
  ok(Object.entries(need).every(([k,l])=>l.every(c=>R[k].names.includes(c))),'relax riders: the bike, the boy and the girl load with all their clips ('+Object.values(R).map(r=>r.names.length).join(', ')+')');
  ok(Object.values(R).every(r=>r.tris<9000&&r.calls<=13),'relax riders: each model stays small ('+Object.values(R).map(r=>Math.round(r.tris)+' triangles in '+r.calls+' parts').join(', ')+')');
  const tall=k=>{const I=shell(R[k].make());pose(I,[['Idle',0,1]]);I.outer.updateMatrixWorld(true);const b=new Box3();for(const m of I.meshes){m.skeleton.update();const p=m.geometry.attributes.position,v=new Vector3();for(let i=0;i<p.count;i+=7){m.getVertexPosition(i,v);v.applyMatrix4(m.matrixWorld);b.expandByPoint(v)}}return b};
  const hb=tall('boy'),hg=tall('girl'),bb=tall('bike');
  ok(Math.abs(hb.max.z-1.25)<.1&&Math.abs(hg.max.z-1.1)<.1&&hb.min.z>-.05,'relax riders: standing in the world the boy is '+hb.max.z.toFixed(2)+' m and the girl '+hg.max.z.toFixed(2)+' m tall, feet on the ground (z up)');
  ok(bb.max.y-bb.min.y>.85&&bb.max.x-bb.min.x<.5,'relax riders: the bike lies along its heading ('+(bb.max.y-bb.min.y).toFixed(2)+' m long, '+(bb.max.x-bb.min.x).toFixed(2)+' m wide)');
  const bk=shell(R.bike.make()),q=n=>bk.bones.get(n).quaternion.clone(),at=(w,c)=>{pose(bk,[['Base',0,1],['Wheels',w,1],['Cranks',c,1]]);return{w:q('wheel_F'),c:q('crank')}};
  const a0=at(0,0),a1=at(.125,0),a2=at(.125,.25);
  ok(a0.w.angleTo(a1.w)>.5&&a0.c.angleTo(a1.c)<1e-6,'relax riders: the wheels turn on their own (the cranks stay still while coasting)');
  ok(a1.c.angleTo(a2.c)>.5&&a1.w.angleTo(a2.w)<1e-6,'relax riders: the cranks turn on their own');
  const by=shell(R.boy.make()),leg=u=>{pose(by,[['Ride',u,1]]);return by.bones.get('thighL').quaternion.clone()};
  ok(leg(0).angleTo(leg(.5))>.1,'relax riders: the boy\'s legs follow the cranks');
}
console.log('\n'+n+' checks passed');
