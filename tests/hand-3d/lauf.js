/* Wie lange ist der Daumen bei einem Daumenwechsel von oben verdeckt? Ohne Browser, je Hand auf- und abwärts getrennt (27.12.2026, Runde 6).
   node tests/hand-3d/lauf.js [Stück] [bis Sekunde] [liste]      Vorgabe: Übungsstück tests/hand-weich/lehrer.json bis 34 s. KT_HAND=<andere kthand3d.js>, KT_HP='{"ueber":0}' andere Stellwerte
   Wechsel:  „unter“ = Daumen spielt nach Finger 2 bis 4 die Taste jenseits davon, „über“ = Finger 2 bis 4 spielt nach dem Daumen die Taste diesseits (aus den Noten erkannt, Abstand bis 0,7 s).
   verdeckt: die Daumenkuppe liegt unter dem Zeigefinger oder jenseits seiner Linie (dieselbe Regel wie daumen.js), gemessen 60 mal je Sekunde. Jede verdeckte Strecke zählt zum nächsten Wechsel (bis 0,8 s Abstand).
   Je Richtung: Zahl der Wechsel, verdeckte Zeit je Wechsel, längste Strecke am Stück. Ziel des Auftrags vom 27.12.: höchstens 0,25 s je Wechsel, abwärts kommt der Daumen sofort wieder seitlich hervor.
   Stand 27.12. Runde 6 (Fassung A): rechts abwärts 0,61 s je Wechsel und 1,47 s am Stück, rechts aufwärts 0,62 s. Ohne Untersetzen (fff2e93): 0,06 und 0,02 s.
   Runde 7: rechts abwärts 0,38 s (0,50 s am Stück), aufwärts 0,43 s, links 0,38 und 0,35 s. Was noch fehlt und warum, steht in LIES-MICH.txt. */
const fs = require('fs'), path = require('path'), R = path.join(__dirname, '../..'); require(process.env.KT_HAND ? path.resolve(process.env.KT_HAND) : R + '/kthand3d.js'); const W = globalThis.KTHand3d; Object.assign(W.HP, JSON.parse(process.env.KT_HP || '{}'));
const K = require(R + '/tests/fingersatz/kern.js')(), S = [1, 3, 6, 8, 10], bl = p => S.includes(p % 12), wl = []; let w0 = 0; for (let p = 0; p < 128; p++) { wl[p] = bl(p) ? w0 - .29 : w0; if (!bl(p)) w0++; } const kU = p => wl[p] + (bl(p) ? 0 : .5);
function seg(p, a, b) { const x = b[0] - a[0], y = b[1] - a[1], t = Math.max(0, Math.min(1, ((p[0] - a[0]) * x + (p[1] - a[1]) * y) / (x * x + y * y))); return Math.hypot(p[0] - a[0] - t * x, p[1] - a[1] - t * y); }
const id = process.argv[2] || 'lehrer', bis = +(process.argv[3] || 34), liste = process.argv[4];
const datei = [R + '/beispiel/s-' + id + '.json', R + '/beispiel/' + id + '.json', R + '/tests/hand-weich/' + id + '.json'].find(f => fs.existsSync(f));
const n = JSON.parse(fs.readFileSync(datei)).n.filter(q => q[0] < bis); let mid = 0; n.forEach(q => mid += kU(q[2]) / n.length);
for (const h of [1, 0]) { const N = K.rechne(n.filter(q => q[3] === h).map(q => ({ s: q[0], e: q[1], p: q[2] })), h ? 'R' : 'L').filter(q => q.hf).map(q => ({ s: q.s, e: q.e, u: kU(q.p), bl: bl(q.p), f: q.hf - 1 })); if (N.length < 2) continue;
  const sd = h ? 1 : -1, P = W.plan(N.map(x => ({ ...x })), sd, mid, 7.6), WX = [];   /* Wechsel: [Zeit des zweiten Tons, Art, Tonhöhe steigt] */
  N.forEach((b, i) => { const a = N[i - 1]; if (!a || b.s - a.s > .7 || b.s - a.s < .03) return; if (b.f === 0 && a.f >= 1 && a.f <= 3 && (b.u - a.u) * sd > 0) WX.push([b.s, 'unter', b.u > a.u]); if (a.f === 0 && b.f >= 1 && b.f <= 3 && (b.u - a.u) * sd < 0) WX.push([b.s, 'über', b.u > a.u]); });
  const Z = {}; let ab = null; const zu = [];
  for (let t = N[0].s - .2; t < bis; t += 1 / 60) { const o = W.hand(P, { t, w: 0, kw: 1, kt: 0, kh: 7.6, SX: u => u }), J = W.joints(o).J, d = J[0][3], g = J[1];
    const nah = Math.min(seg(d, g[0], g[1]), seg(d, g[1], g[2]), seg(d, g[2], g[3])), innen = d[0] > g[0][0] + (d[1] - g[0][1]) * (g[3][0] - g[0][0]) / (g[3][1] - g[0][1]);
    if (nah < .17 || innen) { if (ab === null) ab = t; } else if (ab !== null) { zu.push([ab, t]); ab = null; } } if (ab !== null) zu.push([ab, bis]);
  for (const w of WX) { const k = (w[2] ? 'aufwärts' : 'abwärts') + ' ' + w[1]; (Z[k] = Z[k] || { n: 0, t: 0, m: 0, L: [] }).n++; }
  for (const q of zu) { let best = null, bd = 1e9; for (const w of WX) { const d = w[0] < q[0] ? q[0] - w[0] : w[0] > q[1] ? w[0] - q[1] : 0; if (d < bd) { bd = d; best = w; } } const k = best && bd < .8 ? (best[2] ? 'aufwärts' : 'abwärts') + ' ' + best[1] : 'ohne Wechsel'; const z = Z[k] = Z[k] || { n: 0, t: 0, m: 0, L: [] }; z.t += q[1] - q[0]; z.m = Math.max(z.m, q[1] - q[0]); z.L.push(q[0].toFixed(2) + '-' + q[1].toFixed(2)); }
  for (const k of Object.keys(Z).sort()) { const z = Z[k]; console.log((h ? 'rechts ' : 'links  ') + k.padEnd(16), 'Wechsel', String(z.n).padStart(2), ' verdeckt je Wechsel', z.n ? (z.t / z.n).toFixed(2) + ' s' : '   -  ', ' längste Strecke', z.m.toFixed(2) + ' s', ' verdeckt gesamt', z.t.toFixed(2) + ' s', liste ? ' ' + z.L.join(' ') : ''); } }
