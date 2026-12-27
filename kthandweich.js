/* KTHandWeich (22.12.2026): die gemalte Hand als weiches Netz mit Gelenken.
   Anlass (Marvin 22.12. 10:50 Berlin): „die hände sind teilweise unflüssig, springen mit den fingern, der hand hin und her … sie ‚schnallt‘ so auf anstatt entspannt auf und zu zu gehen“,
   10:51: „die finger sehen nicht so aus, als würden sie die tasten wirklich runterdrücken. die hände sollten außerdem leicht in den notenfarben angescheint werden“.
   Ursache war der harte Wechsel zwischen acht fertig gemalten Haltungen (ktrefh.js, hp22) und Federn, die der Musik hinterherliefen.
   Jetzt gibt es EIN gemaltes Bild (Blatt Q, Haltung „offen“). Es liegt auf einem Netz (tests/hand-weich/netz.py), das 15 Fingerglieder biegen: jede Haltung dazwischen gibt es wirklich.
   Der Weg der Hand wird aus allen Noten vorausgeplant und hängt nur von der Zeit im Stück ab. Planung aus kttoon.js (App-PR 79, Gelenkhand) übernommen, auf die Maße der gemalten Hand umgestellt.
   Koordinaten: x rechts (kleiner Finger), y Fingerrichtung, z zum Betrachter, Ursprung = Knöchel des Mittelfingers, 1 = U0 Bildpunkte des Blatts. */
