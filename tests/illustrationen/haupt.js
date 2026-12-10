/* Einstieg: ?b=1 (Hände), ?b=2 (See unten), ?b=4 (Mondsee), ?b=s (Startbild) */
import { W, H, PW, PH, leinwand } from './gemeinsam.js';
import { mondsee, seeUnten } from './mondsee.js';
import { haende } from './haende.js';
import { start } from './start.js';

const b = new URLSearchParams(location.search).get('b') || '1';
document.body.style.cssText = `margin:0;background:#08070E;width:${W}px;height:${H}px;overflow:hidden;position:relative`;
function ebene(z) {
  const c = leinwand(PW, PH);
  c.style.cssText = `position:absolute;left:0;top:0;width:${W}px;height:${H}px;z-index:${z}`;
  document.body.appendChild(c); return c;
}

(async () => {
  try {
    await document.fonts.load('600 100px Outfit').catch(() => {});
    if (b === '4') mondsee(ebene(1));
    else if (b === '2') seeUnten(ebene(1));
    else if (b === 's') await start(ebene);
    else await haende(ebene);
    window.__fertig = true;
  } catch (e) { window.__fehler = String(e && e.stack || e); }
})();
