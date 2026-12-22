/* Klavier Trainer: Sicherung (22.12.2026). Speichert erkannte Noten, Sterne, Übungszeit, Favoriten und Farbwelten als eine Datei und spielt sie wieder ein.
   Videos sind nicht drin (zu groß): nach dem Einspielen steht dort „Video fehlt“, dieselbe Datei neu gewählt findet ihre Noten und Sterne von selbst wieder.
   Der Abo-Stand wird nie gesichert oder eingespielt. Alles aus der Datei wird geprüft, weil sie von irgendwoher kommen kann.
   Schalter: S.set.sich (Standard aus), für einen Aufruf ?sich=1. */
(function () {
'use strict';
var $ = function (id) { return document.getElementById(id); };
var PRO = ['kt:song:v7:', 'kt:prog:', 'kt:thumb:', 'kt:theme:', 'kt:themeauto:'], KENN = 'klavier-trainer-sicherung', MAX = 12e6;
function get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
function obj(t) { try { var o = JSON.parse(t); return o && typeof o === 'object' ? o : null; } catch (e) { return null; } }
function num(x, lo, hi, d) { x = +x; return isFinite(x) ? Math.max(lo, Math.min(hi, x)) : d; }
function txt(x, n) { return typeof x === 'string' ? x.slice(0, n) : ''; }
function lib() { var a = obj(get('kt:lib')); return Array.isArray(a) ? a.filter(function (x) { return x && typeof x.id === 'string' && x.id; }) : []; }

function bauen() {
  var L = lib(), d = { art: KENN, v: 1, am: new Date().toISOString(), lieder: L, tage: obj(get('kt:days')) || {}, ziel: get('kt:goal'), favoriten: obj(get('kt:fav')) || [], daten: {} };
  L.forEach(function (x) { PRO.forEach(function (p) { var w = get(p + x.id); if (w != null) d.daten[p + x.id] = w; }); });
  return d;
}
/* nur bekannte Felder mit geprüftem Typ übernehmen */
function lied(x) {
  if (!x || typeof x !== 'object' || !txt(x.id, 400)) return null;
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
  var o = obj(w); if (!o) return false;
  if (p === 'kt:prog:') return !!o.st && typeof o.st === 'object' && Object.keys(o.st).every(function (k) { return /^(all|\d{1,3})[LRB]$/.test(k) && o.st[k] >= 0 && o.st[k] <= 3; });
  return Array.isArray(o.n) && o.n.length > 0 && o.n.every(function (q) { return Array.isArray(q) && isFinite(q[0]) && isFinite(q[1]) && q[2] >= 0 && q[2] <= 127 && (q[4] == null || q[4] === 'L' || q[4] === 'R') && (q[5] == null || typeof q[5] === 'number'); });
}
function sterne(t) { var o = obj(t), s = 0; if (o && o.st) Object.keys(o.st).forEach(function (k) { s += +o.st[k] || 0; }); return s; }
/* Einspielen ergänzt nur: Vorhandenes bleibt, bei den Sternen gewinnt je Lied der bessere Stand, bei der Übungszeit je Tag der größere Wert */
function einspielen(d) {
  if (!d || d.art !== KENN || d.v !== 1 || !Array.isArray(d.lieder) || !d.daten || typeof d.daten !== 'object') throw new Error('Das ist keine Sicherung vom Klavier Trainer.');
  var L = lib(), da = {}, neu = 0, besser = 0, voll = false; L.forEach(function (x) { da[x.id] = x; });
  var put = function (k, w) { try { localStorage.setItem(k, w); return true; } catch (e) { voll = true; return false; } };
  d.lieder.slice(0, 60).map(lied).filter(Boolean).sort(function (a, b) { return b.t - a.t; }).forEach(function (x) {
    var sk = 'kt:song:v7:' + x.id, pk = 'kt:prog:' + x.id, alt = da[x.id];
    if (!alt) {
      if (L.length >= 30 || !wertOk('kt:song:v7:', d.daten[sk]) || !put(sk, d.daten[sk])) return;
      L.push(x); da[x.id] = x; neu++;
    }
    if (wertOk('kt:prog:', d.daten[pk]) && sterne(d.daten[pk]) > sterne(get(pk)) && put(pk, d.daten[pk]) && alt) { alt.got = x.got; alt.tot = x.tot; if (x.secs) alt.secs = x.secs; alt.cur = x.cur; besser++; }
    ['kt:theme:', 'kt:themeauto:', 'kt:thumb:'].forEach(function (p) { if (get(p + x.id) == null && wertOk(p, d.daten[p + x.id])) put(p + x.id, d.daten[p + x.id]); });
  });
  L.sort(function (a, b) { return (b.t || 0) - (a.t || 0); }); put('kt:lib', JSON.stringify(L));
  var T = obj(get('kt:days')) || {}; Object.keys(d.tage || {}).forEach(function (k) { if (/^\d{4}-\d{1,2}-\d{1,2}$/.test(k)) T[k] = Math.max(+T[k] || 0, num(d.tage[k], 0, 86400, 0)); }); put('kt:days', JSON.stringify(T));
  var F = obj(get('kt:fav')); F = Array.isArray(F) ? F : []; (Array.isArray(d.favoriten) ? d.favoriten : []).forEach(function (id) { if (typeof id === 'string' && da[id] && F.indexOf(id) < 0) F.push(id); }); put('kt:fav', JSON.stringify(F.slice(0, 100)));
  if (!get('kt:goal') && /^(5|10|15|20|30)$/.test(d.ziel)) put('kt:goal', d.ziel);
  return { neu: neu, besser: besser, voll: voll };
}

function sagen(t) { $('sichinfo').textContent = t; }
function sichern() {
  var d = bauen(), n = d.lieder.length; if (!n) { sagen('Noch keine Lieder zum Sichern.'); return; }
  var name = 'Klavier-Trainer-Sicherung-' + d.am.slice(0, 10) + '.json', blob = new Blob([JSON.stringify(d)], { type: 'application/json' }), N = window.KTNative;
  if (N && N.fileBegin) {
    var fr = new FileReader(); fr.onerror = function () { sagen('Das hat nicht geklappt. Versuch es nochmal.'); };
    fr.onload = function () {
      var b = String(fr.result); b = b.slice(b.indexOf('base64,') + 7);
      if (!N.fileBegin(name, 'application/json')) { sagen('Das hat nicht geklappt. Versuch es nochmal.'); return; }
      for (var i = 0; i < b.length; i += 1048576) if (!N.fileChunk(b.slice(i, i + 1048576))) { sagen('Das hat nicht geklappt. Versuch es nochmal.'); return; }
      N.fileEnd('share'); sagen(n + (n === 1 ? ' Lied' : ' Lieder') + ' bereit. Wähle, wo die Datei hin soll, zum Beispiel in deine Cloud.');
    };
    fr.readAsDataURL(blob); return;
  }
  var u = URL.createObjectURL(blob), a = document.createElement('a'); a.href = u; a.download = name; document.body.appendChild(a); a.click(); a.remove(); setTimeout(function () { URL.revokeObjectURL(u); }, 30000);
  sagen(n + (n === 1 ? ' Lied' : ' Lieder') + ' gesichert. Die Datei liegt in deinen Downloads.');
}
function holen(f) {
  if (!f) return; if (f.size > MAX) { sagen('Diese Datei ist zu groß für eine Sicherung.'); return; }
  var fr = new FileReader(); fr.onerror = function () { sagen('Die Datei ließ sich nicht lesen.'); };
  fr.onload = function () {
    var r; try { r = einspielen(obj(String(fr.result))); } catch (e) { sagen(/Sicherung/.test(e.message) ? e.message : 'Die Sicherung ist beschädigt und wurde nicht ganz übernommen.'); return; }
    window.KTCore.libNeu();
    var t = [r.neu ? r.neu + (r.neu === 1 ? ' Lied' : ' Lieder') + ' zurückgeholt' : '', r.besser ? r.besser + '-mal bessere Sterne übernommen' : ''].filter(Boolean).join(', ') || 'Alles war schon da';
    sagen(t + '.' + (r.neu ? ' Wähle das Video beim Öffnen einmal neu aus, die Noten sind schon da.' : '') + (r.voll ? ' Der Speicher ist voll, ein Teil fehlt.' : ''));
  };
  fr.readAsText(f);
}
function init() {
  var K = window.KTCore, row = $('rowsich'); if (!K || !row) return;
  row.hidden = !(K.S.set.sich || /[?&]sich=1\b/.test(location.search));
  $('sichgo').onclick = sichern; $('sichin').onchange = function () { holen(this.files[0]); this.value = ''; };
  window.KTSicherung = { bauen: bauen, einspielen: einspielen };
}
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
