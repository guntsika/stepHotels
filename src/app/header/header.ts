import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { AuthService } from '../data/auth.service';
import { Router, NavigationEnd } from '@angular/router';
import { filter } from 'rxjs/operators';

@Component({
  selector: 'app-header',
  standalone: false,
  templateUrl: './header.html',
  styleUrl: './header.scss',
})
export class Header implements OnInit {
  stepLogo = 'assets/StepLogo.svg';

  activeLink = 'active';

  isOpen: boolean = false;

  isDarkMode: boolean = false;

  isLoggedIn: boolean = false;
  currentUser: any = null;

  constructor(
    private authService: AuthService,
    private router: Router,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit() {
    const savedMode = localStorage.getItem('darkMode');
    if (savedMode) {
      this.isDarkMode = JSON.parse(savedMode);
      this.applyDarkMode(this.isDarkMode);
    }
    this.checkLoginStatus();

    this.router.events.pipe(filter((event) => event instanceof NavigationEnd)).subscribe(() => {
      this.checkLoginStatus();
    });
  }

  checkLoginStatus() {
    this.isLoggedIn = this.authService.isLoggedIn();
    this.currentUser = this.authService.getUser();
    this.cdr.markForCheck();
  }

  toggle() {
    this.isOpen = !this.isOpen;
  }

  toggleDarkMode() {
    this.isDarkMode = !this.isDarkMode;
    localStorage.setItem('darkMode', JSON.stringify(this.isDarkMode));
    this.applyDarkMode(this.isDarkMode);
  }

  applyDarkMode(isDark: boolean) {
    const body = document.body;
    if (isDark) {
      body.classList.add('dark-mode');
    } else {
      body.classList.remove('dark-mode');
    }
  }

  logout() {
    this.authService.logout();
    this.checkLoginStatus();
    this.router.navigate(['/Login']);
  }
}
