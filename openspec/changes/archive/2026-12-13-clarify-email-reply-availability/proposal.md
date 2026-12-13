
# Proposal: Antwortfunktion im E-Mail-Chat verbessern

## Why

Beim manuellen Testen des M2Chat-Prototyps ist uns aufgefallen, dass das Eingabefeld "Antwort schreiben" auch dann angezeigt wird, wenn ein E-Mail-Chat nur gesendete E-Mails enthält.

Im E-Mail-Chat mit test@example.com waren nur weitergeleitete E-Mails vorhanden. Beim Versuch, eine Antwort zu senden, zeigte die Anwendung die Fehlermeldung "Keine empfangene E-Mail zum Antworten vorhanden".

Die bestehende Spezifikation beschreibt das Antworten auf empfangene E-Mails, aber nicht ausdrücklich das Verhalten, wenn keine empfangene E-Mail vorhanden ist.

## What Changes

- Das bestehende Requirement "Im E-Mail-Chat antworten" wird um ein Scenario ergänzt.
- Wenn ein E-Mail-Chat keine empfangene E-Mail enthält, wird das Eingabefeld "Antwort schreiben" nicht angezeigt.
- Sobald eine empfangene E-Mail vorhanden ist, steht die Antwortfunktion zur Verfügung.
- Das bisherige Antwortverhalten bei empfangenen E-Mails bleibt unverändert.

Als mögliche spätere Erweiterung könnte das Verfassen einer neuen E-Mail direkt innerhalb eines E-Mail-Chats ermöglicht werden. Diese Funktion ist nicht Bestandteil dieses Changes.

## Capabilities

### New Capabilities

Keine.

### Modified Capabilities

- `mail`: Ergänzung eines Scenarios zum bestehenden Requirement "Im E-Mail-Chat antworten".

## Impact

- OpenSpec: Anpassung der mail-Spezifikation.
- Prototyp: Kleine Anpassung der Anzeige des Antwortfeldes im E-Mail-Chat.
- Backend: Keine Änderung vorgesehen.

## Review

- **Reviewer:**
    Erich Kreuzinger 
- **Datum:**
    13.12.2026
- **Änderungen:**
    Dadurch das der Change aus dem manuellen testen enstanden ist sehe ich keine Probleme und finde denn Impact auch gerechtfertigt.
