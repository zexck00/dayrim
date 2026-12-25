/* The animals' bodies (Z-251, docs/ANIMALS_PLAN.md): the tools, how four legs move, and the cow and the cat; the rest are in beasts-land.js and
   beasts-wing.js. A body is modelled out of rounded pieces (tubes that swell and
   taper, and balls) round a set of joints: a spine that bends, a neck, a jaw, ears, a tail in links, and legs with knees, hocks and feet of their own.
   All of it is one skinned mesh, so an animal is one draw however many joints it has. Lengths are in the animal's own units: forward is +x, left is
   +y, up is +z, and it stands on z 0. Drawing only: what an animal does, and when, is in game.js (FAUNA). */
import {Bone,BufferGeometry,BufferAttribute,Color,Quaternion,Skeleton,SkinnedMesh,Sphere,Vector3} from '../vendor/three.module.js';
import {joinMat} from './joined.js';

const PI=Math.PI,TAU=PI*2,sin=Math.sin,cos=Math.cos,ab=Math.abs,cl=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),lp=(a,b,k)=>a+(b-a)*k,soft=u=>{u=cl(u);return u*u*(3-2*u)},fr=v=>v-Math.floor(v),C=new Color();
const LIT=.26;export const EYE=0x17130f,PINK=0xd89a90,HOOF=0x2a221c;
export const shade=(h,k)=>[16,8,0].reduce((v,b)=>v|cl(Math.round((h>>b&255)*k),0,255)<<b,0),blend=(a,b,k)=>[16,8,0].reduce((v,s)=>v|Math.round(lp(a>>s&255,b>>s&255,k))<<s,0);

/* ---- one skinned mesh for a whole animal. bones: every joint in order; geo: skinIndex counts them ---- */
export function skinned(root,geo,bones,r){const mat=joinMat(),m=new SkinnedMesh(geo,mat);m.castShadow=true;root.updateMatrixWorld(true);const sk=new Skeleton(bones);m.bind(sk,m.matrixWorld);m.boundingSphere=new Sphere(new Vector3(0,0,r*.5),r);root.add(m);return{m,mat,sk}}

/* ---- the modelling ----
   A space says where a part of the drawing goes: from the point o of the drawing to the point `to` of the body, k times as large (one number, or one
   for each way), tilted by `tilt` (nose down is +). r is how much thicker its pieces get. */
