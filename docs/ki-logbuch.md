## Eintrag 1 – 06.12.2026, Erich

**Werkzeug & Modell:** Claude (Claude-App), Modell Claude Opus 5.5; OpenSpec noch nicht installiert

**Ziel:** Feedback aus Übung 1 einarbeiten (Stakeholder nicht spezifisch genug, keine eindeutigen IDs); Angabe Übung 2 verstehen; Einbindung von OpenSpec und Claude Code in IntelliJ klären

**Prompts (Auszug):**
- „Ich schick dir einmal unsere Abgabe und das Feedback dazu, was du bitte einarbeiten sollst … Stakeholder nicht spezifisch genug und die Anforderungen und Features haben keine eindeutige ID“
- „Hier les sie dir mal durch“ (Angabe Übung 2)
- „Kann ich das einfach in IntelliJ machen? … erkläre mir nochmal genau, wo und wie ich die KI einbinde“
- „OpenSpec versteh ich noch nicht so ganz, wie es schafft, in die KI Befehle reinzumachen, und wie ich eigene Anforderungen schreibe“

**Ergebnis:**
- Stakeholder S-01–S-12 mit Beschreibung und Interesse; davon 4 von der KI neu ergänzt (S-01 Auftraggeber, S-03 externe E-Mail-Empfänger:innen, S-05 Admin-/Support-Team, S-06 DSB)
- Feature-IDs F-01–F-12, Randbedingungen RB-01–RB-05
- 2 Feature-Titel von der KI in den Infinitiv umbenannt (Nutzerprofil → Profil verwalten; Verschlüsselung von übertragenen Daten → Chat-Nachrichten verschlüsseln)
- Erklärung: OpenSpec-Workflow (init, /opsx:propose, apply, archive), Spec-Format (Requirement mit SHALL, Scenario mit WHEN/THEN), Claude Code im IntelliJ-Terminal

**Bewertung:** IDs, Stakeholder-Liste und umbenannte Titel übernommen, da sie das Feedback direkt adressieren; die neuen Stakeholder S-03, S-05 und S-06 sind bereits als Akteure im Systemkontextdiagramm aus Übung 1 eingezeichnet. Ergebnisse fließen in docs/uebung1-featureliste.md und openspec/config.yaml ein.

**Prüfung:** Neue Stakeholder mit dem Systemkontextdiagramm abgeglichen; Feature-Titel mit der Vorgabe „Überschrift im Infinitiv“ aus der Angabe Übung 1 abgeglichen.

**Erkenntnis:** Die KI hat über das Feedback hinaus Inhalte ergänzt (neue Stakeholder, umbenannte Titel). Gerade bei den Stakeholdern etwas vage. Da muss man klar aufpassen. 

---

## Eintrag 2 – 07.12.2026, Erich

**Werkzeug & Modell:** Claude (Claude-App), Modell Claude Opus 5.5; OpenSpec 2.3.0

**Ziel:** Teil A vorbereiten: Projektkontext (openspec/config.yaml), Glossar und Featureliste aus Übung 1 ins Repository übernehmen. Weiters Texte formatieren sowie Rechtschreib- und Grammatikprüfung, vor allem im Logbuch.

**Prompts (Auszug):**
- „Erkläre mir nochmal step by step, was im YAML steht … kannst du die Begriffe, die fehlen, gleich hinzufügen und mir nochmal ein besseres Glossar geben?“
- „Gib mir mal noch die Featureliste auch bitte“
- „Ich hab die config noch etwas angepasst, passt das so … und sag mir, wieso das Proposal genau“

**Ergebnis:**
- openspec/config.yaml mit context (Produkt, Zielgruppe, Stakeholder, Randbedingungen, Zielplattform, Verweise) und rules für specs und proposal
- openspec/glossary.md: 23 statt 10 Begriffe, neue Spalte „Nicht verwenden“
- docs/uebung1-featureliste.md: F-01–F-12; Kurzbeschreibungen von der KI an das Glossar angepasst, Titel, Kano und Quellen unverändert
- Rechtschreib- und Grammatikprüfung der Logbuch-Einträge 1 und 2

**Bewertung:**
- Annahme „Prototyp als Web-App mit simuliertem Backend“ übernommen.
- Eigene Anpassung der config.yaml (Formulierung „E-Mails in Messenger-Chat-Form“, Glossar-Verweis entfernt) nach Hinweis der KI verworfen: Glossar-Verweis ist laut Angabe Teil A.2 Pflicht, die Formulierung deckt kein Feature aus Übung 1 ab.
- Proposal-Regel angepasst, damit die KI den Review-Abschnitt nur leer anlegt und kein Review erfindet.

**Prüfung:** Inhalt der config.yaml selbst durchgelesen, bei Unklarheiten nachgefragt und Erklärungen von der KI eingeholt.

**Erkenntnis:** Der Kontext in der config.yaml wird bei jedem Artefakt mitgelesen. Jede Zeile darin braucht eine Quelle aus Übung 1, sonst leitet die KI Anforderungen ohne Quelle ab. Generell hat die KI meine eigenen Vorschläge die anscheinend nicht die besten waren mit guten Begründungen abgeändert und entfernt. 

## Eintrag 3 – 07.–08.12.2026, Erich

**Werkzeug & Modell:** Claude (Claude-App), Modell Claude Opus 5.5; OpenSpec 2.3.0

**Ziel:** Eigene Entwürfe aller fünf initialen Specs (account, calls, mail, messaging, privacy) von der KI auf Format, Glossar und Testbarkeit prüfen lassen; Teil A abschließen

