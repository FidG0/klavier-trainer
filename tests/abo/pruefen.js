// Abo, Gratis-Grenze und Rechtsseiten prüfen, ohne Google und ohne einen Schalter im Repo anzufassen.
//   node tests/abo/pruefen.js [Ausgabeordner für Bilder]        (dauert rund eine Minute, darum über die Warteschlange für schwere Läufe starten)
// Der Server in server.js liefert die App aus und stellt Fassungen nach (Abo an, Zählweise, Musterdaten des Anbieters, Englisch).
// Die Brücke der Android-Hülle (KTNative) ist nachgestellt: Was „Google“ meldet, bestimmt die Prüfung.
// Nicht geprüft werden kann hier: der echte Kauf, die echte Hülle, ein echtes Handy.
const fs = require('fs'), path = require('path'), os = require('os');
const { chromium } = require('playwright');
const { start, BRUECKE, GOOGLE, MUSTER } = require('./server.js');
const OUT = process.argv[2] || path.join(os.tmpdir(), 'kt-abo'); fs.mkdirSync(OUT, { recursive: true });
const ANDROID = 'Mozilla/5.0 (Linux; Android 14; Pixel 7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Mobile Safari/537.36';
let rot = 0, gruen = 0;
const ok = (n, b, x) => { if (b) gruen++; else rot++; console.log((b ? 'ok    ' : 'FEHLT ') + n + (x !== undefined && (!b || process.env.ABO_LAUT) ? '   | ' + String(typeof x === 'string' ? x : JSON.stringify(x)).slice(0, 400) : '')); };
const warte = (ms) => new Promise(r => setTimeout(r, ms));

