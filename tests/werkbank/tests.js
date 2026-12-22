// Alle Ablaufprüfungen gleichzeitig: node tests/werkbank/tests.js [Teil des Namens]. Eigener Server, freier Port, ohne Grafikarbeit.
// Schlägt ein Teil fehl, läuft er danach in Ruhe noch einmal: erst dann zählt er als Fehler (gleichzeitige Läufe können Zeitgrenzen reißen).
const { spawn } = require('child_process'), http = require('http'), fs = require('fs'), path = require('path');
const R = path.resolve(__dirname, '../..'), T = 'tests/technik-22-12/', F = 'tests/fehler-22-12/pruefen.js';
const APP = path.resolve(process.env.WB_APP || R);   // andere App-Fassung prüfen, zum Beispiel eine absichtlich kaputte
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
  ['Start ohne Netz', T + 'offline.js', [P], [/offline Start 1 \{ buehne: true, hand: true, noten: [1-9]\d* \} \[\]/]],
  ...['30,80,120', '160,200', '300,450'].map((n) => ['Einführung schnell ' + n, T + 'onbrace.js', [P, n], n.split(',').map((x) => new RegExp(` ${x}:2>3( |$)`, 'm'))]),
].filter((t) => !process.argv[2] || t[0].includes(process.argv[2]));
if (!L.length) { console.log('Keine Prüfung passt zu ' + process.argv[2]); process.exit(2); }
// lange Teile zuerst, sonst wartet am Ende alles auf einen einzigen
const LANG = ['ablauf warten', 'fehler ansicht', 'fehler klar', 'ablauf verweigert', 'funde sechsVerluste']; L.sort((x, y) => LANG.includes(y[0]) - LANG.includes(x[0]));
const ZUGLEICH = +process.env.WB_ZUGLEICH || 8;
const ART = { html: 'text/html', js: 'text/javascript', css: 'text/css', json: 'application/json', svg: 'image/svg+xml', png: 'image/png', webp: 'image/webp', woff2: 'font/woff2', wasm: 'application/wasm' };
const s = http.createServer((q, r) => { const p = path.join(APP, decodeURIComponent(q.url.split('?')[0]).replace(/\/$/, '/index.html')); fs.readFile(p.startsWith(APP + path.sep) ? p : '', (e, b) => { r.writeHead(e ? 404 : 200, { 'content-type': ART[p.split('.').pop()] || 'application/octet-stream', 'cache-control': 'no-cache' }); r.end(b); }); });
const laufend = new Set();
const lauf = ([name, skript, a, soll]) => new Promise((fertig) => {
  const t = Date.now(), k = spawn(process.execPath, ['-r', __dirname + '/schnell.js', path.join(R, skript), ...a.map((x) => x === P ? String(s.address().port) : x)], { cwd: ABLAGE }); let aus = ''; laufend.add(k);
  const ende = setTimeout(() => { aus += '\nFEHLER nach 80 s abgebrochen'; k.kill(); }, 80e3);
  k.stdout.on('data', (d) => { aus += d; }); k.stderr.on('data', (d) => { aus += d; });
  k.on('close', (rc) => { clearTimeout(ende); laufend.delete(k); fertig({ name, aus: aus.trim(), gut: rc === 0 && !/FEHLER/.test(aus) && soll.every((x) => x.test(aus.trim())), s: (Date.now() - t) / 1000 }); });
});
for (const x of ['SIGTERM', 'SIGINT']) process.on(x, () => { laufend.forEach((k) => k.kill()); process.exit(1); });
s.listen(0, '127.0.0.1', async () => {
  const t0 = Date.now(), erg = new Array(L.length), kaputt = () => erg.filter((e) => e && !e.gut).length > 5; let n = 0; // mehr als fünf rote: die App ist grundsätzlich kaputt, sofort aufhören
  await Promise.all(Array.from({ length: ZUGLEICH }, async () => { while (n < L.length) { const i = n++; erg[i] = kaputt() ? { name: L[i][0], aus: 'nicht mehr gestartet', s: 0 } : await lauf(L[i]); if (kaputt()) laufend.forEach((k) => k.kill()); } }));
  const rot = erg.filter((e) => !e.gut).length; // viele rote sind kein Zufall, dann lohnt der zweite Lauf nicht
  const nochmal = rot > 5 ? [] : L.map((_, i) => i).filter((i) => !erg[i].gut);
  await Promise.all([0, 1].map(async () => { while (nochmal.length) { const i = nochmal.shift(); erg[i] = { ...await lauf(L[i]), zweit: true }; } }));
  for (const e of erg) console.log(`${e.gut ? 'ok    ' : 'FEHLER'} ${e.name} (${e.s.toFixed(0)} s${e.zweit ? ', im zweiten Lauf' : ''})` + (e.gut && !process.argv[2] ? '' : '\n  ' + e.aus.split('\n').slice(0, 25).join('\n  ')));
  const f = erg.filter((e) => !e.gut).length; const w = erg.filter((e) => e.gut && e.zweit).map((e) => e.name); if (w.length) console.log('Erst im zweiten Lauf gut, bei Wiederholung nachsehen: ' + w.join('; '));
  console.log(`${L.length - f} von ${L.length} gut in ${((Date.now() - t0) / 1000).toFixed(0)} s`); process.exit(f ? 1 : 0);
});
