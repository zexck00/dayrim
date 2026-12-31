/* Clay is filmed in pictures, 12 or 24 a second, each held until the next. The owner wants it to flow (2027-01-01: "blends it smoothly so it does not appear choppy"), without a change
   in his scripts. So this stands round their update(): before it, every joint gets its true place back; after it, a new picture is noticed, and what is shown glides there from where
   it was, in the time one picture takes. Something that was as good as gone (a puff of clay, a door that pops up, Pixie in the mirror) doesn't travel: it appears where it belongs. */
const TINY=.035,LONG=.105,SHORT=1/32;
export class ClaySmooth{
  constructor(T){this.T=T;this.on=true;this.list=[];this.key='';this.gap=1/12;this.since=0;this.k=1;this.q=new T.Quaternion();this.q2=new T.Quaternion();this.far=3}
  /* the things that move: everything under these. Called each frame, it looks again only when something came or went */
  watch(roots,deep=true){const key=roots.map(r=>r.uuid+r.children.length).join();if(key===this.key)return;this.key=key;const had=new Map(this.list.map(n=>[n.o,n]));this.list=[];for(const r of roots)(deep?r.traverse.bind(r):f=>f(r))(o=>{if(had.has(o)){this.list.push(had.get(o));return}const n={o,a:new Float32Array(10),b:new Float32Array(10),va:o.visible,vb:o.visible,root:roots.includes(o)};this.#read(n,n.b);n.a.set(n.b);this.list.push(n)})}
  #read(n,v){const o=n.o,p=o.position,q=o.quaternion,s=o.scale;v[0]=p.x;v[1]=p.y;v[2]=p.z;v[3]=q.x;v[4]=q.y;v[5]=q.z;v[6]=q.w;v[7]=s.x;v[8]=s.y;v[9]=s.z}
  #put(n,v){const o=n.o;o.position.set(v[0],v[1],v[2]);o.quaternion.set(v[3],v[4],v[5],v[6]);o.scale.set(v[7],v[8],v[9])}
  /* before the script moves them */
  before(){if(this.on)for(const n of this.list)this.#put(n,n.b)}
  /* after it. true: a new picture has come */
  after(dt){if(!this.on){return false}this.since+=dt;let news=false;const v=this.v||=new Float32Array(10);
    for(const n of this.list){this.#read(n,v);let d=false;for(let i=0;i<10;i++)if(Math.abs(v[i]-n.b[i])>1e-6){d=true;break}n.d=d;if(d||n.o.visible!==n.vb){news=true;if(d){n.c||=new Float32Array(10);n.c.set(v)}}}
    if(news){const k=this.k;this.gap=Math.min(LONG,Math.max(SHORT,this.since));this.since=0;this.k=0;
      let gone=false;for(const n of this.list){/* from what is on show now */if(k<1)this.#mix(n,k,n.a);else n.a.set(n.b);if(n.d)n.b.set(n.c);const vis=n.o.visible,sa=Math.min(n.a[7],n.a[8],n.a[9]),sb=Math.min(n.b[7],n.b[8],n.b[9]);n.cut=vis!==n.vb||sa<TINY||sb<TINY;n.vb=vis;
        if(Math.hypot(n.a[0]-n.b[0],n.a[1]-n.b[1],n.a[2]-n.b[2])>(n.root?this.far:1.6)&&sa>TINY&&sb>TINY)gone=true;
        if(n.cut){const from=sb<TINY?n.a:n.b;for(let i=0;i<7;i++){n.a[i]=from[i]}}}
      if(gone)for(const n of this.list)n.a.set(n.b)}
    this.k=Math.min(1,this.k+dt/this.gap);for(const n of this.list){this.#mix(n,this.k,v);this.#put(n,v)}return news}
  #mix(n,k,out){const a=n.a,b=n.b,A=this.q,B=this.q2;if(k>=1){if(out!==b)out.set(b);return}const gone=Math.min(b[7],b[8],b[9])<TINY;/* it shrinks away where it is */for(let i=0;i<3;i++)out[i]=gone?a[i]:a[i]+(b[i]-a[i])*k;A.set(a[3],a[4],a[5],a[6]);if(!gone)A.slerp(B.set(b[3],b[4],b[5],b[6]),k);out[3]=A.x;out[4]=A.y;out[5]=A.z;out[6]=A.w;for(let i=7;i<10;i++)out[i]=a[i]+(b[i]-a[i])*k}
  /* everybody at once where they belong */
  cut(){for(const n of this.list){this.#read(n,n.b);n.a.set(n.b)}this.k=1}
}
/* one of them for each figure, because each has pictures at its own pace */
export class ClaySmoothAll{
  constructor(T){this.T=T;this.on=true;this.by=new Map()}
  before(){if(this.on)for(const s of this.by.values())s.before()}
  after(roots,dt){if(!this.on)return;for(const r of this.by.keys())if(!roots.includes(r))this.by.delete(r);for(const r of roots){let s=this.by.get(r);if(!s){s=new ClaySmooth(this.T);s.watch([r]);this.by.set(r,s)}else s.watch([r]);s.after(dt)}}
  set(on){if(on===this.on)return;if(!on){this.before();this.by.clear()}this.on=on}
}
