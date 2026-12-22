"""Lieder-Sammlung (22.12.): nur gemeinfreie Melodien (Komponisten vor 1950 gestorben oder überliefert), alle Sätze selbst geschrieben.
Schreibweise: "E5:1" = Ton E5, ein Schlag. "C3+G3:2" = Zusammenklang, "r:1" = Pause.
"""
ST = {'C': 0, 'D': 2, 'E': 4, 'F': 5, 'G': 7, 'A': 9, 'B': 11}


def midi(t):
    v = ST[t[0]]; i = 1
    while t[i] in '#b':
        v += 1 if t[i] == '#' else -1; i += 1
    return v + 12 * (int(t[i:]) + 1)


def stimme(text, hand, schlag, start=0.0, hoch=0, bindung=0.96):
    """Text in Töne. Gibt (Töne, Ende in Schlägen) zurück, Zeiten noch in Schlägen."""
    out, t = [], start
    for tok in text.replace('|', ' ').split():
        n, d = tok.split(':'); d = float(d)
        if n != 'r':
            for p in n.split('+'):
                out.append([t, t + d * bindung, midi(p) + hoch, hand])
        t += d
    return out, t


def takte(akkorde, muster, hand='L', start=0.0):
    """Begleitung: je Takt ein Akkord (Tonliste), Muster = [(Schlag, Dauer, Stufen)]."""
    out, t = [], start
    lang = max(s + d for s, d, _ in muster)
    for a in akkorde:
        for s, d, st in muster:
            for k in st:
                out.append([t + s, t + s + d * 0.96, midi(a[k]), hand])
        t += lang
    return out, t


def zeit(teile, schlag, start=1.0, ende=1.25):
    """Schläge in Sekunden, die letzten zwei Schläge werden etwas breiter."""
    al = [n for t in teile for n in t]
    schluss = max(n[1] for n in al)
    ab = schluss - 3

    def z(b):
        return start + schlag * (b if b < ab else ab + (b - ab) * ende)
    return [[z(s), z(e), p, h] for s, e, p, h in al]


# Akkorde in enger Lage unter dem mittleren C
C, G, G7, F = ['C3', 'E3', 'G3'], ['G2', 'D3', 'G3'], ['G2', 'D3', 'F3'], ['F2', 'C3', 'A3']
F_ENG = ['F2', 'C3', 'F3']   # leichte Stücke: nie weiter als eine Oktave greifen, die Terz singt die Melodie
VIERTEL = [(0, 1, [0]), (1, 1, [2]), (2, 1, [1]), (3, 1, [2])]
HALBE = [(0, 2, [0, 2]), (2, 2, [0, 2])]
GANZ = [(0, 4, [0, 2])]
DREI = [(0, 1, [0]), (1, 1, [1]), (2, 1, [2])]
DREI_RUHIG = [(0, 3, [0]), (1, 2, [1, 2])]


def ode():
    a = "E5:1 E5:1 F5:1 G5:1 | G5:1 F5:1 E5:1 D5:1 | C5:1 C5:1 D5:1 E5:1 |"
    a1, a2 = a + " E5:1.5 D5:.5 D5:2 |", a + " D5:1.5 C5:.5 C5:2 |"
    b = "D5:1 D5:1 E5:1 C5:1 | D5:1 E5:.5 F5:.5 E5:1 C5:1 | D5:1 E5:.5 F5:.5 E5:1 D5:1 | C5:1 D5:1 G4:2 |"
    r, _ = stimme(a1 + a2 + b + a2, 'R', 1)
    l1, t = takte([C, G7, C, G7, C, G7, C], GANZ)
    l2, t = takte([['G2', 'D3', 'G3']], [(0, 2, [0, 2])], start=t); l3, t = takte([C], [(0, 2, [0, 2])], start=t)
    l4, t = takte([G, G, G, G7, C, G7, C], VIERTEL, start=t)
    l5, t = takte([G7], [(0, 2, [0, 2])], start=t); l6, t = takte([['C3', 'G3', 'C4']], [(0, 2, [0, 1, 2])], start=t)
    return zeit([r, l1, l2, l3, l4, l5, l6], 0.5)


