# messaging Specification

## Purpose
Austausch von Chat-Nachrichten, Medien und Sprachnachrichten in Einzelchats und Gruppenchats sowie Diktieren von Chat-Nachrichten per Speech-to-Text.

## Requirements

### Requirement: Chat-Nachricht senden
M2 SHALL Benutzer:innen ermöglichen, Chat-Nachrichten an andere Benutzer:innen zu senden und von ihnen zu empfangen.

Quelle: F-02 · Marktrecherche (WhatsApp)

#### Scenario: Ersten Einzelchat beginnen
- **WHEN** Benutzer:in über die Suche eine andere Benutzerin oder einen anderen Benutzer per Benutzername findet und eine Chat-Nachricht sendet
- **THEN** legt M2 einen Einzelchat an, zeigt die Chat-Nachricht darin an und fügt den Einzelchat in die Chat-Liste beider Benutzer:innen ein

#### Scenario: Chat-Nachricht empfangen
- **WHEN** eine andere Benutzerin oder ein anderer Benutzer in einem bestehenden Chat eine Chat-Nachricht sendet
- **THEN** zeigt M2 die Chat-Nachricht in diesem Chat an

#### Scenario: Senden ohne Internetverbindung
- **WHEN** Benutzer:in ohne bestehende Internetverbindung in einem Chat eine Chat-Nachricht sendet
- **THEN** zeigt M2 die Chat-Nachricht im Chat als "nicht gesendet" an

#### Scenario: Automatisches Senden nach Wiederherstellung der Verbindung
- **WHEN** die Internetverbindung wieder besteht und eine als "nicht gesendet" markierte Chat-Nachricht vorliegt
- **THEN** sendet M2 die Chat-Nachricht automatisch und entfernt die Markierung "nicht gesendet"

#### Scenario: Erfolgreich versendete Nachricht anzeigen
- **WHEN** eine Chat-Nachricht erfolgreich an den Chat übermittelt wurde
- **THEN** zeigt M2 bei der Chat-Nachricht den Status „Gesendet“ mit einem grünen Haken neben der Nachricht an

#### Scenario: Nicht versendete Nachricht anzeigen
- **WHEN** eine Chat-Nachricht aufgrund einer fehlenden Internetverbindung nicht versendet werden kann
- **THEN** zeigt M2 bei der Chat-Nachricht den Status „Nicht gesendet“ mit einem roten Rufzeichen an

### Requirement: Gruppenchat erstellen
M2 SHALL Benutzer:innen ermöglichen, einen Gruppenchat mit mindestens zwei anderen Benutzer:innen zu erstellen.

Quelle: F-03 · Marktrecherche (WhatsApp)

#### Scenario: Gruppenchat anlegen
- **WHEN** Benutzer:in „Gruppenchat erstellen“ wählt, mindestens zwei andere Benutzer:innen auswählt und bestätigt
- **THEN** legt M2 den Gruppenchat an und fügt ihn in die Chat-Liste aller ausgewählten Benutzer:innen ein

### Requirement: Medien senden
M2 SHALL Benutzer:innen ermöglichen, Medien in einem Chat zu senden.

Quelle: F-04 · Marktrecherche (Telegram)

#### Scenario: Bild senden
- **WHEN** Benutzer:in in einem Chat ein Bild auswählt und „Senden“ wählt
- **THEN** zeigt M2 das Bild allen Benutzer:innen des Chats im Chat an

#### Scenario: Dokument senden
- **WHEN** Benutzer:in in einem Chat ein Dokument auswählt und „Senden“ wählt
- **THEN** zeigt M2 das Dokument im Chat an und ermöglicht allen Benutzer:innen des Chats, es herunterzuladen

#### Scenario: Maximale Dateigröße überschritten
- **WHEN** Benutzer:in in einem Chat Medien auswählt, deren Dateigröße 100 MB überschreitet
- **THEN** sendet M2 die Medien nicht und zeigt den Hinweis an, dass die maximale Dateigröße von 100 MB überschritten ist

### Requirement: Sprachnachricht senden
M2 SHALL Benutzer:innen ermöglichen, eine Sprachnachricht aufzunehmen und in einem Chat zu senden.

Quelle: F-05 · Marktrecherche (WhatsApp)

#### Scenario: Sprachnachricht senden
- **WHEN** Benutzer:in in einem Chat eine Sprachnachricht aufnimmt und „Senden“ wählt
- **THEN** zeigt M2 die Sprachnachricht im Chat an und ermöglicht den anderen Benutzer:innen des Chats, sie abzuspielen

#### Scenario: Mikrofonzugriff verweigert
- **WHEN** Benutzer:in eine Sprachnachricht aufnehmen möchte und der Browser den Zugriff auf das Mikrofon verweigert
- **THEN** startet M2 keine Aufnahme und zeigt den Hinweis an, dass der Zugriff auf das Mikrofon erforderlich ist

### Requirement: Chat-Nachricht diktieren
M2 SHALL Benutzer:innen ermöglichen, den Text einer Chat-Nachricht per Speech-to-Text zu diktieren.

Quelle: F-07 · Interview 1

#### Scenario: Diktieren statt Tippen
- **WHEN** Benutzer:in im Eingabefeld eines Chats „Diktieren“ wählt und spricht
- **THEN** zeigt M2 den erkannten Text im Eingabefeld an, bevor die Chat-Nachricht gesendet wird

#### Scenario: Mikrofonzugriff verweigert
- **WHEN** Benutzer:in „Diktieren“ wählt und der Browser den Zugriff auf das Mikrofon verweigert
- **THEN** startet M2 kein Speech-to-Text und zeigt den Hinweis an, dass der Zugriff auf das Mikrofon erforderlich ist

### Requirement: Ladezeit der Chat-Liste
M2 SHALL eine Chat-Liste mit 100 Chats innerhalb von 2 Sekunden anzeigen.

Quelle: F-02 (abgeleitet) · Nicht-funktionale Anforderung (Performance)

#### Scenario: Chat-Liste mit 100 Chats anzeigen
- **WHEN** Benutzer:in mit 100 Chats M2 öffnet und die Chat-Liste geladen wird
- **THEN** zeigt M2 die vollständige Chat-Liste innerhalb von 2 Sekunden an

#### Scenario: Ladezeit messen
- **WHEN** die Dauer vom Öffnen der Chat-Liste bis zur vollständigen Anzeige bei 100 hinterlegten Chats auf einem Referenzgerät zehnmal gemessen wird
- **THEN** liegt die gemessene Anzeigedauer bei jeder Messung bei höchstens 2 Sekunden

### Requirement: Erste Chat-Nachricht nach Registrierung
M2 SHALL so gestaltet sein, dass mindestens 4 von 5 Testpersonen ihre erste Chat-Nachricht innerhalb von 60 Sekunden nach der Registrierung senden.

Quelle: F-02 (abgeleitet) · Nicht-funktionale Anforderung (Usability)

#### Scenario: Zeit bis zur ersten Chat-Nachricht im Usability-Test messen
- **WHEN** fünf Testpersonen nach Abschluss der Registrierung die Aufgabe erhalten, eine erste Chat-Nachricht zu senden, und die Zeit bis zum Senden gemessen wird
- **THEN** senden mindestens 4 der 5 Testpersonen ihre erste Chat-Nachricht innerhalb von 60 Sekunden
