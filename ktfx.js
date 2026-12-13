/* Klavier Trainer, Paket A (12.12.): Lichteffekte von Ladebildschirm, Laden, Import und Einführung als reine Zeichenprogramme.
   Dieselben Programme laufen bevorzugt auf einem eigenen Rechenstrang (ktfxw.js mit OffscreenCanvas), sonst auf der Seite.
   Grund: Marvins Handy (S24 Ultra, Android-WebView) zeichnet auf der Seite eine Hand in 170 ms, nebenher dieselbe in 5 ms (6.5.4),
   und die Seite ist beim Start mit dem Laden der App beschäftigt. Nebenher laufen die Effekte davon unabhängig flüssig.
   Aussehen unverändert: Zeichencode aus index.html und ktscene.js übernommen, nur der Zustand (Laden, Bild da, Zeichenlage) kommt als Daten. */
(function (G) {
  'use strict';
  var PR = {};
  /* Musikalische Ladeanzeige: kleine Klaviatur, Noten fallen, Kontaktstern, Schleier, Funken, Spiegelung. Stumm. (vorher KTLoad in index.html) */
  PR.load = function (S) {
    var g = null, W = 1, H = 1, dpr = 1, notes = [], fx = [], keys = {}, seed = 7, nextT = 0, t = 0;
    function rnd() { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; }
    var NW = 15, BL = [1, 1, 0, 1, 1, 1, 0], COL = { L: [255, 172, 82], R: [67, 186, 255], V: [164, 120, 255] };
    function rgba(c, a) { return 'rgba(' + c[0] + ',' + c[1] + ',' + c[2] + ',' + a + ')'; }
    function spawn() {
      var k = 1 + Math.floor(rnd() * (NW - 2)), side = k < NW / 2 ? 'L' : 'R'; if (rnd() < 0.15) side = 'V';
      notes.push({ k: k, c: COL[side], y: -0.3, len: 0.12 + rnd() * 0.16, hit: false });
    }
    function draw(dt) {
      t += dt; var lineY = H * 0.5, kh = H * 0.3, kw = W * 0.86 / NW, x0 = W * 0.07, sp = H * 0.62;
      if (t >= nextT) { spawn(); nextT = t + 0.26 + rnd() * 0.22; }
      g.setTransform(dpr, 0, 0, dpr, 0, 0); g.clearRect(0, 0, W, H);
      /* Noten */
      for (var i = notes.length - 1; i >= 0; i--) {
        var n = notes[i]; n.y += dt * sp / H;
        var bot = n.y * H, top = bot - n.len * H, x = x0 + n.k * kw + kw * 0.19, w = kw * 0.62;
        if (bot >= lineY && !n.hit) { n.hit = true; keys[n.k] = { c: n.c, a: 1 }; fx.push({ k: 'star', x: x + w / 2, c: n.c, a: 0 }); fx.push({ k: 'veil', x: x + w / 2, c: n.c, a: 0, s: rnd() }); for (var q = 0; q < 5; q++) fx.push({ k: 'spk', x: x + w / 2, y: lineY, vx: (rnd() - 0.5) * 26, vy: -18 - rnd() * 30, c: n.c, a: 0, l: 0.4 + rnd() * 0.8 }); }
        if (top >= lineY) { notes.splice(i, 1); continue; }
        var b2 = Math.min(bot, lineY), gr = g.createLinearGradient(0, top, 0, b2); gr.addColorStop(0, rgba(n.c, 0.25)); gr.addColorStop(1, rgba(n.c, 0.95));
        g.fillStyle = gr; var r = Math.min(w / 2, 3); g.beginPath(); g.moveTo(x + r, top); g.arcTo(x + w, top, x + w, b2, r); g.arcTo(x + w, b2, x, b2, r); g.arcTo(x, b2, x, top, r); g.arcTo(x, top, x + w, top, r); g.fill();
        g.fillStyle = 'rgba(255,255,255,.55)'; g.fillRect(x + w * 0.42, top + 2, Math.max(1, w * 0.16), Math.max(0, b2 - top - 4));
      }
      /* Klaviatur mit Spiegelung */
      for (var pass = 0; pass < 2; pass++) {
        g.save(); if (pass) { g.translate(0, (lineY + kh) * 2 + 2); g.scale(1, -1); g.globalAlpha = 0.16; }
        for (var k = 0; k < NW; k++) { var ky = keys[k], x2 = x0 + k * kw; var lg = g.createLinearGradient(0, lineY, 0, lineY + kh); lg.addColorStop(0, ky ? rgba(ky.c, 0.55 + 0.45 * ky.a) : '#F4F1EC'); lg.addColorStop(1, ky ? rgba(ky.c, 0.35) : '#D9D4CC'); g.fillStyle = lg; g.fillRect(x2 + 0.6, lineY + 1, kw - 1.2, kh); }
        for (k = 0; k < NW - 1; k++) if (BL[k % 7]) { g.fillStyle = '#0E0C16'; g.fillRect(x0 + (k + 1) * kw - kw * 0.3, lineY + 1, kw * 0.6, kh * 0.6); }
        g.restore();
      }
      var fade = g.createLinearGradient(0, lineY + kh, 0, H); fade.addColorStop(0, 'rgba(8,7,14,0)'); fade.addColorStop(1, 'rgba(8,7,14,1)'); g.fillStyle = fade; g.fillRect(0, lineY + kh, W, H);
      /* Trefferlinie und Effekte */
      g.globalCompositeOperation = 'lighter';
      var lg2 = g.createLinearGradient(x0, 0, x0 + NW * kw, 0); lg2.addColorStop(0, 'rgba(255,172,82,.0)'); lg2.addColorStop(0.2, 'rgba(255,172,82,.8)'); lg2.addColorStop(0.5, 'rgba(164,120,255,.9)'); lg2.addColorStop(0.8, 'rgba(67,186,255,.8)'); lg2.addColorStop(1, 'rgba(67,186,255,0)');
      g.fillStyle = lg2; g.fillRect(x0, lineY - 1, NW * kw, 2);
      for (var key in keys) { keys[key].a -= dt * 2.2; if (keys[key].a <= 0) delete keys[key]; }
      for (i = fx.length - 1; i >= 0; i--) {
        var f = fx[i]; f.a += dt;
        if (f.k === 'star') { var L = f.a / 0.25; if (L >= 1) { fx.splice(i, 1); continue; } var R = kw * (0.9 + L * 1.2), al = (1 - L); g.strokeStyle = rgba(f.c, al); g.lineWidth = 1.2; g.beginPath(); for (var q2 = 0; q2 < 8; q2++) { var an = q2 * Math.PI / 4, rr = q2 % 2 ? R * 0.55 : R; g.moveTo(f.x, lineY); g.lineTo(f.x + Math.cos(an) * rr, lineY + Math.sin(an) * rr * 0.6); } g.stroke(); var rg = g.createRadialGradient(f.x, lineY, 0, f.x, lineY, kw * 1.6); rg.addColorStop(0, rgba([255, 255, 255], 0.9 * al)); rg.addColorStop(0.3, rgba(f.c, 0.6 * al)); rg.addColorStop(1, rgba(f.c, 0)); g.fillStyle = rg; g.fillRect(f.x - kw * 1.6, lineY - kw * 1.6, kw * 3.2, kw * 3.2); }
        else if (f.k === 'veil') { var L2 = f.a / 0.85; if (L2 >= 1) { fx.splice(i, 1); continue; } var vh = H * 0.42 * (0.4 + L2), sw = Math.sin(f.a * 5 + f.s * 6) * kw * 0.5, vg = g.createLinearGradient(0, lineY - vh, 0, lineY); vg.addColorStop(0, rgba(f.c, 0)); vg.addColorStop(1, rgba(f.c, 0.32 * (1 - L2))); g.fillStyle = vg; g.beginPath(); g.moveTo(f.x - kw * 0.5, lineY); g.quadraticCurveTo(f.x - kw * 0.2 + sw, lineY - vh * 0.6, f.x + sw * 1.4, lineY - vh); g.quadraticCurveTo(f.x + kw * 0.3 + sw, lineY - vh * 0.5, f.x + kw * 0.5, lineY); g.fill(); }
        else { if (f.a >= f.l) { fx.splice(i, 1); continue; } f.x += f.vx * dt; f.y += f.vy * dt; f.vy += 6 * dt; var a2 = 1 - f.a / f.l; g.fillStyle = rgba(f.c, a2); g.fillRect(f.x - 0.8, f.y - 0.8, 1.6, 1.6); }
      }
      g.globalCompositeOperation = 'source-over';
    }
    return { g: function (x) { g = x; }, size: function (w, h, dp) { W = w; H = h; dpr = dp; }, step: function (dt) { draw(dt); } };
  };
  /* Lichtbogen, seidige Lichtbänder, Funken und leuchtende Klaviatur des Startbilds (vorher spFx in index.html) */
  PR.splash = function (S) {
    var g = null, dpr = 1, W = 1, H = 1, P = [], seed = 3, tt = 0;
    function rnd() { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; }
    for (var i = 0; i < 70; i++) P.push({ x: rnd(), y: 0.55 + rnd() * 0.5, v: 0.03 + rnd() * 0.08, s: 0.6 + rnd() * 1.6, h: rnd(), o: rnd() * 6 });
    /* 6.5.0 nach Referenzbild: seidige Energiebänder (viele feine, schwache Striche ergeben ein weiches Band), Rauch oben, Flammenzungen auf der Klaviatur */
    var BANDS = [
      { c: [[0.16, 0.76], [-0.12, 0.6], [0.02, 0.36], [0.3, 0.33]], w: [6, 46, 40, 8], g: [[0, '255,214,120'], [0.3, '255,128,40'], [0.65, '255,70,120'], [1, '190,90,255']], n: 26, a: 0.05, ph: 0 },
      { c: [[0.3, 0.76], [0.06, 0.68], [-0.02, 0.5], [0.08, 0.4]], w: [4, 30, 22, 4], g: [[0, '255,190,90'], [0.5, '255,96,40'], [1, '255,60,140']], n: 18, a: 0.045, ph: 1.7 },
      { c: [[0.84, 0.76], [1.12, 0.6], [0.98, 0.36], [0.7, 0.33]], w: [6, 46, 40, 8], g: [[0, '150,230,255'], [0.3, '50,150,255'], [0.65, '80,90,255'], [1, '170,100,255']], n: 26, a: 0.05, ph: 0.8 },
      { c: [[0.7, 0.76], [0.94, 0.68], [1.02, 0.5], [0.92, 0.4]], w: [4, 30, 22, 4], g: [[0, '140,220,255'], [0.5, '40,130,255'], [1, '120,90,255']], n: 18, a: 0.045, ph: 2.4 },
      { c: [[0.02, 0.16], [0.3, 0.05], [0.55, 0.2], [0.98, 0.06]], w: [10, 50, 50, 10], g: [[0, '120,60,230'], [0.5, '90,70,255'], [1, '160,80,255']], n: 20, a: 0.03, ph: 3.1 }
    ];
    function bz(a, b, c2, d2, u) { var v = 1 - u; return v * v * v * a + 3 * v * v * u * b + 3 * v * u * u * c2 + u * u * u * d2; }
    function artFx(t, k) {
      BANDS.forEach(function (B) {
        var C = B.c.map(function (q) { return [q[0] * W, q[1] * H]; });
        var gr = g.createLinearGradient(C[0][0], C[0][1], C[3][0], C[3][1]); B.g.forEach(function (st) { gr.addColorStop(st[0], 'rgba(' + st[1] + ',1)'); });
        g.strokeStyle = gr; g.lineWidth = 1.1;
        for (var j = 0; j < B.n; j += 2) {
          var f = j / (B.n - 1) - 0.5, ph = B.ph + j * 0.37, o = [0, 1, 2, 3].map(function (q) { return B.w[q] * (f + 0.18 * Math.sin(t * (0.7 + q * 0.21) + ph + q * 1.3)); });
          /* Normale grob senkrecht zur Sehne */
          var dx = C[3][0] - C[0][0], dy = C[3][1] - C[0][1], L = Math.hypot(dx, dy) || 1, nx = -dy / L, ny = dx / L;
          g.globalAlpha = B.a * k * (1 - Math.abs(f) * 1.2 + 0.25);
          g.beginPath(); g.moveTo(C[0][0] + nx * o[0], C[0][1] + ny * o[0]);
          g.bezierCurveTo(C[1][0] + nx * o[1], C[1][1] + ny * o[1], C[2][0] + nx * o[2], C[2][1] + ny * o[2], C[3][0] + nx * o[3], C[3][1] + ny * o[3]); g.stroke();
        }
        /* heller Kern des Bandes */
        /* kein harter Kern mehr (wirkte wie Draht); nur ein weicher Schein, der Rauch liegt im Hintergrundbild */
        g.globalAlpha = 0.05 * k; g.lineWidth = 18; g.beginPath(); g.moveTo(C[0][0], C[0][1]); g.bezierCurveTo(C[1][0], C[1][1], C[2][0], C[2][1], C[3][0], C[3][1]); g.stroke();
      });
      /* Runde 16 (Prüfer r21: oben rechts hellstes Pixel #363286 statt #3566F9, unten blass #F3B963/#6FE1F5 statt #E3602B/#1279F8):
         zwei durchgehende, satte Lichtbänder vom unteren Viertel bis an den oberen Rand, schmaler Kern mit weichem Schleier */
      [{ c: [[0.25, 0.75], [-0.16, 0.6], [0.36, 0.3], [0.1, -0.01]], g: [[0, '227,96,43'], [0.35, '255,80,60'], [0.6, '255,72,140'], [1, '150,80,255']], ph: 0.4 },
       { c: [[0.75, 0.75], [1.16, 0.6], [0.64, 0.3], [0.9, -0.01]], g: [[0, '18,121,248'], [0.45, '40,110,255'], [0.75, '53,102,249'], [1, '120,90,255']], ph: 2.1 }].forEach(function (R) {
        var sw = Math.sin(t * 0.8 + R.ph) * W * 0.012, C = R.c.map(function (q, i) { return [q[0] * W + (i === 1 || i === 2 ? sw * (i === 1 ? 1 : -0.7) : 0), q[1] * H]; });
        var gr = g.createLinearGradient(C[0][0], C[0][1], C[3][0], C[3][1]); gr.addColorStop(0, 'rgba(' + R.g[0][1] + ',0)'); R.g.forEach(function (st) { var up = Math.max(0, Math.min(1, (st[0] - 0.35) / 0.4)); gr.addColorStop(0.09 + st[0] * 0.91, 'rgba(' + st[1] + ',' + (1 - 0.82 * up * up * (3 - 2 * up)).toFixed(3) + ')'); });   /* Runde 32 (Prüfer r38: Startbild linker Rand obere Hälfte L 59, Referenz 15; die leiseren Schleier allein änderten nur 1 %): Lichtbänder nach oben gut 80 % leiser, Bildränder oben dunkler */   /* Runde 17 (Prüfer r23: Bänder endeten auf den Tasten): Start über der Klaviatur, unten weich eingeblendet */
        g.strokeStyle = gr; g.lineCap = 'butt';
        var lk = S.loading ? 0.45 : 1;   /* im Ladebildschirm leiser, dort steht die Liste im Vordergrund */
        /* seidig statt Draht: weicher Schleier, darin ein heller Kern und vier feine Begleitfäden, die sich langsam gegeneinander verschieben */
        var dx = C[3][0] - C[0][0], dy = C[3][1] - C[0][1], Ln = Math.hypot(dx, dy) || 1, nx = -dy / Ln, ny = dx / Ln;
        [[26, 0.08, 0], [11, 0.16, 0], [3.2, 0.42, 0], [1.4, 0.75, 0], [1, 0.32, -7], [1, 0.26, 6], [0.8, 0.2, -13], [0.8, 0.16, 12]].forEach(function (L, li) {
          var o = L[2] ? L[2] * (1 + 0.35 * Math.sin(t * 1.1 + R.ph + li)) : 0, oo = [0, o * 1.6, o * 1.2, o * 0.4];
          g.globalAlpha = L[1] * k * lk; g.lineWidth = L[0]; g.beginPath(); g.moveTo(C[0][0] + nx * oo[0], C[0][1] + ny * oo[0]);
          g.bezierCurveTo(C[1][0] + nx * oo[1], C[1][1] + ny * oo[1], C[2][0] + nx * oo[2], C[2][1] + ny * oo[2], C[3][0] + nx * oo[3], C[3][1] + ny * oo[3]); g.stroke();
        });
      });
      g.globalAlpha = 1;
      /* 6.5.0 Runde 3: im Ladebildschirm keine Glut über der Klaviatur (lief als Lichtstreifen durch die Checkliste) */
      if (S.loading) return;
      /* Glutschein über der Klaviatur und Flammenzungen: links orange, rechts blau */
      var kt = H * 0.785;
      [[0.3, '255,120,30', 0.62], [0.7, '40,140,255', 0.55]].forEach(function (Q) {
        var rg = g.createRadialGradient(Q[0] * W, kt, 0, Q[0] * W, kt, W * 0.42); rg.addColorStop(0, 'rgba(' + Q[1] + ',' + Q[2] * k + ')'); rg.addColorStop(0.45, 'rgba(' + Q[1] + ',' + 0.18 * k + ')'); rg.addColorStop(1, 'rgba(' + Q[1] + ',0)');
        g.fillStyle = rg; g.fillRect(0, kt - W * 0.42, W, W * 0.42 + 3);   /* Runde 19 (Prüfer r25: Startbild-Klaviatur milchig, schwarze Tasten #58476D statt #120205): Glutschein nur über der Linie, die Tasten bleiben klar */
      });
      for (var i = 0; i < 34; i++) {
        var left = i < 17, u = (i % 17) / 16, x = W * (left ? 0.04 + u * 0.44 : 0.52 + u * 0.44), nz = Math.sin(t * 3.1 + i * 2.3) * 0.5 + Math.sin(t * 5.3 + i * 1.1) * 0.3 + 0.8;
        var mid = left ? 1 - Math.abs(u - 0.6) * 1.4 : 1 - Math.abs(u - 0.4) * 1.4, h = H * (0.02 + 0.045 * Math.max(0, mid) * nz), w = W * 0.026 * (0.7 + 0.5 * nz), sw = Math.sin(t * 2 + i) * w * 0.8;
        var fg = g.createLinearGradient(0, kt, 0, kt - h); var cc = left ? ['255,236,170', '255,140,40', '255,70,40'] : ['210,240,255', '70,170,255', '90,80,255'];
        fg.addColorStop(0, 'rgba(' + cc[0] + ',' + 0.2 * k + ')'); fg.addColorStop(0.35, 'rgba(' + cc[1] + ',' + 0.13 * k + ')');   /* 6.5.0: leiser, die Glut liegt im Hintergrundbild */ fg.addColorStop(1, 'rgba(' + cc[2] + ',0)');
        g.fillStyle = fg; g.beginPath(); g.moveTo(x - w * 1.2, kt); g.bezierCurveTo(x - w * 1.0 + sw * 0.3, kt - h * 0.5, x - w * 0.45 + sw, kt - h, x + sw, kt - h); g.bezierCurveTo(x + w * 0.45 + sw, kt - h, x + w * 1.0 + sw * 0.3, kt - h * 0.5, x + w * 1.2, kt); g.closePath(); g.fill();   /* Runde 10 (Prüfer r15): runde, weiche Zungen statt harter Dreieckszacken */
      }
    }
    function draw(t) {
      var k = Math.min(1, t / 0.6), mk = S.mk || { left: W / 2 - 54, top: H * 0.38, width: 108, height: 58 }, cx = mk.left + mk.width / 2, cy = mk.top + mk.height * 0.55;
      g.setTransform(dpr, 0, 0, dpr, 0, 0); g.clearRect(0, 0, W, H); g.globalCompositeOperation = 'lighter';
      if (S.art) { try { artFx(t, k); } catch (e) {} P.forEach(function (p) { var y = (p.y - ((t * p.v + p.o) % 1)) * H, x = p.x * W + Math.sin(t * 1.3 + p.o) * 8, a = Math.max(0, Math.min(1, (y / H - 0.3) * 2)) * k; g.fillStyle = p.h < 0.5 ? 'rgba(255,170,90,' + a + ')' : 'rgba(150,200,255,' + a + ')'; g.fillRect(x, y, p.s, p.s); }); g.globalCompositeOperation = 'source-over'; return; }
      /* Nebel: violett oben, Glut unten links, Eisblau unten rechts */
      [[0.5, 0.32, 0.55, '110,50,210', 0.16], [0.05, 0.86, 0.45, '255,100,30', 0.2], [0.95, 0.84, 0.45, '30,130,255', 0.2]].forEach(function (N) {
        var rg = g.createRadialGradient(N[0] * W, N[1] * H, 0, N[0] * W, N[1] * H, N[2] * Math.max(W, H)); rg.addColorStop(0, 'rgba(' + N[3] + ',' + N[4] * k + ')'); rg.addColorStop(1, 'rgba(' + N[3] + ',0)'); g.fillStyle = rg; g.fillRect(0, 0, W, H); });
      /* Sterne */
      for (var st = 0; st < 60; st++) { var sx = ((st * 0.618) % 1) * W, sy = ((st * 0.377) % 1) * H * 0.7, tw = 0.4 + 0.6 * Math.abs(Math.sin(t * 2 + st)); g.fillStyle = 'rgba(230,220,255,' + 0.5 * tw * k + ')'; g.fillRect(sx, sy, 1.2, 1.2); }
      /* Flammenbänder: steigen an beiden Seiten auf und schwingen */
      [-1, 1].forEach(function (sd) {
        for (var j = 0; j < 7; j++) {
          var sw = Math.sin(t * (0.9 + j * 0.13) + j * 1.7) * 18, bx = W * (0.5 + sd * (0.06 + j * 0.055)), ex = W * (0.5 + sd * (0.2 + j * 0.035)) + sw, ey = H * (0.2 + j * 0.045);
          var fg = g.createLinearGradient(0, H, 0, ey); var col = sd < 0 ? (j % 3 ? '255,130,50' : '255,80,140') : (j % 3 ? '60,160,255' : '150,110,255');
          fg.addColorStop(0, 'rgba(' + col + ',0)'); fg.addColorStop(0.35, 'rgba(' + col + ',' + 0.9 * k + ')'); fg.addColorStop(1, 'rgba(' + col + ',0)');
          g.strokeStyle = fg; g.lineWidth = 1 + (j % 3) * 2.2; g.beginPath(); g.moveTo(bx, H * 0.98);
          g.bezierCurveTo(bx + sd * W * 0.5 + sw, H * (0.86 - j * 0.02), ex + sd * W * 0.42 - sw, H * 0.42, ex, ey); g.stroke();
          g.lineWidth = 10; g.globalAlpha = 0.22; g.stroke(); g.lineWidth = 22; g.globalAlpha = 0.08; g.stroke(); g.globalAlpha = 1;
        }
      });
      /* Bogen: mehrere Striche, außen breit und schwach, innen schmal und hell */
      var R = mk.width * 1.12, ry = R * 0.44, rot = -0.3, sweep = 1.85 * Math.PI * k;
      var gr = g.createLinearGradient(cx - R, 0, cx + R, 0); gr.addColorStop(0, 'rgba(255,150,60,1)'); gr.addColorStop(0.45, 'rgba(180,110,255,1)'); gr.addColorStop(1, 'rgba(70,180,255,1)');
      [[34, 0.07], [18, 0.14], [9, 0.3], [4, 0.7], [1.6, 1]].forEach(function (L) {
        g.strokeStyle = gr; g.globalAlpha = L[1]; g.lineWidth = L[0]; g.beginPath();
        g.ellipse(cx, cy, R, ry, rot, Math.PI * 0.78 + Math.sin(t * 0.8) * 0.03, Math.PI * 0.78 + sweep); g.stroke();
      });
      /* zweiter, kleinerer Bogen */
      g.globalAlpha = 0.5 * k; g.lineWidth = 1.4; g.beginPath(); g.ellipse(cx, cy + 6, R * 0.82, ry * 0.7, rot - 0.1, Math.PI * 1.9, Math.PI * 1.9 + 1.2 * Math.PI * k); g.stroke();
      g.globalAlpha = 1;
      /* leuchtende Klaviatur unten mit Spiegelung */
      if (S.loading) {
        /* beim Laden fallen leuchtende Glasnoten mit Namen von oben herab */
        var NN = [['E', 0.1, 0, '255,150,60'], ['C', 0.85, 0.35, '70,170,255'], ['E', 0.7, 0.6, '170,110,255'], ['G', 0.25, 0.75, '255,120,80'], ['A', 0.55, 0.15, '90,190,255']];
        g.font = '700 11px Outfit, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle';
        NN.forEach(function (q) { var ph = (t * 0.35 + q[2]) % 1, x = q[1] * W, y = -60 + ph * H * 0.42, a = Math.min(1, ph * 6) * (1 - Math.max(0, ph - 0.8) * 5), nh = 46, nw = 16;
          var tg = g.createLinearGradient(0, y - 110, 0, y); tg.addColorStop(0, 'rgba(' + q[3] + ',0)'); tg.addColorStop(1, 'rgba(' + q[3] + ',' + 0.35 * a + ')'); g.fillStyle = tg; g.fillRect(x - 1.5, y - 110, 3, 110 - nh);
          g.shadowColor = 'rgba(' + q[3] + ',1)'; g.shadowBlur = 14; g.fillStyle = 'rgba(' + q[3] + ',' + 0.85 * a + ')'; g.beginPath(); g.roundRect ? g.roundRect(x - nw / 2, y - nh, nw, nh, 5) : g.rect(x - nw / 2, y - nh, nw, nh); g.fill(); g.shadowBlur = 0;
          g.fillStyle = 'rgba(255,255,255,' + 0.9 * a + ')'; g.fillRect(x - 1, y - nh + 4, 2, nh - 18); g.fillStyle = 'rgba(20,12,30,' + a + ')'; g.fillText(q[0], x, y - 8); });
        g.globalCompositeOperation = 'source-over'; return;
      }
      var kt = H * 0.86, kh = H * 0.075, n = 22, kw = W / n * 1.02, x0 = (W - kw * n) / 2;
      [[0.3, '255,130,50'], [0.5, '190,120,255'], [0.7, '60,160,255']].forEach(function (Q) { var rg2 = g.createRadialGradient(Q[0] * W, kt, 0, Q[0] * W, kt, W * 0.32); rg2.addColorStop(0, 'rgba(' + Q[1] + ',' + 0.55 * k + ')'); rg2.addColorStop(1, 'rgba(' + Q[1] + ',0)'); g.fillStyle = rg2; g.fillRect(0, kt - W * 0.32, W, W * 0.64); });
      g.globalCompositeOperation = 'source-over';
      for (var q = 0; q < n; q++) { var kg = g.createLinearGradient(0, kt, 0, kt + kh); kg.addColorStop(0, 'rgba(244,241,236,' + 0.9 * k + ')'); kg.addColorStop(1, 'rgba(160,150,190,' + 0.7 * k + ')'); g.fillStyle = kg; g.fillRect(x0 + q * kw + 0.7, kt, kw - 1.4, kh); }
      var BL = [1, 1, 0, 1, 1, 1, 0]; g.fillStyle = 'rgba(10,8,18,' + k + ')';
      for (q = 0; q < n - 1; q++) if (BL[q % 7]) g.fillRect(x0 + (q + 1) * kw - kw * 0.3, kt, kw * 0.6, kh * 0.6);
      var rf = g.createLinearGradient(0, kt + kh, 0, H); rf.addColorStop(0, 'rgba(200,170,255,' + 0.22 * k + ')'); rf.addColorStop(1, 'rgba(8,7,14,0)'); g.fillStyle = rf; g.fillRect(0, kt + kh, W, H - kt - kh);
      g.globalCompositeOperation = 'lighter';
      var ln = g.createLinearGradient(0, 0, W, 0); ln.addColorStop(0, 'rgba(255,150,60,' + k + ')'); ln.addColorStop(0.5, 'rgba(200,150,255,' + k + ')'); ln.addColorStop(1, 'rgba(70,180,255,' + k + ')'); g.fillStyle = ln; g.fillRect(0, kt - 1.5, W, 3);
      /* Tasten nehmen das Licht auf: links warm, rechts kalt */
      var kl = g.createLinearGradient(0, 0, W, 0); kl.addColorStop(0, 'rgba(255,120,40,' + 0.45 * k + ')'); kl.addColorStop(0.5, 'rgba(150,100,255,' + 0.15 * k + ')'); kl.addColorStop(1, 'rgba(50,150,255,' + 0.45 * k + ')'); g.fillStyle = kl; g.fillRect(0, kt, W, kh * 1.6);
      /* aufsteigende Funken */
      P.forEach(function (p) { var y = (p.y - ((t * p.v + p.o) % 1)) * H, x = p.x * W + Math.sin(t * 1.3 + p.o) * 8, a = Math.max(0, Math.min(1, (y / H - 0.3) * 2)) * k;
        g.fillStyle = p.h < 0.5 ? 'rgba(255,170,90,' + a + ')' : 'rgba(150,200,255,' + a + ')'; g.fillRect(x, y, p.s, p.s); });
      g.globalCompositeOperation = 'source-over';
    }
    return { g: function (x) { g = x; }, size: function (w, h, dp) { W = w; H = h; dpr = dp; }, step: function (dt) { tt += dt; draw(tt); } };
  };
  /* Funken und Glühwürmchen über den Einführungsseiten (vorher FX in ktscene.js) */
  PR.onb = function (S) {
    var g = null, W = 1, H = 1, dpr = 1, kind = S.kind || 0, Pt = [], s0 = 5, tt = 0;
    function R() { s0 = (s0 * 16807) % 2147483647; return (s0 - 1) / 2147483646; }
    var n = kind === 0 ? 46 : 26; for (var i = 0; i < n; i++) Pt.push({ x: R(), y: R(), v: 0.015 + R() * 0.04, s: 0.8 + R() * 1.8, h: R(), o: R() * 6 });
    function draw(t) {
      g.setTransform(dpr, 0, 0, dpr, 0, 0); g.clearRect(0, 0, W, H); g.globalCompositeOperation = 'lighter';
      Pt.forEach(function (p) { var y = ((p.y - t * p.v) % 1 + 1) % 1 * H, x = p.x * W + Math.sin(t * 0.8 + p.o) * 10, a = (0.35 + 0.65 * Math.abs(Math.sin(t * 1.5 + p.o))) * Math.min(1, y / (H * 0.2));
        var c = kind === 0 ? (p.h < 0.5 ? '255,170,90' : '120,190,255') : (p.h < 0.6 ? '200,160,255' : '255,200,140');
        var gr = g.createRadialGradient(x, y, 0, x, y, p.s * 3); gr.addColorStop(0, 'rgba(' + c + ',' + a + ')'); gr.addColorStop(1, 'rgba(' + c + ',0)'); g.fillStyle = gr; g.fillRect(x - p.s * 3, y - p.s * 3, p.s * 6, p.s * 6); });
      if (kind === 0) {   /* weiche Lichtschleier über den Noten */
        for (var k = 0; k < 3; k++) { var xx = W * (0.25 + k * 0.25) + Math.sin(t * 0.7 + k) * 18, vg = g.createLinearGradient(0, H * 0.12, 0, H * 0.55); var cc = k === 0 ? '255,140,60' : k === 1 ? '180,120,255' : '80,170,255';
          vg.addColorStop(0, 'rgba(' + cc + ',0)'); vg.addColorStop(0.6, 'rgba(' + cc + ',' + (0.055 + 0.03 * Math.sin(t * 1.3 + k)) + ')'); vg.addColorStop(1, 'rgba(' + cc + ',0)'); g.fillStyle = vg; g.beginPath(); g.ellipse(xx, H * 0.34, W * 0.08, H * 0.22, Math.sin(t * 0.5 + k) * 0.15, 0, 7); g.fill(); } }
      g.globalCompositeOperation = 'source-over';
    }
    return { g: function (x) { g = x; }, size: function (w, h, dp) { W = w; H = h; dpr = dp; }, step: function (dt) { tt += dt; draw(tt); } };
  };
  /* Demo-Klavier auf der Startseite beim ersten Start (vorher drawDemo in app.js, Zeichencode gleich) */
  PR.demo = function (S) {
    var g = null, W = 1, H = 1, dpr = 1, tt = 0, BLACK = [0, 0, 0];
    function mixc(a, b, t) { return [Math.round(a[0] + (b[0] - a[0]) * t), Math.round(a[1] + (b[1] - a[1]) * t), Math.round(a[2] + (b[2] - a[2]) * t)]; }
    function rgba(c, a) { return 'rgba(' + c[0] + ',' + c[1] + ',' + c[2] + ',' + a + ')'; }
    function rrect(c, x, y, w, h, r) {
      r = Math.min(r, w / 2, h / 2); c.beginPath(); c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r);
      c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath();
    }
    function draw(t) {
      var N = S.N, COLS = S.C, wl = S.wl, isBlack = S.isBlack, DEMO_LEN = S.LEN;
      g.setTransform(dpr, 0, 0, dpr, 0, 0);
  var lo = 36, hi = 84, w0 = wl[lo], nW = wl[hi] - w0 + 1, kw = W / nW, keyH = Math.min(H * 0.3, kw * 5.2), keyTop = H - keyH, fall = 2.4;
  var bg = g.createLinearGradient(0, 0, 0, keyTop); bg.addColorStop(0, '#0C0A16'); bg.addColorStop(1, '#1A1428'); g.fillStyle = bg; g.fillRect(0, 0, W, H);
  var X = function (m) { return (wl[m] - w0) * kw; }, Wd = function (m) { return (isBlack[m] ? 0.58 : 1) * kw; };
  var act = {};
  N.forEach(function (n) {
    [0, DEMO_LEN].forEach(function (off) {
      var s = n.s + off - t, e = n.e + off - t; if (s > fall || e < 0) return;
      if (s <= 0 && e >= 0) act[n.p] = n.h;
      var y1 = keyTop - Math.max(0, s) / fall * keyTop, y0 = keyTop - e / fall * keyTop, col = COLS[n.h].rgb, x = X(n.p) + 1.5, w = Wd(n.p) - 3;
      /* Glas-Noten wie im Spiel: helle Mitte, dunklere Kanten, Lichtstreifen */
      var C = COLS[n.h], blk = isBlack[n.p], c1 = blk ? mixc(C.rgb, BLACK, 0.28) : C.light, c2 = blk ? mixc(C.rgb, BLACK, 0.42) : C.rgb, c3 = blk ? mixc(C.rgb, BLACK, 0.55) : C.mid;
      var gg = g.createLinearGradient(x, 0, x + w, 0); gg.addColorStop(0, rgba(c2, 1)); gg.addColorStop(0.46, rgba(mixc(c1, [255, 255, 255], blk ? 0.08 : 0.32), 1)); gg.addColorStop(1, rgba(c3, 1));
      var yy0 = Math.max(0, y0), hh = Math.max(6, y1 - yy0);
      g.fillStyle = gg; rrect(g, x, yy0, w, hh, Math.min(5, w * 0.35)); g.fill();
      g.lineWidth = 1; g.strokeStyle = 'rgba(255,255,255,.45)'; g.stroke();
      if (hh > 12) { g.fillStyle = 'rgba(255,255,255,' + (blk ? 0.16 : 0.38) + ')'; rrect(g, x + w * 0.24, yy0 + 3, Math.max(1.2, w * 0.14), hh * 0.55, 1); g.fill(); }
    });
  });
  var fz = 2, lg0 = g.createLinearGradient(0, 0, W, 0); lg0.addColorStop(0, '#FFAC52'); lg0.addColorStop(0.5, '#A478FF'); lg0.addColorStop(1, '#43BAFF'); g.fillStyle = lg0; g.fillRect(0, keyTop - fz, W, fz);
  for (var m = lo; m <= hi; m++) { if (isBlack[m]) continue; var kg = g.createLinearGradient(0, keyTop, 0, keyTop + keyH); kg.addColorStop(0, act[m] ? rgba(COLS[act[m]].rgb, 1) : '#F4F1EC'); kg.addColorStop(1, act[m] ? rgba(mixc(COLS[act[m]].rgb, BLACK, 0.3), 1) : '#D9D4CC'); g.fillStyle = kg; g.fillRect(X(m) + 0.6, keyTop, kw - 1.2, keyH); }
  for (m = lo; m <= hi; m++) { if (!isBlack[m]) continue; g.fillStyle = act[m] ? rgba(mixc(COLS[act[m]].rgb, BLACK, 0.25), 1) : '#0E0C16'; g.fillRect(X(m), keyTop, Wd(m), keyH * 0.62); g.fillStyle = 'rgba(255,255,255,.08)'; g.fillRect(X(m) + 1, keyTop, Wd(m) - 2, 2); }
  g.globalCompositeOperation = 'lighter';
  Object.keys(act).forEach(function (p) { var cx2 = X(+p) + Wd(+p) / 2, r = kw * 2.2, rg = g.createRadialGradient(cx2, keyTop, 0, cx2, keyTop, r); rg.addColorStop(0, rgba(COLS[act[p]].rgb, 0.55)); rg.addColorStop(1, rgba(COLS[act[p]].rgb, 0)); g.fillStyle = rg; g.fillRect(cx2 - r, keyTop - r, r * 2, r * 1.5); });
  g.globalCompositeOperation = 'source-over';
    }
    return { g: function (x) { g = x; }, size: function (w, h, dp) { W = w; H = h; dpr = dp; }, step: function (dt) { tt = (tt + dt) % S.LEN; draw(tt); } };
  };
  G.KTFXP = PR;
})(self);
/* Seite: KTFX.make(canvas, Programm, Zustand, {full}) gibt { start, stop, set, resize } zurück.
   Mit OffscreenCanvas und Worker zeichnet ktfxw.js nebenher, sonst die Seite selbst mit denselben Programmen. */
