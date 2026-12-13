# Spec-Abgleich – M2Chat Prototyp (Teil C)

**Stand:** 13.12.2026 (aktualisiert nach Rückkopplungs-Change)  
**Prüfung und Dokumentation:** Omar  
**Grundlage:** `openspec/specs/` auf `main`; implementierter Angular-Prototyp unter `project/`  
**Testumgebung:** lokaler Browser, Demo-Konten Anna und Ben, simuliertes Backend mit `localStorage`

## 1. Umfang und Bewertungsmethode

Für Teil C wurden die drei bedienbaren Kernfeatures **F-02 (Nachrichten senden, Basismerkmal)**, **F-12 (Chat-Nachricht als E-Mail weiterleiten, Begeisterungsmerkmal)** und **F-13 (E-Mail-Verläufe als Chat nutzen, Begeisterungsmerkmal)** ausgewählt. Die 19 ursprünglichen funktionalen Scenarios der zugehörigen Requirements sind in Abschnitt 2 aufgeführt. Die zwei am 13.12.2026 per Rückkopplungs-Change ergänzten Scenarios sind separat in Abschnitt 7 bewertet.

Weitere im Prototyp vorhandene Funktionen (insbesondere F-01, F-09 und F-11) sind in Abschnitt 4 ergänzend abgeglichen. Die drei nicht-funktionalen Prüfszenarien mit Bezug zu F-02 werden in Abschnitt 3 separat behandelt, weil kein Messnachweis vorliegt. Diese Zusatzbereiche werden **nicht** in die Ergebniszahl der 19 funktionalen Kern-Scenarios hineingerechnet. Nicht implementierte Features wie Gruppenanrufe, Mediendateien oder echte Ende-zu-Ende-Verschlüsselung werden **nicht** als fertig umgesetzt dargestellt.

**Bewertung:**

- **Ja:** Das beschriebene Verhalten wurde im Browser oder durch einen passenden erfolgreichen automatisierten Test nachvollzogen; die Anmerkung nennt bei Bedarf die Mock-Einschränkung.
- **Teilweise:** Ein Teil des geforderten Verhaltens fehlt oder ist bislang nur teilweise nachgewiesen; die Anmerkung unterscheidet diese Fälle.
- **Nein:** Das beschriebene Verhalten ist im untersuchten Prototyp nicht umgesetzt. **Nicht geprüft** bei ergänzenden Messszenarien bedeutet, dass es keine ausreichende Messung bzw. keinen dokumentierten Test gibt; das ist kein Nachweis eines Fehlverhaltens.

Die Bewertung beruht auf den manuellen Tests vom 11. und 12.12.2026, dem erfolgreichen Testlauf vom 12.12.2026 sowie einer Prüfung der vorhandenen Implementierung und Unit-Tests. **Codeprüfung ist als solche gekennzeichnet und kein ausgeführter manueller Funktionstest.** Das Fehlen eines gezielten End-to-End-Tests wird in den Anmerkungen offengelegt.

## 2. Kernfeatures für Teil C – vollständiger Scenario-Abgleich

### F-02 – Nachrichten senden (Basismerkmal)

| Requirement | Scenario | Erfüllt | Anmerkung |
|---|---|---|---|
| Chat-Nachricht senden | Ersten Einzelchat beginnen | Ja | Mit Anna Chat mit Ben erstellt; Nachricht wurde angezeigt und der Chat erschien in beiden Konten (Browser, 12.12.). |
| Chat-Nachricht senden | Chat-Nachricht empfangen | Ja | Nach Anmeldung als Ben war Annas Testnachricht im Chat sichtbar (Browser, 12.12.). |
| Chat-Nachricht senden | Senden ohne Internetverbindung | Ja | Bei der **simulierten** Einstellung „Offline“ blieb die Nachricht als „Nicht gesendet“ stehen (Browser). Kein echter Netzwerkausfall wurde simuliert. |
| Chat-Nachricht senden | Automatisches Senden nach Wiederherstellung der Verbindung | Ja | Nach Umschalten des simulierten Verbindungszustands auf „Online“ änderte sich der Status automatisch zu „Gesendet“ (Browser). |
| Chat-Nachricht senden | Erfolgreich versendete Nachricht anzeigen | Ja | Status „Gesendet“ mit Haken wurde angezeigt (Browser). |
| Chat-Nachricht senden | Nicht versendete Nachricht anzeigen | Ja | Status „Nicht gesendet“ mit Rufzeichen wurde angezeigt (Browser). |

