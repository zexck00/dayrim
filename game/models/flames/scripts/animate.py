"""Step 3: build 5 looping movements for each of the 8 flames, as pixel-art sprite sheets.
Usage: python3 animate.py <ext dir> <out dir>
"""
import numpy as np, sys, json, os, math
from PIL import Image
EXT,OUT=sys.argv[1],sys.argv[2]
FLAMES=[('inferno','Inferno Flame'),('frost','Frost Flame'),('venom','Venom Flame'),('arcane','Arcane Flame'),
        ('blossom','Blossom Flame'),('spirit','Spirit Flame'),('shadow','Shadow Flame'),('tide','Tide Flame')]
FW,FH=64,80          # frame size in pixels
BASE=76              # row of the flame's lowest body pixel inside the frame
MOVES=[('idle','Idle flicker',8,8),('sway','Wind sway',12,10),('flare','Flare up',12,14),
       ('dance','Dance',10,12),('relight','Die down and relight',18,12)]
OUTLINE=np.array([0,0,0],np.uint8)
meta=json.load(open(f'{EXT}/meta.json'))
TAU=2*math.pi

def smooth(a,s=0.6):
    r=2; k=np.exp(-np.arange(-r,r+1)**2/(2*s*s)); k/=k.sum()
    a=np.pad(a,r,mode='constant')
    a=sum(k[i]*a[:,i:i+a.shape[1]-2*r] for i in range(2*r+1))
    a=sum(k[i]*a[i:i+a.shape[0]-2*r] for i in range(2*r+1))
    return a

def bilinear(F,x,y):
    H,W=F.shape
    x0=np.floor(x).astype(int); y0=np.floor(y).astype(int); fx=x-x0; fy=y-y0
    def g(yy,xx):
        ok=(xx>=0)&(xx<W)&(yy>=0)&(yy<H)
        return np.where(ok,F[np.clip(yy,0,H-1),np.clip(xx,0,W-1)],0.0)
    return (g(y0,x0)*(1-fx)*(1-fy)+g(y0,x0+1)*fx*(1-fy)+g(y0+1,x0)*(1-fx)*fy+g(y0+1,x0+1)*fx*fy)

def noise(X,Y,u,seed,cyc=1):
    rng=np.random.default_rng(seed); n=0
    for _ in range(4):
        fx,fy=rng.uniform(.15,.45),rng.uniform(.2,.5); m=int(rng.integers(1,3))*cyc; ph=rng.uniform(0,TAU)
        n=n+np.sin(fx*X+fy*Y-TAU*m*u+ph)
    return n/4

def ease(a): a=min(max(a,0),1); return a*a*(3-2*a)

def params(move,u):
    """Per-frame deformation: returns dict of functions of t (height 0..1 from base)."""
    if move=='idle':
        return dict(sx=1.0, sy=1+0.03*math.sin(TAU*2*u), off=lambda t:1.0*t*np.sin(TAU*u-5*t),
                    heat=0.25*math.sin(TAU*u*2+1), wob=0.7, fn=0.35, cyc=1)
    if move=='sway':
        s=math.sin(TAU*u)
        return dict(sx=1.0, sy=1-0.05*abs(s), off=lambda t:10.0*(np.sin(TAU*u-1.2*t))*t**1.5,
                    heat=0.1*math.sin(TAU*u*2), wob=0.5, fn=0.3, cyc=1, wind=s)
    if move=='flare':
        e=ease(u/0.22) if u<0.22 else (1-ease((u-0.22)/0.6))
        return dict(sx=1-0.1*e, sy=1+0.38*e, off=lambda t:1.2*t*np.sin(TAU*u*2-6*t),
                    heat=1.1*e, wob=0.7+0.6*e, fn=0.35, cyc=1, burst=e)
    if move=='dance':
        return dict(sx=1+0.04*math.sin(TAU*u*2+2), sy=1+0.08*math.sin(TAU*u*2),
                    off=lambda t:3.2*t*np.sin(TAU*u*2-7*t), heat=0.35*math.sin(TAU*u*2+0.5), wob=0.9, fn=0.4, cyc=2)
    if move=='relight':
        if u<0.42:   s=1-0.86*ease(u/0.42); h=-1.8*ease(u/0.42)
        elif u<0.58: s=0.14+0.02*math.sin(TAU*u*8); h=-1.8
        elif u<0.78:
            a=ease((u-0.58)/0.2); s=0.14+0.98*a; h=-1.8+2.9*a
        else:
            a=ease((u-0.78)/0.22); s=1.12-0.12*a; h=1.1-1.1*a
        return dict(sx=0.3+0.7*s, sy=s, off=lambda t:0.8*t*np.sin(TAU*u*3-5*t), heat=h, wob=0.6, fn=0.3, cyc=1, life=s)

