# Zahlen und Film zur Handbewegung. Aufruf nur über bild.js (--bewegung, --film).
# Alles in Tastenbreiten (weiße Taste = 1), Kamera herausgerechnet, 60 Bilder je Sekunde.
import json, subprocess, sys
import numpy as np
from PIL import Image, ImageDraw
d = json.load(sys.stdin)
SCHWARZ = {1, 3, 6, 8, 10}
weiss = {}; n = 0
for m in range(21, 109):
    if m % 12 not in SCHWARZ: weiss[m] = n; n += 1
mitte = lambda m: weiss[m] + .5 if m in weiss else weiss[m - 1] + 1 + {1: -.08, 3: .08, 6: -.1, 8: 0, 10: .1}[m % 12]


def messen(S):
    """Je Hand: Sprünge (Kuppe über 0,35 Tasten in einem Bild), Ruck (Änderung des Tempos), Treffer (eine Kuppe auf der Taste), Druck (sichtbare Bewegung des Fingers beim Anschlag), schlimmste Stellen."""
    erg, bps = {}, S['bps']
    for h in 'LR':
        B = [b for b in S['bilder'] if b[h]]
        if len(B) < 5: continue
        t = np.array([b['t'] for b in B]); Z = np.array([[[p[0] / b['kw'] + b['s'], p[1] / b['kw']] for p in b[h]] for b in B])   # Bild, Finger, x/y
        luecke = np.diff(t) > 1.5 / bps; v = np.linalg.norm(np.diff(Z, axis=0), axis=2); v[luecke] = 0
        ruck = np.linalg.norm(np.diff(Z, 2, axis=0), axis=2); ruck[luecke[1:] | luecke[:-1]] = 0
        hand = np.linalg.norm(np.diff(Z.mean(1), axis=0), axis=1); weite = np.linalg.norm(Z[:, 4] - Z[:, 0], axis=1); auf = np.abs(np.diff(weite)); auf[luecke] = 0
        tref, tipp = [], []
        for x in S['noten']:     # welche Kuppe liegt 40 ms nach dem Anschlag auf der Taste, und bewegt sie sich beim Anschlag gegen die Hand?
            if x['h'] != h or not t[0] + .12 <= x['s'] <= t[-1] - .04: continue
            i, k = np.argmin(abs(t - x['s'] - .04)), np.argmin(abs(t - x['s'] + .1)); ab = abs(Z[i, :, 0] - mitte(x['p'])); f_ = ab.argmin(); tref.append(ab[f_] < .45)
            rest = [q for q in range(5) if q != f_]; tipp.append(abs((Z[i, f_, 1] - Z[i, rest, 1].mean()) - (Z[k, f_, 1] - Z[k, rest, 1].mean())))
        stellen = []
        for i in np.argsort(-ruck.max(1)):
            if all(abs(t[i + 1] - s[0]) > .5 for s in stellen): stellen.append((round(float(t[i + 1]), 2), int(ruck[i].argmax()) + 1, float(ruck[i].max())))
            if len(stellen) == 4: break
        erg[h] = dict(Sprünge=int((v > .35).sum()), Tempo=float(np.percentile(v, 99)), Ruck=float(np.percentile(ruck, 99)), Ruckmax=float(ruck.max()), Öffnen=float(np.percentile(auf, 99)), Hand=float(hand.max()),
                      Treffer=100 * float(np.mean(tref)) if tref else float('nan'), Druck=float(np.median(tipp)) if tipp else float('nan'), Stellen=stellen)
    return erg


if d.get('spitzen'):
    M = [messen(s) for s in d['spitzen']]
    print('Kleiner ist ruhiger, nur Treffer und Druck sollen hoch sein. Einheit Tastenbreiten je Bild bei 60 Bildern/s.')
    print(f"{'':22}{'Sprünge':>8}{'Tempo99':>9}{'Ruck99':>8}{'Ruckmax':>9}{'Öffnen99':>10}{'Handmax':>9}{'Treffer':>9}{'Druck':>7}  schlimmste Stellen (Sekunde, Finger)")
    for h, name in (('L', 'links'), ('R', 'rechts')):
        for s, m in zip(d['staende'], M):
            if h not in m: print(f'{name} {s[:14]:15} keine Hand gemessen'); continue
            m = m[h]; print(f"{name:7}{s[:14]:15}{m['Sprünge']:8}{m['Tempo']:9.3f}{m['Ruck']:8.3f}{m['Ruckmax']:9.3f}{m['Öffnen']:10.3f}{m['Hand']:9.3f}{m['Treffer']:8.0f}%{m['Druck']:7.2f}  " + ', '.join(f'{a:g} s F{b}' for a, b, _ in m['Stellen']))
if d.get('film'):
    F = d['film']; anz = min(map(len, F)); reihen = [[Image.open(f['datei']).convert('RGB') for f in f_[:anz]] for f_ in F]; b, h = reihen[0][0].size; zeiten = [f['t'] for f in F[0][:anz]]
    # Bogen: je Stand eine Zeile, höchstens 12 Bilder je Reihe
    je = min(12, anz, max(1, d['breite'] // max(90, min(b, d['breite'] // 6)))); bl = (anz + je - 1) // je; f = min(1, d['breite'] / (je * b)); kb, kh = round(b * f), round(h * f)
    bogen = Image.new('RGB', (je * kb, bl * (len(F) * kh + 18)), (18, 18, 22)); z = ImageDraw.Draw(bogen)
    for i in range(anz):
        x, y = i % je * kb, i // je * (len(F) * kh + 18); z.text((x + 4, y + 2), f'{zeiten[i]:.2f} s', fill=(235, 235, 235), font_size=13)
        for r, bilder in enumerate(reihen): bogen.paste(bilder[i].resize((kb, kh), Image.LANCZOS), (x, y + 18 + r * kh))
    bogen.save(d['aus'] + '.jpg', quality=90)
    B, H = b * len(F) // 2 * 2, h // 2 * 2; p = subprocess.Popen(['ffmpeg', '-y', '-loglevel', 'error', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', f'{B}x{H}', '-r', str(d['bps']), '-i', '-', '-c:v', 'libx264', '-crf', '20', '-pix_fmt', 'yuv420p', d['aus'] + '.mp4'], stdin=subprocess.PIPE)
    for i in range(anz):
        t = Image.new('RGB', (B, H))
        for r, bilder in enumerate(reihen): t.paste(bilder[i], (r * b, 0))
        p.stdin.write(t.tobytes())
    p.stdin.close(); p.wait()
    print(f"Oben nach unten: {', '.join(d['staende'])}\n{d['aus']}.jpg  Bogen, {anz} Bilder je Stand\n{d['aus']}.mp4  nebeneinander, {d['bps']} Bilder/s")
