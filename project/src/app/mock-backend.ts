import { computed, inject, PLATFORM_ID, Service, signal } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import {
  Chat,
  ChatNachricht,
  Email,
  EmailChat,
  EmailKonto,
  EmailProvider,
  Konto,
  NachrichtStatus,
} from './models';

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

/** Ergebnis einer Weiterleitung einer Chat-Nachricht als E-Mail (F-12). */
export type WeiterleitenErgebnis =
  | { ok: true }
  | { ok: false; fehler: string; keinKonto: boolean };

const STORAGE_KEY = 'm2-prototyp';
/** Gültigkeitsdauer des SMS-Codes in Millisekunden. */
const CODE_GUELTIGKEIT_MS = 30_000;
/** Mindestlänge eines Passworts in Zeichen (RB-03 IT-Sicherheit). */
export const PASSWORT_MIN_LAENGE = 10;
/** Hinweistext zur Passwort-Mindestlänge. */
export const PASSWORT_ZU_KURZ = `Das Passwort muss mindestens ${PASSWORT_MIN_LAENGE} Zeichen lang sein.`;

interface GespeicherterZustand {
  konten: Konto[];
  chats: Chat[];
  nachrichten: ChatNachricht[];
  emailKonten: EmailKonto[];
  emails: Email[];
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
  private readonly _emailKonten = signal<EmailKonto[]>([]);
  private readonly _emails = signal<Email[]>([]);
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

  /** Verbundene E-Mail-Konten der angemeldeten Benutzer:in. */
  readonly meineEmailKonten = computed<EmailKonto[]>(() => {
    const ich = this._angemeldet();
    if (!ich) return [];
    return this._emailKonten().filter((k) => k.besitzer === ich);
  });

  /**
   * E-Mail-Chats der angemeldeten Benutzer:in: alle E-Mails über ihre
   * verbundenen E-Mail-Konten, gruppiert nach der E-Mail-Adresse der
   * Gegenstelle und so über mehrere Konten hinweg zusammengeführt.
   */
  readonly meineEmailChats = computed<EmailChat[]>(() => {
    const kontoIds = new Set(this.meineEmailKonten().map((k) => k.id));
    if (kontoIds.size === 0) return [];
    const gruppen = new Map<string, Email[]>();
    for (const email of this._emails()) {
      if (!kontoIds.has(email.kontoId)) continue;
      const adresse = this.gegenstelle(email);
      const liste = gruppen.get(adresse) ?? [];
      liste.push(email);
      gruppen.set(adresse, liste);
    }
    return [...gruppen.entries()]
      .map(([adresse, emails]) => {
        const sortiert = [...emails].sort((a, b) => a.zeitpunkt - b.zeitpunkt);
        return {
          adresse,
          emails: sortiert,
          ungelesen: sortiert.filter((e) => e.richtung === 'empfangen' && !e.gelesen).length,
        } satisfies EmailChat;
      })
      .sort((a, b) => b.emails[b.emails.length - 1].zeitpunkt - a.emails[a.emails.length - 1].zeitpunkt);
  });

  /** E-Mail-Adresse der Gegenstelle einer E-Mail (bei empfangen der Absender). */
  private gegenstelle(email: Email): string {
    return email.richtung === 'empfangen' ? email.vonAdresse : email.anAdresse;
  }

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
        this._emailKonten.set(z.emailKonten ?? []);
        this._emails.set(z.emails ?? []);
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
      emailKonten: this._emailKonten(),
      emails: this._emails(),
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

    // Zwei verbundene E-Mail-Konten für anna (Gmail und Outlook),
    // damit die Zusammenführung über mehrere Konten sichtbar wird.
    const gmail: EmailKonto = {
      id: this.id(),
      besitzer: 'anna',
      adresse: 'anna@gmail.com',
      provider: 'Gmail',
    };
    const outlook: EmailKonto = {
      id: this.id(),
      besitzer: 'anna',
      adresse: 'anna@outlook.com',
      provider: 'Outlook',
    };
    this._emailKonten.set([gmail, outlook]);