def cleanup(m):
    for _ in range(2):
        p=np.pad(m,1).astype(int)
        n4=p[:-2,1:-1]+p[2:,1:-1]+p[1:-1,:-2]+p[1:-1,2:]
        m=(m&(n4>=1))|(~m&(n4>=3))
    return m

def embers(move,u,cx,top,rng_seed,palette):
    """Looping ember particles: list of (x,y,size,colour)."""
    rng=np.random.default_rng(rng_seed); out=[]
    P=dict(idle=5,sway=6,flare=6,dance=6,relight=4)[move]
    pr=params(move,u)
    for i in range(P):
        ph=rng.uniform(0,1); x0=rng.uniform(-14,14); rise=rng.uniform(18,30); amp=rng.uniform(0.5,2); fr=rng.uniform(1,2)
        y0=top+rng.uniform(4,16)
        if move=='flare':
            # embers launched at the peak, flying higher and wider
            age=(u-0.18-ph*0.15)%1.0; life=0.7; rise*=1.6; x0*=1.3
        elif move=='relight':
            age=(u+ph)%1.0; life=0.45
            if pr['life']<0.5: continue
        else:
            cyc=2 if move=='dance' else 1
            age=(u*cyc+ph)%1.0; life=0.8
        if age>life: continue
        a=age/life
        x=cx+x0*(1-0.3*a)+amp*math.sin(TAU*fr*a+ph*TAU)
        if move=='sway': x+=12*a*(0.5+0.5*pr['wind'])+4*a
        y=y0-rise*a
        size=2 if a<0.45 else 1
        col=palette[-1] if a<0.3 else palette[-2] if a<0.7 else palette[1]
        out.append((int(round(x)),int(round(y)),size,col))
    return out

