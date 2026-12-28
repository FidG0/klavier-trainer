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
    var O = raw.O, F = raw.F, n = raw.n, out = [], lo = Math.min(0.1, hi * 0.6), dip = 0.7, ft = 0.8; var neu = G.KTNotes.laenge !== false;
    /* 26.12.2026 schnelle Tonwiederholungen: Nach dem Abfall unter 70 % reicht ein Wiederanstieg um ein Neuntel (vorher um 43 %), damit zählt der zweite Anschlag
       als eigener Kandidat. Ob er echt ist, entscheidet weiter das Sortier-Netz. Gemessen: fehlende Töne 103 auf 97 (Klavier der App) und 97 auf 90 (fremdes Klavier),
       Geistertöne gleich (39 und 152 auf 151). Rückfall zusammen mit der Tonlänge über ?laenge=0. */
    var wd = neu && G.KTNotes.wieder !== false ? 0.9 : dip;   /* wieder = false: nur zum Messen, Tonwiederholungen wie vor dem 26.12. bei neuer Tonlänge */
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
          if (low < dip * peak && u > low / wd && u > hi) { close(a, i - 1, m); a = m = i; peak = low = u; }
          else if (u > peak && low >= dip * peak) { peak = low = u; m = i; }
          else if (u > peak) { peak = low = u; m = i; }
          else if (u < low) low = u;
        }
        close(a, i - 1, m);
      }
      for (var j = 0; j < st.length; j++) {
        var S = st[j], N = st[j + 1], lim = N ? N.m : n, e = S.m + 1, s0 = Math.max(0, S.t * KIH + KIOFF);
        while (e < lim && F[e * K + k] > ft) e++;
        var gr = N ? N.t * KIH + KIOFF - 0.01 : 1e9, en = Math.min(e * KIH + KIOFF, gr), c = { s: s0, e: Math.max(en, s0 + 0.05), p: k + MIDI0, a: Math.min(1, 0.4 + 0.6 * S.v) };
        if (neu) {
          /* 26.12.2026 Tonlänge (Rückfall ?laenge=0): Bei leiseren Tönen eines Griffs bleibt der Klang-Wert unter 0,8, sie endeten sofort. Dazu kam das Ende
             immer erst am nächsten 32-ms-Schritt. Jetzt richtet sich die Schwelle nach der Höhe, die der Ton selbst kurz nach dem Anschlag erreicht (lv),
             und das Ende liegt dort, wo der Wert die Schwelle kreuzt. ea = Länge nach alter Rechnung, die kennt das Sortier-Netz aus seinem Lernstoff. */
          var lv = 0, ln = 0, q; for (q = S.m + 1; q < Math.min(lim, S.m + 5); q++) { lv += F[q * K + k]; ln++; } lv = ln ? lv / ln : 1;
          var th = Math.max(0.05, Math.min(ft, 0.85 * lv)), e2 = S.m + 1; while (e2 < lim && F[e2 * K + k] > th) e2++;
          var fe = e2; if (e2 < lim && e2 > S.m + 1) { var f1 = F[(e2 - 1) * K + k], f0 = F[e2 * K + k]; if (f1 > th && f0 <= th) fe = e2 - 1 + (f1 - th) / (f1 - f0); }
          c.ea = c.e; c.lv = lv; c.gr = gr; c.e = Math.max(Math.min(fe * KIH + KIOFF - 0.03, gr), s0 + 0.05);
        }
        out.push(c);
      }
    }
    out.sort(function (a, b) { return a.s - b.s || a.p - b.p; });
    return out;
  }
  /* 24.12.2026 (Sortier-Netz): Die Klavier-KI meldet neben echten Tönen auch Geister, meist eine Oktave daneben, und ist bei manchen echten unsicher. Statt einer
     festen Schwelle entscheidet ein kleines Netz je Kandidat mit. Gelernt mit tests/erkennung/sortier_ki.py an 135 selbst gemischten Aufnahmen dreier Klaviere.
     Geprüft an einem vierten Klavier: 95,0 auf rund 96 %, freie Stücke mit Pedal 90 auf rund 91,5 %. An der einen echten Aufnahme (Old Doll) unverändert.
     Die Zeile SORT schreibt das Lernskript. */
  var SORT = {mu:[0.236,0.02832,0.08216,0.4341,0.672,0.402,0.09673,0.04773,0.2867,0.2704,0.4995,0.7781,0.7714,0.7398,0.6731,0.5903,0.5118,0.01472,0.04482,0.01556,0.04619,0.1172,0.2049,0.1023,0.1537,0.02818,0.08031,0.02645,0.07515,0.03436,0.09295,0.03203,0.08423,0.02575,0.1548,0.02733,0.1142,0.01834,0.04847,0.01937,0.04208,0.815,0.8163,0.2466,0.2912,0.837,0.321],sd:[0.3657,0.09712,0.09882,0.2688,0.2692,0.2628,0.1108,0.1179,0.3902,0.3792,0.3751,0.3195,0.3269,0.3416,0.362,0.3874,0.4015,0.07937,0.164,0.08582,0.1664,0.2614,0.3632,0.2332,0.3096,0.1329,0.2403,0.1229,0.2243,0.1515,0.2599,0.1436,0.2407,0.1178,0.3086,0.1246,0.2637,0.1141,0.1959,0.1191,0.1784,0.1724,0.173,0.3208,0.1535,0.1122,0.3025],n:[47,32,16],a:[-0.3381,0.0711,-0.0833,-0.3555,-0.2905,-0.1837,0.00501,0.1902,0.02431,0.06906,0.01093,-0.04615,-0.09223,-0.06369,-0.05873,0.02025,0.01502,0.1309,0.07314,0.03736,0.04041,0.0136,-0.001931,0.1312,0.0634,-0.04291,-0.02675,-0.04442,0.0403,0.08603,0.1356,0.05174,0.02598,-0.05436,-0.02242,-0.01512,0.07277,0.0265,-0.02495,0.096,0.08728,-0.03234,-0.01169,0.03383,-0.06475,0.06185,0.1375,0.1729,-0.04726,0.1007,0.1976,0.3399,0.1409,-0.05013,0.1034,-0.0953,-0.02459,-0.1927,-0.01273,-0.0236,0.02164,-0.03372,-0.1702,0.02299,0.0446,0.1345,0.04042,0.1794,0.1961,0.2369,-0.1191,-0.1947,0.04307,0.2936,0.02709,0.2143,-0.04129,-0.2199,-0.03656,-0.2127,-0.4189,-0.1294,-0.04609,-0.08736,-0.02779,-0.04415,0.02815,-0.1312,-0.005149,0.139,0.09596,0.007071,-0.07134,0.1711,-0.08452,-0.2923,0.261,0.07112,0.06836,0.0295,0.04297,-0.0923,-0.2274,-0.2009,-0.2154,0.2973,0.2518,0.04801,0.06805,0.03745,0.01551,0.1439,0.1283,0.04541,0.1679,-0.2661,0.11,0.01453,-0.1216,-0.08792,0.07557,0.0851,-0.2904,-0.04457,-0.2348,0.08767,-0.01506,0.04955,-0.1254,-0.02126,0.08381,-0.02014,-0.02257,-0.03529,0.09566,0.07313,0.1591,0.03371,-0.07512,-0.0763,0.04872,0.1047,-0.1287,0.09586,-0.2064,0.0223,0.123,-0.1108,-0.157,-0.2038,-0.2923,-0.1963,0.2377,0.3571,0.2542,-0.02929,0.03273,-0.01859,-0.1607,0.1501,0.04702,0.1059,-0.1442,-0.277,-0.2035,-0.1504,-0.1961,0.1819,-0.1583,-0.03353,-0.07475,-0.2958,0.107,-0.06417,-0.1952,0.164,0.01206,0.04564,0.04189,-0.123,-0.03239,-0.09075,0.2067,0.09265,0.05982,-0.06272,-0.09226,-0.1186,-0.03004,-0.05795,0.03558,0.2615,0.07126,-0.02988,-0.07213,0.1805,0.1282,0.1202,0.04341,0.1001,0.1751,0.1721,-0.0917,-0.2346,-0.2381,0.1969,0.06079,-0.04322,0.08572,-0.06278,-0.2014,0.1004,0.0328,0.01376,-0.1114,-0.1411,-0.2375,-0.01706,0.1838,-0.1208,-0.2688,0.3086,0.09061,0.1503,-0.007741,0.103,0.05758,0.09342,-0.1091,-0.1452,-0.2298,0.2561,0.02397,-0.01607,0.09407,0.02947,-0.0005174,-0.05562,-0.06443,0.1721,0.1527,-0.03512,-0.2218,-0.04949,-0.1749,-0.181,0.2952,0.1187,0.06033,0.02635,-0.1252,0.1392,-0.0003124,0.05161,-0.2448,-0.07816,-0.4479,0.05659,-0.1912,-0.2732,-0.02161,0.02925,-0.1682,-0.002369,-0.1632,-0.0387,-0.07636,0.1586,-0.02244,0.08173,-0.2173,-0.02401,-0.194,0.1405,-0.07099,-0.2114,0.1524,-0.04549,-0.07837,-0.03656,0.09914,-0.1174,-0.3138,0.3072,0.1173,-0.01079,-0.1769,-0.005921,-0.6007,-0.5671,-0.03066,0.06735,0.1537,0.08756,-0.005622,-0.1802,-0.0506,-0.03218,0.02938,-0.02286,-0.05845,-0.03187,-0.01783,0.04142,-0.003073,0.1881,0.1446,-0.01225,0.09132,0.0374,0.03211,-0.03536,0.1649,0.194,0.1383,0.1137,-0.1415,0.02195,0.07088,0.01198,-0.07128,0.085,-0.006303,-0.07805,0.331,0.09063,0.01431,0.007656,0.1413,0.2089,-0.1309,-0.1037,0.3352,0.3732,0.08664,-0.09438,0.05177,0.1827,0.1056,0.2315,0.0627,0.04353,0.2035,0.1254,-0.2281,-0.08324,0.1297,0.1669,-0.1852,0.08847,0.02544,-0.05792,-0.157,-0.0655,-0.0007869,-0.08597,-0.2373,0.09852,-0.2549,-0.07024,-0.1976,-0.2481,0.06266,0.1732,-0.07362,0.05979,0.12,4.733e-05,0.05938,-0.1212,-0.2318,-0.004552,0.06529,0.1837,-0.1887,-0.0519,0.2822,-0.04474,-0.02481,0.4426,0.3761,0.1034,-0.09029,0.1155,0.1169,0.1851,0.175,0.08091,0.04283,0.1948,0.03681,0.004419,-0.03525,-0.06233,-0.1176,0.01899,0.2527,0.01036,-0.1466,0.1067,0.06871,0.1268,-0.07814,-0.1164,-0.0872,-0.004893,0.2008,0.1324,-0.06433,0.1258,-0.1116,-0.1932,-0.03552,0.05466,-0.1366,0.1049,0.02197,-0.09312,-0.2348,0.183,0.03498,-0.1382,0.04357,-0.2809,0.0175,-0.1548,-0.296,-0.3108,-0.2626,0.0765,0.08075,0.02588,0.06782,0.02599,-0.09551,-0.06386,-0.006374,-0.1631,0.02543,-0.1248,-0.004132,0.02828,-0.0393,0.01686,-0.1498,-0.05206,0.2022,0.2001,0.009972,-0.02588,0.09828,0.07955,0.07657,0.03714,-0.05106,-0.1257,0.09156,0.002768,-0.068,0.007716,0.06416,-0.005081,0.1501,0.04445,0.01695,-0.07643,-0.03835,-0.1263,0.0327,0.02081,0.2163,0.02113,0.1666,0.03108,0.2248,0.1189,0.01736,0.03143,-0.2115,-0.05174,-0.1693,-0.024,-0.04488,0.2159,0.2146,0.328,0.2415,0.09967,-0.03188,0.1161,-0.04212,-0.1575,0.2434,-0.2406,0.1653,-0.02514,-0.1959,-0.1023,0.222,-0.1413,-0.2381,0.004239,0.1982,0.07782,-0.02115,-0.1635,0.2571,0.006263,0.03776,0.004274,0.01744,0.2433,0.1884,-0.1263,0.2453,0.1019,0.001489,0.1427,-0.01029,-0.1245,0.1489,0.1293,0.148,-0.1813,0.08095,-0.03893,0.05144,0.05973,0.07418,0.08302,0.3954,0.4404,0.1045,-0.01423,-0.02164,-0.2448,-0.07356,-0.2187,-0.2038,0.03631,-0.09259,-0.06662,-0.003114,0.01067,-0.08118,0.06612,-0.1679,0.166,-0.1544,0.2363,-0.145,-0.4399,-0.1575,-0.106,-0.0042,0.06625,0.1029,0.01671,0.05323,-0.246,-0.03125,-0.0416,0.1642,0.1143,0.01849,-0.0648,0.1306,0.03094,0.2129,0.1692,0.05483,-0.03547,-0.2483,-0.206,0.0009999,0.2154,0.1479,-0.0709,0.1125,0.0259,0.09709,-0.1649,0.04102,0.193,0.07778,-0.04056,-0.1845,0.1018,0.1382,-0.02302,-0.328,-0.1384,-0.3114,0.2815,0.2952,0.1712,-0.148,0.1199,0.2558,0.1939,0.01579,0.0223,-0.0004926,0.159,-0.1309,0.04199,0.2129,-0.1617,-0.272,-0.1132,0.0224,-0.08479,0.1046,0.1001,-0.01652,0.1741,0.09319,-0.07269,-0.03165,-0.1195,-0.24,0.2017,0.191,0.06525,-0.01955,-0.04787,0.1803,-0.1713,-0.2061,0.09302,0.07416,0.03845,-0.2448,-0.02203,-0.08721,-0.1294,-0.06249,-0.1384,-0.1501,-0.06331,-0.2272,0.04067,0.1239,0.04029,0.0931,0.4253,-0.09172,0.2308,-0.09589,-0.1555,0.08626,-0.04029,0.2203,-0.01151,-0.1183,0.01555,0.02797,0.1464,0.1515,-0.04565,-0.1634,0.1701,0.3351,-0.006238,-0.1906,0.04491,0.05338,0.1006,0.1317,0.2427,0.07929,0.1182,0.1488,0.1561,-0.002958,0.1088,-0.1794,-0.09046,0.2086,-0.07526,-0.08043,-0.05517,-0.08125,-0.07262,0.09387,-0.07625,-0.0516,-0.006879,-0.09913,0.04204,0.09328,-0.08395,-0.0882,-0.151,-0.06362,-0.1683,0.2163,-0.05864,0.02084,0.04248,-0.2528,0.1854,-0.09464,0.04023,-0.005067,0.08537,-0.1612,0.09782,-0.05957,0.2829,0.1237,-0.1099,-0.1021,-0.16,0.006873,-0.02733,-0.0004344,0.1512,0.1955,0.2309,0.1754,-0.09156,-0.03641,-0.2255,0.01974,-0.007422,0.007319,-0.1132,0.04594,-0.2685,-0.05199,0.2305,0.04589,-0.09778,-0.06555,0.1967,0.1577,-0.05291,-0.1118,-0.2976,-0.08309,0.04314,0.08368,0.1593,0.08279,0.1039,0.1822,0.01582,-0.05287,-0.02397,-0.04095,0.1594,0.2317,-0.01689,0.03642,0.1899,0.2461,0.2586,-0.009144,-0.02801,0.1736,0.1498,-0.02443,0.2542,0.1593,0.02065,-0.007385,-0.02121,-0.2761,-0.03233,0.1209,-0.02537,0.2051,0.1554,-0.2181,0.00168,0.1841,-0.1401,0.1466,-0.1549,-0.1446,0.2131,0.14,0.1242,-0.2424,-0.08284,-0.02213,-0.02371,0.0277,-0.06229,0.1952,-0.04467,-0.03834,-0.05342,-0.02072,-0.1252,-0.2536,-0.2116,0.02927,-0.2327,-0.2347,-0.4785,-0.09184,-0.2032,-0.1631,0.2098,0.288,-0.03828,0.0124,0.05422,-0.1074,-0.06953,0.04801,-0.09824,0.0187,-0.02766,0.1312,0.1743,0.1261,-0.0402,0.1155,-0.09267,0.2617,0.1411,0.001215,0.03355,0.04061,-0.001009,0.1267,0.2093,0.1645,-0.0009808,0.1962,0.05381,0.04797,0.1787,0.1022,0.04186,0.04887,-0.03609,0.1704,-0.2181,-0.05022,0.07995,0.3722,0.007968,0.2193,0.01016,-0.1399,0.1972,0.3077,0.1084,-0.1608,-0.02902,0.09488,-0.2025,0.09528,-0.0089,0.1714,0.005196,0.07677,0.09828,-0.01047,-0.1626,0.1104,-0.3185,-0.07191,-0.2337,-0.1787,0.002134,-0.117,-0.258,-0.2885,0.04045,-0.215,0.2088,0.3008,0.07008,-0.1187,-0.1256,-0.08583,-0.1651,-0.2647,0.04485,0.005766,-0.04798,0.02248,-0.1519,-0.2545,0.2378,-0.3315,0.1106,0.04603,0.2487,-0.2803,0.07338,0.06256,0.2327,0.1305,0.07677,0.01546,0.2122,0.1013,0.1913,0.2007,0.09878,-0.03149,-0.07016,-0.2116,-0.3894,-0.0284,0.1673,-0.04915,0.1632,0.2097,-0.06681,-0.02573,-0.1767,0.1163,-0.1555,-0.03909,-0.3187,-0.07524,-0.08917,-0.03639,-0.2453,0.1461,0.1078,-0.0746,-0.09673,0.1085,-0.3533,-0.06263,0.0602,-0.0497,0.2182,0.2155,-0.08162,-0.08415,0.0509,0.124,-0.2387,-0.1603,-0.06339,0.1879,0.2325,-0.05206,-0.1018,0.05089,-0.169,-0.07689,0.05443,0.1193,0.0681,0.2383,0.01649,-0.1007,0.03604,0.1754,-0.142,-0.1908,-0.2482,0.1847,-0.2704,-0.1886,-0.07955,-0.01482,-0.05816,0.003249,-0.1631,-0.1769,-0.232,0.1893,0.1142,-0.136,-0.03928,0.1935,0.1053,-0.1139,0.03223,0.0184,-0.2083,0.09257,0.05024,0.1332,-0.05083,0.0198,0.08814,-0.04039,0.1467,0.2582,0.1393,0.1604,0.02092,0.0916,0.0636,0.1549,0.008608,-0.1701,-0.1033,0.0306,0.1366,0.3872,0.1563,0.05426,-0.1571,0.05314,-0.09122,0.003814,0.2084,0.04937,-0.03647,0.09754,-0.1988,0.08895,-0.08252,-0.1587,-0.1622,-0.126,0.1484,-0.02513,-0.2538,-0.2121,-0.04743,-0.00313,-0.1278,-0.1115,0.09641,0.0788,0.03821,0.02209,0.2109,-0.02575,-0.02116,0.165,0.08359,-0.1504,0.08836,0.1274,0.3769,-0.08538,0.0852,-0.1689,-0.1124,-0.01029,-0.06162,0.07895,0.1305,0.09117,0.1819,0.07767,0.05457,0.01749,-0.04032,-0.3121,0.003806,0.2468,-0.06636,0.1731,-0.07931,0.03048,0.1076,0.05235,0.06261,0.05015,-0.07852,0.1565,-0.1545,-0.05441,0.0289,0.1772,-0.02978,0.2022,-0.07109,0.1839,-0.2718,-0.1571,-0.03968,0.1994,-0.04316,0.05894,0.02214,0.08785,0.1284,0.1255,0.3487,0.1933,0.1108,0.08938,-0.1225,-0.1388,0.04088,-0.005582,0.1413,-0.04344,-0.1468,-0.07359,-0.1757,-0.1018,0.1366,-0.09709,-0.07324,0.1586,0.2506,-0.06094,0.05442,-0.03697,0.08756,0.03647,0.01313,-0.1182,-0.1626,-0.1281,0.03204,-0.1472,-0.0232,-0.1743,-0.05833,-0.1244,-0.01618,-0.1484,-0.1873,-0.08534,-0.1489,-0.2294,0.006211,-0.2276,-0.2183,0.1925,0.04364,-0.1566,0.1102,0.2652,0.1611,-0.1158,-0.06827,-0.09883,-0.194,0.1519,0.0302,0.1782,0.2191,-0.1289,-0.2797,0.1044,-0.2267,-0.09326,-0.221,0.1219,0.04142,-0.1817,-0.1066,-0.1753,-0.03119,0.1698,0.007156,-0.004222,0.255,-0.04285,0.2034,-0.3029,-0.06113,-0.1489,-0.07954,-0.04112,-0.2266,0.2174,0.02162,-0.1693,-0.1913,-0.2538,0.211,-0.2911,-0.04636,0.02516,-0.2362,0.1191,-0.1113,-0.2154,-0.2008,-0.1609,0.085,0.2119,-0.01521,0.02611,0.05101,-0.06374,0.05526,0.02812,-0.1614,-0.06374,-0.07815,0.1448,0.07796,0.154,-0.1229,0.04495,-0.0748,0.2887,0.1832,0.009149,0.1244,0.1823,0.05243,-0.06083,0.08824,0.1019,0.1324,0.1204,-0.05254,0.1078,0.1068,0.127,0.0669,0.06734,-0.03996,0.009021,-0.08671,0.1107,-0.02199,0.3343,0.03841,0.1467,-0.1256,-0.2009,0.09623,0.06969,0.0268,-0.07609,-0.1762,0.1911,0.06136,-0.02261,-0.06613,0.1324,-0.04513,0.1149,-0.06059,0.01511,-0.07899,-0.1617,-0.02611,0.2809,-0.3748,0.06764,-0.02841,-0.2084,-0.1631,-0.02082,-0.2229,0.07299,0.0283,0.03583,-0.1436,0.1864,0.13,0.1152,-0.3397,0.08656,0.07081,-0.2246,0.005292,0.1079,-0.094,-0.2086,0.2366,0.08781,0.3553,0.09403,-0.2344,0.1834,0.1814,-0.3777,-0.3154,-0.2378,-0.001395,0.1252,0.01523,0.09872,0.07167,-0.1082,-0.0001041,0.01371,-0.004149,0.07912,0.05131,0.107,0.1209,0.06893,0.1031,0.1426,0.1175,0.04543,-0.0139,-0.1116,-0.04415,-0.04831,-0.03083,0.0742,0.04871,0.09154,0.01911,0.1388,0.005352,0.01001,0.1119,0.03367,0.007795,-0.001024,0.07766,-0.002309,-0.05869,0.02868,-0.08171,0.1555,0.07137,-0.4333,0.02488,-0.04829,-0.2307,-0.2381,-0.2263,-0.02391,0.0009532,-0.04357,0.1232,0.03064,-0.105,-0.08226,-0.1113,-0.1041,-0.09791,-0.01083,0.08369,0.004612,-0.03325,0.04209,-0.02541,-0.00704,0.2123,0.03232,0.04882,0.1034,0.05731,-0.05698,-0.1059,0.1428,0.127,0.004711,0.2724,0.01796,0.07673,0.1022,0.1429,0.02035,0.1643,-0.02329,-0.06567,-0.07482,0.1306,-0.1494,0.2604,-0.009781,0.2195,0.07509,0.2826,0.4633,0.2582,-0.03166,0.1181,0.1095,-0.01456,-0.1014,0.07872,-0.04683,0.01222,0.02155,0.07924,-0.04326,-0.05972,0.04248,-0.2906,-0.06294,-0.0409,0.2954,0.2224,0.07511,-0.02897,-0.1683,0.1458,0.1296,0.1378,0.08769,0.003092,-0.03914,-0.2219,-0.0527,-0.2727,0.111,0.02804,0.09329,0.02976,-0.06096,0.09838,-0.1457,-0.04744,0.1116,0.1621,-0.1446,-0.001992,0.07667,-0.1443,0.3567,0.2441,0.2389,0.05912,0.2593,-0.08753,-0.1785,-0.03596,0.04351,0.09505,0.1463,0.04361,-0.05934,0.06456,0.08492,0.01658,0.1278,-0.06134,-0.03207,0.019,0.09741,0.02238,-0.1352,-0.03452,0.01782,-0.03937,-0.2672,0.09475,-0.03972,0.01468,-0.1098,-0.1373,-0.1003,0.1357,0.049,-0.0877,0.02961,-0.1215,0.005141,0.2473,0.2333,-0.176,-0.08085,-0.2247,-0.009266,0.1699,-0.01772,-0.01704,0.1179,0.1682,0.143,-0.1946,0.07635,-0.04261,0.1595,0.1828,0.07927,0.0945,0.1209,0.1796,0.2794,0.2655,0.02473,-0.2501,-0.08305,-0.1832,-0.004421,-0.3205,0.1546,-0.08701,0.0644,-0.1417,-0.02925,-0.158,0.07311,-0.02674,0.1218,0.01217,0.1277,-0.08994,-0.05292,-0.3445,-0.2062,0.2662,-0.02923,-0.1181,-0.00925,-0.284,0.1175,-0.07005,0.03423,0.02929],ab:[-0.4902,0.05668,0.3641,0.299,0.2024,0.3179,-0.376,0.246,0.09252,-0.5133,0.1006,0.05283,0.2819,0.2806,0.2155,0.0826,0.4784,-0.3096,0.2014,0.2954,0.2948,0.003634,0.1549,0.1913,0.1743,-0.4473,0.3023,-0.4579,-0.3249,0.2392,0.2267,0.1405],b:[-0.1503,0.2023,0.1921,0.154,0.2462,0.03977,-0.04704,0.2803,0.08014,-0.0981,0.1856,0.0459,-0.0124,0.1409,0.02671,0.1093,0.2933,-0.004184,0.1316,0.1742,0.03916,-0.02866,0.01855,-0.006636,0.1821,-0.04908,0.04016,-0.199,-0.009786,0.07241,0.008206,0.03067,-0.1015,0.2175,0.01315,0.05954,0.2152,0.06167,-0.06731,0.09901,0.1626,-0.0808,0.1644,0.2211,0.1327,0.1123,0.009321,0.1432,0.1936,-0.01118,0.01123,0.1973,0.2532,0.1428,0.177,0.1753,0.1171,-0.01057,0.2916,-0.05274,-0.05014,0.1585,0.1525,0.1147,0.09515,0.02601,0.09174,-0.1062,0.1979,-0.05833,0.2623,-0.04459,-0.1294,0.1916,-0.1952,-0.06225,-0.2041,-0.1276,-0.1775,0.08352,-0.007238,0.1888,-0.236,-0.06533,0.02438,-0.09255,-0.1134,0.1803,-0.05879,0.2396,0.01934,0.2606,0.261,0.03254,-0.1674,0.003056,0.2431,-0.07047,-0.1404,-0.1796,0.08679,0.06147,0.2634,-0.03508,0.03005,-0.1564,-0.1376,-0.09348,0.08648,-0.08384,-0.1215,-0.01467,-0.1307,-0.1046,-0.0002606,-0.04225,-0.126,-0.1429,0.008017,0.01328,-0.05478,-0.07807,0.04354,0.03993,-0.1359,-0.2079,-0.04535,0.0603,0.1182,-0.08624,-0.1018,0.02144,0.2754,-0.08057,0.273,0.02394,-0.1619,0.1441,-0.233,-0.09263,-0.06536,-0.2416,-0.1919,-0.06862,-0.241,0.3104,-0.1993,-0.1164,-0.0171,-0.1148,-0.1529,0.1094,-0.2461,0.1999,0.04392,0.1841,0.2296,-0.2147,-0.05473,0.09438,0.03083,0.06917,-0.1832,-0.08064,-0.008994,-0.1831,0.03476,-0.1063,-0.1054,-0.1607,0.001037,-0.1655,-0.09048,0.008124,0.04792,-0.02983,-0.1143,-0.1026,0.01993,-0.02928,0.0631,0.002009,0.05874,-0.1592,0.06088,-0.1141,-0.09218,-0.04353,-0.06293,-0.02822,0.07266,-0.1497,-0.04144,0.07177,0.1831,0.2739,0.1923,0.275,-0.04142,0.1336,0.135,-0.05472,0.3007,0.2462,-0.005279,0.2152,0.1047,0.05875,0.1084,-0.02867,0.1501,0.08061,0.03307,0.1235,0.05178,0.2463,0.2873,-0.02846,0.1541,-0.08398,-0.03141,0.1498,0.00637,0.2523,-0.06449,0.1908,0.07114,0.09604,0.227,0.07047,-0.03984,0.2807,0.1467,-0.07351,0.06096,0.1145,0.08447,0.1532,0.07759,0.1996,0.06015,-0.006677,0.1857,0.2662,0.2974,0.1778,0.1126,0.07296,0.2479,-0.01908,0.1249,-0.09679,-0.03429,0.2473,0.08426,0.2704,0.2704,-0.08494,-0.01504,-0.1338,0.1962,-0.0369,0.2152,-0.05788,-0.0591,0.1172,-0.3174,-0.05136,-0.2839,-0.05716,-0.1769,-0.08722,-0.1782,0.2817,-0.2151,-0.004998,0.01641,0.05374,-0.05442,0.06763,-0.01664,0.1443,-0.05203,0.009298,0.104,-0.1311,-0.1273,-0.08609,-0.08383,0.1245,0.2051,0.2688,-0.0181,0.2086,-0.1109,0.003734,0.003771,-0.05568,0.1962,0.04649,0.2723,0.2206,0.1195,0.1951,0.0633,-0.007295,0.1155,0.1648,0.06339,0.03378,0.1624,0.1821,0.3086,-0.001825,0.2161,-0.07541,0.04017,0.1625,0.1896,0.234,-0.09878,0.2513,0.16,0.2719,-0.05713,0.2639,-0.02264,0.2694,0.0265,-0.217,0.1577,0.1702,0.189,0.1381,0.2081,0.04361,0.08018,0.02897,0.1482,0.03657,0.1243,0.06273,0.09512,0.09831,0.2595,-0.05884,-0.04265,-0.2216,-0.05208,0.07511,0.1219,-0.006136,-0.1497,-0.1314,-0.05142,0.06185,0.07278,-0.08301,-0.1951,-0.1076,-0.1192,-0.07469,-0.004109,0.01325,-0.00576,-0.02844,-0.1279,-0.07368,-0.0485,-0.1268,-0.08495,-0.07726,-0.201,0.05002,-0.08174,-0.183,0.04922,-0.1358,-0.0006191,0.1116,-0.05753,-0.01018,-0.008363,0.04515,-0.1178,-0.04444,0.1392,0.2678,0.1001,0.2533,-0.1392,0.1984,0.1061,-0.09954,-0.07828,0.06477,0.1387,0.1644,0.2128,0.06826,0.2156,-0.04648,0.009959,0.01614,0.06568,0.01388,-0.02406,-0.09733,0.1374,-0.02697,0.2084,-0.04344,-0.01025,-0.08357,0.07397,0.1978,0.3639,-0.1265,-0.1236,-0.3176,0.1519,-0.173,0.1181,0.01469,-0.04091,-0.04869,-0.2379,0.09516,-0.1604,-0.2259,-0.2322,-0.07555,-0.3273,0.05455,-0.08825,-0.1204,0.01848,-0.2925,0.02771,0.03923,0.01612,0.3277,-0.1597,-0.2932,-0.2793,-0.2066,-0.09559,-0.03521,-0.1513,0.119,0.2012,-0.00827,0.09636,0.2393,-0.2563,0.07071,0.2133,-0.2307,0.03479,0.2847,0.05775,0.05557,0.06184,0.1724,0.2195,-0.07379,0.1597,0.1978,0.2167,0.1006,0.1083,0.1713,0.06092,0.07227,-0.0191,-0.1401,-0.1426,0.1953,0.1512,0.1881,0.1112,-0.04328,-0.08897,-0.2043,0.01082,-0.1791,0.1275,-0.0926,-0.007208,0.07137,-0.08995,-0.1372,-0.273,-0.03472,-0.1287,0.123,-0.1493,0.1264,-0.1945,0.01392,0.02444,-0.1295,0.003534,0.02063,-0.1689,0.1003,-0.01716,0.2683,0.1741,-0.05101,-0.01167,-0.08822],bb:[0.2271,0.184,-0.09569,0.01332,-0.01541,-0.1093,0.2549,0.2175,0.07904,0.3423,0.102,-0.007489,0.3151,0.04734,0.2347,0.008368],c:[0.1951,0.3546,-0.3673,-0.07728,-0.2755,-0.04273,0.186,0.2765,-0.2445,0.2851,0.3022,-0.04815,0.1872,-0.3545,0.1898,-0.1369],cb:[0.05893]};
  /* Merkmale eines Kandidaten für das Sortier-Netz: Anschlag und Klang der Taste selbst rund um den Einsatz, dazu die Tasten, mit denen sie
     Obertöne teilt (dort entstehen Geistertöne), der Abstand zum vorigen und nächsten Anschlag derselben Taste und wie viel gleichzeitig passiert */
  function lgt(v) { v = Math.min(0.999, Math.max(0.001, v)); return Math.log(v / (1 - v)) / 4; }
  var NACH = [-1, 1, -12, 12, -19, 19, -24, 24, -7, 7, -28, 28];
  function merkmale(raw, c) {
    var O = raw.O, F = raw.F, n = raw.n, k = c.p - MIDI0, m = Math.round((c.s - KIOFF) / KIH), x = [], j, q, t;
    function o(t, k) { return t < 0 || t >= n || k < 0 || k >= K ? 0 : O[t * K + k]; } function f(t, k) { return t < 0 || t >= n || k < 0 || k >= K ? 0 : F[t * K + k]; }
    function om(k) { return Math.max(o(m - 1, k), o(m, k), o(m + 1, k)); }
    x.push(lgt(om(k))); for (t = -3; t <= 3; t++) x.push(o(m + t, k));
    [-6, -3, -1, 1, 2, 4, 7, 12, 20].forEach(function (t) { x.push(f(m + t, k)); });
    NACH.forEach(function (d) { x.push(om(k + d), f(m + 3, k + d)); });
    var vor = 40, nach = 40, vw = 0; for (t = 3; t < 40 && vor === 40; t++) if (o(m - t, k) > 0.3) { vor = t; vw = o(m - t, k); } for (t = 3; t < 40 && nach === 40; t++) if (o(m + t, k) > 0.3) nach = t;
    var zahl = 0, mx = 0; for (q = 0; q < K; q++) { var v = om(q); if (v > 0.3) zahl++; if (v > mx) mx = v; }
    x.push(Math.log(vor) / 4, Math.log(nach) / 4, vw, zahl / 8, mx, Math.min(1, (c.ea || c.e) - c.s)); return x;
  }
  function urteil(x) {
    var h = [], g = [], i, j, s, N = SORT, n = N.n;
    for (i = 0; i < n[1]; i++) { s = N.ab[i]; for (j = 0; j < n[0]; j++) s += N.a[i * n[0] + j] * Math.max(-5, Math.min(5, (x[j] - N.mu[j]) / N.sd[j])); h.push(s > 0 ? s : 0); }
    for (i = 0; i < n[2]; i++) { s = N.bb[i]; for (j = 0; j < n[1]; j++) s += N.b[i * n[1] + j] * h[j]; g.push(s > 0 ? s : 0); }
    s = N.cb[0]; for (i = 0; i < n[2]; i++) s += N.c[i] * g[i]; return s / 2 + 2 * (x[0] - lgt(0.4));   /* halb Netz, halb die Sicherheit der Klavier-KI: so verliert auch eine echte Aufnahme nichts */
  }
  /* wie extractKi, mit Sortier-Netz. ab: so sicher muss es sein (0 = eher ja als nein, höher = strenger) */
  function extractSort(raw, ab) {
    var last = {}, out = [];
    extractKi(raw, 0.08).forEach(function (c) {
      var w = urteil(merkmale(raw, c)), v = last[c.p];
      if (w > ab) { c.a = 0.4 + 0.6 / (1 + Math.exp(-2 * w)); out.push(c); last[c.p] = c; }
      else if (v && c.s - v.e < 0.03) v.e = Math.max(v.e, c.e);   /* der verworfene Anschlag hatte den Ton davor abgeschnitten: der klingt weiter */
    });
    /* 26.12.2026: Töne, deren Klang die KI kaum sieht (lv unter 0,5), haben kein verlässliches Ende. Sie enden mit den sicheren Tönen desselben Griffs. */
    for (var x = 0; x < out.length; x++) {
      var c = out[x]; if (c.lv == null || c.lv >= 0.5) continue;
      var es = [], y; for (y = x - 1; y >= 0 && c.s - out[y].s < 0.045; y--) if (out[y].lv >= 0.5) es.push(out[y].e);
      for (y = x + 1; y < out.length && out[y].s - c.s < 0.045; y++) if (out[y].lv >= 0.5) es.push(out[y].e);
      if (es.length) { es.sort(function (a, b) { return a - b; }); c.e = Math.max(c.e, Math.min(c.gr, es[es.length >> 1])); }
    }
    out.forEach(function (c) { delete c.ea; delete c.lv; delete c.gr; });
    return out;
  }
  /* 28.12.2026 genaue Ton-KI (ktohr.js): Töne {s, e, p, g Bewertung, v Stärke}. sv 0 bis 1 aus „Empfindlichkeit“: unter der Mitte fallen unsichere Töne weg */
  function ausOhr(N, sv) {
    var g = sv < 0.5 ? (0.5 - sv) * 6 : 0, x = sv > 0.5 && N.nah ? N.nah.filter(function (n) { return n.g > (0.5 - sv) * 8; }) : [];   /* über der Mitte kommen die knapp verworfenen dazu */
    var out = N.filter(function (n) { return n.g >= g; }).map(function (n) { return { s: n.s, e: Math.max(n.e, n.s + 0.05), p: n.p, a: Math.min(1, 0.4 + n.v / 160), g: n.g }; });
    if (x.length) {
      var by = {}; out.forEach(function (n) { (by[n.p] = by[n.p] || []).push(n); });
      x.forEach(function (n) {
        var L = by[n.p] || [], e = n.s + 0.4; if (L.some(function (m) { return Math.abs(m.s - n.s) < 0.08; })) return;
        L.forEach(function (m) { if (m.s > n.s) e = Math.min(e, m.s - 0.01); else if (m.e > n.s) m.e = Math.max(m.s + 0.03, n.s - 0.01); }); out.push({ s: n.s, e: Math.max(e, n.s + 0.05), p: n.p, a: 0.5, g: n.g });
      });
      out.sort(function (a, b) { return a.s - b.s || a.p - b.p; });
    }
    out.forEach(function (n) { if (n.g < OHR_KLAR) n.u = 2; delete n.g; }); return out;
  }
  var OHR_KLAR = 2.2;   /* darunter liegen fast alle falschen Töne und rund 7 von 100 richtigen (Aria Math) */
  /* 28.12.2026 Bild gegen Ton (Marvin 15:22: „dass die Töne immer richtig erkannt werden“). V: Töne aus den Blöcken im Video, T: Töne der Ton-KI (T.nah: Stellen,
     die knapp kein Ton sind), B: Tasten, die im Bild zu sehen sind (null = alle). Beide Wege irren sich an verschiedenen Stellen, was beide melden, ist sicher.
       Zeit             liegt der Block 40 bis 120 ms neben dem gehörten Anschlag, gilt der gehörte
       Taste daneben    zeigt das Bild zur selben Zeit eine Nachbartaste, die niemand hört, gilt die gehörte Taste
       nur gehört       wird ergänzt, wenn die Ton-KI sicher ist. Sonst steht der Ton in zweifel, die Seite „Noten prüfen“ bietet ihn an
       nur im Bild      bleibt. Hört die Ton-KI dort wenigstens beinahe einen Ton (verdeckt, meist die Oktave eines lauteren), ist er in Ordnung, sonst bekommt er
                        die Marke u = 1. Weg kommt er nur, wenn er neben einem sicheren Ton klebt oder das Video viele solche Töne zeigt (schlecht lesbare Blöcke),
                        und nur dort, wo ringsum und in dieser Lage das meiste zu hören ist: Setzt der Ton aus oder fehlen ihm die Bässe, bleibt das Bild stehen
       Versatz          läuft der Ton neben dem Bild her oder davon, gilt je Stelle der Versatz, bei dem die meisten Töne passen
     Was nur zu hören ist, solange keine Blöcke fallen (Vorspann, Abspann), zählt nicht. Sind es sehr viele (Gesang, zweites Instrument), wird nichts ergänzt.
     Passen Bild und Ton kaum zusammen (andere Musik, Sprecher), bleibt alles beim Bild. Gemessen: tests/erkennung/LIES-MICH.txt, Runde 8.
     Marken: 1 nur gesehen, 2 nur gehört. */
  function abgleich(V, T, B) {
    var r = { einig: 0, nurBild: 0, nurTon: 0, weg: 0, rand: 0, neu: 0, zweifel: [], notes: V }, by = {}, nb = {}, vb = {}, c = [], vm = [], tm = [], ende = 0;
    if (!V.length || !T.length) return r;
    V.sort(function (a, b) { return a.s - b.s || a.p - b.p; });
    var off = versatz(V, T);
    var nah = (T.nah || []).map(function (n) { return { s: n.s - off(n.s), p: n.p, g: n.g }; });
    T = T.map(function (t) { var o = off(t.s); return { s: t.s - o, e: t.e - o, p: t.p, g: t.g, v: t.v }; });
    T.forEach(function (t, j) { (by[t.p] = by[t.p] || []).push(j); });
    V.forEach(function (n) { (vb[n.p] = vb[n.p] || []).push(n); ende = Math.max(ende, n.e); });
    nah.forEach(function (n) { (nb[n.p] = nb[n.p] || []).push(n); });
    function beinahe(p, s) { var g = -99; (nb[p] || []).forEach(function (n) { if (Math.abs(n.s - s) < 0.1 && n.g > g) g = n.g; }); return g; }
    /* Paare bilden, die nächsten zuerst. Über 0,12 s Abstand derselbe Ton nur, wenn beide sonst übrig blieben */
    V.forEach(function (n, i) { (by[n.p] || []).forEach(function (j) { var d = Math.abs(T[j].s - n.s); if (d < 0.2) c.push([d, i, j]); }); });
    c.sort(function (a, b) { return a[0] - b[0]; }).forEach(function (x) { if (vm[x[1]] == null && tm[x[2]] == null) { vm[x[1]] = x[2]; tm[x[2]] = x[1]; } });
    var innen = 0, hat = 0, frei = [], ohne = [], z = V.map(function (n, i) { return { n: n, da: vm[i] != null }; });   /* z: zu hören, ja oder nein */
    T.forEach(function (t, j) {
      if (t.g >= 4 && t.s > V[0].s - 0.5 && t.s < ende + 0.5 && (!B || t.p >= B[0] && t.p <= B[1])) { innen++; if (tm[j] != null) hat++; }
      if (tm[j] == null) frei.push(t);
    });
    var passt = innen >= 20 && hat >= 0.85 * innen && T.length > 0.6 * V.length;
    z.forEach(function (x, i) {
      if (!x.da) { ohne.push(x); return; }
      r.einig++; var n = x.n, t = T[vm[i]], a = Math.abs(t.s - n.s);
      if (passt && a > 0.04 && t.g > (a < 0.12 ? 4 : 6)) { n.s = t.s; n.e = Math.max(n.e, n.s + 0.05); }
    });
    r.nurBild = ohne.length; r.nurTon = frei.length;
    if (!passt) return r;
    /* Nachbartaste: das Bild meint denselben Ton. Betrifft es viele, stimmt etwas anderes nicht (Ton in anderer Tonart), dann bleibt das Bild */
    var nb1 = [], belegt = {};
    ohne.forEach(function (x) {
      var n = x.n, b = -1; frei.forEach(function (t, k) { var d = Math.abs(t.p - n.p); if (!belegt[k] && t.g >= 3 && d >= 1 && d <= 2 && Math.abs(t.s - n.s) < 0.08 && (b < 0 || d < Math.abs(frei[b].p - n.p))) b = k; });
      if (b >= 0 && beinahe(n.p, n.s) <= -7) { belegt[b] = 1; nb1.push([x, frei[b]]); }
    });
    if (nb1.length <= Math.max(8, 0.03 * V.length)) {
      nb1.forEach(function (q) { var n = q[0].n, b = q[1]; n.p = b.p; n.s = b.s; n.e = Math.max(n.e, n.s + 0.05); q[0].da = true; r.neu++; });
      ohne = ohne.filter(function (x) { return !x.da; }); frei = frei.filter(function (t, k) { return !belegt[k]; });
    }
    /* Ist rings um diesen Ton (2 s) und in seiner Lage (5 s, eine Oktave nach unten und nach oben) das meiste zu hören? */
    function hoerbar(n) {
      var a = 0, b = 0, l = [0, 0, 0], m = [0, 0, 0], i, q, d, lo = 0, hi = z.length; while (lo < hi) { q = lo + hi >> 1; if (z[q].n.s < n.s - 5.3) lo = q + 1; else hi = q; }
      for (i = lo; i < z.length && z[i].n.s < n.s + 5.3; i++) { q = z[i]; if (q.n === n) continue; d = Math.abs(q.n.s - n.s); if (d <= 2) { a++; if (q.da) b++; } if (d <= 5 && Math.abs(q.n.p - n.p) <= 12) [q.n.p <= n.p, q.n.p >= n.p, Math.abs(q.n.p - n.p) <= 6].forEach(function (x, k) { if (x) { l[k]++; if (q.da) m[k]++; } }); }
      return a >= 4 && b >= 0.5 * a && [0, 1, 2].every(function (k) { return l[k] < 3 || m[k] >= 0.5 * l[k]; });
    }
    var fremd = ohne.filter(function (x) { x.bg = beinahe(x.n.p, x.n.s); return x.bg < -7; }), leer = fremd.filter(function (x) { x.hoer = x.bg < -12 && hoerbar(x.n); return x.hoer; }), viele = leer.length > 2 + 0.006 * V.length && leer.length < 0.35 * V.length;
    var fest = {}; z.forEach(function (x) { if (x.da) (fest[x.n.p] = fest[x.n.p] || []).push(x.n); });
    fremd.forEach(function (x) {
      var n = x.n, klebt = (fest[n.p - 1] || []).concat(fest[n.p + 1] || []).some(function (m) { return Math.abs(m.s - n.s) < 0.06; });
      var rest = (fest[n.p] || []).some(function (m) { return m.s < n.e && n.s - m.e < 0.06 && n.s - m.s < 1.5; });
      if (x.hoer && (viele || klebt || n.e - n.s < 0.07 || rest)) { x.weg = true; r.weg++; } else n.u = 1;
    });
    var out = z.filter(function (x) { return !x.weg; }).map(function (x) { return x.n; }), dazu = [], rein = [];
    frei.forEach(function (t) {
      if (t.s < V[0].s - 0.5 || t.s > ende + 0.5 || t.g < 1.5) return;
      var ob = out.some(function (v) { var d = t.p - v.p; return (d === 12 || d === 19 || d === 24) && Math.abs(v.s - t.s) < 0.06; });
      t.rand = !!B && (t.p < B[0] || t.p > B[1]); if (t.g >= (ob ? 4 : 3)) rein.push(t); else dazu.push(t);
    });
    /* sehr viele oder an einer Stelle fast nur ungesehene Töne: da singt jemand oder spielt ein zweites Instrument */
    var mitte = rein.filter(function (t) { return !t.rand; }), zuviel = mitte.length > Math.max(15, 0.04 * V.length);
    rein = rein.filter(function (t) {
      if (t.rand) return true; if (zuviel) { dazu.push(t); return false; }
      var a = 0, b = 0; mitte.forEach(function (m) { if (Math.abs(m.s - t.s) < 3) a++; }); if (a < 6) return true; z.forEach(function (x) { if (x.da && Math.abs(x.n.s - t.s) < 3) b++; });
      if (a > 0.6 * b) { dazu.push(t); return false; } return true;
    });
    dazu.sort(function (a, b) { return a.s - b.s; }).forEach(function (t) { r.zweifel.push({ s: +t.s.toFixed(3), e: +t.e.toFixed(3), p: t.p }); });
    rein.forEach(function (t) { var m = { s: t.s, e: Math.max(t.e, t.s + 0.05), p: t.p, h: null }; if (t.g < 6) m.u = 2; out.push(m); if (t.rand) r.rand++; else r.neu++; });
    /* gleiche Taste nie doppelt */
    r.notes = out.sort(function (a, b) { return a.s - b.s || a.p - b.p; });
    var vor = {}; r.notes = r.notes.filter(function (n) { var v = vor[n.p]; if (v) { if (n.s - v.s < 0.03) return false; if (v.e > n.s - 0.005) v.e = Math.max(v.s + 0.03, n.s - 0.005); } vor[n.p] = n; return true; });
    return r;
  }
  /* Versatz Ton gegen Bild als Funktion der Zeit im Ton. Häufigster Abstand gleicher Tasten im ganzen Stück, dazu alle 2 s der häufigste ringsum: Weicht der
     deutlich ab und passt dort die Mehrheit, gilt er (Ton läuft im Lauf des Videos davon). */
  function versatz(V, T) {
    var by = {}, D = [], G = [], t, L;
    T.forEach(function (t) { (by[t.p] = by[t.p] || []).push(t.s); });
    V.forEach(function (n) { (by[n.p] || []).forEach(function (s) { var d = s - n.s; if (Math.abs(d) < 0.6) D.push([d, s]); }); });
    function gipfel(L) {   /* L aufsteigend: dichteste 0,12 s, bei fast gleich vielen die nächste an 0. Zurück: Mitte davon, Anzahl */
      var b = [0, 0], a = 0, k, w; for (k = 0; k < L.length; k++) { while (L[k] - L[a] > 0.12) a++; w = k - a + 1; var m = L[a + (w >> 1)]; if (w > b[1] * 1.1 || w > b[1] * 0.9 && Math.abs(m) < Math.abs(b[0]) - 0.03 || w > b[1] && Math.abs(m - b[0]) < 0.06) b = [m, w]; } return b;
    }
    if (!D.length) return function () { return 0; };
    var g = gipfel(D.map(function (d) { return d[0]; }).sort(function (a, b) { return a - b; }))[0], end = T.reduce(function (m, t) { return Math.max(m, t.s); }, 0);
    D.sort(function (a, b) { return a[1] - b[1]; }); var lo = 0, hi = 0, vi = V.map(function (n) { return n.s; }), a = 0, e = 0;
    for (t = 0; t <= end + 2; t += 2) {
      while (lo < D.length && D[lo][1] < t - 5) lo++; while (hi < D.length && D[hi][1] < t + 5) hi++;
      while (a < vi.length && vi[a] + g < t - 5) a++; while (e < vi.length && vi[e] + g < t + 5) e++;
      L = gipfel(D.slice(lo, hi).map(function (d) { return d[0]; }).sort(function (a, b) { return a - b; }));
      G.push(e - a >= 8 && L[1] >= 0.6 * (e - a) && Math.abs(L[0] - g) > 0.03 ? L[0] : g);
    }
    G = G.map(function (x, i) { var m = [G[i - 1] == null ? x : G[i - 1], x, G[i + 1] == null ? x : G[i + 1]].sort(function (a, b) { return a - b; }); return m[1]; });   /* ein Ausreißer allein zählt nicht */
    return function (s) { var x = Math.max(0, Math.min(G.length - 1, s / 2)), i = Math.floor(x), k = Math.min(G.length - 1, i + 1); return G[i] + (G[k] - G[i]) * (x - i); };
  }
  G.KTNotes = { extract: extract, ausOhr: ausOhr, abgleich: abgleich, extractKi: extractKi, extractSort: extractSort, merkmale: merkmale, K: K };
})(typeof self !== 'undefined' ? self : this);
