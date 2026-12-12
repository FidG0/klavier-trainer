# komp2.py <bg.png> <hand_rgba.png> <out.png> [linie_y]
import sys, numpy as np
from PIL import Image, ImageFilter
bgp, hp, out = sys.argv[1:4]; LY = int(sys.argv[4]) if len(sys.argv) > 4 else 765
B = np.asarray(Image.open(bgp).convert('RGB')).astype(np.float32) / 255
H, W = B.shape[:2]
yy, xx = np.mgrid[0:H, 0:W].astype(np.float32)
def blur(x, r): return np.asarray(Image.fromarray((np.clip(x, 0, 1) * 255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(r))).astype(np.float32) / 255
def ss(a, b, x): u = np.clip((x - a) / (b - a), 0, 1); return u * u * (3 - 2 * u)
# 1) Hintergrundband hinter der Klaviatur dunkler (Prüfer: Mitte doppelt so hell wie Referenz)
band = np.exp(-((yy - (LY + 70)) / 60) ** 2)[..., None]
B = B * (1 - 0.55 * band)
# 2) Farbverlauf entlang x: Orange links, Violett Mitte, Blau rechts
t = xx / W
def grad(t):
    c1, c2, c3 = np.array([1.0, 0.45, 0.08]), np.array([0.72, 0.3, 1.0]), np.array([0.15, 0.5, 1.0])
    a = np.clip(t * 2, 0, 1)[..., None]; b = np.clip(t * 2 - 1, 0, 1)[..., None]
    return np.where((t < 0.5)[..., None], c1 + (c2 - c1) * a, c2 + (c3 - c2) * b)
G = grad(t)
# 3) Lichtstrahlen über der Linie (senkrecht, weich, unregelmäßig)
rng = np.random.default_rng(7)
rays = np.zeros((H, W), np.float32)
for x0 in np.concatenate([rng.uniform(0.04, 0.96, 26)]) * W:
    w = rng.uniform(4, 16); h = rng.uniform(0.06, 0.2) * H; k = rng.uniform(0.25, 0.8)
    rays += k * np.exp(-((xx - x0) / w) ** 2) * np.where(yy < LY, np.exp(-(LY - yy) / h), 0)
rays = blur(rays * 0.5, 3)
# 4) Linienschein waagerecht
lg = np.exp(-((yy - LY) / 5) ** 2) * 0.9 + np.exp(-((yy - LY) / 22) ** 2) * 0.35
licht = (rays * 0.8 + lg * 1.2)[..., None] * G
B = 1 - (1 - B) * (1 - np.clip(licht, 0, 1))
# 5) Hand- und Klaviaturebene
a = np.asarray(Image.open(hp).convert('RGBA').resize((W, H), Image.LANCZOS)).astype(np.float32) / 255
rgb, al = a[..., :3], a[..., 3:4]
SAT, GAM, GAIN = 1.12, 1.0, 1.3
Lm = (rgb * np.array([0.3, 0.55, 0.15], np.float32)).sum(2, keepdims=True)
rgb = np.clip((Lm + (rgb - Lm) * SAT) * GAIN, 0, 1) ** GAM
# Paket D Runde 4 (Prüfer: Gummiglanz, Inneres zu hell; Spezifikation 8.2: dunkles Inneres, helle Kante)
import os
if os.environ.get('INNEN'):
    ki = float(os.environ['INNEN']); a0 = al[..., 0]
    inner = np.clip((blur(a0, 16) - 0.55) / 0.45, 0, 1); Lh = rgb.max(2)
    dunkel = 1 - ki * inner * np.clip((Lh - 0.15) / 0.5, 0, 1); sat = 1 + 0.25 * inner
    Lm2 = (rgb * np.array([0.3, 0.55, 0.15], np.float32)).sum(2, keepdims=True)
    rgb = np.clip((Lm2 + (rgb - Lm2) * sat[..., None]) * dunkel[..., None], 0, 1)
    rim = np.clip((a0 - blur(a0, 3.5)) * 3.0, 0, 1)[..., None]
    hm = np.clip((blur(Lh, 2) - 0.25) / 0.25, 0, 1)[..., None]
    rgb = np.clip(rgb + rim * hm * (rgb * 0.7 + 0.3), 0, 1)
comp = rgb * al + B * (1 - al)
# Linie über der Klaviatur nochmals (liegt in der Ebene hinter den Händen? Hände verdecken sie)
lum = rgb.max(2, keepdims=True)
hi = np.clip((lum - 0.45) / 0.55, 0, 1) * al * rgb
glow = np.zeros_like(comp)
for r, w in ((W * 0.005, 0.45), (W * 0.018, 0.35), (W * 0.045, 0.3)):
    glow += np.stack([blur(hi[..., c], r) for c in range(3)], -1) * w
glow = glow * (1 - 0.85 * al)
res = 1 - (1 - comp) * (1 - np.clip(glow * 0.9, 0, 1))
Image.fromarray((np.clip(res, 0, 1) * 255 + 0.5).astype(np.uint8)).save(out)
