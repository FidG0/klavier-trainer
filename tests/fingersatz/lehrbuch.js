/* Fingersatz gegen das Lehrbuch: Tonleitern, Dreiklänge, Akkorde, Begleitfiguren.
   node tests/fingersatz/lehrbuch.js [app.js] [alle]     je Fall die Zahl abweichender Töne, am Ende die Quote. „/“ trennt gleichwertige Fingersätze. */
const K = require('./kern.js')(process.argv[1].indexOf('abgleich') < 0 && process.argv[2] && process.argv[2] !== 'alle' ? process.argv[2] : null), alle = process.argv.includes('alle');
const DUR = [0, 2, 4, 5, 7, 9, 11], F = [];
const ton = (g, st) => { const r = []; for (let i = 0; i <= 14; i++) r.push(g + 12 * Math.floor(i / 7) + st[i % 7]); return r; };
const ab = s => s.concat(s.slice(0, -1).reverse());
const NORM_R = '123123412312345'.replace('1231234', '1231234'), NORM_L = '543213214321321';
const SK = { C: [60, NORM_R, NORM_L], G: [55, NORM_R, NORM_L], D: [62, NORM_R, NORM_L], A: [57, NORM_R, NORM_L], E: [64, NORM_R, NORM_L], H: [59, NORM_R, '432143213214321'],
  F: [53, '123412312341234', NORM_L], B: [58, '412312341231234/212312341231234', '321432132143213/321432132143212'], Es: [63, '312341231234123/212341231234123', '321432132143213/321432132143212'],
  As: [56, '341231234123123/231231234123123', '321432132143213/321432132143212'], Des: [61, '231234123123412', '321432132143213/321432132143212'] };
const spiegel = t => t.split('/').map(x => x + x.slice(0, -1).split('').reverse().join('')).join('/');
for (const k in SK) for (const [h, i] of [['R', 1], ['L', 2]]) F.push(['Tonleiter ' + k + '-Dur ' + h, h, ab(ton(SK[k][0] - (h === 'L' ? 12 : 0), DUR)), spiegel(SK[k][i]), .16]);
const MOLL = [0, 2, 3, 5, 7, 8, 11];
for (const [k, g] of [['a', 57], ['e', 64], ['d', 62], ['c', 60], ['g', 55]]) for (const h of 'RL') F.push(['Tonleiter ' + k + '-Moll ' + h, h, ab(ton(g - (h === 'L' ? 12 : 0), MOLL)), spiegel(h === 'R' ? NORM_R : NORM_L), .16]);
const br = (g, d) => ab([0, 1, 2, 3, 4, 5, 6].map(i => g + 12 * Math.floor(i / 3) + d[i % 3]));
for (const [k, g, d] of [['C-Dur', 60, [0, 4, 7]], ['G-Dur', 55, [0, 4, 7]], ['a-Moll', 57, [0, 3, 7]], ['d-Moll', 62, [0, 3, 7]], ['D-Dur', 62, [0, 4, 7]]])
  for (const h of 'RL') F.push(['gebrochen ' + k + ' ' + h, h, br(g - (h === 'L' ? 12 : 0), d), spiegel(h === 'R' ? '1231235' : k === 'D-Dur' ? '5321321' : '5421421/5321321'), .18]);