(function (root) {
  'use strict';
  /* Gelenke im gemalten Blatt (wie in tests/hand-weich/netz.py): Daumen, Zeige-, Mittel-, Ring-, kleiner Finger */
  var PJ = [[[728, 388], [668, 318], [639, 276], [599, 233]], [[738, 250], [716, 148], [704, 106], [697, 76]], [[795, 248], [783, 136], [774, 88], [771, 51]],
    [[838, 253], [836, 156], [836, 111], [834, 73]], [[868, 258], [886, 205], [896, 172], [904, 138]]];
  var U0 = 138, TILT = -0.26, CP = [0.10, 0.12, 0.12, 0.12, 0.12];   /* TILT: Blick von hinten oben, was höher ist, steht im Bild weiter oben. CP: so stark gekrümmt ist die Hand auf dem Blatt gemalt */
  function mul(a, b) { var r = new Array(9); for (var i = 0; i < 3; i++) for (var j = 0; j < 3; j++) r[i * 3 + j] = a[i * 3] * b[j] + a[i * 3 + 1] * b[3 + j] + a[i * 3 + 2] * b[6 + j]; return r; }
  function mv(a, v) { return [a[0] * v[0] + a[1] * v[1] + a[2] * v[2], a[3] * v[0] + a[4] * v[1] + a[5] * v[2], a[6] * v[0] + a[7] * v[1] + a[8] * v[2]]; }
  function rx(t) { var c = Math.cos(t), s = Math.sin(t); return [1, 0, 0, 0, c, -s, 0, s, c]; }
  function ry(t) { var c = Math.cos(t), s = Math.sin(t); return [c, 0, s, 0, 1, 0, -s, 0, c]; }
  function rz(t) { var c = Math.cos(t), s = Math.sin(t); return [c, -s, 0, s, c, 0, 0, 0, 1]; }
  /* Winkel je Glied gegen die Handebene. c Krümmung (0 gestreckt, 1 stark gebeugt), up Heben aus dem Knöchel (negativ: drücken) */
  var A0 = [[0.24, 0.20, 0.22], [0.02, 0.12, 0.18]], AC = [[0, 0.55, 0.75], [0.25, 1.15, 1.25]], AU = [[0.55, 0.30, 0.15], [1, 0.22, 0.08]];
  function pits(f, c, up) { var t = f ? 1 : 0; return [pit(t, 0, c, up), pit(t, 1, c, up), pit(t, 2, c, up)]; }
  function pit(t, s, c, up) { return A0[t][s] + c * AC[t][s] - up * AU[t][s]; }   /* ein Winkel allein (27.12.): pin() rechnet damit, ohne je Kuppe ein Feld anzulegen. Steht hinter pits, weil bau.py ab pits übernimmt */
  /* Länge und Richtung jedes Glieds so, dass die Hand bei Krümmung CP genau das gemalte Bild ergibt */
  var J0 = PJ.map(function (q) { return [[(q[0][0] - 795) / U0, (248 - q[0][1]) / U0 / Math.cos(TILT), 0]]; });
  var SEG = PJ.map(function (q, f) { var p = pits(f, CP[f], 0), r = [];
    for (var s = 0; s < 3; s++) { var dx = (q[s + 1][0] - q[s][0]) / U0, dy = (q[s][1] - q[s + 1][1]) / U0, L = Math.hypot(dx, dy), w = 0;
      for (var k = 0; k < 30; k++) { var y = (dy - L * Math.sin(p[s]) * Math.sin(TILT)) / Math.cos(TILT); w = Math.atan2(dx, y); L = Math.hypot(dx, y) / Math.cos(p[s]); } r.push({ L: L, yaw: w }); }
    return r; });
  SEG[0].forEach(function (g) { g.L *= 1.1; });   /* Daumen eine Spur länger als gemalt, sonst erreicht er die weiße Taste nur an ihrer Vorderkante */
  /* Richtung eines Glieds: die gemalte Biegung bleibt, der Daumen beugt sich beim Krümmen zur Hand hin */
  var BIEG = [0, 0.055, 0.015, -0.03, -0.075];   /* leichte Biegung der Finger zur Handmitte, je Finger FEST: Knochen biegen sich nicht. Als sie von Winkel und Krümmung abhing, wirkten die Finger „wabbelig“ (Marvin 22.12. 13:15) */
  function yawS(f, s, q) { return q.yaw + (SEG[f][s].yaw - SEG[f][0].yaw) * (f ? 0.8 : 1) + s * BIEG[f] + (f ? 0 : (s === 1 ? 0.35 : s === 2 ? HP.dkn : 0) * (q.c - CP[0])); }
  function reach(f, c, up) { var S = SEG[f], t = f ? 1 : 0; return S[0].L * Math.cos(A0[t][0] + c * AC[t][0] - up * AU[t][0]) + S[1].L * Math.cos(A0[t][1] + c * AC[t][1] - up * AU[t][1]) + S[2].L * Math.cos(A0[t][2] + c * AC[t][2] - up * AU[t][2]); }   /* ohne Zwischenspeicher: läuft beim Planen hunderttausendfach */
  function reachD(f, c, up) { var S = SEG[f], t = f ? 1 : 0; return -AC[t][0] * S[0].L * Math.sin(A0[t][0] + c * AC[t][0] - up * AU[t][0]) - AC[t][1] * S[1].L * Math.sin(A0[t][1] + c * AC[t][1] - up * AU[t][1]) - AC[t][2] * S[2].L * Math.sin(A0[t][2] + c * AC[t][2] - up * AU[t][2]); }
  var YAW0 = [-0.60, -0.11, -0.04, 0.04, 0.16], YMIN = [-1.60, -0.66, -0.44, -0.20, -0.02], YMAX = [0.30, 0.26, 0.30, 0.46, 0.85];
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
  var HP = { u: 2.9, atm: 0.010, falt: 0.4, quer: 0.5, eng: 0.15, c0: [0.36, 0.34, 0.32, 0.34, 0.36], c1: [0.50, 0.62, 0.62, 0.62, 0.58], zug: 0.22, hoch: 0.14, rot: 0.10, arm: 0.36, tilt: TILT, lift: 0.50, back: 0.03, vor: 0.46, ab: 0.11, mit: 0.25, mitk: 0, rund: 1, fmax: 0.80, frueh: 0.012, vorab: 0.08, luft: 0.24, luftk: 1.5, frei: 0.2, nach: 0.05, dmax: 0.65, dkn: 0.9, folg: 0.85, folgn: 0.45, druck: 0.34, dip: 0.24, nick: 0.03, roll: 0.04, weich: .030, trav: .20, travm: .34, uweg: .07, umax: .25, cap: 40, hold: 0.60, gw: 20, ga: 0.10, beug: [0.30, 0.17], out: 1.0, los: 1, lam: 12000, lamY: 20000, unter: 0, unterT: 0.15, unterW: 4.2, unterH: 0.06, ueber: 0, ymu: 0, utk: 0, ukw: 0, udreh: 0, utc: 0, dmu: 0, ubz: 0, ulag: 0, uwe: 0, uwu: 0, utn: 0, uaus: 0, uauf: 0, ulT: 0, ulH: 0, ulx: 0, uldreh: 0, ulM: 0, hz: 60 };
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
    var ry = RT0.map(function (q) { return q[1] * CT * u / hr; }), YWH = ry.map(function (v) { return cl(0.55 + ry[2] - v, 0.55, 0.86); }), YBL = ry.map(function (v) { return cl(0.36 + (ry[2] - v) * 0.5, 0.32, 0.46); });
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
      var rv = function (c) { return -HP.rot + sd * HP.arm * cl((c.u - sd * u * RT0[c.f][0] - mid) / 13, -1, 1) + (c.f - 2) * 0.06; };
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
    C.forEach(function (c) { var a = K(c.s - 0.03), b = K(c.e), wg = c.wg || 0, v = -HP.rot + sd * HP.arm * cl((c.u - sd * u * RT0[c.f][0] - mid) / 13, -1, 1) + (c.f - 2) * 0.06 * (1 - wg) - (c.ub === 1 ? HP.udreh : 0); if (c.uf && HP.uldreh) v = Math.min(v, Math.max(v - HP.uldreh, -HP.ulM)); var v0 = v + (HP.weitG ? 0 : (c.f - 2) * 0.06 * wg); if (wg) v = Math.min(v + wg * HP.weit, Math.max(v, HP.weitM)); if (!r2) v0 = v; for (k = a; k <= b; k++) { var g = k * h + t0 - c.s < 0.2 ? 1 : 0.3; w[k] += g; r[k] += g * v0; if (r2) r2[k] += g * (v - v0); } });
    /* vor dem ersten und nach dem letzten Ton: Hand wartet ruhig ueber ihrer Stelle, statt die Bahn geradeaus zu verlaengern */
    var kA = K(C[0].s - 0.05), kZ = 0; C.forEach(function (c) { kZ = Math.max(kZ, K(c.e)); });
    function rand(W, A, f0, off) { var q0 = kA, q1 = kZ; while (q0 < n - 1 && !(W[q0] > 0)) q0++; while (q1 > 0 && !(W[q1] > 0)) q1--; var v0 = A[q0] / W[q0], v1 = A[q1] / W[q1]; for (k = 0; k < n; k++) { if (k < q0 - 24) A[k] = f0 * (v0 + off); else if (k > q1 + 24) A[k] = f0 * (v1 + off); } return [q0 - 24, q1 + 24]; }
    function randW(W, q, f0) { for (k = 0; k < n; k++) if (k < q[0] || k > q[1]) W[k] = f0; }
    randW(w, rand(w, r, 0.05, 0), 0.05);
    var HK = [0, 0, 0, 0], HX = [0, 0, 0, 0], HY = [0, 0, 0, 0];
    var rot = smooth(w, [r], 60000)[0], ax, ay, ao, W, res = C.map(function () { return [0, 0, 1]; });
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
        for (var j = 0; j < H.length; j++) { if (v >= gr) return v; var c = H[j], A = (c.u - x) * sd / u, b = (o - c.y * hr) / u, q = pin((ymx(c), c.f), [A * cr - b * sr, (A * sr + b * cr) / CT], 0, 0), dc = solveC(c.f, q[1], 0) - (!c.f && c.rt && HP.utc ? HP.utc : HP.c1[c.f]), ex = Math.max(0, Math.abs(q[2] * cr + q[3] * CT * sr) * u - 0.05), ey = Math.max(0, Math.abs(q[3]) * u - 0.35), w = j < M.length ? 1 : 0.5; v += w * (20 * ex * ex + 2 * ey * ey + 0.25 * dc * dc); }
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
    for (var it = 0; it < 7; it++) {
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
      if (it < 5) C.forEach(function (c) { k = K(c.s + 0.03); var q = c.rt || RT0[c.f], y = (ay[k] * hr + ao[k] - u * (-q[0] * SR[k] + q[1] * CT * CR[k])) / hr; c.y += (cl(y, c.bl ? 0.30 : c.f ? (c.mb ? 0.20 : 0.60) : 0.74, c.bl ? (c.f % 4 ? 0.46 : 0.52) : c.f ? 0.86 : 0.93) - c.y) * 0.6; });
      /* dieselbe Taste gleich noch einmal: an derselben Stelle, sonst rutscht der Finger auf ihr hin und her */
      if (it < 5) F.forEach(function (L) { for (i = 1; i < L.length; i++) if (L[i].u === L[i - 1].u && L[i].s - L[i - 1].e < 1) L[i].y = L[i - 1].y = (L[i].y + L[i - 1].y) / 2; });
      if (it === 6) break; if (it === 2 || it === 4) { for (i = 0; i < GR.length; i++) { griff(GR[i]); if (i % 6 === 5) { yield; setTilt(HP.tilt); } } continue; } if (it === 3) for (i = 0; i < C.length; i++) { drop(C[i]); if (i % 15 === 14) { yield; setTilt(HP.tilt); } }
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
    var tw = i.w == null ? t : i.w, sd = P.sd, u = i.kw * HP.u, rt = lin(P, P.R, t) + 0.010 * Math.sin(tw * 1.15 + 2 * sd), cr = Math.cos(rt), sr = Math.sin(rt), dip = lin(P, P.dip, t), ten = lin(P, P.ten, t), f, idle = 1 - ten;
    var X = lin(P, P.X, t), vx = (lin(P, P.X, t + 0.05) - lin(P, P.X, t - 0.05)) / 0.10 * sd;
    var x = i.SX(X), y = i.kt + i.kh * lin(P, P.Y, t) + i.kw * (lin(P, P.O, t) + HP.dip * dip + (0.035 + 0.035 * idle) * Math.sin(tw * 1.9 + sd)), tl = HP.tilt - HP.nick * dip;
    var rl = cl(vx * 0.010, -0.12, 0.12) + HP.roll * lin(P, P.rol, t); setTilt(tl);
    function toLocal(a, b) { a = (a - x) * sd / u; b = -(b - y) / u; return [a * cr - b * sr, (a * sr + b * cr) / CT]; }
    /* Lage der Hand zu einer anderen Zeit */
    function ort(T) { var r = lin(P, P.R, T) + 0.010 * Math.sin(tw * 1.15 + 2 * sd), co = Math.cos(r), si = Math.sin(r), dp = lin(P, P.dip, T), v = (lin(P, P.X, T + 0.05) - lin(P, P.X, T - 0.05)) / 0.10 * sd, X0 = i.SX(lin(P, P.X, T)), t2 = HP.tilt - HP.nick * dp, C2 = Math.cos(t2),
      Y0 = i.kt + i.kh * lin(P, P.Y, T) + i.kw * (lin(P, P.O, T) + HP.dip * dp + (0.035 + 0.035 * (1 - lin(P, P.ten, T))) * Math.sin(tw * 1.9 + sd));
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
        var y2 = cl(y1 + (reach(f, k, up) - reach(f, z, up) + q[3]) * CT * u / i.kh * HP.rund, Math.min(y0, c.bl ? 0.28 : 0.45), Math.max(y0, c.bl ? 0.54 : 0.93)); if (Math.abs(y2 - y1) < 0.002) break; y1 = y2; q = pin(f, nah(y1), up, ro); }
      setTilt(tl); return q; }
    for (f = 0; f < 5; f++) {
      var c = TA[f][0], d = TA[f][1], gap = TA[f][2], n1 = f > 1 ? f - 1 : -1, n2 = f > 0 && f < 4 ? f + 1 : -1, nl = Math.max(n1 > 0 ? LF[n1] : 0, n2 > 0 ? LF[n2] : 0), ne = Math.max(n1 > 0 ? E[n1] : 0, n2 > 0 ? E[n2] : 0);
      var free = 1 - E[f], up = HP.lift * (f ? 1 : 0.8) * Math.max(LF[f], HP.mit * nl * free) + free * (f ? HP.hoch * ten : 0.6 * HP.hoch * ten), eb = HP.druck * E[f] * (f ? 1 : 0.5);
      /* freie Haltung: ruhiger Bogen, liegt ueber den Tasten */
      var g = restTip(f, HP.c0[f] + 0 + HP.atm * idle * Math.sin(tw * 1.3 + f * 0.9));
      var gp = pol(f, g[0], g[1]), px = gp[0], py = gp[1], q, a = 0, b = 0; RU[f] = px;
      if (c) a = 1 - ss((t - c.e) / Math.min(0.60, Math.max(0.07, gap * 0.95))); if (c && !f && HP.uaus && c.ub) a = Math.min(a, 1 - ss((t - c.e) / HP.uaus));
      if (c && d && c.u === d.u && gap < 0.5) a = 1;   /* dieselbe Taste gleich noch einmal: der Finger hebt sich nur und bleibt über ihr */
      if (d) { var Tn = Math.min(0.60, Math.max(0.06, gap)); if (!f && HP.utn && d.ub === 1) Tn = Math.min(Tn, HP.utn); b = ss((t - d.s + HP.frueh + Tn) / Tn); }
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
    if (HP.folg) { var DY = []; for (f = 1; f < 5; f++) { var sw = 0.12, sd2 = 0; for (var g2 = 1; g2 < 5; g2++) if (g2 !== f) { var wg = cl(1.02 - fr[g2], 0, 1) * Math.pow(HP.folgn, Math.abs(f - g2) - 1); sw += wg; sd2 += wg * (O[g2].yaw - RU[g2]); } DY[f] = HP.folg * cl(fr[f], 0, 1) * sd2 / sw; } for (f = 1; f < 5; f++) O[f].yaw = cl(O[f].yaw + DY[f], YMIN[f], YMAX[f]); }
    var fw = fr.map(function (z, g) { return Math.max(z, HP.frei * (1 - E[g])); });   /* zum Ausweichen bleibt jeder Finger, der noch nicht drückt, ein wenig beweglich */
    /* freie Finger weichen gedrueckten aus */
    for (var z2 = 0; z2 < 2; z2++) for (f = 1; f < 4; f++) { var lack = HP.eng - (O[f + 1].yaw - O[f].yaw); if (lack > 0) { lack *= Math.min(1, 1.5 * Math.max(fw[f], fw[f + 1])); O[f].yaw -= lack * fw[f] / (fw[f] + fw[f + 1]); O[f + 1].yaw += lack * fw[f + 1] / (fw[f] + fw[f + 1]); } }
    /* dasselbe für die Kuppen: verschieden stark gebeugte Nachbarn kreuzten sich sonst trotz passender Winkel */
    if (HP.luft) for (z2 = 0; z2 < 2; z2++) { var tx = [0, 1, 2, 3, 4].map(function (g) { return g ? tipAt(g, O[g], 0) : null; }); for (f = 1; f < 4; f++) { var lk = HP.luft - (tx[f + 1][0] - tx[f][0]); if (lk > 0) { var fa = fw[f], fb = fw[f + 1], ds = lk * Math.min(1, HP.luftk * Math.max(fa, fb)) / (fa + fb), la = tx[f][1] - J0[f][0][1], lb = tx[f + 1][1] - J0[f + 1][0][1]; O[f].yaw -= ds * fa / Math.max(0.5, la); O[f + 1].yaw += ds * fb / Math.max(0.5, lb); } } }
    /* Daumen und Zeigefinger behalten Luft; es weicht, wer gerade frei ist */
    var ld = 0.34 - (O[1].yaw - O[0].yaw); if (ld > 0) { ld *= Math.min(1, 1.5 * Math.max(fw[0], fw[1])); O[0].yaw -= ld * fw[0] / (fw[0] + fw[1]); O[1].yaw += ld * 0.6 * fw[1] / (fw[0] + fw[1]); }
    return { P: O, pr: pr, gl: gl, x: x, y: y, k: u, rot: rt, tilt: tl, roll: rl, mir: sd < 0 };
  }
  /* i: { t, kw Tastenbreite, kt Tastenoberkante, kh Tastenlaenge, SX(u) Bildschirm-x } -> Zeichenauftrag.
     Fuenf Stellungen rund um den Zeitpunkt gewichtet gemittelt: nimmt der Bewegung jede Kante, ohne nachzuhinken */
  var GW = [[-2, 0.09], [-1, 0.24], [1, 0.24], [2, 0.09]];
  function hand(P, i) {
    var o = pose(P, i, i.t), w0 = 0.34, q = o.P; if (!HP.weich) return o;
    var s = { x: o.x * w0, y: o.y * w0, rot: o.rot * w0, tilt: o.tilt * w0, roll: o.roll * w0 }; q.forEach(function (p) { p.yaw *= w0; p.c *= w0; p.up *= w0; });
    GW.forEach(function (g) { var m = pose(P, i, i.t + g[0] * HP.weich), w = g[1]; for (var k in s) s[k] += m[k] * w; m.P.forEach(function (p, f) { q[f].yaw += p.yaw * w; q[f].c += p.c * w; q[f].up += p.up * w; }); });
    for (var k in s) o[k] = s[k]; return o;
  }
  /* ---- Zeichnen ---- */
  var Q = { st: 0 }, M = null, G = null, g = null, cv = null, pr = null, U = {}, tex = null, vb = null, D = null;
  /* Gelenke einer Haltung im Bild: Einheiten der Hand, y nach oben, z Höhe */
  function joints(o) {
    var V = mul(rz(-(o.rot || 0)), mul(rx(o.tilt == null ? HP.tilt : o.tilt), ry(o.roll || 0))), out = [], pt = [];
    for (var f = 0; f < 5; f++) { var q = o.P[f], p = pits(f, q.c, q.up), a = J0[f][0].slice(), r = [mv(V, a)];
      for (var s = 0; s < 3; s++) { var L = SEG[f][s].L, w = yawS(f, s, q), h = L * Math.cos(p[s]); a = [a[0] + h * Math.sin(w), a[1] + h * Math.cos(w), a[2] - L * Math.sin(p[s])]; r.push(mv(V, a)); }
      out.push(r); pt.push(p); }
    return { V: V, J: out, pit: pt };
  }
  /* weiche Mittellinie eines Fingers durch seine vier Gelenke: je Stützpunkt Ort, Querrichtung und Höhe. u 0 Knöchel .. 3 Kuppe */
  var NS = 24, CX = [], REST = null;
  function curve(J, C) {
    C = C || new Float64Array((NS + 1) * 5); var m = [], i, k;
    for (i = 0; i < 4; i++) { var a = J[Math.max(0, i - 1)], b = J[Math.min(3, i + 1)], n = i === 0 || i === 3 ? 1 : 2; m[i] = [(b[0] - a[0]) / n, (b[1] - a[1]) / n]; }
    for (k = 0; k <= NS; k++) { var u = k / NS * 3, s = Math.min(2, u | 0), t = u - s, t2 = t * t, t3 = t2 * t, A = J[s], B = J[s + 1], h1 = 2 * t3 - 3 * t2 + 1, h2 = t3 - 2 * t2 + t, h3 = 1 - h1, h4 = t3 - t2, d1 = 6 * t2 - 6 * t, d2 = 3 * t2 - 4 * t + 1, d4 = 3 * t2 - 2 * t;
      var dx = d1 * A[0] + d2 * m[s][0] - d1 * B[0] + d4 * m[s + 1][0], dy = d1 * A[1] + d2 * m[s][1] - d1 * B[1] + d4 * m[s + 1][1], l = Math.hypot(dx, dy) || 1;
      C[k * 5] = h1 * A[0] + h2 * m[s][0] + h3 * B[0] + h4 * m[s + 1][0]; C[k * 5 + 1] = h1 * A[1] + h2 * m[s][1] + h3 * B[1] + h4 * m[s + 1][1]; C[k * 5 + 2] = dy / l; C[k * 5 + 3] = -dx / l; C[k * 5 + 4] = (J[s][2] || 0) * (1 - t) + (J[s + 1][2] || 0) * t; }
    return C;
  }
  var ARM = 0.35;   /* so weit wird der Handrücken unten in den Unterarm verlängert, damit das Handgelenk weich ausläuft */
  /* Netz vorbereiten: jeder Punkt bekommt je Finger seine Lage (u entlang, v quer) auf der gemalten Mittellinie */
  function prep(m) {
    var n = m.p.length / 2, P = new Float32Array(n * 2), uv = new Float32Array(n * 4), AZ = new Float32Array(n), B = [], R = PJ.map(function (q) { return curve(q.map(function (p) { return [(p[0] - 795) / U0, (248 - p[1]) / U0, 0]; })); });
    for (var i = 0; i < n; i++) {
      var ax = m.p[i * 2], ay = m.p[i * 2 + 1], x = (ax + m.x0 - 795) / U0, y = (248 - ay - m.y0) / U0, b = m.b[i], best = 0, uf = 0, vf = 0, L = []; P[i * 2] = x; AZ[i] = Math.pow(Math.max(0, ay / m.h - 0.68) / 0.32, 1.6) / Math.cos(TILT); P[i * 2 + 1] = y / Math.cos(TILT);
      for (var k = 0; k < b.length; k += 2) { var f = b[k], C = R[f], bd = 1e9, bu = 0, bv = 0;
        for (var j = 0; j < NS; j++) { var o = j * 5, sx = C[o + 5] - C[o], sy = C[o + 6] - C[o + 1], l2 = sx * sx + sy * sy, t = ((x - C[o]) * sx + (y - C[o + 1]) * sy) / l2; if (j) t = Math.max(0, t); if (j < NS - 1) t = Math.min(1, t);
          var qx = x - C[o] - sx * t, qy = y - C[o + 1] - sy * t, d = qx * qx + qy * qy; if (d < bd) { bd = d; bu = (j + t) / NS * 3; bv = Math.sqrt(d) * (qx * sy - qy * sx >= 0 ? 1 : -1); } }
        L.push(f, b[k + 1] / 250, bu, bv); if (b[k + 1] > best) { best = b[k + 1]; uf = bu; vf = bv; } }
      B.push(L); uv[i * 4] = ax / m.w; uv[i * 4 + 1] = ay / m.h; uv[i * 4 + 2] = best / 250 * uf; uv[i * 4 + 3] = vf;
    }
    /* kleiner Rest zwischen gemaltem Ort und Mittellinie bleibt erhalten, so ist die gemalte Haltung bildgenau */
    B.forEach(function (L, i) { for (var k = 0, e = L.length; k < e; k += 4) { var q = at(R[L[k]], L[k + 2], L[k + 3], 1); L.push(P[i * 2] - q[0], (248 - m.p[i * 2 + 1] - m.y0) / U0 - q[1]); } });
    return { n: n, P: P, AZ: AZ, uv: uv, B: B, t: new Uint16Array(m.t), nt: m.t.length, w: m.w, h: m.h, R: R };
  }
  /* Höhe der Oberfläche je Netzpunkt aus dem Relief, damit gebeugte Glieder eine Dicke haben */
  var HMAX = 0.40;
  function hoehe(b) {
    M.H = new Float32Array(M.n); if (!b) return; var c = document.createElement('canvas'), w = c.width = b.width, h = c.height = b.height, x = c.getContext('2d', { willReadFrequently: true }); x.drawImage(b, 0, 0); var d = x.getImageData(0, 0, w, h).data;
    for (var i = 0; i < M.n; i++) { var u = Math.min(w - 1, Math.max(0, Math.round(M.uv[i * 4] * w))), v = Math.min(h - 1, Math.max(0, Math.round(M.uv[i * 4 + 1] * h))); M.H[i] = d[(v * w + u) * 4 + 2] / 255 * HMAX; }
  }
  var AT = [0, 0, 0];
  function at(C, u, v, ws) { var k = u / 3 * NS, i = k < 0 ? 0 : k >= NS ? NS - 1 : k | 0, t = k - i, o = i * 5, nx = C[o + 2], ny = C[o + 3], e = t < 0 ? 0 : t > 1 ? 1 : t; nx += (C[o + 7] - nx) * e; ny += (C[o + 8] - ny) * e;
    AT[0] = C[o] + (C[o + 5] - C[o]) * t + nx * v * ws; AT[1] = C[o + 1] + (C[o + 6] - C[o + 1]) * t + ny * v * ws; AT[2] = C[o + 4] + (C[o + 9] - C[o + 4]) * e; return AT; }
  var VS = '#version 300 es\nin vec2 p;in vec2 z;in vec4 q;in vec3 r;out vec3 vr;uniform vec4 S;uniform vec3 D;out vec4 vq;out vec2 vp;out float vs;void main(){vq=q;vr=r;vs=z.y;float h=max(0.,z.x);vec2 e=p+D.xy*h/(1.+h*S.w);vp=e;gl_Position=vec4(e.x*S.x-1.+S.z,1.-e.y*S.y,0.,1.);}';
  var FS = '#version 300 es\nprecision highp float;in vec4 vq;in vec3 vr;uniform sampler2D R;uniform float V;uniform float GZ;in vec2 vp;in float vs;uniform sampler2D T;uniform vec3 D;uniform vec3 N;uniform vec3 L[5];uniform vec4 A;uniform vec2 Y;uniform vec2 H;uniform float S2;out vec4 o;' +
    'void main(){vec2 t=vq.xy;float fd=1.-smoothstep(Y.x,Y.y,t.y);' +
    'if(D.z>0.){float s=textureLod(T,t,3.5).a*.2;for(int i=0;i<8;i++){float w=float(i)*.785;s+=textureLod(T,t+vec2(cos(w),sin(w))*(i%2==0?.020:.034),3.5).a*.1;}s=smoothstep(.26,.95,s);o=vec4(.10,.03,.09,1.)*(s*D.z*fd*(1.-smoothstep(H.x-S2,H.x+S2*.4,vp.y)));return;}' +
    'vec4 c=texture(T,t,-.7);float dk=1.-smoothstep(.30,.62,dot(c.rgb,vec3(.3,.59,.11))/max(c.a,.01));c.rgb=mix(c.rgb,vec3(.80,.40,.24)*c.a,dk*.55);c.rgb=min(c.rgb*mix(vec3(1.07,1.13,1.10),vec3(1.,.97,.94),smoothstep(.15,.75,t.y)),vec3(c.a));' +
    /* Plastik: Oberfläche aus dem Relief, mit dem Glied gedreht (vr: Drehung im Bild, Beugung, gemalte Richtung). Drei weiche Tonstufen, Licht von vorn oben rechts wie im Blatt */
    'vec3 n=vec3(0.,0.,1.);if(V>0.){vec2 b=(texture(R,t).rg*255.-128.)/127.;n=vec3(b,sqrt(max(.02,1.-dot(b,b))));}' +
    'vec2 e=vec2(cos(vr.z),sin(vr.z)),x=vec2(e.y,-e.x);float na=dot(n.xy,e),nx=dot(n.xy,x),cp=cos(vr.y),sp=sin(vr.y);n=vec3(e*(na*cp+n.z*sp)+x*nx,n.z*cp-na*sp);float ca=cos(vr.x),sa=sin(vr.x);n.xy=vec2(ca*n.x-sa*n.y,sa*n.x+ca*n.y);' +
    'float nl=dot(n,vec3(.38,.16,.911));float s1=smoothstep(.52,.66,nl),s2=smoothstep(.14,.36,nl),s3=smoothstep(.955,.995,nl);' +
    'float wt=clamp((nl-.905)*1.0,-.18,.07*min(1.,GZ))*V;c.rgb*=vec3(1.)+wt*vec3(.75,1.05,1.05);' +   /* Handrücken: Knöchel und Sehnen heben sich weich ab, die Tonstufen allein ließen ihn flach */
    'c.rgb*=mix(vec3(1.),mix(vec3(.62,.42,.42),mix(vec3(.86,.70,.67),vec3(1.),s1),s2),V);c.rgb+=c.a*vec3(.10,.085,.06)*s3*GZ;' +
    'c.rgb*=mix(vec3(1.),vec3(.86,.62,.52),smoothstep(Y.x-.30,Y.y,t.y));' +
    /* Licht der klingenden Noten: stark an der drückenden Kuppe, weich über die Hand, dazu eine Kante nach oben zur Trefferlinie */
    'float l=0.;for(int i=0;i<5;i++){vec2 d=(vp-L[i].xy)*A.w;l+=L[i].z*(.76*exp(-dot(d,d)*4.)+.24*exp(-dot(d,d)*.45));}l=min(l,1.);' +
    'float r=clamp(c.a-textureLod(T,t+vec2(0.,-.017),2.).a,0.,1.);' +
    'float up=mix(1.,smoothstep(-.35,.75,n.y),V);l*=.45+.55*up;float m=clamp(A.x+A.y*l,0.,1.);c.rgb=c.rgb*mix(vec3(1.),.50+.85*N,m)+N*c.a*(A.z*r*(.35+l)+.16*l*A.y*(.4+.6*GZ));' +
    /* gebeugte Kuppe: wo die Oberfläche wegkippt, eine Tuschelinie wie im Blatt, dahinter weich zu Ende */
    'float bg=V*smoothstep(.10,.35,sp),kn=mix(1.,smoothstep(.26,.46,n.z),bg);c.rgb=mix(vec3(.36,.16,.14)*c.a,c.rgb,kn);c*=mix(1.,smoothstep(.04,.24,n.z),bg);o=min(c,vec4(c.a))*fd;}';
  function sh(t, s) { var o = g.createShader(t); g.shaderSource(o, s); g.compileShader(o); if (!g.getShaderParameter(o, g.COMPILE_STATUS) && !g.isContextLost()) throw new Error('KTHandWeich ' + g.getShaderInfoLog(o)); return o; }
  function init() {
    if (!cv) { cv = document.createElement('canvas'); cv.width = cv.height = 512; cv.addEventListener('webglcontextlost', function (e) { e.preventDefault(); g = null; }); cv.addEventListener('webglcontextrestored', function () { try { init(); } catch (e) { Q.st = -1; } }); }
    g = cv.getContext('webgl2', { alpha: true, antialias: false, premultipliedAlpha: true, depth: false, preserveDrawingBuffer: false }); if (!g) throw new Error('KTHandWeich ohne WebGL2');
    pr = g.createProgram(); g.attachShader(pr, sh(g.VERTEX_SHADER, VS)); g.attachShader(pr, sh(g.FRAGMENT_SHADER, FS)); g.linkProgram(pr); if (!g.getProgramParameter(pr, g.LINK_STATUS)) throw new Error('KTHandWeich Link ' + g.getProgramInfoLog(pr)); g.useProgram(pr);
    ['S', 'D', 'N', 'L', 'A', 'Y', 'H', 'T', 'S2', 'R', 'V', 'GZ'].forEach(function (k) { U[k] = g.getUniformLocation(pr, k); });
    var a = g.getAttribLocation(pr, 'q'), b = g.createBuffer(); g.bindBuffer(g.ARRAY_BUFFER, b); g.bufferData(g.ARRAY_BUFFER, M.uv, g.STATIC_DRAW); g.enableVertexAttribArray(a); g.vertexAttribPointer(a, 4, g.FLOAT, false, 0, 0);
    vb = g.createBuffer(); g.bindBuffer(g.ARRAY_BUFFER, vb); D = new Float32Array(M.n * 7); g.bufferData(g.ARRAY_BUFFER, D.byteLength * 2, g.DYNAMIC_DRAW);
    b = g.createBuffer(); g.bindBuffer(g.ELEMENT_ARRAY_BUFFER, b); g.bufferData(g.ELEMENT_ARRAY_BUFFER, M.t, g.STATIC_DRAW);
    tex = g.createTexture(); g.bindTexture(g.TEXTURE_2D, tex); g.pixelStorei(g.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true); g.texImage2D(g.TEXTURE_2D, 0, g.RGBA, g.RGBA, g.UNSIGNED_BYTE, Q.img); g.generateMipmap(g.TEXTURE_2D);
    g.texParameteri(g.TEXTURE_2D, g.TEXTURE_MIN_FILTER, g.LINEAR_MIPMAP_LINEAR); g.texParameteri(g.TEXTURE_2D, g.TEXTURE_WRAP_S, g.CLAMP_TO_EDGE); g.texParameteri(g.TEXTURE_2D, g.TEXTURE_WRAP_T, g.CLAMP_TO_EDGE);
    g.activeTexture(g.TEXTURE1); var t1 = g.createTexture(); g.bindTexture(g.TEXTURE_2D, t1); g.pixelStorei(g.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false); g.pixelStorei(g.UNPACK_COLORSPACE_CONVERSION_WEBGL, g.NONE);
    if (Q.rel) g.texImage2D(g.TEXTURE_2D, 0, g.RGBA, g.RGBA, g.UNSIGNED_BYTE, Q.rel); else g.texImage2D(g.TEXTURE_2D, 0, g.RGBA, 1, 1, 0, g.RGBA, g.UNSIGNED_BYTE, new Uint8Array([128, 128, 0, 255]));
    g.texParameteri(g.TEXTURE_2D, g.TEXTURE_MIN_FILTER, g.LINEAR); g.texParameteri(g.TEXTURE_2D, g.TEXTURE_WRAP_S, g.CLAMP_TO_EDGE); g.texParameteri(g.TEXTURE_2D, g.TEXTURE_WRAP_T, g.CLAMP_TO_EDGE); g.uniform1i(U.R, 1); g.uniform1i(U.T, 0); g.activeTexture(g.TEXTURE0);
    g.enable(g.BLEND);
  }
  function start() {
    if (Q.st) return; Q.st = 1;
    Promise.all([fetch('ref/hand-weich.json').then(function (r) { if (!r.ok) throw new Error('hand-weich ' + r.status); return r.json(); }), new Promise(function (res, rej) { var i = new Image(); i.onload = function () { res(i); }; i.onerror = rej; i.src = 'ref/hand-weich.webp'; }), new Promise(function (res) { var i = new Image(); i.onload = function () { res(i); }; i.onerror = function () { res(null); }; i.src = 'ref/hand-weich-relief.webp'; })])   /* Wölbung (relief.py): fehlt sie, bleibt die Hand wie bis 6.6.45 */
      .then(function (a) { M = prep(a[0]); Q.img = a[1]; Q.rel = a[2]; hoehe(a[2]); init(); Q.st = 2; if (Q.da) Q.da(); }).catch(function (e) { Q.st = -1; Q.err = String(e); });
  }
  /* Höhe der Tastenebene in Handeinheiten: dort liegen die Kuppen der ruhigen Hand */
  var ZK = (function () { var j = joints({ P: [0, 1, 2, 3, 4].map(function (f) { return { yaw: YAW0[f], c: HP.c0[f], up: 0 }; }) }).J, s = 0; for (var f = 1; f < 5; f++) s += j[f][3][2] / 4; return s; })();
  var PR = PJ.map(function (q, f) { return pits(f, CP[f], 0); });   /* Neigung der Glieder in der gemalten Haltung */
  /* Netz einer Hand biegen: schreibt x, y (Punkte der Fläche), Höhe, Beugung nach D */
  /* liegt die Hand weit in den Tasten, wächst der Unterarm mit: sie läuft immer erst vor der Klaviatur aus, nie mitten auf den Tasten */
  function armLen(h) { var d = h.kb == null ? 0 : (h.kb - h.y) / h.k - 0.05; return ARM + 1.05 * (d <= 0 ? 0 : d < 1 ? d * d * (3 - 2 * d) : 1); }
  function skin(o, k, ox, oy) {
    var W = joints(o), V = W.V, mr = o.mir ? -1 : 1, f, i, z0 = o.z0 == null ? ZK : o.z0, pc = [], wz = LK.per;
    for (f = 0; f < 5; f++) { CX[f] = curve(W.J[f], CX[f]); var p = W.pit[f], s = SEG[f][0].yaw; pc[f] = [p[0], p[1], p[2]]; }
    for (i = 0; i < M.n; i++) {
      var x = M.P[i * 2], y = M.P[i * 2 + 1] - o.arm * M.AZ[i], L = M.B[i], nb = L.length / 6, px = V[0] * x + V[1] * y, py = V[3] * x + V[4] * y, pz = V[6] * x + V[7] * y, sx = 0, sy = 0, sz = 0, sw = 0, be = 0, hh = M.H[i], dA = 0, dP = 0, aR = 0;
      for (var b = 0; b < nb; b++) { f = L[b * 4]; var w = L[b * 4 + 1], u = L[b * 4 + 2], q = at(CX[f], u, L[b * 4 + 3], 1), h = q[2], e = nb * 4 + b * 2; q = at(CX[f], u, L[b * 4 + 3], (1 + wz * (h - ZK)) * (1 - (f ? LK.duenn : LK.duenn * 0.5) * ss((u - 0.1) / 1.3) - (f ? LK.spitz : 0) * ss((u - 1) / 2)));
        sx += w * (q[0] + L[e]); sy += w * (q[1] + L[e + 1]); sz += w * h; sw += w; var P = pc[f], a = u < 0.5 ? P[0] : u < 1.5 ? P[0] + (P[1] - P[0]) * (u - 0.5) : u < 2.5 ? P[1] + (P[2] - P[1]) * (u - 1.5) : P[2]; be += w * a;
        /* Wölbung: gegen die gemalte Haltung gedrehtes Glied. Die Oberseite liegt um ihre Dicke vor der Mittellinie, so schiebt sich das Gelenk beim Beugen vor statt nur gestaucht zu werden */
        var Z = PR[f], a0 = u < 0.5 ? Z[0] : u < 1.5 ? Z[0] + (Z[1] - Z[0]) * (u - 0.5) : u < 2.5 ? Z[1] + (Z[2] - Z[1]) * (u - 1.5) : Z[2], C1 = CX[f], C0 = M.R[f], ki = Math.max(0, Math.min(NS, Math.round(u / 3 * NS))) * 5, dx = -C1[ki + 3], dy = C1[ki + 2], ex = -C0[ki + 3], ey = C0[ki + 2], hs = hh * (Math.sin(a) - Math.sin(a0));
        sx += w * dx * hs; sy += w * dy * hs; sz += w * hh * Math.cos(a) * 0.5; dA += w * Math.atan2(ex * dy - ey * dx, ex * dx + ey * dy); dP += w * (a - a0); if (w > aR) { aR = w; D[i * 7 + 6] = Math.atan2(ey, ex); } }
      if (!nb) D[i * 7 + 6] = 1.57;
      px = px * (1 - sw) + sx; py = py * (1 - sw) + sy; pz = pz * (1 - sw) + sz; var d = i * 7; D[d + 4] = dA + (1 - sw) * -(o.rot || 0); D[d + 5] = dP; D[d] = ox + mr * px * k; D[d + 1] = oy - py * k; D[d + 2] = (pz - z0) * k; D[d + 3] = be;
    }
    return W.J.map(function (j) { return [ox + mr * j[3][0] * k, oy - j[3][1] * k]; });
  }
  /* Stellschrauben des Aussehens: per Breite der Finger mit der Höhe, sx/sy/sa Schattenwurf, amb/lit/rim Notenlicht, y0/y1 Auslaufen am Handgelenk, bk ab welcher Beugung der Schattenton kommt */
  var LK = { dpr: 2.3, per: 0.08, duenn: 0.10, spitz: 0.08, sx: 0.40, sy: -0.46, sk: 1.5, sa: 0.30, amb: 0.05, lit: 0.95, rim: 0.25, y0: 0.74, y1: 0.95, bk: 0.95, vol: 0.72, glanz: 0 };   /* glanz 0: matt wie im Vorbild (Marvin 25.12. 16:48 „die Hände glänzen noch zu sehr“), 1 = wie 6.6.47 */
  function paint(cx, L, dpr) {
    if (!L.length || !g || g.isContextLost()) return false; dpr = Math.min(dpr, LK.dpr); var K0 = 0; L.forEach(function (h) { K0 = Math.max(K0, h.k * dpr); });
    var mw = Math.ceil(K0 * 4.9 / 16) * 16, mh = Math.ceil(K0 * 4.7 / 16) * 16; var bw = mw * L.length, y0 = 0;
    /* 25.12.: die Fläche wächst auf Vorrat und schrumpft erst, wenn viel frei ist. Vorher legte der Grafikchip sie bei jeder Kamerafahrt alle ein bis zwei Sekunden neu an */
    if (cv.width < bw || cv.height < mh || cv.width * cv.height > bw * mh * 3.5) { cv.width = Math.ceil(bw * 1.12 / 64) * 64; cv.height = Math.ceil(mh * 1.12 / 64) * 64; } y0 = cv.height - mh;
    g.clearColor(0, 0, 0, 0); g.viewport(0, y0, bw, mh); g.disable(g.SCISSOR_TEST); g.clear(g.COLOR_BUFFER_BIT); g.useProgram(pr); g.bindBuffer(g.ARRAY_BUFFER, vb);
    var ap = g.getAttribLocation(pr, 'p'), az = g.getAttribLocation(pr, 'z'), aw = g.getAttribLocation(pr, 'r'); g.enableVertexAttribArray(aw); g.enableVertexAttribArray(ap); g.enableVertexAttribArray(az);
    L.forEach(function (h, i) {
      h.arm = armLen(h); var ae = (h.arm - ARM) / 1.05; g.uniform2f(U.Y, LK.y0 + 0.13 * ae, LK.y1 + 0.03 * ae);
      var k = h.k * dpr, ox = mw * 0.5, oy = mh * 0.42, T = skin(h, k, ox, oy), off = i * D.byteLength, c = h.col || [255, 255, 255], ll = [], f;
      g.bufferSubData(g.ARRAY_BUFFER, off, D); g.vertexAttribPointer(ap, 2, g.FLOAT, false, 28, off); g.vertexAttribPointer(az, 2, g.FLOAT, false, 28, off + 8); g.vertexAttribPointer(aw, 3, g.FLOAT, false, 28, off + 16); g.uniform1f(U.V, Q.rel ? LK.vol : 0); g.uniform1f(U.GZ, Q.rel ? LK.glanz : 0); g.enable(g.SCISSOR_TEST); g.scissor(mw * i, y0, mw, mh);
      g.uniform4f(U.S, 2 / bw, 2 / mh, 2 * i / L.length, LK.sk / k); g.uniform3f(U.N, c[0] / 255, c[1] / 255, c[2] / 255); g.uniform4f(U.A, h.fx ? LK.amb : 0, h.fx ? LK.lit : 0, h.fx ? LK.rim : 0, 1 / (k * 0.62)); g.uniform1f(U.S2, k * 0.12); g.uniform2f(U.H, (h.kb == null ? 1e6 : (h.kb - h.y) * dpr + oy), LK.bk);
      for (f = 0; f < 5; f++) ll.push(T[f][0], T[f][1], h.fx ? h.gl[f] || 0 : 0); g.uniform3fv(U.L, ll);
      g.blendEquation(g.MAX); g.blendFunc(g.ONE, g.ONE); g.uniform3f(U.D, LK.sx, LK.sy, LK.sa); g.drawElements(g.TRIANGLES, M.nt, g.UNSIGNED_SHORT, 0);
      g.blendEquation(g.FUNC_ADD); g.blendFunc(g.ONE, g.ONE_MINUS_SRC_ALPHA); g.uniform3f(U.D, 0, 0, 0); g.drawElements(g.TRIANGLES, M.nt, g.UNSIGNED_SHORT, 0);
      h.tips = T.map(function (t) { return [h.x + (t[0] - ox) / dpr, h.y + (t[1] - oy) / dpr]; }); h.bx = h.x - ox / dpr; h.by = h.y - oy / dpr;
    });
    L.forEach(function (h, i) { cx.globalAlpha = h.alpha == null ? 1 : h.alpha; cx.drawImage(cv, mw * i, 0, mw, mh, h.bx, h.by, mw / dpr, mh / dpr); }); cx.globalAlpha = 1; return true;
  }
  root.KTHandWeich = { start: start, ready: function () { return Q.st === 2 && !!g && !g.isContextLost(); }, Q: Q, HP: HP, LK: LK, J0: J0, SEG: SEG, YAW0: YAW0, U0: U0, plan: plan, planG: planG, tipAt: tipAt, solve: solve, hand: hand, pose: pose, paint: paint, joints: joints, reach: reach, canvas: function () { return cv; } };
})(typeof window !== 'undefined' ? window : globalThis);