(function (G) {
  'use strict';
  if (typeof window === 'undefined' || !G.document) return;
  var W0 = null, seq = 0, off = /[?&]fxw=0/.test(location.search);
  function wk() {
    if (W0 !== null) return W0;
    W0 = false;
    try {
      if (!off && G.OffscreenCanvas && G.Worker && HTMLCanvasElement.prototype.transferControlToOffscreen) {
        W0 = new Worker('ktfxw.js');
        W0.onerror = function () { KTFX.err = 'Rechenstrang Fehler'; };
        W0.onmessage = function (e) { if (e.data && e.data.err) KTFX.err = e.data.err; if (e.data && e.data.st) KTFX.st = e.data.st; };   /* Paket B Teil 2: Bildabstände des Rechenstrangs */
      }
    } catch (e) { W0 = false; }
    return W0;
  }
  function dims(cv, o) {
    var dp = Math.min(o && o.dpr || 2, G.devicePixelRatio || 1);
    if (o && o.full) return [G.innerWidth, G.innerHeight, dp];
    var r = cv.getBoundingClientRect(); return [Math.max(1, r.width), Math.max(1, r.height), dp];
  }
  function make(cv, kind, S, o) {
    S = S || {}; o = o || {};
    var RM = G.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches, w = wk(), id = ++seq, sent = false, on = false, last = '';
    if (w) {
      var h = {
        start: function () {
          if (on) return; var d = dims(cv, o);
          on = true; var key = d.join('x');
          if (!sent) { var oc = cv.transferControlToOffscreen(); sent = true; last = key; w.postMessage({ id: id, kind: kind, cv: oc, S: S, d: d, rm: RM, cap: kind === 'load' }, [oc]); }
          else { if (key !== last) { last = key; w.postMessage({ id: id, d: d }); } w.postMessage({ id: id, run: true }); }
        },
        stop: function () { if (!on) return; on = false; w.postMessage({ id: id, run: false }); },
        set: function (x) { for (var k in x) S[k] = x[k]; if (sent) w.postMessage({ id: id, S: x }); },
        resize: function () { if (!sent) return; var d = dims(cv, o), key = d.join('x'); if (key !== last && d[0] > 1) { last = key; w.postMessage({ id: id, d: d }); } },
        worker: true
      };
      return h;
    }
    /* Seite */
    var pr = KTFXP[kind](S), g = cv.getContext('2d'), raf = 0, lt = 0;
    function size() { var d = dims(cv, o); cv.width = Math.round(d[0] * d[2]); cv.height = Math.round(d[1] * d[2]); pr.size(d[0], d[1], d[2]); }
    pr.g(g);
    function loop(ts) { if (!on) return; var dt = lt ? (ts - lt) / 1000 : 0.016; lt = ts; if (kind === 'load') dt = Math.min(0.05, dt); if (!document.hidden) pr.step(dt); raf = requestAnimationFrame(loop); }
    return {
      start: function () { if (on) return; size(); if (RM) { if (kind === 'load') for (var i = 0; i < 90; i++) pr.step(1 / 30); return; } on = true; lt = 0; raf = requestAnimationFrame(loop); },
      stop: function () { on = false; cancelAnimationFrame(raf); },
      set: function (x) { for (var k in x) S[k] = x[k]; },
      resize: size,
      worker: false
    };
  }
  G.KTFX = { make: make, err: '', worker: function () { return !!wk(); } };
})(self);
