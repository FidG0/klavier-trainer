# Paket D (12.12.2026): Einführungsbilder 1 und 3 aus Blender

Hände: WebXR-Handmodell `hand3d.glb` (MIT), in Blender 5.2 zu Ketten umgebaut, Unterarm angesetzt, Szene `KT_E1`.
Die Blender-Datei liegt nicht im Repo (Marvins PC: Downloads/KT-Paket-D/einfuehrung_paket_d.blend). Die Textblöcke darin:
`kt_helfer` (Hände setzen, Kamera), `kt_detail` (Knöchel, Sehnen), `kt_e3` (Pose, Kamera, Rendern für Seite 3).

## Einführung 1 (`onb/bild-1.webp`, 1080 x 1920)
- Pose: Zeige (8,68,30,7), Mittel (10,72,32,1), Ring (10,70,30,-5), Klein (8,64,28,-11); Daumen (18,-8,-5,-12).
- Hände: `place` mit Lage (0.088, 0.045, 0.055), Gier 48, Nick 24, Roll -22, danach Maßstab 0.85.
- Kamera: `cam((0,-0.14,0.27),(0,0.07,0),24)` bei 1080 x 1920 (erst Auflösung setzen, dann `cam`).
- Cycles, 96 Proben, Entrauschen, Film durchsichtig.
- Zusammensetzen: `python3 komp2.py bg_ohne2.png render.png out.png 765`; `bg_ohne2.png` aus `illustrationen` (Bild 1, Durchgang `bg`, Hände und Klaviatur aus, `D` siehe `haende.js`).

## Einführung 3 (`onb/einfuehrung-2.webp`, 1080 x 1080)
- `e3_top()` aus `kt_e3`: Krallenhände von oben, linker Zeigefinger drückt G (Taste `W-3`, Stoff `KTdruck`, 3 mm tiefer).
- Zusammensetzen: `python3 komp3.py render.png out.png e3_noten.json 0.37 0.685` (Noten wie Bild 1 gemalt, Aufprall an der Linie).
- Beschriftungspunkte stehen in `app.js` (A und T) und passen nur zu diesem Bild.

## Prüfer (je zwei frische, unabhängige)
| Runde | Einführung 1 | Einführung 3 |
|---|---|---|
| vorher (6.5.7) | 62 | 50 |
| 1 | 74 / 77 | 68 / 68 |
| 2 | 77 / 86 | 68 / 76 |
| 3 (Seite 3 im Blick von Seite 1) | 78 / 79 | 60 / 67 |
| 4 (Blüten dunkler, Hände innen dunkler) | 76 / 74 | 64 / 69 |
Festgeschrieben ist Runde 2 für Seite 1 und Runde 2 mit den Verbesserungen aus 3 und 4 für Seite 3.
Größte Lücke laut allen Prüfern: Hände wirken wie glattes Gummi (keine Knöchel, Sehnen, Nägel). Das Modell hat zu wenig Form; ein detaillierteres freies Handmodell wäre der nächste Schritt.

## Runde 5: MakeHuman-Hände für Seite 3 (12.12.2026, 21 Uhr UTC)
- Modell: MakeHuman über die Blender-Erweiterung MPFB (kostenlos; Grundnetz und Ziele CC0, das Programm selbst GPL, im Bild steckt nur CC0-Form).
  `HumanService.create_human(feet_on_ground=False, scale=0.1)` plus `add_builtin_rig(..., "default")`.
- Rechter Unterarm und Hand ausgeschnitten (Gruppen lowerarm, wrist, metacarpal, finger .R), Formschlüssel eingebacken,
  mit einer Lageabbildung (Handgelenk, Mittelfinger-Grundgelenk, Zeige- und Kleinfingerseite) in den Raum der alten WebXR-Hand gelegt.
  Dadurch passen Stoffe KThautL/R, Halter und Posen weiter. Linke Hand ist eine Kopie unter `HalterL`.
- Danach Finger 14 % schlanker und 7 % länger, Unterarm schmaler, Knöchel und Sehnen wie `kt_detail`, Nägel im Stoff (Attribut `nagel`).
- Pose wird von der alten Hand übernommen (`match`), Zeigefingerkuppe auf die alte gesetzt (`align`). Code: `mh_haende.py`
  (Textblock `kt_mh`, Blender-Datei Downloads/KT-Paket-D/einfuehrung_mh.blend).
- Blindvergleich, zwei frische Prüfer, gleiche Seite in drei Fassungen:
  | Seite | alte Hand | MakeHuman hell | MakeHuman innen dunkel |
  |---|---|---|---|
  | 3 | 67 / 74 | 76 / 82 | 70 / 79 |
  | 1 | 74 / 80 | (Runde davor 66 / 68) | alte Hand innen dunkel 71 / 82 |
- Ergebnis: Seite 3 bekommt die MakeHuman-Hand (hell). Seite 1 bleibt bei der alten Hand: aus diesem Blickwinkel wirkt die
  MakeHuman-Hand klobiger und die Finger stapeln sich. Dunkles Handinneres (Vorgabe 8.2) bringt im Schnitt nichts, Schalter `KTinnen_k` steht auf 0.