def entchen():
    m = "C5:1 D5:1 E5:1 F5:1 | G5:2 G5:2 | A5:1 A5:1 A5:1 A5:1 | G5:4 | A5:1 A5:1 A5:1 A5:1 | G5:4 | F5:1 F5:1 F5:1 F5:1 | E5:2 E5:2 | D5:1 D5:1 D5:1 D5:1 | C5:4 |"
    r, _ = stimme(m + m, 'R', 1)
    ak = [C, C, F_ENG, C, F_ENG, C, G7, C, G7, C]
    l1, t = takte(ak, GANZ); l2, t = takte(ak[:9], VIERTEL, start=t); l3, t = takte([['C3', 'G3', 'C4']], [(0, 4, [0, 1, 2])], start=t)
    return zeit([r, l1, l2, l3], 0.44)


def jakob():
    """Als echter Kanon: die linke Hand setzt zwei Takte später zwei Oktaven tiefer ein."""
    m = ("C5:1 D5:1 E5:1 C5:1 | C5:1 D5:1 E5:1 C5:1 | E5:1 F5:1 G5:2 | E5:1 F5:1 G5:2 | G5:.5 A5:.5 G5:.5 F5:.5 E5:1 C5:1 | "
         "G5:.5 A5:.5 G5:.5 F5:.5 E5:1 C5:1 | C5:1 G4:1 C5:2 | C5:1 G4:1 C5:2 |")
    r, t = stimme(m + m, 'R', 1)
    l, t2 = stimme(m + m, 'L', 1, start=8, hoch=-24)
    e, _ = stimme("E5+G5:4 | E5+C5:4", 'R', 1, start=t)
    return zeit([r, l, e], 0.46)


def weihnachtsmann():
    a = "C5:1 C5:1 G5:1 G5:1 | A5:1 A5:1 G5:2 | F5:1 F5:1 E5:1 E5:1 | D5:1 D5:1 C5:2 |"
    b = "G5:1 G5:1 F5:1 F5:1 | E5:1 E5:1 D5:2 |"
    r, _ = stimme(a + b + b + a, 'R', 1)
    halb = [(0, 1, [0]), (1, 1, [1, 2])]
    A = [C, C, F, C, G7, C, G7, C]; B = [C, F, C, G]
    l, _ = takte(A + B + B + A[:7], halb); l2, _ = takte([['C3', 'G3', 'C4']], [(0, 2, [0, 1, 2])], start=46)
    return zeit([r, l, l2], 0.5)


def jingle():
    v = ("G4:1 E5:1 D5:1 C5:1 | G4:3 G4:.5 G4:.5 | G4:1 E5:1 D5:1 C5:1 | A4:4 | A4:1 F5:1 E5:1 D5:1 | B4:4 | G5:1 G5:1 F5:1 D5:1 | E5:4 |"
         "G4:1 E5:1 D5:1 C5:1 | G4:4 | G4:1 E5:1 D5:1 C5:1 | A4:3 A4:1 | A4:1 F5:1 E5:1 D5:1 | G5:1 G5:1 G5:1 G5:1 | A5:1 G5:1 F5:1 D5:1 | C5:2 G5:2 |")
    k = "E5:1 E5:1 E5:2 | E5:1 E5:1 E5:2 | E5:1 G5:1 C5:1.5 D5:.5 | E5:4 | F5:1 F5:1 F5:1.5 F5:.5 | F5:1 E5:1 E5:1 E5:.5 E5:.5 |"
    r, _ = stimme(v + k + "E5:1 D5:1 D5:1 E5:1 | D5:2 G5:2 |" + k + "G5:1 G5:1 F5:1 D5:1 | C5:4 |", 'R', 1)
    D7 = ['D3', 'F#3', 'C4']
    hop = [(0, 1, [0]), (1, 1, [1, 2]), (2, 1, [0]), (3, 1, [1, 2])]
    l, t = takte([C, C, C, F, F, G, G7, C, C, C, C, F, F, G, G7, C, C, C, C, C, F, C, D7, G, C, C, C, C, F, C, G7], hop)
    l2, _ = takte([['C3', 'G3', 'C4']], [(0, 4, [0, 1, 2])], start=t)
    return zeit([r, l, l2], 0.32)


