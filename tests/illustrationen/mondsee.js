/* Bild 4: Mondnacht über einem See (reines 2D, Leinwand) */
import { PW, PH, zufall, rauschen, fbm, glatt, leinwand, leuchte, rgba, nebel, sterne, auslauf, bluetenast } from './gemeinsam.js';


function grat(x, seed, freq, oct = 5) {
  /* scharfe Gipfel: gefaltetes Rauschen */
  let s = 0, a = 1, f = freq, n = 0;
  for (let i = 0; i < oct; i++) { const v = rauschen(x * f + seed * 31.7, seed * 7.1 + i * 13.3); s += a * (1 - Math.abs(v * 2 - 1)); n += a; a *= 0.48; f *= 2.1; }
  return s / n;
}

function bergkette(ctx, o) {
  const pts = [];
  for (let x = -10; x <= PW + 10; x += 3) {
    let h = grat(x / PW, o.seed, o.freq);
    h = Math.pow(h, o.spitz || 1.6);
    const form = o.form ? o.form(x / PW) : 1;
    pts.push([x, o.basis - o.hoehe * h * form]);
  }
  /* Fläche mit Verlauf */
  const top = Math.min(...pts.map((p) => p[1]));
  const g = ctx.createLinearGradient(0, top, 0, o.unten);
  g.addColorStop(0, o.f1); g.addColorStop(1, o.f2);
  ctx.save(); ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(-10, o.unten);
  pts.forEach((p) => ctx.lineTo(p[0], p[1])); ctx.lineTo(PW + 10, o.unten); ctx.closePath(); ctx.fill();
  /* Mondlicht auf den Graten (rechts kommt das Licht her) */
  if (o.licht) {
    /* Mondlicht: Gratlinie dort hell, wo der Hang zum Mond (rechts oben) zeigt; weich gezeichnet */
    const lc = leinwand(ctx.canvas.width, ctx.canvas.height), l = lc.getContext('2d');
    l.lineCap = 'round';
    for (let i = 1; i < pts.length; i++) {
      const [x0, y0] = pts[i - 1], [x1, y1] = pts[i];
      const steig = (y1 - y0) / 3;
      const k = (0.25 + 0.75 * glatt(0.0, 1.0, -steig)) * o.licht * (0.5 + 0.5 * glatt(0, PW, x1));
      l.strokeStyle = rgba(o.lf, Math.min(1, 0.55 * k)); l.lineWidth = 3;
      l.beginPath(); l.moveTo(x0, y0 + 1); l.lineTo(x1, y1 + 1); l.stroke();
    }
    ctx.save(); ctx.clip(); ctx.globalCompositeOperation = 'lighter';
    ctx.filter = 'blur(10px)'; ctx.drawImage(lc, 0, 6); ctx.filter = 'blur(2px)'; ctx.drawImage(lc, 0, 0); ctx.filter = 'none';
    ctx.restore();
    ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.globalAlpha = 0.8; ctx.drawImage(lc, 0, 0); ctx.restore();
  }
  ctx.restore();
  return pts;
}

function dunst(ctx, y, h, f, a) {
  const g = ctx.createLinearGradient(0, y - h, 0, y + h * 0.3);
  g.addColorStop(0, rgba(f, 0)); g.addColorStop(0.75, rgba(f, a)); g.addColorStop(1, rgba(f, 0));
  ctx.fillStyle = g; ctx.fillRect(0, y - h, PW, h * 1.3);
}

function tanne(ctx, x, y, h, f) {
  ctx.fillStyle = f; ctx.beginPath();
  const st = 9, w = h * 0.28;
  ctx.moveTo(x, y - h);
  for (let i = 1; i <= st; i++) { const t = i / st; ctx.lineTo(x + w * t * (i % 2 ? 1.0 : 0.7), y - h + h * t); }
  for (let i = st; i >= 1; i--) { const t = i / st; ctx.lineTo(x - w * t * (i % 2 ? 1.0 : 0.7), y - h + h * t); }
  ctx.closePath(); ctx.fill();
  ctx.fillRect(x - h * 0.02, y - h * 0.05, h * 0.04, h * 0.08);
}

