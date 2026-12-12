# Klavier Trainer: Referenz-Spezifikation (Sollbild)

Stand: 10.12.2026. Diese Datei beschreibt die Referenzbilder so genau, dass jede Version dagegen geprüft werden kann. Alle Zahlen sind gemessen (ImageMagick, Python/Pillow), nicht geschätzt, außer wo ausdrücklich "geschätzt" steht.

## 0. Grundlagen

### 0.1 Quellen

| Kürzel | Datei | Inhalt |
|---|---|---|
| C1 | `/mnt/user-data/uploads/26488cad-image.png` (1536 x 1024) | Splash, Laden 78 %, Einführung 1/4, 2/4, 4/4, Logo-Varianten, Ladeanimation (Loop), Farbpalette, Masterprompt (Final) |
| C2 | `/mnt/user-data/uploads/5c0dc1dc-image.png` (1536 x 1024) | App-Icon, großes Logo, Ladesequenz in 5 Bildern, Willkommen, So funktioniert es, Dein Level, Startseite, Lieder, Video importieren, Einstellungen, Spielansicht, Designsystem, Effekte |
| PA | `eb54ff5d-attachment.txt` | Phase A: Marke, Splash, Laden, Einführung |
| PB | `cbc958ae-attachment.txt` | Phase B: ganze App |
| PH | `bd4a410b-attachment.txt` | Hände |
| PV | `bc1a3398-attachment.txt` | Visual Upgrade |

Hinweis: `156e6f1f-image.png` ist bytegleich mit C1, `4af207da-image.png` bytegleich mit C2.

### 0.2 Ausschnitte (nur in /tmp/refspec, nicht im Repo)

Exakte Rahmen in Collage-Pixeln (inklusive 1 px Mockup-Rand):

| Datei `/tmp/refspec/...` | Quelle | x0..x1, y0..y1 | B x H (Rpx) | entspricht altem Ausschnitt |
|---|---|---|---|---|
| `c1_splash.png` | C1 | 33..344, 5..493 | 312 x 489 | `/tmp/cmp/r_splash.png` |
| `c1_laden.png` | C1 | 359..642, 5..493 | 284 x 489 | `r_load.png` |
| `c1_onb1.png` | C1 | 655..949, 5..493 | 295 x 489 | `r_onb1.png` |
| `c1_onb2.png` | C1 | 965..1251, 5..493 | 287 x 489 | `r_onb2.png` |
| `c1_onb4.png` | C1 | 1265..1523, 5..493 | 259 x 489 | `r_onb4.png` |
| `c2_seq1_logo.png` | C2 | 562..718, 11..288 | 157 x 278 | neu |
| `c2_seq2_vorbereitet.png` | C2 | 752..911, 11..288 | 160 x 278 | neu |
| `c2_seq3_bibliothek.png` | C2 | 952..1110, 11..288 | 159 x 278 | neu |
| `c2_seq4_toene.png` | C2 | 1149..1309, 11..288 | 161 x 278 | neu |
| `c2_seq5_fastbereit.png` | C2 | 1347..1512, 11..288 | 166 x 278 | neu |
| `c2_willkommen.png` | C2 | 7..181, 309..712 | 175 x 404 | neu |
| `c2_sofunktionierts.png` | C2 | 190..358, 309..712 | 169 x 404 | neu |
| `c2_level.png` | C2 | 366..531, 309..712 | 166 x 404 | neu |
| `c2_home.png` | C2 | 538..742, 309..712 | 205 x 404 | `r_home.png` |
| `c2_lieder.png` | C2 | 749..928, 309..712 | 180 x 404 | `r_lib.png` |
| `c2_import.png` | C2 | 936..1110, 309..712 | 175 x 404 | `r_imp.png` |
| `c2_einstellungen.png` | C2 | 1118..1272, 309..712 | 155 x 404 | `r_set.png` |
| `c2_spiel.png` | C2 | 1280..1528, 309..712 | 249 x 404 | `r_play.png` |
| `p_logovarianten.png`, `p_ladeloop.png`, `p_farbpalette.png` | C1 | Tafeln unten | | neu |
| `p_appicon_logo.png`, `p_designsystem.png`, `p_effekte.png` | C2 | Tafeln | | neu |

Zu jedem Ausschnitt gibt es eine 4-fach vergrößerte Fassung `*_x4.png`. Gitter-Zooms mit Koordinaten: `g_spiel.png`, `g_spiel_kb.png`, `g_spiel_noten_l.png`, `g_spiel_noten_r.png`, `g_home.png`, `g_lieder.png`, `g_import.png`, `g_einst.png`, `g_onb1_haende.png`. Hände: `haende_spiel_links.png`, `haende_spiel_rechts.png`, `haende_onb1_links.png`, `haende_onb1_rechts.png`.

### 0.3 Welche Bildschirme es gibt und welche nicht

Vorhanden: Splash (C1), Laden mit Checkliste (C1), Ladesequenz in 5 Bildern (C2), Ladeanimation-Loop (C1, Tafel), Einführung 1/4, 2/4, 4/4 (C1), Einführung Willkommen, So funktioniert es, Dein Level (C2, 5 Punkte), Startseite, Lieder, Video importieren, Einstellungen, Spielansicht Hochformat (C2), Logo/Icon-Tafeln, Farbpalette, Designsystem, Effekte.

Nicht vorhanden (in beiden Collagen gesucht): Einführung 3/4 (C1), zwei der fünf Einführungsseiten aus C2, Lernweg / Übungsdialog (Warten, Mitspielen, Ansehen), Fortschritt, Üben, Erfolge, Profil, Abschlussbildschirm, Fehler- und Offline-Zustände, Querformat, geteilte Klaviatur, Themen Mondnacht/Teich/Kristall in der Spielansicht. Für diese Bildschirme gilt nur der Text der Prompts; sie müssen aus den Bausteinen dieser Spezifikation zusammengesetzt werden (Glas-Karten, Pill-Buttons, Typografie, Farben).

Die Spielansicht im Bild zeigt das Thema "Glut" (orange links, pink rechts, rotbrauner Grund). Der Mond im Bild 4/4 und die Berglandschaft in 2/4 gehören zum Thema "Mondnacht".

### 0.4 Umrechnung auf 384 x 782 Punkte

Die Bildschirme in den Collagen haben verschiedene Seitenverhältnisse (C1: 0,53 bis 0,64; C2 unten: 0,38 bis 0,62; Ziel: 0,491). Darum gelten drei Regeln:

1. Senkrechte Lage: Prozent der Bildschirmhöhe x 782 pt.
2. Waagerechte Lage und Breiten von Flächen, die über die Breite laufen: Prozent der Breite x 384 pt.
3. Feste Bauteilgrößen (Schriftgrad, Buttonhöhe, Icons, Radien, Konturen, Abstände innerhalb von Bauteilen): Referenzpixel (Rpx) x s, mit s = min(384 / B, 782 / H).

| Bildschirm | B x H Rpx | sx = 384/B | sy = 782/H | s |
|---|---|---|---|---|
| C1 Splash | 312 x 489 | 1,231 | 1,599 | 1,231 |
| C1 Laden | 284 x 489 | 1,352 | 1,599 | 1,352 |
| C1 Einführung 1/4 | 295 x 489 | 1,302 | 1,599 | 1,302 |
| C1 Einführung 2/4 | 287 x 489 | 1,338 | 1,599 | 1,338 |
| C1 Einführung 4/4 | 259 x 489 | 1,483 | 1,599 | 1,483 |
| C2 Ladesequenz | 160 x 278 | 2,400 | 2,813 | 2,400 |
| C2 Willkommen | 175 x 404 | 2,194 | 1,936 | 1,936 |
| C2 So funktioniert es | 169 x 404 | 2,272 | 1,936 | 1,936 |
| C2 Dein Level | 166 x 404 | 2,313 | 1,936 | 1,936 |
| C2 Startseite | 205 x 404 | 1,873 | 1,936 | 1,873 |
| C2 Lieder | 180 x 404 | 2,133 | 1,936 | 1,936 |
| C2 Import | 175 x 404 | 2,194 | 1,936 | 1,936 |
| C2 Einstellungen | 155 x 404 | 2,477 | 1,936 | 1,936 |
| C2 Spielansicht | 249 x 404 | 1,542 | 1,936 | 1,542 |

Folge: Bei C1 und bei der Spielansicht ist das Ziel höher als die Referenz. Der zusätzliche Platz verteilt sich über die Prozentlagen; flexible Flächen (Hintergrund, Notenbühne, Hero-Bild) wachsen mit, feste Bauteile nicht.

Schriftgrade: Für Sans-Texte wurde die gemessene Textbreite mit Inter (Regular, Medium, SemiBold) nachgerechnet; der Wert ist der Schriftgrad, bei dem Inter genau diese Breite hat (Genauigkeit etwa plus/minus 8 %). Für Serifen wird die gemessene Versalhöhe angegeben und daraus der Schriftgrad für Playfair Display (Versalhöhe 0,708 em) und Cormorant Garamond (0,637 em).

Spaltenschlüssel der Elementtabellen: `Y %` Oberkante in Prozent der Höhe, `Y pt` Oberkante in pt, `Unten pt` Unterkante in pt, `H pt` feste Höhe (Rpx x s), `X %` linke Kante in Prozent, `X pt`, `B pt` Breite (Prozent x 384).

