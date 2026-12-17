// cdp.js: Chrome headless über CDP (Node 24 WebSocket), gemeinsam für die Messskripte (Prüfer 17.12.: finger.js war eine halbe Kopie von capc.js).
// open(url, { w, h, pre, kev }) startet Chrome, lädt die App wie capc.js (Zufall und Zeit einfrierbar) und gibt { ev, cmd, shot, setNotes, songRows, errs, close } zurück.
// close() räumt Chrome und das Profil auf und wird von run() auch bei einem Fehler aufgerufen.
const { spawn } = require('child_process'); const fs = require('fs'); const path = require('path'); const os = require('os');
const CHROME = process.env.KT_CHROME || 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const sleep = (ms) => new Promise(r => setTimeout(r, ms));
const INIT = `(()=>{let a=1;Math.__seed=s=>{a=s>>>0};Math.random=()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};
const pn=performance.now.bind(performance),dn=Date.now;let fz=null;window.__freeze=v=>{fz=v};
performance.now=()=>fz!=null?fz:pn();Date.now=()=>fz!=null?fz:dn();
const raf=window.requestAnimationFrame.bind(window);window.requestAnimationFrame=cb=>{if(fz!=null)return 0;return raf(cb);};
try{localStorage.setItem('kt:onb','1');localStorage.setItem('kt:fxlvl','hoch');}catch(e){}})();`;

async function open(url, o = {}) {
  const port = 9300 + Math.floor(Math.random() * 500);
  const ud = fs.mkdtempSync(path.join(os.tmpdir(), 'ktc-'));
  const ch = spawn(CHROME, ['--headless=new', `--remote-debugging-port=${port}`, `--user-data-dir=${ud}`, '--ignore-gpu-blocklist', '--no-first-run', '--hide-scrollbars', `--window-size=${o.w || 384},${o.h || 782}`, 'about:blank'], { stdio: 'ignore' });
  let ws = null;
  const close = async () => { try { if (ws) ws.close(); } catch (e) {} try { ch.kill(); } catch (e) {} await sleep(300); try { fs.rmSync(ud, { recursive: true, force: true }); } catch (e) {} };
  try {
    let ver; for (let i = 0; i < 50 && !ver; i++) { try { ver = await (await fetch(`http://127.0.0.1:${port}/json/list`)).json(); } catch (e) { await sleep(200); } }
    if (!ver) throw new Error('Chrome antwortet nicht');
    const tgt = ver.find(t => t.type === 'page');
    ws = new WebSocket(tgt.webSocketDebuggerUrl); await new Promise((r, j) => { ws.onopen = r; ws.onerror = j; });
    let id = 0; const pend = {}; const errs = [];
    ws.onmessage = (m) => { const d = JSON.parse(m.data); if (d.id && pend[d.id]) { pend[d.id](d); delete pend[d.id]; } else if (d.method === 'Runtime.exceptionThrown') errs.push(d.params.exceptionDetails.text + ' ' + ((d.params.exceptionDetails.exception || {}).description || '').slice(0, 200)); };
    const cmd = (method, params = {}) => new Promise((res, rej) => { const i = ++id; pend[i] = (d) => d.error ? rej(new Error(method + ' ' + JSON.stringify(d.error))) : res(d.result); ws.send(JSON.stringify({ id: i, method, params })); });
    const ev = async (fn, arg) => { const r = await cmd('Runtime.evaluate', { expression: `(${fn})(${JSON.stringify(arg)})`, awaitPromise: true, returnByValue: true }); if (r.exceptionDetails) throw new Error(JSON.stringify(r.exceptionDetails).slice(0, 400)); return r.result.value; };
    await cmd('Runtime.enable'); await cmd('Page.enable');
    await cmd('Emulation.setDeviceMetricsOverride', { width: o.w || 384, height: o.h || 782, deviceScaleFactor: 2, mobile: true });
    await cmd('Emulation.setTouchEmulationEnabled', { enabled: true, maxTouchPoints: 5 });
    await cmd('Page.addScriptToEvaluateOnNewDocument', { source: INIT });
    if (o.pre) await cmd('Page.addScriptToEvaluateOnNewDocument', { source: o.pre });
    if (o.kev) await cmd('Page.addScriptToEvaluateOnNewDocument', { source: 'window.__KEV=' + JSON.stringify(o.kev) + ';' });
    await cmd('Page.navigate', { url });
    for (let i = 0; i < 150; i++) { await sleep(200); const g = await ev(() => !document.getElementById('splash') && !!window.__kt).catch(() => false); if (g) break; }
    await sleep(800);
    await ev(() => new Promise((r) => { if (window.KT_SONGS) return r(); const s = document.createElement('script'); s.src = 'songs.js'; s.onload = r; document.head.appendChild(s); }));
    const shot = async (file) => { const r = await cmd('Page.captureScreenshot', { format: 'png' }); fs.writeFileSync(file, Buffer.from(r.data, 'base64')); };
    const setNotes = (rows, theme, setj) => ev(([rows, theme, setj]) => {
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
    return { ev, cmd, shot, setNotes, songRows, errs, close };
  } catch (e) { await close(); throw e; }
}
// run(fn): fn bekommt open, Fehler beenden mit Code 1, Chrome wird in jedem Fall geschlossen
async function run(fn) {
  const opened = [];
  const op = async (u, o) => { const c = await open(u, o); opened.push(c); return c; };
  let code = 0;
  try { await fn(op); } catch (e) { console.error('FEHLER', e.message); code = 1; }
  finally { for (const c of opened) await c.close(); }
  process.exit(code);
}
module.exports = { open, run, sleep };
