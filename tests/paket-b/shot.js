// Paket B (17.12.): Spielansicht als Bild auf Handygröße 384 x 782, echtes Chrome über CDP (wie referenz-buehne/messen/capc.js).
// node shot.js URL OUTDIR themes(komma) song(index) times(komma) [varianten-json]
//   varianten-json: {"name": {"set": {...S.set...}, "ev": "JS nach dem Laden"}, ...}  ohne Angabe: nur "jetzt"
// Env: DPR (Standard 2), CLIP='{"x":0,"y":0,"width":384,"height":782}'
const { spawn } = require('child_process'); const fs = require('fs'); const path = require('path'); const os = require('os');
const [URL, OUT, themesA, songA, timesA, varA] = process.argv.slice(2);
const themes = themesA.split(','), song = +songA, times = timesA.split(',').map(Number);
const V = varA ? JSON.parse(varA) : { jetzt: {} };
const CHROME = 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const port = 9300 + Math.floor(Math.random() * 500);
const sleep = (ms) => new Promise(r => setTimeout(r, ms));
const INIT = `(()=>{let a=1;Math.__seed=s=>{a=s>>>0};Math.random=()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};
const pn=performance.now.bind(performance),dn=Date.now;let fz=null;window.__freeze=v=>{fz=v};
performance.now=()=>fz!=null?fz:pn();Date.now=()=>fz!=null?fz:dn();
const raf=window.requestAnimationFrame.bind(window);window.requestAnimationFrame=cb=>{if(fz!=null)return 0;return raf(cb);};
try{localStorage.setItem('kt:onb','1');localStorage.setItem('kt:fxlvl','hoch');}catch(e){}})();`;
(async () => {
  fs.mkdirSync(OUT, { recursive: true });
  const ud = fs.mkdtempSync(path.join(os.tmpdir(), 'ktb-'));
  const ch = spawn(CHROME, ['--headless=new', `--remote-debugging-port=${port}`, `--user-data-dir=${ud}`, '--ignore-gpu-blocklist', '--no-first-run', '--hide-scrollbars', 'about:blank'], { stdio: 'ignore' });
  let ver; for (let i = 0; i < 50 && !ver; i++) { try { ver = await (await fetch(`http://127.0.0.1:${port}/json/list`)).json(); } catch (e) { await sleep(200); } }
  const tgt = ver.find(t => t.type === 'page');
  const ws = new WebSocket(tgt.webSocketDebuggerUrl); await new Promise(r => ws.onopen = r);
  let id = 0; const pend = {}; const errs = [];
  ws.onmessage = (m) => { const d = JSON.parse(m.data); if (d.id && pend[d.id]) { pend[d.id](d); delete pend[d.id]; } else if (d.method === 'Runtime.exceptionThrown') errs.push(d.params.exceptionDetails.text + ' ' + ((d.params.exceptionDetails.exception || {}).description || '').slice(0, 300)); };
  const cmd = (method, params = {}) => new Promise((res, rej) => { const i = ++id; pend[i] = (d) => d.error ? rej(new Error(method + ' ' + JSON.stringify(d.error))) : res(d.result); ws.send(JSON.stringify({ id: i, method, params })); });
  const ev = async (fn, arg) => { const r = await cmd('Runtime.evaluate', { expression: `(${fn})(${JSON.stringify(arg)})`, awaitPromise: true, returnByValue: true }); if (r.exceptionDetails) throw new Error(JSON.stringify(r.exceptionDetails).slice(0, 600)); return r.result.value; };
  await cmd('Runtime.enable'); await cmd('Page.enable');
  await cmd('Emulation.setDeviceMetricsOverride', { width: 384, height: 782, deviceScaleFactor: +(process.env.DPR || 2), mobile: true });
  await cmd('Emulation.setTouchEmulationEnabled', { enabled: true, maxTouchPoints: 5 });
  await cmd('Page.addScriptToEvaluateOnNewDocument', { source: INIT });
  await cmd('Page.navigate', { url: URL });
  for (let i = 0; i < 150; i++) { await sleep(200); const g = await ev(() => !document.getElementById('splash') && !!window.__kt).catch(() => false); if (g) break; }
  await sleep(800);
  await ev(() => new Promise((r) => { if (window.KT_SONGS) return r(); const s = document.createElement('script'); s.src = 'songs.js'; s.onload = r; document.head.appendChild(s); }));
  const clip = process.env.CLIP ? JSON.parse(process.env.CLIP) : null;
  const shot = async (file) => { const r = await cmd('Page.captureScreenshot', Object.assign({ format: 'png' }, clip ? { clip: Object.assign({ scale: 1 }, clip) } : {})); fs.writeFileSync(file, Buffer.from(r.data, 'base64')); };
  let first = true;
  for (const th of themes) {
    for (const [nm, v] of Object.entries(V)) {
      await ev(([song, theme, v]) => {
        const K = window.__kt; K.S.demo = false;
        if (!window.__S0) window.__S0 = JSON.parse(JSON.stringify(K.S.set));
        const S0 = JSON.parse(JSON.stringify(window.__S0)); for (const k in K.S.set) delete K.S.set[k]; Object.assign(K.S.set, S0, { ghostH: false }, v.set || {});
        K.setNotes(window.KT_SONGS[song].n.map(r => ({ s: r[0], e: r[1], p: r[2], a: 0.8, h: r[3], f: 0, hx: false })));
        K.set3d(1); K.setTheme(theme);
        if (v.ev) eval(v.ev);
        const ts = document.getElementById('toast'); if (ts) ts.style.visibility = 'hidden';
        document.getElementById('empty').style.display = 'none'; document.body.classList.remove('home-on');
        if (window.KTRefH) { KTRefH.start(); if (K.S.set.hpart === 'D' && KTRefH.whole) KTRefH.whole.start(); }
        K.dirty();
      }, [song, th, v]);
      if (first) { await sleep(3000); await ev(() => window.__freeze(60000)); await sleep(300); first = false; }
      for (const t0 of times) {
        await ev((t0) => { const K = window.__kt; K.S.demo = true; Math.__seed(7); try { KTStage3D.clear(); } catch (e) {} for (let k = 0; k < 52; k++) K.stepAt(t0 - 4 + k / 15, 1 / 15); for (let k = 0; k <= 15; k++) K.stepAt(t0 - 0.5 + k / 30, 1 / 30); K.S.demo = false; }, t0);
        await sleep(250);
        await shot(path.join(OUT, `${nm}_${th}_${t0}.png`));
        const vi = await ev(() => { const K = window.__kt; return { s: +K.vis.s.toFixed(2), w: +K.vis.w.toFixed(2) }; }); console.log(`${nm}_${th}_${t0}`, JSON.stringify(vi));
        if (process.env.PROBE) console.log('  probe', JSON.stringify(await ev(new Function('return (' + process.env.PROBE + ')'))));
      }
    }
  }
  const info = await ev(() => ({ vis: { s: window.__kt.vis.s, w: window.__kt.vis.w }, ver: window.__kt.S && document.title }));
  console.log(OUT, JSON.stringify(info), 'fehler:', JSON.stringify(errs.slice(0, 3)));
  ws.close(); ch.kill(); await sleep(300); try { fs.rmSync(ud, { recursive: true, force: true }); } catch (e) {}
  process.exit(0);
})().catch(e => { console.error('FEHLER', e.message); process.exit(1); });