const G = (n, h, a, s) => F.push([n + ' ' + h, h, [a], s, .5]);
G('C-Dur Grundstellung', 'R', [60, 64, 67], '135'); G('C-Dur Grundstellung', 'L', [48, 52, 55], '531');
G('C-Dur Sextakkord', 'R', [64, 67, 72], '125'); G('C-Dur Sextakkord', 'L', [52, 55, 60], '531');
G('C-Dur Quartsext', 'R', [67, 72, 76], '135'); G('C-Dur Quartsext', 'L', [55, 60, 64], '521');
G('C-Dur vierstimmig', 'R', [60, 64, 67, 72], '1235'); G('C-Dur vierstimmig', 'L', [48, 52, 55, 60], '5421/5321');
G('a-Moll Sextakkord', 'R', [60, 64, 69], '125'); G('F-Dur Quartsext', 'R', [60, 65, 69], '135'); G('G7', 'R', [59, 62, 65, 67], '1245'); G('H-verm.', 'R', [59, 62, 65], '135');
G('Es-Dur Grundstellung', 'R', [63, 67, 70], '135'); G('As-Dur Sext', 'R', [60, 63, 68], '125'); G('E-Dur Grundstellung', 'R', [64, 68, 71], '135');
G('Terz', 'R', [64, 67], '13/24/35'); G('Quinte', 'R', [60, 67], '15'); G('Quinte', 'L', [48, 55], '51'); G('Sexte', 'R', [60, 69], '15'); G('Oktave', 'R', [60, 72], '15'); G('Oktave', 'L', [48, 60], '51'); G('Septime', 'R', [60, 70], '15');
const wdh = (a, n) => [].concat(...Array(n).fill(a)), M = (n, h, a, s, d) => F.push([n + ' ' + h, h, a, s, d]);
M('Alberti C', 'L', wdh([48, 55, 52, 55], 4), wdh(['5131'], 4).join(''), .2); M('Alberti G7', 'L', wdh([47, 55, 53, 55], 4), wdh(['5121'], 4).join(''), .2);
M('Fünfton', 'R', [60, 62, 64, 65, 67, 65, 64, 62, 60], '123454321', .25); M('Fünfton', 'L', [48, 50, 52, 53, 55, 53, 52, 50, 48], '543212345', .25);
M('Triller E-Dis', 'R', [76, 75, 76, 75, 76, 75, 76], '5454545/4343434/3232323', .19); M('Triller C-D', 'R', wdh([72, 74], 6), '232323232323/131313131313/343434343434/121212121212', .1);
M('Für Elise Anfang', 'R', [76, 75, 76, 75, 76, 71, 74, 72, 69], '545452431/434342431', .19); M('Für Elise Bass a', 'L', [45, 52, 57], '521', .19); M('Für Elise Bass E', 'L', [40, 52, 56], '521', .19);
M('Für Elise Aufgang', 'R', [60, 64, 69, 71], '1245/1235', .19); M('Walzerbass', 'L', [36, [52, 55], 36, [52, 55]].map(x => x), '521521/531531/521531/531521', .35);
const chrom = []; for (let p = 60; p <= 72; p++) chrom.push(p); M('chromatisch', 'R', ab(chrom), spiegel('1313123131312/1313123131313/1313123131314/1313123131315'), .15);
M('Oktaven laufen', 'R', [60, 62, 64, 65, 67].map(p => [p, p + 12]), '1515151515', .3); M('Tonwiederholung', 'R', [67, 67, 67, 67], '1111/2222/3333/4444', .3);
/* pruefe(liste): zählt Abweichungen. still = nur Zahlen */
function pruefe(L, still) {
  let gut = 0, ges = 0, ganz = 0, str = 0;
  L.forEach(([n, h, a, soll, d]) => {
    const N = []; a.forEach((x, i) => [].concat(x).forEach(p => N.push({ s: 1 + i * d, e: 1 + i * d + d * .95, p }))); const ist = K.rechne(N, h).map(x => x.hf).join('');
    let best = 99, w = ''; soll.split('/').forEach(s => { if (s.length !== ist.length) throw new Error(n + ' ' + s.length + ' ' + ist.length); let c = 0; for (let i = 0; i < s.length; i++) if (s[i] !== ist[i]) c++; if (c < best) { best = c; w = s; } });
    ges += ist.length; gut += ist.length - best; if (!best) ganz++; str += Math.min(1, best / ist.length * 2);
    if (!still && (best || alle)) console.log((best ? '✗ ' + best : '✓').padEnd(5) + n.padEnd(26) + 'ist ' + ist + (best ? '\n' + ' '.repeat(30) + 'soll ' + w : ''));
  });
  return { gut, ges, ganz, n: L.length, str };
}
module.exports = { F, K, pruefe };
if (require.main === module) { const r = pruefe(F); console.log(`Lehrbuch: ${r.gut} von ${r.ges} Tönen (${(100 * r.gut / r.ges).toFixed(1)} %), ${r.ganz} von ${r.n} Fällen ganz richtig`); }
