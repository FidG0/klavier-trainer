/* 14.12. (Masterprompt Referenzniveau, Abschnitt 2, Thread „Baue Licht und Glut um die Hände“):
   Licht- und Feuerschleier um die Spielhände, wie in den Themenbildern 3 (Glut), 5 (Kristall) und 7 (Mondnacht).
   Eigene Schicht ÜBER den fertig gezeichneten Händen, unabhängig davon, wie die Hand gezeichnet wird (Bilder, Teile A/B, gezeichnet):
   1. Schein: weicher Lichthof in der Handfarbe, der der Umrisslinie der Hand folgt (hinter der Hand, aus ihrer eigenen Form).
   2. Glut: farbiges Licht der gedrückten Taste fällt auf Kuppe und Finger (nur auf der Hand, nicht daneben).
   3. Funken: kleine Glutfunken steigen an der Kuppe auf, beim Anschlag ein kurzer Lichtpunkt an der Kontaktstelle.
   Alles in Viertelauflösung, wo es weich ist (Licht, Hof); nur die Funken in voller Auflösung.
   Schalter S.set.hfx (Standard aus bis Marvins Okay). Effektstufe: aus bei „Effekte“ aus oder Stufe 0.
   Aufruf: KTHandFX.draw(cx, o), o = { cv, dpr, y0, W, H, kw, t, lvl, theme, var, hands: [{ x, y, col }], tips: [{ x, y, col, age, held }] } (CSS-Punkte der Bühne). */