def stille_nacht():
    a = "G4:1.5 A4:.5 G4:1 | E4:3 |"
    b = "A4:2 A4:1 | C5:1.5 B4:.5 A4:1 |"
    r, _ = stimme(a + a + "D5:2 D5:1 | B4:3 | C5:2 C5:1 | G4:3 |" + b + a + b + a +
                  "D5:2 D5:1 | F5:1.5 D5:.5 B4:1 | C5:3 | E5:3 | C5:1.5 G4:.5 E4:1 | G4:1.5 F4:.5 D4:1 | C4:6", 'R', 1)
    c = ['C3', 'G3', 'E3']; f = F_ENG; g = ['G2', 'D3', 'F3']
    l, t = takte([c, c, c, c, g, g, c, c, f, f, c, c, f, f, c, c, g, g, c, c, c, g], DREI)
    l2, _ = takte([['C3', 'E3', 'G3']], [(0, 6, [0]), (1, 5, [1]), (2, 4, [2])], start=t)
    return zeit([r, l, l2], 0.52)


def tannenbaum():
    a = "F4:.75 F4:.25 F4:1.5 G4:.5 | A4:.75 A4:.25 A4:1.5 A4:.5 | G4:.5 A4:.5 Bb4:1 E4:1 | G4:1 F4:1"
    b = "C5:.5 A4:.5 D5:1.5 C5:.5 | C5:.75 Bb4:.25 Bb4:1.5 Bb4:.5 | Bb4:.5 G4:.5 C5:1.5 Bb4:.5 | Bb4:.75 A4:.25 A4:1"
    r, _ = stimme("C4:1 |" + a + " C4:1 |" + a + " r:.5 C5:.5 |" + b + " C4:1 |" + a + " r:1", 'R', 1)
    f, d, g, c = F_ENG, ['D3', 'F3', 'A3'], ['G2', 'Bb2', 'D3'], ['C3', 'E3', 'Bb3']
    A = [f, d, c, f]
    l, t = takte(A + A + [f, c, c, f] + A[:3], DREI_RUHIG, start=1)
    l2, _ = takte([f], [(0, 3, [0, 1, 2])], start=t)
    return zeit([r, l, l2], 0.6)


def amazing():
    r, _ = stimme("D4:1 | G4:2 B4:.5 G4:.5 | B4:2 A4:1 | G4:2 E4:1 | D4:2 D4:1 | G4:2 B4:.5 G4:.5 | B4:2 A4:1 | D5:3 | D5:2 B4:1 |"
                  "D5:1.5 B4:.5 D5:.5 B4:.5 | G4:2 D4:1 | E4:1.5 G4:.5 G4:.5 E4:.5 | D4:2 D4:1 | G4:2 B4:.5 G4:.5 | B4:2 A4:1 | G4:6", 'R', 1)
    g, c, d, e = G, C, ['D3', 'F#3', 'A3'], ['E2', 'B2', 'E3']
    l, t = takte([g, g, c, g, g, e, d, d, g, g, c, g, e, d], DREI, start=1)
    l2, _ = takte([g], [(0, 6, [0]), (1, 5, [1]), (2, 4, [2])], start=t)
    return zeit([r, l, l2], 0.72)


def menuett():
    a = "D5:1 G4:.5 A4:.5 B4:.5 C5:.5 | D5:1 G4:1 G4:1 | E5:1 C5:.5 D5:.5 E5:.5 F#5:.5 | G5:1 G4:1 G4:1 | C5:1 D5:.5 C5:.5 B4:.5 A4:.5 | B4:1 C5:.5 B4:.5 A4:.5 G4:.5 |"
    r, _ = stimme(a + "F#4:1 G4:.5 A4:.5 B4:.5 G4:.5 | A4:3 |" + a + "A4:1 B4:.5 A4:.5 G4:.5 F#4:.5 | G4:3 |"
                  "B5:1 G5:.5 A5:.5 B5:.5 G5:.5 | A5:1 D5:.5 E5:.5 F#5:.5 D5:.5 | G5:1 E5:.5 F#5:.5 G5:.5 D5:.5 | C#5:1 B4:.5 C#5:.5 A4:1 |"
                  "A4:.5 B4:.5 C#5:.5 D5:.5 E5:.5 F#5:.5 | G5:1 F#5:1 E5:1 | F#5:1 A4:1 C#5:1 | D5:3 |"
                  + a + "A4:1 B4:.5 A4:.5 G4:.5 F#4:.5 | G4:3 |", 'R', 1)
    b2 = "B3:2 A3:1 | G3:1 B3:1 G3:1 | C4:3 | B3:1 C4:.5 B3:.5 A3:.5 G3:.5 | A3:2 F#3:1 | G3:2 B3:1 | C4:1 D4:1 D3:1 |"
    l, _ = stimme("G3+B3:2 A3:1 | B3:3 | C4:3 | B3:3 | A3:3 | G3:3 | D4:1 B3:1 G3:1 | D4:1 D3:.5 C4:.5 B3:.5 A3:.5 |" + b2 + "G3:2 G2:1 |"
                  "G3:3 | F#3:3 | E3:1 G3:1 E3:1 | A3:2 A2:1 | A3:3 | B3:1 D4:1 C#4:1 | D4:1 F#3:1 A3:1 | D4:1 D3:1 C4:1 |" + b2 + "G2+G3:3 |", 'L', 1)
    return zeit([r, l], 0.42)


