"""Testsatz für die Tonerkennung beim Import (13.12.2026, Thread „Verbessere Erkennung beim Video-Import“).

Alles selbst erzeugt: gemeinfreie Kompositionen (Für Elise, Präludium C-Dur, aus ../beispiel-lieder/stuecke.py)
in anderem Tempo als die eingebauten Beispiele (sonst nimmt die App die fertige Tonliste) und eigene, mit festem
Zufallskeim komponierte Übungsstücke. Klang: Salamander Grand Piano (piano/, CC BY 3.0).
Keine fremden Videos, keine fremden Aufnahmen.

Aufruf (im App-Ordner):  python3 tests/erkennung/testset.py <ausgabeordner>
Ausgabe je Stück und Aufnahmeart:
Zweites Klavier (22.12.2026):  python3 tests/erkennung/testset.py <ausgabeordner> - <ordner mit Proben>
  Proben: Splendid Grand Piano (Akai, gemeinfrei), Dateien „FF C4.ogg“, „MF …“, „PP …“ von
  https://smpldsnds.github.io/sfzinstruments-splendid-grand-piano/samples/ (Oktavzahl im Namen eins zu niedrig).
  Damit misst man, ob eine Verbesserung nur für den App-Klang gilt oder auch für ein fremdes Klavier.
  <id>.json             richtige Töne [[start_s, ende_s, midi, hand, stärke], ...]
  <id>__sauber.m4a      wie aus dem Mischpult (AAC 160k)
  <id>__handy.mp4       Handy filmt ein Klavier: Raumhall, Rauschen, schmaler Frequenzgang, AAC 96k mono, Videospur
"""
import json, os, subprocess, sys, zlib
import numpy as np

HIER = os.path.dirname(os.path.abspath(__file__))
APP = os.path.abspath(os.path.join(HIER, '..', '..'))
sys.path.insert(0, os.path.join(HIER, '..', 'beispiel-lieder'))
import stuecke  # noqa: E402

SR = 44100
NAMEN = {'C': 0, 'Ds': 3, 'Fs': 6, 'A': 9}


def lade(pfad):
    raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', pfad, '-f', 'f32le', '-ac', '1', '-ar', str(SR), '-'],
                         check=True, capture_output=True).stdout
    return np.frombuffer(raw, dtype=np.float32)


_P = None


def proben():
    global _P
    if _P is None:
        _P = {}
        for f in os.listdir(os.path.join(APP, 'piano')):
            if f.endswith('.mp3'):
                name, okt = f[:-5], int(f[-5])
                _P[12 * (okt + 1) + NAMEN[name]] = lade(os.path.join(APP, 'piano', f))
    return _P


def tiefpass(y, fc):
    """sanfter Tiefpass (leise Töne klingen beim echten Klavier dumpfer), im Spektrum"""
    Y = np.fft.rfft(y); f = np.fft.rfftfreq(len(y), 1 / SR)
    return np.fft.irfft(Y / np.sqrt(1 + (f / fc) ** 2), len(y)).astype(np.float32)


FREMD = None      # Ordner mit fremden Klavierproben, je Anschlagstärke eigene Aufnahmen
_F = None


def proben_fremd(staerke):
    global _F
    if _F is None:
        _F = {}
        halb = {n: i for i, n in enumerate(['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'])}
        eigen = {}                      # Ordner <midi>_<stärke 0..2>.f32 (48 kHz mono), wie ihn tests/mitspielen/hoer_ki.py ablegt
        for f in os.listdir(FREMD):
            if f.endswith('.f32'):
                m, v = f[:-4].split('_'); x = np.fromfile(os.path.join(FREMD, f), np.float32)
                pos = np.arange(int(len(x) * SR / 48000) - 2) * 48000 / SR; eigen.setdefault({'0': 'PP', '1': 'MF', '2': 'FF'}[v], {})[int(m)] = np.interp(pos, np.arange(len(x)), x).astype(np.float32)
        for lage, d in eigen.items():   # gleich laut wie die App-Proben
            g = 0.28 / np.median([np.abs(x).max() for x in d.values()]); _F[lage] = {m: x * g for m, x in d.items()}
        for f in os.listdir(FREMD):
            if f.endswith('.ogg'):
                lage, name = f[:-4].split(' ')
                _F.setdefault(lage, {})[12 * (int(name[-1]) + 2) + halb[name[:-1]]] = lade(os.path.join(FREMD, f))
    return _F['PP' if staerke < 0.45 else 'MF' if staerke < 0.72 and 'MF' in _F else 'FF']


