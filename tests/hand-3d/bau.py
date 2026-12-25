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
for a, b in [('tilt: TILT', 'tilt: -0.34'), ('u: 2.9,', 'u: 3.20,'), ('fmax: 0.80', 'fmax: 0.86'), ('mitk: 0,', 'mitk: 0.50,'), ('dip: 0.24', 'dip: 0.40'), ('nick: 0.03', 'nick: 0.06'), ('weich: .030', 'weich: .027'), ('lam: 12000', 'lam: 5000'), ('uweg: .07, umax: .25', 'uweg: .10, umax: .32'), ('frueh: 0.012', 'frueh: 0.02'), ('eng: 0.15', 'eng: 0.10'), ('luft: 0.24', 'luft: 0.25'), ('frei: 0.2,', 'frei: 0.3,'), ('arm: 0.36', 'arm: 0.32'),
             ('c0: [0.36, 0.34, 0.32, 0.34, 0.36]', 'c0: [0.34, 0.42, 0.38, 0.42, 0.44]'),
             ('c1: [0.50, 0.62, 0.62, 0.62, 0.58]', 'c1: [0.40, 0.55, 0.55, 0.55, 0.50]')]:
    assert a in hp, a
    hp = hp.replace(a, b)
plan = teil(w, '  function restTip(f, c)', '  /* ---- Zeichnen ---- */')
# Vorbild: die mittleren Finger bleiben fast parallel, auch wenn der kleine Finger weit greift; gespielt wird etwas tiefer in den Tasten
for a, b in [('sd2 += wg * (O[g2].yaw - RU[g2])', 'sd2 += wg * (g2 === 4 ? 0.30 : g2 === 1 ? 0.55 : 1) * (O[g2].yaw - RU[g2])'),
             ('cl(0.55 + ry[2] - v, 0.55, 0.86)', 'cl(0.46 + ry[2] - v, 0.46, 0.82)'),
             # höchstens so weit stehen Nachbarfinger auseinander, wer frei ist, schließt auf (Prüfer 25.12.: Lücke zwischen Mittel- und Ringfinger)
             ('    /* dasselbe für die Kuppen', '''    for (z2 = 0; z2 < 2; z2++) for (f = 1; f < 4; f++) { var zu = O[f + 1].yaw - O[f].yaw - (f === 3 ? 0.42 : 0.24); if (zu > 0) { zu *= Math.min(1, 1.5 * Math.max(fw[f], fw[f + 1])); O[f].yaw += zu * fw[f] / (fw[f] + fw[f + 1]); O[f + 1].yaw -= zu * fw[f + 1] / (fw[f] + fw[f + 1]); } }
    /* dasselbe für die Kuppen'''),
             # weiter Weg ohne gedrückten Finger: Hand hebt ab und schließt sich leicht
             ('    return { P: O, pr: pr, gl: gl, x: x, y: y, k: u,', '''    var flug = ss(Math.abs(vx) / 24) * (1 - Math.max(E[0], E[1], E[2], E[3], E[4])); if (flug > 0) { for (f = 0; f < 5; f++) O[f].yaw += (YAW0[f] * 0.8 - O[f].yaw) * 0.85 * flug; for (f = 1; f < 5; f++) O[f].c += (0.60 - O[f].c) * 0.7 * flug; y -= 0.30 * i.kw * flug; u *= 1 + 0.035 * flug; }
    return { flug: flug, P: O, pr: pr, gl: gl, x: x, y: y, k: u,'''),
             # zwischen zwei Tönen schließt sich die Hand, die Finger spreizen erst kurz vor dem Anschlag wieder auf
             ('Math.min(0.60, Math.max(0.07, gap * 0.95))', 'Math.min(f ? 0.40 : 0.32, Math.max(0.07, gap * 0.8))'), ('var Tn = Math.min(0.60,', 'var Tn = Math.min(f ? 0.40 : 0.32,'),
             # Griffe so suchen, dass der Daumen neben dem Zeigefinger zu sehen bleibt
             ('v += w * (20 * ex * ex', 'v += w * ((c.f ? 0 : 1.5 * Math.pow(Math.max(0, q[0] + 0.45), 2)) + 20 * ex * ex'),
             # Handgelenk dreht sichtbar zum spielenden Finger (im Vorbild rund 15 Grad) und gibt beim Halten langsam nach
             ('(c.f - 2) * 0.06', '(c.f - 2) * 0.10'), ('smooth(w, [r], 60000)', 'smooth(w, [r], 6000)'),
             ('0.010 * Math.sin(tw * 1.15 + 2 * sd)', '0.022 * Math.sin(tw * 1.15 + 2 * sd)'), ('(0.035 + 0.035 * idle)', '(0.06 + 0.02 * idle)'), ('(0.035 + 0.035 * (1 - lin(P, P.ten, T)))', '(0.06 + 0.02 * (1 - lin(P, P.ten, T)))'),
             # Daumen auf schwarzer Taste weiter vorn, sonst verschwindet er hinter dem Zeigefinger
             ('(c.f % 4 ? 0.46 : 0.52)', '(c.f ? c.f < 4 ? 0.46 : 0.52 : 0.60)'), ('c.bl ? 0.54 : 0.93', 'c.bl ? (f ? 0.54 : 0.61) : 0.93'),
             ('(c.mb ? 0.20 : 0.60) : 0.74', '(c.mb ? 0.20 : 0.46) : 0.62')]:
    assert a in plan, a
    plan = plan.replace(a, b)
s = ("/* KTHand3d (25.12.2026): räumliche Hand (MakeHuman, CC0) mit gezeichnetem Aussehen, Marvin 25.12. 17:02 „So sollte die hand nicht aussehen“.\n"
     "   ERZEUGT von tests/hand-3d/bau.py, nicht von Hand ändern. Standard seit 25.12., Rückfall auf die gemalte Hand: ?hand=alt */\n"
     "(function (root) {\n  'use strict';\n" + kopf + teil(w, '  function pits(f, c, up)', '  /* Länge und Richtung')
     + teil(w, '  function reach(f, c, up)', '  var YAW0 =') + grenzen + klemme
     + teil(w, '  /* Ziel (x, y', '  var HP = {') + hp + '\n' + plan
     + knochen + teil(w, '  function joints(o)', '  /* weiche Mittellinie') + z
     + "})(typeof window !== 'undefined' ? window : globalThis);\n")
open(os.path.join(APP, 'kthand3d.js'), 'w', encoding='utf-8').write(s)
print('kthand3d.js', len(s), 'Zeichen')
