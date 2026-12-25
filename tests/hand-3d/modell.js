/*KOPF*/
  var J0 = [[[-0.288, -0.812, 0.026], [-0.649, -0.705, -0.326], [-0.997, -0.431, -0.64], [-1.128, -0.179, -0.91]],
    [[-0.403, -0.023, -0.067], [-0.497, 0.368, -0.205], [-0.56, 0.687, -0.403], [-0.631, 1.027, -0.681]],
    [[0.0, 0.0, 0.0], [0.029, 0.513, -0.217], [0.025, 0.912, -0.436], [0.034, 1.27, -0.701]],
    [[0.306, -0.061, 0.005], [0.413, 0.382, -0.169], [0.472, 0.738, -0.362], [0.558, 1.09, -0.613]],
    [[0.606, -0.176, -0.067], [0.714, 0.106, -0.218], [0.78, 0.307, -0.364], [0.872, 0.564, -0.546]]];
  /* Daumen sitzt tiefer an der Hand als im Modell (Prüfer 25.12.: „liegt fast auf Höhe des kleinen Fingers“). RUH: Gelenke im Modell, J0: im Bild */
  var RUH = J0.map(function (q) { return q.map(function (p) { return p.slice(); }); }); J0[0].forEach(function (p) { p[0] += 0.03; p[1] -= 0.09; });
  /* Laenge je Glied (Comic: Finger etwas laenger und schlanker als im Modell) */
  var K = { len: [1.12, 1.30, 1.28, 1.30, 1.32], slim: -0.010, tilt: 0.30, ol: 1.15, troll: 0.55 };
  var SEG = J0.map(function (q, f) { var r = []; for (var s = 0; s < 3; s++) { var d = [q[s + 1][0] - q[s][0], q[s + 1][1] - q[s][1], q[s + 1][2] - q[s][2]], h = Math.hypot(d[0], d[1]); r.push({ L: Math.hypot(h, d[2]) * K.len[f], yaw: Math.atan2(d[0], d[1]), pit: Math.atan2(-d[2], h) }); } return r; });
  function mul(a, b) { var r = new Array(9); for (var i = 0; i < 3; i++) for (var j = 0; j < 3; j++) r[i * 3 + j] = a[i * 3] * b[j] + a[i * 3 + 1] * b[3 + j] + a[i * 3 + 2] * b[6 + j]; return r; }
  function mv(a, v) { return [a[0] * v[0] + a[1] * v[1] + a[2] * v[2], a[3] * v[0] + a[4] * v[1] + a[5] * v[2], a[6] * v[0] + a[7] * v[1] + a[8] * v[2]]; }
  function rx(t) { var c = Math.cos(t), s = Math.sin(t); return [1, 0, 0, 0, c, -s, 0, s, c]; }
  function ry(t) { var c = Math.cos(t), s = Math.sin(t); return [c, 0, s, 0, 1, 0, -s, 0, c]; }
  function rz(t) { var c = Math.cos(t), s = Math.sin(t); return [c, -s, 0, s, c, 0, 0, 0, 1]; }
  function tr(a) { return [a[0], a[3], a[6], a[1], a[4], a[7], a[2], a[5], a[8]]; }
  function MM(yaw, pit) { return mul(rz(-yaw), rx(-pit)); }
  SEG.forEach(function (F) { F.forEach(function (s) { s.inv = tr(MM(s.yaw, s.pit)); }); });
  /* Winkel je Glied gegen die Handebene (Tabellen statt Formeln, weil reach beim Planen hunderttausendfach läuft) */
  var A0 = [[0.30, 0.28, 0.30], [0.03, 0.14, 0.12]], AC = [[0, 0.55, 1.0], [0.50, 1.55, 1.75]], AU = [[0.55, 0.30, 0.15], [1, 0.22, 0.08]];
/*PITS*/
  function yawS(f, s, q) { return f === 0 ? q.yaw + [-0.18, 0.02, 0.22][s] * (1 - q.c * 0.3) : q.yaw + (SEG[f][s].yaw - SEG[f][0].yaw) * 0.5; }
  var YAW0 = [-0.46, -0.05, 0.0, 0.03, 0.14], YMIN = [-1.00, -0.62, -0.38, -0.12, 0.02], YMAX = [0.0, 0.30, 0.34, 0.50, 0.68];
/*KNOCHEN*/
  function bones(P, out) {
    out.set([1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0], 0); var tips = [];
    for (var f = 0; f < 5; f++) {
      var q = P[f], p = pits(f, q.c, q.up), at = J0[f][0].slice(), k = K.len[f];
      for (var s = 0; s < 3; s++) {
        var S = SEG[f][s], y = yawS(f, s, q);
        var A = mul(MM(y, p[s]), f === 0 ? mul(ry(K.troll * [0.5, 1, 1][s]), S.inv) : S.inv), o = RUH[f][s], w = mv(A, o), i = (1 + f * 3 + s) * 12;
        /* Laengung entlang des Glieds */
        var e = mv(MM(S.yaw, S.pit), [0, 1, 0]), g = k - 1, L = [1 + g * e[0] * e[0], g * e[0] * e[1], g * e[0] * e[2], g * e[1] * e[0], 1 + g * e[1] * e[1], g * e[1] * e[2], g * e[2] * e[0], g * e[2] * e[1], 1 + g * e[2] * e[2]];
        A = mul(A, L); w = mv(A, o);
        out.set([A[0], A[1], A[2], at[0] - w[0], A[3], A[4], A[5], at[1] - w[1], A[6], A[7], A[8], at[2] - w[2]], i);
        var dv = mv(MM(y, p[s]), [0, S.L, 0]); at = [at[0] + dv[0], at[1] + dv[1], at[2] + dv[2]];
      }
      tips.push(at);
    }
    return tips;
  }
