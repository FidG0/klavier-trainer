/* Klavier Trainer: genaue Ton-KI (28.12.2026, Marvin 15:22: „finde endlich einen Weg, dass das richtig gut funktioniert“).
   Netz „Transkun V2“ (Yujia Yan, Frank Cwitkowitz, Zhiyao Duan, MIT, siehe LIZENZ-KlavierOhr.txt). Es rät nicht je Zeitpunkt, ob eine Taste
   klingt, sondern bewertet ganze Töne von Anfang bis Ende. Gemessen: Ton von Marvins Aria-Math-Video 209 auf rund 34 Fehler von 1342 Tönen,
   16 eigene Aufnahmen 126 auf rund 15 (tests/erkennung/LIES-MICH.txt, Runde 8).
   Zwei Rollen in einer Datei: in ktbpw.js geladen verteilt KTOhr.run die Ausschnitte zu je 16 s auf mehrere Rechenstränge; mit dem Namen „teil“
   gestartet ist sie so ein Rechenstrang (Kern ktohr.wasm, gebaut aus src/ohr/ohr.c, Gewichte klavier-ohr.bin). */
(function (G) {
'use strict';
var SR = 22050, HOP = 512, WIN = 2048, NT = 691, MEL = 229, NW = 6, SEG = 16 * SR, SCHRITT = 603 * HOP, VOR = 2 * SR, FD = HOP / SR;

/* ---------- Spektrum: sechs Fenster je Zeitpunkt, 229 Tonhöhen-Bänder ---------- */
function Spektrum(sig, cen) {
  var i, j, w, n = WIN, W = [], P = n / 2;
  W.push(new Float64Array(n)); for (i = 0; i < n; i++) W[0][i] = 0.5 - 0.5 * Math.cos(2 * Math.PI * i / n);
  function sg(x) { return 1 / (1 + Math.exp(-x)); }
  for (w = 0; w < 5; w++) { var s = sg(sig[w]), c = sg(cen[w]), a = new Float64Array(n); for (i = 0; i < n; i++) { var d = (2 * i - 4096 * c) / (s * 2048); a[i] = Math.exp(-0.5 * d * d); } W.push(a); }
  this.W = W; this.cos = new Float64Array(P); this.sin = new Float64Array(P); for (i = 0; i < P; i++) { this.cos[i] = Math.cos(2 * Math.PI * i / n); this.sin[i] = -Math.sin(2 * Math.PI * i / n); }
  this.rev = new Uint16Array(n); for (i = 0, j = 0; i < n; i++) { this.rev[i] = j; var b = n >> 1; for (; j & b; b >>= 1) j ^= b; j ^= b; }
  var ml = function (f) { return 2595 * Math.log(1 + f / 700) / Math.LN10; }, hz = function (m) { return 700 * (Math.pow(10, m / 2595) - 1); }, m0 = ml(30), m1 = ml(8000), F = [];
  for (i = 0; i < MEL + 2; i++) F.push(hz(m0 + (m1 - m0) * i / (MEL + 1)));
  this.bank = []; for (i = 0; i < MEL; i++) { var von = -1, g = []; for (j = 0; j <= P; j++) { var f = j * SR / n, y = Math.min((f - F[i]) / (F[i + 1] - F[i]), (F[i + 2] - f) / (F[i + 2] - F[i + 1])); if (y > 0) { if (von < 0) von = j; g.push(y); } else if (von >= 0) break; } this.bank.push([Math.max(0, von), new Float64Array(g)]); }
}
Spektrum.prototype.fft = function (re, im) {
  var n = WIN, c = this.cos, s = this.sin;
  for (var len = 2; len <= n; len <<= 1) { var h = len >> 1, st = n / len; for (var i = 0; i < n; i += len) for (var k = 0, q = 0; k < h; k++, q += st) {
    var a = i + k, b = a + h, xr = re[b] * c[q] - im[b] * s[q], xi = re[b] * s[q] + im[b] * c[q]; re[b] = re[a] - xr; im[b] = im[a] - xi; re[a] += xr; im[a] += xi; } }
};
/* x: 16 s Ton, out: NT x MEL x NW. Lautstärke wird je Ausschnitt angeglichen wie beim Lernen */
Spektrum.prototype.run = function (x, out) {
  var N = x.length, su = 0, sq = 0, i, f, j, w, z, H = WIN / 2, rev = this.rev;
  for (i = 0; i < N; i++) { var k = Math.min(NT - 1, Math.floor((i + H) / HOP)) - Math.max(0, Math.ceil((i + H - WIN + 1) / HOP)) + 1; su += k * x[i]; sq += k * x[i] * x[i]; }
  var A = NT * WIN, mu = su / A, g = 1 / (Math.sqrt(Math.max(0, sq / A - mu * mu)) + 1e-8), re = new Float64Array(WIN), im = new Float64Array(WIN), p1 = new Float64Array(H + 1), p2 = new Float64Array(H + 1);
  var eps = 1e-5, le = Math.log(eps), nor = 2 / WIN / 4;   /* 2: halbe Abtastrate gegenüber dem Lernen, 4: zwei Fenster in einer Rechnung */
  for (f = 0; f < NT; f++) for (w = 0; w < NW; w += 2) {
    var a = this.W[w], b = this.W[w + 1];
    for (j = 0; j < WIN; j++) { i = f * HOP - H + j; var y = ((i >= 0 && i < N ? x[i] : 0) - mu) * g, r = rev[j]; re[r] = y * a[j]; im[r] = y * b[j]; }
    this.fft(re, im);
    for (j = 0; j <= H; j++) { z = (WIN - j) & (WIN - 1); var ar = re[j] + re[z], ai = im[j] - im[z], br = im[j] + im[z], bi = re[z] - re[j]; p1[j] = (ar * ar + ai * ai) * nor; p2[j] = (br * br + bi * bi) * nor; }
    for (i = 0; i < MEL; i++) { var B = this.bank[i], G1 = B[1], v = B[0], s1 = 0, s2 = 0; for (j = 0; j < G1.length; j++) { s1 += G1[j] * p1[v + j]; s2 += G1[j] * p2[v + j]; }
      var o = (f * MEL + i) * NW + w; out[o] = (Math.log(s1 + eps) - le) / -le; out[o + 1] = (Math.log(s2 + eps) - le) / -le; }
  }
};

/* ---------- Rechenkern ---------- */
/* ganze Zahlen mit 10 Bit auspacken, je vier in fünf Bytes; b = wie viele schon weg sind */
function zehn(by, b, out) { for (var i = 0, n = out.length; i < n; i++, b++) { var z = b & 3, o = (b >> 2) * 5 + z; out[i] = ((by[o] | by[o + 1] << 8) >> (2 * z) & 1023) - 512; } }
function Kern(wasm, ab) {
  var self = this;
  return WebAssembly.instantiate(wasm, {}).then(function (r) {
    var X = (r.instance || r).exports, len = new DataView(ab).getUint32(0, true), J = JSON.parse(new TextDecoder().decode(new Uint8Array(ab, 4, len))), fl = new Float32Array(ab, 4 + len, J.nf), by = new Uint8Array(ab, 4 + len + 4 * J.nf), a = 0, b = 0, teil = {}, i;
    J.m.forEach(function (m, i) {
      if (i >= J.n) { teil[i] = fl.subarray(a, a + m[0]); a += m[0]; return; }
      if (m.length === 1) { var p = X.vektor(m[0]); if (!p) throw new Error('allocation memory'); new Float32Array(X.memory.buffer, p, m[0]).set(fl.subarray(a, a + m[0])); a += m[0]; return; }
      var n = m[0] * m[1], mk = X.marke();
      /* die ganzen Zahlen liegen nur kurz im Speicher des Kerns: hinter dem Platz der fertigen Matrix */
      var ziel = m[0] * ((m[1] + 7) & ~7) * 4 + 128, pq = X.alloc(ziel + 2 * n + m[1] * 4 + 128); if (!pq) throw new Error('allocation memory');
      var q = pq + ziel, f = (q + 2 * n + 63) & ~63; zehn(by, b, new Int16Array(X.memory.buffer, q, n)); new Float32Array(X.memory.buffer, f, m[1]).set(fl.subarray(a, a + m[1]));
      if (i) X.zurueck(mk); else X.zurueck(pq); X.matrix(q, f, m[0], m[1]); a += m[1]; b += n;
    });
    self.sp = new Spektrum(teil[J.fenster], teil[J.fenster + 1]);
    /* Lagepunkte: Kosinus im voraus */
    var PI = [-64, -67]; for (i = 21; i <= 108; i++) PI.push(i);
    var nP = 229 * 64 + 89 * 149 * 256, phi = new Float32Array(nP), z = 0, mk = X.marke();
    function lage(k, A, B) { var w = teil[J[k]], c = teil[J[k] + 1], D = c.length, g = 1 / Math.sqrt(D / 2); A.forEach(function (x) { (B || [0]).forEach(function (y) { for (var d = 0; d < D; d++) phi[z++] = Math.cos((B ? w[2 * d] * x + w[2 * d + 1] * y : w[d] * x) + c[d]) * g; }); }); }
    function bis(n) { var r = []; for (var i = 0; i < n; i++) r.push(i); return r; }
    lage('phiF', bis(229)); lage('phiT', bis(89), bis(59)); lage('phiE', bis(89), PI);
    var pp = X.alloc(nP * 4); if (!pp) throw new Error('allocation memory'); new Float32Array(X.memory.buffer, pp, nP).set(phi);
    self.ein = X.start(pp); self.X = X; self.anz = X.alloc(4); if (!self.anz) throw new Error('allocation memory'); return self;
  });
}
/* Mittelwert der stetigen Bernoulli-Verteilung, daraus die Feinlage zwischen zwei Fenstern */
function fein(L) { var m = Math.abs(L) < 1e-3 ? 0.5 + L / 12 : 1 / (1 - Math.exp(-L)) - 1 / L; return Math.max(-0.5, Math.min(0.5, (m - 0.5) / 0.99)); }
/* 16 s Ton hinein, Töne heraus (dazu mit nah: 1 Stellen, die knapp keiner sind, g unter 0): {s, e, p, g Bewertung, v Stärke 0 bis 127, an Anfang gehört, aus Ende gehört}, Zeit ab Ausschnitt */
Kern.prototype.run = function (x, onP) {
  var X = this.X, i; this.sp.run(x, new Float32Array(X.memory.buffer, this.ein, NT * MEL * NW)); if (onP) onP(0.06);
  for (i = 0; i <= 6; i++) { X.schritt(i); if (onP) onP(0.16 + i * 0.13); }
  var p = X.toene(this.anz), n = new Int32Array(X.memory.buffer, this.anz, 1)[0], R = new Float32Array(X.memory.buffer, p, n * 9), out = [], letzt = 0, pl = -1;
  for (i = 0; i < n; i++) {
    var r = R.subarray(i * 9, i * 9 + 9); if (r[0] < 0) { out.push({ s: r[1] * FD, e: 0, p: -r[0], g: r[3], nah: 1 }); continue; }   /* beinahe ein Ton */
    if (r[0] !== pl) { pl = r[0]; letzt = 0; }
    var s = Math.max(0, letzt, (r[1] + fein(r[5])) * FD), e = Math.max(s + 1e-4, (r[2] + fein(r[6])) * FD); letzt = e;
    out.push({ s: s, e: e, p: r[0], g: r[3], v: r[4], an: r[1] > 0 || r[7] > 0, aus: r[2] < NT - 2 || r[8] > 0 });
  }
  return out;
};

/* ---------- Ausschnitte zusammensetzen ----------
   Zwei Ausschnitte überlappen sich um zwei Sekunden. Bis zur Mitte gilt der frühere, danach der spätere. Ein Ton über die Naht hinweg behält
   seinen Anfang aus dem früheren und bekommt sein Ende aus dem späteren. */
function start(k) { return (k * SCHRITT - VOR) / SR; }
function naehen(T, dur) {
  var out = [], offen = {}, nah = [];
  T.forEach(function (N, k) {
    var t0 = start(k), von = k ? t0 + 1 : -9, bis = k < T.length - 1 ? start(k + 1) + 1 : 1e9, neu = {};
    N.forEach(function (n) {
      var s = t0 + n.s, e = t0 + n.e, o = offen[n.p];
      if (n.nah) { if (s >= von && s < bis) nah.push({ s: s, p: n.p, g: n.g }); return; }
      if (o && s < von && e > von) { o.e = Math.max(o.e, e); if (!n.aus || e > bis) neu[n.p] = o; delete offen[n.p]; return; }   /* setzt einen offenen Ton fort */
      if (!n.an || s < von || s >= bis) return;
      if (o && s - o.s < 0.05) return;   /* derselbe Anschlag, knapp auf beiden Seiten der Naht */
      var m = { s: Math.max(0, s), e: e, p: n.p, g: n.g, v: n.v }; out.push(m); if (e > bis || !n.aus) neu[n.p] = m;
    });
    offen = neu;
  });
  /* gleiche Taste nie doppelt: ein Ton endet spätestens, wenn sie neu angeschlagen wird */
  var by = {}; out.sort(function (a, b) { return a.s - b.s || a.p - b.p; });
  out = out.filter(function (n) { var v = by[n.p]; if (v) { if (n.s - v.s < 0.03) return false; if (v.e > n.s - 0.01) v.e = Math.max(v.s + 0.03, n.s - 0.01); } n.e = Math.min(n.e, dur); if (n.s >= dur) return false; by[n.p] = n; return true; });
  out.nah = nah; return out;
}
function ausschnitt(pcm, k) { var x = new Float32Array(SEG), a = k * SCHRITT - VOR, v = Math.max(0, a), b = Math.min(pcm.length, a + SEG); if (b > v) x.set(pcm.subarray(v, b), v - a); return x; }
function zahl(len) { return Math.max(1, Math.ceil((len + VOR - 2 * SR) / SCHRITT)); }

function kernLaden(pfad) {
  function hol(n) { return G.KTNetz.hol((pfad || '') + n).then(function (r) { if (!r.ok) throw new Error(n + ': ' + r.status); return r.arrayBuffer(); }); }
  return hol('ktohr-schnell.wasm').then(function (b) { if (WebAssembly.validate(b)) return b; throw 0; }).catch(function (e) { if (e && e.still) throw e;   /* das Netz steht: die Ersatzdatei käme auch nicht */ return hol('ktohr.wasm').then(function (b) { if (!WebAssembly.validate(b)) throw new Error('Rechenkern nicht unterstützt'); return b; }); });
}
/* so viele Rechenstränge, wie das Gerät verträgt: je Strang rund 215 MB Speicher. Handys nennen höchstens 8 GB, auch wenn sie nur knapp 8 haben, deshalb dort höchstens drei */
function straenge() { var N = G.navigator || {}, c = N.hardwareConcurrency || 2, m = N.deviceMemory || 4, h = /Android|iPhone|iPad/.test(N.userAgent || ''); return Math.max(1, Math.min(m < 4 ? 1 : m < 8 ? 2 : h ? 3 : 4, Math.floor(c / 2))); }

/* onP(Anteil), opt: straenge, geladen(Anzahl Stränge), laden(Bytes, gesamt) beim Holen der Gewichte, grenze(Sekunden). Dauert es nach der ersten Runde absehbar länger als die Grenze, bricht der Lauf ab
   und die bisherige Klavier-KI übernimmt: auf einem sehr langsamen Gerät soll niemand eine halbe Stunde warten. */
function run(pcm, onP, opt) {
  opt = opt || {}; var K = zahl(pcm.length), n = Math.min(K, opt.straenge || 9, straenge()), st = [], T = [], P = [], offen = [], fertig = 0, k, zuletzt = '';
  for (k = 0; k < K; k++) offen.push(k);
  function zu() { st.forEach(function (w) { try { w.terminate(); } catch (e) {} }); st = []; }
  var grenze = opt.grenze ? Math.max(opt.grenze, Math.min(900, 1.5 * pcm.length / SR)) : 0;   /* lange Stücke dürfen länger dauern: bis zum Anderthalbfachen ihrer Länge */
  /* erst der Kern: kann das Gerät ihn nicht, sollen keine 17 MB geladen werden */
  return kernLaden().then(function (w) { return G.KTNetz.hol('klavier-ohr.bin', { mehr: opt.laden }).then(function (r) { if (!r.ok) throw new Error('klavier-ohr.bin: ' + r.status); return r.arrayBuffer(); }).then(function (b) { return [w, b]; }); }).then(function (d) {
    if (opt.geladen) opt.geladen(n);
    return new Promise(function (res, rej) {
      var ms = 0, voll = false;   /* voll: kein weiterer Strang passt in den Speicher */
      function weiter(w) { if (!offen.length) { w.k = null; return; } w.k = offen.shift(); w.t = Date.now(); var x = ausschnitt(pcm, w.k); w.postMessage({ k: w.k, x: x }, [x.buffer]); }
      function einer() {
        var w = new Worker('ktohr.js', { name: 'teil' }); w.k = null; w.da = false; st.push(w);
        setTimeout(function () { if (!w.da) faellt(w, 'Rechenstrang antwortet nicht'); }, 60000);   /* nie endlos warten */
        w.onmessage = function (ev) {
          var m = ev.data, s = 0, j;
          if (m.t === 'bereit') { w.da = true; weiter(w); if (!voll && st.length < n) einer(); return; }   /* nacheinander starten: reicht der Speicher nicht, rechnen die vorhandenen weiter */
          if (m.t === 'p') { P[m.k] = m.p; for (j = 0; j < K; j++) s += P[j] || 0; if (onP) onP(s / K); return; }
          if (m.t === 'err') { faellt(w, m.msg); return; }
          T[m.k] = m.n; P[m.k] = 1; ms = Math.max(ms, Date.now() - w.t);
          if (++fertig === K) { zu(); res(naehen(T, pcm.length / SR)); return; }
          if (grenze && ms / 1000 * Math.ceil((K - fertig) / st.length) > grenze) { zu(); rej(new Error('zu langsam: ' + Math.round(ms / 1000) + ' s je Ausschnitt')); return; }
          weiter(w);
        };
        w.onerror = function (e) { if (e && e.preventDefault) e.preventDefault(); faellt(w, e && e.message || 'Rechenstrang'); };
        w.postMessage({ wasm: d[0], ab: d[1] });
      }
      /* Ein Strang fällt aus (meist zu wenig Speicher): sein Ausschnitt geht zurück in die Liste. Ist keiner mehr da, scheitert der Lauf und die bisherige KI übernimmt */
      function faellt(w, msg) {
        if (st.indexOf(w) < 0) return;
        try { w.terminate(); } catch (e) {}
        st = st.filter(function (x) { return x !== w; }); voll = true; zuletzt = msg;
        if (w.k != null) { P[w.k] = 0; offen.unshift(w.k); }
        if (!st.length) { rej(new Error(zuletzt)); return; }
        st.forEach(function (x) { if (x.da && x.k == null) weiter(x); });
      }
      einer();
    });
  }).catch(function (e) { zu(); throw e; });
}
var API = { run: run, Kern: Kern, naehen: naehen, ausschnitt: ausschnitt, zahl: zahl, SR: SR };
if (typeof module !== 'undefined' && module.exports) { module.exports = API; return; }
/* 29.12.: Erkennungszeichen ist der Name des Strangs. Vorher war es der Zusatz #teil in der Adresse. Liefert der Service Worker die Datei, fehlt der Zusatz aber:
   Der Strang hielt sich für die normale Datei, antwortete nie, und jeder Import blieb nach dem Laden stehen (ab dem zweiten Start der App). Prüfung: tests/netz/pruefen.js, „Import Offline-Speicher“ */
if (typeof document === 'undefined' && G.name === 'teil') {
  var kern = null, reihe = Promise.resolve();
  G.onmessage = function (ev) {
    var m = ev.data;
    reihe = reihe.then(function () {
      if (m.wasm) return new Kern(m.wasm, m.ab).then(function (k) { kern = k; G.postMessage({ t: 'bereit' }); });
      G.postMessage({ t: 'n', k: m.k, n: kern.run(m.x, function (p) { G.postMessage({ t: 'p', k: m.k, p: p }); }) });
    }).catch(function (e) { G.postMessage({ t: 'err', msg: String(e && e.message || e) }); });
  };
} else G.KTOhr = API;
})(typeof self !== 'undefined' ? self : this);
