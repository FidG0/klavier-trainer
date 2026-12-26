/* Regressionsprüfung zu den Fehlern vom 22.12.2026. Braucht Node mit Playwright.
     python3 -m http.server 8765      (im Hauptordner des Repos, in einem zweiten Fenster)
     node tests/fehler-22-12/pruefen.js [Port] [start,update,ansicht,noten,klar]   (ohne Auswahl alles, gut 1 Minute)
   Rückgabe 1, wenn etwas fehlschlägt. */
const { chromium } = require('playwright');
const krypto = require('crypto'), fs = require('fs'), http = require('http'), path = require('path');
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
  /* alle 200 ms von außen fragen: waitForFunction hängt am Bildtakt und kam bei vier Seiten mit Software-Grafik nicht dran */
  let karte = null; for (let i = 0; i < 75 && !karte; i++) { await p.waitForTimeout(200); karte = await p.evaluate(() => { const e = document.querySelector('#bsptip .bsp-bub'), r = e && e.getBoundingClientRect(); return r && r.width ? [r.left, r.top, r.right, r.bottom].map(Math.round) : null; }); }
  melde(karte && karte[0] >= 0 && karte[1] >= 0 && karte[2] <= w && karte[3] <= h, n + ' Hinweis ganz im Bild', karte);
  const k = await p.evaluate(() => { const r = document.querySelector('.trans .rb.play').getBoundingClientRect(); return [r.width, r.height]; });
  melde(Math.abs(k[0] - k[1]) < 1, n + ' Abspielknopf rund', k);
  melde((await p.textContent('#fname')) === 'Für Elise', n + ' kurzer Titel');
  melde(!p.fehler.length, n + ' keine Skriptfehler', p.fehler.join(' | ') || 0); await p.context().close();
}

async function noten(b, v) {
  const p = await seite(b, 384, 782, v ? {} : { frage: '?noten=0' }); await oeffne(p);
  await warte(p, () => { const M = window.KTStage3D && KTStage3D.dbgM(); return !!(M && M.note); }); await p.waitForTimeout(500);
  const an = await p.evaluate(() => KTStage3D.dbgM().note.mesh.material.fragmentShader.includes('glanz * 0.6'));
  melde(an === !!v, v ? 'Seidenglas ist Standard' : 'alte Noten als Rückfall mit ?noten=0'); melde(!p.fehler.length, `Noten-Look ${v} ohne Skriptfehler`, p.fehler.join(' | ') || 0); await p.context().close();
}

async function start(b) {
  const lang = await seite(b, 384, 782, { frage: '?start=lang' }), kurz = await seite(b, 384, 782);
  melde(lang.start > 3800, 'langer Start auf Wunsch', lang.start + ' ms'); melde(kurz.start < 3000, 'kurzer Start für bekannte Nutzer (6.6.28)', kurz.start + ' ms');
  for (const p of [lang, kurz]) await p.context().close();
}

/* Update-Prüfung auf einer Kopie im Speicher: Version 1 installieren, eine Datei ändern, Version 2 holen, neu geladene Dateien zählen.
   art 'liste': richtige Liste. 'ohne': Liste vergessen. 'alt': bei Version 2 liefert der Server noch die alte Datei, Version 3 muss sie nachholen. */
