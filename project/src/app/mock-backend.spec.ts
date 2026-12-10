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
});
