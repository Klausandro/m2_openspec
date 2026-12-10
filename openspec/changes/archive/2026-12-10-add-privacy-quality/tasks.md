# Tasks

## 1. Passwortregel (RB-03)

- [x] 1.1 Im `MockBackend` die Prüfung „Passwort mindestens 10 Zeichen“ an einer Stelle ergänzen und bei Registrierung sowie Passwort-Zurücksetzen anwenden; verifizieren, dass ein 9-Zeichen-Passwort in beiden Abläufen abgelehnt und ein 10-Zeichen-Passwort akzeptiert wird
- [x] 1.2 In `register` und `reset-password` den Hinweis „mindestens 10 Zeichen“ anzeigen, wenn das Passwort zu kurz ist; verifizieren, dass bei zu kurzer Eingabe kein M2-Konto angelegt bzw. kein neues Passwort gespeichert wird

## 2. Profilseite (DSGVO Art. 17)

- [x] 2.1 Neue Profilseite als Angular-Komponente unter `src/app/pages/profil` anlegen und über die Chats-Ansicht erreichbar machen; verifizieren, dass die Seite für die angemeldete Benutzer:in geöffnet werden kann
- [x] 2.2 Auf der Profilseite „Profil bearbeiten“ umsetzen (Anzeigename, Profilbild, E-Mail-Adresse ändern und speichern); verifizieren, dass eine Änderung im `localStorage`-Zustand `m2-prototyp` übernommen wird
- [x] 2.3 Auf der Profilseite „Auskunft über gespeicherte Daten“ umsetzen: die zum M2-Konto gespeicherten personenbezogenen Daten (Anzeigename, Benutzername, Telefonnummer, Profilbild, E-Mail-Adresse) lesend anzeigen; verifizieren, dass die angezeigten Werte den gespeicherten Daten entsprechen
- [x] 2.4 Auf der Profilseite „M2-Konto löschen“ mit Bestätigung umsetzen: bei Bestätigung das M2-Konto samt aller personenbezogenen Daten (Chats, Chat-Nachrichten, verbundene E-Mail-Konten, E-Mails der Benutzer:in) aus dem Zustand entfernen und abmelden; verifizieren, dass nach dem Löschen keine Daten der Benutzer:in mehr im `localStorage` liegen und eine Anmeldung mit den alten Daten fehlschlägt
- [x] 2.5 Verifizieren, dass „Löschung abbrechen“ (Bestätigung verweigern) das M2-Konto und alle Daten unverändert belässt

## 3. Hinweis vor dem Verbinden eines E-Mail-Kontos (DSGVO Art. 13)

- [x] 3.1 Dem Ablauf „E-Mail-Konto verbinden“ einen vorgeschalteten Hinweisdialog hinzufügen, der auflistet, auf welche Daten M2 zugreift; verifizieren, dass der Dialog erscheint, bevor ein E-Mail-Konto verbunden wird
- [x] 3.2 Das E-Mail-Konto erst nach Bestätigung des Hinweises verbinden und bei Ablehnung nichts verbinden; verifizieren, dass nach Ablehnung kein verbundenes E-Mail-Konto im Zustand liegt und nach Bestätigung der bestehende Verbinden-Ablauf fortgesetzt wird

## 4. Nicht-funktionale Anforderungen prüfen

- [x] 4.1 Performance „Ladezeit der Chat-Liste“: mit 100 Mock-Chats im `localStorage` die Anzeigedauer der Chat-Liste gemäß Prüf-Scenario zehnmal messen und dokumentieren, dass jede Messung höchstens 1 Sekunde beträgt
- [x] 4.2 Usability „Erste Chat-Nachricht nach Registrierung“: das im Scenario beschriebene Prüfverfahren (fünf Testpersonen, Zeit bis zur ersten Chat-Nachricht nach der Registrierung) als durchführbare Testanleitung festhalten und das Zielkriterium (mindestens 4 von 5 innerhalb 60 Sekunden) dokumentieren
- [x] 4.3 Qualität „Videoqualität bei Videoanruf“: das im Scenario beschriebene Prüfverfahren (Auflösungsmessung ab 2 Mbit/s) als Testanleitung festhalten und das Zielkriterium (mindestens 720p) dokumentieren

## Workflow follow-up

- Review-Abschnitt im Proposal durch ein anderes Gruppenmitglied ausfüllen lassen (Reviewer:in, Datum, Änderungen).
- Change nach erfülltem Review archivieren und das archivierte Ergebnis prüfen.
