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

#### Scenario: Benutzername bereits vergeben
- **WHEN** eine Person bei der Registrierung einen Benutzernamen eingibt, der bereits für ein bestehendes M2-Konto vergeben ist, und die Registrierung bestätigt
- **THEN** legt M2 kein M2-Konto an und zeigt den Hinweis an, dass der Benutzername bereits vergeben ist

### Requirement: Anmelden
M2 SHALL Benutzer:innen ermöglichen, sich mit Benutzername und Passwort bei M2 anzumelden.

Quelle: F-01 (abgeleitet) · Marktrecherche (Telegram)

#### Scenario: Anmeldung erfolgreich
- **WHEN** Benutzer:in auf der Anmeldeseite den registrierten Benutzernamen und das zugehörige Passwort eingibt
- **THEN** zeigt M2 die Chats der Benutzerin oder des Benutzers an

#### Scenario: Falsche Anmeldedaten
- **WHEN** Benutzer:in auf der Anmeldeseite einen Benutzernamen und ein Passwort eingibt, die nicht zu einem M2-Konto passen
- **THEN** meldet M2 die Benutzer:in nicht an und zeigt den Hinweis an, dass Benutzername oder Passwort falsch sind

#### Scenario: Passwort zurücksetzen nach dem dritten Fehlversuch anbieten
- **WHEN** Benutzer:in sich zum dritten Mal in Folge mit falschen Anmeldedaten anzumelden versucht
- **THEN** zeigt M2 zusätzlich zum Hinweis die Aktion "Passwort zurücksetzen" an

### Requirement: Passwort zurücksetzen
M2 SHALL Benutzer:innen ermöglichen, ihr Passwort über einen SMS-Code an die im Profil hinterlegte Telefonnummer zurückzusetzen.

Quelle: F-01 (abgeleitet) · Marktrecherche (WhatsApp, Telegram)

#### Scenario: Passwort mit SMS-Code zurücksetzen
- **WHEN** Benutzer:in "Passwort zurücksetzen" wählt, ihren Benutzernamen angibt, den per SMS an die im Profil hinterlegte Telefonnummer gesendeten Code eingibt und ein neues Passwort setzt
- **THEN** speichert M2 das neue Passwort und ermöglicht die Anmeldung mit dem neuen Passwort

#### Scenario: Falscher SMS-Code
- **WHEN** Benutzer:in beim Zurücksetzen einen SMS-Code eingibt, der nicht mit dem gesendeten Code übereinstimmt
- **THEN** ändert M2 das Passwort nicht und zeigt den Hinweis an, dass der Code falsch ist

#### Scenario: Passwort zurücksetzen direkt am Anmeldebildschirm
- **WHEN** Benutzer:in den Anmeldebildschirm öffnet
- **THEN** zeigt M2 zusätzlich zu den Anmeldefeldern dauerhaft die Option „Passwort zurücksetzen“ an

#### Scenario: SMS-Code abgelaufen
- **WHEN** Benutzer:in beim Zurücksetzen des Passworts einen SMS-Code eingibt, dessen Gültigkeitsdauer überschritten wurde
- **THEN** ändert M2 das Passwort nicht und zeigt einen Hinweis an, dass der SMS-Code abgelaufen ist

#### Scenario: Neuen SMS-Code anfordern
- **WHEN** Benutzer:in einen abgelaufenen SMS-Code verwendet und „Neuen Code anfordern“ auswählt
- **THEN** stellt M2 einen neuen SMS-Code zur Verfügung und setzt dessen Gültigkeitsdauer erneut in Gang

### Requirement: Profil bearbeiten
M2 SHALL angemeldeten Benutzer:innen ermöglichen, Anzeigename, Profilbild und E-Mail-Adresse in ihrem Profil zu ändern.

Quelle: F-01 · Marktrecherche (WhatsApp)

#### Scenario: Profilbild ändern
- **WHEN** Benutzer:in in den Profileinstellungen ein neues Profilbild auswählt und speichert
- **THEN** zeigt M2 das neue Profilbild im Profil an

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
