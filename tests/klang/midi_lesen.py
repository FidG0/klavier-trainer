"""Eigener kleiner MIDI-Leser (30.12.2026), unabhängig von ktmididatei.js, zum Gegenprüfen von ktmidiaus.js.
python3 tests/klang/midi_lesen.py DATEI   druckt JSON: format, teiler, spuren [{name, noten [[Anfang s, Ende s, Taste, Stärke]], pedal [[s, Wert]]}], tempo, texte. Bricht bei jedem Formfehler ab."""
import json, struct, sys


def lies(b):
    art, n, fmt, anz, teiler = struct.unpack('>4sIHHH', b[:14]); assert art == b'MThd' and n == 6 and not teiler & 0x8000
    p, spuren, tempo, texte = 14, [], [], []
    for _ in range(anz):
        art, n = struct.unpack('>4sI', b[p:p + 8]); assert art == b'MTrk', 'Spurkopf'
        d = b[p + 8:p + 8 + n]; assert len(d) == n, 'Spur abgeschnitten'; p += 8 + n
        i = t = 0; an = {}; r = {'name': '', 'noten': [], 'pedal': []}; fertig = False

        def zahl(i):
            x = 0
            while True:
                x = x << 7 | d[i] & 127; i += 1
                if d[i - 1] < 128:
                    return x, i
        while i < n:
            assert not fertig, 'Daten nach dem Spurende'
            dt, i = zahl(i); t += dt; c = d[i]; i += 1; assert c >= 128, 'Status fehlt'
            if c == 0xFF:
                typ = d[i]; k, i = zahl(i + 1); x = d[i:i + k]; i += k
                if typ == 0x2F: fertig = True
                elif typ == 0x51: tempo.append([t, int.from_bytes(x, 'big')])
                elif typ == 3: r['name'] = x.decode('utf-8')
                elif typ == 2: texte.append(x.decode('utf-8'))
                continue
            w, ch = c >> 4, c & 15
            if w == 12: i += 1; continue
            x, y = d[i], d[i + 1]; i += 2; assert x < 128 and y < 128
            if w == 9 and y: assert not an.get((ch, x)), 'Taste doppelt unten'; an.setdefault((ch, x), []).append((t, y))
            elif w in (8, 9): a, v = an[(ch, x)].pop(0); assert t > a, 'Ton ohne Dauer'; r['noten'].append([a, t, x, v])
            elif w == 11 and x == 64: r['pedal'].append([t, y])
            else: raise AssertionError('unerwartet %x' % c)
        assert fertig and not any(an.values()), 'Ton hängt'
        spuren.append(r)
    assert p == len(b), 'Reste am Ende'; assert len(tempo) == 1 and tempo[0][0] == 0
    s = tempo[0][1] / 1e6 / teiler
    for r in spuren:
        r['noten'] = sorted([[a * s, e * s, q, v] for a, e, q, v in r['noten']]); r['pedal'] = [[t * s, y] for t, y in r['pedal']]
    return {'format': fmt, 'teiler': teiler, 'tempo': 60e6 / tempo[0][1], 'spuren': spuren, 'texte': texte}


if __name__ == '__main__':
    print(json.dumps(lies(open(sys.argv[1], 'rb').read())))
