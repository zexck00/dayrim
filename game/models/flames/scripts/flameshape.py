"""Smooth flame shape: a round body and tongues of fire set all the way round it, joined into one skin."""
import numpy as np
TAU = 2*np.pi
# a: compass angle, y0/y1: where the tongue leaves the body and where its tip is, r0/rm/r1: distance from the middle at the root,
# half way and at the tip, tw: how far it winds round on the way up, w: thickness, bone: spine bone it hangs on
MAIN = dict(y0=.17, y1=1.02, w=.205)
TONGUES = [
    dict(a=.30,  y0=.20, y1=.82, r0=.09, rm=.34, r1=.15, tw=.95, w=.098, bone=1),
    dict(a=2.45, y0=.18, y1=.71, r0=.10, rm=.38, r1=.24, tw=.85, w=.100, bone=1),
    dict(a=4.45, y0=.19, y1=.89, r0=.08, rm=.31, r1=.11, tw=1.10, w=.096, bone=1),
    dict(a=1.35, y0=.12, y1=.56, r0=.10, rm=.36, r1=.34, tw=.65, w=.090, bone=0),
    dict(a=3.45, y0=.11, y1=.47, r0=.10, rm=.35, r1=.38, tw=.60, w=.084, bone=0),
    dict(a=5.45, y0=.12, y1=.60, r0=.10, rm=.37, r1=.32, tw=.65, w=.090, bone=0),
    dict(a=6.40, y0=.08, y1=.33, r0=.10, rm=.31, r1=.38, tw=.45, w=.066, bone=0),
    dict(a=2.30, y0=.08, y1=.30, r0=.10, rm=.31, r1=.37, tw=.45, w=.062, bone=0),
    dict(a=4.40, y0=.08, y1=.35, r0=.10, rm=.31, r1=.38, tw=.45, w=.066, bone=0),
]
NS = 30
def curve(T, t):
    r = (1-t)**2*T['r0'] + 2*t*(1-t)*T['rm']*1.15 + t*t*T['r1']
    y = T['y0'] + (T['y1']-T['y0'])*(t**1.05); a = T['a'] + T['tw']*t
    return np.stack([r*np.cos(a), y, r*np.sin(a)], -1)
def mainc(t):
    e = t**1.6
    return np.stack([.055*np.sin(t*4.4)*e*1.2, MAIN['y0']+(MAIN['y1']-MAIN['y0'])*t, .05*np.sin(t*4.4+1.9)*e], -1)
def thick(t, w): return w*(1-t**1.35)**.95*(.80+.30*np.sin(np.pi*np.clip(t*1.5+.12, 0, 1))) + .0085
def mthick(t): return MAIN['w']*(1-t**.95)**.92*(1+.16*np.sin(np.pi*np.clip(t*2.2, 0, 1)))+.0085
ts = np.linspace(0, 1, NS+1)
CH = [(mainc(ts), mthick(ts))] + [(curve(T, ts), thick(ts, T['w'])) for T in TONGUES]
def dists(p):
    """signed distance to every tongue and how far along it (0 root, 1 tip)"""
    D = np.zeros((len(CH), len(p))); S = np.zeros_like(D)
    for i, (c, r) in enumerate(CH):
        best = np.full(len(p), 9e9); bt = np.zeros(len(p))
        for k in range(NS):
            a, b = c[k], c[k+1]; ab = b-a; h = np.clip((p-a)@ab/(ab@ab), 0, 1)
            q = p-(a+h[:, None]*ab); rr = r[k]+(r[k+1]-r[k])*h
            if i == 0:   # three soft ridges wind up the middle flame
                y = p[:, 1]; an = np.arctan2(q[:, 2], q[:, 0]); g = np.clip((y-.35)/.3, 0, 1); g = g*g*(3-2*g)
                rr = rr*(1+.13*g*np.cos(3*an-7.5*y))
            d = np.sqrt((q*q).sum(1))-rr; m = d < best; best[m] = d[m]; bt[m] = (k+h[m])/NS
        D[i] = best; S[i] = bt
    return D, S
K = .012
def field(p):
    D, S = dists(p); m = D.min(0); return m-K*np.log(np.exp(-(D-m)/K).sum(0)), D, S
def grad(p, e=.002):
    g = np.stack([field(p+e*np.eye(3)[a])[0]-field(p-e*np.eye(3)[a])[0] for a in range(3)], 1)
    return g/np.maximum(np.linalg.norm(g, axis=1, keepdims=True), 1e-9)