def kanon():
    m = ("F#5:2 E5:2 D5:2 C#5:2 B4:2 A4:2 B4:2 C#5:2 |"
         "D5:1 F#5:1 A5:1 G5:1 F#5:1 D5:1 F#5:1 E5:1 D5:1 B4:1 D5:1 A5:1 G5:1 B5:1 A5:1 G5:1 |"
         "A5:.5 F#5:.25 G5:.25 A5:.5 F#5:.25 G5:.25 A5:.25 A4:.25 B4:.25 C#5:.25 D5:.25 E5:.25 F#5:.25 G5:.25 "
         "F#5:.5 D5:.25 E5:.25 F#5:.5 F#4:.25 G4:.25 A4:.25 B4:.25 A4:.25 G4:.25 A4:.25 F#4:.25 G4:.25 A4:.25 "
         "G4:.5 B4:.25 A4:.25 G4:.5 F#4:.25 E4:.25 F#4:.25 E4:.25 D4:.25 E4:.25 F#4:.25 G4:.25 A4:.25 B4:.25 "
         "G4:.5 B4:.25 A4:.25 B4:.5 C#5:.25 D5:.25 A4:.25 B4:.25 C#5:.25 D5:.25 E5:.25 F#5:.25 G5:.25 A5:.25 |"
         "F#5+A5:2 E5+A5:2 D5+F#5:2 C#5+F#5:2 B4+D5:2 A4+D5:2 B4+D5:2 C#5+E5:2 | D5+F#5:4")
    r, _ = stimme(m, 'R', 1)
    b = [['D3', 'F#3', 'A3'], ['A2', 'C#3', 'E3'], ['B2', 'D3', 'F#3'], ['F#2', 'A2', 'C#3'], ['G2', 'B2', 'D3'], ['D2', 'F#2', 'A2'], ['G2', 'B2', 'D3'], ['A2', 'C#3', 'E3']]
    l0, t = takte(b, [(0, 2, [0])])
    l1, t = takte(b * 3, [(0, .5, [0]), (.5, .5, [1]), (1, .5, [2]), (1.5, .5, [1])], start=t)
    l2, _ = takte([['D2', 'A2', 'D3']], [(0, 4, [0, 1, 2])], start=t)
    return zeit([r, l0, l1, l2], 0.58)


def greensleeves():
    a = "C5:2 D5:1 | E5:1.5 F#5:.5 E5:1 | D5:2 B4:1 | G4:1.5 A4:.5 B4:1 | "
    e1 = "C5:2 A4:1 | A4:1.5 G#4:.5 A4:1 | B4:2 G#4:1 | E4:2 A4:1 |"
    e1b = "C5:2 A4:1 | A4:1.5 G#4:.5 A4:1 | B4:2 G#4:1 | E4:3 |"
    e2 = "C5:1.5 B4:.5 A4:1 | G#4:1.5 F#4:.5 G#4:1 | A4:3 | A4:3 |"
    c = "G5:3 | G5:1.5 F#5:.5 E5:1 | D5:2 B4:1 | G4:1.5 A4:.5 B4:1 | "
    r, _ = stimme("A4:1 |" + a + e1 + a + e2 + c + e1b + c + e2, 'R', 1)
    am, g, em, e, cc, f = ['A2', 'E3', 'C4'], ['G2', 'D3', 'B3'], ['E2', 'B2', 'G3'], ['E2', 'B2', 'G#3'], ['C3', 'G3', 'C4'], ['F2', 'C3', 'A3']
    A1, A2 = [am, am, g, em, am, f, e, e], [am, am, g, em, am, e, am, am]
    B1, B2 = [cc, cc, g, em, am, f, e, e], [cc, cc, g, em, am, e, am]
    l, t = takte(A1 + A2 + B1 + B2, DREI, start=1)
    l2, _ = takte([['A2', 'E3', 'A3']], [(0, 3, [0, 1, 2])], start=t)
    return zeit([r, l, l2], 0.4)


