# Startbildschirm und Ladezustand mit gedrosseltem Netz
import sys
from playwright.sync_api import sync_playwright
OUT = '/tmp/sh6/'
with sync_playwright() as p:
    b = p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--no-sandbox'])
    c = b.new_context(viewport={'width': 384, 'height': 782}, device_scale_factor=2); pg = c.new_page()
    errs = []; pg.on('pageerror', lambda e: errs.append(str(e)))
    cdp = c.new_cdp_session(pg); cdp.send('Network.enable'); cdp.send('Network.emulateNetworkConditions', {'offline': False, 'latency': 150, 'downloadThroughput': 300 * 1024, 'uploadThroughput': 100 * 1024})
    pg.goto('http://localhost:8765/index.html', wait_until='commit')
    prev = 0
    for t in [300, 900, 1800, 3000, 4500]:
        pg.wait_for_timeout(t - prev); prev = t
        pg.screenshot(path=OUT + 'sp_%04d.png' % t)
    print('errs', errs[:3]); b.close()
