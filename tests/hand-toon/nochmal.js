// Dasselbe Stueck zweimal oeffnen, lange Stuecke in Pause fertig rechnen, Hand mit spaetem Einsatz. node nochmal.js [port]
const { chromium } = require('playwright'), fs = require('fs'), path = require('path'), PORT = process.argv[2] || 8101;
(async () => {
  const b = await chromium.launch({ args: ['--autoplay-policy=no-user-gesture-required', '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const c = await b.newContext({ viewport: { width: 384, height: 782 }, deviceScaleFactor: 1, isMobile: true, hasTouch: true, serviceWorkers: 'block' }), p = await c.newPage(); p.on('pageerror', e => console.log('FEHLER', e.message));
  await p.addInitScript(() => { localStorage.setItem('kt:onb', '1'); localStorage.setItem('kt:bsp:tipps', '1'); });
  await p.goto('http://localhost:' + PORT + '/index.html?neu21=1'); await p.waitForFunction(() => window.__kt && !document.getElementById('splash'), null, { timeout: 60000 }); await p.waitForTimeout(1000);
  const st = () => p.evaluate(() => { const H = __kt.hands(); return { toene: __kt.S.notes.length, mitFinger: __kt.S.notes.filter(n => n.hf).length, links: !!H.L.tnP, rechts: !!H.R.tnP, rechnetNoch: !!(H.L.tnG || H.R.tnG) }; });
  await p.evaluate(() => document.getElementById('bsp').click()); await p.waitForFunction(() => __kt.S.notes.length > 150, null, { timeout: 30000 }); await p.waitForTimeout(3000); console.log('erstes Mal', JSON.stringify(await st()));
  const buf = fs.readFileSync(path.join(__dirname, '../../beispiel/fuer-elise.m4a')), nm = await p.evaluate(() => __kt.S.name);
  await p.evaluate(() => { window.alt = __kt.S.notes; }); await p.setInputFiles('#file3', { name: nm, mimeType: 'audio/mp4', buffer: buf }); await p.waitForFunction(() => __kt.S.notes !== window.alt && __kt.S.notes.length > 150, null, { timeout: 30000 }); await p.waitForTimeout(3000); await p.screenshot({ path: '/tmp/nochmal.png' }); console.log('zweites Mal', JSON.stringify(await st()));
  const lang = spaet => p.evaluate(spaet => { const o = []; for (let i = 0; i < 15; i++) KT_SONGS[0].n.forEach(r => { if (spaet && r[3] === 'L' && i === 0) return; o.push({ s: r[0] + i * 40, e: r[1] + i * 40, p: r[2], a: .8, h: r[3], f: 0, hx: false }); }); const t = performance.now(); __kt.setNotes(o); __kt.dirty(); return new Promise(r => requestAnimationFrame(() => requestAnimationFrame(() => r(Math.round(performance.now() - t))))); }, spaet);
  for (const s of [false, true]) { const ms = await lang(s); let n = 0; while ((await st()).rechnetNoch && n < 150) { n++; await p.waitForTimeout(200); } console.log(s ? 'links setzt spaet ein' : 'langes Stueck in Pause', 'erstes Bild', ms, 'ms, fertig nach', n * 0.2, 's', JSON.stringify(await st())); }
  await b.close();
})();
