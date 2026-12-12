# Spec-Abgleich – M2Chat Prototyp

## Manuelle Funktionstests

**Tester:** Omar  
**Datum:** 11.12.2026 und 12.12.2026  
**Testumgebung:** Angular-Web-App, lokaler Browser, MockBackend

Die folgenden Szenarien wurden mit den OpenSpec-Spezifikationen verglichen.
Die Tests wurden mit den Demo-Benutzern Anna und Ben durchgeführt.

| Requirement | Scenario | Erfüllt | Anmerkung |
|---|---|---|---|
| Chat-Nachricht senden | Ersten Einzelchat beginnen | Ja | Mit Anna einen Einzelchat mit Ben erstellt und eine Nachricht gesendet. Der Chat wurde in die Chat-Liste aufgenommen. |
| Chat-Nachricht senden | Chat-Nachricht empfangen | Ja | Mit Ben angemeldet und die zuvor von Anna gesendete Nachricht im Chat überprüft. |
| Chat-Nachricht senden | Erfolgreich versendete Nachricht anzeigen | Ja | Nach dem Senden wurde der Status „Gesendet“ mit einem grünen Haken angezeigt. |
| Chat-Nachricht senden | Senden ohne Internetverbindung | Ja | Im Offline-Modus wurde die Nachricht im Chat angezeigt, aber nicht gesendet. |
| Chat-Nachricht senden | Nicht versendete Nachricht anzeigen | Ja | Die Nachricht erhielt den Status „Nicht gesendet“ mit einem roten Rufzeichen. |
| Chat-Nachricht senden | Automatisches Senden nach Wiederherstellung der Verbindung | Ja | Nach dem Wechsel auf Online änderte sich der Status automatisch zu „Gesendet“. |
| Weiterleitung als E-Mail | Chat-Nachricht weiterleiten | Ja | Über „Als E-Mail weiterleiten“ wurde ein Formular mit dem ursprünglichen Nachrichtentext geöffnet. Die Weiterleitung wurde im MockBackend simuliert. |
| Weiterleitung als E-Mail | Weiterleitung ohne verbundenes E-Mail-Konto | Teilweise | Bei Ben wurde das Weiterleitungsformular trotz fehlendem E-Mail-Konto geöffnet. Erst beim Weiterleiten erschien ein Hinweis und der Versand wurde verhindert. Laut Spec sollte der Entwurf nicht geöffnet werden. |
| E-Mail-Chat anzeigen | E-Mail-Chat in der Chat-Liste anzeigen | Ja | Nach der Weiterleitung erschien ein eigener E-Mail-Chat mit test@example.com und der Kennzeichnung „E-Mail“. |
| E-Mail-Chat anzeigen | E-Mails mehrerer verbundener E-Mail-Konten zusammenführen | Ja | Die Demo-Daten enthalten E-Mails über Gmail und Outlook an dieselbe Adresse. Der vorhandene Backend-Test zur Zusammenführung war erfolgreich. |
| E-Mail-Chat öffnen | E-Mails chronologisch anzeigen | Ja | Die E-Mails von kontakt@firma.at wurden als Nachrichtenblasen angezeigt. Die Sortierung nach Zeitpunkt wurde zusätzlich im MockBackend-Code überprüft. |
| E-Mail-Chat öffnen | Betreff und Text in der Nachrichtenblase anzeigen | Ja | Betreff und Text wurden korrekt angezeigt. Der zitierte E-Mail-Verlauf wird im MockBackend separat als `zitat` gespeichert und in der Oberfläche nicht angezeigt. Dies wurde anhand der Demo-Daten und des Codes überprüft. |
| Im E-Mail-Chat antworten | Antwort im E-Mail-Chat verfassen | Ja | Auf eine empfangene E-Mail wurde geantwortet. Der Antworttext erschien als gesendete Nachrichtenblase im E-Mail-Chat. |
| Im E-Mail-Chat antworten | Antwort mit „Re: “-Betreff über das empfangende E-Mail-Konto versenden | Ja | Die Antwort erhielt den richtigen „Re: “-Betreff. Ein automatisierter Test überprüft die Zuordnung zum ursprünglichen E-Mail-Konto im MockBackend. |
| Im E-Mail-Chat antworten | Antworten auf E-Mails in einem zusammengeführten E-Mail-Chat | Ja | Eine bestimmte ältere E-Mail wurde gezielt beantwortet. Ohne Auswahl wurde auf die zuletzt empfangene E-Mail geantwortet. |
| Hinweis vor dem Verbinden eines E-Mail-Kontos | Hinweis vor dem Verbinden anzeigen | Ja | Vor dem Verbinden wurde ein Hinweis zu den betroffenen Daten angezeigt und eine Bestätigung verlangt. |
| Hinweis vor dem Verbinden eines E-Mail-Kontos | Verbinden nach Bestätigung des Hinweises | Ja | Nach der Bestätigung wurde anna.test@gmail.com zur Liste der simuliert verbundenen Konten hinzugefügt. |
| Hinweis vor dem Verbinden eines E-Mail-Kontos | Verbinden ohne Bestätigung abgebrochen | Ja | Nach „Ablehnen“ wurde das E-Mail-Konto nicht verbunden. |

