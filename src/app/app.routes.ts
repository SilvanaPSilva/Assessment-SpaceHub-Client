import { Routes } from '@angular/router';

import { Home } from './home/home/home';
import { Account } from './features/users/account/account';
import { RegisterForm } from './features/users/register/register';
import { LoginComponent } from './features/users/login/login';

import { HubList } from './features/hubs/pages/hub-list/hub-list';
import { HubDetails } from './features/hubs/pages/hub-details/hub-details';
import { HubForm } from './features/hubs/pages/hub-form/hub-form';

import { BookingList } from './features/bookings/pages/booking-list/booking-list';
import { BookingForm } from './features/bookings/pages/booking-form/booking-form';
import { BookingDetails } from './features/bookings/pages/booking-details/booking-details';
import { BookingStepper } from './features/bookings/pages/booking-stepper/booking-stepper';

import { authGuard } from './core/auth/auth-guard';

export const routes: Routes = [

    //Home
    {
        path: '',
        component: Home
    },
    //RESERVATION STEPPER
    {
        path: 'bookings/reservation',
        component: BookingStepper,
        canActivate: [authGuard]
    },
    //HUB    
    {
        path: 'hubs',
        component: HubList
    },
    {
        path: 'hubs/new',
        component: HubForm,
        canActivate: [authGuard]
    },
    {
        path: 'hubs/:id/edit',
        component: HubForm,
        canActivate: [authGuard]
    },
    {
        path: 'hubs/:id',
        component: HubDetails,
    },
    //BOOKINGS
    {
        path: 'bookings',
        component: BookingList
    },
    {
        path: 'bookings/new/:hubId',
        component: BookingForm,
        canActivate: [authGuard]
    },
    {
        path: 'bookings/:id/edit',
        component: BookingForm,
        canActivate: [authGuard]
    },
    {
        path: 'bookings/:id',
        component: BookingDetails
    },
    {
        path: 'register',
        component: RegisterForm
    },
    {
        path: 'login',
        component: LoginComponent
    },
    {
        path: 'account',
        component: Account
    },
];
