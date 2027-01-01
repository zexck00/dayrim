/* The natural land (Z-354, owner 2027-01-01: "start the new land and plants on Stage 2"). One table of values a stage; a stage without one, the Pixel 3D view and the switch in Settings
   (st.rich off) keep the land as it was. Drawing only: the map, the hills and every place somebody can stand on are the game's own.
   Here: the values, the shaders of rock and ground, where stones, needles and gullies lie (vlyMask), the rain that wore the land past the map's edge (vlyErode) and what grows
   at the edges of the woods (vlyPlants). It hangs in land.js, edge.js, vegetation.js (the kinds vfir, vboulder, vscree, vlog), weather.js (landMaterial's rich) and grass.js.
   DAYRIM_GFX.vly={...} tries out other values; enter the stage again to see them. */
import {DataTexture,RGBAFormat,UnsignedByteType,LinearFilter,Color,Vector2,Vector3,Vector4,LightProbe,SphericalHarmonics3} from '../vendor/three.module.js';
export const VLY={
  /* rock, scree, moss, needle, gravel: colours; ledge: [how high a step in the rock, how much of it is stepped]; roll: the second, finer roll of the open ground, in units (wide, high);
     rise: how much higher the land inside the rim goes; trees: the kinds of its woods and how many of each; wood: share of the solid tiles with a tree in the thick of the woods;
     snow: from where to where the highest firs carry snow; erode: how deep rain may cut past the map's edge, in units.
     tall: the kind its thick woods are made of (old, grown, young); mid: what stands below it, [kind, share]; foot: what lies at the foot of the land on open ground; bare: how much of a steep
     side shows rock (over 1 all of it, the waterfall's cliff always does); mossy: how much moss the rock carries; stones: how many loose stones; leaf: [colour, how much] fallen leaves in place of
     needles; trunk, bushes: the colours of its bark and of its bushes, where they are not the theme's; hollow: 1 when they gather in the hollows; sand: [colour, how much] at the water in place of stones; turf: [colour, how much] the grass is turned to it;
     mud: how wet and shining the bare soil is; stone: the colour its loose stones and boulders are turned to; ash: 1 when grey ash lies where others have needles; foliage: the leaves of its leafy trees, where the theme's crowns are mushrooms; drift: [kind, share] small plants that stand in drifts on the open ground; fall: the colours of its falling water (shal, foam) and its glow; belt: 1 when sedge and lilies grow in belts along the water, by its depth;
     air.own: 1 keeps the stage's own sky (no clean air, no far mountains); air.veil: [colour, how much] the mist is turned to; air.eve: the same for the horizon at dawn and dusk; air.mist's fifth: how much of the mist stays all day; air.wide: how far it reaches from the water. river.edge: [colour, how much] leaves at the water's edge in place of foam; river.white: its white water; air.hills, air.back: the far hills and mountains, where the theme's colours do not go with a blue sky */
  pine:{rock:'#b3b1ab',rock2:'#767573',scree:'#a09a8c',moss:'#6d8a34',needle:'#5f4630',gravel:'#8f8672',ledge:[15,.85],roll:[58,7],rise:1.35,trees:[['vfir',9],['birch',2],['oak',1],['sapling',1]],wood:.5,snow:[215,300],erode:70,
    /* the river: swallow, how fast a metre of water takes red, green and blue away; shoal, the colour of the shallows, and deep, the colour it ends in; metre, how many metres of water one unit of depth counts for (the drawn
       bed is shallow: 22 units is a little over a metre); nets, the light rippling over the bed; foam; lively and still, how high its ripples go; sky, how much sky it throws back; glitter */
    river:{swallow:[1.5,.42,.3],shoal:'#3aa79f',deep:'#0d4a66',metre:.055,nets:.9,foam:.75,lively:.1,still:.03,sky:.85,glitter:1.6},
    /* the air: dust (.2 clear to 2 hazy), bright; land: metres until the air before the land is thick; mist: [how thick, how high in metres, the most it may cover]; peaks: [how high the far
       mountains stand, how sharp]; sun: the colour the sun's light is turned by; grey: how much of the sky's colour its light on the land loses; glow: light brighter than white (half-float) */
    air:{dust:.55,bright:3.6,land:300,mist:[.17,.9,.66],peaks:[1.5,1],sun:'#ffeecf',grey:.6,glow:1}},
  // Stage 1: soft hills with moss in the hollows, bare rock on the one cliff only; oaks, birches and blossom, sand and blue-green water, thin mist at sunrise
  oak:{rock:'#b8ad98',rock2:'#7d7363',scree:'#b0a48c',moss:'#6f9a3a',needle:'#6e5a34',gravel:'#a08e6c',ledge:[17,.4],roll:[74,6],rise:1.15,trees:[['vleaf',6],['birch',3],['bloom',2],['sapling',1]],wood:.3,snow:[9e3,9.1e3],erode:34,
    tall:'vleaf',bare:.3,mossy:1,stones:.4,sand:['#d6c08e',.85],mid:[['shrub',.24],['bigleaf',.12],['flowerbed',.1],['fernbed',.08],['tree',.07],['vboulder',.02],['stump',.02],['vlog',.02]],foot:[['vscree',.16],['flower',.22],['fern',.24]],
    river:{swallow:[1.35,.34,.36],shoal:'#58b39c',deep:'#17606f',metre:.05,nets:1,foam:.5,lively:.07,still:.025,sky:.85,glitter:1.5},
    air:{dust:.5,bright:3.6,land:340,mist:[.11,.8,.5,.25],peaks:[1.1,.6],sun:'#fff0cc',grey:.6,glow:1}},
  // Stage 6: terraces of pale cut stone with grass on top, ivy and rubble on their sides; dark cypresses and poplars, clear blue water, calm bright air
  cypress:{rock:'#c6bba0',rock2:'#8c8370',scree:'#b5a98f',moss:'#4f7c38',needle:'#6a6044',gravel:'#a79b80',ledge:[23,.95],roll:[66,5],rise:1.2,trees:[['vcyp',6],['poplar',2],['vleaf',2],['bloom',1]],wood:.3,snow:[9e3,9.1e3],erode:40,
    tall:'vcyp',bare:1.3,mossy:1.06,stones:.9,mid:[['ivy',.24],['rubble',.16],['shrub',.15],['vscree',.08],['tree',.07],['vboulder',.05],['column',.025]],foot:[['vscree',.5],['ivy',.2],['fern',.1]],
    river:{swallow:[1.25,.38,.24],shoal:'#56a9c2',deep:'#1c5488',metre:.05,nets:1,foam:.4,lively:.05,still:.02,sky:.9,glitter:1.5},
    air:{dust:.35,bright:3.7,land:420,mist:[.05,.6,.3],peaks:[1.25,.9],sun:'#fff3d8',grey:.6,glow:1}},
  // Stage 7: leaf litter, deepest in the hollows and round the trunks; red and orange maples, golden birches, evergreen bushes below; clear water over brown stones with red leaves at its edge
  maple:{rock:'#a8937c',rock2:'#6b5a4a',scree:'#8f7a62',moss:'#7c8c34',needle:'#8e4a22',gravel:'#86684a',ledge:[16,.5],roll:[80,6],rise:1.2,trees:[['vleaf',6],['birch',3],['poplar',1],['sapling',1]],wood:.38,snow:[9e3,9.1e3],erode:36,
    tall:'vleaf',trunk:'#5c4434',bushes:['#47703a','#5a8442','#39603a'],bare:.45,mossy:1,stones:.35,leaf:['#d08a30',1],hollow:1,mid:[['leafpile',.2],['shrub',.24],['fernbed',.08],['tree',.08],['stump',.05],['vlog',.045],['vboulder',.03],['gear',.03]],foot:[['leafpile',.34],['vscree',.12],['fern',.16]],
    river:{swallow:[.75,.5,.6],shoal:'#7f8f66',deep:'#274a4a',metre:.045,nets:.9,foam:.5,lively:.07,still:.025,sky:.8,glitter:1.5,edge:['#b8391f',.9],white:'#efe9da'},
    air:{hills:'#b08a3c',back:'#6a7a5a',dust:1.1,bright:3.5,land:300,mist:[.08,.8,.45],peaks:[1,.5],sun:'#ffdfae',grey:.5,glow:1}},
  // Stage 3: low hummocks of moss and wet mud, hardly any rock; old willows, mangroves and dark cypresses, sedge and lilies in belts, still tea-green water with no foam, wide mist
  willow:{rock:'#6a6450',rock2:'#433e30',scree:'#5e5640',moss:'#5f7a34',needle:'#3c3020',gravel:'#4c402a',ledge:[12,.05],roll:[44,7],rise:1,trees:[['vwil',5],['mangrove',3],['vcyp',2],['poplar',2]],wood:.34,snow:[9e3,9.1e3],erode:14,
    tall:'vwil',trunk:'#4c4030',bushes:['#3f6238','#55803f','#35553a'],bare:.05,mossy:1.1,stones:.1,sand:['#41351f',1],turf:['#5c7a3a',.3],mud:1,belt:1,mid:[['reed',.2],['fernbed',.16],['shrub',.16],['bigleaf',.12],['tree',.1],['vlog',.035]],foot:[['fern',.34],['vsedge',.3]],
    river:{swallow:[1.3,.55,1.9],shoal:'#77884a',deep:'#2c4a2c',metre:.075,nets:.35,foam:0,lively:.03,still:.014,sky:.42,glitter:.8,white:'#6a8468'},
    air:{own:1,wide:9,veil:['#7fb8a8',.7],eve:['#4f9a94',.62],land:230,mist:[.3,1.3,.7,1,.16],sun:'#ffeecb',grey:.6,glow:0}},
  // Stage 4: bare grey burial hills, split dark slate, lichen on the stones; dead and thorn trees, thin pale grass, cold dark water with a thin grey edge, low haze
  dead:{rock:'#77767f',rock2:'#3d3c46',scree:'#67666f',moss:'#8b9478',needle:'#4e483f',gravel:'#5d5952',ledge:[9,.6],roll:[92,7],rise:1.1,trees:[['vsnag',4],['twist',3],['thorn',2],['dead',2]],wood:.17,snow:[9e3,9.1e3],erode:44,
    tall:'vsnag',trunk:'#564c42',bushes:['#5c5a4c','#6e6a58','#4c4a44'],bare:.9,mossy:.94,stones:1,stone:'#62616b',turf:['#8f8d78',.5],mid:[['vscree',.2],['vboulder',.07],['stone',.05],['thornbush',.1],['tree',.05],['vlog',.015]],foot:[['vscree',.6],['fern',.03]],
    river:{swallow:[1.7,.75,.5],shoal:'#4c6070',deep:'#141d2c',metre:.065,nets:.25,foam:.3,lively:.06,still:.02,sky:.8,glitter:1,white:'#b9bcc2'},
    air:{own:1,wide:5,veil:['#a3a29c',.5],land:260,mist:[.07,.55,.4,1,.45],sun:'#f2f0ff',grey:.8,glow:0}},
  // Stage 8: soft hollows, roots where others have rock, blue-green moss; giant roots, crystal trees, dark clear water, mist under the moon. Nothing of it lights anything: in the rules only lanterns do
  root:{rock:'#4c4a5c',rock2:'#26243a',scree:'#3f3d50',moss:'#2c6a5e',needle:'#2c2226',gravel:'#35303c',ledge:[14,.1],roll:[58,7],rise:1,trees:[['vroot',4],['crystal',3],['stalk',2],['vroot',2]]/* the crystal trees and stalks, which shine, stay exactly where they were */,wood:.3,snow:[9e3,9.1e3],erode:26,
    tall:'vroot',trunk:'#4a382e',bushes:['#1e4a4c','#2c6460','#26385a'],bare:.1,mossy:1.1,stones:.08,stone:'#3d3b50',hollow:1,turf:['#2c6a60',.45],mud:.35,mid:[['varch',.15],['roots',.2],['fernbed',.14],['shrub',.14],['tree',.09]],foot:[['fern',.3]],
    river:{swallow:[1.3,.5,.3],shoal:'#2f6878',deep:'#0c1a30',metre:.045,nets:.5,foam:.25,lively:.05,still:.016,sky:.85,glitter:1.3},
    air:{own:1,wide:5,veil:['#5a86a8',.5],land:260,mist:[.07,.7,.4,1,.3],sun:'#ffffff',grey:.6,glow:0}},
  // Stage 5: soft bumps of olive moss; giant mushrooms in three ages over a few willows, small ones and glowing clusters below; still yellow-green water with spores at its edge, warm haze
  shroom:{rock:'#7d7350',rock2:'#4c452e',scree:'#6e6546',moss:'#8a9236',needle:'#4a3a24',gravel:'#6a5636',ledge:[12,.05],roll:[40,7],rise:1,trees:[['shroom',4],['stalk',3],['vcap',2],['vwil',2],['mangrove',1]]/* what shines at night, and is a lamp, stays where it was; here and on Stages 9 and 10 */,wood:.34,snow:[9e3,9.1e3],erode:14,
    tall:'vcap',trunk:'#d8ccb0',foliage:['#7f8a34','#98a040','#66762e'],bushes:['#6c7a30','#8a9640','#586a30'],bare:.05,mossy:1.1,stones:.1,sand:['#8a6434',.8],turf:['#8c8f3c',.5],mud:.5,leaf:['#e8d878',0],mid:[['mush',.22],['glowshroom',.05],['fernbed',.14],['shrub',.12],['bigleaf',.12],['tree',.1],['vlog',.03]],foot:[['mush',.16],['fern',.28]],drift:['mush',.16],
    fall:{shal:'#7c7040',foam:'#a39a78',back:['#c8b860',.05],glow:['#d2c878',.05]},
    river:{swallow:[.75,.5,2.3],shoal:'#a8a048',deep:'#4e5220',metre:.055,nets:.45,foam:.1,lively:.03,still:.014,sky:.4,glitter:.9,edge:['#dfe88a',.75],white:'#8e9858'},
    air:{own:1,wide:7,veil:['#d8c88c',.65],land:230,mist:[.11,1.1,.5,1,.4],sun:'#ffeebb',grey:.6,glow:0}},
  // Stage 9: long low ridges of dark rock with pale stones at their foot, bogs; thorn and ashen trees, heather in drifts, clear water with a violet sheen, mist in the bogs. The green band by the river is the game's own (banks.js)
  thorn:{rock:'#6a6178',rock2:'#2b2538',scree:'#a7a0b4',moss:'#5c5670',needle:'#2e2434',gravel:'#8d8699',ledge:[10,.55],roll:[110,6],rise:1.05,trees:[['vthorn',4],['thorn',2],['dead',1],['twist',1],['ashen',3]],wood:.24,snow:[9e3,9.1e3],erode:40,
    tall:'vthorn',trunk:'#3a3040',bushes:['#4e3a5e','#64507a','#403650'],bare:.8,mossy:.9,stones:.8,stone:'#a29bb0',hollow:1,turf:['#54465e',.45],mud:.8,mid:[['vheath',.26],['vscree',.14],['thornbush',.12],['vboulder',.05],['tree',.07]],foot:[['vscree',.45],['vheath',.25]],drift:['vheath',.62],
    river:{swallow:[.9,1.15,.35],shoal:'#8478b4',deep:'#271d4a',metre:.05,nets:.5,foam:.3,lively:.06,still:.02,sky:.8,glitter:1.1,white:'#d8d0ec'},
    air:{own:1,wide:8,veil:['#9684c0',.55],land:250,mist:[.13,.7,.5,1,.45],sun:'#f0e4ff',grey:.7,glow:0}},
  // Stage 10: black rock, the sharpest of all, ash where others have scree; stone spires and a few ash trees, clear water over black pebbles that throws back the red sky, smoke in place of mist. Lava stays in its cracks
  spire:{rock:'#37333d',rock2:'#0f0d13',scree:'#3e3a42',moss:'#4a464c',needle:'#55515a',gravel:'#1a181d',turf:['#29262e',.5],ledge:[22,1],roll:[64,7],rise:1.3,trees:[['spire',4],['ashen',3],['vspire',2],['dead',1],['crystal',1]],wood:.26,snow:[9e3,9.1e3],erode:60,
    tall:'vspire',trunk:'#1a161c',bare:1.3,mossy:.3,stones:.45,stone:'#3a343a',ash:1,hollow:1,mid:[['spike',.14],['vboulder',.09],['vscree',.12],['lava',.02],['tree',.07]],foot:[['vscree',.3]],
    river:{swallow:[.45,.9,.8],shoal:'#5e4a50',deep:'#1c1218',metre:.05,nets:.35,foam:.3,lively:.05,still:.016,sky:1.35,glitter:1.4,white:'#d8b8b0'},
    air:{own:1,wide:6,veil:['#7a4a46',.6],land:260,mist:[.05,1.4,.26,1,.45],sun:'#ffd8cc',grey:.6,glow:0}}
};
/* what Stage 2 has below its firs and at the foot of its rock, and every stage that names nothing else */
const VLY_MID=[['vboulder',.09],['fernbed',.2],['shrub',.14],['tree',.13],['stump',.03],['vlog',.035],['vscree',.1]];
export function vlyOf(st,th,pixel){const L=st&&st.rich&&!st.story/* the story's maps come later */&&!pixel?VLY[th.tree]:null;return L?typeof st.rich==='object'?Object.assign({},L,st.rich):L:null}
/* the stage's theme with the woods of its new look */
export const vlyTheme=(th,V)=>V&&V.trees?Object.assign({},th,{trees:V.trees},V.trunk?{trunk:V.trunk}:null,V.bushes?{bushes:V.bushes}:null,V.stone?{stone:V.stone}:null,V.foliage?{foliage:V.foliage}:null):th;
const sm=(a,b,x)=>{const t=Math.max(0,Math.min(1,(x-a)/(b-a)));return t*t*(3-2*t)};
const hash=(x,y,k=0)=>{let h=Math.imul(x|0,374761393)+Math.imul(y|0,668265263)+Math.imul(k|0,2246822519)|0;h=Math.imul(h^h>>>13,1274126177);return((h^h>>>16)>>>0)/4294967296};
/* ledges: a height in steps with worn edges. n: 0 to 1, so the steps do not run level round a hill */
export const vlyLedge=(V,h,n)=>{const s=V.ledge[0],t=h/s+n*1.3,k=Math.floor(t),f=t-k;return h+((k+sm(.3,.92,f)-n*1.3)*s-h)*V.ledge[1]};

