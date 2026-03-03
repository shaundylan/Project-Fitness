import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { AuthService } from './auth.service';

export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const authService = inject(AuthService);
  const token = authService.getToken();
  const isApiRequest = req.url.startsWith('/api') || req.url.startsWith('http://localhost:3000/api');

  if (token && isApiRequest) {
    const authorizedRequest = req.clone({
      setHeaders: { Authorization: `Bearer ${token}` }
    });

    return next(authorizedRequest);
  }

  return next(req);
};