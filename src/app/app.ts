import { Component, signal, inject } from '@angular/core';
import { RouterOutlet, RouterLink, Router } from '@angular/router';
import { MatToolbar } from '@angular/material/toolbar';
import { MatButtonModule } from '@angular/material/button';
import { AuthCustomService } from './core/auth/auth-custom.service';


@Component({
  imports: [RouterOutlet, MatToolbar, MatButtonModule, RouterLink],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('spacehub-client');
  protected authService = inject(AuthCustomService);
  protected router = inject(Router)
}
