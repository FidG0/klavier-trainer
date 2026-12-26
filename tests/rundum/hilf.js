// Gemeinsame Hilfe der Prüfskripte in tests/rundum: eigener kleiner Dateiserver aus dem Repo-Ordner (kein fester Pfad, kein fester Port),
// Browser in Handygröße, Zeilen "gut"/"ROT" und Endstand. Aufruf in den Skripten: const H = require('./hilf.js')
const { chromium } = require('playwright'), http = require('http'), fs = require('fs'), path = require('path');
const ROOT = process.env.WB_APP ? path.resolve(process.env.WB_APP) : path.resolve(__dirname, '..', '..');
const MIME = { html: 'text/html; charset=utf-8', js: 'text/javascript; charset=utf-8', json: 'application/json', css: 'text/css', png: 'image/png', jpg: 'image/jpeg', webp: 'image/webp', svg: 'image/svg+xml', woff2: 'font/woff2', mp3: 'audio/mpeg', m4a: 'audio/mp4', mp4: 'video/mp4', webm: 'video/webm', wasm: 'application/wasm', bin: 'application/octet-stream', glb: 'model/gltf-binary', webmanifest: 'application/manifest+json' };
function server() {
  return new Promise(res => {
    const s = http.createServer((q, a) => {
      let p = decodeURIComponent(q.url.split('?')[0]); if (p === '/') p = '/index.html';
      const f = path.join(ROOT, p); if (f.indexOf(ROOT) !== 0) { a.writeHead(403); a.end(); return; }
      fs.stat(f, (e, st) => {
        if (e || !st.isFile()) { a.writeHead(404); a.end(); return; }
        const typ = MIME[f.split('.').pop().toLowerCase()] || 'application/octet-stream', r = /bytes=(\d+)-(\d*)/.exec(q.headers.range || '');
        if (r) { const von = +r[1], bis = r[2] ? +r[2] : st.size - 1; a.writeHead(206, { 'Content-Type': typ, 'Content-Range': `bytes ${von}-${bis}/${st.size}`, 'Accept-Ranges': 'bytes', 'Content-Length': bis - von + 1, 'Cache-Control': 'no-store' }); fs.createReadStream(f, { start: von, end: bis }).pipe(a); }
        else { a.writeHead(200, { 'Content-Type': typ, 'Content-Length': st.size, 'Accept-Ranges': 'bytes', 'Cache-Control': 'no-store' }); fs.createReadStream(f).pipe(a); }
      });
    });
    s.listen(0, '127.0.0.1', () => res(s));
  });
}
let rot = 0, gut = 0;
const zeile = (ok, name, mehr) => { if (ok) gut++; else rot++; console.log((ok ? 'gut  ' : 'ROT  ') + name + (mehr !== undefined && mehr !== '' ? '  [' + (typeof mehr === 'string' ? mehr : JSON.stringify(mehr)) + ']' : '')); };
async function auf(opt) {
  opt = opt || {};
  const s = await server(), port = s.address().port;
  const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist', '--autoplay-policy=no-user-gesture-required', '--use-fake-ui-for-media-stream', '--use-fake-device-for-media-stream'] });
  const neu = async (sp, gr) => {
    const c = await b.newContext({ viewport: { width: (gr || [384, 782])[0], height: (gr || [384, 782])[1] }, deviceScaleFactor: opt.dpr || 1, isMobile: true, hasTouch: true, serviceWorkers: 'block', locale: 'de-DE' });
    await c.addInitScript(x => { if (!localStorage.getItem('__w')) { localStorage.setItem('__w', '1'); localStorage.setItem('kt:onb', '1'); for (const k in x) localStorage.setItem(k, x[k]); } }, sp || {});
    const pg = await c.newPage(); pg.fehler = [];
    pg.on('pageerror', e => pg.fehler.push(String(e).slice(0, 300)));
    pg.start = async (zusatz) => { await pg.goto(`http://127.0.0.1:${port}/index.html${zusatz || ''}`); await pg.waitForSelector('#splash', { state: 'detached', timeout: 60000 }); await pg.waitForTimeout(400); };
    pg.zu = () => c.close();
    return pg;
  };
  return { neu, port, ende: async () => { await b.close(); s.close(); console.log(`\n${gut} gut, ${rot} ROT`); process.exitCode = rot ? 1 : 0; } };
}
// Hintergrund-Sperre (T41): Solange ein Blatt, ein Dialog oder die Analyse offen ist, sind #app, #empty und #bnav gesperrt (inert), sonst nichts.
// Liefert { ok, offen: [...], inert: [...] }. ok heißt: gesperrt genau dann, wenn etwas offen ist, und nie etwas anderes als diese drei.
const sperre = pg => pg.evaluate(() => {
  const $ = id => document.getElementById(id), da = id => { const e = $(id); return !!e && !e.hidden && getComputedStyle(e).display !== 'none'; };
  // 26.12. (Endprüfung 8): Rechtsseite, Ergebnis und Bericht sperren jetzt auch, dazu die Karten aus den ersten Minuten (Hörtest und Hilfekarte, Abschlussseite)
  const offen = ['sheet', 'psheet', 'wsheet', 'xsheet', 'busy', 'isheet', 'asheet', 'cdlg', 'onb', 'resc', 'perfres', 'rsheet'].filter(da).concat(['stfblatt', 'smenu', 'micdeny', 'hoerk'].filter(k => document.querySelector('.' + k))).concat($('lkende') ? ['lkende'] : []);
  const inert = [...document.querySelectorAll('[inert]')].map(e => e.id || e.className || e.tagName);
  const soll = offen.length ? ['app', 'bnav', 'empty'] : [];
  return { ok: JSON.stringify(inert.slice().sort()) === JSON.stringify(soll), offen, inert };
});
module.exports = { auf, zeile, ROOT, sperre, stand: () => ({ gut, rot }) };
