/* The animals (owner request 2026-12-22, b10): birds, cats, dogs, rabbits, cows, goats, foxes, butterflies and fish, three looks each, as solid
   bodies with joints, so they look right from every side. The rules (game.js FAUNA) say where each one is and what it is doing (st: 0 standing,
   1 eating, 2 walking, 3 running, 4 in the air, 5 dead); here is how that looks. Every animal is one skinned mesh on its own bones, so it is one
   draw (until 2026-12-23 each joint was a mesh: 4 to 9 draws). Forward is +x, left is +y, up is +z, feet at z 0.
   The bodies are in beasts.js (the tools, how four legs move, cow and cat), beasts-land.js (dog, fox, goat and rabbit) and beasts-wing.js (birds,
   butterflies and fish; Z-251). The box bodies of 2026-12-22 are still below, only for the editor to compare with ({old:1}); the game never draws them.
   Looks can be changed and added in tools/animal-editor.html, which saves models/animals/animals.json: tools/build.py puts it in the page and the
   page gives it to setLooks. */
import {BufferGeometry,BufferAttribute,BoxGeometry,Bone,Color,Group} from '../vendor/three.module.js';
import {LITE} from './joined.js';
import {GROUND} from './weather.js';
import {PLANS as HERD,skinned,shade,legsOf,poseQuad} from './beasts.js';
import {LAND} from './beasts-land.js';
import {WING} from './beasts-wing.js';

/* the new bodies: every kind that has one (the editor compares them with the old boxes) */
export const PLANS=Object.assign({},HERD,LAND,WING);

export const ST={idle:0,eat:1,walk:2,run:3,fly:4,dead:5};
const GLOW=.26,C=new Color(),PI=Math.PI,sin=Math.sin,cos=Math.cos,cl=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),lp=(a,b,k)=>a+(b-a)*k;
/* one joint: boxes [w along x, d along y, h, colour, x, y, z (middle), taper of the front end] as one geometry */
export function weld(boxes){const P=[],N=[],K=[],L=[],I=[];let n=0;for(const [w,d,h,c,x=0,y=0,z=0,tp=1] of boxes){const g=new BoxGeometry(w,d,h).scale(1,-1,1),p=g.attributes.position,q=g.attributes.normal,ix=g.index;C.set(c);
    for(let i=0;i<p.count;i++){const k=p.getX(i)>0?tp:1;P.push(p.getX(i)+x,p.getY(i)*k+y,p.getZ(i)*k+z);N.push(q.getX(i),q.getY(i),q.getZ(i));K.push(C.r,C.g,C.b);L.push(GLOW,0)}
    for(let i=0;i<ix.count;i++)I.push(ix.getX(i)+n);n+=p.count;g.dispose()}
  const g=new BufferGeometry();g.setAttribute('position',new BufferAttribute(new Float32Array(P),3));g.setAttribute('normal',new BufferAttribute(new Float32Array(N),3));
  g.setAttribute('color',new BufferAttribute(new Float32Array(K),3));g.setAttribute('lit',new BufferAttribute(new Float32Array(L),2));g.setIndex(I);return g}

/* the looks. c: coat, d: its shade or markings, l: the pale parts, e: eyes, n: nose and inner ears, h: horns, b: a bird's beak and feet; the rest
   changes the shape (spots, shag: long hair, bib: black with white, curl and flop: tail and ears, big) */
const EYE=0x17130f,PINK=0xd89a90,HOOF=0x2a221c,HORN=0xd8cba8,GOATHORN=0x8a7a5c;
export const LOOKS={
  bird:[{name:'Robin',c:0x7a5a3c,d:0x5c4028,l:0xd8643a,b:0xe0b040,bib:1},{name:'Bluebird',c:0x3f7cc4,d:0x2a5a98,l:0xf0ead8,b:0x4a4438},{name:'Crow',c:0x2c2a34,d:0x1a1822,l:0x3a3846,b:0x3a3430,big:1.35}],
  cat:[{name:'Orange tabby',c:0xd98a3c,d:0xb4662a,l:0xf4e6cc,e:0x8fae3a,n:PINK},{name:'Grey tabby',c:0x8a8782,d:0x5e5b58,l:0xe4e0d8,e:0xd8b040,n:PINK,cheek:1},{name:'Black and white',c:0x26232a,d:0x18161c,l:0xf2efe8,e:0xb8d04a,n:PINK,bib:1}],
  dog:[{name:'Shiba',c:0xc98a48,d:0xa06a34,l:0xf2e4c8,e:0x4a2a14,curl:1},{name:'Spotted hound',c:0xf0ece2,d:0x4a3626,l:0xffffff,e:0x7a4a20,flop:1,spots:1},{name:'Black and tan',c:0x3a3230,d:0x241e1e,l:0xb87840,e:0x5a3214}],
  rabbit:[{name:'Brown',c:0x9a7450,d:0x7a5838,l:0xeadcc4,e:0x3a2010},{name:'White',c:0xf2efe8,d:0xd8d2c6,l:0xffffff,e:0x4a2a20},{name:'Grey lop',c:0x7e7c80,d:0x5e5c62,l:0xd8d6d4,e:0x2a2024,flop:1}],
  cow:[{name:'Dairy',c:0xf2efe8,d:0x26221f,l:0xe8b8a8,h:HORN,spots:1},{name:'Brown',c:0x8a5432,d:0x6a3c22,l:0xe8d4b8,h:HORN},{name:'Highland',c:0xb0622c,d:0x8c4a1e,l:0xe0b080,h:HORN,shag:1}],
  goat:[{name:'White',c:0xece6d8,d:0xc8bfae,l:0xffffff,h:GOATHORN,e:0xd8a43a,fleece:1},{name:'Brown',c:0x8a6a4a,d:0x4a3626,l:0xe4d4b8,h:GOATHORN,e:0xd8a43a,stripe:1},{name:'Black',c:0x34302e,d:0x201c1c,l:0xc8bca8,h:GOATHORN,e:0xe0b040,stripe:1,big:1}],
  fox:[{name:'Red',c:0xd8642a,d:0x3a2620,l:0xf6eee0,e:0xd89a2c},{name:'Arctic',c:0xe8ecf0,d:0xc0c8d0,l:0xffffff,e:0xb8862c,snow:1},{name:'Silver',c:0x4a4a54,d:0x22222a,l:0xb8bcc4,e:0xe0a830}],
  butterfly:[{name:'Orange',c:0xf0a030,d:0x2a1a10,l:0xffe0a0,veins:1},{name:'Blue',c:0x4a9ae8,d:0x14243c,l:0xc8ecff,sheen:1},{name:'White',c:0xf4f0e0,d:0x8a7a60,l:0xf0b0c8,tips:1}],
  fish:[{name:'Goldfish',c:0xf07a30,d:0xc85418,l:0xfff0d8,e:0xfff8ec,round:1},{name:'Silver',c:0xa8bcc8,d:0x5a7488,l:0xeef4f6,e:0xebdeab},{name:'Pike',c:0x6a8a4a,d:0x46602e,l:0xe0dca8,e:0xe4d284,long:1}]};