**Prompts (Auszug):**
- „Ich hab mal eins für account gemacht, sag bitte wie schlimm es ist und ob ich das jetzt mal commiten soll“
- „Ich würde eher sagen anmelden mit username und passwort und ich finde beim registrieren sollte auch optional die möglichkeit fürs pfp sein“
- „Wieso nur zwei Benutzer?“
- „Man soll eigentlich nicht nur die Möglichkeit haben, Chats als Mail weiterzuleiten, sondern ganze Mailverkehre als Chat formatiert nutzbar zu machen“
- „Wir machen alle 5 natürlich, hier meine nächste raw version: # messaging Specification …“
- „# privacy Specification …“ (eigener Entwurf)

**Ergebnis:**
- openspec/specs/account/spec.md: 3 Requirements mit 4 Scenarios
- openspec/specs/calls/spec.md: 3 Requirements mit 6 Scenarios
- openspec/specs/mail/spec.md: 4 Requirements (F-09 bis F-12) mit 5 Scenarios
- openspec/specs/messaging/spec.md: 5 Requirements mit 7 Scenarios
- openspec/specs/privacy/spec.md: 2 Requirements mit 3 Scenarios
- openspec/glossary.md: Anmeldung, Anzeigename, Benutzername, Passwort, Chat-Liste und E-Mail-Liste ergänzt; Profil und Anruf angepasst
- Stand Teil A: 17 Requirements in 5 Capabilities

**Bewertung:**
- Allgemein übernommen: Glossar-Begriffe statt „Nutzer“, „Account“, „Call“, „Mails“; eine Aussage pro Requirement; beobachtbare THEN-Ergebnisse statt „soll … können“
- account: Vorschlag der KI (Anmeldung mit Telefonnummer) verworfen, stattdessen Benutzername und Passwort (Quelle: Marktrecherche Telegram); optionales Profilbild bei der Registrierung ergänzt; Mehrdeutigkeit zwischen „Name“ und Benutzername selbst gefunden → Begriff „Anzeigename“ eingeführt; Token als Technikdetail entfernt
- calls: Einschränkung auf Einzelanrufe durch die KI verworfen (KI-Annahme ohne Quelle), Gruppenanrufe direkt aufgenommen; Logikfehler in meinem Entwurf korrigiert (Gegenüber erst nach Annahme sichtbar)
- mail: „Login-Daten eingeben“ durch Zustimmung beim E-Mail-Provider ersetzt (RB-02 Mail-API-Vorgaben)
- messaging: Zusammengefasste Requirements (F-02 mit F-03, F-05 mit F-07) in je eine Requirement pro Feature aufgeteilt; falsche Quelle bei F-05 korrigiert (Marktrecherche WhatsApp statt Interview 1); Bildbearbeitung vor dem Senden verworfen (keine Quelle in F-04)
- privacy: Von der KI ergänzt: Requirement „Verschlüsselungshinweis anzeigen“ (abgeleitet aus F-08), damit privacy mindestens 2 Requirements hat und im Prototyp testbar ist; E2EE-Scenario über „Server enthält nur verschlüsselte Daten“ und „Empfänger:in sieht lesbaren Text“ testbar gemacht
- Neue Idee F-13 „E-Mail-Verläufe als Chat nutzen“ von mir eingebracht, als eigenes Feature für Iteration 2 vorgemerkt

**Prüfung:** Eigene Entwürfe (jeweils als Commit vor dem KI-Review) mit den überarbeiteten Versionen verglichen; Quellen mit docs/uebung1-featureliste.md abgeglichen; openspec validate --strict <Ergebnis eintragen>

**Erkenntnis:** Durch das selbst schreiben der Specs immer eine von mir gemachte Basis welche dann mit KI Input gut verfeinart wurde. Upgraded die Qualität sehr und auch die Formulierungsweise. 

---

## Eintrag 4 – 10.12.2026, Marcel Rauer

**Werkzeug & Modell** ChatGPT GPT-6

**Ziel** 
Die groben Szenarien wurden bereits erarbeitet, nun sollen diese in schön formattierte Szenarien umgeschrieben werden

**Prompts**
Bei Chat-Nachricht senden wäre eine weitere Spezifikation für die Anzeige, dass eine Nachricht versendet oder nicht versendet wurde, empfehlenswert.
Bei Weiterleiten als E-Mail könnte noch genauer spezifiziert werden was passiert, wenn der Empfänger keine E-Mail mit seinem Account verknüpft hat, auch die maximale Dateigröße soll bei einer E-Mail mit Anhang kontrolliert und begrenzt werden.
Weitere Spezifikationen für die Dauer der Gültigkeit der SMS für das Zurücksetzen des Passworts, aber auch dass die Option "Passwort zurücksetzen" immer bereits am Anmelde-Screen zu sehen ist, sind empfehlenswert. kannst du mir diese Szenarien schön formattieren für meine Delta Spec dateien in md format

**Ergebnis** 
die md-formattierten Szenarien für die Delta Specs
#### Scenario: Passwort zurücksetzen direkt am Anmeldebildschirm
- **WHEN** Benutzer:in den Anmeldebildschirm öffnet
- **THEN** zeigt M2 zusätzlich zu den Anmeldefeldern dauerhaft die Option „Passwort zurücksetzen“ an

#### Scenario: SMS-Code abgelaufen
- **WHEN** Benutzer:in beim Zurücksetzen des Passworts einen SMS-Code eingibt, dessen Gültigkeitsdauer überschritten wurde
- **THEN** ändert M2 das Passwort nicht und zeigt einen Hinweis an, dass der SMS-Code abgelaufen ist

#### Scenario: Neuen SMS-Code anfordern
- **WHEN** Benutzer:in einen abgelaufenen SMS-Code verwendet und „Neuen Code anfordern“ auswählt
- **THEN** stellt M2 einen neuen SMS-Code zur Verfügung und setzt dessen Gültigkeitsdauer erneut in Gang

