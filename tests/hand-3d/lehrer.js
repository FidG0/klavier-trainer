/* Was ein Klavierlehrer an der Hand prüft, in Zahlen und ohne Browser (26.12.2026). Regeln und Quellen: tests/fingersatz/REGELN.md
   node tests/hand-3d/lehrer.js [liste]        KT_HAND=<andere kthand3d.js>, KT_HP='{"dluft":0.4}' andere Stellwerte, KT_APP=<anderer App-Ordner für den Fingersatz>, SCHULE=0 ohne Schulfingersatz
   Untersatz:  Daumen spielt nach Finger 2, 3 oder 4 die nächste Taste in Laufrichtung. „unter“: beim Anschlag liegt die Daumenkuppe unter der Handfläche, also jenseits des Zeigefingerknöchels
               (sonst ist die ganze Hand gesprungen und der Daumen steht wie immer neben der Hand). „bereit“: Abstand der Daumenkuppe zu ihrer Taste in dem Moment, in dem der Finger davor anschlägt (klein = vorbereitet).
   Übersatz:   Finger 3 oder 4 spielt nach dem Daumen die Taste jenseits des Daumens. „über“: der Daumen liegt beim Anschlag des Fingers noch unter der Handfläche.
   Ruck:       schnellste Bewegung der Hand rund um den Wechsel, in Tastenbreiten je Bild (1/60 s).
   Haltung:    Wölbung (Knöchel über Kuppe, in Tastenbreiten), Beugung im Mittel- und Endgelenk der Finger 2 bis 5 beim Anschlag (Grad, unter 0 = eingeknickt),
               Spreizung je Finger zum Mittelfinger (Grad), Drehung der Hand gegen den Unterarm (Grad).
   Enge Lage:  alle Töne der Hand innerhalb von 0,55 s liegen in höchstens fünf Tasten (Fünftonraum oder Lauf), ohne die zwei Anschläge eines Unter- oder Übersatzes (dort liegt der Daumen mit Absicht unter der Hand). Dann je Anschlag: Richtung von Daumen, Zeige-, Ring- und kleinem Finger
               zum Mittelfinger (Grad, plus = nach außen gespreizt, minus = zur Handmitte), Daumenkuppe neben dem Zeigefingerknöchel und Spanne Daumenkuppe bis Kleinfingerkuppe (Tasten, Mitte zu Mitte:
               fünf Nachbartasten sind 4,0). Ziel aus dem Vorbild: Daumen 2 bis 23°, Zeige 2 bis 8°, Ring 2 bis 5° innen, Klein 2 bis 7°, Daumen neben Knöchel 1,2 bis 1,6, Spanne rund 4 (mit Fingerbreite 4,4 bis 5,6).
   Griff:      Oktave mit 1 und 5: Winkel zwischen Zeige- und Ringfinger (die mittleren bleiben beisammen: nicht größer als in enger Lage) und Drehung der Hand (Ziel ab 15°, zum kleinen Finger hin).
               Weiter Griff gehalten: dasselbe für nacheinander angeschlagene, zusammen gehaltene Töne (gebrochener Akkord über die Oktave), dazu Mittel- bis Ringfinger (die zwei, die fast nie greifen). */