export const space=(o,to,k=1,r,tilt=0)=>{const s=typeof k==='number'?[k,k,k]:k,c=cos(tilt),n=sin(tilt);return{r:r===undefined?(typeof k==='number'?k:s[1]):r,at:(x,y,z)=>{const X=(x-o[0])*s[0],Y=(y-o[1])*s[1],Z=(z-o[2])*s[2];return[to[0]+X*c+Z*n,to[1]+Y,to[2]-X*n+Z*c]},/* a direction of the drawing on the body, and the other way round */dir:v=>tilt?[v[0]*c+v[2]*n,v[1],v[2]*c-v[0]*n]:v,un:v=>tilt?[v[0]*c-v[2]*n,v[1],v[0]*n+v[2]*c]:v}};
export const crom=(a,b,c,d,t)=>.5*(2*b+(c-a)*t+(2*a-5*b+4*c-d)*t*t+(3*b-a-3*c+d)*t*t*t);
/* fine: 1, or less for phones (fewer corners round and along) */
export function sculpt(fine=1){const P=[],N=[],K=[],W=[],J=[],I=[],G2=[],lum=[LIT,0],bones=[],rest={},id={};
  /* how much light of its own what is made from here on has, and whether it glows (g 1); light() is back to an animal's hide */
  const light=(l=LIT,g=0)=>{lum[0]=l;lum[1]=g};
  const bone=(name,parent,p)=>{const b=new Bone(),q=parent?rest[parent]:[0,0,0];b.name=name;b.position.set(p[0]-q[0],p[1]-q[1],p[2]-q[2]);b.userData.at=[b.position.x,b.position.y,b.position.z];if(parent)bones[id[parent]].add(b);id[name]=bones.length;rest[name]=p;bones.push(b);return b};
  const vert=(x,y,z,n,c,w)=>{P.push(x,y,z);N.push(n[0]*127,n[1]*127,n[2]*127);C.setHex(c);K.push(C.r*255,C.g*255,C.b*255);const k=cl(w[2]||0),a=Math.round((1-k)*255);J.push(w[0],w[1],0,0);W.push(a,255-a,0,0);G2.push(lum[0]*255,lum[1]*255);return P.length/3-1};
  /* a tube along rows of [x, y, z, half its width to the left (a), half its height (b), where it is on the chain of bones, how square it is (n)].
     o.chain: the bones it hangs on (row[5] 0 is the first, 1.5 is halfway from the second to the third); o.seg: corners round; o.k: rings along;
     o.ax: the direction its rings face, if they should all face one way; o.side: which way its width goes; o.n: how square, 2 is round and 4 nearly a
     box; o.egg: wider above (+) or below (-); o.wav(u, a): folds, how much wider it is at the angle a, u of the way along; o.col: a colour, or a function of (the point in the drawing, the way it faces there, how far along 0..1, the angle round it).
     o.hot: the colours that glow. Where two colours meet, the surface is cut along the line between them, so markings have clean edges and not steps */
  const tube=(sp,rows,o)=>{const S=Math.max(5,Math.round((o.seg||14)*(o.seg>8?fine:1))),R=Math.max(rows.length>2?3:2,Math.round((o.k||rows.length)*(fine<.55?.58:fine<.7?.7:fine))),D=[],G=[],m=rows.length-1,side=sp.dir(o.side||[0,1,0]),ax=o.ax&&sp.dir(o.ax);
    for(let i=0;i<R;i++){const u=i/(R-1)*m,j=Math.min(m-1,Math.floor(u)),t=u-j,q=n=>{const v=k=>{const w=rows[cl(k,0,m)];return w[n]===undefined?(n===5?0:n===6?o.n||3:0):w[n]};return n>2&&n<5?Math.max(.02,crom(v(j-1),v(j),v(j+1),v(j+2),t)):n<3?crom(v(j-1),v(j),v(j+1),v(j+2),t):lp(v(j),v(j+1),t)};D.push([q(0),q(1),q(2),q(3),q(4),q(5),q(6),u/m])}
    const at=D.map(d=>sp.at(d[0],d[1],d[2]));
    for(let i=0;i<R;i++){const a=at[Math.max(0,i-1)],b=at[Math.min(R-1,i+1)],d=D[i];let t=ax||[b[0]-a[0],b[1]-a[1],b[2]-a[2]];const l=Math.hypot(...t)||1;t=t.map(v=>v/l);const dt=side[0]*t[0]+side[1]*t[1]+side[2]*t[2];let s=side.map((v,k)=>v-dt*t[k]);const sl=Math.hypot(...s)||1;s=s.map(v=>v/sl);
      const u=[t[1]*s[2]-t[2]*s[1],t[2]*s[0]-t[0]*s[2],t[0]*s[1]-t[1]*s[0]],e=2/d[6],row=[],raw=[];let wv=1;
      for(let j=0;j<S;j++){const A=(j+.5)/S*TAU,ca=cos(A),sa=sin(A),x=Math.sign(ca)*Math.pow(ab(ca),e)*d[3]*(1+(o.egg||0)*sa)*(wv=o.wav?o.wav(d[7],A):1),y=Math.sign(sa)*Math.pow(ab(sa),e)*d[4]*wv,v=[s[0]*x+u[0]*y,s[1]*x+u[1]*y,s[2]*x+u[2]*y],w=sp.un(v);row.push([at[i][0]+v[0]*sp.r,at[i][1]+v[1]*sp.r,at[i][2]+v[2]*sp.r]);raw.push([d[0]+w[0],d[1]+w[1],d[2]+w[2]])}
      G.push({p:row,d:raw,t})}
    const chain=o.chain,wOf=w=>{const c=cl(w,0,chain.length-1),k=Math.min(chain.length-1,Math.floor(c));return[id[chain[k]],id[chain[Math.min(chain.length-1,k+1)]],soft(c-k)]};
    // every corner: where it is (p), its normal (n), the same two in the drawing (d, e), how far along (u) and its place on the bones (h)
    const Q=[];for(let i=0;i<R;i++)for(let j=0;j<S;j++){const a=G[Math.max(0,i-1)].p[j],b=G[Math.min(R-1,i+1)].p[j],c=G[i].p[(j+S-1)%S],d=G[i].p[(j+1)%S],x=[b[0]-a[0],b[1]-a[1],b[2]-a[2]],y=[d[0]-c[0],d[1]-c[1],d[2]-c[2]];let n=[y[1]*x[2]-y[2]*x[1],y[2]*x[0]-y[0]*x[2],y[0]*x[1]-y[1]*x[0]];
      // the ends are rounded off: their rim faces half along the tube
      if(i===0&&!o.open||i===R-1){const s=i?.8:-.8,l=Math.hypot(...n)||1;n=n.map((q,k)=>q/l+G[i].t[k]*s)}const l=Math.hypot(...n)||1;n=n.map(q=>q/l);Q.push({p:G[i].p[j],n,d:G[i].d[j],e:sp.un(n),u:D[i][7],h:D[i][5],a:(j+.5)/S*TAU})}
    const plain=typeof o.col!=='function',col=plain?()=>o.col:q=>o.col(q.d,q.e,q.u,q.a),cs=Q.map(col),seen=new Map(),cuts=new Map(),
      vx=(k,c)=>{const key=k*16777216+c;let v=seen.get(key);if(v===undefined){const q=Q[k],hot=o.hot&&o.hot.has(c);if(hot)light(1,1);seen.set(key,v=vert(q.p[0],q.p[1],q.p[2],q.n,c,wOf(q.h)));if(hot)light()}return v},
      l3=(x,y,t)=>[lp(x[0],y[0],t),lp(x[1],y[1],t),lp(x[2],y[2],t)],mix=(a,b,t)=>{const n=l3(a.n,b.n,t),l=Math.hypot(...n)||1;return{p:l3(a.p,b.p,t),n:n.map(v=>v/l),d:l3(a.d,b.d,t),e:l3(a.e,b.e,t),u:lp(a.u,b.u,t),h:lp(a.h,b.h,t),a:lp(a.a,b.a+(b.a-a.a>PI?-TAU:a.a-b.a>PI?TAU:0),t)}},
      cut=(a,b)=>{if(a>b)[a,b]=[b,a];const key=a*65536+b;let k=cuts.get(key);if(k===undefined){let lo=0,hi=1;if(cs[a]!==cs[b])for(let i=0;i<5;i++){const t=(lo+hi)/2;if(col(mix(Q[a],Q[b],t))===cs[a])lo=t;else hi=t}Q.push(mix(Q[a],Q[b],cl((lo+hi)/2,.07,.93)));cuts.set(key,k=Q.length-1)}return k},
      poly=(l,c)=>{for(let i=2;i<l.length;i++)I.push(vx(l[0],c),vx(l[i-1],c),vx(l[i],c))};
    for(let i=0;i<R-1;i++)for(let j=0;j<S;j++){const j2=(j+1)%S,l=[i*S+j,(i+1)*S+j,(i+1)*S+j2,i*S+j2],c=l.map(k=>cs[k]),X=c.map((v,k)=>v!==c[(k+1)&3]),n=X.filter(Boolean).length;
      if(!n)poly(l,c[0]);
      else if(n===2){const a=X.indexOf(true),b=X.lastIndexOf(true),p=cut(l[a],l[a+1]),q=cut(l[b],l[(b+1)&3]);poly([p,...l.slice(a+1,b+1),q],c[a+1]);poly([q,...l.slice(b+1),...l.slice(0,a+1),p],c[a])}
      else{const e=l.map((k,v)=>cut(k,l[(v+1)&3]));Q.push(mix(mix(Q[l[0]],Q[l[2]],.5),mix(Q[l[1]],Q[l[3]],.5),.5));const z=Q.length-1;l.forEach((k,v)=>poly([k,e[v],z,e[(v+3)&3]],c[v]))}}
    for(const i of [0,R-1]){if(o.open&&!i)continue;const n=G[i].t.map(q=>i?q:-q),b=D[i][4]*.12*sp.r,z=Q.length;Q.push({p:at[i].map((v,k)=>v+n[k]*b),n,h:D[i][5]});for(let j=0;j<S;j++){const a=i*S+j,b=i*S+(j+1)%S,c=cs[a];if(i)I.push(vx(z,c),vx(b,c),vx(a,c));else I.push(vx(z,c),vx(a,c),vx(b,c))}}};
  /* a ball at x y z: rx deep, ry wide and rz high from its middle. ax: the way it faces, if not forward */
  const ball=(sp,b,x,y,z,rx,ry,rz,c,seg=8,n=2,ax=[1,0,0])=>{const r=[],m=Math.max(4,Math.round(seg*.75));for(let i=0;i<=m;i++){const u=i/m*PI*.94+PI*.03,k=-cos(u)*rx;r.push([x+k*ax[0],y+k*ax[1],z+k*ax[2],sin(u)*ry,sin(u)*rz,0,n])}tube(sp,r,{chain:[b],seg,k:r.length,ax,col:c})};
  /* a small flat-sided block, for what is too small to round: a glint, a lash, a whisker. turn: about the upright, lift: nose up */
  const block=(sp,b,x,y,z,w,d,h,c,turn=0,lift=0)=>{const o=sp.at(x,y,z),k=sp.r/2,ct=cos(turn),st=sin(turn),cf=cos(lift),sf=sin(lift),X=[ct*cf,st*cf,sf],Y=[-st,ct,0],Z=[-ct*sf,-st*sf,cf],w0=[id[b],id[b],0],pt=(i,j,l)=>[0,1,2].map(a=>o[a]+X[a]*i*w*k+Y[a]*j*d*k+Z[a]*l*h*k);
    for(const [n,q] of [[X,[[1,-1,-1],[1,-1,1],[1,1,1],[1,1,-1]]],[X.map(v=>-v),[[-1,1,-1],[-1,1,1],[-1,-1,1],[-1,-1,-1]]],[Y,[[1,1,-1],[1,1,1],[-1,1,1],[-1,1,-1]]],[Y.map(v=>-v),[[-1,-1,-1],[-1,-1,1],[1,-1,1],[1,-1,-1]]],[Z,[[-1,-1,1],[-1,1,1],[1,1,1],[1,-1,1]]],[Z.map(v=>-v),[[-1,1,-1],[-1,-1,-1],[1,-1,-1],[1,1,-1]]]]){const v=q.map(e=>{const p=pt(...e);return vert(p[0],p[1],p[2],n,c,w0)});I.push(v[0],v[1],v[2],v[0],v[2],v[3])}};
  /* a thin sheet that is seen from both sides, for fins and a butterfly's wings: rows of corners [x, y, z, place on the chain of bones]; o.col gives the
     colour of each cell (row, column), so a line between two colours is as sharp as an edge */
  const sheet=(sp,G,o)=>{const R=G.length,S=G[0].length,p=G.map(r=>r.map(q=>sp.at(q[0],q[1],q[2]))),seen=new Map(),to=(a,b)=>[b[0]-a[0],b[1]-a[1],b[2]-a[2]],m=o.chain.length-1,
      // the way the sheet faces; where all its rays meet in one point, the way it faces a little further out
      way=(i,j)=>{const x=to(p[Math.max(0,i-1)][j],p[Math.min(R-1,i+1)][j]),y=to(p[i][Math.max(0,j-1)],p[i][Math.min(S-1,j+1)]),n=[x[1]*y[2]-x[2]*y[1],x[2]*y[0]-x[0]*y[2],x[0]*y[1]-x[1]*y[0]],l=Math.hypot(...n);return l>1e-6?n.map(q=>q/l):i<R-1?way(i+1,j):[0,0,1]},
      at=(i,j,c,s)=>{const key=((i*S+j)*2+(s>0?1:0))*16777216+c;let v=seen.get(key);if(v===undefined){const h=cl(G[i][j][3]||0,0,m),k=Math.min(m,Math.floor(h));seen.set(key,v=vert(...p[i][j],way(i,j).map(q=>q*s),c,[id[o.chain[k]],id[o.chain[Math.min(m,k+1)]],h-k]))}return v};
    for(let i=0;i<R-1;i++)for(let j=0;j<S-1;j++){const c=o.col(i,j);for(const s of [1,-1]){const a=at(i,j,c,s),b=at(i+1,j,c,s),e=at(i+1,j+1,c,s),f=at(i,j+1,c,s);if(s<0)I.push(a,b,e,a,e,f);else I.push(a,e,b,a,f,e)}}};
  /* a flat round spot on both sides of a sheet, h off it */
  const spot=(sp,b,x,y,z,rx,ry,c,h=.05,seg=7)=>{for(const s of [1,-1]){const v=[];for(let i=0;i<seg;i++){const a=i/seg*TAU;v.push(vert(...sp.at(x+cos(a)*rx,y+sin(a)*ry,z+s*h),sp.dir([0,0,s]),c,[id[b],id[b],0]))}for(let i=2;i<seg;i++)if(s<0)I.push(v[0],v[i-1],v[i]);else I.push(v[0],v[i],v[i-1])}};
  /* a crystal with flat sides and sharp edges, from the point p along d (its own directions, not the drawing's): L long, w half its width at the shoulder, where it
     narrows to its tip. o.n sides, o.tip how much of it is the tip, o.root how wide it starts, o.cut how slanted the shoulder is, o.flat how thin it is one way, o.side which
     way that is, o.turn, o.off [x, y] where the tip leans; col(i, u): the colour of side i at its foot (0), its shoulder (1) and its tip (2) */
  const gem=(b,p,d,L,w,col,o={})=>{const n=o.n||6,l=Math.hypot(...d),D=d.map(v=>v/l),h=o.side||(ab(D[1])<.9?[0,1,0]:[1,0,0]),q=h[0]*D[0]+h[1]*D[1]+h[2]*D[2],X0=h.map((v,k)=>v-q*D[k]),xl=Math.hypot(...X0),X=X0.map(v=>v/xl),Y=[D[1]*X[2]-D[2]*X[1],D[2]*X[0]-D[0]*X[2],D[0]*X[1]-D[1]*X[0]],W=[id[b],id[b],0],
      at=(x,y,z)=>[0,1,2].map(k=>p[k]+X[k]*x+Y[k]*y+D[k]*z),tip=o.tip===undefined?.3:o.tip,ring=(r,z,c)=>Array.from({length:n},(_,i)=>{const a=(i+.5)/n*TAU+(o.turn||0);return at(cos(a)*w*r,sin(a)*w*r*(o.flat||1),z+cos(a*1+1)*w*c)}),A=ring(o.root===undefined?.72:o.root,0,0),B=ring(1,L*(1-tip),o.cut===undefined?.5:o.cut),t=at((o.off?o.off[0]:.18)*w,(o.off?o.off[1]:.12)*w,L);
    const face=(pts,cs)=>{const u=[0,1,2].map(k=>pts[1][k]-pts[0][k]),v=[0,1,2].map(k=>pts[2][k]-pts[0][k]);let m=[u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0]];const ml=Math.hypot(...m)||1,mid=[0,1,2].map(k=>pts.reduce((s,e)=>s+e[k],0)/pts.length-p[k]),z=mid[0]*D[0]+mid[1]*D[1]+mid[2]*D[2],out=mid.map((e,k)=>e-z*D[k]),s=m[0]*out[0]+m[1]*out[1]+m[2]*out[2]>0?1:-1;m=m.map(e=>e/ml*s);
      const vs=pts.map((e,i)=>vert(e[0],e[1],e[2],m,cs[i],W));for(let i=2;i<vs.length;i++)if(s<0)I.push(vs[0],vs[i-1],vs[i]);else I.push(vs[0],vs[i],vs[i-1])};
    for(let i=0;i<n;i++){const j=(i+1)%n,c0=col(i,0),c1=col(i,1),c2=col(i,2);face([A[i],A[j],B[j],B[i]],[c0,c0,c1,c1]);face([B[i],B[j],t],[c1,c1,c2])}};
  const geo=()=>{const g=new BufferGeometry(),n=P.length/3,L=new Uint8Array(G2);g.setAttribute('position',new BufferAttribute(new Float32Array(P),3));g.setAttribute('normal',new BufferAttribute(new Int8Array(N.map(Math.round)),3,true));g.setAttribute('color',new BufferAttribute(new Uint8Array(K.map(Math.round)),3,true));g.setAttribute('lit',new BufferAttribute(L,2,true));
    g.setAttribute('skinIndex',new BufferAttribute(new Uint8Array(J),4));g.setAttribute('skinWeight',new BufferAttribute(new Uint8Array(W),4,true));g.setIndex(n>65535?new BufferAttribute(new Uint32Array(I),1):new BufferAttribute(new Uint16Array(I),1));return g};
  return{bone,tube,ball,block,sheet,spot,gem,light,geo,bones,rest,id,fine}}

