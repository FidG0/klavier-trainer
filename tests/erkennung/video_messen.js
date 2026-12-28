/* Messung der Video-Erkennung (ktvideo.js) an eigenen Testvideos, 13.12.2026.
   Bildet den Weg im Browser nach (app.js scanVideo): Bilder auf 640 px Breite, 12 Kalibrierbilder bei 10 % bis 90 %,
   dann die Bilder so, wie requestVideoFrameCallback sie beim schnellen Abspielen liefert (nicht jedes Bild),
   danach Abgleich mit der Tonspur (22050 Hz mono), Tonhöhen-Check, Filter wie in app.js.

   Aufruf:  node tests/erkennung/video_messen.js <video.mp4> <wahrheit.json> [modus] [ktvideo.js]
     modus: browser (Standard, jedes 2. oder 3. Bild, etwa 12 pro Videosekunde), langsam (jedes 3. oder 4.), alle
   Ausgabe: eine JSON-Zeile mit Treffern, Präzision, Trefferquote, F1, Fehlerarten, Versatz und Hand. */
'use strict';
const { spawn, execFileSync } = require('child_process');
const fs = require('fs'), path = require('path');
const [video, wahr, modus = 'browser', kvPfad] = process.argv.slice(2);
const KV = require(path.resolve(kvPfad || path.join(__dirname, '..', '..', 'ktvideo.js')));
/* Hände wie in der App zu Ende rechnen. Spalte handApp = was der Nutzer am Ende sieht (Anteil richtige Hand in Prozent), dazu handFalsch
   (Töne in der falschen Hand), fest (im Video klar gesehen, die App hält sie fest) und festFalsch (davon falsch).
   27.12. (Endprüfung): Bis dahin rechnete handApp nur einen Teil des App-Wegs nach (ohne Hand-KI, ohne die festen Töne, ohne die Figuren-Regel)
   und zeigte deshalb nicht, was der Nutzer sieht: Im Testvideo mit eng liegenden Händen maß es 77 %, die App kam auf 90 %, und eine Verschlechterung
   dort blieb unbemerkt. Jetzt läuft die echte Funktion fertigNotes aus app.js mit der Hand-KI aus ktlr.js (Ordner KT_APP, sonst dieser App-Ordner).
   KT_HANDFEST=0 rechnet wie mit ?handfest=0. Kennt eine ältere App fertigNotes nicht, rechnet der alte Nachbau (assignHands, splitHands, fixHands). */
