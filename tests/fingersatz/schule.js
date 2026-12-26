/* Fingersatz gegen die Klavierschule (26.12.2026): ALLE Standardfingersätze als Wahrheit, dazu Regelprüfungen an den eingebauten Stücken.
   node tests/fingersatz/schule.js [alle]      Quellen und Regeln: REGELN.md im selben Ordner.   SCHULE=0 davor: ohne die Schulregeln (Stand vorher).
   Zwei Gruppen, getrennt gezählt:
   A  Schule: Dur und harmonisch Moll in allen 12 Tonarten, chromatisch, Dreiklang-Arpeggien in Grundstellung, Akkordgriffe. Dafür stehen Tabellen und Regeln in app.js (SCHULE).
   B  Gegenprobe: dafür steht NICHTS eigens in app.js: melodisch und natürlich Moll, eine und drei Oktaven, andere Lage und anderes Tempo, Läufe ab anderer Stufe,
      Arpeggien in Umkehrungen und ab schwarzer Taste. Sie zeigt, ob die Regeln tragen oder nur die Tabelle auswendig kann.
   C  Lückenlos: jede Tonleiter und jedes Dreiklang-Arpeggio ab jeder Taste gegen zwei harte Regeln (Daumen nie auf Schwarz, 5. Finger nur am Rand). Ist hier etwas rot, endet das Skript mit Fehler.
   Keine der beiden Gruppen geht in die Wertesuche (abgleich.js) ein. „/“ trennt gleichwertige Fingersätze aus verschiedenen Ausgaben. */
const K = require('./kern.js')(), fs = require('fs'), path = require('path'), alle = process.argv.includes('alle');
const A = [], B = [];
const ab = s => s.concat(s.slice(0, -1).reverse()), spiegel = t => t.split('/').map(x => x + x.slice(0, -1).split('').reverse().join('')).join('/');
const leiter = (g, st, n) => { const r = []; for (let i = 0; i <= 7 * n; i++) r.push(g + 12 * Math.floor(i / 7) + st[i % 7]); return r; };
const DUR = [0, 2, 4, 5, 7, 9, 11], HARM = [0, 2, 3, 5, 7, 8, 11], MEL = [0, 2, 3, 5, 7, 9, 11], NAT = [0, 2, 3, 5, 7, 8, 10];
const NR = '123123412312345', NL = '543213214321321', BL = '321432132143213/321432132143212';
/* Zwei Oktaven aufwärts, rechts und links. Grundton als MIDI-Nummer der rechten Hand, links eine Oktave tiefer */
const TD = { C: [60, NR, NL], G: [55, NR, NL], D: [62, NR, NL], A: [57, NR, NL], E: [64, NR, NL], H: [59, NR, '432143213214321'], Fis: [54, '234123123412312', '432132143213214/432132143213212'],
  Des: [61, '231234123123412', BL], As: [56, '341231234123123/231231234123123', BL], Es: [63, '312341231234123/212341231234123', BL], B: [58, '412312341231234/212312341231234', BL], F: [53, '123412312341234', NL] };
const TM = { a: [57, NR, NL], e: [64, NR, NL], h: [59, NR, '432143213214321'], fis: [54, '341231234123123/231231234123123', '432132143213214/432132143213212'], cis: [61, '341231234123123/231231234123123', BL], gis: [56, '341231234123123/231231234123123', BL],
  es: [63, '312341231234123/212341231234123', '214321321432132'], b: [58, '412312341231234/212312341231234', '213214321321432'], f: [53, '123412312341234', NL], c: [60, NR, NL], g: [55, NR, NL], d: [62, NR, NL] };
