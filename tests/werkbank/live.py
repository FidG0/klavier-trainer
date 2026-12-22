#!/usr/bin/env python3
"""Neue Version vorbereiten und live schalten, jeder Teil ein Befehl. Braucht gh mit Zugang zum Repo.

  python3 tests/werkbank/live.py fertig "Was ist neu" [--text pr.md] [--gleiche-version]
      Holt main (Streit um Version und Dateiliste löst er selbst), Version und Cache-Kennung eins hoch, Dateiliste neu, alle Prüfungen, Commit, Push, Entwurfs-PR (oder die offene nachziehen).
      Schaltet nichts live. Hochgezählt wird nur einmal je PR, mit --gleiche-version gar nicht.
  python3 tests/werkbank/live.py schalten 86 --stand abc123def456 --ja "Wortlaut und Datum der Freigabe"
      Bereit melden, zusammenführen, auf die Veröffentlichung warten (fragt alle 3 s, statt fest zu schlafen) und Kennung prüfen.
      Nur mit ausdrücklicher Freigabe des Eigentümers, --ja und der geprüfte Stand sind Pflicht.
      Neues in main oder in der PR seit der Prüfung bricht ab.
"""
import datetime, json, os, re, subprocess, sys, tempfile, time
W = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))); os.chdir(W)
args = sys.argv[1:]


def opt(n):
    if n not in args: return None
    i = args.index(n); w = args[i + 1] if i + 1 < len(args) else ''; del args[i:i + 2]; return w


def flag(n): return n in args and not args.remove(n)


def lauf(*a, eingabe=None):
    r = subprocess.run(a, capture_output=True, text=True, input=eingabe)
    if r.returncode: sys.exit(f'ABBRUCH bei {" ".join(a[:4])}:\n{(r.stdout + r.stderr).strip()[-1500:]}')
    return r.stdout.strip()


def api(pfad, methode='GET', **felder):
    a = ['gh', 'api', '-X', methode, pfad] + (['--input', '-'] if felder else [])
    return json.loads(lauf(*a, eingabe=json.dumps(felder) if felder else None) or '{}')


REPO = 'repos/' + re.search(r'([^/:]+/[^/]+?)(?:\.git)?$', lauf('git', 'remote', 'get-url', 'origin')).group(1)
V = r"(?m)^(var VERSION = ')(\d+\.\d+\.)(\d+)(';)"; K = r"(?m)^(var V = 'kt-v)(\d+)(';)"
lies = lambda p: open(p, encoding='utf-8', newline='').read()
stand = lambda app, sw: (''.join(re.search(V, app).groups()[1:3]), 'kt-v' + re.search(K, sw).group(2))


ZAHL = lambda st: int(st[1][4:]); schreib = lambda p, t: open(p, 'w', encoding='utf-8', newline='').write(t)
FEST = {'app.js': [r"(?m)^var VERSION = '.*$"], 'sw.js': [r"(?m)^var V = 'kt-v.*$", r'(?m)^var REV = .*$', r'(?m)^var CORE = .*$']}


def liste(sw): return re.findall(r"'([^']+)'", re.search(r'(?m)^var CORE = .*$', sw).group(0))


def hoeher(wir, die):
    """Bewusster Sprung im Zweig, etwa von 6.6 auf 6.7? Der bleibt stehen."""
    n = [[int(z) for z in re.search(V, x)[2].strip('.').split('.')] for x in (wir, die)]; return n[0] > n[1]


