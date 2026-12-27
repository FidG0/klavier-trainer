/* Klavier-Mithören: Spektrum-Analyse, Zielton-Prüfung. Läuft im Browser und in Node. */
(function (root) {
'use strict';
var P0 = 21, P1 = 108, NP = P1 - P0 + 1;
function hz(p) { return 440 * Math.pow(2, (p - 69) / 12); }
function fftInPlace(re, im) {
  var n = re.length, i, j = 0, k, t;
  for (i = 1; i < n; i++) { var bit = n >> 1; for (; j & bit; bit >>= 1) j ^= bit; j ^= bit; if (i < j) { t = re[i]; re[i] = re[j]; re[j] = t; t = im[i]; im[i] = im[j]; im[j] = t; } }
  for (var len = 2; len <= n; len <<= 1) {
    var ang = -2 * Math.PI / len, wr = Math.cos(ang), wi = Math.sin(ang);
    for (i = 0; i < n; i += len) {
      var cr = 1, ci = 0, h = len >> 1;
      for (k = 0; k < h; k++) {
        var a = i + k, b = a + h, xr = re[b] * cr - im[b] * ci, xi = re[b] * ci + im[b] * cr;
        re[b] = re[a] - xr; im[b] = im[a] - xi; re[a] += xr; im[a] += xi;
        var nr = cr * wr - ci * wi; ci = cr * wi + ci * wr; cr = nr;
      }
    }
  }
}
function Analyzer(sr, N) {
  N = N || 16384; this.sr = sr; this.N = N;
  this.win = new Float32Array(N); for (var i = 0; i < N; i++) this.win[i] = 0.5 - 0.5 * Math.cos(2 * Math.PI * i / (N - 1));
  this.re = new Float32Array(N); this.im = new Float32Array(N); this.mag = new Float32Array(N / 2);
  this.bin = sr / N; this.tune = 0; this.devs = []; this.floor = 1e-6;
  this.build(0);
}
Analyzer.prototype.build = function (cents) {
  var sr = this.sr, N = this.N, k = Math.pow(2, cents / 1200); this.tune = cents; this.hb = [];
  for (var p = P0; p <= P1; p++) {
    var f = hz(p) * k, row = [];
    for (var h = 1; h <= 5; h++) {
      var fc = f * h, lo = fc * Math.pow(2, -0.42 / 12), hi = fc * Math.pow(2, (0.42 + (h > 2 ? 0.25 : 0)) / 12);
      var b0 = Math.max(1, Math.floor(lo / this.bin)), b1 = Math.min(N / 2 - 2, Math.ceil(hi / this.bin));
      row.push(fc < sr / 2 - 200 && b1 >= b0 ? [b0, b1] : null);
    }
    this.hb.push(row);
  }
};
/* Stimmung des Klaviers lernen: Abweichung (Cent) der erwarteten Töne vom Kammerton */
Analyzer.prototype.track = function (E) {
  var mag = this.mag, bin = this.bin, M = mag.length, got = false;
  for (var q = 0; q < E.length; q++) {
    var p = E[q]; if (p < 45 || p > 96) continue;
    var f = hz(p), lo = Math.floor(f * Math.pow(2, -60 / 1200) / bin), hi = Math.ceil(f * Math.pow(2, 60 / 1200) / bin), kb = -1, mx = 0;
    for (var b = lo; b <= hi; b++) if (mag[b] > mx) { mx = mag[b]; kb = b; }
    if (kb < 2 || kb > M - 3 || mx < 8 * this.floor || kb === lo || kb === hi) continue;
    var a = Math.log(mag[kb - 1] + 1e-12), b0 = Math.log(mx), c = Math.log(mag[kb + 1] + 1e-12), den = a - 2 * b0 + c;
    var d = den < 0 ? 0.5 * (a - c) / den : 0, fr = (kb + d) * bin, cents = 1200 * Math.log(fr / f) / Math.LN2;
    if (Math.abs(cents) <= 55) { this.devs.push(cents); got = true; }
  }
  if (this.devs.length > 24) this.devs.splice(0, this.devs.length - 24);
  if (got && this.devs.length >= 3) {
    var s = this.devs.slice().sort(function (x, y) { return x - y; }), med = s[Math.floor(s.length / 2)];
    if (Math.abs(med - this.tune) >= 6) { this.build(Math.round(med)); return true; }
  }
  return false;
};
/* frame: Float32Array (N Samples) -> dB-Pegel je Halbton und Obertöne */
Analyzer.prototype.run = function (x) {
  var N = this.N, re = this.re, im = this.im, w = this.win, i;
  var mean = 0; for (i = 0; i < N; i++) mean += x[i]; mean /= N;
  var ss = 0; for (i = N - Math.min(N, 4096); i < N; i++) ss += (x[i] - mean) * (x[i] - mean); var rms = 10 * Math.log10(ss / Math.min(N, 4096) + 1e-12);
  for (i = 0; i < N; i++) { re[i] = (x[i] - mean) * w[i]; im[i] = 0; }
  fftInPlace(re, im);
  var mag = this.mag, M = N / 2; for (i = 0; i < M; i++) mag[i] = Math.sqrt(re[i] * re[i] + im[i] * im[i]) / N * 4;
  /* Rauschteppich: Median über grobe Blöcke */
  var b0 = Math.floor(80 / this.bin), b1 = Math.min(M - 1, Math.floor(4500 / this.bin)), blk = [];
  for (i = b0; i + 64 <= b1; i += 64) { var s = Array.prototype.slice.call(mag, i, i + 64).sort(function (a, b) { return a - b; }); blk.push(s[24]); }
  blk.sort(function (a, b) { return a - b; });
  var floor = Math.max(1e-7, blk.length ? blk[Math.floor(blk.length * 0.3)] : 1e-6); this.floor = floor;
  var L = new Float32Array(NP * 5);
  for (var p = 0; p < NP; p++) for (var h = 0; h < 5; h++) {
    var r = this.hb[p][h], m = 0;
    if (r) for (var b = r[0]; b <= r[1]; b++) if (mag[b] > m) m = mag[b];
    L[p * 5 + h] = 20 * Math.log10((m + 1e-9) / floor);
  }
  /* Genauigkeit: liegt die Spitze wirklich auf dem Ton (in Cent)? Ein gestimmtes Klavier trifft das,
     Sprache und Nachbartöne meist nicht (deren Spitze liegt daneben oder am Rand des Fensters). */
  var prec = new Float32Array(NP), kk = Math.pow(2, this.tune / 1200);
  for (p = 0; p < NP; p++) {
    var best = 99;
    for (h = 0; h < 3; h++) {
      var rr = this.hb[p][h]; if (!rr) continue;
      var kb = -1, mx = 0; for (b = rr[0]; b <= rr[1]; b++) if (mag[b] > mx) { mx = mag[b]; kb = b; }
      if (kb <= rr[0] || kb >= rr[1] || mx < floor * 6) continue;
      var y0 = Math.log(mag[kb - 1] + 1e-12), y1 = Math.log(mx), y2 = Math.log(mag[kb + 1] + 1e-12), den = y0 - 2 * y1 + y2;
      var dd = den < 0 ? 0.5 * (y0 - y2) / den : 0, fr = (kb + dd) * this.bin, ce = Math.abs(1200 * Math.log(fr / (hz(p + P0) * kk * (h + 1))) / Math.LN2);
      if (ce < best) best = ce;
    }
    prec[p] = best;
  }
  /* stärkste tiefe Spitze (80 bis 1000 Hz), fein: gleitet sie von Bild zu Bild, ist es eher Stimme als Klavier */
  var pb0 = Math.max(2, Math.floor(80 / this.bin)), pb1 = Math.min(M - 2, Math.floor(1000 / this.bin)), pkb = -1, pkm = 0;
  for (b = pb0; b <= pb1; b++) if (mag[b] > pkm) { pkm = mag[b]; pkb = b; }
  /* nur eine echte, schmale Spitze zählt als Stimme; breites Rauschen (Wind, Rumpeln) hat zwar ein Maximum, aber keine Spitze */
  var pkOK = false;
  if (pkb > 24 && pkm > floor * 10) { var nb2 = [], b2; for (b2 = pkb - 22; b2 <= pkb + 22; b2++) if (b2 < pkb - 4 || b2 > pkb + 4) nb2.push(mag[b2]); nb2.sort(function (a, b) { return a - b; }); pkOK = 20 * Math.log10(pkm / (nb2[nb2.length >> 1] + 1e-12)) >= (this.pkProm == null ? 12 : this.pkProm); }
  if (pkOK) { var q0 = Math.log(mag[pkb - 1] + 1e-12), q1 = Math.log(pkm), q2 = Math.log(mag[pkb + 1] + 1e-12), qd = q0 - 2 * q1 + q2; L.pk = (pkb + (qd < 0 ? 0.5 * (q0 - q2) / qd : 0)) * this.bin; } else L.pk = 0;
  /* Tonalität: steht der Teilton als schmale Spitze über seiner direkten Umgebung? Ein Klavierton klingt stehend und schmal,
     Wind, Rumpeln, Stampfen und Rascheln sind breit und füllen die Umgebung mit auf. Wert in dB über dem Median der Nachbarschaft. */
  var prom = new Float32Array(NP * 5), nb = this.nbuf || (this.nbuf = new Float32Array(64)), G = 4, W = 22;
  if (N >= 8192) for (p = 0; p < NP; p++) for (h = 0; h < 5; h++) {
    var r3 = this.hb[p][h]; if (!r3) continue;
    var kb3 = -1, mx3 = 0; for (b = r3[0]; b <= r3[1]; b++) if (mag[b] > mx3) { mx3 = mag[b]; kb3 = b; }
    if (kb3 < W + 1 || kb3 > M - W - 2 || mx3 < floor * 3) continue;
    var c3 = 0; for (b = kb3 - W; b <= kb3 + W; b++) if (b < kb3 - G || b > kb3 + G) nb[c3++] = mag[b];
    var sub = Array.prototype.slice.call(nb, 0, c3).sort(function (a, b) { return a - b; });
    prom[p * 5 + h] = 20 * Math.log10(mx3 / (sub[c3 >> 1] + 1e-12));
  }
  L.prom = prom;
  L.prec = prec; L.rms = rms;
  return { L: L, floor: floor, prec: prec, rms: rms };
};
/* Tonhöhenwerte: Mischung aus Grundton und Obertönen, Oktav-Geister gedämpft */
function pitchScores(L) {
  var s = new Float32Array(NP);
  for (var p = 0; p < NP; p++) {
    var a = L[p * 5], b = L[p * 5 + 1], c = L[p * 5 + 2], d = L[p * 5 + 3];
    var low = (p + P0) < 48;                      /* tiefe Töne: Grundton schwach, Obertöne zählen */
    var base = low ? Math.max(a, 0.6 * a + 0.4 * b) : a;
    var comb = (Math.max(b, 0) + Math.max(c, 0) + Math.max(d, 0)) / 3;
    var v = 0.62 * base + 0.38 * comb;
    var mn = Math.min(base, Math.max(b, c));      /* beides muss da sein */
    s[p] = Math.min(v, mn + 6);
  }
  return s;
}
root.KTListen = { Analyzer: Analyzer, pitchScores: pitchScores, P0: P0, P1: P1, NP: NP, hz: hz, fft: fftInPlace };
if (typeof module !== 'undefined') module.exports = root.KTListen;
})(typeof window !== 'undefined' ? window : globalThis);

