import { HttpErrorResponse, HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { catchError, throwError } from 'rxjs';
import { AuthService } from '../services/auth.service';

export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const authService = inject(AuthService);
  const router = inject(Router);
  const accessToken = authService.getAccessToken();

  const isLoginRequest = req.url.includes('/admin/login');
  const authReq =
    accessToken && !isLoginRequest
      ? req.clone({
          setHeaders: {
            Authorization: `Bearer ${accessToken}`,
          },
        })
      : req;

  return next(authReq).pipe(
    catchError((err: unknown) => {
      if (
        err instanceof HttpErrorResponse &&
        !isLoginRequest &&
        (err.status === 401 || err.status === 403)
      ) {
        const detail = String(
          err.error?.data?.detail ?? err.error?.detail ?? err.error?.message ?? ''
        ).toLowerCase();
        if (detail.includes('token') && router.url.startsWith('/admin')) {
          void authService.logout();
        }
      }
      return throwError(() => err);
    })
  );
};
