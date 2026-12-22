# Fingerabdrücke der vorgeladenen Dateien in sw.js (REV) schreiben oder prüfen.
#   python3 tests/sw_liste.py            schreibt REV neu (vor jeder Freigabe, zusammen mit VERSION und kt-vNNN)
#   python3 tests/sw_liste.py --pruefen  meldet, ob REV zu den Dateien passt (Rückgabe 1, wenn nicht)
# Damit lädt ein Update nur die Dateien neu, deren Inhalt sich geändert hat.
import hashlib, json, os, re, sys
W = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
s = open(W + '/sw.js', encoding='utf-8').read()
core = re.findall(r"'([^']+)'", s.split('var CORE = [')[1].split('];')[0])
rev = {f: hashlib.sha256(open(W + '/' + f, 'rb').read()).hexdigest()[:10] for f in core}
rev['v'] = re.search(r"var V = '([^']+)'", s).group(1)
zeile = 'var REV = ' + json.dumps(rev, separators=(',', ':')) + ';'
alt = re.search(r'^var REV = .*;$', s, re.M).group(0)
if '--pruefen' in sys.argv:
    print('REV passt' if alt == zeile else 'REV veraltet: python3 tests/sw_liste.py ausführen'); sys.exit(alt != zeile)
open(W + '/sw.js', 'w', encoding='utf-8').write(s.replace(alt, zeile)); print(len(core), 'Dateien für', rev['v'] + ',')
print(sum(os.path.getsize(W + '/' + f) for f in core) // 1024, 'KB')
