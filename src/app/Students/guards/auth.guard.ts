import { Injectable, inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthServiceTs } from '../Service/auth.service';

export const authGuard: CanActivateFn = (route, state) => {
  const authService = inject(AuthServiceTs);
  const enrutador = inject(Router);


  if (authService.estaAutenticado()) {
    return true;
  }
  enrutador.navigate(['']);
  return false;
};
