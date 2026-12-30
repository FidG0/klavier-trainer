/* Klavier Trainer: eigene Finger (30.12.2026, Schalter finger30, seit 30.12. an, Rückfall ?finger30=0).
   In „Noten prüfen“ einen Ton antippen und den Finger 1 bis 5 wählen. Der gewählte bleibt fest, die automatischen direkt daneben rechnen sich neu dazu, der Rest des Stücks bleibt.
   Gespeichert je Stück im Feld fw der Noten: [Taste, Zeit, Finger, Hand]. Absichtlich nicht in S.korr: das hielte die automatische Neuerkennung an (erkAlt in app.js).
   Zugeordnet wird über Taste, Zeit und Hand, darum gilt die Wahl auch nach „Neu analysieren“, in den leichteren Stufen und in einer anderen Tonart, soweit es den Ton dort gibt.
   Läuft ohne Browser, Prüfung: tests/finger/pruefen.js */
(function (G) {
'use strict';
var Q = typeof location !== 'undefined' ? (/[?&]finger30=([01])/.exec(location.search) || [])[1] : null;
var NAH = 0.13, GRIFF = 0.06, STUFEN = 12, SEK = 4, PAUSE = 0.9, TREU = 1.5;   /* NAH wie in ktpruefen.js, GRIFF wie planHand in app.js */
function an(set) { return Q ? Q === '1' : !!set && set.finger30 !== false; }
/* nur gültige Einträge, auch aus fremden Sicherungen */
function rein(L) {
  return (Array.isArray(L) ? L : []).slice(0, 5000).filter(function (x) { return Array.isArray(x) && x[0] % 1 === 0 && x[0] >= 0 && x[0] <= 127 && typeof x[1] === 'number' && isFinite(x[1]) && x[1] >= 0 && x[2] % 1 === 0 && x[2] >= 1 && x[2] <= 5 && (x[3] === 'L' || x[3] === 'R'); }).map(function (x) { return x.slice(0, 4); });
}
/* L auf die Noten legen (n.fw). um: Halbtöne, um die N gegenüber dem Original verschoben ist. Je Eintrag höchstens ein Ton, der nächste gewinnt */
function anwenden(N, L, um) {
  var P = {}, A = [], z = 0; N.forEach(function (n) { if (n.fw) n.fw = 0; }); if (!L || !L.length) return 0;
  N.forEach(function (n) { (P[n.p] = P[n.p] || []).push(n); });
  L.forEach(function (x, i) { (P[x[0] + (um || 0)] || []).forEach(function (n) { var d = Math.abs(n.s - x[1]); if (d < NAH && n.h === x[3]) A.push([d, i, n, x[2]]); }); });
  var weg = {}; A.sort(function (a, b) { return a[0] - b[0]; }).forEach(function (a) { if (weg[a[1]] || a[2].fw) return; weg[a[1]] = 1; a[2].fw = a[3]; z++; }); return z;
}
/* Töne, die dieselbe Hand zugleich greift, vom Daumen aus */
function griff(N, n) {
  var g = null, aus = [n]; N.filter(function (x) { return x.h === n.h && Math.abs(x.s - n.s) < 3; }).sort(function (a, b) { return a.s - b.s; }).some(function (x) { if (!g || x.s - g.s >= GRIFF || x.gl) { if (g && g.n.indexOf(n) >= 0) return true; g = { s: x.s, n: [x] }; } else g.n.push(x); return false; });
  if (g && g.n.indexOf(n) >= 0) aus = g.n; var sd = n.h === 'L' ? -1 : 1; return aus.sort(function (a, b) { return (a.p - b.p) * sd; });
}
/* welche Finger gehen für diesen Ton? Im Griff bleibt für jeden Ton daneben ein eigener Finger übrig */
function moeglich(N, n) { var g = griff(N, n), m = g.length, i = g.indexOf(n); return [1, 2, 3, 4, 5].map(function (f) { return m > 5 ? f === Math.min(i, 4) + 1 : f > i && f <= 5 - (m - 1 - i); }); }
function frei(L, n) { var b = -1, bd = NAH; L.forEach(function (x, i) { var d = Math.abs(x[1] - n.s); if (x[0] === n.p && d < bd) { bd = d; b = i; } }); if (b >= 0) L.splice(b, 1); return b >= 0; }
/* der letzte Tipp gewinnt: eine frühere Wahl im selben Griff, die nicht mehr dazu passt, wird wieder automatisch */
function setzen(N, L, n, f) {
  var g = griff(N, n), i = g.indexOf(n); frei(L, n);
  g.forEach(function (m, j) { if (m !== n && m.fw && (j < i ? f - m.fw < i - j : m.fw - f < j - i)) frei(L, m); });
  L.push([n.p, +n.s.toFixed(3), f, n.h]); return L;
}
/* Aufruf aus finger24 (app.js), wenn eine Hand feste Finger hat: st ist die fertige automatische Rechnung. Rund um jeden Finger, der davon abweicht, wird neu gewählt
   (bis zur nächsten Pause, höchstens 12 Anschläge oder 4 s), überall sonst bleibt der automatische stehen. Schulgriffe und Figuren zählen dort nicht mehr, sie gelten für den alten Fingersatz */
function eng(st) {
  var auf = [], i, k;
  st.forEach(function (s, k) {
    if (!s.ps.some(function (n) { return n.fw && n.fw !== n.hf; })) return;
    [-1, 1].forEach(function (r) { for (i = k; st[i] && Math.abs(i - k) <= STUFEN && Math.abs(st[i].s - s.s) <= SEK && (i === k || Math.abs(st[i].s - st[i - r].s) <= PAUSE); i += r) auf[i] = true; });
  });
  for (k = 0; k < st.length; k++) {
    var s = st[k], alt = s.ps.map(function (n) { return n.hf; }).join(''); s.P1 = s.P2 = s.H = null;
    if (!auf[k]) { s.K = s.K.filter(function (g) { return g.f.join('') === alt; }).slice(0, 1); continue; }
    if (s.gl) { if (s.ps[0].fw) s.K = [{ f: [s.ps[0].fw], c: 0 }]; continue; }
    var fehl = function (g) { return s.ps.reduce(function (z, n, i) { return z + (n.fw && n.fw !== g.f[i] ? 1 : 0); }, 0); }, m = Math.min.apply(null, s.K.map(fehl));   /* passt nach einer Neuerkennung nicht mehr alles in einen Griff, so viel wie möglich */
    s.K = s.K.filter(function (g) { return fehl(g) === m; }).map(function (g) { return { f: g.f, c: g.b + (g.f.join('') === alt ? 0 : TREU) }; });
  }
}
var X = { an: an, rein: rein, anwenden: anwenden, griff: griff, moeglich: moeglich, frei: frei, setzen: setzen, eng: eng };
if (typeof module !== 'undefined' && module.exports) module.exports = X; G.KTFinger = X;
})(typeof window !== 'undefined' ? window : globalThis);