def mondschein():
    """Beginn des ersten Satzes, Takt 1 bis 9, danach eigener Schluss auf cis-Moll."""
    def tr(*g):
        return ' '.join('%s:%.6f' % (n, 1 / 3) for x in g for n in x.split())
    A, B_ = "G#3 C#4 E4", "A3 C#4 E4"
    r1, _ = stimme(' '.join([tr(*[A] * 8), tr(B_, B_, "A3 D4 F#4", "A3 D4 F#4"), tr("G#3 B#3 F#4", A, "G#3 C#4 D#4", "F#3 B#3 D#4"),
                             tr("E3 G#3 C#4", A, A, A), tr(*["G#3 D#4 F#4"] * 4), tr(A, A, "A3 C#4 F#4", "A3 C#4 F#4"),
                             tr("G#3 B3 E4", "G#3 B3 E4", "A3 B3 D#4", "A3 B3 D#4"), tr("G#3 B3 r", *["G#3 B3 E4"] * 3), tr("G#3 C#4 E4", "G#3 C#4 E4")]), 'R', 1)
    r2, _ = stimme("G#4:.75 G#4:.25 | G#4:3 G#4:.75 G#4:.25 | G#4:2 A4:2 | G#4:2 F#4:1 B4:1 | E4:1", 'R', 1, start=19)
    r3, _ = stimme("C#4+E4+G#4:4", 'R', 1, start=38)
    l, _ = stimme("C#2+C#3:4 | B1+B2:4 | A1+A2:2 F#1+F#2:2 | G#1+G#2:4 | C#2+C#3:4 | B#1+B#2:4 | C#2+C#3:2 F#1+F#2:2 | B1+B2:4 | E2+E3:4 | C#2+C#3:6", 'L', 1)
    return zeit([r1, r2, r3, l], 0.98)


def gymnopedie():
    """Beginn der ersten Gymnopédie: Einleitung, erstes Thema zweimal."""
    th = "r:1 F#5:1 A5:1 | G5:1 F#5:1 C#5:1 | B4:1 C#5:1 D5:1 | A4:3 | "
    r, _ = stimme("r:12 |" + th + "F#4:12 |" + th + "F#4:9 ", 'R', 1)
    l = []
    for i in range(19):
        ba, ak = ('G2', 'B3+D4+F#4') if i % 2 == 0 else ('D2', 'A3+C#4+F#4')
        a, _ = stimme('%s:3' % ba, 'L', 1, start=3 * i)
        # Akkorde liegen für die linke Hand, F#4 fehlt dort, wo die rechte denselben Ton hält
        halten = 8 <= i <= 11 or i >= 16
        b, _ = stimme('%s:2' % (ak[:-4] if halten else ak), 'L', 1, start=3 * i + 1)
        l += a + b
    return zeit([r, l], 0.7)