def main_holen(quelle='origin/main'):
    """main in den Zweig holen. Die Zeilen, an denen sich jede Freigabe beißt (Version, Fingerabdrücke, Dateiliste), löst der Befehl selbst."""
    if not subprocess.run(['git', 'merge-base', '--is-ancestor', quelle, 'HEAD']).returncode: return
    zeig = lambda st, d: subprocess.run(['git', 'show', f'{st}:{d}'], capture_output=True).stdout.decode('utf-8')   # nicht lauf(): Zeilenenden und Rand bleiben
    basis = lauf('git', 'merge-base', quelle, 'HEAD'); drei = {d: [zeig(x, d) for x in ('HEAD', basis, quelle)] for d in FEST}
    wir, a, die = map(liste, drei['sw.js'])
    core = [f for f in die if f in wir or f not in a] + [f for f in wir if f not in a and f not in die]
    r = subprocess.run(['git', 'merge', '--no-commit', '--no-ff', quelle], capture_output=True, text=True); streit = lauf('git', 'diff', '--name-only', '--diff-filter=U').splitlines()
    if r.returncode and not streit: sys.exit('ABBRUCH beim Zusammenführen: ' + (r.stdout + r.stderr)[-600:])
    with tempfile.TemporaryDirectory() as t:
        for d in [d for d in streit if d in FEST]:     # noch einmal, nachdem diese Zeilen auf allen drei Seiten wie main lauten
            for m in FEST[d]:
                neu = re.search(m, drei[d][0 if 'VERSION' in m and hoeher(drei[d][0], drei[d][2]) else 2])
                if neu: drei[d] = [re.sub(m, lambda _: neu.group(0), x, count=1) for x in drei[d]]
            for i, x in enumerate(drei[d]): schreib(f'{t}/{i}', x)
            e = subprocess.run(['git', 'merge-file', '-p', *(f'{t}/{i}' for i in range(3))], capture_output=True)
            schreib(d, e.stdout.decode('utf-8'))
            if e.returncode == 0: lauf('git', 'add', d); streit.remove(d)
    schreib('sw.js', re.sub(r'(?m)^var CORE = .*$', lambda _: 'var CORE = [' + ', '.join(f"'{f}'" for f in core) + '];', lies('sw.js'), count=1))
    if 'sw.js' not in streit: lauf('git', 'add', 'sw.js')
    if streit: sys.exit('ABBRUCH: echte Konflikte, von Hand lösen, git add und git commit, dann wieder "fertig": ' + ', '.join(streit))
    lauf('git', 'commit', '-q', '-m', 'main eingearbeitet'); print('main eingearbeitet, keine Konflikte')


def fertig():
    titel = args[1] if len(args) > 1 else sys.exit(__doc__)
    neu = [z[3:] for z in lauf('git', 'status', '--porcelain').splitlines() if z.startswith('??')]
    if neu: sys.exit('ABBRUCH: neue Dateien erst mit git add aufnehmen oder wegräumen: ' + ', '.join(neu[:8]))
    text, gleich = opt('--text'), flag('--gleiche-version'); zweig = lauf('git', 'branch', '--show-current')
    if zweig in ('', 'main'): sys.exit('ABBRUCH: nicht auf main arbeiten, erst einen Zweig nehmen')
    lauf('git', 'fetch', '-q', 'origin', 'main')
    if os.path.exists(lauf('git', 'rev-parse', '--git-path', 'MERGE_HEAD')): sys.exit('ABBRUCH: ein Zusammenführen ist noch offen, erst committen')
    if lauf('git', 'status', '--porcelain', '-uno'): lauf('git', 'commit', '-qam', titel)
    main_holen()
    alt = stand(lauf('git', 'show', 'origin/main:app.js'), lauf('git', 'show', 'origin/main:sw.js')); app, sw = lies('app.js'), lies('sw.js')
    if not gleich and ZAHL(stand(app, sw)) <= ZAHL(alt):   # sonst wurde in dieser PR schon gezählt
        ma, ms = lauf('git', 'show', 'origin/main:app.js'), lauf('git', 'show', 'origin/main:sw.js')
        if not hoeher(app, ma): app = re.sub(V, lambda _: (lambda m: m[1] + m[2] + str(int(m[3]) + 1) + m[4])(re.search(V, ma)), app, count=1)
        sw = re.sub(K, lambda _: (lambda m: m[1] + str(int(m[2]) + 1) + m[3])(re.search(K, ms)), sw, count=1); schreib('app.js', app); schreib('sw.js', sw)
    lauf(sys.executable, 'tests/sw_liste.py')   # immer: sonst behält das Update auf dem Handy eine alte Datei
    v, k = stand(lies('app.js'), lies('sw.js')); print(f'Version {v} ({k}), vorher {alt[0]} ({alt[1]})')
    r = subprocess.run(['node', 'tests/werkbank/tests.js'], capture_output=True, text=True); print(r.stdout.strip() if r.returncode else '\n'.join(z for z in r.stdout.strip().splitlines() if not z.startswith('ok ')))
    if r.returncode: sys.exit('ABBRUCH: Prüfung nicht bestanden, nichts hochgeladen ' + r.stderr[-300:])
    if lauf('git', 'status', '--porcelain', '-uno'): lauf('git', 'add', '-u'); lauf('git', 'commit', '-q', '-m', titel if gleich else f'Version {v} ({k}): {titel}')
    lauf('git', 'push', '-q', '-u', 'origin', zweig); eigner = REPO.split('/')[1]
    offen = api(f'{REPO}/pulls?state=open&head={eigner}:{zweig}'); koerper = lies(text) if text else titel; name = titel if gleich else f'{v}: {titel}'
    p = api(f'{REPO}/pulls/{offen[0]["number"]}', 'PATCH', title=name, **({'body': koerper} if text else {})) if offen else api(f'{REPO}/pulls', 'POST', title=name, head=zweig, base='main', body=koerper, draft=True)
    print(('Entwurf nachgezogen: ' if offen else 'Entwurf offen: ') + p['html_url'])
    print(f'Nach der Freigabe: python3 tests/werkbank/live.py schalten {p["number"]} --stand {lauf("git", "rev-parse", "--short=12", "HEAD")} --ja "Wortlaut und Datum"')