function laubbaum(ctx, rnd, x, y, r, s) {
  /* violetter Laubbaum: dunkler Stamm, Laub aus vielen leuchtenden Tupfen */
  ctx.save();
  ctx.strokeStyle = 'rgb(24,12,34)'; ctx.lineCap = 'round';
  ctx.lineWidth = 34 * s; ctx.beginPath(); ctx.moveTo(x, y); ctx.quadraticCurveTo(x + 40 * s, y - r * 0.6, x + 70 * s, y - r * 1.2); ctx.stroke();
  const zentren = [];
  for (let i = 0; i < 9; i++) zentren.push([x + 70 * s + (rnd() - 0.4) * r * 1.6, y - r * 1.25 + (rnd() - 0.5) * r * 0.9, r * (0.35 + rnd() * 0.3)]);
  ctx.globalCompositeOperation = 'lighter';
  zentren.forEach(([cx, cy, cr]) => leuchte(ctx, cx, cy, cr * 1.8, [150, 60, 200], 0.28));
  ctx.globalCompositeOperation = 'source-over';
  zentren.forEach(([cx, cy, cr]) => {
    for (let k = 0; k < cr * cr / 110; k++) {
      const a = rnd() * 6.283, d = Math.sqrt(rnd()) * cr;
      const px = cx + Math.cos(a) * d, py = cy + Math.sin(a) * d * 0.75;
      const hell = glatt(cy + cr, cy - cr, py) * 0.7 + 0.3;
      const f = [mx(70, 220, hell * (0.6 + rnd() * 0.4)), mx(30, 110, hell * rnd()), mx(110, 255, hell)];
      ctx.fillStyle = rgba(f, 0.85); ctx.beginPath(); ctx.arc(px, py, (3 + rnd() * 7) * s, 0, 6.283); ctx.fill();
    }
  });
  ctx.restore();
}
const mx = (a, b, t) => a + (b - a) * Math.max(0, Math.min(1, t));

function mond(ctx, x, y, r) {
  ctx.save(); ctx.globalCompositeOperation = 'lighter';
  /* Paket D 12.12. (Prüfer: Mond grau #D1D1EB statt bläulich #7E9FF1, Hof zu weiß): blauer Hof, bläuliche Scheibe mit weichen Kratern */
  leuchte(ctx, x, y, r * 7.5, [60, 90, 230], 0.32);
  leuchte(ctx, x, y, r * 3.6, [100, 140, 255], 0.42);
  leuchte(ctx, x, y, r * 1.7, [150, 185, 255], 0.5);
  ctx.restore();
  /* Scheibe */
  const g = ctx.createRadialGradient(x - r * 0.3, y - r * 0.3, r * 0.1, x, y, r);
  g.addColorStop(0, '#e6eeff'); g.addColorStop(0.45, '#b4c6fa'); g.addColorStop(1, '#7e9ff1');
  ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, r, 0, 6.283); ctx.fill();
  /* Mare und Krater */
  ctx.save(); ctx.beginPath(); ctx.arc(x, y, r, 0, 6.283); ctx.clip();
  const rnd = zufall(77);
  const mare = [[-0.25, -0.2, 0.42], [0.2, 0.1, 0.33], [-0.05, 0.35, 0.25], [0.35, -0.35, 0.2]];
  mare.forEach(([a, b, c]) => { const m = ctx.createRadialGradient(x + a * r, y + b * r, 0, x + a * r, y + b * r, c * r); m.addColorStop(0, 'rgba(70,95,175,0.42)'); m.addColorStop(1, 'rgba(70,95,175,0)'); ctx.fillStyle = m; ctx.fillRect(x - r, y - r, 2 * r, 2 * r); });
  for (let i = 0; i < 26; i++) { const a = rnd() * 6.283, d = Math.sqrt(rnd()) * r * 0.9, cr = r * (0.03 + rnd() * 0.07); const kx = x + Math.cos(a) * d, ky = y + Math.sin(a) * d, kg = ctx.createRadialGradient(kx + cr * 0.25, ky + cr * 0.25, 0, kx, ky, cr * 1.2); kg.addColorStop(0, 'rgba(70,90,170,0.38)'); kg.addColorStop(0.75, 'rgba(70,90,170,0.18)'); kg.addColorStop(1, 'rgba(210,225,255,0)'); ctx.fillStyle = kg; ctx.beginPath(); ctx.arc(kx, ky, cr * 1.2, 0, 6.283); ctx.fill(); }
  const sh = ctx.createRadialGradient(x + r * 0.35, y + r * 0.35, r * 0.4, x, y, r * 1.05);
  sh.addColorStop(0, 'rgba(50,70,160,0)'); sh.addColorStop(1, 'rgba(50,70,160,0.4)'); ctx.fillStyle = sh; ctx.fillRect(x - r, y - r, 2 * r, 2 * r);
  ctx.restore();
}

