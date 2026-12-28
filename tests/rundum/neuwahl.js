// „Neu analysieren“, wenn das Video nicht mehr in der App liegt (Marvin 27.12. 05:07: „Wieso kann ich aria math nicht neu analysieren lassen?“).
// Die App behält höchstens 30 Videos, ältere verlieren ihr Video, Noten und Sterne bleiben. Im Lied-Menü stand dann nur ein Satz, kein Weg.
// Geprüft wird der ganze Weg: Import, Video geht verloren, Lied-Menü zeigt „Video neu wählen“, dieselbe Datei findet Noten und Sterne wieder,
// die Seite „Dieses Stück“ geht auf, „Neu analysieren“ läuft wirklich durch. Dazu: eine andere Datei wird als neues Stück erkannt und gesagt.
// Teil 2: ein eigenes Video mit der Marke einer entfernten eingebauten Liste (so lag Aria Math in Marvins Liste) lässt sich neu analysieren,
// und „Vorige Noten“ holt die alten Noten zurück, in beide Richtungen.
// Teil 3: Die automatische Neuerkennung älterer Stücke ersetzt Noten aus dem Video nie durch Noten nur aus dem Ton.
// node tests/rundum/neuwahl.js      (startet Server und Browser selbst, rund 1 Minute). Testdateien entstehen hier im Skript.
const H = require('./hilf.js');
function wav(sek, ab) {
  const sr = 22050, n = sr * sek, b = Buffer.alloc(44 + n * 2), T = [60, 62, 64, 65, 67, 69, 71, 72, 71, 69, 67, 65, 64, 62];
  b.write('RIFF', 0); b.writeUInt32LE(36 + n * 2, 4); b.write('WAVEfmt ', 8); b.writeUInt32LE(16, 16); b.writeUInt16LE(1, 20); b.writeUInt16LE(1, 22); b.writeUInt32LE(sr, 24); b.writeUInt32LE(sr * 2, 28); b.writeUInt16LE(2, 32); b.writeUInt16LE(16, 34); b.write('data', 36); b.writeUInt32LE(n * 2, 40);
  for (let i = 0; i < n; i++) { const t = i / sr, k = Math.floor(t / 0.5), u = t - k * 0.5, f = 440 * Math.pow(2, (T[(k + (ab || 0)) % T.length] - 69) / 12), a = Math.exp(-3 * u) * Math.min(1, u * 200); b.writeInt16LE(Math.round(9000 * a * (Math.sin(2 * Math.PI * f * t) + 0.4 * Math.sin(4 * Math.PI * f * t))), 44 + i * 2); }
  return b;
}
(async () => {
  const A = await H.auf(), TON = wav(20), ANDERS = wav(21, 3), ID = 'Probe.wav:' + TON.length;
  const pg = await A.neu({ 'kt:bsp:tipps': '1', 'kt:bsp:ende': '1' }); await pg.start();
  const fertig = () => pg.waitForFunction(() => __kt.S.notes.length > 5 && !__kt.S.demo && document.getElementById('busy').style.display !== 'flex', null, { timeout: 150000 }).then(() => true, () => false);
  const lage = () => pg.evaluate(() => { const L = __kt.libList(), S = __kt.S; return { lib: L.map(x => x.id + (x.saved ? ' da' : ' fehlt') + ' ' + (x.got || 0)), id: S.songId, noten: S.notes.length, busy: document.getElementById('busy').style.display === 'flex', blatt: document.getElementById('sheet').style.display !== 'none' && document.getElementById('sheet').style.display !== '', neu: (() => { const r = document.getElementById('reanalyze'); return !!r && r.offsetParent !== null; })(), toast: document.getElementById('toast').textContent, import: !document.getElementById('isheet').hidden }; });
  const menue = async () => { await pg.evaluate(() => { __ktImp.showHome(); }); await pg.waitForTimeout(500); await pg.evaluate(() => { const t = document.querySelector('#bnav [data-v="lib"]') || [...document.querySelectorAll('#bnav button')].find(b => /Lieder/.test(b.textContent)); t.click(); }); await pg.waitForTimeout(400); await pg.evaluate(() => { const t = [...document.querySelectorAll('#smseg button')].find(b => /Meine/.test(b.textContent)); if (t) t.click(); }); await pg.waitForTimeout(400); await pg.evaluate(() => { const m = document.querySelector('#v-lib .more,#v-lib [aria-label*="Mehr"],#v-lib .lm'); if (!m) throw new Error('kein Mehr-Knopf'); m.click(); }); await pg.waitForTimeout(400); };

  // ---- 1. eigenes Stück importieren ----
  await pg.setInputFiles('#file2', { name: 'Probe.wav', mimeType: 'audio/wav', buffer: TON });
  await pg.waitForFunction(() => !document.getElementById('isheet').hidden, null, { timeout: 8000 }); await pg.waitForTimeout(500);
  await pg.evaluate(() => document.getElementById('igo').click());
  let ok = await fertig(), s = await lage();
  H.zeile(ok && s.id === ID && s.lib.length === 1, 'Import läuft durch', s);
  await pg.waitForFunction(() => __kt.libList().some(x => x.saved), null, { timeout: 15000 }).catch(() => {});
  const noten0 = s.noten;
  // ein Stern-Stand, damit sichtbar ist, dass er das Neuwählen übersteht
  const teile = await pg.evaluate(id => { const n = __kt.SEC().length, S = __kt.S; localStorage.setItem('kt:prog:' + (S.orig ? 's' + S.stufe + ':' : '') + id, JSON.stringify({ n: n, st: { '0R': 2 } })); return n; }, ID);
  H.zeile(teile > 0, 'Das Stück hat Teile, in Teil 1 liegen jetzt 2 Sterne', teile);

  // ---- 2. liegt das Video in der App, bleibt der bisherige Knopf ----
  await menue();
  let m = await pg.evaluate(() => { const e = document.querySelector('.smenu'); return e ? { sa: !!e.querySelector('.sa'), sv: !!e.querySelector('.sv'), satz: (e.querySelector('.smnote') || {}).textContent || '' } : null; });
  H.zeile(m && m.sa && !m.sv && !m.satz, 'Video in der App: Lied-Menü zeigt „Analyse korrigieren“, keinen Hinweis', m);
  await pg.evaluate(() => window.ktBack()); await pg.waitForTimeout(300);

  // ---- 3. das Video geht verloren (wie beim 31. Video oder bei vollem Speicher): Eintrag „Video fehlt“, Noten bleiben ----
  await pg.evaluate(id => new Promise((res, rej) => { const q = indexedDB.open('kt-lib'); q.onerror = () => rej(q.error); q.onsuccess = () => { const tx = q.result.transaction('v', 'readwrite'); tx.objectStore('v').delete(id); tx.oncomplete = () => { const L = __kt.libList(); L[0].saved = false; __kt.libSave(L); res(); }; tx.onerror = () => rej(tx.error); }; }), ID);
  await pg.reload(); await pg.waitForSelector('#splash', { state: 'detached', timeout: 60000 }); await pg.waitForTimeout(600);
  await menue();
  m = await pg.evaluate(() => { const e = document.querySelector('.smenu'); return e ? { sa: !!e.querySelector('.sa'), sv: !!e.querySelector('.sv'), knopf: (e.querySelector('.sv') || {}).textContent || '', satz: (e.querySelector('.smnote') || {}).textContent || '' } : null; });
  H.zeile(m && !m.sa && m.sv && /Video neu wählen/.test(m.knopf) && /noch einmal aus/.test(m.satz) && /Noten und Sterne bleiben/.test(m.satz), 'Video fehlt: Lied-Menü erklärt es und zeigt den Knopf „Video neu wählen“', m);

  // ---- 4. dieselbe Datei neu wählen: Noten und Sterne sind wieder da, die Seite „Dieses Stück“ geht auf, „Neu analysieren“ ist zu sehen ----
  let [wahl] = await Promise.all([pg.waitForEvent('filechooser', { timeout: 8000 }), pg.evaluate(() => document.querySelector('.smenu .sv').click())]);
  await wahl.setFiles({ name: 'Probe.wav', mimeType: 'audio/wav', buffer: TON });
  ok = await pg.waitForFunction(() => { const r = document.getElementById('reanalyze'); return __kt.S.notes.length > 5 && !!r && r.offsetParent !== null; }, null, { timeout: 30000 }).then(() => true, () => false);
  s = await lage();
  H.zeile(ok && s.id === ID && s.noten === noten0 && !s.import && !s.busy, 'Dieselbe Datei: ohne neue Analyse offen, gleiche Noten, „Neu analysieren“ ist zu sehen', s);
  H.zeile(s.lib.length === 1 && / 2$/.test(s.lib[0]), 'Kein zweiter Eintrag, die Sterne sind noch da', s.lib);
  ok = await pg.waitForFunction(() => __kt.libList()[0].saved === true, null, { timeout: 15000 }).then(() => true, () => false);
  H.zeile(ok, 'Das Video liegt danach wieder in der App („Video fehlt“ ist weg)', (await lage()).lib);

  // ---- 5. „Neu analysieren“ läuft wirklich ----
  await pg.evaluate(() => document.getElementById('reanalyze').click());
  const lief = await pg.waitForFunction(() => document.getElementById('busy').style.display === 'flex', null, { timeout: 8000 }).then(() => true, () => false);
  ok = await fertig(); s = await lage();
  H.zeile(lief && ok && s.id === ID && s.noten > 5 && s.lib.length === 1, '„Neu analysieren“ startet die Analyse und endet mit Noten im selben Stück', { lief, s });
  H.zeile(/ 2$/.test(s.lib[0]), 'Die Sterne überstehen das Neu-Analysieren', s.lib);

  // ---- 6. eine andere Datei: die App sagt es und nimmt sie als neues Stück ----
  await pg.evaluate(id => new Promise((res, rej) => { const q = indexedDB.open('kt-lib'); q.onerror = () => rej(q.error); q.onsuccess = () => { const tx = q.result.transaction('v', 'readwrite'); tx.objectStore('v').delete(id); tx.oncomplete = () => { const L = __kt.libList(); L[0].saved = false; __kt.libSave(L); res(); }; tx.onerror = () => rej(tx.error); }; }), ID);
  await pg.reload(); await pg.waitForSelector('#splash', { state: 'detached', timeout: 60000 }); await pg.waitForTimeout(600);
  await menue();
  [wahl] = await Promise.all([pg.waitForEvent('filechooser', { timeout: 8000 }), pg.evaluate(() => document.querySelector('.smenu .sv').click())]);
  await wahl.setFiles({ name: 'Anderes.wav', mimeType: 'audio/wav', buffer: ANDERS });
  await pg.waitForTimeout(900); s = await lage();
  H.zeile(/andere Datei/.test(s.toast) && s.import && s.lib.length === 1, 'Andere Datei: Hinweis und das Import-Fenster für ein neues Stück, das alte bleibt unberührt', s);
  await pg.evaluate(() => window.ktBack()); await pg.waitForTimeout(400);

  // ---- 6b. Auswahl abgebrochen, danach ein gewöhnlicher Import: kein falscher Hinweis „andere Datei“ ----
  await menue();
  [wahl] = await Promise.all([pg.waitForEvent('filechooser', { timeout: 8000 }), pg.evaluate(() => document.querySelector('.smenu .sv').click())]);
  await pg.evaluate(() => document.getElementById('file2').dispatchEvent(new Event('cancel')));
  await pg.evaluate(() => { document.getElementById('toast').textContent = ''; });
  await pg.setInputFiles('#file2', { name: 'Drittes.wav', mimeType: 'audio/wav', buffer: ANDERS });
  await pg.waitForTimeout(900); s = await lage();
  H.zeile(!/andere Datei/.test(s.toast) && s.import, 'Auswahl abgebrochen: der nächste gewöhnliche Import bekommt keinen Hinweis „andere Datei“', s);
  await pg.evaluate(() => window.ktBack()); await pg.waitForTimeout(400);

  // ---- 7. Tipp auf den Eintrag selbst (bisheriger Weg): Hinweis und Dateiauswahl, danach ohne Analyse offen ----
  await pg.evaluate(() => { __ktImp.showHome(); }); await pg.waitForTimeout(400);
  [wahl] = await Promise.all([pg.waitForEvent('filechooser', { timeout: 8000 }), pg.evaluate(() => { const r = document.querySelector('#v-lib .srow'); r.click(); })]);
  await wahl.setFiles({ name: 'Probe.wav', mimeType: 'audio/wav', buffer: TON });
  ok = await pg.waitForFunction(() => __kt.S.notes.length > 5 && document.getElementById('empty').style.display === 'none', null, { timeout: 30000 }).then(() => true, () => false);
  s = await lage();
  H.zeile(ok && s.id === ID && !s.import && !s.blatt, 'Tipp auf den Eintrag: Datei wählen, Stück ist ohne Analyse offen, kein Einstellungsblatt', s);
  H.zeile(pg.fehler.length === 0, 'keine Skriptfehler', pg.fehler.slice(0, 2));
  await pg.zu();

  // ======== Teil 2: ein eigenes Video, das noch die Marke einer entfernten eingebauten Liste trägt (so liegt Aria Math in Marvins Liste) ========
  // Bis zum 12.12. gab es für zwei Videos eine eingebaute Notenliste. Wer sie davor geladen hat, trägt sie mit der Marke pr im Speicher.
  const p2 = await A.neu({ 'kt:bsp:tipps': '1', 'kt:bsp:ende': '1' }); await p2.start();
  const ID2 = 'Altes Stueck.wav:' + TON.length, ALT = []; for (let i = 0; i < 40; i++) ALT.push([+(0.5 + i * 0.4).toFixed(3), +(0.8 + i * 0.4).toFixed(3), 60 + i % 7, 0.9, i % 2 ? 'R' : 'L', 0, 0]);
  await p2.evaluate(({ id, n }) => localStorage.setItem('kt:song:v7:' + id, JSON.stringify({ v: 2, pr: 'aria-math:3', ev: null, dg: null, n, A: null, B: null, hk: 0 })), { id: ID2, n: ALT });
  const z2 = () => p2.evaluate(id => { const S = __kt.S, d = JSON.parse(localStorage.getItem('kt:song:v7:' + id) || 'null'), sicht = k => { const e = document.getElementById(k), r = e && e.closest('.set'); return !!r && r.style.display !== 'none' && e.offsetParent !== null; }; return { noten: S.notes.length, pr: d && d.pr, ev: d && d.ev, busy: document.getElementById('busy').style.display === 'flex', neu: sicht('reanalyze'), vor: sicht('vornoten'), toast: document.getElementById('toast').textContent }; }, ID2);
  const seite = async () => { await p2.evaluate(() => { if (window.ktSheet && ktSheet.open) ktSheet.open('stueck'); else document.getElementById('setbtn').click(); }); await p2.waitForTimeout(500); };
  const fertig2 = () => p2.waitForFunction(() => __kt.S.notes.length > 5 && !__kt.S.demo && document.getElementById('busy').style.display !== 'flex', null, { timeout: 150000 }).then(() => true, () => false);
  await p2.setInputFiles('#file2', { name: 'Altes Stueck.wav', mimeType: 'audio/wav', buffer: TON });
  await p2.waitForFunction(() => __kt.S.notes.length === 40, null, { timeout: 20000 }).catch(() => {});
  // seit 28.12. wird auch so ein Stück einmal von selbst neu erkannt. Die alte Liste kam aus einem Video, diese Datei hat keins: also bleiben die alten Noten
  const selbst2 = await p2.waitForFunction(() => document.getElementById('busy').style.display === 'flex', null, { timeout: 8000 }).then(() => true, () => false);
  await p2.waitForFunction(() => document.getElementById('busy').style.display !== 'flex', null, { timeout: 150000 }).catch(() => {});
  await p2.waitForTimeout(1500); let q = await z2();
  H.zeile(selbst2 && q.noten === 40 && !q.busy && q.pr === 'aria-math:3', 'Entfernte Liste: einmal von selbst neu erkannt, ohne Bild bleiben die alten Noten', q);
  await seite(); q = await z2();
  H.zeile(q.neu && !q.vor, 'Entfernte Liste: „Neu analysieren“ ist zu sehen, „Vorige Noten“ noch nicht', q);
  // abgebrochene Analyse lässt alles, wie es war
  await p2.evaluate(() => document.getElementById('reanalyze').click());
  await p2.waitForFunction(() => document.getElementById('busy').style.display === 'flex', null, { timeout: 8000 }).catch(() => {});
  await p2.waitForTimeout(1000); await p2.evaluate(() => document.getElementById('busycancel').click()); await p2.waitForTimeout(500);
  await p2.evaluate(() => { const c = document.getElementById('cdlg'); if (!c.hidden) document.getElementById('cyes').click(); }); await p2.waitForTimeout(900);
  await seite(); q = await z2();
  H.zeile(q.noten === 40 && q.pr === 'aria-math:3' && q.neu && !q.vor && !q.busy, 'Abgebrochen: alte Noten und Marke unverändert, „Neu analysieren“ bleibt da', q);
  // jetzt wirklich
  await p2.evaluate(() => document.getElementById('reanalyze').click());
  const lief2 = await p2.waitForFunction(() => document.getElementById('busy').style.display === 'flex', null, { timeout: 8000 }).then(() => true, () => false);
  ok = await fertig2(); await p2.waitForTimeout(600); q = await z2(); const neuN = q.noten;
  H.zeile(lief2 && ok && neuN > 5 && neuN !== 40 && q.pr == null && /^[vt]\d+$/.test(q.ev || ''), 'Neu analysiert: neue Noten, die Marke der alten Liste ist weg', q);
  await p2.evaluate(() => { const b = document.getElementById('bkgo') || document.getElementById('bkprac'); if (b && document.getElementById('busy').style.display === 'flex') b.click(); }); await p2.waitForTimeout(300);
  await seite(); q = await z2();
  H.zeile(q.neu && q.vor, 'Danach zeigt die Seite „Vorige Noten“ mit „Zurückholen“', q);
  await p2.evaluate(() => document.getElementById('vornoten').click());
  await p2.waitForFunction(() => __kt.S.notes.length === 40, null, { timeout: 20000 }).catch(() => {});
  await p2.waitForTimeout(5500); q = await z2();
  H.zeile(q.noten === 40 && q.pr === 'aria-math:3' && !q.busy && /vorigen Noten/.test(q.toast), 'Zurückholen: die alten 40 Noten sind wieder da und werden nicht von selbst neu erkannt', q);
  await seite(); q = await z2();
  H.zeile(q.neu && q.vor, 'Der Weg geht in beide Richtungen: „Vorige Noten“ hält jetzt die neuen', q);
  await p2.evaluate(() => document.getElementById('vornoten').click());
  await p2.waitForFunction(n => __kt.S.notes.length === n, neuN, { timeout: 20000 }).catch(() => {});
  await p2.waitForTimeout(1500); q = await z2();
  H.zeile(q.noten === neuN && q.pr == null && !q.busy, 'Nochmal Zurückholen: die neu erkannten Noten sind wieder da', q);
  // ein zweiter, abgebrochener Versuch überschreibt die gemerkten alten Noten nicht
  await seite(); await p2.evaluate(() => document.getElementById('reanalyze').click());
  await p2.waitForFunction(() => document.getElementById('busy').style.display === 'flex', null, { timeout: 8000 }).catch(() => {});
  await p2.waitForTimeout(1000); await p2.evaluate(() => document.getElementById('busycancel').click()); await p2.waitForTimeout(500);
  await p2.evaluate(() => { const c = document.getElementById('cdlg'); if (!c.hidden) document.getElementById('cyes').click(); }); await p2.waitForTimeout(900);
  const gemerkt = await p2.evaluate(() => { const o = JSON.parse(localStorage.getItem('kt:vor') || 'null'); return o ? JSON.parse(o.d).n.length : -1; });
  H.zeile(gemerkt === 40, 'Zweiter Versuch abgebrochen: gemerkt sind weiter die alten 40 Noten', gemerkt);
  // Löschen räumt auch die gemerkten Noten weg
  await p2.evaluate(id => __ktImp.libRemove(id), ID2); await p2.waitForTimeout(300);
  H.zeile(await p2.evaluate(() => localStorage.getItem('kt:vor') === null), 'Stück gelöscht: die gemerkten Noten sind mit weg');
  H.zeile(p2.fehler.length === 0, 'keine Skriptfehler (Teil 2)', p2.fehler.slice(0, 2));
  await p2.zu();

  // ---- Teil 3 (27.12., Endprüfung): ältere Stücke werden beim Öffnen einmal von selbst neu erkannt ----
  // a) Die Noten des Stücks waren aus dem Video gelesen (Marke v4). Lässt sich das Video diesmal nicht lesen (hier: die Datei hat gar kein Bild),
  //    kämen nur Noten aus dem Ton heraus. Die sind schlechter als die alten aus dem Bild: Die alten müssen bleiben, ohne Rückfrage.
  const p3 = await A.neu({ 'kt:bsp:tipps': '1', 'kt:bsp:ende': '1' }); await p3.start();
  const z3 = id => p3.evaluate(id => { const S = __kt.S, d = JSON.parse(localStorage.getItem('kt:song:v7:' + id) || 'null'), o = JSON.parse(localStorage.getItem('kt:vor') || 'null'); return { noten: S.notes.length, ev: d && d.ev, gesp: d && d.n.length, erster: d && d.n[0] && d.n[0][0], busy: document.getElementById('busy').style.display === 'flex', vor: o && o.id, gemerkt: localStorage.getItem('kt:erkHint:' + id) }; }, id);
  const auto3 = async (name, buf, marke) => {
    const id = name + ':' + buf.length;
    await p3.evaluate(({ id, n, ev }) => localStorage.setItem('kt:song:v7:' + id, JSON.stringify({ v: 2, pr: null, ev, dg: null, n, A: null, B: null, hk: 0 })), { id, n: ALT, ev: marke });
    await p3.setInputFiles('#file2', { name, mimeType: 'audio/wav', buffer: buf });
    await p3.waitForFunction(() => __kt.S.notes.length === 40, null, { timeout: 20000 }).catch(() => {});
    const lief = await p3.waitForFunction(() => document.getElementById('busy').style.display === 'flex', null, { timeout: 8000 }).then(() => true, () => false);
    await p3.waitForFunction(() => document.getElementById('busy').style.display !== 'flex', null, { timeout: 150000 }).catch(() => {});
    await p3.waitForTimeout(1500);
    return Object.assign({ lief, id }, await z3(id));
  };
  let q3 = await auto3('Video Stueck.wav', TON, 'v4');
  H.zeile(q3.lief && q3.noten === 40 && q3.gesp === 40 && q3.erster === 0.5 && q3.ev === 'v4' && !q3.busy && q3.vor !== q3.id, 'Von selbst neu erkannt, Video nicht lesbar: die alten Noten aus dem Video bleiben', q3);
  H.zeile(!!q3.gemerkt, 'Der Versuch ist gemerkt, beim nächsten Öffnen läuft er nicht noch einmal', q3.gemerkt);
  // b) Ein Stück aus dem Ton mit alter Marke wird weiter neu erkannt, und die alten Noten liegen unter „Vorige Noten“
  q3 = await auto3('Ton Stueck.wav', ANDERS, 't2');
  H.zeile(q3.lief && q3.noten > 5 && /^t\d+$/.test(q3.ev || '') && q3.ev !== 't2' && q3.erster !== 0.5 && !q3.busy && q3.vor === q3.id, 'Von selbst neu erkannt, Stück aus dem Ton: neue Noten, die alten sind unter „Vorige Noten“ gemerkt', q3);
  H.zeile(p3.fehler.length === 0, 'keine Skriptfehler (Teil 3)', p3.fehler.slice(0, 2));
  await p3.zu(); await A.ende();
})().catch(e => { console.error('ABBRUCH', e); process.exit(2); });
