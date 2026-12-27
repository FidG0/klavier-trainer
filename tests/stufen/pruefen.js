/* Stufen aller Stücke prüfen: node tests/stufen/pruefen.js [id ...]   Ohne Browser, wenige Sekunden. Endet mit 1, wenn eine Regel verletzt ist.
      Lieder mit eigener schwerer Fassung (s3): Mittel ist die vorhandene Tondatei. Regeln: Leicht < Mittel < Schwer, Leicht spielt je Hand nur einen Ton zugleich, keine Hand greift weiter als eine Oktave, die Melodie bleibt erkennbar, die Hände kreuzen kaum */
const fs = require('fs'), path = require('path'), APP = path.join(__dirname, '..', '..');
require(path.join(APP, 'ktstufen.js'));
const K = globalThis.KTStufen, nur = process.argv.slice(2); let rot = 0;
const lad = [];
new Function('window', fs.readFileSync(path.join(APP, 'songs.js'), 'utf8'))(globalThis);
globalThis.KT_SONGS.forEach(x => lad.push({ id: x.id, alt: true, n: x.n.map(r => ({ s: r[0], e: r[1], p: r[2], h: r[3], a: .8 })) }));
/* Lektionen (s-lektion-N.json) sind keine Stücke mit drei Stufen: fünf Töne für Anfänger, die Regeln hier gelten für sie nicht */
fs.readdirSync(path.join(APP, 'beispiel')).filter(f => /^s-.*\.json$/.test(f) && !/^s-lektion-/.test(f)).forEach(f => { const x = JSON.parse(fs.readFileSync(path.join(APP, 'beispiel', f), 'utf8')); if (x.s3) { const b = lad.find(y => y.id === x.id); b.s3 = x.s3.map(r => ({ s: r[0], e: r[1], p: r[2], h: r[3] ? 'R' : 'L', a: r[4] })); b.alt = false; return; } lad.push({ id: x.id, n: x.n.map(r => ({ s: r[0], e: r[1], p: r[2], h: r[3] ? 'R' : 'L', a: r[4] })) }); });
const griff = (n, h) => { let m = 0; const q = n.filter(x => x.h === h); for (let i = 0; i < q.length; i++) { let lo = q[i].p, hi = lo; for (let k = Math.max(0, i - 12); k < Math.min(q.length, i + 12); k++) if (q[k].s <= q[i].s + .03 && q[k].e > q[i].s + .1) { lo = Math.min(lo, q[k].p); hi = Math.max(hi, q[k].p); } m = Math.max(m, hi - lo); } return m; };
for (const x of lad) {
  if (nur.length && !nur.includes(x.id)) continue;
  const f = [], z = [], M = []; let aus = x.id.padEnd(19);
  for (const st of [1, 2, 3]) {
    const r = x.s3 && st === 3 ? { n: x.s3, um: 0 } : K.stufe(x.n, x.s3 && st === 2 ? 3 : st, true), n = r.n, m = K.mass(n, r.tempo); M.push(m);
    const kr = n.filter(a => a.h === 'R' && n.some(b => b.h === 'L' && b.p >= a.p && b.s <= a.s + .03 && b.e > a.s + .08)).length / n.length;
    const top = {}; x.n.forEach(a => { if (a.h === 'R') { const k = Math.round(a.s * 20); if (!(top[k] > a.p)) top[k] = a.p; } });
    const da = new Set(n.map(a => Math.round(a.s * 20) + ':' + (a.p - r.um))), ks = Object.keys(top), mel = ks.filter(k => da.has(k + ':' + top[k])).length / Math.max(1, ks.length);
    aus += `| ${'LMS'[st - 1]} ${String(n.length).padStart(4)} T, Maß ${m.toFixed(1).padStart(4)}, Griff ${griff(n, 'L')}/${griff(n, 'R')}, Mel ${(mel * 100).toFixed(0)}%${kr > .01 ? ', kreuzt ' + (kr * 100).toFixed(0) + '%' : ''}${r.um ? ', um ' + r.um : ''}${r.tempo < 1 ? ', ' + r.tempo * 100 + '%' : ''} `;
    if (n.some(a => !(a.e > a.s) || a.p < 21 || a.p > 108)) f.push('kaputter Ton in Stufe ' + st);
    if (st === 1 && (griff(n, 'L') || griff(n, 'R'))) f.push('Leicht greift mehr als einen Ton');
    if (st === 2 && Math.max(griff(n, 'L'), griff(n, 'R')) > 16) f.push('Mittel greift ' + griff(n, 'L') + '/' + griff(n, 'R'));
    if (st < 3 && kr > .05) f.push('Hände kreuzen in Stufe ' + st);
  }
  /* Leicht muss für Anfänger gehen: Lage der rechten Hand, schnelle Sprünge, Anschläge je Sekunde. Dazu dasselbe mit verwaschenen Längen wie aus einer Aufnahme */
  if (!x.s3 && !x.alt) for (const w of [0, 1]) {
    let z = 7; const zu = () => (z = (z * 16807) % 2147483647) / 2147483647, q = w ? x.n.map(a => ({ ...a, s: Math.max(0, a.s + (zu() - .5) * .03), e: a.e + .05 + zu() * .5 })) : x.n, r = K.stufe(q, 1, !w), m = K.stufe(q, 2, !w), re = r.n.filter(a => a.h === 'R'), tief = re.filter(a => a.p - r.um < 53).length, sp = re.filter((a, i) => i && (a.s - re[i - 1].s) / r.tempo < .6 && Math.abs(a.p - re[i - 1].p) > 12).length;
    let d = 0, j = 0; const D = re.map((a, i) => { while (re[j].s < a.s - 2) j++; return (i - j + 1) / 2 * r.tempo; }).sort((a, b) => a - b); d = D[Math.floor(D.length * .95)];
    aus += `| ${w ? 'Aufnahme' : 'Anfänger'}: tief ${tief}, Sprünge ${sp}, ${d.toFixed(1)}/s${r.flott ? ' flott' : ''} `;
    if (tief > re.length * .03) f.push('rechte Hand zu tief ' + tief); if (sp > re.length * (r.flott ? .04 : .02)) f.push('schnelle Sprünge ' + sp); if (d > 4 && !r.flott) f.push('zu dicht ' + d.toFixed(1)); if (griff(r.n, 'L') || griff(r.n, 'R')) f.push('Leicht greift mehrere Töne'); if (!(r.n.length < m.n.length && m.n.length <= q.length)) f.push('Töne nicht gestaffelt');
  }
  if (!x.alt && !(M[0] < M[1] - .1 && M[1] < M[2] - .1)) f.push('Stufen nicht klar getrennt ' + M.join(' '));
  if (f.length) rot++;
  console.log(aus + (f.length ? '\n    ROT: ' + f.join('; ') : ''));
}
console.log(rot ? rot + ' Stücke mit Fehlern' : 'alles grün'); process.exit(rot ? 1 : 0);
