// Hände beim Import messen, ohne Ton und ohne Browser (26.12.2026): richtige Töne hinein, Hände so, wie die App sie am Ende zeigt
// (assignHands, Hand-KI aus ktlr.js, fixHands, alles direkt aus dem App-Ordner), dann mit den Händen aus den Noten vergleichen.
// node tests/erkennung/hand_messen.js [App-Ordner] [--satz angesehen|zurueck|alle] [--datei set.json] [--pedal] [--stuecke] [--ohne-ki]
//   Stücke: beispiel/s-*.json (Mutopia, gemeinfrei, zwei Notensysteme) und songs.js. Jedes dritte Stück (nach Kennung) ist „zurueck“:
//   es wird beim Entwickeln nicht angesehen und erst am Ende gemessen. --pedal verlängert jeden Ton wie mit Pedal (so kommen Töne aus der Tonerkennung).
//   Fehlerarten je falschem Ton (aus den richtigen Händen bestimmt, die erste passende zählt):
//   kreuz   = die Hände liegen über Kreuz oder ineinander (ein Ton der anderen Hand liegt auf der falschen Seite, gleichzeitig oder bis 0,25 s daneben)
//   allein  = die andere Hand spielt 2 s davor und danach nichts
//   weit    = die eigene Hand greift oder springt in 0,3 s mehr als eine Oktave
//   mitte   = Ton zwischen g und g' (55 bis 67), wo beide Hände gleich gut hinkommen
//   Achtung: Die Hand-KI hat an Mutopia-Stücken gelernt, einzelne Beispielstücke können darunter sein. Für Regeln, die hier entwickelt werden, zählt der Satz „zurueck“.
const fs = require('fs'), path = require('path'), vm = require('vm');
const A = process.argv.slice(2), hat = (n) => A.includes('--' + n), wert = (n, d) => A.includes('--' + n) ? A[A.indexOf('--' + n) + 1] : d;
const appDir = A.find((a, i) => !a.startsWith('--') && (i === 0 || (A[i - 1] !== '--satz' && A[i - 1] !== '--datei'))) || path.join(__dirname, '..', '..'), SATZ = wert('satz', 'angesehen');
const appSrc = fs.readFileSync(path.join(appDir, 'app.js'), 'utf8');
function fnSrc(name) {
  const i = appSrc.indexOf('\nfunction ' + name + '('); if (i < 0) return '';
  let j = appSrc.indexOf('{', i), d = 0, k = j;
  for (; k < appSrc.length; k++) { const ch = appSrc[k]; if (ch === '{') d++; else if (ch === '}') { d--; if (!d) break; } }
  return appSrc.slice(i, k + 1);
}
const ctx = { console, Math, JSON, Float32Array, Float64Array, Int8Array, Uint8Array, Object, Array, Map, atob: (s) => Buffer.from(s, 'base64').toString('binary') };
vm.createContext(ctx);
vm.runInContext(fs.readFileSync(path.join(appDir, 'ktlr.js'), 'utf8').replace("typeof self !== 'undefined' ? self : this", 'this'), ctx);
vm.runInContext('var window = { KTHandKi: KTHandKi }, S = {};\n' + ['groupEvents', 'buildEvents', 'assignHands', 'splitHands', 'fixHands', 'handWeg'].map(fnSrc).join('\n'), ctx);
if (process.env.KT_WEG) vm.runInContext(fs.readFileSync(process.env.KT_WEG, 'utf8'), ctx);   /* nur zum Ausprobieren: Datei mit einer eigenen handWeg */
vm.runInContext(`function runHands(T, ki) {
  S = { demo: false, backend: 'bp', set: { sens: 50 }, notes: T.map(function (t) { return { s: t[0], e: t[1], p: t[2], a: 0.8 }; }) };
  S.notes.sort(function (a, b) { return a.s - b.s || a.p - b.p; });
  buildEvents(); S.notes.forEach(function (n) { n.h0 = ''; });
  assignHands();
  if (ki) { KTHandKi.assign(S.notes, 2); if (typeof handWeg === 'function' && !${hat('ohne-weg')}) handWeg(); }
  else { S.notes.forEach(function (n) { n.hv = n.h; }); splitHands(); }
  fixHands();
  return S.notes;
}`, ctx);