const fall = (L, n, h, a, s, d) => L.push([n + ' ' + h, h, a, s, d || .16]);
for (const k in TD) for (const [h, i] of [['R', 1], ['L', 2]]) fall(A, 'Tonleiter ' + k + '-Dur', h, ab(leiter(TD[k][0] - (h === 'L' ? 12 : 0), DUR, 2)), spiegel(TD[k][i]));
for (const k in TM) for (const [h, i] of [['R', 1], ['L', 2]]) fall(A, 'Tonleiter ' + k + '-Moll harmonisch', h, ab(leiter(TM[k][0] - (h === 'L' ? 12 : 0), HARM, 2)), spiegel(TM[k][i]));
/* chromatisch: Schwarz mit 3, Weiß mit 1, bei E-F und H-C nimmt die äußere weiße Taste den zweiten Finger */
const chromF = (p, h, erst, letzt) => p.map((q, i) => { const sw = [1, 3, 6, 8, 10].includes(q % 12), nb = h === 'R' ? q - 1 : q + 1, nbw = ![1, 3, 6, 8, 10].includes((nb + 12) % 12), drin = p.includes(nb); return sw ? 3 : nbw && drin ? 2 : 1; }).join('');
for (const g of [60, 62, 64, 65, 67, 69, 71]) for (const h of 'RL') { const p = ab(Array.from({ length: 13 }, (_, i) => g - (h === 'L' ? 12 : 0) + i)); fall(A, 'chromatisch ab ' + g, h, p, chromF(p, h), .15); }
/* Arpeggien in Grundstellung ab weißer Taste, zwei Oktaven */
const arp = (g, d) => ab([0, 1, 2, 3, 4, 5, 6].map(i => g + 12 * Math.floor(i / 3) + d[i % 3]));
const AW = { 'C-Dur': [60, 4, 7, '5421421/5321321'], 'G-Dur': [55, 4, 7, '5421421/5321321'], 'F-Dur': [53, 4, 7, '5421421/5321321'], 'D-Dur': [62, 4, 7, '5321321'], 'A-Dur': [57, 4, 7, '5321321'], 'E-Dur': [64, 4, 7, '5321321'], 'H-Dur': [59, 4, 7, '5321321'],
  'a-Moll': [57, 3, 7, '5421421/5321321'], 'd-Moll': [62, 3, 7, '5421421/5321321'], 'e-Moll': [64, 3, 7, '5421421/5321321'], 'c-Moll': [60, 3, 7, '5421421/5321321'], 'g-Moll': [55, 3, 7, '5421421/5321321'], 'f-Moll': [53, 3, 7, '5421421/5321321'], 'h-Moll': [59, 3, 7, '5421421/5321321'] };
for (const k in AW) { const [g, t, q, l] = AW[k]; fall(A, 'Arpeggio ' + k, 'R', arp(g, [0, t, q]), spiegel('1231235'), .18); fall(A, 'Arpeggio ' + k, 'L', arp(g - 12, [0, t, q]), spiegel(l), .18); }
/* Akkordgriffe: Dreiklänge aller 24 Tonarten in Grundstellung und beiden Umkehrungen, dazu vierstimmig und Oktaven */
const NA = ['C', 'Des', 'D', 'Es', 'E', 'F', 'Fis', 'G', 'As', 'A', 'B', 'H'], griff = (L, n, h, a, s) => L.push([n + ' ' + h, h, [a], s, .5]);
for (let t = 0; t < 12; t++) for (const [art, d] of [['Dur', 4], ['Moll', 3]]) { const g = 55 + (t + 5) % 12, n = NA[(g) % 12] + '-' + art;
  griff(A, n + ' Grundstellung', 'R', [g, g + d, g + 7], '135'); griff(A, n + ' Grundstellung', 'L', [g - 12, g - 12 + d, g - 5], '531');
  griff(A, n + ' Sextakkord', 'R', [g + d, g + 7, g + 12], '125'); griff(A, n + ' Sextakkord', 'L', [g - 12 + d, g - 5, g], '531');
  griff(A, n + ' Quartsext', 'R', [g + 7, g + 12, g + 12 + d], '135'); griff(A, n + ' Quartsext', 'L', [g - 5, g, g + d], '521'); }
