// Ton-Weg messen: KI-Rohdaten (aus ton_roh.js) mit der Nachbearbeitung der App auswerten und mit der Wahrheit vergleichen.
// node ton_messen.js <rohordner> <wahrheitsordner> [appOrdner] [--detail]
// Nachbearbeitung und Handzuordnung kommen 1:1 aus app.js und ktnotes.js des angegebenen App-Ordners.
const fs = require('fs'), path = require('path'), vm = require('vm');
const [rohDir, wahrDir, appDir0] = process.argv.slice(2).filter(a => !a.startsWith('--'));
const appDir = appDir0 || path.join(__dirname, '..', '..'), DETAIL = process.argv.includes('--detail');
const appSrc = fs.readFileSync(path.join(appDir, 'app.js'), 'utf8');
function fnSrc(name) {
  const i = appSrc.indexOf('\nfunction ' + name + '('); if (i < 0) return '';
  let j = appSrc.indexOf('{', i), d = 0, k = j;
  for (; k < appSrc.length; k++) { const ch = appSrc[k]; if (ch === '{') d++; else if (ch === '}') { d--; if (!d) break; } }
  return appSrc.slice(i, k + 1);
}
const NAMES = ['sensTh', 'dedupe', 'buildFromRaw', 'cleanNotes', 'groupEvents', 'buildEvents', 'assignHands', 'splitHands', 'fixHands', 'handsFinal'];
const ctx = { console, Math, JSON, Float32Array, Float64Array, Uint8Array, Object, Array };
vm.createContext(ctx);
vm.runInContext(fs.readFileSync(path.join(appDir, 'ktnotes.js'), 'utf8').replace(/typeof self !== 'undefined' \? self : this/, 'this'), ctx);
const extra = (appSrc.match(/\nvar BP_POST = [^\n]*/) || [''])[0];
vm.runInContext('var window = { KTNotes: KTNotes }; var SORT24 = ' + (process.env.KT_SORT !== '0') + ', S = {}, ERK_VER = { v: 0, t: 0 }; function finishNotes(){} function saveSong(){}' + extra + '\n' + NAMES.map(fnSrc).join('\n'), ctx);
/* gleiche Hand-Schritte wie finishNotes */
vm.runInContext(`function runApp(raw, backend, sens) {
  S = { raw: raw, demo: false, backend: backend, set: { sens: sens }, notes: [] };
  buildFromRaw();
  S.notes.sort(function (a, b) { return a.s - b.s || a.p - b.p; });
  buildEvents();
  S.notes.forEach(function (n) { if (n.h0 === undefined) n.h0 = n.h || ''; });
  var noHint = !S.notes.some(function (n) { return n.h0; });
  assignHands(); if (noHint) S.notes.forEach(function (n) { n.hv = n.h; }); splitHands(); fixHands();
  return S.notes;
}
function runHands(T, backend) {
  S = { demo: false, backend: backend, set: { sens: 50 }, notes: T.map(function (t) { return { s: t[0], e: t[1], p: t[2], a: 0.8 }; }) };
  S.notes.sort(function (a, b) { return a.s - b.s || a.p - b.p; });
  buildEvents(); S.notes.forEach(function (n) { n.h0 = ''; });
  assignHands(); S.notes.forEach(function (n) { n.hv = n.h; }); splitHands(); fixHands();
  return S.notes;
}`, ctx);

