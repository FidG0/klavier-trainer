"""Hand E (17.12.2026): Figma-Hand B als ganzes Handblatt, vier Stellungen auf einem Bild (Figma-Bild-KI gpt-image-2.5-flare,
Datei „KT Hände B Stellungen 17-12“, Bild 3). Das Blatt liegt im Gehirn unter 50 Medien/Referenzbilder/Klavier Trainer
(„KT Handblatt Figma B 17-12.png“), ins Repo kommen nur die ausgeschnittenen Hände.

Warum: Hand D (Marvins Handblatt) hat gerade, steile Finger und Comic-Striche auf dem Handrücken, das nannten alle Blindprüfer am 16.12.
als größten Rest. Figma-Hand B hat gebeugte Finger, deren Kuppen nach unten auf die Tasten zeigen, und eine warme Kontur.

Aufruf: python3 ganz_b.py <Handblatt.png> <ausgabe-präfix, z.B. ../../ref/haende-e>
Ergebnis wie ganz.py, dazu im json je Stellung 'knuck' (Grundknöchel Daumen..kleiner Finger, für die Fingerbewegung in ktrefh.js).
"""
import sys, json, numpy as np
from PIL import Image, ImageFilter
from scipy import ndimage as nd

SRC, OUT = sys.argv[1], sys.argv[2]
im = np.array(Image.open(SRC).convert('RGB')).astype(np.float32)
H, W, _ = im.shape
bg = np.median(np.concatenate([im[:12, :12].reshape(-1, 3), im[-12:, -12:].reshape(-1, 3), im[:12, -12:].reshape(-1, 3)]), 0)
d = np.sqrt(((im - bg) ** 2).sum(-1))
m = nd.binary_opening(d > 9, iterations=1)
hl, hn_ = nd.label(~m); hs = nd.sum(~m, hl, range(1, hn_ + 1))
for i, v in enumerate(hs):
    if v < 300: m[hl == i + 1] = True
lab, n = nd.label(m); sz = nd.sum(m, lab, range(1, n + 1))
PAD = 4
hands = {}
def mk_soft(mk): return np.clip(nd.gaussian_filter(nd.binary_dilation(mk, iterations=1).astype(np.float32), 0.7) * 1.4, 0, 1)
for l in [i + 1 for i in np.argsort(sz)[::-1][:4]]:
    mk = lab == l; ys, xs = np.where(mk)
    y0, y1, x0, x1 = ys.min(), ys.max(), xs.min(), xs.max()
    a = np.clip((d - 6) / 12, 0, 1) * nd.binary_dilation(mk, iterations=2)
    a = np.where(nd.binary_erosion(mk, iterations=2), 1.0, a) * mk_soft(mk)
    rgb = np.where(a[..., None] > 0.02, (im - bg * (1 - a[..., None])) / np.maximum(a[..., None], 0.02), 0)
    sl = (slice(max(0, y0 - PAD), y1 + PAD + 1), slice(max(0, x0 - PAD), x1 + PAD + 1))
    key = ('o' if ys.mean() < H / 2 else 'u') + ('l' if xs.mean() < W / 2 else 'r')
    hands[key] = np.dstack([np.clip(rgb, 0, 255), a * 255])[sl]

# Stellungen, Punkte im Ausschnitt ohne Rand (gemessen am Blatt, +PAD beim Schreiben): Kuppen (oberster Punkt des gebeugten Fingers,
# dort liegt er auf der Taste) Daumen..kleiner Finger, Grundknöchel, Handgelenk (Mitte Oberkante Bündchen).
# n normal (oben links), e eng (oben rechts), w Oktave mit abgespreiztem Daumen und kleinem Finger (unten links), k stärker gebeugt (unten rechts)
POS = {
    'n': ('ol', [[25, 102], [112, 6], [172, 8], [236, 36], [285, 80]], [[55, 215], [122, 110], [185, 105], [232, 125], [272, 165]], [175, 294]),
    'e': ('or', [[24, 102], [70, 20], [120, 4], [175, 12], [225, 38]], [[50, 215], [90, 105], [145, 95], [192, 105], [228, 125]], [160, 290]),
    'w': ('ul', [[30, 116], [165, 18], [220, 4], [275, 22], [390, 74]], [[120, 195], [175, 100], [235, 95], [290, 110], [330, 150]], [240, 298]),
    'k': ('ur', [[28, 100], [112, 4], [172, 12], [230, 40], [288, 82]], [[55, 215], [125, 105], [185, 105], [232, 125], [270, 165]], [175, 295]),
}
def sh(p): return [float(p[0] + PAD), float(p[1] + PAD)]
cells, meta = [], {}
X = 0; GAP = 6
for k, (src, tips, kn, wr) in POS.items():
    h = hands[src]
    cells.append((k, h, X)); meta[k] = {'x': X, 'y': 0, 'w': h.shape[1], 'h': h.shape[0], 'tips': [sh(t) for t in tips], 'knuck': [sh(t) for t in kn], 'wrist': sh(wr)}
    X += h.shape[1] + GAP
AH = max(c[1].shape[0] for c in cells)
atlas = np.zeros((AH, X, 4), np.float32)
for k, h, x in cells: atlas[:h.shape[0], x:x + h.shape[1]] = h
A = atlas[..., 3] / 255
col = Image.fromarray(atlas.astype(np.uint8), 'RGBA')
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
json.dump({'v': 2, 'src': 'KT Handblatt Figma B 17-12.png', 'poses': meta, 'order': list(POS)}, open(OUT + '.json', 'w'), indent=1)
print('atlas', X, AH)
