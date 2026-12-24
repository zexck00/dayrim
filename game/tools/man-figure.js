/* The men's side of the card studio (MALE_REDRAW_PLAN.md, Z-264). lady-figure.js has the studio itself: cells, parts, light. Here are a man's face, body,
   clothes and gear, then one painter a card (MAN). The first cards are only read. Used by man-cards.html; nothing here runs in the game. */
/* seven tones of one colour, from dark to light */
const tones=(c,d='#120c1c',l='#fff1d6')=>[.82,.64,.43,.2,0,-.22,-.46].map(k=>k>=0?mix(c,d,k):mix(c,l,-k));
const MSK={fair:TONES.skin,tan:['#4e2a26','#76432f','#9c5f42','#bd7d57','#d59a6f','#e6b489','#f4cfa6'],brown:['#3a1f1c','#5a3226','#7d4a34','#9c6344','#b87d58','#cf9a73','#e2b994'],pale:['#4a4a62','#6f7088','#9697ad','#b5b7cb','#ced0e0','#e2e4f0','#f6f7ff'],grim:['#4b3a3c','#725a56','#977b70','#b89a8a','#d0b5a2','#e2ccb8','#f2e2d0']};
const GOLD=['#3e2610','#6b4418','#9a6a22','#c98f30','#eab548','#f7d774','#fff2b8'],IRON=['#12131c','#20222d','#32353f','#484c57','#626774','#858b98','#b4bac4'],STEEL=['#1c2230','#343c4c','#525c6d','#76818f','#9da7b2','#c5ccd3','#f0f4f6'],LEATHER=TONES.leather;
/* eyes in cells, left and right: K lash, W white, D dark, P pupil, H light, I iris, k the lower lid */
const MEYES={stern:[['.KKKKKK.','KKDDDDWK','.WHPPDW.','.wDPIiw.','...kkk..'],['KKKKKK.','KDDDDWK','.HPPDW.','.DPIiw.','..kkk..']],wide:[['..KKKKK.','.KDDDDWK','KWHHPDWK','.WHPPDW.','.wDPIiw.','...kkk..'],['.KKKKK.','KDDDDWK','.HHPDWK','.HPPDW.','.DPIiw.','..kkk..'],-1],
  narrow:[['KKKKKKKK','.KDDPDWK','..WDPIw.','...kkk..'],['KKKKKKK','KDPDDWK','.WPDIw.','..kkk..'],1],glow:[['..IIIII.','.IiHHHiI','IiHHHHiI','.IIiiiI.'],['.IIIII.','IiHHHiI','IiHHHiI','.IIiiI.'],1]};
const MBROWS={stern:[[47,50,49.4],[52,47.4,1],[57,49.6]],sharp:[[47,46],[52,47],[58,50.6]],up:[[47,48],[52,45],[57,47]]};
function man(S){/* one colour may stand for a ramp */{const f=S.fill;S.fill=(p,r,...a)=>f(p,typeof r==='string'?[r]:r,...a)}
  const {part,fill,tube,ball,folds,line,put,get,mix,lit,each,inside,stamp,wash,plate,main,H}=S,cl=(v,a,b)=>Math.max(a,Math.min(b,v)),R=c=>typeof c==='string'?tones(c):c;
  /* the card without its first figure; the suits in the corners and the skulls stay */
  const corner=(x,y)=>x<=22&&y<=43||x>=87&&y<=43||y>=135&&(x<=9||x>=101)||y>143,clear=(o={})=>plate(o.box||[5,23,105,142],{bg:o.bg,near:o.near,rows:o.rows,side:o.side,fit:o.fit,keep:(x,y)=>(o.free?!o.free(x,y):1)&&corner(x,y)||!!(o.keep&&o.keep(x,y)),ground:o.ground===undefined?[57,138.6,33,4.2,o.shade||'#1a1822']:o.ground});
  /* light round what fn paints: cols from the edge outwards */
  const glow=(fn,cols,k,only)=>{const was=main.slice();fn();S.halo(was,cols,k,only)};
  /* a boot or a shoe: shaft from bt down, the toe to the side dir, a dark sole. o.lace: lines across; o.trim: bands of another colour; o.toe: a metal cap */
  const boot=(x,dir,b,bt,a=.16,f=1,o={})=>{const w=4.4*f,X=n=>x+n*dir;part(()=>fill([[X(-w),bt],[X(w*.9),bt],[X(w*.84),130],[X(w+2.6),133],[X(w+4.2),136],[X(w+4),139.6],[X(-w-.2),139.6],[X(-w+.1),132]],b,(px,py)=>{const q=cl((px+.5-x)/w,-1,1),t=(px-x)*dir;if(py>=138)return .02;let v=lit(q*.9,0,a+.1,.56);if(py>131)v=Math.max(v,a+.46-(py-132)*.045+(t>w?.08:0));if(o.lace&&py<133&&py>bt+2&&(py-bt)%4<1&&Math.abs(q)<.62)v+=.22;if(py===132||py===bt+2)v-=.12;return v},{sharp:1}));
    if(o.trim){const r=R(o.trim);for(const y of [bt+.4,131.6])part(()=>line([[X(-w+.4),y],[x,y+1],[X(w*.84),y]],(px)=>r[px<x?5:4]),{out:null});part(()=>line([[X(w+1),137],[X(w+4),136.6]],r[4]),{out:null})}
    if(o.toe)part(()=>line([[X(w+.4),134.4],[X(w+3.4),136]],R(o.toe)[5]),{out:null});if(o.cuff)part(()=>fill([[x-5.6*f,bt-2.4],[x+5.4*f,bt-2.4],[x+5.2*f,bt+2],[x-5.4*f,bt+2]],R(o.cuff),(X1,Y)=>a+.42-(Y-bt)*.05,{sharp:1}))};
  /* two legs apart, the near one to the left, and boots up to bt. pat(u,nx,ny,x,y): more or less light; ramps: stripes; the rest is the boot's */
  const legs=(o={})=>{const c=R(o.c),b=R(o.b),f=o.f||1,bt=o.bt||121,s=o.s||1.12,w=o.w===undefined?1:o.w,xf=67.6+4.4*w,xn=48-3.8*w,far=[[62.8,101,6.2*f],[66.4+3.2*w,113,5.6*f],[68+3.6*w,120,4.7*f],[xf-.4,131,4*f]],near=[[53.4,101,6.4*f],[50-3.4*w,113,5.8*f],[48.6-3.8*w,120,4.9*f],[xn+.4,131,4.2*f]];
    const one=(p,a,d,x,dir)=>{part(()=>tube(p,c,{amb:a-.05,dif:d+.1,add:(u,nx,ny,X,Y)=>(o.pat?o.pat(u,nx,ny,X,Y):Math.sin((u*8+nx*.6)*3.1)>.84?.09:0),ramps:o.ramps}));if(o.knee)o.knee(p[1][0]+(dir>0?.6:-.6),p[1][1],a);boot(x,dir,b,bt,a,f,o)};
    one(far,.1,.5,xf,1);one(near,.16,.56,xn,-1)};
  /* a broad chest that narrows to the waist, and the light on it: two flat plates of muscle, a line between them, the ribs in shade */
  const TOR=[[46.6,72],[42,76],[42,85],[45.2,93],[47,101.6],[69.8,101.6],[71.8,93],[75,85],[75,76],[70.6,72],[63,71],[53.6,71]];
  const muscle=(a=.18,d=.5,k=1)=>(x,y)=>{const q=cl((x+.5-58.4)/16.5,-1,1),b=(cx,cy,rx,ry)=>{const nx=(x+.5-cx)/rx,ny=(y+.5-cy)/ry,e=nx*nx+ny*ny;return e<1?(lit(nx,ny,0,1)-.5)*.42*(1-e*e):0};let v=lit(q*.9,-.06,a,d)+k*(b(51.4,81.4,7.4,6.2)+b(65.4,81.4,7.2,6.2));if(k)v-=(Math.abs(x+.5-58.4)<1&&y>78&&y<100?.12:0)+(Math.abs(y-87.6)<.8&&Math.abs(x-58)<13?.13*k:0)+(y>89&&(y-89)%4<1&&Math.abs(x-58)<7?.08*k:0);return v};
  const chest=(c,o={})=>part(()=>fill(o.pts||TOR,R(c),o.v||muscle(o.a,o.d,o.k===undefined?1:o.k)),{out:o.out});
  const arm=(p,c,o={})=>{const a=p[0],b=p[p.length-1],q=p.length===3?[a,[(a[0]*.45+p[1][0]*.55),(a[1]*.45+p[1][1]*.55),(a[2]+p[1][2])/2*1.02],[p[1][0],p[1][1],p[1][2]*.92],[(b[0]*.45+p[1][0]*.55),(b[1]*.45+p[1][1]*.55),(b[2]+p[1][2])/2*1.02],[b[0],b[1],b[2]*.86]]:p,f=o.add;
    part(()=>tube(q,R(c),{amb:.12,dif:.66,...o,add:(u,nx,ny,x,y)=>{const k=Math.sin((u*9+nx*.55-ny*.3)*3.1);return(o.hard?0:k>.82?.1:k<-.8?-.12:0)-(p.length===3&&Math.abs(u-.5)<.035&&!o.hard?.12:0)+(f?f(u,nx,ny,x,y):0)}}),{out:o.line})};
  /* a closed hand at x, y: knuckles to the side d (1 right, -1 left, 0 the front) */
  const FIST=['...3455..','.34566554','346666543','456665321','456655543','455654321','345655543','234554321','.23344432','..122221.'],fist=(x,y,c=MSK.fair,d=1,s=1)=>part(()=>{const r=R(c),w=Math.round(9*s),h=Math.round(10*s),n=r.length;for(let j=0;j<h;j++)for(let i=0;i<w;i++){const q=FIST[Math.min(9,Math.floor(j/s))][Math.min(8,Math.floor(i/s))];if(q!=='.')put(d>=0?x-w/2+i+.5:x+w/2-i-.5,y-h/2+j+.5,r[Math.min(n-1,Math.round(+q/6*(n-1)))])}},{out:'#1a0f16'});
  /* an open hand with its palm up, fingers to the side d */
  const palm=(x,y,c=MSK.fair,d=1)=>{const r=R(c);for(let i=0;i<4;i++)part(()=>tube([[x+d*1.6,y-i*.7,1.7],[x+d*(5.4+i*.5),y-2.6-i*1.5,1.4],[x+d*(6.4+i*.2),y-5.4-i*1.6,1.1]],r,{amb:.3,dif:.6}),{out:'#1a0f16'});part(()=>{ball(x,y,3.8,3.3,r,{amb:.28,dif:.62})},{out:'#1a0f16'});part(()=>tube([[x-d*1,y-1.4,1.6],[x+d*.6,y-5,1.2]],r,{amb:.34,dif:.6}),{out:'#1a0f16'})};
  const neck=(c=MSK.fair)=>part(()=>fill([[52.4,66],[65.4,66],[65.6,72],[67.4,78.6],[50.6,78.6],[52.4,72]],R(c),(x,y)=>.46-(y<74?.22:.04)-(x<56?.12:0),{sharp:1}),{out:'#1a0f16'});
  /* A man's face, turned a little to the right: a broad jaw with a corner under the ear and a square chin. o: skin, eye [dark, iris, light], look, brows, brow,
     mouth ('flat', 'grin', 'smirk'), stub how dark the stubble is, shade the hair's shade, ear (0: none), old, paint(x,y) after the skin */
  const F0=[[46.8,42],[46.2,50],[46.2,57],[46.6,63],[48,67.6],[51.2,71.2],[56,73.2],[63.4,73.2],[67.4,71],[69.6,65.6],[70.2,57.6],[70.4,49],[69.2,42]];
  const face=(o={})=>{const SK=o.skin||MSK.fair,HA=R(o.brow||'#3a2620');
    if(o.ear!==0)part(()=>{ball(45.2,59,2.9,4.2,SK,{amb:.24,dif:.6});put(45,57,SK[1]);put(45,58,SK[1]);put(46,59,SK[2]);put(45,60,SK[2])},{out:'#2a1418'});
    part(()=>{const I=inside(F0);each(I,(x,y)=>{let l=0,r=0;while(l<9&&I.has(x-l-1,y))l++;while(r<9&&I.has(x+r+1,y))r++;const e=(a,b,c,d)=>{const p=(x+.5-a)/c,q=(y+.5-b)/d;return Math.exp(-p*p-q*q)};
      // the plane of the cheek turns away along a line from the cheekbone to the chin: that is what makes a jaw
      const jaw=cl((y-60)/8,0,1)*cl((50.6+(y-60)*.42-x)/2.4,0,1);let v=.7-.3*Math.exp(-l/1.6)-.17*Math.exp(-r/1.2)-.17*jaw+.09*e(61,54,3,4)+.1*e(52.6,62,3,1.6)+.07*e(66.4,62,2,1.4)+.1*e(60,71.4,3,1.2)-.1*e(60,69.6,3.4,.8)-.1*e(53,58,4,1.2)-.08*e(65.6,58,3,1.2);
      let c=S.pick(SK,v,x,y,.22);if(o.stub){const lip=e(60.5,67.4,4.4,1.2),b=Math.max(cl((y-62)/3,0,1)*(l<6?1:cl((y-68)/2,0,1)),y>64&&y<67&&Math.abs(x-60)<5?.8:0)*(1-lip*.7);if(b>.05)c=mix(c,'#2c2228',o.stub*b*((x*7+y*3)%4?1:.45))}put(x,y,c)})},{out:'#241318'});
    if(o.shade)wash(o.shade,o.shadeCol||'#5a2c30',o.shadeK||.34);if(o.paint)o.paint(SK);
    if(o.look!==0){const E=o.eye||['#2c3a52','#5c7ea4','#a9c6de'],P={K:'#120a12',k:mix(SK[1],SK[2],.5),W:'#f4f1ec',w:'#c0b0b2',D:E[0],I:E[1],i:E[2],P:'#0b0a10',H:'#ffffff',...o.pal},L=MEYES[o.look||'stern'],d=L[2]||0;stamp(49,55+d,L[0],P);stamp(62,55+d,L[1],P)}
    if(o.brows!==0){const b=MBROWS[o.brows||'stern'],m=x=>x+3+(o.browUp||0);for(const dy of [0,1]){line([[48,m(b[0][1]-1.2)+dy],[52.4,m(b[1][1])+dy],[57.4,m(b[2][1])+dy]],HA[dy?1:3]);line([[62,m(b[2][1])+dy],[66,m(b[1][1])+dy],[69.6,m(b[0][1]-.6)+dy]],HA[dy?1:3])}}
    // the nose: a straight bridge, its shade to the right, two dark cells under it
    for(const [x,y,c] of [[61,57,3],[61,58,3],[61,59,5],[61,60,5],[61,61,6],[61,62,6],[62,59,3],[62,60,3],[62,61,2],[63,62,2],[63,63,2],[60,63,5],[61,63,5],[62,63,4],[59,63,3],[60,64,2],[61,64,1],[62,64,1],[63,64,1]])put(x,y,SK[c]);
    const mo=o.mouth||'flat',Q={a:mix(SK[0],'#200a10',.4),b:SK[1],c:SK[2],l:mix(SK[3],'#c06a60',.4),T:'#f3f1ea',t:'#c9c6c4',s:SK[2]};
    if(mo==='flat')stamp(55,67,['baaaaaab.','.cllllc..','..ssss...'],Q);else if(mo==='smirk')stamp(55,66,['.......ab','baaaaaaa.','.cllllc..','..ssss...'],Q);else if(mo==='grin')stamp(53,65,['a..........a','aaaaaaaaaaaa','.aTTTTTTTTa.','.atTtTtTtTa.','..aaaaaaaa..','...sllls....'],Q);else if(mo==='fang')stamp(54,66,['a........a','baaaaaaaab','.cTllllTc.','..ssssss..'],Q)};
  /* hair over the top of the head: its outline, and where the locks run [x0,y0,x1,y1,width,strength] */
  const hair=(pts,c,runs,o={})=>part(()=>fill(pts,R(c),folds((x,y)=>{const a=(x-58)*(o.fan===undefined?.05:o.fan),k=Math.floor(x*.86+y*(.3-a*.4)+400),h=(k*7919%13)/13;return(o.v||.42)+lit(cl((x-58)/16,-1,1)*.8,cl((y-(o.cy||44))/16,-1,1)*.8,0,1)*.24-.12+(h<.3?-.16:h>.72?.1:0)},runs.map(q=>[...q.slice(0,5),q[5]*.7])),{q:.2,sharp:o.sharp}),{out:o.line||'#130d14'});
  /* short sides over the ears */
  const sides=(c,y=62)=>{const r=R(c);part(()=>fill([[44.4,42],[43.2,49],[43.8,55.4],[47.2,56],[48.6,y-2],[49.6,54],[49.6,44]],r,(x,y2)=>.34+((x+y2)%3?0:.12)),{out:null})};
  /* a hood pulled up: the cloth, the dark inside, its edge. at: how the point falls back */
  const hood=(c,o={})=>{const r=R(c);part(()=>fill(o.pts||[[61,27],[51,26],[42,27.4],[34,33.4],[38.4,36.6],[36.4,44],[36.2,55],[38.6,66],[43.6,74],[52,78.4],[65,78.4],[74,73],[78,62],[78.6,48.6],[75.4,36],[68.6,29]],r,folds((x,y)=>.2+lit(cl((x-57)/22,-1,1)*.92,cl((y-52)/27,-1,1)*.9,0,1)*.52,[[44,34,40,60,1.6,.14],[50,30,43,48,1.4,-.1],[41,62,52,77,1.5,.12],[74,40,76,62,1.3,-.1],[62,29,74,42,1.4,.1],[47,72,58,78,1,-.12]])));
    part(()=>fill(o.hole||[[59,37.4],[50.4,40.4],[46.4,48],[46,58],[48.4,66.6],[54,72.4],[62,73],[68.6,68.6],[72.2,60],[72.4,49],[68,40.4]],R(o.in||'#15131c'),(x,y)=>.3-(y-38)*.002),{out:o.edge?R(o.edge)[4]:'#0a0810'})};
  /* a closed helmet with a slit for the eyes and one down to the chin. o.trim the colour of its edges, o.crest a ridge over the top, o.in what is behind the slit */
  const HE=[[58.4,30],[50,31.6],[44.4,38.4],[42.8,50],[43.4,62],[46,70],[52,75.4],[62,76.4],[69,73],[72.8,64],[73.8,51],[72.6,39.4],[67.2,32]],T0=[[50.4,51],[72.4,51],[72,56],[66.4,57.4],[65.6,73.4],[61.4,74.4],[60.6,57.6],[53,56.2]];
  const helm=(c,o={})=>{const r=R(c),t=o.trim&&R(o.trim);part(()=>fill(HE,r,(x,y)=>{let v=.12+lit(cl((x-57)/16.6,-1,1)*.96,cl((y-48)/24,-1,1)*.85,0,1)*.74;if(Math.abs(x-47.6-(y-40)*.02)<.6&&y>44)v-=.12;if(y>58&&y<59.4&&x<60)v-=.1;return v}));
    if(o.brow!==0)part(()=>fill([[46,45.6],[58,48],[62.6,45.4],[67,48],[74,45.8],[73.8,50.4],[62.8,52],[49.6,50.6]],t||r,(x,y)=>.72-(y-46)*.05-(x-48)*.005,{sharp:1}));
    if(t)part(()=>fill([[48.4,49.6],[73.6,49.6],[73.4,57.6],[67.8,59],[67,75],[60,76.4],[59,59.2],[51.4,57.8]],t,(x,y)=>.7-(x-50)*.008-(y-50)*.004,{sharp:1}));part(()=>fill(T0,R(o.in||'#0a0910'),.3,{sharp:1}),{out:t?null:undefined});if(o.eyes)for(const [x,y] of [[53,53],[54,53],[55,53],[56,54],[54,54],[55,54],[67,53],[68,53],[69,53],[67,54],[68,54]])put(x,y,o.eyes);
    if(o.crest)part(()=>fill([[59.6,29.6],[64,30],[65.6,40],[64.6,48.6],[60.8,48.6],[60.4,40]],R(o.crest),(x,y)=>.8-(x-60)*.09-(y-30)*.008))};
  /* a round plate over the shoulder with a rim */
  const plateS=(x,y,rx,ry,c,rim,rot=0)=>{part(()=>ball(x,y,rx,ry,R(c),{rot,amb:.08,dif:.8,add:(p,q)=>p*p+q*q>.62&&rim?-.14:0}));if(rim)part(()=>{const r=R(rim),n=70;for(let i=0;i<=n;i++){const a=(-.2+i/n*1.4)*Math.PI,q=Math.cos(rot),w=Math.sin(rot),px=Math.cos(a)*rx,py=Math.sin(a)*ry;for(const k of [.94,.82])put(x+px*q*k-py*w*k,y+px*w*k+py*q*k,r[k>.9?3:px<0?6:5])}},{out:null})};
  /* goggles: two glasses in rims, and the strap round the head */
  const goggles=(lens,rim,o={})=>{const l=R(lens),r=R(rim),y=o.y||57;part(()=>fill([[45,y-2],[72,y-2],[72,y+2],[45,y+2]],r,.36,{sharp:1}));for(const x of [52.6,65.6]){part(()=>ball(x,y,5.6,5.2,r,{amb:.3,dif:.6}));part(()=>ball(x+.2,y,3.9,3.6,l,{amb:.44,dif:.5}),{out:r[0]});for(const [a,b] of [[-2,-2],[-1,-2],[-2,-1],[1,2]])put(x+a,y+b,a>0?l[5]:'#ffffff')}};
  /* a long open coat: its back between the legs, then the two fronts; w how far the hem goes out, y where it ends */
  const coat=(c,o={})=>{const r=R(c),y=o.y||127,w=o.w||0;part(()=>fill([[48,96],[43-w*.4,y-2],[74+w*.4,y-2],[69,96]],r,.08));
    return()=>{part(()=>fill([[66,75],[73.6,78],[74.6,86],[71.6,93],[72.4,100],[75.6+w*.6,112],[78+w,y-1],[72.6+w*.6,y+2],[67.6,y],[65.4,112],[64.6,100],[65,88],[62.8,78]],r,folds(.34,[[69,82,68,98,1.6,.12],[70,102,75+w*.6,y-2,1.8,.16],[67,102,69,y-2,1.2,-.1],[73,104,76.6+w,y-4,1,-.12]])));
      part(()=>fill([[50.6,75],[43.4,78],[41.8,86],[44.6,93],[44,100],[40.6-w*.6,112],[37.6-w,y-1],[43-w*.6,y+2],[49.4,y+.4],[51.6,112],[52,100],[51.6,88],[54,78]],r,folds(.46,[[47,82,48.6,98,1.7,.16],[47,102,41-w*.6,y-3,1.9,.2],[50,102,46,y-3,1.2,-.16],[43.6,102,39.4-w,y-5,1,-.14],[51,90,51,118,.9,.1]])))}};
  const lapels=(c,o={})=>{const r=R(c);part(()=>fill([[53.4,74],[47,76.4],[47.6,84],[52.8,94.6],[55.6,88],[55.8,79]],r,folds(.62,[[50,78,53,92,1.2,.12]]),{sharp:1}));part(()=>fill([[63.8,74],[70,76.4],[69.6,84],[64.4,94.6],[61.6,88],[61.2,79]],r,folds(.5,[[67,78,64,92,1.2,.12]]),{sharp:1}))};
  const belt=(c,b,y=99,o={})=>{part(()=>fill([[46.4,y-1.6],[70.4,y-1.6],[70.6,y+2],[46.2,y+2]],R(c),(x,Y)=>.62-(Y-y)*.09-(x-46)*.006,{sharp:1}));if(b)part(()=>{const r=R(b);for(let j=-2;j<=2;j++)for(let i=-2;i<=3;i++)put(58+i,y+j,Math.abs(j)===2||i===-2||i===3?r[j<0?6:4]:'#15111a')})};
  /* a straight blade from a to b, w wide, with a ridge and a point; a pole; */
  const blade=(a,b,w,c,o={})=>{const L=Math.hypot(b[0]-a[0],b[1]-a[1]),ux=(b[0]-a[0])/L,uy=(b[1]-a[1])/L,p=(t,s)=>[a[0]+ux*t-uy*s,a[1]+uy*t+ux*s],r=R(c),q=o.tip||w*1.6;part(()=>fill([p(0,-w/2),p(L-q,-w/2*(o.taper||1)),p(L,0),p(L-q,w/2*(o.taper||1)),p(0,w/2)],r,(x,y)=>{const s=(x+.5-a[0])*-uy+(y+.5-a[1])*ux;return(s*(uy>0===ux>0?1:1)<-.4?.86:s>.6?.42:.62)+(o.v||0)},{sharp:1}),{out:o.line})};
  const pole=(p,r0,c,o={})=>{const q=[];for(let i=0;i<p.length-1;i++){const n=Math.ceil(Math.hypot(p[i+1][0]-p[i][0],p[i+1][1]-p[i][1])/6);for(let k=0;k<n;k++)q.push([p[i][0]+(p[i+1][0]-p[i][0])*k/n,p[i][1]+(p[i+1][1]-p[i][1])*k/n,r0])}q.push([...p[p.length-1],r0]);part(()=>tube(q,R(c),{amb:.24,dif:.6,n:10,...o}))};
  const fur=(pts,c,o={})=>part(()=>{const r=R(c),I=inside(pts,{sharp:1});each(I,(x,y)=>put(x,y,r[clampI(1.6+(o.v||0)-(y-I.box[1])/(I.box[3]-I.box[1])*1.4+(x<(I.box[0]+I.box[2])/2?.8:0),0,6)]));for(let i=0;i<I.box[3]*6;i++){const h=n=>{const q=Math.sin(i*n+pts.length*3.7)*43758.5;return q-Math.floor(q)},x=I.box[0]+h(12.9)*(I.box[2]-I.box[0]),y=I.box[1]+h(78.2)*(I.box[3]-I.box[1]),t=2+(o.v||0)+Math.round(h(37.7)*2.4+(1-(y-I.box[1])/(I.box[3]-I.box[1]))*1.6);for(let k=0;k<3;k++){const X=Math.round(x-k*.4*(o.d||1)),Y=Math.round(y+k);if(I.has(X,Y))put(X,Y,r[clampI(t-(k>1?1:0),0,6)])}}},{out:o.out});
  const clampI=(v,a,b)=>Math.round(cl(v,a,b));
  /* what is painted already, tinted */
  const tint=(x,y,c,k)=>{x=Math.round(x);y=Math.round(y);const v=get(x,y);put(x,y,v?mix(v,c,k):c)};
  /* the first figure taken off a card whose background is a picture: the cells inside the lines are filled from what lies round them */
  const wipe=(polys,o={})=>{const I=polys.map(p=>inside(p,{sharp:1})),W=111,m=(x,y)=>I.some(i=>i.has(x,y)),D=[...Array(20)].map((_,i)=>[Math.cos(i/20*6.283),Math.sin(i/20*6.283)]),ok=(x,y)=>{if(x<(o.x0||6)||x>(o.x1||104)||y<(o.y0||24)||y>(o.y1||142)||m(x,y))return 0;const c=S.at(x,y);return c[0]+c[1]+c[2]>(o.dark||70)?c:0};
    for(let y=(o.y0||24);y<=(o.y1||142);y++)for(let x=(o.x0||6);x<=(o.x1||104);x++){if(!m(x,y))continue;const s=[0,0,0];let n=0;for(const [a,b] of D)for(let t=1;t<70;t++){const c=ok(Math.round(x+a*t),Math.round(y+b*t));if(c){const w=1/(t*t);c.forEach((v,i)=>s[i]+=v*w);n+=w;break}}if(n)put(x,y,'#'+s.map(v=>cl(Math.round(v/n+((x*13+y*7)%5-2)*.9),0,255).toString(16).padStart(2,'0')).join(''))}
    if(o.ground!==0){const e=o.ground||[57,138.6,33,4.2,o.shade||'#1a1822'];for(let y=Math.floor(e[1]-e[3]);y<=e[1]+e[3];y++)for(let x=Math.floor(e[0]-e[2]);x<=e[0]+e[2];x++){const f=Math.hypot((x+.5-e[0])/e[2],(y+.5-e[1])/e[3]);if(f<1)put(x,y,mix(get(x,y)||'#'+S.at(x,y).map(v=>Math.round(v).toString(16).padStart(2,'0')).join(''),e[4],cl((1-f)*5,0,1)*.62))}}};
  /* the suits, where a first weapon lay over one */
  const HEART=['..XXX...XXX..','.XXXXX.XXXXX.','XXXXXXXXXXXXX','XXXXXXXXXXXXX','XXXXXXXXXXXXX','XXXXXXXXXXXXX','.XXXXXXXXXXX.','..XXXXXXXXX..','...XXXXXXX...','....XXXXX....','.....XXX.....','......X......'],STAR=['......X......','......X......','.....XXX.....','.....XXX.....','XXXXXXXXXXXXX','.XXXXXXXXXXX.','..XXXXXXXXX..','...XXXXXXX...','...XXXXXXX...','..XXXXXXXXX..','..XXXX.XXXX..','.XXX.....XXX.'],suit=(rows,x,y,c='#14131f')=>stamp(x,y,rows,{X:c});
  const spade=(x,y,c='#14131f')=>stamp(x,y,['......X......','.....XXX.....','....XXXXX....','...XXXXXXX...','..XXXXXXXXX..','.XXXXXXXXXXX.','XXXXXXXXXXXXX','XXXXXXXXXXXXX','XXXXXXXXXXXXX','.XXXX.X.XXXX.','.....XXX.....','....XXXXX....'],{X:c});
  /* a ring; a jagged line of lightning; a cut stone; a glowing line */
  const ring=(cx,cy,rx,ry,f)=>{const n=Math.ceil(Math.max(rx,ry)*7);let p='';for(let i=0;i<n;i++){const a=i/n*Math.PI*2,x=Math.round(cx+Math.cos(a)*rx),y=Math.round(cy+Math.sin(a)*ry),k=x+','+y;if(k!==p)f(x,y,a);p=k}};
  const bolt=(p,c=['#2f9ed8','#8fe6ff','#ffffff'])=>{glow(()=>{part(()=>line(p,(x,y)=>(x+y)%5?c[1]:c[2],{sharp:1}),{out:null})},[c[0],c[0]],[.55,.2])};
  const gem=(x,y,w,h,c,o={})=>{const r=R(c);glow(()=>part(()=>fill([[x,y-h],[x+w,y-h*.25],[x+w*.7,y+h*.55],[x,y+h],[x-w*.7,y+h*.55],[x-w,y-h*.25]],r,(X,Y)=>X<x-.4?(Y<y-h*.2?.95:.7):(Y<y-h*.2?.6:.4),{sharp:1}),{out:o.out||r[1]}),o.glow||[r[5],r[4]],o.k||[.5,.2])};
  /* fire that stands on x, y: three tongues inside each other */
  const fire=(x,y,w,h,o={})=>{const C=o.c||['#a8281a','#ee6a1c','#ffb234','#fff0a0'],n=o.lean||0;C.forEach((c,i)=>{const k=1-i*.24,W=w*k/2,Q=h*k;part(()=>fill([[x-W*.7,y],[x-W,y-Q*.28],[x-W*.55+n*.3,y-Q*.52],[x-W*.66+n*.5,y-Q*.8],[x-W*.1+n*.6,y-Q*.62],[x+n,y-Q],[x+W*.4+n*.5,y-Q*.6],[x+W*.8+n*.4,y-Q*.7],[x+W,y-Q*.3],[x+W*.7,y]],[c,c],.5),{out:null})})};
  const sparks=(l,cs)=>l.forEach(([x,y,k],i)=>{put(x,y,cs[i%cs.length]);if(k){put(x+1,y,cs[(i+1)%cs.length]);if(k>1)put(x,y+1,cs[i%cs.length])}});
  return{fur,HEART,STAR,suit,tint,wipe,spade,ring,bolt,gem,R,boot,corner,clear,glow,legs,TOR,muscle,chest,arm,fist,palm,neck,face,F0,hair,sides,hood,helm,HE,plateS,goggles,coat,lapels,belt,blade,pole,fire,sparks,cl}}
