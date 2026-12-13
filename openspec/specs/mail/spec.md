# mail Specification

## Purpose
Verbinden bestehender E-Mail-Konten mit M2, Versenden und Lesen von E-Mails sowie Weiterleitung als E-Mail.

## Requirements

### Requirement: E-Mail-Konto verbinden
M2 SHALL Benutzer:innen ermöglichen, ein bestehendes E-Mail-Konto bei Gmail oder Outlook mit M2 zu verbinden.

Quelle: F-09 · Eigene Idee (Übung 1)

#### Scenario: Verbindung erfolgreich
- **WHEN** Benutzer:in in den Einstellungen „E-Mail-Konto verbinden“ wählt und dem Zugriff beim E-Mail-Provider zustimmt
- **THEN** zeigt M2 das verbundene E-Mail-Konto in den Einstellungen an

#### Scenario: Zugriff beim E-Mail-Provider abgelehnt
- **WHEN** Benutzer:in in den Einstellungen „E-Mail-Konto verbinden“ wählt und den Zugriff beim E-Mail-Provider ablehnt
- **THEN** verbindet M2 kein E-Mail-Konto und zeigt den Hinweis an, dass der Zugriff abgelehnt wurde

### Requirement: E-Mail versenden
M2 SHALL Benutzer:innen ermöglichen, über ein verbundenes E-Mail-Konto eine E-Mail zu versenden.

Quelle: F-10 · Eigene Idee (Übung 1)

#### Scenario: E-Mail senden
- **WHEN** Benutzer:in ein verbundenes E-Mail-Konto als Absender wählt, Empfängeradresse, Betreff und Text eingibt und „Senden“ wählt
- **THEN** versendet M2 die E-Mail über das gewählte verbundene E-Mail-Konto und zeigt den Hinweis „E-Mail gesendet“ an

#### Scenario: E-Mail mit Dateianhang senden
- **WHEN** Benutzer:in zusätzlich zu Empfängeradresse, Betreff und Text ein Dokument als Dateianhang auswählt und „Senden“ wählt
- **THEN** versendet M2 die E-Mail samt Dateianhang über das gewählte verbundene E-Mail-Konto und zeigt den Hinweis „E-Mail gesendet“ an

### Requirement: E-Mail lesen
M2 SHALL Benutzer:innen ermöglichen, eingehende E-Mails ihrer verbundenen E-Mail-Konten in M2 zu lesen.

Quelle: F-11 · Eigene Idee (Übung 1)

#### Scenario: Neue E-Mail eingegangen
- **WHEN** in einem verbundenen E-Mail-Konto eine neue E-Mail eingeht
- **THEN** zeigt M2 die E-Mail im E-Mail-Chat der Absenderadresse als ungelesen an

#### Scenario: E-Mail öffnen
- **WHEN** Benutzer:in eine E-Mail auswählt
- **THEN** zeigt M2 Absender, Betreff und Inhalt der E-Mail an

### Requirement: Weiterleitung als E-Mail
M2 SHALL Benutzer:innen ermöglichen, eine Chat-Nachricht über ein verbundenes E-Mail-Konto als E-Mail weiterzuleiten.

Quelle: F-12 · Eigene Idee (Übung 1)

#### Scenario: Chat-Nachricht weiterleiten
- **WHEN** Benutzer:in bei einer Chat-Nachricht „Als E-Mail weiterleiten“ wählt
- **THEN** öffnet M2 einen E-Mail-Entwurf, der den Text der Chat-Nachricht enthält

#### Scenario: E-Mail-Anhang überschreitet maximale Dateigröße
- **WHEN** Benutzer:in beim Erstellen einer E-Mail einen Dateianhang auswählt, dessen Dateigröße die maximal erlaubte Dateigröße überschreitet
- **THEN** fügt M2 den Anhang nicht hinzu und zeigt einen Hinweis an, dass die maximale Dateigröße überschritten wurde

#### Scenario: Weiterleitung ohne verbundenes E-Mail-Konto
- **WHEN** Benutzer:in bei einer Chat-Nachricht „Als E-Mail weiterleiten“ wählt und kein E-Mail-Konto verbunden ist
- **THEN** öffnet M2 keinen E-Mail-Entwurf, zeigt einen Hinweis an und bietet an, ein E-Mail-Konto zu verbinden

#### Scenario: Empfänger ohne verknüpftes E-Mail-Konto
- **WHEN** Benutzer:in eine Chat-Nachricht als E-Mail weiterleiten möchte und für den Empfänger kein E-Mail-Konto verfügbar ist
- **THEN** informiert M2 die Benutzer:in darüber, dass keine E-Mail-Adresse des Empfängers verfügbar ist, und ermöglicht die Eingabe einer Empfängeradresse

### Requirement: E-Mail-Chat anzeigen
M2 SHALL für den E-Mail-Verkehr mit einer E-Mail-Adresse einen eigenen E-Mail-Chat in der Chat-Liste anzeigen.

Quelle: F-13 · Eigene Idee (Übung 2)

#### Scenario: E-Mail-Chat in der Chat-Liste anzeigen
- **WHEN** für eine E-Mail-Adresse E-Mail-Verkehr über ein verbundenes E-Mail-Konto besteht
- **THEN** zeigt M2 für diese E-Mail-Adresse einen eigenen E-Mail-Chat in der Chat-Liste an und kennzeichnet ihn mit dem Hinweis „E-Mail“

