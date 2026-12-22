"""Ganze Hand aus einem Figma-Handblatt (17.12.2026, Paket H): 2 x 2 Stellungen auf einem Bild aus der Figma-Bild-KI (gpt-image-2.5-flare,
nur Text-Prompt, Herkunft in ref/LIES-MICH.txt). Die Blätter liegen im Gehirn unter 50 Medien/Referenzbilder/Klavier Trainer, ins Repo
kommen nur die ausgeschnittenen Hände. Profile B und V waren Zwischenstände (Blindrunden 1 und 2), gültig ist Profil I
(„KT Handblatt Figma I Lang 17-12.png“, lange gewölbte Finger mit hohem Knöchelgrat), daraus ref/haende-i.

Aufruf: python3 ganz_b.py <Handblatt.png> <ausgabe-präfix, z.B. ../../ref/haende-i> [B|V|I]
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
    if v < (20 if sys.argv[3:4] == ['M'] else 300): m[hl == i + 1] = True   # Blatt M: Lücken zwischen den Fingern sind klein, aber echter Grund
lab, n = nd.label(m); sz = nd.sum(m, lab, range(1, n + 1))
PAD = 4
hands = {}
def mk_soft(mk): return np.clip(nd.gaussian_filter(nd.binary_dilation(mk, iterations=1).astype(np.float32), 0.7) * 1.4, 0, 1)
for l in [i + 1 for i in np.argsort(sz)[::-1][:4]]:
    mk = lab == l; ys, xs = np.where(mk)
    y0, y1, x0, x1 = ys.min(), ys.max(), xs.min(), xs.max()
    # dunkles Bündchen liegt nah am Blattgrund und franst aus: im unteren Viertel jede Zeile von links bis rechts füllen
    for yy in range(int(y0 + 0.75 * (y1 - y0)), y1 + 1):
        r = np.where(mk[yy])[0]
        if len(r): mk[yy, r.min():r.max() + 1] = True
    a = np.clip((d - 6) / 12, 0, 1) * nd.binary_dilation(mk, iterations=2)
    a = np.where(nd.binary_erosion(mk, iterations=2), 1.0, a) * mk_soft(mk)
    a[int(y0 + 0.75 * (y1 - y0)):y1 + 1] = np.where(mk[int(y0 + 0.75 * (y1 - y0)):y1 + 1], np.maximum(a[int(y0 + 0.75 * (y1 - y0)):y1 + 1], 1.0 * nd.binary_erosion(mk, iterations=2)[int(y0 + 0.75 * (y1 - y0)):y1 + 1]), a[int(y0 + 0.75 * (y1 - y0)):y1 + 1])
    rgb = np.where(a[..., None] > 0.02, (im - bg * (1 - a[..., None])) / np.maximum(a[..., None], 0.02), 0)
    sl = (slice(max(0, y0 - PAD), y1 + PAD + 1), slice(max(0, x0 - PAD), x1 + PAD + 1))
    key = ('o' if ys.mean() < H / 2 else 'u') + ('l' if xs.mean() < W / 2 else 'r')
    hands[key] = np.dstack([np.clip(rgb, 0, 255), a * 255])[sl]

# Stellungen, Punkte im Ausschnitt ohne Rand (gemessen am Blatt, +PAD beim Schreiben): Kuppen (oberster Punkt des gebeugten Fingers,
# dort liegt er auf der Taste) Daumen..kleiner Finger, Grundknöchel, Handgelenk (Mitte Oberkante Bündchen).
# n normal (oben links), e eng (oben rechts), w Oktave mit abgespreiztem Daumen und kleinem Finger (unten links), k stärker gebeugt (unten rechts)
PROFIL = sys.argv[3] if len(sys.argv) > 3 else 'V'
POSB = {
    'n': ('ol', [[25, 102], [112, 6], [172, 8], [236, 36], [285, 80]], [[55, 215], [122, 110], [185, 105], [232, 125], [272, 165]], [175, 294]),
    'e': ('or', [[24, 102], [70, 20], [120, 4], [175, 12], [225, 38]], [[50, 215], [90, 105], [145, 95], [192, 105], [228, 125]], [160, 290]),
    'w': ('ul', [[30, 116], [165, 18], [220, 4], [275, 22], [390, 74]], [[120, 195], [175, 100], [235, 95], [290, 110], [330, 150]], [240, 298]),
    'k': ('ur', [[28, 100], [112, 4], [172, 12], [230, 40], [288, 82]], [[55, 215], [125, 105], [185, 105], [232, 125], [270, 165]], [175, 295]),
}
POSV = {
    'n': ('ol', [[12, 145], [72, 38], [118, 5], [172, 24], [232, 78]], [[60, 240], [95, 175], [140, 165], [180, 175], [215, 200]], [165, 355]),
    'e': ('or', [[15, 128], [55, 33], [100, 3], [145, 33], [190, 80]], [[50, 235], [75, 165], [115, 160], [155, 170], [180, 195]], [115, 350]),
    'w': ('ul', [[8, 182], [118, 33], [168, 5], [222, 30], [368, 112]], [[115, 260], [145, 170], [190, 165], [235, 170], [272, 182]], [220, 355]),
    'k': ('ur', [[12, 150], [80, 36], [135, 5], [190, 32], [255, 88]], [[60, 245], [110, 175], [150, 165], [195, 175], [235, 195]], [175, 355]),
}
# 17.12. Paket H (Marvin 15:02 UTC „neu aber bisschen mehr cartoon“): Blatt „KT Handblatt Figma H Cartoon 17-12.png“ (Figma gpt-image-2.5-flare, Bild 4 der Datei
# „KT Hände H Cartoon 17-12“), gemalt mit klarer Kontur und Tonstufen, Finger lang und gewölbt (Knöchel oben, Kuppe senkt sich), Blick von hinten oben.
# Kuppe = Stelle, an der die Fingerkuppe die Taste berührt (etwa 5 Punkte unter der Oberkante des Umrisses).
POSH = {
    'n': ('ol', [[8, 124], [90, 12], [145, 10], [200, 22], [262, 67]], [[70, 205], [112, 140], [165, 135], [215, 148], [255, 165]], [200, 330]),
    'e': ('or', [[8, 122], [90, 12], [138, 10], [183, 24], [232, 66]], [[68, 205], [110, 135], [160, 130], [205, 140], [240, 160]], [190, 325]),
    'w': ('ul', [[10, 165], [140, 10], [202, 10], [245, 26], [385, 108]], [[110, 225], [165, 150], [225, 145], [270, 150], [300, 165]], [250, 340]),
    'k': ('ur', [[8, 127], [92, 12], [148, 10], [200, 24], [260, 82]], [[75, 210], [115, 145], [170, 140], [220, 150], [258, 170]], [195, 335]),
}
# 17.12. abends Runde 3 (alle Blindprüfer: Finger zu kurz, Knöchel zu flach): Blatt „KT Handblatt Figma I Lang 17-12.png“ (Bild 5 der Figma-Datei
# „KT Hände H Cartoon 17-12“), lange Finger, hoher Knöchelgrat. Das Blatt hat einen hellen Schein um die Hand, der vor dem Schneiden weg muss
# (figma2/b5_clean.png: Maske aus Haut + Bündchen, außerhalb Blattgrund). Punkte automatisch gemessen (oberster Punkt je Finger + 5).
# Prüfer 17.12. (Ladegröße): Stellung w wird nie gewählt (Kosten 999), k ist im Blatt I fast gleich n, darum nur n und e im Sammelbild.
POSI = {
    'n': ('ol', [[10, 162], [99, 26], [175, 5], [231, 37], [304, 109]], [[74, 279], [130, 211], [183, 211], [222, 211], [273, 211]], [211, 370]),
    'e': ('or', [[10, 156], [98, 21], [167, 5], [216, 29], [266, 77]], [[73, 273], [125, 176], [173, 176], [207, 176], [242, 176]], [206, 364]),
}
# 17.12. Runde 4: Blatt „KT Handblatt Marvin J 17-12.png“ aus Marvins eigener Bild-KI (Übergabepaket Handblatt J, Bild 1 = sein Blatt 15-12 für die
# Wölbung, Bild 2 = Figma I für Länge und Stil). Es ist ein Bildschirmfoto: oben 3 Zeilen dunkler Rand (vor dem Schneiden weiß machen), und bei den
# beiden oberen Händen ist die Kuppe des Mittelfingers abgeschnitten. Darum vorerst nur die unversehrte Hand unten rechts, für n und e.
POSJ = {
    'n': ('ur', [[12, 125], [92, 26], [160, 6], [228, 37], [290, 95]], [[60, 245], [115, 165], [165, 150], [215, 160], [260, 185]], [228, 318]),
}
POSJ['e'] = POSJ['n']
# 17.12. Runde 5: Blatt „KT Handblatt Gemini K 17-12.jpeg“, von Claude in Marvins Gemini erzeugt (Bild 1 = Foto 5 seiner echten Hand für die Haltung,
# Bild 2 = Gemini-Zwischenblatt für Stil und Bündchen). Saubere Datei (Download, kein Bildschirmfoto), alle vier Hände ganz. n oben links, e oben rechts.
POSK = {
    'n': ('ol', [[8, 165], [102, 27], [175, 9], [232, 39], [305, 110]], [[80, 265], [125, 200], [180, 195], [228, 200], [272, 210]], [220, 370]),
    'e': ('or', [[10, 162], [55, 27], [118, 9], [155, 33], [195, 78]], [[60, 255], [95, 195], [150, 190], [190, 195], [215, 205]], [165, 365]),
}
# 17.12. Runde 6 (Marvin 19:31 UTC: Finger zu gebeugt, sollen gerader und wie eine echte Hand sein): Blatt „KT Handblatt Gemini M parallel 17-12.jpeg“,
# von Claude in Marvins Gemini erzeugt (Bild 1 = Foto 1 seiner echten Hand für die Haltung, Bild 2 = Blatt L für Stil und Größe). Finger lang, fast gerade,
# eng und parallel. n oben links, e oben rechts (etwas enger). Kuppen = oberster Punkt je Finger + 5, Knöchel und Handgelenk am Gitter abgelesen.
POSM = {
    'n': ('ol', [[12, 156], [56, 26], [129, 6], [171, 31], [224, 88]], [[56, 276], [103, 206], [146, 201], [181, 201], [216, 211]], [176, 401]),
    'e': ('or', [[12, 158], [53, 23], [118, 6], [151, 29], [194, 74]], [[51, 266], [108, 196], [141, 191], [171, 194], [206, 206]], [166, 411]),
}
# 22.12. (Marvin 21.12. „B aber noch viel besser“, Stil B = Blatt K): Blatt „KT Handblatt P2 Ruhe K plus Posen P 22-12.png“ = Blatt „KT Handblatt Gemini P Posen 22-12.png“
# (von Claude in Marvins Gemini erzeugt, Eingabe nur Blatt K, Text: vier Klavierposen), oben links ersetzt durch die Hand oben links aus Blatt K (lockere Ruhe; die gemalte
# Ruhe aus P hatte eingehakte Finger, Prüfer 22.12.). Jede Stellung ist ein Zustand: n Ruhe (oben links, Blatt K), e Lauf (unten rechts, Zeigefinger lang, Rest eingerollt),
# w Oktave (unten links, am weitesten gespreizt), k Akkord (oben rechts, Daumen und kleiner Finger offen, mittlerer Fächer). Kuppen = oberster Punkt je Finger + 5,
# Knöchel aus den Fingerzwischenräumen (Mitte zweier Täler) auf der Knöchellinie (etwa 43 % der Höhe), Handgelenk Mitte Oberkante Bündchen. json states: Zustand -> Stellung.
POSP = {
    'n': POSK['n'],
    'e': ('ur', [[6, 140], [64, 6], [148, 46], [212, 62], [264, 111]], [[55, 250], [100, 192], [155, 188], [205, 192], [250, 202]], [206, 353]),
    'w': ('ul', [[6, 200], [112, 32], [208, 5], [280, 43], [352, 127]], [[83, 268], [132, 205], [204, 200], [264, 205], [316, 215]], [236, 382]),
    'k': ('or', [[6, 186], [120, 22], [184, 6], [232, 32], [336, 91]], [[90, 257], [129, 197], [189, 192], [248, 197], [300, 207]], [240, 363]),
}

# 22.12. zweite Runde (Prüfer 22.12. „nicht zeigen“: Ruhe war noch Blatt K mit waagerechtem Daumen, Lauf wirkte wie eine Kralle): Blatt „KT Handblatt Gemini Q Posen 22-12.png“,
# von Claude in Marvins Gemini erzeugt (gleicher Chat wie P, Text: Stil behalten, Posen genauer). Alle vier aus einem Bild: n Ruhe (oben links, Finger fast gerade,
# Daumen etwa 30 Grad), k Akkord (oben rechts, gleichmäßig gespreizt), w Oktave (unten links, am weitesten), e Lauf (unten rechts, Zeigefinger lang, Rest gebeugt, lesbar).
# Punkte mit /tmp-Messung wie bei P (oberster Punkt je Finger + 5, Daumen linkester Punkt + 5, Knöchel auf 43 % der Höhe, Handgelenk Mitte Oberkante Bündchen).
POSQ = {
    'n': ('ol', [[5, 155], [90, 23], [144, 5], [195, 35], [251, 92]], [[96, 211], [90, 160], [156, 160], [210, 160], [269, 160]], [209, 367]),
    'e': ('ur', [[5, 172], [107, 6], [190, 60], [247, 86], [296, 136]], [[105, 234], [107, 188], [193, 188], [256, 188], [314, 188]], [234, 373]),
    'w': ('ul', [[5, 204], [115, 31], [194, 5], [269, 41], [372, 124]], [[109, 276], [115, 243], [211, 243], [271, 243], [324, 243]], [246, 378]),
    'k': ('or', [[5, 189], [105, 30], [180, 5], [242, 28], [309, 92]], [[102, 261], [105, 225], [189, 225], [239, 225], [286, 225]], [227, 372]),
}
POS = POSQ if PROFIL == 'Q' else POSP if PROFIL == 'P' else POSM if PROFIL == 'M' else POSK if PROFIL in ('K', 'L') else POSV if PROFIL == 'V' else POSH if PROFIL == 'H' else POSI if PROFIL == 'I' else POSJ if PROFIL == 'J' else POSB
# Blatt V ist kleiner gemalt: auf die Spannweite von Hand D bringen (Daumen- bis Kleinfingerkuppe 255 Bildpunkte in Stellung n), damit RSTW.hw gleich bleibt
SC = 1.0 if PROFIL not in ('V', 'H', 'I', 'J', 'K', 'L', 'M', 'P', 'Q') else 255.0 / (POS['n'][1][4][0] - POS['n'][1][0][0])
def sh(p): return [round((p[0] + PAD) * SC, 1), round((p[1] + PAD) * SC, 1)]
def scl(h):
    if SC == 1.0: return h
    H0, W0 = h.shape[:2]; im2 = Image.fromarray(np.clip(h, 0, 255).astype(np.uint8), 'RGBA')
    # vormultipliziert skalieren, sonst dunkle Säume am Rand
    a = np.array(im2).astype(np.float32); a[..., :3] *= a[..., 3:] / 255
    r = np.array(Image.fromarray(a.astype(np.uint8), 'RGBA').resize((round(W0 * SC), round(H0 * SC)), Image.LANCZOS)).astype(np.float32)
    r[..., :3] = np.where(r[..., 3:] > 0, r[..., :3] * 255 / np.maximum(r[..., 3:], 1), 0); return np.clip(r, 0, 255)
cells, meta = [], {}
X = 0; GAP = 6
for k, (src, tips, kn, wr) in POS.items():
    h = scl(hands[src])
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
col.save(OUT + '.webp', quality=80 if PROFIL in ('I', 'J', 'K', 'L', 'M', 'P', 'Q') else 90, method=6)   # Prüfer 17.12.: Qualität 80 spart ein Viertel, Abweichung im Mittel unter 2 Stufen
Image.fromarray(rim, 'RGBA').save(OUT + '-rand.webp', quality=85, method=6)
gl.save(OUT + '-schein.webp', quality=80, method=6)
json.dump({'v': 2, 'src': {'V': 'KT Handblatt Figma Vorbild 17-12.png', 'H': 'KT Handblatt Figma H Cartoon 17-12.png', 'I': 'KT Handblatt Figma I Lang 17-12.png', 'J': 'KT Handblatt Marvin J 17-12.png', 'K': 'KT Handblatt Gemini K 17-12.jpeg', 'L': 'KT Handblatt Gemini L gemalt 17-12.jpeg', 'M': 'KT Handblatt Gemini M parallel 17-12.jpeg', 'P': 'KT Handblatt P2 Ruhe K plus Posen P 22-12.png', 'Q': 'KT Handblatt Gemini Q Posen 22-12.png'}.get(PROFIL, 'KT Handblatt Figma B 17-12.png'), 'poses': meta, 'order': list(POS), **({'states': {'r': 'n', 'o': 'w', 'a': 'k', 'l': 'e'}} if PROFIL in ('P', 'Q') else {})}, open(OUT + '.json', 'w'), indent=1)
print('atlas', X, AH)
