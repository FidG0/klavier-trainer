/* Klavier Trainer: Akkordnamen (30.12.2026, Schalter akkord30, seit 30.12. an, Rückfall ?akkord30=0).
   Die Namen („Am“, „E7“, „C/G“) fallen am linken Rand der Bühne mit den Noten herunter, dazu eine feine Taktlinie, wenn der Takt sicher ist.
   Gerechnet wird nur aus S.notes, also gehen Stufen und verschobene Tonart von selbst mit. Lieber kein Name als ein falscher: jeder Abschnitt braucht Grundton, Terz (oder Quarte)
   und einen dritten Ton, wenig Fremdes und Abstand zum zweitbesten Akkord.
   Weg: Schläge verfolgen, Töne je Schlag nach Dauer, Stärke und Bass wiegen (Durchgangstöne schwach), dann die beste Aufteilung des ganzen Stücks auf einmal suchen (glättet).
   Läuft in Scheiben von wenigen Millisekunden neben der Bühne. Prüfung: node tests/akkord/pruefen.js */
(function (G) {
'use strict';
var Q = typeof location !== 'undefined' ? (/[?&]akkord30=([01])/.exec(location.search) || [])[1] : null;
function an(set) { return Q ? Q === '1' : !!set && set.akkord30 !== false; }
var jetzt = typeof performance !== 'undefined' ? function () { return performance.now(); } : function () { return Date.now(); };

/* ---------- Akkordarten: Töne über dem Grundton, k Abzug für seltenere Arten, n Töne ohne die der Name nicht stimmt, f Abstand in Quinten für die Schreibweise ---------- */
var ART = [
  { z: '', t: [0, 4, 7], k: 0, n: [0, 4] }, { z: 'm', t: [0, 3, 7], k: 0, n: [0, 3] }, { z: '7', t: [0, 4, 7, 10], k: 0.03, n: [0, 4, 10] }, { z: 'maj7', t: [0, 4, 7, 11], k: 0.05, n: [0, 4, 11] },
  { z: 'm7', t: [0, 3, 7, 10], k: 0.05, n: [0, 3, 10] }, { z: 'dim', t: [0, 3, 6], k: 0.05, n: [0, 3, 6] }, { z: 'dim7', t: [0, 3, 6, 9], k: 0.05, n: [0, 3, 6, 9] }, { z: 'm7b5', t: [0, 3, 6, 10], k: 0.06, n: [0, 3, 6, 10] },
  { z: 'sus4', t: [0, 5, 7], k: 0.09, n: [0, 5, 7] }, { z: null, t: [0, 4, 8], k: 0.05, n: [0, 4, 8] }   /* übermäßig: wird erkannt, aber nicht benannt */
];
var QUI = { 0: 0, 3: -3, 4: 4, 5: -1, 6: -6, 7: 1, 8: 8, 9: -9, 10: -2, 11: 5 };
var DE = { '-8': 'Fes', '-7': 'Ces', '-6': 'Ges', '-5': 'Des', '-4': 'As', '-3': 'Es', '-2': 'B', '-1': 'F', 0: 'C', 1: 'G', 2: 'D', 3: 'A', 4: 'E', 5: 'H', 6: 'Fis', 7: 'Cis', 8: 'Gis', 9: 'Dis', 10: 'Ais', 11: 'Eis', 12: 'His' };
var EN = { '-8': 'Fb', '-7': 'Cb', '-6': 'Gb', '-5': 'Db', '-4': 'Ab', '-3': 'Eb', '-2': 'Bb', '-1': 'F', 0: 'C', 1: 'G', 2: 'D', 3: 'A', 4: 'E', 5: 'B', 6: 'F#', 7: 'C#', 8: 'G#', 9: 'D#', 10: 'A#', 11: 'E#', 12: 'B#' };
/* Lage im Quintenzirkel, passend zur Tonart: Dur nimmt fünf Schritte nach unten und sechs nach oben, Moll wegen der erhöhten Töne zwei und neun */
function quint(pc, T) { var f = pc * 7 % 12, u = T.f - (T.m ? 2 : 5); while (f < u) f += 12; while (f - 12 >= u) f -= 12; return f; }
function eng(f) { return f > 12 ? f - 12 : f < -8 ? f + 12 : f; }
/* {w Grundton, z Zusatz, b Bass} */
function name(a, en) { var N = en ? EN : DE; return { w: N[a.f], z: a.z, b: a.fb == null ? '' : N[a.fb] }; }
function text(a, en) { var n = name(a, en); return n.w + n.z + (n.b ? '/' + n.b : ''); }

/* Tonart aus dem Tonvorrat (Krumhansl), f = Vorzeichen (Kreuze plus, Be minus) */
var KD = [6.35, 2.23, 3.48, 2.33, 4.38, 4.09, 2.52, 5.19, 2.39, 3.66, 2.29, 2.88], KM = [6.33, 2.68, 3.52, 5.38, 2.6, 3.53, 2.54, 4.75, 3.98, 2.69, 3.34, 3.17];
function tonart(c) {
  var best = null, r, m, i;
  function kor(P, r) { var a = 0, b = 0, x = 0, y = 0, z = 0; for (i = 0; i < 12; i++) { a += c[i] / 12; b += P[i] / 12; } for (i = 0; i < 12; i++) { var u = c[(i + r) % 12] - a, w = P[i] - b; x += u * w; y += u * u; z += w * w; } return y ? x / Math.sqrt(y * z) : 0; }
  for (r = 0; r < 12; r++) for (m = 0; m < 2; m++) { var s = kor(m ? KM : KD, r); if (!best || s > best.s) { var f = (m ? r + 3 : r) * 7 % 12; if (f > 5) f -= 12; best = { s: s, r: r, m: m, f: f }; } }
  return best;
}

/* ---------- Puls: kleinster gleichmäßiger Schritt des Stücks, der Reihe nach verfolgt (folgt einem schwankenden Tempo) ---------- */
function puls(N) {
  var on = [], i, k, q;
  N.forEach(function (n) { var l = on[on.length - 1]; if (l && n.s - l < 0.045) return; on.push(n.s); });
  if (on.length < 12) return null;
  var IO = [], bf = 0, F = [], P = 0; for (i = 1; i < on.length; i++) IO.push(on[i] - on[i - 1]); if (IO.length > 900) { k = Math.ceil(IO.length / 900); IO = IO.filter(function (_, i) { return i % k === 0; }); }   /* lange Stücke: eine Stichprobe reicht für den Schritt */
  for (q = 0.52; q > 0.095; q *= 0.985) { var f = 0; for (i = 0; i < IO.length; i++) { var r = IO[i] / q, d = r - Math.max(1, Math.round(r)); f += Math.exp(-d * d / 0.012) / Math.sqrt(Math.max(1, Math.round(r))); } f /= IO.length; F.push([q, f]); if (f > bf) bf = f; }
  for (i = 0; i < F.length; i++) if (F[i][1] > bf * 0.8) { while (i + 1 < F.length && F[i + 1][1] > F[i][1]) i++; P = F[i][0]; break; }
  var D = 0.01, T0 = on[0], nb = Math.ceil((on[on.length - 1] - T0) / D) + 3, a = new Float32Array(nb);
  on.forEach(function (t) { var q = Math.round((t - T0) / D); a[q] = 1; if (q) a[q - 1] = Math.max(a[q - 1], 0.8); if (q > 1) a[q - 2] = Math.max(a[q - 2], 0.4); a[q + 1] = Math.max(a[q + 1], 0.8); if (q + 2 < nb) a[q + 2] = Math.max(a[q + 2], 0.4); });
  P /= D; var C = new Float32Array(nb), B = new Int32Array(nb), lo = Math.max(3, Math.round(P * 0.72)), hi = Math.round(P * 1.38), str = [];
  for (k = lo; k <= hi; k++) { var lg = Math.log(k / P); str[k] = 9 * lg * lg; }
  for (i = 0; i < nb; i++) { var bm = -1e9, bi = -1; for (k = lo; k <= hi && k <= i; k++) { var v = C[i - k] - str[k]; if (v > bm) { bm = v; bi = i - k; } } if (i < lo) bm = i ? -0.5 : 0; C[i] = a[i] + bm; B[i] = bi; }
  var e = nb - 3, S = []; for (i = e; i >= 0; i = B[i]) S.unshift(T0 + i * D);
  var tr = 0, j0 = 0, tol = Math.min(0.05, P * D * 0.3); S = S.map(function (t) { while (j0 + 1 < on.length && Math.abs(on[j0 + 1] - t) <= Math.abs(on[j0] - t)) j0++; if (Math.abs(on[j0] - t) < tol) { tr++; return on[j0]; } return t; });
  for (i = S.length - 1; i > 0; i--) if (S[i] - S[i - 1] < 0.04) S.splice(i, 1);
  return S.length < 8 ? null : { S: S, P: P * D, treff: tr / on.length };   /* treff: so viele Anschläge liegen auf dem Puls */
}

/* ---------- Rechnung in Schritten ---------- */
var OPT = {};
function neu(roh) {
  var N = roh.filter(function (n) { return n.e > n.s; }).map(function (n) { return { s: n.s, e: n.e, p: n.p, h: n.h, a: n.a == null ? 0.6 : Math.min(1, n.a), g: 1 }; }).sort(function (x, y) { return x.s - y.s || x.p - y.p; });
  var J = { fertig: false, erg: { A: [], takt: null, ton: null } }, S, SL, nS, C, M, BA, T, KT, best, von, wahl, j = 1, TG = [], stufe = 0, MAXL, NA = ART.length;
  function vor() {
    S = SL.S; nS = S.length; var ende = 0; N.forEach(function (n) { ende = Math.max(ende, n.e); }); while (S[nS - 1] < ende - 0.1 && nS < 9000) { S.push(S[nS - 1] + SL.P); nS++; }
    /* Durchgangs- und Nebentöne: kurz, allein in ihrer Hand, vom Nachbarn aus höchstens ein Ganzton hin und weiter */
    ['L', 'R'].forEach(function (h) {
      var L = N.filter(function (n) { return n.h === h; }), i;
      for (i = 1; i + 1 < L.length; i++) { var a = L[i - 1], b = L[i], c = L[i + 1]; if (b.s - a.s < 0.045 || c.s - b.s < 0.045 || b.e - b.s > 0.42 || c.s - b.s > 0.42) continue;
        var d1 = Math.abs(b.p - a.p), d2 = Math.abs(c.p - b.p); if (d1 && d1 < 3 && d2 && d2 < 3) b.g = 0.45; }
    });
    C = new Float64Array(nS * 12); M = new Float64Array(nS); BA = []; T = new Float64Array(12); var i = 0;
    for (i = 0; i < nS; i++) BA.push([]);
    var k0 = 0; N.forEach(function (n) {
      while (k0 + 1 < nS && S[k0 + 1] <= n.s + 0.03) k0++;
      var pc = n.p % 12, w = (0.45 + 0.55 * n.a) * n.g * (n.p < 48 ? 1.2 : n.p > 79 ? 0.8 : 1);
      for (var k = k0; k < nS && S[k] < n.e - 0.02; k++) {
        var o = Math.min(n.e, k + 1 < nS ? S[k + 1] : 1e9) - Math.max(n.s, S[k]); if (o <= 0) continue; if (k > k0 && o < 0.03) break;
        var x = w * (o + (k === k0 ? 0.12 : 0)); C[k * 12 + pc] += x; M[k] += x; T[pc] += x;
        BA[k].push([n.p, n.s, o, n.e - n.s, n.h === 'L' || n.p < 55]);
      }
    });
    KT = tonart(T); J.puls = SL.P;
  }
  /* Takt: Abstand und Lage, bei denen Bass, volle Griffe und Harmoniewechsel am deutlichsten auf der Eins liegen (Abstand zum Zufall). Nur wenn das klar ist, gibt es Taktlinien */
  function takte() {
    var W = new Float64Array(nS), i, k, L, ph, mw = 0, sd = 0;
    for (i = 0; i < nS; i++) {
      var tief = 999, neu = 0, lang = 0; BA[i].forEach(function (x) { if (x[1] < S[i] - 0.05) return; if (x[0] < tief) { tief = x[0]; lang = x[3]; } neu++; });
      var g = Math.max(1, Math.round(0.8 / SL.P)), x = 0, y = 0, z = 0, d = 0; for (k = 0; k < 12; k++) { var u = 0, v = 0, h; for (h = 1; h <= g; h++) { if (i - h >= 0) u += C[(i - h) * 12 + k]; if (i + h - 1 < nS) v += C[(i + h - 1) * 12 + k]; } x += u * v; y += u * u; z += v * v; }
      if (y > 0 && z > 0) d = 1 - x / Math.sqrt(y * z);
      W[i] = (neu ? 0.25 + Math.max(0, Math.min(1, (60 - tief) / 20)) * 1.2 + Math.min(1, lang / 1.2) * 0.5 + Math.min(4, neu) * 0.1 : 0) + (neu ? 1.6 : 0.6) * d;
    }
    for (i = 0; i < nS; i++) mw += W[i] / nS; for (i = 0; i < nS; i++) sd += (W[i] - mw) * (W[i] - mw) / nS; sd = Math.sqrt(sd) || 1;
    var Z = [], best = null;
    for (L = 2; L <= 48; L++) { var ds = L * SL.P; if (ds < 0.9 || ds > 6.2 || [2, 3, 4, 6, 8, 9, 12, 16, 18, 24, 32, 36, 48].indexOf(L) < 0) continue;
      for (ph = 0; ph < L; ph++) { var s = 0, n = 0; for (i = ph; i < nS; i += L) { s += W[i]; n++; } if (n < 4) continue; Z.push({ L: L, ph: ph, z: (s / n - mw) / sd * Math.sqrt(n) * (ds < 1.1 ? 0.9 : ds > 4.2 ? 0.9 : 1), c: (s / n - mw) / sd }); } }
    Z.sort(function (x, y) { return y.z - x.z; }); best = Z[0]; J.tw = best || (best = { L: 4, ph: 0, z: 0, c: 0 }); J.Z = Z;
    /* der stärkste Gegner, der mit dem Sieger nicht verträglich ist (nicht Vielfaches oder Teil mit derselben Lage) */
    var geg = 0; Z.forEach(function (q) { var g = Math.max(q.L, best.L), k = Math.min(q.L, best.L); if (g % k === 0 && (q.ph - best.ph) % k === 0) return; if (q.z > geg) geg = q.z; }); best.geg = geg;
    var gl = 0; for (i = 2; i < nS; i++) if (Math.abs((S[i] - S[i - 1]) / (S[i - 1] - S[i - 2]) - 1) < 0.25) gl++; best.gl = gl / (nS - 2); best.treff = SL.treff;
    best.ok = best.z > 4 && best.z > geg * 1.35 && best.gl > 0.9 && SL.treff > 0.88;
    /* Die Eins der Reihe nach verfolgen: Wiederholungen mit kürzerem Takt und Auftakte verschieben die Lage mitten im Stück */
    function folge(L) {
      var X = new Float64Array(L), Y, R = [], l, J0 = 7, bx, bl; for (i = 0; i < nS; i++) { Y = new Float64Array(L); bx = -1e9; bl = 0; for (l = 0; l < L; l++) if (X[l] > bx) { bx = X[l]; bl = l; } var V = new Int16Array(L); for (l = 0; l < L; l++) { var vo = (l + L - 1) % L; if (X[vo] >= bx - J0 || !i) { Y[l] = X[vo]; V[l] = vo; } else { Y[l] = bx - J0; V[l] = bl; } if (l === 0) Y[l] += Math.max(-0.6, Math.min(2.5, (W[i] - mw) / sd)); } R.push(V); X = Y; }
      bx = -1e9; for (l = 0; l < L; l++) if (X[l] > bx) { bx = X[l]; bl = l; } var P0 = new Int16Array(nS); for (i = nS - 1; i >= 0; i--) { P0[i] = bl; bl = R[i][bl]; } return P0;
    }
    /* liegt über dem Gefundenen noch ein klarer größerer Takt (Vielfaches), gilt der */
    var pos = folge(best.L); J.auf = [];
    for (var nochmal = 0; nochmal < 2; nochmal++) { var E1 = [], fk = 0; for (i = 0; i < nS; i++) if (pos[i] === 0) E1.push(W[i]); var m1 = 0, s1 = 0; E1.forEach(function (x) { m1 += x / E1.length; }); E1.forEach(function (x) { s1 += (x - m1) * (x - m1) / E1.length; }); s1 = Math.sqrt(s1) || 1; var bt = 0;
      [2, 3, 4].forEach(function (f) { if (best.L * f * SL.P > 6.2) return; for (ph = 0; ph < f; ph++) { var s = 0, n = 0; for (i = ph; i < E1.length; i += f) { s += E1[i]; n++; } var t = (s / n - m1) / s1 * Math.sqrt(n); J.auf.push([f, ph, +t.toFixed(1), +((s / n - m1) / s1).toFixed(2)]); if (n > 3 && t > bt) { bt = t; fk = f; } } });
      if (!J.S.auf || bt < J.S.auf) break; best.L *= fk; pos = folge(best.L); }
    /* Schläge: der Teil des Takts zwischen 0,35 und 1,5 s, auf dem am meisten beginnt (unterscheidet 3/4 von 6/8) */
    var U = 0, bu = -1e9; [1, 2, 3, 4, 6, 8, 12].forEach(function (u) { var du = u * SL.P; if (best.L % u || du < 0.3 || du > 1.5 || u === best.L && best.L > 1 && du > 0.8) return; var s = 0, n = 0; for (i = 0; i < nS; i++) if (pos[i] % u === 0 && pos[i]) { s += W[i]; n++; } if (!n) return; s = (s / n - mw) / sd * Math.sqrt(n) - 1.5 * Math.abs(Math.log(du / 0.7)) * Math.sqrt(n) * J.S.u; if (s > bu) { bu = s; U = u; } }); if (!U) U = 1; best.U = U;
    /* ab hier zählt der Schlag */
    var S2 = [], C2, M2, B2 = [], w = -1, TT = [], NEU = []; for (i = 0; i < nS; i++) { if (i === 0 || pos[i] % U === 0 || pos[i] !== (pos[i - 1] + 1) % best.L) { w++; NEU[i] = 1; S2.push(S[i]); B2.push([]); TT.push(pos[i] === 0 ? 0 : best.L % 2 === 0 && pos[i] % (best.L / 2) === 0 ? 1 : 2); } BA[i].forEach(function (x) { B2[w].push(x); }); }
    if (best.L * SL.P < 1.15) best.ok = false;   /* so kurz ist es meist nur ein halber Takt */
    if (best.ok) { J.erg.takt = []; for (i = 0; i < nS; i++) if (pos[i] === 0 && S[i] <= N[N.length - 1].s + 0.1) J.erg.takt.push(S[i]); }
    C2 = new Float64Array(S2.length * 12); M2 = new Float64Array(S2.length); w = -1; for (i = 0; i < nS; i++) { if (NEU[i]) w++; M2[w] += M[i]; for (k = 0; k < 12; k++) C2[w * 12 + k] += C[i * 12 + k]; }
    S = S2; C = C2; M = M2; BA = B2; TG = TT; nS = S.length; SL.B = U * SL.P;
  }
  var SV = { mw: 0 };
  /* bester Akkord für die Schläge i bis j: Punkte für erklärte Masse, Abzug für fremde Töne, fehlende Kerntöne und fremden Bass */
  function abschnitt(c, m, b, genau) {
    var bs = -1e9, bz = -1e9, br = 0, ba = 0, r, q, k, g; if (m <= 0) return genau ? null : 0;
    for (r = 0; r < 12; r++) { if (c[r] < m * 0.04) continue; for (q = 0; q < NA; q++) {
      var A = ART[q], hit = 0, s; for (k = 0; k < A.t.length; k++) hit += c[(r + A.t[k]) % 12];
      s = hit - J.S.fr * (m - hit) - A.k * J.S.kk * m; if (s <= bz && s + 0.3 * m <= bz) continue;
      for (k = 0; k < A.n.length; k++) { g = c[(r + A.n[k]) % 12]; if (g < m * 0.07) s -= m * 0.5 * (1 - g / (m * 0.07)); }
      if (b >= 0) { var iv = (b - r + 12) % 12; if (iv === 0) s += 0.16 * m; else if (A.t.indexOf(iv) < 0) s -= 0.25 * m; }
      if (diat(r, A)) s += 0.06 * m;
      if (s > bs) { if (r !== br) bz = bs; bs = s; br = r; ba = q; } else if (r !== br && s > bz) bz = s;
    } }
    return genau ? { s: bs, z: bz, r: br, q: ba } : bs;
  }
  var DI = {}; function diat(r, A) { var k = r + '|' + A.z; if (DI[k] == null) { var ok = true, L = KT.m ? [0, 2, 3, 5, 7, 8, 10, 11] : [0, 2, 4, 5, 7, 9, 11]; A.t.forEach(function (x) { if (L.indexOf((r + x - KT.r + 12) % 12) < 0) ok = false; }); DI[k] = ok; } return DI[k]; }
  /* Bass: tiefster Ton im ersten Schlag des Abschnitts, sonst der tiefste überhaupt. -1, wenn nichts Tiefes klingt */
  function bass(i, e) { var p = 999, k; for (k = i; k < e; k++) { BA[k].forEach(function (x) { if (x[4] && x[0] < p && x[2] > 0.05) p = x[0]; }); if (p < 999) break; } return p < 66 ? p : -1; }
  function dp(bis) {
    var c = new Float64Array(12), i, k;
    for (; j <= nS; j++) {
      if (jetzt() > bis) return false;
      c.fill(0); var m = 0, bb = -1e9, bi = j - 1;
      for (i = j - 1; i >= 0 && j - i <= MAXL; i--) {
        m += M[i]; for (k = 0; k < 12; k++) c[k] += C[i * 12 + k];
        var b = bass(i, j), s = best[i] + Math.max(J.S.leer * m, abschnitt(c, m, b < 0 ? -1 : b % 12)) - (TG[i] === 0 ? J.S.k0 : TG[i] === 1 ? J.S.k1 : J.S.k2) * SV.mw;
        if (s > bb) { bb = s; bi = i; }
      }
      best[j] = bb; von[j] = bi;
    }
    return true;
  }
  function ende() {
    var L = [], i, k, e = nS; while (e > 0) { L.unshift([von[e], e]); e = von[e]; }
    /* derselbe Akkord, aber ab einem Taktanfang liegt ein anderer Ton im Bass: dort beginnt ein neuer Name (Fis7/Cis, dann Fis7/Ais) */
    var A = [], alt = null, L2 = []; L.forEach(function (x) { var a = x[0], ba = bass(a, a + 1), b; for (k = a + 1; k < x[1]; k++) if (TG[k] === 0) { b = bass(k, k + 1); if (b >= 0 && ba >= 0 && (b - ba) % 12) { L2.push([a, k, x]); a = k; } if (b >= 0) ba = b; } L2.push([a, x[1], x]); }); L = L2;
    L.forEach(function (x) {
      var c = new Float64Array(12), m = 0; for (i = x[0]; i < x[1]; i++) { m += M[i]; for (k = 0; k < 12; k++) c[k] += C[i * 12 + k]; }
      var b = bass(x[0], x[1]), r = abschnitt(c, m, b < 0 ? -1 : b % 12, true), a = null;
      /* eine Stimme allein ergibt keinen sicheren Akkord: es braucht eine Begleitung oder Töne, die zusammen klingen */
      var voll = false; for (i = x[0]; i < x[1]; i++) BA[i].forEach(function (y, h) { if (y[4] || h && y[1] < BA[i][h - 1][1] + 0.045) voll = true; });
      if (r && voll && ART[r.q].z != null) {
        var q = ART[r.q], hit = 0, da = 0, kern = true; q.t.forEach(function (t) { var g = c[(r.r + t) % 12]; hit += g; if (g > m * 0.05) da++; }); q.n.forEach(function (t) { if (c[(r.r + t) % 12] < m * 0.05) kern = false; });
        /* schwache Septime ist meist nur ein Ton der Melodie: dann gilt der Dreiklang */
        if (q.t[3] >= 10 && r.q > 1 && r.q < 5 && c[(r.r + q.t[3]) % 12] < m * (r.q === 3 ? J.S.gs : J.S.ks) && (b < 0 || (b % 12 - r.r + 12) % 12 !== q.t[3])) { r.q = r.q === 4 ? 1 : 0; hit -= c[(r.r + q.t[3]) % 12]; q = ART[r.q]; kern = true; }
        var iv = b < 0 ? 0 : (b % 12 - r.r + 12) % 12, bOk = q.t.indexOf(iv) >= 0;
        if (kern && da >= 3 && hit / m >= (r.q > 2 ? J.S.hx : J.S.hit) && (r.s - r.z) / m >= J.S.ab && (bOk || hit / m > 0.93 && b < 0)) {
          var T2 = KT, f = quint(r.r, T2); f = eng(f); a = { r: r.r, q: r.q, z: q.z, f: f, b: iv, fb: iv ? eng(f + QUI[iv]) : null, sicher: hit / m };
        }
      }
      var t0 = S[x[0]], t1 = x[1] < nS ? S[x[1]] : S[nS - 1] + SL.B;
      /* ein Auftakt vor dem ersten Ton rückt auf den ersten Ton */
      if (t0 < N[0].s) t0 = N[0].s;
      if (a && alt && alt.r === a.r && alt.q === a.q && alt.b === a.b) alt.e = t1; else if (a) { a.s = t0; a.e = t1; A.push(a); }
      alt = a ? A[A.length - 1] : null;
    });
    J.erg.A = A; J.erg.ton = KT;
  }
  J.S = { hit: 0.8, hx: 0.92, ab: 0.03, auf: 4.5, u: 0.4, gs: 0.1, ks: 0, leer: -0.2, k0: 0.1, k1: 0.25, k2: 0.9, kk: 1, fr: 1 }; for (var o in OPT) J.S[o] = OPT[o];
  J.schritt = function (ms) {
    if (J.fertig) return true; var bis = jetzt() + ms;
    if (stufe === 0) { SL = N.length >= 12 ? puls(N) : null; if (!SL) return J.fertig = true; stufe = 0.5; if (jetzt() > bis) return false; }
    if (stufe === 0.5) { vor(); stufe = 1; if (jetzt() > bis) return false; }
    if (stufe === 1) { takte(); best = new Float64Array(nS + 1); von = new Int32Array(nS + 1); SV.mw = 0; for (var i = 0; i < nS; i++) SV.mw += M[i] / nS; MAXL = Math.max(4, Math.min(12, Math.round(5 / SL.B))); stufe = 2; }
    if (stufe === 2) { if (!dp(bis)) return false; stufe = 3; }
    ende(); return J.fertig = true;
  };
  return J;
}
function rechne(N) { var J = neu(N); J.schritt(1e9); return J.erg; }

/* ---------- Bühne: kleine Schilder auf eigenen Flächen über der 3D-Bühne. Beim Fallen verschiebt der Browser sie nur, gemalt wird ein Schild einmal ---------- */
var B = { N: null, J: null, P: [], neu: false }, SH = 22;
function weg() { B.P.forEach(function (p) { if (p.a) { p.a = null; p.el.style.display = 'none'; p.el.ktA = 0; } }); }
function flaechen() { return B.P.map(function (p) { return p.a ? p.el : null; }); }
function malen(p, a, en, dp) {
  var n = name(a, en), k = [n.w, n.z, n.b, dp, B.sch].join('|'); if (p.k === k) return; p.k = k;
  var g = p.el.getContext('2d'), F1 = '600 14px Outfit, Schibsted, system-ui', F2 = '600 12px Outfit, Schibsted, system-ui', T = [[n.w, F1, 0]]; if (n.z) T.push([n.z, F2, 0.6]); if (n.b) T.push(['/' + n.b, F1, 0.6]);
  var w = 14; T.forEach(function (t) { g.font = t[1]; t[3] = g.measureText(t[0]).width; w += t[2] + t[3]; });
  p.w = Math.ceil(w); p.el.width = Math.round(p.w * dp); p.el.height = Math.round(SH * dp); p.el.style.width = p.w + 'px'; p.el.style.height = SH + 'px';
  g.setTransform(dp, 0, 0, dp, 0, 0); g.clearRect(0, 0, p.w, SH); g.beginPath(); if (g.roundRect) g.roundRect(0.5, 0.5, p.w - 1, SH - 1, 7); else g.rect(0.5, 0.5, p.w - 1, SH - 1);
  g.fillStyle = 'rgba(16,12,26,.72)'; g.fill(); g.lineWidth = 1; g.strokeStyle = 'rgba(246,239,227,.2)'; g.stroke();
  var x = 7; g.fillStyle = '#F6EFE3'; g.textBaseline = 'alphabetic'; T.forEach(function (t) { x += t[2]; g.font = t[1]; g.fillText(t[0], x, 16); x += t[3]; });
}
/* o: N Töne, t, dt, fall, W, kt Trefferlinie, bars sichtbare Töne, X und B Lage und Breite einer Taste, cv 2D-Ebene, dp Pixeldichte, en Schreibweise, zeig, rand {x, y} sichere Zone im Clip, linie(y).
   Rückgabe true: es wird noch gerechnet, bitte weiter zeichnen */
function bild(o) {
  if (B.N !== o.N || B.neu) { B.N = o.N; B.neu = false; B.J = o.N.length ? neu(o.N) : null; weg(); }
  if (!B.J || !o.zeig) { weg(); return false; }
  if (!B.J.fertig) { B.J.schritt(3); if (!B.J.fertig) return true; if (typeof document !== 'undefined' && document.fonts && document.fonts.load) document.fonts.load('600 14px Outfit').then(function () { B.sch = 1; }, function () {}); }
  var E = B.J.erg, pt = o.kt / o.fall, i, lo, hi, x0 = o.rand.x, y0 = o.rand.y;
  if (E.takt) { lo = 0; hi = E.takt.length; while (lo < hi) { i = lo + hi >> 1; if (E.takt[i] <= o.t) lo = i + 1; else hi = i; } for (; lo < E.takt.length && E.takt[lo] < o.t + o.fall; lo++) o.linie(o.kt - (E.takt[lo] - o.t) * pt); }
  B.P.forEach(function (p) { if (p.a && (E.A[p.i] !== p.a || p.a.s <= o.t || p.a.s > o.t + o.fall + 0.2)) { p.a = null; p.el.style.display = 'none'; } });
  lo = 0; hi = E.A.length; while (lo < hi) { i = lo + hi >> 1; if (E.A[i].s <= o.t) lo = i + 1; else hi = i; }
  /* freier Platz: am linken Rand, sonst die erste Lücke daneben, höchstens bis zwischen die Hände. Ein Schild liegt nie über einer Note */
  function frei(x, w, y, alt) {
    var l = x - 3, r = x + w + 3, u = y + SH + 2, ob = y - 2, bis = 0;
    for (var j = 0; j < o.bars.length; j++) { var n = o.bars[j], nx = o.X(n.p), nw = o.B(n.p); if (nx > r || nx + nw < l) continue; var nu = o.kt - Math.max(0, n.s - o.t) * pt, no = Math.min(o.kt - (n.e - o.t) * pt, nu - Math.max(12, nw)); if (nu > ob && no < u) bis = Math.max(bis, nx + nw + 4); }
    return bis;
  }
  for (; lo < E.A.length && E.A[lo].s < o.t + o.fall; lo++) {
    var a = E.A[lo], p = null; B.P.forEach(function (q) { if (q.a === a) p = q; });
    var y = o.kt - (a.s - o.t) * pt - SH - 1, jung = false;
    if (!p) {
      B.P.forEach(function (q) { if (!q.a && !p) p = q; });
      if (!p) { if (B.P.length >= 12) break; p = { el: document.createElement('canvas') }; p.el.setAttribute('aria-hidden', 'true'); p.el.className = 'akkn'; p.el.style.cssText = 'position:absolute;left:0;top:0;pointer-events:none;display:none;will-change:transform'; o.cv.parentNode.insertBefore(p.el, o.cv.nextSibling); B.P.push(p); }
      p.a = a; p.i = lo; p.al = 0; p.x = -1; jung = true;
    }
    malen(p, a, o.en, o.dp);
    var weiter = -1, x = x0, f, k; for (k = 0; k < 6; k++) { f = frei(x, p.w, y); if (!f) { weiter = x; break; } x = f; if (x + p.w > o.W * 0.6) break; }
    if (p.x < 0) p.x = weiter; var ok = p.x >= 0 && !frei(p.x, p.w, y);
    if (jung && ok) p.al = 1;
    p.al = ok ? Math.min(1, p.al + o.dt * 6) : 0; if (!ok) p.x = weiter;   /* verdeckt sofort weichen, dann an der neuen Stelle weich erscheinen */
    /* zwei Namen kurz hintereinander: der untere geht vor */
    var eng = B.P.some(function (q) { return q !== p && q.a && q.i < p.i && q.i >= 0 && q.vis > 0.05 && Math.abs(q.y - y) < SH + 2 && q.x < p.x + p.w + 4 && p.x < q.x + q.w + 4; });
    var al = eng ? 0 : p.al * Math.max(0, Math.min(1, (y - y0) / 18 + 0.1)) * Math.max(0, Math.min(1, (o.kt - y - SH) / 14));
    p.y = y; p.vis = al; p.el.ktA = al;
    if (al < 0.02) { p.el.style.display = 'none'; continue; }
    p.el.style.display = 'block'; p.el.style.opacity = al.toFixed(3); p.el.style.transform = 'translate3d(' + (Math.round(p.x * o.dp) / o.dp).toFixed(3) + 'px,' + y.toFixed(3) + 'px,0)';
  }
  return false;
}
var X = { an: an, bild: bild, weg: weg, flaechen: flaechen, neuRechnen: function () { B.neu = true; }, stand: B, neu: neu, rechne: rechne, OPT: OPT, ART: ART, name: name, text: text, Q: Q };
if (typeof module !== 'undefined' && module.exports) module.exports = X; G.KTAkkord = X;
})(typeof window !== 'undefined' ? window : globalThis);
