/* Klavier Trainer 6.5.1: Hand-Rechenstrang. Zeichnet eine Hand mit kthand.js auf eigenen Flächen (OffscreenCanvas)
   und schickt die fertigen Bilder zurück. Die Seite setzt immer das zuletzt fertige Bild ein und bleibt dadurch flüssig,
   auch wenn eine Hand auf dem Handy länger braucht als ein Bild (Marvins Leistungstest 12.12.: Hände 191 ms je Bild) */
importScripts('kthand.js');
var C = {};
function cv(k, w, h) { var c = C[k]; if (!c || c.canvas.width !== w || c.canvas.height !== h) c = C[k] = new OffscreenCanvas(w, h).getContext('2d'); return c; }
onmessage = function (e) {
  var q = e.data;
  try {
    if (q.lores != null) KTHand.lores(q.lores);   /* 6.5.2: dieselbe Rechenart wie auf der Seite */
    var t0 = performance.now(), A = cv('A', q.w, q.h), B = cv('B', q.w, q.h), L = cv('L', q.w, q.h);
    if (!A || !B || !L) throw new Error('keine 2D-Fläche');
    A.setTransform(1, 0, 0, 1, 0, 0); A.globalCompositeOperation = 'source-over'; A.globalAlpha = 1; A.clearRect(0, 0, q.w, q.h);
    A.setTransform(q.sc, 0, 0, q.sc, -q.x0 * q.sc, -q.y0 * q.sc); A.imageSmoothingEnabled = true; A.translate(-q.HA[0], -q.HA[1]);
    KTHand.drawRef(A, B, L, q.pose, q.O);
    var t = null;
    if (q.tint && q.tint.length) { var T = cv('T', q.w, q.h); KTHand.tint(T, A.canvas, q.tint, q.col); t = T.canvas.transferToImageBitmap(); }
    var a = A.canvas.transferToImageBitmap(), b = B.canvas.transferToImageBitmap(), tr = [a, b];
    if (t) tr.push(t);
    postMessage({ seq: q.seq, a: a, b: b, t: t, ms: performance.now() - t0 }, tr);
  } catch (err) { postMessage({ seq: q.seq, err: String(err && err.message || err) }); }
};
