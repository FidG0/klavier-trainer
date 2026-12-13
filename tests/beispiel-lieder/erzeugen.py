"""Erzeugt aus stuecke.py (1) die Tonlisten in songs.js und (2) passende Beispiel-Tondateien.

Aufruf (im App-Ordner):  python3 tests/beispiel-lieder/erzeugen.py <ausgabeordner>
Klang: Salamander Grand Piano (piano/, CC BY 3.0, Alexander Holm). Die Namensnennung steht in den Metadaten.
Seit 13.12. (Thread Effekte und Ton): Stereo nach Tonhöhe, kleiner Saal als Nachhall, Anschlagstärke je Ton
(Melodie vorn, Begleitung leiser, Phrasenbogen), Klangfarbe folgt der Stärke, Dämpfer je Tonlage, sauberes Umrechnen der Tonhöhe.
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


def _hoch4(x):
    """Bandbegrenzt vierfach hochrechnen (FFT), damit das Umrechnen der Tonhöhe danach kaum Klirren erzeugt."""
    n = len(x)
    X = np.fft.rfft(x)
    Y = np.zeros(4 * n // 2 + 1, dtype=complex)
    Y[:len(X)] = X
    return (np.fft.irfft(Y, 4 * n) * 4).astype(np.float32)


def _tiefpass(x, fc):
    X = np.fft.rfft(x)
    f = np.fft.rfftfreq(len(x), 1 / (4 * SR))
    X *= 1 / np.sqrt(1 + (f / fc) ** 4)
    return np.fft.irfft(X, len(x)).astype(np.float32)


def proben():
    """Je Stützton zwei Fassungen: hell (Originalaufnahme) und weich (Tiefpass), überblendet nach Anschlagstärke."""
    P = {}
    for f in os.listdir(os.path.join(APP, 'piano')):
        if not f.endswith('.mp3'):
            continue
        name, okt = f[:-5], int(f[-5])
        x = _hoch4(lade(os.path.join(APP, 'piano', f)))
        P[12 * (okt + 1) + NAMEN[name]] = (x, _tiefpass(x, 1800.0))
    return P


def ton(P, midi, dauer, staerke, hell):
    basis = min(P, key=lambda m: abs(m - midi))
    qh, qw = P[basis]
    faktor = 4 * 2 ** ((midi - basis) / 12)
    # Dämpfer: tiefe Saiten klingen länger aus; über etwa F6 hat ein Flügel keine Dämpfer mehr
    tau = 0.15 + 0.22 * min(1.0, max(0.0, (60 - midi) / 36))
    frei = midi >= 89
    rest = 2.5 if frei else 7 * tau
    laenge = int((dauer + rest) * SR)
    pos = np.arange(laenge) * faktor
    pos = pos[pos < len(qh) - 1]
    i = pos.astype(int); fr = (pos - i).astype(np.float32)
    yh = qh[i] * (1 - fr) + qh[i + 1] * fr
    yw = qw[i] * (1 - fr) + qw[i + 1] * fr
    y = yw + (yh - yw) * hell
    hk = np.ones(len(y), dtype=np.float32)
    los = int(dauer * SR)
    if los < len(y) and not frei:
        n = len(y) - los
        hk[los:] = np.exp(-np.arange(n) / (tau * SR))
    return y * hk * staerke


def _nachhall(n_kanal=2, laenge=2.2, rt60=1.5, seed=7):
    """Kleiner Konzertsaal: frühe Spiegelungen, dann ein dichter, nach hinten dumpfer werdender Nachhall, je Ohr verschieden."""
    rng = np.random.default_rng(seed)
    n = int(laenge * SR)
    t = np.arange(n) / SR
    out = []
    for k in range(n_kanal):
        ir = np.zeros(n, dtype=np.float32)
        for _ in range(9):   # frühe Spiegelungen 8 bis 70 ms
            d = int(rng.uniform(0.008, 0.07) * SR)
            ir[d] += rng.uniform(0.25, 0.6) * rng.choice([-1, 1])
        w = rng.standard_normal(n).astype(np.float32)
        weich = np.convolve(w, np.ones(12, dtype=np.float32) / 12, mode='same')
        mischen = np.clip(t / 1.2, 0, 1)   # hinten dumpfer
        spat = (w * (1 - mischen) + weich * 3.2 * mischen) * np.exp(-6.91 * t / rt60)
        spat *= np.clip((t - 0.018) / 0.03, 0, 1)   # 18 ms Vorverzögerung
        ir += spat.astype(np.float32) * 0.09
        out.append(ir)
    return out


def _falten(x, ir):
    n = len(x) + len(ir) - 1
    m = 1 << (n - 1).bit_length()
    return np.fft.irfft(np.fft.rfft(x, m) * np.fft.rfft(ir, m), m)[:len(x)].astype(np.float32)


def staerken(noten):
    """Spielweise statt Maschine: Melodie vorn, Begleitung leiser, Basston betont, Phrasen atmen, kleine Schwankung."""
    rng = np.random.default_rng(11)
    ende = max(n[1] for n in noten)
    out = []
    for s, e, p, h in noten:
        if h == 'R':
            v = 0.74 + 0.006 * (p - 72)
        else:
            v = 0.52
            if not any(q[3] == 'L' and q[2] < p and abs(q[0] - s) < 0.25 for q in noten):
                v += 0.08   # Basston einer Begleitfigur
        v *= 0.84 + 0.16 * np.sin(2 * np.pi * s / 7.5 - 1.2)   # Phrasenbogen etwa alle 7 s
        v *= 1 + rng.uniform(-0.05, 0.05)
        if s > ende - 2.5:
            v *= 1.08   # Schlussakkord
        out.append(float(np.clip(v, 0.2, 1.0)))
    return out


def rendern(noten, ende):
    P = proben()
    n = int((ende + 1.5) * SR)
    L = np.zeros(n, dtype=np.float32); R = np.zeros(n, dtype=np.float32)
    for (s, e, p, h), v in zip(noten, staerken(noten)):
        y = ton(P, p, max(0.12, e - s), v ** 1.4, min(1.0, 0.25 + v))
        pan = float(np.clip((p - 64) / 48, -0.45, 0.45))   # tief links, hoch rechts wie vor dem Flügel
        gl, gr = np.cos((pan + 0.5) * np.pi / 2), np.sin((pan + 0.5) * np.pi / 2)
        a = int(s * SR); y = y[:max(0, n - a)]
        L[a:a + len(y)] += y * gl; R[a:a + len(y)] += y * gr
    irL, irR = _nachhall()
    mono = (L + R) * 0.5
    L = L + _falten(mono * 0.9 + L * 0.1, irL) * 0.55
    R = R + _falten(mono * 0.9 + R * 0.1, irR) * 0.55
    fade = np.ones(n, dtype=np.float32); k = int(0.4 * SR); fade[-k:] = np.linspace(1, 0, k)
    out = np.stack([L * fade, R * fade], axis=1)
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
        # Lautheit wie bisher (etwa -15,5 LUFS), Spitze höchstens -1 dB
        mess = subprocess.run(['ffmpeg', '-hide_banner', '-nostats', '-f', 'f32le', '-ar', str(SR), '-ac', '2', '-i', '-',
                               '-af', 'ebur128=framelog=quiet', '-f', 'null', '-'], input=audio.astype(np.float32).tobytes(),
                              capture_output=True).stderr.decode('utf-8', 'replace')
        lufs = float(mess.rsplit('I:', 1)[1].split('LUFS')[0])
        audio = audio * min(10 ** ((-15.5 - lufs) / 20), 0.89 / max(1e-6, np.abs(audio).max()))
        subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'f32le', '-ar', str(SR), '-ac', '2', '-i', '-', wav],
                       input=audio.astype(np.float32).tobytes(), check=True)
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
