"""Hände aus Teilen (14.12.2026, Masterprompt Referenzniveau).

Aus EINER Blender-Stellung (Szene KT_REF2, Stellung pose_c1) werden Handfläche mit Ärmel und die fünf Finger
als eigene Ebenen geschnitten. Zur Laufzeit dreht ktrefh.js jeden Finger um seinen Grundknöchel auf seine Taste,
statt zwischen 32 fertigen Bildern überzublenden (keine doppelten Umrisse mehr).

Eingaben (Ordner set1 aus Blender, Bild-KI-Ergebnis aus ComfyUI):
  toon.png  Blender-Bild, nur der Alphakanal wird genutzt (Umriss)
  id.png    Fingerfarben ohne Kantenglättung: 1 rot, 2 grün, 3 blau, 4 gelb, 5 magenta, Handfläche schwarz
  meta.json Knöchel- und Spitzenpunkte in Bildpunkten
  KI-Bild   Haut (Variante A echt, B gezeichnet)

Aufruf: python3 teile.py <set1-Ordner> <KI-Bild> <ausgabe-präfix> [A|B]
Ergebnis: <präfix>.webp (Farbe), <präfix>-rand.webp (Lichtsaum-Maske), <präfix>-schein.webp (Schein), <präfix>.json
"""
import json, sys, os
from PIL import Image, ImageFilter, ImageDraw
import numpy as np

SET, KI, OUT = sys.argv[1], sys.argv[2], sys.argv[3]
VAR = sys.argv[4] if len(sys.argv) > 4 else 'B'
BG = np.array([0, 0, 0], float)

meta = json.load(open(os.path.join(SET, 'meta.json')))
SC = meta.get('atlas_sc', 0.7)                 # Atlas-Maßstab gegenüber dem Eingangsbild
PPM_FULL = meta.get('px_per_m', 1024 / 0.22)   # Bildpunkte je Meter im Eingangsbild (Blender: Ortho 0.22 über die lange Seite)
_tn = os.path.join(SET, 'toon_clean.png')   # ab set5: Umriss ohne dünne Fremdlinien (Öffnen 7 px, auf dem PC erzeugt)
alpha = np.array(Image.open(_tn if os.path.exists(_tn) else os.path.join(SET, 'toon.png')).convert('RGBA'))[..., 3].astype(np.float32) / 255
idc = np.array(Image.open(os.path.join(SET, 'id.png')).convert('RGB')).astype(np.float32) / 255
H, W = alpha.shape
ki = np.array(Image.open(KI).convert('RGB').resize((W, H), Image.LANCZOS)).astype(np.float32)

# Fingergewichte aus den Fingerfarben (weich, weil id.png Verläufe an den Fingerwurzeln hat)
PAL = {1: (1, 0, 0), 2: (0, 1, 0), 3: (0, 0, 1), 4: (1, 1, 0), 5: (1, 0, 1)}
wts = {}
for k, c in PAL.items():
    c = np.array(c, np.float32)
    d = np.sqrt(((idc - c) ** 2).sum(-1))
    lum = idc.max(-1)
    wts[k] = np.clip(1 - d / 0.9, 0, 1) * np.clip(lum * 1.2, 0, 1)
S = sum(wts.values())
for k in wts:
    wts[k] = np.where(S > 1, wts[k] / np.maximum(S, 1e-6), wts[k])
# Kontur (nur im Blender-Bild, nicht in id.png) dem nächsten Teil zuschlagen, sonst bleibt der Fingerumriss an der Handfläche hängen
ida = np.array(Image.open(os.path.join(SET, 'id.png')).convert('RGBA'))[..., 3].astype(np.float32) / 255
def dil(a, r):
    im = Image.fromarray((np.clip(a, 0, 1) * 255).astype(np.uint8))
    return np.array(im.filter(ImageFilter.MaxFilter(r * 2 + 1))).astype(np.float32) / 255
outl = np.clip(alpha - ida, 0, 1) > 0.05
palm_id = ida * np.clip(1 - sum(wts.values()), 0, 1)
dk = {k: dil(v, 8) for k, v in wts.items()}; dp = dil(palm_id, 8)
den = sum(dk.values()) + dp + 1e-6
fsum = sum(dk.values())
for k in wts:
    # Kontur neben einem Finger gehört dem Finger (sonst bleibt beim Drehen ein dunkler Haken an der Handfläche, 14.12. set4)
    wts[k] = np.where(outl, np.where(fsum > 0.25, dk[k] / (fsum + 1e-6), dk[k] / den), wts[k])
