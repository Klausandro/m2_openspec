# Proposal

## Why

Die Specs aus Übung 1 beschreiben bisher nur den Erfolgsfall ("Happy Path") der Basismerkmale. Für den Prototyp und eine testbare Anforderungsbasis müssen die zentralen Features zusätzlich definieren, wie sich M2 bei Fehlern, Randfällen und Alternativszenarien verhält (Iteration 1).

## What Changes

- **account**: Fehlerfall "Benutzername bereits vergeben" bei der Registrierung; Fehlerfall "falsche Anmeldedaten" mit Hinweis und Angebot "Passwort zurücksetzen" nach dem dritten Fehlversuch; neue Requirement "Passwort zurücksetzen" per SMS-Code an die im Profil hinterlegte Telefonnummer.
- **messaging**: Chat-Nachricht ohne Internetverbindung als "nicht gesendet" markieren und automatisch senden, sobald die Verbindung wieder besteht; Medien, die die maximale Größe von 100 MB überschreiten, ablehnen; verweigerter Mikrofonzugriff des Browsers bei Sprachnachricht und Diktat.
- **mail**: Benutzer:in lehnt den Zugriff beim E-Mail-Provider ab; Weiterleitung als E-Mail ohne verbundenes E-Mail-Konto mit Hinweis und Angebot zum Verbinden; E-Mail mit Dateianhang versenden (Alternativszenario zu F-10).

## Capabilities

### New Capabilities

Keine. Diese Iteration erweitert ausschließlich bestehende Capabilities.

### Modified Capabilities

- `account`: MODIFIED "M2-Konto registrieren" (Fehlerszenario bereits vergebener Benutzername), MODIFIED "Anmelden" (Fehlerszenario falsche Anmeldedaten mit Angebot "Passwort zurücksetzen" nach dem dritten Fehlversuch), ADDED "Passwort zurücksetzen".
- `messaging`: MODIFIED "Chat-Nachricht senden" (Szenario ohne Internetverbindung), MODIFIED "Medien senden" (Szenario Überschreitung der maximalen Dateigröße), MODIFIED "Sprachnachricht senden" und MODIFIED "Chat-Nachricht diktieren" (Szenario verweigerter Mikrofonzugriff).
- `mail`: MODIFIED "E-Mail-Konto verbinden" (Szenario Zugriff abgelehnt), MODIFIED "E-Mail versenden" (Alternativszenario mit Dateianhang), MODIFIED "Weiterleitung als E-Mail" (Szenario ohne verbundenes E-Mail-Konto).

Begründung der MODIFIED Requirements: Bei allen MODIFIED Requirements bleibt die bestehende SHALL-Aussage unverändert; ergänzt werden ausschließlich zusätzliche Scenarios für Fehler-, Rand- und Alternativfälle (z. B. das Angebot "Passwort zurücksetzen" nach dem dritten Fehlversuch bei "Anmelden"). Es werden keine bestehenden Scenarios entfernt oder umformuliert.

## Impact

- Betroffene Specs: `openspec/specs/account/spec.md`, `openspec/specs/messaging/spec.md`, `openspec/specs/mail/spec.md`.
- Betroffene Features: F-01, F-02, F-04, F-05, F-07, F-09, F-10, F-12.
- Prototyp (Web-App, Angular, simuliertes Backend): Registrierung, Anmeldung und Chat-Nachricht senden inklusive der oben genannten Fehlerfälle (siehe design.md und tasks.md).

## Review

<!-- Dieser Abschnitt wird von einem anderen Gruppenmitglied ausgefüllt, nicht von der KI. -->

- **Reviewer:in:**
- **Datum:**
- **Änderungen:**
