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

### Requirement: E-Mail versenden
M2 SHALL Benutzer:innen ermöglichen, über ein verbundenes E-Mail-Konto eine E-Mail zu versenden.

Quelle: F-10 · Eigene Idee (Übung 1)

#### Scenario: E-Mail senden
- **WHEN** Benutzer:in ein verbundenes E-Mail-Konto als Absender wählt, Empfängeradresse, Betreff und Text eingibt und „Senden“ wählt
- **THEN** versendet M2 die E-Mail über das gewählte verbundene E-Mail-Konto und zeigt den Hinweis „E-Mail gesendet“ an

### Requirement: E-Mail lesen
M2 SHALL Benutzer:innen ermöglichen, eingehende E-Mails ihrer verbundenen E-Mail-Konten in M2 zu lesen.

Quelle: F-11 · Eigene Idee (Übung 1)

#### Scenario: Neue E-Mail eingegangen
- **WHEN** in einem verbundenen E-Mail-Konto eine neue E-Mail eingeht
- **THEN** zeigt M2 die E-Mail in der E-Mail-Liste als ungelesen an

#### Scenario: E-Mail öffnen
- **WHEN** Benutzer:in eine E-Mail in der E-Mail-Liste auswählt
- **THEN** zeigt M2 Absender, Betreff und Inhalt der E-Mail an

### Requirement: Weiterleitung als E-Mail
M2 SHALL Benutzer:innen ermöglichen, eine Chat-Nachricht über ein verbundenes E-Mail-Konto als E-Mail weiterzuleiten.

Quelle: F-12 · Eigene Idee (Übung 1)

#### Scenario: Chat-Nachricht weiterleiten
- **WHEN** Benutzer:in bei einer Chat-Nachricht „Als E-Mail weiterleiten“ wählt
- **THEN** öffnet M2 einen E-Mail-Entwurf, der den Text der Chat-Nachricht enthält
