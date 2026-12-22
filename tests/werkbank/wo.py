#!/usr/bin/env python3
"""Wegweiser durch den Code, damit niemand mehr ganze Dateien mit Riesenzeilen liest.
  wo.py "Begriff" [Datei...]   Fundstellen: Datei:Zeile, umgebende Funktion, 160 Zeichen um den Treffer (Groß/klein egal, regulärer Ausdruck erlaubt)
  wo.py =name                  die ganze Funktion (oder das ganze Objekt) name, sauber abgegrenzt
  wo.py app.js:1200-1230       Zeilenbereich, lange Zeilen gekürzt
  wo.py app.js                 Inhaltsverzeichnis: alle Funktionen mit Zeile und Größe
Zusatz: --alles (nichts kürzen), --main (Stand von origin/main statt der Arbeitskopie)"""
import os, re, subprocess, sys
os.chdir(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..'))
arg = [a for a in sys.argv[1:] if not a.startswith('--')]; ALLES, MAIN = '--alles' in sys.argv, '--main' in sys.argv
if not arg: sys.exit(__doc__)
git = lambda *a: subprocess.run(['git', *a], capture_output=True, text=True, errors='replace').stdout
lies = lambda d: git('show', 'origin/main:' + d) if MAIN else open(d, encoding='utf-8', errors='replace').read()
DATEIEN = [d for d in git('ls-files').split('\n') if '/' not in d and re.search(r'\.(js|css|html)$', d) and not re.search(r'\.min\.|songs\.js$', d)]
KOPF = re.compile(r"""(?:async\s+)?function\s*\*?\s*([\w$]+)\s*\(|(?<![\w$.])((?:[\w$]+\(\s*['"][^'"\n]*['"]\s*\)\.)?[\w$][\w$.]*)\s*[=:]\s*(?:async\s*)?(?:function\s*\*?\s*[\w$]*\s*\(|\([^()]*\)\s*=>\s*\{|[\w$]+\s*=>\s*\{)""")


def leer(q):
    """Gleich langer Text, in dem Zeichenketten, Kommentare und reguläre Ausdrücke durch Leerzeichen ersetzt sind. Danach zählen Klammern richtig."""
    aus, i, n, vor, tiefe = list(q), 0, len(q), '', []
    def weg(a, b):
        for k in range(a, min(b, n)):
            if aus[k] != '\n': aus[k] = ' '
    def kette(i):          # Vorlage `...`, bis zum Ende oder bis ${
        k = i
        while k < n and q[k] != '`':
            if q[k] == '\\': k += 1
            elif q.startswith('${', k): weg(i, k); tiefe.append(0); return k + 2
            k += 1
        weg(i, k); return k + 1
    while i < n:
        c = q[i]
        if q.startswith('//', i): e = q.find('\n', i); e = n if e < 0 else e; weg(i, e); i = e; continue
        if q.startswith('/*', i): e = q.find('*/', i); e = n if e < 0 else e + 2; weg(i, e); i = e; continue
        if c in '"\'':
            e = i + 1
            while e < n and q[e] != c and q[e] != '\n': e += 2 if q[e] == '\\' else 1
            weg(i + 1, e); i = e + 1; vor = c; continue
        if c == '`': i = kette(i + 1); vor = c; continue
        if c == '/' and (vor in '(,=:[!&|?{};+-*%~^<>' or vor == '' or re.search(r'\b(return|typeof|case|in|of)\s*$', q[max(0, i - 12):i])):
            e, kl = i + 1, False
            while e < n and q[e] != '\n' and (kl or q[e] != '/'):
                if q[e] == '\\': e += 1
                elif q[e] == '[': kl = True
                elif q[e] == ']': kl = False
                e += 1
            weg(i + 1, e); i = e + 1; vor = ')'; continue
        if tiefe:
            if c == '{': tiefe[-1] += 1
            elif c == '}':
                if tiefe[-1] == 0: tiefe.pop(); i = kette(i + 1); vor = '`'; continue
                tiefe[-1] -= 1
        if not c.isspace(): vor = c
        i += 1
    return ''.join(aus)


def ende(q, auf):
    """Ende der Klammer, die bei auf beginnt."""
    t = 0
    for m in re.compile(r'[(){}\[\]]').finditer(q, auf):
        t += 1 if m.group() in '({[' else -1
        if t == 0: return m.end()
    return len(q)


def funktionen(q, t):
    aus = []
    for m in KOPF.finditer(q):
        if m.end() and q[m.end() - 1] == '(': k = ende(q, m.end() - 1); auf = q.find('{', k)
        else: auf = m.end() - 1
        if auf < 0 or q[k if q[m.end() - 1] == '(' else auf:auf].strip(): continue
        g = 1 if m.group(1) else 2; name = t[m.start(g):m.end(g)]      # aus dem echten Text, in q sind Zeichenketten leer
        if name not in ('if', 'for', 'while', 'switch', 'return'): aus.append((m.start(), ende(q, auf), name))
    return aus


kurz = lambda z, b=400: z if ALLES or len(z) <= b else z[:b] + f' … (+{len(z) - b} Zeichen)'
quell = {}
def hol(d):
    if d not in quell:
        t = lies(d)
        if d.endswith('.js'): l = leer(t)
        elif d.endswith('.html'):      # nur der eingebettete Code, der Rest leer, damit die Zeilen stimmen
            l, bis = '', 0
            for m in re.finditer(r'(<script(?![^>]*\ssrc=)[^>]*>)(.*?)</script>', t, re.S): l += re.sub(r'[^\n]', ' ', t[bis:m.start(2)]) + leer(m[2]); bis = m.end(2)
            l += re.sub(r'[^\n]', ' ', t[bis:])
        else: l = re.sub(r'[^\n]', ' ', t)
        quell[d] = (t, l, funktionen(l, t))
    return quell[d]
zeile = lambda t, p: t.count('\n', 0, p) + 1

fehlt = [d for d in arg[1:] if not (d in DATEIEN if MAIN else os.path.exists(d))]
if fehlt: sys.exit('Gibt es hier nicht: ' + ', '.join(fehlt))
if m := re.fullmatch(r'([\w./-]+):(\d+)(?:-(\d+))?', arg[0]):
    z = lies(m[1]).split('\n'); v = int(m[2])
    for i in range(v, min(len(z), int(m[3] or v)) + 1): print(f'{i}: {kurz(z[i - 1])}')
elif arg[0].startswith('='):
    name, n = arg[0][1:], 0
    for d in arg[1:] or DATEIEN:
        if name.split('.')[-1] not in lies(d): continue
        t, l, F = hol(d); treff = [f for f in F if f[2] == name or f[2].endswith('.' + name)]
        if not treff: treff = [(m.start(), ende(l, m.end() - 1), name) for m in re.finditer(r'(?<![\w$.])' + re.escape(name) + r'\s*=\s*[{\[(]', l)]
        for a, b, _ in treff: n += 1; a = max(t.rfind('\n', 0, a) + 1, a - 60) if not t[t.rfind('\n', 0, a) + 1:a].strip() else a; print(f'--- {d}:{zeile(t, a)} bis {zeile(t, b)}, {b - a} Zeichen\n{t[a:b]}')
    if not n: sys.exit(f'{name}: keine Funktion und kein Objekt mit dem Namen, such mit wo.py "{name}"')
elif arg[0] in DATEIEN:
    t, l, F = hol(arg[0]); bis = -1
    for a, b, n in F:
        if a >= bis or ALLES or b - a > 1500: print(f'{zeile(t, a)}\t{b - a}\t{n}')
        bis = max(bis, b)
else:
    try: r = re.compile(arg[0], re.I)
    except re.error: r = re.compile(re.escape(arg[0]), re.I)
    summe = gezeigt = 0; grenze = 10 ** 9 if ALLES else 40
    for d in arg[1:] or DATEIEN:
        t = lies(d); reihen = []       # nahe Treffer in derselben Zeile werden eine Reihe
        for m in r.finditer(t):
            summe += 1
            if reihen and m.start() - reihen[-1][1] < 100 and '\n' not in t[reihen[-1][0]:m.start()]: reihen[-1][1:] = [m.end(), reihen[-1][2] + 1]
            else: reihen.append([m.start(), m.end(), 1])
        F = hol(d)[2] if reihen else []
        for p, e, k in reihen:
            gezeigt += 1
            if gezeigt > grenze: continue
            um = [f for f in F if f[0] <= p < f[1]]; f = min(um, key=lambda f: f[1] - f[0])[2] if um else '-'
            a, b = max(t.rfind('\n', 0, p) + 1, p - 60), t.find('\n', e); b = min(len(t) if b < 0 else b, max(e, min(e, p + 200)) + 60)
            print(f'{d}:{zeile(t, p)} [{f}]{f" {k}x" if k > 1 else ""} {kurz(t[a:b].strip(), 320)}')
    print(f'{summe} Treffer in {gezeigt} Reihen' + (f', {grenze} gezeigt. Genauer suchen, Datei angeben oder --alles' if gezeigt > grenze else ''))
