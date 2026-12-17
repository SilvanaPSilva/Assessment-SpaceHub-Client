import { Component, inject, signal, input, OnInit } from '@angular/core';
import { FormBuilder, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';

import { MatButtonModule } from '@angular/material/button';

import { MatInputModule } from '@angular/material/input';
import { MatCardModule } from '@angular/material/card';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { MatSnackBar } from '@angular/material/snack-bar';
import { MatSelectModule } from '@angular/material/select';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatRadioModule } from '@angular/material/radio';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { provideNativeDateAdapter } from '@angular/material/core';
import { formatDate } from '@angular/common';
import { MAT_DATE_LOCALE } from '@angular/material/core';

import { CreateBookingDto } from '../../models/booking.model';
import { BookingService } from '../../services/booking.service';

import { Hub } from '../../../hubs/models/hub.model';
import { HubService } from '../../../hubs/services/hub.service';
import { HubForm } from '../../../hubs/pages/hub-form/hub-form';

// import { notBlank } from '../../../../shared/validators/not-blank.validator';
// import { forbiddenValue } from '../../../../shared/validators/forbidden-value.validator';

@Component({
  imports: [
    ReactiveFormsModule,
    RouterLink,
    MatButtonModule,
    MatFormFieldModule,
    MatInputModule,
    MatCardModule,
    MatProgressBarModule,
    MatRadioModule,
    MatSelectModule,
    MatDatepickerModule,
  ],
  providers: [provideNativeDateAdapter(), { provide: MAT_DATE_LOCALE, useValue: 'en-IE' }],
  selector: 'app-booking-form',
  styleUrl: './booking-form.css',
  templateUrl: './booking-form.html',
})

export class BookingForm implements OnInit {
  private snackBar = inject(MatSnackBar);
  private formBuilder = inject(FormBuilder);
  private router = inject(Router);

  private bookingService = inject(BookingService);

  private hubService = inject(HubService);

  //#endregion chatGPT
  private loadHub(hubId: string): void {
    this.hubService.getHubById(hubId).subscribe({
      next: (hub) => this.hub.set(hub),
      error: (err: Error) => this.saveError.set(err.message),
    });
  }
  hub = signal<Hub | null>(null);
  //#endregion chatGPT

  saving = signal(false);
  saveError = signal<string | null>(null);

  readonly id = input<string>();
  readonly hubId = input<string>();
  readonly flow = input<string>();
  readonly tomorrow = new Date();
  readonly stepperMode = input(false);

  //DATE VALIDATION
  bookingForm = this.formBuilder.nonNullable.group({
    customerName: ['', Validators.required],
    hubId: ['', Validators.required],
    checking: this.formBuilder.control<Date | null>(null, Validators.required),
    checkout: this.formBuilder.control<Date | null>(null, Validators.required),
  });

  minCheckoutDate(): Date {
    const checking = this.bookingForm.controls.checking.value;

    const minDate = new Date(checking ?? this.tomorrow);
    minDate.setDate(minDate.getDate() + 1);

    return minDate;
  }

  // Adding a new BOOKING
  ngOnInit(): void {
    this.tomorrow.setDate(this.tomorrow.getDate() + 1);
    if (this.stepperMode()) {
      this.bookingForm.controls.hubId.clearValidators();
      this.bookingForm.controls.hubId.updateValueAndValidity();
    }

    const id = this.id();

    //New Booking
    if (!id) {
      const hubId = this.hubId() ?? '';
      this.bookingForm.patchValue({ hubId });

      if (hubId) this.loadHub(hubId);

      return;
    };

    //Edit Booking
    this.bookingService.getBookingById(id).subscribe({
      next: (booking) => {
        this.bookingForm.patchValue({
          customerName: booking.customerName,
          hubId: booking.hubId,
          checking: new Date(booking.checking),
          checkout: new Date(booking.checkout),
        });
        this.loadHub(booking.hubId);
      },
      error: (err: Error) => this.saveError.set(err.message),
    });
  }

  continueReservation(): void {
    const { customerName, hubId, checking, checkout } = this.bookingForm.getRawValue();

    if (this.bookingForm.invalid || !checking || !checkout) return;

    this.router.navigate(['hubs', hubId, 'edit'], {

      queryParams: {
        flow: 'booking-first',
        customerName,
        checking: formatDate(checking, 'yyyy-MM-dd', 'en-Us'),
        checkout: formatDate(checkout, 'yyyy-MM-dd', 'en-Us'),
      }
    });
  }

  onSubmit(): void {
    if (this.bookingForm.invalid) {
      this.bookingForm.markAllAsTouched();
      return;
    }

    //Date >> string
    const { customerName, hubId, checking, checkout } = this.bookingForm.getRawValue();
    if (!checking || !checkout) return;
    const newBooking: CreateBookingDto = {
      customerName,
      hubId,
      checking: formatDate(checking, 'yyyy-MM-dd', 'en-US'),
      checkout: formatDate(checkout, 'yyyy-MM-dd', 'en-US')
    };

    this.saving.set(true);
    this.saveError.set(null);
    this.bookingForm.disable();

    const id = this.id();

    const request = id
      ? this.bookingService.updateBooking(id, newBooking)
      : this.bookingService.createBooking(newBooking);

    request.subscribe({
      next: (response) => {
        this.snackBar.open(`Booking ${newBooking.customerName} ${newBooking.hubId} ${newBooking.checking} ${newBooking.checkout} Saved`, 'Close', { duration: 10000 });
        console.log('Booking saved successfully:', response);
        this.router.navigate(['/bookings']);
        //this.router.navigate(['/bookings/new',response._id]);
      },
      error: (err: Error) => {
        this.saveError.set(err.message);
        this.saving.set(false);
        this.bookingForm.enable();
      }
    });
  }
}