### F-12 – Chat-Nachrichten als E-Mail weiterleiten (Begeisterungsmerkmal)

| Requirement | Scenario | Erfüllt | Anmerkung |
|---|---|---|---|
| Weiterleitung als E-Mail | Chat-Nachricht weiterleiten | Ja | Ein Klick auf „Als E-Mail weiterleiten“ öffnete den Entwurf mit dem Text der Chat-Nachricht; die Weiterleitung wurde im MockBackend erzeugt (Browser). |
| Weiterleitung als E-Mail | E-Mail-Anhang überschreitet maximale Dateigröße | Nein | Im Weiterleitungsformular gibt es keine Auswahl eines Dateianhangs und keine entsprechende Größenprüfung. Dieses Scenario ist im Prototyp nicht umgesetzt. |
| Weiterleitung als E-Mail | Weiterleitung ohne verbundenes E-Mail-Konto | Teilweise | Bei Ben öffnete sich der Entwurf zunächst trotzdem. Erst beim Klick auf „Weiterleiten“ wurde die Aktion verhindert und der Hinweis zum Verbinden eines Kontos gezeigt. Laut Spec darf sich kein Entwurf öffnen (Browser, 12.12.). |
| Weiterleitung als E-Mail | Empfänger ohne verknüpftes E-Mail-Konto | Teilweise | Die Eingabe einer Empfängeradresse ist im Formular möglich. Ein ausdrücklicher Hinweis, dass für den Empfänger keine Adresse verfügbar ist, wird beim Öffnen nicht angezeigt (Oberfläche/Code geprüft). |

### F-13 – E-Mail-Verläufe als Chat nutzen (Begeisterungsmerkmal)

| Requirement | Scenario | Erfüllt | Anmerkung |
|---|---|---|---|
| E-Mail-Chat anzeigen | E-Mail-Chat in der Chat-Liste anzeigen | Ja | Nach der simulierten Weiterleitung erschien `test@example.com` als eigener Eintrag mit Kennzeichnung „E-Mail“ (Browser). |
| E-Mail-Chat anzeigen | E-Mail-Chat getrennt vom Chat derselben Person | Ja | Die Chat-Liste rendert normale Chats und E-Mail-Chats in zwei unabhängigen Schleifen als getrennte Einträge; ein E-Mail-Chat trägt zusätzlich die Kennzeichnung „E-Mail“ (Template-Codeprüfung). Kein separater Browser-Test mit demselben Kontakt durchgeführt. |
| E-Mail-Chat anzeigen | E-Mails mehrerer verbundener E-Mail-Konten zusammenführen | Ja | Ein erfolgreicher Unit-Test prüft drei E-Mails von `kontakt@firma.at` über die beiden Demo-Konten in einem E-Mail-Chat. Die Ansicht zeigt die gemeinsame Unterhaltung (Unit-Test/Browser). |
| E-Mail-Chat öffnen | E-Mails chronologisch anzeigen | Ja | Die E-Mails erschienen als einzelne Blasen; das MockBackend sortiert sie nach `zeitpunkt` (Browser/Codeprüfung). |
| E-Mail-Chat öffnen | Betreff und Text in der Nachrichtenblase anzeigen | Ja | Betreff fett, Text darunter. Das separat gespeicherte Feld `zitat` wird im Template nicht angezeigt (Browser/Codeprüfung). |
| E-Mail-Chat öffnen | Gesendete und empfangene E-Mails ausrichten | Ja | Empfangene E-Mails links, gesendete rechts; im Browser sichtbar und per Template-Klassen umgesetzt. |
| Im E-Mail-Chat antworten | Antwort im E-Mail-Chat verfassen | Ja | Auf empfangene E-Mail geantwortet; eine gesendete Antwortblase erschien im E-Mail-Chat (Browser; nur Mock-Versand). |
| Im E-Mail-Chat antworten | Antwort mit „Re: “-Betreff über das empfangende E-Mail-Konto versenden | Ja | „Re: Rückfrage zum Termin“ wurde angezeigt; ein erfolgreicher Unit-Test prüft die ursprüngliche `kontoId` als Versandkonto (Browser/Unit-Test; Mock). |
| Im E-Mail-Chat antworten | Antworten auf E-Mails in einem zusammengeführten E-Mail-Chat | Ja | Gezielte Antwort auf ältere Mail „Angebot für das Projekt“ hatte deren Betreff; Antwort ohne Auswahl verwendete die zuletzt empfangene E-Mail „Rückfrage zum Termin“ (Browser; Mock). |