(function (root) {
'use strict';
var P0 = 21, NP = 88, OFF = [0, 12, 19.02, 24, 27.86];
var DEF = { gate: 11.265, a: 0.603, b: 0.397, t1: 30, dd: 12.699, T: 50.486, cm: 15.129, nb: 3, maxn: 6, lowp: 48, hiT: 10.476, mix: 0.5 };
function detect(L, P) {
  P = P || DEF; var H = new Float32Array(L.length), mx = 0, i0;
  for (i0 = 0; i0 < L.length; i0++) if (L[i0] > mx) mx = L[i0];
  if (mx < P.gate + 6) return [];
  for (i0 = 0; i0 < L.length; i0++) H[i0] = L[i0] < P.gate ? 0 : Math.max(0, L[i0] - mx + 60);
  var out = [], used = new Uint8Array(NP);
  function score(p) {
    var h1 = H[p * 5], h2 = H[p * 5 + 1], h3 = H[p * 5 + 2], h4 = H[p * 5 + 3];
    var comb = (Math.max(h2, 0) + Math.max(h3, 0) + Math.max(h4, 0)) / 3;
    var e1 = h1;
    if (p + P0 < P.lowp) e1 = Math.max(h1, (Math.max(h2, 0) + Math.max(h3, 0)) / 2 - P.dd);
    if (e1 < P.t1) return -1;
    return P.a * e1 + P.b * comb + (p + P0 > 80 ? P.hiT : 0);
  }
  for (var it = 0; it < P.maxn; it++) {
    var best = -1, bv = -1;
    var S = new Float32Array(NP); for (var p = 0; p < NP; p++) S[p] = used[p] ? -1 : score(p);
    for (p = 0; p < NP; p++) {
      if (S[p] < P.T) continue;
      var lo = p > 0 ? S[p - 1] : -1, hi = p < NP - 1 ? S[p + 1] : -1;
      if (S[p] + P.nb < Math.max(lo, hi)) continue;     /* Nachbarhalbton stärker: Leck */
      if (S[p] > bv) { bv = S[p]; best = p; }
    }
    if (best < 0) break;
    out.push({ p: best + P0, s: bv }); used[best] = 1;
    for (var h = 0; h < 5; h++) {
      var lev = H[best * 5 + h], pos = best + OFF[h];
      for (var q = 0; q < NP; q++) for (var k = 0; k < 5; k++) {
        if (q === best && k === h) continue;
        if (Math.abs(q + OFF[k] - pos) < 0.45 && H[q * 5 + k] <= lev + P.cm) H[q * 5 + k] = 0;
      }
    }
    H[best * 5] = 0;
  }
  return out;
}
root.KTDetect = { detect: detect, DEF: DEF };
if (typeof module !== 'undefined') module.exports = root.KTDetect;
})(typeof window !== 'undefined' ? window : globalThis);

(function (root) {
'use strict';
var P0 = 21, NP = 88, OFF = [0, 12, 19.02, 24, 27.86];
var VDEF = { gate: 19.788, a: 0.664, t1: 36.957, dd: 19.85, Tc: 37.507, cm: -0.163, nb: 5.269, lowp: 48, hiT: 11.616 };
function prep(L, P) {
  var H = new Float32Array(L.length), mx = 0, i;
  for (i = 0; i < L.length; i++) if (L[i] > mx) mx = L[i];
  if (mx < P.gate + 6) return null;
  for (i = 0; i < L.length; i++) H[i] = L[i] < P.gate ? 0 : Math.max(0, L[i] - mx + 60);
  return H;
}
function scoreAt(H, p, P) {
  var h1 = H[p * 5], h2 = H[p * 5 + 1], h3 = H[p * 5 + 2], h4 = H[p * 5 + 3];
  var comb = (h2 + h3 + h4) / 3, e1 = h1;
  if (p + P0 < P.lowp) e1 = Math.max(h1, (h2 + h3) / 2 - P.dd);
  if (e1 < P.t1) return -1;
  return P.a * e1 + (1 - P.a) * comb + (p + P0 > 80 ? P.hiT : 0);
}
function cancel(H, from, P) { /* Obertöne des Tons 'from' aus H entfernen */
  for (var h = 0; h < 5; h++) {
    var lev = H[from * 5 + h], pos = from + OFF[h];
    for (var q = 0; q < NP; q++) for (var k = 0; k < 5; k++) {
      if (q === from && k === h) continue;
      if (Math.abs(q + OFF[k] - pos) < 0.45 && H[q * 5 + k] <= lev + P.cm) H[q * 5 + k] = 0;
    }
  }
}
/* E: erwartete MIDI-Töne. Rückgabe: {ok:[bool], sc:[Zahl]} */
function verify(L, E, P) {
  P = P || VDEF; var H0 = prep(L, P), res = { ok: [], sc: [] };
  if (!H0) { E.forEach(function () { res.ok.push(false); res.sc.push(-1); }); return res; }
  var idx = E.map(function (m, i) { return i; }).sort(function (a, b) { return E[a] - E[b]; });
  idx.forEach(function (i) {
    var p = E[i] - P0, H = Float32Array.from(H0);
    E.forEach(function (m) { if (m < E[i]) cancel(H, m - P0, P); });
    var s = scoreAt(H, p, P), ok = s >= P.Tc;
    if (ok) for (var dn = -1; dn <= 1; dn += 2) {
      var q = p + dn; if (q < 0 || q >= NP || E.indexOf(q + P0) >= 0) continue;
      if (scoreAt(H, q, P) > s + P.nb) ok = false;
    }
    res.ok[i] = ok; res.sc[i] = s;
  });
  return res;
}
root.KTVerify = { verify: verify, VDEF: VDEF, prep: prep, scoreAt: scoreAt, cancel: cancel };
if (typeof module !== 'undefined') module.exports = root.KTVerify;
})(typeof window !== 'undefined' ? window : globalThis);



