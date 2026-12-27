/* Spielbarkeit aller eingebauten Stücke: unmögliche Griffe, Daumen auf Schwarz, Hüpfen mit demselben Finger, wechselnde Finger bei gleicher Figur.
   node tests/fingersatz/stuecke.js [Kennung zum Ausschreiben]     ALT=1 rechnet mit dem alten Fingersatz */
const K = require('./kern.js')(), fs = require('fs'), path = require('path'); global.window = {}; eval(fs.readFileSync(path.join(__dirname, '../../songs.js'), 'utf8'));
const S = [0, 1, 3, 6, 8, 10], bl = p => [1, 3, 6, 8, 10].includes(p % 12), NA = ['c', 'cis', 'd', 'dis', 'e', 'f', 'fis', 'g', 'gis', 'a', 'b', 'h'], MAX = { 12: 10, 13: 12, 14: 12, 15: 14, 23: 5, 24: 7, 25: 10, 34: 4, 35: 7, 45: 5 };
const T = { n: 0, weit: 0, dopp: 0, kreuz: 0, huepf: 0, wechsel: 0, figuren: 0, figurAnders: 0 }; const wahl = process.argv[2], t0 = Date.now();
/* figuren (26.12., Runde 4, Fund K7): Tonfolgen aus 5 Anschlägen, die im Stück mehrfach vorkommen (gleiche Tasten, gleicher Rhythmus auf 10 ms). figurAnders: davon nicht überall gleich gegriffen (soll 0 sein).
   Eigene Zählung, unabhängig vom Rechner in app.js (f24Gleich). Reine Tonwiederholungen zählen nicht, dort wechselt der Finger mit Absicht. */
function figur(N) { const E = []; N.forEach(n => { const e = E[E.length - 1]; if (e && n.s - e.s < .06) { e.p.push(n.p); e.f.push(n.hf); } else E.push({ s: n.s, p: [n.p], f: [n.hf] }); });
  const B = {}; for (let k = 0; k + 4 < E.length; k++) { let key = '', f = '', ok = true; for (let d = 0; d < 5; d++) { const e = E[k + d]; if (d && e.p.join() === E[k + d - 1].p.join()) ok = false; key += e.p.join('+') + (d < 4 ? '~' + Math.round((E[k + d + 1].s - e.s) * 100) + '~' : ''); f += e.f.join('') + ' '; } if (ok) (B[key] = B[key] || []).push([f, E[k].s]); }
  let n = 0, a = 0; const wo = []; for (const k in B) if (B[k].length > 1) { n++; if (B[k].some(x => x[0] !== B[k][0][0])) { a++; wo.push(B[k].map(x => x[1].toFixed(1) + 's ' + x[0].trim()).join(' | ')); } } return { n, a, wo }; }
for (const s of window.KT_SONGS) { const Z = { n: 0, weit: 0, dopp: 0, kreuz: 0, huepf: 0, wechsel: 0, figuren: 0, figurAnders: 0 };
  for (const h of 'RL') { const N = K.rechne(s.n.filter(r => r[3] === h).map(r => ({ s: r[0], e: r[1], p: r[2] })), h), sd = h === 'R' ? 1 : -1; let last = {};
    N.forEach((n, i) => { Z.n++; for (let j = i - 1; j >= 0 && j > i - 12; j--) { const o = N[j], g = n.s - o.s; if (o.p === n.p) continue;
        if (o.e > n.s + .05) { if (o.hf === n.hf) Z.dopp++; else { const a = o.hf < n.hf ? o : n, b = a === o ? n : o, d = (b.p - a.p) * sd; if (d < 0) Z.kreuz++; else if (d > MAX['' + a.hf + b.hf]) Z.weit++; } }
        else if (g < .3 && o.hf === n.hf && Math.abs(o.p - n.p) < 13 && !N.slice(j + 1, i).some(m => m.s > o.s + .06 && m.s < n.s - .06)) Z.huepf++; }
      const f = N.slice(Math.max(0, i - 1), i + 2).map(m => m.p).join(); if (last[f] && last[f] !== n.hf) Z.wechsel++; last[f] = n.hf; });
    { const fg = figur(N); Z.figuren += fg.n; Z.figurAnders += fg.a; if (wahl === s.id || wahl === 'figur') fg.wo.forEach(w => console.log('  Figur anders', s.id, h, w)); }
    if (wahl === s.id) { let z = '', t = -1; N.forEach(n => { z += (n.s - t > .06 ? ' ' : '+') + NA[n.p % 12] + (n.p / 12 - 1 | 0) + ':' + n.hf; t = n.s; }); console.log(h, z); } }
  for (const k in T) T[k] += Z[k]; if (!wahl || wahl === 'figur') console.log(s.id.padEnd(16), JSON.stringify(Z)); }
/* Lange Finger, die nacheinander kreuzen (ohne Daumen), in den Stücken und in chromatischen Läufen ab jeder Taste */
function folge(N, sd) { let c = 0; for (let i = 1; i < N.length; i++) { const a = N[i - 1], b = N[i]; if (b.s - a.s > .06 && b.s - a.s < .5 && a.hf > 1 && b.hf > 1 && a.p !== b.p && (a.hf === b.hf || Math.sign((b.p - a.p) * sd) !== Math.sign(b.hf - a.hf)) && !(N[i - 2] && a.s - N[i - 2].s < .06) && !(N[i + 1] && N[i + 1].s - b.s < .06)) c++; } return c; }
let FS = 0, CH = 0; for (const h of 'RL') { const sd = h === 'R' ? 1 : -1; for (const s of window.KT_SONGS) FS += folge(K.rechne(s.n.filter(r => r[3] === h).map(r => ({ s: r[0], e: r[1], p: r[2] })), h), sd);
  for (const r of [1, -1]) for (let a = 0; a < 12; a++) for (const d of [.08, .12, .2]) if (folge(K.rechne(Array.from({ length: 13 }, (_, i) => ({ s: 1 + i * d, e: 1 + i * d + d * .95, p: (r > 0 ? 60 : 72) + a + r * i })), h), sd)) CH++; }
console.log('Kreuzende lange Finger nacheinander: Stücke', FS, ', chromatische Läufe', CH, 'von 144 (beides soll 0 sein)');
console.log('Summe'.padEnd(16), JSON.stringify(T), Date.now() - t0 + ' ms');