**Ergebnis der 19 ursprünglichen funktionalen Scenarios der drei Kernfeatures (vor dem Rückkopplungs-Change):** **16 × Ja, 2 × Teilweise, 1 × Nein**. Abweichungen sind ausdrücklich dokumentiert, nicht als erfüllt umgedeutet.

## 3. Nicht-funktionale Prüfungen zu F-02

Die folgenden zusätzlichen nicht-funktionalen Scenarios sind im `messaging`-Spec enthalten. Es liegen **Prüfanleitungen**, aber keine belastbaren Messprotokolle vor. Die Einstufung **„Nicht geprüft“** ist keine negative Leistungsmessung. Prüfverfahren stehen in `docs/nfr-pruefung.md`.

| Requirement | Scenario | Erfüllt | Anmerkung |
|---|---|---|---|
| Ladezeit der Chat-Liste | Chat-Liste mit 100 Chats anzeigen | Nicht geprüft | Kein dokumentierter Lauf mit 100 Chats und Zeitmessung auf einem Referenzgerät. Zielwert: 2 Sekunden. Nicht nachgewiesen, keine Aussage über tatsächliche Geschwindigkeit. |
| Ladezeit der Chat-Liste | Ladezeit messen | Nicht geprüft | Keine zehn protokollierten Zeitmessungen mit 100 Chats vorhanden. |
| Erste Chat-Nachricht nach Registrierung | Zeit bis zur ersten Chat-Nachricht im Usability-Test messen | Nicht geprüft | Kein dokumentierter Test mit fünf Testpersonen; das Kriterium „mindestens 4 von 5 innerhalb 60 Sekunden“ wurde nicht nachgewiesen. |

## 4. Zusätzlich im Prototyp umgesetzte Bereiche

Diese Bereiche sind nicht Teil der drei ausgewählten Kernfeatures, im Prototyp aber zumindest teilweise bedienbar vorhanden. Sie werden deshalb transparent mit den zugehörigen OpenSpec-Scenarios abgeglichen. Ein **Mock-Test** ist kein Nachweis echter SMS- oder E-Mail-Provider-Kommunikation.

### F-01 – Konto, Anmeldung und Profil (account)

