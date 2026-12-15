import { Routes } from '@angular/router';
import { HubList } from './features/hubs/pages/hub-list/hub-list';
import { HubDetails } from './features/hubs/pages/hub-details/hub-details';
import { HubForm } from './features/hubs/pages/hub-form/hub-form';
// import { RegisterForm } from './features/auth/pages/register/register';
// import { LoginComponent } from './features/auth/pages/login/login';
// import { authGuard } from './core/auth/auth-guard';

export const routes: Routes = [
    {
        path: '',
        redirectTo: 'hubs',
        pathMatch: 'full'
    },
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
    // {
    //     path: 'register',
    //     component: RegisterForm
    // },
    // {
    //     path: 'login',
    //     component: LoginComponent
    // },

];
