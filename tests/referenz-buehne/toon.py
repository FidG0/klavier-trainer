"""Toon-Fassung eines Handblatts (20.12.2026, Marvin 18.12.: Hand etwas mehr toon): kantenerhaltend geglättet, Helligkeit in 3 Tonstufen,
Falten und Fingerspalten als warme Tuschelinien, dünne Kontur innen an der Silhouette, Reste des Blattgrunds zwischen den Fingern weg.
Form, Kuppen und Knöchel bleiben, das json des Quellblatts gilt unverändert. Aufruf (so gebaut):
python3 toon.py ../../ref/haende-m.webp /tmp/haende-t keep=0.18 ink=0.45 sr=22 it=3 lv=0.3,0.6   (danach PNG als WebP 85 nach ref/haende-t.webp)
Nur numpy und Pillow."""
# Toon-Fassung eines Handblatts: glatte Flächen, 3 Tonstufen, dünne warme Kontur, Falten als kurze Tuschelinien
import sys, numpy as np
from PIL import Image
class nd:
    @staticmethod
    def gaussian_filter(x, sg):
        x = np.asarray(x, np.float32); r = max(1, int(3 * sg + 0.5)); k = np.exp(-np.arange(-r, r + 1) ** 2 / (2 * sg * sg)); k /= k.sum()
        p = np.pad(x, r, mode='edge'); y = sum(k[i] * p[i:i + x.shape[0], r:r + x.shape[1]] for i in range(2 * r + 1)) if False else None
        p = np.pad(x, ((r, r), (0, 0)), mode='edge'); y = sum(k[i] * p[i:i + x.shape[0]] for i in range(2 * r + 1))
        p = np.pad(y, ((0, 0), (r, r)), mode='edge'); return sum(k[i] * p[:, i:i + x.shape[1]] for i in range(2 * r + 1))
SRC, OUT = sys.argv[1], sys.argv[2]
P = dict(gd=0.10, ow=1.4, bs=4.5, ss=3.0, sr=16.0, it=2, lv=(0.38, 0.62), bw=0.035, keep=0.30, ink=0.55, ol=1.0, olc=(92, 44, 34))
for a in sys.argv[3:]:
    k, v = a.split('='); P[k] = tuple(float(x) for x in v.split(',')) if ',' in v else float(v)
im = np.array(Image.open(SRC).convert('RGBA')).astype(np.float32)
rgb, A = im[..., :3], im[..., 3] / 255.0
# weißliche Reste des Blattgrunds zwischen den Fingern weg
mn = rgb.min(-1); mxc = rgb.max(-1)
wh = (mn > 190) & ((mxc - mn) < 48)
# nur Reste, die mit dem Grund verbunden sind (Lichter auf den Nägeln bleiben)
reach = A < 0.35
for _ in range(40):
    g = np.zeros_like(reach); g[1:] |= reach[:-1]; g[:-1] |= reach[1:]; g[:, 1:] |= reach[:, :-1]; g[:, :-1] |= reach[:, 1:]
    nr = reach | (g & wh)
    if (nr == reach).all(): break
    reach = nr
dkd = nd.gaussian_filter((rgb.mean(-1) < 150).astype(np.float32), 2.5)
A0 = A.copy()
gapw = wh & (((dkd > P['gd']) & ~reach) | (reach & (A0 >= 0.9)))   # Spalten zwischen anliegenden Fingern: dunkle Tusche statt Loch (sonst scheinen Tastensplitter durch)
wh = (reach & wh & (A0 < 0.9)) | ((rgb[..., 2] >= rgb[..., 0] - 6) & (mn > 120))
A = np.where(wh, 0, A); A = np.minimum(A, np.clip(1.6 - nd.gaussian_filter(wh.astype(np.float32), 0.8) * 3, 0, 1))
# Löcher in der Hand (Spalt zwischen anliegenden Fingern, im Blatt durchsichtig): als dunkler Spalt füllen, sonst scheinen Tastensplitter durch
lowA = A < 0.5
out_ = np.zeros_like(lowA); out_[0, :] = lowA[0, :]; out_[-1, :] = lowA[-1, :]; out_[:, 0] = lowA[:, 0]; out_[:, -1] = lowA[:, -1]
for _ in range(2000):
    g = out_.copy(); g[1:] |= out_[:-1]; g[:-1] |= out_[1:]; g[:, 1:] |= out_[:, :-1]; g[:, :-1] |= out_[:, 1:]
    g &= lowA
    if (g == out_).all(): break
    out_ = g
