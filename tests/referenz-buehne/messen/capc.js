// node capc.js URL OUTDIR theme setJSON  -> wie cap.js (Blindprüfung Hände), aber ohne Playwright: Chrome headless über CDP (Node 24 WebSocket)
const { spawn } = require('child_process'); const fs = require('fs'); const path = require('path'); const os = require('os');
const [URL, OUT, theme, setj] = process.argv.slice(2);
const SZ = JSON.parse(fs.readFileSync(path.join(__dirname, 'szenen.json'), 'utf8'));
const ONLY = process.env.KT_ONLY ? process.env.KT_ONLY.split(',') : null;   // 16.12.: nur diese Szenen (schnelle Runden), _bewegung für die Bewegungsbilder
const KEV = process.env.KT_EVAL || '';   // 16.12.: JS nach dem Laden, z. B. Werte in __kt.RSTW setzen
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
  const ud = fs.mkdtempSync(path.join(os.tmpdir(), 'ktc-'));
  const ch = spawn(CHROME, ['--headless=new', `--remote-debugging-port=${port}`, `--user-data-dir=${ud}`, '--ignore-gpu-blocklist', '--no-first-run', '--hide-scrollbars', 'about:blank'], { stdio: 'ignore' });
  let ver; for (let i = 0; i < 50 && !ver; i++) { try { ver = await (await fetch(`http://127.0.0.1:${port}/json/list`)).json(); } catch (e) { await sleep(200); } }
  const tgt = ver.find(t => t.type === 'page');
  const ws = new WebSocket(tgt.webSocketDebuggerUrl); await new Promise(r => ws.onopen = r);
  let id = 0; const pend = {}; const errs = [];
  ws.onmessage = (m) => { const d = JSON.parse(m.data); if (d.id && pend[d.id]) { pend[d.id](d); delete pend[d.id]; } else if (d.method === 'Runtime.exceptionThrown') errs.push(d.params.exceptionDetails.text + ' ' + ((d.params.exceptionDetails.exception || {}).description || '').slice(0, 200)); };
  const cmd = (method, params = {}) => new Promise((res, rej) => { const i = ++id; pend[i] = (d) => d.error ? rej(new Error(method + ' ' + JSON.stringify(d.error))) : res(d.result); ws.send(JSON.stringify({ id: i, method, params })); });
  const ev = async (fn, arg) => { const r = await cmd('Runtime.evaluate', { expression: `(${fn})(${JSON.stringify(arg)})`, awaitPromise: true, returnByValue: true }); if (r.exceptionDetails) throw new Error(JSON.stringify(r.exceptionDetails).slice(0, 400)); return r.result.value; };
  await cmd('Runtime.enable'); await cmd('Page.enable');
  await cmd('Emulation.setDeviceMetricsOverride', { width: 384, height: 782, deviceScaleFactor: 2, mobile: true });
  await cmd('Emulation.setTouchEmulationEnabled', { enabled: true, maxTouchPoints: 5 });
  await cmd('Page.addScriptToEvaluateOnNewDocument', { source: INIT });
  if (KEV) await cmd('Page.addScriptToEvaluateOnNewDocument', { source: 'window.__KEV=' + JSON.stringify(KEV) + ';' });
  await cmd('Page.navigate', { url: URL });
  for (let i = 0; i < 150; i++) { await sleep(200); const g = await ev(() => !document.getElementById('splash') && !!window.__kt).catch(() => false); if (g) break; }
  await sleep(800);
  await ev(() => new Promise((r) => { if (window.KT_SONGS) return r(); const s = document.createElement('script'); s.src = 'songs.js'; s.onload = r; document.head.appendChild(s); }));
  const shot = async (file) => { const r = await cmd('Page.captureScreenshot', { format: 'png' }); fs.writeFileSync(file, Buffer.from(r.data, 'base64')); };
  const setNotes = (rows) => ev(([rows, theme, setj]) => {
    const K = window.__kt; K.S.demo = false;
    K.setNotes(rows.map(r => ({ s: r[0], e: r[1], p: r[2], a: 0.8, h: r[3], f: 0, hx: false })));
    K.set3d(1); K.setTheme(theme);
    Object.assign(K.S.set, { ghostH: false }, setj ? JSON.parse(setj) : {});
    if (window.__KEV) eval(window.__KEV);
    const ts = document.getElementById('toast'); if (ts) ts.style.visibility = 'hidden';
    document.getElementById('empty').style.display = 'none'; document.body.classList.remove('home-on');
    const v = K.S.set.hpart; if (v && window.KTRefH && KTRefH.parts) KTRefH.parts.start(v); if (window.KTRefH) KTRefH.start(); K.dirty();
  }, [rows, theme, setj || '']);
  const songRows = (i) => ev((i) => window.KT_SONGS[i].n, i);
  const stepTo = (t0) => ev((t0) => { const K = window.__kt; K.S.demo = true; Math.__seed(7); try { KTStage3D.clear(); } catch (e) {} for (let k = 0; k < 52; k++) K.stepAt(t0 - 4 + k / 15, 1 / 15); for (let k = 0; k <= 15; k++) K.stepAt(t0 - 0.5 + k / 30, 1 / 30); K.S.demo = false; }, t0);
  let first = true;
  for (const [name, sc] of Object.entries(SZ)) {
    if (name.startsWith('_') || (ONLY && !ONLY.includes(name))) continue;
    await setNotes(sc.notes || await songRows(sc.song));
    if (first) { await sleep(2500); await ev(() => window.__freeze(60000)); await sleep(300); first = false; }
    await stepTo(sc.t); await sleep(250);
    await shot(`${OUT}/${name}.png`);
  }
  if (ONLY && !ONLY.includes('_bewegung')) { console.log(OUT, 'fehler:', JSON.stringify(errs.slice(0, 3))); ws.close(); ch.kill(); await sleep(300); process.exit(0); }
  const bw = SZ._bewegung; await setNotes(await songRows(bw.song));
  await ev((t0) => { const K = window.__kt; K.S.demo = true; Math.__seed(7); try { KTStage3D.clear(); } catch (e) {} for (let k = 0; k < 60; k++) K.stepAt(t0 - 2 + k / 30, 1 / 30); }, bw.ts[0]);
  let t = bw.ts[0];
  for (let i = 0; i < bw.ts.length; i++) {
    const tgt2 = bw.ts[i];
    await ev(([a, z]) => { const K = window.__kt; K.S.demo = true; for (let x = a; x < z - 1e-6; x += 1 / 30) K.stepAt(x + 1 / 30, 1 / 30); }, [t, tgt2]); t = tgt2;
    await sleep(150);
    await shot(`${OUT}/bew_${i}.png`);
  }
  console.log(OUT, 'fehler:', JSON.stringify(errs.slice(0, 3)));
  ws.close(); ch.kill(); await sleep(300); try { fs.rmSync(ud, { recursive: true, force: true }); } catch (e) {}
  process.exit(0);
})().catch(e => { console.error('FEHLER', e.message); process.exit(1); });
