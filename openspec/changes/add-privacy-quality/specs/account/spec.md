# account Spec Delta

## ADDED Requirements

### Requirement: M2-Konto löschen
M2 SHALL angemeldeten Benutzer:innen ermöglichen, ihr M2-Konto auf der Profilseite zu löschen, wobei alle personenbezogenen Daten gelöscht werden.

Quelle: F-01 (abgeleitet) · RB-01 DSGVO Art. 17

#### Scenario: M2-Konto löschen
- **WHEN** Benutzer:in auf der Profilseite „M2-Konto löschen“ wählt und die Löschung bestätigt
- **THEN** löscht M2 das M2-Konto samt allen personenbezogenen Daten und meldet die Benutzer:in ab

#### Scenario: Löschung abbrechen
- **WHEN** Benutzer:in auf der Profilseite „M2-Konto löschen“ wählt, die Löschung aber nicht bestätigt
- **THEN** löscht M2 das M2-Konto nicht und behält alle personenbezogenen Daten bei

### Requirement: Passwort-Mindestlänge
M2 SHALL nur Passwörter mit mindestens 10 Zeichen akzeptieren.

Quelle: F-01 (abgeleitet) · RB-03 IT-Sicherheit

#### Scenario: Passwort zu kurz bei der Registrierung
- **WHEN** eine Person bei der Registrierung ein Passwort mit weniger als 10 Zeichen eingibt und die Registrierung bestätigt
- **THEN** legt M2 kein M2-Konto an und zeigt den Hinweis an, dass das Passwort mindestens 10 Zeichen lang sein muss

#### Scenario: Passwort mit ausreichender Länge akzeptieren
- **WHEN** eine Person bei der Registrierung ein Passwort mit mindestens 10 Zeichen eingibt und die Registrierung bestätigt
- **THEN** akzeptiert M2 das Passwort und legt das M2-Konto an

#### Scenario: Zu kurzes neues Passwort beim Zurücksetzen
- **WHEN** Benutzer:in beim Zurücksetzen des Passworts ein neues Passwort mit weniger als 10 Zeichen setzen möchte
- **THEN** speichert M2 das neue Passwort nicht und zeigt den Hinweis an, dass das Passwort mindestens 10 Zeichen lang sein muss
