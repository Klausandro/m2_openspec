import { Component, computed, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { MockBackend } from '../../mock-backend';
import { Chat } from '../../models';

@Component({
  selector: 'app-chats',
  imports: [ReactiveFormsModule],
  template: `
    <section class="mx-auto mt-6 w-full max-w-5xl px-4">
      <div class="grid gap-4 md:grid-cols-[18rem_1fr]">
        <!-- Chat-Liste und neuer Chat -->
        <aside class="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
          <h2 class="mb-3 text-sm font-semibold uppercase tracking-wide text-slate-500">
            Chat-Liste
          </h2>

          <ul class="mb-4 space-y-1">
            @for (chat of meineChats(); track chat.id) {
              <li>
                <button
                  type="button"
                  (click)="auswaehlen(chat.id)"
                  [attr.aria-current]="chat.id === ausgewaehlt() ? 'true' : null"
                  [class]="
                    chat.id === ausgewaehlt()
                      ? 'w-full rounded-md px-3 py-2 text-left bg-indigo-50 text-indigo-800'
                      : 'w-full rounded-md px-3 py-2 text-left hover:bg-slate-100'
                  "
                >
                  {{ partnerVon(chat) }}
                </button>
              </li>
            } @empty {
              <li class="px-1 text-sm text-slate-500">Noch keine Chats.</li>
            }
          </ul>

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
        </aside>

        <!-- Ausgewählter Chat -->
        <div class="flex min-h-[28rem] flex-col rounded-xl border border-slate-200 bg-white shadow-sm">
          @if (ausgewaehlt()) {
            <div class="flex items-center justify-between border-b border-slate-200 px-4 py-3">
              <h2 class="font-semibold">{{ aktuellerPartner() }}</h2>
              @if (!backend.online()) {
                <span class="rounded-full bg-red-100 px-2 py-0.5 text-xs text-red-800"
                  >Offline</span
                >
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
                  @if (nachricht.vonBenutzername === ich()) {
                    @if (nachricht.status === 'gesendet') {
                      <span class="mt-1 block text-right text-xs text-emerald-200">
                        <span aria-hidden="true">✓</span> Gesendet
                      </span>
                    } @else {
                      <span class="mt-1 block text-right text-xs text-red-200">
                        <span aria-hidden="true">!</span> Nicht gesendet
                      </span>
                    }
                  }
                </li>
              }
            </ul>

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
          } @else {
            <p class="m-auto p-8 text-slate-500">
              Wähle einen Chat aus der Chat-Liste oder beginne einen neuen Chat.
            </p>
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
  protected readonly ausgewaehlt = signal<string | null>(null);
  protected readonly neuFehler = signal<string | null>(null);

  protected readonly nachrichten = computed(() => {
    const id = this.ausgewaehlt();
    return id ? this.backend.nachrichtenVon(id) : [];
  });

  protected readonly aktuellerPartner = computed(() => {
    const chat = this.meineChats().find((c) => c.id === this.ausgewaehlt());
    return chat ? this.partnerVon(chat) : '';
  });

  protected readonly neuForm = this.fb.nonNullable.group({
    benutzername: ['', Validators.required],
    text: ['', Validators.required],
  });

  protected readonly sendeForm = this.fb.nonNullable.group({
    text: ['', Validators.required],
  });

  protected partnerVon(chat: Chat): string {
    const ich = this.ich();
    return chat.teilnehmer.find((t) => t !== ich) ?? '';
  }

  protected auswaehlen(chatId: string): void {
    this.ausgewaehlt.set(chatId);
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
    this.ausgewaehlt.set(ergebnis.chat.id);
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
}
