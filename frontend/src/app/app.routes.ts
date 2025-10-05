import { Routes } from '@angular/router';
import HomePage from './pages/home/home.component';

export default [
  { path: '', component: HomePage },
  { path: 'guide', loadChildren: () => import('./pages/guide/guide.routes') },
  { path: 'group', loadChildren: () => import('./pages/group/group.routes') },
  { path: 'run', loadChildren: () => import('./pages/run/run.routes') },
  { path: '**', redirectTo: '' },
] satisfies Routes;
