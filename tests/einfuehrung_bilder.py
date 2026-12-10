# Bilder für die Einführung: die echte neue Bühne mit dem eigenen Demo-Stück (keine fremden Inhalte)
import sys, os, json
from playwright.sync_api import sync_playwright
OUT = '/tmp/onbr/'; theme = sys.argv[1] if len(sys.argv) > 1 else 'kristall'; fps = 24; secs = float(sys.argv[2]) if len(sys.argv) > 2 else 8
with sync_playwright() as p:
    b = p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--no-sandbox', '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'])
    pg = b.new_context(viewport={'width': 412, 'height': 915}, device_scale_factor=2).new_page()
    errs = []; pg.on('pageerror', lambda e: errs.append(str(e)))
    pg.add_init_script("localStorage.setItem('kt:onb','1')")
    pg.goto('http://localhost:8765/index.html'); pg.wait_for_timeout(1500)
    pg.evaluate("""(function(){document.getElementById('empty').style.display='none'; document.body.classList.remove('home-on'); document.body.classList.add('fsmode');
      window.__kt.set3d(1); window.__kt.setTheme(%r); window.__kt.S.set.width='auto'; window.__kt.S.set.split=false; var N=[], ch=[[48,52,55],[45,48,52],[41,45,48],[43,47,50]], mel=[[60,64,67,64],[60,64,69,64],[60,65,69,65],[62,65,67,71]]; for (var rep=0;rep<3;rep++) for (var b=0;b<4;b++){ var t0=(rep*4+b)*2, c=ch[b]; N.push({s:t0,e:t0+0.9,p:c[0]-12,a:0.7}); c.forEach(function(p){N.push({s:t0+1,e:t0+1.9,p:p,a:0.7});}); mel[b].forEach(function(p,i){N.push({s:t0+i*0.5,e:t0+i*0.5+0.45,p:p,a:0.7});}); } window.__kt.setNotes(N);})()""" % theme)
    pg.wait_for_timeout(4000)
    r = pg.evaluate("(function(){var r=document.getElementById('stagewrap').getBoundingClientRect(); return [r.left,r.top,r.width,r.height];})()")
    x, y, w, h = r; side = min(w, h); cy = y + h - side
    clip = {'x': x, 'y': cy, 'width': side, 'height': side}
    n = int(secs * fps)
    for i in range(n + 1):
        t = i / fps
        pg.evaluate("window.__kt.stepAt(%f, %f)" % (t + 8, 1 / fps))
        if i == 0: continue
        pg.screenshot(path=OUT + 'f%04d.png' % i, clip=clip)
    json.dump({'clip': clip}, open(OUT + 'info.json', 'w'))
    print('errs', errs[:4], 'frames', n)
    b.close()