/* ---- shaders: metres (40 units), z up ---- */
export const VLY_GLSL=`uniform vec3 uVRock,uVRock2,uVMoss,uVScree,uVNeedle;uniform vec4 uVFall,uVWt;uniform vec3 uVSw,uVDp,uVSh;uniform vec2 uVCut,uVSize,uVCliff;uniform vec4 uVKind,uVLeaf,uVSand,uVEdge;uniform sampler2D uVNear;
float vlyNoise3(vec3 p,vec3 n){vec3 w=n*n*n*n;w/=w.x+w.y+w.z;float r=0.;if(w.x>.004)r+=wxn(p.yz)*w.x;if(w.y>.004)r+=wxn(p.xz)*w.y;if(w.z>.004)r+=wxn(p.xy)*w.z;return r;}/* a side the face hardly looks to is not worked out */
vec3 vlyBump(vec3 n,vec3 p,float high,float much){vec3 a=dFdx(p),b=dFdy(p),u=cross(b,n),v=cross(n,a);float d=dot(a,u);vec3 r=abs(d)*n-much*sign(d)*(dFdx(high)*u+dFdy(high)*v);return dot(r,r)>1e-20?normalize(r):n;}
vec3 vlyCells(vec2 q){vec2 i=floor(q),f=fract(q);float a=9.,b=9.,id=0.;for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){vec2 c=vec2(x,y),g=i+c;float h=wxh(g),d=length(c+vec2(h,wxh(g+37.))*.8+.1-f);if(d<a){b=a;a=d;id=h;}else b=min(b,d);}return vec3(b-a,id,fract(id*57.3));}
vec4 vlySplat(vec4 want,vec4 high){vec4 a=want*(.25+high);a=max(a-max(max(a.x,a.y),max(a.z,a.w))+.1,0.)*step(.001,want);return a/max(a.x+a.y+a.z+a.w,1e-4);}
/* rock in lying beds that jut out over each other, split by a few leaning cracks into blocks with a face and a tone of their own; alpha: how wet it shines */
vec4 vlyBlocks(vec3 q){vec3 b=floor(q-.5);float a=9.,c=9.;vec2 id=vec2(0.);for(int k=0;k<8;k++){vec3 g=b+vec3(k&1,(k>>1)&1,(k>>2)&1);float h=wxh(g.xy+g.z*17.3),h2=fract(h*91.7),h3=fract(h*373.1);float d=length(g+.5+(vec3(h,h2,h3)-.5)*.8-q);if(d<a){c=a;a=d;id=vec2(h2,h3);}else c=min(c,d);}return vec4(c-a,id,fract(id.x*57.3));}
vec4 vlyStone(vec3 p,inout vec3 n,float pixel,float wet){float near=(1.-smoothstep(.02,.1,pixel))*uVCut.y,blk=1.-smoothstep(.07,.26,pixel),f1=near>0.?vlyNoise3(p*6.,n):.5,fine=near>0.?mix(.5,f1*.55+vlyNoise3(p*17.,n)*.45,near):.5,mid=vlyNoise3(p*.8+5.,n),m2=vlyNoise3(p*2.3+1.,n);
  float z=p.z*2.2+wxn(p.xy*.33)*2.4+(p.x-p.y)*.13+(m2-.5)*.5,row=floor(z),fz=fract(z);vec2 aq=p.xy*.85;
  float j0=wxn(aq+row*7.3),j1=fz>.57?wxn(aq+(row+1.)*7.3):j0,jb=fz<.15?wxn(aq+(row-1.)*7.3):j0,under=smoothstep(.05,.45,j1-j0)*(1.-smoothstep(0.,.42,1.-fz)),top=smoothstep(.05,.4,j0-j1)*smoothstep(.8,.97,fz),lip=smoothstep(.05,.4,j0-jb)*(1.-smoothstep(.0,.14,fz));
  vec4 k=blk>.01?vlyBlocks(p*vec3(1.05,1.05,.8)+vec3(m2*.35,mid*.4,m2*.2)):vec4(1.,.5,.5,.5);float wd=max(.02+.024*m2,pixel*1.2),crack=k.x<wd&&blk>.01?(1.-smoothstep(wd*.25,wd,k.x))*smoothstep(.45,.62,wxn(p.xy*.9+p.z*.7+11.))*blk:0.;
  vec3 tilt=vec3(k.y-.5,k.z-.5,k.w-.6);n=normalize(n+blk*.85*(tilt-n*dot(tilt,n)));n=vlyBump(n,p,f1*.02,near*near);n=normalize(n+blk*vec3(0.,0.,.9*top+.35*lip-.45*under));
  float thin=pixel<.1?mix(wxn(vec2(z*6.+m2*2.,3.)),.5,smoothstep(.03,.1,pixel)):.5;
  vec3 c=mix(uVRock2,uVRock,clamp(.02+.7*mid+.4*(wxh(vec2(row,7.))-.3)*blk+.3*(k.w-.5)*blk+.14*(1.-blk),0.,1.));c=mix(c,c*vec3(1.1,1.,.86),smoothstep(.55,.8,wxn(p.xy*.5+p.z*.25+40.)));
  return vec4(c*(.74+.52*fine)*(.9+.2*thin)*(1.-.5*under*blk)*(1.-.6*crack)*(1.+.22*(top+lip)*blk)*(1.-.42*wet),wet*(1.-crack));}
/* light that wet stone throws back (the sun's direction is light.js's own) */
#ifdef USE_LIGHT_PROBES
#define VLY_ROUND (hemisphereLights[0].skyColor+lightProbe[0]*.886227)
#else
#define VLY_ROUND hemisphereLights[0].skyColor
#endif
#if NUM_DIR_LIGHTS>0
#define VLY_SHINE(n,k) if(uEye.w>.5&&(k)>.01){vec3 to=normalize(vWx-uEye.xyz);totalEmissiveRadiance+=directionalLights[0].color*pow(max(dot(reflect(to,n),normalize(vec3(-.45,.55,1.))),0.),18.)*.4*(k)+VLY_ROUND*pow(1.-max(dot(-to,n),0.),4.)*.3*(k);}
#else
#define VLY_SHINE(n,k)
#endif
`;
const wetAt=`float vwet=max(uWet*.85,max(1.-smoothstep(uWZ+2.,uWZ+13.,vWx.z),uVFall.w*(1.-smoothstep(uVFall.z*.5,uVFall.z,length(vWx.xy-uVFall.xy)))));`;
/* the solid land and the ring: today's colour is the turf, rock shows by the true slope, moss grows where rock turns flat */
export const VLY_LAND=`{vec3 vp=vWx/40.;vec3 v0=normal;float vpx=length(fwidth(vp)),rag=vlyNoise3(vp*1.9,v0),rg2=wxn(vp.xy*.7+3.),up=max(v0.z,0.);${wetAt}
float rock=1.-smoothstep(.76,.91,up+(rag-.5)*.2+(rg2-.5)*.12);if(uVKind.x<1.2)rock*=max(smoothstep(0.,.2,uVKind.x-wxn(vp.xy*.3+vp.z*.5+21.)*.7-rag*.3),uVFall.w*(1.-smoothstep(uVCliff.x,uVCliff.x+80.,abs(vWx.x-uVFall.x)))*(1.-smoothstep(uVFall.y+20.,uVFall.y+90.,vWx.y)));vec3 vb=v0;vec4 st=vec4(0.);if(rock>.002)st=vlyStone(vp,vb,vpx,vwet);
float gr=.5;if(vpx<.09)gr=mix(.5,wxn(vp.xy*9.)*.5+wxn(vp.xy*23.)*.5,1.-smoothstep(.02,.09,vpx));if(uVKind.x<1.2&&up<.8&&vpx<.09)gr=mix(mix(.5,vlyNoise3(vp*9.,v0)*.5+vlyNoise3(vp*23.,v0)*.5,1.-smoothstep(.02,.09,vpx)),gr,smoothstep(.6,.8,up));vec3 turf=diffuseColor.rgb*(.74+.52*gr)*(.86+.3*rag);float mud=0.;if(uVKind.x<1.2&&up<.9){float so=smoothstep(.5,.72,vlyNoise3(vp*1.3+9.,v0)*.55+rag*.15+(1.-up)*.5)*(1.-smoothstep(.72,.9,up));turf=mix(turf,uVNeedle*(.5+.75*gr)*(.8+.4*rag),(.7+.25*uVKind.z)*so);mud=uVKind.z*so;}
float mossy=smoothstep(.52,.72,up+(rag-.5)*.45)*(1.-smoothstep(.9,.97,up));turf=mix(turf,uVMoss*(.62+.6*gr)*(.8+.4*rag),mossy*.75);
float ms=min(rock*smoothstep(.45,.72,up*.75+rag*.55-.12+(uVKind.y-1.)*.45)*uVKind.y,1.);st.rgb=mix(st.rgb,uVMoss*(.55+.5*gr),ms*.8);
diffuseColor.rgb=mix(turf,st.rgb,rock);normal=normalize(mix(vlyBump(v0,vp,gr*.03,1.-smoothstep(.02,.09,vpx)),vb,rock*(1.-ms*.5)));VLY_SHINE(normal,max(st.a*rock*(1.-ms),mud*.5*(1.-rock)*(1.-mossy)))}
`;
/* (what has no share at a spot is not worked out there: most of the ground is grass) the open ground: needles, stones and gravel stand out of the grass by height instead of melting into it. uVMask: r loose stones, g needles, b gullies, a how damp */
export const VLY_GROUND=`{vec2 vq=vWx.xy/40.;float vpx=length(fwidth(vq)),near=(1.-smoothstep(.016,.07,vpx))*uVCut.y,bank=1.-smoothstep(.6,4.,vWx.z-uWZ),nat=smoothstep(.8,.95,diffuseColor.a),hot=uVKind.w>0.?smoothstep(.62,.45,diffuseColor.a):0./* lava in a crack stays bare */,dry=smoothstep(uWZ-1.,uWZ+3.,vWx.z);vec4 vm=texture2D(uVMask,vWx.xy*uVSize);
near*=1.-hot;if(near>.005&&dry>0.){float n1=wxn(vq*3.1),n2=wxn(vq*11.),n3=wxn(vq*27.);
float stone=clamp(max(vm.r,vm.b*.9)*nat+(1.-nat)*.6*smoothstep(.45,.7,wxn(vq*.9+4.)),0.,1.);stone=max(stone,bank*.92*(1.-uVSand.w*.8));float peb=0.,h1=0.,h2=0.,lie=vm.g*nat;vec3 pb=vec3(0.),ps=pb,pf=pb;if(stone>=.001){pb=vlyCells(vq*6.4);ps=vlyCells(vq*15.+7.);float few=mix(.78,.42,smoothstep(.2,.8,vm.r+vm.b)*nat);h1=smoothstep(.06,.34,pb.x)*step(few,pb.z)*(1.-smoothstep(.12,.5,bank));h2=smoothstep(.06,.4,ps.x)*step(few*.8,ps.z)*(1.-smoothstep(.62,.95,bank));float h3=0.;if(bank>.15||h1<=h2*.72&&h2<=.05){pf=vlyCells(vq*31.+3.);h3=smoothstep(.08,.4,pf.x)*step(.12,pf.z);}peb=max(max(h1,h2*.72),h3*.45*smoothstep(.15,.5,bank));}
vec2 q1=mat2(.8,.6,-.6,.8)*vq,q2=mat2(.26,.97,-.97,.26)*vq,q3=mat2(-.57,.82,-.82,-.57)*vq;float str=0.;vec3 lv=uVNeedle;if(lie>=.0009&&uVLeaf.w<1.){str=max(max(wxn(q1*vec2(6.,58.)),wxn(q2*vec2(6.,58.)+9.)),wxn(q3*vec2(7.,62.)+4.));str=smoothstep(.55,1.,str);}
if(lie>=.0009&&uVLeaf.w>0.){vec3 pl=vlyCells(mat2(.3,.95,-.95,.3)*vq*vec2(12.,20.)+n2);if(pl.z<=.55)pl=vlyCells(q1*vec2(13.,22.)+n1*.8);str=mix(str,.45+.3*smoothstep(0.,.3,pl.x)+.4*(pl.z-.4),uVLeaf.w);lv=mix(uVNeedle,mix(uVNeedle*1.15,uVLeaf.rgb,smoothstep(.35,.75,pl.y)),uVLeaf.w);}
if(uVKind.w>0.)str=mix(str,.45+.5*n2,uVKind.w);
vec4 w=vlySplat(vec4(1.-max(stone,vm.g*nat)*.85,.5*(1.-vm.g)+stone*.6,vm.g*nat*(1.-stone*.7),stone),vec4(.35+.5*n2,.25+.3*n1,.3+.3*str+.25*n2,peb));
vec3 base=mix(diffuseColor.rgb,uVSand.rgb,uVSand.w*smoothstep(.15,.6,bank+(n1-.5)*.3)*smoothstep(.02,.2,texture2D(uVNear,vWx.xy*uVSize).r))*(.84+.32*n3)*(.92+.16*n2),earth=base*vec3(.9,.82,.74),ndl=lv*(.72+.3*n2+.42*str),pbc=uVScree*(h1>h2*.72?.68+.5*pb.y:h2>.05?.6+.5*ps.y:.55+.55*pf.y)*(.62+.42*max(peb,bank*.6));
float mu=0.;if(uVKind.z>0.){mu=uVKind.z*nat*smoothstep(.5,.62,vm.a*.3+wxn(vq*.55+3.)*.6+n1*.2);mu=max(mu,uVKind.z*smoothstep(.25,.7,bank))*(1.-w.w);}
vec3 c=base*w.x+earth*w.y+ndl*w.z+pbc*w.w;if(mu>0.)c=mix(c,uVNeedle*(.62+.3*n2+.25*n3),mu*.85);diffuseColor.rgb=mix(diffuseColor.rgb,c,near*dry);
float hh=(n3*.35+n2*.4)*.03*w.x+str*.02*w.z+(peb*.06)*w.w;normal=vlyBump(normal,vec3(vq,vWx.z/40.),hh,near*.8);if(mu>0.)normal=normalize(mix(normal,vlyBump(vec3(0.,0.,1.),vec3(vq,vWx.z/40.),n1*.05+n2*.02,.6),mu*.5));VLY_SHINE(normal,max(max(uWet,bank*.7)*w.w,mu*smoothstep(.3,.65,n2*.5+n1*.5)*.75)*near)}}
`;
/* under and beside the water, last of all: the damp dark edge, what depth does to colours, torn foam where the ground comes out of the water, and nets of light on the bed.
   foam: only the ground itself carries it */
