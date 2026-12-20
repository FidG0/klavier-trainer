/* Klavier Trainer, Paket A (12.12.): Rechenstrang für die Lichteffekte von Ladebildschirm, Laden, Import und Einführung.
   Bekommt die Zeichenfläche als OffscreenCanvas und zeichnet mit den Programmen aus ktfx.js, unabhängig von der Seite.
   So laufen die Effekte flüssig weiter, während die Seite die App lädt oder ein Video auswertet. */
importScripts('ktfx.js');
var J = {}, on = 0, lt = 0, raf = self.requestAnimationFrame ? self.requestAnimationFrame.bind(self) : function (f) { return setTimeout(function () { f(performance.now()); }, 16); };
/* Paket B Teil 2: eigene Bildabstände des Rechenstrangs messen und jede Sekunde melden (für den Leistungstest): zeichnet er selbst flüssig, liegt ein Ruckeln an der Seite */
var ST = { n: 0, s: 0, mx: 0, j: 0, t: 0 };
function tick(ts) {
  if (lt) { var d0 = ts - lt; if (d0 > 0 && d0 < 1000) { ST.n++; ST.s += d0; if (d0 > ST.mx) ST.mx = d0; if (d0 > 20) ST.j++; } if (ts - ST.t > 1000) { ST.t = ts; postMessage({ st: { n: ST.n, s: ST.s, mx: ST.mx, j: ST.j } }); } }
  var dt = lt ? (ts - lt) / 1000 : 0.016; lt = ts; var n = 0;
  for (var id in J) { var j = J[id]; if (!j.run) continue; n++; try { j.p.step(j.cap ? Math.min(0.05, dt) : Math.min(0.25, dt)); } catch (e) { j.run = false; postMessage({ err: String(e && e.message || e) }); } }
  if (n) raf(tick); else { on = 0; lt = 0; }
}
function go() { if (!on) { on = 1; lt = 0; raf(tick); } }
function size(j, d) { j.cv.width = Math.round(d[0] * d[2]); j.cv.height = Math.round(d[1] * d[2]); j.p.size(d[0], d[1], d[2]); }
onmessage = function (e) {
  var q = e.data, j = J[q.id];
  try {
    if (q.cv) {
      j = J[q.id] = { cv: q.cv, S: q.S || {}, cap: q.cap, run: false };
      j.p = KTFXP[q.kind](j.S); j.p.g(q.cv.getContext('2d')); size(j, q.d);
      if (q.rm) { if (q.kind === 'load') for (var i = 0; i < 90; i++) j.p.step(1 / 30); if (q.kind === 'splash') { j.rmS = j.S.rm = true; j.p.step(1.5); } return; }   /* 14.12.: Startbildschirm bei reduzierter Bewegung als ruhendes Bild */
      j.run = true; go(); return;
    }
    if (!j) return;
    if (q.S) for (var k in q.S) j.S[k] = q.S[k];
    if (q.d) size(j, q.d);
    if (j.rmS && (q.S || q.d)) j.p.step(0);
    if (q.run === true) { j.run = true; go(); } else if (q.run === false) j.run = false;
  } catch (err) { postMessage({ err: String(err && err.message || err) }); }
};
