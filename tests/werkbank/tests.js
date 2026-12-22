// Alle Ablaufprüfungen gleichzeitig: node tests/werkbank/tests.js [Teil des Namens]. Eigener Server, freier Port, ohne Grafikarbeit.
// Schlägt ein Teil fehl, läuft er danach noch einmal allein: erst dann zählt er als Fehler (gleichzeitige Läufe können Zeitgrenzen reißen).
const { spawn } = require('child_process'), http = require('http'), fs = require('fs'), path = require('path');
const R = path.resolve(__dirname, '../..'), T = 'tests/technik-22-12/', F = 'tests/fehler-22-12/pruefen.js';
const P = '{port}', L = [
  ...['tippStart,tippErst', 'buehneEinmalWeg', 'buehneImmerWeg', 'handHaengt', 'sechsVerluste'].map((n) => ['funde ' + n, T + 'funde.js', P, n]),
  ...['verweigert', 'einzaehlen', 'warten', 'einfuehrung', 'offline'].map((n) => ['ablauf ' + n, T + 'ablauf.js', P, n]),
  ...['start', 'update', 'ansicht', 'noten', 'klar'].map((n) => ['fehler ' + n, F, P, n]),
  ...['kaputt,null_', 'falsch,zahl', 'voll,gesperrt', 'ohneIdb,idbFehler', 'ohneWebgl', 'ohneAudio,glWeg'].map((n) => ['Speicher ' + n, T + 'robust.js', P, R, n]),
  ['Start ohne Netz', T + 'offline.js', P], ...['30,80,120', '160,200', '300,450'].map((n) => ['Einführung schnell ' + n, T + 'onbrace.js', P, n]),
].filter((t) => !process.argv[2] || t[0].includes(process.argv[2]));
// lange Teile zuerst, sonst wartet am Ende alles auf einen einzigen
const LANG = ['ablauf warten', 'fehler ansicht', 'fehler klar', 'ablauf verweigert', 'funde sechsVerluste']; L.sort((x, y) => LANG.includes(y[0]) - LANG.includes(x[0]));
const ZUGLEICH = +process.env.WB_ZUGLEICH || 10, SCHLECHT = /FEHLER|Error|Abbruch|Zeit abgelaufen|Speicher .*Start 0|Fehler [1-9]|Start false/;
const ART = { html: 'text/html', js: 'text/javascript', css: 'text/css', json: 'application/json', svg: 'image/svg+xml', png: 'image/png', webp: 'image/webp', woff2: 'font/woff2', wasm: 'application/wasm' };
const s = http.createServer((q, r) => { const p = path.join(R, decodeURIComponent(q.url.split('?')[0]).replace(/\/$/, '/index.html')); fs.readFile(p.startsWith(R + path.sep) ? p : '', (e, b) => { r.writeHead(e ? 404 : 200, { 'content-type': ART[p.split('.').pop()] || 'application/octet-stream', 'cache-control': 'no-cache' }); r.end(b); }); });
const lauf = ([name, ...a]) => new Promise((fertig) => {
  const t = Date.now(), k = spawn(process.execPath, ['-r', __dirname + '/schnell.js', ...a.map((x) => x === P ? String(s.address().port) : x)], { cwd: R }); let aus = '';
  const ende = setTimeout(() => { aus += '\nFEHLER nach 120 s abgebrochen'; k.kill(); }, 120e3);
  k.stdout.on('data', (d) => { aus += d; }); k.stderr.on('data', (d) => { aus += d; });
  k.on('close', (rc) => { clearTimeout(ende); fertig({ name, aus: aus.trim(), gut: rc === 0 && !SCHLECHT.test(aus) && !!aus.trim(), s: (Date.now() - t) / 1000 }); });
});
s.listen(0, async () => {
  const t0 = Date.now(), erg = new Array(L.length); let n = 0;
  await Promise.all(Array.from({ length: ZUGLEICH }, async () => { while (n < L.length) { const i = n++; erg[i] = await lauf(L[i]); } }));
  for (let i = 0; i < L.length; i++) if (!erg[i].gut) { const e = await lauf(L[i]); erg[i] = { ...e, zweit: true }; }
  for (const e of erg) console.log(`${e.gut ? 'ok    ' : 'FEHLER'} ${e.name} (${e.s.toFixed(0)} s${e.zweit ? ', im zweiten Lauf allein' : ''})` + (e.gut && !process.argv[2] ? '' : '\n  ' + e.aus.split('\n').slice(0, 25).join('\n  ')));
  const f = erg.filter((e) => !e.gut).length; console.log(`${L.length - f} von ${L.length} gut in ${((Date.now() - t0) / 1000).toFixed(0)} s`); process.exit(f ? 1 : 0);
});
