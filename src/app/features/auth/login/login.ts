import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { AuthService } from '../../../core/services/auth';
import { catchError, tap } from 'rxjs/operators';
import { of } from 'rxjs';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink, MatCardModule, MatFormFieldModule, MatInputModule, MatButtonModule, MatProgressSpinnerModule],
  templateUrl: './login.html',
  styleUrls: ['./login.css']
})
export class LoginComponent {
  loginForm: FormGroup;
  isLoading = false;
  error = '';

  constructor(private fb: FormBuilder, private authService: AuthService) {
    this.loginForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', Validators.required]
    });
  }

  markAsTouched(fieldName: string): void {  // Fix: Method này trigger touched để button enable
    this.loginForm.get(fieldName)?.markAsTouched();
    console.log('Field touched:', fieldName);  // Debug
  }

  onSubmit(): void {
    console.log('Submit called! Form value:', this.loginForm.value);  // Debug

    if (this.loginForm.valid) {
      this.isLoading = true;
      this.error = '';
      this.authService.login(this.loginForm.value.email, this.loginForm.value.password)
        .pipe(
          tap((response) => {
            console.log('Login success!', response);
          }),
          catchError(err => {
            console.log('Login error:', err);
            this.error = 'Đăng nhập thất bại: ' + (err.message || 'Lỗi không xác định');
            return of(null);
          })
        )
        .subscribe(() => {
          this.isLoading = false;
          console.log('Subscribe complete');
        });
    } else {
      console.log('Form invalid! Errors:', this.loginForm.errors);
      this.loginForm.markAllAsTouched();
    }
  }
}