/* Stücke laden: [s, e, p, 'L'|'R'] */
const stuecke = [];
const bdir = path.join(appDir, 'beispiel');
fs.readdirSync(bdir).filter((f) => /^s-.*\.json$/.test(f)).sort().forEach((f) => { const j = JSON.parse(fs.readFileSync(path.join(bdir, f), 'utf8')); const n = j.n || j.s3; if (n) stuecke.push({ id: j.id + (j.n ? '' : '-s3'), n: n.map((n) => [n[0], n[1], n[2], n[3] ? 'R' : 'L']) }); });
global.window = global; require(path.join(appDir, 'songs.js'));
(global.KT_SONGS || []).forEach((s) => { if (!stuecke.some((x) => x.id === s.id)) stuecke.push({ id: s.id, n: s.n.map((n) => n.slice(0, 4)) }); });
/* --datei <set.json>: eigener Satz im Format von hand_ki.py noten ({Name: [[s, e, p, 'L'|'R', …], …]}), zum Beispiel die 53 Prüfstücke fremder Komponisten. Dann zählen alle Stücke der Datei */
if (wert('datei', '')) { stuecke.length = 0; const D = JSON.parse(fs.readFileSync(wert('datei'), 'utf8')); Object.keys(D).forEach((k) => stuecke.push({ id: k, n: D[k].map((n) => n.slice(0, 4)) })); }
const hash = (s) => { let h = 7; for (const c of s) h = (h * 31 + c.charCodeAt(0)) % 1000003; return h; };
const zurueck = (s) => hash(s.id) % 3 === 0;
const wahl = stuecke.filter((s) => s.n.some((n) => n[3] === 'L') && s.n.some((n) => n[3] === 'R')).filter((s) => wert('ids', '') ? wert('ids', '').split(',').includes(s.id) : SATZ === 'alle' || wert('datei', '') || (SATZ === 'zurueck') === zurueck(s));   /* --ids a,b,c: nur diese Stücke */

function art(T, i) {
  const [s, e, p, h] = T[i]; let kreuz = false, andere = false, lo = p, hi = p;
  for (let j = i - 1; j >= 0 && s - T[j][0] < 2.5; j--) pr(T[j]);
  for (let j = i + 1; j < T.length && T[j][0] - s < 2.5; j++) pr(T[j]);
  function pr(t) {
    const dt = Math.abs(t[0] - s), klingt = t[0] <= s + 0.02 && t[1] > s + 0.05;
    if (t[3] !== h) { if (dt < 2) andere = true; if ((dt < 0.25 || klingt) && (h === 'R' ? t[2] > p : t[2] < p)) kreuz = true; }
    else if (dt < 0.3) { lo = Math.min(lo, t[2]); hi = Math.max(hi, t[2]); }
  }
  return kreuz ? 'kreuz' : !andere ? 'allein' : hi - lo > 12 ? 'weit' : p >= 55 && p <= 67 ? 'mitte' : 'sonst';
}
const ARTEN = ['kreuz', 'allein', 'weit', 'mitte', 'sonst'], sum = { n: 0, f: 0 }, je = {}; ARTEN.forEach((a) => { je[a] = { n: 0, f: 0 }; });
const zeilen = []; let t0 = Date.now(), toene = 0;
for (const st of wahl) {
  let T = st.n.slice().sort((a, b) => a[0] - b[0] || a[2] - b[2]);
  if (hat('pedal')) T = T.map((t, i) => { let e = t[1] + 0.6; for (let j = i + 1; j < T.length && T[j][0] < e; j++) if (T[j][2] === t[2]) { e = Math.max(t[0] + 0.05, T[j][0] - 0.02); break; } return [t[0], e, t[2], t[3]]; });
  const D = ctx.runHands(T, !hat('ohne-ki')); toene += T.length;
  /* gleiche Reihenfolge: beide nach Beginn und Tonhöhe sortiert */
  let f = 0;
  T.forEach((t, i) => { const d = D[i]; if (d.p !== t[2] || Math.abs(d.s - t[0]) > 1e-6) throw new Error('Reihenfolge ' + st.id); const a = art(T, i), falsch = d.h !== t[3]; je[a].n++; sum.n++; if (falsch) { je[a].f++; sum.f++; f++; } });
  zeilen.push([st.id, T.length, f]);
}
const pz = (f, n) => n ? (100 * f / n).toFixed(1) + ' %' : '-';
console.log('Satz ' + SATZ + (hat('pedal') ? ' mit Pedal' : '') + (hat('ohne-ki') ? ' ohne Hand-KI' : '') + ': ' + wahl.length + ' Stücke, ' + sum.n + ' Töne, falsche Hand ' + sum.f + ' = ' + pz(sum.f, sum.n) + ' (richtig ' + (100 - 100 * sum.f / sum.n).toFixed(1) + ' %), ' + ((Date.now() - t0) / toene * 1000).toFixed(1) + ' ms je 1000 Töne');
console.log(ARTEN.map((a) => a + ' ' + je[a].f + '/' + je[a].n + ' (' + pz(je[a].f, je[a].n) + ', Anteil an allen Fehlern ' + pz(je[a].f, sum.f) + ')').join('\n'));
if (hat('stuecke')) { const q = zeilen.map((z) => z[2] / z[1]).sort((a, b) => a - b); console.log('je Stück falsch: Median ' + pz(q[q.length >> 1], 1) + ', schlechtestes ' + pz(q[q.length - 1], 1)); zeilen.sort((a, b) => b[2] / b[1] - a[2] / a[1]).slice(0, SATZ === 'zurueck' ? 0 : 12).forEach((z) => console.log('  ' + z[0] + ' ' + z[2] + '/' + z[1] + ' ' + pz(z[2], z[1]))); }
