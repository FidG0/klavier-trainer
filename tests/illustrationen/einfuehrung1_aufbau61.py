# einfuehrung1_aufbau61.py <prefix> <out.png> [einstellungen.json]: Runde 61 (agE, Weg 3). Baut die Hände von Einführung 1 in 2D neu auf.
# Vorlagen aus dem Modell (haende.js mit den Einstellungen aus einfuehrung1_runde60a.json plus "PASS"):
#   PASS "bg":  <prefix>_bg.png = 3D-Leinwand ohne Hände (3240x5760), <prefix>_vg.png = 2D-Vordergrund mit Alpha (1080x1920)
#   PASS "id":  <prefix>_id.png = R Gliedkennung 16*Finger+4*Glied+2, G Licht 0,5+0,5 n.l, B Tiefe; dazu window.__knochen als <prefix>_knochen.json
#   PASS "id2": <prefix>_id2.png = R Kantenlicht 1-|n.z|, G Unterarmkoordinate, B stetige Gliedkennung
# Ablauf: Hände je um die Zeigefingerspitze vergrößern (Spitzen bleiben auf der Lichtlinie), Silhouette runden, Verlauf (links Orange
# nach Rot, rechts Blau nach Cyan), weiche Lichtstufen, Fingertrennung aus Tiefensprüngen, fester heller Randstrich innen,
# Schein nur unter der Hand. Rechnet in 3facher Auflösung, verkleinert mit Lanczos. Danach WebP 97 und nachschaerfen.py.
# Runde 61b (alle Zusätze aus, solange die Einstellung fehlt; einfuehrung1_runde61.json ergibt weiter das Bild von 61): weißheiße Bahnen auf den
# Fingeroberseiten (aus den Knochen) und weicher heller Saum innen an Oberkanten (heiss, hbahn, hgl, hkante, hluecke), satter Lichtsaum außen
# mit schmaler Fuge (saumglow, sluecke), stetiger Untergrund am Unterarm ohne Bögen (unterweich). Vorlagen für 61b aus
# einfuehrung1_runde61b_pose.json (60a mit gebeugtem Zeigefinger), 2D-Einstellungen einfuehrung1_runde61b.json.
# Runde 61c: Einstellungen je Hand möglich (Name mit L oder R, z. B. heissR, hglR, hbahnR, hlaengeR, hdaumenR, kanteR, fresnelR, randkR);
# einfuehrung1_runde61c.json: linke Hand wie 61b, rechte Hand fester und satter blau mit kurzem weichem Glanz statt Röhren.
# Runde 58: Kernzone (kern, KC, kernb, kerns je Hand), Daumen ohne Fuge zum Ballen (dfuge), Daumenglanz nur zur Kuppe (hdlaenge).
# Vorlagen aus einfuehrung1_runde58_pose.json (Finger verjüngt mit Gelenkeinschnürung und Daumenballen über VJ, Finger gefächert).
import sys, json, numpy as np
from PIL import Image, ImageFilter
pre, out = sys.argv[1], sys.argv[2]
P = dict(s=1.25, dy=0.0, rim=7, saum=18, glow=[8, 28], glowk=[0.85, 0.5], stufen=[0.42, 0.62], ton=[0.5, 0.72, 0.92],
         alpha=0.88, kante=0.7, fresnel=0.4, frb=[0.25, 0.85], licht=0.25, knoechel=0.6, linie=[5, 0.8], kontakt=0.45, falte=0.4, armf=[0.0, 0.3], qs=0.7, q0=0.15, spw=0.0, glatt=0.0, armlicht=0.0, army=None, mitte=0.0, heiss=0.0, hfr=[0.35, 0.75], hl=[0.5, 0.7], hk=0.8, hb=1.2, HL1=(255, 240, 185), HL2=(255, 205, 230), HR=(200, 245, 255),
         saumglow=None, SG1=(1.0, 0.45, 0.08), SG2=(1.0, 0.2, 0.55), SGR=(0.15, 0.4, 1.0), unterweich=False, hrand=0.5, hbahn=[3.5, 5.0], hgl=[1.0, 0.85, 0.7], hkante=None, hvorn=0.0, hluecke=[2, 8], sluecke=0.0, hdaumen=1, hlaenge=1.0, randk=0.95, dfuge=0.0, hdlaenge=1.0, kern=0.0, kernb=5.0, kerns=[0.8, 0.99], KC=(255, 200, 150),
         VL=[(255, 110, 25), (235, 40, 50), (255, 70, 120)], VR=[(25, 50, 225), (40, 110, 255), (70, 200, 255)],
         EL=(255, 190, 80), ER=(80, 220, 255), SL=(255, 242, 196), SR=(200, 250, 255), GL=(1.0, 0.42, 0.15), GR=(0.2, 0.45, 1.0))