# Nur was nahe an der Knochenlinie des Fingers liegt, gehört zum Finger (Reste zwischen den Fingern bleiben an der Handfläche)
YY, XX = np.mgrid[0:H, 0:W].astype(np.float32)
def segd(a, b):
    a = np.array(a, np.float32); b = np.array(b, np.float32); d = b - a; L2 = max(float((d * d).sum()), 1e-6)
    t = np.clip(((XX - a[0]) * d[0] + (YY - a[1]) * d[1]) / L2, 0, 1)
    return np.sqrt((XX - a[0] - t * d[0]) ** 2 + (YY - a[1] - t * d[1]) ** 2)
for k in wts:
    p = meta['pts'][str(k)]
    dd = np.minimum(np.minimum(segd(p['mcp'], p['pip']), segd(p['pip'], p['dip'])), segd(p['dip'], p['tip']))
    lim = 85 if k == 1 else 48      # Daumen ist dicker, sein Innenrand (Schwimmhaut) soll mit ihm drehen
    wts[k] = wts[k] * np.clip((lim - dd) / 8, 0, 1)
STEEP = meta.get('pose', {}).get('elev', 65) < 60   # ab set5: Blick von hinten, Daumen liegt lang nach vorn
if STEEP:
    # Daumen bleibt Teil der Handfläche: als eigenes Teil gedreht wirkte er wie ein flaches Paddel und riss Löcher in die Hand
    _t = meta['pts']['1']['tip']
    wts[1] = np.where((np.abs(XX - _t[0]) < 2) & (np.abs(YY - _t[1]) < 2), 0.02, 0).astype(np.float32)
wsum = np.clip(sum(wts.values()), 0, 1)

def blur(a, r):
    im = Image.fromarray((np.clip(a, 0, 1) * 255).astype(np.uint8))
    return np.array(im.filter(ImageFilter.GaussianBlur(r))).astype(np.float32) / 255

def erode(a, r):
    im = Image.fromarray((np.clip(a, 0, 1) * 255).astype(np.uint8))
    return np.array(im.filter(ImageFilter.MinFilter(r * 2 + 1))).astype(np.float32) / 255

# Farbe: KI-Bild im Blender-Umriss. Wo die KI am Rand Hintergrund gemalt hat, Farbe von innen her auffüllen
col = ki.copy()
lumk = col.mean(-1)
bad = (lumk < 70) & (alpha > 0.1) & (erode(alpha, 6) < 0.5)
if VAR != 'R' and bad.any():   # R = Hand aus Marvins Referenzbild: dunkle Kontur ist gewollt
    good = (~bad) & (alpha > 0.5)
    acc = np.zeros_like(col); n = np.zeros(alpha.shape, np.float32)
    g = good.astype(np.float32)
    for r in (3, 6, 12):
        b = blur(g, r)
        for ch in range(3):
            acc[..., ch] = blur(col[..., ch] / 255 * g, r) * 255
        fill = acc / np.maximum(b, 1e-3)[..., None]
        col[bad] = fill[bad]

# Hautton wie auf den Referenzbildern (mittleres Pfirsich mit kräftigeren Schatten statt blass), nur ab set5
if VAR == 'B' and meta.get('pose', {}).get('elev', 65) < 60:
    col = 255 * (np.clip(col / 255, 0, 1) ** 1.18) * np.array([0.98, 0.93, 0.88], np.float32)

# Variante B: Fingergelenke sichtbar machen (weiche Falte quer zum Finger an Mittel- und Endgelenk)
if VAR == 'B':
    crease = Image.new('L', (W, H), 0); dr = ImageDraw.Draw(crease)
    for k in range(2, 6):
        p = meta['pts'][str(k)]
        for j0, j1, ww in (('mcp', 'pip', 0.95), ('pip', 'dip', 0.8)):
            a0, a1 = np.array(p[j0]), np.array(p[j1])
            d = a1 - a0; L = np.linalg.norm(d)
            if L < 1: continue
            u = d / L; n_ = np.array([-u[1], u[0]])
            c = a1 - u * 3
            hw = 13 * ww
            dr.line([tuple(c - n_ * hw), tuple(c + n_ * hw)], fill=150, width=3)
    cr = blur(np.array(crease, np.float32) / 255, 2.2) * (wsum > 0.3)
    col = col * (1 - 0.32 * cr[..., None]) + np.array([120, 60, 40], np.float32) * 0.32 * cr[..., None] * 0.35

