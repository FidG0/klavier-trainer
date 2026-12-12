# Fingersatz-Regeln aus echten Pianisten-Videos

> Hinweis 12.12.2026 (Paket F): Die beiden Quellvideos und die daraus gewonnenen Fingersatz-Vorlagen (fingers/*.json) sind aus der App entfernt, weil die Stücke geschützt sind. Was hier bleibt, sind allgemeine Erkenntnisse über Fingersätze, keine Noten. Die Skripte in diesem Ordner laufen nur noch mit eigenem Material.


Stand: Klavier Trainer 4.6.0, Dezember 2026.
Quelle: zwei Videos von Gabriel Piano mit sichtbaren Händen von oben, Aria Math (C418) und Beanie (Chezile).
Für jeden Ton wurde im Video erkannt, welcher Finger auf der Taste liegt. Das sind 1072 sichere Töne in Aria Math und 736 in Beanie.

## Was der Pianist macht

- **Oktaven:** immer Daumen und kleiner Finger (rechts 71 von 71).
- **Gebrochene Griffe spannt er weiter als Akkorde.**
  - Links spielt er Begleitfiguren mit 5, 2 und 1 über eine Dezime, also Quinte plus Sexte, statt die Hand umzusetzen.
  - Die Finger 3 und 4 nimmt er links fast nie, sie machen 5 % der Töne aus.
- **Daumen auf schwarzen Tasten ist normal:** In Aria Math tut er das 42 Mal, Fis3 links greift er immer mit dem Daumen.
- **Die Fingerabstände müssen nicht zu den Tastenabständen passen.** Er springt lieber mit derselben Handform, als jede Taste einem Nachbarfinger zu geben.
- **Unter- und Übersetzen des Daumens** kommt seltener vor als bei Lehrbuch-Fingersätzen. Er setzt lieber die ganze Hand um.
- **Tonwiederholung:** meist derselbe Finger (rechts 13 von 14).
- **Am Anfang von Aria Math** zieht er rechts den Daumen ein und spielt mit 2 bis 5 aus einer festen Lage.

## Was die App daraus macht

1. **Regelwerte (FP in app.js),** an beiden Stücken gemeinsam abgeglichen:
   - Nacheinander gespielte Töne dürfen 3 Halbtöne weiter gespannt werden (seqW 3).
   - Kein Aufschlag für den Daumen auf Schwarz (bT1 0, crossB 0).
   - Kein Zwang, dass die Fingerabstände den Tastenabständen entsprechen, wenn die Töne nacheinander kommen (ffp 0).
   - Unmögliche Folgespannen kosten nichts extra (imp 0), denn die Hand setzt dann einfach um.
   - Dehnung über die bequeme Spanne zählt etwas stärker (str 3).
   - Oktaven bleiben fest bei 1 und 5 (octC 5).
2. **Vorlagen (Ordner fingers/):** Erkennt die App ein Stück wieder, gibt sie jedem erkannten Ton den Finger des Pianisten fest vor (Gewicht vid 8). Den Rest ergänzt der Fingersatz-Rechner.
3. **Eine einzige Fingersatz-Quelle:** Die Zahlen auf den Tasten zeigen jetzt dieselben Finger wie die gezeichneten Hände.

## Messung (Anteil der Töne mit demselben Finger wie der Pianist)

| | vorher (4.5.2) | neue Regeln | mit Vorlage |
|---|---|---|---|
| Aria Math | 84,5 % | 90,3 % | 98,2 % |
| Beanie | 65,2 % | 83,8 % | 97,0 % |
| Zahlen auf den Tasten, Aria Math | 66 % | 90,3 % | 98,2 % |

## Ablauf für ein neues Video (Werkzeuge in diesem Ordner)

1. `mp_all.py` erkennt die Hände in jedem Bild. Das Bild wird vorher in Graustufen mit Kontrastanhebung umgewandelt, damit auch farbig beleuchtete Hände erkannt werden. **Bildrate prüfen:** Videos mit 60 Bildern pro Sekunde nur jedes zweite Bild nehmen.
2. `keys.py` und `keymap.py` bestimmen die Tastenlage aus dem Medianbild.
3. `assign.py` ordnet jedem Ton den Finger zu, dessen Spitze am nächsten an der Taste liegt. Als sicher gilt ein Ton, wenn der Abstand unter einer halben Tastenbreite liegt und der nächste Finger mindestens 0,3 Tasten weiter weg ist.
4. `evalfp.py` und `tune2.py` vergleichen den Fingersatz der App mit dem Video und gleichen die Regelwerte ab.

## Stand 4.8.0
- Vorlagen: Aria Math 1186 von 1323 Tönen (90 %), Beanie 793 von 853 (93 %).
  Neu: unklare Töne, bei denen Drückbewegung im Video (Finger wird beim Drücken im Bild kürzer) und Regeln denselben Finger sagen (an bekannten Tönen 97 bis 99 % richtig).
- Vorgabe der Vorlage stark (vid 50): Die App weicht nur noch ab, wo die Vorlage einen unspielbaren Griff ergibt (2 von 793, 3 von 1186).
- Handmodell: Zeige-, Mittel- und Ringfinger 0,14 rad weiter spreizbar; Feinsuche der Handstellung zwischen den Rasterpunkten;
  Spielraum der Feinlage 1,6 statt 0,8 Tasten. Beanie: Töne ohne Finger von etwa 7 % auf 2,9 %.
- Ohne Vorlage treffen die Regeln 91,7 % (Aria Math) und 84,3 % (Beanie). Getestet und verworfen: Messung am vorletzten Anschlag (Handlage), stärkere Strafe für den kleinen Finger auf Schwarz.
