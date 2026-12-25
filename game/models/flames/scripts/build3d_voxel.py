"""Build 3D voxel flames (GLB) from the pixel-art flames, with the same 5 movements as skeletal clips.

Usage: python3 build3d.py <ext dir> <out dir>

Each flame:
  - voxel body made from the front sprite crossed with a mirrored side sprite, rounded per layer,
    so it reads as the same flame from the front and from the side. 1 voxel = 1 sprite pixel.
  - 6 bones up the flame; clips idle, sway, flare, dance, relight, each looping.
  - 6 ember cubes with their own outline, animated per clip.
  - unlit (KHR_materials_unlit) vertex colours, so it glows the same in any lighting.
Units: 1.0 = flame body height. Origin = centre of the flame's base. +Y up, faces +Z.
"""
import numpy as np, json, struct, sys, os, math
EXT, OUT = sys.argv[1], sys.argv[2]
FLAMES=[('inferno','Inferno Flame'),('frost','Frost Flame'),('venom','Venom Flame'),('arcane','Arcane Flame'),
        ('blossom','Blossom Flame'),('spirit','Spirit Flame'),('shadow','Shadow Flame'),('tide','Tide Flame')]
MOVES=[('idle',8,8),('sway',12,10),('flare',12,14),('dance',10,12),('relight',18,12)]  # same timing as the sprites
NB=6; KF=30
PUFF=0.85; MAXD=11.0   # thickness per pixel of distance to the sprite edge, and its cap (half-thickness, voxels)
TAU=2*math.pi
meta=json.load(open(f'{EXT}/meta.json'))

def srgb2lin(c):
    c=np.asarray(c,float)/255
    return np.where(c<=0.04045,c/12.92,((c+0.055)/1.055)**2.4)

def edt2(mask):
    """Distance (in pixels) from each inside pixel to the nearest outside pixel (brute force, small images)."""
    ys,xs=np.nonzero(~mask); out=np.zeros(mask.shape)
    iy,ix=np.nonzero(mask)
    for y,x in zip(iy,ix): out[y,x]=np.sqrt(((ys-y)**2+(xs-x)**2).min())
    return out

def voxels(B):
    """Two 'puffed' copies of the sprite, crossed at right angles: one facing front (+Z), the mirrored one facing
    the side (+X). Each is as thick as its distance to the sprite edge, so tongues stay thin and the middle is full.
    A voxel shows the band of whichever copy it belongs to (the hotter one where they overlap), so from the
    front and from the side the colours match the sprite."""
    ys,xs=np.nonzero(B); x0,x1,y0,y1=xs.min(),xs.max(),ys.min(),ys.max()
    B=B[y0:y1+1,x0:x1+1][::-1]; H,W=B.shape          # row 0 = base
    Bs=B[:,::-1]; c=(W-1)/2
    D=np.minimum(edt2(B>0)*PUFF,MAXD); Ds=D[:,::-1]
    zc=np.arange(W)-c
    L=np.zeros((H,W,W),np.int8)                         # [y,x,z]
    front=(np.abs(zc)[None,None,:]<D[:,:,None])&(B[:,:,None]>0)        # copy 1: sprite in x,y, thickness along z
    side=(np.abs(zc)[None,:,None]<Ds[:,None,:])&(Bs[:,None,:]>0)       # copy 2: sprite in z,y, thickness along x
    occ=front|side
    FZ=np.broadcast_to(B[:,:,None],occ.shape); SX=np.broadcast_to(Bs[:,None,:],occ.shape)
    own=np.maximum(np.where(front,FZ,0),np.where(side,SX,0))
    # colour per face direction: faces seen from the front show the front sprite, faces seen from the side
    # show the side sprite, so both straight views match the pixel art with no seam; ledges show the voxel's own band.
    CZ=np.where(FZ>0,FZ,SX); CX=np.where(SX>0,SX,FZ)
    return dict(occ=occ,z=np.where(occ,CZ,0),x=np.where(occ,CX,0),y=np.where(occ,own,0)),H,W,c

