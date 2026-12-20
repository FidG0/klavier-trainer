# Blindrunde 5 (Paket H Runde 5, 17.12.2026 abends): Hand D (live 6.6.17) gegen K mit Schatten und L (Gemini, K halbrealistisch nachgemalt), Fang X in Glut.
# Aufruf im Ordner blind5: py blind_bau5.py  (erwartet offen/<variante>_<thema>_<stand|bewegung>.jpg aus bogen.py)
import random, shutil, os, json
random.seed(171205)
key = {}
for t in [13, 14, 15]:
    for th in ['glut', 'kristall', 'mondnacht']:
        d = 'runde/pruefer%d/%s' % (t, th); os.makedirs(d, exist_ok=True)
        shutil.copy('offen/referenz_%s.jpg' % th, d + '/vorlage.jpg')
        vs = ['D', 'K', 'L'] + (['X'] if th == 'glut' else []); random.shuffle(vs); lab = random.sample(['B', 'F', 'H', 'M', 'N', 'P', 'S', 'T'], len(vs))
        for L, v in zip(lab, vs):
            for k in ['stand', 'bewegung']:
                shutil.copy('offen/%s_%s_%s.jpg' % (v, th, k), d + '/%s_%s.jpg' % (L, 'standbilder' if k == 'stand' else k))
            key['%d/%s/%s' % (t, th, L)] = v
os.makedirs('schluessel', exist_ok=True)
json.dump(key, open('schluessel/schluessel5.json', 'w'), indent=1)
print(len(key))