/* ---- four legs ----
   The spaces of a four-legged animal, with the sizes the editor may change (s: body, legs, neck, head, ears, horns, tail). hip: how high its legs begin
   in the drawing; low: where its belly ends there (short legs still carry a big body clear of the ground); tall: how long the legs really are, against the
   drawing */
export function quadSpaces(s,hip,low,neck,headAt,tail,tall=1){const g=s.legs*tall,b=s.body,rt=Math.sqrt(g),top=[0,0,Math.max(hip*g,(hip-low)*b+.5)],T=space([0,0,hip],top,b),nk=T.at(...neck),hd=[nk[0]+(headAt[0]-neck[0])*s.neck,0,nk[2]+(headAt[2]-neck[2])*s.neck],nl=Math.sqrt(s.neck);
  return{T,neck:space(neck,nk,[s.neck,(b+s.head)/2,s.neck],(b+s.head)/2*lp(1,nl,.3)),headAt:hd,tail:space(tail,T.at(...tail),[s.tail,Math.sqrt(s.tail),s.tail],Math.sqrt(s.tail)),
    /* a leg from its joint at x y down to the ground */
    leg:(x,y,z)=>{const p=T.at(x,y,z);return space([x,y,0],[p[0],p[1],0],[rt,rt,p[2]/z],rt)}}}
/* the legs' joints: [name, x, z] from the hip down to the ankle, the last being where the foot turns */
export const legBones=(B,q,parent,n,y,J)=>{let up=parent;const sp=q.leg(J[0][1],y,J[0][2]),at=[];J.forEach(([nm,x,z],i)=>{const p=sp.at(x,y,z);B.bone(n+nm,up,p);at.push([p[0],p[2]]);up=n+nm});return{n,at,sp,y,names:J.map(j=>n+j[0])}};

/* uneven patches: blobs of [x, y, z, how far they reach each way], with a ragged edge. Out at the side (past SIDE) only x and z count, so a thigh and the
   belly behind it agree on where a patch ends */
const SIDE=4.5;export const inBlob=(p,L)=>{const Y=cl(p[1],-SIDE,SIDE),w=sin(p[0]*.9+p[2]*1.1)*.16+sin(p[2]*1.7-p[0]*.6+Y*.5)*.13+sin(p[0]*2.3+Y*1.1)*.08;for(const b of L){const x=(p[0]-b[0])/b[3],y=(Y-b[1])/b[4],z=(p[2]-b[2])/b[5];if(x*x+y*y+z*z<1+w)return true}return false};
const PATCH=[[-8,4.5,18,6,3.9,6.4],[4.6,4.5,15.6,4.6,3.4,6],[-1.5,-4.5,17.8,6.6,3.9,6],[-12.6,-3,13.6,3.2,5,4.4],[9,-4.5,20.5,4,3,3.6],[7.6,0,23,3,3,1.6]];

