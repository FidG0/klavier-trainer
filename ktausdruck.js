/* Klavier Trainer: leise und laut (30.12.2026, Schalter laut30, seit 30.12. an, Rückfall ?laut30=0). Rechnet je Stück die Anschlagstärke erst beim Abspielen und Aufnehmen,
   gespeicherte Werte (n.a) bleiben unberührt. Grund: Erkannte Töne beginnen bei 0,4 (ktnotes.js), Noten-Dateien bei 0,35 (ktmididatei.js),
   der Unterschied zwischen leise und laut kam deshalb nur mit rund 6 dB an.
   - eigene Stücke mit echter Stärke: um die eigene Mitte gespreizt, mit Grenzen (spreizen)
   - eigene Stücke mit überall gleicher Stärke (aus dem Video gelesen: immer 0,9): bleiben gleichmäßig
   - mitgelieferte Stücke: deren Stärken hat das Notenskript gerechnet, die Zahlen kommen aus keiner Aufnahme. Hier formt gestalten() aus den Noten:
     Melodie über Begleitung, Phrasenbogen, Lage, Dichte und Spannung, Gewicht auf dem Bass. Gleiche Noten geben immer das gleiche Ergebnis.
   Prüfung: tests/klang/pruefen.js. Ansehen: ?laut30=1 */
