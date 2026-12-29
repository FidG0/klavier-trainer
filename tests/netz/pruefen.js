// Langsames und stehengebliebenes Netz (29.12.2026, Fallliste „Nur EDGE“): Für Elise, Sammlung, Import mit Ton-KI, Preise von Google.
//   node -r ./tests/werkbank/schnell.js tests/netz/pruefen.js [Teil des Namens]     (rund 80 s, sechs Fälle zugleich, Zeitgrenzen in echt)
//   WB_APP=<Ordner> prüft eine andere Fassung. Braucht ffmpeg und Python mit NumPy: Das Testvideo entsteht hier, nichts Fremdes.
// Jeder Fall hat einen eigenen Server. regel: { re, nach: Bytes, danach steht die Leitung } oder { re, rate: Bytes je Sekunde }. Änderbar im Lauf.
const { chromium } = require('playwright'), http = require('http'), fs = require('fs'), path = require('path'), os = require('os'), { execFileSync } = require('child_process');
const REPO = path.resolve(__dirname, '../..'), ROOT = path.resolve(process.env.WB_APP || REPO), WAHL = process.argv[2] || '';
const ART = { html: 'text/html; charset=utf-8', js: 'text/javascript; charset=utf-8', json: 'application/json', css: 'text/css', wasm: 'application/wasm', svg: 'image/svg+xml', webp: 'image/webp', png: 'image/png', woff2: 'font/woff2', mp3: 'audio/mpeg', m4a: 'audio/mp4' };
const warte = ms => new Promise(r => setTimeout(r, ms));
function server(R) {
  return new Promise(ok => { const s = http.createServer((q, a) => {
    const p = decodeURIComponent(q.url.split('?')[0]).replace(/\/$/, '/index.html'), f = path.join(ROOT, p);
    if (!f.startsWith(ROOT) || !fs.existsSync(f) || !fs.statSync(f).isFile()) { a.writeHead(404); a.end(); return; }
    let b = fs.readFileSync(f); if (p === '/app.js' && R.abo) b = Buffer.from(b.toString().replace('var ABO = { an: false,', 'var ABO = { an: true,'));
    const r = R.find(x => x.re.test(p)); a.writeHead(200, { 'content-type': ART[p.split('.').pop()] || 'application/octet-stream', 'content-length': b.length, 'cache-control': R.sw ? 'max-age=600' : 'no-store' });
    if (!r) { a.end(b); return; } r.n = (r.n || 0) + 1;
    if (r.nach != null) { if (r.nach) a.write(b.subarray(0, r.nach)); else a.flushHeaders(); return; }
    let o = 0; const st = Math.ceil(r.rate / 5), iv = setInterval(() => { if (a.destroyed) { clearInterval(iv); return; } a.write(b.subarray(o, o += st)); if (o >= b.length) { clearInterval(iv); a.end(); } }, 200);
  }); s.listen(0, '127.0.0.1', () => ok(s)); });
}
function testfilm() {
  const d = fs.mkdtempSync(path.join(os.tmpdir(), 'kt-netz-')), N = [], T = [60, 64, 67, 72, 71, 67, 65, 62], sr = 22050, n = sr * 20, x = new Float64Array(n), b = Buffer.alloc(n * 2); let t = 1;
  for (let i = 0; i < 44; i++, t += 0.4) { N.push([+t.toFixed(3), +(t + 0.35).toFixed(3), T[i % 8], 'R', 0.8]); if (i % 4 === 0) N.push([+t.toFixed(3), +(t + 0.8).toFixed(3), 48 + [0, 5, 7, 0][i / 4 % 4], 'L', 0.7]); }
  for (const [s, e, p] of N) { const f = 440 * 2 ** ((p - 69) / 12); for (let i = Math.floor(s * sr); i < Math.min(n, (e + 0.1) * sr); i++) { const u = i / sr - s; x[i] += 0.2 * Math.exp(-3 * u) * Math.min(1, u * 200) * (Math.sin(2 * Math.PI * f * u) + 0.4 * Math.sin(4 * Math.PI * f * u)); } }
  x.forEach((v, i) => b.writeInt16LE(Math.max(-32000, Math.min(32000, v * 20000)) | 0, i * 2));
  fs.writeFileSync(d + '/netz.json', JSON.stringify(N)); fs.writeFileSync(d + '/a.raw', b);
  execFileSync('ffmpeg', ['-v', 'error', '-f', 's16le', '-ar', '22050', '-ac', '1', '-i', d + '/a.raw', d + '/netz__sauber.m4a']); execFileSync('ffmpeg', ['-v', 'error', '-i', d + '/netz__sauber.m4a', d + '/ton.wav']);
  execFileSync('python3', [REPO + '/tests/erkennung/video_rendern.py', d, 'klassisch', 'netz']); const r = { film: fs.readFileSync(d + '/netz__video-klassisch.mp4'), ton: fs.readFileSync(d + '/ton.wav') }; fs.rmSync(d, { recursive: true }); return r;
}
let rot = 0, gut = 0; const zeile = (ok, name, x) => { ok ? gut++ : rot++; console.log((ok ? 'gut  ' : 'ROT  ') + name + (x === undefined ? '' : '  ' + JSON.stringify(x).slice(0, 500))); };
(async () => {
  const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist', '--autoplay-policy=no-user-gesture-required'] });
  let M = null; const film = () => M = M || testfilm();
  async function seite(R, sp, vor) {
    const s = await server(R), c = await b.newContext({ viewport: { width: 384, height: 782 }, isMobile: true, hasTouch: true, serviceWorkers: R.sw ? 'allow' : 'block', locale: 'de-DE' }), p = await c.newPage(); p.fehler = [];
    await c.addInitScript(x => { if (!localStorage.getItem('__w')) { localStorage.setItem('__w', '1'); localStorage.setItem('kt:onb', '1'); localStorage.setItem('kt:bsp:tipps', '1'); for (const k in x) localStorage.setItem(k, x[k]); } window.__tst = []; addEventListener('DOMContentLoaded', () => { const t = document.getElementById('toast'); if (t) new MutationObserver(() => __tst.push(t.textContent)).observe(t, { childList: true, subtree: true, characterData: true }); }); }, sp || {});
    if (vor) await c.addInitScript(vor); p.on('pageerror', e => p.fehler.push(String(e).slice(0, 200)));
    await p.goto(`http://127.0.0.1:${s.address().port}/index.html${R.zusatz || ''}`); await p.waitForSelector('#splash', { state: 'detached', timeout: 60000 }); await warte(400);
    p.bis = (f, x, ms) => { const t = Date.now(); return p.waitForFunction(f, x, { timeout: ms, polling: 200 }).then(() => Math.round((Date.now() - t) / 100) / 10, () => null); };
    p.toasts = () => p.evaluate(() => [...new Set(__tst)].filter(Boolean)); p.zu = async () => { await c.close(); s.closeAllConnections(); s.close(); }; return p;
  }
  const spielt = id => !!window.__kt.S.songId && __kt.S.songId.indexOf(id) >= 0 && __kt.S.notes.length > 5 && !__kt.S.demo;
  const importiere = async (p, name, mime, buf) => { await p.setInputFiles('#file2', { name, mimeType: mime, buffer: buf }); await p.bis(() => !document.getElementById('isheet').hidden, null, 8000); await warte(400); await p.evaluate(() => document.getElementById('igo').click()); };
  const lage = p => p.evaluate(() => { const S = __kt.S, d = S.songId && JSON.parse(localStorage.getItem('kt:song:v7:' + S.songId) || 'null'); return { noten: S.demo ? 0 : S.notes.length, gesp: d ? d.n.length : 0, ev: d && d.ev, dg: d && d.dg && [d.dg.ohraus, d.dg.kinetz, d.dg.ki], busy: document.getElementById('busy').style.display === 'flex', fehl: document.getElementById('busy').classList.contains('bkfail') && document.getElementById('busyh').textContent, titel: document.getElementById('ctitle').textContent }; });
  const FAELLE = {
    'Elise steht': async () => {
      const R = [{ re: /fuer-elise\.m4a/, nach: 200000 }], p = await seite(R); await p.evaluate(() => document.getElementById('bsp').click());
      const t = await p.bis(() => !document.getElementById('bsp').classList.contains('ld'), null, 40000), T = await p.toasts();
      zeile(t > 20 && t < 32 && T.some(x => /Netz ist langsam/.test(x)) && T.some(x => /Netz antwortet nicht/.test(x)), 'Für Elise: Netz bleibt stehen, Karte nach rund 25 s wieder frei, mit Meldung', [t, T]);
      R.length = 0; await p.evaluate(() => document.getElementById('bsp').click()); const u = await p.bis(spielt, 'Beispiel', 20000); zeile(u !== null, 'Für Elise: zweiter Tipp mit gutem Netz öffnet das Stück', u); zeile(!p.fehler.length, 'ohne Skriptfehler', p.fehler); await p.zu();
    },
    'Elise langsam': async () => { const p = await seite([{ re: /fuer-elise\.m4a/, rate: 19000 }]); await p.evaluate(() => document.getElementById('bsp').click()); const t = await p.bis(spielt, 'Beispiel', 60000); zeile(t > 30, 'Für Elise mit 150 kbit/s: öffnet', t); await p.zu(); },
    // Mit Service Worker und Zwischenspeicher wie auf GitHub Pages: Die tote Anfrage lebt im Service Worker weiter, der zweite Tipp darf sich nicht daran hängen
    'Elise zweimal': async () => {
      const R = []; R.sw = 1; const p = await seite(R); const da = await p.bis(() => !!navigator.serviceWorker.controller, null, 60000); R.push({ re: /fuer-elise\.m4a/, nach: 200000 });
      await p.evaluate(() => document.getElementById('bsp').click()); await warte(300); const t = await p.bis(() => !document.getElementById('bsp').classList.contains('ld'), null, 40000); R.length = 0;
      await p.evaluate(() => document.getElementById('bsp').click()); const u = await p.bis(spielt, 'Beispiel', 45000); await warte(500); const g = await p.evaluate(async () => { const m = await (await caches.open('kt-heavy-1')).match('beispiel/fuer-elise.m4a'); return m ? (await m.arrayBuffer()).byteLength : 0; });
      zeile(da !== null && t > 20 && u !== null && u < 10 && g === 763486, 'Für Elise mit Service Worker: nach dem Stillstand öffnet der zweite Tipp sofort, ganze Datei im Speicher', [da, t, u, g]); await p.zu();
    },
    'Sammlung langsam': async () => { const p = await seite([{ re: /s-mondschein\.m4a/, rate: 19000 }]); await p.evaluate(() => KTSammlung.oeffnen('mondschein', 1)); const t = await p.bis(spielt, 'mondschein', 60000); zeile(t > 22, 'Sammlung mit 150 kbit/s: Stück öffnet nach über 20 s', [t, await p.toasts()]); zeile(!p.fehler.length, 'ohne Skriptfehler', p.fehler); await p.zu(); },
    'Sammlung steht': async () => {
      const R = [{ re: /s-mondschein\.m4a|s-entertainer\.json/, nach: 30000 }], p = await seite(R); await p.evaluate(() => KTSammlung.oeffnen('mondschein', 1)); const t = await p.bis(() => __tst.some(x => /Netz antwortet nicht/.test(x)), null, 40000); zeile(t > 20 && t < 32, 'Sammlung: Netz bleibt stehen, Meldung nach rund 25 s', t);
      const w = await p.evaluate(() => KTSammlung.noten('entertainer').then(() => 'da', e => e.still ? 'still' : String(e))); R.length = 0; const n = await p.evaluate(() => KTSammlung.noten('entertainer').then(d => d.n.length, String)); zeile(w === 'still' && n > 100, 'Sammlung: Noten nach einem Stillstand beim nächsten Mal da', [w, n]); await p.zu();
    },
    'Import Ton steht': async () => {
      const p = await seite([{ re: /klavier-ohr\.bin/, nach: 5e6 }, { re: /klavier-ki\.bin/, rate: 4e6 }]); await importiere(p, 'Probe.wav', 'audio/wav', film().ton);
      const t = await p.bis(() => !__kt.S.demo && __kt.S.notes.length > 5 && document.getElementById('busy').style.display !== 'flex', null, 100000); await warte(2500); const l = await lage(p), T = await p.toasts(); zeile(t !== null && l.noten > 20 && l.dg[1] === 1 && l.dg[2] === 'Klavier-KI' && T.some(x => /Dein Netz war für die genaue/.test(x)), 'Tonaufnahme: 17 MB bleiben stehen, die einfachere Erkennung übernimmt, später neuer Versuch', [t, l, T]); zeile(!p.fehler.length, 'ohne Skriptfehler', p.fehler); await p.zu();
    },
    'Import alles steht': async () => { const p = await seite([{ re: /\.bin$|model-data|bp\.bundle/, nach: 1000 }, { re: /\.wasm$/, nach: 0 }]); await importiere(p, 'Probe.wav', 'audio/wav', film().ton); const t = await p.bis(() => document.getElementById('busy').classList.contains('bkfail'), null, 120000), l = await lage(p); zeile(t !== null && /Netz antwortet nicht/.test(l.fehl), 'Tonaufnahme, gar nichts lädt: verständlicher Fehler statt endlos warten', [t, l.fehl]); await p.zu(); },
    'Import Video steht': async () => {
      const p = await seite([{ re: /klavier-ohr\.bin/, nach: 5e6 }]); await importiere(p, 'Film.mp4', 'video/mp4', film().film);
      const t = await p.bis(() => !__kt.S.demo && __kt.S.notes.length > 5 && document.getElementById('busy').style.display !== 'flex', null, 110000); await warte(2500); const l = await lage(p), T = await p.toasts(); zeile(t !== null && l.gesp > 45 && /^v/.test(l.ev) && /^network/.test(l.dg[0]) && l.dg[1] === 1 && T.some(x => /Dein Netz war für den Vergleich/.test(x)), 'Video: 17 MB bleiben stehen, Noten aus dem Bild kommen trotzdem', [t, l, T]); await p.zu();
    },
    'Import Video abbrechen': async () => {
      const p = await seite([{ re: /klavier-ohr\.bin/, rate: 400000 }]); await importiere(p, 'Film.mp4', 'video/mp4', film().film);
      const t = await p.bis(() => /[2-9] von 17 MB/.test(document.getElementById('busytxt').textContent), null, 90000), txt = await p.evaluate(() => document.getElementById('busytxt').textContent); zeile(t !== null, 'Video: Laden zeigt den Fortschritt', txt);
      await p.evaluate(() => document.getElementById('busycancel').click()); await warte(300); const f = await lage(p); if (process.env.BILD) await p.screenshot({ path: process.env.BILD }); await p.evaluate(() => document.getElementById('cyes').click());
      const u = await p.bis(() => document.getElementById('busy').style.display !== 'flex', null, 10000), l = await lage(p); zeile(/überspringen/.test(f.titel) && u !== null && l.gesp > 45 && !(l.dg && l.dg[1]), 'Video: beim Laden abgebrochen, die Noten aus dem Bild bleiben und sind gespeichert', [f.titel, u, l]); zeile(!p.fehler.length, 'ohne Skriptfehler', p.fehler); await p.zu();
    },
    // Mit Service Worker (jeder Start ab dem zweiten): Die genaue Ton-KI muss wirklich rechnen
    'Import Offline-Speicher': async () => {
      const R = []; R.sw = 1; const p = await seite(R); await p.bis(() => !!navigator.serviceWorker.controller, null, 60000); await p.reload(); await p.waitForSelector('#splash', { state: 'detached', timeout: 60000 }); await warte(400); await importiere(p, 'Probe.wav', 'audio/wav', film().ton);
      const t = await p.bis(() => !__kt.S.demo && __kt.S.notes.length > 5 && document.getElementById('busy').style.display !== 'flex', null, 100000), l = await lage(p); zeile(t !== null && l.ev === 't7' && l.dg[2] === 'genaue Tonerkennung', 'Tonaufnahme mit Service Worker: genaue Tonerkennung läuft durch', [t, l]); await p.zu();
    },
    'Import Video verwerfen': async () => {
      const p = await seite([{ re: /klavier-ohr\.bin/, rate: 400000 }]); await importiere(p, 'Film.mp4', 'video/mp4', film().film); await p.bis(() => /von 17 MB/.test(document.getElementById('busytxt').textContent), null, 90000);
      await p.evaluate(() => document.getElementById('busycancel').click()); await warte(200); await p.evaluate(() => document.getElementById('cdritt').click()); await warte(800); const l = await lage(p), n = await p.evaluate(() => __kt.libList().length); zeile(!l.busy && !l.noten && n === 0, 'Video: „Import verwerfen“ lässt nichts zurück', [l, n]); await p.zu();
    },
    'Import Video Englisch': async () => {
      const R = [{ re: /klavier-ohr\.bin/, rate: 1500000 }]; R.zusatz = '?sprache=en'; const p = await seite(R); await importiere(p, 'Film.mp4', 'video/mp4', film().film); await p.bis(() => /of 17 MB/.test(document.getElementById('busytxt').textContent), null, 90000);
      await p.evaluate(() => document.getElementById('busycancel').click()); await warte(300); const f = await p.evaluate(() => [document.getElementById('cdlg').hidden, document.getElementById('cdlg').innerText]); const t = await p.bis(() => document.getElementById('busy').style.display !== 'flex', null, 90000), zu = await p.evaluate(() => document.getElementById('cdlg').hidden);
      zeile(!f[0] && /Skip the comparison/.test(f[1]) && /Discard import/.test(f[1]) && t !== null && zu, 'Englisch: offene Rückfrage schließt sich, wenn der Import fertig wird', [f, t, zu]); await p.zu();
    },
    'Preise': async () => {
      const R = []; R.abo = 1; const p = await seite(R, {}, "window.__ruf=0;window.__st={bereit:false,aktiv:false};window.KTNative={aboStatus:()=>JSON.stringify(window.__st),aboStart:()=>{__ruf++},aboKaufen:()=>{},aboPruefen:()=>{},aboVerwalten:()=>{}}");
      const l = () => p.evaluate(() => ['aprj', 'aprjm', 'afine', 'agot'].map(i => document.getElementById(i).textContent)), GOOGLE = { bereit: true, aktiv: false, preisMonat: '7,99 €', preisJahr: '49,99 €', mikroMonat: 7990000, mikroJahr: 49990000, waehrung: 'EUR', probeTage: 7 };
      await p.evaluate(() => document.getElementById('abobtn').click()); await warte(300); const a = await l(); await warte(8500); const c = await l(); if (process.env.BILD_ABO) await p.screenshot({ path: process.env.BILD_ABO });
      zeile(/wird geladen/.test(a[1]) && /nicht abrufbar/.test(c[1]) && /antwortet gerade nicht/.test(c[2]) && c[3] === 'Preise neu laden', 'Preise: nach 8 s ohne Antwort steht das da, statt ewig „wird geladen“', [a, c]);
      await p.evaluate(() => document.getElementById('ago').click()); await warte(200); const d = await l(); await p.evaluate(() => ktAbo('{"bereit":true,"aktiv":false}')); await warte(8500); const e = await l(); zeile(/wird geladen/.test(d[1]) && /nicht abrufbar/.test(e[1]), 'Preise: neuer Versuch lädt wieder, Antwort ohne Preise bleibt nicht hängen', [d[1], e[1]]);
      await p.evaluate(g => { __st = g; ktAbo(JSON.stringify(g)); }, GOOGLE); const g = await l(); zeile(g[0] === '49,99 €' && !/abrufbar|geladen/.test(g[1] + g[2]), 'Preise kommen nach: Blatt zeigt sie', g); await p.zu();
    }
  };
  const L = Object.keys(FAELLE).filter(k => k.includes(WAHL)); if (L.some(k => /Import/.test(k))) film();
  const reihe = L.sort((x, y) => /Import/.test(y) - /Import/.test(x)); let i = 0;
  await Promise.all([0, 1, 2, 3, 4, 5].map(async () => { while (i < reihe.length) { const k = reihe[i++]; try { await FAELLE[k](); } catch (e) { zeile(false, k + ': abgebrochen', String(e).slice(0, 300)); } } }));
  await b.close(); console.log(`\n${gut} gut, ${rot} ROT`); process.exit(rot ? 1 : 0);
})();
