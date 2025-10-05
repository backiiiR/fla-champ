import { Routes } from '@angular/router';
import { hasActiveGroup, hasActiveSchedule, isUserAdmin, isUserLoggedIn, isUserLoggedOut } from '../../guard/guards';

export default [
  { path: '', loadComponent: () => import('./group.component'), canActivate: [isUserLoggedOut] },

  { path: 'login', loadComponent: () => import('./login/login.component'), canActivate: [isUserLoggedOut] },
  { path: 'invitation', loadComponent: () => import('./invitation/invitation.component'), canActivate: [isUserLoggedOut] },
  { path: 'create-group', loadComponent: () => import('./create-group/create-group.component'), canActivate: [isUserLoggedOut] },
  { path: 'select-group', loadComponent: () => import('./select-group/select-group.component'), canActivate: [isUserLoggedIn] },

  {
    path: 'overview',
    loadComponent: () => import('./overview/overview.component'),
    canActivate: [isUserLoggedIn, hasActiveGroup],
  },

  {
    path: 'schedules',
    loadComponent: () => import('./schedules/schedules.component'),
    canActivate: [isUserLoggedIn, hasActiveGroup],
  },
  {
    path: 'schedules/add',
    loadComponent: () => import('./schedules-add/schedules-add.component'),
    canActivate: [isUserLoggedIn, hasActiveGroup, isUserAdmin],
  },
  {
    path: 'schedules/view',
    loadComponent: () => import('./schedules-view/schedules-view.component'),
    canActivate: [isUserLoggedIn, hasActiveGroup, hasActiveSchedule],
  },

  { path: 'members', loadComponent: () => import('./members/members.component'), canActivate: [isUserLoggedIn, hasActiveGroup] },

  { path: 'chat', loadComponent: () => import('./chat/chat.component'), canActivate: [isUserLoggedIn, hasActiveGroup] },

  { path: 'settings', loadComponent: () => import('./settings/settings.component'), canActivate: [isUserLoggedIn] },

  { path: '**', redirectTo: '' },
] satisfies Routes;
