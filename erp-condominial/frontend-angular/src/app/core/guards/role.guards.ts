import { CanActivateFn, Router } from '@angular/router';
import { inject } from '@angular/core';
import { AuthService } from '../auth/auth.service';

const hasRole = (roles: string[]): CanActivateFn => () => {
  const auth = inject(AuthService);
  const router = inject(Router);
  const role = auth.userRole();
  if (!role || !roles.includes(role)) {
    router.navigateByUrl('/');
    return false;
  }
  return true;
};

export const adminGuard = hasRole(['Admin']);
export const managerGuard = hasRole(['Admin', 'Manager']);