export const VLY_BED=foam=>`{float vd=(uWZ-vWx.z)*uVWt.x;if(vd>-.5&&texture2D(uVNear,vWx.xy*uVSize).g>.5){/* a dry hollow can lie lower than the river: only where there is water */vec2 q=vWx.xy/40.;float wvd=max(vd,0.);
if(uVWt.y>0.&&vd>0.){float a=wxn(q*2.2+uT*.35),b=wxn(q*2.6-uT*.28+7.),k=max(1.-abs(a-b)*2.2,0.);k*=k;k*=k;diffuseColor.rgb*=1.+k*k*uVWt.y*uVCut.x*smoothstep(.02,.25,vd)*exp(-vd*1.1);}
diffuseColor.rgb*=1.-.4*smoothstep(-.3,-.02,vd);vec3 left=exp(-uVSw*wvd);float thick=1.-exp(-1.7*wvd);diffuseColor.rgb=mix(diffuseColor.rgb*left,mix(uVSh,uVDp,smoothstep(.16,.9,vd)),thick);
${foam?`vec2 fl=vec2(0.,uVWt.w);float n0=wxn(q*.6),lap=vd+.03*sin(uT*1.1+n0*12.),torn=wxn(q*5.-fl*uT)*.6+wxn(q*13.-fl*uT*1.6)*.4;
float fo=smoothstep(-.03,.015,lap)*(1.-smoothstep(.05,.24,lap))*smoothstep(.36,.6,torn);vec3 fc=vec3(.93,.97,.96);if(uVEdge.w>0.){vec3 lc=vlyCells(q*vec2(12.,17.)+vec2(sin(uT*.25+n0*9.)*.06,-uT*.02));float lf=smoothstep(-.09,-.01,lap)*(1.-smoothstep(.1,.34,lap))*smoothstep(.05,.16,lc.x)*step(.3,lc.z)*uVEdge.w;diffuseColor.rgb=mix(diffuseColor.rgb,mix(uVEdge.rgb,uVLeaf.rgb,step(.62,lc.y))*(.75+.4*lc.z),lf);fo*=1.-uVEdge.w*.85;}
diffuseColor.rgb=mix(diffuseColor.rgb,fc,fo*uVWt.z*(.45+.55*n0));`:''}}}
`;
/* plants: lasting snow on what stands highest */
export const VLY_PLANT=`{float s=smoothstep(uVSnow.x,uVSnow.y,vWx.z+(wxn(vWx.xy*.05)-.5)*40.)*smoothstep(.2,.55,normal.z);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.93,.96,1.),s*.9);}
`;
/* what a slow computer leaves out first (vxStepDown): x the nets of light, y the fine grain; 1 is all of it */
export const VLY_CUT={value:new Vector2(1,1)};
/* ---- the sky's colour from the air (code 8). The sun in the game's sky stays low, so that third person can see it; up says how high it counts for the colours of the day ---- */
export const VLY_AIR=`const vec3 vlyBlue=vec3(.049,.113,.278);
float vlyThick(float up){up=max(up,0.);return 1./(up+.15*pow(up*57.3+3.885,-1.253));}
vec3 vlyAir(vec3 to,vec3 sun,float up,float dust,float bright){vec3 grit=vec3(.021*dust),all=vlyBlue+grit;float mu=dot(to,sun),low=pow(1.-clamp(to.z,0.,1.),3.),day=smoothstep(-.28,.1,up);
  float noon=smoothstep(.08,.55,up);vec3 left=exp(-all*vlyThick(up+.05)*mix(.05,.8,low)*(1.-.75*noon))*mix(vec3(1.02,.88,1.1),vec3(1.),noon);
  vec3 c=(vlyBlue*.75*(1.+mu*mu)+grit*.42/pow(1.58-1.52*mu,1.5))/all*(1.-exp(-all*vlyThick(to.z)))*left*day*day;
  float most=max(c.r,max(c.g,c.b))+1e-4;return mix(vec3(dot(c,vec3(.3,.6,.1))),c,mix(.84,.7,noon))*(1.-exp(-bright*pow(most,.75)))/most*mix(vec3(1.),vec3(.84,.94,1.07),low*noon);}/* the last: a clear blue and no green over the horizon by day */
// a: dust, bright, how much of it there is (rain and snow bring the grey sky back), up. old: the game's own sky there, whose night takes over after sunset
vec3 vlySky(vec3 to,vec3 old,vec4 a,vec3 sun,float night){return mix(old,max(vlyAir(to,sun,a.w,a.x,a.y),old*smoothstep(.55,1.,night)),a.z);}
// far things take the colour of the air, blue first. m: metres, thin: metres until the air is thick
vec3 vlyFar(vec3 c,float m,vec3 sky,float thin){vec3 keep=exp(-(vlyBlue+.07)*10.*m/thin);return c*keep+sky*(1.-keep);}
`;
const BLUE=[.049,.113,.278],thick=u=>{u=Math.max(u,0);return 1/(u+.15*Math.pow(u*57.3+3.885,-1.253))},cl=(v,a=0,b=1)=>Math.max(a,Math.min(b,v));
/* the same in JavaScript, for the fog, the water and the light on the land */
export function vlyAir(to,sun,up,dust,bright){const g=.021*dust,mu=to[0]*sun[0]+to[1]*sun[1]+to[2]*sun[2],low=Math.pow(1-cl(to[2]),3),day=sm(-.28,.1,up),noon=sm(.08,.55,up),T=thick(up+.05)*(.05+.75*low)*(1-.75*noon),K=thick(to[2]),W=[1.02,.88,1.1];
  const c=BLUE.map((b,i)=>{const all=b+g;return(b*.75*(1+mu*mu)+g*.42/Math.pow(1.58-1.52*mu,1.5))/all*(1-Math.exp(-all*K))*Math.exp(-all*T)*(W[i]+(1-W[i])*noon)*day*day});
  const most=Math.max(...c)+1e-4,l=c[0]*.3+c[1]*.6+c[2]*.1,q=.84-.14*noon,k=(1-Math.exp(-bright*Math.pow(most,.75)))/most;return c.map((v,i)=>(l+(v-l)*q)*k*(1+([.84,.94,1.07][i]-1)*low*noon))}
