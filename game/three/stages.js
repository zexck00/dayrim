/* The look of each of the 10 stages: colour grade, light, vegetation kit, scattered extras, water, weather.
   Pure data (no Three.js), so the tests can check that every stage is complete.
   Colours are DAYRIM-64 entries so the palette pass keeps them exact.
   far (optional, Phase 14, 2026-12-20): the far view from the look sheet (FAR_DEF in sky.js says what each number does); back: the colour of
   the far ranges. Stages 6 to 10 got theirs in Phase 15.
   water.fall (optional): the falling water's foam, when the river's foam is too strong for a whole fall (Stage 5). fallGlow (optional,
   [colour, strength]): a shimmer of the fall's own light, seen in any light (Stage 8's crystal fall). Both Phase 20, 2026-12-20. */
export const THEME_KEYS=['n','grade','sat','lift','ink','sun','sky','gnd','tree','trees','canopy','trunk','shrub','grass','flower','extras','water','weather','glow'];

export const STAGE_THEMES=[
  {n:'Sunrise Hollow',grade:[1.025,1,0.96],sat:1.05,lift:[0,0,0],ink:'#1a1626',sun:'#fff6c0',sky:'#f8f4e4',gnd:'#c8c4b0',
    tree:'oak',trees:[['oak',4],['birch',2],['bloom',2],['poplar',2],['maple',2],['sapling',1]],canopy:['#1f3e2a','#2a5f38','#2f7a3f'],trunk:'#4a3524',shrub:['#3e6a48','#2f6a60','#20504c'],grass:['#a8d060','#90e040','#e8c95c'],flower:['#f0e070','#f08ab0','#e8e4d0'],
    extras:[['stone',14],['flowerbed',30]],water:{deep:'#3d7486',shallow:'#4a879a',foam:'#e8e4d0',hi:'#a8dce4'},weather:'butterflies',glow:'#fff6c0',
    far:{hill:1,peak:.7,haze:.05,woods:1,giant:1,shape:0,back:'#4a879a'}},
  {n:'Noonshade Thicket',grade:[1,1.015,0.97],sat:1.03,lift:[0,0,0],ink:'#1a1626',sun:'#f8f4e4',sky:'#f8f4e4',gnd:'#9c8e70',
    tree:'pine',trees:[['pine',4],['fir',3],['oak',2],['birch',2],['twist',1],['sapling',1]],canopy:['#1f3e2a','#20504c','#2a5f38'],trunk:'#5c4c3c',shrub:['#3e6a48','#2f6a60','#7a7038'],grass:['#a8d060','#e8c95c','#90e040'],flower:['#f0e070','#f0a040','#f8f4e4'],
    extras:[['stump',20],['fernbed',30]],water:{deep:'#3d7486',shallow:'#6aa8c8',foam:'#f8f4e4',hi:'#a8dce4'},weather:'pollen',glow:'#fff6c0',
    far:{hill:1.15,peak:1,snow:1,woods:1.3,giant:3,shape:4,back:'#2c4470'}},
  {n:'Duskwater Fen',grade:[1.04,0.965,0.93],sat:.95,lift:[.02,0,0],ink:'#2a2438',sun:'#e8c95c',sky:'#70c0a8',gnd:'#3e6a48',
    tree:'willow',trees:[['willow',4],['mangrove',3],['cypress',2],['dead',1],['poplar',2]],canopy:['#5a9a48','#4f8a3f','#7a7038'],trunk:'#4a3524',shrub:['#20504c','#1f3e2a','#2c4470'],grass:['#a8d060','#70c0a8','#e8c95c'],flower:['#9a7ad8','#70c0a8','#f0e070'],
    extras:[['reed',90],['lily',60],['stump',10]],water:{deep:'#20504c',shallow:'#2f6a60',foam:'#70c0a8',hi:'#a8dce4'},weather:'fireflies',glow:'#f0e070',
    far:{hill:.5,peak:0,haze:.35,woods:.4,giant:5,shape:1,back:'#2f6a60'}},
  {n:'Webbed Barrow',grade:[0.95,0.975,1.04],sat:.72,lift:[0,0,.02],ink:'#0d0b14',sun:'#a8dce4',sky:'#8a8678',gnd:'#4e4a5a',
    tree:'dead',trees:[['dead',4],['twist',3],['thorn',2],['root',1],['birch',1]],canopy:['#5c4c3c','#4a3524','#6a6574'],trunk:'#4a3524',shrub:['#6a6574','#5c4c3c','#4e4a5a'],grass:['#8a8678','#3e6a48','#c8c4b0'],flower:['#9a7ad8','#e8e4d0','#a8dce4'],
    extras:[['stone',40],['mound',18],['web',22],['bones',16]],water:{deep:'#1c2a4a',shallow:'#2c4470',foam:'#c8c4b0',hi:'#6aa8c8'},weather:'dust',glow:'#a8dce4',
    far:{hill:.7,peak:0,haze:.3,woods:0,giant:6,shape:3,back:'#6a6574'}},
  {n:'Sporefall Marsh',grade:[1,1.03,0.93],sat:1,lift:[0,.01,0],ink:'#1a1626',sun:'#a8d060',sky:'#c8c4b0',gnd:'#7a7038',
    tree:'shroom',trees:[['shroom',4],['stalk',3],['willow',2],['mangrove',2],['dead',1]],canopy:['#9a7ad8','#c25a66','#f0a040'],trunk:'#e8e4d0',shrub:['#7a7038','#6a4c9a','#8a7650'],grass:['#90e040','#a8d060','#70e0c0'],flower:['#90e040','#c080ff','#f0a040'],
    extras:[['glowshroom',70],['reed',40]],water:{deep:'#7a7038',shallow:'#a8d060',foam:'#90e040',fall:'#e8e4d0',hi:'#f0e070'},weather:'spores',glow:'#90e040',
    far:{hill:.8,peak:.15,haze:.2,woods:.5,giant:6,shape:2,back:'#7a7038'}},
  {n:'Ruined Vale',grade:[1.01,0.995,0.97],sat:.88,lift:[0,0,0],ink:'#1a1626',sun:'#fff6c0',sky:'#e8e4d0',gnd:'#8a8678',
    tree:'cypress',trees:[['cypress',4],['poplar',2],['oak',2],['pine',2],['twist',2],['bloom',1]],canopy:['#1f3e2a','#2a5f38','#20504c'],trunk:'#4a3524',shrub:['#3e6a48','#2f6a60','#7a7038'],grass:['#a8d060','#e8c95c','#c8c4b0'],flower:['#e8e4d0','#f08ab0','#f0e070'],
    extras:[['column',34],['rubble',40],['ivy',20]],water:{deep:'#3d7486',shallow:'#4a879a',foam:'#e8e4d0',hi:'#a8dce4'},weather:'leaves',glow:'#fff6c0',
    far:{hill:1,peak:.6,haze:.05,woods:.8,giant:4,shape:5,back:'#4a879a'}},
  {n:'Rustleaf Woods',grade:[1.05,0.99,0.92],sat:1.02,lift:[.01,0,0],ink:'#2a211a',sun:'#f2c9a0',sky:'#f0e070',gnd:'#a8682a',
    tree:'maple',trees:[['maple',4],['oak',2],['birch',2],['poplar',2],['bloom',1],['sapling',1]],canopy:['#a8302a','#c88a30','#f0a040'],trunk:'#e8e4d0',shrub:['#3e6a48','#a8682a','#2f6a60'],grass:['#a8d060','#e8c95c','#5a9a48'],flower:['#e8463f','#f0a040','#f0e070'],
    extras:[['leafpile',50],['gear',16],['stump',14]],water:{deep:'#3d7486',shallow:'#4a879a',foam:'#f0e070',hi:'#a8dce4'},weather:'autumn',glow:'#f0a040',
    far:{hill:.9,peak:.3,haze:.1,woods:1,giant:2,shape:0,back:'#a8682a'}},
  {n:'Midnight Warrens',grade:[0.92,0.96,1.08],sat:.85,lift:[0,0,.03],ink:'#0d0b14',sun:'#6aa8c8',sky:'#2c4470',gnd:'#2a2438',
    tree:'root',trees:[['root',4],['crystal',3],['stalk',2],['dead',1],['twist',1]],canopy:['#2c4470','#3d7486','#20504c'],trunk:'#2a211a',shrub:['#1c2a4a','#20504c','#2c2448'],grass:['#3a8a7a','#70c0a8','#4a879a'],flower:['#70c0a8','#6aa8c8','#9a7ad8'],
    extras:[['crystal',46],['burrow',16],['stone',18]],water:{deep:'#1c2a4a',shallow:'#2c4470',foam:'#a8dce4',hi:'#6aa8c8'},weather:'mist',glow:'#70c0a8',fallGlow:['#a8dce4',.55],
    far:{hill:.85,peak:.25,haze:.2,woods:.6,giant:0,shape:0,back:'#2c4470'}},
  {n:'Blightmoor',grade:[1,0.94,1.05],sat:.9,lift:[.01,0,.02],ink:'#0d0b14',sun:'#9a7ad8',sky:'#6a4c9a',gnd:'#3a2f5a',
    tree:'thorn',trees:[['thorn',4],['dead',2],['twist',2],['ashen',2],['root',1]],canopy:['#6a4c9a','#9a7ad8','#4c3a70'],trunk:'#2a2438',shrub:['#2c2448','#3a1418','#2a2438'],grass:['#8a8678','#9a7ad8','#6a6574'],flower:['#c080ff','#ff70a0','#70e0c0'],
    extras:[['voidpool',22],['thornbush',40],['bones',14]],water:{deep:'#2c2448',shallow:'#3a2f5a',foam:'#c080ff',hi:'#9a7ad8'},weather:'ash',glow:'#c080ff',
    far:{hill:.95,peak:1,haze:.1,woods:.2,giant:1,shape:6,back:'#3a2f5a'}},
  {n:'The Last Night',grade:[1.03,0.92,0.92],sat:.78,lift:[.03,0,0],ink:'#0d0b14',sun:'#ff6a5f',sky:'#3a1418',gnd:'#1a1626',
    tree:'spire',trees:[['spire',4],['ashen',3],['thorn',2],['dead',1],['crystal',1]],canopy:['#1a1626','#2a2438','#3b3350'],trunk:'#0d0b14',shrub:['#3a1418','#6e1219','#2a2438'],grass:['#6a6574','#8a8678','#a8302a'],flower:['#e8463f','#ff6a5f','#f0a040'],
    extras:[['lava',34],['spike',30],['bones',16]],water:{deep:'#1c2a4a',shallow:'#2c4470',foam:'#c8c4b0',hi:'#ff6a5f'},weather:'embers',glow:'#e8463f',
    far:{hill:1.1,peak:1,haze:.15,woods:0,giant:1,shape:6,fire:1,back:'#2a2438'}}
];
/* Story chapters use the stage whose ground matches their biome */
export function themeFor(stage,story,biome){
  if(!story)return STAGE_THEMES[Math.max(0,Math.min(9,(stage||1)-1))];
  return STAGE_THEMES[[0,1,2,3,6,8][biome]??0];
}
