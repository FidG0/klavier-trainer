// E-Piano per Kabel ohne Browser messen: gedachte Tastendrücke gehen in die echte Auswertung (followNeu aus app.js, KTMidi.Follow aus ktmidi.js).
// node tests/midi/kabel.js [--modi genau,daneben] [--stellen] [--lieder ode,menuett] [--tempo 0.6] [--beide]      WB_APP=<Ordner> prüft eine andere Fassung der App
//   Mitspielen im Takt, alle eingebauten Stücke, je Hand. --beide: die andere Hand wird mitgedrückt. Am Kabel ist jede Taste sicher bekannt, darum gilt hier: kein falscher Ton darf als richtig zählen.
//   Richtig gespielt: genau, mensch (bis 60 ms daneben), spaet (140 bis 240 ms zu spät), frueh (130 bis 220 ms zu früh), roll (Griff bis 30 ms auseinander).
//   Falsch gespielt: daneben (alles einen Halbton zu hoch), danebenab (alles einen Halbton zu tief), daneben12 und danebentief (alles eine Oktave daneben),
//   falsch (jeder fünfte Griff einen Halbton daneben), oktave (jeder fünfte eine Oktave daneben), akkord (in jedem fünften Griff fehlt ein Ton), luecken (jeder fünfte Griff fehlt).
//   KT_O='{"kabelNah":0}' rechnet ohne die Regeln vom 27.12. (in der App ?kabelnah=0), KT_O='{"rueck":0}' oder '{"vorgriff":0}' schaltet eine der beiden einzeln ab. Exit 1, wenn Falsches zählt oder Richtiges verloren geht. Simulation, kein echtes Piano.
const fs = require('fs'), path = require('path'), { R, griffe, rnd, saat, lieder } = require('../mitspielen/klang.js'), A = process.argv.slice(2);
const hat = (n) => A.includes('--' + n), wert = (n, d) => A.includes('--' + n) ? A[A.indexOf('--' + n) + 1] : d;
const RICHTIG = ['genau', 'mensch', 'spaet', 'frueh', 'roll'], TEMPO = +wert('tempo', 1), MODI = wert('modi', 'genau,mensch,spaet,frueh,roll,daneben,danebenab,daneben12,danebentief,falsch,oktave,akkord,luecken').split(',');
const STATT = { daneben: 1, danebenab: -1, daneben12: 12, danebentief: -12, falsch: 1, oktave: 12 }, clamp = (x, a, b) => Math.max(a, Math.min(b, x));
const LIEDER = lieder(), GRUND = LIEDER.filter((s) => !/\d$/.test(s.id) || global.KT_SONGS.includes(s)), WAHL = wert('lieder', '') ? LIEDER.filter((s) => wert('lieder', '').split(',').includes(s.id)) : GRUND;
/* ktmidi.js wie im Browser laden. KT_O setzt Werte wie in der Adresszeile (kabelNah 0 = ?kabelnah=0) */
const O = process.env.KT_O ? JSON.parse(process.env.KT_O) : {};
global.window = global; global.location = { search: O.kabelNah === 0 ? '?kabelnah=0' : '' }; if (!global.navigator) global.navigator = {};
eval(fs.readFileSync(R + '/ktmidi.js', 'utf8'));
const app = fs.readFileSync(R + '/app.js', 'utf8');
const teil = (von, bis) => { const i = app.indexOf(von), j = app.indexOf(bis, i); if (i < 0 || j < 0) throw new Error('app.js: ' + von + ' nicht gefunden'); return app.slice(i, j); };
const CODE = (/function andereHand.*/.exec(app) || [''])[0] + '\n' + teil('function micStueck(', '/* Ende beim Mitspielen').trim() + ';followNeu';
let rot = 0;
/* ohne: dieselbe Messung ohne die Regeln vom 27.12. (wie ?kabelnah=0), als Maßstab für richtig Gespieltes */
function lauf(ohne) { const S0 = {};
for (const lied of WAHL) for (const hand of ['R', 'L', 'B']) for (const modus of MODI) {
  saat(7); const ev = griffe(lied.n.filter((n) => hand === 'B' || n[3] === hand).map((n) => n.slice())).filter((e) => e.t < 32); if (ev.length < 4) continue;
  const tasten = [];
  ev.forEach((e, i) => {
    e.off = modus === 'mensch' ? (rnd() - 0.5) * 0.12 : modus === 'spaet' ? 0.14 + 0.1 * rnd() : modus === 'frueh' ? -(0.13 + 0.09 * rnd()) : 0;
    e.weg = !RICHTIG.includes(modus) && (/^daneben/.test(modus) || i > 0 && rnd() < 0.2) && (modus !== 'akkord' || e.ps.length > 1);
    const dp = e.weg && STATT[modus] ? (/^daneben/.test(modus) || rnd() < 0.5 ? 1 : -1) * STATT[modus] : 0, ohne = e.weg && modus === 'akkord' ? e.ps[rnd() * e.ps.length | 0] : -1;
    if (!e.weg || dp || ohne > 0) e.ps.filter((p) => p !== ohne).forEach((p, q) => tasten.push({ t: e.t / TEMPO + e.off + (q ? (modus === 'roll' ? 0.03 : 0.012) * rnd() : 0), p: p + dp }));
  });
  /* --beide: geübt wird eine Hand, gedrückt werden beide (die andere Hand richtig, mit derselben Art Zeitfehler) */
  if (hat('beide') && hand !== 'B') lied.n.filter((n) => n[3] !== hand && n[0] < 32).forEach((n) => tasten.push({ t: n[0] / TEMPO + (modus === 'mensch' ? (rnd() - 0.5) * 0.12 : modus === 'spaet' ? 0.14 + 0.1 * rnd() : modus === 'frueh' ? -(0.13 + 0.09 * rnd()) : 0), p: n[2] }));
  tasten.sort((a, b) => a.t - b.t);
  /* Umgebung wie in app.js midiStart und midiTick: Uhr des Kabels läuft 10 s vor, alle 16 ms und bei jeder Taste ein Durchgang */
  let jetzt = 0; const S = { speed: TEMPO, focus: hand, notes: lied.n.map((n) => ({ s: n[0], e: n[1], p: n[2], h: n[3] })) }, v = { paused: false }, T = () => jetzt * TEMPO, MET = {}, flashKeys = () => {}, timingChip = () => {}, window = global;
  const M = { sr: 1000, on: true, midi: true, ctx: { get currentTime() { return jetzt + 10; } }, lag: [], ring: new Float32Array(65536), wpos: 0, total: 10000, live: 0, fo: new KTMidi.Follow() }, P = { active: true, mode: 'play', ev: ev.map((e) => ({ t: e.t, ps: e.ps })), open: [], nextK: 0, hit: {}, bad: {}, offs: [] };
  if (ohne) M.fo.o = null; else if (M.fo.o) Object.assign(M.fo.o, O); const micAlter = () => 0, pruef = eval(CODE), erg = {}, dauer = ev[ev.length - 1].t / TEMPO + 2; let ti = 0;
  const tick = () => { M.total = (jetzt + 10) * 1000; const vor = new Set(Object.keys(P.hit)), n0 = P.offs.length; pruef(M.total / 1000); Object.keys(P.hit).filter((k) => !vor.has(k)).forEach((k, i) => { erg[k] = P.offs[n0 + i]; }); };
  for (let q = 1; q * 0.016 < dauer; q++) {
    while (ti < tasten.length && tasten[ti].t <= q * 0.016) { jetzt = Math.max(jetzt, tasten[ti].t); M.fo.taste(tasten[ti].p, jetzt + 10); ti++; tick(); }
    jetzt = q * 0.016; tick();
  }
  const z = { soll: 0, da: 0, schief: 0, weg: 0, geist: 0, st: [] };
  ev.forEach((e, j) => { const wo = e.t.toFixed(2) + ':' + e.ps; if (e.weg) { z.weg++; if (P.hit[j]) { z.geist++; z.st.push(wo + ':gezählt'); } return; } z.soll++; if (!P.hit[j]) { z.st.push(wo + ':fehlt'); return; } z.da++; const d = erg[j] - e.off; if (Math.abs(d) > 0.1) { z.schief++; z.st.push(wo + ':' + Math.round(d * 1000) + 'ms'); } });
  const s = S0[modus] = S0[modus] || { soll: 0, da: 0, schief: 0, weg: 0, geist: 0 }; for (const k in s) s[k] += z[k];
  if (hat('stellen') && !ohne && z.st.length) console.log(lied.id, hand, modus, z.st.join(' '));
}
return S0; }
/* Was am 27.12. noch falsch zählte und warum, steht in tests/erkennung/LIES-MICH.txt (Runde 6): Oktav-Leitern und vertauschte Nachbartöne. Mehr als das darf es nicht werden */
const REST = { daneben12: 9, danebentief: 5, falsch: 2, oktave: 2 }, VOLL = !hat('beide') && !hat('lieder') && !hat('tempo'), S0 = lauf(false), ALT = lauf(true);
for (const m of MODI) {
  const s = S0[m], a = ALT[m]; if (!s) continue;
  /* richtig gespielt: genau, mensch und roll ohne jeden Verlust, zu spät und zu früh nie schlechter als ohne die Regeln. Falsch gespielt: nichts zählt, außer dem bekannten Rest (nur beim vollen Lauf) */
  const gut = RICHTIG.includes(m) ? (m === 'spaet' || m === 'frueh' ? s.da >= a.da && s.da - s.schief >= a.da - a.schief : s.da === s.soll && !s.schief) : s.geist <= (VOLL ? REST[m] || 0 : a.geist) && s.da === s.soll; if (!gut) rot++;
  console.log((gut ? 'ok     ' : 'FEHLER ') + m.padEnd(11) + ` ${s.soll} Griffe richtig gespielt: ${s.da - s.schief} richtig gewertet, ${s.schief} falsche Zeit, ${s.soll - s.da} verloren (ohne die Regeln ${a.da - a.schief}, ${a.schief}, ${a.soll - a.da})` + (s.weg ? ` | ${s.weg} ${m === 'luecken' ? 'nicht' : 'falsch'} gespielt: ${s.geist} trotzdem gezählt (ohne die Regeln ${a.geist})` : ''));
}
console.log(rot ? rot + ' Spielweisen mit Fehlern' : 'alles gut: richtig Gespieltes verliert durch die Regeln nichts, Falsches zählt höchstens im bekannten Rest'); process.exitCode = rot ? 1 : 0;
