
# Design: Antwortfeld im E-Mail-Chat

## Context

Im M2Chat-Prototyp wird das Eingabefeld "Antwort schreiben" aktuell in jedem E-Mail-Chat angezeigt.

Beim manuellen Test mit test@example.com wurde festgestellt, dass das Eingabefeld auch dann sichtbar ist, wenn nur gesendete E-Mails vorhanden sind. Beim Senden erscheint eine Fehlermeldung, da keine empfangene E-Mail zum Antworten existiert.

## Entscheidung

Die Anzeige des Antwortfeldes wird von den vorhandenen E-Mails im ausgewählten E-Mail-Chat abhängig gemacht.

- Wenn mindestens eine empfangene E-Mail vorhanden ist, bleibt das Antwortfeld sichtbar.
- Wenn nur gesendete E-Mails vorhanden sind, wird das Antwortfeld ausgeblendet.
- Die bisherige Logik zum Antworten auf empfangene E-Mails bleibt unverändert.

## Technische Umsetzung

Die Änderung betrifft die Angular-Oberfläche des E-Mail-Chats in `project/src/app/pages/chats/chats.ts`.

Das bestehende MockBackend bietet bereits die Möglichkeit, die zuletzt empfangene E-Mail eines E-Mail-Chats zu ermitteln.

Diese Information kann verwendet werden, um das Antwortformular abhängig vom Inhalt des E-Mail-Chats anzuzeigen.

Eine Änderung der Datenspeicherung oder des MockBackends ist nicht vorgesehen.

## Abgrenzung

Das direkte Verfassen einer neuen E-Mail innerhalb eines E-Mail-Chats ist nicht Teil dieses Changes.

Die simulierte E-Mail-Weiterleitung und das bisherige Antwortverhalten bleiben bestehen.


## Prüfung

Folgende Fälle sollen nach der Umsetzung manuell getestet werden:

1. Mit dem Demo-Benutzer Anna anmelden.
2. Einen Chat mit Ben öffnen und eine Chat-Nachricht senden.
3. Die Nachricht über "Als E-Mail weiterleiten" an test@example.com weiterleiten.
4. Den dadurch entstandenen E-Mail-Chat öffnen. Da nur gesendete E-Mails vorhanden sind, darf das Antwortfeld nicht angezeigt werden.
5. Den bestehenden E-Mail-Chat mit news@verein.at öffnen. Da eine empfangene E-Mail vorhanden ist, muss das Antwortfeld angezeigt werden.
6. Auf die empfangene E-Mail antworten und prüfen, ob die Antwort weiterhin funktioniert.

Zusätzlich sollen die vorhandenen automatisierten Tests ausgeführt werden.
