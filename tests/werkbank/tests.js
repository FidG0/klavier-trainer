// Alle Ablaufprüfungen gleichzeitig: node tests/werkbank/tests.js [Teil des Namens]. Eigener Server, freier Port, ohne Grafikarbeit.
// Schlägt ein Teil fehl, läuft er danach in Ruhe noch einmal: erst dann zählt er als Fehler (gleichzeitige Läufe können Zeitgrenzen reißen).
const { spawn } = require('child_process'), http = require('http'), fs = require('fs'), path = require('path');
const R = path.resolve(__dirname, '../..'), T = 'tests/technik-22-12/', F = 'tests/fehler-22-12/pruefen.js';
const APP = path.resolve(process.env.WB_APP || R);   // andere App-Fassung prüfen, zum Beispiel eine absichtlich kaputte
const NEU = process.argv.includes('--neu'), WAHL = process.argv.slice(2).find((x) => !x.startsWith('--'));
const ABLAGE = fs.mkdtempSync(path.join(require('os').tmpdir(), 'werkbank-tests-')); // manche Prüfungen legen Bilder ab, die gehören nicht ins Repo
/* Die Prüfskripte drucken nur Werte. Hier steht, was in der Ausgabe stehen muss: fehlt eine Zeile, ist die Prüfung rot. */
const P = '{port}', L = [
  ['funde tippErst', T + 'funde.js', [P, 'tippErst'], [/tippErst 1 .*offen: true \[\]/]],
  ['funde tippStart', T + 'funde.js', [P, 'tippStart'], [/tippStart 1 .*"home":true.*"liste":"block"\} \[\]/]],
  ['funde buehneEinmalWeg', T + 'funde.js', [P, 'buehneEinmalWeg'], [/da: true, ok: true, fail: false \} \[\]/]],
  ['funde buehneImmerWeg', T + 'funde.js', [P, 'buehneImmerWeg'], [/Versuche 4 \{ fail: true \} \[\]/]],
  ['funde handHaengt', T + 'funde.js', [P, 'handHaengt'], [/ok: false, alt: true \} \[\]/]],
  ['funde sechsVerluste', T + 'funde.js', [P, 'sechsVerluste'], [/\[true,true,false,false,false\] \[\]/]],   // nach dem dritten Verlust gibt die App die 3D-Bühne absichtlich auf
  ['ablauf verweigert', T + 'ablauf.js', [P, 'verweigert'], ['play', 'wait'].map((m) => new RegExp(`verweigert ${m} .*"laeuft":true.*"karte":true.*"home":false.*\\} \\[\\]`))],
  ['ablauf einzaehlen', T + 'ablauf.js', [P, 'einzaehlen'], [/"laeuft":false.*"mic":false.*"lernweg":true.*"cnt":"none"\} \[\]/]],
  ['ablauf warten', T + 'ablauf.js', [P, 'warten'], [/still 0 falsch 0 richtig 1,2,3,4,5,6,7,8 \[\]/]],
  ['ablauf einfuehrung', T + 'ablauf.js', [P, 'einfuehrung'], [/zwei: '2 \/ 4/, /r1: true/, /eins: '1 \/ 4/, /auf: true/, /zu: true\s*\} \[\]/]],
  ['ablauf offline', T + 'ablauf.js', [P, 'offline'], [/vpn: 'none', flug: 'flex', wieder: 'none' \} \[\]/]],
  ...['start', 'update', 'ansicht', 'noten', 'klar'].map((n) => ['fehler ' + n, F, [P, n], [/^alles gut$/m]]),
  ...['kaputt,null_', 'falsch,zahl', 'voll,gesperrt', 'ohneIdb,idbFehler', 'ohneWebgl', 'ohneAudio,glWeg'].map((n) => ['Speicher ' + n, T + 'robust.js', [P, APP, n], n.split(',').map((x) => new RegExp(`^${x} Start 1 Spiel .*\\|true\\|\\d+ Fehler 0`, 'm'))]),
  ['Bild gegen Ton', 'tests/erkennung/abgleich_pruefen.js', [], [/^alles gut$/m]],  ['Start ohne Netz', T + 'offline.js', [P], [/offline Start 1 \{ buehne: true, hand: true, noten: [1-9]\d* \} \[\]/]],
  ...['30,80,120', '160,200', '300,450'].map((n) => ['Einführung schnell ' + n, T + 'onbrace.js', [P, n], n.split(',').map((x) => new RegExp(` ${x}:2>3( |$)`, 'm'))]),
].filter((t) => !WAHL || t[0].includes(WAHL));
if (!L.length) { console.log('Keine Prüfung passt zu ' + WAHL); process.exit(2); }
/* Schon einmal grün mit genau diesem Inhalt? Dann nicht noch einmal. Versionszeilen zählen nicht mit, sie ändern keinen Ablauf. --neu erzwingt den Lauf. */
const MERK = path.join(require('os').tmpdir(), 'werkbank-gruen.json');
function inhalt() {
  const h = require('crypto').createHash('sha256').update(JSON.stringify([process.versions, require('playwright').chromium.executablePath()]));
  (function lauf(d, oben) {
    for (const e of fs.readdirSync(d, { withFileTypes: true }).sort((a, b) => a.name < b.name ? -1 : 1)) {
      if (e.name.startsWith('.') || (oben && /^(node_modules|android|docs)$/.test(e.name))) continue;
      const p = path.join(d, e.name); if (e.isDirectory()) { lauf(p); continue; } if (!e.isFile()) continue;
      let b = fs.readFileSync(p); if (oben && /^(app|sw)\.js$/.test(e.name)) b = b.toString('utf8').replace(/^var VERSION = '\d+\.\d+\.\d+';/m, '').replace(/^var V = 'kt-v\d+';/m, '').replace(/^var REV = (\{.*\});$/m, (z, j) => { try { JSON.parse(j); return ''; } catch (e) { return z; } }); // nur heile Zeilen, eine kaputte zählt
      h.update(path.relative(APP, p) + '\0').update(b);
    }
  })(APP, true);
  return h.digest('hex');
}
const ganz = !WAHL && APP === R, vorher = ganz ? inhalt() : '';
if (ganz && !NEU) { let m = {}; try { m = JSON.parse(fs.readFileSync(MERK, 'utf8')); } catch (e) { /* noch nichts gemerkt */ } if (m[vorher]) { console.log(`${L.length} von ${L.length} gut, gleicher Inhalt schon geprüft (${m[vorher]}). Mit --neu trotzdem`); process.exit(0); } }

