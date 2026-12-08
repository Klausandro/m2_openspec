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

### Requirement: Sprachnachricht senden
M2 SHALL Benutzer:innen ermöglichen, eine Sprachnachricht aufzunehmen und in einem Chat zu senden.

Quelle: F-05 · Marktrecherche (WhatsApp)

#### Scenario: Sprachnachricht senden
- **WHEN** Benutzer:in in einem Chat eine Sprachnachricht aufnimmt und „Senden“ wählt
- **THEN** zeigt M2 die Sprachnachricht im Chat an und ermöglicht den anderen Benutzer:innen des Chats, sie abzuspielen

### Requirement: Chat-Nachricht diktieren
M2 SHALL Benutzer:innen ermöglichen, den Text einer Chat-Nachricht per Speech-to-Text zu diktieren.

Quelle: F-07 · Interview 1

#### Scenario: Diktieren statt Tippen
- **WHEN** Benutzer:in im Eingabefeld eines Chats „Diktieren“ wählt und spricht
- **THEN** zeigt M2 den erkannten Text im Eingabefeld an, bevor die Chat-Nachricht gesendet wird