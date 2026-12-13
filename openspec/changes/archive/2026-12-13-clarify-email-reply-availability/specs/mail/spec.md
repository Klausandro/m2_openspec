
# mail Spec Delta

## MODIFIED Requirements

### Requirement: Im E-Mail-Chat antworten
M2 SHALL Benutzer:innen ermöglichen, im E-Mail-Chat direkt auf eine empfangene E-Mail zu antworten.

Quelle: F-13 · Eigene Idee (Übung 2)

#### Scenario: Antwort im E-Mail-Chat verfassen
- **WHEN** Benutzer:in in einem E-Mail-Chat bei einer empfangenen E-Mail „Antworten“ wählt, einen Text eingibt und „Senden“ wählt
- **THEN** versendet M2 die Antwort als E-Mail an die E-Mail-Adresse des E-Mail-Chats und zeigt sie als gesendete Nachrichtenblase im E-Mail-Chat an

#### Scenario: Antwort mit „Re: “-Betreff über das empfangende E-Mail-Konto versenden
- **WHEN** Benutzer:in im E-Mail-Chat auf eine empfangene E-Mail antwortet
- **THEN** versendet M2 die Antwort mit dem Betreff „Re: “ gefolgt vom ursprünglichen Betreff über das verbundene E-Mail-Konto, über das die beantwortete E-Mail empfangen wurde

#### Scenario: Antworten auf E-Mails in einem zusammengeführten E-Mail-Chat
- **WHEN** der Benutzer eine bestimmte eingegangene E-Mail auswählt und darauf antwortet
- **THEN** versendet M2 die Antwort als E-Mail und ordnet sie der ausgewählten E-Mail als Antwort zu

- **WHEN** der Benutzer eine Nachricht im zusammengeführten E-Mail-Chat verfasst, ohne zuvor eine bestimmte E-Mail als Antwort auszuwählen
- **THEN** versendet M2 die Nachricht als Antwort auf die zuletzt eingegangene E-Mail

#### Scenario: Kein Antwortfeld ohne empfangene E-Mail
- **WHEN** Benutzer:in einen E-Mail-Chat öffnet, in dem nur gesendete E-Mails vorhanden sind
- **THEN** zeigt M2 das Eingabefeld „Antwort schreiben“ nicht an

#### Scenario: Antwortfeld bei empfangener E-Mail verfügbar
- **WHEN** Benutzer:in einen E-Mail-Chat öffnet, in dem mindestens eine empfangene E-Mail vorhanden ist
- **THEN** zeigt M2 das Eingabefeld „Antwort schreiben“ an