const vm = require('vm');
function appHaende() {
  const appDir = process.env.KT_APP || path.join(__dirname, '..', '..'), src = fs.readFileSync(path.join(appDir, 'app.js'), 'utf8');
  const fnSrc = name => { const i = src.indexOf('\nfunction ' + name + '('); if (i < 0) return ''; let k = src.indexOf('{', i), d = 0; for (; k < src.length; k++) { const ch = src[k]; if (ch === '{') d++; else if (ch === '}') { d--; if (!d) break; } } return src.slice(i, k + 1); };
  const ctx = { console, Math, JSON, Float32Array, Float64Array, Uint8Array, Int8Array, Object, Array, atob }; vm.createContext(ctx);
  if (fnSrc('fertigNotes') && fs.existsSync(path.join(appDir, 'ktlr.js'))) {
    vm.runInContext('var self = this, window = this;', ctx);
    vm.runInContext(fs.readFileSync(path.join(appDir, 'ktlr.js'), 'utf8'), ctx);
    /* alles, was fertigNotes außer den Händen anstößt (Fingersatz, Ansicht, Speichern), ist hier leer */
    vm.runInContext('var S = {}, HANDFEST = ' + (process.env.KT_HANDFEST === '0' ? 'false' : 'true') + ', AV = {}, vis = {};\n' +
      'function kiOn() { return true; } function fingering() {} function applyView() {} function updateUI() {} function dirty() {} function buildSections() {} function renderTimelineLayer() {} function updateSub() {} function fingerTemplates() {}\n' +
      ['groupEvents', 'buildEvents', 'assignHands', 'splitHands', 'fixHands', 'fertigNotes'].map(fnSrc).join('\n') + `
    function runHands(L, hint) {
      S = { demo: false, presetRev: null, hHint: hint, set: {}, notes: L.map(function (n, i) { return { s: n.s, e: n.e, p: n.p, a: 0.9, h: n.h || null, hc: n.hc || 0, _i: i }; }) };
      fertigNotes(true);
      return S.notes;
    }`, ctx);
    return ctx.runHands;
  }
  vm.runInContext('var window = {}; var S = {}; function finishNotes(){} function saveSong(){}\n' + ['groupEvents', 'buildEvents', 'assignHands', 'splitHands', 'fixHands', 'handsFinal'].map(fnSrc).join('\n') + `
  function runHands(L) {
    S = { demo: false, backend: 'video', set: { sens: 50 }, notes: L.map(function (n, i) { return { s: n.s, e: n.e, p: n.p, a: 0.9, h: n.h || null, _i: i }; }) };
    S.notes.sort(function (a, b) { return a.s - b.s || a.p - b.p; }); buildEvents();
    var needH = S.notes.some(function (n) { return !n.h; });
    S.notes.forEach(function (n) { n.h0 = n.h || ''; });
    if (needH) { var keepH = S.notes.map(function (n) { return n.h; }); assignHands(); S.notes.forEach(function (n, i) { if (keepH[i]) n.h = keepH[i]; }); }
    var noHint = !S.notes.some(function (n) { return n.h0; });
    if (noHint) S.notes.forEach(function (n) { n.hv = n.h; });
    splitHands(); fixHands();
    return S.notes;
  }`, ctx);
  return ctx.runHands;
}

function probe(f) {
  const o = JSON.parse(execFileSync('ffprobe', ['-v', 'error', '-select_streams', 'v:0', '-show_entries', 'stream=width,height,r_frame_rate:format=duration', '-of', 'json', f]).toString());
  const st = o.streams[0], fr = st.r_frame_rate.split('/');
  return { w: st.width, h: st.height, fps: +fr[0] / +fr[1], dur: +o.format.duration };
}
function bild(f, t, W, H) {
  const b = execFileSync('ffmpeg', ['-v', 'error', '-ss', String(t), '-i', f, '-frames:v', '1', '-vf', `scale=${W}:${H}`, '-f', 'rawvideo', '-pix_fmt', 'rgba', '-'], { maxBuffer: 1 << 26 });
  return { data: new Uint8ClampedArray(b.buffer, b.byteOffset, W * H * 4), width: W, height: H };
}
function ton(f) {
  const b = execFileSync('ffmpeg', ['-v', 'error', '-i', f, '-vn', '-ac', '1', '-ar', '22050', '-f', 'f32le', '-'], { maxBuffer: 1 << 30 });
  return new Float32Array(b.buffer.slice(b.byteOffset, b.byteOffset + b.length));
}
function rng(seed) { let s = seed >>> 0; return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; }; }