async function update(b, art) {
  const typ = { js: 'text/javascript', html: 'text/html', json: 'application/json', css: 'text/css', svg: 'image/svg+xml' };
  const NEU = Buffer.concat([fs.readFileSync(WURZEL + '/app.js'), Buffer.from('\n/* neu */')]), fp = krypto.createHash('sha256').update(NEU).digest('hex').slice(0, 10);
  let v = 1, log = [];
  const sw = fs.readFileSync(WURZEL + '/sw.js', 'utf8'), V = sw.match(/var V = '([^']+)'/)[1], REV = JSON.parse(sw.match(/^var REV = (.*);$/m)[1]);
  const s = http.createServer((q, a) => {
    const f = decodeURIComponent(q.url.split('?')[0]).replace(/^\//, '') || 'leer.html'; let d;
    if (f === 'leer.html') d = '<!doctype html><title>x</title>';
    else if (f === 'sw.js') d = v === 1 ? sw : sw.replace(`var V = '${V}'`, `var V = 'kt-v999${v}'`).replace(/^var REV = .*;$/m, () => 'var REV = ' + JSON.stringify(Object.assign({}, REV, { 'app.js': fp }, art === 'ohne' ? {} : { v: 'kt-v999' + v })) + ';');
    else { log.push(f); try { d = f === 'app.js' && v > (art === 'alt' ? 2 : 1) ? NEU : fs.readFileSync(path.join(WURZEL, f)); } catch (e) { a.writeHead(404); return a.end(); } }
    a.writeHead(200, { 'Content-Type': typ[f.split('.').pop()] || 'application/octet-stream', 'Cache-Control': 'max-age=600' }); a.end(d);
  });
  await new Promise((r) => s.listen(0, r)); const c = await b.newContext(), p = await c.newPage(); await p.goto(`http://localhost:${s.address().port}/leer.html`);
  await p.evaluate(async () => { await navigator.serviceWorker.register('sw.js', { updateViaCache: 'none' }); await navigator.serviceWorker.ready; });
  await warte(p, async () => !!navigator.serviceWorker.controller);
  /* 26.12. (Paket Technik): die neue sw.js übernimmt nicht mehr von selbst, sie wartet auf „kt-jetzt“ der Seite („Neu laden“ in der App) oder den nächsten Start.
     Passt eine Datei nicht zu ihrem Fingerabdruck, wird die Fassung gar nicht erst eingerichtet (vorher: benutzt und beim nächsten Update nachgeholt). */
  const erst = log.length, hole = async (scheitert) => {
    log = []; v++; await p.evaluate(async () => { await (await navigator.serviceWorker.getRegistration()).update().catch(() => {}); });
    await p.waitForTimeout(300);
    if (scheitert) { await p.waitForTimeout(3000); return p.evaluate(async (n) => { const r = await navigator.serviceWorker.getRegistration(), k = (await caches.keys()).filter((x) => /kt-v\d/.test(x)); return !r.waiting && !r.installing && k.length === 1 && k[0] !== n; }, 'kt-v999' + v); }
    await warte(p, `(async () => { const r = await navigator.serviceWorker.getRegistration(); if (r && r.waiting) r.waiting.postMessage('kt-jetzt'); const k = (await caches.keys()).filter((x) => /kt-v\\d/.test(x)); return k.length === 1 && k[0] === 'kt-v999${v}'; })()`);
  };
  if (art === 'alt') melde(await hole(true), 'Veraltet gelieferte Datei: die neue Fassung wird nicht eingerichtet, die alte bleibt allein und ganz', log.filter((f) => f === 'app.js').length + ' Versuche für app.js');
  await hole();
  const da = await p.evaluate(async (n) => { const c = await caches.open(n); return { n: (await c.keys()).length, app: (await (await c.match('app.js')).text()).slice(-9) }; }, 'kt-v999' + v);
  const name = { liste: 'Update lädt nur die geänderte Datei', ohne: 'Update ohne neue Liste lädt vorsichtshalber alles', alt: 'Veraltet gelieferte Datei: das nächste Update holt sie richtig' }[art];
  melde(art === 'ohne' ? log.length === erst : log.length === 1 && log[0] === 'app.js', name, `${log.length} statt ${erst}`);
  melde(da.n === erst + 1 && da.app === '/* neu */', 'Offline-Speicher danach vollständig und neu (' + art + ')', `${da.n} Einträge`); await c.close(); s.close();
}