for (const g of [60, 65, 55]) { griff(A, 'vierstimmig ' + g, 'R', [g, g + 4, g + 7, g + 12], '1235'); griff(A, 'vierstimmig ' + g, 'L', [g - 12, g - 8, g - 5, g], '5421/5321');
  griff(A, 'vierstimmig Sext ' + g, 'R', [g + 4, g + 7, g + 12, g + 16], '1245/1235'); griff(A, 'vierstimmig Sext ' + g, 'L', [g - 8, g - 5, g, g + 4], '5421');
  griff(A, 'Septakkord ' + g, 'R', [g, g + 4, g + 7, g + 10], '1235/1234'); griff(A, 'Septakkord ' + g, 'L', [g - 12, g - 8, g - 5, g - 2], '5321/5421'); }
for (const g of [60, 61, 64, 66]) { griff(A, 'Oktave ' + g, 'R', [g, g + 12], '15'); griff(A, 'Oktave ' + g, 'L', [g - 24, g - 12], '51'); }

/* ---- B Gegenprobe ---- */
/* Melodisch und natürlich Moll in ALLEN 12 Tonarten (bis Runde 3 nur ab weißer Taste: so blieb der Daumen auf Ais, Dis und Fis unbemerkt, Fund des Prüfers vom 26.12.).
   Aufwärts melodisch, abwärts natürlich, jede Richtung mit eigener Wahrheit (REGELN.md F5a bis F5c mit Quellen). Am Wendeton gilt der Finger der einen oder der anderen Richtung. */
const rw = x => x.split('').reverse().join('');
const TMEL = Object.assign({}, TM, { cis: [61, '231234123123412/231234123123413', BL], fis: [54, '231234123123412/231234123123413', TM.fis[2]] });
const TNAT = Object.assign({}, TM, { gis: [56, TM.gis[1], '321321432132143'] });
for (const k in TM) for (const [h, i] of [['R', 1], ['L', 2]]) { const g = TM[k][0] - (h === 'L' ? 12 : 0), auf = leiter(g, MEL, 2), abw = leiter(g, NAT, 2).slice(0, -1).reverse(), W = [];
  TMEL[k][i].split('/').forEach(u => TNAT[k][i].split('/').forEach(v => { W.push(u + rw(v.slice(0, -1))); W.push(u.slice(0, -1) + rw(v)); }));
  fall(B, 'Tonleiter ' + k + '-Moll melodisch', h, auf.concat(abw), W.join('/')); fall(B, 'Tonleiter ' + k + '-Moll natürlich', h, ab(leiter(g, NAT, 2)), spiegel(TNAT[k][i])); }
