/* Each stage's own land (LOOK_SHEET.md, "Land"; Z-231, 2026-12-22), by the theme's tree. Drawing only: what blocks and what does not is the map's.
   rise(x,y,d,h): how much higher than its rim the solid land goes on inside, in units, at d tiles from its edge (0 on the outermost tiles, so
   a wall's edge stays as tall as it was); h: land.js's own {noise,lumps}. It climbs with d, so no wall hides more of the ground behind it.
   g, the roll of the open ground: hill and hollow (shares of a cliff's height, as RELIEF), scale (how wide the rises are), share (how much of
   the ground rises and sinks), edge (how soft their sides are), turn and stretch (rises drawn out one way), step (ledges).
   out: how much bare rock shows where the leafy land is steep; crag: rocks standing on it, chance a tile; surf: what lies on the ground
   (land.js groundPicture). The hills everybody can climb are the rules' own: HILL_LOOK in src/game.js. */
const S=(a,b,x)=>{const t=Math.max(0,Math.min(1,(x-a)/(b-a)));return t*t*(3-2*t)};
const hash=(x,y)=>{let h=Math.imul(x|0,374761393)+Math.imul(y|0,668265263)|0;h=Math.imul(h^h>>>13,1274126177);return((h^h>>>16)>>>0)/4294967296};
/* long crests, 1 along the top and 0 in the valleys: w apart, drawn out k times along the way a */
const ridge=(N,x,y,w,k,a)=>{const c=Math.cos(a),s=Math.sin(a),u=(-x*s+y*c)/w,v=(x*c+y*s)/(w*k);return 1-Math.abs(2*(N(u+5.3,v+2.1)*.8+N(u*2.3+9,v*2.3+4)*.2)-1)};
/* broken plates about s wide: [the plate's own number 0..1, how far the point is from its edge in units] */
export function plates(x,y,s){const X=x/s,Y=y/s,xi=Math.floor(X),yi=Math.floor(Y);let a=9,b=9,id=0;for(let j=-1;j<=1;j++)for(let i=-1;i<=1;i++){const cx=xi+i,cy=yi+j,d=Math.hypot(cx+.12+.76*hash(cx,cy+7)-X,cy+.12+.76*hash(cx+91,cy-13)-Y);if(d<a){b=a;a=d;id=hash(cx+17,cy+5)}else if(d<b)b=d}return[id,(b-a)*s*.5]}
export const LAND_SHAPE={
  // soft rolling hills that blend into the meadow
  oak:{rise:(x,y,d,h)=>Math.min(d*9,34)*(.45+.55*h.noise(x/240+3,y/240)),g:{edge:.075,scale:460}},
  // steep forested ridges and narrow valleys, with rock showing
  pine:{rise:(x,y,d,h)=>Math.min(d*20,78)*(.2+.8*ridge(h.noise,x,y,170,3,1.1)),g:{hill:.28,hollow:.24,scale:300,turn:1.1,stretch:3},out:1,crag:.14},
  // flat and low, with grassy hummocks
  willow:{rise:(x,y,d,h)=>-5+Math.min(d*5,9)*h.lumps(x,y,90),g:{hill:.15,hollow:.22,scale:150,share:.24}},
  // rounded burial mounds, deep hollows between them
  dead:{rise:(x,y,d,h)=>Math.min(d*18,44)*h.lumps(x,y,190),g:{hill:.27,hollow:.3,scale:260,edge:.06}},
  // many small soft rises
  shroom:{rise:(x,y,d,h)=>Math.min(d*14,20)*h.lumps(x,y,85),g:{hill:.22,scale:170,share:.3,edge:.06}},
  // terraces
  cypress:{rise:(x,y,d,h)=>{const t=Math.min(d*13,56)*(.55+.6*h.noise(x/260+7,y/260))/13,k=Math.floor(t);return 13*(k+S(.6,1,t-k))},g:{hill:.28,hollow:.18,scale:360,edge:.09,step:3},out:.6,surf:'slabs'},
  // gentle slopes and wide hollows under leaf litter
  maple:{rise:(x,y,d,h)=>Math.min(d*7,46)*(.5+.5*h.noise(x/300+1,y/300)),g:{hill:.2,hollow:.29,scale:600,edge:.11},surf:'litter'},
  // low mossy hills, hollows
  root:{rise:(x,y,d,h)=>-4+Math.min(d*9,18)*h.lumps(x,y,120),g:{hill:.16,hollow:.32,scale:230,share:.25}},
  // long low ridges and boggy hollows
  thorn:{rise:(x,y,d,h)=>Math.min(d*14,34)*ridge(h.noise,x,y,150,5,.2),g:{hill:.25,hollow:.28,scale:210,turn:.2,stretch:4.5},surf:'heather'},
  // black rock broken into cliffs
  spire:{rise:(x,y,d)=>{const [n,e]=plates(x,y,105);return Math.min(d*26,66)*(.12+.88*n)*(.35+.65*S(1,8,e))},g:{hill:.27,hollow:.27,scale:260,edge:.012},surf:'cracks'}
};
export const landLook=th=>LAND_SHAPE[th.tree]||LAND_SHAPE.oak;
