// Mitspielen mit Mikrofon ohne Browser prüfen: spielt die eingebauten Stücke mit den echten Klaviertönen der App (piano/) in die Auswertung aus app.js.
// node tests/mitspielen/mitspielen.js [--alt] [--raum] [--tempo 0.5] [--lieder ode,menuett] [--modi genau,mensch,luecken,falsch] [--stellen]
//   --alt     bisherige Auswertung (followTick, Rückfall ?mit=alt)      --raum   Hall, dünner Bass und Rauschen wie über ein Handy-Mikrofon
//   KT_O='{"solo":1}' davor probiert andere Werte aus KTFollow aus
//   Modi: genau auf den Schlag, mensch bis 60 ms daneben, luecken jeder fünfte Griff fehlt, jeder fünfte Griff ist
//   falsch einen Halbton daneben, oktave eine Oktave daneben, quinte eine Quinte daneben, akkord ein Ton des Griffs fehlt, klopfen nur ein dumpfer Schlag statt Ton,
//   daneben alles einen Halbton zu hoch, daneben2 zwei (nur auf Wunsch: daraus darf die App kein verstimmtes Klavier lernen), pause hält 0,12 s nach jedem fünften Griff für eine Sekunde an
//   daneben12 und danebentief (nur auf Wunsch, 26.12.): alles eine Oktave zu hoch oder zu tief, zum Auszählen, in welcher Richtung die Hör-KI Oktaven verwechselt
//   spaet (nur auf Wunsch, 26.12.): jeder Griff kommt 140 bis 240 ms zu spät, wie bei jemandem, der hinterherhinkt. Schützt Regeln, die nach der Zeit entscheiden: diese Griffe müssen weiter zählen
//   frueh (nur auf Wunsch, 26.12.): jeder Griff kommt 130 bis 220 ms zu früh, wie bei jemandem, der vorauseilt. Maßstab für die Vorgriff-Regel: richtiges Spiel darf mit Regel nie schlechter gewertet werden als ohne (KT_O='{"vorgriff":0}')
//   Davor möglich: KT_HOER=0 ohne Hör-KI, KT_KLAVIER=<Ordner> anderes Klavier (Dateien <Taste>_<Stärke>.f32, Mono, 48 kHz), KT_CENT=-50 verstimmt, KT_SR=44100 andere Abtastrate
//   Immer auch an einem Klavier messen, von dem die Hör-KI nichts gelernt hat (Upright Piano KW, siehe LIZENZ-HoerKI.txt), sonst sind die Zahlen geschönt
//   E-Piano-Klang zum Gegenprüfen: python3 tests/mitspielen/epiano_bank.py <ordner> 9001, dann KT_KLAVIER=<ordner>. KT_O='{"vorgriff":0}' rechnet ohne die Vorgriff-Regel vom 26.12. (in der App ?vorgriff=0), KT_O='{"rueck":0}' ohne die Rückgriff-Regel vom 27.12. (?rueck=0)
// Braucht ffmpeg. Vier Rechenkerne: rund 2,5 Minuten für alles, --modi grenzt ein. Simulation, kein echtes Handy.
const fs = require('fs'), { spawn } = require('child_process'), { R, SR, klang, raumNeu, handyNeu, wie, ton, klopf, griffe, rnd, saat, lieder, netz } = require('./klang.js'), A = process.argv.slice(2);
const hat = (n) => A.includes('--' + n), wert = (n, d) => A.includes('--' + n) ? A[A.indexOf('--' + n) + 1] : d;
const ALT = hat('alt'), RAUM = hat('raum'), TEMPO = +wert('tempo', 1), PAKET = +wert('paket', ALT ? 4096 : 1024), MODI = wert('modi', 'genau,mensch,luecken,falsch,oktave,quinte,akkord,klopfen,pause').split(',');
/* so viel nicht oder falsch Gespieltes darf höchstens zählen. Null geht nicht: spielt man daneben, trifft man oft den Nachbarton, der gleich danach dran ist.
   Offene Schwäche akkord: fehlt der obere Ton und liegt genau auf einem Oberton des Basses (etwa C und das C zwei Oktaven höher), ist er kaum zu unterscheiden. Eine strengere Regel kostete 2 bis 4 % der richtigen Griffe */
const GRENZE = { luecken: 0.12, falsch: 0.42, oktave: 0.4, quinte: 0.3, akkord: 0.45, klopfen: 0.17, daneben: 0.3, daneben2: 0.3 };
const LIEDER = lieder(), GRUND = LIEDER.filter((s) => !/\d$/.test(s.id) || global.KT_SONGS.includes(s));