/* One painter per card, from the back to the front */
const MAN={
/* the trench coat over a dark suit, the brown fedora, a badge in the raised hand */
'hero/detective'(S,Q){const {part,fill,tube,ball,folds,line,put}=S,C=['#2c1c14','#4e3520','#6f4e2e','#8d683e','#a98050','#c39a66','#dcb985'],D=tones('#474350'),HT=['#22150f','#3d2817','#5b3e22','#7a5630','#957042','#b08a56','#cca873'];
  Q.clear({bg:[88,50],shade:'#38241c'});const front=Q.coat(C,{y:126});Q.legs({c:'#413a46',b:'#2a262e',bt:130,toe:'#8a8494',f:.94,w:.35});
  Q.chest(D,{k:.3});part(()=>fill([[54,74],[63,74],[61.4,84],[58.6,90],[55.8,84]],['#8f8c9c','#b9b6c0','#dcd9dc','#f6f3ee'],(x,y)=>.86-(y-74)*.02-(x>59?.14:0),{sharp:1}));part(()=>fill([[57,76],[60.4,76],[61,86],[58.8,90],[56.6,86]],tones('#8a2f2c'),(x,y)=>.66-(x-57)*.09));for(const y of [91,94,97])put(58,y,'#a8a4b4');
  Q.belt('#33231c','#c9a24a',102);front();Q.lapels(C);
  // the hand in the pocket
  Q.arm([[46,80,5.4],[39.4,91,5.2],[38.6,99,4.8],[43.4,107,4.4]],C,{add:u=>u>.52&&u<.57?-.14:u>.92?-.2:0});part(()=>line([[39.6,109],[44,111.4],[49.4,110]],C[6]),{out:null});
  Q.arm([[71,80,5],[78,91.4,4.9],[85.4,91.4,4.5],[89.6,84.6,4.3]],C,{amb:.14,add:u=>u>.86&&u<.92?-.18:0});
  Q.neck();
  // the collar stands up round the jaw
  part(()=>fill([[50.4,66.6],[42.6,64],[41.4,72],[45,80],[53,82],[55.4,76]],C,folds(.44,[[44,66,50,80,1.4,.18]]),{sharp:1}));part(()=>fill([[67,66.6],[74,64.6],[75.4,72],[72.4,79.6],[64.4,82],[62,76]],C,folds(.34,[[72,67,67,80,1.4,.16]]),{sharp:1}));
  Q.face({eye:['#23364e','#4d7aa8','#a6cbe6'],stub:.36,brow:'#3a2418',shade:[[45,40],[45,52],[58,50],[72,52],[72,40]],shadeK:.5,browUp:.6});Q.sides('#3c2519',62);
  // fedora: brim, crown with its dent, band
  part(()=>fill([[28.4,43.6],[33,47.4],[45,50.6],[60,51.4],[74,49],[84.6,43.6],[86,39.6],[80,37.4],[58,40],[36,38],[29.6,39.6]],HT,(x,y)=>.36+(y<44?.22:0)-(y>48?.12:0)-(x-30)*.002));
  part(()=>fill([[43.4,42],[43.6,32],[48,25.8],[54,24.6],[59,27],[65,24.4],[70.6,26.6],[73.4,33],[74,42],[66,44.4],[52,44.4]],HT,folds((x,y)=>.32+Q.cl((74-x)/32,0,1)*.36,[[59,27,57,36,2.4,-.24],[50,28,48,38,2,.14],[66,27,68,36,1.6,.1]])));
  part(()=>fill([[43,38.4],[58,41.4],[74.2,38.4],[74.4,43],[58,46],[43,43]],tones('#33303c'),(x,y)=>.62-(y-39)*.05-(x-44)*.006,{sharp:1}),{out:'#120c14'});
  // the badge in its open case
  part(()=>fill([[83.4,65],[95.4,65],[95.4,79.4],[83.4,79.4]],LEATHER,(x,y)=>.34-(y-65)*.01,{sharp:1}));part(()=>fill([[89.4,67.4],[94,69],[93.4,74.6],[89.4,78],[85.4,74.6],[84.8,69]],GOLD,(x,y)=>.86-(x-85)*.05-(y-68)*.02));for(const [x,y] of [[89,71],[88,72],[89,72],[90,72],[89,73],[88,74],[90,74]])put(x,y,GOLD[1]);
  Q.fist(90.4,82.4,MSK.fair,1,1)},
/* the dark plate with gold edges, the great helm, the shining sword and the kite shield */
'hero/guardian'(S,Q){const {part,fill,tube,ball,folds,line,put}=S,I=['#0f1017','#191b24','#272a34','#373b47','#4c515e','#6c7280','#a6acb8'];
  Q.clear({bg:[86,50],shade:'#171b26'});
  Q.legs({c:I,b:I,bt:122,f:1.14,pat:(u,nx,ny,x,y)=>y===106||y===110?-.16:0,knee:(x,y)=>Q.plateS(x,y,6.4,5.4,I,GOLD),trim:GOLD,toe:GOLD});
  // tassets, then the breastplate with its fan of gold
  part(()=>fill([[46,99],[71,99],[73.6,108],[67,113],[62,106],[55,106],[49.6,114],[42.4,108]],I,folds(.44,[[48,101,46,111,1.4,.16],[68,101,70,110,1.4,.1],[58,100,58,106,1.4,-.14]])));for(const s of [[[42.8,107.6],[49.6,113.4],[55,105.6]],[[62,105.6],[67,112.4],[73.4,107.6]]])part(()=>line(s,GOLD[4]),{out:null});
  Q.chest(I,{a:.16,d:.66});for(const l of [[[45,74],[52,78.6],[58.4,77.4],[65,78.6],[72,74]],[[45.6,91],[52,88.6],[58.4,92.6],[65,88.6],[71.4,91]]])part(()=>line(l,(x,y)=>GOLD[x<58?5:4]),{out:null});
  part(()=>fill([[54.6,78.4],[62.4,78.4],[60.6,87],[58.5,92],[56.4,87]],GOLD,(x,y)=>.86-(x-55)*.08-(y-80)*.02,{sharp:1}));Q.belt(I,GOLD,99);
  // the sword arm, plates down to the glove
  Q.arm([[41,78,5.6],[35.4,90,5.2],[33,100,4.8]],I,{add:u=>u>.46&&u<.52?-.2:0});Q.plateS(34,92,5.8,6,I,GOLD);Q.plateS(38.4,73.6,10.6,9.6,I,GOLD,-.2);
  Q.arm([[74,78,5.2],[80,90,4.8],[84,96,4.4]],I,{amb:.12});Q.plateS(77.4,73,8.4,8.4,I,GOLD,.25);
  Q.helm(I,{trim:GOLD,crest:GOLD});
  // the shield
  part(()=>fill([[74,70],[85,72],[97.4,63.6],[98.4,82],[96,100],[86.6,114],[78,103],[74.4,88]],GOLD,(x,y)=>.76-(x-74)*.014-(y-66)*.004));part(()=>fill([[76.6,73],[85.4,75],[95.2,68],[96,82],[93.8,98.6],[86.4,109.8],[80,101],[77,88]],I,(x,y)=>x<86?.62-(y-70)*.005:.4-(y-70)*.003),{out:GOLD[1]});
  part(()=>{fill([[84.4,75.6],[88.6,74],[88.8,103],[86.6,106.6],[84.6,103]],GOLD,(x)=>.84-(x-84)*.09,{sharp:1});fill([[78.6,84.6],[94.6,82.6],[94.4,87.4],[78.8,88.8]],GOLD,(x,y)=>.8-(y-83)*.07,{sharp:1})},{out:GOLD[0]});
  // the sword: light from the hilt to the point
  Q.pole([[27,99],[35,105.6]],1.7,LEATHER);part(()=>ball(26,98,2.4,2.4,GOLD));Q.glow(()=>{part(()=>line([[36,112.6],[42,101.6]],GOLD[4]),{});part(()=>line([[37,113],[43,102]],GOLD[3]));Q.blade([40,108.6],[71,128],5.4,['#e8b24a','#f4cf72','#fbe6a2','#fff6d6','#ffffff'],{line:'#c8802a',v:.05})},['#ffe9a4','#f0b454'],[.4,.18]);
  Q.fist(33.4,103.6,I,1,1.12)},
/* the hood up, the black mask with its white eyes, cloth over the mouth, the hook on its rope */
'hero/vigilante'(S,Q){const {part,fill,tube,ball,folds,line,put,stamp}=S,C=['#0f1118','#191c26','#262a35','#363b47','#4a505c','#646a76','#8b919b'],P=['#12151c','#1f242d','#2f3640','#434b56','#5a636e','#76808a','#9aa3ab'],GL=tones('#3b3038');
  Q.clear({bg:[27,56],shade:'#141322'});
  Q.legs({c:P,b:'#33363f',bt:121,f:1.1,lace:1,toe:'#8d949e',pat:(u,nx,ny,x,y)=>(Math.abs(ny)<.2&&u<.4?.05:0),knee:(x,y)=>{part(()=>fill([[x-5.4,y-4.6],[x+5.4,y-4.6],[x+4.6,y+4.8],[x-4.6,y+4.8]],P,(X,Y)=>.86-(Y-y+4)*.045-(X-x+5)*.02));part(()=>line([[x-5.6,y+6],[x+5.4,y+6]],'#1a1c24'),{out:null})}});
  // the strap and the pouch on the thigh
  part(()=>line([[46.6,107.6],[52,110],[58,108.6]],P[1]),{out:null});part(()=>fill([[43.6,104],[49,105],[48.6,112.6],[43,111.6]],P,(x,y)=>.6-(y-104)*.03));
  Q.chest(C,{k:.7,a:.14,d:.56});part(()=>fill([[49.6,90.6],[67.6,90.6],[70,101],[47.4,101]],C,folds(.5,[[50,99,67,99,1.2,-.14],[52,92,49,99,1,-.18],[65,92,68,99,1,-.18]])),{out:C[0]});part(()=>fill([[46.4,99.6],[70.6,99.6],[70.6,104],[46.4,104]],C,(x,y)=>.34+(x%3?0:-.12),{sharp:1}));
  // the arm that reaches down, the arm that lifts the hook
  Q.arm([[43,77,6.2],[34.6,88,5.8],[29.6,98.6,4.9]],C,{add:(u,nx,ny,x,y)=>Math.sin(u*22)*.05});part(()=>fill([[25,97.6],[34,101],[32.6,105],[23.6,101.6]],GL,.6,{sharp:1}));Q.fist(27.4,105,MSK.tan,-1,1.02);part(()=>{ball(28.4,103,4.2,3.2,GL,{amb:.3,dif:.6})});
  // the rope hangs in a loop from the hand
  const RO=['#5e6470','#8a909c','#b9bec8','#e4e7ec'];for(const p of [[[84,82],[90,92],[89,102],[82,107],[75.6,103],[74.6,94],[79,86]]])part(()=>line(p,(x,y)=>RO[(x+y)%4>1?2:1]),{});
  Q.arm([[73.6,78,5.6],[79.6,89,5.2],[84.6,79.6,4.6]],C,{amb:.13,add:u=>Math.sin(u*20)*.05});part(()=>fill([[80.6,76],[89.4,78],[88.4,83],[79.8,81]],GL,.62,{sharp:1}));
  Q.pole([[85.6,72],[90.6,50]],1.2,STEEL);for(const p of [[[90.6,50],[84,47.4],[79,50.6],[77.6,56]],[[90.6,50],[97,49.4],[100.6,54.4],[100,60]],[[90.6,50],[91.6,46.6],[90.4,44]]])part(()=>tube(p.map(([x,y],i)=>[x,y,1.5-i*.26]),STEEL,{amb:.4,dif:.6}));Q.fist(85.6,71.6,MSK.tan,1,1);part(()=>ball(85,74,4,2.8,GL,{amb:.3,dif:.6}));
  Q.hood(C,{hole:[[59.6,37],[51,40],[47,48],[46.6,58],[49,66.6],[54.6,72.6],[62.4,73.2],[68.6,69],[72.2,60],[72.4,49],[68.4,40.4]]});
  Q.face({skin:MSK.tan,ear:0,look:0,brows:0,shade:[[45,40],[45,48],[58,46],[72,48],[72,40]],shadeK:.6});
  Q.hair([[48,41],[52,39],[62,38.4],[69,42],[70.6,48],[66.6,46.4],[62.4,49.4],[58,45.6],[53,49],[49.4,47]],'#4a2c22',[[52,41,50,47,1,.2],[59,40,56,46,1,-.2],[63,40,63,48,1,.18],[67,42,69,46,1,-.1]]);
  // the mask, its white eyes, and the cloth
  part(()=>fill([[45.6,51.4],[58,53],[62.6,53],[71.4,51],[71,58.6],[66,60.4],[62,58],[59,58],[54.6,60.6],[47,59.6]],tones('#24262f'),(x,y)=>.66-(y-51)*.06,{sharp:1}));stamp(49,54,['.WWWWWW','WWWWWWc','.WWWWc.'],{W:'#f5f7fb',c:'#b9c3d4'});stamp(63,54,['WWWWW.','WWWWWc','.WWWc.'],{W:'#f5f7fb',c:'#b9c3d4'});
  part(()=>fill([[46.6,61.6],[53,60.4],[60.6,58.4],[70.4,61],[69.6,66],[66,71],[61,73.4],[56,73],[50.6,70]],C,folds(.5,[[60.6,59,60.6,72,1.6,.2],[49,64,57,70,1,-.18],[69,64,63,71,1,-.16]])));
  part(()=>{line([[53,78],[52.4,83],[53,88]],'#c9cdd6');line([[64,78],[65,83],[64.6,87]],'#a9afbb')},{out:null});put(53,89,'#ffffff');put(64,88,'#e4e7ec')},
/* swept hair, green goggles and a grin; the metal arm with its pipes, the small ray tool */
'hero/inventor'(S,Q){const {part,fill,tube,ball,folds,line,put}=S,C=['#25110f','#46221a','#683424','#8a4a2f','#a8623c','#c47f50','#dca473'],GN=['#0c2a17','#165a2c','#259a45','#4fd169','#9df59d','#dcffd4'],BR=['#4a2a14','#7c4a1e','#b0722c','#dba048','#f5cf80'];
  Q.clear({bg:[86,56],shade:'#38241c'});
  // the boiler and the pipes on the back
  part(()=>fill([[27,66],[46,66],[46,94],[28,92]],STEEL,(x,y)=>.3-(x-27)*.004));for(const p of [[[40,78,3.4],[33,72,3.6],[32,60,3.8],[27,52,4.2]],[[36,96,2.4],[24.6,92,2.4],[22,80,2.4],[28,70,2.4]]])part(()=>tube(p,STEEL,{amb:.24,dif:.66,add:u=>(u*12)%2<.34?-.2:0}));part(()=>ball(25.6,49.6,4.6,3.6,BR,{amb:.3,dif:.6}));part(()=>ball(25,48.6,2.8,2,GN,{amb:.4,dif:.5}));
  const front=Q.coat(C,{y:125,w:1});Q.legs({c:'#3e5a78',b:'#4a2c22',bt:128,toe:'#a88468',w:.4,pat:(u,nx)=>Math.abs(nx+.1)<.14?.1:0});
  Q.chest(['#5c6068','#7e838b','#a2a7ad','#c0c4c6','#d8dad8','#ebebe6','#fbfaf4'],{k:.35});for(let y=80;y<99;y+=4)put(58,y,'#6a6f78');part(()=>fill([[52.6,74],[58.6,78.4],[64.6,74],[66,80],[59,80.4],[62,90],[58.6,93],[55.4,90],[57.6,80.4],[51.6,80]],GN,folds(.56,[[58,80,57,91,1,.2]]),{sharp:1}));
  Q.belt('#4a2c1e','#c5ccd3',100);front();Q.lapels(C);for(const [x,y] of [[42,104],[70,106]])part(()=>fill([[x,y],[x+7,y],[x+6.6,y+8],[x-.4,y+8]],C,(X,Y)=>Y<y+2?.72:.46,{sharp:1}));
  // two tools in the breast pocket
  part(()=>line([[66,84],[67,88]],'#e9c24e'),{});part(()=>line([[69,83.6],[69,88]],'#9dbccb'),{});
  // the metal arm
  Q.arm([[41,80,5.6],[36,86,5.2]],C);part(()=>tube([[36,88,5.4],[33,98,5],[32.6,108,4.6]],STEEL,{amb:.2,dif:.74,add:u=>(u*9)%2<.3?-.24:0}));Q.plateS(35.4,87.4,6,4.6,BR,0);part(()=>ball(33,98.6,2.4,2.4,GN,{amb:.5,dif:.5}));part(()=>tube([[39.4,86,1.5],[41,96,1.5],[37,106,1.5]],BR,{amb:.3,dif:.6}));Q.fist(33,111.4,STEEL,-1,1.2);
  Q.arm([[72.4,79,5.2],[79,90,4.9],[85.6,84,4.5]],C,{amb:.14,add:u=>u>.84?.14:0});
  // the ray tool
  part(()=>fill([[83,75],[91,73],[93,68],[97,57],[93.6,55.6],[88.6,63],[84,66.6]],STEEL,(x,y)=>.76-(x-84)*.03-(y-56)*.01,{sharp:1}));for(const [x,y] of [[89.6,65.6],[91.4,61.6]])part(()=>line([[x-3,y-2],[x+3,y+1.6]],BR[3]),{out:null});Q.glow(()=>part(()=>ball(96,53.6,2.6,2.8,GN,{amb:.6,dif:.5}),{out:GN[1]}),['#8df59a','#3fae58'],[.6,.26]);Q.fist(87.6,75.6,MSK.fair,1,1);
  part(()=>fill([[50.4,68],[43.4,68.6],[43.6,75],[48,81],[54,80]],C,folds(.5,[[45,70,51,79,1.2,.18]]),{sharp:1}));part(()=>fill([[67,68],[73.4,69],[73,75],[69,81],[63.6,80]],C,folds(.38,[[71,70,66,79,1.2,.14]]),{sharp:1}));
  Q.face({look:0,mouth:'grin',brow:'#4a2c20',brows:'up',browUp:-1.4,shade:[[45,42],[45,50],[52,46],[62,46],[72,50],[72,42]],shadeK:.36});Q.sides('#4a2b20',62);
  Q.goggles(GN,'#5a3a26');
  Q.hair([[45,54],[42,47],[41.4,38],[45.6,30.6],[50,29],[52,26],[60,25],[68,26.6],[72,30],[75.6,31.6],[74,35.6],[75.4,41],[73,47],[70.4,50],[69.4,43.6],[66,39.6],[60.6,41],[55,39.4],[50.6,42.6],[48.6,47],[47.6,52]],['#1e0f0f','#38201a','#553226','#754736','#956049','#b47c5f','#d3a07e'],[[47,44,54,29,1.3,.22],[50,42,59,28,1.1,-.24],[54,40,65,28,1.3,.24],[59,40.6,70,30,1.1,-.22],[65,39.4,73,33,1.2,.18],[44,45,46,34,1.2,-.12],[71,45,73,37,1.1,.12]])},
/* the black helmet with its red shield, turnout gear with bright stripes, the air tank, the red axe */
'hero/firefighter'(S,Q){const {part,fill,tube,ball,folds,line,put}=S,C=['#17120f','#28201b','#3c3129','#53453a','#6d5c4d','#8a7764','#ac9a84'],YE=['#6f6a1c','#b3a92a','#e6dc3c','#fbf583'],GR=['#6c7078','#a3a7ac','#d8dadb'],HE=['#0e0f15','#1a1c25','#292c37','#3c404c','#565b68','#7b808c','#b1b5bd'],RD=['#5c0f14','#93181c','#c62a28','#e8503e','#ff8a6c'];
  Q.clear({bg:[88,56],shade:'#3a261d'});const band=(pts)=>{part(()=>line(pts.map(([x,y])=>[x,y-1.6]),(x)=>YE[(x%5)?2:3]),{out:null});part(()=>line(pts.map(([x,y])=>[x,y-.6]),(x)=>YE[(x%5)?2:3]),{out:null});part(()=>line(pts,(x)=>GR[x%4?2:1]),{out:null});part(()=>line(pts.map(([x,y])=>[x,y+1]),(x)=>GR[x%4?1:0]),{out:null});part(()=>line(pts.map(([x,y])=>[x,y+2]),(x)=>YE[(x%5)?1:2]),{out:null})};
  part(()=>tube([[42,64,6],[41,84,6]],['#5b6066','#83898e','#a9afb2','#cdd1d2','#e9ebea'],{amb:.24,dif:.6}));part(()=>ball(42,60,3,2.4,STEEL));
  Q.legs({c:C,b:['#6b3f10','#9a5f17','#c98a22','#ecb033','#fbd25c','#ffe794'],bt:129,f:1.16,toe:'#fff3b4'});for(const [x,w] of [[66.6,6],[49.2,6.2]])band([[x-w+.6,122.6],[x,123.4],[x+w-.6,122.6]]);
  Q.chest(C,{pts:[[45,72],[40.6,77],[40.6,88],[42.6,100],[42,110],[59,112],[75,110],[74.6,100],[76,88],[76,77],[72,72],[63,70],[53.6,70]],k:.25,a:.14,d:.56});part(()=>line([[59,76],[59,111]],C[0]),{out:null});band([[42,93],[59,95],[75,93]]);band([[42.6,107],[59,109],[74.6,107]]);Q.belt('#26201c','#c5ccd3',100.4);
  // straps of the tank, a radio
  part(()=>tube([[48,73,1.7],[50,84,1.7],[47,97,1.7]],['#15161c','#23252d','#363943'],{amb:.3,dif:.6}));part(()=>tube([[69,73,1.6],[69,86,1.6],[71.6,97,1.6]],['#15161c','#23252d','#363943'],{amb:.2,dif:.6}));part(()=>fill([[62.6,79],[67.4,79],[67.4,87],[62.6,87]],HE,(x,y)=>.7-(y-79)*.05,{sharp:1}));part(()=>line([[66.4,74],[66.4,79]],HE[3]),{});
  // the axe across the hands, then sleeves and gloves over the handle
  Q.pole([[14,111],[52,113.6],[90,113.6]],1.7,['#4a1010','#7c1a18','#ad2a22','#d8493a']);part(()=>fill([[86,106],[91,104],[93,109],[93,119],[98,129],[80.6,129],[85.6,119]],RD,(x,y)=>.74-(x-84)*.03));part(()=>fill([[79.6,128],[98.6,128],[97.4,133.6],[89,135.4],[80.6,133.6]],STEEL,(x,y)=>.9-(y-128)*.05));part(()=>fill([[88,104.6],[92,103.6],[91.4,97]],STEEL,.7,{sharp:1}));
  Q.arm([[41,79,6],[36.4,92,5.8],[36,105,5]],C);band([[31.4,89.4],[37,91],[42,90]]);band([[31,100.6],[36,101.8],[41,101]]);Q.fist(36.6,111,HE,-1,1.24);
  Q.arm([[76,79,5.6],[80,92,5.4],[79.6,104,4.8]],C,{amb:.12});band([[75.4,91],[80,91.4],[84.8,89.6]]);band([[75.4,101.4],[80,102],[84,101]]);Q.fist(79.4,111,HE,1,1.16);
  part(()=>fill([[49,67],[45,72],[47,80],[58.6,83],[70,80],[72.6,72],[68,67],[59,73.6]],C,folds(.52,[[47,72,57,80,1.4,.16],[70,72,61,80,1.4,.1]])));
  Q.face({stub:.4,brow:'#241a18',eye:['#2b2320','#6b4e38','#b08a64'],shade:[[45,42],[45,53],[58,51],[72,53],[72,42]],shadeK:.56,browUp:.8});Q.sides('#241a1a',63);
  // the helmet: ribs over the dome, a brim that drops at the back, the shield
  part(()=>fill([[25.4,54],[27,49.6],[35,45],[48,42.6],[66,42.6],[76.6,45],[78,48.4],[72,50.8],[58,50],[44,51],[37,54.6],[31,58]],HE,(x,y)=>.52-(y-42)*.028-(x-30)*.002));part(()=>fill([[41,45.4],[41.4,36],[45.4,28.6],[52,25.4],[60,25],[68,27.6],[73,34.6],[74,45.4],[58,47.6]],HE,folds((x,y)=>.16+lit(Q.cl((x-56)/17,-1,1)*.95,Q.cl((y-42)/18,-1,1)*.8,0,1)*.6,[[50,27,46,44,1,.24],[56,26,54,45,1,.2],[47,30,43,44,.8,-.12],[66,28,70,44,1,.12]])));
  function lit(a,b,c,d){return S.lit(a,b,c,d)}
  part(()=>line([[41.6,44.6],[58,47],[73.8,44.6]],GOLD[4]),{out:null});part(()=>fill([[56,31],[63.6,26],[71.6,31],[71,44],[63.6,48],[56.6,44]],HE,(x,y)=>.42,{sharp:1}),{out:GOLD[4]});part(()=>{fill([[58.6,31.6],[63.6,28.6],[69,31.6],[69,34],[58.6,34]],RD,.7,{sharp:1});fill([[58.6,41.6],[69,41.6],[68.6,43.6],[59,43.6]],RD,.6,{sharp:1})},{out:null});part(()=>ball(63.8,38,2.7,2.7,GOLD,{amb:.5,dif:.4}),{out:null})},
/* dark shaggy hair, the purple band, the long coat with bandoliers, the long revolver held high */
'hero/gunslinger'(S,Q){const {part,fill,tube,ball,folds,line,put}=S,C=['#191512','#2b2520','#40382f','#574d40','#716554','#8e816d','#b0a48f'],PU=['#2c1240','#48206a','#6a3298','#8c4bc2','#b27be0'],GL=tones('#4a3830');
  Q.clear({box:[6,28,103,141],bg:[84,104],shade:'#16161f',free:(x,y)=>x>80&&y>27});Q.spade(88,33);const front=Q.coat(C,{y:128,w:4});Q.legs({c:'#55504c',b:'#5a4334',bt:123,lace:1,toe:'#a48a70',w:.55});
  Q.chest(['#3b3833','#59554d','#7a756a','#999384','#b5ae9c','#cdc6b4','#e4dfcf'],{k:.5});for(const [a,b] of [[[46,75],[70,97]],[[71,75],[47,97]]]){Q.pole([a,b],1.9,LEATHER);for(let i=1;i<9;i++){const k=i/9;put(a[0]+(b[0]-a[0])*k,a[1]+(b[1]-a[1])*k-1,GOLD[5]);put(a[0]+(b[0]-a[0])*k,a[1]+(b[1]-a[1])*k,GOLD[3])}}
  part(()=>fill([[45.6,97],[71,97],[71.4,103],[45,103]],STEEL,(x,y)=>.56-(y-97)*.05-(x-46)*.005+(x%4?0:-.16),{sharp:1}));part(()=>fill([[53,95.6],[64,95.6],[64,104.4],[53,104.4]],STEEL,(x,y)=>x<55||x>61||y<98||y>101?.88-(y-96)*.03:.12,{sharp:1}));
  front();part(()=>fill([[45,103],[50.6,103],[50,119],[45.4,120]],LEATHER,(x,y)=>.5-(y-103)*.01));part(()=>tube([[47.6,104,2],[46.6,99,1.8]],['#3a2418','#6a452c','#97694a'],{amb:.3,dif:.6}));Q.lapels(C);
  Q.arm([[42.6,80,5.6],[36.6,92,5.4],[35.4,99,4.8]],C,{add:u=>u>.88?.16:0});part(()=>tube([[35.2,101,4],[35.4,106,3.8]],MSK.tan,{amb:.24,dif:.6}));part(()=>tube([[35.4,107,4.4],[36,111,4.2]],GL,{amb:.24,dif:.6}));Q.fist(36.6,114.4,MSK.tan,1,.96);
  Q.arm([[73.6,80,5.2],[80.6,91,5],[86.6,85.6,4.6]],C,{amb:.13,add:u=>u>.9?.14:0});part(()=>tube([[87.6,83.6,3.9],[89.6,78,3.7]],MSK.tan,{amb:.24,dif:.6}));part(()=>tube([[89.8,77,4.4],[90.6,73,4.3]],GL,{amb:.24,dif:.6}));
  // the revolver: long barrel, drum, hammer, wooden grip
  part(()=>tube([[87,72,2.6],[84,67,2.2]],LEATHER,{amb:.3,dif:.6}));part(()=>fill([[88,69],[93.6,70.6],[103,37],[98,35.4]],STEEL,(x,y)=>{const s=(x-90.8)*.96+(y-70)*.27;return s<-1.2?.88:s>1?.36:.6},{sharp:1}));part(()=>ball(91.8,63.6,3.9,5,STEEL,{rot:.28,amb:.2,dif:.8,add:(p)=>Math.abs(p)<.16||Math.abs(p-.6)<.12?-.24:0}));part(()=>line([[86.6,64],[84.6,60.6]],STEEL[4]),{});part(()=>line([[96.6,72],[98.4,68],[95.6,66]],STEEL[4]),{});put(99,36,'#ffffff');Q.fist(90.6,71.6,MSK.tan,1,.96);
  part(()=>fill([[50,68],[43.6,70],[43,77],[48,83],[54,80]],C,folds(.5,[[45,71,51,80,1.2,.18]]),{sharp:1}));part(()=>fill([[67,68],[73.6,70],[74.4,77],[69,83],[63.6,80]],C,folds(.38,[[71,71,66,80,1.2,.14]]),{sharp:1}));Q.neck(MSK.tan);
  // tails of the band behind the head
  part(()=>fill([[45,48],[36,46],[27,48.6],[25,52],[33,53],[40,52.6],[34,58],[30,65],[36,64],[45,54]],PU,folds(.5,[[44,50,28,50,1.2,.2],[44,52,33,62,1.2,.16]]),{sharp:1}));
  Q.hair([[47,64],[43,69],[42.6,63],[37.6,64],[40.6,56],[38,48],[41,36],[48,30],[58,28],[68,30],[75,36],[77,46],[77,57],[73.6,66],[71,62],[70,48],[48,48]],['#100d0e','#1e1917','#302924','#463c34','#5f5347','#7c6f60','#9d907f'],[[42,40,44,56,1.4,.12]]);
  Q.face({skin:MSK.tan,stub:.44,brow:'#1e1614',eye:['#2a211c','#5c4a3a','#9a8468'],look:'narrow',mouth:'smirk',shade:[[45,42],[45,53],[58,51],[72,53],[72,42]],shadeK:.4,browUp:1});
  part(()=>fill([[44.6,44],[58,46.4],[71.6,44],[71.8,49.6],[58,51.6],[44.4,49.8]],PU,(x,y)=>.76-(y-44)*.06-(x-46)*.008+((x+y)%6?0:-.12),{sharp:1}));
  Q.hair([[41,57],[42,51],[36.6,49],[40.6,45],[37.4,39.6],[43,38],[42.6,31.6],[48.6,32],[51,26],[56,29],[61,24.6],[65,28.6],[71.4,27],[72,32.4],[78,34],[75.6,39.4],[79.6,44],[75.4,47],[77,55],[72.6,53],[72,46],[69.4,50.4],[67.4,43.6],[62.6,49.4],[60.4,43],[55,50.4],[53.4,43.6],[48.6,51],[47,45],[45,52]],['#100d0e','#1e1917','#302924','#463c34','#5f5347','#7c6f60','#9d907f'],[[46,46,53,30,1.2,.24],[51,44,58,28,1.1,-.24],[57,44,62,27,1.3,.24],[64,44,68,30,1.1,-.22],[70,45,73,32,1.1,.2],[43,46,46,36,1,-.16],[74,46,76,38,1,.14]],{sharp:1})},
/* Falcon EX: the winged blue helm with its shining visor, the red scarf and emblem, blue, white and red armour, light in both fists */
'hero/patriot'(S,Q){const {part,fill,tube,ball,folds,line,put}=S,B=['#0b1636','#12275c','#1b3f8c','#2a5fc0','#4585e0','#7db1f2','#c4e0ff'],W=['#4a5678','#7482a4','#a3b0c8','#c9d3e2','#e4eaf2','#f5f8fc','#ffffff'],RD=['#3c0a16','#6c101f','#a31a28','#d22c30','#f0503f','#ff8a68','#ffc6a0'],CY=['#0e5f86','#1c9fc8','#4bdcf4','#a8f6ff','#ffffff'];
  Q.wipe([[[30,33],[37,28],[44,40],[62,38],[64,28],[74,40],[78,62],[92,70],[99,78],[97,92],[90,104],[76,104],[78,118],[84,134],[84,142],[26,142],[30,124],[22,132],[14,126],[14,110],[22,100],[17,92],[24,76],[34,70],[40,60],[32,46]]],{ground:[57,138.8,31,4,'#2a0a14'],y0:29,y1:141});
  // the cape
  part(()=>fill([[40,78],[32,92],[22,110],[16,126],[20,131],[27,128],[34,132],[42,126],[52,120],[60,100],[60,80]],RD,folds(.34,[[42,82,20,128,1.8,.26],[46,84,31,130,1.6,-.22],[50,86,42,126,1.8,.18],[38,86,18,122,1,.12]])));
  const leg=(u,nx,ny,x,y)=>0;Q.legs({c:B,b:W,bt:124,f:1.12,toe:'#4bdcf4',ramps:(u,nx,ny,x,y)=>y>106&&y<112?W:y>=119&&y<122?RD:B,knee:(x,y)=>{part(()=>fill([[x-5,y-5],[x+5,y-5],[x+5.4,y+2],[x,y+6.4],[x-5.4,y+2]],RD,(X,Y)=>.84-(Y-y+5)*.05-(X-x+5)*.02,{sharp:1}));put(x-2,y-3,'#ffd6b8')},trim:RD});
  part(()=>fill([[46.6,99],[70.4,99],[69.6,106],[63,107],[58.6,112],[54,107],[47.4,106]],W,(x,y)=>.7-(y-99)*.03-(x-47)*.01,{sharp:1}));Q.chest(B,{a:.2,d:.6});
  part(()=>{fill([[45,75],[56,78],[54.6,90],[47.6,86]],W,(x,y)=>.76-(y-75)*.02);fill([[72,75],[61.4,78],[62.6,90],[69.6,86]],W,(x,y)=>.6-(y-75)*.02)},{out:B[0]});
  // the emblem: a falcon with spread wings
  part(()=>fill([[45,77],[53,80],[58.6,78.6],[64,80],[72,77],[68.6,85],[63.6,87],[58.6,96],[53.6,87],[48.6,85]],RD,folds(.6,[[58.6,80,58.6,94,1.2,.2]]),{sharp:1}));Q.belt(W,CY,100);
  // arms: feathers of blue and white at the shoulder, red gloves with light in them
  Q.arm([[41,79,5.6],[33.6,89,5.4],[36,96,4.8]],B);for(const [x,y,c] of [[27,91,B],[25,86,B],[26,81,W]])part(()=>fill([[x-6,y-1],[x+8,y-4],[x+9,y+2],[x,y+3]],c,(X,Y)=>.74-(Y-y+4)*.05,{sharp:1}));Q.plateS(38,75.6,8.6,6.6,W,0);part(()=>fill([[27.6,80],[31,72],[40,69],[47.4,72],[46.6,77],[37,75.6]],RD,(x,y)=>.74-(y-69)*.03));
  Q.arm([[75.4,79,5.4],[84,89,5.2],[88,84,4.6]],B,{amb:.14});part(()=>tube([[81,86,5.6],[87,89,5.4]],W,{amb:.2,dif:.64}));Q.plateS(77.6,75,7.4,6,W,0);part(()=>fill([[70,72],[76,69],[84,72],[87,79],[79,75.6]],RD,(x,y)=>.6-(y-69)*.03));
  Q.glow(()=>{Q.fist(40,94,RD,1,1.36);part(()=>ball(41.6,93,2.6,2.6,CY,{amb:.6,dif:.5}),{out:null})},['#8ff0ff','#38bce4','#1c7fae'],[.75,.42,.18]);Q.glow(()=>{Q.fist(90,77.6,RD,1,1.34);part(()=>ball(92,76.6,2.6,2.6,CY,{amb:.6,dif:.5}),{out:null})},['#8ff0ff','#38bce4','#1c7fae'],[.75,.42,.18]);
  // the scarf
  part(()=>fill([[45,69],[43.6,75],[50,81],[59,83],[68,80.6],[73.4,74.6],[72,69]],RD,folds(.5,[[46,72,58,79,1.4,.2],[58,80,72,72,1.4,.14],[47,77,57,82,1,-.16]])));
  // the wings on the helm
  for(const [k,sx] of [[1,1],[0,-1]]){const X=n=>sx>0?44-n:72+n*.72;for(const [a,b,h,c] of [[2,14,27,B],[4,13.6,35,W],[6,12.4,42,B]])part(()=>fill([[X(0),50],[X(a),44],[X(b),h],[X(b+1),h+5],[X(b-3),50],[X(3),56]],c,(x,y)=>.76-(50-y)*-.004-(sx>0?0:.12),{sharp:1}))}
  part(()=>fill(Q.HE,B,(x,y)=>.16+S.lit(Q.cl((x-57)/16.6,-1,1)*.95,Q.cl((y-46)/22,-1,1)*.85,0,1)*.74));
  part(()=>fill([[45,60],[52,58],[58,66],[59,76],[52,75],[46,69]],W,(x,y)=>.8-(y-58)*.016));part(()=>fill([[66.6,61],[73.4,58],[72.6,65],[69,73],[66,75]],W,(x,y)=>.62-(y-58)*.014));part(()=>fill([[59,62],[66,62],[65.4,75.6],[60,76]],IRON,(x,y)=>.5+((y%3)?0:-.2),{sharp:1}));
  part(()=>fill([[52,33],[56,30.4],[61,40],[62.4,48],[57,46]],RD,(x,y)=>.76-(x-52)*.02,{sharp:1}));part(()=>fill([[43.4,48],[50,49],[62.6,54.4],[73.6,48],[73.8,52],[62.8,60],[49.6,54],[43.6,53]],RD,(x,y)=>.74-(y-48)*.03,{sharp:1}));part(()=>fill([[60.4,45],[64.8,45],[65,52],[62.6,56],[60.2,52]],GOLD,.76,{sharp:1}));
  Q.glow(()=>part(()=>fill([[46.6,54.4],[52,55],[62.6,61],[72.6,55],[72.4,59.6],[62.8,66],[52.6,60.6],[47,59]],CY,(x,y)=>.98-(y-54)*.05,{sharp:1}),{out:'#0e4d70'}),['#4bdcf4','#1c9fc8'],[.5,.2]);
  Q.plateS(44.6,54.6,3.6,3.8,RD,0);part(()=>ball(44.4,54.6,1.8,2,CY,{amb:.6,dif:.4}),{out:null})},
/* the brown quiff and gold goggles, the long dark coat over a rust waistcoat, the great pocket watch, and the clock of light behind him */
'hero/chronomancer'(S,Q){const {part,fill,tube,ball,folds,line,put}=S,C=['#0d0d14','#181820','#25252d','#35353c','#4a4a50','#66666b','#8b8b8e'],WA=tones('#96532f'),GN=['#0c2a17','#1a6a38','#33b45a','#66e08a','#b4f8c0','#e6ffe8'],CY='#5cc8ff',BR=GOLD;
  Q.clear({bg:[9,136],near:52,shade:'#1a2030',free:(x,y)=>y<60});Q.suit(Q.HEART,7,27);Q.suit(Q.STAR,90,26);
  // the clock behind him: two rings, minutes, numerals, two hands
  for(const [r,k] of [[49.4,.35],[48.4,.9],[47.2,1],[46,.6],[37,.3],[36,.85],[35,.6],[22,.6]])Q.ring(55,82,r,r,(x,y,a)=>{if(x>5&&x<106&&y>24&&y<142)Q.tint(x,y,CY,k)});
  for(let i=0;i<60;i++){const a=i/60*6.283,l=i%5?2:6;for(let k=0;k<l;k++)Q.tint(55+Math.cos(a)*(45-k),82+Math.sin(a)*(45-k),CY,i%5?.5:.85)}for(let i=0;i<12;i++){const a=i/12*6.283-.26,x=55+Math.cos(a)*40.6,y=82+Math.sin(a)*40.6,n=[1,2,3,2,1,2,3,3,2,1,2,2][i];for(let j=0;j<n;j++)for(let k=-2;k<=2;k++)Q.tint(x+(j-n/2)*2,y+k,CY,.7)}
  for(let i=0;i<24;i++){const a=i/24*6.283;for(let k=0;k<3;k++)Q.tint(55+Math.cos(a)*(24+k),82+Math.sin(a)*(24+k),CY,.45)}
  const front=Q.coat(C,{y:128,w:2});Q.legs({c:'#4c4046',b:'#2a262c',bt:130,f:.96,toe:'#8d8a92',w:.4,pat:(u,nx)=>Math.abs(nx+.1)<.14?.08:0});Q.chest(WA,{k:.3});for(let y=84;y<99;y+=4){put(56,y,GOLD[5]);put(61,y,GOLD[4])}
  part(()=>fill([[52,73],[65,73],[62,82],[58.6,86],[55,82]],['#8f8c9c','#b9b6c0','#dcd9dc','#f6f3ee'],(x,y)=>.86-(y-73)*.02,{sharp:1}));part(()=>fill([[56.4,76],[61,76],[61.6,84],[58.8,88.6],[55.8,84]],tones('#7c8796'),(x,y)=>.66-(x-56)*.08));
  front();Q.lapels(C);for(const [x,y] of [[49.6,98],[49.4,104],[48.8,110]])part(()=>ball(x,y,1.2,1.2,GOLD,{amb:.5,dif:.5}),{out:null});part(()=>line([[62,93],[68,97],[75,92],[79,84]],GOLD[4]),{});
  Q.arm([[42,79,5.6],[36.6,91,5.2],[33.6,103,4.6]],C);for(const y of [98,101])put(37,y,GOLD[4]);part(()=>fill([[29.6,102],[38.4,103.6],[38,106],[29.4,104.6]],['#b9b6c0','#dcd9dc','#f6f3ee'],.7,{sharp:1}));Q.fist(33.6,108.6,MSK.fair,1,1);
  Q.arm([[74.4,79,5.2],[80,88,4.8],[82,84,4.4]],C,{amb:.14});
  part(()=>fill([[50,67],[43,69],[42.6,76],[48,82],[54,80]],C,folds(.52,[[45,71,51,80,1.2,.2]]),{sharp:1}));part(()=>fill([[67,67],[74,69],[74.6,76],[69,82],[63.6,80]],C,folds(.38,[[71,71,66,80,1.2,.16]]),{sharp:1}));
  Q.face({look:0,brows:'up',browUp:-1.6,brow:'#4a3020',shade:[[45,42],[45,49],[54,45],[62,45],[72,49],[72,42]],shadeK:.34});Q.sides('#4b3021',62);Q.goggles(GN,GOLD);
  Q.hair([[45,54],[42,47],[41.6,38],[44,31],[50,26.6],[57,25.4],[62,28],[66,24.6],[72,27],[76,33],[75.4,41],[73,47],[70.4,50],[69.4,43.6],[64,41.6],[58,38.6],[51,41.6],[48.6,47],[47.6,52]],['#1e1210','#38241c','#553a2b','#755240','#967055','#b58d6d','#d5b08e'],[[47,44,52,30,1.3,.2],[51,41,57,28,1.1,-.24],[56,39,64,28,1.4,.24],[61,40,69,27,1.1,-.22],[66,41,73,32,1.3,.2],[44,45,45,34,1.2,-.14],[72,46,74,37,1.1,.12]]);
  // the watch
  part(()=>{Q.ring(89,56,4.6,4.8,(x,y)=>{put(x,y,GOLD[x<89?5:3]);put(x+1,y,GOLD[x<89?4:2])})},{});part(()=>fill([[86.6,60],[91.6,60],[92,66],[86.2,66]],GOLD,.7,{sharp:1}));part(()=>ball(88.6,79.6,14.8,15,GOLD,{amb:.3,dif:.64}));part(()=>ball(88.6,79.6,12,12.2,['#5fb4b4','#8fdcd4','#bff2e8','#e0fff6'],{amb:.5,dif:.5}),{out:GOLD[1]});
  for(let i=0;i<12;i++){const a=i/12*6.283;for(const k of i%3?[10]:[9,10])put(88.4+Math.cos(a)*k,79.4+Math.sin(a)*k,'#1c2a36')}part(()=>{line([[88.6,79.6],[88.6,71.6]],'#14202c',{sharp:1});line([[89.2,79.6],[89.2,73]],'#14202c',{sharp:1});line([[88.6,79.6],[93.6,84.6]],'#14202c',{sharp:1})},{out:null});put(88,79,GOLD[3]);put(82,72,'#ffffff');put(83,71,'#ffffff');put(81,73,'#ffffff');Q.fist(79.6,88.4,MSK.fair,1,1)},
/* the long mane and beard, grey fur over one shoulder, straps over a bare chest, the spear held across, the spirit wolf beside him */
'hero/beastmaster'(S,Q){const {part,fill,tube,ball,folds,line,put}=S,SK=MSK.tan,HA=['#1a0f0d','#311d16','#4b2e20','#69432d','#89603f','#a87f58','#cba67c'],FU=['#3a3a3a','#5c5b58','#807e78','#a5a29a','#c6c3b9','#e0ddd3','#f7f5ee'],BR=['#22130f','#3c241a','#5a3825','#7a5033','#9a6c47','#b98b60','#d8b084'],P=tones('#66645e');
  const wolf=S.cells([[45,92,105,139]],(r,g,b)=>b>r+34&&b>90,1);Q.clear({bg:[88,64],shade:'#1c2a1c',keep:(x,y)=>x>=71&&wolf(x,y)});
  Q.legs({c:P,b:BR,bt:121,f:1.08,cuff:FU,toe:'#d8b084'});
  Q.chest(SK,{a:.2,d:.56,k:1.5});for(const [x,y] of [[53,84],[64,84]])put(x,y,SK[1]);
  // straps
  for(const p of [[[46,76],[58,88],[71,98]],[[70,75],[60,87],[47,97]]]){part(()=>tube(p.map(([x,y])=>[x,y,1.7]),BR,{amb:.24,dif:.6}))}part(()=>ball(59,88,3,3,STEEL,{amb:.3,dif:.7}));
  // the skirt of hide, its belt
  part(()=>fill([[45.6,98],[71.4,98],[75.4,110],[72,120],[68,114],[64.6,122],[60,115],[55.6,123],[52,115],[47,120],[41.6,110]],BR,folds(.46,[[49,100,46,117,1.4,.2],[54,100,54,119,1.2,-.2],[60,100,61,116,1.6,.16],[66,100,69,116,1.3,-.18],[71,102,73,114,1.2,.12]]),{sharp:1}));Q.belt(HA,'#c5ccd3',99);
  part(()=>fill([[41.6,101],[48,102],[47,110],[41,109]],BR,(x,y)=>.66-(y-101)*.04));
  // the near arm down to the shaft, fur at its band
  Q.pole([[7,127],[97,50]],1.7,BR,{add:u=>(u*30)%3<.4?-.12:0});
  part(()=>fill([[87,60],[91,53.6],[104,41.6],[100.6,57],[93.6,63]],STEEL,(x,y)=>(x-87)*-.77+(y-60)*-.64+0>-1?0:(((x-88)*.66-(59-y)*.76)>0?.42:.88),{sharp:1}));part(()=>tube([[85.6,60,2.4],[88.6,57.4,2.4]],LEATHER,{amb:.3,dif:.6}));
  Q.arm([[41,79,6.4],[33.6,91,6]],SK,{amb:.24});part(()=>tube([[33.4,92,5.6],[33.4,100,5]],BR,{amb:.24,dif:.6,add:u=>(u*7)%2<.4?-.16:0}));part(()=>fill([[27,89],[40.6,91],[39.6,95],[27.6,94]],FU,(x,y)=>.7+((x*3+y)%4?0:-.22)));Q.fist(34.4,104.6,SK,1,1.14);
  Q.arm([[75.6,79,6],[82,88,5.6]],SK,{amb:.18});part(()=>tube([[81.6,87,5],[77.6,78,4.6]],BR,{amb:.2,dif:.6,add:u=>(u*7)%2<.4?-.16:0}));Q.fist(76.6,68.6,SK,1,1.14);
  Q.neck(SK);
  // the fur
  part(()=>{const p=[[28.6,76],[31,68],[38,63.4],[47,64],[55,69],[60,76],[55,81],[50,79.6],[47,85],[42,82.6],[38,88],[34.6,83],[30,85.6]];fill(p,FU,(x,y)=>.36+Q.cl((70-(x-28)*.1-y)/20+.36,0,.5)+(((x*5+y*3)%7)<2?-.2:((x*3+y*5)%6)<2?.14:0),{sharp:1})});
  part(()=>fill([[66,72],[73,68],[80,70],[82,77],[78,82],[74,79],[69,81]],FU,(x,y)=>.42+(((x*5+y*3)%7)<2?-.2:((x*3+y*5)%6)<2?.14:0),{sharp:1}));
  // the mane behind, the face, the beard, the locks in front
  Q.hair([[47,42],[41,42],[36,52],[34.6,62],[31,70],[37,69],[36,76],[42,73],[44,79],[49,72],[52,60]],HA,[[43,44,36,68,1.4,.22],[46,46,42,74,1.2,-.22],[48,48,46,74,1.2,.16]],{sharp:1});
  Q.face({skin:SK,brow:'#2a1812',look:'narrow',eye:['#2c2a22','#6a6244','#a89c70'],stub:.5,shade:[[45,42],[45,53],[53,49],[62,49],[72,53],[72,42]],shadeK:.36,browUp:.8});
  part(()=>fill([[46.8,60],[50,63.6],[54,63],[58,61.4],[61,62.8],[64.6,61.4],[68,63.4],[70,60],[69.6,68],[67,74],[62.6,77.4],[59,75.6],[55.6,78],[50.6,74],[47.4,68]],HA,folds(.42,[[52,64,55,75,1.2,.2],[60,64,60,75,1.2,.16],[66,64,64,74,1.1,-.16],[57,64,57,76,1,-.18]]),{sharp:1}));part(()=>line([[56,66],[60,65.4],[64.4,66]],SK[1]),{out:null});part(()=>line([[57,67],[60,67],[63.4,67]],SK[3]),{out:null});
  Q.hair([[45,60],[41,58],[40,48],[41.6,38],[46,30.6],[51,31],[54,25.6],[60,28],[66,25.6],[69,30],[75,33],[75,41],[74,50],[71.6,58],[70,48],[66,42.4],[61.4,40],[56,44],[51,45],[49,53]],HA,[[45,56,47,34,1.3,.22],[49,48,54,30,1.2,-.24],[54,43,60,29,1.4,.24],[60,40,66,28,1.2,-.22],[66,41,71,32,1.3,.22],[72,52,73,38,1.1,-.14]],{sharp:1})},
/* the grey hood over a body of night and stars, two violet eyes, one edged hand open under the black hole */
'hero/voidwalker'(S,Q){const {part,fill,tube,ball,folds,line,put,mix}=S,C=['#121219','#1f2027','#303138','#44454b','#5b5c61','#7a7b7e','#a2a3a4'],N=['#05060f','#090b1c','#0e1230','#161b4a','#22245f'],V='#b26bff';
  Q.clear({bg:[84,112],shade:'#141222'});
  const star=(x,y,k)=>{put(x,y,'#ffffff');if(k)for(const [a,b] of [[1,0],[-1,0],[0,1],[0,-1]])put(x+a,y+b,k>1?'#b4e4ff':'#5a78c8');if(k>1)for(const [a,b] of [[2,0],[-2,0],[0,2],[0,-2]])put(x+a,y+b,'#4f8ee0')};
  // the black hole: a disc of light drawn into the dark
  for(let y=34;y<78;y++)for(let x=70;x<106;x++){const dx=x+.5-89,dy=y+.5-56,r=Math.hypot(dx,dy*1.02),a=Math.atan2(dy,dx),sp=Math.sin(a*3+r*.62);if(r<6.4)put(x,y,'#04030c');else if(r<8)put(x,y,'#fbe6ff');else if(r<10)put(x,y,sp>-.4?'#d99cff':'#a659f0');else if(r<21){const k=(1-(r-10)/11);if(sp>.55-k*.9)Q.tint(x,y,sp>.7?'#d6a0ff':V,Math.min(.9,k*1.15));else Q.tint(x,y,'#5a2aa0',k*.5)}}
  // the inside of the cloak: night, thinning to smoke at the hem
  part(()=>fill([[46,72],[38,90],[30,112],[27,126],[34,121],[38,128],[44,123],[48,133],[52,126],[57,139],[60,128],[65,134],[68,124],[74,128],[73,110],[72,90],[70,72]],N,(x,y)=>.3+Math.sin(x*.32+y*.19)*.16+Math.sin(y*.11)*.12,{sharp:1}));
  for(const [x,y,k] of [[56,86,2],[64,95,0],[50,101,0],[60,106,1],[45,112,2],[66,114,0],[53,118,0],[40,117,0],[58,124,1],[70,104,0],[48,92,0],[62,120,0],[68,88,0],[36,121,0],[54,110,0]])star(x,y,k);
  // the arm that holds the hole up, and the one that hangs: edges of violet light
  const lim=(p)=>{part(()=>tube(p,N,{amb:.2,dif:.4}),{out:V})};lim([[70,78,4.6],[77,90,4],[88,85,3]]);for(const p of [[[88,85,2.2],[93,83,1.6],[97,78,1.1]],[[88,84,2.2],[92,80,1.5],[94,75.6,1]],[[89,86,2],[95,86,1.5],[100,82,1]]])lim(p);part(()=>{ball(89,84.8,3.2,2.8,N,{amb:.2,dif:.4})},{out:null});star(80,89,0);star(75,84,0);
  lim([[47,82,4.2],[41,94,3.6],[39,103,3]]);for(const p of [[[38.6,103,2],[36,108,1.3],[35.6,112,1]],[[39.6,104,2],[39,110,1.3],[39.4,114,1]],[[41,103,1.8],[43,108,1.2],[43,112,.9]]])lim(p);
  // the cloak: a long fall on the left, a short one on the right
  part(()=>fill([[50,66],[40,76],[33,92],[24,112],[15,128],[18,136],[23,132],[29,138],[31,126],[36,110],[43,94],[53,84],[69,79],[72,72],[66,66]],C,folds(.42,[[48,74,20,130,2.2,.26],[44,76,27,130,1.6,-.24],[52,76,34,112,1.6,.18],[58,74,46,90,1.4,-.18],[66,72,50,84,1.3,.18]])));
  part(()=>fill([[68,72],[74,80],[76,100],[79,120],[81,132],[77,135],[73,130],[72,110],[69,90],[66,80]],C,folds(.34,[[71,82,77,130,1.4,.2],[70,90,75,128,1,-.16]])));
  Q.hood(C,{in:'#0a0b1c',hole:[[60,36.6],[51,40],[46.6,48],[46.4,58],[49.4,67],[56,72.6],[63,72.6],[69,68],[72.4,59],[72.4,48],[68,40]]});for(const [x,y,k] of [[54,46,0],[62,43,0],[67,50,1],[52,60,0],[58,66,2],[65,64,0],[60,50,0],[69,58,0],[55,69,0]])star(x,y,k);
  Q.glow(()=>part(()=>{for(const x of [52,64]){for(let i=0;i<5;i++){put(x+i,54+(x<60?i>2:i<2),'#f3d8ff');put(x+i,55,'#c98aff')}put(x+2,54,'#ffffff')}},{out:null}),['#b26bff','#7a34d0','#4a1f8c'],[.8,.5,.25])},
/* short brown hair, the shining visor, grey armour like muscle, one arm torn open with lightning in it, the other fist raised */
'hero/cyborg'(S,Q){const {part,fill,tube,ball,folds,line,put}=S,G=['#101218','#1d2029','#2e333e','#434a57','#5d6674','#828d9b','#c6d0d8'],CY=['#0e5f86','#1c9fc8','#4bdcf4','#a8f6ff','#ffffff'],OR=['#7a3a08','#c8701a','#ffa838','#ffe08a'];
  Q.clear({bg:[88,56],shade:'#38261d'});
  Q.legs({c:G,b:G,bt:122,f:1.08,toe:'#d0d8df',pat:(u,nx,ny,x,y)=>y===112||y===108?-.18:0,knee:(x,y)=>{part(()=>fill([[x-5,y-5],[x+5,y-5],[x+4.4,y+4],[x,y+7],[x-4.4,y+4]],G,(X,Y)=>.92-(Y-y+5)*.05-(X-x+5)*.03,{sharp:1}))}});for(const x of [51,65])Q.glow(()=>part(()=>line([[x,103],[x-.6,109]],CY[3]),{out:null}),['#4bdcf4'],[.45]);
  part(()=>fill([[46,99],[71,99],[69,107],[62,108],[58.6,114],[55,108],[48,107]],G,(x,y)=>.62-(y-99)*.03-(x-47)*.006,{sharp:1}));Q.chest(G,{a:.22,d:.66,k:1.5});for(const p of [[[46,91],[53,93],[58.6,91.6],[64,93],[71.4,91]],[[47,97],[53,98.6],[58.6,97.4],[64,98.6],[70.6,97]]])part(()=>line(p,G[0]),{out:null});
  part(()=>ball(66,81,2.4,2.4,OR,{amb:.5,dif:.5}),{});part(()=>line([[46,74],[52,79]],OR[2]),{});part(()=>line([[47,76.6],[50.4,80]],OR[1]),{out:null});Q.glow(()=>part(()=>fill([[56,99.6],[61.4,99.6],[60.6,103],[56.8,103]],CY,.8,{sharp:1}),{out:G[0]}),['#4bdcf4'],[.4]);
  // the whole arm, lifted to a fist
  Q.arm([[75,78,5.8],[83,89,5.6],[88.6,83,5]],G,{amb:.16,dif:.66,add:u=>u>.52&&u<.58?-.24:0});Q.plateS(76,75,6.4,6,G,0,.2);part(()=>line([[83,92],[88,88]],CY[2]),{out:null});Q.fist(90,73.6,G,1,1.4);
  // the torn arm: a stump with wires, the forearm hanging in the light
  Q.arm([[42,78,5.6],[39,81,5.2],[36.6,84,4.8]],G);Q.plateS(41,75,6.8,6.2,G,0,-.2);for(const p of [[[36,86],[31,89],[29,94]],[[38,87],[36,91],[34,95]],[[33.6,85],[28,87],[26,91]]])part(()=>line(p,OR[2]),{});
  part(()=>tube([[28.6,96,4.8],[28,106,4.6]],G,{amb:.24,dif:.7}));part(()=>fill([[24,93],[33.6,93],[33,96],[24.4,96]],OR,.62,{sharp:1}));Q.fist(29.4,111.4,G,-1,1.36);Q.glow(()=>part(()=>line([[27,99],[27.4,105]],CY[3]),{out:null}),['#4bdcf4'],[.5]);
  Q.bolt([[36,82],[30,76],[33,70],[26,64],[28,56],[24,50],[26,44]]);Q.bolt([[30,76],[22,74],[18,68],[14,66]]);Q.bolt([[33,70],[38,66],[36,60]]);Q.bolt([[28,92],[20,90],[17,95],[10,92]]);Q.bolt([[30,96],[38,96],[42,103],[40,110]]);Q.bolt([[24,104],[17,104],[14,111]]);
  Q.neck();part(()=>fill([[48,71],[69,71],[71,78],[58.6,82],[46,78]],G,(x,y)=>.5-(y-71)*.02-(x-47)*.006));
  Q.face({look:0,stub:.24,ear:0,brows:0,shade:[[45,42],[45,48],[53,44],[62,44],[72,48],[72,42]],shadeK:.3});Q.sides('#4b3021',60);
  // the visor with its earpiece
  part(()=>fill([[43,49.4],[58,50.6],[73.6,49],[73.6,59],[62,61],[43,60]],G,(x,y)=>.56-(y-49)*.03,{sharp:1}));Q.glow(()=>part(()=>fill([[47.6,52.4],[58,53.4],[72.6,52],[72.6,56.4],[62,58],[47.6,57]],CY,(x,y)=>.98-(y-52)*.09-(x-48)*.006,{sharp:1}),{out:'#0c2c40'}),['#4bdcf4','#1c9fc8'],[.42,.18]);
  part(()=>ball(43.6,55,4.4,5.6,G,{amb:.2,dif:.76}));part(()=>ball(43.4,55,2.4,3.4,OR,{amb:.5,dif:.5}));
  Q.hair([[45,54],[42,49],[41.4,41],[44,35],[49,31.6],[52,29.6],[60,29],[67,30.6],[72.6,35],[74.6,43],[72,50],[70,45.6],[66,43.4],[63,47],[59.4,43],[53,43.6],[49,47],[47.6,52]],['#1c110e','#33201a','#4f3427','#6d4a37','#8d654a','#ad8461','#cfa882'],[[46,46,50,33,1.3,.2],[51,42,55,30,1.1,-.2],[56,41,61,29,1.3,.2],[62,42,67,31,1.1,-.18],[68,42,71,35,1.2,.16]])},
/* the torn red hood over an iron mask, one great spiked shoulder, plate and a red rag, the long scythe across him, all in red light */
'villain/blood-reaper'(S,Q){const {part,fill,tube,ball,folds,line,put,main}=S,I=['#101116','#1d1f27','#2f323b','#454953','#61666f','#878c94','#c4c8cc'],RD=['#1c060c','#380b14','#5c121d','#821c28','#a82c34','#c84c4a','#e88a7c'];
  Q.wipe([[[30,60],[36,36],[44,30],[56,28],[58,24],[80,24],[108,24],[108,120],[90,132],[84,128],[82,142],[22,142],[26,122],[6,128],[4,116],[14,108],[14,80],[20,58]]],{ground:[57,138.6,33,4.2,'#1c0610'],dark:60,x1:107});Q.spade(89,27,'#1d0a16');
  const was=main.slice();
  Q.legs({c:tones('#4a3a34'),b:I,bt:121,f:1.12,toe:'#c4c8cc',bpat:(X,Y)=>Y===126||Y===130?-.16:0,knee:(x,y)=>{Q.plateS(x,y-6,6.4,6,I,0);Q.plateS(x,y+1,5.8,5.4,I,0)}});
  part(()=>fill([[51,98],[67,98],[68,112],[66,124],[64,118],[61.6,130],[59,120],[56,127],[53.6,117],[51,122],[49.6,110]],RD,folds(.5,[[54,100,53,120,1.3,.2],[58,100,58.6,124,1.1,-.22],[62,100,63,122,1.4,.2]]),{sharp:1}));
  for(const p of [[[46,99],[52,99],[51,111],[43,108]],[[66,99],[71.6,99],[74.4,108],[67.6,111]]])part(()=>fill(p,I,(x,y)=>.7-(y-99)*.03-(x-44)*.008,{sharp:1}));
  Q.chest(I,{a:.12,d:.7,k:1.4});for(const p of [[[46,90],[58,93],[71,90]],[[47,95],[58,98],[70.4,95]]])part(()=>line(p,I[0]),{out:null});Q.belt(LEATHER,STEEL,100);
  Q.arm([[75,79,5.6],[82,90,5.2],[83,84,4.8]],I,{amb:.1,hard:1,add:u=>(u*8)%2<.4?-.2:0});Q.plateS(77.6,75,7,7.6,I,0,.2);
  // the scythe
  Q.pole([[8,122],[96,68]],1.8,['#2a1a14','#4a2e20','#6e4830','#93653f','#b98a58']);part(()=>fill([[90,72],[95,75],[101,66],[104,56],[103,45],[98,36],[90,29.6],[80,26.4],[66,25.4],[78,30],[87,36],[92.6,44],[94,54],[92,63]],I,(x,y)=>.42-(y-26)*.003,{sharp:1}));part(()=>line([[67,26],[78,30.6],[86.6,36.6],[92,44.6],[93.4,54],[91.6,62]],'#f3dfe0'),{out:null});part(()=>line([[69,25.6],[79,29.6],[87.6,35.6],[93,43.6],[94.4,53]],'#ff5a62'),{out:null});
  part(()=>fill([[92,70],[98,68],[100,80],[99,96],[94,110],[86,123],[91,108],[93.4,94],[93,82]],I,(x,y)=>x<94?.7:.34,{sharp:1}));part(()=>line([[92.6,74],[93,86],[92,98],[88,114]],'#ff8088'),{out:null});part(()=>fill([[88,66],[98,62],[101,70],[91,76]],I,.62,{sharp:1}));
  Q.fist(83,77.4,I,1,1.24);
  Q.arm([[40,79,6],[30,90,5.8],[30,99,5.2]],I,{hard:1,add:u=>(u*9)%2<.4?-.22:0});Q.fist(31,105,I,1,1.3);
  // the great shoulder with its spikes
  for(const p of [[[25,66],[22,54],[30,62]],[[33,63],[33,51],[39,62]]])part(()=>fill(p,I,(x,y)=>.9-(x-p[0][0])*.06,{sharp:1}));Q.plateS(34,74,13,11.4,I,I,-.15);part(()=>line([[23,77],[34,82],[46,79]],I[1]),{out:null});for(const [x,y] of [[26,80],[32,82.6],[39,82.6]])put(x,y,I[6]);
  Q.hood(RD,{in:'#0c080c'});
  // the mask: ribs of iron under two red eyes
  part(()=>fill([[49,60],[58,63],[70,60],[69.6,67],[65.6,73.6],[59,75],[52.6,73],[49.4,67]],I,(x,y)=>.56-Math.abs(x-59)*.018+((x-50)%4<1?-.3:0)-(y-60)*.008,{sharp:1}));part(()=>fill([[48.6,52],[58,55],[70.6,52],[70.4,60.6],[59,64],[48.6,60.6]],I,(x,y)=>.24,{sharp:1}));
  Q.glow(()=>part(()=>{for(const [x,y] of [[50,56],[51,56],[51,57],[52,57],[53,57],[54,58],[55,58],[52,58],[53,58]])put(x,y,(x+y)%3?'#ff4038':'#ffd0a0');for(const [x,y] of [[69,56],[68,56],[68,57],[67,57],[66,57],[65,58],[64,58],[67,58],[66,58]])put(x,y,(x+y)%3?'#ff4038':'#ffd0a0')},{out:null}),['#ff2820','#a8141c'],[.7,.35]);
  S.halo(was,['#ff2440','#c81836','#8c1230'],[.85,.5,.25],(x,y)=>x>6&&x<105&&y>24&&y<134)},
/* the vampire king: black hair to a point, long ears, red eyes, the high collar, the cape lined in red, dark fire in one hand and a black sword in the other */
'villain/shadow-monarch'(S,Q){const {part,fill,tube,ball,folds,line,put}=S,C=['#0c0d13','#171921','#242730','#343842','#494e59','#676c77','#969ba4'],RD=['#2a0610','#4c0a16','#7a1220','#a81c26','#d02e2e','#ec5a48','#ffa07c'],SK=MSK.pale,V=['#140a26','#2a1450','#4b2590','#7a44d6','#b288ff','#e6d4ff'];
  Q.clear({bg:[86,48],shade:'#161a24'});
  // the cape hanging behind, its lining
  part(()=>fill([[42,76],[32,92],[22,112],[14,130],[20,137],[30,134],[42,138],[52,133],[62,137],[72,133],[82,136],[86,131],[80,108],[74,90],[72,76]],RD,folds(.32,[[42,84,26,134,2,.24],[48,88,40,136,1.6,-.24],[56,90,54,134,2,.2],[66,88,70,134,1.6,-.2],[72,88,80,134,1.6,.18]])));
  part(()=>fill([[44,75],[36,84],[24,104],[13,128],[13,134],[19,137],[24,128],[31,110],[40,96],[45,86]],C,folds(.46,[[42,80,17,132,1.8,.24],[38,88,20,134,1.1,-.2]])));part(()=>line([[45,86],[39,97],[30,112],[23,129],[19,137]],RD[4]),{out:null});part(()=>fill([[72,75],[78,84],[84,104],[89,128],[86,136],[80,120],[75,98],[71,86]],C,folds(.34,[[75,82,85,130,1.6,.2]])));
  Q.legs({c:C,b:C,bt:129,w:.55,toe:'#969ba4'});Q.chest(C,{k:.4,a:.14,d:.56});
  part(()=>fill([[50.6,73],[66.4,73],[63.6,90],[64.6,103],[58.6,109],[52.6,103],[53.6,90]],RD,(x,y)=>.6-Math.abs(x-57)*.03-(y-73)*.004));for(let y=86;y<104;y+=4)put(58,y,GOLD[5]);
  part(()=>fill([[53,73],[64,73],[62,79],[60.6,84],[58.6,81.6],[56,84.6],[55,79]],SK,(x,y)=>.9-(y-73)*.03+((x+y)%3?0:-.2),{sharp:1}));for(const s of [[[52,74],[46,79],[50,94],[53.6,90]],[[65.4,74],[71,79],[68,94],[64.4,90]]])part(()=>fill(s,C,.68,{sharp:1}));
  Q.arm([[43,79,5.6],[37,92,5.2],[36,103,4.6]],C);part(()=>fill([[31.6,101],[41,102.6],[40.4,106],[31,104.6]],SK,.86,{sharp:1}));
  // the sword, edged with violet fire
  Q.glow(()=>{Q.blade([44,111],[99,134],6,['#0e0a1a','#1d1430','#33234f','#543a86','#9a74e6'],{line:'#0a0714',v:-.12});part(()=>line([[46,112],[95,132.4]],'#a878ff'),{out:null})},['#8a4af0','#4a2490'],[.6,.25]);for(const [x,y] of [[62,117],[74,122],[85,127]])Q.fire(x,y,5,9,{c:['#2a1450','#5a30b0','#9a68f0'],lean:-2});part(()=>line([[41,117],[47,104]],'#6a5a9a'),{});part(()=>line([[42,117.6],[48,105]],'#3a2c62'),{});Q.pole([[31,104],[42,110]],1.7,C);part(()=>ball(29.6,103.4,2.2,2.2,V,{amb:.4,dif:.6}));Q.fist(36.6,107.4,SK,1,1.06);
  Q.arm([[74,79,5.2],[80,91,4.8],[87,95,4.2]],C,{amb:.13});part(()=>fill([[84,91.6],[88,90.6],[90,98.6],[86,99.6]],SK,.8,{sharp:1}));Q.palm(91.6,95,SK,1);Q.glow(()=>Q.fire(94,88,13,34,{c:['#120a24','#2a1450','#5a30b0','#9a68f0'],lean:-4}),['#6a38d0','#38207a'],[.45,.2]);
  // the collar
  part(()=>fill([[50,79],[40,72],[30,56],[28.6,50],[40,55],[47,63],[54,76]],RD,folds(.5,[[32,53,50,76,1.8,.22]]),{sharp:1}));part(()=>fill([[67,79],[76,72],[85,57],[86.4,51],[76,55],[70,63],[63,76]],RD,folds(.4,[[84,54,67,76,1.8,.18]]),{sharp:1}));for(const x of [49,68])part(()=>ball(x,78,2.2,2.2,GOLD,{amb:.4,dif:.6}));
  part(()=>fill([[47,60],[41,54],[35.6,47],[38,57],[42,65],[47,66]],SK,(x,y)=>.66-(y-50)*.012,{sharp:1}),{out:'#1d1a2a'});
  Q.face({skin:SK,ear:0,brow:'#14141b',brows:'sharp',eye:['#5a0c14','#d8201e','#ff8a5c'],pal:{P:'#2a0408',W:'#e9dfe6'},mouth:'smirk',shade:[[45,42],[45,54],[52,46],[62,46],[72,54],[72,42]],shadeCol:'#33344e',shadeK:.4,paint:K=>{for(const [x,y] of [[51,64],[52,65],[53,66],[54,67]])put(x,y,K[2])}});part(()=>{put(57,69,'#ffffff');put(62,69,'#ffffff')},{out:null});
  Q.hair([[45,57],[41.6,50],[41.4,41],[45,34],[52,30],[60,29],[68,31.4],[73.6,37.6],[74.6,46],[72,55],[70.4,49],[67,42.4],[62.6,43],[58.6,50],[54.6,43],[50,43.6],[48,50]],['#0a0a10','#15161d','#23262e','#363a43','#50555f','#747a84','#aab0b8'],[[47,50,52,33,1.3,.24],[53,42,57,30,1.2,-.2],[59,46,62,31,1.4,.26],[64,42,68,33,1.2,-.18],[70,47,71,38,1.2,.16]])},
/* the tall hat with its violet band, the grin, white gloves over two black puppets on strings of light */
'villain/puppeteer'(S,Q){const {part,fill,tube,ball,folds,line,put}=S,C=['#14130f','#24231b','#373629','#4d4b38','#67644b','#878365','#b4af8c'],PU=['#280f3a','#451a62','#672c90','#8e48bc','#b878e0'],SK=MSK.grim,W=['#8a8794','#b4b1bb','#d8d5da','#f4f1ee'],K=['#0a0a0e','#15151b','#24242c','#393943','#565662'],ST='#b46aff';
  Q.clear({bg:[88,58],shade:'#2a1430'});const front=Q.coat(C,{y:127,w:1});Q.legs({c:'#454e5e',b:'#26262e',bt:130,w:.4,toe:'#969ba4'});
  Q.chest(tones('#5a4230'),{k:.3});for(let y=86;y<99;y+=4)put(58,y,GOLD[4]);part(()=>fill([[52,73],[65,73],[62,80],[58.6,83],[55,80]],W,.8,{sharp:1}));part(()=>fill([[54,76],[63.6,76],[62,82],[63,88],[58.6,92],[54.6,88],[55.6,82]],PU,folds(.62,[[58.6,78,57,90,1.2,.2]]),{sharp:1}));front();Q.lapels(C);
  Q.arm([[43,79,5.6],[31,86,5.2],[21,75,4.4]],C);Q.arm([[74,79,5.2],[85,88,4.8],[94,81,4.2]],C,{amb:.13});
  // the puppets hang from the fingers
  const pup=(x,y,d)=>{const l=(p)=>part(()=>tube(p,K,{amb:.24,dif:.6}));l([[x-2,y+22,2.2],[x-4*d,y+30,1.8],[x-3*d,y+36,1.6]]);l([[x+2,y+22,2.2],[x+4,y+29,1.8],[x+7*d,y+34,1.6]]);part(()=>fill([[x-5,y+8],[x+5,y+8],[x+4,y+23],[x-4,y+23]],K,(X,Y)=>.5-(X-x)*.03,{sharp:1}));part(()=>line([[x,y+9],[x,y+20]],PU[3]),{out:null});l([[x-5,y+10,2],[x-9,y+15,1.7],[x-10,y+21,1.5]]);l([[x+5,y+10,2],[x+9,y+14,1.7],[x+11,y+9,1.5]]);part(()=>ball(x,y,7.4,7.6,K,{amb:.16,dif:.7}));for(const [a,b] of [[-4,-1],[-3,-1],[-3,0],[2,-1],[3,-1],[2,0]])put(x+a,y+b,'#ff9cff');part(()=>line([[x-3,y+3],[x,y+4.4],[x+4,y+3]],(X)=>X%2?'#ffffff':'#ff9cff'),{out:null})};
  const strings=l=>Q.glow(()=>part(()=>{for(const [a,b,c,d] of l)line([[a,b],[c,d]],ST,{sharp:1})},{out:null}),[ST],[.22]);
  pup(20,104,-1);pup(92,107,1);strings([[14,80,10,124],[18,82,17,98],[22,82,22,97],[27,79,31,112],[88,86,83,121],[92,87,90,100],[96,87,95,100],[101,83,103,115]]);
  for(const [x,y,d] of [[20,72,-1],[96,77,1]]){for(let i=0;i<4;i++)part(()=>tube([[x-6+i*4,y+1,1.8],[x-7+i*4.6,y+5,1.5],[x-7+i*4.6,y+8.4,1.2]],W,{amb:.34,dif:.6}),{out:'#1a1620'});part(()=>ball(x,y,7,3.9,W,{amb:.34,dif:.6}),{out:'#1a1620'})}
  part(()=>fill([[50,68],[42.6,69],[42,77],[48,83],[54,80]],C,folds(.5,[[45,71,51,80,1.2,.18]]),{sharp:1}));part(()=>fill([[67,68],[74.4,69],[75,77],[69,83],[63.6,80]],C,folds(.38,[[72,71,66,80,1.2,.14]]),{sharp:1}));
  Q.face({skin:SK,brow:'#2a1c18',brows:'sharp',look:'wide',eye:['#3a2a50','#8a6ab8','#cbb2ea'],mouth:0,shade:[[45,42],[45,54],[58,53],[72,54],[72,42]],shadeK:.5,paint:R=>{for(const [x,y] of [[50,62],[51,63],[51,64],[52,65],[68,62],[68,63],[67,64]])put(x,y,R[1])}});
  // a grin from ear to ear
  part(()=>{const M=S.inside([[50,64.6],[54,67],[60,67.6],[66,66.6],[69.4,64],[68,69.6],[64,72],[57,72],[52.4,69.6]],{sharp:1});S.each(M,(x,y)=>put(x,y,(x-50)%3===0||Math.abs(y-(69.4-Math.abs(x-60)*.12))<.6?'#8c8478':'#f6f1e2'))},{out:'#1a0a10'});
  Q.sides('#33211b',64);Q.hair([[45,58],[41,56],[41.6,47],[46,45],[58,46],[70,45],[73.6,48],[72,57],[70,50],[58,50],[49,50],[47.4,56]],'#4a2f24',[[45,56,48,46,1.1,.2]]);
  part(()=>fill([[33,49],[40,52],[58,54],[76,51.6],[85,46.6],[86.6,43],[80,42],[58,46],[40,42.6],[33.4,45]],K,(x,y)=>.6-(y-42)*.03-(x-33)*.002+(y<46?.14:0)));part(()=>fill([[43.6,46],[41.6,25.4],[50,24],[66,24],[75.6,25.4],[73.6,46],[58,48.6]],['#121218','#1f1f27','#30303a','#45454f','#60606c','#85858f'],folds((x,y)=>.24+Q.cl((74-x)/34,0,1)*.36,[[48,26,49,42,2.6,.22]]),{sharp:1}));
  part(()=>fill([[43.2,38.6],[58,41.4],[74.2,38.6],[73.6,45.6],[58,48.4],[43.8,45.6]],PU,(x,y)=>.76-(y-39)*.04-(x-43)*.009,{sharp:1}))},
/* the long bone beak and green glass eyes under a tall hat, the caped coat, a syringe and a smoking flask */
'villain/plague-doctor'(S,Q){const {part,fill,tube,ball,folds,line,put}=S,C=['#14110f','#231e1a','#352e28','#4a4138','#62574a','#80735f','#aa9b80'],BO=['#4e4234','#7c6a52','#a8947a','#cdbd9d','#e8dcbe','#f8f1da'],GN=['#0d3a1a','#1a6e2c','#2fb048','#62e070','#b0ffb0','#eaffe6'],LE=LEATHER,H=['#101015','#1c1c24','#2c2c36','#40404c','#5a5a68','#7e7e8c'];
  Q.clear({bg:[84,56],shade:'#161c1c'});const front=Q.coat(C,{y:129,w:4});Q.legs({c:'#3c342c',b:'#6a4c34',bt:122,lace:1,w:.4,toe:'#b58d68'});Q.chest(C,{k:.3});front();for(const y of [92,96])put(58,y,GOLD[4]);
  Q.belt(LE,'#c5ccd3',101);for(const [x,y] of [[40.6,102],[69,102]])part(()=>{fill([[x,y],[x+8.6,y],[x+8,y+10],[x+.6,y+10]],LE,(X,Y)=>Y<y+4?.72:.5,{sharp:1});put(x+4,y+5,GOLD[5])});
  Q.arm([[43,81,5.6],[32,91,5.4],[25.6,90,4.8]],C);part(()=>tube([[29,91.6,4.8],[23.6,88,4.6]],LE,{amb:.2,dif:.6}));Q.arm([[74,81,5.2],[83,91,5],[88,88,4.6]],C,{amb:.13});part(()=>tube([[85,90.6,4.6],[89.6,86,4.4]],LE,{amb:.18,dif:.6}));
  // the syringe
  part(()=>line([[7,62],[12,70]],'#dfe8ec',{sharp:1}));part(()=>fill([[10,70],[15,67],[25,84],[20,87]],GN,(x,y)=>x-10-(y-70)*.6<2?.86:.56,{sharp:1}),{out:'#dff3e4'});part(()=>line([[19,88],[26,84]],STEEL[5],{sharp:1}));part(()=>line([[23,87],[29,97]],STEEL[4],{sharp:1}));part(()=>line([[26,99],[32,95]],STEEL[5],{sharp:1}));Q.fist(23.6,86,LE,-1,1.12);for(const [x,y] of [[6,60],[7,57],[5,55],[9,58]])put(x,y,GN[3]);
  // the flask and its smoke
  for(const [x,y,r,k] of [[88,70,3.4,.5],[91,64,3,.5],[87,59,2.6,.4],[89,54,2,.3],[86,50,1.4,.25]])for(let j=-4;j<=4;j++)for(let i=-4;i<=4;i++)if(i*i+j*j<r*r)Q.tint(x+i,y+j,GN[3],k+((i+j)%3?0:.12));
  part(()=>fill([[86,76],[92,76],[91.4,79],[91.4,96],[86.6,96],[86.6,79]],['#7cc890','#b6f0c0','#eafff0'],(x,y)=>x<88?.9:.5,{sharp:1}),{out:'#dff3e4'});Q.glow(()=>part(()=>ball(89,103,8.8,8.6,GN,{amb:.36,dif:.6,add:(p,q)=>q<-.3?.24:0}),{out:'#dff3e4'}),['#62e070','#2fb048'],[.4,.18]);for(const [x,y] of [[84,99],[85,98],[84,100]])put(x,y,'#ffffff');for(const [x,y] of [[88,104],[92,101],[90,107],[86,106]])put(x,y,GN[4]);Q.fist(89.4,86,LE,1,1.12);
  // the short cape and the wrapped neck
  part(()=>fill([[48,72],[38,77],[33.6,87],[40,91],[48,89],[58,95],[68,89],[77,91],[82.6,86],[78,77],[69,72]],C,folds(.5,[[46,75,38,88,1.6,.2],[52,78,52,90,1.4,-.2],[58,78,58,93,1.6,.18],[65,78,66,89,1.4,-.18],[70,75,79,87,1.5,.16]])));
  part(()=>fill([[45,42],[42,54],[42.6,66],[46.6,75],[54,79],[62,78.6],[68,74],[71,64],[71.6,52],[70,42]],C,folds((x,y)=>.24+S.lit(Q.cl((x-56)/16,-1,1)*.94,Q.cl((y-58)/20,-1,1)*.8,0,1)*.42,[[44,64,66,77,1.2,.2],[45,58,60,76,1,-.16]])));
  // the beak: a long curve to the right with a seam and stitches
  part(()=>fill([[52,51],[60,48.6],[68,50],[76,54.6],[83,61],[88,69],[89.6,76],[84,72.4],[76,69.6],[67,69],[58,69],[52,64]],BO,(x,y)=>{const m=54+(x-52)*.34;return .86-Q.cl((y-m)/16,-.1,.6)*.9-(x-60)*.003}));part(()=>line([[56,64],[68,63],[79,65.6],[87.6,73]],BO[1]),{out:null});for(const [x,y] of [[60,62],[66,61.6],[72,62.4],[78,64]]){put(x,y,BO[0]);put(x,y+3,BO[0])}put(80,64,BO[0]);
  part(()=>ball(55,57,5.4,5.2,GOLD,{amb:.24,dif:.6}));Q.glow(()=>part(()=>ball(55.2,57,3.8,3.6,GN,{amb:.5,dif:.5}),{out:null}),['#62e070'],[.3]);put(53,55,'#ffffff');put(54,55,'#ffffff');put(53,56,'#ffffff');
  part(()=>fill([[33,50],[40,53],[56,54],[73,51],[82,45.6],[82,42.6],[74,42],[56,46],[40,43],[33.4,46]],H,(x,y)=>.56-(y-42)*.03+(y<46?.16:0)));part(()=>fill([[42.6,46],[41,27],[50,25],[64,25],[73.6,27],[72.4,46],[57,48.6]],H,folds((x,y)=>.24+Q.cl((73-x)/34,0,1)*.34,[[47,28,48,42,2.6,.2]]),{sharp:1}));part(()=>fill([[42.6,39],[57,41.6],[72.6,39],[72.4,45.4],[57,48],[43,45.4]],LE,(x,y)=>.6-(y-39)*.04,{sharp:1}));part(()=>{for(let j=0;j<6;j++)for(let i=0;i<6;i++)if(!i||!j||i>4||j>4)put(54+i,41+j,GOLD[j?4:6])})},
/* hair that stands on end, blue goggles, the white coat, the coil gun held in both hands with lightning round it */
'villain/mad-scientist'(S,Q){const {part,fill,tube,ball,folds,line,put}=S,W=['#5a5c68','#80838f','#a6a9b2','#c8cacf','#e2e3e4','#f3f3f0','#ffffff'],GL=tones('#8a5a3e'),B=['#123a5c','#1e5f8e','#3a8cc4','#6ab8e6','#a8dcf8','#e4f6ff'],YE=['#6a4a10','#a87c18','#dcae28','#f8dc58','#fff6b0'],HA=['#3a3c46','#565a66','#767b87','#989da8','#b8bdc6','#d6dade','#f8fafb'];
  Q.clear({bg:[10,120],shade:'#38261d'});Q.bolt([[12,46],[20,52],[16,60],[22,66],[14,74],[20,82],[16,90],[24,96]]);Q.bolt([[20,82],[28,78]]);
  // the pack on his back, its hose
  part(()=>fill([[26,68],[42,68],[42,94],[27,92]],STEEL,(x,y)=>.4-(x-26)*.01));part(()=>ball(29,70,3.4,3.4,YE,{amb:.5,dif:.5}));part(()=>tube([[29,90,2],[24,102,2],[32,109,2],[46,106,2]],['#15161c','#262932','#434854','#6a7080'],{amb:.3,dif:.6}));
  const front=Q.coat(W,{y:124,w:3});Q.legs({c:'#443a44',b:'#26242c',bt:130,w:.5,toe:'#8d8a92'});Q.chest('#51607a',{k:.3});part(()=>fill([[53,73],[64,73],[61.4,82],[58.6,86],[55.6,82]],W,.8,{sharp:1}));part(()=>fill([[57,76],[60.6,76],[61,88],[58.8,92],[56.4,88]],tones('#2f4f8e'),(x,y)=>.66-(x-57)*.08));Q.belt('#26242c',STEEL,102);front();Q.lapels(W);part(()=>fill([[42,104],[49,104],[48.4,113],[41.4,112.4]],W,(x,y)=>y<106?.7:.52,{sharp:1}));for(const x of [68,70])part(()=>line([[x,84],[x,88]],x<69?'#d84a3a':'#3a7ac8'),{out:null});
  Q.arm([[74,79,5],[82,90,4.8],[84,86,4.4]],W,{amb:.16});
  // the gun: a blue body, brass coils, a point of light
  part(()=>fill([[46,90],[50,84],[68,78],[76,75],[79,82],[70,88],[54,95],[48,96]],B,(x,y)=>.72-((y-84)+(x-46)*.3)*.04));part(()=>line([[52,87],[72,80]],B[5]),{out:null});for(const [x,y] of [[56,89],[61,87],[66,85]])part(()=>ball(x,y,1.4,1.4,YE,{amb:.6,dif:.4}),{out:null});for(let i=0;i<5;i++){const x=78+i*3.6,y=77.4-i*2.9;part(()=>ball(x,y,2.2,6.4-i*.5,YE,{rot:-.55,amb:.3,dif:.7}))}part(()=>tube([[94,65,2],[97.6,62,1.6]],STEEL,{amb:.3,dif:.6}));
  Q.glow(()=>part(()=>{for(let a=0;a<12;a++){const r=a%2?3:7;line([[99,60],[99+Math.cos(a*.5236)*r,60+Math.sin(a*.5236)*r]],a%2?'#fff6b0':'#ffd23c',{sharp:1})}ball(99,60,2.6,2.6,['#fff6b0','#ffffff'],{amb:.8,dif:.4})},{out:null}),['#ffd23c','#f0901c'],[.6,.28]);
  Q.bolt([[80,68],[84,60],[81,54],[88,48],[86,42]]);Q.bolt([[92,76],[97,84],[92,92],[99,100],[95,110]]);Q.bolt([[96,82],[103,88],[101,94]]);
  Q.arm([[43,79,5.8],[36.6,91,5.4],[45,98,4.6]],W);part(()=>tube([[40.6,96.4,4.8],[48,98.4,4.4]],GL,{amb:.2,dif:.6}));Q.fist(53.4,97,GL,1,1.1);Q.fist(79.6,85.6,GL,1,1.1);
  part(()=>fill([[50,69],[43,71],[43,78],[48,83],[54,80]],W,folds(.5,[[45,71,51,80,1.2,.18]]),{sharp:1}));part(()=>fill([[67,69],[73.6,71],[74,78],[69,83],[63.6,80]],W,folds(.38,[[71,71,66,80,1.2,.14]]),{sharp:1}));
  Q.hair([[47,60],[42,66],[42,60],[35,61],[39,55],[32,52],[38,49],[33,43],[40,42],[38,35],[44,37],[46,30],[60,30],[74,40],[76,52],[72,62],[69,50],[48,50]],HA,[[38,44,46,54,1.3,.2],[36,53,46,57,1.1,-.2]],{sharp:1});
  Q.face({look:0,mouth:'grin',brow:'#767b87',brows:'sharp',browUp:-2.6,shade:[[45,42],[45,50],[52,47],[62,47],[72,50],[72,42]],shadeK:.3,paint:K=>{for(const [x,y] of [[53,48],[54,48],[55,48],[56,48],[63,48],[64,48],[65,48],[50,64],[51,65],[68,64],[67,65]])put(x,y,K[3])}});Q.goggles(B,'#5a3e28');
  Q.hair([[45,56],[40,52],[42,47],[35,45],[41,40],[36,35],[44,34],[42,27.6],[50,30],[52,24.6],[57,28.6],[62,24.4],[65,29],[72,26.4],[71.6,32],[78.6,33],[75,38.4],[80,44],[74.4,46],[75,54],[71,52],[70.4,46],[66,43.6],[61,45.6],[56,43],[51,46],[48,50],[47.6,55]],HA,[[46,48,50,31,1.3,.24],[51,44,56,28,1.2,-.24],[56,43,61,27,1.3,.24],[62,44,67,29,1.2,-.22],[67,43,73,34,1.3,.22],[42,48,43,36,1,-.16]],{sharp:1})},
/* horns the colour of embers on a black helm, plate with burning edges, fire on both shoulders, the burning sword */
'villain/demon-knight'(S,Q){const {part,fill,tube,ball,folds,line,put}=S,I=['#0f0e13','#1b1a21','#2b2a33','#3e3d48','#565562','#777685','#a9a8b4'],O=['#4a1608','#8a2c0c','#d0541a','#f58430','#ffb45a','#ffdc94','#fff4cc'],HN=['#3a1a12','#6a3018','#9c4c1e','#cc7430','#eaa052','#f8cc88','#fdeec4'];
  Q.clear({bg:[90,56],shade:'#22060c'});
  Q.legs({c:I,b:I,bt:122,f:1.12,pat:(u,nx,ny,x,y)=>y===107||y===111?-.16:0,knee:(x,y)=>Q.plateS(x,y,6.2,5.4,I,O),trim:O,toe:O});
  part(()=>fill([[52,99],[66,99],[67,114],[64,126],[60,119],[57,127],[53.6,118],[50.6,110]],['#260a0c','#481014','#74191c','#a02a24'],folds(.5,[[56,101,55,122,1.3,.22],[62,101,63,122,1.2,-.2]]),{sharp:1}));for(const p of [[[44.6,99],[53,99],[51,113],[42,108]],[[65,99],[72,99],[75,108],[67,113]]]){part(()=>fill(p,I,(x,y)=>.66-(y-99)*.03-(x-44)*.008,{sharp:1}));part(()=>line([p[3],p[2]],O[3]),{out:null})}
  Q.chest(I,{a:.14,d:.68,k:1.3});for(const p of [[[45,75],[52,79.6],[58.4,78],[65,79.6],[72,75]],[[45.6,90],[52,87.6],[58.4,92],[65,87.6],[71.6,90]]])part(()=>line(p,(x)=>O[x%3?3:4]),{out:null});for(const p of [[[52,82],[55,85],[52,87]],[[65,82],[62,85],[65,87]],[[58,95],[59,98]]])part(()=>line(p,O[4]),{out:null});Q.belt(I,O,100);
  Q.arm([[41,79,5.8],[35,91,5.4],[33.6,101,4.8]],I,{hard:1,add:u=>u>.46&&u<.52?-.2:0});Q.plateS(34.6,93,5.8,5.8,I,O);Q.arm([[75,79,5.4],[81.6,91,5],[83,103,4.5]],I,{amb:.1,hard:1});Q.plateS(82,93,5.4,5.6,I,O);Q.fist(83,108.6,I,1,1.12);
  Q.plateS(37.6,74.6,10.6,9.4,I,O,-.2);Q.plateS(78,74.6,9.2,8.6,I,O,.2);for(const [x,y,w,h,l] of [[33,68,11,19,-2],[41,66,8,12,1],[80,67.6,10,17,2],[73.6,67,6,9,-1]])Q.glow(()=>Q.fire(x,y,w,h,{lean:l}),['#ff7a24','#c83a18'],[.45,.2]);
  // horns, then the helm
  for(const d of [-1,1]){const x=d<0?45:72;part(()=>tube([[x,43,4.8],[x+d*6.4,41,4.6],[x+d*11,35,3.7],[x+d*10.6,28.6,2.5],[x+d*7,25.4,1.2]],HN,{amb:.24,dif:.64,add:u=>(u*13)%2<.44?-.16:0,ramps:u=>u<.3?['#2a1210','#48201a','#70341f','#97512a','#b86f3a']:HN}))}
  Q.helm(I,{trim:O,crest:I});part(()=>line([[62,30],[63,40],[62.6,47]],O[3]),{out:null});for(const p of [[[48,38],[51,43],[49,47]],[[69,37],[67.4,42],[70,46]],[[46,62],[50,66],[49,71]]])part(()=>line(p,O[2]),{out:null});Q.glow(()=>part(()=>{for(const [x,y] of [[53,53],[54,53],[55,54],[56,54],[69,53],[68,53],[67,54]])put(x,y,'#ffcf6a')},{out:null}),['#ff6a20'],[.6]);
  // the sword
  Q.glow(()=>{for(const [x,y,w,h] of [[54,113],[63,117],[72,121.6],[81,126],[90,130.6]].map(([x,y],i)=>[x,y,6+i%2*2,7+i*2]))Q.fire(x,y,w,h,{lean:-2,c:['#c83a18','#f58430','#ffd05c']});Q.blade([42,109],[99,137.6],8.8,['#8a2414','#c8441a','#ee7a24','#ffa838','#ffd66a'],{line:'#5a140c'});part(()=>{line([[45,110.8],[94,135]],'#fff0b0');line([[46,112.4],[90,134.4]],'#ffcf5c')},{out:null})},['#ff8a2c','#d8421a','#8a1c14'],[.6,.35,.15]);part(()=>line([[38.4,115],[45,102]],I[4]),{});part(()=>line([[39.4,115.6],[46,102.6]],O[3]),{});Q.pole([[22,99],[38,107.4]],1.9,I);part(()=>ball(21,98.4,2.8,2.8,O,{amb:.3,dif:.6}));Q.fist(33.6,106,I,1,1.14);
  Q.sparks([[26,46,1],[24,52],[86,48],[90,60,1],[29,56],[88,40],[76,54],[22,64]],['#ffb45a','#f58430'])},
/* a metal skull with one great red eye, rusted plates, shoulders like boilers, ribs of light, a fist and a claw */
'villain/mecha-tyrant'(S,Q){const {part,fill,tube,ball,folds,line,put}=S,I=['#121216','#212127','#343338','#4c4a4d','#686564','#8b8883','#c4c1b8'],RU=['#3a1a10','#63301a','#8f4c28','#b86a3c','#d8935e'],E=['#5a0a0c','#b0181a','#ff3a2c','#ff9c84','#fff0e8'];
  Q.clear({box:[5,23,106,142],bg:[90,48],shade:'#1e060c',free:(x,y)=>x>98&&y>60&&y<134});
  const rust=l=>part(()=>{for(const [x,y,r] of l)for(let j=-r;j<=r;j++)for(let i=-r;i<=r;i++){const h=Math.sin((x+i)*12.9+(y+j)*78.2)*43758.5,n=h-Math.floor(h);if(S.get(x+i,y+j)===null&&i*i+j*j<r*r*(.5+n*.7))put(x+i,y+j,RU[1+Math.floor(n*3)])}},{out:null});
  Q.legs({c:I,b:I,bt:121,f:1.36,w:1.4,toe:'#d4d1c8',pat:(u,nx,ny,x,y)=>y===107||y===108?-.24:0,bpat:(X,Y)=>Y===127?-.2:0,knee:(x,y)=>{part(()=>fill([[x-6.6,y-5],[x+6.6,y-5],[x+6,y+5],[x-6,y+5]],I,(X,Y)=>.86-(Y-y+5)*.05-(X-x+6)*.02,{sharp:1}));put(x-4,y-3,I[0]);put(x+4,y-3,I[0])}});
  part(()=>fill([[45,98],[72,98],[70,107],[63,109],[59,116],[54.6,109],[47,107]],I,(x,y)=>.64-(y-98)*.03,{sharp:1}));
  part(()=>fill([[44,70],[73,70],[78,78],[76,90],[71,101],[46,101],[41,90],[39,78]],I,Q.muscle(.16,.66,.9)));part(()=>fill([[52,86],[65.6,86],[64,100],[53.6,100]],['#0a0608','#1a0c0e'],.4,{sharp:1}));Q.glow(()=>part(()=>{for(const y of [88,91.6,95,98])line([[53.6,y],[59,y+.8],[64,y]],E[2])},{out:null}),['#ff3a2c','#a8181a'],[.5,.22]);
  part(()=>{for(const p of [[[58.6,71],[58.6,86]],[[41,80],[51,84],[52,92]],[[76,80],[67,84],[65.6,92]],[[44,94],[52,95]],[[66,95],[73,94]]])line(p,I[0],{sharp:1})},{out:null});for(const [x,y] of [[44,75],[72,75],[43,86],[74,86],[48,98],[69,98]]){put(x,y,I[0]);put(x-1,y-1,I[6])}
  // hoses, the near arm and its fist
  part(()=>tube([[28,80,1.8],[20,84,1.8],[18,94,1.8],[24,100,1.8]],['#101014','#24242a','#3c3c44','#5a5a62'],{amb:.3,dif:.6}));Q.arm([[34,80,7],[28.6,91,6.6],[28,98,6.4]],I,{hard:1});part(()=>fill([[20,92],[36.6,92],[37,107],[21,107]],I,(x,y)=>.8-(x-20)*.03+((y-92)%5<1?-.22:0),{sharp:1}));Q.glow(()=>part(()=>fill([[23,96],[27,96],[27,101],[23,101]],E,.6,{sharp:1})),['#ff3a2c'],[.3]);Q.fist(29,113,I,-1,1.6);
  // the claw
  Q.arm([[82,80,6.6],[88,91,6],[92,99,5.4]],I,{amb:.1,hard:1});Q.glow(()=>{part(()=>tube([[92,101,4.4],[88,108,3.6],[86,116,2.8],[90,123,1.4]],I,{amb:.24,dif:.7}));part(()=>tube([[94,100,4.4],[101,104,3.6],[104.6,112,2.8],[101,121,1.4]],I,{amb:.2,dif:.7}));part(()=>ball(95,106,5,5,I,{amb:.2,dif:.7}));part(()=>ball(95.4,106.4,3.2,3.2,E,{amb:.7,dif:.4}),{out:E[0]})},['#ff4038','#c0202a'],[.75,.3],(x,y)=>x<106);
  // shoulders: great round plates with spikes, a stack that smokes
  part(()=>tube([[33,64,4.4],[31,52,4.2],[32,44,4.6]],I,{amb:.2,dif:.7,add:u=>(u*7)%2<.4?-.18:0}));for(const [x,y,r,k] of [[32,38,4,.5],[36,33,3.4,.4],[41,30,2.6,.3]])for(let j=-5;j<=5;j++)for(let i=-5;i<=5;i++)if(i*i+j*j<r*r)Q.tint(x+i,y+j,'#5a4a50',k);
  for(const p of [[[80,62],[82,49],[86,61]],[[87,63],[91,51],[93,65]]])part(()=>fill(p,I,(x)=>.92-(x-p[0][0])*.08,{sharp:1}));Q.plateS(28.4,73,15,13.4,I,RU,-.1);Q.plateS(87.4,73,13,12.4,I,RU,.1);part(()=>{line([[15,70],[28,66],[42,70]],I[0]);line([[28,60],[28,66]],I[0]);line([[76,70],[88,66],[99,71]],I[0])},{out:null});rust([[22,75,5],[34,80,4],[84,72,4],[92,78,4],[48,76,3],[69,88,3],[50,104,3],[66,103,2],[44,112,3],[70,110,3],[43,126,3],[72,128,3]]);for(const [x,y] of [[19,70],[24,64],[33,63],[80,66],[91,65],[96,72]])put(x,y,I[6]);
  // the skull
  part(()=>fill([[50,66],[69,66],[70,74],[59,78],[49,74]],I,.24));part(()=>fill([[60,33],[51,34.6],[45.6,41],[44.6,51],[46,59],[49.6,63],[50,72],[55,76.6],[65,76.6],[69.4,72],[70,63],[72.6,58],[73.6,49],[72,40.6],[67,35]],I,(x,y)=>{let v=.16+S.lit(Q.cl((x-58)/15.6,-1,1)*.94,Q.cl((y-50)/22,-1,1)*.85,0,1)*.7;if(Math.abs(x-60)<.7&&y<48)v-=.16;if(y===48||y===49&&x<50)v-=.14;return v}));
  part(()=>fill([[48.6,53],[56.6,54],[56.6,60],[49.6,60]],['#0a0608','#180a0c'],.4,{sharp:1}));part(()=>ball(66,56,6.2,6,I,{amb:.2,dif:.7}));Q.glow(()=>{part(()=>ball(66.2,56,4.4,4.2,E,{amb:.52,dif:.5}),{out:E[0]});part(()=>ball(53,57,2,1.7,E,{amb:.6,dif:.4}),{out:null})},['#ff3a2c','#c0201c'],[.55,.25]);put(64,54,'#ffffff');put(65,54,'#ffffff');
  part(()=>fill([[58.6,61],[61.4,61],[62,64.6],[58,64.6]],'#0a0608',.3,{sharp:1}),{out:null});part(()=>fill([[51.6,67],[68,67],[67,73.4],[53,73.4]],['#0a0608'],.3,{sharp:1}));part(()=>{for(let i=0;i<5;i++)for(let y=68;y<73;y++)if(y!==70)for(let k=0;k<2;k++)put(53+i*3+k,y,I[k?5:6])},{out:null});for(const [x,y] of [[49,64],[70,64],[48,44],[70,43]])put(x,y,I[0]);rust([[50,40,2],[68,70,2]])},
/* the hood edged with fur, brown skin and eyes like ice, the long white beard, the wide robe, the staff of ice, cut stones in the air */
'villain/ice-archmage'(S,Q){const {part,fill,tube,ball,folds,line,put}=S,C=['#12305e','#1f4c86','#3370b0','#5296d0','#7cb8e6','#aad8f6','#e0f6ff'],W=['#4f7fae','#7ba8cf','#a8cde6','#cfe7f5','#eaf6fc','#fbfeff','#ffffff'],N=['#0f2148','#1a3468','#284c8e','#3a68b0'],IC=['#2a78b8','#4aa6de','#7cd0f4','#b4ecff','#e4faff','#ffffff','#ffffff'],SK=MSK.brown;
  Q.wipe([[[6,68],[8,56],[14,58],[18,44],[26,46],[30,60],[34,40],[44,33],[60,33],[72,44],[76,62],[82,60],[80,52],[82,38],[98,38],[104,54],[96,76],[96,142],[14,142],[16,110],[12,92],[12,82],[24,84],[30,68],[18,80]]],{ground:[56,139,34,3.6,'#1e4478'],dark:150});
  for(let i=0;i<46;i++){const x=8+(i*37)%96,y=28+(i*53)%108;Q.tint(x,y,'#eaf8ff',.35+(i%3)*.16)}
  for(const [x,y,w,h] of [[24,48,4,8.6],[12,60,4,9],[25,68,3.4,7.4],[14,82,2.6,5.4],[78,46,2.8,6]])Q.gem(x,y,w,h,IC,{out:'#1c5a94',glow:['#d4f4ff','#9adcf8','#74bce8'],k:[.7,.4,.18]});
  for(const x of [48,68])part(()=>fill([[x-7,133],[x+6,133],[x+8,139.4],[x-9,139.4]],N,(X,Y)=>.7-(Y-133)*.06,{sharp:1}));
  // the robe: wide, its front panel darker
  part(()=>fill([[44,76],[37,90],[30,110],[22,130],[28,137],[38,134],[48,138],[58,135],[68,138],[78,134],[88,137],[93,130],[85,110],[78,90],[72,76]],C,folds(.44,[[44,86,30,134,2,.26],[47,92,40,134,1.4,-.24],[51,96,48,134,1.6,.2],[70,90,80,133,1.8,.18],[67,94,70,134,1.3,-.22],[74,88,88,130,1.4,-.14]])));part(()=>fill([[53,88],[64,88],[69,134],[58.6,136.6],[48,134]],N,folds(.5,[[56,92,53,132,1.4,.2],[61,92,63,132,1.4,-.18]])));for(const p of [[[53,88],[50,110],[46.6,134]],[[64.4,88],[67,110],[70,134]]])part(()=>tube(p.map(([x,y])=>[x,y,1.9]),W,{amb:.4,dif:.5,add:(u,nx,ny,x,y)=>(x*3+y)%4?0:-.16}),{out:'#1f4c86'});
  part(()=>{const I=S.inside([[21,129],[28,137.6],[38,134.6],[48,138.6],[58,135.6],[68,138.6],[78,134.6],[88,137.6],[94,129],[88,131],[78,129],[68,133],[58,130.6],[48,133],[38,129],[28,131]],{sharp:1});S.each(I,(x,y)=>put(x,y,W[(x*3+y*5)%5<2?3:5]))},{out:'#1f4c86'});part(()=>line([[51,100],[58.6,102],[66,100]],W[4]),{});
  // sleeves like bells, an open hand to the stones, the other on the staff
  part(()=>fill([[42,78],[34,82],[24,90],[18,100],[22,114],[30,112],[38,102],[46,92]],C,folds(.5,[[40,82,24,110,1.7,.24],[43,88,30,108,1.2,-.2]])));part(()=>fill([[17,98],[24,92],[30,98],[31,109],[22,115],[17,108]],N,(x,y)=>.5-(y-92)*.02),{out:W[4]});Q.palm(19,96,SK,-1);
  Q.pole([[93,64],[91,100],[90,138]],1.8,IC);
  part(()=>fill([[73,78],[80,84],[88,92],[96,98],[93,112],[86,112],[78,102],[70,92]],C,folds(.4,[[75,82,90,110,1.6,.22],[72,88,84,108,1.2,-.18]])));part(()=>fill([[88,94],[96,96],[97,106],[92,113],[86,111],[85,101]],N,.4),{out:W[4]});Q.fist(91.6,94,SK,1,1.1);
  Q.glow(()=>{for(const [p,v] of [[[[90,64],[84,58],[82,49],[87,55],[91,61]],.8],[[[95,64],[101,58],[103.6,49],[99,55],[94,61]],.5],[[[89,63],[88,50],[93,36],[98,50],[97,63]],.9]])part(()=>fill(p,IC,(x,y)=>v-(x>93?.3:0),{sharp:1}),{out:'#1c5a94'})},['#d4f4ff','#9adcf8','#74bce8'],[.7,.4,.18]);part(()=>line([[93,40],[92,60]],'#ffffff'),{out:null});
  // the collar of fur, the hood, the face
  part(()=>fill([[60,31],[51,30],[43,31.6],[33,38],[38.6,40.4],[36.6,48],[36.4,58],[39,69],[44,77],[52,80],[66,80],[74,75.6],[78,66],[78.6,52],[75.4,39.6],[69,33]],C,folds((x,y)=>.24+S.lit(Q.cl((x-57)/22,-1,1)*.9,Q.cl((y-54)/27,-1,1)*.9,0,1)*.52,[[44,38,40,62,1.6,.16],[50,34,43,50,1.3,-.14],[62,32,74,46,1.4,.12]])));
  part(()=>{Q.ring(59.4,57,12.6,19,(x,y)=>{for(const [a,b] of [[0,0],[1,0],[0,1],[1,1],[-1,0]])put(x+a,y+b,W[((x*7+y*5+a*3)%5)<2?3:5])})},{out:'#1f4c86'});part(()=>fill([[59,40],[51,43],[47.6,50],[47,60],[49,69],[59,75],[69,69],[71.6,59],[71,49],[67,42.6]],'#16224a',.3),{out:null});
  Q.face({skin:SK,ear:0,eye:['#1a78b8','#5cd0ff','#d8f8ff'],pal:{W:'#c8f2ff',w:'#8ad8f8',P:'#2ca0e0'},brow:'#e6f0f6',brows:'sharp',browUp:-.4,mouth:0,shade:[[45,42],[45,55],[52,51],[62,51],[72,55],[72,42]],shadeCol:'#1a2c5a',shadeK:.5});
  part(()=>fill([[46.6,62],[51,66],[56,65],[60.6,63.4],[65,65],[69.6,62],[71,68],[69,78],[66,88],[62,97],[59.4,103],[56,96],[51.6,88],[48,78],[46,68]],W,folds(.52,[[50,68,56,94,1.2,.18],[54,68,58,99,1,-.24],[58,68,59.4,101,1.2,.16],[62,68,61.6,98,1,-.24],[66,68,64,92,1.2,.12]]),{sharp:1}),{out:'#3a628e'});part(()=>line([[56,68.6],[60,68],[65,68.6]],'#5a7ea4'),{out:null});
  part(()=>{const I=S.inside([[36,76],[45,72],[50,79],[47,88],[38,90],[32,84]],{sharp:1}),J=S.inside([[79,76],[72,72],[67,79],[70,88],[79,90],[84,84]],{sharp:1});for(const K of [I,J])S.each(K,(x,y)=>put(x,y,W[(x*5+y*3)%7<3?3:(x+y)%4?5:4]))},{out:'#1f4c86'})},
/* the horned skull with its red mark, black fur, a bare chest with bones on a string, a skull at the belt, bare feet, the staff that burns */
'villain/ash-shaman'(S,Q){const {part,fill,tube,ball,folds,line,put}=S,SK=['#3a1c14','#5c2e1f','#7e452d','#9f5e3e','#bd7a52','#d59a6e','#ecc096'],FU=['#121113','#1f1d20','#302d30','#454145','#5f5a5d','#807a7b','#aba5a4'],BO=['#5a4c3c','#8d7c62','#bfae8e','#e2d6b8','#f6efda','#fffdf2','#ffffff'],RD=['#3a0a0a','#66120e','#9a2016','#c83a22','#ea6a40'],BR=['#1c1311','#33221b','#503628','#6f4d38','#92694d'];
  Q.wipe([[[28,52],[32,40],[34,34],[46,42],[64,42],[68,34],[74,38],[72,52],[80,64],[84,52],[90,48],[98,54],[94,70],[98,88],[88,100],[86,140],[24,142],[28,124],[22,112],[20,92],[24,70]]],{ground:[57,139,31,3.4,'#2a201e'],dark:110});
  // embers and smoke behind him
  for(const [x,y,w,h] of [[30,70,10,20],[82,74,8,16],[24,104,7,15]])Q.fire(x,y,w,h,{c:['#8a2a14','#d8541c','#ff9a34'],lean:2});
  // legs: ragged trousers, bare feet
  for(const [x,d,a] of [[70.6,1,.1],[45.6,-1,.18]]){part(()=>{tube([[x-d*.6,116,4.4],[x,125,3.5],[x,134,3.2]],SK,{amb:a+.08,dif:.6});fill([[x-3.6*d,133],[x+3*d,133],[x+7*d,137],[x+7.4*d,139.6],[x-4*d,139.6]],SK,(X,Y)=>a+.5-(Y-133)*.05,{sharp:1});for(let i=0;i<3;i++)put(x+d*(3.4+i*1.6),139,SK[1])});part(()=>tube([[x-d*7.6,101,6.4],[x-d*1.6,113,6],[x-d*.6,121,5.2]],['#241f1b','#3d352c','#5a5042','#7b6f5c','#9d917b'],{amb:a,dif:.56,add:(u,nx)=>Math.sin((u*9+nx)*3)*.1}));part(()=>line([[x-5,122],[x-2,120.6],[x+1,122.4],[x+5,121]],BR[3]),{})}
  Q.chest(SK,{a:.2,d:.58,k:1.6});for(const p of [[[50,80],[54,83],[50,86]],[[67,79],[63,82],[67,85]]])part(()=>line(p,'#c83a22'),{out:null});
  // the cloth, the belt of fur, its skull
  part(()=>fill([[52,103],[66,103],[67.6,116],[65,131],[62,122],[59,134],[56,122],[52,128],[50.6,114]],RD,folds(.54,[[55,106,54.6,124,1.3,.22],[59,106,59,130,1.1,-.24],[63,106,64,126,1.3,.2]]),{sharp:1}));Q.fur([[44,98],[72,98],[74,107],[68,110],[59,106],[50,110],[42.6,107]],FU,{v:.6});part(()=>{ball(59,103,5,4.8,BO,{amb:.36,dif:.6});fill([[56,106],[62.4,106],[61.6,110.4],[56.8,110.4]],BO,.62,{sharp:1})});for(const [x,y] of [[56,103],[57,103],[56,104],[57,104],[61,103],[62,103],[61,104],[62,104],[59,106],[58,109],[60,109]])put(x,y,'#1a1010');
  // the staff: twisted wood, a cage of roots with fire in it
  Q.pole([[88,70],[87,100],[84.6,139]],1.8,BR,{add:u=>Math.sin(u*40)*.14});Q.glow(()=>Q.fire(88.4,66,13,22,{lean:1}),['#ff8a2c','#d8421a','#8a2414'],[.6,.35,.15]);for(const p of [[[87,72],[81.6,65],[82,56],[86,50]],[[89,72],[95.6,65],[95,56],[91,50]],[[88,72],[89,64]]])part(()=>tube(p.map(([x,y],i)=>[x,y,1.9-i*.3]),BR,{amb:.26,dif:.6}));part(()=>line([[90,78],[95,84],[94,92]],BO[2]),{});part(()=>ball(94,93,1.8,2.4,BO,{amb:.4,dif:.5}));
  Q.arm([[41,79,6.2],[32,91,5.8],[29,102,4.8]],SK,{amb:.2});part(()=>tube([[30.4,96,5.6],[29.4,101,5.2]],BR,{amb:.24,dif:.6,add:u=>u<.5?.1:-.06}));Q.fist(28.4,107,SK,-1,1.14);Q.arm([[75,79,5.8],[82,90,5.2],[86.6,92,4.6]],SK,{amb:.15});Q.fist(87.4,91,SK,1,1.1);
  // the string of teeth, the fur collar
  part(()=>line([[46,76],[52,83],[59,85.6],[66,83],[71,76]],BR[3]),{out:null});for(const [x,y] of [[49,81],[54,85],[59,87],[64,85],[69,81]])part(()=>fill([[x-1.4,y-1.6],[x+1.6,y-1.6],[x+.2,y+4]],BO,(X)=>.86-(X-x+1)*.14,{sharp:1}));
  Q.fur([[50,64],[40,62],[30,66],[25,76],[27,86],[33,83],[36,89],[41,83],[46,86],[50,78]],FU,{v:.3});Q.fur([[66,64],[76,62],[85,66],[89,76],[86,85],[80,82],[76,87],[71,81],[67,83],[65,76]],FU,{v:-.2,d:-1});
  Q.hair([[46,44],[41,48],[38,60],[36,74],[41,72],[43,80],[48,74],[70,74],[74,80],[76,72],[81,74],[78,58],[74,46],[60,40]],'#241c1c',[[42,50,40,74,1.4,.2],[75,50,77,74,1.4,.16]],{sharp:1});
  for(const d of [-1,1]){const x=d<0?46:71;part(()=>tube([[x,45,4],[x+d*7,44,4],[x+d*12,38,3.1],[x+d*12,31,2],[x+d*9,27,.9]],['#1c1614','#332a26','#4e433c','#6f6156','#978879'],{amb:.24,dif:.64,add:u=>(u*15)%2<.4?-.18:0}))}
  // the skull he wears
  part(()=>fill([[59,38],[50,40],[45.6,47],[45.6,56],[48,62],[50.6,64],[51,72],[54,71.6],[55,75],[58,73],[60,76],[62.6,73],[65,75],[66.6,71],[69,71.6],[69,63.6],[71.6,61],[73,54],[72.4,46],[68,40]],BO,(x,y)=>.34+S.lit(Q.cl((x-58)/15,-1,1)*.92,Q.cl((y-54)/20,-1,1)*.8,0,1)*.6));
  part(()=>{fill([[48.6,53],[55,52],[57.6,56],[56,61],[50.6,61.4],[48,58]],'#120608',.3);fill([[62,56],[64,52],[70,53],[71,57.6],[69,61.4],[63.6,61]],'#120608',.3)},{out:BO[1]});Q.glow(()=>part(()=>{ball(53.4,57.2,2.2,1.8,['#b0181a','#ff3a2c','#ffc0a0'],{amb:.5,dif:.6});ball(66.6,57.2,2,1.8,['#b0181a','#ff3a2c','#ffc0a0'],{amb:.5,dif:.6})},{out:null}),['#ff3a2c'],[.5]);
  part(()=>fill([[59,61],[61,61],[62.6,65.6],[60,64.6],[57.6,65.6]],'#120608',.3,{sharp:1}),{out:null});for(const x of [53,56,59,62,65])part(()=>line([[x,68],[x,72]],BO[1]),{out:null});for(const p of [[[60,41],[58,45],[62,48],[59,52]],[[55,45],[52,48]],[[65,44],[67,48]]])part(()=>line(p,'#c02a1c'),{out:null});
  Q.sparks([[18,60,1],[22,72],[14,84,1],[78,42],[98,46],[100,78,1],[34,30],[66,32,1],[92,110],[18,112]],['#ffb45a','#f56a24'])},
/* the dark helm with cracks of light, runes that glow on breast and shoulder, the hammer over his shoulder, the anvil in front with fire on it */
'villain/soul-forger'(S,Q){const {part,fill,tube,ball,folds,line,put}=S,I=['#100d10','#1d191d','#2d282d','#423b40','#5a5258','#7c7277','#aca1a2'],O=['#5a1a08','#a03a0c','#e0681c','#ff9a34','#ffc85c','#ffe89a','#fff8dc'],LE=['#2a120c','#4a2214','#6e3820','#935130','#b87148'];
  Q.clear({bg:[74,30],shade:'#3a1408'});const rune=l=>Q.glow(()=>part(()=>{for(const p of l)line(p,(x,y)=>(x+y)%4?O[4]:O[5])},{out:null}),['#ff8a24','#d0501a'],[.6,.28]);
  Q.legs({c:I,b:I,bt:121,f:1.16,toe:O,pat:(u,nx,ny,x,y)=>y===110?-.18:0,knee:(x,y)=>Q.plateS(x,y,6.2,5.6,I,O),trim:O});
  Q.chest(I,{pts:[[45,71],[40.6,76],[40,87],[43,96],[45,102],[72,102],[74.6,96],[77,87],[76.6,76],[72,71],[63,70],[53.6,70]],a:.16,d:.66,k:1.4});
  // the apron
  part(()=>fill([[46,98],[71,98],[73,112],[74,126],[66,130],[58,127],[50,130],[43,126],[44,112]],LE,folds(.5,[[49,100,47,126,1.6,.2],[54,102,53,126,1.2,-.18],[62,100,62,126,1.8,.14],[68,100,70,126,1.3,-.16]])));Q.belt(I,O,99);part(()=>line([[46,125],[58,123.6],[72,125]],LE[4]),{out:null});
  rune([[[48,80],[51,77],[55,80],[52,84],[48,80]],[[62,80],[65,77],[69,80],[66,84],[62,80]],[[58.6,76],[58.6,86]],[[53,90],[58.6,87.6],[64,90],[62,94],[55,94],[53,90]],[[56,92],[61,92]]]);
  // the hammer over the shoulder, held by the far hand
  Q.pole([[30,45],[60,57],[97,74]],2.1,['#241a18','#3f302b','#62504a','#8a766d']);Q.glow(()=>part(()=>fill([[20.6,50],[27.4,28],[44.4,33],[38,55]],I,(x,y)=>.7-(x-20)*.016-(y-26)*.006,{sharp:1}),{out:O[3]}),['#ff8a24','#d0501a'],[.5,.2]);for(const p of [[[25.4,30],[27.6,24.6],[46.4,30],[44.6,35.4]],[[18.6,50],[20.6,45.4],[39.4,51],[37.6,56.4]]])part(()=>fill(p,I,(x,y)=>.86-(x-p[0][0])*.022,{sharp:1}),{out:O[3]});rune([[[29,38],[33,34],[37,38],[35,45],[30,44],[29,38]]]);
  Q.arm([[76,79,6.2],[88,86,5.8],[86,74,5]],I,{amb:.1,hard:1});part(()=>line([[82,87],[88,88]],O[3]),{out:null});Q.fist(85,68,I,1,1.3);
  // the near arm, resting on the long tongs
  Q.pole([[10,111],[40,113.6]],1.7,I);part(()=>ball(9.6,111,2.8,3.2,I,{amb:.3,dif:.6}));Q.arm([[39,80,6.4],[29,92,6],[29.6,103,5.2]],I,{hard:1});Q.plateS(28.6,94,5.8,6.4,I,O);Q.fist(30.6,109,I,1,1.3);Q.plateS(34,75,12,10.6,I,O,-.15);rune([[[30,70],[34,74],[38,70]],[[34,70],[34,81]],[[30,78],[38,77]]]);
  // the helm, cracked with light
  Q.helm(I,{trim:O,crest:I,in:'#120608'});for(const p of [[[47,37],[51,42],[48,46]],[[54,33],[56,39],[53,44]],[[70,38],[67,43],[70,47]],[[46,62],[50,65],[47,70],[52,73]],[[70,62],[68.6,67],[71,69]]])rune([p]);rune([[[62.4,31],[63,38],[62,45]]]);Q.glow(()=>part(()=>{for(const [x,y] of [[53,53],[54,53],[55,53],[55,54],[68,53],[69,53],[67,54],[68,54]])put(x,y,'#ffe89a')},{out:null}),['#ff8a24'],[.7]);
  // the anvil, and the fire on it
  part(()=>fill([[52,112],[104,112],[104,117],[96,121],[90,124],[88,130],[95,136],[96,139.6],[62,139.6],[63,136],[70,130],[68,124],[60,121]],['#1c1c26','#2e2e3a','#454554','#626274','#8a8a9c'],(x,y)=>(y<115?.86:.56-(y-115)*.014)-(x>82?.16:0),{sharp:1}));part(()=>line([[53,112.6],[103,112.6]],'#c8b8b0',{sharp:1}),{out:null});part(()=>line([[54,117],[62,121],[69,125],[69,130]],O[2]),{out:null});part(()=>fill([[72,139],[74,135],[84,135],[86,139]],'#1c1c26',.3,{sharp:1}),{out:null});
  Q.glow(()=>{part(()=>fill([[66,110],[96,110],[95,112.6],[67,112.6]],O,.86,{sharp:1}),{out:null});Q.fire(80,111,24,24,{c:['#e0681c','#ff9a34','#ffd86c','#fff8dc'],lean:4});Q.fire(92,111,9,12,{c:['#e0681c','#ff9a34','#ffd86c'],lean:2})},['#ffc85c','#ff8a24','#d0501a'],[.6,.35,.15],(x,y)=>x<106);Q.sparks([[72,82,2],[90,80,1],[98,86,2],[84,76],[100,96,1],[68,94],[95,74],[78,72,1]],['#ffe89a','#ffc85c'])},
/* the dark hood edged in violet light, a face of light and nothing else, the square on the chest, panels of code in the air */
'villain/cyber-priest'(S,Q){const {part,fill,tube,ball,folds,line,put}=S,C=['#0a0b10','#14151d','#20222c','#2f323d','#434753','#5e6370','#8d929e'],M=['#4a1450','#8a24a0','#d84ae8','#f69cff'],CY=['#0a4a50','#149098','#36e0dc','#a4fff6','#ffffff'];
  Q.clear({bg:[96,130],shade:'#161a24',free:(x,y)=>y<60&&x<88&&x>22});Q.suit(Q.HEART,88,27);const ln=(p,c=CY[2],k=['#1fb0b0'],w=[.28])=>Q.glow(()=>part(()=>{for(const l of p)line(l,c,{sharp:1})},{out:null}),k,w);
  // panels, digits
  for(const [x,y,w,h,s] of [[8,62,21,22,1],[78,50,23,24,5]]){for(let j=0;j<h;j++)for(let i=0;i<w;i++)Q.tint(x+i,y+j,'#1a8a92',.2);ln([[[x,y],[x+w,y],[x+w,y+h],[x,y+h],[x,y]]]);for(let j=0;j<5;j++){const q=Math.sin((j+s)*7.3)*.5+.5;ln([[[x+3,y+4+j*3.8],[x+5+q*(w-9),y+4+j*3.8]]],CY[j%2?2:1],['#1fb0b0'],[.12])}}
  const D={0:['111','101','101','101','111'],1:['010','110','010','010','111']},num=(x,y,t)=>{part(()=>[...t].forEach((c,i)=>D[c].forEach((r,j)=>[...r].forEach((v,k)=>{if(v==='1')put(x+i*4+k,y+j,CY[(i+j)%3?2:1])}))),{out:null})};num(12,46,'101');num(9,100,'0110');num(10,108,'010');num(80,38,'0011');num(82,106,'1010');num(86,118,'101');num(33,28,'01');num(97,84,'01');
  // the coat, open over a straight robe, its edges lines of light
  const front=Q.coat(C,{y:130,w:5});Q.legs({c:C,b:C,bt:130,w:.4,f:.96});for(const [x,d] of [[46.4,-1],[69.4,1]])ln([[[x-4*d,136],[x+7*d,137.6]]],M[2],['#d84ae8'],[.3]);
  Q.chest(C,{k:.4,a:.16,d:.5});part(()=>fill([[52,100],[66,100],[67,120],[59,124],[50.6,120]],C,folds(.4,[[56,102,55,120,1.2,.16],[62,102,63,120,1.2,-.14]])));front();
  const VI=(p)=>Q.glow(()=>part(()=>line(p,(x,y)=>(x*3+y)%7?M[2]:M[3]),{out:null}),['#d84ae8','#8a24a0'],[.36,.14]);VI([[52,77],[51.6,90],[52,104],[50.6,118],[49,130]]);VI([[65,77],[65,90],[64.8,104],[66,118],[67.8,130]]);VI([[33.6,129],[42,131.6],[49,130]]);VI([[67.8,130],[75,131.6],[82.6,129]]);
  for(const p of [[[44,112],[41,118],[45,118],[42,126]],[[72,110],[75,114],[73,120],[77,125]]])ln([p],CY[2]);
  // the square of light on the chest
  Q.glow(()=>part(()=>{line([[54,84],[63,84],[63,93],[54,93],[54,84]],CY[2],{sharp:1});fill([[57,87],[61,87],[61,91],[57,91]],CY,.9,{sharp:1})},{out:C[0]}),['#36e0dc','#149098'],[.45,.2]);
  // sleeves, and hands made of light
  Q.arm([[43,79,5.8],[34,91,6],[30,100,6.4]],C);part(()=>fill([[23.6,98],[35.6,102],[34,107],[22.6,102.6]],'#0a0b10',.3,{sharp:1}),{out:M[2]});Q.arm([[74,79,5.4],[82,90,5.6],[90,92,6]],C,{amb:.13});part(()=>fill([[89.6,85.6],[94,88],[93,98.6],[88.6,97]],'#0a0b10',.3,{sharp:1}),{out:M[2]});
  Q.glow(()=>{Q.palm(25.4,104.6,CY.concat(CY.slice(-2)),-1);Q.palm(97,91,CY.concat(CY.slice(-2)),1)},['#36e0dc'],[.35]);
  part(()=>fill([[47,72],[37,78],[41,86],[52,89],[59,83],[66,89],[76,86],[80,78],[70,72]],C,folds(.5,[[44,76,54,86,1.4,.18],[73,76,64,86,1.4,.14]]),{sharp:1}));VI([[37,78],[41,86],[52,89],[59,83],[66,89],[76,86],[80,78]]);
  Q.hood(C,{in:'#06070c'});VI([[59,37.4],[50.4,40.4],[46.4,48],[46,58],[48.4,66.6],[54,72.4],[62,73],[68.6,68.6],[72.2,60],[72.4,49],[68,40.4],[59,37.4]]);
  // the face: brows, eyes, the line of a nose and a mouth, all light
  ln([[[50,51],[54,53.6],[56,54]],[[69,51],[65,53.6],[63,54]],[[50,57],[55,57.6]],[[69,57],[64,57.6]],[[58,44],[58,54]],[[61,44],[61,54]],[[50,62],[53,67]],[[69,62],[66,67]],[[56,63],[56,68]],[[63,63],[63,68]],[[59.6,66],[59.6,70]]],CY[3],['#36e0dc','#149098'],[.42,.18])},
};
