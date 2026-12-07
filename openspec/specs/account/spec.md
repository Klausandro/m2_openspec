# account Specification

## Purpose
Für das erstellen und daraus entstehenden Umgang mit Accounts auf der M2-Platform.

## Requirements

### Requirement: Registrierung
M2 SHALL die Möglichkeit geben einem neuen Nutzer zu registrieren damit er sich später anmelden kann. 

Quelle: F-01 

#### Scenario: Neuer Benutzer
- **WHEN** sich auf der login Seite ein Nutzer findet welcher einen Account erstellen möchte
- **THEN** soll er durch klicken auf einen link zur Registrierungsseite gelangen und dort das Form (Namen,Telefonnummer, passwort und optional Profilbild und email) zur Registrierung auszufüllen zu können.

### Requirement: login
M2 SHALL die Möglichkeit bieten das bestehende Nutzer sich einloggen können um ihre chats zu sehen. 

Quelle: F-01 

#### Scenario: login erfolgreich
- **WHEN** Nutzer sich mit seinem username und passwort anmeldet
- **THEN** soll er zur Startseite gebracht werden.

#### Scenario: login falsch
- **WHEN** Nutzer sich mit seinem username oder Telefonnummer und passwort anmeldet und diese falsch sind
- **THEN** soll er darüber informiert werden und in beim 3ten falsch eingeben soll im Angeboten werden wenn er das passwort vergessen hat es zurückzusetzen. Dies passiert über SMS an die telefonnummer. 

### Requirement: Profil ansehen und bearbeiten
M2 SHALL die Möglichkeiten bieten das sich Nutzer im eingeloggt Zustand ihr Profil ansehen können und dieses auch ändern können. 

Quelle: F-01 

#### Scenario: Profilbild
- **WHEN** der Nutzer sein Profilbild ansehen oder ändern will
- **THEN** soll er dies in den profil einstellungen sehen und machen können

