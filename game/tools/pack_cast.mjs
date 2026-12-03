#!/usr/bin/env node
/* Puts the repaired boss pictures into the game and repacks the sprite sheet. No packages needed: the WebP is made by an
   installed Chrome (or Brave, Edge, Chromium) running hidden with its own empty profile. Set CHROME=/path to choose one.

     node game/tools/pack_cast.mjs            repack the sheet from sprites/ (cards, bosses, minions)
     node game/tools/pack_cast.mjs --bosses   first scale docs/boss-pictures-repaired/*.png to 260 high into sprites/monster/

   Writes sprites/dayrim-cast.webp, dayrim-cast.png (the fallback copy) and cast.json. Then run python3 game/tools/build.py. */
import fs from 'node:fs';import os from 'node:os';import path from 'node:path';import http from 'node:http';import zlib from 'node:zlib';import {spawn} from 'node:child_process';import {fileURLToPath} from 'node:url';
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..'),S=path.join(root,'sprites'),W=2000,BOSS_H=260,QUALITY=.86;
const file=n=>n.toLowerCase().replace(/ /g,'-')+'.png';

/* ---- PNG in and out (8-bit, not interlaced), always as RGBA ---- */
export function readPng(f){const b=fs.readFileSync(f),idat=[];let i=8,w,h,ct,bd,il,pl,tr;
  while(i<b.length){const n=b.readUInt32BE(i),t=b.toString('latin1',i+4,i+8),d=b.subarray(i+8,i+8+n);if(t==='IHDR'){w=d.readUInt32BE(0);h=d.readUInt32BE(4);bd=d[8];ct=d[9];il=d[12]}else if(t==='PLTE')pl=d;else if(t==='tRNS')tr=d;else if(t==='IDAT')idat.push(d);i+=12+n}
  if(bd!==8||il)throw new Error(f+': only 8-bit PNG files that are not interlaced');
  const c={0:1,2:3,3:1,4:2,6:4}[ct],r=zlib.inflateSync(Buffer.concat(idat)),s=w*c,o=Buffer.alloc(h*s),out=new Uint8Array(w*h*4);
  for(let y=0;y<h;y++){const ft=r[y*(s+1)];for(let x=0;x<s;x++){const a=x>=c?o[y*s+x-c]:0,u=y?o[(y-1)*s+x]:0,q=x>=c&&y?o[(y-1)*s+x-c]:0;o[y*s+x]=r[y*(s+1)+1+x]+(ft===1?a:ft===2?u:ft===3?(a+u)>>1:ft===4?paeth(a,u,q):0)}}
  for(let k=0;k<w*h;k++){const j=k*c;if(ct===6)out.set(o.subarray(j,j+4),k*4);else if(ct===2){out.set(o.subarray(j,j+3),k*4);out[k*4+3]=255}else if(ct===3){const p=o[j];out.set(pl.subarray(p*3,p*3+3),k*4);out[k*4+3]=tr&&p<tr.length?tr[p]:255}else{out.fill(o[j],k*4,k*4+3);out[k*4+3]=ct===4?o[j+1]:255}}
  return{w,h,d:out}}
function paeth(a,u,q){const k=a+u-q,A=Math.abs(k-a),B=Math.abs(k-u),C=Math.abs(k-q);return A<=B&&A<=C?a:B<=C?u:q}
const CRC=[...Array(256)].map((_,n)=>{let c=n;for(let k=0;k<8;k++)c=c&1?0xedb88320^(c>>>1):c>>>1;return c>>>0});
export function writePng(f,{w,h,d}){const s=w*4,raw=Buffer.alloc(h*(s+1)),src=Buffer.from(d.buffer,d.byteOffset,d.length);
  // each row takes the filter with the smallest sum, the usual rule for pictures
  const row=[0,1,2,3,4].map(()=>Buffer.alloc(s));
  for(let y=0;y<h;y++){let best=0,bs=Infinity;for(let t=0;t<5;t++){let sum=0;for(let x=0;x<s;x++){const a=x>=4?src[y*s+x-4]:0,u=y?src[(y-1)*s+x]:0,q=x>=4&&y?src[(y-1)*s+x-4]:0,v=(src[y*s+x]-(t===1?a:t===2?u:t===3?(a+u)>>1:t===4?paeth(a,u,q):0))&255;row[t][x]=v;sum+=v<128?v:256-v}if(sum<bs){bs=sum;best=t}}raw[y*(s+1)]=best;row[best].copy(raw,y*(s+1)+1)}
  const crc=b=>{let c=~0>>>0;for(const x of b)c=CRC[(c^x)&255]^(c>>>8);return(~c)>>>0},ch=(t,b)=>{const o=Buffer.alloc(12+b.length);o.writeUInt32BE(b.length,0);o.write(t,4,'latin1');b.copy(o,8);o.writeUInt32BE(crc(o.subarray(4,8+b.length)),8+b.length);return o},H=Buffer.alloc(13);
  H.writeUInt32BE(w,0);H.writeUInt32BE(h,4);H[8]=8;H[9]=6;fs.writeFileSync(f,Buffer.concat([Buffer.from([137,80,78,71,13,10,26,10]),ch('IHDR',H),ch('IDAT',zlib.deflateSync(raw,{level:9})),ch('IEND',Buffer.alloc(0))]))}
