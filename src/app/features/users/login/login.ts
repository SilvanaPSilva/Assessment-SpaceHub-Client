import { Component, inject, signal, OnInit } from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, ActivatedRoute, RouterLink } from '@angular/router';
import { finalize } from 'rxjs';

import { MatSnackBar } from '@angular/material/snack-bar';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';

import { AuthCustomService } from '../../../core/auth/auth-custom.service';
import { LoginUserDto } from '../user';

@Component({
  selector: 'app-login',
  imports: [ReactiveFormsModule, MatFormFieldModule, MatInputModule, MatButtonModule, RouterLink],
  templateUrl: './login.html',
  styleUrl: './login.css'
})

export class LoginComponent implements OnInit {
  returnUrl: string = '';  

  private snackBar = inject(MatSnackBar);
  private fb = inject(NonNullableFormBuilder);
  private authService = inject(AuthCustomService);
  private currentRoute = inject(ActivatedRoute);
  private routerNavigation = inject(Router);
  
  ngOnInit(): void {
    this.returnUrl =
      this.currentRoute.snapshot.queryParamMap.get('returnUrl') || '/';

    this.loginForm.patchValue({
      email:this.authService.draftEmail()
    })
  }

  readonly submitting = signal(false);

  readonly loginForm = this.fb.group({
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required, Validators.minLength(6)]]
  });

  // Keep the email while switching between login and registration (vide service)
  saveDraftEmail(): void {
    this.authService.draftEmail.set(
      this.loginForm.controls.email.value
    )
  }

  onSubmit(): void {
    if (this.loginForm.invalid) return;

    const { email, password } = this.loginForm.getRawValue();
    const userCredentials: LoginUserDto = { email, password }
    this.submitting.set(true);

    this.authService
      .login(userCredentials)
      .pipe(finalize(() => this.submitting.set(false)))
      .subscribe({
        next: () => this.routerNavigation.navigateByUrl(this.returnUrl),
        error: () => this.openErrorSnackBar('Incorrect email or password')
      });
  }

  private openErrorSnackBar(message: string): void {
    this.snackBar.open(message, 'Dismiss', {
      duration: 15000,               // how long the snackbar stays visible (ms)
      panelClass: ['error-snackbar'] // define this class in styles.scss
    });
  }
}