def ton(P, midi, dauer, staerke):
    if FREMD:
        P = proben_fremd(staerke)
    basis = min(P, key=lambda m: abs(m - midi))
    q = P[basis]
    faktor = 2 ** ((midi - basis) / 12)
    laenge = int((dauer + 0.6) * SR)
    pos = np.arange(laenge) * faktor
    pos = pos[pos < len(q) - 1]
    i = pos.astype(int); fr = pos - i
    y = q[i] * (1 - fr) + q[i + 1] * fr
    if staerke < 0.6 and not FREMD:
        y = tiefpass(y.astype(np.float32), 900 + 6000 * staerke)
    hk = np.ones(len(y), dtype=np.float32)
    los = int(dauer * SR)
    if los < len(y):
        n = len(y) - los
        hk[los:] = np.exp(-np.arange(n) / (0.11 * SR))
    return y * hk * staerke


def rendern(noten):
    P = proben()
    ende = max(n[1] for n in noten)
    out = np.zeros(int((ende + 1.5) * SR), dtype=np.float32)
    for s, e, p, h, v in noten:
        y = ton(P, p, max(0.08, e - s), v)
        a = int(s * SR)
        out[a:a + len(y)] += y[:max(0, len(out) - a)]
    out /= max(1e-6, np.abs(out).max()) / 0.89
    return out


def handy(x, rng):
    """Handy vor dem Klavier: Raumhall (RT60 etwa 0,7 s), Rauschen, Hochpass, Tiefpass, leichte Kompression."""
    n = int(0.9 * SR)
    t = np.arange(n) / SR
    ir = rng.standard_normal(n).astype(np.float32) * np.exp(-6.9 * t / 0.7).astype(np.float32)
    ir[:int(0.012 * SR)] = 0
    ir *= np.sqrt(0.5 / np.sum(ir ** 2))           # Hall halb so stark wie der direkte Schall (Handy etwa 1 m vor dem Klavier)
    ir[0] = 1.0
    m = 1 << int(np.ceil(np.log2(len(x) + n)))
    y = np.fft.irfft(np.fft.rfft(x, m) * np.fft.rfft(ir, m), m)[:len(x)].astype(np.float32)
    # Frequenzgang Handy-Mikro: Hochpass 150 Hz, Tiefpass 7 kHz (im Spektrum)
    Y = np.fft.rfft(y); f = np.fft.rfftfreq(len(y), 1 / SR)
    Y *= (1 / np.sqrt(1 + (150 / np.maximum(f, 1)) ** 4)) / np.sqrt(1 + (f / 7000) ** 8)
    y = np.fft.irfft(Y, len(y)).astype(np.float32)
    y /= np.abs(y).max()
    y = np.tanh(2.2 * y) / np.tanh(2.2)          # Kompression der Handy-Automatik
    rausch = rng.standard_normal(len(y)).astype(np.float32)
    R = np.fft.rfft(rausch); R /= np.sqrt(np.maximum(np.fft.rfftfreq(len(y), 1 / SR), 20)); rausch = np.fft.irfft(R, len(y)).astype(np.float32)
    y += rausch / np.abs(rausch).max() * 0.012     # Raum- und Lüfterrauschen etwa -38 dB
    return (y / np.abs(y).max() * 0.89).astype(np.float32)


# ---------------- eigene Übungsstücke (fester Zufallskeim, eigene Komposition) ----------------
DUR = [0, 2, 4, 5, 7, 9, 11]


