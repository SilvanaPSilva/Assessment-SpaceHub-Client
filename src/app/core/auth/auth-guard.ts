import { CanActivateFn, Router } from '@angular/router';
import { inject } from '@angular/core';
import { AuthCustomService } from './auth-custom.service';

export const authGuard: CanActivateFn = (route, state) => {
  const authService = inject(AuthCustomService);
  const router = inject(Router);

  if (authService.isAuthenticated()) {
    return true;
  } else {
    return router.createUrlTree(['/account'], {
      queryParams: { returnUrl: state.url }
    });
  }
}
