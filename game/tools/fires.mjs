#!/usr/bin/env node
/* Packs the owner's flames and lamp posts (2026-12-22) for the game. Nothing in the two folders is changed.

     node game/tools/fires.mjs <flames folder> <dayrim-lamp-posts folder>

   Writes
     game/sprites/fires/flames.png   8 flames down (FLAMES), 60 frames across (MOVES, one after the other), 64 x 80 each, base at row 76
     game/sprites/fires/lamps.png    10 lamp posts across (LAMPS); down: behind the flame, where a flame may show, in front of it; 160 x 300 each
     game/models/lamps/<id>.glb      the posts in 3D, as they came
   The order of the flames, moves and lamps is used by game/three/fires.js, game/src/game.js and game/src/render.js. */
import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';
import {fileURLToPath} from 'node:url';

export const FLAMES=['inferno','frost','venom','arcane','blossom','spirit','shadow','tide'];
export const MOVES=[['idle',8],['sway',12],['flare',12],['dance',10],['relight',18]];
export const LAMPS=['ShepherdsCrook','TwistedVine','SwanNeck','OldTown','Tulip','AncientBrazier','Bamboo','GnarledStaff','BentKnee','GrandBoulevard'];
const game=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');

export function readPng(f){
  const b=fs.readFileSync(f),d=[];let i=8,w=0,h=0;
  while(i<b.length){const n=b.readUInt32BE(i),t=b.toString('latin1',i+4,i+8),c=b.subarray(i+8,i+8+n);i+=12+n;
    if(t==='IHDR'){w=c.readUInt32BE(0);h=c.readUInt32BE(4);if(c[8]!==8||c[9]!==6||c[12])throw new Error(f+': only plain 8-bit RGBA is read here')}
    if(t==='IDAT')d.push(c)}
  const r=zlib.inflateSync(Buffer.concat(d)),p=Buffer.alloc(w*h*4),S=w*4;
  for(let y=0;y<h;y++){const ft=r[y*(S+1)];
    for(let x=0;x<S;x++){const v=r[y*(S+1)+1+x],a=x>3?p[y*S+x-4]:0,u=y?p[(y-1)*S+x]:0,c=x>3&&y?p[(y-1)*S+x-4]:0;let q=0;
      if(ft===1)q=a;else if(ft===2)q=u;else if(ft===3)q=(a+u)>>1;
      else if(ft===4){const e=a+u-c,A=Math.abs(e-a),B=Math.abs(e-u),C=Math.abs(e-c);q=A<=B&&A<=C?a:B<=C?u:c}
      p[y*S+x]=(v+q)&255}}
  return{w,h,p};
}
const CRC=[];for(let n=0;n<256;n++){let c=n;for(let k=0;k<8;k++)c=c&1?0xedb88320^(c>>>1):c>>>1;CRC[n]=c>>>0}
const chunk=(t,d)=>{const b=Buffer.alloc(12+d.length);b.writeUInt32BE(d.length,0);b.write(t,4,'latin1');d.copy(b,8);let c=0xffffffff;for(let i=4;i<8+d.length;i++)c=CRC[(c^b[i])&255]^(c>>>8);b.writeUInt32BE((c^0xffffffff)>>>0,8+d.length);return b};
/* a palette picture when it has at most 256 colours, else full colour */
export function writePng(f,{w,h,p}){
  const pal=new Map(),ix=Buffer.alloc(w*h);
  for(let i=0;i<w*h&&pal.size<=256;i++){const k=p[i*4+3]?p.readUInt32BE(i*4):0;if(!pal.has(k))pal.set(k,pal.size);ix[i]=pal.get(k)&255}
  const few=pal.size<=256,n=few?1:4,src=few?ix:p,H=Buffer.alloc(13),raw=Buffer.alloc((w*n+1)*h);
  H.writeUInt32BE(w,0);H.writeUInt32BE(h,4);H[8]=8;H[9]=few?3:6;
  for(let y=0;y<h;y++)src.copy(raw,y*(w*n+1)+1,y*w*n,(y+1)*w*n);
  const out=[Buffer.from([137,80,78,71,13,10,26,10]),chunk('IHDR',H)];
  if(few){const P=Buffer.alloc(pal.size*3),A=Buffer.alloc(pal.size);for(const [k,i] of pal){P[i*3]=k>>>24;P[i*3+1]=k>>>16&255;P[i*3+2]=k>>>8&255;A[i]=k&255}out.push(chunk('PLTE',P),chunk('tRNS',A))}
  out.push(chunk('IDAT',zlib.deflateSync(raw,{level:9})),chunk('IEND',Buffer.alloc(0)));fs.writeFileSync(f,Buffer.concat(out));return pal.size;
}
const blank=(w,h)=>({w,h,p:Buffer.alloc(w*h*4)});
const paste=(o,i,x,y)=>{for(let r=0;r<i.h;r++)i.p.copy(o.p,((y+r)*o.w+x)*4,r*i.w*4,(r+1)*i.w*4)};

if(process.argv[1]&&path.resolve(process.argv[1])===fileURLToPath(import.meta.url)){
  const [fl,la]=process.argv.slice(2);
  if(!fl||!la){console.error('node game/tools/fires.mjs <flames folder> <lamp posts folder>');process.exit(1)}
  fs.mkdirSync(game+'/sprites/fires',{recursive:true});fs.mkdirSync(game+'/models/lamps',{recursive:true});
  const A=blank(64*60,80*8),B=blank(1600,900);
  FLAMES.forEach((k,j)=>{let x=0;for(const [m,n] of MOVES){const i=readPng(`${fl}/${k}/${k}_${m}.png`);if(i.w!==64*n||i.h!==80)throw new Error(k+' '+m+' has another size');paste(A,i,x*64,j*80);x+=n}});
  LAMPS.forEach((k,j)=>['back','mask','front'].forEach((q,r)=>paste(B,readPng(`${la}/sprites/${k}_${q}.png`),j*160,r*300)));
  for(const [f,i] of [['flames',A],['lamps',B]]){const o=`${game}/sprites/fires/${f}.png`,c=writePng(o,i);console.log(f,i.w+'x'+i.h,c>256?'full colour':c+' colours',fs.statSync(o).size,'bytes')}
  for(const k of LAMPS)fs.copyFileSync(`${la}/3d/${k}.glb`,`${game}/models/lamps/${k}.glb`);
}
