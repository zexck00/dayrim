import json,struct,numpy as np
CT={5126:np.float32,5123:np.uint16,5121:np.uint8,5125:np.uint32,5122:np.int16,5120:np.int8}
NC={'SCALAR':1,'VEC2':2,'VEC3':3,'VEC4':4,'MAT4':16}
class G:
    def __init__(s,fn):
        b=open(fn,'rb').read(); l=struct.unpack('<I',b[12:16])[0]
        s.j=json.loads(b[20:20+l]); o=20+l; bl=struct.unpack('<I',b[o:o+4])[0]; s.bin=b[o+8:o+8+bl]
        s.names={n.get('name'):i for i,n in enumerate(s.j['nodes'])}
        s.parent={}
        for i,n in enumerate(s.j['nodes']):
            for c in n.get('children',[]): s.parent[c]=i
        s.anims={a['name']:a for a in s.j.get('animations',[])}
    def acc(s,i):
        a=s.j['accessors'][i]; bv=s.j['bufferViews'][a['bufferView']]
        dt=CT[a['componentType']]; nc=NC[a['type']]
        off=bv.get('byteOffset',0)+a.get('byteOffset',0); st=bv.get('byteStride')
        isz=np.dtype(dt).itemsize*nc
        if st and st!=isz:
            arr=np.array([np.frombuffer(s.bin,dt,nc,off+k*st) for k in range(a['count'])])
        else: arr=np.frombuffer(s.bin,dt,a['count']*nc,off).reshape(a['count'],nc)
        arr=arr.astype(np.float64)
        if a.get('normalized'):
            arr=arr/ {np.uint8:255,np.uint16:65535,np.int8:127,np.int16:32767}[dt]
        return arr
    def rest(s,i):
        n=s.j['nodes'][i]
        return [np.array(n.get('translation',[0,0,0]),float),np.array(n.get('rotation',[0,0,0,1]),float),np.array(n.get('scale',[1,1,1]),float)]
    def duration(s,name):
        return max(s.acc(sm['input']).max() for sm in s.anims[name]['samplers'])
    def local_at(s,name,t):
        L={i:s.rest(i) for i in range(len(s.j['nodes']))}
        if name:
            a=s.anims[name]
            for c in a['channels']:
                sm=a['samplers'][c['sampler']]; ti=s.acc(sm['input'])[:,0]; v=s.acc(sm['output'])
                path=c['target']['path']; ni=c['target']['node']
                if path=='weights': continue
                k={'translation':0,'rotation':1,'scale':2}[path]
                if sm.get('interpolation','LINEAR')=='CUBICSPLINE': v=v[1::3]
                if t<=ti[0]: val=v[0]
                elif t>=ti[-1]: val=v[-1]
                else:
                    j=np.searchsorted(ti,t)-1; f=(t-ti[j])/(ti[j+1]-ti[j])
                    if sm.get('interpolation')=='STEP': f=0
                    if k==1:
                        q0,q1=v[j],v[j+1]
                        if np.dot(q0,q1)<0: q1=-q1
                        val=q0*(1-f)+q1*f; val/=np.linalg.norm(val)
                    else: val=v[j]*(1-f)+v[j+1]*f
                L[ni][k]=val
        return L
    def world(s,name,t):
        L=s.local_at(name,t); W={}
        def m(i):
            if i in W: return W[i]
            T,R,S=L[i]; x,y,z,w=R
            M=np.eye(4)
            M[:3,:3]=np.array([[1-2*(y*y+z*z),2*(x*y-z*w),2*(x*z+y*w)],[2*(x*y+z*w),1-2*(x*x+z*z),2*(y*z-x*w)],[2*(x*z-y*w),2*(y*z+x*w),1-2*(x*x+y*y)]])@np.diag(S)
            M[:3,3]=T
            W[i]=(m(s.parent[i])@M) if i in s.parent else M
            return W[i]
        for i in range(len(s.j['nodes'])): m(i)
        return W
    def skin_mats(s,name,t):
        W=s.world(name,t); sk=s.j['skins'][0]; ib=s.acc(sk['inverseBindMatrices'])
        return {s.j['nodes'][jn]['name']: W[jn]@ib[k].reshape(4,4).T for k,jn in enumerate(sk['joints'])}
