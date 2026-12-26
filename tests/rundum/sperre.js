// Hintergrund-Sperre (T41): Solange ein Blatt, ein Dialog oder die Analyse offen ist, sind Spielansicht, Startseite und Leiste unten gesperrt (inert).
// Geprüft wird mit ECHTEN Tipps (ein Klick per Skript geht auch durch eine Sperre): jedes Blatt öffnen, darin etwas bedienen, schließen.
// Danach darf nichts mehr gesperrt sein, und der Hintergrund muss auf den nächsten Tipp reagieren. Auch übereinander und bei laufendem Stück.
// node tests/rundum/sperre.js      (startet Server und Browser selbst, gut 1 Minute)
const H = require('./hilf.js'), fs = require('fs'), path = require('path');
(async () => {
  const A = await H.auf(), pg = await A.neu({ 'kt:bsp:tipps': '1', 'kt:bsp:ende': '1', 'kt:test:bkcard': '1' });
  await pg.start('?abo=vorschau');
  const ev = (f, a) => pg.evaluate(f, a), warte = ms => pg.waitForTimeout(ms);
  // echter Finger-Tipp in die Mitte des Elements. Antwort: true, 'fehlt' oder 'verdeckt' (dort liegt etwas anderes oder das Ziel ist gesperrt)
  const daneben = [];   // Tipps, die ihr Ziel nicht trafen (steht bei einem roten Fall dabei)
  const tipp = async (sel, nach) => {
    // Reiterwechsel laufen als Überblendung (View Transition, html.vt). Solange sie läuft, nimmt die Seite keinen Tipp an, in der Software-Grafik dauert das bis zu 1 s
    await pg.waitForFunction(() => !document.documentElement.classList.contains('vt'), null, { timeout: 5000 }).catch(() => {});
    let r = null;
    for (let i = 0; i < 8; i++) {   // warten, bis das Ziel steht (Blätter fahren herein) und oben liegt
      r = await ev(s => { const e = [...document.querySelectorAll(s)].find(q => q.getBoundingClientRect().width > 1); if (!e) return null; let b = e.getBoundingClientRect(); if (b.top < 0 || b.bottom > innerHeight) { e.scrollIntoView({ block: 'center', behavior: 'instant' }); b = e.getBoundingClientRect(); } const x = b.left + b.width / 2, y = b.top + b.height / 2, t = document.elementFromPoint(x, y); return { x, y, trifft: !!t && (t === e || e.contains(t) || t.contains(e)), dort: t ? (t.id || String(t.className && t.className.baseVal !== undefined ? t.tagName : t.className) || t.tagName) : null, inert: [...document.querySelectorAll('[inert]')].map(q => q.id).join('+') }; }, sel);
      if (r && r.trifft) break; await warte(250);
    }
    if (!r) { daneben.push(sel + ' fehlt'); return 'fehlt'; }
    if (!r.trifft) daneben.push(sel + ' verdeckt von ' + r.dort + (r.inert ? ', gesperrt: ' + r.inert : ''));
    await pg.touchscreen.tap(r.x, r.y); await warte(nach || 450); return r.trifft ? true : 'verdeckt';
  };
  const obenTipp = async () => { await pg.touchscreen.tap(192, 12); await warte(450); };   // freier Streifen über einem Blatt von unten
  const zurueck = async () => { await ev(() => window.ktBack()); await warte(500); };
  const daheim = () => ev(() => document.getElementById('empty').style.display !== 'none');
  // nichts offen, nichts gesperrt, und der Hintergrund reagiert auf einen echten Tipp
  const frei = async () => {
    const s = await H.sperre(pg); let reagiert;
    if (await daheim()) { await tipp('#bnav button[data-v="lib"]'); const a = await ev(() => !document.getElementById('v-lib').hidden); await tipp('#bnav button[data-v="home"]'); reagiert = a && await ev(() => document.getElementById('v-lib').hidden); }
    else { const p0 = await ev(() => document.getElementById('v').paused); await tipp('#play', 600); const p1 = await ev(() => document.getElementById('v').paused); if (p1 !== p0) await tipp('#play', 400); reagiert = p0 !== p1; }
    return { ok: s.ok && !s.offen.length && !s.inert.length && reagiert === true, sperre: s, reagiert };
  };
  // fall: auf() öffnet, drin() bedient etwas im Blatt und liefert true, zu() schließt. Zwischen jedem Schritt wird die Sperre gemessen.
  const fall = async (name, auf, drin, zu) => {
    try {
      await auf(); await warte(500); const s1 = await H.sperre(pg), b = drin ? await drin() : true;
      await zu(); await warte(500); const f = await frei(), ok = s1.ok && s1.offen.length > 0 && b === true && f.ok;
      H.zeile(ok, 'Sperre: ' + name, ok ? s1.offen.join('+') + ' auf, bedient, zu, Hintergrund reagiert' : { offen: s1, bedient: b, danach: f, daneben: daneben.slice() });
    } catch (e) { H.zeile(false, 'Sperre: ' + name, String(e).slice(0, 200) + ' ' + daneben.join(' | ')); }
    daneben.length = 0;
    for (let i = 0; i < 8 && (await H.sperre(pg)).offen.length; i++) await zurueck();   // aufräumen für den nächsten Fall
  };
  const heim = async () => { for (let i = 0; i < 12 && !(await daheim() && !(await H.sperre(pg)).offen.length && await ev(() => document.getElementById('v-lib').hidden && document.getElementById('v-prog').hidden)); i++) await zurueck(); };
  const stueck = async () => { await ev(() => KTSammlung.oeffnen('ode', 1)); await pg.waitForFunction(() => !__kt.S.demo && __kt.S.notes.length > 5 && document.getElementById('empty').style.display === 'none' && document.getElementById('busy').style.display !== 'flex', null, { timeout: 60000 }); await warte(600); };
  const an = sel => ev(s => document.querySelector(s).classList.contains('on'), sel);
  const schalter = async sel => { const a = await an(sel), t = await tipp(sel); const b = await an(sel); if (b !== a) await tipp(sel); return t === true && a !== b ? true : { tipp: t, vorher: a, nachher: b }; };
  // 30 s Töne als WAV, damit die Analyse wirklich läuft
  const wav = sek => { const sr = 22050, n = sr * sek, b = Buffer.alloc(44 + n * 2), T = [60, 62, 64, 65, 67, 69, 71, 72, 71, 69, 67, 65, 64, 62]; b.write('RIFF', 0); b.writeUInt32LE(36 + n * 2, 4); b.write('WAVEfmt ', 8); b.writeUInt32LE(16, 16); b.writeUInt16LE(1, 20); b.writeUInt16LE(1, 22); b.writeUInt32LE(sr, 24); b.writeUInt32LE(sr * 2, 28); b.writeUInt16LE(2, 32); b.writeUInt16LE(16, 34); b.write('data', 36); b.writeUInt32LE(n * 2, 40); for (let i = 0; i < n; i++) { const t = i / sr, k = Math.floor(t / 0.5), u = t - k * 0.5, f = 440 * Math.pow(2, (T[k % T.length] - 69) / 12), a = Math.exp(-3 * u) * Math.min(1, u * 200); b.writeInt16LE(Math.round(9000 * a * (Math.sin(2 * Math.PI * f * t) + 0.4 * Math.sin(4 * Math.PI * f * t))), 44 + i * 2); } return b; };
  const datei = async (name, mime, buf) => { await pg.setInputFiles('#file2', { name, mimeType: mime, buffer: buf }); await pg.waitForFunction(() => !document.getElementById('isheet').hidden, null, { timeout: 8000 }); await warte(450); };

  H.zeile((await frei()).ok, 'Sperre: frisch gestartet ist nichts gesperrt', await H.sperre(pg));

  // ---- Startseite ----
  await fall('Einstellungen von der Startseite, Schalter und Unterseite', () => tipp('#hset'), async () => { const a = await schalter('#tNames'); await tipp('#sheet .snav[data-go="anz"]'); const b = await schalter('#tCam'); await tipp('#sclose'); return a === true && b === true ? true : { a, b }; }, () => tipp('#sclose'));
  await fall('Einführung aus den Einstellungen (Blatt über Blatt)', async () => { await tipp('#hset'); await tipp('#sheet .snav[data-go="diag"]'); await tipp('#onbagain'); }, async () => (await H.sperre(pg)).offen.includes('onb') || 'Einführung nicht offen', async () => { for (let i = 0; i < 8 && await ev(() => !document.getElementById('onb').hidden); i++) await zurueck(); await zurueck(); await zurueck(); });
  await fall('Abo-Blatt über den Einstellungen', async () => { await tipp('#hset'); await tipp('#sheet .snav[data-go="about"]'); await tipp('#abobtn'); }, async () => (await H.sperre(pg)).offen.includes('asheet') || 'Abo-Blatt nicht offen', async () => { await tipp('#ano'); await tipp('#sclose'); await tipp('#sclose'); });
  await fall('Import-Blatt, Abbrechen', () => datei('Mein Lied.wav', 'audio/wav', wav(30)), async () => { await tipp('#iname'); return await ev(() => document.activeElement && document.activeElement.id === 'iname') || 'Namensfeld nimmt den Tipp nicht'; }, () => tipp('#ino'));
  await fall('Import-Blatt, Tipp daneben schließt', () => datei('Mein Lied.wav', 'audio/wav', wav(30)), null, obenTipp);
  await fall('Analyse, früh abgebrochen', async () => { await datei('Mein Lied.wav', 'audio/wav', wav(30)); await tipp('#igo'); await warte(900); }, null, () => tipp('#busycancel'));
  await fall('Rückfrage über der Analyse, dann weiter bis zur Karte, „Erst anhören“', async () => { await datei('Mein Lied.wav', 'audio/wav', wav(30)); await tipp('#igo'); await warte(900); await ev(() => { __kt.bk.p = 0.6; }); await tipp('#busycancel'); },
    async () => { const s = await H.sperre(pg); if (!s.offen.includes('cdlg') || !s.offen.includes('busy')) return { erwartet: 'Rückfrage über Analyse', s }; await tipp('#cno'); const s2 = await H.sperre(pg); return s2.ok && s2.offen.join() === 'busy' || { nachWeiter: s2 }; },
    async () => { await pg.waitForFunction(() => document.getElementById('busy').classList.contains('bkok'), null, { timeout: 240000 }); await warte(300); await tipp('#bkgo', 900); await ev(() => document.getElementById('v').pause()); });
  await heim();
  await fall('Import scheitert (kaputte Datei), „Zur Startseite“', async () => { await datei('kaputt.mp4', 'video/mp4', Buffer.from('das ist kein video, nur text '.repeat(40))); await tipp('#igo'); await pg.waitForFunction(() => document.getElementById('busy').classList.contains('bkfail'), null, { timeout: 30000 }); }, null, () => tipp('#busyclose'));
  await fall('Import scheitert, Zurück-Taste', async () => { await datei('kaputt.mp4', 'video/mp4', Buffer.from('das ist kein video, nur text '.repeat(40))); await tipp('#igo'); await pg.waitForFunction(() => document.getElementById('busy').classList.contains('bkfail'), null, { timeout: 30000 }); }, null, zurueck);
  // ---- Lieder ----
  await stueck(); await heim();   // damit unter „Meine“ sicher ein Stück steht, auch wenn der Import oben einmal nicht fertig wird
  const sammlung = async () => { await tipp('#bnav button[data-v="lib"]'); await ev(() => { const t = [...document.querySelectorAll('#smseg button')].find(b => /Sammlung/.test(b.textContent)); if (t) t.click(); }); await warte(300); };
  const meine = async () => { await tipp('#bnav button[data-v="lib"]'); await ev(() => { const t = [...document.querySelectorAll('#smseg button')].find(b => /Meine/.test(b.textContent)); if (t) t.click(); }); await warte(300); };
  await fall('Stufenblatt in der Sammlung, Tipp daneben', async () => { await sammlung(); await tipp('#smbox .sm-k[data-s]'); }, null, obenTipp);
  await heim();
  await fall('Stück-Menü, Name antippen, Tipp daneben', async () => { await meine(); await tipp('#v-lib .more,#v-lib [aria-label*="Mehr"],#v-lib .lm'); }, async () => { await tipp('.smenu input[type=text]'); return await ev(() => !!document.activeElement && !!document.activeElement.closest('.smenu')) || 'Namensfeld nimmt den Tipp nicht'; }, async () => { await ev(() => document.activeElement && document.activeElement.blur()); await obenTipp(); });
  await heim();
  await fall('Rückfrage beim Löschen, Abbrechen', async () => { await meine(); await tipp('#v-lib .more,#v-lib [aria-label*="Mehr"],#v-lib .lm'); await tipp('.smenu .dl'); }, async () => (await H.sperre(pg)).offen.join() === 'cdlg' || 'nur die Rückfrage sollte offen sein', () => tipp('#cno'));
  await heim();
  // ---- Spielansicht ----
  await stueck();
  await fall('Einstellungen im Spiel', () => tipp('#setbtn'), () => schalter('#tNames'), () => tipp('#sclose'));
  await fall('Aufnahme-Blatt über den Einstellungen', async () => { await tipp('#setbtn'); await tipp('#sheet .snav[data-go="stueck"]'); await tipp('#xopen'); }, async () => (await H.sperre(pg)).offen.includes('xsheet') || 'Aufnahme-Blatt nicht offen', async () => { for (let i = 0; i < 4 && (await H.sperre(pg)).offen.length; i++) await zurueck(); });
  await fall('Übungsblatt, Schalter, Tipp daneben', () => tipp('#pracbtn'), () => schalter('#pmetro'), obenTipp);
  await fall('Stufenblatt im Spiel', () => tipp('#stufebtn'), null, obenTipp);
  await fall('Meldung mit Knopf über einem Blatt', async () => { await tipp('#setbtn'); await ev(() => { window.__m = 0; const t = document.getElementById('toast'); t.textContent = 'Probe '; const b = document.createElement('button'); b.textContent = 'OK'; b.onclick = () => { window.__m = 1; t.style.display = 'none'; }; t.appendChild(b); t.style.display = 'block'; }); }, async () => { const t = await tipp('#toast button'); return t === true && await ev(() => window.__m === 1) || { tipp: t }; }, () => tipp('#sclose'));
  // läuft das Stück, während ein Blatt aufgeht, bleibt nach dem Schließen alles bedienbar
  await fall('Einstellungen bei laufendem Stück', async () => { await tipp('#play', 700); await tipp('#setbtn'); }, () => schalter('#tHands'), async () => { await tipp('#sclose'); await ev(() => document.getElementById('v').pause()); });
  await fall('Übungsblatt bei laufendem Stück', async () => { await tipp('#play', 700); await tipp('#pracbtn'); }, null, async () => { await obenTipp(); await ev(() => document.getElementById('v').pause()); });
  // laufende Übung (Ansehen, ohne Mikrofon): Blatt auf, Übung startet, Blatt ist zu, Spiel bedienbar. Dann Zurück: Übung endet, Blatt wieder da.
  await fall('Übung starten und mit Zurück beenden', async () => { await tipp('#pracbtn'); await ev(() => { const b = [...document.querySelectorAll('#pmodes button')].find(x => /Ansehen/.test(x.textContent)); if (b) b.click(); }); await warte(200); },
    async () => { await tipp('#pgo', 1500); const s = await H.sperre(pg); if (s.offen.length || s.inert.length) return { nachStart: s }; await zurueck(); const s2 = await H.sperre(pg); return s2.ok && s2.offen.join() === 'psheet' || { nachZurueck: s2 }; }, obenTipp);
  await fall('Karte „Mikrofon gesperrt“', async () => { await ev(() => { const el = document.createElement('div'); el.className = 'bsheet micdeny'; el.innerHTML = '<div class="p"><button class="ghost mdno" type="button">Erstmal ansehen</button></div>'; el.querySelector('.mdno').onclick = () => el.remove(); document.body.appendChild(el); }); }, null, () => tipp('.micdeny .mdno'));
  // ---- Endprüfung 8: eine gemeinsame Liste (app.js BLAETTER). Rechtsseite, Ergebnis und Bericht sperren jetzt auch, Zurück schließt jede Karte und gibt frei ----
  await heim();
  const karte = async (name, auf, kennung) => {
    await auf(); await warte(800); const s = await H.sperre(pg), ruhig = await ev(() => __kt.blaetter.some(b => b.id ? (() => { const e = document.getElementById(b.id); return !!e && !e.hidden && getComputedStyle(e).display !== 'none'; })() : !!document.querySelector(b.q)));
    const zr = await ev(() => window.ktBack()); await warte(500); const n = await H.sperre(pg);
    H.zeile(s.ok && s.offen.includes(kennung) && s.inert.length === 3 && ruhig && zr === true && !n.offen.includes(kennung) && n.ok && n.inert.length === 0, 'Sperre: ' + name + ' sperrt den Hintergrund, Zurück schließt und gibt ihn frei', { offen: s, danach: n, zr });
  };
  await karte('Rechtsseite', () => ev(() => { ['lizenzen', 'datenschutz', 'impressum'].some(x => KTRecht.zeige(x)); }), 'rsheet');
  await karte('Ergebnis einer Übung', () => ev(() => { document.getElementById('resc').style.display = 'flex'; }), 'resc');
  await karte('Bericht', () => ev(() => { document.getElementById('perftxt').textContent = 'Probe'; document.getElementById('perfres').style.display = 'block'; }), 'perfres');
  await karte('Hilfekarte „Ich höre nichts“', () => ev(() => { __kt.hhZeigen('stelle'); clearInterval(__kt.hh.iv); }), 'hoerk');   // ohne laufende Übung schlösse sich die Karte sofort wieder (hhLauf), deshalb hier ohne ihre Uhr
  await karte('Schritt vor der Mikrofon-Frage', () => ev(() => { const el = document.createElement('div'); el.className = 'bsheet micdeny mikvor'; el.innerHTML = '<div class="p"><button class="ghost mdno" type="button">Später</button></div>'; el.ktZu = () => el.remove(); document.body.appendChild(el); }), 'micdeny');
  await karte('Abschlussseite der Lektionen', () => ev(() => KTLektion.abschluss()), 'lkende');
  await heim();
  // per Stil versteckter Dialog sperrt nichts (so blenden einige Prüfskripte Dialoge aus). Vorher zählte nur das Attribut hidden
  await ev(() => { const o = document.getElementById('cdlg'); o.hidden = false; o.style.display = 'none'; }); await warte(300);
  H.zeile((await frei()).ok, 'Sperre: ein nur per Stil versteckter Dialog sperrt nichts', await H.sperre(pg)); await ev(() => { const o = document.getElementById('cdlg'); o.hidden = true; o.style.display = ''; });
  // Sicherheitsnetz: bleibt die Sperre doch einmal hängen, löst sie der nächste Tipp
  await ev(() => ['app', 'empty', 'bnav'].forEach(i => document.getElementById(i).setAttribute('inert', ''))); await pg.touchscreen.tap(192, 300); await warte(300);
  H.zeile((await H.sperre(pg)).inert.length === 0, 'Sperre: eine hängengebliebene Sperre löst der nächste Tipp', await H.sperre(pg));
  await heim();
  H.zeile((await frei()).ok, 'Sperre: am Ende auf der Startseite ist nichts gesperrt', await H.sperre(pg));
  H.zeile(!pg.fehler.length, 'keine Skriptfehler im ganzen Rundgang', pg.fehler.slice(0, 3));
  await A.ende();
})();