/* light from the sky all round in nine numbers (code 9), in place of the even light: as bright as that on ground that lies flat and, taken together, on walls.
   S: skyState(...); sky, ground: today's even light [r,g,b] already times its strength; green: the land's own colour that it throws back up. Answers the light on flat ground */
const shB=new Array(9),shD=new Vector3(),shT=new Vector3(),shU=new SphericalHarmonics3(),shL=new SphericalHarmonics3(),shE=new SphericalHarmonics3(),SIDES=[[1,0,0],[-1,0,0],[0,1,0],[0,-1,0]],lum=c=>c[0]*.299+c[1]*.587+c[2]*.114;
export function vlySkyLight(probe,S,sky,ground,green,grey){
  const H=S.horN||S.hor,Z=S.zenN||S.zen,h=[H.r,H.g,H.b],z=[Z.r,Z.g,Z.b],s=S.sun,sl=Math.hypot(s.x,s.y)||1,w=S.warm*.5,sc=[S.sunCol.r,S.sunCol.g,S.sunCol.b],nl=S.night*.7,ls=lum(sky)||1;
  shU.zero();shL.zero();shE.zero();const N=256,put=(to,c,k,q)=>{to.coefficients[k].x+=c[0]*q;to.coefficients[k].y+=c[1]*q;to.coefficients[k].z+=c[2]*q};
  for(let i=0;i<N;i++){const d=1-(2*i+1)/N,r=Math.sqrt(1-d*d),a=i*2.399963,x=Math.cos(a)*r,y=Math.sin(a)*r;shD.set(x,y,d);SphericalHarmonics3.getBasisAt(shD,shB);const up=d>0;let c,e;
    if(up){const k=Math.pow(Math.min(1,d*1.8),.6),g=Math.pow(Math.max(0,(x*s.x+y*s.y)/sl),3)*(1-d)*w;c=h.map((v,j)=>v+(z[j]-v)*k+sc[j]*g);const m=lum(c)||1;c=c.map((v,j)=>(v/m+(1-v/m)*grey)*(1-nl)*m+sky[j]/ls*nl*m);e=c.map(v=>v/m)}else c=green;
    for(let k=0;k<9;k++){const q=shB[k]*4*Math.PI/N;put(up?shU:shL,c,k,q);if(up)put(shE,e,k,q)}}
  const at=(o,n)=>{o.getIrradianceAt(shD.set(...n),shT);return Math.max(0,lum([shT.x,shT.y,shT.z]))},side=o=>SIDES.reduce((q,n)=>q+at(o,n),0)/4,A=lum(sky),B=(lum(sky)+lum(ground))/2;
  // a low sun makes the horizon so bright that walls would get far more than the even light gave: then the brightness of the sky (not its colours) is evened out, just so far that the walls are right
  {const k0=A/(at(shU,[0,0,1])||1),k1=A/(at(shE,[0,0,1])||1),s0=side(shU)*k0,s1=side(shE)*k1,T=B-.3*Math.max(0,B-s1),f=s0>T?cl((s0-T)/(s0-s1||1)):0;for(let k=0;k<9;k++)shU.coefficients[k].multiplyScalar(k0*(1-f)).addScaledVector(shE.coefficients[k],k1*f)}
  const Uu=at(shU,[0,0,1]),Ul=at(shL,[0,0,1]),Su=side(shU),Sl=side(shL),D=Uu*Sl-Ul*Su||1;
  let a=(A*Sl-Ul*B)/D,b=(Uu*B-A*Su)/D;if(!(b>0)){b=.05*a;a=A/(Uu+.05*Ul)}
  probe.sh.zero();for(let k=0;k<9;k++)probe.sh.coefficients[k].addScaledVector(shU.coefficients[k],a).addScaledVector(shL.coefficients[k],b);probe.sh.getIrradianceAt(shD.set(0,0,1),shT);return[shT.x,shT.y,shT.z].map(v=>Math.max(0,v))}