def stufe(grund, s, okt=0):
    return grund + DUR[s % 7] + 12 * (s // 7) + 12 * okt


def akkorde(rng):
    """Blockakkorde beide Hände, wechselnde Lage und Stärke"""
    out, t = [], 1.0
    folge = [0, 5, 3, 4, 0, 3, 1, 4, 5, 3, 4, 0]
    for i, st in enumerate(folge * 2):
        d = 0.75 if i % 4 != 3 else 1.1
        v = float(rng.uniform(0.45, 0.95))
        bass = stufe(48, st) - 12
        out.append([t, t + d * 0.95, bass, 'L', v]); out.append([t, t + d * 0.95, bass + 12, 'L', v])
        lage = int(rng.integers(0, 3))
        for k in range(3):
            out.append([t + 0.008 * k, t + d * 0.95, stufe(60, st + 2 * k + lage), 'R', v])
        t += d
    return out


def laeufe(rng):
    """schnelle Läufe rechts (Sechzehntel 0,09 s), Oktavbässe links"""
    out, t = [], 1.0
    for takt in range(10):
        st0 = int(rng.integers(0, 7))
        auf = takt % 2 == 0
        for j in range(16):
            s = st0 + (j if auf else 15 - j)
            out.append([t + j * 0.09, t + j * 0.09 + 0.085, stufe(60, s), 'R', 0.75])
        for j in range(2):
            b = stufe(36, st0 + 4 * j)
            out.append([t + j * 0.72, t + j * 0.72 + 0.68, b, 'L', 0.7]); out.append([t + j * 0.72, t + j * 0.72 + 0.68, b + 12, 'L', 0.7])
        t += 16 * 0.09
    return out


def alberti(rng):
    """Alberti-Bass links, Melodie rechts mit leisen Nebennoten"""
    out, t = [], 1.0
    harm = [0, 3, 4, 0, 5, 1, 4, 0] * 2
    for st in harm:
        a, b, c = stufe(48, st), stufe(48, st + 2), stufe(48, st + 4)
        for j, p in enumerate([a, c, b, c, a, c, b, c]):
            out.append([t + j * 0.16, t + j * 0.16 + 0.15, p, 'L', 0.42])
        mel = [stufe(72, st + int(rng.integers(-2, 3))) for _ in range(4)]
        for j, p in enumerate(mel):
            leise = j % 2 == 1
            out.append([t + j * 0.32, t + j * 0.32 + (0.3 if not leise else 0.14), p, 'R', 0.35 if leise else 0.8])
        t += 8 * 0.16
    return out


def eng(rng):
    """Hände dicht beieinander um das mittlere C, teils gleiche Lage (schwer für die Handzuordnung)"""
    out, t = [], 1.0
    for takt in range(14):
        l0 = 50 + int(rng.integers(-2, 4)); r0 = 60 + int(rng.integers(-3, 3))
        for j in range(4):
            out.append([t + j * 0.25, t + j * 0.25 + 0.24, l0 + [0, 4, 7, 4][j], 'L', 0.6])
        for j in range(6):
            p = r0 + [0, 2, 4, 2, 0, -1][j]
            out.append([t + j * 0.1667 + 0.02, t + j * 0.1667 + 0.16, p, 'R', 0.7])
        t += 1.0
    return out


def wiederholung(rng):
    """Tonwiederholungen, Triller, lange gehaltene Töne mit Pedal darunter"""
    out, t = [], 1.0
    for takt in range(8):
        p = stufe(67, int(rng.integers(0, 7)))
        for j in range(6):
            out.append([t + j * 0.12, t + j * 0.12 + 0.1, p, 'R', 0.7])
        for j in range(8):
            out.append([t + 0.72 + j * 0.07, t + 0.72 + j * 0.07 + 0.065, p + (2 if j % 2 else 0), 'R', 0.6])
        out.append([t, t + 1.4, stufe(36, takt % 7), 'L', 0.75])
        out.append([t + 0.2, t + 1.4, stufe(43, takt % 7), 'L', 0.55])
        t += 1.5
    return out


def weit(rng):
    """weite Sprünge: Bass ganz tief, Diskant hoch, Oktaven"""
    out, t = [], 1.0
    for takt in range(12):
        b = int(rng.integers(24, 40)); h = int(rng.integers(76, 96))
        out.append([t, t + 0.4, b, 'L', 0.8]); out.append([t, t + 0.4, b + 12, 'L', 0.8])
        out.append([t + 0.4, t + 0.75, b + 19, 'L', 0.55]); out.append([t + 0.4, t + 0.75, b + 24, 'L', 0.55])
        out.append([t + 0.2, t + 0.55, h, 'R', 0.75]); out.append([t + 0.2, t + 0.55, h - 12, 'R', 0.75])
        out.append([t + 0.6, t + 0.78, h - 5, 'R', 0.65])
        t += 0.8
    return out


def pedal(rng):
    """romantisch: weite Begleitung mit Pedal (Töne klingen bis zum Taktende), Melodie in Oktaven und Terzen, menschlich ungenau"""
    out, t = [], 1.0
    for takt, st in enumerate([0, 5, 3, 4, 2, 5, 1, 4, 0, 3, 4, 0]):
        ende = t + 2.05
        for j, s in enumerate([0, 4, 7, 9, 11, 9, 7, 4]):
            a = t + j * 0.25 + float(rng.normal(0, 0.008))
            out.append([a, ende, stufe(36, st + s), 'L', float(rng.uniform(0.3, 0.55))])
        for j in range(4):
            a = t + j * 0.5 + float(rng.normal(0, 0.01)); s = st + int(rng.integers(0, 6)); v = float(rng.uniform(0.6, 0.95))
            for q in ([0, 7] if takt % 2 else [0, 2]):
                out.append([a + float(rng.uniform(0, 0.012)), ende if j == 3 else a + 0.55, stufe(72, s + q), 'R', v * (1 if q else 0.8)])
        t += 2.0
    # gleiche Taste: der frühere Ton endet, wenn die Taste neu angeschlagen wird
    out.sort(key=lambda n: (n[2], n[0]))
    for a, b in zip(out, out[1:]):
        if a[2] == b[2] and a[1] > b[0] - 0.02:
            a[1] = b[0] - 0.02
    return [n for n in out if n[1] - n[0] > 0.05]


def eigen(fn, seed):
    return lambda: fn(np.random.default_rng(seed))


def gemeinfrei(fn, **kw):
    def f():
        return [[s, e, p, h, 0.55 if h == 'L' else 0.72] for s, e, p, h in fn(**kw)]
    return f


STUECKE = [
    ('elise-schnell', gemeinfrei(stuecke.fuer_elise, s16=0.16)),
    ('praeludium-langsam', gemeinfrei(stuecke.praeludium, s16=0.24)),
    ('akkorde', eigen(akkorde, 1)),
    ('laeufe', eigen(laeufe, 2)),
    ('alberti', eigen(alberti, 3)),
    ('eng', eigen(eng, 4)),
    ('wiederholung', eigen(wiederholung, 5)),
    ('weit', eigen(weit, 6)),
    ('pedal', eigen(pedal, 7)),
]


def main():
    global FREMD
    ziel = sys.argv[1] if len(sys.argv) > 1 else '/tmp/kt-erkennung'
    nur = sys.argv[2].split(',') if len(sys.argv) > 2 and sys.argv[2] != '-' else None
    FREMD = sys.argv[3] if len(sys.argv) > 3 else None
    os.makedirs(ziel, exist_ok=True)
    for sid, fn in STUECKE:
        if nur and sid not in nur:
            continue
        noten = sorted(fn(), key=lambda n: (n[0], n[2]))
        noten = [[round(s, 4), round(e, 4), int(p), h, round(v, 3)] for s, e, p, h, v in noten]
        with open(os.path.join(ziel, sid + '.json'), 'w') as f:
            json.dump(noten, f)
        x = rendern(noten)
        rng = np.random.default_rng(zlib.crc32(sid.encode()) & 0xffff)   # hash() war je Lauf anders
        for art, y in (('sauber', x), ('handy', handy(x, rng))):
            wav = os.path.join(ziel, sid + '__' + art + '.wav')
            subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'f32le', '-ar', str(SR), '-ac', '1', '-i', '-', wav], input=y.tobytes(), check=True)
            if art == 'sauber':
                subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', wav, '-c:a', 'aac', '-b:a', '160k', '-ac', '2',
                                os.path.join(ziel, sid + '__sauber.m4a')], check=True)
            else:
                d = len(y) / SR
                subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'lavfi', '-i', 'color=c=0x302820:s=360x640:r=30:d=%.2f' % d, '-i', wav,
                                '-c:v', 'libx264', '-preset', 'ultrafast', '-crf', '35', '-c:a', 'aac', '-b:a', '96k', '-ac', '1', '-shortest',
                                os.path.join(ziel, sid + '__handy.mp4')], check=True)
            os.remove(wav)
        print(sid, len(noten), 'Töne', round(len(x) / SR, 1), 's')


if __name__ == '__main__':
    main()
