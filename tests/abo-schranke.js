// Bezahlschranke prüfen, ohne Google und ohne den Schalter in app.js anzufassen: node tests/abo-schranke.js [Ausgabeordner]
// Ein kleiner Server liefert die App aus. Nur unter /an/ ist ABO.an in der ausgelieferten Kopie eingeschaltet, KTNative ist dort nachgestellt.
const http = require('http'), fs = require('fs'), path = require('path');
const { run } = require('./referenz-buehne/messen/cdp.js');
const ROOT = path.resolve(__dirname, '..'), OUT = process.argv[2] || path.join(require('os').tmpdir(), 'kt-abo'); fs.mkdirSync(OUT, { recursive: true });
const MIME = { '.html': 'text/html', '.js': 'text/javascript', '.json': 'application/json', '.wasm': 'application/wasm', '.webp': 'image/webp', '.png': 'image/png', '.svg': 'image/svg+xml', '.woff2': 'font/woff2' };
const srv = http.createServer((q, r) => {
  let p = decodeURIComponent(q.url.split('?')[0]), an = p.startsWith('/an/'); if (an) p = p.slice(3); if (p.endsWith('/')) p += 'index.html';
  const f = path.join(ROOT, p); if (!f.startsWith(ROOT) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.writeHead(404); return r.end(); }
  let b = fs.readFileSync(f);
  if (an && p === '/app.js') { const s = b.toString(), t = s.replace('var ABO = { an: false', 'var ABO = { an: true'); if (s === t) throw new Error('Schalter ABO.an nicht gefunden'); b = t; }
  r.writeHead(200, { 'Content-Type': MIME[path.extname(f)] || 'application/octet-stream', 'Cache-Control': 'no-store' }); r.end(b);
});
const brueck = (st) => `window.__ruf=[];window.__st=${JSON.stringify(st)};window.KTNative={aboStatus:()=>JSON.stringify(window.__st),aboStart:()=>__ruf.push('start'),aboKaufen:p=>__ruf.push('kauf:'+p),aboPruefen:()=>__ruf.push('pruefen'),aboVerwalten:()=>__ruf.push('verwalten')};`;
const voll = { bereit: true, aktiv: false, preisMonat: '7,99 €', preisJahr: '49,99 €', probeTage: 7 };
let schlecht = 0; const ok = (n, b, x) => { if (!b) schlecht++; console.log((b ? 'ok   ' : 'FEHLT ') + n + (x ? ' | ' + x : '')); };
const lies = (c) => c.ev(() => { const t = (i) => document.getElementById(i).textContent; return { zu: document.getElementById('asheet').hidden, knopf: t('agot'), fein: t('afine'), jahr: t('aprj') + ' ' + t('aprjm'), monat: t('aprm'), tag: document.getElementById('atag').style.display !== 'none', ruf: window.__ruf || [] }; });
const klick = (c, id) => c.ev((id) => document.getElementById(id).click(), id);
srv.listen(0, '127.0.0.1', () => {
  const U = 'http://127.0.0.1:' + srv.address().port;
  run(async (open) => {
    const auf = async (n, pfad, st, plan) => { const c = await open(U + pfad, { pre: st ? brueck(st) : '' }); await klick(c, 'abobtn'); if (plan) await klick(c, plan); await new Promise(r => setTimeout(r, 600)); await c.shot(path.join(OUT, n + '.png')); const l = await lies(c); ok(n + ' ohne Skriptfehler', !c.errs.length, c.errs.join(';')); return [c, l]; };
    let c, l;
    c = await open(U + '/index.html'); ok('Schalter aus: Abo-Zeile und Rechtliches unsichtbar, Blatt zu', await c.ev(() => ['rowabo', 'rowrecht'].every(i => document.getElementById(i).style.display === 'none') && document.getElementById('asheet').hidden));
    [c, l] = await auf('1-testtage', '/an/index.html', voll); ok('Testtage: Text nennt Frist, Preis und Verlängerung', /7 Tage gratis testen/.test(l.knopf) && /danach 49,99 € pro Jahr/.test(l.fein) && l.tag, l.fein);
    await klick(c, 'ago'); ok('Kauf ruft Google mit Jahresabo', (await lies(c)).ruf.includes('kauf:jahr'));
    [c, l] = await auf('2-monat', '/an/index.html', voll, 'apmonat'); ok('Monat verspricht keine Testtage', !/gratis/.test(l.knopf) && /ohne Testtage/.test(l.fein), l.knopf + ' / ' + l.fein);
    [c, l] = await auf('3-test-verbraucht', '/an/index.html', { ...voll, probeTage: 0 }); ok('Test verbraucht: nirgends gratis', !/gratis/i.test(l.knopf + l.fein + l.jahr), l.knopf + ' / ' + l.jahr);
    [c, l] = await auf('4-preise-fehlen', '/an/index.html', { bereit: false, aktiv: false }); ok('Ohne Preise von Google kein Versprechen', !/gratis|€/.test(l.knopf + l.fein + l.jahr + l.monat) && l.ruf.includes('start'), l.knopf + ' / ' + l.jahr);
    await klick(c, 'ago'); ok('Ohne Preise kein Kauf', !(await lies(c)).ruf.some(x => /kauf/.test(x)));
    await c.ev((s) => { window.__st = s; window.ktAbo(JSON.stringify(s)); }, voll); l = await lies(c); ok('Preise kommen nach: offenes Blatt zieht nach', /7 Tage gratis testen/.test(l.knopf), l.jahr);
    await c.ev((s) => window.ktAbo(JSON.stringify(s)), { ...voll, fehler: 'Der Kauf hat nicht geklappt. Es wurde nichts abgebucht.' }); ok('Fehler: Blatt bleibt offen und die Meldung erscheint', !(await lies(c)).zu && /nicht geklappt/.test(await c.ev(() => document.getElementById('toast').textContent)));
    await c.ev((s) => { window.__st = s; window.ktAbo(JSON.stringify(s)); }, { ...voll, aktiv: true }); ok('Gekauft: Blatt zu, Premium steht in den Einstellungen', (await lies(c)).zu && /Premium aktiv/.test(await c.ev(() => document.getElementById('abost').textContent)));
    await klick(c, 'abobtn'); ok('Verwalten öffnet Google', (await lies(c)).ruf.includes('verwalten'));
    [c, l] = await auf('5-andere-preise', '/an/index.html', { ...voll, preisMonat: '8,99 CHF', preisJahr: '55,00 CHF' }); ok('Andere Preise: keine falsche Ersparnis', !l.tag && !/4,17/.test(l.jahr), l.jahr);
    [c, l] = await auf('6-browser', '/an/index.html', null); ok('Browser verweist auf die Android-App', /Android-App/.test(l.knopf), l.knopf);
    /* Gratis-Grenze: 2 eigene frei, das dritte öffnet das Blatt, Beispiele zählen nicht, mit Premium geht es weiter */
    const datei = (n) => c.ev((n) => { const d = new DataTransfer(); d.items.add(new File(['x'], n, { type: 'video/mp4' })); const i = document.querySelector('input[type=file]'); i.files = d.files; i.dispatchEvent(new Event('change', { bubbles: true })); return new Promise(r => setTimeout(() => r(!document.getElementById('asheet').hidden), 500)); }, n);
    const lib = (n) => c.ev((n) => localStorage.setItem('kt:lib', JSON.stringify(Array.from({ length: n }, (_, i) => ({ id: 'v' + i + '.mp4:9', n: 'v' + i })).concat([{ id: 'Beispiel - Für Elise (Beethoven).m4a:1', n: 'b' }]))), n);
    c = await open(U + '/an/index.html', { pre: brueck(voll) });
    await lib(1); ok('1 eigenes Video: das zweite geht', !(await datei('neu2.mp4')));
    await c.ev(() => document.querySelectorAll('.bsheet').forEach(x => x.hidden = true)); await lib(2); ok('2 eigene Videos: das dritte zeigt das Blatt', await datei('neu3.mp4')); await c.shot(path.join(OUT, '8-grenze.png'));
    await c.ev((s) => { document.querySelectorAll('.bsheet').forEach(x => x.hidden = true); window.__st = s; }, { ...voll, aktiv: true }); ok('Premium: das dritte geht', !(await datei('neu4.mp4')));
    await c.ev(() => { document.querySelectorAll('.bsheet').forEach(x => x.hidden = true); window.__st = { bereit: true, aktiv: false, preisMonat: '7,99 €', preisJahr: '49,99 €', probeTage: 7 }; }); ok('Datei, die nur wie ein Beispiel heißt, zählt trotzdem', await datei('Beispiel - Trick.mp4'));
    await c.ev(() => { document.querySelectorAll('.bsheet').forEach(x => x.hidden = true); window.__st = { bereit: false }; localStorage.setItem('kt:abo', JSON.stringify({ a: true, t: Date.now() + 9e11 })); }); ok('Zeitstempel aus der Zukunft gibt kein Premium', await datei('neu5.mp4'));
    c = await open(U + '/an/index.html'); await lib(4); ok('Browser ohne Kaufweg: keine Grenze', !(await datei('neu7.mp4')));
    c = await open(U + '/index.html'); await lib(5); ok('Schalter aus: keine Grenze', !(await datei('neu6.mp4')));
    [c, l] = await auf('7-vorschau', '/index.html?abo=vorschau', null); ok('Vorschau zeigt das Blatt', !l.zu);
    console.log(schlecht ? schlecht + ' Punkte rot' : 'alles grün'); console.log('Bilder: ' + OUT); if (schlecht) process.exitCode = 1;
  });
});