(function (root) {
'use strict';
var V = root.KTVerify, D = root.KTDetect;
var NAMES = (root.KTSprache && root.KTSprache.noten) || ['C', 'Cis', 'D', 'Dis', 'E', 'F', 'Fis', 'G', 'Gis', 'A', 'B', 'H'];
function nm(p) { return NAMES[p % 12] + (Math.floor(p / 12) - 1); }
/* Anschlag-Erkennung: Spektralfluss (log-Betrag, 1024er Fenster, 10-ms-Schritt) */
function OnsetDetector(sr, th, kappe, ruhe) {   /* kappe: ein einzelner Knall (Klopfen) hebt die Schwelle höchstens auf dieses Vielfache des Üblichen, sonst wäre die App danach 0,6 s fast taub */
  this.ruhe = ruhe || 0.07; this.kappe = kappe || 0; this.sr = sr; this.hop = Math.round(sr * 0.01); this.N = 1024; this.th = th || 1.8;
  this.buf = new Float32Array(this.N); this.fill = 0; this.t = 0; this.prev = null; this.fl = []; this.last = -9; this.lvl = [];
  this.w = new Float32Array(this.N); for (var i = 0; i < this.N; i++) this.w[i] = 0.5 - 0.5 * Math.cos(2 * Math.PI * i / (this.N - 1));
  this.re = new Float32Array(this.N); this.im = new Float32Array(this.N);
  this.k0 = Math.floor(150 / (sr / this.N)); this.k1 = Math.floor(5000 / (sr / this.N)); this.pos = 0; this.ring = new Float32Array(this.N);
}
OnsetDetector.prototype.feed = function (x) {
  var out = [];
  for (var i = 0; i < x.length; i++) {
    this.ring[this.pos % this.N] = x[i]; this.pos++;
    if (this.pos % this.hop === 0 && this.pos >= this.N) {
      var N = this.N, re = this.re, im = this.im, j;
      for (j = 0; j < N; j++) { re[j] = this.ring[(this.pos - N + j) % N] * this.w[j]; im[j] = 0; }
      root.KTListen.fft(re, im);
      var cur = new Float32Array(this.k1 - this.k0), e = 0;
      for (j = this.k0; j < this.k1; j++) { var m = Math.sqrt(re[j] * re[j] + im[j] * im[j]) / N; cur[j - this.k0] = Math.log(1 + 3000 * m); e += m; }
      this.t = this.pos / this.sr;
      var flux = 0; if (this.prev) for (j = 0; j < cur.length; j++) { var d = cur[j] - this.prev[j]; if (d > 0) flux += d; }
      this.prev = cur; this.fl.push(flux); this.lvl.push(e); if (this.fl.length > 120) { this.fl.shift(); this.lvl.shift(); }
      var n = this.fl.length; if (n < 20) continue;
      var f = this.fl, roh = f, mean = 0; if (this.kappe) { var fs = f.slice(n - 60 > 0 ? n - 60 : 0, n - 3).sort(function (a, b) { return a - b; }), gr = this.kappe * (fs[Math.floor(fs.length * 0.75)] + 1); f = f.map(function (y) { return Math.min(y, gr); }); }
      for (j = n - 60 > 0 ? n - 60 : 0; j < n - 3; j++) mean += f[j]; mean /= (n - 3 - (n - 60 > 0 ? n - 60 : 0));
      var sd = 0; for (j = n - 60 > 0 ? n - 60 : 0; j < n - 3; j++) sd += (f[j] - mean) * (f[j] - mean); sd = Math.sqrt(sd / (n - 3 - (n - 60 > 0 ? n - 60 : 0)));
      /* Spitze bei n-2 (eine Stelle Verzögerung) */
      f = roh; var c = f[n - 2];
      if (c > f[n - 3] && c >= f[n - 1] && c > mean + this.th * Math.max(sd, mean * 0.15 + 1) && this.t - this.last > this.ruhe && this.lvl[n - 2] > 3e-5) { this.last = this.t; this.kraft = c - mean; out.push(this.t - 0.03); }
    }
  }
  return out;
};
function Session(opt) { this.o = Object.assign({ judge: 0.6, ring: 1.6, lag: 0.12, att: 4, atts: 8, attL: 1.5, rel: 21, pre: 0.15, snr: 12, needOnset: 0, peak: 0, lvl: 26, lvlAbs: -50, voice: 4, vpairs: 5, vhold: 0.15, vrange: 25, tonal: 24, tonA: 8, tonK: 4, wsus: 20, reAtt: 4, tonLow: 8 }, opt || {}); this.reset(); }
Session.prototype.reset = function () { this.E = []; this.R = []; this.rt = -9; this.okRun = 0; this.ons = []; this.used = -9; this.grp = -9; this.done = false; this.hist = []; };
/* Spektren merken, um neue Anschläge von noch klingenden Tönen zu unterscheiden */
Session.prototype.observe = function (L, t, Ls) { var h = this.hist; if (h.length && h[h.length - 1].t >= t) return; h.push({ t: t, L: Float32Array.from(L), S: Ls ? Float32Array.from(Ls) : null }); while (h.length && t - h[0].t > 2) h.shift(); };
Session.prototype.before = function (g0) { var h = this.hist, best = null; for (var i = h.length - 1; i >= 0; i--) if (h[i].t < g0 - 0.005) { best = h[i]; break; } return best ? best.L : null; };
Session.prototype.setTarget = function (E, t, prevE) { this.E = E.slice(); this.R = prevE ? prevE.slice() : []; this.rt = t; this.okRun = 0; this.done = false; this.at = {}; this.conf = {}; this.wc = null; };
Session.prototype.addOnset = function (t) { this.ons.push(t); if (this.ons.length > 40) this.ons.shift(); };
/* nächster noch nicht benutzter Anschlag */
Session.prototype.pending = function () { for (var i = 0; i < this.ons.length; i++) if (this.ons[i] > this.used + 0.09) return this.ons[i]; return -9; };
/* Ein Zielton gilt als gespielt, wenn er (1) klar zu hören ist und (2) neu angeschlagen wurde:
   seine Teiltöne steigen gegenüber ~0,3 s vorher deutlich. So zählt ein noch klingender Ton nicht,
   und ein falscher Ton daneben wird erkannt. */
Session.prototype.ago = function (t, d, key) { var h = this.hist, best = null; for (var i = h.length - 1; i >= 0; i--) if (h[i].t <= t - d + 0.031) { best = h[i]; break; } return best ? best[key || 'L'] : null; };
Session.prototype.push = function (L, t, Ls) {
  var o = this.o, res = { status: 'listen', ok: [], heard: [], wrong: [] };
  /* kein neuer Ton-Ausschnitt seit dem letzten Aufruf: nichts neu bewerten (sonst zählt dasselbe Stück doppelt) */
  if (this.lastT != null && t <= this.lastT) return res; this.lastT = t;
  if (L.rms != null) { var dtl = this.lvT == null ? 0 : t - this.lvT; this.lvT = t; this.lvMax = this.lvMax == null ? L.rms : Math.max(L.rms, this.lvMax - 0.4 * dtl); }
  this.observe(L, t, Ls);
  /* Stimme: die Grundspitze gleitet ständig (Sprechmelodie, Vibrato); ein Klavierton steht still */
  if (o.voice && L.pk != null) {
    var vh = this.vh = this.vh || []; vh.push(L.pk); if (vh.length > 7) vh.shift();
    /* letzte zusammenhängende Kette (gleicher Teilton): wie stark und wie weit gleitet sie */
    var dc = [], lo = vh[vh.length - 1], hi = lo;
    for (var vi = vh.length - 1; vi > 0; vi--) { if (!vh[vi] || !vh[vi - 1]) break; var c = Math.abs(1200 * Math.log(vh[vi] / vh[vi - 1]) / Math.LN2); if (c >= 90) break; dc.push(c); lo = Math.min(lo, vh[vi - 1]); hi = Math.max(hi, vh[vi - 1]); }
    dc.sort(function (x, y) { return x - y; });
    var sp = dc.length >= (o.vpairs || 3) && dc[dc.length >> 1] > o.voice && lo > 0 && 1200 * Math.log(hi / lo) / Math.LN2 > (o.vrange || 0);
    if (sp) this.vUntil = t + (o.vhold || 0.25);
  }
  var voiced = this.vUntil != null && t < this.vUntil; res.voice = voiced;
  var E = this.E, R = this.R; if (!E.length) return res;
  if (voiced) { this.at = {}; this.conf = {}; this.lp = {}; this.okRun = 0; this.wc = null; return res; }
  res.ok = E.map(function () { return false; });
  /* Anschlag: mit kurzem Fenster (Ls) schnell und genau, sonst mit dem langen Fenster */
  var short = !!Ls, A = short ? Ls : L, Lb = short ? this.ago(t, Math.min(0.15, Math.max(0.09, t - (this.rt - o.pre))), 'S') : this.ago(t, Math.min(0.3, Math.max(0.12, t - (this.rt - o.pre))));
  if (!Lb) return res;
  var att = short ? o.atts : o.att;
  var P = V.VDEF, H0 = V.prep(L, P), self = this;
  if (!this.at) this.at = {}; if (!this.conf) this.conf = {}; this.conf = {};
  var amax = 0; for (var qq = 0; qq < A.length; qq++) if (A[qq] > amax) amax = A[qq];
  /* Anstieg zählt nur, wo der Teilton jetzt auch kräftig ist (nicht Rauschen auf leiser Stelle) */
  function attack(p) { var a = -99; for (var h = (short && p < 27 ? 1 : 0); h < 3; h++) { if (A[p * 5 + h] < amax - o.rel || A[p * 5 + h] < o.snr) continue; var d = A[p * 5 + h] - Lb[p * 5 + h]; if (d > a) a = d; } return a; }
  /* Tonalität des Tons: die zwei deutlichsten der ersten drei Teiltöne zusammen (dB über ihrer Umgebung).
     Wind, Rumpeln, Stampfen, Rasseln, Kamera anfassen: meist unter 15. Klaviertöne: fast immer über 25. */
  var PR = L.prom;
  function tonal(p) {
    if (!PR) return 99;
    /* tiefe Töne: Grundton ist am Handy schwach, die Obertöne 2 bis 5 tragen; daher dort alle fünf Teiltöne ansehen */
    var n = p + 21 < 60 ? 5 : 3, b1 = 0, b2 = 0;
    for (var h = 0; h < n; h++) { var v = PR[p * 5 + h]; if (v > b1) { b2 = b1; b1 = v; } else if (v > b2) b2 = v; }
    /* ganz hohe Töne: Obertöne liegen über dem, was ein Handy-Mikro sauber aufnimmt; dort zählt der Grundton fast allein */
    return p + 21 >= 84 ? b1 + Math.max(b2, 0.6 * b1) : b1 + b2;
  }
  var TQ = o.tonal || 0, TA = TQ ? TQ - (o.tonA || 0) : 0, TK = TQ ? TQ - (o.tonK == null ? 3 : o.tonK) : 0;
  function strong(p) { for (var h = 0; h < 3; h++) if (A[p * 5 + h] >= amax - o.rel - 6) return true; return false; }
  var ringing = t - this.rt < o.ring, ok = [], eligible = t >= this.rt - o.pre;
  var idx = E.map(function (m, k) { return k; }).sort(function (a, b) { return E[a] - E[b]; });
  idx.forEach(function (k) {
    var p = E[k] - 21, g = false;
    if (H0) {
      var H = Float32Array.from(H0);
      E.forEach(function (m) { if (m < E[k]) V.cancel(H, m - 21, P); });
      if (ringing) R.forEach(function (m) { if (E.indexOf(m) < 0) V.cancel(H, m - 21, P); });
      var s = V.scoreAt(H, p, P); g = s >= P.Tc;
      if (g) for (var dn = -1; dn <= 1; dn += 2) { var q = p + dn; if (q < 0 || q > 87 || E.indexOf(q + 21) >= 0) continue; if (V.scoreAt(H, q, P) > s + P.nb) g = false; }
    }
    var a = attack(p);
    /* Oktave tiefer frisch angeschlagen und nicht verlangt: dann stammt der Anstieg wohl von dort */
    if (a >= att && p >= 12 && E.indexOf(E[k] - 12) < 0) { var a2 = A[(p - 12) * 5] - Lb[(p - 12) * 5]; if (a2 >= att + 2 && A[(p - 12) * 5] > A[p * 5] - 6) a = Math.min(a, att - 0.1); }
    var LbL0 = self.ago(t, 0.25), rise = LbL0 ? Math.max(L[p * 5] - LbL0[p * 5], L[p * 5 + 1] - LbL0[p * 5 + 1]) : 0;
    /* Bestätigung durch einen Anschlag im Gesamtklang (Hammer auf Saite) kurz davor: Reden, Rauschen, Ausklingen haben das selten */
    var onsOK = true;
    if (o.needOnset) { onsOK = false; for (var oi = self.ons.length - 1; oi >= 0; oi--) { var od = t - self.ons[oi]; if (od >= -0.03 && od <= o.needOnset) { onsOK = true; break; } if (od > o.needOnset) break; } }
    /* echter Ton ist im langen Fenster eine Spitze gegenüber den Halbton-Nachbarn */
    var peakOK = true;
    if (o.peak) { var Lk = Math.max(L[p * 5], L[p * 5 + 1]); for (var dq = -1; dq <= 1; dq += 2) { var qq = p + dq; if (qq < 0 || qq > 87 || E.indexOf(qq + 21) >= 0) continue; if (Math.max(L[qq * 5], L[qq * 5 + 1]) > Lk + o.peak) peakOK = false; } }
    var prOK = !o.precise || !L.prec || L.prec[p] <= o.precise;
    /* laut genug im Vergleich zu dem, was hier sonst gespielt wird (leises Klopfen, Rascheln, Reden im Hintergrund zählt nicht) */
    if (L.rms != null && o.lvl) { var need = Math.max(o.lvlAbs, (self.lvMax == null ? -99 : self.lvMax) - o.lvl); if (L.rms < need) prOK = false; }
    var lowX = E[k] < 60 ? (o.tonLow || 0) : 0;   /* tiefe Töne: dort liegen Rumpeln und Wind, also strenger */
    if (TA && tonal(p) < TA + lowX) prOK = false;
    /* erneut angeschlagener, noch klingender Ton: der Anstieg ist kleiner. Gilt, wenn im Gesamtklang gerade ein Anschlag war
       und der Ton sehr klar als Klavierton dasteht */
    var aNeed = att;
    if (o.reAtt && g && a >= att - o.reAtt && TQ && tonal(p) >= TQ + 12) { for (var oi2 = self.ons.length - 1; oi2 >= 0; oi2--) { var od2 = t - self.ons[oi2]; if (od2 >= -0.03 && od2 <= 0.15) { aNeed = att - o.reAtt; break; } if (od2 > 0.15) break; } }
    if (eligible && prOK && peakOK && (onsOK || (a >= att + (o.noOnsetExtra || 5) && g)) && a >= aNeed && (g || rise >= 0.5) && self.at[k] == null) { self.at[k] = t; (self.lp = self.lp || {})[k] = self.ago(t, 0.06) || L; }
    /* mit dem langen, frequenzgenauen Fenster gegenprüfen: ist der Ton selbst lauter geworden (nicht nur der Nachbar)? */
    var lg = true;
    if (short && self.at[k] != null && o.attL > 0) { var Lp = self.lp[k], best = -99; for (var h3 = 0; h3 < 3; h3++) { var dv3 = L[p * 5 + h3] - Lp[p * 5 + h3]; if (dv3 > best) best = dv3; } lg = best >= o.attL; }
    /* fast (Mitspielen im Takt): der nächste Ton kommt oft schon nach 0,2 s, da reicht der saubere Anschlag */
    ok[k] = (g || o.fast) && lg && self.at[k] != null && t - self.at[k] <= 0.7 && (!short || strong(p)) && (!TK || tonal(p) >= TK + lowX);
  });
  ok.forEach(function (v, k) { if (v) self.conf[k] = true; });
  res.ok = ok; var all = ok.every(Boolean);
  if (all) this.okRun++; else this.okRun = 0;
  if (this.okRun >= (o.fast ? 1 : 2)) { this.done = true; this.used = t; this.at = {}; this.conf = {}; this.lp = {}; this.wc = null; res.status = 'ok'; return res; }
  /* falsch: kräftiger neuer Anschlag eines nicht verlangten Tons, oder angefangen und Töne fehlen */
  if (eligible && H0) {
    var cand = [], eLo = Math.min.apply(null, E), eHi = Math.max.apply(null, E), LbL = this.ago(t, 0.3);
    for (var q = 0; q < 88; q++) {
      var m = q + 21; if (E.indexOf(m) >= 0 || R.indexOf(m) >= 0) continue;
      if ([12, 19, 24, 28].some(function (d) { return E.indexOf(m - d) >= 0 || R.indexOf(m - d) >= 0; })) continue;   /* Oberton eines Ziel- oder Vortons */
      if (m < Math.min(33, eLo - 2) || m < eLo - 14 || m > eHi + 14) continue;   /* weit weg vom Stück: Rumpeln, Rauschen */
      if (m < 48 && m < eLo - 9) continue;   /* tiefes Brummen von Gehäuse/Raum beim Anschlag, kein gespielter Ton */
      var aq = A[q * 5] - Lb[q * 5], aq2 = A[q * 5 + 1] - Lb[q * 5 + 1];
      if (Math.max(aq, aq2) < att + 3 || Math.max(A[q * 5], A[q * 5 + 1]) < o.snr + 3) continue;   /* deutlich über dem Rauschen */
      if (LbL && Math.max(L[q * 5] - LbL[q * 5], L[q * 5 + 1] - LbL[q * 5 + 1]) < 3) continue;   /* auch im langen Fenster lauter (kein Rauschen) */
      /* tiefe Töne liegen im Spektrum eng: ein lauter Zielton daneben färbt auf den Nachbarn ab */
      var leak = false, Lq = Math.max(L[q * 5], L[q * 5 + 1]);
      for (var dd = -3; dd <= 3 && !leak; dd++) { if (!dd || (Math.abs(dd) >= 2 && m >= 52) || m >= 72) continue; if ((E.indexOf(m + dd) >= 0 || R.indexOf(m + dd) >= 0) && L[(q + dd) * 5] >= Lq - 2) leak = true; }
      /* im vollen Akkord: Geist eine Oktave unter einem lauten Zielton */
      if (!leak && E.length >= 3 && E.indexOf(m + 12) >= 0 && q + 12 < 88 && L[(q + 12) * 5] > Lq + 6) leak = true;
      /* echter Ton ist eine Spitze: ist ein Nachbar (z. B. ein noch klingender Basston) lauter, ist das nur Übersprechen */
      for (var d2 = -(m < 52 ? 3 : 2); d2 <= (m < 52 ? 3 : 2) && !leak; d2++) { if (!d2 || q + d2 < 0 || q + d2 >= 88) continue; if (Math.max(L[(q + d2) * 5], L[(q + d2) * 5 + 1]) > Lq + 1) leak = true; }
      if (leak) continue;
      if (TQ && tonal(q) < TQ + (o.tonalW || 3)) continue;   /* falscher Ton muss erst recht ein klarer Ton sein, kein Geräusch */
      var Hq = Float32Array.from(H0); E.forEach(function (mm) { if (mm < m) V.cancel(Hq, mm - 21, P); });
      if (V.scoreAt(Hq, q, P) >= P.Tc + 3) cand.push({ m: m, a: Math.max(aq, aq2) });
    }
    if (cand.length && !this.wc) { this.wc = { t: t, m: cand.sort(function (x, y) { return y.a - x.a; }).map(function (c) { return c.m; }), lv: {}, gap: {} }; this.wc.m.forEach(function (m) { var q = m - 21; self.wc.lv[m] = Math.max(A[q * 5], A[q * 5 + 1]); self.wc.gap[m] = 0; }); }
    /* hält der gehörte falsche Ton? Ein Klavierton klingt weiter, ein Schlag (Stampfen, Klopfen) fällt sofort zusammen */
    else if (this.wc && this.wc.lv && TQ && !o.noGap) this.wc.m.forEach(function (m) { var q = m - 21; if (Math.max(A[q * 5], A[q * 5 + 1]) < self.wc.lv[m] - (o.wsus || 14)) self.wc.gap[m]++; });
    /* "angefangen, aber Töne fehlen" nur, wenn mindestens ein Zielton wirklich sicher gehört wurde und ein anderer nie:
       ein kurzer Anstieg durch Geräusch allein ist noch kein Spielversuch */
    var confK = Object.keys(this.conf), anyAt = (o.tonal && !o.noConf ? confK.filter(function (k) { return self.at[k] != null; }) : Object.keys(this.at)).map(function (k) { return self.at[k]; });
    if (o.tonal && !o.noConf && confK.length >= E.length) anyAt = [];
    var t0 = anyAt.length ? Math.min.apply(null, anyAt) : null;
    /* alle Zieltöne schon angeschlagen und nur die Gegenprüfung fehlt noch: etwas länger warten */
    var allAt = E.every(function (m, k) { return self.at[k] != null; }), extra = allAt ? 0.5 : 0;
    /* gehörter falscher Ton muss beim Melden noch klingen: ein Klavierton hält, ein Schlag oder Klappern ist dann schon weg */
    if (TQ && this.wc && t - this.wc.t >= o.judge * 0.75 + extra) { this.wc.m = this.wc.m.filter(function (m) { return tonal(m - 21) >= TQ - 3 && !(self.wc.gap && self.wc.gap[m] > 1); }); if (!this.wc.m.length) this.wc = null; }
    var wrongNow = (this.wc && t - this.wc.t >= o.judge * 0.75 + extra) || (t0 != null && t - t0 >= o.judge + 0.45 + extra);
    /* Anschläge ohne sichere Bestätigung verfallen still: neuer Versuch, ohne "falsch" zu melden (sonst bleibt ein halb erkannter Akkord hängen) */
    if (!wrongNow && !all && o.tonal && !o.noConf) {
      var allAt0 = Object.keys(this.at).map(function (k) { return self.at[k]; });
      if (allAt0.length && t - Math.min.apply(null, allAt0) >= o.judge + 0.45 + extra) { this.at = {}; this.conf = {}; this.lp = {}; this.okRun = 0; }
    }
    if (wrongNow && !all) {
      res.status = 'wrong'; res.wrong = this.wc ? this.wc.m.slice(0, 3) : []; res.heard = res.wrong.slice();
      res.missing = E.filter(function (m, k) { return !ok[k]; });
      this.used = t; this.at = {}; this.conf = {}; this.lp = {}; this.wc = null; this.okRun = 0; this.rt = t + 0.15;
    }
  }
  return res;
};
root.KTSession = Session; root.KTOnset = OnsetDetector; root.KTNames = nm;
if (typeof module !== 'undefined') module.exports = { Session: Session, nm: nm };
})(typeof window !== 'undefined' ? window : globalThis);

