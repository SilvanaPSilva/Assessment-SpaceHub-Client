import { Component, inject, signal, OnInit } from '@angular/core';
import { FormBuilder, Validators, ReactiveFormsModule, FormGroupDirective, Form } from '@angular/forms';
import { Router, ActivatedRoute, RouterLink } from '@angular/router';

import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatCardModule } from '@angular/material/card';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { MatSnackBar } from '@angular/material/snack-bar';

import { RegisterUserDto } from '../user';
import { AuthCustomService } from '../../../core/auth/auth-custom.service';

//import { NonNullableFormBuilder } from '@angular/forms';
//import { finalize } from 'rxjs';


@Component({
  imports: [
    ReactiveFormsModule,
    RouterLink,
    MatButtonModule,
    MatFormFieldModule,
    MatInputModule,
    MatCardModule,
    MatProgressBarModule,
  ],
  selector: 'app-register',
  styleUrl: './register.css',
  templateUrl: './register.html',
})

//implements OnInit
export class RegisterForm implements OnInit {
  returnUrl: string = ''; 
  private snackBar = inject(MatSnackBar);
  private formBuilder = inject(FormBuilder);
  private registerService = inject(AuthCustomService);
  private currentRoute = inject(ActivatedRoute);
  private routerNavigation = inject(Router);

 ngOnInit(): void {
    this.returnUrl =
      this.currentRoute.snapshot.queryParamMap.get('returnUrl') || '/';

      this.registerForm.patchValue({
        email: this.registerService.draftEmail()
      })
  }

  // Keep the email while switching between login and registration (vide service)
  saveDraftEmail(): void {
    this.registerService.draftEmail.set(
      this.registerForm.controls.email.value
    )
  }

  //Tracker registration submitted
  saving = signal(false);

  //Store error message
  saveError = signal<string | null>(null);

  //readonly id = input<string>();  // note this is optional by default
  //readonly currentYear = new Date().getFullYear();

  registerForm = this.formBuilder.nonNullable.group({
    name: ['', [Validators.required, Validators.minLength(1)]],
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required, Validators.minLength(6), Validators.maxLength(64)]],
  });

  onSubmit(formDirective: FormGroupDirective): void {
    //form
    if (this.registerForm.invalid) {
      this.registerForm.markAllAsTouched();
      return;
    }

    const { name, email, password } = this.registerForm.getRawValue();
    const registedUser: RegisterUserDto = { name, email, password };

    this.saving.set(true);
    this.saveError.set(null);
    this.registerForm.disable();

    //service
    this.registerService.addUser(registedUser).subscribe({
      next: (response) => {
        this.snackBar.open(`${registedUser.name} ${registedUser.email} Saved`, 'Close', { duration: 10000 });
        console.log('User added successfully:', response);
        this.registerForm.enable();
        formDirective.resetForm();
        this.saving.set(false);
      },
      error: (err: Error) => {
        this.saveError.set(err.message);
        this.saving.set(false);
        this.registerForm.enable();
      },
    });
  }
}