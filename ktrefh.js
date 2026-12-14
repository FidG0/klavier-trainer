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
  window.KTRefH = { start: start, draw: draw, ready: function () { return R.ok; }, R: R };
})();
