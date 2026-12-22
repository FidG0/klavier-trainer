/* Regressionsprüfung zu den Fehlern vom 22.12.2026. Braucht Node mit Playwright.
     python3 -m http.server 8765      (im Hauptordner des Repos, in einem zweiten Fenster)
     node tests/fehler-22-12/pruefen.js [Port]
   Rückgabe 1, wenn etwas fehlschlägt. */
const { chromium } = require('playwright');
const fs = require('fs'), http = require('http'), path = require('path');
const BASIS = `http://localhost:${process.argv[2] || 8765}/index.html`, WURZEL = path.resolve(__dirname, '../..');
let schlecht = 0;
const melde = (gut, was, wert) => { if (!gut) schlecht++; console.log((gut ? 'ok     ' : 'FEHLER ') + was + (wert === undefined ? '' : ' [' + wert + ']')); };
const GROESSEN = [[384, 782], [320, 568], [782, 384], [640, 360]];

async function seite(b, w, h, opt = {}) {
  const c = await b.newContext({ viewport: { width: w, height: h }, isMobile: true, hasTouch: true, serviceWorkers: 'block' });
  const p = await c.newPage(); p.fehler = [];
  p.on('pageerror', (e) => p.fehler.push(e.message));
  await p.addInitScript((o) => {
    localStorage.setItem('kt:onb', '1');
    if (!o.tipps) { localStorage.setItem('kt:bsp:tipps', '1'); localStorage.setItem('kt:bsp:ende', '1'); }
    if (o.ver && !localStorage.getItem('kt:ver')) localStorage.setItem('kt:ver', o.ver);
    if (o.set) localStorage.setItem('kt:settings:v3', JSON.stringify(o.set));
  }, opt);
  const t0 = Date.now(); await p.goto(BASIS + (opt.frage || ''));
  await p.waitForFunction(() => window.__kt && !document.getElementById('splash'), null, { timeout: 60000, polling: 50 });
  p.start = Date.now() - t0; return p;
}
const oeffne = async (p) => { await p.evaluate(() => document.getElementById('bsp').click()); await p.waitForFunction(() => !__kt.S.demo && __kt.S.notes.length > 50, null, { timeout: 30000 }); };

/* waitForFunction wartet nicht auf Versprechen, darum selbst nachfragen */
const warte = async (p, f) => { for (let i = 0; i < 300; i++) { if (await p.evaluate(f)) return; await p.waitForTimeout(100); } throw new Error('Zeit abgelaufen'); };

async function ansicht(b, [w, h]) {
  const n = `${w}x${h}`, p = await seite(b, w, h, { tipps: true });
  await p.evaluate(() => { document.getElementById('empty').scrollLeft = 0; });
  melde(await p.evaluate(() => getComputedStyle(document.getElementById('empty')).overflowX === 'hidden'), n + ' Startseite lässt sich nicht seitlich wischen');
  await oeffne(p);
  const karte = await p.waitForFunction(() => { const e = document.querySelector('#bsptip .bsp-bub'); if (!e) return null; const r = e.getBoundingClientRect(); return r.width ? [r.left, r.top, r.right, r.bottom].map(Math.round) : null; }, null, { timeout: 15000 }).then((x) => x.jsonValue()).catch(() => null);
  melde(karte && karte[0] >= 0 && karte[1] >= 0 && karte[2] <= w && karte[3] <= h, n + ' Hinweis ganz im Bild', karte);
  const k = await p.evaluate(() => { const r = document.querySelector('.trans .rb.play').getBoundingClientRect(); return [r.width, r.height]; });
  melde(Math.abs(k[0] - k[1]) < 1, n + ' Abspielknopf rund', k);
  melde((await p.textContent('#fname')) === 'Für Elise', n + ' kurzer Titel');
  melde(!p.fehler.length, n + ' keine Skriptfehler', p.fehler.join(' | ') || 0); await p.context().close();
}

async function noten(b, v) {
  const p = await seite(b, 384, 782, v ? { frage: '?noten=' + v } : {}); await oeffne(p);
  await warte(p, () => { const M = window.KTStage3D && KTStage3D.dbgM(); return !!(M && M.note); }); await p.waitForTimeout(500);
  const an = await p.evaluate(() => !!KTStage3D.dbgM().note.mesh.material.uniforms.uNB);
  melde(an === !!v, v ? `Noten-Look ${v} läuft` : 'Noten-Look ist von Haus aus aus'); melde(!p.fehler.length, `Noten-Look ${v} ohne Skriptfehler`, p.fehler.join(' | ') || 0); await p.context().close();
}

