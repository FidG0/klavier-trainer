/* Rechenzeit der Planung für ein Stück, ohne Browser: node tests/hand-3d/zeit.js <Ordner der App> [Stück]   (Rechenzeit des Kerns, bester von 7 Läufen; unter Last schwankt die Uhrzeit zu stark)
   Vergleich zweier Stände: abwechselnd aufrufen, je dreimal, kleinsten Wert nehmen. */
const fs = require('fs'), path = require('path'), R = path.resolve(process.argv[2]), id = process.argv[3] || 'minutenwalzer';
require(R + '/kthand3d.js'); const W = globalThis.KTHand3d;
const K = require(R + '/tests/fingersatz/kern.js')(null), SW = [1, 3, 6, 8, 10], bl = p => SW.includes(p % 12), wl = []; let w0 = 0; for (let p = 0; p < 128; p++) { wl[p] = bl(p) ? w0 - .29 : w0; if (!bl(p)) w0++; } const kU = p => wl[p] + (bl(p) ? 0 : .5);
const n = JSON.parse(fs.readFileSync(R + '/beispiel/s-' + id + '.json')).n; let mid = 0; n.forEach(q => mid += kU(q[2]) / n.length); let ms = 0, ub = 0, an = 0;
for (const h of [0, 1]) { const N = K.rechne(n.filter(q => q[3] === h).map(q => ({ s: q[0], e: q[1], p: q[2] })), h ? 'R' : 'L').filter(q => q.hf).map(q => ({ s: q.s, e: q.e, u: kU(q.p), bl: bl(q.p), f: q.hf - 1 })); if (N.length < 2) continue;
  let best = 1e9, P; for (let k = 0; k < 7; k++) { const t0 = process.cpuUsage().user; P = W.plan(N.map(x => ({ ...x })), h ? 1 : -1, mid, 7.6); best = Math.min(best, (process.cpuUsage().user - t0) / 1e3); } ms += best; P.F.forEach(L => L.forEach(c => { an++; if (c.ub) ub++; })); }
console.log(id, 'Töne', n.length, 'Planung beider Hände', ms.toFixed(0), 'ms (Rechenzeit des Kerns, bester von 7), Berührungen', an, 'davon Unter- oder Übersatz', ub);
