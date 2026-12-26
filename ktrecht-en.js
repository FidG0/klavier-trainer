/* Klavier Trainer: Rechtstexte, Englisch. Gezeigt von ktrecht.js, Angaben zum Anbieter aus ktanbieter.js.
   Herkunft: Startpaket Texte vom 26.12.2026 (Entwürfe, noch nicht von einem Fachmann gegengelesen).
   Schreibweise: # ## ### Überschriften, Leerzeile trennt Absätze, „1. “ und „- “ Listen, | Tabellen |, **fett**, [Text](https://…).
   {name} {anschrift} {email} {telefon} {adresse} {stand} {aufsicht} kommen aus ktanbieter.js.
   Ein Absatz, der mit ?wort beginnt, erscheint nur, wenn die Bedingung gilt (?!wort: nur wenn nicht):
   cloudflare, github (Webanbieter), speicherdauer, mailanbieter, ustid, wid, steuer (eine der beiden Nummern),
   online (kuendigenInApp: Kündigen und Widerrufen sind in der App gebaut).
   Abschnitte der Form „## 7. Titel“ werden beim Zeigen durchgezählt, damit ein ausgeblendeter Abschnitt keine Lücke lässt. */
KTRecht.text('en', {
  nochNicht: 'This page has not been published yet.',
  wortlaut: 'Full licence texts', laedt: 'Loading …', ohneNetz: 'The app needs to be online for a moment to load this.',
  dateien: [['Apache 2.0', 'LIZENZ-Apache-2.0'], ['Piano model', 'LIZENZ-KlavierKI'], ['Listening model', 'LIZENZ-HoerKI'], ['Piano sound', 'piano/LIZENZ'], ['Engravings', 'beispiel/LIZENZEN'], ['three.js', 'LIZENZ-three'], ['Hand model', 'LIZENZ-Handmodell'], ['Outfit', 'LIZENZ-Outfit'], ['Cormorant', 'LIZENZ-Cormorant'], ['Playfair', 'LIZENZ-Schrift-Playfair'], ['Bodoni', 'LIZENZ-Schrift-Bodoni'], ['Schibsted', 'LIZENZ-Schrift-Schibsted']],
  datenschutz: { titel: 'Privacy Policy', text: `
Klavier Trainer, app and website at {adresse}

Last updated: {stand}

## 1. The short version

Klavier Trainer runs on your device. Your videos, your microphone and your practice history are processed there and nowhere else. There is no account, no advertising, no tracking of what you do, and no fonts or scripts loaded from other companies' servers.

Data leaves your device only when:

1. the app is loaded or updated. As with any website, the web host then sees your IP address;
2. you buy a subscription through Google Play. Google then handles the payment;
3. you write to us, or cancel or withdraw through us;
4. you choose to share something from the app, such as a recording.

## 2. Who is responsible

{name}
{anschrift}
Email: {email}
Phone: {telefon}

We have not appointed a data protection officer because we are not required to.

## 3. What happens only on your device

Everything in this section stays on your device. It never reaches us. We cannot see it, analyse it or delete it for you.

### 3.1 Videos and audio files

When you pick a video or an audio file, the app reads it on your device and works out which notes are played. The recognition models are downloaded as files together with the app and run on your device. No sound and no picture is sent to us or to any service.

So that you can keep practising later, the app stores a copy of the file and the detected notes in its own storage on your device. The library holds up to 150 pieces and 30 stored videos. Beyond that, the app removes the oldest one and tells you.

### 3.2 Microphone

The app needs the microphone only for the practice modes "Wait" and "Play along". Your device asks for permission first. The app analyses the sound in memory to tell which key you are playing. The sound is not saved and not sent anywhere. "Watch" works without the microphone.

You can withdraw the permission at any time in your device or browser settings.

### 3.3 Digital piano by cable (MIDI)

If you connect a digital piano, the app reads the keys you press (pitch, velocity, timing) and the name of the instrument. This also stays on your device.

### 3.4 What the app stores

On your device the app stores:

1. your pieces with their notes and cover image,
2. stars, practice time and progress,
3. your settings,
4. whether a subscription is active (for up to 7 days, so you can practise offline),
5. the app's own files, so it works without an internet connection.

It uses browser or app storage for this (local storage, IndexedDB, cache). It sets no cookies. This access to your device is strictly necessary to provide the service you asked for (section 25(2) no. 2 of the German TDDDG), so no consent banner is needed.

To delete this data: remove single pieces in the app under "My pieces", or clear everything in Android settings under Apps, Klavier Trainer, Storage, or through your browser's site data. Uninstalling the app removes everything.

### 3.5 Backup file

"Back up songs" writes notes, stars and practice time to a file. Videos are not included. The file is created on your device. You decide where it is kept and who gets it.

### 3.6 Recordings and sharing

The app can turn a piece into a tutorial video (the on-screen view with the app's own piano sound, not your microphone). The file is created on your device. Only when you tap "Share" and pick another app does it go there. What that app does with it is up to its provider.

### 3.7 Microphone test in the developer area

A hidden troubleshooting area contains a microphone test. Only if you start it yourself does the app keep up to 90 seconds of sound and its recognition results. The recording leaves your device only if you share it, for example to show us a problem.

### 3.8 Android backup

The Android app does not take part in backup to your Google Account. If you move to a new phone and transfer your data directly from device to device, Android may carry the app's data over. You control this while setting up the new device. We have no access to it.

## 4. What is transferred when the app loads

The app is a web application. The Android app also loads its files from {adresse}. For every request, the web host processes the technical data needed to deliver a page: your IP address, date and time, the file requested, the amount of data sent, and details of your browser and operating system.

Purpose: delivering the app, stability, and protection against attacks.
Legal basis: Article 6(1)(f) GDPR. Our legitimate interest is a secure and stable service.
We do not analyse these logs ourselves and build no profiles from them.

?cloudflare The web host is Cloudflare, Inc., 101 Townsend St, San Francisco, CA 94107, USA. Cloudflare acts as our processor under a data processing agreement. Cloudflare also processes data in the United States and is certified under the EU-U.S. Data Privacy Framework. Should that certification lapse, standard contractual clauses apply. Cloudflare's privacy policy: https://www.cloudflare.com/privacypolicy/

?github The web host is GitHub, Inc., 88 Colin P Kelly Jr St, San Francisco, CA 94107, USA. GitHub logs and stores the IP address of every visit to such a site for security purposes. GitHub also processes data in the United States. GitHub's privacy statement: https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement

The web host sets its own retention period for these logs.

?speicherdauer {speicherdauer}

## 5. Subscription through Google Play

You buy and pay for "Klavier Trainer Premium" through Google Play's billing system. According to its terms, Google Play is provided by Google Commerce Limited, 70 Sir John Rogerson's Quay, Dublin 2, D02 R296, Ireland. We do not receive your payment details, such as card or bank account numbers. Google's own privacy policy applies to its processing: https://policies.google.com/privacy

On your device, the app asks Google Play whether a subscription is active. The purchase token stays on the device.

In the Google Play management console we see, for each purchase: order number, product, date, amount, country and order status. If you contact us about an order, we can look it up by the order number or the email address of your Google Account.

Purpose: performing the contract, handling refunds, cancellations and withdrawals, bookkeeping and tax.
Legal basis: Article 6(1)(b) GDPR (contract) and Article 6(1)(c) GDPR (statutory retention duties).

## 6. When you contact us

If you email or call us, we process what you tell us (for example your name, email address and message) in order to reply.

Legal basis: Article 6(1)(b) GDPR where it concerns your contract, otherwise Article 6(1)(f) GDPR. Our legitimate interest is answering enquiries.

Our mailbox is run by an email provider that stores messages on our behalf.

?mailanbieter Our email provider is {mailanbieter}.

?online ## 7. Cancelling and withdrawing inside the app

?online Under Settings, About the app, you will find "Cancel contracts here" and "Withdraw from contract". If you use one of them, the app sends us what you enter there: your name, the contract or order number, for a cancellation its type and effective date, and an email address for the confirmation. You receive a confirmation with date and time straight away.

?online Purpose: receiving, confirming and carrying out your declaration.
Legal basis: Article 6(1)(b) and (c) GDPR (sections 312k and 356a of the German Civil Code).

## 8. What we do not do

1. No advertising and no ad networks.
2. No counters, no usage statistics, no crash reports sent to us.
3. No selling or passing on of your data to third parties for their own purposes.
4. No automated decisions about you and no profiling.

## 9. Recipients

Your data is received only by: the web host (section 4), Google for purchase and billing (section 5), our email provider (section 6) and, where the law requires it, the tax office or a tax adviser. Where data reaches the United States, this relies on the European Commission's adequacy decision for the EU-U.S. Data Privacy Framework or on standard contractual clauses.

## 10. How long we keep data

1. Data on your device: until you delete it.
2. Web host logs: for the host's own retention period (section 4).
3. Emails: until your matter is settled. After that we delete them unless the law requires us to keep them.
4. Order and billing data, cancellations and withdrawals: for as long as German tax law requires (section 147 of the Fiscal Code, six to ten years depending on the record).

## 11. Your rights

You have the right to

1. access your data (Article 15 GDPR),
2. have it corrected (Article 16 GDPR),
3. have it erased (Article 17 GDPR),
4. restrict its processing (Article 18 GDPR),
5. receive it in a portable format (Article 20 GDPR),
6. **object (Article 21 GDPR): where we process data on the basis of a legitimate interest (sections 4 and 6), you may object at any time on grounds relating to your particular situation.**

To use these rights, write to {email}. Please note that we do not hold anything that exists only on your device (section 3). We cannot give you a copy of it. It is in your hands.

You do not have to give us any data to use the app. A subscription requires the details Google Play asks for at checkout.

## 12. Complaints

You may lodge a complaint with a data protection supervisory authority (Article 77 GDPR), for example where you live. The authority responsible for us is:

{aufsicht}

## 13. Children and teenagers

The app is intended for people aged 13 and over. It does not ask for your age and collects no data about you, whatever your age. If you are under 18, you need your parents' permission to take out a subscription. Google's own rules apply to Google Accounts for children and teenagers.

## 14. Security

The app is delivered over an encrypted connection (HTTPS) only. Your pieces and videos sit in the app's protected storage on your device. Lock your device, and keep your backup file somewhere only you can reach.

## 15. Changes and language

If the app changes in a way that affects which data is processed, we will update this policy first. The version linked in the app applies. This policy is available in German and English. If they differ, the German version prevails.
` },
  nutzung: { titel: 'Terms of Use', text: `
Klavier Trainer, app and website at {adresse}

Last updated: {stand}

## 1. Provider and scope

The provider of the app and your contracting party is:

{name}
{anschrift}
Email: {email}
Phone: {telefon}

These terms apply when you use Klavier Trainer, free of charge or with the "Klavier Trainer Premium" subscription. They are written for consumers.

## 2. What the app does and does not do

2.1 Klavier Trainer is a piano learning app. You pick a piano video or audio file of your own, the app works out the notes on your device and shows them as falling notes with keys and hands. It also includes a collection of public domain pieces and five lessons for beginners. While you practise, the app listens through the microphone or reads a digital piano connected by cable.

2.2 Note recognition is an automatic estimate. It can miss notes, misplace them or add notes that are not there, especially with singing, other instruments, reverb, quiet or noisy recordings and very fast passages. We do not promise that any particular piece will be recognised completely or without errors. The same applies to listening while you practise. The hands and fingerings shown are suggestions.

2.3 The app is not a substitute for lessons with a teacher.

2.4 The library holds up to 150 pieces, of which up to 30 with a stored video. Beyond that, the app removes the oldest one and tells you. These limits also apply with Premium.

2.5 You need a device running Android 8 or later, or a current browser, enough free storage, and an internet connection for the first start and for updates. After that the app works offline. It may run slowly on older or low-powered devices.

2.6 Everything you create in the app is stored on your device only. There is no account and no backup on our side. Use "Back up songs" to save your pieces. Videos are not part of that backup.

## 3. Free use and Premium

3.1 Free of charge you get: the collection, the lessons, all practice modes and up to 2 of your own videos in your library.

3.2 With Premium you can import more of your own videos, up to the library limits in section 2.4.

3.3 Premium is available only as a subscription through Google Play in the Android app.

## 4. Subscription: contract, price, term

4.1 The contract for Premium is concluded when you confirm the purchase in the Google Play window. Google Play sends you the purchase confirmation by email. You can find these terms and the withdrawal notice at any time at {adresse} and in the app under Settings, About the app.

4.2 Transition: if you buy before 1 March 2027, the Google Play Terms of Service make Google Commerce Limited your contracting party for the purchase. In that case you address withdrawal and refund requests to Google. These terms still apply to your use of the app.

4.3 There are two plans:

| Plan | Price | Billing | Free trial |
|---|---|---|---|
| Monthly | €7.99 per month | every month in advance | no |
| Annual | €49.99 per year | every year in advance | 7 days |

Prices include statutory VAT. The price Google Play shows you before purchase applies. In other countries Google Play shows the price in local currency.

4.4 Monthly plan: it runs for an indefinite period and renews month by month until you cancel. You can cancel at any time with effect from the end of the month you have paid for.

4.5 Annual plan: the initial term is 12 months. If you do not cancel, the subscription then continues for an indefinite period and is still billed once a year in advance. After the first 12 months you can cancel at any time, including with immediate effect. We refund the part of the annual price that covers the time after the end.

4.6 Free trial: on the annual plan the first 7 days are free if you are subscribing to Premium for the first time and Google Play shows you the offer. This applies once per Google Account. If you cancel within the 7 days, you pay nothing. If you do not cancel, the annual price is charged after the 7 days and the 12 months begin.

4.7 We raise the price of a running subscription only if you agree beforehand. Google Play will ask you. If you do not agree, the subscription ends at the end of the period you have paid for.

4.8 If a payment fails, Google Play will try again. Premium may be paused until the payment goes through.

4.9 The subscription is tied to your Google Account. On a new device with the same account, use "Restore purchase".

## 5. After the subscription ends

When Premium ends, you keep using the app free of charge. Your pieces stay on your device. You can import new videos of your own again once you have fewer than 2 in your library or Premium is active again.

## 6. Cancelling

?online 6.1 You can cancel in three ways:

?online 1. In Google Play: profile picture, Payments and subscriptions, Subscriptions, Klavier Trainer, Cancel subscription. In the app you get there through Settings, About the app, Subscription, "Manage or cancel".
2. In the app: Settings, About the app, Subscription, "Cancel contracts here". You receive an email confirmation straight away.
3. By a message to {email} or by letter to the address above. Please give us the order number from your Google Play receipt (it starts with GPA) or the email address of your Google Account so we can find the subscription.

?!online 6.1 You can cancel in two ways:

?!online 1. In Google Play: profile picture, Payments and subscriptions, Subscriptions, Klavier Trainer, Cancel subscription. In the app you get there through Settings, About the app, Subscription, "Manage or cancel".
2. By a message to {email} or by letter to the address above. Please give us the order number from your Google Play receipt (it starts with GPA) or the email address of your Google Account so we can find the subscription.

6.2 You keep Premium until the end of the period you have paid for. Section 4.5 is unaffected.

6.3 Your right to terminate without notice for good cause remains.

6.4 We may terminate the subscription with one month's notice to the end of a billing period, for example if we discontinue Premium. We refund any prepaid time you can no longer use, pro rata.

## 7. Right of withdrawal

As a consumer you have a right of withdrawal. The details are in the withdrawal notice at the end of these terms.

## 8. Your own videos and recordings

8.1 Only import videos and audio files that you hold the necessary rights to, or that the law allows you to use privately. These may be your own recordings or ones whose creator has allowed you to use them.

8.2 The app does not download videos from video platforms or social networks and does not circumvent copy protection. It only works with files already on your device.

8.3 The notes detected from someone else's piece are for your own practice. Do not publish or sell them if you do not hold the rights to the piece. The same goes for tutorial videos you record in the app: share them only if the piece is yours or in the public domain.

8.4 We cannot see your files and cannot check what you import. You are responsible for it. If you culpably infringe someone else's rights and a claim is made against us as a result, you will indemnify us against that claim.

8.5 We acquire no rights in your files or in anything you create in the app.

## 9. Licence to use the app

9.1 You may use the app for your own purposes. You may not resell it, rent it out or pass it off as your own.

9.2 The pieces in the collection are in the public domain. Some of the engravings are under free licences. Third-party components of the app are subject to their own licences, listed in the app under Settings, About the app, "Credits and licences".

## 10. Updates and changes

10.1 The app updates itself automatically. While your subscription runs, you receive the updates needed to keep Premium in conformity with the contract, including security updates.

10.2 We keep developing the app. We may change features where there is a valid reason, such as new technology, security, changed Google Play rules or changed law, and where this causes you no additional cost. We will tell you clearly in the app what is changing.

10.3 If a change impairs your use of Premium more than insignificantly, we will tell you in good time beforehand. You may then end the subscription free of charge within 30 days and receive a pro rata refund of prepaid time.

## 11. If something does not work

If the app is defective, you have your statutory rights. Write to {email} and describe what is wrong. We can usually fix it with an update.

## 12. Liability

12.1 Our liability is unlimited for intent and gross negligence, for injury to life, body or health, under the German Product Liability Act, and where we have given a guarantee.

12.2 For slight negligence we are liable only if we breach an essential contractual obligation, meaning one that makes performance of the contract possible in the first place and on which you may rely. In that case we are liable only for the damage that is typical and foreseeable for a contract of this kind.

12.3 Otherwise our liability is excluded.

12.4 Your pieces are stored on your device only. We are liable for their loss in line with sections 12.1 to 12.3 and only to the extent that the loss would also have occurred had you backed up your pieces regularly with "Back up songs".

## 13. Young people

The app is intended for people aged 13 and over. If you are under 18, you need your parents' permission to take out a subscription.

## 14. Changes to these terms

For a running subscription we change these terms only if you agree, if changed law or changed Google Play rules require it, or if the change does not put you in a worse position. We will tell you about any change in the app beforehand.

## 15. Dispute resolution

We are neither willing nor obliged to take part in dispute resolution proceedings before a consumer arbitration board. Please write to us directly and we will look for a solution.

## 16. Law and language

16.1 German law applies. If you are a consumer living in another country of the European Union, you keep the protection of the mandatory provisions of the country where you live.

16.2 These terms exist in German and English. If the versions differ, the German version prevails.

16.3 We do not store the contract text for you. You can save or print this page.

# Withdrawal notice

## Right of withdrawal

You have the right to withdraw from this contract within 14 days without giving any reason.

The withdrawal period will expire after 14 days from the day of the conclusion of the contract.

?online To exercise the right of withdrawal, you must inform us ({name}, {anschrift}, phone: {telefon}, email: {email}) of your decision to withdraw from this contract by an unequivocal statement (e.g. a letter sent by post or an email). You may use the attached model withdrawal form, but it is not obligatory. You can also exercise your right of withdrawal online at {adresse} and in the app under Settings, About the app, "Withdraw from contract". If you use this online function, we will send you without delay, on a durable medium (e.g. by email), an acknowledgement of receipt stating the content of your withdrawal and the date and time it was received.

?!online To exercise the right of withdrawal, you must inform us ({name}, {anschrift}, phone: {telefon}, email: {email}) of your decision to withdraw from this contract by an unequivocal statement (e.g. a letter sent by post or an email). You may use the attached model withdrawal form, but it is not obligatory.

To meet the withdrawal deadline, it is sufficient for you to send your communication concerning your exercise of the right of withdrawal before the withdrawal period has expired.

## Effects of withdrawal

If you withdraw from this contract, we shall reimburse to you all payments received from you, including the costs of delivery (with the exception of the supplementary costs resulting from your choice of a type of delivery other than the least expensive type of standard delivery offered by us), without undue delay and in any event not later than 14 days from the day on which we are informed about your decision to withdraw from this contract. We will carry out such reimbursement using the same means of payment as you used for the initial transaction, unless you have expressly agreed otherwise; in any event, you will not incur any fees as a result of such reimbursement.

## What this means for you

1. The 14 days start on the day you take out the subscription. On the annual plan that is the first of the 7 free days.
2. We do not rely on your right of withdrawal ending early. You can withdraw within the 14 days even if you have already used Premium, and you get the full amount back.
3. After the 14 days you can no longer withdraw, but you can cancel (section 6).

# Model withdrawal form

(Complete and return this form only if you wish to withdraw from the contract.)

To {name}, {anschrift}, email: {email}:

I/We (*) hereby give notice that I/We (*) withdraw from my/our (*) contract of sale of the following goods (*)/for the provision of the following service (*)

Ordered on (*)/received on (*)

Name of consumer(s)

Address of consumer(s)

Signature of consumer(s) (only if this form is notified on paper)

Date

(*) Delete as appropriate.

Help with filling it in: as the service, write "Klavier Trainer Premium" and add the order number from your Google Play receipt.
` },
  impressum: { titel: 'Legal Notice', text: `
Information required by section 5 of the German Digital Services Act (DDG)

{name}
{anschrift}
Germany

**Contact**
Email: {email}
Phone: {telefon}

?steuer **VAT**

?ustid VAT identification number under section 27a of the German VAT Act: {ustid}

?wid Business identification number under section 139c of the German Fiscal Code: {wid}

**Consumer dispute resolution**
We are neither willing nor obliged to take part in dispute resolution proceedings before a consumer arbitration board.
` },
  lizenzen: { titel: 'Credits and Licences', text: `
## Piano sound

Salamander Grand Piano V3 by Alexander Holm, licensed under [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/). Shortened, converted to MP3 and pitch-shifted for this app.

## Pieces in the collection

All compositions are in the public domain. Their composers died more than 70 years ago. The simple songs were set for this app. The longer pieces come from free engravings by the [Mutopia Project](https://www.mutopiaproject.org), edited for this app and arranged in three levels. Bach's "Air" and Verdi's drinking song are versions for piano. Most of these engravings are in the public domain. Five require attribution:

- Satie, Gnossienne No. 1: engraving by Knute Snortum, [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/)
- Chopin, Nocturne in E-flat major: engraving by Renato Biolcati Rinaldi, [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/)
- Beethoven, Moonlight Sonata, 1st movement: engraving by Stewart Holmes, [CC BY-SA 2.5](https://creativecommons.org/licenses/by-sa/2.5/)
- Rachmaninoff, Prelude in C-sharp minor: engraving by Petro Kostandy, [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/)
- Liszt, Consolation No. 3: engraving by Ryan Prince, [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/)

The edited versions of these five engravings are available under the same licence as their source.

## Note recognition on import

Onsets and Frames by Google Magenta (Copyright The Magenta Authors) and Basic Pitch by Spotify (Copyright 2022 Spotify AB), running on TensorFlow.js (Copyright Google LLC). All under the Apache License 2.0. Modified for this app: weights rounded to 8 bits and repackaged, inference rewritten. Onsets and Frames was trained by Google on the MAESTRO dataset. Basic Pitch was trained by Spotify on MAESTRO, GuitarSet, Slakh, MedleyDB, iKala and other datasets.

## Listening while you practise

Our own listening model, trained on single piano notes from Salamander Grand Piano (Alexander Holm, CC BY 3.0), the University of Iowa Musical Instrument Samples (Lawrence Fritts) and the Splendid Grand Piano (Akai, public domain), plus keyboard sounds we generated ourselves.

## Stage and hands

three.js (Copyright 2010 to 2026 three.js authors, MIT). "generic-hand" model from the WebXR Input Profiles (Copyright 2019 Amazon, MIT). Painted stage and hand images were made with AI image generation and edited for this app.

## Fonts

Outfit, Cormorant Garamond, Playfair Display, Bodoni Moda and Schibsted Grotesk, all under the SIL Open Font License 1.1.

## Full licence texts

{lizenztexte}
` }
});
