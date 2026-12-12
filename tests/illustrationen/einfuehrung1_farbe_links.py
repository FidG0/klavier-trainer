# Nachfärbung linke Hand (Runde 51): rote/lachsfarbene Pixel (Farbton 345 bis 20 Grad) im Bereich der linken Hand
# um bis zu +12 Grad Richtung Orange drehen, weich ausgeblendet. Aufruf: python3 farbe_links.py ein.png aus.png
import sys, numpy as np
from PIL import Image
im = Image.open(sys.argv[1]).convert('RGB'); W, H = im.size
hsv = np.asarray(im.convert('HSV')).astype(float)
h = hsv[..., 0] * 360 / 255; hh = np.where(h > 180, h - 360, h)
yy = np.arange(H)[:, None] / H; xx = np.arange(W)[None, :] / W
gl = lambda a, b, x: np.clip((x - a) / (b - a), 0, 1) ** 2 * (3 - 2 * np.clip((x - a) / (b - a), 0, 1))
reg = gl(0.33, 0.35, yy) * gl(0.66, 0.6, yy) * gl(0.52, 0.47, xx)
fam = gl(-25, -12, hh) * gl(28, 18, hh) * (hsv[..., 2] / 255 > 0.3)
w = reg * fam
hsv[..., 0] = ((hh + 12 * w) % 360) * 255 / 360
Image.fromarray(hsv.round().clip(0, 255).astype(np.uint8), 'HSV').convert('RGB').save(sys.argv[2])
