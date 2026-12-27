// Import rundherum: Doppeltipp auf „Analyse starten“ (F3), Abbrechen mit Schonfrist und Rückfrage (N30), Video ohne Tonspur (F16),
// volle Liste fragt vor dem Entfernen (F18), feste Schrittliste (N29, F28), Karte „Dein Stück ist bereit“ mit zwei Knöpfen (N14, N31).
// node tests/rundum/import.js      (startet Server und Browser selbst, rund 2 Minuten). Testdateien entstehen hier im Skript, nichts liegt fest auf der Platte.
const H = require('./hilf.js'), fs = require('fs'), path = require('path');
// 30 s Klavier-ähnliche Töne als WAV (keine geprüfte Notenliste passt dazu, die Erkennung muss also wirklich laufen)
function wav(sek) {
  const sr = 22050, n = sr * sek, b = Buffer.alloc(44 + n * 2), T = [60, 62, 64, 65, 67, 69, 71, 72, 71, 69, 67, 65, 64, 62];
  b.write('RIFF', 0); b.writeUInt32LE(36 + n * 2, 4); b.write('WAVEfmt ', 8); b.writeUInt32LE(16, 16); b.writeUInt16LE(1, 20); b.writeUInt16LE(1, 22); b.writeUInt32LE(sr, 24); b.writeUInt32LE(sr * 2, 28); b.writeUInt16LE(2, 32); b.writeUInt16LE(16, 34); b.write('data', 36); b.writeUInt32LE(n * 2, 40);
  for (let i = 0; i < n; i++) { const t = i / sr, k = Math.floor(t / 0.5), u = t - k * 0.5, f = 440 * Math.pow(2, (T[k % T.length] - 69) / 12), a = Math.exp(-3 * u) * Math.min(1, u * 200); b.writeInt16LE(Math.round(9000 * a * (Math.sin(2 * Math.PI * f * t) + 0.4 * Math.sin(4 * Math.PI * f * t) + 0.2 * Math.sin(6 * Math.PI * f * t))), 44 + i * 2); }
  return b;
}
(async () => {
  const A = await H.auf(), TON = wav(30);
  const frisch = async (sp) => { const pg = await A.neu(Object.assign({ 'kt:bsp:tipps': '1', 'kt:bsp:ende': '1' }, sp || {})); await pg.start(); return pg; };
  const blatt = async (pg, name, mime, buf) => { await pg.setInputFiles('#file2', { name, mimeType: mime, buffer: buf }); await pg.waitForFunction(() => !document.getElementById('isheet').hidden, null, { timeout: 8000 }); await pg.waitForTimeout(500); };
  const st = pg => pg.evaluate(() => ({ busy: document.getElementById('busy').style.display === 'flex', frage: !document.getElementById('cdlg').hidden, heim: document.getElementById('empty').style.display !== 'none', toast: document.getElementById('toast').textContent, pct: parseInt(document.getElementById('bkpct').textContent) || 0, lib: JSON.parse(localStorage.getItem('kt:lib') || '[]').length }));

  // ---- F3: Doppeltipp mit dem Finger auf „Analyse starten“ ----
  let pg = await frisch();
  await blatt(pg, 'Probe.wav', 'audio/wav', TON);
  const r = await pg.evaluate(() => { const q = document.getElementById('igo').getBoundingClientRect(); return [q.left + q.width / 2, q.top + q.height / 2]; });
  await pg.touchscreen.tap(r[0], r[1]); await pg.waitForTimeout(180); await pg.touchscreen.tap(r[0], r[1]);
  await pg.waitForTimeout(1200); let s = await st(pg);
  H.zeile(s.busy && !s.heim && !/abgebrochen/.test(s.toast), 'F3: Doppeltipp auf „Analyse starten“ bricht den Import nicht ab', s);
  // Schrittliste: von Anfang an vollständig, passend zur Tondatei
  const liste = await pg.evaluate(() => [...document.querySelectorAll('#bksteps li:not(.bkprogli)')].map(x => x.textContent.replace(/[\s…]+$/, '')));
  H.zeile(liste.length === 4 && !liste.some(x => /Video|Tastatur|Fallende/.test(x)), 'F28: Tondatei zeigt vier feste Schritte ohne Video-Wörter', liste);
  H.zeile(/Aufnahme/.test(await pg.evaluate(() => document.querySelector('#busy .bk-kick').textContent)), 'F28: Fenster heißt bei Tondateien nicht „Video importieren“');
  // Nach der Schonfrist, unter der Hälfte: Abbrechen wirkt sofort
  s = await st(pg);
  if (s.busy && s.pct < 50) { await pg.evaluate(() => document.getElementById('busycancel').click()); await pg.waitForTimeout(600); s = await st(pg); H.zeile(!s.busy && s.heim && /abgebrochen/.test(s.toast) && s.lib === 0, 'Abbrechen nach der Schonfrist bricht ab und hinterlässt kein Stück', s); }
  else H.zeile(false, 'Abbrechen unter der Hälfte nicht prüfbar, Analyse war zu schnell', s);
  // ---- N30: ab der Hälfte fragt Abbrechen nach ----
  await blatt(pg, 'Probe.wav', 'audio/wav', TON); await pg.evaluate(() => document.getElementById('igo').click());
  const gefragt = await pg.evaluate(() => new Promise(res => { const t0 = Date.now(), iv = setInterval(() => {
    const b = document.getElementById('busy'), p = parseInt(document.getElementById('bkpct').textContent) || 0;
    if (b.style.display !== 'flex' || b.classList.contains('bkok') || Date.now() - t0 > 100000) { clearInterval(iv); res('zu spät, Stand ' + p); return; }
    if (p >= 50) { clearInterval(iv); document.getElementById('busycancel').click(); res(document.getElementById('cdlg').hidden ? 'keine Frage bei ' + p : 'frage'); }
  }, 25); }));
  H.zeile(gefragt === 'frage', 'N30: ab der Hälfte fragt „Abbrechen“ nach', gefragt);
  if (gefragt === 'frage') {
    const zr = await pg.evaluate(() => window.ktBack()); await pg.waitForTimeout(300); s = await st(pg);
    H.zeile(zr === true && !s.frage && !s.heim, 'Zurück schließt nur die Rückfrage, die Analyse läuft weiter oder ist fertig', s);
  }
  await pg.waitForFunction(() => __kt.S.notes.length > 5 && !__kt.S.demo && document.getElementById('busy').style.display !== 'flex', null, { timeout: 120000 }).catch(() => {});
  s = await st(pg); H.zeile(!s.busy && !s.heim && s.lib === 1, 'Import läuft nach „Weiter analysieren“ zu Ende', s);
  // F53: Erfolg „Eigenes Lied“ gleich nach dem Import, noch in der Spielansicht (vorher erst beim nächsten Besuch der Startseite)
  const f53 = await pg.waitForFunction(() => { const e = document.getElementById('erneu'); return !!e && /Eigenes Lied/.test(e.textContent); }, null, { timeout: 6000 }).then(() => true).catch(() => false);
  H.zeile(f53 && await pg.evaluate(() => document.getElementById('empty').style.display === 'none' && /eigen/.test(localStorage.getItem('kt:erfolge') || '')), 'F53: Erfolg „Eigenes Lied“ erscheint gleich nach dem Import', { karte: f53, gemerkt: await pg.evaluate(() => localStorage.getItem('kt:erfolge')) });
  H.zeile(pg.fehler.length === 0, 'keine Skriptfehler (Ton-Import)', pg.fehler.slice(0, 2)); await pg.zu();

  // ---- F16: Video ohne Tonspur (im Browser aufgenommen: Bild aus einer Zeichenfläche, keine Tonspur) ----
  pg = await frisch();
  const stumm = await pg.evaluate(() => new Promise((res, rej) => {
    const c = document.createElement('canvas'); c.width = 160; c.height = 90; const x = c.getContext('2d'); let i = 0;
    const iv = setInterval(() => { x.fillStyle = 'hsl(' + (i++ * 20) + ',70%,40%)'; x.fillRect(0, 0, 160, 90); }, 40);
    const rec = new MediaRecorder(c.captureStream(25), { mimeType: 'video/webm' }), teile = [];
    rec.ondataavailable = e => teile.push(e.data); rec.onerror = e => rej(String(e.error || e));
    rec.onstop = async () => { clearInterval(iv); const b = new Uint8Array(await new Blob(teile).arrayBuffer()); res(Array.from(b)); };
    rec.start(); setTimeout(() => rec.stop(), 2500);
  }));
  await blatt(pg, 'Stummes Video.webm', 'video/webm', Buffer.from(stumm)); await pg.evaluate(() => document.getElementById('igo').click());
  await pg.waitForFunction(() => document.getElementById('busy').classList.contains('bkfail'), null, { timeout: 40000 }).catch(() => {});
  const f16 = await pg.evaluate(() => ({ kopf: document.getElementById('busyh').textContent, text: document.getElementById('busytxt').textContent, schritt: (document.querySelector('#bksteps li.fail') || {}).textContent }));
  H.zeile(/keinen Ton/.test(f16.kopf) && !/beschädigt/.test(f16.text) && /kein Ton/i.test(f16.schritt || ''), 'F16: Video ohne Tonspur bekommt einen eigenen klaren Text', f16);
  H.zeile(await pg.evaluate(() => getComputedStyle(document.getElementById('busyretry')).display === 'none'), 'F16: „Nochmal versuchen“ wird nicht angeboten (brächte nichts)');
  await pg.zu();

  // ---- F16 mit MP4: dasselbe Video ohne Tonspur als MP4 (so kommen Bildschirmaufnahmen ohne Ton vom Handy). Mit ffmpeg erzeugt, liegt nur im Temp-Ordner ----
  {
    const os = require('os'), { spawnSync } = require('child_process'), mp4 = path.join(os.tmpdir(), 'kt-test-stumm.mp4');
    if (!fs.existsSync(mp4) || fs.statSync(mp4).size < 2000) spawnSync('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'lavfi', '-i', 'testsrc=s=320x180:r=25:d=8', '-an', '-c:v', 'libx264', '-pix_fmt', 'yuv420p', '-movflags', '+faststart', mp4]);
    if (!fs.existsSync(mp4)) console.log('ausgelassen: MP4 ohne Tonspur (ffmpeg fehlt)');
    else {
      pg = await frisch();
      await blatt(pg, 'Stummes Video.mp4', 'video/mp4', fs.readFileSync(mp4));
      const kopf = await pg.evaluate(() => document.getElementById('ititle').textContent + ' | ' + document.getElementById('imeta').textContent);
      await pg.evaluate(() => document.getElementById('igo').click());
      await pg.waitForFunction(() => document.getElementById('busy').classList.contains('bkfail'), null, { timeout: 40000 }).catch(() => {});
      const m = await pg.evaluate(() => ({ kopf: document.getElementById('busyh').textContent, text: document.getElementById('busytxt').textContent, schritt: (document.querySelector('#bksteps li.fail') || {}).textContent, nochmal: getComputedStyle(document.getElementById('busyretry')).display !== 'none', lib: JSON.parse(localStorage.getItem('kt:lib') || '[]').length }));
      H.zeile(/keinen Ton/.test(m.kopf) && !/beschädigt/.test(m.text) && /kein Ton/i.test(m.schritt || '') && !m.nochmal && m.lib === 0, 'F16: MP4 ohne Tonspur bekommt denselben klaren Text, nichts bleibt in der Liste', Object.assign({ blatt: kopf }, m));
      H.zeile(/Video importieren/.test(kopf) && /Video/.test(kopf), 'F16: das Import-Blatt nennt die stumme MP4 ein Video (Bild ist da)', kopf);
      await pg.zu();
    }
  }

  // ---- F18: volle Liste. 150 Stücke, das älteste mit Sternen, dann ein 151. ----
  const L = []; for (let i = 0; i < 150; i++) L.push({ id: 'Stück ' + i + '.mp4:' + (1000 + i), name: 'Stück ' + i, file: 'Stück ' + i + '.mp4', size: 1000 + i, type: 'video/mp4', t: 1700000000000 + i * 1000, added: 1700000000000, got: i === 0 ? 7 : 0, tot: 9, saved: false });
  pg = await frisch({ 'kt:lib': JSON.stringify(L), 'kt:prog:Stück 0.mp4:1000': JSON.stringify({ st: { '0R': 3, '0L': 2, '0B': 2 }, n: 3 }), 'kt:song:v7:Stück 0.mp4:1000': JSON.stringify({ n: [{ s: 0, e: 1, p: 60 }] }) });
  await pg.evaluate(() => KTSammlung.oeffnen('ode', 1)); await pg.waitForTimeout(2500);
  let v = await pg.evaluate(() => ({ frage: !document.getElementById('cdlg').hidden, text: document.getElementById('ctext').textContent, lib: JSON.parse(localStorage.getItem('kt:lib')).length, alt: JSON.parse(localStorage.getItem('kt:lib')).some(x => x.id === 'Stück 0.mp4:1000'), sterne: !!localStorage.getItem('kt:prog:Stück 0.mp4:1000'), heim: document.getElementById('empty').style.display !== 'none' }));
  H.zeile(v.frage && /Stück 0/.test(v.text) && /7 Sterne/.test(v.text) && v.lib === 150 && v.alt && v.sterne && v.heim, 'F18: beim 151. Stück fragt die App zuerst und nennt Stück und Sterne', v);
  await pg.evaluate(() => document.getElementById('cno').click()); await pg.waitForTimeout(800);
  v = await pg.evaluate(() => ({ lib: JSON.parse(localStorage.getItem('kt:lib')).length, alt: JSON.parse(localStorage.getItem('kt:lib')).some(x => x.id === 'Stück 0.mp4:1000'), sterne: !!localStorage.getItem('kt:prog:Stück 0.mp4:1000'), noten: !!localStorage.getItem('kt:song:v7:Stück 0.mp4:1000'), heim: document.getElementById('empty').style.display !== 'none' }));
  H.zeile(v.lib === 150 && v.alt && v.sterne && v.noten && v.heim, 'F18: „Behalten“ lässt Liste, Noten und Sterne unberührt, das neue Stück kommt nicht dazu', v);
  await pg.evaluate(() => KTSammlung.oeffnen('ode', 1)); await pg.waitForFunction(() => !document.getElementById('cdlg').hidden, null, { timeout: 8000 }).catch(() => {});
  await pg.evaluate(() => document.getElementById('cyes').click());
  await pg.waitForFunction(() => !__kt.S.demo && __kt.S.notes.length > 5 && document.getElementById('empty').style.display === 'none', null, { timeout: 60000 }).catch(() => {});
  v = await pg.evaluate(() => ({ lib: JSON.parse(localStorage.getItem('kt:lib')).length, alt: JSON.parse(localStorage.getItem('kt:lib')).some(x => x.id === 'Stück 0.mp4:1000'), sterne: !!localStorage.getItem('kt:prog:Stück 0.mp4:1000'), offen: __kt.S.name, toene: __kt.S.notes.length }));
  H.zeile(v.lib === 150 && !v.alt && !v.sterne && v.toene > 5, 'F18: nach „Entfernen“ geht genau das genannte Stück, das neue ist offen', v);
  // ---- Endprüfung 1: Das alte Stück geht erst, wenn das neue mit Noten gespeichert ist. Abbruch, Fehler und Neustart lassen es liegen ----
  {
    const ALT = 'Stück 1.mp4:1001';   // nach dem Lauf oben das am längsten nicht geöffnete
    await pg.evaluate(() => { window.ktBack(); __kt.S.songId = null; }); await pg.evaluate(k => localStorage.setItem('kt:song:v7:' + k, JSON.stringify({ v: 2, n: [[0, 1, 60, 0.7, 'R', 1, 0]] })), ALT);
    await pg.goto(pg.url()); await pg.waitForSelector('#splash', { state: 'detached', timeout: 60000 }); await pg.waitForTimeout(400);
    const lage = () => pg.evaluate(k => { const L = JSON.parse(localStorage.getItem('kt:lib') || '[]'); return { lib: L.length, alt: L.some(x => x.id === k), noten: !!localStorage.getItem('kt:song:v7:' + k), neu: L.some(x => /^Neu\.wav:/.test(x.id)), frage: !document.getElementById('cdlg').hidden, blatt: !document.getElementById('isheet').hidden, busy: document.getElementById('busy').style.display === 'flex' }; }, ALT);
    const wahl = async () => { await pg.setInputFiles('#file2', { name: 'Neu.wav', mimeType: 'audio/wav', buffer: TON }); await pg.waitForFunction(() => !document.getElementById('cdlg').hidden, null, { timeout: 8000 }).catch(() => {}); const f = await lage(); await pg.evaluate(() => document.getElementById('cyes').click()); await pg.waitForFunction(() => !document.getElementById('isheet').hidden, null, { timeout: 8000 }).catch(() => {}); await pg.waitForTimeout(400); return f; };
    let f = await wahl(), w = await lage();
    H.zeile(f.frage && /Stück 1/.test(await pg.evaluate(() => document.getElementById('ctext').textContent)) && w.blatt && w.alt && w.noten && w.lib === 150, 'Endprüfung 1: nach „Entfernen“ ist das alte Stück noch da, solange das neue nicht gespeichert ist', w);
    await pg.evaluate(() => document.getElementById('ino').click()); await pg.waitForTimeout(500); w = await lage();
    H.zeile(!w.blatt && w.alt && w.noten && w.lib === 150 && !w.neu, 'Endprüfung 1: Abbrechen im Import-Fenster lässt das alte Stück samt Noten liegen', w);
    f = await wahl();
    H.zeile(f.frage, 'Endprüfung 1: nach dem Abbrechen fragt die App beim nächsten Versuch wieder', f);
    await pg.evaluate(() => document.getElementById('igo').click()); await pg.waitForTimeout(1500);
    const lief = (await lage()).busy; await pg.evaluate(() => { const y = document.getElementById('busycancel'); y.click(); const c = document.getElementById('cdlg'); if (!c.hidden) document.getElementById('cyes').click(); }); await pg.waitForTimeout(700); w = await lage();
    H.zeile(lief && !w.busy && w.alt && w.noten && w.lib === 150 && !w.neu, 'Endprüfung 1: abgebrochene Analyse lässt das alte Stück liegen, kein halbes neues', w);
    f = await wahl(); await pg.evaluate(() => document.getElementById('igo').click()); await pg.waitForTimeout(1500);
    const mitten = await lage();
    await pg.goto(pg.url()); await pg.waitForSelector('#splash', { state: 'detached', timeout: 60000 }); await pg.waitForTimeout(600); w = await lage();
    H.zeile(mitten.busy && mitten.alt && w.alt && w.noten && w.lib === 150 && !w.neu, 'Endprüfung 1: Neustart mitten im Import lässt das alte Stück liegen', { mitten, danach: w });
    f = await wahl(); await pg.evaluate(() => document.getElementById('igo').click());
    await pg.waitForFunction(() => __kt.S.notes.length > 5 && !__kt.S.demo && document.getElementById('busy').style.display !== 'flex', null, { timeout: 150000 }).catch(() => {});
    w = await lage(); const neuNoten = await pg.evaluate(() => { const L = JSON.parse(localStorage.getItem('kt:lib') || '[]'), x = L.filter(q => /^Neu\.wav:/.test(q.id))[0]; try { return x ? JSON.parse(localStorage.getItem('kt:song:v7:' + x.id)).n.length : -1; } catch (e) { return -2; } });
    H.zeile(f.frage && !w.alt && !w.noten && w.neu && neuNoten > 5 && w.lib === 150, 'Endprüfung 1: erst mit gespeicherten Noten des neuen Stücks geht das alte', Object.assign({ neuNoten }, w));
  }
  H.zeile(pg.fehler.length === 0, 'keine Skriptfehler (volle Liste)', pg.fehler.slice(0, 2)); await pg.zu();

  // ---- Prüfung 2, W3: volle Liste UND voller Speicher. Das Ja zu „Entfernen“ muss wirken, und geht es nicht, bleibt das alte Stück ganz ----
  // Fall „passt“: das alte Stück hat große Noten, sein Platz reicht für das neue. Fall „passt nicht“: das alte ist winzig, auch ohne es ist kein Platz.
  // 27.12. (Runde 6): „kein Eintrag“ = nicht einmal der Listeneintrag des neuen Stücks passt (der im Dialog vergebene Name muss trotzdem bleiben).
  // „Platz schaffen“ = Tausch scheitert, die App sagt, dass das Stück nur bis zum Schließen da ist, der Knopf führt zur Liederliste, nach dem Löschen wird es gespeichert.
  for (const fall of ['passt', 'passt nicht', 'kein Eintrag', 'Platz schaffen']) {
    pg = await frisch();
    await pg.evaluate(gross => { const L = []; for (let i = 0; i < 150; i++) L.push({ id: 'S' + i + '.mp4:' + (1000 + i), name: 'Stück ' + i, file: 'S' + i + '.mp4', size: 1000 + i, type: 'video/mp4', t: 1700000000000 + i * 1000, added: 1, got: i ? 0 : 7, tot: 9, saved: false }); localStorage.setItem('kt:lib', JSON.stringify(L));
      const note = n => JSON.stringify({ v: 2, n: Array.from({ length: n }, (_, i) => [i * 0.25, i * 0.25 + 0.2, 60 + i % 12, 0.71, 'R', 1, 0]) }); for (let i = 0; i < 150; i++) localStorage.setItem('kt:song:v7:S' + i + '.mp4:' + (1000 + i), note(gross));
      localStorage.setItem('kt:prog:S0.mp4:1000', JSON.stringify({ st: { '0R': 3, '0L': 2, '0B': 2 }, n: 3 })); }, fall === 'passt' || fall === 'kein Eintrag' ? 900 : 3);
    await pg.goto(pg.url()); await pg.waitForSelector('#splash', { state: 'detached', timeout: 60000 }); await pg.waitForTimeout(1500);
    // Speicher füllen, dann rund 1500 Zeichen frei lassen: der Listeneintrag des neuen Stücks passt, seine Noten nicht
    const altNoten = await pg.evaluate(eng => { let s = 'x'.repeat(1e6), k = 0; while (s.length > 8) { try { localStorage.setItem('fuell' + k, s); k++; } catch (e) { s = s.slice(0, s.length >> 1); } } const w = localStorage.getItem('fuell0'); if (!eng) localStorage.setItem('fuell0', w.slice(0, w.length - 1500)); return localStorage.getItem('kt:song:v7:S0.mp4:1000'); }, fall === 'kein Eintrag');
    const lage = () => pg.evaluate(() => { const L = JSON.parse(localStorage.getItem('kt:lib')), x = L.find(q => /^Neu/.test(q.id)); let n = -1; try { n = x ? JSON.parse(localStorage.getItem('kt:song:v7:' + x.id) || '{"n":[]}').n.length : -1; } catch (e) { n = -2; } return { lib: L.length, alt: L.some(q => q.id === 'S0.mp4:1000'), altNoten: localStorage.getItem('kt:song:v7:S0.mp4:1000'), altSterne: !!localStorage.getItem('kt:prog:S0.mp4:1000'), neu: !!x, neuNoten: n, lose: Object.keys(localStorage).filter(k => /^kt:song:v7:Neu/.test(k)).length, ohneNoten: L.filter(q => !localStorage.getItem('kt:song:v7:' + q.id)).length }; });
    await pg.setInputFiles('#file2', { name: 'Neu.wav', mimeType: 'audio/wav', buffer: TON }); await pg.waitForFunction(() => !document.getElementById('cdlg').hidden, null, { timeout: 8000 }).catch(() => {});
    const frage = await pg.evaluate(() => document.getElementById('cdlg').hidden ? '' : document.getElementById('ctext').textContent);
    await pg.evaluate(() => document.getElementById('cyes').click()); await pg.waitForFunction(() => !document.getElementById('isheet').hidden, null, { timeout: 8000 }).catch(() => {}); await pg.waitForTimeout(500);
    if (fall === 'kein Eintrag' || fall === 'Platz schaffen') await pg.evaluate(() => { document.getElementById('iname').value = 'Mein Walzer'; });
    await pg.evaluate(() => { window.__T = []; new MutationObserver(() => { const t = document.getElementById('toast').textContent; if (t !== __T[__T.length - 1]) __T.push(t); }).observe(document.getElementById('toast'), { childList: true, subtree: true, characterData: true }); document.getElementById('igo').click(); });
    await pg.waitForFunction(() => __kt.S.notes.length > 5 && !__kt.S.demo && document.getElementById('busy').style.display !== 'flex', null, { timeout: 200000 }).catch(() => {}); await pg.waitForTimeout(1500);
    const n = await lage(), meld = await pg.evaluate(() => __T), offen = await pg.evaluate(() => __kt.S.notes.length);
    const nameIn = () => pg.evaluate(() => { const x = JSON.parse(localStorage.getItem('kt:lib')).find(q => /^Neu/.test(q.id)); return { liste: x ? x.name : null, kopf: document.getElementById('fname').title }; });
    if (fall === 'kein Eintrag') {
      const nm = await nameIn();
      H.zeile(/Stück 0/.test(frage) && n.lib === 150 && !n.alt && n.neu && n.neuNoten > 5 && n.ohneNoten === 0, 'R6 W3 (nicht einmal der Listeneintrag passt): der Tausch wirkt, das neue Stück steht mit Noten da, 150 Einträge', Object.assign({}, n, { altNoten: n.altNoten && n.altNoten.length, meld }));
      H.zeile(nm.liste === 'Mein Walzer' && nm.kopf === 'Mein Walzer', 'R6 W3 (nicht einmal der Listeneintrag passt): der im Dialog vergebene Name bleibt in Liste und Kopfzeile', nm);
      H.zeile(!meld.some(t => /Neues wird nicht gespeichert/.test(t)), 'R6 W3 (nicht einmal der Listeneintrag passt): keine Meldung „Speicher voll“, obwohl am Ende alles gespeichert ist', meld);
      H.zeile(pg.fehler.length === 0, 'keine Skriptfehler (W3 ' + fall + ')', pg.fehler.slice(0, 2)); await pg.zu(); continue;
    }
    if (fall === 'Platz schaffen') {
      const kn = await pg.evaluate(() => { const b = document.querySelector('#toast button'); return { text: b ? b.textContent : '', da: document.getElementById('toast').style.display !== 'none' }; });
      H.zeile(meld.some(t => /Das neue Stück bleibt nur, bis du die App schließt oder ein anderes Stück öffnest\./.test(t)) && kn.text === 'Platz schaffen', 'R6 W3 (Tausch gescheitert): die App sagt, dass das Stück nur bis zum Schließen da ist, mit dem Knopf „Platz schaffen“', { meld, kn });
      H.zeile(!n.neu && n.lose === 0 && offen > 5, 'R6 W3 (Tausch gescheitert): das Stück ist offen und spielbar, nichts liegt lose im Speicher', Object.assign({}, n, { altNoten: 0, offen }));
      /* ein späterer Speicherversuch zeigt dieselbe klare Meldung statt der allgemeinen */
      const spaet = await pg.evaluate(async () => { __T.length = 0; await new Promise(r => setTimeout(r, 50)); const el = document.getElementById('toast'); el.style.display = 'none'; el.textContent = ''; return 1; });
      await pg.evaluate(() => { if (!document.querySelector('#toast button')) { const jetzt = Date.now; Date.now = () => jetzt() + 30000; try { __ktImp.saveSong(); } finally { Date.now = jetzt; } } }); await pg.waitForTimeout(300);
      const m2 = await pg.evaluate(() => ({ t: document.getElementById('toast').textContent, lose: Object.keys(localStorage).filter(k => /^kt:song:v7:Neu/.test(k)).length }));
      H.zeile(/Dieses Stück bleibt nur, bis du die App schließt/.test(m2.t) && /Platz schaffen/.test(m2.t) && !/Neues wird nicht gespeichert/.test(m2.t) && m2.lose === 0, 'R6 W3 (Tausch gescheitert): ein späterer Speicherversuch sagt dasselbe, keine losen Noten', m2);
      await pg.evaluate(() => document.querySelector('#toast button').click()); await pg.waitForTimeout(900);
      const li = await pg.evaluate(() => ({ heim: document.body.classList.contains('home-on'), zeilen: document.querySelectorAll('.srow').length, sicht: [...document.querySelectorAll('.srow')].some(x => x.offsetParent !== null) }));
      H.zeile(li.heim && li.zeilen >= 100 && li.sicht, 'R6 W3: „Platz schaffen“ führt zur Liederliste', li);
      /* dort ein Stück löschen und Platz freigeben: die App speichert das offene Stück sofort nach, mit seinem Namen */
      await pg.evaluate(() => { Object.keys(localStorage).filter(k => /^fuell/.test(k)).slice(0, 1).forEach(k => localStorage.removeItem(k)); __ktImp.libRemove('S7.mp4:1007'); }); await pg.waitForTimeout(1200);
      const n2 = await lage(), nm2 = await nameIn(), t2 = await pg.evaluate(() => document.getElementById('toast').textContent);
      H.zeile(n2.lib === 150 && n2.neu && n2.neuNoten > 5 && n2.ohneNoten === 0 && nm2.liste === 'Mein Walzer' && /„Mein Walzer“ ist gespeichert/.test(t2), 'R6 W3: nach dem Löschen eines Stücks ist das offene gespeichert, mit dem vergebenen Namen', Object.assign({}, n2, { altNoten: 0, name: nm2, toast: t2 }));
      await pg.goto(pg.url()); await pg.waitForSelector('#splash', { state: 'detached', timeout: 60000 }); await pg.waitForTimeout(1500); const r2 = await lage();
      H.zeile(r2.lib === 150 && r2.neu && r2.neuNoten > 5 && r2.ohneNoten === 0, 'R6 W3: nach dem Neustart ist es noch da, kein Eintrag ohne Noten', Object.assign({}, r2, { altNoten: 0 }));
      H.zeile(pg.fehler.length === 0, 'keine Skriptfehler (W3 ' + fall + ')', pg.fehler.slice(0, 2)); await pg.zu(); continue;
    }
    await pg.goto(pg.url()); await pg.waitForSelector('#splash', { state: 'detached', timeout: 60000 }); await pg.waitForTimeout(1500); const r = await lage();
    if (fall === 'passt') {
      H.zeile(/Stück 0/.test(frage) && n.lib === 150 && !n.alt && n.altNoten === null && n.neu && n.neuNoten > 5 && n.ohneNoten === 0, 'W3 (Speicher voll, Platz reicht): das Ja wirkt, das alte Stück geht, das neue steht mit Noten da, 150 Einträge', Object.assign({}, n, { altNoten: n.altNoten && n.altNoten.length, meld }));
      H.zeile(r.lib === 150 && !r.alt && r.neu && r.neuNoten > 5 && r.ohneNoten === 0, 'W3 (Platz reicht): nach dem Neustart unverändert, kein Eintrag ohne Noten', Object.assign({}, r, { altNoten: r.altNoten && r.altNoten.length }));
    } else {
      H.zeile(/Stück 0/.test(frage) && n.lib === 150 && n.alt && n.altNoten === altNoten && n.altSterne && !n.neu && n.lose === 0 && n.ohneNoten === 0 && offen > 5, 'W3 (Speicher voll, Platz reicht nicht): das alte Stück bleibt ganz mit Noten und Sternen, das neue steht nicht ohne Noten in der Liste, nie 151', Object.assign({}, n, { altNoten: n.altNoten && n.altNoten.length, offen }));
      H.zeile(meld.some(t => /Der Speicher ist voll\. „Stück 0“ bleibt deshalb in deiner Liste\./.test(t)), 'W3 (Platz reicht nicht): die App sagt ehrlich, was bleibt und was nicht gespeichert ist', meld);
      H.zeile(r.lib === 150 && r.alt && r.altNoten === altNoten && !r.neu && r.ohneNoten === 0, 'W3 (Platz reicht nicht): nach dem Neustart unverändert', Object.assign({}, r, { altNoten: r.altNoten && r.altNoten.length }));
    }
    H.zeile(pg.fehler.length === 0, 'keine Skriptfehler (W3 ' + fall + ')', pg.fehler.slice(0, 2)); await pg.zu();
  }
  // ---- Prüfung 2, K6: Sicherung mit mehr als 150 Einträgen sagt beim Zurückholen ehrlich, was wegfiel ----
  pg = await frisch();
  const k6 = await pg.evaluate(() => { const lieder = [], daten = {}; for (let i = 0; i < 160; i++) { const id = 'B' + i + '.mp4:' + (2000 + i); lieder.push({ id, name: 'Lied ' + i, file: 'B' + i + '.mp4', size: 2000 + i, type: 'video/mp4', t: 1700000000000 + i * 1000, added: 1700000000000, got: 0, tot: 9, saved: false }); daten['kt:song:v7:' + id] = JSON.stringify({ v: 2, n: [[0, 1, 60, 0.7, 'R', 1, 0], [1, 2, 62, 0.7, 'R', 1, 0]] }); }
    const r = KTSicherung.einspielen({ art: 'klavier-trainer-sicherung', v: 1, lieder, daten, tage: {} }); return { r, lib: JSON.parse(localStorage.getItem('kt:lib') || '[]').length }; });
  H.zeile(k6.r.neu === 150 && k6.r.aus === 10 && k6.lib === 150, 'K6: Sicherung mit 160 Liedern holt 150 zurück und meldet die 10, die fehlen', k6);
  await pg.zu();

  // ---- N14, N31, F21: die Karte „Dein Stück ist bereit“ wirklich sehen (kt:test:bkcard) ----
  pg = await frisch({ 'kt:test:bkcard': '1' });
  await blatt(pg, 'Probe.wav', 'audio/wav', TON); await pg.evaluate(() => document.getElementById('igo').click());
  const karte = await pg.waitForFunction(() => document.getElementById('busy').classList.contains('bkok') && document.getElementById('bkgo'), null, { timeout: 120000 }).then(() => true, () => false);
  H.zeile(karte, 'Karte „Dein Stück ist bereit“ erscheint mit kt:test:bkcard');
  if (karte) {
    const k = await pg.evaluate(() => ({ kn: [...document.querySelectorAll('#bkdone button')].map(b => b.textContent.trim()), warum: !!document.querySelector('#bkdone .bkd-why'), unten: document.getElementById('bkfix').getBoundingClientRect().bottom, h: innerHeight }));
    H.zeile(k.kn[0] === 'Erst anhören' && k.kn[1] === 'Teil 1 üben' && k.kn.length === 3, 'N14: zwei Knöpfe „Erst anhören“ und „Teil 1 üben“', k.kn);
    H.zeile(!k.warum, 'N31: bei einer Tondatei steht kein Satz über das Bild');
    H.zeile(k.unten <= k.h, 'Karte passt bei 384 x 782 ganz ins Bild', k);
    await pg.evaluate(() => document.getElementById('bkgo').click()); await pg.waitForTimeout(1200);
    H.zeile(await pg.evaluate(() => !document.getElementById('v').paused && document.getElementById('busy').style.display !== 'flex'), 'N14: „Erst anhören“ spielt das Stück ab');
    H.zeile(await pg.evaluate(() => { try { return JSON.parse(localStorage.getItem('kt:ach') || localStorage.getItem('kt:erfolge') || '[]'); } catch (e) { return null; } }) !== null, 'Erfolge lesbar');
    // zweite Runde: „Teil 1 üben“ öffnet das Übungsblatt
    await pg.evaluate(() => { document.getElementById('v').pause(); document.getElementById('setbtn').click(); }); await pg.waitForTimeout(200);
    await pg.evaluate(() => { document.querySelector('#sheet .snav[data-go="stueck"]').click(); }); await pg.waitForTimeout(200);
    await pg.evaluate(() => document.getElementById('reanalyze').click());
    const k2 = await pg.waitForFunction(() => document.getElementById('busy').classList.contains('bkok') && document.getElementById('bkprac'), null, { timeout: 120000 }).then(() => true, () => false);
    if (k2) { await pg.evaluate(() => document.getElementById('bkprac').click()); await pg.waitForTimeout(800); H.zeile(await pg.evaluate(() => getComputedStyle(document.getElementById('psheet')).display !== 'none' && document.getElementById('busy').style.display !== 'flex'), 'N14: „Teil 1 üben“ öffnet die Übung'); }
    else H.zeile(false, 'Karte nach „Neu analysieren“ nicht erschienen');
  }
  H.zeile(pg.fehler.length === 0, 'keine Skriptfehler (Karte)', pg.fehler.slice(0, 2)); await pg.zu();
  await A.ende();
})();
