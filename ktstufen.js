/* Klavier Trainer: drei Schwierigkeitsstufen aus einer Notenliste (24.12.2026, Marvin: „Es soll für jedes Lied mehrere Varianten geben“).
   Gilt für die Sammlung und für jedes importierte Lied. Eingabe und Ausgabe: Töne {s, e, p, h: 'L'|'R', a} in Sekunden, das Original bleibt unverändert.
   Schwer (3) ist immer das Original. Mittel (2): Melodie mit einem Begleitton, Bass mit einem Akkordton, schnelle Läufe und weite Sprünge entschärft.
   Leicht (1): nur Melodie und einzelne ruhige Bässe, und wenn es viele schwarze Tasten spart, in einer leichteren Tonart.
   Läuft ohne Browser, Prüfung: node tests/stufen/pruefen.js */
(function (G) {
'use strict';
var SCHWARZ = [0, 1, 0, 1, 0, 0, 1, 0, 1, 0, 1, 0];
function schwarz(p) { return SCHWARZ[(p % 12 + 12) % 12]; }
function kopie(n, s, e, p) { return { s: s, e: e, p: p, a: n.a == null ? 0.8 : n.a, h: n.h }; }

/* Anschläge einer Hand: was innerhalb von 35 ms beginnt, gehört zusammen. Töne aufsteigend */
function anschlaege(N, h) {
  var A = [], g = null;
  N.filter(function (n) { return n.h === h; }).sort(function (a, b) { return a.s - b.s || a.p - b.p; }).forEach(function (n) {
    if (g && n.s - g.s < 0.035) g.t.push(n); else A.push(g = { s: n.s, t: [n] });
  });
  A.forEach(function (x) { x.t.sort(function (a, b) { return a.p - b.p; }); x.tief = x.t[0]; x.hoch = x.t[x.t.length - 1]; });
  return A;
}
/* Beste Auswahl mit Mindestabstand: von allen erlaubten Auswahlen die mit dem größten Gewicht (dynamische Planung) */
function auswahl(A, gew, abstand) {
  var n = A.length, F = new Float64Array(n + 1), nimm = [], vor = [], j = 0;
  for (var i = 0; i < n; i++) {
    while (A[j].s <= A[i].s - abstand(i) + 0.004 && j < i) j++;
    while (j > 0 && A[j - 1].s > A[i].s - abstand(i) + 0.004) j--;
    vor[i] = j; var mit = F[j] + gew(A[i], i); nimm[i] = mit > F[i]; F[i + 1] = Math.max(F[i], mit);
  }
  var R = []; for (i = n - 1; i >= 0;) { if (nimm[i]) { R.push(A[i]); i = vor[i] - 1; } else i--; }
  return R.reverse();
}
function trifft(A, s) { var lo = 0, hi = A.length; while (lo < hi) { var m = (lo + hi) >> 1; if (A[m].s < s - 0.035) lo = m + 1; else hi = m; } return lo < A.length && A[lo].s <= s + 0.035; }

/* Innenstimme: über dem Anschlag wird ein höherer Ton derselben Hand gehalten (Mondscheinsonate, Clair de Lune). Bei verwaschenen
   Tonlängen aus einer Aufnahme träfe das zu oft zu, dann gilt schlicht der höchste Ton */
function innen(A, genau) {
  var offen = [], z = 0;
  A.forEach(function (x) {
    offen = offen.filter(function (n) { return n.e > x.s + 0.06; });
    var lang = x.hoch.e - x.s; x.halt = null;
    offen.forEach(function (n) { if (n.p >= x.hoch.p + (genau ? 2 : 3) && (genau ? n.e - x.s > 0.05 && n.e - n.s > 1.3 * lang : n.e - x.s > 0.8 * lang && n.e - n.s > 1.7 * lang) && (!x.halt || n.p > x.halt.p)) x.halt = n; });
    if (x.halt) z++; offen = offen.concat(x.t);
  });
  if (!genau && z > A.length * 0.72) A.forEach(function (x) { x.halt = null; });
}
/* zusammenhängende schnelle Läufe: Nummer des Laufs mit Länge */
function laeufe(A, tempo) {
  var i = 0; A.forEach(function (x) { x.lauf = 1; x.dicht = 9; });
  while (i < A.length) { var k = i; while (k + 1 < A.length && A[k + 1].s - A[k].s < tempo) k++; for (var q = i; q <= k; q++) { A[q].lauf = k - i + 1; A[q].dicht = (A[k].s - A[i].s) / Math.max(1, k - i); } i = k + 1; }
}
/* Halbtöne, um die das Stück in eine Tonart mit möglichst wenig schwarzen Tasten rückt (0, wenn es kaum etwas bringt) */
function tonart(N) {
  var c = new Array(12).fill(0), sum = 0; N.forEach(function (n) { var d = Math.min(1.5, n.e - n.s) + 0.2; c[n.p % 12] += d; sum += d; });
  var ant = function (k) { var x = 0; for (var i = 0; i < 12; i++) if (schwarz(i + k)) x += c[i]; return x / sum; }, null0 = ant(0), best = 0, bw = null0;
  if (null0 < 0.22) return 0;
  for (var k = -6; k <= 5; k++) { var w = ant(k) + 0.004 * Math.abs(k); if (w < bw - 1e-9) { bw = w; best = k; } }
  return null0 - ant(best) >= 0.15 ? best : 0;
}

/* Wechseln sich die Hände in einem einzigen Strom ab (Präludium C-Dur), zählt der Lauf über beide */
function strom(A, LA) {
  var z = 0; A.forEach(function (x) { if (trifft(LA, x.s)) z++; });
  if (z > A.length * 0.12 || !LA.length) { laeufe(A, 0.3); return false; }
  laeufe(A.concat(LA).sort(function (a, b) { return a.s - b.s; }), 0.3); A.forEach(function (x) { if (x.dicht < 0.3) x.dicht = 0.01; });
  return A.filter(function (x) { return x.dicht < 0.1; }).length > A.length * 0.8;
}
/* Vorschläge und kurze Verzierungen: ein bis drei sehr kurze Töne direkt vor einem längeren */
function verzierung(A) {
  A.forEach(function (x, i) { x.zier = false; for (var k = i; k < i + 3 && k + 1 < A.length; k++) { if (A[k + 1].s - A[k].s > 0.14) break; if (A[k + 1].hoch.e - A[k + 1].s > 0.24 && x.hoch.e - x.s < 0.16) { x.zier = !(i && x.s - A[i - 1].s < 0.14 && !A[i - 1].zier); break; } } });
}
/* Tempo, mit dem eine Stufe anfängt: schnelle Melodien bleiben lieber ganz und langsamer, statt Löcher zu bekommen (Türkischer Marsch).
   Maßgeblich ist, wie dicht die schnelleren Melodietöne liegen. Die Werte gibt es auch in der Tempoleiste */
function tempo(A, st) {
  var d = []; for (var i = 1; i < A.length; i++) { var g = A[i].s - A[i - 1].s; if (g < 1.2 && !A[i].halt && !A[i - 1].halt && !A[i - 1].zier) d.push(g); }
  if (d.length < 8) return 1; d.sort(function (a, b) { return a - b; });
  var t = d[Math.floor(d.length * 0.25)] / (st === 1 ? 0.2 : 0.125), W = st === 1 ? [0.5, 0.75, 1] : [0.75, 1];
  for (i = W.length - 1; i > 0; i--) if (t >= W[i] - 0.07) return W[i];
  return W[0];
}
/* Leicht: die rechte Hand bleibt um das zweigestrichene C herum. Töne wandern höchstens um ganze Oktaven, möglichst ganze Phrasen am Stück und nur,
   wenn sie zu tief oder zu hoch liegen oder sonst ein schneller Sprung über mehr als eine Oktave entstünde (Rachmaninow, Bergkönig, Troldhaugen) */
function lage(N) {
  var K = [-24, -12, 0, 12, 24, 36], C = [], VOR = [], i, k, q;
  for (i = 0; i < N.length; i++) {
    var dt = i ? N[i].s - N[i - 1].s : 9, c = [], v = [];
    for (k = 0; k < K.length; k++) {
      var p = N[i].p + K[k], best = i ? 1e9 : 0, bq = 0;
      if (i) for (q = 0; q < K.length; q++) { var sp = Math.abs(p - N[i - 1].p - K[q]), w = C[q] + (q !== k ? (dt < 0.7 ? 5 : dt < 1.3 ? 3 : 1.5) : 0) + (sp > 12 ? (dt < 0.6 ? 7 : dt < 1 ? 1.5 : 0.4) : 0); if (w < best) { best = w; bq = q; } }
      c[k] = best + Math.abs(K[k]) / 40 + (p < 57 ? 0.5 + (57 - p) * 0.35 : p > 86 ? 0.3 + (p - 86) * 0.2 : 0); v[k] = bq;
    }
    C = c; VOR.push(v);
  }
  for (k = 0, q = 1; q < K.length; q++) if (C[q] < C[k]) k = q;
  for (i = N.length - 1; i >= 0; i--) { var z = K[k]; k = VOR[i][k]; N[i].p += z; }
  return N;
}
/* Anschläge je Sekunde an den dichten Stellen (Fenster von zwei Sekunden, der höchste Wert nach Abzug der oberen 5 Prozent) */
function dichte(N) {
  var d = [], j = 0; N.forEach(function (n, i) { while (N[j].s < n.s - 2) j++; d.push((i - j + 1) / 2); });
  d.sort(function (a, b) { return a - b; }); return d.length ? d[Math.floor(d.length * 0.95)] : 0;
}
function rechts(A, LA, st, takt) {
  innen(A, takt.genau); verzierung(A); var fluss = strom(A, LA); takt.t = tempo(A, st);
  if (fluss && st === 1) {   /* gebrochene Akkorde über beide Hände: je Gruppe nur die Spitzentöne, das gibt ein gleichmäßiges Muster statt zufälliger Lücken */
    var gr = [], j = 0; A.forEach(function (x) { var neu = false; while (j < LA.length && LA[j].s < x.s - 0.01) { j++; neu = true; } if (neu || !gr.length) gr.push([]); gr[gr.length - 1].push(x); });
    A = []; gr.forEach(function (g) { var m = Math.max.apply(null, g.map(function (x) { return x.hoch.p; })); g.forEach(function (x) { if (x.hoch.p === m) A.push(x); }); });
  }
  var B = A.filter(function (x) { return (!x.halt || st === 2) && !(x.zier && st === 1); }), aus = [];
  if (!B.length) return aus;
  B.forEach(function (x, i) { x.nach = i + 1 < B.length ? B[i + 1].s - x.s : 2; });
  var W = auswahl(B, function (x, i) {
    var v = i ? B[i - 1].hoch.p : x.hoch.p, n = i + 1 < B.length ? B[i + 1].hoch.p : x.hoch.p;
    return (x.halt ? 0.35 : 1) + 1.1 * Math.min(1.2, Math.min(x.nach, x.hoch.e - x.s)) + (trifft(LA, x.s) ? 0.5 : 0) + (x.t.length > 1 ? 0.15 : 0) + ((x.hoch.p > v && x.hoch.p >= n) || (x.hoch.p < v && x.hoch.p <= n) ? 0.12 : 0);
  }, function (i) { var l = B[i].lauf; return (st === 1 ? (l >= 12 && B[i].dicht < 0.19 * takt.t ? 0.31 : 0.185) : (l >= 12 && B[i].dicht < 0.12 * takt.t ? 0.19 : 0.115)) * takt.t; });
  W.forEach(function (x, i) {
    var t = x.hoch, nx = i + 1 < W.length ? W[i + 1].s : 1e9, luecke = nx - x.s, e = t.e;
    if (nx < 1e9 && luecke < 1 && e < nx - 0.02 && x.nach < luecke - 0.02) e = nx - 0.02;   /* weggelassene Töne hinterlassen kein Loch */
    if (st === 1) e = Math.min(e, nx - 0.02);
    e = Math.max(e, x.s + 0.08);
    aus.push(kopie(t, x.s, e, t.p));
    if (st === 2 && x.t.length > 1 && luecke > 0.22) {
      var b = null; x.t.forEach(function (n) { var d = t.p - n.p; if (d >= 3 && d <= 9 && (!b || d > t.p - b.p)) b = n; });
      if (b) aus.push(kopie(b, x.s, Math.max(x.s + 0.08, Math.min(b.e, e)), b.p));
    }
  });
  if (st === 1) {
    lage(aus); var di = dichte(aus), t2 = 3.4 / di; [1, 0.75, 0.5].some(function (q) { if (t2 >= q - 0.05 || q === 0.5) { takt.aus = Math.min(takt.t, q); return true; } return false; }); takt.flott = di * takt.aus > 3.9;   /* ehrlich sagen, wenn es auch so noch schnell bleibt */
  }
  return aus;
}
/* tiefste klingende Taste der rechten Hand im Zeitraum, darunter bleibt die linke */
function grenze(R, s, e) { var m = 127; for (var i = 0; i < R.length; i++) if (R[i].s < e && R[i].e > s + 0.02) m = Math.min(m, R[i].p); return m; }

function links(A, R, st, tp) {
  if (!A.length) return [];
  var aus = [], ra = anschlaege(R.map(function (n) { return kopie(n, n.s, n.e, n.p); }).map(function (n) { n.h = 'R'; return n; }), 'R');
  var W = auswahl(A, function (x, i) {
    var v = Math.min(i ? A[i - 1].tief.p : 90, i + 1 < A.length ? A[i + 1].tief.p : 90);
    return 1 + (x.tief.p < v ? 1.1 : 0) + 0.8 * Math.min(1.2, x.tief.e - x.s) + (trifft(ra, x.s) ? 0.4 : 0) + (st === 2 && x.t.length > 1 ? 0.4 : 0);
  }, function () { return (st === 1 ? 0.78 : 0.27) * tp; });
  var vor = null, vors = -9;
  W.forEach(function (x, i) {
    var nx = i + 1 < W.length ? W[i + 1].s : 1e9, p = x.tief.p, mx = 0; x.t.forEach(function (n) { mx = Math.max(mx, n.e); });
    var e = st === 1 ? Math.min(nx - 0.03, Math.max(mx, x.s + 0.5), x.s + 3) : Math.min(nx < x.s + 1 ? Math.max(mx, nx - 0.03) : mx, x.s + 4);
    if (st === 1) e = nx - x.s < 1.6 ? nx - 0.03 : e;
    var g = grenze(R, x.s, st === 1 ? e : x.s + 0.05);
    if (st === 1) {   /* eine ruhige Lage um das kleine C, nächste Oktave zum vorigen Ton, immer unter der rechten Hand */
      var ziel = vor == null ? 50 : vor, b = null; for (var q = p % 12 + 24; q < 62; q += 12) if (q >= 40 && q < g - 1 && (b == null || Math.abs(q - ziel) + (q < 43 ? 2 : 0) < Math.abs(b - ziel) + (b < 43 ? 2 : 0))) b = q;
      if (b == null) { b = p; while (b >= g - 1 && b > 33) b -= 12; }
      aus.push(kopie(x.tief, x.s, Math.max(x.s + 0.1, e), b)); vor = b * 0.5 + 25; return;
    }
    /* Mittel: Sprünge über eine Oktave kurz hintereinander werden um eine Oktave kleiner */
    var sch = 0; if (vor != null && x.s - vors < 0.75) { while (p + sch - vor > 14) sch -= 12; while (vor - (p + sch) > 14 && x.hoch.p + sch + 12 < g) sch += 12; }
    var T = [x.tief], z = null; x.t.forEach(function (n) { var d = n.p - x.tief.p; if (d >= 3 && d <= 12 && (!z || d > z.p - x.tief.p) && !(d === 12 && x.t.length > 2)) z = n; });
    if (z) T.push(z);
    T.forEach(function (n) { aus.push(kopie(n, x.s, Math.max(x.s + 0.08, Math.min(e, st === 2 ? Math.max(n.e, Math.min(e, nx - 0.03)) : e)), n.p + sch)); });
    vor = p + sch; vors = x.s;
  });
  return aus;
}
/* gleiche Taste nie doppelt, keine Hand über der anderen auf demselben Ton */
function sauber(N) {
  N.sort(function (a, b) { return a.s - b.s || a.p - b.p; }); var l = {}, aus = [];
  N.forEach(function (n) { var v = l[n.p]; if (v && Math.abs(v.s - n.s) < 0.035) { v.e = Math.max(v.e, n.e); if (n.h === 'R') v.h = 'R'; return; } if (v && v.e > n.s - 0.03) v.e = Math.max(v.s + 0.05, n.s - 0.03); l[n.p] = n; aus.push(n); });
  return aus;
}

/* höchstens eine Oktave je Hand: Töne, die der nächste Anschlag nicht mehr erreicht, lässt der Finger los */
function loslassen(N, weit) {
  ['L', 'R'].forEach(function (h) {
    var offen = [];
    anschlaege(N, h).forEach(function (x) {
      offen = offen.filter(function (n) { if (n.e <= x.s) return false; if (x.hoch.p - n.p > weit || n.p - x.tief.p > weit) { n.e = Math.max(n.s + 0.06, x.s - 0.02); return false; } return true; }).concat(x.t);
    });
  });
  return N;
}

/* Hauptweg. genau: Tonlängen stammen aus Noten, nicht aus einer Aufnahme. Ergebnis: {n: Töne, um: Halbtöne der leichteren Tonart, tempo: womit die Stufe anfängt} */
function stufe(N, st, genau) {
  if (st >= 3 || !N.length) return { n: N, um: 0, tempo: 1 };
  var q = N.map(function (n) { return kopie(n, n.s, n.e, n.p); }), RA = anschlaege(q, 'R'), LA = anschlaege(q, 'L'), R, L, takt = { t: 1, genau: !!genau };
  if (!RA.length || !LA.length) {   /* nur eine Hand belegt: dieselbe Vereinfachung der Oberstimme, die Hand bleibt */
    var h = RA.length ? 'R' : 'L'; R = rechts(RA.length ? RA : LA, [], st, takt); R.forEach(function (n) { n.h = h; }); L = [];
  } else { R = rechts(RA, LA, st, takt); L = links(LA, R, st, takt.t); }
  var E = loslassen(sauber(R.concat(L)), 12), um = st === 1 ? tonart(E) : 0;
  if (um) { var lo = 200, hi = 0; E.forEach(function (n) { lo = Math.min(lo, n.p); hi = Math.max(hi, n.p); }); if (lo + um < 21 || hi + um > 108) um = 0; else E.forEach(function (n) { n.p += um; }); }
  return { n: E, um: um, tempo: takt.aus || takt.t, flott: !!takt.flott };
}

/* Wie schwer ist eine Notenliste wirklich: Anschläge je Sekunde an den dichten Stellen, Akkorde, Griffweite, Sprünge, schwarze Tasten. Rund 0 bis 10 */
function mass(N, tp) {
  var ges = 0, je = { L: 0, R: 0 };
  ['L', 'R'].forEach(function (h) {
    var A = anschlaege(N, h); if (A.length < 2) return;
    var sp = 0, viel = 0, weit = 0, sw = 0, d = [], T = {};
    A.forEach(function (x, i) {
      T[Math.floor(x.s / 2)] = (T[Math.floor(x.s / 2)] || 0) + 1; viel += Math.min(4, x.t.length) - 1; weit += Math.max(0, x.hoch.p - x.tief.p - 9) / 4; sw += schwarz(x.hoch.p);
      if (i && x.s - A[i - 1].s < 1) sp += Math.max(0, Math.abs(x.tief.p - A[i - 1].tief.p) - 7) / 12;
    });
    Object.keys(T).forEach(function (k) { d.push(T[k] / 2); }); d.sort(function (a, b) { return a - b; });
    var n = A.length; je[h] = 0.75 * (tp || 1) * d[Math.floor(d.length * 0.85)] + 1.1 * viel / n + 1.2 * weit / n + 2.2 * sp / n + 0.8 * sw / n;
  });
  ges = Math.max(je.L, je.R) + 0.45 * Math.min(je.L, je.R); return +ges.toFixed(2);
}
G.KTStufen = { stufe: stufe, mass: mass, NAMEN: ['', 'Leicht', 'Mittel', 'Schwer'] };
})(typeof window !== 'undefined' ? window : globalThis);