| Requirement | Scenario | Erfüllt | Anmerkung |
|---|---|---|---|
| M2-Konto registrieren | Registrierung ohne Profilbild | Ja | Ein erfolgreicher Unit-Test registriert einen neuen Demo-Benutzer und meldet ihn an. |
| M2-Konto registrieren | Registrierung mit Profilbild | Teilweise | Dateiauswahl, Bildvorschau und Speicherung sind implementiert; kein separater erfolgreicher End-to-End-Test mit Profilbild dokumentiert. |
| M2-Konto registrieren | Benutzername bereits vergeben | Ja | Der Unit-Test bestätigt die Ablehnung einer doppelten Registrierung. |
| Anmelden | Anmeldung erfolgreich | Ja | Anmeldung mit Anna/Ben im Browser und mit Unit-Test bestätigt. |
| Anmelden | Falsche Anmeldedaten | Ja | Fehlerbehandlung im Code implementiert; Unit-Tests führen falsche Anmeldungen aus und prüfen den Fehlversuchszähler. |
| Anmelden | Passwort zurücksetzen nach dem dritten Fehlversuch anbieten | Ja | Der Unit-Test prüft `resetAnbieten` nach drei falschen Versuchen; die Login-Seite zeigt dann den Reset-Link. |
| Passwort zurücksetzen | Passwort mit SMS-Code zurücksetzen | Ja | Ein erfolgreicher Unit-Test bestätigt Codeprüfung, Passwortänderung und anschließende Anmeldung. SMS-Zustellung ist im erlaubten Mock-Modell durch Anzeige des Testcodes simuliert; keine echte SMS versendet. |
| Passwort zurücksetzen | Falscher SMS-Code | Ja | Unit-Test bestätigt, dass ein falscher Code das Passwort nicht verändert. |
| Passwort zurücksetzen | Passwort zurücksetzen direkt am Anmeldebildschirm | Ja | Link „Passwort zurücksetzen“ ist dauerhaft im Login-Template vorhanden (Codeprüfung). |
| Passwort zurücksetzen | SMS-Code abgelaufen | Ja | Unit-Test mit simuliertem Zeitablauf bestätigt die Ablehnung eines abgelaufenen Codes. |
| Passwort zurücksetzen | Neuen SMS-Code anfordern | Ja | Im Reset-Formular kann „Neuen Code anfordern“ auch nach Ausgabe eines Codes erneut aufgerufen werden; der Backend-Service erzeugt einen neuen Code mit neuer Gültigkeitsdauer (Codeprüfung). Kein separater Browser-Test protokolliert. |
| Profil bearbeiten | Profilbild ändern | Teilweise | Bildauswahl und Speichern im Profil vorhanden; kein gezielter Test des neuen Bildes in der Profilansicht dokumentiert. |
| M2-Konto löschen | M2-Konto löschen | Ja | Unit-Test prüft das Löschen von Konto und Daten im lokalen Speicher sowie die Abmeldung. |
| M2-Konto löschen | Löschung abbrechen | Ja | Component-Test bestätigt, dass das Konto nach „Abbrechen“ bestehen bleibt. |
| Passwort-Mindestlänge | Passwort zu kurz bei der Registrierung | Ja | Unit-Test lehnt 9-Zeichen-Passwort ab; Formular zeigt Mindestlänge. |
| Passwort-Mindestlänge | Passwort mit ausreichender Länge akzeptieren | Ja | Unit-Test akzeptiert genau 10 Zeichen. |
| Passwort-Mindestlänge | Zu kurzes neues Passwort beim Zurücksetzen | Ja | Unit-Test lehnt neues Passwort unter 10 Zeichen ab. |

### F-09 – E-Mail-Konto verbinden (mail)

| Requirement | Scenario | Erfüllt | Anmerkung |
|---|---|---|---|
| E-Mail-Konto verbinden | Verbindung erfolgreich | Ja | Das zusätzliche Konto `anna.test@gmail.com` wurde nach der Bestätigung im Browser sichtbar hinzugefügt. Die Verbindung ist entsprechend der Aufgabenstellung simuliert; kein echtes Gmail-/Outlook-OAuth. |
| E-Mail-Konto verbinden | Zugriff beim E-Mail-Provider abgelehnt | Teilweise | Beim Ablehnen des internen Datenzugriff-Hinweises wird nichts verbunden (Browser/Component-Test). Eine Ablehnung **durch einen echten E-Mail-Provider** wurde nicht implementiert/getestet. |

### F-11 – E-Mails empfangen und lesen (mail)

| Requirement | Scenario | Erfüllt | Anmerkung |
|---|---|---|---|
| E-Mail lesen | Neue E-Mail eingegangen | Ja | Unit-Test erzeugt eine simulierte eingehende Mail und prüft, dass sie im passenden E-Mail-Chat als ungelesen erscheint. |
| E-Mail lesen | E-Mail öffnen | Teilweise | Im E-Mail-Chat sind Betreff und Inhalt sichtbar, die Gegenstelle steht im Chat-Kopf. Eine gesonderte Anzeige aller Absenderangaben beim Öffnen einer einzelnen E-Mail ist nicht nachgewiesen; kein realer Provider-Abruf. |

