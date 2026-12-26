/* Haltung der räumlichen Hand in Zahlen, ohne Browser (26.12.2026, Vergleich mit dem Vorbild in weißen Tasten):
   node tests/hand-3d/haltung.js [Stück,Stück]     Richtung je Finger zum Mittelfinger, Spanne, sichtbare Länge, Kuppenbogen, Krümmung, Stauchung beim Anschlag
   KT_HAND=<andere kthand3d.js> und KT_HP='{"u":2.7}' rechnen Versuche, ohne das Repo zu ändern */
const fs = require('fs'), path = require('path'), R = path.join(__dirname, '../..');
require(process.env.KT_HAND ? path.resolve(process.env.KT_HAND) : R + '/kthand3d.js'); const W = globalThis.KTHand3d; if (process.env.KT_HP) Object.assign(W.HP, JSON.parse(process.env.KT_HP));
const K = require(R + '/tests/fingersatz/kern.js')(), S = [1, 3, 6, 8, 10], bl = p => S.includes(p % 12), wl = []; let w0 = 0; for (let p = 0; p < 128; p++) { wl[p] = bl(p) ? w0 - .29 : w0; if (!bl(p)) w0++; } const kU = p => wl[p] + (bl(p) ? 0 : .5);
global.window = {}; eval(fs.readFileSync(R + '/songs.js', 'utf8'));
function noten(id) { if (/^\d+$/.test(id)) return window.KT_SONGS[+id].n.map(r => [r[0], r[1], r[2], r[3] === 'R' ? 1 : 0]); const f = [R + '/beispiel/s-' + id + '.json', R + '/tests/hand-weich/' + id + '.json'].find(f => fs.existsSync(f)); return JSON.parse(fs.readFileSync(f)).n; }
const HR = 6.9;
function haende(id, bis) { const n = noten(id).filter(q => q[0] < (bis || 1e9)); let mid = 0; n.forEach(q => mid += kU(q[2]) / n.length); const out = [];
  for (const h of [0, 1]) { const N = K.rechne(n.filter(q => q[3] === h).map(q => ({ s: q[0], e: q[1], p: q[2] })), h ? 'R' : 'L').filter(q => q.hf).map(q => ({ s: q.s, e: q.e, u: kU(q.p), bl: bl(q.p), f: q.hf - 1 })); if (N.length < 2) { out.push(null); continue; } const sd = h ? 1 : -1, P = W.plan(N, sd, mid, HR); out.push({ N, P, sd }); } return out; }
