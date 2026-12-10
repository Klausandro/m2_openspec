import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { MockBackend } from '../../mock-backend';

@Component({
  selector: 'app-login',
  imports: [ReactiveFormsModule, RouterLink],
  template: `
    <section class="mx-auto mt-10 w-full max-w-md px-4">
      <div class="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
        <h1 class="mb-6 text-2xl font-semibold">Anmelden</h1>

        @if (fehler(); as text) {
          <p
            role="alert"
            class="mb-4 rounded-md bg-red-50 px-3 py-2 text-sm text-red-800"
          >
            {{ text }}
          </p>
        }

        @if (resetAnbieten()) {
          <p class="mb-4 rounded-md bg-amber-50 px-3 py-2 text-sm text-amber-900">
            Mehrere Fehlversuche erkannt. Du kannst dein
            <a routerLink="/reset" class="font-semibold underline">Passwort zurücksetzen</a>.
          </p>
        }

        <form [formGroup]="form" (ngSubmit)="absenden()" class="space-y-4">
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

          <div>
            <label for="passwort" class="mb-1 block text-sm font-medium">Passwort</label>
            <input
              id="passwort"
              type="password"
              formControlName="passwort"
              autocomplete="current-password"
              class="w-full rounded-md border border-slate-300 px-3 py-2 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-200"
            />
          </div>

          <button
            type="submit"
            class="w-full rounded-md bg-indigo-600 px-4 py-2 font-medium text-white hover:bg-indigo-700 disabled:opacity-50"
          >
            Anmelden
          </button>
        </form>

        <div class="mt-5 flex items-center justify-between text-sm">
          <a routerLink="/reset" class="font-medium text-indigo-600 hover:underline"
            >Passwort zurücksetzen</a
          >
          <a routerLink="/register" class="font-medium text-indigo-600 hover:underline"
            >Neues M2-Konto</a
          >
        </div>

        <p class="mt-6 text-xs text-slate-500">
          Demo-Konten: <code>anna</code> / <code>ben</code>, Passwort
          <code>passwort123</code>.
        </p>
      </div>
    </section>
  `,
})
export class Login {
  private readonly fb = inject(FormBuilder);
  private readonly backend = inject(MockBackend);
  private readonly router = inject(Router);

  protected readonly fehler = signal<string | null>(null);
  protected readonly resetAnbieten = signal(false);

  protected readonly form = this.fb.nonNullable.group({
    benutzername: ['', Validators.required],
    passwort: ['', Validators.required],
  });

  protected absenden(): void {
    this.fehler.set(null);
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      this.fehler.set('Bitte Benutzername und Passwort eingeben.');
      return;
    }
    const { benutzername, passwort } = this.form.getRawValue();
    const ergebnis = this.backend.login(benutzername, passwort);
    if (ergebnis.ok) {
      void this.router.navigate(['/chats']);
      return;
    }
    this.fehler.set(ergebnis.fehler);
    this.resetAnbieten.set(ergebnis.resetAnbieten);
  }
}