FACES={ # dir: (axis offsets of the 4 corners, normal)
 (1,0,0):([(1,0,0),(1,1,0),(1,1,1),(1,0,1)],(1,0,0)),
 (-1,0,0):([(0,0,0),(0,0,1),(0,1,1),(0,1,0)],(-1,0,0)),
 (0,1,0):([(0,1,0),(0,1,1),(1,1,1),(1,1,0)],(0,1,0)),
 (0,-1,0):([(0,0,0),(1,0,0),(1,0,1),(0,0,1)],(0,-1,0)),
 (0,0,1):([(0,0,1),(1,0,1),(1,1,1),(0,1,1)],(0,0,1)),
 (0,0,-1):([(0,0,0),(0,1,0),(1,1,0),(1,0,0)],(0,0,-1)),
}
def mesh(V,c,s,pal):
    """Exposed voxel faces. V indexed [y,x,z]. Returns body verts/cols/idx and hull verts/idx."""
    occ=V['occ']; H,W,_=occ.shape
    P=np.pad(occ,1)
    bkey={}; bpos=[]; bcol=[]; bidx=[]
    hkey={}; hpos=[]; hnrm=[]; hidx=[]
    ys,xs,zs=np.nonzero(occ)
    for y,x,z in zip(ys,xs,zs):
        for (dx_,dy_,dz_),(corners,n) in FACES.items():
            if P[y+1+dy_,x+1+dx_,z+1+dz_]: continue
            lvl=int(V['z' if dz_ else 'x' if dx_ else 'y'][y,x,z])
            ids=[];hids=[]
            for (cx_,cy_,cz_) in corners:
                p=(x+cx_,y+cy_,z+cz_)
                k=(p,lvl)
                if k not in bkey: bkey[k]=len(bpos); bpos.append(p); bcol.append(lvl)
                ids.append(bkey[k])
                if p not in hkey: hkey[p]=len(hpos); hpos.append(p); hnrm.append(np.zeros(3))
                hnrm[hkey[p]]+=n; hids.append(hkey[p])
            bidx+= [ids[0],ids[1],ids[2],ids[0],ids[2],ids[3]]
            hidx+= [hids[0],hids[2],hids[1],hids[0],hids[3],hids[2]]  # reversed winding
    bp=np.array(bpos,float); bp=np.stack([(bp[:,0]-c-0.5)*s,bp[:,1]*s,(bp[:,2]-c-0.5)*s],1)
    hp=np.array(hpos,float); hp=np.stack([(hp[:,0]-c-0.5)*s,hp[:,1]*s,(hp[:,2]-c-0.5)*s],1)
    hn=np.array(hnrm); hn[:,1]=0   # push the outline shell out sideways only, so no black sheets hover over ledges
    hn/=np.maximum(np.linalg.norm(hn,axis=1,keepdims=True),1e-9)
    hp=hp+hn*0.55*s
    lin=srgb2lin(np.array(pal,float))
    cols=lin[np.array(bcol)-1]
    return bp,cols,np.array(bidx,np.uint32),hp,np.array(hidx,np.uint32)

def skin(pos,height):
    seg=height/(NB-1)
    u=np.clip(pos[:,1]/seg,0,NB-1-1e-6); i=np.floor(u).astype(int); f=u-i
    J=np.zeros((len(pos),4),np.uint8); Wt=np.zeros((len(pos),4),np.float32)
    J[:,0]=i; J[:,1]=np.where(f>0,np.minimum(i+1,NB-1),0); Wt[:,0]=1-f; Wt[:,1]=f
    return J,Wt

def quat(rx,rz):
    # rotation about X then Z (small angles), returns x,y,z,w
    cx,sx=math.cos(rx/2),math.sin(rx/2); cz,sz=math.cos(rz/2),math.sin(rz/2)
    return _mul([0,0,sz,cz],[sx,0,0,cx])  # q = qz * qx
def _mul(a,b):
    ax,ay,az,aw=a; bx,by,bz,bw=b
    return [aw*bx+ax*bw+ay*bz-az*by, aw*by-ax*bz+ay*bw+az*bx, aw*bz+ax*by-ay*bx+az*bw, aw*bw-ax*bx-ay*by-az*bz]
