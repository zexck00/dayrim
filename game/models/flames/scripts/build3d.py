"""Build the 8 smooth 3D flames (GLB) with the same 5 movements as the pixel flames.
Usage: python3 flameshape.py flame_shape.npz   (once; needs node + meshoptimizer; the finished shape is kept next to this script)
       python3 build3d.py <flames.json> <out dir>
Every flame: one closed skin (round body, a tall middle flame, 9 tongues all the way round), smooth vertex colours from the sprite's
palette (hot inside and in the gaps, deep colour at the tips), unlit so it glows the same in any light, 33 bones, 6 sparks.
Units: 1.0 = flame height at rest. Origin = middle of the base. +Y up."""
import numpy as np, json, struct, sys, os, math
HERE = os.path.dirname(os.path.abspath(__file__)); SRC, OUT = sys.argv[1], sys.argv[2]
PALS = {f['id']: (f['name'], f['palette']) for f in json.load(open(SRC))['flames']}
Z = np.load(f'{HERE}/flame_shape.npz'); V, T, NRM, HEAT, W, S = [Z[k] for k in ('V', 'T', 'N', 'heat', 'W', 'S')]; JP, ANG, PAR = Z['joints'], Z['angle'], Z['parent']
NT = len(JP); NB = 6; SEG = 1/(NB-1); TAU = 2*math.pi; KF = 24; AT = (0, .38, .72)
# id, seconds, how many pixel loops fit in it
MOVES = [('idle', 2.0, 2), ('sway', 2.4, 2), ('flare', 12/14, 1), ('dance', 40/12, 4), ('relight', 1.5, 1)]

def lin(c): c = np.asarray(c, float); return np.where(c <= .04045, c/12.92, ((c+.055)/1.055)**2.4)
def pal(p): return np.array([[int(h[i:i+2], 16)/255 for i in (1, 3, 5)] for h in p])
def ramp(p, h): x = np.linspace(0, 1, len(p)); return np.stack([np.interp(h, x, p[:, k]) for k in range(3)], 1)

def skin():
    n = len(V); A = np.zeros((n, NB+3*NT)); r = np.arange(n)
    u = np.clip(V[:, 1]/SEG, 0, NB-1-1e-6); i = u.astype(int); f = u-i; sp = np.zeros((n, NB)); sp[r, i] = 1-f; sp[r, np.minimum(i+1, NB-1)] += f
    A[:, :NB] += W[0][:, None]*sp
    for t in range(NT):
        s = S[t+1]; g = np.clip(s/.2, 0, 1); g = g*g*(3-2*g); w = W[t+1]       # the root of a tongue moves with the body
        A[:, :NB] += (w*(1-g))[:, None]*sp; w = w*g; a = np.clip(s/AT[1], 0, 1); b = np.clip((s-AT[1])/(AT[2]-AT[1]), 0, 1)
        A[:, NB+3*t] += w*(1-a); A[:, NB+3*t+1] += w*a*(1-b); A[:, NB+3*t+2] += w*a*b
    J = np.argsort(-A, 1)[:, :4]; w = np.take_along_axis(A, J, 1); w /= w.sum(1, keepdims=True); q = np.round(w*255).astype(int); q[:, 0] += 255-q.sum(1)
    J[q == 0] = 0; return J.astype(np.uint8), q.astype(np.uint8)

def quat(v):
    a = math.sqrt(sum(x*x for x in v)); k = math.sin(a/2)/a if a > 1e-9 else .5; return [v[0]*k, v[1]*k, v[2]*k, math.cos(a/2)]
def qmul(a, b):
    ax, ay, az, aw = a; bx, by, bz, bw = b
    return [aw*bx+ax*bw+ay*bz-az*by, aw*by-ax*bz+ay*bw+az*bx, aw*bz+ax*by-ay*bx+az*bw, aw*bw-ax*bx-ay*by-az*bz]
def ease(a): a = min(max(a, 0), 1); return a*a*(3-2*a)
sin, cos = math.sin, math.cos

