// Probebilder der App in einem Befehl, alt gegen neu, mit Tafel und Unterschied in Zahlen. Anleitung: LIES-MICH.txt
const { spawn, spawnSync } = require('child_process'), path = require('path'), fs = require('fs');
// je Repo-Ordner eigener Port und eigenes Lager
const N = parseInt(require('crypto').createHash('sha256').update(path.resolve(__dirname, '../..')).digest('hex').slice(0, 6), 16);
const PORT = +process.env.WB_PORT || 20000 + N % 20000, LAGER = process.env.WB_LAGER || '/tmp/werkbank-' + PORT, U = `http://127.0.0.1:${PORT}`;
const a = {}, w = process.argv.slice(2);
for (let i = 0; i < w.length; i++) if (w[i].startsWith('--')) a[w[i].slice(2)] = w[i + 1] && !w[i + 1].startsWith('--') ? w[++i] : true; else a[w[i]] = true;
const KENNT = ['themen', 'zeit', 'stueck', 'seite', 'gegen', 'stand', 'set', 'speicher', 'url', 'js', 'quer', 'groesse', 'dpr', 'ausschnitt', 'ref', 'aus', 'frisch', 'voll', 'einzeln', 'bewegung', 'film', 'bps', 'breite', 'stopp', 'hilfe'];
const fremd = Object.keys(a).filter((k) => !KENNT.includes(k));
if (a.hilfe || fremd.length) { if (fremd.length) console.log('Unbekannt: ' + fremd.join(', ')); console.log(fs.readFileSync(__dirname + '/LIES-MICH.txt', 'utf8')); process.exit(fremd.length ? 1 : 0); }
const post = async (p, d) => (await fetch(U + p, { method: 'POST', body: JSON.stringify(d || {}), signal: AbortSignal.timeout(p === '/stopp' ? 5000 : 100000) }));
async function dienst() {
  const soll = require('crypto').createHash('sha256').update(path.resolve(__dirname, '../..') + fs.readFileSync(__dirname + '/dienst.js')).digest('hex').slice(0, 16);
  const lebt = () => fetch(U + '/lebt').then((r) => r.text()).catch(() => '');
  let l = await lebt(); if (l === soll) return;
  if (l) { await post('/stopp').catch(() => 0); await new Promise((r) => setTimeout(r, 500)); }
  fs.mkdirSync(LAGER, { recursive: true }); const log = fs.openSync(LAGER + '/dienst.log', 'a');
  spawn(process.execPath, [__dirname + '/dienst.js', PORT, LAGER], { detached: true, cwd: '/', stdio: ['ignore', log, log] }).unref();
  for (let i = 0; i < 100; i++) { await new Promise((r) => setTimeout(r, 50)); if (await lebt()) return; }
  throw new Error('Dienst startet nicht, siehe ' + LAGER + '/dienst.log');
}
(async () => {
  if (a.stopp) { await post('/stopp').catch(() => 0); return console.log('Dienst beendet'); }
  const T = Date.now(); await dienst();
  const [b, h] = a.groesse ? a.groesse.split('x').map(Number) : a.quer ? [782, 384] : [384, 782];
  const spiel = !a.seite, zeit = spiel ? String(a.zeit || '12,40,75').split(',').map(Number) : [0];
  const themen = String(a.themen || 'glut').split(',');
  const o = (thema) => ({ thema, b, h, dpr: +a.dpr || 2, stueck: spiel ? (/^[a-z]/.test(a.stueck) ? a.stueck : +(a.stueck || 1)) : null, zeit, set: a.set ? JSON.parse(a.set) : {}, speicher: a.speicher ? JSON.parse(a.speicher) : {}, url: a.url || '', js: a.js ? (fs.existsSync(a.js) ? fs.readFileSync(a.js, 'utf8') : a.js) : '', ...(a.frisch ? { frisch: 1 } : {}), ...(a.voll ? { voll: 1 } : {}) });
  const staende = [...(a.gegen ? String(a.gegen).split(',') : []), a.stand || 'arbeit'];
  const von = (x) => { const [v, b2] = String(x).split('-').map(Number); if (!(b2 > v)) throw new Error('So: --film 12-15 oder --bewegung 0-40'); return { von: v, bis: b2 }; };
  if (a.bewegung || a.film) {
    const thema = themen[0], grund = { ...o(thema), zeit: [0], dpr: +a.dpr || 1 }, alle = [];
    const hol = async (s, x) => { const r = await (await post('/bild', { stand: s, o: { ...grund, ...x } })).json(); if (r.fehler.length) { console.log(`FEHLER ${s}: ` + r.fehler.slice(0, 4).join('\n')); if (r.kaputt) process.exit(2); alle.push(r); } return r; };
    const auftrag = { staende, breite: +a.breite || 1900, stueck: grund.stueck };
    if (a.bewegung) auftrag.spitzen = await Promise.all(staende.map(async (s) => (await hol(s, { mess: { ...von(a.bewegung === true ? '0-30' : a.bewegung), bps: 60 } })).spitzen));
    if (a.film) {
      const f = { ...von(a.film), bps: [5, 6, 10, 12, 15, 20, 30, 60].reduce((x, y) => Math.abs(y - (+a.bps || 12)) < Math.abs(x - (+a.bps || 12)) ? y : x), form: a.ausschnitt ? a.ausschnitt.split(',').map(Number) : a.voll || a.quer || a.groesse ? null : [0, 150, 384, 420] }, teile = Math.max(1, Math.min(3, Math.floor(4 / staende.length)));
      auftrag.film = await Promise.all(staende.map(async (s) => (await Promise.all(Array.from({ length: teile }, (_, teil) => hol(s, { film: { ...f, teil, teile } })))).flatMap((r) => r.bilder).sort((x, y) => x.k - y.k)));
      auftrag.bps = f.bps; auftrag.aus = path.resolve(a.aus && a.aus !== true ? a.aus.replace(/\.\w+$/, '') : `${LAGER}/film-${process.pid}`);
    }
    const p = spawnSync('python3', [__dirname + '/bewegung.py'], { input: JSON.stringify(auftrag), encoding: 'utf8', maxBuffer: 1e8 });
    process.stdout.write(p.stdout + p.stderr); console.log(`fertig in ${((Date.now() - T) / 1000).toFixed(1)} s`); process.exit(alle.length || p.status ? 1 : 0);
  }
  const teile = a.einzeln ? zeit.map((z) => [z]) : [zeit]; // --einzeln: jeder Zeitpunkt in einer frischen Seite, unabhängig von den anderen
  const erg = await Promise.all(themen.flatMap((t) => staende.map(async (s) => {
    const r = await Promise.all(teile.map(async (z) => (await post('/bild', { stand: s, o: { ...o(t), zeit: z } })).json()));
    return { t, s, stand: r[0].stand, bilder: r.flatMap((x) => x.bilder), fehler: r.flatMap((x) => x.fehler), gemerkt: r.every((x) => x.gemerkt), kaputt: r.some((x) => x.kaputt) };
  })));
  const fehler = erg.flatMap((r) => r.fehler.map((f) => `${r.t} ${r.s}: ${f}`)); if (fehler.length) console.log('FEHLER ' + [...new Set(fehler)].slice(0, 6).join('\n'));
  if (erg.some((r) => r.kaputt)) process.exit(2);
  const zeilen = themen.flatMap((t) => zeit.map((z, i) => ({ name: spiel ? `${t} ${z}s` : t, bilder: staende.map((s) => erg.find((r) => r.t === t && r.s === s).bilder[i].datei) })));
  const aus = path.resolve(a.aus && a.aus !== true ? a.aus : `${LAGER}/tafel-${process.pid}.png`);
  const p = spawnSync('python3', [__dirname + '/tafel.py'], { input: JSON.stringify({ zeilen, staende, aus, ref: a.ref || null, ausschnitt: a.ausschnitt ? a.ausschnitt.split(',').map(Number) : null, dpr: +a.dpr || 2, breite: +a.breite || 1900 }), encoding: 'utf8' });
  process.stdout.write(p.stdout + p.stderr); console.log(`${aus}  ${zeilen.length * staende.length} Bilder in ${((Date.now() - T) / 1000).toFixed(1)} s` + (erg.every((r) => r.gemerkt) ? ' (alle schon bekannt)' : ''));
  process.exit(fehler.length ? 1 : 0);
})().catch((e) => { console.log(String(e.message || e)); process.exit(2); });