#### Scenario: Empfänger ohne verknüpftes E-Mail-Konto
- **WHEN** Benutzer:in eine Chat-Nachricht als E-Mail weiterleiten möchte und für den Empfänger kein E-Mail-Konto verfügbar ist
- **THEN** informiert M2 die Benutzer:in darüber, dass keine E-Mail-Adresse des Empfängers verfügbar ist, und ermöglicht die Eingabe einer Empfängeradresse

#### Scenario: E-Mail-Anhang überschreitet maximale Dateigröße
- **WHEN** Benutzer:in beim Erstellen einer E-Mail einen Dateianhang auswählt, dessen Dateigröße die maximal erlaubte Dateigröße überschreitet
- **THEN** fügt M2 den Anhang nicht hinzu und zeigt einen Hinweis an, dass die maximale Dateigröße überschritten wurde

#### Scenario: Erfolgreich versendete Nachricht anzeigen
- **WHEN** eine Chat-Nachricht erfolgreich an den Chat übermittelt wurde
- **THEN** zeigt M2 bei der Chat-Nachricht den Status „Gesendet“ mit einem grünen Haken neben der Nachricht an

#### Scenario: Nicht versendete Nachricht anzeigen
- **WHEN** eine Chat-Nachricht aufgrund einer fehlenden Internetverbindung nicht versendet werden kann
- **THEN** zeigt M2 bei der Chat-Nachricht den Status „Nicht gesendet“ mit einem roten Rufzeichen an

**Bewertung**
Die Szenarien wurden inhaltlich nicht viel verändert, der Text ist nun im Markdown-Format und für mich verwendbar

**Prüfung**
Der Inhalt wurde auf Veränderungen zum Original geprüft

**Erkenntnis**
Einfaches umschreiben von groben Anforderungen funktioniert sehr gut und erspart Zeit

## Eintrag 5 – 10.12.2026, Erich

**Werkzeug & Modell:**
- Claude Code mit Modellauswahl „Auto“ (Opus 4.8), OpenSpec 2.3.0: Change erstellen und umsetzen
- Claude (Claude-App, Modell Claude Opus 5.5): Vorgehen für Teil B planen, Prompt für den Change formulieren, Delta-Specs prüfen

**Ziel:** Iteration 1 (Teil B): Basismerkmale um Fehlerfälle, Randfälle und Alternativszenarien erweitern; Change refine-core-features erstellen, reviewen lassen und im Prototyp umsetzen

**Prompts (Auszug):**
Claude-App:
- „Was soll ich jetzt bei Teil B machen?“
- „Wie genau müssen die Stichworte sein, reicht da ‚Basismerkmale aus Übung 1 detaillieren: Fehlerfälle, Randfälle, Alternativszenarien‘?“
- „Wozu die Angaben, kann ich die nicht rauslassen?“ (zu den Vorgaben im Prompt)
- „Ist Angular als Technik mit Tailwind valide?“
- „Das sind die Delta-Specs, die er erstellt hat, check die mal, und wenn’s passt, push ich’s für ein Review“

Claude Code:
- /openspec-propose refine-core-features: „Iteration 1: Basismerkmale aus Übung 1 um Fehlerfälle, Randfälle und Alternativszenarien erweitern. Nimm ausschließlich die folgenden Fälle auf und erfinde keine weiteren Requirements. account: Registrierung mit bereits vergebenem Benutzernamen; falsche Anmeldedaten, nach dem 3. Fehlversuch ‚Passwort zurücksetzen‘ anbieten; Passwort zurücksetzen per SMS-Code … messaging: Senden ohne Internetverbindung; Datei über 100 MB; Mikrofonzugriff verweigert … mail: Zugriff beim E-Mail-Provider abgelehnt; Weiterleitung ohne verbundenes E-Mail-Konto; E-Mail mit Dateianhang. Vorgaben: design.md: Prototyp als Web-App mit Angular und Tailwind CSS, Backend simuliert über einen Angular-Service mit Mock-Daten im localStorage; tasks.md: nur Registrierung, Anmeldung und Chat-Nachricht senden inklusive der Fehlerfälle umsetzen“
- /opsx:apply refine-core-features → „Unknown command“; danach /openspec-apply-change refine-core-features

**Ergebnis:**
- Claude-App: Plan für Teil B (3 Iterationen mit Schwerpunkten, Zeitplan bis 15.12.), Prompt-Entwurf für Iteration 1 aus den in Teil A gesammelten Fehlerfällen, Prüfung der Delta-Specs mit 6 Korrekturpunkten
- openspec/changes/refine-core-features/: proposal.md, design.md, tasks.md, Delta-Specs für account, messaging und mail (8 MODIFIED, 1 ADDED)
- Prototyp (prototype/): <was umgesetzt wurde>; Commit <Hash>

**Bewertung:**
- Prompt: Fälle stammen aus meinen eigenen Entwürfen und den in Teil A notierten Fehlerfällen; Werte (3 Fehlversuche, 100 MB) selbst festgelegt; zwei Vorgaben gestrichen.
- Technik: Angular mit Tailwind selbst gewählt statt des KI-Vorschlags Vite + React
- Delta-Specs übernommen: alle 9 vorgegebenen Fälle korrekt, MODIFIED mit vollständigem Inhalt
- Fehler der Claude-App: Sie hatte veraltete Befehlsnamen (/opsx:*) aus OpenSpec 1.x angegeben; erst nach der Fehlermeldung „Unknown command“ auf die Befehle von OpenSpec 2.x (/openspec-*) korrigiert
- Glossar: Begriff „Dateianhang“ ergänzt, um ihn von Medien abzugrenzen
- Review durch <Name>: <was beim Review geändert wurde>

**Prüfung:** openspec validate refine-core-features 

**Erkenntnis:** Funktioniert viell zu guuutt


