# Spielansicht mit echtem Stück (privates Testvideo), Handygröße
import sys
from playwright.sync_api import sync_playwright
out = sys.argv[1]; ts = [float(x) for x in sys.argv[2].split(',')]; vid = sys.argv[3] if len(sys.argv) > 3 else '/tmp/kt-beispiel/Beispiel - Praeludium C-Dur (Bach).m4a'
with sync_playwright() as p:
    b = p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--no-sandbox', '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--autoplay-policy=no-user-gesture-required'])
    pg = b.new_context(viewport={'width': 384, 'height': 782}, device_scale_factor=2).new_page(); errs = []; pg.on('pageerror', lambda e: errs.append(str(e)))
    pg.add_init_script("localStorage.setItem('kt:onb','1'); localStorage.setItem('kt:fxlvl','hoch')")
    pg.goto('http://localhost:8765/index.html'); pg.wait_for_timeout(4200)
    pg.set_input_files('#file', vid); pg.wait_for_timeout(700)
    pg.evaluate("(function(){var s=document.getElementById('isheet'); if(s&&!s.hidden) document.getElementById('igo').click();})()")
    for i in range(240):
        pg.wait_for_timeout(500)
        if pg.evaluate("window.__kt.S.notes.length>50 && document.getElementById('busy').style.display!=='flex'"): break
    pg.evaluate("document.querySelector('video').pause(); window.__kt.S.set.fxq=3; window.__kt.set3d(1)"); pg.wait_for_timeout(3000)
    pg.evaluate("(function(){var t=document.getElementById('toast'); if(t) t.style.display='none';})()")
    for t in ts:
        pg.evaluate("(function(t){var v=document.querySelector('video'); v.currentTime=t;})(%f)" % (t - 0.5)); pg.wait_for_timeout(600)
        for k in range(15): pg.evaluate("window.__kt.stepAt(%f, %f)" % (t - 0.5 + k / 30, 1 / 30))
        pg.evaluate("(function(t){var v=document.querySelector('video'); v.currentTime=t;})(%f)" % t); pg.wait_for_timeout(500)
        pg.evaluate("window.__kt.stepAt(%f, %f)" % (t, 1 / 30)); pg.screenshot(path='%s_%05.1f.png' % (out, t))
    print('errs', errs[:3]); b.close()
