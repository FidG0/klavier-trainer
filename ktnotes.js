/* Klavier Trainer: Noten aus der KI-Ausgabe herausziehen (12.12.2026, Import härten).
   Gleiches Ergebnis wie BP.extract aus bp.bundle.js (basic-pitch „outputToNotesPoly“ mit Melodia-Trick),
   aber schnell: Das Original sucht für jeden weiteren Ton das Maximum der ganzen Tabelle neu (bei 8 Minuten
   über 100 s Stillstand). Hier werden die Kandidaten einmal sortiert und der Reihe nach abgearbeitet.
   Eingabe: F und O als Float32Array mit nF Zeilen zu je 88 Tasten (Rahmen und Anschläge). */
(function (G) {
  var K = 88, MIDI0 = 21, MAXI = 87;
  var FFT_HOP = 256, SR = 22050, WIN = Math.floor(SR / FFT_HOP) * 2, OVL = SR * 2 - FFT_HOP, ADJ = FFT_HOP / SR * (WIN - OVL / FFT_HOP) + 0.0018;
  function sec(fr) { return fr * FFT_HOP / SR - ADJ * Math.floor(fr / WIN); }

  /* 13.12.2026 (Erkennung beim Import): zwei Arten falscher Anschläge, gemessen an selbst erzeugten Aufnahmen mit bekannten Tönen.
     1) Zacke im Anstieg: Die Anschlagkurve steigt mit einer kleinen Delle an, die erste Spitze kam 40 bis 90 ms zu früh und ergab
        einen zweiten, falschen Ton. Eine Spitze zählt nicht, wenn bis 8 Rahmen später eine höhere kommt und die Kurve dazwischen nicht
        unter 75 % der kleineren Spitze fällt (gleiches nach vorne).
     2) Gehaltener Ton bekommt einen Schein-Anschlag, wenn andere Töne einsetzen (Präludium: der gehaltene Basston wurde bei jedem
        Ton der Brechung neu angeschlagen). Das passiert, wenn gleichzeitig eine andere Taste klar stärker anschlägt. Dann gilt: Klingt die
        Taste schon (Rahmen davor über 0,35), muss die Spitze klar über der Schwelle (+0,15) liegen oder der Rahmenwert sichtbar steigen.
        Echte schnelle Tonwiederholungen (ohne stärkeren Anschlag daneben) bleiben so erhalten. */
  function otherOnset(M, n, i, k, lim) {
    for (var j = Math.max(0, i - 1); j <= Math.min(n - 1, i + 1); j++) for (var q = 0; q < K; q++) if (q !== k && M[j * K + q] >= lim) return true;
    return false;
  }
  var IV = [12, -12, 19, -19, 24, -24];
  function realPeak(M, F, n, i, k, v, onsetT) {
    var j, lo;
    for (j = i + 1, lo = v; j < n && j <= i + 8; j++) { var u = M[j * K + k]; if (u < lo) lo = u; if (lo < 0.75 * v) break; if (u > v) return false; }
    for (j = i - 1, lo = v; j >= 0 && j >= i - 8; j--) { var w = M[j * K + k]; if (w < lo) lo = w; if (lo < 0.75 * v) break; if (w >= v) return false; }
    if (i >= 3) {
      var pre = Math.min(F[(i - 3) * K + k], F[(i - 2) * K + k], F[(i - 1) * K + k]);
      /* 3) gehaltener Ton wird neu „angeschlagen“, wenn seine Oktave (oder Duodezime, Doppeloktave) angeschlagen wird: gleiche Obertöne */
      if (pre >= 0.35 && v < 0.8) for (var a = 0; a < IV.length; a++) {
        var q = k + IV[a]; if (q < 0 || q >= K) continue;
        for (j = Math.max(0, i - 1); j <= Math.min(n - 1, i + 1); j++) if (M[j * K + q] >= v) return false;
      }
      if (pre >= 0.35 && v < onsetT + 0.15 && otherOnset(M, n, i, k, v + 0.1)) {
        var post = 0; for (j = i; j <= i + 3 && j < n; j++) if (F[j * K + k] > post) post = F[j * K + k];
        if (post - F[(i - 1) * K + k] < 0.1) return false;
      }
    }
    return true;
  }

  function extractFrames(F, O, nF, onsetT, frameT, minLen, energyTol, clean, melodia) {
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
      if (pk && v > onsetT && clean) pk = realPeak(M, F, n, i, k, v, onsetT);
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
    /* 13.12.2026: Dieser zweite Durchgang macht Töne aus Rahmen ohne Anschlag. Bei den Testaufnahmen waren das fast nur Schein-Töne
       (Treffsicherheit 86,8 % mit, 88,8 % ohne). Er läuft nur noch, wenn ausdrücklich empfindlich gesucht wird (melodia). */
    if (melodia) for (i = 0; i < N; i++) if (g[i] > frameT) cand.push(i);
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
    var fr = extractFrames(raw.F, raw.O, raw.n, th.onset, th.frame, th.minLen, 11, th.clean !== false, th.melodia !== false);
    var r = fr.map(function (x) { var s = sec(x[0]); return { s: s, e: s + (sec(x[0] + x[1]) - s), p: x[2], a: x[3] }; });
    r.sort(function (a, b) { return a.s - b.s || a.p - b.p; });
    return r;
  }
  /* 22.12.2026 (Klavier-KI, ktki.js): Noten aus Anschlag (O) und Klang (F) je 32 ms. Der Anschlag ist ein kurzer Buckel über 2 bis 4 Bilder.
     Sein Schwerpunkt ergibt die Zeit genauer als das 32-ms-Raster (Streuung 5 bis 9 ms statt 16). Fällt der Buckel zwischendrin unter 70 % der
     Spitze und steigt wieder, sind es zwei Anschläge (Tonwiederholung). Werte an 36 Aufnahmen mit zwei verschiedenen Klavieren eingestellt.
     hi: ab dieser Sicherheit zählt ein Anschlag. */
  var KIH = 512 / 16000, KIOFF = -0.018;
  function extractKi(raw, hi) {
    var O = raw.O, F = raw.F, n = raw.n, out = [], lo = Math.min(0.1, hi * 0.6), dip = 0.7, ft = 0.8;
    for (var k = 0; k < K; k++) {
      var st = [], i = 0;
      var close = function (a, b, m) {   /* Buckel von a bis b (einschließlich), Spitze bei m */
        var v = O[m * K + k]; if (v < hi) return;
        var sw = 0, sx = 0; for (var q = Math.max(a, m - 2); q <= Math.min(b, m + 2); q++) { var w = O[q * K + k]; sw += w; sx += w * q; }
        st.push({ t: sx / sw, m: m, v: v });
      };
      while (i < n) {
        if (!(O[i * K + k] > lo)) { i++; continue; }
        var a = i, m = i, peak = O[i * K + k], low = peak;
        for (i++; i < n && O[i * K + k] > lo; i++) {
          var u = O[i * K + k];
          if (low < dip * peak && u > low / dip && u > hi) { close(a, i - 1, m); a = m = i; peak = low = u; }
          else if (u > peak && low >= dip * peak) { peak = low = u; m = i; }
          else if (u > peak) { peak = low = u; m = i; }
          else if (u < low) low = u;
        }
        close(a, i - 1, m);
      }
      for (var j = 0; j < st.length; j++) {
        var S = st[j], N = st[j + 1], lim = N ? N.m : n, e = S.m + 1, s0 = Math.max(0, S.t * KIH + KIOFF);
        while (e < lim && F[e * K + k] > ft) e++;
        var en = e * KIH + KIOFF; if (N) en = Math.min(en, N.t * KIH + KIOFF - 0.01);
        out.push({ s: s0, e: Math.max(en, s0 + 0.05), p: k + MIDI0, a: Math.min(1, 0.4 + 0.6 * S.v) });
      }
    }
    out.sort(function (a, b) { return a.s - b.s || a.p - b.p; });
    return out;
  }
  G.KTNotes = { extract: extract, extractKi: extractKi, K: K };
})(typeof self !== 'undefined' ? self : this);