## Eintrag 6 – 10.12.2026, Marcel Rauer

**Werkzeug & Modell** ChatGPT GPT-6

**Ziel**
Ich habe die beiden Scenarios selbst verfasst, jedoch sind diese grammatikalisch nicht so gut geschrieben, Ziel daher war das Umformulieren der Scenarien durch ChatGPT.

**Prompts**
#### Scenario: E-Mails mehrerer verbundener E-Mail-Konten zusammenführen
- **WHEN** E-Mails mit derselben E-Mail-Adresse über mehrere verbundene E-Mail-Konten ausgetauscht wurden
- **THEN** führt M2 diese E-Mails in einem einzigen E-Mail-Chat für diese E-Mail-Adresse zusammen wir haben dieses Scenario, kannst du mir dieses selbst erstelle Scenario wieder schön formattieren dass es dazupasst: wenn der benutzer in so einem zusammengeführten chat auf eine spezielle nachricht antwortet, wird diese nachricht als email als antwort auf die gewählte eingehende nachricht gesendet. wenn der benutzer einfach in den chat schreibt ohne vorher eine Antwort-Nachricht auszuwählen, wird auf die zuletzt eingegangene Nachricht geantwortet

**Ergebnis**
die md-formattierten Szenarien für die Delta Specs
#### Scenario: Antworten auf E-Mails in einem zusammengeführten E-Mail-Chat
- **WHEN** der Benutzer eine bestimmte eingegangene E-Mail auswählt und darauf antwortet
- **THEN** versendet M2 die Antwort als E-Mail und ordnet sie der ausgewählten E-Mail als Antwort zu

- **WHEN** der Benutzer eine Nachricht im zusammengeführten E-Mail-Chat verfasst, ohne zuvor eine bestimmte E-Mail als Antwort auszuwählen
- **THEN** versendet M2 die Nachricht als Antwort auf die zuletzt eingegangene E-Mail

**Bewertung**
Die Scenarien wurden wie gewollt generiert, genau was ich wollte mit dem Prompt

**Prüfung**
Der Inhalt wurde auf Veränderungen zum Original gewollten Scenario geprüft, stimmt überein

**Erkenntnis**
Bessere Formulierung als ich es selbst hätte schreiben können, um das bestmögliche Ergebnis zu erzielen

## Eintrag 7 – 10.12.2026, Erich

**Werkzeug & Modell:**
- Claude (Claude-App, Modell Claude Opus 5.5): Stichworte für F-13 schärfen, Glossar und Featureliste ergänzen
- Claude Code mit Modellauswahl „Auto“ (Opus 4.8), OpenSpec 2.3.0: Change add-email-chat erstellen 

**Ziel:** Iteration 2 (Teil B): neues Begeisterungsmerkmal F-13 „E-Mail-Verläufe als Chat nutzen“ vollständig spezifizieren und im Prototyp umsetzen

**Prompts (Auszug):**
Claude-App:
- „Dann machen wir jetzt F-13, was sagst du dazu als Stichwort: Für den E-Mail-Verkehr mit einer Person soll ein eigener E-Mail-Chat in der Chatliste angezeigt werden. Der E-Mail-Chat soll unabhängig vom normalen Chat mit derselben Person sein … Benutzer:innen sollen direkt innerhalb des E-Mail-Chats auf empfangene E-Mails antworten können. Antworten sollen als normale E-Mails über das verbundene E-Mail-Konto versendet werden.“
- „Gib mir den neuen Glossar als md“

Claude Code:
- /openspec-propose add-email-chat: „Iteration 2: Neues Begeisterungsmerkmal F-13 ‚E-Mail-Verläufe als Chat nutzen‘ vollständig spezifizieren. Nimm ausschließlich die folgenden Punkte auf und erfinde keine weiteren Requirements. E-Mail-Chat: … Antworten: … Vorgaben: Requirement ‚E-Mail lesen‘ (F-11) per MODIFIED ändern …; design.md: Gruppierung nach E-Mail-Adresse, Ausblenden zitierter E-Mails, Mock-Daten im localStorage; tasks.md: E-Mail-Konto verbinden (simuliert), E-Mail-Chat inklusive Antworten sowie Weiterleitung als E-Mail (F-12) umsetzen“
- /openspec-apply-change add-email-chat
- /openspec-archive-change add-email-chat

**Ergebnis:**
- docs/uebung1-featureliste.md: F-13 als Begeisterungsmerkmal ergänzt (Quelle: Eigene Idee, Übung 2)
- openspec/config.yaml: Produktbeschreibung und Featurebereich um F-13 erweitert
- openspec/glossary.md: E-Mail-Chat, Nachrichtenblase und Dateianhang ergänzt; Chat-Liste und Externe:r E-Mail-Empfänger:in angepasst; alphabetisch sortiert
- openspec/changes/add-email-chat/: proposal.md, design.md, tasks.md, Delta-Spec für mail (3 ADDED, 1 MODIFIED)

**Bewertung:**
- Idee und Kernverhalten von F-13 stammen von mir (eigener E-Mail-Chat pro Person, getrennt vom Chat, Antworten direkt im E-Mail-Chat)
- Von der Claude-App vorgeschlagen und übernommen: „als eigene Chat-Nachricht“ durch „als eigene Nachrichtenblase“ ersetzt, da laut Glossar eine Chat-Nachricht keine E-Mail ist; Gruppierung pro E-Mail-Adresse statt „pro Person“, da externe E-Mail-Empfänger:innen kein M2-Konto haben; E-Mails derselben Adresse aus mehreren verbundenen E-Mail-Konten zusammenführenE-Mail-Liste per MODIFIED durch den E-Mail-Chat ersetzen
- Claude Code hat sich diesmal an die Vorgaben gehalten: Proposal und Delta-Spec enthalten nur die vorgegebenen Punkte, die Begründung für MODIFIED steht im Proposal

