# Blindrunde 3 (Paket H, 17.12.2026): je Prüfer und Thema zwei Ausschnitte (heute = 27 Tasten, nah = nahe Kamera Paket B), je Ausschnitt Hand I gegen Hand D, Fang G nur heute in Glut.
# Aufruf im Ordner blind3: py blind_bau3.py  (erwartet offen/<variante>_<thema>_<stand|bewegung>.jpg aus bogen.py)
import random, shutil, os, json
random.seed(171203)
key = {}
for t in [7, 8, 9]:
    for th in ['glut', 'kristall', 'mondnacht']:
        for cut, vs in [('heute', ['I', 'live']), ('nah', ['In', 'Dn'])]:
            d = 'runde/pruefer%d/%s/%s' % (t, th, cut); os.makedirs(d, exist_ok=True)
            shutil.copy('offen/referenz_%s.jpg' % th, d + '/vorlage.jpg')
            vs = vs[:]; random.shuffle(vs); lab = random.sample(['B', 'F', 'K', 'N', 'P', 'S', 'T'], 2)
            for L, v in zip(lab, vs):
                for k in ['stand', 'bewegung']:
                    shutil.copy('offen/%s_%s_%s.jpg' % (v, th, k), d + '/%s_%s.jpg' % (L, 'standbilder' if k == 'stand' else k))
                key['%d/%s/%s/%s' % (t, th, cut, L)] = v
            if th == 'glut' and cut == 'heute':
                for k in ['stand', 'bewegung']: shutil.copy('offen/X_glut_%s.jpg' % k, d + '/G_%s.jpg' % ('standbilder' if k == 'stand' else k))
                key['%d/glut/heute/G' % t] = 'fang'
os.makedirs('schluessel', exist_ok=True)
json.dump(key, open('schluessel/schluessel3.json', 'w'), indent=1)
print(len(key))
