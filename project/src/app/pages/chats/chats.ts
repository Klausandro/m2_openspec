import { Component, computed, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { MockBackend } from '../../mock-backend';
import { Chat, Email, EmailProvider } from '../../models';

type Auswahl =
  | { kind: 'chat'; id: string }
  | { kind: 'email'; adresse: string }
  | null;

@Component({
  selector: 'app-chats',
  imports: [ReactiveFormsModule],
  template: `
    <section class="mx-auto mt-6 w-full max-w-5xl px-4">
      <div class="grid gap-4 md:grid-cols-[20rem_1fr]">
        <!-- Chat-Liste, neuer Chat, E-Mail-Konto verbinden -->
        <aside class="space-y-4">
          <div class="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
            <h2 class="mb-3 text-sm font-semibold uppercase tracking-wide text-slate-500">
              Chat-Liste
            </h2>

            <ul class="mb-2 space-y-1">
              @for (chat of meineChats(); track chat.id) {
                <li>
                  <button
                    type="button"
                    (click)="chatWaehlen(chat.id)"
                    [attr.aria-current]="istChat(chat.id) ? 'true' : null"
                    [class]="
                      istChat(chat.id)
                        ? 'w-full rounded-md px-3 py-2 text-left bg-indigo-50 text-indigo-800'
                        : 'w-full rounded-md px-3 py-2 text-left hover:bg-slate-100'
                    "
                  >
                    {{ partnerVon(chat) }}
                  </button>
                </li>
              }
              @for (ec of meineEmailChats(); track ec.adresse) {
                <li>
                  <button
                    type="button"
                    (click)="emailChatWaehlen(ec.adresse)"
                    [attr.aria-current]="istEmail(ec.adresse) ? 'true' : null"
                    [class]="
                      istEmail(ec.adresse)
                        ? 'flex w-full items-center justify-between gap-2 rounded-md px-3 py-2 text-left bg-indigo-50 text-indigo-800'
                        : 'flex w-full items-center justify-between gap-2 rounded-md px-3 py-2 text-left hover:bg-slate-100'
                    "
                  >
                    <span class="truncate">{{ ec.adresse }}</span>
                    <span class="flex items-center gap-1">
                      @if (ec.ungelesen > 0) {
                        <span class="rounded-full bg-indigo-600 px-1.5 text-xs text-white">{{
                          ec.ungelesen
                        }}</span>
                      }
                      <span class="rounded-full bg-amber-100 px-2 py-0.5 text-xs text-amber-800"
                        >E-Mail</span
                      >
                    </span>
                  </button>
                </li>
              }
              @if (meineChats().length === 0 && meineEmailChats().length === 0) {
                <li class="px-1 text-sm text-slate-500">Noch keine Chats.</li>
              }
            </ul>
          </div>

          <div class="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
            <h2 class="mb-2 text-sm font-semibold uppercase tracking-wide text-slate-500">
              Neuer Chat
            </h2>
            <form [formGroup]="neuForm" (ngSubmit)="neuerChat()" class="space-y-2">
              <label for="partner" class="block text-sm font-medium">Benutzername</label>
              <input
                id="partner"
                type="text"
                formControlName="benutzername"
                class="w-full rounded-md border border-slate-300 px-3 py-2 text-sm focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-200"
              />
              <label for="erste" class="block text-sm font-medium">Erste Chat-Nachricht</label>
              <input
                id="erste"
                type="text"
                formControlName="text"
                class="w-full rounded-md border border-slate-300 px-3 py-2 text-sm focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-200"
              />
              <button
                type="submit"
                class="w-full rounded-md bg-indigo-600 px-3 py-2 text-sm font-medium text-white hover:bg-indigo-700"
              >
                Senden
              </button>
            </form>
            @if (neuFehler(); as text) {
              <p role="alert" class="mt-2 text-sm text-red-700">{{ text }}</p>
            }
            <p class="mt-3 text-xs text-slate-500">Demo-Kontakte: anna, ben</p>
          </div>

          <div class="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
            <h2 class="mb-2 text-sm font-semibold uppercase tracking-wide text-slate-500">
              E-Mail-Konto verbinden
            </h2>
            <ul class="mb-2 space-y-1 text-sm">
              @for (konto of meineEmailKonten(); track konto.id) {
                <li class="flex items-center justify-between rounded-md bg-slate-50 px-2 py-1">
                  <span class="truncate">{{ konto.adresse }}</span>
                  <span class="text-xs text-slate-500">{{ konto.provider }}</span>
                </li>
              } @empty {
                <li class="text-sm text-slate-500">Kein E-Mail-Konto verbunden.</li>
              }
            </ul>
            <form [formGroup]="kontoForm" (ngSubmit)="kontoVerbinden()" class="space-y-2">
              <label for="mailadresse" class="block text-sm font-medium">E-Mail-Adresse</label>
              <input
                id="mailadresse"
                type="email"
                formControlName="adresse"
                class="w-full rounded-md border border-slate-300 px-3 py-2 text-sm focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-200"
              />
              <label for="provider" class="block text-sm font-medium">E-Mail-Provider</label>
              <select
                id="provider"
                formControlName="provider"
                class="w-full rounded-md border border-slate-300 px-3 py-2 text-sm focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-200"
              >
                <option value="Gmail">Gmail</option>
                <option value="Outlook">Outlook</option>
              </select>
              <button
                type="submit"
                class="w-full rounded-md bg-slate-700 px-3 py-2 text-sm font-medium text-white hover:bg-slate-800"
              >
                Verbinden
              </button>
            </form>
            @if (kontoFehler(); as text) {
              <p role="alert" class="mt-2 text-sm text-red-700">{{ text }}</p>
            }

            @if (verbindenHinweis(); as hinweis) {
              <div
                role="dialog"
                aria-labelledby="verbinden-hinweis-titel"
                class="mt-3 rounded-md border border-amber-200 bg-amber-50 p-3 text-sm"
              >
                <h3 id="verbinden-hinweis-titel" class="mb-1 font-medium text-amber-900">
                  Hinweis zum Datenzugriff
                </h3>
                <p class="mb-2 text-slate-700">
                  Zum Verbinden von {{ hinweis.adresse }} greift M2 auf folgende Daten des
                  E-Mail-Kontos zu:
                </p>
                <ul class="mb-3 list-disc pl-5 text-slate-700">
                  <li>E-Mail-Adresse des E-Mail-Kontos</li>
                  <li>empfangene und gesendete E-Mails (Absender, Empfänger, Betreff, Inhalt)</li>
                  <li>Dateianhänge der E-Mails</li>
                </ul>
                <p class="mb-3 text-slate-700">
                  Das E-Mail-Konto wird erst nach deiner Bestätigung verbunden.
                </p>
                <div class="flex gap-2">
                  <button
                    type="button"
                    (click)="verbindenBestaetigen()"
                    class="rounded-md bg-slate-700 px-3 py-2 text-sm font-medium text-white hover:bg-slate-800"
                  >
                    Bestätigen und verbinden
                  </button>
                  <button
                    type="button"
                    (click)="verbindenAblehnen()"
                    class="rounded-md px-3 py-2 text-sm text-slate-600 hover:bg-slate-100"
                  >
                    Ablehnen
                  </button>
                </div>
              </div>
            }
          </div>
        </aside>

        <!-- Rechter Bereich: Chat oder E-Mail-Chat -->
        <div class="flex min-h-[28rem] flex-col rounded-xl border border-slate-200 bg-white shadow-sm">
          @switch (auswahl()?.kind) {
            @case ('chat') {
              <div class="flex items-center justify-between border-b border-slate-200 px-4 py-3">
                <h2 class="font-semibold">{{ aktuellerPartner() }}</h2>
                @if (!backend.online()) {
                  <span class="rounded-full bg-red-100 px-2 py-0.5 text-xs text-red-800">Offline</span>
                }
              </div>

              <ul class="flex-1 space-y-2 overflow-y-auto p-4">
                @for (nachricht of nachrichten(); track nachricht.id) {
                  <li
                    [class]="
                      nachricht.vonBenutzername === ich()
                        ? 'ml-auto max-w-[75%] rounded-lg bg-indigo-600 px-3 py-2 text-white'
                        : 'mr-auto max-w-[75%] rounded-lg bg-slate-100 px-3 py-2'
                    "
                  >
                    <p class="whitespace-pre-wrap break-words">{{ nachricht.text }}</p>
                    <div class="mt-1 flex items-center justify-between gap-2">
                      <button
                        type="button"
                        (click)="weiterleitenOeffnen(nachricht.text)"
                        [class]="
                          nachricht.vonBenutzername === ich()
                            ? 'text-xs underline text-indigo-100'
                            : 'text-xs underline text-slate-500'
                        "
                      >
                        Als E-Mail weiterleiten
                      </button>
                      @if (nachricht.vonBenutzername === ich()) {
                        @if (nachricht.status === 'gesendet') {
                          <span class="text-xs text-emerald-200"
                            ><span aria-hidden="true">✓</span> Gesendet</span
                          >
                        } @else {
                          <span class="text-xs text-red-200"
                            ><span aria-hidden="true">!</span> Nicht gesendet</span
                          >
                        }
                      }
                    </div>
                  </li>
                }
              </ul>

              @if (weiterleiten(); as wl) {
                <form
                  [formGroup]="weiterleitenForm"
                  (ngSubmit)="weiterleitenSenden()"
                  class="border-t border-slate-200 bg-amber-50 p-3"
                >
                  <p class="mb-2 text-sm text-slate-700">
                    Chat-Nachricht als E-Mail weiterleiten: „{{ wl }}“
                  </p>
                  <div class="flex gap-2">
                    <label for="wlAdresse" class="sr-only">Empfängeradresse</label>
                    <input
                      id="wlAdresse"
                      type="email"
                      formControlName="adresse"
                      placeholder="empfaenger@example.com"
                      class="flex-1 rounded-md border border-slate-300 px-3 py-2 text-sm focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-200"
                    />
                    <button
                      type="submit"
                      class="rounded-md bg-slate-700 px-3 py-2 text-sm font-medium text-white hover:bg-slate-800"
                    >
                      Weiterleiten
                    </button>
                    <button
                      type="button"
                      (click)="weiterleitenAbbrechen()"
                      class="rounded-md px-3 py-2 text-sm text-slate-600 hover:bg-slate-100"
                    >
                      Abbrechen
                    </button>
                  </div>
                  @if (weiterleitenFehler(); as text) {
                    <p role="alert" class="mt-2 text-sm text-red-700">{{ text }}</p>
                  }
                </form>
              }

              <form
                [formGroup]="sendeForm"
                (ngSubmit)="senden()"
                class="flex gap-2 border-t border-slate-200 p-3"
              >
                <label for="nachricht" class="sr-only">Chat-Nachricht</label>
                <input
                  id="nachricht"
                  type="text"
                  formControlName="text"
                  placeholder="Chat-Nachricht schreiben …"
                  class="flex-1 rounded-md border border-slate-300 px-3 py-2 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-200"
                />
                <button
                  type="submit"
                  class="rounded-md bg-indigo-600 px-4 py-2 font-medium text-white hover:bg-indigo-700"
                >
                  Senden
                </button>
              </form>
            }
            @case ('email') {
              <div class="flex items-center justify-between border-b border-slate-200 px-4 py-3">
                <h2 class="font-semibold">{{ aktuelleAdresse() }}</h2>
                <span class="rounded-full bg-amber-100 px-2 py-0.5 text-xs text-amber-800"
                  >E-Mail-Chat</span
                >
              </div>

              <ul class="flex-1 space-y-2 overflow-y-auto p-4">
                @for (email of emails(); track email.id) {
                  <li
                    [class]="
                      email.richtung === 'gesendet'
                        ? 'ml-auto max-w-[80%] rounded-lg bg-indigo-600 px-3 py-2 text-white'
                        : 'mr-auto max-w-[80%] rounded-lg bg-slate-100 px-3 py-2'
                    "
                  >
                    <p class="font-bold">{{ email.betreff }}</p>
                    <p class="mt-1 whitespace-pre-wrap break-words">{{ email.text }}</p>
                    @if (email.richtung === 'empfangen') {
                      <button
                        type="button"
                        (click)="antwortZielSetzen(email)"
                        class="mt-1 text-xs underline text-slate-500"
                      >
                        Antworten
                      </button>
                    }
                  </li>
                }
              </ul>

              @if (hatEmpfangeneEmail()) {
                <form
                  [formGroup]="antwortForm"
                  (ngSubmit)="antworten()"
                  class="border-t border-slate-200 p-3"
                >
                  @if (antwortBetreff(); as betreff) {
                    <p class="mb-1 text-xs text-slate-500">Antwort — Betreff: {{ betreff }}</p>
                  }
                  <div class="flex gap-2">
                    <label for="antwort" class="sr-only">Antwort</label>
                    <input
                      id="antwort"
                      type="text"
                      formControlName="text"
                      placeholder="Antwort schreiben …"
                      class="flex-1 rounded-md border border-slate-300 px-3 py-2 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-200"
                    />
                    <button
                      type="submit"
                      class="rounded-md bg-indigo-600 px-4 py-2 font-medium text-white hover:bg-indigo-700"
                    >
                      Senden
                    </button>
                  </div>
                  @if (antwortFehler(); as text) {
                    <p role="alert" class="mt-2 text-sm text-red-700">{{ text }}</p>
                  }
                </form>
              }
            }
            @default {
              <p class="m-auto p-8 text-center text-slate-500">
                Wähle einen Chat oder E-Mail-Chat aus der Chat-Liste.
              </p>
            }
          }
        </div>
      </div>
    </section>
  `,
})
export class Chats {
  protected readonly backend = inject(MockBackend);
  private readonly fb = inject(FormBuilder);

  protected readonly ich = this.backend.angemeldet;
  protected readonly meineChats = this.backend.meineChats;
  protected readonly meineEmailChats = this.backend.meineEmailChats;
  protected readonly meineEmailKonten = this.backend.meineEmailKonten;

  protected readonly auswahl = signal<Auswahl>(null);
  protected readonly neuFehler = signal<string | null>(null);
  protected readonly kontoFehler = signal<string | null>(null);
  protected readonly weiterleiten = signal<string | null>(null);
  protected readonly weiterleitenFehler = signal<string | null>(null);
  protected readonly antwortZiel = signal<Email | null>(null);
  protected readonly antwortFehler = signal<string | null>(null);
  /** Ausstehende Verbindung eines E-Mail-Kontos, die auf Bestätigung des Hinweises wartet. */
  protected readonly verbindenHinweis = signal<{ adresse: string; provider: EmailProvider } | null>(
    null,
  );

  protected readonly nachrichten = computed(() => {
    const a = this.auswahl();
    return a?.kind === 'chat' ? this.backend.nachrichtenVon(a.id) : [];
  });

  protected readonly emails = computed(() => {
    const a = this.auswahl();
    return a?.kind === 'email' ? this.backend.emailsVon(a.adresse) : [];
  });

  /** Antwortfeld nur anzeigen, wenn im E-Mail-Chat mindestens eine empfangene E-Mail vorhanden ist. */
  protected readonly hatEmpfangeneEmail = computed(() =>
    this.emails().some((e) => e.richtung === 'empfangen'),
  );

  protected readonly aktuellerPartner = computed(() => {
    const a = this.auswahl();
    if (a?.kind !== 'chat') return '';
    const chat = this.meineChats().find((c) => c.id === a.id);
    return chat ? this.partnerVon(chat) : '';
  });

  protected readonly aktuelleAdresse = computed(() => {
    const a = this.auswahl();
    return a?.kind === 'email' ? a.adresse : '';
  });

  protected readonly antwortBetreff = computed(() => {
    const ziel = this.antwortZiel();
    return ziel ? `Re: ${ziel.betreff}` : null;
  });

  protected readonly neuForm = this.fb.nonNullable.group({
    benutzername: ['', Validators.required],
    text: ['', Validators.required],
  });

  protected readonly sendeForm = this.fb.nonNullable.group({
    text: ['', Validators.required],
  });

  protected readonly kontoForm = this.fb.nonNullable.group({
    adresse: ['', [Validators.required, Validators.email]],
    provider: ['Gmail' as EmailProvider, Validators.required],
  });

  protected readonly weiterleitenForm = this.fb.nonNullable.group({
    adresse: ['', [Validators.required, Validators.email]],
  });

  protected readonly antwortForm = this.fb.nonNullable.group({
    text: ['', Validators.required],
  });

  protected partnerVon(chat: Chat): string {
    const ich = this.ich();
    return chat.teilnehmer.find((t) => t !== ich) ?? '';
  }

  protected istChat(id: string): boolean {
    const a = this.auswahl();
    return a?.kind === 'chat' && a.id === id;
  }

  protected istEmail(adresse: string): boolean {
    const a = this.auswahl();
    return a?.kind === 'email' && a.adresse === adresse;
  }

  protected chatWaehlen(id: string): void {
    this.auswahl.set({ kind: 'chat', id });
    this.weiterleitenAbbrechen();
  }

  protected emailChatWaehlen(adresse: string): void {
    this.auswahl.set({ kind: 'email', adresse });
    this.antwortZiel.set(null);
    this.antwortFehler.set(null);
    this.antwortForm.reset();
    this.backend.emailChatGelesen(adresse);
  }

  protected neuerChat(): void {
    this.neuFehler.set(null);
    if (this.neuForm.invalid) {
      this.neuForm.markAllAsTouched();
      this.neuFehler.set('Bitte Benutzername und Chat-Nachricht eingeben.');
      return;
    }
    const { benutzername, text } = this.neuForm.getRawValue();
    const ergebnis = this.backend.nachrichtSenden(benutzername, text);
    if (!ergebnis.ok) {
      this.neuFehler.set(ergebnis.fehler);
      return;
    }
    this.auswahl.set({ kind: 'chat', id: ergebnis.chat.id });
    this.neuForm.reset();
  }

  protected senden(): void {
    if (this.sendeForm.invalid) return;
    const partner = this.aktuellerPartner();
    if (!partner) return;
    const { text } = this.sendeForm.getRawValue();
    const ergebnis = this.backend.nachrichtSenden(partner, text);
    if (ergebnis.ok) this.sendeForm.reset();
  }

  protected kontoVerbinden(): void {
    this.kontoFehler.set(null);
    if (this.kontoForm.invalid) {
      this.kontoForm.markAllAsTouched();
      this.kontoFehler.set('Bitte eine gültige E-Mail-Adresse angeben.');
      return;
    }
    // Art. 13: Vor dem Verbinden zuerst den Hinweis zum Datenzugriff anzeigen.
    const { adresse, provider } = this.kontoForm.getRawValue();
    this.verbindenHinweis.set({ adresse, provider });
  }

  /** Bestätigt den Hinweis und verbindet das E-Mail-Konto anschließend. */
  protected verbindenBestaetigen(): void {
    const ausstehend = this.verbindenHinweis();
    if (!ausstehend) return;
    const ergebnis = this.backend.emailKontoVerbinden(ausstehend.adresse, ausstehend.provider);
    this.verbindenHinweis.set(null);
    if (!ergebnis.ok) {
      this.kontoFehler.set(ergebnis.fehler);
      return;
    }
    this.kontoForm.reset({ adresse: '', provider: 'Gmail' });
  }

  /** Lehnt den Hinweis ab; es wird kein E-Mail-Konto verbunden. */
  protected verbindenAblehnen(): void {
    this.verbindenHinweis.set(null);
  }

  protected weiterleitenOeffnen(text: string): void {
    this.weiterleiten.set(text);
    this.weiterleitenFehler.set(null);
    this.weiterleitenForm.reset();
  }

  protected weiterleitenAbbrechen(): void {
    this.weiterleiten.set(null);
    this.weiterleitenFehler.set(null);
  }

  protected weiterleitenSenden(): void {
    const text = this.weiterleiten();
    if (text === null) return;
    if (this.weiterleitenForm.invalid) {
      this.weiterleitenForm.markAllAsTouched();
      this.weiterleitenFehler.set('Bitte eine gültige Empfängeradresse angeben.');
      return;
    }
    const { adresse } = this.weiterleitenForm.getRawValue();
    const ergebnis = this.backend.weiterleitenAlsEmail(text, adresse);
    if (!ergebnis.ok) {
      this.weiterleitenFehler.set(ergebnis.fehler);
      return;
    }
    this.weiterleitenAbbrechen();
  }

  protected antwortZielSetzen(email: Email): void {
    this.antwortZiel.set(email);
  }

  protected antworten(): void {
    this.antwortFehler.set(null);
    const a = this.auswahl();
    if (a?.kind !== 'email') return;
    if (this.antwortForm.invalid) {
      this.antwortForm.markAllAsTouched();
      this.antwortFehler.set('Bitte eine Antwort eingeben.');
      return;
    }
    // Ohne ausgewählte E-Mail wird auf die zuletzt eingegangene E-Mail geantwortet.
    const ziel = this.antwortZiel() ?? this.backend.letzteEmpfangene(a.adresse);
    if (!ziel) {
      this.antwortFehler.set('Keine empfangene E-Mail zum Antworten vorhanden.');
      return;
    }
    const { text } = this.antwortForm.getRawValue();
    const ergebnis = this.backend.emailAntworten(ziel, text);
    if (!ergebnis.ok) {
      this.antwortFehler.set(ergebnis.fehler);
      return;
    }
    this.antwortForm.reset();
    this.antwortZiel.set(null);
  }
}
