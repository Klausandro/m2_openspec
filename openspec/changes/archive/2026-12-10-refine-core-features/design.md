# Design

## Context

Siehe proposal.md – Why. Diese Iteration erweitert die bestehenden Specs (account, messaging, mail) um Fehler-, Rand- und Alternativszenarien und wird als lauffähiger Prototyp umgesetzt. Laut Projektkontext (openspec/config.yaml) wird der Prototyp als Web-App mit simuliertem Backend (Mock-Daten, lokaler Speicher) gebaut. Es existiert noch kein Code; dieses Dokument legt die technische Grundlage für den ersten Prototyp fest.

## Goals / Non-Goals

**Goals:**
- Lauffähiger Web-App-Prototyp, der Registrierung, Anmeldung und Chat-Nachricht senden inklusive der in den Specs ergänzten Fehlerfälle demonstriert.
- Simuliertes Backend ohne echten Server, damit der Prototyp lokal ohne Netzwerk- und Provider-Abhängigkeiten vorführbar ist.
- Fehler-, Rand- und Alternativfälle aus den Delta-Specs sind im Prototyp sichtbar auslösbar.

**Non-Goals:**
- Kein echtes Backend, keine echte Datenbank, keine echte Ende-zu-Ende-Verschlüsselung (RB-03) – im Prototyp nur simuliert.
- Keine echte Anbindung an E-Mail-Provider (Gmail, Outlook) und keinen echten SMS-Versand; diese werden gemockt.
- iOS- und Android-Apps sind nicht Teil des Prototyps (nur Web-App).
- Mail- und Sprachnachricht-Oberflächen werden in den Specs beschrieben, aber in diesem Prototyp nicht als Oberfläche umgesetzt (siehe tasks.md).

## Decisions

- **Framework Angular + Tailwind CSS.** Angular strukturiert den Prototyp in Komponenten und Services; Tailwind CSS liefert das Styling ohne eigenes Design-System. Alternative React wurde verworfen, weil die Vorgabe Angular nennt und der klare Service-Layer von Angular das simulierte Backend sauber kapselt.
- **Simuliertes Backend als Angular-Service mit localStorage.** Ein zentraler Service (z. B. `MockBackendService`) hält M2-Konten, Chats und Chat-Nachrichten als Mock-Daten und persistiert sie im `localStorage` des Browsers. Dadurch bleiben Daten über einen Seiten-Reload erhalten, ohne echten Server. Alternative In-Memory-State wurde verworfen, weil Daten dann bei jedem Reload verloren gingen und Mehrfachkonten (für den Fehlerfall „Benutzername bereits vergeben“) schlechter demonstrierbar wären.
- **Fehlerfälle über steuerbare Simulation auslösen.** Der fehlende Internetzugang wird über einen umschaltbaren Zustand im Service simuliert (statt `navigator.onLine`), damit der Fehlerfall im Prototyp jederzeit reproduzierbar vorgeführt werden kann. Der verweigerte Mikrofonzugriff und abgelehnter Provider-Zugriff werden analog über simulierte Rückgaben ausgelöst.
- **SMS-Code zum Zurücksetzen des Passworts wird angezeigt statt versendet.** Da kein echter SMS-Versand möglich ist, zeigt der Prototyp den generierten Code in der Oberfläche (bzw. Konsole) an, damit das Szenario „Passwort zurücksetzen“ durchgespielt werden kann.
- **Fehlversuchszähler im Service.** Der Zähler für falsche Anmeldedaten (Angebot „Passwort zurücksetzen“ ab dem dritten Fehlversuch) wird pro Benutzername im Service geführt und bei erfolgreicher Anmeldung zurückgesetzt.

## Risks / Trade-offs

- [localStorage ist nicht verschlüsselt und pro Browser/Gerät isoliert] → Für den Prototyp akzeptiert; im Prototyp werden keine echten personenbezogenen Daten verwendet, nur Mock-Daten.
- [Simulierte Fehlerzustände entsprechen nicht exakt echten Browser-/Provider-Fehlern] → Die Specs beschreiben das beobachtbare Verhalten; die Simulation bildet nur die Auslöser nach. Die echte Umsetzung bleibt späteren Iterationen vorbehalten.
- [Nur Registrierung, Anmeldung und Chat sind als Oberfläche umgesetzt] → Die übrigen Szenarien (Medien > 100 MB, Mikrofon, Mail) sind spezifiziert, aber im Prototyp optional; dadurch bleibt der Prototyp im Rahmen der Übung überschaubar.

## Open Questions

Keine.