**Prüfung:** Proposal und Delta-Spec mit dem Prompt abgeglichen (keine erfundenen Requirements gefunden); 
openspec validate add-email-chat --strict hat alles gepasst

**Erkenntnis:** Hat alles umgesetzt wie es sollte jedoch lässt der Prototyp noch etwas zu wünschen übrig.


## Eintrag 8 – 10.12.2026, Marcel Rauer

**Werkzeug & Modell** ChatGPT GPT-6

**Ziel**
Die selbst erstellten requirements inhaltlich aufzubesserun für den Eintrag als Requirement und Scenario

**Prompts**
kannst du mir dieses requirement und scenario wieder schön formattieren: requirement für Verzögerung des Audioanrufs, wenn benutzer über eine stabile internetverbindung einen audiocall machen darf die verzögerung maximal 500ms betragen, gibt es einen besseren messbareren begriff für stabile internetverbindung

**Ergebnis**
die md-formattierten Szenarien für die Delta Specs
### Requirement: Verzögerungsarme Audioübertragung
M2 MUSS bei Audioanrufen eine maximale Audioübertragungsverzögerung von 500 ms gewährleisten, sofern die Netzwerkverbindung einen Paketverlust von höchstens 1 % und eine Netzwerklatenz von höchstens 100 ms aufweist.

#### Scenario: Maximale Verzögerung bei Audioanrufen
- **WHEN** zwei Benutzer:innen einen Audioanruf führen und die Netzwerkverbindung einen Paketverlust von höchstens 1 % sowie eine Netzwerklatenz von höchstens 100 ms aufweist
- **THEN** darf die Audioübertragungsverzögerung maximal 500 ms betragen

**Bewertung**
Gute genaue Angabe statt "stabile Internetverbindung", Scenario und Requirement passen zusammen und ergeben sinn

**Prüfung**
Der Inhalt wurde auf Veränderungen zum eigegebenen prompt konrolliert, einzige inhaltliche Änderung war die bessere wahl der Beschreibung der "stabilen Internetverbindung"

**Erkenntnis**
Das formattieren in .md als auch die grammatikalischen Ausbesserungen sind Sinnvoll für die bestmöglichen Spezifikationen

## Eintrag 9 – 10.12.2026, Erich

**Werkzeug & Modell:**
- Claude (Claude-App, Modell Claude Opus 5.5): Auswahl der DSGVO-Anforderungen und NFRs, Prompt für den Change
- Claude Code mit Modellauswahl „Auto“ (Opus 4.8), OpenSpec 2.3.0: Change add-privacy-quality erstellen 

**Ziel:** Iteration 3 (Teil B): DSGVO-Anforderungen und mindestens 3 messbare nicht-funktionale Anforderungen spezifizieren; fehlende Profilseite im Prototyp umsetzen

**Prompts (Auszug):**
Claude-App:
- „Jetzt ab zur letzten Iteration“
- „Bitte mach du mal eine Auswahl“

Claude Code:
- /openspec-propose add-privacy-quality: „Iteration 3: DSGVO-Anforderungen und messbare nicht-funktionale Anforderungen ergänzen. Nimm ausschließlich die folgenden Punkte auf und erfinde keine weiteren Requirements. DSGVO (RB-01): M2-Konto löschen (Art. 17); Datei mit allen gespeicherten personenbezogenen Daten herunterladen (Art. 15); Hinweis vor dem Verbinden eines E-Mail-Kontos (Art. 13). NFRs: Passwort mindestens 10 Zeichen; Chat-Liste mit 100 Chats innerhalb von 1 Sekunde; 4 von 5 Testpersonen senden erste Chat-Nachricht innerhalb von 60 Sekunden nach der Registrierung; Videoanruf ab 2 Mbit/s mit mindestens 720p. Vorgaben: jede NFR mit Messwert und Prüf-Scenario; tasks.md: Profilseite mit Profil bearbeiten, M2-Konto löschen und Auskunft, Passwortregel, Hinweis vor dem Verbinden eines E-Mail-Kontos“
- /openspec-apply-change add-privacy-quality
- /openspec-archive-change add-privacy-quality

**Ergebnis:**
- Claude-App: Kandidatenliste (4 DSGVO-Anforderungen, 5 NFRs) mit Quellen aus RB-01 bis RB-04 und Übung 1; daraus Auswahl von 3 DSGVO-Anforderungen und 4 NFRs
- nfr prüfungs md file 
- openspec/changes/add-privacy-quality/: proposal.md, tasks.md, Delta-Specs für account, mail, messaging, privacy und calls
- Prototyp (project/): <z. B. Profilseite mit Profil bearbeiten, M2-Konto löschen, Datenauskunft, Passwortregel, Hinweis beim Verbinden eines E-Mail-Kontos;

**Bewertung:**
- Auswahl und Messwerte (10 Zeichen, 1 Sekunde bei 100 Chats, 60 Sekunden bei 4 von 5 Testpersonen, 720p ab 2 Mbit/s) stammen von der KI; von mir geprüft und <übernommen / angepasst: …>
- Auswahlkriterium der KI nachvollziehbar: möglichst viele Anforderungen im Prototyp testbar; Verfügbarkeit und Zustellzeit verworfen, da mit Mock-Daten nicht prüfbar
- Videoqualität übernommen: macht die vage Formulierung „möglichst hohe Bildqualität“ aus F-06 (Übung 1) messbar
- Die DSGVO-Anforderungen beruhen auf unserer eigenen DSGVO-Tabelle aus Übung 1 (RB-01); „M2-Konto löschen“ stammt ursprünglich aus meinem ersten account-Entwurf