const fs = require('fs'), path = require('path'), R = path.join(__dirname, '../..');
require(process.env.KT_HAND ? path.resolve(process.env.KT_HAND) : R + '/kthand3d.js'); const W = globalThis.KTHand3d; Object.assign(W.HP, JSON.parse(process.env.KT_HP || '{}'));
const K = require(R + '/tests/fingersatz/kern.js')(process.env.KT_APP ? path.join(path.resolve(process.env.KT_APP), 'app.js') : null), SW = [1, 3, 6, 8, 10], bl = p => SW.includes(p % 12), wl = []; let w0 = 0; for (let p = 0; p < 128; p++) { wl[p] = bl(p) ? w0 - .29 : w0; if (!bl(p)) w0++; } const kU = p => wl[p] + (bl(p) ? 0 : .5);
global.window = {}; eval(fs.readFileSync(R + '/songs.js', 'utf8'));
const HR = 6.9, liste = process.argv.includes('liste'), ab = s => s.concat(s.slice(0, -1).reverse()), DUR = [0, 2, 4, 5, 7, 9, 11];
const leiter = (g, st, n) => { const r = []; for (let i = 0; i <= 7 * n; i++) r.push(g + 12 * Math.floor(i / 7) + st[i % 7]); return r; };
const folge = (ps, d) => ps.map((p, i) => [1 + i * d, 1 + i * d + d * .95, p]);
const FAELLE = [['C-Dur R', 1, folge(ab(leiter(60, DUR, 2)), .25)], ['C-Dur L', 0, folge(ab(leiter(48, DUR, 2)), .25)], ['H-Dur R', 1, folge(ab(leiter(59, DUR, 2)), .25)], ['H-Dur L', 0, folge(ab(leiter(47, DUR, 2)), .25)],
  ['Es-Dur R', 1, folge(ab(leiter(63, DUR, 2)), .25)], ['C-Dur schnell R', 1, folge(ab(leiter(60, DUR, 2)), .12)], ['Arpeggio C R', 1, folge(ab([60, 64, 67, 72, 76, 79, 84]), .25)], ['Arpeggio C L', 0, folge(ab([48, 52, 55, 60, 64, 67, 72]), .25)]];
