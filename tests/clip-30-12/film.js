// Flüssiger Probefilm eines Clips: Bild für Bild mit angehaltener Uhr gezeichnet (30 je Sekunde), Ton aus einer echten Aufnahme von aufnahme.js.
// 30.12.: NAH=1 davor zeigt nah30 (nahe Bildführung), THEMA=mondnacht ein anderes Thema, statt der Aufnahme geht - (dann ohne Ton)
// node tests/clip-30-12/film.js Vorlage(0-3, - ohne) echte.mp4 ErsterTon Ziel.mp4     zeigt, wie es auf einem Gerät mit genug Leistung aussieht, misst keine Bildrate
const H = require('../rundum/hilf.js'), fs = require('fs'), path = require('path'), { spawnSync } = require('child_process');
const [, , VL, TON, ERST, ZIEL] = process.argv;
(async () => {
  const A = await H.auf({}), pg = await A.neu({ 'kt:fxlvl': 'niedrig' }), O = fs.mkdtempSync('/tmp/clipfilm-');
  await pg.start('?clip30=1&uhr=0&takt=0' + (process.env.NAH ? '&nah30=1' : ''));
  await pg.setInputFiles('#file2', { name: 'Beispiel - Für Elise.m4a', mimeType: 'audio/mp4', buffer: fs.readFileSync(path.join(H.ROOT, 'beispiel/fuer-elise.m4a')) });
  await pg.waitForTimeout(800); const ig = await pg.$('#igo'); if (ig && await ig.isVisible()) await ig.click();
  await pg.waitForFunction(() => KTCore.S.notes.length > 20 && !KTCore.S.demo); await pg.waitForTimeout(2500);
  const c = await pg.evaluate(async ([VL, NAH, TH]) => {
    const K = KTCore, v = K.v, w = ms => new Promise(r => setTimeout(r, ms)), $ = id => document.getElementById(id);
    if (TH) { __kt.setTheme(TH); await w(800); }
    KTExport.open(); document.querySelector('#xfmt button[data-f=port]').click(); if (VL !== '-') document.querySelectorAll('#xhook button')[+VL].click(); await w(1800);
    const c = KTExport.ausschnitt(); if (NAH) K.S.clipCam = { a: c.a, halt: c.halt }; $('xsheet').style.display = 'none'; KTExport.state.busy = true; document.body.classList.add('recfull');
    $('stagewrap').style.cssText = 'position:fixed;z-index:20;border-radius:0;left:0;top:50px;width:384px;height:683px'; window.dispatchEvent(new Event('resize')); await w(500); K.stagePr(1080 / 384);
    /* ab hier läuft die Zeit nur noch in Schritten */
    let jetzt = performance.now(), t = c.a - 1.2, F = []; const raf = window.requestAnimationFrame.bind(window);
    performance.now = () => jetzt; window.requestAnimationFrame = f => { F.push(f); return F.length; };
    Object.defineProperty(v, 'currentTime', { get: () => t, set() {} }); Object.defineProperty(v, 'paused', { get: () => false }); Object.defineProperty(v, 'seeking', { get: () => false });
    const ec = document.createElement('canvas'); ec.width = 1080; ec.height = 1920; const g = ec.getContext('2d'); let u = null, erst = null;
    K.post(() => { if (!u) return; KTExport.bild(g, 1080, 1920, 1, false, u); if (!erst) { erst = document.createElement('canvas'); erst.width = 1080; erst.height = 1920; erst.getContext('2d').drawImage(ec, 0, 0); } if (u.rest < 0.45) { g.save(); g.globalAlpha = Math.max(0, Math.min(1, 1 - (u.rest - 0.08) / 0.37)); g.drawImage(erst, 0, 0); g.restore(); } });
    await w(300);
    window.__schritt = async (nt, uhr) => { t = nt; u = uhr; jetzt += 1000 / 30; K.dirty(); const L = F; F = []; L.forEach(f => f(jetzt)); await new Promise(r => raf(r)); return uhr ? ec.toDataURL('image/jpeg', 0.93).slice(23) : ''; };
    for (let i = 36; i > 0; i--) await window.__schritt(c.a - 0.25 - i / 30, null);
    return c;
  }, [VL, !!process.env.NAH, process.env.THEMA || '']);
  const n = Math.round(c.dauer * 30);
  for (let i = 0; i < n; i++) { const b = await pg.evaluate(([t, u]) => window.__schritt(t, u), [Math.min(c.a - 0.25 + i / 30, c.halt), { t: i / 30, rest: c.dauer - i / 30 }]); fs.writeFileSync(`${O}/${String(i).padStart(4, '0')}.jpg`, Buffer.from(b, 'base64')); }
  const r = spawnSync('ffmpeg', ['-v', 'error', '-y', '-framerate', '30', '-i', O + '/%04d.jpg', ...(TON === '-' ? [] : ['-i', TON, '-filter_complex', `[1:a]adelay=${Math.round((0.25 - ERST) * 1000)}:all=1[a]`, '-map', '0:v', '-map', '[a]']), '-t', String(n / 30), '-c:v', 'libx264', '-crf', '19', '-pix_fmt', 'yuv420p', '-c:a', 'aac', '-b:a', '192k', '-movflags', '+faststart', ZIEL], { encoding: 'utf8' });
  console.log(n + ' Bilder', r.stderr, pg.fehler); fs.rmSync(O, { recursive: true }); await A.ende();
})();
