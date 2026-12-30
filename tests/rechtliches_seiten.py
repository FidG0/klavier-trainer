# Baut aus rechtliches/*.md schlichte Seiten (rechtliches/*.html) im Stil der App. Ohne Zusatzpakete: py tests/rechtliches_seiten.py
# [OFFEN: ...] und [PRÜFEN: ...] bleiben sichtbar (gelb), damit nichts Halbfertiges wie fertig aussieht.
import html, io, os, re
D = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'rechtliches')
SEITEN = {'impressum': 'Impressum', 'datenschutz': 'Datenschutz', 'nutzungsbedingungen': 'Nutzungsbedingungen', 'widerruf': 'Widerruf', 'lizenzen': 'Lizenzen'}
CSS = ("body{margin:0;background:#0F0C18;color:#EEE8F7;font:16px/1.55 system-ui,sans-serif}main{max-width:720px;margin:0 auto;padding:20px 18px 60px}"
       "h1{font:600 30px/1.2 Georgia,serif;margin:8px 0 18px}h2{font-size:18px;margin:28px 0 8px}a{color:#C9B2FF}"
       "mark{background:#5A4A10;color:#FFE9A8;border-radius:4px;padding:0 4px}table{border-collapse:collapse;font-size:13px;display:block;overflow-x:auto}"
       "td,th{border:1px solid #3A3150;padding:6px 8px;text-align:left;vertical-align:top}nav{display:flex;flex-wrap:wrap;gap:6px 16px;font-size:14px;margin-bottom:8px}")
def inl(t):
    t = html.escape(t, quote=False)
    t = re.sub(r'\[((?:OFFEN|PRÜFEN)[^\]]*)\]', r'<mark>[\1]</mark>', t)
    t = re.sub(r'\*\*(.+?)\*\*', r'<b>\1</b>', t); t = re.sub(r'`([^`]+)`', r'<code>\1</code>', t)
    return re.sub(r'(?<![">])(https://[^\s<)]+)', r'<a href="\1" rel="noopener">\1</a>', t)
def seite(name):
    z = io.open(os.path.join(D, name + '.md'), encoding='utf8').read().splitlines(); out = []; liste = tab = False; titel = SEITEN[name]
    for s in z + ['']:
        s = s.rstrip()
        if liste and not s.startswith('- '): out.append('</ul>'); liste = False
        if tab and not s.startswith('|'): out.append('</table>'); tab = False
        if not s: continue
        if s.startswith('# '): titel = s[2:]; out.append('<h1>' + inl(titel) + '</h1>')
        elif s.startswith('## '): out.append('<h2>' + inl(s[3:]) + '</h2>')
        elif s.startswith('- '): out.append(('' if liste else '<ul>') + '<li>' + inl(s[2:]) + '</li>'); liste = True
        elif s.startswith('|'):
            if re.match(r'^\|[\s|:-]+\|$', s): continue
            c = [x.strip() for x in s.strip('|').split('|')]; out.append(('' if tab else '<table>') + '<tr>' + ''.join('<td>' + inl(x) + '</td>' for x in c) + '</tr>'); tab = True
        else: out.append('<p>' + inl(s) + '</p>')
    nav = ''.join('<a href="%s.html">%s</a>' % (k, v) for k, v in SEITEN.items() if k != name)
    return ('<!DOCTYPE html>\n<html lang="de"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex">'
            '<title>%s · Klavier Trainer</title><style>%s</style></head><body><main><nav><a href="../">Zurück zur App</a>%s</nav>\n%s\n</main></body></html>\n') % (html.escape(titel), CSS, nav, '\n'.join(out))
for n in SEITEN:
    io.open(os.path.join(D, n + '.html'), 'w', encoding='utf8', newline='\n').write(seite(n)); print('gebaut', n + '.html')