export const vlyProbe=()=>new LightProbe();
/* how much mist lies on the river: round sunrise and sunset, blown and washed away by wind and rain */
export const vlyMistAt=(hour,wx={},eve=1/* how much of it there is in the evening */,all=0/* and at every hour */)=>{const h=((hour%24)+24)%24,b=(m,w)=>Math.max(0,1-Math.abs(h-m)/w),k=Math.max(all,sm(0,.55,b(6.4,2.6)),eve*sm(0,.55,b(18.6,2.2)));return k*(1-.75*Math.min(1,wx.rain||0))*(1-.45*Math.max(0,Math.min(1,(wx.wind===undefined?.3:wx.wind)-.3)))*(1-.5*Math.min(1,wx.snow||0))};
/* a picture of the stage with one point a tile: red on the river, fading softly off it; green all of the river and one tile round it. Made once */
export function vlyNear(st,wide=3){const {MW,MH,T,map,ground}=st;let a=Float32Array.from(map,(m,i)=>!m&&ground&&(ground[i]===3||ground[i]===4)?1:0);const w=a,at=(x,y)=>x<0||y<0||x>=MW||y>=MH?0:w[y*MW+x];for(let k=0;k<wide;k++){const b=new Float32Array(a.length);for(let y=0;y<MH;y++)for(let x=0;x<MW;x++){let s=0;for(let j=-1;j<=1;j++)for(let i=-1;i<=1;i++)s+=a[Math.max(0,Math.min(MH-1,y+j))*MW+Math.max(0,Math.min(MW-1,x+i))];b[y*MW+x]=s/9}a=b}
  const px=new Uint8Array(MW*MH*4);for(let i=0;i<a.length;i++){px[i*4]=255*Math.min(1,a[i]*1.25);let n=0;for(let j=-1;j<=1;j++)for(let q=-1;q<=1;q++)n=Math.max(n,at(i%MW+q,(i/MW|0)+j));px[i*4+1]=255*n}const t=new DataTexture(px,MW,MH,RGBAFormat,UnsignedByteType);t.magFilter=t.minFilter=LinearFilter;t.needsUpdate=true;t.userData={w:MW*T,h:MH*T};return t}
