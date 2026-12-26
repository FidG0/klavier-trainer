// Ernte: sammelt jeden Text der App und sagt, welche im Wörterbuch (sprache/en.js) noch fehlen.
//   node tests/sprache/ernte.js [App-Ordner] [--aus liste.json] [--nur-statisch] [--alles]
// 1. Rundgang auf Deutsch durch alle Ansichten (tests/sprache/rundgang.js). Die Sprachschicht läuft dabei im Modus ?sprache=ernte:
//    sie sieht jeden Textknoten und jedes Attribut, auch unsichtbare, ändert aber nichts.
// 2. Statische Ernte: Zeichenketten mit deutschen Wörtern aus index.html, app.js und kt*.js (seltene Meldungen, Fehler, Hinweise).
// Ausgabe: Zahl der Texte, die fehlenden mit Fundort. Exit 1, wenn im Rundgang Texte fehlen. Statische Funde sind Kandidaten
// (auch Wörter aus dem Code können darunter sein): was kein Text der Oberfläche ist, kommt in tests/sprache/kein-text.txt.
const fs = require('fs'), path = require('path'), vm = require('vm'), os = require('os');
const arg = process.argv.slice(2), opt = n => { const i = arg.indexOf(n); if (i < 0) return null; const v = arg[i + 1]; arg.splice(i, 2); return v; };
const aus = opt('--aus'), nurStat = arg.includes('--nur-statisch'), alles = arg.includes('--alles');
const APP = path.resolve(arg.find(a => !a.startsWith('--')) || path.join(__dirname, '..', '..'));

/* die Schicht ohne Browser laden: dieselbe Suche wie in der App */
function schicht() {
  const w = { location: { search: '?sprache=en', href: '' }, localStorage: { getItem: () => null, setItem() {} }, navigator: {}, Map, Set, WeakMap, RegExp, Object, parseFloat, String };
  w.window = w; w.globalThis = w; vm.createContext(w);
  vm.runInContext(fs.readFileSync(path.join(APP, 'ktsprache.js'), 'utf8'), w);
  vm.runInContext(fs.readFileSync(path.join(APP, 'sprache', 'en.js'), 'utf8'), w);
  return w.KTSprache;
}
const KEIN = new Set((fs.existsSync(path.join(__dirname, 'kein-text.txt')) ? fs.readFileSync(path.join(__dirname, 'kein-text.txt'), 'utf8') : '').split('\n').map(s => s.trim()).filter(s => s && !s.startsWith('//')));