export function cow(o,s,fine){const B=sculpt(fine),q=quadSpaces(s,13,6.6,[11.2,0,19.4],[17,0,23.4],[-12.9,0,21.6]),{T}=q,c=o.c,d=o.d,l=o.l,shag=!!o.shag,h=o.h,b=(n,p,at)=>B.bone(n,p,at),hd=q.headAt;
  const pale=blend(c,l,.55),dark=shade(c,.8);
  b('trunk',null,T.at(0,0,16));b('hips','trunk',T.at(-8,0,16));b('chest','trunk',T.at(7,0,16));b('neck','chest',T.at(11.2,0,19.4));b('head','neck',hd);
  const H=space([0,0,0],hd,s.head,s.head,.52),E=[H.at(-.9,2.9,1.5),H.at(-.9,-2.9,1.5)];b('jaw','head',H.at(2.4,0,-1.8));b('el','head',E[0]);b('er','head',E[1]);
  const tl=[[-12.9,21.6],[-14.3,17.6],[-14.5,13.6],[-14.4,10]],tn=['tail','tail2','tail3','tip'];tl.forEach((p,i)=>b(tn[i],i?tn[i-1]:'hips',q.tail.at(p[0],0,p[1])));
  // the trunk: a broad barrel with a deep belly, hip bones and a level back
  const hide=o.spots?(p,n)=>inBlob(p,PATCH)?d:n[2]<-.86?l:c:shag?(p,n)=>fr(p[0]*.4+p[1]*.15+sin(p[2]*.55+p[1]*.7)*.24)<.3?d:c:(p,n)=>n[2]<-.62?pale:n[2]>.8||p[0]>9.4?dark:c;
  B.tube(T,[[-13.7,0,17.6,1.6,2,0],[-13,0,17.3,4.5,4.9,0],[-10.8,0,16.6,6.2,6.3,0],[-7,0,15.9,6.6,6.8,.35],[-3,0,15.2,7.1,7.4,.8],[1,0,15.1,7.2,7.5,1.2],[5,0,15.5,6.8,7.2,1.7],[8.5,0,16.1,6,6.9,2],[11,0,16.8,4.9,6,2],[12.8,0,17.5,3.3,4.4,2],[13.5,0,17.8,1.5,2.2,2]],{chain:['hips','trunk','chest'],seg:22,k:22,ax:[1,0,0],n:2.9,egg:-.05,col:hide});
  for(const y of [1,-1])B.ball(T,'hips',-8.6,y*3.7,21.1,2.9,2,1.5,hide,9);
  // the neck, with the loose skin that hangs under it
  const neckCol=o.spots?(p,n)=>p[0]>12.4||inBlob(p,PATCH)?d:c:shag?hide:(p,n)=>n[2]<-.5?c:dark;
  B.tube(q.neck,[[7.6,0,17.2,3.6,5.2,0],[11.2,0,19,3.6,5,.5],[14,0,21,3.1,4.2,1],[16.2,0,22.7,2.8,3.5,1.6],[17.8,0,23.8,2.3,2.8,2]],{chain:['chest','neck','head'],seg:14,k:8,n:2.7,col:neckCol,open:1});
  B.tube(q.neck,[[8.4,0,11.6,.5,1.2,0],[11,0,13.2,.75,2.4,0],[13.2,0,16.2,.7,2.6,.7],[15,0,19.2,.6,1.8,1.3],[16.4,0,20.8,.3,.8,2]],{chain:['chest','neck','head'],seg:8,k:7,n:2,col:o.spots?c:dark});
  // the head: a broad brow, a long face and a square muzzle
  const face=o.spots?(p,n)=>p[0]>7.5?l:ab(p[1])<.85+ab(p[0]-3.6)*.13&&n[2]>.25?c:d:shag?(p,n)=>p[0]>8?l:n[2]>.35&&p[0]<5?d:c:(p,n)=>p[0]>8.6?shade(l,.42):p[0]>7.1?l:n[2]>.5?dark:c,nose=o.spots?blend(l,PINK,.4):shag?blend(l,PINK,.45):0x3a2c28;
  B.tube(H,[[-2.7,0,.6,1.3,1.5],[-1.9,0,.6,2.7,2.7],[.2,0,.5,3.4,3.35],[2.4,0,.25,3.3,3.2],[4.6,0,-.15,2.75,2.75],[6.6,0,-.45,2.5,2.35],[8.1,0,-.6,2.85,2.35],[9.8,0,-.75,3.05,2.35],[10.9,0,-.85,2.8,2.1],[11.6,0,-.9,1.9,1.4]],{chain:['head'],seg:16,k:15,n:3.3,col:face});
  B.tube(H,[[1.6,0,-2.3,1.5,.8],[4.4,0,-2.75,1.8,1],[7.6,0,-3,2.2,1.05],[9.6,0,-3,2.2,.95],[10.6,0,-2.8,1.3,.6]],{chain:['jaw'],seg:10,k:6,n:3,col:p=>p[0]>7?l:o.spots?d:c});
  B.ball(H,'head',11.5,0,-.35,.6,2.2,1.1,nose,10,3);for(const y of [1,-1])B.ball(H,'head',12,y*1.25,-.2,.35,.55,.5,0x2a1a18,6);
  for(const y of [1,-1]){B.ball(H,'head',2.7,y*3.02,.9,1.15,.55,1.05,shade(o.spots?d:c,.62),8);B.ball(H,'head',2.8,y*3.2,.85,.85,.55,.85,EYE,8);B.block(H,'head',3.15,y*3.68,1.25,.4,.22,.4,0xffffff);B.tube(H,[[1.5,y*3.05,1.2,.5,.3],[2.7,y*3.45,1.95,.6,.38],[3.95,y*3.05,1.3,.5,.3]],{chain:['head'],seg:6,k:5,n:2,col:o.spots?d:shag?d:dark})}
  if(!shag)B.ball(H,'head',-.6,0,3.7,1.7,1.9,1.1,o.spots?c:dark,9,2.4);
  // horns: short ones that curve up, or the long sweep of a Highland cow
  const hr=s.horns;for(const y of [1,-1]){const h0=H.at(-.7,y*2.4,2.7),HS=space([-.7,y*2.4,2.7],h0,s.head*hr,s.head*Math.sqrt(hr),.3);
    B.tube(HS,shag?[[-.7,y*1.9,2.5,1,1],[-.4,y*4.6,3,1,1],[.6,y*8,3.7,.85,.85],[1.6,y*10.8,5.6,.65,.65],[1.5,y*12.2,8.4,.42,.42],[.7,y*12.6,10.8,.14,.14]]:[[-.7,y*2,2.5,.85,.85],[-.5,y*3.6,3.1,.85,.85],[.2,y*5,4.3,.65,.65],[.9,y*5.4,5.8,.42,.42],[1.3,y*5.2,6.9,.12,.12]],{chain:['head'],seg:8,k:shag?9:7,n:2,side:[1,0,0],col:(p,n,u)=>u>.78?shade(h,.38):u<.2?shade(h,.82):h})}
  // ears that stand out to the sides, pink inside
  [[1,'el',E[0]],[-1,'er',E[1]]].forEach(([y,n,at])=>{const S=space([0,0,0],at,s.head*s.ears,undefined,.4);B.tube(S,[[0,0,0,.6,.5],[-.1,y*1.3,.1,1.15,.55],[-.2,y*3,0,1.45,.5],[-.3,y*4.6,-.4,1.05,.4],[-.3,y*5.7,-.8,.25,.2]],{chain:[n],seg:8,k:7,n:2,side:[0,0,1],col:(p,e,u)=>e[0]>.45&&u>.12&&u<.9?blend(PINK,o.spots?d:c,.25):o.spots?d:shag?d:c})});
  // legs: shoulders and thighs that run into the body, bony knees and hocks, cloven hooves
  const up=o.spots?p=>inBlob(p,PATCH)?d:c:shag?hide:(p,n)=>p[2]<6.4?shade(c,.62):c,L=[];
  for(const [n,y] of [['fl',1],['fr',-1]]){const G=legBones(B,q,'chest',n,y*4.1,[['',8.4,13],['2',8.75,7],['3',8.5,2.5]]);L.push(Object.assign(G,{front:1}));const Y=y*4.1,ch=G.names;
    B.tube(G.sp,[[8,Y*.8,17,1.9,3.4,0],[8.2,Y,14.2,2.2,3.4,0],[8.4,Y,11,1.95,2.6,0],[8.6,Y,8.7,1.6,1.9,.2],[8.8,Y,7.1,1.62,1.8,.5],[8.7,Y,5.7,1.3,1.35,.85],[8.5,Y,3.9,1.12,1.2,1],[8.45,Y,2.8,1.35,1.45,1.4],[8.65,Y,1.7,1.4,1.55,2]],{chain:ch,seg:11,k:13,n:2.6,col:up});
    for(const t of [1,-1])B.tube(G.sp,[[8.6,Y+t*.75,2,.68,1.3,2],[8.85,Y+t*.8,1,.78,1.65,2],[9,Y+t*.85,.02,.86,1.95,2]],{chain:ch,seg:8,k:3,n:3,ax:[0,0,-1],col:shag?shade(HOOF,1.35):HOOF})}
  for(const [n,y] of [['bl',1],['br',-1]]){const G=legBones(B,q,'hips',n,y*4.2,[['',-9,15],['1',-7.3,11.2],['2',-11.2,7.4],['3',-10.7,2.5]]);L.push(G);const Y=y*4.2,ch=G.names;
    B.tube(G.sp,[[-9.4,Y*.78,18.6,2,3.6,0],[-8.9,Y,15.4,2.5,4.2,.15],[-8.3,Y,12.6,2.45,3.6,.6],[-8.9,Y,10.3,1.95,2.5,1],[-10.5,Y,8.4,1.55,1.95,1.5],[-11.2,Y,7.2,1.45,1.7,1.85],[-11.05,Y,5.6,1.2,1.25,2],[-10.75,Y,3.7,1.12,1.18,2],[-10.65,Y,2.7,1.35,1.42,2.45],[-10.45,Y,1.7,1.4,1.5,3]],{chain:ch,seg:11,k:14,n:2.6,col:up});
    for(const t of [1,-1])B.tube(G.sp,[[-10.5,Y+t*.75,2,.68,1.25,3],[-10.3,Y+t*.8,1,.78,1.6,3],[-10.15,Y+t*.85,.02,.86,1.9,3]],{chain:ch,seg:8,k:3,n:3,ax:[0,0,-1],col:shag?shade(HOOF,1.35):HOOF})}
  if(!shag){B.ball(T,'hips',-6.4,0,8.6,3.3,2.9,2.1,o.spots?l:blend(l,PINK,.35),10);for(const x of [-7.6,-5.2])for(const y of [1,-1])B.ball(T,'hips',x,y*1.3,6.6,.4,.4,.8,PINK,5)}
  // the tail: a thin rope with a tuft
  B.tube(q.tail,[[-12.6,0,22,1,1,0],[-13.8,0,20,.8,.8,.5],[-14.4,0,17,.6,.6,1],[-14.5,0,13.6,.52,.52,2],[-14.4,0,10.6,.55,.55,2.8],[-14.4,0,9.6,1.05,1.05,3],[-14.3,0,7.4,1.3,1.3,3],[-14.2,0,5.2,.8,.8,3],[-14.2,0,4.2,.12,.12,3]],{chain:tn,seg:7,k:15,n:2,col:(p,n,u)=>u>.62?(o.spots?d:shade(d,.8)):o.spots?c:shag?d:c});
  if(shag){// long hair: two rows of locks down each side, under the neck, down the legs and over the eyes
    const lock=(sp,bone,x,y,z,len,w,out,cc,fwd=0)=>B.tube(sp,[[x,y,z,.5,w*.8],[x+fwd*.4-.1,y+out*.5,z-len*.35,.55,w],[x+fwd*.8-.2,y+out*.45,z-len*.72,.4,w*.75],[x+fwd,y+out*.1,z-len,.1,w*.16]],{chain:[bone],seg:6,k:4,n:2.2,col:cc}),tone=i=>[c,d,shade(c,1.1),shade(d,1.12)][((i%4)+4)%4];
    for(const y of [1,-1]){for(let i=0;i<9;i++){const x=-11.6+i*2.5,f=x<-2?'hips':x<3?'trunk':'chest',w=cl(1-ab(x)/22);lock(T,f,x,y*(3.6+3.3*w),16.6+1.4*w,7.6+(i%3)*.8,1.55,y*.7,tone(i*3+(y>0?1:0)))}
      for(let i=0;i<9;i++){const x=-10.6+i*2.4,f=x<-2?'hips':x<3?'trunk':'chest';lock(T,f,x,y*(5.2-ab(x)*.12),11.6-ab(x)*.06,7.2-(i%2)*1.1,1.5,y*.35,tone(i+(y>0?2:0)))}
      for(let i=0;i<3;i++){lock(q.neck,'neck',12+i*1.7,y*2.6,19.4+i*1.5,5.4,1.2,y*.4,tone(i*2+1));for(const G of L)if(G.y*y>0)lock(G.sp,G.names[0],(G.front?7:-10.4)+i*1.5,G.y+y*(i===1?1.3:.9),9.6,4.4+i%2,1,y*.3,tone(i+(G.front?1:2)))}}
    for(let i=0;i<4;i++)lock(q.neck,'chest',9.6+i*1.4,(i%2?1:-1)*.9,13+i*1.5,5.6,1.3,0,tone(i));
    for(let i=-3;i<=3;i++){const y=i*.92,q=ab(i);B.tube(H,[[-1.9,y*.6,3.2,.8,.7],[.6,y*.95,4.3-q*.13,1.05,.75],[3,y*1.12,3.7-q*.16,1.05,.7],[5.2,y*1.26,2.45-q*.22,.8,.5],[7-q*.55,y*1.36,1.1-q*.35,.1,.1]],{chain:['head'],seg:6,k:7,n:2.2,col:tone(i*3+9)})}
    for(const y of [1,-1])B.tube(H,[[-1.4,y*2.4,2.9,.7,.6],[.4,y*3.4,2.4,.8,.55],[2.2,y*3.8,.6,.7,.5],[3,y*3.7,-1.4,.12,.12]],{chain:['head'],seg:6,k:5,n:2.2,col:tone(y+2)})}
  return{B,legs:L,kind:'cow',fold:1,hip:13*s.legs,head:hd,foot:1.7,wide:6.8*s.body,reach:26*s.body}}

