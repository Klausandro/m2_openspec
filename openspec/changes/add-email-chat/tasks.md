# Tasks

## 1. Datenmodell & simuliertes Backend

- [ ] 1.1 In `models.ts` die Interfaces `EmailKonto` und `Email` (inkl. `betreff`, `text`, `zitat?`, `richtung`, `zeitpunkt`, `gelesen`, `kontoId`, Adressfelder) ergänzen und verifizieren, dass `ng build` typfehlerfrei durchläuft
- [ ] 1.2 `MockBackend` um `emailKonten`- und `emails`-Signale erweitern, in `GespeicherterZustand`/`laden`/`speichern` aufnehmen und per Unit-Test prüfen, dass E-Mail-Daten im `localStorage` erhalten bleiben
- [ ] 1.3 `demoDatenAnlegen` um ein verbundenes E-Mail-Konto und Beispiel-E-Mails mehrerer E-Mail-Adressen (auch über mehrere Konten) erweitern und per Unit-Test prüfen, dass Demo-E-Mails vorhanden sind

## 2. E-Mail-Konto verbinden (simuliert)

- [ ] 2.1 Methode `emailKontoVerbinden(adresse, provider)` in `MockBackend` umsetzen (ohne echten E-Mail-Provider) und per Unit-Test prüfen, dass das verbundene E-Mail-Konto gespeichert wird
- [ ] 2.2 In der Oberfläche eine Schaltfläche/Ansicht zum simulierten Verbinden eines E-Mail-Konts bereitstellen und verifizieren, dass das verbundene E-Mail-Konto danach angezeigt wird

## 3. E-Mail-Chats ableiten und in der Chat-Liste anzeigen

- [ ] 3.1 `computed()`-Ableitung der E-Mail-Chats in `MockBackend` umsetzen: E-Mails nach Gegenstellen-Adresse gruppieren und E-Mails derselben Adresse aus mehreren verbundenen E-Mail-Konten zusammenführen; per Unit-Test prüfen, dass genau ein E-Mail-Chat je Adresse entsteht (Scenario „E-Mails mehrerer verbundener E-Mail-Konten zusammenführen“)
- [ ] 3.2 Chat-Liste so erweitern, dass Chats und E-Mail-Chats gemeinsam erscheinen, E-Mail-Chats den Hinweis „E-Mail“ tragen und getrennt vom Chat derselben Person stehen; verifizieren, dass beide Einträge sichtbar sind

## 4. E-Mail-Chat öffnen (Nachrichtenblasen)

- [ ] 4.1 Ansicht eines ausgewählten E-Mail-Chats umsetzen: E-Mails chronologisch, jede als eigene Nachrichtenblase mit Betreff fett (erste Zeile) und Text darunter, zitierte frühere E-Mails (`zitat`) ausgeblendet; verifizieren, dass das Zitat nicht gerendert wird
- [ ] 4.2 Gesendete E-Mails rechtsbündig, empfangene linksbündig darstellen (Class-/Style-Binding anhand `richtung`) und verifizieren

## 5. Im E-Mail-Chat antworten

- [ ] 5.1 `emailAntworten(email, text)` in `MockBackend` umsetzen: Antwort als `Email` mit Betreff „Re: “ + ursprünglicher Betreff über das empfangende verbundene E-Mail-Konto, Vorgänger als `zitat`; per Unit-Test Betreff und verwendetes Konto prüfen
- [ ] 5.2 Antwort-Eingabe im E-Mail-Chat bereitstellen und verifizieren, dass die Antwort anschließend als gesendete (rechtsbündige) Nachrichtenblase im selben E-Mail-Chat erscheint

## 6. Eingehende E-Mail im E-Mail-Chat (MODIFIED F-11)

- [ ] 6.1 Simulierten E-Mail-Empfang (Demo-/Testfunktion) umsetzen, sodass eine neu eingegangene E-Mail im E-Mail-Chat der Absenderadresse als ungelesen erscheint; per Unit-Test prüfen (Scenario „Neue E-Mail eingegangen“)

## 7. Weiterleitung als E-Mail (F-12)

- [ ] 7.1 Weiterleitung einer Chat-Nachricht als E-Mail über ein verbundenes E-Mail-Konto umsetzen und verifizieren, dass der Chat-Text in der erzeugten E-Mail enthalten ist
- [ ] 7.2 Fall „kein E-Mail-Konto verbunden“ abdecken: Hinweis anzeigen und Verbinden anbieten; verifizieren, dass kein E-Mail-Entwurf ohne verbundenes E-Mail-Konto erstellt wird

## 8. Integrationsprüfung

- [ ] 8.1 `ng build` (inkl. Prerender) und `ng test --watch=false` ausführen und verifizieren, dass Build und alle Tests grün sind
