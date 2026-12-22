/* Klavier Trainer: Klavier-KI (22.12.2026). Netz „Onsets and Frames“ (Google Magenta, Apache 2.0, siehe LIZENZ-KlavierKI.txt), nur auf
   Klavier trainiert. Ersetzt beim Import die allgemeine Tonerkennung (Basic Pitch), wenn der Schalter an ist. Läuft im Hintergrund-Strang
   (ktbpw.js) auf derselben Rechenbibliothek. Gewichte: klavier-ki.bin, gebaut mit tests/erkennung/ki_gewichte.py.
   Ausgabe je 32 ms und Taste: O = Anschlag, F = klingt. Noten daraus macht KTNotes.extractKi. */
(function (G) {
  var SR = 16000, HOP = 512, NFFT = 2048, MEL = 229, K = 88, U = 384;

  /* 22050 auf 16000 Hz (320 zu 441), gefenstertes Sinc */
  function resample(x) {
    var L = 320, M = 441, H = 24, n = Math.floor(x.length * L / M), y = new Float32Array(n), fc = 0.96 * L / M, tab = [], i, j;
    for (var ph = 0; ph < L; ph++) {
      var h = new Float32Array(2 * H), sum = 0;
      for (j = 0; j < 2 * H; j++) {
        var d = (j - H + 1) - ph / L, w = 0.5 + 0.5 * Math.cos(Math.PI * d / H);
        h[j] = (d === 0 ? fc : Math.sin(Math.PI * fc * d) / (Math.PI * d)) * w; sum += h[j];
      }
      for (j = 0; j < 2 * H; j++) h[j] /= sum;
      tab.push(h);
    }
    for (i = 0; i < n; i++) {
      var q = i * M, b = Math.floor(q / L), t = tab[q - b * L], s = 0, a = b - H + 1;
      for (j = Math.max(0, -a); j < 2 * H && a + j < x.length; j++) s += x[a + j] * t[j];
      y[i] = s;
    }
    return y;
  }

  /* gleiche Lautstärke für jede Aufnahme: das Netz reagiert auf den Pegel, leise Handy-Videos verloren sonst Töne */
  function level(x) {
    var s = 0, i; for (i = 0; i < x.length; i++) s += x[i] * x[i];
    var r = Math.sqrt(s / Math.max(1, x.length)); if (!(r > 1e-6)) return x;
    var g = 0.05 / r; for (i = 0; i < x.length; i++) x[i] *= g; return x;
  }

  function fft(re, im, cosT, sinT) {
    var n = re.length, i, j = 0, k;
    for (i = 1; i < n; i++) { var bit = n >> 1; for (; j & bit; bit >>= 1) j ^= bit; j ^= bit; if (i < j) { var t = re[i]; re[i] = re[j]; re[j] = t; t = im[i]; im[i] = im[j]; im[j] = t; } }
    for (var len = 2; len <= n; len <<= 1) {
      var h = len >> 1, st = n / len;
      for (i = 0; i < n; i += len) for (k = 0; k < h; k++) {
        var c = cosT[k * st], s = sinT[k * st], a = i + k, b = a + h, xr = re[b] * c - im[b] * s, xi = re[b] * s + im[b] * c;
        re[b] = re[a] - xr; im[b] = im[a] - xi; re[a] += xr; im[a] += xi;
      }
    }
  }
  /* Mel-Spektrum in dB wie beim Training (librosa: 2048 Fenster, Sprung 512, 229 Bänder von 30 bis 8000 Hz) */
  function melSpec(x) {
    var P = NFFT / 2, n = 1 + Math.floor(x.length / HOP), out = new Float32Array(n * MEL), i, j, f;
    var win = new Float32Array(NFFT), cosT = new Float64Array(P), sinT = new Float64Array(P);
    for (i = 0; i < NFFT; i++) win[i] = 0.5 * (1 - Math.cos(2 * Math.PI * i / (NFFT - 1)));
    for (i = 0; i < P; i++) { cosT[i] = Math.cos(2 * Math.PI * i / NFFT); sinT[i] = -Math.sin(2 * Math.PI * i / NFFT); }
    function hz(m) { return 700 * (Math.exp(m / 1125) - 1); } function ml(h) { return 1125 * Math.log(1 + h / 700); }
    var e = [], m0 = ml(30), m1 = ml(SR / 2); for (i = 0; i < MEL + 2; i++) e.push(hz(m0 + (m1 - m0) * i / (MEL + 1)));
    var bank = []; for (i = 0; i < MEL; i++) {
      var W = [], first = -1;
      for (j = 0; j <= P; j++) { var fr = j * SR / NFFT, w = Math.min((fr - e[i]) / (e[i + 1] - e[i]), (e[i + 2] - fr) / (e[i + 2] - e[i + 1])); if (w > 0) { if (first < 0) first = j; W.push(w * 2 / (e[i + 2] - e[i])); } else if (first >= 0) break; }
      bank.push([Math.max(0, first), new Float32Array(W)]);
    }
    var N = x.length, re = new Float64Array(NFFT), im = new Float64Array(NFFT), pw = new Float64Array(P + 1);
    function at(q) { if (q < 0) q = -q; if (q >= N) q = 2 * N - 2 - q; return q >= 0 && q < N ? x[q] : 0; }
    /* zwei Fenster je Durchgang: eins im Realteil, eins im Imaginärteil */
    function row(fi, sgn) {
      for (j = 0; j <= P; j++) { var r = (NFFT - j) & (NFFT - 1), a, b; if (sgn > 0) { a = re[j] + re[r]; b = im[j] - im[r]; } else { a = im[j] + im[r]; b = re[r] - re[j]; } pw[j] = (a * a + b * b) / 4; }
      var mx = -1e9, o = fi * MEL;
      for (i = 0; i < MEL; i++) { var B = bank[i][1], s0 = bank[i][0], s = 0; for (j = 0; j < B.length; j++) s += B[j] * pw[s0 + j]; s = 10 * Math.log10(Math.max(1e-10, s)); out[o + i] = s; if (s > mx) mx = s; }
      for (i = 0; i < MEL; i++) if (out[o + i] < mx - 80) out[o + i] = mx - 80;
    }
    for (f = 0; f < n; f += 2) {
      for (i = 0; i < NFFT; i++) { re[i] = at(f * HOP - P + i) * win[i]; im[i] = at((f + 1) * HOP - P + i) * win[i]; }
      fft(re, im, cosT, sinT); row(f, 1); if (f + 1 < n) row(f + 1, -1);
    }
    return { m: out, n: n };
  }

  function weights(tf, ab) {
    var len = new DataView(ab).getUint32(0, true), J = JSON.parse(new TextDecoder().decode(new Uint8Array(ab, 4, len))), W = {};
    var fl = new Float32Array(ab, 4 + len, J.nf), by = new Int8Array(ab, 4 + len + 4 * J.nf);
    J.t.forEach(function (t) {
      var n = t.s.reduce(function (a, b) { return a * b; }, 1), v;
      if (t.q == null) v = fl.slice(t.f, t.f + n);
      else { var c = t.s[t.s.length - 1]; v = new Float32Array(n); for (var i = 0; i < n; i++) v[i] = by[t.q + i] * fl[t.f + i % c]; }
      W[t.n] = tf.tensor(v, t.s, 'float32');
    });
    return W;
  }

  /* Faltungsteil eines Zweigs: [B, T, 229, 1] auf [B, T, 768] */
  function cnn(tf, W, k, x) {
    for (var i = 0; i < 3; i++) {
      x = tf.fused.conv2d({ x: x, filter: W[k + 'c' + i + 'w'], strides: 1, pad: 'same', bias: W[k + 'c' + i + 'b'], activation: 'relu' });
      if (i) x = tf.maxPool(x, [1, 2], [1, 2], 'valid');
    }
    var s = x.shape; x = tf.reshape(x, [s[0] * s[1], s[2] * s[3]]);
    return tf.relu(tf.add(tf.matMul(x, W[k + 'dw']), W[k + 'db']));
  }

  /* LSTM: Das Stück wird in Abschnitte geteilt, die gleichzeitig laufen. Jeder Abschnitt beginnt WARM Bilder früher, damit sein Gedächtnis
     gefüllt ist, dafür braucht es viel weniger Einzelschritte. Gemessen gegen den Durchlauf am Stück: Anschläge gleich gut (96,3 statt
     96,4 %). Die Klang-Kurve weicht in langen Stücken sichtbar ab (langes Gedächtnis), die Tonenden sind dabei sogar etwas genauer. */
  var SEG = 400, WARM = 100, PAR = 12;
  async function lstm(tf, W, k, X, n, dim, onStep) {
    var out = new Float32Array(n * K), segs = [], i;
    for (i = 0; i < n; i += SEG) segs.push(i);
    var T = SEG + WARM, rounds = Math.ceil(segs.length / PAR);
    for (var r = 0; r < rounds; r++) {
      var S = segs.slice(r * PAR, (r + 1) * PAR), B = S.length, buf = new Float32Array(T * B * dim);
      S.forEach(function (s0, b) { for (var t = 0; t < T; t++) { var f = s0 - WARM + t; if (f >= 0 && f < n) buf.set(X.subarray(f * dim, (f + 1) * dim), (t * B + b) * dim); } });
      var Z = tf.tidy(function () { return tf.add(tf.matMul(tf.tensor2d(buf, [T * B, dim]), W[k + 'lx']), W[k + 'lb']); });
      var h = tf.zeros([B, U]), c = tf.zeros([B, U]), hs = [];
      for (var t = 0; t < T; t++) {
        /* vor dem Anfang des Stücks bleibt das Gedächtnis leer (nur der erste Abschnitt) */
        if (r === 0 && B === 1 && t < WARM) continue;
        var st = tf.tidy(function () {
          var g = tf.add(tf.slice(Z, [t * B, 0], [B, 4 * U]), tf.matMul(h, W[k + 'lh'])), q = tf.split(g, 4, 1);
          var c2 = tf.add(tf.mul(c, tf.sigmoid(q[2])), tf.mul(tf.sigmoid(q[0]), tf.tanh(q[1])));
          var h2 = tf.mul(tf.tanh(c2), tf.sigmoid(q[3]));
          if (r === 0 && t < WARM) { var m = new Float32Array(B); m.fill(1); m[0] = 0; var mt = tf.tensor2d(m, [B, 1]); c2 = tf.mul(c2, mt); h2 = tf.mul(h2, mt); }
          return [h2, c2];
        });
        c.dispose(); if (t <= WARM) h.dispose(); h = st[0]; c = st[1]; if (t >= WARM) hs.push(h);
      }
      var P = tf.tidy(function () { return tf.sigmoid(tf.add(tf.matMul(tf.concat(hs, 0), W[k + 'aw']), W[k + 'ab'])); }), pv = await P.data();
      S.forEach(function (s0, b) { for (var t = 0; t < SEG && s0 + t < n; t++) out.set(pv.subarray((t * B + b) * K, (t * B + b + 1) * K), (s0 + t) * K); });
      hs.forEach(function (x) { x.dispose(); }); c.dispose(); Z.dispose(); P.dispose();
      onStep((r + 1) / rounds);
    }
    return out;
  }

  /* pcm: 22050 Hz mono. Ergebnis {F, O, n, ki: 1}, je Bild 32 ms und 88 Tasten */
  async function run(tf, ab, pcm, onP) {
    var W = weights(tf, ab), C = 256, PAD = 3;
    try {
      var sp = melSpec(level(resample(pcm))), n = sp.n, A = new Float32Array(n * 768), D = new Float32Array(n * K);
      onP(0.03);
      for (var i = 0; i < n; i += C) {
        var a = Math.max(0, i - PAD), b = Math.min(n, i + C + PAD), T = b - a, m = Math.min(C, n - i);
        var R = tf.tidy(function () {
          var x = tf.tensor4d(sp.m.subarray(a * MEL, b * MEL), [1, T, MEL, 1]), cut = function (y) { return tf.slice(y, [i - a, 0], [m, -1]); };
          return [cut(cnn(tf, W, 'o', x)), cut(tf.sigmoid(tf.add(tf.matMul(cnn(tf, W, 'f', x), W.fpw), W.fpb)))];
        });
        A.set(await R[0].data(), i * 768); D.set(await R[1].data(), i * K); R[0].dispose(); R[1].dispose();
        onP(0.03 + 0.77 * (i + m) / n);
      }
      var O = await lstm(tf, W, 'o', A, n, 768, function (p) { onP(0.8 + 0.12 * p); });
      var X = new Float32Array(n * 2 * K);
      for (i = 0; i < n; i++) { X.set(O.subarray(i * K, (i + 1) * K), i * 2 * K); X.set(D.subarray(i * K, (i + 1) * K), i * 2 * K + K); }
      var F = await lstm(tf, W, 'f', X, n, 2 * K, function (p) { onP(0.92 + 0.08 * p); });
      for (i = 0; i < n * K; i++) if (!(O[i] >= 0 && O[i] <= 1)) throw new Error('Klavier-KI: Rechenfehler');
      return { F: F, O: O, n: n, ki: 1 };
    } finally { for (var w in W) W[w].dispose(); }
  }
  G.KTKi = { run: run, melSpec: melSpec, resample: resample, level: level };
})(typeof self !== 'undefined' ? self : this);