export const SIZE={bird:1,cat:1.3,dog:1.45,rabbit:1.15,cow:1.9,goat:1.6,fox:1.4,butterfly:1.05,fish:1.35};

/* ---- what the editor may change ----
   COLOURS and PARTS: [key, what it is called] for each kind. A saved look is {from: the built-in look it starts from, name, a colour as '#rrggbb' for
   each key that was changed, size: {part: 0.5 to 2, all: the whole animal}}; the first ones stand for the built-in looks, in their order */
const Q4=[['body','Body'],['legs','Legs'],['neck','Neck'],['head','Head'],['ears','Ears'],['tail','Tail']],C3=[['c','Coat'],['d','Markings'],['l','Pale parts'],['e','Eyes'],['n','Nose and ears']];
export const COLOURS={bird:[['c','Feathers'],['d','Wing tips'],['l','Breast'],['b','Beak and feet'],['e','Eyes']],cat:C3,dog:C3,rabbit:C3,cow:[['c','Coat'],['d','Markings'],['l','Muzzle'],['h','Horns']],goat:[...C3.slice(0,4),['h','Horns']],fox:C3,butterfly:[['c','Wings'],['d','Edges and body'],['l','Spots']],fish:[['c','Body'],['d','Fins'],['l','Belly'],['e','Eyes']]};
export const PARTS={bird:[['body','Body'],['legs','Legs'],['head','Head'],['tail','Tail'],['wings','Wings']],cat:Q4,dog:Q4,rabbit:Q4,cow:[...Q4,['horns','Horns']],goat:[...Q4,['horns','Horns']],fox:Q4,butterfly:[['body','Body'],['wings','Wings']],fish:[['body','Body'],['tail','Tail'],['wings','Fins']]};
export const LOOK_MAX=8,SIZE_MIN=.5,SIZE_MAX=2,defaultColour=(k,key,o)=>o[key]!==undefined?o[key]:key==='e'?EYE:key==='n'?PINK:key==='h'?HORN:0xffffff;
const HEX=/^#[0-9a-f]{6}$/i;
/* a saved file, with everything that does not belong in it left out; null when nothing is left */
export function cleanLooks(data){const out={};if(!data||typeof data!=='object')return null;for(const k in LOOKS){const L=data[k],n=LOOKS[k].length;if(!Array.isArray(L))continue;const list=[];
    for(let i=0;i<Math.min(LOOK_MAX,Math.max(n,L.length));i++){const q=L[i]&&typeof L[i]==='object'?L[i]:{},e={from:i<n?i:Number.isInteger(q.from)&&q.from>=0&&q.from<n?q.from:0};
      if(typeof q.name==='string'){const s=[...q.name].filter(c=>c>=' '&&c!=='<'&&c!=='>').join('').trim().slice(0,24);if(s)e.name=s}
      for(const [c] of COLOURS[k])if(typeof q[c]==='string'&&HEX.test(q[c]))e[c]=q[c].toLowerCase();
      if(q.size&&typeof q.size==='object'){const z={};for(const [p] of [['all'],...PARTS[k]]){const v=q.size[p];if(typeof v==='number'&&isFinite(v)&&v!==1)z[p]=Math.round(cl(v,SIZE_MIN,SIZE_MAX)*100)/100}if(Object.keys(z).length)e.size=z}
      list.push(e)}
    if(list.length>n||list.some(e=>Object.keys(e).length>1))out[k]=list}
  return Object.keys(out).length?out:null}
