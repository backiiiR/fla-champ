import { inject } from '@angular/core';
import { ActivatedRouteSnapshot, Router, RouterStateSnapshot, UrlTree } from '@angular/router';
import { AuthService } from '../services/authentication.service';
import { GroupService } from '../services/group.service';

export const isUserLoggedIn = async (route: ActivatedRouteSnapshot, state: RouterStateSnapshot): Promise<boolean | UrlTree> => {
  const auth = inject(AuthService);
  const router = inject(Router);

  const value = await auth.isLoggedIn();
  return !value ? router.createUrlTree(['/group']) : true;
};

export const isUserLoggedOut = async (route: ActivatedRouteSnapshot, state: RouterStateSnapshot): Promise<boolean | UrlTree> => {
  const auth = inject(AuthService);
  const router = inject(Router);

  const value = await auth.isLoggedIn();
  return value ? router.createUrlTree(['/group/select-group']) : true;
};

export const hasActiveGroup = async (route: ActivatedRouteSnapshot, state: RouterStateSnapshot): Promise<boolean | UrlTree> => {
  const group = inject(GroupService);
  const router = inject(Router);

  const value = await group.hasActiveGroup();
  return !value ? router.createUrlTree(['/group/select-group']) : true;
};

export const isUserAdmin = async (route: ActivatedRouteSnapshot, state: RouterStateSnapshot): Promise<boolean | UrlTree> => {
  const auth = inject(AuthService);
  const router = inject(Router);

  const value = await auth.isAdmin();
  return !value ? router.createUrlTree(['/group/schedules']) : true;
};

export const hasActiveSchedule = async (
  route: ActivatedRouteSnapshot,
  state: RouterStateSnapshot,
): Promise<boolean | UrlTree> => {
  const group = inject(GroupService);
  const router = inject(Router);

  const value = await group.hasActiveSchedule();
  return !value ? router.createUrlTree(['/group/schedules']) : true;
};
