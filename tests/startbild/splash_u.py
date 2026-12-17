# Paket U 17.12.: Grundbild des Startbilds (start/splash.webp, 1080 x 1920) neu, ohne fremde Bildteile.
# Niveau-Tafel 17.12. (Splash 82 %): "flach, obere Hälfte leer, Lichtschwünge um Logo und Klaviatur zu schwach".
# Das Bild liefert Nebel oben, breite Flammenfahnen links orange und rechts blau, die von der Klaviatur um das Logo
# hochsteigen, Funken, Flammenzungen an der Tastenhinterkante und den Boden. Klaviatur (#spkb), Ring, Schrift und Funken
# liegen als eigene Ebenen darüber (index.html). Lage passt zu center bottom/cover bei 384 x 782.
# Aufruf: py tests/startbild/splash_u.py start/splash.webp [vorschau.png]
import sys, math
import numpy as np, cv2
from PIL import Image

W, H, SS = 1080, 1920, 2           # Bildmaß, Überabtastung für weiche Linien
rng = np.random.default_rng(1712)
KB = 1522                          # Hinterkante der Klaviatur (tasten.py YB)


def fbm(h, w, octaves=6, base=4, seed=0, pers=0.55):
    r = np.random.default_rng(seed); out = np.zeros((h, w), np.float32); amp = 1.0; tot = 0.0
    for o in range(octaves):
        n = base * 2 ** o
        g = r.standard_normal((max(2, int(n * h / w)) + 1, n + 1)).astype(np.float32)
        out += amp * cv2.resize(g, (w, h), interpolation=cv2.INTER_CUBIC); tot += amp; amp *= pers
    out /= tot
    return (out - out.mean()) / (out.std() + 1e-6)


def ramp(stops, t):
    t = np.clip(t, 0, 1); xs = [s[0] for s in stops]
    return np.stack([np.interp(t, xs, [s[1][c] for s in stops]) for c in range(3)], -1) / 255.0


def spline(pts, n):
    pts = np.array(pts, np.float64); P = [pts[0]] + list(pts) + [pts[-1]]; out = []
    for i in range(1, len(P) - 2):
        p0, p1, p2, p3 = P[i - 1], P[i], P[i + 1], P[i + 2]
        for t in np.linspace(0, 1, n, endpoint=False):
            t2, t3 = t * t, t * t * t
            out.append(0.5 * ((2 * p1) + (-p0 + p2) * t + (2 * p0 - 5 * p1 + 4 * p2 - p3) * t2 + (-p0 + 3 * p1 - 3 * p2 + p3) * t3))
    out.append(pts[-1]); return np.array(out)


def normals(c):
    d = np.gradient(c, axis=0); d /= (np.linalg.norm(d, axis=1, keepdims=True) + 1e-9)
    return np.stack([-d[:, 1], d[:, 0]], 1)


def strand(acc, pts, cols, width):
    """zeichnet eine Linie mit Farbverlauf additiv in acc (Überabtastung SS)"""
    p = pts * SS; x0, y0 = np.floor(p.min(0)).astype(int) - 8; x1, y1 = np.ceil(p.max(0)).astype(int) + 8
    x0, y0 = max(x0, 0), max(y0, 0); x1, y1 = min(x1, acc.shape[1]), min(y1, acc.shape[0])
    if x1 <= x0 or y1 <= y0: return
    tmp = np.zeros((y1 - y0, x1 - x0, 3), np.float32); th = max(1, int(round(width * SS)))
    for i in range(len(p) - 1):
        c = cols[i]
        if c.max() < 0.004: continue
        a = (int(p[i, 0] - x0), int(p[i, 1] - y0)); b = (int(p[i + 1, 0] - x0), int(p[i + 1, 1] - y0))
        cv2.line(tmp, a, b, (float(c[0]), float(c[1]), float(c[2])), th, cv2.LINE_8)
    acc[y0:y1, x0:x1] += tmp