(async () => {
  const S = await start(0), U = S.url;
  const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const offen = [];
  // eine frische Seite: pfad, o.st (Stand der nachgestellten Brücke oder null = Browser ohne Hülle), o.lib (Bibliothek), o.sp (weiterer Speicher), o.ua, o.anbieter (ktanbieter.js ersetzen)
  async function seite(pfad, o) {
    o = o || {};
    const c = await b.newContext({ viewport: { width: o.w || 384, height: o.h || 782 }, deviceScaleFactor: 1, isMobile: true, hasTouch: true, serviceWorkers: o.sw ? 'allow' : 'block', locale: 'de-DE', userAgent: o.ua });
    offen.push(c);
    await c.addInitScript((a) => {
      if (localStorage.getItem('__abo')) return; localStorage.setItem('__abo', '1'); localStorage.setItem('kt:onb', '1');
      if (a.lib) localStorage.setItem('kt:lib', JSON.stringify(a.lib));
      for (const k in (a.sp || {})) localStorage.setItem(k, a.sp[k]);
    }, { lib: o.lib, sp: o.sp });
    if (o.st) await c.addInitScript(BRUECKE(o.st));
    const p = await c.newPage(); p.errs = [];
    p.on('pageerror', e => p.errs.push(String(e).slice(0, 200)));
    if (o.anbieter) await p.route('**/ktanbieter.js', r => r.fulfill({ contentType: 'text/javascript; charset=utf-8', body: 'window.KT_ANBIETER = ' + JSON.stringify(o.anbieter) + ';' }));
    await p.goto(U + pfad, { waitUntil: 'load' });
    await p.waitForFunction(() => !!window.ktAbo && !!window.ktSheet, null, { timeout: 30000 });
    await warte(300);
    return p;
  }
  const zu = async (p) => { await p.context().close(); };
  const eigene = (n) => Array.from({ length: n }, (_, i) => ({ id: 'eigen' + (i + 1) + '.mp4:2000', name: 'Eigenes Video ' + (i + 1), t: Date.now() - i * 1000 }));
  const sammlung = [{ id: 'Sammlung - stille-nacht.m4a:1', name: 'Stille Nacht', t: 5 }, { id: 'Beispiel - Für Elise (Beethoven).m4a:763486', name: 'Für Elise', t: 4 }];
  // eine Datei wählen wie über „Neues Video“. Antwort: welches Blatt danach offen ist
  async function waehle(p, name, groesse) {
    await p.evaluate(() => { document.querySelectorAll('.bsheet').forEach(x => { if (x.id) x.hidden = true; }); });
    await p.setInputFiles('#file', { name, mimeType: /\.(m4a|wav|mp3)$/.test(name) ? 'audio/mp4' : 'video/mp4', buffer: Buffer.alloc(groesse || 2000, 1) });
    await warte(350);
    return p.evaluate(() => ({ kauf: !document.getElementById('asheet').hidden, imp: !document.getElementById('isheet').hidden, sub: document.getElementById('asub').textContent,
      ank: document.getElementById('iabo') && !document.getElementById('iabo').hidden ? document.getElementById('iabo').textContent : '' }));
  }
  const blatt = (p) => p.evaluate(() => { const t = (i) => { const e = document.getElementById(i); return e ? e.textContent : null; }, sicht = (i) => { const e = document.getElementById(i); return !!e && !e.hidden && getComputedStyle(e).display !== 'none'; };
    return { zu: document.getElementById('asheet').hidden, alles: document.querySelector('#asheet .p').innerText, knopf: t('agot'), fein: t('afine'), jahr: t('aprj'), monat: t('aprm'), jahrKlein: t('aprjm'), um: sicht('aprjq') ? t('aprjq') : '', tag: sicht('atag') ? t('atag') : '',
      rest: sicht('arest'), recht: sicht('alaw'), toast: getComputedStyle(document.getElementById('toast')).display !== 'none' ? document.getElementById('toast').textContent : '', ruf: (window.__ruf || []).slice(),
      zeile: sicht('rowabo') ? t('abost') : null, zeileKnopf: t('abobtn'), gross: parseFloat(getComputedStyle(document.getElementById('aprj')).fontSize), klein: parseFloat(getComputedStyle(document.getElementById('aprjq')).fontSize) }; });
  const klick = (p, id) => p.evaluate((id) => document.getElementById(id).click(), id);
  const melde = (p, st) => p.evaluate((s) => { window.__st = Object.assign({}, s); delete window.__st.fehler; delete window.__st.abbruch; delete window.__st.ok; window.ktAbo(JSON.stringify(s)); }, st);   // wie die echte Hülle: der Stand ist immer vollständig, Fehlertext und Abbruch hängen nur an dieser einen Meldung
  const kaufseite = async (p) => { await klick(p, 'abobtn'); await warte(200); return blatt(p); };
  // sichtbare Wörter rund ums Bezahlen auf einer Ansicht
  const abowort = (p) => p.evaluate(() => { const o = []; const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT); let x;
    while ((x = w.nextNode())) { const e = x.parentElement; if (!e || !/\bAbo|Premium|Gratis-Video|kostenpflichtig|abonnier/i.test(x.data)) continue; if (/^(SCRIPT|STYLE)$/.test(e.tagName)) continue;
      const r = e.getBoundingClientRect(); if (r.width < 1 || r.height < 1) continue; let q = e, weg = false; while (q && q !== document.body) { const cs = getComputedStyle(q); if (cs.display === 'none' || cs.visibility === 'hidden' || q.hidden) { weg = true; break; } q = q.parentElement; }
      if (!weg) o.push(x.data.trim().slice(0, 60)); }
    return o; });
  async function loesche(p, id) {
    await p.evaluate(() => { document.querySelectorAll('.bsheet').forEach(x => { if (x.id) x.hidden = true; }); const n = document.querySelector('#bnav [data-v="lib"], #bnav [data-go="lib"]'); if (n) n.click(); });
    await warte(300);
    const da = await p.evaluate((id) => { const r = [...document.querySelectorAll('.srow')].filter(x => decodeURIComponent(x.dataset.id || '') === id).map(x => x.querySelector('.more')).filter(Boolean)[0]; if (!r) return false; r.click(); return true; }, id);
    if (!da) return false;
    await warte(250); await p.evaluate(() => document.querySelector('.smenu .dl').click()); await warte(250);
    await p.evaluate(() => [...document.querySelectorAll('#cdlg button')].filter(x => x.id !== 'cno')[0].click()); await warte(300);
    return p.evaluate((id) => !JSON.parse(localStorage.getItem('kt:lib') || '[]').some(x => x.id === id), id);
  }
  let p, l, r;

  console.log('\n== 1. Schalter aus: es ändert sich nichts ==');
  p = await seite('/index.html', { lib: eigene(5).concat(sammlung) });
  ok('Seite lädt ohne Skriptfehler', !p.errs.length, p.errs);
  ok('Schalter steht im Repo auf aus', /var ABO = \{ an: false,/.test(fs.readFileSync(path.join(__dirname, '..', '..', 'app.js'), 'utf8')));
  r = await waehle(p, 'sechstes.mp4');
  ok('Mit 5 eigenen Videos: das sechste geht ohne Kaufseite ins Import-Blatt', r.imp && !r.kauf && !r.ank, r);
  const worte = [];
  worte.push(...await abowort(p));
  await p.evaluate(() => { document.querySelectorAll('.bsheet').forEach(x => { if (x.id) x.hidden = true; }); });
  for (const g of ['main', 'ueben', 'anz', 'diag', 'about']) { await p.evaluate((g) => window.ktSheet.open(g), g); await warte(150); await p.evaluate(() => document.querySelectorAll('#sheet details').forEach(d => { if (!d.hidden) d.open = true; })); worte.push(...await abowort(p)); }
  ok('Kein Wort zu Abo, Premium oder Gratis-Video sichtbar (Start, Import-Blatt, alle Einstellungsseiten)', !worte.length, worte);
  l = await p.evaluate(() => ({ abo: getComputedStyle(document.getElementById('rowabo')).display, sicht: [...document.querySelectorAll('#rnav [data-recht]')].filter(x => !x.hidden).map(x => x.dataset.recht), host: document.getElementById('uebhost').textContent,
    ds: window.KTRecht.zeige('datenschutz'), nb: window.KTRecht.zeige('nutzung'), im: window.KTRecht.zeige('impressum'), speicher: Object.keys(localStorage).filter(k => /^kt:abo/.test(k)) }));
  ok('Abo-Zeile in den Einstellungen unsichtbar', l.abo === 'none');
  ok('Ohne Angaben zum Anbieter: nur „Nennungen und Lizenzen“ sichtbar', l.sicht.join() === 'lizenzen', l.sicht);
  ok('Ohne Angaben: Datenschutz, Nutzungsbedingungen und Impressum lassen sich nicht öffnen', l.ds === false && l.nb === false && l.im === false);
  ok('„Deine Daten“ nennt weiter GitHub, solange kein anderer Webanbieter eingetragen ist', /GitHub/.test(l.host));
  ok('Schalter aus: der Abo-Teil schreibt nichts in den Speicher', !l.speicher.length, l.speicher);
  await p.evaluate(() => document.querySelector('#rnav [data-recht="lizenzen"]').click()); await p.waitForFunction(() => document.querySelector('#rtext .kr-in h3'), null, { timeout: 8000 }).catch(() => {});
  l = await p.evaluate(() => ({ titel: document.getElementById('rtitel').textContent, text: document.getElementById('rtext').innerText, knoepfe: document.querySelectorAll('#rtext .kr-liz button').length }));
  ok('Seite „Nennungen und Lizenzen“ öffnet aus den Einstellungen', l.titel === 'Nennungen und Lizenzen' && /Salamander/.test(l.text) && /MAESTRO/.test(l.text) && /Knute Snortum/.test(l.text), l.titel);
  ok('Keine Platzhalter und keine Prüfmarken auf der Seite', !/\[[A-ZÄÖÜ ]{4,}|\{[a-z]+\}|nicht belegt|Einschätzung|Entwurf|unsicher/i.test(l.text));
  ok('12 Lizenztexte im Wortlaut als Knöpfe', l.knoepfe === 12, l.knoepfe);
  await p.evaluate(() => document.querySelector('#rtext .kr-liz button').click()); await p.waitForFunction(() => /Apache License/.test(document.querySelector('#rtext .kr-wort').textContent), null, { timeout: 8000 }).catch(() => {});
  ok('Lizenztext wird beim Antippen geladen', await p.evaluate(() => /Apache License/.test(document.querySelector('#rtext .kr-wort').textContent) && !document.querySelector('#rtext .kr-wort').hidden));
  ok('Zurück schließt zuerst die Rechtsseite', await p.evaluate(() => window.ktBack() === true && document.getElementById('rsheet').hidden && document.getElementById('sheet').style.display !== 'none'));
  await p.screenshot({ path: path.join(OUT, 'p1-ueber-leer.png') });
  ok('weiter ohne Skriptfehler', !p.errs.length, p.errs); await zu(p);

  p = await seite('/index.html', { ua: ANDROID });
  ok('Android-Browser, Schalter aus: Zeile „Android-App“ wie bisher sichtbar', await p.evaluate(() => getComputedStyle(document.getElementById('rowapk')).display !== 'none')); await zu(p);
  p = await seite('/index.html', { ua: ANDROID + ' KlavierTrainerApp/1.0', st: GOOGLE });
  ok('In der Hülle: Zeilen „Android-App“ und „Windows-Programm“ unsichtbar', await p.evaluate(() => getComputedStyle(document.getElementById('rowapk')).display === 'none' && getComputedStyle(document.getElementById('rowwin')).display === 'none'));
  ok('In der Hülle, Schalter aus: Brücke wird nicht angerührt, keine Abo-Zeile', await p.evaluate(() => !window.__ruf.length && getComputedStyle(document.getElementById('rowabo')).display === 'none')); await zu(p);
  p = await seite('/v-a/index.html', { ua: ANDROID });
  ok('Android-Browser, Abo an: Zeile „Android-App“ (alte Datei zum Selbstladen) ist weg', await p.evaluate(() => getComputedStyle(document.getElementById('rowapk')).display === 'none')); await zu(p);

  console.log('\n== 2. Vorschau im Browser (?abo=vorschau), Zählweise wie bisher: belegte Plätze ==');
  p = await seite('/index.html?abo=vorschau', { lib: sammlung.slice() });
  l = await kaufseite(p);
  ok('Abo-Zeile sichtbar, Knopf „Premium ansehen“', /Gratis: 2 eigene Videos, Sammlung und Lektionen immer/.test(l.zeile) && l.zeileKnopf === 'Premium ansehen', l.zeile);
  ok('Kaufseite verspricht nichts Unbegrenztes', !/nbegrenzt|so viele .* wie du willst|ohne Grenze|jedes Lied/i.test(l.alles), l.alles);
  ok('Kaufseite trennt „Gratis bleibt“ und „Mit Premium zusätzlich“ und nennt 150 Stücke und 30 Videos', /Gratis bleibt/i.test(l.alles) && /Mit Premium zusätzlich/i.test(l.alles) && /150 Stücke, davon 30 mit Video/.test(l.alles));
  ok('Ersparnis aus den Preisen gerechnet: 49,99 gegen 12 mal 7,99 ergibt 48 %', l.tag === 'Spart 48 %', l.tag);
  ok('Voller Jahrespreis steht da und ist größer als die Monatsumrechnung', l.jahr === '49,99 €' && /4,17\s€ im Monat/.test(l.um) && l.gross >= l.klein * 1.5, [l.jahr, l.um, l.gross, l.klein]);
  ok('Jahr: Testtage, Preis danach, Verlängerung und Kündigung stehen am Knopf', l.knopf === '7 Tage gratis testen' && /7 Tage gratis, danach 49,99 € pro Jahr/.test(l.fein) && /verlängert sich jedes Jahr automatisch/.test(l.fein) && /Kündigen kannst du jederzeit in Google Play/.test(l.fein), l.fein);
  ok('Ohne Angaben zum Anbieter keine Rechtslinks auf der Kaufseite', !l.recht);
  await klick(p, 'apmonat'); l = await blatt(p);
  ok('Monat: keine Testtage versprochen, Preis und Verlängerung genannt', l.knopf === 'Kostenpflichtig abonnieren' && /7,99 € pro Monat, ohne Testtage/.test(l.fein) && /jeden Monat automatisch/.test(l.fein) && !/gratis/i.test(l.knopf), l.knopf + ' / ' + l.fein);
  await klick(p, 'ago'); await warte(150); l = await blatt(p);
  ok('Kaufen in der Vorschau: nur ein Hinweis, Blatt bleibt offen', /Vorschau/.test(l.toast) && !l.zu, l.toast);
  await p.screenshot({ path: path.join(OUT, 'p2-kaufseite-monat.png') });
  await klick(p, 'ano'); ok('„Später“ schließt die Kaufseite', (await blatt(p)).zu);
  r = await waehle(p, 'eigen1.mp4');
  ok('1. Import: Import-Blatt mit Ankündigung „Gratis-Video 1 von 2“ (Stücke der Sammlung zählen nicht)', r.imp && !r.kauf && /^Gratis-Video 1 von 2\./.test(r.ank), r);
  r = await waehle(p, 'aufnahme.m4a');
  ok('Tonaufnahme: Ankündigung „Gratis-Import 1 von 2“', r.imp && /^Gratis-Import 1 von 2\./.test(r.ank), r); await zu(p);

  p = await seite('/index.html?abo=vorschau', { lib: eigene(1).concat(sammlung) });
  r = await waehle(p, 'zweites.mp4');
  ok('2. Import: Ankündigung „Gratis-Video 2 von 2“ mit Hinweis auf Premium danach', r.imp && /^Gratis-Video 2 von 2\. Für weitere eigene Videos brauchst du danach Premium\.$/.test(r.ank), r);
  r = await waehle(p, 'eigen1.mp4');
  ok('Video, das schon in der Bibliothek steht: keine Ankündigung, keine Sperre', r.imp && !r.kauf && !r.ank, r); await zu(p);

  p = await seite('/index.html?abo=vorschau', { lib: eigene(2).concat(sammlung) });
  r = await waehle(p, 'drittes.mp4');
  ok('3. Import: Kaufseite statt Import-Blatt, mit dem Satz zu den belegten Gratis-Videos', r.kauf && !r.imp && /Deine 2 Gratis-Videos sind belegt/.test(r.sub), r);
  await p.screenshot({ path: path.join(OUT, 'p3-dritter-import.png') });
  ok('Zurück-Taste schließt die Kaufseite', await p.evaluate(() => window.ktBack() === true && document.getElementById('asheet').hidden));
  r = await waehle(p, 'Beispiel - Trick.mp4');
  ok('Der Name „Beispiel - …“ umgeht die Grenze nicht mehr', r.kauf && !r.imp, r);
  r = await waehle(p, 'Sammlung - stille-nacht.m4a', 4321);
  ok('Eine eigene Datei, die wie ein Stück der Sammlung heißt, umgeht die Grenze nicht', r.kauf && !r.imp, r);
  ok('Löschen eines eigenen Videos über das Menü klappt', await loesche(p, 'eigen2.mp4:2000'));
  r = await waehle(p, 'drittes.mp4');
  ok('Zählweise „plaetze“: nach dem Löschen ist wieder ein Platz frei (so zählt die App heute)', r.imp && !r.kauf && /Gratis-Video 2 von 2/.test(r.ank), r);
  ok('ohne Skriptfehler', !p.errs.length, p.errs); await zu(p);

  p = await seite('/index.html?abo=vorschau', { lib: eigene(1).concat(sammlung) });
  r = await waehle(p, 'Sammlung - stille-nacht.m4a', 4321);   // heißt wie ein eingebautes Stück, ist aber eine eigene Datei
  await p.evaluate(() => { const L = JSON.parse(localStorage.getItem('kt:lib')); L.unshift({ id: 'Sammlung - stille-nacht.m4a:4321', name: 'Getarnt', t: Date.now() }); localStorage.setItem('kt:lib', JSON.stringify(L)); });
  r = await waehle(p, 'drittes.mp4');
  ok('Eine getarnte Datei, die schon importiert ist, zählt als eigenes Video mit', r.kauf && !r.imp, r); await zu(p);

  console.log('\n== 3. Zweite Zählweise „importe“ (eine Konstante: ABO.zaehlung) ==');
  p = await seite('/v-i/index.html?abo=vorschau', { lib: eigene(2).concat(sammlung) });
  r = await waehle(p, 'drittes.mp4');
  ok('3. Import gesperrt, Satz „aufgebraucht“', r.kauf && /Deine 2 Gratis-Videos sind aufgebraucht/.test(r.sub), r);
  ok('Löschen klappt', await loesche(p, 'eigen2.mp4:2000'));
  r = await waehle(p, 'drittes.mp4');
  ok('Zählweise „importe“: nach dem Löschen bleibt der 3. Import gesperrt', r.kauf && !r.imp, r);
  r = await waehle(p, 'eigen2.mp4');
  ok('Dasselbe Video nochmal laden geht und zählt nicht doppelt', r.imp && !r.kauf && !r.ank, r);
  ok('Der Zähler steht auf 2 und liegt im Fach der Vorschau', await p.evaluate(() => JSON.parse(localStorage.getItem('kt:abo:imp:v') || '[]').length === 2 && !localStorage.getItem('kt:abo:imp')));
  ok('ohne Skriptfehler', !p.errs.length, p.errs); await zu(p);
  p = await seite('/v-i/index.html?abo=vorschau', { lib: eigene(1).concat(sammlung) });
  ok('Löschen ohne vorherigen Importversuch zählt trotzdem (Speichern der Bibliothek zählt mit)', await loesche(p, 'eigen1.mp4:2000') && await p.evaluate(() => JSON.parse(localStorage.getItem('kt:abo:imp:v') || '[]').join() === 'eigen1.mp4:2000'));
  r = await waehle(p, 'neu-a.mp4');
  ok('Danach ist nur noch ein Gratis-Video übrig: „Gratis-Video 2 von 2“', r.imp && /Gratis-Video 2 von 2/.test(r.ank), r); await zu(p);

  console.log('\n== 4. Abo an, in der Android-Hülle (Brücke nachgestellt) ==');
  p = await seite('/v-a/index.html', { st: GOOGLE, lib: eigene(2).concat(sammlung) });
  ok('Start fragt Google nach Preisen und Käufen', (await blatt(p)).ruf.includes('start'));
  r = await waehle(p, 'drittes.mp4'); l = await blatt(p);
  ok('3. Import: Kaufseite mit Preisen von Google, „Kauf wiederherstellen“ da', r.kauf && l.jahr === '49,99 €' && l.rest && l.tag === 'Spart 48 %', l);
  await klick(p, 'ago'); await klick(p, 'ago'); l = await blatt(p);
  ok('Kauf ruft Google mit dem Jahresabo, Doppeltippen nur einmal', l.ruf.filter(x => x === 'kauf:jahr').length === 1, l.ruf);
  await melde(p, Object.assign({}, GOOGLE, { abbruch: true })); await warte(100); l = await blatt(p);
  ok('Abbruch bei Google: Blatt bleibt offen, Meldung „nichts abgebucht“', !l.zu && /abgebrochen\. Es wurde nichts abgebucht/.test(l.toast), l.toast);
  await klick(p, 'apmonat'); await klick(p, 'ago'); l = await blatt(p);
  ok('Nach dem Abbruch geht ein neuer Kauf, jetzt mit dem Monatsabo', l.ruf.includes('kauf:monat'), l.ruf);
  await melde(p, Object.assign({}, GOOGLE, { fehler: 'Keine Verbindung zu Google Play. Prüf dein Internet und versuch es nochmal. Es wurde nichts abgebucht.' })); await warte(100); l = await blatt(p);
  ok('Fehler beim Kauf: Blatt bleibt offen, die Meldung der Hülle erscheint', !l.zu && /Keine Verbindung zu Google Play/.test(l.toast), l.toast);
  await klick(p, 'arest'); await warte(100); l = await blatt(p);
  ok('Wiederherstellen fragt Google und sagt, dass geprüft wird', l.ruf.includes('pruefen') && /Käufe werden geprüft/.test(l.toast), l.toast);
  await melde(p, GOOGLE); await warte(100); l = await blatt(p);
  ok('Wiederherstellen ohne Treffer sagt das auch', /kein laufendes Abo/.test(l.toast) && !l.zu, l.toast);
  await klick(p, 'arest'); await melde(p, Object.assign({}, GOOGLE, { ok: false })); await warte(100); l = await blatt(p);
  ok('Wiederherstellen ohne Netz: verständliche Meldung', /Google Play antwortet gerade nicht\. Prüf deine Internetverbindung/.test(l.toast), l.toast);
  await melde(p, Object.assign({}, GOOGLE, { wartet: true, fehler: 'Deine Zahlung ist noch nicht abgeschlossen. Premium startet, sobald Google Play sie bestätigt.' })); await warte(100); l = await blatt(p);
  ok('Zahlung noch offen: Meldung und Hinweis in den Einstellungen, noch kein Premium', /noch nicht abgeschlossen/.test(l.toast) && /Zahlung ist noch offen/.test(l.zeile) && !l.zu, l.zeile);
  await melde(p, Object.assign({}, GOOGLE, { aktiv: true })); await warte(400);
  l = await p.evaluate(() => ({ kauf: !document.getElementById('asheet').hidden, imp: !document.getElementById('isheet').hidden, ank: document.getElementById('iabo') ? !document.getElementById('iabo').hidden : false, zeile: document.getElementById('abost').textContent, knopf: document.getElementById('abobtn').textContent, toast: document.getElementById('toast').textContent }));
  ok('Kauf geglückt: Kaufseite zu, die gewählte Datei geht weiter ins Import-Blatt, ohne Gratis-Zeile', !l.kauf && l.imp && !l.ank && /Premium ist aktiv/.test(l.toast), l);
  ok('Einstellungen: „Premium ist aktiv“, Knopf „Verwalten oder kündigen“', /Premium ist aktiv\. Verwalten und kündigen kannst du in Google Play/.test(l.zeile) && l.knopf === 'Verwalten oder kündigen', l.zeile);
  await p.evaluate(() => { document.getElementById('isheet').hidden = true; }); await klick(p, 'abobtn');
  ok('„Verwalten oder kündigen“ führt zu Google Play', (await blatt(p)).ruf.includes('verwalten'));
  r = await waehle(p, 'viertes.mp4'); ok('Mit Premium: weitere Videos ohne Kaufseite', r.imp && !r.kauf, r);
  await melde(p, GOOGLE); r = await waehle(p, 'fuenftes.mp4'); l = await blatt(p);
  ok('Abo abgelaufen: Import wieder gesperrt, ehrlicher Satz, Stücke bleiben', r.kauf && /Dein Premium ist beendet\. Deine Stücke bleiben/.test(r.sub) && /Premium ist beendet/.test(l.zeile) && await p.evaluate(() => JSON.parse(localStorage.getItem('kt:lib')).length === 4), [r.sub, l.zeile]);
  ok('ohne Skriptfehler', !p.errs.length, p.errs); await zu(p);

  p = await seite('/v-a/index.html', { st: Object.assign({}, GOOGLE, { probeTage: 0 }) }); l = await kaufseite(p);
  ok('Testzeit schon verbraucht: nirgends „gratis testen“', l.knopf === 'Kostenpflichtig abonnieren' && !/gratis/i.test(l.fein + l.jahrKlein), l.knopf + ' / ' + l.fein + ' / ' + l.jahrKlein); await zu(p);
  p = await seite('/v-a/index.html', { st: Object.assign({}, GOOGLE, { probeTage: 3 }) }); l = await kaufseite(p);
  ok('Testdauer kommt von Google: 3 Tage', l.knopf === '3 Tage gratis testen' && /^3 Tage gratis, danach/.test(l.fein), l.knopf); await zu(p);
  p = await seite('/v-a/index.html', { st: { bereit: true, aktiv: false, preisMonat: 'CHF 8.90', preisJahr: 'CHF 55.00', mikroMonat: 8900000, mikroJahr: 55000000, waehrung: 'CHF', probeTage: 7 } }); l = await kaufseite(p);
  ok('Andere Preise von Google: Ersparnis neu gerechnet (55 gegen 12 mal 8,90 ergibt 49 %), kein festes 48 %', l.tag === 'Spart 49 %' && /4,58/.test(l.um) && /CHF/.test(l.um) && /CHF 55\.00 pro Jahr/.test(l.fein), [l.tag, l.um, l.fein]); await zu(p);
  p = await seite('/v-a/index.html', { st: { bereit: true, aktiv: false, preisMonat: '4,00 €', preisJahr: '48,00 €', mikroMonat: 4000000, mikroJahr: 48000000, waehrung: 'EUR', probeTage: 0 } }); l = await kaufseite(p);
  ok('Jahr nicht günstiger als 12 Monate: kein „Spart“', l.tag === '', l.tag); await zu(p);
  p = await seite('/v-a/index.html', { st: { bereit: true, aktiv: false, preisMonat: '7,99 €', preisJahr: '49,99 €', probeTage: 7 } }); l = await kaufseite(p);
  ok('Ältere Hülle ohne Preise als Zahl: Preise stehen da, Ersparnis und Monatswert bleiben weg', l.jahr === '49,99 €' && l.tag === '' && l.um === '' && l.knopf === '7 Tage gratis testen', [l.tag, l.um]); await zu(p);
  p = await seite('/v-a/index.html', { st: { bereit: false, aktiv: false } }); l = await kaufseite(p);
  ok('Google hat noch keine Preise: kein Preis, kein Testversprechen, Knopf „Preise neu laden“', l.knopf === 'Preise neu laden' && !/€|gratis/i.test(l.jahr + l.monat + l.fein + l.jahrKlein + l.tag), [l.knopf, l.jahr, l.fein]);
  await klick(p, 'ago'); l = await blatt(p);
  ok('Ohne Preise kein Kauf, stattdessen neue Anfrage', !l.ruf.some(x => /kauf/.test(x)) && l.ruf.filter(x => x === 'start').length >= 2 && /Preise werden geladen/.test(l.toast), l.ruf);
  await melde(p, GOOGLE); l = await blatt(p);
  ok('Preise kommen nach: das offene Blatt zieht nach', l.knopf === '7 Tage gratis testen' && l.jahr === '49,99 €', l.knopf); await zu(p);

  const tag = 864e5;
  p = await seite('/v-a/index.html', { st: { bereit: false }, lib: eigene(2), sp: { 'kt:abo': JSON.stringify({ a: true, t: Date.now() - 2 * tag, w: true }) } });
  r = await waehle(p, 'drittes.mp4'); ok('Ohne Netz, Premium vor 2 Tagen bestätigt: Import bleibt frei', r.imp && !r.kauf, r); await zu(p);
  p = await seite('/v-a/index.html', { st: { bereit: false }, lib: eigene(2), sp: { 'kt:abo': JSON.stringify({ a: true, t: Date.now() - 8 * tag, w: true }) } });
  r = await waehle(p, 'drittes.mp4'); ok('Ohne Netz, letzte Bestätigung älter als 7 Tage: gesperrt', r.kauf && !r.imp, r); await zu(p);
  p = await seite('/v-a/index.html', { st: { bereit: false }, lib: eigene(2), sp: { 'kt:abo': JSON.stringify({ a: true, t: Date.now() + 400 * tag, w: true }) } });
  r = await waehle(p, 'drittes.mp4'); ok('Zeitstempel aus der Zukunft gibt kein Premium', r.kauf && !r.imp, r); await zu(p);

  p = await seite('/v-a/index.html', { lib: eigene(2) });   // Abo an, aber im Browser ohne Hülle
  r = await waehle(p, 'drittes.mp4'); l = await blatt(p);
  ok('Browser ohne Hülle: Kaufseite verweist auf die Android-App, kein Wiederherstellen', r.kauf && l.knopf === 'In der Android-App holen' && /nur in der Android-App aus Google Play/.test(l.fein) && !l.rest, [l.knopf, l.fein]);
  await klick(p, 'ago'); await warte(100); ok('Tippen sagt, wo es Premium gibt', /Android-App aus Google Play/.test((await blatt(p)).toast)); await zu(p);

  console.log('\n== 5. Rechtsseiten ==');
  p = await seite('/v-f/index.html?abo=vorschau', { lib: eigene(2) });
  await p.evaluate(() => window.ktSheet.open('about')); await warte(200);
  l = await p.evaluate(() => ({ sicht: [...document.querySelectorAll('#rnav [data-recht]')].filter(x => !x.hidden).map(x => x.dataset.recht), host: document.getElementById('uebhost').textContent, mehr: !document.querySelector('.rmehr').hidden }));
  ok('Mit Musterdaten: alle vier Seiten unter „Über die App“ sichtbar', l.sicht.join() === 'lizenzen,datenschutz,nutzung,impressum', l.sicht);
  ok('„Deine Daten“ nennt den eingetragenen Webanbieter und verlinkt die Datenschutzerklärung', /Cloudflare/.test(l.host) && !/GitHub/.test(l.host) && l.mehr, l.host);
  const lies = async (p, s) => { await p.evaluate((s) => window.KTRecht.zeige(s), s); await p.waitForFunction(() => document.querySelector('#rtext .kr-in p'), null, { timeout: 8000 }).catch(() => {}); return p.evaluate(() => ({ titel: document.getElementById('rtitel').textContent, text: document.getElementById('rtext').innerText, nr: [...document.querySelectorAll('#rtext h3')].map(h => parseInt(h.textContent)).filter(n => n > 0) })); };
  const sauber = (t) => !/\[[A-ZÄÖÜ][A-ZÄÖÜ ,'-]{3,}|\{[a-z]+\}|nicht belegt|Einschätzung|Entwurf|Variante [AB]|Option [AB]|NUR WENN|ONLY IF|undefined|null/.test(t);
  const lueckenlos = (nr) => { let e = 0; return nr.every(n => { if (n === 1) e = 0; return n === ++e; }); };
  l = await lies(p, 'datenschutz');
  ok('Datenschutz: Musterdaten eingesetzt, kein Platzhalter, keine Prüfmarke', l.titel === 'Datenschutzerklärung' && /Max Mustermann/.test(l.text) && /Musterstraße 1/.test(l.text) && /Musterbehörde/.test(l.text) && /Stand: 1\. März 2027/.test(l.text) && sauber(l.text), l.text.slice(0, 200));
  ok('Datenschutz: nur der eingetragene Webanbieter (Cloudflare), Abschnitte lückenlos gezählt', /Cloudflare, Inc\./.test(l.text) && !/GitHub, Inc\./.test(l.text) && lueckenlos(l.nr) && l.nr.length === 14, l.nr);
  ok('Datenschutz: kein Abschnitt über Kündigen und Widerrufen in der App, solange das nicht gebaut ist', !/Verträge hier kündigen/.test(l.text));
  await p.screenshot({ path: path.join(OUT, 'p5-datenschutz.png') });
  l = await lies(p, 'nutzung');
  ok('Nutzungsbedingungen: Musterdaten, Preise, Widerrufsbelehrung und Formular, sauber', l.titel === 'Nutzungsbedingungen' && /Max Mustermann/.test(l.text) && /7,99 € im Monat/.test(l.text) && /49,99 € im Jahr/.test(l.text) && /Widerrufsbelehrung/.test(l.text) && /Muster-Widerrufsformular/.test(l.text) && sauber(l.text) && lueckenlos(l.nr), l.nr);
  ok('Nutzungsbedingungen nennen nur Wege, die es gibt (zwei Wege zum Kündigen, kein Widerruf per Knopf)', /auf zwei Wegen kündigen/.test(l.text) && !/Vertrag widerrufen“ ausüben/.test(l.text) && !/Verträge hier kündigen/.test(l.text) && /„Verwalten oder kündigen“/.test(l.text));
  ok('Nutzungsbedingungen sagen nichts Unbegrenztes und nennen die Grenzen', !/nbegrenzt/.test(l.text) && /höchstens 150 Stücke, davon höchstens 30 mit gespeichertem Video/.test(l.text));
  l = await lies(p, 'impressum');
  ok('Impressum: Name, Anschrift, E-Mail, Telefon, keine leere Zeile zur Umsatzsteuer', l.titel === 'Impressum' && /Max Mustermann\nc\/o Musterbüro\nMusterstraße 1\n12345 Musterstadt\nDeutschland/.test(l.text) && /hallo@klavier-muster\.example/.test(l.text) && /\+49 30 00000000/.test(l.text) && !/Umsatzsteuer/.test(l.text) && sauber(l.text), l.text);
  await p.evaluate(() => window.KTRecht.zu());
  r = await waehle(p, 'drittes.mp4'); l = await blatt(p);
  ok('Kaufseite zeigt jetzt Links zu Nutzungsbedingungen und Datenschutz', r.kauf && l.recht && /Nutzungsbedingungen und Widerruf/.test(l.alles) && /Datenschutz/.test(l.alles));
  await p.evaluate(() => document.querySelector('#alaw [data-recht="nutzung"]').click()); await warte(300);
  ok('Link öffnet die Seite über der Kaufseite, Zurück führt zur Kaufseite, die gewählte Datei bleibt', await p.evaluate(() => { const offen = window.KTRecht.offen(); const z = window.ktBack(); return offen && z === true && document.getElementById('rsheet').hidden && !document.getElementById('asheet').hidden; }));
  ok('ohne Skriptfehler', !p.errs.length, p.errs); await zu(p);

  p = await seite('/v-g/index.html'); l = await lies(p, 'datenschutz');
  ok('Webanbieter GitHub: Text nennt GitHub und nicht Cloudflare', /GitHub, Inc\./.test(l.text) && !/Cloudflare/.test(l.text) && sauber(l.text)); await zu(p);
  p = await seite('/index.html', { anbieter: Object.assign({}, MUSTER, { ustid: 'DE000000000', mailanbieter: 'Musterpost GmbH, Musterstadt', speicherdauer: 'Der Webanbieter löscht die Protokolle nach 30 Tagen.', kuendigenInApp: true }) });
  l = await lies(p, 'impressum'); ok('Impressum mit Umsatzsteuer-Nummer zeigt sie', /Umsatzsteuer-Identifikationsnummer nach § 27a Umsatzsteuergesetz: DE000000000/.test(l.text) && !/Wirtschafts-Identifikationsnummer/.test(l.text), l.text);
  l = await lies(p, 'datenschutz'); ok('Freiwillige Angaben erscheinen, Abschnitt zum Kündigen in der App kommt mit dem Schalter dazu (15 Abschnitte)', /Musterpost GmbH/.test(l.text) && /nach 30 Tagen/.test(l.text) && /Verträge hier kündigen/.test(l.text) && l.nr.length === 15 && lueckenlos(l.nr), l.nr);
  l = await lies(p, 'nutzung'); ok('Mit dem Schalter nennen die Bedingungen drei Wege und den Widerruf per Knopf', /auf drei Wegen kündigen/.test(l.text) && /„Vertrag widerrufen“ ausüben/.test(l.text)); await zu(p);
  for (const [was, a] of [['nur der Name', { name: 'Max Mustermann' }], ['alles außer der Anschrift', Object.assign({}, MUSTER, { anschrift: [] })], ['alles außer dem Datum', Object.assign({}, MUSTER, { stand: '' })], ['Datum falsch geschrieben', Object.assign({}, MUSTER, { stand: '1.3.2027' })], ['Adresse ohne https', Object.assign({}, MUSTER, { adresse: 'klavier-muster.example' })]]) {
    p = await seite('/index.html', { anbieter: a });
    l = await p.evaluate(() => ({ s: [...document.querySelectorAll('#rnav [data-recht]')].filter(x => !x.hidden).map(x => x.dataset.recht).join(), f: window.KTRecht.fehlt('datenschutz').join() }));
    const soll = was === 'alles außer der Anschrift' || was === 'nur der Name' ? 'lizenzen' : 'lizenzen,impressum';
    ok('Angaben unvollständig (' + was + '): sichtbar bleibt nur, was vollständig ist', l.s === soll, l); await zu(p);
  }

  p = await seite('/v-fe/index.html');
  l = await lies(p, 'datenschutz'); ok('Englisch: Privacy Policy mit Musterdaten, sauber', l.titel === 'Privacy Policy' && /The short version/.test(l.text) && /Max Mustermann/.test(l.text) && /Last updated: 1 March 2027/.test(l.text) && !/Kurz gesagt/.test(l.text) && sauber(l.text) && lueckenlos(l.nr), l.text.slice(0, 160));
  l = await lies(p, 'nutzung'); ok('Englisch: Terms of Use mit Widerruf', l.titel === 'Terms of Use' && /Withdrawal notice/.test(l.text) && /Model withdrawal form/.test(l.text) && /in two ways/.test(l.text) && sauber(l.text));
  l = await lies(p, 'impressum'); ok('Englisch: Legal Notice', l.titel === 'Legal Notice' && /Max Mustermann/.test(l.text) && /Germany/.test(l.text) && sauber(l.text));
  l = await lies(p, 'lizenzen'); ok('Englisch: Credits and Licences', l.titel === 'Credits and Licences' && /Piano sound/.test(l.text) && /engraving by Knute Snortum/.test(l.text) && sauber(l.text));
  ok('ohne Skriptfehler', !p.errs.length, p.errs); await zu(p);
  p = await seite('/v-e/index.html');
  ok('Englisch ohne Angaben: nur die Lizenzseite, Rest unsichtbar', await p.evaluate(() => [...document.querySelectorAll('#rnav [data-recht]')].filter(x => !x.hidden).map(x => x.dataset.recht).join() === 'lizenzen' && window.KTRecht.sprache() === 'en' && window.KTRecht.zeige('impressum') === false)); await zu(p);

  // recht.html: dieselben Texte allein, als öffentliche Adresse
  const allein = async (pfad) => { const c = await b.newContext({ viewport: { width: 384, height: 782 } }); offen.push(c); const q = await c.newPage(); q.errs = []; q.on('pageerror', e => q.errs.push(String(e).slice(0, 200))); await q.goto(U + pfad, { waitUntil: 'load' }); await q.waitForFunction(() => document.querySelector('#rtext .kr-in'), null, { timeout: 8000 }).catch(() => {}); const o = await q.evaluate(() => ({ titel: document.getElementById('rtitel').textContent, text: document.getElementById('rtext').innerText, seite: document.title })); o.errs = q.errs; await c.close(); return o; };
  l = await allein('/recht.html?s=datenschutz'); ok('recht.html ohne Angaben: „noch nicht veröffentlicht“, kein Platzhalter', /Diese Seite ist noch nicht veröffentlicht\./.test(l.text) && sauber(l.text) && l.text.length < 80 && !l.errs.length, l.text);
  l = await allein('/recht.html?s=lizenzen'); ok('recht.html: Lizenzseite geht ohne Angaben', l.titel === 'Nennungen und Lizenzen' && /Salamander/.test(l.text) && !l.errs.length);
  l = await allein('/v-f/recht.html?s=nutzung'); ok('recht.html mit Musterdaten: Nutzungsbedingungen', l.titel === 'Nutzungsbedingungen' && /Max Mustermann/.test(l.text) && /Nutzungsbedingungen/.test(l.seite) && sauber(l.text) && !l.errs.length);
  l = await allein('/v-f/recht.html?s=impressum&l=en'); ok('recht.html auf Englisch (&l=en)', l.titel === 'Legal Notice' && /Germany/.test(l.text) && !l.errs.length, l.titel);

  // Sammlung: ein Satz mit Link statt des langen Lizenztexts
  p = await seite('/index.html');
  l = await p.evaluate(() => { const f = document.querySelector('.sm-fuss'); return f ? { t: f.textContent, k: !!f.querySelector('[data-recht="lizenzen"]') } : null; });
  if (!l) { await p.evaluate(() => { const n = [...document.querySelectorAll('#bnav button, .hnav button, [data-v]')].find(x => /Lieder|Sammlung/.test(x.textContent)); if (n) n.click(); }); await warte(500); l = await p.evaluate(() => { const f = document.querySelector('.sm-fuss'); return f ? { t: f.textContent, k: !!f.querySelector('[data-recht="lizenzen"]') } : null; }); }
  ok('Liederliste endet mit einem Satz und dem Link „Nennungen und Lizenzen“', !!l && l.k && l.t.length < 140 && /Nennungen und Lizenzen/.test(l.t), l);
  if (l) { await p.evaluate(() => document.querySelector('.sm-fuss [data-recht]').click()); await warte(300); ok('Der Link öffnet die Seite', await p.evaluate(() => window.KTRecht.offen() && document.getElementById('rtitel').textContent === 'Nennungen und Lizenzen')); }
  await zu(p);

  await b.close(); await S.zu();
  console.log('\n' + (rot ? rot + ' Punkte rot, ' : 'alles grün, ') + gruen + ' Punkte grün. Bilder: ' + OUT);
  process.exitCode = rot ? 1 : 0;
})().catch(e => { console.error('ABBRUCH', e); process.exit(2); });
