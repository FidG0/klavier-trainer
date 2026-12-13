// Ton-Weg: Datei in der App importieren, KI-Rohdaten (Rahmen F, Anschläge O) und erkannte Töne speichern.
// node ton_roh.js <port> <ausgabeordner> <datei> [<datei> ...]
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path');
const [port, out, ...files] = process.argv.slice(2);
(async () => {
  fs.mkdirSync(out, { recursive: true });
  const b = await chromium.launch({ args: ['--autoplay-policy=no-user-gesture-required', '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--js-flags=--max-old-space-size=4096'] });
  for (const f of files) {
    const c = await b.newContext({ viewport: { width: 384, height: 782 }, hasTouch: true, isMobile: true });
    await c.addInitScript(() => { localStorage.setItem('kt:onb', '1'); });
    const pg = await c.newPage(); pg.on('pageerror', e => console.log('pageerror', String(e).slice(0, 200)));
    await pg.goto('http://localhost:' + port + '/index.html'); await pg.waitForTimeout(3000);
    const t0 = Date.now();
    await pg.setInputFiles('#file2', f); await pg.waitForTimeout(900);
    const igo = await pg.$('#igo'); if (igo && await igo.isVisible()) await igo.click();
    for (let i = 0; i < 600; i++) { await pg.waitForTimeout(1000); const st = await pg.evaluate(() => ({ busy: getComputedStyle(document.getElementById('busy')).display, err: document.getElementById('busyerr').style.display === 'block' })); if (st.err || (st.busy === 'none' && Date.now() - t0 > 4000)) break; }
    const r = await pg.evaluate(() => {
      const S = window.__kt.S, enc = (a) => { const u = new Uint8Array(a.buffer, a.byteOffset, a.byteLength); let s = ''; for (let i = 0; i < u.length; i += 8192) s += String.fromCharCode.apply(null, u.subarray(i, i + 8192)); return btoa(s); };
      return { backend: S.backend, n: S.raw ? S.raw.n : 0, F: S.raw ? enc(S.raw.F) : null, O: S.raw ? enc(S.raw.O) : null, notes: S.notes.map(n => [n.s, n.e, n.p, n.h, n.a]) };
    });
    const name = path.basename(f).replace(/\.[^.]+$/, '');
    fs.writeFileSync(path.join(out, name + '.json'), JSON.stringify(r));
    console.log(name, 'backend', r.backend, 'Rahmen', r.n, 'Töne', r.notes.length, ((Date.now() - t0) / 1000).toFixed(0) + ' s');
    await c.close();
  }
  await b.close();
})();