LEFT = [(0, (255, 226, 160)), (.08, (255, 150, 40)), (.28, (255, 104, 18)), (.5, (250, 60, 120)), (.7, (200, 60, 240)), (1, (120, 70, 255))]
RIGHT = [(0, (200, 240, 255)), (.08, (70, 190, 255)), (.3, (30, 130, 255)), (.55, (50, 80, 255)), (.78, (110, 70, 255)), (1, (150, 90, 255))]


def plume(acc, smoke, back, pal, n, spread, w0, seed, gain, tail=1.0, side=1):
    r = np.random.default_rng(seed)
    c = spline(back, 60); nr = normals(c); L = len(c); t = np.linspace(0, 1, L)
    env = np.clip(t / 0.06, 0, 1) * (1 - np.clip((t - 0.62 * tail) / (0.38 * tail), 0, 1)) ** 1.6
    for k in range(n):
        off = r.normal(0, spread)
        wob = np.cumsum(r.normal(0, 1, L)); wob = cv2.GaussianBlur(wob.reshape(-1, 1).astype(np.float32), (0, 0), 18).ravel()
        wob = wob / (np.abs(wob).max() + 1e-6) * r.uniform(10, 46)
        grow = 0.35 + 1.4 * t                                    # Fahnen werden nach oben breiter
        lat = (off * grow + wob * (0.4 + t)) * side
        pts = c + nr * lat[:, None]
        tt = np.clip(t * r.uniform(0.85, 1.15) + r.uniform(-.05, .05), 0, 1)
        flick = 0.55 + 0.45 * np.sin(t * r.uniform(8, 22) + r.uniform(0, 6.3)) ** 2
        cut = r.uniform(0.55, 1.0)                               # Strähnen enden verschieden hoch
        e = env * (1 - np.clip((t - cut) / 0.12, 0, 1))
        inten = gain * r.uniform(0.25, 1.0) * e * flick
        cols = ramp(pal, tt) * inten[:, None]
        strand(acc, pts, cols, r.choice([0.6, 0.8, 1.0, 1.4], p=[.35, .35, .2, .1]) * w0)
        if k % 4 == 0: strand(smoke, pts, cols * 0.28, 26 * w0)   # breiter Körper für das Volumen


