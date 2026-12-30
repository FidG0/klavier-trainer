/* Klavier Trainer: nahe Bildführung (30.12.2026, Schalter nah30, seit 30.12. an, Rückfall ?nah30=0). Nur Hochformat.
   Anlass: Unsere Bühne zeigt im Hochformat fast immer rund 30 weiße Tasten, die Hand wird dadurch klein. Hier wird die Fahrt für das ganze Stück
   vorausgeplant: so nah, wie die sichtbaren Noten und die spielenden Hände es zulassen, in wenigen ruhigen Einstellungen mit fester Breite.
   Eine Hand, die lange nichts zu tun hat, darf ganz aus dem Bild; setzt sie wieder ein, ist die Kamera vorher zurückgefahren.
   Warum nie etwas abgeschnitten wird: Der erlaubte Bereich wird erst um r Schritte nach beiden Seiten verengt, dann werden linker Rand und Breite mit
   demselben Fenster (zusammen r Schritte) gemittelt. Jeder gemittelte Rand liegt damit sicher im erlaubten Bereich.
   Eingehängt in app.js (camPlan, frame) und ktexport.js (Clip). Prüfung: node tests/kamera/nah.js, node tests/kamera/noten.js alle 0-60 - '?nah30=1' */
(function (G0) {
'use strict';
var Q = typeof location !== 'undefined' ? (/[?&]nah30=([01])/.exec(location.search) || [])[1] : null;
/* h Schritt in s. box: Halbbreite der drei Mittelungen (r ist ihre Summe). min: so nah höchstens (weiße Tasten). kosten: eine Fahrt lohnt erst, wenn sie genug bringt.
   halt: eine weite Einstellung bleibt mindestens doppelt so lange (s). pause: ab so vielen Sekunden ohne Ton darf eine Hand aus dem Bild. rand: Handmitte bis Bildrand,
   raus: Handmitte bis Bildrand, wenn sie ganz draußen ist. boden: Anteil der Höhe unter den Tasten (vorher 0,25), bodenClip im Hochformat-Video. kc: Tasten höchstens so hoch */
var N = { h: 0.1, box: 5, min: 15.5, kosten: 1, halt: 1.5, pause: 6, rand: 2.8, raus: 2.9, boden: 0.125, bodenClip: 0.15, kc: 0.42 };
function an(set) { return Q ? Q === '1' : !!set && set.nah30 !== false; }
function runMax(A, r) { var n = A.length, o = new Float64Array(n), D = [], a = 0; for (var k = -r; k < n; k++) { var i = k + r; if (i >= 0 && i < n) { while (D.length > a && A[D[D.length - 1]] <= A[i]) D.pop(); D.push(i); } while (a < D.length && D[a] < k - r) a++; if (k >= 0) o[k] = A[D[a]]; } return o; }
function runMin(A, r) { return runMax(A.map(function (x) { return -x; }), r).map(function (x) { return -x; }); }
function box(A, r) { var n = A.length, o = new Float64Array(n), s = 0, k; for (k = -r; k <= r; k++) s += A[Math.max(0, Math.min(n - 1, k))]; for (k = 0; k < n; k++) { o[k] = s / (2 * r + 1); s += A[Math.min(n - 1, k + r + 1)] - A[Math.max(0, k - r)]; } return o; }
/* Breite je Zeitpunkt: Stufen fester Breite, nie unter dem Bedarf. Gewicht: Verlust an Nähe mal Zeit, dazu feste Kosten je Fahrt (kürzester Weg über alle Stufen) */
function stufen(need, tw, min, kosten, je) {
  var n = Math.ceil(need.length / je), L = [], w, i, k, j; for (w = min; w < tw; w += 0.5) L.push(w); L.push(tw);
  var m = L.length, D = new Float64Array(m), von = [], ge = L.map(function (w) { return Math.log(w / min) * je * N.h; });
  for (i = 0; i < n; i++) {
    var b = 0, nd = 0, f = new Int16Array(m); for (j = 1; j < m; j++) if (D[j] < D[b]) b = j; for (k = i * je; k < Math.min(need.length, i * je + je); k++) nd = Math.max(nd, need[k]);
    var E = new Float64Array(m), g = i ? D[b] + kosten : 0; for (j = 0; j < m; j++) { f[j] = i && g < D[j] ? b : j; E[j] = Math.min(D[j], i ? g : D[j]) + ge[j] + (L[j] < nd - 1e-6 && j < m - 1 ? 1e6 : 0); }
    D = E; von.push(f);
  }
  var c = 0, o = new Float64Array(need.length); for (j = 1; j < m; j++) if (D[j] < D[c]) c = j;
  for (i = n - 1; i >= 0; i--) { for (k = i * je; k < Math.min(need.length, i * je + je); k++) o[k] = L[c]; c = von[i][c]; } return o;
}
/* o: { noten: [{s, e, h, u0, u1}], hand: {L: function (t) Handmitte oder null, R: ...}, fall, tw: Tasten insgesamt, min (sonst N.min), clip: {a, halt} oder nichts }
   Ergebnis wie camPlan in app.js: t0, n, s linker Rand und w Breite je Schritt */
function plan(o) {
  var A = o.noten; if (!A.length) return null; var h = N.h, clip = o.clip, bx = clip ? 3 : N.box, r = bx * 3, vor = (o.fall || 2.2) + 0.1, t0 = 1e9, t1 = -1e9, k, i;
  if (clip) A = A.filter(function (m) { return m.e > clip.a - 0.05 && m.s < clip.halt; });
  if (!A.length) return null;
  A.forEach(function (m) { t0 = Math.min(t0, m.s); t1 = Math.max(t1, m.e); }); t0 -= 5; t1 += 5;
  var n = Math.ceil((t1 - t0) / h) + 1, lo = new Float64Array(n).fill(1e9), hi = new Float64Array(n).fill(-1e9), min = Math.min(o.tw, Math.max(N.min, o.min || 0));
  var ix = function (t) { return Math.max(0, Math.min(n - 1, Math.floor((t - t0) / h))); }, H = ['L', 'R'].filter(function (q) { return o.hand[q]; }), erste = null, zweite = 1e9;
  /* Clip: Er zeigt, niemand spielt mit. Setzt eine Hand erst später ein, beginnt das Bild nah auf der ersten, und die Kamera fährt zum Einsatz der zweiten zurück:
     deren erste Noten dürfen bis kurz vor dem Anschlag außerhalb des Bilds sein. Beim Üben gilt das nie */
  var ein = {}; A.forEach(function (m) { ein[m.h] = Math.min(ein[m.h] == null ? 1e9 : ein[m.h], m.s); });
  if (clip && ein.L != null && ein.R != null && Math.abs(ein.L - ein.R) > 0.9) { erste = ein.L < ein.R ? 'L' : 'R'; zweite = ein[erste === 'L' ? 'R' : 'L']; }
  var spaet = zweite - 0.1;   /* ab hier muss alles drin sein */
  A.forEach(function (m) { var a = m.s - vor; if (erste && m.h !== erste && a < spaet) a = Math.min(m.s, spaet); for (var k = ix(a), e = ix(m.e) + 1; k <= e && k < n; k++) { lo[k] = Math.min(lo[k], m.u0 - 0.4); hi[k] = Math.max(hi[k], m.u1 + 0.4); } });
  /* Wann ist eine Hand da: von dem Moment, in dem ihre erste Note zu sehen ist, bis kurz nach der letzten. Kürzere Pausen bleibt sie im Bild */
  var X = {}, da = {};
  H.forEach(function (q) {
    var x = X[q] = new Float64Array(n), d = da[q] = new Uint8Array(n), M = A.filter(function (m) { return m.h === q; }).sort(function (a, b) { return a.s - b.s; }), end = -1e9;
    for (k = 0; k < n; k++) { var c = o.hand[q](t0 + k * h); x[k] = c == null ? NaN : c; }
    if (!M.length) return;
    M.forEach(function (m) { var a = m.s - vor; if (erste && q !== erste && a < spaet) a = Math.min(m.s, spaet); if (a - end < N.pause && end > -1e8) a = end; for (k = ix(a); k <= ix(Math.max(m.e, end) + 0.5); k++) d[k] = 1; end = Math.max(end, m.e + 0.5); });
  });
  H.forEach(function (q) { for (k = 0; k < n; k++) if (da[q][k] && X[q][k] === X[q][k]) { lo[k] = Math.min(lo[k], X[q][k] - N.rand); hi[k] = Math.max(hi[k], X[q][k] + N.rand); } });
  /* Stille Hand: passt sie in dieser ganzen Pause neben das Bild, dann bleibt sie draußen, sonst gehört sie ganz hinein, nie halb */
  var ab = new Float64Array(n).fill(-1e9), bis = new Float64Array(n).fill(1e9);   /* linker Rand mindestens ab, rechter höchstens bis */
  H.forEach(function (q) {
    var d = da[q], x = X[q], an = H.filter(function (p) { return p !== q; })[0]; for (k = 0; k < n; k++) {
      if (d[k] || x[k] !== x[k]) continue; for (i = k; i < n && !d[i];) i++;
      var ok = !!an, li = 1e9, re = -1e9, xl = -1e9, xr = 1e9, j; for (j = k; j < i; j++) { xl = Math.max(xl, x[j]); xr = Math.min(xr, x[j]); }
      for (j = k; j < i; j++) { li = Math.min(li, lo[j]); re = Math.max(re, hi[j]); }
      if (li > 1e8) ok = false; else if (q === 'L') ok = ok && xl + N.raus <= li; else ok = ok && xr - N.raus >= re;
      for (j = k; j < i; j++) if (ok) { if (q === 'L') ab[j] = Math.max(ab[j], x[j] + N.raus); else bis[j] = Math.min(bis[j], x[j] - N.raus); } else if (lo[j] < 1e8 || !clip) { lo[j] = Math.min(lo[j], x[j] - N.rand); hi[j] = Math.max(hi[j], x[j] + N.rand); }
      k = i;
    }
  });
  /* Stellen ganz ohne Ton und Hand: der Ausschnitt davor, am Anfang der danach */
  var l0 = 1e9, h0 = -1e9; for (k = 0; k < n; k++) if (lo[k] < 1e8) { l0 = lo[k]; h0 = hi[k]; break; } for (k = 0; k < n; k++) if (lo[k] < 1e8) { l0 = lo[k]; h0 = hi[k]; } else { lo[k] = l0; hi[k] = h0; }
  for (k = 0; k < n; k++) { lo[k] = Math.max(0, lo[k]); hi[k] = Math.min(o.tw, hi[k]); }
  lo = runMin(lo, r); hi = runMax(hi, r);
  var need = new Float64Array(n); for (k = 0; k < n; k++) need[k] = hi[k] - lo[k];
  var w = stufen(runMax(need, clip ? 0 : Math.round(N.halt / h)), o.tw, min, N.kosten, clip ? 1 : 5), s = new Float64Array(n), u = new Float64Array(n), v = new Float64Array(n);
  for (k = 0; k < n; k++) {
    var a = Math.max(0, hi[k] - w[k]), b = Math.min(o.tw - w[k], lo[k]); if (b < a) b = a;
    if (ab[k] > a && ab[k] <= b) a = ab[k]; if (bis[k] - w[k] < b && bis[k] - w[k] >= a) b = bis[k] - w[k]; u[k] = a; v[k] = b; s[k] = (a + b) / 2;
  }
  /* ruhigster Weg im erlaubten Schlauch: mitteln und wieder hineinschieben, erst grob, dann fein */
  [60, 40, 25, 15, 8, 4].forEach(function (R) { for (var z = 0; z < 25; z++) { s = box(s, R); for (k = 0; k < n; k++) s[k] = Math.max(u[k], Math.min(v[k], s[k])); } });
  for (i = 0; i < 3; i++) { s = box(s, bx); w = box(w, bx); }
  for (k = 0; k < n; k++) s[k] = Math.max(0, Math.min(o.tw - w[k], s[k]));
  return { t0: t0, n: n, s: s, w: w };
}
G0.KTNah = { an: an, plan: plan, N: N };
})(typeof window !== 'undefined' ? window : globalThis);
