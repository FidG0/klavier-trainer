"""Freie Klavierstücke aus dem Mutopia-Projekt (24.12.2026). Komponisten über 70 Jahre tot, Notensatz laut Mutopia "Public Domain".
Vier Stücke, die auf TikTok besonders laufen, gibt es dort nur mit Lizenz: die nennt lizenz, und die App zeigt sie im Fuß der Sammlung an.
Aufruf im App-Ordner:  python3 tests/beispiel-lieder/stuecke_mutopia.py [id ...]     braucht: pip install mido
Schreibt beispiel/s-<id>.json: {id, name, dur, ped, q, n: [[Anfang, Ende, Tonhöhe, Hand 0=links 1=rechts, Stärke], ...]}
"""
import json, os, sys
import mido

HIER = os.path.dirname(os.path.abspath(__file__))
APP = os.path.abspath(os.path.join(HIER, '..', '..'))
SA3, SA4, SA2, BY3 = 'CC BY-SA 3.0', 'CC BY-SA 4.0', 'CC BY-SA 2.5', 'CC BY 3.0'
# id: (Mutopia-Nummer, Name, {tempo: Faktor auf die Geschwindigkeit, bis: Ende in Vierteln, ped: Pedal, hoch: Halbtöne, links: Spuren der linken Hand, lizenz})
S = {
    'gymnopedie-1': (37, 'Satie: Gymnopédie Nr. 1', dict(tempo=1.12, ped=1, mitte=67)),
    'gymnopedie-3': (39, 'Satie: Gymnopédie Nr. 3', dict(tempo=1.1, ped=1, mitte=67)),
    'gnossienne-1': (2035, 'Satie: Gnossienne Nr. 1', dict(ped=1, lizenz=SA4, satz='Knute Snortum')),
    'clair-de-lune': (1778, 'Debussy: Clair de Lune', dict(ped=1)),
    'arabesque-1': (1777, 'Debussy: Arabesque Nr. 1', dict(tempo=.85, ped=1)),
    'nocturne-9-2': (1590, 'Chopin: Nocturne Es-Dur', dict(ped=1, lizenz=SA3, satz='Renato Biolcati Rinaldi')),
    'prelude-e': (468, 'Chopin: Prélude e-Moll', dict(ped=1)),
    'regentropfen': (471, 'Chopin: Regentropfen-Prélude', dict(ped=1)),
    'prelude-a': (470, 'Chopin: Prélude A-Dur', dict(tempo=.75, ped=1)),
    'prelude-c': (472, 'Chopin: Prélude c-Moll', dict(ped=1)),
    'fantaisie': (1693, 'Chopin: Fantaisie-Impromptu', dict(ped=1)),
    'walzer-h': (511, 'Chopin: Walzer h-Moll', dict(ped=1)),
    'minutenwalzer': (483, 'Chopin: Minutenwalzer', dict(tempo=.85, ped=1)),
    'revolution': (743, 'Chopin: Revolutionsetüde', dict(tempo=.9, ped=1)),
    'mondschein-1': (276, 'Beethoven: Mondscheinsonate, 1. Satz', dict(ped=1, lizenz=SA2, satz='Stewart Holmes')),
    'fuer-elise-ganz': (931, 'Beethoven: Für Elise', dict(ped=1)),
    'pathetique-2': (295, 'Beethoven: Pathétique, 2. Satz', dict(tempo=.85, ped=1)),
    'traeumerei': (504, 'Schumann: Träumerei', dict(ped=1)),
    'fremde-laender': (354, 'Schumann: Von fremden Ländern', dict(tempo=.8, ped=1)),
    'consolation-3': (1647, 'Liszt: Consolation Nr. 3', dict(ped=1, lizenz=BY3, satz='Ryan Prince')),
    'rach-cis': (2033, 'Rachmaninow: Prélude cis-Moll', dict(ped=1, lizenz=SA4, satz='Petro Kostandy')),
    'tuerkischer-marsch': (108, 'Mozart: Türkischer Marsch', dict(tempo=2, ped=0)),
    'kv331-thema': (614, 'Mozart: Thema aus der A-Dur-Sonate', dict(ped=0)),
    'fantasie-d': (2034, 'Mozart: Fantasie d-Moll', dict(ped=1)),
    'praeludium': (5, 'Bach: Präludium C-Dur', dict(tempo=1.05, ped=1)),
    'air': (461, 'Bach: Air', dict(hoch=12, links=('tenorTwo', 'bass'), ped=0)),
    'invention-13': (59, 'Bach: Invention a-Moll', dict(tempo=.75, ped=0, links=('two',))),
    'invention-8': (61, 'Bach: Invention F-Dur', dict(tempo=.9, ped=0, links=('two',))),
    'entertainer': (263, 'Joplin: The Entertainer', dict(ped=0)),
    'maple-leaf': (23, 'Joplin: Maple Leaf Rag', dict(tempo=.75, ped=0)),
    'solace': (482, 'Joplin: Solace', dict(tempo=.8, ped=1)),
    'brahms-walzer': (794, 'Brahms: Walzer As-Dur', dict(tempo=.9, ped=1)),
    'intermezzo': (535, 'Brahms: Intermezzo A-Dur', dict(tempo=.9, ped=1)),
    'moment-musical': (1023, 'Schubert: Moment musical f-Moll', dict(ped=0)),
    'schubert-ges': (1193, 'Schubert: Impromptu Ges-Dur', dict(ped=1)),
    'ungarische-melodie': (758, 'Schubert: Ungarische Melodie', dict(ped=0, links=('right',))),
    'bergkoenig-ganz': (1888, 'Grieg: In der Halle des Bergkönigs', dict(ped=0)),
    'troldhaugen': (781, 'Grieg: Hochzeitstag auf Troldhaugen', dict(ped=1)),
    'holzsoldaten': (1806, 'Tschaikowski: Marsch der Holzsoldaten', dict(ped=0)),
    'burg-arabesque': (203, 'Burgmüller: Arabesque', dict(tempo=.8, ped=0)),
    'burg-ballade': (227, 'Burgmüller: Ballade', dict(ped=0)),
    'burg-innocence': (214, 'Burgmüller: Unschuld', dict(tempo=.9, ped=0)),
    'burg-candeur': (202, 'Burgmüller: Offenheit', dict(tempo=.85, ped=0)),
    'brindisi': (1215, 'Verdi: Trinklied aus La Traviata', dict(ped=0)),
}
LINKS = ('low', 'down', 'bass', 'lh', 'left', 'staffl', 'apartb', 'izq', 'downiii')