def ease(a): a=min(max(a,0),1); return a*a*(3-2*a)

def pose(move,u):
    """bone rotations [(rx,rz)]*NB and root bone scale (sx,sy,sz)."""
    R=[(0.0,0.0)]*NB; S=(1,1,1)
    if move=='idle':
        R=[(0.025*math.sin(TAU*u+k*1.1+1)*k/5, 0.035*math.sin(TAU*u+k*0.8)*k/5) for k in range(NB)]
        S=(1,1+0.03*math.sin(TAU*2*u),1)
    elif move=='sway':
        w=math.sin(TAU*u)
        R=[(0.02*math.sin(TAU*u+k), -0.11*math.sin(TAU*u-k*0.35)*(k>0)) for k in range(NB)]
        S=(1,1-0.05*abs(w),1)
    elif move=='flare':
        e=ease(u/0.22) if u<0.22 else 1-ease((u-0.22)/0.6)
        R=[(0.03*math.sin(TAU*2*u+k), 0.04*math.sin(TAU*2*u-k*1.2)*k/5) for k in range(NB)]
        S=(1-0.1*e,1+0.38*e,1-0.1*e)
    elif move=='dance':
        R=[(0.09*math.sin(TAU*2*u-k*0.9+1.5)*(k>0), 0.11*math.sin(TAU*2*u-k*0.9)*(k>0)) for k in range(NB)]
        S=(1+0.04*math.sin(TAU*2*u+2),1+0.08*math.sin(TAU*2*u),1+0.04*math.sin(TAU*2*u+2))
    elif move=='relight':
        if u<0.42: s=1-0.86*ease(u/0.42)
        elif u<0.58: s=0.14+0.02*math.sin(TAU*u*8)
        elif u<0.78: s=0.14+0.98*ease((u-0.58)/0.2)
        else: s=1.12-0.12*ease((u-0.78)/0.22)
        R=[(0.02*math.sin(TAU*3*u+k), 0.03*math.sin(TAU*3*u-k)*k/5) for k in range(NB)]
        S=(0.3+0.7*s,s,0.3+0.7*s)
    return R,S

def embers(move,u,h0,seed):
    """6 embers: list of (x,y,z,scale) in voxel units, y up from base."""
    rng=np.random.default_rng(seed); out=[]
    _,S=pose(move,u)
    for i in range(6):
        ph=rng.uniform(0,1); x0=rng.uniform(-14,14); z0=rng.uniform(-10,10); rise=rng.uniform(18,30)
        amp=rng.uniform(.5,2); fr=rng.uniform(1,2); off=rng.uniform(4,16)
        vis=True
        if move=='flare': age=(u-0.18-ph*0.15)%1.0; life=0.7; rise*=1.6; x0*=1.3; z0*=1.3
        elif move=='relight':
            age=(u+ph)%1.0; life=0.45; vis=S[1]>=0.5
        else:
            cyc=2 if move=='dance' else 1; age=(u*cyc+ph)%1.0; life=0.8
        if age>life or not vis: out.append((0,h0*0.5,0,0.0)); continue
        a=age/life
        x=x0*(1-0.3*a)+amp*math.sin(TAU*fr*a+ph*TAU); z=z0*(1-0.3*a)+amp*math.cos(TAU*fr*a+ph*TAU)
        if move=='sway': x-=12*a*(0.5+0.5*math.sin(TAU*u))+4*a
        y=h0*S[1]-off+rise*a
        out.append((x,y,z,1.4 if a<0.45 else 1.0))
    return out

