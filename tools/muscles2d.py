# Proyecta los músculos de BodyParts3D (frente y espalda) a trazos SVG para el mapa de miotomas.
import os, sys, json, numpy as np, cv2, trimesh, fast_simplification as fs
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from muscles_def import M, FILL
SRC = os.environ.get('MUS_DIR', '/home/claude/dl/mus')
OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'js')
c = np.array([0, -60.0, 1150.0]); S = 10; W, H = 700, 1680
def tf(v): return np.stack([v[:, 0]-c[0], v[:, 2]-c[2], -(v[:, 1]-c[1])], 1)/10
def load(i):
    m = trimesh.load(os.path.join(SRC, (f'FMA{i}' if isinstance(i, int) else i)+'.stl'))
    if len(m.faces) > 2500:
        v, f = fs.simplify(m.vertices.astype(np.float32), m.faces.astype(np.int64), target_reduction=1-2500/len(m.faces))
        m = trimesh.Trimesh(v, f, process=False)
    return tf(m.vertices), m.faces
parts = [(k+1, ids) for k, (mid, ids, *_) in enumerate(M)] + [(200+k, ids) for k, (_, ids) in enumerate(FILL)]
Vs, Fs, Ls = [], [], []; off = 0
for lab, ids in parts:
    for i in ids:
        v, f = load(i)
        for mir in (1, -1):
            vv = v*np.array([mir, 1, 1]); Vs.append(vv); Fs.append(f+off); Ls.append(np.full(len(f), lab)); off += len(vv)
V = np.vstack(Vs); F = np.vstack(Fs); L = np.concatenate(Ls)
print('faces', len(F), 'x range', V[:, 0].min().round(1), V[:, 0].max().round(1), 'y', V[:, 1].min().round(1), V[:, 1].max().round(1))
VX = lambda px: 480+(px/S-35)*4.5
VY = lambda py: 18+(49.2-(51-py/S))*4.5
def fmt(pts): return 'M'+' L'.join(f'{VX(a):.1f} {VY(b):.1f}' for a, b in pts)
# piel: para descartar músculos profundos que se verían por huecos (p. ej. los erectores desde adelante)
sk = trimesh.load(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '.fonts-local', 'skin.glb'), force='mesh')
SV, SF = np.asarray(sk.vertices), np.asarray(sk.faces)
DEPTH = 9  # cm por debajo de la piel: solo descarta lo que está del otro lado del cuerpo
shapes = {}; labels = {}
for side in 'fb':
    sg = 1 if side == 'f' else -1
    img = np.zeros((H, W), np.uint8)
    P = np.stack([(V[:, 0]*sg+35)*S, (51-V[:, 1])*S], 1).astype(np.int32)
    order = np.argsort((V[:, 2]*sg)[F].mean(1))
    zb = np.full((H, W), -1e9, np.float32); fz = (V[:, 2]*sg)[F].mean(1)
    for fi in order:
        cv2.fillConvexPoly(img, P[F[fi]], int(L[fi])); cv2.fillConvexPoly(zb, P[F[fi]], float(fz[fi]))
    zs = np.full((H, W), -1e9, np.float32); PS = np.stack([(SV[:, 0]*sg+35)*S, (51-SV[:, 1])*S], 1).astype(np.int32); sz = (SV[:, 2]*sg)[SF].mean(1)
    for fi in np.argsort(sz): cv2.fillConvexPoly(zs, PS[SF[fi]], float(sz[fi]))
    img[(zb < zs-DEPTH) & (zs > -1e8)] = 0
    cv2.imwrite(f'/tmp/mus_{side}.png', img)
    out = {}; lb = {}
    for k in range(1, len(M)+1):
        mk = (img == k).astype(np.uint8)*255
        mk = cv2.morphologyEx(mk, cv2.MORPH_OPEN, np.ones((3, 3), np.uint8))
        cs, _ = cv2.findContours(mk, cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_NONE)
        cs = [cc for cc in cs if cv2.contourArea(cc) >= 60]
        if not cs: continue
        d = ''.join(fmt(cv2.approxPolyDP(cc, 1.0, True)[:, 0, :])+'Z' for cc in cs)
        # fibras: líneas paralelas al eje largo de cada parte visible
        fib = []
        for cc in cs:
            one = np.zeros_like(mk); cv2.drawContours(one, [cc], -1, 255, -1)
            ero = cv2.erode(one, np.ones((5, 5), np.uint8))
            ys, xs = np.nonzero(ero)
            if len(xs) < 80: continue
            pts = np.stack([xs, ys], 1).astype(np.float32); mu = pts.mean(0)
            _, _, vt = np.linalg.svd(pts-mu, full_matrices=False); ax, pr = vt[0], vt[1]
            t = (pts-mu)@pr; u = (pts-mu)@ax
            for o in np.arange(t.min()+5, t.max()-2, 11):
                ss = np.arange(u.min()-2, u.max()+2, 1.0)
                q = mu+np.outer(ss, ax)+o*pr; qi = np.round(q).astype(int)
                ok = (qi[:, 0] >= 0) & (qi[:, 0] < W) & (qi[:, 1] >= 0) & (qi[:, 1] < H)
                inside = np.zeros(len(ss), bool); inside[ok] = ero[qi[ok, 1], qi[ok, 0]] > 0
                run = None
                for j, b in enumerate(list(inside)+[False]):
                    if b and run is None: run = j
                    if not b and run is not None:
                        if j-run > 12: fib.append(fmt([q[run], q[j-1]]))
                        run = None
        out[M[k-1][0]] = {'d': d, 'f': ''.join(fib)}
        big = max(cs, key=cv2.contourArea); one = np.zeros_like(mk); cv2.drawContours(one, [big], -1, 255, -1)
        dt = cv2.distanceTransform(one, cv2.DIST_L2, 5); yy, xx = np.unravel_index(dt.argmax(), dt.shape)
        lb[M[k-1][0]] = [round(VX(xx), 1), round(VY(yy), 1)]
    shapes[side] = out; labels[side] = lb
    print(side, len(out), 'músculos visibles')
info = [{'id': m[0], 'name': {'es': m[2], 'en': m[3]}, 'roots': m[4], 'primary': m[5], 'nerve': {'es': m[6], 'en': m[7]},
         'action': {'es': m[8], 'en': m[9]}, 'test': {'es': m[10], 'en': m[11]}} for m in M]
hdr = '// Generado por tools/muscles2d.py a partir de BodyParts3D (CC BY-SA 2.1 JP). No editar a mano.\n'
open(os.path.join(OUT, 'muscle-data.js'), 'w').write(hdr+'export const MUSCLES = '+json.dumps(info, ensure_ascii=False, indent=0)+';\nexport const MUS_SHAPES = '+json.dumps(shapes, separators=(',', ':'))+';\nexport const MUS_LBL = '+json.dumps(labels, separators=(',', ':'))+';\n')