const eine = s => s.split('/').map(x => { const y = x.slice(0, 7), z = x[7]; return y + (/^1231234|^1234123/.test(x) ? (x[6] === '4' ? '5' : '4') : z); }).join('/');
for (const k of ['C', 'D', 'F', 'B', 'Es', 'As', 'Fis']) { fall(B, 'eine Oktave ' + k + '-Dur', 'R', ab(leiter(TD[k][0], DUR, 1)), spiegel(eine(TD[k][1]))); }
for (const k of ['C', 'G', 'F', 'A']) fall(B, 'eine Oktave ' + k + '-Dur', 'L', ab(leiter(TD[k][0] - 12, DUR, 1)), spiegel('54321321'));
fall(B, 'eine Oktave H-Dur', 'L', ab(leiter(47, DUR, 1)), spiegel('43214321'));
fall(B, 'drei Oktaven C-Dur', 'R', ab(leiter(48, DUR, 3)), spiegel('1231234123123412312345')); fall(B, 'drei Oktaven C-Dur', 'L', ab(leiter(36, DUR, 3)), spiegel('5432132143213214321321'));
fall(B, 'drei Oktaven Es-Dur', 'R', ab(leiter(51, DUR, 3)), spiegel('3123412312341231234123/2123412312341231234123')); fall(B, 'drei Oktaven a-Moll', 'L', ab(leiter(33, HARM, 3)), spiegel('5432132143213214321321'));
for (const [k, d] of [['C', .09], ['D', .3], ['As', .09], ['H', .45]]) for (const [h, i] of [['R', 1], ['L', 2]]) fall(B, 'Tempo ' + d + ' ' + k + '-Dur hoch', h, ab(leiter(TD[k][0] + (h === 'L' ? -24 : 12), DUR, 2)), spiegel(TD[k][i]), d);
/* Lauf ab anderer Stufe: Fingersatz der Tonart bleibt, nur das Ende schließt mit dem nächsten Finger ab */
fall(B, 'C-Dur ab G aufwärts', 'R', [67, 69, 71, 72, 74, 76, 77, 79, 81, 83, 84], '23412312345/12312341234/12312312345'); fall(B, 'G-Dur ab D abwärts', 'R', [86, 84, 83, 81, 79, 78, 76, 74, 72, 71, 69, 67], '543214321321');
/* Arpeggien: Umkehrungen und ab schwarzer Taste */
for (const [k, g, d] of [['C-Dur', 60, [4, 7]], ['G-Dur', 55, [4, 7]], ['F-Dur', 53, [4, 7]], ['a-Moll', 57, [3, 7]], ['d-Moll', 62, [3, 7]]]) {
  const u1 = ab([0, 1, 2, 3, 4, 5, 6].map(i => g + [d[0], d[1], 12][i % 3] + 12 * Math.floor(i / 3))), u2 = ab([0, 1, 2, 3, 4, 5, 6].map(i => g + [d[1], 12, 12 + d[0]][i % 3] + 12 * Math.floor(i / 3)));
  fall(B, 'Arpeggio ' + k + ' Sext', 'R', u1, spiegel('1241245'), .18); fall(B, 'Arpeggio ' + k + ' Sext', 'L', u1.map(p => p - 12), spiegel('5421421'), .18);
  fall(B, 'Arpeggio ' + k + ' Quartsext', 'R', u2, spiegel('1241245/1231235'), .18); fall(B, 'Arpeggio ' + k + ' Quartsext', 'L', u2.map(p => p - 12), spiegel('5321321'), .18); }
const AS = { 'B-Dur': [58, 4, '2124124/4124124', '3213212/3213213'], 'Es-Dur': [63, 4, '2124124/4124124', '2142142'], 'As-Dur': [56, 4, '2124124/4124124', '2142142'], 'Des-Dur': [61, 4, '2124124/4124124', '2142142'], 'Fis-Dur': [54, 4, '1231235', '5321321'],
  'es-Moll': [63, 3, '1231235', '5421421/5321321'], 'b-Moll': [58, 3, '2312312/2312313', '3213213/3213212'], 'fis-Moll': [54, 3, '2124124/4124124', '2142142/4214212/4214214'], 'cis-Moll': [61, 3, '2124124/4124124', '2142142/4214212/4214214'], 'gis-Moll': [56, 3, '2124124/4124124', '2142142/4214212/4214214'] };
for (const k in AS) { const [g, t, r, l] = AS[k]; fall(B, 'Arpeggio ' + k, 'R', arp(g, [0, t, 7]), spiegel(r), .18); fall(B, 'Arpeggio ' + k, 'L', arp(g - 12, [0, t, 7]), spiegel(l), .18); }

/* ---- C Lückenlos (26.12., Runde 4): nichts wird ausgelassen. Alle 12 Grundtöne mal Dur, natürlich, harmonisch und melodisch Moll (melodisch abwärts = natürlich),
   beide Hände, eine und zwei Oktaven, aufwärts, abwärts und beides am Stück, dazu die Dreiklang-Arpeggien in Dur und Moll ab jeder Taste.
   Hier zählt keine Tabelle, nur zwei harte Regeln eines Lehrers:
   (1) kein Daumen auf einer schwarzen Taste, solange der Lauf eine weiße Taste hat (Ausnahme nur mit Quelle in REGELN.md, bisher keine),
   (2) der 5. Finger nur am ersten oder letzten Ton, beim Lauf auf und ab auch am Wendeton. ---- */