def render(band,pal,move,u,seed):
    K=len(pal)
    ys,xs=np.nonzero(band)
    by=ys.max(); bx=(xs.min()+xs.max())/2; h0=by-ys.min()+1
    F=smooth(band.astype(float))
    Y,X=np.mgrid[0:FH,0:FW].astype(float)
    p=params(move,u)
    t=np.clip((BASE-Y)/h0,0,1.4)
    n=noise(X,Y,u,seed,p['cyc'])
    dx=p['off'](t)+p['wob']*n*t
    sx_=(X-FW/2-dx)/p['sx']; sy_=(BASE-Y)/p['sy']
    srcx=bx+sx_; srcy=by-sy_+0.4*p['wob']*noise(X+7,Y,u,seed+1,p['cyc'])*t
    f=bilinear(F,srcx,srcy)
    body=cleanup(f>0.5)
    lvl=np.clip(np.round(f+p['heat']+p['fn']*noise(X,Y+3,u,seed+2,p['cyc'])*(f>1.2)),1,K).astype(int)
    img=np.zeros((FH,FW,4),np.uint8)
    img[body,:3]=np.array(pal,np.uint8)[lvl[body]-1]; img[body,3]=255
    if not body.any():
        body[BASE-1:BASE+1,FW//2-1:FW//2+1]=True; img[body]=list(pal[0])+[255]
    def outline_of(m):
        nb=np.zeros_like(m); nb[1:]|=m[:-1]; nb[:-1]|=m[1:]; nb[:,1:]|=m[:,:-1]; nb[:,:-1]|=m[:,1:]; return nb&~m
    o=outline_of(body); img[o,:3]=OUTLINE; img[o,3]=255
    # embers, drawn with their own 1px outline like the source art
    top=BASE-h0*p['sy']
    em=np.zeros((FH,FW),bool); ec=np.zeros((FH,FW,3),np.uint8)
    for x,y,sz,col in embers(move,u,FW/2,top,seed+9,pal):
        for k in range(sz):
            if 0<=x<FW and 0<=y+k<FH and not body[y+k,x] and not o[y+k,x]:
                em[y+k,x]=True; ec[y+k,x]=col
    eo=outline_of(em)&~body&~o
    img[em,:3]=ec[em]; img[em,3]=255; img[eo,:3]=OUTLINE; img[eo,3]=255
    return img

os.makedirs(OUT,exist_ok=True)
index={'frame_width':FW,'frame_height':FH,'flames':[],'movements':[]}
for mid,mname,nf,fps in MOVES:
    index['movements'].append(dict(id=mid,name=mname,frames=nf,fps=fps,loop=True))
for fi,(fid,fname) in enumerate(FLAMES):
    band=np.load(f'{EXT}/band_{fid}.npy'); pal=[tuple(c) for c in meta[fid]['palette']]
    d=f'{OUT}/{fid}'; os.makedirs(d,exist_ok=True)
    index['flames'].append(dict(id=fid,name=fname,palette=['#%02x%02x%02x'%c for c in pal]))
    for mid,mname,nf,fps in MOVES:
        frames=[render(band,pal,mid,i/nf,1000+fi*0) for i in range(nf)]
        sheet=np.concatenate(frames,axis=1)
        Image.fromarray(sheet).save(f'{d}/{fid}_{mid}.png')
        json.dump(dict(flame=fid,flame_name=fname,movement=mid,movement_name=mname,image=f'{fid}_{mid}.png',
                       frame_width=FW,frame_height=FH,frames=nf,fps=fps,loop=True,
                       note='Horizontal strip, left to right. Use NearestFilter in Three.js to keep the pixels sharp.'),
                  open(f'{d}/{fid}_{mid}.json','w'),indent=1)
        fd=f'{d}/frames/{mid}'; os.makedirs(fd,exist_ok=True)
        for i,fr in enumerate(frames): Image.fromarray(fr).save(f'{fd}/{fid}_{mid}_{i:02d}.png')
        # 4x preview gif on a dark grey background
        S=4; gf=[]
        for fr in frames:
            bg=np.zeros((FH,FW,3),np.uint8)+48; a=fr[...,3:4]/255.0
            rgb=(fr[...,:3]*a+bg*(1-a)).astype(np.uint8)
            gf.append(Image.fromarray(rgb).resize((FW*S,FH*S),Image.NEAREST))
        gd=f'{OUT}/gifs'; os.makedirs(gd,exist_ok=True)
        gf[0].save(f'{gd}/{fid}_{mid}.gif',save_all=True,append_images=gf[1:],duration=int(1000/fps),loop=0,disposal=1)
    print('done',fid)
json.dump(index,open(f'{OUT}/flames.json','w'),indent=1)

# static cut-out of each flame (no movement), framed the same way as the animations
for fid,fname in FLAMES:
    band=np.load(f'{EXT}/band_{fid}.npy'); pal=np.array(meta[fid]['palette'],np.uint8)
    ys,xs=np.nonzero(band); by=ys.max(); bx=int(round((xs.min()+xs.max())/2))
    img=np.zeros((FH,FW,4),np.uint8)
    for y,x in zip(ys,xs):
        Y,X=BASE-(by-y),FW//2+(x-bx)
        img[Y,X,:3]=pal[band[y,x]-1]; img[Y,X,3]=255
    m=img[...,3]>0; nb=np.zeros_like(m); nb[1:]|=m[:-1]; nb[:-1]|=m[1:]; nb[:,1:]|=m[:,:-1]; nb[:,:-1]|=m[:,1:]
    o=nb&~m; img[o]=[0,0,0,255]
    Image.fromarray(img).save(f'{OUT}/{fid}/{fid}_still.png')
