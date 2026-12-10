import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { MockBackend } from '../../mock-backend';
import { Chats } from './chats';

describe('Chats – Hinweis vor dem Verbinden eines E-Mail-Kontos (Art. 13)', () => {
  let backend: MockBackend;

  beforeEach(async () => {
    localStorage.clear();
    await TestBed.configureTestingModule({
      imports: [Chats],
      providers: [provideRouter([])],
    }).compileComponents();
    backend = TestBed.inject(MockBackend);
    // Neue Benutzer:in ohne verbundene E-Mail-Konten.
    backend.register({
      anzeigename: 'Carla',
      benutzername: 'carla',
      telefonnummer: '+43 1 000',
      passwort: 'geheim1234',
    });
  });

  it('zeigt den Hinweis an und verbindet noch kein E-Mail-Konto', () => {
    const comp = TestBed.createComponent(Chats).componentInstance as unknown as {
      kontoForm: { setValue: (v: { adresse: string; provider: string }) => void };
      kontoVerbinden: () => void;
      verbindenHinweis: () => unknown;
    };
    comp.kontoForm.setValue({ adresse: 'carla@gmail.com', provider: 'Gmail' });
    comp.kontoVerbinden();
    expect(comp.verbindenHinweis()).not.toBeNull();
    expect(backend.meineEmailKonten().length).toBe(0);
  });

  it('verbindet das E-Mail-Konto erst nach Bestätigung des Hinweises', () => {
    const comp = TestBed.createComponent(Chats).componentInstance as unknown as {
      kontoForm: { setValue: (v: { adresse: string; provider: string }) => void };
      kontoVerbinden: () => void;
      verbindenBestaetigen: () => void;
    };
    comp.kontoForm.setValue({ adresse: 'carla@gmail.com', provider: 'Gmail' });
    comp.kontoVerbinden();
    comp.verbindenBestaetigen();
    expect(backend.meineEmailKonten().some((k) => k.adresse === 'carla@gmail.com')).toBe(true);
  });

  it('verbindet bei Ablehnung des Hinweises kein E-Mail-Konto', () => {
    const comp = TestBed.createComponent(Chats).componentInstance as unknown as {
      kontoForm: { setValue: (v: { adresse: string; provider: string }) => void };
      kontoVerbinden: () => void;
      verbindenAblehnen: () => void;
      verbindenHinweis: () => unknown;
    };
    comp.kontoForm.setValue({ adresse: 'carla@gmail.com', provider: 'Gmail' });
    comp.kontoVerbinden();
    comp.verbindenAblehnen();
    expect(comp.verbindenHinweis()).toBeNull();
    expect(backend.meineEmailKonten().length).toBe(0);
  });
});
