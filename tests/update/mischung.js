// Zwei Fassungen gemischt: startet die App trotzdem? Muss vor jeder Freigabe grün sein.
// Warum: Die sw.js bis 6.6.54 holt Skripte frisch aus dem Netz, die Seite selbst aber bis 10 Minuten lang aus dem Zwischenspeicher des Browsers
// (gemessen am 26.12.2026, tests/update/pruefen.js live). Dazu hält der Zwischenserver von GitHub Pages jede Datei einzeln bis 10 Minuten.
// Beim Umstieg kann also die alte Seite mit der neuen app.js starten oder umgekehrt. Regel: jedes neue Element und jedes neue Modul nur ansprechen, wenn es da ist.
//
// Aufruf: node tests/update/mischung.js [Ordner der neuen Fassung] [Git-Stand der alten Fassung]
//   Ordner     Standard ist das Repo, in dem dieses Skript liegt. Jeder andere Ordner mit index.html und app.js geht (zusammengeführter Stand, andere Arbeitskopie).
//   Git-Stand  Standard 3f5bd2f (Fassung 6.6.54, lief am 26.12.2026 live). Gelesen wird er aus dem Repo dieses Skripts, sonst aus dem Ordner.
//   MISCH_PORT stellt den Port um (Standard 8842). Rückgabe 1 bei Rot.
// Fälle: ganz (Gegenprobe ohne Mischung), alteSeite (alte index.html, alles andere neu), alteApp (neue index.html, alte app.js, alles andere neu).
// Je Fall: Start ohne Fehler, Ladebild weg, kein Startfehler-Bild, erstes Stück öffnet sich, Einstellungen gehen auf, zweiter Start. Dazu: die App holt die Seite
// bei einer Mischung höchstens einmal frisch und lädt nie im Kreis.
const { chromium } = require('playwright');
const http = require('http'), fs = require('fs'), path = require('path'), { execFileSync } = require('child_process');
const HIER = path.resolve(__dirname, '../..');
const args = process.argv.slice(2), NEU = path.resolve(args[0] || HIER), ALT = args[1] || '3f5bd2f';
const PORT = +(process.env.MISCH_PORT || 8842), BASIS = 'http://127.0.0.1:' + PORT + '/';
const MIME = { html: 'text/html; charset=utf-8', js: 'application/javascript; charset=utf-8', json: 'application/json; charset=utf-8', webmanifest: 'application/manifest+json', svg: 'image/svg+xml', wasm: 'application/wasm', bin: 'application/octet-stream', glb: 'model/gltf-binary', webp: 'image/webp', png: 'image/png', woff2: 'font/woff2', mp3: 'audio/mpeg', m4a: 'audio/mp4', mp4: 'video/mp4' };

function alt(p) {
  for (const repo of [HIER, NEU]) { try { return execFileSync('git', ['-C', repo, 'show', ALT + ':' + p], { maxBuffer: 2e8, stdio: ['ignore', 'pipe', 'ignore'] }); } catch (e) {} }
  return null;
}
function neu(p) { try { const f = path.join(NEU, p); if (!f.startsWith(NEU) || !fs.statSync(f).isFile()) return null; return fs.readFileSync(f); } catch (e) { return null; } }
const fassung = (b) => (/var VERSION = '([^']+)'/.exec(b ? b.toString('utf8') : '') || [])[1] || '';

let ersatz = {}, seiten = [];
const server = http.createServer((req, res) => {
  const u = new URL(req.url, BASIS); let p = decodeURIComponent(u.pathname).slice(1); if (p === '' || p.endsWith('/')) p += 'index.html';
  if (p === 'index.html' && req.method === 'GET') seiten.push(u.search);
  const b = p in ersatz ? ersatz[p] : neu(p);
  if (!b) { res.statusCode = 404; return res.end('404'); }
  res.setHeader('content-type', MIME[path.extname(p).slice(1).toLowerCase()] || 'application/octet-stream');
  res.setHeader('cache-control', 'no-store'); res.setHeader('content-length', b.length); res.end(req.method === 'HEAD' ? undefined : b);
});

let rot = 0;
function soll(was, ok, zeig) { if (!ok) rot++; console.log((ok ? '  ok   ' : '  ROT  ') + was + (zeig === undefined || (ok && zeig === '') ? '' : '   ' + (typeof zeig === 'string' ? zeig : JSON.stringify(zeig)))); }

