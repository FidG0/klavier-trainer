#!/usr/bin/env python3
"""Schreibt die Noten der fünf ersten Lektionen (beispiel/s-lektion-1..5.json).
Selbst gesetzt: Tonleiter-Übungen und die Melodie von Beethovens Ode an die Freude (gemeinfrei).
Format wie die Notenstücke der Sammlung: n = [Start, Ende, Ton, Hand (0 links, 1 rechts), Anschlag]
Aufruf aus dem App-Ordner: python3 tests/lektionen/noten.py"""
import json, os

C3, G3, C, D, E, F, G, C5 = 48, 55, 60, 62, 64, 65, 67, 72


def linie(toene, viertel, hand, los=1.0, laut=.72):
    t, n = los, []
    for p, schlaege in toene:
        n.append([round(t, 3), round(t + schlaege * viertel * .94, 3), p, hand, laut])
        t += schlaege * viertel
    return n, t


ODE1 = [(E, 1), (E, 1), (F, 1), (G, 1), (G, 1), (F, 1), (E, 1), (D, 1), (C, 1), (C, 1), (D, 1), (E, 1)]
ODE = ODE1 + [(E, 1.5), (D, .5), (D, 2)] + ODE1 + [(D, 1.5), (C, .5), (C, 2)]
BASS = [(C3, 4), (G3, 4), (C3, 4), (G3, 4)] + [(C3, 4), (G3, 4), (C3, 4), (G3, 2), (C3, 2)]

L = [
    ('Dein erster Ton', 1.0, [([(C, 1), (C, 1), (C, 1), (C, 1), (C, 2)], 1)]),
    ('Finde jedes C', 1.0, [([(C, 1), (C5, 1), (C, 1), (C5, 2)], 1), ([(None, 5), (C3, 1), (None, 1), (C3, 2)], 0), ([(None, 6), (C, 1)], 1)]),
    ('Fünf Finger', .8, [([(C, 1), (D, 1), (E, 1), (F, 1), (G, 2), (G, 1), (F, 1), (E, 1), (D, 1), (C, 2), (C, 1), (E, 1), (G, 1), (E, 1), (C, 2)], 1)]),
    ('Dein erstes Lied', .66, [(ODE, 1)]),
    ('Beide Hände', .72, [(ODE, 1), (BASS, 0)]),
]
for i, (name, viertel, stimmen) in enumerate(L, 1):
    n, ende = [], 0
    for toene, hand in stimmen:
        a, t = linie(toene, viertel, hand, laut=.6 if i == 5 and hand == 0 else .72)
        n += [x for x in a if x[2] is not None]
        ende = max(ende, t)
    n.sort(key=lambda x: (x[0], x[2]))
    d = {'id': 'lektion-%d' % i, 'name': name, 'dur': round(ende + 1.2, 2), 'ped': 0, 'q': 'eigene Übung' if i < 4 else 'Beethoven, Ode an die Freude, eigener Satz', 'n': n}
    with open(os.path.join('beispiel', 's-lektion-%d.json' % i), 'w', encoding='utf8') as f:
        json.dump(d, f, ensure_ascii=False, separators=(',', ':'))
    print(d['id'], len(n), 'Töne', d['dur'], 's')
