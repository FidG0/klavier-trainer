// Sterne bleiben, wenn ein Stück neu eingeteilt wird (Neu analysieren, Regler Empfindlichkeit), und voller Speicher meldet sich.
// node tests/sterne/sterne.js [App-Ordner]     startet selbst einen kleinen Server, Exit 1 bei Fehler. Mit einem alten Stand als Ordner wird es rot.
const { chromium } = require('playwright'), http = require('http'), fs = require('fs'), path = require('path');
const R = path.resolve(process.argv[2] || path.join(__dirname, '..', '..')), TYP = { '.js': 'text/javascript', '.html': 'text/html', '.json': 'application/json', '.wasm': 'application/wasm', '.webmanifest': 'application/json' };
/* app.js bekommt nur für die Prüfung einen Zugang zu den inneren Funktionen */
const ZUGANG = 'window.__t={setStars:setStars,starsOf:starsOf,SEC:function(){return SEC},libTouch:libTouch};window.__ktImp = {';
const srv = http.createServer((q, a) => {
  const f = path.join(R, decodeURIComponent(q.url.split('?')[0]).replace(/\/$/, '/index.html')); if (!f.startsWith(R) || !fs.existsSync(f)) { a.statusCode = 404; a.end(); return; }
  a.setHeader('Content-Type', TYP[path.extname(f)] || 'application/octet-stream'); a.end(f.endsWith('/app.js') ? fs.readFileSync(f, 'utf8').replace('window.__ktImp = {', ZUGANG) : fs.readFileSync(f));
});
let rot = 0; const pr = (n, ok, x) => { if (!ok) rot++; console.log(ok ? 'ok    ' : 'FEHLER', n, ok ? '' : JSON.stringify(x)); };
srv.listen(0, async () => {
  const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const c = await b.newContext({ viewport: { width: 384, height: 782 }, serviceWorkers: 'block' }), pg = await c.newPage(), err = []; pg.on('pageerror', e => err.push(String(e)));
  await pg.addInitScript(() => localStorage.setItem('kt:onb', '1')); await pg.goto('http://localhost:' + srv.address().port + '/index.html'); await pg.waitForSelector('#splash', { state: 'detached', timeout: 60000 });
  /* eigenes Stück öffnen: seine Noten liegen schon im Speicher, dadurch läuft keine Erkennung */
  const buf = fs.readFileSync(path.join(R, 'beispiel/s-menuett.m4a')), id = 'Mein Lied.m4a:' + buf.length;
  const noten = takt => { const n = []; for (let i = 0; i < 100; i++) if (i % takt < takt - 2) n.push({ s: i * 0.4 + 0.5, e: i * 0.4 + 0.8, p: 60 + i % 12, a: 0.8, h: i % 2 ? 'R' : 'L', hx: true }); return n; };
  await pg.evaluate(({ id, n }) => localStorage.setItem('kt:song:v7:' + id, JSON.stringify({ v: 2, ev: 't9', n: n.map(x => [x.s, x.e, x.p, x.a, x.h, 1, 1]), A: null, B: null })), { id, n: noten(25) });
  await pg.setInputFiles('#file2', { name: 'Mein Lied.m4a', mimeType: 'audio/mp4', buffer: buf }); await pg.waitForFunction(() => !__kt.S.demo && __kt.S.notes.length > 5 && __t.SEC().length > 1);
  const setzen = async n => { await pg.evaluate(n => { __kt.setNotes(n); __t.libTouch(); }, n); };
  const st = () => pg.evaluate(id => ({ n: __t.SEC().length, t: __t.SEC().map(s => +s.s.toFixed(1)), st: __t.SEC().map((s, i) => ['L', 'R', 'B'].map(h => __t.starsOf(i, h)).join('')), all: __t.starsOf(-1, 'B'), roh: JSON.parse(localStorage.getItem('kt:prog:' + id) || 'null') }), id);
  await pg.evaluate(() => { __t.SEC().forEach((s, i) => __t.setStars(i, 'R', i ? 2 : 3)); __t.setStars(-1, 'B', 3); }); const vor = await st();
  await setzen(noten(38)); const um = await st(); pr('andere Noten geben eine andere Einteilung (sonst prüft der Test nichts)', um.n !== vor.n, [vor, um]);
  pr('Sterne sind nach der neuen Einteilung noch da', um.st.some(x => x !== '000') && um.all === 3, um);
  await pg.evaluate(() => __t.setStars(0, 'L', 1)); const neu = await st(); pr('ein neuer Stern löscht die alten nicht', neu.st[0] === '130' && neu.st.join() !== '130' && neu.all === 3, neu);
  await setzen(noten(25)); const zur = await st(); pr('zurückgestellt gilt der frühere Stand wieder', zur.n === vor.n && vor.st.every((x, i) => [0, 1, 2].every(k => zur.st[i][k] >= x[k])) && zur.all === 3, [vor, zur]);
  /* gleich viele Teile, aber andere Grenzen: Sterne gehören zur Stelle, nicht zur Nummer */
  await setzen(noten(25)); await pg.evaluate(id => localStorage.setItem('kt:prog:' + id, JSON.stringify({ n: __t.SEC().length, t: __t.SEC().map((s, i) => i ? s.s + 9.5 : 0), st: { '1R': 3 } })), id);
  const gl = await st(); pr('gleiche Teilzahl mit anderen Grenzen wandert mit', gl.st[1] === '000' && gl.st[2] === '030', gl);
  /* Eintrag von vor dem 25.12. ohne Anfänge, wie bei allen heutigen Nutzern: App neu starten, Stück aus der Liste öffnen, neu einteilen */
  const wie = await pg.evaluate(id => { const st = {}; __t.SEC().forEach((s, i) => { st[i + 'R'] = 3; }); st.allB = 2; localStorage.setItem('kt:prog:' + id, JSON.stringify({ n: __t.SEC().length, st }));
    const L = JSON.parse(localStorage.getItem('kt:lib')); L[0].got = 12; L[0].tot = 36; L[0].pos = 21; localStorage.setItem('kt:lib', JSON.stringify(L)); return 1; }, id);
  await pg.reload(); await pg.waitForSelector('#splash', { state: 'detached', timeout: 60000 });
  await pg.setInputFiles('#file2', { name: 'Mein Lied.m4a', mimeType: 'audio/mp4', buffer: buf }); await pg.waitForFunction(() => !__kt.S.demo && __kt.S.notes.length > 5 && __t.SEC().length > 1);
  const lib = await pg.evaluate(() => JSON.parse(localStorage.getItem('kt:lib'))[0]); pr('Öffnen setzt Sterne und Stelle in der Liste nicht zurück', lib.got === 12 && lib.pos === 21, lib);
  await pg.evaluate(n => __kt.setNotes(n), noten(38)); await pg.evaluate(() => __t.setStars(1, 'L', 1)); const alt = await st(); pr('auch alte Einträge behalten ihre Sterne', wie && alt.st.every(x => x[1] === '3') && alt.all === 2, alt);
  /* kaputter Eintrag darf nichts umwerfen */
  await pg.evaluate(id => localStorage.setItem('kt:prog:' + id, JSON.stringify({ n: 99, st: { '0R': 'x', allB: {} }, t: ['a'], v: [null, 3, { n: __t.SEC().length, st: { '0R': 2 } }] })), id); await pg.evaluate(() => __t.setStars(0, 'L', 1)); const kap = await st(); pr('kaputter Eintrag stört nicht', kap.st[0] === '120', kap);
  /* voller Speicher */
  await pg.evaluate(id => { localStorage.removeItem('kt:prog:' + id); let s = 'x'.repeat(1e6), i = 0; while (s) try { localStorage.setItem('kt:fuell' + i++, s); } catch (e) { s = s.slice(0, s.length >> 1); } document.getElementById('toast').textContent = ''; __t.setStars(0, 'R', 3); }, id);
  pr('voller Speicher wird gemeldet', /Speicher voll/.test(await pg.textContent('#toast')), await pg.textContent('#toast'));
  await pg.evaluate(() => { localStorage.setItem('kt:fuell0', ''); localStorage.setItem('kt:hero:x', 'y'.repeat(1000)); let s = 'x'.repeat(1e6), i = 100; while (s) try { localStorage.setItem('kt:fuell' + i++, s); } catch (e) { s = s.slice(0, s.length >> 1); } __t.setStars(0, 'R', 3); });
  pr('Bühnenfotos machen Platz für Sterne', (await st()).st[0] === '030', await st());
  pr('keine Skriptfehler', !err.length, err);
  console.log(rot ? rot + ' Fehler' : 'alles gut'); await b.close(); srv.close(); process.exitCode = rot ? 1 : 0;
});
