import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { MockBackend } from '../../mock-backend';
import { Profil } from './profil';

/** Liefert den Button, dessen Text den angegebenen Ausschnitt enthält. */
function buttonMit(element: HTMLElement, text: string): HTMLButtonElement | undefined {
  return [...element.querySelectorAll('button')].find((b) =>
    b.textContent?.includes(text),
  ) as HTMLButtonElement | undefined;
}

describe('Profil', () => {
  let backend: MockBackend;

  beforeEach(async () => {
    localStorage.clear();
    await TestBed.configureTestingModule({
      imports: [Profil],
      providers: [provideRouter([])],
    }).compileComponents();
    backend = TestBed.inject(MockBackend);
    backend.login('anna', 'passwort123');
  });

  it('zeigt die gespeicherten Daten der angemeldeten Benutzer:in an', async () => {
    const fixture = TestBed.createComponent(Profil);
    await fixture.whenStable();
    const text = (fixture.nativeElement as HTMLElement).textContent ?? '';
    expect(text).toContain('anna');
    expect(text).toContain('Anna Beispiel');
    expect(text).toContain('+43 660 1111111');
  });

  it('belässt das M2-Konto beim Abbrechen der Löschung unverändert', async () => {
    const fixture = TestBed.createComponent(Profil);
    await fixture.whenStable();
    const el = fixture.nativeElement as HTMLElement;

    buttonMit(el, 'M2-Konto löschen')!.click();
    await fixture.whenStable();
    buttonMit(el, 'Abbrechen')!.click();
    await fixture.whenStable();

    expect(backend.angemeldet()).toBe('anna');
    expect(backend.findeKonto('anna')).toBeDefined();
  });
});