### Zusätzliche Datenschutzanforderung beim E-Mail-Verbinden (mail)

| Requirement | Scenario | Erfüllt | Anmerkung |
|---|---|---|---|
| Hinweis vor dem Verbinden eines E-Mail-Kontos | Hinweis vor dem Verbinden anzeigen | Ja | Vor dem Hinzufügen erscheint der Hinweis zu den betroffenen Daten; Browser- und Component-Test. |
| Hinweis vor dem Verbinden eines E-Mail-Kontos | Verbinden nach Bestätigung des Hinweises | Ja | Das zusätzliche Demo-Konto wurde erst nach Bestätigung eingetragen; Browser- und Component-Test. |
| Hinweis vor dem Verbinden eines E-Mail-Kontos | Verbinden ohne Bestätigung abgebrochen | Ja | Nach „Ablehnen“ wurde das Konto nicht hinzugefügt; Browser- und Component-Test. |

## 5. Automatisierte Tests

**Ausgeführt am:** 12.12.2026  
**Befehl im Ordner `project`:** `npm test -- --watch=false`

- **4** Testdateien erfolgreich
- **30** Tests erfolgreich
- **0** fehlgeschlagene Tests

**Aktualisierte Prüfung am 13.12.2026 nach dem Rückkopplungs-Change:** 4 Testdateien, **32** Tests erfolgreich, **0** fehlgeschlagen (zwei zusätzliche Komponententests). Die folgende Abbildung zeigt ausdrücklich den älteren Testlauf mit 30 Tests vom 12.12.2026, nicht den neuen Testlauf.

![Automatisierte Tests](screenshots/01-automated-tests.png)

Die grünen Tests belegen nur die darin abgedeckten Funktionen und ersetzen weder die Prüfung aller OpenSpec-Scenarios noch Messungen mit Testpersonen.

## 6. Screenshots – ausgewählte Nachweise

### Chat-Nachricht senden (F-02)

![Chat-Nachricht senden](screenshots/03-chat-message-sent.png)

### E-Mail-Weiterleitungsformular (F-12)

![E-Mail-Weiterleitung](screenshots/04-email-forwarding-draft.png)

### E-Mail-Verlauf als Chat (F-13)

![E-Mail-Chat](screenshots/06-email-chat-conversation.png)

### Antwort im E-Mail-Chat (F-13)

![E-Mail-Antwort](screenshots/08-email-reply-sent.png)

**Weitere vorhandene Screenshots:**

- [Weiterleitung im E-Mail-Chat](screenshots/05-email-forwarding-result.png)
- [Hinweis zum Datenzugriff](screenshots/10-email-privacy-notice.png)
- [Ablehnung des E-Mail-Kontos](screenshots/11-email-privacy-rejected.png)
- [Konto nach Zustimmung hinzugefügt](screenshots/12-email-privacy-approved.png)
- [Nachricht bei Ben empfangen](screenshots/13-chat-message-received.png)
- [Fehlerfall ohne verbundenes E-Mail-Konto](screenshots/14-forwarding-without-email-account.png)
- [Offline-Nachricht](screenshots/15-offline-message.png)
- [Nach Online-Umschalten gesendet](screenshots/16-online-message.png)

Die Screenshots sind exemplarische Nachweise. Nicht jeder Code- oder Unit-Test-Fall besitzt einen eigenen Screenshot.

## 7. Festgestellte Abweichungen und Rückkopplung

