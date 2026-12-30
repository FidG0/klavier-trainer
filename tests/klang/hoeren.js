/* Leise und laut messen (ktausdruck.js, 30.12.2026): spielt Stücke der Sammlung mit dem echten KTPiano (samt Saal und Pegelregler) einmal wie gespeichert und einmal
   mit laut30 in WAV-Dateien und misst Lautheit, Umfang (LRA) und Spitze mit ffmpeg. Dazu je Stück eine Hörprobe "erst vorher, dann nachher".
   NODE_PATH=/opt/node-tools/node_modules node tests/klang/hoeren.js ORDNER [stück:von:dauer ...]     Zeitmessung ist das nicht, der Klang ist rechnerunabhängig */
'use strict';
const H = require('../rundum/hilf.js'), A = require('../../ktausdruck.js'), fs = require('fs'), path = require('path'), { spawnSync } = require('child_process');
const AUS = process.argv[2], W = process.argv.slice(3).length ? process.argv.slice(3) : ['fuer-elise-ganz:0:28', 'praeludium:0:28', 'nocturne-9-2:0:28'];
if (!AUS) { console.log('Ordner fehlt'); process.exit(2); }
const ff = (...a) => spawnSync('ffmpeg', ['-hide_banner', '-nostats', '-y', ...a], { encoding: 'utf8', maxBuffer: 1e8 }).stderr;
function mess(f) { const t = ff('-i', f, '-af', 'ebur128=peak=true', '-f', 'null', '-'), s = t.slice(t.lastIndexOf('Summary')); const z = r => +(r.exec(s) || [])[1]; return { I: z(/I:\s+(-?[\d.]+)/), LRA: z(/LRA:\s+(-?[\d.]+)/), TP: z(/Peak:\s+(-?[\d.]+)/) }; }
(async () => {
  fs.mkdirSync(AUS, { recursive: true }); const X = await H.auf(), pg = await X.neu({}); await pg.start('');
  for (const w of W) {
    const [id, von, dau] = w.split(':'), d = JSON.parse(fs.readFileSync(path.join(H.ROOT, 'beispiel/s-' + id + '.json'))), N = d.n.map(r => ({ s: r[0], e: r[1], p: r[2], h: r[3] ? 'R' : 'L', a: r[4] })), V = { vorher: N.map(n => n.a), nachher: A.gestalten(N) }, out = {};
    for (const k in V) {
      const t = Date.now(), b = await pg.evaluate(async ({ N, V, ped, dur }) => {
        const sr = 44100, c = new OfflineAudioContext(2, Math.ceil(dur * sr), sr), P = new KTPiano.Piano(c); await P.load('piano/'); const E = KTKlang.enden(N, ped);
        /* Töne erst kurz vorher anlegen wie im Spiel: sonst rechnet der Klangbaukasten alle von Anfang an mit */
        let i = 0; const lege = bis => { while (i < N.length && N[i].s < bis) { P.note(N[i].p, N[i].s, E[i], V[i]); i++; } };
        lege(2.5); for (let q = 2; q < dur - 0.5; q += 2) c.suspend(q).then(() => { lege(q + 2.5); c.resume(); });
        const r = await c.startRendering(), L = r.getChannelData(0), R = r.getChannelData(1), o = new Float32Array(L.length * 2); for (let j = 0; j < L.length; j++) { o[2 * j] = L[j]; o[2 * j + 1] = R[j]; }
        const u = new Uint8Array(o.buffer); let s = ''; for (let j = 0; j < u.length; j += 32766) s += btoa(String.fromCharCode.apply(null, u.subarray(j, j + 32766))); return s;
      }, { N, V: V[k], ped: d.ped, dur: d.dur });
      const raw = path.join(AUS, id + '-' + k + '.f32'), wav = path.join(AUS, id + '-' + k + '.wav'); fs.writeFileSync(raw, Buffer.from(b, 'base64')); ff('-f', 'f32le', '-ar', '44100', '-ac', '2', '-i', raw, '-c:a', 'pcm_f32le', wav); fs.unlinkSync(raw);
      out[k] = mess(wav); const q = V[k].slice().sort((a, b) => a - b); console.log(id.padEnd(16), k, JSON.stringify(out[k]), 'Stärke 5/50/95 %:', [.05, .5, .95].map(p => q[Math.round(p * (q.length - 1))].toFixed(2)).join(' '), Math.round((Date.now() - t) / 1000) + ' s');
    }
    /* Hörprobe: gleicher Ausschnitt, 1,2 s Stille dazwischen, Pegel unverändert */
    const a = ['-ss', von, '-t', dau], m = path.join(AUS, id + '-vorher-dann-nachher.m4a'), au = +dau - 0.6;
    ff(...a, '-i', path.join(AUS, id + '-vorher.wav'), ...a, '-i', path.join(AUS, id + '-nachher.wav'), '-filter_complex', `[0]afade=t=out:st=${au}:d=0.6,apad=pad_dur=1.2[x];[1]afade=t=out:st=${au}:d=0.6[y];[x][y]concat=n=2:v=0:a=1`, '-c:a', 'aac', '-b:a', '192k', m); console.log('   ', m, JSON.stringify(mess(m)));
  }
  await X.ende();
})();
