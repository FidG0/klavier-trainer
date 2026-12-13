/* Klavier Trainer: Noten aus der KI-Ausgabe herausziehen (12.12.2026, Import härten).
   Gleiches Ergebnis wie BP.extract aus bp.bundle.js (basic-pitch „outputToNotesPoly“ mit Melodia-Trick),
   aber schnell: Das Original sucht für jeden weiteren Ton das Maximum der ganzen Tabelle neu (bei 8 Minuten
   über 100 s Stillstand). Hier werden die Kandidaten einmal sortiert und der Reihe nach abgearbeitet.
   Eingabe: F und O als Float32Array mit nF Zeilen zu je 88 Tasten (Rahmen und Anschläge). */
(function (G) {
  var K = 88, MIDI0 = 21, MAXI = 87;
  var FFT_HOP = 256, SR = 22050, WIN = Math.floor(SR / FFT_HOP) * 2, OVL = SR * 2 - FFT_HOP, ADJ = FFT_HOP / SR * (WIN - OVL / FFT_HOP) + 0.0018;
  function sec(fr) { return fr * FFT_HOP / SR - ADJ * Math.floor(fr / WIN); }

  function extractFrames(F, O, nF, onsetT, frameT, minLen, energyTol) {
    var n = nF, N = n * K, i, j, k;
    /* abgeleitete Anschläge (inferOnsets, Abstand 1 und 2 Rahmen, Minimum, nicht negativ, erste 2 Zeilen 0) */
    var D = new Float64Array(N), maxO = 0, maxD = 0;
    for (i = 0; i < N; i++) if (O[i] > maxO) maxO = O[i];
    for (i = 0; i < n; i++) for (k = 0; k < K; k++) {
      var f = F[i * K + k], d1 = f - (i >= 1 ? F[(i - 1) * K + k] : 0), d2 = f - (i >= 2 ? F[(i - 2) * K + k] : 0), d = Math.min(d1, d2);
      d = Math.max(d, 0); if (i < 2) d = 0; D[i * K + k] = d; if (d > maxD) maxD = d;
    }
    var M = new Float64Array(N);
    for (i = 0; i < N; i++) M[i] = Math.max(O[i], maxO * D[i] / maxD);
    D = null;
    /* Spitzen je Taste über die Zeit (strikt größer als die Nachbarn), Reihenfolge wie im Original: Zeile, dann Taste, rückwärts */
    var ps = [];
    for (i = 0; i < n; i++) for (k = 0; k < K; k++) {
      var v = M[i * K + k], pk = true;
      if (i > 0 && !(v > M[(i - 1) * K + k])) pk = false;
      if (pk && i < n - 1 && !(v > M[(i + 1) * K + k])) pk = false;
      if (pk && v > onsetT) ps.push(i * K + k);
    }
    M = null;
    var g = new Float32Array(F), out = [], p = n;
    function zero(r, c) { var b = r * K + c; g[b] = 0; if (c < MAXI) g[b + 1] = 0; if (c > 0) g[b - 1] = 0; }
    function amp(a, b, c) { var s = 0; for (var r = a; r < b; r++) s += F[r * K + c]; return s / (b - a); }
    for (j = ps.length - 1; j >= 0; j--) {
      var y = (ps[j] / K) | 0, w = ps[j] - y * K;
      if (y >= p - 1) continue;
      var C = y + 1, cnt = 0;
      while (C < p - 1 && cnt < energyTol) { if (g[C * K + w] < frameT) cnt++; else cnt = 0; C++; }
      C -= cnt;
      if (C - y <= minLen) continue;
      for (var T = y; T < C; T++) zero(T, w);
      out.push([y, C - y, w + MIDI0, amp(y, C, w)]);
    }
    /* Melodia-Trick: stärkste übrige Stelle zuerst. Werte sinken nur (werden 0), deshalb reicht eine einmal sortierte Liste.
       Gleichstand wie im Original: Feld (0,0) zuerst, sonst frühere Zeile, in der Zeile die höhere Taste. */
    var cand = [];
    for (i = 0; i < N; i++) if (g[i] > frameT) cand.push(i);
    var val = new Float32Array(g);
    cand.sort(function (a, b) {
      var d = val[b] - val[a]; if (d) return d;
      if (a === 0) return -1; if (b === 0) return 1;
      var ra = (a / K) | 0, rb = (b / K) | 0; if (ra !== rb) return ra - rb;
      return (b - rb * K) - (a - ra * K);
    });
    for (j = 0; j < cand.length; j++) {
      var idx = cand[j]; if (g[idx] !== val[idx]) continue;   /* schon gelöscht */
      if (!(g[idx] > frameT)) break;
      var yy = (idx / K) | 0, bb = idx - yy * K;
      g[idx] = 0;
      var w2 = yy + 1, c2 = 0;
      while (w2 < p - 1 && c2 < energyTol) { if (g[w2 * K + bb] < frameT) c2++; else c2 = 0; zero(w2, bb); w2++; }
      var vEnd = w2 - 1 - c2;
      w2 = yy - 1; c2 = 0;
      while (w2 > 0 && c2 < energyTol) { if (g[w2 * K + bb] < frameT) c2++; else c2 = 0; zero(w2, bb); w2--; }
      var st = w2 + 1 + c2;
      if (vEnd - st > minLen) out.push([st, vEnd - st, bb + MIDI0, amp(st, vEnd, bb)]);
    }
    return out;
  }

  /* wie BP.extract(raw, th): Töne {s, e, p, a} sortiert nach Zeit und Tonhöhe */
  function extract(raw, th) {
    var fr = extractFrames(raw.F, raw.O, raw.n, th.onset, th.frame, th.minLen, 11);
    var r = fr.map(function (x) { var s = sec(x[0]); return { s: s, e: s + (sec(x[0] + x[1]) - s), p: x[2], a: x[3] }; });
    r.sort(function (a, b) { return a.s - b.s || a.p - b.p; });
    return r;
  }
  G.KTNotes = { extract: extract, K: K };
})(typeof self !== 'undefined' ? self : this);
