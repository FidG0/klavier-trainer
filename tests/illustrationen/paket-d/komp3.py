# komp3.py <hand_rgba.png> <out.png> [json mit Noten]
# Einführung 3 (quadratisch): Hintergrund, Glasnoten wie Bild 1, Linie, Aufprall, Blender-Ebene, Leuchten
import sys, os, json, numpy as np
from PIL import Image, ImageFilter, ImageDraw, ImageFont
from scipy.ndimage import gaussian_filter
hp, out = sys.argv[1:3]
W = H = 1080; LY = int((float(sys.argv[4]) if len(sys.argv) > 4 else 0.40) * H)
KF = float(sys.argv[5]) if len(sys.argv) > 5 else 0.70   # Vorderkante der Tasten (Bildanteil)
yy, xx = np.mgrid[0:H, 0:W].astype(np.float32)
FONT = '/home/claude/w/outfit600.ttf'
def blur(x, r):
    if x.ndim == 3: return np.stack([blur(x[..., c], r) for c in range(x.shape[2])], -1)
    return gaussian_filter(x.astype(np.float32), r, mode='nearest')
def screen(a, b): return 1 - (1 - a) * (1 - np.clip(b, 0, 1))
def c3(v): return np.array(v, np.float32) / 255
# ---------- Hintergrund ----------
top, mid, low = c3([8, 6, 18]), c3([46, 20, 92]), c3([12, 9, 26])
t1 = np.clip(yy / LY, 0, 1)[..., None] ** 2.2
t2 = np.clip((yy - LY) / (0.35 * H), 0, 1)[..., None]
B = np.where((yy < LY)[..., None], top + (mid - top) * t1, mid + (low - mid) * np.sqrt(t2))
t = xx / W
def grad(t):
    c1, c2, c3_ = np.array([1.0, 0.45, 0.08]), np.array([0.72, 0.3, 1.0]), np.array([0.15, 0.5, 1.0])
    a = np.clip(t * 2, 0, 1)[..., None]; b = np.clip(t * 2 - 1, 0, 1)[..., None]
    return np.where((t < 0.5)[..., None], c1 + (c2 - c1) * a, c2 + (c3_ - c2) * b)
G = grad(t)
rng = np.random.default_rng(11)
BGP = sys.argv[6] if len(sys.argv) > 6 else None
if BGP:   # Hintergrund aus Bild 1 (ohne Noten), Ausschnitt um die Lichtlinie (Bild 1: Linie bei 765 von 1920)
    bgi = np.asarray(Image.open(BGP).convert('RGB')).astype(np.float32) / 255
    y0 = 765 - LY; B = bgi[y0:y0 + H, :W] * 0.92
# Sterne
st = np.zeros((H, W), np.float32)
for _ in range(0 if BGP else 110):
    x, y = rng.uniform(0, W), rng.uniform(0, LY * 0.92); r = rng.uniform(0.6, 2.2); k = rng.uniform(0.25, 0.9)
    st += k * np.exp(-((xx - x) ** 2 + (yy - y) ** 2) / (2 * r * r))
B = screen(B, (blur(st, 0.6) * 0.9)[..., None] * np.array([0.92, 0.88, 1.0]))
# Notenbahnen: schwache senkrechte Bahnen zwischen den Tasten
for x0 in (np.arange(0.06, 1.0, 0.0585 * 2) * W if not BGP else []):
    lane = np.exp(-((xx - x0) / 3.5) ** 2) * np.clip(yy / LY, 0, 1) ** 2 * (yy < LY)
    B = screen(B, (lane * 0.10)[..., None] * G)
# Strahlen über der Linie
rays = np.zeros((H, W), np.float32)
for x0 in rng.uniform(0.03, 0.97, 22) * W:
    w = rng.uniform(4, 14); h = rng.uniform(0.08, 0.22) * H; k = rng.uniform(0.2, 0.7)
    rays += k * np.exp(-((xx - x0) / w) ** 2) * np.where(yy < LY, np.exp(-(LY - yy) / h), 0)
rays = blur(rays * 0.45, 3)
# Dunst über der Linie (violett)
dunst = np.exp(-((xx - W / 2) / (W * 0.55)) ** 2) * np.exp(-((yy - LY + 30) / 70) ** 2) * 0.22
B = screen(B, (rays * 0.8 + dunst)[..., None] * G)

