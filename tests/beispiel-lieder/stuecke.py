"""Gemeinfreie Beispiel-Stücke als Notenlisten (selbst erzeugt, kein fremdes Notenbild, keine fremde Aufnahme).

Grundlage: die Kompositionen selbst (Beethoven gest. 1827, Bach gest. 1750, beide gemeinfrei).
Zum Abgleich der Tonhöhen dienten die gemeinfreien Mutopia-Ausgaben (Lizenz: Public Domain):
  Für Elise WoO 59:  https://www.mutopiaproject.org/cgibin/piece-info.cgi?id=931
  Präludium BWV 846: https://www.mutopiaproject.org/cgibin/piece-info.cgi?id=5
Zeit, Tempo, Haltedauer, Handzuordnung und der vereinfachte Schluss des Präludiums sind eigene Umsetzung.

Ausgabe je Note: [start_s, ende_s, midi, hand]  (hand 'L' oder 'R')
"""
import re

LETTER = {'c': 0, 'd': 2, 'e': 4, 'f': 5, 'g': 7, 'a': 9, 'b': 11}


def ly(p):
    """LilyPond-Tonname absolut (c = C3 = 48, c' = C4 = 60) in MIDI."""
    m = re.fullmatch(r"([a-g])(is|es|s)?([',]*)", p)
    n = 48 + LETTER[m.group(1)]
    if m.group(2) == 'is':
        n += 1
    elif m.group(2) in ('es', 's'):
        n -= 1
    n += 12 * m.group(3).count("'") - 12 * m.group(3).count(',')
    return n


# ---------------- Für Elise (A-Teil, Zwischenteil, A-Teil) ----------------
# 3/8-Takt, Raster in Sechzehnteln. Eintrag: (sechzehntel_im_takt, dauer_in_16teln, ton, hand)
# LH-Brechungen klingen wie mit Pedal bis zum Taktende weiter (so zeigen es übliche Lernvideos).
FE_TAKTE = {
    'auf':  [(4, 1, "e''", 'R'), (5, 1, "dis''", 'R')],
    't1':   [(0, 1, "e''", 'R'), (1, 1, "dis''", 'R'), (2, 1, "e''", 'R'), (3, 1, "b'", 'R'), (4, 1, "d''", 'R'), (5, 1, "c''", 'R')],
    't2':   [(0, 6, "a,", 'L'), (1, 5, "e", 'L'), (2, 4, "a", 'L'), (0, 2, "a'", 'R'), (3, 1, "c'", 'R'), (4, 1, "e'", 'R'), (5, 1, "a'", 'R')],
    't3':   [(0, 6, "e,", 'L'), (1, 5, "e", 'L'), (2, 4, "gis", 'L'), (0, 2, "b'", 'R'), (3, 1, "e'", 'R'), (4, 1, "gis'", 'R'), (5, 1, "b'", 'R')],
    't4':   [(0, 6, "a,", 'L'), (1, 5, "e", 'L'), (2, 4, "a", 'L'), (0, 2, "c''", 'R'), (3, 1, "e'", 'R'), (4, 1, "e''", 'R'), (5, 1, "dis''", 'R')],
    't7':   [(0, 6, "e,", 'L'), (1, 5, "e", 'L'), (2, 4, "gis", 'L'), (0, 2, "b'", 'R'), (3, 1, "e'", 'R'), (4, 1, "c''", 'R'), (5, 1, "b'", 'R')],
    't8a':  [(0, 6, "a,", 'L'), (1, 5, "e", 'L'), (2, 4, "a", 'L'), (0, 2, "a'", 'R'), (4, 1, "e''", 'R'), (5, 1, "dis''", 'R')],
    't8b':  [(0, 6, "a,", 'L'), (1, 5, "e", 'L'), (2, 4, "a", 'L'), (0, 2, "a'", 'R'), (3, 1, "b'", 'R'), (4, 1, "c''", 'R'), (5, 1, "d''", 'R')],
    't9':   [(0, 6, "c", 'L'), (1, 5, "g", 'L'), (2, 4, "c'", 'L'), (0, 3, "e''", 'R'), (3, 1, "g'", 'R'), (4, 1, "f''", 'R'), (5, 1, "e''", 'R')],
    't10':  [(0, 6, "g,", 'L'), (1, 5, "g", 'L'), (2, 4, "b", 'L'), (0, 3, "d''", 'R'), (3, 1, "f'", 'R'), (4, 1, "e''", 'R'), (5, 1, "d''", 'R')],
    't11':  [(0, 6, "a,", 'L'), (1, 5, "e", 'L'), (2, 4, "a", 'L'), (0, 3, "c''", 'R'), (3, 1, "e'", 'R'), (4, 1, "d''", 'R'), (5, 1, "c''", 'R')],
    # Takte 12 bis 14: die E-Kette wechselt zwischen den Händen (so steht es in der gemeinfreien Ausgabe)
    't12':  [(0, 3, "e,", 'L'), (1, 2, "e", 'L'), (2, 1, "e'", 'L'), (0, 2, "b'", 'R'), (3, 1, "e'", 'R'), (4, 1, "e''", 'R'), (5, 1, "e'", 'L')],
    't13':  [(0, 1, "e''", 'L'), (1, 1, "e''", 'R'), (2, 1, "e'''", 'R'), (3, 1, "dis''", 'L'), (4, 1, "e''", 'L'), (5, 1, "dis''", 'R')],
    't14':  [(0, 1, "e''", 'R'), (1, 1, "dis''", 'L'), (2, 1, "e''", 'L'), (3, 1, "dis''", 'R'), (4, 1, "e''", 'R'), (5, 1, "dis''", 'R')],
    'ende': [(0, 12, "a,", 'L'), (1, 11, "e", 'L'), (2, 10, "a", 'L'), (0, 12, "a'", 'R')],
}
FE_FOLGE = (['t1', 't2', 't3', 't4', 't1', 't2', 't7', 't8a'] +
            ['t1', 't2', 't3', 't4', 't1', 't2', 't7', 't8b'] +
            ['t9', 't10', 't11', 't12', 't13', 't14'] +
            ['t1', 't2', 't3', 't4', 't1', 't2', 't7', 'ende'])