export function cat(o,s,fine){const B=sculpt(fine),q=quadSpaces(s,9.4,4.8,[6,0,11.6],[8.9,0,14.6],[-7.7,0,11.8],.9),{T}=q,c=o.c,d=o.d,l=o.l,bib=!!o.bib,iris=o.e,hd=q.headAt,b=(n,p,at)=>B.bone(n,p,at);
  b('trunk',null,T.at(0,0,10.6));b('hips','trunk',T.at(-4.7,0,10.2));b('chest','trunk',T.at(4.2,0,10.2));b('neck','chest',T.at(6,0,11.4));b('head','neck',hd);
  const H=space([0,0,0],hd,s.head,s.head,.06),E=[H.at(.5,1.85,3.1),H.at(.5,-1.85,3.1)];b('jaw','head',H.at(2.2,0,-.6));b('el','head',E[0]);b('er','head',E[1]);
  const tl=[[-7.7,11.8],[-10.6,10.9],[-13.4,10.9],[-15.8,12.4]],tn=['tail','tail2','tail3','tip'];tl.forEach((p,i)=>b(tn[i],i?tn[i-1]:'hips',q.tail.at(p[0],0,p[1])));
  // stripes: bands that run down from the back and fade out on the flanks; the black cat has none but a white bib
  const band=(x,z)=>fr(x*.36+sin(z*.8)*.1)<.36,fur=bib?(p,n)=>p[0]>4.6&&n[2]<.15&&ab(p[1])<1.9||n[2]<-.75&&p[0]>-3?l:c:(p,n)=>n[2]<-.7||p[0]>6.2&&n[2]<.1?l:n[2]>.94||n[2]>-.35&&band(p[0],p[2])?d:c;
  // the trunk: slim, a little arched, tucked up behind the ribs
  B.tube(T,[[-8.3,0,10.8,.7,.9,0],[-7.7,0,10.7,1.7,2,0],[-6.2,0,10.4,2.6,2.95,0],[-3.9,0,10.8,2.75,3,.35],[-1.2,0,11.2,2.65,2.8,.9],[1.5,0,10.9,2.65,2.9,1.4],[4,0,10.4,2.7,3.15,2],[5.9,0,10.5,2.35,2.9,2],[7.2,0,11.1,1.6,2,2],[7.7,0,11.4,.7,.9,2]],{chain:['hips','trunk','chest'],seg:16,k:21,ax:[1,0,0],n:2.4,col:fur});
  B.tube(q.neck,[[4.6,0,10.9,2,2.6,0],[6.4,0,12,2,2.2,.6],[7.9,0,13.4,1.95,2,1.3],[9.2,0,14.8,1.7,1.7,2]],{chain:['chest','neck','head'],seg:12,k:6,n:2.2,open:1,col:bib?(p,n)=>n[2]<.05&&n[0]>0?l:c:(p,n)=>n[2]<-.1?l:band(p[0]*1.1+2,p[2])?d:c});
  // the head: round, broad in the cheeks, with a short muzzle. A tabby has lines over its brow and across its cheeks
  const mask=bib?(p,n)=>p[0]>2.2&&p[2]<.35&&ab(p[1])<2.2||p[0]>2.2&&ab(p[1])<.5*(2.9-p[2])?l:c:(p,n)=>{const y=ab(p[1]);return p[0]>2&&p[2]<.25+.1*y?l:p[2]>2.2&&p[0]<3&&(y<.42||ab(y-1.35-.12*(3-p[0]))<.42)||y>2.2&&p[0]<1.9&&(ab(p[2]-1.25+(1.9-p[0])*.16)<.42||ab(p[2]+.35+(1.9-p[0])*.22)<.4)?d:c};
  B.tube(H,[[-2.6,0,1.25,1,1.1],[-2,0,1.3,2.2,2.1],[-.5,0,1.3,3.1,2.75],[1,0,1.15,3.4,2.8],[2.3,0,.9,3.15,2.55],[3.1,0,.65,2.55,2.1],[3.65,0,.45,1.75,1.5],[3.95,0,.35,.85,.8]],{chain:['head'],seg:26,k:17,n:2.3,egg:-.06,col:mask});
  // almond eyes with slit pupils, two whisker pads, a chin and a small nose
  const lid=bib?shade(c,1.3):shade(c,.9);for(const y of [1,-1]){const A=[.87,y*.48,.1],O=k=>[3.84+A[0]*k,y*1.66+A[1]*k,1.34+A[2]*k],E1=(k,w,h,d,c,g)=>B.ball(H,'head',...O(k),d,w,h,c,g,2,A);E1(-.14,1.04,.96,.3,bib?shade(c,2.1):shade(d,.42),12);E1(-.1,.92,.85,.38,/* the upper lid, higher at the outer corner */p=>p[2]>1.86+(ab(p[1])-1.66)*.3?lid:iris,14);B.ball(H,'head',...O(.08).slice(0,2),1.26,.24,.38,.56,EYE,8,2,A);B.block(H,'head',4.2,y*1.58,1.56,.1,.28,.28,0xffffff);
    B.ball(H,'head',3.7,y*.68,-.12,.72,.86,.66,l,9);if(fine===1)for(let i=0;i<2;i++)B.block(H,'head',3.85,y*2.4,.02-i*.4,.09,2.3,.09,blend(l,0xffffff,.5),y*.32,0)}
  B.ball(H,'jaw',3.1,0,-.92,.92,.95,.52,l,8);B.ball(H,'head',4.18,0,.42,.36,.46,.32,o.n===undefined?PINK:o.n,7);
  // ears: broad at the foot, pointed, pink inside
  [[1,'el',E[0]],[-1,'er',E[1]]].forEach(([y,n,at])=>{const S=space([0,0,0],at,s.head*s.ears);B.tube(S,[[-.1,-y*.1,-.9,1.7,.95],[-.1,y*.1,.3,1.42,.7],[-.15,y*.42,1.5,.82,.42],[-.2,y*.66,2.45,.1,.08]],{chain:[n],seg:12,k:7,n:2.1,col:(p,e,u)=>e[0]>.5&&u<.84&&u>.12&&ab(p[1]-y*.25)<1.05-u*.75?blend(PINK,c,.2):u>.82&&!bib?d:c})});
  const L=[],sock=bib?1.9:1.7;
  for(const [n,y] of [['fl',1],['fr',-1]]){const Y=y*1.6,G=legBones(B,q,'chest',n,Y,[['',4.9,9.4],['2',4.45,5],['3',4.95,1.35]]),ch=G.names;L.push(Object.assign(G,{front:1}));const cc=(p,e)=>p[2]<(bib?3.4:sock)?l:!bib&&p[2]<8&&fr(p[2]*.5)<.36?d:c;
    B.tube(G.sp,[[4.7,Y*.7,11.4,1.1,2,0],[4.9,Y,9.4,1.35,1.8,0],[4.7,Y,7,1.12,1.3,.1],[4.5,Y,5.1,.95,1.05,.5],[4.65,Y,3.4,.84,.88,.95],[4.9,Y,1.9,.84,.88,1.5],[5.1,Y,1.05,.9,.9,2]],{chain:ch,seg:9,k:11,n:2.2,col:cc});
    B.tube(G.sp,[[4,Y,.72,.72,.6,2],[4.9,Y,.8,1.02,.82,2],[5.9,Y,.72,1.08,.74,2],[6.6,Y,.56,.7,.48,2]],{chain:ch,seg:9,k:5,n:2.4,ax:[1,0,0],col:l})}
  for(const [n,y] of [['bl',1],['br',-1]]){const Y=y*1.8,G=legBones(B,q,'hips',n,Y,[['',-5,9.8],['1',-3.3,6.4],['2',-6.6,3.7],['3',-6,1.3]]),ch=G.names;L.push(G);const cc=(p,e)=>p[2]<(bib?1.9:sock)?l:!bib&&fr(p[2]*.42+.2)<.38&&e[1]*y>.2?d:c;
    B.tube(G.sp,[[-5.3,Y*.7,11.6,1.2,2.3,0],[-4.9,Y,9.5,1.62,2.65,.15],[-4.1,Y,7.4,1.5,2.15,.6],[-4.5,Y,5.8,1.12,1.5,1],[-5.9,Y,4.4,.85,1.05,1.45],[-6.6,Y,3.5,.8,.95,1.85],[-6.35,Y,2.4,.74,.78,2],[-6.05,Y,1.4,.84,.86,2.5],[-5.8,Y,1,.88,.88,3]],{chain:ch,seg:9,k:13,n:2.2,col:cc});
    B.tube(G.sp,[[-6.8,Y,.68,.7,.55,3],[-5.9,Y,.76,.98,.78,3],[-4.9,Y,.7,1.04,.72,3],[-4.2,Y,.55,.68,.46,3]],{chain:ch,seg:9,k:5,n:2.4,ax:[1,0,0],col:l})}
  B.tube(q.tail,[[-7.2,0,11.9,.95,.95,0],[-9,0,11.2,.82,.82,.45],[-11.4,0,10.7,.76,.76,1.2],[-13.7,0,11,.72,.72,2.1],[-15.7,0,12.3,.68,.68,2.9],[-16.8,0,14.1,.6,.6,3],[-17,0,15.3,.14,.14,3]],{chain:tn,seg:8,k:19,n:2,col:(p,n,u)=>bib?u>.86?l:c:u>.88||fr(u*5.2)<.4?d:c});
  return{B,legs:L,kind:'cat',fold:-1,sitZ:6.9*s.body,hip:9.4*.9*s.legs,head:hd,foot:1.5,wide:2.6*s.body,reach:22*s.body}}