**Prüfung:** Delta-Specs mit dem Prompt abgeglichen; DSGVO-Artikel mit der DSGVO-Tabelle aus Übung 1 abgeglichen; openspec validate add-privacy-quality --strict 0 fails

**Erkenntnis:** Wird immer besser und mann kommt in einen gewissen flow 


## Eintrag 10 – 11.12.2026, Omar

**Werkzeug & Modell:** ChatGPT GPT-6

**Ziel:**

Den bestehenden M2-Prototyp auf Funktionalität überprüfen, besonders die Chat-Funktionen und die Verbindung zwischen Messenger und E-Mail. Dabei wollte ich auch schauen, ob unterschiedliche Anwendungsfälle richtig behandelt werden.

**Prompts (inhaltlicher Auszug):**

Ich habe ChatGPT mehrere Screenshots vom Prototyp geschickt und die Testergebnisse analysieren lassen. Dabei ging es hauptsächlich um folgende Fragen:

- Welche Funktionen wurden durch die Tests tatsächlich überprüft?
- Funktioniert die Weiterleitung einer Chat-Nachricht als E-Mail wie vorgesehen?
- Warum ist das Antworten in einem E-Mail-Chat in einem Fall nicht möglich, während es bei einer empfangenen E-Mail funktioniert?

**Ergebnis:**

Ich habe mehrere Funktionen im Browser getestet:

- Anmeldung mit einem Demo-Benutzer.
- Erstellung eines Einzelchats und Versand einer Nachricht.
- Weiterleitung einer Chat-Nachricht an eine E-Mail-Adresse.
- Erstellung eines E-Mail-Chats mit dem weitergeleiteten Text.
- Antworten innerhalb eines E-Mail-Chats.

Beim Testen ist mir aufgefallen, dass das Antworten auf eine weitergeleitete Chat-Nachricht nicht möglich war. Das System zeigte die Meldung „Keine empfangene E-Mail zum Antworten vorhanden“.

Danach habe ich einen bestehenden E-Mail-Chat mit einer empfangenen Nachricht getestet. Dort konnte die Antwort erfolgreich erstellt und angezeigt werden.

**Bewertung:**

Die wichtigsten getesteten Funktionen haben grundsätzlich funktioniert. Interessant war besonders das unterschiedliche Verhalten beim Antworten auf E-Mails.

Die KI hat bei der Einordnung der Ergebnisse geholfen. Ich habe mich entschieden, den bestehenden Code vorerst nicht zu verändern, sondern die Funktionen und ihr Verhalten zuerst genauer zu überprüfen.

**Prüfung:**

Die Funktionen wurden manuell im Browser getestet und die Ergebnisse mit Screenshots festgehalten. Dabei wurden sowohl erfolgreiche Aktionen als auch eine Fehlermeldung überprüft.

Die E-Mail-Funktionen verwenden Mock-Daten. Ein tatsächlicher Versand über Gmail oder Outlook wurde nicht getestet.

**Erkenntnis:**

Ich habe festgestellt, dass man beim Testen nicht nur schauen sollte, ob eine Funktion grundsätzlich funktioniert, sondern auch, wie sich das System in unterschiedlichen Situationen verhält. Die KI war hilfreich, um die Ergebnisse besser einzuordnen. Die endgültige Bewertung muss aber anhand der tatsächlichen Tests erfolgen.


---

## Eintrag 11 – 11.12.2026, Omar

**Werkzeug & Modell:** ChatGPT GPT-6

**Ziel:**

Die Dokumentation des M2Chat-Prototyps verbessern. Ziel war es, eine verständliche README zu erstellen, damit andere Personen unsere Anwendung ohne zusätzliche Erklärungen starten und testen können.

**Prompts (inhaltlicher Auszug):**

Ich habe ChatGPT die bisherige README des Angular-Projekts gezeigt und um Unterstützung bei der Anpassung an unseren M2Chat-Prototyp gebeten.

Dabei ging es hauptsächlich um folgende Punkte:

- Die vorhandene Angular-README durch eine passende Projektdokumentation ersetzen.
- Die Startanleitung und die Demo-Benutzer verständlich beschreiben.
- Die vorhandenen Funktionen des Prototyps zusammenfassen.
- Die Unterschiede zwischen Mock-Backend und einer echten Anwendung korrekt erklären.

Anschließend habe ich mir die einzelnen Abschnitte der neuen README noch einmal erklären lassen.

**Ergebnis:**

Die bisherige `project/README.md` enthielt nur den automatisch generierten Angular-Text.

Mit Unterstützung von ChatGPT habe ich die README für unser M2Chat-Projekt überarbeitet.

Die neue Dokumentation enthält eine Projektbeschreibung, die Voraussetzungen, die Startbefehle, die Demo-Benutzer Anna und Ben sowie eine Übersicht der testbaren Funktionen.

Zusätzlich wird erklärt, dass Nachrichten im Browser gespeichert werden und die E-Mail-Funktionen derzeit nur simuliert sind.

**Bewertung:**

Den Vorschlag der KI habe ich als Grundlage übernommen und mit den Funktionen verglichen, die ich bereits selbst im Browser getestet hatte.

Besonders wichtig fand ich die klare Beschreibung der technischen Einschränkungen. Der Prototyp soll nicht den Eindruck erwecken, dass bereits ein echter E-Mail-Versand oder eine zentrale Datenbank vorhanden ist.

Am Programmcode habe ich nichts verändert, da es bei dieser Aufgabe um die Dokumentation ging.

**Prüfung:**

Die beschriebenen Startbefehle hatte ich bereits zuvor erfolgreich ausgeführt.

Auch die Anmeldung, die Chat-Funktionen und die simulierte E-Mail-Weiterleitung hatte ich zuvor im Browser getestet. Dadurch konnte ich die Beschreibung mit dem tatsächlichen Verhalten des Prototyps vergleichen.

