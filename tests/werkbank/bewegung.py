# Zahlen und Film zur Handbewegung. Aufruf nur über bild.js (--bewegung, --film). Selbsttest: python3 bewegung.py --selbsttest
# Alles in Tastenbreiten (weiße Taste = 1), Kamera herausgerechnet, 60 Bilder je Sekunde.
import copy, json, subprocess, sys
import numpy as np
SCHWARZ = {1, 3, 6, 8, 10}
weiss = {}; n = 0
for m in range(21, 109):
    if m % 12 not in SCHWARZ: weiss[m] = n; n += 1
mitte = lambda m: weiss[m] + .5 if m in weiss else weiss[m - 1] + 1 + {1: -.08, 3: .08, 6: -.1, 8: 0, 10: .1}[m % 12]
LUECKE = .15    # so lange (s) darf eine Hand unsichtbar sein, ohne dass ihr Weg danach als Sprung zählt


def messen(S):
    """Je Hand: Sprünge, Tempo, Ruck, Öffnen, Treffer (der vorgesehene Finger liegt auf der Taste, waagerecht und in der Höhe), Druck, fehlende Bilder, schlimmste Stellen."""
    erg = {}
    for h in 'LR':
        da = [i for i, b in enumerate(S['bilder']) if b[h]]
        if len(da) < 5: continue
        B = [S['bilder'][i] for i in da]; t = np.array([b['t'] for b in B]); weg = int(da[-1] - da[0] + 1 - len(da))
        Z = np.array([[[p[0] / b['kw'] + b['s'], p[1] / b['kw']] for p in b[h]] for b in B])   # Bild, Finger, x/y
        lang = np.diff(t) > LUECKE
        v = np.linalg.norm(np.diff(Z, axis=0), axis=2); v[lang] = 0; ruck = np.linalg.norm(np.diff(Z, 2, axis=0), axis=2); ruck[lang[1:] | lang[:-1]] = 0
        hand = np.linalg.norm(np.diff(Z.mean(1), axis=0), axis=1); hand[lang] = 0
        auf = np.abs(np.diff(np.linalg.norm(Z[:, 4] - Z[:, 0], axis=1))); auf[lang] = 0
        # 27.12. Unter- und Übersetzen ausnehmen: „Öffnen“ misst, wie schnell sich der Abstand zwischen Daumen- und Kleinfingerkuppe ändert (die Hand soll nicht ruckartig aufgehen).
        # Beim Untersetzen wandert der Daumen mit Absicht unter der Hand zum kleinen Finger hin und danach wieder heraus, beim Übersetzen umgekehrt. Das ist der gewollte Weg des Daumens
        # und kein Aufschnappen. Gezählt wird deshalb nur außerhalb der Wechsel (vom Finger davor bis zum Finger danach, je 0,45 s Rand), für alten und neuen Stand gleich.
        N = sorted((x for x in S['noten'] if x['h'] == h and x['f']), key=lambda x: x['s'])
        for a, b in zip(N, N[1:]):
            dt, d, fa, fb = b['s'] - a['s'], (b['p'] - a['p']) * (1 if h == 'R' else -1), int(a['f']), int(b['f'])
            if .04 < dt <= .7 and (fb == 1 and 2 <= fa <= 4 and d > 0 or fa == 1 and 2 <= fb <= 4 and d < 0): auf[(t[1:] > a['s'] - .45) & (t[1:] < b['s'] + .45)] = 0
        tref, tipp = [], []
        for x in S['noten']:     # 40 ms nach dem Anschlag, dagegen 100 ms davor
            if x['h'] != h or not x['f'] or not t[0] + .12 <= x['s'] <= t[-1] - .04: continue
            i, k, f = np.argmin(abs(t - x['s'] - .04)), np.argmin(abs(t - x['s'] + .1)), int(x['f']) - 1
            if abs(t[i] - x['s'] - .04) > .03: tref.append(False); continue      # Hand gerade nicht zu sehen
            b = B[i]; y = b[h][f][1]; tref.append(bool(abs(Z[i, f, 0] - mitte(x['p'])) < .5 and b['oben'] - .3 * b['kw'] <= y <= b['unten'] + .3 * b['kw']))
            rest = [q for q in range(5) if q != f]; tipp.append(abs((Z[i, f, 1] - Z[i, rest, 1].mean()) - (Z[k, f, 1] - Z[k, rest, 1].mean())))
        stellen = []
        for i in np.argsort(-ruck.max(1)):
            if all(abs(t[i + 1] - s[0]) > .5 for s in stellen): stellen.append((round(float(t[i + 1]), 2), int(ruck[i].argmax()) + 1))
            if len(stellen) == 4: break
        erg[h] = dict(Sprünge=int((v > .35).sum()), Tempo=float(np.percentile(v, 99)), Ruck=float(np.percentile(ruck, 99)), Ruckmax=float(ruck.max()), Öffnen=float(np.percentile(auf, 99)), Hand=float(hand.max()),
                      Treffer=100 * float(np.mean(tref)) if tref else float('nan'), Druck=float(np.median(tipp)) if tipp else float('nan'), Weg=weg, Stellen=stellen)
    return erg


