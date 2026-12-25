#!/usr/bin/env python3
"""Baut aus EINER gemalten Hand ein weiches Netz (ref/hand-weich.webp + .json) für kthandweich.js.
   python3 netz.py "<KT Handblatt Gemini Q Posen 22-12.png>" ../../ref/hand-weich
Quelle: Haltung oben rechts auf Blatt Q (Marvins Gemini, Herkunft in ref/LIES-MICH.txt). Zahlen unten sind Bildpunkte dieses Blatts."""
import sys, json
import numpy as np
from PIL import Image
from scipy import ndimage as nd

SRC, OUT = sys.argv[1], sys.argv[2]
X0, Y0, X1, Y1, F = 586, 40, 920, 426, 2            # Ausschnitt und Vergrößerung der Textur
STEP = 5                                             # Maschenweite des Netzes
# Gelenke auf der Mittellinie: Daumen (Sattelgelenk, Grund, End, Kuppe), dann Zeige- bis kleiner Finger (Knöchel, Mittel, End, Kuppe)
J = [[[728, 388], [668, 318], [639, 276], [599, 233]], [[738, 250], [716, 148], [704, 106], [697, 76]], [[795, 248], [783, 136], [774, 88], [771, 51]],
     [[838, 253], [836, 156], [836, 111], [834, 73]], [[868, 258], [886, 205], [896, 172], [904, 138]]]

im = Image.open(SRC).convert('RGB').crop((X0, Y0, X1, Y1))
big = np.asarray(im.resize((im.width * F, im.height * F), Image.LANCZOS)).astype(float)
# Hintergrund ist Weiß: von außen füllen, Kante aus der dunklen Kontur zurückrechnen
white = big.min(2) > 236
lab, _ = nd.label(white); rand = np.unique(np.concatenate([lab[0], lab[:, 0], lab[:, -1]])); aussen = np.isin(lab, rand[rand > 0])
nah = nd.binary_dilation(aussen, iterations=int(2.5 * F))
OL = np.array([98., 48., 40.])
a = np.ones(aussen.shape); a[aussen] = 0
k = np.clip((255 - big[..., 2]) / (255 - 70.), 0, 1); m = nah & ~aussen; a[m] = k[m]
rgb = big.copy(); rgb[aussen] = OL
teil = m & (a < 0.97); rgb[teil] = np.clip((big[teil] - 255 * (1 - a[teil][:, None])) / np.maximum(a[teil][:, None], .15), 0, 255)
rgb[m & (a < 0.5)] = OL
# Farbe unter die durchsichtige Kante ziehen, damit Zwischenstufen beim Verkleinern nicht hell werden
idx = nd.distance_transform_edt(a < 0.5, return_distances=False, return_indices=True); leer = a < 0.5; rgb[leer] = rgb[idx[0][leer], idx[1][leer]]
# Ärmel weg: die Hand läuft vorher aus, darunter Hautton statt Schwarz
Image.fromarray(np.dstack([rgb, a * 255]).round().clip(0, 255).astype('uint8'), 'RGBA').save(OUT + '.webp', quality=92, alpha_quality=95, method=6, exact=True)

# ---- Netz ----
mask = nd.zoom(a, 1 / F, order=1) > 0.05
H, W = mask.shape; dist, near = nd.distance_transform_edt(~mask, return_indices=True)
nx, ny = W // STEP + 2, H // STEP + 2
def seg_u(p, Q):
    """Lage entlang der Gliederkette (0 Knöchel, 1, 2, 3 Kuppe) und Abstand zur Mittellinie"""
    best = (1e9, 0)
    for s in range(3):
        A, B = np.array(Q[s], float), np.array(Q[s + 1], float); d = B - A; t = np.dot(p - A, d) / np.dot(d, d)
        t2 = max(0, t) if s else t; t2 = min(1, t2) if s < 2 else t2
        q = A + d * t2; e = np.hypot(*(p - q))
        if s == 0 and t < 0: e = np.hypot(*(p - A)) 
        if e < best[0]: best = (e, s + t2)
    return best[1], best[0]
