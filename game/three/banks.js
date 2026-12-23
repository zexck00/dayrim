/* The living banks of the dark stages (LOOK_SHEET.md; Z-230, 2026-12-22). On Blightmoor and in the Last Night the only green follows the river,
   where the clean water keeps the ground alive. One field says how green a point is, and the ground picture and hills (land.js), the blades
   (grass.js) and the small plants (landItems) all read it, so they agree. Only the map's own river (st.river) and its pool under the waterfall
   count, not the lakes or the void pools. Drawing only.
   w: how many tiles from the water the green reaches; full: how far it is at its thickest; col: [grass, light grass, moss]; fl: flowers;
   h: how much higher the blades stand; plants: [kit, chance a tile] */
export const BANK_LOOK={
  thorn:{w:4,full:1.7,h:1.25,fl:.45,col:['#4f8f3c','#86bb52','#3c7440'],flower:['#e8e4f4','#b8a0e8','#f0e070'],plants:[['bankmoss',.3],['bankfern',.24],['bankflower',.13]]},
  spire:{w:2.5,full:1,h:1.15,fl:.12,col:['#467f3a','#74a84c','#35683a'],flower:['#e8f0e4','#a8dce4','#e8f0e4'],plants:[['bankmoss',.34],['bankfern',.18]]}
};
const step=(a,b,x)=>{const t=Math.max(0,Math.min(1,(x-a)/(b-a)));return t*t*(3-2*t)};
const memo=new WeakMap();
/* How green the ground is at a point (0 to 1), or null on a stage without such banks. noise: land.js's own */
export function greenBank(st,th,noise){const K=BANK_LOOK[th.tree],R=st.river,g=st.ground;if(!K||!R||!R.x||!g)return null;const had=memo.get(R);if(had&&had.g===g&&had.K===K)return had.f;
  const {MW,MH,T,map}=st,Q=2,W=MW*Q,H=MH*Q,far=K.w+1.5,D=new Float32Array(W*H).fill(far),n=Math.ceil(far*Q),P=st.fall&&st.fall.pool;
  const river=(x,y)=>x>=0&&y>=0&&x<MW&&y<MH&&!map[y*MW+x]&&(g[y*MW+x]===3||g[y*MW+x]===4)&&(Math.abs(x-R.x[y])<=R.w+1||!!P&&((x-P.x)/(P.a+.6))**2+((y-P.y)/(P.b+.6))**2<=1);
  for(let y=0;y<MH;y++)for(let x=0;x<MW;x++){if(!river(x,y))continue;const inner=river(x+1,y)&&river(x-1,y)&&river(x,y+1)&&river(x,y-1);
    if(inner){for(let j=0;j<Q;j++)for(let i=0;i<Q;i++)D[(y*Q+j)*W+x*Q+i]=0;continue}
    for(let j=Math.max(0,y*Q-n);j<Math.min(H,y*Q+Q+n);j++)for(let i=Math.max(0,x*Q-n);i<Math.min(W,x*Q+Q+n);i++){const dx=Math.max(0,x-(i+.5)/Q,(i+.5)/Q-x-1),dy=Math.max(0,y-(j+.5)/Q,(j+.5)/Q-y-1),d=Math.hypot(dx,dy),k=j*W+i;if(d<D[k])D[k]=d}}
  const f=(x,y)=>{const X=Math.max(0,Math.min(W-1.001,x/T*Q-.5)),Y=Math.max(0,Math.min(H-1.001,y/T*Q-.5)),i=X|0,j=Y|0,fx=X-i,fy=Y-j,k=j*W+i,d=(D[k]*(1-fx)+D[k+1]*fx)*(1-fy)+(D[k+W]*(1-fx)+D[k+W+1]*fx)*fy;if(d>=K.w+.9)return 0;
    // its edge wanders and frays, so it is never a stripe
    const e=d+(noise(x*.012+21,y*.012+4)-.5)*1.7+(noise(x*.06+3,y*.06+50)-.5)*.9;return 1-step(K.full,K.w,e)};
  f.look=K;memo.set(R,{g,K,f});return f}
