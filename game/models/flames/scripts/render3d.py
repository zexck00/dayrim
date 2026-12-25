"""Software preview of a flame GLB at a clip time (checks the exported file itself, skinning included).
Usage: python3 render3d.py out.png glb clip:time[,clip:time...] [camx,camy,camz]"""
import sys, numpy as np, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from gltfeval import G
from PIL import Image
out, fn, shots = sys.argv[1], sys.argv[2], sys.argv[3].split(',')
cam = np.array([float(v) for v in (sys.argv[4] if len(sys.argv)>4 else '0.0,0.75,2.6').split(',')])
g = G(fn); Wd, Hd = 220, 300
def lin2srgb(c): return np.where(c<=0.0031308,c*12.92,1.055*c**(1/2.4)-0.055)
def look(eye, tgt):
    f=tgt-eye; f/=np.linalg.norm(f); r=np.cross(f,[0,1,0]); r/=np.linalg.norm(r); u=np.cross(r,f)
    return np.array([r,u,-f]), eye
tiles=[]
for sh in shots:
    clip,t=sh.split(':'); t=float(t)
    W=g.world(clip if clip!='rest' else None,t)
    sk=g.j['skins'][0]; ib=g.acc(sk['inverseBindMatrices'])
    JM=np.array([W[jn]@ib[k].reshape(4,4).T for k,jn in enumerate(sk['joints'])])
    R,eye=look(cam,np.array([0,0.5,0.]))
    img=np.zeros((Hd,Wd,3))+0.13; zb=np.full((Hd,Wd),np.inf)
    for ni,n in enumerate(g.j['nodes']):
        if 'mesh' not in n: continue
        for pr in g.j['meshes'][n['mesh']]['primitives']:
            a=pr['attributes']; P=g.acc(a['POSITION'])
            if 'skin' in n:
                J=g.acc(a['JOINTS_0']).astype(int); Wt=g.acc(a['WEIGHTS_0'])
                Ph=np.c_[P,np.ones(len(P))]
                M=(JM[J]*Wt[...,None,None]).sum(1)
                P=np.einsum('nij,nj->ni',M,Ph)[:,:3]
            else:
                P=(W[ni]@np.c_[P,np.ones(len(P))].T).T[:,:3]
            mat=g.j['materials'][pr['material']]
            if 'COLOR_0' in a: C=g.acc(a['COLOR_0'])[:,:3]
            else: C=np.tile(np.array(mat['pbrMetallicRoughness']['baseColorFactor'][:3]),(len(P),1))
            C=lin2srgb(C)
            I=g.acc(pr['indices']).astype(int).reshape(-1,3)
            V=(P-eye)@R.T; z=-V[:,2]; f=1.6
            sx=(V[:,0]/z*f*Hd/2)+Wd/2; sy=(-V[:,1]/z*f*Hd/2)+Hd/2
            for tri in I:
                xs,ys=sx[tri],sy[tri]
                area=(xs[1]-xs[0])*(ys[2]-ys[0])-(xs[2]-xs[0])*(ys[1]-ys[0])
                if area>=0: continue   # back face (screen y down => CCW front gives negative area)
                x0,x1=int(max(xs.min(),0)),int(min(xs.max()+1,Wd)); y0,y1=int(max(ys.min(),0)),int(min(ys.max()+1,Hd))
                if x0>=x1 or y0>=y1: continue
                X,Y=np.meshgrid(np.arange(x0,x1)+.5,np.arange(y0,y1)+.5)
                w0=((xs[1]-X)*(ys[2]-Y)-(xs[2]-X)*(ys[1]-Y))/area
                w1=((xs[2]-X)*(ys[0]-Y)-(xs[0]-X)*(ys[2]-Y))/area
                w2=1-w0-w1
                m=(w0>=0)&(w1>=0)&(w2>=0)
                if not m.any(): continue
                zz=w0*z[tri[0]]+w1*z[tri[1]]+w2*z[tri[2]]
                sub=zb[y0:y1,x0:x1]; m&=zz<sub
                sub[m]=zz[m]; img[y0:y1,x0:x1][m]=C[tri[0]]
    tiles.append((np.clip(img,0,1)*255).astype(np.uint8))
Image.fromarray(np.concatenate(tiles,1)).save(out)
