/* Referenz-Bühne (14.12.2026): Hände als fertige Bilder aus Blender, schräg von hinten wie auf den Referenzbildern.
   32 Fingerstellungen (je Finger oben oder gedrückt) in einem Sammelbild, dazu Lichtsaum und Schein als Masken,
   die zur Laufzeit in der Handfarbe eingefärbt werden. Linke Hand = gespiegelte rechte Hand.
   Quelle: MakeHuman-Hand (CC0) in Blender gerendert, Mit lokaler Bild-KI (SDXL, Tiefen-ControlNet) zu echter Haut veredelt. Bauweg in tests/referenz-buehne/. */
(function () {
  var R = { ok: false, img: null, rim: null, glow: null, meta: null, tint: {} };
  function load(src) { return new Promise(function (res, rej) { var i = new Image(); i.onload = function () { res(i); }; i.onerror = rej; i.src = src; }); }
  function start() {
    if (R.loading) return; R.loading = true;
    Promise.all([fetch('ref/haende.json').then(function (r) { return r.json(); }), load('ref/haende.webp'), load('ref/haende-rand.webp'), load('ref/haende-schein.webp')])
      .then(function (a) { R.meta = a[0]; R.img = a[1]; R.rim = a[2]; R.glow = a[3]; R.ok = true; })
      .catch(function () { R.fail = true; });
  }
  function tinted(which, col) {
    var k = which + col.join(','); if (R.tint[k]) return R.tint[k];
    var src = which === 'rim' ? R.rim : R.glow, c = document.createElement('canvas'); c.width = src.width; c.height = src.height;
    var g = c.getContext('2d'); g.drawImage(src, 0, 0); g.globalCompositeOperation = 'source-in';
    g.fillStyle = 'rgb(' + col.join(',') + ')'; g.fillRect(0, 0, c.width, c.height);
    R.tint[k] = c; return c;
  }
  /* o: { mask, prev, mix, x (Bildschirm-x der Fingerspitzen-Mitte), y (Bildschirm-y der Mittelfingerspitze), s (Bildpunkte je Sprite-Bildpunkt), mir, col, a, rim, glow } */
  function draw(cx, o) {
    if (!R.ok) { start(); return false; }
    var M = R.meta, cw = M.cw, ch = M.ch, cols = M.cols;
    var p0 = M.pts[o.mask], ax = (p0.index[0] + p0.middle[0] + p0.ring[0]) / 3, ay = p0.middle[1];
    cx.save();
    cx.translate(o.x, o.y); cx.scale(o.mir ? -o.s : o.s, o.s); cx.translate(-ax, -ay);
    function cell(m, a, img, sc) { var X = (m % cols) * cw, Y = Math.floor(m / cols) * ch; cx.globalAlpha = a; cx.drawImage(img, X / sc, Y / sc, cw / sc, ch / sc, 0, 0, cw, ch); }
    var a = o.a == null ? 1 : o.a;
    if (o.glow > 0) { cx.globalCompositeOperation = 'lighter'; cell(o.mask, a * o.glow, tinted('glow', o.col), 2); cx.globalCompositeOperation = 'source-over'; }
    if (o.prev != null && o.prev !== o.mask && o.mix < 1) { cell(o.prev, a, R.img, 1); cell(o.mask, a * o.mix, R.img, 1); }
    else cell(o.mask, a, R.img, 1);
    if (o.rim > 0) { cx.globalCompositeOperation = 'lighter'; cell(o.mask, a * o.rim, tinted('rim', o.col), 2); cx.globalCompositeOperation = 'source-over'; }
    cx.restore(); cx.globalAlpha = 1;
    return true;
  }
  /* 14.12.2026 (Masterprompt Referenzniveau): Hände aus Teilen. Eine Handstellung, Handfläche mit Ärmel und fünf Finger als eigene Ebenen
     (tests/referenz-buehne/teile.py). Jeder Finger dreht sich um seinen Grundknöchel, bis die Spitze über seiner Taste steht, und wird zum
     Drücken etwas eingezogen. Kein Überblenden zwischen fertigen Bildern mehr, darum keine doppelten Umrisse. Variante A: echte Haut,
     B: gezeichnet mit sichtbaren Fingergelenken. */
  var P = {};
  function pstart(v) {
    var q = P[v] || (P[v] = { ok: false, tint: {} }); if (q.loading) return q; q.loading = true;
    var b = 'ref/teile-' + v.toLowerCase();
    Promise.all([fetch(b + '.json').then(function (r) { return r.json(); }), load(b + '.webp'), load(b + '-rand.webp'), load(b + '-schein.webp')])
      .then(function (a) { q.meta = a[0]; q.img = a[1]; q.rim = a[2]; q.glow = a[3]; q.ok = true; })
      .catch(function () { q.fail = true; });
    return q;
  }
  function ptint(q, which, col) {
    var k = which + col.join(','); if (q.tint[k]) return q.tint[k];
    var src = which === 'rim' ? q.rim : q.glow, c = document.createElement('canvas'); c.width = src.width; c.height = src.height;
    var g = c.getContext('2d'); g.drawImage(src, 0, 0); g.globalCompositeOperation = 'source-in';
    g.fillStyle = 'rgb(' + col.join(',') + ')'; g.fillRect(0, 0, c.width, c.height);
    q.tint[k] = c; return c;
  }
  /* Haut im Licht der Hand: das ganze Sammelbild einmal je Handfarbe getönt (Referenz Glut und Mondnacht: die Hände nehmen das Licht der Bühne an) */
  function skin(q, col, k) {
    if (!(k > 0)) return q.img;
    var key = 'skin' + col.join(',') + ':' + k; if (q.tint[key]) return q.tint[key];
    var c = document.createElement('canvas'); c.width = q.img.width; c.height = q.img.height;
    var g = c.getContext('2d'); g.drawImage(q.img, 0, 0);
    var fc = col.map(function (v) { return (255 + (v - 255) * k) / 255; });
    /* 15.12. Tönung Bildpunkt für Bildpunkt: „multiply“ auf der Leinwand machte halb durchsichtige Ränder hell (dort wirkte die Füllfarbe fast pur),
       das gab helle Kästchen-Linien und ein Glasband über den Knöcheln (Blindprüfer Runde 8) */
    try {
      var id = g.getImageData(0, 0, c.width, c.height), d = id.data;
      for (var i = 0; i < d.length; i += 4) { d[i] = d[i] * fc[0]; d[i + 1] = d[i + 1] * fc[1]; d[i + 2] = d[i + 2] * fc[2]; }
      g.putImageData(id, 0, 0);
    } catch (e) {
      g.globalCompositeOperation = 'multiply'; g.fillStyle = 'rgb(' + fc.map(function (v) { return Math.round(v * 255); }).join(',') + ')'; g.fillRect(0, 0, c.width, c.height);
      g.globalCompositeOperation = 'destination-in'; g.drawImage(q.img, 0, 0);
    }
    q.tint[key] = c; return c;
  }
  var ORD = ['f1', 'f5', 'f4', 'f2', 'f3'];
  /* o: { v ('A'|'B'), x, y (Bildschirm: Mitte der Spitzen von Zeige-, Mittel- und Ringfinger), s (Bildschirmpunkte je Bildpunkt), mir, col, a, rim, glow,
          rot (Drehung der ganzen Hand), f: [5 x { dx (Spitze gegenüber der Mitte, in Bildpunkten), r (Längenfaktor), pr (gedrückt 0..1), kc (Tastenfarbe) }] } */
  function anchor(M) { var p = M.pts; return [(p['2'].tip[0] + p['3'].tip[0] + p['4'].tip[0]) / 3, p['3'].tip[1]]; }
  /* Ruhende Hand (halbe Deckkraft): erst ganz deckend in eine eigene Ebene, dann als Ganzes blass, sonst scheinen die Teile durcheinander durch (Prüfer: „geisterhaft“) */
  var OFF = null;
  function drawParts(cx, o) {
    var q0 = pstart(o.v || 'B'); if (!q0.ok) return false;
    var a0 = o.a == null ? 1 : o.a;
    if (a0 < 0.98 && cx.getTransform) {
      var cv = cx.canvas; if (!OFF) OFF = document.createElement('canvas');
      if (OFF.width !== cv.width || OFF.height !== cv.height) { OFF.width = cv.width; OFF.height = cv.height; }
      var og = OFF.getContext('2d'); og.setTransform(1, 0, 0, 1, 0, 0); og.clearRect(0, 0, OFF.width, OFF.height); og.setTransform(cx.getTransform());
      var o2 = Object.assign({}, o, { a: 1, dpr: cv.clientWidth ? cv.width / cv.clientWidth : 1 }); drawParts1(og, o2); o.tipsOut = o2.tipsOut; o.tipsScr = o2.tipsScr; o.dX = o2.dX; o.sx = o2.sx;
      cx.save(); cx.setTransform(1, 0, 0, 1, 0, 0); cx.globalAlpha = a0; cx.drawImage(OFF, 0, 0); cx.restore();
      return true;
    }
    return drawParts1(cx, o);
  }
  function drawParts1(cx, o) {
    var q = pstart(o.v || 'B'); if (!q.ok) return false;
    var M = q.meta, C = M.cells, an = anchor(M), wr = M.wrist, a = o.a == null ? 1 : o.a, rot = o.rot || 0;
    var cr = Math.cos(rot), sr = Math.sin(rot);
    function rp(p) { var x = p[0] - wr[0], y = p[1] - wr[1]; return [wr[0] + x * cr - y * sr, wr[1] + x * sr + y * cr]; }
    /* 15.12. weite Griffe (Oktave): die Hand spreizt mit dem Tonabstand. Liegen die gedrückten Tasten weiter auseinander als die Kuppen der ruhenden Hand,
       wird die ganze Hand um die Mitte seitlich gedehnt (bis 1,4), statt dass die Leuchttaste neben der Hand liegt (Blindprüfer Oktave C3/C4) */
    var sxh = 1, pmin = 1e9, pmax = -1e9, nmin = 1e9, nmax = -1e9, npr = 0;
    for (var pi = 0; pi < 5; pi++) { var PF = o.f && o.f[pi]; if (!PF || PF.dx == null || (PF.pr || 0) < 0.3) continue; var tq = rp(M.pts[String(pi + 1)].tip)[0] - an[0]; npr++;
      pmin = Math.min(pmin, PF.dx); pmax = Math.max(pmax, PF.dx); nmin = Math.min(nmin, tq); nmax = Math.max(nmax, tq); }
    if (npr >= 2 && nmax - nmin > 5) sxh = Math.max(o.sxn || 0.85, Math.min(o.sxm || 1.4, (pmax - pmin) / (nmax - nmin)));
    o.sx = sxh;
    cx.save();
    cx.translate(o.x, o.y); cx.scale(o.mir ? -o.s : o.s, o.s); if (sxh !== 1) cx.scale(sxh, 1); cx.translate(-an[0], -an[1]);
    function cell(name, img, dv) { var c = C[name]; cx.drawImage(img, c.x / dv, c.y / dv, c.w / dv, c.h / dv, c.ox, c.oy, c.w, c.h); }
    /* Schein der ganzen Hand */
    if (o.glow > 0) {
      cx.save(); cx.translate(wr[0], wr[1]); cx.rotate(rot); cx.translate(-wr[0], -wr[1]);
      cx.globalCompositeOperation = 'lighter'; cx.globalAlpha = a * o.glow; var G = M.glow; cx.drawImage(ptint(q, 'glow', o.col), G.ox, G.oy, G.w, G.h);
      cx.restore(); cx.globalCompositeOperation = 'source-over';
    }
    cx.globalAlpha = a;
    var SK = skin(q, o.col, o.tint || 0);
    /* Finger lösen: Drehung um den Knöchel (Daumen: zuerst Länge, er liegt quer), danach die ganze Hand so weit seitlich schieben,
       dass gedrückte Finger, die ihre Taste nicht erreichen, doch darauf liegen (Oktaven, weite Griffe) */
    function solve(dX) {
      var S = [];
      for (var i = 0; i < 5; i++) {
        var F = o.f[i] || {}, p = M.pts[String(i + 1)];
        var m = rp(p.mcp), t = rp(p.tip); m[0] += dX; t[0] += dX;
        /* steil von hinten (M.steep): Finger nicht strecken, sonst lösen sich die gebeugten Kuppen von der Hand; beim Drücken nur leicht kürzer */
        var r = M.steep ? 1 - 0.04 * (F.pr || 0) : (F.r || 1) * (1 - 0.09 * (F.pr || 0)), tx = an[0] + (F.dx == null ? p.tip[0] - an[0] : F.dx / sxh), th = 0;
        var vx0 = t[0] - m[0], vy0 = t[1] - m[1];
        /* Daumen quer (alte Stellung): erst Länge anpassen. Daumen steil (lockere Stellung set4): wie ein Finger drehen, Länge nur leicht */
        var thq = i === 0 && Math.abs(vx0) > Math.abs(vy0);
        if (thq && F.dx != null && Math.abs(vx0) > 1) r = Math.max(0.7, Math.min(1.3, (tx - m[0]) / vx0));
        else if (i === 0) r = Math.max(0.9, Math.min(1.08, r));
        var vx = vx0 * r, vy = vy0 * r, L = Math.sqrt(vx * vx + vy * vy) || 1, phi = Math.atan2(vx, -vy), lim = thq ? 0.3 : i === 0 ? 0.2 : (o.flim || 0.6);
        th = Math.asin(Math.max(-1, Math.min(1, (tx - m[0]) / L))) - phi; if (!isFinite(th)) th = 0; th = Math.max(-lim, Math.min(lim, th));
        if (F.dx == null) th = 0;
        var c = Math.cos(th), sn = Math.sin(th), tip = [m[0] + vx * c - vy * sn, m[1] + vx * sn + vy * c];
        S[i] = { m: m, r: r, th: th, tip: tip, err: F.dx == null ? 0 : tx - tip[0], pr: F.pr || 0, kc: F.kc, al: Math.atan2(vy0, vx0) };
      }
      return S;
    }
    var dX = 0, SV = solve(0);
    for (var it = 0; it < 2; it++) {
      var ew = 0, es = 0; for (var e = 0; e < 5; e++) if (SV[e].pr > 0.3 && Math.abs(SV[e].err) > 1) { ew += SV[e].pr; es += SV[e].err * SV[e].pr; }
      if (!ew) break; dX += Math.max(-60, Math.min(60, es / ew)); SV = solve(dX);
    }
    o.dX = dX;
    /* Unterarm im dunklen Ärmel bis zum unteren Rand (Referenz Thema 3, 5, 7), mit Lichtkante in der Handfarbe; liegt unter der Hand */
    if (o.arm > 0) {
      var cw0 = C.palm, wx = wr[0], wy = wr[1], ww = cw0.w * (M.arm_w || (M.steep ? 0.34 : 0.26)), len = o.arm, sp = 0.32;
      cx.save(); cx.translate(dX, 0); cx.translate(wx, wy); cx.rotate(rot * 0.5 - (o.arma || 0));   /* arma: Unterarm schräg nach außen wie auf den Referenzen */
      var cs0 = o.col.join(','), ga = cx.createLinearGradient(-ww * (1 + sp), 0, ww * (1 + sp), 0);
      ga.addColorStop(0, 'rgba(' + cs0 + ',0)'); ga.addColorStop(0.06, 'rgba(' + cs0 + ',0.55)'); ga.addColorStop(0.14, 'rgb(26,20,34)');
      ga.addColorStop(0.5, 'rgb(14,11,20)'); ga.addColorStop(0.86, 'rgb(26,20,34)'); ga.addColorStop(0.94, 'rgba(' + cs0 + ',0.55)'); ga.addColorStop(1, 'rgba(' + cs0 + ',0)');
      cx.globalAlpha = a; cx.fillStyle = ga; cx.beginPath();
      cx.moveTo(-ww, 0); cx.quadraticCurveTo(0, -ww * 0.35, ww, 0); cx.lineTo(ww * (1 + sp), len); cx.lineTo(-ww * (1 + sp), len); cx.closePath(); cx.fill();
      if (M.steep) {   /* Strickrippen längs des Ärmels wie auf den Referenzbildern (Thema 3, 5: dicker Pulloverärmel) */
        cx.save(); cx.clip(); cx.lineWidth = ww * 0.05;
        for (var rb = -5; rb <= 5; rb++) { var fx0 = rb / 5.5; cx.strokeStyle = rb % 2 ? 'rgba(0,0,0,0.28)' : 'rgba(120,110,140,0.10)'; cx.beginPath(); cx.moveTo(fx0 * ww, -ww * 0.3); cx.lineTo(fx0 * ww * (1 + sp), len); cx.stroke(); }
        cx.restore();
      }
      cx.restore();
    }
    /* Handfläche mit Ärmel (seitlich mitgeschoben) */
    cx.save(); cx.translate(dX, 0); cx.translate(wr[0], wr[1]); cx.rotate(rot); cx.translate(-wr[0], -wr[1]);
    cell('palm', SK, 1);
    if (o.rim > 0) { cx.globalCompositeOperation = 'lighter'; cx.globalAlpha = a * o.rim; cell('palm', ptint(q, 'rim', o.col), 1); cx.globalCompositeOperation = 'source-over'; cx.globalAlpha = a; }
    cx.restore();
    var tips = [];
    for (var k = 0; k < ORD.length; k++) {
      var nm = ORD[k], i = +nm[1] - 1, Q = SV[i], m = Q.m, pr = Q.pr;
      var al = Q.al;
      cx.save();
      /* rückwärts gelesen: Hand um das Handgelenk drehen und seitlich schieben, Finger entlang seiner Achse strecken, um den Knöchel auf die Taste drehen */
      cx.translate(m[0], m[1]); cx.rotate(Q.th); cx.rotate(al); cx.scale(Q.r, 1); cx.rotate(-al); cx.translate(-m[0], -m[1]);
      cx.translate(dX, 0); cx.translate(wr[0], wr[1]); cx.rotate(rot); cx.translate(-wr[0], -wr[1]);
      cell(nm, SK, 1);
      if (o.rim > 0) { cx.globalCompositeOperation = 'lighter'; cx.globalAlpha = a * o.rim * (1 + 0.6 * pr); cell(nm, ptint(q, 'rim', Q.kc && pr > 0.05 ? Q.kc : o.col), 1); cx.globalCompositeOperation = 'source-over'; cx.globalAlpha = a; }
      cx.restore();
      tips[i] = [Q.tip[0], Q.tip[1], pr, Q.kc];
    }
    /* Licht an der Fingerkuppe, solange der Finger drückt, und ein kurzer Stern beim Anschlag (Glut Thema 3: farbiges Licht an Taste und Kuppe) */
    if (o.tipl > 0) {
      cx.globalCompositeOperation = 'lighter'; cx.globalAlpha = a;
      for (var j = 0; j < 5; j++) {
        var T = tips[j]; if (!T || T[2] < 0.05) continue;
        var kc = T[3] || o.col, rr = 70, w = T[2] * o.tipl, cs = kc.join(','), g = cx.createRadialGradient(T[0], T[1], 0, T[0], T[1], rr);
        g.addColorStop(0, 'rgba(255,255,255,' + (0.55 * w).toFixed(3) + ')'); g.addColorStop(0.12, 'rgba(' + cs + ',' + (0.75 * w).toFixed(3) + ')');
        g.addColorStop(0.45, 'rgba(' + cs + ',' + (0.22 * w).toFixed(3) + ')'); g.addColorStop(1, 'rgba(' + cs + ',0)');
        cx.fillStyle = g; cx.fillRect(T[0] - rr, T[1] - rr, rr * 2, rr * 2);
        var F = o.f[j] || {}, st = F.st;
        if (st != null && st >= 0 && st < 0.32) {
          var k = 1 - st / 0.32, R = 34 + 70 * (st / 0.32);
          cx.save(); cx.translate(T[0], T[1]); cx.rotate(0.3);
          for (var r4 = 0; r4 < 4; r4++) {
            var L = (r4 % 2 ? 0.55 : 1) * R, gl = cx.createLinearGradient(0, 0, L, 0);
            gl.addColorStop(0, 'rgba(255,255,255,' + (0.95 * k).toFixed(3) + ')'); gl.addColorStop(0.3, 'rgba(' + cs + ',' + (0.7 * k).toFixed(3) + ')'); gl.addColorStop(1, 'rgba(' + cs + ',0)');
            cx.fillStyle = gl; cx.beginPath(); cx.moveTo(0, -3.2); cx.lineTo(L, 0); cx.lineTo(0, 3.2); cx.closePath(); cx.fill(); cx.rotate(Math.PI / 2);
          }
          cx.restore();
        }
      }
      cx.globalCompositeOperation = 'source-over';
    }
    /* 15.12. Kuppen in Bildschirmpunkten (CSS-Pixel der Leinwand) für andere Ebenen, z.B. Lichtpunkt unter der echten Kuppe: [x, y, gedrückt 0..1, Tastenfarbe] */
    var scr = [];
    if (cx.getTransform) { var TM = cx.getTransform(), dpr = (cx.canvas && cx.canvas.clientWidth) ? cx.canvas.width / cx.canvas.clientWidth : (o.dpr || 1);
      for (var u = 0; u < 5; u++) { var TT = tips[u]; if (!TT) { scr[u] = null; continue; } var P2 = TM.transformPoint({ x: TT[0], y: TT[1] }); scr[u] = [P2.x / dpr, P2.y / dpr, TT[2], TT[3]]; } }
    o.tipsScr = scr;
    cx.restore(); cx.globalAlpha = 1;
    o.tipsOut = tips;
    return true;
  }
  /* 15.12. Hand D: ganze, ungeschnittene Hände aus Marvins Handblatt (tests/referenz-buehne/ganz.py, vier Stellungen n e w k).
     Bei den Teile-Händen (B, C) steckt der Krallen-Fächer im Bild, und geschnittene Finger zeigen Lücken; die ganze Hand behält Marvins Form.
     Die Stellung folgt der Griffweite (weit: abgespreizter Daumen), die Hand rutscht so, dass die gedrückten Kuppen auf ihren Tasten liegen,
     dazu höchstens 8 % Breite. Wechsel der Stellung mit kurzer Überblendung. */
  var WQ = { ok: false, tint: {} };
  function wstart() {
    if (WQ.loading) return WQ; WQ.loading = true; var b = 'ref/haende-d';
    Promise.all([fetch(b + '.json').then(function (r) { return r.json(); }), load(b + '.webp'), load(b + '-rand.webp'), load(b + '-schein.webp')])
      .then(function (a) { WQ.meta = a[0]; WQ.img = a[1]; WQ.rim = a[2]; WQ.glow = a[3]; WQ.ok = true;
        /* Fingergewichte schon im Leerlauf rechnen, nicht beim ersten Anschlag (kostet einige zehn Millisekunden) */
        ['n', 'e', 'k'].forEach(function (p, i) { setTimeout(function () { try { if (WQ.meta.poses[p]) wmask(p, WQ.meta.poses[p]); } catch (e) { WOK = false; } }, 400 + i * 150); }); })
      .catch(function () { WQ.fail = true; });
    return WQ;
  }
  /* Haut im Bühnenlicht: Helligkeit bleibt, die Farbe wandert zur Handfarbe (Referenz Thema 3: linke Hand orange, rechte rot), dazu etwas dunkler */
  function wskin(col, k, dk) {
    var key = 'skin' + col.join(',') + ':' + k + ':' + dk; if (WQ.tint[key]) return WQ.tint[key];
    var c = document.createElement('canvas'); c.width = WQ.img.width; c.height = WQ.img.height;
    var g = c.getContext('2d'); g.drawImage(WQ.img, 0, 0);
    try {
      var id = g.getImageData(0, 0, c.width, c.height), d = id.data, cr = col[0] / 255, cg = col[1] / 255, cb = col[2] / 255;
      /* Licht kommt von den Tasten oben: zum Handgelenk hin dunkler (alle Stellungen beginnen im Sammelbild bei y = 0) */
      var Wd = c.width, Hd = c.height;
      for (var i = 0; i < d.length; i += 4) { if (!d[i + 3]) continue;
        var yy = Math.floor(i / 4 / Wd) / Hd, vf = dk * (1 - 0.5 * Math.max(0, Math.min(1, (yy - 0.3) / 0.6)));
        var L0 = (d[i] * 0.3 + d[i + 1] * 0.55 + d[i + 2] * 0.15) / 255, L = Math.pow(L0, 1.25) * 330;
        d[i] = Math.min(255, (d[i] * (1 - k) + L * cr * k) * vf); d[i + 1] = Math.min(255, (d[i + 1] * (1 - k) + L * cg * k) * vf); d[i + 2] = Math.min(255, (d[i + 2] * (1 - k) + L * cb * k) * vf); }
      g.putImageData(id, 0, 0);
    } catch (e) { }
    WQ.tint[key] = c; return c;
  }
  function wtint(which, col) {
    var k = which + col.join(','); if (WQ.tint[k]) return WQ.tint[k];
    var src = which === 'rim' ? WQ.rim : WQ.glow, c = document.createElement('canvas'); c.width = src.width; c.height = src.height;
    var g = c.getContext('2d'); g.drawImage(src, 0, 0); g.globalCompositeOperation = 'source-in'; g.fillStyle = 'rgb(' + col.join(',') + ')'; g.fillRect(0, 0, c.width, c.height);
    WQ.tint[k] = c; return c;
  }
  /* 16.12. (Marvin 13:11: „die Finger bewegen sich eigentlich gar nicht“): Hand D ist ein festes Bild der ganzen Hand, bisher sank nur die ganze Hand.
     Jetzt bewegt sich jeder Finger für sich: der gedrückte Finger wird entlang seiner Achse zum Grundknöchel hin gestaucht (von schräg hinten sieht ein Finger,
     der die Taste herunterdrückt und sich krümmt, kürzer aus, die Kuppe geht nach unten), die Nachbarfinger gehen ein wenig mit, der Rest der Hand bleibt stehen.
     Zuschnitt (nach unabhängiger Prüfung, von Hand gesetzte Vielecke rissen Splitter aus den Fingern): jedes Hautpixel gehört weich zu dem Finger, dessen Achse
     (Knöchel m bis Kuppe) am nächsten liegt, höchstens eine halbe Fingerbreite daneben, und blendet am Knöchel in die Handfläche über. Handfläche = Bild mal
     ohne die Finger; die Finger liegen in einer kleinen Hilfsfläche darüber und überlappen am Knöchel die Handfläche: unbewegt ergibt das das Originalbild, keine Naht.
     WFA: Knöchel je Stellung (Bildpunkte, gemessen an Marvins Handblatt, w ist aus), WFK: Stauchung bei vollem Druck (Finger, Daumen, Mitnahme der Nachbarn). */
  var WFA = { n: [[38, 236], [100, 148], [165, 138], [221, 150], [276, 190]], e: [[38, 236], [98, 146], [164, 140], [223, 152], [280, 190]], k: [[40, 236], [104, 146], [171, 138], [229, 150], [285, 195]] },
    WFK = { f: 0.2, th: 0.14, nb: 0.3, hw: [24, 28, 28, 28, 26], soft: 8, min: 0.02 }, WMK = {}, WPT = {}, WPK = [], WPB = 0, WPS = {};
  var WOK = true;   /* fällt auf feste Hand zurück, falls Bildpunkte nicht lesbar sind */
  function sstep(a, b, x) { var t = Math.max(0, Math.min(1, (x - a) / (b - a))); return t * t * (3 - 2 * t); }
  /* Gewichte je Finger für eine Stellung, einmal aus dem Alphakanal */
  function wmask(p, P) {
    if (WMK[p]) return WMK[p];
    /* Zuordnung je Punkt (Prüfer 2. Runde: weiche seitliche Ränder gaben Streifen, nächste Achse schnitt anliegende Finger falsch):
       Hautpunkte gehören zu dem Finger, den man von seiner Achse aus auf kürzestem Weg ÜBER HAUT erreicht (Lücken zwischen den Fingern trennen sauber),
       durchsichtige Punkte (Lichtsaum) zum Finger mit der nächsten Achse. Seitlich hart: nur Punkte bis hw+12 neben der Achse, sonst Handfläche.
       Entlang der Achse weich: Finger blendet am Knöchel auf (s 0 bis 0,08), die Handfläche gibt den Punkt erst danach ab (s 0,1 bis 0,16),
       der Finger liegt darüber: unbewegt genau das Originalbild, gestaucht weder Loch noch Doppelkante. Saum (wird addiert): genaue Aufteilung. */
    var c = document.createElement('canvas'); c.width = P.w; c.height = P.h; var g = c.getContext('2d'); g.drawImage(WQ.img, P.x, P.y, P.w, P.h, 0, 0, P.w, P.h);
    var A = g.getImageData(0, 0, P.w, P.h).data, n = P.w * P.h, Wd = P.w, m = WFA[p], i, k, x, y;
    var lab = new Int8Array(n).fill(-1), Q = new Int32Array(n), qh = 0, qt = 0;
    /* Saat: Punkte auf jeder Achse von 25 % bis 95 % der Länge, die Haut sind */
    for (i = 0; i < 5; i++) { var T = P.tips[i]; for (var t0 = 0.25; t0 <= 0.95; t0 += 0.01) { x = Math.round(m[i][0] + (T[0] - m[i][0]) * t0); y = Math.round(m[i][1] + (T[1] - m[i][1]) * t0); if (x < 0 || y < 0 || x >= P.w || y >= P.h) continue; k = y * Wd + x; if (A[k * 4 + 3] > 20 && lab[k] < 0) { lab[k] = i; Q[qt++] = k; } } }
    while (qh < qt) { k = Q[qh++]; x = k % Wd; y = (k - x) / Wd; var L = lab[k];
      if (x > 0 && lab[k - 1] < 0 && A[(k - 1) * 4 + 3] > 20) { lab[k - 1] = L; Q[qt++] = k - 1; }
      if (x < Wd - 1 && lab[k + 1] < 0 && A[(k + 1) * 4 + 3] > 20) { lab[k + 1] = L; Q[qt++] = k + 1; }
      if (y > 0 && lab[k - Wd] < 0 && A[(k - Wd) * 4 + 3] > 20) { lab[k - Wd] = L; Q[qt++] = k - Wd; }
      if (y < P.h - 1 && lab[k + Wd] < 0 && A[(k + Wd) * 4 + 3] > 20) { lab[k + Wd] = L; Q[qt++] = k + Wd; } }
    /* Kontaktlinie anliegender Finger (Stellung k, Für Elise links in 63 % der Bilder): die dunkle Trennlinie (2 Punkte breit) gehört beiden Fingern,
       sonst bleibt beim Drücken ein Splitter davon stehen */
    var lab2 = new Int8Array(n).fill(-1);
    for (y = 0; y < P.h; y++) for (x = 0; x < P.w; x++) { k = y * Wd + x; var L0 = lab[k]; if (L0 < 0) continue;
      for (var dy = -2; dy <= 2 && lab2[k] < 0; dy++) for (var dx = -2; dx <= 2; dx++) { var yy = y + dy, xx = x + dx; if (yy < 0 || xx < 0 || yy >= P.h || xx >= Wd) continue; var L1 = lab[yy * Wd + xx]; if (L1 >= 0 && L1 !== L0) { lab2[k] = L1; break; } } }
    var dd, tt;
    function ax(j) { var T = P.tips[j], vx = T[0] - m[j][0], vy = T[1] - m[j][1], ux = x - m[j][0], uy = y - m[j][1]; tt = (ux * vx + uy * vy) / (vx * vx + vy * vy); var tc = Math.max(0, Math.min(1.2, tt)), ex = ux - vx * tc, ey = uy - vy * tc; dd = Math.sqrt(ex * ex + ey * ey); }   /* liest x, y der Schleife (einmal angelegt, nicht je Punkt) */
    var W = [], box = [], Cb = new Uint8Array(n), Wr = new Uint8Array(n), Ir = new Int8Array(n).fill(-1);
    for (i = 0; i < 5; i++) { W[i] = new Uint8Array(n); box[i] = [1e9, 1e9, -1, -1]; }
    for (y = 0; y < P.h; y++) for (x = 0; x < P.w; x++) {
      k = y * Wd + x; var im = lab[k], dm = 1e9, sm = 0;
      if (im < 0) { for (i = 0; i < 5; i++) { ax(i); if (dd < dm) { dm = dd; im = i; sm = tt; } } }
      else { ax(im); dm = dd; sm = tt; }
      if (sm <= 0 || dm > WFK.hw[im] + 12) continue;
      var wf = sstep(0, 0.08, sm), wc = sstep(0.1, 0.16, sm), wr = sstep(0.05, 0.12, sm);
      if (wf > 0.004) { W[im][k] = Math.round(wf * 255); var B = box[im]; if (x < B[0]) B[0] = x; if (y < B[1]) B[1] = y; if (x > B[2]) B[2] = x; if (y > B[3]) B[3] = y;
        var j2 = lab2[k]; if (j2 >= 0 && j2 !== im) { ax(j2); if (tt > 0 && dd <= WFK.hw[j2] + 12) { W[j2][k] = Math.round(sstep(0, 0.08, tt) * 255); B = box[j2]; if (x < B[0]) B[0] = x; if (y < B[1]) B[1] = y; if (x > B[2]) B[2] = x; if (y > B[3]) B[3] = y; } } }
      Cb[k] = Math.round(wc * 255); if (wr > 0.004) { Wr[k] = Math.round(wr * 255); Ir[k] = im; }
    }
    return (WMK[p] = { W: W, C: Cb, Wr: Wr, Ir: Ir, box: box });
  }
  function wparts(p, P, img, key, rim) {
    var K0 = p + ':' + key; if (WPT[K0]) { var ix = WPK.indexOf(K0); if (ix >= 0 && ix < WPK.length - 1) { WPK.splice(ix, 1); WPK.push(K0); } return WPT[K0]; }
    var MK = wmask(p, P), c = document.createElement('canvas'); c.width = P.w; c.height = P.h; var g = c.getContext('2d'); g.drawImage(img, P.x, P.y, P.w, P.h, 0, 0, P.w, P.h);
    var id = g.getImageData(0, 0, P.w, P.h), D = id.data, n = P.w * P.h, out = { base: null, f: [] };
    for (var i = 0; i < 5; i++) { var B = MK.box[i]; if (B[2] < 0) { out.f[i] = null; continue; }
      var fw = B[2] - B[0] + 1, fh = B[3] - B[1] + 1, fc = document.createElement('canvas'); fc.width = fw; fc.height = fh; var fg = fc.getContext('2d'), fd = fg.createImageData(fw, fh), F = fd.data, Wi = MK.W[i];
      for (var y = 0; y < fh; y++) for (var x = 0; x < fw; x++) { var k = (y + B[1]) * P.w + x + B[0], w = rim ? (MK.Ir[k] === i ? MK.Wr[k] : 0) : Wi[k]; if (!w) continue; var o = (y * fw + x) * 4; F[o] = D[k * 4]; F[o + 1] = D[k * 4 + 1]; F[o + 2] = D[k * 4 + 2]; F[o + 3] = Math.round(D[k * 4 + 3] * w / 255); }
      fg.putImageData(fd, 0, 0); out.f[i] = { c: fc, x: B[0], y: B[1] };
    }
    for (var q = 0; q < n; q++) { var cq = rim ? MK.Wr[q] : MK.C[q]; if (cq) D[q * 4 + 3] = Math.round(D[q * 4 + 3] * (255 - cq) / 255); }
    g.putImageData(id, 0, 0); out.base = c;
    WPK.push(K0); if (WPK.length > 12) { var ev = WPK.shift(); delete WPT[ev]; delete WPS[ev]; }   /* höchstens 12 Sätze (2 Hände x 3 Stellungen x Haut/Saum), zuletzt benutzte bleiben; Themenwechsel ändert die Farbe */
    return (WPT[K0] = out);
  }
  function wanc(P) { var t = P.tips; return [(t[1][0] + t[2][0] + t[3][0]) / 3, t[2][1]]; }
  /* Stellung wählen: gedrückte Finger (dx vom Handplaner, Bildpunkte der Normalhand) mit Verschiebung und Breite angleichen, Rest = Fehler */
  function wfit(P, f) {
    var an = wanc(P), xs = [], ys = [], ws = [];
    for (var i = 0; i < 5; i++) { var F = f[i]; if (!F || F.dx == null || (F.pr || 0) < 0.3) continue; xs.push(P.tips[i][0] - an[0]); ys.push(F.dx); ws.push(F.pr); }
    var n = xs.length, sx = 1, dX = 0;
    if (n === 1) dX = ys[0] - xs[0];
    else if (n > 1) {
      var mx = 0, my = 0, W = 0; for (var j = 0; j < n; j++) { mx += xs[j] * ws[j]; my += ys[j] * ws[j]; W += ws[j]; } mx /= W; my /= W;
      var sxy = 0, sxx = 0; for (j = 0; j < n; j++) { sxy += ws[j] * (xs[j] - mx) * (ys[j] - my); sxx += ws[j] * (xs[j] - mx) * (xs[j] - mx); }
      sx = sxx > 1 ? Math.max(0.9, Math.min(1.14, sxy / sxx)) : 1; dX = my - mx * sx;
    }
    var e = 0; for (j = 0; j < n; j++) { var r = xs[j] * sx + dX - ys[j]; e += r * r; }
    return { sx: sx, dX: dX, e: n ? Math.sqrt(e / n) : 0, n: n };
  }
  function wholeDraw(cx, o) {
    var q = wstart(); if (!q.ok) return false;
    var M = q.meta, st = o.st || (o.st = {}), now = o.t || 0, best = null, bp = null;
    for (var k = 0; k < M.order.length; k++) {
      var p = M.order[k], P = M.poses[p], R = wfit(P, o.f);
      var cost = R.e + Math.abs(R.dX) * 0.08 + (p === 'n' ? 0 : p === 'w' ? 999 : 4) + Math.abs(R.sx - 1) * 60;   /* 15.12. weite Stellung (Daumen und kleiner Finger gespreizt) praktisch aus: Prüfer nannten in allen Runden den Fächer im Präludium als größte Abweichung; dafür darf die Normalhand bis 1,14 breiter werden */
      if (p === st.p) cost -= 8;   /* nicht hin und her springen */
      if (!best || cost < best.c) { best = { c: cost, R: R }; bp = p; }
    }
    var rt = (window.performance ? performance.now() : Date.now()) / 1000;   /* Überblendung in echter Zeit: steht das Stück (Pause, Standbild), bleibt sonst ein Geisterbild aus zwei Stellungen */
    if (st.p !== bp) { st.pp = st.p; st.p = bp; st.t = rt; }
    var mix = st.pp ? Math.max(0, Math.min(1, (rt - st.t) / 0.09)) : 1;
    /* Verschiebung weich nachführen, damit die Hand nicht springt */
    var R0 = best.R; st.dX = st.dX == null ? R0.dX : st.dX + (R0.dX - st.dX) * Math.min(1, o.dt ? o.dt * 18 : 1); st.sx = st.sx == null ? R0.sx : st.sx + (R0.sx - st.sx) * Math.min(1, o.dt ? o.dt * 18 : 1);
    var skinC = wskin(o.col, o.tint || 0, o.dk || 1), a = o.a == null ? 1 : o.a;
    function one(p, al) {
      var P = M.poses[p], an = wanc(P), G = WFA[p], R = [1, 1, 1, 1, 1], mv = false, pr = [0, 0, 0, 0, 0];
      /* gedrückte Finger: Stauchung je Finger, Nachbarn gehen etwas mit (Daumen für sich) */
      if (G && o.f && o.fing !== false && WOK) {
        for (var fi = 0; fi < 5; fi++) pr[fi] = (o.f[fi] && o.f[fi].pr) || 0;
        for (fi = 0; fi < 5; fi++) { var q = fi ? Math.max(pr[fi], WFK.nb * Math.max(fi > 1 ? pr[fi - 1] : 0, fi < 4 ? pr[fi + 1] : 0)) : pr[0]; R[fi] = 1 - q * (fi ? WFK.f : WFK.th); if (q > WFK.min) mv = true; }
      }
      cx.save();
      try {
        cx.translate(o.x, o.y); cx.scale(o.mir ? -o.s : o.s, o.s * (o.sy || 1)); cx.translate(st.dX, 0); cx.rotate(o.rot || 0); cx.scale(st.sx, 1); cx.translate(-an[0], -an[1]);
        if (o.glow > 0) { cx.globalCompositeOperation = 'lighter'; cx.globalAlpha = al * o.glow; cx.drawImage(wtint('glow', o.col), P.x / 2, P.y / 2, P.w / 2, P.h / 2, -16, -16, P.w + 32, P.h + 32); cx.globalCompositeOperation = 'source-over'; }
        /* eine Schicht (Haut oder Saum): ohne Bewegung wie bisher in einem Zug, sonst Handfläche und Finger in der Hilfsfläche zusammensetzen */
        var lay = function (img, key, ga, gco, rim) {
          cx.globalCompositeOperation = gco; cx.globalAlpha = ga;
          var PT = mv ? WPT[p + ':' + key] : null;
          if (!PT) { cx.drawImage(img, P.x, P.y, P.w, P.h, 0, 0, P.w, P.h); return; }
          /* Handfläche ohne Finger, dann jeder Finger in seinem Rahmen, gestaucht zum Knöchel hin (Haut: Finger liegt über der Handfläche; Saum: wird addiert, genau aufgeteilt) */
          cx.drawImage(PT.base, 0, 0);
          for (var i = 0; i < 5; i++) { var FP = PT.f[i]; if (!FP) continue;
            if (R[i] === 1) { cx.drawImage(FP.c, FP.x, FP.y); continue; }
            var m = G[i], T = P.tips[i], a0 = Math.atan2(T[1] - m[1], T[0] - m[0]);
            cx.save(); cx.translate(m[0], m[1]); cx.rotate(a0); cx.scale(R[i], 1); cx.rotate(-a0); cx.translate(-m[0], -m[1]); cx.drawImage(FP.c, FP.x, FP.y); cx.restore(); }
        };
        var skK = 'skin:' + o.col.join(',') + ':' + (o.tint || 0) + ':' + (o.dk || 1), rmK = 'rim:' + o.col.join(','), rmI = o.rim > 0 ? wtint('rim', o.col) : null;
        /* Haut und Saum immer als Paar anlegen (sonst Geisterkontur des alten Fingers); neue Teile höchstens alle 120 ms, solange die feste Hand */
        if (mv && (!WPT[p + ':' + skK] || (rmI && !WPT[p + ':' + rmK]))) { var rn = (window.performance ? performance.now() : Date.now());
          if (rn - WPB < 120) mv = false;
          else { WPB = rn; try { wparts(p, P, skinC, skK, false); if (rmI) wparts(p, P, rmI, rmK, true); } catch (e) { WOK = false; mv = false; } } }
        else if (mv) { wparts(p, P, skinC, skK, false); if (rmI) wparts(p, P, rmI, rmK, true); }   /* nur zum Auffrischen der Reihenfolge im Speicher */
        lay(skinC, skK, al, 'source-over', false);
        if (rmI) lay(rmI, rmK, Math.min(1, al * o.rim), 'lighter', true);
        /* Teile für die aktuelle Farbe schon im Leerlauf anlegen, nicht beim ersten Anschlag */
        if (!mv && G && WOK && !WPT[p + ':' + skK] && !WPS[p + ':' + skK]) { WPS[p + ':' + skK] = 1; setTimeout(function () { try { wparts(p, P, skinC, skK, false); if (rmI) wparts(p, P, rmI, rmK, true); } catch (e) { WOK = false; } }, 60); }
        cx.globalCompositeOperation = 'source-over';
        if (al >= 0.5 && cx.getTransform) {   /* Kuppen in CSS-Punkten für andere Ebenen (gestauchte Finger: Kuppe näher am Knöchel) */
          var TM = cx.getTransform(), dpr = (cx.canvas && cx.canvas.clientWidth) ? cx.canvas.width / cx.canvas.clientWidth : 1, scr = [];
          for (var u = 0; u < 5; u++) { var T2 = P.tips[u], F = o.f[u] || {}, tx = T2[0], ty = T2[1];
            if (mv) { var gm = G[u]; tx = gm[0] + (T2[0] - gm[0]) * R[u]; ty = gm[1] + (T2[1] - gm[1]) * R[u]; }
            var Q = TM.transformPoint({ x: tx, y: ty }); scr[u] = [Q.x / dpr, Q.y / dpr, F.pr || 0, F.kc]; }
          o.tipsScr = scr;
        }
      } finally { cx.restore(); cx.globalCompositeOperation = 'source-over'; }
    }
    if (mix < 1 && st.pp) { one(st.pp, a); one(st.p, a * mix); } else one(st.p, a);
    cx.globalAlpha = 1; cx.globalCompositeOperation = 'source-over';
    o.pose = st.p; o.fitErr = R0.e;
    return true;
  }
  window.KTRefH = { start: start, draw: draw, ready: function () { return R.ok; }, R: R, parts: { start: pstart, draw: drawParts, meta: function (v) { var q = P[v]; return q && q.ok ? q.meta : null; }, anchor: anchor }, whole: { start: wstart, draw: wholeDraw, ready: function () { return WQ.ok; }, WFA: WFA, WFK: WFK, Q: WQ } };
})();
