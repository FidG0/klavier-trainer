"""Erzeugt aus stuecke.py (1) die Tonlisten in songs.js und (2) passende Beispiel-Tondateien.

Aufruf (im App-Ordner):  python3 tests/beispiel-lieder/erzeugen.py <ausgabeordner>
Klang: Salamander Grand Piano (piano/, CC BY 3.0, Alexander Holm). Die Namensnennung steht in den Metadaten.
Die Länge jeder Tondatei wird gemessen und als "dur" in songs.js geschrieben: daran erkennt die App die Datei.
"""
import json, os, subprocess, sys
import numpy as np

HIER = os.path.dirname(os.path.abspath(__file__))
APP = os.path.abspath(os.path.join(HIER, '..', '..'))
sys.path.insert(0, HIER)
import stuecke  # noqa: E402

SR = 44100
NAMEN = {'C': 0, 'Ds': 3, 'Fs': 6, 'A': 9}


def lade(pfad):
    raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', pfad, '-f', 'f32le', '-ac', '1', '-ar', str(SR), '-'],
                         check=True, capture_output=True).stdout
    return np.frombuffer(raw, dtype=np.float32)


def proben():
    P = {}
    for f in os.listdir(os.path.join(APP, 'piano')):
        if not f.endswith('.mp3'):
            continue
        name, okt = f[:-5], int(f[-5])
        P[12 * (okt + 1) + NAMEN[name]] = lade(os.path.join(APP, 'piano', f))
    return P


def ton(P, midi, dauer, staerke):
    basis = min(P, key=lambda m: abs(m - midi))
    q = P[basis]
    faktor = 2 ** ((midi - basis) / 12)
    laenge = int((dauer + 0.6) * SR)
    pos = np.arange(laenge) * faktor
    pos = pos[pos < len(q) - 1]
    i = pos.astype(int); fr = pos - i
    y = q[i] * (1 - fr) + q[i + 1] * fr
    hk = np.ones(len(y), dtype=np.float32)
    los = int(dauer * SR)
    if los < len(y):
        n = len(y) - los
        hk[los:] = np.exp(-np.arange(n) / (0.11 * SR))   # Dämpfer fällt: kurzes Ausklingen
    return y * hk * staerke


def rendern(noten, ende):
    P = proben()
    out = np.zeros(int((ende + 1.5) * SR), dtype=np.float32)
    for s, e, p, h in noten:
        st = 0.55 if h == 'L' else 0.72
        y = ton(P, p, max(0.12, e - s), st)
        a = int(s * SR)
        out[a:a + len(y)] += y[:max(0, len(out) - a)]
    out /= max(1e-6, np.abs(out).max()) / 0.89
    return out


def main():
    ziel = sys.argv[1] if len(sys.argv) > 1 else os.path.join(HIER, 'ausgabe')
    os.makedirs(ziel, exist_ok=True)
    liste = []
    for st in stuecke.STUECKE:
        noten = sorted(st['noten'](), key=lambda n: (n[0], n[2]))
        ende = max(n[1] for n in noten)
        wav = os.path.join(ziel, st['id'] + '.wav')
        audio = rendern(noten, ende)
        subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'f32le', '-ar', str(SR), '-ac', '1', '-i', '-', wav],
                       input=audio.tobytes(), check=True)
        m4a = os.path.join(ziel, st['datei'] + '.m4a')
        subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', wav, '-c:a', 'aac', '-b:a', '160k', '-ac', '2',
                        '-metadata', 'title=' + st['name'],
                        '-metadata', 'comment=Gemeinfreie Komposition, eigene Umsetzung. Klavierklang: Salamander Grand Piano von Alexander Holm, CC BY 3.0',
                        m4a], check=True)
        os.remove(wav)
        dur = float(subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', m4a],
                                   check=True, capture_output=True, text=True).stdout)
        liste.append({'id': st['id'], 'name': st['name'], 'dur': round(dur, 2), 'tol': 0.15, 'match': st['match'], 'src': 'eigen',
                      'n': [[round(s, 3), round(e, 3), p, h] for s, e, p, h in noten]})
        print(st['id'], len(noten), 'Töne', round(dur, 2), 's ->', m4a)
    kopf = ('/* Eingebaute Beispiel-Stücke: nur gemeinfreie Kompositionen, Noten selbst erzeugt (tests/beispiel-lieder).\n'
            '   Die App erkennt die passende Beispiel-Tondatei an Länge (tol) und Dateiname (match) und nimmt dann diese geprüfte Tonliste. */\n')
    with open(os.path.join(APP, 'songs.js'), 'w', encoding='utf-8') as f:
        f.write(kopf + 'window.KT_SONGS=' + json.dumps(liste, ensure_ascii=False, separators=(',', ':')) + ';\n')


if __name__ == '__main__':
    main()
