/* How high the walking surface of one of the owner's hills is, as a grid of numbers for HILL_TOPS in src/pieces.js.
   Run from the repository root after a hill's .glb has changed:
     node game/tools/hill-heights.mjs game/models/nature/hills/3d/MeadowKnoll.glb [units between two points, 20]
   It looks straight down on the hill's own ground (the meshes called ..._body_..., without its plants) and prints {w, h, n, m, z}: half its width and
   depth in units, points across and down, and the heights row by row, 0 where there is no hill. It also prints how far the grid is off at worst. */
import fs from 'node:fs';
import {ColorManagement,Raycaster,Vector3} from '../vendor/three.module.js';
import {GLTFLoader} from '../vendor/GLTFLoader.js';
const M=36,[file,step='20']=process.argv.slice(2),b=fs.readFileSync(file);ColorManagement.enabled=false;
const g=await new Promise((ok,no)=>new GLTFLoader().parse(b.buffer.slice(b.byteOffset,b.byteOffset+b.length),'',ok,no)),land=[];
g.scene.updateMatrixWorld(true);g.scene.traverse(o=>{if(o.isMesh&&/_body_/.test(o.name)){o.material.side=2;land.push(o)}});
const R=new Raycaster(),down=new Vector3(0,-1,0),at=(x,y)=>{R.set(new Vector3(x/M,100,y/M),down);const h=R.intersectObjects(land,false)[0];return h?Math.max(0,h.point.y*M):0};
let w=0,h=0;for(const o of land){const p=o.geometry.attributes.position;for(let i=0;i<p.count;i++)if(p.getY(i)>-.05){w=Math.max(w,Math.abs(p.getX(i))*M);h=Math.max(h,Math.abs(p.getZ(i))*M)}}
const s=+step;w=Math.ceil(w/s)*s;h=Math.ceil(h/s)*s;const n=w*2/s+1,m=h*2/s+1,z=[];for(let j=0;j<m;j++)for(let i=0;i<n;i++)z.push(Math.round(at(i*s-w,j*s-h)));
const read=(x,y)=>{const u=(x+w)/s,v=(y+h)/s,i=Math.min(n-2,Math.floor(u)),j=Math.min(m-2,Math.floor(v)),a=u-i,c=v-j,k=j*n+i;return(z[k]*(1-a)+z[k+1]*a)*(1-c)+(z[k+n]*(1-a)+z[k+n+1]*a)*c};
let worst=0,sum=0,c=0;for(let i=0;i<4000;i++){const x=(Math.sin(i*12.9898)*43758.5453%1)*w,y=(Math.sin(i*78.233)*24634.6345%1)*h,t=at(x,y);if(t<=0)continue;const e=Math.abs(read(x,y)-t);worst=Math.max(worst,e);sum+=e;c++}
console.log(JSON.stringify({w,h,n,m,z}));console.error(`${n} x ${m} points, highest ${Math.max(...z)}; off by ${(sum/c).toFixed(2)} units on average, ${worst.toFixed(1)} at worst (${c} places)`);
