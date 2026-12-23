/* The studio for the women's cards (FEMALE_REDRAW_PLAN.md, Z-250): paints a whole figure in cells, one cell being one pixel of the card art (2 of
   the file's), 111 across. Every part is a layer with its own light and its own dark outline, as on the cards that were drawn by hand. The light
   comes from the upper left. Used by lady-cards.html; nothing here runs in the game. */
const OUT='#0b0d1c',LIGHT=[-.46,-.6,.65];
const rgb=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)),hexOf=a=>'#'+a.map(v=>Math.max(0,Math.min(255,Math.round(v))).toString(16).padStart(2,'0')).join('');
const mix=(a,b,k)=>{const A=rgb(a),B=rgb(b);return hexOf(A.map((v,i)=>v+(B[i]-v)*k))};
const noise=(x,y)=>{const s=Math.sin(x*127.1+y*311.7)*43758.5453;return s-Math.floor(s)},clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
/* a smooth line through the points: Catmull-Rom, n steps a stretch. Each point can carry more numbers (a radius) */
function spline(p,n=14,closed){const o=[],m=p.length,q=i=>closed?p[(i+m)%m]:p[clamp(i,0,m-1)];for(let i=0;i<(closed?m:m-1);i++)for(let k=0;k<n;k++){const t=k/n,a=q(i-1),b=q(i),c=q(i+1),d=q(i+2);o.push(b.map((_,j)=>.5*(2*b[j]+(c[j]-a[j])*t+(2*a[j]-5*b[j]+4*c[j]-d[j])*t*t+(3*b[j]-a[j]-3*c[j]+d[j])*t*t*t)))}if(!closed)o.push(p[m-1].slice());return o}
function studio(g,im){
  const W=111,H=Math.ceil(im.height/2),src=g.getImageData(0,0,im.width,im.height).data,N=W*H,main=new Array(N).fill(null);let L=null;
  const at=(x,y)=>{const a=[0,0,0];for(let j=0;j<2;j++)for(let i=0;i<2;i++){const k=((Math.min(im.height-1,y*2+j))*im.width+x*2+i)*4;for(let c=0;c<3;c++)a[c]+=src[k+c]/4}return a};
  const T=document.createElement('canvas').getContext('2d');
  const put=(x,y,c)=>{x=Math.round(x);y=Math.round(y);if(x>=0&&y>=0&&x<W&&y<H)(L||main)[y*W+x]=c},get=(x,y)=>x<0||y<0||x>=W||y>=H?null:(L||main)[y*W+x];
  const pick=(r,v,x,y,q=.4)=>r[clamp(Math.floor(v*r.length+(noise(x,y)-.5)*q),0,r.length-1)];
  const lit=(nx,ny,amb=.24,dif=.84)=>{const z=Math.sqrt(Math.max(0,1-nx*nx-ny*ny));return amb+dif*Math.max(0,nx*LIGHT[0]+ny*LIGHT[1]+z*LIGHT[2])};
  /* one part: paint it with fn, then a dark line round it (o.out: its colour, null for none; o.skip(x,y): no line there), and lay it on the picture */
  const part=(fn,o={})=>{const was=L;L=new Array(N).fill(null);fn();const l=L;L=was;const out=o.out===undefined?OUT:o.out;
    if(out)for(let y=0;y<H;y++)for(let x=0;x<W;x++){if(l[y*W+x])continue;const f=(a,b)=>a>=0&&b>=0&&a<W&&b<H&&l[b*W+a]&&l[b*W+a]!==1;if((f(x-1,y)||f(x+1,y)||f(x,y-1)||f(x,y+1))&&!(o.skip&&o.skip(x,y)))(was||main)[y*W+x]=out}
    for(let i=0;i<N;i++)if(l[i])(was||main)[i]=l[i]};
  /* everything inside a smooth closed line (or a sharp one: o.sharp). shade(x,y) gives the light, 0 to 1, or a colour */
  const inside=(pts,o={})=>{const q=o.sharp?pts:spline(pts,12,true),P=new Path2D();q.forEach(([x,y],i)=>i?P.lineTo(x,y):P.moveTo(x,y));P.closePath();const xs=q.map(p=>p[0]),ys=q.map(p=>p[1]);return{box:[Math.floor(Math.min(...xs)),Math.floor(Math.min(...ys)),Math.ceil(Math.max(...xs)),Math.ceil(Math.max(...ys))],has:(x,y)=>T.isPointInPath(P,x+.5,y+.5)}};
  const each=(s,f)=>{const[a,b,c,d]=s.box;for(let y=b;y<=d;y++)for(let x=a;x<=c;x++)if(s.has(x,y))f(x,y)};
  const fill=(pts,ramp,shade,o={})=>{each(inside(pts,o),(x,y)=>{if(o.only&&!o.only(x,y))return;const v=typeof shade==='function'?shade(x,y):shade;put(x,y,typeof v==='string'?v:pick(ramp,v,x,y,o.q))})};
  /* a limb, a rope or a lock: round, with a radius at each point [x,y,r]. ramps(u, nx, ny, x, y): another ramp here and there (stripes) */
  const tube=(pts,ramp,o={})=>{const s=spline(pts,o.n||16),R=Math.max(...pts.map(p=>p[2]))+1,x0=Math.floor(Math.min(...pts.map(p=>p[0]))-R),x1=Math.ceil(Math.max(...pts.map(p=>p[0]))+R),y0=Math.floor(Math.min(...pts.map(p=>p[1]))-R),y1=Math.ceil(Math.max(...pts.map(p=>p[1]))+R);
    for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++){let b=1e9,k=0;for(let i=0;i<s.length;i++){const d=Math.hypot(x+.5-s[i][0],y+.5-s[i][1])-s[i][2];if(d<b){b=d;k=i}}if(b>0||o.only&&!o.only(x,y))continue;const c=s[k],r=c[2]||1,nx=(x+.5-c[0])/r,ny=(y+.5-c[1])/r,u=k/(s.length-1);
      let v=lit(nx,ny,o.amb,o.dif)+(o.add?o.add(u,nx,ny,x,y):0);put(x,y,pick(o.ramps?o.ramps(u,nx,ny,x,y):ramp,v,x,y,o.q))}};
  const ball=(cx,cy,rx,ry,ramp,o={})=>{const a=o.rot||0,ca=Math.cos(a),sa=Math.sin(a),R=Math.ceil(Math.max(rx,ry))+1;for(let y=Math.floor(cy-R);y<=cy+R;y++)for(let x=Math.floor(cx-R);x<=cx+R;x++){const dx=x+.5-cx,dy=y+.5-cy,p=(dx*ca+dy*sa)/rx,q=(-dx*sa+dy*ca)/ry;if(p*p+q*q>1)continue;const v=lit(p*ca-q*sa,p*sa+q*ca,o.amb,o.dif)+(o.add?o.add(p,q,x,y):0);put(x,y,pick(ramp,v,x,y,o.q))}};
  /* the light of cloth: a base plus folds [x0,y0,x1,y1,width,strength] (over 0 a ridge, under 0 a valley) */
  const folds=(base,list)=>(x,y)=>{let v=typeof base==='function'?base(x,y):base;for(const[a,b,c,d,w,s] of list){const vx=c-a,vy=d-b,t=clamp(((x+.5-a)*vx+(y+.5-b)*vy)/(vx*vx+vy*vy||1),0,1),e=Math.hypot(x+.5-a-vx*t,y+.5-b-vy*t)/w;v+=s*Math.exp(-e*e)}return v};
  const line=(pts,c,o={})=>{const s=o.sharp?pts:spline(pts,20);let p=null;for(const q of s){if(p){const n=Math.ceil(Math.max(Math.abs(q[0]-p[0]),Math.abs(q[1]-p[1])))*2||1;for(let i=0;i<=n;i++){const x=Math.floor(p[0]+(q[0]-p[0])*i/n),y=Math.floor(p[1]+(q[1]-p[1])*i/n);if(!o.over||get(x,y))put(x,y,typeof c==='function'?c(x,y):c)}}p=q}};
  /* a small picture: rows of letters, a palette */
  const stamp=(x,y,rows,pal)=>rows.forEach((r,j)=>[...r].forEach((ch,i)=>{if(pal[ch])put(x+i,y+j,pal[ch])}));
  /* darken (or tint) what is already painted inside a line */
  const wash=(pts,c,k,o={})=>each(inside(pts,o),(x,y)=>{const v=get(x,y);if(v&&v!==OUT)put(x,y,mix(v,c,typeof k==='function'?k(x,y):k))});
  /* a braid along the points [x,y,half width]: lobes from side to side, each over the one before, then a tie and a loose end */
  const braid=(pts,ramp,o={})=>{const s=spline(pts,30),len=[0];for(let i=1;i<s.length;i++)len.push(len[i-1]+Math.hypot(s[i][0]-s[i-1][0],s[i][1]-s[i-1][1]));const tot=len[len.length-1],step=o.step||4.1,n=Math.floor(tot/step);
    const on=d=>{let i=1;while(i<len.length-1&&len[i]<d)i++;const k=(d-len[i-1])/(len[i]-len[i-1]||1),a=s[i-1],b=s[i];return{x:a[0]+(b[0]-a[0])*k,y:a[1]+(b[1]-a[1])*k,r:a[2]+(b[2]-a[2])*k,t:Math.atan2(b[1]-a[1],b[0]-a[0])}};
    if(o.tuft){const e=on(tot),T0=o.tuft;part(()=>tube([[e.x,e.y+1,e.r*.5],[e.x-.3,e.y+T0*.4,e.r*.92],[e.x+.5,e.y+T0*.75,e.r*.6],[e.x+1.2,e.y+T0,.35]],ramp,{amb:.18,dif:.66,q:.1,add:(u,nx)=>Math.abs(nx-.15)<.2?-.13:0}),{out:o.line})}
    for(let i=n-1;i>=0;i--){const e=on((i+.6)*step),sd=i%2?1:-1,nx=-Math.sin(e.t),ny=Math.cos(e.t),a=e.t-sd*.72;part(()=>ball(e.x+nx*sd*e.r*.36,e.y+ny*sd*e.r*.36,step*.98,e.r*.66,ramp,{rot:a,amb:.16,dif:.86,q:.12,add:(p,q)=>(Math.abs(q+.1)<.24?.1:0)-(q>.6||q<-.74?.16:0)+(p<-.5?-.1:0)}),{out:o.line||mix(ramp[0],OUT,.5)})}
    if(o.tie){const e=on(tot),w=Math.max(1,Math.round(e.r*.62));part(()=>{for(let y=0;y<2;y++)for(let x=-w;x<=w;x++)put(e.x+x,e.y+y,y||x===w?mix(o.tie,OUT,.35):x===-w+1?mix(o.tie,'#ffffff',.3):o.tie)},{out:o.line})}};
  /* the light of hair that runs between two edge lines A and B in n locks. k: base, shine (at, w along the way), more [at, w, shine], fall (darker to the end) */
  const wd=(a,b,n)=>Math.floor(a/(a+b||1)*n);const strands=(A,B,n,k)=>{const a=spline(A,20),b=spline(B,20),near=(s,x,y)=>{let d=1e9,u=0;s.forEach((q,i)=>{const e=Math.hypot(q[0]-x,q[1]-y);if(e<d){d=e;u=i/(s.length-1)}});return[d,u]};
    return(x,y)=>{const [da,ua]=near(a,x+.5,y+.5),[db,ub]=near(b,x+.5,y+.5),w=da/(da+db||1)*n,f=w-Math.floor(w),u=(ua+ub)/2,e=(u-k.at-(noise(Math.floor(w),7)-.5)*.07)/k.w;return k.base+(f<.26?-.17:f>.6&&f<.86?.09:0)+(noise(Math.floor(w),3)-.5)*.1+(k.shine*Math.exp(-e*e)+(k.more||[]).reduce((s,[a,w,m])=>{const q=(ua+ub)/2-a-(noise(Math.floor(w*99+wd(da,db,n)),5)-.5)*.06;return s+m*Math.exp(-q*q/w/w)},0))*(f<.26?.45:1)-(da<1.1?.1:0)-u*k.fall}};
  /* one lock of hair along its middle line [x, y, half its width], n strands wide; k as in strands */
  const lock=(pts,ramp,n,k={},o={})=>{const c=spline(pts,16),A=[],B=[];c.forEach((q,i)=>{const a=c[Math.max(0,i-1)],b=c[Math.min(c.length-1,i+1)],l=Math.hypot(b[0]-a[0],b[1]-a[1])||1,nx=-(b[1]-a[1])/l*q[2],ny=(b[0]-a[0])/l*q[2];A.push([q[0]+nx,q[1]+ny]);B.push([q[0]-nx,q[1]-ny])});
    const pick2=p=>p.filter((_,i)=>i%8===0||i===p.length-1);part(()=>fill([...A,...B.slice().reverse()],ramp,strands(pick2(A),pick2(B),n,Object.assign({base:.5,shine:.26,at:.4,w:.1,fall:.06},k)),{q:.1,sharp:1}),o)};
  /* A face, turned a little to the right. June's stands with its middle at 58,56; o.x, o.y move it. o.skin a ramp, o.eye [dark, iris, light], o.brow a hair
     ramp, o.lips [line, dark, red, light], o.blush, o.shade the line of the hair's shade on the forehead (o.shadeCol, o.shadeK), o.jaw how much narrower the
     jaw is, o.add(x,y) more or less light, o.look which eyes (EYES), o.brows (BROWS), o.mouth (MOUTHS), o.out the line round it */
  const face=(o={})=>{const X=o.x||0,Y=o.y||0,SK=o.skin||TONES.skin,j=o.jaw||0,M=p=>p.map(([x,y])=>[x+X+(y>58?(58.4-x)*j*Math.min(1,(y-58)/7):0),y+Y]),F=M([[48.6,43],[47.4,51],[47.6,57],[49,61.6],[52,65.2],[56,68.2],[59.6,69.6],[62.6,68.4],[65.8,65],[68.2,60.6],[69.6,55],[69.6,49],[68.4,43]]),bl0=o.blush===undefined?'#e8776a':o.blush;
    part(()=>{const I=inside(F);each(I,(x,y)=>{let l=0,r=0;while(l<9&&I.has(x-l-1,y))l++;while(r<9&&I.has(x+r+1,y))r++;const e=(a,b,c,d)=>{const p=(x+.5-a-X)/c,q=(y+.5-b-Y)/d;return Math.exp(-p*p-q*q)};
      let v=.72-.34*Math.exp(-l/1.5)-.15*Math.exp(-r/1.1)-(y-Y>65?(y-Y-65)*.05:0)+.1*e(60.6,53,3,5)+.07*e(53,61.6,3,2)+.06*e(65.6,61,2,2)-.07*e(60,67.6,2,.8)+(o.add?o.add(x-X,y-Y):0);let c=pick(SK,v,x,y,.24);const bl=Math.max(e(51.4,61.6,2.6,1.4),e(66.6,61,1.8,1.3));if(bl0&&bl>.25)c=mix(c,bl0,bl*(o.blushK||.34));put(x,y,c)})},{out:o.out||'#2a1418'});
    // the shade the hair throws on her forehead
    if(o.shade)wash(M(o.shade),o.shadeCol||'#8a3f36',o.shadeK||.34);if(o.paint)o.paint(X,Y);
    const E=o.eye||['#27401c','#56863a','#9fcf62'],P=Object.assign({K:'#160a14',k:'#4e2428',W:'#f7f3ec',w:'#c8b4b8',D:E[0],I:E[1],i:E[2],P:'#0d1512',H:'#ffffff',S:SK[4],s:SK[2]},o.pal),L=EYES[o.look||'almond'];stamp(48+X+(L[2]||0),51+Y+(L[4]||0),L[0],P);stamp(62+X+(L[3]||0),51+Y+(L[4]||0),L[1],P);
    const HA=o.brow||TONES.leather;for(const [x,y,c] of BROWS[o.brows||'soft'])put(x+X,y+Y,HA[clamp(c+(o.browUp||0),0,HA.length-1)]);
    for(const [x,y,c] of [[61,59,2],[62,59,2],[61,60,1],[62,60,1],[63,60,2],[60,57,6],[60,56,6]])put(x+X,y+Y,SK[c]);
    const R=o.lips||['#a8504a','#74282f','#cf6e64','#ea9a8c'],Q={a:R[0],b:mix(R[0],R[2],.6),c:R[2],e:mix(R[0],SK[2],.55),d:R[1],D:mix(R[1],R[0],.35),l:mix(R[2],R[3],.4),L:R[3],m:mix(R[0],R[2],.7),n:mix(SK[2],SK[3],.5),T:'#f7f3ec',K:'#2a0c14'},N=MOUTHS[o.mouth||'flat'];stamp(N[0]+X,N[1]+Y,N[2],Q)};
  /* the light on her chest and waist. June's shoulders are at y 75, bust 82, waist 93 and hips 98, her middle at x 58; X, Y move them. BODY: that outline */
  const chest=(X=0,Y=0,a=.16,d=.46)=>(x,y)=>{const v=y-Y,h=v<83?8.4+(v-75)*.12:v<93?9.4-(v-83)*.4:5.4+(v-93)*.5,q=clamp((x+.5-57.8-X)/h,-1,1),b=(cx,cy,r)=>{const nx=(x+.5-cx-X)/r,ny=(v+.5-cy)/r,e=nx*nx+ny*ny;return e<1?(lit(nx,ny,0,1)-.52)*.42*(1-e*e):0};return lit(q*.9,-.08,a,d)+b(53.6,82.4,4.9)+b(62.2,82.4,4.7)-(Math.abs(x+.5-58-X)<1&&v>79&&v<87?.1:0)};
  const move=(pts,X=0,Y=0)=>pts.map(([x,y,...r])=>[x+X,y+Y,...r]),BODY=[[49.6,74.6],[48.4,80],[48.8,85],[51.2,89.6],[52.2,93],[51,98],[64.8,98],[63.6,93],[64.6,89.6],[66.8,85],[67.2,80],[66,74.6]];
  /* her neck, in the shade of the chin (June's place, moved by X, Y) */
  const neck=(ramp=TONES.skin,X=0,Y=0,k=0)=>part(()=>fill(move([[54.6,64],[64.4,64],[63.4,70],[64.2,77],[54,77],[55,70]],X,Y),ramp,(x,y)=>.5+k-(y-Y<72?.2:.04)-(x-X<57?.14:0),{sharp:1}),{out:'#1a0f16'});
  /* a shoe or boot foot under the ankle x, y: d 1 turned to the right, -1 to the left, 0 to the front; s its size */
  const foot=(x,y,ramp,d=1,s=1,v=.52)=>fill((d?[[-2.4,-2],[2.4,-2],[4.6,1],[7.2,3.2],[6.6,5.4],[-2.8,5.4]].map(([a,b])=>[a*d,b]):[[-2.4,-2],[2.4,-2],[2.8,5.4],[-4.6,5.6],[-5,3.2],[-3.4,1]]).map(([a,b])=>[x+a*s,y+b*s]),ramp,(X,Y)=>v-(Y-y+2)*.04+(d*(X-x)>2?.08:0));
  /* a leaf from its stem x, y along the angle a, l long and w wide, with its vein */
  const leaf=(x,y,l,w,a,ramp,o={})=>part(()=>{const c=Math.cos(a),n=Math.sin(a);fill([[0,0],[.32,w/2],[.62,w*.42],[1,0],[.62,-w*.42],[.32,-w/2]].map(([u,v])=>[x+u*l*c-v*n,y+u*l*n+v*c]),ramp,(X,Y)=>{const v=-(X+.5-x)*n+(Y+.5-y)*c;return(o.v||.6)+(v<-.4?.16:v>.4?-.14:-.06)-((X-x)*c+(Y-y)*n)/l*.14})},{out:o.out===undefined?mix(ramp[0],OUT,.5):o.out});
  /* the first card's own cells again, over what has been painted: keep(x, y, [r, g, b]) says which */
  const restore=(box,keep)=>{for(let y=box[1];y<=box[3];y++)for(let x=box[0];x<=box[2];x++){const c=at(x,y);if(keep(x,y,c))put(x,y,hexOf(c))}};
  /* the same in a ramp of its own (her hands in the colour of her face): lo and hi are the darkest and the lightest sum of r, g and b */
  const recolour=(box,keep,ramp,lo=90,hi=640)=>{for(let y=box[1];y<=box[3];y++)for(let x=box[0];x<=box[2];x++)if(keep(x,y)){const c=at(x,y),v=c[0]+c[1]+c[2];put(x,y,v<lo?OUT:ramp[clamp(Math.floor((v-lo)/(hi-lo)*ramp.length),0,ramp.length-1)])}};
  /* and somewhere else: moved by dx, dy */
  const bring=(box,keep,dx,dy=0)=>{for(let y=box[1];y<=box[3];y++)for(let x=box[0];x<=box[2];x++)if(keep(x,y))put(x+dx,y+dy,hexOf(at(x,y)))};
  /* the first card's cells in the boxes [x0, y0, x1, y1] whose colour passes test(r, g, b, x, y), and (grow) the dark line round them. bg [x, y, how near]: cells like that empty one are left out */
  const cells=(boxes,test,grow=1,bg)=>{const s=new Set(),K=(x,y)=>y*W+x,B=bg&&at(...bg);for(const [a,b,c,d] of boxes)for(let y=b;y<=d;y++)for(let x=a;x<=c;x++){const q=at(x,y);if(bg&&Math.abs(q[0]-B[0])+Math.abs(q[1]-B[1])+Math.abs(q[2]-B[2])<(bg[2]||44))continue;if(test(...q,x,y))s.add(K(x,y))}const o=[...s];if(grow)for(const k of o)for(let j=-1;j<=1;j++)for(let i=-1;i<=1;i++){const x=k%W+i,y=(k-k%W)/W+j,c=at(x,y);if(c[0]+c[1]+c[2]<105)s.add(K(x,y))}const f=(x,y)=>s.has(K(x,y));f.set=s;return f};
  /* light round everything painted since the picture was `was` (main.slice()): cols from the edge outwards, k how strong each is; only(x, y) */
  const halo=(was,cols,k,only)=>{const on=i=>main[i]!==was[i],q=[];for(let y=0;y<H;y++)for(let x=0;x<W;x++){const i=y*W+x;if(on(i)||only&&!only(x,y))continue;let d=9;for(let b=-cols.length;b<=cols.length;b++)for(let a=-cols.length;a<=cols.length;a++){const X=x+a,Y=y+b;if(X>=0&&Y>=0&&X<W&&Y<H&&on(Y*W+X))d=Math.min(d,Math.hypot(a,b))}const n=Math.ceil(d)-1;if(n<cols.length)q.push([i,x,y,n])}
    for(const [i,x,y,n] of q)main[i]=mix(main[i]||hexOf(at(x,y)),cols[n],k[n])};
  /* the smooth colour of an empty background: a surface of the third degree laid through the cells that keep(x, y, c) calls empty,
     three times, each time without the cells that stood out */
  const smooth=keep=>{const f=(x,y)=>{const a=(x-55)/55,b=(y-84)/60;return[1,a,b,a*a,a*b,b*b,a*a*a,a*a*b,a*b*b,b*b*b]},n=10;let G=null;
    for(let turn=0;turn<3;turn++){const A=[...Array(n)].map(()=>new Array(n+3).fill(0));for(let y=25;y<H-8;y++)for(let x=5;x<106;x++){const c=at(x,y);if(!keep(x,y,c)||G&&G(x,y).reduce((s,q,i)=>s+Math.abs(q-c[i]),0)>40)continue;const v=f(x,y);for(let i=0;i<n;i++){for(let j=0;j<n;j++)A[i][j]+=v[i]*v[j];for(let j=0;j<3;j++)A[i][n+j]+=v[i]*c[j]}}
    for(let i=0;i<n;i++){A[i][i]+=.02;let m=i;for(let r=i+1;r<n;r++)if(Math.abs(A[r][i])>Math.abs(A[m][i]))m=r;[A[i],A[m]]=[A[m],A[i]];for(let r=0;r<n;r++){if(r===i)continue;const k=A[r][i]/A[i][i];for(let j=i;j<n+3;j++)A[r][j]-=k*A[i][j]}}
      G=(x,y)=>{const v=f(x,y);return[0,1,2].map(j=>clamp(v.reduce((s,q,i)=>s+q*A[i][n+j]/A[i][i],0),0,255))}}return G};
  /* the card without its figure: cells inside the box that are not background become it again. keep(x,y): leave these alone. bg: an empty cell, whose
     likes give each row its colour (or side: the columns to take it from, or fit(x, y, [r, g, b]): which cells are empty, on a card whose colour changes
     in both directions). ground: [x, y, half width, half height, colour] of her shadow */
  const plate=(box,o={})=>{const row=(y,a,b)=>{const s=[0,0,0];let n=0;for(let j=-3;j<=3;j++){const Y=o.rows?clamp(y+j,o.rows[0],o.rows[1]):y+j;for(let x=a;x<=b;x++){at(x,Y).forEach((v,i)=>s[i]+=v);n++}}return s.map(v=>v/n)},sd=o.side||(()=>[[8,13],[101,106]]),B0=o.bg&&at(...o.bg),like=q=>Math.abs(q[0]-B0[0])+Math.abs(q[1]-B0[1])+Math.abs(q[2]-B0[2])<(o.near||34),F=o.fit&&smooth(o.fit),half=(y,a,b)=>{const s=[0,0,0];let n=0;for(let r=3;r<40&&n<12;r+=3)for(let j=-r;j<=r;j++){const Y=clamp(y+j,26,H-16);for(let x=a;x<=b;x++){const q=at(x,Y);if(like(q)){q.forEach((v,i)=>s[i]+=v);n++}}}return n?s.map(v=>v/n):B0};
    for(let y=box[1];y<=box[3];y++){const [l,r]=o.bg||F?[[28,28],[84,84]]:sd(y),A=F?0:o.bg?half(y,5,54):row(y,...l),B=F?0:o.bg?half(y,55,106):row(y,...r),lx=(l[0]+l[1])/2,rx=(r[0]+r[1])/2;for(let x=box[0];x<=box[2];x++){if(o.keep&&o.keep(x,y))continue;const k=clamp((x-lx)/(rx-lx),0,1);let c=F?F(x,y):A.map((v,i)=>v+(B[i]-v)*k);
        if(o.ground){const e=o.ground,f=Math.hypot((x+.5-e[0])/e[2],(y+.5-e[1])/e[3]);if(f<1)c=rgb(mix(hexOf(c),e[4],clamp((1-f)*5,0,1)*.62))}
        put(x,y,hexOf(c.map(v=>v+(noise(x*3,y*5)-.5)*4)))}}};
  /* lay it on the card: hard cells with a breath of softness, as the hand-drawn cards have it */
  const finish=(soft=.3)=>{const c=document.createElement('canvas');c.width=W;c.height=H;const q=c.getContext('2d');for(let y=0;y<H;y++)for(let x=0;x<W;x++){const v=main[y*W+x];if(v){q.fillStyle=v;q.fillRect(x,y,1,1)}}
    const full=document.createElement('canvas');full.width=W;full.height=H;const f=full.getContext('2d');f.imageSmoothingEnabled=false;f.drawImage(im,0,0,W*2,H*2,0,0,W,H);f.drawImage(c,0,0);
    g.imageSmoothingEnabled=false;g.drawImage(c,0,0,W,H,0,0,W*2,H*2);if(!soft)return;
    // the soft pass only where something was painted
    const s=document.createElement('canvas');s.width=W*2;s.height=H*2;const z=s.getContext('2d');z.imageSmoothingEnabled=true;z.drawImage(full,0,0,W*2,H*2);z.globalCompositeOperation='destination-in';z.imageSmoothingEnabled=false;z.drawImage(c,0,0,W,H,0,0,W*2,H*2);g.globalAlpha=soft;g.drawImage(s,0,0);g.globalAlpha=1};
  return{W,H,main,at,put,get,part,fill,tube,ball,folds,line,stamp,wash,braid,strands,lock,face,chest,BODY,move,neck,foot,leaf,restore,recolour,bring,cells,halo,plate,finish,inside,each,lit,pick,mix}}
