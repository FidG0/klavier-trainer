// Prüfung Umschalten: mit ?sprache=en starten, Lektion öffnen, zurück, Einstellungen, auf Deutsch wechseln und wieder auf Englisch
// (über die Zeile „Sprache“, die dafür nur in diesem Lauf sichtbar gemacht wird). Rot bei gemischten Texten oder Skriptfehlern.
//   node tests/sprache/umschalten.js [App-Ordner]
const { chromium } = require('playwright'), http = require('http'), fs = require('fs'), path = require('path');
const R = path.resolve(process.argv[2] || path.join(__dirname, '..', '..')), TYP = { '.js': 'text/javascript', '.html': 'text/html', '.json': 'application/json', '.webmanifest': 'application/json' };
const srv = http.createServer((q, a) => { const f = path.join(R, decodeURIComponent(q.url.split('?')[0]).replace(/\/$/, '/index.html')); if (!f.startsWith(R) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { a.statusCode = 404; a.end(); return; } a.setHeader('Content-Type', TYP[path.extname(f)] || 'application/octet-stream'); a.end(fs.readFileSync(f)); });
const DEUTSCH = /[äöüÄÖÜß]|\b(und|oder|nicht|dein|deine|Lektion|Einstellungen|Üben|Zurück|Weiter|Lieder|Fortschritt|Sprache)\b/;
const NAMEN = /Für Elise|Burgmüller|Träumerei|Pathétique|Deutsch|Prélude/g;
let rot = 0; const pr = (n, ok, x) => { if (!ok) rot++; console.log(ok ? 'ok    ' : 'FEHLER', n, ok || x === undefined ? '' : JSON.stringify(x)); };
srv.listen(0, async () => {
  const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const c = await b.newContext({ viewport: { width: 384, height: 782 }, serviceWorkers: 'block', locale: 'de-DE' }), pg = await c.newPage(), err = []; pg.on('pageerror', e => err.push(String(e)));
  await pg.addInitScript(() => { localStorage.setItem('kt:onb', '1'); localStorage.setItem('kt:bsp:tipps', '1'); });
  const bereit = async () => { await pg.waitForSelector('#splash', { state: 'detached', timeout: 90000 }); await pg.waitForTimeout(700); };
  const sichtbar = () => pg.evaluate(() => document.body.innerText.split('\n').map(s => s.trim()).filter(Boolean));
  const gemischt = async (n, sprache) => { const t = await sichtbar(); const x = sprache === 'en' ? t.filter(s => DEUTSCH.test(s.replace(NAMEN, ''))) : t.filter(s => /\b(the|your|Settings|Lesson|Songs|Progress|Practice)\b/.test(s)); pr(n + ': alles ' + (sprache === 'en' ? 'Englisch' : 'Deutsch'), !x.length && t.length > 0, x.slice(0, 5)); };
  const einst = async () => { await pg.evaluate(() => { document.getElementById('rowSprache').style.display = ''; if (document.getElementById('sheet').style.display !== 'block') document.getElementById('setbtn').click(); }); await pg.waitForTimeout(600); };
  const zurueck = () => pg.evaluate(() => { for (let i = 0; i < 8; i++) if (!window.ktBack || !ktBack()) break; });
  const wechsel = async l => { await Promise.all([pg.waitForNavigation(), pg.selectOption('#sSprache', l, { force: true })]); await bereit(); };
  try {
    await pg.goto('http://localhost:' + srv.address().port + '/index.html?sprache=en'); await bereit(); await gemischt('Start', 'en');
    await pg.evaluate(() => KTLektion.oeffnen(1)); await pg.waitForSelector('#lkarte', { timeout: 30000 }); await pg.waitForTimeout(600); await gemischt('Lektion', 'en');
    await zurueck(); await pg.waitForTimeout(1200); await gemischt('zurück', 'en');
    await einst(); await gemischt('Einstellungen', 'en');
    await wechsel('de'); await gemischt('nach dem Wechsel', 'de'); pr('Adresse ohne ?sprache, Wahl gespeichert', !/sprache=en/.test(pg.url()) && await pg.evaluate(() => localStorage.getItem('kt:sprache')) === 'de', pg.url());
    await einst(); await gemischt('Einstellungen nach dem Wechsel', 'de');
    await wechsel('en'); await gemischt('zurück auf Englisch', 'en');
    await pg.reload(); await bereit(); await gemischt('nach Neuladen ohne Adresse', 'en');
    pr('keine Skriptfehler', !err.length, err);
  } catch (e) { pr('Ablauf', false, String(e).slice(0, 400)); }
  console.log(rot ? rot + ' Fehler' : 'alles gut'); await b.close(); srv.close(); process.exitCode = rot ? 1 : 0;
});
