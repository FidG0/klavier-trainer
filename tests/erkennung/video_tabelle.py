"""Tabelle aus den JSON-Zeilen von video_messen.js: python3 video_tabelle.py vorher.txt [nachher.txt]"""
import json, sys
def lies(p):
    return {j['video']: j for j in (json.loads(l) for l in open(p) if l.startswith('{'))}
A = lies(sys.argv[1]); B = lies(sys.argv[2]) if len(sys.argv) > 2 else None
def z(j):
    if 'fehler' in j: return 'FEHLER ' + j['fehler'][:40]
    h = j.get('hand'); h = ('%s%%' % h) if isinstance(h, (int, float)) else '-'
    if j.get('gleicheFarbe'): h = 'ohne:%d/%d' % (j.get('handOhne', 0), j['treffer'])
    return 'F1 %5.1f  P %5.1f  Q %5.1f  Okt %2d  Hand %s%s' % (j['f1'], j['praez'], j['quote'], j['falsch']['oktave'], h, ' <30' if j.get('unter30') else '')
for k in sorted(A):
    print('%-32s %s' % (k.replace('.mp4', ''), z(A[k])) + ('\n%-32s %s' % ('   nachher', z(B[k])) if B and k in B else ''))
def mittel(D): 
    v = [j['f1'] for j in D.values() if 'f1' in j]; return sum(v) / max(1, len(v))
print('Mittel F1 vorher %.1f' % mittel(A) + (', nachher %.1f' % mittel(B) if B else ''))
