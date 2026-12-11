/* Themen: jedes Lied bekommt eine Stimmung mit eigenem Farbpaar für linke und rechte Hand.
   Diese Datei hat nur Daten und Rechnungen, sie zeichnet nichts. Läuft im Browser und in Node (für Tests). */
(function (root) {
  'use strict';

  /* L, R: Handfarben (Noten, Tastenfärbung, Randlicht, Funken, Tabs). bg: Grundfarbe der Bühne.
     sp: Sonderfarbe nur für Licht und Umgebung, nie für Noten. ui: Leuchtfarbe der Bedienung. */
  var THEMES = {
    mondnacht: { name: 'Mondnacht', L: '#F86A38', R: '#3270FF', bg: '#1A1530', sp: '#E8E4FF', ui: '#A46BFF' },   /* Runde 28 (Prüfer r34, selbst gemessen: Referenz Thema 6 und 7 Blau #0F52BD bis #2E5FB9, Orange #CB5C35 bis #CD613E Farbton 16; App Blau #4460A0 blass, Orange Farbton 21): satteres Blau, röteres Orange */
    glut:      { name: 'Glut',      L: '#F7923A', R: '#FA4690', bg: '#1C0B0C', sp: '#FFD23F', ui: '#FF5468' },
    teich:     { name: 'Teich',     L: '#B48CFF', R: '#A2EE88', bg: '#121A1E', sp: '#3CE0C0', ui: '#A98BFF' },   /* Runde 28 (Prüfer r34, selbst gemessen: Referenz Thema 4 Grün Farbton 105 bis 112, App 139 bis 145 mintig): R gelbgrün #A2EE88 statt #7CF0A0 */
    kristall:  { name: 'Kristall',  L: '#FC843C', R: '#4F7CFF', bg: '#0E0C1F', sp: '#B06CFF', ui: '#A46BFF' },
    klassik:   { name: 'Klassik',   L: '#FFA04C', R: '#5DB9FF', bg: '#120E1F', sp: null,      ui: '#A46BFF' }
  };
  var ORDER = ['mondnacht', 'glut', 'teich', 'kristall', 'klassik'];
  var DEFAULT = 'klassik';

  function rgb(hex) {
    var h = String(hex).replace('#', '');
    if (h.length === 3) h = h[0] + h[0] + h[1] + h[1] + h[2] + h[2];
    var n = parseInt(h, 16);
    return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
  }
  function hsl(c) {
    var r = c[0] / 255, g = c[1] / 255, b = c[2] / 255, mx = Math.max(r, g, b), mn = Math.min(r, g, b), l = (mx + mn) / 2, d = mx - mn, h = 0, s = 0;
    if (d > 1e-6) {
      s = d / (1 - Math.abs(2 * l - 1));
      if (mx === r) h = ((g - b) / d) % 6; else if (mx === g) h = (b - r) / d + 2; else h = (r - g) / d + 4;
      h *= 60; if (h < 0) h += 360;
    }
    return [h, s, l];
  }
  function hueDist(a, b) { var d = Math.abs(a - b) % 360; return d > 180 ? 360 - d : d; }
  function lum(c) {
    var f = function (v) { v /= 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); };
    return 0.2126 * f(c[0]) + 0.7152 * f(c[1]) + 0.0722 * f(c[2]);
  }
  function contrast(a, b) { var x = lum(a), y = lum(b); return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05); }
  function mix(a, b, t) { return [0, 1, 2].map(function (i) { return Math.round(a[i] + (b[i] - a[i]) * t); }); }

  /* Farbstufen, wie die Bühne sie braucht: hell für Noten auf weißen Tasten, dunkel für Schrift und schwarze Tasten */
  function shades(hex) {
    var c = rgb(hex);
    return { rgb: c, light: mix(c, [255, 255, 255], 0.55), dark: mix(c, [0, 0, 0], 0.45), mid: mix(c, [0, 0, 0], 0.2) };
  }

  /* Regeln aus dem Masterprompt, Teil 11.2. Gibt eine Liste von Problemen zurück, leer heißt: in Ordnung. */
  function check(key) {
    var t = THEMES[key], out = [];
    if (!t) return ['unbekanntes Thema ' + key];
    var L = rgb(t.L), R = rgb(t.R), hL = hsl(L), hR = hsl(R);
    var dh = hueDist(hL[0], hR[0]), dl = Math.abs(lum(L) - lum(R));
    if (dh < 45) out.push(t.name + ': Handfarben nur ' + dh.toFixed(0) + ' Grad auseinander (mindestens 45)');
    /* liegen die Farbtöne nur 45 bis 90 Grad auseinander, muss zusätzlich die Helligkeit deutlich verschieden sein */
    if (dh < 90 && dl < 0.08) out.push(t.name + ': Handfarben nah im Farbton und fast gleich hell (' + dl.toFixed(3) + ')');
    [['links', t.L], ['rechts', t.R]].forEach(function (p) {
      var s = shades(p[1]);
      /* Notenname auf weißer Taste: dunkle Schrift auf heller Note */
      var cW = contrast(mix(s.dark, [0, 0, 0], 0.25), s.light);
      if (cW < 4.5) out.push(t.name + ' ' + p[0] + ': Notenname auf heller Note schlecht lesbar (' + cW.toFixed(1) + ':1)');
      /* Notenname auf schwarzer Taste: weiße Schrift auf dunkler Note (große, fette Schrift: 3:1 reicht) */
      var cB = contrast([255, 255, 255], mix(s.rgb, [0, 0, 0], 0.42));
      if (cB < 3) out.push(t.name + ' ' + p[0] + ': Notenname auf dunkler Note schlecht lesbar (' + cB.toFixed(1) + ':1)');
      /* Note muss sich vom Bühnenhintergrund abheben */
      var cBg = contrast(s.rgb, rgb(t.bg));
      if (cBg < 3) out.push(t.name + ' ' + p[0] + ': Note hebt sich kaum vom Hintergrund ab (' + cBg.toFixed(1) + ':1)');
    });
    /* Die Sonderfarbe darf einer Handfarbe ähneln (Glut: goldene Funken), sie kommt nie auf Noten */
    return out;
  }

  /* Thema aus einem Vorschaubild wählen: die kräftigen Farben des Bildes zählen, nach Farbton sortiert.
     data: RGBA-Bytes (wie ImageData.data). Wenig Farbe im Bild: Klassik. */
  function pick(data) {
    var bins = { glut: 0, teich: 0, kristall: 0, mondnacht: 0 }, tot = 0, col = 0;
    for (var i = 0; i + 3 < data.length; i += 16) {
      var c = [data[i], data[i + 1], data[i + 2]], h = hsl(c), v = Math.max(c[0], c[1], c[2]) / 255, w = h[1] * v;
      tot++;
      if (h[1] < 0.35 || v < 0.25) continue;
      col++;
      var hu = h[0];
      if (hu < 45 || hu >= 330) bins.glut += w;
      else if (hu < 195) bins.teich += w;
      else if (hu < 250) bins.kristall += w;
      else bins.mondnacht += w;
    }
    if (!tot || col / tot < 0.04) return DEFAULT;
    var best = DEFAULT, bv = 0;
    Object.keys(bins).forEach(function (k) { if (bins[k] > bv) { bv = bins[k]; best = k; } });
    return best;
  }

  var api = { THEMES: THEMES, ORDER: ORDER, DEFAULT: DEFAULT, rgb: rgb, hsl: hsl, shades: shades, check: check, pick: pick, contrast: contrast, mix: mix };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  root.KTThemes = api;
})(typeof window !== 'undefined' ? window : globalThis);
