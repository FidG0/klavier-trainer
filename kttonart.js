/* Klavier Trainer: Tonart verschieben (30.12.2026, Schalter tonart30, seit 30.12. an, Rückfall ?tonart30=0).
   Minus 6 bis plus 6 Halbtöne, je Stück gemerkt (kt:tonart:<Stück>). Gerechnet wird auf demselben Weg wie die leichteren Stufen (stufeAnwenden in app.js): S.orig behält das Original,
   S.notes trägt die verschobenen Töne, der Klang kommt aus ktklang.js. Darum stimmen Tasten, Finger, Kamera, Warten, Mitspielen und Aufnahme von selbst.
   Sterne und Können hängen nicht an der Tonart. Hier: Grenzen, Speichern und die Zeile im Übungsbogen und in „Dieses Stück“. Prüfung: tests/finger/pruefen.js */
(function (G) {
'use strict';
var Q = typeof location !== 'undefined' ? (/[?&]tonart30=([01])/.exec(location.search) || [])[1] : null, MAX = 6, TIEF = 21, HOCH = 108;
function an(set) { return Q ? Q === '1' : !!set && set.tonart30 !== false; }
function lies(id) { try { var n = Math.round(+localStorage.getItem('kt:tonart:' + id)); return n >= -MAX && n <= MAX ? n || 0 : 0; } catch (e) { return 0; } }
function merk(id, k) { try { if (k) localStorage.setItem('kt:tonart:' + id, String(k)); else localStorage.removeItem('kt:tonart:' + id); } catch (e) {} }
/* so weit wie gewünscht, aber nie über die 88 Tasten hinaus: kein Ton fällt weg */
function grenze(N, k) {
  var lo = 999, hi = -1; N.forEach(function (n) { if (n.p < lo) lo = n.p; if (n.p > hi) hi = n.p; }); if (hi < 0) return 0;
  k = Math.max(-MAX, Math.min(MAX, k)); return k < 0 ? Math.max(k, Math.min(0, TIEF - lo)) : Math.min(k, Math.max(0, HOCH - hi));
}
function name(k, leicht) { return k ? Math.abs(k) + (Math.abs(k) === 1 ? ' Halbton ' : ' Halbtöne ') + (k > 0 ? 'höher' : 'tiefer') : leicht ? 'Normal' : 'Original'; }
var CSS = '.tonz{flex-wrap:wrap}.tonz .tnb{display:flex;gap:8px;flex:none}.tonz .tnb button{width:48px;height:48px;padding:0;border:1px solid rgba(185,162,255,.35);border-radius:14px;background:rgba(206,184,255,.1);color:#F2EEF6;font:600 24px/1 var(--ui)}.tonz .tnb button:active{transform:scale(.96)}.tonz .tnb button:disabled{opacity:.35}' +
  '.tonz label b{display:block;margin-top:2px;font-size:15px;font-weight:600;color:#CBB2FF}.tonz .tnz{flex:1 0 100%;min-height:44px;margin:-4px 0 -6px;padding:0;border:0;background:none;color:#CBB2FF;font:600 14px var(--ui);text-align:left}';
/* el: Zeile .set. o: k jetzt, tief und hoch (geht noch weiter), leicht (Stufe spielt in einer leichteren Tonart), ton (es gibt einen Originalton, der jetzt ausbleibt), los(k) */
function zeile(el, o) {
  if (!document.getElementById('tonzcss')) { var st = document.createElement('style'); st.id = 'tonzcss'; st.textContent = CSS; document.head.appendChild(st); }
  el.classList.add('tonz');
  if (!el.firstChild) el.innerHTML = '<label>Tonart<b aria-live="polite"></b><small></small></label><span class="tnb"><button type="button" data-d="-1" aria-label="Einen Halbton tiefer">−</button><button type="button" data-d="1" aria-label="Einen Halbton höher">+</button></span><button type="button" class="tnz" data-d="0">Zurück zum Original</button>';
  var ende = (!o.tief && o.k > -MAX) || (!o.hoch && o.k < MAX);
  el.querySelector('b').textContent = name(o.k, o.leicht);
  el.querySelector('small').textContent = o.k && o.ton ? 'Nur der Klavierklang der App ist verschoben. Der Originalton bleibt deshalb aus.' : ende ? (o.tief ? 'Höher geht es hier nicht, sonst fehlen Tasten.' : 'Tiefer geht es hier nicht, sonst fehlen Tasten.') : 'Tasten, Finger und Klang ziehen mit.';
  var B = el.querySelectorAll('button'); B[0].disabled = !o.tief; B[1].disabled = !o.hoch; B[2].style.display = o.k ? '' : 'none'; B[2].textContent = o.leicht ? 'Zurück auf Normal' : 'Zurück zum Original';
  Array.prototype.forEach.call(B, function (b) { b.onclick = function () { var d = +this.dataset.d; o.los(d ? o.k + d : 0); }; });
}
var X = { an: an, lies: lies, merk: merk, grenze: grenze, name: name, zeile: zeile, MAX: MAX };
if (typeof module !== 'undefined' && module.exports) module.exports = X; G.KTTonart = X;
})(typeof window !== 'undefined' ? window : globalThis);
