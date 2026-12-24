// Kandidaten der Klavier-KI mit Merkmalen und richtig oder falsch, zum Lernen des Sortier-Netzes (sortier_ki.py).
// node sortier_kandidaten.js <rohordner> <wahrheitsordner> <aus.json>
const fs = require('fs'), path = require('path'); global.window = global; global.self = global; require('../../ktnotes.js');
const [roh, wahr, aus] = process.argv.slice(2), dec = (b) => { const u = Buffer.from(b, 'base64'); return new Float32Array(u.buffer.slice(u.byteOffset, u.byteOffset + u.length)); };
fs.writeFileSync(aus, JSON.stringify(fs.readdirSync(roh).map((f) => {
  const r = JSON.parse(fs.readFileSync(path.join(roh, f))), T = JSON.parse(fs.readFileSync(path.join(wahr, f.replace('.json', '').split('__')[0] + '.json'))), raw = { F: dec(r.F), O: dec(r.O), n: r.n };
  const K = KTNotes.extractKi(raw, 0.08).map((c) => ({ s: c.s, p: c.p, m: KTNotes.merkmale(raw, c) })), paare = [], ut = new Set(), uk = new Set();
  T.forEach((t, i) => K.forEach((k, j) => { const d = Math.abs(k.s - t[0]); if (k.p === t[2] && d <= 0.05) paare.push([d, i, j]); }));
  paare.sort((a, b) => a[0] - b[0]).forEach(([, i, j]) => { if (!ut.has(i) && !uk.has(j)) { ut.add(i); uk.add(j); K[j].y = 1; } });
  return { f, n: T.length, K };
})));
