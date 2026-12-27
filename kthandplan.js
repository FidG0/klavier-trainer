/* Klavier Trainer (25.12.2026): Rechenstrang für den Weg der Hände. Ein langes Stück kostet rund 1 bis 3 Sekunden Rechenzeit.
   Vorher lief das in Häppchen auf der Seite mit und nahm jedem Bild der ersten Sekunden 4 ms weg, dazu stand es beim Spulen kurz still.
   Gerechnet wird mit demselben planG aus kthandweich.js. Zurück kommt die fertige Bahn, die Noten darin sind durch ihre Nummer ersetzt. */
importScripts('kthandweich.js', 'kthand3d.js');   /* die räumliche Hand nimmt den Platz der gemalten ein, außer bei ?hand=alt */
onmessage = function (e) {
  var q = e.data;
  try {
    var W = self.KTHandWeich, k, P; for (k in q.HP) W.HP[k] = q.HP[k];
    q.N.forEach(function (n, i) { n.o = { i: i }; });
    P = W.plan(q.N, q.sd, q.mid, q.hr); if (!P) { postMessage({ id: q.id, P: null }); return; }
    P.F.forEach(function (L) { L.forEach(function (c) { c.o = c.o.i; }); });
    /* 27.12. P.K (dieselbe Hand ohne Unter- und Übersetzen, für die Kamera) geht mit: ihre Berührungen tragen nur die Nummer der Note, ihre Felder werden wie die der Bahn übergeben statt kopiert */
    var A = [P.X, P.Y, P.O, P.R, P.dip, P.ten, P.rol]; if (P.K) { P.K.F.forEach(function (L) { L.forEach(function (c) { c.o = c.o.i; }); }); A.push(P.K.X, P.K.Y, P.K.O, P.K.R, P.K.dip, P.K.ten, P.K.rol); }
    postMessage({ id: q.id, P: P }, A.map(function (a) { return a.buffer; }).filter(function (b, i, A) { return A.indexOf(b) === i; }));
  } catch (err) { postMessage({ id: q.id, err: String(err && err.message || err) }); }
};