/* a saved look as the body builders want it */
export const lookFrom=(k,e)=>{const o=Object.assign({},LOOKS[k][e.from||0]);if(e.name)o.name=e.name;for(const [c] of COLOURS[k])if(e[c])o[c]=parseInt(e[c].slice(1),16);if(e.size)o.size=e.size;return o};
let SAVED={};const READY=new Map();/* the finished bodies, one for each look: shared by every animal that wears it */
export function setLooks(data){const c=cleanLooks(data);SAVED={};for(const k in c||{})SAVED[k]=c[k].map(e=>lookFrom(k,e));READY.forEach(t=>t.geo.dispose());READY.clear();return c}
export const looksOf=k=>SAVED[k]||LOOKS[k];
/* which look an animal wears: the rules choose one of three (v). With more than that, its own number (seed) helps to choose, so each is as common */
export const lookOf=(k,v,seed)=>{const n=looksOf(k).length;return n>3?((v|0)*5+(seed|0))%n:(v|0)%n};
export const beastKey=h=>'beast:'+h.beast+lookOf(h.beast,h.v,h.seed)+(LITE.on?'~lite':'');

/* ---- four legs: one plan for cats, dogs, rabbits, cows, goats and foxes ----
   L W H: the trunk; leg: its height off the ground; t: how thick a leg is; hx hz: where the neck joint is; neck: the neck's length */
const QUAD={
  cat:{L:15,W:6,H:6,leg:7,t:2,hx:7,hz:12,neck:2},dog:{L:17,W:7,H:7,leg:9,t:2.6,hx:8,hz:15.5,neck:3.4},rabbit:{L:10,W:7,H:7,leg:4,t:2.4,hx:4.4,hz:9.4,neck:1.6},
  cow:{L:25,W:13,H:12,leg:10,t:3.6,hx:12.6,hz:20,neck:4},goat:{L:17,W:8,H:8,leg:9.5,t:2.4,hx:8,hz:17,neck:4.4},fox:{L:16,W:6,H:6,leg:8,t:2,hx:7.6,hz:13.4,neck:2.6}};
