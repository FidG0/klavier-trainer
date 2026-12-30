/* Klavier Trainer: Sicherung (22.12.2026). Speichert erkannte Noten, Sterne, Übungszeit, Favoriten und Farbwelten als eine Datei und spielt sie wieder ein.
   Videos sind nicht drin (zu groß): nach dem Einspielen steht dort „Video fehlt“, dieselbe Datei neu gewählt findet ihre Noten und Sterne von selbst wieder.
   Der Abo-Stand wird nie gesichert oder eingespielt. Alles aus der Datei wird geprüft, weil sie von irgendwoher kommen kann.
   Schalter: S.set.sich (seit 26.12. Standard an, Marvins Ja zur Prüfung vom 25.12.), für einen Aufruf ?sich=0 oder 1. */
(function () {
'use strict';
var $ = function (id) { return document.getElementById(id); };
var PRO = ['kt:song:v7:', 'kt:prog:', 'kt:prog:s1:', 'kt:prog:s2:', 'kt:prog:s3:', 'kt:stufe:', 'kt:tonart:', 'kt:thumb:', 'kt:theme:', 'kt:themeauto:'], KOE = ['kt:koennen:', 'kt:koennen:s1:', 'kt:koennen:s2:', 'kt:koennen:s3:'], KENN = 'klavier-trainer-sicherung', MAX = 12e6;
function get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
function obj(t) { try { var o = JSON.parse(t); return o && typeof o === 'object' ? o : null; } catch (e) { return null; } }
function z(x) { return typeof x === 'number' && isFinite(x); }
function num(x, lo, hi, d) { x = +x; return isFinite(x) ? Math.max(lo, Math.min(hi, x)) : d; }
function txt(x, n) { return typeof x === 'string' ? x.slice(0, n) : ''; }
/* 27.12. (Runde 7): Die Liste kommt von der App (KTCore.libLies). Ist kt:lib unlesbar und der Speicher voll, zeigt die App eine neu aufgebaute Liste aus dem
   Arbeitsspeicher: Vorher las die Sicherung dann eine leere Liste, und ein Einspielen schrieb nur die Lieder der Datei zurück (die übrigen fehlten in der Liste). */
function lib() { var a = null; try { if (window.KTCore && window.KTCore.libLies) a = window.KTCore.libLies(); } catch (e) { a = null; } if (!Array.isArray(a)) a = obj(get('kt:lib')); return Array.isArray(a) ? a.filter(function (x) { return x && typeof x.id === 'string' && x.id; }) : []; }

function beiseite() { var a = obj(get('kt:lib:kaputt')); return Array.isArray(a) ? a.filter(function (x) { return x && typeof x === 'object' && typeof x.id === 'string' && x.id; }).slice(0, 200) : []; }
function bauen() {
  var L = lib(), d = { art: KENN, v: 1, am: new Date().toISOString(), lieder: L, tage: obj(get('kt:days')) || {}, ziel: get('kt:goal'), favoriten: obj(get('kt:fav')) || [], erfolge: obj(get('kt:erfolge')) || [], lektionen: obj(get('kt:lekt')) || [], lektionenGesehen: obj(get('kt:lekt:gesehen')) || [], daten: {} };
  /* 26.12. (Endprüfung 5): beim Start beiseitegelegte Lieder (kt:lib:kaputt) und eine unlesbare Liste (kt:lib:unlesbar) kommen mit, samt Noten und Sternen.
     Vorher fehlten sie in der Sicherung, obwohl die App sagt, sie seien weiter gespeichert. */
  var B = beiseite(), U = get('kt:lib:unlesbar');
  if (B.length) d.beiseite = B; if (U != null && U.length <= 2e6) d.unlesbar = U;
  L.concat(B).forEach(function (x) { PRO.concat(KOE).forEach(function (p) { var w = get(p + x.id); if (w != null) d.daten[p + x.id] = w; }); });
  return d;
}
/* nur bekannte Felder mit geprüftem Typ übernehmen */
function lied(x) {
  if (!x || typeof x !== 'object' || !txt(x.id, 400) || /^Sammlung - lektion-/.test(x.id)) return null;   /* Lektionen sind keine eigenen Stücke */
  var o = { id: txt(x.id, 400), name: txt(x.name, 200) || 'Ohne Namen', file: txt(x.file, 300), size: num(x.size, 0, 1e11, 0), type: /^(video|audio)\/[\w.+-]+$/.test(x.type) ? x.type : 'video/mp4', t: num(x.t, 0, Date.now(), 0), added: num(x.added, 0, Date.now(), 0),
    got: num(x.got, 0, 9999, 0), tot: num(x.tot, 0, 9999, 0), diff: Math.round(num(x.diff, 0, 3, 0)), cur: Math.round(num(x.cur, 0, 999, 0)), saved: false };
  if (Array.isArray(x.secs)) o.secs = x.secs.slice(0, 200).map(function (q) { return Math.round(num(q, 0, 2, 0)); });
  if (Array.isArray(x.secT)) o.secT = x.secT.slice(0, 200).map(function (q) { return num(q, 0, 1e5, 0); });
  if (x.dur != null) o.dur = num(x.dur, 0, 1e5, 0); if (x.pos != null) o.pos = num(x.pos, 0, 1e5, 0);
  return o;
}
function wertOk(p, w) {
  if (typeof w !== 'string' || w.length > 4e6) return false;
  if (p === 'kt:thumb:') return w.length < 2e5 && /^data:image\/(jpeg|webp|png);base64,[A-Za-z0-9+\/=]+$/.test(w);
  if (p === 'kt:theme:' || p === 'kt:themeauto:') return /^[a-z]{2,20}$/.test(w);
  if (p === 'kt:stufe:') return /^[123]$/.test(w);
  if (p === 'kt:tonart:') return /^-?[1-6]$/.test(w);
  var o = obj(w); if (!o) return false;
  if (o.sm === 1 && p === 'kt:song:v7:') return true;
  if (p.indexOf('kt:prog:') === 0) return !!o.st && typeof o.st === 'object' && z(o.n) && Object.keys(o.st).every(function (k) { return /^(all|\d{1,3})[LRB]$/.test(k) && z(o.st[k]) && o.st[k] >= 0 && o.st[k] <= 3; });
  return Array.isArray(o.n) && o.n.length > 0 && o.n.every(function (q) { return Array.isArray(q) && z(q[0]) && z(q[1]) && q[0] >= 0 && q[1] > q[0] && q[1] <= 1e5 && z(q[2]) && q[2] % 1 === 0 && q[2] >= 0 && q[2] <= 127 && (q[3] == null || z(q[3])) && (q[4] == null || q[4] === 'L' || q[4] === 'R') && (q[5] == null || typeof q[5] === 'number'); });
}
/* Sterne aus der Datei auf erlaubte Felder kürzen, dazu die früheren Einteilungen */
function reinStand(b) {
  var ein = function (q) { if (!q || !q.st || typeof q.st !== 'object' || !(q.n > 0) || q.n > 999) return null; var st = {}; Object.keys(q.st).forEach(function (k) { var w = Math.round(num(q.st[k], 0, 3, 0)); if (/^(all|\d{1,3})[LRB]$/.test(k) && w) st[k] = w; });
    var o = { n: q.n, st: st }; if (Array.isArray(q.t) && q.t.length === q.n && q.t.every(z)) o.t = q.t.slice(); return o; };
  var o = ein(b); if (!o) return null; var v = (Array.isArray(b.v) ? b.v : []).map(ein).filter(Boolean).slice(0, 4); if (v.length) o.v = v; return o;
}
/* gleiche Einteilung wie in app.js progPasst: gleich viele Teile und kein Anfang mehr als 2 s verschoben. Ohne Anfänge (vor dem 25.12.) zählt die Zahl */
function gleich(a, b) { return a.n === b.n && (!a.t || !b.t || a.t.every(function (x, i) { return Math.abs(x - b.t[i]) <= 2; })); }
/* Sterne zusammenführen: je Teil und Hand der bessere Wert. 26.12.: ist das Stück in der Datei anders eingeteilt, wandern die Sterne an ihre Stelle im Stück
   (vorher landeten sie bei gleicher Teilzahl am falschen Teil, sonst gingen sie verloren), und die Einteilung der Datei bleibt aufgehoben. null = nichts zu tun */
function sterne(hier, datei, ende) {
  var a = obj(hier), b = reinStand(obj(datei)), mehr = false, neu = false; if (!b) return null;
  if (!a || !a.st || typeof a.st !== 'object' || !Object.keys(a.st).length) return Object.keys(b.st).length ? { p: b, mehr: true } : null;
  if (!Array.isArray(a.t) || a.t.length !== a.n || !a.t.every(z)) delete a.t;
  var T = (a.t || []).map(function (x, i) { return { s: x, e: i + 1 < a.t.length ? a.t[i + 1] : Math.max(ende || 0, x + 8) }; });
  [b].concat(b.v || []).forEach(function (q) {
    var st = gleich(a, q) ? q.st : q === b ? window.KTCore.progUm(q, T) : {};
    Object.keys(st).forEach(function (k) { if (st[k] > (+a.st[k] || 0)) { a.st[k] = st[k]; mehr = true; } });
    var v = Array.isArray(a.v) ? a.v : [];
    if (!gleich(a, q) && Object.keys(q.st).length && v.length < 4 && !v.some(function (w) { return w && w.st && gleich(w, q); })) { a.v = v.concat([{ n: q.n, t: q.t || null, st: q.st }]); neu = true; }
  });
  return mehr || neu ? { p: a, mehr: mehr } : null;
}
/* Ende des Stücks in Sekunden, für den letzten Teil */
function ende(sk, x) { var o = obj(get(sk)), e = +(x && x.dur) || 0; if (o && Array.isArray(o.n)) o.n.forEach(function (q) { if (q[1] > e) e = q[1]; }); return e; }
/* Einspielen ergänzt nur: Vorhandenes bleibt, bei den Sternen gewinnt je Teil und Hand der bessere Stand, bei der Übungszeit je Tag der größere Wert */
function einspielen(d) {
  if (!d || d.art !== KENN || d.v !== 1 || !Array.isArray(d.lieder) || !d.daten || typeof d.daten !== 'object') throw new Error('Das ist keine Sicherung vom Klavier Trainer.');
  var L = lib(), da = Object.create(null), neu = 0, besser = 0, aus = 0, voll = false; L.forEach(function (x) { da[x.id] = x; });
  var put = function (k, w) { try { localStorage.setItem(k, w); return true; } catch (e) { voll = true; return false; } };
  /* beiseitegelegte Lieder aus der Datei kommen wie die anderen durch die Prüfung (lied) und damit geheilt zurück in die Liste */
  /* 26.12. (Prüfung 2, K6): Hier stand slice(0, 150). Was in einer Sicherung mit mehr Einträgen dahinter lag, fiel weg, ohne gezählt zu werden („aus: 0“).
     Jetzt gehen alle durch die Schleife (die neuesten zuerst), und was nicht mehr in die Liste passt, wird als fehlend gemeldet. Die Obergrenze schützt nur vor Unsinn */
  aus += Math.max(0, d.lieder.length - 1000);
  d.lieder.slice(0, 1000).concat(Array.isArray(d.beiseite) ? d.beiseite.slice(0, 200) : []).map(lied).filter(Boolean).filter(function (x, i, a) { for (var j = 0; j < i; j++) if (a[j].id === x.id) return false; return true; }).sort(function (a, b) { return b.t - a.t; }).forEach(function (x) {
    var sk = 'kt:song:v7:' + x.id, pk = 'kt:prog:' + x.id, alt = da[x.id];
    if (!alt) {
      if (L.length >= 150 || !wertOk('kt:song:v7:', d.daten[sk]) || ((obj(d.daten[sk]) || {}).sm === 1 && !/^Sammlung - [a-z0-9-]+\.wav:/.test(x.id)) || !put(sk, d.daten[sk])) { aus++; return; }
      L.push(x); da[x.id] = x; neu++;
    }
    var E = ende(sk, alt || x), m = wertOk('kt:prog:', d.daten[pk]) ? sterne(get(pk), d.daten[pk], E) : null;
    if (m && put(pk, JSON.stringify(m.p)) && alt && m.mehr) { alt.got = Object.keys(m.p.st).reduce(function (s, k) { return s + (k === 'allB' ? 0 : m.p.st[k]); }, 0); if (m.p.n > 0) alt.tot = m.p.n * 9; besser++; }
    ['kt:prog:s1:', 'kt:prog:s2:', 'kt:prog:s3:'].forEach(function (p) { var w = d.daten[p + x.id]; w = wertOk(p, w) && sterne(get(p + x.id), w, E); if (w && put(p + x.id, JSON.stringify(w.p)) && alt && w.mehr) { w = w.p; var g = Object.keys(w.st).reduce(function (s, k) { return s + (k === 'allB' ? 0 : +w.st[k] || 0); }, 0); if (g > (alt.got || 0)) { alt.got = g; if (w.n > 0) alt.tot = w.n * 9; } } });
    /* 30.12.: knifflige Stellen, Tempo und Auffrischen (ktkoennen.js prüft jedes Feld selbst) */
    if (window.KTKoennen) KOE.forEach(function (p) { var w = d.daten[p + x.id]; if (typeof w !== 'string' || w.length > 4e5) return; w = KTKoennen.misch(obj(get(p + x.id)), obj(w)); if (w) put(p + x.id, JSON.stringify(w)); });
    /* 30.12. eigene Finger (ktfinger.js): neue Stücke bringen sie in ihren Noten mit, ein vorhandenes ohne eigene Finger bekommt sie dazu */
    if (alt && window.KTFinger) { var hs = obj(get(sk)), ds = obj(d.daten[sk]), fw = ds && KTFinger.rein(ds.fw); if (hs && hs.n && fw && fw.length && !(hs.fw && hs.fw.length)) { hs.fw = fw; if (put(sk, JSON.stringify(hs)) && window.KTCore.S.songId === x.id) window.KTCore.S.fwl = fw; } }
    ['kt:stufe:', 'kt:tonart:', 'kt:theme:', 'kt:themeauto:', 'kt:thumb:'].forEach(function (p) { if (get(p + x.id) == null && wertOk(p, d.daten[p + x.id])) put(p + x.id, d.daten[p + x.id]); });
  });
  L.sort(function (a, b) { return (b.t || 0) - (a.t || 0); }); put('kt:lib', JSON.stringify(L));
  /* 26.12. (F33): mitzählen, was außer den Liedern dazukam. Vorher hieß es „Alles war schon da“, obwohl Übungszeit und Lektions-Sterne kamen */
  var tage = 0, lekt = false;
  var T = obj(get('kt:days')) || {}; Object.keys(d.tage || {}).forEach(function (k) { if (/^\d{4}-\d{1,2}-\d{1,2}$/.test(k)) { var w = num(d.tage[k], 0, 86400, 0); if (w > (+T[k] || 0) + 0.5) tage++; T[k] = Math.max(+T[k] || 0, w); } }); put('kt:days', JSON.stringify(T));
  var F = obj(get('kt:fav')); F = Array.isArray(F) ? F : []; (Array.isArray(d.favoriten) ? d.favoriten : []).forEach(function (id) { if (typeof id === 'string' && da[id] && F.indexOf(id) < 0) F.push(id); }); put('kt:fav', JSON.stringify(F.slice(0, 100)));
  var E = obj(get('kt:erfolge')); if (Array.isArray(d.erfolge) && d.erfolge.length) { E = Array.isArray(E) ? E : []; d.erfolge.slice(0, 100).forEach(function (e) { if (typeof e === 'string' && /^[a-z]+\d+$/.test(e) && E.indexOf(e) < 0) E.push(e); }); put('kt:erfolge', JSON.stringify(E)); }
  var K = obj(get('kt:lekt')), M = Array.isArray(d.lektionen) ? d.lektionen : []; K = Array.isArray(K) ? K : []; if (M.length) put('kt:lekt', JSON.stringify([0, 1, 2, 3, 4].map(function (i) { var a = num(K[i], 0, 3, 0), b = Math.round(num(M[i], 0, 3, 0)); if (b > a) lekt = true; return Math.max(a, b); })));
  /* 26.12.: ohne Mikrofon angesehene Lektionen (kt:lekt:gesehen) kommen mit, sonst begänne der Lernweg auf dem neuen Handy von vorn */
  var G = obj(get('kt:lekt:gesehen')), GM = Array.isArray(d.lektionenGesehen) ? d.lektionenGesehen : []; G = Array.isArray(G) ? G : []; if (GM.some(Boolean)) put('kt:lekt:gesehen', JSON.stringify([0, 1, 2, 3, 4].map(function (i) { return G[i] || GM[i] ? 1 : 0; })));
  if (typeof d.unlesbar === 'string' && d.unlesbar.length <= 2e6 && get('kt:lib:unlesbar') == null) put('kt:lib:unlesbar', d.unlesbar);   /* nur aufheben, gelesen wird daraus nichts */
  if (!get('kt:goal') && /^(5|10|15|20|30)$/.test(d.ziel)) put('kt:goal', d.ziel);
  return { neu: neu, besser: besser, aus: aus, voll: voll, tage: tage, lekt: lekt };
}

function sagen(t) { $('sichinfo').textContent = t; }
function sichern() {
  var d = bauen(), n = d.lieder.length + (d.beiseite ? d.beiseite.length : 0); if (!n && !Object.keys(d.tage).length && !d.lektionen.length) { sagen('Noch nichts zum Sichern.'); return; }
  var name = 'Klavier-Trainer-Sicherung-' + d.am.slice(0, 10) + '.json', blob = new Blob([JSON.stringify(d)], { type: 'application/json' });
  if (window.KTNative && window.KTExport.nativ(blob, name, 'share', sagen)) return;
  var u = URL.createObjectURL(blob), a = document.createElement('a'); a.href = u; a.download = name; document.body.appendChild(a); a.click(); a.remove(); setTimeout(function () { URL.revokeObjectURL(u); }, 30000);
  sagen((n ? n + (n === 1 ? ' Lied' : ' Lieder') : 'Lektionen und Übungszeit') + ' gesichert. Die Datei liegt in deinen Downloads.');
}
function holen(f) {
  if (!f) return; if (f.size > MAX) { sagen('Diese Datei ist zu groß für eine Sicherung.'); return; }
  var fr = new FileReader(); fr.onerror = function () { sagen('Die Datei ließ sich nicht lesen.'); };
  fr.onload = function () {
    var r; try { r = einspielen(obj(String(fr.result))); } catch (e) { sagen(/Sicherung/.test(e.message) ? e.message : 'Die Sicherung ist beschädigt und wurde nicht ganz übernommen.'); return; }
    window.KTCore.libNeu();
    var t = [r.neu ? r.neu + (r.neu === 1 ? ' Lied' : ' Lieder') + ' zurückgeholt' : '', r.besser ? r.besser + '-mal bessere Sterne übernommen' : '', r.tage ? (r.tage === 1 ? 'Übungszeit von einem Tag ergänzt' : 'Übungszeit von ' + r.tage + ' Tagen ergänzt') : '', r.lekt ? 'Sterne aus den Lektionen übernommen' : ''].filter(Boolean).join(', ') || (r.aus ? 'Nichts Neues übernommen' : 'Alles war schon da');
    sagen(t + '.' + (r.neu ? ' Wähle das Video beim Öffnen einmal neu aus, die Noten sind schon da.' : '') + (r.aus ? ' ' + r.aus + (r.aus === 1 ? ' Lied fehlt' : ' Lieder fehlen') + ', weil höchstens 150 Platz haben oder die Noten dazu nicht in der Datei sind.' : '') + (r.voll ? ' Der Speicher ist voll, ein Teil fehlt.' : ''));
  };
  fr.readAsText(f);
}
function init() {
  var K = window.KTCore, row = $('rowsich'); if (!K || !row) return;
  row.hidden = K.S.set.sich === false && !/[?&]sich=1\b/.test(location.search) || /[?&]sich=0\b/.test(location.search);
  /* Die Android-Hülle bis 1.2 zeigt bei der Dateiauswahl nur Videos und Töne, erst 1.3 auch die Sicherung */
  try { if (window.KTNative && KTNative.appVersion && parseFloat(KTNative.appVersion()) < 1.3) $('sichinfo').textContent += ' Zurückholen geht in der Android-App erst mit ihrer nächsten Fassung, Sichern geht schon.'; } catch (e) {}
  $('sichgo').onclick = sichern; $('sichin').onchange = function () { holen(this.files[0]); this.value = ''; };
  window.KTSicherung = { bauen: bauen, einspielen: einspielen };
}
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
