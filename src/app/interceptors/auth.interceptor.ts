import { HttpErrorResponse, HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { catchError, from, switchMap, throwError } from 'rxjs';
import { AuthService } from '../services/auth.service';

export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const authService = inject(AuthService);
  const router = inject(Router);
  const accessToken = authService.getAccessToken();

  const isAuthRequest =
    req.url.includes('/admin/login') || req.url.includes('/token/refresh');
  const authReq =
    accessToken && !isAuthRequest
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
        !isAuthRequest &&
        (err.status === 401 || err.status === 403)
      ) {
        const detail = String(
          err.error?.data?.detail ?? err.error?.detail ?? err.error?.message ?? ''
        ).toLowerCase();
        if (detail.includes('token') || err.status === 401) {
          return from(authService.refreshAccessToken()).pipe(
            switchMap((newToken) => {
              if (newToken) {
                const retryReq = req.clone({
                  setHeaders: {
                    Authorization: `Bearer ${newToken}`,
                  },
                });
                return next(retryReq);
              }
              if (router.url.startsWith('/admin')) {
                void authService.logout();
              }
              return throwError(() => err);
            })
          );
        }
      }
      return throwError(() => err);
    })
  );
};
