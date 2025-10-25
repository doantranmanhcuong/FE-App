import { Routes } from '@angular/router';
import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { LoginComponent } from './features/auth/login/login';
import { CalendarDashboardComponent } from './features/dashboard/calendar-dashboard/calendar-dashboard';
import { AuthService } from './core/services/auth';

export const routes: Routes = [
  { path: '', redirectTo: '/login', pathMatch: 'full' },
  { path: 'login', component: LoginComponent },
  { path: 'dashboard', component: CalendarDashboardComponent, canActivate: [authGuard] },
  { path: '**', redirectTo: '/login' }
];

function authGuard(): boolean {
  const authService = inject(AuthService);
  const router = inject(Router);
  if (authService.isLoggedIn()) {
    return true;
  }
  router.navigate(['/login']);
  return false;
}