const WHITE=new DataTexture(new Uint8Array(4),1,1);WHITE.needsUpdate=true;
export function vlyUniforms(V,st,mask){const c=k=>({value:new Color(V[k])}),c4=q=>{const k=new Color(q?q[0]:'#000');return{value:new Vector4(k.r,k.g,k.b,q?q[1]:0)}},F=st.fall,T=st.T;return{uVKind:{value:new Vector4(V.bare===undefined?1.3:V.bare,V.mossy||1,V.mud||0,V.ash||0)},uVLeaf:c4(V.leaf),uVSand:c4(V.sand),uVEdge:c4(V.river.edge),uVCliff:{value:new Vector2(F?(F.cliff+2)*T:0,0)},uVRock:c('rock'),uVRock2:c('rock2'),uVMoss:c('moss'),uVScree:c('scree'),uVNeedle:c('needle'),uVSnow:{value:new Vector2(...V.snow)},uVSw:{value:new Vector3(...V.river.swallow)},uVDp:{value:new Color(V.river.deep)},uVSh:{value:new Color(V.river.shoal)},uVNear:{value:vlyNear(st)},uVWt:{value:new Vector4(V.river.metre,V.river.nets,V.river.foam,.9)},uVCut:VLY_CUT,
  uVFall:{value:F?new Vector4((F.x+.5)*T,(F.face+1)*T,260,1):new Vector4(0,0,1,0)},uVMask:{value:mask?mask.tex:WHITE},uVSize:{value:mask?new Vector2(1/(st.MW*T),1/(st.MH*T)):new Vector2()}}}

