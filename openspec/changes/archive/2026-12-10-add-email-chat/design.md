# Design

## Context

Der Prototyp ist eine Angular-Web-App mit Tailwind CSS und einem simulierten Backend (`MockBackend`, Signals + `localStorage`, siehe `project/src/app/mock-backend.ts`). Bisher kennt der Prototyp M2-Konten, Chats und Chat-Nachrichten, aber keine E-Mail-Konten und keine E-Mails. F-13 (E-Mail-Chat) und die Weiterleitung als E-Mail (F-12) bauen auf diesen bestehenden Strukturen auf. Motivation: siehe proposal.md – Why.

## Goals / Non-Goals

**Goals**
- E-Mails nach E-Mail-Adresse zu E-Mail-Chats gruppieren und in derselben Chat-Liste wie die Chats anzeigen.
- E-Mails als Nachrichtenblasen darstellen (Betreff fett, Text darunter, zitierte frühere E-Mails ausgeblendet, gesendet rechts / empfangen links).
- Antworten im E-Mail-Chat als „Re: “-E-Mail über das empfangende verbundene E-Mail-Konto.
- Weiterleitung einer Chat-Nachricht als E-Mail (F-12) im Prototyp.

**Non-Goals**
- Keine echte Anbindung an einen E-Mail-Provider (IMAP/SMTP); E-Mail-Konto verbinden und E-Mail-Versand werden vollständig simuliert.
- Keine neue E-Mail-Liste-Oberfläche; eingehende E-Mails erscheinen im E-Mail-Chat (vgl. MODIFIED „E-Mail lesen“).
- Keine Verschlüsselung von E-Mails (E2EE betrifft nur Chat-Nachrichten).

## Decisions

### Datenmodell (`models.ts`)
Neue Interfaces ergänzen die bestehenden:
- `EmailKonto { id; adresse; provider: 'Gmail' | 'Outlook'; }` – ein simuliertes verbundenes E-Mail-Konto, zugeordnet zur angemeldeten Benutzer:in.
- `Email { id; kontoId; vonAdresse; anAdresse; betreff; text; zitat?; richtung: 'gesendet' | 'empfangen'; zeitpunkt; gelesen; }` – eine einzelne E-Mail. `zitat` hält den zitierten Verlauf früherer E-Mails und wird in der Anzeige ausgeblendet.

Begründung: getrennte Typen `Email`/`EmailKonto` statt Wiederverwendung von `ChatNachricht`, weil eine E-Mail laut Glossar keine Chat-Nachricht ist (unterschiedliche Felder: Betreff, E-Mail-Adresse, Konto).

### Gruppierung zu E-Mail-Chats
Ein E-Mail-Chat ist kein persistiertes Objekt, sondern wird **abgeleitet**: `MockBackend` gruppiert alle `Email` der angemeldeten Benutzer:in über ihre verbundenen E-Mail-Konten nach der Gegenstellen-Adresse (bei empfangenen `vonAdresse`, bei gesendeten `anAdresse`). Jede Gruppe ergibt einen E-Mail-Chat als `computed()`-Signal. Dadurch werden E-Mails derselben Adresse aus mehreren verbundenen E-Mail-Konten automatisch in einem E-Mail-Chat zusammengeführt, und der E-Mail-Chat bleibt unabhängig vom (benutzernamenbasierten) Chat mit derselben Person.

### Darstellung (Ausblenden zitierter E-Mails)
In der Nachrichtenblase wird nur `betreff` (fett, erste Zeile) und `text` angezeigt; das Feld `zitat` wird nicht gerendert (ausgeblendet). Ausrichtung über eine Style-/Class-Bindung anhand von `richtung` (`gesendet` → rechtsbündig, `empfangen` → linksbündig). Die Chat-Liste führt Chats und E-Mail-Chats gemeinsam; E-Mail-Chats tragen den sichtbaren Hinweis „E-Mail“.

### Antworten
`MockBackend.emailAntworten(email, text)` erzeugt eine neue `Email` mit `betreff = 'Re: ' + ursprünglicher Betreff` (ohne doppeltes „Re: “ zu erzwingen – es wird einfach vorangestellt), `kontoId` = Konto der beantworteten E-Mail (das empfangende verbundene E-Mail-Konto), `richtung: 'gesendet'`, und legt die vorherige E-Mail als `zitat` ab. Sie erscheint anschließend als gesendete Nachrichtenblase im selben E-Mail-Chat.

### Weiterleitung als E-Mail (F-12)
Wird wie F-13 über denselben simulierten E-Mail-Versand umgesetzt: eine Chat-Nachricht erzeugt eine `Email` mit dem Chat-Text; ohne verbundenes E-Mail-Konto erscheint der Hinweis mit Angebot zum Verbinden (bestehendes Spec-Verhalten).

### Persistenz
`EmailKonto[]` und `Email[]` werden zusätzlich in `GespeicherterZustand` aufgenommen und wie die übrigen Daten unter dem bestehenden `STORAGE_KEY` im `localStorage` gespeichert. Demo-Daten (`demoDatenAnlegen`) erhalten ein verbundenes E-Mail-Konto und einige Beispiel-E-Mails mehrerer Adressen, damit E-Mail-Chats ohne manuelles Anlegen sichtbar sind.

## Risks / Trade-offs

- [Abgeleitete E-Mail-Chats statt gespeicherter Chat-Objekte] → Bei vielen E-Mails wird bei jeder Anzeige neu gruppiert; für einen Prototyp mit Mock-Daten unkritisch.
- [Kein echter E-Mail-Provider] → Simulierter Empfang wird über eine Demo-/Testfunktion ausgelöst; das Verhalten „neue E-Mail erscheint im E-Mail-Chat“ bleibt dadurch prüfbar.

## Open Questions

Keine.