Die automatisierten Tests wurden im Rahmen dieser Dokumentationsänderung nicht erneut ausgeführt.

**Erkenntnis:**

Mir ist aufgefallen, dass eine gute Dokumentation genauso wichtig sein kann wie die eigentliche Umsetzung. Auch wenn ein Prototyp funktioniert, muss für andere Personen nachvollziehbar sein, wie er gestartet wird und welche Funktionen tatsächlich unterstützt werden.

Die KI hat mir geholfen, diese Informationen übersichtlich zu strukturieren. Die inhaltliche Überprüfung anhand unserer Anwendung blieb dabei meine Aufgabe.


## Eintrag 12 – 11.12.2026, Omar

**Werkzeug & Modell:** ChatGPT GPT-6, OpenSpec CLI 2.3.0

**Ziel:**

Ein Problem, das ich beim Testen des M2Chat-Prototyps entdeckt habe, als Rückkopplungs-Change in OpenSpec dokumentieren.

**Prompts (inhaltlicher Auszug):**

Ich habe ChatGPT das Problem mit dem Antwortfeld im E-Mail-Chat beschrieben. Beim Testen wurde das Feld „Antwort schreiben“ angezeigt, obwohl im Chat nur gesendete E-Mails vorhanden waren. Beim Senden erschien eine Fehlermeldung.

Mit ChatGPT habe ich besprochen, wie man dieses Verhalten verbessern und als Änderung der bestehenden Spezifikation festhalten kann.

Außerdem habe ich nachgefragt, wie andere Gruppenmitglieder den Test wiederholen können, da die verwendete Testadresse `test@example.com` nicht automatisch bei ihnen vorhanden ist.

**Ergebnis:**

Ich habe den OpenSpec-Change `clarify-email-reply-availability` erstellt.

Dazu gehören:

- `proposal.md` mit der Beschreibung des Problems und der geplanten Änderung.
- `specs/mail/spec.md` mit zwei zusätzlichen Scenarios.
- `design.md` mit der geplanten technischen Umsetzung und den Testfällen.
- `tasks.md` mit den Aufgaben für Review, Umsetzung und Tests.

Die geplante Änderung ist, das Antwortfeld auszublenden, wenn im E-Mail-Chat keine empfangene E-Mail vorhanden ist.

Den Change habe ich mit OpenSpec validiert, anschließend committed und auf GitHub gepusht.

**Bewertung:**

Die Vorschläge von ChatGPT waren eine gute Grundlage für die Spezifikation. Ich habe mich bewusst für eine kleine Anpassung entschieden, statt eine komplett neue E-Mail-Funktion einzubauen.

Die Testbeschreibung habe ich angepasst, damit andere Gruppenmitglieder den Fehler auch auf ihren eigenen Computern nachvollziehen können.

Der Programmcode wurde bei diesem Schritt noch nicht verändert. Review und Umsetzung durch das Team stehen noch aus.

**Prüfung:**

Die OpenSpec-Dateien wurden mit `openspec validate clarify-email-reply-availability --strict` überprüft. Die Validierung war erfolgreich.

Zusätzlich habe ich kontrolliert, dass die Dateien auf GitHub vorhanden sind.

Die neue Funktion wurde noch nicht getestet, da die Änderung im Prototyp noch nicht umgesetzt ist.

**Erkenntnis:**

Beim Testen können Probleme auffallen, die in der ursprünglichen Spezifikation nicht genau beschrieben wurden. Mit einem Rückkopplungs-Change kann man diese zuerst dokumentieren und klar festlegen, was geändert werden soll, bevor jemand den Code anpasst.


## Eintrag 13 – 12.12.2026, Omar

**Werkzeug & Modell:** ChatGPT GPT-6

**Ziel:**

Den M2Chat-Prototyp genauer testen und die Ergebnisse mit den
OpenSpec-Szenarien vergleichen. Außerdem wollte ich Screenshots
als Nachweise für Teil C vorbereiten.

**Prompts (inhaltlicher Auszug):**

Ich habe ChatGPT während der Tests Screenshots geschickt und
die Ergebnisse mit den Requirements vergleichen lassen.

Dabei ging es unter anderem um folgende Fragen:

- Welche OpenSpec-Szenarien wurden tatsächlich erfüllt?
- Welche Screenshots brauchen wir für die Dokumentation?
- Warum wird die Weiterleitung ohne verbundenes E-Mail-Konto
  nur teilweise erfüllt?
- Wie kann ich überprüfen, ob zitierte E-Mail-Texte
  in der Chat-Ansicht ausgeblendet werden?
- Wie kann ich den Spec-Abgleich übersichtlicher dokumentieren?

**Ergebnis:**

Ich habe den Prototyp auf einem zweiten Rechner gestartet
und die automatisierten Tests ausgeführt.

Ergebnis: 30 Tests erfolgreich, 0 fehlgeschlagen.

Danach habe ich verschiedene Funktionen manuell getestet,
unter anderem:

- Chat-Nachrichten senden und empfangen.
- Nachrichten im Offline-Modus senden.
- Automatisches Senden nach dem Wechsel auf Online.
- Chat-Nachrichten als E-Mail weiterleiten.
- E-Mail-Chats und Antworten auf empfangene E-Mails.
- Antworten auf eine bestimmte ältere E-Mail.
- Hinweise und Bestätigung beim Verbinden eines E-Mail-Kontos.

Die Ergebnisse und Screenshots habe ich in
`docs/spec-abgleich.md` dokumentiert.

Dabei wurde auch eine Abweichung festgestellt:
Ohne verbundenes E-Mail-Konto öffnet sich das
Weiterleitungsformular, obwohl die Spezifikation
dieses Verhalten nicht vorsieht.