function dec(b64) { const buf = Buffer.from(b64, 'base64'); return new Float32Array(buf.buffer, buf.byteOffset, buf.byteLength / 4); }
function match(T, D, tol) {
  /* je Tonhöhe: Paare nach kleinstem Zeitabstand, höchstens ein Treffer je Ton */
  const pairs = [];
  T.forEach((t, i) => D.forEach((d, j) => { if (d.p === t[2] && Math.abs(d.s - t[0]) <= tol) pairs.push([Math.abs(d.s - t[0]), i, j]); }));
  pairs.sort((a, b) => a[0] - b[0]);
  const ut = new Set(), ud = new Set(), M = [];
  pairs.forEach(([dt, i, j]) => { if (!ut.has(i) && !ud.has(j)) { ut.add(i); ud.add(j); M.push([i, j]); } });
  return { M, ut, ud };
}
function evalOne(T, D) {
  const { M, ut, ud } = match(T, D, 0.05);
  const tp = M.length, P = tp / Math.max(1, D.length), R = tp / Math.max(1, T.length), F = 2 * P * R / Math.max(1e-9, P + R);
  let hand = 0; M.forEach(([i, j]) => { if (T[i][3] === D[j].h) hand++; });
  /* Fehlerarten */
  const fp = D.map((d, j) => j).filter(j => !ud.has(j)), fn = T.map((t, i) => i).filter(i => !ut.has(i));
  const kind = { oktave: 0, halbton: 0, doppelt: 0, zeit: 0, sonst: 0 };
  fp.forEach(j => {
    const d = D[j];
    if (T.some(t => t[2] === d.p && Math.abs(t[0] - d.s) <= 0.2)) kind.zeit++;
    else if (T.some(t => t[2] === d.p && d.s > t[0] && d.s <= t[1] + 0.1)) kind.doppelt++;
    else if (T.some(t => Math.abs(t[2] - d.p) % 12 === 0 && t[2] !== d.p && d.s >= t[0] - 0.05 && d.s <= t[1])) kind.oktave++;
    else if (T.some(t => Math.abs(t[2] - d.p) <= 2 && t[2] !== d.p && Math.abs(t[0] - d.s) <= 0.05)) kind.halbton++;
    else kind.sonst++;
  });
  const dts = M.map(([i, j]) => D[j].s - T[i][0]).sort((a, b) => a - b);
  /* verpasste Töne nach Stärke */
  const fnLeise = fn.filter(i => T[i][4] < 0.5).length;
  /* Ende-Genauigkeit: Abweichung der Tonlänge */
  const offOK = M.filter(([i, j]) => Math.abs(D[j].e - T[i][1]) <= Math.max(0.05, 0.2 * (T[i][1] - T[i][0]))).length;
  return { n: T.length, d: D.length, tp, P, R, F, hand: hand / Math.max(1, tp), fp: fp.length, fn: fn.length, fnLeise, kind, dtMed: dts.length ? dts[dts.length >> 1] : 0, off: offOK / Math.max(1, tp), fnList: fn.map(i => T[i]), fpList: fp.map(j => D[j]) };
}
const files = fs.readdirSync(rohDir).filter(f => f.endsWith('.json')).sort();
const rows = []; let sum = { F: 0, hand: 0, n: 0, P: 0, R: 0, off: 0 };
files.forEach(f => {
  const r = JSON.parse(fs.readFileSync(path.join(rohDir, f)));
  const id = f.split('__')[0], T = JSON.parse(fs.readFileSync(path.join(wahrDir, id + '.json')));
  if (!r.F) { console.log(f, 'keine Rohdaten'); return; }
  const raw = { F: dec(r.F), O: dec(r.O), n: r.n, ki: r.ki || 0, backend: r.backend };
  const D = ctx.runApp(raw, r.backend, 50);
  const e = evalOne(T, D);
  /* Gegenprobe: in der App angezeigte Töne */
  const app = (r.notes || []).map(x => ({ s: x[0], e: x[1], p: x[2], h: x[3] })), ea = evalOne(T, app);
  rows.push([f.replace('.json', ''), e, ea]);
  sum.F += e.F; sum.hand += e.hand; sum.P += e.P; sum.R += e.R; sum.off += e.off; sum.n++;
});
const pc = x => (100 * x).toFixed(1).padStart(5);
/* Handzuordnung allein: mit den richtigen Tönen gefüttert (trennt Erkennungs- von Handfehlern) */
const hrow = [];
fs.readdirSync(wahrDir).filter(f => f.endsWith('.json')).sort().forEach(f => {
  const T = JSON.parse(fs.readFileSync(path.join(wahrDir, f))); if (!Array.isArray(T)) return;
  const D = ctx.runHands(T, 'wasm');
  const key = n => n.s.toFixed(4) + ':' + n.p, hm = {}; D.forEach(n => { hm[key(n)] = n.h; });
  const ok = T.filter(t => hm[t[0].toFixed(4) + ':' + t[2]] === t[3]).length; hrow.push([f.replace('.json', ''), ok / T.length]);
});
console.log('Hand auf richtigen Tönen:', hrow.map(([f, x]) => f + ' ' + (100 * x).toFixed(1)).join(', '), '| Mittel', (100 * hrow.reduce((a, r) => a + r[1], 0) / hrow.length).toFixed(1));
console.log('Datei'.padEnd(30), '  F1  Präz Treff  Hand Ende | wahr erk | fehlt(leise) zuviel: dopp okt halb zeit sonst | Versatz ms | App-F1');
rows.forEach(([f, e, ea]) => console.log(f.padEnd(30), pc(e.F), pc(e.P), pc(e.R), pc(e.hand), pc(e.off), '|', String(e.n).padStart(4), String(e.d).padStart(4), '|', String(e.fn).padStart(4) + '(' + e.fnLeise + ')', '      ', [e.kind.doppelt, e.kind.oktave, e.kind.halbton, e.kind.zeit, e.kind.sonst].map(x => String(x).padStart(4)).join(' '), '|', (1000 * e.dtMed).toFixed(0).padStart(5), '|', pc(ea.F)));
console.log('Mittel'.padEnd(30), pc(sum.F / sum.n), pc(sum.P / sum.n), pc(sum.R / sum.n), pc(sum.hand / sum.n), pc(sum.off / sum.n));
if (DETAIL) rows.forEach(([f, e]) => { console.log('\n##', f, 'fehlt:', JSON.stringify(e.fnList.slice(0, 25).map(t => [+t[0].toFixed(2), t[2], t[3], t[4]]))); console.log('   zuviel:', JSON.stringify(e.fpList.slice(0, 25).map(d => [+d.s.toFixed(2), d.p, d.h, +(d.a || 0).toFixed(2)]))); });
