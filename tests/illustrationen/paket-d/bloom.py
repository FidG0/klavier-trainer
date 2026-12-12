# bloom.py <rgba.png> <bg.png|farbe> <out.png> [staerke] [schwelle]
import sys, numpy as np
from PIL import Image, ImageFilter
src, bg, out = sys.argv[1:4]
k = float(sys.argv[4]) if len(sys.argv) > 4 else 0.8
th = float(sys.argv[5]) if len(sys.argv) > 5 else 0.55
im = Image.open(src).convert('RGBA'); W, H = im.size
a = np.asarray(im).astype(np.float32) / 255
if bg.startswith('#'):
    B = np.zeros((H, W, 3), np.float32) + np.array([int(bg[i:i+2], 16) for i in (1, 3, 5)], np.float32) / 255
else:
    B = np.asarray(Image.open(bg).convert('RGB').resize((W, H), Image.LANCZOS)).astype(np.float32) / 255
rgb, al = a[..., :3], a[..., 3:4]
comp = rgb * al + B * (1 - al)
# Leuchtanteil: helle Pixel der Vordergrundebene
lum = rgb.max(2, keepdims=True)
hi = np.clip((lum - th) / (1 - th), 0, 1) * al * rgb
glow = np.zeros_like(comp)
for r, w in ((W * 0.006, 0.5), (W * 0.02, 0.35), (W * 0.05, 0.25)):
    g = Image.fromarray((np.clip(hi, 0, 1) * 255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(r))
    glow += np.asarray(g).astype(np.float32) / 255 * w
res = 1 - (1 - comp) * (1 - np.clip(glow * k, 0, 1))
Image.fromarray((np.clip(res, 0, 1) * 255 + 0.5).astype(np.uint8)).save(out)
