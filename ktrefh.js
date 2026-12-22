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
  /* 17.12. Paket H: gleiches Werkzeug, anderes Handblatt (heute Hand I = ref/haende-i aus Figma, geschnitten mit tests/referenz-buehne/ganz_b.py).
     Das Blatt bringt seine Grundknöchel je Stellung mit (json 'knuck'), sonst gelten die gemessenen Werte von Hand D. wbase() wechselt das Blatt
     und leert alle Zwischenspeicher, damit keine Teile des alten Blatts übrig bleiben. */
  var WFA0 = null;
  function wbase(b) {
    b = b || 'ref/haende-d'; if (WQ.base === b) return; var was = WQ.base; WQ.base = b; if (!was && !WQ.loading) return;
    WQ.ok = false; WQ.loading = false; WQ.fail = false; WQ.meta = WQ.img = WQ.rim = WQ.glow = null; WQ.tint = {}; WTK.length = 0;
    var k; for (k in WMK) delete WMK[k]; for (k in WPT) delete WPT[k]; for (k in WPS) delete WPS[k]; for (k in WLS) delete WLS[k]; for (k in WGC) delete WGC[k]; WPK.length = 0; WQU.length = 0; WOK = true;
  }
  function wknuck(M) {
    if (!WFA0) { WFA0 = {}; for (var q in WFA) WFA0[q] = WFA[q]; }
    for (var q2 in WFA) delete WFA[q2];
    var has = false; for (var p in M.poses) if (M.poses[p].knuck) { WFA[p] = M.poses[p].knuck; has = true; }
    if (!has) for (var q3 in WFA0) WFA[q3] = WFA0[q3];
  }
  function wstart() {
    if (WQ.loading) return WQ; WQ.loading = true; var b = WQ.base || (WQ.base = 'ref/haende-d'), mine = b;
    Promise.all([fetch(b + '.json').then(function (r) { return r.json(); }), load(b + '.webp'), load(b + '-rand.webp'), load(b + '-schein.webp')])
      .then(function (a) { if (WQ.base !== mine) return; wknuck(a[0]); WQ.meta = a[0]; WQ.img = a[1]; WQ.rim = a[2]; WQ.glow = a[3]; WQ.ok = true;
        /* Fingergewichte schon im Leerlauf rechnen, nicht beim ersten Anschlag (kostet einige zehn Millisekunden) */
        (WQ.meta && WQ.meta.states ? WQ.meta.order : ['n', 'e', 'k']).forEach(function (p, i) { setTimeout(function () { try { if (WQ.meta.poses[p]) wmask(p, WQ.meta.poses[p]); } catch (e) { WOK = false; } }, 400 + i * 150); }); })
      .catch(function () { if (WQ.base !== mine) return; if (mine !== 'ref/haende-d') { WQ.fb = mine; wbase('ref/haende-d'); wstart(); } else WQ.fail = true; });   /* Prüfer 17.12.: fehlt ein anderes Blatt (offline, nicht im Speicher), zurück auf Hand D; Q.fb sagt der App, dass sie die Werte von D nehmen soll */
    return WQ;
  }
  /* Haut im Bühnenlicht: Helligkeit bleibt, die Farbe wandert zur Handfarbe (Referenz Thema 3: linke Hand orange, rechte rot), dazu etwas dunkler */
  /* 16.12. Mondnacht: die Hand läuft am Handgelenk in Licht aus (Referenz Thema 7 hat keine Ärmel), Bündchen weg */
  /* fd 2 (mit Ärmel): nur das harte Bündchen aus dem Handbogen weich ausblenden, der Ärmel liegt darunter */
  /* Gegenprüfung 16.12.: Farbspeicher begrenzt (jede Farbe ist ein ganzes Sammelbild, Themenwechsel mischt Farben), zuletzt benutzte bleiben */
  var WTK = [];
  function wput(k, c) { WQ.tint[k] = c; if (k.indexOf('gleich') < 0) WTK.push(k); if (WTK.length > 18) delete WQ.tint[WTK.shift()]; return c; }
  function wfade(c, fd) {
    var g = c.getContext('2d'), M = WQ.meta, a0 = fd === 2 ? 22 : 70, a1 = fd === 2 ? 18 : 10; if (!M) return; g.save(); g.globalCompositeOperation = 'destination-out';
    for (var p in M.poses) { var P = M.poses[p], sx = c.width / WQ.img.width, wy = (P.y + P.wrist[1]) * sx, gr = g.createLinearGradient(0, wy - a0 * sx, 0, wy + a1 * sx);
      gr.addColorStop(0, 'rgba(0,0,0,0)'); gr.addColorStop(1, 'rgba(0,0,0,1)'); g.fillStyle = gr; g.fillRect(P.x * sx, wy - a0 * sx, P.w * sx, P.h * sx); }
    g.restore();
  }
  /* 22.12.: glatte Haut ohne Einfärbung (sm 3, tint 0) sieht in jeder Notenfarbe gleich aus: ein Blatt für beide Hände und alle Themen statt eins je Farbe */
  function wsc(col, k, sm) { return sm === 3 && !k ? 'gleich' : col.join(','); }
  function wskin(col, k, dk, sm, fd) {
    var key = 'skin' + wsc(col, k, sm) + ':' + k + ':' + dk + ':' + (sm || 1) + (fd ? ':f' + fd : ''); if (WQ.tint[key]) return WQ.tint[key];
    var c = document.createElement('canvas'); c.width = WQ.img.width; c.height = WQ.img.height;
    var g = c.getContext('2d'); g.drawImage(WQ.img, 0, 0);
    try {
      var id = g.getImageData(0, 0, c.width, c.height), d = id.data, cr = col[0] / 255, cg = col[1] / 255, cb = col[2] / 255;
      /* Licht kommt von den Tasten oben: zum Handgelenk hin dunkler (alle Stellungen beginnen im Sammelbild bei y = 0) */
      var Wd = c.width, Hd = c.height;
      /* 16.12. Hautmodell 2 (Thread Hände auf Referenz, Prüfer: Hand milchig und flach): Licht der Notenfarbe wird multipliziert, Schatten bleiben dunkel
         und satt, mehr Kontrast in der Haut, Glanzlichter gehen Richtung Lichtfarbe, zum Handgelenk hin dunkler (Referenz Thema 3 und 5) */
      /* 21.12. VP20 Stufe 3 (Marvin 00:08 UTC: „haut bisschen leuchten, und mehr cartoon artig/glatt“): flache Toonhaut wie im Vorbildvideo.
         Helligkeit des Blatts in weiche Stufen: Kontur bleibt dunkel und warm, Tuschefalten und Schatten werden ein heller Schattenton, Fläche hell, Glanz fast weiß */
      if (sm === 3 || sm === 4) {   /* sm 4 = HP22 warme Haut: gleiche Stufen, Töne näher an der Referenz (Prüfer 22.12.: Referenz etwa 50 % Sättigung, App 18 %) */
        var SH = sm === 4 ? [206, 140, 106] : [226, 184, 158], BA = sm === 4 ? [238, 184, 146] : [248, 226, 202], HI = sm === 4 ? [252, 220, 190] : [255, 244, 232], OL = sm === 4 ? [92, 50, 38] : [104, 64, 52], ss = function (a, b, x) { var t = Math.max(0, Math.min(1, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
        for (var j3 = 0; j3 < d.length; j3 += 4) { if (!d[j3 + 3]) continue;
          var y3 = Math.floor(j3 / 4 / Wd) / Hd, v3 = dk * (1 - 0.16 * Math.max(0, Math.min(1, (y3 - 0.35) / 0.6))), L3 = (d[j3] * 0.3 + d[j3 + 1] * 0.55 + d[j3 + 2] * 0.15) / 255,
            o3 = ss(0.2, 0.34, L3), t3 = ss(0.62, 0.74, L3), h3 = ss(0.84, 0.92, L3);
          for (var c3 = 0; c3 < 3; c3++) { var vv = SH[c3] + (BA[c3] - SH[c3]) * t3; vv += (HI[c3] - vv) * h3; vv = OL[c3] + (vv - OL[c3]) * o3;
            var lc = [cr, cg, cb][c3]; vv *= (1 - 0.35 * k) + 0.35 * k * lc * 1.4; d[j3 + c3] = Math.max(0, Math.min(255, vv * v3)); } }
        g.putImageData(id, 0, 0); if (fd) wfade(c, fd); return wput(key, c);
      }
      if (sm === 5) {   /* HP22 22.12. (Prüfer: App-Haut blass, Referenz satt und warm): die Farben des gemalten Blatts behalten, nur zum Handgelenk hin etwas dunkler */
        /* Ab der Mitte des Handrückens weich in einen dunklen Rotbraunton wie in der Referenz: das ausgeblendete Handgelenk versinkt im Boden statt graugrün zu verwaschen */
        var wyc = new Float32Array(Wd).fill(1e6), MP5 = WQ.meta.poses, sxP = Wd / WQ.img.width; for (var p5 in MP5) for (var q5 = Math.max(0, Math.floor(MP5[p5].x * sxP)); q5 < Math.min(Wd, (MP5[p5].x + MP5[p5].w) * sxP); q5++) wyc[q5] = (MP5[p5].y + MP5[p5].wrist[1]) * sxP;
        for (var j5 = 0; j5 < d.length; j5 += 4) { if (!d[j5 + 3]) continue;
          var n5 = j5 / 4, t5 = sstep(-PS21.wsA * sxP, -20 * sxP, Math.floor(n5 / Wd) - wyc[n5 % Wd]);
          for (var c5 = 0; c5 < 3; c5++) d[j5 + c5] = Math.min(255, d[j5 + c5] * dk * (1 + (PS21.wsC[c5] - 1) * t5)); }
        g.putImageData(id, 0, 0);
        /* Randlicht gleich mit in die Haut (col = Farbe des Randlichts je Thema): als eigene Schicht addiert gäbe es an den Nähten der gebogenen Finger eine Perlenkette, und es spart die Hälfte der Züge */
        g.globalCompositeOperation = 'lighter'; g.globalAlpha = PS21.rimA; g.drawImage(wtint('rim', col, 0), 0, 0, c.width, c.height); g.globalAlpha = 1; g.globalCompositeOperation = 'source-over'; if (fd) wfade(c, fd); return wput(key, c);
      }
      if (sm === 2) {
        var c2 = [Math.min(1.6, cr * 1.6), Math.min(1.6, cg * 1.6), Math.min(1.6, cb * 1.6)], hc = [Math.min(1, cr * 1.2 + 0.25), Math.min(1, cg * 1.2 + 0.25), Math.min(1, cb * 1.2 + 0.25)];
        for (var j = 0; j < d.length; j += 4) { if (!d[j + 3]) continue;
          var y2 = Math.floor(j / 4 / Wd) / Hd, v2 = dk * (1 - 0.55 * Math.max(0, Math.min(1, (y2 - 0.25) / 0.6))), L2 = (d[j] * 0.3 + d[j + 1] * 0.55 + d[j + 2] * 0.15) / 255,
            hi = Math.max(0, Math.min(1, (L2 - 0.55) / 0.3)); hi = hi * hi * k * 0.5;
          for (var ch = 0; ch < 3; ch++) { var sv = Math.max(0, Math.min(1, 0.62 + (d[j + ch] / 255 - 0.62) * 1.15)), lt = sv * ((1 - k) + k * c2[ch]); lt += hi * (hc[ch] - lt); d[j + ch] = Math.max(0, Math.min(255, lt * v2 * 255)); } }
        g.putImageData(id, 0, 0); if (fd) wfade(c, fd); return wput(key, c);
      }
      for (var i = 0; i < d.length; i += 4) { if (!d[i + 3]) continue;
        var yy = Math.floor(i / 4 / Wd) / Hd, vf = dk * (1 - 0.5 * Math.max(0, Math.min(1, (yy - 0.3) / 0.6)));
        var L0 = (d[i] * 0.3 + d[i + 1] * 0.55 + d[i + 2] * 0.15) / 255, L = Math.pow(L0, 1.25) * 330;
        d[i] = Math.min(255, (d[i] * (1 - k) + L * cr * k) * vf); d[i + 1] = Math.min(255, (d[i + 1] * (1 - k) + L * cg * k) * vf); d[i + 2] = Math.min(255, (d[i + 2] * (1 - k) + L * cb * k) * vf); }
      g.putImageData(id, 0, 0);
    } catch (e) { }
    if (fd) wfade(c, fd); return wput(key, c);   /* Gegenprüfung 16.12.: auch ohne Pixelzugriff das Bündchen ausblenden */
  }
  function wtint(which, col, fd) {
    var k = which + col.join(',') + (fd ? ':f' + fd : ''); if (WQ.tint[k]) return WQ.tint[k];
    var src = which === 'rim' ? WQ.rim : WQ.glow, c = document.createElement('canvas'); c.width = src.width; c.height = src.height;
    var g = c.getContext('2d'); g.drawImage(src, 0, 0); g.globalCompositeOperation = 'source-in'; g.fillStyle = 'rgb(' + col.join(',') + ')'; g.fillRect(0, 0, c.width, c.height);
    if (fd) wfade(c, fd); return wput(k, c);
  }
  /* 16.12. (Marvin 13:11: „die Finger bewegen sich eigentlich gar nicht“): Hand D ist ein festes Bild der ganzen Hand, bisher sank nur die ganze Hand.
     Jetzt bewegt sich jeder Finger für sich: der gedrückte Finger wird entlang seiner Achse zum Grundknöchel hin gestaucht (von schräg hinten sieht ein Finger,
     der die Taste herunterdrückt und sich krümmt, kürzer aus, die Kuppe geht nach unten), die Nachbarfinger gehen ein wenig mit, der Rest der Hand bleibt stehen.
     Zuschnitt (nach unabhängiger Prüfung, von Hand gesetzte Vielecke rissen Splitter aus den Fingern): jedes Hautpixel gehört weich zu dem Finger, dessen Achse
     (Knöchel m bis Kuppe) am nächsten liegt, höchstens eine halbe Fingerbreite daneben, und blendet am Knöchel in die Handfläche über. Handfläche = Bild mal
     ohne die Finger; die Finger liegen in einer kleinen Hilfsfläche darüber und überlappen am Knöchel die Handfläche: unbewegt ergibt das das Originalbild, keine Naht.
     WFA: Knöchel je Stellung (Bildpunkte, gemessen an Marvins Handblatt, w ist aus), WFK: Stauchung bei vollem Druck (Finger, Daumen, Mitnahme der Nachbarn). */
  var WFA = { n: [[38, 236], [100, 148], [165, 138], [221, 150], [276, 190]], e: [[38, 236], [98, 146], [164, 140], [223, 152], [280, 190]], k: [[40, 236], [104, 146], [171, 138], [229, 150], [285, 195]] },
    WFK = { f: 0.2, th: 0.14, nb: 0.3, hw: [24, 28, 28, 28, 26], soft: 8, min: 0.02 }, WMK = {}, WPT = {}, WPK = [], WPB = [0, 0], WPS = {};
  var WOK = true;   /* fällt auf feste Hand zurück, falls Bildpunkte nicht lesbar sind */
  /* 17.12. (Marvin 10:12/10:14 UTC: „bewegt sich nicht smooth“, „nicht gleitend“): kritisch gedämpfte Feder wie spring() in app.js, weich an und weich ab, ohne Überschwingen */
  function wspr(o, k, x1, w, dt) { if (o[k] == null) { o[k] = x1; o[k + 'v'] = 0; return o[k]; } if (!(dt > 0)) return o[k]; var x = o[k], v = o[k + 'v'] || 0, f = 1 + 2 * dt * w, oo = w * w, hoo = dt * oo, hhoo = dt * hoo, det = 1 / (f + hhoo);
    o[k] = (f * x + dt * v + hhoo * x1) * det; o[k + 'v'] = (v + hoo * (x1 - x)) * det; return o[k]; }
  /* GL17: Stellschrauben der Glättung. sxA/sxB Breitenanpassung der Hand (6.6.15: 0,9 bis 1,14, die Hand atmete mit jedem Akkord), wSx/wDx/wPr Federn (je höher, desto schneller),
     xf Überblendzeit beim Stellungswechsel, hold Mindestdauer einer Stellung, keep Bonus fürs Behalten */
  var GL17 = { sxA: 0.97, sxB: 1.05, wSx: 4, wDx: 11, wPrD: 60, wPrU: 18, xf: 0.14, hold: 0.4, keep: 10, worse: 12 };   /* Prüfer 17.12.: Druck schnell (Finger trifft mit der Taste), Loslassen weich; Halten nur, solange die Stellung kaum schlechter ist */
  function sstep(a, b, x) { var t = Math.max(0, Math.min(1, (x - a) / (b - a))); return t * t * (3 - 2 * t); }
  /* Gewichte je Finger für eine Stellung, einmal aus dem Alphakanal */
  /* HP22 22.12. (Referenz: die spielende Kuppe glüht orange mit hellem Kern): Glut in Fingerrichtung, deckend gemischt, damit sie auch vor weißen Tasten zu sehen ist */
  function wtipglow(C, P, G, tp, F, al, res, cg) { cg = cg || ['255,118,28', '255,160,60', '255,190,110'];
    for (var i = 0; i < 5; i++) { var pr = F[i] ? Math.max(0, Math.min(1, F[i].pr || 0)) : 0; if (res) pr *= 1 - sstep(36, 72, Math.abs(res[i])); if (pr < 0.05) continue;
      var T = tp[i], a = Math.atan2(T[1] - G[i][1], T[0] - G[i][0]), hw = WFK.hw[i]; C.save(); C.translate(T[0], T[1]); C.rotate(a); C.scale(1.25, 1);
      [['source-over', -hw * 0.45, hw * 2.6, 0.6, cg[0]], ['source-over', -hw * 0.5, hw * 1.15, 0.6, cg[1]], ['lighter', -hw * 0.45, hw * 0.75, 0.75, cg[2]]].forEach(function (q) {
        var g = C.createRadialGradient(q[1], 0, 0, q[1], 0, q[2]); g.addColorStop(0, 'rgba(' + q[4] + ',1)'); g.addColorStop(0.4, 'rgba(' + q[4] + ',0.5)'); g.addColorStop(1, 'rgba(' + q[4] + ',0)');
        C.globalCompositeOperation = q[0]; C.globalAlpha = al * pr * q[3]; C.fillStyle = g; C.fillRect(q[1] - q[2], -q[2], q[2] * 2, q[2] * 2); });
      C.restore(); }
    C.globalCompositeOperation = 'source-over';
  }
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
    WPK.push(K0); if (WPK.length > (WQ.meta && WQ.meta.lauf ? 2 * WQ.meta.order.length + 4 : 16)) { var ev = WPK.shift(); delete WPT[ev]; delete WPS[ev]; }   /* 12 Sätze im Betrieb (2 Hände x 3 Stellungen x Haut/Saum, GL17 legt alle vorab an, etwa 9 MB), beim Themenwechsel bis 16, zuletzt benutzte bleiben */
    return (WPT[K0] = out);
  }
  /* GL17: Teile (Haut und Saum) einer Stellung für die aktuelle Farbe schon da? Sonst im Leerlauf anlegen, eine Stellung je Aufruf */
  function wkc(o) { return o.sm === 5 ? o.rc || PS21.rimC : o.col; }   /* HP22: gemalte Haut hängt nicht von der Notenfarbe ab, nur vom Randlicht des Themas (Glut orange wie in der Referenz): ein Satz Teile für beide Hände */
  function wks(o) { return o.sm === 5 ? wkc(o).join(',') : wsc(o.col, o.tint, o.sm); }   /* Farbteil des Schlüssels im Zwischenspeicher */
  function wrim(o) { return o.rim > 0 && o.sm !== 5; }   /* bei sm 5 steckt das Randlicht schon in der Haut */
  function wkeys(o) { var fd = o.lum || o.sm >= 3 ? 1 : o.slv ? 2 : 0; return { fd: fd, skK: 'skin:' + wks(o) + ':' + (o.tint || 0) + ':' + (o.dk || 1) + ':' + (o.sm || 1) + (fd ? ':f' + fd : ''), rmK: 'rim:' + o.col.join(',') + (fd ? ':f' + fd : '') }; }
  /* Prüfer 17.12.: eine gemeinsame Warteschlange, je Leerlauf nur EIN Satz (Haut + Saum), sonst stockt das erste Bild nach Start oder Themenwechsel */
  var WQU = [], WQB = false, WLS = {};   /* WLS: zuletzt fertig angelegte Teile je Stellung (Haut/Saum), Ersatz bis die Teile der neuen Farbe fertig sind */
  function wqrun() {
    if (!WQU.length) { WQB = false; return; } WQB = true;
    var go = function () { var j = WQU.shift(); if (j) { try { j(); } catch (e) { WOK = false; } } setTimeout(wqrun, 40); };
    if (window.requestIdleCallback) requestIdleCallback(go, { timeout: 200 }); else setTimeout(go, 16);
  }
  function wready(p, o, plan) {
    var K = wkeys(o), ok = !!WPT[p + ':' + K.skK] && (!wrim(o) || !!WPT[p + ':' + K.rmK]);
    if (!ok && plan && !WPS[p + ':' + K.skK]) { WPS[p + ':' + K.skK] = 1; var P = WQ.meta.poses[p], skinC = wskin(wkc(o), o.tint || 0, o.dk || 1, o.sm || 1, K.fd), rmI = wrim(o) ? wtint('rim', o.col, K.fd) : null;
      WQU.push(function () { try { wparts(p, P, skinC, K.skK, false); if (rmI) wparts(p, P, rmI, K.rmK, true); WLS[p + ':s'] = p + ':' + K.skK; if (rmI) WLS[p + ':r'] = p + ':' + K.rmK; } finally { delete WPS[p + ':' + K.skK]; } });
      if (!WQB) wqrun(); }
    return ok;
  }
  /* HP22 22.12.: bei gemalten Posen (json states) hängt der Anker am Handgelenk statt an den Kuppen. Die Blätter sind deckungsgleich gemalt, so bleibt die Handfläche beim
     Posenwechsel stehen und nur die Finger bewegen sich (vorher sprang die ganze Hand, Prüfer 22.12.) */
  function wanc(P, t) { var M0 = WQ.meta; if (M0 && M0.states && P.wrist) { var N = M0.poses[M0.states.r]; return [P.wrist[0] + (N.tips[1][0] + N.tips[2][0] + N.tips[3][0]) / 3 - N.wrist[0], P.wrist[1] + N.tips[2][1] - N.wrist[1]]; } t = t || P.tips; return [(t[1][0] + t[2][0] + t[3][0]) / 3, t[2][1]]; }
  /* 20.12. FJ20 (Marvin 18.12. 05:39 UTC: „Finger, Knöchel usw bewegen sich immer noch nicht realistisch und anatomisch korrekt und fließend“).
     Bisher wurde ein gedrückter Finger als Ganzes gleichmäßig zum Knöchel hin gestaucht (wie ein Gummiband). Jetzt hat jeder Finger drei Glieder
     (Grund-, Mittel-, Endglied 0,55 : 0,28 : 0,17, so dass die Gelenke im Bild auf den gemalten Falten von Blatt M/T liegen: Mittelgelenk bei 58 %, Endgelenk bei 85 % der Fingerlänge; Daumen zwei Glieder) mit eigenem Gelenk. Beim Anschlag beugt
     zuerst das Grundgelenk (Knöchel), dann das Mittelgelenk, zuletzt das Endgelenk, jedes mit eigener Feder (Nachschwingen, Zeichentrick-Regel
     „überlappende Bewegung“). Vor dem Ton streckt sich der Finger etwas (Anheben am Knöchel). Von schräg hinten oben (Blickneigung th) wird jedes Glied
     so stark verkürzt, wie es sich zur Taste neigt: Länge im Bild = Glied mal sin(th - Neigung). Dadurch staucht das Endglied am stärksten, die Kuppe
     rollt auf die Taste, das Grundglied bleibt fast lang. Kuppen, Anker und Stellungswahl rechnen mit derselben Kette, also liegen die Kuppen weiter auf
     ihren Tasten. Die Gelenke bekommen beim Beugen eine kurze Falte (Toon). Ruhig: dieselbe Länge wie vorher (fl). S.set.fj20 = false: wie 6.6.22. */
  var FJ20 = { th: 1.0, l: [[0.56, 0.44, 0], [0.55, 0.28, 0.17]], r: [[0.12, 0.30, 0.30], [0.07, 0.17, 0.28]], d: [[0.08, 0.10, 0], [0.15, 0.12, 0.08]], dB: [[0.12, 0.14, 0], [0.24, 0.17, 0.1]],
    u: [[0.03, 0.01, 0], [0.075, 0.025, 0.01]], uB: [[0.05, 0.015, 0], [0.15, 0.04, 0.015]], wd: [42, 26, 17], wu: [16, 12, 9], nb: 0.3, ink: 0.24, kn: 0.55 };
  function wch(t, j) {
    var L = FJ20.l[t], r = FJ20.r[t], th = FJ20.th, c = 0, cr = 0, acc = 0, u = [0, 0, 0], ur = [0, 0, 0];
    for (var k = 0; k < 3; k++) { acc += j[k]; c += L[k] * Math.sin(th - r[k] - acc); cr += L[k] * Math.sin(th - r[k]); u[k] = c; ur[k] = cr; }
    for (k = 0; k < 3; k++) { u[k] /= cr; ur[k] /= cr; }
    return { u: u, r: ur, R: u[2], j: j };
  }
  /* Gelenkfedern je Finger, einmal je Bild (wholeDraw): Ziel aus dem echten Druck (Nachbarn gehen am Knöchel ein Stück mit, Sehnenkopplung) und dem Anflug */
  function wjoints(o, st) {
    if (!o.fj || !o.f || o.fing === false) { o.jt = null; return; }
    var jq = st.jq || (st.jq = [{}, {}, {}, {}, {}]), pr = [], jt = [], ls = +o.lift ? o.lift / 0.06 : 0;
    for (var i = 0; i < 5; i++) pr[i] = (o.f[i] && o.f[i].pr) || 0;
    for (i = 0; i < 5; i++) {
      var t = i ? 1 : 0, q = i ? Math.max(pr[i], FJ20.nb * Math.max(i > 1 ? pr[i - 1] : 0, i < 4 ? pr[i + 1] : 0)) : pr[0], up = o.lift ? ((o.f[i] && o.f[i].up) || 0) * (1 - pr[i]) : 0, j = [];
      for (var k = 0; k < 3; k++) {
        var tg = q * (o.big ? FJ20.dB : FJ20.d)[t][k] - up * (o.big ? FJ20.uB : FJ20.u)[t][k] * ls, key = 'j' + k, cur = jq[i][key];
        if (!isFinite(tg)) tg = 0;
        if (cur == null || !isFinite(cur)) { jq[i][key] = tg; jq[i][key + 'v'] = 0; j[k] = tg; }   /* Prüfer 20.12.: nur beim ersten Bild oder nach Sprung im Lied auf das Ziel setzen */
        else j[k] = o.dt > 0 ? wspr(jq[i], key, tg, tg > cur ? FJ20.wd[k] : FJ20.wu[k], o.dt) : cur;   /* dt 0 (Standbild, gleiches Bild): halten */
      }
      jt[i] = wch(t, j);
    }
    o.jt = jt;
  }
  /* 16.12. Stauchung je Finger (gedrückt) mal Grundlänge fl (Finger länger als im Handblatt, Prüfer: „wie ein Handschuh“), Kuppen danach */
  /* Prüfer 17.12.: Spreizung je Finger (o.fan, Bogenmaß um den Grundknöchel) überall gleich: Wahl, Anker, Zeichnen und Kuppen bekommen dieselben Winkel.
     Gedrückte Finger werden nicht gedreht (Winkel mal 1 - Druck), die enge Stellung bleibt ohne Spreizung, ohne fit2 gibt es keine. ruhe: ohne Druck (für den Anker). */
  /* 20.12. FA20 (Marvin 20.12. 04:31 UTC: „Finger und Knöchel bewegen und spreizen sich nicht genug, die Finger erreichen [die Tasten nicht], deshalb tasten sie nicht“,
     gemessen: Für Elise nur 37 % der gedrückten Kuppen innerhalb einer halben Taste, Median 0,66 Tasten daneben). Bisher legte die Hand nur Lage und Breite
     auf die gedrückten Kuppen (kleinste Quadrate, Breite 0,97 bis 1,05), jeder Finger blieb in seiner gemalten Richtung. Jetzt dreht sich jeder Finger um seinen
     Grundknöchel, bis seine Kuppe über der Stelle steht, die der Handplaner für ihn vorsieht (F.dx): gedrückte und gleich drückende Finger ganz, freie Finger
     zum Teil (die Hand spreizt sich wie beim echten Spielen). Federn je Finger, gedrückte schnell, freie weich. Höchstens 0,6 rad, freie 0,3, Daumen 0,5 und vom Zeigefinger weg nur 0,35 (sonst klafft die Daumenwurzel). */
  var FA20 = { wP: 1, wU: 0.9, wF: 0.55, mx: 0.6, mxT: 0.5, mxA: 0.35, mxF: 0.3, kP: 30, kF: 9, sxB: 1.14, wSx: 7 };
  function waim(o, st, P, p) {
    var G = WFA[p]; if (!G || !o.f) { o.aim = null; return; }
    var aq = st.aq || (st.aq = [{}, {}, {}, {}, {}]), tp = wtips(p, P, wR(p, o).R, wfn(p, o)), an = wanc(P, wtips(p, P, wR(p, { fl: o.fl || 1 }).R, wfn(p, o, true))), co = Math.cos(o.rot || 0), si = Math.sin(o.rot || 0), sx = st.sx || 1, aim = [];
    /* HP22: neue gemalte Pose: jeder Finger startet in Richtung und Länge der alten Pose und gleitet in die neue */
    var lq = null, res = null;
    if (o.psSt) { lq = st.lq || (st.lq = [{ l: 1 }, { l: 1 }, { l: 1 }, { l: 1 }, { l: 1 }]); res = st.res || (st.res = [0, 0, 0, 0, 0]);
      if (st.ap && st.ap !== p && WFA[st.ap] && o.poses[st.ap]) { var P0 = o.poses[st.ap], G0 = WFA[st.ap];
        for (var pi = 0; pi < 5; pi++) { var ox = P0.tips[pi][0] - G0[pi][0], oy = P0.tips[pi][1] - G0[pi][1], nx = P.tips[pi][0] - G[pi][0], ny = P.tips[pi][1] - G[pi][1], dw = Math.atan2(oy, ox) - Math.atan2(ny, nx);
          while (dw > Math.PI) dw -= 2 * Math.PI; while (dw < -Math.PI) dw += 2 * Math.PI;
          if (aq[pi].a != null) aq[pi].a += Math.max(-0.5, Math.min(0.5, dw)), aq[pi].a = Math.max(-PS21.caM, Math.min(PS21.caM, aq[pi].a)); lq[pi].l = Math.max(0.75, Math.min(1.3, lq[pi].l * Math.hypot(ox, oy) / Math.hypot(nx, ny))); } }
      st.ap = p; for (pi = 0; pi < 5; pi++) wspr(lq[pi], 'l', 1, PS21.kLn, o.dt); }
    for (var i = 0; i < 5; i++) {
      var F = o.f[i], tg = 0, pr = F ? F.pr || 0 : 0, up = F ? F.up || 0 : 0;
      if (F && F.dx != null && isFinite(F.dx)) {
        var e = F.dx + (tp[i][1] - an[1]) * si - ((tp[i][0] - an[0]) * co * sx + (st.dX || 0)), dxs = e / Math.max(0.3, co * sx);
        var vx = tp[i][0] - G[i][0], vy = tp[i][1] - G[i][1], L = Math.max(1e-3, Math.hypot(vx, vy)), ph = Math.atan2(vy, vx), x2 = Math.max(-0.98 * L, Math.min(0.98 * L, vx + dxs));
        var d = (vy <= 0 ? -Math.acos(x2 / L) : Math.acos(x2 / L)) - ph; while (d > Math.PI) d -= 2 * Math.PI; while (d < -Math.PI) d += 2 * Math.PI;
        var w = Math.max(FA20.wF, Math.min(1, pr > 0.3 ? FA20.wP : 0) , up * FA20.wU), lim = pr > 0.3 || up > 0.3 ? (i ? FA20.mx : FA20.mxT) : FA20.mxF;
        if (o.psSt && (p === 'w' || p === 'k') && (i === 0 || i === 4)) lim *= PS21.aE;   /* HP22 Prüfer 22.12.: in Akkord und Oktave die gemalte Spreizung von Daumen und kleinem Finger nicht wegdrehen */
        tg = Math.max(-lim, Math.min(lim, d * w));
        if (o.psSt && !(pr > 0.3 || up > 0.3)) tg *= PS21.fA;   /* HP22: freie Finger bleiben fast wie gemalt */
        if (!i && tg) { var ix = tp[1][0] - G[1][0], iy = tp[1][1] - G[1][1], ab = (ix * vy - iy * vx) * tg > 0; if (ab) tg = Math.max(-FA20.mxA, Math.min(FA20.mxA, tg)); }   /* Daumen vom Zeigefinger weg (Abspreizen) nur wenig, sonst klafft die Daumenwurzel und er steht flach ab; Rest macht die Handbreite */
      }
      var cur = aq[i].a; if (cur == null || !isFinite(cur)) { aq[i].a = tg; aq[i].av = 0; aim[i] = tg; }
      else aim[i] = o.dt > 0 ? wspr(aq[i], 'a', tg, pr > 0.3 || up > 0.5 ? FA20.kP : o.psSt ? PS21.kFp : FA20.kF, o.dt) : cur;
      if (res) res[i] = F && F.dx != null && isFinite(F.dx) ? dxs - (Math.cos(ph + aim[i]) * L - vx) : 0;
    }
    if (o.psSt) {   /* Nachbarn nicht ineinander drehen (Prüfer 22.12.: Ring- und Mittelfinger klebten): der freie Finger weicht aus */
      var tx = function (j) { var x = tp[j][0] - G[j][0], y = tp[j][1] - G[j][1]; return G[j][0] + x * Math.cos(aim[j]) - y * Math.sin(aim[j]); };
      for (var rd = 0; rd < 2; rd++) for (var j1 = 1; j1 < 4; j1++) { var mg = Math.min(PS21.gapM, 0.8 * (P.tips[j1 + 1][0] - P.tips[j1][0])), df = mg - (tx(j1 + 1) - tx(j1)); if (df <= 0) continue;
        var pa = o.f[j1] ? o.f[j1].pr || 0 : 0, pb = o.f[j1 + 1] ? o.f[j1 + 1].pr || 0 : 0, wa = pa > pb + 0.05 ? 0 : pb > pa + 0.05 ? 1 : 0.5;
        aim[j1] -= wa * df / Math.max(40, Math.hypot(tp[j1][0] - G[j1][0], tp[j1][1] - G[j1][1])); aim[j1 + 1] += (1 - wa) * df / Math.max(40, Math.hypot(tp[j1 + 1][0] - G[j1 + 1][0], tp[j1 + 1][1] - G[j1 + 1][1])); }
      o.ln = lq; o.lnP = p; o.res = res; }
    o.aim = aim;
  }
  /* 21.12. PS21 (Chef-Auftrag 21.12. 07:50, Marvins Kritik 17.12. 21:52 „Die finger spreizen sich kaum und bewegen sich kaum“). Im Bild vom 20.12. standen die Finger
     in Ruhe, Oktave, Akkord und Lauf fast gleich, die Referenz zeigt vier klar verschiedene Posen: Ruhe locker leicht gefächert, Oktave weit gespreizt mit langen Fingern,
     Akkord gleichmäßig offen, Lauf ein langer spielender Finger und die Nachbarn eingerollt. Zustand aus den gedrückten Fingern (Druck über 0,3), jeder Zustand
     ein Gewicht mit Feder (weicher Übergang), daraus Zusatzwinkel je Finger um den Grundknöchel (o.aim) und Länge je Finger (o.pl). Gedrückte Finger werden nicht
     gedreht (bleiben auf ihrer Taste). Winkel positiv = Kuppe nach rechts im Blatt (rechte Hand: zum kleinen Finger). Schalter ps21, Standard aus. */
  var PS21 = { k: 11, kL: 16, kl: 40, okS: 1.25, gap: 0.17, rotK: 0.6, stC: 80, paK: 0.35, still: false, rotP: 0.9, csP: 0.35, hyst: 0.15, lR: 5, lW: 0.6, hold: 0.3, aE: 0.4, caM: 0.3, kFp: 20, kLn: 24, relW: 0.2, gapM: 34, bA: 0.12, bB: 0.55, wDx: 18, fitH: 5, lH: 0.45, lU: 0.76, dwL: 0.1, rimC: [255, 104, 24], rimA: 0.45, wsA: 230, wsC: [0.68, 0.45, 0.4], sxA: 0.9, fA: 0.2,
    r: { a: [-0.16, -0.1, -0.01, 0.09, 0.18], l: [0.98, 0.93, 0.92, 0.93, 0.95] },
    o: { a: [-0.3, -0.24, -0.05, 0.16, 0.3], l: [1.12, 1.12, 1.13, 1.12, 1.14] },
    a: { a: [-0.3, -0.26, 0, 0.2, 0.3], l: [1, 1, 1, 1, 1], lF: 0.95 },
    l: { aT: 0.2, aP: 0.12, lP: 1.22, lN: 0.62, lF: 0.78 } };
  function wpz(w, S) { var b = 'r', v = -1; for (var z in w) if (S[z] && w[z] > v) { v = w[z]; b = z; } return b; }   /* stärkster Zustand */
  function wpst(w, S) { return S[wpz(w, S)]; }   /* stärkster Zustand -> gemalte Stellung */
  function wpose(o, st, PP, G, ang, p) {
    if (!o.f) { o.pl = null; return; }
    if (ang && !o.pw) return;
    var pw = st.pw || (st.pw = {}), pr = [], ps = [], n = 0, i, now = o.t || 0, FS = o.fs || o.f;
    for (i = 0; i < 5; i++) { pr[i] = Math.max(0, Math.min(1, (o.f[i] && o.f[i].pr) || 0)); ps[i] = Math.max(0, Math.min(1, (FS[i] && FS[i].pr) || 0)); if (pr[i] > 0.3) n++; }
    var w = o.pw, lead = pw.ld || 0, P = PS21;
    if (!ang) {
      /* Prüfer 21.12.: Oktave aus der Spanne (Daumen und kleiner Finger weiter auseinander als die gemalte Hand), nicht nur „beide gedrückt“, sonst zählt der Dreiklang 1-3-5 als Oktave */
      /* HP22: mit gemalten Posen die Spanne immer an der Ruhehand n messen, sonst kippt die Oktave zurück, sobald die breite Pose gewählt ist */
      var Pn = PP || (st.p && o.poses ? o.poses[o.psSt && o.poses.n ? 'n' : st.p] : null), nat = Pn ? Math.abs(Pn.tips[4][0] - Pn.tips[0][0]) : 0, sp = o.f[0] && o.f[4] && o.f[0].dx != null && o.f[4].dx != null ? Math.abs(o.f[4].dx - o.f[0].dx) : 0;
      /* HP22 Prüfer 22.12.: Lauf nur bei schnellem Spiel (Anschläge je Sekunde) und führendem Zeigefinger, sonst Ruhe-Pose mit zielenden Fingern (im Präludium sprang die Lauf-Pose bei jedem gebrochenen Akkord) */
      var ons = pw.ons || (pw.ons = []), onN = 0; for (i = 0; i < 5; i++) if (pr[i] > 0.3 && !pw['oq' + i]) onN++; for (i = 0; i < 5; i++) pw['oq' + i] = pr[i] > 0.3;
      for (i = 0; i < onN; i++) ons.push(now); while (ons.length && (now - ons[0] > P.lW || now < ons[0])) ons.shift();
      var fast = ons.length / P.lW >= P.lR;
      var okt = pr[0] > 0.3 && pr[4] > 0.3 && (nat > 0 ? sp > nat * P.okS : n === 2), tg = { r: n === 0 ? 1 : 0, o: okt ? 1 : 0, a: !okt && n >= 3 ? 1 : 0, l: !okt && n > 0 && n < 3 ? 1 : 0 };
      /* Hält ein anderer Finger schon länger eine Taste (gebrochener Akkord), ist es kein Lauf: offene Hand statt eingerollter Finger */
      var hlt = false; if (pw.pt) for (i = 0; i < 5; i++) if (i !== pw.ld && pr[i] > 0.3 && pw['on' + i] && now - pw.pt[i] > P.lH) hlt = true;
      if (o.psSt && tg.l && (!fast || hlt)) { tg.l = 0; tg.r = 1; }
      w = {}; var ws = 0;
      for (var z in tg) { if (pw[z] == null || !isFinite(pw[z])) { pw[z] = tg[z]; pw[z + 'v'] = 0; } w[z] = o.dt > 0 ? Math.max(0, Math.min(1, wspr(pw, z, tg[z], z === 'l' ? P.kL : P.k, o.dt))) : pw[z]; ws += w[z]; }
      if (ws > 0) for (z in w) w[z] /= ws;   /* Prüfer 21.12.: Gewichte immer auf 1 (sonst addieren sich Längen oder der Fächer sackt beim Wechsel ein) */
      /* Lauf: führend ist der zuletzt angeschlagene Finger (Prüfer 21.12.), nicht der mit dem kleineren Index */
      var pt = pw.pt || (pw.pt = [-1e9, -1e9, -1e9, -1e9, -1e9]), best = -1;
      for (i = 0; i < 5; i++) { if (pr[i] > 0.3 && !(pw['on' + i])) pt[i] = now; pw['on' + i] = pr[i] > 0.3; if (pr[i] > 0.3 && (best < 0 || pt[i] > pt[best])) best = i; }
      if (best >= 0) pw.ld = best; lead = pw.ld || 0;
      /* Länge je Finger mit eigener Feder und weicher Rampe statt Schwelle (Prüfer 21.12.: im Lauf sprang die Länge des führenden Fingers in einem Bild) */
      var pq = pw.pq || (pw.pq = [{}, {}, {}, {}, {}]), pl = [], rest = Math.max(0, 1 - (w.r + w.o + w.a + w.l));
      for (i = 0; i < 5; i++) {
        var d = Math.abs(i - lead), q = sstep(0.2, 0.5, pr[i]), lL = i === lead ? P.l.lP : d === 1 ? P.l.lN : P.l.lF;
        if (i !== lead) lL = lL + (1 - lL) * q;   /* hält ein zweiter Finger eine Taste, bleibt er lang (sonst rutscht er von ihr) */
        var lA = P.a.lF + (1 - P.a.lF) * q, tl = rest + w.r * P.r.l[i] + w.o * P.o.l[i] + w.a * lA + w.l * lL, cur = pq[i].l;
        if (cur == null || !isFinite(cur)) { pq[i].l = tl; pq[i].lv = 0; pl[i] = tl; } else pl[i] = o.dt > 0 ? wspr(pq[i], 'l', tl, P.kl, o.dt) : cur;
      }
      if (P.rotK) o.rot = (o.rot || 0) * (1 - (o.psSt ? P.rotP : P.rotK) * (w.r + w.o + w.a + w.l));   /* Prüfer-Idee 21.12.: Referenzhände zeigen gerade nach oben, die gekippte Hand lässt die Finger optisch zusammenlaufen */
      o.pl = pl; o.pw = w; return;
    }
    /* Winkel: freie Finger fächern je Zustand, gedrückte bleiben auf ihrer Taste (geglätteter Druck wie beim Zeichnen) */
    var aim = o.aim || [0, 0, 0, 0, 0];
    for (i = 0; i < 5; i++) {
      var aL = i === 0 && lead !== 0 ? P.l.aT : i === 4 && lead !== 4 ? P.l.aP : 0, ad = w.r * P.r.a[i] + w.o * P.o.a[i] + w.a * P.a.a[i] + w.l * aL;
      aim[i] = (aim[i] || 0) + ad * (1 - ps[i]) * (o.psSt ? PS21.paK : 1);   /* gemalte Posen tragen den Fächer schon selbst, Code biegt nur noch nach */
    }
    o.aim = aim;
    /* Freie Finger (Zeigefinger bis kleiner Finger) dürfen Nachbarn nicht kreuzen: echte Richtung zur gezeichneten Kuppe (Länge, Spreizung, Nachziehen, Gliederkette), Mindestabstand gap */
    if (PP && G && PP.tips && p) {
      var tp = wtips(p, PP, wR(p, o).R, wfn(p, o)), fa = [], g = P.gap;
      for (i = 0; i < 5; i++) { if (!tp[i] || !G[i]) return; fa[i] = Math.atan2(tp[i][0] - G[i][0], -(tp[i][1] - G[i][1])); }
      for (var it = 0; it < 2; it++) for (i = 1; i < 5; i++) { if (ps[i] > 0.3) continue;
        var lo = i > 1 ? fa[i - 1] + g : -9, hi = i < 4 ? fa[i + 1] - g : 9;
        if (lo > hi) lo = hi = (lo + hi) / 2;
        var nf = Math.max(lo, Math.min(hi, fa[i])); aim[i] += nf - fa[i]; fa[i] = nf; }
    }
  }

  /* PS21 Messung (nur mit window.__ktDbg): Richtung und Länge jedes Fingers vom Grundknöchel zur Kuppe im Blatt, für den Vergleich mit der Referenz */
  function wdbg(o, st, M) {
    var p = st.p, P = M.poses[p], G = WFA[p]; if (!P || !G) return;
    var tp = wtips(p, P, wR(p, o).R, wfn(p, o)), r = { ang: [], len: [], p: p, w: o.pw || null, okR: WQ.meta && WQ.meta.states ? Object.keys(WQ.meta.poses).map(function (q) { return q + (wready(q, o, false) ? '+' : '-'); }).join('') : '' };
    for (var i = 0; i < 5; i++) { var vx = tp[i][0] - G[i][0], vy = tp[i][1] - G[i][1]; r.ang[i] = Math.atan2(vx, -vy) * 180 / Math.PI + (o.rot || 0) * 180 / Math.PI; r.len[i] = Math.hypot(vx, vy); }
    (window.__KTPS || (window.__KTPS = {}))[o.mir ? 'L' : 'R'] = r;
  }
  function wfn(p, o, ruhe) {
    var fan = !!o.fan && !!o.fit2 && p !== 'e', dr = !ruhe && o.drag && o.fit2 ? o.drag : 0, FS0 = o.fs || o.f, mp = 0;
    if (dr && FS0) { for (var z = 0; z < 5; z++) mp = Math.max(mp, (FS0[z] && FS0[z].pr) || 0); dr *= 1 - 0.7 * Math.min(1, mp); }   /* hält ein Finger eine Taste, ziehen die anderen kaum (sonst kreuzen sie den gehaltenen) */
    var am = !ruhe && o.aim ? o.aim : null;
    if (!fan && !dr && !am) return null;
    var FS = o.fs || o.f, a = [];
    for (var i = 0; i < 5; i++) { var fp = Math.max(0, Math.min(1, (FS && FS[i] && FS[i].pr) || 0)); a[i] = (fan ? (o.fan[i] || 0) * (ruhe ? 1 : 1 - fp) : 0) + dr * (i ? 0.75 + 0.1 * i : 0.4) * (1 - fp) + (am ? am[i] || 0 : 0); }   /* FJ20: gleitet die Hand, ziehen die freien Finger etwas hinterher (Daumen weniger, kleiner Finger mehr), gedrückte bleiben auf der Taste */
    return a;
  }
  function wR(p, o) {
    var G = WFA[p], fl = o.fl || 1, R = [fl, fl, fl, fl, fl], pr = [0, 0, 0, 0, 0], mv = fl !== 1;
    if (!G || !WOK) return { R: [1, 1, 1, 1, 1], mv: false };
    if (o.jt) { for (var fj = 0; fj < 5; fj++) { R[fj] = fl * o.jt[fj].R * (o.pl ? o.pl[fj] : 1) * (o.ln && o.lnP === p ? o.ln[fj].l : 1); if (Math.abs(o.jt[fj].R - 1) > WFK.min * 0.5 || (o.pl && Math.abs(o.pl[fj] - 1) > 0.004)) mv = true; } return { R: R, mv: mv }; }   /* PS21: o.pl = Länge je Finger aus der Pose */   /* FJ20: Länge aus der Gliederkette */
    if (o.f && o.fing !== false) {
      var FS = o.fs || o.f; for (var fi = 0; fi < 5; fi++) pr[fi] = (FS[fi] && FS[fi].pr) || 0;
      for (fi = 0; fi < 5; fi++) { var q = fi ? Math.max(pr[fi], WFK.nb * Math.max(fi > 1 ? pr[fi - 1] : 0, fi < 4 ? pr[fi + 1] : 0)) : pr[0], u = o.lift ? ((FS[fi] && FS[fi].up) || 0) * (1 - pr[fi]) : 0; R[fi] = fl * (1 - q * (fi ? WFK.f : WFK.th) + (u ? o.lift * u : 0)); if (q > WFK.min || u > WFK.min) mv = true; }   /* 17.12. Paket H: lift = Anflug, der Finger hebt sich vor dem Ton (von schräg hinten länger), dann Anschlag */
    }
    return { R: R, mv: mv };
  }
  function wtips(p, P, R, fn) { var G = WFA[p]; if (!G) return P.tips; return P.tips.map(function (T, i) { var vx = (T[0] - G[i][0]) * R[i], vy = (T[1] - G[i][1]) * R[i], a = fn ? fn[i] || 0 : 0; if (a) { var c = Math.cos(a), s = Math.sin(a), q = vx * c - vy * s; vy = vx * s + vy * c; vx = q; } return [G[i][0] + vx, G[i][1] + vy]; }); }
  /* 17.12. Paket H (Prüfer: Finger kaum getrennt; Referenz Thema 3, 5, 7: Finger gespreizt mit Lücken): fn = Drehung je Finger um seinen Grundknöchel (Bogenmaß, im Bild der Hand), nur wenn gesetzt (Hand H), sonst wie bisher */
  /* Stellung wählen: gedrückte Finger (dx vom Handplaner, Bildpunkte der Normalhand) mit Verschiebung und Breite angleichen, Rest = Fehler.
     16.12.: mit Drehung (die Hand liegt schräg, Kuppen von Daumen und kleinem Finger wandern sonst neben die Taste) und den wirksamen Kuppen */
  function wfit(P, f, an, tp, rot, sA, sB, ant) {
    var xs = [], ys = [], ws = [], co = Math.cos(rot || 0), si = Math.sin(rot || 0);
    for (var i = 0; i < 5; i++) { var F = f[i], fw = F ? Math.max(F.pr || 0, ant ? (F.up || 0) * 0.9 : 0) : 0; if (!F || F.dx == null || fw < 0.3) continue; xs.push((tp[i][0] - an[0]) * co); ys.push(F.dx + (tp[i][1] - an[1]) * si); ws.push(fw); }   /* FA20 (ant): Finger, die gleich drücken, zählen schon mit, damit sich die Hand vor der Oktave spreizt */
    var n = xs.length, sx = 1, dX = 0;
    if (n === 1) dX = ys[0] - xs[0];
    else if (n > 1) {
      var mx = 0, my = 0, W = 0; for (var j = 0; j < n; j++) { mx += xs[j] * ws[j]; my += ys[j] * ws[j]; W += ws[j]; } mx /= W; my /= W;
      var sxy = 0, sxx = 0; for (j = 0; j < n; j++) { sxy += ws[j] * (xs[j] - mx) * (ys[j] - my); sxx += ws[j] * (xs[j] - mx) * (xs[j] - mx); }
      sx = sxx > 1 ? Math.max(sA || 0.9, Math.min(sB || 1.14, sxy / sxx)) : 1; dX = my - mx * sx;
    }
    var e = 0; for (j = 0; j < n; j++) { var r = xs[j] * sx + dX - ys[j]; e += r * r; }
    return { sx: sx, dX: dX, e: n ? Math.sqrt(e / n) : 0, n: n };
  }
  /* Handfläche ohne Finger, dann jeder Finger in seinem Rahmen, entlang seiner Achse vom Knöchel aus gestaucht oder gestreckt */
  function wpdraw(C, PT, P, G, R, fn, J, ink) {
    C.drawImage(PT.base, 0, 0);
    for (var i = 0; i < 5; i++) { var FP = PT.f[i]; if (!FP) continue;
      var fa = fn ? fn[i] || 0 : 0, Ji = J ? J[i] : null; if (R[i] === 1 && !fa && !Ji) { C.drawImage(FP.c, FP.x, FP.y); continue; }
      var m = G[i], T = P.tips[i], a0 = Math.atan2(T[1] - m[1], T[0] - m[0]);
      if (WBD) { wbend(C, FP, m, a0, T, R[i], fa, Ji, ink, !i); continue; }
      C.save(); C.translate(m[0], m[1]); if (fa) C.rotate(fa); C.rotate(a0);
      if (Ji) wseg(C, FP, m, a0, T, R[i], Ji, ink ? i : -1);
      else { C.scale(R[i], 1); C.rotate(-a0); C.translate(-m[0], -m[1]); C.drawImage(FP.c, FP.x, FP.y); }
      C.restore(); }
  }
  /* FJ20: Finger in seinen Gliedern zeichnen. Im Achsenrahmen (x vom Knöchel zur Kuppe) liegt Glied k im Blatt zwischen Lp*r[k-1] und Lp*r[k]
     und kommt nach Lp*fl*u[k-1] .. Lp*fl*u[k] (fl = R / u[2]). Jedes Glied in seinem Streifen (gerade Schnitte quer zur Achse, 0,8 Punkte Überlapp gegen Haarlinien),
     das Grundglied nimmt alles vor dem Knöchel mit, das Endglied alles hinter der Kuppe. Sind alle Glieder gleich gestaucht, ein Zug wie bisher. */
  /* HP22 22.12. (Prüfer: Risse an den Fingerwurzeln und in den Fingerzwischenräumen): bei gemalten Posen dreht sich der Finger nicht mehr starr um den Knöchel,
     er biegt sich wie ein Schlauch. An der Wurzel bleibt er fest mit der Handfläche verbunden (Winkel 0 bis bA), bis bB wächst der Winkel, danach voll. Die Kuppe landet
     genau dort, wo wtips sie erwartet (Winkel und Länge werden darauf nachgerechnet). Der Finger liegt einmal gerade gedreht im Speicher, je Streifen ein Bildausschnitt ohne Maske. */
  var WBD = false;
  function wbend(C, FP, m, a0, T, Ri, fa, Ji, solid, th) {   /* th: Daumen, er biegt sich über mehr Länge */
    var Lp = Math.hypot(T[0] - m[0], T[1] - m[1]), X = FP.ax, k, i;
    if (!X) { var c0 = Math.cos(-a0), s0 = Math.sin(-a0), xs = [], ys = []; [[0, 0], [1, 0], [0, 1], [1, 1]].forEach(function (q) { var dx = FP.x + q[0] * FP.c.width - m[0], dy = FP.y + q[1] * FP.c.height - m[1]; xs.push(dx * c0 - dy * s0); ys.push(dx * s0 + dy * c0); });
      X = FP.ax = { x: Math.floor(Math.min.apply(null, xs)) - 1, y: Math.floor(Math.min.apply(null, ys)) - 1 }; var ac = X.c = document.createElement('canvas'); ac.width = Math.ceil(Math.max.apply(null, xs)) - X.x + 2; ac.height = Math.ceil(Math.max.apply(null, ys)) - X.y + 2;
      var g = ac.getContext('2d'); g.imageSmoothingQuality = 'high'; g.translate(-X.x, -X.y); g.rotate(-a0); g.translate(FP.x - m[0], FP.y - m[1]); g.drawImage(FP.c, 0, 0); }
    var r = Ji ? Ji.r : [1], u = Ji ? Ji.u : [1], fl = Ji ? Ri / Ji.R : Ri, n = r.length === 3 && r[2] - r[1] < 1e-6 ? 2 : r.length, N = Math.abs(fa) < 0.015 ? 0 : 16, ed = [0];
    for (i = 1; i < N; i++) ed.push(i / N * 0.8); for (k = 0; k < n - 1; k++) ed.push(r[k]); ed.push(1); ed.sort(function (a, b) { return a - b; });
    var S = []; for (i = 0; i < ed.length - 1; i++) { var a = ed[i], b = ed[i + 1]; if (b - a < 0.004) { ed[i + 1] = a; continue; } var md = (a + b) / 2; k = 0; while (k < n - 1 && md > r[k]) k++; S.push({ a: a, b: b, sc: fl * (u[k] - (k ? u[k - 1] : 0)) / (r[k] - (k ? r[k - 1] : 0)), f: sstep(PS21.bA, th ? 0.8 : PS21.bB, md) }); }
    var A = fa, lam = 1, x, y; for (var it = 0; it < 4; it++) { x = 0; y = 0; for (i = 0; i < S.length; i++) { var q = S[i], l = (q.b - q.a) * Lp * q.sc * (q.f > 0 ? lam : 1); q.x = x; q.y = y; q.t = A * q.f; x += Math.cos(q.t) * l; y += Math.sin(q.t) * l; }
      if (!N) break; if (it < 3) { A += fa - Math.atan2(y, x); lam *= Math.max(0.8, Math.min(1.25, Ri * Lp / Math.hypot(x, y))); } }
    var W = X.c.width, H = X.c.height, ov = solid ? 0.6 : 0;
    C.save(); C.translate(m[0], m[1]); C.rotate(a0);
    for (i = S.length - 1; i >= 0; i--) { var z = S[i], e0 = i ? z.a * Lp - ov : X.x, e1 = i < S.length - 1 ? z.b * Lp + ov : X.x + W, s1 = Math.max(0, e0 - X.x), s2 = Math.min(W, e1 - X.x); if (s2 - s1 < 0.05) continue;
      C.save(); C.translate(z.x, z.y); C.rotate(z.t); C.scale(z.sc * (z.f > 0 ? lam : 1), 1); C.drawImage(X.c, s1, 0, s2 - s1, H, s1 + X.x - z.a * Lp, X.y, s2 - s1, H); C.restore(); }
    C.restore();
  }
  var WKN = null;
  function wknl() { if (WKN) return WKN; WKN = document.createElement('canvas'); WKN.width = WKN.height = 32; var g = WKN.getContext('2d'), kg = g.createRadialGradient(16, 16, 0, 16, 16, 16);
    kg.addColorStop(0, 'rgba(255,238,220,0.85)'); kg.addColorStop(0.5, 'rgba(255,238,220,0.3)'); kg.addColorStop(1, 'rgba(255,238,220,0)'); g.fillStyle = kg; g.fillRect(0, 0, 32, 32); return WKN; }
  function wseg(C, FP, m, a0, T, Ri, Ji, inkI) {
    var Lp = Math.hypot(T[0] - m[0], T[1] - m[1]), fl = Ri / Ji.R, r = Ji.r, u = Ji.u, n = r[2] - r[1] < 1e-6 ? 2 : 3, sc = [], k;
    for (k = 0; k < n; k++) { var r0 = k ? r[k - 1] : 0, u0 = k ? u[k - 1] : 0; sc[k] = fl * (u[k] - u0) / (r[k] - r0); }
    var same = true; for (k = 1; k < n; k++) if (Math.abs(sc[k] - sc[0]) > 0.004) same = false;
    if (same) { C.scale(sc[0], 1); C.rotate(-a0); C.translate(-m[0], -m[1]); C.drawImage(FP.c, FP.x, FP.y); return; }
    var E = 400, ov = inkI >= 0 && C.globalAlpha > 0.99 && C.globalCompositeOperation === 'source-over' ? 0.8 : 0;   /* Prüfer 20.12.: Überlapp nur deckend, beim addierten Saum gäbe er eine helle Naht */
    for (k = n - 1; k >= 0; k--) {   /* Kuppe zuerst, Grundglied zuletzt (liegt am Knöchel oben, deckt die Naht) */
      var a = k ? Lp * r[k - 1] : -E, b = k === n - 1 ? E : Lp * r[k], ua = k ? Lp * fl * u[k - 1] : 0, sa = k ? a : 0;
      C.save(); C.translate(ua - sc[k] * sa, 0); C.scale(sc[k], 1);
      C.beginPath(); C.rect(a - (k ? ov / sc[k] : 0), -E, b - a + (k < n - 1 ? ov / sc[k] : 0) + (k ? ov / sc[k] : 0), 2 * E); C.clip();
      C.rotate(-a0); C.translate(-m[0], -m[1]); C.drawImage(FP.c, FP.x, FP.y); C.restore();
    }
    /* Toon-Falte an Mittel- und Endgelenk, solange es sich beugt (Haut, nicht Saum); Knöchel tritt beim Beugen hell hervor */
    if (inkI >= 0 && FJ20.ink > 0) { var hw = WFK.hw[inkI] || 26, kb = Math.max(0, Math.min(1, Ji.j[0] / (FJ20.d[n === 2 ? 0 : 1][0] || 1))) * FJ20.kn;
      if (kb > 0.02 && inkI > 0) { var g0 = C.globalAlpha, kr = hw * 0.45; C.globalAlpha = g0 * kb * 0.5; C.drawImage(wknl(), -2 - kr * 0.8, -kr, kr * 1.6, kr * 2); C.globalAlpha = g0; }   /* Prüfer 20.12.: vorgefertigter Lichtfleck, normal gezeichnet (soft-light war teuer und traf auch Tasten) */
      for (k = 0; k < n - 1 && inkI > 0; k++) { var bnd = Ji.j[k + 1] + 0.6 * Ji.j[k], al = Math.max(0, Math.min(1, bnd / 0.14)) * FJ20.ink; if (al < 0.03) continue;
        var x = Lp * fl * u[k], w = hw * (k ? 0.26 : 0.32), ga = C.globalAlpha;   /* kurz und mittig, sonst wirkt die Falte wie ein Ring */
        C.globalAlpha = ga * al; C.strokeStyle = 'rgb(92,44,34)'; C.lineWidth = 1.8; C.lineCap = 'round';
        C.beginPath(); C.moveTo(x - 1, -w); C.quadraticCurveTo(x + 3, 0, x - 1, w); C.stroke(); C.globalAlpha = ga; } }
  }
  var WGM = 40, WGC = {};
  /* 21.12. FL21 (Marvin: „Mach es 100 mal flüssiger“; Handymessung 6.6.24: Hände 64 ms je Bild, ohne Hände 120 Bilder/s, am PC nur 2 ms).
     Der Schein entsteht jedes Bild in einer kleinen Fläche (ein Achtel). Chrome rechnet Flächen unter 128 x 129 Punkten beim Prozessor, die Handteile
     liegen aber auf dem Grafikchip: jeder der rund 20 Züge je Bild musste die Teile zurücklesen und auf den Grafikchip warten. Jetzt ist die Fläche
     nur breiter angelegt (leerer Rand rechts), so bleibt alles auf dem Grafikchip. Gezeichnet wird nur der genutzte Teil, das Bild bleibt gleich. Rückfall ?fl21=0 */
  function fl21() { var d = document.documentElement; return !!(d && d.classList.contains('kt-fl21')); }
  function wgi(cx, gc, x, y, w, h) { if (gc.lw && gc.lw !== gc.width) cx.drawImage(gc, 0, 0, gc.lw, gc.lh, x, y, w, h); else cx.drawImage(gc, x, y, w, h); }
  function wwhite(gc) {
    var c = gc.__w || (gc.__w = document.createElement('canvas')); if (c.width !== gc.width) { c.width = gc.width; c.height = gc.height; } c.lw = gc.lw; c.lh = gc.lh;
    var g = c.getContext('2d'); g.globalCompositeOperation = 'source-over'; g.clearRect(0, 0, c.width, c.height); g.drawImage(gc, 0, 0);
    g.globalCompositeOperation = 'source-in'; g.fillStyle = 'rgb(255,248,240)'; g.fillRect(0, 0, c.width, c.height); g.globalCompositeOperation = 'source-over'; return c;
  }
  /* 17.12. abends (Blindset 9: Hand in Mondnacht wirkt wie ein Aufkleber ohne Schatten auf den Tasten): dunkle Fassung des Scheins als weicher Fallschatten */
  var WFB = null;
  function wdark(gc) {
    var c = gc.__d || (gc.__d = document.createElement('canvas')); if (c.width !== gc.width) { c.width = gc.width; c.height = gc.height; } c.lw = gc.lw; c.lh = gc.lh;
    var g = c.getContext('2d'); g.globalCompositeOperation = 'source-over'; g.clearRect(0, 0, c.width, c.height);
    /* Planer 17.12.: Kante zeigte Treppenstufen (Achtelfläche, 8fach vergrößert): erst weichzeichnen, dann einfärben */
    if (WFB == null) WFB = typeof g.filter === 'string';
    if (WFB) { g.filter = 'blur(1.6px)'; g.drawImage(gc, 0, 0); g.filter = 'none'; }
    else { g.globalAlpha = 0.36; g.drawImage(gc, 0, 0); g.globalAlpha = 0.16; [[-1, 0], [1, 0], [0, -1], [0, 1]].forEach(function (q) { g.drawImage(gc, q[0], q[1]); }); g.globalAlpha = 1; }
    g.globalCompositeOperation = 'source-in'; g.fillStyle = 'rgb(6,4,18)'; g.fillRect(0, 0, c.width, c.height); g.globalCompositeOperation = 'source-over'; return c;
  }
  var WJG = null;   /* FJ20: Gliederkette auch für den Schein (gesetzt in wholeDraw) */
  function wglow(PT, P, G, R, col, fn) {
    var k = P.w + 'x' + P.h, c = WGC[k];
    var gw = Math.ceil((P.w + 2 * WGM) / 8), gh = Math.ceil((P.h + 2 * WGM) / 8), pw = fl21() ? Math.max(gw, Math.ceil(16900 / gh)) : gw;   /* FL21: breiter angelegt, damit der Grafikchip sie rechnet (siehe wgi) */
    if (!c || c.width !== pw) { c = WGC[k] = document.createElement('canvas'); c.width = pw; c.height = gh; c.lw = gw; c.lh = gh; }
    var g = c.getContext('2d'); g.setTransform(1, 0, 0, 1, 0, 0); g.globalCompositeOperation = 'source-over'; g.clearRect(0, 0, c.width, c.height);
    g.setTransform(1 / 8, 0, 0, 1 / 8, WGM / 8, WGM / 8); wpdraw(g, PT, P, G, R, fn, WJG, false);
    g.setTransform(1, 0, 0, 1, 0, 0); g.globalCompositeOperation = 'source-in'; g.fillStyle = 'rgb(' + col.join(',') + ')'; g.fillRect(0, 0, c.width, c.height); g.globalCompositeOperation = 'source-over';
    return c;
  }
  /* 16.12. Ärmel (Referenz: dunkle Ärmel kommen schräg von unten aus den Ecken, die Hand liegt nicht abgeschnitten auf dem Boden): dunkler Stoff vom
     Bündchen des Handblatts schräg nach außen unten, Lichtkante in der Handfarbe. Liegt unter der Hand, das Bündchen deckt den Anfang. */
  function wsleeve(cx, P, o, al) {
    var W = P.wrist, y0 = W[1] + 2, xa = W[0] - 104, xb = W[0] + 108, L = 790, ox = o.slx == null ? 0.85 : o.slx, c = o.slc || [22, 18, 24], col = o.col;
    var xc = xa + ox * L - 40, xd = xb + ox * L + 130, y2 = y0 + L;
    var path = function () { cx.beginPath(); cx.moveTo(xa, y0 - 24); cx.quadraticCurveTo((xa + xb) / 2, y0 - 40, xb, y0 - 24); cx.quadraticCurveTo(xb + ox * L * 0.45 + 40, y0 + L * 0.45, xd, y2); cx.lineTo(xc, y2); cx.quadraticCurveTo(xa + ox * L * 0.5 - 30, y0 + L * 0.5, xa, y0 - 24); cx.closePath(); };
    cx.save(); cx.globalAlpha = al; cx.globalCompositeOperation = 'source-over';
    path(); var gr = cx.createLinearGradient(xa, y0, xa + ox * 260, y0 + 260);
    gr.addColorStop(0, 'rgb(' + c.join(',') + ')'); gr.addColorStop(1, 'rgb(' + c.map(function (v) { return Math.round(v * 0.5); }).join(',') + ')'); cx.fillStyle = gr; cx.fill();
    cx.save(); path(); cx.clip();
    /* Stofffalten: dunkle und helle weiche Bänder quer zum Ärmel */
    for (var f = 0; f < 3; f++) { var t = 0.08 + f * 0.11, yy = y0 + L * t, xm = (xa + xb) / 2 + ox * L * t;
      cx.globalAlpha = al * 0.4; cx.strokeStyle = 'rgb(0,0,0)'; cx.lineWidth = 20; cx.beginPath(); cx.moveTo(xm - 160, yy + 10); cx.quadraticCurveTo(xm, yy + 34, xm + 190, yy - 26); cx.stroke();
      cx.globalAlpha = al * 0.05; cx.strokeStyle = 'rgb(' + col.join(',') + ')'; cx.lineWidth = 10; cx.beginPath(); cx.moveTo(xm - 150, yy - 14); cx.quadraticCurveTo(xm, yy + 8, xm + 180, yy - 48); cx.stroke(); }
    /* Lichtkante: weich, vor allem außen (kleiner Finger, zur Lichtseite), in der Handfarbe */
    if (o.rim > 0) {
      cx.globalCompositeOperation = 'lighter'; cx.strokeStyle = 'rgb(' + col.join(',') + ')';
      [[30, 0.06], [14, 0.12], [5, 0.26]].forEach(function (q) { cx.globalAlpha = al * q[1] * Math.min(1.2, o.rim); cx.lineWidth = q[0];
        cx.beginPath(); cx.moveTo(xb, y0 - 24); cx.quadraticCurveTo(xb + ox * L * 0.45 + 40, y0 + L * 0.45, xd, y2); cx.stroke();
      });
    }
    cx.restore(); cx.restore();
  }
  /* 16.12. Mondnacht (Referenz Thema 7): leuchtende, leicht durchscheinende Hände mit Lichtfäden um Handrücken und Handgelenk, Farbe der Note, ziehen langsam */
  function wwisps(cx, P, o, al) {
    var W = P.wrist, T = P.tips, t = o.t || 0, col = 'rgb(' + o.col.join(',') + ')', hi = 'rgb(' + o.col.map(function (v) { return Math.min(255, v + 110); }).join(',') + ')';
    cx.save(); cx.globalCompositeOperation = 'lighter'; cx.lineCap = 'round';
    for (var k = 0; k < 7; k++) {
      var ph = t * (0.35 + k * 0.07) + k * 1.7, sx, sy, c1x, c1y, ex, ey;
      if (k < 4) { sx = W[0] + (k - 1.5) * 46 + Math.sin(ph) * 10; sy = W[1] + 20; ex = T[k + 1][0] + (k - 1.5) * 8; ey = 190 + Math.sin(ph * 1.3) * 12; c1x = sx + Math.sin(ph * 0.9) * 60; c1y = (sy + ey) / 2 + 30; }
      else { var j = k - 4; sx = W[0] + (j - 1) * 50; sy = W[1] - 20; ex = sx + 60 + j * 70 + Math.sin(ph) * 25; ey = W[1] + 230 + j * 30; c1x = sx - 40 + Math.sin(ph * 1.2) * 40; c1y = W[1] + 120; }
      [[12, 0.07, col], [5, 0.18, col], [1.8, 0.55 * (0.6 + 0.4 * Math.sin(ph * 2)), hi]].forEach(function (q) { cx.globalAlpha = al * q[1] * o.lum; cx.strokeStyle = q[2]; cx.lineWidth = q[0];
        cx.beginPath(); cx.moveTo(sx, sy); cx.quadraticCurveTo(c1x, c1y, ex, ey); cx.stroke(); });
    }
    cx.restore();
  }
  function wholeDraw(cx, o) {
    var q = wstart(); if (!q.ok) return false;
    var M = q.meta, st = o.st || (o.st = {}), now = o.t || 0, best = null, bp = null, gl = !!o.gl;
    /* GL17: Druck je Finger weich (Stauchung und Stellungswahl folgen ihm), statt in 50 ms von 0 auf 1 */
    if (gl && o.f) { var pq = st.pq || (st.pq = [{}, {}, {}, {}, {}]), f2 = [];
      for (var fi = 0; fi < 5; fi++) { var F0 = o.f[fi]; if (!F0) { f2[fi] = F0; continue; } var pt = F0.pr || 0, pv = wspr(pq[fi], 'p', pt, pt > (pq[fi].p || 0) ? (o.prD || GL17.wPrD) : GL17.wPrU, o.dt), ut = o.lift ? F0.up || 0 : 0, uv = o.lift ? wspr(pq[fi], 'u', ut, ut > (pq[fi].u || 0) ? 14 : 90, o.dt) : 0; f2[fi] = { dx: F0.dx, pr: Math.max(0, Math.min(1, pv)), kc: F0.kc, up: Math.max(0, Math.min(1, uv)) }; }
      o.fs = f2; }   /* Prüfer 17.12.: nur das Zeichnen (Stauchung) bekommt den geglätteten Druck, Wahl und Lage den echten */
    wjoints(o, st); WJG = o.jt;
    if (o.psH && !M.states) o.ps = false;   /* HP22 Prüfer 22.12.: fehlt das Posenblatt (Rückfall auf Hand D), nicht das abgelehnte Verbiegen einer Hand zeigen */
    if (o.ps) { o.poses = M.poses; o.psSt = !!M.states; wpose(o, st, null, null); }
    WBD = !!(o.ps && o.psSt && M.lauf);
    var stl = !!(o.psSt && PS21.still);   /* HP22 Prüfer 22.12.: gemalte Pose ganz zeichnen, also auch ohne Längen und Zielen rechnen, sonst passt die Lage zu Kuppen, die nie gezeichnet werden */
    if (stl) { o.pl = null; o.aim = null; } else if (o.psSt) o.pl = null;   /* HP22 ohne still: gemalte Pose, nur FA20 dreht die Finger zur Taste, keine PS21-Längen */   /* PS21: erst die Längen je Finger, damit Stellungswahl, Lage und FA20 schon mit der Pose rechnen (sonst rutschen gedrückte Kuppen von der Taste) */   /* FJ20: Gliederkette je Finger (aus, wenn o.fj fehlt) */
    var sA = gl ? (o.psSt ? PS21.sxA : GL17.sxA) : 0, sB = gl ? (o.aimOn ? FA20.sxB : GL17.sxB) : 0, cur = null;
    var fl0 = { fl: o.fl || 1 };
    /* HP22 22.12.: ein Finger, der gerade loslässt, zählt für Lage und Stellung kaum noch, sobald ein anderer drückt oder gleich drückt. Vorher hing die Hand bis zum Ende
       des Loslassens an der alten Taste und der nächste Finger musste sich weit verbiegen */
    var ff = o.f; if (o.psSt && o.f) { var lp = st.lp || (st.lp = [0, 0, 0, 0, 0]), fal = [], act = false;
      for (var li = 0; li < 5; li++) { var lF = o.f[li], lv = lF ? lF.pr || 0 : 0; fal[li] = o.dt > 0 ? lv < lp[li] - 0.005 : !!(st.fal && st.fal[li]); if (!fal[li] && lF && lF.dx != null && Math.max(lv, (lF.up || 0) * 0.9) >= 0.3) act = true; if (o.dt > 0) lp[li] = lv; }
      st.fal = fal; if (act) ff = o.f.map(function (F, i) { return F && fal[i] ? { dx: F.dx, pr: (F.pr || 0) * PS21.relW, kc: F.kc, up: 0 } : F; }); }
    for (var k = 0; k < M.order.length; k++) {
      var p = M.order[k], P = M.poses[p], tq = o.fit2 && !stl ? wtips(p, P, wR(p, o).R, wfn(p, o)) : P.tips, R = stl ? wfit(P, ff, wanc(P), P.tips, o.fit2 ? o.rot : 0, sA, sB, false) : wfit(P, ff, wanc(P, wtips(p, P, wR(p, fl0).R, wfn(p, o, true))), tq, o.fit2 ? o.rot : 0, sA, sB, !!o.aimOn);   /* fit2 aus (hd2 false): Wahl wie 6.6.14 */
      var cost = R.e + Math.abs(R.dX) * 0.08 + (p === 'n' ? 0 : p === 'w' ? 999 : 4) + Math.abs(R.sx - 1) * 60;
      if (o.ps && M.states && o.pw) cost = R.e + Math.abs(R.dX) * 0.08 + Math.abs(R.sx - 1) * 60 + (p === wpst(o.pw, M.states) ? 0 : PS21.stC);   /* PS21 Blatt mit gemalten Posen (json states: Zustand r/o/a/l -> Stellung): der Zustand wählt die Stellung, nicht die Passform */   /* 15.12. weite Stellung (Daumen und kleiner Finger gespreizt) praktisch aus: Prüfer nannten in allen Runden den Fächer im Präludium als größte Abweichung; dafür darf die Normalhand bis 1,14 breiter werden */
      if (p === st.p) { cost -= gl ? GL17.keep : 8; cur = { c: cost, R: R }; }   /* nicht hin und her springen */
      if (!best || cost < best.c) { best = { c: cost, R: R }; bp = p; }
      if (o.psSt) (st.fitR || (st.fitR = {}))[p] = { c: cost, R: R };
    }
    /* HP22 Prüfer 22.12.: der Zustand wählt die Pose direkt (nicht über Kosten); Rückhalt gegen Flackern: die jetzige bleibt, solange ihr Zustand kaum schwächer ist */
    if (o.psSt && o.pw && st.fitR) { var wz = wpst(o.pw, M.states), cz = null; for (var zz in M.states) if (M.states[zz] === st.p) cz = zz;
      if (!cz && M.offen && M.offen.indexOf(st.p) >= 0) cz = 'a';
      if (cz && st.p && o.pw[cz] > (o.pw[wpz(o.pw, M.states)] || 0) - PS21.hyst) wz = M.states[cz];
      /* Lauf: je Finger eine gemalte Pose, der spielende Finger ist der lange (json lauf: Finger -> Stellung). Daumen: die letzte Laufpose bleibt. Innerhalb des Laufs wechselt
         die Pose mit jedem Ton (Handfläche steht still), zwischen den Zuständen bleibt sie mindestens PS21.hold Sekunden */
      var LF = M.lauf || [], inL = function (q) { return q === M.states.l || LF.indexOf(q) > 0; };
      if (inL(st.p) && o.pw.l > (o.pw[wpz(o.pw, M.states)] || 0) - PS21.hyst) wz = M.states.l;
      /* wenige langsame Töne: die Ruhe- oder die offene Pose, je nachdem, welche ohne starkes Verdrehen auf die Tasten passt (Finger weit drehen reißt sichtbar an der Wurzel) */
      var CP = M.offen || [M.states.a], stN = wz === M.states.r;   /* offen: Akkordposen von schmal nach weit, die passendste zählt */
      if (stN && !(st.fitR[wz] && st.fitR[wz].R.n)) { if (CP.indexOf(st.p) >= 0 && o.pw.r < 0.9) wz = st.p; }
      else if (stN || wz === M.states.a) { var bE = 1e9, bq = wz; (stN ? [wz].concat(CP) : CP).forEach(function (q, qi) { if (!st.fitR[q]) return; var eq = st.fitR[q].R.e + qi * PS21.fitH * 0.5 - (q === st.p ? PS21.fitH : 0); if (eq < bE) { bE = eq; bq = q; } }); wz = bq; }
      /* die lange Pose kommt kurz vor dem Anschlag (up = Annäherung an die Taste), nicht erst danach */
      var ln = st.pw.ld; for (var ui = 0; ui < 5; ui++) if (o.f[ui] && (o.f[ui].up || 0) > PS21.lU && (o.f[ui].pr || 0) < 0.3 && (o.f[st.pw.ld] ? o.f[st.pw.ld].pr || 0 : 0) < 0.95) { ln = ui; break; }
      if (wz === M.states.l) wz = LF[ln] || (inL(st.p) ? st.p : wz);
      var rt0 = (window.performance ? performance.now() : Date.now()) / 1000;
      if (st.p && inL(wz) !== inL(st.p) || (!inL(wz) && wz !== st.p)) { if (st.p && st.fitR[st.p] && rt0 - (st.ts || 0) < PS21.hold) wz = inL(st.p) ? LF[ln] || st.p : st.p; else st.ts = rt0; }
      if (inL(wz) && inL(st.p) && rt0 - (st.t || 0) < PS21.dwL) wz = st.p;   /* im Lauf jede Pose mindestens 3 Bilder, sonst flimmert ein Triller */
      if (st.fitR[wz]) { bp = wz; best = st.fitR[wz]; } }
    /* GL17: neue Stellung erst, wenn ihre Finger fertig zerlegt sind (sonst sprangen die Finger für bis zu 120 ms auf kurz); bis dahin die jetzige behalten */
    if (!o.psSt && gl && cur && bp !== st.p && WOK && WFA[bp] && o.fl && o.fl !== 1 && !wready(bp, o, true)) { bp = st.p; best = cur; }   /* HP22: der Zustand entscheidet; fehlen die Teile noch, zeichnet one() die gemalte Pose kurz als Ganzes */
    var rt = (window.performance ? performance.now() : Date.now()) / 1000;   /* Überblendung in echter Zeit: steht das Stück (Pause, Standbild), bleibt sonst ein Geisterbild aus zwei Stellungen */
    if (!o.psSt && gl && cur && bp !== st.p && rt - (st.t || 0) < GL17.hold && cur.c - best.c < GL17.worse) { bp = st.p; best = cur; }   /* GL17: eine Stellung bleibt mindestens 0,4 s, außer die neue passt klar besser */
    if (st.p !== bp) { st.pp = o.psSt && M.lauf ? null : st.p;   /* deckungsgleich gemalte Posen: keine Überblendung (gab einen hellen Blitz mit doppelten Fingern, Prüfer 22.12.), waim führt die Finger von der alten in die neue Haltung */  st.p = bp; st.t = rt; }
    if (window.__ktDbg && window.__KTSP) window.__KTSP.push({ h: o.mir ? 'L' : 'R', p: st.p, ld: st.pw ? st.pw.ld : null, pr: o.f.map(function (F) { return F ? F.pr || 0 : 0; }), up: o.f.map(function (F) { return F ? F.up || 0 : 0; }), dX: st.dX || 0, x: o.x });
    var mix = st.pp ? Math.max(0, Math.min(1, (rt - st.t) / (gl ? GL17.xf : 0.09))) : 1;
    if (window.__ktDbg && window.__KTPS && window.__KTPS[o.mir ? 'L' : 'R']) { window.__KTPS[o.mir ? 'L' : 'R'].mix = mix; window.__KTPS[o.mir ? 'L' : 'R'].pp = st.pp; }
    if (gl) mix = mix * mix * (3 - 2 * mix);   /* weich ein- und ausblenden */
    /* Verschiebung weich nachführen, damit die Hand nicht springt */
    var R0 = best.R;
    if (gl) { wspr(st, 'dX', R0.dX, o.psSt ? PS21.wDx : GL17.wDx, o.dt); wspr(st, 'sx', R0.sx, o.aimOn ? FA20.wSx : GL17.wSx, o.dt); }   /* GL17: Breite kaum noch anpassen und langsam, Lage gleitet mit Feder statt mit Ruck */
    else { st.dX = st.dX == null ? R0.dX : st.dX + (R0.dX - st.dX) * Math.min(1, o.dt ? o.dt * 18 : 1); st.sx = st.sx == null ? R0.sx : st.sx + (R0.sx - st.sx) * Math.min(1, o.dt ? o.dt * 18 : 1); }
    if (o.aimOn && !stl) waim(o, st, M.poses[st.p], st.p);
    if (window.__ktDbg && window.__KTSP && o.aim) { var sp0 = window.__KTSP[window.__KTSP.length - 1]; sp0.aim = o.aim.slice(); sp0.res = o.res; }
    if (o.ps && !o.psSt) wpose(o, st, M.poses[st.p], WFA[st.p], true, st.p);
    if (window.__ktDbg) wdbg(o, st, M);   /* PS21: Pose je Zustand (Ruhe, Oktave, Akkord, Lauf) auf Spreizung und Fingerlänge, nach dem Zielen */
    /* FA20: jeder Finger dreht sich um seinen Knöchel auf seine Taste (Spreizen), nach der Wahl der Lage */
    var fd = o.lum || o.sm >= 3 ? 1 : o.slv ? 2 : 0, skinC = wskin(wkc(o), o.tint || 0, o.dk || 1, o.sm || 1, fd), a = o.a == null ? 1 : o.a;
    function one(p, al, top, sa) {
      var P = M.poses[p], G = WFA[p], RR = wR(p, o), R = RR.R, mv = RR.mv || !!(o.aim && o.aim.some(function (a) { return Math.abs(a) > 0.004; })); sa = sa == null ? al : sa;
      if (o.psSt && PS21.still) mv = false;
      if (window.__ktDbg) (window.__KTDR || (window.__KTDR = {}))[(o.mir ? 'L' : 'R') + (top ? 'top' : 'sub')] = p + ':' + al.toFixed(2);   /* HP22: gemalte Pose als Ganzes zeichnen (Zerschneiden an Knöchelpunkten zerriss eingerollte Finger), Bewegung kommt aus dem Wechsel der Posen */
      var skK = 'skin:' + wks(o) + ':' + (o.tint || 0) + ':' + (o.dk || 1) + ':' + (o.sm || 1) + (fd ? ':f' + fd : ''), rmK = 'rim:' + o.col.join(',') + (fd ? ':f' + fd : ''), rmI = wrim(o) ? wtint('rim', o.col, fd) : null;
      /* Haut und Saum immer als Paar anlegen (sonst Geisterkontur des alten Fingers); neue Teile höchstens alle 120 ms je Hand, solange die feste Hand */
      var alt = null;   /* GL17: fehlen die Teile der jetzigen Farbe, die zuletzt fertigen derselben Stellung nehmen (Farbwechsel läuft ohnehin über), die Warteschlange baut die neuen */
      if (gl && mv && G && WOK && !wready(p, o, true)) { var aS = WPT[WLS[p + ':s']], aR = WPT[WLS[p + ':r']]; if (aS && (!rmI || aR)) alt = { s: aS, r: aR }; }
      if (alt) { /* Ersatz da, kein synchrones Anlegen */ }
      else if (mv && (!WPT[p + ':' + skK] || (rmI && !WPT[p + ':' + rmK]))) { var rn = (window.performance ? performance.now() : Date.now());
        if (rn - WPB[o.mir ? 1 : 0] < 120) mv = false;
        else { WPB[o.mir ? 1 : 0] = rn; try { wparts(p, P, skinC, skK, false); if (rmI) wparts(p, P, rmI, rmK, true); } catch (e) { WOK = false; mv = false; } } }
      else if (mv) { wparts(p, P, skinC, skK, false); if (rmI) wparts(p, P, rmI, rmK, true); }   /* nur zum Auffrischen der Reihenfolge im Speicher */
      /* Gegenprüfung 16.12.: Anker aus der Hand, die wirklich gezeichnet wird (ohne Teile das ungestreckte Handbild), sonst springt die Hand beim Start */
      if (!mv) R = [1, 1, 1, 1, 1];
      var fn = mv ? wfn(p, o) : null, an = mv ? wanc(P, wtips(p, P, wR(p, fl0).R, wfn(p, o, true))) : wanc(P);
      cx.save();
      try {
        cx.translate(o.x, o.y); cx.scale(o.mir ? -o.s : o.s, o.s * (o.sy || 1)); cx.translate(st.dX, 0); cx.rotate(o.rot || 0); cx.scale(st.sx, 1); cx.translate(-an[0], -an[1]);
        if (top && o.slv && !o.lum) wsleeve(cx, P, o, sa);
        /* Paket H Runde 5 (Prüfer: Hand wie Aufkleber ohne Schatten auf den Tasten): Kontaktschatten unter jeder Kuppe, die drückt, auf der Taste unter der Hand */
        if (o.cs > 0 && o.f) { var csA = o.psSt ? PS21.csP : 1, tpc = mv ? wtips(p, P, R, fn) : P.tips; cx.globalCompositeOperation = 'source-over';
          for (var ci = 0; ci < 5; ci++) { var cf = o.f[ci], cp = cf ? Math.max(0.25, cf.pr || 0) : 0.25, ct = tpc[ci]; if (!ct) continue;
            var cg = cx.createRadialGradient(ct[0], ct[1] + 4, 0, ct[0], ct[1] + 4, 44); cg.addColorStop(0, 'rgba(4,3,14,' + (0.85 * cp) + ')'); cg.addColorStop(0.45, 'rgba(4,3,14,' + (0.45 * cp) + ')'); cg.addColorStop(1, 'rgba(4,3,14,0)');
            cx.globalAlpha = sa * o.cs * csA; cx.fillStyle = cg; cx.save(); cx.translate(ct[0], ct[1] + 4); cx.scale(1, 0.7); cx.translate(-ct[0], -ct[1] - 4); cx.fillRect(ct[0] - 44, ct[1] - 40, 88, 88); cx.restore(); } }
        /* 16.12. Schein folgt den Fingern (Marvin/Koordinator: Schein bewegt sich nicht mit): aus der gerade gezeichneten Hand in einer kleinen Fläche
           (ein Achtel), Farbe der Note, groß gezogen weich wie vorher das feste Scheinbild. Solange die Teile fehlen, das feste Bild */
        var PTg = (o.gf && mv) ? (WPT[p + ':skin:' + wks(o) + ':' + (o.tint || 0) + ':' + (o.dk || 1) + ':' + (o.sm || 1) + (fd ? ':f' + fd : '')] || (alt && alt.s)) : null;
        var gc = null; if (o.glow > 0 && PTg) { gc = wglow(PTg, P, G, R, o.gcol || o.col, fn);   /* VP20 Stufe 3: Schein in warmem Hautlicht statt Notenfarbe */ if (o.shd > 0) { cx.globalCompositeOperation = 'source-over'; cx.globalAlpha = al * o.shd; cx.imageSmoothingEnabled = true; cx.imageSmoothingQuality = 'high'; var gW = gc.lw || gc.width, gH = gc.lh || gc.height, dw = gW * 8 * 1.06, dh = gH * 8 * 1.06; wgi(cx, wdark(gc), -WGM + 14 - (dw - gW * 8) / 2, -WGM + 22 - (dh - gH * 8) / 2, dw, dh); } cx.globalCompositeOperation = 'lighter'; cx.globalAlpha = al * o.glow; wgi(cx, gc, -WGM, -WGM, (gc.lw || gc.width) * 8, (gc.lh || gc.height) * 8); cx.globalAlpha = al * o.glow * 0.35; wgi(cx, gc, -WGM - 24, -WGM - 24, (gc.lw || gc.width) * 8 + 48, (gc.lh || gc.height) * 8 + 48); cx.globalCompositeOperation = 'source-over'; }
        else if (o.glow > 0) { cx.globalCompositeOperation = 'lighter'; cx.globalAlpha = al * o.glow; cx.drawImage(wtint('glow', o.col, fd), P.x / 2, P.y / 2, P.w / 2, P.h / 2, -16, -16, P.w + 32, P.h + 32); cx.globalCompositeOperation = 'source-over'; }
        /* eine Schicht (Haut oder Saum): ohne Bewegung wie bisher in einem Zug, sonst Handfläche und Finger in der Hilfsfläche zusammensetzen */
        var lay = function (img, key, ga, gco, rim) {
          cx.globalCompositeOperation = gco; cx.globalAlpha = ga;
          var PT = mv ? (WPT[p + ':' + key] || (alt ? (rim ? alt.r : alt.s) : null)) : null;
          if (!PT) { cx.drawImage(img, P.x, P.y, P.w, P.h, 0, 0, P.w, P.h); return; }
          /* Handfläche ohne Finger, dann jeder Finger in seinem Rahmen, gestaucht zum Knöchel hin (Haut: Finger liegt über der Handfläche; Saum: wird addiert, genau aufgeteilt) */
          wpdraw(cx, PT, P, G, R, fn, o.jt, !rim);
        };
        lay(skinC, skK, al * (o.lum ? 1 - 0.12 * o.lum : 1), 'source-over', false);
        if (o.sglo > 0 && gc) { cx.globalCompositeOperation = 'lighter'; cx.globalAlpha = al * o.sglo; wgi(cx, gc, -WGM, -WGM, (gc.lw || gc.width) * 8, (gc.lh || gc.height) * 8); cx.globalCompositeOperation = 'source-over'; }   /* VP20 Stufe 3 (Marvin 21.12.: „haut bisschen leuchten“): die Haut selbst leuchtet warm von innen */
        if (o.lum && gc) { cx.globalCompositeOperation = 'lighter'; cx.globalAlpha = al * 0.32 * o.lum; wgi(cx, gc, -WGM, -WGM, (gc.lw || gc.width) * 8, (gc.lh || gc.height) * 8);
          /* Blindprüfer 16.12.: Mondnacht innen weiß durchleuchtet, nicht nur in der Notenfarbe */
          var wc = wwhite(gc); cx.globalAlpha = al * 0.2 * o.lum; wgi(cx, wc, -WGM, -WGM, (wc.lw || wc.width) * 8, (wc.lh || wc.height) * 8); cx.globalCompositeOperation = 'source-over'; }
        if (rmI) lay(rmI, rmK, Math.min(1, al * o.rim), 'lighter', true);
        if (o.psSt && o.sm === 5 && o.f) wtipglow(cx, P, G, mv ? wtips(p, P, R, fn) : P.tips, o.f, al, o.res, o.rcg);
        if (o.lum && top) wwisps(cx, P, o, sa);
        /* Teile für die aktuelle Farbe schon im Leerlauf anlegen, nicht beim ersten Anschlag */
        if (!gl && G && WOK && !WPT[p + ':' + skK] && !WPS[p + ':' + skK]) { WPS[p + ':' + skK] = 1; setTimeout(function () { try { wparts(p, P, skinC, skK, false); if (rmI) wparts(p, P, rmI, rmK, true); } catch (e) { WOK = false; } }, 60); }
        cx.globalCompositeOperation = 'source-over';
        if (al >= 0.5 && cx.getTransform) {   /* Kuppen in CSS-Punkten für andere Ebenen (gestauchte Finger: Kuppe näher am Knöchel) */
          var TM = cx.getTransform(), dpr = (cx.canvas && cx.canvas.clientWidth) ? cx.canvas.width / cx.canvas.clientWidth : 1, scr = [];
          for (var u = 0; u < 5; u++) { var T2 = P.tips[u], F = o.f[u] || {}, tx = T2[0], ty = T2[1];
            if (mv) { var gm = G[u], vx2 = (T2[0] - gm[0]) * R[u], vy2 = (T2[1] - gm[1]) * R[u], fa2 = fn ? fn[u] || 0 : 0; if (fa2) { var c2 = Math.cos(fa2), s2 = Math.sin(fa2), q2 = vx2 * c2 - vy2 * s2; vy2 = vx2 * s2 + vy2 * c2; vx2 = q2; } tx = gm[0] + vx2; ty = gm[1] + vy2; }
            var Q = TM.transformPoint({ x: tx, y: ty }); scr[u] = [Q.x / dpr, Q.y / dpr, F.pr || 0, F.kc]; }
          o.tipsScr = scr;
          /* 16.12. ganze Hand (Daumenballen, Handkante, Bündchen) für die Kamera, nicht nur die Kuppen: größere, schräge Hände lagen sonst halb neben dem Bild */
          var W2 = P.wrist, ex = [[4, 210], [P.w - 4, 210], [W2[0] - 85, W2[1] + 40], [W2[0] + 90, W2[1] + 40]], e0 = 1e9, e1 = -1e9;
          for (u = 0; u < 4; u++) { var Q2 = TM.transformPoint({ x: ex[u][0], y: ex[u][1] }); e0 = Math.min(e0, Q2.x / dpr); e1 = Math.max(e1, Q2.x / dpr); }
          for (u = 0; u < 5; u++) { e0 = Math.min(e0, scr[u][0]); e1 = Math.max(e1, scr[u][0]); }
          o.extScr = [e0, e1];
        }
      } finally { cx.restore(); cx.globalCompositeOperation = 'source-over'; }
    }
    if (mix < 1 && st.pp && gl) { var mo = 1 - sstep(0.5, 1, mix); one(st.pp, a * mo, mix < 0.5, a); one(st.p, a * mix, mix >= 0.5, a); }   /* GL17 (Prüfer): alte Stellung blendet aus, kein Doppelbild; Ärmel und Lichtfäden bleiben voll */
    else if (mix < 1 && st.pp) { one(st.pp, a, true); one(st.p, a * mix, false); } else one(st.p, a, true);
    if (gl && WOK && o.fl && o.fl !== 1) for (var pk = 0; pk < M.order.length; pk++) { var pn = M.order[pk]; if (WFA[pn] && (pn !== 'w' || o.psSt) && !stl) wready(pn, o, true); }   /* HP22: ganze Posen werden nicht zerlegt; mit zielenden Fingern braucht die Oktave ihre Teile */   /* PS21: mit gemalten Posen wird die Oktave gebraucht */   /* GL17: alle Stellungen vorab zerlegen, über die Warteschlange */   /* GL17: alle Stellungen vorab zerlegen, eine nach der anderen */   /* Ärmel und Lichtfäden nur einmal (Gegenprüfung 16.12.) */
    cx.globalAlpha = 1; cx.globalCompositeOperation = 'source-over';
    o.pose = st.p; o.fitErr = R0.e;
    return true;
  }
  window.KTRefH = { ps21: PS21, start: start, draw: draw, ready: function () { return R.ok; }, R: R, parts: { start: pstart, draw: drawParts, meta: function (v) { var q = P[v]; return q && q.ok ? q.meta : null; }, anchor: anchor }, whole: { start: wstart, base: wbase, draw: wholeDraw, ready: function () { return WQ.ok; }, WFA: WFA, WFK: WFK, Q: WQ } };
})();