(function () {
  'use strict';
  /* Varianten (Vorschau für Marvin): A dezent, B wie die Referenz (empfohlen), C kräftig */
  var V = {
    /* 15.12. nach Blindprüfung: keine flächige Tönung mehr (Kristall: linke Hand ganz orange geflutet), Licht nur an Kuppe und Rand;
       eigener Innenrand nur in C (sonst Doppelkontur mit dem Rand der Handbilder) */
    A: { halo: 0.55, hr: 5, rim: 0, spill: 0.45, sr: 1.0, sparks: 0.6, star: 0.6, amb: 0.3, under: 0, tint: 0, veil: 0.4 },
    B: { halo: 0.9, hr: 7, rim: 0, spill: 0.7, sr: 1.15, sparks: 1, star: 1, amb: 0.6, under: 0, tint: 0, veil: 0.9 },
    /* 15.12. nach eigener Blindrunde (Schein und Schleier lesen sich als Farbwolke, alle drei Themen verloren): K = nur scharfer Lichtpunkt und Funken
       unter der echten Kuppe (Kuppen aus der Teile-Hand des Hauptthreads), sonst nichts. Standard, wenn hfx an ist. */
    K: { halo: 0, hr: 0, rim: 0, spill: 0, sr: 0, sparks: 1, star: 0, amb: 0, under: 0, tint: 0, veil: 0, pt: 1 },
    C: { halo: 1, hr: 9, rim: 0.6, spill: 0.9, sr: 1.35, sparks: 1.5, star: 1.2, amb: 1, under: 0, tint: 0, veil: 1.2 }
  };
  /* Themen: Funkenart und Farbe (Glut: Feuerfunken steigen; Kristall: Glitzer, kurze Sterne; Mondnacht: ruhige Lichtteilchen) */
  var TH = {
    glut: { kind: 'ember', veil: 1, rise: 1, hot: [255, 214, 140], amb: 1 },
    kristall: { kind: 'glint', veil: 0.45, rise: 0.45, hot: [235, 235, 255], amb: 0.7 },
    mondnacht: { kind: 'mote', veil: 0.9, rise: 0.35, hot: [225, 235, 255], amb: 0.8 },
    klassik: { kind: 'mote', veil: 0.3, rise: 0.4, hot: [255, 245, 225], amb: 0.4 }
  };
  var N = null, q = null, qx = null, g = null, gx = null, m = null, mx = null, e = null, ex = null, P = [], lastT = 0, seen = {}, dots = {};
  function mk(w, h) { var c = document.createElement('canvas'); c.width = w; c.height = h; return c; }
  function rgba(c, a) { return 'rgba(' + (c[0] | 0) + ',' + (c[1] | 0) + ',' + (c[2] | 0) + ',' + Math.max(0, Math.min(1, a)).toFixed(3) + ')'; }
  function mix(a, b, k) { return [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k, a[2] + (b[2] - a[2]) * k]; }
  /* fertiger Leuchtpunkt je Farbe (ein Bild statt Verlauf pro Funke) */
  function dot(col) {
    var k = (col[0] | 0) + ',' + (col[1] | 0) + ',' + (col[2] | 0), d = dots[k]; if (d) return d;
    d = mk(32, 32); var c = d.getContext('2d'), gr = c.createRadialGradient(16, 16, 0, 16, 16, 16);
    gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(0.18, rgba(mix(col, [255, 255, 255], 0.6), 0.95)); gr.addColorStop(0.45, rgba(col, 0.35)); gr.addColorStop(1, rgba(col, 0));
    c.fillStyle = gr; c.fillRect(0, 0, 32, 32); dots[k] = d; return d;
  }
  /* Rand und Schein zum Ärmel hin ausblenden (Referenz: Licht an Fingern und Handrücken, Ärmel dunkel) */
  function fade(o, D, y0) {
    if (o.kt == null) return;
    var a = (o.kt - y0) * D, b = (o.kb - y0 + (o.kb - o.kt) * 0.9) * D, gr = gx.createLinearGradient(0, a, 0, Math.max(a + 1, b));
    gr.addColorStop(0, 'rgba(0,0,0,1)'); gr.addColorStop(1, 'rgba(0,0,0,' + (o.fadeLo == null ? 0.2 : o.fadeLo) + ')');
    gx.globalCompositeOperation = 'destination-in'; gx.fillStyle = gr; gx.fillRect(0, 0, g.width, g.height);
  }
  /* Schleier-Muster: senkrechte weiche Streifen (Flammenzungen), oben und unten nahtlos, einmal erzeugt */
  function noise(w, h) {
    if (N && N.width === w && N.height === h) return N;
    N = mk(w, h); var c = N.getContext('2d'), rnd = 12345;
    function r() { rnd = (rnd * 16807) % 2147483647; return rnd / 2147483647; }   /* eigener Zufall: Muster immer gleich, stört Math.random nicht */
    c.fillStyle = 'rgba(0,0,0,0)'; c.clearRect(0, 0, w, h);
    for (var i = 0; i < 260; i++) {
      var x = r() * w, y = r() * h, rx = 1.5 + r() * w * 0.03, ry = h * (0.05 + r() * 0.12), a = 0.25 + r() * 0.6;
      for (var dy = -h; dy <= h; dy += h) {
        var gr = c.createRadialGradient(x, y + dy, 0, x, y + dy, ry); gr.addColorStop(0, 'rgba(255,255,255,' + a.toFixed(2) + ')'); gr.addColorStop(1, 'rgba(255,255,255,0)');
        c.save(); c.translate(x, y + dy); c.scale(rx / ry, 1); c.translate(-x, -(y + dy)); c.fillStyle = gr; c.fillRect(x - ry, y + dy - ry, ry * 2, ry * 2); c.restore();
      }
    }
    return N;
  }
  function size(cv) {
    var w = Math.max(8, Math.ceil(cv.width / 4)), h = Math.max(8, Math.ceil(cv.height / 4));
    if (!q || q.width !== w || q.height !== h) { q = mk(w, h); qx = q.getContext('2d'); g = mk(w, h); gx = g.getContext('2d'); m = mk(w, h); mx = m.getContext('2d'); e = mk(w, h); ex = e.getContext('2d'); }
  }
  function spawn(tp, n, th, s, kw) {
    for (var i = 0; i < n; i++) {
      var a = -Math.PI / 2 + (Math.random() - 0.5) * 1.9, sp = kw * (1.2 + Math.random() * 2.6);
      P.push({ x: tp.x + (Math.random() - 0.5) * kw * 0.5, y: tp.y - Math.random() * kw * 0.2, vx: Math.cos(a) * sp * 0.7, vy: Math.sin(a) * sp * th.rise, life: 0, max: 0.35 + Math.random() * 0.55, r: kw * (0.07 + Math.random() * 0.09) * s, col: Math.random() < 0.35 ? th.hot : tp.col, ph: Math.random() * 6.3 });
    }
    if (P.length > 160) P.splice(0, P.length - 160);
  }
  function draw(cx, o) {
    var cv = o.cv, v = V[o.var] || V.B, th = TH[o.theme] || TH.glut, lv = o.lvl == null ? 3 : o.lvl;
    if (!cv || !lv) return;
    var lq = lv >= 3 ? 1 : lv === 2 ? 0.8 : 0.55, dpr = o.dpr, y0 = o.y0 || 0, kw = o.kw;
    size(cv);
    var soft = v.halo > 0 || v.rim > 0 || v.spill > 0 || v.veil > 0 || v.tint > 0;   /* K braucht die Handform nicht: kein Kopieren der Ebene */
    var qw = q.width, qh = q.height, sx = qw / cv.width, D = dpr * sx;   /* CSS-Punkt -> Viertelbild */
    var dt = Math.max(0, Math.min(0.1, o.t - lastT)); if (o.t < lastT) { P.length = 0; seen = {}; } lastT = o.t;
    /* ---- Form der Hände (Viertelauflösung) ---- */
    cx.save(); cx.setTransform(1, 0, 0, 1, 0, 0);   /* Gerätepixel; immer, auch ohne weiche Teile (sonst falsche Lage und ein restore zu viel) */
    if (soft) {
    mx.globalCompositeOperation = 'copy'; mx.globalAlpha = 1; mx.drawImage(cv, 0, 0, qw, qh);   /* m: scharfe Form (nur Deckkraft zählt) */
    /* nur die Hand selbst, nicht ihr eigener schwacher Schein: Deckkraft hoch 4 (Schein 0,3 -> 0,01), danach wieder anheben (durchscheinende Hand 0,8 -> 0,8) */
    ex.globalCompositeOperation = 'copy'; ex.globalAlpha = 1; ex.drawImage(m, 0, 0); mx.globalCompositeOperation = 'destination-in'; mx.drawImage(e, 0, 0);
    ex.drawImage(m, 0, 0); mx.drawImage(e, 0, 0);
    ex.drawImage(m, 0, 0); mx.globalCompositeOperation = 'source-over'; mx.drawImage(e, 0, 0); mx.drawImage(e, 0, 0);
    qx.globalCompositeOperation = 'copy'; qx.globalAlpha = 1; qx.drawImage(m, 0, 0);
    /* Farbe je Hand: waagerechter Verlauf zwischen den Händen */
    var hs = o.hands, lg = null;
    if (hs.length > 1) { var xa = hs[0].x * D, xb = hs[1].x * D, lft = xa <= xb ? hs[0] : hs[1], rgt = xa <= xb ? hs[1] : hs[0]; lg = qx.createLinearGradient(Math.min(xa, xb), 0, Math.max(xa, xb) + 1, 0); lg.addColorStop(0.3, rgba(lft.col, 1)); lg.addColorStop(0.7, rgba(rgt.col, 1)); }
    var fill = lg || rgba(hs.length ? hs[0].col : [255, 150, 80], 1);
    qx.globalCompositeOperation = 'source-in'; qx.fillStyle = fill; qx.fillRect(0, 0, qw, qh); qx.globalCompositeOperation = 'source-over';   /* q: Form in Handfarbe */
    /* ---- 2. Glut: Licht der Taste auf Kuppe und Finger, nur wo Hand ist ---- */
    if (v.spill > 0) {
      gx.globalCompositeOperation = 'source-over'; gx.clearRect(0, 0, qw, qh);
      gx.globalCompositeOperation = 'lighter';
      o.tips.forEach(function (tp) {
        var a = (tp.held ? 0.75 : 0) + 0.6 * Math.max(0, 1 - tp.age / 0.35), x = tp.x * D, y = (tp.y - y0) * D, r = kw * v.sr * D;
        if (a <= 0.01) return;
        gx.save(); gx.translate(x, y); gx.scale(1, 1.3);   /* leicht länglich nach unten: Licht auf Kuppe und vorderem Fingerglied, nicht flächig */
        var gr = gx.createRadialGradient(0, r * 0.15, 0, 0, r * 0.15, r);
        gr.addColorStop(0, rgba(mix(tp.col, [255, 255, 255], 0.45), a)); gr.addColorStop(0.3, rgba(tp.col, a * 0.7)); gr.addColorStop(1, rgba(tp.col, 0));
        gx.fillStyle = gr; gx.fillRect(-r, -r * 0.9, r * 2, r * 2.1); gx.restore();   /* Fläche deckt den ganzen (versetzten) Kreis, sonst harte Kante unten */
      });
      /* Unterlicht: die beleuchtete Klaviatur färbt die ganze Hand von vorn (Referenz: orange/rosa Schimmer auf dem Handrücken) */
      if (v.under > 0) o.hands.forEach(function (hd) {
        var x = hd.x * D, y = (hd.y - y0) * D, r = kw * 4.2 * D, gr = gx.createRadialGradient(x, y, 0, x, y, r);
        gr.addColorStop(0, rgba(hd.col, v.under * 0.55)); gr.addColorStop(1, rgba(hd.col, 0)); gx.fillStyle = gr; gx.fillRect(x - r, y - r, r * 2, r * 2);
      });
      gx.globalCompositeOperation = 'destination-in'; gx.drawImage(m, 0, 0);
      cx.globalCompositeOperation = 'lighter'; cx.globalAlpha = Math.min(1, v.spill * lq); cx.drawImage(g, 0, 0, cv.width, cv.height);
    }
    /* ---- 1a. Lichtrand: schmales Band innen an der Umrisslinie (Form minus um ein Viertelbild geschrumpfte Form), in Handfarbe mit Weiß ---- */
    if (v.rim > 0) {
      ex.globalCompositeOperation = 'copy'; ex.globalAlpha = 1; ex.drawImage(m, 0, 0);
      ex.globalCompositeOperation = 'destination-in'; ex.drawImage(m, 1, 0); ex.drawImage(m, -1, 0); ex.drawImage(m, 0, 1); ex.drawImage(m, 0, -1);   /* geschrumpft */
      gx.globalCompositeOperation = 'copy'; gx.drawImage(q, 0, 0);
      gx.globalCompositeOperation = 'destination-out'; gx.drawImage(e, 0, 0);   /* nur der Rand */
      gx.globalCompositeOperation = 'source-atop'; gx.fillStyle = 'rgba(255,240,220,.35)'; gx.fillRect(0, 0, qw, qh);
      fade(o, D, y0);
      cx.globalCompositeOperation = 'lighter'; cx.globalAlpha = Math.min(1, v.rim * lq); cx.drawImage(g, 0, 0, cv.width, cv.height);
    }
    /* ---- 1b. Schein: weicher Lichthof außen um die Hand, aus ihrer eigenen Form ---- */
    if (v.halo > 0) {
      /* weich machen: Weichzeichner der Zeichenfläche, sonst acht versetzte Kopien (beides in Viertelauflösung) */
      gx.globalCompositeOperation = 'copy'; gx.globalAlpha = 1;
      var rr = v.hr * dpr * sx;
      if ('filter' in gx) { gx.filter = 'blur(' + rr.toFixed(1) + 'px)'; gx.drawImage(q, 0, 0); gx.filter = 'none'; }
      else { gx.drawImage(q, 0, 0); gx.globalCompositeOperation = 'source-over'; gx.globalAlpha = 0.3; for (var k = 0; k < 8; k++) gx.drawImage(q, Math.cos(k * 0.785) * rr, Math.sin(k * 0.785) * rr); gx.globalAlpha = 1; }
      fade(o, D, y0);
      gx.globalCompositeOperation = 'destination-out'; gx.drawImage(m, 0, 0);   /* nur außen: durch die (teils durchscheinende) Hand nicht hindurch */
      cx.globalCompositeOperation = 'lighter'; cx.globalAlpha = Math.min(1, v.halo * lq); cx.drawImage(g, 0, 0, cv.width, cv.height);
    }
    /* ---- 1c. Schleier: Licht steigt in Zungen von der Umrisslinie auf (Themenbild 7 Mondnacht, 3 Glut), wandert langsam nach oben ---- */
    var vs = v.veil * (th.veil || 0) * (lv >= 3 ? 1 : lv === 2 ? 0.6 : 0);
    if (vs > 0) {
      var nz = noise(qw, qh), st = qh * 0.035, ph = (o.t * qh * 0.22) % qh;
      gx.globalCompositeOperation = 'copy'; gx.globalAlpha = 1;
      if ('filter' in gx) { gx.filter = 'blur(' + (2 * dpr * sx).toFixed(1) + 'px)'; gx.drawImage(q, 0, 0); gx.filter = 'none'; } else gx.drawImage(q, 0, 0);
      gx.globalCompositeOperation = 'lighter';
      for (var k3 = 1; k3 <= 4; k3++) { gx.globalAlpha = 0.8 / k3; gx.drawImage(q, Math.sin(o.t * 2.1 + k3) * st * 0.3, -st * k3); }   /* nach oben verschmiert */
      /* Muster erst zusammensetzen: „destination-in“ löscht alles außerhalb des gezeichneten Bildes, zwei Teilbilder nacheinander ergäben nichts */
      ex.globalCompositeOperation = 'copy'; ex.globalAlpha = 1; ex.drawImage(nz, 0, ph); ex.globalCompositeOperation = 'source-over'; ex.drawImage(nz, 0, ph - qh);
      gx.globalAlpha = 1; gx.globalCompositeOperation = 'destination-in'; gx.drawImage(e, 0, 0);   /* in Zungen zerteilt (Muster steigt) */
      fade(o, D, y0);
      gx.globalCompositeOperation = 'destination-out'; gx.drawImage(m, 0, 0);   /* nur außerhalb der Hand */
      cx.globalCompositeOperation = 'lighter'; cx.globalAlpha = Math.min(1, vs * lq * (0.85 + 0.15 * Math.sin(o.t * 7.3))); cx.drawImage(g, 0, 0, cv.width, cv.height);
    }
    /* ---- 1d. Tönung: die Hand nimmt das Licht ihrer Farbe an (weiches Licht, die Hautzeichnung bleibt) ---- */
    if (v.tint > 0) {
      gx.globalCompositeOperation = 'copy'; gx.globalAlpha = 1; gx.drawImage(q, 0, 0);
      fade(o, D, y0);   /* Ärmel bleibt dunkel */
      cx.globalCompositeOperation = 'soft-light'; cx.globalAlpha = Math.min(1, v.tint * lq); cx.drawImage(g, 0, 0, cv.width, cv.height);
      cx.globalCompositeOperation = 'color'; cx.globalAlpha = Math.min(1, v.tint * 0.4 * lq); cx.drawImage(g, 0, 0, cv.width, cv.height);   /* Farbe der Hand annehmen wie in Thema 3 */
    }
    }
    cx.globalCompositeOperation = 'source-over'; cx.globalAlpha = 1;
    /* ---- 3. Funken an der Kuppe und Lichtpunkt beim Anschlag (volle Auflösung) ---- */
    var sp = v.sparks * (lv >= 3 ? 1 : lv === 2 ? 0.6 : 0.3);
    if (sp > 0) {
      o.tips.forEach(function (tp) {
        var key = tp.id;
        if (tp.age < 0.08 && !seen[key]) { seen[key] = 1; spawn(tp, Math.round(7 * sp), th, 1, kw); }
        else if (tp.held && Math.random() < dt * 5 * sp) spawn(tp, 1, th, 0.8, kw);
      });
      /* einzelne Glutteilchen steigen um die Hand auf (nur Glut, wenig) */
      if (v.amb > 0) o.hands.forEach(function (hd) { if (Math.random() < dt * 3 * v.amb * th.amb * sp) spawn({ x: hd.x + (Math.random() - 0.5) * kw * 4, y: hd.y + kw * (0.5 + Math.random() * 2), col: hd.col }, 1, th, 0.7, kw * 0.6); });
    }
    for (var k2 in seen) if (seen[k2]++ > 600) delete seen[k2];
    cx.globalCompositeOperation = 'lighter';
    for (var i = P.length - 1; i >= 0; i--) {
      var p = P[i]; p.life += dt;
      if (p.life >= p.max) { P.splice(i, 1); continue; }
      p.vy += -kw * 0.6 * th.rise * dt; p.vx *= 1 - 1.8 * dt; p.vy *= 1 - 0.9 * dt; p.x += p.vx * dt + Math.sin(p.ph + p.life * 9) * kw * 0.15 * dt; p.y += p.vy * dt;
      var f = 1 - p.life / p.max, fl = th.kind === 'glint' ? 0.5 + 0.5 * Math.sin(p.ph + p.life * 40) : 0.75 + 0.25 * Math.sin(p.ph + p.life * 25), al = f * fl, R = p.r * (th.kind === 'mote' ? 1.6 : 1) * dpr * 2.6;
      var X = p.x * dpr, Y = (p.y - y0) * dpr;
      if (v.pt > 0 && th.kind !== 'mote') {   /* K: dünne Funkenstriche wie die Funken der Bühne (runde Leuchtpunkte wirkten auf der großen Hand wie Flecken) */
        var tl = 0.035 * dpr; cx.globalAlpha = Math.min(1, al); cx.strokeStyle = rgba(mix(p.col, [255, 240, 200], 0.5), 1); cx.lineWidth = Math.max(1, dpr * 0.7);
        cx.beginPath(); cx.moveTo(X, Y); cx.lineTo(X - p.vx * tl, Y - p.vy * tl); cx.stroke();
        cx.globalAlpha = Math.min(1, al * 0.9); cx.drawImage(dot(p.col), X - dpr * 1.6, Y - dpr * 1.6, dpr * 3.2, dpr * 3.2);
      } else { cx.globalAlpha = Math.min(1, al); cx.drawImage(dot(p.col), X - R, Y - R, R * 2, R * 2); }
      if (th.kind === 'glint' && al > 0.5) { var dw2 = dot([255, 255, 255]), w2 = Math.max(1.5, R * 0.22); cx.drawImage(dw2, X - R * 1.8, Y - w2, R * 3.6, w2 * 2); cx.drawImage(dw2, X - w2, Y - R * 1.8, w2 * 2, R * 3.6); }   /* Kristall: kleiner Glitzerstern */
    }
    /* K: scharfer Lichtpunkt unter der Kuppe, solange der Finger drückt (weißer Kern, schmaler Farbring), beim Anschlag kurz größer */
    if (v.pt > 0) o.tips.forEach(function (tp) {
      var pr = tp.pr == null ? (tp.held ? 1 : 0) : tp.pr; if (pr < 0.3) return;
      var hit = Math.max(0, 1 - tp.age / 0.18), X = tp.x * dpr, Y = (tp.y - y0) * dpr, r = kw * dpr * (0.2 + 0.16 * hit) * v.pt;
      cx.globalAlpha = Math.min(1, 0.55 + 0.45 * hit) * pr; cx.drawImage(dot(tp.col), X - r * 2.2, Y - r * 1.4, r * 4.4, r * 2.8);   /* flach: liegt auf der Taste */
      cx.globalAlpha = Math.min(1, 0.8 + 0.2 * hit) * pr; cx.fillStyle = '#fff'; cx.beginPath(); cx.ellipse(X, Y, r * 0.55, r * 0.34, 0, 0, 6.2832); cx.fill();
    });
    /* Lichtpunkt beim Anschlag: kurz, klein, genau an der Kontaktstelle */
    if (v.star > 0 && !o.noStar) o.tips.forEach(   /* Teile A/B zeichnen ihren Kuppenstern selbst (Absprache mit dem Hauptthread 14.12.) */
      function (tp) {
      if (tp.age > 0.28 || tp.age < 0) return;
      var k = 1 - tp.age / 0.28, X = tp.x * dpr, Y = (tp.y - y0) * dpr, R = kw * (0.5 + 0.7 * (1 - k)) * dpr * v.star;
      cx.globalAlpha = k * 0.9; cx.drawImage(dot(tp.col), X - R, Y - R, R * 2, R * 2);
      /* zwei weiche, spitz auslaufende Lichtstriche (gestrecktes Leuchtbild statt harter Linien) */
      var L = R * 1.7, w = Math.max(2, R * 0.16), dw = dot(mix(tp.col, [255, 255, 255], 0.6));
      cx.globalAlpha = k * 0.8; cx.drawImage(dw, X - L, Y - w, L * 2, w * 2); cx.drawImage(dw, X - w, Y - L * 0.75, w * 2, L * 1.5);
    });
    if (window.__hfxdbg) o.tips.forEach(function (tp) { cx.strokeStyle = '#0f0'; cx.lineWidth = 2; cx.beginPath(); cx.arc(tp.x * dpr, (tp.y - y0) * dpr, 6, 0, 7); cx.stroke(); });
    cx.globalCompositeOperation = 'source-over'; cx.globalAlpha = 1;
    cx.restore();
  }
  function reset() { P.length = 0; seen = {}; lastT = 0; }
  window.KTHandFX = { draw: draw, reset: reset, V: V, TH: TH, P: P, _c: function () { return { N: N, g: g, q: q, m: m, e: e }; } };
})();