/* ---- rain wears the land down (the prompt's code 6): high in metres, w by h points, one every step metres; answers where it is worn and where silt lies, 0 to 1 ---- */
export function vlyErode(high,w,h,{seed=1,step=1,drops=w*h*1.2,long=34,deep=step*1.5,free=()=>1}={}){
  const was=Float32Array.from(high);let s=seed>>>0;const rnd=()=>{s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
  const worn=new Float32Array(w*h),silt=new Float32Array(w*h),may=new Float32Array(w*h);for(let i=0;i<w*h;i++){const x=i%w,y=i/w|0;may[i]=x<2||y<2||x>w-3||y>h-3?0:free(i)}
  const put1=(k,q,much,map)=>{const m=much*q*may[k];if(!m)return;const room=1-Math.sign(m)*(high[k]-was[k])/deep;high[k]+=m*Math.min(1,room);map[k]+=Math.abs(m)},put=(i,u,v,m,map)=>{put1(i,(1-u)*(1-v),m,map);put1(i+1,u*(1-v),m,map);put1(i+w,(1-u)*v,m,map);put1(i+w+1,u*v,m,map)};
  for(let n=0;n<drops;n++){let x=1+rnd()*(w-3),y=1+rnd()*(h-3),dx=0,dy=0,speed=1,water=1,load=0;
    for(let k=0;k<long;k++){const xi=x|0,yi=y|0,i=yi*w+xi,u=x-xi,v=y-yi,a=high[i],b=high[i+1],c=high[i+w],d=high[i+w+1],gx=(b-a)*(1-v)+(d-c)*v,gy=(c-a)*(1-u)+(d-b)*u,z=a*(1-u)*(1-v)+b*u*(1-v)+c*(1-u)*v+d*u*v;
      dx=dx*.1-gx*.9;dy=dy*.1-gy*.9;const l=Math.hypot(dx,dy);if(l<1e-6)break;dx/=l;dy/=l;x+=dx;y+=dy;if(x<1||y<1||x>=w-2||y>=h-2)break;
      const j=(y|0)*w+(x|0),p=x-(x|0),q=y-(y|0),fall=high[j]*(1-p)*(1-q)+high[j+1]*p*(1-q)+high[j+w]*(1-p)*q+high[j+w+1]*p*q-z,can=Math.max(-fall,.01*step)*speed*water*4;
      if(load>can||fall>0){const much=fall>0?Math.min(fall,load):(load-can)*.3;load-=much;put(i,u,v,much,silt)}else{const much=Math.min((can-load)*.3,-fall);load+=much;put(i,u,v,-much,worn)}
      speed=Math.sqrt(Math.max(speed*speed-fall/step*1.5,.01));water*=.97}}
  const by=high.map((v,i)=>v-was[i]);for(let y=1;y<h-1;y++)for(let x=1;x<w-1;x++){const i=y*w+x;if(may[i])high[i]=was[i]+may[i]*(by[i]*4+(by[i-1]+by[i+1]+by[i-w]+by[i+w])*2+by[i-w-1]+by[i-w+1]+by[i+w-1]+by[i+w+1])/16}
  for(const m of[worn,silt]){const l=Float32Array.from(m).sort(),most=l[l.length*.98|0]||1;for(let i=0;i<m.length;i++)m[i]=Math.min(1,m[i]/most)}
  return{worn,silt}}

/* ---- where stones, needles and gullies lie on the open ground: M points a tile, 0 to 255. Worked out from the map alone, so the same stage always looks the same.
   at(x,y): [stones, needles, gullies, damp], 0 to 1 each ---- */
export function vlyMask(st,shape,noise,V,light){const {MW,MH,T,map}=st,gnd=st.ground||[],M=light?2:4,w=MW*M,h=MH*M,px=new Uint8Array(w*h*4),f=shape.field,A=st.low;
  // the rain runs over a copy of the heights: only its colours are kept, nobody's ground moves
  const E=light?1:2,ew=MW*E,eh=MH*E,H=new Float32Array(ew*eh);for(let j=0;j<eh;j++)for(let i=0;i<ew;i++){const x=(i+.5)*T/E,y=(j+.5)*T/E;H[j*ew+i]=Math.max(f.z(x,y),shape.height(x,y))/40}
  const R=vlyErode(H,ew,eh,{seed:(st.stage||1)*7919+MW,step:T/E/40,drops:ew*eh*(light?.5:.9),deep:.8});
  const bil=(m,x,y)=>{const X=Math.max(0,Math.min(ew-1.001,x/T*E-.5)),Y=Math.max(0,Math.min(eh-1.001,y/T*E-.5)),i=X|0,j=Y|0,a=X-i,b=Y-j,k=j*ew+i;return(m[k]*(1-a)+m[k+1]*a)*(1-b)+(m[k+ew]*(1-a)+m[k+ew+1]*a)*b};
  const ND=new Float32Array(w*h);for(const p of st.props||[])if(p.t==='tree'){const r=78*M/T,cx=p.x/T*M-.5,cy=p.y/T*M-.5;for(let j=Math.max(0,Math.ceil(cy-r));j<=Math.min(h-1,cy+r);j++)for(let i=Math.max(0,Math.ceil(cx-r));i<=Math.min(w-1,cx+r);i++){const k=1-Math.hypot(i-cx,j-cy)/r;if(k>0)ND[j*w+i]=Math.min(1,ND[j*w+i]+k*1.5)}}
  for(let j=0;j<h;j++)for(let i=0;i<w;i++){const x=(i+.5)*T/M,y=(j+.5)*T/M,t=(y/T|0)*MW+(x/T|0),o=(j*w+i)*4;if(map[t]){px[o]=230*sm(.25,.55,noise(x/46+21,y/46+5))*Math.min(1,(V.stones||1)*2.9);px[o+1]=150;continue}
    const m=shape.mass(x,y),arena=A&&Math.hypot(x-A.x,y-A.y)<A.r+280,n=noise(x/46+21,y/46+5),n2=noise(x/15+3,y/15+61),sl=bil(R.silt,x,y),wr=bil(R.worn,x,y),foot=sm(.035,.16,m+(n2-.5)*.05);
    px[o]=255*Math.min(1,Math.max(foot*(.35+.65*sm(.3,.55,n))*(V.stones||1),sm(.5,.9,sl)*sm(.35,.6,n)*.8))*(arena?.4:1);
    px[o+1]=255*Math.min(1,Math.max(ND[j*w+i]*sm(.2,.5,n2+.15),sm(.01,.06,m)*sm(.5,.35,n)*.8,V.hollow?sm(.5,-4.5,f.z(x,y)-(st.hills?st.hills(x,y):0))*.85*sm(.2,.5,n2+.2):0));
    px[o+2]=255*sm(.3,.8,wr+(n2-.5)*.25)*(arena?.3:.9);px[o+3]=255*sm(6,-3,f.z(x,y)-f.water-8)}
  const tex=new DataTexture(px,w,h,RGBAFormat,UnsignedByteType);tex.magFilter=tex.minFilter=LinearFilter;tex.needsUpdate=true;
  const at=(x,y)=>{const i=Math.max(0,Math.min(w-1,x/T*M|0)),j=Math.max(0,Math.min(h-1,y/T*M|0)),o=(j*w+i)*4;return[px[o]/255,px[o+1]/255,px[o+2]/255,px[o+3]/255]};
  return{tex,px,w,h,at,dispose:()=>tex.dispose()}}

/* ---- what grows and lies in the new land. put(kind,x,y,variant,options) is landItems's own. Tall trees, boulders and logs only on tiles nobody can walk on; on open ground nothing
   higher than a knee, and nothing on paths, in water, at doors or beside pieces (free) ---- */
export function vlyPlants(st,V,shape,put,{noise,light,free}){const {map,MW,MH,T}=st,gnd=st.ground||[],A=st.low,S=(st.stage||1)*131,open=(x,y)=>x>=0&&y>=0&&x<MW&&y<MH&&!map[y*MW+x],F=st.fall,
    K=V.tall||'vfir',RR={vleaf:[32,22,10],vcyp:[13,10,7],vwil:[31,21,10],vsnag:[14,10,6],vroot:[30,20,10],vcap:[34,23,10],vthorn:[25,17,8],vspire:[17,12,6]}[K]||[21,15,9],BROAD=K==='vleaf'||K==='vwil'||K==='vroot'||K==='vcap'||K==='vthorn',WZ=shape.field?shape.field.water:0,MID=V.mid||VLY_MID,FT=V.foot,arena=(x,y)=>A&&Math.hypot(x-A.x,y-A.y)<A.r+320,low=(x,y,r)=>{let z=1e9;for(const [a,b] of [[0,0],[r,0],[-r,0],[0,r],[0,-r]])z=Math.min(z,shape.height(x+a,y+b));return z};
  for(let ty=0;ty<MH;ty++)for(let tx=0;tx<MW;tx++){const r=k=>hash(tx,ty,S+k),x=(tx+.12+.76*r(1))*T,y=(ty+.12+.76*r(2))*T,v=(r(3)*3)|0;if(arena(x,y))continue;
    if(map[ty*MW+tx]){let d=3;for(let q=1;q<3&&d===3;q++)for(let j=-q;j<=q&&d===3;j++)for(let i=-q;i<=q;i++)if(open(tx+i,ty+j)){d=q;break}
      const wood=noise(x/210+17,y/210+43)*.75+noise(x/80+5,y/80+9)*.25,thick=sm(.36,.56,wood),z=low(x,y,7),grad=Math.hypot(shape.height(x+10,y)-shape.height(x-10,y),shape.height(x,y+10)-shape.height(x,y-10))/20;
      // the firs: old ones in the thick of the wood, younger toward its edge, each among others of other ages
      if(z>1&&r(4)<V.wood*thick*(light?.3:1)*(d===1?.35:1)*(grad>1.6?.25:1)){const a=r(5)+(d-2)*.18+(wood-.5)*.5,k=a>.52&&(!BROAD||d>1)/* a wide crown stays off the way */?0:a>.22?1:2;put('tree',x,y,k,{k:K,hill:1,z:z-2.5,sc:.82+.42*r(6),rr:RR[k]})}
      if(light){if(d===1&&r(7)<.07)put('vboulder',x,y,v,{z:z-4,sc:.5+.4*r(8)});continue}
      const e=(d<3?1:.3)*(1-.5*thick*(d>2?1:0)),u=r(9),px=(tx+.15+.7*r(10))*T,py=(ty+.15+.7*r(11))*T,pz=low(px,py,6);if(pz<1)continue;let q=u/e;
      for(const [t,c0] of MID){const c=t==='vboulder'&&grad>.5?c0*2.2222222222222223:c0,o=t==='tree'?{k:K,hill:1,z:pz-1.5,sc:.6+.5*r(12),rr:8}:t==='vboulder'?{z:pz-5,sc:.55+.6*r(12)*r(13)}:t==='shrub'?{z:pz-1,sc:.7+.5*r(12)}:t==='stump'?{z:pz-1,sc:.8+.4*r(12)}:t==='vlog'?{z:pz-.5,sc:.9+.4*r(12)}:t==='vscree'?{z:pz-.8,sc:.9+.6*r(12)}:{z:pz-.6,sc:.8+.4*r(12)};if(q<c){if((t==='vlog'||t==='column'||t==='gear'||t==='stone'||t==='varch')&&grad>.45)break;put(t,px,py,t==='tree'?2:v,o);break}q-=c}
      continue}
    // belts along still water: sedge where it is shallow, its tips no higher than a knee over the water, and lilies lying on it farther out
    if(V.belt&&gnd[ty*MW+tx]===3&&!light&&free(x,y)){const dp=WZ-shape.field.z(x,y),n=noise(x/95+13,y/95+27);if(dp>.5&&dp<9){for(let k=0;k<2;k++)if(r(14+k)<.75*sm(.36,.56,n)){const X=(tx+r(20+k))*T,Y=(ty+r(22+k))*T,d=WZ-shape.field.z(X,Y);if(d>0&&d<9)put('vsedge',X,Y,(v+k)%3,{z:WZ-3,sc:.75+.35*r(24+k)})}}else if(dp>=7&&r(16)<.3*sm(.42,.6,n))put('lily',x,y,v,{sc:.7+.5*r(17)});continue}
    if((gnd[ty*MW+tx]||0)!==0||light||!free(x,y))continue;const m=shape.mass(x,y),n=noise(x/60+31,y/60+12);
    if(V.drift&&m<=.02){const q=V.drift[1]*sm(.5,.66,noise(x/170+51,y/110+23));for(let k=0;k<2;k++)if(r(26+k)<q)put(V.drift[0],(tx+.1+.8*r(28+k))*T,(ty+.1+.8*r(30+k))*T,(v+k)%3,{sc:.55+.35*r(32+k)});if(q>.1)continue}
    // the foot of the rock: small stones close to it, ferns and a low shrub between them. Nothing here is higher than a knee
    if(FT){if(m>.02){let q=r(14)/(.35+.65*sm(.02,.1,m));for(const [t,c] of FT){if(q<c){put(t,x,y,v,{sc:t==='vscree'?.5+.45*r(15):t==='leafpile'?.55+.35*r(15):t==='vsedge'?.65+.3*r(15):t==='mush'?.5+.3*r(15):.5+.35*r(15)});break}q-=c}}else if(r(16)<.05*sm(.5,.7,n))put('fern',x,y,v,{sc:.5+.35*r(15)})}
    else if(m>.02){if(r(14)<.72*sm(.02,.1,m)*sm(.25,.45,n)+.1)put('vscree',x,y,v,{sc:.5+.45*r(15)});else if(r(16)<.3)put('fern',x,y,v,{sc:.55+.35*r(15)})}
    else if(r(16)<.05*sm(.5,.7,n))put('fern',x,y,v,{sc:.5+.35*r(15)})}}
