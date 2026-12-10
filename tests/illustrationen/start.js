/* Startbild: kosmischer Hintergrund, Flammenbänder links warm und rechts kalt, Lichtbogen, leuchtende Klaviatur */
import { PW, PH, W, H, zufall, rauschen, fbm, glatt, leinwand, leuchte, rgba, nebel, sterne, funken, vignette } from './gemeinsam.js';
import { THREE, renderer3d, nachbearbeitung, hintergrund, umgebung, klaviatur, leuchtTaste, warten } from './szene3d.js';

const WARM = [[255, 236, 180], [255, 175, 60], [255, 115, 30], [235, 60, 40], [190, 40, 130]];
const KALT = [[200, 240, 255], [90, 200, 255], [50, 130, 255], [70, 70, 250], [140, 60, 230]];
function farbVerlauf(p, t) {
  const n = p.length - 1, k = Math.min(n - 1e-6, Math.max(0, t * n)), i = Math.floor(k), f = k - i;
  return [p[i][0] + (p[i + 1][0] - p[i][0]) * f, p[i][1] + (p[i + 1][1] - p[i][1]) * f, p[i][2] + (p[i + 1][2] - p[i][2]) * f];
}

/* Faden entlang einer Kurve, Farbe und Stärke ändern sich entlang der Kurve */
function faden(ctx, punkte, farbe, breite, alpha) {
  ctx.lineCap = 'round';
  for (let i = 1; i < punkte.length; i++) {
    const t = i / (punkte.length - 1);
    const a = alpha(t); if (a <= 0.003) continue;
    ctx.strokeStyle = rgba(farbe(t), a); ctx.lineWidth = breite(t);
    ctx.beginPath(); ctx.moveTo(punkte[i - 1][0], punkte[i - 1][1]); ctx.lineTo(punkte[i][0], punkte[i][1]); ctx.stroke();
  }
}
function bezier(p0, p1, p2, p3, t) {
  const u = 1 - t;
  return [u * u * u * p0[0] + 3 * u * u * t * p1[0] + 3 * u * t * t * p2[0] + t * t * t * p3[0],
    u * u * u * p0[1] + 3 * u * u * t * p1[1] + 3 * u * t * t * p2[1] + t * t * t * p3[1]];
}

/* gekippter Ring: ca. 80 % Bildbreite, flach, um -12 Grad gedreht, auf 30 % Höhe; vorne heller */
function bogen(ctx) {
  const lagen = leinwand(PW, PH), l = lagen.getContext('2d');
  l.globalCompositeOperation = 'lighter'; l.lineCap = 'round';
  const cx = PW / 2, cy = PH * 0.3, rx = PW * 0.4, ry = 78, rot = -12 * Math.PI / 180;
  const F = [[255, 138, 43], [192, 76, 255], [79, 163, 255]];
  const farbe = (u) => (u < 0.5 ? F[0].map((v, k) => v + (F[1][k] - v) * glatt(0.1, 0.5, u)) : F[1].map((v, k) => v + (F[2][k] - v) * glatt(0.5, 0.9, u)));
  const straenge = [[0, 9, 0.42], [8, 2.5, 0.25], [-8, 2.5, 0.22], [0, 24, 0.1], [0, 2.5, 0.55]];
  for (const [dr, w, a0] of straenge) {
    let alt = null;
    for (let i = 0; i <= 900; i++) {
      const th = (i / 900) * Math.PI * 2;
      const x0 = Math.cos(th) * (rx + dr), y0 = Math.sin(th) * (ry + dr * 0.3);
      const x = cx + x0 * Math.cos(rot) - y0 * Math.sin(rot), y = cy + x0 * Math.sin(rot) + y0 * Math.cos(rot);
      if (alt) {
        const vorn = Math.sin(th) > 0 ? 0.55 + 0.45 * Math.sin(th) : 0.28;      /* vorne (unten) heller */
        const luecke = 1 - 0.9 * Math.exp(-((th - 4.71) ** 2) / 0.35);         /* hinten in der Mitte fast weg */
        const a = a0 * vorn * luecke;
        l.strokeStyle = rgba(farbe((x - (cx - rx)) / (2 * rx)), a); l.lineWidth = w * (0.7 + 0.5 * vorn);
        l.beginPath(); l.moveTo(alt[0], alt[1]); l.lineTo(x, y); l.stroke();
      }
      alt = [x, y];
    }
  }
  ctx.save(); ctx.globalCompositeOperation = 'lighter';
  ctx.filter = 'blur(34px)'; ctx.drawImage(lagen, 0, 0);
  ctx.filter = 'blur(9px)'; ctx.globalAlpha = 0.8; ctx.drawImage(lagen, 0, 0);
  ctx.filter = 'none'; ctx.globalAlpha = 0.85; ctx.drawImage(lagen, 0, 0);
  ctx.restore();
}

