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
    g.globalCompositeOperation = 'multiply';
    g.fillStyle = 'rgb(' + col.map(function (v) { return Math.round(255 + (v - 255) * k); }).join(',') + ')'; g.fillRect(0, 0, c.width, c.height);
    g.globalCompositeOperation = 'destination-in'; g.drawImage(q.img, 0, 0);
    q.tint[key] = c; return c;
  }
  var ORD = ['f1', 'f5', 'f4', 'f2', 'f3'];
  /* o: { v ('A'|'B'), x, y (Bildschirm: Mitte der Spitzen von Zeige-, Mittel- und Ringfinger), s (Bildschirmpunkte je Bildpunkt), mir, col, a, rim, glow,
          rot (Drehung der ganzen Hand), f: [5 x { dx (Spitze gegenüber der Mitte, in Bildpunkten), r (Längenfaktor), pr (gedrückt 0..1), kc (Tastenfarbe) }] } */
  function anchor(M) { var p = M.pts; return [(p['2'].tip[0] + p['3'].tip[0] + p['4'].tip[0]) / 3, p['3'].tip[1]]; }
  function drawParts(cx, o) {
    var q = pstart(o.v || 'B'); if (!q.ok) return false;
    var M = q.meta, C = M.cells, an = anchor(M), wr = M.wrist, a = o.a == null ? 1 : o.a, rot = o.rot || 0;
    var cr = Math.cos(rot), sr = Math.sin(rot);
    function rp(p) { var x = p[0] - wr[0], y = p[1] - wr[1]; return [wr[0] + x * cr - y * sr, wr[1] + x * sr + y * cr]; }
    cx.save();
    cx.translate(o.x, o.y); cx.scale(o.mir ? -o.s : o.s, o.s); cx.translate(-an[0], -an[1]);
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
        var r = (F.r || 1) * (1 - 0.09 * (F.pr || 0)), tx = an[0] + (F.dx == null ? p.tip[0] - an[0] : F.dx), th = 0;
        var vx0 = t[0] - m[0], vy0 = t[1] - m[1];
        if (i === 0 && F.dx != null && Math.abs(vx0) > 1) r = Math.max(0.7, Math.min(1.3, (tx - m[0]) / vx0));
        var vx = vx0 * r, vy = vy0 * r, L = Math.sqrt(vx * vx + vy * vy) || 1, phi = Math.atan2(vx, -vy), lim = i === 0 ? 0.3 : 0.6;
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
    /* Licht an der Fingerkuppe, solange der Finger drückt (Glut Thema 3: farbiges Licht an Taste und Kuppe) */
    if (o.tipl > 0) {
      cx.globalCompositeOperation = 'lighter';
      for (var j = 0; j < 5; j++) {
        var T = tips[j]; if (!T || T[2] < 0.05) continue;
        var kc = T[3] || o.col, rr = 26, g = cx.createRadialGradient(T[0], T[1], 0, T[0], T[1], rr);
        g.addColorStop(0, 'rgba(' + kc.join(',') + ',' + (0.85 * T[2] * o.tipl).toFixed(3) + ')'); g.addColorStop(0.35, 'rgba(' + kc.join(',') + ',' + (0.35 * T[2] * o.tipl).toFixed(3) + ')'); g.addColorStop(1, 'rgba(' + kc.join(',') + ',0)');
        cx.globalAlpha = a; cx.fillStyle = g; cx.fillRect(T[0] - rr, T[1] - rr, rr * 2, rr * 2);
      }
      cx.globalCompositeOperation = 'source-over';
    }
    cx.restore(); cx.globalAlpha = 1;
    o.tipsOut = tips;
    return true;
  }
  window.KTRefH = { start: start, draw: draw, ready: function () { return R.ok; }, R: R, parts: { start: pstart, draw: drawParts, meta: function (v) { var q = P[v]; return q && q.ok ? q.meta : null; }, anchor: anchor } };
})();
