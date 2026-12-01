import { inject } from '@angular/core';
import { toObservable } from '@angular/core/rxjs-interop';
import { CanActivateFn, Router } from '@angular/router';
import { filter, map, take } from 'rxjs';
import { AuthService } from '../services/auth.service';

export const adminGuard: CanActivateFn = () => {
  const authService = inject(AuthService);
  const router = inject(Router);

  if (authService.authReady()) {
    return authService.isAuthenticated()
      ? true
      : router.createUrlTree(['/admin/login']);
  }

  return toObservable(authService.authReady).pipe(
    filter((ready) => ready),
    take(1),
    map(() =>
      authService.isAuthenticated()
        ? true
        : router.createUrlTree(['/admin/login'])
    )
  );
};
