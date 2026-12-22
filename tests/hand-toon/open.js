// Spielansicht mit eingebautem Stück öffnen, deterministisch schrittweise
const { chromium } = require('playwright');
module.exports = async function open(url, opt = {}) {
  const b = await chromium.launch({ args: ['--no-sandbox', '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const c = await b.newContext({ viewport: { width: 384, height: 782 }, deviceScaleFactor: opt.dpr || 2.81, isMobile: true, hasTouch: true });
  if (opt.seed) await c.addInitScript(() => { let a = 1; Math.__seed = (s) => { a = s >>> 0; }; Math.random = () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; });
  await c.addInitScript(() => { try { localStorage.setItem('kt:onb', '1'); localStorage.setItem('kt:fxlvl', 'hoch'); } catch (e) {} });
  const pg = await c.newPage(); const errs = []; pg.on('pageerror', e => errs.push(String(e))); pg.on('console', m => { if (m.type() === 'error') errs.push(m.text()); });
  if (opt.clock) { await pg.clock.install({ time: 0 }); }
  await pg.goto(url, { waitUntil: 'commit' });
  await pg.waitForSelector('#splash', { state: 'detached', timeout: 30000 }).catch(() => {});
  await pg.waitForTimeout(800);
  await pg.evaluate((s) => { window.__song = s; }, opt.song || 1);
  await pg.evaluate(async (theme) => {
    await new Promise((r) => { const s = document.createElement('script'); s.src = 'songs.js'; s.onload = r; document.head.appendChild(s); });
    const L = window.KT_SONGS[window.__song|0];
    const K = window.__kt;
    K.S.demo = false;
    K.setNotes(L.n.map(r => ({ s: r[0], e: r[1], p: r[2], a: 0.8, h: r[3], f: 0, hx: false })));
    K.set3d(1); if (theme) K.setTheme(theme);
    document.getElementById('empty').style.display = 'none'; document.body.classList.remove('home-on'); K.dirty();
  }, opt.theme || null);
  await pg.waitForTimeout(1500);
  if (opt.clock) { await pg.clock.pauseAt(60000); }
  return { b, c, pg, errs };
};