function quad(k,o,J){const Q=QUAD[k],{L,W,H,leg,t}=Q,b=[],top=leg+H,c=o.c,d=o.d,l=o.l,EY=o.e===undefined||k==='cat'?EYE:o.e,PK=o.n===undefined?PINK:o.n,HN=o.h===undefined?HORN:o.h;
  // the trunk: the chest deeper than the hips, a pale belly
  b.push([L*.55,W,H,c,L*.2,0,leg+H/2],[L*.55,W*.92,H*.92,c,-L*.23,0,leg+H/2+.1],[L*.8,W*.72,1,k==='cow'?c:l,0,0,leg-.3]);
  if(k==='rabbit')b.push([7,7.6,8,c,-2.6,0,leg+4.6]);
  if(o.spots){const s=k==='cow'?[[7,.5,6,3,W/2,2],[6,.5,5,-7,W/2,1],[6,.5,7,-3,-W/2,1],[7,.5,5,7,-W/2,2]]:[[4,.5,3,3,W/2,1],[4,.5,3,-4,-W/2,1]];
    for(const [w,h2,h,x,y,z] of s)b.push([w,h2,h,d,x,y,leg+H/2+z]);b.push([L*.3,W*.6,.5,d,-L*.12,W*.1,top+.1],[L*.18,W*.5,.5,d,L*.3,-W*.15,top+.1])}
  if(k==='cat'&&!o.bib)for(let i=0;i<4;i++)b.push([1.1,W+.3,2.4,d,5-i*3.4,0,top-.9]);// tabby stripes
  if(k==='cat'&&o.bib)b.push([2,W*.7,4,l,L/2-.2,0,leg+2.4]);
  if(k==='goat'||k==='dog'&&!o.spots||k==='fox')b.push([2.4,W*.7,H*.7,l,L/2-.5,0,leg+H*.36]);
  if(k==='goat'||k==='dog'&&!o.spots&&!o.curl)b.push([L*.8,W*.5,.7,d,-.5,0,top+.2]);// a dark stripe down the back
  if(o.shag)for(let i=0;i<7;i++)b.push([3.6,W+1.4,4,i%2?d:c,L/2-2-i*3.8,0,leg+1.4]);
  if(k==='cow'&&!o.shag)b.push([5,5,2.4,PK,-6,0,leg-1.4]);// the udder
  J('trunk',null,[0,0,0],b);
  for(const [n,x,y] of [['fl',L*.36,W/2-t/2],['fr',L*.36,-W/2+t/2],['bl',-L*.38,W/2-t/2],['br',-L*.38,-W/2+t/2]]){const hoof=k==='cow'||k==='goat',back=n[0]==='b',sock=k==='fox'?d:k==='cat'&&o.bib?l:c;
    const g=[[t*(back?1.35:1.15),t*1.05,leg*.62,c,back?-.3:0,0,-leg*.2],[t,t,leg*.5,sock,0,0,-leg*.68],[t*(hoof?1.1:1.5),t*1.15,hoof?1.8:1.4,hoof?HOOF:sock===d?d:l,hoof?0:.5,0,-leg+.8]];
    if(k==='rabbit'&&back)g.push([6,2.6,1.6,l,1.4,0,-leg+.8],[4.4,2.8,4,c,.4,0,-.4]);J(n,null,[x,y,leg],g)}
  // neck and head: the joint is where the neck leaves the shoulders
  const n=Q.neck,h=[],s=k==='cow'?1.5:k==='goat'?1.08:k==='dog'?1.12:k==='rabbit'?.94:1,X=n+1.6*s,Z=k==='cow'?1:n*.55+1;
  h.push([n+3,W*.52,H*.5,c,n/2,0,Z*.4]);
  h.push([6*s,6.4*s,5.6*s,c,X,0,Z]);
  const mz={cat:[2,3.4,2.2,l],dog:[4.4,3.2,2.8,l],rabbit:[2,3.4,2.4,l],cow:[4.2,5.2,3.6,l],goat:[4.4,3.2,2.8,l],fox:[4.6,2.6,2.2,l]}[k],mx=X+3*s+mz[0]*s/2-.3,mzz=Z-1.3*s;
  h.push([mz[0]*s,mz[1]*s,mz[2]*s,mz[3],mx,0,mzz],[.9*s,1.5*s,1.1*s,k==='cow'?0x6a4a44:k==='cat'||k==='rabbit'?PK:EYE,mx+mz[0]*s/2,0,mzz+mz[2]*s*.3]);
  if(k==='cow')for(const y of [1,-1])h.push([.5,.9,.8,0x3a2420,mx+mz[0]*s/2+.2,y*1.6,mzz-.6]);
  for(const y of [1,-1])h.push([.6*s,1.2*s,1.4*s,EY,X+3*s,y*2.1*s,Z+.7*s],[.3*s,.5*s,.5*s,0xffffff,X+3.25*s,y*1.9*s,Z+1.1*s]);
  if(k==='fox'||k==='cat'&&o.cheek)for(const y of [1,-1])h.push([1,1.8*s,2*s,l,X+2.7*s,y*2.4*s,Z-1.6*s]);
  if(k==='cow'&&o.spots)h.push([4,.5,5,d,X,4.8,Z+1],[2,7,2,d,X-2,0,Z+4]);if(o.shag)h.push([3,8,3.4,d,X+3,0,Z+3.4]);
  if(k==='goat')h.push([2,1.6,4.6,d,mx-.6,0,mzz-3.4]);// the beard
  if(k==='cow'){const r=o.shag?8:3.4;for(const y of [1,-1])h.push([1.6,r,1.6,HN,X-1,y*(4.6+r/2),Z+4.6,1,'horn'],[1.4,1.4,o.shag?5:2.6,HN,X-.6,y*(4.6+r),Z+(o.shag?6.6:5.6),1,'horn'])}
  if(k==='goat')for(const y of [1,-1]){const r=o.big?1.5:1;h.push([1.6*r,1.4*r,4*r,HN,X-1.4,y*1.6,Z+4.6,1,'horn'],[3.6*r,1.3*r,1.5*r,shade(HN,.88),X-3.6*r,y*1.9,Z+6+r,1,'horn']);if(o.big)h.push([1.4,1.4,4,shade(HN,.76),X-6.6,y*2.4,Z+5.4,1,'horn'])}
  J('head',null,[Q.hx,0,Q.hz],h,[X,0,Z]);
  for(const [nm,y] of [['el',1],['er',-1]]){const wide=k==='cow'||k==='goat',g=k==='rabbit'?(o.flop?[[2,1.4,7,c,0,y*.8,-3],[1,.5,5.4,PK,.3,y*1.6,-3]]:[[1.4,2,8,c,0,0,4],[.5,1.1,6.4,PK,.7,0,4]]):wide?[[1.6,3.2*s,1.8,c,0,y*2.2,0],[.6,2.1*s,1,PK,.7,y*2.2,0]]:
      k==='dog'&&o.flop?[[2.2,1.3,4.6,d,0,y*.7,-2]]:[[1.5,2.3*s,2*s,c,0,0,s],[1.3,1.3*s,1.6*s,k==='fox'?EYE:c,0,0,2.6*s],[.5,1.1*s,1.8*s,PK,.7,0,s]];
    J(nm,'head',[X-(k==='rabbit'?1.4:.6)*s,y*(wide?3*s:k==='rabbit'?1.5:2.1*s),Z+(k==='cow'?2.6*s:k==='goat'?2*s:2.7*s)],g)}
  // the tail, in two joints for the long ones
  const T=[-L/2+.2,0,top-1.2];if(k==='cat'){J('tail',null,T,[[6,1.6,1.6,c,-3,0,0]]);J('tip','tail',[-6,0,0],[[5,1.5,1.5,o.bib?c:d,-2.4,0,0]])}
  else if(k==='dog')J('tail',null,T,o.curl?[[2.4,2.6,5,c,-.6,0,2.4],[4,2.4,2.4,l,1,0,5.4]]:[[6.4,2,2,c,-3,0,0],[2,1.8,1.8,o.spots?d:l,-6.6,0,0]]);
  else if(k==='fox'){J('tail',null,T,[[6,3,3,c,-3,0,0]]);J('tip','tail',[-5.6,0,0],[[6,4.2,4.2,c,-2.6,0,0],[3.4,3.4,3.4,l,-6.8,0,0]])}
  else if(k==='cow')J('tail',null,T,[[1.4,1.4,9,c,-.8,0,-4.4],[2,2,3.4,d,-.8,0,-10]]);
  else J('tail',null,k==='rabbit'?[-6,0,leg+4]:T,k==='rabbit'?[[3,3.6,3.4,0xffffff,-.8,0,0]]:[[3,2.4,2,c,-1,0,1]])}

