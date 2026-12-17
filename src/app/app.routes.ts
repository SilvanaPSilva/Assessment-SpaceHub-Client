import { Routes } from '@angular/router';

import { Home } from './home/home/home';

import { HubList } from './features/hubs/pages/hub-list/hub-list';
import { HubDetails } from './features/hubs/pages/hub-details/hub-details';
import { HubForm } from './features/hubs/pages/hub-form/hub-form';

import { BookingList } from './features/bookings/pages/booking-list/booking-list';
import { BookingForm } from './features/bookings/pages/booking-form/booking-form';
import { BookingDetails } from './features/bookings/pages/booking-details/booking-details';
import { BookingStepper } from './features/bookings/pages/booking-stepper/booking-stepper';


// import { RegisterForm } from './features/auth/pages/register/register';
// import { LoginComponent } from './features/auth/pages/login/login';
// import { authGuard } from './core/auth/auth-guard';

export const routes: Routes = [

    //Home
    {
        path: '',
        component: Home
    },
    //RESERVATION STEPPER
    {
        path: 'bookings/reservation',
        component: BookingStepper
    },
    //HUB    
    {
        path: 'hubs',
        component: HubList
    },
    {
        path: 'hubs/new',
        component: HubForm
    },
    {
        path: 'hubs/:id/edit',
        component: HubForm,
    },
    {
        path: 'hubs/:id',
        component: HubDetails
    },
    //BOOKINGS
    {
        path: 'bookings',
        component: BookingList
    },
    {
        path: 'bookings/new/:hubId',
        component: BookingForm
    },
    {
        path: 'bookings/:id/edit',
        component: BookingForm,
    },
    {
        path: 'bookings/:id',
        component: BookingDetails
    },
    // {
    //     path: 'register',
    //     component: RegisterForm
    // },
    // {
    //     path: 'login',
    //     component: LoginComponent
    // },

];
