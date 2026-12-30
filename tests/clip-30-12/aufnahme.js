// Videoaufnahme und Clips (Paket Clip, 30.12.2026). node tests/clip-30-12/aufnahme.js [Fall ...]   Ohne Fall laufen alle. WB_APP=<Ordner> prüft eine andere Fassung.
// Echte Aufnahme in Chromium, danach misst ffmpeg: erster Ton, Länge, Stille. Dateien nach $AUS (Vorgabe /tmp/clip-30-12).
const H = require('../rundum/hilf.js'), fs = require('fs'), path = require('path');
const AUS = process.env.AUS || '/tmp/clip-30-12'; fs.mkdirSync(AUS, { recursive: true });
/* sek: erwartete Länge [von, bis]; tu: Eingriff während der Aufnahme */
const F = {
  ganz: { url: '?clip30=0&nah30=0', kurz: 6, sek: [6, 13] },
  clip15: { url: '?clip30=1', wahl: '15', sek: [12.5, 15.4] },
  clip8: { url: '?clip30=1', wahl: '8', ab: 12, sek: [5, 8.4] },
  ab: { url: '?clip30=1', wahl: 'ab', A: 10, B: 14, schleife: true, sek: [3.5, 6] },
  halb: { url: '?clip30=1', wahl: '8', tempo: 0.5, sek: [5, 8.4] },
  raetsel: { url: '?clip30=1', wahl: '8', hook: 0, thema: 'glut', sek: [5, 8.4] },
  weg: { url: '?clip30=1', wahl: '8', tu: 'weg', sek: [5, 8.8] },
  drehen: { url: '?clip30=1', wahl: '8', tu: 'drehen', sek: [5, 8.8] },
  abbrechen: { url: '?clip30=1', wahl: '8', tu: 'abbrechen' },
  privat: { url: '?clip30=1', wahl: '8', privat: true, sek: [5, 8.4] },
  nah: { url: '?clip30=1&nah30=1', wahl: '8', sek: [5, 8.4] },
  quer: { url: '?clip30=1', wahl: '8', fmt: 'land', gr: [782, 384], sek: [5, 8.4] },
};
const lauf = a => require('child_process').spawnSync('ffmpeg', a, { maxBuffer: 1 << 28 });
/* aus dem fertigen Film: erster Ton (über -45 dB), Länge, Lücken über 1 s, Pegel der letzten 60 ms und größter Sprung im Ausklang (Knacken) */
function messen(f) {
  const d = lauf(['-v', 'error', '-i', f, '-ac', '1', '-ar', '48000', '-f', 'f32le', '-']).stdout, n = d.length >> 2, a = new Float32Array(d.buffer.slice(d.byteOffset, d.byteOffset + n * 4));
  let erster = -1, still = 0, stille = [], e = [];
  for (let i = 0; i + 480 <= n; i += 480) { let m = 0; for (let j = i; j < i + 480; j++) m = Math.max(m, Math.abs(a[j])); e.push(m); if (m > 0.0056) { if (erster < 0) erster = i / 48000; else if (still > 100) stille.push([(i - still * 480) / 48000, i / 48000]); still = 0; } else still++; }
  const txt = lauf(['-hide_banner', '-i', f, '-an', '-f', 'null', '-']).stderr.toString(), z = [...txt.matchAll(/time=(\d+):(\d+):([\d.]+)/g)].pop(), b = [...txt.matchAll(/frame=\s*(\d+)/g)].pop();
  return { erster, ton: +(n / 48000).toFixed(2), bild: z ? +z[1] * 3600 + +z[2] * 60 + +z[3] : 0, bilder: b ? +b[1] : 0, stille, amEnde: +(still / 100).toFixed(2), schluss: +Math.max(...e.slice(-6)).toFixed(4) };
}
/* Selbstprüfung der Messung: 1,5 s Stille, dann 2 s Ton, hart abgeschnitten */
function selbst() {
  const f = path.join(AUS, 'selbst.wav'); lauf(['-v', 'error', '-y', '-f', 'lavfi', '-i', 'sine=440:d=2', '-af', 'adelay=1500', f]); const m = messen(f);
  H.zeile(Math.abs(m.erster - 1.5) < 0.03 && Math.abs(m.ton - 3.5) < 0.03 && m.schluss > 0.05, 'Selbstprüfung: Messung erkennt Stille am Anfang und harten Schluss', m);
}
async function fall(A, name) {
  const o = F[name], pg = await A.neu({ 'kt:fxlvl': '"niedrig"' }, o.gr);
  await pg.start(o.url);
  await pg.evaluate(() => { localStorage.setItem('kt:fxlvl', 'niedrig'); });
  await pg.setInputFiles('#file2', { name: 'Beispiel - Für Elise.m4a', mimeType: 'audio/mp4', buffer: fs.readFileSync(path.join(H.ROOT, 'beispiel/fuer-elise.m4a')) });
  await pg.waitForTimeout(800); const ig = await pg.$('#igo'); if (ig && await ig.isVisible()) await ig.click();
  await pg.waitForFunction(() => KTCore.S.notes.length > 20 && !KTCore.S.demo, null, { timeout: 60000 }); await pg.waitForTimeout(1500);
  if (o.tu === 'drehen') pg.waitForFunction(() => window.__dreh, null, { timeout: 90000 }).then(() => pg.setViewportSize({ width: 782, height: 384 }), () => {});
  const r = await pg.evaluate(async ({ o, scharf }) => {
    const S = KTCore.S, v = KTCore.v, w = ms => new Promise(r => setTimeout(r, ms)), $ = id => document.getElementById(id); v.pause();
    if (!scharf) KTCore.stagePr = () => {};   /* der Rechner ohne Grafikchip schafft in voller Schärfe nur 2 Bilder pro Sekunde: für Zeitmessungen Bühne in Handyauflösung */
    if (o.thema) { __kt.setTheme(o.thema); await w(800); }
    if (o.kurz) S.notes = S.notes.slice().sort((a, b) => a.s - b.s).filter(n => n.s < o.kurz);
    if (o.tempo) document.querySelector('#speeds button[data-s="' + o.tempo + '"]').click();
    if (o.A != null) { S.A = o.A; S.B = o.B; S.loopOn = !!o.schleife; }
    if (o.ab != null) { KTCore.seekDisp(o.ab); await w(400); }
    const N = [], P = KTPiano.Piano.prototype, alt = P.note; P.note = function (p, at, e) { const s = alt.apply(this, arguments); const x = { p, at, e, ct: this.ctx.currentTime }; N.push(x); const st = s.stop.bind(s); s.stop = t => { if (t === 0) x.weg = 1; st(t); }; return s; };
    const T0 = KTCore.T();
    KTExport.open(); await w(600);
    const fb = document.querySelector('#xfmt button[data-f="' + (o.fmt || 'port') + '"]'); fb.click();
    if (o.wahl) { document.querySelector('#xlen button[data-l="' + o.wahl + '"]').click(); }
    if (o.hook != null) document.querySelectorAll('#xhook button')[o.hook].click();
    await w(300); if (!o.privat) $('xok').click(); const info = $('xinfo').textContent;
    $('xgo').click(); const t0 = performance.now(); let tat = 0, st = [];
    while (KTExport.state.busy && performance.now() - t0 < 100000) {
      await w(60);
      if (!tat && o.tu && !v.paused && /\d:\d\d/.test($('xtime').textContent) && v.currentTime > S.notes[0].s + 2) {
        tat = 1;
        if (o.tu === 'weg') { Object.defineProperty(document, 'hidden', { get: () => window.__h, configurable: true }); window.__h = true; document.dispatchEvent(new Event('visibilitychange')); await w(1500); st.push(v.paused, $('xtime').textContent); window.__h = false; document.dispatchEvent(new Event('visibilitychange')); }
        if (o.tu === 'abbrechen') $('xcancel').click();
        if (o.tu === 'drehen') window.__dreh = 1;
      }
    }
    await w(300); for (let i = 0; i < 100 && KTExport.state.pvAn; i++) await w(60); N.splice(0, N.length, ...N.filter(x => !x.weg)); const b = KTExport.state.blob; let s = '';
    if (b) { const u = new Uint8Array(await b.arrayBuffer()); for (let i = 0; i < u.length; i += 32768) s += String.fromCharCode.apply(null, u.subarray(i, i + 32768)); }
    return { b64: b ? btoa(s) : '', ext: KTExport.state.ext, haengt: KTExport.state.busy, fehlt: (() => { const c = KTExport.state.clip, q = N.slice(); return c && !o.tu ? S.notes.filter(n => n.s >= c.a - 0.03 && n.s < c.halt).sort((a, b) => a.s - b.s).filter(n => { const i = q.findIndex(x => x.p === n.p); if (i < 0) return true; q.splice(i, 1); }).map(n => +n.s.toFixed(2)) : []; })(), spaet: +Math.max(0, ...N.map((x, i) => i ? N[i].ct - N[i - 1].ct : 0)).toFixed(2), toene: N.length, soll: S.notes.filter(n => !KTExport.state.clip || n.s >= KTExport.state.clip.a - 0.03 && n.s < KTExport.state.clip.halt).length, st, info, prog: $('xprog').textContent, schleife: S.loopOn, tempo: v.playbackRate, recfull: document.body.classList.contains('recfull'), name: $('xcopy').style.display, T0, T1: KTCore.T(), clip: KTExport.state.clip || null };
  }, { o, scharf: !!process.env.SCHARF }).catch(e => ({ fehler: String(e) }));
  if (r.b64) { fs.writeFileSync(path.join(AUS, name + '.' + r.ext), Buffer.from(r.b64, 'base64')); r.m = messen(path.join(AUS, name + '.' + r.ext)); }
  delete r.b64; console.log('     ' + name, JSON.stringify(r));
  const z = (ok, t, m) => H.zeile(ok, name + ': ' + t, m);
  z(!r.fehler && !r.haengt && !r.recfull, 'Aufnahme endet und räumt auf', r.fehler || '');
  if (o.tu === 'abbrechen') z(!r.m && /abgebrochen/.test(r.prog), 'Abbrechen verwirft', r.prog);
  else if (r.m) {
    z(r.m.erster <= 0.4, 'erster Ton höchstens 0,4 s nach Dateianfang', r.m.erster);
    z(r.m.ton >= o.sek[0] && r.m.ton <= o.sek[1] && Math.abs(r.m.ton - r.m.bild) < 1.2, 'Länge passt', [r.m.ton, r.m.bild]);
    if (o.wahl) z(!r.m.stille.length && r.m.amEnde <= 0.8 && r.m.schluss < 0.01, 'keine Lücke, Ende blendet aus', [r.m.amEnde, r.m.schluss]);
  } else z(false, 'Datei vorhanden');
  if (r.m && !o.tu) z(r.toene === r.soll, 'alle Töne gespielt', [r.toene, r.soll, r.fehlt, r.spaet]);
  if (o.schleife) z(r.schleife === true, 'Schleife danach wieder an');
  if (o.tu === 'weg') z(r.st[0] === true && /pausiert/.test(r.st[1]), 'App-Wechsel hält alles an', r.st);
  if (o.privat) z(/^Private Aufnahme/.test(r.prog) && r.name === 'none', 'bleibt privat', r.prog);
  if (pg.fehler.length) z(false, 'keine Skriptfehler', pg.fehler);
  await pg.zu();
}
(async () => {
  selbst(); const L = process.argv.slice(2).filter(x => F[x]), A = await H.auf({});
  for (const n of L.length ? L : Object.keys(F)) await fall(A, n);
  await A.ende();
})();
