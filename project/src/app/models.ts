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
  /** Optionale E-Mail-Adresse im Profil (nicht zu verwechseln mit verbundenen E-Mail-Konten). */
  email?: string;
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

/** Unterstützte E-Mail-Provider im Prototyp. */
export type EmailProvider = 'Gmail' | 'Outlook';

/** Richtung einer E-Mail aus Sicht der angemeldeten Benutzer:in. */
export type EmailRichtung = 'gesendet' | 'empfangen';

/** Mit M2 verbundenes E-Mail-Konto (im Prototyp simuliert). */
export interface EmailKonto {
  readonly id: string;
  /** Benutzername des M2-Kontos, zu dem dieses E-Mail-Konto gehört. */
  readonly besitzer: string;
  readonly adresse: string;
  readonly provider: EmailProvider;
}

/** Einzelne E-Mail. Eine E-Mail ist keine Chat-Nachricht. */
export interface Email {
  readonly id: string;
  /** Verbundenes E-Mail-Konto, über das die E-Mail gesendet/empfangen wurde. */
  readonly kontoId: string;
  readonly vonAdresse: string;
  readonly anAdresse: string;
  readonly betreff: string;
  readonly text: string;
  /** Zitierter Verlauf früherer E-Mails; wird in der Anzeige ausgeblendet. */
  readonly zitat?: string;
  readonly richtung: EmailRichtung;
  readonly zeitpunkt: number;
  gelesen: boolean;
}

/**
 * Abgeleiteter E-Mail-Chat: alle E-Mails mit einer E-Mail-Adresse,
 * zusammengeführt über alle verbundenen E-Mail-Konten der Benutzer:in.
 */
export interface EmailChat {
  readonly adresse: string;
  readonly emails: readonly Email[];
  /** Anzahl ungelesener empfangener E-Mails. */
  readonly ungelesen: number;
}
