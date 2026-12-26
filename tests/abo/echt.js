// Echter Durchgang durch die Gratis-Grenze in der Vorschau, mit drei eigenen Dateien und echter Analyse:
//   node tests/abo/echt.js <datei1> <datei2> <datei3> [Ausgabeordner] [plaetze|importe]
// 1. Import (Ankündigung 1 von 2), 2. Import (2 von 2), 3. Import (Kaufseite), eines löschen, 3. Import noch einmal.
// Dauert je nach Rechner einige Minuten (drei echte Analysen), darum über die Warteschlange für schwere Läufe starten.
// Die Dateien bringst du selbst mit (kurze eigene Videos oder Tonaufnahmen), im Repo liegt keine.
const fs = require('fs'), path = require('path'), os = require('os');
const { chromium } = require('playwright');
const { start } = require('./server.js');
const [d1, d2, d3, aus, weise] = process.argv.slice(2);
if (!d3) { console.log('Aufruf: node tests/abo/echt.js <datei1> <datei2> <datei3> [Ausgabeordner] [plaetze|importe]'); process.exit(2); }
const OUT = aus || path.join(os.tmpdir(), 'kt-abo-echt'); fs.mkdirSync(OUT, { recursive: true });
const IMPORTE = weise === 'importe';
let rot = 0; const ok = (n, b, x) => { if (!b) rot++; console.log((b ? 'ok    ' : 'FEHLT ') + n + (x !== undefined && !b ? '   | ' + JSON.stringify(x).slice(0, 300) : '')); };
const warte = (ms) => new Promise(r => setTimeout(r, ms));
const mime = (f) => /\.webm$/i.test(f) ? 'video/webm' : /\.(m4a|mp3|wav)$/i.test(f) ? 'audio/mp4' : 'video/mp4';

(async () => {
  const S = await start(0);
  const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist', '--autoplay-policy=no-user-gesture-required'] });
  const c = await b.newContext({ viewport: { width: 384, height: 782 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true, serviceWorkers: 'block', locale: 'de-DE' });
  await c.addInitScript(() => { if (!localStorage.getItem('__abo')) { localStorage.setItem('__abo', '1'); localStorage.setItem('kt:onb', '1'); } });
  const p = await c.newPage(); const errs = []; p.on('pageerror', e => errs.push(String(e).slice(0, 200)));
  await p.goto(S.url + (IMPORTE ? '/v-i' : '') + '/index.html?abo=vorschau', { waitUntil: 'load' });
  await p.waitForFunction(() => !!window.ktAbo && !!window.ktSheet, null, { timeout: 60000 }); await warte(800);
  const heim = async () => { for (let i = 0; i < 6; i++) { const r = await p.evaluate(() => window.ktBack()); await warte(250); if (!r) break; } };
  const eigene = () => p.evaluate(() => JSON.parse(localStorage.getItem('kt:lib') || '[]').filter(x => !/^(Sammlung|Beispiel) - /.test(x.id)).map(x => x.id));
  const waehle = async (f) => {
    await p.setInputFiles('#file', { name: path.basename(f), mimeType: mime(f), buffer: fs.readFileSync(f) }); await warte(900);
    return p.evaluate(() => ({ kauf: !document.getElementById('asheet').hidden, imp: !document.getElementById('isheet').hidden, sub: document.getElementById('asub').textContent, ank: document.getElementById('iabo') && !document.getElementById('iabo').hidden ? document.getElementById('iabo').textContent : '' }));
  };
  const importiere = async (f, n) => {
    await p.evaluate(() => document.getElementById('igo').click());
    const t0 = Date.now();
    while (Date.now() - t0 < 300000) { if ((await eigene()).some(id => id.indexOf(path.basename(f) + ':') === 0)) break; await warte(1500); }
    const da = (await eigene()).some(id => id.indexOf(path.basename(f) + ':') === 0);
    ok(n + '. Import fertig nach ' + Math.round((Date.now() - t0) / 1000) + ' s, steht in der Bibliothek', da, await eigene());
    await warte(1500); await heim();
  };
  let r = await waehle(d1); await p.screenshot({ path: path.join(OUT, '1-import-blatt-1-von-2.png') });
  ok('1. Import: Import-Blatt mit „Gratis-Video 1 von 2“ oder „Gratis-Import 1 von 2“', r.imp && !r.kauf && /^Gratis-(Video|Import) 1 von 2/.test(r.ank), r);
  await importiere(d1, 1);
  r = await waehle(d2); await p.screenshot({ path: path.join(OUT, '2-import-blatt-2-von-2.png') });
  ok('2. Import: „2 von 2“ mit Hinweis auf Premium danach', r.imp && !r.kauf && /^Gratis-(Video|Import) 2 von 2\. Für weitere/.test(r.ank), r);
  await importiere(d2, 2);
  r = await waehle(d3); await p.screenshot({ path: path.join(OUT, '3-kaufseite.png') });
  ok('3. Import: Kaufseite', r.kauf && !r.imp && /Deine 2 Gratis-Videos sind (belegt|aufgebraucht)/.test(r.sub), r);
  await p.evaluate(() => document.getElementById('ano').click()); await warte(300);
  const id2 = (await eigene()).filter(id => id.indexOf(path.basename(d2) + ':') === 0)[0];
  await p.evaluate(() => { const n = document.querySelector('#bnav [data-v="lib"], #bnav [data-go="lib"]'); if (n) n.click(); }); await warte(500);
  const offen = await p.evaluate((id) => { const m = [...document.querySelectorAll('.srow')].filter(x => decodeURIComponent(x.dataset.id || '') === id).map(x => x.querySelector('.more')).filter(Boolean)[0]; if (!m) return false; m.click(); return true; }, id2);
  if (offen) { await warte(400); await p.evaluate(() => document.querySelector('.smenu .dl').click()); await warte(400); await p.screenshot({ path: path.join(OUT, '4-loeschen-nachfrage.png') }); await p.evaluate(() => [...document.querySelectorAll('#cdlg button')].filter(x => x.id !== 'cno')[0].click()); await warte(600); }
  ok('Das zweite eigene Video ist gelöscht', offen && !(await eigene()).includes(id2), await eigene());
  r = await waehle(d3); await p.screenshot({ path: path.join(OUT, '5-nach-dem-loeschen.png') });
  if (IMPORTE) ok('Zählweise „importe“: nach dem Löschen bleibt der 3. Import gesperrt', r.kauf && !r.imp, r);
  else ok('Zählweise „plaetze“: nach dem Löschen ist wieder ein Platz frei', r.imp && !r.kauf && /2 von 2/.test(r.ank), r);
  ok('Der ganze Durchgang ohne Skriptfehler', !errs.length, errs);
  await b.close(); await S.zu();
  console.log((rot ? rot + ' Punkte rot' : 'alles grün') + '. Bilder: ' + OUT); process.exitCode = rot ? 1 : 0;
})().catch(e => { console.error('ABBRUCH', e); process.exit(2); });
