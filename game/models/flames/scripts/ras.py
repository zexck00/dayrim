import numpy as np
from PIL import Image
def view(V, T, C, eye, tgt=(0,.5,0), W=300, H=380, f=1.9, bg=(.09,.075,.07), ss=2):
    W*=ss; H*=ss; eye=np.array(eye,float); d=np.array(tgt)-eye; d/=np.linalg.norm(d); r=np.cross(d,[0,1,0]); r/=np.linalg.norm(r); u=np.cross(r,d)
    q=V-eye; z=q@d; sx=(q@r)/z*f*H/2+W/2; sy=-(q@u)/z*f*H/2+H/2
    img=np.zeros((H,W,3))+np.array(bg); zb=np.full((H,W),9e9)
    a=(sx[T[:,1]]-sx[T[:,0]])*(sy[T[:,2]]-sy[T[:,0]])-(sx[T[:,2]]-sx[T[:,0]])*(sy[T[:,1]]-sy[T[:,0]])
    for t,ar in zip(T[a<0],a[a<0]):
        X,Y,Z=sx[t],sy[t],z[t]; x0,x1=max(int(X.min()),0),min(int(X.max())+1,W); y0,y1=max(int(Y.min()),0),min(int(Y.max())+1,H)
        if x0>=x1 or y0>=y1: continue
        gx,gy=np.meshgrid(np.arange(x0,x1)+.5,np.arange(y0,y1)+.5)
        w0=((X[1]-gx)*(Y[2]-gy)-(X[2]-gx)*(Y[1]-gy))/ar; w1=((X[2]-gx)*(Y[0]-gy)-(X[0]-gx)*(Y[2]-gy))/ar; w2=1-w0-w1
        m=(w0>=-1e-6)&(w1>=-1e-6)&(w2>=-1e-6); zz=w0*Z[0]+w1*Z[1]+w2*Z[2]; m&=zz<zb[y0:y1,x0:x1]
        if not m.any(): continue
        zb[y0:y1,x0:x1][m]=zz[m]; img[y0:y1,x0:x1][m]=(w0[...,None]*C[t[0]]+w1[...,None]*C[t[1]]+w2[...,None]*C[t[2]])[m]
    img=np.where(img<=.0031308,img*12.92,1.055*np.clip(img,1e-9,None)**(1/2.4)-.055) if False else img
    return img.reshape(H//ss,ss,W//ss,ss,3).mean((1,3))
def sheet(rows,fn): Image.fromarray((np.clip(np.concatenate([np.concatenate(r,1) for r in rows],0),0,1)*255).astype(np.uint8)).save(fn)