if len(sys.argv) > 3: P.update(json.load(open(sys.argv[3])))
SS = 3
bg = Image.open(f'{pre}_bg.png').convert('RGB'); Wd, Hd = bg.size
idI = Image.open(f'{pre}_id.png').convert('RGB'); id2I = Image.open(f'{pre}_id2.png').convert('RGB')
kn = json.load(open(f'{pre}_knochen.json'))
Y0 = int(0.25 * Hd)
def skal(im, seite, res):
    px, py = [v * SS for v in kn[seite]['index-finger-tip']]; s = P['s']; py2 = py + P['dy'] * SS
    ox = 0 if seite == 'L' else Wd // 2
    full = Image.new(im.mode, (Wd, Hd)); full.paste(im.crop((ox, 0, ox + Wd // 2, Hd)), (ox, 0))
    return full.transform((Wd, Hd), Image.AFFINE, (1 / s, 0, px - px / s, 0, 1 / s, py - py2 / s), resample=res).crop((0, Y0, Wd, Hd))
def kp(seite, name):
    px, py = [v * SS for v in kn[seite]['index-finger-tip']]; x, y = [v * SS for v in kn[seite][name]]; s = P['s']
    return (px + (x - px) * s, py + P['dy'] * SS + (y - py) * s - Y0)
ID = np.zeros((Hd - Y0, Wd, 3), np.uint8); ID2 = np.zeros_like(ID)
for seite in ('L', 'R'):
    a = np.asarray(skal(idI, seite, Image.NEAREST)); b = np.asarray(skal(id2I, seite, Image.NEAREST))
    m = a.sum(2) > 0; ID[m] = a[m]; ID2[m] = b[m]
def _box(a, r, ax):
    if r < 1: return a
    c = np.cumsum(np.pad(a, [(r + 1, r) if i == ax else (0, 0) for i in range(a.ndim)], mode='edge'), axis=ax, dtype=np.float64)
    n = a.shape[ax]; return ((np.take(c, np.arange(2 * r + 1, 2 * r + 1 + n), axis=ax) - np.take(c, np.arange(n), axis=ax)) / (2 * r + 1)).astype(np.float32)
def blur(x, sig):
    r = max(int(round((np.sqrt(4 * sig * sig + 1) - 1) / 2)), 0); a = x.astype(np.float32)
    for _ in range(3): a = _box(_box(a, r, 0), r, 1)
    return a
FI = ['index', 'middle', 'ring', 'pinky']
def ps(n, seite): return P.get(n + seite, P[n])   # Runde 61c: Einstellung je Hand (Name + L/R), sonst gemeinsam
def ss_(a, b, x): u = np.clip((x - a) / (b - a), 0, 1); return u * u * (3 - 2 * u)
def rl(x, dx, dy): return np.roll(np.roll(x, dy, 0), dx, 1)
def scheibe(r): return [(dx, dy) for dy in range(-r, r + 1) for dx in range(-r, r + 1) if (dx or dy) and dx * dx + dy * dy <= r * r]
if P['glatt'] > 0:   # Vieleck-Silhouette des Modells runden: Maske weichzeichnen, neu schwellen, neue Randpixel vom Nachbarn füllen
    m0 = ID.sum(2) > 0; ms = blur(m0.astype(np.float32), P['glatt'] * SS) > 0.5; voll = m0.copy()
    for _ in range(int(3 * P['glatt'] * SS)):
        offen = ms & ~voll
        if not offen.any(): break
        for dx, dy in ((1, 0), (-1, 0), (0, 1), (0, -1)):
            src = rl(voll, dx, dy) & offen & ~voll
            for arr in (ID, ID2): arr[src] = rl(arr, dx, dy)[src]
            voll |= src
    weg = ~(ms & voll); ID[weg] = 0; ID2[weg] = 0
code = ID[..., 0].astype(int); licht = ID[..., 1] / 255.0; tiefe = ID[..., 2] / 255.0
fres = ID2[..., 0] / 255.0; army = ID2[..., 1] / 255.0; V = ID2[..., 2].astype(np.float32)
maske = ID.sum(2) > 0; H, W = maske.shape
gueltig = np.isin(code, [2, 18, 22, 26, 38, 42, 46, 54, 58, 62, 70, 74, 78, 86, 90, 94])
finger = np.where(gueltig, (code - 2) // 16, -1)
arm = maske & (code == 0)
links = np.zeros((H, W), bool); links[:, :W // 2] = True
# Abstand zur Silhouette innen (wiederholtes Erodieren)
e = Image.fromarray(maske.astype(np.uint8) * 255); dist = np.zeros((H, W), np.float32); N = P['saum'] + P['rim']
for k in range(N): e = e.filter(ImageFilter.MinFilter(3)); dist += (np.asarray(e) > 0)
yy, xx = np.mgrid[0:H, 0:W].astype(np.float32)
farbe = np.zeros((H, W, 3), np.float32); kF = np.zeros_like(farbe); sF = np.zeros_like(farbe); qmap = np.zeros((H, W), np.float32)
for seite, sel in (('L', links), ('R', ~links)):
    wx, wy = kp(seite, 'wrist'); tx, ty = kp(seite, 'middle-finger-tip'); vx, vy = tx - wx, ty - wy
    t = np.clip(((xx - wx) * vx + (yy - wy) * vy) / (vx * vx + vy * vy), 0, 1)[..., None]
    c0, c1, c2 = [np.array(c, np.float32) / 255 for c in P['V' + seite]]
    g = np.where(t < 0.55, c0 + (c1 - c0) * (t / 0.55), c1 + (c2 - c1) * ((t - 0.55) / 0.45))
    if 'Q' + seite in P:   # Querverlauf außen (Kleinfinger) nach innen (Daumen), zur Spitze heller
        ax_, ay_ = kp(seite, 'pinky-finger-phalanx-proximal'); bx_, by_ = kp(seite, 'index-finger-phalanx-proximal'); ux, uy = bx_ - ax_, by_ - ay_
        q = np.clip(((xx - ax_) * ux + (yy - ay_) * uy) / (ux * ux + uy * uy) * P['qs'] + P['q0'], 0, 1)[..., None]
        co, ci = [np.array(c, np.float32) / 255 for c in P['Q' + seite]]
        g = co + (ci - co) * q; g = g + (1 - g) * P['spw'] * t ** 2; qmap[sel] = q[..., 0][sel]
    farbe[sel] = g[sel]; kF[sel] = np.array(P['E' + seite], np.float32) / 255; sF[sel] = np.array(P['S' + seite], np.float32) / 255
# Licht in weichen Stufen
ls = np.where(maske, blur(np.where(maske, licht, 0.5), 2.5 * SS), 0.5)
ls = np.where(arm, np.maximum(ls, P['armlicht']), ls)
if P['army']:   # unterhalb des Handgelenks keine dunklen Bögen, wo sich Handrand und Unterarm überdecken
    for seite, sel in (('L', links), ('R', ~links)):
        wy_ = kp(seite, 'wrist')[1]; k_ = ss_(wy_ - 70 * SS, wy_ - 20 * SS, yy)
        ls = np.where(sel & maske, ls + (np.maximum(ls, P['armlicht']) - ls) * k_, ls)
st, tn = P['stufen'], P['ton']
stufe = tn[0] + (tn[1] - tn[0]) * ss_(st[0] - 0.04, st[0] + 0.04, ls) + (tn[2] - tn[1]) * ss_(st[1] - 0.04, st[1] + 0.04, ls)
col = farbe * stufe[..., None]
# leuchtender Saum innen (Glas) und Kantenlicht aus dem Modell
innen = np.clip(1 - dist / N, 0, 1) ** 1.3
fr = blur(np.where(maske, fres, 0), 1.5 * SS)
seiteW = lambda n: np.where(links, ps(n, 'L'), ps(n, 'R')).astype(np.float32)
w = np.clip(innen * seiteW('kante') + ss_(P['frb'][0], P['frb'][1], fr) * seiteW('fresnel'), 0, 0.92)
col = col + (kF - col) * w[..., None]
col = col + sF * (P['licht'] * ss_(0.66, 0.82, ls))[..., None]
if ps('kern', 'L') or ps('kern', 'R'):   # Runde 58: hellere Kernzone in Handrücken und Fingermitten (weit weg vom Rand), Fläche bleibt satt
    mk = blur(maske.astype(np.float32), P['kernb'] * SS)
    kc = np.where(links[..., None], np.array(ps('KC', 'L'), np.float32), np.array(ps('KC', 'R'), np.float32)) / 255
    kw = np.where(links, ps('kern', 'L'), ps('kern', 'R')) * ss_(P['kerns'][0], P['kerns'][1], mk) * (0.6 + 0.4 * ss_(0.5, 0.9, ls)) * maske
    col = col + (kc - col) * kw[..., None]; del mk, kw
if P['mitte']:   # innen etwas heller als außen, ohne Weißstich (Farbton bleibt, nur Helligkeit)
    mb = blur(maske.astype(np.float32), 10 * SS); col = col + (np.minimum(col * 1.3, 1) - col) * (P['mitte'] * ss_(0.55, 0.95, mb) * maske)[..., None]
# Knöchelglanz
kg = np.zeros((H, W), np.float32)
for seite in ('L', 'R'):
    for f in ('index', 'middle', 'ring', 'pinky'):
        for nm, r_, k_ in ((f'{f}-finger-phalanx-proximal', 5.0, 1.0), (f'{f}-finger-phalanx-intermediate', 3.5, 0.6)):
            x, y = kp(seite, nm); r = r_ * SS * P['s']
            kg += k_ * np.exp(-(((xx - x) / (r * 1.4)) ** 2 + ((yy - (y - 1.5 * SS)) / r) ** 2))
kg = np.clip(kg, 0, 1) * maske
col = col + (sF - col) * (kg * P['knoechel'])[..., None]
# Fingertrennung: Tiefensprung oder Nachbarfinger
hinten = np.zeros((H, W), np.float32); vorn = np.zeros_like(hinten); kontakt = np.zeros_like(hinten)
r1 = P['linie'][0]
for dx, dy in scheibe(r1):
    f2 = rl(finger, dx, dy); t2 = rl(tiefe, dx, dy); w_ = 1 - (dx * dx + dy * dy) ** 0.5 / (r1 + 1)
    beide = (finger >= 0) & (f2 >= 0); sprung = beide & (np.abs(t2 - tiefe) > 0.012)
    wf_ = w_ * np.where(((finger == 1) & (f2 == 0)) | ((finger == 0) & (f2 == 1)), 1 - P['dfuge'], 1)   # Runde 58: Daumen wächst aus dem Ballen, keine Fuge zur Handfläche
    hinten = np.maximum(hinten, np.where(sprung & (t2 < tiefe), wf_, 0)); vorn = np.maximum(vorn, np.where(sprung & (t2 > tiefe), wf_, 0))
    nb = beide & ~sprung & (f2 != finger) & (finger >= 1) & (f2 >= 1)
    kontakt = np.maximum(kontakt, np.where(nb, w_, 0))
hinten = blur(hinten, 0.7 * SS); vorn = blur(vorn, 0.6 * SS); kontakt = blur(kontakt, 1.4 * SS)
col = col * (1 - P['linie'][1] * hinten - P['kontakt'] * kontakt)[..., None]
col = col + (kF * 1.1 - col) * (0.75 * vorn)[..., None]
# Gelenkfalten: glatte Linie, wo die stetige Gliedkennung die Mitte zwischen zwei Gliedern kreuzt
M1 = np.where(finger >= 2, 16 * finger + 8, np.where(finger == 1, 24, -1)).astype(np.float32)
M2 = np.where(finger >= 2, 16 * finger + 12, -1).astype(np.float32)
falte = np.zeros((H, W), np.float32)
for M in (M1, M2):
    sg = np.sign(V - M)
    for dx, dy in scheibe(2):
        x2 = (rl(sg, dx, dy) != sg) & (rl(finger, dx, dy) == finger) & (M >= 0)
        falte = np.maximum(falte, x2 * (1 - (dx * dx + dy * dy) ** 0.5 / 3))
falte = blur(falte, 0.8 * SS)
col = col * (1 - P['falte'] * np.clip(falte * 1.5, 0, 1))[..., None]
if P['heiss']:   # Runde 61b: weißheiße Lichter innen, auf Oberkanten (streifend und zum Licht gewandt) und über den Knöcheln
    hot = ss_(P['hfr'][0], P['hfr'][1], fr) * ss_(P['hl'][0], P['hl'][1], ls) * maske * P['hrand']
    # Bahnen entlang der Fingeroberseiten: vom Knöchel über die Gelenke zur Spitze, leicht nach oben versetzt, nur auf dem eigenen Finger
    for seite in ('L', 'R'):
        sig, off = ps('hbahn', seite)[0] * SS, ps('hbahn', seite)[1] * SS; hgl_ = ps('hgl', seite)
        for fi, f in enumerate(['thumb'] + FI):
            if f == 'thumb' and not ps('hdaumen', seite): continue
            kette = ['thumb-phalanx-proximal', 'thumb-phalanx-distal', 'thumb-tip'] if f == 'thumb' else [f'{f}-finger-phalanx-proximal', f'{f}-finger-phalanx-intermediate', f'{f}-finger-phalanx-distal', f'{f}-finger-tip']
            pk = [np.array(kp(seite, k_), np.float32) - [0, off] for k_ in kette]
            eigen = blur((finger == fi + 1).astype(np.float32), 1.5 * SS) * maske
            for si in range(len(pk) - 1):
                A_, B_ = pk[si], pk[si + 1]
                if si == len(pk) - 2: B_ = A_ + (B_ - A_) * 0.75   # vor der Spitze auslaufen
                B_ = A_ + (B_ - A_) * ps('hlaenge', seite)   # 61c: kürzere Glanzstücke statt durchgehender Röhre
                if f == 'thumb': A_ = B_ + (A_ - B_) * ps('hdlaenge', seite)   # Runde 58: Daumenglanz nur zur Kuppe hin, keine Röhre über den Ballen
                x0, x1 = int(max(min(A_[0], B_[0]) - 4 * sig, 0)), int(min(max(A_[0], B_[0]) + 4 * sig, W)); y0, y1 = int(max(min(A_[1], B_[1]) - 4 * sig, 0)), int(min(max(A_[1], B_[1]) + 4 * sig, H))
                if x1 <= x0 or y1 <= y0: continue
                px_, py_ = xx[y0:y1, x0:x1], yy[y0:y1, x0:x1]; d_ = B_ - A_; L2 = max(float(d_ @ d_), 1.0)
                tt = np.clip(((px_ - A_[0]) * d_[0] + (py_ - A_[1]) * d_[1]) / L2, 0, 1)
                dd = (px_ - A_[0] - tt * d_[0]) ** 2 + (py_ - A_[1] - tt * d_[1]) ** 2
                k_ = np.exp(-dd / (2 * sig * sig)) * (hgl_[si] if si < len(hgl_) else hgl_[-1])
                hot[y0:y1, x0:x1] = np.maximum(hot[y0:y1, x0:x1], k_ * eigen[y0:y1, x0:x1])
    if P['hkante']:   # weicher weißheißer Saum innen an den Rändern, an Oberkanten stärker (Bildschirmnormale nach oben)
        gm = blur(maske.astype(np.float32), P['hkante'][0] * SS); gy = np.gradient(gm, axis=0); gx = np.gradient(gm, axis=1)
        upw = ss_(-0.3, 0.7, gy / (np.sqrt(gx * gx + gy * gy) + 1e-6))
        kb = (1 - ss_(0.5, P['hkante'][1], gm)) * (P['hkante'][2] + (1 - P['hkante'][2]) * upw) * maske * ss_(P['rim'] + P['hluecke'][0], P['rim'] + P['hluecke'][1], dist)   # Abstand zum Randstrich, damit er fest bleibt
        hot = np.maximum(hot, kb * P['hkante'][3]); del gm, gy, gx, upw, kb
    hot = np.maximum(hot, blur(vorn, 2.0 * SS) * P['hvorn'])
    hot = blur(np.maximum(hot, kg * P['hk']), P['hb'] * SS) * maske
    h1, h2, hr = [np.array(c, np.float32) / 255 for c in (P['HL1'], P['HL2'], P['HR'])]
    hc = np.where(links[..., None], h1 + (h2 - h1) * qmap[..., None], hr)
    col = col + (hc - col) * np.clip(seiteW('heiss') * hot, 0, 1)[..., None]
# fester heller Randstrich innen an der Silhouette (etwa 2,3 px auf 1080)
rimw = np.clip((P['rim'] - dist) / 2.0, 0, 1) * maske
col = col + (sF - col) * (rimw * seiteW('randk'))[..., None]
col = np.clip(col, 0, 1)
# Deckkraft: innen leicht durchscheinend, Unterarm blendet aus
armfade = 1 - ss_(P['armf'][0], P['armf'][1], army)
if P['army']:   # Ausblenden nach Bildzeile statt Unterarmkoordinate (keine Sprünge, wo sich die Unterarmröhre überdeckt)
    armfade = np.zeros((H, W), np.float32)
    for seite, sel in (('L', links), ('R', ~links)):
        wy_ = kp(seite, 'wrist')[1]; armfade[sel] = (1 - ss_(wy_ + P['army'][0] * SS, wy_ + P['army'][1] * SS, yy))[sel]
alpha = np.where(maske, P['alpha'] + (1 - P['alpha']) * innen, 0) * np.where(arm | bool(P['army']), armfade, 1)
# Hintergrund mit Schein unter der Hand
B = np.asarray(bg.crop((0, Y0, Wd, Hd))).astype(np.float32) / 255
mfa = np.where(maske, np.where(arm | bool(P['army']), armfade, 1), 0).astype(np.float32)
schein = np.zeros((H, W, 3), np.float32)
for r, k in zip(P['glow'], P['glowk']):
    g = blur(mfa, r * SS)
    schein += (g * k)[..., None] * np.where(links[..., None], np.array(P['GL'], np.float32), np.array(P['GR'], np.float32))
if P['saumglow']:   # Runde 61b: satter Lichtsaum außen am Randstrich, links Orange bis Pink, rechts Blau
    gq = blur(mfa, P['saumglow'][0] * SS) * P['saumglow'][1]
    if P['sluecke']: sl_ = P['sluecke'] if isinstance(P['sluecke'], list) else [P['sluecke'], 1.2]; gq = gq * (1 - ss_(0.04, sl_[0], blur(maske.astype(np.float32), sl_[1] * SS)))   # schmale dunkle Fuge direkt außen, Kante bleibt fest
    s1, s2, sr = [np.array(c, np.float32) for c in (P['SG1'], P['SG2'], P['SGR'])]
    schein += gq[..., None] * np.where(links[..., None], s1 + (s2 - s1) * qmap[..., None], sr)
Bg = 1 - (1 - B) * (1 - np.clip(schein, 0, 1))   # Schein nur außerhalb sichtbar; durch die Hand scheint die Klaviatur, nicht der Schein
unter = np.where((maske & ~arm)[..., None], B, Bg) if not P['unterweich'] else B * mfa[..., None] + Bg * (1 - mfa[..., None])   # 61b: stetig, keine Bögen am Unterarm
C = unter * (1 - alpha[..., None]) + col * alpha[..., None]
full = np.asarray(bg).astype(np.float32) / 255; full = full.copy(); full[Y0:] = C
img = Image.fromarray((np.clip(full, 0, 1) * 255 + 0.5).astype(np.uint8)).resize((Wd // SS, Hd // SS), Image.LANCZOS).convert('RGBA')
img.alpha_composite(Image.open(f'{pre}_vg.png').convert('RGBA'))
img.convert('RGB').save(out); print('fertig', out, img.size)
