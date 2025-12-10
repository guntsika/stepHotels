import { Component, inject, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { EndPoints } from '../data/end-points';
import { AuthService } from '../data/auth.service';
import { HttpErrorResponse } from '@angular/common/http';

@Component({
  selector: 'app-register',
  standalone: false,
  templateUrl: './register.html',
  styleUrl: './register.scss',
})

export class Register {
  private router = inject(Router);
  private EndPoints = inject(EndPoints);

  serverErrors: { [key: string]: string[] } = {};
  generalError: string = '';
  isSubmitting: boolean = false;
  errorp: string = '';
  regResponse: Object[] = [];

  form = new FormGroup(
    {
      firstName: new FormControl('', [
        Validators.required,
        Validators.minLength(2),
        Validators.maxLength(50),
        Validators.pattern(/^[a-zA-Z\s'-]+$/),
      ]),
      lastName: new FormControl('', [
        Validators.required,
        Validators.minLength(2),
        Validators.maxLength(50),
        Validators.pattern(/^[a-zA-Z\s'-]+$/),
      ]),
      email: new FormControl('', [
        Validators.required,
        Validators.email,
        Validators.pattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
      ]),
      password: new FormControl('', [
        Validators.required,
        Validators.minLength(8),
        Validators.maxLength(100),
        Validators.pattern(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]+$/),
      ]),
      phoneNumber: new FormControl('', [
        Validators.required,
        Validators.pattern(/^\d{9}$/),
        Validators.minLength(9),
        Validators.maxLength(9),
      ]),
      role: new FormControl('User', Validators.required),
    },
    { updateOn: 'change' }
  );

  register() {
    this.serverErrors = {};
    this.generalError = '';

    this.markFormGroupTouched(this.form);

    if (this.form.invalid) {
      this.generalError = 'Please correct the errors in the form before submitting.';
      return;
    }

    this.isSubmitting = true;

    const formData: any = {
      firstName: this.form.get('firstName')?.value?.trim() || '',
      lastName: this.form.get('lastName')?.value?.trim() || '',
      email: this.form.get('email')?.value?.trim().toLowerCase() || '',
      password: this.form.get('password')?.value || '',
      phoneNumber: this.form.get('phoneNumber')?.value?.trim() || '',
      role: this.form.get('role')?.value || 'User',
    };

    this.EndPoints.postUserRegister(formData).subscribe({
      next: (response) => {
        this.regResponse.push(response);
        this.isSubmitting = false;

        const userData = {
          email: formData.email,
          firstName: formData.firstName,
          lastName: formData.lastName,
          phoneNumber: formData.phoneNumber,
          role: formData.role,
        };
        localStorage.setItem('currentUser', JSON.stringify(userData));

        alert(
          'Registration successful! Your account has been created. Please log in with your credentials.'
        );
        this.router.navigate(['/Login']);
      },
      error: (err: HttpErrorResponse) => {
        this.isSubmitting = false;
        this.handleServerError(err);
      },
    });
  }

  private handleServerError(err: HttpErrorResponse): void {
    this.errorp = err.error;

    if (err.status === 400 && err.error?.errors) {
      const errors = err.error.errors;

      const errorMappings: { [key: string]: string } = {
        '$.firstName': 'firstname',
        '$.FirstName': 'firstname',
        firstName: 'firstname',
        '$.lastName': 'lastname',
        '$.LastName': 'lastname',
        lastName: 'lastname',
        '$.email': 'email',
        '$.Email': 'email',
        email: 'email',
        '$.password': 'password',
        '$.Password': 'password',
        password: 'password',
        '$.phoneNumber': 'phoneNumber',
        '$.PhoneNumber': 'phoneNumber',
        phoneNumber: 'phoneNumber',
      };

      Object.keys(errors).forEach((key) => {
        const mappedKey = errorMappings[key] || key;
        const errorMessage = Array.isArray(errors[key]) ? errors[key][0] : errors[key];

        if (!this.serverErrors[mappedKey]) {
          this.serverErrors[mappedKey] = [];
        }
        this.serverErrors[mappedKey].push(errorMessage);
      });
    } else if (err.status === 400 && typeof err.error === 'string') {
      this.generalError = err.error;
    } else if (err.status === 409) {
      this.generalError = err.error?.message || 'This email is already registered.';
    } else if (err.status === 401) {
      this.generalError = 'Unauthorized request.';
    } else if (err.status >= 500) {
      this.generalError = 'Server error. Please try again later.';
    } else if (err.status === 0) {
      this.generalError = 'Network error. Please check your internet connection.';
    } else {
      this.generalError =
        err.error?.message || err.error || 'Registration failed. Please try again.';
    }
  }

  private markFormGroupTouched(formGroup: FormGroup): void {
    Object.keys(formGroup.controls).forEach((key) => {
      const control = formGroup.get(key);
      control?.markAsTouched();

      if (control instanceof FormGroup) {
        this.markFormGroupTouched(control);
      }
    });
  }

  getFieldError(fieldName: string): string | null {
    const control = this.form.get(fieldName);

    if (!control || (!control.touched && !control.dirty)) {
      return null;
    }

    if (this.serverErrors[fieldName] && this.serverErrors[fieldName].length > 0) {
      return this.serverErrors[fieldName][0];
    }

    if (control.errors) {
      if (control.errors['required']) {
        return `${this.getFieldLabel(fieldName)} is required.`;
      }
      if (control.errors['minlength']) {
        return `${this.getFieldLabel(fieldName)} must be at least ${
          control.errors['minlength'].requiredLength
        } characters.`;
      }
      if (control.errors['maxlength']) {
        return `${this.getFieldLabel(fieldName)} cannot exceed ${
          control.errors['maxlength'].requiredLength
        } characters.`;
      }
      if (control.errors['email'] || control.errors['pattern']) {
        if (fieldName === 'email') {
          return 'Please enter a valid email address.';
        }
        if (fieldName === 'password') {
          return 'Password must contain at least one uppercase letter, one lowercase letter, one number, and one special character.';
        }
        if (fieldName === 'phoneNumber') {
          return 'Phone number must be exactly 9 digits.';
        }
        if (fieldName === 'firstname' || fieldName === 'lastname') {
          return `${this.getFieldLabel(
            fieldName
          )} can only contain letters, spaces, hyphens, and apostrophes.`;
        }
      }
    }

    return null;
  }

  private getFieldLabel(fieldName: string): string {
    const labels: { [key: string]: string } = {
      firstname: 'First name',
      lastname: 'Last name',
      email: 'Email',
      password: 'Password',
      phoneNumber: 'Phone number',
      role: 'Role',
    };
    return labels[fieldName] || fieldName;
  }

  hasError(fieldName: string): boolean {
    return this.getFieldError(fieldName) !== null;
  }
}
