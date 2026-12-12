# Runde 54 (Prüfer: Einführung 1 im Handbereich unscharf): leichtes Nachschärfen des fertigen Bildes oberhalb des Textbereichs.
# Aufruf: python3 tests/illustrationen/nachschaerfen.py onb/bild-1.webp onb/bild-1.webp
# Unscharfmaske Radius 1,6, Stärke 70 %, Schwelle 2; voll bis Zeile 1000, weicher Übergang bis 1100, darunter (Text, Punkte, Knöpfe) unverändert.
import sys
import numpy as np
from PIL import Image, ImageFilter
im = Image.open(sys.argv[1]).convert('RGB'); W, H = im.size
sh = im.filter(ImageFilter.UnsharpMask(radius=1.6, percent=70, threshold=2))
m = np.zeros((H, W), np.float32); m[:1000] = 1
for y in range(1000, 1100): m[y] = 1 - (y - 1000) / 100
out = np.array(im, np.float32) * (1 - m[..., None]) + np.array(sh, np.float32) * m[..., None]
Image.fromarray(out.clip(0, 255).astype('uint8')).save(sys.argv[2], 'WEBP', quality=97, method=6)