export const PLANS={cow,cat};

/* ---- a finished body ---- */
/* what the legs need to know: how long each part is, and which way it points at rest (0 is straight down, + is backwards) */
const ang=(x,z)=>Math.atan2(-x,-z);
/* the lengths and angles of a leg's two halves */
export function limb(G){const J=G.at,v=[];for(let i=0;i+1<J.length;i++){const x=J[i+1][0]-J[i][0],z=J[i+1][1]-J[i][1];v.push([Math.hypot(x,z),ang(x,z)])}
  // a hind leg folds like a pantograph: thigh and shank keep their angle to each other, so the two of them count as one
  if(v.length===3){const [a,p]=v[0],[c,r]=v[2],x=-(a*sin(p)+c*sin(r)),z=-(a*cos(p)+c*cos(r));G.A=Math.hypot(x,z);G.pa=ang(x,z);G.B=v[1][0];G.pb=v[1][1];G.up=[v[0],v[1],J[2][0]-J[3][0],J[2][1]-J[3][1]]}else{G.A=v[0][0];G.pa=v[0][1];G.B=v[1][0];G.pb=v[1][1]}
  G.rest=J[J.length-1];return G}
export function legsOf(R,geo){const at=n=>{const p=R.B.rest[n];return[p[0],p[2]]};for(const G of R.legs){limb(G);const p=at(G.front?'chest':'hips');G.hip=[G.at[0][0]-p[0],G.at[0][1]-p[1]];G.j=G.names.map(n=>R.B.bones[R.B.id[n]])}
  R.t0=at('trunk');R.c0=[at('chest')[0]-R.t0[0],at('chest')[1]-R.t0[1]];R.h0=[at('hips')[0]-R.t0[0],at('hips')[1]-R.t0[1]];
  // a low belly bows less when it eats (dips), and a big head or a long neck bends down less, so that the mouth stops at the grass (eats)
  const g=GAIT[R.kind],h=at('head'),n=at('neck'),c=at('chest'),I=geo.attributes.skinIndex,p=geo.attributes.position,ids=l=>l.map(k=>R.B.id[k]),on=ids(['head','jaw']),of=ids(['trunk','hips','chest']),pts=[];let room=99,far=0;for(let i=0;i<p.count;i++){const b=I.getX(i);if(on.includes(b))pts.push([p.getX(i)-h[0],p.getZ(i)-h[1]]);else if(of.includes(b)){room=Math.min(room,p.getZ(i));far=Math.max(far,p.getX(i))}}
  const L=R.dips=cl((room-.3)/(g.low[0]*.5+far*.7*g.low[1]));
  const down=k=>{const a=g.low[1]*L,z=(v,q)=>v[1]*cos(q)-v[0]*sin(q),N=a+k*g.graze[0],H=N+k*g.graze[1],z0=R.t0[1]-g.low[0]*L*.5+z(R.c0,a)+z([n[0]-c[0],n[1]-c[1]],a)+z([h[0]-n[0],h[1]-n[1]],N);return pts.reduce((m,q)=>Math.min(m,z0+z(q,H)),1e9)};
  R.eats=1;if(down(1)<-.6){let lo=0,hi=1;for(let i=0;i<9;i++){const k=(lo+hi)/2;if(down(k)<-.2)hi=k;else lo=k}R.eats=lo}
  // sitting (sits: pitch, height, front and hind feet forward): the back rises until the front legs stand straight under the shoulders, however long they are, with
  // the rump on the ground as it was drawn; feet of legs longer still, or
  // too long to fold under the rump, go forward
  if(g.sit){const q=g.sit,G=R.legs[0],o=R.c0,F=G.A+G.B,hb=R.B.id.hips,s=at('hips'),rump=[];for(let i=0;i<p.count;i++)if(I.getX(i)===hb)rump.push([p.getX(i)-s[0],p.getZ(i)-s[1]]);
    const seat=a=>-R.h0[0]*sin(a)+R.h0[1]*cos(a)+rump.reduce((m,v)=>Math.min(m,v[1]*cos(a+q[2])-v[0]*sin(a+q[2])),1e9),s0=seat(q[0]),up=a=>R.sitZ+s0-seat(a),
      sh=a=>{const e=a+q[3];return[R.t0[0]+q[1]+o[0]*cos(a)+o[1]*sin(a)+G.hip[0]*cos(e)+G.hip[1]*sin(e)-G.rest[0],up(a)-o[0]*sin(a)+o[1]*cos(a)-G.hip[0]*sin(e)+G.hip[1]*cos(e)-G.rest[1]]},len=a=>{const [x,z]=sh(a);return Math.hypot(x-q[4],z)/F},now=len(q[0]);
    let a=q[0],f=q[4];if(now<.97||now>1.13){const w=now<.97?.98:1.08;let lo=-.1,hi=-1.12;for(let i=0;i<12;i++){const m=(lo+hi)/2;if(len(m)<w)lo=m;else hi=m}a=(lo+hi)/2;const [x,z]=sh(a);if(len(a)<.96)f=Math.min(x+Math.sqrt(Math.max(0,F*F*.96-z*z)),q[4]+10)}
    const H=R.legs.find(G=>!G.front),e=a+q[2],hx=R.t0[0]+q[1]+R.h0[0]*cos(a)+R.h0[1]*sin(a)+H.hip[0]*cos(e)+H.hip[1]*sin(e)-H.rest[0],hz=up(a)-R.h0[0]*sin(a)+R.h0[1]*cos(a)-H.hip[0]*sin(e)+H.hip[1]*cos(e)-H.rest[1],m=ab(H.A-H.B)*1.02+.1;
    R.sits=[a,up(a),f,Math.hypot(q[5]-hx,hz)<m?Math.max(q[5],hx+Math.sqrt(Math.max(0,m*m-hz*hz))):q[5]]}
  return R}
/* a tail that would go into the ground lies on it: link by link, each is lifted until its end is clear, and the next one keeps its own direction. L: the
   links ([x, z] each, from the hips to the end of the tail) and how thick it is at the end of each */
const LINKS=['tail','tail2','tail3','tip'],at0=new Vector3(),dir=new Vector3(),axis=new Vector3(),q0=new Quaternion(),q1=new Quaternion(),q2=new Quaternion(),up1=new Quaternion();
function lay(L,j){q0.copy(j.trunk.quaternion);at0.copy(j.hips.position).applyQuaternion(q0).add(j.trunk.position);q0.multiply(j.hips.quaternion);at0.add(dir.copy(j.tail.position).applyQuaternion(q0));
  LINKS.forEach((n,i)=>{const [x,z,r]=L[i+1],b=j[n],len=Math.hypot(x,z);q1.copy(q0).multiply(b.quaternion);dir.set(x,0,z).applyQuaternion(q1);
    if(at0.z+dir.z<r){const e=Math.asin(cl((r-at0.z)/len,-1,1))-Math.asin(cl(dir.z/len,-1,1)),h=Math.hypot(dir.x,dir.y)||1;up1.setFromAxisAngle(axis.set(dir.y/h,-dir.x/h,0),e);q2.copy(up1).multiply(q1);b.quaternion.copy(q0.invert()).multiply(q2);
      const c=j[LINKS[i+1]];if(c)c.quaternion.premultiply(q1.premultiply(up1.copy(q2).invert()));q1.copy(q2);dir.set(x,0,z).applyQuaternion(q1)}
    at0.add(dir);q0.copy(q1)})}
/* the two angles of a thigh A and a shank B that end X Z from their joint; s: which way the knee points */
const knee=(A,B,X,Z,s)=>{const d=cl(Math.hypot(X,Z),ab(A-B)*1.02+.05,(A+B)*.9985),t=ang(X,Z);return[t-s*Math.acos(cl((A*A+d*d-B*B)/(2*A*d),-1,1)),t+s*Math.acos(cl((B*B+d*d-A*A)/(2*B*d),-1,1))]};
/* bend one leg so that its ankle is at x z (in the animal's own frame) with the foot pitched f; its joint is at px pz on a part pitched a */
export function reach(G,px,pz,a,x,z,f){let X=x-px,Z=z-pz,d=Math.hypot(X,Z);const A=G.A,B=G.B,far=(A+B)*.9985,st=d>far?Math.min(1.14,d/far):1;d=cl(d/st,ab(A-B)*1.02+.05,far);
  const t=ang(X,Z),h=Math.acos(cl((A*A+d*d-B*B)/(2*A*d),-1,1)),k=Math.acos(cl((B*B+d*d-A*A)/(2*B*d),-1,1)),s=G.fold,p=t-s*h-G.pa,q=t+s*k-G.pb,j=G.j;
  // flat: a long hind foot (a rabbit's) that would push its heel into the ground lies on it, and the leg bends to reach the heel
  if(G.flat!==undefined&&p<G.flat){const m=G.flat,[[A1,a1],[B1,b1],hx,hz]=G.up,[u,w]=knee(A1,B1,X+hx*cos(m)+hz*sin(m),Z-hx*sin(m)+hz*cos(m),s),p1=u-a1,q3=w-b1;j[0].scale.z=1;j[0].rotation.y=p1-a;j[1].rotation.y=q3-p1;j[2].rotation.y=m-q3;j[3].rotation.y=f-m;return}
  j[0].rotation.y=p-a;j[0].scale.z=st;j[1].rotation.y=q-p;if(j.length===4){j[2].rotation.y=p-q;j[3].rotation.y=f-p}else j[2].rotation.y=f-q}