/* Seelandschaft mit Bergen und Spiegelung; o.hor = Uferlinie in Pixeln, o.k = Höhenmaßstab */
export function seeLandschaft(ctx, o) {
  const rnd = zufall(o.seed || 4242), HOR = o.hor, K = o.k || 1;
  const ob = leinwand(PW, HOR + 4), x = ob.getContext('2d');
  const sky = x.createLinearGradient(0, 0, 0, HOR);
  o.himmel.forEach(([t, c]) => sky.addColorStop(t, c));
  x.fillStyle = sky; x.fillRect(0, 0, PW, HOR + 4);
  const y0 = Math.max(0, HOR - 900 * K);
  nebel(x, { skala: 3.2, ox: 3, oy: 8, unten: 0.45, oben: 0.85, staerke: o.nebel ?? 0.55, f1: [120, 70, 210], f2: [60, 90, 220], maske: (y) => glatt(y0 / (HOR + 4), 1, y) * 0.6 + 0.15 });
  sterne(x, o.sterne ?? 420, rnd, [0, 0, PW, HOR - 120 * K], [[255, 255, 255], [200, 210, 255], [230, 200, 255]], [0.6, 2.4], [0.25, 0.95]);
  if (o.mond) mond(x, o.mond[0], o.mond[1], o.mond[2]);
  x.save(); x.globalCompositeOperation = 'lighter';
  leuchte(x, PW * 0.5, HOR, 560 * Math.max(0.8, K), [170, 80, 210], o.horizont ?? 0.3);
  leuchte(x, PW * (o.mond ? 0.78 : 0.5), HOR - 20, 320, [130, 120, 245], 0.2);
  x.restore();
  bergkette(x, { seed: 3, freq: 2.2, basis: HOR, hoehe: 230 * K, unten: HOR + 4, f1: '#8a6ad0', f2: '#9a62c0', licht: 0.9, lf: [210, 195, 255], spitz: 1.4 });
  dunst(x, HOR - 25 * K, 70 * K, [150, 100, 225], 0.45);
  bergkette(x, { seed: 11, freq: 1.6, basis: HOR, hoehe: 400 * K, unten: HOR + 4, f1: '#3e2c80', f2: '#45307a', licht: 1.3, lf: [195, 180, 255], spitz: 1.3,
    form: (u) => 0.5 + 0.7 * Math.max(glatt(0.45, 0.0, u), glatt(0.58, 1.0, u)) });
  dunst(x, HOR - 6 * K, 55 * K, [130, 80, 205], 0.38);
  bergkette(x, { seed: 23, freq: 1.3, basis: HOR, hoehe: 520 * K, unten: HOR + 4, f1: '#1c1344', f2: '#1e1446', licht: 1.2, lf: [175, 150, 255], spitz: 1.4,
    form: (u) => 0.12 + 0.95 * Math.max(glatt(0.33, 0.0, u), glatt(0.7, 1.0, u)) });
  for (let i = 0; i < 9; i++) tanne(x, 18 + i * 26 + rnd() * 10, HOR + 3, (70 + rnd() * 90) * K, '#0e0920');
  for (let i = 0; i < 11; i++) tanne(x, PW - 20 - i * 24 - rnd() * 10, HOR + 3, (80 + rnd() * 110) * K, '#0e0920');
  ctx.drawImage(ob, 0, 0);

  /* Wasser: Spiegelung mit Wellenversatz */
  const wE = o.wasserEnde;
  for (let y = HOR; y < wE; y++) {
    const t = (y - HOR) / (wE - HOR), sy = HOR - (y - HOR) * 1.05 - 1;
    if (sy < 0) break;
    const amp = 1.5 + t * 14;
    const dx = Math.sin(y * 0.55 + Math.sin(y * 0.07) * 3) * amp + (rauschen(y * 0.2, 3) - 0.5) * amp;
    ctx.globalAlpha = 0.8 * (1 - t * 0.5);
    ctx.drawImage(ob, 0, sy, PW, 1, dx, y, PW, 1);
  }
  ctx.globalAlpha = 1;
  const wg = ctx.createLinearGradient(0, HOR, 0, wE);
  wg.addColorStop(0, 'rgba(20,14,60,0.2)'); wg.addColorStop(1, 'rgba(10,8,30,0.7)');
  ctx.fillStyle = wg; ctx.fillRect(0, HOR, PW, wE - HOR);
  ctx.fillStyle = 'rgba(12,8,28,0.9)'; ctx.fillRect(0, HOR - 1, PW, 4);
  ctx.save(); ctx.globalCompositeOperation = 'lighter';
  const ul = ctx.createLinearGradient(0, 0, PW, 0);
  ul.addColorStop(0, 'rgba(160,120,255,0)'); ul.addColorStop(0.5, 'rgba(200,160,255,0.45)'); ul.addColorStop(0.85, 'rgba(200,200,255,0.5)'); ul.addColorStop(1, 'rgba(160,120,255,0)');
  ctx.fillStyle = ul; ctx.fillRect(0, HOR + 2, PW, 2);
  /* Lichtpfad auf dem Wasser (unter dem Mond oder in der Mitte) */
  const lx = o.mond ? o.mond[0] : PW * 0.5, lf = o.lichtFarbe || [220, 225, 255];
  for (let i = 0; i < 280; i++) {
    const t = Math.pow(rnd(), 0.8), y = HOR + 6 + t * (wE - HOR) * 0.85;
    const breite = 30 + t * 160, px = lx + (rnd() - 0.5) * 2 * breite * (0.4 + rnd() * 0.6);
    const l = 6 + rnd() * 34 * (1 - t * 0.4), a = (0.25 + rnd() * 0.6) * (1 - t * 0.7);
    ctx.fillStyle = rgba(lf, a); ctx.fillRect(px - l / 2, y, l, 1.6 + t * 1.5);
  }
  leuchte(ctx, lx, HOR + (wE - HOR) * 0.35, 240, [130, 140, 255], 0.16);
  for (let i = 0; i < 170; i++) {
    const y = HOR + 10 + rnd() * (wE - HOR) * 0.9, px = rnd() * PW, l = 10 + rnd() * 50;
    ctx.fillStyle = rgba([170, 130, 255], 0.08 + rnd() * 0.12); ctx.fillRect(px, y, l, 1.4);
  }
  ctx.restore();
  if (o.vorne) o.vorne(ctx, rnd);
  /* Glühwürmchen */
  ctx.save(); ctx.globalCompositeOperation = 'lighter';
  for (let i = 0; i < (o.gluehw ?? 40); i++) {
    const px = rnd() * PW, py = HOR - 150 * K + Math.pow(rnd(), 0.7) * (wE - HOR + 150 * K) * 0.9;
    const r = 1.5 + Math.pow(rnd(), 2) * 3, a = 0.45 + rnd() * 0.5;
    leuchte(ctx, px, py, r * 9, [255, 190, 80], a * 0.32);
    leuchte(ctx, px, py, r * 3, [255, 220, 130], a * 0.65);
    ctx.fillStyle = rgba([255, 248, 210], a); ctx.beginPath(); ctx.arc(px, py, r * 0.7, 0, 6.283); ctx.fill();
  }
  ctx.restore();
}

