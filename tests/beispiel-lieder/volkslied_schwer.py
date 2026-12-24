"""Schwere Fassung der einfachen Lieder (24.12.2026): die Melodie aus sammlung.py bekommt volle Griffe, die linke Hand weite Akkordfiguren.
Eigener Satz, die Harmonien stehen schon in sammlung.py. Die vorhandene Tondatei bleibt die mittlere Stufe (basis 2), die schwere spielt die App selbst.
Aufruf im App-Ordner: python3 tests/beispiel-lieder/volkslied_schwer.py      schreibt beispiel/s-<id>.json {id, basis, s3: [...]}
"""
import json, os
import sammlung as S
from stuecke_mutopia import APP, putzen, staerke

DUR = [0, 2, 4, 5, 7, 9, 11]
# id: (Grundton der Tonleiter, Takt in Schlägen, Auftakt, Art, Schläge je Harmonie)
P = {
    'ode': (0, 4, 0, 'bogen', 2), 'entchen': (0, 4, 0, 'bogen', 4), 'jakob': (0, 4, 0, 'oktav', 4), 'weihnachtsmann': (0, 2, 0, 'bogen', 2),
    'jingle': (0, 4, 0, 'marsch', 4), 'stille-nacht': (0, 3, 0, 'bogen', 3), 'tannenbaum': (5, 3, 1, 'bogen', 3), 'amazing': (7, 3, 1, 'bogen', 3),
    'greensleeves': (0, 3, 1, 'bogen', 3), 'menuett': (7, 3, 0, 'oktav', 3),
}


def roh(sid):
    fang = {}
    alt = S.zeit
    S.zeit = lambda teile, schlag, start=1.0, ende=1.25: (fang.update(t=[list(n) for t in teile for n in t], s=schlag), alt(teile, schlag, start, ende))[1]
    try:
        dict((a, c) for a, b, c in S.SAMMLUNG)[sid]()
    finally:
        S.zeit = alt
    return fang['t'], fang['s']


def akkord(L, a, b, ton):
    """Bass und Akkordtöne (als Notennamen-Nummern) der linken Hand zwischen Schlag a und b, fehlende Terz aus der Tonleiter."""
    q = [n for n in L if n[0] < b - .01 and n[1] > a + .05]
    if not q:
        return None
    da = [n for n in q if n[0] >= a - .01] or q
    bass = min(n[2] for n in da); r = bass % 12; pc = {n[2] % 12 for n in q if n[0] >= a - .01} or {r}
    leiter = {(ton + x) % 12 for x in DUR}
    if not pc & {(r + 3) % 12, (r + 4) % 12}:
        pc.add((r + 4) % 12 if (r + 4) % 12 in leiter else (r + 3) % 12)
    if (r + 7) % 12 not in pc and len(pc) < 3 and (r + 7) % 12 in leiter:
        pc.add((r + 7) % 12)
    return bass, r, pc


def schwer(sid):
    ton, takt, auf, art, har = P[sid]; t, schlag = roh(sid)
    R = sorted(n for n in t if n[3] == 'R'); L = sorted(n for n in t if n[3] == 'L'); ende = max(n[1] for n in t); aus = []
    ak = {}; x = auf
    while x < ende - .01:
        ak[x] = akkord(L, x, x + har, ton) or ak.get(x - har); x += har
    wo = lambda s: ak.get(auf + int((s - auf + .001) // har) * har) if s >= auf - .01 else None
    letzt = max(n[0] for n in R)
    for s, e, p, h in R:
        aus.append([s, e, p, 'R']); a = wo(s); schwerpunkt = abs((s - auf) % 1) < .01
        if not a or not schwerpunkt or e - s < .45 or any(abs(q[0] - s) < .01 and q[2] != p for q in R):
            continue
        unter = [q for q in range(p - 9, p - 2) if q % 12 in a[2]]
        if s >= letzt - .01:
            unter = [q for q in range(p - 12, p - 2) if q % 12 in a[2] and q >= 58]
        elif unter:   # auf der Eins voller Griff mit Oktave oder zwei Tönen, sonst Terz oder Sexte
            eins = abs((s - auf) % takt) < .01
            unter = ([p - 12] if p % 12 in a[2] and p - 12 >= 58 else []) + [max(unter)] if eins and e - s > .9 else [max(unter)]
        for q in unter:
            if q >= 55:
                aus.append([s, e, q, 'R'])
    if art == 'oktav':
        for s, e, p, h in L:
            aus.append([s, e, p, 'L'])
            if p - 12 >= 33 and e - s > .45:
                aus.append([s, e, p - 12, 'L'])
    else:
        for s, a in ak.items():
            if not a:
                continue
            bass, r, pc = a; bass = bass if bass < 48 else bass - 12
            while bass < 33:
                bass += 12
            stufen = [q for q in range(bass + 5, bass + 17) if q % 12 in pc]
            terz = next((q for q in stufen if (q - r) % 12 in (3, 4) and q > bass + 12), bass + 12); quint = next((q for q in stufen if (q - r) % 12 in (6, 7, 8)), stufen[0])
            lang = min(har, ende - s)
            if s + har >= ende - .3:   # Schluss: ein voller Akkord
                for i, q in enumerate((bass, quint, bass + 12)):
                    aus.append([s + i * .12, ende, q, 'L'])
                continue
            if art == 'marsch':
                for k in range(int(lang)):
                    if k % 2 == 0:
                        b = bass if k == 0 or quint - 12 < 33 else quint - 12; aus += [[s + k, s + k + .8, b, 'L'], [s + k, s + k + .8, b + 12, 'L']]
                    else:
                        g = [q for q in range(bass + 12, bass + 24) if q % 12 in pc and q < 60][-3:]; aus += [[s + k, s + k + .6, q, 'L'] for q in g]
                continue
            figur = [bass, quint, bass + 12, terz] if har * 2 % 4 == 0 else [bass, quint, bass + 12, terz, bass + 12, quint]
            for k in range(int(round(lang * 2))):
                aus.append([s + k / 2, s + k / 2 + .5, figur[k % len(figur)], 'L'])
    # rechte Hand hat Vorrang: liegt die Figur im Weg, eine Oktave tiefer
    for x in aus:
        if x[3] == 'L':
            while any(y[3] == 'R' and y[0] < x[1] - .01 and y[1] > x[0] + .01 and y[2] <= x[2] for y in aus) and x[2] - 12 >= 28:
                x[2] -= 12
    z = S.zeit([[[s, e * .985 if e - s > .3 else e, p, h] for s, e, p, h in aus]], schlag)
    n = putzen([[s, e, p, h] for s, e, p, h in z]); return [[round(a, 3), round(b, 3), p, 1 if h == 'R' else 0, w] for (a, b, p, h), w in zip(n, staerke(n))]


if __name__ == '__main__':
    for sid in P:
        n = schwer(sid)
        with open(os.path.join(APP, 'beispiel', 's-%s.json' % sid), 'w', encoding='utf-8') as f:
            json.dump({'id': sid, 'basis': 2, 's3': n}, f, separators=(',', ':'))
        for h in (0, 1):
            g = {}
            for x in n:
                if x[3] == h:
                    g.setdefault(round(x[0], 2), []).append(x[2])
            print(sid, 'LR'[h], len(g), 'Griff', max(max(a) - min(a) for a in g.values()), end='  ')
        print()