/* How each kind moves. w, r: its walking and running speeds (in its own lengths a second); S: how far a foot carries it, D: how much of a stride a foot
   is on the ground, up: how high it lifts, each walking and running; off: when each leg steps (fl, fr, bl, br); fore: how long a front foot stays down
   against a hind one; hip: how high the legs begin in the drawing; hop: how high the body flies in a run (twice a stride, or once), rock: how much it
   tips, flex: how much the spine works; leap: [how high, how much it tips] of what hops when it walks.
   How it behaves. br: how fast it breathes; low: [down, nose down, a front foot forward] and graze: [neck, head] when it eats; bite, jaw: how fast and
   how wide it chews, cud: it chews when it stands too; nod: with its steps; long: [neck, head] stretched out in a run; calm: what it does when it has
   stood for a while (n: 0 to 4, by its own number and the time; t: for how long); sit: [pitch, forward, hips, chest, front feet, hind feet] */
const HOOVES={w:9.5,r:55,S:[7.4,15],D:[.66,.44],up:[1.7,3.4],off:[[.25,.75,0,.5],[.5,.62,0,.14]],hip:13,hop:2.2,rock:.1,flex:.1,br:1.5,low:[1.1,.07,1],graze:[1.42,-.5],bite:6.2,jaw:.15,cud:1,nod:.075,long:[.3,.22]},
  PAWS={w:23,r:146,S:[7,15],D:[.62,.34],up:[1.5,2.6],off:[[.25,.75,0,.5],[.5,.6,0,.1]],hip:9.4,hop:2.6,twice:1,rock:.07,flex:.34,br:2.2,low:[3.1,.3,.4],graze:[1.42,-1.05],bite:13,jaw:.22,nod:.03,long:[.42,.4],sit:[-.78,.2,-.22,.16,-.7,7.1],bow:[.36,1.7,1.5,5]},
  TROT=[[0,.5,.52,.02],[.5,.62,0,.12]];
const GAIT={cow:HOOVES,cat:{...PAWS,calm:(n,t)=>t>.7?n<3||t>=3.4?'sit':'stretch':''},
  dog:{...PAWS,w:31.7,r:138,S:[8.4,16],D:[.5,.34],up:[1.8,2.8],off:TROT,hip:9.9,hop:2.4,flex:.24,br:2.6,low:[3,.26,.5],graze:[1.3,-.75],bite:9,jaw:.2,nod:.04,long:[.34,.3],sit:[-.8,.1,-.2,.16,-.6,7.5],bow:[.42,2.3,1.6,5.4],calm:(n,t)=>t>1.2?n<2?'sit':n===2&&t<3.4?'stretch':'':''},
  fox:{...PAWS,w:30,r:146,S:[7.6,15.5],D:[.5,.34],up:[1.6,2.7],off:TROT,hip:9.2,flex:.3,br:2,low:[3,.26,.5],graze:[1.36,-.8],bite:10,jaw:.18,nod:.035,long:[.36,.32],sit:[-.8,.1,-.2,.16,-.6,7.2],calm:(n,t)=>t>1.6&&n<2?'sit':''},
  goat:{...HOOVES,w:16.2,r:94,S:[7.2,14],D:[.62,.4],up:[1.7,3.6],hip:11,hop:3.4,rock:.13,flex:.13,br:1.9,low:[2.6,.16,1.1],graze:[1.95,-1.3],bite:8,jaw:.17,nod:.06,long:[.3,.2]},
  rabbit:{...PAWS,w:31,r:187,S:[5.6,11],D:[.46,.3],up:[1.6,2.8],off:[[.4,.46,0,.02],[.42,.5,0,.03]],fore:.72,hip:6.2,hop:0,rock:0,flex:.3,leap:[[2.4,.2],[5.2,.26]],br:4.6,low:[.9,.1,.4],graze:[.75,-.2],bite:17,jaw:.12,nod:0,long:[.16,.2],calm:(n,t)=>t>.9&&t<4.6&&n<3?'up':''}};
/* what each kind does with its tail. K: {T, live, mv, wk, rn, sit, str, eat, up, W: the stride's own angle, tilt: how the back is pitched, id, run} */
const TAILS={
  // up when it walks, streaming in a run, waving at the tip when it stands, round its feet when it sits
  cat(M,K){const j=M.j,{T,live,mv,wk,rn,sit,str,eat,W,tilt,dead}=K,wv=(o,k)=>sin(T*1.6-o)*k*live,lift=(1-sit)*(.12*(1-mv)+wk*.85+rn*.12+str*.75)-eat*.1,L=[j.tail,j.tail2,j.tail3,j.tip];L.forEach((q,i)=>{const s=sit*[-.75,-.95,-.95,-.8][i];q.rotation.set(0,(i?0:-tilt*(1-dead)*(sit>.01?1:.8))+(i?lift*.12-wk*(i===3?-.5:0):lift)+wv(i,.05)*(1-sit)+(i===3?wv(i*.8,.2)*(1-sit*.6):0),(wv(i*.8+1,[.12,.16,.22,.34][i])+rn*sin(W-i*.7)*.12)*(1-sit)+s+sit*(i===3?wv(2,.22):0))})},
  // a slow swish, a flick at a fly now and then, held out behind in a run
  cow(M,K){const j=M.j,{T,live,wk,rn,W,tilt,id}=K,sw=(sin(T*1.5)*.16+Math.pow(Math.max(0,sin(T*.62+id)),6)*sin(T*5.2)*.75)*live,L=[j.tail,j.tail2,j.tail3,j.tip];L.forEach((q,i)=>q.rotation.set(sw*[.5,.7,.8,.9][i]*Math.cos(i*.5)+wk*.05*sin(W-i*.6),(i?rn*.16:rn*.75-tilt)+wk*.03*sin(2*W-i),0))},
  // it wags: a little always, and hard now and then; low and still in a run
  dog(M,K){const j=M.j,{T,live,wk,rn,sit,str,eat,W,tilt,id,dead}=K,hard=Math.pow(Math.max(0,sin(T*.55+id*1.3)),2),k=(.14+.5*Math.max(hard,str,eat*.7))*(1-rn*.8)*live,a=T*(9+3*str),curl=M.rig.curl,L=[j.tail,j.tail2,j.tail3,j.tip];
    L.forEach((q,i)=>q.rotation.set(0,(i?0:-tilt*(1-dead)*.85+(curl?0:.25*(1-rn)+str*.5-sit*.35-eat*.1)-dead*.5)+(curl?rn*(i?.1:-.35):wk*.04*sin(2*W-i)+rn*(i?.02:-.1)),k*sin(a-i*.6)*(curl?[.5,.12,.08,.05]:[.55,.3,.3,.3])[i]+rn*sin(W-i*.7)*.07))},
  // the brush hangs when it stands, floats when it trots, streams in a run, and lies round its feet when it sits
  fox(M,K){const j=M.j,{T,live,mv,wk,rn,sit,eat,W,tilt,dead}=K,wv=(o,k)=>sin(T*1.25-o)*k*live,L=[j.tail,j.tail2,j.tail3,j.tip];L.forEach((q,i)=>q.rotation.set(0,(i?0:-tilt*(1-dead)*(sit>.01?1:.85))+(1-sit)*((i?-.05:-.34)*(1-mv)+wk*[-.1,.05,.08,.1][i]+rn*[.12,.03,.03,.03][i])+eat*(i?0:.2)+wk*.05*sin(2*W-i*.8)+rn*.07*sin(W-i*.8),(wv(i*.7,[.1,.1,.12,.16][i])+wk*sin(W-i*.6)*.08+rn*sin(W-i*.7)*.08)*(1-sit)+sit*([-.7,-.75,-.8,-.7][i]+(i===3?wv(1,.14):0))))},
  // short and up; it shakes it now and then
  goat(M,K){const j=M.j,{T,live,rn,W,tilt,id}=K,f=Math.pow(Math.max(0,sin(T*.8+id)),5)*live;j.tail.rotation.set(0,-tilt*.5+.1*sin(T*1.7)*live+f*.35+rn*.3,f*sin(T*24)*.5+rn*sin(W)*.1);j.tip.rotation.set(0,f*.2,f*sin(T*24-.8)*.4)},
  rabbit(M,K){const {T,live,id}=K,f=Math.pow(Math.max(0,sin(T*1.1+id)),12)*live;M.j.tail.rotation.set(0,f*.5*sin(T*20),0)}};
/* ... and with its ears. fl(speed, offset): a quick flick now and then */
const EARS={
  cat(j,K,fl){const back=K.rn*.5+K.str*.35;j.el.rotation.set(-fl(1.7,0)*.35,-back,fl(1.7,0)*.5);j.er.rotation.set(fl(1.3,2)*.35,-back,-fl(1.3,2)*.5)},
  cow(j,K,fl){const back=K.rn*.45;j.el.rotation.set(-.08-fl(2.3,0)*.5+K.br*.02,0,back+fl(1.1,1)*.35);j.er.rotation.set(.08+fl(1.9,1)*.5-K.br*.02,0,-back-fl(1.4,3)*.35)},
  // hanging ears swing with the stride and fly in a run; pointed ones turn and lie back
  dog(j,K,fl,R){if(R.flop){const s=K.wk*.12*sin(2*K.W)+K.rn*(.35+.3*sin(2*K.W-.6)),t=K.look;j.el.rotation.set(s+t*.1,-K.rn*.5,0);j.er.rotation.set(-s+t*.1,-K.rn*.5,0)}else{const back=K.rn*.4+K.str*.3;j.el.rotation.set(-fl(1.5,0)*.3,-back,fl(1.5,0)*.5);j.er.rotation.set(fl(1.2,2)*.3,-back,-fl(1.2,2)*.5)}},
  rabbit(j,K,fl,R){if(R.flop){const s=K.hopping*.22+K.rn*.25*sin(K.W);j.el.rotation.set(s-fl(1.1,0)*.25,-K.rn*.35,0);j.er.rotation.set(-s+fl(.9,2)*.25,-K.rn*.35,0)}else{const back=K.rn*.95+K.wk*.28+K.eat*.3-K.up*.12;j.el.rotation.set(-fl(1.3,0)*.3,-back-K.hopping*.12,fl(1.3,0)*.7);j.er.rotation.set(fl(1,2)*.3,-back-K.hopping*.12,-fl(1,2)*.7)}}};
