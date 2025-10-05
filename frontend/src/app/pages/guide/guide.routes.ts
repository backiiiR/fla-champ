import { Routes } from '@angular/router';

export default [
  { path: '', loadComponent: () => import('./guide.component') },
  { path: 'walk/:id', loadComponent: () => import('./walk/walk.component') },
  { path: '**', redirectTo: '' },
] satisfies Routes;
