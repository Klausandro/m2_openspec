# mail Specification

## Purpose
E-Mail Konten verbinden können, E-Mails versenden, empfangen und lesen. Chat Nachrichten als Mail senden. 

## Requirements

### Requirement: Bestehendes E-Mail Konto hinzufügen
M2 SHALL Benutzern die Möglichkeit geben sich mit bestehenden E-Mail Konten zu verbinden um deren Mails abzufragen und zu senden. 

Quelle: F-09 · eigene Idee (Übung 1)

#### Scenario: Konto hinzufügen
- **WHEN** ich als Benutzer in den einstellungen auf bestehendes MAil Konto hinzufügen klicke
- **THEN** soll ich nach angabe der login Daten diese Connection angezeigt bekommen und in denn Chats nutzen können. 

### Requirement: E-Mails versenden
M2 SHALL die Möglichkeit geben Mails mit einer der verknüpften Mails versenden zu können.

Quelle: F-10 · Eigene Idee (Übung 1)

#### Scenario: E-Mail erstellen
- **WHEN** Der Benutzer auf neue Email drückt 
- **THEN** soll er ein E-Mail Form mit ziel und quell Mail bekommen und auch seinen Inhalt hinzufügen können. 

### Requirement: E-Mail empfangen
M2 SHALL neue E-Mails anzeigen und zum lesen verfügbar machen.

Quelle: F-11 · Eigene Idee (Übung 1)

#### Scenario: E-Mail lesen 
- **WHEN** Benutzer eine neue E-Mail bekommt 
- **THEN** soll er diese öffnen können und deren inhalt lesen können


### Requirement: Chat-Nachtichten weiterleiten als Mail
M2 SHALL wenn der Benutzer eine E-Mail verknüpft hat die Möglichkeit geben eine Chat Nachticht als E-Mail zu versenden.

Quelle: F-12 · Eigene Idee (Übung 1)

#### Scenario: Chat Meddage
- **WHEN** Benutzer eine Nachticht als E-Mail weitersenden will
- **THEN** drückt er einfach auf diese und bekommt ein aktionsmenü dafür
