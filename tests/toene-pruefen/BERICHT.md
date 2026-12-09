# Tonprüfung Aria Math (Dezember 2026, Version 4.7.0)

Die gespeicherte Tonliste (songs.js) wurde vollständig gegen das Video abgeglichen:
- fallende Blöcke an zwei Messzeilen, auf den Auftreffzeitpunkt zurückgerechnet (4 Pixel pro Bild)
- Aufleuchten jeder Taste beim Anschlag als zweite, unabhängige Uhr
Jede Abweichung wurde einzeln im Bild geprüft (vergrößerte Ausschnitte, pixelgenaue Blockbreite und Lage).

## Gefundene Fehler und Ursache

| Fehler | Anzahl | Ursache | behoben |
|---|---|---|---|
| ein Ton doppelt gedrückt (H3 17,5 s, A4 19,0 s, G4 28,3 s, H5 63,5 s, H5 70,5 s) | 5 | dunkler Fleck im Lava-Muster des Blocks oder Rand eines Nachbarblocks wurde als Naht zwischen zwei Tönen gelesen | Liste korrigiert, Erkennung verbessert |
| Geisterton Fis2 71,9 s (0,07 s) | 1 | Rand des G2-Blocks | entfernt |
| H2 117,9 s zu spät und zu kurz | 1 | Naht falsch gelesen | korrigiert |
| Glissando 62,6 s: 12 falsche schwarze und 3 doppelte Töne | 15 | schräger Glissando-Block kreuzt die schwarzen Spalten | durch die echten 21 weißen Töne E7 bis F4 ersetzt |

Kein Fehler, nur geprüft: echte Tonwiederholungen mit schmaler Lücke (C3 104,9 s, D5 128,5 s und weitere, zwei Blöcke mit runden Ecken sichtbar),
Fis5 58,1 s (schmaler schwarzer Block neben G5), C1, H6, Dis7.
In den ersten 15 s kommt der Ton im Video etwa 0,07 s später als die Bilder; die App richtet sich nach dem Ton.

## Live-Erkennung (ktvideo.js) für neue Videos

1. Naht nur, wenn mindestens 4 von 5 Spalten quer über den Block dunkel sind.
2. Loch im Block schließen, wenn beide Blockränder hell bleiben (echte Nähte haben runde Ecken).
3. Fast farblose „Töne" fallen heraus, wenn die Blöcke des Videos farbig sind (weiße Titelschrift „Aria Math“ erzeugte Fantasie-Akkorde am Anfang).

Gegen die geprüfte Liste (Toleranz 0,16 s): vorher etwa 1312 richtig und 100 zu viel, jetzt 1313 richtig und 30 zu viel.
Die Live-Erkennung schwankt zwischen Durchläufen leicht (± etwa 10 Töne).

Nicht geprüft: die gespeicherte Liste von Beanie.

# Tonprüfung Beanie (Version 4.8.0)

Video mit 60 Bildern pro Sekunde, Blöcke fallen 97 Pixel pro Sekunde. 862 Töne aus dem Video, 854 in der Liste.
Jede Abweichung in der Bildspalte nachgemessen.
- Geisterton B4 104,6 s (zwischen den Blöcken von A4 und H4) entfernt.
- Alle anderen Abweichungen waren Fehler des Prüfprogramms (Tastenkarte am Rand um 5 bis 8 Pixel verschoben, lange Blöcke an der Leuchtstelle zerteilt).
- Hand falsch zugeordnet (laut Video eindeutig): A4 15,7 und 16,9 s (rechts), Dis4 21,9 s, A4 57,8 s, Gis4 64,3 s, A4 104,5 s (links), Gis3 131,6 s (rechts) korrigiert;
  dazu 9 Töne bei Beanie und 8 bei Aria Math, die die App selbst falsch umgeteilt hatte, als geprüft festgelegt.
- Unklar gelassen (Hände überkreuzt oder Bild verwischt): 5 bei Beanie, 3 bei Aria Math.