**Bewertung:**

ChatGPT hat mir geholfen, die Tests den passenden
OpenSpec-Szenarien zuzuordnen und die Dokumentation
zu strukturieren.

Die vorgeschlagenen Bewertungen habe ich anhand
der tatsächlichen Testergebnisse überprüft.

Ein Szenario wurde als "Teilweise" bewertet,
weil das Verhalten nicht vollständig der Spec entspricht.

Beim Anzeigen von E-Mail-Nachrichten wurde die
Ausblendung zitierter Texte zusätzlich anhand des
vorhandenen Codes überprüft.

**Prüfung:**

Die automatisierten Tests wurden mit
`npm test -- --watch=false` ausgeführt.

Alle 30 Tests waren erfolgreich.

Die manuellen Tests wurden im Browser durchgeführt.
Die Ergebnisse wurden mit Screenshots festgehalten
und mit den OpenSpec-Spezifikationen verglichen.

Es wurde kein Programmcode verändert.
Die E-Mail-Funktionen wurden nur mit Mock-Daten getestet.

**Erkenntnis:**

Ich habe gelernt, dass erfolgreiche automatisierte Tests
nicht automatisch bedeuten, dass alle Anforderungen erfüllt
sind.

Durch den Vergleich mit OpenSpec konnte ich genauer
feststellen, welche Szenarien erfüllt sind und wo
Abweichungen bestehen.

Die KI war bei der Auswertung und Dokumentation hilfreich,
aber die Tests und die endgültige Überprüfung habe ich
selbst durchgeführt.


### Ergänzung – Abschließender Spec-Abgleich (12.12.2026)

Nach den Funktionstests habe ich mit ChatGPT den Spec-Abgleich
noch einmal vollständig mit den OpenSpec-Szenarien verglichen.

Dabei habe ich festgestellt, dass einige Szenarien in der ersten
Tabelle fehlten und manche Bewertungen zu streng waren.

Ich habe deshalb die Bewertungen überarbeitet und zwischen
erfüllten, teilweise erfüllten, nicht umgesetzten und nicht
geprüften Szenarien unterschieden.

Für die drei Kernfeatures F-02, F-12 und F-13 wurden insgesamt
19 funktionale Szenarien dokumentiert:

- 16 Szenarien: Ja
- 2 Szenarien: Teilweise
- 1 Szenario: Nein

Zusätzlich wurden weitere vorhandene Funktionen und
nicht-funktionale Anforderungen berücksichtigt.

**Bewertung:**

Die KI hat bei der Vollständigkeitsprüfung und Formulierung
geholfen. Ich habe die Ergebnisse mit den vorhandenen
Spezifikationen, dem Code und den bisherigen Tests abgeglichen.

Wichtig war mir, dass ein fehlender Test nicht automatisch
als fehlgeschlagene Funktion bewertet wird. Außerdem ist
ein MockBackend laut Aufgabenstellung ausdrücklich erlaubt.

**Prüfung:**

Die Tabelle wurde mit den OpenSpec-Requirements verglichen.
Bereits durchgeführte Browser- und Unit-Tests wurden als
Nachweise verwendet. Es wurden keine zusätzlichen
Funktionstests ausgeführt und keine Änderungen am
Programmcode vorgenommen.

**Erkenntnis:**

Ich habe gelernt, wie wichtig es ist, vor der Bewertung
alle Scenarios vollständig zu erfassen und zwischen einem
tatsächlichen Fehler und einem fehlenden Testnachweis
zu unterscheiden.

## Eintrag 14 – 13.12.2026, Erich

**Werkzeug & Modell:** Claude (Claude-App, Modell Claude Opus 5.5)

**Ziel:** Abgabedokument erstellen, Repository vor der Abgabe prüfen, Reflexionen sprachlich korrigieren

**Prompts (Auszug):**
- „Mach nochmal ein Abgabedokument, in dem nur der Part mal gemacht wird, und arbeite die Iterationsreflexion von mir ein. Bitte nur Rechtschreibung verbessern, inhaltlich so lassen“
- „Kannst du mir nur die wichtigsten Abweichungen, dnochmal kurz zusammenfassen?“
- „Check nochmal das Repo, wie mache ich dann den finalen Commit mit dem finalen Tag am besten ohne das ich was ändere ?“

**Ergebnis:**
- Entwurf des Abgabedokuments (Kapitel 1–3 aus Repository, Proposals und Git-Historie befüllt; Kapitel 5 für Omar freigelassen)
- Prüfung des Repositorys: fehlender Tag v-final, „MUSS“ statt SHALL in „Verzögerungsarme Audioübertragung“, fehlende Requirement zur Datenauskunft (Art. 15), veraltete Stellen im Spec-Abgleich
- Rechtschreibkorrektur der Iterationsreflexionen und der Abschlussreflexion
- Liste der wichtigsten Abweichungen als Grundlage für die Abschlussreflexion
- openspec validate --all --strict: 5 von 5 Specs fehlerfrei

**Bewertung:**
- Kapitelstruktur und Inhalte von Kapitel 1–3 übernommen; Kapitel 4 (Qualität und Rückverfolgbarkeit) selbst gestrichen, da laut Angabe nur im Repository gefordert
- Korrektur der Requirement von Marcel übernommen (SHALL, Glossarbegriff „Sprachanruf“, messbares THEN)
- Reflexionen: nur Rechtschreibung übernommen, Inhalt bewusst unverändert gelassen

**Prüfung:** Inhalte des Abgabedokuments mit Repository, Proposals und Logbuch abgeglichen; Inhaltsverzeichnis in Word im Browser neu erstellt

**Erkenntnis:** War für die Abschluss Doc und meine schwache Rechtschreibung wichtig 