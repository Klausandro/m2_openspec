import { computed, inject, PLATFORM_ID, Service, signal } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { Chat, ChatNachricht, Konto, NachrichtStatus } from './models';

/** Ergebnis einer Registrierung. */
export type RegistrierErgebnis = { ok: true } | { ok: false; fehler: string };

/** Ergebnis einer Anmeldung inklusive Zähler für Fehlversuche. */
export type AnmeldeErgebnis =
  | { ok: true }
  | { ok: false; fehler: string; fehlversuche: number; resetAnbieten: boolean };

/** Ergebnis des Anforderns eines SMS-Codes zum Zurücksetzen des Passworts. */
export type CodeErgebnis =
  | { ok: true; code: string; telefonnummer: string }
  | { ok: false; fehler: string };

/** Ergebnis eines Versuchs, das Passwort mit einem SMS-Code zurückzusetzen. */
export type ResetErgebnis = { ok: true } | { ok: false; fehler: string };

const STORAGE_KEY = 'm2-prototyp';
/** Gültigkeitsdauer des SMS-Codes in Millisekunden. */
const CODE_GUELTIGKEIT_MS = 30_000;

interface GespeicherterZustand {
  konten: Konto[];
  chats: Chat[];
  nachrichten: ChatNachricht[];
  angemeldet: string | null;
}

/**
 * Simuliertes Backend des M2-Prototyps: hält M2-Konten, Chats und
 * Chat-Nachrichten als Mock-Daten und persistiert sie im localStorage.
 */
@Service()
export class MockBackend {
  private readonly istBrowser = isPlatformBrowser(inject(PLATFORM_ID));

  private readonly _konten = signal<Konto[]>([]);
  private readonly _chats = signal<Chat[]>([]);
  private readonly _nachrichten = signal<ChatNachricht[]>([]);
  private readonly _angemeldet = signal<string | null>(null);
  private readonly _online = signal(true);

  /** Fehlversuche pro Benutzername (nur im Arbeitsspeicher). */
  private readonly fehlversuche = new Map<string, number>();
  /** Offene SMS-Codes pro Benutzername (nur im Arbeitsspeicher). */
  private readonly codes = new Map<string, { code: string; ablauf: number }>();

  /** Verbindungszustand des Prototyps (umschaltbar). */
  readonly online = this._online.asReadonly();
  /** Benutzername der angemeldeten Benutzer:in oder null. */
  readonly angemeldet = this._angemeldet.asReadonly();

  /** Das M2-Konto der angemeldeten Benutzer:in. */
  readonly angemeldetesKonto = computed<Konto | undefined>(() =>
    this._konten().find((k) => k.benutzername === this._angemeldet()),
  );

  /** Alle Chats der angemeldeten Benutzer:in. */
  readonly meineChats = computed<Chat[]>(() => {
    const ich = this._angemeldet();
    if (!ich) return [];
    return this._chats().filter((c) => c.teilnehmer.includes(ich));
  });

  constructor() {
    this.laden();
  }

  // ---- Persistenz -------------------------------------------------------

  private laden(): void {
    if (!this.istBrowser) return;
    const roh = localStorage.getItem(STORAGE_KEY);
    if (roh) {
      try {
        const z = JSON.parse(roh) as GespeicherterZustand;
        this._konten.set(z.konten ?? []);
        this._chats.set(z.chats ?? []);
        this._nachrichten.set(z.nachrichten ?? []);
        this._angemeldet.set(z.angemeldet ?? null);
        return;
      } catch {
        // Beschädigte Daten: mit Demo-Daten neu starten.
      }
    }
    this.demoDatenAnlegen();
  }

