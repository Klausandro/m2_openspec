import { Component, inject } from '@angular/core';
import { Router, RouterLink, RouterOutlet } from '@angular/router';
import { MockBackend } from './mock-backend';

@Component({
  imports: [RouterOutlet, RouterLink],
  selector: 'app-root',
  templateUrl: './app.html',
})
export class App {
  protected readonly backend = inject(MockBackend);
  private readonly router = inject(Router);

  protected abmelden(): void {
    this.backend.logout();
    void this.router.navigate(['/login']);
  }
}
