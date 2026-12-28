/* Bild gegen Ton messen (KTNotes.abgleich), 28.12.2026.
   node tests/erkennung/abgleich_messen.js <Ordner mit Noten aus KT_NOTEN> <Ordner mit Tönen der Ton-KI: <stück>.json = {notes:[[s,e,p,h,v,g]]}> [-v]
   Vergleicht je Video: Fehler (fehlend plus zu viel, Toleranz 0,05 s) nur aus dem Bild und nach dem Abgleich, dazu wie viele Töne „unsicher“ markiert sind
   und wie viele der übrigen Fehler man an einer Marke fände. */
'use strict';
const fs = require('fs'), path = require('path'), KT = require(path.join(__dirname, '..', '..', 'ktnotes.js')).KTNotes;
const [dV, dT, laut] = process.argv.slice(2), VOR = { schrift: 3 }, sum = {};
function fehler(N, W) {
  const c = [], a = new Set(), b = new Set();
  W.forEach((w, i) => N.forEach((n, j) => { const d = Math.abs(n.s - w[0]); if (n.p === w[2] && d <= 0.05) c.push([d, i, j]); }));
  c.sort((x, y) => x[0] - y[0]).forEach(([d, i, j]) => { if (a.has(i) || b.has(j)) return; a.add(i); b.add(j); });
  return { fehlt: W.filter((w, i) => !a.has(i)), viel: N.filter((n, j) => !b.has(j)) };
}
for (const f of fs.readdirSync(dV).filter(x => /__video-/.test(x)).sort()) {
  const [id, st] = f.replace('.json', '').split('__video-'), D = JSON.parse(fs.readFileSync(path.join(dV, f))), J = JSON.parse(fs.readFileSync(path.join(dT, id + '.json'))), T0 = J.notes, vor = VOR[st] || 0;
  const V = D.n.map(n => ({ s: n[0], e: n[1], p: n[2], h: n[3] || null, hc: n[4] })), T = T0.map(n => ({ s: n[0] + vor, e: n[1] + vor, p: n[2], v: n[4], g: n[5] })), B = D.full ? null : [D.lo, D.hi];
  T.nah = (J.nah || []).map(n => ({ s: n[0] + vor, p: n[1], g: n[2] }));
  if (V.length < 30) { console.log(f, 'zu wenige Blöcke'); continue; }
  const v0 = fehler(V, D.wahr), t0 = fehler(T.filter(n => !B || n.p >= B[0] && n.p <= B[1]), D.wahr), r = KT.abgleich(V.map(n => Object.assign({}, n)), T, B), innen = r.notes.filter(n => !B || n.p >= B[0] && n.p <= B[1]), v1 = fehler(innen, D.wahr);
  const mark = innen.filter(n => n.u), M = v1.viel.filter(n => n.u).length + v1.fehlt.filter(w => (r.zweifel || []).some(z => z.p === w[2] && Math.abs(z.s - w[0]) < 0.08)).length;
  const s = sum[st] = sum[st] || [0, 0, 0, 0, 0, 0, 0, 0]; [v0.fehlt.length, v0.viel.length, t0.fehlt.length, t0.viel.length, v1.fehlt.length, v1.viel.length, mark.length + (r.zweifel || []).length, M].forEach((x, i) => { s[i] += x; });
  if (laut) console.log(f.padEnd(38), 'Bild', v0.fehlt.length + '/' + v0.viel.length, 'Ton', t0.fehlt.length + '/' + t0.viel.length, 'beides', v1.fehlt.length + '/' + v1.viel.length, 'markiert', mark.length, 'davon Fehler', M, '| fehlt', v1.fehlt.slice(0, 6).map(w => w[0].toFixed(2) + ':' + w[2]).join(' '), '| zu viel', v1.viel.slice(0, 6).map(n => n.s.toFixed(2) + ':' + n.p + (n.u ? 'u' : '')).join(' '));
}
const G = [0, 0, 0, 0, 0, 0, 0, 0];
console.log('Stil'.padEnd(16), 'fehlt/zu viel   nur Bild   nur Ton   beides   markiert   Fehler mit Marke');
for (const k in sum) { const s = sum[k]; s.forEach((x, i) => { G[i] += x; }); console.log(k.padEnd(16), s[0] + '/' + s[1], ' ', s[2] + '/' + s[3], ' ', s[4] + '/' + s[5], ' ', s[6], ' ', s[7]); }
console.log('zusammen'.padEnd(16), G[0] + '/' + G[1] + ' = ' + (G[0] + G[1]), ' ', G[2] + '/' + G[3] + ' = ' + (G[2] + G[3]), ' ', G[4] + '/' + G[5] + ' = ' + (G[4] + G[5]), ' ', G[6], ' ', G[7]);
