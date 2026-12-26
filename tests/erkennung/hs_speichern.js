// Sicherheit der Hand je Ton (n.hs) übersteht Speichern und Laden, alte Stücke ohne den Wert laden weiter (26.12.2026).
// node tests/erkennung/hs_speichern.js [App-Ordner]     Holt saveSong und loadSong direkt aus app.js, kein Browser nötig.
const fs = require('fs'), path = require('path'), R = path.resolve(process.argv[2] || path.join(__dirname, '../..')), app = fs.readFileSync(R + '/app.js', 'utf8');
const teil = (von, bis) => { const i = app.indexOf(von), j = app.indexOf(bis, i); if (i < 0 || j < 0) throw new Error('app.js: ' + von + ' nicht gefunden'); return app.slice(i, j); };
const mem = {}, localStorage = { setItem: (k, v) => { mem[k] = v; }, getItem: (k) => (k in mem ? mem[k] : null) };
let S = { key: 'kt:test', notes: [{ s: 0, e: 0.5, p: 60, a: 0.9, h: 'R', f: null, hx: false, hs: 2.345 }, { s: 0.5, e: 1, p: 48, a: 0.8, h: 'L', f: 3, hx: true, hs: -0.04 }, { s: 1, e: 1.5, p: 55, a: 0.7, h: 'L', f: null, hx: false }], A: null, B: null, songId: 'x' };
const P = null, PRESET_OLD_N = {}, PRESET_REV = {}, heroPurge = () => false, isQuota = () => false, storeFull = () => {};
eval(teil('function saveSong()', 'function heroPurge(') + teil('function loadSong()', '\n}\n') + '\n}');
let rot = 0; const ok = (b, was) => { console.log((b ? 'ok   ' : 'ROT  ') + was); if (!b) rot++; };
saveSong(); const roh = JSON.parse(mem['kt:test']);
ok(roh.n[0].length === 8 && roh.n[0][7] === 2.3, 'gespeichert als achter Wert, eine Nachkommastelle');
ok(roh.n[2].length === 7, 'Ton ohne Sicherheit bleibt bei sieben Werten');
S.notes = []; ok(loadSong() === true && S.notes[0].hs === 2.3 && S.notes[1].hs === -0, 'nach dem Laden wieder da (' + S.notes.map((n) => n.hs).join(' / ') + ')');
ok(S.notes[2].hs === undefined && S.notes[1].f === 3 && S.notes[1].hx === true, 'übrige Felder unverändert');
mem['kt:test'] = JSON.stringify({ v: 2, n: [[0, 0.5, 60, 0.9, 'R', null, 0], [0.5, 1, 48, 0.8, 'L', 3, 1]], A: null, B: null });
S.notes = []; ok(loadSong() === true && S.notes.length === 2 && S.notes[0].hs === undefined && S.notes[1].h === 'L', 'altes Stück mit sieben Werten lädt wie bisher');
process.exit(rot ? 1 : 0);