**1. Antwortfeld ohne empfangene E-Mail (behoben):** Ursprünglich blieb in einem E-Mail-Chat mit ausschließlich gesendeten E-Mails „Antwort schreiben“ sichtbar; beim Sendeversuch erschien „Keine empfangene E-Mail zum Antworten vorhanden.“ Der Change `clarify-email-reply-availability` wurde am 13.12.2026 von Erich Kreuzinger reviewed, im Angular-Prototyp umgesetzt und archiviert unter `openspec/changes/archive/2026-12-13-clarify-email-reply-availability/`. Das Antwortformular in `project/src/app/pages/chats/chats.ts` wird nur noch angezeigt, wenn der ausgewählte E-Mail-Chat mindestens eine empfangene E-Mail enthält (`hatEmpfangeneEmail`). Die bisherige Antwortlogik blieb unverändert.

Ergebnis des Scenario-Abgleichs zum ergänzten Requirement „Im E-Mail-Chat antworten“:

| Scenario | Erfüllt | Anmerkung |
|---|---|---|
| Kein Antwortfeld ohne empfangene E-Mail | Ja | Neuer Komponententest: Bei einem E-Mail-Chat mit nur gesendeter (weitergeleiteter) E-Mail an `test@example.com` ist `hatEmpfangeneEmail()` `false`. Die Angular-Ansicht zeigt das Formular nur innerhalb von `@if (hatEmpfangeneEmail())` an. |
| Antwortfeld bei empfangener E-Mail verfügbar | Ja | Neuer Komponententest: Nach simuliertem Eingang einer E-Mail von `news@verein.at` ist `hatEmpfangeneEmail()` `true`. Die Anzeige erfolgt über dieselbe `@if`-Bedingung. |

**Prüfung nach der Änderung:** Laut `docs/spec-abgleich.md` im Commit `51fa39f` wurden am 13.12.2026 mit `npm test -- --watch=false` **32 Tests in 4 Dateien erfolgreich** ausgeführt, ohne Fehlschläge. Die beiden neuen Tests prüfen die abgeleitete Zustandsgröße; ein zusätzlicher manueller Browser-Test der geänderten Oberfläche ist nicht gesondert dokumentiert. Die bestehende Backend-Antwortlogik wurde nicht verändert; ihr bisheriger Test blieb grün.

**2. Weiterleitung ohne verbundenes E-Mail-Konto (weiterhin offen):** Bei Ben öffnet sich der Entwurf, obwohl kein Konto verbunden ist. Erst beim Klick auf „Weiterleiten“ wird die Aktion mit Hinweis abgewiesen. Dies widerspricht dem Scenario der F-12-Spezifikation und ist in Abschnitt 2 als „Teilweise“ dokumentiert. Für diese Abweichung ist im ausgewerteten Stand keine Code- oder Spec-Korrektur nachgewiesen.

## 8. Einschränkungen und Abschlussstand des Abgleichs

- Die Anwendung verwendet lokale Daten (`localStorage`) und `MockBackend`; es erfolgt **kein echter E-Mail-Versand und keine echte Verbindung zu Gmail/Outlook**. Der Online-/Offline-Schalter simuliert den Verbindungszustand.
- Das SMS-Verfahren zum Zurücksetzen des Passworts ist simuliert; der Code wird im Browser statt per SMS angezeigt.
- Nicht ausgewählte und nicht implementierte Features (z. B. Gruppenchat, Medienversand, Sprach- und Videoanrufe, echte Ende-zu-Ende-Verschlüsselung) werden nicht als umgesetzt bewertet. Die ausdrückliche Ausnahme für echte E2EE in Teil C bleibt berücksichtigt.
- Für Teil C sind alle **19 ursprünglichen funktionalen Scenarios** der drei ausgewählten Kernfeatures in Abschnitt 2 bewertet (**16 × Ja, 2 × Teilweise, 1 × Nein**). Hinzu kommen **zwei neue Scenarios** aus dem am 13.12.2026 umgesetzten und archivierten Rückkopplungs-Change, beide in Abschnitt 7 als **Ja** bewertet. Zusammen sind damit **21 Scenarios mit 18 × Ja, 2 × Teilweise und 1 × Nein** dokumentiert. Die nicht nachgewiesenen F-02-Messscenarios stehen gesondert in Abschnitt 3.