async function start(b) {
  const lang = await seite(b, 384, 782), kurz = await seite(b, 384, 782, { ver: '6.6.26', set: { start22: true } }), aus = await seite(b, 384, 782, { ver: '6.6.26' });
  melde(lang.start > 3800, 'erster Start bleibt lang', lang.start + ' ms'); melde(aus.start > 3800, 'ohne Einstellung bleibt der Start wie bisher', aus.start + ' ms');
  melde(kurz.start < 2800, 'kurzer Start ab dem zweiten Mal', kurz.start + ' ms');
  for (const p of [lang, kurz, aus]) await p.context().close();
}

/* Update-Prüfung auf einer Kopie im Speicher: Version 1 installieren, eine Datei ändern, Version 2 holen, neu geladene Dateien zählen */
async function update(b, mitListe) {
  const typ = { js: 'text/javascript', html: 'text/html', json: 'application/json', css: 'text/css', svg: 'image/svg+xml' };
  let v2 = false, log = [];
  const sw = fs.readFileSync(WURZEL + '/sw.js', 'utf8'), V = sw.match(/var V = '([^']+)'/)[1], REV = JSON.parse(sw.match(/^var REV = (.*);$/m)[1]);
  const s = http.createServer((q, a) => {
    const f = decodeURIComponent(q.url.split('?')[0]).replace(/^\//, '') || 'leer.html'; let d;
    if (f === 'leer.html') d = '<!doctype html><title>x</title>';
    else if (f === 'sw.js') d = v2 ? sw.replace(`var V = '${V}'`, "var V = 'kt-v9999'").replace(/^var REV = .*;$/m, () => 'var REV = ' + JSON.stringify(Object.assign({}, REV, { 'app.js': 'neu' }, mitListe ? { v: 'kt-v9999' } : {})) + ';') : sw;
    else { log.push(f); try { d = fs.readFileSync(path.join(WURZEL, f)); } catch (e) { a.writeHead(404); return a.end(); } if (v2 && f === 'app.js') d = d + '\n/* neu */'; }
    a.writeHead(200, { 'Content-Type': typ[f.split('.').pop()] || 'application/octet-stream', 'Cache-Control': 'max-age=600' }); a.end(d);
  });
  await new Promise((r) => s.listen(0, r)); const c = await b.newContext(), p = await c.newPage(); await p.goto(`http://localhost:${s.address().port}/leer.html`);
  await p.evaluate(async () => { await navigator.serviceWorker.register('sw.js', { updateViaCache: 'none' }); await navigator.serviceWorker.ready; });
  await warte(p, async () => !!navigator.serviceWorker.controller);
  const erst = log.length; log = []; v2 = true;
  await p.evaluate(async () => { await (await navigator.serviceWorker.getRegistration()).update(); });
  await warte(p, async () => { const k = (await caches.keys()).filter((x) => /kt-v\d/.test(x)); return k.length === 1 && k[0] === 'kt-v9999'; });
  const da = await p.evaluate(async () => { const c = await caches.open('kt-v9999'); return { n: (await c.keys()).length, app: (await (await c.match('app.js')).text()).slice(-9) }; });
  melde(mitListe ? log.length === 1 && log[0] === 'app.js' : log.length === erst, mitListe ? 'Update lädt nur die geänderte Datei' : 'Update ohne neue Liste lädt vorsichtshalber alles', `${log.length} statt ${erst}`);
  melde(da.n === erst + 1 && da.app === '/* neu */', 'Offline-Speicher danach vollständig und neu', `${da.n} Einträge`); await c.close(); s.close();
}

(async () => {
  const b = await chromium.launch({ args: ['--no-sandbox', '--autoplay-policy=no-user-gesture-required', '--use-gl=swiftshader', '--enable-webgl', '--ignore-gpu-blocklist'] });
  const alle = (l) => Promise.all(l.map((f) => f().catch((e) => melde(false, 'Abbruch', e.message.split('\n')[0]))));
  await start(b); await alle([() => update(b, true), () => update(b, false)]);
  await alle(GROESSEN.map((g) => () => ansicht(b, g))); await alle([0, 1, 2, 3].map((v) => () => noten(b, v)));
  await b.close(); console.log(schlecht ? schlecht + ' Fehler' : 'alles gut'); process.exit(schlecht ? 1 : 0);
})();
