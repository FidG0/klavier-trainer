# Paket U 17.12.: Einführung Seite 3 (onb/einfuehrung-2.webp) Tasten aufhellen, Bildlage bleibt gleich (Anker ONBA in app.js).
# Niveau-Tafel 17.12. (Einführung 3, 92 %): "Tastenzone dunkel und matschig". In der Referenz sind die weißen Tasten hell angestrahlt.
# Fassung 2 nach der unabhängigen Prüfung 17.12.: Fassung 1 verstärkte Pixel für Pixel und ließ alles am Handrand aus,
# das gab dunkle Säume um die Hände und einen dunklen Fleck im Handschatten. Jetzt wird je Taste eine Verstärkung geschätzt
# (ohne Hände, nur senkrecht geglättet, weil Tasten senkrechte Streifen sind) und auf alles in der Tastenzone angewendet,
# auch auf Schatten und Handrand. Helle Pixel (die Hände selbst) sind geschützt. Schatten bleiben so im alten Verhältnis.
# Aufruf: py tests/einfuehrung/tasten_hell.py quelle.webp ziel.webp
import sys
import numpy as np, cv2
from PIL import Image

src, dst = sys.argv[1], sys.argv[2]
a = np.asarray(Image.open(src).convert('RGB')).astype(np.float32) / 255
H, W = a.shape[:2]
hsv = cv2.cvtColor(a, cv2.COLOR_RGB2HSV)
h, s, v = hsv[..., 0], hsv[..., 1], hsv[..., 2]
yy = np.mgrid[0:H, 0:W][0].astype(np.float32)
Y0, Y1 = 410 * H / 1080, 752 * H / 1080                       # unter der Trefferlinie bis zur Tastenkante
band = np.clip((yy - Y0) / 8, 0, 1) * np.clip((Y1 - yy) / 10, 0, 1)
ss = lambda e0, e1, x: np.clip((x - e0) / (e1 - e0), 0, 1) ** 2 * (3 - 2 * np.clip((x - e0) / (e1 - e0), 0, 1))
vs = cv2.GaussianBlur(v, (0, 0), 2)
hand = cv2.dilate((vs > 0.30).astype(np.float32), cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (15, 15)))
keep = (1 - hand) * (band > 0.5)                               # Pixel, an denen die Tastenhelligkeit ehrlich messbar ist

def nblur(x, k):                                               # Mittel nur über messbare Pixel
    return cv2.blur(x * keep, k) / np.maximum(cv2.blur(keep, k), 1e-3)

vb = cv2.blur(v, (3, 31))
vb = np.where(keep > 0, vb, nblur(v, (3, 61)))
wk = ss(0.05, 0.13, vb)                                        # 0 schwarze Taste, 1 weiße Taste
top = 1 - 0.12 * np.clip((yy - Y0) / (Y1 - Y0), 0, 1)         # oben an der Linie am hellsten
tgt = np.clip(0.44 + 1.0 * (vb - 0.1), 0.44, 0.88) * top
g = 1 + (np.clip(tgt / np.maximum(vb, 1e-3), 1, 4) - 1) * wk + 0.25 * (1 - wk)   # schwarze Tasten nur ein Viertel heller
G = nblur(g, (3, 81))                                          # je Taste, senkrecht geglättet, ohne Hände geschätzt
G2 = nblur(g, (61, 61))
G = np.where(cv2.blur(keep, (3, 81)) > 0.05, G, G2)            # wo die Hand die ganze Spalte deckt: breiter mitteln
G = cv2.GaussianBlur(G, (0, 0), 1.2)
prot = 1 - ss(0.32, 0.6, vs)                                   # Hände und helle Lichter bleiben
m = band * prot
v2 = np.minimum(v * (1 + (G - 1) * m), np.maximum(v, 0.9))
core = cv2.erode((v > 0.30).astype(np.float32), np.ones((3, 3), np.uint8))                         # dünner dunkler Umriss der Hände: auf die Hälfte der Umgebung anheben
ring = np.clip(cv2.dilate(core, cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (7, 7))) - core, 0, 1)
ring = cv2.GaussianBlur(ring, (0, 0), 1.2) * band
env = nblur(v * (1 + (G - 1)), (21, 21))
v2 = v2 + ring * np.maximum(0, 0.5 * env - v2)
s2 = s * (1 - 0.35 * m * np.clip((G - 1) / 1.5, 0, 1))         # lavendel statt sattes Violett
out = cv2.cvtColor(np.stack([h, s2, np.clip(v2, 0, 1)], -1), cv2.COLOR_HSV2RGB)
hm = ss(0.42, 0.6, vs)
spill = cv2.GaussianBlur(a * hm[..., None], (0, 0), 38)        # farbiges Licht der Hände fällt auf die Tasten (Referenz: Tasten unter den Händen orange und blau)
out = out + spill * (band * (1 - hm))[..., None] * 0.55
Image.fromarray((np.clip(out, 0, 1) * 255 + 0.5).astype(np.uint8)).save(dst, 'WEBP', quality=88, method=6)
print('ok', dst)
