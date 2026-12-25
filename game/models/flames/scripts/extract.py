"""Step 1: sample the upscaled AI image back to its true pixel grid, per flame."""
import numpy as np, sys, json
from PIL import Image
src, out = sys.argv[1], sys.argv[2]
im=np.asarray(Image.open(src).convert('RGB')).astype(float)
GRID={(0,0):(11.94,0.25,11.68,3.75),(0,1):(11.96,11.25,11.68,3.75),(0,2):(11.96,11.25,11.68,3.75),(0,3):(11.96,11.25,11.68,3.75),
      (1,0):(11.94,0.5,11.62,6.75),(1,1):(11.94,11.75,11.62,6.75),(1,2):(11.98,11.0,11.64,5.75),(1,3):(11.96,11.25,11.62,6.75)}
cells=[]
for (r,c),(px,phx,py,phy) in GRID.items():
    cell=im[r*720:(r+1)*720,c*720:(c+1)*720]
    xs=np.arange(phx-px,720,px)+px/2; xs=xs[(xs>=3)&(xs<717)]
    ys=np.arange(phy-py,720,py)+py/2; ys=ys[(ys>=3)&(ys<717)]
    g=np.zeros((len(ys),len(xs),3))
    for j,y in enumerate(ys):
        for i,x in enumerate(xs):
            w=cell[int(y)-3:int(y)+3,int(x)-3:int(x)+3].reshape(-1,3)
            g[j,i]=np.median(w,0)
    np.save(f'{out}/cell_{r}{c}.npy',g)
    Image.fromarray(g.astype(np.uint8)).resize((g.shape[1]*8,g.shape[0]*8),Image.NEAREST).save(f'{out}/cell_{r}{c}.png')
    print(r,c,g.shape)