/* kräftige, geschwungene Lichtschleier von unten: gefülltes Band, heller Kern, weiche breite Kopie */
function lichtschleier(ctx, seite, f, baender) {
  const sx = (x) => (seite < 0 ? x : PW - x);
  const lagen = leinwand(PW, PH), l = lagen.getContext('2d'); l.globalCompositeOperation = 'lighter';
  const kerne = leinwand(PW, PH), k = kerne.getContext('2d'); k.globalCompositeOperation = 'lighter'; k.lineCap = 'round';
  const hell = f.map((v) => Math.min(255, v + (255 - v) * 0.65));
  for (const b of baender) {
    const [p0, p1, p2, p3] = b.p.map(([x, y]) => [sx(x), y]);
    const N = 120, pts = [];
    for (let i = 0; i <= N; i++) pts.push(bezier(p0, p1, p2, p3, i / N));
    const li = [], re = [];
    for (let i = 0; i <= N; i++) {
      const t = i / N, a = pts[Math.max(0, i - 1)], c = pts[Math.min(N, i + 1)];
      let nx = -(c[1] - a[1]), ny = c[0] - a[0]; const n = Math.hypot(nx, ny) || 1; nx /= n; ny /= n;
      const w = b.w * Math.pow(1 - t, 0.75) * (0.35 + 0.65 * glatt(0, 0.18, t)) * (1 + 0.12 * Math.sin(t * 11 + b.w)) / 2;
      li.push([pts[i][0] + nx * w, pts[i][1] + ny * w]); re.push([pts[i][0] - nx * w, pts[i][1] - ny * w]);
    }
    const g = l.createLinearGradient(p0[0], p0[1], p3[0], p3[1]);
    g.addColorStop(0, rgba(f, 0.0)); g.addColorStop(0.12, rgba(f, 0.26 * b.k)); g.addColorStop(0.4, rgba(f, 0.32 * b.k)); g.addColorStop(0.75, rgba(f.map((v) => v * 0.85), 0.26 * b.k)); g.addColorStop(1, rgba(f, 0.02));
    l.fillStyle = g; l.beginPath(); li.forEach((q, i) => (i ? l.lineTo(q[0], q[1]) : l.moveTo(q[0], q[1]))); for (let i = N; i >= 0; i--) l.lineTo(re[i][0], re[i][1]); l.closePath(); l.fill();
    /* heller Kern: Linie leicht zur Innenkante versetzt */
    const kante = seite < 0 ? re : li;
    for (let i = 1; i <= N; i++) {
      const t = i / N, a = b.k * glatt(0.12, 0.3, t) * (1 - glatt(0.7, 1.0, t));
      const q0 = [(pts[i - 1][0] * 2 + kante[i - 1][0]) / 3, (pts[i - 1][1] * 2 + kante[i - 1][1]) / 3], q1 = [(pts[i][0] * 2 + kante[i][0]) / 3, (pts[i][1] * 2 + kante[i][1]) / 3];
      k.strokeStyle = rgba(hell, 1.0 * a); k.lineWidth = 3 + 5 * (1 - t);
      k.beginPath(); k.moveTo(q0[0], q0[1]); k.lineTo(q1[0], q1[1]); k.stroke();
    }
  }
  ctx.save(); ctx.globalCompositeOperation = 'lighter';
  ctx.filter = 'blur(60px)'; ctx.drawImage(lagen, 0, 0);
  ctx.filter = 'blur(16px)'; ctx.drawImage(lagen, 0, 0);
  ctx.filter = 'blur(3px)'; ctx.drawImage(lagen, 0, 0);
  ctx.filter = 'blur(10px)'; ctx.drawImage(kerne, 0, 0);
  ctx.filter = 'none'; ctx.drawImage(kerne, 0, 0);
  ctx.restore();
}
const BAENDER = [
  { p: [[330, 1600], [40, 1400], [-40, 1000], [150, 690]], w: 320, k: 1.0 },
  { p: [[180, 1600], [-40, 1350], [0, 1050], [250, 900]], w: 230, k: 0.9 },
  { p: [[60, 1550], [-80, 1050], [-20, 600], [210, 420]], w: 150, k: 0.7 },
  { p: [[460, 1620], [300, 1480], [250, 1330], [370, 1210]], w: 160, k: 0.8 },
];

