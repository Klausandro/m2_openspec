import { TestBed } from '@angular/core/testing';
import { vi } from 'vitest';
import { MockBackend } from './mock-backend';

describe('MockBackend', () => {
  let backend: MockBackend;

  beforeEach(() => {
    localStorage.clear();
    TestBed.configureTestingModule({});
    backend = TestBed.inject(MockBackend);
  });

  // --- Registrierung (account) ---

  it('registriert ein neues M2-Konto und meldet es an', () => {
    const r = backend.register({
      anzeigename: 'Carla',
      benutzername: 'carla',
      telefonnummer: '+43 1 234',
      passwort: 'geheim1',
    });
    expect(r.ok).toBe(true);
    expect(backend.angemeldet()).toBe('carla');
  });

  it('lehnt die Registrierung bei bereits vergebenem Benutzernamen ab', () => {
    const r = backend.register({
      anzeigename: 'Andere Anna',
      benutzername: 'anna',
      telefonnummer: '+43 1 999',
      passwort: 'geheim1',
    });
    expect(r.ok).toBe(false);
    if (!r.ok) expect(r.fehler).toContain('vergeben');
  });

  // --- Anmeldung (account) ---

  it('meldet mit korrekten Anmeldedaten an', () => {
    const r = backend.login('anna', 'passwort123');
    expect(r.ok).toBe(true);
    expect(backend.angemeldet()).toBe('anna');
  });

  it('bietet nach dem dritten Fehlversuch das Zurücksetzen an', () => {
    expect((backend.login('anna', 'falsch') as { resetAnbieten: boolean }).resetAnbieten).toBe(false);
    backend.login('anna', 'falsch');
    const dritter = backend.login('anna', 'falsch');
    expect(dritter.ok).toBe(false);
    if (!dritter.ok) {
      expect(dritter.fehlversuche).toBe(3);
      expect(dritter.resetAnbieten).toBe(true);
    }
  });

  it('setzt den Fehlversuchszähler bei erfolgreicher Anmeldung zurück', () => {
    backend.login('anna', 'falsch');
    backend.login('anna', 'falsch');
    backend.login('anna', 'passwort123');
    expect(backend.fehlversucheFuer('anna')).toBe(0);
  });

  // --- Passwort zurücksetzen (account) ---

  it('setzt das Passwort mit korrektem SMS-Code zurück', () => {
    const code = backend.resetCodeAnfordern('anna');
    expect(code.ok).toBe(true);
    if (!code.ok) return;
    const reset = backend.resetPasswort('anna', code.code, 'neuesPw1');
    expect(reset.ok).toBe(true);
    expect(backend.login('anna', 'neuesPw1').ok).toBe(true);
  });

  it('ändert das Passwort bei falschem SMS-Code nicht', () => {
    backend.resetCodeAnfordern('anna');
    const reset = backend.resetPasswort('anna', '000000', 'neuesPw1');
    expect(reset.ok).toBe(false);
    expect(backend.login('anna', 'passwort123').ok).toBe(true);
  });

  it('weist einen abgelaufenen SMS-Code zurück', () => {
    vi.useFakeTimers();
    try {
      const code = backend.resetCodeAnfordern('anna');
      if (!code.ok) throw new Error('Code erwartet');
      vi.advanceTimersByTime(31_000);
      const reset = backend.resetPasswort('anna', code.code, 'neuesPw1');
      expect(reset.ok).toBe(false);
      if (!reset.ok) expect(reset.fehler).toContain('abgelaufen');
    } finally {
      vi.useRealTimers();
    }
  });

  // --- Chat-Nachricht senden (messaging) ---

  it('markiert eine Chat-Nachricht online als gesendet', () => {
    backend.register({ anzeigename: 'Carla', benutzername: 'carla', telefonnummer: '+43', passwort: 'geheim1' });
    const r = backend.nachrichtSenden('anna', 'Hallo');
    expect(r.ok).toBe(true);
    if (r.ok) expect(backend.nachrichtenVon(r.chat.id)[0].status).toBe('gesendet');
  });

  it('markiert ohne Verbindung als nicht gesendet und sendet bei Wiederverbindung automatisch', () => {
    backend.register({ anzeigename: 'Carla', benutzername: 'carla', telefonnummer: '+43', passwort: 'geheim1' });
    backend.verbindungSetzen(false);
    const r = backend.nachrichtSenden('anna', 'Offline-Nachricht');
    expect(r.ok).toBe(true);
    if (!r.ok) return;
    expect(backend.nachrichtenVon(r.chat.id)[0].status).toBe('nicht-gesendet');

    backend.verbindungSetzen(true);
    expect(backend.nachrichtenVon(r.chat.id)[0].status).toBe('gesendet');
  });

  // --- E-Mail-Chat (mail, F-13) ---

  const STORAGE_KEY = 'm2-prototyp';

  it('persistiert verbundene E-Mail-Konten und E-Mails im localStorage', () => {
    const roh = localStorage.getItem(STORAGE_KEY);
    expect(roh).not.toBeNull();
    const z = JSON.parse(roh as string);
    expect(z.emailKonten.length).toBe(2);
    expect(z.emails.length).toBeGreaterThan(0);
  });

  it('legt Demo-E-Mail-Konten und Beispiel-E-Mails mehrerer Adressen an', () => {
    backend.login('anna', 'passwort123');
    expect(backend.meineEmailKonten().length).toBe(2);
    const adressen = backend.meineEmailChats().map((c) => c.adresse);
    expect(adressen).toContain('kontakt@firma.at');
    expect(adressen).toContain('news@verein.at');
  });

  it('verbindet ein weiteres E-Mail-Konto und speichert es', () => {
    backend.login('anna', 'passwort123');
    const r = backend.emailKontoVerbinden('anna.neu@gmail.com', 'Gmail');
    expect(r.ok).toBe(true);
    expect(backend.meineEmailKonten().length).toBe(3);
    const z = JSON.parse(localStorage.getItem(STORAGE_KEY) as string);
    expect(z.emailKonten.some((k: { adresse: string }) => k.adresse === 'anna.neu@gmail.com')).toBe(true);
  });

  it('führt E-Mails derselben Adresse aus mehreren Konten in einem E-Mail-Chat zusammen', () => {
    backend.login('anna', 'passwort123');
    const kontaktChats = backend.meineEmailChats().filter((c) => c.adresse === 'kontakt@firma.at');
    expect(kontaktChats.length).toBe(1);
    expect(kontaktChats[0].emails.length).toBe(3);
  });

  it('antwortet mit „Re: “-Betreff über das empfangende E-Mail-Konto', () => {
    backend.login('anna', 'passwort123');
    const original = backend
      .emailsVon('kontakt@firma.at')
      .find((e) => e.richtung === 'empfangen' && e.betreff === 'Rückfrage zum Termin');
    expect(original).toBeDefined();
    if (!original) return;
    const r = backend.emailAntworten(original, 'Donnerstag passt gut.');
    expect(r.ok).toBe(true);
    const antwort = backend
      .emailsVon('kontakt@firma.at')
      .find((e) => e.betreff === 'Re: Rückfrage zum Termin');
    expect(antwort).toBeDefined();
    expect(antwort?.kontoId).toBe(original.kontoId);
    expect(antwort?.richtung).toBe('gesendet');
  });

  it('zeigt eine neu eingegangene E-Mail im E-Mail-Chat der Absenderadresse als ungelesen', () => {
    backend.login('anna', 'passwort123');
    const r = backend.emailEmpfangen('neu@test.at', 'Hallo', 'Erste Nachricht');
    expect(r.ok).toBe(true);
    const chat = backend.meineEmailChats().find((c) => c.adresse === 'neu@test.at');
    expect(chat).toBeDefined();
    expect(chat?.ungelesen).toBe(1);
  });

  // --- Weiterleitung als E-Mail (mail, F-12) ---

  it('leitet eine Chat-Nachricht als E-Mail über ein verbundenes E-Mail-Konto weiter', () => {
    backend.login('anna', 'passwort123');
    const r = backend.weiterleitenAlsEmail('Weitergeleiteter Text', 'empfaenger@extern.at');
    expect(r.ok).toBe(true);
    const chat = backend.meineEmailChats().find((c) => c.adresse === 'empfaenger@extern.at');
    expect(chat?.emails.some((e) => e.text === 'Weitergeleiteter Text')).toBe(true);
  });

  it('leitet ohne verbundenes E-Mail-Konto nicht weiter und bietet das Verbinden an', () => {
    backend.register({ anzeigename: 'Carla', benutzername: 'carla', telefonnummer: '+43', passwort: 'geheim1' });
    expect(backend.meineEmailKonten().length).toBe(0);
    const r = backend.weiterleitenAlsEmail('Text', 'empfaenger@extern.at');
    expect(r.ok).toBe(false);
    if (!r.ok) expect(r.keinKonto).toBe(true);
  });
});
