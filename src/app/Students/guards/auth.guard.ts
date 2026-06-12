import { Injectable, inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthServiceTs } from '../Service/auth.service';

export const authGuard: CanActivateFn = (route, state) => {
  const authService = inject(AuthServiceTs);
  const router = inject(Router);

  // Si tiene token (sesión iniciada), permite acceso
  if (authService.estaAutenticado()) {
    return true;
  }
  router.navigate(['']);
  return false;
};
