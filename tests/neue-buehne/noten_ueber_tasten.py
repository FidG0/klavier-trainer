"""Prüft die neue Bühne (Phase 2): steht jede Note genau über ihrer Taste, auch während die Kamera fährt?
Fängt in vielen Bildern die Rechtecke ab, die die App an die Grafikchip-Ebene gibt, und vergleicht
die Mitte jeder Note mit der Mitte ihrer Taste. Erlaubt sind 0,5 Pixel.
Aufruf: python3 noten_ueber_tasten.py <App-Ordner> <Video> [Startsekunde] [Dauer]"""
import asyncio, subprocess, sys, time
from playwright.async_api import async_playwright
app, video = sys.argv[1], sys.argv[2]
t0 = float(sys.argv[3]) if len(sys.argv) > 3 else 95
dur = float(sys.argv[4]) if len(sys.argv) > 4 else 12
JS = """() => {
  const K = window.KTStage3D, kt = window.__kt, R = { frames: 0, notes: 0, bad: [], keys: 0 };
  const oN = K.note, oK = K.key, oE = K.end; let keys = [], notes = [];
  K.key = function (x, y, w, h, b, pr, c) { keys.push([x, w, b]); return oK.apply(this, arguments); };
  K.note = function (x, y, w, h) { notes.push([x, w]); return oN.apply(this, arguments); };
  K.end = function (P) {
    R.frames++;
    notes.forEach(([x, w]) => {
      const c = x + w / 2; R.notes++;
      let best = 1e9; keys.forEach(([kx, kw, b]) => { const kc = kx + kw / 2; const d = Math.abs(kc - c); if (d < best) best = d; });
      if (best > 0.5 && c > 0 && c < P.W) R.bad.push(+best.toFixed(2));
    });
    R.keys += keys.length; keys = []; notes = [];
    return oE.apply(this, arguments);
  };
  window.__nt = R;
}"""
async def main():
    srv = subprocess.Popen(['python3', '-m', 'http.server', '8941', '-d', app], stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL); time.sleep(1)
    try:
        async with async_playwright() as p:
            b = await p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--no-sandbox', '--autoplay-policy=no-user-gesture-required'])
            pg = await (await b.new_context(viewport={'width': 412, 'height': 915}, device_scale_factor=2.625)).new_page()
            errs = []; pg.on('pageerror', lambda e: errs.append(str(e)))
            await pg.goto('http://localhost:8941/index.html'); await pg.wait_for_timeout(800)
            for _ in range(80):
                if await pg.evaluate("!document.getElementById('splash')"): break
                await pg.wait_for_timeout(100)
            await pg.evaluate("(function(){var o=document.getElementById('onb'); if(o&&!o.hidden){localStorage.setItem('kt:onb','1'); o.hidden=true;}})()")
            await pg.set_input_files('#file', video)
            await pg.wait_for_timeout(600)
            await pg.evaluate("(function(){var s=document.getElementById('isheet'); if(s&&!s.hidden) document.getElementById('igo').click();})()")
            for _ in range(240):
                await pg.wait_for_timeout(500)
                if await pg.evaluate("window.__kt.S.notes.length>50 && document.getElementById('busy').style.display!=='flex'"): break
            await pg.evaluate("window.__kt.set3d(1)")
            for _ in range(80):
                await pg.wait_for_timeout(250)
                if await pg.evaluate("!!window.KTStage3D && window.__kt.st3.ok"): break
            await pg.evaluate(JS)
            await pg.evaluate("(function(){var v=document.querySelector('video');v.currentTime=%f;v.play();})()" % t0)
            await pg.wait_for_timeout(int(dur * 1000))
            r = await pg.evaluate("window.__nt")
            print('Bilder %d, Noten geprüft %d, daneben (> 0,5 px): %d %s' % (r['frames'], r['notes'], len(r['bad']), r['bad'][:10]))
            if errs: print('Fehler auf der Seite:', errs[:3])
            await b.close()
            sys.exit(1 if r['bad'] or not r['notes'] else 0)
    finally:
        srv.kill()
asyncio.run(main())
