// src/app/components/header/header.component.ts
import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.css']
})
export class HeaderComponent implements OnInit {
  isMenuOpen = false;

  constructor(private router: Router) { }

  ngOnInit(): void {
  }

  toggleMenu(): void {
    this.isMenuOpen = !this.isMenuOpen;
  }

  navigateToProfile(): void {
    this.router.navigate(['/profile']);
    this.isMenuOpen = false;
  }

  navigateToLogin(): void {
    this.router.navigate(['/login']);
    this.isMenuOpen = false;
  }

  navigateToRegister(): void {
    this.router.navigate(['/register']);
    this.isMenuOpen = false;
  }

  navigateToAddBook(): void {
    this.router.navigate(['/add-book']);
    this.isMenuOpen = false;
  }

  navigateToHome(): void {
    this.router.navigate(['/']);
    this.isMenuOpen = false;
  }

  navigateToBooks(): void {
    this.router.navigate(['/books']);
    this.isMenuOpen = false;
  }
}