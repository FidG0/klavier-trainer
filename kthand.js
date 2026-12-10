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
  var pts = b.f.n === 'thumb' ? [[-0.95, 30], [-0.82, 50], [-0.66, 64], [-0.46, 70], [-0.26, 64], [-0.08, 58]] : [[-0.16, wm[0]]];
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
    [338, 466], wc, ek(0.62), ek(0.3), pk1, P.at(-0.05, Pw + 1)   /* Handkante gleichmäßig vom Grundgelenk des kleinen Fingers zum Handgelenk, egal wie tief es liegt */
  ];
  /* Oberkante: Knöchelbogen, über jedem Grundgelenk eine Kuppe, dazwischen die Mulden */
  for (var q = 4; q >= 1; q--) {
    var Bq = bs[q], top = Bq.at(0.05, 0);
    palm.push(top);
    if (q > 1) { var Bn = bs[q - 1], m1 = Bq.at(0.02, -WM[Bq.f.n][0] / 2), m2 = Bn.at(0.02, WM[Bn.f.n][0] / 2); palm.push([(m1[0] + m2[0]) / 2, (m1[1] + m2[1]) / 2 + 3]); }
  }
  palm = palm.concat([
    I.at(-0.07, -Iw - 2), I.at(-0.3, -Iw * 0.2), T.at(-0.3, Tw * 0.3), T.at(-0.7, 2), T.at(-0.9, -12), [185, 470], [212, 473], [255, 473]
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
  c.beginPath(); c.moveTo(w.Pi[0], w.Pi[1]);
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
/* Länge und Richtung im Modell (für den Planer) */
window.KTHand = { B3: B3, draw: draw, F: F, CMC: CMC, STYLES: STYLES, bones: bones, palmGeom: palmGeom, halfW: halfW, WM: WM, WS: WS, setJoints: function (v) { JOINTS = !!v; } };
})();