const C = [], SWZ = p => [1, 3, 6, 8, 10].includes((p % 12 + 12) % 12), NC = ['C', 'Cis', 'D', 'Es', 'E', 'F', 'Fis', 'G', 'Gis', 'A', 'B', 'H'];
for (const h of 'RL') for (let t = 0; t < 12; t++) { const g = (h === 'R' ? 60 : 48) + (t + 7) % 12 - 7;
  for (const [art, st, stAb] of [['Dur', DUR, DUR], ['Moll natürlich', NAT, NAT], ['Moll harmonisch', HARM, HARM], ['Moll melodisch', MEL, NAT]]) for (const okt of [1, 2]) {
    const auf = leiter(g, st, okt), abw = leiter(g, stAb, okt).reverse(), n = NC[t] + ' ' + art + ' ' + okt + ' Okt. ';
    C.push([n + 'auf ' + h, h, auf, .16, -1]); C.push([n + 'ab ' + h, h, abw, .16, -1]); C.push([n + 'auf und ab ' + h, h, auf.concat(abw.slice(1)), .16, auf.length - 1]); }
  for (const [art, d] of [['Dur', 4], ['Moll', 3]]) { const auf = [0, 1, 2, 3, 4, 5, 6].map(i => g + 12 * Math.floor(i / 3) + [0, d, 7][i % 3]), abw = auf.slice().reverse(), n = 'Arpeggio ' + NC[t] + '-' + art + ' ';
    C.push([n + 'auf ' + h, h, auf, .18, -1]); C.push([n + 'ab ' + h, h, abw, .18, -1]); C.push([n + 'auf und ab ' + h, h, auf.concat(abw.slice(1)), .18, auf.length - 1]); } }