# ---------- Glasnoten ----------
NF = {
    'orange': dict(rand=[254, 222, 149], innen=[242, 80, 40], innen2=[231, 70, 40], kern=[192, 58, 56]),
    'blau': dict(rand=[120, 230, 252], innen=[10, 110, 252], innen2=[9, 65, 247], kern=[10, 40, 180]),
    'violett': dict(rand=[225, 190, 255], innen=[140, 70, 255], innen2=[110, 50, 230], kern=[80, 30, 160]),
}
def kapselmaske(x0, y0, x1, y1, ss=4, grow=0.0):
    w, h = x1 - x0, y1 - y0
    im = Image.new('L', (W * ss, H * ss), 0); d = ImageDraw.Draw(im)
    d.rounded_rectangle([(x0 - grow) * ss, (y0 - grow) * ss, (x1 + grow) * ss, (y1 + grow) * ss], radius=(w / 2 + grow) * ss, fill=255)
    return np.asarray(im.resize((W, H), Image.LANCZOS)).astype(np.float32) / 255
def glasnote(B, n):
    F = {k: c3(v) for k, v in NF[n['f']].items()}
    cx, w, y0, y1 = n['cx'], n['w'], n['y0'], n['y1']
    x0, x1 = cx - w / 2, cx + w / 2; h = y1 - y0; r = w / 2
    add = np.zeros((H, W, 3), np.float32)
    # Lichtschweif nach oben
    tl = h * n.get('schweif', 0.9)
    tr = np.where((yy > y0 - tl) & (yy < y0 + r) & (np.abs(xx - cx) < w * 0.32), 1.0, 0.0)
    ty = np.clip((yy - (y0 - tl)) / (tl + r), 0, 1)
    trail = tr * (0.22 * np.clip(ty / 0.7, 0, 1) + np.clip((ty - 0.7) / 0.3, 0, 1) * 0.23)
    add += blur(trail, w * 0.18)[..., None] * F['innen']
    # Schein, senkrecht gestreckt
    sy = max(1, h / w * 0.55); d2 = ((xx - cx) ** 2 + ((yy - (y0 + y1) / 2) / sy) ** 2)
    add += (0.3 * np.exp(-d2 / (2 * (w * 1.0) ** 2)) + 0.32 * np.exp(-d2 / (2 * (w * 0.45) ** 2)))[..., None] * F['innen'] * n.get('schein', 1.0)
    B = screen(B, add)
    # Kapsel
    M = kapselmaske(x0, y0, x1, y1)[..., None]
    u = np.clip((xx - x0) / w, 0, 1)
    stops = [(0, F['rand']), (0.2, F['innen']), (0.5, F['innen2']), (0.8, F['innen']), (1, F['rand'])]
    col = np.zeros((H, W, 3), np.float32)
    for (a, ca), (b, cb) in zip(stops[:-1], stops[1:]):
        m = ((u >= a) & (u <= b))[..., None]; f = ((u - a) / (b - a))[..., None]
        col = np.where(m, ca + (cb - ca) * f, col)
    v = np.clip((yy - y0) / h, 0, 1)
    wv = np.interp(v, [0, 0.3, 1], [0.35, 0.05, 0.12])[..., None]
    col = col + (1 - col) * wv
    hl = kapselmaske(x0 + w * 0.2, y0 + r * 0.6, x0 + w * 0.32, y1 - r * 0.7)[..., None]
    col = col + (1 - col) * hl * 0.3
    if n.get('z'):
        ly = y1 - h * 0.2; kg = np.clip(1 - np.sqrt((xx - cx) ** 2 + (yy - ly) ** 2) / (w * 0.75), 0, 1)[..., None]
        col = col * (1 - kg * 0.95) + F['kern'] * kg * 0.95
    B = B * (1 - M) + col * M
    # heller Rand
    ring = np.clip(kapselmaske(x0, y0, x1, y1, grow=w * 0.02) - kapselmaske(x0, y0, x1, y1, grow=-w * 0.045), 0, 1)
    B = screen(B, (blur(ring, w * 0.12) * 1.4 + ring * 0.9)[..., None] * F['rand'])
    # Buchstabe
    if n.get('z'):
        im = Image.new('L', (W, H), 0); d = ImageDraw.Draw(im)
        fnt = ImageFont.truetype(FONT, int(w * n.get('zf', 0.62)))
        d.text((cx, y1 - h * 0.2), n['z'], font=fnt, fill=255, anchor='mm')
        L = np.asarray(im).astype(np.float32)[..., None] / 255
        B = screen(B, blur(L[..., 0], w * 0.15)[..., None] * F['rand'] * 0.9)
        B = B * (1 - L) + L
    return B