/* ---------- statische Ernte ---------- */
const DE = /[äöüÄÖÜß]|\b(der|die|das|und|oder|nicht|ist|ein|eine|dein|deine|du|mit|für|auf|noch|nur|wird|kann|zum|zur|von|im|den|dem|hier|jetzt|bitte|kein|keine|alle|mehr|zu|wie|was|wenn|dann|auch|es|sich|aus|bei|nach|vor|über|unter|neu|neue|weiter|zurück|fertig|spielen|üben|lied|lieder|stück|stücke|ton|töne|hand|hände|taste|tasten|noten|fehler|tempo|start|pause|ende|teil|stufe|sterne|stern|tag|tage|woche|min|sek)\b/i;
function sieht(s) {   /* sieht aus wie ein Text der Oberfläche */
  s = s.trim(); if (s.length < 3 || !/[A-Za-zÄÖÜäöüß]{3}/.test(s)) return false;
  if (/^[a-z0-9_.#:\-\/\[\]=,*>()'" ]+$/.test(s) && !/ /.test(s)) return false;           /* Kennung, Klasse, Schlüssel */
  if (/[{};]|rgba?\(|px\b|^#|^\.|\.(js|json|png|webp|mp3|m4a|woff2|bin|wasm)\b|^https?:|^\w+\(|=>|\bfunction\b|\bvar\b|==|\+\+|^kt:|^[a-z]+:[a-z]/.test(s)) return false;
  if (/^[a-z]+([A-Z][a-z]+)+$/.test(s)) return false;                                      /* camelCase */
  if (/^(M|m|L|l|C|c|Z|z|H|h|V|v)[\d .,\-]+/.test(s) && /\d/.test(s) && !/[a-zäöü]{4}/.test(s)) return false;   /* SVG-Pfad */
  return DE.test(s) || /^[A-ZÄÖÜ][a-zäöüß]+([ ,.:!?][\s\S]*)?$/.test(s);
}
function ausHtml(h, datei, zeile, o) {
  h.replace(/\s(aria-label|title|placeholder|alt|data-cap|data-t)=(?:"([^"]*)"|'([^']*)')/g, (_, a, x, y) => { o.push({ text: x || y || '', wo: datei + ':' + zeile + ' @' + a }); return _; });
  h.replace(/<(script|style)[\s\S]*?<\/\1>/g, ' ').split(/<[^>]*>/).forEach(t => { t = ent(t).replace(/\s+/g, ' ').trim(); if (t) o.push({ text: t, wo: datei + ':' + zeile }); });
}
function ent(t) { return t.replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&shy;/g, ''); }
function ausJs(src, datei, o, z0) {
  let i = 0, zeile = z0 || 1, n = src.length, teile = [], letzt = null, zw = '';
  const ab = () => { if (!teile.length) return; let s = ''; teile.forEach(t => { s += t; }); ausHtml(s, datei, letzt, o); teile = []; };
  while (i < n) {
    const c = src[i];
    if (c === '\n') { zeile++; zw += c; i++; continue; }
    if (c === '/' && src[i + 1] === '/') { while (i < n && src[i] !== '\n') i++; continue; }
    if (c === '/' && src[i + 1] === '*') { const e = src.indexOf('*/', i + 2); const k = src.slice(i, e < 0 ? n : e + 2); zeile += (k.match(/\n/g) || []).length; i = e < 0 ? n : e + 2; continue; }
    if (c === '/' && /[=(,:;!&|?{}\[\n]\s*$/.test(src.slice(Math.max(0, i - 12), i))) { let j = i + 1, kl = false; for (; j < n && src[j] !== '\n'; j++) { if (src[j] === '\\') { j++; continue; } if (src[j] === '[') kl = true; else if (src[j] === ']') kl = false; else if (src[j] === '/' && !kl) break; } if (src[j] === '/') { zw += ' R '; i = j + 1; continue; } }
    if (c === "'" || c === '"' || c === '`') {
      let j = i + 1, s = ''; for (; j < n && src[j] !== c; j++) { if (src[j] === '\\') { const x = src[j + 1]; s += x === 'n' ? '\n' : x === 'u' ? String.fromCharCode(parseInt(src.substr(j + 2, 4), 16)) : x === 'x' ? String.fromCharCode(parseInt(src.substr(j + 2, 2), 16)) : x; j += x === 'u' ? 5 : x === 'x' ? 3 : 1; continue; } if (src[j] === '\n') zeile++; s += src[j]; }
      if (c === '`') s = s.replace(/\$\{[^}]*\}/g, '{x}');
      if (teile.length && /^\s*\+\s*$/.test(zw)) teile.push(s);
      else if (teile.length && zw.length < 160 && /^\s*\+[^;'"`]*\+\s*$/.test(zw) && !/\bfunction\b|=>|[{}]/.test(zw)) teile.push('{x}', s);
      else { ab(); teile = [s]; }
      letzt = zeile; zw = ''; i = j + 1; continue;
    }
    zw += c; i++;
  }
  ab();
}
function statisch() {
  const o = [], html = fs.readFileSync(path.join(APP, 'index.html'), 'utf8').replace(/<style[\s\S]*?<\/style>/g, m => m.replace(/[^\n]/g, ''));
  let z = 1, pos = 0; const re = /<script(?![^>]*\bsrc=)[^>]*>([\s\S]*?)<\/script>/g; let m;
  while ((m = re.exec(html))) { const davor = html.slice(pos, m.index); davor.split('\n').forEach((l, k) => ausHtml(l, 'index.html', z + k, o)); z += (davor.match(/\n/g) || []).length; ausJs(m[1], 'index.html', o, z); z += (m[0].match(/\n/g) || []).length; pos = m.index + m[0].length; }
  html.slice(pos).split('\n').forEach((l, k) => ausHtml(l, 'index.html', z + k, o));
  fs.readdirSync(APP).filter(f => /^(app|kt[a-z0-9]+)\.js$/.test(f) && f !== 'ktstage3d.js' && f !== 'ktsprache.js').forEach(f => ausJs(fs.readFileSync(path.join(APP, f), 'utf8'), f, o));
  const seen = new Map();
  o.forEach(e => { let t = e.text.replace(/\s+/g, ' ').trim().replace(/^(\{x\}\s*)+|(\s*\{x\})+$/g, m2 => /\S/.test(m2.replace(/\{x\}/g, '')) ? m2 : m2.replace(/\{x\}/g, '\u0001')).trim(); if (!sieht(t.replace(/\u0001|\{x\}/g, ' '))) return; if (!seen.has(t)) seen.set(t, { text: t, wo: e.wo }); });
  return [...seen.values()];
}
/* ein statischer Fund gilt als gedeckt, wenn die Schicht ihn (oder ihn mit Beispielwerten) übersetzen kann */
function gedeckt(K, t) {
  const kern = t.replace(/\u0001/g, ' ').replace(/\s+/g, ' ').trim();
  const proben = [kern, kern.replace(/\{x\}/g, '3'), kern.replace(/\{x\}/g, 'Abc'), kern.replace(/\{x\}/g, '1:23')];
  if (/\u0001/.test(t)) proben.push(t.replace(/^\u0001/, '3').replace(/\u0001$/, '3').replace(/\u0001/g, '3').replace(/\{x\}/g, '3'), t.replace(/\u0001/g, 'Abc ').replace(/\{x\}/g, 'Abc').trim(), t.replace(/\u0001/g, ' Abc').replace(/\{x\}/g, '3').trim());
  if (proben.some(p => { p = p.replace(/\s+/g, ' ').trim(); return p && K.kennt(p); })) return true;
  /* Satzteile einzeln (Text um ein Element herum) */
  const st = kern.split(/\{x\}/).map(s => s.trim()).filter(s => /[A-Za-zÄÖÜäöüß]{2}/.test(s));
  return st.length > 1 && st.every(s => K.kennt(s));
}

(async () => {
  const K = schicht(); let rot = 0, dyn = [], fehler = [];
  if (!nurStat) {
    const lauf = require('./rundgang');
    const r = await lauf({ app: APP, sprache: 'ernte', log: s => console.log(s) }); dyn = r.ernte; fehler = r.fehler;
    console.log('Rundgang: ' + r.stopps.length + ' Halte, ' + dyn.length + ' verschiedene Texte' + (fehler.length ? ', ' + fehler.length + ' Schritte mit Fehler:' : ''));
    fehler.forEach(f => console.log('  ! ' + f));
  }
  /* Einheiten (Satz mit Auszeichnung) gelten als gedeckt, wenn die Einheit oder alle ihre Teile bekannt sind: die Teile stehen selbst in der Liste */
  const dynFehlt = dyn.filter(e => e.art !== 'einheit' && !K.kennt(e.text));
  const stat = statisch().filter(e => !KEIN.has(e.text.replace(/\u0001/g, ' ').trim())), dynSet = new Set(dyn.map(e => e.text));
  const statFehlt = stat.filter(e => !dynSet.has(e.text) && !gedeckt(K, e.text));
  const zeig = e => '  ' + JSON.stringify(e.text.replace(/\u0001/g, ' … ').trim()) + '   [' + (e.halt ? e.halt + ', ' : '') + (e.art && e.art !== 'text' ? e.art + ', ' : '') + e.wo + ']';
  if (!nurStat) { console.log('\nIm Rundgang gesehen, fehlt im Wörterbuch: ' + dynFehlt.length); dynFehlt.forEach(e => console.log(zeig(e))); rot += dynFehlt.length; }
  console.log('\nIm Quelltext gefunden, fehlt im Wörterbuch (Kandidaten): ' + statFehlt.length); statFehlt.forEach(e => console.log(zeig(e)));
  const doppelt = K.pruefWerte(); if (doppelt.length) { console.log('\nEnglischer Wert ist zugleich deutscher Schlüssel (würde doppelt übersetzt): ' + doppelt.length); doppelt.forEach(d => console.log('  ' + d)); rot += doppelt.length; }
  const gesamt = new Set([...dyn.filter(e => e.art !== 'einheit').map(e => e.text), ...stat.map(e => e.text)]);
  console.log('\nTexte gesamt: ' + gesamt.size + ' (Rundgang ' + dyn.length + ', Quelltext ' + stat.length + '), offen: ' + (dynFehlt.length + statFehlt.length) + ' (Rundgang ' + dynFehlt.length + ', Quelltext ' + statFehlt.length + ')');
  const ziel = aus || path.join(os.tmpdir(), 'kt-ernte.json');
  fs.writeFileSync(ziel, JSON.stringify({ app: APP, rundgang: dyn, quelltext: stat, fehltRundgang: dynFehlt, fehltQuelltext: statFehlt, einheiten: dyn.filter(e => e.art === 'einheit') }, null, 1));
  console.log('Liste: ' + ziel);
  process.exitCode = rot || (alles && statFehlt.length) ? 1 : 0;
})();