def main():
    out = sys.argv[1]; prev = sys.argv[2] if len(sys.argv) > 2 else None
    yy, xx = np.mgrid[0:H, 0:W].astype(np.float32); X, Y = xx / W, yy / H
    # Grund: tiefes Nachtblau, unten wärmer
    base = np.zeros((H, W, 3), np.float32)
    base += np.array([10, 8, 26], np.float32) / 255 * (1 - Y[..., None] * 0.35)
    # Nebel oben und an den Seiten: violett und blau, wolkig
    n1 = fbm(H, W, 7, 3, 11); n2 = fbm(H, W, 6, 5, 23); n3 = fbm(H, W, 5, 2, 37)
    neb = np.clip(0.55 + 0.5 * n1 + 0.25 * n2, 0, None) ** 2.2
    topm = np.clip(1 - Y / 0.62, 0, 1) ** 1.1 * 0.9 + np.clip(np.abs(X - 0.5) * 2 - 0.45, 0, 1) * np.clip(1 - np.abs(Y - 0.5) / 0.32, 0, 1) * 0.7
    hole = 1 - 0.75 * np.exp(-(((X - 0.5) / 0.30) ** 2 + ((Y - 0.47) / 0.20) ** 2))   # Mitte hinter Schrift ruhig
    mixv = np.clip(0.5 + 0.5 * n3, 0, 1)[..., None]
    ncol = (np.array([118, 54, 228], np.float32) * mixv + np.array([42, 72, 232], np.float32) * (1 - mixv)) / 255
    pinkish = np.clip(n2 - 0.9, 0, 1)[..., None] * np.array([210, 60, 200], np.float32) / 255
    base += (ncol + pinkish) * (neb * topm * hole)[..., None] * 0.62
    # Flammenfahnen (Überabtastung), links orange nach violett, rechts blau nach violett
    acc = np.zeros((H * SS, W * SS, 3), np.float32); smoke = np.zeros_like(acc)
    L1 = [(330, 1500), (250, 1400), (175, 1250), (185, 1080), (130, 930), (175, 780), (290, 680), (420, 615)]
    L2 = [(260, 1505), (160, 1370), (110, 1180), (150, 1000), (100, 800), (120, 600), (60, 420), (120, 240)]
    L3 = [(420, 1500), (330, 1420), (260, 1300), (230, 1160), (250, 1010)]
    plume(acc, smoke, L1, LEFT, 60, 20, 0.8, 1, 0.62, 1.0, 1)
    plume(acc, smoke, L1, LEFT, 10, 7, 1.5, 7, 1.1, 0.95, 1)        # heller Kern der Fahne
    plume(acc, smoke, L2, LEFT, 36, 30, 0.7, 2, 0.26, 0.9, 1)
    plume(acc, smoke, L3, LEFT, 22, 16, 0.7, 3, 0.3, 0.8, 1)
    m = lambda P: [(W - x, y) for x, y in P]
    R1 = [(750, 1500), (830, 1400), (905, 1250), (895, 1080), (950, 930), (905, 780), (790, 690), (670, 640)]
    R2 = [(820, 1505), (920, 1370), (970, 1180), (930, 1000), (980, 800), (960, 600), (1020, 420), (960, 240)]
    plume(acc, smoke, R1, RIGHT, 60, 20, 0.8, 4, 0.62, 1.0, -1)
    plume(acc, smoke, R1, RIGHT, 10, 7, 1.5, 8, 1.1, 0.95, -1)
    plume(acc, smoke, R2, RIGHT, 36, 30, 0.7, 5, 0.26, 0.9, -1)
    plume(acc, smoke, m(L3), RIGHT, 22, 16, 0.7, 6, 0.3, 0.8, -1)
    # feine Strähnen oben im Nebel (Lichtfäden), quer und ruhig
    for i, (a, b, pal) in enumerate([((-40, 420), (520, 150), RIGHT), ((60, 300), (700, 60), RIGHT), ((1120, 380), (560, 120), LEFT), ((1100, 250), (430, 40), RIGHT)]):
        c = [a, ((a[0] * 2 + b[0]) / 3, (a[1] * 2 + b[1]) / 3 - 60), ((a[0] + b[0] * 2) / 3, (a[1] + b[1] * 2) / 3 + 40), b]
        plume(acc, smoke, c, [(0, (150, 110, 255)), (.5, (110, 120, 255)), (1, (200, 120, 255))], 14, 22, 0.7, 30 + i, 0.32, 1.0, 1)
    core = cv2.resize(acc, (W, H), interpolation=cv2.INTER_AREA)
    vol = cv2.resize(smoke, (W, H), interpolation=cv2.INTER_AREA)
    vol = cv2.GaussianBlur(vol, (0, 0), 22) * (0.75 + 0.5 * np.clip(fbm(H, W, 6, 6, 51) * 0.5 + 0.5, 0, 1))[..., None]
    # Flammenzungen an der Hinterkante der Klaviatur
    fl = np.zeros((H * SS, W * SS, 3), np.float32); r = np.random.default_rng(77)
    for k in range(300):
        x = r.uniform(-20, W + 20); hgt = r.uniform(20, 160) * (0.3 + 1.4 * math.exp(-((x - 335) / 120) ** 2) + 1.4 * math.exp(-((x - 755) / 120) ** 2))
        tt = np.linspace(0, 1, 24); xs = x + np.cumsum(r.normal(0, 2.2, 24)) + np.sin(tt * 3 + r.uniform(0, 6)) * 6
        ys = KB + 6 - tt * hgt; pts = np.stack([xs, ys], 1)
        warm = np.clip((620 - x) / 260, 0, 1)
        pal = [(0, (255, 250, 220)), (.25, (255, 180, 70)), (.7, (255, 90, 40)), (1, (200, 50, 120))] if warm > 0.5 else [(0, (235, 250, 255)), (.25, (110, 210, 255)), (.7, (50, 120, 255)), (1, (110, 70, 255))]
        if 0.25 < warm < 0.75 and r.random() < 0.5: pal = [(0, (255, 235, 255)), (.3, (220, 120, 255)), (1, (120, 70, 255))]
        cols = ramp(pal, tt) * ((1 - tt) ** 1.3 * r.uniform(0.25, 0.8))[:, None]
        strand(fl, pts, cols, r.uniform(1.2, 3.2))
    flame = cv2.resize(fl, (W, H), interpolation=cv2.INTER_AREA)
    # Funken: viele kleine, nahe den Fahnen und über den Tasten dichter
    sp = np.zeros((H, W, 3), np.float32); dens = cv2.GaussianBlur(core.sum(-1), (0, 0), 40); dens /= dens.max() + 1e-6
    for k in range(1400):
        x, y = int(r.uniform(0, W)), int(r.uniform(0, KB))
        if r.random() > 0.08 + 0.9 * dens[y, x] + 0.4 * (y > 1250): continue
        warm = x < W * 0.5
        col = np.array((255, 190, 90) if warm else (120, 200, 255), np.float32) / 255
        if r.random() < 0.2: col = np.array((235, 210, 255), np.float32) / 255
        cv2.circle(sp, (x, y), int(r.choice([0, 1, 1, 2])), tuple(float(v) for v in col * r.uniform(0.35, 1.0)), -1, cv2.LINE_AA)
    for k in range(900):   # ferne Sterne
        x, y = int(r.uniform(0, W)), int(r.uniform(0, H * 0.75))
        sp[y, x] += r.uniform(0.15, 0.55)
    # Boden unter der Klaviatur: Lichtflecken links orange, rechts blau
    floor = np.zeros((H, W, 3), np.float32)
    for cx, col in ((361, (255, 120, 40)), (729, (60, 140, 255))):
        g = np.exp(-(((xx - cx) / 150) ** 2 + ((yy - 1860) / 44) ** 2))[..., None]
        floor += g * np.array(col, np.float32) / 255 * 0.9
    # Licht hinter der Klaviatur (Fahnen-Fuß), weiter Schein
    foot = np.zeros((H, W, 3), np.float32)
    for cx, col in ((330, (255, 130, 40)), (750, (50, 140, 255))):
        g = np.exp(-(((xx - cx) / 260) ** 2 + ((yy - 1470) / 150) ** 2))[..., None]
        foot += g * np.array(col, np.float32) / 255 * 0.42
    light = core * 1.0 + flame * 1.25 + vol * 1.15 + foot
    bloom = sum(wt * cv2.GaussianBlur(light, (0, 0), s) for s, wt in ((3, 0.45), (12, 0.45), (36, 0.4), (90, 0.3)))
    img = base + light + bloom + sp * (1 + bloom.mean(-1, keepdims=True)) + floor
    mx = img.max(-1, keepdims=True) + 1e-6                                   # Abrollen nach dem hellsten Kanal hält die Farben satt
    img = 0.72 * img / mx * (1 - np.exp(-mx * 1.05)) + 0.28 * (1 - np.exp(-img * 1.05))
    img = np.clip(img, 0, 1) ** 0.95
    Image.fromarray((img * 255 + 0.5).astype(np.uint8)).save(out, 'WEBP', quality=86, method=6)
    if prev: Image.fromarray((img * 255 + 0.5).astype(np.uint8)).save(prev)
    print('ok', out)


if __name__ == '__main__':
    main()