/* Während Für Elise noch lädt, ein eigenes Stück importieren: kein Stück darf Töne des anderen bekommen */
async function dazwischen(b) {
  const c = await b.newContext({ viewport: { width: 384, height: 782 }, serviceWorkers: 'block' }), p = await c.newPage();
  await p.route('**/fuer-elise.m4a', async (r) => { await new Promise((x) => setTimeout(x, 3000)); await r.continue(); });
  await p.addInitScript(() => { localStorage.setItem('kt:onb', '1'); localStorage.setItem('kt:bsp:tipps', '1'); }); await p.goto(BASIS);
  await p.waitForFunction(() => window.__kt && !document.getElementById('splash'), null, { timeout: 60000 });
  const r = await p.evaluate(async () => {
    const warte = (ms) => new Promise((x) => setTimeout(x, ms));   /* Tonerkennung durch ein festes Ergebnis nach 5 s ersetzt */
    window.Worker = function () { const w = this; w.terminate = () => { w.t = 1; }; w.postMessage = () => setTimeout(() => { if (!w.t) w.onmessage({ data: { t: 'done', F: new Float32Array(0), O: new Float32Array(0), n: 0, backend: 'wasm' } }); }, 5000); };
    while (!window.KTNotes || !window.KTAudio) await warte(20);
    KTNotes.extract = () => Array.from({ length: 40 }, (_, i) => ({ s: i * 0.5, e: i * 0.5 + 0.4, p: 40 + i % 5, a: 0.9 })); KTAudio.read = async () => ({ pcm: new Float32Array(441000), dur: 20 });
    const fremd = () => __kt.openFile(new File([new Uint8Array(1000)], 'Fremd.mp3', { type: 'audio/mpeg' }), true), lied = () => Object.keys(localStorage).filter((k) => /^kt:song:/.test(k)).map((k) => k.split(':')[3] + '=' + JSON.parse(localStorage[k]).n.length).join(' ');
    document.getElementById('bsp').click(); await warte(500); fremd(); for (let i = 0; i < 125 && !(__kt.S.notes.length && document.getElementById('busy').style.display !== 'flex'); i++) await warte(200); await warte(3500); const eins = __kt.S.file.name + ' ' + __kt.S.notes.length + ' | ' + lied();
    return eins;
  });
  melde(/^Fremd\.mp3 40 \| Fremd\.mp3=40$/.test(r), 'Import während das Beispiel lädt: jedes Stück behält seine Töne', r); await c.close();
}

/* Klare Noten: gleiche Taste gleichzeitig und überlappend, kein Sprung beim Anschlag; Namen in der Liste unterscheidbar */
async function klar(b) {
  const p = await seite(b, 384, 782, { frage: '?noten=1' }); await oeffne(p); await warte(p, () => { const M = window.KTStage3D && KTStage3D.dbgM(); return !!(M && M.note); });
  const h = await p.evaluate(() => {
    const N = __kt.S.notes, o = N[0], add = (p, s, e, h) => N.push(Object.assign({}, o, { p, s, e, h })); N.length = 0; document.querySelector('video').pause();
    add(60, 3, 3.5, 'L'); add(60, 3, 5, 'R'); add(64, 3, 5, 'R'); add(64, 4, 4.5, 'R'); add(67, 3, 3.08, 'R');
    const orig = KTStage3D.note, bild = (t) => { const L = []; KTStage3D.note = function (x, y, w, h) { L.push([Math.round(x), Math.round(h * 10) / 10, Math.round((y + h) * 10) / 10]); return orig.apply(this, arguments); }; __kt.stepAt(t, 0.016); KTStage3D.note = orig; return L.sort((a, b) => a[0] - b[0]); };
    return { vor: bild(2.98), bei: bild(3), nach: bild(4.2) };
  });
  const sp = (L) => L.map((x) => x[1]); melde(h.vor.length === 4 && h.bei.length === 4, 'gleiche Taste mit beiden Händen gibt einen Balken', JSON.stringify(h.vor.length + ',' + h.bei.length));
  melde(sp(h.vor).every((x, i) => Math.abs(x - sp(h.bei)[i]) < 2), 'kein Höhensprung beim Anschlag', sp(h.vor) + ' | ' + sp(h.bei)); melde(h.nach.length === 2, 'Überlappung: nur der neue Anschlag sichtbar', JSON.stringify(h.nach));
  await p.context().close();
}

(async () => {
  const b = await chromium.launch({ args: ['--no-sandbox', '--autoplay-policy=no-user-gesture-required', '--use-gl=swiftshader', '--enable-webgl', '--ignore-gpu-blocklist'] });
  const alle = (l) => Promise.all(l.map((f) => f().catch((e) => melde(false, 'Abbruch', e.message.split('\n')[0]))));
  const teile = { start: () => start(b), update: () => alle(['liste', 'ohne', 'alt'].map((a) => () => update(b, a))), ansicht: () => alle(GROESSEN.map((g) => () => ansicht(b, g))),
    noten: () => alle([0, 1].map((v) => () => noten(b, v))), klar: () => alle([() => klar(b), () => dazwischen(b)]) };
  for (const t of process.argv[3] ? process.argv[3].split(',') : Object.keys(teile)) await teile[t]();
  await b.close(); console.log(schlecht ? schlecht + ' Fehler' : 'alles gut'); process.exit(schlecht ? 1 : 0);
})();
