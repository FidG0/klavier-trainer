/* Klavier Trainer: Angaben zum Anbieter. DIE EINE STELLE.
   Alles, was in Datenschutzerklärung, Nutzungsbedingungen, Widerrufsbelehrung und Impressum über den Anbieter steht, kommt von hier.

   Solange hier etwas fehlt, zeigt die App die Links zu Datenschutz, Nutzungsbedingungen und Impressum NICHT an,
   und die Seiten bleiben leer. Es erscheint nie ein Platzhalter. „Nennungen und Lizenzen“ braucht nichts von hier.

   ACHTUNG: Das Repo ist öffentlich. Was hier steht, kann jeder lesen. Die Wohnadresse gehört nie hierher.
   Erst eintragen, wenn die öffentliche Anschrift feststeht und die Texte gegengelesen sind. */
window.KT_ANBIETER = {
  name: '',            /* Vor- und Nachname wie im Ausweis */
  anschrift: [],       /* Zeilen der öffentlichen Anschrift, zum Beispiel ['c/o Beispiel', 'Straße 1', '12345 Ort'] */
  email: '',           /* E-Mail-Adresse nur für die App */
  telefon: '',         /* Telefonnummer, die öffentlich sein darf */
  adresse: '',         /* Adresse der App mit https://, zum Beispiel 'https://beispiel.de/' (dieselbe wie ktAdresse in android/gradle.properties) */
  stand: '',           /* Tag, an dem die Texte veröffentlicht werden, als Jahr-Monat-Tag, zum Beispiel '2027-03-01' */
  aufsicht: [],        /* Datenschutz-Aufsichtsbehörde deines Bundeslandes: Name, Anschrift, Internetadresse, je eine Zeile */
  webanbieter: '',     /* wer die App ausliefert: 'cloudflare' oder 'github' */

  /* freiwillig, die Seiten erscheinen auch ohne */
  speicherdauer: '',   /* ganzer Satz, wie lange der Webanbieter Protokolle aufbewahrt. Leer lassen, wenn er es nicht nennt */
  mailanbieter: '',    /* E-Mail-Anbieter mit Sitz, zum Beispiel 'Beispielpost GmbH, Berlin' */
  ustid: '',           /* Umsatzsteuer-Identifikationsnummer, nur wenn vorhanden */
  wid: '',             /* Wirtschafts-Identifikationsnummer, nur wenn vorhanden */

  /* Erst auf true stellen, wenn „Verträge hier kündigen“ und „Vertrag widerrufen“ in der App gebaut sind.
     Dann nennen Nutzungsbedingungen, Widerrufsbelehrung und Datenschutzerklärung diese Wege. */
  kuendigenInApp: false
};
