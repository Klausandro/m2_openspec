# messaging Spec Delta

## ADDED Requirements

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
