# Prüfverfahren für nicht-funktionale Anforderungen (Iteration 3)

Dieses Dokument beschreibt, wie die messbaren nicht-funktionalen Anforderungen des
Change `add-privacy-quality` geprüft werden. Die Messwerte entsprechen dem aktuellen
Stand der Delta-Specs in `openspec/changes/add-privacy-quality/specs/`.

> Hinweis: Der Zielwert für die Ladezeit der Chat-Liste wurde im Review von 1 auf
> **2 Sekunden** erhöht (siehe Review-Abschnitt in `proposal.md`). In `tasks.md`
> steht noch der ursprüngliche Wert von 1 Sekunde; maßgeblich ist der Spec-Wert.

## Performance – Ladezeit der Chat-Liste (messaging)

- **Zielkriterium:** Eine Chat-Liste mit 100 Chats wird innerhalb von 2 Sekunden angezeigt.
- **Prüfverfahren:**
  1. Im `localStorage`-Zustand `m2-prototyp` 100 Chats für eine Benutzer:in hinterlegen.
  2. M2 auf einem Referenzgerät öffnen und die Dauer vom Öffnen der Chat-Liste bis zur
     vollständigen Anzeige messen.
  3. Die Messung zehnmal wiederholen.
- **Bestanden, wenn:** jede der zehn Messungen höchstens 2 Sekunden beträgt.

## Usability – Erste Chat-Nachricht nach Registrierung (messaging)

- **Zielkriterium:** Mindestens 4 von 5 Testpersonen senden ihre erste Chat-Nachricht
  innerhalb von 60 Sekunden nach der Registrierung.
- **Prüfverfahren:**
  1. Fünf Testpersonen führen jeweils eigenständig die Registrierung durch.
  2. Unmittelbar danach erhalten sie die Aufgabe, eine erste Chat-Nachricht zu senden.
  3. Für jede Testperson wird die Zeit vom Abschluss der Registrierung bis zum Senden
     der ersten Chat-Nachricht gemessen.
- **Bestanden, wenn:** mindestens 4 der 5 Testpersonen innerhalb von 60 Sekunden senden.

## Qualität – Videoqualität bei Videoanruf (calls, F-06)

- **Zielkriterium:** Ein Videoanruf wird ab einer verfügbaren Bandbreite von 2 Mbit/s
  mit mindestens 720p übertragen.
- **Prüfverfahren:**
  1. Einen Videoanruf bei einer verfügbaren Bandbreite von mindestens 2 Mbit/s aufbauen.
  2. Die übertragene Videoauflösung messen.
- **Bestanden, wenn:** das Videobild mit mindestens 720p übertragen wird.

## Qualität – Verzögerungsarme Audioübertragung (calls, F-06)

Diese Anforderung wurde im Review ergänzt und hat in `tasks.md` keine eigene Aufgabe;
das Prüfverfahren ist hier der Vollständigkeit halber festgehalten.

- **Zielkriterium:** Bei Audioanrufen beträgt die Audioübertragungsverzögerung höchstens
  500 ms, sofern der Paketverlust höchstens 1 % und die Netzwerklatenz höchstens 100 ms beträgt.
- **Prüfverfahren:**
  1. Einen Audioanruf zwischen zwei Benutzer:innen bei einem Paketverlust von höchstens 1 %
     und einer Netzwerklatenz von höchstens 100 ms aufbauen.
  2. Die Audioübertragungsverzögerung messen.
- **Bestanden, wenn:** die gemessene Verzögerung 500 ms nicht überschreitet.
