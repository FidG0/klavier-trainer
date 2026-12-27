# Fingerabdrücke der vorgeladenen Dateien in sw.js (REV) schreiben oder prüfen.
#   python3 tests/sw_liste.py            schreibt REV neu (vor jeder Freigabe, zusammen mit VERSION und kt-vNNN)
#   python3 tests/sw_liste.py --pruefen  meldet, ob REV zu den Dateien passt (Rückgabe 1, wenn nicht)
#                                        und ob die Kennung var V gegenüber origin/main hochgezählt ist, wenn sich Inhalt geändert hat (Rückgabe 1, wenn nicht)
# Damit lädt ein Update nur die Dateien neu, deren Inhalt sich geändert hat.
import hashlib, json, os, re, sys
W = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
s = open(W + '/sw.js', encoding='utf-8').read()
# Die Seite nennt ihre Fassung (meta kt-fassung), app.js vergleicht sie mit VERSION und holt die Seite bei Abweichung einmal frisch.
# Deshalb hier zuerst die Nummer aus app.js in index.html eintragen, danach die Fingerabdrücke rechnen.
ver = re.search(r"(?m)^var VERSION = '([^']+)'", open(W + '/app.js', encoding='utf-8').read()).group(1)
seite = open(W + '/index.html', encoding='utf-8').read()
meta = re.search(r'<meta name="kt-fassung" content="([^"]*)">', seite)
if not meta:
    print('ACHTUNG: index.html nennt keine Fassung (meta kt-fassung fehlt)')
elif meta.group(1) != ver:
    if '--pruefen' in sys.argv:
        print('index.html nennt Fassung', meta.group(1), 'statt', ver + ': python3 tests/sw_liste.py ausführen'); sys.exit(1)
    open(W + '/index.html', 'w', encoding='utf-8').write(seite.replace(meta.group(0), '<meta name="kt-fassung" content="' + ver + '">')); print('index.html: Fassung', ver, 'eingetragen')
core = re.findall(r"'([^']+)'", s.split('var CORE = [')[1].split('];')[0])
rev = {f: hashlib.sha256(open(W + '/' + f, 'rb').read()).hexdigest()[:10] for f in core}
rev['v'] = re.search(r"var V = '([^']+)'", s).group(1)
zeile = 'var REV = ' + json.dumps(rev, separators=(',', ':')) + ';'
alt = re.search(r'^var REV = .*;$', s, re.M).group(0)
# Verweise im Code auf Dateien, die es gibt, die aber nicht in der Offline-Liste stehen: ohne Netz fehlen sie nach jedem Update (Fund 29 vom 26.12.: f-ui.woff2).
# Nur eine Meldung. Große Dateien mit eigenem Speicher (HEAVY in sw.js) und die Ausnahmen unten zählen nicht.
AUSNAHME = {   # bewusst nicht vorgeladen, mit Grund
    r'^onb/einfuehrung-1\.mp4$': 'Video, fragt in Teilen an und geht am Speicher vorbei',
    r'^ref/haende(-(?![qd])|\.(json|webp)$)': 'alte Handblätter und altes Sammelbild, nur nach Umstellen in den Einstellungen (22.12.)',
    r'^(hand\.png|icon-(maskable-|mono-)?(512|1024)\.png|logo/)': 'Ersatzbild und große Symbole für die Installation (13.12.)',
    r'\.(apk|exe)$': 'Downloads',
    r'^(tests|android|desktop|docs|src)/': 'gehört nicht zur App',
}
heavy = re.findall(r"'([^']+)'", s.split('var HEAVY = [')[1].split(']')[0])
def gross(f): return any(f.endswith(h) for h in heavy) or f.startswith('beispiel/s-') or f.startswith('piano/')
fehlt = {}
for q in ['index.html', 'manifest.webmanifest'] + [f for f in core if f.endswith('.js')]:
    try: t = open(W + '/' + q, encoding='utf-8', errors='ignore').read()
    except OSError: continue
    for m in re.finditer(r'''['"(=]((?:\./)?[A-Za-z0-9_\-][A-Za-z0-9_\-./]*\.(?:webp|png|jpg|svg|woff2|json|js|glb|mp3|m4a|mp4|wasm|bin))(?=['")?#])''', t):
        f = m.group(1)[2:] if m.group(1).startswith('./') else m.group(1)
        if f in core or f == 'sw.js' or gross(f) or any(re.search(a, f) for a in AUSNAHME) or not os.path.isfile(W + '/' + f): continue
        fehlt.setdefault(f, q)
if fehlt:
    print('ACHTUNG, im Code genannt, aber nicht in der Offline-Liste (' + str(len(fehlt)) + '): ' + ', '.join(f + ' (' + fehlt[f] + ')' for f in sorted(fehlt)))
# 26.12. (Endprüfung 9): Gleiche Kennung wie der freigegebene Stand (origin/main), aber anderer Inhalt: Das Update schriebe in den Speicher der laufenden Fassung.
# Scheitert das Schreiben, stünde die laufende App ohne Speicher da. Deshalb hier ein Fehler: erst die Kennung var V in sw.js hochzählen.
def gleiche_kennung():
    import subprocess
    try: frei = subprocess.run(['git', '-C', W, 'show', 'origin/main:sw.js'], capture_output=True, timeout=30).stdout.decode('utf-8', 'ignore')
    except Exception: return ''
    m = re.search(r"var V = '([^']+)'", frei)
    if not m or m.group(1) != rev['v']: return ''
    r0 = re.search(r'^var REV = (.*);$', frei, re.M)
    try: rev0 = json.loads(r0.group(1)) if r0 else {}
    except ValueError: rev0 = {}
    anders = sorted(f for f in core if rev0.get(f) != rev[f])
    ohne = lambda t: re.sub(r'(?m)^var REV = .*;$', '', t)
    if ohne(frei) != ohne(s): anders.append('sw.js')
    return ', '.join(anders[:6]) + (' und ' + str(len(anders) - 6) + ' weitere' if len(anders) > 6 else '')
gk = gleiche_kennung()
if gk:
    print('FEHLER: Die Kennung ' + rev['v'] + ' ist dieselbe wie auf origin/main, der Inhalt aber nicht (' + gk + '). Erst var V in sw.js hochzählen.')
if '--pruefen' in sys.argv:
    print('REV passt' if alt == zeile else 'REV veraltet: python3 tests/sw_liste.py ausführen'); sys.exit(1 if (alt != zeile or gk) else 0)
open(W + '/sw.js', 'w', encoding='utf-8').write(s.replace(alt, zeile)); print(len(core), 'Dateien für', rev['v'] + ',')
print(sum(os.path.getsize(W + '/' + f) for f in core) // 1024, 'KB')
