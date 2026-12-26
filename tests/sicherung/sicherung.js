// Sicherung: Sterne landen beim Zurückholen an der richtigen Stelle, auch wenn das Stück auf dem neuen Handy anders eingeteilt ist.
// node tests/sicherung/sicherung.js [App-Ordner]     eigener Server, Exit 1 bei Fehler
const { chromium } = require('playwright'), http = require('http'), fs = require('fs'), path = require('path');
const R = path.resolve(process.argv[2] || path.join(__dirname, '..', '..')), TYP = { '.js': 'text/javascript', '.html': 'text/html', '.json': 'application/json', '.wasm': 'application/wasm', '.webmanifest': 'application/json' };
const srv = http.createServer((q, a) => { const f = path.join(R, decodeURIComponent(q.url.split('?')[0]).replace(/\/$/, '/index.html')); if (!f.startsWith(R) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { a.statusCode = 404; a.end(); return; } a.setHeader('Content-Type', TYP[path.extname(f)] || 'application/octet-stream'); a.end(fs.readFileSync(f)); });
let rot = 0; const pr = (n, ok, x) => { if (!ok) rot++; console.log(ok ? 'ok    ' : 'FEHLER', n, ok ? '' : JSON.stringify(x)); };
srv.listen(0, async () => {
  const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const c = await b.newContext({ viewport: { width: 384, height: 782 }, serviceWorkers: 'block' }), pg = await c.newPage(), err = []; pg.on('pageerror', e => err.push(String(e)));
  await pg.addInitScript(() => localStorage.setItem('kt:onb', '1')); await pg.goto('http://localhost:' + srv.address().port + '/index.html'); await pg.waitForSelector('#splash', { state: 'detached', timeout: 60000 });
  pr('Zeile ist zu sehen (Schalter an)', await pg.evaluate(() => !document.getElementById('rowsich').hidden));
  const id = 'Lied.mp4:123', pk = 'kt:prog:' + id, sk = 'kt:song:v7:' + id;
  /* hier: Stand auf dem neuen Handy, da: Stand in der Datei. Ergebnis: Sterne danach */
  const fall = (hier, da) => pg.evaluate(({ id, pk, sk, hier, da }) => {
    const n = []; for (let i = 0; i < 60; i++) n.push([i, i + 0.8, 60, 0.8, 'R']); const lied = { id, name: 'Lied', file: 'Lied.mp4', size: 123, type: 'video/mp4', t: 5, added: 5, got: 0, tot: 0, saved: true };
    localStorage.setItem(sk, JSON.stringify({ v: 2, n })); localStorage.setItem('kt:lib', JSON.stringify([lied])); if (hier) localStorage.setItem(pk, JSON.stringify(hier)); else localStorage.removeItem(pk);
    const r = KTSicherung.einspielen({ art: 'klavier-trainer-sicherung', v: 1, lieder: [lied], daten: { [sk]: localStorage.getItem(sk), [pk]: JSON.stringify(da) }, tage: {} });
    return { r, p: JSON.parse(localStorage.getItem(pk)), lib: JSON.parse(localStorage.getItem('kt:lib'))[0] };
  }, { id, pk, sk, hier, da });
  let x = await fall({ n: 3, t: [0, 20, 40], st: { '0R': 1 } }, { n: 3, t: [0, 20.5, 40.4], st: { '0R': 3, '2L': 2 } });
  pr('gleiche Einteilung: je Teil der bessere Wert', x.p.st['0R'] === 3 && x.p.st['2L'] === 2 && x.r.besser === 1 && x.lib.got === 5 && x.lib.tot === 27, x);
  x = await fall({ n: 3, t: [0, 20, 40], st: { '0R': 1 } }, { n: 3, t: [0, 40, 50], st: { '1R': 3 } });
  pr('gleiche Zahl, andere Grenzen: Stern wandert an seine Stelle', x.p.st['1R'] === undefined && x.p.st['2R'] === 3 && x.p.st['0R'] === 1, x);
  pr('Einteilung der Datei bleibt aufgehoben', x.p.v && x.p.v.length === 1 && x.p.v[0].st['1R'] === 3, x);
  x = await fall({ n: 6, t: [0, 10, 20, 30, 40, 50], st: { '5B': 2 } }, { n: 2, t: [0, 30], st: { '1L': 3, allB: 2 } });
  pr('andere Zahl: Sterne gehen nicht verloren', x.p.st['3L'] === 3 && x.p.st['5L'] === 3 && !x.p.st['0L'] && x.p.st.allB === 2 && x.p.st['5B'] === 2, x);
  x = await fall({ n: 2, t: [0, 30], st: { '0R': 3 } }, { n: 2, t: [0, 30], st: { '0R': 2 } }); pr('schlechtere Datei ändert nichts', x.p.st['0R'] === 3 && x.r.besser === 0, x);
  x = await fall(null, { n: 2, t: [0, 30], st: { '0R': 2 }, v: [{ n: 1, t: [0], st: { '0R': 'x', '0L': 3 } }, null], boese: '<b>' }); pr('leeres Handy übernimmt alles, Unbekanntes fällt weg', x.p.st['0R'] === 2 && x.p.v[0].st['0L'] === 3 && !x.p.v[0].st['0R'] && !x.p.boese, x);
  x = await fall({ n: 5, st: { '0R': 1 } }, { n: 2, t: [0, 30], st: { '1R': 3, allR: 1 } }); pr('alter Stand ohne Anfänge: nur Sterne fürs ganze Stück', x.p.st.allR === 1 && !x.p.st['1R'] && x.p.v.length === 1, x);
  /* hin und zurück: sichern, alles weg, zurückholen */
  const rund = await pg.evaluate(({ pk }) => { const d = JSON.parse(JSON.stringify(KTSicherung.bauen())), vor = localStorage.getItem(pk); Object.keys(localStorage).filter(k => /^kt:(lib|prog|song)/.test(k)).forEach(k => localStorage.removeItem(k)); const r = KTSicherung.einspielen(d); return { r, vor: JSON.parse(vor), nach: JSON.parse(localStorage.getItem(pk)) }; }, { pk });
  pr('Sichern und Zurückholen bringt alles wieder', rund.r.neu === 1 && JSON.stringify(rund.vor.st) === JSON.stringify(rund.nach.st), rund);
  pr('keine Skriptfehler', !err.length, err); console.log(rot ? rot + ' Fehler' : 'alles gut'); await b.close(); srv.close(); process.exitCode = rot ? 1 : 0;
});