(function (root) {
'use strict';
/* Mitspielen im Takt (23.12.2026): jeder Anschlag wird einmal bewertet, genau an seiner Stelle im Ton (Spektrum kurz danach gegen kurz davor),
   und gehört dann zu dem Ton des Stücks, dem er zeitlich am nächsten liegt. Vorher prüfte jedes Zeitfenster für sich, ob sein Ton „neu klingt“:
   kam derselbe Ton kurz vorher schon einmal, zählte der alte Anschlag mit, der richtige galt dann als 0,2 bis 0,4 s zu früh oder fehlte. */
var N = 4096;
var OKT_TIEF_ALT = typeof location !== 'undefined' && /[?&]okttief=0/.test(location.search || '');   /* 26.12.2026 (Runde 3): Rückfall für die strengere Prüfung der tieferen Oktave */
/* 27.12.2026 (Runde 6): Rückgriff-Regel beim Mitspielen (followNeu in app.js, Wert rueck). Am Mikrofon AUS: ohne Hall kein Griff Verlust (fremdes Klavier, alles einen Halbton zu hoch 110 auf 74 gezählt),
   mit Raumhall gingen bei zu spätem Spiel 6 von 1150 richtigen Griffen verloren (Für Elise, Anfang). Zum Weitermessen ?rueck=1 oder KT_O='{"rueck":1}'. Am Kabel ist sie an (ktmidi.js) */
var RUECK_AN = typeof location !== 'undefined' && /[?&]rueck=1/.test(location.search || '');
function Follow(sr, ab, o) {
  this.sr = sr; this.o = Object.assign({ rise: 5, riseL: 4, rel: 26, snr: 10, nb: 2, low: 50, oct: 4, dr: 10, fein: 330, fl: 14, fr: 8, wieder: 1.5, solo: 1, nb2: 8, okt2: 16, oktb: 28, sink: -4, verd0: 16, verd2: 12, spitz: 17, mask: 3, pre: 0.012, th: 1.1, kappe: 3, reif: 0.02, ruhe: 0.045, nochmal: -5, nochmalH: 6, nochmalT: 0.45, leise: 0.18, cent: 70, wegF: 2, halt: 0.2, rein: 0.3, kiNah: -2, kiFern: 0, kiWieder: 0, kiTh: 0.6, kiOkt: 3, kiOktTief: OKT_TIEF_ALT ? 3 : 1, oktBass: 109, oktKlingt: 2.5, kiHalb: 99, vorgriff: 1, rueck: RUECK_AN ? 1 : 0 }, o || {});
  /* mit Hör-KI darf die Anschlag-Suche viel empfindlicher sein: Fehlalarme sortiert das Netz aus */
  this.hoer = root.KTHoer && root.KT_HOER && !this.o.ohneKi ? new root.KTHoer(sr) : null; this.st = new Float32Array(45); this.stT = []; this.stF = [];
  if (this.hoer) this.o.th = this.o.kiTh;
  this.an = new root.KTListen.Analyzer(sr, N); this.od = new root.KTOnset(sr, this.o.th, this.o.kappe, this.o.ruhe); this.ons = [];
  if (this.hoer && gelernt) this.stimmung(gelernt);
  this.kr = []; this.ref = [];   /* Wucht der letzten Anschläge, und die der sicher erkannten */
  this.letzt = {};   /* wann jede Taste zuletzt sicher zu hören war */
  this.od.pos = ab || 0;   /* ab: so viele Mikrofonwerte liefen schon, damit beide dieselbe Uhr haben */
}
/* x: neues Mikrofon-Paket, jeder Anschlag kommt in die Liste */
Follow.prototype.feed = function (x) { var s = this; this.od.feed(x).forEach(function (t) { s.ons.push(t); s.kr.push([t, s.od.kraft]); if (s.kr.length > 60) s.kr.shift(); }); };
/* Wucht eines Anschlags im Vergleich zu den letzten sicheren. Ausklingen und Schwebungen melden sich auch, aber meist mit einem Zehntel davon (gemessen: 90 % unter 0,23, echte zu 95 % über 0,3) */
Follow.prototype.wucht = function (on) { var a = this.kr.filter(function (k) { return k[0] === on; })[0], b = this.ref.slice().sort(function (x, y) { return x - y; }); return a && b.length > 2 ? a[1] / b[b.length >> 1] : 1; };
/* nächster Anschlag, dessen Klang schon ganz im Puffer liegt */
Follow.prototype.next = function (tm) { return this.ons.length && this.ons[0] + this.o.reif + Math.max(N / this.sr, this.hoer ? this.hoer.N / this.sr : 0) <= tm ? this.ons.shift() : null; };
/* Pegel der Teiltöne 1 bis 4 je Halbton, in dB, ohne Bezug auf den Rauschteppich (der springt zwischen zwei Fenstern) */
Follow.prototype.spek = function (x) {
  var A = this.an, w = A.win, i, me = 0, L = new Float32Array(88 * 4);
  for (i = 0; i < N; i++) me += x[i]; me /= N;
  for (i = 0; i < N; i++) { A.re[i] = (x[i] - me) * w[i]; A.im[i] = 0; }
  root.KTListen.fft(A.re, A.im);
  for (i = 0; i < N / 2; i++) A.mag[i] = Math.sqrt(A.re[i] * A.re[i] + A.im[i] * A.im[i]) / N * 4;
  for (var p = 0; p < 88; p++) for (var h = 0; h < 4; h++) {
    var r = A.hb[p][h], m = 0, kb = -1;
    if (r) {
      for (var b = r[0]; b <= r[1]; b++) if (A.mag[b] > m) { m = A.mag[b]; kb = b; }
      /* Hügel gehört zur Nachbartaste (steigt über den Rand hinaus weiter): nur der Wert auf der eigenen Tonhöhe zählt */
      if (kb === r[0] && A.mag[kb - 1] > m || kb === r[1] && A.mag[kb + 1] > m) { var mi = root.KTListen.hz(p + 21) * (h + 1) / A.bin, i0 = Math.floor(mi), z = mi - i0; m = A.mag[i0] * (1 - z) + A.mag[i0 + 1] * z; }
    }
    L[p * 4 + h] = 20 * Math.log10(m + 1e-7);
  }
  var q = Array.from(A.mag.subarray(Math.round(80 / A.bin), Math.round(4500 / A.bin))).sort(function (a, b) { return a - b; });
  L.floor = 20 * Math.log10(q[Math.floor(q.length * 0.3)] + 1e-7); return L;
};
/* get(ende): die letzten N Werte bis zur Mikrofonzeit ende (Sekunden). ps: gefragte Töne, nah: davon die, die gerade dran sind. Antwort: welche davon wurden bei on neu angeschlagen */
Follow.prototype.strike = function (get, on, ps, nah) {
  var letzt = this.letzt, o = this.o, d = N / this.sr, an = this.an, B = this.spek(get(on - o.pre, N)), Bm = Float32Array.from(an.mag), schwach = this.wucht(on) < o.leise, Aw = get(on + o.reif + d, N), A = this.spek(Aw), mx = -200, fl = Math.max(A.floor, -130), i;
  for (i = 0; i < 88; i++) mx = Math.max(mx, A[i * 4]);
  function lev(p, h) { return A[p * 4 + h]; } function rise(p, h) { return A[p * 4 + h] - Math.max(B[p * 4 + h], fl); }
  /* Klopfen und Klatschen verteilen sich glatt über alle Höhen, ein Ton ragt oberhalb von 300 Hz immer spitz heraus (gemessen: 4 bis 14 dB gegen über 21 dB) */
  var neu = new Float32Array(88), mn = -200, sp = -99;
  for (i = 0; i < 88; i++) { neu[i] = 10 * Math.log10(Math.max(1e-14, Math.pow(10, Math.max(A[i * 4], fl) / 10) - Math.pow(10, Math.max(B[i * 4], fl) / 10))); mn = Math.max(mn, neu[i]); }
  for (i = 0; i < 88; i++) neu[i] = Math.max(neu[i], mn - 40);
  for (i = 42; i < 84; i++) if (neu[i] > mn - 35) sp = Math.max(sp, neu[i] - neu.slice(i - 6, Math.min(88, i + 7)).sort()[6]);
  if (sp < o.spitz) {
    /* tiefe Griffe haben oben oft keine Spitze (vor allem in Oktaven). Sie klingen aber weiter, ein Klopfen ist nach 0,08 s weg */
    var tief = nah.some(function (m) { return m < 60 && Math.max(rise(m - 21, 0), rise(m - 21, 1)) > 15; }), e1 = 0, e2 = 0, z = Math.round(0.025 * this.sr);
    for (i = 0; i < z; i++) { e1 += Aw[i] * Aw[i]; e2 += Aw[N - 1 - i] * Aw[N - 1 - i]; }
    if (!tief || e2 < o.halt * e1) return ps.map(function () { return 0; });
  }
  var OFF = [0, 12, 19, 24], OB = [12, 19, 24, 28, 31, 36];
  function erklaert(m) { return OB.some(function (d) { return ps.indexOf(m - d) >= 0; }); }   /* Oberton eines gefragten Tons */
  /* ist in diesem Anschlag ein anderer, nicht gefragter Ton neu? Dann gilt für nachklingende Töne die strenge Regel */
  var fremd = false;
  for (i = 24; i < 80 && !fremd; i++) { if (ps.indexOf(i + 21) >= 0 || ps.indexOf(i + 20) >= 0 || ps.indexOf(i + 22) >= 0 || erklaert(i + 21)) continue; if (lev(i, 0) > mx - o.fl && rise(i, 0) > o.fr && lev(i, 0) > lev(i - 1, 0) && lev(i, 0) > lev(i + 1, 0)) fremd = true; }
  /* q ist gerade neu dazugekommen und kein Teilton eines jetzt erwarteten Tons */
  function neuFremd(q, ab) { var p = q - 21; return p >= 0 && p < 88 && nah.indexOf(q) < 0 && !OB.some(function (d) { return nah.indexOf(q - d) >= 0; }) && rise(p, 0) > o.rise && lev(p, 0) > ab && (p < 1 || lev(p, 0) >= lev(p - 1, 0)) && (p > 86 || lev(p, 0) >= lev(p + 1, 0)); }
  function lose(m) {
    /* Grundton und dritter Teilton: die Oktave darüber hat beide nicht. Die Quinte darüber hat den dritten, zeigt sich aber selbst */
    var p = m - 21, r = -99, hn = fein(m);
    for (var h = 0; h < 3; h += 2) if (lev(p, h) > mx - o.rel && lev(p, h) > fl + o.snr && !(h && neuFremd(m + 7, lev(p, 2) - 12))) r = Math.max(r, rise(p, h) - (h > hn ? 1.5 * (h - hn) : 0));
    /* die Oktave darunter bringt den Grundton mit, verrät sich aber durch sich selbst und ihren dritten Teilton (Quinte über dem gefragten Ton) */
    var l1 = Math.max(lev(p, 0), lev(p, 1)), ab = m < 57 ? o.oktb : o.okt2;
    if (neuFremd(m - 12, l1 - ab) && neuFremd(m + 7, l1 - o.okt2 - 6)) return -99;
    /* klingt dort noch etwas Lautes nach, sind Grundton und dritter Teilton zugedeckt: dann darf der zweite oder vierte es zeigen */
    if (r < o.rise && Math.max(rise(p, 0), rise(p, 2)) > o.sink) for (h = 1; h < 4; h += 2) { var n1 = p + OFF[h] < 88 ? neu[p + OFF[h]] : -200; if (lev(p, h) > mx - o.rel && lev(p, h) > fl + o.snr && B[p * 4] > n1 - o.verd0 && B[p * 4 + 2] > n1 - o.verd2) r = Math.max(r, rise(p, h) - (h > hn ? 1.5 * (h - hn) : 0)); }
    return r; }
  function steig(m) {
    /* Grundton und dritter Teilton entscheiden (die Oktaven klingen auch ohne diese Taste). Ein Teilton zählt nicht, wenn ein anderer gerade neuer Ton genau dort auch einen hat */
    var p = m - 21, r = -99, hn = fein(m);
    for (var h = 0; h < 3; h += 2) { if (lev(p, h) < mx - o.rel || lev(p, h) < fl + o.snr) continue; var zu = false;
      for (var g = 0; g < 4 && !zu; g++) { var i = p + OFF[h] - OFF[g]; if (i === p || i < 0 || i > 87 || OFF.indexOf(i - p) >= 0) continue; if (rise(i, 0) > o.rise && lev(i, 0) > lev(p, h) - o.mask) zu = true; }
      if (!zu) r = Math.max(r, rise(p, h) - (h > hn ? 1.5 * (h - hn) : 0)); }
    return r; }
  function fein(m) { return Math.min(3, Math.max(0, Math.ceil(o.fein / root.KTListen.hz(m)) - 1)); }   /* erster Teilton, bei dem das Fenster Halbtöne trennt */
  /* dieselbe Taste schnell noch einmal: der Ton klingt noch fast voll, lauter wird kaum etwas (gemessen bei 8 Anschlägen je Sekunde: -5 bis +4 dB).
     Dann zählt der Anschlag selbst, wenn der Ton der lauteste ist und sonst nichts Neues dazukam. Eine andere Taste oder die Oktave verrät sich durch einen Teilton, der stark steigt */
  function nochmal(m) {
    var p = m - 21, h, mxr = -99; if (nah.indexOf(m) < 0 || !(on - letzt[m] < o.nochmalT) || B[p * 4] < mx - 12 || Math.max(lev(p, 0), lev(p, 1), lev(p, 2)) < mx - 2) return false;
    for (h = 0; h < 4; h++) if (lev(p, h) > mx - 30) mxr = Math.max(mxr, rise(p, h)); if (mxr < o.nochmal || mxr > o.nochmalH) return false;
    for (i = 12; i < 84; i++) if (i !== p && rise(i, 0) > 6 && lev(i, 0) > mx - 26 && lev(i, 0) > lev(i - 1, 0) && lev(i, 0) > lev(i + 1, 0)) return false;
    return true; }
  var RS = ps.map(function (m) { return nah.indexOf(m) >= 0 ? lose(m) : steig(m); });   /* der jetzt erwartete Ton darf sich an jedem Teilton zeigen, ein früherer oder späterer braucht den klaren Beweis */
  var neuDa = RS.some(function (r) { return r > 8; });
  /* liegt das Neue wirklich auf dieser Taste? In der Tiefe verschmelzen Nachbartasten im Spektrum, die Spitze selbst sitzt aber genau: gemessen wird sie an bis zu sechs Teiltönen */
  function daneben(m) {
    var f = root.KTListen.hz(m) * Math.pow(2, an.tune / 1200), gut = 0, weg = 0;
    for (var h = 1; h <= 6; h++) {
      var fc = f * h / an.bin, i0 = Math.floor(fc * 0.925), i1 = Math.ceil(fc * 1.08), kb = -1, mb = 0, x;
      if (i1 - i0 < 5 || i1 > N / 2 - 3) continue;   /* ein Halbton muss mindestens einen Messpunkt breit sein */
      if (ps.some(function (q) { if (q === m) return false; for (var g = 1; g < 17; g++) if (Math.abs(12 * Math.log(root.KTListen.hz(q) * g / (root.KTListen.hz(m) * h)) / Math.LN2) < 2.2) return true; return false; })) continue;   /* dort liegt auch ein anderer gefragter Ton */
      for (x = i0; x <= i1; x++) { var dz = an.mag[x] - Bm[x]; if (dz > mb) { mb = dz; kb = x; } }
      if (kb <= i0 || kb >= i1 || mb < Math.pow(10, (mx - 26) / 20) || an.mag[kb] < 2 * Bm[kb]) continue;
      var a = Math.log(an.mag[kb - 1] + 1e-9), b = Math.log(an.mag[kb] + 1e-9), c = Math.log(an.mag[kb + 1] + 1e-9), den = a - 2 * b + c, ce = 1200 * Math.log((kb + (den < 0 ? 0.5 * (a - c) / den : 0)) / fc) / Math.LN2;
      if (Math.abs(ce) > o.cent) weg += mb; else gut += mb;
    }
    return weg > o.wegF * gut; }
  var da = ps.map(function (m, k) {
    if (schwach && on - letzt[m] < 1.5) return 0;   /* zu schwach für einen neuen Anschlag derselben Taste */
    var p = m - 21, r = RS[k], q, hn = fein(m);
    var need = !fremd && nah.indexOf(m) >= 0 && lev(p, 0) > mx - o.fl ? (neuDa ? o.wieder : o.solo) : m < o.low ? o.riseL : o.rise;
    if (r < need) return nochmal(m) ? 0.1 : 0;
    /* Nachbartaste lauter geworden: dann war es die, nicht diese */
    for (var dn = -1; dn <= 1; dn += 2) { q = p + dn; if (q < 0 || q > 87 || erklaert(q + 21)) continue; var gef = ps.indexOf(q + 21) >= 0 ? o.nb2 : o.nb, h1 = hn > 2 ? 2 : hn + 1;
      if (lev(q, hn) > lev(p, hn) + gef && rise(q, hn) > 3 && lev(q, h1) > lev(p, h1) + gef) return 0; }
    /* eine Oktave tiefer frisch angeschlagen und nicht gefragt: Oberton */
    q = p - 12; if (q >= 0 && ps.indexOf(m - 12) < 0 && !erklaert(m - 12) && rise(q, 0) > o.rise && lev(q, 0) > lev(p, 0) + o.oct && lev(q, 2) > lev(p, 0) - o.dr && rise(q, 2) > o.rise) return 0;
    return daneben(m) ? 0 : Math.max(0.1, r);
  });
  if (nah.length && nah.every(function (m) { return da[ps.indexOf(m)]; })) { var kr = this.kr.filter(function (z) { return z[0] === on; })[0]; if (kr) { this.ref.push(kr[1]); if (this.ref.length > 9) this.ref.shift(); } }
  /* gleit: um wie viele Hertz wandert der lauteste gefragte Teilton zwischen zwei Schritten von 21 ms? Ein Klavierton steht, eine Sprechstimme gleitet */
  var gl = -999, gf = 0; ps.forEach(function (m) { for (var h = 0; h < 3; h++) if (lev(m - 21, h) > gl) { gl = lev(m - 21, h); gf = root.KTListen.hz(m) * Math.pow(2, an.tune / 1200) * (h + 1); } });
  var ph = [], H = N >> 1;
  for (var b = 0; b < 3; b++) { var cr = 0, ci = 0, w = 2 * Math.PI * gf / this.sr; for (i = 0; i < H; i++) { var j = b * (H >> 1) + i, x = Aw[j] * (0.5 - 0.5 * Math.cos(2 * Math.PI * i / H)); cr += x * Math.cos(w * j); ci -= x * Math.sin(w * j); } ph.push(Math.atan2(ci, cr)); }
  var d2 = ph[2] - 2 * ph[1] + ph[0]; d2 -= 2 * Math.PI * Math.round(d2 / (2 * Math.PI)); this.gleit = Math.abs(d2) * this.sr / (Math.PI * H);
  /* 24.12.2026: letztes Wort hat die Hör-KI (kthoer.js). Die Regeln oben bleiben als Sperre gegen Stimmen und Klopfen und als Rückfall.
     kiWieder: beim Warten muss das Netz sicherer sein, sonst zählt das Nachklingen oder Loslassen als neuer Anschlag und es geht von allein weiter.
     Beim Mitspielen (takt) schützt schon das Zeitfenster davor, da würde es nur echte Wiederholungen kosten */
  if (this.hoer) {
    var ho = this.hoer, hn = ho.N, kl = this.klang;
    if (!kl || kl.on !== on || kl.cent !== ho.cent) {   /* derselbe Anschlag wird beim Warten für mehrere Töne gefragt: Spektren nur einmal rechnen */
      kl = this.klang = { on: on, cent: ho.cent, vor: ho.spek(get(on - o.pre, hn)) }; var vor = Float32Array.from(ho.mag); kl.nach = ho.spek(get(on + o.reif + hn / this.sr, hn));
      if (nah.length && !schwach) this.stimmen(ho.verstimmt(nah, vor), nah);
    }
    var W = ho.frage(kl.nach, kl.vor, ps);
    var takt = this.takt; da = ps.map(function (m, k) { return W[k] > (nah.indexOf(m) < 0 ? o.kiFern : takt ? o.kiNah : o.kiWieder) ? Math.max(0.1, da[k]) : 0; });
    /* 26.12.2026 (Prüfung, falsche Oktave): hält das Netz die Taste eine Oktave höher oder tiefer für deutlich wahrscheinlicher, war es die. Gefragt wird nur, wenn diese Taste
       gerade weder verlangt ist noch im Stück steht noch Oberton eines anderen gefragten Tons ist. Gemessen an fremdem Klavier mit Hall: falsche Oktave gezählt 14,2 auf 4,6 %, Richtiges gleich (99,6 %) */
    var mitT = this.mit || []; da = da.map(function (x, k) {
      if (!x) return 0; var m = ps[k], O = [m - 12, m + 12].filter(function (q) { return q > 20 && q < 109 && ps.indexOf(q) < 0 && nah.indexOf(q) < 0 && mitT.indexOf(q) < 0 && !(q > m && erklaert(q) && ps.some(function (z) { return z !== m && OB.indexOf(q - z) >= 0; })); });
      if (!O.length) return x;
      /* 26.12.2026 (Runde 3): Die Verwechslung hat eine Richtung. Wer im Bass eine Oktave zu tief greift, wurde oft gezählt, eine Oktave zu hoch fast nie.
         Für die Taste eine Oktave TIEFER gilt unter der Taste oktBass (109 = überall) deshalb der eigene, knappere Wert kiOktTief (3 = wie bisher, Rückfall ?okttief=0).
         Klingt die tiefere Taste noch, weil sie im Stück gerade dran war (oktKlingt Sekunden, Bassfigur a, e, a in Für Elise), bleibt es beim alten Wert: sonst gingen dort richtige Töne verloren.
         Dasselbe, wenn die tiefere Taste Oberton eines anderen gerade verlangten Tons ist (Griff G und g': das kleine g klingt im G mit) */
      var WO = ho.frage(kl.nach, kl.vor, O);
      return O.some(function (q, i) { return WO[i] > W[k] + (q < m && m < o.oktBass && !(on - letzt[q] < o.oktKlingt) && !ps.some(function (z) { return z !== m && OB.indexOf(q - z) >= 0; }) ? o.kiOktTief : o.kiOkt); }) ? 0 : x; });
    /* 26.12.2026 (Erkennung Runde 2, Halbton daneben): dieselbe Frage für die beiden Nachbartasten. Wer alles einen Halbton zu hoch spielt, trifft die verlangte Taste nie,
       das Netz hörte sie aber in rund 4 von 100 Fällen trotzdem. Die Nachbartaste zählt nur als Gegenbeweis, wenn sie selbst gerade weder verlangt ist noch im Stück steht. kiHalb 99 = aus */
    if (o.kiHalb < 50) da = da.map(function (x, k) {
      if (!x) return 0; var m = ps[k], H = [m - 1, m + 1].filter(function (q) { return q > 20 && q < 109 && ps.indexOf(q) < 0 && nah.indexOf(q) < 0 && mitT.indexOf(q) < 0; });
      return H.length && Math.max.apply(null, ho.frage(kl.nach, kl.vor, H)) > W[k] + o.kiHalb ? 0 : x; });
    this.sicher = da.reduce(function (a, x, k) { return x ? Math.min(a, W[k]) : a; }, 99); if (this.sicher === 99) this.sicher = -99;   /* wie sicher sich das Netz beim unsichersten gehörten Ton ist. Ein Ton, den der Import erfunden hat, zählt hier nicht mit */
  }
  var alt = Object.assign({}, letzt); da.forEach(function (x, k) { if (x) letzt[ps[k]] = on; });
  /* rein: wie viel vom neu dazugekommenen Klang (80 bis 3000 Hz) auf den Teiltönen der gefragten Töne liegt. Eine Stimme bringt eine eigene Obertonreihe mit, die nur zufällig einen gefragten Ton trifft */
  /* mit: Töne, die gerade auch im Stück stehen, aber nicht gefragt sind (die andere Hand). Wer beide Hände spielt, obwohl nur eine geübt wird, blieb sonst dauernd hängen (25.12.) */
  var alleT = this.mit ? ps.concat(this.mit.filter(function (m) { return ps.indexOf(m) < 0 && m > 20 && m < 109 && Math.max(rise(m - 21, 0), rise(m - 21, 1)) > o.rise; })) : ps;   /* nur wenn sie auch gerade neu klingen */
  var ja = 0, jaE = 0, alles = 1e-12, ganz = 1e-12;
  for (i = Math.round(80 / an.bin); i < 3000 / an.bin; i++) {
    ganz += an.mag[i] * an.mag[i]; var e = an.mag[i] * an.mag[i] - 2 * Bm[i] * Bm[i]; if (e <= 0) continue; alles += e;
    var drauf = function (m) { var f = root.KTListen.hz(m) / an.bin, h = Math.max(1, Math.round(i / f)); return Math.abs(i - h * f) < Math.max(2.5, 0.035 * h * f); };
    if (ps.some(drauf)) { ja += e; jaE += e; } else if (alleT !== ps && alleT.some(drauf)) ja += e;
  }
  this.eng = jaE / alles;   /* wie rein, aber ohne die andere Hand */
  this.rein = alles < 0.35 * ganz && ps.some(function (m) { return on - alt[m] < 0.5; }) ? this.eng = 1 : ja / alles;   /* dieselbe Taste schnell noch einmal: es kommt kaum Neues dazu, daraus lässt sich nichts ablesen */
  return this.rein < o.rein ? ps.map(function () { return 0; }) : da;
};
/* Verstimmtes Klavier lernen: Steht es einen Viertelton tief, fand die App sonst fast nichts. Über die letzten rund zehn Anschläge zählt, bei welcher Verstimmung die
   gefragten Tasten am besten zum Gehörten passen. Erst nach vier Anschlägen auf drei verschiedenen Griffen, nur bei klarem Vorsprung und nur,
   wenn kaum ein Anschlag nach einer ganz anderen Taste klang: wer dauernd einen Halbton daneben spielt, soll der App nichts Falsches beibringen. Bleibt gemerkt, bis die App neu startet */
var gelernt = 0;
Follow.prototype.stimmen = function (s, ps) {
  if (!s) return; var S = this.st, T = this.stT, i, b = 0, e = 0; for (i = 0; i < 45; i++) if (s[i] > s[e]) e = i;
  var F = this.stF, fremd = Math.abs(e - 22) > 7; F.push(fremd ? 1 : 0); if (F.length > 10) F.shift();
  if (fremd) return;   /* mehr als 70 Cent daneben: das war eine andere Taste, kein verstimmtes Klavier */
  for (i = 0; i < 45; i++) { S[i] = S[i] * 0.9 + s[i]; if (S[i] > S[b]) b = i; }
  T.push(ps.join()); if (T.length > 10) T.shift(); var arten = T.filter(function (x, k) { return T.indexOf(x) === k; }).length;   /* dreimal dieselbe falsche Taste ist kein Beweis */
  var jetzt = Math.round(this.hoer.cent / 10) + 22; if (T.length < 4 || arten < 3 || F.reduce(function (a, x) { return a + x; }, 0) > 0.3 * F.length || Math.abs(b - 22) > 7 || Math.abs(b - jetzt) < 2 || S[b] < 1.25 * S[jetzt]) return;
  this.stimmung((b - 22) * 10);
};
Follow.prototype.stimmung = function (cent) { gelernt = cent; this.hoer.stimme(cent); this.an.build(cent); };
root.KTFollow = Follow;
if (typeof module !== 'undefined') module.exports = Follow;
})(typeof window !== 'undefined' ? window : globalThis);
