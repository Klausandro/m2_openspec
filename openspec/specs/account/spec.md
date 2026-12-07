# account Specification

## Purpose
Registrierung von M2-Konten, Anmeldung bei M2 und Verwaltung des Profils.

## Requirements

### Requirement: M2-Konto registrieren
M2 SHALL einer Person ermöglichen, mit Anzeigename, Benutzername, Telefonnummer, Passwort und optional einem Profilbild ein M2-Konto zu registrieren.

Quelle: F-01 (abgeleitet) · Marktrecherche (WhatsApp, Telegram)

#### Scenario: Registrierung ohne Profilbild
- **WHEN** eine Person auf der Registrierungsseite Anzeigename, Benutzername, Telefonnummer und Passwort eingibt und die Registrierung bestätigt
- **THEN** legt M2 ein M2-Konto mit zugehörigem Profil ohne Profilbild an und zeigt die Chats der Benutzerin oder des Benutzers an

#### Scenario: Registrierung mit Profilbild
- **WHEN** eine Person auf der Registrierungsseite zusätzlich ein Profilbild auswählt und die Registrierung bestätigt
- **THEN** legt M2 ein M2-Konto an und zeigt das ausgewählte Profilbild im Profil an

### Requirement: Anmelden
M2 SHALL Benutzer:innen ermöglichen, sich mit Benutzername und Passwort bei M2 anzumelden.

Quelle: F-01 (abgeleitet) · Marktrecherche (Telegram)

#### Scenario: Anmeldung erfolgreich
- **WHEN** Benutzer:in auf der Anmeldeseite den registrierten Benutzernamen und das zugehörige Passwort eingibt
- **THEN** zeigt M2 die Chats der Benutzerin oder des Benutzers an

### Requirement: Profil bearbeiten
M2 SHALL angemeldeten Benutzer:innen ermöglichen, Anzeigename, Profilbild und E-Mail-Adresse in ihrem Profil zu ändern.

Quelle: F-01 · Marktrecherche (WhatsApp)

#### Scenario: Profilbild ändern
- **WHEN** Benutzer:in in den Profileinstellungen ein neues Profilbild auswählt und speichert
- **THEN** zeigt M2 das neue Profilbild im Profil an