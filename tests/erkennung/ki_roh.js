// Klavier-KI (ktki.js) im echten Hintergrund-Strang des Browsers rechnen lassen, ohne den ganzen Import.
// node ki_roh.js <port> <ausgabeordner> <datei> [<datei> ...]     schreibt je Datei {F, O, n, ki, backend, sek}
const { chromium } = require('playwright');
const { execFileSync } = require('child_process');
const fs = require('fs'), path = require('path');
const [port, out, ...files] = process.argv.slice(2);
(async () => {
  fs.mkdirSync(out, { recursive: true });
  const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
  const pg = await b.newPage(); pg.on('console', m => { if (/warn|error/.test(m.type()) && !/already registered|already been set/.test(m.text())) console.log(m.text().slice(0, 300)); });
  await pg.goto('http://localhost:' + port + '/manifest.webmanifest');
  for (const f of files) {
    const pcm = execFileSync('ffmpeg', ['-v', 'error', '-i', f, '-vn', '-ac', '1', '-ar', '22050', '-f', 'f32le', '-'], { maxBuffer: 1 << 30 });
    const r = await pg.evaluate(async ({ b64, start }) => {
      const u = Uint8Array.from(atob(b64), c => c.charCodeAt(0)), x = new Float32Array(u.buffer);
      const enc = a => { const v = new Uint8Array(a.buffer, a.byteOffset, a.byteLength); let s = ''; for (let i = 0; i < v.length; i += 8192) s += String.fromCharCode.apply(null, v.subarray(i, i + 8192)); return btoa(s); };
      const w = new Worker('/ktbpw.js'); let t0 = 0, aus = null;
      return new Promise((res, rej) => {
        w.onmessage = e => { const m = e.data; if (m.t === 'kilad') t0 = performance.now(); if (m.t === 'kiaus') aus = m.msg; if (m.t === 'err') rej(new Error(m.msg)); if (m.t === 'done') { w.terminate(); res({ F: enc(m.F), O: enc(m.O), n: m.n, ki: m.ki || 0, backend: m.backend, aus, sek: (performance.now() - t0) / 1000 }); } };
        w.onerror = e => rej(new Error(e.message)); w.postMessage({ cmd: 'run', pcm: x, start, ki: true });
      });
    }, { b64: pcm.toString('base64'), start: +(process.env.START || 0) });
    fs.writeFileSync(path.join(out, path.basename(f).replace(/\.[^.]+$/, '') + '.json'), JSON.stringify(r));
    console.log(path.basename(f), r.backend, 'ki', r.ki, r.aus || '', (pcm.length / 4 / 22050).toFixed(0) + ' s Ton in ' + r.sek.toFixed(1) + ' s');
  }
  await b.close();
})();
