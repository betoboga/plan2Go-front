import { Routes } from '@angular/router';
import { AuthComponent } from './pages/auth/auth.component';
import { DashboardComponent } from './pages/dashboard.component';
import { authGuard } from './core/auth.guard';

export const routes: Routes = [
  { path: '', component: AuthComponent, title: 'Pla2Go — Acceso' },
  { path: 'dashboard', component: DashboardComponent, canActivate: [authGuard], title: 'Pla2Go — Panel' },
  { path: '**', redirectTo: '' },
];
