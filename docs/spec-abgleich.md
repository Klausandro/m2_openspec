
# Spec-Abgleich – M2Chat Prototyp

## Manuelle Funktionstests

**Tester:** Omar  
**Datum:** 11.12.2026  
**Testumgebung:** Angular-Web-App, lokaler Browser, Mock-Daten

Die folgenden Funktionen wurden manuell getestet und mit den OpenSpec-Szenarien verglichen.

| Requirement | Scenario | Erfüllt | Anmerkung |
|---|---|---|---|
| Chat-Nachricht senden | Ersten Einzelchat beginnen | Ja | Einzelchat mit Ben erstellt und eine Nachricht gesendet. Anschließend mit dem Benutzer Ben angemeldet und überprüft, dass der Chat mit Anna und beide Testnachrichten angezeigt werden. |
| Chat-Nachricht senden | Erfolgreich versendete Nachricht anzeigen | Ja | Nach dem Senden wurde die Nachricht mit einem grünen Haken und dem Status "Gesendet" angezeigt. |
| Weiterleitung als E-Mail | Chat-Nachricht weiterleiten | Ja | Beim Anklicken wurde ein E-Mail-Formular mit dem ursprünglichen Nachrichtentext geöffnet. |
| E-Mail-Chat anzeigen | E-Mail-Chat in der Chat-Liste anzeigen | Ja | Nach der simulierten Weiterleitung wurde ein eigener E-Mail-Chat mit test@example.com angezeigt. |
| Im E-Mail-Chat antworten | Antwort im E-Mail-Chat verfassen | Ja | Bei einer empfangenen E-Mail wurde über "Antworten" das Antwortfeld geöffnet. Die Antwort wurde mit dem Betreff "Re: Newsletter Dezember" im selben E-Mail-Chat angezeigt. Der Versand wurde nur mit Mock-Daten getestet. |
| Chat-Nachricht senden | Senden ohne Internetverbindung | Ja | Verbindung auf Offline gestellt und eine Nachricht an Ben gesendet. Die Nachricht wurde im Chat angezeigt, aber nicht versendet. |
| Chat-Nachricht senden | Nicht versendete Nachricht anzeigen | Ja | Im Offline-Modus wurde die Nachricht mit einem roten Ausrufezeichen und dem Status "Nicht gesendet" angezeigt. |
| Chat-Nachricht senden | Automatisches Senden nach Wiederherstellung der Verbindung | Ja | Nach dem Wechsel auf Online änderte sich der Status automatisch zu "Gesendet", ohne die Nachricht erneut zu senden. |


## Zusätzliche Beobachtung

Beim Versuch, auf eine weitergeleitete Chat-Nachricht zu antworten, erschien die Fehlermeldung:

"Keine empfangene E-Mail zum Antworten vorhanden."

In einem bestehenden E-Mail-Chat mit einer empfangenen Nachricht war das Antworten dagegen möglich.

## Noch nicht geprüfte Szenarien

- Weitere Funktionen und Szenarien der implementierten Features

## Hinweis

Die E-Mail-Funktionen arbeiten mit Mock-Daten. Ein tatsächlicher Versand über Gmail oder Outlook wurde nicht geprüft.

Die restlichen implementierten Features und ihre Szenarien werden in weiteren Tests ergänzt.
