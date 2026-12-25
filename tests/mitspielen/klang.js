// Klang für die Mikrofon-Prüfungen in diesem Ordner: echte Klaviertöne der App, Hall wie im Zimmer, Klopfen, schnelle Übungsstücke. Braucht ffmpeg.
const fs = require('fs'), path = require('path'), os = require('os'), { execFileSync } = require('child_process');
const R = path.resolve(process.env.WB_APP || path.join(__dirname, '../..')), SR = +process.env.KT_SR || 48000;   /* KT_SR=44100 oder 96000: so schnell tastet das Mikrofon ab */
global.window = global;
/* KT_KLAVIER=<Ordner>: fremdes Klavier statt der App-Töne. Darin je Probe <Midi>_<Stärke 0 bis 2>.f32, 48000 Hz, mono, Einsatz am Anfang (bauen: hoer_ki.py proben) */
const FREMD = process.env.KT_KLAVIER, STIMM = (+process.env.KT_CENT || 0) / 100;   /* KT_CENT=-30: das ganze Klavier ist so viele Cent verstimmt */
 let LAGEN;
let B, K, seed = 7; const rnd = () => (seed = (seed * 1103515245 + 12345) & 0x7fffffff) / 0x7fffffff, saat = (n) => { seed = n; };
function fremd() {
  LAGEN = {}; const alle = [];
  for (const n of fs.readdirSync(FREMD)) { const m = /^(\d+)_(\d)\.f32$/.exec(n); if (!m) continue; const b = fs.readFileSync(path.join(FREMD, n)); let x = new Float32Array(b.buffer.slice(b.byteOffset, b.byteOffset + b.length)); if (SR !== 48000) { const q = 48000 / SR, y = new Float32Array(x.length / q - 2 | 0); for (let i = 0; i < y.length; i++) { const j = i * q | 0, z = i * q - j; y[i] = x[j] * (1 - z) + x[j + 1] * z; } x = y; } let g = 0; for (const y of x) g = Math.max(g, Math.abs(y)); alle.push(g); (LAGEN[m[2]] = LAGEN[m[2]] || {})[m[1]] = x; }
  const g = 0.28 / alle.sort((a, b) => a - b)[alle.length >> 1]; for (const l in LAGEN) for (const p in LAGEN[l]) LAGEN[l][p] = LAGEN[l][p].map((y) => y * g);
  return LAGEN[Object.keys(LAGEN)[0]];
}
function klang() {   /* piano/*.mp3 einmal in rohe Werte wandeln */
  if (FREMD) return fremd();
  const d = path.join(os.tmpdir(), 'kt-mitspielen'); fs.mkdirSync(d, { recursive: true }); const B = {};
  for (const n of fs.readdirSync(R + '/piano').filter((x) => x.endsWith('.mp3'))) {
    const z = path.join(d, n + (SR === 48000 ? '' : '.' + SR) + '.f32'); if (!fs.existsSync(z)) { execFileSync('ffmpeg', ['-v', 'error', '-y', '-i', R + '/piano/' + n, '-ac', '1', '-ar', String(SR), '-t', '5', '-f', 'f32le', z + '.neu']); fs.renameSync(z + '.neu', z); }
    const m = /^([A-G])(s?)(\d)/.exec(n), b = fs.readFileSync(z);
    B[12 * (+m[3] + 1) + { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 }[m[1]] + (m[2] ? 1 : 0)] = new Float32Array(b.buffer.slice(b.byteOffset, b.byteOffset + b.length - b.length % 4));
  }
  return B;
}
/* Hall, dünner Bass wie über ein Handy-Mikrofon. Merkt sich den Zustand, damit auch Pakete nacheinander gehen */
function raumNeu() {
  const D = [1557, 1617, 1491, 1422, 1277, 1356].map((x) => ({ b: new Float32Array(x * 2), i: 0 })), a = 1 / (1 + 2 * Math.PI * 180 / SR); let y = 0, xp = 0;
  return (o) => {
    for (let i = 0; i < o.length; i++) { let s = 0; for (const d of D) { const q = d.b[d.i]; d.b[d.i] = o[i] * 0.25 + q * 0.8; d.i = (d.i + 1) % d.b.length; s += q; } const x = o[i] + s * 0.12; y = a * (y + x - xp); xp = x; o[i] = y; }
  };
}
/* KT_WIE=pedal,laut,... Dinge aus dem echten Leben, die in den Modi fehlen: pedal (alles klingt nach), laut (Mikrofon übersteuert), leise, agc und ns (Handy regelt
   die Lautstärke nach, dämpft Leises weg), dazu in warten.js: beide (die andere Hand spielt mit), eilig (15 % schneller als das Stück), roll (Akkorde bis 45 ms auseinander),
   liste (der Import hat sich geirrt: 4 % Töne zu viel, meist eine Oktave darüber, 3 % fehlen, gespielt wird das richtige Stück) */
