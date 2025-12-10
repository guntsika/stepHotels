import { Component, inject, ChangeDetectorRef, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { EndPoints } from '../data/end-points';
import { AuthService } from '../data/auth.service';
import { PostLogIn } from '../shared/model';
import { HttpErrorResponse } from '@angular/common/http';

@Component({
  selector: 'app-log-in',
  standalone: false,
  templateUrl: './log-in.html',
  styleUrl: './log-in.scss',
})
export class LogIn implements OnInit {
  private router = inject(Router);
  private EndPoints = inject(EndPoints);
  private authService = inject(AuthService);
  private cdr = inject(ChangeDetectorRef);

  errorMessage: any = {};
  isSubmitting: boolean = false;
  showPassword: boolean = false;
  storedUser: any = null;

  ngOnInit() {
    this.storedUser = this.authService.getUser();
  }

  form = new FormGroup(
    {
      email: new FormControl('', [Validators.required, Validators.email]),
      password: new FormControl('', [
        Validators.required,
        Validators.minLength(8),
        Validators.maxLength(100),
        Validators.pattern(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]+$/),
      ]),
    },
    { updateOn: 'change' }
  );

  login() {
    this.errorMessage = {};

    if (this.form.invalid) {
      const controls = this.form.controls;

      if (controls['email'].hasError('required')) {
        this.errorMessage['email'] = 'Please enter your email';
      } else if (controls['email'].hasError('email')) {
        this.errorMessage['email'] = 'Please enter a valid email address';
      }
      if (controls['password'].hasError('required')) {
        this.errorMessage['password'] = 'Please enter your password';
      } else if (controls['password'].hasError('minlength')) {
        this.errorMessage['password'] = 'Password must be at least 8 characters';
      } else if (controls['password'].hasError('maxlength')) {
        this.errorMessage['password'] = 'Password must not exceed 100 characters';
      } else if (controls['password'].hasError('pattern')) {
        this.errorMessage['password'] =
          'Password must contain uppercase, lowercase, number, and special character (@$!%*?&)';
      }
      return;
    }

    this.isSubmitting = true;

    const loginData: PostLogIn = {
      email: this.form.controls.email.value?.trim().toLowerCase() || '',
      password: this.form.controls.password.value || '',
      phoneNumber: this.storedUser?.phoneNumber || 'string',
      firstName: this.storedUser?.firstName || 'string',
      lastName: this.storedUser?.lastName || 'string',
      role: this.storedUser?.role || 'User',
    };

    this.EndPoints.postUserLogIn(loginData).subscribe({
      next: (response) => {
        this.isSubmitting = false;
        this.authService.saveUser(response);
        alert('Login successful!');
        this.form.reset();
        this.router.navigate(['/']);
      },
      error: (error: HttpErrorResponse) => {
        this.isSubmitting = false;

        let errorMsg = 'Login failed. Please check your email and password.';
        if (typeof error?.error === 'string') {
          errorMsg = error.error;
        } else if (error?.error?.message) {
          errorMsg = error.error.message;
        } else if (error?.message) {
          errorMsg = error.message;
        }

        if (errorMsg.includes('not found') || errorMsg.includes('Not Found')) {
          errorMsg = 'Email not found. Please register first or check your email address.';
        }

        this.errorMessage = { submit: errorMsg };
        this.cdr.markForCheck();
      },
    });
  }

  togglePasswordVisibility(): void {
    this.showPassword = !this.showPassword;
  }
}
