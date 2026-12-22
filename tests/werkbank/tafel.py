# Setzt die Probebilder zu einer Tafel zusammen: je Zeile Referenz, alt, neu und der Unterschied. Aufruf nur über bild.js.
import json, sys
import numpy as np
from PIL import Image, ImageChops, ImageDraw
d = json.load(sys.stdin); dpr = d['dpr']; KOPF = 22
def hol(p):
    b = Image.open(p).convert('RGB')
    if d['ausschnitt']: x, y, w, h = d['ausschnitt']; b = b.crop([round(v * dpr) for v in (x, y, x + w, y + h)])
    return b
kacheln = []
for z in d['zeilen']:
    b = [hol(p) for p in z['bilder']]; k = list(zip([z['name'] + ' ' + s for s in d['staende']], b))
    if len(b) > 1:
        diff = ImageChops.difference(b[-2], b[-1]) if b[-2].size == b[-1].size else None
        if diff is None: print(z['name'], 'andere Größe')
        else:
            m = np.asarray(diff).max(2); anteil = float((m > 8).mean() * 100); kiste = Image.fromarray(((m > 8) * 255).astype('uint8')).getbbox()
            ruhig = anteil < 0.002  # bis etwa 20 Pixel schwankt derselbe Stand von Lauf zu Lauf
            print(f"{z['name']}: {('gleich' if not (m > 8).any() else f'gleich bis auf {int((m > 8).sum())} Pixel') if ruhig else f'{anteil:.2f} % anders, stärkste Stelle {int(m.max())}'}" + (f", Bereich {[round(v / dpr) for v in kiste]}" if kiste and not ruhig else ''))
            if not ruhig: k.append((z['name'] + ' Unterschied x4', diff.point(lambda v: min(255, v * 4))))
    kacheln.append(k)
if d['ref']:
    r = Image.open(d['ref']).convert('RGB'); h = kacheln[0][0][1].height; kacheln[0].insert(0, ('Referenz', r.resize((round(r.width * h / r.height), h), Image.LANCZOS)))
# schmale Zeilen nebeneinander, breite untereinander: so passt möglichst viel lesbar in ein Bild
breit = lambda k: sum(b.width + 8 for _, b in k)
reihen = [[]]
for k in kacheln:
    if reihen[-1] and breit(reihen[-1] + k) > max(d['breite'] * 2, breit(k)): reihen.append([])
    reihen[-1] += k
W = max(map(breit, reihen)); H = sum(max(b.height for _, b in r) + KOPF * 2 for r in reihen); t = Image.new('RGB', (W, H), (18, 18, 22)); s = ImageDraw.Draw(t); y = 0
for r in reihen:
    x = 0
    for name, b in r: s.text((x + 6, y + 6), name, fill=(235, 235, 235), font_size=26); t.paste(b, (x, y + KOPF * 2)); x += b.width + 8
    y += max(b.height for _, b in r) + KOPF * 2
f = min(1, d['breite'] / W)
(t.resize((round(W * f), round(H * f)), Image.LANCZOS) if f < 1 else t).save(d['aus'], compress_level=1)
