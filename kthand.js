/* Klavier Trainer: gezeichnete Hand (rechte Hand von oben, die linke wird beim Zeichnen gespiegelt).
   Gebaut wie eine echte Hand: Knochen mit Gelenken, darüber eine Haut aus glatten Kurven, die in jeder Stellung neu
   berechnet wird. Dadurch gibt es keine Knicke und keine verzerrten Stellen. Maße aus dem bisherigen Handfoto
   (Bildpunkte des Fotos, 78,3 je weiße Taste), damit Planer und Zeichnung zusammenpassen. */
(function () {
'use strict';
var PI = Math.PI;
/* Knochen: Grundgelenk (Knöchel), Spitze, Breite. Daumen: Sattelgelenk C, Grundgelenk M, Spitze. */
var F = [
  { n: 'thumb', base: [114.3, 333.4], tip: [76.3, 217.8], w: 54, pip: 0.55, dip: 0.55 },
  { n: 'index', base: [176, 224], tip: [138.1, 57.6], w: 49, pip: 0.47, dip: 0.74 },
  { n: 'middle', base: [241.7, 199.0], tip: [197.1, 23.0], w: 46, pip: 0.46, dip: 0.73 },
  { n: 'ring', base: [306, 209], tip: [270.1, 38.4], w: 43, pip: 0.46, dip: 0.73 },
  { n: 'pinky', base: [350, 240], tip: [354.0, 103.9], w: 37, pip: 0.44, dip: 0.72 }
];
var CMC = [150, 425];
/* Stärke der Beuge-Schattierung: Mittel- und Endglied dunkler (dk), heller Knöchel (kn), Schatten gleich hinter dem Knöchel (ks) */
var B3 = { dk: 0.4, kn: 0.34, ks: 0.28 };
var SKN = null;   /* Runde 59: Muster der Hautkörnung, einmal erzeugt */
/* 6.5.1 (Marvins Leistungstest 12.12.: 4,8 Bilder pro Sekunde, Hände 191 ms je Bild; Ursache: 25 Weichzeichner-Durchgänge je Hand über die volle Fläche, jeder etwa 2 ms schon am schnellen Rechner):
   weiche Schatten, Lichtsäume und das Leuchten entstehen auf kleinen Hilfsflächen in halber oder viertel Auflösung und werden hochgezogen (sie sind ohnehin weich, der Unterschied ist nicht sichtbar).
   Scharfe Kanten (Handform, Kontur, schmale Farbkante) bleiben in voller Auflösung. LORES aus: alter Weg zum Vergleich */
var LORES = true, SCR = {}, SKC = {}, SKK = [], FSC = {}, FSK = [], FSN = 128, FSS = 2, FSH = [0, 0];   /* 6.5.3: FSC fertige Finger-Bausteine (FSK Reihenfolge, FSN höchstens, FSS Übertastung, FSH Treffer/Neu) */   /* 6.5.2: SKC fertige Hautverläufe je Hand (Farben, Licht, Maßstab) */
/* Fläche anlegen: auf der Seite ein Canvas, im Hand-Rechenstrang (Worker, 6.5.1) eine OffscreenCanvas */
function mkc(w, h) { if (typeof document !== 'undefined') { var c = document.createElement('canvas'); c.width = w; c.height = h; return c; } return new OffscreenCanvas(w, h); }
function scr(k, w, h) {
  var s = SCR[k];
  if (!s || s.canvas.width !== w || s.canvas.height !== h) { s = SCR[k] = mkc(w, h).getContext('2d'); }
  s.setTransform(1, 0, 0, 1, 0, 0); s.globalCompositeOperation = 'source-over'; s.globalAlpha = 1; s.shadowColor = 'rgba(0,0,0,0)'; s.shadowBlur = 0; s.shadowOffsetX = 0; s.shadowOffsetY = 0;
  s.imageSmoothingEnabled = true; s.clearRect(0, 0, w, h); return s;
}
var KNR = 0;   /* Knöchellinie höher ziehen (Fotopunkte); nur die Referenzhand setzt das beim Zeichnen */
/* Finger etwas länger: Langfinger +5 %, Daumen +3 % (gleich wie FLEN in app.js) */
[1.03, 1.05, 1.05, 1.05, 1.05].forEach(function (s, i) { var f = F[i]; f.tip = [f.base[0] + (f.tip[0] - f.base[0]) * s, f.base[1] + (f.tip[1] - f.base[1]) * s]; });
/* Fingerwurzeln tiefer in die Hand (gleich wie FDB in app.js) */
var FDB = 34;
F.forEach(function (f, i) { if (!i) return; var dx = f.tip[0] - f.base[0], dy = f.tip[1] - f.base[1], L = Math.hypot(dx, dy); f.base = [f.base[0] - dx / L * FDB, f.base[1] - dy / L * FDB]; });
F.forEach(function (f) { f.L = Math.hypot(f.tip[0] - f.base[0], f.tip[1] - f.base[1]); f.ph = Math.atan2(f.tip[1] - f.base[1], f.tip[0] - f.base[0]); });
/* Breitenverlauf eines Fingers von der Wurzel (0) zur Spitze (1): Gelenke etwas dicker, zur Kuppe schmaler */
/* gemessene Breiten (Foto) an den Stellen 0,05 / 0,15 / 0,3 / 0,45 / 0,6 / 0,75 / 0,85 von der Wurzel zur Spitze */
var WS = [0.05, 0.15, 0.3, 0.45, 0.6, 0.75, 0.85];
var WM = { thumb: [56, 56, 55, 55, 54, 50, 47], index: [54, 53, 51, 51, 49, 44.5, 42], middle: [44, 44, 44.5, 45, 45, 45, 41.5], ring: [41, 40, 41.5, 44, 43.5, 41.5, 38], pinky: [33, 33, 34.5, 39, 37, 37, 34.5] };
/* Finger etwas voller (weichere, weniger knochige Hand); der Daumen bleibt */
['index', 'middle', 'ring', 'pinky'].forEach(function (k) { WM[k] = WM[k].map(function (w) { return w * 1.06; }); });

function halfW(f, s) {   /* halbe Fingerbreite an der Stelle s (wie im Umriss) */
  var wm = WM[f.n]; if (s <= WS[0]) return wm[0] / 2; if (s >= WS[WS.length - 1]) return wm[wm.length - 1] / 2;
  for (var i = 1; i < WS.length; i++) if (s <= WS[i]) { var t = (s - WS[i - 1]) / (WS[i] - WS[i - 1]); return (wm[i - 1] + (wm[i] - wm[i - 1]) * t) / 2; }
  return wm[0] / 2;
}
function rot(p, c, a) { var s = Math.sin(a), co = Math.cos(a), dx = p[0] - c[0], dy = p[1] - c[1]; return [c[0] + dx * co - dy * s, c[1] + dx * s + dy * co]; }
/* weiche Kurve durch Punkte (Catmull-Rom als Bezier) */
function spline(c, P, closed, start) {
  var n = P.length; if (n < 2) return;
  if (start !== false) c.moveTo(P[0][0], P[0][1]);
  var last = closed ? n : n - 1;
  for (var i = 0; i < last; i++) {
    var p0 = P[(i - 1 + n) % n], p1 = P[i], p2 = P[(i + 1) % n], p3 = P[(i + 2) % n];
    if (!closed) { if (i === 0) p0 = p1; if (i + 2 >= n) p3 = p2; }
    c.bezierCurveTo(p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6, p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6, p2[0], p2[1]);
  }
}
/* Lage eines Fingers in der aktuellen Stellung: Wurzel B, Richtung u (Einheitsvektor), sichtbare Länge L */
/* Gelenke wie bei einer echten Hand: Grundgelenk, Mittelgelenk und Endgelenk beugen sich gekoppelt
   (Knick vor allem im Mittelgelenk: Endgelenk 65 %, Grundgelenk 15 % davon; Daumen: Grundgelenk 30 % des Endgelenks).
   Von oben gesehen wird jedes Glied um den Kosinus seiner Neigung kürzer: das Grundglied kaum, das Mittelglied deutlich,
   das Endglied steht fast senkrecht (man sieht vor allem die Kuppe, der Nagel wird kurz). Die sichtbare Gesamtlänge
   (aus dem Planer) bestimmt, wie weit sich der Finger beugt. */
var JOINTS = true;
function flexBones(f, i, k) {
  var La = f.L, capR = WM[f.n][6] * 0.47, sEnd = 1 - capR / La, th = i === 0;
  var cut = th ? [0, f.pip, sEnd] : [0, f.pip, f.dip, sEnd], cpl = th ? [0.3, 1.3] : [0.15, 1.15, 1.8];   /* Beugung vor allem im Mittelgelenk (Grundgelenk 15 %, Endgelenk 65 % davon) */
  var ls = []; for (var q = 1; q < cut.length; q++) ls.push((cut[q] - cut[q - 1]) * La);
  var target = k * La - capR, full = 0; ls.forEach(function (l) { full += l; });
  function proj(a) { var s = 0; for (var q = 0; q < ls.length; q++) s += ls[q] * Math.max(0.12, Math.cos(cpl[q] * a)); return s; }
  var a = 0;
  if (JOINTS && target < full - 0.01) { var lo = 0, hi = 1.4; for (var it = 0; it < 22; it++) { var m = (lo + hi) / 2; if (proj(m) > target) lo = m; else hi = m; } a = (lo + hi) / 2; }
  var cs = cpl.map(function (c) { return JOINTS ? Math.max(0.12, Math.cos(c * a)) : k; });
  var acc = [0]; for (q = 0; q < ls.length; q++) acc.push(acc[q] + ls[q] * cs[q]);
  return { La: La, capR: capR, sEnd: sEnd, cut: cut, cs: cs, acc: acc, a: a, fl: Math.min(1, a / 0.9),
    P: function (s) {
      if (s <= 0) return s * La * (JOINTS ? 1 : k);
      for (var q = 1; q < cut.length; q++) if (s <= cut[q]) return acc[q - 1] + (s - cut[q - 1]) * La * cs[q - 1];
      return acc[acc.length - 1] + (s - sEnd) * La * (JOINTS ? 1 : k);
    } };
}
function bones(pose) {
  var out = [], tr = pose.thumb || 0;
  for (var i = 0; i < 5; i++) {
    var f = F[i], B, ph, k = pose.k ? pose.k[i] : 1;
    if (i === 0) { B = rot(f.base, CMC, tr); ph = f.ph + tr; }
    else { B = f.base; ph = f.ph + (pose.d ? pose.d[i] : 0); }
    var u = [Math.cos(ph), Math.sin(ph)], nrm = [-u[1], u[0]];   /* nrm zeigt zur Kleinfingerseite (rechte Hand: nach rechts) */
    var fx = flexBones(f, i, k);
    out.push({ f: f, B: B, u: u, n: nrm, L: f.L * k, La: fx.La, fx: fx, ph: ph, at: function (s, o) { var d = this.fx.P(s); return [this.B[0] + this.u[0] * d + this.n[0] * o, this.B[1] + this.u[1] * d + this.n[1] * o]; } });
  }
  return out;
}
/* Umriss eines Fingers: links hoch, runde Kuppe, rechts zurück */
function fingerPath(c, b) {
  var wm = WM[b.f.n], Lp = [], Rp = [], capR = wm[6] * 0.47, sEnd = 1 - capR / b.La, i;
  /* Daumen: geht ohne Naht über den Mittelhandknochen in den Ballen über (breiter zum Handgelenk hin) */
  var pts = b.f.n === 'thumb' ? (WRT ? [[-0.99, 6], [-0.86, 40]] : [[-0.95, 30], [-0.82, 50]]).concat([ [-0.66, 64], [-0.46, 70], [-0.26, 64], [-0.08, 58]]) : [[-0.16, wm[0]]];   /* Runde 10: mit Handgelenk läuft der Ballen unten spitz in die Kontur aus, keine Stufe */
  for (i = 0; i < WS.length; i++) if (WS[i] < sEnd) {
    var wv = wm[i];
    /* gebeugtes Mittelgelenk: der Knöchel tritt seitlich etwas hervor */
    if (JOINTS && b.fx && b.f.n !== 'thumb') wv *= 1 + 0.03 * b.fx.fl * Math.max(0, 1 - Math.abs(WS[i] - b.f.pip) / 0.09);
    pts.push([WS[i], wv]);
  }
  if (JOINTS && b.fx && b.fx.fl > 0.05 && b.f.n !== 'thumb') { pts.push([b.f.pip, halfW(b.f, b.f.pip) * 2 * (1 + 0.035 * b.fx.fl)]); pts.sort(function (p, q) { return p[0] - q[0]; }); }
  pts.push([sEnd, wm[6] * 0.94]);
  pts.forEach(function (q) { Lp.push(b.at(q[0], q[1] / 2)); Rp.push(b.at(q[0], -q[1] / 2)); });
  var hl = wm[6] * 0.94 / 2, cc = b.at(sEnd, 0), P = Lp.slice();
  for (var t = 1; t < 8; t++) { var an = t / 8 * PI; P.push([cc[0] + b.n[0] * hl * Math.cos(an) + b.u[0] * capR * Math.sin(an), cc[1] + b.n[1] * hl * Math.cos(an) + b.u[1] * capR * Math.sin(an)]); }
  P = P.concat(Rp.slice().reverse());
  if (WRT && b.f.n === 'thumb') P = P.map(function (p) { return wristT(p, WRT); });   /* Runde 10: der Ballen wird mit dem Handgelenk schmaler, sonst steht unten eine Zacke über die Kontur */
  c.beginPath(); spline(c, P, false); c.closePath();
}
/* Handfläche mit Daumenballen und Schwimmhaut */
function palmGeom(bs, pose) {
  var tr = pose.thumb || 0, T = bs[0], I = bs[1];
  var R = function (p) { return rot(p, CMC, tr); };
  /* Daumenballen: liegt am Mittelhandknochen des Daumens, dreht mit ihm */
  var M = T.B, cu = [M[0] - CMC[0], M[1] - CMC[1]], cl = Math.hypot(cu[0], cu[1]); cu = [cu[0] / cl, cu[1] / cl];
  var out = [-cu[1], cu[0]];   /* nach außen (Daumenseite) */
  if (out[0] > 0) out = [-out[0], -out[1]];
  var th1 = [M[0] + out[0] * 27, M[1] + out[1] * 27];
  var mid = [CMC[0] + cu[0] * cl * 0.5 + out[0] * 33, CMC[1] + cu[1] * cl * 0.5 + out[1] * 33];
  var low = [CMC[0] + cu[0] * cl * 0.08 + out[0] * 20, CMC[1] + cu[1] * cl * 0.08 + out[1] * 20];
  /* Wenn der Daumen weit absteht, rutscht der Ballen etwas zum Handgelenk (er bleibt an der Hand) */
  var P = bs[4], Iw = WM.index[0] / 2, Tw = WM.thumb[0] / 2, Pw = WM.pinky[0] / 2;
  var thO = [M[0] + out[0] * 24, M[1] + out[1] * 24];
  /* abgespreizter kleiner Finger: der fünfte Mittelhandknochen geht halb mit, die Handkante läuft gerade in den Finger über (Foto Dezember 2026) */
  var dP = Math.max(0, (pose.d ? pose.d[4] : 0)), F4 = F[4], ab = F4.ph + dP * 0.6, ub = [Math.cos(ab), Math.sin(ab)], nb = [-ub[1], ub[0]], n0 = [-Math.sin(F4.ph), Math.cos(F4.ph)];
  var Bf = [P.B[0] + n0[0] * dP * 14, P.B[1] + n0[1] * dP * 14], dB = 0.28 * P.La;
  var pk1 = [Bf[0] - ub[0] * dB + nb[0] * (Pw + 4), Bf[1] - ub[1] * dB + nb[1] * (Pw + 4)], wc = [356 + dP * 12, 432];
  var ek = function (t) { return [pk1[0] + (wc[0] - pk1[0]) * Math.sqrt(t), pk1[1] + (wc[1] - pk1[1]) * t]; };
  var palm = [
    [338, 466], wc, ek(0.62), ek(0.3), pk1, P.at(-0.05 + KNR / P.La * 0.8, Pw + 1)   /* Handkante gleichmäßig vom Grundgelenk des kleinen Fingers zum Handgelenk, egal wie tief es liegt */
  ];
  /* Oberkante: Knöchelbogen, über jedem Grundgelenk eine Kuppe, dazwischen die Mulden */
  for (var q = 4; q >= 1; q--) {
    var Bq = bs[q], eq = KNR / Bq.La, top = Bq.at(0.05 + eq, 0);
    palm.push(top);
    if (q > 1) { var Bn = bs[q - 1], en = KNR / Bn.La, m1 = Bq.at(0.02 + eq, -WM[Bq.f.n][0] / 2), m2 = Bn.at(0.02 + en, WM[Bn.f.n][0] / 2); palm.push([(m1[0] + m2[0]) / 2, (m1[1] + m2[1]) / 2 + 3]); }
  }
  palm = palm.concat([
    I.at(-0.07 + KNR / I.La * 0.8, -Iw - 2), I.at(-0.3, -Iw * 0.2), T.at(-0.3, Tw * 0.3), T.at(-0.7, 2), T.at(-0.9, -12), [185, 470], [212, 473], [255, 473]
  ]);
  /* Schwimmhaut: von der Daumenseite des Zeigefingers in runder Kuhle zur Innenseite des Daumens, tangential an beide */
  var spread = Math.max(0, -tr);
  var sI = 0.15 + 0.05 * Math.min(1, spread / 0.5), sT = 0.2 + 0.04 * Math.min(1, spread / 0.5);
  var Pi = I.at(sI, -halfW(I.f, sI) + 0.6), Pt = T.at(sT, halfW(T.f, sT) - 0.6);
  var gap = Math.hypot(Pi[0] - Pt[0], Pi[1] - Pt[1]), depth = 0.34 * gap + 16;
  /* die Kurve löst sich leicht schräg vom Finger (keine spitzen Keile am Ansatz) */
  var c1 = [Pi[0] - I.u[0] * depth - I.n[0] * depth * 0.28, Pi[1] - I.u[1] * depth - I.n[1] * depth * 0.28], c2 = [Pt[0] - T.u[0] * depth + T.n[0] * depth * 0.28, Pt[1] - T.u[1] * depth + T.n[1] * depth * 0.28];
  /* Innenpunkte auf den Mittellinien von Daumen und Zeigefinger: die Fläche deckt den Übergang sicher ab */
  var web = { Pi: Pi, Pt: Pt, c1: c1, c2: c2, inner: [T.at(sT, 0), T.at(-0.1, 0), T.at(-0.32, 0), [205, 370], I.at(-0.3, 0), I.at(0.0, 0), I.at(sI, 0)] };
  return { palm: palm, web: web, cu: cu, out: out, M: M, mid: mid };
}
function webPath(c, w) {
  c.beginPath(); webSub(c, w);
}
function webSub(c, w) {
  c.moveTo(w.Pi[0], w.Pi[1]);
  c.bezierCurveTo(w.c1[0], w.c1[1], w.c2[0], w.c2[1], w.Pt[0], w.Pt[1]);
  for (var i = 0; i < w.inner.length; i++) c.lineTo(w.inner[i][0], w.inner[i][1]);
  c.closePath();
}
function fbox(b) {   /* Rechteck um einen Finger (für schnelle Füllungen) */
  var p0 = b.at(-0.25, 0), p1 = b.at(1.05, 0), r = WM[b.f.n][0] * 0.8 + 10;
  return [Math.min(p0[0], p1[0]) - r, Math.min(p0[1], p1[1]) - r, Math.abs(p1[0] - p0[0]) + 2 * r, Math.abs(p1[1] - p0[1]) + 2 * r];
}
function rgba(c, a) { return 'rgba(' + c[0] + ',' + c[1] + ',' + c[2] + ',' + a + ')'; }

/* Hautpalette nach Vorgabe: Grundfarbe #E8B394, Licht #FFD6BC, Mitte #D99C7C, Schatten #AD725D, Gelenkschatten #95604F, Nägel #F1C4B0 */
var STYLES = {
  warm: { top: [236, 184, 150], bot: [212, 148, 116], dark: [173, 114, 93], joint: [149, 96, 79], light: [255, 214, 188], nail: [241, 196, 176], nail2: [222, 164, 144], edge: [250, 230, 216], shade: 0.38, gloss: 0.1 },
  hell: { top: [248, 210, 184], bot: [232, 178, 148], dark: [184, 128, 104], joint: [160, 108, 90], light: [255, 228, 208], nail: [245, 206, 190], nail2: [232, 182, 164], edge: [252, 240, 232], shade: 0.26, gloss: 0.12 },
  kraeftig: { top: [226, 168, 132], bot: [196, 132, 98], dark: [150, 92, 68], joint: [126, 76, 58], light: [250, 200, 168], nail: [236, 186, 168], nail2: [214, 152, 132], edge: [246, 226, 212], shade: 0.36, gloss: 0.08 }
};

/* Zeichnet die rechte Hand in Fotokoordinaten. pose: { thumb: Drehung im Sattelgelenk, d: [.., Drehung je Finger im Knöchel],
   k: [sichtbare Länge 0..1 je Finger], pr: [Druck 0..1 je Finger] }. L: zweite Zeichenfläche gleicher Größe für die
   Fingerschatten (die laufen so zum Knöchel hin weich aus); ohne sie wird direkt schattiert. */
function draw(c, pose, styleName, L, refl, O) {
  var S = STYLES[styleName] || STYLES.warm, bs = bones(pose), G = palmGeom(bs, pose), i;
  var order = [0, 4, 3, 2, 1];   /* Daumen zuerst (liegt am Zeigefinger darunter), dann vom kleinen Finger her */
  var skin = c.createLinearGradient(220, 20, 260, 470); skin.addColorStop(0, rgba(S.top, 1)); skin.addColorStop(1, rgba(S.bot, 1));
  var shapes = function (fn) { order.forEach(function (j) { fingerPath(c, bs[j]); fn(); }); c.beginPath(); spline(c, G.palm, true); c.closePath(); fn(); webPath(c, G.web); fn(); };
  if (O) {
    /* 0) Schatten, äußerer Glow und dünne Kontur in der Handfarbe: als Linien um die Handform, die Haut deckt danach die Innenseite ab */
    c.save(); c.lineJoin = 'round'; c.lineCap = 'round';
    if (O.hx != null) {
      /* Schatten nach Höhe: Handrücken und Knöchel liegen hoch (Schatten weit weg), die Kuppe auf der Taste wirft ihn direkt darunter.
         So sieht man, welche Finger gebeugt auf der Taste stehen und welche darüber schweben. Zwei Lagen für einen weichen Rand. */
      (O.hl || [[1, 0.09], [0.72, 0.09], [0.45, 0.1]]).forEach(function (ly) {
        var kx = O.hx * ly[0], ky = O.hy * ly[0];
        c.save(); c.fillStyle = 'rgba(6,4,20,' + ly[1] + ')';
        order.forEach(function (j) {
          var b = bs[j], pr = pose.pr ? pose.pr[j] || 0 : 0, fl = b.fx ? b.fx.fl : 0, zt = (1 - pr) * (0.42 - 0.22 * fl), z0 = j === 0 ? 0.75 : 1;
          var sb = Object.create(b); sb.at = function (s, o) { var p = b.at(s, o), e = s <= 0 ? 0 : Math.pow(Math.min(1, s), 1.25), z = z0 + (zt - z0) * e; return [p[0] + kx * z, p[1] + ky * z]; };
          fingerPath(c, sb); c.fill();
        });
        c.translate(kx, ky); c.beginPath(); spline(c, G.palm, true); c.closePath(); c.fill(); webPath(c, G.web); c.fill();
        c.restore();
      });
    } else { c.save(); c.translate(O.sx, O.sy); c.fillStyle = 'rgba(6,4,20,.2)'; shapes(function () { c.fill(); }); c.restore(); }
    c.strokeStyle = rgba(O.col, 0.12); c.lineWidth = O.ow * 7; shapes(function () { c.stroke(); });
    c.strokeStyle = rgba(O.col, 0.16); c.lineWidth = O.ow * 4; shapes(function () { c.stroke(); });
    c.strokeStyle = rgba(O.col, 1); c.lineWidth = O.ow * 2; shapes(function () { c.stroke(); });
    c.restore();
  }
  /* 1) Haut: alle Teile in einer Farbe, ergibt eine Fläche ohne Nähte */
  c.save(); c.fillStyle = skin;
  order.forEach(function (j) { fingerPath(c, bs[j]); c.fill(); });
  c.beginPath(); spline(c, G.palm, true); c.closePath(); c.fill();
  webPath(c, G.web); c.fill();
  c.restore();
  /* 2) Licht und Form der ganzen Hand */
  c.save(); c.globalCompositeOperation = 'source-atop';
  var gl = c.createLinearGradient(110, 120, 380, 440); gl.addColorStop(0, rgba(S.light, 0.2)); gl.addColorStop(0.55, rgba(S.light, 0)); gl.addColorStop(1, rgba(S.dark, 0.16));
  c.fillStyle = gl; c.fillRect(-140, -40, 600, 530);
  /* Handrücken gewölbt: zur Mitte heller, zu den Rändern dunkler */
  var rg = c.createRadialGradient(258, 318, 10, 252, 330, 150); rg.addColorStop(0, rgba(S.light, 0.18)); rg.addColorStop(0.7, rgba(S.light, 0)); rg.addColorStop(1, rgba(S.dark, 0.1));
  c.fillStyle = rg; c.fillRect(60, 150, 340, 340);
  /* Sehnen: nur angedeutet */
  c.lineCap = 'round';
  for (i = 1; i < 5; i++) {
    var B = bs[i].B, s0 = [236 + (i - 2.5) * 14, 448], m0 = [(s0[0] + B[0]) / 2, (s0[1] + B[1]) / 2 + 6];
    var tg = c.createLinearGradient(s0[0], s0[1], B[0], B[1]); tg.addColorStop(0, rgba(S.light, 0)); tg.addColorStop(0.65, rgba(S.light, 0.16)); tg.addColorStop(1, rgba(S.light, 0));
    c.strokeStyle = tg; [16, 10].forEach(function (lw) { c.lineWidth = lw; c.globalAlpha = 0.2; c.beginPath(); c.moveTo(s0[0], s0[1]); c.quadraticCurveTo(m0[0], m0[1], B[0], B[1] + 22); c.stroke(); }); c.globalAlpha = 1;
  }
  /* Rinnen zwischen den Mittelhandknochen: ganz leicht dunkler, so wirkt der Handrücken gewölbt und plastisch */
  for (i = 1; i < 4; i++) {
    var ma = bs[i].at(0.02, WM[bs[i].f.n][0] / 2), mb = bs[i + 1].at(0.02, -WM[bs[i + 1].f.n][0] / 2), mt = [(ma[0] + mb[0]) / 2, (ma[1] + mb[1]) / 2 + 10], mw = [236 + (i - 1.5) * 14, 440];
    var gg = c.createLinearGradient(mt[0], mt[1], mw[0], mw[1]); gg.addColorStop(0, rgba(S.dark, 0.13)); gg.addColorStop(0.55, rgba(S.dark, 0.06)); gg.addColorStop(1, rgba(S.dark, 0));
    c.strokeStyle = gg; [14, 8].forEach(function (lw) { c.lineWidth = lw; c.globalAlpha = 0.32; c.beginPath(); c.moveTo(mt[0], mt[1]); c.quadraticCurveTo((mt[0] + mw[0]) / 2, (mt[1] + mw[1]) / 2, mw[0], mw[1]); c.stroke(); }); c.globalAlpha = 1;
  }
  /* Kuhle: die Haut sinkt ein, zur tiefsten Stelle etwas dunkler */
  var W = G.web, wd = [(W.c1[0] + W.c2[0]) / 2 * 0.55 + (W.Pi[0] + W.Pt[0]) / 2 * 0.45, (W.c1[1] + W.c2[1]) / 2 * 0.55 + (W.Pi[1] + W.Pt[1]) / 2 * 0.45];
  var wg = c.createRadialGradient(wd[0], wd[1], 2, wd[0], wd[1], 34); wg.addColorStop(0, rgba(S.dark, 0.1)); wg.addColorStop(1, rgba(S.dark, 0));
  c.fillStyle = wg; c.fillRect(wd[0] - 60, wd[1] - 60, 120, 120);
  /* Daumenballen: weiche Wölbung entlang des Mittelhandknochens */
  var tb = c.createRadialGradient(G.mid[0] - G.out[0] * 14, G.mid[1] - G.out[1] * 14, 6, G.mid[0] - G.out[0] * 14, G.mid[1] - G.out[1] * 14, 70); tb.addColorStop(0, rgba(S.light, 0.12)); tb.addColorStop(1, rgba(S.light, 0));
  c.fillStyle = tb; c.fillRect(G.mid[0] - 70, G.mid[1] - 70, 140, 140);
  c.restore();
  /* 3) Finger rund wie Zylinder: Ränder dunkler, Glanzstreifen zur Lichtseite. Zum Knöchel hin läuft das weich aus. */
  var D = L || c;
  if (L) { L.save(); L.setTransform(1, 0, 0, 1, 0, 0); L.clearRect(0, 0, L.canvas.width, L.canvas.height); L.restore(); }
  order.forEach(function (j) {
    var b = bs[j], Wd = WM[b.f.n][3], R = fbox(b);
    D.save(); fingerPath(D, b); D.clip();
    if (L) { D.globalCompositeOperation = 'destination-out'; D.fillStyle = '#000'; D.fillRect(R[0], R[1], R[2], R[3]); D.globalCompositeOperation = 'source-over'; }
    var e0 = b.at(0.5, Wd * 0.62), e1 = b.at(0.5, -Wd * 0.62), cy = D.createLinearGradient(e0[0], e0[1], e1[0], e1[1]);
    cy.addColorStop(0, rgba(S.dark, S.shade * 0.85)); cy.addColorStop(0.2, rgba(S.dark, 0.05)); cy.addColorStop(0.35, rgba(S.light, S.gloss));
    cy.addColorStop(0.55, rgba(S.light, 0.03)); cy.addColorStop(0.84, rgba(S.dark, S.shade * 0.55)); cy.addColorStop(1, rgba(S.dark, S.shade));
    D.fillStyle = cy; D.fillRect(R[0], R[1], R[2], R[3]);
    if (L) {   /* zum Knöchel hin ausblenden */
      var f0 = b.at(j === 0 ? 0.04 : 0.0, 0), f1 = b.at(j === 0 ? 0.3 : 0.24, 0), fd = D.createLinearGradient(f0[0], f0[1], f1[0], f1[1]);
      fd.addColorStop(0, 'rgba(0,0,0,1)'); fd.addColorStop(0.5, 'rgba(0,0,0,.45)'); fd.addColorStop(1, 'rgba(0,0,0,0)');
      D.globalCompositeOperation = 'destination-out'; D.fillStyle = fd; D.fillRect(R[0], R[1], R[2], R[3]);
    }
    D.restore();
  });
  if (L) { c.save(); c.setTransform(1, 0, 0, 1, 0, 0); c.globalCompositeOperation = 'source-atop'; c.drawImage(L.canvas, 0, 0); c.restore(); }
  /* 4) Gelenke, Falten, Nägel */
  order.forEach(function (j) {
    var b = bs[j], Wd = WM[b.f.n][3], th = j === 0, wt = WM[b.f.n][6], R = fbox(b);
    c.save(); fingerPath(c, b); c.clip();
    var joints = th ? [[b.f.pip, 3, 0.56]] : [[b.f.pip, 3, 0.6], [b.f.dip, 2, 0.48]];
    joints.forEach(function (jt) {
      var kj = pose.k ? pose.k[j] : 1, curl = JOINTS ? b.fx.fl : Math.max(0, Math.min(1, (1 - kj) / 0.18));
      var p = b.at(jt[0] - 0.01, Wd * 0.06), hg = c.createRadialGradient(p[0], p[1], 1, p[0], p[1], Wd * 0.55);
      hg.addColorStop(0, rgba(S.light, 0.12 + 0.1 * curl)); hg.addColorStop(1, rgba(S.light, 0)); c.fillStyle = hg; c.fillRect(p[0] - Wd, p[1] - Wd, Wd * 2, Wd * 2);
      c.lineCap = 'round';
      for (var q = 0; q < jt[1]; q++) {
        var cen = (jt[1] - 1) / 2, s = jt[0] + (q - cen) * 0.017, hw = Wd * jt[2] / 2 * (1 - Math.abs(q - cen) * 0.22);
        var p0 = b.at(s, hw), p1 = b.at(s, -hw * 0.9), pm = b.at(s - 0.014, hw * 0.05);
        c.strokeStyle = rgba(S.joint, q === Math.round(cen) ? 0.22 : 0.13); c.lineWidth = q === Math.round(cen) ? 1.6 : 1.1;
        c.beginPath(); c.moveTo(p0[0], p0[1]); c.quadraticCurveTo(pm[0], pm[1], p1[0], p1[1]); c.stroke();
      }
    });
    /* Jedes Fingerglied leicht gewölbt: weiches Licht in der Mitte des Glieds, so wirkt der Finger gegliedert statt wie eine Röhre */
    var segs = th ? [[0.02, b.f.pip], [b.f.pip, 0.97]] : [[0.04, b.f.pip], [b.f.pip, b.f.dip], [b.f.dip, 0.97]];
    segs.forEach(function (sg) {
      var sm = (sg[0] + sg[1]) / 2, cpos = b.at(sm, Wd * 0.1), ra = Math.max(4, (b.fx.P(sg[1]) - b.fx.P(sg[0])) * 0.5), rb = Wd * 0.3;
      c.save(); c.translate(cpos[0], cpos[1]); c.rotate(b.ph); c.scale(ra / rb, 1);
      var eg = c.createRadialGradient(0, 0, 0, 0, 0, rb); eg.addColorStop(0, rgba(S.light, 0.2)); eg.addColorStop(1, rgba(S.light, 0));
      c.fillStyle = eg; c.fillRect(-rb, -rb, rb * 2, rb * 2); c.restore();
    });
    /* Gelenke: ganz leichter Schatten quer über dem Gelenk */
    (th ? [b.f.pip] : [b.f.pip, b.f.dip]).forEach(function (js) {
      var a0 = b.at(js - 0.045, 0), a1 = b.at(js + 0.045, 0), jg = c.createLinearGradient(a0[0], a0[1], a1[0], a1[1]);
      jg.addColorStop(0, rgba(S.joint, 0)); jg.addColorStop(0.5, rgba(S.joint, 0.07)); jg.addColorStop(1, rgba(S.joint, 0));
      c.fillStyle = jg; c.fillRect(R[0], R[1], R[2], R[3]);
    });
    /* Gebeugte Glieder zeigen nach unten, weg vom Licht: Mittel- und Endglied werden je nach Neigung dunkler,
       das Mittelgelenk tritt als heller Knöchel hervor */
    if (JOINTS && b.fx.a > 0.02) {
      var cut = b.fx.cut, dk2 = (1 - b.fx.cs[1]) * B3.dk, dk3 = (1 - b.fx.cs[b.fx.cs.length - 1]) * B3.dk;
      var za = b.at(cut[1], 0), zb = b.at(1, 0), sgg = c.createLinearGradient(za[0], za[1], zb[0], zb[1]);
      sgg.addColorStop(0, rgba(S.dark, 0)); sgg.addColorStop(0.3, rgba(S.dark, dk2)); sgg.addColorStop(0.75, rgba(S.dark, (dk2 + dk3) / 2)); sgg.addColorStop(1, rgba(S.dark, dk3 * 0.8));
      c.fillStyle = sgg; c.fillRect(R[0], R[1], R[2], R[3]);
      var kn = b.at(cut[1], Wd * 0.04), knr = Wd * 0.62, kng = c.createRadialGradient(kn[0], kn[1] - 2, 1, kn[0], kn[1], knr);
      kng.addColorStop(0, rgba(S.light, B3.kn * b.fx.fl)); kng.addColorStop(0.6, rgba(S.light, B3.kn * 0.35 * b.fx.fl)); kng.addColorStop(1, rgba(S.light, 0));
      c.fillStyle = kng; c.fillRect(kn[0] - knr, kn[1] - knr, knr * 2, knr * 2);
      /* unterhalb des Knöchels (zur Kuppe hin) liegt das Mittelglied im Schatten des Gelenks */
      var ks0 = b.at(cut[1] - 0.02, 0), ks1 = b.at(cut[1] + 0.13, 0), ksg = c.createLinearGradient(ks0[0], ks0[1], ks1[0], ks1[1]);
      ksg.addColorStop(0, rgba(S.joint, 0)); ksg.addColorStop(0.18, rgba(S.joint, B3.ks * b.fx.fl)); ksg.addColorStop(1, rgba(S.joint, 0)); c.fillStyle = ksg; c.fillRect(R[0], R[1], R[2], R[3]);
    }
    /* Nagel: schmaler als die Kuppe, mit Nagelbett, heller Kante und Glanz */
    var kc = pose.k ? pose.k[j] : 1, fsh = JOINTS ? 1 : Math.max(0.55, Math.min(1, (kc - 0.7) / 0.3)), capR = wt * 0.47, nl = Math.min(b.La * 0.21, wt * 0.95) * fsh, nw = wt * 0.66, sT = 1 - capR * 0.28 / b.La, sB = sT - nl / b.La;
    var nb0 = b.at(sB + 0.012, nw * 0.4), nb1 = b.at(sB + 0.012, -nw * 0.4), nbm = b.at(sB - 0.008, 0);
    var nt0 = b.at(sT - 0.035, nw * 0.48), nt1 = b.at(sT - 0.035, -nw * 0.48), ntm = b.at(sT + 0.006, 0);
    var md0 = b.at((sB + sT) / 2, nw * 0.53), md1 = b.at((sB + sT) / 2, -nw * 0.53);
    var nailP = function () { c.beginPath(); c.moveTo(nb0[0], nb0[1]); c.quadraticCurveTo(nbm[0], nbm[1], nb1[0], nb1[1]); c.quadraticCurveTo(md1[0], md1[1], nt1[0], nt1[1]); c.quadraticCurveTo(ntm[0], ntm[1], nt0[0], nt0[1]); c.quadraticCurveTo(md0[0], md0[1], nb0[0], nb0[1]); c.closePath(); };
    /* Nagelwall: leichter Schatten um den Nagel */
    nailP(); c.strokeStyle = rgba(S.dark, 0.16); c.lineWidth = 3.2; c.stroke();
    var ng = c.createLinearGradient(nbm[0], nbm[1], ntm[0], ntm[1]); ng.addColorStop(0, rgba(S.nail2, 1)); ng.addColorStop(0.16, rgba(S.edge, 0.9)); ng.addColorStop(0.26, rgba(S.nail, 1)); ng.addColorStop(0.8, rgba(S.nail, 1)); ng.addColorStop(0.9, rgba(S.edge, 1)); ng.addColorStop(1, rgba(S.edge, 1));
    nailP(); c.fillStyle = ng; c.fill(); c.strokeStyle = rgba(S.dark, 0.3); c.lineWidth = 1; c.stroke();
    var g0 = b.at(sB + (sT - sB) * 0.3, nw * 0.2), g1 = b.at(sB + (sT - sB) * 0.72, nw * 0.16);
    c.strokeStyle = 'rgba(255,255,255,.5)'; c.lineWidth = 2.4; c.lineCap = 'round'; c.beginPath(); c.moveTo(g0[0], g0[1]); c.lineTo(g1[0], g1[1]); c.stroke();
    /* Druck: die Kuppe wird etwas dunkler und rötlicher, die gedrückte Taste wirft farbiges Licht auf Kuppe und Seiten */
    var pr = pose.pr ? pose.pr[j] : 0;
    if (pr > 0.05 && refl) {
      c.globalCompositeOperation = 'screen';   /* Licht hellt auf, statt die Haut grau zu färben */
      var tp = b.at(1 - capR * 0.6 / b.La, 0), rgc = c.createRadialGradient(tp[0], tp[1], 2, tp[0], tp[1], Wd * 0.95);
      rgc.addColorStop(0, rgba(refl, 0.42 * pr)); rgc.addColorStop(0.6, rgba(refl, 0.14 * pr)); rgc.addColorStop(1, rgba(refl, 0));
      c.fillStyle = rgc; c.fillRect(tp[0] - Wd, tp[1] - Wd, Wd * 2, Wd * 2);
      var s0 = b.at(0.86, Wd * 0.55), s1 = b.at(0.86, -Wd * 0.55), rim = c.createLinearGradient(s0[0], s0[1], s1[0], s1[1]);
      rim.addColorStop(0, rgba(refl, 0.3 * pr)); rim.addColorStop(0.22, rgba(refl, 0)); rim.addColorStop(0.78, rgba(refl, 0)); rim.addColorStop(1, rgba(refl, 0.3 * pr));
      var r0 = b.at(0.7, 0), r1 = b.at(1, 0); c.save(); c.beginPath(); var q0 = b.at(0.68, Wd), q1 = b.at(0.68, -Wd), q2 = b.at(1.05, -Wd), q3 = b.at(1.05, Wd);
      c.moveTo(q0[0], q0[1]); c.lineTo(q1[0], q1[1]); c.lineTo(q2[0], q2[1]); c.lineTo(q3[0], q3[1]); c.closePath(); c.clip(); c.fillStyle = rim; c.fillRect(R[0], R[1], R[2], R[3]); c.restore();
      c.globalCompositeOperation = 'source-over';
    }
    if (pr > 0.05) { var kp = b.at(1 - capR / b.La, 0), kg = c.createRadialGradient(kp[0], kp[1], 2, kp[0], kp[1], Wd * 0.8); kg.addColorStop(0, 'rgba(150,62,42,' + 0.16 * pr + ')'); kg.addColorStop(1, 'rgba(150,62,42,0)'); c.fillStyle = kg; c.fillRect(kp[0] - Wd, kp[1] - Wd, Wd * 2, Wd * 2); }
    c.restore();
  });
  /* 5) Knöchel auf dem Handrücken: helle Kuppen, dahinter eine kleine Mulde */
  c.save(); c.globalCompositeOperation = 'source-atop';
  for (i = 1; i < 5; i++) {
    var K = bs[i].at(0.0, 0), r = WM[bs[i].f.n][0] * 0.55, kg2 = c.createRadialGradient(K[0] - 3, K[1] - 5, 1, K[0], K[1], r);
    kg2.addColorStop(0, rgba(S.light, 0.26)); kg2.addColorStop(0.55, rgba(S.light, 0.08)); kg2.addColorStop(1, rgba(S.light, 0));
    c.fillStyle = kg2; c.fillRect(K[0] - r, K[1] - r, r * 2, r * 2);
    var Dp = bs[i].at(-0.2, 0), dg = c.createRadialGradient(Dp[0], Dp[1], 1, Dp[0], Dp[1], r);
    dg.addColorStop(0, rgba(S.dark, 0.05)); dg.addColorStop(1, rgba(S.dark, 0)); c.fillStyle = dg; c.fillRect(Dp[0] - r, Dp[1] - r, r * 2, r * 2);
  }
  /* Zwischen den Fingern: kleine Schatten, so wachsen die Finger plastisch aus der Hand */
  for (i = 1; i < 4; i++) {
    var va = bs[i].at(0.1, WM[bs[i].f.n][1] / 2), vb = bs[i + 1].at(0.1, -WM[bs[i + 1].f.n][1] / 2), vc = [(va[0] + vb[0]) / 2, (va[1] + vb[1]) / 2 + 4];
    var vg = c.createRadialGradient(vc[0], vc[1], 1, vc[0], vc[1], 22); vg.addColorStop(0, rgba(S.dark, 0.2)); vg.addColorStop(1, rgba(S.dark, 0));
    c.fillStyle = vg; c.fillRect(vc[0] - 24, vc[1] - 24, 48, 48);
  }
  var TM = bs[0].at(0.0, 3), tg2 = c.createRadialGradient(TM[0], TM[1], 1, TM[0], TM[1], 30); tg2.addColorStop(0, rgba(S.light, 0.24)); tg2.addColorStop(1, rgba(S.light, 0));
  c.fillStyle = tg2; c.fillRect(TM[0] - 32, TM[1] - 32, 64, 64);
  /* Handgelenk läuft weich aus */
  c.globalCompositeOperation = 'destination-out';
  /* Ausblenden: quer zur Hand, standardmäßig am Handgelenk; die App gibt die Tastenkante vor (O.fade = [Beginn, Ende] in Bildpunkten der Hand) */
  var fa = O && O.fade ? O.fade[0] : 405, fb = O && O.fade ? O.fade[1] : 478;
  fb = Math.min(fb, 478); fa = Math.min(fa, fb - 20);
  var wf = c.createLinearGradient(0, fa, 0, fb); wf.addColorStop(0, 'rgba(0,0,0,0)'); wf.addColorStop(0.45, 'rgba(0,0,0,.2)'); wf.addColorStop(0.8, 'rgba(0,0,0,.72)'); wf.addColorStop(1, 'rgba(0,0,0,1)');
  c.fillStyle = wf; c.fillRect(-160, fa - 2, 680, 600);
  c.restore();
}
/* ---- Referenz-Stil (10.12.2026): so wie die Hände auf Marvins Referenzbildern der Spielansicht (Spezifikation 8.1) ----
   Gezeichnete Hand von oben mit fast gestreckten Fingern. Dunkle runde Kontur, innen an der Lichtseite ein heller Saum,
   weiche Verläufe (Knöchel hell, zum Handgelenk dunkler; Licht kommt von links), deutlich in der Handfarbe getönt,
   dunkle Fugen zwischen den Fingern, unter dem Handgelenk nur zwei dünne Unterarmlinien. Kein Nagel, keine Falten.
   c: Zielfläche, M und N: Hilfsflächen gleicher Größe (gleiche Verschiebung wie c). Alles in Fotokoordinaten. */
function mixc(a, b, t) { return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t]; }
function mulc(a, k) { return [a[0] * k, a[1] * k, a[2] * k]; }
function rgbi(c, a) { return 'rgba(' + Math.round(c[0]) + ',' + Math.round(c[1]) + ',' + Math.round(c[2]) + ',' + a + ')'; }
function hueOf(c) {
  var r = c[0] / 255, g = c[1] / 255, b = c[2] / 255, mx = Math.max(r, g, b), mn = Math.min(r, g, b), d = mx - mn, h;
  if (d < 0.08) return -1;
  if (mx === r) h = ((g - b) / d) % 6; else if (mx === g) h = (b - r) / d + 2; else h = (r - g) / d + 4;
  h *= 60; return h < 0 ? h + 360 : h;
}
/* neutrale Haut #E8B394 (Spezifikation), Farbstich je Zone nach den Messwerten der Referenz */
/* Runde 32 (Prüfer r38: Kontur der blauen Hand fast schwarzblau #1B1F3E, Hände wie Aufkleber): Kontur in dunklem Hautton #3A2622 mit etwas Handfarbe wie im Referenzbild */
var SKIN0 = [232, 179, 148];
function refPalette(col, skin) {
  var sk = skin || SKIN0, h = hueOf(col);
  /* warme Handfarben (Rot, Orange, Pink) tönen kräftig wie im Bild; kalte (Grün, Türkis, Blau) nur leicht: die Haut bleibt Haut */
  var wk = h < 0 ? 0.45 : (h <= 55 || h >= 285) ? 1 : (h < 80 || h > 260) ? 0.45 : 0.18;   /* Runde 8 (Prüfer r12): stärker gemischt wurde die Haut grau oder oliv; kalte Farben kommen jetzt als Lichtkante dazu (rim) */
  var t = function (k) { return mixc(sk, col, Math.min(0.9, k * wk)); };
  /* Pink (rechte Hand im Glut-Thema): Handrücken nur leicht, Finger kräftig getönt (Spezifikation 8.1: 13 bis 26 % bzw. 50 bis 100 %) */
  if (wk > 0.9 && (h >= 285 || h < 12)) return {
    knuckle: mixc(t(0.16), [255, 214, 190], 0.2), base: t(0.13), wrist: mulc(t(0.2), 0.93), wrist2: mulc(t(0.3), 0.78),
    light: mixc(t(0.3), [255, 220, 214], 0.38), shade: mulc(t(0.5), 0.86), finger: t(0.3), tip: mixc(t(0.62), [255, 210, 222], 0.25),
    line: mixc(mulc(col, 0.4), [58, 30, 34], 0.62), gap: mixc(mulc(col, 0.2), [22, 6, 8], 0.55),
    arm: mixc(t(0.4), [110, 50, 60], 0.5), armFill: mixc(mulc(col, 0.12), [48, 28, 34], 0.85),
    rim: mixc(col, [255, 225, 235], 0.35)   /* Runde 37 (Prüfer r43: rechte Glut-Hand wie ein rosa Handschuh, Rücken #E89491; Spezifikation 8.1 #F3A596, Referenz Thema 3 rot beleuchtete Haut): Haut bleibt Haut, Pink an Kuppen und als Lichtkante */
  };
  return {
    knuckle: mixc(t(0.3), [255, 214, 150], 0.2), base: t(0.34), wrist: mulc(t(0.42), 0.92), wrist2: mulc(t(0.5), 0.74),
    light: mixc(t(0.2), [255, 236, 186], 0.55), shade: mulc(t(0.62), 0.8), finger: t(0.46), tip: mixc(t(0.36), [255, 232, 150], 0.48),
    line: mixc(mulc(col, 0.38), [58, 38, 34], 0.66), gap: mixc(mulc(col, 0.2), [22, 6, 8], 0.55),
    arm: mixc(t(0.45), [120, 64, 40], 0.45), armFill: mixc(mulc(col, 0.12), [52, 32, 25], 0.85),
    rim: wk > 0.9 ? null : mixc(col, [255, 255, 255], 0.3)   /* kalte Handfarbe als helle Kante an der Lichtseite, die Haut bleibt warm */
  };
}
function drawRef(c, M, N, pose, O) {
  /* Referenzbild: kräftigere Finger (etwa 0,9 Tastenbreiten) als im Foto; nur beim Zeichnen, der Planer bleibt gleich */
  var fwm = O.fwm || 1, WM0 = {};
  if (fwm !== 1) Object.keys(WM).forEach(function (k) { WM0[k] = WM[k]; var m = k === 'thumb' ? 1 + (fwm - 1) * 0.5 : fwm; WM[k] = WM[k].map(function (w) { return w * m; }); });
  WRT = (O.wy || O.wt) ? O : null;
  try { return drawRef0(c, M, N, pose, O); } finally { WRT = null; if (fwm !== 1) Object.keys(WM0).forEach(function (k) { WM[k] = WM0[k]; }); }
}
/* Handgelenk nach Referenz: kürzerer Handrücken, zum Gelenk schmaler (O.wy Anhebung, O.wt Verjüngung, in Fotopunkten) */
var WRT = null;
function wristT(p, O) {
  var wy = O.wy || 0, wt = O.wt || 0; if (!wy && !wt) return p;
  var ty = O.wty || 340, t = Math.max(0, Math.min(1, (p[1] - ty) / (470 - ty)));   /* O.wty: ab hier wird schmaler (Grafikkarten-Hand Prüfrunde 7: Taille am Handgelenk) */   /* Runde 10: über die ganze untere Handhälfte, die Seiten laufen gerade zum Gelenk statt unten rund einzuknicken */
  t = t * t * (3 - 2 * t);
  return [262 + (p[0] - 262) * (1 - wt * t), p[1] - wy * t];
}
function drawRef0(c, M, N, pose, O) {
  var J0 = JOINTS; JOINTS = false;   /* gestreckte Finger: die sichtbare Länge kürzt den Finger gleichmäßig, ohne Gelenkknicke */
  KNR = O.kn || 0;
  var bs = bones(pose), G = palmGeom(bs, pose);
  JOINTS = J0; KNR = 0;
  /* Runde 10 (Prüfer r14, Referenzhand): Handgelenk mit klaren Ecken statt rundem Fäustlingsboden, die Unterarmlinien setzen genau dort an */
  if (O.wy || O.wt) { var nP = G.palm.length; G.palm.splice(nP - 3, 3, [185, 468], [193, 474], [255, 476], [327, 472]); G.palm = G.palm.map(function (p) { return wristT(p, O); }); }
  var P = O.pal, ow = O.ow, order = [0, 4, 3, 2, 1], i, j, dev = c.getTransform(), CW = c.canvas.width, CH = c.canvas.height, BIG = CW + CH + 400;
  /* Licht von links auf dem Bildschirm: bei der rechten Hand ist das die Daumenseite, bei der gespiegelten linken die Kleinfingerseite */
  var Ls = O.mir ? 1 : -1;   /* Richtung zur Lichtseite in Fotokoordinaten (x) */
  /* Runde 51 (Prüfer 51: Spielhände blasser als die Referenz, Glut links Sättigung 0,47 bis 0,53 gegen T3 0,73, rechts 0,36 bis 0,38 gegen 0,53, Median L 177 bis 186 gegen T5 156):
     Mitteltöne satter und etwas dunkler (Farbton bleibt, Abstand zum hellsten Kanal mal ks, Helligkeit mal kv); Licht- und Glanztöne bleiben, so wächst das Volumen eher */
  var deep = function (c, ks, kv) { var mx = Math.max(c[0], c[1], c[2]); return c.map(function (v) { return Math.max(0, (mx - (mx - v) * ks) * kv); }); };
  P = Object.assign({}, P, { knuckle: deep(P.knuckle, 1.3, 0.94), base: deep(P.base, 1.3, 0.91), wrist: deep(P.wrist, 1.3, 0.91), wrist2: deep(P.wrist2, 1.3, 0.91),
    finger: deep(P.finger, 1.25, 0.92), tip: deep(P.tip, 1.2, 0.96), shade: deep(P.shade, 1.15, 1) });
  /* Runde 52 (Prüfer r58: Hände zu hell und zu gelb, linke Hand Median L 178 bis 182 #EBA765, Referenz 5 L 154 #D1866B, Referenz 3 L 86 #94402A): Mitteltöne etwa 15 % dunkler und röter
     (Grün stärker gesenkt als Rot, Blau fast gehalten: der Ton rückt von Gelborange zu Rotbraun, bleibt aber Haut); auch das Licht etwas weniger gelb */
  var redd = function (c, k) { return [c[0] * k, c[1] * k * 0.87, c[2] * k * 0.97]; };
  P = Object.assign({}, P, { knuckle: redd(P.knuckle, 0.87), base: redd(P.base, 0.85), wrist: redd(P.wrist, 0.85), wrist2: redd(P.wrist2, 0.85), finger: redd(P.finger, 0.87), tip: redd(P.tip, 0.9),
    shade: redd(P.shade, 0.92), light: [P.light[0], P.light[1] * 0.93, P.light[2] * 0.9] });
  /* orange Handfarben (Farbton 10 bis 55: linke Hand in Glut, Kristall, Mondnacht, Klassik) färben die Haut gelb und hell (Messung links L 170, Farbton 28 gegen Referenz 5 L 154, Farbton 16): dort noch etwas tiefer und röter */
  var hco = hueOf(O.col || [0, 0, 0]);
  if (hco >= 10 && hco <= 55) { var or2 = function (c) { return [c[0] * 0.93, c[1] * 0.86, c[2] * 0.9]; }; P = Object.assign({}, P, { knuckle: or2(P.knuckle), base: or2(P.base), wrist: or2(P.wrist), wrist2: or2(P.wrist2), finger: or2(P.finger), tip: or2(P.tip), light: or2(P.light) }); }
  /* Runde 49 (Prüfer r55: Handrücken Spanne P5 bis P95 links etwa 50, rechts etwa 39, eigene Messung ohne Randsaum; Spielhand-Referenzen 63 und 72, Thema 5 83, Thema 3 113): tiefer Schattenton (Hautfarbe dunkler und satter, nicht grau) und heller Glanzton für Licht- und Schattenseite */
  /* Runde 54 (Prüfer: Haut S 0,59 bis 0,61 gegen Referenz 5 0,50 und Referenz 3 0,57): Mitteltöne leicht entsättigt (Abstand zum hellsten Kanal mal 0,8), die Farbkante bleibt satt */
  var dsat = function (c) { var mx = Math.max(c[0], c[1], c[2]); return c.map(function (v) { return (mx - (mx - v) * 0.8) * 0.9; }); };   /* mal 0,9: Grat und Licht von oben heben die Hand sonst um 10 bis 20 L über die bestätigte Helligkeit */
  P = Object.assign({}, P, { knuckle: dsat(P.knuckle), base: dsat(P.base), wrist: dsat(P.wrist), wrist2: dsat(P.wrist2), finger: dsat(P.finger), tip: dsat(P.tip) });
  var dk = [P.shade[0] * 0.9, P.shade[1] * 0.7, P.shade[2] * 0.58], hi = mixc(P.light, [255, 246, 232], 0.4);
  var shapes = function (x, fn) { order.forEach(function (q) { fingerPath(x, bs[q]); fn(); }); x.beginPath(); spline(x, G.palm, true); x.closePath(); fn(); webPath(x, G.web); fn(); };
  /* 6.5.2: Rahmen um die ganze Haut in Gerätepixeln (großzügig). Schritte, die nur auf der Haut wirken, rechnen nur darin statt auf der ganzen Fläche */
  var HB = (function () {
    var pts = G.palm.concat(G.web.inner, [G.web.Pi, G.web.Pt, G.web.c1, G.web.c2]), x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9;
    for (var q = 0; q < 5; q++) { var rq = WM[bs[q].f.n][0] * 0.8 + 10, s0 = q === 0 ? -1.05 : -0.25; [[s0, rq], [s0, -rq], [1.05, rq], [1.05, -rq]].forEach(function (e) { pts.push(bs[q].at(e[0], e[1])); }); }
    pts.forEach(function (p) { var X = dev.a * p[0] + dev.c * p[1] + dev.e, Y = dev.b * p[0] + dev.d * p[1] + dev.f; if (X < x0) x0 = X; if (X > x1) x1 = X; if (Y < y0) y0 = Y; if (Y > y1) y1 = Y; });
    x0 = Math.max(0, Math.floor(x0) - 24); y0 = Math.max(0, Math.floor(y0) - 24); x1 = Math.min(CW, Math.ceil(x1) + 24); y1 = Math.min(CH, Math.ceil(y1) + 24);
    return [x0, y0, Math.max(0, x1 - x0), Math.max(0, y1 - y0)];
  })();
  /* 1) Haut auf M: eine Fläche ohne Nähte, dann Verläufe nur auf der Haut */
  M.save(); M.setTransform(1, 0, 0, 1, 0, 0); M.globalCompositeOperation = 'source-over'; M.clearRect(0, 0, CW, CH); M.restore();
  M.save(); M.setTransform(dev);
  var gv = M.createLinearGradient(0, 205, 0, 476);
  gv.addColorStop(0, rgbi(P.knuckle, 1)); gv.addColorStop(0.42, rgbi(P.base, 1)); gv.addColorStop(0.86, rgbi(P.wrist, 1)); gv.addColorStop(1, rgbi(P.wrist2, 1));
  /* 6.5.2: die Verläufe auf der Haut (waagerechtes Licht, Wölbung, Licht von oben) hängen nicht von der Fingerstellung ab. Sie liegen einmal fertig auf einer
     eigenen Fläche; je Bild wird nur die Handform gefüllt und diese Fläche hineingesetzt (gleiches Ergebnis: auf der Haut wirkt jeder Schritt wie bisher nur innen) */
  var skinG = function (M) {
  /* waagerecht: Lichtseite heller, Gegenseite dunkler (etwa 3 Tastenbreiten Übergang) */
  var xl = Ls > 0 ? 400 : 70, xr = Ls > 0 ? 70 : 400, gh = M.createLinearGradient(xl, 0, xr, 0);
  gh.addColorStop(0, rgbi(hi, 0.72)); gh.addColorStop(0.35, rgbi(P.light, 0.08)); gh.addColorStop(0.62, rgbi(P.shade, 0)); gh.addColorStop(1, rgbi(P.shade, 0.62));   /* Runde 49 (Prüfer r55: Handrücken Spanne P5 bis P95 44 bis 47, Referenz Thema 5 83, Thema 3 113): Licht- und Schattenseite kräftiger */
  M.fillStyle = gh; M.fillRect(-200, -100, 800, 700);
  /* Handrücken leicht gewölbt: in der Mitte etwas heller */
  var rb = M.createRadialGradient(262 + Ls * 18, 318, 8, 258, 330, 150); rb.addColorStop(0, rgbi(hi, 0.42));   /* Runde 54 (Prüfer: Hände flach): Licht von oben auf den Handrücken kräftiger */   /* Runde 49: Mittelhand stärker gewölbt */ rb.addColorStop(0.7, rgbi(P.light, 0)); rb.addColorStop(1, rgbi(P.shade, 0.12));
  M.fillStyle = rb; M.fillRect(60, 150, 400, 360);
  /* Runde 55 (Prüfer: Handrücken-Mitte zu dunkel und zu satt): zweites weiches Licht von oben auf die untere Mitte des Handrückens, warm und wenig satt */
  /* Runde 56 (Prüferkasten Handrücken-Mitte nach Runde 55 noch L 115 bis 126 gegen Ziel etwa 140): dieses Licht breiter und kräftiger, noch weniger satt; Ränder, Mulden und Fugen bleiben dunkel */
  var rb2 = M.createRadialGradient(262 + Ls * 10, 405, 4, 262, 408, 108), rl2 = mixc(P.light, [234, 208, 190], 0.45); rb2.addColorStop(0, rgbi(rl2, 0.7)); rb2.addColorStop(0.55, rgbi(rl2, 0.36));   /* Runde 57b (Koordinator: Fläche im Prüferkasten L 128 bis 146, Ziel 145 bis 150): Licht von oben kräftiger, wenig satt, Knöchel und Finger bleiben */ rb2.addColorStop(1, rgbi(P.light, 0));
  M.fillStyle = rb2; M.fillRect(130, 290, 270, 220);
  };
  var rl2 = mixc(P.light, [234, 208, 190], 0.45);
  if (LORES) {
    var skK = [CW, CH, dev.a, dev.b, dev.c, dev.d, dev.e, dev.f, Ls, P.knuckle, P.base, P.wrist, P.wrist2, P.light, P.shade, hi].join(',');
    var SKc = SKC[skK];
    if (!SKc) {
      var SKx = mkc(CW, CH).getContext('2d'); SKx.setTransform(dev);
      var gv2 = SKx.createLinearGradient(0, 205, 0, 476); gv2.addColorStop(0, rgbi(P.knuckle, 1)); gv2.addColorStop(0.42, rgbi(P.base, 1)); gv2.addColorStop(0.86, rgbi(P.wrist, 1)); gv2.addColorStop(1, rgbi(P.wrist2, 1));
      SKx.fillStyle = gv2; SKx.fillRect(-3000, -3000, 7000, 7000); skinG(SKx);
      SKc = SKC[skK] = SKx.canvas; SKK.push(skK); if (SKK.length > 4) delete SKC[SKK.shift()];
    }
    M.fillStyle = '#000'; shapes(M, function () { M.fill(); });
    M.globalCompositeOperation = 'source-in'; M.save(); M.setTransform(1, 0, 0, 1, 0, 0); M.drawImage(SKc, 0, 0); M.restore();
    M.globalCompositeOperation = 'source-atop';
  } else {
    M.fillStyle = gv; shapes(M, function () { M.fill(); });
    M.globalCompositeOperation = 'source-atop';
    skinG(M);
  }
  /* Runde 32: zweite Toon-Stufe wie im Referenzbild Thema 5: harte Schattenfläche auf der Gegenseite des Handrückens, Kante schräg vom Mittelknöchel zum Handgelenk; dazu angedeutete Sehnen */
  var sdx = -Ls;
  /* Runde 50 (Prüfer: helle Sehnenstriche wirken auf der dunkleren Schattenseite wie Kratzer): Sehnen zuerst, der Kernschatten deckt sie auf der Schattenseite weich zu */
  M.lineCap = 'round';
  for (i = 1; i < 5; i++) {
    var Kt = bs[i].at(0.06 + (O.kn || 0) / bs[i].La, 0), Wb = [262 + (Kt[0] - 262) * 0.45, 400], Km = [Kt[0] + (Wb[0] - Kt[0]) * 0.18, Kt[1] + (Wb[1] - Kt[1]) * 0.18];
    var sg = M.createLinearGradient(Km[0], Km[1], Wb[0], Wb[1]); sg.addColorStop(0, rgbi(P.shade, 0.15)); sg.addColorStop(1, rgbi(P.shade, 0));   /* Runde 40 (Prüfer r46: Sehnen lesen sich wie durchscheinende zweite Finger): halb so stark */
    M.strokeStyle = sg; M.lineWidth = 5; M.beginPath(); M.moveTo(Km[0] - sdx * 3, Km[1]); M.lineTo(Wb[0] - sdx * 3, Wb[1]); M.stroke();
    /* Runde 59 (Auftrag: Strecksehnen als vier weiche Grate von den Knöcheln fächerförmig zum Handgelenk, oben ein schmaler Glanz, seitlich ein weicher Schatten): Schatten neben dem Grat zur Schattenseite */
    var tsg2 = M.createLinearGradient(Km[0], Km[1], Wb[0], Wb[1]); tsg2.addColorStop(0, rgbi(dk, 0)); tsg2.addColorStop(0.12, rgbi(dk, 0.2)); tsg2.addColorStop(0.7, rgbi(dk, 0.12)); tsg2.addColorStop(1, rgbi(dk, 0));   /* dk: der gedeckte Ton dkc entsteht erst weiter unten */
    M.strokeStyle = tsg2; M.lineWidth = 7; M.beginPath(); M.moveTo(Km[0] + sdx * 6, Km[1]); M.lineTo(Wb[0] + sdx * 6, Wb[1]); M.stroke();
    var lg = M.createLinearGradient(Km[0], Km[1], Wb[0], Wb[1]); lg.addColorStop(0, rgbi(P.light, 0.13)); lg.addColorStop(1, rgbi(P.light, 0));
    M.strokeStyle = lg; M.lineWidth = 8;   /* Runde 57: Sehnen als schmalere, klarere Grate zwischen den Tälern */   /* Runde 55 (Prüfer: dünne weiße Striche wie Kratzer): Sehnenlicht breit und weich */ M.beginPath(); M.moveTo(Km[0] + Ls * 5, Km[1]); M.lineTo(Wb[0] + Ls * 5, Wb[1]); M.stroke();
    var tcg = M.createLinearGradient(Km[0], Km[1], Wb[0], Wb[1]); tcg.addColorStop(0, rgbi(hi, 0)); tcg.addColorStop(0.3, rgbi(hi, 0)); tcg.addColorStop(0.45, rgbi(hi, 0.26)); tcg.addColorStop(0.75, rgbi(hi, 0.14)); tcg.addColorStop(1, rgbi(hi, 0));
    M.strokeStyle = tcg; M.lineWidth = 2.8; M.beginPath(); M.moveTo(Km[0] + Ls * 2, Km[1]); M.lineTo(Wb[0] + Ls * 2, Wb[1]); M.stroke();   /* Runde 59: schmaler Glanz oben auf der Sehne */
  }
  /* Runde 50 (Prüfer: die harte Schattenkante lief als gerade Linie über Hand und Daumenansatz, Polygonknick): Kernschatten mit gewölbter Grenze wie bei einer runden Mittelhand
     (zur Lichtseite ausgebaucht, oben zum Mittelknöchel und am Gelenk zur Kante zurück), weiche Kante etwa 8 pt. Auf der Hilfsfläche N weichgezeichnet,
     am Daumen ab der Schwimmhaut ausgeblendet; der Daumen bekommt unten im Fingerschritt seine eigene kleine Schattenseite. Stärke wie Runde 49 (0,3 an den Knöcheln bis 0,86 am Gelenk) */
  var dsc = Math.hypot(dev.a, dev.b);   /* Gerätepixel je Fotoeinheit */
  var NC = N, cf = 1, BIGc = BIG;   /* 6.5.1: der Kernschatten ist etwa 5 Gerätepixel weich, er entsteht in halber Auflösung */
  if (LORES) { cf = 2; NC = scr('nc', Math.ceil(CW / cf), Math.ceil(CH / cf)); BIGc = NC.canvas.width + NC.canvas.height + 400; }
  NC.save(); NC.setTransform(1, 0, 0, 1, 0, 0); NC.globalCompositeOperation = 'source-over'; NC.clearRect(0, 0, NC.canvas.width, NC.canvas.height);
  NC.setTransform(dev.a / cf, dev.b / cf, dev.c / cf, dev.d / cf, dev.e / cf - BIGc, dev.f / cf);
  var spg = NC.createLinearGradient(0, 196, 0, 482); spg.addColorStop(0, 'rgba(0,0,0,0.22)'); spg.addColorStop(0.2, 'rgba(0,0,0,0.5)'); spg.addColorStop(0.32, 'rgba(0,0,0,0.86)');   /* Runde 51: an den Knöcheln leichter, die Fingermulden bleiben bei dunkleren Mitteltönen über L 130 */ spg.addColorStop(1, 'rgba(0,0,0,1)');
  /* Runde 55 (Prüfer: Handrücken-Mitte L 96 bis 110, S 0,61 bis 0,64 gegen Referenz 5 bis 7 L 135 bis 155, S 0,50 bis 0,59): Kernschatten leichter und weniger satt
     (Schattenton zu einem gedeckten Braun gemischt); die Ränder werden dafür in Schritt 2 dunkler, der Median der ganzen Hand steigt so nicht */
  var dkc = mixc(dk, [120, 84, 72], 0.3);
  NC.shadowColor = rgbi(dkc, Ls < 0 ? 0.6 : 0.55); NC.shadowBlur = 13 * dsc / cf;   /* rechte Hand etwas kräftiger (Spanne rechts 78 bis 82 gegen links 91) */ NC.shadowOffsetX = BIGc; NC.shadowOffsetY = 0;
  NC.beginPath(); NC.moveTo(262 + sdx * 4, 140); NC.lineTo(262 + sdx * 4, 196); NC.bezierCurveTo(262 - sdx * 8, 300, 262 + sdx * 8, 410, 262 + sdx * 50, 500); NC.lineTo(262 + sdx * 50, 560); NC.lineTo(262 + sdx * 470, 560); NC.lineTo(262 + sdx * 470, 140); NC.closePath();
  NC.fillStyle = spg; NC.fill();
  NC.shadowColor = 'rgba(0,0,0,0)'; NC.shadowBlur = 0; NC.shadowOffsetX = 0;
  NC.setTransform(dev.a / cf, dev.b / cf, dev.c / cf, dev.d / cf, dev.e / cf, dev.f / cf); NC.globalCompositeOperation = 'destination-out';
  var T0 = bs[0], twh = WM.thumb[0] * 0.62, ta = T0.at(0.02, 0), tb = T0.at(0.3, 0), tgm = NC.createLinearGradient(ta[0], ta[1], tb[0], tb[1]);
  tgm.addColorStop(0, 'rgba(0,0,0,0)'); tgm.addColorStop(1, 'rgba(0,0,0,1)');
  var q0 = T0.at(-0.05, twh), q1 = T0.at(1.25, twh), q2 = T0.at(1.25, -twh), q3 = T0.at(-0.05, -twh);
  NC.fillStyle = tgm; NC.beginPath(); NC.moveTo(q0[0], q0[1]); NC.lineTo(q1[0], q1[1]); NC.lineTo(q2[0], q2[1]); NC.lineTo(q3[0], q3[1]); NC.closePath(); NC.fill();
  NC.restore();
  M.save(); M.setTransform(1, 0, 0, 1, 0, 0); M.drawImage(NC.canvas, 0, 0, NC.canvas.width * cf, NC.canvas.height * cf); M.restore();
  /* Runde 51 (Prüfer 51, Vorschlag Tastenlicht von unten): farbiges Licht aus dem Spiegelboden in die untere Handhälfte, auch in den Schatten (farbiges Rücklicht statt Grau); nur bei warmen Handfarben, kalte Handfarben lassen die Haut warm */
  var hcl = hueOf(O.col || [0, 0, 0]);
  var blg = null; if (hcl >= 0 && (hcl <= 55 || hcl >= 285)) { var bcl = mixc(O.col, [190, 50, 30], 0.4); blg = M.createLinearGradient(0, 300, 0, 470); blg.addColorStop(0, rgbi(bcl, 0)); blg.addColorStop(1, rgbi(bcl, 0.08));   /* Runde 52: Rücklicht tiefer und röter (Referenz 3 unten rotbraun); Runde 56: schwächer, die untere Handrücken-Mitte (Prüferkasten) bleibt heller */ M.fillStyle = blg; M.fillRect(-100, 300, 700, 260); }
  /* Runde 54 (Prüfer: Hände flach; Auftrag weiche Schattierung zum Handgelenk): der Handrücken fällt unten zum Gelenk hin ab */
  var wsg = M.createLinearGradient(0, 385, 0, 478); wsg.addColorStop(0, rgbi(dkc, 0)); wsg.addColorStop(1, rgbi(dkc, 0.07));   /* Runde 55: leichter, Handrücken-Mitte heller; Runde 56: noch einmal halbiert */ M.fillStyle = wsg; M.fillRect(-100, 385, 700, 120);
  /* Runde 57b: dasselbe Licht von oben noch einmal schwach über dem Kernschatten, nur auf der unteren Handrücken-Mitte (Fläche Richtung L 145 bis 150); Finger, Gelenke und Knöchel liegen außerhalb */
  var rb3 = M.createRadialGradient(262, 412, 4, 262, 412, 92); rb3.addColorStop(0, rgbi(rl2, 0.26)); rb3.addColorStop(0.6, rgbi(rl2, 0.12)); rb3.addColorStop(1, rgbi(rl2, 0)); M.fillStyle = rb3; M.fillRect(160, 310, 210, 200);
  /* Runde 49: Glanzfläche auf der Lichtseite des Handrückens entlang der Mittelhandknochen (Spielhand-Referenz rechts: helle Zone neben der Daumenseite, links an der Kleinfingerseite); rechts kräftiger, dort deckt der Daumen die Handkante und die Lichtkante fehlt auf dem Handrücken */
  M.save(); M.translate(262 + Ls * 58, 335); M.rotate(Ls * 0.12); M.scale(1, 2.6);
  var glz = M.createRadialGradient(0, 0, 1, 0, 0, 34); var gw = mixc(hi, [255, 255, 250], 0.35), ga = Ls < 0 ? (blg ? 1 : 0.92) : 0.7;   /* Runde 50: rechts 0,85 (vorher 0,75); Runde 51: rechts 0,92, mit farbigem Bodenlicht 1, links 0,7 (Teich rechts sonst über 100), damit das Volumen bei dunkleren Mitteltönen bleibt */ glz.addColorStop(0, rgbi(gw, ga)); glz.addColorStop(0.55, rgbi(gw, ga * 0.4)); glz.addColorStop(1, rgbi(gw, 0));
  M.fillStyle = glz; M.fillRect(-40, -40, 80, 80); M.restore();
  /* Finger: kräftiger getönt, zur Kuppe heller, rund wie ein Zylinder (Lichtseite hell, Gegenseite dunkel) */
  var fingerDet = function (M, b, i, pr) {
    var wm = WM[b.f.n][3], R = fbox(b);
    M.save(); fingerPath(M, b); M.clip();
    var p0 = b.at(i === 0 ? -0.2 : 0.02, 0), p1 = b.at(1, 0), gf = M.createLinearGradient(p0[0], p0[1], p1[0], p1[1]);
    gf.addColorStop(0, rgbi(P.finger, 0)); gf.addColorStop(0.3, rgbi(P.finger, 0.5)); gf.addColorStop(0.72, rgbi(P.finger, 0.45)); gf.addColorStop(1, rgbi(P.tip, 0.8 + 0.2 * pr));
    M.fillStyle = gf; M.fillRect(R[0], R[1], R[2], R[3]);
    var sl = Ls;   /* nrm zeigt zur Kleinfingerseite (+x im Foto), Ls ebenso */
    /* Runde 54 (Prüfer: Hände wie flache Aufkleber; Referenz 3 und 5: heller Grat entlang jedes Fingers, dunkle Flanken): Zylinder mit Grat etwas zur Lichtseite, beide Flanken dunkler.
       Ersetzt den Glanz an der Lichtkante der Runden 49 und 53 */
    /* Runde 55 (Prüfer: die Fingergrate sind dünne weiße Striche, wirken wie Kratzer; Vorschlag Grat 3 bis 4 pt breit und weich): breite weiche Glanzbahn über etwa ein Drittel
       der Fingerbreite, warm getönt (Licht- und Glanzton gemischt), Flanken wie in Runde 54 */
    var rdg = mixc(P.light, hi, 0.45);
    /* Runde 57 (Prüfer 56: die breiten Lichtbahnen auf den Fingern wirken verwischt; Auftrag Glanzkante 2 bis 3 pt, weich, aber klar begrenzt, dazu dunklere Flanke): schmale Glanzkante
       statt der breiten Bahn aus Runde 55, Farbton wie Runde 55 (warm, nicht weiß); ersetzt den Querverlauf der Runden 54 und 55.
       Die Glanzkante als Strich entlang der Fingerachse (etwas zur Lichtseite): beginnt weich über dem Knöchel, läuft nicht als Streifen in den Handrücken */
    var rgA = b.at(0.1, sl * wm * 0.24), rgB = b.at(0.93, sl * wm * 0.2), rgl = function (a) { var g = M.createLinearGradient(rgA[0], rgA[1], rgB[0], rgB[1]); g.addColorStop(0, rgbi(rdg, 0)); g.addColorStop(0.16, rgbi(rdg, a)); g.addColorStop(0.85, rgbi(rdg, a * 0.9)); g.addColorStop(1, rgbi(rdg, 0)); return g; };
    if (i === 0) {   /* Runde 50: Daumen rund über zwei weiche Ellipsen (Licht- und eigene kleine Schattenseite) statt des Zylinderverlaufs; der endete an der inneren Daumengrenze im Handrücken mit harter Kante */
      var tan = Math.atan2(b.u[1], b.u[0]);
      [[sl * wm * 0.34, hi, 0.5], [-sl * wm * 0.4, dk, 0.62]].forEach(function (e) {
        var tc = b.at(0.62, e[0]); M.save(); M.translate(tc[0], tc[1]); M.rotate(tan); M.scale(2.3, 1);
        var tsg = M.createRadialGradient(0, 0, 1, 0, 0, 30); tsg.addColorStop(0, rgbi(e[1], e[2])); tsg.addColorStop(0.6, rgbi(e[1], e[2] * 0.6)); tsg.addColorStop(1, rgbi(e[1], 0));
        M.fillStyle = tsg; M.fillRect(-32, -32, 64, 64); M.restore();
      });
    } else {
      /* Flanken nicht mehr als Querverlauf über das ganze Fingerrechteck (der endete unter dem Knöchel als heller Kasten im Handrücken), sondern als Striche an den Fingerkanten,
         die über dem Knöchel weich einsetzen: Schattenflanke in vier Lagen (dunkel zur Kante), Lichtseite schwach */
      var flk = function (side, col, a, n) { var fA = b.at(0.02, side * wm * 0.5), fB = b.at(0.98, side * wm * 0.42), fg = M.createLinearGradient(fA[0], fA[1], fB[0], fB[1]);
        fg.addColorStop(0, rgbi(col, 0)); fg.addColorStop(0.16, rgbi(col, a)); fg.addColorStop(1, rgbi(col, a)); M.strokeStyle = fg; M.lineCap = 'butt';
        for (var q = 0; q < n; q++) { M.lineWidth = wm * (0.62 - q * 0.13); M.beginPath(); M.moveTo(fA[0], fA[1]); M.lineTo(fB[0], fB[1]); M.stroke(); } };
      flk(-sl, P.shade, 0.36, 4); flk(sl, P.shade, 0.1, 2);   /* Runde 59: Schattenflanke kräftiger (Prüfer 58: etwa 20 L dunkler) */
      M.lineCap = 'round'; M.strokeStyle = rgl(0.3); M.lineWidth = wm * 0.26; M.beginPath(); M.moveTo(rgA[0], rgA[1]); M.lineTo(rgB[0], rgB[1]); M.stroke();   /* weicher Hof */
      M.strokeStyle = rgl(0.62); M.lineWidth = wm * 0.13; M.beginPath(); M.moveTo(rgA[0], rgA[1]); M.lineTo(rgB[0], rgB[1]); M.stroke();   /* klare Kante, etwa 2 bis 3 pt */
      /* Runde 57 (Prüfer 56: Hände flach, ohne Knöchel; Auftrag Knöchel als kleine helle Kuppen mit Schatten darunter, auch an den Mittelgelenken): Mittelgelenk deutlich, Endgelenk schwächer;
         Licht von oben: die zur Kuppe gewandte Hälfte hell, darunter (zur Hand hin) ein weicher Schatten */
      [[b.f.pip, 1], [b.f.dip, 0.55]].forEach(function (jt) {
        var jc = b.at(jt[0], sl * wm * 0.06), jr = wm * 0.5;
        M.save(); M.translate(jc[0], jc[1]); M.rotate(Math.atan2(b.u[1], b.u[0]));
        M.save(); M.translate(-jr * 0.42, 0); M.scale(0.5, 1); var js = M.createRadialGradient(0, 0, 0.5, 0, 0, jr * 0.95);
        js.addColorStop(0, rgbi(dk, 0.34 * jt[1])); js.addColorStop(0.6, rgbi(dk, 0.16 * jt[1])); js.addColorStop(1, rgbi(dk, 0)); M.fillStyle = js; M.fillRect(-jr, -jr, jr * 2, jr * 2); M.restore();
        M.save(); M.translate(jr * 0.12, sl * jr * 0.12); M.scale(0.55, 1); var jl = M.createRadialGradient(0, 0, 0.5, 0, 0, jr * 0.8);
        jl.addColorStop(0, rgbi(hi, 0.5 * jt[1])); jl.addColorStop(0.55, rgbi(hi, 0.3 * jt[1])); jl.addColorStop(1, rgbi(hi, 0)); M.fillStyle = jl; M.fillRect(-jr, -jr, jr * 2, jr * 2); M.restore();
        M.restore();
      });
    }
    /* Runde 59 (Prüfer 58: Spielhände wie glatte Handschuhe; Vorschlag Gelenkfalten als dunkle Bögen): an Mittel- und Endgelenk (Daumen: ein Gelenk) zwei bis drei feine,
       quer laufende, leicht zur Kuppe gewölbte dunkle Falten, im Spielmaßstab etwa 1 px, zu den Fingerseiten auslaufend; direkt darüber (zur Kuppe) ein heller Hauch */
    var cdk = mixc(dk, [44, 16, 14], 0.65), ang = Math.atan2(b.u[1], b.u[0]);
    (i === 0 ? [[b.f.pip, 1, 3]] : [[b.f.pip, 1, 3], [b.f.dip, 0.85, 2]]).forEach(function (jt) {
      var hw = halfW(b.f, jt[0]), jc = b.at(jt[0], 0), offs = jt[2] === 3 ? [-0.24, 0, 0.24] : [-0.12, 0.12];
      M.save(); M.translate(jc[0], jc[1]); M.rotate(ang);
      offs.forEach(function (o, k) {
        var ln = hw * (o === 0 ? 0.8 : 0.64), x0 = o * hw, bu = hw * 0.3;
        var cg = M.createLinearGradient(0, -ln, 0, ln); cg.addColorStop(0, rgbi(cdk, 0)); cg.addColorStop(0.22, rgbi(cdk, jt[1])); cg.addColorStop(0.78, rgbi(cdk, jt[1])); cg.addColorStop(1, rgbi(cdk, 0));
        M.strokeStyle = cg; M.lineWidth = 2.7; M.lineCap = 'round'; M.beginPath(); M.moveTo(x0, -ln); M.quadraticCurveTo(x0 + bu, 0, x0, ln); M.stroke();
        var hg = M.createLinearGradient(0, -ln, 0, ln); hg.addColorStop(0, rgbi(hi, 0)); hg.addColorStop(0.3, rgbi(hi, 0.34 * jt[1])); hg.addColorStop(0.7, rgbi(hi, 0.34 * jt[1])); hg.addColorStop(1, rgbi(hi, 0));
        M.strokeStyle = hg; M.lineWidth = 1.5; M.beginPath(); M.moveTo(x0 + 2, -ln * 0.9); M.quadraticCurveTo(x0 + 2 + bu, 0, x0 + 2, ln * 0.9); M.stroke();
      });
      M.restore();
    });
    /* Runde 59 (Auftrag: Fingernägel prüfen; sie fehlten in der gezeichneten Spielhand): helle Nagelplatte mit dunklerem Rand und kleinem Glanz an jeder Kuppe */
    var tw = WM[b.f.n][6], nl = Math.min(b.La * 0.2, tw * 0.88), nw = tw * 0.6, sT = 1 - tw * 0.47 * 0.3 / b.La, nc = b.at(sT - nl / b.La / 2, sl * tw * 0.03);
    M.save(); M.translate(nc[0], nc[1]); M.rotate(ang);
    M.beginPath(); M.ellipse(0, 0, nl / 2, nw / 2, 0, 0, Math.PI * 2);
    var ng = M.createLinearGradient(-nl / 2, 0, nl / 2, 0); ng.addColorStop(0, rgbi(mixc(P.light, [246, 214, 206], 0.5), 0.42)); ng.addColorStop(1, rgbi(mixc(P.light, [255, 236, 228], 0.5), 0.6));
    M.fillStyle = ng; M.fill(); M.strokeStyle = rgbi(cdk, 0.42); M.lineWidth = 1.7; M.stroke();
    var nx = nl * 0.12, ny = sl * nw * 0.16, nz = M.createRadialGradient(nx, ny, 0.3, nx, ny, nw * 0.22); nz.addColorStop(0, rgbi([255, 250, 244], 0.75)); nz.addColorStop(1, rgbi([255, 250, 244], 0));
    M.fillStyle = nz; M.fillRect(nx - nw * 0.3, ny - nw * 0.3, nw * 0.6, nw * 0.6);
    M.restore();
    M.restore();
  };
  /* 6.5.3: Zeigefinger bis kleiner Finger als fertiger Baustein. Das Fingerdetail ist im eigenen Fingerrahmen starr (hängt nur an sichtbarer Länge, Druck, Farben, Licht und Maßstab):
     einmal in Gerätepixeln gerechnet, danach nur noch gedreht aufgelegt. Länge auf 0,02 und Druck auf 0,25 gerastert (Druck ändert nur den Kuppenton, unter 1 Farbstufe), der Rest der Länge wird beim Auflegen gestreckt (unter 1,5 %).
     Der Daumen bleibt direkt (sein Ballen folgt dem Handgelenk). Nacheinander source-atop aufgelegt ist dasselbe wie einmal das fertige Bündel source-atop */
  var dq = Math.exp(Math.round(Math.log(dsc) / 0.02) * 0.02);   /* Maßstab in 2-%-Stufen: beim Zoomen der Tastatur ändert er sich jedes Bild */
  var FK = LORES ? [Math.round(dq * 1e4), Ls, JOINTS ? 1 : 0, P.finger, P.tip, P.shade, P.light, hi, dk].join('|') : '';
  var fingerSpr = function (M, b, i, pr) {
    var k = pose.k ? pose.k[i] : 1, kq = Math.max(0.2, Math.round(k * 50) / 50), prq = Math.round(pr * 4) / 4, wmA = WM[b.f.n];
    var key = FK + '|' + i + '|' + kq + '|' + prq + '|' + wmA.join(',') + '|' + b.La, e = FSC[key];
    FSH[e ? 0 : 1]++;
    if (e) { var ix = FSK.indexOf(key); if (ix >= 0 && ix < FSK.length - 1) { FSK.splice(ix, 1); FSK.push(key); } }
    else {
      var J0 = JOINTS; JOINTS = false; var fq = flexBones(b.f, i, kq); JOINTS = J0;
      var bL = { f: b.f, B: [0, 0], u: [1, 0], n: [0, 1], La: b.La, fx: fq, at: function (s, o) { return [this.fx.P(s), o]; } };
      var hw = Math.max.apply(null, wmA) / 2 + 4, x0 = Math.floor(fq.P(-0.2) - 4), x1 = fq.P(fq.sEnd) + fq.capR + 4, sc = dq * FSS;
      var sw = Math.ceil((x1 - x0) * sc), sh = Math.ceil(2 * hw * sc), cv = null;
      if (FSK.length >= FSN) { var old = FSK.shift(), oe = FSC[old]; delete FSC[old]; if (oe.cv.width >= sw && oe.cv.height >= sh) cv = oe.cv; }
      if (!cv) cv = mkc(Math.ceil(sw / 32) * 32, Math.ceil(sh / 16) * 16);
      var X = cv.getContext('2d'); X.setTransform(1, 0, 0, 1, 0, 0); X.clearRect(0, 0, cv.width, cv.height);
      X.setTransform(sc, 0, 0, sc, -x0 * sc, hw * sc); fingerDet(X, bL, i, prq);
      e = FSC[key] = { cv: cv, x0: x0, y0: -hw, sw: sw, sh: sh, w: sw / sc, h: sh / sc, kq: kq }; FSK.push(key);
    }
    M.save(); M.translate(b.B[0], b.B[1]); M.rotate(Math.atan2(b.u[1], b.u[0])); if (k !== e.kq) M.scale(k / e.kq, 1);
    M.drawImage(e.cv, 0, 0, e.sw, e.sh, e.x0, e.y0, e.w, e.h); M.restore();
  };
  for (i = 0; i < 5; i++) {
    var b = bs[i], pr = pose.pr ? pose.pr[i] || 0 : 0;
    if (LORES && i > 0 && FSN) fingerSpr(M, b, i, pr); else fingerDet(M, b, i, pr);
  }
  /* Knöchel: angedeutete helle Kuppen (die dunklen Fugen zwischen den Fingern entstehen beim Übereinanderlegen, Schritt 6) */
  for (i = 1; i < 5; i++) {
    var K = bs[i].at(0.06 + (O.kn || 0) / bs[i].La, 0), r = WM[bs[i].f.n][0] * 0.62, kg = M.createRadialGradient(K[0], K[1] - 4, 1, K[0], K[1], r);
    kg.addColorStop(0, rgbi(P.light, 0.6));   /* Runde 46 (Prüfer r52, Referenz Thema 3: Knöchellichter): Knöchel deutlicher */ kg.addColorStop(0.55, rgbi(P.light, 0.4)); kg.addColorStop(1, rgbi(P.light, 0));   /* Runde 57: Kuppe klarer begrenzt */ M.fillStyle = kg; M.fillRect(K[0] - r, K[1] - r, r * 2, r * 2);
    /* Runde 57 (Prüfer 56: keine Knöchel; Auftrag Knöchel als helle Kuppen mit Schatten darunter): weicher Schattenbogen unter jedem Knöchel, zum Handgelenk hin */
    /* Runde 58 (Prüfer 57: Knöchel nur schwache helle Punkte; Auftrag über jedem Grundgelenk eine sichtbare Kuppe, Licht oben, klarer Schatten unten wie Referenz 3 und 5):
       Kuppe als Ellipse mit festerem Rand zur Fingerseite hin, der Schattenbogen darunter etwa doppelt so kräftig wie in Runde 57 */
    M.save(); M.translate(K[0] + bs[i].u[0] * r * 0.14, K[1] + bs[i].u[1] * r * 0.14); M.rotate(Math.atan2(bs[i].u[1], bs[i].u[0])); M.scale(0.62, 1);
    var kcp = M.createRadialGradient(0, 0, 0.5, 0, 0, r * 0.9); kcp.addColorStop(0, rgbi(hi, 0.62)); kcp.addColorStop(0.55, rgbi(hi, 0.48)); kcp.addColorStop(0.8, rgbi(hi, 0.12)); kcp.addColorStop(1, rgbi(hi, 0)); M.fillStyle = kcp; M.fillRect(-r, -r, r * 2, r * 2); M.restore();
    M.save(); M.translate(K[0] - bs[i].u[0] * r * 0.74, K[1] - bs[i].u[1] * r * 0.74); M.rotate(Math.atan2(bs[i].u[1], bs[i].u[0])); M.scale(0.44, 1);
    var ksh = M.createRadialGradient(0, 0, 0.5, 0, 0, r * 1.02); ksh.addColorStop(0, rgbi(dkc, 0.62)); ksh.addColorStop(0.5, rgbi(dkc, 0.38)); ksh.addColorStop(1, rgbi(dkc, 0)); M.fillStyle = ksh; M.fillRect(-r, -r, r * 2, r * 2); M.restore();
    var kx2 = K[0] + Ls * r * 0.25, ky2 = K[1] - 5, kc = M.createRadialGradient(kx2, ky2, 0.5, kx2, ky2, r * 0.55); kc.addColorStop(0, rgbi(hi, 0.92)); kc.addColorStop(0.5, rgbi(hi, 0.35)); kc.addColorStop(1, rgbi(hi, 0));   /* Runde 53 (Prüfer: Hände flach): Knöchelglanz klarer */   /* Runde 49: kleiner Glanzpunkt auf jedem Knöchel zur Lichtseite */
    M.fillStyle = kc; M.fillRect(kx2 - r, ky2 - r, r * 2, r * 2);
  }
  /* Runde 55 (Prüfer: Knöchel- und Fugenschatten wie in Referenz 5 fehlen): weiche Rinnen zwischen den Knöcheln, zum Handgelenk hin auslaufend */
  for (i = 1; i < 4; i++) {
    var Ka = bs[i].at(0.06 + (O.kn || 0) / bs[i].La, 0), Kb = bs[i + 1].at(0.06 + (O.kn || 0) / bs[i + 1].La, 0), kd = Math.hypot(Kb[0] - Ka[0], Kb[1] - Ka[1]);
    M.save(); M.translate((Ka[0] + Kb[0]) / 2, (Ka[1] + Kb[1]) / 2 + kd * 0.45); M.scale(1, 2.2);
    var kgr = M.createRadialGradient(0, 0, 0.5, 0, 0, kd * 0.42); kgr.addColorStop(0, rgbi(dkc, 0.3)); kgr.addColorStop(1, rgbi(dkc, 0));
    M.fillStyle = kgr; M.fillRect(-kd, -kd, kd * 2, kd * 2); M.restore();
    /* Runde 57 (Auftrag: Sehnen- und Mittelhandtäler leicht dunkler): flaches Tal zwischen zwei Mittelhandknochen, vom Knöchelspalt zum Handgelenk auslaufend */
    var Vm = [(Ka[0] + Kb[0]) / 2, (Ka[1] + Kb[1]) / 2 + kd * 0.5], Vw = [262 + (Vm[0] - 262) * 0.5, 405], vg = M.createLinearGradient(Vm[0], Vm[1], Vw[0], Vw[1]);
    vg.addColorStop(0, rgbi(dkc, 0.2)); vg.addColorStop(0.6, rgbi(dkc, 0.1)); vg.addColorStop(1, rgbi(dkc, 0));
    M.strokeStyle = vg; M.lineWidth = kd * 0.34; M.lineCap = 'round'; M.beginPath(); M.moveTo(Vm[0], Vm[1]); M.lineTo(Vw[0], Vw[1]); M.stroke();
  }
  /* Runde 47 (Prüfer r53: Hände ohne Volumen, keine Schatten in den Fingerzwischenräumen, Referenz Thema 3 #472114; keine Lichter auf den Kuppen): weiche dunkle Mulde im Winkel zwischen zwei Fingern und ein kleines Glanzlicht auf jeder Kuppe zur Lichtseite */
  for (i = 1; i < 4; i++) {
    var fa = bs[i], fb = bs[i + 1], Va = null, rv = 10;
    for (var dq = (O.kn || 0) + 0.04 * fa.La; dq < fa.La * 0.7; dq += 1.5) {   /* Scheitel der Lücke: dort, wo sich die einander zugewandten Fingerkanten trennen */
      var sa = dq / fa.La, sb = dq / fb.La, a0 = fa.at(sa, halfW(fa.f, sa)), a1 = fb.at(sb, -halfW(fb.f, sb)), sx3 = a1[0] - a0[0], sy3 = a1[1] - a0[1];
      if (sx3 * fa.n[0] + sy3 * fa.n[1] > 0.8) { rv = Math.max(8, halfW(fa.f, sa) * 1.9); Va = [(a0[0] + a1[0]) / 2 - fa.u[0] * rv * 0.3, (a0[1] + a1[1]) / 2 - fa.u[1] * rv * 0.3]; break; }
    }
    if (!Va) continue;
    var wv = M.createRadialGradient(Va[0], Va[1], 0.5, Va[0], Va[1], rv); wv.addColorStop(0, 'rgba(96,40,26,0.42)'); wv.addColorStop(0.45, 'rgba(96,40,26,0.15)');   /* Runde 55 (Prüfer: Fugenschatten fehlen): Mulden zwischen den Fingeransätzen dunkler */   /* Runde 53 (Prüfer: Hände flach; Auftrag Schatten zwischen den Fingern): Mulde wieder deutlich */   /* Runde 51: Grundton dunkler, Mulde schwächer (bleibt über L 130) */   /* Runde 48 (Prüfer r54: Mulden wirken als dunkle Flecken, L 100 neben Haut 155 bis 160): weniger als halb so stark, Ziel etwa L 130 */ wv.addColorStop(1, 'rgba(71,33,20,0)');
    M.fillStyle = wv; M.fillRect(Va[0] - rv, Va[1] - rv, rv * 2, rv * 2);
  }
  for (i = 0; i < 5; i++) {
    var wt = WM[bs[i].f.n][3], Tq = bs[i].at(0.86, Ls * wt * 0.16), rt = wt * 0.36, tg2 = M.createRadialGradient(Tq[0], Tq[1], 0.5, Tq[0], Tq[1], rt);
    tg2.addColorStop(0, rgbi(P.light, 0.42)); tg2.addColorStop(1, rgbi(P.light, 0)); M.fillStyle = tg2; M.fillRect(Tq[0] - rt, Tq[1] - rt, rt * 2, rt * 2);
  }
  /* Runde 59 (Auftrag: feine Hautstruktur, sehr leises Rauschen höchstens 4 bis 6 L, damit die Fläche nicht wie Plastik wirkt): feste Körnung (immer dasselbe Muster, kein Flimmern),
     Körner etwa 2 Gerätepixel, hell und dunkel gemischt, nur auf der Haut */
  if (!SKN) { SKN = mkc(64, 64); var sx = SKN.getContext('2d'), sd2 = sx.createImageData(64, 64), sq = 12345;
    for (var k2 = 0; k2 < 4096; k2++) { sq = (sq * 16807) % 2147483647; var v2 = sq / 2147483647, a2 = Math.abs(v2 - 0.5) * 2; sd2.data[k2 * 4] = sd2.data[k2 * 4 + 1] = sd2.data[k2 * 4 + 2] = v2 < 0.5 ? 40 : 255; sd2.data[k2 * 4 + 3] = Math.round(a2 * a2 * 255); }
    sx.putImageData(sd2, 0, 0); }
  M.save(); M.setTransform(2, 0, 0, 2, 0, 0); M.globalAlpha = 0.04; M.fillStyle = M.createPattern(SKN, 'repeat'); if (LORES) M.fillRect(Math.floor(HB[0] / 2), Math.floor(HB[1] / 2), Math.ceil(HB[2] / 2) + 2, Math.ceil(HB[3] / 2) + 2); else M.fillRect(0, 0, CW / 2 + 1, CH / 2 + 1); M.restore();
  M.restore();
  /* 2) Saum innen: heller Lichtsaum an der Lichtseite, dunklerer Rand an der Gegenseite (Schatten der Umgebung nach innen) */
  N.save(); N.setTransform(1, 0, 0, 1, 0, 0); N.globalCompositeOperation = 'source-over'; N.clearRect(0, 0, CW, CH); N.fillStyle = '#000'; N.fillRect(0, 0, CW, CH);
  N.globalCompositeOperation = 'destination-out'; N.drawImage(M.canvas, 0, 0); N.restore();
  var ld = -Ls;   /* der Saum entsteht an der Lichtseite: die Umgebung dort wird zur Hand hin verschoben */
  M.save(); M.setTransform(1, 0, 0, 1, 0, 0); M.globalCompositeOperation = 'source-atop';
  /* 6.5.1: die weichen Säume (Weichzeichnung 0,6 bis 2,6 Saumbreiten, also mindestens 2 Gerätepixel) laufen gesammelt auf einer Fläche in halber Auflösung und liegen danach in einem Schritt auf der Haut */
  var rf = 2, rw = Math.ceil(CW / rf), rh = Math.ceil(CH / rf), BIGr = rw + rh + 400, NR = null, RR = null, R = M;
  if (LORES) {
    NR = scr('nr', rw, rh); NR.drawImage(N.canvas, 0, 0, CW / rf, CH / rf); RR = scr('rr', rw, rh);
    /* 6.5.2: die breiten Säume (Weichzeichnung über 4 Gerätepixel) rechnen in viertel Auflösung auf einer eigenen Fläche, die in derselben Reihenfolge
       wie bisher auf die halbe kommt (qOn ... qOff); die schmalen bleiben in halber Auflösung */
    var qw = Math.ceil(rw / 2), qh = Math.ceil(rh / 2), BIGq = qw + qh + 400, NQ = null;
    var nos = function (X) { X.shadowColor = 'rgba(0,0,0,0)'; X.shadowBlur = 0; X.shadowOffsetX = 0; X.shadowOffsetY = 0; };
    R = { shadowColor: 'rgba(0,0,0,0)', shadowBlur: 0, shadowOffsetX: 0, shadowOffsetY: 0, q: null,
      qOn: function () { if (!NQ) { NQ = scr('nq', qw, qh); NQ.drawImage(NR.canvas, 0, 0, rw / 2, rh / 2); } this.q = scr('qa', qw, qh); },
      qOff: function () { var Q = this.q; this.q = null; nos(RR); RR.drawImage(Q.canvas, 0, 0, qw * 2, qh * 2); },
      put: function (X, f, B) { X.shadowColor = this.shadowColor; X.shadowBlur = this.shadowBlur / f; X.shadowOffsetX = B + (this.shadowOffsetX - BIG) / f; X.shadowOffsetY = this.shadowOffsetY / f; },
      drawImage: function () { if (this.q) { this.put(this.q, rf * 2, BIGq); this.q.drawImage(NQ.canvas, -BIGq, 0); } else { this.put(RR, rf, BIGr); RR.drawImage(NR.canvas, -BIGr, 0); } },
      twice: function () {   /* 6.5.2: derselbe Saum zweimal übereinander: einmal weichzeichnen, das Ergebnis zweimal einsetzen (gleiches Ergebnis, ein Weichzeichner weniger) */
        var X = this.q || RR, T = this.q ? scr('qt', qw, qh) : scr('rt', rw, rh);
        if (this.q) { this.put(T, rf * 2, BIGq); T.drawImage(NQ.canvas, -BIGq, 0); } else { this.put(T, rf, BIGr); T.drawImage(NR.canvas, -BIGr, 0); }
        nos(X); X.drawImage(T.canvas, 0, 0); X.drawImage(T.canvas, 0, 0); } };
  }
  R.shadowColor = rgbi(P.rim || P.light, 0.95); R.shadowBlur = O.rim; R.shadowOffsetX = BIG + ld * O.rim * 0.7; R.shadowOffsetY = O.rim * 0.25; R.drawImage(N.canvas, -BIG, 0);
  if (P.rim) { R.shadowBlur = O.rim * 0.7; R.shadowOffsetX = BIG + ld * O.rim * 0.8; R.drawImage(N.canvas, -BIG, 0); R.shadowColor = rgbi(P.rim, 0.4); R.shadowBlur = O.rim * 1.1; R.shadowOffsetX = BIG; R.shadowOffsetY = O.rim * 0.35; R.drawImage(N.canvas, -BIG, 0); }   /* Runde 32: Lichtkante schärfer und schmaler (vorher breiter, verwaschener blauer Saum innen) */   /* Runde 8: kalte Farbe als deutliche Lichtkante (Lichtseite) und schwacher Saum rundum */
  if (LORES) R.qOn(); R.shadowColor = rgbi(hi, 0.55); R.shadowBlur = O.rim * 2.6; R.shadowOffsetX = BIG + ld * O.rim * 1.8; R.shadowOffsetY = O.rim * 0.3; R.drawImage(N.canvas, -BIG, 0); if (LORES) R.qOff();   /* Runde 49: breite Lichtkante an der Lichtseite (Hand und Finger) */
  R.shadowColor = rgbi(P.rim || mixc(P.light, [255, 255, 255], 0.3), 0.42); R.shadowBlur = O.rim * 0.6; R.shadowOffsetX = BIG; R.shadowOffsetY = 0; R.drawImage(N.canvas, -BIG, 0);   /* Runde 10 (Prüfer r13/r14): feiner heller Innensaum rundum, die Hand wirkt nicht mehr wie ein flacher Aufkleber */
  if (LORES) R.qOn(); R.shadowColor = rgbi(P.shade, 0.75); R.shadowBlur = O.rim * 1.7; R.shadowOffsetX = BIG - ld * O.rim * 0.9; R.shadowOffsetY = -O.rim * 0.2; R.drawImage(N.canvas, -BIG, 0);
  /* Runde 59 (Prüfer 58: Schattenflanke etwa 20 L dunkler, an jedem Finger und an der Handkante die vom Licht abgewandte Seite): breiter dunkler Saum nur auf der Schattenseite */
  if (LORES) R.qOff(); R.shadowColor = rgbi(dkc, 1); R.shadowBlur = O.rim * 1.3; R.shadowOffsetX = BIG - ld * O.rim * 1.0; R.shadowOffsetY = 0; if (LORES) { R.twice(); R.qOn(); } else { R.drawImage(N.canvas, -BIG, 0); R.drawImage(N.canvas, -BIG, 0); }
  /* Runde 52 (Prüfer r58: Lichtkante schwach, Vorschlag farbige Kante 2 bis 3 pt kräftig): Innenkante rundum in der Handfarbe, etwa 2,5 pt, doppelt gedeckt;
     kalte Handfarben erscheinen so nur als Lichtkante am Rand, die Fläche bleibt Haut */
  var ecl = mixc(O.col || P.light, [255, 255, 255], 0.2), ecL = ecl[0] * 0.3 + ecl[1] * 0.59 + ecl[2] * 0.11; if (ecL > 165) ecl = ecl.map(function (v) { return v * 165 / ecL; });   /* Runde 52 (Helfer H: Teich rechts Spanne 112, Kante L 197): Grenze 165 statt 185 */   /* sehr helle Handfarben (Teich grün) gedämpft, sonst überstrahlt die Kante */
  /* Runde 53 (Prüfer: Rand blass, Kristall rechts innen #A4A7D8 Sättigung 0,24, nur 1 bis 2 pt; Referenz 5 kräftig blauviolett; Vorschlag 2 pt mit Sättigung über 0,6):
     scharfer Innenrand etwa 2 pt in der satten Handfarbe (Sättigung auf 0,8 gehoben, Blau zu Blauviolett, Orange zu Rot, Helligkeit höchstens L 150), darunter ein weicher Übergang.
     Ersetzt den weichen Innensaum aus Runde 52; die Fläche bleibt Haut, kalte Farben nur am Rand */
  /* Runde 54 (Prüfer: Hände flach; Auftrag dunklere Zwischenräume und Seitenflanken): breiter dunkler Saum innen rundum (Hand und Finger), die satte Farbkante liegt darüber */
  R.shadowColor = rgbi(dkc, 0.7); R.shadowBlur = O.rim * 2.2; R.shadowOffsetX = BIG; R.shadowOffsetY = 0; R.drawImage(N.canvas, -BIG, 0); if (LORES) R.qOff();   /* Runde 55: Flanken dunkler und breiter, die Mitte bleibt hell */
  var esc = (function (cc) { var mx = Math.max(cc[0], cc[1], cc[2]), mn = Math.min(cc[0], cc[1], cc[2]), k = mx > mn ? Math.max(1, 0.8 * mx / (mx - mn)) : 1;
    cc = cc.map(function (v) { return Math.max(0, mx - (mx - v) * k); }); var hh = hueOf(cc);
    if (hh >= 190 && hh <= 250) cc = mixc(cc, [120, 70, 255], 0.3); else if (hh >= 10 && hh <= 55) cc = mixc(cc, [255, 50, 30], 0.3);
    var l = cc[0] * 0.3 + cc[1] * 0.59 + cc[2] * 0.11; return l > 150 ? cc.map(function (v) { return v * 150 / l; }) : cc; })(O.col || ecl);
  var ew = O.rim * 0.55;   /* etwa 2 pt in Gerätepixeln */
  R.shadowColor = rgbi(esc, 0.6); R.shadowBlur = O.rim * 0.9; R.shadowOffsetX = BIG; R.shadowOffsetY = 0; R.drawImage(N.canvas, -BIG, 0);
  if (LORES) {
    M.drawImage(RR.canvas, 0, 0, rw * rf, rh * rf);
    /* scharfe Farbkante in voller Auflösung: die Umgebung der Hand in acht Richtungen um ew verschoben (ohne Weichzeichner, die Kanten sind schon geglättet), in der Kantenfarbe, nur auf der Haut */
    var DB = scr('db', CW, CH);
    [[1, 0], [-1, 0], [0, 1], [0, -1], [0.71, 0.71], [-0.71, 0.71], [0.71, -0.71], [-0.71, -0.71]].forEach(function (d) { var ox = Math.round(d[0] * ew), oy = Math.round(d[1] * ew); if (HB[2] && HB[3]) DB.drawImage(N.canvas, HB[0] - ox, HB[1] - oy, HB[2], HB[3], HB[0], HB[1], HB[2], HB[3]); });   /* 6.5.2: nur im Handrahmen */   /* ganze Pixel: ohne Umrechnen der Zwischenwerte gut fünfmal schneller */
    DB.globalCompositeOperation = 'source-in'; DB.fillStyle = rgbi(esc, 1); DB.fillRect(HB[0], HB[1], HB[2], HB[3]);
    if (HB[2] && HB[3]) M.drawImage(DB.canvas, HB[0], HB[1], HB[2], HB[3], HB[0], HB[1], HB[2], HB[3]);
  } else {
    M.shadowColor = rgbi(esc, 1); M.shadowBlur = Math.max(1, O.rim * 0.15);
    [[1, 0], [-1, 0], [0, 1], [0, -1], [0.71, 0.71], [-0.71, 0.71], [0.71, -0.71], [-0.71, -0.71]].forEach(function (d) { M.shadowOffsetX = BIG + d[0] * ew; M.shadowOffsetY = d[1] * ew; M.drawImage(N.canvas, -BIG, 0); });
  }
  M.restore();
  /* 3) Unterarm: nur zwei dünne helle Linien mit dunkler Fläche dazwischen, läuft nach unten aus */
  var drawArm = function () {
  c.save(); c.lineCap = 'round'; c.lineJoin = 'round';
  var wa = wristT([186, 462], O), wb = wristT([338, 459], O), ux = 0.12,   /* Runde 10 (Prüfer r14, Referenzhand): die Linien laufen aus der Handkante weiter, nicht innen unter dem Ballen */ ul = (O.arm || 120) + (O.wy || 0), wa2 = [wa[0] + ux * ul - 7, wa[1] + ul], wb2 = [wb[0] + ux * ul + 9, wb[1] + ul];
  var af = c.createLinearGradient(0, 455, 0, 470 + ul); var afa = O.afa || 0; af.addColorStop(0, rgbi(P.armFill, 0.9 + 0.1 * afa)); af.addColorStop(0.55, rgbi(P.armFill, 0.6 + 0.38 * afa)); af.addColorStop(1, rgbi(P.armFill, 0));
  c.fillStyle = af; c.beginPath(); c.moveTo(wa[0], wa[1] - 14); c.lineTo(wb[0], wb[1] - 14); c.lineTo(wb2[0], wb2[1]); c.lineTo(wa2[0], wa2[1]); c.closePath(); c.fill();
  var al = c.createLinearGradient(0, 460, 0, 470 + ul); al.addColorStop(0, rgbi(P.arm, 0.95)); al.addColorStop(0.6, rgbi(P.arm, 0.55)); al.addColorStop(1, rgbi(P.arm, 0));
  var dl = c.createLinearGradient(0, 460, 0, 470 + ul); dl.addColorStop(0, rgbi(P.line, 0.9)); dl.addColorStop(0.6, rgbi(P.line, 0.5)); dl.addColorStop(1, rgbi(P.line, 0));
  [[wa, wa2], [wb, wb2]].forEach(function (s2) {
    c.strokeStyle = dl; c.lineWidth = ow * 2.6; c.beginPath(); c.moveTo(s2[0][0], s2[0][1] - 10); c.lineTo(s2[1][0], s2[1][1]); c.stroke();
    c.strokeStyle = al; c.lineWidth = ow * 1.05; c.beginPath(); c.moveTo(s2[0][0], s2[0][1] - 10); c.lineTo(s2[1][0], s2[1][1]); c.stroke();
  });
  c.restore();
  };
  if (!O.wsoft && !O.cuff) drawArm();   /* Runde 39: mit weichem Handgelenk kommt der Arm erst nach der Haut, hinter sie */
  /* 4) Leuchten in der Handfarbe um die ganze Hand (Schatten der Handform, ohne die Form selbst) */
  c.save(); c.setTransform(1, 0, 0, 1, 0, 0);
  /* Runde 58 (Prüfer 57: kaum Kontaktschatten auf den Tasten; Auftrag breiter, sehr weicher Schatten der ganzen Hand, leicht nach unten versetzt): dunkler weicher Schatten der Handform unter dem farbigen Leuchten */
  if (O.glow > 0 && LORES) {
    /* 6.5.1: Schatten und Leuchten um die Hand in viertel Auflösung (Weichzeichnung etwa 35 Gerätepixel), der engere Schein und der Farbsaum außen in halber; dieselbe Reihenfolge wie bisher */
    var g4 = 4, w4 = Math.ceil(CW / g4), h4 = Math.ceil(CH / g4), B4 = w4 + h4 + 400, MQ = scr('mq', w4, h4), GQ = scr('gq', w4, h4);
    MQ.drawImage(M.canvas, 0, 0, CW / g4, CH / g4);
    GQ.shadowColor = 'rgba(12,6,20,0.6)'; GQ.shadowBlur = O.glow * 1.05 / g4; GQ.shadowOffsetX = B4; GQ.shadowOffsetY = O.glow * 0.26 / g4; GQ.drawImage(MQ.canvas, -B4, 0); GQ.shadowOffsetY = 0;
    GQ.shadowColor = rgbi(O.col, O.ga); GQ.shadowBlur = O.glow / g4; GQ.drawImage(MQ.canvas, -B4, 0);
    /* 6.5.2: der engere Schein in Handfarbe (Weichzeichnung etwa 6 Gerätepixel) ebenfalls hier; die viertel Fläche kommt danach auf die halbe statt direkt auf die Hand */
    GQ.shadowColor = rgbi(O.col, O.ga * 0.8); GQ.shadowBlur = O.glow * 0.35 / g4; GQ.drawImage(MQ.canvas, -B4, 0);
    var g2 = 2, w2 = Math.ceil(CW / g2), h2 = Math.ceil(CH / g2), B2 = w2 + h2 + 400, MH = scr('mh', w2, h2), GH = scr('gh', w2, h2);
    MH.drawImage(M.canvas, 0, 0, CW / g2, CH / g2);
    GH.drawImage(GQ.canvas, 0, 0, w4 * g4 / g2, h4 * g4 / g2);
    var TE = scr('te', w2, h2); TE.shadowOffsetX = B2; TE.shadowColor = rgbi(esc, 1); TE.shadowBlur = O.rim * 0.6 / g2; TE.drawImage(MH.canvas, -B2, 0);   /* satter Schein in der Randfarbe, doppelt: einmal weichzeichnen, zweimal einsetzen */
    GH.drawImage(TE.canvas, 0, 0); GH.drawImage(TE.canvas, 0, 0);
    c.drawImage(GH.canvas, 0, 0, w2 * g2, h2 * g2);
  } else {
    if (O.glow > 0) { c.shadowColor = 'rgba(12,6,20,0.6)'; c.shadowBlur = O.glow * 1.05; c.shadowOffsetX = BIG; c.shadowOffsetY = O.glow * 0.26; c.drawImage(M.canvas, -BIG, 0); c.shadowOffsetY = 0; }
    if (O.glow > 0) {
      c.shadowColor = rgbi(O.col, O.ga); c.shadowBlur = O.glow; c.shadowOffsetX = BIG; c.drawImage(M.canvas, -BIG, 0);
      c.shadowColor = rgbi(O.col, O.ga * 0.8); c.shadowBlur = O.glow * 0.35; c.drawImage(M.canvas, -BIG, 0);
      c.shadowColor = rgbi(esc, 1); c.shadowBlur = O.rim * 0.6; c.drawImage(M.canvas, -BIG, 0); c.drawImage(M.canvas, -BIG, 0);   /* Runde 53 (Prüfer: Rand blass): satter Schein außen in der Randfarbe, doppelt */   /* Runde 52 (Prüfer r58: Kante schwach): enger, kräftiger Farbsaum direkt außen an der Kontur */
    }
  }
  /* Runde 58 (Auftrag: unter jeder aufliegenden Kuppe ein weicher dunkler Schatten auf der Taste, etwa 1,5 bis 2 Fingerbreiten lang, dunkelster Kern direkt an der Kuppe):
     über dem Leuchten, unter Kontur und Haut; die Hälfte unter dem Finger deckt die Haut, sichtbar bleibt der Hof um die Kuppe. Bei gedrückter Taste etwas schwächer, das Tastenlicht bleibt lesbar */
  c.shadowColor = 'rgba(0,0,0,0)'; c.shadowBlur = 0; c.shadowOffsetX = 0; c.shadowOffsetY = 0; c.setTransform(dev);
  for (i = 0; i < 5; i++) {
    var tb = bs[i], tw = WM[tb.f.n][6], tp = tb.at(1, 0), tk = (i === 0 ? 0.8 : 1) * (1 - 0.3 * (pose.pr ? pose.pr[i] || 0 : 0));
    c.save(); c.translate(tp[0], tp[1]); c.rotate(Math.atan2(tb.u[1], tb.u[0])); c.scale(1, 0.66);
    var csh = c.createRadialGradient(0, 0, 0.5, -tw * 0.2, 0, tw * 0.95); csh.addColorStop(0, 'rgba(14,8,18,' + (0.62 * tk) + ')'); csh.addColorStop(0.3, 'rgba(14,8,18,' + (0.36 * tk) + ')'); csh.addColorStop(0.65, 'rgba(14,8,18,' + (0.12 * tk) + ')'); csh.addColorStop(1, 'rgba(14,8,18,0)');
    c.fillStyle = csh; c.fillRect(-tw * 1.3, -tw * 1.3, tw * 2.6, tw * 2.6); c.restore();
  }
  c.restore();
  /* 5) Kontur um die ganze Hand: dicker Strich unter der Haut, die Haut deckt die Innenhälfte */
  c.save(); c.lineJoin = 'round'; c.lineCap = 'round'; c.strokeStyle = rgbi(P.line, 1); c.lineWidth = ow * 2;
  shapes(c, function () { c.stroke(); });
  c.restore();
  c.save(); c.setTransform(1, 0, 0, 1, 0, 0); c.drawImage(M.canvas, 0, 0); c.restore();
  /* 6) Finger übereinander wie gezeichnet: jeder Finger bekommt seine Kontur außerhalb der Handfläche (dunkle Fuge zum Nachbarn),
        dann deckt seine eigene Haut die Innenhälfte. Über dem Handrücken keine Linie. */
  for (var oi = 0; oi < order.length; oi++) {
    j = order[oi]; var bj = bs[j];
    c.save();
    /* 6.5.2: Ausschnitt-Rahmen um diesen Finger statt um die ganze Fläche (Finger ohne Daumen liegen ganz darin, samt Strich) */
    var fb = LORES && j ? fbox(bj) : [-600, -400, 1600, 1400], db = null;
    c.beginPath(); c.rect(fb[0], fb[1], fb[2], fb[3]); spline(c, G.palm, true); c.closePath(); c.clip('evenodd');
    c.beginPath(); c.rect(fb[0], fb[1], fb[2], fb[3]); webSub(c, G.web); c.clip('evenodd');
    c.lineJoin = 'round'; c.strokeStyle = rgbi(oi ? P.line : P.line, 1); c.lineWidth = ow * 2; fingerPath(c, bj); c.stroke();
    c.restore();
    if (LORES && j) { var cx4 = [[fb[0], fb[1]], [fb[0] + fb[2], fb[1]], [fb[0], fb[1] + fb[3]], [fb[0] + fb[2], fb[1] + fb[3]]].map(function (p) { return [dev.a * p[0] + dev.c * p[1] + dev.e, dev.b * p[0] + dev.d * p[1] + dev.f]; });
      var bx0 = Math.max(0, Math.floor(Math.min.apply(null, cx4.map(function (p) { return p[0]; }))) - 3), by0 = Math.max(0, Math.floor(Math.min.apply(null, cx4.map(function (p) { return p[1]; }))) - 3);
      var bx1 = Math.min(CW, Math.ceil(Math.max.apply(null, cx4.map(function (p) { return p[0]; }))) + 3), by1 = Math.min(CH, Math.ceil(Math.max.apply(null, cx4.map(function (p) { return p[1]; }))) + 3);
      db = [bx0, by0, bx1 - bx0, by1 - by0]; }
    c.save(); fingerPath(c, bj); c.clip(); c.setTransform(1, 0, 0, 1, 0, 0);
    if (!db) c.drawImage(M.canvas, 0, 0); else if (db[2] > 0 && db[3] > 0) c.drawImage(M.canvas, db[0], db[1], db[2], db[3], db[0], db[1], db[2], db[3]);
    c.restore();
  }
  /* Runde 37 (Prüfer r43, Spezifikation 8.3: Hände wie Aufkleber mit harter Handgelenkkante): das Handgelenk wird zur Kante hin halb durchsichtig, darunter bleibt der dunkle Unterarm */
  /* Runde 39 (Prüfer r45: Gelenk fällt weiter hart von L 167 auf 47, der halb durchsichtige Streifen von Runde 37/38 wirkte weichgezeichnet; Spezifikation 8.3: weicher Übergang in den Ärmel): die Haut läuft über etwa 25 pt durchgehend aus, der dunkle Ärmel liegt dahinter */
  if (O.wsoft) {
    var wy0 = wristT([255, 476], O)[1], wsa = O.wsa || 1, w0 = wy0 - O.wsoft, w1 = wy0 + 4, wsf = c.createLinearGradient(0, w0, 0, w1);
    wsf.addColorStop(0, 'rgba(0,0,0,0)'); wsf.addColorStop(0.35, 'rgba(0,0,0,' + (wsa * 0.22) + ')'); wsf.addColorStop(0.7, 'rgba(0,0,0,' + (wsa * 0.7) + ')'); wsf.addColorStop(1, 'rgba(0,0,0,' + wsa + ')');
    c.save(); c.globalCompositeOperation = 'destination-out'; c.fillStyle = wsf; c.fillRect(-300, w0, 1100, w1 - w0); if (wsa >= 1) { c.fillStyle = '#000'; c.fillRect(-300, w1, 1100, 900); } c.restore();
    c.save(); c.globalCompositeOperation = 'destination-over'; drawArm(); c.restore();
  }
  /* Runde 40 (Prüfer r46: der durchscheinende Ballen und der schmale kastige Ärmel wirkten falsch; Referenzbild Thema 3: die Hand deckt voll bis zum Gelenk und steckt in einem breiten dunklen Strickbündchen, das schräg nach außen unten läuft): Bündchen etwa 1,2-mal so breit wie das Gelenk, gerundet, oben ein Lichtsaum in der Handfarbe, unten läuft es aus */
  if (O.cuff) {
    var ca = wristT([185, 468], O), cb = wristT([327, 472], O), wyc = wristT([255, 476], O)[1], Wc = (cb[0] - ca[0]) * 1.36, cxm = (ca[0] + cb[0]) * 0.5 + 8, yt = wyc - 20, Lc = Math.max(40, (O.arm || 120) + 10), uxc = 0.3;
    var p1 = [cxm - Wc * 0.5, yt + 8], p2 = [cxm + Wc * 0.5, yt - 2], p3 = [cxm + Wc * 0.5 + 46 + uxc * Lc, yt + Lc], p4 = [cxm - Wc * 0.5 - 14 + uxc * Lc, yt + Lc];
    var cuffPath = function () {
      c.beginPath(); c.moveTo(p1[0], p1[1] + 14);
      c.quadraticCurveTo(p1[0] - 2, p1[1] - 2, p1[0] + 16, p1[1] - 6);
      c.quadraticCurveTo(cxm, yt - 16, p2[0] - 16, p2[1] - 6);
      c.quadraticCurveTo(p2[0] + 4, p2[1] - 2, p2[0] + 6, p2[1] + 14);
      c.lineTo(p3[0], p3[1]); c.lineTo(p4[0], p4[1]); c.closePath();
    };
    c.save();
    /* weicher Schatten des Bündchens auf dem Gelenk */
    var shd = c.createLinearGradient(0, yt - 26, 0, yt + 4); shd.addColorStop(0, 'rgba(0,0,0,0)'); shd.addColorStop(1, 'rgba(0,0,0,0.28)');
    c.save(); c.globalCompositeOperation = 'source-atop'; c.fillStyle = shd; c.fillRect(p1[0] - 20, yt - 26, Wc + 60, 30); c.restore();
    var cf = c.createLinearGradient(0, yt - 12, 0, yt + Lc); cf.addColorStop(0, rgbi(P.armFill, 1)); cf.addColorStop(0.5, rgbi(P.armFill, 0.97)); cf.addColorStop(1, rgbi(P.armFill, 0.0));
    /* Runde 41 (Prüfer r47: unten zeichnet die Kontur ein hartes Trapez in den Spiegelboden): Kontur nur an den Seiten und oben, nach unten auslaufend */
    var cs = c.createLinearGradient(0, yt, 0, yt + Lc); cs.addColorStop(0, rgbi(P.line, 0.9)); cs.addColorStop(0.45, rgbi(P.line, 0.85)); cs.addColorStop(1, rgbi(P.line, 0));
    c.lineJoin = 'round'; c.strokeStyle = cs; c.lineWidth = ow * 2.2;
    c.beginPath(); c.moveTo(p4[0], p4[1]); c.lineTo(p1[0], p1[1] + 14);
    c.quadraticCurveTo(p1[0] - 2, p1[1] - 2, p1[0] + 16, p1[1] - 6); c.quadraticCurveTo(cxm, yt - 16, p2[0] - 16, p2[1] - 6); c.quadraticCurveTo(p2[0] + 4, p2[1] - 2, p2[0] + 6, p2[1] + 14);
    c.lineTo(p3[0], p3[1]); c.stroke();
    c.fillStyle = cf; cuffPath(); c.fill();
    /* Rippen des Bündchens */
    c.save(); cuffPath(); c.clip();
    var rib = mixc(P.armFill, P.arm || [120, 90, 90], 0.35);
    for (var rx = p1[0] - 10; rx < p2[0] + 50; rx += 9) {
      var rg = c.createLinearGradient(0, yt - 14, 0, yt + 40); rg.addColorStop(0, rgbi(rib, 0.5)); rg.addColorStop(1, rgbi(rib, 0));
      c.strokeStyle = rg; c.lineWidth = 2.2; c.beginPath(); c.moveTo(rx, yt - 14); c.lineTo(rx + uxc * 40, yt + 40); c.stroke();
    }
    var sm = c.createLinearGradient(0, yt + 30, 0, yt + 46); sm.addColorStop(0, rgbi(P.armFill, 0)); sm.addColorStop(0.5, 'rgba(0,0,0,0.35)'); sm.addColorStop(1, rgbi(P.armFill, 0));
    c.fillStyle = sm; c.fillRect(p1[0] - 10, yt + 30, Wc + 80, 16);
    c.restore();
    /* Lichtsaum oben in der Handfarbe */
    c.strokeStyle = rgbi(O.col || P.light, 0.55); c.lineWidth = ow * 1.5; c.lineCap = 'round';
    c.beginPath(); c.moveTo(p1[0] + 2, p1[1] + 4); c.quadraticCurveTo(p1[0] - 2, p1[1] - 2, p1[0] + 16, p1[1] - 6); c.quadraticCurveTo(cxm, yt - 16, p2[0] - 16, p2[1] - 6); c.quadraticCurveTo(p2[0] + 4, p2[1] - 2, p2[0] + 5, p2[1] + 6); c.stroke();
    c.restore();
  }
  /* 7) ausblenden (App gibt den Bereich vor: [Beginn, Ende] in Fotopunkten) */
  if (O.fade) {
    c.save(); c.globalCompositeOperation = 'destination-out';
    var fa = O.fade[0], fb = Math.max(O.fade[1], fa + 10), wf = c.createLinearGradient(0, fa, 0, fb);
    wf.addColorStop(0, 'rgba(0,0,0,0)'); wf.addColorStop(1, 'rgba(0,0,0,1)'); c.fillStyle = wf; c.fillRect(-300, fa, 1100, 900);
    c.restore();
  }
  return { bs: bs, G: G };
}
/* Länge und Richtung im Modell (für den Planer) */
/* Tastenlicht auf den Fingern (Runde 45, aus app.js hierher, damit Seite und Hand-Rechenstrang dasselbe zeichnen): je Kuppe ein Lichtfleck in der Tastenfarbe, nur auf der Hand */
function tint(T, src, tl, col) {
  var w = T.canvas.width, h = T.canvas.height;
  T.setTransform(1, 0, 0, 1, 0, 0); T.globalCompositeOperation = 'source-over'; T.globalAlpha = 1; T.clearRect(0, 0, w, h);
  tl.forEach(function (q) {
    var kg = T.createRadialGradient(q[0], q[1], 0, q[0], q[1], q[2]);
    kg.addColorStop(0, rgba(col, 0.95 * q[3])); kg.addColorStop(0.35, rgba(col, 0.6 * q[3])); kg.addColorStop(1, rgba(col, 0));
    T.fillStyle = kg; T.fillRect(q[0] - q[2], q[1] - q[2], q[2] * 2, q[2] * 2);
  });
  T.globalCompositeOperation = 'destination-in'; T.drawImage(src, 0, 0); T.globalCompositeOperation = 'source-over';
}

/* Paket C (12.12.): Geometrie der Referenzhand für die Grafikkarten-Hand (kthandgl.js). Dieselben Knochen, Handfläche, Schwimmhaut, Handgelenk und Farben
   wie drawRef0, aber als Zahlen statt Pfade: Finger als Ketten aus Mittelpunkt und halber Breite, Handfläche und Schwimmhaut als Vielecke. */
function splinePts(P, closed, n) {
  var out = [], N = P.length, last = closed ? N : N - 1;
  for (var i = 0; i < last; i++) {
    var p0 = P[(i - 1 + N) % N], p1 = P[i], p2 = P[(i + 1) % N], p3 = P[(i + 2) % N];
    if (!closed) { if (i === 0) p0 = p1; if (i + 2 >= N) p3 = p2; }
    var c1 = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6], c2 = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
    for (var k = 0; k < n; k++) { var s = k / n, u = 1 - s; out.push([u * u * u * p1[0] + 3 * u * u * s * c1[0] + 3 * u * s * s * c2[0] + s * s * s * p2[0], u * u * u * p1[1] + 3 * u * u * s * c1[1] + 3 * u * s * s * c2[1] + s * s * s * p2[1]]); }
  }
  if (!closed) out.push(P[N - 1].slice());
  return out;
}
function geomRef(pose, O) {
  var fwm = O.fwm || 1, WM0 = {};
  if (fwm !== 1) Object.keys(WM).forEach(function (k) { WM0[k] = WM[k]; var m = k === 'thumb' ? 1 + (fwm - 1) * 0.5 : fwm; WM[k] = WM[k].map(function (w) { return w * m; }); });
  WRT = (O.wy || O.wt) ? O : null;
  try {
    var J0 = JOINTS; JOINTS = false; KNR = O.kn || 0;
    var bs = bones(pose), G = palmGeom(bs, pose);
    JOINTS = J0; KNR = 0;
    if (O.wy || O.wt) { var nP = G.palm.length; G.palm.splice(nP - 3, 3, [185, 468], [193, 474], [255, 476], [327, 472]); G.palm = G.palm.map(function (p) { return wristT(p, O); }); }
    var ch = [];
    for (var i = 0; i < 5; i++) {
      var b = bs[i], wm = WM[b.f.n], capR = wm[6] * 0.47, sEnd = 1 - capR / b.La, pts;
      pts = i === 0 ? (WRT ? [[-0.99, 6], [-0.86, 40]] : [[-0.95, 30], [-0.82, 50]]).concat([[-0.66, 64], [-0.46, 70], [-0.26, 64], [-0.08, 58]]) : [[-0.16, wm[0]]];
      for (var q = 0; q < WS.length; q++) if (WS[q] < sEnd) pts.push([WS[q], wm[q]]);
      pts.push([sEnd, wm[6] * 0.94]);
      /* Beugung für das Licht: dieselbe sichtbare Länge, aber mit gekoppelten Gelenken gerechnet (Mittel- und Endglied neigen sich zur Taste) */
      var fj = flexBones(b.f, i, pose.k ? pose.k[i] : 1), tilt = fj.cs.map(function (c) { return Math.acos(Math.max(-1, Math.min(1, c))); });
      var nodes = pts.map(function (p) { var c = b.at(p[0], 0); if (WRT && i === 0) c = wristT(c, WRT); return [c[0], c[1], p[1] / 2, p[0]]; });
      ch.push({ n: nodes, u: b.u, B: b.B, La: b.La, cut: fj.cut, tilt: tilt, pip: b.f.pip, dip: b.f.dip, sEnd: sEnd, capR: capR, tw: wm[6], wm3: wm[3], w0: wm[0], tip: b.at(1, 0), K: b.at(0.06 + (O.kn || 0) / b.La, 0) });
    }
    /* Schwimmhaut in den Umriss der Handfläche einfügen: ein einziges Vieleck ohne innere Kanten (sonst entstehen im Licht Knicke) */
    var nG = G.palm.length, cut0 = nG - ((O.wy || O.wt) ? 4 : 3) - 5, bz = function (s) { var u = 1 - s; return [u * u * u * G.web.Pi[0] + 3 * u * u * s * G.web.c1[0] + 3 * u * s * s * G.web.c2[0] + s * s * s * G.web.Pt[0], u * u * u * G.web.Pi[1] + 3 * u * u * s * G.web.c1[1] + 3 * u * s * s * G.web.c2[1] + s * s * s * G.web.Pt[1]]; };
    var palmW = G.palm.slice(0, cut0 + 1).concat([G.web.Pi, bz(0.33), bz(0.66), G.web.Pt], G.palm.slice(cut0 + 2));
    var palm = splinePts(palmW, true, 2), web = [G.web.Pi].concat(splinePts([G.web.Pi, G.web.c1, G.web.c2, G.web.Pt], false, 1).slice(1, 3), [G.web.Pt], G.web.inner);
    /* Schwimmhaut als Bezierkurve abtasten */
    web = [G.web.Pi]; for (var k = 1; k <= 8; k++) { var s = k / 8, u = 1 - s; web.push([u * u * u * G.web.Pi[0] + 3 * u * u * s * G.web.c1[0] + 3 * u * s * s * G.web.c2[0] + s * s * s * G.web.Pt[0], u * u * u * G.web.Pi[1] + 3 * u * u * s * G.web.c1[1] + 3 * u * s * s * G.web.c2[1] + s * s * s * G.web.Pt[1]]); }
    web = web.concat(G.web.inner);
    var wy = wristT([255, 476], O)[1], ca = wristT([185, 468], O), cb = wristT([327, 472], O);
    return { ch: ch, palm: palm, web: web, wrist: { y: wy, a: ca, b: cb }, kn: O.kn || 0 };
  } finally { WRT = null; if (fwm !== 1) Object.keys(WM0).forEach(function (k) { WM[k] = WM0[k]; }); }
}
/* Farben der Referenzhand genau wie drawRef0 (nach allen Prüferrunden), damit die Grafikkarten-Hand dieselbe Haut trägt */
function palRef(P, col, gl, skin) {
  if (gl) {   /* Paket C: Grafikkarten-Hand nimmt die Rohfarben (Handrücken #F0AD7C bei Orange, Spezifikation 8.1 #F2AE77); kalte Handfarben etwas stärker getönt (Spezifikation 13 bis 26 %) */
    /* Prüfrunde 2 (12.12.): kalte Handfarbe nicht mehr in die Haut mischen (Kristall rechts wurde lavendelgrau, Sättigung 0,23); Referenz Thema 5: warme Haut, Blau nur als Lichtkante */
    var hg = hueOf(col || [0, 0, 0]), cool = hg >= 80 && hg <= 285, ct = function (c, k) { return cool ? mixc(c, col, k) : c; };
    if (cool) {   /* Haut wie bei warmem Licht (Thema 5: beide Hände gleich warm), die Handfarbe bleibt in Kante, Kuppen und Kontur */
      var Wm = refPalette([255, 150, 80], skin), wm = function (k, f) { return mixc(P[k], Wm[k], f); };
      P = Object.assign({}, P, { knuckle: ct(wm('knuckle', 0.88), 0.06), base: ct(wm('base', 0.88), 0.07), wrist: ct(wm('wrist', 0.88), 0.08), wrist2: ct(wm('wrist2', 0.88), 0.08), finger: ct(wm('finger', 0.85), 0.12), tip: ct(wm('tip', 0.85), 0.18), light: wm('light', 0.7), shade: wm('shade', 0.85) });
    } else if (hg >= 285 || (hg >= 0 && hg < 12)) P = Object.assign({}, P, { finger: mixc(P.finger, col, 0.45), tip: mixc(P.tip, col, 0.4), line: mixc(P.line, [59, 23, 38], 0.5) });   /* Prüfrunde 3 und 4: rechte Glut-Finger kräftiger pink (Soll 0,5 bis 0,7), Kontur #3B1726 */
    else { var sk0 = skin || [232, 179, 148]; P = Object.assign({}, P, { knuckle: mixc(P.knuckle, sk0, 0.22), base: mixc(P.base, sk0, 0.3), wrist: mixc(P.wrist, sk0, 0.25), finger: mixc(mixc(P.finger, P.base, 0.35), sk0, 0.25), tip: mixc(P.tip, P.light, 0.2), line: mixc(P.line, [94, 40, 20], 0.5) }); }   /* Prüfrunde 3 und 4: linke Hand weniger orange (Rücken Soll 0,32 bis 0,37, Finger 0,45), Kontur wärmer #5E2814 */
    var pink = !cool && (hg >= 285 || (hg >= 0 && hg < 12));
    var dk0 = [P.shade[0] * 0.9, P.shade[1] * 0.7, P.shade[2] * 0.58];
    return { P: P, dk: dk0, hi: mixc(P.light, [255, 246, 232], 0.4), dkc: mixc(dk0, [120, 84, 72], 0.3), esc: pink ? mixc(P.light, [249, 156, 161], 0.55) : (cool ? mixc(P.rim || col, [255, 255, 255], 0.3) : mixc(P.light, [255, 236, 190], 0.35)) };   /* Saum rechts pink #F99CA1, bei kalter Farbe mit blauer Glanzkante (Thema 5) */
  }
  var deep = function (c, ks, kv) { var mx = Math.max(c[0], c[1], c[2]); return c.map(function (v) { return Math.max(0, (mx - (mx - v) * ks) * kv); }); };
  P = Object.assign({}, P, { knuckle: deep(P.knuckle, 1.3, 0.94), base: deep(P.base, 1.3, 0.91), wrist: deep(P.wrist, 1.3, 0.91), wrist2: deep(P.wrist2, 1.3, 0.91), finger: deep(P.finger, 1.25, 0.92), tip: deep(P.tip, 1.2, 0.96), shade: deep(P.shade, 1.15, 1) });
  var redd = function (c, k) { return [c[0] * k, c[1] * k * 0.87, c[2] * k * 0.97]; };
  P = Object.assign({}, P, { knuckle: redd(P.knuckle, 0.87), base: redd(P.base, 0.85), wrist: redd(P.wrist, 0.85), wrist2: redd(P.wrist2, 0.85), finger: redd(P.finger, 0.87), tip: redd(P.tip, 0.9), shade: redd(P.shade, 0.92), light: [P.light[0], P.light[1] * 0.93, P.light[2] * 0.9] });
  var hco = hueOf(col || [0, 0, 0]);
  if (hco >= 10 && hco <= 55) { var or2 = function (c) { return [c[0] * 0.93, c[1] * 0.86, c[2] * 0.9]; }; P = Object.assign({}, P, { knuckle: or2(P.knuckle), base: or2(P.base), wrist: or2(P.wrist), wrist2: or2(P.wrist2), finger: or2(P.finger), tip: or2(P.tip), light: or2(P.light) }); }
  var dsat = function (c) { var mx = Math.max(c[0], c[1], c[2]); return c.map(function (v) { return (mx - (mx - v) * 0.8) * 0.9; }); };
  P = Object.assign({}, P, { knuckle: dsat(P.knuckle), base: dsat(P.base), wrist: dsat(P.wrist), wrist2: dsat(P.wrist2), finger: dsat(P.finger), tip: dsat(P.tip) });
  var dk = [P.shade[0] * 0.9, P.shade[1] * 0.7, P.shade[2] * 0.58], hi = mixc(P.light, [255, 246, 232], 0.4), dkc = mixc(dk, [120, 84, 72], 0.3);
  var ecl = mixc(col || P.light, [255, 255, 255], 0.2), ecL = ecl[0] * 0.3 + ecl[1] * 0.59 + ecl[2] * 0.11; if (ecL > 165) ecl = ecl.map(function (v) { return v * 165 / ecL; });
  var esc = (function (cc) { var mx = Math.max(cc[0], cc[1], cc[2]), mn = Math.min(cc[0], cc[1], cc[2]), k = mx > mn ? Math.max(1, 0.8 * mx / (mx - mn)) : 1;
    cc = cc.map(function (v) { return Math.max(0, mx - (mx - v) * k); }); var hh = hueOf(cc);
    if (hh >= 190 && hh <= 250) cc = mixc(cc, [120, 70, 255], 0.3); else if (hh >= 10 && hh <= 55) cc = mixc(cc, [255, 50, 30], 0.3);
    var l = cc[0] * 0.3 + cc[1] * 0.59 + cc[2] * 0.11; return l > 150 ? cc.map(function (v) { return v * 150 / l; }) : cc; })(col || ecl);
  return { P: P, dk: dk, hi: hi, dkc: dkc, esc: esc };
}
(typeof window !== 'undefined' ? window : self).KTHand = { geomRef: geomRef, palRef: palRef, hueOf: hueOf, tint: tint, B3: B3, draw: draw, drawRef: drawRef, refPalette: refPalette, F: F, CMC: CMC, STYLES: STYLES, bones: bones, palmGeom: palmGeom, halfW: halfW, WM: WM, WS: WS, setJoints: function (v) { JOINTS = !!v; }, lores: function (v) { if (v != null) LORES = !!v; return LORES; },
  fsp: function (n, ss) { if (n != null) FSN = n; if (ss != null) FSS = ss; if (n != null || ss != null) { FSC = {}; FSK = []; } var px = 0; FSK.forEach(function (k) { px += FSC[k].cv.width * FSC[k].cv.height; }); return { n: FSN, ss: FSS, len: FSK.length, hit: FSH[0], neu: FSH[1], mb: +(px * 4 / 1048576).toFixed(1) }; } };
})();
