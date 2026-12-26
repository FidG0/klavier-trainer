// Zurück-Taste (window.ktBack, das ruft die Android-Hülle): schließt sie in JEDER Ansicht, jedem Blatt und jeder Karte genau das Oberste?
// node tests/rundum/zurueck.js      (startet Server und Browser selbst, gut 1 Minute)
// Jede Zeile: Ansicht herstellen, offene Ebenen von oben nach unten lesen, einmal Zurück, wieder lesen. Erwartet wird die Liste ohne ihr erstes Glied.
const H = require('./hilf.js');
(async () => {
  const A = await H.auf(), pg = await A.neu({ 'kt:bsp:tipps': '1', 'kt:bsp:ende': '1', 'kt:test:bkcard': '1' });
  await pg.start('?abo=vorschau');
  const ev = (f, a) => pg.evaluate(f, a), warte = ms => pg.waitForTimeout(ms);
  // Ebenen von oben nach unten (Reihenfolge wie die Stapelhöhe im CSS), am Ende die Grundansicht
  const lage = () => ev(() => {
    const $ = id => document.getElementById(id), vis = id => { const e = $(id); return !!e && getComputedStyle(e).display !== 'none'; }, o = [];
    if (vis('perfres')) o.push('bericht');
    if (!$('cdlg').hidden) o.push('rückfrage');
    if (!$('onb').hidden) o.push('einführung');
    if (document.querySelector('.stfblatt')) o.push('stufenblatt');
    if (vis('busy')) o.push($('busy').classList.contains('bkok') ? 'bereit-karte' : $('busy').classList.contains('bkfail') ? 'import-fehler' : 'analyse');
    if (!$('asheet').hidden) o.push('abo');
    if (!$('isheet').hidden) o.push('import-blatt');
    if (document.querySelector('.smenu')) o.push('stück-menü');
    if (document.querySelector('.micdeny')) o.push('mikrofon-karte');
    if (vis('resc')) o.push('ergebnis');
    if (vis('xsheet')) o.push('aufnahme-blatt');
    if (vis('wsheet')) o.push('wochenblatt');
    if (vis('psheet')) o.push('übungsblatt');
    if (vis('sheet')) o.push('einstellungen:' + ($('sheet').dataset.pg || 'main'));
    if ($('lkarte')) o.push('lektionskarte');
    if (__kt.perf.test) o.push('leistungstest');
    if (document.body.classList.contains('fsmode')) o.push('vollbild');
    if ($('empty').style.display !== 'none') { const t = $('v-lib').hidden ? ($('v-prog').hidden ? 'home' : 'prog') : 'lib'; if (t === 'lib' && $('v-lib').classList.contains('lsearch')) o.push('suche'); o.push('start:' + t); }
    else o.push('spiel');
    return o;
  });
  const zurueck = async () => { const r = await ev(() => window.ktBack()); await warte(500); return r; };
  const heim = async () => { for (let i = 0; i < 12; i++) { const l = await lage(); if (l.length === 1 && l[0] === 'start:home') return true; await zurueck(); } return false; };
  const gleich = (a, b) => JSON.stringify(a) === JSON.stringify(b);
  // fall(name, aufbau, soll): soll weglassen = „Liste ohne das Oberste“, sonst Funktion vor -> erwartete Liste. erg = erwarteter Rückgabewert (Standard true)
  const fall = async (name, aufbau, soll, erg) => {
    try {
      await aufbau(); await warte(800);
      const sp0 = await H.sperre(pg), vor = await lage(), r = await zurueck(), nach = await lage(), sp1 = await H.sperre(pg), erw = soll ? soll(vor) : vor.slice(1);
      // T41: vor und nach jedem Zurück ist der Hintergrund genau dann gesperrt, wenn noch ein Blatt oder Dialog offen ist
      const gutso = r === (erg === undefined ? true : erg) && gleich(nach, erw) && sp0.ok && sp1.ok;
      H.zeile(gutso, 'Zurück: ' + name, gutso ? vor[0] + ' zu' : { vor, nach, erwartet: erw, antwort: r, sperreVor: sp0, sperreNach: sp1 });
    } catch (e) { H.zeile(false, 'Zurück: ' + name, String(e).slice(0, 160)); }
    const h = await heim(); if (!h) H.zeile(false, 'Zurück: von „' + name + '“ kommt man mit Zurück nicht mehr zur Startseite', await lage());
    const sp = await H.sperre(pg); if (h && sp.inert.length) H.zeile(false, 'Sperre: nach „' + name + '“ ist die Startseite noch gesperrt', sp);
  };
  const klick = s => ev(s => { const e = document.querySelector(s); if (!e) throw new Error('fehlt: ' + s); e.click(); }, s);
  const reiter = v => klick('#bnav button[data-v="' + v + '"]');
  const stueck = async () => { await ev(() => KTSammlung.oeffnen('ode', 1)); await pg.waitForFunction(() => !__kt.S.demo && __kt.S.notes.length > 5 && document.getElementById('empty').style.display === 'none' && document.getElementById('busy').style.display !== 'flex', null, { timeout: 60000 }); await warte(500); };

  // ---- Startseite und Reiter ----
  await fall('Startseite: Zurück verlässt die App (Antwort false)', async () => {}, v => v, false);
  await fall('Reiter Lieder geht zuerst zur Startseite (F7)', async () => { await reiter('lib'); }, () => ['start:home']);
  await fall('Reiter Fortschritt geht zuerst zur Startseite (F7)', async () => { await reiter('prog'); }, () => ['start:home']);
  await fall('Lieder, Suche offen', async () => { await reiter('lib'); await klick('#lsearchbtn'); });
  await fall('Einstellungen von der Startseite', async () => { await klick('#hset'); });
  for (const s of ['stueck', 'anz', 'ueben', 'diag', 'about'])
    await fall('Einstellungen, Seite ' + s + ' geht zur Übersicht', async () => { await klick('#hset'); await ev(s => { const b = document.querySelector('#sheet .snav[data-go="' + s + '"]'); if (!b) throw new Error('Seite fehlt ' + s); b.click(); }, s); }, v => v.map(x => x.indexOf('einstellungen:') === 0 ? 'einstellungen:main' : x));
  await fall('Abo-Blatt (Vorschau)', async () => { await klick('#hset'); await klick('#sheet .snav[data-go="about"]'); await klick('#abobtn'); });
  await fall('Einführung, Seite 2 blättert zurück', async () => { await klick('#hset'); await klick('#sheet .snav[data-go="about"]'); await ev(() => { const b = document.getElementById('onbagain') || [...document.querySelectorAll('#sheet button')].find(x => /Einführung/.test(x.parentNode.textContent)); b.click(); }); await warte(400); await ev(() => document.querySelector('#onb .key:not([hidden]),#onbnext').click()); }, v => v);
  // ---- Import ----
  const fs = require('fs'), path = require('path'), ton = path.join(H.ROOT, 'beispiel', 'fuer-elise.m4a');
  const datei = async (name, mime, buf) => { await pg.setInputFiles('#file2', { name, mimeType: mime, buffer: buf }); await pg.waitForFunction(() => !document.getElementById('isheet').hidden, null, { timeout: 8000 }); };
  await fall('Import-Blatt', async () => { await datei('Mein Lied.m4a', 'audio/mp4', fs.readFileSync(ton)); });
  // Analyse: Zurück bricht nicht ab (dafür ist der Knopf da), eine offene Rückfrage schließt es aber zuerst
  await datei('Mein Lied.m4a', 'audio/mp4', fs.readFileSync(ton)); await klick('#igo'); await warte(300);
  { const vor = await lage(), r = await zurueck(), nach = await lage(); H.zeile(r === true && vor[0] === 'analyse' && gleich(vor, nach), 'Zurück: Analyse läuft, Zurück bricht nicht ab und sagt, wo es geht', { vor, nach, meldung: await ev(() => document.getElementById('toast').textContent) }); }
  await pg.waitForFunction(() => document.getElementById('busy').style.display !== 'flex' || document.getElementById('busy').classList.contains('bkok'), null, { timeout: 90000 }).catch(() => {});
  await fall('Karte „Dein Stück ist bereit“: Zurück schließt nur die Karte', async () => {}, v => v.slice(1));
  await fall('Import-Fehler: Zurück geht zur Startseite', async () => { await datei('kaputt.mp4', 'video/mp4', Buffer.from('das ist kein video, nur text '.repeat(40))); await klick('#igo'); await pg.waitForFunction(() => document.getElementById('busy').classList.contains('bkfail'), null, { timeout: 30000 }); }, () => ['start:home']);
  // ---- Lieder ----
  await fall('Stufenblatt im Reiter Lieder (F4)', async () => { await reiter('lib'); await warte(300); await ev(() => { const t = [...document.querySelectorAll('#smseg button')].find(b => /Sammlung/.test(b.textContent)); if (t) t.click(); }); await warte(300); await ev(() => { const k = document.querySelector('.sm-k[data-s="ode"]') || document.querySelector('.sm-k[data-s]'); if (!k) throw new Error('keine Sammlungskarte'); k.click(); }); await pg.waitForSelector('.stfblatt', { timeout: 8000 }); });
  // ---- Spielansicht ----
  await fall('Spielansicht geht zur Startseite', stueck, () => ['start:home']);
  await fall('Stufenblatt im Spiel (F4)', async () => { await stueck(); await klick('#stufebtn'); await pg.waitForSelector('.stfblatt', { timeout: 8000 }); });
  await fall('Einstellungen im Spiel', async () => { await stueck(); await klick('#setbtn'); });
  await fall('Erkennungsbericht (F5)', async () => { await stueck(); await klick('#setbtn'); await klick('#erkcopy'); });
  await fall('Aufnahme-Blatt', async () => { await stueck(); await klick('#setbtn'); await klick('#xopen'); });
  await fall('Übungsblatt', async () => { await stueck(); await klick('#pracbtn'); });
  await fall('Vollbild: Zurück geht heim und verlässt das Vollbild (F24)', async () => { await stueck(); await klick('#fsbtn'); }, () => ['start:home']);
  await stueck(); H.zeile(!(await lage()).includes('vollbild') && await ev(() => getComputedStyle(document.querySelector('#app .top')).display !== 'none'), 'nach Vollbild und Zurück öffnet das nächste Stück mit Kopfzeile (F24)'); await heim();
  await fall('Leistungstest läuft: Zurück beendet ihn und sagt es (F6)', async () => { await stueck(); await klick('#setbtn'); await klick('#sheet .snav[data-go="diag"]'); await klick('#perftest'); await warte(1500); });
  H.zeile(/Leistungstest beendet/.test(await ev(() => window.__ktToastLog ? __ktToastLog.join('|') : document.getElementById('toast').textContent)), 'Meldung „Leistungstest beendet“', await ev(() => document.getElementById('toast').textContent));
  await fall('Leistungstest-Ergebnis (F5)', async () => { await stueck(); await ev(() => { document.getElementById('perftxt').textContent = 'Probe'; document.getElementById('perfres').style.display = 'block'; }); });
  await fall('Rückfrage beim Löschen über dem Stück-Menü', async () => { await reiter('lib'); await warte(300); await ev(() => { const t = [...document.querySelectorAll('#smseg button')].find(b => /Meine/.test(b.textContent)); if (t) t.click(); }); await warte(300); await ev(() => { const m = document.querySelector('#v-lib .more,#v-lib [aria-label*="Mehr"],#v-lib .lm'); if (!m) throw new Error('kein Mehr-Knopf'); m.click(); }); await pg.waitForSelector('.smenu', { timeout: 5000 }); await ev(() => document.querySelector('.smenu .dl').click()); });
  await fall('Stück-Menü', async () => { await reiter('lib'); await warte(300); await ev(() => { const m = document.querySelector('#v-lib .more,#v-lib [aria-label*="Mehr"],#v-lib .lm'); if (!m) throw new Error('kein Mehr-Knopf'); m.click(); }); await pg.waitForSelector('.smenu', { timeout: 5000 }); });
  await fall('Lektionskarte: Zurück verlässt die Lektion', async () => { await ev(() => KTLektion.oeffnen(1)); await pg.waitForSelector('#lkarte', { timeout: 30000 }); }, () => ['start:home']);
  H.zeile(!pg.fehler.length, 'keine Skriptfehler im ganzen Rundgang', pg.fehler.slice(0, 3));
  await A.ende();
})();
