import { Component, signal, viewChild, inject } from '@angular/core';

import { formatDate } from '@angular/common';
import { Observable, of, switchMap } from 'rxjs';

import { MatStepperModule, MatStepper } from '@angular/material/stepper';
import { MatButtonModule } from '@angular/material/button';

import { CreateBookingDto } from '../../models/booking.model';
import { BookingService } from '../../services/booking.service';
import { BookingForm } from '../booking-form/booking-form';

import { CreateHubDto } from '../../../hubs/models/hub.model';
import { HubService } from '../../../hubs/services/hub.service';
import { HubForm } from '../../../hubs/pages/hub-form/hub-form';

import { HubList } from '../../../hubs/pages/hub-list/hub-list';
import { HubDetails } from '../../../hubs/pages/hub-details/hub-details';
import { S } from '@angular/cdk/keycodes';
import { RouterLink } from '@angular/router';


@Component({
  imports: [MatButtonModule,
    MatStepperModule,
    BookingForm,
    HubList,
    HubDetails,
    HubForm, RouterLink],
  selector: 'app-booking-stepper',
  styleUrl: './booking-stepper.css',
  templateUrl: './booking-stepper.html',
})

export class BookingStepper {
  private bookingService = inject(BookingService);
  private hubService = inject(HubService);
  booking = viewChild(BookingForm)
  hub = viewChild(HubForm)
  selectedHubId = signal<string | null>(null)

  isLinear = signal(true);
  saving = signal(false);
  bookingSaved = signal(false);

  selectHub(hubId: string): void {
    this.selectedHubId.set(hubId)

    this.booking()?.bookingForm.patchValue({ hubId });
  }

  confirmBooking(stepper: MatStepper): void {
    if (this.saving() || this.bookingSaved())
      return;

    const bookingForm = this.booking()?.bookingForm;
    const hubForm = this.hub()?.hubForm;
    const hubId = this.selectedHubId();

    if (!bookingForm || !hubForm || !hubId) return;

    if (bookingForm.invalid || hubForm.invalid) {
      bookingForm.markAllAsTouched();
      hubForm.markAllAsTouched();
      return;
    }

    const { customerName, checking, checkout } = bookingForm.getRawValue();
    if (!checking || !checkout) return;

    const newBooking: CreateBookingDto = {
      customerName, hubId,
      checking: formatDate(checking, 'yyyy-MM-dd', 'en-US'),
      checkout: formatDate(checkout, 'yyyy-MM-dd', 'en-US')
    }

    const { roomNumber, capacity, equipment } = hubForm.getRawValue();
    const updateHub: CreateHubDto = { roomNumber, capacity, equipment };

    const request: Observable<unknown> = hubForm.dirty
      ? this.hubService.updateHub(hubId, updateHub)
      : of(null);
    this.saving.set(true)
    request.pipe(
      switchMap(() => this.bookingService.createBooking(newBooking))
    ).subscribe({
      next: () => {
        this.saving.set(false),
          this.bookingSaved.set(true)
        stepper.steps.get(2)!.completed = true;
        stepper.next();
      },
      error: (err: Error) => {
        this.saving.set(false)
        console.error(err.message)
      }
    })
  }

  resetBooking(stepper: MatStepper): void {
    stepper.reset();
    this.selectedHubId.set(null);
    this.bookingSaved.set(false);
  }
}