  private speichern(): void {
    if (!this.istBrowser) return;
    const z: GespeicherterZustand = {
      konten: this._konten(),
      chats: this._chats(),
      nachrichten: this._nachrichten(),
      angemeldet: this._angemeldet(),
    };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(z));
  }

  private demoDatenAnlegen(): void {
    this._konten.set([
      {
        id: this.id(),
        anzeigename: 'Anna Beispiel',
        benutzername: 'anna',
        telefonnummer: '+43 660 1111111',
        passwort: 'passwort123',
      },
      {
        id: this.id(),
        anzeigename: 'Ben Beispiel',
        benutzername: 'ben',
        telefonnummer: '+43 660 2222222',
        passwort: 'passwort123',
      },
    ]);
    this.speichern();
  }

  private id(): string {
    return (
      globalThis.crypto?.randomUUID?.() ??
      `id-${Date.now()}-${Math.random().toString(16).slice(2)}`
    );
  }

  // ---- Registrierung (account) ------------------------------------------

  register(daten: {
    anzeigename: string;
    benutzername: string;
    telefonnummer: string;
    passwort: string;
    profilbild?: string;
  }): RegistrierErgebnis {
    const benutzername = daten.benutzername.trim();
    if (this.findeKonto(benutzername)) {
      return { ok: false, fehler: 'Dieser Benutzername ist bereits vergeben.' };
    }
    const konto: Konto = {
      id: this.id(),
      anzeigename: daten.anzeigename.trim(),
      benutzername,
      telefonnummer: daten.telefonnummer.trim(),
      passwort: daten.passwort,
      profilbild: daten.profilbild,
    };
    this._konten.update((k) => [...k, konto]);
    this._angemeldet.set(konto.benutzername);
    this.speichern();
    return { ok: true };
  }

  // ---- Anmeldung (account) ----------------------------------------------

  login(benutzername: string, passwort: string): AnmeldeErgebnis {
    const name = benutzername.trim();
    const konto = this.findeKonto(name);
    if (konto && konto.passwort === passwort) {
      this.fehlversuche.delete(name);
      this._angemeldet.set(konto.benutzername);
      this.speichern();
      return { ok: true };
    }
    const anzahl = (this.fehlversuche.get(name) ?? 0) + 1;
    this.fehlversuche.set(name, anzahl);
    return {
      ok: false,
      fehler: 'Benutzername oder Passwort sind falsch.',
      fehlversuche: anzahl,
      resetAnbieten: anzahl >= 3,
    };
  }

  /** Anzahl der aktuellen Fehlversuche für einen Benutzernamen. */
  fehlversucheFuer(benutzername: string): number {
    return this.fehlversuche.get(benutzername.trim()) ?? 0;
  }

  logout(): void {
    this._angemeldet.set(null);
    this.speichern();
  }

  // ---- Passwort zurücksetzen (account) ----------------------------------

  /** Fordert einen SMS-Code an. Im Prototyp wird der Code zurückgegeben statt versendet. */
  resetCodeAnfordern(benutzername: string): CodeErgebnis {
    const konto = this.findeKonto(benutzername);
    if (!konto) {
      return { ok: false, fehler: 'Es gibt kein M2-Konto mit diesem Benutzernamen.' };
    }
    const code = String(Math.floor(100000 + Math.random() * 900000));
    this.codes.set(konto.benutzername, { code, ablauf: Date.now() + CODE_GUELTIGKEIT_MS });
    return { ok: true, code, telefonnummer: konto.telefonnummer };
  }

  resetPasswort(benutzername: string, code: string, neuesPasswort: string): ResetErgebnis {
    const konto = this.findeKonto(benutzername);
    const eintrag = konto ? this.codes.get(konto.benutzername) : undefined;
    if (!konto || !eintrag) {
      return { ok: false, fehler: 'Bitte zuerst einen SMS-Code anfordern.' };
    }
    if (eintrag.code !== code.trim()) {
      return { ok: false, fehler: 'Der eingegebene Code ist falsch.' };
    }
    if (Date.now() > eintrag.ablauf) {
      return { ok: false, fehler: 'Der SMS-Code ist abgelaufen. Bitte neuen Code anfordern.' };
    }
    this._konten.update((liste) =>
      liste.map((k) => (k.id === konto.id ? { ...k, passwort: neuesPasswort } : k)),
    );
    this.codes.delete(konto.benutzername);
    this.fehlversuche.delete(konto.benutzername);
    this.speichern();
    return { ok: true };
  }

  // ---- Verbindungszustand (messaging) -----------------------------------

  /** Schaltet den simulierten Verbindungszustand um; bei online werden offene Nachrichten gesendet. */
  verbindungUmschalten(): void {
    this.verbindungSetzen(!this._online());
  }

  verbindungSetzen(online: boolean): void {
    this._online.set(online);
    if (online) this.ausstehendeSenden();
  }

  private ausstehendeSenden(): void {
    this._nachrichten.update((liste) =>
      liste.map((n) =>
        n.status === 'nicht-gesendet' ? { ...n, status: 'gesendet' as NachrichtStatus } : n,
      ),
    );
    this.speichern();
  }

  // ---- Chat-Nachrichten (messaging) -------------------------------------

  /** Sucht ein Konto anhand des Benutzernamens (ohne Groß-/Kleinschreibung). */
  findeKonto(benutzername: string): Konto | undefined {
    const name = benutzername.trim().toLowerCase();
    return this._konten().find((k) => k.benutzername.toLowerCase() === name);
  }

  /** Nachrichten eines Chats in zeitlicher Reihenfolge. */
  nachrichtenVon(chatId: string): ChatNachricht[] {
    return this._nachrichten()
      .filter((n) => n.chatId === chatId)
      .sort((a, b) => a.zeitpunkt - b.zeitpunkt);
  }

  /** Liefert den bestehenden Einzelchat mit einem Benutzernamen oder undefined. */
  chatMit(benutzername: string): Chat | undefined {
    const ich = this._angemeldet();
    const name = benutzername.trim().toLowerCase();
    if (!ich) return undefined;
    return this._chats().find(
      (c) =>
        c.teilnehmer.length === 2 &&
        c.teilnehmer.includes(ich) &&
        c.teilnehmer.some((t) => t.toLowerCase() === name),
    );
  }

  /**
   * Sendet eine Chat-Nachricht an eine andere Benutzer:in. Legt bei Bedarf einen
   * Einzelchat an. Ohne Internetverbindung wird die Nachricht als "nicht gesendet"
   * markiert.
   */
  nachrichtSenden(
    anBenutzername: string,
    text: string,
  ): { ok: true; chat: Chat } | { ok: false; fehler: string } {
    const ich = this._angemeldet();
    if (!ich) return { ok: false, fehler: 'Nicht angemeldet.' };

    const empfaenger = this.findeKonto(anBenutzername);
    if (!empfaenger) {
      return { ok: false, fehler: 'Es gibt kein M2-Konto mit diesem Benutzernamen.' };
    }
    if (empfaenger.benutzername === ich) {
      return { ok: false, fehler: 'Eine Chat-Nachricht an sich selbst ist nicht möglich.' };
    }

    let chat = this.chatMit(empfaenger.benutzername);
    if (!chat) {
      chat = { id: this.id(), teilnehmer: [ich, empfaenger.benutzername] };
      this._chats.update((c) => [...c, chat as Chat]);
    }

    const nachricht: ChatNachricht = {
      id: this.id(),
      chatId: chat.id,
      vonBenutzername: ich,
      text: text.trim(),
      zeitpunkt: Date.now(),
      status: this._online() ? 'gesendet' : 'nicht-gesendet',
    };
    this._nachrichten.update((n) => [...n, nachricht]);
    this.speichern();
    return { ok: true, chat };
  }

  /** Setzt alle Daten zurück (nur für Entwicklung/Demo). */
  zuruecksetzen(): void {
    this.fehlversuche.clear();
    this.codes.clear();
    this._nachrichten.set([]);
    this._chats.set([]);
    this._angemeldet.set(null);
    this.demoDatenAnlegen();
  }
}
