import { Component, input } from '@angular/core';
import { Booking } from '../../models/booking.model';
import { RouterLink } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { DatePipe } from '@angular/common';

@Component({
  imports: [RouterLink, MatCardModule, MatButtonModule, DatePipe],
  selector: 'app-booking-card',
  styleUrl: './booking-card.css',
  templateUrl: './booking-card.html',
})
export class BookingCard {
  booking = input.required<Booking>();
}
