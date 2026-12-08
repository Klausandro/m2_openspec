# messaging Specification

## Purpose
Benutzer können untereinander chatten und dort Bilder versenden sowie Sprachnachrichten und auch gleich Sprache in Text umwandeln. 
## Requirements

### Requirement: Nachtichten senden 
M2 SHALL die Möhglichkeit geben einen Chat mit anderen Benutzern zu führen. 

Quelle: F-02 · Marktrecherche(WhatsApp)

#### Scenario: 1on1 
- **WHEN** Ein Benutzer in der Suchleiste denn anderen Benutzer sucht und diesem eine NAchricht sendet 
- **THEN** Wird ein Chatfenseter angelegt in welchem die erste NAchticht steht und der Chat wird in die Übersicht angefügt. 
#### Scenario: Gruppe 
- **WHEN** Ein Benutzer mehrere andere Benutzer zu einer Gruppe hinzufügt
- **THEN** Wird ein Chatfenseter angelegt in welchem alle Benutzer als Gruppe NAchtichten austauschen können, dieser wird in die Übersicht angefügt. 

### Requirement: Bilder und Datein versenden
M2 SHALL die Möglichkeit geben Bilder und andere Datein in den Chat zu senden, um diese mit anderen Benutzern zu teilen 

Quelle: F-04 · Marktrecherche(Telegram)

#### Scenario: Bild senden
- **WHEN** der Benutzer wählt aus ein Bild aufzunehmen oder aus der Galerie zu senden. 
- **THEN** geht ein Menü zum Bearbeiten des Bildes auf bevor es durch klicken auf senden, abgesendet wird. 

#### Scenario: Datei absenden 
- **WHEN** der Benutzer im Chat auswählt eine Datei abzusenden
- **THEN** soll diese hochgeladen werden und für alle im Chat abrufbar sein. 

### Requirement: Sprachfeatures
M2 SHALL soll die Möglichkeit geben Sprach input entgegen zu nehmen und zu verarbeiten.

Quelle: F-05 & F-07 · Interview 1

#### Scenario: Sprachnachricht
- **WHEN** der Benutzer eine Sprachnachricht für sein gegenüber aufzeichnet.
- **THEN** soll diese in den Chat gesendet werden und für andere Benutzer abhörbar sein 

#### Scenario: Stimme zu text 
- **WHEN** Der Benutzer eine Sprachnachticht in Textform sehen will oder als Eingabe nicht die Tatatur verwenden möchte
- **THEN** wird dies automatisch zum umwandeln angeboten und kann mit einem einfachen klick angewendet werden 