def pose(m, u):
    """u 0..1 -> spine turns [rx, ry, rz]*6, root scale, tongue (out, side, size)*NT"""
    R = [[0, 0, 0] for _ in range(NB)]; Sc = [1, 1, 1]; w = TAU*u
    P = [2.4*k for k in range(NT)]                                     # every tongue licks in its own time
    if m == 'idle':
        for k in range(1, NB): R[k] = [.055*sin(3*w-k*1.0+1), .10*sin(w-k*.5), .055*sin(2*w-k*1.0)]
        Sc = [1+.015*sin(2*w+1), 1+.035*sin(4*w)+.02*sin(3*w+1), 1+.015*sin(2*w+1)]
        L = [(.13*sin(3*w+p), .12*sin(2*w+1.7*p), 1+.13*sin((2+k % 2)*w+2.1*p)) for k, p in enumerate(P)]
    elif m == 'sway':
        for k in range(1, NB): R[k] = [.03*sin(2*w-k), .07*sin(2*w-k*.6), -.115*sin(2*w-k*.35)-.02]
        Sc = [1, 1-.05*abs(sin(2*w)), 1]
        L = [(.10*sin(4*w+p)-.20*sin(2*w-.5)*cos(a), .10*sin(3*w+p)+.20*sin(2*w-.5)*sin(a), 1+.12*sin(3*w+2.1*p)) for p, a in zip(P, ANG)]
    elif m == 'flare':
        e = ease(u/.22) if u < .22 else 1-ease((u-.22)/.6)
        for k in range(1, NB): R[k] = [.05*sin(2*w-k*1.1), .16*e, .05*sin(2*w-k*1.2+1)]
        Sc = [1+.02*e, 1+.38*e, 1+.02*e]; L = [(.10*sin(2*w+p)-.10*e, .10*sin(2*w+1.7*p), 1+.16*e+.06*sin(3*w+p)) for p in P]
    elif m == 'dance':                                                  # turns once all the way round while it waves
        for k in range(1, NB): R[k] = [.12*sin(4*w-k*.9+1.5), .13*sin(2*w-k*.7), .12*sin(4*w-k*.9)]
        R[0] = [0, w, 0]; b = .04*sin(8*w+2); Sc = [1+b, 1+.08*sin(8*w), 1+b]
        L = [(.20*sin(4*w+p), .20*sin(4*w+1.6*p), 1+.18*sin(8*w+2.1*p)) for p in P]
    else:
        s = 1-.86*ease(u/.42) if u < .42 else .14+.02*sin(8*w) if u < .58 else .14+.98*ease((u-.58)/.2) if u < .78 else 1.12-.12*ease((u-.78)/.22)
        for k in range(1, NB): R[k] = [.045*sin(3*w-k), .05*sin(2*w-k*.5), .045*sin(3*w-k*1.1+1)]
        Sc = [.3+.7*s, s, .3+.7*s]; e = max(0, 1-abs(u-.72)/.12); L = [(.10*sin(3*w+p)-.10*e, .10*sin(2*w+1.7*p), .75+.25*min(s, 1)+.08*sin(3*w+p)+.15*e) for p in P]
    return R, Sc, L

rng = np.random.default_rng(11); EM = [dict(ph=(i+rng.uniform(0, .5))/6, a=i*2.4+rng.uniform(0, .6), r=rng.uniform(.10, .26), up=rng.uniform(.34, .58), y=rng.uniform(.55, .85), fr=rng.uniform(.6, 1.2), sz=rng.uniform(.75, 1.25)) for i in range(6)]
def sparks(m, u, dur, S_):
    out = []; n = {'idle': 2, 'sway': 2, 'flare': 1, 'dance': 4, 'relight': 1}[m]
    for E in EM:
        ph, life, up, r = E['ph'], .82, E['up'], E['r']; on = True
        if m == 'flare': ph = ph*.15; age = (u-.16-ph) % 1; life = .7; up *= 1.6; r *= 1.35
        elif m == 'relight': age = (u-.60-ph*.25) % 1; life = .55; up *= 1.25
        else: age = (u*n+ph) % 1
        if age > life: out.append(((0, .5, 0), (0, 0, 0))); continue
        a = age/life; an = E['a']+1.6*a+(TAU*u if m == 'dance' else 0); r = r*(1-.35*a)+.02*sin(TAU*E['fr']*a)
        p = [r*cos(an), min(E['y']*S_[1], 1.1)-.08+up*a, r*sin(an)]
        if m == 'sway': p[0] += .24*a*sin(TAU*2*u-.4)+.05*a
        g = E['sz']*min(a/.12, 1)*(1-a)**.6; out.append((p, (g, g*1.25, g)))
    return out

def drop(n=8, m=6):
    P = [[0, 1, 0]]; H = [0.]; I = []
    for j in range(1, m):
        t = j/m; y = cos(math.pi*t); r = sin(math.pi*t)*(.80 if y < 0 else .80*(1-.45*y))
        for i in range(n): a = TAU*i/n; P.append([r*cos(a), y*(1.45 if y > 0 else .85), r*sin(a)]); H.append(.35+.65*t)
    P[0] = [0, 1.45, 0]; P.append([0, -.85, 0]); H.append(1.)
    for i in range(n):
        k = (i+1) % n; I.append([0, 1+k, 1+i]); b = 1+(m-2)*n; I.append([len(P)-1, b+i, b+k])
        for j in range(m-2): a = 1+j*n; I += [[a+i, a+k, a+n+k], [a+i, a+n+k, a+n+i]]
    return np.array(P)*.019, np.array(H), np.array(I)

