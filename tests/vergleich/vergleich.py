"""Vergleichs-Werkzeug (Umsetzungsplan Phase 0).
Rendert die App an festen Stellen eines Liedes in einem Handy-Fenster (412 x 915, Pixeldichte 2,625)
und legt jedes Bild neben ein Referenzbild. So sieht man nach jeder Phase, wie nah die App am Ziel ist.

Aufruf:
  python3 vergleich.py <App-Ordner> <Video> <Referenz-Ordner> <Ausgabe-Ordner> [Zeiten] [Themen]
  Zeiten: Sekunden mit Komma getrennt, Standard 32.1,101,121
  Themen: Themen-Schlüssel mit Komma, Standard: das automatisch gewählte
  Achtes Argument 'neu': mit der neuen Grafikchip-Bühne
Die Referenzbilder werden der Reihe nach verwendet (bild1..., bild2...). Sie bleiben außerhalb des Repos.
"""
import asyncio, subprocess, sys, time, os, glob
from playwright.async_api import async_playwright
from PIL import Image, ImageDraw, ImageFont

app, video, refdir, out = sys.argv[1:5]
times = [float(x) for x in (sys.argv[5] if len(sys.argv) > 5 else '32.1,101,121').split(',')]
themes = (sys.argv[6].split(',') if len(sys.argv) > 6 and sys.argv[6] else [None])
NEU = len(sys.argv) > 7 and sys.argv[7] == 'neu'   # 'neu': mit der neuen Grafikchip-Bühne
os.makedirs(out, exist_ok=True)
refs = sorted(glob.glob(os.path.join(refdir, '*.jpg')) + glob.glob(os.path.join(refdir, '*.png')))
PORT = 8931
FONT = '/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf'

async def main():
    srv = subprocess.Popen(['python3', '-m', 'http.server', str(PORT), '-d', app], stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
    time.sleep(1)
    shots = []
    try:
        async with async_playwright() as p:
            b = await p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--no-sandbox'])
            pg = await (await b.new_context(viewport={'width': 412, 'height': 915}, device_scale_factor=2.625)).new_page()
            errs = []
            pg.on('pageerror', lambda e: errs.append(str(e)))
            await pg.goto('http://localhost:%d/index.html' % PORT)
            await pg.wait_for_timeout(800)
            await pg.set_input_files('#file', video)
            for _ in range(240):
                await pg.wait_for_timeout(500)
                if await pg.evaluate("window.__kt.S.notes.length>50 && document.getElementById('busy').style.display!=='flex'"):
                    break
            await pg.wait_for_timeout(2500)
            if NEU:
                await pg.evaluate('window.__kt.set3d(1)')
                await pg.wait_for_timeout(3000)
            for th in themes:
                if th:
                    await pg.evaluate("window.__kt.setTheme(%r)" % th)
                for t in times:
                    await pg.evaluate("(function(){var v=document.querySelector('video');v.pause();v.currentTime=%f;})()" % (t - 1.5))
                    await pg.wait_for_timeout(400)
                    await pg.evaluate("document.querySelector('video').play()")
                    await pg.wait_for_timeout(1500)
                    await pg.evaluate("document.querySelector('video').pause()")
                    await pg.wait_for_timeout(500)
                    name = os.path.join(out, 'app_%s_%05.1f.png' % (th or await pg.evaluate('window.__kt.themeKey()'), t))
                    await pg.screenshot(path=name)
                    shots.append(name)
            if errs:
                print('Fehler auf der Seite:', errs[:3])
            await b.close()
    finally:
        srv.kill()
    # Paare bauen: App links, Referenz rechts, gleiche Höhe
    f = ImageFont.truetype(FONT, 30)
    for i, s in enumerate(shots):
        a = Image.open(s).convert('RGB')
        H = 1600
        a = a.resize((round(a.width * H / a.height), H))
        row = [a]
        if refs:
            r = Image.open(refs[i % len(refs)]).convert('RGB')
            row.append(r.resize((round(r.width * H / r.height), H)))
        W = sum(x.width for x in row) + 20 * (len(row) - 1)
        o = Image.new('RGB', (W, H + 50), (12, 10, 24))
        d = ImageDraw.Draw(o)
        x = 0
        for k, im in enumerate(row):
            o.paste(im, (x, 50))
            d.text((x + 10, 8), 'App: ' + os.path.basename(s) if k == 0 else 'Referenz: ' + os.path.basename(refs[i % len(refs)]), font=f, fill='white')
            x += im.width + 20
        pn = os.path.join(out, 'paar_%02d.jpg' % i)
        o.save(pn, quality=88)
        print(pn)

asyncio.run(main())
