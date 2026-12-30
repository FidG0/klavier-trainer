/* Klavier Trainer: Rechtsseiten in der App (Datenschutz, Nutzungsbedingungen mit Widerruf, Impressum, Nennungen und Lizenzen).
   Die Texte liegen in ktrecht-de.js und ktrecht-en.js und werden erst beim Öffnen geladen (auch ohne Netz, aus dem Offline-Speicher).
   Die Angaben zum Anbieter kommen nur aus ktanbieter.js. Fehlt dort etwas, gilt eine Seite als nicht fertig: Die App zeigt dann
   keinen Link dorthin, und es erscheint nie ein Platzhalter.
   Diese Datei läuft auch allein in recht.html (öffentliche Adresse der Texte für Google Play). */
(function () {
'use strict';
var SEITEN = ['datenschutz', 'nutzung', 'impressum', 'lizenzen'];
/* was ausgefüllt sein muss, damit eine Seite gezeigt wird */
var NOETIG = {
  impressum: ['name', 'anschrift', 'email', 'telefon'],
  nutzung: ['name', 'anschrift', 'email', 'telefon', 'adresse', 'stand'],
  datenschutz: ['name', 'anschrift', 'email', 'telefon', 'adresse', 'stand', 'aufsicht', 'webanbieter'],
  lizenzen: []
};
var TEXT = {}, WARTEN = {}, offenS = null, vorher = null;

/* Die eine Stelle für die Sprache der Rechtsseiten: Englisch, wenn die Seite auf Englisch steht, sonst Deutsch */
function sprache() { return /^en/i.test(document.documentElement.lang || '') ? 'en' : 'de'; }

function A() { return window.KT_ANBIETER || {}; }
function wert(k) { var v = A()[k]; return Array.isArray(v) ? v.filter(function (z) { return String(z || '').trim(); }) : (v == null ? '' : String(v).trim()); }
function da(k) {
  var v = wert(k);
  if (k === 'webanbieter') return v === 'cloudflare' || v === 'github';
  if (k === 'stand') return !!datum(v, 'de');
  if (k === 'adresse') return /^https:\/\/\S+$/.test(v);
  if (k === 'email') return /^\S+@\S+\.\S+$/.test(v);
  return Array.isArray(v) ? v.length > 0 : v.length > 0;
}
function fertig(s) { return !!NOETIG[s] && NOETIG[s].every(da); }
function fehlt(s) { return (NOETIG[s] || []).filter(function (k) { return !da(k); }); }

var MON = { de: ['Januar', 'Februar', 'März', 'April', 'Mai', 'Juni', 'Juli', 'August', 'September', 'Oktober', 'November', 'Dezember'],
  en: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'] };
function datum(v, l) {
  var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(v || ''); if (!m || +m[2] < 1 || +m[2] > 12 || +m[3] < 1 || +m[3] > 31) return '';
  return l === 'en' ? +m[3] + ' ' + MON.en[+m[2] - 1] + ' ' + m[1] : +m[3] + '. ' + MON.de[+m[2] - 1] + ' ' + m[1];
}
function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }

/* Bedingungen für Absätze, die nur manchmal gelten (Zeile beginnt mit ?name oder ?!name) */
function gilt(k) {
  if (k === 'cloudflare' || k === 'github') return wert('webanbieter') === k;
  if (k === 'steuer') return da('ustid') || da('wid');
  if (k === 'online') return A().kuendigenInApp === true;
  return da(k);
}
/* Platzhalter {name}: allein in einer Zeile mehrzeilig, im Satz mit Komma. Gibt null zurück, wenn etwas fehlt. */
function fuelle(zeile, l) {
  var ok = true, allein = /^\{[a-z]+\}$/.test(zeile.trim());
  var t = esc(zeile).replace(/\{([a-z]+)\}/g, function (_, k) {
    var v = k === 'stand' ? datum(wert('stand'), l) : wert(k);
    if (Array.isArray(v)) v = v.map(esc).join(allein ? '\n' : ', '); else v = esc(v);
    if (!v) ok = false;
    return v;
  });
  return ok ? t : null;
}
function inline(t) {
  return t.replace(/\*\*([^*]+)\*\*/g, '<b>$1</b>')
    .replace(/\[([^\]]+)\]\((https:\/\/[^)\s]+)\)/g, function (_, a, u) { return '<a href="' + u + '" target="_blank" rel="noopener">' + a + '</a>'; })
    .replace(/(^|[\s(])(https:\/\/[^\s<)]+[^\s<).,;:])/g, function (_, v, u) { return v + '<a href="' + u + '" target="_blank" rel="noopener">' + u.replace(/^https:\/\/(www\.)?/, '').replace(/\/$/, '') + '</a>'; })
    .replace(/(^|[\s(:])([A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[a-z]{2,})/g, function (_, v, m) { return v + '<a href="mailto:' + m + '">' + m + '</a>'; });
}
/* kleiner Umsetzer für die Texte: Überschriften mit #, Listen mit 1. oder -, Tabellen mit |, fett mit **, sonst Absätze.
   Gibt null zurück, wenn ein Platzhalter leer bliebe. */
function html(quelle, l) {
  var aus = [], fehl = false, nr = 0;
  String(quelle).replace(/\r/g, '').split(/\n\s*\n/).forEach(function (b) {
    b = b.replace(/^\n+|\s+$/g, ''); if (!b) return;
    var bed = /^\?(!?)([a-z]+)\s+/.exec(b);
    if (bed) { if (gilt(bed[2]) === !!bed[1]) return; b = b.slice(bed[0].length); }
    if (b === '{lizenztexte}') { aus.push('<div class="kr-liz" role="group"></div><pre class="kr-wort" hidden></pre>'); return; }
    var z = [];
    b.split('\n').forEach(function (x) { var f = fuelle(x, l); if (f === null) { fehl = true; return; } f.split('\n').forEach(function (y) { z.push(y); }); });
    if (!z.length) return;
    var k = /^(#{1,3}) (.*)$/.exec(z[0]);
    if (k && z.length === 1) {
      var n = k[1].length + 1, t = k[2];
      if (n === 2) nr = 0;   /* neuer Hauptteil (zum Beispiel die Widerrufsbelehrung): Zählung beginnt neu */
      if (n === 3 && /^\d+\. /.test(t)) t = (++nr) + '. ' + t.replace(/^\d+\. /, '');   /* durchzählen, damit ein ausgeblendeter Abschnitt keine Lücke lässt */
      aus.push('<h' + n + '>' + inline(t) + '</h' + n + '>'); return;
    }
    if (z.every(function (x) { return /^\d+\. /.test(x); })) { aus.push('<ol>' + z.map(function (x) { return '<li>' + inline(x.replace(/^\d+\. /, '')) + '</li>'; }).join('') + '</ol>'); return; }
    if (z.every(function (x) { return /^- /.test(x); })) { aus.push('<ul>' + z.map(function (x) { return '<li>' + inline(x.slice(2)) + '</li>'; }).join('') + '</ul>'); return; }
    if (z.every(function (x) { return /^\|.*\|$/.test(x); })) {
      var r = z.filter(function (x) { return !/^\|[\s|:-]+\|$/.test(x); }).map(function (x) { return x.slice(1, -1).split('|').map(function (c) { return c.trim(); }); });
      aus.push('<div class="kr-tab"><table>' + r.map(function (c, i) { return '<tr>' + c.map(function (v) { return (i ? '<td>' : '<th>') + inline(v) + (i ? '</td>' : '</th>'); }).join('') + '</tr>'; }).join('') + '</table></div>'); return;
    }
    aus.push('<p>' + z.map(inline).join('<br>') + '</p>');
  });
  return fehl ? null : aus.join('\n');
}

/* Texte einer Sprache laden (eigene Datei je Sprache) */
function lade(l, dann) {
  if (TEXT[l]) { dann(true); return; }
  if (WARTEN[l]) { WARTEN[l].push(dann); return; }
  WARTEN[l] = [dann];
  var s = document.createElement('script'); s.src = 'ktrecht-' + l + '.js';
  var ende = function (ok) { var w = WARTEN[l] || []; WARTEN[l] = null; w.forEach(function (f) { f(ok && !!TEXT[l]); }); };
  s.onload = function () { ende(true); }; s.onerror = function () { if (s.parentNode) s.parentNode.removeChild(s); ende(false); };
  document.head.appendChild(s);
}
function titel(s, l) { var t = TEXT[l] && TEXT[l][s]; return t ? t.titel : ''; }
/* fertiger Text einer Seite oder null (nicht geladen, nicht fertig, Platzhalter offen) */
function seite(s, l) {
  var t = TEXT[l] && TEXT[l][s]; if (!t || !fertig(s)) return null;
  var h = html(t.text, l); if (h === null || /\{[a-z]+\}|\[[A-ZÄÖÜ][A-ZÄÖÜ ,'-]{3,}\]/.test(h.replace(/<[^>]+>/g, ''))) return null;
  return h;
}

/* Lizenztexte im Wortlaut: Knöpfe, der Text wird beim Antippen aus der Datei neben der App geladen */
function lizenzKnoepfe(wurzel, l) {
  var box = wurzel.querySelector('.kr-liz'), pre = wurzel.querySelector('.kr-wort'), T = TEXT[l] || {}; if (!box || !pre) return;
  box.setAttribute('aria-label', T.wortlaut || '');
  (T.dateien || []).forEach(function (q) {
    var b = document.createElement('button'); b.type = 'button'; b.textContent = q[0]; b.setAttribute('aria-pressed', 'false'); box.appendChild(b);
    b.onclick = function () {
      var zu = b.classList.contains('on');
      Array.prototype.forEach.call(box.children, function (x) { x.classList.toggle('on', x === b && !zu); x.setAttribute('aria-pressed', x === b && !zu ? 'true' : 'false'); });
      pre.hidden = zu; if (zu) return; pre.textContent = T.laedt || '…'; pre.scrollTop = 0;
      (window.KTNetz ? KTNetz.hol : fetch)(q[1] + '.txt').then(function (r) { if (!r.ok) throw new Error('HTTP ' + r.status); return r.text(); })
        .then(function (x) { if (b.classList.contains('on')) { pre.textContent = x; try { pre.scrollIntoView({ block: 'nearest' }); } catch (e) {} } })
        .catch(function () { if (b.classList.contains('on')) pre.textContent = T.ohneNetz || ''; });
    };
  });
}

/* Aussehen: wie die Einstellungen (gleiche Farben und Schriften der App, mit Ersatzwerten für recht.html) */
var CSS = '.krecht{position:fixed;inset:0;z-index:70;background:linear-gradient(180deg,#1A1529,#120F1D);color:var(--tx,#F5F0E8);display:flex;flex-direction:column;font:400 14.5px/1.55 var(--ui,var(--sans,system-ui,sans-serif))}' +
  '.krecht[hidden]{display:none}' +
  '.kr-kopf{flex:none;display:flex;align-items:center;gap:4px;padding:calc(8px + env(safe-area-inset-top)) 12px 8px max(20px,env(safe-area-inset-left));border-bottom:1px solid var(--stroke,rgba(206,184,255,.16))}' +
  '.kr-zu{flex:none;width:44px;height:44px;margin-left:-10px;border:0;border-radius:14px;background:none;box-shadow:none;outline:none;color:var(--pril,#CEB8FF);display:grid;place-items:center;cursor:pointer;-webkit-tap-highlight-color:transparent}' +
  '.kr-zu:focus-visible{outline:2px solid var(--pril,#CEB8FF);outline-offset:-4px}' +
  '.kr-zu svg{width:22px;height:22px}' +
  '.krecht .kr-kopf h3{margin:0;font:600 20px/1.2 var(--ui,var(--sans,system-ui,sans-serif));font-style:normal;letter-spacing:0;color:var(--tx,#F5F0E8);min-width:0;overflow-wrap:anywhere}' +
  '.kr-text{flex:1;min-height:0;overflow:auto;-webkit-overflow-scrolling:touch;padding:14px max(20px,env(safe-area-inset-right)) calc(28px + env(safe-area-inset-bottom)) max(20px,env(safe-area-inset-left));outline:none}' +
  '.kr-in{max-width:620px;margin:0 auto;color:var(--tx2,#A9A2BB);overflow-wrap:break-word}' +
  '.kr-in h2{margin:30px 0 8px;padding-top:18px;border-top:1px solid var(--stroke,rgba(206,184,255,.16));font:600 19px/1.25 var(--ui,var(--sans,system-ui,sans-serif));color:var(--tx,#F5F0E8)}.kr-in h2:first-child{margin-top:4px;padding-top:0;border-top:0}' +
  '.kr-in h3{margin:22px 0 6px;font:600 15.5px/1.3 var(--sans,system-ui,sans-serif);color:var(--pril,#CEB8FF)}' +
  '.kr-in h4{margin:16px 0 4px;font:600 14.5px/1.3 var(--sans,system-ui,sans-serif);color:var(--tx,#F5F0E8)}' +
  '.kr-in p{margin:0 0 10px}.kr-in b{font-weight:600;color:var(--tx,#F5F0E8)}' +
  '.kr-in ol,.kr-in ul{margin:0 0 10px;padding-left:22px}.kr-in li{margin:0 0 4px}' +
  '.kr-in a{color:var(--pril,#CEB8FF);text-underline-offset:3px;overflow-wrap:anywhere}' +
  '.kr-tab{overflow-x:auto;margin:0 0 12px;border:1px solid var(--stroke,rgba(206,184,255,.16));border-radius:12px}' +
  '.kr-tab table{border-collapse:collapse;width:100%;font-size:13px;line-height:1.35}.kr-tab th,.kr-tab td{text-align:left;vertical-align:top;padding:8px 10px;border-bottom:1px solid var(--stroke,rgba(206,184,255,.16))}' +
  '.kr-tab th{color:var(--tx,#F5F0E8);font-weight:600}.kr-tab tr:last-child td{border-bottom:0}' +
  '.kr-liz{display:flex;flex-wrap:wrap;gap:8px;margin:4px 0 12px}' +
  '.kr-liz button{min-height:40px;padding:0 14px;border-radius:999px;border:1px solid var(--stroke2,rgba(206,184,255,.26));background:rgba(206,184,255,.08);color:var(--tx,#F5F0E8);font:600 13.5px var(--sans,system-ui,sans-serif);cursor:pointer}' +
  '.kr-liz button.on{background:rgba(164,120,255,.28);border-color:rgba(196,160,255,.85)}' +
  '.kr-wort{margin:0 0 12px;padding:12px;max-height:52vh;overflow:auto;border-radius:12px;border:1px solid var(--stroke,rgba(206,184,255,.16));background:rgba(8,7,14,.45);font:400 11.5px/1.45 ui-monospace,Menlo,Consolas,monospace;color:var(--tx2,#A9A2BB);white-space:pre-wrap;overflow-wrap:anywhere}' +
  '.kr-leer{margin:24px 0;text-align:center}';
function stil() { if (document.getElementById('krstil')) return; var s = document.createElement('style'); s.id = 'krstil'; s.textContent = CSS; document.head.appendChild(s); }

function fuell(wurzel, s, l) {
  var h = seite(s, l), T = TEXT[l] || {};
  wurzel.innerHTML = '<div class="kr-in">' + (h !== null ? h : '<p class="kr-leer">' + esc(TEXT[l] ? (T.nochNicht || '') : (l === 'en' ? 'This text could not be loaded. Please check your connection.' : 'Der Text konnte nicht geladen werden. Bitte prüf deine Verbindung.')) + '</p>') + '</div>';
  if (h !== null) lizenzKnoepfe(wurzel, l);
}

/* Seite als Blatt über der App öffnen */
function zeige(s) {
  if (SEITEN.indexOf(s) < 0 || !fertig(s)) return false;
  stil();
  var l = sprache(), el = document.getElementById('rsheet');
  if (!el) {
    el = document.createElement('div'); el.id = 'rsheet'; el.className = 'krecht'; el.hidden = true;
    el.setAttribute('role', 'dialog'); el.setAttribute('aria-modal', 'true'); el.setAttribute('aria-labelledby', 'rtitel');
    el.innerHTML = '<div class="kr-kopf"><button type="button" class="kr-zu" id="rzu"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg></button><h3 id="rtitel"></h3></div><div class="kr-text" id="rtext" tabindex="-1"></div>';
    document.body.appendChild(el);
    el.querySelector('#rzu').onclick = zu;
    el.addEventListener('keydown', function (e) { if (e.key === 'Escape') { e.stopPropagation(); zu(); } });
  }
  if (el.hidden) vorher = document.activeElement;
  offenS = s; el.hidden = false;
  var txt = el.querySelector('#rtext'), kopf = el.querySelector('#rtitel'), knopf = el.querySelector('#rzu');
  knopf.setAttribute('aria-label', l === 'en' ? 'Back' : 'Zurück');
  kopf.textContent = titel(s, l); txt.innerHTML = ''; txt.scrollTop = 0;
  lade(l, function () { if (offenS !== s) return; kopf.textContent = titel(s, l); fuell(txt, s, l); });
  try { knopf.focus({ preventScroll: true, focusVisible: false }); } catch (e) {}
  return true;
}
function zu() {
  var el = document.getElementById('rsheet'); if (!el || el.hidden) return false;
  el.hidden = true; offenS = null;
  try { if (vorher && vorher.focus) vorher.focus({ preventScroll: true }); } catch (e) {} vorher = null;
  return true;
}
function offen() { var el = document.getElementById('rsheet'); return !!el && !el.hidden; }

/* recht.html: dieselbe Seite allein, ohne die App darunter */
function allein(wurzel, s, kopf) {
  stil(); var l = sprache();
  lade(l, function () {
    var ok = SEITEN.indexOf(s) >= 0;
    if (kopf) kopf.textContent = ok ? titel(s, l) : '';
    if (ok && titel(s, l)) document.title = titel(s, l) + ' · Klavier Trainer';
    if (ok) fuell(wurzel, s, l); else wurzel.innerHTML = '';
  });
}

window.KTRecht = {
  seiten: SEITEN, sprache: sprache, fertig: fertig, fehlt: fehlt, zeige: zeige, zu: zu, offen: offen, allein: allein, lade: lade,
  titel: titel, seite: seite, html: html,
  /* ktrecht-de.js und ktrecht-en.js melden hier ihre Texte an */
  text: function (l, t) { TEXT[l] = t; },
  /* kurzer Name für Links in der App, ohne die Textdatei zu laden */
  name: function (s) { var en = sprache() === 'en'; return { datenschutz: en ? 'Privacy' : 'Datenschutz', nutzung: en ? 'Terms of use' : 'Nutzungsbedingungen', impressum: en ? 'Legal notice' : 'Impressum', lizenzen: en ? 'Credits and licences' : 'Nennungen und Lizenzen' }[s] || ''; }
};
})();