function bird(o,J){const c=o.c,d=o.d,EY=o.e===undefined?EYE:o.e;J('trunk',null,[0,0,5],[[7,4.6,4.4,c,0,0,0,.8],[4.6,4,2.6,o.l,1.6,0,-1.2,.8],[2.4,3.6,3,d,-3.6,0,.6]]);
  J('head','trunk',[3,0,2],[[3.6,3.6,3.6,c,1,0,1.4],[1.9,1.2,1.1,o.b,3.4,0,1,.5],[.8,3.8,.9,EY,1.8,0,2]]);
  J('tail','trunk',[-3.8,0,.6],[[4.6,2.8,.8,d,-2,0,0]]);
  for(const [n,y] of [['wl',1],['wr',-1]]){J(n,'trunk',[.4,y*2.2,1.2],[[4.6,4.4,.8,c,-.4,y*2.1,0],[5,1,.7,d,-1,y*4,0]]);J(n+'2',n,[0,y*4.4,0],[[4,4.6,.6,d,-.9,y*2.2,0],[2.4,2,.5,d,-1.8,y*5,0]])}
  for(const [n,y] of [['fl',1.1],['fr',-1.1]])J(n,null,[-.2,y,3.2],[[.7,.7,3,o.b,0,0,-1.5],[2.2,1.3,.5,o.b,.5,0,-3]])}
function butterfly(o,J){J('trunk',null,[0,0,0],[[5,1,1,o.d,0,0,0],[1.6,1.3,1.3,o.d,2.6,0,.2],[2,.3,.3,o.d,4,.7,.9],[2,.3,.3,o.d,4,-.7,.9]]);
  for(const [n,y] of [['wl',1],['wr',-1]])J(n,'trunk',[0,y*.5,.2],[[4.6,4.8,.35,o.c,1.5,y*2.7,0],[3.4,3.6,.35,o.c,-2,y*2.1,0],[1.4,5.2,.4,o.d,3.6,y*2.9,0],[4,1,.4,o.d,1.4,y*5,0],[1.6,1.6,.5,o.l,1.4,y*2.6,.05],[1.2,1.2,.5,o.l,-2,y*2.2,.05]])}
function fish(o,J){J('trunk',null,[0,0,0],[[7,3,4,o.c,1,0,0,.8],[2.4,2.4,3,o.c,5.2,0,-.1,.6],[7,2.2,1.6,o.l,1.4,0,-1.7,.8],[4,.7,2.2,o.d,.4,0,2.7],[.7,3.1,.9,o.e===undefined?EYE:o.e,4.4,0,.7],[1.2,3.2,3.4,o.d,-.4,0,.1]]);
  J('tail','trunk',[-2.4,0,0],[[3.6,2.2,2.8,o.c,-1.6,0,0],[1.4,1.6,2,o.d,-3.6,0,0]]);J('tip','tail',[-4.2,0,0],[[2.6,.7,3,o.d,-1.2,0,1.6],[2.6,.7,3,o.d,-1.2,0,-1.6]]);
  for(const [n,y] of [['fl',1],['fr',-1]])J(n,'trunk',[2.2,y*1.5,-.8],[[2.2,2.6,.5,o.d,-.6,y*1.2,0]])}

/* ---- a body from boxes ----
   Which part of the animal each joint is, for the sizes: a box grows about its own joint, the trunk of a four-legged one about the top of its legs */
