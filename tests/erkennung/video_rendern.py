"""Eigene Falling-Notes-Testvideos für die Video-Erkennung (ktvideo.js), 13.12.2026.

Alles selbst gezeichnet (numpy + ffmpeg), keine fremde Optik, keine fremden Videos. Die Töne kommen aus den
Wahrheitslisten von testset.py ([[start_s, ende_s, midi, hand, stärke], ...]), der Ton aus <id>__sauber.m4a.

Stile (decken typische Lernvideos ab):
  klassisch  1280x720, volle 88 Tasten, dunkler Hintergrund, links grün, rechts blau, helle Kante
  hoch       720x1280 Hochformat, nur 4 Oktaven Ausschnitt, Leuchten und Verlauf, links orange, rechts pink
  einfarbig  1280x720, beide Hände gleiche Farbe, runde Ecken, Glühen und Funken an der Trefferlinie, crf 28

Aufruf (im App-Ordner):  python3 tests/erkennung/video_rendern.py <testsatz-ordner> [stil,stil] [stück,stück]
Ausgabe: <testsatz-ordner>/<stück>__video-<stil>.mp4
"""
import json, os, subprocess, sys
import numpy as np

BLK = [0, 1, 0, 1, 0, 0, 1, 0, 1, 0, 1, 0]
BOFF = {1: -0.10, 3: 0.10, 6: -0.12, 8: 0.0, 10: 0.12}   # Versatz schwarzer Tasten wie am echten Klavier


def isb(m):
    return BLK[m % 12] == 1


def tastatur(lo, hi, W, x0=0.0):
    """Tastenlage: {midi: (xmitte, breite, schwarz)} für weiße Tasten lo..hi über die Breite W"""
    weiss = [m for m in range(lo, hi + 1) if not isb(m)]
    ww = (W - 2 * x0) / len(weiss)
    K, wi = {}, {}
    for i, m in enumerate(weiss):
        wi[m] = i
        K[m] = (x0 + (i + 0.5) * ww, ww, False)
    for m in range(lo, hi + 1):
        if isb(m) and (m - 1) in wi:
            K[m] = (x0 + (wi[m - 1] + 1 + BOFF[m % 12]) * ww, ww * 0.6, True)
    return K, ww


STILE = {
    'klassisch': dict(W=1280, H=720, lo=21, hi=108, keyH=0.17, v=0.42, bg=(14, 16, 24),
                      farbe={'L': (70, 200, 90), 'R': (60, 130, 235)}, kante=True, glow=False, rund=0, funken=False, crf=23, fps=30),
    'hoch': dict(W=720, H=1280, lo=48, hi=95, keyH=0.11, v=0.33, bg=(20, 10, 22),
                 farbe={'L': (255, 140, 50), 'R': (245, 80, 170)}, kante=False, glow=True, rund=6, funken=True, crf=23, fps=30),
    'einfarbig': dict(W=1280, H=720, lo=21, hi=108, keyH=0.16, v=0.38, bg=(8, 8, 12),
                      farbe={'L': (90, 210, 230), 'R': (90, 210, 230)}, kante=False, glow=True, rund=8, funken=True, crf=28, fps=30),
}


