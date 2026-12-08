# privacy Specification

## Purpose
Schutz von Chat-Nachrichten durch Ende-zu-Ende-Verschlüsselung, sodass nur Sender:in und Empfänger:in sie lesen können, auch der Betreiber nicht.

## Requirements

### Requirement: Chat-Nachrichten Ende-zu-Ende-verschlüsseln
M2 SHALL jede Chat-Nachricht vor dem Senden auf dem Gerät der Absenderin oder des Absenders mit Ende-zu-Ende-Verschlüsselung verschlüsseln.

Quelle: F-08 · Auftraggeber (S-01, Privacy)

#### Scenario: Chat-Nachricht auf dem Server
- **WHEN** eine Chat-Nachricht über die Server von M2 übertragen wird
- **THEN** liegt die Chat-Nachricht auf den Servern ausschließlich verschlüsselt vor und ist für den Betreiber nicht lesbar

#### Scenario: Chat-Nachricht beim Empfang
- **WHEN** die Empfängerin oder der Empfänger eine verschlüsselte Chat-Nachricht erhält
- **THEN** entschlüsselt M2 die Chat-Nachricht auf deren Gerät und zeigt sie im Chat lesbar an

### Requirement: Verschlüsselungshinweis anzeigen
M2 SHALL in jedem Chat einen Hinweis anzeigen, dass die Chat-Nachrichten dieses Chats Ende-zu-Ende-verschlüsselt sind.

Quelle: F-08 (abgeleitet) · Auftraggeber (S-01, Privacy)

#### Scenario: Chat öffnen
- **WHEN** Benutzer:in einen Chat öffnet
- **THEN** zeigt M2 im Chat den Hinweis „Chat-Nachrichten in diesem Chat sind Ende-zu-Ende-verschlüsselt“ an