class GLB:
    def __init__(s): s.bin=bytearray(); s.j={'asset':{'version':'2.0','generator':'Dayrim flame builder'},
        'bufferViews':[],'accessors':[],'meshes':[],'nodes':[],'materials':[],'animations':[],'skins':[],
        'extensionsUsed':['KHR_materials_unlit'],'scenes':[{'nodes':[]}],'scene':0}
    def view(s,data,target=None):
        while len(s.bin)%4: s.bin.append(0)
        bv={'buffer':0,'byteOffset':len(s.bin),'byteLength':len(data)}
        if target: bv['target']=target
        s.bin+=data; s.j['bufferViews'].append(bv); return len(s.j['bufferViews'])-1
    def acc(s,arr,ctype,typ,target=None,normalized=False,minmax=False):
        arr=np.ascontiguousarray(arr)
        v=s.view(arr.tobytes(),target)
        a={'bufferView':v,'componentType':ctype,'count':int(arr.shape[0]),'type':typ}
        if normalized: a['normalized']=True
        if minmax: a['min']=arr.min(0).tolist(); a['max']=arr.max(0).tolist()
        s.j['accessors'].append(a); return len(s.j['accessors'])-1
    def mat(s,name,color=(1,1,1,1)):
        s.j['materials'].append({'name':name,'pbrMetallicRoughness':{'baseColorFactor':list(color),'metallicFactor':0,'roughnessFactor':1},
                                  'extensions':{'KHR_materials_unlit':{}}}); return len(s.j['materials'])-1
    def node(s,n): s.j['nodes'].append(n); return len(s.j['nodes'])-1
    def write(s,fn):
        while len(s.bin)%4: s.bin.append(0)
        s.j['buffers']=[{'byteLength':len(s.bin)}]
        for k in ('animations','skins'):
            if not s.j[k]: del s.j[k]
        js=json.dumps(s.j,separators=(',',':')).encode()
        while len(js)%4: js+=b' '
        out=struct.pack('<III',0x46546C67,2,12+8+len(js)+8+len(s.bin))+struct.pack('<II',len(js),0x4E4F534A)+js+struct.pack('<II',len(s.bin),0x004E4942)+bytes(s.bin)
        open(fn,'wb').write(out)

def cube(sz,rev=False):
    p=np.array([[x,y,z] for x in (-1,1) for y in (-1,1) for z in (-1,1)],np.float32)*sz/2
    f=[(0,1,3,2),(4,6,7,5),(0,4,5,1),(2,3,7,6),(0,2,6,4),(1,5,7,3)]
    idx=[]
    for a,b,c,d in f:
        t=[a,b,c,a,c,d]
        if rev: t=[a,c,b,a,d,c]
        idx+=t
    return p,np.array(idx,np.uint16)