def zeichne_stueck(noten, stil, ton, ziel):
    S = STILE[stil]
    W, H, fps = S['W'], S['H'], S['fps']
    kh = int(H * S['keyH']); kt = H - kh; v = S['v'] * H
    lo, hi = S['lo'], S['hi']
    # Hochformat-Ausschnitt: Töne außerhalb gehören nicht ins Bild; die Stücke liegen dafür passend (siehe Messung)
    K, ww = tastatur(lo, hi, W)
    ende = max(n[1] for n in noten) + 1.5
    nfr = int(ende * fps)
    bg = np.zeros((H, W, 3), np.uint8); bg[:] = S['bg']
    # leichter Verlauf im Hintergrund und feine senkrechte Linien (Oktavlinien wie in vielen Lernvideos)
    grad = np.linspace(0, 18, kt).astype(np.int16)[:, None, None]
    bg[:kt] = np.clip(bg[:kt].astype(np.int16) + grad, 0, 255).astype(np.uint8)
    for m, (x, w, b) in K.items():
        if m % 12 == 0:
            bg[:kt, int(x - w / 2)] = np.clip(bg[:kt, int(x - w / 2)].astype(np.int16) + 14, 0, 255)

    def tasten(gedrueckt):
        img = np.zeros((kh, W, 3), np.uint8); img[:] = (235, 235, 232)
        for m, (x, w, b) in K.items():
            if not b:
                a, e = int(round(x - w / 2)), int(round(x + w / 2))
                if m in gedrueckt:
                    img[2:, a:e] = gedrueckt[m]
                img[:, a] = (60, 60, 60)
        bh = int(kh * 0.62)
        for m, (x, w, b) in K.items():
            if b:
                a, e = int(round(x - w / 2)), int(round(x + w / 2))
                img[:bh, a:e] = gedrueckt.get(m, (18, 18, 20))
                if m not in gedrueckt:
                    img[bh - 4:bh, a:e] = (45, 45, 50)
        img[:3] = (40, 40, 40)
        return img

    rng = np.random.default_rng(7)
    funken = []
    cmd = ['ffmpeg', '-v', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', '%dx%d' % (W, H), '-r', str(fps), '-i', '-',
           '-i', ton, '-c:v', 'libx264', '-preset', 'veryfast', '-crf', str(S['crf']), '-pix_fmt', 'yuv420p',
           '-c:a', 'aac', '-b:a', '128k', '-shortest', ziel]
    pr = subprocess.Popen(cmd, stdin=subprocess.PIPE)
    sicht = [n for n in noten if n[2] in K]
    for fi in range(nfr):
        t = fi / fps
        img = bg.copy()
        gedrueckt = {}
        # Blöcke: erst Leuchten, dann Körper; weiße zuerst, schwarze darüber
        aktiv = [n for n in sicht if n[0] - t < kt / v + 0.05 and n[1] > t]
        aktiv.sort(key=lambda n: K[n[2]][2])
        for s, e, p, h, _st in aktiv:
            x, w, b = K[p]
            bw = w * (0.86 if not b else 0.92)
            yb = kt - (s - t) * v; yt = kt - (e - t) * v
            a, c = int(round(x - bw / 2)), int(round(x + bw / 2))
            y0, y1 = int(max(0, yt)), int(min(kt, yb))
            col = np.array(S['farbe'][h], np.int16)
            if b:
                col = (col * 0.72).astype(np.int16)
            if s <= t < e:
                gedrueckt[p] = tuple(int(q) for q in col)
            if y1 - y0 < 1:
                continue
            if S['glow']:
                g0, g1 = max(0, y0 - 6), min(kt, y1 + 6)
                ga, gc = max(0, a - 6), min(W, c + 6)
                reg = img[g0:g1, ga:gc].astype(np.int16)
                img[g0:g1, ga:gc] = np.clip(reg + col // 5, 0, 255).astype(np.uint8)
            blk = np.empty((y1 - y0, c - a, 3), np.int16)
            if S['glow']:
                # Verlauf: oben dunkler, unten heller
                f = np.linspace(0.75, 1.1, y1 - y0)[:, None, None]
                blk[:] = np.clip(col[None, None, :] * f, 0, 255)
            else:
                blk[:] = col
            if S['kante']:
                hell = np.clip(col + 90, 0, 255)
                blk[:, :2] = hell; blk[:, -2:] = hell; blk[:2] = hell; blk[-2:] = hell
            r = S['rund']
            if r and y1 - y0 > 2 * r and c - a > 2 * r:
                yy, xx = np.mgrid[0:r, 0:r]
                aus = (yy - r + 0.5) ** 2 + (xx - r + 0.5) ** 2 > r * r
                ecke = img[y0:y1, a:c].astype(np.int16)
                for sy, sx in ((slice(0, r), slice(0, r)), (slice(0, r), slice(-r, None)), (slice(-r, None), slice(0, r)), (slice(-r, None), slice(-r, None))):
                    m2 = aus[::1 if sy.start == 0 else -1, ::1 if sx.start == 0 else -1]
                    blk[sy, sx][m2] = ecke[sy, sx][m2]
            img[y0:y1, a:c] = np.clip(blk, 0, 255).astype(np.uint8)
            if S['funken'] and s <= t < e and rng.random() < 0.6:
                for _ in range(3):
                    funken.append([x + rng.uniform(-w / 2, w / 2), kt - 2, rng.uniform(-40, 40), rng.uniform(-260, -120), 0.5, col])
        # Trefferlinie mit Glühen
        if S['glow']:
            img[kt - 4:kt] = np.clip(img[kt - 4:kt].astype(np.int16) + 60, 0, 255)
        # Funken
        neu = []
        for fk in funken:
            fk[0] += fk[2] / fps; fk[1] += fk[3] / fps; fk[3] += 300 / fps; fk[4] -= 1 / fps
            if fk[4] > 0 and 0 <= fk[1] < kt - 1 and 0 <= fk[0] < W - 2:
                yy, xx = int(fk[1]), int(fk[0])
                img[yy:yy + 2, xx:xx + 2] = np.clip(fk[5] + 100, 0, 255)
                neu.append(fk)
        funken = neu
        img[kt:] = tasten(gedrueckt)
        pr.stdin.write(img.tobytes())
    pr.stdin.close(); pr.wait()


def main():
    ordner = sys.argv[1] if len(sys.argv) > 1 else '/tmp/kt-erk-set'
    stile = sys.argv[2].split(',') if len(sys.argv) > 2 else list(STILE)
    stuecke = sys.argv[3].split(',') if len(sys.argv) > 3 else ['elise-schnell', 'akkorde', 'laeufe', 'eng', 'weit']
    for sid in stuecke:
        noten = json.load(open(os.path.join(ordner, sid + '.json')))
        for st in stile:
            ziel = os.path.join(ordner, sid + '__video-' + st + '.mp4')
            with open(ziel[:-4] + '.json', 'w') as f:
                json.dump({'lo': STILE[st]['lo'], 'hi': STILE[st]['hi'], 'farben_gleich': STILE[st]['farbe']['L'] == STILE[st]['farbe']['R']}, f)
            zeichne_stueck(noten, st, os.path.join(ordner, sid + '__sauber.m4a'), ziel)
            print(sid, st, '->', ziel, flush=True)


if __name__ == '__main__':
    main()