const PART={trunk:'body',head:'head',el:'ears',er:'ears',tail:'tail',tip:'tail',wl:'wings',wr:'wings',wl2:'wings',wr2:'wings',fl:'legs',fr:'legs',bl:'legs',br:'legs'};
function boxed(kind,o,s){const Q=QUAD[kind],list=[],id={},rest={},P=[],N=[],K=[],L=[],W=[],B=[],I=[];let heart=null;
  const J=(name,parent,at,boxes,mid)=>{const part=kind==='fish'&&name[0]==='f'?'wings':PART[name],k=s[part],g=s.legs,b=s.body,up=parent&&s[PART[parent]];let a=at,base=[0,0,0],m=[k,k,k];
    if(Q&&!parent){a=[at[0]*b,at[1]*b,name==='trunk'?0:part==='legs'?at[2]*g:Q.leg*g+(at[2]-Q.leg)*b];if(name==='trunk')base=[0,0,Q.leg];if(part==='legs')m=[Math.sqrt(g),Math.sqrt(g),g]}
    else if(parent==='head'&&heart)a=[heart.to[0]+(at[0]-heart.at[0])*s.head,at[1]*s.head,heart.to[2]+(at[2]-heart.at[2])*s.head];
    else if(parent)a=at.map(v=>v*up);
    if(part==='ears')m=m.map(v=>v*s.head);if(kind==='bird'&&part==='legs')a=[at[0],at[1],at[2]*k];
    // the head of a four-legged one: the first box is its neck, the rest sit at the end of it; horns grow from where they start
    if(mid)heart={at:mid,to:mid.map(v=>v*s.neck)};
    const w=parent?rest[parent]:[0,0,0],r=[w[0]+a[0],w[1]+a[1],w[2]+a[2]],n=list.length;id[name]=n;rest[name]=r;list.push({name,up:parent?id[parent]:-1,at:a});
    boxes.forEach((q,i)=>{let [bw,bd,bh,c,x=0,y=0,z=0,tp=1,tag]=q,f=m,c0=base,t0=base[2]?[0,0,Q.leg*g]:base;if(mid){if(!i){f=[s.neck,(b+s.head)/2,(b+s.head)/2];c0=t0=[0,0,0]}else{f=[k,k,k];c0=mid;t0=heart.to;if(tag){const hb=[mid[0]-1,Math.sign(y)*1.6,mid[2]+3.4],hk=s.horns;x=hb[0]+(x-hb[0])*hk;y=hb[1]+(y-hb[1])*hk;z=hb[2]+(z-hb[2])*hk;bw*=hk;bd*=hk;bh*=hk}}}
      const e=weld([[bw*f[0],bd*f[1],bh*f[2],c,t0[0]+(x-c0[0])*f[0]+r[0],t0[1]+(y-c0[1])*f[1]+r[1],t0[2]+(z-c0[2])*f[2]+r[2],tp]]),u=e.attributes,m0=P.length/3;for(const v of u.position.array)P.push(v);for(const v of u.normal.array)N.push(v);for(const v of u.color.array)K.push(v);for(const v of u.lit.array)L.push(v);for(let v=0;v<u.position.count;v++){W.push(n,0,0,0);B.push(1,0,0,0)}for(const v of e.index.array)I.push(v+m0);e.dispose()})};
  if(Q)quad(kind,o,J);else({bird,butterfly,fish})[kind](o,J);
  const f=(n,l,k)=>new BufferAttribute(new Float32Array(l),k),g=new BufferGeometry();g.setAttribute('position',f(0,P,3));g.setAttribute('normal',f(0,N,3));g.setAttribute('color',f(0,K,3));g.setAttribute('lit',f(0,L,2));g.setAttribute('skinIndex',new BufferAttribute(new Uint8Array(W),4));g.setAttribute('skinWeight',f(0,B,4));g.setIndex(I);
  return{geo:g,list,q:Q&&{leg:Q.leg*s.legs,W:Q.W*s.body}}}

/* how a look is built, once: its corners, its bones, and what its legs need to know. old: the boxes a new body has replaced (for the editor) */
const ONE={all:1,body:1,legs:1,neck:1,head:1,ears:1,tail:1,horns:1,wings:1};
function make(kind,o,old,fine){const s=Object.assign({},ONE,o.size);if(!PLANS[kind]||old)return boxed(kind,o,s);
  const R=PLANS[kind](Object.assign({h:HORN,n:PINK,e:EYE},o),s,fine),B=R.B,geo=B.geo();if(!R.pose)legsOf(R,geo);return{geo,list:B.bones.map(b=>({name:b.name,up:b.parent&&b.parent.isBone?B.id[b.parent.name]:-1,at:b.userData.at})),rig:R}}
/* one animal. v: the number of its look, or a look of its own (the editor's; then nothing is kept for others) */
export function animalModel(kind,v,opt={}){const own=v&&typeof v==='object',i=own?0:(v|0)%looksOf(kind).length,o=own?v:looksOf(kind)[i],fine=LITE.on||opt.light?.6:1,key=kind+i+(opt.old?'o':'')+fine;
  let t=own?null:READY.get(key);if(!t){t=make(kind,o,opt.old,fine);if(!own)READY.set(key,t)}
  const root=new Group(),inner=new Group(),j={},bones=t.list.map(q=>{const b=new Bone();b.name=q.name;b.position.set(q.at[0],q.at[1],q.at[2]);b.userData.at=q.at;j[q.name]=b;return b});root.add(inner);t.list.forEach((q,n)=>(q.up<0?inner:bones[q.up]).add(bones[n]));
  const S=skinned(root,t.geo,bones,t.rig?t.rig.reach:34*Math.max(1,...Object.values(o.size||ONE))),rig=t.rig&&Object.assign({},t.rig,{legs:t.rig.legs.map(G=>Object.assign({},G,{fold:G.front?t.rig.fold:1,j:G.names.map(n=>j[n])}))});
  return{root,inner,j,rig,q:t.q,beast:kind,big:(kind==='bird'&&o.big||1)*(o.size&&o.size.all||1),flop:!!o.flop,vmats:[S.mat],mats:new Map(),ph:0,u:{},tris:t.geo.index.count/3,dispose(){S.sk.dispose();S.mat.dispose();if(own)t.geo.dispose()}}}

/* the colours that show on a built-in look (from): a black cat has no markings to paint, so the editor does not offer them */
const SHOWN=new Map();
export function coloursOf(kind,from=0){const key=kind+from;let r=SHOWN.get(key);if(!r){const o=LOOKS[kind][from],paint=q=>{const M=animalModel(kind,Object.assign({},q)),g=M.root.getObjectByProperty('isMesh',true).geometry,a=Array.from(g.attributes.color.array);M.dispose();return a},was=paint(o);
    r=COLOURS[kind].filter(([c])=>{const a=paint(Object.assign({},o,{[c]:0x12fe34}));return a.length!==was.length||a.some((v,i)=>Math.abs(v-was[i])>.02)});SHOWN.set(key,r)}return r}

