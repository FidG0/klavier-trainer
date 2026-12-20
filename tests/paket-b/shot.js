// Paket B (17.12.): Spielansicht als Bild auf Handygröße 384 x 782, echtes Chrome über CDP (wie referenz-buehne/messen/capc.js).
// node shot.js URL OUTDIR themes(komma) song(index) times(komma) [varianten-json]
//   varianten-json: {"name": {"set": {...S.set...}, "ev": "JS nach dem Laden"}, ...}  ohne Angabe: nur "jetzt"
// Env: DPR (Standard 2), CLIP='{"x":0,"y":0,"width":384,"height":782}', VW/VH (Standard 384 x 782; Querformat z. B. 1680 x 720 für 21:9, 2560 x 720 für 32:9),
//      CHROME (Pfad zu chrome.exe), SWEEP=1 (statt Bildern: ganzes Lied in 0,1-s-Schritten, zählt Noten außerhalb des Kamera-Ausschnitts)
// Exit 1 bei Seiten- oder Konsolenfehlern (Shaderfehler kommen über console.error).
const { spawn } = require('child_process'); const fs = require('fs'); const path = require('path'); const os = require('os');
const [URL, OUT, themesA, songA, timesA, varA] = process.argv.slice(2);
const themes = themesA.split(','), song = +songA, times = timesA.split(',').map(Number);
const V = varA ? JSON.parse(varA) : { jetzt: {} };
const CHROME = process.env.CHROME || ['C:/Program Files/Google/Chrome/Application/chrome.exe', 'C:/Program Files (x86)/Google/Chrome/Application/chrome.exe', '/opt/pw-browsers/chromium', '/usr/bin/chromium', '/usr/bin/google-chrome'].find(f => fs.existsSync(f));
const VW = +(process.env.VW || 384), VH = +(process.env.VH || 782);
const port = 9300 + Math.floor(Math.random() * 500);
const sleep = (ms) => new Promise(r => setTimeout(r, ms));
const INIT = `(()=>{let a=1;Math.__seed=s=>{a=s>>>0};Math.random=()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};
const pn=performance.now.bind(performance),dn=Date.now;let fz=null;window.__freeze=v=>{fz=v};
performance.now=()=>fz!=null?fz:pn();Date.now=()=>fz!=null?fz:dn();
const raf=window.requestAnimationFrame.bind(window);window.requestAnimationFrame=cb=>{if(fz!=null)return 0;return raf(cb);};
try{localStorage.setItem('kt:onb','1');localStorage.setItem('kt:fxlvl','hoch');}catch(e){}})();`;
let ud = null, ch = null, ws = null; const errs = [];
(async () => {
  fs.mkdirSync(OUT, { recursive: true });
  if (!CHROME) throw new Error('Chrome nicht gefunden, Pfad mit CHROME= angeben');
  ud = fs.mkdtempSync(path.join(os.tmpdir(), 'ktb-'));
  ch = spawn(CHROME, ['--headless=new', `--remote-debugging-port=${port}`, `--user-data-dir=${ud}`, '--ignore-gpu-blocklist', '--no-first-run', '--hide-scrollbars', 'about:blank'], { stdio: 'ignore' });
  let ver; for (let i = 0; i < 50 && !ver; i++) { try { ver = await (await fetch(`http://127.0.0.1:${port}/json/list`)).json(); } catch (e) { await sleep(200); } }
  const tgt = ver.find(t => t.type === 'page');
  ws = new WebSocket(tgt.webSocketDebuggerUrl); await new Promise(r => ws.onopen = r);
  let id = 0; const pend = {};
  ws.onmessage = (m) => { const d = JSON.parse(m.data); if (d.id && pend[d.id]) { pend[d.id](d); delete pend[d.id]; } else if (d.method === 'Runtime.exceptionThrown') errs.push(d.params.exceptionDetails.text + ' ' + ((d.params.exceptionDetails.exception || {}).description || '').slice(0, 300));
    else if (d.method === 'Runtime.consoleAPICalled' && d.params.type === 'error') errs.push('console.error ' + d.params.args.map(a => a.value != null ? String(a.value) : (a.description || '')).join(' ').slice(0, 300)); };
  const cmd = (method, params = {}) => new Promise((res, rej) => { const i = ++id; pend[i] = (d) => d.error ? rej(new Error(method + ' ' + JSON.stringify(d.error))) : res(d.result); ws.send(JSON.stringify({ id: i, method, params })); });
  const ev = async (fn, arg) => { const r = await cmd('Runtime.evaluate', { expression: `(${fn})(${JSON.stringify(arg)})`, awaitPromise: true, returnByValue: true }); if (r.exceptionDetails) throw new Error(JSON.stringify(r.exceptionDetails).slice(0, 600)); return r.result.value; };
  await cmd('Runtime.enable'); await cmd('Page.enable');
  await cmd('Emulation.setDeviceMetricsOverride', { width: VW, height: VH, deviceScaleFactor: +(process.env.DPR || 2), mobile: true });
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
      if (process.env.SWEEP) {
        const r = await ev((song) => { const K = window.__kt, N = window.KT_SONGS[song].n, dur = Math.max.apply(null, N.map(x => x[1])) + 1, fall = K.S.set.fall || 2.2;
          const wl = [], bl = []; let w = 0; for (let m = 21; m <= 108; m++) { const b = [1, 3, 6, 8, 10].indexOf(m % 12) >= 0; bl[m] = b; if (!b) { wl[m] = w; w++; } }
          const sh = { 1: -0.08, 3: 0.08, 6: -0.10, 8: 0, 10: 0.10 }; for (let m = 21; m <= 108; m++) if (bl[m]) wl[m] = wl[m - 1] + 1 + sh[m % 12] - 0.29;
          K.S.demo = true; try { KTStage3D.clear(); } catch (e) {} let steps = 0, near = 0, cut = 0, cutT = [], wMin = 99, wMax = 0, nearSw = 0, last = null;
          for (let t = 0; t < dur; t += 0.1) { K.stepAt(t, 0.1); steps++; const s = K.vis.s, wv = K.vis.w, nr = !!K.cam().near; if (nr) { near++; wMin = Math.min(wMin, wv); wMax = Math.max(wMax, wv); } if (last != null && nr !== last) nearSw++; last = nr;
            if (!nr) continue; for (const n of N) { if (n[0] > t + fall * 0.95 || n[1] < t) continue; const x0 = wl[n[2]], x1 = x0 + (bl[n[2]] ? 0.58 : 1); if (x0 < s - 0.05 || x1 > s + wv + 0.05) { cut++; if (cutT.length < 6) cutT.push([+t.toFixed(1), n[2], +s.toFixed(2), +wv.toFixed(2)]); } } }
          K.S.demo = false; return { steps, nearAnteil: +(near / steps).toFixed(2), wechsel: nearSw, wNah: [+wMin.toFixed(2), +wMax.toFixed(2)], notenAbgeschnitten: cut, beispiele: cutT };
        }, song);
        console.log(`sweep ${nm}_${th}`, JSON.stringify(r));
        continue;
      }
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
})().then(() => errs.length ? 1 : 0, e => { console.error('FEHLER', e.message); return 1; }).then(async (code) => {
  try { if (ws) ws.close(); } catch (e) {} try { if (ch) ch.kill(); } catch (e) {} await sleep(300);
  try { if (ud) fs.rmSync(ud, { recursive: true, force: true }); } catch (e) {}
  process.exit(code);
});
