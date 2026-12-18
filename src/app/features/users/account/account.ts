import { Component } from '@angular/core';
import { LoginComponent } from '../login/login';
import { RegisterForm } from '../register/register';

@Component({
  imports: [LoginComponent, RegisterForm ],
  selector: 'app-account',
  styleUrl: './account.css',
  templateUrl: './account.html',
})
export class Account {}
