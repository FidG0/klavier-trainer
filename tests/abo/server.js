// Kleiner Server für die Abo- und Rechtsseiten-Prüfung. Liefert die App aus dem Arbeitsordner und stellt je nach Pfad Fassungen nach,
// ohne eine Datei im Repo anzufassen:  /v-<Buchstaben>/index.html
//   a  ABO.an eingeschaltet            i  Zählweise „importe“            b  Kaufseite in Form b
//   f  ktanbieter.js mit erfundenen Musterdaten gefüllt (Cloudflare)     g  wie f, aber Webanbieter GitHub
//   e  Seite auf Englisch (lang="en")
// Die Musterdaten sind erkennbar erfunden (Max Mustermann, Musterstraße 1) und stehen nur hier.
const http = require('http'), fs = require('fs'), path = require('path');
const ROOT = path.resolve(__dirname, '..', '..');
const MIME = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.json': 'application/json', '.wasm': 'application/wasm', '.webp': 'image/webp', '.png': 'image/png', '.svg': 'image/svg+xml', '.woff2': 'font/woff2', '.txt': 'text/plain; charset=utf-8', '.m4a': 'audio/mp4', '.mp3': 'audio/mpeg', '.wav': 'audio/wav', '.bin': 'application/octet-stream', '.glb': 'model/gltf-binary', '.webmanifest': 'application/manifest+json' };
const MUSTER = {
  name: 'Max Mustermann', anschrift: ['c/o Musterbüro', 'Musterstraße 1', '12345 Musterstadt'], email: 'hallo@klavier-muster.example', telefon: '+49 30 00000000',
  adresse: 'https://klavier-muster.example/', stand: '2027-03-01', aufsicht: ['Musterbehörde für Datenschutz', 'Behördenweg 2, 12345 Musterstadt', 'https://datenschutz-muster.example'],
  webanbieter: 'cloudflare', speicherdauer: '', mailanbieter: '', ustid: '', wid: '', kuendigenInApp: false
};
function ers(s, a, b, was) { const t = s.replace(a, b); if (t === s) throw new Error('Stelle nicht gefunden: ' + was); return t; }
function start(port) {
  const srv = http.createServer((q, r) => {
    let p = decodeURIComponent(q.url.split('?')[0]), fl = '';
    const m = /^\/v-([a-z]*)(\/.*)$/.exec(p); if (m) { fl = m[1]; p = m[2]; }
    if (p.endsWith('/')) p += 'index.html';
    const f = path.join(ROOT, p);
    if (!f.startsWith(ROOT) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.writeHead(404); return r.end(); }
    let b = fs.readFileSync(f);
    try {
      if (p === '/app.js' && /[aib]/.test(fl)) {
        let s = b.toString();
        if (fl.includes('a')) s = ers(s, 'var ABO = { an: false,', 'var ABO = { an: true,', 'ABO.an');
        if (fl.includes('i')) s = ers(s, "zaehlung: 'plaetze',", "zaehlung: 'importe',", 'ABO.zaehlung');
        if (fl.includes('b')) s = ers(s, "form: 'a',", "form: 'b',", 'ABO.form');
        b = Buffer.from(s);
      }
      if (p === '/ktanbieter.js' && /[fg]/.test(fl)) b = Buffer.from('window.KT_ANBIETER = ' + JSON.stringify(Object.assign({}, MUSTER, fl.includes('g') ? { webanbieter: 'github' } : {})) + ';');
      if ((p === '/index.html' || p === '/recht.html') && fl.includes('e')) b = Buffer.from(ers(b.toString(), '<html lang="de"', '<html lang="en"', 'lang'));
    } catch (e) { r.writeHead(500); return r.end(String(e.message)); }
    const h = { 'Content-Type': MIME[path.extname(f)] || 'application/octet-stream', 'Cache-Control': 'no-store', 'Accept-Ranges': 'bytes' };
    const rg = /^bytes=(\d+)-(\d*)$/.exec(q.headers.range || '');
    if (rg) { const a = +rg[1], e = rg[2] ? +rg[2] : b.length - 1; h['Content-Range'] = 'bytes ' + a + '-' + e + '/' + b.length; r.writeHead(206, h); return r.end(b.subarray(a, e + 1)); }
    r.writeHead(200, h); r.end(b);
  });
  return new Promise(ok => srv.listen(port || 0, '127.0.0.1', () => ok({ srv, url: 'http://127.0.0.1:' + srv.address().port, zu: () => new Promise(z => srv.close(z)) })));
}
// nachgestellte Brücke der Android-Hülle. st ist der Stand, den „Google“ meldet; die Aufrufe landen in window.__ruf
const BRUECKE = (st) => `window.__ruf=[];window.__st=${JSON.stringify(st)};window.KTNative={aboStatus:()=>JSON.stringify(window.__st),aboStart:()=>{__ruf.push('start')},aboKaufen:p=>{__ruf.push('kauf:'+p)},aboPruefen:()=>{__ruf.push('pruefen')},aboVerwalten:()=>{__ruf.push('verwalten')},keepAwake:()=>{},appVersion:()=>'1.4'};`;
const GOOGLE = { bereit: true, aktiv: false, preisMonat: '7,99 €', preisJahr: '49,99 €', mikroMonat: 7990000, mikroJahr: 49990000, waehrung: 'EUR', probeTage: 7 };
module.exports = { start, MUSTER, BRUECKE, GOOGLE, ROOT };
if (require.main === module) start(+process.argv[2] || 8805).then(s => console.log('Abo-Prüfserver: ' + s.url + '  (Fassungen: /v-a/, /v-ai/, /v-af/, /v-fe/ …)'));
