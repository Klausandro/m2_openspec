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

describe('Chats – Antwortfeld im E-Mail-Chat abhängig von empfangener E-Mail', () => {
  let backend: MockBackend;

  type ChatsIntern = {
    emailChatWaehlen: (adresse: string) => void;
    hatEmpfangeneEmail: () => boolean;
  };

  beforeEach(async () => {
    localStorage.clear();
    await TestBed.configureTestingModule({
      imports: [Chats],
      providers: [provideRouter([])],
    }).compileComponents();
    backend = TestBed.inject(MockBackend);
    backend.register({
      anzeigename: 'Carla',
      benutzername: 'carla',
      telefonnummer: '+43 1 000',
      passwort: 'geheim1234',
    });
    backend.emailKontoVerbinden('carla@gmail.com', 'Gmail');
  });

  it('zeigt kein Antwortfeld, wenn der E-Mail-Chat nur gesendete E-Mails enthält', () => {
    // Nur gesendete E-Mail: Chat-Nachricht an test@example.com weiterleiten.
    backend.weiterleitenAlsEmail('Hallo', 'test@example.com');
    const comp = TestBed.createComponent(Chats).componentInstance as unknown as ChatsIntern;
    comp.emailChatWaehlen('test@example.com');
    expect(comp.hatEmpfangeneEmail()).toBe(false);
  });

  it('zeigt das Antwortfeld, wenn mindestens eine empfangene E-Mail vorhanden ist', () => {
    backend.emailEmpfangen('news@verein.at', 'Newsletter', 'Neuigkeiten');
    const comp = TestBed.createComponent(Chats).componentInstance as unknown as ChatsIntern;
    comp.emailChatWaehlen('news@verein.at');
    expect(comp.hatEmpfangeneEmail()).toBe(true);
  });
});
