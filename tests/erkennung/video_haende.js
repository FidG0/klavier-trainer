/* Hände aus dem Video für Töne aus der Tonerkennung messen (gefilmtes Klavier ohne fallende Blöcke), 13.12.2026.
   Die Töne sind hier die richtigen Töne aus der Wahrheit (so zählt nur die Handzuordnung, nicht die Tonerkennung).
   Vergleich: Hände nur nach Logik (assignHands, splitHands aus app.js) gegen Hände aus dem Video als Hinweis plus Logik.
   Aufruf: node tests/erkennung/video_haende.js <video.mp4> <wahrheit.json> [ktvideo.js]   (App-Ordner für app.js: KT_APP) */
'use strict';
const { spawn, execFileSync } = require('child_process');
const fs = require('fs'), path = require('path'), vm = require('vm');
const [video, wahr, kvPfad] = process.argv.slice(2);
const KV = require(path.resolve(kvPfad || path.join(__dirname, '..', '..', 'ktvideo.js')));
const appDir = process.env.KT_APP || path.join(__dirname, '..', '..'), src = fs.readFileSync(path.join(appDir, 'app.js'), 'utf8');
const fnSrc = name => { const i = src.indexOf('\nfunction ' + name + '('); if (i < 0) return ''; let k = src.indexOf('{', i), d = 0; for (; k < src.length; k++) { const ch = src[k]; if (ch === '{') d++; else if (ch === '}') { d--; if (!d) break; } } return src.slice(i, k + 1); };
const ctx = { console, Math, JSON, Float32Array, Float64Array, Uint8Array, Object, Array }; vm.createContext(ctx);
vm.runInContext('var window = {}; var S = {}; function finishNotes(){} function saveSong(){}\n' + ['groupEvents', 'buildEvents', 'assignHands', 'splitHands', 'fixHands', 'handsFinal'].map(fnSrc).join('\n') + `
function runHands(L) {
  S = { demo: false, backend: 'wasm', set: { sens: 50 }, notes: L.map(function (n) { return { s: n.s, e: n.e, p: n.p, a: 0.9, h: n.h || null }; }) };
  S.notes.sort(function (a, b) { return a.s - b.s || a.p - b.p; }); buildEvents();
  var needH = S.notes.some(function (n) { return !n.h; });
  S.notes.forEach(function (n) { n.h0 = n.h || ''; });
  if (needH) { var keepH = S.notes.map(function (n) { return n.h; }); assignHands(); S.notes.forEach(function (n, i) { if (keepH[i]) n.h = keepH[i]; }); }
  var noHint = !S.notes.some(function (n) { return n.h0; });
  if (noHint) S.notes.forEach(function (n) { n.hv = n.h; });
  splitHands(); fixHands();
  return S.notes;
}`, ctx);
function probe(f) { const o = JSON.parse(execFileSync('ffprobe', ['-v', 'error', '-select_streams', 'v:0', '-show_entries', 'stream=width,height,r_frame_rate:format=duration', '-of', 'json', f]).toString()); const st = o.streams[0], fr = st.r_frame_rate.split('/'); return { w: st.width, h: st.height, fps: +fr[0] / +fr[1], dur: +o.format.duration }; }
function bild(f, t, W, H) { const b = execFileSync('ffmpeg', ['-v', 'error', '-ss', String(t), '-i', f, '-frames:v', '1', '-vf', `scale=${W}:${H}`, '-f', 'rawvideo', '-pix_fmt', 'rgba', '-'], { maxBuffer: 1 << 26 }); return { data: new Uint8ClampedArray(b.buffer, b.byteOffset, W * H * 4), width: W, height: H }; }
(async () => {
  const P = probe(video), W = 640, H = Math.round(W * P.h / P.w), out = { datei: path.basename(video) };
  const T = JSON.parse(fs.readFileSync(wahr, 'utf8')).map(t => ({ s: t[0], e: t[1], p: t[2], wh: t[3] }));
  const pruef = L => { const m = new Map(); L.forEach(n => m.set(n.s.toFixed(4) + ':' + n.p, n.h)); return +(100 * T.filter(t => m.get(t.s.toFixed(4) + ':' + t.p) === t.wh).length / T.length).toFixed(1); };
  out.logik = pruef(ctx.runHands(T));
  const frames = []; for (let i = 0; i < 12; i++) frames.push(bild(video, P.dur * (0.1 + 0.8 * i / 11), W, H));
  const cal = KV.calibrate(frames);
  if (!cal.ok) { out.fehler = 'Kalibrierung: ' + cal.why; console.log(JSON.stringify(out)); return; }
  const ex = new KV.Extractor(cal); let next = 0, idx = 0; const R = (() => { let s = 11; return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; }; })();
  await new Promise((res, rej) => {
    const p = spawn('ffmpeg', ['-v', 'error', '-i', video, '-vf', `scale=${W}:${H}`, '-f', 'rawvideo', '-pix_fmt', 'rgba', '-']); const FS = W * H * 4; let buf = Buffer.alloc(0);
    p.stdout.on('data', ch => { buf = buf.length ? Buffer.concat([buf, ch]) : ch; while (buf.length >= FS) { const fr = buf.subarray(0, FS); buf = buf.subarray(FS); if (idx === next) { ex.add(idx / P.fps, { data: new Uint8ClampedArray(fr.buffer, fr.byteOffset, FS), width: W, height: H }); next += 2 + (R() < 0.45 ? 1 : 0); } idx++; } buf = Buffer.from(buf); });
    p.on('close', res); p.on('error', rej);
  });
  const r = ex.finish(); out.blockToene = r.notes.length;
  if (typeof ex.handsForNotes !== 'function') { out.mitVideo = out.logik; console.log(JSON.stringify(out)); return; }
  const L = T.map(t => ({ s: t.s, e: t.e, p: t.p })), hm = ex.handsForNotes(L);
  out.modus = hm && hm.mode; out.okt = hm && hm.o; out.hinweis = L.filter(n => n.h).length;
  out.nurVideo = +(100 * L.filter((n, i) => n.h === T[i].wh).length / T.length).toFixed(1);
  out.mitVideo = pruef(ctx.runHands(L)); if (process.env.KT_DETAIL) out.hm = hm;
  console.log(JSON.stringify(out));
})().catch(e => console.log(JSON.stringify({ video: path.basename(video), fehler: String(e && e.stack || e).slice(0, 300) })));