    const t0 = Date.parse('2026-12-01T09:00:00Z');
    const tag = 86_400_000;
    const kontakt = 'kontakt@firma.at';
    this._emails.set([
      // E-Mail-Chat mit kontakt@firma.at – über BEIDE Konten zusammengeführt.
      {
        id: this.id(),
        kontoId: gmail.id,
        vonAdresse: kontakt,
        anAdresse: gmail.adresse,
        betreff: 'Angebot für das Projekt',
        text: 'Guten Tag, anbei unser Angebot. Bitte um Rückmeldung.',
        richtung: 'empfangen',
        zeitpunkt: t0,
        gelesen: true,
      },
      {
        id: this.id(),
        kontoId: gmail.id,
        vonAdresse: gmail.adresse,
        anAdresse: kontakt,
        betreff: 'Re: Angebot für das Projekt',
        text: 'Vielen Dank, das Angebot sieht gut aus.',
        zitat: 'Guten Tag, anbei unser Angebot. Bitte um Rückmeldung.',
        richtung: 'gesendet',
        zeitpunkt: t0 + tag,
        gelesen: true,
      },
      {
        id: this.id(),
        kontoId: outlook.id,
        vonAdresse: kontakt,
        anAdresse: outlook.adresse,
        betreff: 'Rückfrage zum Termin',
        text: 'Passt Ihnen Donnerstag um 10 Uhr?',
        richtung: 'empfangen',
        zeitpunkt: t0 + 2 * tag,
        gelesen: false,
      },
      // Zweiter E-Mail-Chat mit einer anderen Adresse.
      {
        id: this.id(),
        kontoId: gmail.id,
        vonAdresse: 'news@verein.at',
        anAdresse: gmail.adresse,
        betreff: 'Newsletter Dezember',
        text: 'Die wichtigsten Termine im Dezember.',
        richtung: 'empfangen',
        zeitpunkt: t0 + 3 * tag,
        gelesen: false,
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
    if (daten.passwort.length < PASSWORT_MIN_LAENGE) {
      return { ok: false, fehler: PASSWORT_ZU_KURZ };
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

  // ---- Profil bearbeiten (account, F-01) --------------------------------

  /**
   * Ändert Anzeigename, Profilbild und E-Mail-Adresse im Profil der
   * angemeldeten Benutzer:in. Ein undefined-Feld bleibt unverändert.
   */
  profilBearbeiten(aenderungen: {
    anzeigename?: string;
    profilbild?: string;
    email?: string;
  }): { ok: true } | { ok: false; fehler: string } {
    const ich = this._angemeldet();
    if (!ich) return { ok: false, fehler: 'Nicht angemeldet.' };
    this._konten.update((liste) =>
      liste.map((k) => {
        if (k.benutzername !== ich) return k;
        return {
          ...k,
          anzeigename: aenderungen.anzeigename?.trim() || k.anzeigename,
          profilbild: aenderungen.profilbild !== undefined ? aenderungen.profilbild : k.profilbild,
          email: aenderungen.email !== undefined ? aenderungen.email.trim() : k.email,
        };
      }),
    );
    this.speichern();
    return { ok: true };
  }

  // ---- M2-Konto löschen (account, DSGVO Art. 17) ------------------------

  /**
   * Löscht das M2-Konto der angemeldeten Benutzer:in samt allen
   * personenbezogenen Daten (Chats, Chat-Nachrichten, verbundene
   * E-Mail-Konten und deren E-Mails) und meldet die Benutzer:in ab.
   */
  kontoLoeschen(): { ok: true } | { ok: false; fehler: string } {
    const ich = this._angemeldet();
    if (!ich) return { ok: false, fehler: 'Nicht angemeldet.' };

    // Chats der Benutzer:in und deren Chat-Nachrichten entfernen.
    const meineChatIds = new Set(
      this._chats().filter((c) => c.teilnehmer.includes(ich)).map((c) => c.id),
    );
    this._nachrichten.update((liste) =>
      liste.filter((n) => !meineChatIds.has(n.chatId) && n.vonBenutzername !== ich),
    );
    this._chats.update((liste) => liste.filter((c) => !c.teilnehmer.includes(ich)));

    // Verbundene E-Mail-Konten und deren E-Mails entfernen.
    const meineKontoIds = new Set(
      this._emailKonten().filter((k) => k.besitzer === ich).map((k) => k.id),
    );
    this._emails.update((liste) => liste.filter((e) => !meineKontoIds.has(e.kontoId)));
    this._emailKonten.update((liste) => liste.filter((k) => k.besitzer !== ich));

    // M2-Konto entfernen und abmelden.
    this._konten.update((liste) => liste.filter((k) => k.benutzername !== ich));
    this.fehlversuche.delete(ich);
    this.codes.delete(ich);
    this._angemeldet.set(null);
    this.speichern();
    return { ok: true };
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
    if (neuesPasswort.length < PASSWORT_MIN_LAENGE) {
      return { ok: false, fehler: PASSWORT_ZU_KURZ };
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

  // ---- E-Mail-Konto verbinden (mail, F-09) ------------------------------

  /** Verbindet ein E-Mail-Konto (im Prototyp ohne echten E-Mail-Provider). */
  emailKontoVerbinden(
    adresse: string,
    provider: EmailProvider,
  ): { ok: true } | { ok: false; fehler: string } {
    const ich = this._angemeldet();
    if (!ich) return { ok: false, fehler: 'Nicht angemeldet.' };
    const normalisiert = adresse.trim().toLowerCase();
    if (!normalisiert.includes('@')) {
      return { ok: false, fehler: 'Bitte eine gültige E-Mail-Adresse angeben.' };
    }
    if (this.meineEmailKonten().some((k) => k.adresse.toLowerCase() === normalisiert)) {
      return { ok: false, fehler: 'Dieses E-Mail-Konto ist bereits verbunden.' };
    }
    const konto: EmailKonto = { id: this.id(), besitzer: ich, adresse: normalisiert, provider };
    this._emailKonten.update((liste) => [...liste, konto]);
    this.speichern();
    return { ok: true };
  }

  // ---- E-Mail-Chat (mail, F-13) -----------------------------------------

  /** E-Mails eines E-Mail-Chats (einer Adresse) in zeitlicher Reihenfolge. */
  emailsVon(adresse: string): Email[] {
    return this.meineEmailChats().find((c) => c.adresse === adresse)?.emails.slice() ?? [];
  }

  /** Markiert alle empfangenen E-Mails einer Adresse als gelesen. */
  emailChatGelesen(adresse: string): void {
    let geaendert = false;
    this._emails.update((liste) =>
      liste.map((e) => {
        if (this.gegenstelle(e) === adresse && e.richtung === 'empfangen' && !e.gelesen) {
          geaendert = true;
          return { ...e, gelesen: true };
        }
        return e;
      }),
    );
    if (geaendert) this.speichern();
  }

  /** Zuletzt empfangene E-Mail eines E-Mail-Chats oder undefined. */
  letzteEmpfangene(adresse: string): Email | undefined {
    return this.emailsVon(adresse)
      .filter((e) => e.richtung === 'empfangen')
      .at(-1);
  }

  /**
   * Antwortet im E-Mail-Chat auf eine empfangene E-Mail. Die Antwort wird mit
   * dem Betreff „Re: “ über das verbundene E-Mail-Konto versendet, über das die
   * beantwortete E-Mail empfangen wurde.
   */
  emailAntworten(email: Email, text: string): { ok: true } | { ok: false; fehler: string } {
    const konto = this._emailKonten().find((k) => k.id === email.kontoId);
    if (!konto) return { ok: false, fehler: 'Das verbundene E-Mail-Konto wurde nicht gefunden.' };
    const antwort: Email = {
      id: this.id(),
      kontoId: konto.id,
      vonAdresse: konto.adresse,
      anAdresse: email.vonAdresse,
      betreff: `Re: ${email.betreff}`,
      text: text.trim(),
      zitat: email.text,
      richtung: 'gesendet',
      zeitpunkt: Date.now(),
      gelesen: true,
    };
    this._emails.update((liste) => [...liste, antwort]);
    this.speichern();
    return { ok: true };
  }

  /**
   * Simuliert den Eingang einer neuen E-Mail (ohne echten E-Mail-Provider).
   * Die E-Mail erscheint im E-Mail-Chat der Absenderadresse als ungelesen.
   */
  emailEmpfangen(
    vonAdresse: string,
    betreff: string,
    text: string,
    kontoId?: string,
  ): { ok: true } | { ok: false; fehler: string } {
    const konto = kontoId
      ? this.meineEmailKonten().find((k) => k.id === kontoId)
      : this.meineEmailKonten()[0];
    if (!konto) return { ok: false, fehler: 'Kein verbundenes E-Mail-Konto vorhanden.' };
    const email: Email = {
      id: this.id(),
      kontoId: konto.id,
      vonAdresse: vonAdresse.trim().toLowerCase(),
      anAdresse: konto.adresse,
      betreff: betreff.trim(),
      text: text.trim(),
      richtung: 'empfangen',
      zeitpunkt: Date.now(),
      gelesen: false,
    };
    this._emails.update((liste) => [...liste, email]);
    this.speichern();
    return { ok: true };
  }

  // ---- Weiterleitung als E-Mail (mail, F-12) ----------------------------

  /**
   * Leitet den Text einer Chat-Nachricht als E-Mail über ein verbundenes
   * E-Mail-Konto weiter. Ohne verbundenes E-Mail-Konto wird keine E-Mail
   * erstellt und ein Hinweis zurückgegeben.
   */
  weiterleitenAlsEmail(chatText: string, anAdresse: string): WeiterleitenErgebnis {
    const konto = this.meineEmailKonten()[0];
    if (!konto) {
      return {
        ok: false,
        keinKonto: true,
        fehler: 'Kein E-Mail-Konto verbunden. Bitte zuerst ein E-Mail-Konto verbinden.',
      };
    }
    const ziel = anAdresse.trim().toLowerCase();
    if (!ziel.includes('@')) {
      return { ok: false, keinKonto: false, fehler: 'Bitte eine gültige E-Mail-Adresse angeben.' };
    }
    const email: Email = {
      id: this.id(),
      kontoId: konto.id,
      vonAdresse: konto.adresse,
      anAdresse: ziel,
      betreff: 'Weitergeleitete Chat-Nachricht',
      text: chatText,
      richtung: 'gesendet',
      zeitpunkt: Date.now(),
      gelesen: true,
    };
    this._emails.update((liste) => [...liste, email]);
    this.speichern();
    return { ok: true };
  }

  /** Setzt alle Daten zurück (nur für Entwicklung/Demo). */
  zuruecksetzen(): void {
    this.fehlversuche.clear();
    this.codes.clear();
    this._nachrichten.set([]);
    this._chats.set([]);
    this._emailKonten.set([]);
    this._emails.set([]);
    this._angemeldet.set(null);
    this.demoDatenAnlegen();
  }
}