def fuer_elise(s16=0.19, start=1.0):
    out = []
    # Auftakt: die letzten zwei Sechzehntel eines Takts vor Takt 1
    t0 = start - 4 * s16
    for pos, d, ton, h in FE_TAKTE['auf']:
        out.append([t0 + pos * s16, t0 + (pos + d) * s16, ly(ton), h])
    t = start + 2 * s16
    for i, name in enumerate(FE_FOLGE):
        # kurzes Ritardando im letzten Takt vor dem Schluss
        k = s16 * (1.12 if i >= len(FE_FOLGE) - 2 else 1.0)
        for pos, d, ton, h in FE_TAKTE[name]:
            out.append([t + pos * k, t + (pos + d) * k * 0.97, ly(ton), h])
        t += 6 * k
    return out


# ---------------- Präludium C-Dur BWV 846 ----------------
# Je Takt: tiefer Halteton (n1), zweiter Halteton (n2), drei Töne der Brechung (n3..n5).
# Tonhöhen gegen Mutopia abgeglichen (rechte Hand dort eine Oktave höher transponiert, hier schon eingerechnet).
BWV846 = [
    ("c'", "e'", "g'", "c''", "e''"), ("c'", "d'", "a'", "d''", "f''"), ("b", "d'", "g'", "d''", "f''"), ("c'", "e'", "g'", "c''", "e''"),
    ("c'", "e'", "a'", "e''", "a''"), ("c'", "d'", "fis'", "a'", "d''"), ("b", "d'", "g'", "d''", "g''"), ("b", "c'", "e'", "g'", "c''"),
    ("a", "c'", "e'", "g'", "c''"), ("d", "a", "d'", "fis'", "c''"), ("g", "b", "d'", "g'", "b'"), ("g", "bes", "e'", "g'", "cis''"),
    ("f", "a", "d'", "a'", "d''"), ("f", "aes", "d'", "f'", "b'"), ("e", "g", "c'", "g'", "c''"), ("e", "f", "a", "c'", "f'"),
    ("d", "f", "a", "c'", "f'"), ("g,", "d", "g", "b", "f'"), ("c", "e", "g", "c'", "e'"), ("c", "g", "bes", "c'", "e'"),
    ("f,", "f", "a", "c'", "e'"), ("fis,", "c", "a", "c'", "ees'"), ("aes,", "f", "b", "c'", "d'"), ("g,", "f", "g", "b", "d'"),
    ("g,", "e", "g", "c'", "e'"), ("g,", "d", "g", "c'", "f'"), ("g,", "d", "g", "b", "f'"), ("g,", "ees", "a", "c'", "fis'"),
    ("g,", "e", "g", "c'", "g'"), ("g,", "d", "g", "c'", "f'"), ("g,", "d", "g", "b", "f'"), ("c,", "c", "g", "bes", "e'"),
]


def praeludium(s16=0.21, start=1.0):
    out = []
    t = start
    for i, (n1, n2, a, b, c) in enumerate(BWV846):
        k = s16 * (1.0 + 0.10 * max(0, i - 29))   # sanftes Ritardando in den letzten Takten
        for half in (0, 8):
            h0 = t + half * k
            out.append([h0, h0 + 8 * k * 0.98, ly(n1), 'L'])
            out.append([h0 + k, h0 + 8 * k * 0.98, ly(n2), 'L'])
            for j, ton in enumerate((a, b, c, a, b, c)):
                s = h0 + (2 + j) * k
                out.append([s, s + k * 0.95, ly(ton), 'R'])
        t += 16 * k
    # Schluss vereinfacht (eigene Umsetzung): Brechung über F-Dur und G7 auf Orgelpunkt C, dann C-Dur-Akkord
    k = s16 * 1.35
    for figur, n2 in ((("f", "a", "c'", "f'", "c'", "a", "c'", "a"), "c"), (("g", "b", "d'", "f'", "d'", "b", "d'", "b"), "b,")):
        out.append([t, t + 16 * k * 0.98, ly("c,"), 'L'])
        out.append([t + k, t + 16 * k * 0.98, ly(n2), 'L'])
        for j, ton in enumerate((figur + figur)[:14]):
            s = t + (2 + j) * k
            out.append([s, s + k * 0.95, ly(ton), 'R'])
        t += 16 * k
    ende = t + 16 * k * 1.3
    for ton, h in (("c,", 'L'), ("c", 'L'), ("e'", 'R'), ("g'", 'R'), ("c''", 'R')):
        out.append([t + (0.06 if h == 'R' else 0), ende, ly(ton), h])
    return out


STUECKE = [
    {"id": "fuer-elise", "name": "Beethoven: Für Elise (WoO 59)", "datei": "Beispiel - Fuer Elise (Beethoven)", "match": ["elise"], "noten": fuer_elise},
    {"id": "praeludium-c", "name": "Bach: Präludium C-Dur (BWV 846)", "datei": "Beispiel - Praeludium C-Dur (Bach)", "match": ["praeludium", "präludium", "prelude"], "noten": praeludium},
]
