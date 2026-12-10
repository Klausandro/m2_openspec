import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { MockBackend } from '../../mock-backend';

@Component({
  selector: 'app-profil',
  imports: [ReactiveFormsModule],
  template: `
    <section class="mx-auto mt-6 w-full max-w-2xl space-y-4 px-4">
      <h1 class="text-2xl font-semibold">Profil</h1>

      @if (backend.angemeldetesKonto(); as konto) {
        <!-- Auskunft über gespeicherte Daten -->
        <div class="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 class="mb-4 text-sm font-semibold uppercase tracking-wide text-slate-500">
            Gespeicherte Daten
          </h2>
          <dl class="grid grid-cols-[10rem_1fr] gap-y-2 text-sm">
            <dt class="font-medium text-slate-600">Anzeigename</dt>
            <dd>{{ konto.anzeigename }}</dd>
            <dt class="font-medium text-slate-600">Benutzername</dt>
            <dd>{{ konto.benutzername }}</dd>
            <dt class="font-medium text-slate-600">Telefonnummer</dt>
            <dd>{{ konto.telefonnummer }}</dd>
            <dt class="font-medium text-slate-600">E-Mail-Adresse</dt>
            <dd>{{ konto.email || '—' }}</dd>
            <dt class="font-medium text-slate-600">Profilbild</dt>
            <dd>
              @if (konto.profilbild) {
                <img
                  [src]="konto.profilbild"
                  alt="Profilbild"
                  class="h-16 w-16 rounded-full object-cover"
                />
              } @else {
                —
              }
            </dd>
          </dl>
        </div>

        <!-- Profil bearbeiten -->
        <div class="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 class="mb-4 text-sm font-semibold uppercase tracking-wide text-slate-500">
            Profil bearbeiten
          </h2>

          @if (gespeichert()) {
            <p role="status" class="mb-4 rounded-md bg-emerald-50 px-3 py-2 text-sm text-emerald-800">
              Profil gespeichert.
            </p>
          }

          <form [formGroup]="form" (ngSubmit)="speichern()" class="space-y-4">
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
              <label for="email" class="mb-1 block text-sm font-medium">E-Mail-Adresse</label>
              <input
                id="email"
                type="email"
                formControlName="email"
                autocomplete="email"
                class="w-full rounded-md border border-slate-300 px-3 py-2 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-200"
              />
            </div>
            <div>
              <label for="profilbild" class="mb-1 block text-sm font-medium">Profilbild</label>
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
            @if (fehler(); as text) {
              <p role="alert" class="text-sm text-red-700">{{ text }}</p>
            }
            <button
              type="submit"
              class="rounded-md bg-indigo-600 px-4 py-2 font-medium text-white hover:bg-indigo-700"
            >
              Speichern
            </button>
          </form>
        </div>

        <!-- M2-Konto löschen (DSGVO Art. 17) -->
        <div class="rounded-xl border border-red-200 bg-white p-6 shadow-sm">
          <h2 class="mb-2 text-sm font-semibold uppercase tracking-wide text-red-600">
            M2-Konto löschen
          </h2>
          <p class="mb-4 text-sm text-slate-600">
            Beim Löschen werden das M2-Konto und alle personenbezogenen Daten
            (Chats, Chat-Nachrichten, verbundene E-Mail-Konten und E-Mails) unwiderruflich gelöscht.
          </p>

          @if (!loeschenBestaetigen()) {
            <button
              type="button"
              (click)="loeschenAnfragen()"
              class="rounded-md border border-red-300 px-4 py-2 font-medium text-red-700 hover:bg-red-50"
            >
              M2-Konto löschen
            </button>
          } @else {
            <p class="mb-3 text-sm font-medium text-red-700">
              Möchtest du dein M2-Konto wirklich endgültig löschen?
            </p>
            <div class="flex gap-2">
              <button
                type="button"
                (click)="loeschenDurchfuehren()"
                class="rounded-md bg-red-600 px-4 py-2 font-medium text-white hover:bg-red-700"
              >
                Endgültig löschen
              </button>
              <button
                type="button"
                (click)="loeschenAbbrechen()"
                class="rounded-md px-4 py-2 font-medium text-slate-600 hover:bg-slate-100"
              >
                Abbrechen
              </button>
            </div>
          }
        </div>
      } @else {
        <p class="text-slate-500">Nicht angemeldet.</p>
      }
    </section>
  `,
})
export class Profil {
  protected readonly backend = inject(MockBackend);
  private readonly fb = inject(FormBuilder);
  private readonly router = inject(Router);

  protected readonly fehler = signal<string | null>(null);
  protected readonly gespeichert = signal(false);
  protected readonly profilbild = signal<string | null>(null);
  protected readonly loeschenBestaetigen = signal(false);

  protected readonly form = this.fb.nonNullable.group({
    anzeigename: [this.backend.angemeldetesKonto()?.anzeigename ?? '', Validators.required],
    email: [this.backend.angemeldetesKonto()?.email ?? '', Validators.email],
  });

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

  protected speichern(): void {
    this.fehler.set(null);
    this.gespeichert.set(false);
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      this.fehler.set('Bitte einen Anzeigenamen und eine gültige E-Mail-Adresse eingeben.');
      return;
    }
    const { anzeigename, email } = this.form.getRawValue();
    const ergebnis = this.backend.profilBearbeiten({
      anzeigename,
      email,
      profilbild: this.profilbild() ?? undefined,
    });
    if (!ergebnis.ok) {
      this.fehler.set(ergebnis.fehler);
      return;
    }
    this.profilbild.set(null);
    this.gespeichert.set(true);
  }

  protected loeschenAnfragen(): void {
    this.loeschenBestaetigen.set(true);
  }

  protected loeschenAbbrechen(): void {
    this.loeschenBestaetigen.set(false);
  }

  protected loeschenDurchfuehren(): void {
    const ergebnis = this.backend.kontoLoeschen();
    if (!ergebnis.ok) {
      this.fehler.set(ergebnis.fehler);
      return;
    }
    void this.router.navigate(['/login']);
  }
}
