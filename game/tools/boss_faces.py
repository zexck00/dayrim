#!/usr/bin/env python3
"""Boss faces for the voxel bodies (VOXEL_VILLAINS_PLAN Phase 7): each face is cut from the boss's own repaired picture
(game/sprites/monster/*.png), turned into blocks (the most common colour of every cell of STEP pixels), cut down to a
small palette and written to three/boss-faces.js. bosses.js wraps them round the front of each head, so they are shaped
into it instead of stuck on. The pictures are only read.

    python3 tools/boss_faces.py          writes three/boss-faces.js

Needs nothing outside Python. The Crystal Scurrier is left out: its face is a cluster of tiny spikes that turns to noise
at block size, so bosses.js builds it from blocks in the picture's colours instead.
"""
import struct,zlib
from collections import Counter
from pathlib import Path
root=Path(__file__).resolve().parent.parent

def read_png(path):
    d=path.read_bytes();assert d[:8]==b'\x89PNG\r\n\x1a\n';i=8;idat=b'';pal=b''
    while i<len(d):
        n=struct.unpack('>I',d[i:i+4])[0];t=d[i+4:i+8];c=d[i+8:i+8+n];i+=12+n
        if t==b'IHDR':w,h,bd,ct,_,_,il=struct.unpack('>IIBBBBB',c);assert bd==8 and il==0
        elif t==b'IDAT':idat+=c
        elif t==b'PLTE':pal=c
    raw=zlib.decompress(idat);bpp={6:4,2:3,0:1,4:2,3:1}[ct];stride=w*bpp;out=bytearray(w*h*4);prev=bytearray(stride);p=0
    for y in range(h):
        f=raw[p];p+=1;line=bytearray(raw[p:p+stride]);p+=stride
        for x in range(stride):
            a=line[x-bpp] if x>=bpp else 0;b=prev[x];c=prev[x-bpp] if x>=bpp else 0
            if f==1:line[x]=(line[x]+a)&255
            elif f==2:line[x]=(line[x]+b)&255
            elif f==3:line[x]=(line[x]+((a+b)>>1))&255
            elif f==4:
                pa=abs(b-c);pb=abs(a-c);pc=abs(a+b-2*c);line[x]=(line[x]+(a if pa<=pb and pa<=pc else b if pb<=pc else c))&255
        for x in range(w):
            j=(y*w+x)*4
            if ct==6:out[j:j+4]=line[x*4:x*4+4]
            elif ct==2:out[j:j+3]=line[x*3:x*3+3];out[j+3]=255
            elif ct==3:k=line[x];out[j:j+3]=pal[k*3:k*3+3];out[j+3]=255
            elif ct==0:out[j]=out[j+1]=out[j+2]=line[x];out[j+3]=255
            elif ct==4:out[j]=out[j+1]=out[j+2]=line[x*2];out[j+3]=line[x*2+1]
        prev=line
    return w,h,out

# crop: the face in picture pixels (x0,y0,x1,y1); step: pixels per block; ah: the boss's height in the game (STAGES), so
# a block is step*ah/260 world units, as big as the picture's pixels drawn at that height; oval: cells outside it are left
# to the head's own blocks (centre and radii in picture pixels); jaw: the picture row where the lower jaw starts;
# glow: which colours light up by themselves (eyes); pw: 4 makes the oval nearly square (the Ghoul's bucket helm)
FACES={
  'Gloom Eye':dict(crop=(100,44,196,176),step=3,ah=100,oval=(148,110,50,68),jaw=139,colours=16,
    glow=lambda r,g,b:False),
  'Banshee Phantasm':dict(crop=(118,14,160,82),step=2,ah=124,oval=(139,47,23,37),jaw=57,colours=12,
    glow=lambda r,g,b:min(r,g,b)>219),
  'Chitin Horror':dict(crop=(142,86,222,158),step=3,ah=112,oval=(182,121,42,38),jaw=None,colours=12,
    glow=lambda r,g,b:r>165 and g<95 and b<110),
  'Spore Brute':dict(crop=(54,72,106,136),step=2,ah=130,oval=(80,103,28,34),jaw=111,colours=14,
    glow=lambda r,g,b:r>190 and g>130 and b<90 and r-b>120),
  # Phase 8. The Flesh Amalgam has three heads and a mouth in its chest, each a face of its own; the Nameless King has none
  'Flesh Amalgam/left':dict(file='flesh-amalgam',crop=(48,4,92,58),step=2,ah=136,oval=(70,31,22,27),jaw=42,colours=12,
    glow=lambda r,g,b:g>170 and r<170 and b<120),
  'Flesh Amalgam/right':dict(file='flesh-amalgam',crop=(136,16,184,86),step=2,ah=136,oval=(160,51,24,35),jaw=64,colours=12,
    glow=lambda r,g,b:g>170 and r<170 and b<120),
  'Flesh Amalgam/middle':dict(file='flesh-amalgam',crop=(86,64,122,116),step=2,ah=136,oval=(104,90,18,26),jaw=96,colours=10,
    glow=lambda r,g,b:g>170 and r<170 and b<120),
  'Flesh Amalgam/chest':dict(file='flesh-amalgam',crop=(118,104,154,158),step=2,ah=136,oval=(136,131,18,27),jaw=136,colours=10,
    glow=lambda r,g,b:g>170 and r<170 and b<120),
  'Rusted Ghoul':dict(crop=(100,28,146,96),step=2,ah=140,oval=(123,62,23,35),pw=4,jaw=None,colours=12,
    glow=lambda r,g,b:r>200 and g<150 and b<100),
  'Cyber Dread':dict(crop=(116,48,164,112),step=2,ah=136,oval=(140,80,24,32),jaw=None,colours=12,
    glow=lambda r,g,b:r>200 and g<120 and b<120),
  'Void Weaver':dict(crop=(82,4,128,62),step=2,ah=150,oval=(105,33,22,29),jaw=None,colours=12,
    glow=lambda r,g,b:(r>200 and b>170 and g<130) or min(r,g,b)>232),
}
FILES={'Gloom Eye':'gloom-eye','Banshee Phantasm':'banshee-phantasm','Chitin Horror':'chitin-horror','Spore Brute':'spore-brute','Rusted Ghoul':'rusted-ghoul','Cyber Dread':'cyber-dread','Void Weaver':'void-weaver'}
LETTERS='abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ'

