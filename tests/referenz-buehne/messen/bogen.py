# python3 bogen.py ROH OUT  -> Zuschnitte wie Referenz und Blindbögen
import sys, os, json, random
from PIL import Image, ImageDraw, ImageFont
ROH, OUT = sys.argv[1], sys.argv[2]
import os
REF = os.path.join(os.environ.get('KT_REF', '.'), 'KT Referenz Spielansicht Thema %d.jpg')   # KT_REF = Ordner der Referenzbilder im Gehirn (50 Medien/Referenzbilder/Klavier Trainer)
REFLINE = {3: 965, 5: 940, 7: 858}   # Trefferlinie in Pixeln der Referenzbilder
UP, DN = 50, 200                      # Ausschnitt: 50 css über der Linie bis 200 css darunter, volle Breite
SZ = ['akkord', 'oktave', 'schwarz', 'elise', 'praeludium']
NAME = {'akkord': 'Akkord', 'oktave': 'Oktave', 'schwarz': 'Schwarze Tasten', 'elise': 'Für Elise', 'praeludium': 'Präludium'}
F = ImageFont.truetype('C:/Windows/Fonts/arialbd.ttf', 30)
def line_y(im):  # 15.12.: Trefferlinie = erste Zeile, in der 85 % der Breite hell sind (die alte Mittelwert-Suche fiel auf helle Hintergründe und Lichtsäulen herein, bis 230 px daneben)
    import numpy as np
    g = np.array(im.convert('L')).astype(float); fr = (g > 150).mean(1)
    for y in range(400, min(1300, im.height)):
        if fr[y] > 0.85: return y
    return 700
def crop_app(p):
    im = Image.open(p).convert('RGB'); y = line_y(im)
    out = Image.new('RGB', (768, (UP + DN) * 2)); bot = min(y + DN * 2, im.height)  # ehrlich: was darunter liegt (Leiste), wird mitgezeigt
    out.paste(im.crop((0, y - UP * 2, 768, bot)), (0, 0)); return out
def crop_ref(n):
    im = Image.open(REF % n).convert('RGB'); s = im.width / 384.0; y = REFLINE[n]
    return im.crop((0, int(y - UP * s), im.width, int(y + DN * s))).resize((768, (UP + DN) * 2), Image.LANCZOS)
def lab(im, t):
    d = ImageDraw.Draw(im); d.rectangle((0, 0, d.textlength(t, font=F) + 16, 40), fill=(0, 0, 0)); d.text((8, 4), t, font=F, fill=(255, 255, 255)); return im
os.makedirs(OUT, exist_ok=True)
TH = {'glut': 3, 'kristall': 5, 'mondnacht': 7}
for th, n in TH.items(): lab(crop_ref(n), 'Referenz').save(f'{OUT}/referenz_{th}.jpg', quality=90)
vars_ = sorted({d.rsplit('_', 1)[0] for d in os.listdir(ROH) if os.path.isdir(f'{ROH}/{d}')})
cw, ch = 640, 417
for v in vars_:
    for th in TH:
        d = f'{ROH}/{v}_{th}'
        if not os.path.isdir(d): continue
        g = Image.new('RGB', (cw * 3, ch * 2), (20, 20, 20))
        for i, s in enumerate(SZ): g.paste(lab(crop_app(f'{d}/{s}.png').resize((cw, ch), Image.LANCZOS), NAME[s]), ((i % 3) * cw, (i // 3) * ch))
        g.save(f'{OUT}/{v}_{th}_stand.jpg', quality=88)
        m = Image.new('RGB', (480 * 4, 312 * 2))
        for i in range(8): m.paste(lab(crop_app(f'{d}/bew_{i}.png').resize((480, 312), Image.LANCZOS), str(i + 1)), ((i % 4) * 480, (i // 4) * 312))
        m.save(f'{OUT}/{v}_{th}_bewegung.jpg', quality=88)
print(vars_)