export function mondsee(ziel) {
  const ctx = ziel.getContext('2d');
  ctx.fillStyle = '#08070E'; ctx.fillRect(0, 0, PW, PH);
  seeLandschaft(ctx, {
    hor: 520, k: 1, wasserEnde: 900, mond: [880, 165, 92], gluehw: 38,
    himmel: [[0, '#06051a'], [0.35, '#0d0b2e'], [0.7, '#1e1442'], [1, '#3a2262']],   /* Paket D 12.12. (Prüfer: Himmel etwa doppelt so hell wie die Referenz) */
    vorne: (c, rnd) => {
      /* violetter Baum links oben, dunkle Zweige rechts am Rand */
      laubbaum(c, rnd, -70, 470, 200, 0.8);
    },
  });
  const rv = ctx.createLinearGradient(0, 0, PW, 0);
  rv.addColorStop(0, 'rgba(8,7,14,0.35)'); rv.addColorStop(0.18, 'rgba(8,7,14,0)'); rv.addColorStop(0.82, 'rgba(8,7,14,0)'); rv.addColorStop(1, 'rgba(8,7,14,0.3)');
  ctx.fillStyle = rv; ctx.fillRect(0, 0, PW, PH);
  auslauf(ctx, 640, 900);
}

/* Bild 2: ruhiger dunkler Himmel, See mit Bergen im unteren Drittel, Kirschblüten oben links und unten rechts */
export function seeUnten(ziel) {
  const ctx = ziel.getContext('2d');
  ctx.fillStyle = '#08070E'; ctx.fillRect(0, 0, PW, PH);
  const HOR = 1395;
  seeLandschaft(ctx, {
    hor: HOR, k: 0.8, wasserEnde: 1700, seed: 2222, sterne: 520, nebel: 0.4, horizont: 0.6, gluehw: 34,
    lichtFarbe: [225, 205, 255],
    himmel: [[0, '#08061a'], [0.45, '#0f0a2a'], [0.75, '#1c1240'], [0.9, '#33205e'], [1, '#5a3584']],
    vorne: (c) => {
      bluetenast(c, zufall(31), PW + 30, HOR + 170, Math.PI + 0.7, 130, 26, 4, { s: 0.75, hell: 0.65, dichte: 1.0, streu: 1.3 });
      bluetenast(c, zufall(39), -30, HOR + 160, -0.6, 110, 22, 3, { s: 0.7, hell: 0.55, dichte: 1.0, streu: 1.3 });
      bluetenast(c, zufall(37), PW + 20, HOR + 20, Math.PI + 0.3, 110, 18, 3, { s: 0.7, hell: 0.55, dichte: 1.0, streu: 1.3 });
    },
  });
  /* Blüten oben rechts und oben links */
  bluetenast(ctx, zufall(41), PW + 40, 10, Math.PI - 0.55, 110, 22, 4, { s: 0.7, hell: 0.65, dichte: 1.0, streu: 1.2 });
  bluetenast(ctx, zufall(43), -30, 640, -0.25, 80, 12, 3, { s: 0.65, hell: 0.5, dichte: 0.9, streu: 1.2 });
  /* einzelne Blütenblätter */
  const rnd = zufall(47);
  for (let i = 0; i < 18; i++) {
    const px = rnd() < 0.5 ? rnd() * 250 : PW - rnd() * 300, py = 80 + rnd() * 1500;
    ctx.save(); ctx.globalAlpha = 0.5 + rnd() * 0.4; ctx.translate(px, py); ctx.rotate(rnd() * 6.28);
    const r = 5 + rnd() * 8; ctx.fillStyle = rgba([255, 150, 210], 0.85); ctx.beginPath(); ctx.ellipse(0, 0, r, r * 0.55, 0, 0, 6.28); ctx.fill(); ctx.restore();
  }
  const rv = ctx.createLinearGradient(0, 0, PW, 0);
  rv.addColorStop(0, 'rgba(8,7,14,0.3)'); rv.addColorStop(0.18, 'rgba(8,7,14,0)'); rv.addColorStop(0.82, 'rgba(8,7,14,0)'); rv.addColorStop(1, 'rgba(8,7,14,0.25)');
  ctx.fillStyle = rv; ctx.fillRect(0, 0, PW, PH);
  auslauf(ctx, 1640, 1740);
}
