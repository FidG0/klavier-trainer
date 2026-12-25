"""Baut kthand3d.js: Bewegung aus kthandweich.js, Gelenke aus modell.js, Zeichnen aus zeichnen.js.
Nach jeder Änderung an der Bewegung in kthandweich.js neu laufen lassen, damit beide Hände gleich spielen: python3 tests/hand-3d/bau.py"""
import os, re
HIER = os.path.dirname(os.path.abspath(__file__)); APP = os.path.join(HIER, '..', '..')
lies = lambda *p: open(os.path.join(*p), encoding='utf-8').read()
w, m, z = lies(APP, 'kthandweich.js'), lies(HIER, 'modell.js'), lies(HIER, 'zeichnen.js')


def teil(s, a, b):
    i = s.index(a)
    return s[i:s.index(b, i)]


kopf, rest = m.split('/*KOPF*/\n')[1].split('/*PITS*/\n')
grenzen, knochen = rest.split('/*KNOCHEN*/\n')
klemme = teil(w, '  function cl(v, a, b)', '  /* Ziel (x, y')
hp = re.search(r'  var HP = \{.*?\};', w, re.S).group(0)
for a, b in [('tilt: TILT', 'tilt: -0.34'), ('u: 2.9,', 'u: 2.90,'), ('fmax: 0.80', 'fmax: 0.72'),
             ('c0: [0.36, 0.34, 0.32, 0.34, 0.36]', 'c0: [0.25, 0.24, 0.22, 0.24, 0.30]'),
             ('c1: [0.50, 0.62, 0.62, 0.62, 0.58]', 'c1: [0.35, 0.44, 0.42, 0.44, 0.40]')]:
    assert a in hp, a
    hp = hp.replace(a, b)
s = ("/* KTHand3d (25.12.2026): räumliche Hand (MakeHuman, CC0) mit gezeichnetem Aussehen, Marvin 25.12. 17:02 „So sollte die hand nicht aussehen“.\n"
     "   ERZEUGT von tests/hand-3d/bau.py, nicht von Hand ändern. Aus, ansehen mit ?hand=a (hell) oder ?hand=b (warm) */\n"
     "(function (root) {\n  'use strict';\n" + kopf + teil(w, '  function pits(f, c, up)', '  /* Länge und Richtung')
     + teil(w, '  function reach(f, c, up)', '  var YAW0 =') + grenzen + klemme
     + teil(w, '  /* Ziel (x, y', '  var HP = {') + hp + '\n' + teil(w, '  function restTip(f, c)', '  /* ---- Zeichnen ---- */')
     + knochen + teil(w, '  function joints(o)', '  /* weiche Mittellinie') + z
     + "})(typeof window !== 'undefined' ? window : globalThis);\n")
open(os.path.join(APP, 'kthand3d.js'), 'w', encoding='utf-8').write(s)
print('kthand3d.js', len(s), 'Zeichen')
