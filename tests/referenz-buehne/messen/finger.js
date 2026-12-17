// node finger.js URL OUTDIR  -> Fingertreffer der gezeichneten Hand (Prüfer 17.12., Punkt 5): je Bild (60 je Sekunde) jede gedrückte Kuppe (Druck ab 0,5)
// gegen die Mitte der nächsten klingenden Taste derselben Hand, in Tastenbreiten, dazu die Tiefe der Kuppe auf der Taste (0 = Oberkante, 1 = Vorderkante).
// Umgebung: KT_PRE (localStorage vor dem Laden, z. B. Schalter hh17), KT_EVAL (JS nach dem Laden), KT_SZ Szenen mit Komma (Standard elise,praeludium),
// KT_WH Bildschirm BxH (Standard 384x782; 21:9 = 384x896, 32:9 = 384x1365), KT_TH Thema (Standard glut).
const fs = require('fs'); const path = require('path'); const { run, sleep } = require('./cdp');
const [URL, OUT] = process.argv.slice(2);
const SZ = JSON.parse(fs.readFileSync(path.join(__dirname, 'szenen.json'), 'utf8'));
const [W, H] = (process.env.KT_WH || '384x782').split('x').map(Number);
run(async (open) => {
  fs.mkdirSync(OUT, { recursive: true });
  const c = await open(URL, { w: W, h: H, pre: process.env.KT_PRE, kev: process.env.KT_EVAL });
  const sum = {};
  for (const SC of (process.env.KT_SZ || 'elise,praeludium').split(',')) {
    const sc = SZ[SC];
    await c.setNotes(sc.notes || await c.songRows(sc.song), process.env.KT_TH || 'glut', ''); await sleep(2500); await c.ev(() => window.__freeze(60000)); await sleep(300);
    const t0 = +(process.env.KT_T0 || 0.5), t1 = +(process.env.KT_T1 || 12);
    const res = await c.ev(([t0, t1]) => {
      const K = window.__kt; K.S.demo = true; Math.__seed(7); try { KTStage3D.clear(); } catch (e) {} const out = [];
      for (let k = 0; k < 60; k++) K.stepAt(t0 - 2 + k / 30, 1 / 30);
      for (let t = t0; t <= t1; t += 1 / 60) {
        K.stepAt(t, 1 / 60); const G = K.RSTG, T = G.tips || {};
        if (K.vis.split) continue;   /* geteilte Ansicht: Tasten nicht durchgehend, nicht messen */
        const kwT = G.W / K.vis.w, fr = G.kb + kwT * 0.95 * 0.788, y0 = G.hly || 0;   /* Kuppen sind CSS-Punkte der Handebene (oben = HL.y, als RSTG.hly), Tasten wie RSTG.PSX */
        for (const hk of ['L', 'R']) { const tp = T[hk]; if (!tp) continue;
          const on = K.S.notes.filter(n => n.s <= t && n.e > t && n.h === hk);
          for (let i = 0; i < 5; i++) { const q = tp[i]; if (!q || !(q[2] >= 0.5) || !on.length) continue;
            const y = q[1] + y0, d = Math.max(0, Math.min(1, (y - G.kt) / Math.max(1, fr - G.kt))), m = 1 + K.RSTV.ps * d, u = K.vis.s + (G.W / 2 + (q[0] - G.W / 2) / m) / kwT;
            let best = null, bp = 0; for (const n of on) { const dx = u - K.keyU(n.p); if (best === null || Math.abs(dx) < Math.abs(best)) { best = dx; bp = n.p; } }
            out.push({ t: +t.toFixed(3), hk, i, p: bp, dx: +best.toFixed(3), tief: +((y - G.kt) / Math.max(1, G.kb - G.kt)).toFixed(3) }); } }
      }
      return out; }, [t0, t1]);
    const ad = res.map(r => Math.abs(r.dx)).sort((a, b) => a - b), tf = res.map(r => r.tief).sort((a, b) => a - b);
    const med = (a) => a.length ? a[Math.floor(a.length / 2)] : null;
    sum[SC] = { n: res.length, median_tasten: med(ad), quote_halbe_taste: res.length ? +(ad.filter(v => v <= 0.5).length / res.length).toFixed(3) : null, p90_tasten: ad.length ? ad[Math.floor(ad.length * 0.9)] : null, tiefe_median: med(tf) };
    fs.writeFileSync(path.join(OUT, 'treffer_' + SC + '.json'), JSON.stringify(res));
  }
  fs.writeFileSync(path.join(OUT, 'treffer.json'), JSON.stringify(sum, null, 1));
  console.log(OUT, W + 'x' + H, JSON.stringify(sum), 'fehler:', JSON.stringify(c.errs.slice(0, 3)));
});
