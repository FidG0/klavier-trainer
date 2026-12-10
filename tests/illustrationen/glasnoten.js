/* Glasnoten als 2D-Gemälde (Bild 1), Maße und Farben nach Referenz-Spezifikation 4.1 */
import { PW, PH, leuchte, rgba } from './gemeinsam.js';

export function glasnote(ctx, o) {
  const x0 = o.x[0] * PW, x1 = o.x[1] * PW, y0 = o.y[0] * PH, y1 = o.y[1] * PH, w = x1 - x0, h = y1 - y0, cx = (x0 + x1) / 2, r = w / 2;
  const F = o.f;
  ctx.save(); ctx.globalCompositeOperation = 'lighter';
  /* Lichtschweif nach oben */
  const tl = h * (o.schweif ?? 0.9);
  const sg = ctx.createLinearGradient(0, y0 - tl, 0, y0 + r);
  sg.addColorStop(0, rgba(F.innen, 0)); sg.addColorStop(0.7, rgba(F.innen, 0.22)); sg.addColorStop(1, rgba(F.rand, 0.45));
  ctx.filter = `blur(${w * 0.18}px)`; ctx.fillStyle = sg; ctx.fillRect(cx - w * 0.32, y0 - tl, w * 0.64, tl + r);
  ctx.filter = 'none';
  /* Schein, senkrecht gestreckt */
  ctx.save(); ctx.translate(cx, (y0 + y1) / 2); ctx.scale(1, Math.max(1, h / w * 0.55));
  leuchte(ctx, 0, 0, w * 2.6, F.innen, 0.3); leuchte(ctx, 0, 0, w * 1.2, F.innen, 0.32);
  ctx.restore();
  ctx.restore();
  /* Kapsel mit voll gerundeten Enden */
  ctx.save();
  const ig = ctx.createLinearGradient(x0, 0, x1, 0);
  ig.addColorStop(0, rgba(F.rand, 1)); ig.addColorStop(0.2, rgba(F.innen, 1)); ig.addColorStop(0.5, rgba(F.innen2, 1)); ig.addColorStop(0.8, rgba(F.innen, 1)); ig.addColorStop(1, rgba(F.rand, 1));
  ctx.beginPath(); ctx.roundRect(x0, y0, w, h, r); ctx.fillStyle = ig; ctx.fill();
  ctx.clip();
  const vg = ctx.createLinearGradient(0, y0, 0, y1);
  vg.addColorStop(0, 'rgba(255,255,255,0.35)'); vg.addColorStop(0.3, 'rgba(255,255,255,0.05)'); vg.addColorStop(1, 'rgba(255,255,255,0.12)');
  ctx.fillStyle = vg; ctx.fillRect(x0, y0, w, h);
  ctx.fillStyle = 'rgba(255,255,255,0.3)'; ctx.beginPath(); ctx.roundRect(x0 + w * 0.2, y0 + r * 0.6, w * 0.12, h - r * 1.3, w * 0.06); ctx.fill();
  if (o.z) {
    const ly = y1 - h * 0.2;
    const kg = ctx.createRadialGradient(cx, ly, 0, cx, ly, w * 0.75);
    kg.addColorStop(0, rgba(F.kern, 0.95)); kg.addColorStop(1, rgba(F.kern, 0));
    ctx.fillStyle = kg; ctx.fillRect(x0, ly - w, w, w * 2);
  }
  ctx.restore();
  /* heller Rand mit Leuchten */
  ctx.save(); ctx.globalCompositeOperation = 'lighter';
  ctx.beginPath(); ctx.roundRect(x0, y0, w, h, r); ctx.strokeStyle = rgba(F.rand, 0.9);
  ctx.lineWidth = Math.max(2, w * 0.08); ctx.filter = `blur(${w * 0.12}px)`; ctx.stroke();
  ctx.filter = 'none'; ctx.lineWidth = Math.max(1.5, w * 0.045); ctx.stroke();
  ctx.restore();
  /* Buchstabe im unteren Drittel */
  if (o.z) {
    ctx.save(); ctx.font = `600 ${w * 0.62}px Outfit, sans-serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.shadowColor = rgba(F.rand, 1); ctx.shadowBlur = w * 0.3; ctx.fillStyle = '#ffffff'; ctx.fillText(o.z, cx, y1 - h * 0.2);
    ctx.shadowBlur = 0; ctx.fillText(o.z, cx, y1 - h * 0.2); ctx.restore();
  }
}

export const NF = {
  orange: { rand: [254, 222, 149], innen: [242, 80, 40], innen2: [231, 70, 40], kern: [192, 58, 56] },
  blau: { rand: [120, 230, 252], innen: [10, 110, 252], innen2: [9, 65, 247], kern: [10, 40, 180] },
  violett: { rand: [225, 190, 255], innen: [140, 70, 255], innen2: [110, 50, 230], kern: [80, 30, 160] },
};

/* Lage in Bildanteilen (x links/rechts, y oben/unten), gemessen an der Referenz */
export const NOTEN = [
  { x: [0.222, 0.25], y: [0.232, 0.322], f: NF.orange, schweif: 0.9 },
  { x: [0.597, 0.623], y: [0.252, 0.332], f: NF.blau, schweif: 0.9 },
  { x: [0.492, 0.517], y: [0.33, 0.392], f: NF.violett, schweif: 1.2 },
  { x: [0.838, 0.856], y: [0.29, 0.335], f: NF.violett, schweif: 1.0 },
  { x: [0.334, 0.386], y: [0.108, 0.229], f: NF.orange, z: 'C', schweif: 0.6 },
  { x: [0.681, 0.733], y: [0.135, 0.257], f: NF.blau, z: 'G', schweif: 0.6 },
];

export function notenMalen(ctx) { NOTEN.forEach((n) => glasnote(ctx, n)); }

/* schwache senkrechte Notenbahnen unter den Noten und dazwischen */
export function notenbahnen(ctx) {
  ctx.save(); ctx.globalCompositeOperation = 'lighter';
  const bahnen = [0.1, 0.236, 0.36, 0.43, 0.505, 0.57, 0.61, 0.707, 0.79, 0.847, 0.93];
  bahnen.forEach((x, i) => {
    const g = ctx.createLinearGradient(0, PH * 0.02, 0, PH * 0.41);
    const f = i % 3 === 0 ? [120, 80, 230] : i % 3 === 1 ? [160, 90, 255] : [90, 110, 255];
    g.addColorStop(0, rgba(f, 0)); g.addColorStop(0.7, rgba(f, 0.12)); g.addColorStop(1, rgba(f, 0.3));
    ctx.fillStyle = g; ctx.filter = 'blur(3px)'; ctx.fillRect(x * PW - 3, PH * 0.02, 6, PH * 0.39);
  });
  ctx.filter = 'none'; ctx.restore();
}
