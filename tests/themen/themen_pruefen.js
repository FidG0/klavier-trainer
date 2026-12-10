/* Prüft alle Themen gegen die Regeln aus dem Masterprompt (Teil 11.2) und die automatische Wahl.
   Aufruf: node tests/themen/themen_pruefen.js  (aus dem Repo-Ordner) */
var T = require('../../ktthemes.js'), bad = 0;
T.ORDER.forEach(function (k) { var p = T.check(k); if (p.length) { bad++; console.log('FEHLER', p.join(' | ')); } else console.log('ok', T.THEMES[k].name); });
function img(r, g, b) { var d = new Uint8ClampedArray(4000 * 4); for (var i = 0; i < 4000; i++) { d[i * 4] = r; d[i * 4 + 1] = g; d[i * 4 + 2] = b; d[i * 4 + 3] = 255; } return d; }
[[[220, 40, 40], 'glut'], [[40, 200, 120], 'teich'], [[40, 120, 240], 'kristall'], [[150, 60, 230], 'mondnacht'], [[120, 120, 120], 'klassik']].forEach(function (c) {
  var k = T.pick(img.apply(null, c[0])); if (k !== c[1]) { bad++; console.log('FEHLER Autowahl', c[0], k, 'statt', c[1]); } else console.log('ok Autowahl', c[1]);
});
process.exit(bad ? 1 : 0);