async function fall(browser, name, text, ers, erwartet) {
  console.log('\n' + name + ': ' + text);
  ersatz = ers; seiten = [];
  const c = await browser.newContext({ viewport: { width: 384, height: 782 }, deviceScaleFactor: 1, isMobile: true, hasTouch: true, serviceWorkers: 'block', locale: 'de-DE' });
  await c.addInitScript(() => { try { localStorage.setItem('kt:onb', '1'); } catch (e) {} });
  const pg = await c.newPage(), err = [];
  pg.on('pageerror', e => err.push(String(e).slice(0, 220)));
  const steht = async (frist) => {
    const bis = Date.now() + frist; let z = null, ruhig = 0;
    while (Date.now() < bis) {
      z = await pg.evaluate(() => ({ lade: !!document.getElementById('splash'), fehler: !!(document.getElementById('sperr') && !document.getElementById('sperr').hidden), text: (document.getElementById('sperrmsg') || {}).textContent || '', ver: localStorage.getItem('kt:ver'), frisch: /frisch=/.test(location.search), merk: localStorage.getItem('kt:frisch') })).catch(() => null);
      if (z && (z.fehler || !z.lade)) { if (++ruhig >= 6) return z; } else ruhig = 0;   /* 6 mal in Folge ruhig: ein frisches Holen der Seite ist dann durch */
      await pg.waitForTimeout(250);
    }
    return z || {};
  };
  await pg.goto(BASIS + 'index.html', { waitUntil: 'commit' });
  let z = await steht(45000);
  soll('Start: Ladebild weg, kein Startfehler-Bild', !z.lade && !z.fehler, z.fehler ? z.text : z.lade ? 'Ladebild steht noch' : '');
  soll('läuft mit Fassung ' + erwartet.ver + ', keine Skriptfehler', z.ver === erwartet.ver && err.length === 0, { fassung: z.ver, fehler: err });
  soll('Seite ' + (erwartet.frisch ? 'höchstens einmal frisch geholt, nie im Kreis' : 'nicht noch einmal geholt') + ' (' + seiten.length + ' Seitenaufrufe)', erwartet.frisch ? seiten.length <= 2 : seiten.length === 1, seiten);
  if (erwartet.frisch) console.log('         ' + (seiten.length === 2 ? 'frisch geholt: ja, einmal' : 'frisch geholt: nein (diese Fassung der app.js prüft die Seite nicht)') + (z.merk ? ', gemerkt: ' + z.merk : ''));
  /* erstes Stück öffnen, kurz laufen lassen */
  err.length = 0;
  const offen = await pg.evaluate(() => { const k = document.querySelector('.bsp,.hero'); if (!k) return 'keine Kachel'; k.click(); return ''; }).catch(e => String(e));
  const noten = offen ? false : await pg.waitForFunction(() => window.__kt && !__kt.S.demo && __kt.S.vevents.length > 5, null, { timeout: 30000 }).then(() => true, () => false);
  await pg.waitForTimeout(2500);
  soll('erstes Stück öffnet sich, Noten da, keine Skriptfehler', noten && err.length === 0, { grund: offen, fehler: err });
  /* Einstellungen im Spiel und auf der Startseite */
  err.length = 0;
  const blatt = async (knopf) => pg.evaluate((k) => { const b = document.getElementById(k), s = document.getElementById('sheet'); if (!b || !s) return 'fehlt'; b.click(); return new Promise(ok => setTimeout(() => { const an = getComputedStyle(s).display !== 'none'; if (window.ktBack) ktBack(); ok(an ? 'offen' : 'zu'); }, 700)); }, knopf).catch(e => String(e));
  const b1 = await blatt('setbtn'); await pg.waitForTimeout(500);
  await pg.evaluate(() => { for (let i = 0; i < 4 && !document.body.classList.contains('home-on'); i++) if (window.ktBack) ktBack(); }).catch(() => {}); await pg.waitForTimeout(900);
  const b2 = await blatt('hset'); await pg.waitForTimeout(400);
  soll('Einstellungen gehen auf (im Spiel und auf der Startseite), keine Skriptfehler', b1 === 'offen' && b2 === 'offen' && err.length === 0, { spiel: b1, start: b2, fehler: err });
  /* zweiter Start in derselben Mischung */
  err.length = 0; seiten = [];
  await pg.goto(BASIS + 'index.html', { waitUntil: 'commit' }); z = await steht(45000);
  soll('zweiter Start: läuft, Seite nur einmal geholt', !z.lade && !z.fehler && err.length === 0 && seiten.length === 1, { fehler: err, text: z.text, seitenaufrufe: seiten });
  await c.close();
}

(async () => {
  const seiteNeu = neu('index.html'), appNeu = neu('app.js'), seiteAlt = alt('index.html'), appAlt = alt('app.js');
  if (!seiteNeu || !appNeu) { console.error('In ' + NEU + ' fehlt index.html oder app.js'); process.exit(1); }
  if (!seiteAlt || !appAlt) { console.error('Der Stand ' + ALT + ' ist weder in ' + HIER + ' noch in ' + NEU + ' zu lesen (git show ' + ALT + ':index.html)'); process.exit(1); }
  const vNeu = fassung(appNeu), vAlt = fassung(appAlt), nennt = (/<meta name="kt-fassung" content="([^"]*)">/.exec(seiteNeu.toString('utf8')) || [])[1];
  console.log('Neue Fassung: ' + NEU + ' (app.js ' + vNeu + ', Seite nennt ' + (nennt === undefined ? 'keine Fassung' : nennt) + ')   alte Fassung: ' + ALT + ' (' + vAlt + ')');
  soll('die neue Seite nennt dieselbe Fassung wie app.js (sonst holt jedes Gerät die Seite einmal unnötig frisch: python3 tests/sw_liste.py)', nennt === undefined || nennt === vNeu, nennt === undefined ? 'meta kt-fassung fehlt, die App prüft die Seite in diesem Stand nicht' : nennt + ' und ' + vNeu);
  await new Promise((ok, no) => server.on('error', no).listen(PORT, '127.0.0.1', ok));
  const browser = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist', '--autoplay-policy=no-user-gesture-required'] });
  try {
    await fall(browser, 'ganz', 'Gegenprobe, nichts gemischt', {}, { ver: vNeu, frisch: false });
    await fall(browser, 'alteSeite', 'index.html von ' + vAlt + ', app.js und alle Module neu', { 'index.html': seiteAlt }, { ver: vNeu, frisch: true });
    await fall(browser, 'alteApp', 'index.html neu, app.js von ' + vAlt + ', alle anderen Module neu', { 'app.js': appAlt }, { ver: vAlt, frisch: false });
  } catch (e) { rot++; console.log('  ROT  Abbruch: ' + String(e && e.stack || e).slice(0, 500)); }
  await browser.close(); server.close(); if (server.closeAllConnections) server.closeAllConnections();
  console.log('\n' + (rot ? 'ROT: ' + rot + ' Prüfzeilen' : 'Mischung: alles grün (3 Fälle)'));
  process.exit(rot ? 1 : 0);
})().catch(e => { console.error('FEHLER', e); process.exit(1); });
