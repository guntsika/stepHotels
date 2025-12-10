import { Injectable } from '@angular/core';

export interface AuthResponse {
  Token?: string;
  token?: string;
  passwordSalt?: string;
  email: string;
  firstName: string;
  lastName: string;
  phoneNumber: string;
  role: string;
  [key: string]: any;
}

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private readonly TOKEN_KEY = 'accessToken';
  private readonly USER_KEY = 'currentUser';

  saveAccessToken(token: string): void {
    localStorage.setItem(this.TOKEN_KEY, token);
  }

  getAccessToken(): string | null {
    return localStorage.getItem(this.TOKEN_KEY);
  }

  removeAccessToken(): void {
    localStorage.removeItem(this.TOKEN_KEY);
  }

  saveUser(user: AuthResponse): void {
    const token = user.Token || user.token || user.passwordSalt;
    if (token) {
      this.saveAccessToken(token);
    }

    const cleanUser: Partial<AuthResponse> = {
      email: user.email,
      firstName: user.firstName,
      lastName: user.lastName,
      phoneNumber: user.phoneNumber,
      role: user.role,
      Token: token,
    };

    localStorage.setItem(this.USER_KEY, JSON.stringify(cleanUser));
  }

  getUser(): AuthResponse | null {
    const user = localStorage.getItem(this.USER_KEY);
    return user ? JSON.parse(user) : null;
  }

  removeUser(): void {
    localStorage.removeItem(this.USER_KEY);
  }

  logout(): void {
    this.removeAccessToken();
    this.removeUser();
  }

  isLoggedIn(): boolean {
    return !!this.getAccessToken();
  }
}
