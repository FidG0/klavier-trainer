// Mitspielen mit Mikrofon ohne Browser prüfen: spielt die eingebauten Stücke mit den echten Klaviertönen der App (piano/) in die Auswertung aus app.js.
// node tests/mitspielen/mitspielen.js [--alt] [--raum] [--tempo 0.5] [--lieder ode,menuett] [--modi genau,mensch,luecken,falsch] [--stellen]
//   --alt     bisherige Auswertung (followTick, Rückfall ?mit=alt)      --raum   Hall, dünner Bass und Rauschen wie über ein Handy-Mikrofon
//   KT_O='{"solo":1}' davor probiert andere Werte aus KTFollow aus
//   Modi: genau auf den Schlag, mensch bis 60 ms daneben, luecken jeder fünfte Griff fehlt, jeder fünfte Griff ist
//   falsch einen Halbton daneben, oktave eine Oktave daneben, quinte eine Quinte daneben, akkord ein Ton des Griffs fehlt, klopfen nur ein dumpfer Schlag statt Ton,
//   pause hält 0,12 s nach jedem fünften Griff für eine Sekunde an
// Braucht ffmpeg. Vier Rechenkerne: rund 2,5 Minuten für alles, --modi grenzt ein. Simulation, kein echtes Handy.
const fs = require('fs'), path = require('path'), os = require('os'), { execFileSync, spawn } = require('child_process');
const R = path.resolve(process.env.WB_APP || path.join(__dirname, '../..')), A = process.argv.slice(2);
const hat = (n) => A.includes('--' + n), wert = (n, d) => A.includes('--' + n) ? A[A.indexOf('--' + n) + 1] : d;
const ALT = hat('alt'), RAUM = hat('raum'), TEMPO = +wert('tempo', 1), SR = 48000, MODI = wert('modi', 'genau,mensch,luecken,falsch,oktave,quinte,akkord,klopfen,pause').split(',');
/* so viel nicht oder falsch Gespieltes darf höchstens zählen. Null geht nicht: spielt man daneben, trifft man oft den Nachbarton, der gleich danach dran ist.
   Offene Schwäche akkord: fehlt der obere Ton und liegt genau auf einem Oberton des Basses (etwa C und das C zwei Oktaven höher), ist er kaum zu unterscheiden. Eine strengere Regel kostete 2 bis 4 % der richtigen Griffe */
const GRENZE = { luecken: 0.12, falsch: 0.42, oktave: 0.4, quinte: 0.3, akkord: 0.45, klopfen: 0.17 };
global.window = global;
require(R + '/songs.js'); const LIEDER = global.KT_SONGS;