/* dünne, gewundene Lichtschweife nach Spezifikation 3.1: Kern 1 bis 3 pt, Schleier bis 18 pt.
   Sie steigen neben der Klaviatur auf, bleiben in der Mitte (25 bis 58 % Höhe) am Rand und schwingen oben zur Mitte. */
function schweife(ctx, seite, pal, rnd) {
  const sx = (x) => (seite < 0 ? x : PW - x);
  const kern = leinwand(PW, PH), k = kern.getContext('2d'); k.globalCompositeOperation = 'lighter'; k.lineCap = 'round'; k.lineJoin = 'round';
  const SCHWEIFE = [
    { x0: 330, y0: 1500, amp: 85, f: 7.5, ph: 0.0, xo: 480, yo: 160, w: 6, a: 1.0, r: 90 },
    { x0: 250, y0: 1520, amp: 65, f: 10.5, ph: 1.9, xo: 380, yo: 300, w: 4, a: 0.85, r: 55 },
    { x0: 160, y0: 1540, amp: 50, f: 5.5, ph: 3.4, xo: 260, yo: 440, w: 3, a: 0.7, r: 120 },
  ];
  const schleierL = leinwand(PW, PH), sl = schleierL.getContext('2d'); sl.globalCompositeOperation = 'lighter'; sl.lineCap = 'round';
  for (const S of SCHWEIFE) {
    const N = 300, pts = [];
    for (let i = 0; i <= N; i++) {
      const t = i / N, y = S.y0 + (S.yo - S.y0) * t;
      const zurMitte = glatt(600, S.yo, y);            /* oben zur Mitte */
      const vonUnten = glatt(1150, S.y0, y);           /* unten noch innen neben der Klaviatur */
      const rand = S.r + 40 * Math.sin(t * 3.1 + S.ph * 1.7);
      let x = rand + (S.x0 - rand) * vonUnten;
      x = x * (1 - zurMitte) + S.xo * zurMitte;
      const welle = Math.sin(t * S.f + S.ph) * S.amp * (0.5 + 0.5 * Math.sin(t * 2.3 + S.ph * 2)) * (1 - 0.5 * zurMitte);
      pts.push([sx(Math.max(10, x + welle + (rauschen(t * 5, S.ph * 3) - 0.5) * 50)), y]);
    }
    for (let i = 1; i <= N; i++) {
      const t = i / N;
      const c = farbVerlauf(pal, t), a = S.a * glatt(0, 0.08, t) * (1 - glatt(0.82, 1, t));
      k.strokeStyle = rgba(c, a); k.lineWidth = S.w * (1 - 0.45 * t);
      k.beginPath(); k.moveTo(pts[i - 1][0], pts[i - 1][1]); k.lineTo(pts[i][0], pts[i][1]); k.stroke();
      /* farbiger Schleier: breiter, schwach */
      sl.strokeStyle = rgba(c, a * 0.045); sl.lineWidth = 26 + 24 * Math.sin(t * 5 + S.ph) ** 2;
      sl.beginPath(); sl.moveTo(pts[i - 1][0], pts[i - 1][1]); sl.lineTo(pts[i][0], pts[i][1]); sl.stroke();
    }
  }
  ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.filter = 'blur(22px)'; ctx.drawImage(schleierL, 0, 0); ctx.restore();
  ctx.save(); ctx.globalCompositeOperation = 'lighter';
  ctx.filter = 'blur(30px)'; ctx.globalAlpha = 0.8; ctx.drawImage(kern, 0, 0);
  ctx.filter = 'blur(10px)'; ctx.globalAlpha = 0.7; ctx.drawImage(kern, 0, 0); ctx.globalAlpha = 1;
  ctx.filter = 'blur(3px)'; ctx.drawImage(kern, 0, 0);
  ctx.filter = 'none'; ctx.drawImage(kern, 0, 0);
  ctx.restore();
}
const LINKS = [[241, 125, 250], [254, 171, 38], [254, 227, 131], [254, 171, 38], [241, 125, 250]];
const RECHTS = [[139, 92, 246], [47, 123, 255], [44, 223, 253], [47, 123, 255], [139, 92, 246]];