function bild(H, t) { const o = W.hand(H.P, { t, w: 0, kw: 1, kt: 0, kh: HR, SX: u => u }), J = W.joints(o).J; return { o, J, S: J.map(f => f.map(j => [o.x + H.sd * j[0] * o.k, o.y - j[1] * o.k])) }; }
const q = (a, p) => { const s = a.slice().sort((x, y) => x - y); return s.length ? s[Math.min(s.length - 1, Math.floor(p * s.length))] : NaN; };
const f2 = x => (x >= 0 ? ' ' : '') + x.toFixed(2), deg = x => x.toFixed(0).padStart(4);
const ids = (process.argv[2] || '0,brindisi,minutenwalzer,sprung').split(',');
for (const id of ids) { let HH; try { HH = haende(id, 40); } catch (e) { console.log(id, 'FEHLT', String(e).slice(0, 80)); continue; }
  HH.forEach((H, h) => { if (!H) return; const N = H.N, t0 = N[0].s, t1 = Math.min(40, N[N.length - 1].e);
    const D = [[], [], [], [], []], C = [[], [], [], [], []], span = [], rot = [], ys = [], arc = [[], [], [], []], flug = [], knu = [], len = [[], [], [], [], []];
    for (let t = t0; t < t1; t += 1 / 30) { const b = bild(H, t), S = b.S, o = b.o; const dir = f => Math.atan2((S[f][3][0] - S[f][0][0]) * H.sd, -(S[f][3][1] - S[f][0][1])) * 57.3, dm = dir(2);
      // Daumen: Richtung der beiden Endglieder (Grundgelenk -> Kuppe), wie im Vorbild gemessen
      const dth = Math.atan2((S[0][3][0] - S[0][1][0]) * H.sd, -(S[0][3][1] - S[0][1][1])) * 57.3;
      D[0].push(-(dth - dm)); for (let f = 1; f < 5; f++) D[f].push((dir(f) - dm)); for (let f = 0; f < 5; f++) { C[f].push(o.P[f].c); len[f].push(Math.hypot(S[f][3][0] - S[f][f ? 0 : 1][0], S[f][3][1] - S[f][f ? 0 : 1][1])); }
      span.push(Math.abs(S[4][3][0] - S[0][3][0])); rot.push(o.rot * 57.3 * H.sd); ys.push(o.y); flug.push(o.flug || 0); knu.push(Math.hypot(S[4][0][0] - S[1][0][0], S[4][0][1] - S[1][0][1]));
      // Kuppenbogen im Handrahmen: wie weit liegen Kuppen hinter der Mittelfingerkuppe (entlang Mittelfingerrichtung)
      const ux = S[2][3][0] - S[2][0][0], uy = S[2][3][1] - S[2][0][1], ul = Math.hypot(ux, uy); [1, 3, 4, 0].forEach((f, i) => arc[i].push(((S[2][3][0] - S[f][3][0]) * ux + (S[2][3][1] - S[f][3][1]) * uy) / ul)); }
    // Anschlag: Bewegung der Kuppe relativ zur Hand und Krümmungsänderung
    const mv = [], dc = [], mvD = [], dcD = [], stau = []; for (const n of N) { const a = bild(H, n.s - 0.12), z = bild(H, n.s + 0.02), f = n.f; const loc = b => { const cr = Math.cos(b.o.rot), sr = Math.sin(b.o.rot), x = (b.S[f][3][0] - b.o.x), y = (b.S[f][3][1] - b.o.y); return [x * cr - y * sr, x * sr + y * cr]; }, A = loc(a), Z = loc(z); (f ? mv : mvD).push(Math.hypot(A[0] - Z[0], A[1] - Z[1])); (f ? dc : dcD).push(z.o.P[f].c - a.o.P[f].c); if (f) { const ln = b => Math.hypot(b.S[f][3][0] - b.S[f][0][0], b.S[f][3][1] - b.S[f][0][1]), l0 = ln(bild(H, n.s - 0.25)), l1 = ln(bild(H, n.s + 0.05)); stau.push(1 - l1 / l0); } }
    console.log(`${id} ${h ? 'R' : 'L'}  Töne ${N.length}  Knöchelbreite ${q(knu, .5).toFixed(2)}`);
    console.log(`   Richtung zum Mittelfinger (Grad, + = nach außen bei Daumen/Zeigef., sonst zum kl. Finger): Daumen ${deg(q(D[0], .1))}/${deg(q(D[0], .5))}/${deg(q(D[0], .9))}  Zeige ${deg(-q(D[1], .9))}/${deg(-q(D[1], .5))}/${deg(-q(D[1], .1))}  Ring ${deg(q(D[3], .1))}/${deg(q(D[3], .5))}/${deg(q(D[3], .9))}  Klein ${deg(q(D[4], .1))}/${deg(q(D[4], .5))}/${deg(q(D[4], .9))}`);
    console.log(`   Spanne Daumen- bis Kleinfingerkuppe p10/med/p90: ${q(span, .1).toFixed(2)}/${q(span, .5).toFixed(2)}/${q(span, .9).toFixed(2)}   sichtbare Länge med: D ${q(len[0], .5).toFixed(2)} Z ${q(len[1], .5).toFixed(2)} M ${q(len[2], .5).toFixed(2)} R ${q(len[3], .5).toFixed(2)} K ${q(len[4], .5).toFixed(2)}`);
    console.log(`   Kuppen hinter Mittelfingerkuppe (Tasten) med: Zeige ${q(arc[0], .5).toFixed(2)} Ring ${q(arc[1], .5).toFixed(2)} Klein ${q(arc[2], .5).toFixed(2)} Daumen ${q(arc[3], .5).toFixed(2)}`);
    console.log(`   Krümmung c med: ${C.map(c => q(c, .5).toFixed(2)).join(' ')}  p10..p90 Finger 2-5: ${q([].concat(C[1], C[2], C[3], C[4]), .1).toFixed(2)}..${q([].concat(C[1], C[2], C[3], C[4]), .9).toFixed(2)}`);
    console.log(`   Handdrehung Grad p5/med/p95: ${deg(q(rot, .05))}/${deg(q(rot, .5))}/${deg(q(rot, .95))}   Lage längs (Tasten) p5..p95: ${q(ys, .05).toFixed(2)}..${q(ys, .95).toFixed(2)} (Hub ${(q(ys, .95) - q(ys, .05)).toFixed(2)})  Flug>0.3: ${(100 * flug.filter(x => x > .3).length / flug.length).toFixed(1)} %`);
    console.log(`   Anschlag Finger 2-5: Kuppe wandert zur Hand med ${q(mv, .5).toFixed(2)} p90 ${q(mv, .9).toFixed(2)} Tasten, Krümmung ändert med ${f2(q(dc, .5))} |>0.05| bei ${(100 * dc.filter(x => Math.abs(x) > .05).length / Math.max(1, dc.length)).toFixed(0)} %   Daumen: Kuppe ${q(mvD, .5).toFixed(2)} p90 ${q(mvD, .9).toFixed(2)}, Krümmung ${f2(q(dcD, .5))}   Stauchung Finger 2-5 (sichtbare Länge 0,25 s vorher gegen Anschlag) med ${(100 * q(stau, .5)).toFixed(0)} % p90 ${(100 * q(stau, .9)).toFixed(0)} % max ${(100 * q(stau, .999)).toFixed(0)} %`);
  }); }
