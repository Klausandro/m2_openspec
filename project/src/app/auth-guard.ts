import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { MockBackend } from './mock-backend';

/** Lässt nur angemeldete Benutzer:innen durch, sonst Weiterleitung zur Anmeldung. */
export const authGuard: CanActivateFn = () => {
  const backend = inject(MockBackend);
  const router = inject(Router);
  return backend.angemeldet() ? true : router.createUrlTree(['/login']);
};