def schalten():
    ja, fest = opt('--ja'), opt('--stand'); nr = args[1] if len(args) > 1 else sys.exit(__doc__)
    if not ja: sys.exit('ABBRUCH: ohne --ja "Wortlaut und Datum der Freigabe" wird nichts live geschaltet')
    if not fest or len(fest) < 7: sys.exit('ABBRUCH: --stand fehlt (der geprüfte Stand, "fertig" druckt ihn)')
    p = api(f'{REPO}/pulls/{nr}'); sha = p['head']['sha']
    if not sha.startswith(fest): sys.exit(f'ABBRUCH: die PR steht auf {sha[:12]}, freigegeben und geprüft ist {fest}. Erst wieder "fertig"')
    if p['base']['ref'] != 'main' or p['state'] != 'open': sys.exit('ABBRUCH: PR ist nicht offen oder geht nicht nach main')
    if p['merged']: sys.exit('Schon zusammengeführt')
    lauf('git', 'fetch', '-q', 'origin', 'main', sha); neu = stand(lauf('git', 'show', sha + ':app.js'), lauf('git', 'show', sha + ':sw.js')); alt = stand(lauf('git', 'show', 'origin/main:app.js'), lauf('git', 'show', 'origin/main:sw.js'))
    if neu[1] == alt[1] and lauf('git', 'diff', '--name-only', f'origin/main...{sha}', '--', '.', ':!tests'): sys.exit(f'ABBRUCH: Kennung {neu[1]} ist schon live, erst "fertig" laufen lassen')
    if subprocess.run(['git', 'merge-base', '--is-ancestor', 'origin/main', sha]).returncode: sys.exit('ABBRUCH: main hat Neueres, erst wieder "fertig", das holt main')
    if p['draft']: api(f'{REPO}/pulls/{nr}/ccr/ready_for_review', 'POST')
    m = api(f'{REPO}/pulls/{nr}/merge', 'PUT', merge_method='merge', sha=sha)['sha']; print('Zusammengeführt', m[:7]); t = time.time()
    while time.time() - t < 420:
        l = [r for r in api(f'{REPO}/actions/runs?head_sha={m}&per_page=5')['workflow_runs'] if 'pages' in r['name']]
        if l and l[0]['status'] == 'completed':
            if l[0]['conclusion'] != 'success': sys.exit('ABBRUCH: Veröffentlichung ' + l[0]['conclusion'] + ' ' + l[0]['html_url'])
            break
        time.sleep(3)
    else: sys.exit('Veröffentlichung hängt seit 7 Minuten, bitte ansehen')
    from zoneinfo import ZoneInfo
    print(f'Veröffentlicht nach {time.time() - t:.0f} s: {neu[0]} ({neu[1]}), {datetime.datetime.now(ZoneInfo("Europe/Berlin")):%d.%m. %H:%M} Berlin. Freigabe: {ja}\nNoch einmal auf der Live-Seite in sw.js nachsehen, dass {neu[1]} dort steht.')


if __name__ == '__main__': {'fertig': fertig, 'schalten': schalten}.get(args[0] if args else '', lambda: sys.exit(__doc__))()
