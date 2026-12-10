import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { MockBackend } from '../../mock-backend';

@Component({
  selector: 'app-reset-password',
  imports: [ReactiveFormsModule, RouterLink],
  template: `
    <section class="mx-auto mt-10 w-full max-w-md px-4">
      <div class="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
        <h1 class="mb-6 text-2xl font-semibold">Passwort zurücksetzen</h1>

        @if (fehler(); as text) {
          <p role="alert" class="mb-4 rounded-md bg-red-50 px-3 py-2 text-sm text-red-800">
            {{ text }}
          </p>
        }

        @if (!codeGesendet()) {
          <form [formGroup]="schritt1" (ngSubmit)="codeAnfordern()" class="space-y-4">
            <div>
              <label for="benutzername" class="mb-1 block text-sm font-medium">Benutzername</label>
              <input
                id="benutzername"
                type="text"
                formControlName="benutzername"
                autocomplete="username"
                class="w-full rounded-md border border-slate-300 px-3 py-2 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-200"
              />
            </div>
            <button
              type="submit"
              class="w-full rounded-md bg-indigo-600 px-4 py-2 font-medium text-white hover:bg-indigo-700"
            >
              SMS-Code anfordern
            </button>
          </form>
        } @else {
          <p class="mb-4 rounded-md bg-sky-50 px-3 py-2 text-sm text-sky-900">
            SMS-Code an {{ telefonnummer() }} gesendet. Im Prototyp lautet der Code:
            <strong>{{ code() }}</strong>
          </p>

          <form [formGroup]="schritt2" (ngSubmit)="passwortSetzen()" class="space-y-4">
            <div>
              <label for="code" class="mb-1 block text-sm font-medium">SMS-Code</label>
              <input
                id="code"
                type="text"
                inputmode="numeric"
                formControlName="code"
                class="w-full rounded-md border border-slate-300 px-3 py-2 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-200"
              />
            </div>
            <div>
              <label for="neu" class="mb-1 block text-sm font-medium">Neues Passwort</label>
              <input
                id="neu"
                type="password"
                formControlName="neuesPasswort"
                autocomplete="new-password"
                aria-describedby="neu-hinweis"
                class="w-full rounded-md border border-slate-300 px-3 py-2 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-200"
              />
              <p
                id="neu-hinweis"
                [class]="
                  passwortZuKurz()
                    ? 'mt-1 text-sm text-red-700'
                    : 'mt-1 text-sm text-slate-500'
                "
              >
                Mindestens 10 Zeichen.
              </p>
            </div>
            <button
              type="submit"
              class="w-full rounded-md bg-indigo-600 px-4 py-2 font-medium text-white hover:bg-indigo-700"
            >
              Passwort speichern
            </button>
          </form>

          <button
            type="button"
            (click)="codeAnfordern()"
            class="mt-3 text-sm font-medium text-indigo-600 hover:underline"
          >
            Neuen Code anfordern
          </button>
        }

        <p class="mt-6 text-sm">
          <a routerLink="/login" class="font-medium text-indigo-600 hover:underline"
            >Zurück zur Anmeldung</a
          >
        </p>
      </div>
    </section>
  `,
})
export class ResetPassword {
  private readonly fb = inject(FormBuilder);
  private readonly backend = inject(MockBackend);
  private readonly router = inject(Router);

  protected readonly fehler = signal<string | null>(null);
  protected readonly codeGesendet = signal(false);
  protected readonly code = signal<string | null>(null);
  protected readonly telefonnummer = signal<string | null>(null);

  protected readonly schritt1 = this.fb.nonNullable.group({
    benutzername: ['', Validators.required],
  });

  protected readonly schritt2 = this.fb.nonNullable.group({
    code: ['', Validators.required],
    neuesPasswort: ['', [Validators.required, Validators.minLength(10)]],
  });

  /** true, wenn das Feld für das neue Passwort berührt wurde und zu kurz ist. */
  protected passwortZuKurz(): boolean {
    const control = this.schritt2.controls.neuesPasswort;
    return control.touched && control.hasError('minlength');
  }

  protected codeAnfordern(): void {
    this.fehler.set(null);
    if (this.schritt1.invalid) {
      this.schritt1.markAllAsTouched();
      this.fehler.set('Bitte den Benutzernamen eingeben.');
      return;
    }
    const ergebnis = this.backend.resetCodeAnfordern(this.schritt1.getRawValue().benutzername);
    if (!ergebnis.ok) {
      this.fehler.set(ergebnis.fehler);
      return;
    }
    this.code.set(ergebnis.code);
    this.telefonnummer.set(ergebnis.telefonnummer);
    this.codeGesendet.set(true);
  }

  protected passwortSetzen(): void {
    this.fehler.set(null);
    if (this.schritt2.invalid) {
      this.schritt2.markAllAsTouched();
      this.fehler.set('Bitte Code und neues Passwort (mindestens 10 Zeichen) eingeben.');
      return;
    }
    const benutzername = this.schritt1.getRawValue().benutzername;
    const { code, neuesPasswort } = this.schritt2.getRawValue();
    const ergebnis = this.backend.resetPasswort(benutzername, code, neuesPasswort);
    if (!ergebnis.ok) {
      this.fehler.set(ergebnis.fehler);
      return;
    }
    void this.router.navigate(['/login']);
  }
}