/* Smaller copy: every new pixel is the average of the area it covers, with see-through pixels weighing nothing */
export function shrink(I,h){const k=I.h/h,w=Math.round(I.w/k),kx=I.w/w,d=new Uint8Array(w*h*4);
  for(let y=0;y<h;y++)for(let x=0;x<w;x++){let r=0,g=0,b=0,a=0,n=0;const y0=y*k,y1=y0+k,x0=x*kx,x1=x0+kx;
    for(let j=Math.floor(y0);j<Math.min(I.h,Math.ceil(y1));j++)for(let i=Math.floor(x0);i<Math.min(I.w,Math.ceil(x1));i++){const c=(Math.min(y1,j+1)-Math.max(y0,j))*(Math.min(x1,i+1)-Math.max(x0,i)),q=(j*I.w+i)*4,A=I.d[q+3]*c;r+=I.d[q]*A;g+=I.d[q+1]*A;b+=I.d[q+2]*A;a+=A;n+=c}
    if(a>0)d.set([Math.round(r/a),Math.round(g/a),Math.round(b/a),Math.round(a/n)],(y*w+x)*4)}
  return{w,h,d}}

/* ---- WebP through a hidden browser: the page fetches the pixels, encodes them and posts the file back ---- */
const BROWSERS=[process.env.CHROME,'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome','/Applications/Brave Browser.app/Contents/MacOS/Brave Browser','/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge','/Applications/Chromium.app/Contents/MacOS/Chromium','/usr/bin/google-chrome','/usr/bin/chromium','/usr/bin/chromium-browser'].filter(Boolean);
function webp(I,q){const exe=BROWSERS.find(p=>fs.existsSync(p));if(!exe)throw new Error('No Chrome, Brave, Edge or Chromium found. Set CHROME=/path/to/it.');
  return new Promise((done,fail)=>{const prof=fs.mkdtempSync(path.join(os.tmpdir(),'dayrim-pack-'));let child;
    const page=`<!doctype html><script>(async()=>{const d=new Uint8ClampedArray(await(await fetch('/px')).arrayBuffer()),c=document.createElement('canvas');c.width=${I.w};c.height=${I.h};c.getContext('2d').putImageData(new ImageData(d,${I.w},${I.h}),0,0);c.toBlob(b=>fetch('/out',{method:'POST',body:b}),'image/webp',${q})})()</script>`;
    const srv=http.createServer((r,s)=>{if(r.url==='/px'){s.writeHead(200);s.end(Buffer.from(I.d.buffer,I.d.byteOffset,I.d.length))}else if(r.url==='/out'){const b=[];r.on('data',x=>b.push(x));r.on('end',()=>{s.end();stop();const o=Buffer.concat(b);o.toString('latin1',8,12)==='WEBP'?done(o):fail(new Error('the browser did not return a WebP'))})}else{s.writeHead(200,{'content-type':'text/html'});s.end(page)}});
    const tm=setTimeout(()=>{stop();fail(new Error('the browser took too long'))},60000);
    function stop(){clearTimeout(tm);srv.close();srv.closeAllConnections&&srv.closeAllConnections();if(child){child.once('exit',()=>fs.rmSync(prof,{recursive:true,force:true,maxRetries:5}));child.kill()}}
    srv.listen(0,'127.0.0.1',()=>{child=spawn(exe,['--headless=new','--disable-gpu','--no-first-run','--no-default-browser-check','--user-data-dir='+prof,'http://127.0.0.1:'+srv.address().port+'/'],{stdio:'ignore'});child.on('error',e=>{stop();fail(e)})})})}

if(process.argv[1]&&fs.realpathSync(process.argv[1])===fs.realpathSync(fileURLToPath(import.meta.url))){
  const old=JSON.parse(fs.readFileSync(path.join(S,'cast.json'),'utf8'));
  if(process.argv.includes('--bosses'))for(const [n,v] of Object.entries(old))if(v.c==='monster'){const from=path.join(root,'..','docs','boss-pictures-repaired',file(n)),I=shrink(readPng(from),BOSS_H);writePng(path.join(S,'monster',file(n)),I);console.log(n.padEnd(18),v.w+' -> '+I.w+' wide')}
  const cast={},ims=[];let x=0,y=0,row=0;
  for(const [n,v] of Object.entries(old)){const I=readPng(path.join(S,v.c,file(n)));if(x+I.w>W){x=0;y+=row+2;row=0}cast[n]={c:v.c,x,y,w:I.w,h:I.h};ims.push([cast[n],I]);x+=I.w+2;row=Math.max(row,I.h)}
  const A={w:W,h:y+row,d:new Uint8Array(W*(y+row)*4)};
  for(const [p,I] of ims)for(let j=0;j<I.h;j++)A.d.set(I.d.subarray(j*I.w*4,(j+1)*I.w*4),((p.y+j)*W+p.x)*4);
  const out=await webp(A,QUALITY);if(out.toString('latin1',12,16)!=='VP8X')throw new Error('expected a WebP with transparency');
  fs.writeFileSync(path.join(S,'dayrim-cast.webp'),out);writePng(path.join(S,'dayrim-cast.png'),A);fs.writeFileSync(path.join(S,'cast.json'),JSON.stringify(cast,null,1));
  const moved=Object.keys(old).filter(n=>['x','y','w','h'].some(k=>old[n][k]!==cast[n][k]));
  console.log('ok',ims.length,'pictures,',A.w+'×'+A.h+',',Math.round(out.length/1024),'KB WebP; moved or resized:',moved.join(', ')||'none');
}