def cells(px,w,cfg):
    x0,y0,x1,y1=cfg['crop'];st=cfg['step'];ox,oy,rx,ry=cfg['oval'];rows=[]
    for cy in range(y0,y1,st):
        row=[]
        for cx in range(x0,x1,st):
            mx,my=cx+st/2,cy+st/2
            pw=cfg.get('pw',2)
            if abs((mx-ox)/rx)**pw+abs((my-oy)/ry)**pw>1:row.append(None);continue
            got=[];cnt=Counter()
            for y in range(cy,min(cy+st,y1)):
                for x in range(cx,min(cx+st,x1)):
                    j=(y*w+x)*4
                    if px[j+3]>100:c=(px[j],px[j+1],px[j+2]);got.append(c);cnt[(c[0]>>3,c[1]>>3,c[2]>>3)]+=1
            if len(got)*2<st*st:row.append(None);continue
            m=cnt.most_common(1)[0][0];near=[c for c in got if abs((c[0]>>3)-m[0])+abs((c[1]>>3)-m[1])+abs((c[2]>>3)-m[2])<=6]
            row.append(tuple(sum(c[i] for c in near)//len(near) for i in range(3)))
        rows.append(row)
    return rows

def quantize(cols,k,keep=()):
    """k colours by k-means, started from the most common ones. keep: colours that stay as they are (the eyes), so a few
    small bright blocks are not merged into a big patch of skin or teeth"""
    pts=list(cols);uniq=Counter(pts);fix=[]
    for c in keep:
        if all(sum((a-b)**2 for a,b in zip(c,d))>1600 for d in fix):fix.append(c)
    cent=list(fix)
    for c,_ in uniq.most_common():
        if all(sum((a-b)**2 for a,b in zip(c,d))>900 for d in cent):cent.append(c)
        if len(cent)==k:break
    for _ in range(12):
        groups=[[] for _ in cent]
        for c in pts:groups[min(range(len(cent)),key=lambda i:sum((a-b)**2 for a,b in zip(c,cent[i])))].append(c)
        cent=[cent[n] if n<len(fix) or not g else tuple(sum(c[i] for c in g)//len(g) for i in range(3)) for n,g in enumerate(groups)]
    return cent,len(fix)

def main():
    out=['/* Generated by tools/boss_faces.py from the repaired boss pictures (game/sprites/monster). Do not edit by hand. */',
      '/* k: world units a block; rows: one letter a block (space: none) from the top of the face; pal: the colour of each letter;',
      '   glow: letters that light up by themselves; jaw: the first row of the lower jaw (-1: none) */','export const BOSS_FACES={']
    for name,cfg in FACES.items():
        w,h,px=read_png(root/'sprites/monster'/((cfg.get('file') or FILES[name])+'.png'));rows=cells(px,w,cfg)
        flat=[c for r in rows for c in r if c];pal,nfix=quantize(flat,cfg['colours'],[c for c in flat if cfg['glow'](*c)])
        idx=lambda c:min(range(len(pal)),key=lambda i:sum((a-b)**2 for a,b in zip(c,pal[i])))
        text=[''.join(' ' if c is None else LETTERS[idx(c)] for c in r) for r in rows]
        # rows and columns with nothing in them are dropped
        while text and not text[0].strip():text.pop(0);cfg['crop']=(cfg['crop'][0],cfg['crop'][1]+cfg['step'])+cfg['crop'][2:]
        while text and not text[-1].strip():text.pop()
        left=min(len(r)-len(r.lstrip()) for r in text if r.strip());text=[r[left:].rstrip() for r in text];wd=max(len(r) for r in text);text=[r.ljust(wd) for r in text]
        glow=LETTERS[:nfix]
        jaw=-1 if cfg['jaw'] is None else (cfg['jaw']-cfg['crop'][1])//cfg['step']
        k=round(cfg['step']*cfg['ah']/260,3)
        out.append(f"'{name}':{{k:{k},jaw:{jaw},glow:'{glow}',pal:[{','.join('0x%02x%02x%02x'%c for c in pal)}],rows:[")
        out+=[f"  '{r}'," for r in text]
        out.append(']},')
    out.append('};')
    (root/'three/boss-faces.js').write_text('\n'.join(out)+'\n')
    print('wrote three/boss-faces.js:',', '.join(FACES))

if __name__=='__main__':main()