const fuenf = g => { const s = [0, 2, 4, 5, 7, 5, 4, 2]; return s.concat(s, [0]).map(x => g + x); }, okt = g => [0, 2, 4, 5, 4, 2, 0].flatMap((x, i) => [[1 + i * .5, 1.45 + i * .5, g + x], [1 + i * .5, 1.45 + i * .5, g + x + 12]]);
FAELLE.push(['Fünfton R', 1, folge(fuenf(60), .3)], ['Fünfton L', 0, folge(fuenf(48), .3)], ['Fünfton D R', 1, folge(fuenf(62), .3)], ['Oktaven R', 1, okt(60)], ['Oktaven L', 0, okt(36)]);
window.KT_SONGS.slice(0, 1).forEach(s => { for (const h of [1, 0]) FAELLE.push([s.id + (h ? ' R' : ' L'), h, s.n.filter(r => r[3] === (h ? 'R' : 'L') && r[0] < 40).map(r => [r[0], r[1], r[2]])]); });
const q = (a, p) => { const s = a.slice().sort((x, y) => x - y); return s.length ? s[Math.min(s.length - 1, Math.floor(p * s.length))] : NaN; }, z1 = x => isNaN(x) ? '  -' : x.toFixed(1), z2 = x => isNaN(x) ? '  -' : x.toFixed(2);
function seg(p, a, b) { const x = b[0] - a[0], y = b[1] - a[1], t = Math.max(0, Math.min(1, ((p[0] - a[0]) * x + (p[1] - a[1]) * y) / (x * x + y * y))); return Math.hypot(p[0] - a[0] - t * x, p[1] - a[1] - t * y); }
/* Daumenkuppe von oben zu sehen: neben dem Zeigefinger, nicht unter ihm und nicht jenseits seiner Linie (dieselbe Regel wie daumen.js) */
function kuppe(J) { const d = J[0][3], g = J[1], nah = Math.min(seg(d, g[0], g[1]), seg(d, g[1], g[2]), seg(d, g[2], g[3])), innen = d[0] > g[0][0] + (d[1] - g[0][1]) * (g[3][0] - g[0][0]) / (g[3][1] - g[0][1]); return !(nah < .17 || innen); }
const G = { ks: 0, u: 0, un: 0, ue: 0, uen: 0, be: [], ru: [], pip: [], dip: [], knick: 0, an: 0, woe: [], sp: [[], [], [], [], []], rot: [], eng: [[], [], [], [], [], []], em: [], gm: [], gr: [], gs: [], hm: [], hz: [], hr: [] };
for (const [name, h, n] of FAELLE) {
  const sd = h ? 1 : -1, Nf = K.rechne(n.map(r => ({ s: r[0], e: r[1], p: r[2] })), h ? 'R' : 'L').filter(x => x.hf).map(x => ({ s: x.s, e: x.e, u: kU(x.p), bl: bl(x.p), f: x.hf - 1 })); if (Nf.length < 2) continue;
  let mid = 0; Nf.forEach(x => mid += x.u / Nf.length); const P = W.plan(Nf, sd, mid, HR);
  const bild = t => { const o = W.hand(P, { t, w: 0, kw: 1, kt: 0, kh: HR, SX: u => u }), J = W.joints(o).J; return { o, J, X: f => o.x + sd * J[f][3][0] * o.k }; };
  const Z = { ks: 0, u: 0, un: 0, ue: 0, uen: 0, be: [], ru: [], pip: [], dip: [], knick: 0, an: 0, woe: [], sp: [[], [], [], [], []], rot: [], eng: [[], [], [], [], [], []], em: [], gm: [], gr: [], gs: [], hm: [], hz: [], hr: [] }, aus = [];
  const wx = (a, b) => a && b && b.s - a.s <= .6 && (b.f === 0 && a.f >= 1 && (b.u - a.u) * sd > 0 || a.f === 0 && b.f >= 1 && (b.u - a.u) * sd < 0), WX = Nf.map((b, i) => wx(Nf[i - 1], b) || wx(b, Nf[i + 1]));   /* Anschlag gehört zu einem Unter- oder Übersatz */
  const allein = i => !(Nf[i - 1] && Nf[i].s - Nf[i - 1].s < .06) && !(Nf[i + 1] && Nf[i + 1].s - Nf[i].s < .06);
  Nf.forEach((b, i) => { const a = Nf[i - 1];
    /* Haltung beim Anschlag, Finger 2 bis 5 */
    const B = bild(b.s + .02); if (b.f) { const j = B.J[b.f], w = k => { const dx = j[k + 1][0] - j[k][0], dy = j[k + 1][1] - j[k][1]; return Math.atan2(-(j[k + 1][2] - j[k][2]), Math.hypot(dx, dy)) * 57.3; }, pip = w(1) - w(0), dip = w(2) - w(1);
      Z.pip.push(pip); Z.dip.push(dip); Z.an++; if (dip < -3) Z.knick++; Z.woe.push((j[0][2] - j[3][2])); }
    const dir = f => Math.atan2(B.J[f][3][0] - B.J[f][0][0], B.J[f][3][1] - B.J[f][0][1]) * 57.3, dm = dir(2); for (const f of [1, 3, 4]) Z.sp[f].push(Math.abs(dir(f) - dm)); Z.sp[0].push(Math.abs(Math.atan2(B.J[0][3][0] - B.J[0][1][0], B.J[0][3][1] - B.J[0][1][1]) * 57.3 - dm)); Z.rot.push(Math.abs(B.o.rot * 57.3));
    { const dD = Math.atan2(B.J[0][3][0] - B.J[0][1][0], B.J[0][3][1] - B.J[0][1][1]) * 57.3; let lo = b.u, hi = b.u, gl = 0; for (const x of Nf) { if (Math.abs(x.s - b.s) < .55) { lo = Math.min(lo, x.u); hi = Math.max(hi, x.u); } if (x !== b && Math.abs(x.s - b.s) < .04) gl = Math.max(gl, Math.abs(x.u - b.u)); }
      if (hi - lo <= 4.3 && !WX[i]) { Z.eng[0].push(dm - dD); Z.eng[1].push(dm - dir(1)); Z.eng[2].push(dir(3) - dm); Z.eng[3].push(dir(4) - dm); Z.eng[4].push((B.J[1][0][0] - B.J[0][3][0]) * B.o.k); Z.eng[5].push((B.J[4][3][0] - B.J[0][3][0]) * B.o.k); Z.em.push(dir(3) - dir(1)); }
      if (gl >= 6.5) { Z.gm.push(dir(3) - dir(1)); Z.gr.push(Math.abs(B.o.rot * 57.3)); Z.gs.push(B.o.rot * 57.3); }
      /* gehaltener weiter Griff (27.12.): Daumen und Ring- oder kleiner Finger nacheinander angeschlagen, die frühere Taste liegt noch, Abstand ab 6,5 Tasten (Für Elise links 5 2 1 über die Oktave) */
      if (Nf.some(x => x !== b && x.s < b.s - .04 && x.e > b.s + .1 && (x.f === 0 && b.f >= 3 || b.f === 0 && x.f >= 3) && Math.abs(x.u - b.u) >= 6.5)) { Z.hm.push(Math.abs(dir(3) - dir(2))); Z.hz.push(dir(3) - dir(1)); Z.hr.push(B.o.rot * 57.3); } }
    if (!a || !allein(i) || !allein(i - 1) || b.s - a.s > .6) return; const d = (b.u - a.u) * sd;
    const ruck = () => { let m = 0, x0 = bild(a.s - .05).o.x; for (let t = a.s - .05 + 1 / 60; t <= b.s + .1; t += 1 / 60) { const x = bild(t).o.x; m = Math.max(m, Math.abs(x - x0)); x0 = x; } return m; };
    if (b.f === 0 && a.f >= 1 && d > 0) { Z.un++; const ok = B.J[0][3][0] - B.J[1][0][0] > 0; if (ok) Z.u++; if (kuppe(B.J)) Z.ks++; const vor = Math.abs(bild(a.s).X(0) - b.u); Z.be.push(vor); const r = ruck(); Z.ru.push(r); aus.push(`unter ${a.f + 1}>1 bei ${b.s.toFixed(2)} s: ${ok ? 'unter' : 'HAND SPRINGT'}, Kuppe ${kuppe(B.J) ? 'sichtbar' : 'verdeckt'}, Daumen vorher ${vor.toFixed(2)} Tasten weg, Ruck ${r.toFixed(3)}`); }
    if (a.f === 0 && b.f >= 1 && d < 0) { Z.uen++; const ok = B.J[0][3][0] - B.J[1][0][0] > 0; if (ok) Z.ue++; const r = ruck(); Z.ru.push(r); aus.push(`über 1>${b.f + 1} bei ${b.s.toFixed(2)} s: ${ok ? 'über' : 'HAND SPRINGT'}, Ruck ${r.toFixed(3)}`); } });
  console.log(`${name.padEnd(18)} Untersatz ${Z.u}/${Z.un} sichtbar, Daumen vorher ${z2(q(Z.be, .5))} Tasten vom Ziel   Übersatz ${Z.ue}/${Z.uen}   Ruck med ${z2(q(Z.ru, .5))} max ${z2(q(Z.ru, .999))}   Wölbung ${z2(q(Z.woe, .5))}  Mittelgelenk ${z1(q(Z.pip, .5))}°  Endgelenk ${z1(q(Z.dip, .5))}° (min ${z1(q(Z.dip, 0))}°)  Spreizung D ${z1(q(Z.sp[0], .5))} Z ${z1(q(Z.sp[1], .5))} R ${z1(q(Z.sp[3], .5))} K ${z1(q(Z.sp[4], .5))} (K p90 ${z1(q(Z.sp[4], .9))})  Handdrehung med ${z1(q(Z.rot, .5))}° p95 ${z1(q(Z.rot, .95))}°`);
  if (Z.eng[0].length) console.log(`     enge Lage (${Z.eng[0].length}): Daumen ${z1(q(Z.eng[0], .5))}° Zeige ${z1(q(Z.eng[1], .5))}° Ring ${z1(q(Z.eng[2], .5))}° Klein ${z1(q(Z.eng[3], .5))}° (p90 ${z1(q(Z.eng[3], .9))}°)  Daumen neben Knöchel ${z2(q(Z.eng[4], .5))}  Spanne ${z2(q(Z.eng[5], .5))} (p90 ${z2(q(Z.eng[5], .9))})  Zeige bis Ring ${z1(q(Z.em, .5))}°`);
  if (Z.gm.length) console.log(`     Oktavgriff (${Z.gm.length}): Zeige bis Ring ${z1(q(Z.gm, .5))}° (p90 ${z1(q(Z.gm, .9))}°), Handdrehung ${z1(q(Z.gr, .5))}°`);
  if (Z.hr.length) console.log(`     weiter Griff gehalten (${Z.hr.length}): Handdrehung zum kleinen Finger ${z1(q(Z.hr, .5))}°, Mittel bis Ring ${z1(q(Z.hm, .5))}°, Zeige bis Ring ${z1(q(Z.hz, .5))}°`);
  if (liste) aus.forEach(x => console.log('     ' + x));
  for (const k in G) { if (Array.isArray(G[k])) { if (k === 'sp' || k === 'eng') G[k].forEach((x, f) => x.push(...Z[k][f])); else G[k].push(...Z[k]); } else G[k] += Z[k]; }
}
console.log(`KUPPE: Daumen-Anschläge im Untersatz mit sichtbarer Kuppe ${G.ks} von ${G.un} (Kuppe liegt neben dem Zeigefinger, wie in daumen.js)`);
console.log(`SUMME: Untersatz sichtbar ${G.u} von ${G.un}, Daumen vorher med ${z2(q(G.be, .5))} Tasten vom Ziel (p90 ${z2(q(G.be, .9))}), Übersatz sichtbar ${G.ue} von ${G.uen}, Ruck med ${z2(q(G.ru, .5))} max ${z2(q(G.ru, .999))} Tasten je Bild`);
console.log(`       Wölbung med ${z2(q(G.woe, .5))} (p10 ${z2(q(G.woe, .1))}), Mittelgelenk med ${z1(q(G.pip, .5))}°, Endgelenk med ${z1(q(G.dip, .5))}° p10 ${z1(q(G.dip, .1))}°, eingeknickt ${G.knick} von ${G.an} Anschlägen, Spreizung med Daumen ${z1(q(G.sp[0], .5))}° Zeige ${z1(q(G.sp[1], .5))}° Ring ${z1(q(G.sp[3], .5))}° Klein ${z1(q(G.sp[4], .5))}° (Klein p90 ${z1(q(G.sp[4], .9))}°), Handdrehung p95 ${z1(q(G.rot, .95))}°`);
const be = (a, n) => `${n(q(a, .5))} (${n(q(a, .1))} bis ${n(q(a, .9))})`;
console.log(`ENGE LAGE (${G.eng[0].length} Anschläge, Median und 10 bis 90 %): Daumen ${be(G.eng[0], z1)}°, Zeige ${be(G.eng[1], z1)}°, Ring ${be(G.eng[2], z1)}°, Klein ${be(G.eng[3], z1)}°, Daumenkuppe neben Zeigefingerknöchel ${be(G.eng[4], z2)}, Spanne Daumen bis Klein ${be(G.eng[5], z2)}, Zeige bis Ring ${be(G.em, z1)}°`);
console.log(`GRIFF (Oktave, ${G.gm.length} Anschläge): Zeige bis Ring ${be(G.gm, z1)}°, Handdrehung ${be(G.gr, z1)}°, davon zum kleinen Finger hin (plus) ${be(G.gs, z1)}°`);
console.log(`WEITER GRIFF GEHALTEN (${G.hr.length} Anschläge): Handdrehung zum kleinen Finger ${be(G.hr, z1)}°, Mittel bis Ring ${be(G.hm, z1)}°, Zeige bis Ring ${be(G.hz, z1)}° (der Zeigefinger greift dort oft selbst)`);
