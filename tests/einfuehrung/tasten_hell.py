# Paket U 17.12.: Einführung Seite 3 (onb/einfuehrung-2.webp) Tasten aufhellen, Bildlage bleibt gleich (Anker ONBA in app.js).
# Niveau-Tafel 17.12. (Einführung 3, 92 %): "Tastenzone dunkel und matschig". In der Referenz sind die weißen Tasten hell angestrahlt.
# Weiße Tasten (Helligkeit 0,09 bis 0,4 zwischen Trefferlinie und Tastenkante) werden hell lavendel, schwarze Tasten und Hände bleiben.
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
vb = cv2.blur(v, (3, 31))                                      # senkrecht geglättet: Tasten sind senkrechte Streifen, Rauschen fleckt nicht
ss = lambda e0, e1, x: np.clip((x - e0) / (e1 - e0), 0, 1) ** 2 * (3 - 2 * np.clip((x - e0) / (e1 - e0), 0, 1))
wk = ss(0.05, 0.13, vb)                                        # 0 schwarze Taste, 1 weiße Taste
hand = ss(0.42, 0.6, cv2.GaussianBlur(v, (0, 0), 2))           # Hände und helle Lichter bleiben wie sie sind
top = 1 - 0.12 * np.clip((yy - Y0) / (Y1 - Y0), 0, 1)         # oben an der Linie am hellsten
tgt = np.clip(0.44 + 1.0 * (vb - 0.1), 0.44, 0.88) * top
g = np.clip(tgt / np.maximum(vb, 1e-3), 1, 4)
m = band * (1 - hand) * wk
v2 = v * (1 + (g - 1) * m)                                     # Verhältnis statt Zielwert: Schatten und Maserung bleiben erhalten
s2 = s * (1 - 0.45 * m)                                        # lavendel statt sattes Violett
v2 = v2 + band * (1 - hand) * (1 - wk) * 0.025                # schwarze Tasten nur einen Hauch heller
out = cv2.cvtColor(np.stack([h, s2, np.clip(v2, 0, 1)], -1), cv2.COLOR_HSV2RGB)
spill = cv2.GaussianBlur(a * hand[..., None], (0, 0), 38)      # farbiges Licht der Hände fällt auf die Tasten (Referenz: Tasten unter den Händen orange und blau angestrahlt)
out = out + spill * (band * (1 - hand))[..., None] * 0.55
Image.fromarray((np.clip(out, 0, 1) * 255 + 0.5).astype(np.uint8)).save(dst, 'WEBP', quality=88, method=6)
print('ok', dst)