def urteil(alt, neu):
    """Was ist gegen den alten Stand schlechter geworden? Kleine Schwankungen zählen nicht."""
    aus = []
    for h, name in (('L', 'links'), ('R', 'rechts')):
        if h in alt and h not in neu: aus.append(f'{name}: Hand fehlt')
        if h not in alt or h not in neu: continue
        a, b = alt[h], neu[h]
        for k, rel, fest in (('Sprünge', .1, 2), ('Ruck', .1, .02), ('Ruckmax', .15, .05), ('Öffnen', .15, .02), ('Hand', .15, .05), ('Weg', 0, 0)):
            if b[k] > a[k] * (1 + rel) + fest: aus.append(f'{name}: {k} {a[k]:.3g} auf {b[k]:.3g}')
        if b['Treffer'] < a['Treffer'] - 3: aus.append(f"{name}: Treffer {a['Treffer']:.0f} auf {b['Treffer']:.0f} %")
        if b['Druck'] < a['Druck'] * .85 - .01: aus.append(f"{name}: Druck {a['Druck']:.2f} auf {b['Druck']:.2f}")
    return aus


def selbsttest():
    """Eine ruhige Hand gegen absichtlich verdorbene: jede muss auffallen, und zwar an der richtigen Zahl."""
    noten = [dict(s=1 + k * .4, p=60 + [0, 2, 4, 5, 7][k % 5], h='R', f=k % 5 + 1) for k in range(20)]; kw = 20.; gut = dict(bps=60, noten=noten, bilder=[])
    for i in range(600):
        t = i / 60; druck = [sum(max(0, 1 - abs(t - x['s'] - .04) / .1) for x in noten if x['f'] == f + 1) for f in range(5)]
        gut['bilder'].append(dict(t=t, L=None, R=[[(mitte(60 + [0, 2, 4, 5, 7][f]) - 15) * kw, 100 + 5 * druck[f]] for f in range(5)], kw=kw, s=15., oben=80, unten=140))
    def mit(tu):
        S = copy.deepcopy(gut)
        for i, b in enumerate(S['bilder']): tu(i, b)
        return urteil(messen(gut), messen(S))
    def schieb(dx, dy): return lambda i, b: b.update(R=[[x + dx * kw, y + dy * kw] for x, y in b['R']])
    faelle = {'springt ein Bild lang': (lambda i, b: schieb(1, 0)(i, b) if i % 30 == 0 else 0, 'Sprünge'), 'zwei Tasten daneben': (schieb(2, 0), 'Treffer'), 'drei Tasten zu hoch': (schieb(0, -3), 'Treffer'),
              'starre Finger': (lambda i, b: b.update(R=[[x, 100] for x, _ in b['R']]), 'Druck'), 'Hand fehlt in jedem 2. Bild': (lambda i, b: b.update(R=None) if i % 2 else 0, 'Weg'),
              'verschwindet und taucht versetzt auf': (lambda i, b: b.update(R=None) if i == 300 else schieb(3, 0)(i, b) if i > 300 else 0, 'Sprünge'), 'Hand geht ruckartig auf': (lambda i, b: b.update(R=[[x + (f - 2) * 8 * (i // 40 % 2), y] for f, (x, y) in enumerate(b['R'])]), 'Öffnen')}
    schlecht = [n for n, (tu, zahl) in faelle.items() if not any(zahl in z for z in mit(tu))]
    if urteil(messen(gut), messen(gut)) or messen(gut)['R']['Treffer'] < 99: schlecht.append('ruhige Hand ist nicht sauber')
    print('Selbsttest: ' + ('FEHLER ' + '; '.join(schlecht) if schlecht else f'alle {len(faelle)} verdorbenen Hände erkannt, die ruhige bleibt sauber')); sys.exit(bool(schlecht))


if '--selbsttest' in sys.argv: selbsttest()
d = json.load(sys.stdin)
if d.get('spitzen'):
    M = [messen(s) for s in d['spitzen']]
    print('Kleiner ist ruhiger, nur Treffer und Druck sollen hoch sein. Einheit Tastenbreiten je Bild bei 60 Bildern/s.')
    print(f"{'':22}{'Sprünge':>8}{'Tempo99':>9}{'Ruck99':>8}{'Ruckmax':>9}{'Öffnen99':>10}{'Handmax':>9}{'Treffer':>9}{'Druck':>7}{'fehlt':>7}  schlimmste Stellen (Sekunde, Finger)")
    for h, name in (('L', 'links'), ('R', 'rechts')):
        for s, m in zip(d['staende'], M):
            if h not in m: print(f'{name} {s[:14]:15} keine Hand gemessen'); continue
            m = m[h]; print(f"{name:7}{s[:14]:15}{m['Sprünge']:8}{m['Tempo']:9.3f}{m['Ruck']:8.3f}{m['Ruckmax']:9.3f}{m['Öffnen']:10.3f}{m['Hand']:9.3f}{m['Treffer']:8.0f}%{m['Druck']:7.2f}{m['Weg']:7}  " + ', '.join(f'{a:g} s F{b}' for a, b in m['Stellen']))
    if len(M) > 1: u = urteil(M[0], M[-1]); print(f"Urteil gegen {d['staende'][0]}: " + ('SCHLECHTER bei ' + '; '.join(u) if u else 'nichts schlechter'))
if d.get('film'):
    from PIL import Image, ImageDraw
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
