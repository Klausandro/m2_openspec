import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { MockBackend } from '../../mock-backend';

@Component({
  selector: 'app-register',
  imports: [ReactiveFormsModule, RouterLink],
  template: `
    <section class="mx-auto mt-10 w-full max-w-md px-4">
      <div class="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
        <h1 class="mb-6 text-2xl font-semibold">M2-Konto registrieren</h1>

        @if (fehler(); as text) {
          <p role="alert" class="mb-4 rounded-md bg-red-50 px-3 py-2 text-sm text-red-800">
            {{ text }}
          </p>
        }

        <form [formGroup]="form" (ngSubmit)="absenden()" class="space-y-4">
          <div>
            <label for="anzeigename" class="mb-1 block text-sm font-medium">Anzeigename</label>
            <input
              id="anzeigename"
              type="text"
              formControlName="anzeigename"
              class="w-full rounded-md border border-slate-300 px-3 py-2 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-200"
            />
          </div>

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
            <label for="telefonnummer" class="mb-1 block text-sm font-medium">Telefonnummer</label>
            <input
              id="telefonnummer"
              type="tel"
              formControlName="telefonnummer"
              autocomplete="tel"
              class="w-full rounded-md border border-slate-300 px-3 py-2 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-200"
            />
          </div>

          <div>
            <label for="passwort" class="mb-1 block text-sm font-medium">Passwort</label>
            <input
              id="passwort"
              type="password"
              formControlName="passwort"
              autocomplete="new-password"
              aria-describedby="passwort-hinweis"
              class="w-full rounded-md border border-slate-300 px-3 py-2 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-200"
            />
            <p
              id="passwort-hinweis"
              [class]="
                passwortZuKurz()
                  ? 'mt-1 text-sm text-red-700'
                  : 'mt-1 text-sm text-slate-500'
              "
            >
              Mindestens 10 Zeichen.
            </p>
          </div>

          <div>
            <label for="profilbild" class="mb-1 block text-sm font-medium"
              >Profilbild (optional)</label
            >
            <input
              id="profilbild"
              type="file"
              accept="image/*"
              (change)="bildGewaehlt($event)"
              class="w-full text-sm"
            />
            @if (profilbild()) {
              <img
                [src]="profilbild()!"
                alt="Vorschau des gewählten Profilbilds"
                class="mt-2 h-16 w-16 rounded-full object-cover"
              />
            }
          </div>

          <button
            type="submit"
            class="w-full rounded-md bg-indigo-600 px-4 py-2 font-medium text-white hover:bg-indigo-700"
          >
            Registrieren
          </button>
        </form>

        <p class="mt-5 text-sm">
          Schon ein M2-Konto?
          <a routerLink="/login" class="font-medium text-indigo-600 hover:underline">Anmelden</a>
        </p>
      </div>
    </section>
  `,
})
export class Register {
  private readonly fb = inject(FormBuilder);
  private readonly backend = inject(MockBackend);
  private readonly router = inject(Router);

  protected readonly fehler = signal<string | null>(null);
  protected readonly profilbild = signal<string | null>(null);

  protected readonly form = this.fb.nonNullable.group({
    anzeigename: ['', Validators.required],
    benutzername: ['', Validators.required],
    telefonnummer: ['', Validators.required],
    passwort: ['', [Validators.required, Validators.minLength(10)]],
  });

  /** true, wenn das Passwortfeld berührt wurde und die Mindestlänge unterschreitet. */
  protected passwortZuKurz(): boolean {
    const control = this.form.controls.passwort;
    return control.touched && control.hasError('minlength');
  }

  protected bildGewaehlt(ereignis: Event): void {
    const datei = (ereignis.target as HTMLInputElement).files?.[0];
    if (!datei) {
      this.profilbild.set(null);
      return;
    }
    const leser = new FileReader();
    leser.onload = () => this.profilbild.set(leser.result as string);
    leser.readAsDataURL(datei);
  }

  protected absenden(): void {
    this.fehler.set(null);
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      this.fehler.set('Bitte alle Pflichtfelder ausfüllen (Passwort mindestens 10 Zeichen).');
      return;
    }
    const werte = this.form.getRawValue();
    const ergebnis = this.backend.register({
      anzeigename: werte.anzeigename,
      benutzername: werte.benutzername,
      telefonnummer: werte.telefonnummer,
      passwort: werte.passwort,
      profilbild: this.profilbild() ?? undefined,
    });
    if (ergebnis.ok) {
      void this.router.navigate(['/chats']);
      return;
    }
    this.fehler.set(ergebnis.fehler);
  }
}