#### Scenario: E-Mail-Chat getrennt vom Chat derselben Person
- **WHEN** zu derselben Person sowohl ein Chat als auch E-Mail-Verkehr mit ihrer E-Mail-Adresse besteht
- **THEN** zeigt M2 den Chat und den E-Mail-Chat getrennt als zwei eigene Einträge in der Chat-Liste an

#### Scenario: E-Mails mehrerer verbundener E-Mail-Konten zusammenführen
- **WHEN** E-Mails mit derselben E-Mail-Adresse über mehrere verbundene E-Mail-Konten ausgetauscht wurden
- **THEN** führt M2 diese E-Mails in einem einzigen E-Mail-Chat für diese E-Mail-Adresse zusammen

### Requirement: E-Mail-Chat öffnen
M2 SHALL beim Auswählen eines E-Mail-Chats die E-Mails mit dieser E-Mail-Adresse chronologisch als Nachrichtenblasen anzeigen.

Quelle: F-13 · Eigene Idee (Übung 2)

#### Scenario: E-Mails chronologisch anzeigen
- **WHEN** Benutzer:in einen E-Mail-Chat in der Chat-Liste auswählt
- **THEN** zeigt M2 die E-Mails mit dieser E-Mail-Adresse chronologisch an und stellt jede E-Mail als eigene Nachrichtenblase dar

#### Scenario: Betreff und Text in der Nachrichtenblase anzeigen
- **WHEN** M2 eine E-Mail als Nachrichtenblase in einem E-Mail-Chat anzeigt
- **THEN** zeigt M2 den Betreff fett als erste Zeile und darunter den Text der E-Mail an und blendet zitierte frühere E-Mails aus

#### Scenario: Gesendete und empfangene E-Mails ausrichten
- **WHEN** M2 die E-Mails eines E-Mail-Chats anzeigt
- **THEN** stellt M2 gesendete E-Mails rechtsbündig und empfangene E-Mails linksbündig dar

### Requirement: Im E-Mail-Chat antworten
M2 SHALL Benutzer:innen ermöglichen, im E-Mail-Chat direkt auf eine empfangene E-Mail zu antworten.

Quelle: F-13 · Eigene Idee (Übung 2)

#### Scenario: Antwort im E-Mail-Chat verfassen
- **WHEN** Benutzer:in in einem E-Mail-Chat bei einer empfangenen E-Mail „Antworten“ wählt, einen Text eingibt und „Senden“ wählt
- **THEN** versendet M2 die Antwort als E-Mail an die E-Mail-Adresse des E-Mail-Chats und zeigt sie als gesendete Nachrichtenblase im E-Mail-Chat an

#### Scenario: Antwort mit „Re: “-Betreff über das empfangende E-Mail-Konto versenden
- **WHEN** Benutzer:in im E-Mail-Chat auf eine empfangene E-Mail antwortet
- **THEN** versendet M2 die Antwort mit dem Betreff „Re: “ gefolgt vom ursprünglichen Betreff über das verbundene E-Mail-Konto, über das die beantwortete E-Mail empfangen wurde

#### Scenario: Antworten auf E-Mails in einem zusammengeführten E-Mail-Chat
- **WHEN** der Benutzer eine bestimmte eingegangene E-Mail auswählt und darauf antwortet
- **THEN** versendet M2 die Antwort als E-Mail und ordnet sie der ausgewählten E-Mail als Antwort zu

- **WHEN** der Benutzer eine Nachricht im zusammengeführten E-Mail-Chat verfasst, ohne zuvor eine bestimmte E-Mail als Antwort auszuwählen
- **THEN** versendet M2 die Nachricht als Antwort auf die zuletzt eingegangene E-Mail

#### Scenario: Kein Antwortfeld ohne empfangene E-Mail
- **WHEN** Benutzer:in einen E-Mail-Chat öffnet, in dem nur gesendete E-Mails vorhanden sind
- **THEN** zeigt M2 das Eingabefeld „Antwort schreiben“ nicht an

#### Scenario: Antwortfeld bei empfangener E-Mail verfügbar
- **WHEN** Benutzer:in einen E-Mail-Chat öffnet, in dem mindestens eine empfangene E-Mail vorhanden ist
- **THEN** zeigt M2 das Eingabefeld „Antwort schreiben“ an

### Requirement: Hinweis vor dem Verbinden eines E-Mail-Kontos
M2 SHALL vor dem Verbinden eines E-Mail-Kontos einen Hinweis anzeigen, auf welche Daten M2 zugreift, und das E-Mail-Konto erst nach Bestätigung des Hinweises verbinden.

Quelle: F-09 (abgeleitet) · RB-01 DSGVO Art. 13

#### Scenario: Hinweis vor dem Verbinden anzeigen
- **WHEN** Benutzer:in in den Einstellungen „E-Mail-Konto verbinden“ wählt
- **THEN** zeigt M2 zunächst einen Hinweis an, auf welche Daten M2 zugreift, und verbindet das E-Mail-Konto noch nicht

#### Scenario: Verbinden nach Bestätigung des Hinweises
- **WHEN** Benutzer:in den Hinweis zu den Daten, auf die M2 zugreift, bestätigt
- **THEN** setzt M2 das Verbinden des E-Mail-Kontos fort

#### Scenario: Verbinden ohne Bestätigung abgebrochen
- **WHEN** Benutzer:in den Hinweis zu den Daten, auf die M2 zugreift, ablehnt
- **THEN** verbindet M2 kein E-Mail-Konto