def nets(cell):
    """surface nets, then every point is pulled on to the true surface"""
    lo = np.array([-.52, -.16, -.52]); n = np.ceil((np.array([.52, 1.12, .52])-lo)/cell).astype(int)+1
    G = np.stack(np.meshgrid(*[lo[i]+cell*np.arange(n[i]) for i in range(3)], indexing='ij'), -1).reshape(-1, 3)
    F = np.concatenate([field(G[i:i+60000])[0] for i in range(0, len(G), 60000)]).reshape(n)
    s = F < 0
    c = [s[(slice(1,None) if x else slice(None,-1)), (slice(1,None) if y else slice(None,-1)), (slice(1,None) if z else slice(None,-1))] for x in (0,1) for y in (0,1) for z in (0,1)]
    cnt = sum(k.astype(int) for k in c); act = (cnt > 0)&(cnt < 8); idx = np.full(act.shape, -1); idx[act] = np.arange(act.sum())
    A = np.argwhere(act); P = np.zeros((len(A), 3)); W = np.zeros(len(A))
    for ax in range(3):
        for u in (0,1):
            for v in (0,1):
                o = np.zeros(3, int); o[(ax+1)%3] = u; o[(ax+2)%3] = v; e = np.zeros(3, int); e[ax] = 1
                a = F[tuple((A+o).T)]; b = F[tuple((A+o+e).T)]; m = (a < 0) != (b < 0); t = np.where(m, a/np.where(m, a-b, 1), 0)
                P += (A+o+t[:, None]*e)*m[:, None]; W += m
    V = lo+cell*P/W[:, None]; T = []
    for ax in range(3):
        e = np.zeros(3, int); e[ax] = 1; u = np.zeros(3, int); u[(ax+1)%3] = 1; v = np.zeros(3, int); v[(ax+2)%3] = 1
        I = np.argwhere(s[tuple(slice(None,-1) if k == ax else slice(1,-1) for k in range(3))] != s[tuple(slice(1,None) if k == ax else slice(1,-1) for k in range(3))])
        I = I+np.array([0 if k == ax else 1 for k in range(3)]); f = s[tuple(I.T)]
        q = np.stack([idx[tuple((I-u-v).T)], idx[tuple((I-v).T)], idx[tuple(I.T)], idx[tuple((I-u).T)]], 1); q[~f] = q[~f][:, ::-1]
        T += [q[:, [0,1,2]], q[:, [0,2,3]]]
    T = np.concatenate(T)
    for _ in range(4): V = V-grad(V)*np.clip(field(V)[0], -cell, cell)[:, None]*.9
    return V, T

def biggest(V, T):
    """drop the crumbs that thin tips can leave next to the skin"""
    g = np.arange(len(V))
    while True:
        m = np.minimum.reduce([g[T[:, 0]], g[T[:, 1]], g[T[:, 2]]]); h = g.copy()
        for k in range(3): np.minimum.at(h, T[:, k], m)
        h = h[h]
        if (h == g).all(): break
        g = h
    v, c = np.unique(g[T[:, 0]], return_counts=True); T = T[g[T[:, 0]] == v[c.argmax()]]; u, inv = np.unique(T, return_inverse=True)
    return V[u], inv.reshape(-1, 3)
def simplify(V, T, n):
    import subprocess, tempfile, os
    d = tempfile.mkdtemp(); a, b = d+'/a.bin', d+'/b.bin'; here = os.path.dirname(os.path.abspath(__file__))
    open(a, 'wb').write(np.array([len(V), T.size], np.uint32).tobytes()+V.astype(np.float32).tobytes()+T.astype(np.uint32).tobytes())
    print(subprocess.run(['node', here+'/simplify.mjs', a, b, str(n)], check=True, capture_output=True, text=True).stdout.strip())
    T = np.fromfile(b, np.uint32).reshape(-1, 3); u, inv = np.unique(T, return_inverse=True); return V[u], inv.reshape(-1, 3)

def shape(fn, cell=.0145, tris=7000):
    V, T = biggest(*nets(cell)); V, T = simplify(V, T, tris); N = grad(V); D, S = field(V)[1:]
    W = np.exp(-(D-D.min(0))/.022); W /= W.sum(0)                      # which tongue each point belongs to
    out = np.zeros((len(CH), len(V), 3))
    for i, (c, r) in enumerate(CH):
        for k in (0, 2): out[i, :, k] = np.interp(S[i], ts, c[:, k])
    out /= np.maximum(np.linalg.norm(out, axis=2, keepdims=True), 1e-6)
    ridge = ((W[1:, :, None]*out[1:]).sum(0)*N).sum(1)                 # the outer ridge of a tongue is hotter than its sides
    crease = 1-field(V+N*.05)[0]/.05                                   # light from inside shows in the gaps between tongues
    under = np.clip(-N[:, 1]-.15, 0, 1)**1.2                           # the underside turns darker, so the belly looks round
    heat = np.clip(.97-1.02*(W*S).sum(0)**.85+.16*ridge+.5*crease-.42*under, 0, 1)
    lo, hi = V[:, 1].min(), V[:, 1].max(); s = 1/(hi-lo)               # 1.0 tall, standing on y = 0
    np.savez_compressed(fn, V=(V-[0, lo, 0])*s, T=T, N=N, heat=heat, W=W, S=S,
        joints=np.array([[(np.array([np.interp(t, ts, CH[i+1][0][:, k]) for k in range(3)])-[0, lo, 0])*s for t in (0, .38, .72)] for i in range(len(TONGUES))]),
        angle=np.array([T_['a'] for T_ in TONGUES]), parent=np.array([T_['bone'] for T_ in TONGUES]))
    print(len(V), 'points', len(T), 'triangles')
if __name__ == '__main__':
    import sys; shape(sys.argv[1])