function hart(L, zeig) {
  const Z = { faelle: L.length, toene: 0, daumenSchwarz: 0, fuenfMitten: 0, rot: [] };
  L.forEach(([n, h, a, d, wende]) => { const ist = K.rechne(a.map((p, i) => ({ s: 1 + i * d, e: 1 + i * d + d * .95, p })), h), weiss = a.some(p => !SWZ(p)); let ds = 0, f5 = 0;
    ist.forEach((x, i) => { if (weiss && x.hf === 1 && SWZ(x.p)) ds++; if (x.hf === 5 && i > 0 && i < ist.length - 1 && i !== wende) f5++; });
    Z.toene += ist.length; Z.daumenSchwarz += ds; Z.fuenfMitten += f5; if (ds || f5) { Z.rot.push(n); if (zeig) console.log('✗ hart ' + n.padEnd(42) + ist.map(x => x.hf).join('') + (ds ? '  Daumen auf Schwarz ' + ds + 'x' : '') + (f5 ? '  5. Finger mitten im Lauf ' + f5 + 'x' : '')); } });
  return Z;
}
function pruefe(L, still) {
  let gut = 0, ges = 0, ganz = 0; const rot = [];
  L.forEach(([n, h, a, soll, d]) => {
    const N = []; a.forEach((x, i) => [].concat(x).forEach(p => N.push({ s: 1 + i * d, e: 1 + i * d + d * .95, p }))); const ist = K.rechne(N, h).map(x => x.hf).join('');
    let best = 99, w = ''; soll.split('/').forEach(s => { if (s.length !== ist.length) throw new Error(n + ': Wahrheit hat ' + s.length + ' Finger, Fall ' + ist.length + ' Töne'); let c = 0; for (let i = 0; i < s.length; i++) if (s[i] !== ist[i]) c++; if (c < best) { best = c; w = s; } });
    ges += ist.length; gut += ist.length - best; if (!best) ganz++; else rot.push(n);
    if (!still && (best || alle)) console.log((best ? '✗ ' + best : '✓').padEnd(5) + n.padEnd(34) + 'ist ' + ist + (best ? '\n' + ' '.repeat(38) + 'soll ' + w : ''));
  });
  return { gut, ges, ganz, n: L.length, rot };
}
/* ---- Regeln an den eingebauten Stücken: was ein Lehrer anstreichen würde ---- */
function regeln() {
  global.window = global.window || {}; eval(fs.readFileSync(path.join(__dirname, '../../songs.js'), 'utf8'));
  const sw = p => [1, 3, 6, 8, 10].includes(p % 12), MAX = { 12: 10, 13: 12, 14: 12, 15: 14, 23: 5, 24: 7, 25: 10, 34: 4, 35: 7, 45: 5 }, Z = { toene: 0, unterNach5: 0, daumenSchwarzImLauf: 0, daumenSchwarzNebenWeiss: 0, untersatzZuWeit: 0, gleicherFingerLegato: 0, streckenUeberSpanne: 0, langeFingerKreuzen: 0 }, wo = {};
  for (const s of window.KT_SONGS) for (const h of 'RL') {
    const N = K.rechne(s.n.filter(r => r[3] === h).map(r => ({ s: r[0], e: r[1], p: r[2] })), h), sd = h === 'R' ? 1 : -1, allein = i => N[i] && !(N[i - 1] && N[i].s - N[i - 1].s < .06) && !(N[i + 1] && N[i + 1].s - N[i].s < .06);
    /* daumenSchwarzNebenWeiss (Runde 4): Daumen auf Schwarz mitten in einem Lauf (Nachbartöne davor und danach einzeln, höchstens eine große Terz entfernt, unter 0,5 s), obwohl ein Nachbarton im Lauf weiß ist. Weiter gefasst als daumenSchwarzImLauf (das zählt nur gebundene Sekundschritte) */
    N.forEach((n, i) => { const o = N[i - 1], q = N[i + 1]; if (n.hf !== 1 || !sw(n.p) || !o || !q || !allein(i) || !allein(i - 1) || !allein(i + 1)) return; const d1 = Math.abs(n.p - o.p), d2 = Math.abs(q.p - n.p);
      if (d1 >= 1 && d1 <= 4 && d2 >= 1 && d2 <= 4 && n.s - o.s < .5 && q.s - n.s < .5 && (!sw(o.p) || !sw(q.p))) { Z.daumenSchwarzNebenWeiss++; (wo.daumenSchwarzNebenWeiss = wo.daumenSchwarzNebenWeiss || []).push(s.id + ' ' + h + ' ' + n.s.toFixed(1) + 's ' + o.hf + '>1>' + q.hf); } });
    N.forEach((n, i) => { Z.toene++; const o = N[i - 1]; if (!o || !allein(i) || !allein(i - 1)) return; const g = n.s - o.s, d = (n.p - o.p) * sd, nah = g < .5 && o.e > n.s - .12;   /* nah: gebunden gespielt */
      const merk = k => { Z[k]++; (wo[k] = wo[k] || []).push(s.id + ' ' + h + ' ' + n.s.toFixed(1) + 's ' + o.hf + '>' + n.hf); };
      if (!nah || !d) return;
      const unter = (o.hf > 1 && n.hf === 1 && d > 0) || (o.hf === 1 && n.hf > 1 && d < 0);   /* Daumen geht unter die Hand oder ein Finger über den Daumen */
      if (unter && (o.hf === 5 || n.hf === 5)) merk('unterNach5');
      if (unter && Math.abs(d) > 4) merk('untersatzZuWeit');
      if (n.hf === 1 && sw(n.p) && Math.abs(d) <= 2 && N[i + 1] && allein(i + 1) && Math.abs(N[i + 1].p - n.p) <= 2 && N[i + 1].s - n.s < .5) merk('daumenSchwarzImLauf');
      if (o.hf === n.hf) merk('gleicherFingerLegato');
      else if (!unter) { const a = Math.min(o.hf, n.hf), b = Math.max(o.hf, n.hf), w = (n.hf > o.hf ? d : -d); if (w < 0 && a > 1) merk('langeFingerKreuzen'); else if (w > MAX['' + a + b]) merk('streckenUeberSpanne'); } });
  }
  return { Z, wo };
}
/* ---- Fingerzahl auf der Note (?fz=1, Schalter fzahl) gegen den Finger, mit dem die gezeichnete Hand den Ton wirklich spielt.
   Die Zahl auf der Note ist n.hf (app.js, frame). Die Hand bekommt denselben Wert als f = hf - 1 (weichPlan) und plant damit ihre Anschläge (P.F je Finger).
   Hier läuft derselbe Weg ohne Browser: jeder geplante Anschlag muss am Finger hängen, der auf der Note steht. „ohne“: Töne, die die Hand nicht eigens anschlägt
   (derselbe Finger zweimal innerhalb von 0,03 s), dort steht eine Zahl auf der Note, aber kein eigener Anschlag der Hand. ---- */