/* tones from dark to light, read from the cards */
const TONES={skin:['#6d3a34','#9a5a4a','#c47e62','#df9b77','#f0b08a','#f9c19b','#ffd4b2'],
  leather:['#1d1219','#33201f','#4e3128','#6b4630','#87603a','#a67c4a','#c79c66'],wood:['#2a1718','#4a2b22','#6e4430','#8f5f3c','#b0804f'],
  steel:['#3a4152','#626b7c','#8d97a6','#b9c3cc','#e8eff2'],bone:['#6b5a48','#9c8a6c','#c9b993','#e9ddb8','#fbf4d8']};
/* eyes [left, right, how far the left and the right one go across, and down], brows and mouths for the face above, in letters and cells */
const EYES={almond:[['..KKKKKK.','.KKKKKKKK','KKwDDDDwK','K.WHHPDW.','..WHPPDW.','..WDPPIW.','..wIiiIw.','...kkkk..'],['..KKKKK.','.KKKKKKK','.KDDDDwK','..HHPDWk','..HPPDW.','..DPPIW.','..IiiIw.','...kkk..']],
  round:[['...KKKKK.','.KKKKKKKK','KKwDDDDwK','K.WDDPDW.','..WHHPDW.','..WHPPDW.','..WDPPIW.','..wIiiIw.','...kkkk..'],['..KKKKK.','.KKKKKKK','.KDDDDwK','..DDPDWk','..HHPDW.','..HPPDW.','..DPPIW.','..IiiIw.','...kkk..'],0,0,-1],
  cat:[['K..KKKKK.','.KKKKKKKK','.KKDDDDKK','..WHHPDW.','..WHPPDW.','...DPPIw.','...IiiI..','....kkk..'],['..KKKKK.K','.KKKKKKK.','.KDDDDKK.','..HHPDW..','..HPPDW..','..DPPI...','..Iii....','...kk....']],
  calm:[['.........','.KKKKKKK.','KKKKKKKKK','K.kkkkkkK','..WHDPDW.','..WDPPIW.','..wIiiIw.','...kkkk..'],['........','..KKKKK.','.KKKKKKK','.kkkkkkK','..HDPDW.','..DPPIW.','..IiiIw.','...kkk..']],
  glow:[['..KKKKKK.','.KKKKKKKK','KKDIIIIDK','..IiHHiI.','..IHHHHI.','..DiHHiD.','...DIID..'],['..KKKKK.','.KKKKKKK','.KDIIIDK','..IHHiI.','..IHHHI.','..DiHiD.','...DID..']],
  bug:[['K..KKKKK.','.KKKKKKKK','.KDDIIIDK','.DIIHHIID','.DIIHHIID','.DIIIIiID','..DIIiiD.','..kDDDDk.','....kkk..'],['.KKKKK.K','KKKKKKK.','KDIIIDK.','DIHHIID.','DIHHIID.','DIIIiID.','.DIiiD..','.kDDDk..','..kkk...'],0,0,-1]};
const BROWS={soft:[[50,49,2],[51,48,1],[52,47,1],[53,47,1],[54,47,1],[55,48,1],[56,48,1],[57,49,1],[62,49,1],[63,48,1],[64,48,1],[65,47,1],[66,47,1],[67,47,1],[68,48,2]],
  sharp:[[49,47,2],[50,47,1],[51,47,1],[52,47,1],[53,47,1],[54,48,1],[55,48,1],[56,49,1],[57,50,1],[53,48,2],[62,50,1],[63,49,1],[64,48,1],[65,48,1],[66,47,1],[67,47,1],[68,47,2],[66,48,2]],
  kind:[[50,48,2],[51,47,1],[52,46,1],[53,46,1],[54,46,1],[55,46,1],[56,47,1],[57,48,2],[62,48,2],[63,47,1],[64,46,1],[65,46,1],[66,46,1],[67,47,1],[68,48,2]],
  level:[[50,48,2],[51,48,1],[52,48,1],[53,48,1],[54,48,1],[55,48,1],[56,48,1],[57,49,2],[62,49,2],[63,48,1],[64,48,1],[65,48,1],[66,48,1],[67,48,1],[68,48,2]]};
const MOUTHS={flat:[56,63,['eabcbca.','.ddDdd..','..lLlm..','...nn...']],smirk:[56,62,['......ba','eabcbcd.','.ddDdd..','..lLlm..','...nn...']],smile:[56,62,['a.....a.','.bbcbcb.','.dddDd..','..lLlm..','...nn...']],
  grin:[55,62,['a......a.','.dddddddd','.dTTTTTd.','..dTTTd..','...lLl...','...nn....']],small:[57,63,['abcba','.dDd.','.lLm.','.nn..']],
  fang:[56,62,['a.....a.','.bcccb..','.dTdTd..','..TlT...','...n....']]};
