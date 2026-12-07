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