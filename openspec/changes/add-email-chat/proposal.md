# Proposal

## Why

Der E-Mail-Verkehr liegt in M2 bisher in einer separaten E-Mail-Liste und ist von den Chats getrennt. Das Begeisterungsmerkmal F-13 „E-Mail-Verläufe als Chat nutzen“ (Übung 2) soll den E-Mail-Verkehr mit einer E-Mail-Adresse als eigenen E-Mail-Chat in der vertrauten Chat-Oberfläche verfügbar machen und so Messenger und E-Mail enger zusammenführen.

## What Changes

- Neue Requirement **„E-Mail-Chat anzeigen“** (F-13): Für den E-Mail-Verkehr mit einer E-Mail-Adresse wird ein eigener, mit dem Hinweis „E-Mail“ gekennzeichneter E-Mail-Chat in der Chat-Liste angezeigt. Er erscheint getrennt vom Chat mit derselben Person, und E-Mails derselben E-Mail-Adresse aus allen verbundenen E-Mail-Konten werden in einem E-Mail-Chat zusammengeführt.
- Neue Requirement **„E-Mail-Chat öffnen“** (F-13): Beim Auswählen eines E-Mail-Chats werden die E-Mails chronologisch als eigene Nachrichtenblasen angezeigt (Betreff fett als erste Zeile, darunter der Text, zitierte frühere E-Mails ausgeblendet; gesendete E-Mails rechtsbündig, empfangene linksbündig).
- Neue Requirement **„Im E-Mail-Chat antworten“** (F-13): Benutzer:innen können im E-Mail-Chat direkt auf eine empfangene E-Mail antworten; die Antwort wird als E-Mail mit dem Betreff „Re: “ über das verbundene E-Mail-Konto versendet, über das die beantwortete E-Mail empfangen wurde.
- **MODIFIED** Requirement **„E-Mail lesen“** (F-11): Eine neu eingegangene E-Mail erscheint künftig im E-Mail-Chat der Absenderadresse statt in der E-Mail-Liste.

## Capabilities

### New Capabilities

Keine. F-13 erweitert die bestehende E-Mail-Funktionalität und wird in der bestehenden Capability `mail` abgebildet.

### Modified Capabilities

- `mail`: Drei neue Requirements für den E-Mail-Chat (F-13) werden ergänzt; die bestehende Requirement „E-Mail lesen“ (F-11) wird geändert.

## Impact

- **Specs:** Delta in `openspec/specs/mail/spec.md` (3 ADDED, 1 MODIFIED).
- **Prototyp (`project/`):** Simuliertes Verbinden eines E-Mail-Konts und Mock-E-Mails im `localStorage`; Gruppierung der E-Mails nach E-Mail-Adresse zu E-Mail-Chats in der Chat-Liste; Anzeige der E-Mails als Nachrichtenblasen inkl. Ausblenden zitierter E-Mails; Antworten im E-Mail-Chat; Weiterleitung einer Chat-Nachricht als E-Mail (F-12).
- **Glossar:** Keine Änderung nötig; die Begriffe E-Mail-Chat, Nachrichtenblase und Chat-Liste sind bereits definiert.

## Begründung der Änderung (MODIFIED „E-Mail lesen“, F-11)

Mit F-13 ist der E-Mail-Chat der zentrale Ort für den E-Mail-Verkehr mit einer E-Mail-Adresse. Damit eingehende E-Mails im selben Verlauf wie die übrigen E-Mails dieser Adresse sichtbar werden, erscheint eine neu eingegangene E-Mail im E-Mail-Chat der Absenderadresse statt in der getrennten E-Mail-Liste. Die Möglichkeit, eine E-Mail zu öffnen und Absender, Betreff und Inhalt zu lesen, bleibt unverändert erhalten.

## Review

<!-- Dieser Abschnitt wird von einem anderen Gruppenmitglied ausgefüllt, nicht von der KI. -->

- **Reviewer:in: Rauer Marcel**
- **Datum: 10.12.2026**
- **Änderungen:**
- Neuen Requirements und Scenarien wurde geprüft.
- 2 Neue Scenarien in den Delta Specs für mail, in einer wurde beschrieben wie das Verhalten definiert sein soll, wenn man auf eine Nachricht direkt antwortet in einem zusammengefügten E-Mail Chat, und im anderen Scenario wurde beschrieben wenn ich keine E-Mail Nachricht auswähle für eine Antwort.
