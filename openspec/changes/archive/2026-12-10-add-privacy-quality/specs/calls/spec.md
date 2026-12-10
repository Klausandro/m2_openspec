# calls Spec Delta

## ADDED Requirements

### Requirement: Videoqualität bei Videoanruf
M2 SHALL einen Videoanruf ab einer verfügbaren Bandbreite von 2 Mbit/s mit mindestens 720p übertragen.

Quelle: F-06 · Nicht-funktionale Anforderung (Qualität)

#### Scenario: Videoauflösung bei ausreichender Bandbreite messen
- **WHEN** bei einem Videoanruf eine Bandbreite von mindestens 2 Mbit/s verfügbar ist und die übertragene Videoauflösung gemessen wird
- **THEN** überträgt M2 das Videobild mit mindestens 720p

### Requirement: Verzögerungsarme Audioübertragung
M2 MUSS bei Audioanrufen eine maximale Audioübertragungsverzögerung von 500 ms gewährleisten, sofern die Netzwerkverbindung einen Paketverlust von höchstens 1 % und eine Netzwerklatenz von höchstens 100 ms aufweist.

Quelle: F-06 · Nicht-funktionale Anforderung (Qualität)

#### Scenario: Maximale Verzögerung bei Audioanrufen
- **WHEN** zwei Benutzer:innen einen Audioanruf führen und die Netzwerkverbindung einen Paketverlust von höchstens 1 % sowie eine Netzwerklatenz von höchstens 100 ms aufweist
- **THEN** darf die Audioübertragungsverzögerung maximal 500 ms betragen
