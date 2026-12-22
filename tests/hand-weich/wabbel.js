// Wie gummiartig wirken die Finger? node tests/hand-weich/wabbel.js '[{},{"mit":0.2}]' <Ordner mit n0/n.json ...>
// Je Hand und Sekunde: Knick = seitliches Verbiegen eines Fingers in sich (soll nahe 0 sein, Knochen biegen nicht), Fächer = Drehen der Finger gegen die Hand,
// Länge = Ändern der Fingerlänge im Bild (Anteil), Kehren = Richtungswechsel des Fächerns über 0,01 rad (Zittern). Alles ohne Browser aus der geplanten Bahn.
const fs = require('fs'); require('../../kthandweich.js'); const K = globalThis.KTHandWeich, B = [1, 3, 6, 8, 10];
const wl = []; let w = 0; for (let m = 21; m <= 108; m++) if (!B.includes(m % 12)) { wl[m] = w; w++; } const sh = { 1: -.08, 3: .08, 6: -.1, 8: 0, 10: .1 }; for (let m = 22; m <= 108; m++) if (B.includes(m % 12)) wl[m] = wl[m - 1] + 1 + sh[m % 12] - .29;
const kU = (m) => wl[m] + (B.includes(m % 12) ? .29 : .5), base = JSON.parse(JSON.stringify(K.HP));
for (const va of JSON.parse(process.argv[2] || '[{}]')) {
  Object.assign(K.HP, JSON.parse(JSON.stringify(base)), va); console.log(JSON.stringify(va));
  for (const s of ['0', '1', 'x']) for (const h of 'LR') {
    const D = JSON.parse(fs.readFileSync((process.argv[3] || '/tmp/w') + '/n' + s + '/n.json')), hr = D.kh / D.kw, N = D.n.filter((n) => n[3] == h && n[4] && n[0] < 20).map((n) => ({ s: n[0], e: n[1], u: kU(n[2]), bl: B.includes(n[2] % 12), f: n[4] - 1 })); if (N.length < 2) continue;
    let mid = 0; D.n.forEach((n) => mid += kU(n[2])); mid /= D.n.length; const P = K.plan(N, h == 'R' ? 1 : -1, mid, hr), T = Math.min(20, N[N.length - 1].e), q = [0, 0, 0, 0], v = []; let mx = [0], my = [0], old = null, dir = [0, 0, 0, 0, 0], sum = [0, 0, 0, 0, 0];
    for (let t = Math.max(0, N[0].s - .5); t < T; t += 1 / 60) {
      const o = K.hand(P, { t, kw: 1, kt: 0, kh: hr, SX: (u) => u }), J = K.joints(Object.assign({}, o, { rot: 0 })).J, X = J.map((j) => { const a = (i) => Math.atan2(j[i + 1][0] - j[i][0], j[i + 1][1] - j[i][1]); return [a(2) - a(0), Math.atan2(j[3][0] - j[0][0], j[3][1] - j[0][1]), Math.hypot(j[3][0] - j[0][0], j[3][1] - j[0][1])]; });
      if (old) for (let f = 0; f < 5; f++) { const mg = Math.abs(X[f][1] - old[f][1]) * 57.3, ml = Math.abs(X[f][2] / old[f][2] - 1) * 100; if (mg > mx[0]) mx = [mg, 'F' + (f + 1) + ' ' + t.toFixed(2)]; if (ml > my[0]) my = [ml, 'F' + (f + 1) + ' ' + t.toFixed(2)]; q[0] += Math.abs(X[f][0] - old[f][0]); const d = X[f][1] - old[f][1]; q[1] += Math.abs(d); v.push(Math.abs(d) * 60); q[2] += Math.abs(X[f][2] / old[f][2] - 1); if (d * dir[f] < 0) { if (Math.abs(sum[f]) > .01) q[3]++; sum[f] = 0; } sum[f] += d; dir[f] = d; }
      old = X;
    }
    const L = (T - Math.max(0, N[0].s - .5)) * 5; v.sort((a, b) => b - a);
    console.log(` ${s}${h} Knick ${(q[0] / L).toFixed(3)}  Fächer ${(q[1] / L).toFixed(3)} (99 % ${v[v.length * .01 | 0].toFixed(2)})  Länge ${(q[2] / L).toFixed(3)}  Kehren ${(q[3] / L).toFixed(2)}  | schlimmste je Bild (60/s): ${mx[0].toFixed(1)}° ${mx[1]} s, Länge ${my[0].toFixed(1)} % ${my[1]} s`);
  }
}
