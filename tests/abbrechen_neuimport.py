import sys, time, json
from playwright.sync_api import sync_playwright
delay = int(sys.argv[1]); vpw = int(sys.argv[2]); vph = int(sys.argv[3])
ARGS = ['--no-sandbox', '--autoplay-policy=no-user-gesture-required', '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader']
with sync_playwright() as p:
    b = p.chromium.launch(executable_path='/usr/bin/google-chrome', args=ARGS)
    mob = len(sys.argv) > 4; c = b.new_context(viewport={'width': vpw, 'height': vph}, device_scale_factor=2 if mob else 1, has_touch=mob, is_mobile=mob); c.add_init_script("localStorage.setItem('kt:onb','1')"); pg = c.new_page()
    pg.goto('http://localhost:8765/index.html'); pg.wait_for_timeout(6500)
    pg.set_input_files('#file2', '/tmp/kt-beispiel/Beispiel - Praeludium C-Dur (Bach).m4a'); pg.wait_for_timeout(900); pg.click('#igo'); pg.wait_for_timeout(delay)
    st = pg.evaluate("(document.getElementById('bksteps').querySelector('li.run')||{}).textContent")
    pg.evaluate("document.getElementById('busycancel').click()"); pg.wait_for_timeout(3000)
    pg.evaluate("""()=>{window.__log=[]; let last=''; const t0=performance.now(); setInterval(()=>{const s=(document.getElementById('bksteps').querySelector('li.run')||{}).textContent+' | '+document.getElementById('bkpct').textContent; if(s!==last){last=s; window.__log.push([Math.round((performance.now()-t0)/100)/10, s, document.querySelectorAll('#bksteps li').length]);}},50);}""")
    pg.set_input_files('#file2', '/tmp/kt-beispiel/Beispiel - Praeludium C-Dur (Bach).m4a'); pg.wait_for_timeout(900); pg.click('#igo'); t0 = time.time()
    while time.time() - t0 < 150:
        pg.wait_for_timeout(2000)
        if pg.evaluate("window.__kt.S.notes.length>50 && document.getElementById('busy').style.display!=='flex'"): break
    L = pg.evaluate("window.__log")
    print('Abbruch nach %d ms im Schritt %r:' % (delay, st), 'zweiter Import', 'fertig' if pg.evaluate("window.__kt.S.notes.length>50 && !window.__kt.S.demo") else 'NICHT fertig', 'nach %.0f s' % (time.time() - t0), 'Listeneinträge', pg.evaluate("document.querySelectorAll('#bksteps li').length"), 'Busy sichtbar', pg.evaluate("document.getElementById('busy').style.display"))
    print(json.dumps(L[:6], ensure_ascii=False)); print(json.dumps(L[-6:], ensure_ascii=False))
    b.close()