/* feine Schleier oben */
function schleier(ctx, rnd) {
  const lagen = leinwand(PW, PH), l = lagen.getContext('2d'); l.globalCompositeOperation = 'lighter';
  const gruppe = (p0, p1, p2, p3, pal, n, streu) => {
    for (let i = 0; i < n; i++) {
      const j = () => (rnd() - 0.5) * streu;
      const a = [p0[0] + j(), p0[1] + j()], b = [p1[0] + j(), p1[1] + j()], c = [p2[0] + j(), p2[1] + j()], d = [p3[0] + j(), p3[1] + j()];
      const pts = []; for (let k = 0; k <= 80; k++) pts.push(bezier(a, b, c, d, k / 80));
      const hell = 0.05 + Math.pow(rnd(), 2) * 0.3, w = 0.8 + Math.pow(rnd(), 3) * 5;
      faden(l, pts, (t) => farbVerlauf(pal, t), () => w, (t) => hell * Math.sin(Math.PI * t) ** 1.5);
    }
  };
  gruppe([-50, 640], [160, 260], [420, 160], [760, 60], [[255, 160, 60], [200, 70, 200], [140, 70, 255], [90, 90, 255]], 26, 70);
  gruppe([1130, 820], [980, 420], [880, 200], [560, 70], [[120, 220, 255], [70, 130, 255], [120, 70, 240], [190, 80, 230]], 26, 70);
  gruppe([1120, 360], [900, 300], [760, 260], [600, 330], [[120, 200, 255], [90, 110, 255], [150, 80, 240], [150, 80, 240]], 12, 40);
  ctx.save(); ctx.globalCompositeOperation = 'lighter';
  ctx.filter = 'blur(18px)'; ctx.drawImage(lagen, 0, 0);
  ctx.filter = 'none'; ctx.drawImage(lagen, 0, 0);
  ctx.restore();
}

function hintergrundMalen(c) {
  const ctx = c.getContext('2d'), rnd = zufall(9090);
  const g = ctx.createLinearGradient(0, 0, 0, PH);
  g.addColorStop(0, '#040113'); g.addColorStop(0.12, '#0c0a35'); g.addColorStop(0.4, '#0e0719'); g.addColorStop(0.72, '#120a24'); g.addColorStop(1, '#0a0716');
  ctx.fillStyle = g; ctx.fillRect(0, 0, PW, PH);
  nebel(ctx, { skala: 2.6, ox: 1, oy: 5, unten: 0.5, oben: 0.92, staerke: 0.3, f1: [120, 50, 200], f2: [60, 70, 210], maske: (y) => 0.35 + 0.65 * glatt(0.75, 0.1, Math.abs(y - 0.4)) });
  nebel(ctx, { skala: 5, ox: 9, oy: 2, unten: 0.58, oben: 0.95, staerke: 0.18, f1: [200, 60, 170], f2: [90, 60, 230], maske: (y) => 0.6 });
  ctx.save(); ctx.globalCompositeOperation = 'lighter';
  /* blaue Lichtquelle oben Mitte, Glut über der Klaviatur, schwache Randzonen */
  ctx.save(); ctx.translate(PW / 2, 0); ctx.scale(1.4, 0.7); leuchte(ctx, 0, 0, 560, [40, 40, 220], 0.45); ctx.restore();
  leuchte(ctx, PW / 2, 1520, 520, [150, 60, 60], 0.22);
  leuchte(ctx, 0, 1100, 420, [120, 20, 50], 0.18);
  leuchte(ctx, PW, 1100, 420, [20, 30, 140], 0.14);
  ctx.restore();
  sterne(ctx, 220, rnd, [0, 0, PW, PH * 0.7], [[255, 255, 255], [200, 210, 255], [255, 220, 200]], [0.5, 1.8], [0.15, 0.6]);
  schweife(ctx, -1, LINKS, rnd);
  schweife(ctx, 1, RECHTS, rnd);
  /* Mitte für Logo und Schrift abdunkeln */
  const m = ctx.createRadialGradient(PW / 2, 800, 60, PW / 2, 800, 520);
  m.addColorStop(0, 'rgba(8,7,16,0.62)'); m.addColorStop(0.6, 'rgba(8,7,16,0.35)'); m.addColorStop(1, 'rgba(8,7,16,0)');
  ctx.fillStyle = m; ctx.fillRect(0, 0, PW, PH);
  /* Ring kommt jetzt vom Logo selbst (Orbit-Marke), deshalb hier keiner mehr */
  if (location.search.indexOf("ring") >= 0) bogen(ctx);
  /* Sternenstaub oben, Funkenregen über den Brennpunkten (Zone 49 bis 53 % bleibt frei) */
  funken(ctx, 30, rnd, (r) => [r() * PW, r() * PH * 0.45], [[255, 170, 60], [90, 170, 255]], 0.6);
  funken(ctx, 45, rnd, (r) => [PW * 0.32 + (r() - 0.5) * 220, PH * (0.6 + r() * 0.17), -Math.PI / 2], [[255, 170, 60], [255, 210, 130]], 0.8);
  funken(ctx, 45, rnd, (r) => [PW * 0.71 + (r() - 0.5) * 220, PH * (0.6 + r() * 0.17), -Math.PI / 2], [[90, 180, 255], [170, 230, 255]], 0.8);
}