(function (G) {
'use strict';
var Q = typeof location !== 'undefined' ? (/[?&]laut30=([01])/.exec(location.search) || [])[1] : null;
function grenze(x, lo, hi) { return x < lo ? lo : x > hi ? hi : x; }
function stelle(L, q) { return L[Math.round(q * (L.length - 1))]; }
/* Reihenfolge nach Zeit und die Griffe (Anschläge innerhalb von 35 ms), je Griff die Nummern der Töne */
function griffe(N) {
  var I = N.map(function (n, i) { return i; }).sort(function (a, b) { return N[a].s - N[b].s || N[a].p - N[b].p || a - b; }), g = [], c = null;
  I.forEach(function (i) { if (!c || N[i].s - c.s > 0.035) { c = { s: N[i].s, L: [] }; g.push(c); } c.L.push(i); });
  return g;
}
/* Eigene Stücke. Zurück: Stärke je Ton (gleiche Reihenfolge wie N) oder null = nichts ändern */
function spreizen(N) {
  var A = N.map(function (n) { return n.a > 0 && n.a <= 1 ? n.a : null; }), S = A.filter(function (a) { return a != null; }).sort(function (a, b) { return a - b; });
  if (S.length < 20) return null;
  var lo = stelle(S, 0.05), hi = stelle(S, 0.95), b = hi - lo; if (b < 0.04) return null;   /* überall gleich: keine echte Angabe */
  /* höchstens auf das 3-Fache und nie über einen Umfang von 0,7 hinaus. Knapp über „gleich“ setzt die Spreizung sanft ein.
     Gemessen 30.12.: gespielt mit 0,32 bis 0,91, meldet die Ton-KI 0,78 bis 0,91 (Zusammenhang 0,7). Mehr als 3-fach verstärkt nur noch ihre Fehler */
  var k = 1 + (Math.max(1, Math.min(3, 0.7 / b)) - 1) * grenze((b - 0.04) / 0.08, 0, 1), m = (lo + hi) / 2, mitte = grenze(0.56 + 0.5 * (m - 0.62), 0.48, 0.66);
  var V = A.map(function (a) { return a == null ? mitte : grenze(mitte + k * (a - m), 0.16, 1); });
  return schutz(N, V, griffe(N));
}
/* Der oberste Ton der rechten Hand geht nie unter: nie leiser als 0,3 und höchstens rund 6 dB unter dem lautesten Ton, der mit ihm anschlägt */
function schutz(N, V, g) {
  g.forEach(function (c) {
    var o = -1, mx = 0; c.L.forEach(function (i) { mx = Math.max(mx, V[i]); if (N[i].h !== 'L' && (o < 0 || N[i].p > N[o].p)) o = i; });
    if (o >= 0) V[o] = Math.max(V[o], 0.3, mx * 0.62);
  });
  return V;
}
/* Mitgelieferte Stücke: Stärke aus den Noten */
function gestalten(N) {
  if (N.length < 40) return null;   /* kurze Übungen bleiben gleichmäßig */
  var g = griffe(N), V = new Array(N.length), i, k, kling = [], bass = -9, bassP = 200;
  /* Rollen: Melodie, Innenstimme, Bass, Begleitung */
  g.forEach(function (c) {
    kling = kling.filter(function (n) { return n.e > c.s + 0.05; });
    var o = -1, u = -1; c.L.forEach(function (i) { var n = N[i]; if (n.h === 'L') { if (u < 0 || n.p < N[u].p) u = i; } else if (o < 0 || n.p > N[o].p) o = i; });
    if (o >= 0 && kling.some(function (n) { return n.h !== 'L' && n.p > N[o].p + 2 && c.s - n.s < 2.5; })) o = -1;   /* darüber klingt noch ein Melodieton */
    c.o = o; c.gew = 0;
    if (u >= 0 && (c.s - bass > 0.8 || N[u].p < bassP - 4)) { c.gew = 1; bass = c.s; bassP = N[u].p; }   /* neuer Bass: schwere Zeit */
    c.L.forEach(function (i) { var n = N[i]; V[i] = i === o ? 0.62 : i === u && (c.gew || n.p < 48) ? 0.5 : n.h === 'L' ? 0.41 : 0.45; kling.push(n); });
  });
  /* Verlauf über die Zeit: hohe Lage und dichte Stellen lauter, über rund 3 s geglättet */
  var T0 = g[0].s, n = Math.ceil((g[g.length - 1].s - T0) / 0.5) + 1, H = new Float64Array(n), HZ = new Float64Array(n), D = new Float64Array(n);
  g.forEach(function (c) { k = Math.round((c.s - T0) / 0.5); var t = -1; c.L.forEach(function (i) { t = Math.max(t, N[i].p); }); H[k] += t; HZ[k]++; D[k] += c.L.length; });
  function glatt(x, r) { var y = new Float64Array(n), a, b, w, z; for (a = 0; a < n; a++) { w = z = 0; for (b = Math.max(0, a - 2 * r); b <= Math.min(n - 1, a + 2 * r); b++) { var q = Math.exp(-0.5 * (b - a) * (b - a) / (r * r)); w += q; z += q * x[b]; } y[a] = z / w; } return y; }
  var hs = glatt(H, 3), hz = glatt(HZ, 3), d = glatt(D, 3), lage = [], dicht = [];
  for (k = 0; k < n; k++) { lage.push(hz[k] > 1e-6 ? hs[k] / hz[k] : null); dicht.push(Math.log(0.3 + d[k])); }
  for (k = 0; k < n; k++) if (lage[k] == null) lage[k] = k ? lage[k - 1] : 60;
  function mass(L, min) { L = Array.from(L); var m = L.reduce(function (a, b) { return a + b; }, 0) / L.length, s = Math.sqrt(L.reduce(function (a, b) { return a + (b - m) * (b - m); }, 0) / L.length); return L.map(function (x) { return grenze((x - m) / Math.max(min, s), -2, 2) / 2; }); }
  lage = mass(lage, 1.5); dicht = mass(dicht, 0.2);
  /* Spannung: wie viele Reibungen (Halbton, Tritonus, Ganzton) klingen in 2 s zusammen. Auflösungen werden leiser. Gibt auch gleichmäßigen Figuren (Präludium) einen Verlauf */
  var sp = [], R = [0, 1, 0.4, 0, 0, 0, 0.8]; for (k = 0; k < n; k++) sp.push({});
  g.forEach(function (c) { k = Math.round((c.s - T0) / 0.5); for (var q = Math.max(0, k - 2); q <= Math.min(n - 1, k + 2); q++) c.L.forEach(function (i) { sp[q][N[i].p % 12] = 1; }); });
  sp = sp.map(function (o) { var P = Object.keys(o).map(Number), s = 0, z = 0; P.forEach(function (a, i) { for (var j = i + 1; j < P.length; j++) { var x = Math.abs(a - P[j]); s += R[Math.min(x, 12 - x)]; z++; } }); return z ? s / z : 0; });
  sp = mass(glatt(sp, 2), 0.06);
  /* Phrasen: neue Phrase nach einer Pause oder einem langen Ton der Melodie, zwischen 2,5 und 12 s lang (gleichmäßige Figuren wie im Präludium: nach 8 s am nächsten Basston). Bogen: steigt bis 60 %, fällt dann */
  var M = g.filter(function (c) { return c.o >= 0; }), W = [T0], ab = M.slice(1).map(function (c, j) { return c.s - M[j].s; }).sort(function (a, b) { return a - b; }), lang = ab.length ? Math.max(0.5, 1.8 * stelle(ab, 0.5)) : 9;
  for (i = 1; i < M.length; i++) { var seit = M[i].s - W[W.length - 1]; if (seit > 2.5 && M[i].s - M[i - 1].s >= lang || seit > 8 && M[i].gew || seit > 12) W.push(M[i].s); }
  var ende = 0; N.forEach(function (n) { ende = Math.max(ende, n.s); }); W.push(ende + 1.5);
  var w = 0;
  g.forEach(function (c) {
    while (w < W.length - 2 && c.s >= W[w + 1] - 0.01) w++;
    var x = grenze((c.s - W[w]) / (W[w + 1] - W[w]), 0, 1), bogen = 1 - Math.pow(x < 0.6 ? (0.6 - x) / 0.6 : (x - 0.6) / 0.4, 2) * 1.7, pos = (c.s - T0) / 0.5, k0 = Math.min(n - 1, Math.floor(pos)), k1 = Math.min(n - 1, k0 + 1), f = pos - k0;
    var v = 0.13 * (lage[k0] + (lage[k1] - lage[k0]) * f) + 0.16 * (dicht[k0] + (dicht[k1] - dicht[k0]) * f) + 0.13 * (sp[k0] + (sp[k1] - sp[k0]) * f) + 0.11 * bogen - 0.03 + (c.gew ? 0.035 : 0);
    if (ende - c.s < 5) v -= 0.12 * (1 - (ende - c.s) / 5);   /* Schluss wird leiser */
    c.L.forEach(function (i) { V[i] = grenze(V[i] + v, 0.18, 1); });
  });
  return schutz(N, V, g);
}
function an() { if (Q) return Q === '1'; var K = G.KTCore; return !!(K && K.S.set.laut30 !== false); }
/* Für ktklang.js und ktexport.js: Stärken zu genau dieser Liste oder null (Schalter aus oder nichts zu tun: dann gilt n.a wie bisher) */
function fuer(N) { if (!an() || !N || !N.length) return null; var K = G.KTCore; return K && K.S.presetRev ? gestalten(N) : spreizen(N); }
var X = { an: an, fuer: fuer, spreizen: spreizen, gestalten: gestalten };
if (typeof module !== 'undefined' && module.exports) module.exports = X; else G.KTAusdruck = X;
})(typeof window !== 'undefined' ? window : this);