hole = lowA & ~out_
holeS = nd.gaussian_filter(hole.astype(np.float32), 0.8)
A = np.maximum(A, np.clip(holeS * 2.5, 0, 1))
rgb = np.where(hole[..., None], np.array([70, 34, 28], np.float32), rgb)
m = A > 0.02
def bil(x, ss, sr, R=4):
    out = np.zeros_like(x); wsum = np.zeros(x.shape[:2], np.float32)
    L = x.mean(-1)
    for dy in range(-R, R + 1):
        for dx in range(-R, R + 1):
            ws = np.exp(-(dx * dx + dy * dy) / (2 * ss * ss))
            sh = np.roll(np.roll(x, dy, 0), dx, 1); sl = np.roll(np.roll(L, dy, 0), dx, 1); sa = np.roll(np.roll(A, dy, 0), dx, 1)
            w = ws * np.exp(-((sl - L) ** 2) / (2 * sr * sr)) * (sa > 0.5)
            out += sh * w[..., None]; wsum += w
    return np.where(wsum[..., None] > 1e-4, out / np.maximum(wsum, 1e-4)[..., None], x)
s = rgb.copy()
for _ in range(int(P['it'])): s = bil(s, P['ss'], P['sr'])
Y = (0.299 * s[..., 0] + 0.587 * s[..., 1] + 0.114 * s[..., 2])
# Form-Schatten: grobe Helligkeit, in Stufen
hand = A > 0.6
Yb = nd.gaussian_filter(np.where(hand, Y, 0), P['bs']) / np.maximum(nd.gaussian_filter(hand.astype(np.float32), P['bs']), 1e-3)
lo, hi = np.percentile(Yb[hand], 3), np.percentile(Yb[hand], 97)
t = np.clip((Yb - lo) / (hi - lo), 0, 1)
def st(x, e, w): return np.clip((x - e + w) / (2 * w), 0, 1)
q = 0.0 + 0.5 * st(t, P['lv'][0], P['bw']) + 0.5 * st(t, P['lv'][1], P['bw'])   # 0, .5, 1
tq = q * (1 - P['keep']) + t * P['keep']
Ynew = lo + tq * (hi - lo) * 0.92 + (hi - lo) * 0.06
ratio = Ynew / np.maximum(Y, 1)
col = np.clip(s * ratio[..., None], 0, 255)
# Schattenstufe etwas wärmer und satter (Toon)
sh = (1 - q)[..., None]
col = col * (1 - 0.10 * sh) + np.array([150, 60, 50]) * 0.10 * sh
# Tuschelinien aus dunklen schmalen Linien des Originals (Fingerspalten, Gelenkfalten)
Yo = rgb.mean(-1)
dk = nd.gaussian_filter(Yo, 2.5) - Yo
ink = np.clip((dk - 7) / 14, 0, 1) * hand
ink = nd.gaussian_filter(ink, 0.6)
col = col * (1 - P['ink'] * ink[..., None]) + np.array(P['olc']) * P['ink'] * ink[..., None]
# Kontur innen an der Silhouette
er = nd.gaussian_filter((A > 0.5).astype(np.float32), P['ow'])
edge = np.clip((0.92 - er) * 3.0, 0, 1) * np.clip(A * 1.5, 0, 1)
col = col * (1 - P['ol'] * edge[..., None]) + np.array(P['olc']) * P['ol'] * edge[..., None]
gw = nd.gaussian_filter(gapw.astype(np.float32), 0.7)
col = col * (1 - gw[..., None]) + np.array(P['olc']) * 0.8 * gw[..., None]
hk = np.clip(holeS * 1.6, 0, 1)[..., None]
col = col * (1 - hk) + np.array([58, 28, 24]) * hk
out = np.dstack([np.clip(col, 0, 255), A * 255]).astype(np.uint8)
out[~m] = 0
np.save(OUT + '_hole.npy', hole)
Image.fromarray(out, 'RGBA').save(OUT + '.png')
bg = Image.new('RGBA', (out.shape[1], out.shape[0]), (40, 30, 40, 255)); bg.alpha_composite(Image.fromarray(out, 'RGBA'))
bg.convert('RGB').resize((out.shape[1] * 2, out.shape[0] * 2), Image.LANCZOS).save(OUT + '_vor.png')
