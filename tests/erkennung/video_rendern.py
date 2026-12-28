"""Eigene Falling-Notes-Testvideos für die Video-Erkennung (ktvideo.js), 13.12.2026.

Alles selbst gezeichnet (numpy + ffmpeg), keine fremde Optik, keine fremden Videos. Die Töne kommen aus den
Wahrheitslisten von testset.py ([[start_s, ende_s, midi, hand, stärke], ...]), der Ton aus <id>__sauber.m4a.

Stile (decken typische Lernvideos ab):
  klassisch  1280x720, volle 88 Tasten, dunkler Hintergrund, links grün, rechts blau, helle Kante
  hoch       720x1280 Hochformat, nur 4 Oktaven Ausschnitt, Leuchten und Verlauf, links orange, rechts pink
  einfarbig  1280x720, beide Hände gleiche Farbe, runde Ecken, Glühen und Funken an der Trefferlinie, crf 28
  tutorial   854x480 gefilmtes Klavier ohne fallende Blöcke (Aufnahme von vorn oben), Ausschnitt 5 Oktaven, nur Hände; die Töne kommen
             hier aus der Tonerkennung, gemessen wird die Handzuordnung aus dem Video (video_haende.js)
  gefilmt    854x480 wie ein gefilmtes Klavier mit Falling Notes darüber (13.12., nach Marvins Video Old Doll): eine Farbe (lila),
             Blöcke breiter als die Taste, weißer Rauch um die Blöcke über der Tastatur, Tastenlicht und Gesamthelligkeit schwanken,
             echte Hände (dunkel, unter lila Licht lila überstrahlt) mit Fingern auf den Tasten und Armen darunter, crf 30
  nebeneinander  wie gefilmt, aber die Handflächen liegen nie übereinander (27.12.). In „gefilmt“ zeichnet das Stück „eng“ beide Hände
             an dieselbe Stelle, eine über die andere. Das gibt es in echt nicht, und kein Verfahren kann daraus die Hand lesen. Für die
             Handzuordnung bei eng stehenden Händen zählt dieses Video: video_rendern.py <ordner> nebeneinander eng
  hell       1280x720, heller Hintergrund, kräftige Blöcke mit dunklem Rand (22.12.)
  schrift    1280x720, Vorspann mit Titel ohne Tastatur (3 s), Notennamen auf den Blöcken, Wasserzeichen in der Fallfläche
  umriss     1280x720, Blöcke nur als leuchtender Rahmen, innen fast durchsichtig
  reel       720x1280, Querformat-Video mittig in einem Hochkant-Bild, darüber und darunter unscharfer Hintergrund und Text (TikTok, Reels)
  lava       1280x720 (27.12., nach Marvins Video Aria Math): eine Farbe (rot), alle Blöcke 1,2 Tasten breit und um 3 Pixel neben dem
             Raster der Tasten, runde Ecken, helle blasse und dunkle Flecken im Block (wandern mit), Tonwiederholungen berühren oder
             überlappen sich (nur eine Taille trennt sie). Am besten mit dem Stück wiederholung messen.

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
    'gefilmt': dict(W=854, H=480, lo=21, hi=108, keyH=0.17, v=0.165, bg=(2, 1, 3), kb_unten=0.29,
                    farbe={'L': (125, 60, 215), 'R': (125, 60, 215)}, kante=False, glow=True, rund=4, funken=False, crf=30, fps=30,
                    breit=1.15, rauch=True, haende=True, licht=True),
    'nebeneinander': dict(W=854, H=480, lo=21, hi=108, keyH=0.17, v=0.165, bg=(2, 1, 3), kb_unten=0.29,
                    farbe={'L': (125, 60, 215), 'R': (125, 60, 215)}, kante=False, glow=True, rund=4, funken=False, crf=30, fps=30,
                    breit=1.15, rauch=True, haende=True, licht=True, handabstand=4.4),
    'tutorial': dict(W=854, H=480, lo=36, hi=96, keyH=0.2, v=0.165, bg=(10, 9, 8), kb_unten=0.3,
                     farbe={'L': (125, 60, 215), 'R': (125, 60, 215)}, kante=False, glow=False, rund=0, funken=False, crf=30, fps=30,
                     haende=True, licht=True, bloecke=False),
    'hell': dict(W=1280, H=720, lo=21, hi=108, keyH=0.17, v=0.4, bg=(222, 226, 232),
                 farbe={'L': (235, 120, 40), 'R': (40, 110, 220)}, kante=False, rand=(30, 30, 40), glow=False, rund=0, funken=False, crf=23, fps=30),
    'schrift': dict(W=1280, H=720, lo=21, hi=108, keyH=0.17, v=0.4, bg=(14, 14, 20),
                    farbe={'L': (225, 70, 80), 'R': (70, 190, 120)}, kante=False, glow=False, rund=4, funken=False, crf=25, fps=30, vorspann=3.0, namen=True),
    'umriss': dict(W=1280, H=720, lo=21, hi=108, keyH=0.17, v=0.4, bg=(6, 6, 14),
                   farbe={'L': (60, 220, 230), 'R': (240, 90, 220)}, kante=False, hohl=True, glow=True, rund=0, funken=True, crf=25, fps=30),
    'reel': dict(W=720, H=404, lo=21, hi=108, keyH=0.19, v=0.4, bg=(12, 12, 18),
                 farbe={'L': (90, 200, 80), 'R': (70, 130, 235)}, kante=False, glow=False, rund=0, funken=False, crf=26, fps=30, rahmen=(720, 1280)),
    'lava': dict(W=1280, H=720, lo=21, hi=108, keyH=0.2, v=0.165, bg=(6, 4, 4),
                 farbe={'L': (215, 60, 30), 'R': (215, 60, 30)}, kante=False, glow=False, rund=6, funken=False, crf=26, fps=30,
                 breit=1.2, gleichbreit=True, flecken=True, beruehr=0.06, versatz=3),
}

# 3x5-Punktschrift für Notennamen und Titel (keine fremde Schrift)
PUNKT = {'A': '757 5', 'B': '65656', 'C': '74447', 'D': '65556', 'E': '74647', 'F': '74644', 'G': '74557', '#': '57575', 'K': '55655', 'L': '44447',
         'I': '72227', 'V': '55552', 'R': '75655', 'T': '72222', 'O': '75557', 'N': '57755', ' ': '00000'}
PUNKT['A'] = '75755'
NAMEN = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B']


def schreibe(img, text, x, y, g, farbe):
    for ch in text:
        for r, z in enumerate(PUNKT[ch]):
            for c in range(3):
                if int(z) >> (2 - c) & 1:
                    y0, x0 = max(0, y + r * g), max(0, x + c * g)
                    img[y0:max(0, y + (r + 1) * g), x0:max(0, x + (c + 1) * g)] = farbe
        x += 4 * g


def zeichne_stueck(noten, stil, ton, ziel):
    S = STILE[stil]
    W, H, fps = S['W'], S['H'], S['fps']
    kh = int(H * S['keyH']); kt = H - kh - int(H * S.get('kb_unten', 0)); v = S['v'] * H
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
        if S.get('licht'):
            return tasten_gefilmt(gedrueckt)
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

    # gefilmtes Klavier: Licht der Szene schwankt mit der Zahl klingender Töne, Tasten leicht schattiert
    verlauf = np.linspace(1.0, 0.82, kh)[:, None, None]

    def tasten_gefilmt(gedrueckt):
        hell = 0.85 if S.get('bloecke') is False else min(1.0, 0.5 + 0.1 * len(gedrueckt))
        img = np.zeros((kh, W, 3), np.float32); img[:] = np.array((205, 203, 200)) * hell
        for m, (x, w, b) in K.items():
            if not b:
                a, e = int(round(x - w / 2)), int(round(x + w / 2))
                if m in gedrueckt:
                    img[:, a:e] = np.array(gedrueckt[m]) * 0.45 + np.array((200, 185, 240)) * 0.55
                img[:, a] = img[:, a] * 0.45
        bh = int(kh * 0.6)
        for m, (x, w, b) in K.items():
            if b:
                a, e = int(round(x - w / 2)), int(round(x + w / 2))
                img[:bh, a:e] = np.array(gedrueckt[m]) * 0.9 if m in gedrueckt else (16, 15, 17)
        img[:2] = (30, 28, 32)
        return np.clip(img * verlauf, 0, 255).astype(np.uint8)

    hpos = {}
    for hk in ('L', 'R'):
        eig = [n for n in noten if n[3] == hk and n[2] in K]
        hpos[hk] = K[eig[0][2]][0] if eig else (W * 0.35 if hk == 'L' else W * 0.65)

    def haende(img, t, gedrueckt):
        eigen = {}
        for hk in ('L', 'R'):
            eig = [n for n in noten if n[3] == hk and n[2] in K and n[0] - 0.25 <= t <= n[1]]
            if not eig:
                kommt = [n for n in noten if n[3] == hk and n[2] in K and t < n[0] < t + 1.2]
                eig = kommt[:1]
            if eig:
                ziel = sum(K[n[2]][0] for n in eig) / len(eig)
                hpos[hk] += (ziel - hpos[hk]) * 0.35
            eigen[hk] = eig
        # handabstand: Zwei echte Hände liegen nie an derselben Stelle. Kommen sich die Handflächen näher, weichen beide gleich weit
        # aus, die Finger greifen weiter zur Taste (27.12., Stil nebeneinander).
        pos = dict(hpos)
        ab = S.get('handabstand', 0) * ww
        if ab and pos['R'] - pos['L'] < ab:
            mi = (pos['L'] + pos['R']) / 2
            pos['L'], pos['R'] = mi - ab / 2, mi + ab / 2
        for hk in ('L', 'R'):
            eig = eigen[hk]
            px = pos[hk]
            leucht = any(abs(K[m][0] - px) < 2.5 * ww for m in gedrueckt)
            if ab and any(n[0] <= t <= n[1] for n in eig):
                leucht = True   # wer gerade eine Taste drückt, steht im Licht dieser Taste, auch wenn die Handfläche ausgewichen ist
            haut = np.array((150, 118, 148) if leucht else (64, 33, 25), np.float32)
            dunkel = np.array((48, 25, 18), np.float32)
            # Arm nach unten, Handfläche, Finger auf den Tasten (gedrückte Finger genau über der Taste)
            yy, xx = np.mgrid[kt + int(kh * 0.55):H, max(0, int(px - 3 * ww)):min(W, int(px + 3 * ww))]
            ax = px + (yy - kt) * (0.18 if hk == 'L' else -0.18)
            arm = (np.abs(xx - ax) < 1.25 * ww) & (yy > kt + kh * 1.2)
            palm = ((xx - px) / (2.1 * ww)) ** 2 + ((yy - (kt + kh * 1.05)) / (0.5 * kh)) ** 2 < 1
            m = arm | palm
            reg = img[yy[:, 0][0]:yy[:, 0][-1] + 1, xx[0][0]:xx[0][-1] + 1]
            reg[m] = (dunkel if not leucht else haut * 0.75).astype(np.uint8)
            finger = [px + (i - 2) * 0.85 * ww for i in range(5)]
            for n in eig:
                if n[0] <= t <= n[1]:
                    i = min(range(5), key=lambda q: abs(finger[q] - K[n[2]][0]))
                    finger[i] = K[n[2]][0]
            for fx in finger:
                a, e = int(fx - 0.28 * ww), int(fx + 0.28 * ww)
                if e <= 0 or a >= W:
                    continue
                img[kt + int(kh * 0.32):kt + int(kh * 0.95), max(0, a):min(W, e)] = haut.astype(np.uint8)

    rauch = []
    rng = np.random.default_rng(7)
    funken = []
    vor = S.get('vorspann', 0)
    aW, aH = S.get('rahmen', (W, H))
    cmd = ['ffmpeg', '-v', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', '%dx%d' % (aW, aH), '-r', str(fps), '-i', '-',
           '-i', ton, '-af', 'adelay=%d:all=1' % int(vor * 1000), '-c:v', 'libx264', '-preset', 'veryfast', '-crf', str(S['crf']), '-pix_fmt', 'yuv420p',
           '-c:a', 'aac', '-b:a', '128k', '-shortest', ziel]
    pr = subprocess.Popen(cmd, stdin=subprocess.PIPE)
    sicht = [n for n in noten if n[2] in K]
    if S.get('beruehr'):
        # Tonwiederholungen berühren sich: das sichtbare Ende reicht bis zum nächsten Ton derselben Taste, jedes zweite Mal 3 Pixel darüber
        # hinaus (Überlappung). Die Wahrheit bleibt die Liste: gezählt werden weiter zwei Töne.
        letzt, sicht2 = {}, [list(n) for n in sorted(sicht, key=lambda n: n[0])]
        for i, n in enumerate(sicht2):
            q = letzt.get(n[2])
            if q is not None and 0 <= n[0] - q[1] <= S['beruehr']:
                q[1] = n[0] + (3.0 / v if i % 2 else 0.0)
            letzt[n[2]] = n
        sicht = [tuple(n) for n in sicht2]
    if vor:
        titel = np.zeros((H, W, 3), np.uint8); titel[:] = (28, 24, 40)
        schreibe(titel, 'KLAVIER', W // 2 - 14 * 16, H // 2 - 40, 16, (240, 240, 240))
        for fi in range(int(vor * fps)):
            pr.stdin.write(titel.tobytes())
    if 'rahmen' in S:
        aussen = np.zeros((aH, aW, 3), np.uint8)
        aussen[:] = (np.sin(np.linspace(0, 5, aH))[:, None, None] * 12 + np.array((46, 34, 58))).astype(np.uint8)
        schreibe(aussen, 'KLAVIER TITEL', 90, 250, 10, (250, 250, 250)); schreibe(aussen, 'TEIL', 260, 960, 9, (250, 220, 90))
    for fi in range(nfr):
        t = fi / fps
        img = bg.copy()
        if S.get('namen'):
            schreibe(img, 'KLAVIER', W - 260, 40, 8, (60, 60, 72))
        gedrueckt = {}
        # Blöcke: erst Leuchten, dann Körper; weiße zuerst, schwarze darüber
        aktiv = [n for n in sicht if n[0] - t < kt / v + 0.05 and n[1] > t]
        if S.get('bloecke') is False:
            aktiv = [n for n in aktiv if n[0] <= t]
        aktiv.sort(key=lambda n: K[n[2]][2])
        for s, e, p, h, _st in aktiv:
            x, w, b = K[p]
            bw = w * (S.get('breit', 0.86) if not b else (0.92 if not S.get('breit') else 1.3))
            if S.get('gleichbreit'):
                bw = ww * S['breit']
            x += S.get('versatz', 0)
            yb = kt - (s - t) * v; yt = kt - (e - t) * v
            a, c = int(round(x - bw / 2)), int(round(x + bw / 2))
            y0, y1 = int(max(0, yt)), int(min(kt, yb))
            col = np.array(S['farbe'][h], np.int16)
            if b:
                col = (col * 0.72).astype(np.int16)
            if s <= t < e:
                gedrueckt[p] = tuple(int(q) for q in col)
            if S.get('bloecke') is False:
                continue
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
            if S.get('rand'):
                blk[:, :2] = S['rand']; blk[:, -2:] = S['rand']; blk[:2] = S['rand']; blk[-2:] = S['rand']
            if S.get('hohl') and y1 - y0 > 7 and c - a > 7:
                blk[3:-3, 3:-3] = np.array(S['bg']) + col // 6
            if S.get('flecken'):
                # Flecken liegen fest im Block (Abstand zur Unterkante), damit sie mit dem Block fallen
                fr = np.random.default_rng(int(p * 7919 + s * 1000) % (2 ** 31))
                for _ in range(max(1, int((e - s) * v) // 22)):
                    fx, fy, fw, fh = fr.uniform(0.12, 0.7) * (c - a), fr.uniform(5, max(6, (e - s) * v - 6)), fr.integers(3, 6), fr.integers(3, 6)
                    hellf = fr.random() < 0.6
                    ry = int(round(yb - fy)) - y0
                    if 0 <= ry < y1 - y0:
                        blk[max(0, ry - fh):ry + 1, int(fx):int(fx) + fw] = (255, 236, 205) if hellf else (col * 0.45).astype(np.int16)
            r = S['rund']
            if r and y1 - y0 > 2 * r and c - a > 2 * r:
                yy, xx = np.mgrid[0:r, 0:r]
                aus = (yy - r + 0.5) ** 2 + (xx - r + 0.5) ** 2 > r * r
                ecke = img[y0:y1, a:c].astype(np.int16)
                for sy, sx in ((slice(0, r), slice(0, r)), (slice(0, r), slice(-r, None)), (slice(-r, None), slice(0, r)), (slice(-r, None), slice(-r, None))):
                    m2 = aus[::1 if sy.start == 0 else -1, ::1 if sx.start == 0 else -1]
                    blk[sy, sx][m2] = ecke[sy, sx][m2]
            img[y0:y1, a:c] = np.clip(blk, 0, 255).astype(np.uint8)
            if S.get('namen') and y1 - y0 > 16 and c - a > 8:
                g = max(1, (c - a) // 9)
                schreibe(img, NAMEN[p % 12], a + 2, y1 - 5 * g - 3, g, (255, 255, 255))
            if S.get('rauch') and yb > kt * 0.55 and rng.random() < 0.7:
                for _ in range(2):
                    rauch.append([x + rng.uniform(-w * 0.9, w * 0.9), rng.uniform(max(kt * 0.55, yt), yb + 4), rng.uniform(-8, 8), rng.uniform(-14, 4), 0.7])
            if S['funken'] and s <= t < e and rng.random() < 0.6:
                for _ in range(3):
                    funken.append([x + rng.uniform(-w / 2, w / 2), kt - 2, rng.uniform(-40, 40), rng.uniform(-260, -120), 0.5, col])
        # weißer Rauch (fast farblos, bleibt fast stehen)
        if S.get('rauch'):
            neu = []
            for rk in rauch:
                rk[0] += rk[2] / fps; rk[1] += rk[3] / fps; rk[4] -= 1 / fps
                if rk[4] > 0 and 1 <= rk[1] < kt - 3 and 1 <= rk[0] < W - 4:
                    yy, xx = int(rk[1]), int(rk[0])
                    hv = int(120 + 130 * rk[4])
                    img[yy:yy + 3, xx:xx + 2] = np.maximum(img[yy:yy + 3, xx:xx + 2], np.array((hv, hv - 8, hv + 6)).clip(0, 255).astype(np.uint8))
                    neu.append(rk)
            rauch = neu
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
        if S.get('bloecke') is False:
            gedrueckt = {}   # Tutorial: echte Tasten leuchten nicht
        img[kt:kt + kh] = tasten(gedrueckt)
        if S.get('haende'):
            haende(img, t, gedrueckt)
        if 'rahmen' in S:
            y = (aH - H) // 2; aussen[y:y + H] = img; img = aussen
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
                json.dump({'lo': STILE[st]['lo'], 'hi': STILE[st]['hi'], 'vorspann': STILE[st].get('vorspann', 0), 'farben_gleich': STILE[st]['farbe']['L'] == STILE[st]['farbe']['R']}, f)
            zeichne_stueck(noten, st, os.path.join(ordner, sid + '__sauber.m4a'), ziel)
            print(sid, st, '->', ziel, flush=True)


if __name__ == '__main__':
    main()