# Ärmel dunkel wie auf den Referenzbildern (Thema 3, 5, 7: dunkle Ärmel, Licht nur auf der Hand)
mx_, mn_ = col.max(-1), col.min(-1)
sat = (mx_ - mn_) / np.maximum(mx_, 1)
wy = meta['pts']['wrist'][1]
sl = blur(((sat < 0.16) & (YY > wy - 90) & (alpha > 0.1)).astype(np.float32), 3) * (VAR != 'R')   # R: Ärmel kommt schon dunkel aus dem Referenzbild
col = col * (1 - sl[..., None]) + (col * 0.30 + np.array([8, 8, 16], np.float32)) * sl[..., None]

# Ärmel unten weich ausblenden, damit die Hand nicht an einer harten Kante endet
yy = np.arange(H, dtype=np.float32)[:, None] / H
fade = np.clip((meta['pts']['wrist'][1] + 70 - yy * H) / 120, 0, 1) ** 1.5   # Ärmel läuft kurz hinter dem Handgelenk ins Dunkle aus (sonst dunkler Klotz)
alpha_f = alpha * fade

# Lichtsaum: Rand des ganzen Umrisses (nicht der Teile), oben kräftiger
edge = np.clip(alpha_f - erode(alpha_f, 7), 0, 1)
rim = blur(edge, 2.5) * alpha_f
rim *= np.clip(1.25 - yy * 0.9, 0.3, 1)
rim = np.clip(rim * 1.6, 0, 1)
glow = blur(np.clip(alpha_f * 1.0, 0, 1), 18)

# Ebenen: Handfläche bleibt unter dem Finger, bis der Finger deckt; Finger mit doppelter Weiche zur Handfläche hin
layers = {}
palm_a = alpha_f * (1 - np.clip(2 * wsum - 1, 0, 1))
if VAR == 'R':   # Handfläche bleibt unter dem Fingeransatz deckend, sonst scheint beim Drücken ein heller Streifen durch
    palm_a = alpha_f * (1 - np.clip(3 * wsum - 2, 0, 1))
    # unter dem Fingeransatz (Knöchel bis knapp vor das Mittelgelenk) bleibt die Handfläche ganz deckend: dreht der Finger beim Anschlag, lief dort sonst eine helle Naht quer über die Knöchel (Blind Runde 5)
    for k in range(2, 6):
        p_ = meta['pts'][str(k)]; m_ = np.array(p_['mcp'], np.float32); q_ = m_ + 1.0 * (np.array(p_['pip'], np.float32) - m_)
        palm_a = np.maximum(palm_a, alpha_f * np.clip((40 - segd(m_, q_)) / 6, 0, 1))
# dünne Konturreste zwischen den Fingern (Spitzen an der Oberkante der Handfläche) wegöffnen
_op = erode(palm_a, 3); _op = np.array(Image.fromarray((_op * 255).astype(np.uint8)).filter(ImageFilter.MaxFilter(7))).astype(np.float32) / 255
palm_a = np.minimum(palm_a, _op)
layers['palm'] = palm_a
for k in range(1, 6):
    layers['f%d' % k] = alpha_f * np.clip(wts[k] * 2, 0, 1)
if VAR == 'R':
    # Finger laufen am Ansatz weich in die (dort deckende) Handfläche aus: die harte Schnittkante an der Schwimmhaut stand sonst als helle Linie quer über den Knöcheln (Blind Runde 5)
    for k in range(2, 6):
        p_ = meta['pts'][str(k)]; m_ = np.array(p_['mcp'], np.float32); d_ = np.array(p_['pip'], np.float32) - m_
        t_ = ((XX - m_[0]) * d_[0] + (YY - m_[1]) * d_[1]) / max(float((d_ * d_).sum()), 1e-6)
        layers['f%d' % k] = layers['f%d' % k] * np.clip((t_ - 0.05) / 0.4, 0, 1)

def bbox(a, pad=6):
    ys, xs = np.where(a > 0.01)
    return max(0, xs.min() - pad), max(0, ys.min() - pad), min(W, xs.max() + pad + 1), min(H, ys.max() + pad + 1)

def to_sc(v): return float(v) * SC

