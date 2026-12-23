/* How each stage's clear water looks (GRAPHIC_UP_PLAN Phase 7, from the look sheet of 2026-12-17), keyed by the stage's tree.
   sand, peb, weed: the bed's sand, its pebbles and stones, and its water weed. abs: what the water does to the colour of what lies
   deep in it (the bed, stones, fish), a little in the shallows and more in the middle. caus: how strongly the light ripples over the
   bed. flow: how fast the river runs. float: what drifts on top (spores, red leaves) and how much. bed: the stage's own things lying
   under the water. fish: the small fish, in shoals, and the large ones; c: their colours, len: their length, pat: their markings
   (scale: a darker back; spots; koi: patches of the colours; whisker: barbels), glow: they light up, eel: long and thin, speed: how fast
   they swim against the others. Drawing only: the rules never see any of it. */
export const RIVER_LOOK={
  oak:{sand:'#cdb98e',peb:['#ddd5c2','#b4a993','#8d8577'],weed:'#4e7c36',abs:'#78b4d4',caus:.5,flow:1,
    fish:{small:{c:['#dfe6ea','#b8c4cc'],len:6,shoals:8,n:[7,11]},big:{c:['#f0b040','#e48c2c','#f7d47c'],len:26,n:7,pat:'scale'}}},
  pine:{sand:'#8e8a80',peb:['#8a8a88','#6c6c6e','#a6a49e'],weed:'#3c5a38',abs:'#7cc0d4',caus:.45,flow:1.9,
    fish:{small:{c:['#c4bca4','#9a9280'],len:5,shoals:9,n:[6,10],speed:1.3},big:{c:['#8a6a44','#a07c50'],len:22,n:6,pat:'spots',speed:1.5}}},
  willow:{sand:'#5c5036',peb:['#6a5a40','#4c4030','#7c6c4e'],weed:'#3e6030',abs:'#9cc89a',caus:.3,flow:.35,bed:['log'],
    fish:{small:{c:['#b4b49a','#8c8c72'],len:5,shoals:8,n:[6,10]},big:{c:['#4a4834','#5c583e'],len:32,n:5,pat:'whisker',speed:.6}}},
  dead:{sand:'#4c4c54',peb:['#3a3a44','#56565e','#2c2c34'],weed:'#38483a',abs:'#7aa0d0',caus:.35,flow:.8,bed:['bones'],
    fish:{small:{c:['#d8dcd8','#b8bcb8'],len:5,shoals:5,n:[5,8],speed:.7},big:{c:['#ccd0c8','#b0b4ac'],len:24,n:5,speed:.5}}},
  shroom:{sand:'#c4823c',peb:['#7a8a3a','#a86c30','#5c6e30'],weed:'#6a8c2a',abs:'#d8eb8c',caus:.4,flow:.7,float:['#e0f080',.22],
    fish:{small:{c:['#b8f060','#d0ff80'],len:5,shoals:8,n:[6,10],glow:1},big:{c:['#c89048','#a8743a'],len:24,n:6,pat:'spots',speed:.7}}},
  cypress:{sand:'#b6ae9a',peb:['#a49c88','#c6beaa','#8a8474'],weed:'#4a6a3a',abs:'#7cc4e8',caus:.5,flow:1,bed:['cobble','rubble'],
    fish:{small:{c:['#c8d8e8','#a4b8cc'],len:6,shoals:8,n:[7,11]},big:{c:['#8aa0b8','#6e8498'],len:24,n:6,pat:'scale'}}},
  maple:{sand:'#8a6a48',peb:['#7a5a3a','#9c7c56','#5e4630'],weed:'#5a6a2a',abs:'#b8d8c0',caus:.45,flow:1,float:['#c8402a',.3],bed:['leafpile'],
    fish:{small:{c:['#f08a30','#f4b060'],len:6,shoals:7,n:[6,10]},big:{c:['#f07a20','#f4efe6','#e85a1a'],len:26,n:7,pat:'koi'}}},
  root:{sand:'#1e2638',peb:['#2a3450','#3a4868','#18202e'],weed:'#1e4a46',abs:'#5a7cc0',caus:.2,flow:.6,bed:['crystal'],
    fish:{small:{c:['#70e0d0','#a0fff0'],len:5,shoals:9,n:[6,10],glow:1},big:{c:['#2a3a5a','#3a4c6c'],len:24,n:4,pat:'scale'}}},
  thorn:{sand:'#a8a0b2',peb:['#c4bccc','#9890a4','#b4aac0'],weed:'#3a5a3a',abs:'#b0a0e8',caus:.4,flow:.8,
    fish:{small:{c:['#b0a0c8','#9488ac'],len:5,shoals:3,n:[5,8]},big:{c:['#2a2430','#3a3040'],len:34,n:6,eel:1,speed:.8}}},
  spire:{sand:'#1c1a1e',peb:['#0e0d10','#2a2628','#3c3638'],weed:'#2e4a2e',abs:'#8090c8',caus:.3,flow:.9,
    fish:{small:{c:['#a07070','#806060'],len:5,shoals:3,n:[4,7]},big:{c:['#3a3438','#4c4448'],len:34,n:5,pat:'scale',speed:.5}}}};
export const riverLook=th=>RIVER_LOOK[th&&th.tree]||RIVER_LOOK.oak;
/* How deep the water is, in units at k3 = 1: shelf at the bank, mid a couple of tiles out, deep in the middle of a wide lake
   (reach: the tiles from the shore where shelf ends and mid is reached, then where mid ends and deep is reached); lump: how uneven the bed is */
export const DEPTH={shelf:4,mid:15,deep:22,reach:[.5,2.4,3.5,7],lump:3};
/* For every water tile, how many tiles it lies from the nearest dry one (two sweeps; past the map's edge counts as more water) */
export function shoreDistance(wet,MW,MH){const D=new Float32Array(MW*MH),S=Math.SQRT2,g=(x,y)=>x<0||y<0||x>=MW||y>=MH?1e9:D[y*MW+x];
  for(let i=0;i<D.length;i++)D[i]=wet[i]?1e9:0;
  for(let y=0;y<MH;y++)for(let x=0;x<MW;x++){const i=y*MW+x;if(D[i])D[i]=Math.min(D[i],g(x-1,y)+1,g(x,y-1)+1,g(x-1,y-1)+S,g(x+1,y-1)+S)}
  for(let y=MH-1;y>=0;y--)for(let x=MW-1;x>=0;x--){const i=y*MW+x;if(D[i])D[i]=Math.min(D[i],g(x+1,y)+1,g(x,y+1)+1,g(x+1,y+1)+S,g(x-1,y+1)+S)}
  for(let i=0;i<D.length;i++)if(D[i]>60)D[i]=60;return D}
