import { Routes } from '@angular/router';
import { LoginComponent } from './features/auth/login/login.component';
import { AuthGuard } from './features/auth/auth.guard';  // Tạo guard đơn giản: return authService.isLoggedIn()
import { CalendarDashboardComponent } from './features/dashboard/calendar-dashboard/calendar-dashboard.component';

export const routes: Routes = [
  { path: '', redirectTo: '/login', pathMatch: 'full' },
  { path: 'login', component: LoginComponent },
  { path: 'dashboard', component: CalendarDashboardComponent, canActivate: [AuthGuard] },
  { path: '**', redirectTo: '/login' }
];