# Packen: Ebenen in Reihen, Maßstab SC
cells, imgs = {}, {}
x = y = rowh = 0; AW = 1024
order = ['palm', 'f1', 'f2', 'f3', 'f4', 'f5']
for name in order:
    a = layers[name]
    x0, y0, x1, y1 = bbox(a)
    w, h = int(round((x1 - x0) * SC)), int(round((y1 - y0) * SC))
    if x + w > AW: x = 0; y += rowh + 2; rowh = 0
    cells[name] = {'x': x, 'y': y, 'w': w, 'h': h, 'ox': to_sc(x0), 'oy': to_sc(y0)}
    imgs[name] = (x0, y0, x1, y1)
    x += w + 2; rowh = max(rowh, h)
AH = y + rowh

def premul_rgba(c, a):
    rgba = np.zeros(c.shape[:2] + (4,), np.uint8)
    rgba[..., :3] = np.clip(c, 0, 255).astype(np.uint8)
    rgba[..., 3] = (np.clip(a, 0, 1) * 255).astype(np.uint8)
    return Image.fromarray(rgba, 'RGBA')

atl = Image.new('RGBA', (AW, AH), (0, 0, 0, 0))
atr = Image.new('RGBA', (AW, AH), (0, 0, 0, 0))
for name in order:
    x0, y0, x1, y1 = imgs[name]; c = cells[name]
    a = layers[name][y0:y1, x0:x1]
    im = premul_rgba(col[y0:y1, x0:x1], a).resize((c['w'], c['h']), Image.LANCZOS)
    atl.paste(im, (c['x'], c['y']))
    r = rim[y0:y1, x0:x1] * np.clip(layers[name][y0:y1, x0:x1] * 1.5, 0, 1)
    rr = premul_rgba(np.full(r.shape + (3,), 255, np.float32), r).resize((c['w'], c['h']), Image.LANCZOS)
    atr.paste(rr, (c['x'], c['y']))

# Schein als eigenes kleines Bild (halbe Größe), ungeteilt
gx0, gy0, gx1, gy1 = bbox(glow, 0)
g = glow[gy0:gy1, gx0:gx1]
gi = premul_rgba(np.full(g.shape + (3,), 255, np.float32), g)
gw, gh = int((gx1 - gx0) * SC / 2), int((gy1 - gy0) * SC / 2)
gi = gi.resize((gw, gh), Image.LANCZOS)

pts = {}
for k in range(1, 6):
    p = meta['pts'][str(k)]
    pts[str(k)] = {j: [to_sc(p[j][0]), to_sc(p[j][1])] for j in ('mcp', 'pip', 'dip', 'tip')}
    # Stark gebeugte Finger von hinten (ab set5): die Kuppe liegt verdeckt unter dem Mittelgelenk. Auflagepunkt auf der Taste ist
    # dann die Oberkante des Fingers im Bild, nicht der Knochenendpunkt (der läge mitten im Finger)
    if k > 1 and p['tip'][1] > p['dip'][1]:
        m_ = layers['f%d' % k] > 0.5
        ys_, xs_ = np.nonzero(m_)
        if len(ys_):
            top = ys_.min(); sel = ys_ < top + 12
            pts[str(k)]['tip'] = [to_sc(float(xs_[sel].mean())), to_sc(float(top + 6))]
out = {
    'v': 1, 'var': VAR, 'sc': SC, 'ppm': PPM_FULL * SC, 'key_m': 0.0235,
    'cells': cells, 'pts': pts, 'steep': bool(STEEP), 'arm_w': meta.get('arm_w'), 'wrist': [to_sc(meta['pts']['wrist'][0]), to_sc(meta['pts']['wrist'][1])],
    'glow': {'ox': to_sc(gx0), 'oy': to_sc(gy0), 'w': gw * 2, 'h': gh * 2},
    'quelle': 'MakeHuman-Hand (CC0), Blender 5.2 Szene KT_REF2 pose_c1, Haut mit lokaler Bild-KI (SDXL + Tiefen-ControlNet)'
}
atl.save(OUT + '.webp', quality=88, method=6)
atr.save(OUT + '-rand.webp', quality=80, method=6)
gi.save(OUT + '-schein.webp', quality=80, method=6)
json.dump(out, open(OUT + '.json', 'w'), indent=1)
print('Atlas', AW, AH, {k: (v['w'], v['h']) for k, v in cells.items()})