function kind(ids) {
  netz(); require(R + '/ktlisten.js'); const app = fs.readFileSync(R + '/app.js', 'utf8');
  const teil = (von, bis) => { const i = app.indexOf(von), j = app.indexOf(bis, i); if (i < 0 || j < 0) throw new Error('app.js: ' + von + ' nicht gefunden'); return app.slice(i, j); };
  const code = ALT ? teil('function followTick(', '/* 23.12.2026: neue Auswertung').trim() + ';followTick' : (/function andereHand.*/.exec(app) || [''])[0] + '\n' + teil('function micStueck(', '/* Ende beim Mitspielen').trim() + ';followNeu.halt = pracHalt;followNeu';
  const STATT = { daneben: 1, daneben2: 2, daneben12: 12, danebentief: -12, falsch: 1, oktave: 12, quinte: 7 }; const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
  for (const id of ids) for (const hand of ['R', 'L', 'B']) for (const modus of MODI) {
    saat(7); const ev = griffe(LIEDER.find((s) => s.id === id).n.filter((n) => hand === 'B' || n[3] === hand).map((n) => n.slice())).filter((e) => e.t < 32); if (ev.length < 4) continue;
    /* uhr: Zeit im Stück in echte Zeit, um die Pausen verschoben */
    const HALT = modus === 'pause' ? ev.filter((e, i) => i % 5 === 4).map((e) => e.t / TEMPO + 0.12) : [], uhr = (t) => t / TEMPO + HALT.filter((h) => h < t / TEMPO).length;
    const dauer = uhr(ev[ev.length - 1].t + 2), out = new Float32Array(dauer * SR | 0);
    ev.forEach((e, i) => {
      e.off = modus === 'mensch' ? (rnd() - 0.5) * 0.12 : modus === 'spaet' ? 0.14 + 0.1 * rnd() : modus === 'frueh' ? -(0.13 + 0.09 * rnd()) : 0; e.weg = !['genau', 'mensch', 'pause', 'spaet', 'frueh'].includes(modus) && (/^daneben/.test(modus) || i > 0 && rnd() < 0.2) && (modus !== 'akkord' || e.ps.length > 1);
      const dp = e.weg && STATT[modus] ? (/^daneben/.test(modus) || rnd() < 0.5 ? 1 : -1) * STATT[modus] : 0, ohne = e.weg && modus === 'akkord' ? e.ps[rnd() * e.ps.length | 0] : -1;
      if (e.weg && modus === 'klopfen') klopf(out, uhr(e.t));
      if (!e.weg || dp || ohne > 0) e.ns.filter((n) => n[2] !== ohne).forEach((n) => ton(out, n[2] + dp, uhr(e.t) + e.off, uhr(e.t) + (n[1] - e.t) / TEMPO + e.off, 0.35 + 0.3 * rnd()));
    });
    /* KT_WIE=beide: geübt wird eine Hand, gespielt werden beide */
    if (wie('beide') && hand !== 'B') LIEDER.find((s) => s.id === id).n.filter((n) => n[3] !== hand && n[0] < 32).forEach((n) => ton(out, n[2], uhr(n[0]), uhr(n[0]) + (n[1] - n[0]) / TEMPO, 0.3 + 0.2 * rnd()));
    if (RAUM) raumNeu()(out); for (let i = 0; i < out.length; i++) out[i] = out[i] * 0.5 + (rnd() - 0.5) * (RAUM ? 0.004 : 0.0006); handyNeu()(out);
    /* Nachbau der Umgebung aus app.js: Pakete zu 4096 Werten, alle 60 ms ein Durchgang */
    let jetzt = 0; const S = { speed: TEMPO, focus: hand, notes: LIEDER.find((s) => s.id === id).n.map((n) => ({ s: n[0], e: n[1], p: n[2], h: n[3] })) }, v = { paused: false }, T = () => { let t = jetzt; for (const h of HALT) { if (t <= h) break; t = Math.max(h, t - 1); } return t * TEMPO; }, MET = {}, flashKeys = () => {}, timingChip = () => {}, window = global;
    const M = { sr: SR, on: true, ctx: { get currentTime() { return jetzt; } }, lag: [], ring: new Float32Array(65536), wpos: 0, total: 0, live: 0 }, P = { active: true, mode: 'play', ev: ev.map((e) => ({ t: e.t, ps: e.ps })), open: [], nextK: 0, hit: {}, bad: {}, offs: [] };
    const micAlter = (tm) => M.lag.length ? clamp(jetzt - tm - Math.min.apply(null, M.lag), 0, 0.4) : 0;
    const pruef = eval(code); let erg = {}, stand = -1, L, Ls;
    M.fo = ALT ? null : new KTFollow(SR, 0, process.env.KT_O ? JSON.parse(process.env.KT_O) : null);  M.od = new KTOnset(SR); M.ses = new KTSession(); if (ALT) { M.an = new KTListen.Analyzer(SR, 16384); M.an2 = new KTListen.Analyzer(SR, 4096); }
    const spur = []; let naechst = 0;
    for (let i = 1; i * 0.005 < dauer; i++) {
      jetzt = i * 0.005; const steht = HALT.some((h, i) => jetzt > h + i && jetzt < h + i + 1); if (steht !== v.paused) { v.paused = steht; if (steht && pruef.halt) pruef.halt(); }
      let neu = false; while ((M.total + PAKET) / SR <= jetzt && M.total + PAKET <= out.length) { neu = true; const x = out.subarray(M.total, M.total + PAKET); for (let j = 0; j < PAKET; j++) M.ring[(M.wpos + j) % 65536] = x[j]; M.wpos = (M.wpos + PAKET) % 65536; M.total += PAKET; M.lag.push(0); if (M.lag.length > 2 * SR / PAKET) M.lag.shift(); if (M.fo) M.fo.feed(x); else M.od.feed(x).forEach((o) => M.ses.addOnset(o)); }
      /* kleine Pakete werden sofort ausgewertet, große wie früher alle 60 ms */
      if (PAKET < 4096 ? !neu : jetzt < naechst) continue; naechst = jetzt + 0.06;
      if (M.total < 16384) continue; const vor = new Set(Object.keys(P.hit)), n0 = P.offs.length;
      if (ALT) { if (stand !== M.total) { stand = M.total; const w = out.slice(M.total - 16384, M.total); L = M.an.run(w).L; Ls = Float32Array.from(M.an2.run(w.subarray(12288)).L); } pruef(L, Ls, M.total / SR); } else pruef(M.total / SR);
      Object.keys(P.hit).filter((k) => !vor.has(k)).forEach((k, i) => { erg[k] = P.offs[n0 + i]; if (!ev[k].weg) spur.push(Math.round((jetzt - uhr(ev[k].t) - ev[k].off) * 1000)); });
    }
    const z = { id, hand, modus, soll: 0, da: 0, schief: 0, weg: 0, geist: 0, st: [], spur };
    ev.forEach((e, j) => { const wo = e.t.toFixed(2) + ':' + e.ps; if (e.weg) { z.weg++; if (P.hit[j]) { z.geist++; z.st.push(wo + ':gezählt'); } return; } z.soll++; if (!P.hit[j]) { z.st.push(wo + ':fehlt'); return; } z.da++; const d = erg[j] - e.off; if (Math.abs(d) > 0.1) { z.schief++; z.st.push(wo + ':' + Math.round(d * 1000) + 'ms'); } });
    console.log(JSON.stringify(z));
  }
}
if (process.env.KT_KIND) kind(process.env.KT_KIND.split(','));
else (async () => {
  klang(); const wahl = wert('lieder', '') ? LIEDER.map((s) => s.id).filter((id) => wert('lieder', '').split(',').some((w) => w === id || w === 'schnell' + id.replace(/^\D+/, ''))) : GRUND.map((s) => s.id), offen = wahl.slice(), S = {}; let kaputt = 0;
  await Promise.all([0, 1, 2, 3].map(async () => { while (offen.length) { const id = offen.shift(); await new Promise((f) => { let a = ''; const k = spawn(process.execPath, [__filename, ...A], { env: { ...process.env, KT_KIND: id }, stdio: ['ignore', 'pipe', 'inherit'] }); k.stdout.on('data', (d) => { a += d; }); k.on('close', (rc) => { if (rc) kaputt++; a.split('\n').filter(Boolean).map((l) => JSON.parse(l)).forEach((z) => { const s = S[z.modus] = S[z.modus] || { soll: 0, da: 0, schief: 0, weg: 0, geist: 0, spur: [] }; for (const q in s) if (q === 'spur') s.spur.push(...z.spur); else s[q] += z[q]; if (hat('stellen') && z.st.length) console.log(z.id, z.hand, z.modus, z.st.join(' ')); }); f(); }); }); } }));
  const p = (a, b) => b ? (100 * a / b).toFixed(1) + ' %' : '-'; let gut = !kaputt;
  for (const m of MODI) { const s = S[m]; if (!s) { gut = false; continue; } const r = s.soll ? (s.da - s.schief) / s.soll : 1; if (r < 0.95 || s.weg && s.geist / s.weg > GRENZE[m]) gut = false; console.log(`${m.padEnd(8)} ${s.soll} Griffe richtig gespielt: ${p(s.da - s.schief, s.soll)} richtig gewertet, ${p(s.schief, s.soll)} falsche Zeit, ${p(s.soll - s.da, s.soll)} überhört` + (s.weg ? ` | ${s.weg} ${m === 'luecken' || m === 'klopfen' ? 'nicht' : 'falsch'} gespielt: ${p(s.geist, s.weg)} trotzdem gezählt` : '') + ` | Antwort nach ${s.spur.sort((a, b) => a - b)[s.spur.length >> 1]} ms, neun von zehn unter ${s.spur[s.spur.length * 0.9 | 0]} ms`); }
  console.log(gut ? 'gut (mindestens 95 % richtig gewertet, falsch gespielte unter der Grenze)' : 'FEHLER: zu wenig richtig gewertet oder zu viel Falsches gezählt'); process.exit(gut ? 0 : 1);
})();
