# Proposal

## Why

M2 verarbeitet personenbezogene Daten und muss die DSGVO (RB-01) einhalten; bisher fehlen Anforderungen zum Löschen des M2-Kontos (Art. 17) und zur Information vor dem Verbinden eines E-Mail-Kontos (Art. 13). Zudem sind zentrale Qualitätsziele (Sicherheit, Performance, Usability, Anrufqualität) bislang nur als Features beschrieben, aber nicht mit prüfbaren Messwerten als nicht-funktionale Anforderungen festgehalten.

## What Changes

- Neue Requirement **„M2-Konto löschen“** (account, DSGVO Art. 17): Benutzer:innen können ihr M2-Konto auf der Profilseite löschen; dabei werden alle personenbezogenen Daten gelöscht.
- Neue Requirement **„Hinweis vor dem Verbinden eines E-Mail-Kontos“** (mail, DSGVO Art. 13): Vor dem Verbinden zeigt M2 einen Hinweis, auf welche Daten M2 zugreift; das E-Mail-Konto wird erst nach Bestätigung verbunden.
- Neue Requirement **„Passwort-Mindestlänge“** (account, nicht-funktional/Sicherheit, RB-03): Ein Passwort muss mindestens 10 Zeichen lang sein.
- Neue Requirement **„Ladezeit der Chat-Liste“** (messaging, nicht-funktional/Performance): Eine Chat-Liste mit 100 Chats wird innerhalb von 1 Sekunde angezeigt.
- Neue Requirement **„Erste Chat-Nachricht nach Registrierung“** (messaging, nicht-funktional/Usability): Mindestens 4 von 5 Testpersonen senden ihre erste Chat-Nachricht innerhalb von 60 Sekunden nach der Registrierung.
- Neue Requirement **„Videoqualität bei Videoanruf“** (calls, nicht-funktional/Qualität, F-06): Ein Videoanruf wird ab einer Bandbreite von 2 Mbit/s mit mindestens 720p übertragen.

Alle Änderungen sind ausschließlich **ADDED** Requirements; bestehende Requirements werden nicht geändert oder entfernt.

## Capabilities

### New Capabilities

Keine. Die neuen Anforderungen erweitern bestehende Capabilities.

### Modified Capabilities

- `account`: Zwei neue Requirements – „M2-Konto löschen“ (DSGVO Art. 17) und „Passwort-Mindestlänge“ (Sicherheit, RB-03).
- `mail`: Eine neue Requirement – „Hinweis vor dem Verbinden eines E-Mail-Kontos“ (DSGVO Art. 13).
- `messaging`: Zwei neue Requirements – „Ladezeit der Chat-Liste“ (Performance) und „Erste Chat-Nachricht nach Registrierung“ (Usability).
- `calls`: Eine neue Requirement – „Videoqualität bei Videoanruf“ (Qualität, F-06).

## Impact

- **Specs:** Delta in `openspec/specs/account/spec.md` (2 ADDED), `openspec/specs/mail/spec.md` (1 ADDED), `openspec/specs/messaging/spec.md` (2 ADDED) und `openspec/specs/calls/spec.md` (1 ADDED).
- **Prototyp (`project/`):** Profilseite mit „Profil bearbeiten“, „M2-Konto löschen“ und „Auskunft über gespeicherte Daten“; Durchsetzung der Passwort-Mindestlänge bei Registrierung und Zurücksetzen; Hinweisdialog mit Bestätigung vor dem Verbinden eines E-Mail-Kontos.
- **Glossar:** Keine Änderung nötig; die verwendeten Begriffe (M2-Konto, Profil, Personenbezogene Daten, Passwort, Chat-Liste, E-Mail-Konto, Anruf) sind bereits definiert.

## Review

- **Reviewer:in: Rauer Marcel**
- **Datum: 10.12.2026**
- **Änderungen:**
- Die Requirements wurden gelesen und geprüft.
- Bei dem Requirement für die Ladezeit der Chat-Liste wurde die maximale Ladezeit von 1 auf 2 Sekunden erhöht.
- Ein weiteres Requirement und Scenario, welches sich auf die Verzögerung bei einem Audio-Call bezieht, wurde hinzugefügt.
- Die restlichen Requirements sind einleuchtend und die Scenarien sind passend.
