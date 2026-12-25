/* Sucht die Werte F24 (app.js) gegen das Lehrbuch. node tests/fingersatz/abgleich.js [Sekunden] [Startzahl] [teil 0|1: nur jeden zweiten Fall lernen, am Rest prüfen] */
const { F, K, pruefe } = require('./lehrbuch.js'); const weg = require('./weg.js'); let z = +(process.argv[3] || 1); const teil = process.argv[4];
const rnd = () => { z = (z * 1103515245 + 12345) & 0x7fffffff; return z / 0x7fffffff; };
const W = K.F24, W0 = Object.assign({}, W), key = Object.keys(W).filter(k => !['weg', 'wdh', 'um'].includes(k)), L = teil == null ? F : F.filter((x, i) => i % 2 == teil), R = teil == null ? [] : F.filter((x, i) => i % 2 != teil);
/* Fehler zählen, dazu ein kleiner Aufschlag für das Wegwandern von den Ausgangswerten */
const wert = () => { const r = pruefe(L, true); return r.str + (r.ges - r.gut) / r.ges * 10 + 4 * Math.max(0, weg(K, false, 45) - 0.5) + 0.05 * key.reduce((s, k) => s + Math.abs(Math.log((W[k] + .1) / (W0[k] + .1))), 0); };
let jetzt = wert(), best = jetzt, B = Object.assign({}, W); const ende = Date.now() + 1000 * (process.argv[2] || 60), los = Date.now();
while (Date.now() < ende) {
  const alt = Object.assign({}, W), T = 0.25 * (ende - Date.now()) / (ende - los), m = 1 + (rnd() * 3 | 0);
  for (let i = 0; i < m; i++) { const k = key[rnd() * key.length | 0]; W[k] = Math.min(Math.max(1.5, W0[k] * 3), Math.max(0, +((W[k] + (rnd() < .1 ? .3 : 0)) * Math.exp((rnd() - .5) * 1.2)).toFixed(2))); }
  const n = wert(); if (n < jetzt || rnd() < Math.exp((jetzt - n) / Math.max(1e-3, T))) { jetzt = n; if (n < best) { best = n; B = Object.assign({}, W); } } else Object.assign(W, alt);
}
Object.assign(W, B); const a = pruefe(L, true), b = pruefe(R, true);
const g = pruefe(require('./echt.js').E, true); console.log(JSON.stringify(B)); console.log('Handweg', weg(K).toFixed(3), 'Gegenprobe', g.gut + '/' + g.ges, g.ganz + '/' + g.n); console.log('gelernt', a.gut + '/' + a.ges, a.ganz + '/' + a.n, R.length ? 'ungesehen ' + b.gut + '/' + b.ges + ' ' + b.ganz + '/' + b.n : '', best.toFixed(2));
