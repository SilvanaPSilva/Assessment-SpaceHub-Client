import { Component, inject, signal, input, OnInit } from '@angular/core';
import { FormBuilder, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';

import { MatButtonModule } from '@angular/material/button';
import { MatInputModule } from '@angular/material/input';
import { MatCardModule } from '@angular/material/card';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { MatSelectModule } from '@angular/material/select';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatRadioModule } from '@angular/material/radio';

import { CreateHubDto } from '../../models/hub.model';
import { HubService } from '../../services/hub.service';

import { BookingService } from '../../../bookings/services/booking.service';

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
  ],
  selector: 'app-hub-form',
  styleUrl: './hub-form.css',
  templateUrl: './hub-form.html',
})


export class HubForm implements OnInit {
  private formBuilder = inject(FormBuilder);
  private router = inject(Router);

  private hubService = inject(HubService);
  private bookingService = inject(BookingService);

  saving = signal(false);
  saveError = signal<string | null>(null);

  readonly id = input<string>();
  readonly bookingId = input<string>();
  readonly stepperMode = input(false);


  hubForm = this.formBuilder.nonNullable.group({
    roomNumber: [1, [Validators.required, Validators.min(1), Validators.max(4), Validators.pattern(/^[1-4]$/)]],
    capacity: this.formBuilder.nonNullable.control<'1-2' | '3-5' | '6-10'>('1-2', Validators.required),
    equipment: this.formBuilder.nonNullable.control<('Cable' | 'TV' | 'Projector')[]>([]),
  });

  ngOnInit(): void { 

    const id = this.id();
    
    if (!id) return; // adding a new hub, nothing to load

    this.hubService.getHubById(id).subscribe({
      next: (hub) =>
        this.hubForm.patchValue({ roomNumber: hub.roomNumber, capacity: hub.capacity, equipment: hub.equipment ?? [] }),
      error: (err: Error) => this.saveError.set(err.message),
    });
  }
  
  private updateBookingInvoice(bookingId: string): void {
    this.bookingService.updateBooking(bookingId, {}).subscribe({
      next: () => {
        this.router.navigate(['/bookings', bookingId]);
      },
      error: (err: Error) => {
        this.saveError.set(err.message);
        this.saving.set(false);
        this.hubForm.enable();
      }
    });
  }
  //#endregion chatGPT

  onSubmit(): void {
    if (this.hubForm.invalid) {
      this.hubForm.markAllAsTouched();
      return;
    }

    const { roomNumber, capacity, equipment } = this.hubForm.getRawValue();
    const newHub: CreateHubDto = { roomNumber, capacity, equipment };

    this.saving.set(true);
    this.saveError.set(null);
    this.hubForm.disable();

    const id = this.id();

    const request = id
      ? this.hubService.updateHub(id, newHub)
      : this.hubService.createHub(newHub);

    request.subscribe({
      next: () => {
        //#region chatGPT
        if (this.bookingId()) {
          this.updateBookingInvoice(this.bookingId()!);
        } else {
          this.router.navigate(['/hubs']);
        } 
      },

      error: (err: Error) => {
        this.saveError.set(err.message);
        this.saving.set(false);
        this.hubForm.enable();
      },
    });
  }
}
