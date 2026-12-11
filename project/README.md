
# M2Chat – Prototyp

## Beschreibung

M2Chat ist ein Prototyp für einen Messenger, der normale Chats und E-Mail-Funktionen kombiniert.

Die Anwendung wurde mit Angular entwickelt und verwendet ein Mock-Backend. Es gibt derzeit keine echte Backend-Datenbank oder Anbindung an Gmail und Outlook.

## Voraussetzungen

- Node.js und npm
- Ein Webbrowser

## Anwendung starten

Das Terminal im Hauptverzeichnis des Repositorys öffnen:

```bash
cd project
npm ci
npm start
```

Falls das Terminal bereits im Ordner `project` geöffnet ist, kann `cd project` übersprungen werden.

Anschließend die Anwendung im Browser öffnen:

http://localhost:4200/

## Demo-Benutzer

Für die Anmeldung stehen zwei Testbenutzer zur Verfügung:

| Benutzername | Passwort |
|---|---|
| anna | passwort123 |
| ben | passwort123 |

Diese Zugangsdaten sind nur für den Prototyp vorgesehen.

## Funktionen

Im Prototyp können unter anderem folgende Funktionen getestet werden:

- Anmeldung mit Demo-Benutzern
- Einzelchats erstellen und Nachrichten senden
- Nachrichten im Offline-Modus vormerken
- Automatisches Senden nach dem Wechsel auf Online
- Chat-Nachrichten als E-Mail weiterleiten
- E-Mail-Chats anzeigen und auf empfangene E-Mails antworten

## Datenspeicherung

Die Daten werden im localStorage des Browsers gespeichert.

Dadurch bleiben Nachrichten nach dem Schließen des Browsers erhalten. Auf anderen Computern sind diese Daten nicht automatisch verfügbar.

Die E-Mail-Funktionen verwenden Mock-Daten. Ein echter Versand über Gmail oder Outlook findet nicht statt.

## Tests

Die automatisierten Tests können im Ordner `project` mit folgendem Befehl gestartet werden:

```bash
npm test
```

Die manuellen Tests und der Vergleich mit den OpenSpec-Szenarien sind in `../docs/spec-abgleich.md` dokumentiert.