class GLB:
    def __init__(s): s.bin = bytearray(); s.j = dict(asset=dict(version='2.0', generator='Dayrim flame builder 2'), bufferViews=[], accessors=[], meshes=[], nodes=[], materials=[], animations=[], skins=[], extensionsUsed=['KHR_materials_unlit'], scenes=[dict(nodes=[0])], scene=0)
    def acc(s, a, ct, ty, target=None, norm=False, mm=False):
        a = np.ascontiguousarray(a); s.bin += b'\0'*(-len(s.bin) % 4); v = dict(buffer=0, byteOffset=len(s.bin), byteLength=a.nbytes)
        if target: v['target'] = target
        s.bin += a.tobytes(); s.j['bufferViews'].append(v); d = dict(bufferView=len(s.j['bufferViews'])-1, componentType=ct, count=len(a), type=ty)
        if norm: d['normalized'] = True
        if mm: b = a.reshape(len(a), -1); d['min'] = b.min(0).tolist(); d['max'] = b.max(0).tolist()
        s.j['accessors'].append(d); return len(s.j['accessors'])-1
    def add(s, k, x): s.j[k].append(x); return len(s.j[k])-1
    def write(s, fn):
        s.bin += b'\0'*(-len(s.bin) % 4); s.j['buffers'] = [dict(byteLength=len(s.bin))]; js = json.dumps(s.j, separators=(',', ':')).encode(); js += b' '*(-len(js) % 4)
        open(fn, 'wb').write(struct.pack('<III', 0x46546C67, 2, 28+len(js)+len(s.bin))+struct.pack('<II', len(js), 0x4E4F534A)+js+struct.pack('<II', len(s.bin), 0x004E4942)+bytes(s.bin))

def tracks():
    out = {}
    for m, dur, _ in MOVES:
        n = round(dur*KF)+1; t = np.linspace(0, dur, n); q = np.zeros((NB+3*NT, n, 4)); sc = np.zeros((n, 3)); ts_ = np.zeros((NT, n, 3)); ep = np.zeros((6, n, 3)); es = np.zeros((6, n, 3))
        for i in range(n):
            u = i/(n-1); u = 0 if i == n-1 and m != 'dance' else u; R, Sc, L = pose(m, u)
            for k in range(NB): q[k, i] = quat(R[k]) if k else qmul(quat([0, R[0][1], 0]), quat([R[0][0], 0, R[0][2]]))
            sc[i] = Sc
            for k, (o, sd, g) in enumerate(L):
                a = ANG[k]; et = np.array([-sin(a), 0, cos(a)]); er = np.array([cos(a), 0, sin(a)])
                for h, amp in enumerate((.6, 1.0, 1.25)):               # the bend grows towards the tip
                    q[NB+3*k+h, i] = quat(et*-o*amp+er*sd*amp)
                ts_[k, i] = g
            for k, (p, g) in enumerate(sparks(m, u if i < n-1 else 0, dur, Sc)): ep[k, i] = p; es[k, i] = g
        for k in range(6):                                              # while a spark is hidden it waits where it comes out next
            hid = es[k, :, 0] == 0
            if hid.any() and not hid.all():
                for i in np.nonzero(hid)[0]:
                    j = i
                    while hid[j % n]: j += 1
                    ep[k, i] = ep[k, j % n]
        for k in range(len(q)):
            for i in range(1, n):
                if q[k, i]@q[k, i-1] < 0: q[k, i] *= -1
        out[m] = (t, q, sc, ts_, ep, es)
    return out
TR = tracks(); J, WT = skin(); EP, EH, EI = drop()

