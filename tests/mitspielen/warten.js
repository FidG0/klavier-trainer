// „Warten auf jeden Ton“ mit Mikrofon ohne Browser prüfen: ein gedachter Spieler spielt die Stücke mit echten Klaviertönen, die App (Code aus app.js) schaltet weiter.
// node tests/mitspielen/warten.js [--alt] [--raum] [--tempo 1.2] [--lieder ode,schnell125] [--modi tempo,mensch,...] [--stellen]
//   --alt     Rückfall ?fluss=0 (Anhalten vor jedem Ton)      WB_APP=<Ordner> prüft eine andere Fassung der App
//   Modi: tempo spielt das Stück im Originaltempo durch, mensch dazu bis 40 ms ungenau und mit schwankendem Tempo, langsam überlegt vor jedem Ton 0,6 bis 2,4 s (der Lautsprecher spielt mit und kommt ins Mikrofon),
//   falsch trifft jeden zehnten Griff einen Halbton daneben (oktave, quinte entsprechend; eine Oktave hat dieselben Obertöne, da ist bis 30 % erlaubt), stopp hört nach jedem zwölften Griff 2,5 s auf, klopf klopft in diesen Pausen, stimme redet darin ab 1 s (--redeab 0.4 früher)
//   Wie am Handy, davor setzen: KT_MIK=0.1 der Ton kommt so viel später an, KT_VIDEO=0.2 so lange braucht das Video nach jedem Anlauf, KT_SPIELER=0.6 der Spieler spielt nur mit 60 % vom Tempo des Stücks, KT_RUCK=0.12 so lange friert die Seite etwa einmal je Sekunde ein
// Hängt die App mehr als 0,7 s hinterher, merkt der Spieler es, wartet 0,8 s und spielt den Ton, den die App zeigt: das ist ein „Stocker“.
const fs = require('fs'), { spawn } = require('child_process'), { R, SR, klang, raumNeu, handyNeu, wie, ton, klopf, silbe, griffe, rnd, saat, lieder, netz } = require('./klang.js'), A = process.argv.slice(2);
const hat = (n) => A.includes('--' + n), wert = (n, d) => A.includes('--' + n) ? A[A.indexOf('--' + n) + 1] : d;
const TEMPO = +wert('tempo', 1), MODI = wert('modi', 'tempo,mensch,langsam,falsch,oktave,quinte,klopf,stimme').split(','), LIEDER = lieder(), GRUND = LIEDER.filter((s) => global.KT_SONGS.includes(s)), DAUER = 24, STATT = ['falsch', 'oktave', 'quinte'];
const app = fs.readFileSync(R + '/app.js', 'utf8'), NEU = app.includes('function flussTick('), ALT = hat('alt') || !NEU;
/* ganze Funktionen aus app.js holen, damit wirklich der Code der App läuft */
const hol = (n) => { const m = new RegExp('^function ' + n + '\\(.*(?:\\n(?!\\}).*)*(?:\\n\\})?', 'm').exec(app); if (!m) return ''; const z = m[0].split('\n')[0]; return /\}\s*(\/\*.*)?$/.test(z) && (z.match(/\{/g) || []).length === (z.match(/\}/g) || []).length ? z : m[0]; };
const CODE = ['evPitches', 'evIdx', 'micTarget', 'micResync', 'micTick', 'micUrteil', 'micStueck', 'micAlter', 'pracFlow', 'pracOnOk', 'pracOnWrong', 'pracTick', 'micPaket', 'flussNeu', 'flussAus', 'flussEnde', 'andereHand', 'flussHoert', 'flussEcho', 'flussTick', 'flussSchritt', 'flussWieder', 'flussStimme', 'flussOk', 'flussStart', 'flussWeiter', 'flussUhr', 'flussBild', 'eineHand', 'flussHalt', 'flussPause'].map(hol).join('\n');


