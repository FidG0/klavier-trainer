# Großes Standbild der echten 3D-Bühne für die Einführung (eigene Noten, eigene Hände)
import sys, json
from playwright.sync_api import sync_playwright
out, theme, width, t = sys.argv[1], sys.argv[2], sys.argv[3], float(sys.argv[4]); notes = sys.argv[5]
with sync_playwright() as p:
    b = p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--no-sandbox', '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'])
    pg = b.new_context(viewport={'width': 412, 'height': 915}, device_scale_factor=3).new_page()
    errs = []; pg.on('pageerror', lambda e: errs.append(str(e)))
    pg.add_init_script("localStorage.setItem('kt:onb','1')")
    pg.goto('http://localhost:8765/index.html'); pg.wait_for_timeout(1500)
    pg.evaluate("""(function(){document.getElementById('empty').style.display='none'; document.body.classList.remove('home-on'); document.body.classList.add('fsmode');
      var K=window.__kt; K.set3d(1); K.setTheme(%r); K.S.set.width=%r; K.S.set.split=false; K.S.set.ghostH=false; K.setNotes(%s);})()""" % (theme, width, notes))
    pg.wait_for_timeout(4000)
    for k in range(30): pg.evaluate("window.__kt.stepAt(%f, %f)" % (t - 1 + k / 30, 1 / 30))
    r = pg.evaluate("(function(){var r=document.getElementById('stagewrap').getBoundingClientRect(); return [r.left,r.top,r.width,r.height];})()")
    pg.screenshot(path=out, clip={'x': r[0], 'y': r[1], 'width': r[2], 'height': r[3]})
    print('errs', errs[:3], r); b.close()