def build(fid):
    name, hexes = PALS[fid]; P = pal(hexes); g = GLB()
    mats = [g.add('materials', dict(name=f'{fid}_{k}', pbrMetallicRoughness=dict(baseColorFactor=[1, 1, 1, 1], metallicFactor=0, roughnessFactor=1), extensions=dict(KHR_materials_unlit={}))) for k in ('flame', 'ember')]
    if lin(P[0])@[.2126, .7152, .0722] > .4: P = np.vstack([P[0]*.70, P[0]*.93, P[1:]])     # a pale flame gets darker tips, or its shape can't be seen
    col = lin(ramp(P, HEAT)); c16 = np.c_[np.round(col*65535), np.full(len(col), 65535)].astype(np.uint16); f4 = np.float32
    g.add('meshes', dict(name=f'{fid}_mesh', primitives=[dict(material=mats[0], indices=g.acc(T.reshape(-1).astype(np.uint16), 5123, 'SCALAR', 34963), attributes=dict(
        POSITION=g.acc(V.astype(f4), 5126, 'VEC3', 34962, mm=True), NORMAL=g.acc(NRM.astype(f4), 5126, 'VEC3', 34962), COLOR_0=g.acc(c16, 5123, 'VEC4', 34962, norm=True),
        JOINTS_0=g.acc(J, 5121, 'VEC4', 34962), WEIGHTS_0=g.acc(WT, 5121, 'VEC4', 34962, norm=True)))]))
    ec = np.c_[np.round(lin(ramp(P, EH*.55+.45))*65535), np.full(len(EH), 65535)].astype(np.uint16)
    g.add('meshes', dict(name='ember', primitives=[dict(material=mats[1], indices=g.acc(EI.reshape(-1).astype(np.uint16), 5123, 'SCALAR', 34963), attributes=dict(POSITION=g.acc(EP.astype(f4), 5126, 'VEC3', 34962, mm=True), COLOR_0=g.acc(ec, 5123, 'VEC4', 34962, norm=True)))]))
    root = g.add('nodes', dict(name=fid, children=[], extras=dict(name=name, height=1.0, origin='base centre', loops_of_sprite={m: k for m, _, k in MOVES}))); wp = [np.array([0, k*SEG, 0]) for k in range(NB)]
    for k in range(NB): g.add('nodes', dict(name=f'{fid}_bone{k}', translation=[0, SEG if k else 0, 0], children=[k+2] if k < NB-1 else []))
    for t in range(NT):
        for h in range(3):
            i = g.add('nodes', dict(name=f'{fid}_tongue{t}_{h}', translation=(JP[t, h]-(JP[t, h-1] if h else wp[PAR[t]])).tolist())); wp.append(JP[t, h]); g.j['nodes'][i-1 if h else 1+PAR[t]].setdefault('children', []).append(i)
    ibm = np.tile(np.eye(4, dtype=f4), (len(wp), 1, 1)); ibm[:, 3, :3] = -np.array(wp); joints = list(range(1, 1+len(wp)))
    g.add('skins', dict(name=f'{fid}_skin', joints=joints, skeleton=1, inverseBindMatrices=g.acc(ibm.reshape(-1, 16), 5126, 'MAT4')))
    mn = g.add('nodes', dict(name=f'{fid}_flame', mesh=0, skin=0)); em = [g.add('nodes', dict(name=f'{fid}_ember{i}', mesh=1, translation=[0, .5, 0], scale=[0, 0, 0])) for i in range(6)]
    g.j['nodes'][root]['children'] = [1, mn]+em
    for nd in g.j['nodes']:
        if nd.get('children') == []: del nd['children']
    for m, dur, _ in MOVES:
        t, q, sc, ts_, ep, es = TR[m]; ta = g.acc(t.astype(f4), 5126, 'SCALAR', mm=True); sm, ch = [], []
        def tr(node, path, v): sm.append(dict(input=ta, output=g.acc(v.astype(f4), 5126, 'VEC4' if v.shape[1] == 4 else 'VEC3'), interpolation='LINEAR')); ch.append(dict(sampler=len(sm)-1, target=dict(node=node, path=path)))
        for k in range(len(q)): tr(1+k, 'rotation', q[k])
        tr(1, 'scale', sc)
        for k in range(NT): tr(1+NB+3*k, 'scale', ts_[k])
        for k in range(6): tr(em[k], 'translation', ep[k]); tr(em[k], 'scale', es[k])
        g.add('animations', dict(name=m, samplers=sm, channels=ch))
    os.makedirs(OUT, exist_ok=True); fn = f'{OUT}/{fid}.glb'; g.write(fn)
    return dict(id=fid, name=name, file=f'{fid}.glb', triangles=len(T)+6*len(EI), points=len(V), bones=len(wp), bytes=os.path.getsize(fn), size_xyz=[round(float(x), 3) for x in V.max(0)-V.min(0)])
info = [build(f) for f in PALS]
json.dump(dict(units='1.0 = flame height at rest', origin='middle of the flame base, +Y up, front faces +Z', clips=[dict(name=m, seconds=round(d, 4), sprite_loops=k, loop=True) for m, d, k in MOVES], flames=info), open(f'{OUT}/flames3d.json', 'w'), indent=1)
for i in info: print(i)
