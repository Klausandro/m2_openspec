# Tasks

## 1. Projekt-Setup

- [ ] 1.1 Angular-Projekt für die Web-App anlegen und verifizieren, dass `ng serve` die App ohne Fehler startet
- [ ] 1.2 Tailwind CSS einbinden und mit einer Testklasse (z. B. farbiger Button) verifizieren, dass Tailwind-Styles wirken

## 2. Simuliertes Backend

- [ ] 2.1 `MockBackendService` anlegen, der M2-Konten, Chats und Chat-Nachrichten als Mock-Daten hält und im `localStorage` persistiert; verifizieren, dass Daten nach einem Seiten-Reload erhalten bleiben
- [ ] 2.2 Umschaltbaren Verbindungszustand (online/offline) im Service ergänzen und verifizieren, dass er über einen Schalter in der Oberfläche umgestellt werden kann

## 3. Registrierung

- [ ] 3.1 Registrierungsseite mit Anzeigename, Benutzername, Telefonnummer, Passwort und optionalem Profilbild umsetzen; verifizieren, dass nach Bestätigung ein M2-Konto angelegt wird und die Chat-Liste erscheint (Scenario „Registrierung ohne Profilbild“/„mit Profilbild“)
- [ ] 3.2 Fehlerfall „Benutzername bereits vergeben“ umsetzen: kein M2-Konto anlegen und Hinweis anzeigen; verifizieren durch Registrierung mit einem bereits vergebenen Benutzernamen (Scenario „Benutzername bereits vergeben“)

## 4. Anmeldung und Passwort zurücksetzen

- [ ] 4.1 Anmeldeseite mit Benutzername und Passwort umsetzen; verifizieren, dass korrekte Anmeldedaten die Chat-Liste anzeigen (Scenario „Anmeldung erfolgreich“)
- [ ] 4.2 Fehlerfall „Falsche Anmeldedaten“ umsetzen: nicht anmelden und Hinweis anzeigen; verifizieren durch Anmeldung mit falschem Passwort (Scenario „Falsche Anmeldedaten“)
- [ ] 4.3 Fehlversuchszähler pro Benutzername im Service führen und ab dem dritten Fehlversuch die Aktion „Passwort zurücksetzen“ anzeigen; verifizieren, dass die Aktion nach dem dritten falschen Versuch erscheint (Scenario „Passwort zurücksetzen nach dem dritten Fehlversuch anbieten“)
- [ ] 4.4 „Passwort zurücksetzen“ per SMS-Code an die im Profil hinterlegte Telefonnummer umsetzen (Code wird im Prototyp angezeigt statt versendet); verifizieren, dass mit korrektem Code ein neues Passwort gesetzt und die Anmeldung damit möglich ist, und dass ein falscher Code das Passwort nicht ändert (Scenarios „Passwort mit SMS-Code zurücksetzen“ und „Falscher SMS-Code“)

## 5. Chat-Nachricht senden

- [ ] 5.1 Chat-Ansicht umsetzen, in der eine angemeldete Benutzer:in eine andere per Benutzername findet und eine Chat-Nachricht sendet; verifizieren, dass ein Einzelchat angelegt und die Chat-Nachricht angezeigt wird (Scenario „Ersten Einzelchat beginnen“)
- [ ] 5.2 Fehlerfall „Senden ohne Internetverbindung“ umsetzen: bei ausgeschaltetem Verbindungszustand die Chat-Nachricht als „nicht gesendet“ markieren; verifizieren durch Senden im Offline-Zustand (Scenario „Senden ohne Internetverbindung“)
- [ ] 5.3 Automatisches Senden umsetzen: sobald der Verbindungszustand wieder online ist, als „nicht gesendet“ markierte Chat-Nachrichten automatisch senden und die Markierung entfernen; verifizieren durch Umschalten auf online (Scenario „Automatisches Senden nach Wiederherstellung der Verbindung“)

## 6. Abnahme

- [ ] 6.1 Durchgängigen Ablauf prüfen: Registrierung (inkl. vergebener Benutzername) → Anmeldung (inkl. falscher Anmeldedaten und Passwort zurücksetzen) → Chat-Nachricht senden (inkl. offline und automatischem Senden) in einem Durchlauf in der Web-App nachvollziehen

## Workflow follow-up

- Change nach erfüllten Review-Anforderungen des Projekts archivieren (`openspec archive refine-core-features`).
- Archiviertes Ergebnis prüfen (`openspec validate`).
