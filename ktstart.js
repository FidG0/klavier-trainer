/* Klavier Trainer: der erste Ton zuerst (30.12.2026, Paket Start). Vorher lagen rund 8 Tipps zwischen dem Start und dem ersten Ton, der zählt.
   Jetzt: eine Seite, dann klingt das leuchtende C beim Antippen, drei Töne von „Freude, schöner Götterfunken“, die App spielt die Melodie zu Ende,
   und erst danach kommt die Frage nach dem Klavier. Von dort geht es ohne weitere Karte in Lektion 1.
   Schalter S.set.start30 an, Rückfall ?start30=0, für einen Aufruf ?start30=1). Aus: die vier Seiten in app.js wie bisher, hier läuft nichts.
   Die Seite liegt in #onb, damit Zurück-Taste, Sperren und Splash sie wie die alte Einführung behandeln. Ton: KTKlang.tippen (ktklang.js), ohne Mikrofon und ohne Erlaubnis. */
(function () {
'use strict';
var A = null, Q = (/[?&]start30=([01])/.exec(location.search) || [])[1], E = null, SCH = -1, FX = null, RAF = 0, KU = 0, UHR = [], FERTIG = false;
/* Melodie: [Taste, Schlag, Länge]. Die ersten vier tippt der Nutzer (das C für sich, dann drei), den Rest spielt die App. BASS: leise linke Hand dazu */
var MEL = [[64, 0, 1], [64, 1, 1], [65, 2, 1], [67, 3, 1], [67, 4, 1], [65, 5, 1], [64, 6, 1], [62, 7, 1], [60, 8, 1], [60, 9, 1], [62, 10, 1], [64, 11, 1], [62, 12, 1.5], [60, 13.5, .5], [60, 14, 2]];
var BASS = [[48, 4, 4], [48, 8, 4], [55, 12, 2], [48, 14, 2]], SELBST = 3, SCHLAG = 0.36;   /* Sekunden je Schlag */
var KABEL = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="9" width="18" height="11" rx="2"/><path d="M9 20v-5M15 20v-5M7.8 9v6h2.4V9M13.8 9v6h2.4V9M12 9V6.5a2.5 2.5 0 0 1 2.5-2.5H18"/></svg>';
var W = [60, 62, 64, 65, 67], B = [[61, 1], [63, 2], [66, 4]], NAME = { 60: 'C', 62: 'D', 64: 'E', 65: 'F', 67: 'G' };
var T = { art: '', n: 0, zt: 0, ziel: 0, letzt: 0, ab: 0, noten: [], els: [] };   /* art: 'c', 'mel', 'auto'. zt: Schlag an der Linie */

function an() { return !!A && (Q ? Q === '1' : A.an()); }
function q(s) { return E.querySelector(s); }
function ruhig() { return document.body.classList.contains('rm'); }
function spaeter(f, ms) { UHR.push(setTimeout(f, ms)); }
function stopp() { UHR.forEach(clearTimeout); UHR = []; cancelAnimationFrame(RAF); RAF = 0; clearInterval(KU); KU = 0; }

function bauen() {
  var s = document.createElement('style'); s.textContent = CSS; document.head.appendChild(s);
  E = document.createElement('div'); E.id = 'st30';
  var tasten = W.map(function (p) { return '<button type="button" class="st-t" data-p="' + p + '" aria-label="Taste ' + NAME[p] + '"><b>' + NAME[p] + '</b></button>'; }).join('') +
    B.map(function (b) { return '<button type="button" class="st-t st-sw" data-p="' + b[0] + '" style="left:' + b[1] * 20 + '%" tabindex="-1" aria-hidden="true"></button>'; }).join('');
  E.innerHTML = '<section class="st-s st-1"><div class="onb-scene has-art"><img class="onb-art" src="onb/bild-1.webp" alt="" fetchpriority="high"><canvas class="onb-fx" aria-hidden="true"></canvas></div>' +
      '<div class="st-u"><h2>Deine Musik beginnt hier.</h2><p>Spiel deine Lieblingslieder mit fallenden Noten, ganz ohne Notenlesen.</p><div class="onb-btns"><button type="button" class="ghost st-um">Erst umschauen</button><button type="button" class="key st-los">Leg los</button></div></div></section>' +
    '<section class="st-s st-2" hidden><div class="st-kopf"><h2></h2><p aria-live="polite"></p></div><div class="st-spiel"><div class="st-bahn" aria-hidden="true"></div><div class="st-linie" aria-hidden="true"></div><div class="st-tasten">' + tasten + '</div></div></section>' +
    '<section class="st-s st-3" hidden><div class="st-frage"><h2>Hast du ein Klavier vor dir?</h2><p>Die App hört nur zu, um deine Töne zu erkennen. Nichts wird gespeichert oder verschickt.</p>' +
      '<button type="button" class="st-w" data-w="mik">' + A.ico.mic + '<span><b>Ja, über das Mikrofon</b><small>Leg das Handy nah ans Klavier und tippe gleich auf „Zulassen“.</small></span></button>' +
      '<button type="button" class="st-w" data-w="kabel">' + KABEL + '<span><b>Ja, E-Piano mit Kabel</b><small>Die App sieht dann jede Taste.</small></span></button>' +
      '<button type="button" class="st-w" data-w="schau">' + A.ico.eye + '<span><b>Nein, nur anschauen</b><small>Die App spielt dir die erste Lektion vor.</small></span></button>' +
      '<p class="st-info" role="status"></p><button type="button" class="link st-kann">Ich spiele schon länger</button></div></section>' +
    '<button type="button" class="onbprev st-z" aria-label="Zurück"><svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M15 5l-7 7 7 7"/></svg></button><button type="button" class="link st-ueb">Überspringen</button>';
  A.el.appendChild(E);
  q('.st-los').onclick = function () { KTKlang.wecken(); schritt(1); };
  q('.st-um').onclick = function () { A.stufe(1); A.schliessen(); };
  q('.st-z').onclick = zurueck; q('.st-ueb').onclick = function () { schritt(2); };
  q('.st-kann').onclick = function () { weg(); A.stufe(2); A.schliessen(); A.elise(); };
  Array.prototype.forEach.call(E.querySelectorAll('.st-w'), function (b) { b.onclick = function () { wahl(b.dataset.w); }; });
  /* Der Ton kommt beim Aufsetzen des Fingers, nicht erst beim Loslassen. click bleibt für Tastatur und Vorlesehilfe */
  var K = q('.st-tasten'), zuletzt = -1e9;
  K.addEventListener('pointerdown', function (e) { var t = e.target.closest('.st-t'); if (!t || (e.pointerType === 'mouse' && e.button)) return; e.preventDefault(); zuletzt = performance.now(); taste(+t.dataset.p); });
  K.addEventListener('click', function (e) { var t = e.target.closest('.st-t'); if (t && performance.now() - zuletzt > 700) taste(+t.dataset.p); });
  K.addEventListener('contextmenu', function (e) { e.preventDefault(); });
}

/* true: diese Einführung ist offen. false: Schalter aus, app.js zeigt die vier Seiten */
function oeffnen() {
  if (!an()) return false;
  if (!E) bauen();
  A.el.classList.add('st30'); A.el.hidden = false; KTKlang.vorab([60, 62, 64, 65]); schritt(0); return true;
}
function schritt(n) {
  stopp(); if (n !== 2) KTKlang.tippStill(); SCH = n; FERTIG = false;
  ['.st-1', '.st-2', '.st-3'].forEach(function (k, i) { q(k).hidden = i !== n; });
  q('.st-z').hidden = !n; q('.st-ueb').hidden = n !== 1; q('.st-info').textContent = '';
  if (!FX && window.KTScene) FX = KTScene.fx(q('.onb-fx'), 0);
  if (FX) { if (n === 0) FX.start(); else FX.stop(); }
  if (n === 1) neuC();
  var f = q(n === 0 ? '.st-los' : n === 1 ? '.st-t[data-p="60"]' : '.st-w'); try { f.focus({ preventScroll: true, focusVisible: false }); } catch (e) {}
}
function sagen(a, b) { q('.st-kopf h2').textContent = a; q('.st-kopf p').textContent = b; }

/* ---------- Tasten und fallende Noten ---------- */
function legen(noten) {
  var b = q('.st-bahn'); b.textContent = ''; T.noten = noten;
  T.els = noten.map(function (x) { var e = document.createElement('i'), k = W.indexOf(x[0]); e.className = 'st-n'; e.style.left = 'calc(' + k * 20 + '% + 10% - var(--nb)/2)'; e.innerHTML = '<b>' + NAME[x[0]] + '</b>'; b.appendChild(e); return e; });
}
function malen() {
  var h = q('.st-bahn').clientHeight, s = Math.min(96, h / 3.1);   /* Pixel je Schlag */
  T.noten.forEach(function (x, i) { var e = T.els[i], L = x[2] * s - 8, y = h - (x[1] - T.zt) * s; e.style.height = L + 'px'; e.style.transform = 'translateY(' + (y - L - 4).toFixed(1) + 'px)'; });
}
function bild(jetzt) {
  RAF = requestAnimationFrame(bild); var dt = Math.min(0.05, (jetzt - T.letzt) / 1000 || 0); T.letzt = jetzt;
  if (T.art === 'auto') {
    var z = 3 + (KTKlang.uhr() - T.ab) / SCHLAG; T.zt = z > T.zt ? z : T.zt;   /* die Tonuhr führt, dann passen Bild und Klang zusammen */
    while (T.n < MEL.length && T.zt >= MEL[T.n][1]) { treffer(T.n); T.n++; leuchten(T.n < MEL.length ? MEL[T.n][0] : 0, true); }
    if (T.n >= MEL.length && T.zt > 17) { cancelAnimationFrame(RAF); RAF = 0; }
  } else T.zt = ruhig() ? T.ziel : T.zt + (T.ziel - T.zt) * (1 - Math.exp(-dt * 11));
  malen();
}
function los() { cancelAnimationFrame(RAF); T.letzt = performance.now(); RAF = requestAnimationFrame(bild); malen(); }
function leuchten(p, leise) { Array.prototype.forEach.call(E.querySelectorAll('.st-t'), function (t) { t.classList.toggle('an', +t.dataset.p === p); t.classList.toggle('auto', !!leise); }); }
function druck(p) { var t = q('.st-t[data-p="' + p + '"]'); if (!t) return; t.classList.add('ab'); clearTimeout(t.ab); t.ab = setTimeout(function () { t.classList.remove('ab'); }, 190); }
/* Note i ist gespielt: sie verschwindet an der Linie, ein Lichtstrahl steigt über der Taste auf */
function treffer(i) {
  var x = T.noten[i]; druck(x[0]); T.els[i].classList.add('weg');
  var s = document.createElement('i'); s.className = 'st-licht'; s.style.left = W.indexOf(x[0]) * 20 + '%'; q('.st-bahn').appendChild(s); setTimeout(function () { s.remove(); }, 620);
}
function neuC() {
  T.art = 'c'; T.n = 0; T.zt = -2.2; T.ziel = -0.04; legen([[60, 0, 1]]); leuchten(60); sagen('Tippe auf das C', 'Es ist die Taste, die leuchtet.'); los();
}
function melodie() {
  T.art = 'mel'; T.n = 0; T.zt = -1.6; T.ziel = -0.04; legen(MEL); leuchten(MEL[0][0]); sagen('Jetzt eine Melodie', 'Tippe immer die Taste, die leuchtet.'); los();
}
function taste(p) {
  KTKlang.tippen(p, 0.72, 0.9);
  var dran = (T.art === 'c' || T.art === 'mel') && T.noten[T.n];
  if (!dran || p !== dran[0]) {   /* jede Taste klingt, die richtige zeigt sich noch einmal */
    druck(p); if (dran) { var r = q('.st-t.an'); if (r) { r.classList.remove('hier'); void r.offsetWidth; r.classList.add('hier'); } } return;
  }
  treffer(T.n); T.n++;
  if (T.art === 'c') { T.art = 'pause'; leuchten(0); sagen('Dein erster Ton!', 'Das war das C.'); spaeter(melodie, 1000); return; }
  if (T.n < SELBST) { T.ziel = MEL[T.n][1] - 0.04; leuchten(MEL[T.n][0]); sagen('Jetzt eine Melodie', T.n === 1 ? 'Noch einmal dieselbe.' : 'Und jetzt die daneben.'); return; }
  /* geschafft: die App spielt die Melodie zu Ende, währenddessen kommt die Frage */
  T.art = 'auto'; FERTIG = true; var vor = SCHLAG * 1.1; T.ab = KTKlang.uhr() + vor;
  MEL.slice(SELBST).forEach(function (x) { KTKlang.tippen(x[0], 0.62, x[2] * SCHLAG, vor + (x[1] - 3) * SCHLAG); });
  BASS.forEach(function (x) { KTKlang.tippen(x[0], 0.36, x[2] * SCHLAG, vor + (x[1] - 3) * SCHLAG); });
  leuchten(MEL[3][0], true); sagen('Geschafft!', 'Das ist „Freude, schöner Götterfunken“.');
  spaeter(function () { schritt(2); }, 3600);
}

/* ---------- die Frage nach dem Klavier ---------- */
function weg() { stopp(); KTKlang.tippStill(); }
function weiter(wie) { weg(); A.stufe(1); A.schliessen(); A.lektion(wie); }
function wahl(w) {
  if (w === 'mik') { A.erklaert(); weiter('spielen'); return; }   /* was das Mikrofon tut, steht schon hier, die Karte davor entfällt */
  if (w === 'schau') { weiter('ansehen'); return; }
  var info = q('.st-info'), da = function () { clearInterval(KU); KU = 0; weiter('spielen'); };
  info.textContent = 'E-Piano wird gesucht …';
  A.kabel().then(function (n) {
    if (SCH !== 2 || A.el.hidden) return; if (n) { da(); return; }
    info.textContent = 'Noch kein E-Piano gefunden. Schalte es ein und steck das Kabel ins Handy. Dann geht es von selbst los.';
    clearInterval(KU); KU = setInterval(function () { if (A.kabelDa()) da(); }, 400);
  }, function () { info.textContent = 'Das Kabel geht hier gerade nicht. Nimm das Mikrofon oder schau erst einmal zu.'; });
}
/* Zurück-Taste und Pfeil. false: diese Einführung ist nicht offen */
function zurueck() {
  if (!E || !A.el.classList.contains('st30')) return false;
  if (SCH > 0) schritt(SCH - 1); else { A.stufe(1); A.schliessen(); }
  return true;
}
/* ruft app.js beim Schließen */
function zu() { if (!E) return; stopp(); KTKlang.tippStill(); if (FX) FX.stop(); SCH = -1; A.el.classList.remove('st30'); }

var CSS = '#onb.st30>*:not(#st30){display:none!important}#onb.st30{touch-action:manipulation}' +
'#st30{position:absolute;inset:0;overflow:hidden;color:#F5F1FF;font-family:var(--ui);--nb:clamp(38px,12vw,54px)}#st30 [hidden]{display:none!important}' +
'.st-s{position:absolute;inset:0;display:flex;flex-direction:column;animation:stAuf .3s ease-out both}@keyframes stAuf{from{opacity:0}}' +
'#st30 h2{margin:0;font:italic 600 clamp(34px,10.4vw,50px)/1.06 var(--serif);color:#fff;text-align:center;text-shadow:0 2px 18px rgba(0,0,0,.7),0 0 26px rgba(164,120,255,.35)}' +
'#st30 p{margin:10px auto 0;max-width:30ch;font:400 17px/1.42 var(--ui);color:#E6DFF2;text-align:center;text-shadow:0 1px 10px rgba(0,0,0,.8)}' +
'.st-1{justify-content:flex-end}.st-u{position:relative;z-index:2;width:100%;max-width:560px;margin:0 auto;box-sizing:border-box;padding:0 20px calc(22px + env(safe-area-inset-bottom,0px))}#st30 .st-u .onb-btns{display:grid;grid-template-columns:1fr 1.35fr;gap:10px;margin-top:26px}#st30 .st-u .onb-btns button{width:100%;margin:0;padding:0 8px;font-size:17px!important}#st30 .st-u .st-los{font-size:20px!important}' +
'.st-2,.st-3{background:linear-gradient(180deg,rgba(8,5,22,.35),rgba(8,5,22,.1) 40%,rgba(8,5,22,.55)),url(onb/bild-2.webp) 50% 100%/cover no-repeat}' +
'.st-kopf{flex:none;padding:calc(64px + env(safe-area-inset-top,0px)) 20px 8px}.st-kopf p{min-height:24px}' +
'.st-spiel{flex:1;min-height:0;display:flex;flex-direction:column;width:100%;max-width:520px;margin:0 auto}' +
'.st-bahn{flex:1;min-height:0;position:relative;overflow:hidden;-webkit-mask-image:linear-gradient(180deg,transparent,#000 22%);mask-image:linear-gradient(180deg,transparent,#000 22%)}' +
'.st-n{position:absolute;top:0;width:var(--nb);box-sizing:border-box;border-radius:999px;border:2px solid #9BEBFF;background:linear-gradient(180deg,#2C6BFF,#1746E0);box-shadow:inset 0 0 12px rgba(140,220,255,.55),0 0 18px rgba(50,130,255,.75);will-change:transform;transition:opacity .16s}.st-n b{position:absolute;left:0;right:0;bottom:9px;text-align:center;font:700 19px/1 var(--ui);color:#fff}.st-n.weg{opacity:0}' +
'.st-licht{position:absolute;bottom:0;width:20%;height:78%;transform-origin:50% 100%;background:radial-gradient(60% 100% at 50% 100%,rgba(190,240,255,.95),rgba(60,140,255,.5) 38%,rgba(60,140,255,0) 74%);animation:stLicht .6s ease-out both}@keyframes stLicht{0%{opacity:0;transform:scaleY(.25)}18%{opacity:1}100%{opacity:0;transform:scaleY(1.1)}}' +
'.st-linie{flex:none;height:4px;border-radius:2px;background:linear-gradient(90deg,#C49AFF,#9BEBFF);box-shadow:0 0 16px rgba(155,200,255,.95)}' +
'.st-tasten{flex:none;position:relative;display:flex;height:clamp(150px,31vh,250px);padding:0;touch-action:none;-webkit-user-select:none;user-select:none;-webkit-touch-callout:none;margin-bottom:calc(14px + env(safe-area-inset-bottom,0px))}' +
'.st-t{flex:1 1 0;min-width:0;height:100%;margin:0;padding:0;position:relative;border:1px solid #2A2148;border-top:0;border-radius:0 0 12px 12px;background:linear-gradient(180deg,#CFC6E6,#F6F2FF 60%,#FFF);box-shadow:inset 0 -9px 0 #C9BEDF,0 6px 14px rgba(0,0,0,.4);color:#3A2C63;touch-action:none;-webkit-tap-highlight-color:transparent;transition:transform .07s,background .12s}.st-t b{position:absolute;left:0;right:0;bottom:20px;text-align:center;font:700 21px/1 var(--ui);pointer-events:none}' +
'.st-t.st-sw{position:absolute;top:0;z-index:2;width:12%;height:56%;margin-left:-6%;border-color:#000;border-radius:0 0 8px 8px;background:linear-gradient(180deg,#0B0816,#2B2342);box-shadow:inset 0 -7px 0 #3B3157,0 5px 10px rgba(0,0,0,.6)}' +
'.st-t.an{background:linear-gradient(180deg,#2C6BFF,#7FD8FF);color:#fff;box-shadow:inset 0 -9px 0 #2F86E8,0 0 26px rgba(80,170,255,.95);animation:stPuls 1.1s ease-in-out infinite}.st-t.an.auto{animation:none}@keyframes stPuls{50%{box-shadow:inset 0 -9px 0 #2F86E8,0 0 44px 8px rgba(120,210,255,1)}}' +
'.st-t.ab{transform:translateY(4px);background:linear-gradient(180deg,#5AA2FF,#D6F3FF)}.st-t.st-sw.ab{background:linear-gradient(180deg,#24406F,#5AA2FF)}.st-t.hier{animation:stHier .42s ease-out}@keyframes stHier{35%{transform:translateY(-9px)}}' +
'.st-ueb{position:absolute;z-index:6;right:8px;top:calc(10px + env(safe-area-inset-top,0px));min-height:44px;margin:0;padding:0 14px;color:#E3D9F7;font:600 15px var(--ui)}' +
'.st-3{overflow:auto}.st-frage{width:100%;max-width:480px;margin:auto;box-sizing:border-box;padding:calc(60px + env(safe-area-inset-top,0px)) 18px calc(16px + env(safe-area-inset-bottom,0px))}.st-3 h2{margin-bottom:0}#st30 .st-frage h2{font-size:clamp(32px,9.4vw,44px)}.st-frage>h2+p{margin-bottom:22px!important}' +
'.st-w{display:flex;align-items:center;gap:14px;width:100%;min-height:76px;margin:0 0 12px;padding:12px 16px;text-align:left;border-radius:18px;color:#F5F1FF;background:linear-gradient(180deg,rgba(48,24,118,.86),rgba(24,12,66,.9));border:1px solid rgba(139,92,246,.6);box-shadow:inset 0 1px 0 rgba(255,255,255,.14),0 0 18px rgba(124,58,237,.35)}.st-w:active{background:#4D1698}.st-w[data-w="mik"]{border:1.5px solid #C9A7FF;background:linear-gradient(180deg,#7B2FF7,#5A1BB9)}.st-w svg{flex:none;width:28px;height:28px;color:#E3D0FF}.st-w b{display:block;font:600 18px/1.2 var(--ui)}.st-w small{display:block;margin-top:3px;font:400 14.5px/1.35 var(--ui);color:#DCD0F2}' +
'#st30 .st-info{min-height:20px;margin:0 auto;font-size:15px;color:#E9DCFF}.st-info:empty{display:none}.st-kann{display:block;min-height:44px;margin:4px auto 0;padding:0 16px;color:#D9C8FF;font:600 15px var(--ui)}' +
/* niedrige Handys (320 x 568) */
'@media (orientation:portrait) and (max-height:640px){.st-kopf{padding-top:calc(58px + env(safe-area-inset-top,0px))}#st30 h2{font-size:32px}#st30 p{font-size:15.5px;margin-top:6px}#st30 .st-u .onb-btns{margin-top:16px;grid-template-columns:1fr 1.1fr}#st30 .st-u .onb-btns button{font-size:15px!important}.st-frage{padding-top:calc(52px + env(safe-area-inset-top,0px))}#st30 .st-frage h2{font-size:29px}.st-frage>h2+p{margin-bottom:14px!important}.st-w{min-height:68px;margin-bottom:9px;padding:9px 13px;gap:12px}.st-w b{font-size:16.5px}.st-w small{font-size:13.5px}}' +
/* Querformat: Text links, Spiel rechts */
'@media (orientation:landscape) and (max-height:520px){#st30{--nb:48px}#st30 h2{font-size:32px}#st30 p{font-size:15.5px;margin-top:6px}.st-1 .onb-scene>img{object-position:50% 26%}#st30 .st-u .onb-btns{margin-top:12px}#st30 .st-u{max-width:none;padding:70px max(20px,calc(50vw - 270px)) calc(12px + env(safe-area-inset-bottom,0px));background:linear-gradient(180deg,rgba(8,5,22,0),rgba(8,5,22,.82) 34%,rgba(8,5,22,.94))}#st30 .st-u p,#st30 .st-frage p{max-width:none}#st30 .st-u .onb-btns button{min-height:50px!important}' +
'.st-2{flex-direction:row;align-items:stretch}.st-kopf{flex:0 0 38%;align-self:center;padding:0 16px 0 24px;box-sizing:border-box}.st-spiel{flex:1;max-width:none;margin:0 max(12px,env(safe-area-inset-right,0px)) 0 0}.st-tasten{height:46vh;margin-bottom:calc(8px + env(safe-area-inset-bottom,0px))}.st-ueb{right:auto;left:14px;top:auto;bottom:10px}.st-bahn{-webkit-mask-image:none;mask-image:none}' +
'.st-frage{max-width:760px;display:grid;grid-template-columns:repeat(3,1fr);gap:0 10px;padding:12px 20px}.st-frage>h2,.st-frage>p,.st-kann{grid-column:1/-1}.st-frage>h2+p{margin-bottom:14px!important}.st-w{align-items:flex-start;min-height:104px;padding:12px;gap:10px;margin:0}.st-w b{font-size:16px}.st-w small{font-size:13.5px}.st-w svg{width:24px;height:24px}#st30 .st-info{margin-top:8px}}' +
'@media (orientation:landscape) and (max-height:350px){#st30 .st-frage h2{font-size:27px}#st30 .st-frage p{margin-top:3px;font-size:14px}.st-frage>h2+p{margin-bottom:8px!important}.st-frage{padding:8px 16px 4px}#st30 .st-frage>h2{margin:0 40px}}' +
'.rm .st-s,.rm .st-t.an,.rm .st-t.hier,.rm .st-licht{animation:none}.rm .st-licht{opacity:.5}';

window.KTStart = {
  /* app.js reicht herein: el (#onb), an, ico, stufe, schliessen, lektion, elise, kabel, kabelDa, erklaert, neu (erster Start) */
  start: function (a) { A = a; if (!an()) return; if (a.neu) KTKlang.vorab([60, 62, 64, 65]); var s = a.zeile; if (s) s.textContent = 'Der erste Ton und die Frage nach deinem Klavier'; },
  an: an, oeffnen: oeffnen, zurueck: zurueck, zu: zu, stand: function () { return { schritt: SCH, art: T.art, n: T.n, fertig: FERTIG }; }
};
})();
