/* Klavier Trainer: Sprachschicht (Paket E, 26.12.2026).
   Der deutsche Text ist der Schlüssel, Deutsch ist der Rückfall. Im deutschen Betrieb tut diese Datei nichts
   außer die Sprache zu bestimmen: kein Beobachter, kein Wörterbuch, keine Arbeit je Bild.
   Im englischen Betrieb lädt sie sprache/en.js, übersetzt alle festen Texte der Seite (Textknoten, aria-label,
   title, placeholder, alt, data-cap, Seitentitel) und danach alles, was Skripte einsetzen, über einen
   MutationObserver (läuft vor dem Malen). Texte auf Zeichenflächen laufen über KTt(text).
   Sprachwahl: Adresse (?sprache=en oder de) vor gespeicherter Wahl (kt:sprache) vor Automatik.
   Prüfwerkzeuge: tests/sprache/ernte.js und pruefen.js. ?sprache=ernte sammelt nur und ändert nichts. */
(function (root) {
'use strict';

/* ===== Die zwei Schalter. Beide AUS: dann ändert sich für niemanden etwas, Englisch gibt es nur über die Adresse. ===== */
var AUTOMATIK = false;   /* Sprache nach Gerätesprache wählen, solange nichts gespeichert ist (Deutsch bei deutschem Gerät, sonst Englisch) */
var ZEILE = false;       /* Zeile „Sprache“ in den Einstellungen zeigen */

var SPRACHEN = { de: 'de-DE', en: 'en-US' };
var doc = typeof document !== 'undefined' ? document : null;
function gleich(s) { return s; }

function wahl() {
  var q = null, g = null;
  try { var m = /[?&]sprache=([a-z]+)/i.exec(root.location.search); if (m) q = m[1].toLowerCase(); } catch (e) {}
  if (q === 'ernte' || (q && SPRACHEN[q])) return q;
  try { g = root.localStorage.getItem('kt:sprache'); } catch (e) {}
  if (g && SPRACHEN[g]) return g;
  if (AUTOMATIK) { try { var l = (root.navigator.languages && root.navigator.languages[0]) || root.navigator.language || 'de'; return /^de\b/i.test(l) ? 'de' : 'en'; } catch (e) {} }
  return 'de';
}
var modus = wahl(), ernten = modus === 'ernte', ziel = ernten ? 'en' : modus;

var K = root.KTSprache = {
  sprache: ernten ? 'de' : modus, en: modus === 'en', gebiet: SPRACHEN[ernten ? 'de' : modus] || 'de-DE',
  AUTOMATIK: AUTOMATIK, ZEILE: ZEILE, aktiv: false,
  t: gleich, woerterbuch: function () {}, offen: function () { return []; }, ernte: function () { return []; },
  setze: function (l) {
    if (!SPRACHEN[l]) return;
    try { root.localStorage.setItem('kt:sprache', l); } catch (e) {}
    try { var e2 = JSON.parse(root.localStorage.getItem('kt:settings:v3') || 'null'); if (e2 && typeof e2 === 'object') { e2.nameStyle = l === 'en' ? 'en' : 'de'; root.localStorage.setItem('kt:settings:v3', JSON.stringify(e2)); } } catch (e) {}   /* Notennamen ziehen mit: H oder B */
    var u = root.location.href.replace(/([?&])sprache=[^&#]*&?/, '$1').replace(/[?&](#|$)/, '$1');
    if (u === root.location.href) root.location.reload(); else root.location.replace(u);
  }
};
root.KTt = gleich;

/* Zeile „Sprache“ in den Einstellungen: fehlt sie (alte Seite), passiert nichts */
function zeile() {
  var z = doc.getElementById('rowSprache'), s = doc.getElementById('sSprache');
  if (!z || !s) return;
  s.value = K.sprache; s.onchange = function () { K.setze(this.value); };
  if (ZEILE) z.style.display = '';
}
if (doc) { if (doc.readyState === 'loading') doc.addEventListener('DOMContentLoaded', zeile); else zeile(); }

if (modus === 'de') return;   /* Deutsch: hier ist Schluss */

/* ===================== ab hier nur Englisch (oder Ernte) ===================== */
var W = new Map(), KOPF = new Map(), ALLG = [], CACHE = new Map(), AUSG = new Set(), EIGEN = new Set(), EIGEN_RE = [], AUSLASSEN = '';
var OFFEN = new Map(), ERNTE = new Map(), STAND = typeof WeakMap !== 'undefined' ? new WeakMap() : null;
var RE_B = /[A-Za-z\u00C0-\u024F]/;
var RE_ZAHL = '(-?\\d{1,3}(?:\\.\\d{3})+|-?\\d+(?:[.,]\\d+)?)', RE_ZEIT = '(\\d+:\\d\\d(?::\\d\\d)?)';
var ATTR = ['aria-label', 'title', 'placeholder', 'alt', 'data-cap'];
var AUS = { SCRIPT: 1, STYLE: 1, NOSCRIPT: 1, TEXTAREA: 1, script: 1, style: 1 };
var INL = { B: 1, STRONG: 1, I: 1, EM: 1, U: 1, SPAN: 1, SMALL: 1, A: 1, KBD: 1, SUP: 1, SUB: 1, MARK: 1, CODE: 1, ABBR: 1 };

function norm(s) { return s.replace(/\s+/g, ' ').trim(); }
function zahlEn(v) { return /^-?\d{1,3}(\.\d{3})+$/.test(v) ? v.replace(/\./g, ',') : v.replace(',', '.'); }
function zahlWert(v) { return parseFloat(/^-?\d{1,3}(\.\d{3})+$/.test(v) ? v.replace(/\./g, '') : v.replace(',', '.')); }

/* Muster: Schlüssel mit Platzhaltern. {n} {m} {z} (auch {n2}) = Zahl, {t} = Zeit 1:23, alles andere = freier Text,
   der selbst übersetzt wird; {=x} bleibt, wie er ist (Namen). Im Wert: {n|Einzahl|Mehrzahl} wählt nach der Zahl. */
function baue(key, val) {
  var namen = [];
  var re = '^' + key.replace(/[.*+?^$()|[\]\\]/g, '\\$&').replace(/\{(=?)([A-Za-z]\w*)\}/g, function (_, roh, n) {
    var art = /^[nmz]\d*$/.test(n) ? 'n' : /^t\d*$/.test(n) ? 't' : 'x';
    namen.push({ n: n, roh: !!roh, art: art });
    return art === 'n' ? RE_ZAHL : art === 't' ? RE_ZEIT : '(.+?)';
  }) + '$';
  return { re: new RegExp(re), namen: namen, val: val, key: key };
}
function wende(m, mu) {
  var w = {}, z = {};
  for (var i = 0; i < mu.namen.length; i++) {
    var p = mu.namen[i], v = m[i + 1];
    if (p.art === 'n') { w[p.n] = zahlEn(v); z[p.n] = zahlWert(v); }
    else if (p.art === 'x' && !p.roh) { var u = ueb(v); w[p.n] = u === null ? v : u; }   /* unbekannte Namen (eigene Stücke) bleiben, wie sie sind */
    else w[p.n] = v;
  }
  if (typeof mu.val === 'function') return mu.val(w, z);
  return mu.val.replace(/\{(\w+)\|([^|}]*)\|([^}]*)\}/g, function (_, n, ein, mehr) { return z[n] === 1 ? ein : mehr; })
    .replace(/\{=?(\w+)\}/g, function (_, n) { return w[n] !== undefined ? w[n] : _; });
}
function muster(k) {
  var l = KOPF.get(k.slice(0, 3)), i, m;
  if (l) for (i = 0; i < l.length; i++) { m = l[i].re.exec(k); if (m) return wende(m, l[i]); }
  for (i = 0; i < ALLG.length; i++) { m = ALLG[i].re.exec(k); if (m) return wende(m, ALLG[i]); }
  return null;
}
/* Kern: normalisierter deutscher Text hinein, englischer heraus, null = unbekannt */
function ueb(k) {
  var r = W.get(k); if (r !== undefined) return r;
  r = CACHE.get(k); if (r !== undefined) return r === 0 ? null : r;
  if (AUSG.has(k) || EIGEN.has(k) || !RE_B.test(k)) return k;
  r = muster(k);
  if (r === null) for (var i = 0; i < EIGEN_RE.length; i++) if (EIGEN_RE[i].test(k)) { r = k; break; }
  if (r === null) r = zerlegt(k);
  if (CACHE.size > 6000) CACHE.clear();
  CACHE.set(k, r === null ? 0 : r);
  if (r !== null) merk(r);
  return r;
}
/* Rückfall für zusammengesetzte Texte: gleicher Text ohne Schlusspunkt oder „ …“, sonst Satz für Satz (nur wenn jeder Satz bekannt ist) */
function teil(k) { var r = W.get(k); if (r !== undefined) return r; r = CACHE.get(k); if (r !== undefined) return r === 0 ? null : r; if (!RE_B.test(k) || EIGEN.has(k)) return k; r = muster(k); if (r === null) r = zerlegt(k); return r; }
function zerlegt(k) {
  var m = /^(.*[^ .…])( ?…|\.|:)$/.exec(k), r;
  if (m) { r = teil(m[1]); if (r !== null) return r.replace(/[.:]$/, '') + m[2]; }
  var t = k.split(/([.!?…])\s+/); if (t.length < 3) return null;
  var o = [];
  for (var i = 0; i < t.length; i += 2) { var satz = t[i] + (t[i + 1] || ''); if (!satz) continue; r = teil(satz); if (r === null) { TEILFEHL = satz; return null; } o.push(r); }
  return o.join(' ');
}
var TEILFEHL = '';
function merk(r) { if (AUSG.size > 20000) AUSG.clear(); AUSG.add(r); }
function fehl(k, wo) { var z = k.replace(/\d+([.,:]\d+)*/g, '0'); if (!OFFEN.has(z) && OFFEN.size < 2000) OFFEN.set(z, { text: k, wo: typeof wo === 'string' ? wo : ort(wo) }); }   /* Zahlen zählen nicht als neuer Text */
function ort(el) {
  if (!el || !el.tagName) return '';
  var s = '', n = 0;
  while (el && el.tagName && n++ < 4) { s = el.tagName.toLowerCase() + (el.id ? '#' + el.id : el.className && typeof el.className === 'string' ? '.' + el.className.trim().split(/\s+/).slice(0, 2).join('.') : '') + (s ? ' > ' + s : ''); if (el.id) break; el = el.parentNode; }
  return s;
}
function sammle(k, art, wo, fehlt) { if (!ERNTE.has(k)) ERNTE.set(k, { text: k, art: art, wo: ort(wo), fehlt: fehlt }); }

/* Ganzer Text mit Rand: Leerraum außen bleibt, mehrzeilige Texte (pre-line) zeilenweise */
function text(s, wo, art) {
  var k = norm(s); if (!k) return null;
  TEILFEHL = ''; var r = ueb(k);
  if (ernten) { sammle(k, art || 'text', wo, r === null); return null; }
  if (r === null) {
    if (s.indexOf('\n') >= 0) { var z = s.split('\n'), ok = false; for (var i = 0; i < z.length; i++) { var kz = norm(z[i]); if (kz.length > 1 && RE_B.test(kz)) { var rz = ueb(kz); if (rz !== null) { z[i] = rz; ok = true; } else fehl(kz, wo); } } return ok ? z.join('\n') : null; }
    fehl(TEILFEHL && k.indexOf(TEILFEHL) >= 0 && TEILFEHL !== k ? TEILFEHL : k, wo); TEILFEHL = ''; return null;
  }
  if (r === k) return null;
  return /^\s*/.exec(s)[0] + r + /\s*$/.exec(s)[0];
}

/* ---- Seite ---- */
function tText(n) {
  var s = n.data; if (s.length < 2 || !RE_B.test(s)) return;
  if (STAND.get(n) === s) return;
  var r = text(s, n.parentNode);
  if (r !== null) { STAND.set(n, r); n.data = r; }
}
function tAttr(el, a) {
  var v = el.getAttribute(a); if (!v || v.length < 2 || !RE_B.test(v)) return;
  var r = text(v, el, a);
  if (r !== null) el.setAttribute(a, r);
}
function attrs(el) { for (var i = 0; i < ATTR.length; i++) if (el.hasAttribute(ATTR[i])) tAttr(el, ATTR[i]); }

/* Einheit: ein Satz, den Auszeichnungen (<b>, <span> …) in mehrere Textknoten teilen. Schlüssel: Text mit <1>…</1> für das
   erste Kind-Element, <br> für Umbrüche. Die Elemente selbst bleiben erhalten (Kennungen, Verweise aus dem Code), nur die Reihenfolge
   und die Texte dazwischen ändern sich. Gibt es keinen Eintrag für die Einheit, werden die Teile einzeln übersetzt. */
function einheitText(el) {
  var c = el.childNodes, s = '', nr = 0, hatT = false, hatE = false;
  for (var i = 0; i < c.length; i++) {
    var n = c[i];
    if (n.nodeType === 3) { s += n.data; if (!hatT && RE_B.test(n.data)) hatT = true; }
    else if (n.nodeType === 1) {
      if (n.tagName === 'BR') { s += '<br>'; continue; }
      if (!INL[n.tagName] || n.children.length) return null;
      nr++; hatE = true; s += '<' + nr + '>' + n.textContent + '</' + nr + '>';
    }
  }
  return hatT && (hatE || s.indexOf('<br>') >= 0) && s.length < 900 ? norm(s) : null;
}
function einheit(el) {
  var k = einheitText(el); if (k === null) return false;
  var r = W.get(k); if (r === undefined) { r = CACHE.get(k); if (r === undefined) { r = muster(k); if (CACHE.size > 6000) CACHE.clear(); CACHE.set(k, r === null ? 0 : r); } else if (r === 0) r = null; }
  if (ernten) { sammle(k, 'einheit', el, r === null); return false; }
  if (r === null) return false;
  if (STAND.get(el) === r) return true;
  var kinder = [], c = el.childNodes, i;
  for (i = 0; i < c.length; i++) if (c[i].nodeType === 1 && c[i].tagName !== 'BR') kinder.push(c[i]);
  var frag = doc.createDocumentFragment(), re = /<(\d+)>([\s\S]*?)<\/\1>|<br>/g, pos = 0, m;
  function txt(t) { if (t) { var tn = doc.createTextNode(t); STAND.set(tn, t); merk(norm(t)); frag.appendChild(tn); } }
  while ((m = re.exec(r))) {
    txt(r.slice(pos, m.index)); pos = m.index + m[0].length;
    if (m[0] === '<br>') frag.appendChild(doc.createElement('br'));
    else { var e = kinder[+m[1] - 1]; if (e) { if (norm(e.textContent) !== norm(m[2])) { e.textContent = m[2]; if (e.firstChild) STAND.set(e.firstChild, m[2]); } merk(norm(m[2])); attrs(e); frag.appendChild(e); } }
  }
  txt(r.slice(pos));
  STAND.set(el, r);
  while (el.firstChild) el.removeChild(el.firstChild);
  el.appendChild(frag);
  return true;
}
function geh(el) {
  if (AUS[el.tagName]) return;
  if (AUSLASSEN && el.matches && el.matches(AUSLASSEN)) return;
  attrs(el);
  if (el.firstElementChild && einheit(el)) return;
  for (var n = el.firstChild; n; n = n.nextSibling) { if (n.nodeType === 3) tText(n); else if (n.nodeType === 1) geh(n); }
}
function knoten(n) {
  var p = n.parentNode; if (!p || p.nodeType !== 1 || AUS[p.tagName]) return;
  var s = n.data; if (s.length < 2 || !RE_B.test(s) || STAND.get(n) === s) return;
  if (AUSLASSEN && p.closest && p.closest(AUSLASSEN)) return;
  if (p.firstElementChild && einheit(p)) return;
  tText(n);
}
function beob(recs) {
  for (var i = 0; i < recs.length; i++) {
    var r = recs[i];
    if (r.type === 'characterData') { if (r.target.nodeType === 3) knoten(r.target); }
    else if (r.type === 'attributes') { if (!AUSLASSEN || !r.target.closest || !r.target.closest(AUSLASSEN)) tAttr(r.target, r.attributeName); }
    else { var ad = r.addedNodes; for (var j = 0; j < ad.length; j++) { var a = ad[j]; if (a.nodeType === 3) knoten(a); else if (a.nodeType === 1 && a.isConnected !== false) { if (!AUSLASSEN || !a.parentNode || !a.parentNode.closest || !a.parentNode.closest(AUSLASSEN)) geh(a); } } }
  }
}

/* Texte für Zeichenflächen und Meldungsfenster: KTt('Text') */
function t(s) {
  if (typeof s !== 'string' || s.length < 2 || !RE_B.test(s)) return s;
  var r = text(s, 'Zeichenfläche', 'flaeche');
  return r === null ? s : r;
}

K.woerterbuch = function (sprache, d) {
  if (sprache !== ziel || K.aktiv) return;
  var tx = d.texte || {}, k;
  for (k in tx) if (Object.prototype.hasOwnProperty.call(tx, k)) {
    var v = tx[k], nk = norm(k);
    if (/\{=?[A-Za-z]\w*\}/.test(nk)) { var mu = baue(nk, v), kopf = nk.split('{')[0]; if (kopf.length >= 3) { var l = KOPF.get(kopf.slice(0, 3)); if (!l) KOPF.set(kopf.slice(0, 3), l = []); l.push(mu); } else ALLG.push(mu); }
    else { W.set(nk, v); if (typeof v === 'string') AUSG.add(norm(v)); }
  }
  (d.eigen || []).forEach(function (e) { EIGEN.add(norm(e)); });
  (d.eigenMuster || []).forEach(function (e) { EIGEN_RE.push(e instanceof RegExp ? e : new RegExp(e)); });
  AUSLASSEN = (d.auslassen || []).join(',');
  K.aktiv = true; K.t = t; root.KTt = t;
  if (!ernten) { K.noten = d.noten || null; K.wochentage = d.wochentage || null; K.titel = function (s2) { var r2 = ueb(norm(String(s2))); return r2 === null ? String(s2) : r2; }; }
  if (!ernten) {
    if (d.noten) root.KTNoten = d.noten;
    ['alert', 'confirm', 'prompt'].forEach(function (f) { var alt = root[f]; if (typeof alt === 'function') root[f] = function (a, b) { return alt.call(root, t(String(a)), b); }; });
  }
  if (!doc) return;
  if (!ernten) doc.documentElement.lang = sprache;
  geh(doc.documentElement);
  new MutationObserver(beob).observe(doc.documentElement, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ATTR });
};
K.eigen = function (liste) { (liste || []).forEach(function (e) { EIGEN.add(norm(String(e))); }); CACHE.clear(); };
K.offen = function () { var o = []; OFFEN.forEach(function (e) { if (!EIGEN.has(e.text)) o.push({ text: e.text, wo: e.wo }); }); return o; };
K.ernte = function () { var o = []; ERNTE.forEach(function (e) { o.push(e); }); return o; };
K.kennt = function (s) { return ueb(norm(String(s))) !== null; };
K.ueb = function (s) { return ueb(norm(String(s))); };
K.leeren = function () { OFFEN.clear(); ERNTE.clear(); };
K.pruefWerte = function () {   /* englische Ausgaben, die zugleich deutsche Schlüssel mit anderer Bedeutung sind: würden doppelt übersetzt */
  var o = []; W.forEach(function (v, k) { if (typeof v === 'string' && v !== k) { var z = W.get(norm(v)); if (z !== undefined && z !== v && z !== norm(v)) o.push(k + ' -> ' + v + ' -> ' + z); } }); return o;
};

/* Wörterbuch laden: beim ersten Seitenaufbau noch vor dem <body>, damit nichts Deutsches gemalt wird */
if (doc) {
  var cs = doc.currentScript, src = 'sprache/' + ziel + '.js';
  if (cs && !cs.async && !cs.defer && doc.readyState === 'loading') doc.write('<script src="' + src + '"><\/script>');
  else { var sc = doc.createElement('script'); sc.src = src; (doc.head || doc.documentElement).appendChild(sc); }
}
})(typeof window !== 'undefined' ? window : globalThis);
