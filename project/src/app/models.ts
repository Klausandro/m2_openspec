// Datenmodelle für den M2-Prototyp (simuliertes Backend).
// Begriffe gemäß openspec/glossary.md.

/** Status einer Chat-Nachricht im Prototyp. */
export type NachrichtStatus = 'gesendet' | 'nicht-gesendet';

/** M2-Konto mit zugehörigem Profil. */
export interface Konto {
  readonly id: string;
  anzeigename: string;
  benutzername: string;
  telefonnummer: string;
  passwort: string;
  /** Optionales Profilbild als Data-URL. */
  profilbild?: string;
}

/** Einzelne Chat-Nachricht in einem Chat. */
export interface ChatNachricht {
  readonly id: string;
  readonly chatId: string;
  readonly vonBenutzername: string;
  readonly text: string;
  readonly zeitpunkt: number;
  status: NachrichtStatus;
}

/** Chat zwischen Benutzer:innen (im Prototyp Einzelchat). */
export interface Chat {
  readonly id: string;
  /** Benutzernamen der Teilnehmer:innen. */
  readonly teilnehmer: readonly string[];
}
