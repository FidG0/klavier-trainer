// Wird vor ein Prüfskript geladen (node -r): Zeichenbefehle an den Grafikchip fallen weg. Ohne Grafikkarte kosten sie fast die ganze
// Laufzeit, und Prüfungen, die nur Abläufe und Werte ansehen, brauchen kein Bild. Nicht für Prüfungen mit Bildvergleich.
const { chromium } = require('playwright'), start = chromium.launch.bind(chromium);
const ohne = () => { for (const G of [window.WebGL2RenderingContext, window.WebGLRenderingContext]) if (G) for (const k of ['drawArrays', 'drawElements', 'drawArraysInstanced', 'drawElementsInstanced']) if (G.prototype[k]) G.prototype[k] = function () {}; };
chromium.launch = async (...a) => { const b = await start(...a), neu = b.newContext.bind(b); b.newContext = async (...x) => { const c = await neu(...x); await c.addInitScript(ohne); return c; }; return b; };
