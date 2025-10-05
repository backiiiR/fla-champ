import { Routes } from '@angular/router';

export default [
  { path: '', loadComponent: () => import('./run.component') },
  { path: 'dice', loadComponent: () => import('./dice/dice.component') },
  { path: 'dice-group', loadComponent: () => import('./dice-group/dice-group.component') },
  { path: 'history', loadComponent: () => import('./history/history.component') },
  { path: '**', redirectTo: '' },
] satisfies Routes;
