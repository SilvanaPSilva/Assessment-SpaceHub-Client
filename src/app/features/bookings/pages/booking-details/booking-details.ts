import { Component, input, inject, signal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';

import { toObservable, toSignal } from '@angular/core/rxjs-interop';
import { switchMap, tap } from 'rxjs';

import { Booking } from '../../models/booking.model';
import { BookingService } from '../../services/booking.service';
import { MatButtonModule } from '@angular/material/button';
import { DatePipe } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { LoadState, withLoadState } from '../../../../shared/load-state';
//import { AuthCustomService } from '../../../../core/auth/auth-custom.service';
import { Hub } from '../../../hubs/models/hub.model';
import { HubService } from '../../../hubs/services/hub.service';


@Component({
  imports: [RouterLink, MatButtonModule, DatePipe, MatCardModule],
  selector: 'app-booking-details',
  styleUrl: './booking-details.css',
  templateUrl: './booking-details.html',
})

export class BookingDetails {

  private bookingService = inject(BookingService);
  private readonly router = inject(Router);

  // private authService = inject(AuthCustomService);
  // isAuthenicated = this.authService.isAuthenticated;

  readonly id = input.required<string>();
  readonly initial: LoadState<Booking> = { status: 'loading' };
  readonly deleting = signal(false);
  readonly deleteError = signal<string | null>(null);

  //#HUB
  private hubService = inject(HubService);
  hub = signal<Hub | null>(null);
  hubError = signal<string | null>(null);

  private loadHub(hubId: string): void {
    this.hubService.getHubById(hubId).subscribe({
      next: (hub) => this.hub.set(hub),
      error: (err: Error) => this.hubError.set(err.message),
    });
  };

  state = toSignal(
    toObservable(this.id).pipe(
      switchMap((id) => withLoadState(this.bookingService.getBookingById(id))),
      tap((status) => {
        if (status.status === 'loaded') {
          this.loadHub(status.data.hubId);
        }
      }),
    ),
    { initialValue: this.initial },
  );
  //#endregion HUB

  deleteBooking(booking: Booking): void {
    if (!confirm('Delete this booking?')) return;

    this.deleting.set(true);
    this.deleteError.set(null);

    this.bookingService.deleteBooking(booking._id).subscribe({
      next: () => this.router.navigate(['/bookings']),
      error: (err: Error) => {
        this.deleteError.set(err.message);
        this.deleting.set(false);
      },
    });
  }
}