/* One painter per card. Each starts from the card without its figure and paints her from the back to the front */
const FIGURE={
/* June: hood pushed back, auburn side braid, a fitted tunic under a laced leather bodice, cloak, quiver and bow */
'hero/ranger'(S){const {part,fill,tube,ball,folds,line,strands,braid,plate,put,mix}=S,
  G=['#0f1a24','#16272c','#1f3834','#2a4a37','#385c39','#49703f','#61864f'],TU=['#15161e','#20222b','#2d3038','#3d4146','#505658','#666c6c','#80867e'],LE=['#170f16','#291a1c','#3f2923','#573a2a','#714e34','#8c6641','#ab8354'],SK=TONES.skin,HA=['#2a0e12','#4c1a17','#74291a','#9c4220','#c1622a','#df8c44','#f5ba76'],WO=TONES.wood,ST=TONES.steel,BO=['#5c4d3e','#8a7a60','#b8a987','#d9cba6','#f0e6c6'];
  plate([16,25,99,142],{keep:(x,y)=>x>=87&&y<=41||x<=20&&y<=38||y>141,rows:[26,133],side:y=>y<43?[[24,30],[81,85]]:[[8,13],[101,106]],ground:[56,137.8,33,4.6,'#1c2430']});
  // the cloak's inside, hanging behind her
  part(()=>fill([[46,76],[40,90],[34,108],[31,127],[36,130],[43,127],[50,130],[58,127],[66,130],[73,127],[78,128],[77,110],[73,92],[69,76]],G,folds((x,y)=>.2-(y-76)*.0006,[[45,84,39,129,1.8,.12],[51,96,49,129,2,.11],[58,100,58,127,1.6,.09],[66,96,67,129,2,.1],[72,90,75,127,1.4,.08],[48,90,44,128,1.2,-.1],[69,96,71,128,1.2,-.1]])));
  // arrows and the quiver over her shoulder
  for(const [x,y,a] of [[25,57,-.1],[28,53,0],[32,51.4,.05],[35.4,54,.1]]){part(()=>line([[x+6,y+13],[x,y]],WO[3],{sharp:1}));part(()=>fill([[x-1.6,y-1],[x+.6,y-2.4],[x+3.2,y+3.6],[x+1.6,y+5]],BO,(X,Y)=>.84-(X-x)*.1+((X+Y)%3?0:-.25),{sharp:1}))}
  part(()=>tube([[34,63,3.9],[39,72,4],[45,83,3.4]],LE,{amb:.2,dif:.56,add:(u,nx)=>(u>.42&&u<.5?-.16:0)+(u<.1?.16:0)}));
  // the outside of the cloak: a long fall on the left, a narrow one on the right
  part(()=>fill([[47,73],[42,77],[38,86],[34,99],[28,116],[25,129],[28,133],[32,131],[36,132],[38,118],[40,104],[42,92],[46,82]],G,folds(.46,[[43,80,29,128,1.8,.24],[41,88,34,128,1.3,-.22],[44,84,36,126,1.1,.13],[38,90,26,128,1,-.12]])));
  part(()=>fill([[68,74],[72.6,78],[76,90],[78.6,106],[81,123],[79,129],[75,127],[75,112],[72.6,96],[68.4,84]],G,folds(.36,[[72,82,79,126,1.5,.18],[70,84,76,126,1.1,-.16]])));
  // legs: leggings, then knee-high boots with a turned-down cuff. Her weight is on the left one
  part(()=>tube([[63,102,5],[65.4,112,4.1],[66.6,121,3.2]],TU,{amb:.12,dif:.5}));
  part(()=>tube([[52.8,102,5.2],[51.2,112,4.2],[50.6,121,3.3]],TU,{amb:.16,dif:.54}));
  part(()=>{tube([[66.6,119,3.7],[67.4,126,3.5],[67.8,134,2.4]],LE,{amb:.16,dif:.5,add:(u,nx,ny,x,y)=>(y===130||y===126?-.14:0)});fill([[65.4,132],[70.2,132],[72.4,135],[75,137.2],[74.4,139.4],[65,139.4]],LE,(x,y)=>.5-(y-132)*.04+(x>70?.08:0))});
  part(()=>{tube([[50.6,119,3.8],[49.8,126,3.6],[49.2,134,2.5]],LE,{amb:.2,dif:.54,add:(u,nx,ny,x,y)=>(y===130||y===126?-.14:0)});fill([[46.8,132],[51.6,132],[52,139.4],[44.6,139.6],[44.2,137.2],[45.8,135]],LE,(x,y)=>.6-(y-132)*.04-(x-45)*.02)});
  for(const [x,y,w,a] of [[66.8,118.4,4.4,0],[50.6,118.4,4.5,.06]])part(()=>fill([[x-w,y-2.2],[x,y-1.4],[x+w,y-2.4],[x+w-.4,y+1.8],[x,y+3],[x-w+.4,y+2]],LE,folds(.58+a,[[x-w,y+2,x+w,y+2,1.2,-.24],[x-w+2,y-1.6,x-1,y-.8,1,.16]])));
  // the tunic: a short skirt open over the left leg, then chest and waist
  part(()=>fill([[50.6,96],[47.4,102],[44.8,109.6],[48,111.8],[52,110.6],[55,112.6],[60,113],[65.6,112.2],[71,109.8],[68.6,102],[65.2,96]],TU,folds((x,y)=>.47-(x-46)*.007,[[50,99,46.6,110,1.5,.17],[53,100,52,110,1.1,-.24],[58,101,58,112,1.7,.15],[62.4,101,64,112,1.2,-.18],[66,101,69,110,1.5,.11],[45,110.4,71,111,1.1,.12]])));
  part(()=>{const mid=y=>57.8,half=y=>y<83?8.4+(y-75)*.12:y<93?9.4-(y-83)*.4:5.4+(y-93)*.5;
    fill([[49.6,74.6],[48.4,80],[48.8,85],[51.2,89.6],[52.2,93],[51,98],[64.8,98],[63.6,93],[64.6,89.6],[66.8,85],[67.2,80],[66,74.6]],TU,(x,y)=>{const q=clamp((x+.5-mid(y))/half(y),-1,1),b=(cx,cy,r)=>{const nx=(x+.5-cx)/r,ny=(y+.5-cy)/r,d=nx*nx+ny*ny;return d<1?(S.lit(nx,ny,0,1)-.52)*.42*(1-d*d):0};return S.lit(q*.9,-.08,.16,.46)+b(53.6,82.4,4.9)+b(62.2,82.4,4.7)-(Math.abs(x+.5-58)<1&&y>79&&y<87?.1:0)})});
  // the leather bodice, laced in front
  part(()=>{fill([[50.6,88],[54.2,86.8],[58,88.6],[61.8,86.8],[65.2,88],[63.8,93],[64.8,98.4],[58,100],[51,98.4],[52,93]],LE,folds((x,y)=>S.lit(clamp((x+.5-58)/7.4,-1,1)*.9,-.05,.18,.48),[[54.4,88,54.8,98,.7,-.18],[61.8,88,61.4,98,.7,-.18],[51,88.4,65,88.4,.7,.12]]));
    for(let i=0;i<5;i++){put(56,89+i*2,BO[1]);put(57,90+i*2,BO[3]);put(58,90+i*2,BO[2]);put(59,89+i*2,BO[2]);put(57,89+i*2,LE[0]);put(58,89+i*2,LE[0])}});
  // the quiver's strap across the chest
  part(()=>tube([[51,76,1.2],[57,82,1.2],[64.4,89.6,1.2]],LE,{amb:.34,dif:.5,add:(u,nx,ny,x)=>x%4===0?-.16:0}),{out:'#120d14'});
  // the belt on her hips, its buckle and two pouches
  part(()=>fill([[50,97.4],[58,99.4],[66,97],[67,100.2],[58,102.8],[48.8,100.6]],LE,(x,y)=>.44+(y<100?.14:0)-(x-46)*.006,{sharp:1}));
  part(()=>{fill([[56,98.4],[60.6,98.4],[60.6,103],[56,103]],ST,(x,y)=>.95-(x-55)*.1-(y-98)*.05,{sharp:1});fill([[57,100],[59.4,100],[59.4,102],[57,102]],LE,.2,{sharp:1})});
  for(const [x,y,w,h,k] of [[46.6,100.4,6,7,.06],[64.4,99.6,5.2,6.2,-.04]]){part(()=>fill([[x,y],[x+w,y],[x+w+.4,y+h-1],[x+w-1,y+h],[x+1,y+h],[x-.4,y+h-1]],LE,(X,Y)=>.54+k-(X-x)*.035-(Y>y+h-2?.14:0),{sharp:1}));part(()=>{fill([[x-.6,y-.4],[x+w+.6,y-.4],[x+w,y+2.6],[x+w/2,y+4],[x,y+2.6]],LE,(X,Y)=>.7+k-(X-x)*.04-(Y-y)*.05);put(x+w/2,y+2,BO[3])})}
  // the arm that holds the bow: sleeve, bracer; the bow, its string and an arrow; the glove over them
  part(()=>tube([[67.4,78.6,3.2],[72.4,87,2.7],[74.8,93,2.4]],TU,{amb:.14,dif:.5}));
  const string='#a9a392';part(()=>line([[96.5,80],[71,94.5]],string,{sharp:1}),{out:null});part(()=>line([[71,94.5],[43,111.4]],string,{sharp:1}),{out:null});
  part(()=>tube([[96.4,79.6,1],[94.4,85,1.5],[93.6,91,1.8],[90.6,97,2],[85,101.6,2.1],[78.4,104.8,1.9],[72,108.4,2],[65,111.6,1.9],[57,113.4,1.7],[49,113.2,1.4],[43,111.2,1]],WO,{amb:.34,dif:.56,add:u=>u>.47&&u<.56?-.2:0}));
  part(()=>{tube([[97.6,78.2,1.4],[95.2,82.2,1.2]],ST,{amb:.4,dif:.6});tube([[41.4,109.8,1.3],[45.8,112.8,1.2]],ST,{amb:.4,dif:.6})});
  part(()=>line([[71,94.5],[91,119]],(x,y)=>(x+y)%3?WO[3]:WO[4],{sharp:1}),{out:'#17131c'});
  part(()=>fill([[88.4,117.6],[92.4,115.4],[95.8,124]],ST,(x,y)=>.98-(x-88)*.05-(y-115)*.05,{sharp:1}));
  part(()=>{for(const [a,b,c,d] of [[69,95.4,72.4,98.6],[71.6,92.6,75,96]])tube([[a,b,1],[c,d,1]],BO,{amb:.4,dif:.6})});
  part(()=>tube([[74.2,91,2.7],[77.4,99,2.3]],LE,{amb:.22,dif:.52,add:(u,nx,ny,x,y)=>y===94?-.18:0}));
  part(()=>{ball(78.6,103,2.9,3.1,LE,{amb:.26,dif:.54});for(let i=0;i<3;i++)put(77+i*2,104,LE[1])});
  // the near arm, hanging easy: sleeve, laced bracer, glove
  part(()=>{ball(39.4,106.4,2.5,3.1,LE,{amb:.28,dif:.54,rot:.2});tube([[41,105,1],[42,108.6,.9]],LE,{amb:.34,dif:.5});for(const x of [38,40])for(const y of [108,109])put(x,y,LE[1])});
  part(()=>tube([[48.6,78.8,3.4],[45,87,2.9],[42.8,93,2.6]],TU,{amb:.2,dif:.54,add:u=>u>.52&&u<.58?-.1:0}));
  part(()=>{tube([[43.2,91,2.9],[41.4,97,2.6],[40,103,2.1]],LE,{amb:.26,dif:.54});for(const y of [94,97,100])line([[37,y+.4],[46,y-.4]],LE[1],{sharp:1,over:1})});
  // the hood, pushed back: it stands behind her head, most of it on the far side of the face
  part(()=>{fill([[41,74],[36.8,66],[35,56],[35.6,46],[34.4,39],[38,34.4],[44,31],[51,28.8],[58,28.2],[64.6,30],[70.6,36],[74.4,46],[76,57],[75.4,67],[72,74]],G,folds((x,y)=>.5-(x-38)*.007-(y>60?(y-60)*.01:0),[[37.6,64,38,44,1.5,.13],[38,39,50,31,2,.16],[50,30,64,31.4,1.6,.1],[42,68,41,48,1.5,-.2],[41,47,49,35,1.5,-.18],[74,66,73.4,50,1.2,.08],[35.6,38,41,37,1.4,-.12]]));
    fill([[45,74],[42,64],[41.4,52],[44.4,41],[51,34],[59,31.6],[66,34],[70.6,41],[72.4,52],[72.4,64],[69,74]],G,.08)});
  // the hair behind the neck, and the neck in the shade of the chin
  part(()=>fill([[46,70],[42.6,62],[42,50],[45.4,40],[52,33.6],[60,31.6],[67,33.8],[71.6,41],[73.4,51],[72.8,62],[69.6,69]],HA,(x,y)=>.16+((x*3+y)%7===0?.12:0)));
  part(()=>fill([[54.6,64],[64.4,64],[63.4,70],[64.2,77],[54,77],[55,70]],SK,(x,y)=>.5-(y<72?.2:.04)-(x<57?.14:0),{sharp:1}));
  // the cloak's collar, thrown round the shoulders, and its clasp
  part(()=>fill([[41.6,77],[43.6,72],[47.4,69.6],[52,72],[58.6,76],[65,72.2],[69.4,69.8],[72.8,72.6],[74,77.4],[69,79.6],[64,80.4],[58.8,82.6],[53,81.4],[47,80.4]],G,folds((x,y)=>.5-(x-44)*.006,[[45,73,58,79.4,1.3,.17],[71,73.4,59.4,79.4,1.3,.12],[44,76,56,81.4,1,-.18],[73,76.4,62,81,1,-.18],[49,71.4,58,76.6,.9,-.16],[68,71.4,60,76.4,.9,-.14]])));
  part(()=>{for(const [x,y,c] of [[58,77,3],[59,77,4],[57,78,2],[58,78,4],[59,78,3],[60,78,2],[58,79,2],[59,79,1]])put(x,y,ST[c])});
  // the face, turned a little to the right
  S.face({eye:['#27401c','#56863a','#9fcf62'],brow:HA,shade:[[47,42],[46.6,56],[49,52],[52,48.4],[57,45.4],[62.6,42],[66.4,41.6],[69.4,46.6],[70.6,53],[71,42]]});
  // the hair: swept from a parting on the right, over the forehead and back behind the ear, into the braid
  {const o1=[[65.6,33.4],[58,31],[50.4,33.4],[44.8,40],[42,49],[42,58],[44,66.6]],i1=[[66,37.6],[61.4,41],[55.6,44],[50.6,47.4],[47.9,52.6],[47.4,60],[48.8,67]];
    part(()=>fill([...o1,[46.4,69],...i1.slice().reverse()],HA,strands(o1,i1,4.6,{base:.52,shine:.3,at:.36,w:.075,fall:.12}),{q:.1}),{out:'#1a0a12'});
    const o2=[[64.6,33.2],[69.4,36],[72.8,42.4],[74,50],[73.4,58],[71.4,65]],i2=[[65.4,37.6],[68.4,42],[70,48],[70.3,55],[70,60.6],[70,66]];part(()=>fill([...o2,...i2.slice().reverse()],HA,strands(o2,i2,2.7,{base:.42,shine:.24,at:.3,w:.09,fall:.1}),{q:.1}),{out:'#1a0a12'});
    // two loose locks from the parting
    part(()=>tube([[63.8,37,1.2],[60.6,40.4,1.3],[58.2,43.6,1],[56.8,46.4,.4]],HA,{amb:.36,dif:.44,q:.1}),{out:'#5a2018',skip:(x,y)=>y<41})}
  braid([[46.4,66,3],[47.4,72,3.5],[50,79,3.5],[51.6,86,3.1],[51.2,93,2.5]],HA,{step:3.9,tuft:8.5,tie:'#4f7f49',line:'#1f0a10'})},
/* Willow: long moss green hair with leaves in it, the hood pushed back between the antlers, a collar of leaves, a wrapped top, a skirt of leaves with a
   gold edge, the dark cloak. Her antlers, both flames with the hands in them and the vines are the first card's */
'hero/druid'(S){const {part,fill,tube,ball,folds,line,strands,plate,put,mix,leaf,move}=S,Y=4,
  G=['#141f16','#20331d','#30491f','#476324','#64802c','#869f3a','#a9bd52'],LF=['#12261a','#1c4122','#2b5f2b','#3f7d33','#5f9d3e','#8bbf4d'],CL=['#0f141c','#151d25','#1c282b','#253433','#30423b'],
  LE=['#1f1216','#37211f','#53342a','#6f4a36','#8c6446','#a98258','#c5a070'],TR=['#20131a','#351f22','#4c2d2a','#643e34','#7c5342','#946a52'],BT=['#20161a','#3a2a20','#57442a','#74603a','#94804a','#b09c60'],AU=['#4a3416','#7d5a22','#b08a3a','#d8b75c','#f2dd90'],
  HA=['#13180f','#26331a','#3f5226','#5f7433','#839645','#adb863','#d8d892'],SK=['#6b3f33','#95604a','#bd8763','#d9a67c','#ebbd92','#f5cfa6','#fde0bf'];
  const green=c=>c[1]>c[0]+24&&c[1]>92,antler=(x,y,c)=>(x>=26&&x<=49&&y<=50||x>=69&&x<=86&&y<=48)&&c[0]>c[1]+6&&c[0]>62;
  plate([24,25,86,141],{keep:(x,y)=>{const c=S.at(x,y);return y<=49&&(x<=40||x>=72)||x<=30&&y<92||x<=27||x>=80||y>=124&&(x<=41||x>=70)&&green(c)||y>139&&green(c)},bg:[56,30],ground:[56,139,30,3.6,'#1c2a22']});
  // the cloak: dark inside, green where its edges turn out
  part(()=>fill([[46,82],[40,96],[35,112],[31,127],[38,130],[46,127],[54,130],[63,127],[70,129.6],[78,126],[76,110],[73,96],[69,82]],CL,folds(.42,[[44,90,37,128,1.7,.2],[50,100,47,128,1.8,.18],[58,104,58,128,1.6,.14],[66,100,69,128,1.8,.18],[72,94,76,126,1.4,.14],[47,94,42,128,1.1,-.2],[62,100,64,128,1.1,-.2]])));
  part(()=>fill([[46,80],[40,90],[35,104],[31,118],[28.6,128],[32,130],[35.6,128],[37.4,114],[41,101],[46.6,89]],G,folds((x,y)=>.42-(y-80)*.002,[[42.6,86,30,126,1.3,.26],[42,92,33.4,128,1,-.3],[45,86,36,122,.9,.16]])));
  part(()=>fill([[70,80],[74,90],[77.6,104],[80,117],[80.6,126],[77,128],[74.8,116],[72,101],[68.6,89]],G,folds(.32,[[72.6,86,80,122,1.1,.24],[70.6,90,77,126,1,-.24]])));
  // legs: her weight is on the left one
  part(()=>tube([[63.2,106,5],[65.6,115,4.2],[66.4,125,3.2]],TR,{amb:.12,dif:.52}));part(()=>tube([[52.6,106,5.2],[51,115,4.3],[50.4,125,3.3]],TR,{amb:.17,dif:.56}));
  part(()=>{tube([[66.4,125,3.7],[67,130,3.3],[67.4,134.6,2.5]],BT,{amb:.16,dif:.52});S.foot(67.4,134.8,BT,1,.92)});part(()=>{tube([[50.4,125,3.8],[49.8,130,3.4],[49.4,134.6,2.6]],BT,{amb:.2,dif:.56});S.foot(49.4,134.8,BT,0,.92,.6)});
  for(const [x,k] of [[66.4,0],[50.4,.07]]){part(()=>fill([[x-4.4,122.6],[x,123.6],[x+4.4,122.4],[x+4,126],[x,127.4],[x-4,126.2]],BT,folds(.6+k,[[x-4,126,x+4,126,1,-.2]])));for(const y of [129.4,132])part(()=>line([[x-3.4,y],[x+3.6,y-.6]],LE[2]),{out:null})}
  // a wrapped top: bands of soft leather, one over the other
  part(()=>fill(move(S.BODY,0,Y),LE,(x,y)=>{const u=(y-(x-58)*-.62)%4.2,w=(y+x*.62)%4.4;return S.chest(0,Y,.2,.5)(x,y)+(w<.9?-.2:w<1.9?.09:0)}));
  // the skirt of leaves: big ones from the belt, gold along the edges, open over the left leg
  const pet=(p,k,v)=>{part(()=>fill(p,G,folds(k,v)));};
  pet([[60,101],[66,102],[70.4,109],[73,118],[68,116.6],[63.6,112],[60.4,106]],.42,[[62,103,71,116,1.6,.18],[61,106,66,114,1,-.2]]);
  part(()=>line([[60.4,106],[63.6,112],[68,116.8],[73,118.4]],(x)=>AU[x%3?3:2]));
  pet([[52,101],[47,104],[43,110],[39.6,119],[47,118.4],[54,114],[59,107],[62,101.6]],.5,[[50,103,42,117,1.9,.2],[54,104,50,115,1.2,-.2],[57,103,55,111,1.4,.14]]);
  part(()=>line([[39.6,119.4],[47,118.8],[54,114.4],[59,107.4],[62,102.6]],(x)=>AU[x%3?3:2]));
  for(const [x,y,l,a] of [[50,102,9,2.1],[54.6,103,9,1.8],[47.4,104.4,8.6,2.25],[62.8,103,8.6,1.15],[66,103.6,8,.95]])leaf(x,y,l,4,a,LF,{v:.52});
  part(()=>fill([[50.6,100.6],[58,102.4],[65.6,100.4],[66.2,103],[58,105.2],[49.8,103.4]],LE,(x,y)=>.5+(y<103?.16:0)-(x-46)*.006,{sharp:1}));part(()=>{ball(57.6,103.4,2.1,2.1,AU,{amb:.4,dif:.7});put(57,103,'#8bee7a');put(58,103,'#4aa84a')});
  // the hood, pushed back
  part(()=>{fill(move([[41,77],[35,68],[32.6,57],[33,48],[32.6,41],[37,35.6],[44,31.6],[52,29.4],[60,28.8],[67,30.8],[73,37],[77,47],[78.6,57],[78,68],[73,77]],0,Y-1),G,folds((x,y)=>.5-(x-38)*.007-(y>66?(y-66)*.01:0),[[36,68,35.6,48,1.4,.2],[36,42,50,33,1.8,.22],[50,32,66,33.4,1.4,.16],[39.6,72,38.6,52,1.3,-.24],[38.6,52,47,38,1.4,-.2],[33.6,58,34,46,1,-.1],[76.6,70,76,54,1.2,.16],[74.4,72,74,56,1,-.16]]));
    fill(move([[45,76],[42,66],[41.4,54],[44.4,43],[51,36],[59,33.6],[66,36],[70.6,43],[72.4,54],[72.4,66],[69,76]],0,Y),G,.08)});
  part(()=>fill(move([[46,72],[42.6,63],[42,51],[45.4,41],[52,34.6],[60,32.6],[67,34.8],[71.6,42],[73.4,52],[72.8,63],[69.6,71]],0,Y),HA,(x,y)=>.14+((x*3+y)%7===0?.12:0)));
  S.neck(SK,0,Y);
  // arms: a short leaf sleeve, bare elbows, bracers up to the hands in the flames
  part(()=>tube([[48.6,83,3.2],[42.6,90,2.7],[37.6,92.6,2.4]],SK,{amb:.3,dif:.52}));part(()=>tube([[39,92.6,2.7],[33,91.6,2.4],[27.4,89.6,2.1]],LE,{amb:.24,dif:.56,add:(u,nx,ny,x)=>x%3===0?-.12:0}));
  part(()=>tube([[67.6,83,3.1],[73,90,2.6],[77,92.4,2.3]],SK,{amb:.24,dif:.5}));part(()=>tube([[75.8,92.4,2.6],[80,91.4,2.3],[84.6,89.4,2]],LE,{amb:.2,dif:.52,add:(u,nx,ny,x)=>x%3===0?-.12:0}));
  for(const [x,y,a] of [[50,81,2.5],[48.6,82.6,2.15],[47.6,81,2.8],[66.4,81,.65],[68,82.6,1],[69,81,.35]])leaf(x,y,8,4.4,a,LF,{v:.6});
  // the collar: two rows of leaves round the neck
  for(const [x,y,l,a] of [[47,79,8,2.4],[50.4,81,8,2.05],[54,82.6,8,1.75],[58.4,83,8.4,1.5],[62.6,82.4,8,1.25],[66,80.6,8,.95],[69.4,78.6,8,.7]])leaf(x,y,l,5,a,LF,{v:.5});
  for(const [x,y,l,a] of [[46.4,76.4,7,2.6],[49.4,78,7,2.2],[52.6,79.4,7,1.9],[56.4,80,7,1.65],[60.4,80,7,1.45],[64.2,79,7,1.15],[67.4,77.6,7,.85],[70.4,76,7,.5]])leaf(x,y,l,4.6,a,LF,{v:.68});
  S.face({y:Y,skin:SK,eye:['#25611c','#5cb43a','#c6f68a'],brow:LE,lips:['#a4584a','#74302f','#cc7462','#e8a48e'],shade:[[47,42],[46.4,58],[48.4,54],[50.4,49.4],[55,45],[59.4,41],[64,43.6],[67.6,48],[70.2,55],[71,42]],shadeCol:'#5a5a2c'});
  // long hair from a parting in the middle, down in front of both shoulders
  {const o1=[[60,36.4],[52.6,35.6],[45.6,41],[42,50],[41,60],[40,72],[38,84],[38.6,95],[42.6,106]],i1=[[60,41],[55.4,45.6],[50.6,51],[48,58],[47.4,67],[49.6,77],[49.6,87],[47.6,97],[43.6,106]];
    part(()=>fill([...o1,...i1.slice().reverse()],HA,strands(o1,i1,4,{base:.54,shine:.36,at:.15,w:.05,more:[[.4,.05,.24],[.72,.06,.26]],fall:.1}),{q:.1}),{out:'#0c1610'});
    const o2=[[59.4,36.2],[66.4,36.4],[72,42],[74.8,51],[75.4,62],[76.2,74],[78,85],[76.4,95],[73,103]],i2=[[59.8,41],[64.8,45.4],[68.6,51],[70.4,58],[70.2,67],[69.2,76],[70.4,86],[71.6,95],[72.2,103]];part(()=>fill([...o2,...i2.slice().reverse()],HA,strands(o2,i2,3,{base:.46,shine:.32,at:.13,w:.05,more:[[.42,.05,.2],[.74,.06,.22]],fall:.08}),{q:.1}),{out:'#0c1610'});
    part(()=>tube([[44,64,1.3],[42.4,76,1.5],[44.6,88,1.4],[42.6,99,1]],HA,{amb:.4,dif:.46,q:.1}),{out:null})}
  // a circlet of vine from antler to antler, leaves in the hair
  part(()=>line([[46.6,49.6],[52,46],[59,44.6],[66,45.4],[71.4,48.6]],(x)=>LE[x%4?3:2]),{out:'#141812'});
  S.restore([26,25,86,50],antler);
  for(const [x,y,l,a] of [[59,45,5,1.4],[55.4,45.6,4.6,2.4],[62.8,45,4.6,.6],[47,49,5.4,2.6],[71,48,5,.5],[42.4,73,5,2.2],[74.8,70,5,.9],[45,90,4.6,.4]])leaf(x,y,l,3.4,a,LF,{v:.78})},
/* Riley: a high ponytail pulled through her headband, violet eyes, a short jacket open over the purple tee, slim jeans, sneakers, a hand on her hip. The bat,
   the hand on it and the tails of the headband are the first card's */
'hero/prodigy'(S){const {part,fill,tube,ball,folds,line,strands,plate,put,mix,move,at}=S,Y=5,SK=TONES.skin,
  JK=['#140d1a','#231527','#361e36','#4b2b47','#633a5a','#7d4e70','#9a6a8a'],TE=['#1d1030','#2e1849','#432465','#5a3283','#7444a3','#9562c4'],JE=['#10131f','#1b2233','#28324a','#384560','#4b5a76','#687893'],BA=['#171030','#251a4a','#352766','#4a3a88','#6553a8'],
  HA=['#1c0f12','#341c18','#4f2c20','#6b3f2a','#885638','#a8744a','#d0a272'],WH=['#8f8ca4','#bcbacb','#e0dfe8','#fbfbff'],SH=['#1f0f28','#3a1c42','#55295c','#743b78','#955697'],WO=['#4a2f22','#7a5232','#a87a45','#cfa35c','#eecb84'];
  const warm=(r,g,b)=>r>g+14&&r>78,left=S.cells([[14,43,31,58]],warm),tail=S.cells([[28,47,37,64]],(r,g,b)=>b>r+8&&b>50&&b>g+18),hand=S.cells([[70,68,78,77],[77,70,92,83],[90,77,99,87]],(r,g,b,x,y)=>!(x<74&&y>74)&&!(x<89&&y>81&&r<120),1,[86,60,40]);
  plate([24,25,99,142],{keep:(x,y)=>left(x,y)||tail(x,y)||y<=41&&x>=88||x>=99,bg:[86,60],ground:[56,138.4,32,4.4,'#1a1c2c']});
  // the ponytail, high at the back of her head
  part(()=>tube([[53,37,3],[47,31.4,4.4],[40,30.6,5],[34.4,34.6,4.7],[31.8,40.6,3.6],[33,46,1.8],[35.6,48.6,.5]],HA,{amb:.2,dif:.62,q:.12,add:(u,nx,ny,x,y)=>{const a=(nx*.8+ny)*2.6+u*2,f=a-Math.floor(a);return(f<.24?-.2:f>.7?.08:0)+.16*Math.exp(-Math.pow((u-.42)/.09,2))}}));
  part(()=>tube([[38,34,1.2],[34.6,40,1.4],[36.4,46,1],[39.4,49,.4]],HA,{amb:.36,dif:.5,q:.1}),{out:'#1a0a12'});
  // the bat behind her neck
  part(()=>tube([[62,72.4,1.5],[70,75,1.4],[78,78.6,1.4]],WO,{amb:.3,dif:.6}));
  // slim jeans, one knee bent; high sneakers
  part(()=>tube([[63,106,5.2],[65.4,116,4.1],[66.4,127,3.1]],JE,{amb:.12,dif:.54,add:(u,nx)=>Math.abs(nx-.55)<.12?-.14:0}));
  part(()=>tube([[52.6,106,5.4],[49,116,4.3],[46,127,3.2]],JE,{amb:.18,dif:.58,add:(u,nx,ny,x,y)=>(Math.abs(nx+.6)<.12?-.12:0)+(y>115&&y<118?.08:0)}));
  const shoe=(x,y,d)=>{part(()=>{tube([[x,y-7,3.5],[x+d*.4,y-1,3.3]],SH,{amb:.24,dif:.6});S.foot(x+d*.4,y,SH,d,1.06,.6)});part(()=>{const L=d?[[x-2.6,y+3.4],[x+7.6,y+3.4],[x+7.6,y+5.8],[x-2.8,y+5.8]]:[[x-5.4,y+3.4],[x+3.4,y+3.4],[x+3.4,y+5.8],[x-5.6,y+5.8]];fill(L,WH,(X,Y)=>Y<y+4?.95:.62,{sharp:1})});
    for(const j of [0,2])line([[x-1.6,y-4+j],[x+1.8,y-4+j]],WH[2],{sharp:1});for(let i=0;i<3;i++)put(x+(d?4.4:-4)+i*(d?1:.9),y+2,WH[3])};
  shoe(66.6,133.4,1);shoe(45.4,133.8,0);
  // the tee: a fitted one, a little of her waist, then the belt
  part(()=>fill(move(S.BODY,0,Y),TE,(x,y)=>S.chest(0,Y,.2,.52)(x,y)+(y>95&&(x+y*2)%5===0?-.1:0)));
  part(()=>fill([[51,102.4],[58,103.6],[65,102.2],[65.4,105],[58,106.8],[50.4,105.4]],TONES.leather,(x,y)=>.42+(y<104?.16:0),{sharp:1}));part(()=>fill([[56,103],[60,103],[60,106.4],[56,106.4]],TONES.steel,(x,y)=>.95-(x-55)*.12,{sharp:1}));
  // the arm that carries the bat
  part(()=>tube([[67.8,83.4,3.6],[73.6,91,3.3],[79,94,3]],JK,{amb:.14,dif:.56}));part(()=>tube([[79,94.4,3],[82.6,89,2.8],[84.4,83.6,2.5]],JK,{amb:.18,dif:.58,add:u=>u>.8?.14:0}));
  // the jacket: short, open, with bright zips; it follows her waist
  const jack=(p,k,f)=>part(()=>fill(p,JK,(x,y)=>S.chest(0,Y,k,.5)(x,y)*.7+f(x,y)));
  jack([[50,79],[47.4,84],[46.6,91],[48.4,96.6],[47.6,102],[52.6,103],[53.6,96],[53.4,88],[55.4,81]],.3,folds(.06,[[51,83,50,101,1.2,.12],[48.4,96,53,95,.9,-.14]]));
  jack([[62,81],[63.6,88],[63.2,96],[64,103],[68.8,101.6],[67.8,96],[69.6,90],[69.4,84],[66.4,79]],.24,folds(.02,[[66.6,84,66,100,1.1,.1],[63.4,95,68,96,.9,-.14]]));
  part(()=>line([[55.2,82],[53.8,88],[53.8,96],[52.8,102.4]],y=>WH[1]),{out:null});part(()=>line([[62.2,82],[63.4,88],[63.2,96],[63.8,102.4]],WH[1]),{out:null});for(const [a,b] of [[54,97],[53,101],[63,97],[63,101]])put(a,b,WH[3]);
  // the hood of her jacket's collar lies behind the neck; hair at the nape
  part(()=>fill([[44.6,80],[47,75],[52,72.6],[65,72.6],[69.6,75],[72,80],[67,83],[62,85],[58,82],[54.6,85],[49.6,83]],JK,folds(.42,[[47,77,54,83.4,1.2,.2],[70,77.4,62.6,83.4,1.1,.14],[52,74,65,74,1,-.2]])));
  part(()=>fill(move([[47,70],[43.4,62],[42.6,52],[45.6,42],[52,35.6],[60,33.6],[67,35.8],[71.4,42],[73,52],[72.6,60],[69.6,68]],0,Y),HA,(x,y)=>.16+((x*3+y)%7===0?.1:0)));
  S.neck(SK,0,Y);part(()=>fill([[53.6,79],[58,83.4],[62.6,79],[64.4,80],[58,86],[52,80]],TE,.62,{sharp:1}),{out:null});
  // the arm with the hand on her hip
  part(()=>{ball(47.4,105.6,2.9,2.3,SK,{amb:.4,dif:.5});line([[46,106],[49.6,106.6]],SK[1],{sharp:1})});
  part(()=>tube([[48.4,83.6,3.8],[41.6,91.6,3.5],[37.4,97.6,3.1]],JK,{amb:.22,dif:.6}));part(()=>tube([[37.4,97.6,3.1],[40.8,102.4,2.8],[44.6,104.8,2.5]],JK,{amb:.24,dif:.6,add:u=>u>.84?-.16:u>.7?.1:0}));
  S.face({y:Y,skin:SK,eye:['#33185e','#7b48cc','#c79ff8'],look:'cat',brow:HA,brows:'sharp',mouth:'smirk',jaw:.05,lips:['#a4484e','#742632','#cf6470','#ee9c9c'],shade:[[47,42],[46.8,50],[58,47],[70.4,49],[71,42]],shadeCol:'#6a3040',shadeK:.36});
  // hair pulled back over the ears, two loose locks at the cheeks
  {const o1=[[61,37.2],[53,36.6],[46.6,41],[43,48],[42.4,57],[44,66]],i1=[[62,47],[56,47.6],[51,49.6],[48,53.6],[47.6,60],[48,67]];part(()=>fill([...o1,...i1.slice().reverse()],HA,strands(o1,i1,4.4,{base:.52,shine:.32,at:.32,w:.07,fall:.06}),{q:.1}),{out:'#1a0a12'});
    const o2=[[60,37],[67,38],[71.6,43.6],[73.6,51],[73.2,59],[72,65]],i2=[[61,47],[66,47.6],[69.2,50.6],[70.2,56],[70,61],[70.4,65.6]];part(()=>fill([...o2,...i2.slice().reverse()],HA,strands(o2,i2,3.2,{base:.44,shine:.26,at:.3,w:.08,fall:.06}),{q:.1}),{out:'#1a0a12'})}
  part(()=>tube([[47.4,56,1.6],[45.4,63,1.9],[46.6,70,1.5],[49,75.6,.5]],HA,{amb:.34,dif:.5,q:.1}),{out:'#1a0a12'});part(()=>tube([[71,57,1.3],[72.4,64,1.4],[71.4,70.6,.5]],HA,{amb:.28,dif:.46,q:.1}),{out:'#1a0a12'});
  // the headband with its bright dots, knotted behind
  part(()=>fill([[43,53.4],[47,49.4],[53,46.4],[60,45.2],[67,46.4],[72.6,50],[73.4,54.2],[68,51.4],[60,50.4],[52.6,51.8],[47,54.6],[43.4,58.2]],BA,(x,y)=>.62-(x-44)*.008-(y>51?.14:0),{sharp:1}));
  for(const [x,y,c] of [[47,52,'#cfb6f2'],[50,50,'#8f7fd8'],[52,48,'#f2e6ff'],[55,49,'#b48ae0'],[57,47,'#efe2ff'],[59,49,'#8f7fd8'],[62,47,'#f2d9f2'],[64,49,'#cfb6f2'],[66,48,'#8f7fd8'],[69,50,'#f2e6ff'],[71,52,'#b48ae0'],[45,55,'#8f7fd8']])put(x,y,c);
  part(()=>ball(41.4,54.6,2.6,2.4,BA,{amb:.4,dif:.6}));
  // a few strands spill over the band
  for(const p of [[[60,39,1.1],[57,43,1.2],[54.4,48,1],[53.8,52,.4]],[[61.6,39,1],[64.4,43,1.1],[66,48,.9],[66,51.4,.4]],[[59,39,1],[59.6,44,1],[61.4,49,.5]]])part(()=>tube(p,HA,{amb:.46,dif:.44,q:.1}),{out:'#2a1018',skip:(x,y)=>y<44});
  S.restore([69,66,99,88],(x,y)=>hand(x,y))},
/* Agatha: an older woman, her grey hair in a bun, gold-rimmed glasses, a long black coat cut to her waist, a brown waistcoat with gold buttons, one hand in the
   pocket. The open book, its violet sparks and the hand under it are the first card's */
'hero/sage'(S){const {part,fill,tube,ball,folds,line,strands,plate,put,mix,move}=S,Y=3,AU=['#4a3416','#7d5a22','#b08a3a','#d8b75c','#f2dd90'],
  CO=['#0c0c13','#16161e','#212127','#2f2f31','#403f3e','#54534e','#6c6a64'],WA=['#2a1416','#45211f','#63302a','#804034','#9a5342','#b56d54'],WH=['#8f8c9c','#b9b6c0','#dcd9dc','#f6f3ee'],TR=['#120e18','#1d1822','#2a232d','#38303a','#4a404a'],
  HA=['#2c2a34','#474550','#67656f','#888690','#abaab2','#cdccd2','#f0eff1'],SK=['#6b3c36','#94604f','#ba8068','#d49c7f','#e6b598','#f2c9ac','#fadcc4'],BL=['#0c0a10','#1c1822','#302a36','#4a424e','#7a7280'];
  const bs=S.inside([[73,77],[76,71],[80,70],[90,76],[96,68],[104,69],[104,78],[101,90],[97,96],[91,102],[82,99],[73,96],[71.6,90]],{sharp:1}),sk=S.cells([[78,53,98,76]],(r,g,b)=>b>g+24&&b>84,0,[84,46]),book=(x,y)=>bs.has(x,y)||sk(x,y);
  plate([24,25,104,142],{keep:(x,y)=>book(x,y)||x>=89&&y<=41||x<=21&&y<=41,bg:[84,46],ground:[56,138.6,32,4.4,'#4a3434']});
  // the back of the coat, seen between the legs
  part(()=>fill([[50,98],[46,112],[43,128],[52,131],[60,131],[70,129],[69,112],[65,98]],CO,.1));
  // trousers and shoes
  part(()=>tube([[62,104,4.6],[64,117,4],[65.4,131,3.4]],TR,{amb:.14,dif:.5,add:(u,nx)=>Math.abs(nx+.1)<.12?.12:0}));part(()=>tube([[54,104,4.7],[52.6,117,4.1],[51.6,131,3.5]],TR,{amb:.18,dif:.54,add:(u,nx)=>Math.abs(nx+.1)<.12?.12:0}));
  part(()=>{S.foot(66,134.2,BL,1,1.02,.5);put(70,137,BL[4]);put(71,137,BL[4])});part(()=>{S.foot(51.4,134.4,BL,0,1.02,.56);put(48,137,BL[4])});
  // waistcoat, shirt and collar
  part(()=>fill(move(S.BODY,0,Y),WA,S.chest(0,Y,.2,.54)));part(()=>fill([[50.6,99],[58,101],[65,99],[66,106],[59.4,109],[58,106.4],[56.4,109],[49.6,106]],WA,folds(.5,[[53,100,52,107,1,.14],[58,100,58,108,.9,-.2],[63,100,64,106,1,.08]])));
  for(let i=0;i<6;i++){put(58,86+i*3.4,AU[4]);put(58,87+i*3.4,AU[1])}
  // the far side of the coat and the sleeve behind the book
  part(()=>tube([[67.6,81.6,3.6],[73,90,3.4],[77,97,3.2],[84,101,2.8]],CO,{amb:.14,dif:.52}));
  part(()=>fill([[63.8,79],[68.6,80.4],[70,86],[67.8,92],[66.6,97],[69.4,106],[73,118],[75.6,129],[70.6,131.4],[66.6,130],[65.6,116],[63.8,104],[62.6,96],[63.4,88],[62,83]],CO,folds(.36,[[67,84,66,96,1.2,.14],[66,98,72.4,129,1.6,.18],[68.6,100,74.6,126,1,-.18],[64,98,67.4,128,1,.12]])));
  // the near side: fitted to the waist, then wide to the hem
  part(()=>fill([[52,79],[47.6,80.6],[46.4,86],[48.4,92],[49.4,97],[46,106],[41.4,118],[38.4,129.6],[43.4,132],[48.4,130.4],[50.4,117],[52.4,105],[53.4,97],[52.6,88],[54.4,83]],CO,folds(.46,[[49.6,84,50.6,96,1.3,.16],[50,98,42.4,129,1.7,.22],[47.4,102,40.4,128,1,-.2],[51.6,99,47.6,129,1,.14],[48.6,96.6,53,96.6,.8,-.18]])));
  // lapels
  part(()=>fill([[53.6,77],[50,80.6],[51.6,88],[54.6,94],[56.4,87],[57,82]],CO,folds(.6,[[52,81,55,92,1,.12]]),{sharp:1}));part(()=>fill([[63,77],[66.6,80.6],[65,88],[62.4,94],[60.4,87],[59.6,82]],CO,folds(.5,[[65,81,62.4,92,1,.12]]),{sharp:1}));
  // hair at the nape, then the bun
  part(()=>fill(move([[47.4,66],[43.4,60],[42.6,51],[45.6,42],[52,35.6],[60,33.6],[67,35.8],[71.4,42],[73,52],[72,60],[69,66]],0,Y),HA,(x,y)=>.16+((x*3+y)%7===0?.1:0)));
  part(()=>ball(48,34.6,6.6,6,HA,{amb:.24,dif:.72,q:.12,add:(p,q)=>{const a=Math.atan2(q,p),r=Math.hypot(p,q),f=(a*1.6+r*3.4)%1;return(f<0?f+1:f)<.26?-.17:0}}));part(()=>line([[52,40.4],[49,41.2],[45,40.2]],AU[2]),{out:'#1a1420'});
  S.neck(SK,0,Y);
  // collar and tie
  part(()=>{fill([[53.6,77],[57.6,83.4],[52.6,84.6],[51.4,79]],WH,(x,y)=>.9-(y-77)*.05,{sharp:1});fill([[63,77],[59,83.4],[64,84.6],[65.6,79]],WH,(x,y)=>.76-(y-77)*.05,{sharp:1})});part(()=>{fill([[57,82],[60,82],[60.6,87.6],[58.4,90],[56.4,87.6]],BL,(x,y)=>.6-(x-57)*.1)},{out:'#08070c'});
  // the arm with the hand in the pocket
  part(()=>tube([[48.4,82,3.8],[42.6,90,3.7],[39.6,97,3.4],[42.4,103.6,3.2],[46.4,107,3]],CO,{amb:.2,dif:.6,add:u=>u>.5&&u<.56?-.12:u>.93?-.2:0}));part(()=>line([[42.6,107.6],[46.6,110.4],[50.6,109.4]],CO[5]),{out:null});
  // a kind older face: soft lines at the eyes and the mouth
  S.face({y:Y,skin:SK,eye:['#3d2a66','#7d58b8','#c5aaea'],look:'calm',brow:HA,brows:'kind',browUp:1,mouth:'smile',jaw:-.03,blushK:.26,lips:['#9a5650','#6f3638','#bd756b','#dba094'],shade:[[47,42],[46.6,49],[52,45.4],[59,43.6],[66,45],[70.6,50],[71,42]],shadeCol:'#7a4a48',shadeK:.3,
    paint:(X,Q)=>{for(const [x,y,c] of [[48,57,2],[48,59,2],[69,57,2],[54,61,3],[55,62,2],[55,63,2],[64,62,2],[52,60,3],[53,60,3],[65,60,3],[66,60,3],[56,44,4],[57,44,4],[58,44,4],[59,44,4],[62,44,4],[63,44,4]])put(x+X,y+Q,SK[c])}});
  {const o1=[[63,37],[55,35.4],[47.6,39.6],[43.6,47],[42.6,55],[44.4,63]],i1=[[63.6,44.4],[57.4,45],[51.6,47.6],[48.2,52.4],[47.4,58],[47.6,63.6]];part(()=>fill([...o1,...i1.slice().reverse()],HA,strands(o1,i1,4.6,{base:.52,shine:.34,at:.34,w:.09,more:[[.7,.05,.14]],fall:.08}),{q:.1}),{out:'#15131c'});
    const o2=[[62,36.8],[68,38.6],[72.2,44.6],[73.8,52],[73,59],[71,64]],i2=[[62.8,44.4],[67,45.4],[69.8,49.6],[70.4,55],[70,60],[69.8,64]];part(()=>fill([...o2,...i2.slice().reverse()],HA,strands(o2,i2,3,{base:.46,shine:.3,at:.32,w:.09,fall:.08}),{q:.1}),{out:'#15131c'});
  }
  // the glasses
  for(const [x0,x1] of [[48,57],[61,70]]){for(let x=x0+1;x<x1;x++){put(x,53,AU[3]);put(x,63,AU[2])}for(let y=54;y<63;y++){put(x0,y,AU[y<57?4:3]);put(x1,y,AU[2])}put(x0+2,61,mix('#ffffff',SK[5],.3));put(x0+3,60,mix('#ffffff',SK[5],.3))}
  for(let x=58;x<61;x++)put(x,56,AU[3]);for(let x=44;x<48;x++)put(x,56,AU[2]);
  S.restore([72,53,104,104],(x,y)=>book(x,y))},
/* Miriam: straight silver hair behind the shoulders, blue eyes, a black cassock with a waist, the cream stole. The book, the censer with its light and both hands
   are the first card's */
'hero/exorcist'(S){const {part,fill,tube,ball,folds,line,strands,plate,put,mix,move}=S,SK=TONES.skin,AU=['#5a3a14','#8f6420','#c9912c','#efbb45','#ffe9a0'],
  CA=['#0b0b14','#14151e','#1f202a','#2c2c37','#3a3a45','#4c4b56','#63626d'],ST=['#8a6f55','#b89a74','#d8c6a4','#ece2cb','#fbf7ea'],HA=['#3b3a48','#5b5a6a','#807f8e','#a5a4b1','#c8c7d1','#e4e3ea','#fcfcff'],BL=['#0c0a10','#1c1822','#302a36','#4a424e','#7a7280'];
  const bs=S.inside([[23,76],[27,75.6],[33,81],[39,82.6],[46,79],[53.6,79.6],[54.4,98],[44,102.4],[33,102.4],[30,97],[25,88]],{sharp:1}),bk=(x,y)=>bs.has(x,y),ce=S.cells([[84,50,98,64],[82,64,99,115]],(r,g,b,x,y)=>r>b+50&&r>110||r+g+b>560||y<64&&r>g+20&&r>80,1,[74,60]),sp=S.cells([[11,53,32,73],[75,82,84,120],[77,40,86,49]],(r,g,b)=>r>g+30&&r>140||r+g+b>500,0,[74,60]);
  plate([22,25,100,142],{keep:(x,y)=>sp(x,y)||ce(x,y)||x>=89&&y<=41||x<=21&&y<=41,bg:[74,60],ground:[56,138.6,32,4.4,'#4a3434']});
  // straight hair down her back
  {const o=[[47,50],[42.6,60],[40.4,74],[39.4,90],[41,103]],i=[[70,50],[73,60],[74.8,74],[76,88],[74.6,101]];part(()=>fill([...o,[50,105],[60,103],[68,104],...i.slice().reverse()],HA,strands(o,i,11,{base:.42,shine:.2,at:.55,w:.08,more:[[.85,.06,.12]],fall:.06}),{q:.1}),{out:'#1a1924'})}
  // shoes, then the cassock: a waist, then straight folds to the floor
  part(()=>{S.foot(65.6,134.2,BL,1,.95,.5);put(69,137,BL[4]);put(70,137,BL[4])});part(()=>{S.foot(50.4,134.4,BL,0,.95,.56);put(47,137,BL[4])});
  part(()=>fill([[50.8,94],[49,101],[45.6,112],[42.4,124],[40.4,133],[46,135],[53,134],[59,135.4],[66,134],[72.6,134.6],[74.4,132],[71.4,119],[67.4,106],[65,94]],CA,folds((x,y)=>.42-(x-44)*.004,[[52,97,44.6,133,1.7,.22],[54,98,50.6,133,1.2,-.2],[57,99,56,133,1.7,.16],[61,98,62.6,133,1.2,-.2],[63.4,98,68.6,133,1.7,.16],[50,100,42,130,1,-.14],[65.4,100,73,131,1,-.12]])));
  part(()=>fill(S.BODY,CA,S.chest(0,0,.16,.5)));for(let i=0;i<7;i++)put(58,93+i*5.6,CA[5]);
  part(()=>fill([[51,92.4],[58,94],[65,92.2],[65.6,95.4],[58,97.4],[50.4,95.6]],CA,(x,y)=>.66-(y>94?.24:0),{sharp:1}));
  // the raised arm with the censer
  part(()=>tube([[66.4,78.4,3.6],[74.4,78.6,3.3],[80.4,74.6,3.1],[84.6,68.4,3.2],[87,63.6,3.3]],CA,{amb:.18,dif:.6,add:u=>u>.9?-.14:u>.8?.12:0}));
  // the stole, over both shoulders, gold at its ends
  part(()=>{fill([[63.6,76],[67.4,78.4],[66.4,88],[66,97],[68.2,110],[62.6,111],[61.8,97],[62.6,88],[61,79]],ST,folds(.72,[[66,80,66.6,109,.8,-.18],[62.4,84,63.4,109,.8,.12]]),{sharp:1});for(const y of [107,109])line([[62,y],[69,y-.4]],AU[2],{sharp:1,over:1})});
  part(()=>{fill([[53,76],[49,78.4],[50,88],[50.4,97],[47.4,110],[53,111],[54.4,97],[53.6,88],[55.6,79]],ST,folds(.8,[[50,80,48.6,109,.8,.12],[54,84,52.6,109,.8,-.2]]),{sharp:1});for(const y of [107,109])line([[46,y-.4],[54,y]],AU[2],{sharp:1,over:1})});
  for(const [x,y] of [[65,102],[50,103]]){for(let i=-2;i<=3;i++)put(x,y+i,AU[2]);for(let i=-1;i<=1;i++)put(x+i,y,AU[2]);put(x,y-2,AU[3])}
  // the cross on its chain
  part(()=>{line([[54,77],[56,82],[58.6,85]],AU[2]);line([[63,77],[61,82],[59,85]],AU[2])},{out:null});part(()=>{fill([[58,84],[60,84],[60,93],[58,93]],AU,(x,y)=>.9-(x-58)*.3,{sharp:1});fill([[56,86],[62,86],[62,88],[56,88]],AU,(x,y)=>.86-(x-56)*.06,{sharp:1})});
  // the arm that holds the book
  part(()=>tube([[48.6,79,3.8],[44,90,3.6],[38.6,101,3.6],[33.4,104.4,3.5],[29.4,99,3.2]],CA,{amb:.22,dif:.6,add:u=>u>.52&&u<.58?-.12:0}));
  part(()=>fill([[46.6,66],[43,60],[42.4,50],[45.6,40],[52,33.8],[60,31.8],[67,33.8],[71.4,41],[73.2,51],[72.6,62],[69.6,68]],HA,(x,y)=>.2+((x*3+y)%7===0?.12:0)),{out:'#1a1924'});
  S.neck(SK);part(()=>fill([[53.4,73.6],[58,76.6],[63.6,73.6],[65,77.4],[58,80.6],[52,77.4]],CA,.5,{sharp:1}));part(()=>fill([[56,75.6],[60.6,75.6],[60.6,78],[56,78]],ST,.95,{sharp:1}));
  S.face({eye:['#1f4560','#3f86b0','#a6def4'],brow:HA,browUp:0,brows:'level',mouth:'flat',lips:['#a4504e','#742c34','#c9686a','#e89a94'],shade:[[47,42],[46.4,58],[48.4,52],[51,47],[56,43.6],[61,40.6],[65,43],[68.6,47.4],[70.4,54],[71,42]],shadeCol:'#5a4a66',shadeK:.32});
  // straight from a parting on the right, tucked behind the shoulders
  {const o1=[[64,33.2],[56,31.2],[48.6,35],[43.6,43],[41.8,54],[41.6,66],[41,76]],i1=[[64.4,38],[59,41.4],[53,46],[49,51.4],[47.6,58],[47.6,66],[46.4,76]];part(()=>fill([...o1,[43.6,78],...i1.slice().reverse()],HA,strands(o1,i1,4.6,{base:.56,shine:.32,at:.3,w:.06,more:[[.62,.05,.14]],fall:.08}),{q:.1}),{out:'#1a1924'});
    const o2=[[63,33],[69,36.4],[73,44],[74.4,54],[74.4,65],[74.8,75]],i2=[[63.8,38],[67.6,42.6],[69.8,49],[70.4,56],[70.2,65],[70.6,75]];part(()=>fill([...o2,[73,77],...i2.slice().reverse()],HA,strands(o2,i2,2.8,{base:.48,shine:.28,at:.28,w:.07,more:[[.6,.05,.12]],fall:.08}),{q:.1}),{out:'#1a1924'})}
  S.restore([22,40,106,124],(x,y)=>bk(x,y)||ce(x,y)&&x>=80)},
/* Nova: brown hair that floats up from her head, violet eyes, a dark fitted suit with the violet gem, trousers, purple boots, the cloak spread wide with stars in its
   lining. The black hole, the rocks and her hands are the first card's */
'hero/gravity-mage'(S){const {part,fill,tube,ball,folds,line,strands,plate,put,mix,move}=S,Y=3,SK=TONES.skin,
  SU=['#100e1a','#1b1928','#282637','#373548','#4a485d','#605e74','#7c7a92'],CK=['#0f0d1c','#1a1830','#292644','#3a365c','#524d78','#6d6896','#8f8ab6'],LN=['#120a26','#1c1038','#28174c','#362062'],VI=['#2c1458','#4c2590','#7440c8','#9d68ee','#cba4ff','#f0e2ff'],
  BT=['#1c1030','#321c50','#4d2f74','#6c4699','#8e64bc','#b48adc'],HA=['#1c0f14','#35201f','#523329','#714a36','#926547','#b38a62','#d8b48a'];
  const bg=[84,72,40],hands=S.cells([[14,76,30,90],[83,75,99,88]],(r,g,b,x,y)=>r>g+24&&r>90,1,bg),rocks=(x,y)=>x<=41&&y<=37||x>=82&&y<=71||x<=19&&y>=90&&y<=101||x>=88&&y>=94&&y<=107,hole=(x,y)=>x<=35&&y<=75&&!(x>=32&&y>=67);
  plate([12,25,100,142],{keep:(x,y)=>hands(x,y)||rocks(x,y)||hole(x,y),bg:[84,72],ground:[56,138.6,32,4.4,'#241a36']});
  // the cloak, thrown open: its lining full of stars, and its turned edges
  part(()=>fill([[48,80],[39,88],[30,96],[24,110],[21,124],[28,127],[38,123],[48,126],[58,124],[68,126],[78,123],[88,127],[90,122],[86,108],[80,95],[73,87],[67,80]],LN,folds(.42,[[42,90,28,124,1.8,.24],[47,96,40,122,1.6,.2],[52,100,50,124,1.4,.14],[66,96,72,122,1.6,.2],[72,90,84,124,1.8,.24],[45,92,34,123,1,-.18],[69,92,78,123,1,-.18]])));
  for(const [x,y,c] of [[33,102,4],[30,110,3],[36,108,3],[39,99,3],[28,118,4],[34,117,5],[42,112,3],[44,104,4],[39,120,3],[46,119,3],[72,100,3],[76,106,5],[74,113,3],[80,111,4],[70,118,3],[78,119,3],[84,117,4],[83,122,3],[57,119,4],[55,112,3],[60,115,3],[37,95,3],[77,97,4]])put(x,y,VI[c]);
  part(()=>fill([[46,81],[37,89],[29,97],[22,110],[17.6,123],[19.4,130],[24,131],[26,122],[29,110],[35,99],[42,92],[48,87]],CK,folds(.44,[[42,86,20,126,1.5,.24],[38,92,24,128,1,-.24],[30,99,19.6,122,.9,.14]])));
  part(()=>fill([[70,81],[78,89],[85,97],[91,110],[94,122],[92,129],[87.6,130],[86,121],[83,109],[77,98],[71,92],[67,87]],CK,folds(.34,[[73,86,91,125,1.4,.22],[76,92,88,128,1,-.2]])));
  // trousers and boots
  part(()=>tube([[63.2,104,5.2],[65.8,114,4.4],[66.8,124,3.4]],SU,{amb:.14,dif:.54}));part(()=>tube([[52.6,104,5.4],[50.6,114,4.5],[49.8,124,3.5]],SU,{amb:.19,dif:.58}));
  for(const [x,d,k] of [[67,1,0],[49.4,0,.06]]){part(()=>{tube([[x,122,3.8],[x+d*.4,128,3.6],[x+d*.6,134,2.7]],BT,{amb:.18+k,dif:.56,add:(u,nx,ny,X,Q)=>Q===129?-.14:0});S.foot(x+d*.6,134.2,BT,d,1,.54+k)});part(()=>fill([[x-4.6,120.4],[x,121.4],[x+4.6,120.2],[x+4.2,124],[x,125.2],[x-4.2,124.2]],BT,folds(.66+k,[[x-4,124,x+4,124,1,-.2]])));part(()=>ball(x,122.8,1.2,1.2,VI,{amb:.5,dif:.6}),{out:null})}
  // the suit, its split skirt edged with violet, belt and gem
  part(()=>fill(move(S.BODY,0,Y),SU,S.chest(0,Y,.2,.54)));
  part(()=>fill([[65,99],[67.4,104],[71,113],[72.6,119],[67,117],[62.8,110],[60.4,104],[61,99]],SU,folds(.42,[[63,102,69,116,1.4,.18]])));part(()=>fill([[51,99],[48,104],[43.4,113],[41.4,119.6],[48,118.6],[54,113],[58.4,106],[59.4,99]],SU,folds(.5,[[51,102,44,117,1.6,.2],[55,102,50,114,1.1,-.18]])));
  part(()=>line([[41.4,119.6],[48,118.8],[54,113.4],[58.6,106],[59.4,103]],x=>VI[x%4?2:4]),{out:null});part(()=>line([[72.6,119.2],[67,117.2],[62.6,110.4],[60.6,104]],x=>VI[x%4?2:4]),{out:null});
  part(()=>fill([[50.4,98.6],[58,100.6],[65.6,98.4],[66,101.6],[58,104],[49.8,101.8]],BT,(x,y)=>.5+(y<101?.2:0)-(x-50)*.008,{sharp:1}));part(()=>ball(58,101.6,2,2,VI,{amb:.5,dif:.6}));
  part(()=>line([[58,88],[58,98]],y=>VI[2]),{out:null});part(()=>line([[51.6,84],[54.6,88.6],[58,90]],VI[2]),{out:null});part(()=>line([[64.8,84],[61.6,88.6],[58,90]],VI[2]),{out:null});
  // her sleeves out to the hands
  part(()=>tube([[67.8,81.6,3.5],[75.4,88,3.1],[81.4,88.4,2.9],[85.4,86,2.7]],SU,{amb:.17,dif:.56,add:u=>u>.88?-.1:0}));part(()=>tube([[84,87.2,3],[86,85.6,2.8]],BT,{amb:.34,dif:.6}));
  part(()=>tube([[48.4,81.6,3.6],[40.6,88.4,3.2],[34,89.4,3],[29.6,87,2.8]],SU,{amb:.22,dif:.6,add:u=>u>.88?-.1:0}));part(()=>tube([[31,88.4,3.1],[28.8,86.6,2.9]],BT,{amb:.38,dif:.6}));
  // hair at the nape, then the locks that float up and out
  const fl=(p,n,b)=>S.lock(p,HA,n,{base:b,shine:.26,at:.42,w:.1,more:[[.8,.08,.16]],fall:0},{out:'#170a10'});
  fl([[48,67,3.2],[41.4,70,3.6],[37.4,65,2.7],[38.6,59,1.5],[36.4,54.6,.3]],2.6,.44);fl([[47,56,4.2],[40.4,55.4,4.6],[36.6,49.6,3.6],[39,43.6,2.4],[36.6,39,1.3],[37.6,35.4,.3]],3.4,.5);
  fl([[70.4,66,3],[76,68.6,3.2],[80.4,64.4,2.4],[79.4,58.6,1.4],[81.6,54.6,.3]],2.4,.38);fl([[70.6,54,4],[76.6,52,4.2],[79.8,45.4,3.3],[77.4,38.6,2.3],[80.4,32.6,1.3],[79,28.4,.3]],3.2,.42);
  part(()=>fill(move([[47,69],[43.4,62],[42.6,52],[45.6,42],[52,35.6],[60,33.6],[67,35.8],[71.4,42],[73,52],[72.6,61],[69.6,68]],0,Y-1),HA,(x,y)=>.16+((x*3+y)%7===0?.1:0)));
  S.neck(SK,0,Y);
  // a high collar with violet edges, and the gem
  part(()=>fill([[47,81],[49,75],[53,73.6],[56,79],[58,83],[60.4,79],[64,73.6],[68,75.4],[69.6,81],[64,84.6],[58,87],[52,84.6]],CK,folds(.5,[[50,77,56,85,1.1,.18],[67,77,61,85,1.1,.12]])));part(()=>{line([[53,74],[56,80],[58,83.6]],VI[3]);line([[64,74],[60.6,80],[58,83.6]],VI[2])},{out:null});
  part(()=>{ball(58,85.6,2.7,2.7,VI,{amb:.44,dif:.6});put(57,84,'#ffffff')});part(()=>{for(const [x,y] of [[54,88],[56,89.6],[60,89.6],[62,88]])ball(x+.5,y,1.1,1.1,VI,{amb:.4,dif:.6})},{out:null});
  S.face({y:Y,skin:SK,eye:['#3b1a78','#8a4eea','#d3b0ff'],brow:HA,brows:'level',mouth:'smirk',lips:['#96405e','#6a2442','#bb5a80','#e492ae'],shade:[[47,42],[46.6,56],[48.6,51],[52,46.6],[58.6,42.6],[64.4,46],[68.6,50],[70.4,56],[71,42]],shadeCol:'#6a3448',shadeK:.34});
  // parted in the middle, swept up and back
  {const o1=[[59.6,35.6],[52,33.6],[45.4,38.6],[42.2,46],[41.4,55],[43.2,64]],i1=[[59.4,42.6],[54.4,46],[50,50.4],[47.8,56],[47.4,61],[47.6,66]];part(()=>fill([...o1,[45.6,67],...i1.slice().reverse()],HA,strands(o1,i1,4.4,{base:.54,shine:.34,at:.32,w:.07,fall:.06}),{q:.1}),{out:'#170a10'});
    const o2=[[58.6,35.6],[66,34],[71.4,39.4],[74.2,47],[74.4,56],[72.4,64]],i2=[[59.6,42.6],[64.4,45.8],[68.4,50],[70.4,56],[70.4,61],[70,65]];part(()=>fill([...o2,...i2.slice().reverse()],HA,strands(o2,i2,3.4,{base:.46,shine:.28,at:.3,w:.08,fall:.06}),{q:.1}),{out:'#170a10'})}
fl([[53,41,3.8],[48,35.6,3.8],[48.4,30,2.5],[44.4,25.8,.4]],3,.54);fl([[65.4,41,3.6],[70,35.6,3.5],[69.4,30,2.2],[73,25.8,.4]],2.8,.46);fl([[59.6,40,3.4],[58,33.6,3],[61,28.8,1.8],[59.4,25,.3]],2.6,.54)},
/* Vivian: red waves under the tall hat, blue eyes, a fitted tailcoat, a red waistcoat with gold buttons, a big bow tie, slim trousers. The hat, the cards, the
   white gloves, the outside of the cape and the sparks are the first card's */
'hero/illusionist'(S){const {part,fill,tube,ball,folds,line,strands,plate,put,mix,move}=S,Y=7,SK=TONES.skin,AU=['#4a3416','#7d5a22','#b08a3a','#d8b75c','#f2dd90'],
  CO=['#0e1018','#191c26','#262a36','#353b48','#48505f','#5f6878','#7c8696'],RD=['#2a0a16','#4a0f1c','#701822','#982529','#bd3634','#dc5a4c','#f08a72'],TR=['#111420','#1c2231','#2a3346','#3b465e','#50607c','#6c7e9c'],WH=['#7e8a9c','#b0bcc8','#dce4ea','#ffffff'],
  HA=['#2a0a14','#54131c','#861f22','#b02f28','#cb4a32','#e2734a','#f8b088'],SO=['#0c0c14','#1a1c26','#2c303c','#4a505e','#8c94a4'];
  const bg=[90,112,46],hat=S.inside([[43,24],[50,22.6],[62,22.6],[74,26],[73,42],[79.6,46],[79,52],[72,57],[58,57.4],[44,54.6],[35,50],[34.6,45],[43,43]],{sharp:1}),gl=S.cells([[12,61,28,80],[79,83,99,98]],(r,g,b,x,y)=>r+g+b>330,1,bg);
  plate([10,22,100,142],{keep:(x,y)=>gl(x,y)||hat.has(x,y)||x<=35&&y<=61||x<=24&&y<=95||x>=72&&y<=84||x>=82&&y<132||x<=27&&y>=93&&y<132,bg:[90,112],ground:[56,138.6,32,4.4,'#3a1848']});
  // the cape: its red inside between the outer edges
  part(()=>fill([[46,84],[38,90],[31,99],[25,112],[21.6,119.6],[31,120.4],[36,124.6],[46,125],[56,122],[64,125.4],[72,122],[79,124],[80.4,117],[77,104],[72.6,92],[69,84]],RD,folds(.3,[[42,92,28,118,1.8,.26],[44,96,37,122,1.8,.2],[52,104,52,122,1.4,.12],[70,92,78,122,1.6,.2],[40,94,31,119,1,-.2],[46,100,44,123,1,-.2],[72,100,73,121,1,-.16]])));
  part(()=>fill([[45,85],[36,92],[26,101],[17,112],[11.6,121],[14,127],[20,128.4],[21.4,120],[27,109],[35,99],[43,92]],CO,folds(.5,[[41,90,14,122,1.5,.22],[36,95,19,125,1,-.24]])));part(()=>fill([[70,86],[74.6,94],[79,106],[82.4,118],[81.4,124],[78.6,123],[76.6,111],[72,98],[68.6,91]],CO,.34));
  // slim trousers and shoes, one foot forward
  part(()=>tube([[63.4,108,5],[66.6,119,4],[69.4,131,3]],TR,{amb:.16,dif:.56,add:(u,nx)=>Math.abs(nx+.1)<.12?.1:0}));part(()=>tube([[52.6,108,5.2],[48.4,119,4.1],[44.6,131,3.1]],TR,{amb:.2,dif:.6,add:(u,nx)=>Math.abs(nx+.1)<.12?.1:0}));
  part(()=>{S.foot(70,134.4,SO,1,1,.5);put(74,137,SO[4]);put(75,137,SO[4])});part(()=>{S.foot(43.4,134.6,SO,-1,1,.56);put(38,137,SO[4]);put(37,137,SO[4])});
  // tails of the coat
  part(()=>fill([[49,102],[45.6,109],[42,118],[41.6,124],[46,122],[50.4,114],[53,106]],CO,folds(.44,[[48,105,43,121,1.4,.2]])));part(()=>fill([[67,102],[70,109],[73.4,117],[74.4,123],[70,121.4],[66,113],[63.6,106]],CO,folds(.34,[[68,105,73,120,1.3,.16]])));
  // waistcoat with its points, shirt, buttons
  part(()=>fill([...move(S.BODY.slice(0,5),0,Y),[50.4,106],[54.6,109.6],[58,106.6],[61.4,109.6],[65.4,106],...move(S.BODY.slice(7),0,Y)],RD,(x,y)=>S.chest(0,Y,.2,.56)(x,y)+(y>105?-.04:0)));for(let i=0;i<4;i++){put(58,93+i*4,AU[4]);put(58,94+i*4,AU[1])}
  part(()=>fill([[54.6,82],[62,82],[60.4,89],[58.2,92.4],[56,89]],WH,(x,y)=>.86-(y-82)*.03,{sharp:1}));
  // the tailcoat: fitted, cut away in front
  const cc=S.chest(0,Y,.3,.5);part(()=>fill([[52.4,81],[48,83],[46.8,89],[48.4,95],[51.6,100],[50,105],[53.4,104.6],[54.6,99.4],[53,93],[53.8,87]],CO,(x,y)=>cc(x,y)*.78+.06));part(()=>fill([[64,81],[68.4,83],[69.8,89],[68.4,95],[64.8,100],[66.4,105],[63,104.6],[61.8,99.4],[63.4,93],[62.8,87]],CO,(x,y)=>cc(x,y)*.74));
  part(()=>fill([[53.4,81.4],[50.4,85.6],[52,92],[54.8,96],[55,90],[56,85]],CO,.66,{sharp:1}));part(()=>fill([[63.2,81.4],[66,85.6],[64.4,92],[61.8,96],[61.4,90],[60.6,85]],CO,.54,{sharp:1}));
  // sleeves out to the gloves
  part(()=>tube([[48.4,86,3.6],[40.6,88,3.3],[33,83.6,3],[27.6,78.4,2.8]],CO,{amb:.24,dif:.62}));part(()=>tube([[68.4,86,3.5],[73.4,93,3.2],[79,94.6,2.9]],CO,{amb:.18,dif:.58}));part(()=>tube([[79.4,94.6,3],[81,94.4,3]],WH,{amb:.4,dif:.56}));part(()=>tube([[28.6,79.4,3],[27,77.8,2.9]],WH,{amb:.44,dif:.56}));
  // hair behind the neck, the neck
  part(()=>fill(move([[45,74],[41.4,64],[41.6,52],[45.6,46],[70,46],[74.4,52],[75,64],[72,74]],0,Y),HA,(x,y)=>.14+((x*3+y)%7===0?.12:0)));S.neck(SK,0,Y);
  // the cape's high collar, red inside
  part(()=>fill([[47.6,86],[41.4,80],[37.6,72.6],[42,73.4],[48,78],[53,83]],RD,(x,y)=>.6-(x-38)*.02));part(()=>fill([[68.6,86],[74.6,80],[78,72.6],[73.6,73.4],[68.6,78],[64,83]],RD,(x,y)=>.5));
  part(()=>{fill([[50.4,80.6],[57,83.4],[57,85.4],[50.6,88]],RD,(x,y)=>.66-(y-80)*.05,{sharp:1});fill([[66.6,80.6],[60,83.4],[60,85.4],[66.4,88]],RD,(x,y)=>.56-(y-80)*.05,{sharp:1})});part(()=>ball(58.5,84.4,2,2.1,RD,{amb:.36,dif:.6}));
  S.face({y:Y,skin:SK,eye:['#1d3f86','#3f7ad8','#a8ccff'],look:'cat',brow:HA,brows:'kind',mouth:'smile',lips:['#a82436','#74121f','#d63a46','#f48c86'],shade:[[46,42],[46,53],[52,52.6],[64,53],[71,53],[71,42]],shadeCol:'#5a2430',shadeK:.5});
  // big soft waves on both sides, from under the brim to her chest
  {const o1=[[50,56],[44,59],[40.4,66],[41.8,74],[38,82],[39.8,91],[43.6,98],[46.6,103]],i1=[[52.4,57],[49.4,61],[47.6,67],[48.6,74],[46.6,81],[49.8,88],[49.6,95],[47.4,103]];part(()=>fill([...o1,...i1.slice().reverse()],HA,strands(o1,i1,3.8,{base:.52,shine:.32,at:.2,w:.06,more:[[.52,.06,.3],[.82,.06,.24]],fall:.04}),{q:.1}),{out:'#1c060e'});
    const o2=[[67,56],[73,59],[76.6,66],[75.4,74],[79,82],[77.4,90],[73.6,96],[71,101]],i2=[[65.6,57],[69,61],[70.6,67],[69.8,74],[71.8,81],[69,88],[69,94],[70.4,101]];part(()=>fill([...o2,...i2.slice().reverse()],HA,strands(o2,i2,3.2,{base:.46,shine:.28,at:.18,w:.06,more:[[.5,.06,.26],[.8,.06,.2]],fall:.04}),{q:.1}),{out:'#1c060e'})}
  part(()=>tube([[52.4,57,1.3],[49.6,62,1.5],[48.4,67,1.1],[49.4,71,.4]],HA,{amb:.46,dif:.46,q:.1}),{out:'#4a1418'});
  S.restore([34,22,80,58],(x,y)=>hat.has(x,y));S.restore([12,61,28,80],(x,y)=>gl(x,y));S.restore([79,83,99,98],(x,y)=>gl(x,y))},
/* Wren: a pale ghost's face inside the hood, lit eyes, long see-through hair that drifts out of it, a torn cloak round a slim figure, legs that fade away. The
   spirit smoke and the light in both hands are the first card's */
'hero/phantom'(S){const {part,fill,tube,ball,folds,line,strands,plate,put,mix,move}=S,Y=2,
  CK=['#0c1a22','#14272d','#1f3a3c','#2d504c','#3f6a5f','#578a77','#7ab497'],IN=['#081418','#0d2024','#143034','#1c4644'],GH=['#1d4a42','#33705d','#4f987a','#72bd97','#98dbb4','#bff0d0','#e6fff0'],SK=['#2c5a50','#4a8570','#74ad92','#9acfb2','#bbe6cc','#d6f5e0','#f2fff6'],GL=['#2fae7c','#5fe0a0','#9effc4','#e2fff0'];
  const smoke=S.cells([[10,42,32,82],[73,44,100,96],[7,78,20,96]],(r,g,b,x,y)=>g>r+44&&g>120,0),hR=S.cells([[81,87,97,105]],(r,g,b,x,y)=>g>r+34&&!(x<84&&y<92),0),hL=S.cells([[27,80,41,108]],(r,g,b)=>g>130&&g>r+20,0);
  plate([4,25,101,142],{keep:(x,y)=>smoke(x,y)&&(x<31||x>76)||x<=21&&y<=41||x>=90&&y<=41,bg:[24,34],near:40,ground:[56,138.6,30,4,'#4a3434']});
  const was=S.main.slice();
  // the cloak blown out on both sides, torn at its hem
  part(()=>fill([[47,78],[38,85],[29,94],[20,103],[14,114],[13,126],[17,121],[20,125],[24,118],[28,123],[33,116],[38,122],[43,116],[48,121],[53,115],[58,121],[63,115],[68,121],[73,115],[78,121],[81,114],[85,117],[84,106],[80,95],[75,86],[69,78]],IN,folds(.4,[[44,86,20,118,2,.3],[46,94,34,116,1.8,.24],[70,88,82,112,1.8,.26],[50,100,48,118,1.4,.16],[66,96,70,116,1.4,.18]])));
  part(()=>fill([[46,79],[37,85],[28,93],[18,102],[11.6,113],[9,124],[12,129],[15.4,123],[19,113],[26,104],[35,97],[43,92],[48,86]],CK,folds(.46,[[42,84,13,116,1.6,.24],[38,90,14,122,1,-.22]])));part(()=>fill([[70,79],[77,87],[83,97],[88,108],[89,118],[86,121],[84,113],[79,103],[73,94],[68,87]],CK,folds(.36,[[73,85,87,113,1.4,.22]])));
  // legs that thin out into nothing
  part(()=>tube([[62.8,104,4.6],[66,114,3.7],[67.4,123,2.6],[66.6,131,1.2],[65.4,135,.4]],CK,{amb:.2,dif:.6,add:u=>u*.18}),{out:'#0e2a2c'});part(()=>tube([[53,104,4.7],[49.4,114,3.8],[46.6,123,2.7],[46,131,1.2],[47,136,.4]],CK,{amb:.24,dif:.62,add:u=>u*.18}),{out:'#0e2a2c'});
  // a slim body in torn layers
  part(()=>fill(move(S.BODY,0,Y),CK,S.chest(0,Y,.14,.54)));
  part(()=>fill([[51.4,97],[48,103],[44,112],[42.6,120],[46.4,115],[49,119],[52,111],[55,117],[58,109],[61,117],[64,111],[67,118],[69.4,112],[72.6,117],[70.6,107],[66.6,101],[65,97]],CK,folds(.44,[[52,99,45,116,1.4,.2],[57,99,55,114,1.2,.14],[62,99,66,114,1.4,.18],[54.6,99,51,112,.9,-.2],[60,99,62,113,.9,-.2]])));
  part(()=>fill([[50.6,95.6],[58,97.6],[65.6,95.4],[66,98.4],[58,100.8],[50,98.8]],CK,(x,y)=>.72-(y>98?.2:0),{sharp:1}));part(()=>{for(const [a,b,c] of [[53,99,107],[56,100,111],[62,100,109]])line([[a,b],[a-1,c]],CK[5],{sharp:1})},{out:'#0c1a22'});
  // arms in wide, torn sleeves, down to the lit hands
  part(()=>fill([[48,79],[41,84],[34.6,90],[30.6,97],[33,103],[36,99.6],[39,103],[42.6,97],[47,92],[51,86]],CK,folds(.5,[[46,82,34,96,1.6,.2],[48,88,40,99,1,-.2]])));part(()=>fill([[68.6,79],[75,84],[81,89.6],[86,94],[85,100],[81.6,98],[79,102],[75,96],[70,91],[66,86]],CK,folds(.42,[[71,82,83,95,1.5,.2],[69,88,79,98,1,-.2]])));
  S.restore([80,86,97,106],hR);
  part(()=>{ball(34.4,99.6,2.6,3,GH,{amb:.5,dif:.5});for(const [x,y] of [[32,102],[34,103.4],[36,103]])line([[x,y-1],[x-.6,y+2.4]],GH[5],{sharp:1})},{out:'#2f8a68'});
  // the hood, up, round and lit at its rim
  const drift=(p,a)=>part(()=>tube(p,GH,{amb:a,dif:.5,q:.1,add:(u,nx,ny)=>(Math.abs(nx-.1)<.18?-.12:0)-u*.06}),{out:'#1f5a4c'});
  part(()=>{fill(move([[41,76],[37,68],[36,57],[36.6,46],[39.6,36],[46,30],[54,26.6],[61,26.4],[68,30],[74,38],[77,48],[77.6,58],[76.6,68],[73,76]],0,Y),CK,folds((x,y)=>.5-(x-38)*.006,[[39,68,39,46,1.5,.18],[40,42,52,29.6,1.8,.2],[52,29,66,30,1.4,.12],[43,72,42.6,50,1.3,-.2],[42.6,50,50,37,1.3,-.18],[75.4,68,75,50,1.1,.12]]));
    fill(move([[45.6,75],[42.6,64],[42.2,52],[45.4,41],[52,34],[60,32.4],[67,35],[71.6,43],[73,54],[72.6,65],[69.6,75]],0,Y),IN,.12)});
  drift([[46,58,3],[43,68,3.4],[39,76,3.2],[33.6,80,2.6],[28,80,1.6],[24,77,.4]],.42);drift([[71,58,2.8],[73.4,67,3],[77.4,73,2.7],[82,75,2],[86.6,72,.5]],.36);
  S.neck(SK,0,Y,-.1);
  // the cloak drawn round the shoulders
  part(()=>fill([[43,81],[46,75.6],[51,74],[55,77.6],[58.4,81],[62,77.6],[66,74],[70.6,75.6],[73.6,81],[68,85],[62,87.6],[58,92],[54,87.6],[48.4,85]],CK,folds(.5,[[46,78,56,87,1.3,.2],[71,78.6,61,87,1.2,.14],[50,75,57,82,.9,-.16]])));part(()=>{ball(58.2,84.4,2.2,2.2,GL,{amb:.5,dif:.6});put(57,83,'#ffffff')},{out:'#0e3a30'});
  S.face({y:Y,skin:SK,eye:['#0f6a4c','#5df0a8','#d8ffec'],look:'glow',brow:['#17403a','#2a6252','#4a8a72'],brows:'level',mouth:'small',blush:0,out:'#163a34',lips:['#3a8068','#1f5548','#5aa88a','#a8e2c4'],shade:[[47,42],[46.6,54],[50,50],[58,46.6],[66,49],[70.4,54],[71,42]],shadeCol:'#12403c',shadeK:.44,pal:{K:'#0e2c2c',k:'#3a7a66',H:'#ffffff',i:'#d8ffec',I:'#5df0a8',D:'#1f9a70'}});
  // hair seen through, parted, drifting out over the edge of the hood
  {const o1=[[59,39],[52,39.6],[46.6,45],[44,53],[43.6,62],[42,72],[37.6,82],[33.6,89]],i1=[[59.6,43.4],[54,47],[50,52],[48,58.6],[47.8,65],[47.6,74],[43.6,83],[35,89.6]];part(()=>fill([...o1,...i1.slice().reverse()],GH,strands(o1,i1,3.6,{base:.6,shine:.24,at:.24,w:.07,more:[[.62,.07,.16]],fall:-.06}),{q:.1}),{out:'#1f5a4c'});
    const o2=[[59.6,39],[66,40],[71,45.6],[73.4,54],[74,63],[75.6,72],[79.6,80]],i2=[[59.8,43.4],[65,47],[68.8,52],[70.4,59],[70.4,66],[71,74],[78.6,80.8]];part(()=>fill([...o2,...i2.slice().reverse()],GH,strands(o2,i2,2.8,{base:.54,shine:.22,at:.22,w:.07,fall:-.06}),{q:.1}),{out:'#1f5a4c'})}
  S.halo(was,['#86f5ad','#5fd894','#4aa878'],[.9,.5,.24]);
  for(const [x,y] of [[30,86],[37,108],[41,94],[78,106],[88,84],[57,126],[52,130],[62,133],[70,127],[44,126]])put(x,y,GL[(x+y)%3+1])},
/* Ember: her face lit by the fire in both hands, yellow eyes, short red hair whose tips burn, the hood lowered on her shoulders, a brown coat with an orange
   edge, boots. The fires, their sparks and the hands under them are the first card's */
'hero/pyromancer'(S){const {part,fill,tube,ball,folds,line,strands,plate,put,mix,move}=S,Y=4,
  CO=['#17101a','#261a22','#38282a','#4d3933','#66503f','#83694e','#a48a66'],HD=['#1f0a16','#38101d','#561a22','#762a28','#963e30','#b85a3c'],OR=['#6a2416','#a8431e','#dc6c2a','#f59a44','#ffd07a'],BT=['#1c1318','#33231f','#4f392c','#6d523c','#8c6f50','#b09268'],
  HA=['#3a0a12','#6a1414','#9c2416','#cc3c18','#ee641e','#ffa032','#ffe070'],SK=['#6a2c2a','#9a4c3a','#c9744e','#e89a66','#f8b87e','#ffd09a','#ffe8bc'],BK=['#120b16','#1d1420','#2c1d28','#3d2832'];
  const bg=[56,27,60],fire=S.cells([[8,40,31,79],[79,36,103,79],[20,24,31,48],[79,24,86,42]],(r,g,b,x,y)=>r>150&&r>b+60,1,bg),hands=S.cells([[15,76,31,90],[82,76,98,89]],(r,g,b,x,y)=>r>150&&g>90&&b>56&&r<250,1,bg);
  plate([13,25,99,142],{keep:(x,y)=>fire(x,y)||hands(x,y)||y<=41&&(x<=21||x>=90),bg:[56,27],near:40,ground:[56,138.6,32,4.4,'#38182a']});
  // the cloak behind, dark red
  part(()=>fill([[47,80],[38,92],[30,104],[22,116],[19,124],[24,126],[30,121],[38,122],[47,125],[57,122],[67,125],[75,121],[78,122],[76,108],[72,94],[69,80]],HD,folds(.3,[[44,88,27,118,2,.26],[46,96,38,120,1.6,.16],[70,90,75,118,1.6,.2],[42,92,30,119,1,-.2]])));part(()=>line([[46,82],[37,93],[29,105],[21,117],[19,124]],y=>OR[1]),{out:null});
  // trousers, boots with cuffs
  part(()=>tube([[63,106,4.9],[65.4,116,4.1],[66.4,125,3.2]],BK,{amb:.2,dif:.6}));part(()=>tube([[52.8,106,5],[51,116,4.2],[50.2,125,3.3]],BK,{amb:.24,dif:.64}));
  for(const [x,d,k] of [[66.6,1,0],[50,0,.06]]){part(()=>{tube([[x,122,3.8],[x+d*.3,128,3.6],[x+d*.6,134,2.7]],BT,{amb:.18+k,dif:.56,add:(u,nx,ny,X,Q)=>Q===128||Q===131?-.14:0});S.foot(x+d*.6,134.2,BT,d,1,.54+k)});part(()=>fill([[x-4.6,120],[x,121],[x+4.6,119.8],[x+4.2,123.8],[x,125],[x-4.2,124]],BT,folds(.66+k,[[x-4,124,x+4,124,1,-.2]])))}
  // the coat: a waist, a skirt open in front, orange along every edge
  part(()=>fill([[60.8,100],[66,99],[69.6,106],[74.6,115],[77,120.6],[71,121.6],[66.4,121],[63.4,112]],CO,folds(.42,[[65,102,72,119,1.6,.18],[63,102,67.4,119,1,-.18]])));part(()=>line([[60.8,101],[63.4,112],[66.4,121],[71,121.8],[77,120.6]],(x,y)=>OR[(x+y)%3?2:3]));
  part(()=>fill([[59.4,100],[51,99],[47,106],[41.4,115],[38,121.4],[45,123],[52,122.6],[56.6,112]],CO,folds(.5,[[51,102,42,120,1.8,.2],[55,102,50,121,1.1,-.2],[57,102,53.6,119,1,.12]])));part(()=>line([[59.4,101],[56.6,112],[52,122.6],[45,123.2],[38,121.6]],(x,y)=>OR[(x+y)%3?2:3]));
  part(()=>fill(move(S.BODY,0,Y),CO,S.chest(0,Y,.2,.54)));part(()=>line([[58.6,86],[58,94],[59,101]],(x,y)=>OR[y%4?2:3]));
  part(()=>fill([[50.6,98.6],[58,100.6],[65.6,98.4],[66.2,102],[58,104.4],[49.8,102.4]],BT,(x,y)=>.56+(y<101?.16:0)-(x-50)*.008,{sharp:1}));part(()=>fill([[56,99.8],[60.4,99.8],[60.4,104.2],[56,104.2]],OR,(x,y)=>.9-(x-56)*.12-(y-99)*.05,{sharp:1}));
  // arms bent up to the fires, wide cuffs edged with orange
  const lit2=(u,nx,ny,x,y)=>y<90?Math.max(0,-ny)*.18:0;
  part(()=>tube([[48.4,84,3.6],[41.4,92,3.3],[35.4,95.6,3.2],[30.4,92.6,3.4],[27.6,89.6,3.4]],CO,{amb:.24,dif:.6,add:lit2}));part(()=>tube([[30.6,94,3.7],[28.4,91.4,3.8]],OR,{amb:.36,dif:.6}));part(()=>tube([[27.6,90,2.9],[26.4,88.6,2.6]],BK,{amb:.2,dif:.4}));
  part(()=>tube([[68,84,3.5],[74.4,92,3.2],[80,95.2,3.1],[84.6,92,3.3],[87,89,3.3]],CO,{amb:.2,dif:.56,add:lit2}));part(()=>tube([[84.4,93.4,3.6],[86.4,90.8,3.7]],OR,{amb:.32,dif:.6}));part(()=>tube([[87,89.6,2.8],[88,88.2,2.5]],BK,{amb:.2,dif:.4}));
  S.restore([13,74,99,90],(x,y)=>hands(x,y));
  // the hood, lowered round her neck
  part(()=>fill([[42,82],[43,75],[47,70.6],[53,70],[64,70],[70,70.6],[74,75],[74.6,82],[69,86],[63,88.4],[58.4,91],[53,88.4],[47,86]],HD,folds(.52,[[44.4,77,56,88,1.6,.22],[73,77,61,88,1.4,.16],[48,72.6,57,82,1.1,-.22],[69,72.6,60,82,1.1,-.2]])));part(()=>line([[42.4,82.4],[47,86],[53,88.6],[58.4,91.2],[63,88.6],[69,86],[74.6,82.4]],(x)=>OR[x%3?2:3]));
  part(()=>fill(move([[48,66],[44,60],[43,51],[45.8,42],[52,35.6],[60,33.6],[67,35.8],[71.2,42],[72.6,51],[71.6,60],[68.6,66]],0,Y),HA,(x,y)=>.12+((x*3+y)%7===0?.12:0)));
  S.neck(SK,0,Y);part(()=>{ball(58.4,86.6,2.4,2.4,OR,{amb:.5,dif:.6});put(57,85,'#fff2c0')});
  S.face({y:Y,skin:SK,eye:['#9a4a0c','#f2b21e','#fff08a'],look:'cat',brow:HA,brows:'sharp',mouth:'smirk',lips:['#b04a38','#7a2a22','#dc7050','#ffb088'],blush:'#f0703a',shade:[[47,42],[46.8,52],[52,47.6],[58,45.6],[66,46.6],[70.4,52],[71,42]],shadeCol:'#7a2c1c',shadeK:.34,add:(x,y)=>.16*Math.exp(-(((x-49)/3.4)**2))+.12*Math.exp(-(((x-69)/2.6)**2))-.06+(y-56)*.006});
  // short hair in locks that rise like flames: red at the root, orange, then yellow where it burns
  const flick=(p,n,b=.36)=>S.lock(p,HA,n,{base:b,shine:.12,at:.3,w:.14,fall:-.56},{out:'#2a0810'});
  for(const p of [[[47,65,3],[41.6,67,3.1],[38.4,62.6,2.2],[39.8,57,1.2],[37.8,52.6,.3]],[[46.6,54,3.6],[41,52,3.4],[39.4,45.6,2.4],[41.6,39.6,1.5],[39.6,34.4,.3]],[[71,64,2.7],[75.4,65,2.6],[77.4,60.6,1.7],[76.4,56.4,.9],[78,52.6,.3]],[[71,54,3.2],[75.8,51,3],[76.8,45.4,2.1],[74.8,40.4,1.2],[76.6,35.6,.3]],[[52.4,42,3.9],[47.4,36.4,3.5],[49.6,31,2],[47.4,26,.3]],[[65.6,42,3.7],[69.8,36.4,3.3],[67.8,31.4,1.9],[70.4,26.6,.3]],[[58.8,41,3.8],[56.6,34.4,3.1],[60,29.4,1.7],[58.4,24.8,.3]]])flick(p,2.6);
  {const o1=[[61,37.6],[53.6,37],[47,41.6],[43.6,49],[43,57],[44.6,65]],i1=[[62,45.4],[56.4,46.6],[51,49.6],[48.2,54.4],[47.6,60],[48,66]];part(()=>fill([...o1,...i1.slice().reverse()],HA,(x,y)=>strands(o1,i1,4.4,{base:.44,shine:.26,at:.3,w:.07,fall:-.22})(x,y)),{out:'#2a0810'});
    const o2=[[60,37.6],[66.6,38.4],[71,43.6],[73.2,51],[73,58],[71.4,65]],i2=[[61,45.4],[66,46.4],[69,50],[70.2,55],[70.2,60],[70,65]];part(()=>fill([...o2,...i2.slice().reverse()],HA,strands(o2,i2,3.2,{base:.4,shine:.24,at:.28,w:.07,fall:-.2}),{q:.1}),{out:'#2a0810'})}
  for(const p of [[[60,40,1.9],[56.4,44,1.9],[52.8,47,1.3],[50,51.6,.3]],[[61.6,40,1.8],[63,45,1.6],[61.4,51,.3]],[[62.6,40,1.8],[67,44,1.6],[69.4,50.4,.3]]])flick(p,1.6,.44);
  // sparks from the tips
  for(const [x,y,c] of [[37,49,4],[35,60,3],[49,25,3],[61,24,4],[80,46,3],[41,33,3],[74,32,4],[79,59,3]])put(x,y,OR[c]);
  S.restore([8,24,31,90],(x,y)=>fire(x,y));S.restore([79,24,103,90],(x,y)=>fire(x,y))},
/* Morgana: a pale face inside the black hood, green eyes, long black hair with a white streak, a robe with a waist and wide sleeves. The two skulls on her robe,
   the staff with its flame, the ghost and the small skulls are the first card's */
'villain/necromancer'(S){const {part,fill,tube,ball,folds,line,strands,plate,put,mix,move}=S,Y=2,
  RB=['#0a0b13','#15161f','#20212b','#2d2d38','#3b3b46','#4e4d57','#67666f'],DR=['#0b1213','#152020','#20302c','#2e4439','#415f49','#5a7f5c','#7ba377'],IN=['#07070e','#0f1019','#181923','#22232d'],
  HA=['#07070e','#11111b','#1c1c2a','#2a2a3b','#3f3f54','#5e5e78','#9494ae'],WT=['#5c6c68','#8c9e96','#bacabe','#dfe9dc','#f9fcf4'],SK=['#363d44','#5f6a69','#8e9990','#b7bfb1','#d2d7c8','#e3e6d8','#f3f4ea'],WO=['#2a2020','#49382d','#6c523c','#8c6c4c','#ab8c64'];
  const skulls=S.cells([[54,82,64,92],[54,94,64,104]],(r,g,b)=>r+g+b>330,1),hL=S.cells([[14,79,30,92]],(r,g,b,x,y)=>r>70&&r+g+b>250&&!(y<82&&x>22)&&!(x<15),1),hR=S.cells([[82,85,96,99]],(r,g,b)=>g>r+4&&r+g+b>230,1);
  plate([20,24,97,142],{keep:(x,y)=>x<=20||x<=26&&y<=79||x<=28&&y<=64||x<=23&&y>=103||x>=76&&y<=84||x>=96||x>=81&&y>=111,bg:[60,28],ground:[54,138.8,31,3.8,'#1f3338']});
  // the back of the robe, seen at the hem, and the tips of her shoes
  part(()=>fill([[50,100],[44,116],[37,130],[42,136],[58,136.6],[73,136],[75,128],[70,112],[66,100]],IN,.3));
  part(()=>{ball(47,136.2,4.4,2.1,RB,{amb:.3,dif:.6});ball(69,136.2,4.8,2.1,RB,{amb:.26,dif:.6})});
  // the dress: a waist, then long folds with the green light in them
  part(()=>fill([[52,97],[49.4,106],[46.4,120],[45.4,133],[51,135.4],[58,134.6],[65,135.4],[71.4,133],[69.6,120],[67,106],[64.6,97]],DR,folds(.36,[[54,102,49,133,1.5,.26],[57.4,102,55.6,133,1.2,.12],[61,102,62.4,133,1.5,.3],[64.6,104,68.4,131,1.3,.16],[56,104,52,133,1,-.2],[59.4,104,59,133,1,-.22],[63.4,104,65.6,133,1,-.2]])));
  part(()=>fill(move(S.BODY,0,Y),DR,S.chest(0,Y,.12,.44)));
  // the robe over it, open in front: fitted, then wide to the hem
  part(()=>fill([[52.6,79],[48,80.6],[47,87],[48.6,92.6],[50,97],[46,106],[39,118],[30.4,129.6],[29.6,133],[35.6,135],[41.6,133.6],[45.6,135],[49.4,121],[52.6,107],[54.4,98],[53.4,90],[54,84]],RB,folds(.46,[[50.4,84,51,96,1.2,.16],[50,99,36,131,2,.22],[52,100,45.6,131,1.2,.14],[47,106,33,130,1,-.22],[51,102,42,131,.9,-.2]])));
  part(()=>fill([[64,79],[68.4,80.6],[69.4,87],[67.6,92.6],[66.4,97],[70,106],[75,118],[80,129.6],[79.4,133],[74.6,135],[70.4,133.6],[67.6,135],[66,121],[63.8,107],[62.4,98],[63.4,90],[62.8,84]],RB,folds(.36,[[66,84,65,96,1.1,.12],[66.4,99,76,131,1.8,.2],[69,104,78,129,1,-.2],[64.4,100,69.4,131,1,.12]])));
  for(const [a,b,c,d,k] of [[48.6,104,41.4,122,3],[45,112,37.4,126,2],[50.6,108,47,124,3],[69,108,73.4,124,3],[67,104,69,118,2]])part(()=>line([[a,b],[(a+c)/2+.6,(b+d)/2],[c,d]],(x,y)=>(x+y)%4?DR[k+1]:DR[k]),{out:null});
  part(()=>fill([[50.4,96],[58,98],[65.8,95.8],[66.4,99.4],[58,102],[49.8,99.6]],RB,(x,y)=>.56+(y<98?.2:0)-(x-50)*.01,{sharp:1}));
  // wide sleeves, dark inside
  part(()=>tube([[48.4,82.6,3.7],[42.4,88,3.6],[36,88,3.4],[30,87.4,3]],RB,{amb:.22,dif:.6}));part(()=>fill([[41.6,84.6],[34,84.4],[28.6,86.4],[23.4,90],[22.6,96],[25,103],[28.4,108],[31.4,104],[36,98],[43,92.6]],RB,folds(.5,[[40,87,30,104,1.6,.2],[37,86,33,100,1,-.16],[42,91,34,99,.9,.12]])));
  part(()=>fill([[24.4,90.4],[30,90],[32,94],[30.6,101],[28.2,106],[25.8,101.6],[24,96]],IN,(x,y)=>.5-(y-90)*.02),{out:null});for(const [x,y] of [[32,91],[32.6,93.6],[32.4,96.4],[31.6,99.4],[30.4,102.4]])put(x,y,DR[4]);
  part(()=>tube([[67.6,82.6,3.6],[73.6,88.6,3.4],[79.6,90,3.2],[84,91,2.9]],RB,{amb:.18,dif:.56}));part(()=>fill([[70.4,86],[77,86.2],[84,87.8],[89.4,91.6],[90,97],[88,103.6],[85,108],[81,103],[76,97],[70,92.6]],RB,folds(.42,[[73,88,83,103,1.6,.2],[76,88,80,99,1,-.16]])));
  part(()=>fill([[82.4,92],[87.6,92.4],[88.4,97],[86.6,103],[84.8,106],[82.4,101],[81.4,96.4]],IN,(x,y)=>.46-(y-90)*.02),{out:null});for(const [x,y] of [[80.4,93],[80.6,96],[81.4,99],[82.6,102]])put(x,y,DR[4]);
  // the staff through her hand
  part(()=>tube([[91.4,82,1.7],[90.6,90,1.5],[88.8,100,1.5],[86.9,112.6,1.4]],WO,{amb:.3,dif:.6,only:(x,y)=>y<111,add:(u,nx,ny,x,y)=>y%5===0?-.14:0}),{skip:(x,y)=>y>110});
  S.recolour([82,85,96,99],hR,SK,170,520);
  // the hood, up, with its tip fallen to one side
  part(()=>{fill([[44,80],[38.6,73],[36,65],[35.4,57],[37,50],[39.6,45],[35.6,43.4],[34.6,40],[38,37.4],[43.4,34.4],[50,32.6],[58,33],[65,36.8],[69.6,42.6],[72.8,50],[74.6,59],[74.4,68],[71,78]],RB,folds((x,y)=>.5-(x-36)*.006,[[38,70,37.6,54,1.5,.18],[41,46,52,35.6,1.8,.2],[52,34.6,65,38.6,1.4,.12],[36.6,41.4,44,38.6,1.2,.14],[42,75,41.4,55,1.2,-.2],[41.4,55,46.6,44,1.2,-.2],[73,70,72.6,54,1.1,.12]]));
    fill(move([[45.6,76],[42.8,64],[42.4,52.6],[45.6,42.4],[52,36],[60,34.6],[67,37],[71.4,44.4],[72.8,54.6],[72.4,65],[69.4,76]],0,Y),IN,.12)});
  part(()=>line(move([[44,72],[41.6,62],[41.6,51],[45,41],[52,34.6]],0,Y),(x,y)=>y%3?DR[3]:DR[5]),{out:null});
  S.neck(SK,0,Y,-.06);
  // the robe's wide collar
  part(()=>fill([[42.6,82],[43.6,76],[47,72.6],[51.6,74],[55.4,78.6],[58.6,82],[62,78.6],[65.6,74],[70,72.8],[73.4,76.4],[74.4,82],[69,86],[63,87.6],[58.6,90],[54,87.6],[48,86]],RB,folds(.54,[[45,77,56.6,87,1.4,.22],[72,77.6,61,87,1.2,.14],[49.6,74.4,57.4,83.4,1,-.2],[67.6,74.6,60,83.4,.9,-.16]])));part(()=>line([[43,82.6],[48,86.2],[54,87.8],[58.6,90.2],[63,87.8],[69,86.2],[74,82.6]],(x)=>DR[x%3?4:5]));
  S.restore([54,82,64,104],(x,y)=>skulls(x,y));
  S.face({y:Y,skin:SK,eye:['#0f6a48','#3fdc8c','#d0ffe4'],look:'cat',brow:HA,browUp:1,brows:'sharp',mouth:'smirk',jaw:.05,blush:'#8fb09c',blushK:.3,out:'#141a20',lips:['#5a3448','#351a2c','#824a62','#b8808e'],shade:[[47,42],[46.6,55],[49.6,50],[54,46],[59,42.6],[64.6,46],[68.6,50.4],[70.4,55],[71,42]],shadeCol:'#26343a',shadeK:.42,pal:{k:'#3f5a50',W:'#f4fbf2',w:'#a8bfb0'}});
  S.wash(move([[47,50],[49.6,50],[50,62],[54,67.4],[50,65],[47.4,60]],0,Y),'#5fe0a0',.24);
  // long hair, parted in the middle, down in front of both shoulders; the white streak
  {const o1=[[59,39.6],[52,39.4],[46.4,45],[43.8,54],[43.2,65],[42,77],[40.4,88],[42,99]],i1=[[59.4,43.6],[54,47.6],[50,53],[48,60],[47.8,68],[49.4,78],[49,88],[43.4,99.4]];part(()=>fill([...o1,...i1.slice().reverse()],HA,strands(o1,i1,4,{base:.46,shine:.36,at:.2,w:.05,more:[[.5,.05,.26],[.78,.05,.2]],fall:.06}),{q:.1}),{out:'#05050b'});
    const o2=[[59.4,39.6],[66.4,40.4],[71.4,46],[73.8,55],[74,66],[74.8,77],[75.8,87],[73.4,96]],i2=[[59.8,43.6],[65,47.6],[68.8,53],[70.4,60],[70,68],[69.2,78],[70,87],[72,96]];part(()=>fill([...o2,...i2.slice().reverse()],HA,strands(o2,i2,3,{base:.4,shine:.32,at:.18,w:.05,more:[[.48,.05,.22]],fall:.06}),{q:.1}),{out:'#05050b'})}
  S.lock([[57.4,42,.8],[52,45.8,1.7],[47.8,53,2],[45.8,64,1.9],[45.6,76,2],[44.4,87,1.5],[43,97,.3]],WT,2.2,{base:.56,shine:.2,at:.24,w:.07,more:[[.6,.07,.16]],fall:.16},{out:'#12131d'});
  S.recolour([14,79,30,92],hL,SK,170,560)},
/* Lilith: a pale face and violet eyes in the purple hood, long black hair swept to one side, a ragged robe tied with a chain at her waist, bare feet. The
   lantern, the pouch and the ghosts are the first card's */
'villain/soul-stealer'(S){const {part,fill,tube,ball,folds,line,strands,plate,put,mix,move}=S,Y=2,
  RB=['#130c19','#231629','#35223a','#49304c','#5e4160','#785878','#96769a'],IN=['#0a0711','#140e1c','#1e1528','#2a1e36'],HA=['#08070f','#13111e','#201c2e','#302a44','#483f62','#6a5e88','#a69ac4'],
  SK=['#4c3048','#7f5870','#b08698','#d4aeb8','#e9cbce','#f4dedc','#fdf2ee'],CH=['#3a3a48','#6a6a78','#a0a0a8','#d4d4d2','#f8f8f0'],VI=['#5a2490','#9a48d8','#c98af4','#f4d8ff'];
  const violet=(r,g,b)=>b>g+44&&b>104,low=S.cells([[70,88,98,127]],violet,0),hL=S.cells([[17,88,32,113]],(r,g,b)=>r>g+16&&r>104,1),hR=S.cells([[79,62,98,77]],(r,g,b,x,y)=>r>g+18&&r>92&&y<77,1),bg2=S.inside([[37,99.6],[41,98.6],[46,99.6],[46.4,110],[45,112.6],[36.6,112.6],[35,109],[36,103]],{sharp:1}),bag=(x,y)=>bg2.has(x,y);
  plate([16,24,98,142],{keep:(x,y)=>x<=31&&y<=63||x<=20&&y<=91||x>=80&&y<=127||x>=76&&y<=62||low(x,y),bg:[60,27],ground:[52,138.6,33,4,'#1a1a2e']});
  // the back of the robe, hanging in rags
  part(()=>fill([[48,98],[43,110],[38,120],[36,126],[40,122.6],[43,127.6],[47,121.6],[50.6,128],[54,122],[58,128.6],[62,122],[66,127.6],[69,121.6],[72.6,126],[72,118],[70,109],[66,98]],IN,folds(.4,[[48,104,42,128,1.3,.2],[58,104,58,130,1.4,.16],[67,104,70,127,1.2,.2]])));
  // bare legs, a cloth wound round each ankle
  part(()=>tube([[62.8,102,4.8],[65.4,113,3.9],[66.6,124,2.8],[67,133,2]],SK,{amb:.1,dif:.62}));part(()=>tube([[53,102,4.9],[50,113,4],[47.4,124,2.9],[46.4,133,2.1]],SK,{amb:.16,dif:.66}));
  part(()=>fill([[65,131.4],[69,131.4],[71,134.4],[75,137],[74,138.6],[65.2,138.4]],SK,(x,y)=>.62-(y-131)*.045));part(()=>fill([[44.4,131.4],[48.4,131.4],[48.4,138.4],[42,138.6],[41.4,136.4],[43.6,134]],SK,(x,y)=>.7-(y-131)*.045));
  for(const [x,k] of [[66.9,0],[46.7,1]])part(()=>{for(let i=0;i<3;i++)line([[x-2.4+i*.1,126.6+i*2.2],[x+2.6-i*.1,127.6+i*2.2]],RB[4+k],{sharp:1})},{out:'#3a2440'});
  // the robe: a slim body, then a skirt of torn strips, open over one leg
  part(()=>fill(move(S.BODY,0,Y),RB,S.chest(0,Y,.16,.54)));
  part(()=>fill([[60,98],[66,99],[70,107],[73.6,116],[75.4,125],[72.4,120.6],[71,126.6],[68.6,119.6],[66.8,124.6],[65.2,116],[62.6,108]],RB,folds(.42,[[64,101,72.4,126,1.5,.22],[63,102,67.6,124,1,-.2]])));
  part(()=>fill([[60.6,98],[51,98],[46.4,107],[40.6,116],[35.6,125],[39.6,122],[39.8,127.6],[43.6,121.6],[46.2,127.6],[49.4,119.6],[52.4,123.6],[55,115],[58.6,108]],RB,folds(.5,[[51,101,38,126,1.8,.24],[54,102,46.6,127,1.3,.14],[52.4,102,43,125,1,-.22],[57,101,51.6,122,1,-.16]])));
  part(()=>fill([[51,97],[58,99],[65.6,97],[66.6,103],[63,101.6],[61.4,107],[58.6,102.4],[55.4,108.6],[53.6,103],[49.4,107]],RB,folds(.6,[[52,99,51,106,1.2,.12],[62,99,62,105,1,-.12]])));
  // the chain at her waist, its loose end, and the pouch on it
  part(()=>{for(let i=0;i<8;i++){const x=51+i*1.95,y=96.4+Math.sin(i/7*Math.PI)*1.8;put(x,y,CH[i%2?2:4]);put(x+1,y,CH[i%2?4:3]);put(x,y+1,CH[1]);put(x+1,y+1,CH[i%2?1:2])}});part(()=>{for(let i=0;i<5;i++){put(61.4+(i%2),100+i*2,CH[4]);put(61.4+(i%2),101+i*2,CH[2])}});
  // the near arm hangs in a torn sleeve, the far one lifts the lantern
  part(()=>tube([[42,88,2.4],[34.6,93,2.3],[28.6,97,2.2]],SK,{amb:.24,dif:.62}));part(()=>fill([[49,79],[43.6,80.6],[37.4,85],[31.4,90.6],[33.6,96.6],[36.6,93.6],[38,99],[41.4,94],[44,97],[46.4,91],[50.6,87]],RB,folds(.52,[[46,82,35,93,1.7,.22],[47.4,86,41,95,1,-.2]])));
  part(()=>tube([[74,86,2.4],[79,80,2.2],[82,74,2.2]],SK,{amb:.2,dif:.56}));part(()=>fill([[67,79],[71.6,81],[75,82.6],[79,79],[80,84],[79,92],[76.8,87.6],[74.6,94],[72,88.6],[69.4,91.6],[67,87]],RB,folds(.42,[[69,82,77,86,1.4,.2],[71,84,74,91,1,-.18]])));
  S.recolour([79,62,98,77],hR,SK,150,560);S.recolour([17,88,32,113],hL,SK,150,600);
  // the hood, up, its tip fallen to one side
  part(()=>{fill([[45,80],[40,73],[37.6,65],[37.4,57],[39,50],[41.6,43.6],[37,42],[36,39],[40,37],[46,33.4],[52,31.6],[60,32.4],[66.6,36.8],[70.8,43.6],[73.4,51],[75,60],[74.6,69],[71.4,78]],RB,folds((x,y)=>.56-(x-36)*.006,[[39.6,70,39.6,54,1.5,.2],[43,46,53,35,1.8,.24],[53,33.6,66,38.6,1.4,.14],[38,40,45,37.4,1.2,.16],[43.4,75,42.4,56,1.2,-.2],[42.4,56,47.4,45,1.2,-.2],[73.6,70,73,54,1.1,.14]]));
    fill(move([[45.6,76],[42.8,64],[42.4,52.6],[45.6,42.4],[52,36],[60,34.6],[67,37],[71.4,44.4],[72.8,54.6],[72.4,65],[69.4,76]],0,Y),IN,.12)});
  part(()=>line(move([[44,72],[41.8,62],[41.8,51],[45.2,41],[52,34.8],[60,33.4],[67,36]],0,Y),(x,y)=>(x+y)%3?RB[5]:RB[6]),{out:null});
  S.neck(SK,0,Y,-.04);
  // the shoulders under a torn mantle
  part(()=>fill([[41,84],[43,77.4],[47,73.6],[51.6,75],[55.4,79.4],[58.6,82],[62,79.4],[65.6,75],[70,73.8],[74,77.6],[76,84],[72.4,83],[71.6,89],[68,84.6],[66,91],[62.4,86.6],[60,93],[57,87.4],[54,92.4],[51.4,86.6],[48,91],[46,85.6],[42.4,89]],RB,folds(.56,[[45,78,54,89,1.4,.22],[72,78.6,63.4,88,1.2,.16],[49.6,75.4,57.4,84,1,-.2],[67.6,75.6,60,84,.9,-.16]])));part(()=>{ball(58.6,83.4,1.9,1.9,CH,{amb:.4,dif:.6});put(58,83,VI[3]);put(59,84,VI[1])});
  S.face({y:Y,skin:SK,eye:['#4a1a80','#b05af0','#f4d4ff'],look:'cat',brow:HA,browUp:1,brows:'level',mouth:'flat',jaw:.04,blush:'#c06a94',lips:['#7c2e5c','#4a163a','#ac4e84','#dc92b6'],shade:[[47,42],[46.6,57],[48.8,52],[52,47.6],[57,44],[62.4,41.6],[66,45],[69,50],[70.4,55],[71,42]],shadeCol:'#3a2446',shadeK:.42,pal:{k:'#54305c'}});
  // the hair: from a parting on the right all to the left, down to her waist
  {const o1=[[65,38.8],[57,37.4],[49,41],[44.4,48.6],[42.6,58],[42.6,68],[41,78],[39.8,87],[42.4,97]],i1=[[65.4,42.4],[60,45.6],[54,49.6],[49.6,55],[47.8,62],[48,70],[50.2,78],[49.8,87],[44,97.6]];part(()=>fill([...o1,...i1.slice().reverse()],HA,strands(o1,i1,4.8,{base:.46,shine:.38,at:.2,w:.05,more:[[.48,.05,.28],[.76,.05,.22]],fall:.06}),{q:.1}),{out:'#05050b'});
    const o2=[[64,38.8],[69.4,41],[72.6,47],[74,56],[73.8,66],[74.4,76],[72.6,84]],i2=[[64.8,42.4],[68,47],[70,53],[70.6,60],[70,67],[70.4,76],[71.4,84]];part(()=>fill([...o2,...i2.slice().reverse()],HA,strands(o2,i2,2.6,{base:.4,shine:.3,at:.2,w:.06,fall:.06}),{q:.1}),{out:'#05050b'})}
  part(()=>tube([[62,42.6,1.1],[57,46,1.4],[51.4,51,1.2],[48.6,58,.4]],HA,{amb:.42,dif:.52,q:.1}),{out:null});
  S.bring([35,98,47,113],bag,7,0);S.restore([70,88,98,127],(x,y)=>low(x,y))},
/* Celeste: a face like the night sky with stars for freckles and lit eyes, a violet braid that floats, a robe with a waist, its edges violet, sleeves as wide as
   before. The planets, the rocks, the gold clasp and the orb are the first card's */
'villain/gravity-weaver'(S){const {part,fill,tube,ball,folds,line,strands,braid,plate,put,mix,move}=S,Y=2,
  RB=['#0e0b1a','#1a152a','#28203c','#372d50','#493d65','#5f507c','#7d6c9c'],IN=['#070612','#0e0b1c','#161128','#1f1836'],VI=['#331862','#5e2c96','#8f48c4','#bc70e6','#e6b4ff'],AU=['#4a3416','#7d5a22','#b08a3a','#d8b75c','#f2dd90'],
  SK=['#0f0b28','#1a1340','#271c5a','#382a76','#4d3d94','#6655b2','#8878d2'],HA=['#1e103e','#3a1e70','#5e33a2','#844ccc','#a873e8','#cba4fa','#f0dcff'],ST=['#7f9cff','#c8d6ff','#ffffff'];
  const gold=S.cells([[56,73,62,79]],(r,g,b)=>r>b+40&&r>110,1),orb=(x,y)=>Math.hypot(x+.5-59.5,y+.5-86)<4.9,hand=(r,g,b)=>r>g+8&&r>b+2&&r>58,hL=S.cells([[13,76,30,91]],hand,1),hR=S.cells([[84,76,102,91]],hand,1),
    near=(x,y)=>x<=35&&y<=66||x<=26&&y<=75||x<=19||x<=26&&y>=110||x>=70&&y<=40||x>=75&&y<=75||x>=92||x>=83&&y>=112;
  plate([18,24,97,142],{keep:near,fit:(x,y,[r,g,b])=>(y<=31||x<=19&&y>=76||x>=93&&y>=76||x<=32&&y>=112||x>=84&&y>=110||x>=36&&x<=38&&y<60||x>=74&&x<=75&&y<60)&&b>g+22&&b>r+4&&r+g+b>96&&r+g+b<330,ground:[54,140,33,3,'#24143c']});
  // the back of the robe
  part(()=>fill([[50,100],[43,116],[34,130],[40,137.4],[58,138],[75,137.4],[78,130],[71,114],[66,100]],IN,.4));
  // the dress inside, then the robe, open, with its violet edges
  part(()=>fill([[52,97],[49.6,108],[47,122],[45.6,135.6],[52,137.4],[58,136.8],[64,137.4],[71,135.6],[69,122],[66.8,108],[64.6,97]],RB,folds(.42,[[54,102,49.6,135,1.5,.24],[58,102,57.6,135,1.4,.2],[62,102,66,135,1.4,.22],[56,104,53.6,135,1,-.2],[60,104,61.6,135,1,-.2]])));
  part(()=>fill(move(S.BODY,0,Y),RB,S.chest(0,Y,.2,.54)));
  part(()=>fill([[52.4,79],[48,80.6],[47,87],[48.6,92.6],[50,97],[46,107],[38.6,120],[28.6,132],[25.6,136],[33,138],[41,137.6],[45,132],[48.6,120],[52,107],[54,98],[53,90],[53.6,84]],RB,folds(.48,[[50.4,84,51,96,1.2,.16],[50,99,34,134,2,.24],[52,101,43.6,133,1.2,.14],[47,107,30.6,133,1,-.24],[51,103,40,134,.9,-.18]])));
  part(()=>fill([[64.2,79],[68.4,80.6],[69.4,87],[67.6,92.6],[66.4,97],[70,107],[76,120],[82,132],[83.6,136],[78,137.8],[73.4,137],[70.4,131],[67.6,120],[64.4,107],[62.6,98],[63.6,90],[63,84]],RB,folds(.38,[[66,84,65,96,1.1,.12],[66.4,99,79,134,1.8,.22],[69,105,81,133,1,-.2],[64.6,101,72.4,134,1,.12]])));
  part(()=>line([[53.6,84],[53,90],[54,98],[52,107],[48.6,120],[45,132],[40.6,137]],(x,y)=>VI[y%5?3:4]),{out:null});part(()=>line([[63,84],[63.6,90],[62.6,98],[64.4,107],[67.6,120],[70.4,131],[74,136.4]],(x,y)=>VI[y%5?2:3]),{out:null});part(()=>line([[26.6,136.6],[33,138],[41,137.6]],x=>VI[2]),{out:null});part(()=>line([[74,137],[78,137.6],[83,136]],x=>VI[2]),{out:null});
  part(()=>fill([[50.4,96],[58,98],[65.8,95.8],[66.4,99.6],[58,102.2],[49.8,99.8]],AU,(x,y)=>.24+(y<98.4?.16:0)-(x-50)*.008+(x%4===0?-.1:0),{sharp:1}));
  // wide sleeves out to the hands
  part(()=>tube([[48.4,82.6,3.7],[42.4,87,3.6],[36,87,3.4],[30.4,86.4,3]],RB,{amb:.24,dif:.6}));part(()=>fill([[41.6,83.4],[34,82.6],[28.6,84.4],[23,88.6],[21.8,95],[24.4,103],[28.4,109],[32,104],[37,97],[43.6,91.6]],RB,folds(.52,[[40,86,30,105,1.6,.2],[37,85,33,100,1,-.16],[42,90,34.6,99,.9,.12]])));part(()=>fill([[23.6,89.6],[29.4,88.6],[31.8,93],[30.8,101],[28.4,107],[25.4,101.4],[23.2,95]],IN,(x,y)=>.5-(y-90)*.02),{out:null});part(()=>line([[29.6,86.4],[32.4,92],[31.4,101],[28.6,108]],(x,y)=>VI[y%4?2:3]),{out:null});part(()=>line([[22.4,91],[22.4,96],[25,103],[28,108.4]],(x,y)=>VI[1]),{out:null});
  part(()=>tube([[67.6,82.6,3.6],[74,87,3.5],[80,87,3.3],[85,86.6,3]],RB,{amb:.2,dif:.56}));part(()=>fill([[71.6,83.4],[79,82.6],[85,84.4],[90.4,88.6],[91.4,95],[89,103],[85.4,109],[81.6,104],[76.6,97],[70,91.6]],RB,folds(.42,[[73.6,86,83,105,1.6,.2],[76.6,85,80.4,100,1,-.16]])));part(()=>fill([[89.8,89.6],[84.4,88.6],[82,93],[83,101],[85.4,107],[88.2,101.4],[90,95]],IN,(x,y)=>.46-(y-90)*.02),{out:null});part(()=>line([[84,86.4],[81.4,92],[82.4,101],[85.2,108]],(x,y)=>VI[y%4?2:3]),{out:null});part(()=>line([[91,91],[90.8,96],[88.4,103],[85.8,108.4]],(x,y)=>VI[1]),{out:null});
  S.recolour([13,76,30,91],hL,SK,150,620);S.recolour([84,76,102,91],hR,SK,150,620);for(const [x,y] of [[19,84],[23,87],[90,86],[95,83]])put(x,y,ST[1]);
  // the hood, up, with a lit rim
  part(()=>{fill([[45,80],[40,73],[37.4,65],[37,57],[38.4,50],[41,44.6],[37.6,43.4],[37,40.6],[40.4,38],[46,34.8],[52,33],[59.6,33.4],[66,37.4],[70.4,43.6],[73.4,51],[75,60],[74.6,69],[71.4,78]],RB,folds((x,y)=>.62-(x-36)*.006,[[39.6,70,39.4,54,1.5,.2],[42.6,47,53,36,1.8,.22],[53,34.8,66,39.4,1.4,.12],[43.4,75,42.4,56,1.2,-.2],[42.4,56,47.4,45,1.2,-.2],[73.6,70,73,54,1.1,.14]]));
    fill(move([[45.6,76],[42.8,64],[42.4,52.6],[45.6,42.4],[52,36],[60,34.6],[67,37],[71.4,44.4],[72.8,54.6],[72.4,65],[69.4,76]],0,Y),IN,.12)});
  part(()=>line(move([[45,75],[42.2,64],[41.8,52.6],[45,42],[52,35],[60,33.6],[67,36],[71.8,43.6],[73.4,54.6],[73,65],[70,75]],0,Y),(x,y)=>VI[(x+y)%4?3:4]),{out:null});
  S.neck(SK,0,Y,-.04);
  // the collar with its violet edge, the gold star and the orb
  part(()=>fill([[42.6,82],[43.6,76],[47,72.6],[51.6,74],[55.4,78.6],[58.6,82],[62,78.6],[65.6,74],[70,72.8],[73.4,76.4],[74.4,82],[69,86],[63,87.6],[58.6,90],[54,87.6],[48,86]],RB,folds(.54,[[45,77,56.6,87,1.4,.22],[72,77.6,61,87,1.2,.14],[49.6,74.4,57.4,83.4,1,-.2],[67.6,74.6,60,83.4,.9,-.16]])));part(()=>line([[43,82.6],[48,86.2],[54,87.8],[58.6,90.2],[63,87.8],[69,86.2],[74,82.6]],(x)=>VI[x%4?3:4]));
  S.bring([56,73,62,79],gold,-1,3);S.bring([54,81,65,91],orb,-1.5,5.4);
  S.face({y:Y,skin:SK,eye:['#8a3ad0','#f0a8ff','#ffffff'],look:'glow',brow:HA,brows:'kind',mouth:'smile',blush:'#8a4ae0',blushK:.4,out:'#0a0818',lips:['#8a3ab0','#4a1a72','#c06ae0','#eab0ff'],shade:[[47,42],[46.6,57],[48.8,52],[53,48],[58,45],[63.4,43],[67,47],[69.4,52],[70.4,57],[71,42]],shadeCol:'#07051a',shadeK:.4,pal:{K:'#05040f',k:'#6a3ab0',H:'#ffffff',i:'#ffe0ff',I:'#f0a8ff',D:'#b060e8'},
    paint:(X,Q)=>{for(const [x,y,c] of [[50,60,2],[52,62,1],[54,60,0],[49,63,0],[53,64,1],[59,61,1],[60,58,0],[65,61,1],[67,62,2],[68,60,0],[66,64,0],[56,46,0],[62,46,1],[59,48,0],[51,50,0],[57,67,0]])put(x+X,y+Q,ST[c])}});
  // violet hair from a parting on the right
  {const o1=[[62.6,39],[55,38],[48,42],[44.2,50],[43,59],[44,69]],i1=[[63,42.6],[57.4,46.6],[52,51],[48.8,57],[47.8,63],[48,69.6]];part(()=>fill([...o1,...i1.slice().reverse()],HA,strands(o1,i1,4.4,{base:.54,shine:.34,at:.32,w:.07,fall:.06}),{q:.1}),{out:'#10082a'});
    const o2=[[62,39],[68,41],[72,47],[73.6,56],[73.2,66],[71.6,74]],i2=[[62.6,42.6],[67,47],[69.4,52.4],[70.6,59],[70.2,66],[70.2,74]];part(()=>fill([...o2,...i2.slice().reverse()],HA,strands(o2,i2,2.8,{base:.46,shine:.3,at:.3,w:.08,fall:.06}),{q:.1}),{out:'#10082a'})}
  // the braid: over her shoulder, then away on its own as if it weighed nothing
  braid([[46.4,69,3.2],[45,78,3.6],[45.8,88,3.6],[44.8,97,3.4],[40.6,104.6,3.1],[34.6,110,2.8],[29.6,114.6,2.3]],HA.slice(0,6),{step:4.2,tuft:8,tie:AU[3],line:'#10082a'});
  for(const [x,y,c] of [[35,101,1],[33,121,0],[24,107,1],[40,115,0],[37,95,2]])put(x,y,ST[c])},
/* Ivy: the gas mask is pulled down to her chest, so her face shows: green eyes, freckles, brown hair in a messy bun whose ends have gone green; an olive coat with a
   waist, trousers, boots, the cape. The flask, the bomb, the spout of the canister and both gloves are the first card's */
'villain/toxin-alchemist'(S){const {part,fill,tube,ball,folds,line,strands,plate,put,mix,move}=S,Y=4,SK=TONES.skin,
  CO=['#15160f','#25271b','#383a26','#4d4e32','#646340','#7e7a50','#9a9468'],CP=['#0e1614','#16231f','#22342c','#33483a','#4a5e44'],TR=['#141214','#221f1f','#33302d','#464239','#5c5748','#766f58'],BT=['#1c1318','#35211f','#53342c','#734a3a','#94654a','#b98a64'],
  HA=['#1c0f12','#341c1a','#512c24','#6f4032','#8e5842','#ad7655','#d4a57a'],GN=['#123a1c','#1f6a2c','#38a03c','#66cf4a','#a8f06a','#e6ffb0'],MK=['#17191a','#2a2d2c','#424642','#5e625a','#7e8274','#a4a692'],FU=['#6b5a48','#9c8a6c','#c9b993','#e9ddb8','#fbf4d8'],ST=TONES.steel;
  const bomb=(x,y)=>x>=78&&y<=74,gRp=S.inside([[76,83],[84,82.6],[85.4,78],[87,76.6],[90,77.4],[92,79.4],[95,76.6],[99.4,77],[99,84],[94,90.6],[86,94.6],[76,95]],{sharp:1}),gR=(x,y)=>gRp.has(x,y),fl=S.inside([[38,95.4],[43,94.6],[49,96.6],[52,101],[52.6,106],[50.6,111],[46,113.6],[39.6,113.6],[35,109.6],[33.6,104],[34.6,99]],{sharp:1}),gL=S.inside([[33,86],[36,84],[42,85],[47,87],[53,87.6],[54.6,92],[53,96],[47,97],[41,94.8],[34,95],[32,92]],{sharp:1}),spout=(x,y)=>x<=33&&y<=61;
  plate([11,23,99,142],{keep:(x,y)=>bomb(x,y)||spout(x,y)||gR(x,y),bg:[60,26],ground:[54,138.6,31,4,'#33462f']});
  // the canister on her back, under the spout
  part(()=>tube([[33.4,60,2.2],[36.4,66,2.8],[40,75,3.4]],ST,{amb:.02,dif:.54,add:u=>u>.3&&u<.42||u>.66&&u<.76?-.2:0}));
  // the cape: dark inside, olive on the outside, torn at the hem
  part(()=>fill([[46,82],[38,92],[31,104],[26,118],[24,127],[29,123.6],[33,127],[39,122],[44,126.6],[50,122.4],[56,127],[62,122.4],[68,126.6],[74,122.6],[80,128],[82.6,127],[80,112],[76,98],[70,82]],CP,folds(.4,[[44,90,32,122,1.8,.22],[48,98,44,122,1.6,.16],[60,100,60,122,1.6,.12],[70,92,77,122,1.8,.24],[41,94,28,120,1,-.2],[72,98,74,122,1,-.2]])));
  part(()=>fill([[45,82],[36,90],[28,100],[20,111],[13.6,117],[17,120],[14.6,125],[19.6,126],[21,131],[24.6,130],[27,120],[31,109],[38,99],[46,91]],CO,folds(.52,[[42,87,20,122,1.7,.24],[38,92,24,126,1.1,-.24],[30,101,17,118,1,.14]])));
  // trousers tucked in boots
  part(()=>tube([[63.2,106,5.2],[66,116,4.7],[67.2,125,3.7]],TR,{amb:.14,dif:.58,add:(u,nx,ny,x,y)=>y===116||y===121?-.1:0}));part(()=>tube([[52.6,106,5.4],[50,116,4.8],[49,125,3.8]],TR,{amb:.19,dif:.62,add:(u,nx,ny,x,y)=>y===115||y===120?-.1:0}));
  for(const [x,d,k] of [[67.4,1,0],[48.6,0,.06]]){part(()=>{tube([[x,123,4],[x+d*.4,129,3.7],[x+d*.8,134,2.8]],BT,{amb:.18+k,dif:.58,add:(u,nx,ny,X,Q)=>Q===128||Q===131?-.16:0});S.foot(x+d*.8,134.2,BT,d,1.04,.56+k)});part(()=>fill([[x-4.8,121.4],[x,122.4],[x+4.8,121.2],[x+4.4,125],[x,126.2],[x-4.4,125.2]],BT,folds(.68+k,[[x-4,125,x+4,125,1,-.2]])))}
  // the coat: a waist, a short flared skirt
  part(()=>fill([[60,101],[66,100],[70.4,107],[74,116],[69,118.6],[64.4,117.4],[61.8,110]],CO,folds(.42,[[65,102,71,116,1.6,.18],[62.8,103,66.4,116,1,-.18]])));part(()=>fill([[61,101],[51,100],[46.4,107],[42,116.4],[47,119],[53.4,118.4],[58,110]],CO,folds(.52,[[51,102,45,117,1.7,.2],[54.6,103,50,117,1,-.2]])));
  part(()=>fill(move(S.BODY,0,Y),CO,(x,y)=>S.chest(0,Y,.24,.54)(x,y)));part(()=>line([[59,88],[59.4,96],[60.4,103]],CO[1]),{out:null});for(const y of [92,96])put(61,y,FU[3]);
  part(()=>fill([[50.4,98.8],[58,100.8],[65.8,98.6],[66.4,102.4],[58,105],[49.8,102.6]],BT,(x,y)=>.42+(y<101?.2:0)-(x-50)*.008,{sharp:1}));part(()=>{fill([[56,99.8],[61,99.8],[61,105],[56,105]],ST,(x,y)=>.95-(x-55)*.1,{sharp:1});fill([[57.4,101.4],[59.6,101.4],[59.6,103.4],[57.4,103.4]],BT,.1,{sharp:1})});
  // the bottle pouch on her hip, and the strap across
  part(()=>tube([[52,84,1.3],[58,91,1.3],[65,99,1.3]],BT,{amb:.34,dif:.5,add:(u,nx,ny,x)=>x%4===0?-.16:0}));part(()=>{fill([[64.6,101],[70.4,101],[71,109],[69.6,111],[65.4,111],[64,109]],BT,(x,y)=>.56-(x-64)*.04-(y>108?.14:0),{sharp:1});fill([[64,100.6],[71,100.6],[70.6,104],[67.6,105.6],[64.4,104]],BT,(x,y)=>.76-(x-64)*.04,{sharp:1});put(67,104,FU[4])});
  // sleeves with a pale fur band, out to the gloves
  part(()=>tube([[67.8,83.6,3.7],[72.4,88.4,3.5]],CO,{amb:.2,dif:.58}));part(()=>{for(const [x,y] of [[73,85.4],[74.6,87.6],[73.6,90],[75.4,91.4]])ball(x,y,2.1,2,FU,{amb:.34,dif:.6})});S.restore([72,76,99,94],(x,y)=>gR(x,y));
  part(()=>tube([[48.4,83.6,3.8],[41.4,87.6,3.7],[36.6,89,3.4]],CO,{amb:.24,dif:.62}));S.restore([32,84,55,97],(x,y)=>gL.has(x,y));part(()=>{for(const [x,y] of [[37.6,85],[35.2,86.6],[34.4,89.4],[34.8,92.4]])ball(x,y,2.2,2.1,FU,{amb:.4,dif:.6})});
  S.restore([33,94,53,114],(x,y)=>fl.has(x,y));
  // the cape on her shoulders
  part(()=>fill([[40.6,88],[42,80.6],[46,76],[52,75],[58.4,78],[64.6,75],[70.4,76.4],[74.4,81],[75.4,87.4],[70,85.4],[64,88],[58.4,87],[52.6,88.6],[46.4,86.4]],CO,folds(.56,[[43.6,82,54,87,1.6,.24],[73,82,63,86.6,1.4,.16],[48,77.4,56,84,1.1,-.2],[69,77.6,61,84,1,-.18]])));
  // hair at the nape, the neck
  part(()=>fill(move([[47,68],[43.4,62],[42.6,52],[45.6,42],[52,35.6],[60,33.6],[67,35.8],[71.4,42],[73,52],[72.6,60],[69.6,67]],0,Y),HA,(x,y)=>.16+((x*3+y)%7===0?.1:0)));S.neck(SK,0,Y);
  // the mask, pulled down: straps, two green glasses, two filters
  part(()=>{line([[50,75],[52.6,80]],BT[2]);line([[66.6,75],[64.4,80]],BT[1])});
  part(()=>fill([[50.4,80],[53,77.6],[58.4,79],[63.8,77.6],[66.6,80],[66.8,85.4],[63,90],[58.4,91.6],[53.8,90],[50.2,85.4]],MK,(x,y)=>.66-(x-50)*.012-(y-78)*.02+(Math.abs(x+.5-58.4)<1?-.16:0)));
  for(const [x,k] of [[54.2,0],[62.8,-.06]])part(()=>{ball(x,82.4,2.9,2.8,GN,{amb:.3+k,dif:.66});put(Math.floor(x-1),81,'#f4ffd8')},{out:MK[1]});
  for(const [x,k] of [[53.2,.04],[64,-.04]])part(()=>{ball(x,89,3.1,3,MK,{amb:.28+k,dif:.66,add:(p,q)=>Math.hypot(p,q)<.62&&(Math.round(p*6)+Math.round(q*6))%2?-.24:0})});
  S.face({y:Y,skin:SK,eye:['#1f5a26','#4cb83e','#c0f68a'],look:'round',brow:HA,brows:'soft',mouth:'grin',jaw:.02,lips:['#a8504a','#74282f','#cf6e64','#ea9a8c'],shade:[[47,42],[46.6,55],[49.4,50],[54,46.4],[60,44.6],[66,46.4],[70.4,51.6],[71,42]],shadeCol:'#6a3430',shadeK:.34,
    paint:(X,Q)=>{for(const [x,y] of [[50,60],[52,61],[54,60],[51,62],[65,60],[67,60],[66,61]])put(x+X,y+Q,mix(SK[4],'#8a4a34',.5));for(const [x,y,c] of [])put(x+X,y+Q,c)}});
  // the bun, loose: strands stick out of it, green at their ends
  const wisp=p=>part(()=>tube(p,HA,{amb:.28,dif:.56,q:.1,ramps:u=>u>.56?GN:HA}),{out:'#1a0a12'});
  for(const p of [[[48,37,1.6],[42.4,34.6,1.5],[38.4,36.6,1.1],[36.6,41,.3]],[[49,33,1.6],[44.6,28.8,1.4],[40.4,28,1],[37.4,30.6,.3]],[[53,32,1.5],[56.4,28,1.3],[60.4,26.8,.9],[63.6,28.4,.3]],[[46,40,1.5],[41.4,42.6,1.3],[39.6,46.4,1],[40.6,50,.3]],[[51,31,1.4],[50,27,1.1],[52,24.4,.3]]])wisp(p);
  part(()=>ball(49.6,35.4,7.4,6.6,HA,{amb:.24,dif:.72,q:.12,add:(p,q)=>{const a=Math.atan2(q,p),r=Math.hypot(p,q),f=(a*1.6+r*3.2+8)%1;return f<.26?-.18:f>.7?.06:0}}));
  part(()=>tube([[45,31.4,1.1],[50.6,30.4,1.3],[55.4,34,1]],HA,{amb:.44,dif:.5,q:.1}),{out:null});
  {const o1=[[62,37],[54,36],[47,41],[43.4,48.4],[42.4,57],[44,67]],i1=[[63,43.6],[57,45.4],[51.6,48.6],[48.4,54],[47.6,60],[48,67.4]];part(()=>fill([...o1,...i1.slice().reverse()].map(([x,y])=>[x,y]),HA,strands(o1,i1,4.6,{base:.52,shine:.32,at:.32,w:.08,fall:.06}),{q:.1}),{out:'#1a0a12'});
    const o2=[[61,37],[67.6,38.4],[72,44.4],[73.8,52],[73.2,60],[71.4,66.6]],i2=[[62,43.6],[66.6,45.6],[69.6,50],[70.4,56],[70.2,61],[70,66.6]];part(()=>fill([...o2,...i2.slice().reverse()],HA,strands(o2,i2,3,{base:.44,shine:.28,at:.3,w:.08,fall:.06}),{q:.1}),{out:'#1a0a12'})}
  // loose strands, green at their ends
  for(const p of [[[47,58,1.7],[44.8,66,1.9],[45.2,73,1.5],[43.8,78,1.1],[45,82,.3]],[[71,58,1.4],[73,66,1.5],[72.2,72,1.2],[73.8,76.4,.9],[73,80,.3]],[[60,41,1.2],[56,46,1.2],[53.4,50.6,.8],[52.6,54,.3]]])part(()=>tube(p,HA,{amb:.34,dif:.5,q:.1,ramps:u=>u>.66?GN:HA}),{out:'#1a0a12',skip:(x,y)=>y<44})},
/* Quinn: goggles pushed up into a short brown bob, golden eyes, a cloth over the mouth only, a dark suit that fits, crossed straps with their gold buckles. The clock on
   her back, the glowing hourglass, the gadgets and both gloves are the first card's */
'villain/chrono-thief'(S){const {part,fill,tube,ball,folds,line,strands,plate,put,mix,move}=S,Y=2,SK=TONES.skin,
  SU=['#0f1118','#191c25','#262a33','#353a43','#474c54','#5c6168','#777c80'],BT=['#1c1318','#33231f','#4f3830','#6b4d3f','#8a6852','#ad8a6c'],AU=['#4a3016','#7d5420','#b8842e','#e6b84c','#ffeaa0'],HA=['#170d12','#2b1a1c','#432c28','#5e4036','#7c5846','#9c7558','#c9a27c'],GL=['#123c38','#1f7a68','#38c49a','#8af0cc','#eafff4'],MS=['#14161e','#20242d','#2f343d','#41474f','#565c63'],ST=TONES.steel;
  const clock=S.inside([[15,52],[18,47],[22,43.6],[27,43.6],[33,45.6],[38,48.6],[38.6,60],[37,63.6],[33,66.6],[30,69.6],[27,70.6],[21,66],[16.6,60]],{sharp:1}),right=(x,y)=>x>=77&&!(y>=92&&x<=84),glp=S.inside([[75,84],[84,83],[86,80],[99,80],[99,86],[96,90],[84,93.6],[75,94]],{sharp:1}),gl=(x,y)=>glp.has(x,y),
    arm=S.inside([[23.6,89],[36.6,89],[37.6,98],[42,97.6],[50,97.6],[52.6,101],[51.6,108],[49,111],[47,112],[47,117],[37,117],[36,112.4],[32,113.6],[28,117.6],[21,117.6],[17.4,111],[18.6,104.6],[24.6,102.6],[25.4,98],[23.6,96]],{sharp:1});
  plate([14,24,99,142],{keep:(x,y)=>clock.has(x,y)||right(x,y)||gl(x,y)||x<=22&&y<=42,bg:[60,27],ground:[56,138.6,30,4,'#33262c']});
  // the strap of the clock over her shoulder
  part(()=>tube([[31,68,1.5],[37,72,1.5],[46,80,1.6]],BT,{amb:.3,dif:.56,add:(u,nx,ny,x)=>x%4===0?-.16:0}));
  // trousers, one knee bent, boots with cuffs
  part(()=>tube([[63.2,104,5.1],[65,115,4.3],[65.4,125,3.4]],SU,{amb:.16,dif:.6,add:(u,nx)=>Math.abs(nx-.5)<.12?-.12:0}));part(()=>tube([[52.6,104,5.3],[48.6,115,4.4],[45.6,125,3.5]],SU,{amb:.2,dif:.64,add:(u,nx)=>Math.abs(nx+.6)<.12?-.12:0}));
  for(const [x,d,k] of [[65.6,1,0],[45,0,.06]]){part(()=>{tube([[x,126,3.9],[x+d*.4,130,3.7],[x+d*.8,134,2.8]],BT,{amb:.18+k,dif:.56,add:(u,nx,ny,X,Q)=>Q===129||Q===132?-.16:0});S.foot(x+d*.8,134.2,BT,d,1.02,.54+k)});part(()=>fill([[x-4.7,121],[x,122],[x+4.7,120.8],[x+4.4,125.6],[x,126.8],[x-4.4,125.8]],BT,folds(.62+k,[[x-4,125.6,x+4,125.6,1,-.2],[x-1,122,x-1,126,.7,-.16]])))}
  // a suit that fits: chest, waist, hips, a short split tail
  part(()=>fill([[62,99],[66.4,98.6],[70,105],[72.6,113.6],[68.6,114.6],[64.6,107]],SU,folds(.34,[[66,101,70.4,112,1.3,.18]])));part(()=>fill([[50.6,98.4],[56,99.6],[53,108],[48,114.6],[44.6,113],[47,105]],SU,folds(.44,[[51,101,47,112,1.4,.18]])));
  part(()=>fill(move(S.BODY,0,Y),SU,S.chest(0,Y,.17,.52)));part(()=>line([[58.4,84],[58.4,97]],SU[0]),{out:null});
  part(()=>fill([[50.4,96.6],[58,98.6],[65.8,96.4],[66.4,100.6],[58,103.2],[49.8,100.8]],BT,(x,y)=>.42+(y<99?.2:0)-(x-50)*.008,{sharp:1}));part(()=>{fill([[55.6,97.4],[61,97.4],[61,103.4],[55.6,103.4]],ST,(x,y)=>.95-(x-55)*.1,{sharp:1});fill([[57.2,99.2],[59.6,99.2],[59.6,101.6],[57.2,101.6]],BT,.1,{sharp:1})});
  part(()=>{fill([[64.6,100.6],[70,100.6],[70.6,108.4],[69,110],[65,110],[64,108.4]],BT,(x,y)=>.5-(x-64)*.04-(y>107?.14:0),{sharp:1});fill([[64,100],[70.6,100],[70.2,103],[67.4,104.6],[64.4,103]],BT,(x,y)=>.7-(x-64)*.04,{sharp:1});put(67,103,AU[4])});
  // crossed straps and their gold buckles
  part(()=>tube([[50,82,1.3],[58,91,1.3],[65.4,98,1.2]],BT,{amb:.36,dif:.5,add:(u,nx,ny,x)=>x%4===0?-.16:0}));part(()=>tube([[67,82,1.3],[59,91,1.3],[51,98,1.2]],BT,{amb:.34,dif:.5,add:(u,nx,ny,x)=>x%4===0?-.16:0}));
  part(()=>{ball(58.4,91.2,3.1,3.1,AU,{amb:.36,dif:.66});ball(58.4,91.2,1.7,1.7,ST,{amb:.3,dif:.7})});
  // arms: the far one holds up the hourglass, the near one hangs with the gadgets
  part(()=>tube([[67.8,81.6,3.6],[72,88,3.4],[75.6,89,3.2]],SU,{amb:.13,dif:.52}));S.restore([73,78,99,95],(x,y)=>gl(x,y));
  part(()=>tube([[48.4,81.6,3.8],[41.4,86.4,3.6],[33,89.4,3.5]],SU,{amb:.16,dif:.54}));S.restore([17,88,53,118],(x,y)=>arm.has(x,y));
  // hair at the nape, the neck, a cloth collar
  part(()=>fill(move([[45.6,68],[42.6,62],[42.2,52],[45.4,42],[52,35.6],[60,33.6],[67,35.8],[71.6,42],[73.4,52],[73,62],[70.6,68]],0,Y),HA,(x,y)=>.16+((x*3+y)%7===0?.1:0)));S.neck(SK,0,Y);
  part(()=>fill([[44.6,81.6],[46.6,76],[51,73.6],[55,76],[58.4,78.6],[62,76],[65.8,73.6],[70,76],[72,81.6],[66.4,83.6],[62,85],[58.4,86.4],[54.6,85],[50,83.6]],MS,folds(.52,[[47,78,57,84.6,1.3,.22],[70,78,60.4,84.6,1.2,.14],[50,74.6,57,81,1,-.18]])));part(()=>{ball(49.4,82.4,2.3,2.3,AU,{amb:.4,dif:.66});put(49,82,GL[2]);put(50,82,GL[1])});
  S.face({y:Y,skin:SK,eye:['#7a4410','#dc9a2c','#ffe48e'],look:'cat',brow:HA,brows:'sharp',mouth:'flat',shade:[[47,42],[46.6,56],[50,50.6],[58,48.6],[66,49.6],[70.4,54],[71,42]],shadeCol:'#4e2a2c',shadeK:.36});
  // the cloth over her mouth
  part(()=>fill(move([[47.6,58.4],[53,60.4],[60,60],[66,60],[69.6,57.6],[69,61.6],[66,66],[62.6,69.4],[59.4,70.6],[55,69.4],[50.6,65.6],[48.4,62]],0,Y),MS,folds(.58,[[50,61,60,69.6,1.2,.16],[68,60.4,61,69,1,.1],[53,61,59,65,.9,-.16],[66,61.6,61,65.6,.8,-.14]]),{sharp:1}),{out:'#0d0f16'});
  // a short bob: a fringe, and even ends at the jaw
  {const o1=[[63,35],[55,33.6],[47,38.6],[42.8,46.6],[41.4,56],[41.6,64],[42.4,71.6]],i1=[[64,43.4],[58,47.6],[52.4,50.4],[49,54.6],[47.8,60],[48.2,66],[50,72.6]];part(()=>fill([...o1,[45.6,73],...i1.slice().reverse()],HA,strands(o1,i1,5,{base:.52,shine:.32,at:.32,w:.07,more:[[.76,.05,.14]],fall:.06}),{q:.1}),{out:'#120a10'});
    const o2=[[62,35],[69,37.4],[73,44],[74.8,53],[74.8,62],[74,71]],i2=[[63,43.4],[67.4,47.6],[69.8,52],[70.4,58],[70,64],[69.4,71.6]];part(()=>fill([...o2,[71.6,72.4],...i2.slice().reverse()],HA,strands(o2,i2,3.4,{base:.44,shine:.28,at:.3,w:.08,fall:.06}),{q:.1}),{out:'#120a10'})}
  for(const p of [[[62,40,1.3],[57,45,1.5],[53.6,51,.4]],[[63,40,1.2],[62.6,46,1.4],[60.6,51,.4]],[[64,40,1.2],[67,45,1.3],[67.6,50.6,.4]]])part(()=>tube(p,HA,{amb:.44,dif:.46,q:.1}),{out:'#2a1816',skip:(x,y)=>y<46});
  // the goggles on top
  part(()=>fill([[42.4,48],[46,43.6],[52,40.6],[60,39.4],[67.6,41],[73.4,45.6],[74,48.4],[68,44.6],[60,43.2],[52.6,44.4],[46.6,47.4],[43,51]],BT,(x,y)=>.5-(x-42)*.006,{sharp:1}));
  for(const [x,y,k] of [[54.4,41.6,0],[65.4,41.8,-.06]])part(()=>{ball(x,y,4.7,4.5,AU,{amb:.24+k,dif:.66});ball(x,y,3.3,3.1,GL,{amb:.2+k,dif:.76});put(Math.floor(x-2),y-2,'#ffffff');put(Math.floor(x-1),y-2,'#ffffff')});part(()=>fill([[58.6,40.6],[61.4,40.6],[61.4,42.8],[58.6,42.8]],AU,.56,{sharp:1}))},
/* Pixie: a woman's face under the white paint, black diamonds over red eyes, a red grin, two pigtails, one black and one pink, under the cap; half of the suit black,
   half pink, a pointed hem at her waist. The horns of the cap with their bells, the white gloves and the pieces of mirror are the first card's */
'villain/mirror-jester'(S){const {part,fill,tube,ball,folds,line,strands,plate,put,mix,move}=S,Y=6,
  BK=['#0c0e16','#171a23','#242830','#343940','#484d54','#5f656b','#7e8488'],PK=['#3a0a30','#64104a','#941a64','#c22480','#e23a98','#f46ab4','#ffaad4'],AU=['#6a4416','#a8741e','#e0aa34','#ffe06a','#fff6c0'],WH=['#6e6880','#a29cb4','#cfcadc','#eeecf4','#ffffff'],
  SK=['#5a4c64','#8c8298','#bab2c6','#dad6e2','#ecebf2','#f7f6fa','#ffffff'],RD=['#5a0a20','#a8142e','#e02a3e','#ff7a7a'];
  const hat=S.inside([[28,62],[29,48],[33,39],[39,34],[46,34],[52,37],[56,30],[62,25],[70,25],[77,31],[80,38],[80,62],[73,64],[72.6,55],[68.6,50],[69,46],[60,46.6],[50,48],[43,52],[40,48.6],[36,50],[33.6,56],[34,63]],{sharp:1}),g1=S.inside([[8.6,79],[12,74.4],[16,73.6],[22,75],[24.8,80],[26,89],[20,89],[14,87],[10,83]],{sharp:1}),g2=S.inside([[80,84],[82.6,80],[86,78.6],[88,81.6],[92,80.6],[96.4,81],[97,86.4],[92.4,92],[80.4,92]],{sharp:1}),gl=(x,y)=>g1.has(x,y)||g2.has(x,y);
  plate([9,24,97,142],{keep:(x,y)=>gl(x,y)||hat.has(x,y)&&!(y>49&&x>39&&x<73)||x<=27&&y<=74||x>=82&&y<=78||x>=78&&y>=94&&y<=118||x<=33&&y>=98&&y<=118||x<=25&&y<=44||x>=81&&y<=132,bg:[54,124],ground:[56,138.6,30,4,'#4c1a40']});
  const half=(x,k=58)=>x<k;
  // legs: tight, one black, one pink, shoes of the other colour with a curled toe and a bell
  part(()=>tube([[63,106,5],[65,118,3.9],[65.6,131,2.9]],PK,{amb:.16,dif:.62}));part(()=>tube([[52.8,106,5.1],[48.8,118,4],[46,131,3]],BK,{amb:.2,dif:.62}));
  part(()=>{tube([[65.8,131,3.1],[66.4,135.6,2.9]],BK,{amb:.2,dif:.6});tube([[66,136,2.8],[71,136.6,2.5],[75.4,134,1.5]],BK,{amb:.26,dif:.6})});part(()=>{ball(76,132.6,1.6,1.6,AU,{amb:.44,dif:.6})});
  part(()=>{tube([[45.8,131,3.2],[45,135.6,3]],PK,{amb:.24,dif:.6});tube([[45,136,2.9],[39.6,136.6,2.5],[35.4,134,1.5]],PK,{amb:.28,dif:.6})});part(()=>{ball(34.6,132.6,1.6,1.6,AU,{amb:.44,dif:.6})});
  // the pointed hem
  for(const [p,r,v] of [[[[50,102],[45,108],[41.6,118],[47.6,114.6]],BK,.5],[[[66,102],[70.6,108],[74,117.6],[68,114.4]],PK,.42],[[[50.4,101],[47,109],[48.6,119.6],[54.4,112],[56,102]],BK,.56],[[[65.6,101],[69,109],[67.4,119.4],[61.6,112],[60,102]],PK,.5],[[[53.6,102],[53,111],[57,120.4],[58.2,120.6],[58.2,102]],BK,.6],[[[58.2,102],[58.2,120.6],[62.4,111],[62.8,102]],PK,.56]])part(()=>fill(p,r,(x,y)=>v+(102-y)*.008,{sharp:1}));
  for(const [x,y] of [[41.6,119],[48.4,120.6],[57.8,121.6],[67.6,120.4],[74,118.6]])part(()=>ball(x+.4,y,1.3,1.3,AU,{amb:.5,dif:.6}));
  // the suit
  part(()=>{const c=S.chest(0,Y,.2,.56),B=S.inside(move(S.BODY,0,Y));S.each(B,(x,y)=>put(x,y,S.pick(half(x)?BK:PK,c(x,y)+(half(x)?0:.04),x,y)))});
  part(()=>fill([[50.2,101],[58,103],[66,100.8],[66.4,104],[58,106.4],[49.8,104.2]],AU,(x,y)=>.42+(y<103?.2:0)-(x-50)*.01,{sharp:1}));for(const y of [92,97])part(()=>ball(58.4,y,1.5,1.5,AU,{amb:.5,dif:.6}));
  // arms out to the white gloves
  part(()=>tube([[48.4,85.6,3.6],[41,90.6,3.3],[33,89.6,3],[24.6,86,2.6]],BK,{amb:.22,dif:.62}));part(()=>tube([[67.8,85.6,3.5],[72.6,90.6,3.2],[78,90.4,2.9],[82,89.4,2.6]],PK,{amb:.2,dif:.6}));
  part(()=>tube([[25.6,86.6,3],[23.8,85.6,3]],WH,{amb:.4,dif:.56}));part(()=>tube([[81,89.8,2.9],[83,89,2.9]],WH,{amb:.36,dif:.56}));S.restore([9,74,25,88],(x,y)=>gl(x,y));S.restore([80,79,96,92],(x,y)=>gl(x,y));
  // hair at the nape, the neck, a collar of points with bells
  part(()=>fill(move([[47,68],[43.4,62],[42.6,52],[45.6,45],[52,42],[60,42],[67,43],[71.4,46],[73,52],[72.6,60],[69.6,67]],0,Y),BK,.12));S.neck(SK,0,Y);
  for(const [p,r,v] of [[[[52,78.6],[44,79],[37.6,84.4],[46,85.6],[52.6,83.6]],PK,.56],[[[64.4,78.6],[71.6,79],[78,84.4],[70,85.6],[63.6,83.6]],BK,.56],[[[51,79.6],[46.6,86],[47.6,93.6],[53.4,88.6],[56,82]],BK,.66],[[[65.4,79.6],[69.6,86],[68.8,93.4],[63.4,88.6],[60.8,82]],PK,.6],[[[54,80],[54.4,87],[58.2,94],[62,87],[62.6,80],[58.2,83.4]],WH,.8]])part(()=>fill(p,r,(x,y)=>v+(80-y)*.012,{sharp:1}));
  for(const [x,y] of [[37,85.4],[47.4,94.6],[58.2,95],[69,94.4],[78.4,85.4]])part(()=>ball(x,y,1.4,1.4,AU,{amb:.5,dif:.6}));
  S.face({y:Y,skin:SK,eye:['#8a0f24','#f03a48','#ffc0b0'],look:'cat',brow:BK,brows:'sharp',mouth:'grin',jaw:.03,blush:'#f05a9a',blushK:.5,out:'#1c1424',lips:['#c0142e','#5a0a1c','#e82c40','#ff8a86'],shade:[[47,42],[46.6,51],[52,49.4],[58,48.8],[66,49.4],[70.4,51.6],[71,42]],shadeCol:'#4a3a5a',shadeK:.4,pal:{T:'#ffffff'},
    paint:(X,Q)=>{for(const [cx,k] of [[52.4,1],[65.6,-1]])for(let y=45;y<=66;y++)for(let x=46;x<=70;x++){const a=Math.abs(x+.5-cx)/3.2,b=Math.abs(y+.5-55.4)/9;if(a+b<1&&S.get(x+X,y+Q))put(x+X,y+Q,a+b>.86?BK[3]:BK[1])}}});
  // the pigtails: they start under the cap and hang to her elbows
  const tail=(p,r,n,out)=>S.lock(p,r,n,{base:.5,shine:.34,at:.22,w:.07,more:[[.56,.06,.24]],fall:.05},{out});
  tail([[44.6,61,1.2],[38.4,65,2.2],[33.8,74,2.6],[34.6,84,2.2],[30.4,91.6,1.4],[31.8,96,.3]],BK,2.4,'#07080f');tail([[45.6,63,1.2],[43.4,71,2],[43.6,81,2.2],[45,90,1.6],[42.6,97.4,.3]],BK,2,'#07080f');tail([[45,61,1.6],[40.4,67,3.1],[38.4,77,3.5],[39.8,87,3],[36.8,97,2],[38.6,104,.3]],BK,3.2,'#07080f');
  tail([[72.4,61,1.2],[78,65,2.1],[81.4,73,2.4],[80.4,82,2],[83.4,90,1.3],[81.8,95,.3]],PK,2.4,'#2a0620');tail([[71.4,63,1.2],[72.8,71,1.9],[72.4,81,2],[71.4,90,1.5],[73.4,97,.3]],PK,2,'#2a0620');tail([[71.8,61,1.6],[75.8,67,2.9],[77.4,77,3.2],[76,87,2.8],[78.8,96.6,1.9],[77,103,.3]],PK,3.2,'#2a0620');
  for(const [x,y] of [[44,63.4],[72.8,63.4]])part(()=>ball(x,y,2.1,2,AU,{amb:.44,dif:.6}));
  // short hair at the cheeks
  part(()=>fill([[50,52],[45,53],[43.4,60],[44.4,68],[47,72],[47.6,64],[48.6,58]],BK,(x,y)=>.42+(x%3===0?.14:0)-(y-52)*.006));part(()=>fill([[67,52],[72,53],[73.6,60],[72.6,67],[70.4,70],[70.2,63],[69.2,57]],PK,(x,y)=>.44+(x%3===0?.14:0)-(y-52)*.006));
  // the edge of the cap over her forehead, its horns
  S.restore([28,24,81,64],(x,y)=>hat.has(x,y)&&!(y>49&&x>39&&x<73));
  part(()=>{const B=S.inside([[42,58],[43,50.6],[46.6,46.6],[52,44.6],[59,44],[66,44.8],[71.4,47],[74.4,51],[75,57.6],[70,53.6],[64.6,51.6],[58.6,54.6],[52.6,51.8],[47,54]],{sharp:1});S.each(B,(x,y)=>put(x,y,S.pick(half(x,59)?BK:PK,.62-Math.abs(x-59)*.008-(y-44)*.012,x,y)))});
  for(const x of [47,53,59,65,71])part(()=>ball(x,49.4-Math.abs(x-59)*-.16,1.2,1.2,AU,{amb:.5,dif:.6}),{out:null})},
/* Selene: her card already showed a woman, so only her head, her collar and her waist are new: larger lashed violet eyes, the same dark bob, now with shine and even ends,
   a choker, a fitted bodice. The crown, the hands, the skirt and the four black holes are the first card's */
'villain/void-empress'(S){const {part,fill,tube,ball,folds,line,strands,plate,put,mix,move,leaf}=S,X=1,Y=6,SK=['#6d3a34','#985646','#bd755c','#d8906f','#eaa582','#f5b894','#ffd0ae'],
  GN=['#0b0a13','#161320','#231f2d','#322d3c','#443d4d','#5b5363','#7a7280'],VI=['#2a1a48','#46306f','#6a4e9e','#9478c8','#c8b0ee'],HA=['#150911','#2a141d','#42232b','#5b343a','#784a49','#9b695f','#cfa08c'],PK=['#4a0e3a','#8a1c68','#d040a0','#ff9ad8'];
  const crown=S.inside([[36,38],[40,43],[41,32],[44.6,40],[48,45],[49.6,28],[53,38],[56,45],[59,40],[60.6,21],[63.6,30],[65,43],[67,43],[70,29.6],[71,40],[73,43],[77.4,34],[75,50.6],[68,51],[66,53.6],[62,55.4],[58.6,54],[56,51.4],[50,50.6],[44,51.6],[37.6,50.8]],{sharp:1});
  plate([35,50,78,104],{keep:(x,y)=>crown.has(x,y)&&y<52||y>=84&&(x<=47||x>=70)||y>=98,bg:[46,28],near:40});
  // the collar of feathers
  for(const [x,y,l,w,a] of [[50,83,16,5,3.0],[50,82,17,5.4,3.3],[51,81,16,5.4,3.62],[52,80,13,5,3.96],[69,83,13,4.6,.12],[69,82,14,5,-.2],[68,81,13,5,-.54],[67,80,11,4.6,-.9]])leaf(x,y,l,w,a,GN.map((c,i)=>mix(c,VI[Math.min(4,i)],.34)),{v:.66,out:'#0a0814'});
  // shoulders, neck and the bodice
  part(()=>{tube([[53,81.6,2.6],[48.6,84.4,2.7],[45.4,87,2.2]],SK,{amb:.3,dif:.56});tube([[65,81.6,2.6],[69.4,84.4,2.6],[72,87,2.1]],SK,{amb:.26,dif:.52});fill(move([[51,76],[49.6,82],[66.4,82],[65,76]],X,Y-1),SK,(x,y)=>.66-(x-58)*.008,{sharp:1})});
  part(()=>fill(move([[49.4,79.4],[53.6,78.6],[58,81.4],[62.4,78.6],[66.4,79.4],[66.8,85],[64.6,89.6],[63.6,93],[65,98],[58,99.6],[50.8,98],[52.2,93],[51.2,89.6],[48.8,85]],X,Y),GN,S.chest(X,Y,.22,.56)));
  part(()=>line(move([[49.6,80],[53.6,79.2],[58,82],[62.4,79.2],[66.4,80]],X,Y),(x)=>VI[x%3?3:4]),{out:null});part(()=>line(move([[58,83],[58,97.4]],X,Y),(x,y)=>VI[y%2?2:3]),{out:null});for(const [a,b] of [[55.4,2],[61,1]])part(()=>line(move([[a,85],[a+(a<58?.8:-.8),92],[a,97.6]],X,Y),GN[b+3]),{out:null});
  part(()=>fill(move([[50.4,96.6],[58,99],[65.4,96.6],[65.8,99],[58,102],[50,99]],X,Y),VI,(x,y)=>.5+(y<104?.12:0)-(x-51)*.012,{sharp:1}));
  // a bare shoulder each side, then her own sleeves from the card
  S.restore([29,86,46,98],(x,y)=>x+y*.6<=98.4);S.restore([71,86,84,98],(x,y)=>x-y*.6>=18.6);
  part(()=>fill(move([[45,74],[41,66],[40.8,54],[44.6,44],[52,38],[60,36.6],[67.6,39],[73,46],[74.6,56],[74,67],[70.6,74]],X,Y-2),HA,(x,y)=>.12+((x*3+y)%7===0?.1:0)));
  S.neck(SK,X,Y);part(()=>{fill(move([[53.8,72.6],[58.8,74],[63.8,72.6],[63.8,75],[58.8,76.6],[53.8,75]],X,Y),GN,.36,{sharp:1});ball(59+X,75.4+Y,1.7,1.8,PK,{amb:.4,dif:.7})});
  S.face({x:X,y:Y,skin:SK,eye:['#3f1c78','#9a54e0','#dcb8ff'],look:'cat',brow:HA,brows:'sharp',mouth:'flat',jaw:.03,lips:['#7a2c4a','#4a162e','#a04464','#dc8a9c'],blush:'#c8603f',shade:[[47,42],[46.6,56],[49.4,51],[53,48],[59,47],[66,48.4],[70.4,53],[71,42]],shadeCol:'#4a2432',shadeK:.42});
  // the bob: parted near the middle, full, even at the jaw
  {const M=p=>move(p,X,Y),o1=M([[61.6,38],[53,36.4],[45,41.6],[40.4,50],[39,60],[39.6,68],[40.8,73.6]]),i1=M([[61.6,43],[56,46.6],[51,50.6],[48,56],[47,62],[47.8,68.6],[50,74.6]]);part(()=>fill([...o1,...M([[45,75.4]]),...i1.slice().reverse()],HA,strands(o1,i1,5,{base:.38,shine:.34,at:.36,w:.06,more:[[.78,.05,.18]],fall:.06}),{q:.1}),{out:'#0c0610'});
    const o2=M([[60.6,38],[68,39.6],[73.4,46.6],[75.8,56],[75.8,65],[74.6,73]]),i2=M([[60.8,43],[65.6,46.6],[69,51.4],[70.4,57.6],[70,64],[69,73.4]]);part(()=>fill([...o2,...M([[71.8,74.6]]),...i2.slice().reverse()],HA,strands(o2,i2,3.6,{base:.32,shine:.28,at:.34,w:.06,more:[[.76,.05,.14]],fall:.06}),{q:.1}),{out:'#0c0610'})}
  S.restore([35,21,78,56],(x,y)=>crown.has(x,y)&&(y<46||S.at(x,y)[2]>=S.at(x,y)[0]-6||x>58&&x<67))},
/* Beatrix: a softer, smaller face under a smooth dark shell, large green eyes, a golden ruff, a very slim waist, slim legs. Her crown, feelers, wings, claws and bees are
   the first card's */
'villain/swarm-queen'(S){const {part,fill,tube,ball,folds,line,strands,plate,put,mix,move}=S,Y=4,
  CH=['#180b12','#2c161a','#442424','#5f352d','#7d4c3a','#a06a4a','#cc9868'],SK=['#4a2016','#76391d','#a35a28','#c67c38','#de9c50','#efb972','#fbdba4'],FU=['#5a2a12','#8c4c1a','#bc782a','#e09f3e','#f6c768','#ffe9a6'],GR=['#0f1a14','#1a2c1c','#2a4626','#3f6630','#5c8a3c'],YE=['#4a3c12','#7e6a1a','#b89c22','#e6cc34','#fff07a'],AU=['#6a4416','#a8741e','#e0aa34','#ffe06a','#fff6c0'];
  const wing=(x,y)=>(x<=40&&y<=71&&y>=43)||(x>=72&&y<=71&&y>=43)||x<=45&&y>=80&&y<=97&&y<=99-Math.max(0,(x-33)*1.15)||x>=70&&y>=80&&y<=97&&y<=98-Math.max(0,(80-x)*1.1),top=S.inside([[39,49],[39,40],[43,34],[49,34.6],[53,38],[53,35],[58,38],[60.4,33.6],[63,38],[67.6,36],[68,39],[73,34],[79,37],[82,49],[78.6,49],[76,40],[72,40],[70.4,48],[67,50],[53.6,50],[50.6,48],[48.6,40],[45,40],[42,49]],{sharp:1}),
    hL=S.inside([[25.6,99],[33,96],[36,101],[34.6,108.6],[25.6,109]],{sharp:1}),hR=S.inside([[79.4,100],[82,96.6],[89.4,99],[89.6,108],[80,108]],{sharp:1}),hU=S.inside([[80,78],[79,72.6],[84,69.6],[91,69.6],[91,73.4],[84.6,75],[82,79.6]],{sharp:1}),fL=S.inside([[37.6,133],[41,131],[47.6,131],[47.6,140.6],[37.6,140.6]],{sharp:1}),fR=S.inside([[65,131],[72,130.6],[76.6,134],[76.6,139.6],[66,139.6]],{sharp:1});
  plate([17,24,97,142],{keep:(x,y)=>top.has(x,y)||wing(x,y)||x<=24||x>=90||hU.has(x,y)||x<=38&&y<=45||x>=82&&y<=43||x<=31&&y>=109&&y<=128||x>=81&&y>=109&&y<=126||x>=83&&y>=74&&y<=86,fit:(x,y,[r,g,b])=>g>r+24&&g>b+12&&r+g+b>150&&r+g+b<330,ground:[56,138.2,31,4,'#2a5a40']});
  // the roots of her wings
  const wg=['#5c3d40','#7f5c58','#a07c70','#bc9a88','#d4b8a4'];part(()=>{fill([[37,60],[50,72],[48,80],[36,72]],wg,(x,y)=>.6-(y%3===0?.2:0))},{skip:(x,y)=>x<39});part(()=>fill([[76,60],[66,72],[68,80],[76,72]],wg,(x,y)=>.5-(y%3===0?.2:0)),{skip:(x,y)=>x>74});part(()=>fill([[43,82.6],[52,84],[52,89],[42,88]],wg,.5),{skip:(x,y)=>x<44});part(()=>fill([[71,82.6],[64,84],[64,89],[72,88]],wg,.42),{skip:(x,y)=>x>70});
  // the striped body behind her, down to the sting
  part(()=>tube([[56.4,101,4.4],[52.6,107,8.4],[47.4,114.6,9.4],[42.6,122,6.4],[39.4,127.6,2.6],[37.8,131.4,.4]],GR,{amb:.2,dif:.66,n:24,ramps:(u,nx)=>{const f=(u*7.4+Math.abs(nx)*.36)%1;return f<.42?YE:GR}}));
  // arms: two up, two down
  const arm=(p,k)=>part(()=>tube(p,CH,{amb:.16+k,dif:.62,add:u=>u>.46&&u<.54?-.16:0}));
  arm([[67.4,81,2.6],[73,85.6,2.4],[77.6,84,2.2],[80.6,78.4,2],[83,74.4,1.8]],0);S.restore([78,68,91,80],(x,y)=>hU.has(x,y));arm([[66.4,88,2.5],[74,91.6,2.2],[79.6,96.4,2.1],[83.4,100,2]],0);S.restore([79,96,90,109],(x,y)=>hR.has(x,y));
  arm([[49,81,2.7],[43.4,85.8,2.4],[38.4,84,2.2],[34.8,78,2],[32,72.4,1.5]],.05);arm([[50,88,2.6],[42,91.6,2.3],[36,96.4,2.1],[31.6,100,2]],.05);S.restore([25,96,36,109],(x,y)=>hL.has(x,y));
  // the body: chest, a waist like a wasp's, hips, golden plates down the front
  part(()=>fill([[50.6,78.6],[49,83],[49.2,87.6],[52,91.6],[55,95.4],[55.6,97.6],[53.4,100.6],[50,104.6],[51.4,108],[58.2,110],[65,108],[66.2,104.6],[63,100.6],[60.8,97.6],[61.4,95.4],[64.4,91.6],[67,87.6],[67.2,83],[65.8,78.6]],CH,(x,y)=>S.chest(0,Y,.2,.56)(x,Math.min(y,97))));
  // slim legs with golden thighs
  const leg=(p,k)=>part(()=>tube(p,CH,{amb:.14+k,dif:.62,ramps:(u,nx)=>u<.46&&Math.abs(nx)<.62?SK:CH,add:u=>u>.5&&u<.55||u>.76&&u<.8?-.2:0}));
  leg([[62.8,105,4.9],[66.4,114,4],[66.6,121,2.5],[68.6,128,2.3],[69.6,134,2]],0);leg([[53,105,5.1],[49.4,115,4.1],[46.4,123,2.6],[44.4,129,2.4],[43,134,2.1]],.05);S.restore([37,131,48,141],(x,y)=>fL.has(x,y)&&S.at(x,y)[1]<S.at(x,y)[0]+14);S.restore([65,130,77,140],(x,y)=>fR.has(x,y)&&S.at(x,y)[1]<S.at(x,y)[0]+14);
  part(()=>{for(const [y,w] of [[90,4.2],[93.4,3],[96.8,2.1],[100.4,2.6],[104,3.4]])fill([[58.2-w,y-1.5],[58.2+w,y-1.5],[58.2+w*.86,y+1],[58.2,y+1.8],[58.2-w*.86,y+1]],YE,(x)=>.84-Math.abs(x-57)*.07-(x>58?.1:0),{sharp:1})},{out:'#2a1a10'});
  // neck, golden ruff
  S.neck(SK,0,Y);
  for(const [n,y0,r,w,k] of [[9,87.4,2.9,12.4,-.08],[10,84,3.1,13.8,.02],[9,80.6,3,12.4,.1]])for(const i of [...Array(n).keys()].sort((a,b)=>Math.abs(b-(n-1)/2)-Math.abs(a-(n-1)/2))){const u=i/(n-1)*2-1,x=58.6+u*w,y=y0-u*u*4.4;part(()=>{ball(x,y,r,r*1.06,FU,{amb:.2+k-u*.04,dif:.66,add:(p,q)=>q>.35&&Math.abs(p*3-Math.round(p*3))<.22?-.2:0})},{out:'#3a1a10'})}
  // the shell behind, the face
  part(()=>ball(58.2,57,15.4,14.6,CH,{amb:.16,dif:.6}));
  S.face({y:Y,skin:SK,eye:['#0f5a2c','#35c85a','#b8ffb0'],look:'bug',brow:CH,brows:'sharp',mouth:'small',jaw:.05,blush:'#d8602c',lips:['#6a2018','#3c0f10','#96382a','#d87a56'],shade:[[47,42],[46.6,53],[52,50.6],[56,49.4],[58.6,53.4],[62,49.4],[66,50],[70.4,53],[71,42]],shadeCol:'#4a1c14',shadeK:.5,pal:{K:'#120a0c',H:'#eaffd8'},
    paint:(A,Q)=>{for(const [x,y] of [[58,47],[59,47],[58,49],[59,49],[58,51],[59,51],[49,62],[51,64],[67,62],[66,64]])put(x+A,y+Q,SK[2])}});
  // the smooth shell over her brow, with a point in the middle
  part(()=>fill([[43.6,64],[42.4,56],[44.8,49],[50,44.6],[58,43],[66,44.6],[71.4,49],[73.8,56],[73,64],[70.4,62],[70.2,56.6],[66.6,52.6],[62.4,51.6],[58.8,56],[55.4,51.6],[51,52.6],[47.8,57],[47.6,63]],CH,(x,y)=>{const p=(x+.5-54)/9,q=(y+.5-47)/3.4;return .5-(x-44)*.008-(y-44)*.008+.42*Math.exp(-p*p-q*q)}));
  for(const [x,y] of [[47,51],[50,48.6],[67,48.6],[70,51]])part(()=>ball(x+.5,y,1.1,1.1,AU,{amb:.5,dif:.6}),{out:null});
  S.restore([38,33,83,50],(x,y)=>top.has(x,y)&&(y<43||x<52||x>69||S.at(x,y)[0]>S.at(x,y)[2]+40||S.at(x,y)[1]>S.at(x,y)[0]+14&&x>57&&x<65))},
/* Marina: a softer face with green eyes and two small fangs, fins for ears, long hair like seaweed with pink in it, a shell top, a waist above the scaled tail. The trident,
   the hands, the tail, the fins on it and the dark waves are the first card's */
'villain/deep-siren'(S){const {part,fill,tube,ball,folds,line,strands,plate,put,mix,move}=S,X=1,Y=2,
  SK=['#14404a','#21605f','#33857a','#4aab94','#68caac','#90e2c6','#c8f8e2'],HA=['#04141e','#0a2632','#133f46','#205d58','#357f6a','#58a884','#a0e0b4'],PK=['#4a1640','#7a2a62','#ac4688','#dc74ac','#f8b0d0'],SH=['#3c1844','#643068','#94488e','#c26cb0','#ecaad0'],DK=['#0a1424','#142238','#1f3450','#2e4a68'];
  const tail=(x,y)=>y>=101&&(x<=71)||x<=32&&!(x>=31&&y>=39&&y<=42)&&!(y>=78&&y<=96&&x>=27),tri=(x,y)=>x>=79&&!(y>=78&&y<=97&&x<=80),hR=S.inside([[80,85.6],[83,81.6],[90,82],[92,86],[91.6,94],[80,94.6]],{sharp:1}),hL=S.inside([[28,99],[31,96.6],[37.4,98],[39.4,104],[36,110.6],[29,110.6]],{sharp:1});
  plate([28,24,82,112],{keep:(x,y)=>tail(x,y)||tri(x,y)||hL.has(x,y)||hR.has(x,y)||y>=101,fit:(x,y,[r,g,b])=>b>r+18&&g>r+6&&r+g+b>150&&r+g+b<400&&!(x>28&&x<82&&y>38)&&!(x>78&&x<104&&y>38&&y<130)});
  const fin=(root,tips,k)=>part(()=>{for(let i=0;i<tips.length-1;i++){const a=tips[i],b=tips[i+1];fill([root,a,[(a[0]+b[0])/2*.84+root[0]*.16,(a[1]+b[1])/2*.84+root[1]*.16],b],PK,(x,y)=>{const d=Math.hypot(x-root[0],y-root[1]),D=Math.hypot(a[0]-root[0],a[1]-root[1]);return .34+k+d/D*.36+((x+y*2)%5===0?-.12:0)},{sharp:1})}for(const t of tips)line([root,t],DK[1],{sharp:1})},{out:'#0a1020'});
  // hair behind her, spread in the water
  for(const p of [[[50,46,5],[40,56,6],[36,68,5.4],[38,80,4.4],[33.6,90,2.8],[35.4,97,.4]],[[68,46,4.6],[75,56,5],[77.6,68,4.4],[75,79,3.4],[77.4,87,1.8],[75.6,92,.3]],[[54,50,5],[46,64,6],[45,78,5.6],[47.6,90,4],[44.4,100,1.8],[46,106,.3]]])S.lock(p,HA,4,{base:.3,shine:.2,at:.4,w:.08,more:[[.7,.07,.16]],fall:.06},{out:'#03101a'});
  // the fins of her hips, then the waist that runs into the tail
  part(()=>fill(move([[50.4,74],[48.6,79],[49,84],[51.8,88.6],[52.8,92],[50.6,98],[48.4,104],[48.4,112],[68.4,112],[68.4,104],[66,98],[63.4,92],[64.2,88.6],[66.8,84],[67.2,79],[65.4,74]],X,Y),SK,(x,y)=>{const v=S.chest(X,Y,.18,.54)(x,y);return y>98&&(x+(y%4<2?0:2))%4===0&&y%2?v-.16:v}),{skip:(x,y)=>y>110});
  S.restore([44,101,73,116],(x,y)=>y>=104+((x*5)%3)||x<49||x>71);
  part(()=>line(move([[50.4,97],[55,99.6],[59,100.4],[63,99.6],[67,97]],X,Y),x=>PK[x%3?3:4]),{out:null});for(const [x,y] of [[55,103],[60,104],[65,103]])part(()=>ball(x,y,1.2,1.2,PK,{amb:.5,dif:.6}));
  // arms: slimmer, a fin on each; the hands are the card's
  fin([72,88.6],[[69,95],[74,96.6],[80,94.6]],-.04);part(()=>tube([[68,80,3.1],[72.6,87,2.7],[78,89,2.4],[82,88.6,2.2]],SK,{amb:.2,dif:.6}));S.restore([80,81,92,95],(x,y)=>hR.has(x,y));
  fin([38,90],[[34,78.6],[29.6,83],[28,89],[30.6,95]],.04);part(()=>tube([[50.4,80,3.3],[43.6,87,2.8],[38,95,2.4],[35,101,2.1]],SK,{amb:.24,dif:.64}));S.restore([28,96,40,111],(x,y)=>hL.has(x,y));
  // a top of two shells
  for(const [x,y,r,k] of [[54.8,85.4,4.7,.04],[63.8,85.4,4.4,-.04]])part(()=>ball(x,y,r,r*.94,SH,{amb:.3+k,dif:.64,add:(p,q)=>{const a=Math.atan2(p,q+1.2)*5;return Math.abs(a-Math.round(a))<.2?-.2:0}}));part(()=>{ball(59.4,85,1.3,1.3,PK,{amb:.6,dif:.5})});
  part(()=>{line([[50.6,83],[52,79],[54,76.6]],SH[3]);line([[68,83],[66.6,79],[64.8,76.6]],SH[2])},{out:null});
  S.neck(SK,X,Y);
  // ears like fins
  fin([72,61],[[76.4,49],[80.4,54],[81,60.6],[77,66.6]],-.06);fin([48,62],[[40.6,45.6],[33.6,50],[31,58],[33.4,65.4],[39.6,70]],.06);
  S.face({x:X,y:Y,skin:SK,eye:['#0f5a34','#38dc82','#ccffd8'],look:'cat',brow:HA,brows:'sharp',mouth:'fang',jaw:.03,blush:'#d85a9a',blushK:.4,out:'#07202a',lips:['#8a2c62','#4a1238','#c0508a','#f09abc'],shade:[[47,42],[46.6,56],[49,51],[53,46.4],[58.6,43.4],[64,46],[68.4,50],[70.4,56],[71,42]],shadeCol:'#0a3040',shadeK:.4,pal:{W:'#eafff4',w:'#9ad0c0',k:'#1a5a58'},
    paint:(A,Q)=>{for(const [x,y] of [[50,60],[52,62],[49,63],[51,64],[66,61],[68,60],[67,63]])put(x+A,y+Q,SK[6])}});
  // long hair, parted in the middle, with pink in it; three small fins stand on top
  fin([60,41],[[48.4,33],[54,27],[60.6,24],[66.6,28],[71.4,34]],.02);
  {const M=p=>move(p,X,Y-1),o1=M([[59.4,34],[51.4,33],[44.6,38.4],[41.6,47],[41.8,57],[39.6,67],[41.6,77],[38.6,87],[41.6,97]]),i1=M([[59.4,41],[54,45],[49.8,50],[47.8,56.6],[47.4,65],[49.8,74],[48.6,84],[49.4,92],[43,97.6]]);part(()=>fill([...o1,...i1.slice().reverse()],HA,strands(o1,i1,4.4,{base:.5,shine:.34,at:.17,w:.05,more:[[.44,.06,.28],[.74,.06,.24]],fall:.02}),{q:.1}),{out:'#03101a'});
    const o2=M([[58.6,34],[66.4,34.6],[72,40.4],[74.4,49],[74,59],[76.4,69],[74,79],[76,88],[73,95]]),i2=M([[59,41],[64.6,45],[68.6,50],[70.2,57],[69.6,66],[70.6,75],[68.8,84],[71.4,95.4]]);part(()=>fill([...o2,...i2.slice().reverse()],HA,strands(o2,i2,3.2,{base:.44,shine:.3,at:.16,w:.05,more:[[.42,.06,.24],[.72,.06,.2]],fall:.02}),{q:.1}),{out:'#03101a'})}
  for(const [p,n] of [[[[52.6,38,.5],[47,44,1.4],[45,54,1.7],[43.4,65,1.5],[46,76,1.6],[42.6,87,1.1],[43.6,95,.3]],2],[[[50.4,45,.4],[48.2,54,.9],[47.6,64,1.1],[49.4,75,.9],[47.6,84,.3]],1.4],[[[66.6,39,.4],[71.6,46,1.2],[73.2,57,1.4],[73.4,68,1.3],[72.6,78,1],[74,87,.3]],1.8]])S.lock(p,PK,n,{base:.4,shine:.3,at:.24,w:.07,more:[[.6,.08,.26]],fall:.1},{out:'#1a1030'})}
};