function klang() {   /* piano/*.mp3 einmal in rohe Werte wandeln */
  const d = path.join(os.tmpdir(), 'kt-mitspielen'); fs.mkdirSync(d, { recursive: true }); const B = {};
  for (const n of fs.readdirSync(R + '/piano').filter((x) => x.endsWith('.mp3'))) {
    const z = path.join(d, n + '.f32'); if (!fs.existsSync(z)) { execFileSync('ffmpeg', ['-v', 'error', '-y', '-i', R + '/piano/' + n, '-ac', '1', '-ar', String(SR), '-t', '5', '-f', 'f32le', z + '.neu']); fs.renameSync(z + '.neu', z); }
    const m = /^([A-G])(s?)(\d)/.exec(n), b = fs.readFileSync(z);
    B[12 * (+m[3] + 1) + { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 }[m[1]] + (m[2] ? 1 : 0)] = new Float32Array(b.buffer.slice(b.byteOffset, b.byteOffset + b.length - b.length % 4));
  }
  return B;
}
function raum(o) {
  const D = [1557, 1617, 1491, 1422, 1277, 1356].map((x) => ({ b: new Float32Array(x * 2), i: 0 })), a = 1 / (1 + 2 * Math.PI * 180 / SR); let y = 0, xp = 0;
  for (let i = 0; i < o.length; i++) { let s = 0; for (const d of D) { const q = d.b[d.i]; d.b[d.i] = o[i] * 0.25 + q * 0.8; d.i = (d.i + 1) % d.b.length; s += q; } const x = o[i] + s * 0.12; y = a * (y + x - xp); xp = x; o[i] = y; }
}
function kind(ids) {
  require(R + '/ktlisten.js'); const app = fs.readFileSync(R + '/app.js', 'utf8'), B = klang(), K = Object.keys(B).map(Number);
  const teil = (von, bis) => { const i = app.indexOf(von), j = app.indexOf(bis, i); if (i < 0 || j < 0) throw new Error('app.js: ' + von + ' nicht gefunden'); return app.slice(i, j); };
  const code = ALT ? teil('function followTick(', '/* 23.12.2026: neue Auswertung').trim() + ';followTick' : teil('function micStueck(', '/* Ende beim Mitspielen').trim() + ';followNeu.halt = pracHalt;followNeu';
  const STATT = { falsch: 1, oktave: 12, quinte: 7 }; let seed = 7; const rnd = () => (seed = (seed * 1103515245 + 12345) & 0x7fffffff) / 0x7fffffff, clamp = (x, a, b) => Math.max(a, Math.min(b, x));
  function ton(out, p, t, te, vel) {
    let b = K[0]; K.forEach((k) => { if (Math.abs(k - p) < Math.abs(b - p)) b = k; }); const s = B[b], r = Math.pow(2, (p - b) / 12), i0 = Math.round(t * SR), hold = Math.max(te, t + 0.12), n = Math.min((hold - t + 0.6) * SR, s.length / r - 2) | 0;
    for (let i = 0; i < n; i++) { const x = i * r, j = x | 0, f = x - j, tt = t + i / SR; if (i0 + i >= 0 && i0 + i < out.length) out[i0 + i] += (s[j] * (1 - f) + s[j + 1] * f) * vel * (tt > hold ? Math.exp(-(tt - hold) / 0.07) : 1); }
  }
  /* Knöchel auf Holz: kurzes Rauschen, tief gefiltert, dazu ein dumpfer Ton */
  function klopf(out, t) { let y = 0; for (let i = 0, i0 = t * SR | 0; i < SR * 0.12 && i0 + i < out.length; i++) { y += 0.12 * ((rnd() * 2 - 1) - y); out[i0 + i] += (y * 1.2 + 0.25 * Math.sin(2 * Math.PI * 190 * i / SR)) * Math.exp(-i / SR / 0.02); } }
  function griffe(N) { const E = []; N.sort((x, y) => x[0] - y[0]).forEach((n) => { const l = E[E.length - 1]; if (l && n[0] - l.t < 0.06) l.ns.push(n); else E.push({ t: n[0], ns: [n] }); }); return E.map((e) => ({ t: e.t, ps: [...new Set(e.ns.map((n) => n[2]))], ns: e.ns })); }
  for (const id of ids) for (const hand of ['R', 'L', 'B']) for (const modus of MODI) {
    seed = 7; const ev = griffe(LIEDER.find((s) => s.id === id).n.filter((n) => hand === 'B' || n[3] === hand).map((n) => n.slice())).filter((e) => e.t < 32); if (ev.length < 4) continue;
    /* uhr: Zeit im Stück in echte Zeit, um die Pausen verschoben */
    const HALT = modus === 'pause' ? ev.filter((e, i) => i % 5 === 4).map((e) => e.t / TEMPO + 0.12) : [], uhr = (t) => t / TEMPO + HALT.filter((h) => h < t / TEMPO).length;
    const dauer = uhr(ev[ev.length - 1].t + 2), out = new Float32Array(dauer * SR | 0);
    ev.forEach((e, i) => {
      e.off = modus === 'mensch' ? (rnd() - 0.5) * 0.12 : 0; e.weg = !['genau', 'mensch', 'pause'].includes(modus) && i > 0 && rnd() < 0.2 && (modus !== 'akkord' || e.ps.length > 1);
      const dp = e.weg && STATT[modus] ? (rnd() < 0.5 ? 1 : -1) * STATT[modus] : 0, ohne = e.weg && modus === 'akkord' ? e.ps[rnd() * e.ps.length | 0] : -1;
      if (e.weg && modus === 'klopfen') klopf(out, uhr(e.t));
      if (!e.weg || dp || ohne > 0) e.ns.filter((n) => n[2] !== ohne).forEach((n) => ton(out, n[2] + dp, uhr(e.t) + e.off, uhr(e.t) + (n[1] - e.t) / TEMPO + e.off, 0.35 + 0.3 * rnd()));
    });
    if (RAUM) raum(out); for (let i = 0; i < out.length; i++) out[i] = out[i] * 0.5 + (rnd() - 0.5) * (RAUM ? 0.004 : 0.0006);
    /* Nachbau der Umgebung aus app.js: Pakete zu 4096 Werten, alle 60 ms ein Durchgang */
    let jetzt = 0; const S = { speed: TEMPO }, v = { paused: false }, T = () => { let t = jetzt; for (const h of HALT) { if (t <= h) break; t = Math.max(h, t - 1); } return t * TEMPO; }, MET = {}, flashKeys = () => {}, timingChip = () => {}, window = global;
    const M = { sr: SR, on: true, ctx: { get currentTime() { return jetzt; } }, lag: [], ring: new Float32Array(65536), wpos: 0, total: 0, live: 0 }, P = { active: true, mode: 'play', ev: ev.map((e) => ({ t: e.t, ps: e.ps })), open: [], nextK: 0, hit: {}, bad: {}, offs: [] };
    const micAlter = (tm) => M.lag.length ? clamp(jetzt - tm - Math.min.apply(null, M.lag), 0, 0.4) : 0;
    const pruef = eval(code); let erg = {}, stand = -1, L, Ls;
    M.fo = ALT ? null : new KTFollow(SR, 0); if (M.fo && process.env.KT_O) Object.assign(M.fo.o, JSON.parse(process.env.KT_O)); M.od = new KTOnset(SR); M.ses = new KTSession(); if (ALT) { M.an = new KTListen.Analyzer(SR, 16384); M.an2 = new KTListen.Analyzer(SR, 4096); }
    for (let tick = 0; tick * 0.06 < dauer; tick++) {
      jetzt = tick * 0.06; const steht = HALT.some((h, i) => jetzt > h + i && jetzt < h + i + 1); if (steht !== v.paused) { v.paused = steht; if (steht && pruef.halt) pruef.halt(); }
      while ((M.total + 4096) / SR <= jetzt && M.total + 4096 <= out.length) { const x = out.subarray(M.total, M.total + 4096); for (let j = 0; j < 4096; j++) M.ring[(M.wpos + j) % 65536] = x[j]; M.wpos = (M.wpos + 4096) % 65536; M.total += 4096; M.lag.push(0); if (M.lag.length > 24) M.lag.shift(); if (M.fo) M.fo.feed(x); else M.od.feed(x).forEach((o) => M.ses.addOnset(o)); }
      if (M.total < 16384) continue; const vor = new Set(Object.keys(P.hit)), n0 = P.offs.length;
      if (ALT) { if (stand !== M.total) { stand = M.total; const w = out.slice(M.total - 16384, M.total); L = M.an.run(w).L; Ls = Float32Array.from(M.an2.run(w.subarray(12288)).L); } pruef(L, Ls, M.total / SR); } else pruef(M.total / SR);
      Object.keys(P.hit).filter((k) => !vor.has(k)).forEach((k, i) => { erg[k] = P.offs[n0 + i]; });
    }
    const z = { id, hand, modus, soll: 0, da: 0, schief: 0, weg: 0, geist: 0, st: [] };
    ev.forEach((e, j) => { const wo = e.t.toFixed(2) + ':' + e.ps; if (e.weg) { z.weg++; if (P.hit[j]) { z.geist++; z.st.push(wo + ':gezählt'); } return; } z.soll++; if (!P.hit[j]) { z.st.push(wo + ':fehlt'); return; } z.da++; const d = erg[j] - e.off; if (Math.abs(d) > 0.1) { z.schief++; z.st.push(wo + ':' + Math.round(d * 1000) + 'ms'); } });
    console.log(JSON.stringify(z));
  }
}
if (process.env.KT_KIND) kind(process.env.KT_KIND.split(','));
else (async () => {
  klang(); const wahl = wert('lieder', '') ? wert('lieder', '').split(',') : LIEDER.map((s) => s.id), offen = wahl.slice(), S = {}; let kaputt = 0;
  await Promise.all([0, 1, 2, 3].map(async () => { while (offen.length) { const id = offen.shift(); await new Promise((f) => { let a = ''; const k = spawn(process.execPath, [__filename, ...A], { env: { ...process.env, KT_KIND: id }, stdio: ['ignore', 'pipe', 'inherit'] }); k.stdout.on('data', (d) => { a += d; }); k.on('close', (rc) => { if (rc) kaputt++; a.split('\n').filter(Boolean).map((l) => JSON.parse(l)).forEach((z) => { const s = S[z.modus] = S[z.modus] || { soll: 0, da: 0, schief: 0, weg: 0, geist: 0 }; for (const q in s) s[q] += z[q]; if (hat('stellen') && z.st.length) console.log(z.id, z.hand, z.modus, z.st.join(' ')); }); f(); }); }); } }));
  const p = (a, b) => b ? (100 * a / b).toFixed(1) + ' %' : '-'; let gut = !kaputt;
  for (const m of MODI) { const s = S[m]; if (!s) { gut = false; continue; } const r = (s.da - s.schief) / s.soll; if (r < 0.95 || s.weg && s.geist / s.weg > GRENZE[m]) gut = false; console.log(`${m.padEnd(8)} ${s.soll} Griffe richtig gespielt: ${p(s.da - s.schief, s.soll)} richtig gewertet, ${p(s.schief, s.soll)} falsche Zeit, ${p(s.soll - s.da, s.soll)} überhört` + (s.weg ? ` | ${s.weg} ${m === 'luecken' || m === 'klopfen' ? 'nicht' : 'falsch'} gespielt: ${p(s.geist, s.weg)} trotzdem gezählt` : '')); }
  console.log(gut ? 'gut (mindestens 95 % richtig gewertet, falsch gespielte unter der Grenze)' : 'FEHLER: zu wenig richtig gewertet oder zu viel Falsches gezählt'); process.exit(gut ? 0 : 1);
})();
