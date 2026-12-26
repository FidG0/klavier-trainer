/* Klavier Trainer: Rechtstexte, Deutsch. Gezeigt von ktrecht.js, Angaben zum Anbieter aus ktanbieter.js.
   Herkunft: Startpaket Texte vom 26.12.2026 (Entwürfe, noch nicht von einem Fachmann gegengelesen).
   Schreibweise: # ## ### Überschriften, Leerzeile trennt Absätze, „1. “ und „- “ Listen, | Tabellen |, **fett**, [Text](https://…).
   {name} {anschrift} {email} {telefon} {adresse} {stand} {aufsicht} kommen aus ktanbieter.js.
   Ein Absatz, der mit ?wort beginnt, erscheint nur, wenn die Bedingung gilt (?!wort: nur wenn nicht):
   cloudflare, github (Webanbieter), speicherdauer, mailanbieter, ustid, wid, steuer (eine der beiden Nummern),
   online (kuendigenInApp: Kündigen und Widerrufen sind in der App gebaut).
   Abschnitte der Form „## 7. Titel“ werden beim Zeigen durchgezählt, damit ein ausgeblendeter Abschnitt keine Lücke lässt. */
KTRecht.text('de', {
  nochNicht: 'Diese Seite ist noch nicht veröffentlicht.',
  wortlaut: 'Lizenztexte im Wortlaut', laedt: 'Wird geladen …', ohneNetz: 'Dafür braucht die App kurz Internet.',
  dateien: [['Apache 2.0', 'LIZENZ-Apache-2.0'], ['Klavier-KI', 'LIZENZ-KlavierKI'], ['Hör-KI', 'LIZENZ-HoerKI'], ['Klavierklang', 'piano/LIZENZ'], ['Notensätze', 'beispiel/LIZENZEN'], ['three.js', 'LIZENZ-three'], ['Handmodell', 'LIZENZ-Handmodell'], ['Outfit', 'LIZENZ-Outfit'], ['Cormorant', 'LIZENZ-Cormorant'], ['Playfair', 'LIZENZ-Schrift-Playfair'], ['Bodoni', 'LIZENZ-Schrift-Bodoni'], ['Schibsted', 'LIZENZ-Schrift-Schibsted']],
  datenschutz: { titel: 'Datenschutzerklärung', text: `
Klavier Trainer, App und Webseite unter {adresse}

Stand: {stand}

## 1. Kurz gesagt

Klavier Trainer läuft auf deinem Gerät. Deine Videos, dein Mikrofon und dein Übungsstand werden nur dort verarbeitet. Es gibt kein Konto, keine Werbung, keine Auswertung deines Verhaltens und keine Schriften oder Programme von fremden Servern.

Daten verlassen dein Gerät nur in diesen Fällen:

1. Die App wird geladen oder aktualisiert. Dabei sieht der Webanbieter wie bei jeder Webseite deine IP-Adresse.
2. Du schließt ein Abo über Google Play ab. Dann wickelt Google die Zahlung ab.
3. Du schreibst uns, kündigst oder widerrufst bei uns.
4. Du teilst selbst etwas aus der App, zum Beispiel eine Aufnahme.

## 2. Wer verantwortlich ist

{name}
{anschrift}
E-Mail: {email}
Telefon: {telefon}

Einen Datenschutzbeauftragten gibt es nicht, weil dafür keine Pflicht besteht.

## 3. Was nur auf deinem Gerät geschieht

Alles in diesem Abschnitt bleibt auf deinem Gerät. Es erreicht uns nicht. Wir können es weder einsehen noch auswerten noch für dich löschen.

### 3.1 Videos und Tonaufnahmen

Wählst du ein Video oder eine Tonaufnahme aus, liest die App die Datei auf deinem Gerät und erkennt daraus die gespielten Töne. Die Rechenmodelle dafür werden als Dateien zusammen mit der App geladen und rechnen auf deinem Gerät. Kein Ton und kein Bild gehen an uns oder an einen Dienst.

Damit du später weiterüben kannst, legt die App eine Kopie der Datei und die erkannten Noten in ihrem eigenen Speicher auf dem Gerät ab. Die Bibliothek fasst höchstens 150 Stücke und 30 gespeicherte Videos. Wird es mehr, entfernt die App das jeweils älteste und sagt dir das.

### 3.2 Mikrofon

Das Mikrofon braucht die App nur, wenn du mit „Warten“ oder „Mitspielen“ übst. Vorher fragt dein Gerät nach der Erlaubnis. Die App wertet den Ton im Arbeitsspeicher aus, um zu erkennen, welche Taste du spielst. Der Ton wird dabei nicht gespeichert und nicht verschickt. „Ansehen“ geht ganz ohne Mikrofon.

Die Erlaubnis kannst du jederzeit in den Einstellungen deines Geräts oder Browsers zurücknehmen.

### 3.3 E-Piano per Kabel (MIDI)

Schließt du ein E-Piano an, liest die App die gedrückten Tasten (Tonhöhe, Anschlagstärke, Zeitpunkt) und den Namen des Geräts. Auch das bleibt auf deinem Gerät.

### 3.4 Was die App speichert

Die App speichert auf deinem Gerät:

1. deine Stücke mit Noten und Vorschaubild,
2. Sterne, Übungszeit und Lernstand,
3. deine Einstellungen,
4. ob ein Abo aktiv ist (höchstens 7 Tage, damit du auch ohne Internet üben kannst),
5. die Dateien der App selbst, damit sie ohne Internet läuft.

Dafür nutzt sie den Speicher des Browsers oder der App (lokaler Speicher, IndexedDB, Cache). Cookies setzt sie nicht. Dieser Zugriff auf dein Gerät ist nötig, damit die App das tun kann, wofür du sie öffnest (§ 25 Abs. 2 Nr. 2 TDDDG). Eine Einwilligung braucht es dafür nicht.

So löschst du die Daten: einzelne Stücke in der App unter „Meine Stücke“, alles auf einmal in den Android-Einstellungen unter Apps, Klavier Trainer, Speicher, oder im Browser über die Websitedaten. Deinstallierst du die App, ist alles weg.

### 3.5 Sicherungsdatei

Mit „Lieder sichern“ schreibt die App Noten, Sterne und Übungszeit in eine Datei. Videos sind nicht dabei. Die Datei entsteht auf deinem Gerät, und du bestimmst, wo sie liegt und wem du sie gibst.

### 3.6 Aufnahmen und Teilen

Die App kann aus einem Stück ein Lernvideo machen (das Bild der Ansicht mit eigenem Klavierklang, nicht dein Mikrofon). Diese Datei entsteht auf deinem Gerät. Erst wenn du auf „Teilen“ tippst und eine andere App auswählst, geht sie dorthin. Was die andere App damit tut, regelt deren Anbieter.

### 3.7 Mikrofon-Test im Entwicklerbereich

In einem ausgeblendeten Bereich für die Fehlersuche gibt es einen Mikrofon-Test. Nur wenn du ihn selbst startest, hält die App bis zu 90 Sekunden Ton und ihre Erkennung fest. Die Aufnahme verlässt das Gerät erst, wenn du sie selbst teilst, zum Beispiel um uns einen Fehler zu zeigen.

### 3.8 Sicherung durch Android

Die Android-App nimmt nicht an der Sicherung in dein Google-Konto teil. Ziehst du auf ein neues Handy um und überträgst deine Daten direkt von Gerät zu Gerät, kann Android die Daten der App mitnehmen. Das steuerst du beim Einrichten des neuen Geräts. Wir haben darauf keinen Zugriff.

## 4. Was beim Laden der App übertragen wird

Die App ist eine Webanwendung. Auch die Android-App lädt ihre Dateien von {adresse}. Bei jedem Abruf verarbeitet der Webanbieter technisch nötige Daten: deine IP-Adresse, Datum und Uhrzeit, die abgerufene Datei, die übertragene Datenmenge sowie Angaben zu Browser und Betriebssystem. Ohne diese Daten kann keine Webseite ausgeliefert werden.

Zweck: Auslieferung der App, Stabilität und Abwehr von Angriffen.
Rechtsgrundlage: Art. 6 Abs. 1 Buchstabe f DSGVO. Unser berechtigtes Interesse ist ein sicherer und stabiler Betrieb.
Wir selbst werten diese Protokolle nicht aus und bilden daraus keine Profile.

?cloudflare Webanbieter ist Cloudflare, Inc., 101 Townsend St, San Francisco, CA 94107, USA. Cloudflare arbeitet für uns als Auftragsverarbeiter auf Grundlage eines Vertrags zur Auftragsverarbeitung. Cloudflare verarbeitet Daten auch in den USA und ist nach dem Datenschutzrahmen EU-USA zertifiziert. Für den Fall, dass diese Zertifizierung wegfällt, gelten Standardvertragsklauseln. Datenschutzhinweise von Cloudflare: https://www.cloudflare.com/privacypolicy/

?github Webanbieter ist GitHub, Inc., 88 Colin P Kelly Jr St, San Francisco, CA 94107, USA. GitHub speichert bei jedem Besuch einer solchen Seite die IP-Adresse zu Sicherheitszwecken. GitHub verarbeitet Daten auch in den USA. Datenschutzhinweise von GitHub: https://docs.github.com/de/site-policy/privacy-policies/github-general-privacy-statement

Wie lange der Webanbieter die Protokolle aufbewahrt, legt er selbst fest.

?speicherdauer {speicherdauer}

## 5. Abo über Google Play

Das Abo „Klavier Trainer Premium“ kaufst und bezahlst du über Google Play. Die Zahlung läuft über das Abrechnungssystem von Google Play. Google Play wird nach dessen Nutzungsbedingungen von der Google Commerce Limited angeboten (70 Sir John Rogerson's Quay, Dublin 2, D02 R296, Irland). Deine Zahlungsdaten, zum Beispiel Kartennummer oder Bankverbindung, erhalten wir nicht. Für die Verarbeitung bei Google gilt die Datenschutzerklärung von Google: https://policies.google.com/privacy

Auf deinem Gerät fragt die App über Google Play nach, ob ein Abo aktiv ist. Die Kaufkennung bleibt auf dem Gerät.

Wir sehen in der Verwaltung von Google Play zu jedem Kauf: Bestellnummer, Produkt, Datum, Betrag, Land und Status der Bestellung. Wenn du dich wegen einer Bestellung an uns wendest, können wir sie über die Bestellnummer oder die E-Mail-Adresse deines Google-Kontos finden.

Zweck: Vertrag erfüllen, Erstattungen, Kündigungen und Widerrufe bearbeiten, Buchhaltung und Steuern.
Rechtsgrundlage: Art. 6 Abs. 1 Buchstabe b DSGVO (Vertrag) und Buchstabe c DSGVO (gesetzliche Aufbewahrungspflichten).

## 6. Wenn du uns schreibst

Schreibst du uns eine E-Mail oder rufst du an, verarbeiten wir deine Angaben (zum Beispiel Name, E-Mail-Adresse, Inhalt der Nachricht), um dir zu antworten.

Rechtsgrundlage: Art. 6 Abs. 1 Buchstabe b DSGVO, wenn es um deinen Vertrag geht, sonst Buchstabe f DSGVO. Unser berechtigtes Interesse ist, Anfragen zu beantworten.

Für unser Postfach nutzen wir einen E-Mail-Anbieter, der die Nachrichten in unserem Auftrag speichert.

?mailanbieter Unser E-Mail-Anbieter ist {mailanbieter}.

?online ## 7. Kündigen und Widerrufen in der App

?online In der App findest du unter Einstellungen, Über die App die Wege „Verträge hier kündigen“ und „Vertrag widerrufen“. Nutzt du einen davon, schickt die App die Angaben, die du dort eingibst, an uns: deinen Namen, die Bezeichnung des Vertrags oder die Bestellnummer, bei einer Kündigung Art und Zeitpunkt, und eine E-Mail-Adresse für die Bestätigung. Du bekommst sofort eine Bestätigung mit Datum und Uhrzeit.

?online Zweck: deine Erklärung entgegennehmen, bestätigen und umsetzen.
Rechtsgrundlage: Art. 6 Abs. 1 Buchstabe b und c DSGVO (§ 312k und § 356a BGB).

## 8. Was wir nicht tun

1. Keine Werbung und keine Werbenetzwerke.
2. Keine Zähler, keine Statistik über dein Verhalten, keine Absturzberichte an uns.
3. Kein Verkauf und keine Weitergabe deiner Daten an Dritte zu deren eigenen Zwecken.
4. Keine automatischen Entscheidungen über dich und keine Profile.

## 9. Empfänger

Deine Daten erhalten nur: der Webanbieter (Abschnitt 4), Google für Kauf und Abrechnung (Abschnitt 5), unser E-Mail-Anbieter (Abschnitt 6), und wenn es gesetzlich nötig ist das Finanzamt oder eine Steuerberatung. Soweit dabei Daten in die USA gelangen, stützt sich das auf den Angemessenheitsbeschluss der EU-Kommission zum Datenschutzrahmen EU-USA oder auf Standardvertragsklauseln.

## 10. Wie lange wir Daten aufbewahren

1. Daten auf deinem Gerät: bis du sie löschst.
2. Protokolle des Webanbieters: nach dessen Fristen (Abschnitt 4).
3. E-Mails: bis dein Anliegen erledigt ist, danach löschen wir sie, wenn keine Aufbewahrungspflicht besteht.
4. Bestell- und Abrechnungsdaten, Kündigungen und Widerrufe: so lange, wie es das Steuerrecht vorschreibt (§ 147 Abgabenordnung, je nach Unterlage sechs bis zehn Jahre).

## 11. Deine Rechte

Du hast gegenüber uns das Recht auf

1. Auskunft über deine Daten (Art. 15 DSGVO),
2. Berichtigung (Art. 16 DSGVO),
3. Löschung (Art. 17 DSGVO),
4. Einschränkung der Verarbeitung (Art. 18 DSGVO),
5. Datenübertragbarkeit (Art. 20 DSGVO),
6. **Widerspruch (Art. 21 DSGVO): Wenn wir Daten auf Grundlage eines berechtigten Interesses verarbeiten (Abschnitte 4 und 6), kannst du aus Gründen, die sich aus deiner besonderen Lage ergeben, jederzeit widersprechen.**

Schreib dazu an {email}. Bitte beachte: Was nur auf deinem Gerät liegt (Abschnitt 3), haben wir nicht. Dazu können wir keine Auskunft geben, du hast es selbst in der Hand.

Du musst uns keine Daten geben, um die App zu nutzen. Für ein Abo sind die Angaben nötig, die Google Play beim Kauf verlangt.

## 12. Beschwerde bei einer Aufsichtsbehörde

Du kannst dich bei einer Datenschutz-Aufsichtsbehörde beschweren (Art. 77 DSGVO), zum Beispiel an deinem Wohnort. Für uns zuständig ist:

{aufsicht}

## 13. Kinder und Jugendliche

Die App richtet sich an Menschen ab 13 Jahren. Sie fragt kein Alter ab und sammelt keine Daten über dich, auch nicht, wenn du jünger als 16 bist. Für ein Abo brauchst du unter 18 Jahren die Zustimmung deiner Eltern. Für Google-Konten von Kindern und Jugendlichen gelten zusätzlich die Regeln von Google.

## 14. Sicherheit

Die App wird nur verschlüsselt übertragen (HTTPS). Deine Stücke und Videos liegen im geschützten Speicher der App auf deinem Gerät. Schütze dein Gerät mit einer Sperre, und heb deine Sicherungsdatei dort auf, wo nur du herankommst.

## 15. Änderungen

Ändert sich die App so, dass andere Daten verarbeitet werden, passen wir diese Erklärung vorher an. Es gilt die Fassung, die in der App verlinkt ist.
` },
  nutzung: { titel: 'Nutzungsbedingungen', text: `
Klavier Trainer, App und Webseite unter {adresse}

Stand: {stand}

## 1. Anbieter und Geltung

Anbieter der App und dein Vertragspartner ist:

{name}
{anschrift}
E-Mail: {email}
Telefon: {telefon}

Diese Bedingungen gelten, wenn du Klavier Trainer nutzt, kostenlos oder mit dem Abo „Klavier Trainer Premium“. Sie richten sich an Verbraucher.

## 2. Was die App kann und was nicht

2.1 Klavier Trainer ist eine Lern-App für Klavier. Du wählst ein eigenes Klaviervideo oder eine Tonaufnahme, die App erkennt daraus auf deinem Gerät die gespielten Töne und zeigt sie als fallende Noten mit Tasten und Händen. Dazu gibt es eine Sammlung gemeinfreier Stücke und fünf Lektionen für den Anfang. Beim Üben hört die App über das Mikrofon mit oder liest ein E-Piano, das per Kabel angeschlossen ist.

2.2 Die Erkennung ist eine automatische Schätzung. Sie kann Töne überhören, falsch zuordnen oder dazuerfinden, vor allem bei Gesang, Begleitinstrumenten, Hall, leisen oder verrauschten Aufnahmen und bei sehr schnellen Stellen. Wir sagen nicht zu, dass ein bestimmtes Stück vollständig oder fehlerfrei erkannt wird. Dasselbe gilt für das Mithören beim Üben. Die gezeigten Hände und Fingersätze sind Vorschläge.

2.3 Die App ersetzt keinen Unterricht.

2.4 Die Bibliothek fasst höchstens 150 Stücke, davon höchstens 30 mit gespeichertem Video. Kommt mehr dazu, entfernt die App das jeweils älteste und sagt dir das. Diese Grenzen gelten auch mit Premium.

2.5 Du brauchst ein Gerät mit Android 8 oder neuer oder einen aktuellen Browser, genug freien Speicher und für den ersten Start und für Updates eine Internetverbindung. Danach läuft die App auch ohne Internet. Auf älteren oder schwachen Geräten kann sie langsam sein.

2.6 Alles, was du in der App anlegst, liegt nur auf deinem Gerät. Es gibt kein Konto und keine Sicherung bei uns. Sichere deine Stücke mit „Lieder sichern“. Videos sind in dieser Sicherung nicht enthalten.

## 3. Kostenlos und Premium

3.1 Kostenlos nutzt du: die Sammlung, die Lektionen, alle Übungsarten und bis zu 2 eigene Videos in deiner Bibliothek.

3.2 Mit Premium kannst du weitere eigene Videos importieren, bis zu den Grenzen der Bibliothek aus Abschnitt 2.4.

3.3 Premium gibt es nur als Abo über Google Play in der Android-App.

## 4. Abo: Vertrag, Preis, Laufzeit

4.1 Der Vertrag über Premium kommt zustande, wenn du den Kauf im Fenster von Google Play bestätigst. Die Kaufbestätigung bekommst du per E-Mail von Google Play. Diese Bedingungen und die Widerrufsbelehrung findest du jederzeit unter {adresse} und in der App unter Einstellungen, Über die App.

4.2 Übergang: Kaufst du vor dem 1. März 2027, ist nach den Nutzungsbedingungen von Google Play die Google Commerce Limited dein Vertragspartner für den Kauf. Widerruf und Erstattung richtest du in diesem Fall an Google. Für die Nutzung der App gelten diese Bedingungen trotzdem.

4.3 Es gibt zwei Abos:

| Abo | Preis | Abrechnung | Gratis testen |
|---|---|---|---|
| Monatlich | 7,99 € im Monat | jeden Monat im Voraus | nein |
| Jährlich | 49,99 € im Jahr | jedes Jahr im Voraus | 7 Tage |

Die Preise enthalten die gesetzliche Umsatzsteuer. Es gilt der Preis, den Google Play dir vor dem Kauf anzeigt. In anderen Ländern zeigt Google Play den Preis in der Landeswährung.

4.4 Monatsabo: Es läuft auf unbestimmte Zeit und verlängert sich jeweils um einen Monat, bis du kündigst. Du kannst jederzeit zum Ende des bezahlten Monats kündigen.

4.5 Jahresabo: Die erste Laufzeit beträgt 12 Monate. Kündigst du nicht, läuft das Abo danach auf unbestimmte Zeit weiter und wird weiter einmal im Jahr im Voraus abgerechnet. Nach den ersten 12 Monaten kannst du jederzeit kündigen, auch mit sofortiger Wirkung. Den Teil des Jahrespreises, der auf die Zeit nach dem Ende entfällt, bekommst du zurück.

4.6 Gratis testen: Beim Jahresabo sind die ersten 7 Tage kostenlos, wenn du Premium zum ersten Mal abschließt und Google Play dir das Angebot anzeigt. Das gilt einmal je Google-Konto. Kündigst du innerhalb der 7 Tage, zahlst du nichts. Kündigst du nicht, wird nach den 7 Tagen der Jahrespreis abgebucht, und die 12 Monate beginnen.

4.7 Den Preis eines laufenden Abos erhöhen wir nur, wenn du vorher zustimmst. Google Play fragt dich dann. Stimmst du nicht zu, endet das Abo zum Ende des bezahlten Zeitraums.

4.8 Kann eine Zahlung nicht eingezogen werden, versucht Google Play es erneut. Bis die Zahlung klappt, kann Premium pausieren.

4.9 Das Abo hängt an deinem Google-Konto. Auf einem neuen Gerät mit demselben Konto stellst du es mit „Kauf wiederherstellen“ wieder her.

## 5. Was nach dem Ende des Abos gilt

Endet Premium, nutzt du die App kostenlos weiter. Deine Stücke bleiben auf deinem Gerät. Neue eigene Videos kannst du wieder importieren, sobald du weniger als 2 eigene Videos in der Bibliothek hast oder Premium wieder aktiv ist.

## 6. Kündigen

?online 6.1 Du kannst auf drei Wegen kündigen:

?online 1. In Google Play: Profilbild, Zahlungen und Abos, Abos, Klavier Trainer, Abo kündigen. In der App kommst du dorthin über Einstellungen, Über die App, Abo, „Verwalten oder kündigen“.
2. In der App: Einstellungen, Über die App, Abo, „Verträge hier kündigen“. Du bekommst sofort eine Bestätigung per E-Mail.
3. Mit einer Nachricht an {email} oder per Brief an die Anschrift oben. Nenn uns bitte die Bestellnummer aus der Kaufbestätigung von Google Play (sie beginnt mit GPA) oder die E-Mail-Adresse deines Google-Kontos, damit wir das Abo finden.

?!online 6.1 Du kannst auf zwei Wegen kündigen:

?!online 1. In Google Play: Profilbild, Zahlungen und Abos, Abos, Klavier Trainer, Abo kündigen. In der App kommst du dorthin über Einstellungen, Über die App, Abo, „Verwalten oder kündigen“.
2. Mit einer Nachricht an {email} oder per Brief an die Anschrift oben. Nenn uns bitte die Bestellnummer aus der Kaufbestätigung von Google Play (sie beginnt mit GPA) oder die E-Mail-Adresse deines Google-Kontos, damit wir das Abo finden.

6.2 Bis zum Ende des bezahlten Zeitraums behältst du Premium. Abschnitt 4.5 bleibt unberührt.

6.3 Dein Recht, aus wichtigem Grund fristlos zu kündigen, bleibt bestehen.

6.4 Wir können das Abo mit einer Frist von einem Monat zum Ende eines Abrechnungszeitraums kündigen, zum Beispiel wenn wir Premium einstellen. Im Voraus bezahlte Zeit, die du dann nicht mehr nutzen kannst, erstatten wir anteilig.

## 7. Widerrufsrecht

Als Verbraucher hast du ein Widerrufsrecht. Die Einzelheiten stehen in der Widerrufsbelehrung am Ende dieser Bedingungen.

## 8. Deine eigenen Videos und Aufnahmen

8.1 Importiere nur Videos und Tonaufnahmen, an denen du die nötigen Rechte hast oder die du nach dem Gesetz für dich privat nutzen darfst. Das können eigene Aufnahmen sein oder solche, deren Urheber dir die Nutzung erlaubt.

8.2 Die App lädt keine Videos von Videoplattformen oder aus sozialen Netzwerken herunter und umgeht keinen Kopierschutz. Sie arbeitet nur mit Dateien, die schon auf deinem Gerät liegen.

8.3 Die erkannten Noten eines fremden Stücks sind für dein eigenes Üben gedacht. Veröffentliche oder verkaufe sie nicht, wenn dir die Rechte am Stück fehlen. Das gilt auch für Lernvideos, die du in der App aufnimmst: Teile sie nur, wenn das Stück dir gehört oder gemeinfrei ist.

8.4 Wir sehen deine Dateien nicht und können nicht prüfen, was du importierst. Die Verantwortung dafür liegt bei dir. Verletzt du schuldhaft Rechte anderer und werden wir deshalb in Anspruch genommen, stellst du uns von diesen Ansprüchen frei.

8.5 An deinen Dateien und an dem, was du in der App anlegst, erhalten wir keine Rechte.

## 9. Nutzungsrecht an der App

9.1 Du darfst die App für eigene Zwecke nutzen. Du darfst sie nicht weiterverkaufen, vermieten oder als eigene ausgeben.

9.2 Die Stücke der Sammlung sind gemeinfrei, einige Notensätze stehen unter freien Lizenzen. Für fremde Bestandteile der App gelten deren Lizenzen. Sie stehen in der App unter Einstellungen, Über die App, „Nennungen und Lizenzen“.

## 10. Updates und Änderungen

10.1 Updates lädt die App automatisch. Solange dein Abo läuft, bekommst du die Aktualisierungen, die nötig sind, damit Premium vertragsgemäß bleibt, auch Sicherheitsupdates.

10.2 Wir entwickeln die App weiter. Funktionen können wir ändern, wenn es dafür einen triftigen Grund gibt, etwa neue Technik, Sicherheit, geänderte Regeln von Google Play oder geändertes Recht, und wenn dir dadurch keine zusätzlichen Kosten entstehen. Wir sagen dir in der App klar, was sich ändert.

10.3 Beeinträchtigt eine Änderung deine Nutzung von Premium mehr als nur unerheblich, sagen wir dir das rechtzeitig vorher. Du kannst das Abo dann innerhalb von 30 Tagen kostenlos beenden und bekommst im Voraus bezahlte Zeit anteilig zurück.

## 11. Wenn etwas nicht funktioniert

Hat die App einen Mangel, hast du die gesetzlichen Rechte. Schreib uns an {email} und beschreib, was nicht geht. Meist können wir den Fehler mit einem Update beheben.

## 12. Haftung

12.1 Wir haften unbeschränkt bei Vorsatz und grober Fahrlässigkeit, bei Verletzung von Leben, Körper oder Gesundheit, nach dem Produkthaftungsgesetz und soweit wir eine Garantie übernommen haben.

12.2 Bei leichter Fahrlässigkeit haften wir nur, wenn wir eine wesentliche Vertragspflicht verletzen. Das ist eine Pflicht, deren Erfüllung den Vertrag erst möglich macht und auf deren Einhaltung du dich verlassen darfst. In diesem Fall haften wir nur für den Schaden, mit dem bei einem solchen Vertrag typischerweise zu rechnen ist.

12.3 Im Übrigen ist unsere Haftung ausgeschlossen.

12.4 Deine Stücke liegen nur auf deinem Gerät. Für ihren Verlust haften wir nach den Abschnitten 12.1 bis 12.3 und nur, soweit er auch dann eingetreten wäre, wenn du deine Stücke regelmäßig mit „Lieder sichern“ gesichert hättest.

## 13. Jugendliche

Die App richtet sich an Menschen ab 13 Jahren. Bist du noch nicht 18, brauchst du für ein Abo die Zustimmung deiner Eltern.

## 14. Änderungen dieser Bedingungen

Für ein laufendes Abo ändern wir diese Bedingungen nur, wenn du zustimmst, wenn geändertes Recht oder geänderte Regeln von Google Play es verlangen, oder wenn die Änderung dich nicht schlechter stellt. Über jede Änderung informieren wir dich vorher in der App.

## 15. Streitbeilegung

Wir sind nicht bereit und nicht verpflichtet, an Streitbeilegungsverfahren vor einer Verbraucherschlichtungsstelle teilzunehmen. Schreib uns lieber direkt, wir suchen eine Lösung.

## 16. Recht und Sprache

16.1 Es gilt deutsches Recht. Wohnst du als Verbraucher in einem anderen Land der Europäischen Union, behältst du den Schutz der zwingenden Vorschriften deines Wohnsitzlandes.

16.2 Diese Bedingungen gibt es auf Deutsch und Englisch. Weichen die Fassungen voneinander ab, gilt die deutsche.

16.3 Den Vertragstext speichern wir nicht für dich. Du kannst diese Seite speichern oder drucken.

# Widerrufsbelehrung

## Widerrufsrecht

Sie haben das Recht, binnen vierzehn Tagen ohne Angabe von Gründen diesen Vertrag zu widerrufen.

Die Widerrufsfrist beträgt vierzehn Tage ab dem Tag des Vertragsabschlusses.

?online Um Ihr Widerrufsrecht auszuüben, müssen Sie uns ({name}, {anschrift}, Telefon: {telefon}, E-Mail: {email}) mittels einer eindeutigen Erklärung (z. B. ein mit der Post versandter Brief oder eine E-Mail) über Ihren Entschluss, diesen Vertrag zu widerrufen, informieren. Sie können dafür das beigefügte Muster-Widerrufsformular verwenden, das jedoch nicht vorgeschrieben ist. Sie können Ihr Widerrufsrecht auch online unter {adresse} und in der App unter Einstellungen, Über die App, „Vertrag widerrufen“ ausüben. Wenn Sie diese Online-Funktion nutzen, übermitteln wir Ihnen auf einem dauerhaften Datenträger (z. B. durch eine E-Mail) unverzüglich eine Eingangsbestätigung mit Informationen zum Inhalt der Widerrufserklärung sowie dem Datum und der Uhrzeit ihres Eingangs.

?!online Um Ihr Widerrufsrecht auszuüben, müssen Sie uns ({name}, {anschrift}, Telefon: {telefon}, E-Mail: {email}) mittels einer eindeutigen Erklärung (z. B. ein mit der Post versandter Brief oder eine E-Mail) über Ihren Entschluss, diesen Vertrag zu widerrufen, informieren. Sie können dafür das beigefügte Muster-Widerrufsformular verwenden, das jedoch nicht vorgeschrieben ist.

Zur Wahrung der Widerrufsfrist reicht es aus, dass Sie die Mitteilung über die Ausübung des Widerrufsrechts vor Ablauf der Widerrufsfrist absenden.

## Folgen des Widerrufs

Wenn Sie diesen Vertrag widerrufen, haben wir Ihnen alle Zahlungen, die wir von Ihnen erhalten haben, einschließlich der Lieferkosten (mit Ausnahme der zusätzlichen Kosten, die sich daraus ergeben, dass Sie eine andere Art der Lieferung als die von uns angebotene, günstigste Standardlieferung gewählt haben), unverzüglich und spätestens binnen vierzehn Tagen ab dem Tag zurückzuzahlen, an dem die Mitteilung über Ihren Widerruf dieses Vertrags bei uns eingegangen ist. Für diese Rückzahlung verwenden wir dasselbe Zahlungsmittel, das Sie bei der ursprünglichen Transaktion eingesetzt haben, es sei denn, mit Ihnen wurde ausdrücklich etwas anderes vereinbart; in keinem Fall werden Ihnen wegen dieser Rückzahlung Entgelte berechnet.

## Was das für dich heißt

1. Die 14 Tage beginnen an dem Tag, an dem du das Abo abschließt. Beim Jahresabo ist das der erste der 7 Gratis-Tage.
2. Wir berufen uns nicht darauf, dass dein Widerrufsrecht vorzeitig endet. Du kannst innerhalb der 14 Tage auch dann widerrufen, wenn du Premium schon genutzt hast, und bekommst den vollen Betrag zurück.
3. Nach den 14 Tagen kannst du nicht mehr widerrufen, aber kündigen (Abschnitt 6).

# Muster-Widerrufsformular

(Wenn Sie den Vertrag widerrufen wollen, dann füllen Sie bitte dieses Formular aus und senden Sie es zurück.)

An {name}, {anschrift}, E-Mail: {email}:

Hiermit widerrufe(n) ich/wir (*) den von mir/uns (*) abgeschlossenen Vertrag über den Kauf der folgenden Waren (*)/die Erbringung der folgenden Dienstleistung (*)

Bestellt am (*)/erhalten am (*)

Name des/der Verbraucher(s)

Anschrift des/der Verbraucher(s)

Unterschrift des/der Verbraucher(s) (nur bei Mitteilung auf Papier)

Datum

(*) Unzutreffendes streichen.

Hilfe zum Ausfüllen: Als Leistung trägst du „Klavier Trainer Premium“ ein und dazu die Bestellnummer aus der Kaufbestätigung von Google Play.
` },
  impressum: { titel: 'Impressum', text: `
Angaben nach § 5 Digitale-Dienste-Gesetz

{name}
{anschrift}
Deutschland

**Kontakt**
E-Mail: {email}
Telefon: {telefon}

?steuer **Umsatzsteuer**

?ustid Umsatzsteuer-Identifikationsnummer nach § 27a Umsatzsteuergesetz: {ustid}

?wid Wirtschafts-Identifikationsnummer nach § 139c Abgabenordnung: {wid}

**Verbraucherstreitbeilegung**
Wir sind nicht bereit und nicht verpflichtet, an Streitbeilegungsverfahren vor einer Verbraucherschlichtungsstelle teilzunehmen.
` },
  lizenzen: { titel: 'Nennungen und Lizenzen', text: `
## Klavierklang

Salamander Grand Piano V3 von Alexander Holm, Lizenz [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/deed.de). Für die App gekürzt, als MP3 umgewandelt und in der Tonhöhe umgerechnet.

## Stücke der Sammlung

Alle Kompositionen sind gemeinfrei, ihre Komponisten sind seit mehr als 70 Jahren tot. Die einfachen Lieder sind für die App selbst gesetzt. Die langen Stücke stammen aus freien Notensätzen des [Mutopia-Projekts](https://www.mutopiaproject.org), für die App bearbeitet und in drei Stufen gesetzt. „Air“ von Bach und das Trinklied von Verdi sind Fassungen für Klavier. Die meisten dieser Notensätze sind gemeinfrei. Fünf verlangen eine Namensnennung:

- Satie, Gnossienne Nr. 1: Satz Knute Snortum, [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.de)
- Chopin, Nocturne Es-Dur: Satz Renato Biolcati Rinaldi, [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/deed.de)
- Beethoven, Mondscheinsonate, 1. Satz: Satz Stewart Holmes, [CC BY-SA 2.5](https://creativecommons.org/licenses/by-sa/2.5/deed.de)
- Rachmaninow, Prélude cis-Moll: Satz Petro Kostandy, [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.de)
- Liszt, Consolation Nr. 3: Satz Ryan Prince, [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/deed.de)

Die bearbeiteten Fassungen dieser fünf Notensätze stehen unter derselben Lizenz wie ihre Vorlage.

## Tonerkennung beim Import

Onsets and Frames von Google Magenta (Copyright The Magenta Authors) und Basic Pitch von Spotify (Copyright 2022 Spotify AB), gerechnet mit TensorFlow.js (Copyright Google LLC). Alle Apache License 2.0. Für die App bearbeitet: Gewichte auf 8 Bit gerundet und neu verpackt, Rechenweg neu geschrieben. Onsets and Frames wurde von Google mit dem Datensatz MAESTRO gelernt, Basic Pitch von Spotify unter anderem mit MAESTRO, GuitarSet, Slakh, MedleyDB und iKala.

## Mithören beim Üben

Eigene Hör-KI, gelernt mit einzelnen Klaviertönen aus Salamander Grand Piano (Alexander Holm, CC BY 3.0), den University of Iowa Musical Instrument Samples (Lawrence Fritts) und dem Splendid Grand Piano (Akai, gemeinfrei), dazu selbst erzeugte Keyboard-Klänge.

## Bühne und Hände

three.js (Copyright 2010 bis 2026 three.js authors, MIT). Handmodell „generic-hand“ aus den WebXR Input Profiles (Copyright 2019 Amazon, MIT). Gemalte Bühnen- und Handbilder sind mit KI-Bilderzeugung entstanden und für die App bearbeitet.

## Schriften

Outfit, Cormorant Garamond, Playfair Display, Bodoni Moda und Schibsted Grotesk, alle SIL Open Font License 1.1.

## Lizenztexte im Wortlaut

{lizenztexte}
` }
});
