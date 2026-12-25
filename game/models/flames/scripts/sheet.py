"""python3 sheet.py glb out.png 'clip:frac,..' 'az,height;..' [f]"""
import sys, subprocess, numpy as np, ras, math, tempfile, os
glb, out, ms, vs = sys.argv[1:5]; f = float(sys.argv[5]) if len(sys.argv) > 5 else 2.6
t = tempfile.mktemp(); subprocess.run(['node', os.path.dirname(os.path.abspath(__file__))+'/posed.mjs', glb, t]+ms.split(','), check=True)
b = open(t, 'rb').read(); n = np.frombuffer(b, np.uint32, 1)[0]; L = np.frombuffer(b, np.uint32, n, 4); o = 4+4*n; rows = []
S = lambda c: np.where(c <= .0031308, c*12.92, 1.055*np.clip(c, 1e-9, None)**(1/2.4)-.055)
fr = []
for l in L: a = np.frombuffer(b, np.float32, l, o).reshape(-1, 6); o += 4*l; fr.append(a)
for v in vs.split(';'):
    a, h = map(float, v.split(',')); rows.append([ras.view(x[:, :3], np.arange(len(x)).reshape(-1, 3), S(x[:, 3:]), (2.6*math.sin(a), h, 2.6*math.cos(a)), tgt=(0, .6, 0), f=f, W=220, H=300) for x in fr])
ras.sheet(rows, out)