const WIE = (process.env.KT_WIE || '').split(',').filter(Boolean), wie = (n) => WIE.includes(n);
function handyNeu() {
  let e = 1e-4, g = 1, r = 1e-3;
  return (x) => { for (let i = 0; i < x.length; i++) {
    let y = x[i] * (wie('laut') ? 6 : wie('leise') ? 0.08 : 1); const a = Math.abs(y);
    if (wie('agc')) { e += (a > e ? 0.002 : 0.00001) * (a - e); g += 0.0005 * (Math.min(20, 0.15 / Math.max(e, 1e-3)) - g); y *= g; }
    if (wie('ns')) { r += (a > r ? 0.01 : 0.00015) * (a - r); y *= Math.min(1, Math.max(0.05, (r / 0.02) ** 1.5)); }
    x[i] = Math.max(-1, Math.min(1, y));
  } };
}
function ton(out, p, t, te, vel) {
  if (!B) { B = klang(); K = Object.keys(B).map(Number); }
  let Q = B, KQ = K; if (LAGEN) { const l = Object.keys(LAGEN); Q = LAGEN[l[Math.min(l.length - 1, Math.max(0, (vel - 0.35) / 0.3 * l.length | 0))]]; KQ = Object.keys(Q).map(Number); }
  let b = KQ[0]; KQ.forEach((k) => { if (Math.abs(k - p) < Math.abs(b - p)) b = k; }); const s = Q[b], r = Math.pow(2, (p - b + STIMM) / 12), i0 = Math.round(t * SR), hold = Math.max(te, t + 0.12) + (wie('pedal') ? 2.5 : 0), n = Math.min((hold - t + 0.6) * SR, s.length / r - 2) | 0;
  for (let i = 0; i < n; i++) { const x = i * r, j = x | 0, f = x - j, tt = t + i / SR; if (i0 + i >= 0 && i0 + i < out.length) out[i0 + i] += (s[j] * (1 - f) + s[j + 1] * f) * vel * (tt > hold ? Math.exp(-(tt - hold) / 0.07) : 1); }
}
/* Knöchel auf Holz: kurzes Rauschen, tief gefiltert, dazu ein dumpfer Ton */
function klopf(out, t) { let y = 0; for (let i = 0, i0 = t * SR | 0; i < SR * 0.12 && i0 + i < out.length; i++) { y += 0.12 * ((rnd() * 2 - 1) - y); out[i0 + i] += (y * 1.2 + 0.25 * Math.sin(2 * Math.PI * 190 * i / SR)) * Math.exp(-i / SR / 0.02); } }
function griffe(N) { const E = []; N.sort((x, y) => x[0] - y[0]).forEach((n) => { const l = E[E.length - 1]; if (l && n[0] - l.t < 0.06) l.ns.push(n); else E.push({ t: n[0], ns: [n] }); }); return E.map((e) => ({ t: e.t, ps: [...new Set(e.ns.map((n) => n[2]))], ns: e.ns })); }
/* eine gesprochene Silbe: Stimmbänder mit gleitender Höhe, zwei Formanten */
function silbe(out, t) {
  const f0 = 100 + 130 * rnd(), f1 = f0 * (0.8 + 0.45 * rnd()), A1 = 350 + 450 * rnd(), A2 = 900 + 1300 * rnd(), d = 0.14 + 0.14 * rnd(), i0 = t * SR | 0; let ph = 0;
  for (let i = 0; i < d * SR && i0 + i < out.length; i++) { const x = i / SR / d, f = f0 + (f1 - f0) * x; ph += f / SR; let y = 0; for (let h = 1; h < 24; h++) { const q = h * f, g = 1 / (1 + ((q - A1) / 90) ** 2) + 0.5 / (1 + ((q - A2) / 140) ** 2) + 0.03; y += g * Math.sin(2 * Math.PI * h * ph) / Math.sqrt(h); } out[i0 + i] += 0.09 * y * Math.sin(Math.PI * Math.min(1, x * 1.02)) ** 0.5; }
}
/* schnelle Stücke, die in der Sammlung fehlen: [Beginn, Ende, Ton, Hand]. ms ist der Abstand von Ton zu Ton */
function schnell(ms) {
  const d = ms / 1000, aus = [], leiter = [0, 2, 4, 5, 7, 9, 11, 12, 14, 16, 17, 19, 21, 23, 24], lege = (id, f) => { const n = []; for (let i = 0; i < 64; i++) f(i, (p, h, l) => n.push([i * d, (i + l) * d, p, h])); aus.push({ id: id + ms, n }); };
  lege('tonleiter', (i, t) => { const k = i % 28; t(60 + leiter[k < 15 ? k : 28 - k], 'R', 1); });
  lege('dreiklang', (i, t) => t([60, 64, 67, 72, 76, 72, 67, 64][i % 8] + [0, 5, 7, 0][(i >> 4) % 4], 'R', 1));
  lege('triller', (i, t) => t(i % 2 ? 74 : 72, 'R', 1));
  lege('repetition', (i, t) => t([67, 69, 71, 72][(i >> 2) % 4], 'R', 0.7));
  lege('melodieMitBass', (i, t) => { t([72, 74, 76, 77, 79, 77, 76, 74][i % 8], 'R', 1); if (i % 4 === 0) { t([48, 53, 55, 48][(i >> 2) % 4], 'L', 4); t([55, 60, 62, 55][(i >> 2) % 4], 'L', 4); } });
  return aus;
}
/* Hör-KI dazuladen, falls die geprüfte Fassung eine hat. KT_HOER=0 prüft die festen Regeln allein */
const netz = () => { if (process.env.KT_HOER !== '0' && fs.existsSync(R + '/kthoer.js')) require(R + '/kthoer.js'); };
const lieder = () => { if (!global.KT_SONGS) require(R + '/songs.js'); return global.KT_SONGS.concat(...[60, 80, 100, 125, 150, 200].map(schnell)); };
module.exports = { R, SR, klang, raumNeu, handyNeu, wie, ton, klopf, silbe, griffe, rnd, saat, lieder, netz };