NOTEN = json.load(open(sys.argv[3])) if len(sys.argv) > 3 else []
for n in NOTEN: B = glasnote(B, n)
# ---------- Linie und Aufprall ----------
lg = np.exp(-((yy - LY) / 3.0) ** 2) * 0.55 + np.exp(-((yy - LY) / 16) ** 2) * 0.3 + np.exp(-((yy - LY) / 45) ** 2) * 0.12
B = screen(B, lg[..., None] * (G * 0.9 + 0.1))
for n in NOTEN:
    if n.get('aufprall'):
        cx = n['cx']; F = c3(NF[n['f']]['rand']); I = c3(NF[n['f']]['innen'])
        d = np.sqrt((xx - cx) ** 2 + ((yy - LY) * 2.4) ** 2)
        B = screen(B, (np.exp(-(d / 26) ** 2) * 0.9)[..., None] * F + (np.exp(-(d / 110) ** 2) * 0.55)[..., None] * I)
        # Funken nach oben
        sp = np.zeros((H, W), np.float32)
        for _ in range(26):
            a = rng.uniform(-2.6, -0.55); dist = rng.uniform(14, 120); x = cx + np.cos(a) * dist; y = LY + np.sin(a) * dist * 0.8
            rr = rng.uniform(1.0, 2.6); sp += rng.uniform(0.5, 1.0) * np.exp(-((xx - x) ** 2 + (yy - y) ** 2) / (2 * rr * rr))
        B = screen(B, (blur(sp, 0.8) * 1.2 + blur(sp, 5) * 0.8)[..., None] * (F * 0.6 + I * 0.4))
# Schimmer unter der Vorderkante der Tasten (glänzende Fläche, Prüfer: leere schwarze Fläche unter der Klaviatur)
KY = KF * H
sch = np.clip((yy - KY) / 30, 0, 1) * np.where(yy > KY, np.exp(-(yy - KY) / 70), 0) * (0.12 + 0.05 * np.cos((xx / W - 0.5) * 3.1))   # weich einsetzend, keine Kante
B = screen(B, sch[..., None] * G * 0.9)
# ---------- Hand- und Klaviaturebene ----------
a = np.asarray(Image.open(hp).convert('RGBA').resize((W, H), Image.LANCZOS)).astype(np.float32) / 255
rgb, al = a[..., :3], a[..., 3:4]
SAT, GAIN = 1.12, 1.3
Lm = (rgb * np.array([0.3, 0.55, 0.15], np.float32)).sum(2, keepdims=True)
rgb = np.clip((Lm + (rgb - Lm) * SAT) * GAIN, 0, 1)
# Paket D Runde 4 (Prüfer: Gummiglanz, Inneres zu hell, Spezifikation 8.2: dunkles Inneres, helle Kante)
if os.environ.get('INNEN'):
    ki = float(os.environ['INNEN'])
    a0 = al[..., 0]; inner = np.clip((blur(a0, 16) - 0.55) / 0.45, 0, 1)
    Lh = rgb.max(2)
    dunkel = 1 - ki * inner * np.clip((Lh - 0.15) / 0.5, 0, 1)
    sat = 1 + 0.25 * inner
    Lm2 = (rgb * np.array([0.3, 0.55, 0.15], np.float32)).sum(2, keepdims=True)
    rgb = np.clip((Lm2 + (rgb - Lm2) * sat[..., None]) * dunkel[..., None], 0, 1)
    rim = np.clip((a0 - blur(a0, 3.5)) * 3.0, 0, 1)[..., None]
    hm = np.clip((blur(Lh, 2) - 0.25) / 0.25, 0, 1)[..., None]   # nur an den Händen, nicht an den Tasten
    rgb = np.clip(rgb + rim * hm * (rgb * 0.7 + 0.3), 0, 1)
comp = rgb * al + B * (1 - al)
# Linie liegt hinter den Fingerspitzen, aber vor der Klaviatur-Oberkante: nochmals schwach darüber, wo keine Hand ist
lum = rgb.max(2, keepdims=True)
hi = np.clip((lum - 0.45) / 0.55, 0, 1) * al * rgb
glow = np.zeros_like(comp)
for r, wgt in ((W * 0.005, 0.45), (W * 0.018, 0.35), (W * 0.045, 0.3)):
    glow += blur(hi, r) * wgt
glow = glow * (1 - 0.85 * al)
res = screen(comp, glow * 0.9)
# unten weich ins Dunkle
fade = np.clip((yy - 0.86 * H) / (0.14 * H), 0, 1)[..., None] ** 1.5
res = res * (1 - fade) + c3([12, 9, 26]) * fade
Image.fromarray((np.clip(res, 0, 1) * 255 + 0.5).astype(np.uint8)).save(out)
