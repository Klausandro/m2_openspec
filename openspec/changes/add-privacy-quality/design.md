# Design

## Context

Siehe proposal.md – Why. Der Prototyp ist eine Angular-Web-App mit einem simulierten Backend (`src/app/mock-backend.ts`), das M2-Konten, Chats, Chat-Nachrichten, verbundene E-Mail-Konten und E-Mails als Signals hält und unter dem Schlüssel `m2-prototyp` im `localStorage` persistiert. Es existieren die Seiten `login`, `register`, `reset-password` und `chats`; eine Profilseite gibt es noch nicht. Die neuen Anforderungen betreffen Datenschutz (DSGVO Art. 13, 17), Sicherheit (RB-03) sowie messbare Performance-, Usability- und Qualitätsziele.

## Goals / Non-Goals

**Goals:**
- Datenschutz- und Sicherheitsanforderungen im Prototyp sichtbar und erprobbar machen (Kontolöschung, Hinweis vor dem Verbinden, Passwortregel).
- Nicht-funktionale Anforderungen mit konkretem Messwert und beschriebenem Prüfverfahren in den Specs festhalten.

**Non-Goals:**
- Keine echte Server-seitige Löschung, kein echter OAuth-Zugriff auf Gmail/Outlook und keine echte Videoübertragung – der Prototyp simuliert diese Vorgänge mit Mock-Daten.
- Kein reales Performance- oder Usability-Messsystem; die Prüfverfahren beschreiben, wie gemessen würde, und werden nicht automatisiert.

## Decisions

- **Kontolöschung über den zentralen Zustand (Art. 17):** „M2-Konto löschen“ entfernt das M2-Konto und alle daran hängenden personenbezogenen Daten (Chats, Chat-Nachrichten, verbundene E-Mail-Konten, E-Mails der Benutzer:in) aus dem `GespeicherterZustand` und schreibt den bereinigten Zustand in den `localStorage`; anschließend wird die Benutzer:in abgemeldet. Alternative „nur als gelöscht markieren“ verworfen, weil Art. 17 die tatsächliche Löschung der personenbezogenen Daten verlangt.
- **Auskunft über gespeicherte Daten (Begleitung zu Art. 17):** Die Profilseite zeigt die zum M2-Konto gespeicherten personenbezogenen Daten lesend an (Anzeigename, Benutzername, Telefonnummer, Profilbild, E-Mail-Adresse). Das macht transparent, was eine Löschung entfernt; eine eigene Spec-Requirement ist dafür laut Auftrag nicht vorgesehen.
- **Hinweis vor dem Verbinden als Bestätigungsschritt (Art. 13):** Das Verbinden eines E-Mail-Kontos wird um einen vorgeschalteten Hinweisdialog ergänzt, der auflistet, auf welche Daten M2 zugreift. Erst nach Bestätigung läuft der bestehende Verbinden-Ablauf weiter; bei Ablehnung wird nichts verbunden. Die bestehende Requirement „E-Mail-Konto verbinden“ bleibt unverändert, der Hinweis ist eine eigene, vorgelagerte Requirement.
- **Passwortregel zentral im MockBackend (RB-03):** Die Mindestlänge von 10 Zeichen wird an einer Stelle geprüft und sowohl bei der Registrierung als auch beim Zurücksetzen angewandt, damit die Regel nicht an zwei Stellen auseinanderlaufen kann.
- **NFR mit Prüf-Scenario statt Implementierungsdetail:** Performance (Chat-Liste 100 Chats < 1 s), Usability (4/5 Testpersonen < 60 s) und Qualität (Videoanruf ≥ 720p ab 2 Mbit/s) werden als Requirements mit konkretem Messwert und je einem Scenario formuliert, das das Messverfahren beschreibt. So bleiben sie prüfbar, ohne eine bestimmte technische Umsetzung vorzuschreiben.

## Risks / Trade-offs

- [Kontolöschung lässt verwaiste Daten zurück, wenn nicht alle Bezüge erfasst werden] → Löschung an einer Stelle über den gesamten `GespeicherterZustand` führen und beim Entfernen alle Entitäten der Benutzer:in einbeziehen.
- [NFR-Messwerte sind im reinen Prototyp nicht automatisiert nachweisbar] → Die Scenarien beschreiben das Prüfverfahren (Referenzgerät, Usability-Test, Auflösungsmessung); der Nachweis erfolgt außerhalb des Prototyps.
- [Zusätzlicher Bestätigungsschritt beim Verbinden erhöht die Klickzahl] → bewusst in Kauf genommen, da Art. 13 die Information vor der Verarbeitung verlangt.

## Open Questions

Keine.
