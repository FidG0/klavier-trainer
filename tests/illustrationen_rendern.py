#!/usr/bin/env python3
"""Rendert die vier Illustrationen des Klavier Trainers neu.

Ablauf: Quelltext aus tests/illustrationen nach /tmp/three-dl/illu_src kopieren,
mit esbuild bündeln, über einen kleinen Server in Chrome (Playwright) öffnen,
Bildschirmfoto in 1080x1920 aufnehmen und als WebP speichern.
Aufruf: python3 illustrationen_rendern.py [1] [2] [4] [s]   (ohne Angabe: alle vier)
Ein Vergleichsbild (Referenz neben Ergebnis) landet in /tmp/illu/vergleich_*.png.
"""
import os, shutil, subprocess, sys, time, glob, urllib.request

HIER = os.path.dirname(os.path.abspath(__file__))
QUELLE = os.path.join(HIER, 'illustrationen')
THREE = '/tmp/three-dl'
ARBEIT = '/tmp/illu'
APP = '/home/claude/kt-app'
PORT = 8790
ZIELE = {
    '1': os.path.join(APP, 'onb', 'bild-1.webp'),
    '2': os.path.join(APP, 'onb', 'bild-2.webp'),
    '4': os.path.join(APP, 'onb', 'bild-4.webp'),
    's': os.path.join(APP, 'start', 'splash.webp'),
}
REFERENZ = {'1': '/tmp/cmp/r_onb1.png', '2': '/tmp/cmp/r_onb2.png', '4': '/tmp/cmp/r_onb4.png', 's': '/tmp/cmp/r_splash.png'}


def buendeln():
    os.makedirs(ARBEIT, exist_ok=True)
    ziel = os.path.join(THREE, 'illu_src')
    shutil.rmtree(ziel, ignore_errors=True)
    shutil.copytree(QUELLE, ziel)
    shutil.copy(os.path.join(APP, 'hand3d.glb'), os.path.join(ARBEIT, 'hand3d.glb'))
    shutil.copy(os.path.join(APP, 'f-outfit-600.woff2'), os.path.join(ARBEIT, 'f-outfit-600.woff2'))
    with open(os.path.join(ARBEIT, 'illu.html'), 'w') as f:
        f.write('<!doctype html><meta charset="utf-8"><style>@font-face{font-family:Outfit;font-weight:600;'
                'src:url(f-outfit-600.woff2)}</style><body><script src="illu.bundle.js"></script></body>')
    r = subprocess.run('npx esbuild illu_src/haupt.js --bundle --format=iife --outfile=%s/illu.bundle.js' % ARBEIT,
                       shell=True, cwd=THREE, capture_output=True, text=True)
    if r.returncode:
        print(r.stderr); sys.exit(1)


def server():
    try:
        urllib.request.urlopen('http://localhost:%d/' % PORT, timeout=2)
    except Exception:
        subprocess.Popen('cd %s && setsid nohup python3 -m http.server %d >/dev/null 2>&1 &' % (ARBEIT, PORT), shell=True)
        time.sleep(1.5)


def rendern(welche):
    from playwright.sync_api import sync_playwright
    with sync_playwright() as p:
        b = p.chromium.launch(executable_path='/usr/bin/google-chrome',
                              args=['--no-sandbox', '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'])
        for k in welche:
            pg = b.new_page(viewport={'width': 540, 'height': 960}, device_scale_factor=2)
            pg.on('console', lambda m: print('  Konsole:', m.text))
            pg.goto('http://localhost:%d/illu.html?b=%s&t=%d' % (PORT, k, time.time()))
            pg.wait_for_function('window.__fertig || window.__fehler', timeout=600000)
            fehler = pg.evaluate('window.__fehler')
            if fehler:
                print('Fehler bei', k, fehler); continue
            png = os.path.join(ARBEIT, 'erg_%s.png' % k)
            pg.screenshot(path=png)
            pg.close()
            ziel = ZIELE[k]
            os.makedirs(os.path.dirname(ziel), exist_ok=True)
            q = 90
            while True:
                subprocess.run(['convert', png, '-quality', str(q), ziel], check=True)
                if os.path.getsize(ziel) < 250 * 1024 or q <= 50:
                    break
                q -= 6
            print(k, ziel, os.path.getsize(ziel) // 1024, 'KB, Qualität', q)
            ref = REFERENZ[k]
            if os.path.exists(ref):
                subprocess.run('montage %s %s -geometry 372x620+6+6 -background "#222" %s/vergleich_%s.png'
                               % (ref, ziel, ARBEIT, k), shell=True)
        b.close()


if __name__ == '__main__':
    welche = sys.argv[1:] or ['1', '2', '4', 's']
    buendeln(); server(); rendern(welche)