function fzahl() {
  global.window = global.window || {}; if (!window.KT_SONGS) eval(fs.readFileSync(path.join(__dirname, '../../songs.js'), 'utf8'));
  const fen = global.window; delete global.window; require(path.join(__dirname, '../../kthand3d.js')); global.window = fen; const W = globalThis.KTHand3d, SW = [1, 3, 6, 8, 10], bl = p => SW.includes(p % 12), wl = []; let w0 = 0; for (let p = 0; p < 128; p++) { wl[p] = bl(p) ? w0 - .29 : w0; if (!bl(p)) w0++; } const kU = p => wl[p] + (bl(p) ? 0 : .5);
  const Z = { toene: 0, gleich: 0, falsch: 0, ohne: 0 };
  for (const s of window.KT_SONGS) { const alle = s.n.filter(r => r[0] < 45); let mid = 0; alle.forEach(r => mid += kU(r[2]) / alle.length);
    for (const h of 'RL') { const N = K.rechne(alle.filter(r => r[3] === h).map(r => ({ s: r[0], e: r[1], p: r[2] })), h).filter(n => n.hf), Q = N.map(n => ({ s: n.s, e: n.e, u: kU(n.p), bl: bl(n.p), f: n.hf - 1, o: n })); if (Q.length < 2) continue;
      const P = W.plan(Q, h === 'R' ? 1 : -1, mid, 6.9); let da = 0; P.F.forEach((L, f) => L.forEach(c => { da++; if (c.o && c.o.hf === f + 1) Z.gleich++; else Z.falsch++; })); Z.toene += Q.length; Z.ohne += Q.length - da; } }
  return Z;
}
module.exports = { A, B, C, pruefe, hart, regeln, fzahl };
if (require.main === module) {
  const a = pruefe(A), b = pruefe(B), z = n => (100 * n.gut / n.ges).toFixed(1);
  console.log(`Schule (A):     ${a.gut} von ${a.ges} Tönen (${z(a)} %), ${a.ganz} von ${a.n} Fällen ganz richtig`);
  console.log(`Gegenprobe (B): ${b.gut} von ${b.ges} Tönen (${z(b)} %), ${b.ganz} von ${b.n} Fällen ganz richtig`);
  const c = hart(C, true); console.log(`Harte Regeln (C): ${c.faelle} Fälle, ${c.toene} Töne: Daumen auf Schwarz ${c.daumenSchwarz} (soll 0), 5. Finger mitten im Lauf ${c.fuenfMitten} (soll 0), ${c.faelle - c.rot.length} von ${c.faelle} Fällen sauber`);
  if (c.rot.length || a.ganz < a.n || b.ganz < b.n) process.exitCode = 1;
  const r = regeln(); console.log('Regeln an den Stücken (soll 0 sein, außer wo REGELN.md es anders sagt): ' + JSON.stringify(r.Z));
  if (alle) for (const k in r.wo) console.log('  ' + k + ': ' + r.wo[k].slice(0, 12).join(' | '));
  const f = fzahl(); console.log(`Fingerzahl auf der Note gegen Finger der Hand (erste 45 s je Stück): ${f.gleich} von ${f.toene} Tönen gleich, ${f.falsch} abweichend (soll 0 sein), ${f.ohne} ohne eigenen Anschlag der Hand`);
}
