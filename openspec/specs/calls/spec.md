# calls Specification

## Purpose
Sprach- und Videoanrufe zwischen zwei oder mehr Benutzer:innen über das Internet.

## Requirements

### Requirement: Sprachanruf starten
M2 SHALL Benutzer:innen ermöglichen, aus einem Chat einen Sprachanruf an alle anderen Benutzer:innen dieses Chats zu starten.

Quelle: F-06 · Marktrecherche (Facebook Messenger)

#### Scenario: Sprachanruf im Einzelchat
- **WHEN** Benutzer:in in einem Einzelchat „Sprachanruf“ wählt
- **THEN** zeigt M2 den Anrufbildschirm mit den Schaltflächen „Stummschalten“ und „Auflegen“ an

#### Scenario: Sprachanruf im Gruppenchat
- **WHEN** Benutzer:in in einem Gruppenchat „Sprachanruf“ wählt
- **THEN** zeigt M2 allen anderen Benutzer:innen des Gruppenchats einen eingehenden Anruf an

### Requirement: Videoanruf starten
M2 SHALL Benutzer:innen ermöglichen, aus einem Chat einen Videoanruf an alle anderen Benutzer:innen dieses Chats zu starten.

Quelle: F-06 · Marktrecherche (Facebook Messenger), Interview 2

#### Scenario: Videoanruf ausgehend
- **WHEN** Benutzer:in in einem Chat „Videoanruf“ wählt
- **THEN** zeigt M2 den Anrufbildschirm mit dem eigenen Kamerabild und den Schaltflächen „Kamera aus“, „Stummschalten“ und „Auflegen“ an

### Requirement: Eingehenden Anruf beantworten
M2 SHALL Benutzer:innen ermöglichen, einen eingehenden Anruf anzunehmen oder abzulehnen.

Quelle: F-06 · Marktrecherche (Facebook Messenger)

#### Scenario: Eingehender Anruf
- **WHEN** eine andere Benutzerin oder ein anderer Benutzer einen Anruf startet
- **THEN** zeigt M2 den Anzeigenamen der anrufenden Person und die Schaltflächen „Annehmen“ und „Ablehnen“ an

#### Scenario: Videoanruf annehmen
- **WHEN** Benutzer:in einen eingehenden Videoanruf mit „Annehmen“ beantwortet
- **THEN** zeigt M2 allen Benutzer:innen, die den Anruf angenommen haben, die Kamerabilder der anderen Teilnehmenden an

#### Scenario: Anruf ablehnen
- **WHEN** Benutzer:in einen eingehenden Anruf mit „Ablehnen“ beantwortet
- **THEN** beendet M2 den Anruf für diese Benutzerin oder diesen Benutzer und zeigt der anrufenden Person den Hinweis „Anruf abgelehnt“ an