EARS.fox=EARS.cat;EARS.goat=EARS.cow;
/* One frame of a four-legged animal. E: {st, T: its own clock, dt, ea: ease a number to where it should be, v: speed in its own lengths, turn: how fast
   it turns, dead 0..1, id, wet, still, do: 'sit', 'stretch' or 'up' asked for (the editor)} */
export function poseQuad(M,E){const R=M.rig,g=GAIT[R.kind],j=M.j,{T,dt,ea,st,dead,id}=E,go=st===2||st===3,mv=ea('mv',go?1:0,7),run=ea('run',st===3?1:0,5),eat=ea('eat',st===1?1:0,3.2),live=1-dead;
  // what has stood for a moment sits down, stretches or looks out from its hind legs: only here, the rules say it stands
  const calm=st===0&&!E.still&&!E.wet;M.calm=calm?(M.calm||0)+dt:0;const pick=g.calm?E.do||g.calm((id*7+Math.floor(T/9))%5,M.calm):'',sit=ea('sit',pick==='sit'?1:0,pick==='sit'?4.2:7),str=ea('str',pick==='stretch'?1:0,3.4),tall=ea('up',pick==='up'?1:0,pick==='up'?5:8);
  const v=Math.max(go?g.w*.35:0,E.v),k=cl(lp(v/g.w,v/g.r,run),.2,1.35),S=lp(g.S[0],g.S[1],run)*(.5+.5*k)*R.hip/g.hip,D=lp(g.D[0],g.D[1],run);if(mv>.01)M.ph=fr(M.ph+dt*v*D/S);const p=M.ph,wk=mv*(1-run),rn=mv*run,W=TAU*p;
  const br=sin(T*g.br),turn=cl(E.turn*.12,-1,1),bend=ea('bend',turn,6);
  // the body: how high, how far forward, and how it is pitched. A running cat gathers itself and stretches out; a cow rocks; a rabbit flies in every step
  let z=br*.07*(1-mv)-wk*(g.leap?0:.35-.22*cos(2*W+.6))+rn*g.hop*(g.twice?.55-.45*cos(2*W-.5):.5-.5*cos(W-2.2)),x=0,a=wk*(g.leap?0:.012*sin(2*W))+rn*g.rock*sin(W+.4),ah=rn*g.flex*cos(W+.5),ac=-rn*g.flex*.8*cos(W+.5),roll=wk*(g.leap?0:.035)*sin(W+.5),hopping=0;
  if(g.leap){const u=TAU*(p-.57);hopping=mv*(.5+.5*cos(u));z+=mv*lp(g.leap[0][0],g.leap[1][0],run)*(.5+.5*cos(u))*R.hip/g.hip;a+=mv*lp(g.leap[0][1],g.leap[1][1],run)*sin(u);ah+=wk*.16*cos(W+.5);ac-=wk*.1*cos(W+.5)}
  z-=eat*g.low[0]*R.dips*.5;a+=eat*g.low[1]*R.dips;
  if(sit>.001){const q=g.sit;a=lp(a,R.sits[0],sit);z=lp(z,R.sits[1]-R.t0[1],sit)+sin(PI*sit)*.2;x=lp(x,q[1],sit);ah=lp(ah,q[2],sit);ac=lp(ac,q[3],sit)}
  const sl=cl(R.hip/g.hip/.9);/* short legs stretch less far */if(str>.001){const q=g.bow;a+=q[0]*str*(.4+.6*sl);z-=q[1]*str*sl;x-=q[2]*str;ac+=.12*str;ah-=.1*str}
  if(tall>.001){a=lp(a,-.92,tall);z+=R.tall[0]*tall;x+=R.tall[1]*tall;ah=lp(ah,.12,tall);ac=lp(ac,-.12,tall)}
  j.trunk.position.set(R.t0[0]+x,0,R.t0[1]+z);j.trunk.rotation.set(roll,a,0);j.hips.rotation.set(-roll*.8,ah,-bend*.16+wk*.05*sin(W));j.chest.rotation.set(-roll*.4,ac,bend*.16-wk*.04*sin(W));const br2=1+br*.012*(1-rn);j.trunk.scale.set(1,br2,br2);for(const b of [j.hips,j.chest])b.scale.set(1,1/br2,1/br2);
  // the legs reach for where each foot goes
  const ca=cos(a),sa=sin(a),tx=R.t0[0]+x,tz=R.t0[1]+z;R.legs.forEach((G,i)=>{const o=G.front?R.c0:R.h0,ap=a+(G.front?ac:ah),cx=tx+o[0]*ca+o[1]*sa,cz=tz-o[0]*sa+o[1]*ca,px=cx+G.hip[0]*cos(ap)+G.hip[1]*sin(ap),pz=cz-G.hip[0]*sin(ap)+G.hip[1]*cos(ap),fk=G.front&&g.fore||1,Dl=D*fk,Sl=S*fk;
    const u=fr(p+lp(g.off[0][i],g.off[1][i],run)),up=lp(g.up[0],g.up[1],run)*(G.front?1:.85);let fx,fz=0,f=0;
    if(u<Dl){const q=u/Dl;fx=Sl*(.5-q);const e=soft((q-.72)/.28);f=e*.5;fz=e*R.foot*.42}else{const q=(u-Dl)/(1-Dl),w=q-sin(TAU*q)/TAU;fx=Sl*(-.5+w);fz=sin(PI*Math.pow(q,.85))*up+(1-soft(q/.4))*R.foot*.42;f=q<.35?lp(.5,.95,q/.35):lp(.95,-.12,soft((q-.35)/.5));if(q>.85)f*=1-(q-.85)/.15}
    // at rest the weight is on three legs, and one hind foot is eased now and then
    let X=G.rest[0]+fx*mv,Z=G.rest[1]+fz*mv,F=f*mv;const y=G.y>0?1:-1;
    if(eat>.001&&G.front)X+=eat*(y>0?2:-.6)*g.low[2];
    if(sit>.001){if(G.front)X=lp(X,G.rest[0]+R.sits[2],sit);else{X=lp(X,G.rest[0]+R.sits[3],sit);Z+=sin(PI*sit)*.9;F=lp(F,0,sit)}}
    if(str>.001&&G.front)X+=g.bow[3]*str*sl;
    if(tall>.001&&G.front){X=lp(X,px+R.tall[2],tall);Z=lp(Z,pz-R.tall[3],tall);F=lp(F,1.1,tall)}
    if(dead>.001){X=lp(X,G.rest[0]+(G.front?1.8:-1.6)+(y>0?.8:-.5),dead);Z=lp(Z,G.rest[1]+.5,dead);F=lp(F,.5,dead)}
    reach(G,px,pz,ap,X,Z,F)});
  // the head: level whatever the back does, looking about, nodding with the steps, or down at the food
  const look=(1-eat)*(1-mv)*live,tn=(sin(T*.45)*.5+sin(T*.17+2)*.42)*look,chew=st===1||g.cud&&!go?live:0,ch=ea('chew',chew,4)*(.5+.5*sin(T*g.bite)),nod=wk*g.nod*sin(2*W+.9),base=-(a+ac)*(1-eat);
  j.neck.rotation.y=base*.5+eat*g.graze[0]*R.eats+nod+rn*g.long[0]+sit*-.12+str*-.3+look*sin(T*.7)*.05;j.neck.rotation.z=bend*.3+tn*.45;
  j.head.rotation.y=base*.5+eat*g.graze[1]*R.eats-nod*.6-rn*g.long[1]+look*sin(T*.53+1)*.07+dead*.2;j.head.rotation.z=bend*.35+tn*.6+eat*sin(T*.5)*.1;j.head.rotation.x=look*sin(T*.31+id)*.12;
  // panting: after a run, and now and then where it stands
  const pant=R.tongue?ea('pant',(st===3||st===0&&!E.still&&sin(T*.37+id)>-.1)?live:0,3):0;if(R.tongue){const q=.3+.7*pant;j.tongue.scale.set(q,lp(.6,1,pant),lp(.25,1,pant));j.tongue.rotation.y=pant*(.08+.05*sin(T*17))}
  j.jaw.rotation.y=ch*g.jaw+pant*(.3+.05*sin(T*17));j.jaw.rotation.z=g.cud?sin(T*g.bite+1)*.12*(M.u.chew||0):0;if(j.nose)j.nose.rotation.y=Math.pow(Math.max(0,sin(T*2.1)),2)*sin(T*31)*.1*live;
  const fl=(w,o)=>Math.pow(Math.max(0,sin(T*w+o)),14)*live,K={T,live,mv,wk,rn,run,sit,str,eat,up:tall,W,tilt:a+ah,id,dead,br,look:tn,hopping};EARS[R.kind](j,K,fl,R);TAILS[R.kind](M,K);if(R.tail&&sit>.01)lay(R.tail,j)}
