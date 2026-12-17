// node capc.js URL OUTDIR theme setJSON  -> Standbilder und Bewegungsbilder für die Blindprüfung der Hände, Chrome headless über CDP (gemeinsamer Teil in cdp.js)
// Umgebung: KT_ONLY Szenen mit Komma (_bewegung für die Bewegungsbilder), KT_PRE localStorage vor dem Laden (Schalter), KT_EVAL JS nach dem Laden, KT_WH Bildschirm BxH
const fs = require('fs'); const path = require('path'); const { run, sleep } = require('./cdp');
const [URL, OUT, theme, setj] = process.argv.slice(2);
const SZ = JSON.parse(fs.readFileSync(path.join(__dirname, 'szenen.json'), 'utf8'));
const ONLY = process.env.KT_ONLY ? process.env.KT_ONLY.split(',') : null;
const [W, H] = (process.env.KT_WH || '384x782').split('x').map(Number);
run(async (open) => {
  fs.mkdirSync(OUT, { recursive: true });
  const c = await open(URL, { w: W, h: H, pre: process.env.KT_PRE, kev: process.env.KT_EVAL });
  const stepTo = (t0) => c.ev((t0) => { const K = window.__kt; K.S.demo = true; Math.__seed(7); try { KTStage3D.clear(); } catch (e) {} for (let k = 0; k < 52; k++) K.stepAt(t0 - 4 + k / 15, 1 / 15); for (let k = 0; k <= 15; k++) K.stepAt(t0 - 0.5 + k / 30, 1 / 30); K.S.demo = false; }, t0);
  let first = true;
  for (const [name, sc] of Object.entries(SZ)) {
    if (name.startsWith('_') || (ONLY && !ONLY.includes(name))) continue;
    await c.setNotes(sc.notes || await c.songRows(sc.song), theme, setj);
    if (first) { await sleep(2500); await c.ev(() => window.__freeze(60000)); await sleep(300); first = false; }
    await stepTo(sc.t); await sleep(250);
    await c.shot(`${OUT}/${name}.png`);
  }
  if (!ONLY || ONLY.includes('_bewegung')) {
    const bw = SZ._bewegung; await c.setNotes(await c.songRows(bw.song), theme, setj);
    if (first) { await sleep(2500); await c.ev(() => window.__freeze(60000)); await sleep(300); }
    await c.ev((t0) => { const K = window.__kt; K.S.demo = true; Math.__seed(7); try { KTStage3D.clear(); } catch (e) {} for (let k = 0; k < 60; k++) K.stepAt(t0 - 2 + k / 30, 1 / 30); }, bw.ts[0]);
    let t = bw.ts[0];
    for (let i = 0; i < bw.ts.length; i++) {
      const z = bw.ts[i];
      await c.ev(([a, z]) => { const K = window.__kt; K.S.demo = true; for (let x = a; x < z - 1e-6; x += 1 / 30) K.stepAt(x + 1 / 30, 1 / 30); }, [t, z]); t = z;
      await sleep(150);
      await c.shot(`${OUT}/bew_${i}.png`);
    }
  }
  console.log(OUT, 'fehler:', JSON.stringify(c.errs.slice(0, 3)));
});
