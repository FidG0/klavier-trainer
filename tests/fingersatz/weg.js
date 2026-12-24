/* Wie weit die Hand für einen Fingersatz fahren muss (eingebaute Stücke). Hoch heißt: die gezeichnete Hand springt. */
const fs = require('fs'), path = require('path'); const w = {}; new Function('window', fs.readFileSync(path.join(__dirname, '../../songs.js'), 'utf8'))(w);
const X = [0, 0, 1.15, 2.05, 2.95, 4], WL = [.5, .79, 1.5, 1.79, 2.5, 3.5, 3.79, 4.5, 4.79, 5.5, 5.79, 6.5], u = p => 7 * Math.floor(p / 12) + WL[p % 12];
const T = []; w.KT_SONGS.forEach(s => ['R', 'L'].forEach(h => T.push({ id: s.id, h, n: s.n.filter(r => r[3] === h).map(r => ({ s: r[0], e: r[1], p: r[2] })) })));
module.exports = function (K, je, kurz) { let sum = 0, n = 0, Z = {}; T.forEach(t => { const N = K.rechne(kurz ? t.n.slice(0, kurz) : t.n, t.h), sd = t.h === 'R' ? 1 : -1, E = []; N.forEach(m => { const e = E[E.length - 1], a = u(m.p) - sd * X[m.hf]; if (e && m.s - e.s < .06) { e.a += a; e.n++; } else E.push({ s: m.s, a, n: 1 }); });
  let c = 0; for (let i = 1; i < E.length; i++) { const g = E[i].s - E[i - 1].s, d = Math.abs(E[i].a / E[i].n - E[i - 1].a / E[i - 1].n); c += Math.max(0, Math.min(40, d / Math.max(.08, g)) - 5); } sum += c; n += E.length; Z[t.id + ' ' + t.h] = +(c / E.length).toFixed(2); }); return je ? Z : sum / n; };
if (require.main === module) { const K = require('./kern.js')(); console.log(module.exports(K).toFixed(3), JSON.stringify(module.exports(K, true))); }
