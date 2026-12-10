import asyncio, subprocess, sys, time, os
from playwright.async_api import async_playwright
app, video, out = sys.argv[1:4]
times = [float(x) for x in sys.argv[4].split(',')]
themes = sys.argv[5].split(',')
extra = sys.argv[6] if len(sys.argv) > 6 else ''
os.makedirs(out, exist_ok=True)
PORT = 8932
async def main():
    srv = subprocess.Popen(['python3', '-m', 'http.server', str(PORT), '-d', app], stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
    time.sleep(1)
    try:
        async with async_playwright() as p:
            b = await p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--no-sandbox', '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'])
            pg = await (await b.new_context(viewport={'width': 412, 'height': 915}, device_scale_factor=2)).new_page()
            errs = []
            pg.on('pageerror', lambda e: errs.append(str(e)))
            pg.on('console', lambda m: errs.append(m.text) if m.type == 'error' else None)
            await pg.goto('http://localhost:%d/index.html' % PORT)
            await pg.wait_for_timeout(800)
            for _ in range(80):
                if await pg.evaluate("!document.getElementById('splash')"): break
                await pg.wait_for_timeout(100)
            await pg.evaluate("(function(){var o=document.getElementById('onb'); if(o&&!o.hidden){localStorage.setItem('kt:onb','1'); o.hidden=true;}})()")
            await pg.set_input_files('#file', video)
            await pg.wait_for_timeout(600)
            if await pg.evaluate("!document.getElementById('isheet') || !document.getElementById('isheet').hidden"):
                await pg.evaluate("document.getElementById('igo').click()")
            for _ in range(300):
                await pg.wait_for_timeout(500)
                if await pg.evaluate("window.__kt.S.notes.length>50 && document.getElementById('busy').style.display!=='flex'"):
                    break
            await pg.wait_for_timeout(1500)
            await pg.evaluate('window.__kt.set3d(1)')
            if extra: await pg.evaluate(extra)
            await pg.wait_for_timeout(3000)
            for th in themes:
                await pg.evaluate("window.__kt.setTheme(%r)" % th)
                for t in times:
                    await pg.evaluate("(function(){var v=document.querySelector('video');v.pause();v.currentTime=%f;})()" % (t - 1.2))
                    await pg.wait_for_timeout(300)
                    await pg.evaluate("document.querySelector('video').play()")
                    await pg.wait_for_timeout(1200)
                    await pg.evaluate("document.querySelector('video').pause()")
                    await pg.wait_for_timeout(700)
                    name = os.path.join(out, '%s_%05.1f.png' % (th, t))
                    await pg.screenshot(path=name)
            print('errors:', errs[:6])
            await b.close()
    finally:
        srv.kill()
asyncio.run(main())