## Automatisierte Tests

**Datum:** 12.12.2026

**Befehl:**

`npm test -- --watch=false`

**Ergebnis:**

- 4 Testdateien erfolgreich
- 30 Tests erfolgreich
- 0 fehlgeschlagene Tests

**Screenshot:** `screenshots/01-automated-tests.png`

Die automatisierten Tests überprüfen unter anderem Nachrichtenversand,
E-Mail-Funktionen und die Verarbeitung der Mock-Daten.


## Screenshots

Die folgenden Screenshots dokumentieren die wichtigsten Funktionen und Testergebnisse des Prototyps.

### 1. Automatisierte Tests

![Automatisierte Tests](screenshots/01-automated-tests.png)

### 2. Chat-Nachricht senden (F-02)

![Chat-Nachricht senden](screenshots/03-chat-message-sent.png)

### 3. Chat-Nachricht als E-Mail weiterleiten (F-12)

![E-Mail-Weiterleitung](screenshots/04-email-forwarding-draft.png)

### 4. E-Mail-Chat anzeigen (F-13)

![E-Mail-Chat](screenshots/06-email-chat-conversation.png)

### 5. Auf eine empfangene E-Mail antworten (F-13)

![E-Mail-Antwort](screenshots/08-email-reply-sent.png)

### Weitere Nachweise

- [Weitergeleitete E-Mail im Chat](screenshots/05-email-forwarding-result.png)
- [Hinweis zum Datenzugriff](screenshots/10-email-privacy-notice.png)
- [Weiterleitung ohne verbundenes E-Mail-Konto](screenshots/14-forwarding-without-email-account.png)


## Beobachtete Abweichungen

### 1. Antwortfeld ohne empfangene E-Mail

In einem E-Mail-Chat mit ausschließlich gesendeten E-Mails wurde das
Eingabefeld „Antwort schreiben“ angezeigt.

Beim Versuch, eine Antwort zu senden, erschien die Fehlermeldung:

„Keine empfangene E-Mail zum Antworten vorhanden.“

Dazu wurde der Rückkopplungs-Change
`clarify-email-reply-availability` erstellt.

Review und weitere Vorgehensweise sind noch offen.

### 2. Weiterleitung ohne verbundenes E-Mail-Konto

Das Weiterleitungsformular wurde geöffnet, obwohl Ben kein
E-Mail-Konto verbunden hatte.

Der Versand wurde zwar verhindert und ein Hinweis angezeigt,
allerdings erst beim Versuch der Weiterleitung.

Diese Abweichung wurde dokumentiert.
Eine Entscheidung über eine mögliche Anpassung steht noch aus.

## Noch offene Prüfungen

Weitere implementierte Funktionen und zugehörige OpenSpec-Szenarien
müssen vor der finalen Abgabe auf Vollständigkeit geprüft werden.

Nicht durchgeführte Tests werden nicht als erfolgreich bewertet.

## Einschränkungen

Der Prototyp verwendet ein MockBackend und speichert Daten lokal im Browser.

E-Mail-Konten, Weiterleitungen und Antworten werden simuliert.
Ein tatsächlicher Versand über Gmail oder Outlook wurde nicht getestet.

Die Ergebnisse beziehen sich auf die überprüften Funktionen des Prototyps
und sind kein Nachweis für eine vollständige produktive Implementierung.