export async function start(ebene) {
  const bg = leinwand(); hintergrundMalen(bg);
  const glc = ebene(1), vg = ebene(2);
  if (/nurBg/.test(location.search)) { vg.getContext('2d').drawImage(bg, 0, 0); return; }
  const ctx3 = renderer3d(glc); const { r, scene } = ctx3;
  hintergrund(scene, bg);
  umgebung(r, scene, [
    { w: 3, h: 2, p: [-3, 1.5, 1], c: 0xff7a20, k: 2.5 }, { w: 3, h: 2, p: [3, 1.5, 1], c: 0x2a80ff, k: 2.5 },
    { w: 6, h: 1, p: [0, 3, -2], c: 0x9a50ff, k: 1.5 }, { w: 4, h: 1.5, p: [0, 1, 3], c: 0xffffff, k: 1.2 }]);
  const kb = klaviatur(-16, 16, { versatz: -0.5 * 0.02345 + 0.0117, envW: 0.8, hinterH: 0.024, weiss: 0xd2cae0 });
  scene.add(kb.g);
  /* Spiegelung: gespiegelte Kopie unter dem Boden, abgedunkelt durch eine halbdurchsichtige Bodenfläche */
  const boden = -0.0285;
  /* Glasboden nur vor der Klaviatur, nach vorne dunkler werdend */
  const gc = leinwand(16, 256), gx = gc.getContext('2d'), gg = gx.createLinearGradient(0, 0, 0, 256);
  gg.addColorStop(0, 'rgba(8,7,14,0.5)'); gg.addColorStop(1, 'rgba(8,7,14,1)'); gx.fillStyle = gg; gx.fillRect(0, 0, 16, 256);
  const glas = new THREE.Mesh(new THREE.PlaneGeometry(3, 0.5), new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(gc), transparent: true, depthWrite: false, toneMapped: false }));
  glas.rotation.x = -Math.PI / 2; glas.position.set(0, boden + 0.0002, 0.25 + 0.001); scene.add(glas);

  /* Licht: links warm, rechts kalt, oben violett */
  scene.add(new THREE.HemisphereLight(0x8a70ff, 0x100818, 0.08));
  const pl = (c, i, p) => { const l = new THREE.PointLight(c, i, 0, 2); l.position.set(...p); scene.add(l); return l; };
  pl(0xff7a1a, 0.16, [-0.15, 0.13, -0.06]); pl(0xff5a10, 0.12, [-0.3, 0.08, -0.1]);
  pl(0x2a90ff, 0.16, [0.15, 0.13, -0.06]); pl(0x2a60ff, 0.12, [0.3, 0.08, -0.1]);
  /* Bildanteil -> Welt-x auf Höhe der Tasten (halbe sichtbare Breite dort ca. 0,155) */
  const UMX = (u) => (u - 0.5) * 0.31;
  pl(0xd8c0ff, 0.015, [0, 0.14, -0.08]);
  /* Brennpunkte bei 32 % und 71 % Bildbreite: Tasten dort kräftig angestrahlt */
  pl(0xff8a30, 0.07, [UMX(0.32), 0.03, -0.07]); pl(0x40a0ff, 0.07, [UMX(0.71), 0.03, -0.07]);
  const dl = new THREE.DirectionalLight(0xc8b0ff, 0.25); dl.position.set(0, 1, 0.6); scene.add(dl);
  /* einige Tasten glimmen in der Seitenfarbe */
  for (const t of kb.tasten) {
    if (t.schwarz) continue;
    const u = t.x;
    if (u < -0.03) leuchtTaste(t, 0xff6a10, 0.04 + 0.14 * glatt(-0.03, -0.2, u));
    if (u > 0.03) leuchtTaste(t, 0x2a7aff, 0.04 + 0.14 * glatt(0.03, 0.2, u));
  }
  const spiegel = kb.g.clone(); spiegel.scale.y = -1; spiegel.position.y = 2 * boden; scene.add(spiegel);
  /* Leuchtkante vorne */
  const kante = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.0015, 0.002), new THREE.MeshBasicMaterial({ color: new THREE.Color(0xc8a0ff).multiplyScalar(2.2), toneMapped: false }));
  kante.position.set(0, -0.0225, 0.004); scene.add(kante);

  const F = 1.72;
  const cam = new THREE.PerspectiveCamera(50, W / (H * F), 0.01, 20);
  cam.setViewOffset(W, H * F, 0, 0, W, H);
  const abst = 1.05, wink = 0.36;
  cam.position.set(0, Math.sin(wink) * abst, -0.07 + Math.cos(wink) * abst); cam.lookAt(0, 0, -0.07);
  nachbearbeitung(ctx3, scene, cam, { staerke: 0.35, radius: 0.5, schwelle: 0.97 });
  ctx3.comp.render();
  await warten(50);

  /* Vordergrund: Lichtschein über der Klaviatur und Ränder */
  const c = vg.getContext('2d');
  c.save(); c.globalCompositeOperation = 'lighter';
  /* zwei Lichtsäulen über den Brennpunkten, bis etwa 67 % Höhe */
  const saeule = (x, f, hell) => {
    const y1 = PH * 0.785, y0 = PH * 0.665;
    const g = c.createLinearGradient(0, y0, 0, y1);
    g.addColorStop(0, rgba(f, 0)); g.addColorStop(0.6, rgba(f, 0.35)); g.addColorStop(1, rgba(hell, 0.9));
    c.fillStyle = g; c.filter = 'blur(18px)'; c.fillRect(x - 40, y0, 80, y1 - y0);
    c.filter = 'blur(4px)'; c.fillRect(x - 9, y0 + 40, 18, y1 - y0 - 40);
    c.filter = 'none';
    const g2 = c.createLinearGradient(0, y0 + 60, 0, y1); g2.addColorStop(0, rgba(hell, 0)); g2.addColorStop(1, rgba([255, 255, 255], 0.9));
    c.fillStyle = g2; c.fillRect(x - 2, y0 + 60, 4, y1 - y0 - 60);
    leuchte(c, x, y1, 200, f, 0.55); leuchte(c, x, y1, 60, hell, 0.8);
  };
  saeule(PW * 0.32, [255, 120, 30], [255, 210, 140]);
  saeule(PW * 0.71, [47, 123, 255], [170, 235, 255]);
  /* helle Lichtlinie über der Tastenoberkante bei 78,5 % */
  const ly = PH * 0.785, lg = c.createLinearGradient(0, 0, PW, 0);
  lg.addColorStop(0, 'rgba(255,150,170,0.5)'); lg.addColorStop(0.32, 'rgba(255,220,170,1)'); lg.addColorStop(0.5, 'rgba(255,240,215,1)'); lg.addColorStop(0.71, 'rgba(180,215,255,1)'); lg.addColorStop(1, 'rgba(117,164,254,0.5)');
  c.fillStyle = lg; c.filter = 'blur(14px)'; c.fillRect(0, ly - 10, PW, 20);
  c.filter = 'blur(3px)'; c.fillRect(0, ly - 3, PW, 6); c.filter = 'none';
  c.fillStyle = 'rgba(255,252,248,0.9)'; c.fillRect(0, ly - 1.2, PW, 2.4);
  /* helle Flecken im Spiegelboden unter den Brennpunkten */
  leuchte(c, PW * 0.32, 1835, 260, [242, 112, 43], 0.6);
  leuchte(c, PW * 0.71, 1835, 260, [60, 140, 255], 0.6);
  leuchte(c, PW * 0.32, 1835, 70, [255, 200, 140], 0.6);
  leuchte(c, PW * 0.71, 1835, 70, [199, 253, 255], 0.6);
  leuchte(c, PW / 2, 1600, 260, [220, 190, 255], 0.12);
  c.restore();
  vignette(c, 0.5);
}
