"""Lieder-Sammlung (sammlung.py) vertonen: beispiel/s-<id>.m4a, Tonlisten hinten an songs.js. Für Elise und das Präludium bleiben unangetastet.

Aufruf (im App-Ordner):  python3 tests/beispiel-lieder/erzeugen_sammlung.py [id ...]     ohne id: alle
Klang wie erzeugen.py (Salamander Grand Piano, CC BY 3.0, Alexander Holm).
"""
import json, os, re, subprocess, sys
from concurrent.futures import ProcessPoolExecutor
import numpy as np
import erzeugen as E
from sammlung import SAMMLUNG


PROBEN = {}


def _probe(f):
    x = E._hoch4(E.lade(os.path.join(E.APP, 'piano', f))[:2 ** 19])   # knapp 12 s reichen, kein Ton der Sammlung klingt länger
    return 12 * (int(f[-5]) + 1) + E.NAMEN[f[:-5]], (x, E._tiefpass(x, 1800.0))


def eins(st):
    sid, name, fn = st
    noten = sorted(fn(), key=lambda n: (n[0], n[2]))
    audio = E.rendern(noten, max(n[1] for n in noten))
    roh = ['ffmpeg', '-hide_banner', '-nostats', '-f', 'f32le', '-ar', str(E.SR), '-ac', '2', '-i', '-']
    mess = subprocess.run(roh + ['-af', 'ebur128=framelog=quiet', '-f', 'null', '-'], input=audio.astype(np.float32).tobytes(), capture_output=True).stderr.decode('utf-8', 'replace')
    audio = audio * min(10 ** ((-15.5 - float(mess.rsplit('I:', 1)[1].split('LUFS')[0])) / 20), 0.89 / max(1e-6, np.abs(audio).max()))
    ziel = os.path.join(E.APP, 'beispiel', 's-%s.m4a' % sid)
    subprocess.run(roh + ['-y', '-c:a', 'aac', '-b:a', '96k', '-movflags', '+faststart', '-metadata', 'title=' + name, '-metadata',
                          'comment=Gemeinfreie Komposition, eigene Umsetzung. Klavierklang: Salamander Grand Piano von Alexander Holm, CC BY 3.0', ziel],
                   input=audio.astype(np.float32).tobytes(), check=True, capture_output=True)
    if sid == 'gymnopedie':   # der Bass klingt mit Pedal weiter, die Hand lässt ihn aber nach einem Schlag los und springt zum Akkord
        noten = [[s, min(e, s + 0.65) if p < 45 else e, p, h] for s, e, p, h in noten]
    dur = float(subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', ziel], check=True, capture_output=True, text=True).stdout)
    return {'id': sid, 'name': name, 'dur': round(dur, 2), 'tol': 0.15, 'match': ['sammlung - ' + sid], 'src': 'eigen',
            'n': [[round(s, 3), round(e, 3), p, h] for s, e, p, h in noten]}


if __name__ == '__main__':
    nur = sys.argv[1:]
    pfad = os.path.join(E.APP, 'songs.js')
    alt = open(pfad, encoding='utf-8').read()
    kopf, rest = alt.split('window.KT_SONGS=', 1)
    liste = json.loads(rest.strip().rstrip(';'))
    # Proben nur einmal hochrechnen, die Rechenstränge erben sie (vorher rund eine Minute je Stück)
    PROBEN.update(_probe(f) for f in sorted(os.listdir(os.path.join(E.APP, 'piano'))) if f.endswith('.mp3') and '1' < f[-5] < '7')
    E.proben = lambda: PROBEN
    with ProcessPoolExecutor(3) as ex:
        neu = {x['id']: x for x in ex.map(eins, [s for s in SAMMLUNG if not nur or s[0] in nur])}
    ids = [s[0] for s in SAMMLUNG]
    alt_s = {x['id']: x for x in liste if x['id'] in ids}
    liste = [x for x in liste if x['id'] not in ids] + [neu.get(i) or alt_s[i] for i in ids if i in neu or i in alt_s]
    with open(pfad, 'w', encoding='utf-8') as f:
        f.write(kopf + 'window.KT_SONGS=' + json.dumps(liste, ensure_ascii=False, separators=(',', ':')) + ';\n')
    for x in neu.values():
        print(x['id'], x['dur'], 's', os.path.getsize(os.path.join(E.APP, 'beispiel', 's-%s.m4a' % x['id'])) // 1024, 'KB')
