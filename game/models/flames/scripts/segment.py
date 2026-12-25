"""Step 2: split each sampled flame into outline / body, cluster body colours into heat bands."""
import numpy as np, sys, json
from collections import deque
from PIL import Image
EXT=sys.argv[1]
NAMES=['inferno','frost','venom','arcane','blossom','spirit','shadow','tide']
K=int(sys.argv[2]) if len(sys.argv)>2 else 5
def comps(mask):
    H,W=mask.shape; lab=-np.ones((H,W),int); out=[]
    for y in range(H):
        for x in range(W):
            if mask[y,x] and lab[y,x]<0:
                q=deque([(y,x)]); lab[y,x]=len(out); pts=[]
                while q:
                    a,b=q.popleft(); pts.append((a,b))
                    for da,db in ((1,0),(-1,0),(0,1),(0,-1)):
                        u,v=a+da,b+db
                        if 0<=u<H and 0<=v<W and mask[u,v] and lab[u,v]<0:
                            lab[u,v]=len(out); q.append((u,v))
                out.append(pts)
    return lab,out
def kmeans(X,k,it=60,merge=28):
    # deterministic farthest-point init, then merge clusters that are near-duplicates
    C=[X[np.argmin(X.mean(1))]]
    while len(C)<k:
        d=np.min(((X[:,None]-np.array(C)[None])**2).sum(2),1); C.append(X[d.argmax()])
    C=np.array(C,float)
    while True:
        for _ in range(it):
            d=((X[:,None]-C[None])**2).sum(2); a=d.argmin(1)
            keep=[i for i in range(len(C)) if (a==i).sum()>=4]
            C=np.array([X[a==i].mean(0) for i in keep])
        d=np.sqrt(((C[:,None]-C[None])**2).sum(2))+np.eye(len(C))*1e9
        i,j=np.unravel_index(d.argmin(),d.shape)
        if d[i,j]>merge: break
        C=np.delete(C,j,0)
    d=((X[:,None]-C[None])**2).sum(2); a=d.argmin(1)
    return C,a
meta={}
KMAX=K
ORDER=[0,1,2,3,4,5,7,6]
for n in ORDER:
    r,c=divmod(n,4); K=KMAX
    g=np.load(f'{EXT}/cell_{r}{c}.npy'); H,W,_=g.shape
    lum=g.mean(2); outline=lum<14
    lab,cs=comps(~outline)
    border={lab[y,x] for y in range(H) for x in range(W) if (y in(0,H-1) or x in(0,W-1)) and lab[y,x]>=0}
    enclosed=[ (len(p),i) for i,p in enumerate(cs) if i not in border]
    enclosed.sort(reverse=True)
    body=np.zeros((H,W),bool)
    for y,x in cs[enclosed[0][1]]: body[y,x]=True
    if body.sum()<500:  # outline has gaps (dark flame): borrow the same-row flame's silhouette, all 8 share one shape
        body=np.load(f'{EXT}/band_spirit.npy')>0
    X=g[body]; C,a=kmeans(X,K); K=len(C)
    if K<4: C,a=kmeans(X,KMAX,merge=14); K=len(C)
    order=np.argsort(C.mean(1)); rank=np.empty(K,int); rank[order]=np.arange(K)
    band=np.zeros((H,W),int); band[body]=rank[a]+1
    pal=C[order]
    ys,xs=np.nonzero(body)
    meta[NAMES[n]]=dict(palette=pal.round().astype(int).tolist(),outline=np.median(g[outline],0).round().astype(int).tolist(),
                       bbox=[int(xs.min()),int(ys.min()),int(xs.max()),int(ys.max())],pixels=int(body.sum()),
                       embers=len(enclosed)-1)
    np.save(f'{EXT}/band_{NAMES[n]}.npy',band)
    # preview: recoloured from bands + regenerated outline
    img=np.zeros((H,W,4),np.uint8)
    for k in range(1,K+1): img[band==k,:3]=pal[k-1]; img[band==k,3]=255
    b=body; nb=np.zeros_like(b)
    nb[1:]|=b[:-1]; nb[:-1]|=b[1:]; nb[:,1:]|=b[:,:-1]; nb[:,:-1]|=b[:,1:]
    o=nb&~b; img[o]=[20,16,18,255]
    Image.fromarray(img).resize((W*8,H*8),Image.NEAREST).save(f'{EXT}/seg_{NAMES[n]}.png')
    print(NAMES[n],meta[NAMES[n]])
json.dump(meta,open(f'{EXT}/meta.json','w'),indent=1)
