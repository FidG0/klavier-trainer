# Sammelbild aus KI-veredelten Händen (Farbe) + Blender-Maske (Form). python3 atlas2.py <ki_dir> <blender_dir> <out_dir> [scale]
import json, sys, glob
from PIL import Image, ImageFilter
import numpy as np
ki, bl, out = sys.argv[1], sys.argv[2], sys.argv[3]; S = float(sys.argv[4]) if len(sys.argv) > 4 else 0.5
meta = json.load(open(bl + '/meta.json')); W0, H0 = meta['res']; W, H = int(W0 * S), int(H0 * S)
cols, rows = 8, 4; ims = []; bb = [W, H, 0, 0]
for m in range(32):
    f = sorted(glob.glob(f'{ki}/b1_m{m:02d}_*.png'))[-1]
    rgb = Image.open(f).convert('RGB').resize((W, H), Image.LANCZOS)
    from PIL import ImageEnhance
    rgb = ImageEnhance.Contrast(ImageEnhance.Brightness(rgb).enhance(1.18)).enhance(1.06)
    a = Image.open(f'{bl}/rgb_{m:02d}.png').split()[3].resize((W, H), Image.LANCZOS)
    a = a.filter(ImageFilter.MinFilter(3)).filter(ImageFilter.GaussianBlur(0.7))
    im = rgb.copy(); im.putalpha(a); ims.append(im)
    b = a.point(lambda v: 255 if v > 8 else 0).getbbox(); bb = [min(bb[0], b[0]), min(bb[1], b[1]), max(bb[2], b[2]), max(bb[3], b[3])]
pad = 8; x0 = max(0, bb[0] - pad); y0 = max(0, bb[1] - pad); x1 = min(W, bb[2] + pad); y1 = min(H, y0 + int((bb[3] - y0) * 0.8))
cw, ch = x1 - x0, y1 - y0
A = Image.new('RGBA', (cw * cols, ch * rows), (0, 0, 0, 0)); RIM = Image.new('L', A.size, 0); GL = Image.new('L', A.size, 0)
for m, im in enumerate(ims):
    c = im.crop((x0, y0, x1, y1)); X = (m % cols) * cw; Y = (m // cols) * ch
    ca = np.asarray(c.split()[3]).astype(np.float32); hh = ca.shape[0]; fade = np.clip((hh - np.arange(hh)) / (hh * 0.14), 0, 1)[:, None]
    c.putalpha(Image.fromarray((ca * fade).astype(np.uint8))); A.paste(c, (X, Y))
    al = c.split()[3]; a = np.asarray(al).astype(np.float32) / 255
    bl5 = np.asarray(al.filter(ImageFilter.GaussianBlur(3))).astype(np.float32) / 255
    RIM.paste(Image.fromarray((np.clip((a - bl5) * 3.2, 0, 1) * a * 255).astype(np.uint8)), (X, Y))
    g = np.asarray(al.filter(ImageFilter.GaussianBlur(12))).astype(np.float32) / 255
    GL.paste(Image.fromarray((np.clip(g * 1.2, 0, 1) * 255).astype(np.uint8)), (X, Y))
A.save(out + '/haende.webp', quality=86, method=6)
def wa(L, name, sc):
    L2 = L.resize((L.width // sc, L.height // sc), Image.LANCZOS); im = Image.new('RGBA', L2.size, (255, 255, 255, 0)); im.putalpha(L2); im.save(out + '/' + name, quality=85, method=6)
wa(RIM, 'haende-rand.webp', 2); wa(GL, 'haende-schein.webp', 2)
pts = {m: {k: [v[0] * S - x0, v[1] * S - y0] for k, v in meta['sets']['0']['pts'][str(m)].items()} for m in range(32)}
json.dump({'cw': cw, 'ch': ch, 'cols': cols, 'ppm': H0 / meta['ortho'] * S, 'key_m': 0.0235, 'pts': pts}, open(out + '/haende.json', 'w'))
print(cw, ch, A.size)
