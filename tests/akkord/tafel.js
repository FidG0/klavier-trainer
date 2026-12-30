/* Tabelle richtig, ausgelassen, falsch für die Akkordnamen: node tests/akkord/tafel.js [--alles]   (30.12.2026) */
'use strict';
const fs = require('fs'), path = require('path'), W = require('./wahr.js');
function tafel(A, alles) {
  const R = [], sum = { n: 0, ri: 0, aus: 0, fa: 0 };
  for (const st in W) {
    const D = JSON.parse(fs.readFileSync(path.join(__dirname, '../../beispiel/s-' + st + '.json'), 'utf8')), N = (D.n || D.s3).map(r => ({ s: r[0], e: r[1], p: r[2], h: r[3] ? 'R' : 'L', a: r[4] })), E = A.rechne(N), z = { st, n: 0, ri: 0, aus: 0, fa: 0, bass: 0, f: [] };
    const da = (t0, d) => { let best = null, m = 0; for (const a of E.A) { const o = Math.min(a.e, t0 + d) - Math.max(a.s, t0); if (o > m) { m = o; best = a; } } return m >= d * 0.4 ? A.text(best) : '-'; };
    for (const [von, d, L] of W[st]) L.split('|').forEach((w, i) => {
      const t = von + i * d, g = da(t, d), ok = w.split(','); z.n++;
      if (ok.includes(g)) z.ri++; else if (g === '-') { z.aus++; if (alles) z.f.push(t.toFixed(1) + ' ausgelassen ' + w); } else { if (ok.some(x => x.split('/')[0] === g.split('/')[0])) z.bass++; z.fa++; z.f.push(t.toFixed(1) + ' ' + g + ' statt ' + w); }
    });
    for (const k in sum) sum[k] += z[k]; R.push(z);
  }
  return { R, sum };
}
module.exports = tafel;
if (require.main === module) { const { R, sum } = tafel(require('../../ktakkord.js'), process.argv.includes('--alles')); for (const z of R) console.log(z.st.padEnd(17), 'Abschnitte', z.n, 'richtig', z.ri, 'ausgelassen', z.aus, 'falsch', z.fa, '(nur Bass ' + z.bass + ')', z.f.join('; ')); console.log('zusammen', sum); }