(async () => {
  const P = probe(video), W = 640, H = Math.round(W * P.h / P.w);
  /* Kalibrierung wie scanVideo */
  const frames = [];
  for (let i = 0; i < 12; i++) frames.push(bild(video, P.dur * (0.1 + 0.8 * i / 11), W, H));
  const cal = KV.calibrate(frames);
  const out = { video: path.basename(video), modus };
  if (!cal.ok) { out.fehler = 'Kalibrierung: ' + cal.why; console.log(JSON.stringify(out)); return; }
  out.cal = { view: cal.view ? (cal.view.top ? 'Rand ' : '') + (cal.view.hell ? 'hell ' : '') + (cal.view.hohl ? 'Rahmen' : '') : '', base: cal.base, ww: +cal.ww.toFixed(2), kt: cal.kt, nKeys: cal.keys.length, full: cal.full, lo: cal.keys[0].m, hi: cal.keys[cal.keys.length - 1].m };
  const ex = new KV.Extractor(cal), R = rng(11);
  const step = () => modus === 'alle' ? 1 : modus === 'langsam' ? 3 + (R() < 0.5 ? 1 : 0) : 2 + (R() < 0.45 ? 1 : 0);
  let next = 0, idx = 0;
  await new Promise((res, rej) => {
    const p = spawn('ffmpeg', ['-v', 'error', '-i', video, '-vf', `scale=${W}:${H}`, '-f', 'rawvideo', '-pix_fmt', 'rgba', '-']);
    const FS = W * H * 4; let buf = Buffer.alloc(0);
    p.stdout.on('data', ch => {
      buf = buf.length ? Buffer.concat([buf, ch]) : ch;
      while (buf.length >= FS) {
        const fr = buf.subarray(0, FS); buf = buf.subarray(FS);
        if (idx === next) { ex.add(idx / P.fps, { data: new Uint8ClampedArray(fr.buffer, fr.byteOffset, FS), width: W, height: H }); next += step(); }
        idx++;
      }
      buf = Buffer.from(buf);
    });
    p.on('close', res); p.on('error', rej);
  });
  const r = ex.finish();
  out.frames = ex.frames; out.handMode = ex.handMode; out.v = +(r.v || 0).toFixed(1);
  let notes = r.notes;
  if (notes.length >= 30) {
    const x = ton(video), al = KV.alignAudio(notes, x, 22050); KV.applyAlign(notes, al);
    const pc = KV.pitchCheck(notes, x, 22050, { full: process.env.KT_NOFULL ? false : (r.cal && r.cal.full) });
    if (pc.shift) notes.forEach(n => { n.p += pc.shift; });
    notes = notes.filter(n => n.p >= 21 && n.p <= 108 && n.e > n.s);
    out.align = { d: al.d, conf: al.conf && +al.conf.toFixed(2), snapped: al.snapped }; out.shift = pc.shift; out.pcScore = Object.fromEntries(Object.entries(pc.score).map(([k, v]) => [k, +v.toFixed(3)]));
  } else out.unter30 = true;   /* App nimmt dann den Ton-Weg */
  /* Wahrheit: nur Töne, die im Bild liegen */
  let T = JSON.parse(fs.readFileSync(wahr, 'utf8'));
  const side = video.replace(/\.mp4$/, '.json');
  let gleich = false;
  if (fs.existsSync(side)) { const sj = JSON.parse(fs.readFileSync(side, 'utf8')); T = T.filter(n => n[2] >= sj.lo && n[2] <= sj.hi); gleich = sj.farben_gleich; if (sj.vorspann) T = T.map(n => [n[0] + sj.vorspann, n[1] + sj.vorspann, n[2], n[3], n[4]]); }
  /* Zuordnung: je Wahrheitston höchstens ein Treffer, nächster Anschlag zuerst */
  const tol = 0.05, usedE = new Set(), pairs = [];
  const cand = [];
  T.forEach((t, i) => notes.forEach((n, j) => { if (n.p === t[2] && Math.abs(n.s - t[0]) <= tol) cand.push([Math.abs(n.s - t[0]), i, j]); }));
  cand.sort((a, b) => a[0] - b[0]); const usedT = new Set();
  cand.forEach(([d, i, j]) => { if (usedT.has(i) || usedE.has(j)) return; usedT.add(i); usedE.add(j); pairs.push([i, j]); });
  const tp = pairs.length, prec = tp / Math.max(1, notes.length), rec = tp / Math.max(1, T.length);
  out.wahr = T.length; out.erkannt = notes.length; out.treffer = tp;
  out.praez = +(prec * 100).toFixed(1); out.quote = +(rec * 100).toFixed(1); out.f1 = +(200 * prec * rec / Math.max(1e-9, prec + rec)).toFixed(1);
  /* Fehlerarten der übrigen erkannten Töne */
  const fe = { oktave: 0, halbton: 0, zeit: 0, sonst: 0 };
  notes.forEach((n, j) => {
    if (usedE.has(j)) return;
    const near = (dp, tt) => T.some((t, i) => !usedT.has(i) && Math.abs(n.p - t[2]) === dp && Math.abs(n.s - t[0]) <= tt);
    if (near(12, tol) || near(24, tol)) fe.oktave++; else if (near(1, tol) || near(2, tol)) fe.halbton++; else if (near(0, 0.25)) fe.zeit++; else fe.sonst++;
  });
  out.falsch = fe;
  if (process.env.KT_DETAIL) { const ue = notes.filter((n, j) => !usedE.has(j)).map(n => [+n.s.toFixed(3), n.p, n.h]); const ft = T.filter((t, i) => !usedT.has(i)).map(t => [+t[0].toFixed(3), t[2], t[3]]); console.error('FALSCH', JSON.stringify(ue.slice(0, 40))); console.error('FEHLT ', JSON.stringify(ft.slice(0, 40))); }
  const fehlt = T.filter((t, i) => !usedT.has(i)); out.fehltBeispiel = fehlt.slice(0, 6).map(t => [+t[0].toFixed(2), t[2], t[3]]);
  const ds = pairs.map(([i, j]) => notes[j].s - T[i][0]).sort((a, b) => a - b);
  out.versatzMs = ds.length ? Math.round(1000 * ds.reduce((s, x) => s + x, 0) / ds.length) : null;
  out.versatzMedAbsMs = ds.length ? Math.round(1000 * ds.map(Math.abs).sort((a, b) => a - b)[ds.length >> 1]) : null;
  /* Dauer: Ende innerhalb 20 % der Dauer oder 80 ms */
  out.endeOk = +(100 * pairs.filter(([i, j]) => Math.abs(notes[j].e - T[i][1]) <= Math.max(0.08, 0.2 * (T[i][1] - T[i][0]))).length / Math.max(1, tp)).toFixed(1);
  { const fin = appHaende()(notes, ex.handMode), am = []; fin.forEach(n => { am[n._i] = n.h; });
    const ok = pairs.filter(([i, j]) => am[j] === T[i][3]).length, fest = pairs.filter(([i, j]) => notes[j].hc >= 2);
    out.handApp = +(100 * ok / Math.max(1, tp)).toFixed(1); out.handFalsch = tp - ok; out.fest = fest.length; out.festFalsch = fest.filter(([i, j]) => notes[j].h !== T[i][3]).length; }
  out.gleicheFarbe = gleich;   /* bei gleicher Farbe zählt nur, dass das Video keine falsche Trennung vorgibt (handOhne hoch ist richtig) */
  { const ok = pairs.filter(([i, j]) => notes[j].h === T[i][3]).length, ohne = pairs.filter(([i, j]) => !notes[j].h).length; out.hand = +(100 * ok / Math.max(1, tp)).toFixed(1); out.handOhne = ohne; }
  /* für die Abstimmung der Hand-Zuordnung: erkannte Töne mit richtiger Hand und Hinweis aus dem Video ablegen */
  /* 28.12.: KT_NOTEN=<Ordner> legt die fertigen Noten ab (fuer abgleich_messen.js: Bild gegen Ton) */
  if (process.env.KT_NOTEN) fs.writeFileSync(path.join(process.env.KT_NOTEN, path.basename(video, '.mp4') + '.json'), JSON.stringify({ full: !!(r.cal && r.cal.full), lo: Math.min(...r.cal.keys.map(k => k.m)) + (out.shift || 0), hi: Math.max(...r.cal.keys.map(k => k.m)) + (out.shift || 0), hm: out.handMode, n: notes.map(n => [n.s, n.e, n.p, n.h || '', n.hc || 0]), wahr: T }));
  if (process.env.KT_HAND) fs.writeFileSync(path.join(process.env.KT_HAND, path.basename(video, '.mp4') + '.json'), JSON.stringify({ art: out.handMode, n: pairs.map(([i, j]) => [notes[j].s, notes[j].e, notes[j].p, T[i][3], notes[j].h || '']) }));
  console.log(JSON.stringify(out));
})().catch(e => { console.log(JSON.stringify({ video: path.basename(video), fehler: String(e && e.stack || e).slice(0, 300) })); });
