# Blindrunde 4 (Paket H, 17.12.2026 abends): Hand K (Gemini, Haltung nach Marvins Handfoto) gegen live (Hand D), nur Ausschnitt heute, Fang G in Glut.
# Aufruf im Ordner blind4: py blind_bau4.py  (erwartet offen/<variante>_<thema>_<stand|bewegung>.jpg aus bogen.py)
import random, shutil, os, json
random.seed(171204)
key = {}
for t in [10, 11, 12]:
    for th in ['glut', 'kristall', 'mondnacht']:
        d = 'runde/pruefer%d/%s' % (t, th); os.makedirs(d, exist_ok=True)
        shutil.copy('offen/referenz_%s.jpg' % th, d + '/vorlage.jpg')
        vs = ['K', 'live']; random.shuffle(vs); lab = random.sample(['B', 'F', 'K', 'N', 'P', 'S', 'T'], 2)
        for L, v in zip(lab, vs):
            for k in ['stand', 'bewegung']:
                shutil.copy('offen/%s_%s_%s.jpg' % (v, th, k), d + '/%s_%s.jpg' % (L, 'standbilder' if k == 'stand' else k))
            key['%d/%s/%s' % (t, th, L)] = v
        if th == 'glut':
            for k in ['stand', 'bewegung']: shutil.copy('offen/X_glut_%s.jpg' % k, d + '/G_%s.jpg' % ('standbilder' if k == 'stand' else k))
            key['%d/glut/G' % t] = 'fang'
os.makedirs('schluessel', exist_ok=True)
json.dump(key, open('schluessel/schluessel4.json', 'w'), indent=1)
print(len(key))