def build(fid,fname):
    B=np.load(f'{EXT}/band_{fid}.npy'); pal=meta[fid]['palette']
    V,H,W,c=voxels(B)
    s=1.0/H
    bp,bc,bi,hp,hi=mesh(V,c,s,pal)
    g=GLB()
    m_body=g.mat(f'{fid}_flame'); m_line=g.mat('outline',(0,0,0,1))
    core=list(srgb2lin(pal[-1]))+[1]; m_ember=g.mat(f'{fid}_ember',core)
    J,Wt=skin(bp,1.0); HJ,HW=skin(hp,1.0)
    col4=np.concatenate([np.round(bc*255).astype(np.uint8),np.full((len(bc),1),255,np.uint8)],1)
    it=np.uint16 if max(len(bp),len(hp))<65535 else np.uint32; ic=5123 if it==np.uint16 else 5125
    body={'attributes':{'POSITION':g.acc(bp.astype(np.float32),5126,'VEC3',34962,minmax=True),
                        'COLOR_0':g.acc(col4,5121,'VEC4',34962,normalized=True),
                        'JOINTS_0':g.acc(J,5121,'VEC4',34962),
                        'WEIGHTS_0':g.acc(Wt,5126,'VEC4',34962)},
          'indices':g.acc(bi.astype(it),ic,'SCALAR',34963),'material':m_body}
    g.j['meshes'].append({'name':f'{fid}_mesh','primitives':[body]})  # no outline shell: on voxels it drew black lines across the steps
    ep,ei=cube(1.4*s); hp2,hi2=cube(2.5*s,rev=True)
    g.j['meshes'].append({'name':'ember','primitives':[
        {'attributes':{'POSITION':g.acc(ep,5126,'VEC3',34962,minmax=True)},'indices':g.acc(ei,5123,'SCALAR',34963),'material':m_ember},
        {'attributes':{'POSITION':g.acc(hp2,5126,'VEC3',34962,minmax=True)},'indices':g.acc(hi2,5123,'SCALAR',34963),'material':m_line}]})
    seg=1.0/(NB-1)
    root=g.node({'name':fid,'children':[]})
    bones=[]
    for k in range(NB):
        bones.append(g.node({'name':f'{fid}_bone{k}','translation':[0,0 if k==0 else seg,0]}))
        if k: g.j['nodes'][bones[k-1]]['children']=[bones[k]]
    ibm=np.array([np.array([[1,0,0,0],[0,1,0,0],[0,0,1,0],[0,-k*seg,0,1]],np.float32).reshape(-1) for k in range(NB)])
    g.j['skins'].append({'name':f'{fid}_skin','joints':bones,'skeleton':bones[0],'inverseBindMatrices':g.acc(ibm,5126,'MAT4')})
    mn=g.node({'name':f'{fid}_flame','mesh':0,'skin':0})
    ems=[g.node({'name':f'{fid}_ember{i}','mesh':1,'translation':[0,0.5,0],'scale':[0,0,0]}) for i in range(6)]
    g.j['nodes'][root]['children']=[bones[0],mn]+ems
    g.j['nodes'][root]['extras']={'name':fname,'height':1.0,'origin':'base centre','fps_of_sprites':{m:f for m,_,f in MOVES}}
    g.j['scenes'][0]['nodes']=[root]
    for mid,nf,fps in MOVES:
        dur=nf/fps; n=int(round(dur*KF))+1; T=np.linspace(0,dur,n).astype(np.float32)
        tacc=g.acc(T[:,None],5126,'SCALAR'); g.j['accessors'][tacc]['min']=[0.0]; g.j['accessors'][tacc]['max']=[float(dur)]
        samplers=[]; channels=[]
        rots=np.zeros((NB,n,4),np.float32); scl=np.zeros((n,3),np.float32)
        et=np.zeros((6,n,3),np.float32); es=np.zeros((6,n,3),np.float32)
        for i,t in enumerate(T):
            u=(t/dur)%1.0 if i<n-1 else 0.0
            R,S=pose(mid,u)
            for k in range(NB): rots[k,i]=quat(*R[k])
            scl[i]=S
            for e,(x,y,z,sc) in enumerate(embers(mid,u,H,7)):
                et[e,i]=[x*s,y*s,z*s]; es[e,i]=[sc,sc,sc]
        def ch(node,path,vals,typ):
            samplers.append({'input':tacc,'output':g.acc(vals,5126,typ),'interpolation':'LINEAR'})
            channels.append({'sampler':len(samplers)-1,'target':{'node':node,'path':path}})
        for k in range(NB): ch(bones[k],'rotation',rots[k],'VEC4')
        ch(bones[0],'scale',scl,'VEC3')
        for e in range(6):
            ch(ems[e],'translation',et[e],'VEC3'); ch(ems[e],'scale',es[e],'VEC3')
        g.j['animations'].append({'name':mid,'samplers':samplers,'channels':channels})
    os.makedirs(OUT,exist_ok=True)
    fn=f'{OUT}/{fid}.glb'; g.write(fn)
    return dict(id=fid,name=fname,file=f'{fid}.glb',voxels=int(V['occ'].sum()),body_vertices=len(bp),
                triangles=int(len(bi)//3),bytes=os.path.getsize(fn),
                size_xyz=[round(float(x),3) for x in (bp.max(0)-bp.min(0))])

info=[build(f,n) for f,n in FLAMES]
json.dump(dict(units='1.0 = flame body height',origin='centre of the flame base, +Y up, front faces +Z',
               clips=[dict(name=m,frames_in_sprite=nf,seconds=round(nf/fps,4),loop=True) for m,nf,fps in MOVES],
               flames=info),open(f'{OUT}/flames3d.json','w'),indent=1)
for i in info: print(i)
