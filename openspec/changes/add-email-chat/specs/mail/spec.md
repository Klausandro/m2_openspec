# mail Spec Delta

## ADDED Requirements

### Requirement: E-Mail-Chat anzeigen
M2 SHALL für den E-Mail-Verkehr mit einer E-Mail-Adresse einen eigenen E-Mail-Chat in der Chat-Liste anzeigen.

Quelle: F-13 · Eigene Idee (Übung 2)

#### Scenario: E-Mail-Chat in der Chat-Liste anzeigen
- **WHEN** für eine E-Mail-Adresse E-Mail-Verkehr über ein verbundenes E-Mail-Konto besteht
- **THEN** zeigt M2 für diese E-Mail-Adresse einen eigenen E-Mail-Chat in der Chat-Liste an und kennzeichnet ihn mit dem Hinweis „E-Mail“

#### Scenario: E-Mail-Chat getrennt vom Chat derselben Person
- **WHEN** zu derselben Person sowohl ein Chat als auch E-Mail-Verkehr mit ihrer E-Mail-Adresse besteht
- **THEN** zeigt M2 den Chat und den E-Mail-Chat getrennt als zwei eigene Einträge in der Chat-Liste an

#### Scenario: E-Mails mehrerer verbundener E-Mail-Konten zusammenführen
- **WHEN** E-Mails mit derselben E-Mail-Adresse über mehrere verbundene E-Mail-Konten ausgetauscht wurden
- **THEN** führt M2 diese E-Mails in einem einzigen E-Mail-Chat für diese E-Mail-Adresse zusammen

### Requirement: E-Mail-Chat öffnen
M2 SHALL beim Auswählen eines E-Mail-Chats die E-Mails mit dieser E-Mail-Adresse chronologisch als Nachrichtenblasen anzeigen.

Quelle: F-13 · Eigene Idee (Übung 2)

#### Scenario: E-Mails chronologisch anzeigen
- **WHEN** Benutzer:in einen E-Mail-Chat in der Chat-Liste auswählt
- **THEN** zeigt M2 die E-Mails mit dieser E-Mail-Adresse chronologisch an und stellt jede E-Mail als eigene Nachrichtenblase dar

#### Scenario: Betreff und Text in der Nachrichtenblase anzeigen
- **WHEN** M2 eine E-Mail als Nachrichtenblase in einem E-Mail-Chat anzeigt
- **THEN** zeigt M2 den Betreff fett als erste Zeile und darunter den Text der E-Mail an und blendet zitierte frühere E-Mails aus

#### Scenario: Gesendete und empfangene E-Mails ausrichten
- **WHEN** M2 die E-Mails eines E-Mail-Chats anzeigt
- **THEN** stellt M2 gesendete E-Mails rechtsbündig und empfangene E-Mails linksbündig dar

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

## MODIFIED Requirements

### Requirement: E-Mail lesen
M2 SHALL Benutzer:innen ermöglichen, eingehende E-Mails ihrer verbundenen E-Mail-Konten in M2 zu lesen.

Quelle: F-11 · Eigene Idee (Übung 1)

#### Scenario: Neue E-Mail eingegangen
- **WHEN** in einem verbundenen E-Mail-Konto eine neue E-Mail eingeht
- **THEN** zeigt M2 die E-Mail im E-Mail-Chat der Absenderadresse als ungelesen an

#### Scenario: E-Mail öffnen
- **WHEN** Benutzer:in eine E-Mail auswählt
- **THEN** zeigt M2 Absender, Betreff und Inhalt der E-Mail an