// lange Teile zuerst, sonst wartet am Ende alles auf einen einzigen
const LANG = ['ablauf warten', 'fehler ansicht', 'fehler klar', 'ablauf verweigert', 'funde sechsVerluste']; L.sort((x, y) => LANG.includes(y[0]) - LANG.includes(x[0]));
const ART = { html: 'text/html', js: 'text/javascript', css: 'text/css', json: 'application/json', svg: 'image/svg+xml', png: 'image/png', webp: 'image/webp', woff2: 'font/woff2', wasm: 'application/wasm' };
const s = http.createServer((q, r) => { const p = path.join(APP, decodeURIComponent(q.url.split('?')[0]).replace(/\/$/, '/index.html')); fs.readFile(p.startsWith(APP + path.sep) ? p : '', (e, b) => { r.writeHead(e ? 404 : 200, { 'content-type': ART[p.split('.').pop()] || 'application/octet-stream', 'cache-control': 'no-cache' }); r.end(b); }); });
const laufend = new Set();
/* Wie viele zugleich, richtet sich nach dem, was der Rechner gerade übrig hat: feste 8 rissen Zeitgrenzen, sobald nebenher etwas lief. */
const zeiten = () => require('os').cpus().reduce((a, c) => [a[0] + c.times.idle, a[1] + Object.values(c.times).reduce((x, y) => x + y)], [0, 0]);
const platz = async () => { const v = zeiten(); await new Promise((r) => setTimeout(r, 700)); const n = zeiten(), frei = (n[0] - v[0]) / Math.max(1, n[1] - v[1]); return +process.env.WB_ZUGLEICH || (frei > 0.7 ? 8 : frei > 0.4 ? 5 : 3); };
const lauf = ([name, skript, a, soll]) => new Promise((fertig) => {
  const t = Date.now(), k = spawn(process.execPath, ['-r', __dirname + '/schnell.js', path.join(R, skript), ...a.map((x) => x === P ? String(s.address().port) : x)], { cwd: ABLAGE }); let aus = ''; laufend.add(k);
  const ende = setTimeout(() => { aus += '\nFEHLER nach 80 s abgebrochen'; k.kill(); }, 80e3);
  k.stdout.on('data', (d) => { aus += d; }); k.stderr.on('data', (d) => { aus += d; });
  k.on('close', (rc) => { clearTimeout(ende); laufend.delete(k); fertig({ name, aus: aus.trim(), gut: rc === 0 && !/FEHLER/.test(aus) && soll.every((x) => x.test(aus.trim())), s: (Date.now() - t) / 1000 }); });
});
for (const x of ['SIGTERM', 'SIGINT']) process.on(x, () => { laufend.forEach((k) => k.kill()); process.exit(1); });
s.listen(0, '127.0.0.1', async () => {
  const t0 = Date.now(), ZUGLEICH = await platz(), erg = new Array(L.length), kaputt = () => erg.filter((e) => e && !e.gut).length > 5; let n = 0; // mehr als fünf rote: die App ist grundsätzlich kaputt, sofort aufhören
  await Promise.all(Array.from({ length: ZUGLEICH }, async () => { while (n < L.length) { const i = n++; erg[i] = kaputt() ? { name: L[i][0], aus: 'nicht mehr gestartet', s: 0 } : await lauf(L[i]); if (kaputt()) laufend.forEach((k) => k.kill()); } }));
  const rot = erg.filter((e) => !e.gut).length; // viele rote sind kein Zufall, dann lohnt der zweite Lauf nicht
  const nochmal = rot > 5 ? [] : L.map((_, i) => i).filter((i) => !erg[i].gut);
  await Promise.all([0, 1].map(async () => { while (nochmal.length) { const i = nochmal.shift(); erg[i] = { ...await lauf(L[i]), zweit: true }; } }));
  for (const e of erg) console.log(`${e.gut ? 'ok    ' : 'FEHLER'} ${e.name} (${e.s.toFixed(0)} s${e.zweit ? ', im zweiten Lauf' : ''})` + (e.gut && !WAHL ? '' : '\n  ' + e.aus.split('\n').slice(0, 25).join('\n  ')));
  const f = erg.filter((e) => !e.gut).length; const w = erg.filter((e) => e.gut && e.zweit).map((e) => e.name); if (w.length) console.log('Erst im zweiten Lauf gut, bei Wiederholung nachsehen: ' + w.join('; '));
  console.log(`${L.length - f} von ${L.length} gut in ${((Date.now() - t0) / 1000).toFixed(0)} s, ${ZUGLEICH} zugleich`); if (ganz && !f && !w.length && inhalt() === vorher) { let m = {}; try { m = JSON.parse(fs.readFileSync(MERK, 'utf8')); } catch (e) { /* neu */ } m[vorher] = new Date().toLocaleString('de-DE', { timeZone: 'Europe/Berlin' }); fs.writeFileSync(MERK, JSON.stringify(Object.fromEntries(Object.entries(m).slice(-50)))); }
  process.exit(f ? 1 : 0);
});