def bergkoenig():
    a = "B3:1 C#4:1 D4:1 E4:1 F#4:1 D4:1 F#4:2 | F4:1 C#4:1 F4:2 E4:1 C4:1 E4:2 | B3:1 C#4:1 D4:1 E4:1 F#4:1 D4:1 F#4:1 B4:1 | A4:1 F#4:1 D4:1 F#4:1 A4:4 |"
    b = "F#4:1 G#4:1 A#4:1 B4:1 C#5:1 A#4:1 C#5:2 | D5:1 A#4:1 D5:2 C#5:1 A#4:1 C#5:2 | F#4:1 G#4:1 A#4:1 B4:1 C#5:1 A#4:1 C#5:2 | D5:1 A#4:1 D5:2 C#5:4 |"
    alle, t = [], 0.0
    LA = [('B1', 'F#2'), ('B1', 'F#2'), ('B1', 'F#2'), ('D2', 'A2')]
    LB = [('F#1', 'C#2'), ('D2', 'A#1', 'F#1', 'C#2'), ('F#1', 'C#2'), ('D2', 'A#1', 'F#1', 'C#2')]
    plan = [(a, LA, 0, 0), (a, LA, 0, 0), (b, LB, 0, 0), (b, LB, 0, 0), (a, LA, 12, 1), (a, LA, 12, 1)]
    sek, erg = 0.0, []
    for i, (m, lb, hoch, voll) in enumerate(plan):
        k = 0.25 - 0.018 * i   # wird schneller und lauter, wie im Original
        r, _ = stimme(m, 'R', 1, hoch=hoch, bindung=0.8)
        l = []
        for q, ba in enumerate(lb):
            for z in range(4):
                n = ba[z % len(ba)]
                if voll:
                    n = n + '+' + n[:-1] + str(int(n[-1]) + 1)
                s, _ = stimme(n + ':1', 'L', 1, start=8 * q + 2 * z, hoch=0 if voll else 12)
                l += s
        erg += [[sek + s * k, sek + e * k, p, hd] for s, e, p, hd in r + l]
        sek += 32 * k
    for j, d in enumerate((0, .5, 1.0)):
        for p, hd in ((35, 'L'), (47, 'L'), (71, 'R'), (74, 'R'), (78, 'R')) if j != 1 else ((30, 'L'), (42, 'L'), (70, 'R'), (73, 'R'), (78, 'R')):
            erg.append([sek + d, sek + d + (.25 if j < 2 else 1.6), p, hd])
    return [[1 + s, 1 + e, p, h] for s, e, p, h in erg]


# id, Name (Komponist: Titel), Datei, Funktion. Stufe, Bild und Thema stehen in der App (ktsammlung.js).
SAMMLUNG = [
    ('ode', 'Beethoven: Ode an die Freude', ode), ('entchen', 'Volkslied: Alle meine Entchen', entchen), ('jakob', 'Volkslied: Bruder Jakob', jakob),
    ('weihnachtsmann', 'Volkslied: Morgen kommt der Weihnachtsmann', weihnachtsmann), ('jingle', 'Pierpont: Jingle Bells', jingle),
    ('stille-nacht', 'Gruber: Stille Nacht', stille_nacht), ('tannenbaum', 'Volkslied: O Tannenbaum', tannenbaum), ('amazing', 'Volkslied: Amazing Grace', amazing),
    ('menuett', 'Petzold: Menuett in G-Dur', menuett), ('kanon', 'Pachelbel: Kanon in D', kanon), ('greensleeves', 'Volkslied: Greensleeves', greensleeves),
    ('mondschein', 'Beethoven: Mondscheinsonate', mondschein), ('gymnopedie', 'Satie: Gymnopédie Nr. 1', gymnopedie),
    ('bergkoenig', 'Grieg: In der Halle des Bergkönigs', bergkoenig),
]

if __name__ == '__main__':   # Selbstprüfung: Doppelungen, Handspanne, gekreuzte Hände
    for i, n, f in SAMMLUNG:
        t = sorted(f()); W = []
        for h in 'LR':
            q = [x for x in t if x[3] == h]
            sp = max(max(y[2] for y in q if y[0] <= x[0] + .001 < y[1]) - min(y[2] for y in q if y[0] <= x[0] + .001 < y[1]) for x in q)
            W.append('%s %d-%d Spanne %d' % (h, min(x[2] for x in q), max(x[2] for x in q), sp))
        leicht = i in ('ode', 'entchen', 'weihnachtsmann', 'stille-nacht', 'tannenbaum', 'amazing')
        assert not leicht or all(int(w.rsplit(' ', 1)[1]) <= 12 for w in W), '%s ist leicht, greift aber weiter als eine Oktave: %s' % (i, W)
        dop = sum(1 for a in range(len(t)) for b in range(a + 1, min(a + 40, len(t))) if t[a][2] == t[b][2] and t[b][0] < t[a][1] - .001)
        kr = sum(1 for x in t if x[3] == 'R' and any(y[3] == 'L' and y[2] >= x[2] and y[0] <= x[0] + .001 < y[1] for y in t))
        print('%-15s %3d Töne %5.1f s  %s  doppelt %d gekreuzt %d' % (i, len(t), max(x[1] for x in t), '; '.join(W), dop, kr))
