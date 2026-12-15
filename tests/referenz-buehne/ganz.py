"""Ganze Hände (15.12.2026, Hand D): ungeschnittene Hände aus Marvins Handblatt („KT Handblatt Marvin 15-12 groß glatt.png“, im Gehirn
unter 50 Medien/Referenzbilder/Klavier Trainer). Das Blatt selbst kommt nicht ins Repo, nur die ausgeschnittenen Hände im Sammelbild.

Warum: Bei den Hände-Teilen (B, C) ist der Krallen-Fächer ins Bild gemalt, und die Lücken zwischen den geschnittenen Fingern zeigen
dunkle Reste. Die ganze Hand behält Marvins Form (enge, gebeugte Finger, Rippenbündchen); die App wählt je nach Griffweite eine von vier Stellungen.

Aufruf: py ganz.py <Handblatt.png> <ausgabe-präfix, z.B. ../../ref/haende-d>
Ergebnis: <präfix>.webp (Farbe), <präfix>-rand.webp (Lichtsaum), <präfix>-schein.webp (Schein, halbe Größe), <präfix>.json
"""
import sys, json, numpy as np
from PIL import Image, ImageFilter
from scipy import ndimage as nd

SRC, OUT = sys.argv[1], sys.argv[2]
im = np.array(Image.open(SRC).convert('RGB')).astype(np.float32)
H, W, _ = im.shape
bg = np.median(im[:20, :20].reshape(-1, 3), 0)          # Blattgrund (fast schwarz, gleichmäßig)
d = np.sqrt(((im - bg) ** 2).sum(-1))
m = nd.binary_opening(d > 7, iterations=1)
# nur kleine Löcher füllen: große eingeschlossene Flächen zwischen den Fingern sind Blattgrund und bleiben durchsichtig
hl, hn_ = nd.label(~m); hs = nd.sum(~m, hl, range(1, hn_ + 1))
for i, v in enumerate(hs):
    if v < 300: m[hl == i + 1] = True
lab, n = nd.label(m); sz = nd.sum(m, lab, range(1, n + 1))
hands = {}
def mk_soft(mk): return np.clip(nd.gaussian_filter(nd.binary_dilation(mk, iterations=1).astype(np.float32), 0.7) * 1.4, 0, 1)
for l in [i + 1 for i in np.argsort(sz)[::-1][:4]]:
    mk = lab == l; ys, xs = np.where(mk)
    y0, y1, x0, x1 = ys.min(), ys.max(), xs.min(), xs.max()
    a = np.clip((d - 5) / 10, 0, 1) * nd.binary_dilation(mk, iterations=2)
    a = np.where(nd.binary_erosion(mk, iterations=2), 1.0, a) * mk_soft(mk)
    rgb = np.where(a[..., None] > 0.02, (im - bg * (1 - a[..., None])) / np.maximum(a[..., None], 0.02), 0)
    sl = (slice(max(0, y0 - 4), y1 + 5), slice(max(0, x0 - 4), x1 + 5))
    key = ('o' if (y0 + y1) / 2 < H / 2 else 'u') + ('l' if (x0 + x1) / 2 < W / 2 else 'r')
    hands[key] = np.dstack([np.clip(rgb, 0, 255), a * 255])[sl]

# Stellungen (rechte Hand, Bildpunkte im Ausschnitt): Kuppen Daumen..kleiner Finger, Handgelenk (Mitte Oberkante Bündchen)
# n normal (oben links), e eng/hoch (oben rechts), w weit mit abgespreiztem Daumen und kleinem Finger (unten links), k gekrümmt (unten rechts)
POS = {
    'n': ('ol', [[25, 125], [100, 45], [165, 15], [225, 40], [280, 85]], [178, 375]),
    'e': ('or', [[25, 125], [85, 30], [155, 15], [215, 35], [285, 85]], [178, 383]),
    'w': ('ul', [[15, 155], [135, 45], [195, 15], [255, 45], [370, 115]], None),
    'k': ('ur', [[25, 130], [80, 40], [150, 15], [215, 35], [290, 95]], None),
}
# Bündchen aus der Normalhand für die unteren Hände (dort schneidet das Blatt am Handgelenk ab)
hn = hands['ol']; cuff = hn[368:, 96:264]
cuff = cuff[: np.where(cuff[..., 3].max(1) > 20)[0].max() + 1]
def add_cuff(h):
    al = h[..., 3]; rows = np.where(al.max(1) > 128)[0]; yb = rows.max()
    xs = np.where(al[yb - 2] > 128)[0]; w0 = xs.max() - xs.min() + 1; cx = (xs.max() + xs.min()) / 2
    cw = int(round(w0 * 1.14)); ch = cuff.shape[0]
    c = np.array(Image.fromarray(cuff.astype(np.uint8)).resize((cw, ch), Image.LANCZOS)).astype(np.float32)
    top = yb - 8; Hn = max(h.shape[0], top + ch); out = np.zeros((Hn, h.shape[1] + 20, 4), np.float32); out[:h.shape[0], :h.shape[1]] = h
    x0 = int(round(cx - cw / 2)); ca = c[..., 3:] / 255
    reg = out[top:top + ch, x0:x0 + cw]; reg[..., :3] = c[..., :3] * ca + reg[..., :3] * (1 - ca); reg[..., 3:] = 255 * (ca + reg[..., 3:] / 255 * (1 - ca))
    return out, [float(cx), float(top + 3)]
cells, meta = [], {}
X = 0; GAP = 6
for k, (src, tips, wr) in POS.items():
    h = hands[src]
    if wr is None: h, wr = add_cuff(h)
    cells.append((k, h, X)); meta[k] = {'x': X, 'y': 0, 'w': h.shape[1], 'h': h.shape[0], 'tips': tips, 'wrist': wr}
    X += h.shape[1] + GAP
AH = max(c[1].shape[0] for c in cells)
atlas = np.zeros((AH, X, 4), np.float32)
for k, h, x in cells: atlas[:h.shape[0], x:x + h.shape[1]] = h
A = atlas[..., 3] / 255
col = Image.fromarray(atlas.astype(np.uint8), 'RGBA')
# Lichtsaum wie auf der Referenz (Thema 3): kräftige Kante, nach innen weich auslaufend
er = nd.grey_erosion(A, size=(5, 5))
edge = np.clip(A - er, 0, 1)
edge = np.array(Image.fromarray((edge * 255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(1.3))).astype(np.float32) / 255 * A
inner = np.clip(A - nd.grey_erosion(A, size=(17, 17)), 0, 1)
inner = np.array(Image.fromarray((inner * 255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(5))).astype(np.float32) / 255 * A
rim = np.dstack([np.full_like(A, 255)] * 3 + [np.clip(edge * 1.6 + inner * 0.45, 0, 1) * 255]).astype(np.uint8)
glow = np.array(Image.fromarray((A * 255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(14))).astype(np.float32)
gl = Image.fromarray(np.dstack([np.full_like(A, 255)] * 3 + [glow]).astype(np.uint8), 'RGBA').resize((X // 2, AH // 2), Image.LANCZOS)
col.save(OUT + '.webp', quality=90, method=6)
Image.fromarray(rim, 'RGBA').save(OUT + '-rand.webp', quality=85, method=6)
gl.save(OUT + '-schein.webp', quality=80, method=6)
json.dump({'v': 1, 'src': 'KT Handblatt Marvin 15-12 groß glatt.png', 'poses': meta, 'order': list(POS)}, open(OUT + '.json', 'w'), indent=1)
print('atlas', X, AH)
