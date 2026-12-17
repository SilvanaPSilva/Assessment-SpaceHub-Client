import { Component, input, inject, signal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';

import { toObservable, toSignal } from '@angular/core/rxjs-interop';
import { switchMap } from 'rxjs';

import { Hub } from '../../models/hub.model';
import { HubService } from '../../services/hub.service';
import { MatButtonModule } from '@angular/material/button';

import { LoadState, withLoadState } from '../../../../shared/load-state';
//import { AuthCustomService } from '../../../../core/auth/auth-custom.service';


@Component({
  imports: [RouterLink, MatButtonModule],
  selector: 'app-hub-details',
  styleUrl: './hub-details.css',
  templateUrl: './hub-details.html',
})

export class HubDetails {
  // private authService = inject(AuthCustomService);
  // isAuthenicated = this.authService.isAuthenticated;

  private hubService = inject(HubService);
  private readonly router = inject(Router);

  readonly id = input.required<string>();
  readonly stepperMode =input(false);

  //Status loading
  readonly initial: LoadState<Hub> = { status: 'loading' };
  readonly deleting = signal(false);
  readonly deleteError = signal<string | null>(null);

  state = toSignal(
    toObservable(this.id).pipe(
      switchMap((id) => withLoadState(this.hubService.getHubById(id))),
    ),
    { initialValue: this.initial },
  );

  deleteHub(hub: Hub): void {
    if (!confirm(`Delete Room ${hub.roomNumber}?`)) return;

    this.deleting.set(true);
    this.deleteError.set(null);

    this.hubService.deleteHub(hub._id).subscribe({
      next: () => this.router.navigate(['/hubs']),
      error: (err: Error) => {
        this.deleteError.set(err.message);
        this.deleting.set(false);
      },
    });
  }
}

