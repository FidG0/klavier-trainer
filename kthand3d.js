/* KTHand3d (25.12.2026): räumliche Hand (MakeHuman, CC0) mit gezeichnetem Aussehen, Marvin 25.12. 17:02 „So sollte die hand nicht aussehen“.
   ERZEUGT von tests/hand-3d/bau.py, nicht von Hand ändern. Standard seit 25.12., Rückfall auf die gemalte Hand: ?hand=alt */
(function (root) {
  'use strict';
  var J0 = [[[-0.288, -0.812, 0.026], [-0.649, -0.705, -0.326], [-0.997, -0.431, -0.64], [-1.128, -0.179, -0.91]],
    [[-0.403, -0.023, -0.067], [-0.497, 0.368, -0.205], [-0.56, 0.687, -0.403], [-0.631, 1.027, -0.681]],
    [[0.0, 0.0, 0.0], [0.029, 0.513, -0.217], [0.025, 0.912, -0.436], [0.034, 1.27, -0.701]],
    [[0.306, -0.061, 0.005], [0.413, 0.382, -0.169], [0.472, 0.738, -0.362], [0.558, 1.09, -0.613]],
    [[0.606, -0.176, -0.067], [0.714, 0.106, -0.218], [0.78, 0.307, -0.364], [0.872, 0.564, -0.546]]];
  /* Daumen sitzt tiefer an der Hand als im Modell (Prüfer 25.12.: „liegt fast auf Höhe des kleinen Fingers“). RUH: Gelenke im Modell, J0: im Bild */
  var RUH = J0.map(function (q) { return q.map(function (p) { return p.slice(); }); }); J0[0].forEach(function (p) { p[0] += 0.03; p[1] -= 0.09; });
  /* Laenge je Glied (Comic: Finger etwas laenger und schlanker als im Modell) */
  var K = { len: [1.12, 1.40, 1.28, 1.36, 1.50], slim: -0.010, tilt: 0.30, ol: 1.15, troll: 0.55 };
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
  function pits(f, c, up) { var t = f ? 1 : 0; return [pit(t, 0, c, up), pit(t, 1, c, up), pit(t, 2, c, up)]; }
  function pit(t, s, c, up) { return A0[t][s] + c * AC[t][s] - up * AU[t][s]; }   /* ein Winkel allein (27.12.): pin() rechnet damit, ohne je Kuppe ein Feld anzulegen. Steht hinter pits, weil bau.py ab pits übernimmt */
  function reach(f, c, up) { var S = SEG[f], t = f ? 1 : 0; return S[0].L * Math.cos(A0[t][0] + c * AC[t][0] - up * AU[t][0]) + S[1].L * Math.cos(A0[t][1] + c * AC[t][1] - up * AU[t][1]) + S[2].L * Math.cos(A0[t][2] + c * AC[t][2] - up * AU[t][2]); }   /* ohne Zwischenspeicher: läuft beim Planen hunderttausendfach */
  function reachD(f, c, up) { var S = SEG[f], t = f ? 1 : 0; return -AC[t][0] * S[0].L * Math.sin(A0[t][0] + c * AC[t][0] - up * AU[t][0]) - AC[t][1] * S[1].L * Math.sin(A0[t][1] + c * AC[t][1] - up * AU[t][1]) - AC[t][2] * S[2].L * Math.sin(A0[t][2] + c * AC[t][2] - up * AU[t][2]); }
  function yawS(f, s, q) { return f === 0 ? q.yaw + [-0.36, 0.06, 0.34][s] * (1 - q.c * 0.3) : q.yaw + (SEG[f][s].yaw - SEG[f][0].yaw) * 0.5; }
  var YAW0 = [-0.40, -0.05, 0.0, 0.0, 0.10], YMIN = [-1.00, -0.62, -0.38, -0.12, 0.02], YMAX = [0.0, 0.30, 0.34, 0.50, 0.68];
  function cl(v, a, b) { return v < a ? a : v > b ? b : v; }
  /* Ziel (x, y in Handkoordinaten, y in Fingerrichtung) -> Fingerstellung {yaw, c, up} */
  function solve(f, x, y, up) { var dx = x - J0[f][0][0], dy = y - J0[f][0][1]; return solveR(f, Math.atan2(dx, dy), Math.sqrt(dx * dx + dy * dy), up || 0); }
  /* dasselbe aus Richtung und Laenge. Kruemmung zur Laenge mit Newton, zur Sicherheit immer zwischen lo und hi */
  function solveR(f, yaw, R, up) { var c = solveC(f, R, up); return { yaw: cl(yaw, YMIN[f], YMAX[f]), c: c, up: up, miss: R - reach(f, c, up) }; }
  /* nur die Beugung (27.12.): die Griffsuche beim Planen braucht weder Richtung noch Rest */
  function solveC(f, R, up) {
    var c = 0.4, lo = 0, hi = 1;
    for (var i = 0; i < 16; i++) {
      var v = reach(f, c, up) - R, dv = reachD(f, c, up), m; if (v > 0) lo = c; else hi = c;
      m = dv < -0.02 ? c - v / dv : (lo + hi) / 2; if (!(m > lo && m < hi)) m = m <= 0 && lo === 0 ? 0 : m >= 1 && hi === 1 ? 1 : (lo + hi) / 2;
      if (Math.abs(m - c) < 1e-5) { c = m; break; } c = m;
    }
    return c;
  }
  /* ---- Handführung: alle Noten sind vorher bekannt, darum wird die Bewegung als Bahn geplant statt mit Federn hinterhergezogen.
     Eine Berührung = Finger f auf Taste u von s bis e. Die Hand folgt einer glatten Bahn (kleinste Krümmung) durch die Anschläge, sie fährt also rechtzeitig los.
     Ein gedrückter Finger steht fest auf seiner Taste, dazwischen hebt er ab, zieht zurück und schlägt zu. Alles hängt nur von der Zeit ab: Springen und Wiederholen ergeben dasselbe Bild. */
  var HP = { u: 2.70, atm: 0.010, falt: 0.4, quer: 0.5, eng: 0.01, c0: [0.34, 0.36, 0.38, 0.40, 0.36], c1: [0.40, 0.50, 0.55, 0.53, 0.44], zug: 0.22, hoch: 0.14, rot: 0.10, arm: 0.32, tilt: -0.34, lift: 0.26, back: 0.03, vor: 0.46, ab: 0.11, mit: 0.25, mitk: 0.50, rund: 1, fmax: 0.86, frueh: 0.02, vorab: 0.08, luft: 0.25, luftk: 1.5, frei: 0.3, nach: 0.05, dmax: 0.65, dkn: 0.9, folg: 0.85, folgn: 0.45, druck: 0.22, dip: 0.40, nick: 0.06, roll: 0.04, weich: .030, trav: .20, travm: .34, uweg: .10, umax: .32, cap: 70, hold: 0.60, gw: 20, ga: 0.10, beug: [0.30, 0.17], out: 1.0, los: 1, lam: 12000, lamY: 90000, unter: 0.8, unterT: 0.10, unterW: 4.2, unterH: 0.02, ueber: 0, ymu: 0.60, utk: 0.60, ukw: 0, udreh: 0, utc: 0.9, dmu: 1.0, ubz: 0.12, ulag: 0.30, uwe: 0.08, uwu: 0, utn: 0.20, uaus: 0.20, uauf: 0.15, ulT: 0.16, ulH: 0.05, ulx: 0.12, uldreh: 0.15, ulM: 0.30, hz: 60, uvor: 0.24, unach: 0.34, unachT: 0.45, tvor: 0.18, tnach: 0.18, dweg: 0.14, dluft: 0.38, rmax: 0.18, uber: 0.02, runden: 6, weit: 0.45, weitM: 0.50, weitL: 64, offen: 0, weitG: 1, weitK: 1, weitS: 8.3, ubr: 0.6, udl: 0 };
  function restTip(f, c) { var r = reach(f, c, 0), y = YAW0[f]; return [J0[f][0][0] + Math.sin(y) * r, J0[f][0][1] + Math.cos(y) * r]; }
  var SPAN = [[0, 4.6, 6, 7.2, 9.3], [0, 0, 2.6, 4, 5.4], [0, 0, 0, 2.6, 4], [0, 0, 0, 0, 2.8]];   /* groesster Abstand zweier Finger in weissen Tasten */
  var CT, ST; function setTilt(v) { CT = Math.cos(v); ST = Math.sin(v); } setTilt(HP.tilt);
  /* echte Kuppe eines Fingers, so wie sie im Bild landet (vor der Drehung): [x, y / CT] */
  function tipAt(f, q, ro) { var p = pits(f, q.c, q.up), a = J0[f][0], x = a[0], y = a[1], z = a[2]; for (var s = 0; s < 3; s++) { var S = SEG[f][s], w = yawS(f, s, q), h = S.L * Math.cos(p[s]); x += h * Math.sin(w); y += h * Math.cos(w); z -= S.L * Math.sin(p[s]); }
    var c = Math.cos(ro || 0), n = Math.sin(ro || 0), z2 = -n * x + c * z; return [c * x + n * z, (y * CT - z2 * ST) / CT]; }
  /* Zielpunkt so nachstellen, dass die sichtbare Kuppe genau auf q liegt; gibt den Punkt fuer solve und den Rest zurueck, der nicht zu erreichen ist */
  /* gerechnet wird mit Richtung und Laenge, beides auf das Moegliche begrenzt: so kippt kein Finger um, wenn die Taste noch weit weg liegt */
  var RLO = [0, 1, 2, 3, 4].map(function (f) { return reach(f, f ? 1 : 1, 0); }), RHI = [0, 1, 2, 3, 4].map(function (f) { return reach(f, 0, 0); });
  function pol(f, x, y) { x -= J0[f][0][0]; y = Math.max(y - J0[f][0][1], f ? 0.35 : 0.12); return [cl(Math.atan2(x, y), YMIN[f], YMAX[f]), cl(Math.sqrt(x * x + y * y), RLO[f], RHI[f])]; }
  function solveP(f, p, up) { return solveR(f, p[0], p[1], up); }
  /* gesucht werden Richtung und Beugung (nicht die Länge: nahe am gestreckten Finger ändert sich die Beugung mit ihr sprunghaft, der Daumen klappte dann um) */
  /* 27.12. Rechenzeit (tests/hand-3d/gleich.js beweist: Ergebnis Bit für Bit wie vorher). pin() rechnete je Runde drei ganze Kuppen mit tipAt (36 Winkelfunktionen), beim Planen millionenfach.
     Eine Kuppe besteht aus zwei Teilen: Beugung (hängt nur an c: Länge je Glied in der Handebene und Höhe) und Richtung (hängt an yaw, beim Daumen auch an c: Sinus und Kosinus je Glied).
     Die Probe „etwas mehr Richtung“ braucht nur neue Richtungen, die Probe „etwas mehr Beugung“ nur neue Beugungen, nach einem verworfenen Schritt bleiben beide Proben gültig,
     und der Anfang (Ruhehaltung, Heben 0) ist je Finger immer derselbe: Seine Teile, seine Kuppe und seine Proben stehen ab KP[36 + 40 * f] und werden zu Beginn jeder Planung verworfen (pinNeu).
     Gerechnet wird mit denselben Formeln in derselben Reihenfolge wie in tipAt: Wer tipAt, pits oder yawS ändert, zieht kpB, kpR und kup mit.
     YWC: hängt die Richtung eines Fingers an seiner Beugung (nur der Daumen)? Wird beim Laden an yawS selbst geprüft.
     Plätze in KP: Beugung (4 Werte) auf 0 und 26, Richtung (6 Werte) auf 4 und 30 (abwechselnd die jetzige Stellung und der nächste Schritt), 10 Richtung der Probe yaw + H, 16 Beugung und 20 Richtung der Probe c + hc.
     Je Finger ab 36 + 40 * f: 0 Beugung, 4 Richtung, 10 Richtung Probe, 16 Beugung Probe, 20 Richtung Probe, 26 bis 28 wofür es gilt (c, yaw, HP.dkn), 29 bis 32 Neigung und Rollen, für die 33 bis 38 gelten (Kuppe x, y und die vier Ableitungen) */
  var KP = new Float64Array(236), KQ = { yaw: 0, c: 0, up: 0 }, KX = 0, KY = 0;
  var YWC = [0, 1, 2, 3, 4].map(function (f) { for (var s = 0; s < 3; s++) for (var z = 0; z < 3; z++) if (yawS(f, s, { yaw: 0.1 * z - 0.2, c: 0.2, up: 0 }) !== yawS(f, s, { yaw: 0.1 * z - 0.2, c: 0.7, up: 0 })) return true; return false; });
  function pinNeu() { for (var f = 0; f < 5; f++) KP[62 + 40 * f] = NaN; } pinNeu();
  function kpB(o, f, c, up) { var t = f ? 1 : 0, S = SEG[f], z = J0[f][0][2], p = pit(t, 0, c, up); KP[o] = S[0].L * Math.cos(p); z -= S[0].L * Math.sin(p); p = pit(t, 1, c, up); KP[o + 1] = S[1].L * Math.cos(p); z -= S[1].L * Math.sin(p); p = pit(t, 2, c, up); KP[o + 2] = S[2].L * Math.cos(p); z -= S[2].L * Math.sin(p); KP[o + 3] = z; }
  function kpR(o, f, y, c, up) { KQ.yaw = y; KQ.c = c; KQ.up = up; var w = yawS(f, 0, KQ); KP[o] = Math.sin(w); KP[o + 3] = Math.cos(w); w = yawS(f, 1, KQ); KP[o + 1] = Math.sin(w); KP[o + 4] = Math.cos(w); w = yawS(f, 2, KQ); KP[o + 2] = Math.sin(w); KP[o + 5] = Math.cos(w); }
  function kup(a, b, r, c, n) { var x = a[0], y = a[1], z = KP[b + 3], h = KP[b], z2; x += h * KP[r]; y += h * KP[r + 3]; h = KP[b + 1]; x += h * KP[r + 1]; y += h * KP[r + 4]; h = KP[b + 2]; x += h * KP[r + 2]; y += h * KP[r + 5]; z2 = -n * x + c * z; KX = c * x + n * z; KY = (y * CT - z2 * ST) / CT; }
  function pin(f, q, up, ro) {
    var y = YAW0[f], c = HP.c1[f], H = 0.01, e = 0, m = 1e-3, ex, ey, J = J0[f][0], cro = Math.cos(ro || 0), sro = Math.sin(ro || 0), yc = YWC[f], k, tx, ty, hc = c > 0.5 ? -H : H, teil = false, abl = false, A, C, B, E, tb = 0, tr = 4, ar = 10, bb = 16, br = 20, z = 36 + 40 * f;
    if (up === 0) {
      if (!(KP[z + 26] === c && KP[z + 27] === y && KP[z + 28] === HP.dkn)) { kpB(z, f, c, up); kpR(z + 4, f, y, c, up); kpR(z + 10, f, y + H, c, up); kpB(z + 16, f, c + hc, up); kpR(z + 20, f, y, c + hc, up); KP[z + 26] = c; KP[z + 27] = y; KP[z + 28] = HP.dkn; KP[z + 29] = NaN; }
      tb = z; tr = z + 4; ar = z + 10; bb = z + 16; br = z + 20; teil = true;
      if (!(KP[z + 29] === CT && KP[z + 30] === ST && KP[z + 31] === cro && KP[z + 32] === sro)) { kup(J, tb, tr, cro, sro); tx = KP[z + 33] = KX; ty = KP[z + 34] = KY; kup(J, tb, ar, cro, sro); KP[z + 35] = (KX - tx) / H; KP[z + 36] = (KY - ty) / H; kup(J, bb, yc ? br : tr, cro, sro); KP[z + 37] = (KX - tx) / hc; KP[z + 38] = (KY - ty) / hc; KP[z + 29] = CT; KP[z + 30] = ST; KP[z + 31] = cro; KP[z + 32] = sro; }
      tx = KP[z + 33]; ty = KP[z + 34]; A = KP[z + 35]; C = KP[z + 36]; B = KP[z + 37]; E = KP[z + 38]; abl = true;
    } else { kpB(0, f, c, up); kpR(4, f, y, c, up); kup(J, 0, 4, cro, sro); tx = KX; ty = KY; }
    ex = q[0] - tx; ey = q[1] - ty; e = ex * ex + ey * ey;
    for (k = 0; k < 14 && e > 1e-7; k++) {
      if (!abl) { hc = c > 0.5 ? -H : H; if (!teil) { ar = 10; bb = 16; br = 20; kpR(10, f, y + H, c, up); kpB(16, f, c + hc, up); if (yc) kpR(20, f, y, c + hc, up); }
        kup(J, tb, ar, cro, sro); A = (KX - tx) / H; C = (KY - ty) / H; kup(J, bb, yc ? br : tr, cro, sro); B = (KX - tx) / hc; E = (KY - ty) / hc; abl = teil = true; }
      var p = A * A + C * C + m, r = B * B + E * E + m, s = A * B + C * E, u = A * ex + C * ey, v = B * ex + E * ey;
      /* was an einer Grenze steht und weiter hinaus will, bleibt stehen, der andere Wert gleicht aus */
      var D = p * r - s * s, dy = (u * r - v * s) / D, dc = (v * p - u * s) / D, ly = y + dy < YMIN[f] || y + dy > YMAX[f], lc = c + dc < 0 || c + dc > (f ? HP.fmax : DMU || HP.dmax);
      if (ly) { var y1 = cl(y + dy, YMIN[f], YMAX[f]); dy = y1 - y; dc = (v - s * dy) / r; } else if (lc) { var c1 = cl(c + dc, 0, f ? HP.fmax : DMU || HP.dmax); dc = c1 - c; dy = (u - s * dc) / p; }
      var ny = cl(y + cl(dy, -0.5, 0.5), YMIN[f], YMAX[f]), nc = cl(c + cl(dc, -0.4, 0.4), 0, f ? HP.fmax : DMU || HP.dmax), nb = nc === c ? tb : tb ? 0 : 26, nr = ny === y && (nc === c || !yc) ? tr : tr === 4 ? 30 : 4;
      if (nb !== tb) kpB(nb, f, nc, up); if (nr !== tr) kpR(nr, f, ny, nc, up); kup(J, nb, nr, cro, sro);
      var nx = q[0] - KX, nz = q[1] - KY, ne = nx * nx + nz * nz;
      if (ne < e) { var gut = e - ne < 1e-8; y = ny; c = nc; tx = KX; ty = KY; ex = nx; ey = nz; e = ne; m = Math.max(1e-5, m * 0.3); if (gut) break; tb = nb; tr = nr; abl = teil = false; }
      else { m *= 12; if (m > 50) break; }
    }
    return [y, reach(f, c, up), ex, ey];
  }
  /* 26.12. Grundsatz: Nur an einem erkannten Unter- oder Übersatz (Berührung mit c.ub, also auch der Daumen, über den ein Finger greift) darf der Daumen weiter unter die Hand als sonst (HP.ymu, nur räumliche Hand).
     Überall sonst gilt die alte Grenze, ein Stück ohne Wechsel bleibt damit Punkt für Punkt wie ohne Untersetzen (Prüfung: tests/hand-3d/grundsatz.js). */
  var YM0 = YMAX[0], DMU = 0; function ymx(c) { if (HP.ymu) { YMAX[0] = c && c.ub ? HP.ymu : YM0; DMU = c && c.ub && HP.dmu ? HP.dmu : 0; } }   /* DMU (27.12.): am Wechsel darf sich der Daumen auch stärker beugen (HP.dmu statt HP.dmax), damit die Kuppe unter der Handfläche bleibt */
  var RT0 = [0, 1, 2, 3, 4].map(function (f) { var q = restTip(f, HP.c1[f]); return tipAt(f, solve(f, q[0], q[1], 0), 0); });
  function ss(x) { x = cl(x, 0, 1); return x * x * x * (x * (6 * x - 15) + 10); }
  /* kleinste Quadrate mit Kruemmungsstrafe: (W + lam D2'D2) x = W a, fuenf Diagonalen, direkt geloest. B = mehrere rechte Seiten (schon mit w malgenommen) */
  function smooth(w, B, lam, T) {   /* T: drei Arbeitsfelder der Länge n zum Wiederverwenden (27.12., die Planung ruft das je Runde zweimal) */
    var n = w.length, d = T ? T[0] : new Float64Array(n), e = T ? T[1] : new Float64Array(n), f = T ? T[2] : new Float64Array(n), k, X = B;
    for (k = 0; k < n; k++) { var a0 = w[k] + 1e-7 + lam * ((k < n - 2 ? 1 : 0) + (k > 0 && k < n - 1 ? 4 : 0) + (k > 1 ? 1 : 0)), a1 = k < n - 1 ? -2 * lam * ((k < n - 2 ? 1 : 0) + (k > 0 ? 1 : 0)) : 0, a2 = k < n - 2 ? lam : 0;
      if (k > 0) { a0 -= e[k - 1] * e[k - 1] * d[k - 1]; a1 -= f[k - 1] * e[k - 1] * d[k - 1]; } if (k > 1) a0 -= f[k - 2] * f[k - 2] * d[k - 2]; d[k] = a0; e[k] = a1 / a0; f[k] = a2 / a0; }
    X.forEach(function (x) { for (k = 0; k < n; k++) x[k] -= (k > 0 ? e[k - 1] * x[k - 1] : 0) + (k > 1 ? f[k - 2] * x[k - 2] : 0); for (k = 0; k < n; k++) x[k] /= d[k]; for (k = n - 2; k >= 0; k--) x[k] -= e[k] * x[k + 1] + (k < n - 2 ? f[k] * x[k + 2] : 0); });
    return X;
  }
  /* N: Noten einer Hand [{ s, e, u Ort in weissen Tasten, bl, f Finger 0..4 }], sd 1 rechts -1 links, mid Koerpermitte, hr Tastenlaenge geteilt durch Tastenbreite */
  function plan(N, sd, mid, hr) { var G = planG(N, sd, mid, hr), q; do q = G.next(); while (!q.done); return q.value; }
  /* dasselbe in Haeppchen von wenigen Millisekunden (yield), damit lange Stuecke beim Oeffnen nicht haengen */
  function* planG(N, sd, mid, hr, kam) {   /* kam: dieselbe Planung ohne Unter- und Übersetzen, für die Kamera (siehe P.K am Ende). Sie fasst die Noten nicht an (_los) */
    var C = [], F = [[], [], [], [], []], i, j, f, k, u = HP.u; setTilt(HP.tilt); pinNeu();
    /* Anschlagpunkte im natuerlichen Bogen der Hand: Daumen vorn, Mittelfinger am tiefsten in den Tasten. So muss die Hand zwischen den Fingern nicht vor und zurueck */
    var ry = RT0.map(function (q) { return q[1] * CT * u / hr; }), YWH = ry.map(function (v) { return cl(0.46 + ry[2] - v, 0.46, 0.82); }), YBL = ry.map(function (v) { return cl(0.36 + (ry[2] - v) * 0.5, 0.32, 0.46); });
    N.slice().sort(function (a, b) { return a.s - b.s; }).forEach(function (n) {
      var c = { s: n.s, e: Math.max(n.e, n.s + 0.06), u: n.u, bl: n.bl, f: n.f, y: n.bl ? YBL[n.f] : YWH[n.f], o: n.o };
      for (i = C.length - 1; i >= 0 && i > C.length - 14; i--) { var o = C[i]; if (o.e <= c.s) continue;
        if (o.f === c.f) { if (c.s - o.s < 0.03) { c = null; break; } o.e = Math.max(o.s + 0.04, Math.min(o.e, c.s - Math.min(0.09, (c.s - o.s) * 0.45))); continue; }
        var lo = Math.min(o.f, c.f), hi = Math.max(o.f, c.f), far = Math.abs(o.u - c.u) > SPAN[lo][hi] * (c.s - o.s < 0.03 ? 1.4 : 1), cross = lo > 0 && (o.u - c.u) * (o.f - c.f) * sd < 0;
        /* unspielbar weit oder ueberkreuzt: der aeltere Finger laesst los wie mit Pedal */
        if (far || cross) { if (c.s - o.s < 0.03) { c = null; break; } o.e = Math.max(o.s + 0.05, c.s - 0.03); } }
      if (n.o && !kam) n.o._los = null; if (c) C.push(c); });
    if (!C.length) return null;
    /* 26.12. Unter- und Übersetzen (tests/fingersatz/REGELN.md H6, H7), nur mit HP.unter > 0 (räumliche Hand):
       Untersatz (Daumen spielt nach Finger 2 bis 4 die Taste jenseits davon): Die Hand springt nicht mehr zum Daumen, sie gleitet gleichmäßig von der Lage des Fingers davor in die Lage des Fingers danach.
       Der Daumen bekommt dafür eine eigene Lage unter der Handfläche (c.rt statt RT0), so weit er reicht. HP.unter < 1: die Hand bleibt etwas zurück, der Daumen greift weiter unter.
       Übersatz (Finger 2 bis 4 spielt nach dem Daumen die Taste diesseits): dasselbe gespiegelt. HP.ueber: wie weit die Hand beim Daumenton schon unterwegs ist (1 = gleichmäßig, 0 = der Daumen spielt noch sichtbar neben der Hand, dann erst geht die Hand über ihn),
       und der Daumen bleibt liegen, bis der Finger unten ist (c.ue).
       c.ub: 1 Daumen setzt unter, 2 Daumen wird übersetzt, 3 Finger setzt über. Nur bis zu einem Tempo von HP.unterT Sekunden je Ton, schneller versetzt auch ein Pianist die Hand. */
    if (HP.unter && !kam) {
      var rv = function (c) { return -HP.rot + sd * HP.arm * cl((c.u - sd * u * RT0[c.f][0] - mid) / 13, -1, 1) + (c.f - 2) * 0.10; };
      var anr = function (c, q, r) { return c.u - sd * u * (q[0] * Math.cos(r) + q[1] * CT * Math.sin(r)); };
      var tuck = function (c, A, r) { var b = RT0[0], rr = reach(0, HP.utc || HP.c1[0], 0), y, p; if ((anr(c, b, r) - A) * sd <= 0) return null; ymx({ ub: 1 });
        for (y = YAW0[0] + 0.04; y <= (HP.utk || HP.ymu || YMAX[0]) - 0.03; y += 0.04) { p = tipAt(0, solve(0, J0[0][0][0] + Math.sin(y) * rr, J0[0][0][1] + Math.cos(y) * rr, 0), 0); b = p; if ((anr(c, p, r) - A) * sd <= 0) break; } ymx(null); return b; };
      var lang = function (f) { var rr = reach(f, HP.c1[f], 0), y = Math.max(YMIN[f] + 0.04, YAW0[f] - HP.ulag); return tipAt(f, solve(f, J0[f][0][0] + Math.sin(y) * rr, J0[f][0][1] + Math.cos(y) * rr, 0), 0); };
      var solo = function (a) { return !(C[a - 1] && C[a].s - C[a - 1].s < 0.04) && !(C[a + 1] && C[a + 1].s - C[a].s < 0.04); };
      for (i = 1; i < C.length; i++) { var cu = C[i], ou = C[i - 1], du = (cu.u - ou.u) * sd, dt = cu.s - ou.s, nx = C[i + 1], pv = C[i - 2], r0, A0, A1, la, rt;
        if (dt < HP.unterT || dt > 0.7 || !solo(i) || !solo(i - 1) || ou.ub || cu.ub) continue;
        if (cu.f === 0 && ou.f >= 1 && ou.f <= 3 && du > 0 && du <= HP.unterW) {
          if (nx && nx.f > 0 && nx.s - cu.s <= 0.7 && solo(i + 1)) { r0 = (rv(ou) + rv(cu) + rv(nx)) / 3; A0 = anr(ou, RT0[ou.f], r0); A1 = anr(nx, RT0[nx.f], r0); la = HP.unter * dt / (nx.s - ou.s); }
          else { r0 = (rv(ou) + rv(cu)) / 2; A0 = anr(ou, RT0[ou.f], r0); A1 = anr(cu, RT0[0], r0); la = 0.5 * HP.unter; }
          rt = tuck(cu, A0 + (A1 - A0) * la, r0 - 0.5 * HP.udreh); if (rt) { cu.rt = rt; cu.ub = 1; } }
        else if (ou.f === 0 && cu.f >= 1 && cu.f <= 3 && du < 0 && du >= -HP.unterW) {
          if (pv && pv.f > 0 && ou.s - pv.s <= 0.7 && solo(i - 2)) { r0 = (rv(pv) + rv(ou) + rv(cu)) / 3; A0 = anr(pv, RT0[pv.f], r0); A1 = anr(cu, RT0[cu.f], r0); la = HP.ueber * (ou.s - pv.s) / (cu.s - pv.s); }
          else { r0 = (rv(ou) + rv(cu)) / 2; A0 = anr(ou, RT0[0], r0); A1 = anr(cu, RT0[cu.f], r0); la = 0.5 * HP.ueber; }
          rt = la > 0 ? tuck(ou, A0 + (A1 - A0) * la, r0) : null; if (rt) ou.rt = rt; ou.ub = 2; cu.ub = 3; ou.ue = cu.s + HP.unterH; ou.uq = du < -2.1; if (HP.ulag) cu.rt = lang(cu.f); if (HP.ulT && dt < HP.ulT && !ou.uq) { ou.uf = 2; cu.uf = 3; } } }
      /* 27.12. Runde 10, schneller Lauf (c.uf, nur mit HP.ulT): 2 Daumen, 3 Finger, der über ihn setzt, 1 die Töne danach, solange die Finger der Reihe nach zum Daumen hin spielen (höchstens drei) */
      if (HP.ulT) for (i = 0; i < C.length; i++) if (C[i].uf === 3) for (j = i + 1; j < C.length && j < i + 4 && !C[j].uf && C[j].f > 0 && C[j].f < C[j - 1].f && C[j].s - C[j - 1].s < HP.ulT; j++) C[j].uf = 1;
    }
    /* gleichzeitig mit einer schwarzen Taste: weiße Tasten weiter hinten greifen, sonst müssten sich die mittleren Finger einrollen */
    C.forEach(function (c, a) { for (var b = Math.max(0, a - 5); b < C.length && b < a + 6; b++) if (C[b].bl && !c.bl && C[b].s < c.e && c.s < C[b].e) c.mb = true; });
    /* Weg der ganzen Hand zwischen zwei Toenen: ist er weit, wird frueher losgelassen, damit die Hand gleitet statt zu reissen */
    function an(c) { return c.u - sd * u * (c.rt || RT0[c.f])[0]; }
    for (i = 0; i < C.length; i++) for (j = i - 1; j >= 0 && j > i - 10; j--) { var o = C[j], c = C[i], D = Math.abs(an(o) - an(c)) - 1.0; if (D <= 0 || c.s - o.s < 0.03 || o.ub === 2 && c.ub === 3 && j === i - 1 || o.f !== c.f && Math.abs(o.u - c.u) <= SPAN[Math.min(o.f, c.f)][Math.max(o.f, c.f)] && (o.u - c.u) * (o.f - c.f) * sd > 0) continue; var ne = Math.min(HP.travm, 0.05 + D * HP.trav); if (c.s - o.e < ne) o.e = Math.max(o.s + Math.min(0.11, (c.s - o.s) * 0.5), c.s - ne); }
    C.forEach(function (c, a) { if (c.ue) { c.we = c.e; if (HP.uwe && !c.uq) { for (j = Math.max(0, a - 6); j < a && C[j].e <= c.s + 0.12; j++); if (j === a) c.we = Math.min(c.e, c.s + HP.uwe); } if (c.ue > c.e) c.e = c.ue; } else if (HP.uwu && c.ub === 1) c.we = Math.min(c.e, c.s + HP.uwu); });   /* der übersetzte Daumen bleibt liegen, bis der Finger über ihm unten ist; an der Hand zieht er nur bis c.we */
    C.forEach(function (c) { F[c.f].push(c); });
    /* kurz vor dem naechsten Ton desselben Fingers rechtzeitig weg, damit der Weg zu schaffen ist */
    F.forEach(function (L) { for (i = 0; i < L.length - 1; i++) { var a = L[i], b = L[i + 1], need = Math.min(HP.umax, 0.06 + HP.uweg * Math.abs(a.u - b.u)); if (b.s - a.e < need) a.e = Math.max(a.s + Math.min(0.09, (b.s - a.s) * 0.5), b.s - need); } });
    var h = 1 / HP.hz, t0 = C[0].s - 2, t1 = 0; C.forEach(function (c) { t1 = Math.max(t1, c.e); }); t1 += 2; var n = Math.ceil((t1 - t0) / h) + 1;
    function K(t) { return cl(Math.round((t - t0) / h), 0, n - 1); }
    /* Drehung: Unterarm kommt aus der Koerpermitte, dazu dreht das Handgelenk zum spielenden Finger */
    var w = new Float64Array(n), r = new Float64Array(n);
    /* 27.12. Weiter Griff (tests/fingersatz/REGELN.md H5, H9), nur mit HP.weit (räumliche Hand): Halten der Daumen und der Ring- oder kleine Finger zugleich Tasten, die weiter auseinander liegen als die geschlossene Hand,
       öffnet sich die Hand zwischen Daumen und kleinem Finger und das Handgelenk dreht zum kleinen Finger mit (HP.weit: Drehung bei der Oktave im Bogenmaß, höchstens HP.weitM). Dort dreht die Hand nicht mehr zum gerade spielenden Finger,
       sonst kippte sie beim Daumenton zum Daumen und alle anderen Finger mussten gegenhalten. c.wg 0..1: wie weit der Griff ist (Sexte fast 0, Septime 0,65, Oktave 1),
       und nur, wenn beide Tasten wirklich zusammen gehalten werden (ab 0,08 s, voll ab 0,33 s): in schnellen Figuren, die sich nur kurz überlappen, schwenkte die Hand sonst hin und her (kontakt.js Revolution) */
    var r2 = HP.weit && HP.weitL ? new Float64Array(n) : null;   /* 27.12. Runde 7: die Drehung des weiten Griffs läuft als eigene, breiter geglättete Bahn (HP.weitL mal steifer). Die Grunddrehung bleibt damit wie ohne weiten Griff, und die Hand schwenkt weich in den Griff und zurück */
    if (HP.weit) C.forEach(function (c, a) { var lo = c, hi = c, b, o; for (b = Math.max(0, a - 8); b < C.length && b < a + 9; b++) { o = C[b]; if (o.s < c.e && c.s < o.e) { if (o.f < lo.f) lo = o; if (o.f > hi.f) hi = o; } } c.wg = lo.f === 0 && hi.f >= 3 ? ss(((hi.u - lo.u) * sd - hi.f - 0.8) / 2) * ss((Math.min(lo.e, hi.e) - Math.max(lo.s, hi.s) - 0.08) / 0.25) * (HP.weitS && Math.abs(lo.s - hi.s) > 0.04 ? 1 - ss(((hi.u - lo.u) * sd - HP.weitS) / 0.8) : 1) : 0; });   /* weitS (Runde 8): nacheinander angeschlagen und weiter, als die Hand spannt (ab der Dezime), ist kein Griff: die Hand muss wandern (Air rechts 85,3 s). Zusammen angeschlagene Dezimen bleiben ein Griff (Prelude A) */
    C.forEach(function (c) { var a = K(c.s - 0.03), b = K(c.e), wg = c.wg || 0, v = -HP.rot + sd * HP.arm * cl((c.u - sd * u * RT0[c.f][0] - mid) / 13, -1, 1) + (c.f - 2) * 0.10 * (1 - wg) - (c.ub === 1 ? HP.udreh : 0); if (c.uf && HP.uldreh) v = Math.min(v, Math.max(v - HP.uldreh, -HP.ulM)); var v0 = v + (HP.weitG ? 0 : (c.f - 2) * 0.10 * wg); if (wg) v = Math.min(v + wg * HP.weit, Math.max(v, HP.weitM)); if (!r2) v0 = v; for (k = a; k <= b; k++) { var g = k * h + t0 - c.s < 0.2 ? 1 : 0.3; w[k] += g; r[k] += g * v0; if (r2) r2[k] += g * (v - v0); } });
    /* vor dem ersten und nach dem letzten Ton: Hand wartet ruhig ueber ihrer Stelle, statt die Bahn geradeaus zu verlaengern */
    var kA = K(C[0].s - 0.05), kZ = 0; C.forEach(function (c) { kZ = Math.max(kZ, K(c.e)); });
    function rand(W, A, f0, off) { var q0 = kA, q1 = kZ; while (q0 < n - 1 && !(W[q0] > 0)) q0++; while (q1 > 0 && !(W[q1] > 0)) q1--; var v0 = A[q0] / W[q0], v1 = A[q1] / W[q1]; for (k = 0; k < n; k++) { if (k < q0 - 24) A[k] = f0 * (v0 + off); else if (k > q1 + 24) A[k] = f0 * (v1 + off); } return [q0 - 24, q1 + 24]; }
    function randW(W, q, f0) { for (k = 0; k < n; k++) if (k < q[0] || k > q[1]) W[k] = f0; }
    randW(w, rand(w, r, 0.05, 0), 0.05);
    var HK = [0, 0, 0, 0], HX = [0, 0, 0, 0], HY = [0, 0, 0, 0];
    var rot = smooth(w, [r], 6000)[0], ax, ay, ao, W, res = C.map(function () { return [0, 0, 1]; });
    if (r2) { smooth(w, [r2], 60000 * HP.weitL); for (k = 0; k < n; k++) rot[k] += HP.weitK && r2[k] > 0 ? Math.min(r2[k], Math.max(0, HP.weitM - rot[k])) : r2[k]; }   /* weitK (Runde 8): die nachklingende Griffdrehung hebt die Hand nie über HP.weitM hinaus (einzelner Basston zwischen zwei Oktavgriffen: 43 Grad, Ring- und kleiner Finger kreuzten) */
    /* 27.12. Rechenzeit: Kosinus und Sinus der Drehbahn je Stützpunkt einmal statt in jeder Runde für jede Berührung neu (gleiche Werte) */
    var CR = new Float64Array(n), SR = new Float64Array(n); for (k = 0; k < n; k++) { CR[k] = Math.cos(rot[k]); SR[k] = Math.sin(rot[k]); }
    /* liegen zwei der vier Messzeiten auf demselben Stützpunkt (kurze Töne), wird dort nur einmal gerechnet: gleiche Eingabe, gleiches Ergebnis */
    function hol(c, ci) { var mxx = 0, myy = 0, m = 0, ce = c.we || c.e, z, y;
      for (z = 0; z < 4; z++) { k = K(z === 0 ? c.s : z === 1 ? Math.min(ce, c.s + 0.1) : z === 2 ? (c.s + ce) / 2 : ce); HK[z] = k; for (y = 0; y < z && HK[y] !== k; y++);
        if (y < z) { HX[z] = HX[y]; HY[z] = HY[y]; } else { var cr = CR[k], sr = SR[k], A = (c.u - ax[k]) * sd / u, b = (ao[k] + (ay[k] - c.y) * hr) / u, q = pin((ymx(c), c.f), [A * cr - b * sr, (A * sr + b * cr) / CT], 0, 0), ex = q[2], ey = q[3] * CT; HX[z] = sd * u * (ex * cr + ey * sr); HY[z] = -u * (-ex * sr + ey * cr); }
        mxx += HX[z]; myy += HY[z]; m++; }
        res[ci][2] = Math.min(HP.cap, res[ci][2] * (1 + 3 * Math.min(1, Math.hypot(mxx, myy) / m))); res[ci][0] = cl(res[ci][0] + mxx / m * 1.2, -3, 3); res[ci][1] = cl(res[ci][1] + myy / m * 0.4, -0.4, 0.4); }
    function drop(c) {   /* lange gehaltene Toene, die von der Bahn aus nicht mehr zu greifen sind, laesst der Finger los (Pedal), statt sich zu verrenken */
      /* 27.12. Runde 10, schneller Lauf: Der übersetzte Daumen bleibt nur liegen, solange seine Taste nicht weiter als HP.ulx unter der Hand liegt (quer, vom Mittelfingerknöchel aus; der Zeigefinger liegt bei -0,4).
         Fährt die Hand weiter über ihn, lässt er los (frühestens nach HP.ulH) und geht mit, statt quer bis unter den kleinen Finger zu greifen */
      if (c.uf === 2 && HP.ulx) for (var tu = c.s + HP.ulH; tu < c.e; tu += h) { k = K(tu); if ((c.u - ax[k]) * sd / u * CR[k] - (ao[k] + (ay[k] - c.y) * hr) / u * SR[k] > HP.ulx) { c.e = tu; if (c.we > tu) c.we = tu; break; } }
      var c0 = null, y0 = 0; for (var t = Math.max(c.s + 0.05, 0); t < c.e; t += 0.05) { k = K(t); var cr = CR[k], sr = SR[k], A = (c.u - ax[k]) * sd / u, b = (ao[k] + (ay[k] - c.y) * hr) / u, q = pin((ymx(c), c.f), [A * cr - b * sr, (A * sr + b * cr) / CT], 0, 0); var hc = solveC(c.f, q[1], 0); if (c0 === null) { c0 = hc; y0 = q[0]; if (t < c.s + 0.1) continue; }
        /* oder die Hand ist schon weiter und der Finger müsste sich zusammenfalten oder querstellen: loslassen, sonst schnellt er danach heraus. Die Taste leuchtet weiter */
        var ul = c.ue ? 2 : 1;   /* der übersetzte Daumen darf weit unter die Hand, er soll liegen bleiben */
        if (Math.hypot(q[2], q[3]) * u > HP.los * ul || hc - c0 > HP.falt || Math.abs(q[0] - y0) > HP.quer * ul) { c.e = Math.max(c.s + 0.08, t - 0.04); break; } } }
    /* 25.12. Griffe: je Anschlag die Stelle der Hand suchen, von der aus alle Finger, die gerade drücken, ihre Taste wirklich treffen und natürlich gebeugt sind.
       Vorher zog jeder Finger einzeln an der Hand, bei weiten Griffen blieb die Mitte: Daumen und kleiner Finger landeten daneben (tests/hand-weich/kontakt.js) */
    var GR = []; C.forEach(function (c, i) { var g = GR[GR.length - 1]; if (g && c.s - g.s < 0.04) g.i.push(i); else GR.push({ s: c.s, i: [i] }); });
    function griff(g) {
      k = K(g.s + 0.04); var cr = CR[k], sr = SR[k], M = g.i.map(function (i) { return C[i]; }), z, H = M.slice();
      for (z = g.i[0] - 1; z >= 0 && z > g.i[0] - 8; z--) if (C[z].e > g.s + 0.10) H.push(C[z]);
      var x0 = ax[k], o0 = ao[k] + ay[k] * hr, bx = x0, bo = o0, st = 1.2, bv;
      function wert(x, o, gr) { var v = HP.ga * (x - x0) * (x - x0) + 0.004 * (o - o0) * (o - o0);
        for (var j = 0; j < H.length; j++) { if (v >= gr) return v; var c = H[j], A = (c.u - x) * sd / u, b = (o - c.y * hr) / u, q = pin((ymx(c), c.f), [A * cr - b * sr, (A * sr + b * cr) / CT], 0, 0), dc = solveC(c.f, q[1], 0) - (!c.f && c.rt && HP.utc ? HP.utc : HP.c1[c.f]), ex = Math.max(0, Math.abs(q[2] * cr + q[3] * CT * sr) * u - 0.05), ey = Math.max(0, Math.abs(q[3]) * u - 0.35), w = j < M.length ? 1 : 0.5; v += w * ((c.f ? 0 : c.rt ? HP.ukw * Math.pow(Math.max(0, q[0] - HP.utk), 2) : 1.5 * Math.pow(Math.max(0, q[0] + 0.45), 2)) + 20 * ex * ex + 2 * ey * ey + 0.25 * dc * dc); }
        return v; }
      /* 27.12. Rechenzeit, Ergebnis unverändert: Der Schritt zurück auf die Stelle, von der die Suche eben kam, wird nicht neu gerechnet (sein Wert vv ist bekannt und schlechter, er wurde gerade verlassen).
         Und wert() hört auf, sobald die Summe die Schwelle gr erreicht hat: Jeder weitere Finger zählt nur dazu (kein Teil ist negativ), die Stelle wird also in jedem Fall verworfen.
         Danach steht die Daumengrenze so, wie sie nach einem vollen Durchgang stünde (ymx des letzten Fingers) */
      var vx = NaN, vo = NaN, vv = 0, gr;
      bv = wert(bx, bo, Infinity); while (st > 0.08) { var ok = false; for (z = 0; z < 4; z++) { var nx = bx + (z === 0 ? st : z === 1 ? -st : 0), no = bo + (z === 2 ? st : z === 3 ? -st : 0), v; gr = bv - 1e-6; v = nx === vx && no === vo ? vv : wert(nx, no, gr); if (v < gr) { vx = bx; vo = bo; vv = bv; bv = v; bx = nx; bo = no; ok = true; break; } } if (!ok) st *= 0.45; }
      ymx(H[H.length - 1]);
      g.i.forEach(function (i) { var c = C[i], q = c.rt || RT0[c.f]; res[i] = [bx - (c.u - sd * u * (q[0] * cr + q[1] * CT * sr)), bo - c.y * hr - u * (-q[0] * sr + q[1] * CT * cr), HP.gw]; });
    }
    /* 27.12. Rechenzeit: die Felder der Runden einmal anlegen und je Runde leeren statt neu anlegen (gleiche Werte, weniger Aufräumarbeit für den Browser) */
    var GO = null, GG = null, FW = new Float64Array(n), FX = new Float64Array(n), FY = new Float64Array(n), FO = new Float64Array(n), FT = [new Float64Array(n), new Float64Array(n), new Float64Array(n)];
    for (var it = 0; it < 6 + HP.runden; it++) {
      W = FW.fill(0); ax = FX.fill(0); ay = FY.fill(0); ao = FO.fill(0);
      /* 27.12. Rechenzeit: Wie schwer ein Stützpunkt für eine Berührung wiegt, hängt nur an seiner Zeit nach dem Anschlag, nicht an der Runde. Die erste Runde merkt es sich (GG ab GO[ci]), die weiteren lesen es dort */
      if (!GO) { GO = new Int32Array(C.length + 1); for (i = 0; i < C.length; i++) GO[i + 1] = GO[i] + K(C[i].we || C[i].e) - K(C[i].s - HP.vorab) + 1; GG = new Float64Array(GO[C.length]); }
      C.forEach(function (c, ci) { var a = K(c.s - HP.vorab), b = K(c.we || c.e), q = c.rt || RT0[c.f], z = res[ci], go = GO[ci] - a, gm = GO[ci + 1] - GO[ci];
        for (k = a; k <= b; k++) { var cr = CR[k], sr = SR[k], g; if (it > 0 && k - a < gm) g = GG[go + k]; else { var dt = k * h + t0 - c.s; g = dt < 0.12 ? 1 : HP.hold + (1 - HP.hold) * Math.exp(-(dt - 0.12) / 0.10); if (k - a < gm) GG[go + k] = g; } g *= z[2] * (c.f === 0 || c.f === 4 ? HP.out : 1);   /* Daumen und kleiner Finger fuehren die Hand, die mittleren gleichen mit dem Winkel aus */
          W[k] += g; ax[k] += g * (c.u - sd * u * (q[0] * cr + q[1] * CT * sr) + z[0]); ay[k] += g * c.y; ao[k] += g * (u * (-q[0] * sr + q[1] * CT * cr) + z[1]); } });
      /* lange Pausen: Hand bleibt liegen und faehrt erst rechtzeitig los */
      var last = -1; for (k = 0; k < n; k++) if (W[k] > 0) { if (last >= 0 && k - last > 60) { var m0 = ax[last] / W[last], m1 = ay[last] / W[last], m2 = ao[last] / W[last]; for (j = last + 12; j < k - 42; j++) { W[j] = 0.004; ax[j] = 0.004 * m0; ay[j] = 0.004 * m1; ao[j] = 0.004 * (m2 + 0.25); } } last = k; }
      rand(W, ax, 0.02, 0); rand(W, ay, 0.02, 0); randW(W, rand(W, ao, 0.02, 0.30), 0.02);
      yield; smooth(W, [ax], HP.lam, FT); yield; smooth(W, [ay, ao], HP.lamY, FT); yield; setTilt(HP.tilt);   /* zwischen den Haeppchen zeichnet pose() und stellt die Neigung um */
      /* Tiefe auf der Taste: die Hand bleibt ruhig, der Finger trifft dort, wo er von ihr aus natuerlich hinkommt (weiss vorn bis knapp zwischen die schwarzen, schwarz auf der Kuppe) */
      if (it < 5) C.forEach(function (c) { k = K(c.s + 0.03); var q = c.rt || RT0[c.f], y = (ay[k] * hr + ao[k] - u * (-q[0] * SR[k] + q[1] * CT * CR[k])) / hr; c.y += (cl(y, c.bl ? 0.30 : c.f ? (c.mb ? 0.20 : 0.46) : 0.62, c.bl ? (c.f ? c.f < 4 ? 0.46 : 0.52 : 0.60) : c.f ? 0.86 : 0.93) - c.y) * 0.6; });
      /* dieselbe Taste gleich noch einmal: an derselben Stelle, sonst rutscht der Finger auf ihr hin und her */
      if (it < 5) F.forEach(function (L) { for (i = 1; i < L.length; i++) if (L[i].u === L[i - 1].u && L[i].s - L[i - 1].e < 1) L[i].y = L[i - 1].y = (L[i].y + L[i - 1].y) / 2; });
      if (it === 5 + HP.runden) break; if (it === 2 || it === 4) { for (i = 0; i < GR.length; i++) { griff(GR[i]); if (i % 6 === 5) { yield; setTilt(HP.tilt); } } continue; } if (it === 3) for (i = 0; i < C.length; i++) { drop(C[i]); if (i % 15 === 14) { yield; setTilt(HP.tilt); } }
      /* was ein Finger von dieser Bahn aus nicht erreicht, holt die Hand in der naechsten Runde nach */
      for (i = 0; i < C.length; i++) { hol(C[i], i); if (i % 15 === 14) { yield; setTilt(HP.tilt); } }
      yield; setTilt(HP.tilt);
    }
    for (i = 0; i < C.length; i++) { drop(C[i]); if (i % 15 === 14) { yield; setTilt(HP.tilt); } }
    yield; setTilt(HP.tilt);
    /* Einsinken und Ausholen der ganzen Hand, Spannung der freien Finger */
    var dip = new Float32Array(n), ten = new Float32Array(n), rol = new Float32Array(n), rw = new Float32Array(n);
    C.forEach(function (c) { var a = K(c.s - 0.22), b = K(c.s + 0.45); for (k = a; k <= b; k++) { var t = k * h + t0 - c.s, v = t < -0.05 ? -0.55 * Math.sin(Math.PI * ss((t + 0.22) / 0.17) * 0.5) : t < 0.05 ? -0.55 + 1.55 * ss((t + 0.05) / 0.1) : 1 - ss((t - 0.05) / 0.4); if (Math.abs(v) > Math.abs(dip[k]) || v > 0 && dip[k] < 0 && t > -0.02) dip[k] = v; } for (k = K(c.s - 0.15); k <= K(c.e); k++) ten[k] = 1; for (k = K(c.s - 0.06); k <= K(Math.min(c.e, c.s + 0.5)); k++) { rol[k] += (c.f - 2) / 2; rw[k]++; } });
    yield; for (k = 0; k < n; k++) if (rw[k]) rol[k] /= rw[k];
    [[dip, 2, 2], [ten, 9, 3], [rol, 4, 3]].forEach(function (q) { for (var z = 0; z < q[2]; z++) { var s = 0, A = q[0], o = new Float32Array(A), m = 2 * q[1] + 1; for (k = -q[1]; k < n; k++) { s += k + q[1] < n ? o[k + q[1]] : 0; s -= k - q[1] - 1 >= 0 ? o[k - q[1] - 1] : 0; if (k >= 0) A[k] = s / m; } } });
    yield; setTilt(HP.tilt);
    if (!kam) C.forEach(function (c) { if (c.o) c.o._los = c.e; });   /* wann der Finger wirklich loslaesst, fuer das Tastenlicht */
    /* 27.12. Die Kamera rechnet ihren Ausschnitt aus der Bahn der Hand (camPlan in app.js) und an sehr weiten Stellen aus den Fingerkuppen (autoView). Sie soll vom Daumenwechsel nichts merken:
       Hat diese Hand einen Unter- oder Übersatz, wird sie ohne ihn ein zweites Mal geplant und als P.K mitgegeben: die ganze Planung (X für camPlan, alles Übrige für die Kuppen in autoView).
       P.K ist Punkt für Punkt die Planung mit HP.unter 0 (tests/hand-3d/grundsatz.js prüft das). Ohne Wechsel ist P.K leer und die Kamera nimmt P. */
    var KA = null; if (!kam && HP.unter && C.some(function (c) { return c.ub; })) { var G2 = planG(N, sd, mid, hr, 1), q2; while (!(q2 = G2.next()).done) yield; KA = q2.value; setTilt(HP.tilt); }
    return { hr: hr, t0: t0, n: n, h: h, X: ax, Y: ay, O: ao, R: rot, dip: dip, ten: ten, rol: rol, F: F, sd: sd, K: KA };
  }
  function lin(P, A, t) { var x = cl((t - P.t0) / P.h, 0, P.n - 1.001), k = x | 0; return A[k] + (A[k + 1] - A[k]) * (x - k); }
  function find(L, t) { var a = 0, b = L.length; while (a < b) { var m = (a + b) >> 1; if (L[m].s <= t) a = m + 1; else b = m; } return a - 1; }   /* letzte Beruehrung mit Beginn vor t */
  function env(L, t) { var j = find(L, t), v = 0, c = L[j]; if (c) v = 1 - ss((t - c.e) / 0.12); c = L[j + 1]; if (c) v = Math.max(v, ss((t - c.s + 0.05) / 0.055)); return v; }
  /* Licht der Taste auf der Kuppe: schnell da, klingt langsam aus, damit die Hand nicht flackert */
  function lit(L, t) { var j = find(L, t), v = 0; for (var i = Math.max(0, j - 1); i <= j + 1; i++) { var c = L[i]; if (c) v = Math.max(v, ss((t - c.s + 0.03) / 0.08) * (0.72 + 0.28 * Math.exp(-Math.max(0, t - c.s) / 0.25)) * (1 - ss((t - c.e) / 0.5))); } return v; }
  /* Heben vor dem Anschlag: ruhig hoch, oben kurz schweben, beschleunigt nach unten. z 0..1 */
  function swing(z, pk) { return z <= 0 || z >= 1 ? 0 : z < pk ? ss(z / pk) : 1 - Math.pow((z - pk) / (1 - pk), 2.2); }
  /* Stellung zu einer Zeit. Masse aus Messungen an Pianisten: Kuppe hebt sich etwa eine Tastenbreite (22 bis 26 mm), hoechster Punkt etwa einen Ton vor dem Anschlag,
     bewegt wird fast nur das Grundgelenk, Nachbarfinger gehen mit, freie Finger liegen auf den Tasten (PMC3121738, PMC3536780) */  /* Stellung zu einer Zeit. Masse aus Messungen an Pianisten: Kuppe hebt sich etwa eine Tastenbreite (22 bis 26 mm), hoechster Punkt etwa einen Ton vor dem Anschlag,
     bewegt wird fast nur das Grundgelenk, Nachbarfinger gehen mit, freie Finger liegen auf den Tasten (PMC3121738, PMC3536780) */
  function pose(P, i, t) {
    var tw = i.w == null ? t : i.w, sd = P.sd, u = i.kw * HP.u, rt = lin(P, P.R, t) + 0.022 * Math.sin(tw * 1.15 + 2 * sd), cr = Math.cos(rt), sr = Math.sin(rt), dip = lin(P, P.dip, t), ten = lin(P, P.ten, t), f, idle = 1 - ten;
    var X = lin(P, P.X, t), vx = (lin(P, P.X, t + 0.05) - lin(P, P.X, t - 0.05)) / 0.10 * sd;
    var x = i.SX(X), y = i.kt + i.kh * lin(P, P.Y, t) + i.kw * (lin(P, P.O, t) + HP.dip * dip + (0.06 + 0.02 * idle) * Math.sin(tw * 1.9 + sd)), tl = HP.tilt - HP.nick * dip;
    var rl = cl(vx * 0.010, -0.12, 0.12) + HP.roll * lin(P, P.rol, t); setTilt(tl);
    function toLocal(a, b) { a = (a - x) * sd / u; b = -(b - y) / u; return [a * cr - b * sr, (a * sr + b * cr) / CT]; }
    /* Lage der Hand zu einer anderen Zeit */
    function ort(T) { var r = lin(P, P.R, T) + 0.022 * Math.sin(tw * 1.15 + 2 * sd), co = Math.cos(r), si = Math.sin(r), dp = lin(P, P.dip, T), v = (lin(P, P.X, T + 0.05) - lin(P, P.X, T - 0.05)) / 0.10 * sd, X0 = i.SX(lin(P, P.X, T)), t2 = HP.tilt - HP.nick * dp, C2 = Math.cos(t2),
      Y0 = i.kt + i.kh * lin(P, P.Y, T) + i.kw * (lin(P, P.O, T) + HP.dip * dp + (0.06 + 0.02 * (1 - lin(P, P.ten, T))) * Math.sin(tw * 1.9 + sd));
      return { tl: t2, rl: cl(v * 0.010, -0.12, 0.12) + HP.roll * lin(P, P.rol, T), lok: function (a, b) { a = (a - X0) * sd / u; b = -(b - Y0) / u; return [a * co - b * si, (a * si + b * co) / C2]; } }; }
    var RU = [], LF = [], O = [], pr = [], gl = [], fr = [], E = [], TA = [];
    for (f = 0; f < 5; f++) {   /* 1. was jeder Finger selbst tut: E gedrueckt 0..1, LF Heben 0..1 */
      var L = P.F[f], j = find(L, t), c = L[j], d = L[j + 1], gap = c && d ? d.s - c.e : 9, l = 0;
      E[f] = env(L, t); gl[f] = lit(L, t); TA[f] = [c, d, gap];
      if (d) { var Tl = Math.min(HP.vor, Math.max(0.06, gap)), dn = Math.min(HP.ab, Tl * 0.55); l = Math.min(1, 0.30 + 0.70 * Tl / HP.vor) * swing((t - d.s + Tl) / Tl, 1 - dn / Tl); }
      if (c && t > c.e) { var zz = (t - c.e) / Math.min(0.45, Math.max(0.10, gap)); if (zz < 1) l = Math.max(l, 0.30 * Math.pow(Math.sin(Math.PI * Math.pow(zz, 0.7)), 2)); }
      LF[f] = l;
    }
    /* Der drückende Finger bleibt rund: zieht die Hand schon weiter, gleitet die Kuppe auf der Taste etwas zu ihr hin, statt dass sich der Finger beim Halten streckt
       (Prüfer 25.12.: sonst streckt sich der spielende, während sich der freie daneben krümmt, und es sieht nach dem falschen Finger aus) */
    function greif(c, up) {
      /* Vor dem Anschlag formt sich der Finger schon für die Stelle, an der die Hand dann steht, nach dem Loslassen behält er seine Form. Vorher zielte er unterwegs auf die ferne Taste
         und die Suche nach dem Winkel sprang: der Daumen zuckte bei jedem weiten Sprung (25.12.) */
      if (!f) ymx(c);
      var T = t < c.s ? c.s : t > c.e ? c.e + HP.nach * (1 - Math.exp(-(t - c.e) / HP.nach)) : t, B = T === t ? null : ort(T), ro = B ? B.rl : rl; if (B) setTilt(B.tl);
      function nah(y) { return B ? B.lok(i.SX(c.u), i.kt + i.kh * y) : toLocal(i.SX(c.u), i.kt + i.kh * y); }
      var y0 = c.y - HP.zug * (1 - E[f]) * i.kw / i.kh, q = pin(f, nah(y0), up, ro); if (!HP.rund) { setTilt(tl); return q; }
      for (var y1 = y0, n = 0; n < 3; n++) {
        var k = solveP(f, q, up).c, cz = !f && c.rt && HP.utc ? (HP.uauf ? HP.c1[0] + (c.ub === 1 ? (HP.utc - HP.c1[0]) * (1 - ss((t - c.s - 0.03) / HP.uauf)) : 0) : HP.utc) : HP.c1[f], lo = cz - 0.08, hi = cz + 0.10, z = k < lo ? lo : k > hi ? hi : k; if (Math.abs(z - k) < 0.02 && Math.abs(q[3]) < 0.02) break;
        var y2 = cl(y1 + (reach(f, k, up) - reach(f, z, up) + q[3]) * CT * u / i.kh * HP.rund, Math.min(y0, c.bl ? 0.28 : 0.45), Math.max(y0, c.bl ? (f ? 0.54 : 0.61) : 0.93)); if (Math.abs(y2 - y1) < 0.002) break; y1 = y2; q = pin(f, nah(y1), up, ro); }
      setTilt(tl); return q; }
    for (f = 0; f < 5; f++) {
      var c = TA[f][0], d = TA[f][1], gap = TA[f][2], n1 = f > 1 ? f - 1 : -1, n2 = f > 0 && f < 4 ? f + 1 : -1, nl = Math.max(n1 > 0 ? LF[n1] : 0, n2 > 0 ? LF[n2] : 0), ne = Math.max(n1 > 0 ? E[n1] : 0, n2 > 0 ? E[n2] : 0);
      var free = 1 - E[f], up = HP.lift * (f ? 1 : 0.8) * Math.max(LF[f], HP.mit * nl * free) + free * (f ? HP.hoch * ten : 0.6 * HP.hoch * ten), eb = HP.druck * E[f] * (f ? 1 : 0.5);
      /* freie Haltung: ruhiger Bogen, liegt ueber den Tasten */
      var g = restTip(f, HP.c0[f] + 0 + HP.atm * idle * Math.sin(tw * 1.3 + f * 0.9));
      var gp = pol(f, g[0], g[1]), px = gp[0], py = gp[1], q, a = 0, b = 0; RU[f] = px;
      if (c) a = 1 - ss((t - c.e) / Math.min(f ? 0.40 : 0.44, Math.max(0.07, gap * 0.8))); if (c && !f && HP.uaus && c.ub) a = Math.min(a, 1 - ss((t - c.e) / HP.uaus));
      if (c && d && c.u === d.u && gap < 0.5) a = 1;   /* dieselbe Taste gleich noch einmal: der Finger hebt sich nur und bleibt über ihr */
      if (d) { var Tn = Math.min(f ? 0.40 : 0.44, Math.max(0.06, gap)); if (!f && HP.utn && d.ub === 1) Tn = Math.min(Tn, HP.utn); b = ss((t - d.s + HP.frueh + Tn) / Tn); }
      var bz = Math.min(HP.beug[f ? 1 : 0], Math.max(0.06, gap)), al = c ? 1 - ss((t - c.e) / (!f && HP.ubz && c.rt ? Math.min(bz, HP.ubz) : bz)) : 0, bl = d ? ss((t - d.s + HP.frueh + bz) / bz) : 0;   /* Länge: der Finger bleibt gestreckt über der Taste und beugt sich erst beim Anschlag. Sonst sähe es aus, als ginge der falsche Finger runter (Marvin 25.12. 15:21) */
      if (a > 0) { q = greif(c, -eb); px += (q[0] - px) * a; py += (q[1] - py) * (q[1] > py ? a : al); }
      if (b > 0) { q = greif(d, -eb); px += (q[0] - px) * b; py += (q[1] - py) * (q[1] > py ? b : bl); }
      py -= LF[f] * HP.back * HP.lift * (1 - E[f]);
      if (!f) ymx({ ub: c && c.ub || d && d.ub });
      O[f] = solveP(f, [cl(px, YMIN[f], YMAX[f]), Math.max(py, RLO[f])], -eb); O[f].c = Math.min(O[f].c, f ? HP.fmax : DMU || HP.dmax); O[f].up = up - eb;   /* Heben ändert die Beugung nicht: der Finger geht aus dem Knöchel hoch, statt sich einzurollen */ pr[f] = c && t < c.e + 0.12 ? E[f] : 0; if (d && t < d.s && (!c || t > c.e)) pr[f] = 0; fr[f] = 1.02 - Math.max(E[f], b, a);   /* wie frei der Finger ist, stetig bis zum Anschlag: sprang der Wert dort, zuckten auch die Nachbarn */
    }
    /* freie Finger beugen sich mit den spielenden mit, sonst stehen sie bei engen Griffen lang und starr daneben */
    var es = 0, ec = 0; for (f = 1; f < 5; f++) { es += E[f]; ec += E[f] * O[f].c; } if (es > 0.01) for (f = 1; f < 5; f++) { var mk = ec / es - O[f].c; if (mk > 0) O[f].c += HP.mitk * Math.min(1, es) * fr[f] * mk; }
    /* 24.12. Freie Finger gehen seitlich mit den spielenden mit: bei engen Griffen (Daumen und Mittelfinger auf einer Terz) schließt sich der ganze Fächer,
       sonst klemmt der Zeigefinger am Mittelfinger und daneben klafft eine Lücke. Der Daumen zieht nur sich selbst. */
    var offen = HP.weit ? HP.offen * ss((O[4].yaw - O[1].yaw - 0.55) / 0.3) : 0; if (HP.folg) { var DY = []; for (f = 1; f < 5; f++) { var sw = 0.12, sd2 = 0; for (var g2 = 1; g2 < 5; g2++) if (g2 !== f) { var wg = cl(1.02 - fr[g2], 0, 1) * Math.pow(HP.folgn, Math.abs(f - g2) - 1); sw += wg; sd2 += wg * (g2 === 4 ? 0.10 : g2 === 1 ? 0.55 * (O[1].yaw < RU[1] ? 1 - offen : 1) : 1) * (O[g2].yaw - RU[g2]); } DY[f] = HP.folg * cl(fr[f], 0, 1) * sd2 / sw; } for (f = 1; f < 5; f++) O[f].yaw = cl(O[f].yaw + DY[f], YMIN[f], YMAX[f]); }
    var fw = fr.map(function (z, g) { return Math.max(z, HP.frei * (1 - E[g])); });   /* zum Ausweichen bleibt jeder Finger, der noch nicht drückt, ein wenig beweglich */
    /* freie Finger weichen gedrueckten aus */
    for (var z2 = 0; z2 < 2; z2++) for (f = 1; f < 4; f++) { var lack = HP.eng - (O[f + 1].yaw - O[f].yaw); if (lack > 0) { lack *= Math.min(1, 1.5 * Math.max(fw[f], fw[f + 1])); O[f].yaw -= lack * fw[f] / (fw[f] + fw[f + 1]); O[f + 1].yaw += lack * fw[f + 1] / (fw[f] + fw[f + 1]); } }
    for (z2 = 0; z2 < 2; z2++) for (f = 1; f < 4; f++) { var zu = O[f + 1].yaw - O[f].yaw - (f === 3 ? 0.62 : f === 1 ? 0.20 + 0.16 * offen : 0.20); if (zu > 0) { zu *= Math.min(1, 1.5 * Math.max(fw[f], fw[f + 1])); O[f].yaw += zu * fw[f] / (fw[f] + fw[f + 1]); O[f + 1].yaw -= zu * fw[f + 1] / (fw[f] + fw[f + 1]); } }
    /* dasselbe für die Kuppen: verschieden stark gebeugte Nachbarn kreuzten sich sonst trotz passender Winkel */
    if (HP.luft) for (z2 = 0; z2 < 2; z2++) { var tx = [0, 1, 2, 3, 4].map(function (g) { return g ? tipAt(g, O[g], 0) : null; }); for (f = 1; f < 4; f++) { var lk = HP.luft - (tx[f + 1][0] - tx[f][0]); if (lk > 0) { var fa = fw[f], fb = fw[f + 1], ds = lk * Math.min(1, HP.luftk * Math.max(fa, fb)) / (fa + fb), la = tx[f][1] - J0[f][0][1], lb = tx[f + 1][1] - J0[f + 1][0][1]; O[f].yaw -= ds * fa / Math.max(0.5, la); O[f + 1].yaw += ds * fb / Math.max(0.5, lb); } } }
    /* Daumen und Zeigefinger behalten Luft; es weicht, wer gerade frei ist */
    var wz = TA[0], ut = Math.max(wz[1] && wz[1].ub ? ss((t - wz[1].s + (wz[2] < HP.unachT ? 0.42 : HP.uvor)) / ((wz[2] < HP.unachT ? 0.42 : HP.uvor) * 0.6)) : 0, wz[0] && wz[0].ub ? 1 - ss((t - wz[0].e) / (wz[2] < HP.unachT ? 0.34 : HP.unach)) : 0), br = HP.ubr && wz[0] && wz[0].ub === 2 && wz[1] && wz[2] < HP.ubr ? ss((wz[1].s - t) / HP.dweg) : 0, du = (1 - ut) * ss(wz[0] ? (t - wz[0].e) / HP.dweg : 1) * ss(wz[1] ? (wz[1].s - t) / HP.dweg : 1), dz = O[0].yaw - Math.max(YMIN[0], O[1].yaw - (HP.dluft - (HP.dluft - HP.udl) * br)); if (du > 0 && dz > 0) O[0].yaw -= dz * du;
    var ld = 0.32 - Math.max(0, 0.32 - HP.udl) * br - (O[1].yaw - O[0].yaw); if (ld > 0) { ld *= (1 - ut) * Math.min(1, 1.5 * Math.max(fw[0], fw[1])); O[0].yaw -= ld * fw[0] / (fw[0] + fw[1]); O[1].yaw += ld * 0.6 * fw[1] / (fw[0] + fw[1]); }
    var flug = ss(Math.abs(vx) / 24) * (1 - Math.max(E[0], E[1], E[2], E[3], E[4])); if (flug > 0) { for (f = 0; f < 5; f++) O[f].yaw += (YAW0[f] * 0.8 - O[f].yaw) * (f ? 0.5 : 0.5) * flug; for (f = 1; f < 5; f++) O[f].c += (0.60 - O[f].c) * 0.7 * flug; y -= 0.30 * i.kw * flug; u *= 1 + 0.035 * flug; }
    return { flug: flug, P: O, pr: pr, gl: gl, x: x, y: y, k: u, rot: rt, tilt: tl, roll: rl, mir: sd < 0 };
  }
  /* i: { t, kw Tastenbreite, kt Tastenoberkante, kh Tastenlaenge, SX(u) Bildschirm-x } -> Zeichenauftrag.
     Fuenf Stellungen rund um den Zeitpunkt gewichtet gemittelt: nimmt der Bewegung jede Kante, ohne nachzuhinken */
  var GW = [[-2, 0.09], [-1, 0.24], [1, 0.24], [2, 0.09]];
  /* Nachstellen gegen die Glättung (sie verwischt schnelle Läufe). Je Ton einmal: was fehlt dem Finger im Augenblick des Anschlags bis zu seiner Taste? Dieser feste Rest (dazu der beim Loslassen)
     schwillt vor dem Ton an und danach wieder ab. Jedes Bild neu zu zielen träfe genauso gut, die Finger zuckten aber dreimal so stark (gemessen mit ruhe.js) */
  function rest(P, i, f, c, en) {
    var V = i.kh / i.kw, r = c.nst; if (r && Math.abs(r[2] / V - 1) < 0.02) return r; var A = messe(P, i, f, c, c.s), E = en > c.s + 0.05 ? messe(P, i, f, c, en) : A; return (c.nst = [A, E, V]);
  }
  function messe(P, i, f, c, T) {
    var o = glatt(P, { t: T, w: i.w, kw: i.kw, kt: i.kt, kh: i.kh, SX: i.SX }), q = o.P[f], y0 = q.yaw, c0 = q.c, sd = P.sd, k = o.k, cr = Math.cos(o.rot), sr = Math.sin(o.rot), m = i.SX(c.u), w = i.kw * (c.bl ? 0.26 : 0.36), H = 0.01; setTilt(o.tilt);
    function an(y, z) { return tipAt(f, { yaw: y, c: z, up: q.up }, o.roll); }
    if (!f) ymx(c);
    for (var n = 0; n < 5; n++) {
      var p = an(q.yaw, q.c), b = p[1] * CT, X = o.x + sd * k * (p[0] * cr + b * sr), Y = o.y - k * (b * cr - p[0] * sr), ex = (cl(X, m - w, m + w) - X) * sd / k, ey = -(cl(Y, i.kt + i.kh * 0.16, i.kt + i.kh * (c.bl ? 0.60 : 0.92)) - Y) / k, e = ex * cr - ey * sr, g = (ex * sr + ey * cr) / CT;
      if (Math.abs(e) + Math.abs(g) < 0.004) break;
      var a1 = an(q.yaw + H, q.c), b1 = an(q.yaw, q.c + H), A = (a1[0] - p[0]) / H, C = (a1[1] - p[1]) / H, B = (b1[0] - p[0]) / H, G = (b1[1] - p[1]) / H, p1 = A * A + C * C + 0.02, r1 = B * B + G * G + 0.02, s1 = A * B + C * G, u1 = A * e + C * g, v1 = B * e + G * g, de = p1 * r1 - s1 * s1;
      q.yaw = cl(q.yaw + (u1 * r1 - v1 * s1) / de, YMIN[f] - HP.uber, YMAX[f] + HP.uber); q.c = cl(q.c + (v1 * p1 - u1 * s1) / de, Math.min(c0, 0.16), f ? HP.fmax : DMU || HP.dmax); }
    return [cl(q.yaw - y0, -HP.rmax, HP.rmax), cl(q.c - c0, -0.4, 0.4)];
  }
  function hand(P, i) {
    var o = glatt(P, i), t = i.t, W = [], f, n; if (!HP.tvor || !HP.weich) return o;
    for (f = 0; f < 5; f++) {
      var L = P.F[f], j = find(L, t), y = 0, c = 0; W[f] = 0;
      for (n = Math.max(0, j - 1); n <= j + 1; n++) if (L[n]) {   /* zwei Töne kurz hintereinander: der alte Rest geht genau so schnell, wie der neue kommt */
        var q = L[n], v = L[n - 1], z = L[n + 1], ve = Math.min(HP.tvor, v ? Math.max(0.05, q.s - v.s) : 9), na = Math.min(HP.tnach, z ? Math.max(0.05, z.s - q.s) : 9), en = Math.max(q.s, Math.min(q.e, z ? z.s - na : 1e9));
        var h = t < q.s ? ss((t - q.s + ve) / ve) : 1 - ss((t - en) / na); if (h > 0) { var r = rest(P, i, f, q, en), x = en > q.s + 0.05 ? ss((t - q.s) / (en - q.s)) : 0; y += (r[0][0] + (r[1][0] - r[0][0]) * x) * h; c += (r[0][1] + (r[1][1] - r[0][1]) * x) * h; W[f] = Math.max(W[f], h); } }
      o.P[f].yaw += y; o.P[f].c = cl(o.P[f].c + c, 0, f ? HP.fmax : DMU || HP.dmax);
    }
    /* wer gerade nicht spielt, macht dem nachgestellten Nachbarn Platz, sonst liegen zwei Finger übereinander */
    setTilt(o.tilt); for (n = 0; n < 2; n++) for (f = 1; f < 4; f++) { var a = tipAt(f, o.P[f], 0), b = tipAt(f + 1, o.P[f + 1], 0), lk = HP.luft * 0.6 - (b[0] - a[0]), fa = 1.02 - W[f], fb = 1.02 - W[f + 1]; if (lk > 0) { lk *= Math.min(1, 1.5 * Math.max(fa, fb)) / (fa + fb); o.P[f].yaw -= lk * fa / Math.max(0.5, a[1] - J0[f][0][1]); o.P[f + 1].yaw += lk * fb / Math.max(0.5, b[1] - J0[f + 1][0][1]); } }
    return o;
  }
  function glatt(P, i) {
    var o = pose(P, i, i.t), w0 = 0.34, q = o.P; if (!HP.weich) return o;
    var s = { x: o.x * w0, y: o.y * w0, rot: o.rot * w0, tilt: o.tilt * w0, roll: o.roll * w0 }; q.forEach(function (p, f) { var v = f ? w0 : 0.20; p.yaw *= v; p.c *= v; p.up *= v; });
    GW.forEach(function (g) { var m = pose(P, i, i.t + g[0] * HP.weich), w = g[1]; for (var k in s) s[k] += m[k] * w; m.P.forEach(function (p, f) { var v = f ? w : 0.20; q[f].yaw += p.yaw * v; q[f].c += p.c * v; q[f].up += p.up * v; }); });
    for (var k in s) o[k] = s[k]; return o;
  }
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
  function joints(o) {
    var V = mul(rz(-(o.rot || 0)), mul(rx(o.tilt == null ? HP.tilt : o.tilt), ry(o.roll || 0))), out = [], pt = [];
    for (var f = 0; f < 5; f++) { var q = o.P[f], p = pits(f, q.c, q.up), a = J0[f][0].slice(), r = [mv(V, a)];
      for (var s = 0; s < 3; s++) { var L = SEG[f][s].L, w = yawS(f, s, q), h = L * Math.cos(p[s]); a = [a[0] + h * Math.sin(w), a[1] + h * Math.cos(w), a[2] - L * Math.sin(p[s])]; r.push(mv(V, a)); }
      out.push(r); pt.push(p); }
    return { V: V, J: out, pit: pt };
  }
  /* ---- Zeichnen: Haut in zwei flachen Tönen, feine Linie außen und an den Falten ---- */
  var g = null, cv = null, pr = null, U = {}, nI = 0, Q = { st: 0 }, BM = new Float32Array(192);
  var LK = { dpr: 3, haut: [245, 223, 192], schatten: [199, 161, 157], tief: [187, 149, 148], linie: [84, 52, 56], nagel: [255, 232, 218], kante: 0.36, weich: 0.020, ol: 0.6, slim: 0.010, licht: [-0.30, -0.35, 0.89], amb: 0.05, lit: 0.28, sx: 0.127, sy: -0.096, sa: 0.40, sw: 0.04, sf: 2.2, y0: -1.50, y1: -0.98, yk: 0.02, ymin: -1.74, falte: 0.8, rand: 1, ra: -0.30, rb: -0.08, dn: 1, durch: 0, dd: 0.45, da: -0.17, db: -0.07, du: 1.0, dk: 1, dl: 1.7, df: 0.7, dz: 0.002, dt: 0.12 };
  /* Hände in Notenfarbe (28.12., Marvin 22.12.: „leicht in den notenfarben angescheint“, 25.12.: „glänzen noch zu sehr“): Standard seit 29.12. leicht (Marvins Karte „A leicht, live schalten“), ?handfarbe=2 kräftig wie im Vorbildvideo.
     Rückfall ?handfarbe=0: die Hand ist Bildpunkt für Bildpunkt wie vorher. Matt heißt: nur Farbe, kein Weiß und keine Glanzpunkte. Je Stärke für warme Notenfarben und (k) für kalte:
     h Haut, s Schattentöne, l Linie, r Farbsaum an den Handrändern, f Schein an den spielenden Fingern. Kalte Farben mischen sich über Flieder in die Haut (nur der Saum ist reines Blau), sonst wirkt sie grau und die Finger wie blaue Handschuhe */
  var NF = [null,
    { w: { h: 0.20, s: 0.20, l: 0.30, r: 0.55, f: 0.42 }, k: { h: 0.17, s: 0.22, l: 0.40, r: 0.65, f: 0.46 } },
    { w: { h: 0.42, s: 0.46, l: 0.45, r: 0.80, f: 0.58 }, k: { h: 0.32, s: 0.42, l: 0.55, r: 0.85, f: 0.60 } }], nfS = 1;
  /* Farben und Stärken je Notenfarbe c, stufenlos zwischen warm und kalt (Themenwechsel blenden über, ein harter Schalter gäbe einen Farbsprung). Grün mischt sich über Gold und halb so stark, sonst wird die Haut kränklich */
  function nfW(c) {
    var q = NF[nfS], k = Math.max(0, Math.min(1, (c[2] - c[0]) / 90 + 0.5)), gr = Math.max(0, Math.min(1, (c[1] - Math.max(c[0], c[2])) / 60)), o = {}, n;
    for (n in q.w) o[n] = q.w[n] + (q.k[n] - q.w[n]) * k; o.h *= 1 - 0.45 * gr; o.s *= 1 - 0.35 * gr;
    var hc = mixF(mixF(c, [226, 150, 246], 0.60 * k * (1 - gr)), [250, 214, 120], 0.55 * gr);
    o.haut = mixF(LK.haut, hc, o.h); o.nagel = mixF(LK.nagel, hc, o.h * 0.8); var t = mixF(hc, [40 + 30 * k, 12 + 8 * k, 40 + 50 * k], 0.22);
    o.schatten = mixF(LK.schatten, t, o.s); o.tief = mixF(LK.tief, t, o.s); o.linie = mixF(LK.linie, mixF(c, [30, 8, 26], 0.55), o.l); o.licht = mixF(c, [255, 255, 255], 0.22); return o;
  }
  function mixF(a, b, t) { return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t]; }
  /* Schlagschatten (26.12., Vorbild in weißen Tasten gemessen): weich (Rand 0,15 bis 0,2 Tasten), am Handrücken 0,37 rechts und 0,28 hoch, 34 % dunkler, im Sprung löst er sich auf rund das Vierfache.
     sw: Radius des Weichzeichners in Handeinheiten (0 = harter Schatten wie bis 6.6.54, auch ?schatten=hart), sf: so viel höher steht die ganze Hand im Flug.
     Handgelenk: deckend bis y1, bei hoch liegender Hand bis zur Tastenunterkante (yk darunter), dann Verlauf über y1 - y0. ymin: dort endet das Netz */
  /* Handrand beim untergesetzten Daumen (27.12., Runde 8): Das Netz ist mit weit abgespreiztem Daumen gebunden (Mittelhandknochen 73 Grad nach außen). Setzt der Daumen unter (bis 85 Grad Drehung
     um das Sattelgelenk, das innerhalb der Handfläche liegt), zieht er die Haut zwischen Daumen und Zeigefinger mit nach innen (Punkte am Rand hängen zu rund 45 % am Daumen: Kerbe),
     und die Außenseite seines Ballens schwenkt unter dem Handrücken nach außen (Beule). UT (0..1, aus der Daumenrichtung, LK.ra bis LK.rb: ab -0,30 beginnt es, ab -0,08 gilt es ganz;
     die Ruhelage -0,40 bleibt unberührt, mit -0,25 bis 0 stand die Beule beim Hervorkommen noch ein Bild lang) blendet deshalb zwei Dinge ein:
     Haut, die nur zum Teil am Daumen hängt, bleibt am Handrücken (gebundene Lage, höchstens bis zur Randlinie), und kein Punkt des Daumens steht über die Randlinie hinaus.
     Randlinie: Gerade vom Ansatz des Zeigefingers zum Handgelenk in der Handebene. RD misst in Blickrichtung, wie weit ein Punkt über ihr hinaussteht (größer 0 = außen). Alle zurückgeschobenen Punkte
     liegen damit von oben gesehen genau auf der Linie, auch bei gekippter und gerollter Hand (eine feste, schräge Wand zeigte von oben ihre Innenseite: dunkle Fransen am Rand). LK.rand 0 = aus (Stand bis Runde 7).
     Die Umrisslinie schiebt Punkte, die an der Randlinie liegen (kc), gerade nach außen statt entlang ihrer mitgedrehten Normale, sonst franst die Linie dort aus */
  var VS = '#version 300 es\nin vec3 p;in vec3 n;in vec3 q;in vec4 b;in vec4 w;uniform vec4 B[48];uniform mat3 V;uniform vec4 S;uniform vec2 T;uniform float O,M,Z,HF,UT;uniform vec3 D;uniform float ZK;out vec3 vn,vq,vr;out float vh,vf,vx;' +
    'float RD(vec3 a){vec2 c=a.xy-vec2(V[0].z,V[1].z)*(a.z/V[2].z);return -.535-.06*(clamp(c.y,-1.15,-.15)+.15)-c.x;}' +
    'void main(){vec3 r=vec3(0.),m=vec3(0.);float pb=0.,tb=0.;vec4 P=vec4(p,1.);P.x=.12+(P.x-.12)*(1.+mix(1.05*smoothstep(-.90,-1.36,P.y),.42*smoothstep(-.75,-1.50,P.y),smoothstep(-.1,.3,P.x)));for(int i=0;i<4;i++){float k=b[i],e=w[i];int a=int(k+.5)*3;if(a==0)pb+=e;else if(a<12)tb+=e;r+=e*vec3(dot(B[a],P),dot(B[a+1],P),dot(B[a+2],P));m+=e*vec3(dot(B[a].xyz,n),dot(B[a+1].xyz,n),dot(B[a+2].xyz,n));}' +
    'float ub=UT*step(.001,tb);if(ub>0.){float h=ub*(1.-smoothstep(.45,.85,tb));vec3 t=P.xyz;t.x+=max(0.,RD(t));r=mix(r,t,h);m=mix(m,n,h);}' +
    'm=normalize(m);float fb=max(0.,1.-pb-tb);r-=m*(Z*(1.-pb)-tb*(.014+.020*smoothstep(1.7,.7,q.x))-(.004-.004*smoothstep(.8,2.7,q.x))*fb);r.x-=pb*.05*(r.x-.12)*smoothstep(-.1,-.6,r.y);float kc=0.;if(ub>0.){float e=RD(r),gg=ub*smoothstep(0.,.08,tb)*smoothstep(.10,-.15,r.y);kc=gg*smoothstep(-.04,0.,e);r.x+=gg*max(0.,e);}vr=r;r=V*r;vh=r.y/.94;vx=r.x;m=V*m;vec2 nd=mix(m.xy,-vec2(V[0].x,V[0].y),kc);' +
    'vec2 e=r.xy;if(D.z>0.)e+=D.xy*(min(1.15,max(0.,r.z-ZK))+HF);vec2 c=e*S.xy+S.zw;c+=normalize(nd+1e-5)*O*T*smoothstep(-.2,.35,length(nd));c.x*=M;vn=m;vq=q;vf=floor((b.x-.5)/3.);gl_Position=vec4(c,D.z>0.?0.:-r.z*.18+(O>0.?.010:0.),1.);}';
  var FS = '#version 300 es\nprecision highp float;in vec3 vn,vq,vr;in float vh,vf,vx;uniform float O;uniform vec4 NR;uniform vec3 D,C0,C1,C2,CL,NC,L,N;uniform vec4 X;uniform vec2 F;uniform vec3 E[5];uniform vec4 A;uniform vec2 KN[4];uniform vec2 R;uniform vec4 NF;out vec4 o;' +
    'float ln(float d,float w){float a=fwidth(d);return 1.-smoothstep(w,w+a*1.2,abs(d));}' +
    'void main(){float a=smoothstep(F.x,F.y,vh);if(a<.004)discard;if(NR.w>0.&&D.z<=0.&&vf>=0.&&vf<.5){a*=1.-NR.w*smoothstep(-.05,.05,vx-NR.x-(vh*.94-NR.y)*NR.z)*smoothstep(-.02,.08,vh*.94-NR.y)*smoothstep(1.,1.4,vq.x);if(a<.004)discard;}if(D.z>0.){o=vec4(.10,.03,.09,1.)*D.z*a;return;}if(O>0.){o=vec4(CL*a,a);return;}' +
    'vec3 n=normalize(vn);float d=dot(n,L)+(vf>=0.&&vf<.5?.24*smoothstep(.2,1.,vq.x):0.);vec2 kq=vr.xy-KN[3]-vec2(.04,.02);d-=.30*exp(-dot(kq,kq)*22.);float fw=fwidth(d)+X.y;float s1=smoothstep(X.x-fw,X.x+fw,d),s2=smoothstep(X.x-.42-fw,X.x-.42+fw,d);vec3 c=mix(mix(C2,C1,s2),C0,s1);' +
    'float u=vq.x,x=vq.y,t=vq.z;if(t>-.1&&vf>=0.){float b=1.-x*x;' +
    /* Falten der Fingergelenke: kurze Striche */
    'float k=max(ln(u-1.+.05*b,.012)*smoothstep(.62,.30,abs(x)),ln(u-1.13-.04*b,.010)*smoothstep(.45,.15,abs(x+.1)));k=max(k,.7*ln(u-2.+.05*b,.010)*smoothstep(.5,.2,abs(x)));c=mix(c,CL,X.w*(vf<.5?.62:.30)*k);' +
    'vec2 nq=vec2(x/.52,(u-2.50)/.33);float nd=pow(pow(abs(nq.x),2.6)+pow(abs(nq.y),2.6),.385),na=fwidth(nd);if(t>.12){c=mix(c,NC*mix(vec3(.86,.78,.80),vec3(1.),s1),(1.-smoothstep(1.-na,1.,nd))*.75);c=mix(c,CL,.55*(1.-smoothstep(0.,na*1.3,abs(nd-1.))));}}' +
    /* Knöchel: kurzer Bogen je Finger */
    'for(int i=0;i<4;i++){vec2 q=vr.xy-KN[i];float l=smoothstep(.13,.02,abs(q.x));float y=q.y-.02+q.x*q.x*2.4;if(vn.z>.2)c=mix(c,CL,X.w*.60*l*(1.-smoothstep(.007*l,.007*l+fwidth(y)*1.2,abs(y)))*step(.01,l));}' +
    'float l=0.;for(int i=0;i<5;i++){vec2 q=(gl_FragCoord.xy-E[i].xy)*A.w;l+=E[i].z*(.8*exp(-dot(q,q)*3.)+.2*exp(-dot(q,q)*.4));}l=min(1.,l);c*=mix(vec3(1.),.52+.75*N,clamp(A.x+A.y*l,0.,1.));if(NF.w>0.){float rs=1.-smoothstep(.22,.62,n.z);c=mix(c,NF.rgb*(.80+.22*dot(c,vec3(.34))),clamp(NF.w*rs*(.75+.25*l)+A.z*l,0.,.9));}o=vec4(min(c,1.)*a,a);}';
  /* Weichzeichner für den Schlagschatten: der Schatten wird in eine Fläche mit einem Viertel der Kantenlänge gezeichnet und von dort mit 13 Proben übertragen */
  var VB = '#version 300 es\nvoid main(){vec2 p=vec2(float((gl_VertexID<<1)&2),float(gl_VertexID&2));gl_Position=vec4(p*2.-1.,0.,1.);}';
  var FB = '#version 300 es\nprecision highp float;uniform sampler2D t;uniform vec4 R;out vec4 o;void main(){vec2 u=gl_FragCoord.xy*R.xy;vec4 s=texture(t,u)*.10;for(int i=0;i<12;i++){float a=float(i)*.5236,f=mod(float(i),2.);s+=texture(t,u+vec2(cos(a),sin(a))*R.zw*(1.-.5*f))*(.06+.03*f);}o=s;}';
  /* Daumen scheint durch (27.12., Runde 9, nur mit ?daumen=durch, LK.durch): Liegt der Daumen unter der Hand, wird sein verdeckter Teil ab dem Grundgelenk (u ab LK.du) nach Hand und Umrisslinie
     noch einmal gezeichnet, und zwar nur dort, wo er hinter der Hand liegt (Tiefenprüfung GREATER): Hautfarbe zum Schattenton gemischt (LK.df), feine Linie am Rand (aus der Blickrichtung der Fläche,
     LK.dk CSS-Pixel breit), Nagel und Falten wie sonst, Deckkraft LK.dd (?dd=0.35). Erster Durchgang ohne Farbe legt je Bildpunkt genau eine Schicht fest, der zweite malt sie (EQUAL), damit sich
     der gebeugte Daumen nicht doppelt überblendet. Gezeichnet werden nur die Dreiecke des Daumens (eigene Liste hinter den Dreiecken der Hand, nD Stück).
     Stärke: gd in paint, 0 solange die Kuppe frei neben dem Zeigefinger steht (Maß v wie in lauf.js: Abstand zur Mittellinie des Zeigefingers, LK.da bis LK.db: ab -0,17 beginnt es, ab -0,07 gilt es ganz;
     -0,17 ist die Grenze, ab der lauf.js und daumen.js den Daumen verdeckt nennen: solange sie ihn sichtbar nennen, ändert sich kein Bildpunkt. Mit -0,38 bis -0,20 zeichnete es im Minutenwalzer 30,0 s eine Linie am sichtbaren, eng anliegenden Daumen), dann wird nichts gezeichnet.
     Ohne Schalter bleiben beide Shader Zeichen für Zeichen wie vorher (VSD und FSD entstehen erst in init) */
  var nD = 0, nW = 0, GM = 'if(GP.x>-5.&&(vf<0.||vf>=.5))discard;float gm=smoothstep(GP.x,GP.x+.5,vq.x);if(gm<.01)discard;';
  function durchS(v, f) { function er(t, a, b) { if (t.indexOf(a) < 0) throw new Error('KTHand3d durch: ' + a); return t.replace(a, b); }
    return [er(er(v, 'uniform float ZK;', 'uniform float ZK,GZ;'), '(O>0.?.010:0.)', '(O>0.?.010:0.)-GZ'),
      er(er(er(er(er(er(f, 'if(NF.w>0.)', 'if(NF.w>0.&&GD<=0.)'), 'uniform vec2 R;', 'uniform vec2 R;uniform float GD;uniform vec3 GP;'), 'if(O>0.){o=vec4(CL*a,a);return;}', 'if(O>0.){if(GD>0.){' + GM + 'a*=gm*gm*min(1.,GD*GP.y)*smoothstep(-.75,-.45,normalize(vn).z);}o=vec4(CL*a,a);return;}'),
        'vec3 c=mix(mix(C2,C1,s2),C0,s1);', 'if(GD>0.){s1=1.-GP.z;s2=1.;}vec3 c=mix(mix(C2,C1,s2),C0,s1);'), 'if(vn.z>.2)c=mix(', 'if(vn.z>.2&&GD<=0.)c=mix('),
        'o=vec4(min(c,1.)*a,a);}', 'if(GD>0.){' + GM + 'float ga=gm*GD;o=vec4(min(c,1.)*ga,ga);return;}o=vec4(min(c,1.)*a,a);}')]; }
  var pb = null, fb = null, ft = null, fs = [0, 0], UB = {};
  function sh(t, s) { var o = g.createShader(t); g.shaderSource(o, s); g.compileShader(o); if (!g.getShaderParameter(o, g.COMPILE_STATUS) && !g.isContextLost()) throw new Error('KTHand3d ' + g.getShaderInfoLog(o)); return o; }
  function init(buf) {
    /* Android nimmt der App im Hintergrund den Grafikspeicher weg: beim Zurückkommen alles neu anlegen, sonst bliebe die Ersatzhand stehen */
    if (!cv) { cv = document.createElement('canvas'); cv.width = cv.height = 512; cv.addEventListener('webglcontextlost', function (e) { e.preventDefault(); g = null; }); cv.addEventListener('webglcontextrestored', function () { try { init(buf); if (Q.da) Q.da(); } catch (e) { Q.st = -1; Q.err = String(e); } }); }
    g = cv.getContext('webgl2', { alpha: true, antialias: true, premultipliedAlpha: true, depth: true, preserveDrawingBuffer: false }); if (!g) throw new Error('KTHand3d ohne WebGL2');
    /* geht das Zeichenprogramm mit durchscheinendem Daumen auf einem Gerät nicht, zeichnet die Hand ohne ihn weiter (Q.durchErr nennt den Grund) */
    var mk = function (sd) { var p = g.createProgram(); g.attachShader(p, sh(g.VERTEX_SHADER, sd[0])); g.attachShader(p, sh(g.FRAGMENT_SHADER, sd[1])); g.linkProgram(p); if (!g.getProgramParameter(p, g.LINK_STATUS)) throw new Error('KTHand3d Link ' + g.getProgramInfoLog(p)); return p; };
    try { pr = mk(LK.durch ? durchS(VS, FS) : [VS, FS]); } catch (e) { if (!LK.durch) throw e; LK.durch = 0; Q.durchErr = String(e); pr = mk([VS, FS]); }
    /* geht der Weichzeichner auf einem Gerät nicht, bleibt der harte Schatten */
    pb = null; fs = [0, 0]; try { var b2 = g.createProgram(); g.attachShader(b2, sh(g.VERTEX_SHADER, VB)); g.attachShader(b2, sh(g.FRAGMENT_SHADER, FB)); g.linkProgram(b2); if (g.getProgramParameter(b2, g.LINK_STATUS)) { pb = b2; UB.t = g.getUniformLocation(pb, 't'); UB.R = g.getUniformLocation(pb, 'R'); fb = g.createFramebuffer(); ft = g.createTexture(); } } catch (e) { pb = null; }
    g.useProgram(pr);
    ['B', 'V', 'S', 'T', 'O', 'M', 'Z', 'HF', 'UT', 'D', 'ZK', 'C0', 'C1', 'C2', 'CL', 'NC', 'L', 'N', 'X', 'F', 'E', 'A', 'KN', 'NR', 'NF'].concat(LK.durch ? ['GD', 'GP', 'GZ'] : []).forEach(function (k) { U[k] = g.getUniformLocation(pr, k); });
    var h = new DataView(buf), nv = h.getUint32(4, true), o = 16; nI = h.getUint32(8, true);
    function at(n, k, ty, norm, st, off) { var l = g.getAttribLocation(pr, n); g.enableVertexAttribArray(l); g.vertexAttribPointer(l, k, ty, norm, st, off); }
    var pq = new Int16Array(buf.slice(o, o + nv * 12)), fl = new Float32Array(nv * 6); for (var i = 0; i < pq.length; i++) fl[i] = pq[i] / 8000;
    g.bindBuffer(g.ARRAY_BUFFER, g.createBuffer()); g.bufferData(g.ARRAY_BUFFER, fl, g.STATIC_DRAW); at('p', 3, g.FLOAT, false, 24, 0); at('q', 3, g.FLOAT, false, 24, 12);
    g.bindBuffer(g.ARRAY_BUFFER, g.createBuffer()); g.bufferData(g.ARRAY_BUFFER, buf.slice(o + nv * 12, o + nv * 24), g.STATIC_DRAW); at('n', 3, g.BYTE, true, 4, 0); at('b', 4, g.UNSIGNED_BYTE, false, 4, nv * 4); at('w', 4, g.UNSIGNED_BYTE, true, 4, nv * 8);
    var ix = buf.slice(o + nv * 24, o + nv * 24 + nI * 2); nD = 0;
    if (LK.durch) { var bi = new Uint8Array(buf, o + nv * 16, nv * 4), wi = new Uint8Array(buf, o + nv * 20, nv * 4), ia = new Uint16Array(ix), ib = new Uint16Array(nI * 3), dm = function (v) { var k = bi[v * 4]; return k >= 1 && k <= 3; },
        dw = function (v) { for (var j = 0, e = 0; j < 4; j++) if (bi[v * 4 + j] >= 1 && bi[v * 4 + j] <= 3) e += wi[v * 4 + j]; return e > 38; }; ib.set(ia); nW = 0;
      for (i = 0; i < nI; i += 3) if (dm(ia[i]) && dm(ia[i + 1]) && dm(ia[i + 2])) { ib[nI + nD] = ia[i]; ib[nI + nD + 1] = ia[i + 1]; ib[nI + nD + 2] = ia[i + 2]; nD += 3; }
      /* weite Liste: jedes Dreieck, an dem der Daumen mit mindestens 15 % hängt (Ballen, Haut zum Zeigefinger), für Schritt 3 */
      for (i = 0; i < nI; i += 3) if (dw(ia[i]) || dw(ia[i + 1]) || dw(ia[i + 2])) { ib[nI + nD + nW] = ia[i]; ib[nI + nD + nW + 1] = ia[i + 1]; ib[nI + nD + nW + 2] = ia[i + 2]; nW += 3; } ix = ib.subarray(0, nI + nD + nW); }
    g.bindBuffer(g.ELEMENT_ARRAY_BUFFER, g.createBuffer()); g.bufferData(g.ELEMENT_ARRAY_BUFFER, ix, g.STATIC_DRAW); g.enable(g.CULL_FACE);
  }
  function start() { if (Q.st) return; Q.st = 1; fetch('ref/hand-3d.bin').then(function (r) { if (!r.ok) throw new Error('hand-3d ' + r.status); return r.arrayBuffer(); }).then(function (b) { init(b); Q.st = 2; if (Q.da) Q.da(); }).catch(function (e) { Q.st = -1; Q.err = String(e); console.error(Q.err); }); }
  /* wie weit die Daumenkuppe unter der Hand liegt, 0..1: v = Abstand zur Mittellinie des Zeigefingers (negativ = frei daneben, Ruhe rund -0,47; ab -0,17 verdeckt ihn der Finger) oder so weit jenseits seiner Linie.
     Rückgabe: Stärke und die Linie des Zeigefingers in der Bildebene (Knöchel x, y, Steigung). Mit der Linie blendet der Grundshader (NR) Daumenreste aus, die jenseits des Zeigefingers zwischen den Fingern
     hervorschauen (Nagelreste, LK.dn 0 = aus): nur oberhalb des Knöchels, nur ab dem Grundgelenk, nur solange der Daumen untergesetzt ist, nicht mit ?daumen=durch (dort gehört der Rest zum Schemen) */
  function durchG(h) { var J = joints(h).J, d = J[0][3], q = J[1], nah = 9, i, x, y, t;
    for (i = 0; i < 3; i++) { x = q[i + 1][0] - q[i][0]; y = q[i + 1][1] - q[i][1]; t = Math.max(0, Math.min(1, ((d[0] - q[i][0]) * x + (d[1] - q[i][1]) * y) / (x * x + y * y))); nah = Math.min(nah, Math.hypot(d[0] - q[i][0] - t * x, d[1] - q[i][1] - t * y)); }
    var sl = (q[3][0] - q[0][0]) / (q[3][1] - q[0][1]), v = Math.max(d[0] - (q[0][0] + (d[1] - q[0][1]) * sl), -nah), s = Math.max(0, Math.min(1, (v - LK.da) / (LK.db - LK.da))); return [s * s * (3 - 2 * s), q[0][0], q[0][1], sl, v]; }
  /* Runde 10 (27.12.): Der Schemen kommt und geht weich über die Zeit (LK.dt Sekunden, 0 = wie vorher), statt in zwei Bildern aufzublitzen. Nur mit ?daumen=durch: die Stärke ist das Mittel aus fünf Zeitpunkten
     (jetzt, je LK.dt / 4 und LK.dt / 2 davor und danach), sie hängt also weiter nur an der Zeit (Springen und Wiederholen geben dasselbe Bild). Liegt der Daumen klar frei neben der Hand (0,25 vor der Blende),
     wird nichts zusätzlich gerechnet und nichts gezeichnet. Die Zusatzrechnung lässt Neigung und Daumengrenze so zurück, wie sie nach dem einen Aufruf stehen. */
  function handD(P, i) {
    var o = hand(P, i); if (!LK.durch || !(LK.dt > 0) || !i || i.t == null) return o;
    var a = durchG(o); if (a[4] < LK.da - 0.25) return o;
    var c0 = CT, s0 = ST, y0 = YMAX[0], d0 = DMU, z = a[0], n, j = {}, k; for (k in i) j[k] = i[k];
    for (n = -2; n <= 2; n++) if (n) { j.t = i.t + n * LK.dt / 4; z += durchG(hand(P, j))[0]; }
    CT = c0; ST = s0; YMAX[0] = y0; DMU = d0; o.dgz = z / 5; return o;
  }
  function f3(u, c) { g.uniform3f(u, c[0] / 255, c[1] / 255, c[2] / 255); }
  function paint(cx, L, dpr) {
    if (!L.length || !g || g.isContextLost()) return false; dpr = Math.min(dpr, LK.dpr); var K0 = 0; L.forEach(function (h) { K0 = Math.max(K0, h.k * dpr); });
    var fl = Math.sqrt(1.8e6 / (L.length * K0 * K0 * 4.6 * 4.4)); if (fl < 1) { dpr *= fl; K0 *= fl; }   /* höchstens 1,8 Millionen Punkte: Handy bleibt voll scharf, ein Tablet braucht keine 200 MB */
    var mw = Math.ceil(K0 * 4.6 / 16) * 16, mh = Math.ceil(K0 * 4.4 / 16) * 16; if (cv.width < mw * L.length || cv.height < mh) { cv.width = mw * L.length; cv.height = mh; } var H = cv.height;
    var sw = LK.sw > 0 && pb ? 1 : 0; g.disable(g.SCISSOR_TEST); g.clearColor(0, 0, 0, 0);
    if (sw) { var tw = cv.width >> 2, th = cv.height >> 2; g.bindTexture(g.TEXTURE_2D, ft); g.bindFramebuffer(g.FRAMEBUFFER, fb);
      if (fs[0] !== tw || fs[1] !== th) { g.texImage2D(g.TEXTURE_2D, 0, g.RGBA8, tw, th, 0, g.RGBA, g.UNSIGNED_BYTE, null); g.texParameteri(g.TEXTURE_2D, g.TEXTURE_MIN_FILTER, g.LINEAR); g.texParameteri(g.TEXTURE_2D, g.TEXTURE_MAG_FILTER, g.LINEAR); g.texParameteri(g.TEXTURE_2D, g.TEXTURE_WRAP_S, g.CLAMP_TO_EDGE); g.texParameteri(g.TEXTURE_2D, g.TEXTURE_WRAP_T, g.CLAMP_TO_EDGE);
        g.framebufferTexture2D(g.FRAMEBUFFER, g.COLOR_ATTACHMENT0, g.TEXTURE_2D, ft, 0); fs = [tw, th]; if (g.checkFramebufferStatus(g.FRAMEBUFFER) !== g.FRAMEBUFFER_COMPLETE) { pb = null; sw = 0; } }
      if (sw) g.clear(g.COLOR_BUFFER_BIT); g.bindFramebuffer(g.FRAMEBUFFER, null); }
    g.clear(g.COLOR_BUFFER_BIT | g.DEPTH_BUFFER_BIT); g.enable(g.SCISSOR_TEST);
    f3(U.C0, LK.haut); f3(U.C1, LK.schatten); f3(U.C2, LK.tief); f3(U.CL, LK.linie); f3(U.NC, LK.nagel); g.uniform4f(U.X, LK.kante, LK.weich, 0, LK.falte); g.uniform1f(U.Z, LK.slim);
    var kn = []; for (var f = 1; f < 5; f++) kn.push(J0[f][0][0], J0[f][0][1]); g.uniform2fv(U.KN, kn);
    L.forEach(function (h, i) {
      var k = h.k * dpr, ox = mw * 0.5, oy = mh * 0.44, T = bones(h.P, BM), V = mul(rz(-(h.rot || 0)), mul(rx(h.tilt), ry(h.roll || 0))), mr = h.mir ? -1 : 1, l = LK.licht, c = h.col || [255, 255, 255], ll = [], zk = 0, vt = T.map(function (t) { return mv(V, t); });
      for (f = 1; f < 5; f++) zk = Math.min(zk, vt[f][2]);
      h.tips = vt.map(function (t) { return [ox + mr * t[0] * k, oy - t[1] * k]; }); for (f = 0; f < 5; f++) ll.push(mw * i + h.tips[f][0], mh - h.tips[f][1], h.fx ? h.gl[f] || 0 : 0);
      g.viewport(mw * i, 0, mw, mh); g.scissor(mw * i, 0, mw, mh); g.uniform4fv(U.B, BM); g.uniformMatrix3fv(U.V, false, [V[0], V[3], V[6], V[1], V[4], V[7], V[2], V[5], V[8]]);
      g.uniform4f(U.S, 2 * k / mw, 2 * k / mh, mr * (2 * ox / mw - 1), 1 - 2 * oy / mh); g.uniform2f(U.T, 2 * dpr / mw, 2 * dpr / mh); g.uniform1f(U.M, mr); l = mv(mul(V, tr(mul(rz(-(h.rot || 0)), rx(h.tilt)))), [mr * l[0], l[1], l[2]]); g.uniform3f(U.L, l[0], l[1], l[2]);   /* Licht rollt mit der Hand mit, sonst springt die Schattenkante über den Handrücken */
      f3(U.N, c); g.uniform3fv(U.E, ll); var nf = h.fx && nfS ? nfW(c) : null; if (nf) { f3(U.C0, nf.haut); f3(U.C1, nf.schatten); f3(U.C2, nf.tief); f3(U.CL, nf.linie); f3(U.NC, nf.nagel); g.uniform4f(U.NF, nf.licht[0] / 255, nf.licht[1] / 255, nf.licht[2] / 255, nf.r); }
      else if (nfS) { f3(U.C0, LK.haut); f3(U.C1, LK.schatten); f3(U.C2, LK.tief); f3(U.CL, LK.linie); f3(U.NC, LK.nagel); g.uniform4f(U.NF, 0, 0, 0, 0); }
      g.uniform4f(U.A, h.fx && !nf ? LK.amb : 0, h.fx && !nf ? LK.lit : 0, nf ? nf.f : 0, 1 / (k * 0.62)); g.uniform1f(U.ZK, zk); var ut = Math.max(0, Math.min(1, (h.P[0].yaw - LK.ra) / (LK.rb - LK.ra))); g.uniform1f(U.UT, LK.rand * ut * ut * (3 - 2 * ut));
      var dg = LK.durch || LK.dn ? durchG(h) : [0, 0, 0, 0]; g.uniform4f(U.NR, dg[1], dg[2], dg[3], LK.durch ? 0 : LK.dn * dg[0]);   /* Daumenreste jenseits des Zeigefingers blenden aus, solange der Daumen untergesetzt ist (nicht mit ?daumen=durch) */
      var vl = LK.y1 - LK.y0, yb = h.kb == null ? LK.y1 : Math.max(LK.ymin + vl, Math.min(LK.y1, -(h.kb - h.y) / h.k / 0.94 - LK.yk)); g.uniform2f(U.F, yb - vl, yb); g.frontFace(h.mir ? g.CW : g.CCW);
      var fg = h.flug || 0; g.disable(g.DEPTH_TEST); g.enable(g.BLEND); g.blendEquation(g.MAX); g.blendFunc(g.ONE, g.ONE); g.cullFace(g.BACK); g.uniform1f(U.O, 0);
      if (sw) { g.uniform1f(U.HF, LK.sf * fg); g.uniform3f(U.D, mr * LK.sx * (1 + 0.6 * fg), -LK.sy * (1 + 0.9 * fg), LK.sa);
        g.bindFramebuffer(g.FRAMEBUFFER, fb); g.viewport(mw * i >> 2, 0, mw >> 2, mh >> 2); g.scissor(mw * i >> 2, 0, mw >> 2, mh >> 2); g.drawElements(g.TRIANGLES, nI, g.UNSIGNED_SHORT, 0);
        g.bindFramebuffer(g.FRAMEBUFFER, null); g.viewport(mw * i, 0, mw, mh); g.scissor(mw * i, 0, mw, mh); g.blendEquation(g.FUNC_ADD); g.blendFunc(g.ONE, g.ONE_MINUS_SRC_ALPHA);
        var rr = LK.sw * k / 4 * (1 + 0.6 * fg); g.useProgram(pb); g.disable(g.CULL_FACE); g.uniform1i(UB.t, 0); g.uniform4f(UB.R, 1 / cv.width, 1 / cv.height, rr / fs[0], rr / fs[1]); g.drawArrays(g.TRIANGLES, 0, 3); g.enable(g.CULL_FACE); g.useProgram(pr);
      } else { g.uniform1f(U.HF, 0); g.uniform3f(U.D, mr * 0.21 * (1 + 0.9 * fg), 0.20 * (1 + 0.6 * fg), 0.24); g.drawElements(g.TRIANGLES, nI, g.UNSIGNED_SHORT, 0); g.blendEquation(g.FUNC_ADD); g.blendFunc(g.ONE, g.ONE_MINUS_SRC_ALPHA); }
      g.enable(g.DEPTH_TEST); g.uniform3f(U.D, 0, 0, 0); g.drawElements(g.TRIANGLES, nI, g.UNSIGNED_SHORT, 0);
      g.cullFace(g.FRONT); g.uniform1f(U.O, LK.ol); g.drawElements(g.TRIANGLES, nI, g.UNSIGNED_SHORT, 0);
      if (LK.durch && nD) { var gd = LK.dd * (h.dgz != null ? h.dgz : dg[0]), io = nI * 2; h.gd = gd; if (gd > 0.004) { g.uniform1f(U.GD, gd); g.uniform3f(U.GP, LK.du, LK.dl, LK.df);
        /* 1 merken: Daumen von vorn, nur wo er hinter der Hand liegt, ohne Farbe; 2 füllen: genau diese Schicht */
        g.cullFace(g.BACK); g.uniform1f(U.O, 0); g.uniform1f(U.GZ, LK.dz); g.depthFunc(g.GREATER); g.colorMask(false, false, false, false); g.drawElements(g.TRIANGLES, nD, g.UNSIGNED_SHORT, io);
        g.colorMask(true, true, true, true); g.depthFunc(g.EQUAL); g.drawElements(g.TRIANGLES, nD, g.UNSIGNED_SHORT, io);
        /* 3 alle Bildpunkte des Daumens (auch Ballen und sichtbarer Teil, deshalb ohne die Blende ab LK.du) weit nach hinten stellen, 4 Umrisslinie (Rückseiten, nach außen geschoben): bleibt nur neben dem Daumen und hinter der Hand stehen */
        g.colorMask(false, false, false, false); g.depthFunc(g.ALWAYS); g.uniform1f(U.GZ, -0.7); g.uniform3f(U.GP, -9, LK.dl, LK.df); g.drawElements(g.TRIANGLES, nW, g.UNSIGNED_SHORT, io + nD * 2);
        g.uniform3f(U.GP, LK.du, LK.dl, LK.df); g.colorMask(true, true, true, true); g.depthFunc(g.GREATER); g.depthMask(false); g.cullFace(g.FRONT); g.uniform1f(U.O, LK.ol * LK.dk); g.uniform1f(U.GZ, LK.dz); g.drawElements(g.TRIANGLES, nD, g.UNSIGNED_SHORT, io);
        g.depthMask(true); g.depthFunc(g.LESS); g.uniform1f(U.GD, 0); g.uniform1f(U.GZ, 0); } }
      h.tips = h.tips.map(function (t) { return [h.x + (t[0] - ox) / dpr, h.y + (t[1] - oy) / dpr]; }); h.bx = h.x - ox / dpr; h.by = h.y - oy / dpr;
    });
    L.forEach(function (h, i) { cx.globalAlpha = h.alpha == null ? 1 : h.alpha; cx.drawImage(cv, mw * i, H - mh, mw, mh, h.bx, h.by, mw / dpr, mh / dpr); }); cx.globalAlpha = 1; return true;
  }
  root.KTHand3d = { start: start, ready: function () { return Q.st === 2 && !!g && !g.isContextLost(); }, Q: Q, HP: HP, LK: LK, K: K, J0: J0, SEG: SEG, YAW0: YAW0, plan: plan, planG: planG, tipAt: tipAt, solve: solve, hand: handD, pose: pose, paint: paint, joints: joints, reach: reach, canvas: function () { return cv; } };
  /* Seit 25.12. für alle an (Marvin per Karte 23:51 Berlin: „Ja, live schalten“). Rückfall auf die gemalte Hand für einen Aufruf: ?hand=alt.
     Ohne die räumliche Zeichnung (WebGL2) greift die Ersatzhand wie bisher. Der Rechenstrang bekommt dieselbe Wahl über seine Adresse */
  if (root.location && /[?&]schatten=hart\b/.test(root.location.search)) LK.sw = 0;
  if (root.location) { var mnf = /[?&]handfarbe=([012])\b/.exec(root.location.search); if (mnf) nfS = +mnf[1]; }
  /* Der verdeckte Daumen scheint durch die Hand. Standard seit 27.12.: an, Deckkraft 0,6 (Marvins Wahl am Film und Karte „Scheint durch, live schalten“), &dd=0.35 stellt die Deckkraft, Rückfall ?daumen=weg */
  if (root.location && !/[?&]daumen=weg\b/.test(root.location.search)) { LK.durch = 1; LK.dd = 0.6; var mdd = /[?&]dd=([0-9.]+)/.exec(root.location.search); if (mdd) LK.dd = Math.max(0, Math.min(1, +mdd[1])); }
  if (!(root.location && /[?&]hand=alt\b/.test(root.location.search))) root.KTHandWeich = root.KTHand3d;
})(typeof window !== 'undefined' ? window : globalThis);