/* Every pose is a set of targets that the joints ease to, so an animal lowers its head, turns, stops and takes off without a jump. */
export function poseAnimal(M,h,t){const dt=M.lastT===undefined?0:cl(t-M.lastT,0,.1),k=M.beast,j=M.j,st=h.st|0,S=(h.size||SIZE[k])*M.big,id=h.seed||0;M.lastT=t;
  // another animal of the same look took this body over: nothing is eased from where the last one was
  if(M.who!==h.uid){M.who=h.uid;M.u={};M.lx=M.lf=undefined;M.sp=0;M.calm=0}
  const sp=M.lx===undefined||!dt?0:Math.hypot(h.x-M.lx,h.y-M.ly)/dt;M.lx=h.x;M.ly=h.y;M.sp=lp(M.sp||0,Math.min(sp,320),cl(dt*8));
  const ea=(n,v,r=9)=>M.u[n]=M.u[n]===undefined?v:lp(M.u[n],v,1-Math.exp(-dt*r));
  M.root.visible=true;M.root.rotation.z=h.face||0;M.root.scale.setScalar(S);M.vmats[0].userData.flash.value=h.flash>0?Math.min(.9,h.flash*5):0;
  const T=h.still?0:t+id*1.7,wet=GROUND.wet(h.x,h.y),flat=wet?GROUND.water:GROUND.stand(h.x,h.y),gz=st===ST.fly&&k!=='fish'||k==='butterfly'?ea('g',flat,2.5):M.u.g=flat;let z=gz+(h.z||0);
  const dead=ea('dead',st===ST.dead?1:0,10),I=M.inner;I.position.set(0,0,0);I.rotation.set(0,0,0);
  if(M.rig){// the new bodies: beasts.js moves the joints
    let df=(h.face||0)-(M.lf===undefined?h.face||0:M.lf);M.lf=h.face||0;df=((df+PI)%(PI*2)+PI*2)%(PI*2)-PI;const E={st,T,dt,ea,v:M.sp/S,turn:dt?df/dt:0,dead,live:1-dead,id,wet,still:!!h.still,do:h.do,h,S,z,gz};
    if(M.rig.pose){const q=M.rig.pose(M,E);if(q!==undefined)z=q}else{poseQuad(M,E);if(wet)z-=M.rig.hip*S*.62;if(dead>.01){I.rotation.x=dead*PI/2*.96;I.position.z=lp(0,M.rig.wide*.96,dead)}}}
  else if(QUAD[k]){const Q=QUAD[k],go=st===ST.walk||st===ST.run,mv=ea('mv',go?1:0),run=ea('run',st===ST.run?1:0,6),eat=ea('eat',st===ST.eat?1:0,4),hop=k==='rabbit',wide=k==='cow'||k==='goat';
    M.ph+=dt*Math.max(go?3:0,M.sp/S*(hop?.13:lp(.3,.16,run)));const p=M.ph,legs={fl:0,br:.25,fr:PI,bl:PI+.25};
    // walking: diagonal legs; running: the front pair and the hind pair in turn, the back bending; a rabbit hops with both pairs together
    for(const n in legs){const back=n[0]==='b',a=sin(p+legs[n])*.55,g=sin(p+(back?2.4:0)+(n[1]==='l'?.25:0))*(hop?1:.9);j[n].rotation.y=mv*lp(a,g,hop?1:run)*(hop&&!back?.6:1);j[n].position.z=j[n].userData.at[2]+mv*Math.max(0,cos(p+legs[n]))*(1-run)*(hop?0:.7)}
    const air=mv*(hop?1:run)*Math.max(0,sin(p))*(hop?5:M.q.leg*.28);I.position.z=air+mv*(1-run)*Math.abs(sin(p))*.4+(1-mv)*sin(T*2)*.12;I.rotation.y=mv*lp(0,-cos(p)*(hop?.22:.1),hop?1:run);
    // the head: up and looking about, nodding with the steps, or down in the grass, chewing
    const low={cat:.75,dog:1,rabbit:.6,cow:1.15,goat:1.1,fox:.95}[k],chew=eat*sin(T*8)*.05,look=(1-eat)*(1-mv),turn=sin(T*.45)*.5+sin(T*.17+2)*.4;
    j.head.rotation.y=eat*low+chew+mv*sin(p*2)*.06*(1-run)+run*.12+look*sin(T*.7)*.06;j.head.rotation.z=look*turn+eat*sin(T*.5)*.22;j.head.position.z=j.head.userData.at[2]-eat*(k==='cow'?3.4:2.2);j.head.position.x=j.head.userData.at[0]+eat;
    // ears flick now and then and lie back when it runs
    j.el.rotation.x=(wide?.2:0)-Math.pow(Math.max(0,sin(T*2.3)),14)*.5;j.er.rotation.x=-(wide?.2:0)+Math.pow(Math.max(0,sin(T*1.9+1)),14)*.5;j.el.rotation.y=j.er.rotation.y=-run*(hop?1.1:.5)-(hop&&!M.flop?.15:0);
    if(k==='cow')j.tail.rotation.x=sin(T*2.1)*.4+Math.pow(Math.max(0,sin(T*.9)),8)*.7;
    else if(k==='dog'){j.tail.rotation.z=sin(T*11)*.55*(1-run*.6);j.tail.rotation.y=.5}
    else if(k==='cat'){j.tail.rotation.y=lp(1,.25,run)+sin(T*1.3)*.15;j.tail.rotation.z=sin(T*1.1)*.35;j.tip.rotation.y=.5+sin(T*1.9)*.35;j.tip.rotation.z=sin(T*2.2)*.5}
    else if(k==='fox'){j.tail.rotation.y=lp(-.35,.1,Math.max(run,mv*.5));j.tail.rotation.z=sin(T*2+p)*.3;j.tip.rotation.z=sin(T*2+p-.8)*.35}
    else j.tail.rotation.x=Math.pow(Math.max(0,sin(T*2.6)),6)*sin(T*30)*.5;
    // crossing water, a land animal swims with its back at the surface
    if(wet)z-=M.q.leg*S*.8;
    if(dead>.01){I.rotation.x=dead*PI/2*.96;I.position.z=lp(I.position.z,M.q.W*.5,dead);for(const n in legs)j[n].rotation.y=lp(j[n].rotation.y,n[0]==='b'?-.35:.35,dead);j.head.rotation.y=lp(j.head.rotation.y,.1,dead);j.head.rotation.z*=1-dead}}
  else if(k==='bird'){const f=ea('fly',st===ST.fly?1:0,7),mv=st===ST.walk||st===ST.run?1:0,eat=ea('eat',st===ST.eat?1:0,8),climb=ea('cl',cl((h.z-(M.lz===undefined?h.z:M.lz))/Math.max(dt,.01)/60,-1,1),4);M.lz=h.z||0;
    M.ph+=dt*(st===ST.fly?(climb>.1?22:14):M.sp*.35);const p=M.ph;
    // flying: beats, then a glide; on the ground the wings are folded flat along the back and it hops
    const glide=climb>.1?0:Math.pow(Math.max(0,sin(T*.8)),2),b=f*(sin(p)*.85*(1-glide)+.16*glide);for(const [n,s] of [['wl',1],['wr',-1]]){j[n].rotation.x=s*(b+(1-f)*-.95);j[n].rotation.z=s*(1-f)*.45;j[n+'2'].rotation.x=s*(f*sin(p-.9)*.6*(1-glide)+(1-f)*-.35);j[n+'2'].scale.y=lp(.35,1,f)}
    j.head.rotation.y=eat*(.5+Math.max(0,sin(T*7))*.75)-f*.05;j.head.rotation.z=(1-f)*(1-eat)*Math.round(sin(T*.9)*1.6)*.45;j.trunk.rotation.y=(1-f)*(-.28+eat*.75)-f*climb*.35;j.tail.rotation.y=-.1+(1-f)*Math.pow(Math.max(0,sin(T*1.7)),10)*.4;
    for(const n of ['fl','fr'])j[n].rotation.y=f*1.35+(1-f)*mv*sin(p)*(n==='fl'?.7:-.7);I.position.z=mv?Math.abs(sin(p))*1.4:0;
    if(dead>.01){I.rotation.x=dead*2.7;I.position.z=lp(I.position.z,6,dead);j.head.rotation.y=.5*dead;for(const [n,s] of [['wl',1],['wr',-1]])j[n].rotation.x=lp(j[n].rotation.x,-s*.3,dead)}}
  else if(k==='butterfly'){// quick beats, and short rests with the wings held up; the body bobs against them
    const rest=st===ST.eat,b=ea('b',rest?1.15+sin(T*1.6)*.25:sin(T*17)*.95+.25,40);j.wl.rotation.x=b;j.wr.rotation.x=-b;I.position.z=rest?0:-sin(T*17)*.8;I.rotation.y=rest?-.15:-.3+sin(T*2.3)*.15;
    if(st===ST.dead){j.wl.rotation.x=.1;j.wr.rotation.x=-.1}}
  else{// fish: the swing runs from the shoulders to the tail fin; nibbling at the surface; a leap turns nose up, then nose down
    const fast=st===ST.run||st===ST.fly,w=ea('w',fast?.62:.3),up=M.lz===undefined?0:(h.z||0)-M.lz;M.lz=h.z||0;M.ph+=dt*(fast?17:st===ST.walk?8:4);const p=M.ph;j.trunk.rotation.z=sin(p)*w*.35;j.tail.rotation.z=sin(p-1)*w;j.tip.rotation.z=sin(p-1.9)*w*1.3;
    j.fl.rotation.x=.35+sin(T*4)*.3;j.fr.rotation.x=-.35-sin(T*4)*.3;I.rotation.y=ea('nose',st===ST.fly?-cl(up/Math.max(dt,.01)/70,-1,1)*.95:st===ST.eat?-.5:0,st===ST.fly?14:4);
    if(st!==ST.fly)z=gz-3.2*S+(st===ST.eat?1.6*S:0)+sin(T*1.4)*.5;if(dead>.01){I.rotation.x=dead*PI*.5;z=gz+.4}}
  M.root.position.set(h.x,h.y,z)}