VX, VI, lab0 = [], {}, []
def wo(gx, gy):
    x, y = gx * STEP, gy * STEP; xi, yi = min(max(x, 0), W - 1), min(max(y, 0), H - 1)
    n = near[:, yi, xi]; return x, y, dist[yi, xi] + np.hypot(x - xi, y - yi), np.array([n[1] + X0, n[0] + Y0], float)
def marke(p):
    us = [seg_u(p, Q) for Q in J]
    # Daumenlücke: Linie vom Grund der Lücke (692, 302) nach oben
    if p[1] < 303 and p[0] < 692 - (302 - p[1]) * 0.2: return 0
    if p[1] >= 303 and us[0][0] > 0.55 and us[0][1] < 26: return 0
    f = min(range(1, 5), key=lambda i: us[i][1]); u = us[f][0]
    return f if u > 0.12 else -1
tri = []
def vid(gx, gy):
    k = (gx, gy)
    if k not in VI:
        x, y, d, p = wo(gx, gy); VI[k] = len(VX); VX.append([x, y]); lab0.append(marke(p))
    return VI[k]
for gy in range(ny - 1):
    for gx in range(nx - 1):
        x, y = gx * STEP, gy * STEP; z = mask[max(0, y - 1):y + STEP + 2, max(0, x - 1):x + STEP + 2]
        if z.size == 0 or not z.any(): continue
        q = [vid(gx, gy), vid(gx + 1, gy), vid(gx, gy + 1), vid(gx + 1, gy + 1)]
        L = {lab0[i] for i in q if lab0[i] >= 0}
        tri.append((q[0], q[2], q[1], tuple(L), z.mean())); tri.append((q[1], q[2], q[3], tuple(L), z.mean()))
VX = np.array(VX, float); lab0 = np.array(lab0)
# Auch Maschen, die eine Lücke zwischen zwei Fingern überspannen, bleiben drin: ihre Mitte ist durchsichtig. Weggelassen fehlte dort ein Stück Fingerkontur (Kerbe, 25.12.)
T = [t[:3] for t in tri]
N = len(VX); W5 = np.zeros((N, 6))
for i, l in enumerate(lab0): W5[i, l if l >= 0 else 5] = 1
import collections
NB = collections.defaultdict(set)
for t in T:
    for i in range(3): NB[t[i]].update((t[(i + 1) % 3], t[(i + 2) % 3]))
rows = [np.array(sorted(NB[i]) or [i]) for i in range(N)]
for _ in range(26):
    W5 = 0.4 * W5 + 0.6 * np.array([W5[r].mean(0) for r in rows])
W5[W5 < 0.004] = 0; W5 /= W5.sum(1, keepdims=True)
used = sorted({i for t in T for i in t}); re = {o: n for n, o in enumerate(used)}
# Zeichenfolge: Daumen zuerst (liegt unter der Hand), dann der Rest
dom = W5.argmax(1); O = {0: 0, 5: 1, 4: 2, 3: 3, 1: 4, 2: 5}
T.sort(key=lambda t: min(O[dom[i]] for i in t))
wt = []
for i in used:
    k = [f for f in range(5) if W5[i, f] > 0]; k = sorted(k, key=lambda f: -W5[i, f])[:3]; r = []
    for f in k: r += [f, int(round(W5[i, f] * 250))]
    wt.append(r)
json.dump({'v': 1, 'x0': X0, 'y0': Y0, 'w': X1 - X0, 'h': Y1 - Y0, 'j': J, 'p': [int(v) for i in used for v in VX[i]], 'b': wt, 't': [re[i] for t in T for i in t]}, open(OUT + '.json', 'w'), separators=(',', ':'))
print(len(used), 'Punkte', len(T), 'Dreiecke')
if len(sys.argv) > 3:
    c = np.array([[230, 60, 60], [60, 180, 60], [60, 60, 230], [230, 200, 40], [200, 60, 220], [120, 120, 120]]); S = 3
    from PIL import ImageDraw
    P = Image.new('RGB', (W * S, H * S), 'white'); d = ImageDraw.Draw(P)
    for t in T: d.polygon([tuple(VX[i] * S) for i in t], fill=tuple(int(v) for v in (W5[list(t)].mean(0) @ c)), outline=(255, 255, 255))
    P.save(sys.argv[3])