Der helle, abgerundete Rahmen um jeden Bildschirm (etwa #8F6BD0 bis #C08BE0, 1 Rpx, Radius etwa 14 Rpx, mit violettem Außenleuchten) ist der Mockup-Rahmen der Collage. Er wird NICHT nachgebaut.

---

## 1. Globales Designsystem

### 1.1 Farben

Die Bilder enthalten zwei beschriftete Paletten. Gemessen ist der Median der Farbfläche (Flächen haben einen leichten Glanzverlauf, darum weichen Messwerte vom Etikett ab).

| Token | C1-Palette Etikett | C1 gemessen | C2-Designsystem Etikett | C2 gemessen | Prompt PA | Festlegung (Bild hat Vorrang) |
|---|---|---|---|---|---|---|
| Hintergrund | #070610 | #120F21 | #070610 | #02020D | #08070E | **#070610** |
| Oberfläche / Glas | #1A1230 | #211445 | #1A1230 ("Glass") | #483986 | #141121 (Surface), #1D172C (Elevated) | **#1A1230** |
| Primär | #9254F5 | #8440F9 | #8B5CF6 | #823FF5 | #A478FF | **#9254F5** (C2-Wert #8B5CF6 als Variante) |
| Akzent / Primär hell | #C49AFF | #BF91FC | | | #CEB8FF | **#C49AFF** |
| Links (Hand, Noten) | #FF943C | #FE8E47 | #FF943C ("Orange") | #FC823C | #FFAC52 | **#FF943C** |
| Rechts (Hand, Noten) | #36BFFF | #2CB3FE | #36BFFF ("Blau") | #2AA4FE | #43BAFF | **#36BFFF** |
| Pink (Glut rechts) | | | #FF4D9E | #FB3CA4 | | **#FF4D9E** |
| Highlight | #FFD36A | #FED378 | | | | **#FFD36A** |
| Text | #F5F1FF | #E1D5F6 | | | #F5F0E8 | **#F5F1FF** |
| Text sekundär | | gemessen in Screens: #A9A2BB bis #C6C0CC | | | #A9A2BB | **#A9A2BB** |

Wiederkehrende gemessene Flächenfarben:

| Rolle | gemessen |
|---|---|
| App-Grund oben (C2) | #09081C, #0B0716, #0A071C |
| App-Grund Mitte | #08051A bis #0B0723 |
| Violetter Lichthof oben rechts (C2) | #1A0C2C, #1F0D3A, #1F1048 |
| Karte, Füllung dunkel | #16102C, #17112C, #0A0521 bis #190B42 |
| Karte, Rand 1 px | #3F2862 bis #5F4388 (Startseite), #2E2453 bis #352C5D (Optionen 4/4), #573D80 (Kacheln) |
| Karte, Oberkante Lichtkante | Mitte bis #F4E9FD, nach außen auf Randfarbe auslaufend |
| Trennlinie in Listen | #151431, #181632, #2E1E5A |
| Bottom-Nav Fläche | #0B0A29, obere Kante #373462 |
| Aktiv-Violett (Icons, Chips) | #DA52FC, #DB56FC, #801AD6 (Chip-Füllung), Label #C695F4 |
| Herz aktiv | #EA554E |

### 1.2 Typografie

| Rolle | Charakter im Bild | Prompt | Festlegung |
|---|---|---|---|
| Wortmarke "Klavier Trainer" | Serif, kursiv, hoher Strichkontrast, scharfe Serifen, SemiBold; Verlauf weiß nach violett | PA: Cormorant Garamond; C2-Tafel: Playfair Display (Titel) | Playfair Display Italic 600 (optisch näher am Bild: breitere Kursive, höhere x-Höhe als Cormorant). Cormorant nur, wenn Playfair lizenzrechtlich ausfällt; dann Schriftgrad um Faktor 1,11 erhöhen. |
| Emotionale Überschriften (1/4, 4/4) | Serif; 1/4 kursiv, 4/4 aufrecht; weiß #EEEAF0 / #E8E5ED; kein Verlauf | PA: Serif | wie oben, aufrecht für 4/4 |
| UI-Text | geometrisch-humanistische Sans, Medium bis SemiBold für Titel, Regular für Fließtext | PA: Manrope oder Outfit; C2-Tafel: Inter / Manrope | Manrope (Inter als Ersatz); Zahlen tabellarisch |
| Zeitangaben | Sans Medium, tabellarische Ziffern | PA | Manrope mit `font-variant-numeric: tabular-nums` |

Konsolidierte Schriftskala (aus den Messungen der Kapitel 3 bis 6, pt auf 384 x 782):

| Stufe | Wert | gemessen in |
|---|---|---|
| Wortmarke Splash | Versalhöhe 42 pt, Playfair 59 pt, Zeilenabstand 0,92 em | Splash |
| Wortmarke Laden | Versalhöhe 34 pt, Playfair 48 pt | Laden C1 |
| Serif-Headline Einführung | Versalhöhe 27 bis 30 pt, Playfair 38 bis 42 pt | 1/4, 4/4 |
| Bildschirmtitel Sans | 20 pt, Medium bis SemiBold | Startseite 20,4, Lieder 20,5, Import 20,7, Einstellungen 19,9 |
| Begrüßung | 21 pt SemiBold | Startseite |
| Kartentitel | 16 pt SemiBold (C1), 14,7 pt (Liste) | 2/4, Lieder |
| Fließtext | 15 bis 18 pt Regular | 1/4: 17,7; Laden: 15,1 |
| Meta / Untertitel | 13 bis 14,5 pt Regular | Lieder 14,3, Einstellungen 13 bis 14,5 |
| Nav-Label | 11 pt SemiBold | Startseite |
| Spielansicht Kopf | Titel 12,8 pt SemiBold, Untertitel 11,9 pt, Zeiten 12 pt Medium | Spiel |

### 1.3 Radien, Ränder, Glas

| Bauteil | Radius (Rpx, geschätzt aus Zoom) | pt | Rand |
|---|---|---|---|
| Kleine Bedienelemente (Icon-Buttons Spiel) | 7 | 11 | 1 px #362E46 |
| Song-Thumbnail | 5 | 10 | 1 px Songfarbe (z. B. #AB59AD) |
| Karten C1 (2/4) | 12 | 16 | 1 px #402F8A unten, Lichtkante oben |
| Optionskarten 4/4 | 11 | 16 | 1 px #2E2453 (inaktiv), 1,5 px #D79BF1 (aktiv) |
| Hero-Karte Startseite | 8 | 15 | 1 px #513A82 |
| Kacheln Startseite | 7 | 13 | 1 px #5F4388 |
| Primär-Button C1 (h 34 Rpx) | 13 | 17 | 1,5 px #FBE7FE oben, #A85CD5 unten |
| Primär-Button C2 | volle Pille (h/2) | 30 | 1 px #C69DEA oben, #F3ADFC unten |
| Chips | volle Pille | | 1 px #141426 |
| Hand-Auswahl Spiel | 12 (Spur), 10 (aktiv) | 18 / 15 | aktiv 1,5 px #E695DD |

Ränder sind immer 1 Rpx und meist nur oben oder unten hell (Lichtkante). Das entspricht PA ("1 CSS-Pixel mit geringer Deckkraft").

Glas-Rezept (aus Karten 2/4 und 4/4 gemessen): senkrechter Verlauf der Füllung, oben heller und violett (#33206D bis #4D1698), ab etwa 40 % der Kartenhöhe dunkel (#0B0523 bis #1E0A49). Oberkante: 1 px Lichtkante, in der Mitte am hellsten (#F4E9FD), zu den Seiten auf #6C4FA7 auslaufend. Unterkante: 1 px #402F8A mit 2 bis 4 Rpx blau-violettem Schein nach unten.

### 1.4 Buttons

| Typ | Füllung | Rand | Leuchten | Text |
|---|---|---|---|---|
| Primär C1 ("Weiter", "Jetzt starten") | Verlauf oben #8A32ED nach unten #330E74 (1/4) bzw. #5A24AB nach #3E1186 (4/4) | oben #FBE7FE, unten #A85CD5 bis #FBDDFE, 1 bis 1,5 Rpx | Außenleuchten violett #A544E6, Radius 6 bis 10 Rpx | weiß #F5ECFB, SemiBold, Pfeil "→" |
| Primär C2 ("Weiter ›", "Los geht's ›") | Verlauf #9A3CE9 oben nach #491C92 Mitte, zur Unterkante wieder #7728D2 | oben #C69DEA, unten #F3ADFC (helle Unterkante) | Außenleuchten violett 6 Rpx | weiß, Medium, Chevron "›" |
| Sekundär C1 ("Überspringen") | dunkles Glas #181232 oben nach #07041F | 1 px #3F315F | keins | #E9E3EF Medium |
| Ghost C2 ("× Abbrechen") | #1F1539 | 1 px #4F3A6E | keins | #C9BAD1 Medium |
| Text-Link C2 ("Überspringen") | ohne | ohne | ohne | #C4BEC8, 15 pt |
| Klein-Button ("Starten" in Einstellungen) | #906FB1 Mitte, Pille | hell violett | leicht | weiß SemiBold |

### 1.5 Effektstufen (Tafel "Effekte (Referenz)", C2)

Sechs Effektkacheln: Anschlag (weiß-violetter Stern mit 12 bis 16 feinen Strahlen und hellem Kern), Lichtschleier (blau-violette Bänder, die nach oben steigen und sich biegen), Funken (orange Glutpunkte mit kleinen Sternen), Spiegelung (pink-violettes Lichtband mit Reflexion darunter), Kamera-Zoom (orange links, blau rechts, Bewegungsunschärfe), Akkord-Bogen (violetter Bogen mit hellem Kopf, orange Funken). Die C1-Tafel nennt "Effektstufen: Hoch / Mittel / Sparsam".

---

## 2. Logo und App-Icon

### 2.1 Was das Bild zeigt

C1 (Splash, Laden, Tafel "Logo & Icon Variationen"): vier abstrahierte weiße Tasten als aufsteigende Balken, dazu ein elliptischer Orbit-Ring.

| Maß (Splash, Rpx) | Wert |
|---|---|
| Tastenbreite | 17 (je Taste) |
| Abstand zwischen Tasten | 6 |
| Gesamtbreite Tastengruppe | 85 (x 132 bis 217) |
| Oberkanten der Tasten (links nach rechts) | y 150, 141, 132, 123 (Stufe 9 Rpx) |
| Unterkante gemeinsam | y 191 |
| Tastenhöhen | 41, 50, 59, 68 (Verhältnis 1 : 1,22 : 1,44 : 1,66) |
| Oberkante | leicht schräg, rechte Ecke höher; Ecken rund, Radius etwa 3 |
| Kerbe | untere 18 Rpx der Taste sind beidseitig um 2 Rpx breiter (Silhouette einer weißen Klaviertaste mit Aussparung für schwarze Tasten) |
| Tastenfarbe | senkrechter Verlauf: oben farbig, unten fast weiß. Taste 1 #C25776 nach #FFE9F8; Taste 2 #76349E nach #FDF3FF; Taste 3 #542CC7 nach #FBF4FD; Taste 4 #3239CA nach #FCFAFD. Mittelwerte: #C2597D, #9D57C9, #8859F4, #6E5AF5 |
| Orbit-Ring | Ellipse, Hüllrechteck x 50..266, y 91..207, um etwa 25 Grad gegen den Uhrzeigersinn gekippt; läuft unten links vor den Tasten, oben rechts hinter ihnen |
| Ring-Farbverlauf | unten links Gold #FEE383 / #FEBE3D, dann Orange #FEAB26, Pfirsich #FE9982, oben Magenta #F87AE8 / #F17DFA, rechts Cyan-Blau #75EBFD / #2CDFFD |
| Ring-Kern | 2 bis 3 Rpx hell, Leuchten 6 bis 10 Rpx |

C2: Logo (groß, Tafel oben links): gleiche vier Balken, aber jede Taste eigene Farbe (links Orange, dann Pfirsich, Pink, rechts Blau-Violett) und statt Ring ein einzelner Schweif, der von unten links nach oben rechts über die Tasten läuft. App-Icon C2: abgerundetes Quadrat (Radius etwa 22 % der Kante) mit violett-blauem Leuchtrand, darin fünf weiße Tasten in Perspektive, vier schwarze Tasten, drei fallende Noten (orange, violett, blau) und ein Lichtschweif orange nach blau.

Tafel C1 "Logo & Icon Variationen": App-Icon (Haupt) mit Ring und Tasten auf violett-orangem Glasgrund, Monochrom (hell/dunkel) als weiße Linien, Navigations-Icon (klein) nur die vier Balken ohne Ring.

### 2.2 Widerspruch zum Prompt

PA verlangt: sieben weiße Tasten, fünf korrekt gruppierte schwarze Tasten, zwei fallende Notenbahnen (links Amber, rechts Azure), eine Resonanzlinie, Logo ohne Glow lesbar. Das Bild zeigt vier Balken mit Kerben und einen Ring. Festlegung nach Bildvorrang: Vier-Balken-Marke mit Orbit-Ring ist das Sollbild. Die Anforderung "funktioniert ohne Glow" bleibt gültig (Balken allein sind ohne Leuchten erkennbar).

---

## 3. Start: Splash, Laden, Ladesequenz

### 3.1 Splash (C1, `c1_splash.png`)

**Aufbau von oben nach unten**

| Element | Y % | Y pt | Unten pt | H pt | X % | X pt | B pt | Ausrichtung |
|---|---|---|---|---|---|---|---|---|
| Hintergrund mit Lichtschweifen | 0 | 0 | 782 | | 0 | 0 | 384 | vollflächig |
| Orbit-Ring | 18,6 | 146 | 333 | 144 | 16,0 | 62 | 267 | um Logo |
| Logo-Tasten (4) | 18,8 | 147 | 307 | 123 (Höhe 41..68 Rpx je Taste: 50..84 pt) | 42,3 | 162 | 106 | Gruppe leicht rechts der Mitte (Mitte bei 56 %) |
| Wort "Klavier" | 42,3 | 331 | 387 | 43 | 26,9 | 103 | 188 | zentriert (optische Mitte 51 %) |
| Wort "Trainer" | 51,9 | 406 | 457 | 39 | 27,2 | 105 | 206 | zentriert, rechts 3 % weiter als "Klavier" |
| Unterzeile "Deine Musik. Dein Tempo." | 62,6 | 489 | 513 | 18 | 25,6 | 98 | 203 | zentriert |
| Lichtlinie über Klaviatur | 78,5 | 614 | 620 | 5 | 0 | 0 | 384 | vollbreit |
| Klaviatur (Perspektive) | 79,8 | 624 | 731 | | 0 | 0 | 384 | vollbreit |
| davon schwarze Tasten | 79,8 | 624 | 670 | | | | | |
| Weißtasten-Front (senkrechte Fläche) | 89,2 | 698 | 731 | | | | | |
| Spiegelboden | 93,3 | 729 | 782 | | 0 | 0 | 384 | |

Abstände: Unterkante Tasten zu Oberkante "Klavier" 16 Rpx (20 pt); Grundlinie "Klavier" zu Grundlinie "Trainer" 44 Rpx (54 pt); Unterkante "Trainer" zu Unterzeile 21 Rpx (26 pt).

**Typografie**

| Text | Schrift | Größe | Farbe |
|---|---|---|---|
| Klavier / Trainer | Serif kursiv SemiBold (Playfair Display Italic 600) | Versalhöhe 34 Rpx = 42 pt, Schriftgrad Playfair 59 pt (Cormorant 66 pt) | senkrechter Verlauf über beide Zeilen. "Klavier": oben #F2EBF0, Mitte #E3D4F4, unten #C3A1F3. "Trainer": oben #E6D6EB, Mitte #D390F6, unten #CC78F9. Leichtes violettes Leuchten 4 Rpx |
| Unterzeile | Sans Regular/Medium | 13,3 Rpx = 16,4 pt | #E7E5EB, fast weiß |

**Farben**

| Stelle | gemessen |
|---|---|
| Ecken oben | #040113 (links), #020211 (rechts) |
| Mitte oben (blaue Lichtquelle) | #1A199A |
| Mitte y 12 % | #13104E |
| Hinter Wortmarke | #0E0719 |
| Rand links Mitte (orange Schweif-Zone) | #2A0C1B |
| Rand rechts Mitte | #050315 |
| Über Klaviatur Mitte (Glut) | #843E35 |
| Schweif links unten | #7F293A |
| Schweif rechts unten | #0848D3 |

**Licht und Effekte**

1. Zwei große Lichtschweife: links warm (Gold, Orange, Magenta), rechts kühl (Violett, Blau, Cyan). Sie steigen vom unteren Viertel auf, winden sich bis zum oberen Rand; Strichbreite 1 bis 3 Rpx mit weichem Schleier bis 15 Rpx.
2. Orbit-Ring mit Kern und Leuchten (siehe 2.1).
3. Sternenstaub: kleine orange und blaue Punkte (1 bis 2 Rpx), vor allem in der oberen Hälfte, etwa 30 Stück.
4. Über der Klaviatur: senkrechte Lichtsäulen und Funkenregen bei zwei Brennpunkten: orange bei x 32 % (100 Rpx), blau bei x 71 % (222 Rpx). Säulen bis etwa 67 % der Höhe.
5. Lichtlinie an der Hinterkante der Klaviatur bei 78,5 %: Kern #FFF0D7 / #FEFCF8, links rosa-orange, rechts blau #75A4FE.
6. Spiegelboden: Spiegelung der Tasten mit hellen Flecken unter den Brennpunkten (orange #F2702B, blau #C7FDFF), sonst #130C24 bis #1F1842.

**Materialien: Klaviatur**

Klaviatur in Zentralperspektive, Fluchtpunkt in der Bildmitte oberhalb; Tasten laufen nach vorne auseinander. 13 weiße Tasten sichtbar (Breite vorne etwa 24 Rpx = 30 pt). Weiße Tasten: Oberseite hell elfenbein bis lavendel, eingefärbt vom Licht (unter Orange #E5AEC6, unter Blau #8AF6FF, neutral #4B4595 bis #5653A0 im Schatten), Frontfläche dunkler. Schwarze Tasten: schwarzlila mit hellem Glanz an der Oberkante, in den Brennpunkten bernstein bzw. blau angestrahlt.

**Bewegung (Prompt PA, Bild zeigt den Endzustand)**

| Zeit | Vorgang |
|---|---|
| 0 bis 120 ms | dunkler Grund und schwach sichtbare Marke erscheinen |
| 120 bis 300 ms | zwei schmale Lichtnoten fallen aus einer orangen und einer blauen Bahn auf die Klaviatur |
| 300 bis 420 ms | Trefferlinie mit sanftem waagerechtem Lichtimpuls |
| 420 bis 650 ms | Logo voll sichtbar, kleiner Funkenregen klingt aus |
| 550 bis 800 ms | Wortmarke weich eingeblendet |
| danach | sofort nächster echter Zustand |

C1-Masterprompt nennt für den animierten Splash 0,9 bis 1,1 s Gesamtdauer. Bei schnellem Start darf verkürzt werden. Lichtschweife langsam driftend (Periode mehrere Sekunden), Funken steigen auf und verlöschen.

**Muss exakt so sein**

1. Vier Tastenbalken mit Stufen 9 Rpx, Kerben unten, Verlauf farbig oben nach weiß unten.
2. Elliptischer, gekippter Orbit-Ring Gold-Orange-Magenta-Cyan, vorne links, hinten rechts.
3. Wortmarke zweizeilig, Serif kursiv, Verlauf weiß nach violett, "Trainer" kräftiger violett.
4. Unterzeile "Deine Musik. Dein Tempo." in heller Sans bei 62,6 %.
5. Warmer Schweif links, kühler Schweif rechts, symmetrisch um die Mitte.
6. Klaviatur unten in Perspektive ab 79,8 % bis 93 %, Spiegelboden darunter.
7. Zwei Brennpunkte auf der Klaviatur: orange bei 32 %, blau bei 71 %.
8. Grund fast schwarz (#040113), blaues Licht oben Mitte.
9. Kein Button, keine Statusleiste, kein Text außer Wortmarke und Unterzeile.
10. Sternenstaub fein und spärlich, nicht flächig.

### 3.2 Laden mit Checkliste (C1, `c1_laden.png`)

**Aufbau**

| Element | Y % | Y pt | Unten pt | H pt | X % | X pt | B pt |
|---|---|---|---|---|---|---|---|
| Fallende Note "E" orange | 7,4 | 58 | 104 | 39 | 22,9 | 88 | 23 |
| Fallende Note "C" blau | 7,4 | 58 | 101 | 37 | 82,4 | 316 | 20 |
| Fallende Note "E" violett | 15,3 | 120 | 163 | 37 | 68,3 | 262 | 20 |
| Orbit-Ring (klein, nur obere Hälfte deutlich) | 19,2 | 150 | 224 | 62 | 29,6 | 114 | 130 |
| Logo-Tasten | 22,3 | 174 | 248 | 62 | 39,1 | 150 | 78 |
| "Klavier" | 34,2 | 267 | 309 | 35 | 31,3 | 120 | 203 |
| "Trainer" | 40,7 | 318 | 360 | 35 | 31,7 | 122 | 155 |
| Status "App wird vorbereitet …" | 54,4 | 425 | 446 | 18 | 26,1 | 100 | 197 |
| "78 %" | 58,9 | 461 | 480 | 16 | 45,1 | 173 | 46 |
| Fortschrittsbalken | 63,0 | 493 | 513 | 18 | 10,2 | 39 | 314 |
| Checkliste Zeile 1 (Kreis 30 pt, Text ab X 25 %) | 71,4 | 558 | 593 | | 11,3 | 43 | |
| Zeile 2 | 77,0 | 602 | | | | | |
| Zeile 3 | 82,6 | 646 | | | | | |
| Zeile 4 (läuft) | 89,0 | 696 | 726 | | | | |

Logo-Tasten hier: Breite 11 Rpx, Abstand 4 bis 5 Rpx, Oberkanten y 130, 122, 116, 109, Unterkante 154. Zeilenraster der Checkliste: 28 Rpx = 38 pt. Trennlinien 1 px #2E1E5A bei y 372, 400, 429, 460 Rpx; jede Zeile hat nach dem Text eine feine auslaufende Linie bis 92 % der Breite.

**Typografie**

| Text | Größe | Farbe |
|---|---|---|
| Klavier / Trainer | Versalhöhe 25 Rpx = 34 pt (Playfair 48 pt) | Verlauf: Klavier #F7E9FA oben nach #E3CBF3, Trainer #E5B5F8 nach violett |
| App wird vorbereitet … | 13,4 Rpx = 18 pt Regular | #DFD5E7 |
| 78 % | 13,5 Rpx = 18 pt Medium | #E0DAE7 |
| Checklisten-Text | 11,2 bis 12,4 Rpx = 15 bis 17 pt Regular | #C6C0CC bis #CEC6D8 |

**Fortschrittsbalken (gemessen)**

Höhe 13 Rpx (17,6 pt) inklusive Rand, volle Pille. Spur: #25236B nach #1F1852, Rand oben #6866CC, unten #5951B3. Füllung bis 79 % der Spur (entspricht 78 %). Farbstopps der Füllung entlang x: 0 % #FFE48B (Gold), 20 % #FFB3BC, 27 % #F983F9 (Pink), 50 % #BC6FFE (Violett), 67 % #8C89FE, 77 % #80A9FD, Kopf bei 79 %: #BBEFFF fast weiß mit blauem Stern-Glanz (#4F72FD), danach Nachleuchten #313BBA, das in die Spur ausläuft. Kanten der Füllung: oben und unten 1 px heller (#FEE3FE).

**Checkliste**

Kreis Durchmesser 21 Rpx (28 pt). Erledigt: Füllung #55256F, Ring #B77AB9 oben, Haken weiß #FAF5FB, Strich 2 Rpx. Laufend: leerer Ring #3A2A59 mit hellem Teilbogen (Spinner) etwa 120 Grad, #C6C0CC.

**Noten (Loading-Stil)**

Neonröhre: 16 Rpx breit, Radius etwa 4 Rpx. Rand 1 bis 2 Rpx hell (#FFE981, #FBC85D bei Orange; #967EFB, #ECE8FD bei Blau), Innen gesättigt (#E6521E, #F35503 Orange; #2901ED, #0F01BB Blau; #820FF5 Violett). Buchstabe weiß (#FDE8E0) in der Notenmitte, ohne Plättchen. Darüber Lichtspur nach oben (Schweif 100 bis 150 Rpx lang, von Notenfarbe auf dunkel auslaufend, z. B. #82321E bis #EB7127).

**Hintergrund**

Ecken #04010D bis #050313, oben Mitte blauer Schein #2429C4, Mitte #08041E, unten #0A0826. Links unten orange Rauchschwaden (#2D0D17), rechts violette (#270A30). Feine orange Glutpunkte (1 Rpx) links.

**Bewegung**

Noten fallen stetig (Prompt PA: einzelne schmale Noten fallen auf die Tasten). Balkenkopf mit wanderndem Glanzstern. Häkchen erscheinen nacheinander, sobald der echte Schritt fertig ist; Spinner dreht (etwa 1 s pro Umdrehung). Keine erfundenen Prozente (PA).

**Muss exakt so sein**

1. Logo kleiner als im Splash, Wortmarke darunter zentriert.
2. Fallende Neonnoten mit weißem Buchstaben: orange links, blau und violett rechts.
3. Status in zwei Zeilen: Text, darunter Prozent.
4. Balken 81,7 % der Breite, Verlauf Gold, Pink, Violett, Blau-Weiß-Kopf.
5. Stern-Glanz am Balkenkopf.
6. Vier Zeilen Checkliste mit violetten Kreisen und weißen Haken.
7. Laufender Schritt mit Teilring-Spinner und "…".
8. Trennlinien sehr dunkel (#2E1E5A).
9. Keine Hände, keine Klaviatur.
10. Grund dunkel mit warmem Rauch links und kühlem rechts.

### 3.3 Ladesequenz in fünf Bildern (C2, `c2_seq*.png`)

Die fünf Bilder zeigen den zeitlichen Ablauf: Logo, dann vier Ladezustände. Maße für Bild 2 bis 4 (B 160, s 2,4):

| Element | Y % | Y pt | Unten pt | H pt | X % | B pt |
|---|---|---|---|---|---|---|
| Bogen-Klaviatur (konvex, Mitte oben) | 48,9 | 383 | 470 | 74 | 0 | 384 |
| "Klavier" | 64,7 | 506 | 546 | 34 | 33,8 | 134 |
| "Trainer" | 71,2 | 557 | 588 | 26 | 36,2 | 122 |
| Statuszeile | 81,3 | 636 | 658 | 19 | 23,1 | 209 |
| Fortschrittsbalken | 88,1 | 689 | 717 | 24 (Rpx 9 bis 10) | 12,5 | 290 |
| Prozent | 93,9 | 734 | 751 | 14 | 44,4 | 29 |

| Bild | Status | Prozent | Füllung gemessen | Farbverlauf der Füllung |
|---|---|---|---|---|
| 1 | nur Logo und Wortmarke, linksbündig-mittig, Logo bei 33 bis 45 %, Klavier 47,5 %, Trainer 58 % | | | violette und orange Lichtfäden unten links |
| 2 | "Wird vorbereitet …" | keine Zahl | 72 % | #A86AED, #792AEF, #CC41F0, #FB5FB6, #FD9275, #FDB071 (Violett nach Orange) |
| 3 | "Musikbibliothek wird geladen …" | 48 % | 60 % (Abweichung im Bild) | #592FFB, #8255FE, #9983FE, #D5C7FE (Violett nach Lavendel-Weiß) |
| 4 | "Töne werden erkannt …" | 78 % | 78 % | #5930FC, #845BFE, #BCA8FD, #F0E4FC |
| 5 | "Fast bereit …" | 100 % | 100 % | #7833FC, #CE63FE, #FDE3FE, #EC99F6 |

Bild 5: Erfolgsring Durchmesser 60 Rpx (144 pt), Mitte bei 50 % Breite und 45 % Höhe; Ring 2 Rpx, links Orange #FC925D, oben Violett, rechts Blau #0C49EE mit Cyan-Glanz #8FECFE; Haken lavendel #B99FFB bis weiß. Status bei 80 %, Schrift 25 pt Medium.

Schrift: Status 19 bis 20 pt Regular (#BEBAC6), Prozent 11 pt (#A398BB). Wortmarke in Bild 2 bis 4: "Klavier" Grau-Weiß #CFC9D7, "Trainer" Violett #C7A2E3.

Bogen-Klaviatur: Oberkante als Bogen, höchster Punkt Mitte y 136 Rpx, an den Rändern 10 Rpx tiefer; Lichtlinie auf dem Bogen (#F7AFF6 Kern); Tasten #E9CAB4 bis #F4CAE2 unter Licht, schwarze Tasten #1D0E2B. Über dem Bogen fallen 4 bis 7 Noten (Pink, Violett, Orange, Blau), Breite 9 bis 15 Rpx, und erzeugen am Kontakt Lichtsäulen.

**Bewegung**: Übergang Bild 1 nach 2: Logo schrumpft und wandert nach unten zur Wortmarke, Klaviatur blendet ein. Bild 2 bis 4: echte Statusmeldungen wechseln, Balken wächst. Bild 5: Klaviatur und Noten blenden aus, Erfolgsring zeichnet sich (Ring füllt sich im Uhrzeigersinn, danach Haken). C1-Tafel "Ladeanimation (Loop)" zeigt dieselbe Idee als Schleife: gerade Klaviatur, Noten fallen, orange und blaue Schleier steigen beim Kontakt auf; Prompt PA: Kontaktstern, aufsteigende Lichtschleier, Funken, Reflexion unter der Klaviatur, stumm.

**Muss exakt so sein**

1. Bogenförmige Klaviatur in der Mitte, nicht unten.
2. Wortmarke klein unter der Klaviatur.
3. Statuszeile mit "…" über dem Balken, Prozent unter dem Balken.
4. Balkenfarbe wechselt je Zustand (siehe Tabelle).
5. Ohne bekannte Prozentzahl keine Zahl anzeigen (Bild 2).
6. Erfolgsring orange nach blau mit Haken in Bild 5.
7. Keine Checkliste in dieser Variante.
8. Noten über der Klaviatur in Orange, Pink, Violett, Blau.
9. Dunkler Grund #06051D bis #120C29.
10. Balken 75 % der Breite, zentriert.

---

## 4. Einführung

### 4.1 Einführung 1/4 "Deine Musik beginnt hier." (C1, `c1_onb1.png`)

**Aufbau**

| Element | Y % | Y pt | Unten pt | H pt | X % | X pt | B pt |
|---|---|---|---|---|---|---|---|
| Seitenzahl "1 / 4" | 5,3 | 42 | 54 | 10 | 46,8 | 180 | 30 |
| Note C orange (lang) | 10,6 | 83 | 181 | 79 | 33,2 | 128 | 22 |
| Note G blau (lang) | 13,5 | 106 | 205 | 81 | 68,1 | 262 | 22 |
| Hände-Zone | 32,7 | 256 | 421 | | 0 | 0 | 384 |
| Lichtlinie Klaviatur-Oberkante | 40,3 | 315 | 321 | 5 | 0 | 0 | 384 |
| Headline Zeile 1 "Deine Musik" | 57,3 | 448 | 486 | 31 | 25,8 | 99 | 212 |
| Headline Zeile 2 "beginnt hier." | 63,8 | 499 | 550 | 42 | 22,7 | 87 | 223 |
| Fließtext 2 Zeilen | 72,6 | 568 | 619 | | 12,5 | 48 | 295 |
| Seitenpunkte (4) | 84,5 | 660 | 675 | 12 | 39,3 | 151 | 82 |
| Button "Überspringen" | 89,2 | 697 | 753 | 44 | 5,1 | 20 | 169 |
| Button "Weiter →" | 89,2 | 697 | 753 | 44 | 52,5 | 202 | 164 |

Abstand zwischen den Buttons 11 Rpx (14 pt). Seitenpunkte: 4 Punkte, Durchmesser 8 Rpx (10 pt), Mittenabstand 18 bis 19 Rpx (24 pt); aktiv #F1F1F2, inaktiv #55437D.

**Typografie**

| Text | Schrift | Größe | Farbe |
|---|---|---|---|
| 1 / 4 | Sans Medium | 11,2 Rpx = 14,6 pt | #D9CBE2 |
| Deine Musik / beginnt hier. | Serif kursiv, Regular bis Medium | Versalhöhe 23 Rpx = 30 pt (Playfair 42 pt), Zeilenabstand 32 Rpx = 42 pt | #EEEAF0 (weiß, kein Verlauf), weiches Leuchten 3 Rpx |
| Fließtext | Sans Regular | 13,6 Rpx = 17,7 pt, Zeilenabstand 19 Rpx = 25 pt | #DCD1E6 |
| Überspringen | Sans Medium | 11,8 Rpx = 15,4 pt | #EDE6F2 |
| Weiter → | Sans SemiBold | 11,9 Rpx = 15,5 pt | weiß #F7F0FC |

Text "für Schritt" enthält im Bild einen Halbgeviertstrich (U+2013) zwischen "Schritt" und "ganz".

**Farben und Licht**

Grund oben #0B0618, Mitte über den Händen violetter Schein (#3B1A6B), unten #07041A. Links oben und rechts Mitte stilisierte Kirschblütenbäume in Magenta (#C24FC9 bis #6A2A7A), sehr dunkel gehalten, einzelne fliegende Blütenblätter. Senkrechte Notenbahnen als schwache violette Lichtstreifen. Klaviatur ist nur als dunkle Silhouette sichtbar, mit heller Lichtlinie an der Oberkante (links orange-gold, Mitte violett-weiß, rechts cyan).

Noten: Kapsel mit voll gerundeten Enden (Radius = halbe Breite 8 Rpx), Rand hell (#FEDE95 / #FED97B orange, #A0F8FB / #47CEFC blau), Innen #F2432E bis #E74F30 bzw. #007BFC bis #0941F7, dunklerer Kern um den Buchstaben (#C03A38). Buchstabe weiß, im unteren Drittel. Lichtschweif nach oben.

Hände: siehe Kapitel 8.2. Links orange-pink, rechts blau, vollständig in Notenfarbe getaucht, mit langen Unterarmen von unten links und unten rechts.

**Bewegung (Prompt PA)**: Kurze Demonstration fallender Noten und farbiger Hände; Wechsel der Seiten mit Wischen; Seitenpunkte gleiten.

**Muss exakt so sein**

1. Zwei farbige Hände (orange links, blau rechts) greifen von unten außen zur Mitte.
2. Daumen beider Hände zeigen waagerecht zur Bildmitte.
3. Lange Kapselnoten C (orange) und G (blau) über den Händen.
4. Serif-kursive Headline zweizeilig, weiß, bei 57 bis 70 %.
5. Fließtext zweizeilig zentriert, 17,7 pt.
6. Vier Seitenpunkte, erster weiß.
7. Zwei gleich breite Buttons unten: dunkles Glas links, leuchtend violett rechts.
8. Seitenzahl "1 / 4" oben mittig.
9. Dunkle Klaviatur, nur Oberkante leuchtet.
10. Kirschblüten dekorativ und dunkel am Rand.

### 4.2 Einführung 2/4 Funktionsliste (C1, `c1_onb2.png`)

**Aufbau**

| Element | Y % | Y pt | Unten pt | H pt | X % | X pt | B pt |
|---|---|---|---|---|---|---|---|
| Seitenzahl "2 / 4" | 5,3 | 42 | 56 | 12 | 46,3 | 178 | 32 |
| Karte 1 "Beide Hände" | 12,5 | 98 | 195 | 82 | 11,8 | 45 | 298 |
| Karte 2 "Tempo anpassen" | 27,0 | 211 | 312 | 84 | 11,8 | 45 | 298 |
| Karte 3 "Abschnitte wiederholen" | 41,9 | 328 | 435 | 90 | 11,8 | 45 | 298 |
| Karte 4 "Mitspielen & Feedback" | 57,7 | 451 | 555 | 87 | 11,8 | 45 | 298 |
| Landschaft (Berge, See, Spiegelung) | 72 | 563 | 650 | | 0 | 0 | 384 |
| Seitenpunkte | 84,5 | 660 | 675 | 12 | 40,1 | 154 | 82 |
| Buttons | 89,2 | 697 | 753 | 45 | wie 1/4 | | |

Kartenabstand 11 Rpx (15 pt). Innen: Icon-Zone links (X 18 bis 41 % der Bildbreite, Icon etwa 50 x 37 Rpx), Text linksbündig ab X etwa 43 % (im Bild je Karte leicht verschieden: 46 %, 45 %, 41 %, 41 %; Soll: einheitlich 43 %). Titel und Untertitel senkrecht mittig, Zeilenabstand 20 Rpx.

**Typografie**: Titel Sans SemiBold 12,2 Rpx = 16,3 pt, #E6E4EB; Untertitel Regular 11,3 Rpx = 15,1 pt, #D2C9DA. Im Untertitel "(25 % bis 100 %)" steht im Bild zwischen den Zahlen ein Halbgeviertstrich (U+2013) statt "bis"; ebenso zwischen A und B in "(A B Schleife)".

**Icons**: Strichicons 2 Rpx, rund, mit Leuchten. Hände: linke Hand Strich orange-pink, rechte Hand violett. Tacho, Wiederholungspfeile, Mikrofon: weiß-lavendel (#E8DEF8) mit violettem Schein.

**Karten**: Glas-Rezept 1.3. Gemessen bei x 150: Oberkante y 61 hellster Punkt #F4E9FD, darunter #6C4FA7, Füllung #33206D nach #1E1344 (obere 40 %), dann #0B0523; Unterkante #402F8A. Radius 12 Rpx (16 pt).

**Hintergrund**: Thema Mondnacht. Oben #1D114C bis #2F1B6B (violetter Himmel), Kirschblüten oben rechts (#C24FC9), unten Berge (#1A1040), See mit violetter Spiegelung (#6E4CE0), Bäume rechts unten pink beleuchtet.

**Muss exakt so sein**

1. Vier gleich breite Glaskarten untereinander, 78 % Breite, zentriert.
2. Lichtkante oben auf jeder Karte, in der Mitte am hellsten.
3. Icon links, zwei Textzeilen rechts.
4. Hand-Icon zweifarbig (orange links, violett rechts).
5. Titel SemiBold, Untertitel Regular etwas dunkler.
6. Berglandschaft mit See im unteren Viertel, ruhig und dunkel.
7. Zweiter Seitenpunkt aktiv.
8. Buttons identisch zu 1/4.
9. Seitenzahl "2 / 4".
10. Kirschblüten nur am Rand.

### 4.3 Einführung 4/4 "Bereit zum Spielen?" (C1, `c1_onb4.png`)

**Aufbau**

| Element | Y % | Y pt | Unten pt | H pt | X % | X pt | B pt |
|---|---|---|---|---|---|---|---|
| Zurück-Chevron | 5,5 | 43 | 66 | 21 | 9,3 | 36 | 15 |
| Seitenzahl "4 / 4" | 5,3 | 42 | 56 | 13 | 47,1 | 181 | 40 |
| Mond | 5,7 | 45 | 120 | 70 | 77,6 | 298 | 65 |
| Erfolgskreis mit Haken | 18,2 | 142 | 241 | 92 | 39,4 | 151 | 96 |
| Lorbeer links und rechts | 19,8 | 155 | 238 | 77 | 31,7 | 122 | 159 |
| Headline | 33,7 | 264 | 302 | 36 | 17,4 | 67 | 271 |
| Unterzeile 2 Zeilen | 40,9 | 320 | 368 | | 14,3 | 55 | 286 |
| Option "Anfänger" (aktiv) | 50,1 | 392 | 469 | 70 | 6,6 | 25 | 344 |
| Option "Etwas Erfahrung" | 61,1 | 478 | 552 | 67 | 6,6 | 25 | 344 |
| Option "Fortgeschritten" | 71,8 | 561 | 635 | 67 | 6,6 | 25 | 344 |
| CTA "Jetzt starten →" | 85,9 | 672 | 744 | 67 | 6,6 | 25 | 344 |

Optionsabstand 7 Rpx (10 pt). In der Option: Icon links bei X 13 % (Kreis-Haken, Kalender-Haken, Sprechblase; Strich 2 Rpx, weiß), Titel ab X 27 %, Radio rechts bei X 87 % (Durchmesser 18 Rpx = 27 pt).

**Typografie**

| Text | Schrift | Größe | Farbe |
|---|---|---|---|
| Bereit zum Spielen? | Serif aufrecht SemiBold | Versalhöhe 18 Rpx = 27 pt (Playfair 38 pt) | #E8E5ED |
| Wähle dein Erfahrungslevel, / wir passen die App an dich an. | Sans Regular | 13,4 Rpx = 19,9 pt | #D0C8D5 |
| Anfänger | Sans SemiBold | 12,2 Rpx = 18 pt | #E7DFF0 |
| Ich starte neu. | Sans Regular | 9,8 Rpx = 14,5 pt | #CCB6E3 (aktiv), #C7C0CF (inaktiv) |
| Jetzt starten → | Sans SemiBold | 17,3 Rpx = 25,7 pt | #F5ECFB |
| 4 / 4 | Sans Medium | 18 pt | #DCD5E5 |

**Farben**

| Stelle | gemessen |
|---|---|
| Aktive Option Füllung | oben #4D1698, nach unten #1E0A49 |
| Aktive Option Rand | oben #D79BF1 / #E0A6F8, unten #CE85F9 / #E5ACFD, Außenleuchten violett 4 bis 6 Rpx |
| Radio aktiv | Füllung #BE76FD, weißer Haken |
| Inaktive Option | Füllung #0A0521 bis #190B42, Rand #2E2453 / #352C5D, Radio-Ring #695987 |
| CTA | Füllung #5A24AB bis #3E1186, unten Leuchtsaum #A544E6, Rand oben #F0C5FC, unten #FBDDFE |
| Erfolgskreis | Ring oben Orange-Gold (#FE954B, Kern #FEECBC), unten #EF8D7A / #FDDABA, mit starkem Strahlenkranz nach oben; Innen dunkelviolett #461A68 bis #491B63, nach unten violetter (#6D28D3); Haken weiß #FDFBFE mit lavendel Rand #B47AF4 |
| Lorbeer | Gold, gemessen #AA6E37 im Blatt, Glanzpunkte heller bis #FFD36A |
| Mond | #678DF1 mit Kraterstruktur, blauer Hof |
| Landschaft | Berge #1A1040, See mit Spiegelung, Bäume links violett |

**Licht**: Strahlenkranz hinter dem Erfolgskreis (orange-gold, Strahlen bis 30 Rpx über den Kreis hinaus); Mondhof blau 10 Rpx; CTA mit dem stärksten UI-Leuchten des Bildschirms.

**Muss exakt so sein**

1. Erfolgskreis mit violettem Haken und Orange-Ring, Lorbeer links und rechts.
2. Mond oben rechts.
3. Headline aufrechte Serif (nicht kursiv).
4. Drei Optionskarten, erste aktiv mit hellem Rand und gefülltem Radio.
5. Inaktive Optionen dunkel mit leerem Radio-Ring.
6. CTA volle Breite (89,6 %), Text mit Pfeil.
7. Zurück-Chevron oben links, keine Überspringen-Taste.
8. Landschaft im oberen Drittel hinter dem Kreis.
9. Unterzeile zweizeilig zentriert.
10. Kein Seitenpunkt-Indikator auf dieser Seite.

Widerspruch: PA beschreibt Seite 4 als "Dein erstes Stück" (Videoimport), das Bild zeigt Levelauswahl. Seite 3/4 fehlt im Bild; PA: "Lerne in deinem Tempo" (Hand-Auswahl, Tempo, Abschnitte, Modi Warten/Mitspielen/Ansehen).

### 4.4 Einführung C2: Willkommen, So funktioniert es, Dein Level

Gemeinsam: 5 Seitenpunkte bei 78 bis 79,5 % (Punkt 4 bis 5 Rpx = 8 bis 10 pt, Mittenabstand 8 bis 9 Rpx = 16 pt; aktiv #FBD4FD, inaktiv #503A7D bis #6138A6); CTA volle Pille bei 83 bis 91 %, 77 % Breite, Höhe 31 Rpx (60 pt), Text Medium 20 bis 23 pt mit "›". Im Bild ist auf "So funktioniert es" und "Dein Level" der dritte Punkt hell, auf "Willkommen" Punkt 1 und 3 (Fehler der Vorlage; Soll: Punkt = Seitennummer). Grund oben #02051C bis #190C4B, Mitte #070620, unten #130D30.

**Willkommen (`c2_willkommen.png`)**

| Element | Y % | Y pt | H pt | X % | B pt |
|---|---|---|---|---|---|
| "Willkommen bei" Sans Medium 23 pt #E5E5EA | 14,6 | 114 | 21 | 24,0 | 202 |
| "Klavier Trainer" kursiv, 27 pt Versal | 19,3 | 151 | 29 | 16,0 | 268 |
| Hände und Klaviatur | 24,8 | 194 | | 0 | 384 |
| Fließtext 3 Zeilen, 18,8 pt #B8ADD2 | 63,9 | 499 | 70 | 12,6 | 290 |
| Punkte | 78,2 | 612 | 10 | 39,4 | 81 |
| CTA "Los geht's ›" | 82,9 | 648 | 62 | 12,0 | 294 |
| "Überspringen" Text-Link 15 pt #C4BEC8 | 94,1 | 736 | 15 | 35,4 | 114 |

"Klavier Trainer" ist hier eine kursive Sans-ähnliche Form (#E1E0E9), nicht die Playfair-Wortmarke. Szene: Klaviatur bei 30 bis 36 %, Feuer- und Funkenwand orange links, blau rechts darüber, Hände von unten (links orange #C04D3A / #662331, rechts blau #2D42DD / #181F8B).

**So funktioniert es (`c2_sofunktionierts.png`)**

| Element | Y % | Y pt | H pt | X % | B pt |
|---|---|---|---|---|---|
| Titel 25,9 pt Medium #E9E8EA | 13,6 | 106 | 23 | 17,2 | 257 |
| Vorschaukarte (Noten auf Klaviatur, gezeichnete Hand orange) | 15,3 | 120 | 234 | 8,9 | 318 |
| Zeile 1 Icon + "Noten fallen auf die Tasten" 17,2 pt | 51,0 | 399 | 21 | 11,8 | 314 |
| Zeile 2 "Folge den Händen" | 59,2 | 463 | 23 | 11,8 | 236 |
| Zeile 3 "Lerne im eigenen Tempo" | 67,3 | 526 | 23 | 11,8 | 300 |
| CTA "Weiter ›" | 83,2 | 650 | 62 | 11,8 | 295 |

Icon-Kästchen 20 x 18 Rpx (39 x 35 pt), Radius 5 Rpx, Füllung #28162B, Rand #3B2851. Text links ab X 26 %.

**Dein Level (`c2_level.png`)**

| Element | Y % | Y pt | H pt | X % | B pt |
|---|---|---|---|---|---|
| Titel "Dein Level" 27 pt Medium | 14,1 | 110 | 25 | 29,5 | 162 |
| Frage 2 Zeilen 21,5 pt #C8BCD6 | 22,5 | 176 | 50 | 21,7 | 222 |
| Option Anfänger (aktiv) | 34,2 | 267 | 83 | 13,3 | 335 |
| Option Etwas Erfahrung | 47,0 | 368 | 81 | 13,3 | 335 |
| Option Fortgeschritten | 59,9 | 468 | 81 | 13,3 | 335 |
| CTA "Weiter ›" | 83,2 | 650 | 62 | 11,4 | 298 |

Aktive Option: Füllung #583579 oben nach #2D1A47, Rand hell #9777B0 bis #A28EB7 unten, rechter Haken-Kreis #B657F8 mit weißem Haken. Inaktiv: #1B1330 bis #140F27, Rand #422D5B. Titel 19,4 pt SemiBold, Untertitel 15,3 pt #B1ABC4.

**Muss exakt so sein (C2-Einführung)**

1. Fünf Seitenpunkte statt vier.
2. Großer Pill-CTA mit "›" und heller Unterkante.
3. Willkommen: zweizeiliger Titel, zweite Zeile kursiv größer.
4. Willkommen: Hände an der Klaviatur mit Feuerwand orange/blau.
5. So funktioniert es: Vorschaukarte mit gezeichneter Hand, darunter drei Icon-Zeilen.
6. Dein Level: drei Optionskarten, nur die erste aktiv mit Haken rechts.
7. Text-Link "Überspringen" unter dem CTA nur auf Seite 1.
8. Überschriften Sans (nicht Serif) in dieser Variante.
9. Viel Luft zwischen Optionen und CTA.
10. Grund dunkel mit violettem Hof oben.

---

## 5. Startseite (C2, `c2_home.png`, s 1,873)

**Aufbau**

| Element | Y % | Y pt | Unten pt | H pt | X % | X pt | B pt |
|---|---|---|---|---|---|---|---|
| Logo-Kachel | 3,7 | 29 | 64 | 34 | 4,4 | 17 | 36 |
| Wortmarke "Klavier Trainer" (Sans!) | 5,0 | 39 | 58 | 19 | 16,6 | 64 | 144 |
| Glocke | 4,5 | 35 | 64 | 28 | 74,1 | 285 | 28 |
| Zahnrad | 4,5 | 35 | 64 | 28 | 87,8 | 337 | 28 |
| Begrüßung "Hallo Marvin" + Winke-Emoji | 13,9 | 108 | 134 | 24 | 5,9 | 22 | 161 |
| Avatar-Ring | 12,4 | 97 | 170 | 71 | 73,7 | 283 | 81 |
| "Lv. 12" links, "3.450 / 4.000 XP" rechts | 20,0 | 157 | 172 | 15 | 5,9 | 22 | 270 |
| XP-Balken | 23,5 | 184 | 194 | 8 | 5,4 | 21 | 347 |
| Hero-Karte | 26,7 | 209 | 451 | 234 | 5,4 | 21 | 347 |
| Hero-Titel | 47,0 | 368 | 385 | 17 | 9,8 | 37 | 182 |
| Hero-Untertitel | 51,0 | 399 | 414 | 15 | 9,8 | 37 | 109 |
| Hero-Fortschritt | 55,0 | 430 | 437 | 7 | 9,8 | 37 | 242 |
| Hero-Play | 47,8 | 374 | 432 | 56 | 76,1 | 292 | 56 |
| Kachel "Lieder / Bibliothek" | 59,7 | 466 | 563 | 94 | 5,4 | 21 | 169 |
| Kachel "Neues Video / Importieren" | 59,7 | 466 | 563 | 94 | 52,7 | 202 | 167 |
| Kachel "Fortschritt" | 74,3 | 581 | 662 | 79 | 5,4 | 21 | 169 |
| Kachel "Übungen" | 74,3 | 581 | 662 | 79 | 52,7 | 202 | 167 |
| Bottom-Nav | 87,1 | 681 | 776 | 92 | 1,5 | 6 | 375 |

Seitenrand 11 Rpx (21 pt). Kachelabstand waagerecht 8 Rpx (15 pt), senkrecht 9 Rpx (17 pt). Hero-Bild füllt die obere 63 % der Karte, darunter Text auf dunklem Verlauf.

**Typografie**

| Text | Größe | Farbe |
|---|---|---|
| Klavier Trainer (Kopf) | 20,4 pt SemiBold | #E3DEE6 |
| Hallo Marvin | 21 pt SemiBold | #E7D4B8 (warm durch Emoji-Mischung, Text selbst weiß) |
| Lv. 12 | 17 pt Medium | #C5BCD3 |
| 3.450 / 4.000 XP | 14,4 pt Regular, tabellarisch | #C5BCD3 |
| Liedtitel mit Halbgeviertstrich (U+2013) und Interpret | 22,5 pt Medium | #DCD6DE |
| Teil 4 von 14 | 18,4 pt Regular | #AFA1BF |
| Kacheltitel | 16 bis 17,6 pt SemiBold | #D2C5D9 |
| Kachel-Untertitel | 9 bis 10 pt Regular | #A19BB5 |
| Nav-Labels | 11,2 pt SemiBold | aktiv #C695F4, inaktiv #736D90 |

**Farben**

| Stelle | gemessen |
|---|---|
| Grund oben | #09081C bis #0C081F |
| Lichthof oben rechts (hinter Avatar) | #1A0C2C, violett, Radius etwa 40 % der Breite |
| Grund unter Hero / zwischen Kacheln | #08051A / #0B0723 |
| XP-Balken | Spur #554380 nach #2D2849 (rechts dunkler), Füllung #AC54F7 bis #E47FF8, Kopf weiß #FFFFFF mit Glanz. Im Bild bei 52 %, obwohl 3450/4000 = 86 % (Fehler der Vorlage; Soll: echter Wert) |
| Hero-Karte | Rand #513A82 oben, Füllung unten #110D2F bis #120E2F, Bild oben: links Feuer orange #1D0C1F bis gelb, rechts Blau #1630AA |
| Hero-Fortschritt | Füllung #A82EEF bis #F7E9F8 (weißer Kopf) bis 29 % (4/14), Spur #4B3B70 |
| Hero-Play | Ring weiß-violett 2 Rpx, Füllung #211454, weißes Dreieck, Leuchten violett 4 Rpx |
| Kacheln | Füllung #16102C bis #17112C, Rand #5F4388 außen / #3F2862 innen, Icons weiß Strich 1,5 Rpx |
| Bottom-Nav | Fläche #0B0A29, Oberkante #373462 |
| Nav aktiv | Icon gefüllt #DB56FC mit Leuchten 6 Rpx, Label #C695F4 |
| Avatar-Ring | Ring #A14BC2 / #704685, Inhalt Bild/Badge (orange), Leuchten violett |
| Logo-Kachel | Füllung #391164, weiße Marke (#FFF5FB) |

**Licht**: Hero-Bild mit Feuer links und blauer Energie rechts (Hände auf Klaviatur), Lichthof hinter Avatar, Play-Ring leuchtet. Kacheln ohne Leuchten (ruhige UI-Ebene, PB "UI-Ebene elegant").

**Bewegung (Prompt PA, Kapitel 10)**: Beim Wechsel vom Start bewegt sich die Marke zur Logo-Kachel im Kopf, die Wortmarke verkleinert sich, die Inhalte erscheinen versetzt (Kopf, Begrüßung, Hero, Kacheln, Nav) mit je etwa 40 ms Versatz; Gesamtdauer 200 bis 350 ms, unterbrechbar. Hero-Bild darf langsam glimmen (Funken), sonst ruhige UI.

**Muss exakt so sein**

1. Kopf: Logo-Kachel, Sans-Wortmarke, Glocke, Zahnrad.
2. Begrüßung links, runder Avatar-Ring rechts mit Lichthof.
3. Level und XP mit dünnem Balken und weißem Kopf.
4. Hero-Karte mit Bild oben und Titel, Teil, Fortschritt unten links, Play-Kreis unten rechts.
5. 2 x 2 Kacheln mit Icon oben, Titel, Untertitel; untere Reihe niedriger.
6. "Neues Video" mit Plus-Icon als gleichwertige Kachel.
7. Bottom-Nav mit 5 Einträgen: Home, Lieder, Üben, Erfolge, Profil.
8. Aktiver Nav-Eintrag violett leuchtend, Rest grau.
9. Glaskanten 1 px, kein starkes Leuchten außer Play und Nav-aktiv.
10. Seitenrand 21 pt, Kachelabstände 15 bis 17 pt.

Widersprüche: PB will Tagesziel, Übungsserie, zuletzt geöffnetes Stück und Bibliothek; Bild zeigt Level/XP statt Tagesziel. PB: Hero-Karte niedriger als im alten Screenshot; Bild-Hero ist 30 % der Höhe. PB: keine Emojis in Bedienelementen; Emoji steht nur in der Begrüßung.

---

## 6. Weitere App-Bildschirme

### 6.1 Lieder (C2, `c2_lieder.png`, s 1,936)

| Element | Y % | Y pt | Unten pt | H pt | X % | X pt | B pt |
|---|---|---|---|---|---|---|---|
| Menü-Icon | 5,0 | 39 | 58 | 19 | 6,1 | 23 | 23 |
| Titel "Lieder" 20,5 pt SemiBold | 5,0 | 39 | 58 | 19 | 18,3 | 70 | 68 |
| Suche | 4,5 | 35 | 62 | 27 | 84,4 | 324 | 28 |
| Chip-Reihe (waagerecht scrollbar) | 12,4 | 97 | 128 | 31 | 5,6 | 21 | 354 |
| Chip "Alle" aktiv | 12,4 | 97 | 128 | 31 | 5,6 | 21 | 53 |
| Listenzeile 1 | 19,8 | 155 | 223 | 68 | 4,4 | 17 | 352 |
| Thumbnail | 20,3 | 159 | 219 | 60 | 6,1 | 23 | 79 |
| Titelzeile 14,7 pt SemiBold #C5C4CB | 21,8 | 170 | 184 | 14 | 28,3 | 109 | 134 |
| Metazeile "14 Teile · Mittel" 14,3 pt #9E9CB8 | 25,0 | 196 | 207 | 12 | 28,9 | 111 | 113 |
| Herz | 22,8 | 178 | 199 | 21 | 72,8 | 279 | 21 |
| Play-Kreis | 21,8 | 170 | 209 | 39 | 82,8 | 318 | 43 |
| Bottom-Nav | 87,1 | 681 | 776 | 95 | 1,7 | 6 | 373 |

Zeilenraster 44,5 Rpx = 86 pt (Zeilen bei 19,8 / 30,8 / 41,8 / 52,8 / 63,9 %). Trennlinie 1 px #181632 zwischen den Zeilen. Chips: "Alle" Füllung #801AD6 mit hellem Rand #A168EC, Text weiß; inaktiv Füllung #141223, Rand #141426, Text #CBCDD5, Schrift 13 pt Medium; letzter Chip angeschnitten (zeigt Scrollbarkeit). Thumbnail: Radius 5 Rpx, Rand 1 px in Songfarbe (Aria: Pink #AB59AD; Himmelstück: Blau; Nachtklang: Magenta #F47CFB; Wasserlicht: Cyan; Kristallmelodie: Violett-Blau). Herz aktiv #EA554E gefüllt, inaktiv Kontur #52486D. Play-Kreis: Durchmesser 20 Rpx, Ring weiß #F4F5F7 mit violettem Leuchten, Füllung #231255. Grund #0B0A1F, unter der Liste leer bis zur Nav.

Muss exakt so sein: (1) Hamburger links, Titel, Lupe rechts; (2) Chip-Reihe mit aktivem violetten "Alle"; (3) Zeilen mit Thumbnail links, Titel und Meta, Herz, Play-Kreis; (4) Thumbnail-Rand in Songfarbe; (5) Herz koralle wenn Favorit; (6) Meta mit Teilen und Schwierigkeit; (7) feine Trennlinien; (8) Nav mit "Lieder" aktiv; (9) keine Karten-Hintergründe je Zeile; (10) Play-Kreise rechtsbündig in einer Spalte.

Widerspruch: Die Titel im Bild sind erfunden; PB: in der echten App nur echte Stücke, "Mein Lied" nur als Platzhalter.

### 6.2 Video importieren (C2, `c2_import.png`, s 1,936)

| Element | Y % | Y pt | Unten pt | H pt | X % | X pt | B pt |
|---|---|---|---|---|---|---|---|
| Titel "Video importieren" 20,7 pt Medium, zentriert | 5,0 | 39 | 56 | 17 | 22,9 | 88 | 200 |
| Vorschau-Panel | 8,7 | 68 | 244 | 176 | 5,7 | 22 | 342 |
| Video-Box mit Play-Dreieck | 19,8 | 155 | 226 | 72 | 12,0 | 46 | 112 |
| Pfeil (blau, Leuchten) | 23 | 180 | | | 46 | 177 | 30 |
| Noten-Box (pinke Noten auf Klaviatur) | 16,3 | 128 | 234 | 106 | 59,4 | 228 | 123 |
| Schritte-Panel | 35,4 | 277 | 501 | 225 | 5,7 | 22 | 342 |
| Schritt 1 "Video wird eingelesen …" | 37,4 | 292 | 317 | 25 | 8,6 | 33 | 263 |
| Schritt 2 "Töne werden erkannt …" | 44,6 | 349 | | | | | |
| Schritt 3 "Noten werden aufbereitet …" (aktiv) | 51,5 | 403 | | | | | |
| "78 %" rechtsbündig 13,4 pt | 56,2 | 439 | 455 | 15 | 82,9 | 318 | 39 |
| Fortschrittsbalken | 59,2 | 463 | 478 | 15 | 22,9 | 88 | 270 |
| Schritt 4 "Abschnitte werden erstellt …" (offen) | 65,8 | 515 | 544 | 29 | 8,6 | 33 | 309 |
| Schritt 5 "Fingersatz wird vorbereitet …" (offen) | 73,0 | 571 | | | | | |
| Button "× Abbrechen" | 84,7 | 662 | 730 | 68 | 10,3 | 39 | 314 |

Schrittkreise: Durchmesser 13 Rpx (25 pt) bei X 8,6 %; erledigt: dunkler Kreis #3A3446 mit weißem Haken; aktiv: gefüllt #A37EC9 mit weißem Haken; offen: nur Ring #A3A1AF, 1,5 Rpx. Senkrechte Verbindungslinie zwischen den Kreisen 1 px, sehr dunkel (#2F254A). Schritttext 15,9 pt Regular #D3CFDB. Balken: Spur #452F65 nach #2B224A, Füllung #7A2FF6, #AB42FB, #E251F7, #FA90EB, Kopf #F9CCE1 bei 56 % der Spur (Bild nicht identisch mit 78 %). Video-Box: Rand pink #EEBDF7 mit Leuchten, Radius 6 Rpx, Dreieck hellrosa. Noten-Box: Rand #462988, Inhalt Mini-Bühne mit pinken Noten. Abbrechen: Ghost, Füllung #1F1539, Rand #4F3A6E, Pille, Text #C9BAD1.

Bewegung (Prompt PB 20): In der Noten-Box fallen kleine pinke Noten auf eine Mini-Klaviatur (Umwandlung Video zu Noten), der Pfeil pulsiert leicht; Haken erscheinen nur bei echtem Abschluss eines Schritts, der Balken folgt dem echten Fortschritt.

Muss exakt so sein: (1) Titel zentriert ohne Zurück; (2) Video-Box, Pfeil, Noten-Box als Umwandlungsbild; (3) Schrittliste mit Haken, aktivem gefüllten Kreis, offenen Ringen; (4) Prozent über dem Balken rechts; (5) Balken eingerückt unter dem aktiven Schritt; (6) Texte mit "…"; (7) Abbrechen als Ghost-Pille unten; (8) zwei Glas-Panels; (9) violett-pinke Balkenfarbe; (10) kein Leuchten außer Video-Box und Pfeil.

### 6.3 Einstellungen (C2, `c2_einstellungen.png`, s 1,936)

| Element | Y % | Y pt | Unten pt | H pt | X % | X pt | B pt |
|---|---|---|---|---|---|---|---|
| Zurück-Chevron + "Einstellungen" 19,9 pt Medium | 4,5 | 35 | 58 | 23 | 10,3 | 40 | 203 |
| Sektion "Erkennung" 14,7 pt SemiBold #BEBAC1 | 11,9 | 93 | 112 | 19 | 7,7 | 30 | 102 |
| "Empfindlichkeit" 15,9 pt Medium | 17,8 | 139 | 161 | 21 | 7,7 | 30 | 151 |
| Slider | 22,5 | 176 | 197 | 21 | 9,0 | 35 | 329 |
| "Neu analysieren" + Hinweis 2 Zeilen 13 pt #918EAA | 29,7 | 232 | 256 | 23 | 7,7 | 30 | 151 |
| Button "Starten" (Pille) | 31,2 | 244 | 281 | 37 | 71,6 | 275 | 84 |
| Trennlinie | 37,3 | 292 | | 1 | 7,7 | 30 | 334 |
| Sektion "Ansicht" 17,2 pt SemiBold | 42,6 | 333 | 356 | 23 | 7,7 | 30 | 84 |
| "Tastatur-Zoom" | 48,3 | 377 | 399 | 21 | 7,7 | 30 | 146 |
| Dropdown "Automatisch (passt sich an)" | 51,0 | 399 | 437 | 39 | 7,7 | 30 | 334 |
| "Hände" + Toggle violett | 58,4 | 457 | 486 | 29 | 7,7 | 30 | 332 |
| "Aussehen der Hände" | 65,1 | 509 | 530 | 21 | 7,7 | 30 | 201 |
| Dropdown "Gezeichnete Hand" | 68,6 | 536 | 575 | 39 | 7,7 | 30 | 334 |
| "Neue Bühne (Test)" 18 pt SemiBold | 77,5 | 606 | 633 | 27 | 7,7 | 30 | 208 |
| Toggle blau | 77,5 | 606 | 635 | 29 | 78,7 | 302 | 59 |
| Hinweis "Glasnoten, 3D-Hände, Szenen, Funken und Schleier." 13 pt #938CB5 | 82,4 | 645 | 679 | 35 | 7,7 | 30 | 307 |

Slider: Spur 5 Rpx (10 pt), aktiver Teil #8641DE bis #B248F6, inaktiver #593894 bis #473272; Daumen Durchmesser 10 Rpx (19 pt) bei 70 %, Füllung #B248F9, Ring #E29AFE bis #F3B7FC, Leuchten. Toggle "Hände": Spur #9A48F1 (an), Knopf weiß #F2E3FE rechts, Größe 23 x 14 Rpx (45 x 27 pt). Toggle "Neue Bühne": Spur blau #3397F2 / #369EF6, Knopf weiß. Dropdown: Füllung #1A1535, Rand 1 px #534865, Radius 6 Rpx, Text 14,5 pt Regular #C9C5D1, Chevron rechts weiß. Grund: #0A071C oben, violetter Lichthof oben rechts #1F0D3A, rechts Mitte bläulich #202247.

Muss exakt so sein: (1) Sektionen Erkennung und Ansicht mit fetten Überschriften; (2) Slider mit leuchtendem Daumen; (3) "Starten" als kleine violette Pille rechts; (4) Dropdowns volle Breite mit Chevron; (5) Toggle violett für Hände; (6) Toggle blau für Neue Bühne; (7) Hinweistext klein und gedämpft; (8) keine Kartenflächen, Gruppen nur durch Abstand und Linien; (9) Zurück-Chevron neben Titel linksbündig; (10) Dropdown-Text darf nicht abgeschnitten sein (im Bild knapp; PB verlangt keine abgeschnittenen Auswahltexte).

Widerspruch: PB verlangt zusätzlich Gruppen "Grafik und Effekte" und "Audio und Üben"; Bild zeigt nur Erkennung und Ansicht. Bild-Option "Gezeichnete Hand" passt zur 2D-Hand der Spielansicht; PB fordert 3D-Toon-Hände.

---

## 7. Spielansicht Hochformat (C2, `c2_spiel.png`, s 1,542, Thema Glut)

### 7.1 Aufbau

| Element | Y % | Y pt | Unten pt | H pt | X % | X pt | B pt |
|---|---|---|---|---|---|---|---|
| Kopfzeile gesamt | 2,0 | 15 | 72 | 45 | 3,6 | 14 | 358 |
| Zurück-Button (Glas, Radius 7 Rpx) | 2,7 | 21 | 66 | 35 | 3,6 | 14 | 35 |
| Song-Thumbnail (Rand orange #C1623C, Radius 5 Rpx) | 2,0 | 15 | 72 | 45 | 14,5 | 56 | 45 |
| Liedtitel 12,8 pt SemiBold #C9C8CB bis weiß | 3,0 | 23 | 43 | 15 | 28,1 | 108 | 77 |
| Untertitel "Teil 11 von 14" 11,9 pt #6F6684 | 6,2 | 48 | 64 | 12 | 28,1 | 108 | 76 |
| Icon-Buttons Herz, Video, Regler (je 24 Rpx = 37 pt) | 2,5 | 19 | 68 | 39 | 63,1 | 242 | 130 |
| Abschnitts-Segmente (15 Stück) | 10,4 | 81 | 87 | 5 | 4,8 | 19 | 349 |
| Hand-Auswahl Links / Beide / Rechts | 11,9 | 93 | 153 | 48 | 3,6 | 14 | 358 |
| davon aktiv "Beide" | 12,4 | 97 | 149 | 42 | 35,3 | 136 | 116 |
| Notenbühne | 19,8 | 155 | 474 | flexibel | 0 | 0 | 384 |
| Trefferlinie (Kern bei 60,4 %) | 58,9 | 461 | 476 | | 7,2 | 28 | 349 |
| Klaviatur weiße Tasten | 60,6 | 474 | 550 | | 7,2 | 28 | 349 |
| Schwarze Tasten | 60,6 | 474 | 521 | | | | |
| Spiegelzone unter der Klaviatur | 70,3 | 550 | 617 | | 7,2 | 28 | 349 |
| Hände inklusive Handgelenk | 61,4 | 480 | 586 | | 16,1 | 62 | 258 |
| Zeitleiste mit Abschnittsnummern | 79,2 | 619 | 670 | 40 | 4,8 | 19 | 349 |
| Zeitzeile "2:03.7 / 2:53" links, "Ton 608 von 779" rechts | 86,1 | 674 | 693 | 15 | 4,8 | 19 | 347 |
| Transportleiste (7 Buttons) | 89,6 | 701 | 767 | 52 | 4,0 | 15 | 356 |
| Play-Button (Kreis) | 89,6 | 701 | 761 | 46 | 43,0 | 165 | 48 |

Bühne (Noten bis Spiegelzone): 59 % der Bildschirmhöhe, passt zu PB (55 bis 62 %). Die Klaviatur ist flach: weiße Tasten 38 Rpx hoch = 4,6 x Weißtastenbreite.

Kopf-Icons: Glasquadrate Radius 7 Rpx, Füllung #160F25, Rand #474052. Hand-Auswahl: Spur Füllung #161023, Rand oben #564D6F, unten #2E253B, Radius 12 Rpx; aktiv "Beide" Füllung #541B32 bis #591E36 (Weinrot), Rand #E695DD oben, #D58CC9 unten, 1,5 Rpx; Labels 14 pt SemiBold weiß, inaktive #E0DDE6. Abschnitts-Segmente: 15 Balken je etwa 14 Rpx, Lücke 2 Rpx, Farbe #3B243E bis #5B2E55 (Magenta gedämpft; Mitte leicht heller).

Zeitleiste: Abschnittsnummern 1 bis 14 oben (y 323 bis 328 Rpx, #9D5075 gedämpftes Pink, 7 pt), darunter zwei Spuren: oben pink (#DC406D, rechte Hand), unten orange (#C06C27 bis #D78533, linke Hand), als feine Wellenform. Abspielkopf pink #E24485, 2 Rpx breit, über die ganze Zeitleisten-Höhe, mit kleinem Kopf oben. Zeitzeile: 12 pt Medium tabellarisch, #BBB8C2 (Zeit) und #B7B4BB (Ton).

Transport: sieben Buttons, Mittenabstand 33 Rpx: Von vorne (Kreis-Pfeil mit Punkt), Zurück (Kreis-Pfeil gegen Uhrzeiger), Schritt zurück (|◀), Play (Kreis Durchmesser 30 Rpx, Ring #E6BAF8 / #C083E7, Füllung #421E7F bis #351A6F, Dreieck weiß, Leuchten violett 4 Rpx), Schritt vor (▶|), Mithören/Sync (Kreis mit Welle), Vollbild (Ecken). Nebenbuttons 25 Rpx (37 pt), Glas #1F172F, Rand #362E46, Radius 7 Rpx, Icons weiß Strich 1,5 Rpx.

### 7.2 Farben der Bühne (Glut)

| Stelle | gemessen |
|---|---|
| Grund UI oben | #0B0716 |
| Bühne Mitte | #210F13 (dunkles Rotbraun) |
| Bühne links unten (orange Schein) | #3C1E14 |
| Bühne rechts | #230B1A |
| Notenraster | senkrechte Linien 1 Rpx, gedämpft heller als der Grund (gemessen #783C1C auf #3B1D14 im orange beleuchteten Teil, #321C18 auf #241010 rechts), etwa alle 25 bis 28 Rpx (vermutlich an C und F) |
| Halo über Trefferlinie links | von #5C2E20 (20 Rpx darüber) über #A65432 zu #E47541 |
| Trefferlinie links Kern | #FEDBB0 / #FDEBC0, Leuchten #FB9453 |
| Halo rechts | #782D48, #C82467, #E83177 |
| Trefferlinie rechts Kern | #FDBBF0, Leuchten #F665B2 / #FD91D9 |
| Flammen | über der Trefferlinie züngelnde Flammen 10 bis 15 Rpx hoch, links orange, rechts pink, mit Funken |
| Spiegelzone | #99695A (Lippe), #633C32, #4B3632, #352626, #1E1517 bis 34 Rpx tiefer |
| UI unten | #2E1649 (Transport-Grund violett), #1C0C25 Rand |

### 7.3 Klaviatur

| Größe | Rpx | pt |
|---|---|---|
| Sichtbare weiße Tasten | 27 bis 28 (x 18 bis 243) | |
| Weißtastenbreite W | 8,2 | 12,6 |
| Höhe weiße Taste | 38 | 59 (bei s 1,542) bzw. Prozent 9,7 % = 76 pt |
| Höhe schwarze Taste | 23 (60 % der weißen) | |
| Breite schwarze Taste | 4,5 bis 5 (0,58 W) | 7 bis 8 |
| Fuge | 1 Rpx, #85664D bis #9D6A44 (warm) | 1,5 |

Weiße Taste senkrecht: Oberkante #FEDBB0 (Lichtsaum der Trefferlinie), dann #F3E1D0, Mitte #F1E2D2, unten #DFD0C3, Vorderlippe #E4D9CE (1 px hell) und #D4BDAF, danach Schatten #99695A. Unter Orange und Pink leicht getönt (#FAD6BA, #F4DADB). Schwarze Taste: #1B1418 / #150E11, Glanzkante oben schwach, Vorderende #2E2428. Prompt PB: Weiß #F4F1EC nach #D9D4CC; gemessen wärmer (#F3E1D0 nach #DFD0C3). Bild hat Vorrang, im Glut-Thema durch warmes Licht erklärbar.

### 7.4 Fallende Noten (Spielansicht)

| Merkmal | Wert |
|---|---|
| Breite | 8 Rpx (orange) bis 9 Rpx (pink), also 1,0 bis 1,1 W = 12,6 bis 13,9 pt. Prompt PB: 70 % W. Bild hat Vorrang; bei schwarzen Tasten im Bild nicht unterscheidbar |
| Länge | kurz 13 bis 20 Rpx (1,6 bis 2,4 W), lang bis 71 Rpx (8,7 W); proportional zur Tondauer |
| Eckenradius | etwa 2 Rpx = 22 bis 25 % der Breite (Prompt: 20 %) |
| Kern (Füllung) | Pink #F95A8E, #FA4897, #F94191; Orange #F39B3E, #FAA549, #FBA64B |
| Innenstruktur | lange Noten marmoriert: hellere Schlieren #FA8BC9, #F977BC im Wechsel mit #FA4897, Periode 10 bis 15 Rpx |
| Rand | 1 Rpx heller Saum innen: Pink #FB89AF / #F0A0B8, Orange #FDE09A / #FED87C; außen 1 Rpx dunkle Trennung (#2B0B0C) |
| Glow | weich, 2 bis 4 Rpx, Notenfarbe mit etwa 35 % Deckkraft; kein großflächiger Bloom |
| Beschriftung | helles Plättchen (#FDFBF6 bzw. #FFD8DC), etwa 6 x 6 Rpx (0,75 W, 9 pt), Radius 1,5 Rpx; Buchstabe dunkel (#7F4A5D auf Pink, #B2855D auf Orange), fette Sans, Buchstabenhöhe etwa 4 Rpx (6 pt Versal, Schriftgrad etwa 8,5 pt) |
| Lage der Beschriftung | im unteren Ende der Note, waagerecht mittig; Unterkante Plättchen 1 bis 2 Rpx (1,5 bis 3 pt) über der Notenunterkante |
| Notennamen | deutsch, im Bild u. a. "H" sichtbar (H statt B) |

Abweichung zu Laden/Einführung: Dort steht der Buchstabe weiß direkt auf der Note, ohne Plättchen; dort sind die Noten Kapseln mit voll runden Enden.

### 7.5 Bewegung und Effekt-Zeiten (Prompt PB 15, PV 10.1)

Kontaktblitz sofort, Lichtstärke nach etwa 130 ms halbiert; Kontaktstern 6 bis 8 Strahlen, 250 ms; Lichtsäule etwa 300 ms; Energieschleier 400 bis 1000 ms; Funken 400 bis 1200 ms; Taste bleibt während des Tons eingefärbt und sinkt 2 bis 3 px. Im Bild sichtbar: Flammen und Funken über der Trefferlinie, Halo bis etwa 20 Rpx über der Linie. Noten werden an der Trefferlinie aufgenommen und verkürzen sich. Hände: Anschlag 40 bis 70 ms, Loslassen 70 bis 120 ms, kleine Lagenwechsel 80 bis 150 ms, Sprung über 5 bis 8 Tasten 270 bis 400 ms (PH, PB).

### 7.6 Muss exakt so sein (Spielansicht)

1. Kompakte Kopfzeile mit Zurück, Thumbnail, Titel/Teil, drei Icon-Buttons.
2. Abschnitts-Segmentleiste direkt unter dem Kopf.
3. Hand-Auswahl als Segmente Links / Beide / Rechts, aktiv weinrot mit hellem Rand.
4. Bühne 59 % der Höhe, Noten bekommen den größten Teil.
5. Noten als kleine Glasbalken mit hellem Rand, Beschriftungsplättchen unten.
6. Trefferlinie mit hellem Kern, Flammen und Halo, links orange, rechts pink.
7. Flache Klaviatur, 27 bis 28 weiße Tasten, Elfenbein warm.
8. Hände von oben, gezeichnet, Finger auf den Tasten, Handgelenk unter der Klaviatur.
9. Zeitleiste mit Nummern und zwei farbigen Spuren, pinker Abspielkopf.
10. Transportleiste mit sieben Buttons, Play in der Mitte groß und leuchtend.

Widersprüche: PB-Kopfzeile verlangt zusätzlich "Lernweg" und "Einstellungen" (Bild: Herz, Video, Regler). PB verlangt Tempoauswahl, A/B-Schleife, Beenden in der Steuerung; Bild zeigt sie nicht. PV: "linke Hand eindeutig orange, rechte eindeutig blau"; Bild zeigt Glut-Thema mit Pink rechts (PB erlaubt das für Glut).

---

## 8. Kapitel Hände

Ausschnitte: `/tmp/refspec/haende_spiel_links.png`, `haende_spiel_rechts.png` (10-fach, Gitter 5 Rpx), `haende_onb1_links.png`, `haende_onb1_rechts.png` (6-fach), `g_onb1_haende.png` (4-fach mit Gitter).

### 8.1 Hände in der Spielansicht (Sollbild für das Spiel)

**Form und Haltung**: Draufsicht von oben, Handrücken sichtbar, nahezu orthografisch. Finger gestreckt nach oben (zur Tastenhinterkante), leicht gefächert. Linke Hand: Daumen rechts, kleiner Finger links; rechte Hand spiegelbildlich. Stil: gezeichnete 2D-Hand mit weichen Verläufen, dunkler Kontur und heller Lichtkante (entspricht der Einstellung "Gezeichnete Hand"), keine 3D-Toon-Stufen.

**Geometrie (linke Hand, Rpx, W = 8,2 Rpx)**

| Teil | Spitze y | Grundgelenk y | Länge | Länge / Mittelfinger | Prompt PH |
|---|---|---|---|---|---|
| Kleiner Finger (x 41 bis 46) | 260 | 278 | 18 | 78 % | 75 % |
| Ringfinger (x 47 bis 55) | 252 | 274 | 22 | 96 % | 96 % |
| Mittelfinger (x 57 bis 64) | 249 | 272 | 23 | 100 % | 100 % |
| Zeigefinger (x 66 bis 73) | 251 | 274 | 23 | 100 % | 94 % |
| Daumen (sichtbar ab Ballen, Spitze bei x 88, y 270) | 270 | Ballen bei etwa (78, 292) | 22 | 96 % inkl. Mittelhand | 65 % |

| Proportion | Rpx | in W | Prompt PH |
|---|---|---|---|
| Handfläche (Knöchellinie y 272 bis Handgelenk y 301) | 29 | 3,5 W | |
| Finger / Handfläche (Mittelfinger) | 23 / 29 | 0,79 | |
| Handlänge Handgelenk bis Mittelfingerspitze | 52 | 6,3 W | 7 bis 8 W |
| Handbreite über Knöchel ohne Daumen | 32 (x 45 bis 77) | 3,9 W | 4 bis 5 W |
| Handbreite mit Daumen | 45 bis 47 | 5,6 W | |
| Rechte Hand mit Daumen (x 151 bis 205) | 54 | 6,6 W | |
| Fingerbreite | 7 bis 8 | 0,85 bis 0,95 W | 0,65 bis 0,9 W |
| Handgelenkbreite (y 300) | 20 (x 51 bis 71) | 2,4 W | 2,5 bis 3 W |
| Fingerabstand Mitte zu Mitte | 8,5 bis 10 | 1,05 bis 1,2 W (ein Finger je weiße Taste) | |

**Beugung (geschätzt aus Verkürzung und Konturknicken)**

| Gelenk | Spielansicht |
|---|---|
| Grundgelenk (MCP) | 5 bis 10 Grad |
| Mittelgelenk (PIP) | 10 bis 15 Grad |
| Endgelenk (DIP) | 5 bis 10 Grad |
| Fingerspreizung zwischen Nachbarfingern | 4 bis 8 Grad; kleiner Finger 12 Grad nach außen |
| Daumen | 40 bis 50 Grad von der Handachse abgespreizt, Endglied gestreckt, zeigt schräg nach oben zur Handmitte der Tastatur |

Die Finger wirken fast gestreckt. PB/PH verlangen sichtbare Beugung in Mittel- und Endgelenk und natürlich gekrümmte freie Finger; das Bild zeigt kaum Beugung. Festlegung: Handform, Proportion und Draufsicht nach Bild; Beugung nach Prompt dezent sichtbar machen (PIP 20 bis 35 Grad bei freien Fingern), ohne die Silhouette von oben stark zu verkürzen.

**Lage auf der Klaviatur**: Fingerkuppen bei y 249 bis 261 Rpx, also 4 bis 16 Rpx unter der Tastenhinterkante (y 245), im Bereich der schwarzen Tasten (245 bis 268). Knöchellinie bei y 272 bis 278 (über den weißen Tasten vor den schwarzen). Handfläche reicht über die Vorderkante der weißen Tasten (y 283) hinaus. Handgelenk endet scharf bei y 302 Rpx (74,8 % Höhe = 585 pt), das sind 19 Rpx = 2,3 W unter der Klaviatur, in der Spiegelzone. Danach: Unterarm nur als zwei dünne helle Konturlinien (1 Rpx, Hautfarbe #844823 bzw. #5E2335), leicht auseinanderlaufend bis y 316 (78,2 % = 612 pt), Fläche dazwischen dunkel #331F19 / #301C22 (fast Hintergrund). Zeitleiste beginnt bei y 320, also 4 Rpx Abstand.

**Farben je Zone (gemessen, 3 x 3 Mittel)**

| Zone | Linke Hand (Orange) | Rechte Hand (Pink) |
|---|---|---|
| Handrücken Mitte | #F2AE77 | #F3A596 |
| Handrücken unten (zum Handgelenk) | #E0915D | #E5887B |
| Knöchelzone | #F6AD73 | #FB9C9C |
| Finger Mitte | #FBB66A (Mittelfinger), #F3A567 (Zeigefinger) | #EE678A (Mittelfinger, stark pink), #FB8094 (Zeigefinger) |
| Fingerkuppe | #FFDA8D (Licht) bis #EEAA67 | #FC98B4 bis #F17E9F |
| Daumen | #F09950 | #FA7E9C |
| Lichtseite (Außenkante, Lichtkante) | #FCD199, #FFCE76, #FED998 | #FD8293, #F99CA1 |
| Schattenseite (Innenkante zum Daumen bzw. rechte Kante) | #C67440, #C06B39 | #E26177, #E45877 |
| Schatten in Fingerzwischenräumen | #472114 bis #2B0E05 | #3B1726 |
| Kontur | #6B3016 bis #592010, im Zwischenraum bis #2B0E05 | #3B1726, #2A100E, #2E020C |
| Unterarmfläche | #331F19 | #301C22 |

Verlauf: waagerecht von hell (Außenseite) zu dunkler (Daumenseite) über etwa 30 Rpx; senkrecht von Knöcheln (#F9B076) zum Handgelenk (#E0925D). Weiche Übergänge, keine harten Toon-Kanten.

**Schattierungsstufen**: vier erkennbare Helligkeitsstufen (Lichtkante, Grundton, Mittelton, Schatten), weich verlaufend. PB fordert drei saubere Toon-Stufen; Bild zeigt weiche Stufen. Umsetzung: drei Stufen plus Lichtkante, Übergangsbreite 2 bis 4 Rpx (3 bis 6 pt).

**Kontur**: dunkel (nicht farbig hell wie in PH #FFA54D / #45BBFF), 1 Rpx = 1,5 pt, rund. Innen an der Lichtseite ein heller Saum 1 bis 2 Rpx (1,5 bis 3 pt) in Lichtkantenfarbe.

**Farbstich (Mischanteil Notenfarbe in neutrale Haut #E8B394, Projektion der Messwerte)**

| Zone | Links (Richtung #FF943C) | Rechts (Richtung #FF4D9E) |
|---|---|---|
| Handrücken | 32 bis 37 % | 13 bis 26 % |
| Finger | 40 bis 46 % | 50 % (Zeigefinger) bis über 100 % (Mittelfinger nahe pinker Note) |
| Schattenseite / Handgelenk | 60 % | 35 % |

Die ganze Hand ist getönt (PB erfüllt), nicht nur die Kontur. Die Haut bleibt als Haut erkennbar.

### 8.2 Hände in der Einführung 1/4 (Werbebild, nicht Spielansicht)

**Form**: Dreiviertelansicht von schräg vorne-oben, Hände kommen von unten links und unten rechts mit langen Unterarmen (etwa 35 bis 40 Grad zur Waagerechten), halbrealistisch. Finger in Krallenhaltung über den Tasten.

| Merkmal | Wert |
|---|---|
| Grundgelenk | 20 bis 30 Grad |
| Mittelgelenk | 60 bis 80 Grad |
| Endgelenk | 30 bis 45 Grad |
| Daumen | fast waagerecht zur Bildmitte gestreckt, 75 bis 85 Grad zur Unterarmachse, Kuppe auf Tastenhöhe (y 212 Rpx) |
| Handbreite | etwa 75 Rpx (25 % der Bildbreite) |
| Handgelenk | angehoben, kein Ende sichtbar; Unterarm läuft aus dem Bild |

**Farben**

| Zone | Links | Rechts |
|---|---|---|
| Handrücken Innen (dunkel) | #8E3233, #822B33 | #2D1666, #2B1668 |
| Knöchel | #FD7976, #FEC092 | #5B7FFD, #69B7FE |
| Fingerkuppe | #FA9AEF, #FEE0FE (Daumen) | #95D0F8, #80E6FE (Daumen) |
| Finger Mitte | #DD4C69, #F26A89 | #2E56F0, #3E6BF5 |
| Lichtkante außen | #FFF9CB, #FFC862, #FFDF8A | #91E4FF, #C6F9FF, #A4EEFD |
| Unterarm | #632A43 bis #4A1B41 | #0F1455 bis #141456 |

Farbstich etwa 90 bis 100 %: Haut ist nur noch als Helligkeitsstruktur da. Links Verlauf orange (Unterarm, Außenseite) nach pink-magenta (Daumen, zur Bildmitte), rechts blau mit cyanfarbener Lichtkante. Lichtkante 2 bis 3 Rpx mit Bloom 6 bis 10 Rpx. Kontur keine dunkle Linie, sondern nur Lichtkante.

### 8.3 Festlegung für die Umsetzung

1. Spielansicht: Form, Proportion, Lage und Farbstich nach 8.1.
2. Werbe- und Einführungsszenen dürfen die leuchtende Dreiviertel-Hand aus 8.2 zeigen.
3. Unterarm: Bild zeigt scharfes Handgelenk mit zwei Geisterlinien; PB/PV fordern weichen Transparenzverlauf ohne Unterarm. Festlegung: Handgelenk an der gemessenen Stelle (2,3 W unter der Klaviatur) über 10 bis 15 pt auf 0 auslaufen lassen; die zwei dünnen Linien optional mit 30 % Deckkraft.
4. Prüfsituation aus PH (linker Daumen auf oranger Taste, rechte Hand Oktave 1 und 5) ist im Bild nicht dargestellt.

---

## 9. Widersprüche Bild gegen Prompt (Übersicht)

| Nr. | Thema | Bild | Prompt | Festlegung |
|---|---|---|---|---|
| 1 | Logo | 4 Balken mit Kerben + Orbit-Ring | PA: 7 weiße, 5 schwarze Tasten, 2 Notenbahnen, Resonanzlinie | Bild |
| 2 | Farbwerte | #070610, #9254F5, #FF943C, #36BFFF, #F5F1FF | PA: #08070E, #A478FF, #FFAC52, #43BAFF, #F5F0E8 | Bild |
| 3 | Titelschrift | Serif kursiv mit hohem Kontrast; Tafel nennt Playfair Display | PA: Cormorant Garamond | Playfair |
| 4 | UI-Schrift | Tafel: Inter / Manrope | PA: Manrope oder Outfit | Manrope |
| 5 | Splash | großflächige Lichtschweife und Klaviatur | PA: dezente Aura, keine großflächige Landschaft | Bild C1; ruhigere Variante C2 Bild 1 zulässig |
| 6 | Einführung | C1: 4 Seiten (1, 2, 4 sichtbar); C2: 5 Seiten | PA: 4 Seiten mit anderem Inhalt für 2, 3, 4 | Inhalte aus Bild, fehlende Seiten nach PA |
| 7 | Hände Stil | Spiel: gezeichnete 2D-Hand, dunkle Kontur | PB: 3D-Toon; PH: semi-realistisch, farbige Kontur | Bildwirkung als Ziel |
| 8 | Unterarm | Spiel: dunkler Stumpf mit 2 Linien; 1/4: lange Unterarme | PB/PV: keine Unterarme, weicher Verlauf | weicher Verlauf, Lage nach Bild |
| 9 | Farbstich | 20 bis 45 % (Spiel), 100 % (1/4) | PH: natürliche Haut; PB: ganze Hand getönt | Werte aus 8.1 |
| 10 | Notenbreite | 1,0 bis 1,1 W | PB: 0,7 W | Bild |
| 11 | Notenbeschriftung | Spiel: helles Plättchen, dunkler Buchstabe | PB: klein, gut lesbar | Bild |
| 12 | Rechte Hand | Pink (Glut) | PV: eindeutig blau; PB Glut: pinkrot | Glut pink, Standard blau |
| 13 | Startseite | Level/XP, Kacheln | PB: Tagesziel, Serie, Bibliothek | Bild-Layout, Inhalte nach PB |
| 14 | Weißtasten | #F3E1D0 nach #DFD0C3 | PB: #F4F1EC nach #D9D4CC | Bild im Glut-Thema |
| 15 | Kopfzeile Spiel | 3 Icons | PB: Favoriten, Lernweg, Video, Einstellungen | Bild-Anordnung, 4. Icon ergänzen |
| 16 | Prozentwerte | Balken und Zahl teils ungleich (Startseite XP, Bild 3, Import) | PA/PB: keine erfundenen Werte | echte Werte |

---

## 10. Prüfliste für spätere Versionen

1. Screenshot auf 384 x 782 (oder 412 x 915 und auf 384 Breite umrechnen).
2. Je Bildschirm die Elementtabelle abgleichen: Lage in Prozent plus/minus 1,5 %, feste Größen plus/minus 10 %.
3. Farben an denselben Stellen messen (Kapitel 3 bis 7), Abweichung je Kanal höchstens 12.
4. Muss-Listen je Bildschirm abhaken.
5. Hände: Proportionen aus 8.1 in W prüfen (Handlänge, Breite, Fingerlängen, Handgelenkende).
6. Noten: Breite in W, Radius, Plättchen unten, Rand hell.
7. Widerspruchstabelle Kapitel 9 beachten: Bild vor Prompt.
