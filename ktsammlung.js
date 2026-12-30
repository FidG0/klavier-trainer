/* Klavier Trainer: Lieder-Sammlung und Erfolge (22.12.2026, Marvin: „mache alles in der app usw 10 mal besser“).
   Sammlung: eingebaute gemeinfreie Stücke, Noten selbst gesetzt und vertont (tests/beispiel-lieder/sammlung.py), Titelbilder selbst gerechnet (tests/titelbilder).
   Ton und Bild werden erst beim Öffnen geladen und bleiben danach offline da. Erfolge: nur aus echten Werten (Übungszeit, Sterne, Stücke), nichts wird gekauft oder verloren.
   Schalter: S.set.sm22 (Standard an), für einen Aufruf ?sammlung=1 oder 0. app.js reicht über start() herein, was hier gebraucht wird. */
(function () {
'use strict';
var A = null, VOR = 'Sammlung - ';
/* id, Titel, Herkunft, Stufe des Originals 1 bis 3, Sekunden, Farbwelt, Gruppe (Schlüssel aus GRP) */
var L = [
  ['stille-nacht', 'Stille Nacht', 'Gruber', 1, 40, 'mondnacht', 'w'], ['jingle', 'Jingle Bells', 'Pierpont', 2, 44, 'kristall', 'w'],
  ['tannenbaum', 'O Tannenbaum', 'Volkslied', 1, 32, 'glut', 'w'], ['weihnachtsmann', 'Morgen kommt der Weihnachtsmann', 'Volkslied', 1, 27, 'mondnacht', 'w'],
  ['entchen', 'Alle meine Entchen', 'Volkslied', 1, 38, 'teich', 'a'], ['ode', 'Ode an die Freude', 'Beethoven', 1, 35, 'klassik', 'a'],
  ['jakob', 'Bruder Jakob', 'Volkslied', 2, 36, 'glut', 'a'], ['amazing', 'Amazing Grace', 'Volkslied', 1, 38, 'klassik', 'a'],
  ['menuett', 'Menuett in G-Dur', 'Petzold', 2, 43, 'klassik', 'a'], ['greensleeves', 'Greensleeves', 'Volkslied', 2, 42, 'teich', 'a'],
  ['fuer-elise', 'Für Elise', 'Beethoven', 1, 39, 'glut', ''], ['mondschein', 'Mondscheinsonate', 'Beethoven', 3, 44, 'mondnacht', ''],
  ['kanon', 'Kanon in D', 'Pachelbel', 3, 42, 'kristall', 'k'], ['bergkoenig', 'In der Halle des Bergkönigs', 'Grieg', 3, 44, 'glut', ''], ['gymnopedie', 'Gymnopédie Nr. 1', 'Satie', 2, 43, 'kristall', '']
].map(function (r) { return { id: r[0], t: r[1], von: r[2], st: r[3], s: r[4], th: r[5], g: r[6], basis: /^[wa]$/.test(r[6]) ? 2 : 3 }; });
/* 24.12.2026 (Marvin: „viel mehr Lieder automatisch drin“): 44 ganze Stücke, nur als Noten (tests/beispiel-lieder/stuecke_mutopia.py), der Klang kommt aus ktklang.js.
   Die vier Ausschnitte ohne Gruppe oben sind dadurch ersetzt, bleiben aber für alle spielbar, die sie schon in ihren Stücken haben. */
[
  ['gymnopedie-1', 'Gymnopédie Nr. 1', 'Satie', 2, 129, 'kristall', 't'], ['clair-de-lune', 'Clair de Lune', 'Debussy', 3, 326, 'mondnacht', 't'],
  ['nocturne-9-2', 'Nocturne Es-Dur', 'Chopin', 3, 206, 'mondnacht', 't'], ['fuer-elise-ganz', 'Für Elise', 'Beethoven', 2, 134, 'glut', 't'],
  ['mondschein-1', 'Mondscheinsonate, 1. Satz', 'Beethoven', 3, 280, 'mondnacht', 't'], ['gnossienne-1', 'Gnossienne Nr. 1', 'Satie', 2, 200, 'glut', 't'],
  ['traeumerei', 'Träumerei', 'Schumann', 2, 114, 'teich', 't'], ['arabesque-1', 'Arabesque Nr. 1', 'Debussy', 3, 211, 'teich', 't'],
  ['tuerkischer-marsch', 'Türkischer Marsch', 'Mozart', 3, 131, 'klassik', 't'], ['air', 'Air', 'Bach', 2, 112, 'klassik', 't'],
  ['prelude-e', 'Prélude e-Moll', 'Chopin', 2, 112, 'mondnacht', 'r'], ['regentropfen', 'Regentropfen-Prélude', 'Chopin', 3, 271, 'teich', 'r'],
  ['praeludium', 'Präludium C-Dur', 'Bach', 2, 137, 'klassik', 'r'], ['gymnopedie-3', 'Gymnopédie Nr. 3', 'Satie', 2, 167, 'kristall', 'r'],
  ['consolation-3', 'Consolation Nr. 3', 'Liszt', 3, 247, 'mondnacht', 'r'], ['pathetique-2', 'Pathétique, 2. Satz', 'Beethoven', 3, 290, 'glut', 'r'],
  ['fremde-laender', 'Von fremden Ländern', 'Schumann', 2, 49, 'klassik', 'r'], ['schubert-ges', 'Impromptu Ges-Dur', 'Schubert', 3, 354, 'teich', 'r'],
  ['intermezzo', 'Intermezzo A-Dur', 'Brahms', 3, 314, 'glut', 'r'], ['prelude-a', 'Prélude A-Dur', 'Chopin', 2, 36, 'kristall', 'r'],
  ['fantaisie', 'Fantaisie-Impromptu', 'Chopin', 3, 257, 'mondnacht', 'v'], ['bergkoenig-ganz', 'In der Halle des Bergkönigs', 'Grieg', 3, 149, 'glut', 'v'],
  ['rach-cis', 'Prélude cis-Moll', 'Rachmaninow', 3, 167, 'glut', 'v'], ['revolution', 'Revolutionsetüde', 'Chopin', 3, 143, 'glut', 'v'],
  ['minutenwalzer', 'Minutenwalzer', 'Chopin', 3, 109, 'kristall', 'v'], ['entertainer', 'The Entertainer', 'Joplin', 3, 256, 'klassik', 'v'],
  ['maple-leaf', 'Maple Leaf Rag', 'Joplin', 3, 196, 'glut', 'v'], ['walzer-h', 'Walzer h-Moll', 'Chopin', 3, 175, 'klassik', 'v'],
  ['troldhaugen', 'Hochzeitstag auf Troldhaugen', 'Grieg', 3, 369, 'teich', 'v'], ['ungarische-melodie', 'Ungarische Melodie', 'Schubert', 3, 166, 'glut', 'v'],
  ['burg-arabesque', 'Arabesque', 'Burgmüller', 2, 36, 'kristall', 'e'], ['burg-candeur', 'Offenheit', 'Burgmüller', 1, 46, 'klassik', 'e'],
  ['burg-innocence', 'Unschuld', 'Burgmüller', 1, 33, 'teich', 'e'], ['burg-ballade', 'Ballade', 'Burgmüller', 2, 86, 'mondnacht', 'e'],
  ['holzsoldaten', 'Marsch der Holzsoldaten', 'Tschaikowski', 2, 44, 'glut', 'e'], ['brahms-walzer', 'Walzer As-Dur', 'Brahms', 3, 79, 'klassik', 'k'],
  ['fantasie-d', 'Fantasie d-Moll', 'Mozart', 3, 287, 'mondnacht', 'k'], ['kv331-thema', 'Thema der A-Dur-Sonate', 'Mozart', 2, 119, 'klassik', 'k'],
  ['invention-13', 'Invention a-Moll', 'Bach', 3, 84, 'kristall', 'k'], ['invention-8', 'Invention F-Dur', 'Bach', 3, 77, 'teich', 'k'],
  ['moment-musical', 'Moment musical f-Moll', 'Schubert', 3, 121, 'glut', 'k'], ['prelude-c', 'Prélude c-Moll', 'Chopin', 3, 78, 'mondnacht', 'k'],
  ['solace', 'Solace', 'Joplin', 3, 311, 'teich', 'k'], ['brindisi', 'Trinklied aus La Traviata', 'Verdi', 3, 292, 'klassik', 'k']
].forEach(function (r) { L.push({ id: r[0], t: r[1], von: r[2], st: r[3], s: r[4], th: r[5], g: r[6], basis: 3, noten: true }); });
/* 26.12.: die fünf Lektionen für Anfänger (ktlektion.js), ohne Gruppe, stehen also nicht zwischen den Stücken */
['Dein erster Ton', 'Finde jedes C', 'Fünf Finger', 'Deine erste Melodie', 'Beide Hände'].forEach(function (t, i) { L.push({ id: 'lektion-' + (i + 1), t: t, von: 'Lektion ' + (i + 1), st: 1, s: 20, th: 'klassik', g: '', basis: 3, noten: true, lekt: true }); });
/* was zu sehen ist (ohne die ersetzten Ausschnitte) */
var Z = L.filter(function (x) { return x.g; });
/* Notensätze mit Namensnennung (Lizenztext verlangt Urheber, Lizenz und den Hinweis auf die Bearbeitung) */
var SATZ = [['gnossienne-1', 'Knute Snortum', 'by-sa/4.0', 2035], ['nocturne-9-2', 'Renato Biolcati Rinaldi', 'by-sa/3.0', 1590], ['mondschein-1', 'Stewart Holmes', 'by-sa/2.5', 276], ['rach-cis', 'Petro Kostandy', 'by-sa/4.0', 2033], ['consolation-3', 'Ryan Prince', 'by/3.0', 1647]];
var STUFE = ['', 'Leicht', 'Mittel', 'Schwer'];
var GRP = { w: ['Weihnachten', 'Für die nächsten Tage'], t: ['Gerade beliebt', 'Klassik, die man aus Videos kennt'], a: ['Zum Anfangen', 'Melodien, die du schon kennst'], r: ['Ruhig und verträumt', 'Zum Runterkommen'], v: ['Zum Angeben', 'Schnell und groß'], e: ['Kurz und machbar', 'Geschrieben für Lernende'], k: ['Klassiker', 'Mehr zum Entdecken'] };
function hol(id) { return L.filter(function (x) { return x.id === id; })[0]; }
/* Namensnennung der fünf Notensätze unter CC, steht in der Sammlung und unter Einstellungen, Über die App */
function nennung() { return SATZ.map(function (z) { var y = hol(z[0]); return y.von + ', ' + y.t + ': Satz ' + z[1] + ', <a href="https://creativecommons.org/licenses/' + z[2] + '/deed.de" target="_blank" rel="noopener">CC ' + z[2].toUpperCase().replace('/', ' ') + '</a>'; }).join('; '); }
function bild(x) { return 'beispiel/s-' + (x.lekt ? 'lektion' : x.id) + '.webp'; }
function datei(x) { return x.id === 'fuer-elise' ? A.bsp : VOR + x.id + (x.noten ? '.wav' : '.m4a'); }
/* aus einem Lied-Schlüssel der Bibliothek (Dateiname:Größe) das Stück der Sammlung */
function ausId(sid) { var m = /^Sammlung - ([a-z0-9-]+)\.(?:m4a|wav)/.exec(sid || ''); return m ? hol(m[1]) : null; }
function eigen(x) { var f = datei(x) + ':'; return A.lib().filter(function (q) { return q.id.indexOf(f) === 0; })[0]; }
function advent() { var d = new Date(), m = d.getMonth(), t = d.getDate(); return m === 11 || (m === 10 && t >= 20) || (m === 0 && t <= 6); }
/* Noten eines Stücks, einmal geholt und danach offline da (sw.js) */
var NOTEN = {};
function noten(id) {
  if (!NOTEN[id]) { NOTEN[id] = KTNetz.hol('beispiel/s-' + id + '.json').then(function (r) { if (!r.ok) throw new Error('HTTP ' + r.status); return r.json(); }); NOTEN[id].catch(function () { delete NOTEN[id]; }); }
  return NOTEN[id];
}
/* der schwere Satz der einfachen Lieder, im Format von S.notes */
function schwer(id) { return noten(id).then(function (d) { return d.s3.map(function (r) { return { s: r[0], e: r[1], p: r[2], a: r[4], h: r[3] ? 'R' : 'L', hx: true }; }); }); }
/* stille Tonspur als Uhr für Stücke ohne Aufnahme: 8 kHz, 8 Bit, mono */
function stille(x, dauer) {
  var n = Math.ceil(dauer * 8000), b = new ArrayBuffer(44 + n), d = new DataView(b), t = function (o, s) { for (var i = 0; i < 4; i++) d.setUint8(o + i, s.charCodeAt(i)); };
  t(0, 'RIFF'); d.setUint32(4, 36 + n, true); t(8, 'WAVE'); t(12, 'fmt '); d.setUint32(16, 16, true); d.setUint16(20, 1, true); d.setUint16(22, 1, true); d.setUint32(24, 8000, true); d.setUint32(28, 8000, true); d.setUint16(32, 1, true); d.setUint16(34, 8, true); t(36, 'data'); d.setUint32(40, n, true);
  new Uint8Array(b, 44).fill(128); return new File([b], datei(x), { type: 'audio/wav' });
}
function min(s) { return Math.floor(s / 60) + ':' + ('0' + s % 60).slice(-2); }

/* Der letzte Tipp gewinnt: ein hängendes Laden sperrt weder andere noch schon gespeicherte Stücke. 29.12.: Aufgegeben wird erst, wenn 25 s lang gar nichts ankommt (ktnetz.js).
   Vorher war nach 20 s Gesamtzeit Schluss, bei 150 kbit/s kam so kein einziges Stück mit Ton an, obwohl die Daten flossen. Nach 8 s sagt die App, dass es noch lädt */
var laedt = null;
function oeffnen(id, st) {
  var x = hol(id); if (!x || laedt && laedt.id === id) return;
  if (laedt) laedt.weg();
  var da = eigen(x);
  if (da && A.offen(da.id)) { A.go(da.id); if (st) A.stufeSetzen(st); return; }
  if (da && st) A.stufeMerken(da.id, st);
  if (da && da.saved && !x.noten) { A.go(da.id); return; }
  if (x.id === 'fuer-elise') { A.elise(); return; }
  var los = A.stand(), k = document.querySelectorAll('.sm-k[data-s="' + id + '"],.sm-h[data-s="' + id + '"]');
  var an = function (w) { Array.prototype.forEach.call(k, function (e) { e.classList.toggle('ld', w); }); }; an(true);
  var ab = window.AbortController ? new AbortController() : null, ich = laedt = { id: id, weg: function () { clearTimeout(uhr); an(false); if (laedt === ich) laedt = null; if (ab) ab.abort(); } };
  var uhr = setTimeout(function () { if (laedt === ich && A.stand() === los) A.toast('Dein Netz ist langsam. Das Stück lädt noch.'); }, 8000);
  (x.noten ? noten(id).then(function (d) { return stille(x, d.dur); }) : KTNetz.hol('beispiel/s-' + id + '.m4a', ab ? { signal: ab.signal } : {}).then(function (r) { if (!r.ok) throw new Error('HTTP ' + r.status); return r.blob(); }).then(function (b) { return new File([b], datei(x), { type: 'audio/mp4' }); })).then(function (f) {
    if (laedt !== ich || A.stand() !== los) return;   /* inzwischen etwas anderes angetippt, geöffnet oder den Bereich gewechselt */
    var sid = f.name + ':' + f.size; if (st) A.stufeMerken(sid, st);
    try { if (!localStorage.getItem('kt:themeauto:' + sid)) localStorage.setItem('kt:themeauto:' + sid, x.th); } catch (e) {}
    A.open(f, x.von + ': ' + x.t);
  }).catch(function (e) { if (laedt === ich && A.stand() === los) A.toast(e && e.still ? 'Das Netz antwortet nicht. Versuch es gleich noch einmal.' : 'Beim ersten Mal braucht das Stück kurz Internet. Danach geht es auch offline.'); }).then(function () { if (laedt === ich) { clearTimeout(uhr); laedt = null; an(false); } });
}

/* Antippen fragt zuerst, wie schwer es sein soll. Töne und Tempo je Stufe kommen dazu, sobald die Noten da sind */
function waehlen(id) {
  var x = hol(id); if (!x) return; var e = eigen(x), jetzt = e ? A.stufeLesen(e.id) || (e.got || e.pos ? x.basis : 0) : 0;
  var o = { name: x.t, klein: x.von + ' · ' + min(x.s) + ' Minuten', bild: bild(x), jetzt: jetzt, basis: x.basis, los: function (st) { oeffnen(id, st); } }, el = A.stufen(o);
  KTKlang.holen(); if (x.noten) noten(id).then(function (d) {
    if (!el.isConnected) return; var N = d.n.map(function (r) { return { s: r[0], e: r[1], p: r[2], a: r[4], h: r[3] ? 'R' : 'L' }; });
    el.zeilen([null, KTStufen.stufe(N, 1, true), KTStufen.stufe(N, 2, true), { n: N, um: 0, tempo: 1 }]);
  }).catch(function () {});
}
function karte(x) {
  var e = eigen(x), p = e && e.tot ? Math.round((e.got || 0) / e.tot * 100) : 0, g = e ? A.stufeLesen(e.id) : 0;
  return '<button class="sm-k" type="button" data-s="' + x.id + '" aria-label="' + x.t + ', ' + x.von + ', ' + min(x.s) + ' Minuten"><span class="sm-b" style="background-image:url(' + bild(x) + ')">' + (g ? '<span class="sm-m">' + A.punkte(g) + STUFE[g] + '</span>' : '') +
    (p ? '<span class="sm-p"><i style="width:' + p + '%"></i></span>' : '') + '</span><b>' + x.t + '</b><small>' + x.von + ' · ' + min(x.s) + '</small></button>';
}
function binde(box) { Array.prototype.forEach.call(box.querySelectorAll('[data-s]'), function (el) { el.onclick = function () { waehlen(this.dataset.s); }; }); }
function tagesstueck() { if (advent()) return hol('stille-nacht'); var d = new Date(), n = Math.floor((d - new Date(d.getFullYear(), 0, 0)) / 864e5), q = Z.filter(function (x) { return x.g !== 'w'; }); return q[n * 7 % q.length]; }

/* ---------- Lieder: Umschalter „Meine Stücke / Sammlung“ ---------- */
var TAB = null;
function tabSetzen(t) { TAB = t; lieder(); }
function lieder() {
  var sec = document.getElementById('v-lib'), an = A.an(); sec.classList.toggle('sm-an', an); if (!an) { sec.classList.remove('sm-tab'); return; }
  var sg = document.getElementById('smseg'), bx = document.getElementById('smbox');
  if (!sg) {
    sg = document.createElement('div'); sg.id = 'smseg'; sg.setAttribute('role', 'tablist');
    sg.innerHTML = '<button type="button" role="tab" data-t="s">Sammlung</button><button type="button" role="tab" data-t="m">Meine Stücke</button>';
    sec.querySelector('.vhead').insertAdjacentElement('afterend', sg);
    bx = document.createElement('div'); bx.id = 'smbox'; sec.appendChild(bx);
    Array.prototype.forEach.call(sg.children, function (b) { b.onclick = function () { tabSetzen(this.dataset.t); document.getElementById('empty').scrollTop = 0; }; });
  }
  if (!TAB) TAB = A.lib().length ? 'm' : 's';
  sec.classList.toggle('sm-tab', TAB === 's');
  Array.prototype.forEach.call(sg.children, function (b) { var on = b.dataset.t === TAB; b.classList.toggle('on', on); b.setAttribute('aria-selected', on); });
  if (TAB !== 's') return;
  var q = (document.getElementById('lq').value || '').trim().toLowerCase(), h = '';
  if (q) {
    var T = Z.filter(function (x) { return (x.t + ' ' + x.von + ' ' + GRP[x.g][0]).toLowerCase().indexOf(q) >= 0; });
    h = T.length ? '<div class="sm-g">' + T.map(karte).join('') + '</div>' : '<div class="lempty"><b>Nichts gefunden</b>In der Sammlung gibt es dazu kein Stück. Schau unter Meine Stücke oder importiere ein Video.</div>';
  } else {
    var x = tagesstueck(), g = advent() ? ['w', 't', 'a', 'r', 'v', 'e', 'k'] : ['t', 'a', 'r', 'v', 'e', 'k', 'w'];
    h = '<button class="sm-h" type="button" data-s="' + x.id + '" style="background-image:url(' + bild(x) + ')" aria-label="' + x.t + ' spielen"><span class="sm-hp">' + (advent() ? 'Zum Fest' : 'Stück des Tages') + '</span><span class="sm-ht"><b>' + x.t + '</b><small>' + x.von + ' · ' + min(x.s) + ' · in drei Stufen</small></span><i class="sm-pl">' + A.ico.play + '</i></button>' +
      g.map(function (k) { return (k === 'a' && window.KTLektion && KTLektion.an() ? '<div class="lk-samml">' + KTLektion.karte() + '</div>' : '') + '<div class="sm-kopf"><h3>' + GRP[k][0] + '</h3><small>' + (k === 'w' && !advent() ? 'Schon mal üben' : GRP[k][1]) + '</small></div><div class="sm-r">' + Z.filter(function (y) { return y.g === k && y !== x; }).map(karte).join('') + '</div>'; }).join('') +
      /* 26.12. (N39): Am Ende der Liste steht ein Satz mit Link, die ganze Nennung steht auf der Seite „Nennungen und Lizenzen“ (ktrecht.js).
         Fehlt die Seite (ältere index.html aus dem Zwischenspeicher), bleibt der lange Text, damit keine Nennung verloren geht. */
      '<p class="sm-fuss">' + (window.KTRecht ? 'Alle Stücke sind frei von Rechten. Woher Noten und Klavierklang stammen, steht unter <button type="button" class="sm-liz" data-recht="lizenzen">Nennungen und Lizenzen</button>.'
        : 'Alle Stücke sind frei von Rechten, die Komponisten sind über 70 Jahre tot. Air und das Trinklied sind Fassungen für Klavier. Die langen Stücke stammen aus freien Notensätzen des <a href="https://www.mutopiaproject.org" target="_blank" rel="noopener">Mutopia-Projekts</a>, für die App bearbeitet und in drei Stufen gesetzt. Mit Namensnennung: ' + nennung() + '. Diese fünf bearbeiteten Notensätze stehen unter derselben Lizenz. Klavierklang: Salamander Grand Piano von Alexander Holm, bearbeitet, Lizenz <a href="https://creativecommons.org/licenses/by/3.0/deed.de" target="_blank" rel="noopener">CC BY 3.0</a>.') + '</p>';
  }
  bx.innerHTML = h; binde(bx); if (window.KTLektion) KTLektion.binde(bx);
}
/* ---------- Startseite: eine Reihe aus der Sammlung ---------- */
function startseite() {
  var r = document.getElementById('smreihe');
  if (!A.an()) { if (r) r.remove(); return; }
  if (!r) { r = document.createElement('div'); r.id = 'smreihe'; document.getElementById('recent').insertAdjacentElement('afterend', r); }
  var q = Z.filter(function (x) { return !eigen(x); }); if (!q.length) { r.innerHTML = ''; return; }
  q.sort(function (a, b) { var w = function (x) { return (x.g === 'w' ? (advent() ? 0 : 99) : { t: 0, a: 10, r: 20, e: 30, v: 40, k: 50 }[x.g] + 9); }; return w(a) - w(b); });
  r.innerHTML = '<div class="sm-kopf"><h3>' + (advent() ? 'Für die Weihnachtszeit' : 'Neu für dich') + '</h3><button type="button" class="sm-alle">Alle ' + Z.length + '</button></div><div class="sm-r">' + q.slice(0, 9).map(karte).join('') + '</div>';
  binde(r); r.querySelector('.sm-alle').onclick = function () { TAB = 's'; A.view('lib'); };
}

/* ---------- Erfolge ---------- */
/* einmal geschafft bleibt geschafft, auch wenn das Lied später gelöscht wird */
function gemerkt() { try { var a = JSON.parse(localStorage.getItem('kt:erfolge') || 'null'); return Array.isArray(a) ? a : null; } catch (e) { return null; } }
function werte() {
  /* 26.12. (F26): 30 s wie TAGSEK in app.js, eine Schwelle für alle Anzeigen */
  var d = A.days(), ks = Object.keys(d).filter(function (k) { return d[k] >= 30; }).sort(), sec = 0, run = 0, best = 0, prev = 0;
  Object.keys(d).forEach(function (k) { sec += +d[k] || 0; });
  ks.forEach(function (k) { var t = new Date(k + 'T12:00:00').getTime(); run = prev && t - prev < 1.5 * 864e5 ? run + 1 : 1; best = Math.max(best, run); prev = t; });
  var G = A.lib(), w = { min: Math.floor(sec / 60), serie: best, stern: 0, teile: 0, ganz: 0, eigen: 0, samml: 0, weih: 0, schwer: 0 };
  G.forEach(function (x) {
    var s = ausId(x.id) || (x.id.indexOf(A.bsp + ':') === 0 ? hol('fuer-elise') : null), S = x.secs || [], fertig = S.filter(function (q) { return q === 2; }).length;
    w.stern += x.got || 0; w.teile += fertig; if (S.length && fertig === S.length) w.ganz++;
    if (!s) w.eigen++; else if (x.got > 0 || x.pos > 5) { w.samml++; if (s.g === 'w') w.weih++; }
    if (x.diff === 3 && x.got > 0) w.schwer++;
  });
  /* 26.12. (Fund N6): Sterne und Abschluss der fünf Lektionen zählen mit (stehen in kt:lekt, gelten also auch rückwirkend) */
  if (window.KTLektion && KTLektion.sterne) { var ls = KTLektion.sterne(); w.stern += ls.got; w.lekt = ls.gespielt != null ? ls.gespielt : ls.fertig; } else w.lekt = 0;   /* 27.12. (Runde 6): das Abzeichen „Erste Schritte“ zählt nur Lektionen mit Stern, nicht die bloß angesehenen */
  return w;
}
var E = [
  ['min', 1, 'Erster Ton', 'Eine Minute gespielt', 1, 'note'], ['stern', 1, 'Erster Stern', 'Einen Stern gesammelt', 1, 'star'], ['lekt', 5, 'Erste Schritte', 'Alle fünf Lektionen geschafft', 1, 'stufen'], ['serie', 3, 'Dranbleiber', '3 Tage hintereinander geübt', 1, 'flamme'],
  ['samml', 5, 'Entdecker', '5 Stücke der Sammlung gespielt', 1, 'kompass'], ['eigen', 1, 'Eigenes Lied', 'Ein eigenes Video importiert', 1, 'video'], ['teile', 1, 'Teil geschafft', 'Einen Teil mit beiden Händen gemeistert', 1, 'haken'],
  ['min', 60, 'Volle Stunde', '60 Minuten geübt', 2, 'uhr'], ['serie', 7, 'Ganze Woche', '7 Tage hintereinander geübt', 2, 'flamme'], ['stern', 25, 'Sternensammler', '25 Sterne gesammelt', 2, 'star'],
  ['weih', 4, 'Weihnachtskonzert', 'Alle 4 Weihnachtslieder gespielt', 2, 'tanne'], ['ganz', 1, 'Konzertreif', 'Ein ganzes Stück gemeistert', 3, 'krone'], ['schwer', 1, 'Mutprobe', 'Ein schweres Stück mit Stern geschafft', 3, 'berg'],
  ['min', 600, 'Zehn Stunden', '600 Minuten geübt', 3, 'uhr'], ['serie', 30, 'Unaufhaltsam', '30 Tage hintereinander geübt', 3, 'flamme'], ['stern', 100, 'Sternenhimmel', '100 Sterne gesammelt', 3, 'star']
].map(function (r) { return { k: r[0], z: r[1], t: r[2], d: r[3], r: r[4], i: r[5], id: r[0] + r[1] }; });
var SYM = {
  stufen: '<path d="M3.5 19h4.2v-4.3h4.2v-4.300h4.2V6.1h4.4"/>',
  note: '<path d="M9 17.5V6l9-2v11.5"/><circle cx="6.8" cy="17.5" r="2.3"/><circle cx="15.8" cy="15.5" r="2.3"/>', star: '<path d="M12 3.6l2.6 5.4 5.9.8-4.3 4.1 1.1 5.9L12 17l-5.3 2.8 1.1-5.9L3.500 9.8l5.900-.8z"/>',
  flamme: '<path d="M12 3c.6 3.6 5.2 5.4 5.2 10.2A5.200 5.2 0 0 1 6.8 13.4c0-2.2 1.2-3.5 2-5 .9 1 1.4 1.7 1.7 2.6C11.600 8.7 12.3 6 12 3z"/>', kompass: '<circle cx="12" cy="12" r="8.5"/><path d="M15.500 8.5l-2 5-5 2 2-5z"/>',
  video: '<rect x="3.5" y="6" width="11.5" height="12" rx="3"/><path d="M15 10.5l5.500-3v9l-5.5-3"/>', haken: '<path d="M4.500 12.5l5 5 10-11"/>', uhr: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7v5.200l3.400 2"/>',
  tanne: '<path d="M12 3l4.500 6h-2.3l4 5.2h-2.5L19 18.5H5l3.300-4.3H5.800L9.800 9H7.500zM12 18.5V21"/>', krone: '<path d="M4 17.5L3 8l5 3.5L12 5l4 6.5L21 8l-1 9.5z"/>', berg: '<path d="M2.500 18.5L9 7l4 6.5 2-3 6.5 8zM9 7l1.500 4-1.7 1.2"/>'
};
var FARBE = { 1: ['#FFE0B8', '#F0914A', '#8A3A1C', '#FFB777'], 2: ['#F3EEFF', '#A78BFA', '#4A2A9E', '#C9B5FF'], 3: ['#FFF6CF', '#F6BE3B', '#8C5608', '#FFDB73'] };
function orden(e, f) {
  var c = FARBE[e.r], an = f >= 1, u = 'o' + e.id, P = '';
  for (var i = 0; i < 24; i++) { var a = i * Math.PI / 12, r = i % 2 ? 33 : 37; P += (i ? 'L' : 'M') + (44 + r * Math.sin(a)).toFixed(1) + ' ' + (44 - r * Math.cos(a)).toFixed(1); }
  return '<svg class="er-o" viewBox="0 0 88 88" aria-hidden="true"><defs><linearGradient id="' + u + 'a" x1=".2" y1="0" x2=".8" y2="1"><stop offset="0" stop-color="' + c[0] + '"/><stop offset=".45" stop-color="' + c[1] + '"/><stop offset="1" stop-color="' + c[2] + '"/></linearGradient><radialGradient id="' + u + 'b" cx=".4" cy=".25" r=".9"><stop offset="0" stop-color="' + c[1] + '"/><stop offset="1" stop-color="' + c[2] + '"/></radialGradient></defs>' +
    (an ? '<path d="' + P + 'z" fill="url(#' + u + 'a)" stroke="' + c[0] + '" stroke-width="1" stroke-linejoin="round"/><circle cx="44" cy="44" r="27" fill="url(#' + u + 'b)" stroke="' + c[2] + '" stroke-width="2"/><circle cx="44" cy="44" r="24.5" fill="none" stroke="' + c[0] + '" stroke-opacity=".55"/><path d="M23 36a22.500 22.5 0 0 1 42 0c-10-6.5-32-6.5-42 0z" fill="#fff" opacity=".2"/>'
      : '<circle cx="44" cy="44" r="34" fill="#17122C" stroke="#2E2650" stroke-width="4"/>' + (f > 0 ? '<circle cx="44" cy="44" r="34" fill="none" stroke="' + c[1] + '" stroke-width="4" stroke-linecap="round" stroke-dasharray="' + (213.6 * f).toFixed(1) + ' 220" transform="rotate(-90 44 44)"/>' : '')) +
    '<g transform="translate(27.2 27.2) scale(1.4)" fill="' + (an && /star|flamme|krone|tanne/.test(e.i) ? '#fff' : 'none') + '" stroke="' + (an ? '#fff' : '#7D739E') + '" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">' + SYM[e.i] + '</g></svg>';
}
function kalender() {
  var d = A.days(), z = A.goal(), h = new Date(); h.setHours(12, 0, 0, 0); var mo = new Date(h); mo.setDate(h.getDate() - (h.getDay() + 6) % 7 - 77);
  var o = '', n = 0, M = ['Jan', 'Feb', 'Mär', 'Apr', 'Mai', 'Jun', 'Jul', 'Aug', 'Sep', 'Okt', 'Nov', 'Dez'], kopf = '', lm = -1;
  for (var w = 0; w < 12; w++) { var c = new Date(mo); c.setDate(mo.getDate() + w * 7); kopf += '<em>' + (c.getMonth() !== lm ? M[c.getMonth()] : '') + '</em>'; lm = c.getMonth(); }
  for (var t = 0; t < 7; t++) for (var k = 0; k < 12; k++) {
    var x = new Date(mo); x.setDate(mo.getDate() + k * 7 + t); var m = (d[A.key(x)] || 0) / 60, st = x > h ? 'f' : m < 0.5 ? '0' : m >= z ? '3' : m >= z / 2 ? '2' : '1'; if (m >= 0.5) n++;   /* 26.12. (F26): 30 s wie überall */
    o += '<i class="k' + st + (+x === +h ? ' h' : '') + '"></i>';
  }
  return '<div class="gcard er-kal"><h4>' + A.ico.cal + 'Übungskalender</h4><div class="er-km">' + kopf + '</div><div class="er-kg" role="img" aria-label="In den letzten 12 Wochen an ' + n + ' Tagen geübt">' + o + '</div><p><span>' + (n ? (n === 1 ? 'An einem Tag' : 'An ' + n + ' Tagen') + ' in 12 Wochen geübt' : 'Der erste Tag leuchtet, sobald du spielst') + '</span><span class="er-kl">wenig<i class="k1"></i><i class="k2"></i><i class="k3"></i>Tagesziel</span></p></div>';
}
var ZEIG = 6;
function fortschritt() {
  if (!A.an()) return;
  var b = document.getElementById('pgbody'), w = werte(), alt = gemerkt() || [], F = E.map(function (e) { var da = alt.indexOf(e.id) >= 0; return { e: e, f: da ? 1 : Math.min(1, w[e.k] / e.z), n: da ? e.z : Math.min(w[e.k], e.z) }; }), auf = F.filter(function (x) { return x.f >= 1; });
  var nx = F.filter(function (x) { return x.f < 1; }).sort(function (a, c) { return c.f - a.f || a.e.r - c.e.r; })[0], g = document.createElement('div');
  F.sort(function (a, c) { return (c.f >= 1) - (a.f >= 1); });   /* Geschafftes zuerst, sonst Reihenfolge der Liste */
  g.innerHTML = '<div class="gcard er-box"><h4>' + A.ico.trophy + 'Erfolge<span class="er-n">' + auf.length + ' von ' + E.length + '</span></h4>' +
    (nx ? '<div class="er-nx">' + orden(nx.e, nx.f) + '<div><small>Als Nächstes</small><b>' + nx.e.t + '</b><span>' + nx.e.d + '</span><div class="er-bar"><i style="width:' + Math.max(3, Math.round(nx.f * 100)) + '%"></i></div></div><em>' + nx.n + '/' + nx.e.z + '</em></div>' : '<p class="er-alle">Alle Erfolge geschafft. Stark!</p>') +
    '<div class="er-g">' + F.map(function (x, i) { return '<div class="er-e' + (x.f >= 1 ? ' an' : '') + (i >= ZEIG ? ' mehr' : '') + '" role="img" aria-label="' + x.e.t + ': ' + x.e.d + (x.f >= 1 ? ', geschafft' : ', ' + x.n + ' von ' + x.e.z) + '">' + orden(x.e, x.f) + '<b>' + x.e.t + '</b><small>' + x.e.d + '</small></div>'; }).join('') + '</div>' + (F.length > ZEIG ? '<button type="button" class="er-alles">Alle ' + F.length + ' zeigen</button>' : '') + '</div>' + kalender();
  g.querySelector('.er-alles').onclick = function () { this.parentNode.classList.add('auf'); this.remove(); };
  /* Verlaufs-Kennungen sind je Orden gleich, der hervorgehobene Orden braucht eigene */
  var h = g.querySelector('.er-nx svg'); if (h) h.innerHTML = h.innerHTML.replace(/(id="|url\(#|url\(&quot;#)o/g, '$1x');
  var erst = b.querySelector('.stgrid'); while (g.firstChild) erst ? b.insertBefore(g.firstChild, b.querySelector('.pg-goal')) : b.appendChild(g.firstChild);
}
/* neu Geschafftes feiern: beim ersten Mal nur merken, sonst regnete es bei alten Nutzern sofort Meldungen */
function pruefen() {
  if (!A.an()) return; var w = werte(), alt = gemerkt(), da = E.filter(function (e) { return w[e.k] >= e.z; });
  var neu = Array.isArray(alt) ? da.filter(function (e) { return alt.indexOf(e.id) < 0; }) : [];
  if (!Array.isArray(alt) || neu.length) try { localStorage.setItem('kt:erfolge', JSON.stringify((Array.isArray(alt) ? alt : []).concat((Array.isArray(alt) ? neu : da).map(function (e) { return e.id; })))); } catch (e) {}
  if (!neu.length) return;
  var e = neu.sort(function (a, b) { return b.r - a.r; })[0], x = document.getElementById('erneu'); if (x) x.remove();
  x = document.createElement('button'); x.id = 'erneu'; x.type = 'button'; x.setAttribute('role', 'status');
  x.innerHTML = orden(e, 1).replace(/(id="|url\(#)o/g, '$1n') + '<span><small>' + (neu.length > 1 ? neu.length + ' Erfolge geschafft' : 'Erfolg geschafft') + '</small><b>' + e.t + '</b><em>' + e.d + '</em></span>';
  /* 26.12. (Prüfung 2, K2): Die Blase lag nach Lektion 5 über der Abschlussseite und über der Liedkarte samt ihrem X. Jetzt wartet sie, solange eine dieser Karten
     offen ist oder oben gerade der gesuchte Ton steht, und ihre 6 Sekunden zählen nur, während sie zu sehen ist. Nach 10 Minuten Warten entfällt sie (der Erfolg bleibt gemerkt). */
  var frei = function () { var m = document.getElementById('micbar'); return !document.getElementById('lkende') && !document.getElementById('lkarte') && !(m && getComputedStyle(m).display !== 'none'); };
  if (!frei()) x.style.display = 'none';
  document.body.appendChild(x); var rest = 6000, wartet = 0, zu = function () { clearInterval(iv); x.classList.add('weg'); setTimeout(function () { x.remove(); }, 400); },
    iv = setInterval(function () { if (!x.parentNode) { clearInterval(iv); return; } var f = frei(); if ((x.style.display === 'none') === f) x.style.display = f ? '' : 'none'; if (f) { if ((rest -= 250) <= 0) zu(); } else if ((wartet += 250) > 600000) { clearInterval(iv); x.remove(); } }, 250);
  x.onclick = function () { clearInterval(iv); x.remove(); A.view('prog'); };
}

var CSS = '#smseg{display:none}.sm-an #smseg{display:flex;gap:4px;margin:2px 0 14px;padding:4px;border-radius:16px;background:#141126;box-shadow:inset 0 0 0 1px #2C2650}' +
'#smseg button{flex:1;min-height:42px;border:0;border-radius:12px;background:none;color:#ABA4C2;font:600 14.5px var(--ui)}#smseg button.on{color:#fff;background:linear-gradient(180deg,#7C3BEB,#5A21BE);box-shadow:0 2px 14px rgba(124,59,235,.5),inset 0 1px 0 rgba(255,255,255,.25)}' +
'#smbox{display:none}.sm-tab #smbox{display:block}.sm-tab #llist,.sm-tab #lchips,.sm-tab .ltools,#v-lib.sm-an.sm-tab.lsearch .ltools{display:none!important}' +
'.sm-kopf{display:flex;align-items:baseline;gap:10px;margin:22px 2px 10px}.sm-kopf h3{margin:0;font:600 18px/1.2 var(--ui);color:#F2EEF6}.sm-kopf small{font-size:13px;color:#A6A3BF}' +
'.sm-alle{margin-left:auto;border:0;background:none;color:#C9B5FF;font:600 14px var(--ui);padding:12px 4px;margin-block:-12px}' +
'.sm-g{display:grid;align-items:start;grid-template-columns:repeat(2,minmax(0,1fr));gap:16px 12px}.sm-r{display:flex;align-items:flex-start;gap:12px;overflow-x:auto;scroll-snap-type:x proximity;scrollbar-width:none;margin:0 -16px;padding:2px 16px 10px}.sm-r::-webkit-scrollbar{display:none}.sm-r .sm-k{flex:0 0 148px;scroll-snap-align:start;scroll-margin-left:16px}' +
'.sm-k{display:block;padding:0;border:0;background:none;text-align:left;color:#F2EEF6;font-family:var(--ui);min-width:0;transition:transform .16s}.sm-k:active,.sm-h:active{transform:scale(.97)}' +
'.sm-b{display:block;position:relative;aspect-ratio:4/3;border-radius:16px;background:#141126 center/cover no-repeat;overflow:hidden;box-shadow:0 8px 22px rgba(0,0,0,.45)}.sm-b::after,.sm-h::after{content:"";position:absolute;inset:0;border-radius:inherit;box-shadow:inset 0 0 0 1px rgba(255,255,255,.13),inset 0 1px 0 rgba(255,255,255,.18);pointer-events:none}' +
'.sm-m{position:absolute;left:8px;bottom:8px;display:flex;align-items:center;gap:6px;padding:5px 9px 5px 8px;border-radius:99px;background:rgba(10,7,24,.72);font-size:12px;font-weight:600;line-height:1;color:#F2EEF6}' +
'.sm-p{position:absolute;left:0;right:0;bottom:0;height:4px;background:rgba(10,7,24,.6)}.sm-p i{display:block;height:100%;background:linear-gradient(90deg,#8E2FEF,#F0B8F8)}' +
'.sm-k>b{display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;margin:9px 2px 2px;font-size:15px;font-weight:600;line-height:1.25}.sm-k>small{display:block;margin:0 2px;font-size:13px;color:#A6A3BF}' +
'.sm-h{display:block;position:relative;width:100%;aspect-ratio:16/10;padding:0;border:0;border-radius:22px;background:#141126 center 42%/cover no-repeat;overflow:hidden;text-align:left;color:#fff;font-family:var(--ui);box-shadow:0 14px 34px rgba(0,0,0,.5);transition:transform .16s}.sm-h::before{content:"";position:absolute;inset:0;background:linear-gradient(180deg,rgba(8,5,20,0) 42%,rgba(8,5,20,.86))}' +
'.sm-hp{position:absolute;left:14px;top:14px;padding:7px 12px;border-radius:99px;background:rgba(10,7,24,.66);font-size:12.5px;font-weight:600;line-height:1}.sm-ht{position:absolute;left:18px;right:88px;bottom:16px}.sm-ht b{display:block;font-size:24px;font-weight:600;line-height:1.15}.sm-ht small{font-size:14px;color:#DAD3EC}' +
'.sm-pl{position:absolute;right:16px;bottom:16px;width:56px;height:56px;border-radius:50%;display:grid;place-items:center;background:linear-gradient(180deg,#8E4DF5,#5A21BE);box-shadow:0 0 0 2px rgba(255,255,255,.85),0 6px 22px rgba(124,59,235,.75)}.sm-pl svg{width:26px;height:26px;color:#fff}' +
'.sm-k.ld .sm-b,.sm-h.ld{animation:smld .7s ease-in-out infinite alternate}@keyframes smld{to{filter:brightness(1.35)}}.sm-fuss{margin:24px 2px 8px;font-size:12px;line-height:1.5;color:#ABA4C2}#smreihe{margin:4px 0 14px;order:5}#smreihe .sm-kopf{margin-top:14px}' +
'#v-prog .er-box,#v-prog .er-kal{padding:16px;margin-bottom:14px}#v-prog .er-box h4,#v-prog .er-kal h4{font:600 17px/1.2 var(--ui)!important;font-style:normal!important;color:#EEE9F3!important;display:flex;align-items:center;gap:9px;margin:0 0 14px}#v-prog .er-box h4 svg,#v-prog .er-kal h4 svg{width:20px;height:20px;flex:none;color:#F2E8FF;filter:drop-shadow(0 0 4px rgba(196,140,255,.9))}.er-n{margin-left:auto;white-space:nowrap;font-size:14px;font-weight:600;color:#C9B5FF}.er-o{display:block;width:100%;height:auto;overflow:visible}' +
'.er-nx{display:flex;align-items:center;gap:14px;padding:12px 14px 12px 10px;margin:0 0 18px;border-radius:16px;background:rgba(124,59,235,.16);box-shadow:inset 0 0 0 1px rgba(167,139,250,.28)}.er-nx .er-o{width:62px;flex:0 0 62px}.er-nx>div{flex:1;min-width:0}.er-nx small,.er-nx span{display:block;font-size:13px;line-height:1.35;color:#B7B0CE}.er-nx b{display:block;font-size:17px;font-weight:600;color:#fff}.er-nx em{font:600 14px var(--ui);color:#F2EEF6;font-variant-numeric:tabular-nums}' +
'.er-bar{height:5px;margin-top:8px;border-radius:3px;background:#2E2650;overflow:hidden}.er-bar i{display:block;height:100%;border-radius:3px;background:linear-gradient(90deg,#8E2FEF,#F0B8F8)}' +
'.er-g{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:18px 8px}.er-e{text-align:center}.er-e .er-o{width:68px;margin:0 auto 7px}.er-e.an .er-o{filter:drop-shadow(0 5px 12px rgba(0,0,0,.5))}.er-e b{display:block;font-size:13px;font-weight:600;line-height:1.2;color:#B7B0CE}.er-e.an b{color:#F2EEF6}.er-e small{display:block;margin-top:3px;font-size:12px;line-height:1.3;color:#ABA4C2}' +
'.er-km,.er-kg{display:grid;grid-template-columns:repeat(12,1fr);gap:5px}.er-km em{font:500 12px var(--ui);color:#ABA4C2;white-space:nowrap;overflow:visible;width:0}.er-km{margin-bottom:6px}.er-kg i{aspect-ratio:1;border-radius:5px}.k0{background:#1D1735}.kf{background:rgba(29,23,53,.35)}.k1{background:#4A2A9E}.k2{background:#8244E8}.k3{background:#D79BFF;box-shadow:0 0 9px rgba(200,130,255,.55)}.er-kg .h{outline:2px solid #F2EEF6;outline-offset:1px}' +
'.er-kal p{display:flex;justify-content:space-between;gap:8px;margin:12px 0 0;font-size:12.5px;color:#ABA4C2}.er-kl{display:flex;align-items:center;gap:4px}.er-kl i{width:11px;height:11px;border-radius:3px}' +
'#erneu{position:fixed;z-index:9000;left:50%;top:calc(14px + env(safe-area-inset-top));width:min(360px,calc(100vw - 28px));transform:translateX(-50%);display:flex;align-items:center;gap:14px;padding:12px 16px 12px 12px;border:0;border-radius:20px;text-align:left;font-family:var(--ui);color:#fff;background:linear-gradient(180deg,#33206C,#1D1244);box-shadow:inset 0 0 0 1.5px rgba(201,181,255,.55),0 18px 44px rgba(0,0,0,.6);animation:erin .5s cubic-bezier(.2,1.3,.4,1)}#erneu .er-o{width:62px;flex:0 0 62px}#erneu small{display:block;font-size:13px;color:#C9B5FF}#erneu b{display:block;font-size:18px;font-weight:600}#erneu em{font:400 13px var(--ui);color:#CFC8E2}#erneu.weg{opacity:0;transform:translate(-50%,-24px);transition:.35s}@keyframes erin{from{opacity:0;transform:translate(-50%,-70px)}}.rm #erneu,.rm .sm-k,.rm .sm-h{animation:none;transition:none}' +
/* 22.12. Bedienung: Tempo, A, B, Schleife und Beenden waren 25 bis 29 px hoch. Sichtbar 36 und 32 px, die Tippfläche reicht unsichtbar in die Lücken. */
'@media (orientation:portrait) and (min-height:740px){html.kt-sm22 body.neon.fullbar .row2{height:36px}html.kt-sm22 body.neon.fullbar #speeds{height:36px;max-height:36px}html.kt-sm22 body.neon.fullbar #speeds button{position:relative;height:32px;font-size:12.5px}html.kt-sm22 body.neon.fullbar .row2 .pill{position:relative;height:36px;min-width:38px;font-size:13px}html.kt-sm22 body.neon.fullbar #endbtn{position:relative;height:32px}' +
'html.kt-sm22 body.neon.fullbar #speeds button::after,html.kt-sm22 body.neon.fullbar .row2 .pill::after{content:"";position:absolute;inset:-6px 0 -5px;background:none;box-shadow:none;border:0}html.kt-sm22 body.neon.fullbar .row2 .pill::after{inset:-4px -3px -3px}html.kt-sm22 body.neon.fullbar #endbtn::after{content:"";position:absolute;inset:-3px -12px -8px;background:none;box-shadow:none;border:0}}' +
'html.kt-sm22 #v-lib .srow small{white-space:normal!important;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical}html.kt-sm22 .srow .sact .more{width:40px!important;margin-right:-7px}' +
'html.kt-sm22 #sheet h3,html.kt-sm22 #sheet .shead h3,html.kt-sm22 #psheet h3,html.kt-sm22 #wsheet h3,html.kt-sm22 #xsheet h3,html.kt-sm22 #isheet h3,html.kt-sm22 .bsheet h3{font:600 20px/1.2 var(--ui)!important;font-style:normal!important;letter-spacing:0!important}' +
'html.kt-sm22 body.neon.fullbar .row2 #setA,html.kt-sm22 body.neon.fullbar .row2 #setB{min-width:38px;overflow:visible}html.kt-sm22 .sw::before{content:"";position:absolute;inset:-9px -8px}html.kt-sm22 #psheet h4{font-family:var(--ui)!important;font-style:normal!important}' +
'html.kt-sm22 body.neon[data-theme=glut]{--pbg:url(bg/glut_h.webp)}' +
'.er-e.mehr{display:none}.er-box.auf .er-e.mehr{display:block}.er-alles{display:block;width:100%;min-height:44px;margin-top:12px;border:0;border-radius:13px;background:rgba(124,59,235,.2);box-shadow:inset 0 0 0 1px rgba(167,139,250,.3);color:#D9CCFF;font:600 14px var(--ui)}.sm-fuss a{color:#C9B5FF}.sm-fuss .sm-liz{background:none;border:0;padding:8px 0;font:inherit;color:#C9B5FF;text-decoration:underline;text-underline-offset:3px;cursor:pointer}' +
'@media (orientation:landscape) and (max-height:480px){.sm-h{aspect-ratio:auto!important;height:150px}}' +
'@media (min-width:640px){.sm-g{grid-template-columns:repeat(4,minmax(0,1fr))}.sm-h{aspect-ratio:21/9}.er-g{grid-template-columns:repeat(5,minmax(0,1fr))}.er-km,.er-kg{max-width:420px}}@media (max-width:350px){.er-e .er-o{width:58px}.sm-ht b{font-size:21px}}';

window.KTSammlung = { nennung: nennung,
  liste: L, noten: noten, schwer: schwer, waehlen: waehlen, ausId: ausId, bild: bild, stufen: L.reduce(function (o, x) { o[x.id] = x.st; return o; }, {}),
  start: function (a) { A = a; var s = document.createElement('style'); s.textContent = CSS; document.head.appendChild(s); },
  lieder: function () { if (A) lieder(); }, startseite: function () { if (A) startseite(); }, fortschritt: function () { if (A) fortschritt(); }, pruefen: function () { if (A) pruefen(); }, oeffnen: oeffnen, tab: function (t) { TAB = t; }
};
})();
