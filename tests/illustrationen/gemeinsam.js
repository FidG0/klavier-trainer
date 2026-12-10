/* Gemeinsame Hilfen für die Illustrationen: Zufall, Rauschen, Leinwände, Leuchten */
export const W = 540, H = 960, DPR = 2, PW = W * DPR, PH = H * DPR;

export function zufall(seed) {
  let a = seed >>> 0;
  return function () {
    a = (a + 0x6D2B79F5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function hash2(x, y) {
  let h = (Math.imul(x, 374761393) + Math.imul(y, 668265263)) | 0;
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  return ((h ^ (h >>> 16)) >>> 0) / 4294967296;
}
export function rauschen(x, y) {
  const xi = Math.floor(x), yi = Math.floor(y), xf = x - xi, yf = y - yi;
  const u = xf * xf * (3 - 2 * xf), v = yf * yf * (3 - 2 * yf);
  const a = hash2(xi, yi), b = hash2(xi + 1, yi), c = hash2(xi, yi + 1), d = hash2(xi + 1, yi + 1);
  return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v;
}
export function fbm(x, y, o = 5) {
  let s = 0, a = 0.5, f = 1, n = 0;
  for (let i = 0; i < o; i++) { s += a * rauschen(x * f + i * 17.3, y * f - i * 9.1); n += a; a *= 0.5; f *= 2.03; }
  return s / n;
}
export const glatt = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
export const mische = (a, b, t) => a + (b - a) * t;

export function leinwand(w = PW, h = PH) {
  const c = document.createElement('canvas'); c.width = w; c.height = h; return c;
}

/* weicher Lichtpunkt, additiv */
export function leuchte(ctx, x, y, r, farbe, alpha = 1, mitte = 0) {
  const g = ctx.createRadialGradient(x, y, r * mitte, x, y, r);
  g.addColorStop(0, rgba(farbe, alpha));
  g.addColorStop(0.35, rgba(farbe, alpha * 0.45));
  g.addColorStop(1, rgba(farbe, 0));
  ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();
}
export function rgba(c, a) { return `rgba(${c[0] | 0},${c[1] | 0},${c[2] | 0},${a})`; }

/* Nebel aus Rauschen: in viertel Auflösung gerechnet und weich hochskaliert */
export function nebel(ctx, o) {
  const s = 4, w = Math.ceil(ctx.canvas.width / s), h = Math.ceil(ctx.canvas.height / s);
  const c = leinwand(w, h), x = c.getContext('2d'), img = x.createImageData(w, h), d = img.data;
  for (let j = 0; j < h; j++) {
    const yn = j / h;
    const m = o.maske(yn);
    for (let i = 0; i < w; i++) {
      const xn = i / w;
      let a = 0, k = 0;
      if (m > 0.001) {
        const n = fbm(xn * o.skala + o.ox, yn * o.skala * 1.0 + o.oy, 6);
        a = glatt(o.unten, o.oben, n) * m * (o.mx ? o.mx(xn, yn) : 1);
        k = fbm(xn * o.skala * 0.6 + 40, yn * o.skala * 0.6 + 11, 3);
      }
      const c1 = o.f1, c2 = o.f2, t = glatt(0.35, 0.65, k);
      const p = (j * w + i) * 4;
      d[p] = mische(c1[0], c2[0], t); d[p + 1] = mische(c1[1], c2[1], t); d[p + 2] = mische(c1[2], c2[2], t); d[p + 3] = Math.min(255, a * 255 * o.staerke);
    }
  }
  x.putImageData(img, 0, 0);
  ctx.save(); ctx.globalCompositeOperation = o.modus || 'lighter'; ctx.imageSmoothingQuality = 'high';
  ctx.drawImage(c, 0, 0, ctx.canvas.width, ctx.canvas.height); ctx.restore();
}

/* Sterne und kleine Lichtpunkte */
export function sterne(ctx, n, rnd, bereich, farben, groesse = [0.6, 2.2], hell = [0.3, 1]) {
  ctx.save(); ctx.globalCompositeOperation = 'lighter';
  for (let i = 0; i < n; i++) {
    const x = bereich[0] + rnd() * (bereich[2] - bereich[0]), y = bereich[1] + rnd() * (bereich[3] - bereich[1]);
    const r = groesse[0] + Math.pow(rnd(), 3) * (groesse[1] - groesse[0]);
    const f = farben[(rnd() * farben.length) | 0], a = hell[0] + rnd() * (hell[1] - hell[0]);
    if (r > 1.6) leuchte(ctx, x, y, r * 5, f, a * 0.35);
    ctx.fillStyle = rgba(f, a); ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();
  }
  ctx.restore();
}

/* Funken: kleine helle Punkte mit Hof und manchmal kurzer Spur */
export function funken(ctx, n, rnd, feld, farben, skala = 1) {
  ctx.save(); ctx.globalCompositeOperation = 'lighter';
  for (let i = 0; i < n; i++) {
    const p = feld(rnd); if (!p) continue;
    const f = farben[(rnd() * farben.length) | 0];
    const r = (0.8 + Math.pow(rnd(), 2.5) * 3.2) * skala, a = 0.45 + rnd() * 0.55;
    leuchte(ctx, p[0], p[1], r * 7, f, a * 0.3);
    if (rnd() < 0.3) {
      const l = (10 + rnd() * 30) * skala, w = (p[2] || -Math.PI / 2) + (rnd() - 0.5) * 0.6;
      const g = ctx.createLinearGradient(p[0], p[1], p[0] - Math.cos(w) * l, p[1] - Math.sin(w) * l);
      g.addColorStop(0, rgba(f, a * 0.8)); g.addColorStop(1, rgba(f, 0));
      ctx.strokeStyle = g; ctx.lineWidth = r * 0.9; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(p[0], p[1]); ctx.lineTo(p[0] - Math.cos(w) * l, p[1] - Math.sin(w) * l); ctx.stroke();
    }
    ctx.fillStyle = rgba([255, 250, 240], a); ctx.beginPath(); ctx.arc(p[0], p[1], r * 0.55, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = rgba(f, a); ctx.beginPath(); ctx.arc(p[0], p[1], r, 0, Math.PI * 2); ctx.fill();
  }
  ctx.restore();
}

/* Auslauf nach fast Schwarz #08070E */
export function auslauf(ctx, y0, y1, f = [8, 7, 14]) {
  const g = ctx.createLinearGradient(0, y0, 0, y1);
  const st = [[0, 0], [0.25, 0.22], [0.55, 0.62], [0.8, 0.9], [1, 1]];
  st.forEach(([t, a]) => g.addColorStop(t, `rgba(${f[0]},${f[1]},${f[2]},${a})`));
  ctx.fillStyle = g; ctx.fillRect(0, y0, ctx.canvas.width, y1 - y0);
  ctx.fillStyle = `rgb(${f[0]},${f[1]},${f[2]})`; ctx.fillRect(0, y1, ctx.canvas.width, ctx.canvas.height - y1);
}

export function vignette(ctx, k = 0.55) {
  const w = ctx.canvas.width, h = ctx.canvas.height;
  const g = ctx.createRadialGradient(w / 2, h * 0.42, w * 0.35, w / 2, h * 0.42, h * 0.75);
  g.addColorStop(0, 'rgba(8,7,14,0)'); g.addColorStop(1, `rgba(8,7,14,${k})`);
  ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
}

/* Kirschblütenzweig: verzweigte dunkle Äste mit Blütenbüscheln */
export function kirschzweig(ctx, rnd, x, y, winkel, laenge, dicke, tiefe, s) {
  const ast = (x, y, w, l, d, t) => {
    const knick = (rnd() - 0.5) * 0.5;
    const x2 = x + Math.cos(w) * l, y2 = y + Math.sin(w) * l;
    const cx = x + Math.cos(w + knick) * l * 0.5, cy = y + Math.sin(w + knick) * l * 0.5;
    ctx.save(); ctx.globalCompositeOperation = 'source-over';
    ctx.strokeStyle = 'rgb(30,14,34)'; ctx.lineCap = 'round'; ctx.lineWidth = d;
    ctx.beginPath(); ctx.moveTo(x, y); ctx.quadraticCurveTo(cx, cy, x2, y2); ctx.stroke();
    /* schwaches Randlicht auf dem Ast */
    ctx.strokeStyle = 'rgba(190,120,210,0.18)'; ctx.lineWidth = Math.max(1, d * 0.25);
    ctx.beginPath(); ctx.moveTo(x, y - d * 0.3); ctx.quadraticCurveTo(cx, cy - d * 0.3, x2, y2 - d * 0.3); ctx.stroke();
    ctx.restore();
    if (t > 0) {
      const n = t > 2 ? 2 : 2 + (rnd() < 0.5 ? 1 : 0);
      for (let i = 0; i < n; i++) ast(x2, y2, w + (rnd() - 0.5) * 1.3, l * (0.6 + rnd() * 0.25), d * 0.62, t - 1);
      if (t <= 1) bluetenbusch(ctx, rnd, (x + x2) / 2, (y + y2) / 2, l * 0.4 + 10, s);
    } else bluetenbusch(ctx, rnd, x2, y2, l * 0.55 + 18, s);
  };
  ast(x, y, winkel, laenge, dicke, tiefe);
}

const ROSA = [[255, 150, 205], [255, 186, 224], [230, 100, 190], [255, 205, 236], [200, 110, 225], [245, 125, 185], [170, 90, 210]];
export function bluetenbusch(ctx, rnd, x, y, r, s) {
  ctx.save();
  ctx.globalCompositeOperation = 'lighter';
  leuchte(ctx, x, y, r * 2.0, [190, 60, 170], 0.16);
  ctx.globalCompositeOperation = 'source-over';
  const n = Math.max(6, (r * r) / (70 * s * s)) | 0;
  for (let i = 0; i < n; i++) {
    const a = rnd() * Math.PI * 2, d = Math.sqrt(rnd()) * r;
    bluete(ctx, rnd, x + Math.cos(a) * d, y + Math.sin(a) * d * 0.8, (5 + rnd() * 8) * s, (0.3 + rnd() * 0.5) * (0.55 + 0.45 * (1 - d / r)));
  }
  ctx.restore();
}
export function bluete(ctx, rnd, x, y, r, hell) {
  const f = ROSA[(rnd() * ROSA.length) | 0], k = hell;
  const w0 = rnd() * Math.PI;
  ctx.save(); ctx.translate(x, y); ctx.rotate(w0);
  for (let p = 0; p < 5; p++) {
    ctx.rotate(Math.PI * 2 / 5);
    const g = ctx.createRadialGradient(0, -r * 0.5, 0, 0, -r * 0.5, r * 0.75);
    /* im Schatten zu tiefem Magenta statt zu Grau */
    const d = [110, 25, 105], m = (i, kk) => d[i] + (f[i] - d[i]) * kk;
    g.addColorStop(0, rgba([Math.min(255, m(0, k) + 30), Math.min(255, m(1, k) + 25), Math.min(255, m(2, k) + 25)], 0.95));
    g.addColorStop(1, rgba([m(0, k * 0.75), m(1, k * 0.6), m(2, k * 0.8)], 0.92));
    ctx.fillStyle = g; ctx.beginPath(); ctx.ellipse(0, -r * 0.5, r * 0.38, r * 0.55, 0, 0, Math.PI * 2); ctx.fill();
  }
  ctx.fillStyle = rgba([255, 235, 200], 0.9 * k); ctx.beginPath(); ctx.arc(0, 0, r * 0.16, 0, Math.PI * 2); ctx.fill();
  ctx.restore();
}

/* Blütenast: Blüten sitzen entlang der Zweige (natürlicher als runde Büschel) */
export function bluetenast(ctx, rnd, x, y, winkel, laenge, dicke, tiefe, o = {}) {
  const s = o.s || 1, hell = o.hell ?? 1, dichte = o.dichte ?? 1;
  const ast = (x, y, w, l, d, t) => {
    const knick = (rnd() - 0.5) * 0.6;
    const x2 = x + Math.cos(w) * l, y2 = y + Math.sin(w) * l;
    const cx = x + Math.cos(w + knick) * l * 0.5, cy = y + Math.sin(w + knick) * l * 0.5;
    ctx.save();
    ctx.strokeStyle = o.astFarbe || 'rgb(26,12,30)'; ctx.lineCap = 'round'; ctx.lineWidth = d;
    ctx.beginPath(); ctx.moveTo(x, y); ctx.quadraticCurveTo(cx, cy, x2, y2); ctx.stroke();
    ctx.strokeStyle = 'rgba(200,120,220,0.16)'; ctx.lineWidth = Math.max(1, d * 0.22);
    ctx.beginPath(); ctx.moveTo(x, y - d * 0.32); ctx.quadraticCurveTo(cx, cy - d * 0.32, x2, y2 - d * 0.32); ctx.stroke();
    ctx.restore();
    /* Blüten entlang des Astes, je dünner desto dichter */
    if (t <= (o.ab ?? 2)) {
      const n = (l * dichte * (3 - Math.min(2, t)) * 0.18) | 0;
      const streu = (14 + (2 - Math.min(2, t)) * 10) * s * (o.streu || 1);
      ctx.save(); ctx.globalCompositeOperation = 'lighter';
      for (let k = 0; k < 3; k++) { const u = rnd(); leuchte(ctx, x + (x2 - x) * u, y + (y2 - y) * u, streu * 2.4, [180, 60, 170], 0.045 * hell); }
      ctx.restore();
      for (let i = 0; i < n; i++) {
        const u = rnd(), a = rnd() * 6.283, r = Math.sqrt(rnd()) * streu;
        const px = x + (x2 - x) * u + (cx - (x + x2) / 2) * 4 * u * (1 - u) + Math.cos(a) * r;
        const py = y + (y2 - y) * u + (cy - (y + y2) / 2) * 4 * u * (1 - u) + Math.sin(a) * r * 0.8;
        bluete(ctx, rnd, px, py, (3.5 + rnd() * 6) * s, hell * (0.35 + rnd() * 0.65));
      }
    }
    if (t > 0) {
      const n = 2 + (rnd() < 0.4 ? 1 : 0);
      for (let i = 0; i < n; i++) ast(x2, y2, w + (rnd() - 0.5) * 1.2, l * (0.62 + rnd() * 0.22), d * 0.6, t - 1);
    }
  };
  ast(x, y, winkel, laenge, dicke, tiefe);
}
