/* Klavier Trainer: gezeichnete Hand (rechte Hand von oben, die linke wird beim Zeichnen gespiegelt).
   Gebaut wie eine echte Hand: Knochen mit Gelenken, darüber eine Haut aus glatten Kurven, die in jeder Stellung neu
   berechnet wird. Dadurch gibt es keine Knicke und keine verzerrten Stellen. Maße aus dem bisherigen Handfoto
   (Bildpunkte des Fotos, 78,3 je weiße Taste), damit Planer und Zeichnung zusammenpassen. */
(function () {
'use strict';
var PI = Math.PI;
/* Knochen: Grundgelenk (Knöchel), Spitze, Breite. Daumen: Sattelgelenk C, Grundgelenk M, Spitze. */
var F = [
  { n: 'thumb', base: [114.3, 333.4], tip: [53.8, 149.1], w: 54, pip: 0.5, dip: 0.5 },
  { n: 'index', base: [168.8, 247.1], tip: [121.8, 40.9], w: 49, pip: 0.46, dip: 0.72 },
  { n: 'middle', base: [241.7, 199.0], tip: [197.1, 23.0], w: 46, pip: 0.45, dip: 0.72 },
  { n: 'ring', base: [309.1, 212.8], tip: [271.5, 34.3], w: 43, pip: 0.45, dip: 0.72 },
  { n: 'pinky', base: [358.2, 263.5], tip: [363.8, 71.0], w: 37, pip: 0.44, dip: 0.71 }
];
var CMC = [150, 425];
F.forEach(function (f) { f.L = Math.hypot(f.tip[0] - f.base[0], f.tip[1] - f.base[1]); f.ph = Math.atan2(f.tip[1] - f.base[1], f.tip[0] - f.base[0]); });
/* Breitenverlauf eines Fingers von der Wurzel (0) zur Spitze (1): Gelenke etwas dicker, zur Kuppe schmaler */
/* gemessene Breiten (Foto) an den Stellen 0,05 / 0,15 / 0,3 / 0,45 / 0,6 / 0,75 / 0,85 von der Wurzel zur Spitze */
var WS = [0.05, 0.15, 0.3, 0.45, 0.6, 0.75, 0.85];
var WM = { thumb: [56, 56, 55, 55, 54, 50, 47], index: [54, 53, 51, 51, 49, 44.5, 42], middle: [44, 44, 44.5, 45, 45, 45, 41.5], ring: [41, 40, 41.5, 44, 43.5, 41.5, 38], pinky: [33, 33, 34.5, 39, 37, 37, 34.5] };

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
function bones(pose) {
  var out = [], tr = pose.thumb || 0;
  for (var i = 0; i < 5; i++) {
    var f = F[i], B, ph, L;
    if (i === 0) { B = rot(f.base, CMC, tr); ph = f.ph + tr; L = f.L * (pose.k ? pose.k[0] : 1); }
    else { B = f.base; ph = f.ph + (pose.d ? pose.d[i] : 0); L = f.L * (pose.k ? pose.k[i] : 1); }
    var u = [Math.cos(ph), Math.sin(ph)], nrm = [-u[1], u[0]];   /* nrm zeigt zur Kleinfingerseite (rechte Hand: nach rechts) */
    out.push({ f: f, B: B, u: u, n: nrm, L: L, ph: ph, at: function (s, o) { return [this.B[0] + this.u[0] * this.L * s + this.n[0] * o, this.B[1] + this.u[1] * this.L * s + this.n[1] * o]; } });
  }
  return out;
}
/* Umriss eines Fingers: links hoch, runde Kuppe, rechts zurück */
function fingerPath(c, b) {
  var wm = WM[b.f.n], Lp = [], Rp = [], capR = wm[6] * 0.47, sEnd = 1 - capR / b.L, i;
  var pts = [[-0.16, wm[0]]]; for (i = 0; i < WS.length; i++) if (WS[i] < sEnd) pts.push([WS[i], wm[i]]);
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
  var palm = [
    [338, 466], [356, 432], [354, 388], [360, 345], P.at(-0.2, Pw + 3), P.at(-0.02, Pw + 1),
    [350, 238], [328, 222], [308, 203], [276, 192], [242, 186], [208, 197], [182, 216],
    I.at(-0.07, -Iw - 2),
    M, thO, mid, low, [160, 452], [192, 466], [255, 471]
  ];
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
function rgba(c, a) { return 'rgba(' + c[0] + ',' + c[1] + ',' + c[2] + ',' + a + ')'; }

var STYLES = {
  warm: { top: [246, 196, 158], bot: [228, 160, 122], dark: [150, 78, 52], light: [255, 236, 214], nail: [242, 196, 186], nail2: [228, 168, 156], edge: [250, 236, 226], shade: 0.32, gloss: 0.22 },
  hell: { top: [250, 214, 186], bot: [236, 182, 150], dark: [160, 96, 72], light: [255, 244, 232], nail: [246, 208, 200], nail2: [232, 182, 172], edge: [252, 242, 236], shade: 0.26, gloss: 0.26 },
  kraeftig: { top: [242, 186, 146], bot: [214, 140, 102], dark: [120, 56, 36], light: [255, 232, 206], nail: [238, 188, 176], nail2: [220, 154, 142], edge: [248, 232, 220], shade: 0.42, gloss: 0.2 }
};

/* Zeichnet die rechte Hand in Fotokoordinaten. pose: { thumb: Drehung im Sattelgelenk, d: [.., Drehung je Finger im Knöchel],
   k: [sichtbare Länge 0..1 je Finger], pr: [Druck 0..1 je Finger] }. L: zweite Zeichenfläche gleicher Größe für die
   Fingerschatten (die laufen so zum Knöchel hin weich aus); ohne sie wird direkt schattiert. */
function draw(c, pose, styleName, L) {
  var S = STYLES[styleName] || STYLES.warm, bs = bones(pose), G = palmGeom(bs, pose), i;
  var order = [0, 4, 3, 2, 1];   /* Daumen zuerst (liegt am Zeigefinger darunter), dann vom kleinen Finger her */
  var skin = c.createLinearGradient(220, 20, 260, 470); skin.addColorStop(0, rgba(S.top, 1)); skin.addColorStop(1, rgba(S.bot, 1));
  /* 1) Haut: alle Teile in einer Farbe, ergibt eine Fläche ohne Nähte */
  c.save(); c.fillStyle = skin;
  order.forEach(function (j) { fingerPath(c, bs[j]); c.fill(); });
  c.beginPath(); spline(c, G.palm, true); c.closePath(); c.fill();
  webPath(c, G.web); c.fill();
  c.restore();
  /* 2) Licht und Form der ganzen Hand */
  c.save(); c.globalCompositeOperation = 'source-atop';
  var gl = c.createLinearGradient(110, 120, 380, 440); gl.addColorStop(0, rgba(S.light, 0.2)); gl.addColorStop(0.55, rgba(S.light, 0)); gl.addColorStop(1, rgba(S.dark, 0.16));
  c.fillStyle = gl; c.fillRect(-300, -200, 1000, 900);
  /* Handrücken gewölbt: zur Mitte heller, zu den Rändern dunkler */
  var rg = c.createRadialGradient(258, 318, 10, 252, 330, 150); rg.addColorStop(0, rgba(S.light, 0.18)); rg.addColorStop(0.7, rgba(S.light, 0)); rg.addColorStop(1, rgba(S.dark, 0.1));
  c.fillStyle = rg; c.fillRect(-300, -200, 1000, 900);
  /* Sehnen: nur angedeutet */
  c.lineCap = 'round';
  for (i = 1; i < 5; i++) {
    var B = bs[i].B, s0 = [236 + (i - 2.5) * 14, 448], m0 = [(s0[0] + B[0]) / 2, (s0[1] + B[1]) / 2 + 6];
    var tg = c.createLinearGradient(s0[0], s0[1], B[0], B[1]); tg.addColorStop(0, rgba(S.light, 0)); tg.addColorStop(0.65, rgba(S.light, 0.16)); tg.addColorStop(1, rgba(S.light, 0));
    c.strokeStyle = tg; [16, 10, 5].forEach(function (lw) { c.lineWidth = lw; c.globalAlpha = 0.4; c.beginPath(); c.moveTo(s0[0], s0[1]); c.quadraticCurveTo(m0[0], m0[1], B[0], B[1] + 22); c.stroke(); }); c.globalAlpha = 1;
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
    var b = bs[j], Wd = WM[b.f.n][3];
    D.save(); fingerPath(D, b); D.clip();
    if (L) { D.globalCompositeOperation = 'destination-out'; D.fillStyle = '#000'; D.fillRect(-300, -200, 1000, 900); D.globalCompositeOperation = 'source-over'; }
    var e0 = b.at(0.5, Wd * 0.62), e1 = b.at(0.5, -Wd * 0.62), cy = D.createLinearGradient(e0[0], e0[1], e1[0], e1[1]);
    cy.addColorStop(0, rgba(S.dark, S.shade * 0.85)); cy.addColorStop(0.2, rgba(S.dark, 0.05)); cy.addColorStop(0.35, rgba(S.light, S.gloss));
    cy.addColorStop(0.55, rgba(S.light, 0.03)); cy.addColorStop(0.84, rgba(S.dark, S.shade * 0.55)); cy.addColorStop(1, rgba(S.dark, S.shade));
    D.fillStyle = cy; D.fillRect(-300, -200, 1000, 900);
    if (L) {   /* zum Knöchel hin ausblenden */
      var f0 = b.at(j === 0 ? 0.04 : 0.0, 0), f1 = b.at(j === 0 ? 0.3 : 0.24, 0), fd = D.createLinearGradient(f0[0], f0[1], f1[0], f1[1]);
      fd.addColorStop(0, 'rgba(0,0,0,1)'); fd.addColorStop(0.5, 'rgba(0,0,0,.45)'); fd.addColorStop(1, 'rgba(0,0,0,0)');
      D.globalCompositeOperation = 'destination-out'; D.fillStyle = fd; D.fillRect(-300, -200, 1000, 900);
    }
    D.restore();
  });
  if (L) { c.save(); c.setTransform(1, 0, 0, 1, 0, 0); c.globalCompositeOperation = 'source-atop'; c.drawImage(L.canvas, 0, 0); c.restore(); }
  /* 4) Gelenke, Falten, Nägel */
  order.forEach(function (j) {
    var b = bs[j], Wd = WM[b.f.n][3], th = j === 0, wt = WM[b.f.n][6];
    c.save(); fingerPath(c, b); c.clip();
    var joints = th ? [[b.f.pip, 3, 0.56]] : [[b.f.pip, 3, 0.6], [b.f.dip, 2, 0.48]];
    joints.forEach(function (jt) {
      var kj = pose.k ? pose.k[j] : 1, curl = Math.max(0, Math.min(1, (1 - kj) / 0.18));
      var p = b.at(jt[0] - 0.01, Wd * 0.06), hg = c.createRadialGradient(p[0], p[1], 1, p[0], p[1], Wd * 0.55);
      hg.addColorStop(0, rgba(S.light, 0.2 + 0.22 * curl)); hg.addColorStop(1, rgba(S.light, 0)); c.fillStyle = hg; c.fillRect(p[0] - Wd, p[1] - Wd, Wd * 2, Wd * 2);
      c.lineCap = 'round';
      for (var q = 0; q < jt[1]; q++) {
        var cen = (jt[1] - 1) / 2, s = jt[0] + (q - cen) * 0.017, hw = Wd * jt[2] / 2 * (1 - Math.abs(q - cen) * 0.22);
        var p0 = b.at(s, hw), p1 = b.at(s, -hw * 0.9), pm = b.at(s - 0.014, hw * 0.05);
        c.strokeStyle = rgba(S.dark, q === Math.round(cen) ? 0.34 : 0.22); c.lineWidth = q === Math.round(cen) ? 1.6 : 1.1;
        c.beginPath(); c.moveTo(p0[0], p0[1]); c.quadraticCurveTo(pm[0], pm[1], p1[0], p1[1]); c.stroke();
      }
    });
    /* Nagel: schmaler als die Kuppe, mit Nagelbett, heller Kante und Glanz */
    var kc = pose.k ? pose.k[j] : 1, fsh = Math.max(0.55, Math.min(1, (kc - 0.7) / 0.3)), capR = wt * 0.47, nl = Math.min(b.L * 0.21, wt * 0.95) * fsh, nw = wt * 0.66, sT = 1 - capR * 0.28 / b.L, sB = sT - nl / b.L;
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
    /* Druck: die Kuppe wird etwas dunkler und rötlicher */
    var pr = pose.pr ? pose.pr[j] : 0;
    if (pr > 0.05) { var kp = b.at(1 - capR / b.L, 0), kg = c.createRadialGradient(kp[0], kp[1], 2, kp[0], kp[1], Wd * 0.8); kg.addColorStop(0, 'rgba(150,62,42,' + 0.3 * pr + ')'); kg.addColorStop(1, 'rgba(150,62,42,0)'); c.fillStyle = kg; c.fillRect(kp[0] - Wd, kp[1] - Wd, Wd * 2, Wd * 2); }
    c.restore();
  });
  /* 5) Knöchel auf dem Handrücken: helle Kuppen, dahinter eine kleine Mulde */
  c.save(); c.globalCompositeOperation = 'source-atop';
  for (i = 1; i < 5; i++) {
    var K = bs[i].at(0.0, 0), r = WM[bs[i].f.n][0] * 0.55, kg2 = c.createRadialGradient(K[0] - 3, K[1] - 5, 1, K[0], K[1], r);
    kg2.addColorStop(0, rgba(S.light, 0.36)); kg2.addColorStop(0.55, rgba(S.light, 0.1)); kg2.addColorStop(1, rgba(S.light, 0));
    c.fillStyle = kg2; c.fillRect(K[0] - r, K[1] - r, r * 2, r * 2);
    var Dp = bs[i].at(-0.2, 0), dg = c.createRadialGradient(Dp[0], Dp[1], 1, Dp[0], Dp[1], r);
    dg.addColorStop(0, rgba(S.dark, 0.06)); dg.addColorStop(1, rgba(S.dark, 0)); c.fillStyle = dg; c.fillRect(Dp[0] - r, Dp[1] - r, r * 2, r * 2);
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
  var wf = c.createLinearGradient(0, 405, 0, 478); wf.addColorStop(0, 'rgba(0,0,0,0)'); wf.addColorStop(0.45, 'rgba(0,0,0,.18)'); wf.addColorStop(0.8, 'rgba(0,0,0,.7)'); wf.addColorStop(1, 'rgba(0,0,0,1)');
  c.fillStyle = wf; c.fillRect(-60, 400, 520, 140);
  c.restore();
}
/* Länge und Richtung im Modell (für den Planer) */
window.KTHand = { draw: draw, F: F, CMC: CMC, STYLES: STYLES, bones: bones };
})();
