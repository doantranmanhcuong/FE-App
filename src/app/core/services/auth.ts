import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { delay } from 'rxjs/operators';
import { Router } from '@angular/router';
import { User } from '../../models/user';

@Injectable({ providedIn: 'root' })
export class AuthService {
  constructor(private router: Router) {}  // Fix: Bỏ HttpClient, chỉ Router

  login(email: string, password: string): Observable<{ access_token: string }> {
    // Mock hoàn toàn cho demo
    return new Observable(observer => {
      setTimeout(() => {
        if (email === 'test@example.com' && password === '123') {
          const token = 'mock-jwt-token';
          localStorage.setItem('token', token);
          observer.next({ access_token: token });
          observer.complete();
          this.router.navigate(['/dashboard']);
        } else {
          observer.error({ message: 'Invalid credentials' });
        }
      }, 1000);
    });
  }

  register(user: User): Observable<User> {
    // Mock register (thêm thật sau)
    const newUser = { ...user, _id: Date.now().toString() };
    return of(newUser).pipe(delay(500));
  }

  logout(): void {
    localStorage.removeItem('token');
    this.router.navigate(['/login']);
  }

  getToken(): string | null {
    return localStorage.getItem('token');
  }

  isLoggedIn(): boolean {
    return !!this.getToken();
  }
}