# mail Spec Delta

## ADDED Requirements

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
