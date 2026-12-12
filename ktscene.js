/* Klavier Trainer: gemalte Szenen für Einführung, Splash und Laden (eigener Code, keine fremden Bilder).
   Liegt ein Bild vom Nutzer vor (data-art), wird es statt der gemalten Szene gezeigt. Lichteffekte laufen darüber. */
(function () {
  'use strict';
  function rnd(seed) { var s = seed; return function () { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; }; }
  function fit(cv) { var r = cv.getBoundingClientRect(), d = Math.min(2, window.devicePixelRatio || 1); cv.width = Math.max(2, Math.round(r.width * d)); cv.height = Math.max(2, Math.round(r.height * d)); var g = cv.getContext('2d'); g.setTransform(d, 0, 0, d, 0, 0); return { g: g, W: r.width, H: r.height }; }
  function ridge(R, W, base, amp, n) { var pts = [], x = 0; pts.push([0, base]); for (var i = 1; i <= n; i++) { x = W * i / n; pts.push([x, base - amp * (0.35 + 0.65 * Math.abs(Math.sin(i * 1.7 + R() * 2.4))) * (0.6 + R() * 0.6)]); } return pts; }
  function path(g, pts, W, bottom) { g.beginPath(); g.moveTo(0, bottom); pts.forEach(function (p, i) { if (i === 0) g.lineTo(p[0], p[1]); else { var q = pts[i - 1]; g.quadraticCurveTo(q[0] + (p[0] - q[0]) * 0.5, Math.min(q[1], p[1]) - 6, p[0], p[1]); } }); g.lineTo(W, bottom); g.closePath(); }
  function blossom(g, R, x0, y0, sc, flip) {
    g.save(); g.translate(x0, y0); g.scale(flip ? -sc : sc, sc);
    g.strokeStyle = 'rgba(30,12,30,.95)'; g.lineCap = 'round';
    var br = [[0, 0, 120, 40, 4.5], [60, 20, 110, 80, 2.6], [90, 30, 160, 10, 2.2], [40, 12, 70, 70, 2]];
    br.forEach(function (b) { g.lineWidth = b[4]; g.beginPath(); g.moveTo(b[0], b[1]); g.quadraticCurveTo((b[0] + b[2]) / 2, b[1] - 18, b[2], b[3]); g.stroke(); });
    for (var i = 0; i < 70; i++) { var t = R(), b2 = br[Math.floor(R() * br.length)], x = b2[0] + (b2[2] - b2[0]) * t + (R() - 0.5) * 22, y = b2[1] + (b2[3] - b2[1]) * t + (R() - 0.5) * 20 - 6, r = 2.2 + R() * 3.6;
      var gr = g.createRadialGradient(x, y, 0, x, y, r * 2.2); gr.addColorStop(0, 'rgba(255,190,225,.95)'); gr.addColorStop(0.45, 'rgba(240,120,190,.75)'); gr.addColorStop(1, 'rgba(200,80,180,0)'); g.fillStyle = gr; g.beginPath(); g.arc(x, y, r * 2.2, 0, 7); g.fill(); }
    g.restore();
  }
  /* Nachtlandschaft: Himmel, Sterne, Mond, Bergketten mit Randlicht, See mit Spiegelung, Kirschblüten */
  function paintLand(cv, kind) {
    var F = fit(cv), g = F.g, W = F.W, H = F.H, R = rnd(kind === 'mond' ? 11 : 7);
    var hz = kind === 'mond' ? H * 0.72 : H * 0.66;   /* Horizont */
    var sky = g.createLinearGradient(0, 0, 0, hz); sky.addColorStop(0, '#07060f'); sky.addColorStop(0.45, '#1a1040'); sky.addColorStop(0.85, '#3b1f78'); sky.addColorStop(1, '#5a2fa0');
    g.fillStyle = sky; g.fillRect(0, 0, W, H);
    var neb = g.createRadialGradient(W * 0.5, hz * 0.75, 0, W * 0.5, hz * 0.75, W * 0.8); neb.addColorStop(0, 'rgba(190,110,255,.35)'); neb.addColorStop(1, 'rgba(120,60,220,0)'); g.fillStyle = neb; g.fillRect(0, 0, W, hz);
    for (var i = 0; i < 180; i++) { var x = R() * W, y = R() * hz * 0.85, a = 0.2 + R() * 0.8, r = R() < 0.06 ? 1.4 : 0.7; g.fillStyle = 'rgba(235,225,255,' + a + ')'; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); }
    var mx = kind === 'mond' ? W * 0.8 : W * 0.72, my = kind === 'mond' ? hz * 0.22 : hz * 0.3, mr = kind === 'mond' ? W * 0.11 : W * 0.06;
    var halo = g.createRadialGradient(mx, my, mr * 0.8, mx, my, mr * 4); halo.addColorStop(0, 'rgba(220,210,255,.45)'); halo.addColorStop(1, 'rgba(160,120,255,0)'); g.fillStyle = halo; g.fillRect(mx - mr * 4, my - mr * 4, mr * 8, mr * 8);
    var mg = g.createRadialGradient(mx - mr * 0.3, my - mr * 0.3, mr * 0.1, mx, my, mr); mg.addColorStop(0, '#ffffff'); mg.addColorStop(0.7, '#e2dcf2'); mg.addColorStop(1, '#bfb4dc'); g.fillStyle = mg; g.beginPath(); g.arc(mx, my, mr, 0, 7); g.fill();
    g.fillStyle = 'rgba(150,140,180,.35)'; [[-0.3, -0.2, 0.22], [0.25, 0.1, 0.16], [-0.05, 0.35, 0.12], [0.35, -0.35, 0.1]].forEach(function (c) { g.beginPath(); g.arc(mx + c[0] * mr, my + c[1] * mr, c[2] * mr, 0, 7); g.fill(); });
    var layers = [[hz - H * 0.02, H * 0.2, '#2a1658', '#4a2a8c', 7], [hz + H * 0.005, H * 0.13, '#1a0e3a', '#3a2070', 9], [hz + H * 0.02, H * 0.07, '#0f0824', '#28154e', 12]];
    var ridges = layers.map(function (L) { return ridge(R, W, L[0], L[1], L[4]); });
    layers.forEach(function (L, k) { path(g, ridges[k], W, hz + 4); var lg = g.createLinearGradient(0, L[0] - L[1], 0, hz); lg.addColorStop(0, L[3]); lg.addColorStop(1, L[2]); g.fillStyle = lg; g.fill();
      g.strokeStyle = 'rgba(200,160,255,' + (0.5 - k * 0.12) + ')'; g.lineWidth = 1.2; g.stroke(); });
    /* See: Spiegelung der Berge, dunkler, mit Glanzlinien */
    g.save(); g.beginPath(); g.rect(0, hz, W, H - hz); g.clip();
    g.translate(0, hz * 2); g.scale(1, -1); g.globalAlpha = 0.45;
    g.drawImage(cv, 0, (hz - hz) , cv.width, hz * (cv.width / W), 0, 0, W, hz);
    g.restore();
    var wg = g.createLinearGradient(0, hz, 0, H); wg.addColorStop(0, 'rgba(40,20,90,.45)'); wg.addColorStop(0.6, 'rgba(8,7,14,.85)'); wg.addColorStop(1, '#08070E'); g.fillStyle = wg; g.fillRect(0, hz, W, H - hz);
    for (i = 0; i < 40; i++) { var ly = hz + 4 + Math.pow(R(), 1.6) * (H - hz) * 0.5, lw = 10 + R() * 60, lx = mx - lw / 2 + (R() - 0.5) * 40; g.fillStyle = 'rgba(220,200,255,' + (0.15 + R() * 0.25) * (1 - (ly - hz) / (H - hz)) + ')'; g.fillRect(lx, ly, lw, 1); }
    g.strokeStyle = 'rgba(210,170,255,.55)'; g.lineWidth = 1; g.beginPath(); g.moveTo(0, hz + 0.5); g.lineTo(W, hz + 0.5); g.stroke();
    if (kind === 'mond') blossom(g, R, -W * 0.02, H * 0.04, W / 560, false); else blossom(g, R, W * 1.02, H * 0.05, W / 420, true);
    if (kind === 'see') blossom(g, R, -W * 0.02, H * 0.42, W / 620, false);
  }
  /* Lichteffekte über jeder Szene: Funken und Glühwürmchen steigen, langsam, stumm */
  function FX(cv, kind) {
    var on = false, raf = 0, P = [], R = rnd(5), F = null, t0 = 0;
    function init() { F = fit(cv); P = []; var n = kind === 0 ? 46 : 26; for (var i = 0; i < n; i++) P.push({ x: R(), y: R(), v: 0.015 + R() * 0.04, s: 0.8 + R() * 1.8, h: R(), o: R() * 6 }); }
    function frame(ts) {
      if (!on) return; var t = (ts - t0) / 1000, g = F.g, W = F.W, H = F.H; g.clearRect(0, 0, W, H); g.globalCompositeOperation = 'lighter';
      P.forEach(function (p) { var y = ((p.y - t * p.v) % 1 + 1) % 1 * H, x = p.x * W + Math.sin(t * 0.8 + p.o) * 10, a = (0.35 + 0.65 * Math.abs(Math.sin(t * 1.5 + p.o))) * Math.min(1, y / (H * 0.2));
        var c = kind === 0 ? (p.h < 0.5 ? '255,170,90' : '120,190,255') : (p.h < 0.6 ? '200,160,255' : '255,200,140');
        var gr = g.createRadialGradient(x, y, 0, x, y, p.s * 3); gr.addColorStop(0, 'rgba(' + c + ',' + a + ')'); gr.addColorStop(1, 'rgba(' + c + ',0)'); g.fillStyle = gr; g.fillRect(x - p.s * 3, y - p.s * 3, p.s * 6, p.s * 6); });
      if (kind === 0) { /* weiche Lichtschleier über den Händen */
        for (var k = 0; k < 3; k++) { var xx = W * (0.25 + k * 0.25) + Math.sin(t * 0.7 + k) * 18, vg = g.createLinearGradient(0, H * 0.12, 0, H * 0.55); var cc = k === 0 ? '255,140,60' : k === 1 ? '180,120,255' : '80,170,255';
          vg.addColorStop(0, 'rgba(' + cc + ',0)'); vg.addColorStop(0.6, 'rgba(' + cc + ',' + (0.055 + 0.03 * Math.sin(t * 1.3 + k)) + ')'); vg.addColorStop(1, 'rgba(' + cc + ',0)'); g.fillStyle = vg; g.beginPath(); g.ellipse(xx, H * 0.34, W * 0.08, H * 0.22, Math.sin(t * 0.5 + k) * 0.15, 0, 7); g.fill(); } }   /* Runde 26 (Prüfer r32: Hände auf Einführung 1 milchig, Sättigung rechts 0,50 gegen 0,68 im Bild): Schleier über den Noten statt über den Händen, halb so stark */
      g.globalCompositeOperation = 'source-over'; raf = requestAnimationFrame(frame);
    }
    return { start: function () { if (on || (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) return; init(); on = true; t0 = performance.now(); raf = requestAnimationFrame(frame); }, stop: function () { on = false; cancelAnimationFrame(raf); } };
  }
  /* Bilder des Nutzers einsetzen, sobald sie im Ordner liegen */
  function useArt(img) {
    var src = img.getAttribute('data-art'); if (!src) return;
    var test = new Image(); test.onload = function () { img.src = src; img.hidden = false; var sc = img.parentNode; sc.classList.add('has-art'); Array.prototype.forEach.call(sc.querySelectorAll('.onb-fallback,.onb-paint'), function (e) { e.style.display = 'none'; }); };
    test.onerror = function () { img.parentNode.classList.add('no-art'); };
    test.src = src;
  }
  var painted = {};
  window.KTScene = {
    paintAll: function (root) {
      Array.prototype.forEach.call((root || document).querySelectorAll('.onb-art'), useArt);
      Array.prototype.forEach.call((root || document).querySelectorAll('.onb-paint'), function (cv) { if (cv.style.display === 'none') return; var r = cv.getBoundingClientRect(); if (!r.width) return; var key = cv.dataset.kind + r.width + 'x' + r.height; if (painted[key] === cv) return; painted[key] = cv; paintLand(cv, cv.dataset.kind); });
    },
    fx: function (cv, kind) { return window.KTFX ? KTFX.make(cv, 'onb', { kind: kind }) : FX(cv, kind); },   /* Paket A 12.12.: Funken nebenher auf eigenem Rechenstrang (ktfx.js) */
    paintLand: paintLand
  };
})();