def quelle(nr):
    return os.path.join(HIER, 'quellen', '%d.mid' % nr)


def lies(nr, o):
    """Töne in Vierteln [Anfang, Ende, Tonhöhe, Hand], dazu Viertel -> Sekunden."""
    m = mido.MidiFile(quelle(nr)); tpb = m.ticks_per_beat; tempi = []; roh = []; spur = 0
    for tr in m.tracks:
        t = 0; offen = {}; da = []
        for x in tr:
            t += x.time
            if x.type == 'set_tempo':
                tempi.append((t / tpb, x.tempo / 1e6))
            elif x.type == 'note_on' and x.velocity:
                offen.setdefault(x.note, []).append(t)
            elif x.type in ('note_on', 'note_off') and offen.get(x.note):
                da.append((offen[x.note].pop(0) / tpb, t / tpb, x.note))
        if da:
            nm = tr.name.lower(); li = o.get('links')
            hand = 'L' if (nm.startswith(tuple(li)) if li and li != ('tenorTwo', 'bass') else tr.name in li if li else nm.startswith(LINKS)) else 'R'
            if not tr.name and spur == 1:
                hand = 'L'
            roh += [[a, b, p + o.get('hoch', 0), hand] for a, b, p in da]; spur += 1
    tempi = sorted(tempi) or [(0, .5)]
    if tempi[0][0] > 0:
        tempi.insert(0, (0, .5))

    def sek(q):
        s = 0
        for i, (a, v) in enumerate(tempi):
            if q <= a:
                break
            s += (min(q, tempi[i + 1][0] if i + 1 < len(tempi) else 1e9) - a) * v
        return s / o.get('tempo', 1)
    return roh, sek


def putzen(n):
    """Doppelte Tasten (zwei Stimmen auf einem Ton) zusammenlegen, gleiche Taste vorher loslassen, Nulltöne weg."""
    n = sorted(x for x in n if x[1] - x[0] > .02)
    aus = []; letzte = {}
    for x in n:
        y = letzte.get(x[2])
        if y and abs(y[0] - x[0]) < .03:
            y[1] = max(y[1], x[1]); continue
        if y and y[1] > x[0] - .03:
            y[1] = max(y[0] + .05, x[0] - .03)
        aus.append(x); letzte[x[2]] = x
    return aus


