// node ab3.js URL OUT themes times '{"A":{"sty":[..],"cu":[..],"refh":{..}}}'  (2D-GL-Hand, Handstil ref)
const open = require('./open.js');
const [URL, OUT] = [process.argv[2], process.argv[3]];
const themes = process.argv[4].split(','), times = process.argv[5].split(',').map(Number), V = JSON.parse(process.argv[6]);
const CLIP = process.env.CLIP ? JSON.parse(process.env.CLIP) : { x: 0, y: 400, width: 384, height: 230 };
(async () => {
  for (const th of themes) {
    const { b, pg, errs } = await open(URL, { theme: th, clock: true, seed: true, dpr: +(process.env.DPR || 2.81) });
    await pg.evaluate(() => { const ts = document.getElementById('toast'); if (ts) ts.style.visibility = 'hidden'; window.__kt.S.set.handStyle = 'ref'; window.__S0 = KTHandGL.sty().slice(); window.__C0 = KTHandGL.cu().slice(); window.__R0 = Object.assign({}, window.__kt.REFH); });
    for (const t0 of times) {
      await pg.evaluate((t0) => { Math.__seed(7); try{KTStage3D.clear();}catch(e){} for (let k = 0; k <= 60; k++) window.__kt.stepAt(t0 - 2 + k / 30, 1 / 30); for (let k = 0; k < 40; k++) window.__kt.stepAt(t0, 0); }, t0);
      for (const [nm, v] of Object.entries(V)) {
        await pg.evaluate(([t, v]) => { const S = window.__S0.slice(); if (v.sty) for (const k in v.sty) S[+k] = v.sty[k]; KTHandGL.sty(S); KTHandGL.cu(v.cu || window.__C0.slice()); Object.assign(window.__kt.REFH, window.__R0, v.refh || {}); Math.__seed(11); window.__kt.stepAt(t, 0); window.__kt.stepAt(t, 0); }, [t0, v]);
        await pg.waitForTimeout(120);
        await pg.screenshot({ path: `${OUT}/${nm}_${th}_${t0}.png`, clip: CLIP });
      }
    }
    if (errs.length) console.log(th, errs.slice(0, 3));
    await b.close();
  }
})();