function lauf(id, hand, modus) {
  netz(); require(R + '/ktlisten.js'); saat(11);
  const noten = LIEDER.find((s) => s.id === id).n.map((n) => ({ s: n[0], e: n[1], p: n[2], h: n[3] })), eigene = noten.filter((n) => hand === 'B' || n.h === hand);
  const E = griffe(eigene.map((n) => [n.s, n.e, n.p, n.h])).filter((e) => e.t < DAUER); if (E.length < 6) return null;
  /* was die App für das Stück hält */
  const irr = () => { const s = (E.length * 7919) % 101; let z = s; return () => (z = (z * 73 + 41) % 9973) / 9973; }, wz = irr();
  const soll4 = (e) => !wie('liste') ? e.ps : e.ps.filter((p, i) => i === 0 || wz() > 0.03).concat(wz() < 0.04 * e.ps.length ? [e.ps[0] + (wz() < 0.7 ? 12 : wz() < 0.5 ? 7 : -12)] : []).filter((p, i, a) => a.indexOf(p) === i);
  const vnotes = [], vevents = E.map((e) => ({ t: e.t, idx: soll4(e).map((p) => { vnotes.push({ p }); return vnotes.length - 1; }) }));
  const kennt = !wie('liste') ? noten : noten.filter((n) => hand !== 'B' && n.h !== hand).concat(...vevents.map((e, k) => e.idx.map((i) => ({ s: e.t, e: E[k].ns[0][1], p: vnotes[i].p, h: hand })))).sort((a, b) => a.s - b.s);
  let jetzt = 0, pausen = 0, lautAb = 0, lautT = 0; const box = new Float32Array(SR * 400), uhren = [], out = new Float32Array(SR * 400), hall = hat('raum') ? raumNeu() : null, handy = handyNeu(), fertig = { da: false }, spiel = [];
  const setTimeout = (f, ms) => { uhren.push({ t: jetzt + ms / 1000, f }); }, performance = { now: () => jetzt * 1000 }, document = { hidden: false }, clamp = (x, a, b) => Math.max(a, Math.min(b, x)), window = global, UHR = {}, dirty = () => {}, FLUSS = !ALT, MIT23 = true, tonAus = (m) => { v.muted = !!m; }, location = { search: '' }, HOER = true, VORGRIFF = process.env.KT_VORGRIFF !== '0', HH = { max: 0, fa: 0 }, hhWeg = () => {}, lekt = () => 0;   /* 26.12. (Runde 3): was micPaket, micUrteil und flussOk seit den Paketen dieses Tages zusätzlich brauchen. KT_VORGRIFF=0 = Rückfall ?vorgriff=0 */
  const S = { speed: TEMPO, vevents, vnotes, notes: kennt, set: { sync: 0 }, demo: false, focus: hand }, MET = {}, MR = { on: false }, PS = { flow: true }, hoerer = {};
  const SPIEL = +process.env.KT_SPIELER || (wie('eilig') ? 1.15 : 1), VSTART = +process.env.KT_VIDEO || 0.05, MIK = +process.env.KT_MIK || 0, RUCK = +process.env.KT_RUCK || 0; let friert = 0, steht = 0, spruenge = 0, abstand = [];
  /* Video: läuft 50 ms nach play() los, das Pause-Ereignis kommt etwas später */
  const v = { duration: 1e4, paused: true, starts: 0, muted: false, rate: TEMPO, basis: 0, ab: 0, get currentTime() { return this.paused ? this.basis : this.basis + Math.max(0, jetzt - this.ab) * this.rate; }, set currentTime(t) { if (t < this.currentTime - 0.1 || t > this.currentTime + 0.25) { spruenge++; if (hat("spur")) process.stderr.write(`Sprung ${(t - this.currentTime).toFixed(2)} bei Griff ${M.i} von ${E.length}\n`); } this.basis = t; this.ab = Math.max(this.ab, jetzt); }, get playbackRate() { return this.rate; }, set playbackRate(r) { this.basis = this.currentTime; this.ab = Math.max(this.ab, jetzt); this.rate = r; },
    play() { if (this.paused) { this.paused = false; this.starts++; this.ab = jetzt + VSTART; } return null; }, pause() { if (!this.paused) { this.basis = this.currentTime; this.paused = true; pausen++; box.fill(0, (jetzt + 0.12) * SR | 0, (jetzt + 3) * SR | 0); setTimeout(() => hoerer.pause && hoerer.pause(), 5); } } };
  const T = () => v.currentTime, seekDisp = (t) => { v.currentTime = t; }, nichts = () => {}, micShow = nichts, recLog = nichts, flashKeys = nichts, hitFx = nichts, updateUI = nichts, armStopOff = nichts, micDone = nichts, toast = nichts, nmo = String, $ = () => ({ style: { setProperty() {} } }), followNeu = nichts, pracEnde = nichts;
  const pracFinish = () => { fertig.da = true; }; let warnung = 0;
  const P = { active: true, mode: 'wait', k0: 0, k1: vevents.length - 1, bad: {}, hit: {}, flowTo: null, flowK: -1 }, M = { on: true, sr: SR, ctx: { get currentTime() { return jetzt; } }, lag: [], ring: new Float32Array(65536), wpos: 0, total: 0, live: -1, i: 0, ok: 0, bad: 0, E: [], hide: 0, ts: -1, an: new KTListen.Analyzer(SR, 16384), an2: new KTListen.Analyzer(SR, 4096), od: new KTOnset(SR), ses: new KTSession() };
  const F = eval(CODE + '\n;({micTick,micTarget,micResync,pracTick,paket:typeof micPaket==="function"?micPaket:null,fluss:typeof flussNeu==="function"?flussNeu:null,pause:typeof flussPause==="function"?flussPause:null})'); if (F.fluss && !ALT) M.fl = F.fluss(); if (process.env.KT_O && !ALT) M.fo = new KTFollow(SR, 0, JSON.parse(process.env.KT_O));
  hoerer.pause = () => { if (F.pause && F.pause()) return; M.deaf = jetzt * 1000 + 550; setTimeout(() => { if (v.paused) F.micResync(); }, 120); };
  const PAKET = ALT ? 4096 : 1024, alteEin = (x) => { if (M.live < 0) M.live = 0; for (let j = 0; j < x.length; j++) M.ring[(M.wpos + j) % 65536] = x[j]; M.wpos = (M.wpos + x.length) % 65536; M.total += x.length; M.lag.push(0); if (M.lag.length > 24) M.lag.shift(); M.od.feed(x).forEach((o) => M.ses.addOnset(o)); };
  /* Spieler */
  let j = 0, naechst = 1.8, stock = 0, ruck = [], schwung = 1, still = null, klopfAb = 0, eigen = 0, zuletzt = 0, gezeigt = 0, wart = 1.8, spur = [], schlag = {}, richtigFalsch = 0, falschN = 0, falschK = {}, istAus = false; const zeitAb = {};
  const spiele = (k, falsch) => { const e = E[k], dp = falsch ? (rnd() < 0.5 ? 1 : -1) * (modus === 'oktave' ? 12 : modus === 'quinte' ? 7 : 1) : 0, z = modus === 'mensch' ? (rnd() - 0.5) * 0.08 : 0; e.ns.forEach((n, i) => { const rz = z + (wie('roll') && i ? 0.045 * rnd() : 0); ton(out, n[2] + dp, jetzt + 0.05 + rz, jetzt + 0.05 + rz + Math.min(1.5, (n[1] - e.t) / TEMPO), 0.35 + 0.3 * rnd()); }); if (wie('beide')) { const bis = k + 1 < E.length ? E[k + 1].t : e.t + 2; noten.filter((n) => hand !== 'B' && n.h !== hand && n.s >= e.t - 0.03 && n.s < bis - 0.03).forEach((n) => ton(out, n.p, jetzt + 0.05 + z + Math.max(0, n.s - e.t) / TEMPO, jetzt + 0.05 + z + Math.max(0.1, Math.min(3, n.e - e.t)) / TEMPO, 0.3 + 0.2 * rnd())); } if (!dp) schlag[k] = jetzt + 0.05 + z; if (falsch) { falschN++; falschK[k] = true; } };
  F.micTarget(0, null); let i0 = 0, tick = 0, anzeige = 0, anfang = 0, ende = 0;
  for (let q = 1; jetzt < 380 && !fertig.da; q++) {
    jetzt = q * 0.005;
    if (RUCK && jetzt >= friert && rnd() < 0.005) friert = jetzt + RUCK * (0.5 + rnd()); const frei = jetzt >= friert;
    if (anfang && still == null && j < E.length) { if (v.paused || jetzt < v.ab) steht += 0.005; }
    if (frei) for (let u = 0; u < uhren.length; u++) if (uhren[u].t <= jetzt) { const f = uhren.splice(u--, 1)[0].f; f(); }
    /* die App spielt über den Lautsprecher mit, 0,12 s später im Mikrofon */
    if (!v.paused && !v.muted && jetzt >= v.ab) { const t = v.currentTime, los = lautAb !== v.starts; if (los) lautAb = v.starts; noten.forEach((n) => { if (n.e > t && (los ? n.s <= t : n.s > lautT && n.s <= t)) ton(box, n.p, jetzt + 0.12, jetzt + 0.12 + Math.min(1.5, n.e - t), 0.12); }); lautT = t; }
    const neuK = M.i; if (neuK !== gezeigt) { for (let k = gezeigt; k < neuK; k++) { if (schlag[k] != null) spur.push(jetzt - schlag[k]); if (falschK[k] && P.hit[k] && !P.bad[k] && schlag[k] == null) { richtigFalsch++; if (hat('spur')) process.stderr.write(`${id} ${hand} falscher Griff ${k} (${E[k].ps}) als richtig gezählt\n`); } if (k >= j) { eigen++; if (hat('spur')) process.stderr.write(`${id} ${hand} ${modus} von allein ${k} (${E[k].ps}) bei ${jetzt.toFixed(2)}, letzter Schlag ${(jetzt - zuletzt).toFixed(2)} her, laut ${!v.muted}\n`); } } gezeigt = neuK; wart = jetzt; }
    if (modus === 'langsam') { if (gezeigt >= j) { j = gezeigt; if (jetzt >= naechst) { spiele(j, false); if (!anfang) anfang = jetzt; zuletzt = jetzt; j++; naechst = jetzt + 0.6 + 1.8 * rnd(); } } else if (jetzt - wart > 3.2 && jetzt > naechst) { stock++; spiele(gezeigt, false); naechst = jetzt + 1.2; wart = jetzt; } }
    else if (still != null) {
      if ((modus === 'klopf' || modus === 'stimme') && jetzt >= klopfAb && jetzt < still - 0.8) { (modus === 'klopf' ? klopf : silbe)(out, jetzt); klopfAb = jetzt + (modus === 'klopf' ? 0.35 : 0.2 + 0.15 * rnd()); }
      if (jetzt >= still) { still = null; if (j < E.length || gezeigt < E.length) { j = Math.min(gezeigt, E.length - 1); naechst = jetzt; } }
    } else if (jetzt >= naechst && j < E.length) {
      if (gezeigt < j && jetzt - zuletzt > 0 && jetzt - (schlag[gezeigt] != null ? schlag[gezeigt] : zeitAb[gezeigt] || jetzt) > 0.7) { stock++; ruck.push(E[gezeigt].t.toFixed(2) + ':' + E[gezeigt].ps); still = jetzt + 0.8; }
      else {
        const f = STATT.includes(modus) && j > 2 && rnd() < 0.1 && !falschK[j]; zeitAb[j] = jetzt + 0.05; spiele(j, f); if (!anfang) anfang = jetzt; zuletzt = jetzt; if (modus === 'mensch') schwung = clamp(schwung + (rnd() - 0.5) * 0.06, 0.9, 1.12);
        naechst = jetzt + (j + 1 < E.length ? (E[j + 1].t - E[j].t) / TEMPO / schwung / SPIEL : 9); j++;
        if (['stopp', 'klopf', 'stimme'].includes(modus) && j % 12 === 0 && j < E.length) { still = jetzt + 2.5 + (modus === 'stimme' ? 1 : 0); klopfAb = jetzt + (modus === 'stimme' ? +wert('redeab', 1) : 0.4); }
      }
    } else if (j >= E.length && gezeigt < E.length && jetzt - zuletzt > 1.2) { stock++; ruck.push(E[gezeigt].t.toFixed(2) + ':' + E[gezeigt].ps); spiele(gezeigt, false); zuletzt = jetzt; if (gezeigt + 1 < E.length) { j = gezeigt + 1; naechst = jetzt + (E[j].t - E[j - 1].t) / TEMPO; } }
    while (frei && (M.total + PAKET) / SR <= jetzt - 0.004 - MIK) { const x = out.slice(M.total, M.total + PAKET); for (let i = 0; i < PAKET; i++) x[i] += box[M.total + i]; if (hall) hall(x); for (let i = 0; i < PAKET; i++) x[i] = x[i] * 0.5 + (rnd() - 0.5) * (hall ? 0.004 : 0.0006); handy(x); if (ALT) alteEin(x); else F.paket(x); }
    if (frei && q % 12 === 0) F.micTick(); if (frei && q % 3 === 0) F.pracTick();
  }
  const soll = (E[E.length - 1].t - E[0].t) / TEMPO; ende = jetzt - 0.38;
  return { id, hand, modus, steht, spruenge, n: E.length, fertig: fertig.da ? 1 : 0, stock, eigen, soll, ist: ende - anfang, spur, falschN, richtigFalsch, pausen, uebergangen: Object.keys(P.bad).filter((k) => !falschK[k]).length, ruck };
}
if (process.env.KT_KIND) { const id = process.env.KT_KIND; for (const h of ['R', 'L', 'B']) for (const m of MODI) { const z = lauf(id, h, m); if (z) console.log(JSON.stringify(z)); } }
else (async () => {
  klang(); const w = wert('lieder', ''), offen = (w ? LIEDER.filter((s) => w.split(',').some((x) => x === s.id || !global.KT_SONGS.includes(s) && x === 'schnell' + s.id.replace(/^\D+/, ''))) : GRUND).map((s) => s.id), Z = []; let kaputt = 0;
  await Promise.all([0, 1, 2, 3].map(async () => { while (offen.length) { const id = offen.shift(); await new Promise((f) => { let a = ''; const k = spawn(process.execPath, [__filename, ...A], { env: { ...process.env, KT_KIND: id }, stdio: ['ignore', 'pipe', 'inherit'] }); k.stdout.on('data', (d) => { a += d; }); k.on('close', (rc) => { if (rc) kaputt++; a.split('\n').filter(Boolean).forEach((l) => Z.push(JSON.parse(l))); f(); }); }); } }));
  let gut = !kaputt; const sum = (L, k) => L.reduce((a, z) => a + z[k], 0);
  for (const m of MODI) { const L = Z.filter((z) => z.modus === m); if (!L.length) { gut = false; continue; } const n = sum(L, 'n'), sp = L.flatMap((z) => z.spur).sort((a, b) => a - b), st = 100 * sum(L, 'stock') / n, ei = 100 * sum(L, 'eigen') / n, fe = L.filter((z) => z.fertig).length;
    if (fe < L.length || (m === 'tempo' || m === 'mensch') && st > 1.5 || ei > (m === 'klopf' || m === 'stimme' ? 5 : 1) || STATT.includes(m) && sum(L, 'richtigFalsch') > (m === 'oktave' ? 0.3 : 0.2) * sum(L, 'falschN')) gut = false;
    console.log(`${m.padEnd(8)} ${n} Griffe, ${fe} von ${L.length} Stücken zu Ende, ${st.toFixed(1)} Stocker je 100 Griffe, ${ei.toFixed(1)} von 100 ohne Anschlag weitergeschaltet, ${(100 * sum(L, 'uebergangen') / n).toFixed(1)} von 100 zu Unrecht als Fehler gezählt` + (m === 'tempo' || m === 'mensch' ? `, ${Math.round(100 * sum(L, 'soll') / sum(L, 'ist'))} % vom Tempo` : '') + (STATT.includes(m) ? `, ${sum(L, 'richtigFalsch')} von ${sum(L, 'falschN')} falschen als richtig gezählt` : '') + ` | weiter nach ${Math.round(1000 * sp[sp.length >> 1])} ms, neun von zehn unter ${Math.round(1000 * sp[sp.length * 0.9 | 0])} ms, Video stand ${(100 * sum(L, "steht") / sum(L, "ist")).toFixed(0)} % der Zeit, hielt ${(100 * sum(L, 'pausen') / n).toFixed(1)} Mal, sprang ${(100 * sum(L, 'spruenge') / n).toFixed(1)} Mal je 100`);
    if (hat('stellen')) L.forEach((z) => (z.stock || z.eigen || !z.fertig) && console.log('  ', z.id, z.hand, 'Stocker', z.stock, 'von allein', z.eigen, z.fertig ? '' : 'NICHT FERTIG', z.ruck.join(' '))); }
  console.log(gut ? 'gut' : 'FEHLER: stockt zu oft, schaltet von allein weiter oder kommt nicht zu Ende'); process.exit(gut ? 0 : 1);
})();
