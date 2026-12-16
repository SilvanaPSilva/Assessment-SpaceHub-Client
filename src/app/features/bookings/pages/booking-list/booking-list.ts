import { Component, inject } from '@angular/core';
import {toSignal} from '@angular/core/rxjs-interop';

import { BookingService } from '../../services/booking.service';
import { BookingCard } from '../../components/booking-card/booking-card';
import { withLoadState } from '../../../../shared/load-state';



@Component({
  imports: [BookingCard],
  selector: 'app-booking-list',
  styleUrl: './booking-list.css',
  templateUrl: './booking-list.html',
})

export class BookingList {
  private bookingService = inject(BookingService);
  
  state = toSignal(withLoadState(this.bookingService.getAllBookings()), { requireSync: true });
}