def greifen(n, mitte=None, ped=0):
    """Mittelstimmen, die der Notensatz im oberen System führt, die aber die linke Hand spielt: weiter als eine None greift eine Hand nicht.
    Umgesetzt wird nur, was die andere Hand zu dem Zeitpunkt auch erreicht. mitte: Akkorde in dieser Lage gehören immer nach links (Satie)."""
    gr = {}
    for x in n:
        gr.setdefault((round(x[0] / .03), x[3]), []).append(x)
    halt = lambda x, h: [y for y in n_nah(n, x[0]) if y[3] == h and y[0] <= x[0] + .02 and (not ped and y[1] > x[0] + .12 or abs(y[0] - x[0]) < .03)]
    if mitte:
        for (t, h), g in gr.items():
            tief = [x for x in g if x[2] <= mitte]
            if h == 'R' and len(tief) >= 2 and max(x[1] - x[0] for x in tief) < 2.2:
                for x in tief:
                    x[3] = 'L'
    for (t, h), g in sorted(gr.items()):
        g = sorted((x for x in g if x[3] == h), key=lambda x: x[2], reverse=h == 'L')   # R: tiefste zuerst abgeben, L: höchste
        while len(g) > 1 and abs(g[-1][2] - g[0][2]) > 14:
            x = g[0]; a = 'L' if h == 'R' else 'R'; q = [y[2] for y in halt(x, a)] + [x[2]]
            if max(q) - min(q) > 14:
                break
            x[3] = a; g.pop(0)
    if ped:   # was der Finger nicht mehr halten kann, hält im echten Spiel das Pedal: Taste loslassen, der Klang bleibt (App, Pedal)
        for h in 'LR':
            offen = []; q = [x for x in n if x[3] == h]; i = 0
            while i < len(q):
                g = [x for x in q[i:i + 12] if x[0] - q[i][0] < .035]; i += len(g); lo, hi, t = min(x[2] for x in g), max(x[2] for x in g), g[0][0]; neu = []
                for y in offen:
                    if y[1] <= t:
                        continue
                    if hi - y[2] > 14 or y[2] - lo > 14:
                        y[1] = max(y[0] + .06, t - .02)
                    else:
                        neu.append(y)
                offen = neu + g
    return n


def n_nah(n, s):
    return aus_nah(n, s)


def staerke(n):
    """Spielweise: Melodie vorn, Begleitung leise, Bass gestützt, Phrasen atmen (fester Zufall, jedes Mal gleich)."""
    import math, random
    z = random.Random(11); oben = {}
    for s, e, p, h in n:
        k = (round(s, 2), h); oben[k] = max(oben.get(k, 0), p)
    tief = {}
    for s, e, p, h in n:
        if h == 'L':
            k = round(s, 2); tief[k] = min(tief.get(k, 200), p)
    aus = []
    for s, e, p, h in n:
        lang = any(a < s - .02 and b > s + .05 and q > p + 2 and g == h for a, b, q, g in aus_nah(n, s))
        if h == 'R':
            v = .78 + .005 * (p - 72) if oben[(round(s, 2), h)] == p and not lang else .56
        else:
            v = .6 if tief[round(s, 2)] == p and p < 53 else .5
        v *= .9 + .1 * math.sin(2 * math.pi * s / 9 - 1.2); v *= 1 + z.uniform(-.04, .04)
        aus.append(round(max(.3, min(.95, v)), 2))
    return aus


def aus_nah(n, s, _c={}):
    k = id(n)
    if _c.get('k') != k:
        _c.clear(); _c['k'] = k; _c['b'] = {}
        for x in n:
            for i in range(int(x[0]), int(x[1]) + 1):
                _c['b'].setdefault(i, []).append(x)
    return _c['b'].get(int(s), [])


def bauen(sid):
    nr, name, o = S[sid]; n, sek = lies(nr, o)
    bis = o.get('bis')
    if bis:
        n = [[a, min(b, bis), p, h] for a, b, p, h in n if a < bis - .01]
    ab, schluss = min(x[0] for x in n), max(x[1] for x in n)
    letzt = sek(schluss)

    def z(q):   # ein Schlag Vorlauf, die letzten Sekunden werden ruhiger
        t = sek(q) - sek(ab); r = letzt - sek(ab) - t; k = 2.4
        return 1 + t + (.22 * (k - r) ** 2 / k if r < k else 0)
    n = putzen([[z(a), z(b), p, h] for a, b, p, h in n]); n = greifen(n, o.get('mitte'), o['ped']); v = staerke(n)
    ende = max(x[1] for x in n)
    d = {'id': sid, 'name': name, 'dur': round(ende + 2, 2), 'ped': o['ped'], 'q': 'mutopia:%d' % nr}
    if o.get('lizenz'):
        d['liz'] = o['lizenz']; d['satz'] = o['satz']
    d['n'] = [[round(a, 3), round(b, 3), p, 1 if h == 'R' else 0, w] for (a, b, p, h), w in zip(n, v)]
    return d


if __name__ == '__main__':
    for sid in sys.argv[1:] or S:
        d = bauen(sid); f = os.path.join(APP, 'beispiel', 's-%s.json' % sid)
        with open(f, 'w', encoding='utf-8') as g:
            json.dump(d, g, ensure_ascii=False, separators=(',', ':'))
        n = d['n']; W = []
        for h in (0, 1):
            q = [x for x in n if x[3] == h]; an = {}
            for x in q:
                an.setdefault(round(x[0], 2), []).append(x[2])
            W.append('%s%4d %d-%d Griff %d' % ('LR'[h], len(q), min(x[2] for x in q), max(x[2] for x in q), max(max(a) - min(a) for a in an.values())))
        at = sorted({x[0] for x in n}); pause = max(b - a for a, b in zip(at, at[1:]))
        print('%-19s %4d Töne %5.1f s  %s  größte Lücke %.1f  %d KB' % (sid, len(n), d['dur'], ' | '.join(W), pause, os.path.getsize(f) // 1024))
